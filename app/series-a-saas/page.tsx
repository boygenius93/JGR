import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Tagline } from "@/components/Tagline";
import { FAQAccordion, type FAQItem } from "@/components/FAQAccordion";
import { OfferCards } from "@/components/OfferCards";
import { TestimonialCard } from "@/components/TestimonialCard";
import { CONTACT_EMAIL, PRIMARY_CTA_HREF, PRIMARY_CTA_LABEL } from "@/lib/constants";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { buildPageMetadata } from "@/lib/metadata";
import { TESTIMONIALS } from "@/lib/testimonials-data";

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
      "You pay for the recruiting work itself, scoped up front. The Sourcing Sprint and talent projects like the Recruiting Audit are a fixed fee. Fractional Partnerships are a monthly fee and start with a 90-day commitment. We agree on the scope and fee with you before work starts, and we'll walk you through it on the call.",
  },
  {
    question: "Do you charge per hire?",
    answer:
      "No. The fee covers the recruiting work we agree on, and it stays the same whether or not you make a hire.",
  },
  {
    question: "How long does it take?",
    answer:
      "A Sourcing Sprint runs 2 to 4 weeks and ends with a shortlist. Foundational and Growth partnerships start with a 90-day commitment. Audit timelines are agreed when we scope the work.",
  },
  {
    question: "What does our team still own?",
    answer:
      "The hiring decision, always. You run the interviews and decide who gets the offer, unless we agree otherwise. You also keep the scorecards, process and market intel we build together.",
  },
  {
    question: "Who runs this day to day?",
    answer:
      "We do, alongside your founders and hiring managers, and alongside your recruiter if you have one. We work in your applicant tracking system, or help you set one up. Your team makes the hiring decision.",
  },
  {
    question: "Can we bring you in for just one search or a short sprint?",
    answer:
      "Yes. The Sourcing Sprint covers one role over 2 to 4 weeks and ends with a shortlist. Your team takes it from interviews through offer.",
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
          <Tagline />
          <h1 className="mt-5 max-w-3xl text-4xl leading-[1.08] text-ink sm:text-5xl lg:text-[3.25rem]">
            Stuck on a critical hire? We&rsquo;ll get the search moving.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-600 sm:text-xl">
            JGR Talent (Just Genius Recruiting) runs recruiting for U.S. Series A B2B SaaS teams of 15 to 75 people with no recruiter yet. That can be sales, customer success, engineering, product, operations or finance.
          </p>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-600">
            Well-funded Seed ($5M+) or Series B? We run this same work for teams at other stages too.{" "}
            <Link href="/book" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">{PRIMARY_CTA_LABEL}</Link>
            {" "}and tell us about the role.
          </p>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-600">
            Already have a recruiter and one search nobody can cover? Your recruiter keeps the searches they own, and we take that one.{" "}
            <Link href="/resources/when-to-hire-a-fractional-recruiter" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
              See when to add a fractional recruiter
            </Link>
            .
          </p>
          <div className="mt-8">
            <Button href={PRIMARY_CTA_HREF} size="lg" trackId="series_a_hero_book_hiring_call">
              {PRIMARY_CTA_LABEL}
            </Button>
          </div>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone-600">
            You keep the hiring decision, and the scorecards and process stay with your team.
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

      <section className="py-14 sm:py-20" aria-labelledby="who-youll-work-with">
        <Container>
          <h2 id="who-youll-work-with" className="text-3xl leading-tight sm:text-4xl">Who you&rsquo;ll work with</h2>
          <div className="mt-8 grid max-w-3xl gap-6 sm:grid-cols-2">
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
          </div>
          <p className="mt-6">
            <Link href="/about" className="inline-flex min-h-11 min-w-11 items-center text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
              Read more about Derek and Simone
            </Link>
          </p>
        </Container>
      </section>

      <section className="border-t border-stone-200 bg-ivory py-14 sm:py-20" aria-labelledby="series-a-proof">
        <Container>
          <h2 id="series-a-proof" className="text-3xl leading-tight sm:text-4xl">What people who&rsquo;ve worked with Derek say</h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {TESTIMONIALS.slice(0, 3).map((testimonial) => (
              <TestimonialCard key={testimonial.name} testimonial={testimonial} />
            ))}
          </div>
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
          <Tagline tone="dark" />
          <h2 className="mt-6 max-w-2xl text-3xl leading-[1.1] text-ivory sm:text-4xl">
            Bring us the role that&rsquo;s stuck.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-stone-300">
            Tell us about the search that keeps landing back on your calendar. In 30 minutes, we&rsquo;ll talk through what the hire needs to own, where the search is stuck, and how we&rsquo;d run it with you.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button href={PRIMARY_CTA_HREF} variant="inverse" size="lg" trackId="series_a_final_book_hiring_call">
              {PRIMARY_CTA_LABEL}
            </Button>
            <Button href={`mailto:${CONTACT_EMAIL}`} variant="inverse-outline" size="lg" trackId="series_a_final_email">
              Email the Team
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
