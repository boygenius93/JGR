import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { CTASection } from "@/components/CTASection";
import { FAQAccordion, type FAQItem } from "@/components/FAQAccordion";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { PRIMARY_CTA_LABEL } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Recruiting Audit: Find What's Slowing Hiring",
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
      "We work alongside founders, COOs, People leaders, hiring managers and any recruiter already on the team. Series A B2B SaaS teams of 15 to 60 people are where we do our best work, and we partner with growing teams at other stages too. We recruit for healthcare and healthtech teams, from a clinical lead for a new care program to the people behind a health system rollout.",
  },
  {
    question: "What happens on the call?",
    answer:
      "On the call, you'll talk with Derek or Simone about one role or bottleneck. We'll ask what the hire needs to own and where the search is stuck, and tell you honestly whether outside help makes sense. If it's a fit, we'll send a written scope and fee after the call.",
  },
];

export default function RecruitingAuditPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Talent Projects", path: "/talent-projects" },
          { name: "Recruiting Audit", path: "/talent-projects/recruiting-audit" },
        ]}
      />

      <section className="border-b border-stone-200 bg-ivory pb-12 pt-12 sm:pb-16 sm:pt-16">
        <Container>
          <p className="eyebrow">Talent Projects</p>
          <h1 className="mt-4 max-w-3xl text-4xl leading-[1.08] text-ink sm:text-5xl">
            A Recruiting Audit to find what&apos;s slowing hiring down.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-700">
            JGR Talent (Just Genius Recruiting) runs a Recruiting Audit for teams that know hiring is slow but aren&apos;t sure why. We review your current process, funnel, interviews and ATS to find what&apos;s slowing hiring down. You get a practical 30/60/90-day plan to fix it.
          </p>
          <p className="mt-4 italic text-stone-600">A fixed-scope talent project</p>
          <div className="mt-8">
            <Button href="/book?help=operations" size="lg" trackId="recruiting_audit_hero_book">
              {PRIMARY_CTA_LABEL}
            </Button>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-20" aria-labelledby="who-its-for">
        <Container>
          <h2 id="who-its-for" className="text-3xl leading-tight sm:text-4xl">Who it&apos;s for</h2>
          <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed text-stone-700">
            <p>Teams that know hiring is slow but aren&apos;t sure why.</p>
            <p>You don&apos;t have to hand us a search to get help fixing how hiring runs.</p>
          </div>
        </Container>
      </section>

      <section className="border-y border-stone-200 bg-ivory-alt py-14 sm:py-20" aria-labelledby="what-the-audit-covers">
        <Container>
          <h2 id="what-the-audit-covers" className="text-3xl leading-tight sm:text-4xl">What the audit covers</h2>
          <ul className="mt-6 max-w-3xl space-y-3">
            {COVERS.map((item) => (
              <li key={item} className="flex items-start gap-3 leading-relaxed text-stone-700">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <strong className="text-ink">{item}</strong>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-stone-700">
            We review your current process, funnel, interviews and ATS to find what&apos;s slowing hiring down.
          </p>
        </Container>
      </section>

      <section className="py-14 sm:py-20" aria-labelledby="what-you-get">
        <Container>
          <h2 id="what-you-get" className="text-3xl leading-tight sm:text-4xl">What you get</h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-stone-700">
            You get a practical 30/60/90-day plan to fix what&apos;s slowing down your hiring.
          </p>
        </Container>
      </section>

      <section className="border-y border-stone-200 bg-ivory-alt py-14 sm:py-20" aria-labelledby="what-your-team-still-owns">
        <Container>
          <h2 id="what-your-team-still-owns" className="text-3xl leading-tight sm:text-4xl">What your team still owns</h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-stone-700">Every hiring decision.</p>
        </Container>
      </section>

      <section className="py-14 sm:py-20" aria-labelledby="timeline">
        <Container>
          <h2 id="timeline" className="text-3xl leading-tight sm:text-4xl">Timeline</h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-stone-700">
            Audit timelines are agreed when we scope the work.
          </p>
        </Container>
      </section>

      <section className="border-y border-stone-200 bg-ivory-alt py-14 sm:py-20" aria-labelledby="bigger-need">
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

      <section className="py-14 sm:py-20" aria-labelledby="how-the-fee-works">
        <Container>
          <h2 id="how-the-fee-works" className="text-3xl leading-tight sm:text-4xl">How the fee works</h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-stone-700">
            You pay for the recruiting work itself, scoped up front. The Sourcing Sprint and talent projects like the Recruiting Audit are a fixed fee. We agree on the scope and fee with you before work starts, and we&apos;ll walk you through it on the call.
          </p>
        </Container>
      </section>

      <section className="border-t border-stone-200 py-14 sm:py-20" aria-labelledby="common-questions">
        <Container>
          <h2 id="common-questions" className="text-3xl leading-tight sm:text-4xl">Common questions</h2>
          <div className="mt-8 max-w-3xl">
            <FAQAccordion items={FAQS} />
          </div>
        </Container>
      </section>

      <CTASection
        bookHref="/book?help=operations"
        heading="Tell us what you’d like the audit to look at."
        body="Bring one thing you’d like to fix: your ATS, interview stages, scorecards or a slow funnel. In 30 minutes, we’ll talk through what a project would cover and what your team keeps."
      />
    </>
  );
}
