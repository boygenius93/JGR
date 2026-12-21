import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { PRIMARY_CTA_HREF, PRIMARY_CTA_LABEL } from "@/lib/constants";
import { Reveal, Stagger } from "@/components/Reveal";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { buildPageMetadata } from "@/lib/metadata";
import { BRIEF_PATH } from "@/lib/hiring-brief";

const PAGE_PATH = "/resources/when-to-hire-a-fractional-recruiter";
const TITLE = "When to bring in a fractional recruiter even if you already have one";

export const metadata = buildPageMetadata({
  title: "When to Add a Fractional Recruiter",
  description:
    "Decide when to add fractional recruiting support, what to hand off, and what to keep in-house. Includes a healthtech example and a five-question checklist.",
  path: PAGE_PATH,
  type: "article",
});

const OPTIONS = [
  {
    title: "Keep it in-house",
    body: "The work is already covered, or the delay comes from an unapproved role, compensation, or slow interview decisions. Fix that first. More sourcing won’t solve it.",
  },
  {
    title: "Add scoped support",
    body: "A priority search or temporary wave doesn’t have capacity. Hand off one difficult search as a project, or use fractional recruiting for a defined set of roles.",
  },
  {
    title: "Hire another recruiter",
    body: "The extra work is steady across quarters and needs a permanent owner. If you can keep another recruiter meaningfully busy after this hiring wave, build internally.",
  },
];

const CHECKLIST = [
  "Which approved role is at risk, and what business milestone depends on it?",
  "Where does the work stop today: sourcing, screens, scheduling, or decision-making?",
  "Which searches should your current recruiter keep, and why?",
  "What exactly should a partner own, and how will weekly pipeline updates show up in your ATS?",
  "When does the extra coverage end or come back in-house?",
];

export default function FractionalRecruiterGuide() {
  return (
    <article>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "When to Hire a Fractional Recruiter", path: PAGE_PATH },
        ]}
      />
      <header className="border-b border-stone-200 bg-ivory-alt py-16 sm:py-24">
        <Container>
          <div className="max-w-3xl">
            <p className="eyebrow hero-in">Hiring guide</p>
            <h1 className="hero-rise hero-d1 mt-5 text-4xl leading-[1.08] text-ink sm:text-5xl">{TITLE}</h1>
            <p className="hero-in hero-d2 mt-6 max-w-2xl text-lg leading-relaxed text-stone-700 sm:text-xl">
              Bring in a fractional recruiter when an important, approved search has no one
              who can do the work it needs, and taking it on internally would pull someone away
              from another priority. Start by deciding which work moves off your recruiter&rsquo;s plate.
            </p>
            <p className="mt-5 text-sm font-semibold text-stone-600">By JGR Talent (Just Genius Recruiting)</p>
            <div className="hero-in hero-d3 mt-7 flex flex-wrap items-center gap-3">
              <a href="/resources/jgr-assets/Hiring-Handoff-Worksheet.pdf" download data-track="handoff_worksheet_download" className="btn-motion inline-flex min-h-11 min-w-11 items-center justify-center rounded-md bg-ink px-5 py-2.5 text-sm font-semibold text-ivory hover:bg-ink-soft focus-visible:outline-2">
                Download the fillable worksheet
              </a>
              <a href="/resources/jgr-assets/Fractional-Recruiting-Decision-Guide.pdf" download data-track="fractional_decision_guide_download" className="btn-motion inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-stone-300 px-5 py-2.5 text-sm font-semibold text-ink hover:bg-white focus-visible:outline-2">
                Download the guide (PDF)
              </a>
            </div>
            <p className="mt-3 text-sm text-stone-600">
              Open the downloaded worksheet in a PDF reader to type and save your answers, or print a blank copy.
            </p>
            <Link href={BRIEF_PATH + "#subscribe"} className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4">Get The Hiring Brief by email</Link>
          </div>
        </Container>
      </header>

      <Container className="py-12 sm:py-16">
        <div className="max-w-3xl space-y-12 text-base leading-relaxed text-stone-700">
          <Reveal>
          <section aria-labelledby="spot-the-gap">
            <h2 id="spot-the-gap" className="text-2xl leading-tight text-ink sm:text-3xl">
              Find the work nobody can cover
            </h2>
            <p className="mt-4">
              A long jobs list doesn&rsquo;t tell you whether you need another recruiter.
              Ask your recruiter and hiring managers to trace one priority role from intake
              through offer. If nobody can build a pipeline without dropping another search,
              that&rsquo;s a capacity gap. If candidates are waiting because interviewers
              don&rsquo;t have time to give feedback, agree on a feedback deadline and who
              makes the decision before buying more sourcing.
            </p>
            <p className="mt-4">
              The most useful handoff is specific: &ldquo;You own this search through offer
              support,&rdquo; or &ldquo;You own market mapping and outreach; we run the
              interviews.&rdquo; If you can&rsquo;t put it in one sentence, clarify the plan
              before you hand it off.
            </p>
          </section>
          </Reveal>

          <Reveal>
          <section aria-labelledby="healthtech-example" className="card-tint rounded-lg border border-stone-200 bg-ivory-alt p-5 sm:p-8">
            <p className="eyebrow">Illustrative Example</p>
            <h2 id="healthtech-example" className="mt-3 text-2xl leading-tight text-ink sm:text-3xl">
              Clinical hiring is covered. A GTM search isn&rsquo;t.
            </h2>
            <p className="mt-4">
              A digital health COO needs a customer implementation lead before onboarding new
              clients. The in-house recruiter is already running clinician searches tied to
              launch. Moving the internal recruiter onto implementation simply trades one risk
              for another.
            </p>
            <p className="mt-4">
              The internal recruiter keeps clinical hiring. A recruiting partner calibrates the
              implementation role with the COO, sources and screens candidates, coordinates
              interviews, and helps with the offer if that&rsquo;s in scope. The team sees the
              pipeline in its own system, makes the final decision, and keeps the scorecard.
              If the team only needs an early shortlist, hand off sourcing rather than the
              whole search.
            </p>
          </section>
          </Reveal>

          <section aria-labelledby="choose-model">
            <Reveal>
              <h2 id="choose-model" className="text-2xl leading-tight text-ink sm:text-3xl">
                Keep it in-house, bring in help, or hire?
              </h2>
            </Reveal>
            <Stagger as="dl" className="mt-5 grid gap-4 sm:grid-cols-3">
              {OPTIONS.map(({ title, body }) => (
                <div key={title} className="card-tint rounded-lg border border-stone-200 bg-ivory p-5">
                  <dt className="font-semibold text-ink">{title}</dt>
                  <dd className="mt-2 text-sm leading-relaxed">{body}</dd>
                </div>
              ))}
            </Stagger>
          </section>

          <Reveal>
          <section aria-labelledby="handoff-checklist">
            <h2 id="handoff-checklist" className="text-2xl leading-tight text-ink sm:text-3xl">
              Five questions to agree on before you start
            </h2>
            <ol className="mt-4 list-decimal space-y-2 pl-6">
              {CHECKLIST.map((question) => <li key={question}>{question}</li>)}
            </ol>
            <p className="mt-4">
              In the first pipeline update, look at what&rsquo;s reaching the hiring manager, why
              candidates are being screened out, and where the timeline is slipping. A live
              sync is there when you need to adjust the role, the search, or your interview process.
            </p>
          </section>
          </Reveal>

          <Reveal>
          <section aria-labelledby="guide-next" className="rounded-lg bg-ink p-6 text-ivory sm:p-8">
            <h2 id="guide-next" className="text-2xl leading-tight text-ivory sm:text-3xl">Not sure what to hand off?</h2>
            <p className="mt-4 text-stone-300">
              Bring one live role and tell us what your team already covers. We can talk
              through which part we&rsquo;d take on and whether the work needs outside help at all.
            </p>
            <div className="mt-5 flex flex-col flex-wrap items-start gap-3 sm:flex-row sm:items-center">
              <Button href={PRIMARY_CTA_HREF} variant="inverse" trackId="fractional_guide_hiring_call">
                {PRIMARY_CTA_LABEL}
              </Button>
              <Link href="/resources/recruiting-partnership" className="inline-flex min-h-11 min-w-11 items-center text-sm font-semibold text-ivory underline underline-offset-4 hover:text-white">
                See what JGR Talent takes on
              </Link>
            </div>
          </section>
          </Reveal>

          <Reveal>
          <p className="text-sm">
            Comparing engagement options? See{" "}
            <Link href="/fractional-recruiting" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
              JGR Talent&rsquo;s fractional recruiting services
            </Link>
            . If you&rsquo;re hiring in software, see how we support{" "}
            <Link href="/series-a-saas" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
              Series A B2B SaaS teams
            </Link>.
          </p>
          </Reveal>
        </div>
      </Container>
    </article>
  );
}
