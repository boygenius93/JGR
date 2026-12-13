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
          description="Hand off a priority search, bring in a recruiting partner to work inside your team, or get help with one specific hiring problem."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <ServicePathCard
            category="Fractional Recruiting"
            headline="Run my search."
            description="Hand us one priority hire or a defined set of roles. We run the search from defining the role through offer support, and your team makes the hiring decision."
            supporting="Best when your team needs someone to own the search, not just find candidates."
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
            category="Talent Projects · Recruiting Operations"
            headline="Build my shortlist or fix my hiring process."
            description="Need candidates for one role? We build the shortlist while you run interviews and make the hire. We can also clean up your ATS or improve your interview process."
            supporting="Best for one defined project. No ongoing partnership required."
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
