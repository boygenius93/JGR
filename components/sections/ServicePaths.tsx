import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { ServicePathCard } from "@/components/ServicePathCard";

export function ServicePaths() {
  return (
    <section id="services" className="py-20 sm:py-28">
      <Container>
        <SectionHeader
          eyebrow="How We Can Help"
          title="Recruiting support that fits where you are."
          description="Get help with a set of searches, bring in an embedded recruiting partner, or solve one specific hiring challenge."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <ServicePathCard
            category="Fractional Recruiting"
            headline="Your recruiter without the full-time headcount."
            description="We own an agreed set of searches and work in your tools. We can be your recruiting partner or work alongside your existing recruiter."
            supporting="Best for sustained hiring needs or a defined surge your team cannot cover."
            indicators={["Agreed Searches", "Monthly", "Initial Term"]}
            ctaLabel="Explore Fractional Recruiting"
            ctaHref="/fractional-recruiting"
            trackId="service_path_fractional"
            featured
          />
          <ServicePathCard
            category="Embedded Recruiting"
            headline="A partner to run recruiting with you."
            description="We work inside your team to run searches, plan hiring with leadership, manage your recruiting tools, and coach hiring managers."
            supporting="We take on one embedded partnership at a time."
            indicators={["Hiring Strategy", "Recruiting Operations"]}
            ctaLabel="Check Availability"
            ctaHref="/fractional-recruiting#embedded-recruiting"
            trackId="service_path_embedded"
          />
          <ServicePathCard
            category="Talent Projects"
            headline="Need something specific? Let’s fix it."
            description="Start with a defined project: a scoped search, sourcing only, or a hiring process fix. No ongoing partnership required."
            supporting="Best when you know which hire or part of the process needs help."
            indicators={["Fixed Scope", "Project Based", "Defined Outcome"]}
            ctaLabel="Explore Talent Projects"
            ctaHref="/talent-projects"
            trackId="service_path_projects"
          />
        </div>
      </Container>
    </section>
  );
}
