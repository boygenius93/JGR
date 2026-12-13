import Link from "next/link";
import { BRIEF_FORM_ID } from "@/lib/hiring-brief";

const formUrl = `https://subscribe-forms.beehiiv.com/v3/forms/${BRIEF_FORM_ID}`;

export function HiringBriefSignup() {
  return (
    <section id="subscribe" tabIndex={-1} className="grid scroll-mt-24 items-center gap-5 rounded-xl border border-stone-200 bg-accent-soft p-4 shadow-card sm:gap-8 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]" aria-labelledby="brief-subscribe-title">
      <div className="min-w-0 px-2 pt-3 sm:px-0 sm:pt-0">
        <p className="eyebrow">Subscribe</p>
        <h2 id="brief-subscribe-title" className="mt-2 text-3xl leading-tight tracking-tight text-ink sm:text-4xl">Start with the first issue.</h2>
        <p className="mt-3 max-w-sm leading-relaxed text-stone-700">A useful read before your next hiring meeting. Arrives every other week, starting in January 2027.</p>
        <p className="mt-4 max-w-sm text-xs leading-relaxed text-stone-700">Check your inbox to confirm. Unsubscribe any time. Read our <Link href="/privacy" className="underline underline-offset-2">Privacy Policy</Link>.</p>
      </div>
      <div className="min-w-0 rounded-lg border border-stone-200 bg-white pb-2">
        <iframe title="Subscribe to The Hiring Brief by JGR" src={formUrl} className="block h-[450px] w-full rounded-t-lg border-0 sm:h-[410px]" />
        <p className="px-4 text-center text-xs text-stone-600">
          <a href={formUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold text-accent underline underline-offset-2">Open signup form directly <span className="ml-1"> (new tab)</span></a>
        </p>
      </div>
    </section>
  );
}
