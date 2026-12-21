/**
 * Render the JGR Talent worksheet PDFs from the HTML in this folder.
 *
 * Uses the system Chrome (headless) so type is Plus Jakarta Sans and links
 * stay selectable. Fillable answers on the handoff worksheet are added after
 * print, because Chrome does not emit AcroForm fields.
 *
 *   node scripts/pdf-worksheets/render.mjs
 */
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { setTimeout as delay } from "node:timers/promises";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const OUT_DIR = join(ROOT, "public/resources/jgr-assets");
const CHROME = process.env.CHROME_PATH || "/usr/bin/google-chrome";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".woff2": "font/woff2",
  ".svg": "image/svg+xml",
  ".png": "image/png",
};

const JOBS = [
  {
    path: "/scripts/pdf-worksheets/decision-guide.html",
    out: join(OUT_DIR, "Fractional-Recruiting-Decision-Guide.pdf"),
    title: "Fractional Recruiting Decision Guide | JGR Talent",
    subject: "When to bring in a fractional recruiter even if you already have one",
    fields: [],
  },
  {
    path: "/scripts/pdf-worksheets/handoff-worksheet.html",
    out: join(OUT_DIR, "Hiring-Handoff-Worksheet.pdf"),
    title: "Hiring Handoff Worksheet | JGR Talent",
    subject: "Decide what stays with your team and what a partner should own",
    fields: "measure",
  },
];

function startServer() {
  const server = createServer(async (req, res) => {
    try {
      const url = new URL(req.url || "/", "http://127.0.0.1");
      const rel = decodeURIComponent(url.pathname).replace(/^\/+/, "");
      if (!rel || rel.includes("..")) {
        res.writeHead(403);
        res.end();
        return;
      }
      const filePath = join(ROOT, rel);
      if (!filePath.startsWith(ROOT)) {
        res.writeHead(403);
        res.end();
        return;
      }
      const body = await readFile(filePath);
      res.writeHead(200, { "Content-Type": MIME[extname(filePath)] || "application/octet-stream" });
      res.end(body);
    } catch {
      res.writeHead(404);
      res.end();
    }
  });
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      resolve({ server, port: address.port });
    });
  });
}

function connectCdp(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let nextId = 0;
  const pending = new Map();
  const opened = new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve);
    ws.addEventListener("error", reject);
  });
  ws.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (!message.id || !pending.has(message.id)) return;
    const { resolve, reject } = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) reject(new Error(`${message.error.message || "CDP error"}`));
    else resolve(message.result);
  });
  return {
    opened,
    send(method, params = {}, sessionId) {
      const id = ++nextId;
      return new Promise((resolve, reject) => {
        pending.set(id, { resolve, reject });
        const payload = { id, method, params };
        if (sessionId) payload.sessionId = sessionId;
        ws.send(JSON.stringify(payload));
      });
    },
    close() {
      ws.close();
    },
  };
}

async function launchChrome(port) {
  const chrome = spawn(CHROME, [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--disable-dev-shm-usage",
    "--font-render-hinting=none",
    "--force-color-profile=srgb",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=/tmp/jgr-chrome-pdf-${port}-${Date.now()}`,
    "--no-first-run",
    "--no-default-browser-check",
    "about:blank",
  ], { stdio: "ignore" });

  for (let attempt = 0; attempt < 50; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (response.ok) {
        const version = await response.json();
        return { chrome, version };
      }
    } catch {
      // Chrome is still booting.
    }
    await delay(100);
  }
  chrome.kill();
  throw new Error("Chrome did not open a DevTools port.");
}

async function renderJob(cdp, origin, job) {
  const target = await cdp.send("Target.createTarget", { url: "about:blank" });
  const attached = await cdp.send("Target.attachToTarget", { targetId: target.targetId, flatten: true });
  const sessionId = attached.sessionId;
  const send = (method, params) => cdp.send(method, params, sessionId);

  await send("Page.enable");
  await send("Runtime.enable");
  await send("Emulation.setEmulatedMedia", { media: "print" });
  await send("Page.navigate", { url: `${origin}${job.path}` });

  await send("Runtime.evaluate", {
    expression: "document.fonts.ready.then(() => document.body ? document.body.innerText.length : 0)",
    awaitPromise: true,
  });
  await delay(150);

  const measured = await send("Runtime.evaluate", {
    expression: `JSON.stringify([...document.querySelectorAll("[data-field]")].map((el) => {
      const rect = el.getBoundingClientRect();
      return {
        name: el.dataset.field,
        tooltip: el.dataset.tooltip || "",
        multiline: el.dataset.multiline === "true",
        x: rect.x,
        y: rect.y,
        width: rect.width,
        height: rect.height,
      };
    }))`,
    returnByValue: true,
  });
  const fields = JSON.parse(measured.result.value || "[]");

  const pdf = await send("Page.printToPDF", {
    printBackground: true,
    preferCSSPageSize: true,
    paperWidth: 8.5,
    paperHeight: 11,
    marginTop: 0,
    marginBottom: 0,
    marginLeft: 0,
    marginRight: 0,
    displayHeaderFooter: false,
    generateTaggedPDF: false,
  });

  await writeFile(job.out, Buffer.from(pdf.data, "base64"));
  await cdp.send("Target.closeTarget", { targetId: target.targetId }).catch(() => {});
  return fields;
}

async function stampPdf(job, fields) {
  const payload = JSON.stringify({
    path: job.out,
    title: job.title,
    subject: job.subject,
    fields,
  });
  await new Promise((resolve, reject) => {
    const child = spawn("python3", [join(ROOT, "scripts/pdf-worksheets/stamp_pdf.py")], { stdio: ["pipe", "inherit", "inherit"] });
    child.on("error", reject);
    child.on("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`stamp_pdf.py exited ${code}`));
    });
    child.stdin.end(payload);
  });
}

const port = 9334;
const { server } = await startServer();
const origin = `http://127.0.0.1:${server.address().port}`;
const { chrome, version } = await launchChrome(port);

try {
  const cdp = connectCdp(version.webSocketDebuggerUrl);
  await cdp.opened;
  await mkdir(OUT_DIR, { recursive: true });
  for (const job of JOBS) {
    const fields = await renderJob(cdp, origin, job);
    await stampPdf(job, job.fields === "measure" ? fields : []);
    console.log(`wrote ${job.out} (${fields.length} fields)`);
  }
  cdp.close();
} finally {
  chrome.kill();
  server.close();
}
