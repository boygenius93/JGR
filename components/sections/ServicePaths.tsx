import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { ServicePathCard } from "@/components/ServicePathCard";
import { Button } from "@/components/Button";

const buyerPaths = [
  {
    id: "search",
    choice: "I need someone to run a search",
    title: "Hand off a priority search.",
    detail: "JGR can take one role or a defined set of roles from defining what you need through offer support. Your team makes the hiring decision. You pay for the agreed work, not a placement fee.",
    cta: "Book a Hiring Call",
    href: "/book?help=search",
  },
  {
    id: "sourcing",
    choice: "I need a shortlist of candidates",
    title: "Get a shortlist. Keep the interviews.",
    detail: "Give us one role. We’ll map the market, reach out to relevant candidates, and bring back a shortlist. Your team takes it from interviews through offer.",
    cta: "Talk About a Sourcing Sprint",
    href: "/book?help=sourcing",
  },
  {
    id: "operations",
    choice: "I need to fix how we hire",
    title: "Fix the part of hiring that’s slowing you down.",
    detail: "We can clean up your ATS, redesign interviews, or build role scorecards as a fixed-scope project. No ongoing partnership needed.",
    cta: "Talk About a Talent Project",
    href: "/book?help=operations",
  },
  {
    id: "embedded",
    choice: "I need someone to help run recruiting",
    title: "Bring in a partner to work inside your team.",
    detail: "An embedded partner can run searches, plan hiring with leadership, and improve your recruiting tools and interview process. We take on one embedded partnership at a time.",
    cta: "Check Embedded Availability",
    href: "/fractional-recruiting#embedded-recruiting",
  },
] as const;


export function ServicePaths() {
  return (
    <section id="services" tabIndex={-1} className="scroll-mt-24 pb-20 pt-6 sm:pb-28 sm:pt-8">
      <Container>
        <SectionHeader
          eyebrow="How We Can Help"
          title="What do you need help with?"
          description="Pick what’s closest to where you’re stuck. We’ll show you what JGR can take on and how to get started."
        />

        <div className="mt-8 grid max-w-3xl gap-3">
          {buyerPaths.map((path) => (
            <details
              key={path.id}
              name="jgr-homepage-service-path"
              className="group rounded-lg border border-stone-200 bg-white open:border-accent"
            >
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-lg px-4 py-4 font-semibold text-ink hover:bg-stone-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent sm:px-6 [&::-webkit-details-marker]:hidden">
                {path.choice}
                <span aria-hidden="true" className="shrink-0 text-xl leading-none group-open:hidden">+</span>
                <span aria-hidden="true" className="hidden shrink-0 text-xl leading-none group-open:inline">−</span>
              </summary>
              <div className="border-t border-stone-200 px-4 pb-5 pt-4 sm:px-6">
                <h3 className="text-xl leading-snug text-ink">{path.title}</h3>
                <p className="mt-2 max-w-2xl leading-relaxed text-stone-600">{path.detail}</p>
                <Button href={path.href} className="mt-4 w-full sm:w-auto" trackId={`guided_service_${path.id}`}>
                  {path.cta}
                </Button>
              </div>
            </details>
          ))}
        </div>
        <details name="jgr-homepage-service-path" className="mt-7">
          <summary className="w-fit cursor-pointer rounded-sm py-2 font-semibold text-ink underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
            Compare all services
          </summary>
          <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-3">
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
        </details>
      </Container>
    </section>
  );
}
