import Link from "next/link";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { ProcessStep } from "@/components/ProcessStep";

const STEPS = [
  {
    index: "01",
    title: "Understand",
    description: "We learn your business, hiring goals, and recruiting bottlenecks.",
  },
  {
    index: "02",
    title: "Calibrate",
    description:
      "We align on the role, candidate profile, compensation, and hiring process.",
  },
  {
    index: "03",
    title: "Search",
    description: "We identify and engage relevant candidates.",
  },
  {
    index: "04",
    title: "Present",
    description:
      "You get curated candidates with context, not a pile of resumes lobbed over the fence.",
  },
  {
    index: "05",
    title: "Close",
    description:
      "We help move candidates through the process toward an accepted offer.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-ivory-alt py-20 sm:py-28">
      <Container>
        <SectionHeader eyebrow="How It Works" title="Simple by design." />

        <div className="mt-12 max-w-xl">
          {STEPS.map((step, i) => (
            <ProcessStep key={step.index} {...step} isLast={i === STEPS.length - 1} />
          ))}
        </div>
        <aside aria-labelledby="hiring-resources" className="mt-10 max-w-xl rounded-lg border border-stone-200 bg-ivory p-6">
          <h3 id="hiring-resources" className="text-lg font-semibold text-ink">Resources for your hiring team</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/resources/recruiting-partnership" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
                How we run a critical search or support your recruiting team
              </Link>
            </li>
            <li>
              <Link href="/resources/when-to-hire-a-fractional-recruiter" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
                When to bring in a fractional recruiter even if you already have one
              </Link>
            </li>
            <li>
              <Link href="/talent-projects#recruiting-ops-example" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
                See how we fix an inconsistent interview process
              </Link>
            </li>
          </ul>
        </aside>
      </Container>
    </section>
  );
}
