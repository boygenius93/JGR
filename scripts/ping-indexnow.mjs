/**
 * Submit URLs to IndexNow for www.jgrtalent.com.
 *
 * Reads the key from public/<key>.txt. With no URL arguments, loads every
 * <loc> from https://www.jgrtalent.com/sitemap.xml.
 *
 *   npm run indexnow -- --dry-run
 *   npm run indexnow -- --dry-run https://www.jgrtalent.com/about
 *   npm run indexnow
 */
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const HOST = "www.jgrtalent.com";
const SITEMAP_URL = `https://${HOST}/sitemap.xml`;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const KEY_FILE_PATTERN = /^[a-f0-9]{32}\.txt$/;
const PUBLIC_DIR = join(dirname(fileURLToPath(import.meta.url)), "..", "public");

function readKey() {
  const names = readdirSync(PUBLIC_DIR).filter((name) => KEY_FILE_PATTERN.test(name));
  if (names.length !== 1) {
    const found = names.length ? names.map((name) => `public/${name}`).join(", ") : "none";
    throw new Error(`Expected exactly one public/<32-hex>.txt IndexNow key file, found ${found}.`);
  }

  const filename = names[0];
  const key = readFileSync(join(PUBLIC_DIR, filename), "utf8");
  const expected = filename.slice(0, -4);
  if (key !== expected) {
    throw new Error(`public/${filename} must contain exactly ${expected} and no other characters.`);
  }
  return key;
}

function parseArgs(argv) {
  const urls = [];
  let dryRun = false;

  for (const arg of argv) {
    if (arg === "--dry-run") {
      dryRun = true;
      continue;
    }
    if (arg.startsWith("-")) {
      throw new Error(`Unknown option: ${arg}`);
    }
    urls.push(arg);
  }

  return { dryRun, urls };
}

function decodeXml(value) {
  return value
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&apos;", "'")
    .replaceAll("&amp;", "&");
}

function urlsFromSitemap(xml) {
  const urls = [];
  for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const loc = decodeXml((match[1] ?? "").trim());
    if (loc) urls.push(loc);
  }
  return urls;
}

function assertOwnedUrl(value) {
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`Invalid URL: ${value}`);
  }
  if (url.protocol !== "https:" || url.hostname !== HOST) {
    throw new Error(`IndexNow URLs must use https://${HOST}: ${value}`);
  }
  return url.href;
}

async function loadUrls(explicitUrls) {
  if (explicitUrls.length > 0) {
    return [...new Set(explicitUrls.map(assertOwnedUrl))];
  }

  const response = await fetch(SITEMAP_URL);
  if (!response.ok) {
    throw new Error(`Failed to fetch sitemap (${response.status} ${response.statusText}): ${SITEMAP_URL}`);
  }

  const urls = [...new Set(urlsFromSitemap(await response.text()).map(assertOwnedUrl))];
  if (urls.length === 0) {
    throw new Error(`No <loc> URLs found in ${SITEMAP_URL}`);
  }
  if (urls.length > 10000) {
    throw new Error(`IndexNow accepts at most 10000 URLs per request, found ${urls.length}.`);
  }
  return urls;
}

async function main() {
  const key = readKey();
  const { dryRun, urls } = parseArgs(process.argv.slice(2));
  const urlList = await loadUrls(urls);
  const payload = {
    host: HOST,
    key,
    keyLocation: `https://${HOST}/${key}.txt`,
    urlList,
  };

  if (dryRun) {
    process.stdout.write(`${JSON.stringify(payload, null, 2)}\n`);
    return;
  }

  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });
  const body = await response.text();
  process.stdout.write(`HTTP ${response.status} (${urlList.length} URL${urlList.length === 1 ? "" : "s"})\n`);
  if (body) process.stdout.write(`${body}\n`);
  if (!response.ok) process.exitCode = 1;
}

main().catch((error) => {
  const message = error instanceof Error ? error.message : String(error);
  process.stderr.write(`${message}\n`);
  process.exitCode = 1;
});
