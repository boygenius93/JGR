import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Tagline } from "@/components/Tagline";
import { FAQAccordion, type FAQItem } from "@/components/FAQAccordion";
import { Reveal, Stagger } from "@/components/Reveal";
import { CONTACT_EMAIL, PRIMARY_CTA_LABEL } from "@/lib/constants";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { HiringBriefInlineCta } from "@/components/HiringBriefInlineCta";
import { buildPageMetadata } from "@/lib/metadata";

// Primary calls on this page are for a Series A SaaS search.
// The Seed or Series B sentence keeps an untagged /book link so stage is not guessed.
const SERIES_A_BOOK_HREF = "/book?help=series-a-saas";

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

const DELIVERABLES = [
  {
    title: "Brief and scorecard",
    body: "A calibrated one-page search brief and a screening scorecard before outreach starts.",
  },
  {
    title: "Candidates and why they fit",
    body: "Outbound-sourced candidates, with context on why each person fits.",
  },
  {
    title: "A pipeline you can see",
    body: "Async weekly pipeline updates in your ATS, with live check-ins whenever calibration or hiring decisions need a conversation.",
  },
];

const ENGAGEMENTS = [
  {
    title: "Sourcing Sprint",
    body: "A fixed fee for one role, in 2 weeks. Built for the sales, customer success, engineering, product, or operations seat a founder is still sourcing around the rest of the week.",
    href: "/talent-projects/sourcing-sprint",
    label: "See how a Sourcing Sprint works",
  },
  {
    title: "Fractional Partnership",
    body: "Foundational or Growth, with a 90-day initial commitment, when the priority SaaS searches need someone running them with your founder or your recruiter.",
    href: "/fractional-recruiting",
    label: "Read about fractional partnerships",
  },
  {
    title: "Recruiting Audit",
    body: "A fixed-scope look at why a SaaS search is slow, delivered as a 30/60/90-day plan your team can run.",
    href: "/talent-projects/recruiting-audit",
    label: "See the Recruiting Audit",
  },
];

const FAQS: FAQItem[] = [
  {
    question: "Can you work alongside our founders, or alongside a recruiter we already have?",
    answer:
      "Both. With no recruiter on the team, we run the search with the founder and the hiring manager. When a solo recruiter is already at capacity, they stay on the searches they are running and we take the open one. We work in your applicant tracking system, or help you set one up.",
  },
  {
    question: "How do fixed and monthly scopes work?",
    answer:
      "You pay for the recruiting work itself, scoped up front. A Sourcing Sprint or a Recruiting Audit is a fixed fee for that piece of work. A Foundational or Growth partnership is a monthly fee with a 90-day initial commitment. Accepting an offer does not add a second charge.",
  },
  {
    question: "What does the timeline look like for one stuck search, and for an ongoing partnership?",
    answer:
      "One stuck search can be a Sourcing Sprint: one role over 2 weeks, ending with a calibrated candidate slate. An ongoing partnership begins with 90 days and covers the priority searches we name with you. If you want a Recruiting Audit first, we set that timeline when we scope the plan.",
  },
];

export default function SeriesASaasPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Who We Help", path: "/who-we-help" },
          { name: "SaaS Teams", path: "/series-a-saas" },
        ]}
      />
      <section className="border-b border-stone-200 bg-ivory pb-12 pt-12 sm:pb-16 sm:pt-16">
        <Container>
          <Tagline className="hero-in" />
          <h1 className="hero-rise hero-d1 mt-5 max-w-3xl text-4xl leading-[1.08] text-ink sm:text-5xl lg:text-[3.25rem]">
            Stuck on a critical hire? We&rsquo;ll get the search moving.
          </h1>
          <p className="hero-in hero-d2 mt-6 max-w-2xl text-lg leading-relaxed text-stone-600 sm:text-xl">
            JGR Talent (Just Genius Recruiting) runs recruiting alongside U.S. B2B SaaS teams, especially Series A startups of 15 to 75 people hiring across sales, customer success, engineering, product, operations, and finance.
          </p>
          <p className="hero-in hero-d2 mt-4 max-w-2xl text-lg leading-relaxed text-stone-600">
            Building at Seed, scaling into Series B, or working with a solo recruiter at capacity? We run this same work alongside your team.{" "}
            <Link href="/book" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">{PRIMARY_CTA_LABEL}</Link>
            {" "}and tell us about the role.
          </p>
          <div className="hero-in hero-d3 mt-8">
            <Button href={SERIES_A_BOOK_HREF} size="lg" trackId="series_a_hero_book_hiring_call">
              {PRIMARY_CTA_LABEL}
            </Button>
          </div>
          <p className="hero-in hero-d4 mt-4 max-w-xl text-sm leading-relaxed text-stone-600">
            You keep the hiring decision, and the scorecards and process stay with your team.
          </p>
        </Container>
      </section>

      <section className="py-14 sm:py-20" aria-labelledby="sound-familiar">
        <Container>
          <Reveal>
            <h2 id="sound-familiar" className="text-3xl leading-tight sm:text-4xl">Sound familiar?</h2>
          </Reveal>
          <Stagger as="ul" className="mt-8 grid max-w-3xl gap-3">
            {FAMILIAR.map((item) => (
              <li key={item} className="card-tint flex items-start gap-3 rounded-md border border-stone-200 bg-ivory px-5 py-4 text-stone-700">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </Stagger>
          <Reveal>
            <p className="mt-8 text-lg text-ink">If one of these sounds like your team, we can help.</p>
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-stone-200 bg-ivory-alt py-14 sm:py-20" aria-labelledby="what-you-get-day-one">
        <Container>
          <Reveal>
            <h2 id="what-you-get-day-one" className="max-w-2xl text-3xl leading-tight sm:text-4xl">
              What you get from day one
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-600">
              How a search moves once we start.
            </p>
          </Reveal>
          <Stagger as="ol" className="mt-8 grid max-w-5xl gap-6 lg:grid-cols-3">
            {DELIVERABLES.map((item, index) => (
              <li key={item.title} className="card-tint rounded-lg border border-stone-200 bg-ivory p-6">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-sm font-semibold text-ivory">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-lg text-ink">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-stone-600">{item.body}</p>
              </li>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="py-14 sm:py-20" aria-labelledby="who-youll-work-with">
        <Container>
          <Reveal>
            <h2 id="who-youll-work-with" className="text-3xl leading-tight sm:text-4xl">Who you&rsquo;ll work with</h2>
          </Reveal>
          <Stagger className="mt-8 grid max-w-3xl gap-6 sm:grid-cols-2">
            <article className="flex gap-4">
              <Image src="/images/derek.jpg" alt="" width={72} height={72} className="h-[72px] w-[72px] shrink-0 rounded-full object-cover" />
              <div>
                <h3 className="text-lg text-ink">Derek Johnson</h3>
                <p className="mt-1 text-sm leading-relaxed text-stone-600">
                  Derek has spent more than six years recruiting inside growing healthcare and technology companies, hiring across go-to-market, G&amp;A, engineering, product and clinical teams.
                </p>
              </div>
            </article>
            <article className="flex gap-4">
              <Image src="/images/simone-king.jpg" alt="" width={72} height={72} className="h-[72px] w-[72px] shrink-0 rounded-full object-cover object-[50%_20%]" />
              <div>
                <h3 className="text-lg text-ink">Simone King</h3>
                <p className="mt-1 text-sm leading-relaxed text-stone-600">
                  Simone King is a recruiter, talent operations leader and U.S. Air Force veteran with more than six years of recruiting experience.
                </p>
              </div>
            </article>
          </Stagger>
          <Reveal>
          <p className="mt-6">
            <Link href="/about" className="inline-flex min-h-11 min-w-11 items-center text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
              Read more about Derek and Simone
            </Link>
          </p>
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-stone-200 bg-ivory-alt py-14 sm:py-20" aria-labelledby="saas-engagements">
        <Container>
          <Reveal>
            <h2 id="saas-engagements" className="max-w-2xl text-3xl leading-tight sm:text-4xl">
              How a SaaS team can bring us in
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-600">
              Match the engagement to the search in front of you.
            </p>
          </Reveal>
          <Stagger className="mt-8 grid gap-6 lg:grid-cols-3">
            {ENGAGEMENTS.map((item) => (
              <article key={item.title} className="card-tint flex h-full flex-col rounded-lg border border-stone-200 bg-ivory p-6">
                <h3 className="text-xl leading-snug text-ink">{item.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-stone-600">{item.body}</p>
                <Link href={item.href} className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
                  {item.label}
                </Link>
              </article>
            ))}
          </Stagger>
        </Container>
      </section>

      {/*
        PROOF BLOCK: DISABLED. Enable only after Derek supplies approved client material.
        ## H2: What clients say about working with JGR Talent
        [CLIENT RESULT: needs Derek's approved proof]
        [CLIENT QUOTE: needs Derek's approved proof]
        [CLIENT LOGOS: optional, only with permission]
      */}

      <Reveal>
      <section className="py-14 sm:py-20" aria-labelledby="series-a-faq">
        <Container>
          <h2 id="series-a-faq" className="text-3xl leading-tight sm:text-4xl">Common questions</h2>
          <div className="mt-8 max-w-3xl">
            <FAQAccordion items={FAQS} />
          </div>
          <p className="mt-6">
            <Link href="/faq" className="inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
              Read the full FAQ
            </Link>
          </p>
        </Container>
      </section>
      </Reveal>

      <section className="bg-ink py-16 text-ivory sm:py-20">
        <Reveal>
        <Container>
          <Tagline tone="dark" />
          <h2 className="mt-6 max-w-2xl text-3xl leading-[1.1] text-ivory sm:text-4xl">
            Bring us the role that&rsquo;s stuck.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-stone-300">
            Name the role that has been sitting open. In 30 minutes, we&rsquo;ll talk through what the hire needs to own and how we&rsquo;d run the search alongside your team, whether you&rsquo;re Seed, Series A, or scaling past it.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button href={SERIES_A_BOOK_HREF} variant="inverse" size="lg" trackId="series_a_final_book_hiring_call">
              {PRIMARY_CTA_LABEL}
            </Button>
            <Button href={`mailto:${CONTACT_EMAIL}`} variant="inverse-outline" size="lg" trackId="series_a_final_email">
              Email the Team
            </Button>
          </div>
        </Container>
        </Reveal>
      </section>

      <HiringBriefInlineCta content="series_a_saas" />
    </>
  );
}
