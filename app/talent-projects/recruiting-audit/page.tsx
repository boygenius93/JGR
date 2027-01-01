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
  title: "Recruiting Audit: Find What's Slowing Your Hiring",
  description:
    "A fixed-scope Recruiting Audit from JGR Talent. We review your current process, funnel, interviews and ATS to find what's slowing hiring down, and give you a practical 30/60/90-day plan.",
  path: "/talent-projects/recruiting-audit",
});

const COVERS = [
  "Current-state assessment",
  "Funnel and bottleneck analysis",
  "Interview and ATS review",
  "30/60/90-day action plan",
];

const FAQS: FAQItem[] = [
  {
    question: "Can we audit our recruiting process ourselves first?",
    answer:
      "Yes. Walk through funnel, role clarity, interviews, follow-up and tools with your own team. If you want a written checklist for that pass, start with How to audit your recruiting process.",
    answerContent: (
      <>
        Yes. Walk through funnel, role clarity, interviews, follow-up and tools with your own team. If you want a written checklist for that pass, start with{" "}
        <Link href="/resources/how-to-audit-your-recruiting-process" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
          How to audit your recruiting process
        </Link>
        .
      </>
    ),
  },
  {
    question: "What's the difference between a Fractional Partnership and a Talent Project?",
    answer:
      "A Fractional Partnership is ongoing monthly recruiting support for companies with continuous hiring demand, starting with a 90-day commitment. Talent Projects are fixed-scope engagements for a specific problem, like a Sourcing Sprint for one role, a Recruiting Audit, or setting up an ATS. No ongoing commitment is required.",
  },
  {
    question: "How long does an audit take?",
    answer: "Audit timelines are agreed when we scope the work.",
  },
  {
    question: "Do you charge per hire?",
    answer:
      "No. The fee covers the recruiting work we agree on, and it stays the same whether or not you make a hire.",
  },
  {
    question: "Who do you work with?",
    answer:
      "People who know hiring is slow and want a straight read on why. Founders, People leads, COOs, and teams that already have a recruiter.",
  },
  {
    question: "What happens on the call?",
    answer:
      "On the call, you'll talk with the JGR Talent team about one role or bottleneck. We'll ask what the hire needs to own and where the search is stuck, and tell you honestly whether outside help makes sense. If it's a fit, we'll send a written scope and fee after the call.",
  },
];

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function RecruitingAuditPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Talent Projects", path: "/talent-projects" },
          { name: "Recruiting Audit", path: "/talent-projects/recruiting-audit" },
        ]}
      />

      <section className="border-b border-stone-200 bg-ivory pb-12 pt-12 sm:pb-16 sm:pt-16">
        <Container>
          <p className="eyebrow hero-in">Talent Projects</p>
          <h1 className="hero-rise hero-d1 mt-4 max-w-3xl text-4xl leading-[1.08] text-ink sm:text-5xl">
            A Recruiting Audit to find what&apos;s slowing hiring down.
          </h1>
          <p className="hero-in hero-d2 mt-6 max-w-2xl text-lg leading-relaxed text-stone-700">
            JGR Talent (Just Genius Recruiting) runs a Recruiting Audit for teams that know hiring is slow but aren&apos;t sure why. We review your current process, funnel, interviews and ATS to find what&apos;s slowing hiring down. You get a practical 30/60/90-day plan to fix it.
          </p>
          <p className="hero-in hero-d3 mt-4 italic text-stone-600">A fixed-scope talent project</p>
          <div className="hero-in hero-d4 mt-8">
            <Button href="/book?help=operations" size="lg" trackId="recruiting_audit_hero_book">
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
            <p>The funnel is slow, interviewers disagree, or the ATS is a mess, and nobody has had time to sort out which one it is.</p>
            <p>You can get that read without handing us a search.</p>
          </div>
        </Container>
      </section>
      </Reveal>

      <Reveal>
      <section className="border-y border-stone-200 bg-ivory-alt py-14 sm:py-20" aria-labelledby="signs-its-time">
        <Container>
          <h2 id="signs-its-time" className="text-3xl leading-tight sm:text-4xl">Signs it&apos;s time for an audit</h2>
          <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed text-stone-700">
            <p>A few patterns show up when hiring is slower than the team expected. You do not need a full diagnosis to notice them.</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>A role has been open longer than you planned.</li>
              <li>Interviewers disagree on what good looks like.</li>
              <li>Strong candidates drop late in the process.</li>
              <li>Nobody owns the ATS, so updates and next steps live in inboxes and chat.</li>
            </ul>
            <p>If more than one of those sounds familiar, an audit is a useful next look at the process.</p>
          </div>
        </Container>
      </section>
      </Reveal>

      <section className="py-14 sm:py-20" aria-labelledby="what-the-audit-covers">
        <Container>
          <Reveal>
            <h2 id="what-the-audit-covers" className="text-3xl leading-tight sm:text-4xl">What the audit covers</h2>
          </Reveal>
          <Stagger as="ul" className="mt-6 max-w-3xl space-y-3">
            {COVERS.map((item) => (
              <li key={item} className="flex items-start gap-3 leading-relaxed text-stone-700">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <strong className="text-ink">{item}</strong>
              </li>
            ))}
          </Stagger>
        </Container>
      </section>

      <Reveal>
      <section className="border-y border-stone-200 bg-ivory-alt py-14 sm:py-20" aria-labelledby="what-you-get">
        <Container>
          <h2 id="what-you-get" className="text-3xl leading-tight sm:text-4xl">What you get</h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-stone-700">
            You get a practical 30/60/90-day plan to fix what&apos;s slowing down your hiring.
          </p>
        </Container>
      </section>
      </Reveal>

      <Reveal>
      <section className="py-14 sm:py-20" aria-labelledby="what-your-team-still-owns">
        <Container>
          <h2 id="what-your-team-still-owns" className="text-3xl leading-tight sm:text-4xl">What your team still owns</h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-stone-700">Every hiring decision.</p>
        </Container>
      </section>
      </Reveal>

      <Reveal>
      <section className="border-y border-stone-200 bg-ivory-alt py-14 sm:py-20" aria-labelledby="timeline">
        <Container>
          <h2 id="timeline" className="text-3xl leading-tight sm:text-4xl">Timeline</h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-stone-700">
            Audit timelines are agreed when we scope the work.
          </p>
        </Container>
      </section>
      </Reveal>

      <Reveal>
      <section className="py-14 sm:py-20" aria-labelledby="bigger-need">
        <Container>
          <h2 id="bigger-need" className="max-w-3xl text-3xl leading-tight sm:text-4xl">If the audit points to a bigger need</h2>
          <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed text-stone-700">
            <p>Some projects solve a single problem. Others uncover a larger recruiting need. When ongoing support makes sense, a project can lead into a fractional partnership.</p>
            <p>
              If the audit finds that interviews are inconsistent, see{" "}
              <Link href="/talent-projects#recruiting-ops-example" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
                how we fix an inconsistent interview process
              </Link>
              . For other fixed-scope work, see{" "}
              <Link href="/talent-projects" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
                all talent projects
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
      <section className="border-t border-stone-200 py-14 sm:py-20" aria-labelledby="common-questions">
        <Container>
          <h2 id="common-questions" className="text-3xl leading-tight sm:text-4xl">Common questions</h2>
          <div className="mt-8 max-w-3xl">
            <FAQAccordion items={FAQS} />
          </div>
        </Container>
      </section>
      </Reveal>

      <CTASection
        bookHref="/book?help=operations"
        heading="See if an audit should come first."
        body="Bring the part of hiring that feels slowest. In 30 minutes, we’ll look at where candidates are stalling and whether an audit is the right first step."
      />
    </>
  );
}
