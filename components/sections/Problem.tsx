import Link from "next/link";
import { Container } from "@/components/Container";
import { Reveal, Stagger } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

const PAIN_POINTS = [
  "Too many open roles",
  "One search nobody can cover",
  "Not enough sourcing capacity",
  "Difficult-to-find talent",
  "Hiring managers overwhelmed",
  "Inconsistent candidate pipelines",
];

export function Problem() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="The problem"
            title="Growing shouldn’t make hiring harder."
            description="You’ve got more roles. More hiring managers. More pressure. And recruiting is becoming another job for people who already have one."
          />
        </Reveal>

        <Stagger as="ul" className="mt-12 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
          {PAIN_POINTS.map((point) => (
            <li
              key={point}
              className="card-tint flex items-start gap-3 rounded-md border border-stone-200 bg-ivory px-5 py-4"
            >
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              <span className="text-stone-700">{point}</span>
            </li>
          ))}
        </Stagger>

        <Reveal className="mt-14 max-w-2xl">
          <p className="text-xl leading-relaxed text-ink">
            You might need someone to own the work your team can&rsquo;t take on right now.
          </p>
          <Link href="/series-a-saas" className="mt-6 inline-flex min-h-11 min-w-11 items-center text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
            See how we help SaaS teams
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
