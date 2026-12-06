import Link from "next/link";
import { BRIEF_FORM_ID } from "@/lib/hiring-brief";

export function HiringBriefSignup() {
  return (
    <section id="subscribe" className="scroll-mt-24 rounded-2xl border border-stone-200 bg-white p-6 sm:p-9" aria-labelledby="brief-subscribe-title">
      <p className="eyebrow">Launching in January 2027</p>
      <h2 id="brief-subscribe-title" className="mt-3 text-3xl leading-tight text-ink">Get the first brief.</h2>
      <p className="mt-3 text-base leading-relaxed text-stone-700">Sign up now and we’ll send the first issue when it’s out.</p>
      <iframe
        title="Subscribe to The Hiring Brief by JGR"
        src={`https://subscribe-forms.beehiiv.com/v3/forms/${BRIEF_FORM_ID}`}
        className="mt-4 h-64 w-full border-0"
      />
      <p className="mt-4 text-xs leading-relaxed text-stone-600">Check your inbox to confirm. Unsubscribe any time. Read our <Link href="/privacy" className="underline underline-offset-2">Privacy Policy</Link>.</p>
    </section>
  );
}
