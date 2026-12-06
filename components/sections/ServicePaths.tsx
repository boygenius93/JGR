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
          description="Whether you need an experienced recruiter in your corner or help solving one specific hiring challenge, Just Genius can meet you where you are."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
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
