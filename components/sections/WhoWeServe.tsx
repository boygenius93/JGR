import Link from "next/link";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { IndustryCard } from "@/components/IndustryCard";
import { cn } from "@/lib/utils";

const STAGES = [
  { label: "Seed", sweetSpot: true },
  { label: "Series A", sweetSpot: true },
  { label: "Series B", sweetSpot: true },
  { label: "Series C+", sweetSpot: false },
];

export function WhoWeServe() {
  return (
    <section id="who-we-serve" className="py-20 sm:py-28">
      <Container>
        <SectionHeader
          eyebrow="Who We Serve"
          title="When a priority hire needs more attention."
          description="We work with founders, COOs, People leaders, and hiring managers at healthcare and SaaS companies when an important search needs more capacity than they have."
        />

        <div aria-label="When to bring in Just Genius" className="mt-10 grid gap-6 lg:grid-cols-2">
          <article className="rounded-lg border border-stone-200 bg-ivory p-6 sm:p-7">
            <h3 className="text-xl text-ink">I’m making a pivotal hire</h3>
            <p className="mt-3 leading-relaxed text-stone-600">
              Maybe you’re hiring your first sales leader or a technical lead.
              We can help define the role, agree on what good looks like, and
              run the parts of the search you want to hand off.
            </p>
          </article>
          <article className="rounded-lg border border-stone-200 bg-ivory p-6 sm:p-7">
            <h3 className="text-xl text-ink">My team is at capacity</h3>
            <p className="mt-3 leading-relaxed text-stone-600">
              Maybe your recruiter is focused on clinical roles while a critical
              go-to-market search needs attention. We can own that search
              alongside your team, while you keep pipeline visibility and make
              the hiring decision.
            </p>
          </article>
        </div>

        <div className="mt-10 rounded-lg border border-stone-200 bg-ivory px-6 py-5 sm:px-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">
              Early <span className="text-stone-300">→</span> Growth
            </span>
            <ul className="flex flex-wrap gap-2">
              {STAGES.map((stage) => (
                <li
                  key={stage.label}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-sm font-medium",
                    stage.sweetSpot
                      ? "border border-accent bg-accent-soft text-accent-dim"
                      : "border border-stone-200 text-stone-600"
                  )}
                >
                  {stage.label}
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-4 text-sm text-stone-500">
            Seed through Series B is our primary focus. We also work with teams
            outside that range when there&rsquo;s a well-defined hiring need we can own.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="flex flex-col gap-3">
            <IndustryCard
              title="Healthcare & Healthtech"
              description="Companies building the technology and services behind clinical care and health operations."
              examples={[
                "Digital health",
                "Care delivery",
                "Healthcare SaaS",
                "Healthcare AI",
                "Clinical technology",
                "Healthtech platforms",
              ]}
            />
            <Link href="/fractional-recruiting/healthcare" className="self-start text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
              See fractional recruiting for healthcare and healthtech teams
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            <IndustryCard
              title="SaaS"
              description="Software companies scaling product, go-to-market, and engineering teams at once."
              examples={[
                "B2B SaaS",
                "Consumer SaaS",
                "Vertical SaaS",
                "AI SaaS",
                "Enterprise software",
                "Workflow platforms",
                "Developer tools",
              ]}
            />
            <Link href="/fractional-recruiting/saas" className="self-start text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
              See fractional recruiting for SaaS teams
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
