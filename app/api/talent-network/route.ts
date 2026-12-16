import { NextResponse } from "next/server";
import { checkBotId } from "botid/server";
import { getTalentIntakeConfig } from "@/lib/talent-network";
import { MAX_RESUME_BYTES } from "@/lib/talent-network-fields";

export const runtime = "nodejs";

const allowedOrigins = new Set(["https://www.jgrtalent.com", "https://jgrtalent.com"]);
const MAX_REQUEST = MAX_RESUME_BYTES + 16384;
const json = (message: string, status: number) =>
  NextResponse.json({ message }, { status, headers: { "Cache-Control": "no-store" } });

async function readForm(req: Request) {
  const type = req.headers.get("content-type") || "";
  if (!type.toLowerCase().startsWith("multipart/form-data;") || !req.body) return null;
  const length = req.headers.get("content-length");
  if (length && Number(length) > MAX_REQUEST) return null;
  const reader = req.body.getReader();
  const chunks: Buffer[] = [];
  let bytes = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;
      bytes += value.length;
      if (bytes > MAX_REQUEST) {
        await reader.cancel();
        return null;
      }
      chunks.push(Buffer.from(value));
    }
    return await new Response(Buffer.concat(chunks), { headers: { "Content-Type": type } }).formData();
  } catch { return null; }
}

export async function POST(req: Request) {
  const cfg = getTalentIntakeConfig();
  if (!cfg) return json("The talent network isn’t accepting résumés yet.", 404);

  const origin = req.headers.get("origin") || "";
  if (!allowedOrigins.has(origin)) return json("Please submit from the JGR Talent website.", 403);
  const form = await readForm(req);
  if (!form) return json("Choose a PDF résumé no larger than 2 MB.", 400);

  const field = (name: string) => {
    const value = form.get(name);
    return typeof value === "string" ? value.trim() : "";
  };
  if (field("company_website")) return json("Unable to accept this submission.", 400);
  const name = field("name"), email = field("email").toLowerCase(), interests = field("interests");
  const resume = form.get("resume");
  if (name.length < 2 || name.length > 120 || /[\r\n]/.test(name) || email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || interests.length > 300 || field("consent") !== "yes") {
    return json("Enter your name and email and confirm you’d like to join.", 400);
  }
  if (!(resume instanceof File) || !resume.size || resume.size > MAX_RESUME_BYTES ||
      !resume.name.toLowerCase().endsWith(".pdf") || !["application/pdf", ""].includes(resume.type)) {
    return json("Choose a PDF résumé no larger than 2 MB.", 400);
  }
  const contents = Buffer.from(await resume.arrayBuffer());
  if (contents.subarray(0, 5).toString("ascii") !== "%PDF-") {
    return json("Please upload a valid PDF résumé.", 400);
  }

  try {
    const { isBot, isVerifiedBot, bypassed } = await checkBotId({ advancedOptions: { checkLevel: "basic" } });
    if (isBot !== false || isVerifiedBot || bypassed) return json("Verification didn’t go through. Please try again from your browser.", 403);

    const [first, ...last] = name.split(/\s+/);
    const saved = await fetch("https://api.happlicant.com/api/public/candidates", {
      method: "POST", redirect: "error", cache: "no-store", signal: AbortSignal.timeout(15000),
      headers: { Authorization: "Bearer " + cfg.key, "Content-Type": "application/json" },
      body: JSON.stringify({
        first_name: first, ...(last.length ? { last_name: last.join(" ") } : {}), email,
        blurb: ["Source: JGR Talent Network", "Candidate requested future recruiting contact.", interests && `Role interests: ${interests}`].filter(Boolean).join("\n"),
        resume_base64: "data:application/pdf;base64," + contents.toString("base64"),
      }),
    });
    // Never overwrite a candidate based on a public form or confirm which
    // email addresses already exist in the private ATS.
    if (saved.status === 409) return json("Thanks. If your details are already on file, we’ll keep the existing record. Contact JGR Talent directly if you’d like to update it.", 200);
    const data = saved.ok ? await saved.json() : null;
    if (data?.success !== true || !data?.data?.id) {
      return json("We couldn’t confirm that your résumé was saved. Please try again later.", 502);
    }
    return json("You’re on the JGR Talent Network. We’ll reach out if a role looks like a fit.", 201);
  } catch {
    return json("We couldn’t confirm that your résumé was saved. Please try again later.", 502);
  }
}
