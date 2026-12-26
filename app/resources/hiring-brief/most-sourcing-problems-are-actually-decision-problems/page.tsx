import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { Reveal } from "@/components/Reveal";
import { buildPageMetadata } from "@/lib/metadata";
import { BRIEF_PATH, ISSUE_1 } from "@/lib/hiring-brief";
import { CANONICAL_ORIGIN } from "@/lib/breadcrumbs";

const PAGE_PATH = ISSUE_1.path;
const PAGE_URL = `${CANONICAL_ORIGIN}${PAGE_PATH}`;
const WORKSHEET_HREF = "https://www.jgrtalent.com/resources/jgr-assets/Hiring-Handoff-Worksheet.pdf";

export const metadata = buildPageMetadata({
  title: 'Most "sourcing problems" are actually decision problems.',
  description: "Before you ask for more candidates, name who owns the next call.",
  path: PAGE_PATH,
  type: "article",
});

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: ISSUE_1.title,
  description: ISSUE_1.subtitle,
  datePublished: ISSUE_1.publishedDate,
  dateModified: ISSUE_1.publishedDate,
  author: {
    "@type": "Person",
    name: ISSUE_1.author,
  },
  publisher: {
    "@type": "Organization",
    name: "JGR Talent",
    "@id": `${CANONICAL_ORIGIN}/#organization`,
    url: CANONICAL_ORIGIN,
  },
  image: `${CANONICAL_ORIGIN}/og/default.png`,
  mainEntityOfPage: PAGE_URL,
};

export default function HiringBriefIssueOnePage() {
  return (
    <article className="bg-ivory">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "The Hiring Brief", path: BRIEF_PATH },
          { name: "Issue 1", path: PAGE_PATH },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <header className="border-b border-stone-200 bg-ivory py-14 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <p className="eyebrow hero-in">The Hiring Brief · Issue 1</p>
            <h1 className="hero-rise hero-d1 mt-5 text-4xl leading-[1.08] text-ink sm:text-5xl">
              {ISSUE_1.title}
            </h1>
            <p className="hero-in hero-d2 mt-6 text-lg leading-relaxed text-stone-700 sm:text-xl">
              {ISSUE_1.subtitle}
            </p>
            <div className="hero-in hero-d3 mt-6 flex flex-col gap-1 text-sm text-stone-600 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3">
              <p>
                <span className="font-semibold text-ink">{ISSUE_1.author}</span>
                <span aria-hidden="true"> · </span>
                <time dateTime={ISSUE_1.publishedDate}>{ISSUE_1.displayDate}</time>
              </p>
              <Link
                href={BRIEF_PATH}
                className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim"
              >
                The Hiring Brief
              </Link>
            </div>
          </div>
        </Container>
      </header>

      <Container className="py-12 sm:py-16">
        <div className="max-w-2xl space-y-12 text-base leading-relaxed text-stone-700">
          <Reveal>
            <div className="space-y-4">
              <p>
                When a critical search drags on for weeks, the default reaction is almost always the same: “We need more candidates at the top of the funnel.”
              </p>
              <p>Usually, you don’t.</p>
              <p>
                If strong candidates are sitting in your tracker waiting for feedback nobody has time to give, more sourcing just gives you a longer list of great people quietly accepting other offers.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <section aria-labelledby="stuck-searches">
              <h2 id="stuck-searches" className="text-2xl leading-tight text-ink sm:text-3xl">
                The quiet truth about stuck searches
              </h2>
              <p className="mt-4">
                Most searches stall in the handoff between “someone met this person” and “someone made a call.” Everyone assumes somebody else is moving it forward. Nobody wrote down who owns the next step or when it’s due.
              </p>
              <p className="mt-4">So before you open another sourcing sprint, run one simple check:</p>
              <p className="mt-5 border-l-[3px] border-accent bg-ivory-alt px-5 py-4 text-lg font-semibold leading-relaxed text-ink">
                What’s the next decision, who makes it, and by when?
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section aria-labelledby="real-search">
              <h2 id="real-search" className="text-2xl leading-tight text-ink sm:text-3xl">
                What this looks like on a real search
              </h2>
              <p className="mt-4">
                Pick the one role eating up your team’s energy right now, whether it’s an implementation lead, a senior engineer, or a care operations hire. Lock three dates on the calendar:
              </p>
              <ol className="mt-4 list-decimal space-y-2 pl-6">
                <li>The recruiter sends the shortlist on Tuesday.</li>
                <li>The hiring manager decides who advances by Thursday at noon.</li>
                <li>The recruiter updates every candidate by Friday, either way.</li>
              </ol>
              <p className="mt-4">
                No mysterious “let’s revisit next week.” No great candidates left guessing in the dark.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section aria-labelledby="tool-this-week">
              <h2 id="tool-this-week" className="text-2xl leading-tight text-ink sm:text-3xl">
                One tool to use this week
              </h2>
              <p className="mt-4">
                We put together a 1-page Hiring Handoff Worksheet so your team can map every handoff on a single page:
              </p>
              <a
                href={WORKSHEET_HREF}
                download
                data-track="brief_issue1_handoff_worksheet_download"
                className="btn-motion mt-5 inline-flex min-h-11 items-center justify-center rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-ivory hover:bg-accent-dim focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                Download the Hiring Handoff Worksheet (PDF)
              </a>
            </section>
          </Reveal>

          <Reveal>
            <p>
              Which hiring handoff slows your team down the most right now? Send us a note on our{" "}
              <Link
                href="/contact"
                className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim"
                data-track="brief_issue1_contact"
              >
                contact page
              </Link>
              , and we’ll use it to pick what we tackle next.
            </p>
          </Reveal>

          <Reveal>
            <footer className="border-t border-stone-200 pt-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="flex shrink-0 -space-x-2" aria-hidden="true">
                  <Image src="/images/derek.jpg" alt="" width={48} height={48} className="h-12 w-12 rounded-full border-2 border-ivory object-cover" />
                  <Image src="/images/simone-king.jpg" alt="" width={48} height={48} className="h-12 w-12 rounded-full border-2 border-ivory object-cover" />
                </div>
                <div>
                  <p className="font-bold text-ink">{ISSUE_1.signoff}</p>
                  <p className="mt-1 text-sm leading-relaxed text-stone-700">JGR Talent (Just Genius Recruiting)</p>
                </div>
              </div>
            </footer>
          </Reveal>

          <Reveal>
            <div className="space-y-3 text-sm leading-relaxed text-stone-600">
              <p>
                P.S. If one role is stuck and nobody on your team has time to cover it, you can book a hiring call with us at{" "}
                <Link
                  href="/book"
                  className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim"
                  data-track="brief_issue1_ps_book"
                >
                  jgrtalent.com/book
                </Link>
                .
              </p>
              <p>
                If you would rather start smaller, a Sourcing Sprint is a fixed fee for one role, in 2 weeks, and it can be a first step before a Fractional Partnership.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <aside
              aria-labelledby="issue-next-title"
              className="rounded-lg border border-stone-200 bg-ivory-alt p-5 sm:p-6"
            >
              <h2 id="issue-next-title" className="text-xl leading-tight text-ink">
                Keep reading The Hiring Brief
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-stone-700">
                Future issues land every other week, with one hiring decision and one practical tool.
              </p>
              <div className="mt-4 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
                <Link
                  href={`${BRIEF_PATH}#subscribe`}
                  className="inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-dim"
                  data-track="brief_issue1_subscribe"
                >
                  Subscribe to The Hiring Brief
                </Link>
                <Link
                  href="/book"
                  className="inline-flex min-h-11 items-center text-sm font-semibold text-stone-700 underline underline-offset-4 hover:text-ink"
                  data-track="brief_issue1_book"
                >
                  Talk through a stuck search
                </Link>
              </div>
            </aside>
          </Reveal>
        </div>
      </Container>
    </article>
  );
}
