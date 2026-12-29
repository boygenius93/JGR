import Link from "next/link";
import { Container } from "@/components/Container";
import { ProcessStep } from "@/components/ProcessStep";
import { BeliefGrid } from "@/components/BeliefGrid";
import { Reveal } from "@/components/Reveal";
import { UN_AGENCY_BELIEFS } from "@/lib/positioning-data";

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
    description: "We map the market and reach out, including to people who are not looking.",
  },
  {
    index: "04",
    title: "Present.",
    description: "You get a shortlist, and the reason each person meets the bar.",
  },
  {
    index: "05",
    title: "Close.",
    description:
      "Your team makes the hiring decision. If offer support is in scope, we help move candidates toward an accepted offer.",
  },
];

const RESOURCES = [
  { href: "/resources/how-to-audit-your-recruiting-process", label: "How to audit your recruiting process" },
  { href: "/resources/recruiting-partnership", label: "How we run a critical search" },
  { href: "/resources/first-sales-hire", label: "Define your first sales hire" },
  { href: "/talent-projects#recruiting-ops-example", label: "See how we fix an inconsistent interview process" },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-ivory-alt py-16 sm:py-24">
      <Container>
        <Reveal>
          <p className="eyebrow">How we work</p>
          <h2 className="mt-4 max-w-2xl text-3xl leading-[1.1] text-ink sm:text-4xl lg:text-[2.75rem]">
            Recruiting that works like part of your team.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-600">
            We can take a critical search off a founder&rsquo;s calendar and run it with your hiring managers. Before we start, we name what we&rsquo;ll run and what stays with you.
          </p>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-600">
            Each week, a pipeline update lands in your ATS: who we recommend, why they meet the bar we set together, and what needs your decision. If the search isn&rsquo;t moving, that update shows what we&rsquo;re learning. When we need to agree on a change, calibrate, or review finalists, we get on a live sync.
          </p>
        </Reveal>

        <Reveal>
          <h3 className="mt-14 text-2xl leading-tight text-ink sm:text-3xl">Simple by design.</h3>
        </Reveal>
        <Reveal className="mt-8 max-w-xl">
          {STEPS.map((step, i) => (
            <ProcessStep key={step.index} {...step} isLast={i === STEPS.length - 1} />
          ))}
        </Reveal>

        <BeliefGrid beliefs={UN_AGENCY_BELIEFS} className="mt-6" />

        <Reveal>
        <aside aria-labelledby="hiring-resources" className="card-tint mt-10 max-w-xl rounded-lg border border-stone-200 bg-ivory p-6">
          <h3 id="hiring-resources" className="text-lg font-semibold text-ink">Resources for your hiring team</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {RESOURCES.map((resource) => (
              <li key={resource.href}>
                <Link href={resource.href} className="inline-flex min-h-11 min-w-11 items-center font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
                  {resource.label}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
        </Reveal>
      </Container>
    </section>
  );
}
