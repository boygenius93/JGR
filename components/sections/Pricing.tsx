import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Reveal, Stagger } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { PricingCard } from "@/components/PricingCard";
import { PRIMARY_CTA_LABEL } from "@/lib/constants";
import { FRACTIONAL_PLANS } from "@/lib/services-data";

export function Pricing() {
  return (
    <div id="pricing" className="scroll-mt-28">
      <section id="partnerships" className="scroll-mt-28 py-16 sm:py-24">
        <Container>
          <Reveal>
            <SectionHeader
              title="Choose the partnership that fits your hiring."
              description="Weekly pipeline updates run asynchronously inside your ATS with a concise summary of movement, slates, and blockers, and live syncs stay available whenever we need to calibrate on a role, review finalists, or unblock a decision."
            />
          </Reveal>

          <Stagger className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
            {FRACTIONAL_PLANS.map((plan) => (
              <PricingCard key={plan.name} {...plan} />
            ))}
          </Stagger>

          <div className="mt-8 max-w-2xl space-y-4 text-sm leading-relaxed text-stone-500">
            <p>
              You pay for the recruiting work itself, scoped up front. Final scope depends on hiring volume, role complexity, seniority and the level of recruiting support required. Let&rsquo;s talk about what you&rsquo;re building.
            </p>
            <Button href="/book?help=search" trackId="partnerships_book_hiring_call">
              {PRIMARY_CTA_LABEL}
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
