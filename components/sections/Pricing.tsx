import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { PricingCard } from "@/components/PricingCard";
import { FRACTIONAL_PLANS } from "@/lib/services-data";

export function Pricing() {
  return (
    <section id="pricing" className="py-20 sm:py-28">
      <Container>
        <SectionHeader
          eyebrow="Engagement Models"
          title="Choose the recruiting support you need."
          description="Compare support for a few priority searches, several roles across teams, or an entire recruiting function."
        />

        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {FRACTIONAL_PLANS.map((plan) => (
            plan.name === "Embedded" ? (
              <div key={plan.name} id="embedded-recruiting" className="h-full scroll-mt-28">
                <PricingCard {...plan} />
              </div>
            ) : (
              <PricingCard key={plan.name} {...plan} />
            )
          ))}
        </div>

        <div className="mt-8 max-w-2xl space-y-2 text-sm text-stone-500">
          <p>
            Final scope is based on hiring volume, role complexity, seniority, and the level
            of recruiting support required. Let&rsquo;s talk about what you&rsquo;re building.
          </p>
        </div>
      </Container>
    </section>
  );
}
