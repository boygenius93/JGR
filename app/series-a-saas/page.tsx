import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { FAQAccordion, type FAQItem } from "@/components/FAQAccordion";
import { OfferCards } from "@/components/OfferCards";
import { PRIMARY_CTA_HREF, PRIMARY_CTA_LABEL } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Series A SaaS Recruiting, Stuck Searches",
  description:
    "Stuck on a key hire with no recruiter on your team? JGR Talent runs the search for Series A B2B SaaS teams. Scoped up front.",
  path: "/series-a-saas",
});

const FAMILIAR = [
  "The role has been open for weeks, and sourcing falls to a founder or the hiring manager between meetings.",
  "The applicants who come in don't match what the job actually needs.",
  "Nobody has time to reach out to people who aren't looking.",
  "Interviews keep stalling, and candidates go quiet while feedback waits.",
  "The work the new hire should own is still sitting with the team.",
  "You're not sure whether the problem is the pipeline, the role or the process.",
];

const STEPS = [
  {
    title: "Understand.",
    body: "We learn your business, the hire and where the search is getting stuck.",
  },
  {
    title: "Calibrate.",
    body: "We agree on what the hire needs to own, what good looks like, compensation and how you'll interview. You get a one-page search brief and a screening scorecard.",
  },
  {
    title: "Search.",
    body: "We map the market, reach out to relevant candidates, including people who aren't looking, and screen them against the agreed bar.",
  },
  {
    title: "Present.",
    body: "You get curated candidates with context: who we recommend and why they meet the bar. You see the pipeline as it moves.",
  },
  {
    title: "Decide and close.",
    body: "Your team runs the interviews and makes every hiring decision. If you want us through the offer, we agree on that up front.",
  },
];

const FAQS: FAQItem[] = [
  {
    question: "How does pricing work?",
    answer:
      "You pay for the recruiting work itself, scoped up front. We set the scope and fee together before we start, and we'll walk you through it on the call.",
  },
  {
    question: "Is there a placement fee?",
    answer: "No. There's no placement fee.",
  },
  {
    question: "How long does it take?",
    answer:
      "A Sourcing Sprint runs 2–4 weeks and ends with a shortlist. Foundational and Growth partnerships start with a 90-day commitment. Audit timelines are agreed when we scope the work.",
  },
  {
    question: "What does our team still own?",
    answer:
      "The hiring decision, always. You run the interviews and decide who gets the offer, unless we agree otherwise. You also keep the scorecards, process and market intel we build together.",
  },
  {
    question: "We don't have a recruiter. Who runs this day to day?",
    answer:
      "We do, with your founders and hiring managers. We work inside your applicant tracking system, or help you set one up if you don't have one.",
  },
  {
    question: "Can we bring you in for just one search or a short sprint?",
    answer:
      "Yes. The Sourcing Sprint covers one role over 2–4 weeks and ends with a shortlist. Your team takes it from interviews through offer.",
  },
];

export default function SeriesASaasPage() {
  return (
    <>
      <section className="border-b border-stone-200 bg-ivory pb-12 pt-12 sm:pb-16 sm:pt-16">
        <Container>
          <p className="eyebrow">Hand off what&rsquo;s stuck.</p>
          <h1 className="mt-5 max-w-3xl text-4xl leading-[1.08] text-ink sm:text-5xl lg:text-[3.25rem]">
            Stuck on a critical hire? We&rsquo;ll get the search moving.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-600 sm:text-xl">
            JGR Talent (Just Genius Recruiting) runs recruiting for U.S. Series A B2B SaaS teams of 15–60 people with no recruiter yet. Any function: sales, customer success, engineering, product, operations or finance.
          </p>
          <div className="mt-8">
            <Button href={PRIMARY_CTA_HREF} size="lg" trackId="series_a_hero_book_hiring_call">
              {PRIMARY_CTA_LABEL}
            </Button>
          </div>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone-600">
            You pay for the recruiting work itself, scoped up front. You keep the hiring decision.
          </p>
        </Container>
      </section>

      <section className="py-14 sm:py-20" aria-labelledby="sound-familiar">
        <Container>
          <h2 id="sound-familiar" className="text-3xl leading-tight sm:text-4xl">Sound familiar?</h2>
          <ul className="mt-8 grid max-w-3xl gap-3">
            {FAMILIAR.map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-md border border-stone-200 bg-ivory px-5 py-4 text-stone-700">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-lg text-ink">If one of these sounds like your team, we can help.</p>
        </Container>
      </section>

      <section className="border-y border-stone-200 bg-ivory-alt py-14 sm:py-20" aria-labelledby="how-search-moves">
        <Container>
          <h2 id="how-search-moves" className="max-w-2xl text-3xl leading-tight sm:text-4xl">
            How JGR Talent gets a search moving
          </h2>
          <ol className="mt-8 max-w-3xl space-y-6">
            {STEPS.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-semibold text-ivory">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-lg text-ink">{step.title}</h3>
                  <p className="mt-1 leading-relaxed text-stone-600">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-3xl leading-relaxed text-stone-700">
            If the search isn&rsquo;t moving, we&rsquo;ll show you what we&rsquo;re learning and agree on what to change.
          </p>
          <p className="mt-3 max-w-3xl leading-relaxed text-stone-700">
            Your team keeps the hiring decision, and the scorecards, process and market intel stay with you afterward.
          </p>
        </Container>
      </section>

      <OfferCards showSecondary={false} />

      {/*
        PROOF BLOCK: DISABLED. Enable only after Derek supplies approved client material.
        ## H2: What clients say about working with JGR Talent
        [CLIENT RESULT: needs Derek's approved proof]
        [CLIENT QUOTE: needs Derek's approved proof]
        [CLIENT LOGOS: optional, only with permission]
      */}

      <section className="border-t border-stone-200 py-14 sm:py-20" aria-labelledby="series-a-faq">
        <Container>
          <h2 id="series-a-faq" className="text-3xl leading-tight sm:text-4xl">Common questions</h2>
          <div className="mt-8 max-w-3xl">
            <FAQAccordion items={FAQS} />
          </div>
        </Container>
      </section>

      <section className="bg-ink py-16 text-ivory sm:py-20">
        <Container>
          <p className="eyebrow text-accent-soft">Hand off what&rsquo;s stuck.</p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-stone-300">
            Tell us what the hire needs to own and where the search is getting stuck. In 30 minutes, we&rsquo;ll talk through what your team can own and where JGR Talent could help.
          </p>
          <div className="mt-8">
            <Button href={PRIMARY_CTA_HREF} variant="inverse" size="lg" trackId="series_a_final_book_hiring_call">
              {PRIMARY_CTA_LABEL}
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
