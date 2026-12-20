"use client";

import { useRef, useState, type FormEvent } from "react";
import { MAX_RESUME_BYTES } from "@/lib/talent-network-fields";

const field = "mt-1 block min-h-11 w-full rounded-md border border-stone-300 bg-ivory px-3 py-2.5 text-base text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export function TalentNetworkForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy || done) return;
    const form = new FormData(e.currentTarget);
    const file = form.get("resume");
    if (!(file instanceof File) || file.size > MAX_RESUME_BYTES) {
      setMessage("Choose a PDF résumé no larger than 2 MB.");
      return;
    }
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch("/api/talent-network", { method: "POST", body: form });
      const result = await response.json();
      setMessage(result.message || "We couldn’t confirm your submission.");
      if (response.ok) { setDone(true); formRef.current?.reset(); }
    } catch {
      setMessage("We couldn’t confirm your submission. Please try again later.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form ref={formRef} onSubmit={submit} action="/api/talent-network" method="post" encType="multipart/form-data" className="mt-7 max-w-xl space-y-4">
      {!done && <>
        <label className="block font-semibold text-ink">Name<input name="name" autoComplete="name" maxLength={120} required className={field} /></label>
        <label className="block font-semibold text-ink">Email<input name="email" type="email" autoComplete="email" maxLength={254} required className={field} /></label>
        <label className="block font-semibold text-ink">What kinds of roles interest you? <span className="font-normal text-stone-600">(optional)</span><textarea name="interests" maxLength={300} rows={2} className={field} /></label>
        <label className="block font-semibold text-ink">Résumé <span className="font-normal text-stone-600">(PDF, up to 2 MB)</span><input name="resume" type="file" accept="application/pdf,.pdf" required className={field} /></label>
        <label className="hidden" aria-hidden="true">Company website<input name="company_website" tabIndex={-1} autoComplete="off" /></label>
        <label className="flex min-h-11 items-start gap-3 text-sm leading-relaxed text-stone-700"><input name="consent" value="yes" type="checkbox" required className="mt-1 size-4 shrink-0 accent-accent" /><span>Yes, JGR Talent can keep my résumé and contact me about relevant future roles.</span></label>
        <button type="submit" disabled={busy} className="btn-motion min-h-11 rounded-md bg-accent px-5 py-3 font-semibold text-white hover:bg-accent-dim focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent disabled:opacity-60">{busy ? "Sending…" : "Join the Talent Network"}</button>
      </>}
      <p aria-live="polite" role="status" className="text-sm leading-relaxed text-ink">{message}</p>
    </form>
  );
}
