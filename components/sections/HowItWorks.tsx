import Link from "next/link";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { ProcessStep } from "@/components/ProcessStep";

const STEPS = [
  {
    index: "01",
    title: "Understand.",
    description: "We learn your business, hiring goals and recruiting bottlenecks.",
  },
  {
    index: "02",
    title: "Calibrate.",
    description: "We align on the role, candidate profile, compensation and hiring process.",
  },
  {
    index: "03",
    title: "Search.",
    description: "We identify and engage relevant candidates.",
  },
  {
    index: "04",
    title: "Present.",
    description: "You get curated candidates with context.",
  },
  {
    index: "05",
    title: "Close.",
    description:
      "Your team makes the hiring decision. If offer support is in scope, we help move candidates toward an accepted offer.",
  },
];

const RESOURCES = [
  { href: "/resources/recruiting-partnership", label: "How we run a critical search" },
  { href: "/resources/first-sales-hire", label: "Define your first sales hire" },
  { href: "/talent-projects#recruiting-ops-example", label: "See how we fix an inconsistent interview process" },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-ivory-alt py-16 sm:py-24">
      <Container>
        <SectionHeader title="Simple by design." />

        <div className="mt-12 max-w-xl">
          {STEPS.map((step, i) => (
            <ProcessStep key={step.index} {...step} isLast={i === STEPS.length - 1} />
          ))}
        </div>
        <aside aria-labelledby="hiring-resources" className="mt-10 max-w-xl rounded-lg border border-stone-200 bg-ivory p-6">
          <h3 id="hiring-resources" className="text-lg font-semibold text-ink">Resources for your hiring team</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {RESOURCES.map((resource) => (
              <li key={resource.href}>
                <Link href={resource.href} className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
                  {resource.label}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </Container>
    </section>
  );
}
