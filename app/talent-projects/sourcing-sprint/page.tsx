import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { CTASection } from "@/components/CTASection";
import { FAQAccordion, type FAQItem } from "@/components/FAQAccordion";
import { Reveal, Stagger } from "@/components/Reveal";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { PRIMARY_CTA_LABEL } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Sourcing Sprint: A Shortlist for One Role",
  description:
    "A fixed-fee Sourcing Sprint from JGR Talent: one role in 2 weeks, ending with a calibrated candidate slate. Optional live recruiter screening covers initial phone screens. Your team runs interviews and offers.",
  path: "/talent-projects/sourcing-sprint",
});

const COVERS = [
  {
    title: "Candidate profile calibration.",
    body: "We agree with you on who is worth interviewing before outreach starts.",
  },
  {
    title: "Talent-market mapping.",
    body: "We look at where those people actually work.",
  },
  {
    title: "Passive candidate outreach.",
    body: "We reach people who are not applying.",
  },
  {
    title: "Candidate presentation.",
    body: "You get a calibrated slate and a reason each person is worth the interview.",
  },
];

const FAQS: FAQItem[] = [
  {
    question: "Can we bring you in for just one search or a short sprint?",
    answer:
      "Yes. The Sourcing Sprint covers one role over 2 weeks and ends with a calibrated candidate slate. Your team runs interviews and offers. If you want us to run one search through offer support, we can scope that separately as a defined project.",
  },
  {
    question: "How long does a Sourcing Sprint take?",
    answer: "A Sourcing Sprint runs 2 weeks. You get a calibrated candidate slate for that role, and your team runs interviews and offers.",
  },
  {
    question: "Can you run the initial phone screens?",
    answer:
      "Yes. Live recruiter screening is an optional add-on for teams that want those screens included with the slate. Later interviews and the hiring decision stay with your team.",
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
      "On the call, you'll talk with the JGR Talent team about one role or bottleneck. We'll ask what the hire needs to own and where the search is stuck, and tell you honestly whether outside help makes sense. If it's a fit, we'll send a written scope and fee after the call.",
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
          <p className="eyebrow hero-in">Talent Projects</p>
          <h1 className="hero-rise hero-d1 mt-4 max-w-3xl text-4xl leading-[1.08] text-ink sm:text-5xl">
            A Sourcing Sprint for one role.
          </h1>
          <p className="hero-in hero-d2 mt-6 max-w-2xl text-lg leading-relaxed text-stone-700">
            JGR Talent (Just Genius Recruiting) runs a Sourcing Sprint when your team needs candidates for one role and can run interviews and offers itself. Over 2 weeks we map the market, reach out to candidates and present a calibrated slate, with a note on why each person is worth interviewing. Your team takes it from interviews through offer.
          </p>
          <p className="hero-in hero-d2 mt-4 max-w-2xl text-lg leading-relaxed text-stone-700">
            Live recruiter screening is available as an add-on if you want JGR Talent to handle the initial phone screens in addition to the slate.
          </p>
          <p className="hero-in hero-d3 mt-4 italic text-stone-600">Fixed fee, one role, 2 weeks</p>
          <div className="hero-in hero-d4 mt-8">
            <Button href="/book?help=sourcing" size="lg" trackId="sourcing_sprint_hero_book">
              {PRIMARY_CTA_LABEL}
            </Button>
          </div>
        </Container>
      </section>

      <Reveal>
      <section className="py-14 sm:py-20" aria-labelledby="who-its-for">
        <Container>
          <h2 id="who-its-for" className="text-3xl leading-tight sm:text-4xl">Who it&apos;s for</h2>
          <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed text-stone-700">
            <p>Teams that can interview and close, and need candidates for one role.</p>
            <p>If the pipeline is the gap, this is the project. It works the same way for a SaaS hire or a healthcare hire.</p>
          </div>
        </Container>
      </section>
      </Reveal>

      <section className="border-y border-stone-200 bg-ivory-alt py-14 sm:py-20" aria-labelledby="what-the-sprint-covers">
        <Container>
          <Reveal>
            <h2 id="what-the-sprint-covers" className="text-3xl leading-tight sm:text-4xl">What the sprint covers</h2>
          </Reveal>
          <Stagger as="ul" className="mt-6 max-w-3xl space-y-3">
            {COVERS.map((item) => (
              <li key={item.title} className="flex items-start gap-3 leading-relaxed text-stone-700">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span>
                  <strong className="text-ink">{item.title}</strong> {item.body}
                </span>
              </li>
            ))}
          </Stagger>
        </Container>
      </section>

      <Reveal>
      <section className="py-14 sm:py-20" aria-labelledby="what-you-get">
        <Container>
          <h2 id="what-you-get" className="text-3xl leading-tight sm:text-4xl">What you get</h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-stone-700">
            A calibrated candidate slate for one role, and a note on why each person is worth your team&apos;s time.
          </p>
        </Container>
      </section>
      </Reveal>

      <Reveal>
      <section className="border-y border-stone-200 bg-ivory-alt py-14 sm:py-20" aria-labelledby="what-your-team-still-owns">
        <Container>
          <h2 id="what-your-team-still-owns" className="text-3xl leading-tight sm:text-4xl">What your team still owns</h2>
          <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed text-stone-700">
            <p>Interviews, offers, and every hiring decision. You also keep the scorecards, process and market intel we build together.</p>
          </div>
        </Container>
      </section>
      </Reveal>

      <Reveal>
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
      </Reveal>

      <Reveal>
      <section className="border-y border-stone-200 bg-ivory-alt py-14 sm:py-20" aria-labelledby="how-the-fee-works">
        <Container>
          <h2 id="how-the-fee-works" className="text-3xl leading-tight sm:text-4xl">How the fee works</h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-stone-700">
            You pay for the recruiting work itself, scoped up front. The Sourcing Sprint and talent projects like the Recruiting Audit are a fixed fee. We agree on the scope and fee with you before work starts, and we&apos;ll walk you through it on the call.
          </p>
        </Container>
      </section>
      </Reveal>

      <Reveal>
      <section className="py-14 sm:py-20" aria-labelledby="common-questions">
        <Container>
          <h2 id="common-questions" className="text-3xl leading-tight sm:text-4xl">Common questions</h2>
          <div className="mt-8 max-w-3xl">
            <FAQAccordion items={FAQS} />
          </div>
        </Container>
      </section>
      </Reveal>

      <CTASection
        bookHref="/book?help=sourcing"
        heading="Tell us who you need to find."
        body="Bring one role and what makes someone worth interviewing. In 30 minutes, we’ll talk through the market, the slate and what your team runs from there."
      />
    </>
  );
}
