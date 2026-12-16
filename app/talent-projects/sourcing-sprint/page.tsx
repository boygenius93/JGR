import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { CTASection } from "@/components/CTASection";
import { FAQAccordion, type FAQItem } from "@/components/FAQAccordion";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { PRIMARY_CTA_LABEL } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Sourcing Sprint: A Shortlist for One Role",
  description:
    "A fixed-fee Sourcing Sprint from JGR Talent: we map the market, reach out to candidates for one role and present a shortlist in 2 to 4 weeks. Your team runs interviews and offers.",
  path: "/talent-projects/sourcing-sprint",
});

const COVERS = [
  {
    title: "Candidate profile calibration.",
    body: "We calibrate the candidate profile with your team.",
  },
  {
    title: "Talent-market mapping.",
    body: "We map the market for the role.",
  },
  {
    title: "Passive candidate outreach.",
    body: "We reach out to candidates, including people who aren't looking.",
  },
  {
    title: "Candidate presentation.",
    body: "We present a shortlist, with a note on why each person is worth interviewing.",
  },
];

const FAQS: FAQItem[] = [
  {
    question: "Can we bring you in for just one search or a short sprint?",
    answer:
      "Yes. The Sourcing Sprint covers one role over 2 to 4 weeks and ends with a shortlist; your team runs interviews and offers. If you want us to run one search through offer support, we can scope that separately as a defined project.",
  },
  {
    question: "How long does a Sourcing Sprint take?",
    answer: "A Sourcing Sprint runs 2 to 4 weeks and ends with a shortlist.",
  },
  {
    question: "Do you charge per hire?",
    answer:
      "No. The fee covers the recruiting work we agree on, and it stays the same whether or not you make a hire.",
  },
  {
    question: "We don't have a recruiter. Who runs this day to day?",
    answer:
      "We do, with your founders and hiring managers. We work inside your applicant tracking system, or help you set one up if you don't have one. We agree up front on who owns each step, and your team makes the hiring decision.",
  },
  {
    question: "What's the difference between a Fractional Partnership and a Talent Project?",
    answer:
      "A Fractional Partnership is ongoing monthly recruiting support for companies with continuous hiring demand, starting with a 90-day commitment. Talent Projects are fixed-scope engagements for a specific problem, like a Sourcing Sprint for one role, a Recruiting Audit, or setting up an ATS. No ongoing commitment is required.",
  },
  {
    question: "What happens on the call?",
    answer:
      "On the call, you'll talk with Derek or Simone about one role or bottleneck. We'll ask what the hire needs to own and where the search is stuck, and tell you honestly whether outside help makes sense. If it's a fit, we'll send a written scope and fee after the call.",
  },
];

export default function SourcingSprintPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Talent Projects", path: "/talent-projects" },
          { name: "Sourcing Sprint", path: "/talent-projects/sourcing-sprint" },
        ]}
      />

      <section className="border-b border-stone-200 bg-ivory pb-12 pt-12 sm:pb-16 sm:pt-16">
        <Container>
          <p className="eyebrow">Talent Projects</p>
          <h1 className="mt-4 max-w-3xl text-4xl leading-[1.08] text-ink sm:text-5xl">
            A Sourcing Sprint for one role.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-700">
            JGR Talent (Just Genius Recruiting) runs a Sourcing Sprint when your team needs candidates for one role and can run interviews and offers itself. We map the market, reach out to candidates and present a shortlist, with a note on why each person is worth interviewing. Your team takes it from interviews through offer.
          </p>
          <p className="mt-4 italic text-stone-600">Fixed fee, one role, 2 to 4 weeks</p>
          <div className="mt-8">
            <Button href="/book?help=sourcing" size="lg" trackId="sourcing_sprint_hero_book">
              {PRIMARY_CTA_LABEL}
            </Button>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-20" aria-labelledby="who-its-for">
        <Container>
          <h2 id="who-its-for" className="text-3xl leading-tight sm:text-4xl">Who it&apos;s for</h2>
          <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed text-stone-700">
            <p>Teams that need candidates for one role and can run interviews and offers themselves.</p>
            <p>If you only need a shortlist, choose a Sourcing Sprint. We show why each candidate is worth interviewing, and your team keeps interviews and offers.</p>
            <p>If your team can run interviews and close hires but needs a stronger pipeline, we can focus on finding, engaging and screening candidates against criteria we agree on together.</p>
            <p>Series A B2B SaaS teams of 15 to 60 people are where we do our best work, and we partner with growing teams at other stages too. We recruit for healthcare and healthtech teams, from a clinical lead for a new care program to the people behind a health system rollout.</p>
          </div>
        </Container>
      </section>

      <section className="border-y border-stone-200 bg-ivory-alt py-14 sm:py-20" aria-labelledby="what-the-sprint-covers">
        <Container>
          <h2 id="what-the-sprint-covers" className="text-3xl leading-tight sm:text-4xl">What the sprint covers</h2>
          <ul className="mt-6 max-w-3xl space-y-3">
            {COVERS.map((item) => (
              <li key={item.title} className="flex items-start gap-3 leading-relaxed text-stone-700">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span>
                  <strong className="text-ink">{item.title}</strong> {item.body}
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-14 sm:py-20" aria-labelledby="what-you-get">
        <Container>
          <h2 id="what-you-get" className="text-3xl leading-tight sm:text-4xl">What you get</h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-stone-700">
            A shortlist for one role, with a note on why each person is worth interviewing. A Sourcing Sprint runs 2 to 4 weeks and ends with a shortlist.
          </p>
        </Container>
      </section>

      <section className="border-y border-stone-200 bg-ivory-alt py-14 sm:py-20" aria-labelledby="what-your-team-still-owns">
        <Container>
          <h2 id="what-your-team-still-owns" className="text-3xl leading-tight sm:text-4xl">What your team still owns</h2>
          <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed text-stone-700">
            <p>Interviews and offers. Your team takes it from interviews through offer.</p>
            <p>The hiring decision, always. You run interviews and decide who gets the offer, unless we agree otherwise. You also keep the scorecards, process and market intel we build together.</p>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-20" aria-labelledby="help-through-the-offer">
        <Container>
          <h2 id="help-through-the-offer" className="max-w-3xl text-3xl leading-tight sm:text-4xl">If you want help through the offer</h2>
          <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed text-stone-700">
            <p>A sourcing sprint ends when we present candidates. If you want us to run the search through offer, we scope that separately.</p>
            <p>
              If your team needs someone to own recruiting across one or more priority searches, see{" "}
              <Link href="/fractional-recruiting" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
                fractional recruiting
              </Link>
              .
            </p>
          </div>
        </Container>
      </section>

      <section className="border-y border-stone-200 bg-ivory-alt py-14 sm:py-20" aria-labelledby="how-the-fee-works">
        <Container>
          <h2 id="how-the-fee-works" className="text-3xl leading-tight sm:text-4xl">How the fee works</h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-stone-700">
            You pay for the recruiting work itself, scoped up front. The Sourcing Sprint and talent projects like the Recruiting Audit are a fixed fee. We agree on the scope and fee with you before work starts, and we&apos;ll walk you through it on the call.
          </p>
        </Container>
      </section>

      <section className="py-14 sm:py-20" aria-labelledby="common-questions">
        <Container>
          <h2 id="common-questions" className="text-3xl leading-tight sm:text-4xl">Common questions</h2>
          <div className="mt-8 max-w-3xl">
            <FAQAccordion items={FAQS} />
          </div>
        </Container>
      </section>

      <CTASection
        bookHref="/book?help=sourcing"
        heading="Tell us who you need to find."
        body="Bring one role and what makes someone worth interviewing. In 30 minutes, we’ll talk through the market, the shortlist and what your team runs from there."
      />
    </>
  );
}
