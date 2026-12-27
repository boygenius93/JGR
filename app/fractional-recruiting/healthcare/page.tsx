import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { CTASection } from "@/components/CTASection";
import { TestimonialCard } from "@/components/TestimonialCard";
import { Reveal, Stagger } from "@/components/Reveal";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { HiringBriefInlineCta } from "@/components/HiringBriefInlineCta";
import { PRIMARY_CTA_HREF, PRIMARY_CTA_LABEL } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/metadata";
import { TESTIMONIALS } from "@/lib/testimonials-data";

const HEALTHCARE_TESTIMONIALS = TESTIMONIALS.filter(
  (item) => item.company === "Cartwheel" || item.company === "Hazel Health",
);

const HEALTHCARE_ENGAGEMENTS = [
  {
    title: "Sourcing Sprint",
    body: "One clinical, care-ops, or health-system role, on a fixed fee, finished in 2 weeks. Your clinical and operating leaders get a calibrated slate they can interview.",
    href: "/talent-projects/sourcing-sprint",
    label: "How the Sourcing Sprint works",
  },
  {
    title: "Fractional Partnership",
    body: "A Foundational or Growth Fractional Partnership, opened with a 90-day initial commitment, for clinical, care-ops, and health-system searches that need one owner across the slate.",
    href: "/fractional-recruiting",
    label: "See ongoing fractional recruiting",
  },
  {
    title: "Recruiting Audit",
    body: "A fixed-scope Recruiting Audit that closes with a 30/60/90-day plan for credentialing steps, interviewer handoffs, and care-ops capacity.",
    href: "/talent-projects/recruiting-audit",
    label: "See what the Recruiting Audit covers",
  },
];

export const metadata = buildPageMetadata({
  title: "Healthcare & Healthtech Recruiting",
  description:
    "Fractional recruiting for healthcare and healthtech teams across clinical care, operations, go-to-market, engineering and product.",
  path: "/fractional-recruiting/healthcare",
});

const SCENARIOS = [
  {
    lane: "Clinical & care delivery",
    title: "A new care program needs a clinical lead",
    description:
      "When launch depends on a clinical lead or provider hire, agree with your clinical team on the care model, coverage needs, and qualifications before outreach starts.",
  },
  {
    lane: "Operations & G&A",
    title: "Care is expanding faster than operations can support it",
    description:
      "Define a care operations, People, or Finance hire around the work that needs an owner, whether that’s onboarding a new care team or building the first capacity plan.",
  },
  {
    lane: "Engineering & product",
    title: "A patient or clinician workflow needs a dedicated owner",
    description:
      "Scope a product or engineering search around the problem to solve. That might mean a product manager who understands clinician workflows or an engineer who’s shipped integrations in a complex environment.",
  },
  {
    lane: "Go-to-market",
    title: "A signed health system needs a launch partner",
    description:
      "Find an implementation, customer success, or partnerships hire who can bring clinical, technical, and customer stakeholders together and keep the rollout moving.",
  },
];

export default function HealthcareRecruitingPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Who We Help", path: "/who-we-help" },
          { name: "Healthcare & Healthtech", path: "/fractional-recruiting/healthcare" },
        ]}
      />
      <section className="border-b border-stone-200 bg-ivory-alt py-14 sm:py-20">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-7 text-sm text-stone-600">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="inline-flex min-h-11 min-w-11 items-center underline underline-offset-4 hover:text-ink">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/who-we-help" className="inline-flex min-h-11 min-w-11 items-center underline underline-offset-4 hover:text-ink">Who We Help</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-ink">Healthcare &amp; Healthtech</li>
            </ol>
          </nav>
          <p className="eyebrow hero-in">JGR Talent (Just Genius Recruiting)</p>
          <h1 className="hero-rise hero-d1 mt-5 max-w-3xl text-4xl leading-[1.08] text-ink sm:text-5xl">
            Fractional recruiting for healthcare and healthtech teams
          </h1>
          <p className="hero-in hero-d2 mt-6 max-w-2xl text-lg leading-relaxed text-stone-700 sm:text-xl">
            The hire holding up your next step, such as a care program launch or a health system rollout. JGR Talent (Just Genius Recruiting) runs that search alongside your team, across clinical care, operations, G&amp;A, engineering, product and go-to-market.
          </p>
          <p className="hero-in hero-d2 mt-4 max-w-2xl text-sm leading-relaxed text-stone-600">
            For founders, COOs, People leaders and in-house recruiters at growing care delivery, digital health,
            and healthcare technology companies, especially from early stage through growth.
          </p>
          <div className="hero-in hero-d3 mt-8 flex flex-wrap gap-3">
            <Button href={PRIMARY_CTA_HREF} trackId="healthcare_service_hero_hiring_call">{PRIMARY_CTA_LABEL}</Button>
            <Button href="#healthcare-searches" variant="secondary" trackId="healthcare_service_see_fit">See where we fit</Button>
          </div>
        </Container>
      </section>

      <section id="healthcare-searches" aria-labelledby="healthcare-fit" className="scroll-mt-24 py-14 sm:py-20">
        <Container>
          <Reveal>
            <h2 id="healthcare-fit" className="text-3xl leading-tight text-ink sm:text-4xl">When we can help</h2>
          </Reveal>
          <Stagger className="mt-7 grid gap-5 md:grid-cols-2">
            {SCENARIOS.map(({ lane, title, description }) => (
              <article key={lane} className="card-tint rounded-lg border border-stone-200 bg-ivory p-5 sm:p-6">
                <p className="eyebrow">{lane}</p>
                <h3 className="mt-2 text-xl leading-snug text-ink">{title}</h3>
                <p className="mt-3 leading-relaxed text-stone-700">{description}</p>
              </article>
            ))}
          </Stagger>
        </Container>
      </section>

      <Reveal>
      <section aria-labelledby="healthcare-handoff" className="border-y border-stone-200 bg-ivory-alt py-14 sm:py-20">
        <Container>
          <h2 id="healthcare-handoff" className="text-3xl leading-tight text-ink sm:text-4xl">
            Make the handoff clear before outreach
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-stone-700">
            We agree on which searches we’ll run, what your team needs to assess, and who
            makes each decision. For clinical roles, your team sets the clinical requirements
            and owns any required credentialing and final hiring decisions.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <Link href="/resources/recruiting-partnership#first-two-weeks" className="inline-flex min-h-11 min-w-11 items-center font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
              See what the first two weeks could look like
            </Link>
            <Link href="/resources/when-to-hire-a-fractional-recruiter" className="inline-flex min-h-11 min-w-11 items-center font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
              Decide what to hand off
            </Link>
            <Link href="/fractional-recruiting#pricing" className="inline-flex min-h-11 min-w-11 items-center font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
              Compare engagement options
            </Link>
          </div>
        </Container>
      </section>
      </Reveal>

      <section className="py-14 sm:py-20" aria-labelledby="healthcare-engagements">
        <Container>
          <Reveal>
            <h2 id="healthcare-engagements" className="max-w-3xl text-3xl leading-tight text-ink sm:text-4xl">
              Engagements for clinical, care-ops, and health-system roles
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-700">
              Choose the engagement that fits the hire a care team is waiting on.
            </p>
          </Reveal>
          <Stagger className="mt-8 grid gap-6 lg:grid-cols-3">
            {HEALTHCARE_ENGAGEMENTS.map((item) => (
              <article key={item.title} className="card-tint flex h-full flex-col rounded-lg border border-stone-200 bg-ivory p-6">
                <h3 className="text-xl leading-snug text-ink">{item.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-stone-700">{item.body}</p>
                <Link href={item.href} className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
                  {item.label}
                </Link>
              </article>
            ))}
          </Stagger>
        </Container>
      </section>

      <section className="border-t border-stone-200 py-14 sm:py-20" aria-labelledby="who-youll-work-with">
        <Container>
          <Reveal>
            <h2 id="who-youll-work-with" className="text-3xl leading-tight sm:text-4xl">Who you&rsquo;ll work with</h2>
          </Reveal>
          <Stagger className="mt-8 grid max-w-3xl gap-6 sm:grid-cols-2">
            <article className="flex gap-4">
              <Image src="/images/derek.jpg" alt="" width={72} height={72} className="h-[72px] w-[72px] shrink-0 rounded-full object-cover" />
              <div>
                <h3 className="text-lg text-ink">Derek Johnson</h3>
                <p className="mt-1 text-sm leading-relaxed text-stone-600">
                  Derek has spent more than six years recruiting inside growing healthcare and technology companies, hiring across go-to-market, G&amp;A, engineering, product and clinical teams.
                </p>
              </div>
            </article>
            <article className="flex gap-4">
              <Image src="/images/simone-king.jpg" alt="" width={72} height={72} className="h-[72px] w-[72px] shrink-0 rounded-full object-cover object-[50%_20%]" />
              <div>
                <h3 className="text-lg text-ink">Simone King</h3>
                <p className="mt-1 text-sm leading-relaxed text-stone-600">
                  She&rsquo;s worked with growing healthcare and technology companies across clinical, engineering, product, go-to-market and business roles.
                </p>
              </div>
            </article>
          </Stagger>
        </Container>
      </section>

      <section className="border-t border-stone-200 bg-ivory py-14 sm:py-20" aria-labelledby="healthcare-proof">
        <Container>
          <Reveal>
            <h2 id="healthcare-proof" className="text-3xl leading-tight sm:text-4xl">What people who&rsquo;ve worked with Derek say</h2>
          </Reveal>
          <Stagger className="mt-8 grid gap-6 sm:grid-cols-2">
            {HEALTHCARE_TESTIMONIALS.map((testimonial) => (
              <TestimonialCard key={testimonial.name} testimonial={testimonial} />
            ))}
          </Stagger>
        </Container>
      </section>

      <CTASection
        bookHref="/book?help=healthcare"
        heading="Tell us about the hire holding up your next step."
        body="Bring the role standing between your team and a care program launch, a new market or a health system rollout. In 30 minutes, we’ll talk through what the hire needs to own and how we’d run the search with your clinical and operating leaders."
      />
      <HiringBriefInlineCta content="fractional_recruiting_healthcare" />
    </>
  );
}
