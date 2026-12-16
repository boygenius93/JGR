import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { CTASection } from "@/components/CTASection";
import { OfferCards } from "@/components/OfferCards";
import { TestimonialCard } from "@/components/TestimonialCard";
import { PRIMARY_CTA_HREF, PRIMARY_CTA_LABEL, SITE_URL } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/metadata";
import { TESTIMONIALS } from "@/lib/testimonials-data";

const HEALTHCARE_TESTIMONIALS = TESTIMONIALS.filter(
  (item) => item.company === "Cartwheel" || item.company === "Hazel Health",
);

const BREADCRUMB_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "Who We Help", item: `${SITE_URL}/who-we-help` },
    { "@type": "ListItem", position: 3, name: "Healthcare & Healthtech", item: `${SITE_URL}/fractional-recruiting/healthcare` },
  ],
};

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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_JSON_LD) }} />
      <section className="border-b border-stone-200 bg-ivory-alt py-14 sm:py-20">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-7 text-sm text-stone-600">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="underline underline-offset-4 hover:text-ink">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/who-we-help" className="underline underline-offset-4 hover:text-ink">Who We Help</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-ink">Healthcare &amp; Healthtech</li>
            </ol>
          </nav>
          <p className="eyebrow">JGR Talent (Just Genius Recruiting)</p>
          <h1 className="mt-5 max-w-3xl text-4xl leading-[1.08] text-ink sm:text-5xl">
            Fractional recruiting for healthcare and healthtech teams
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-700 sm:text-xl">
            Launching a care program or building the teams behind it? JGR Talent can own a critical
            search or take on a defined set of roles, working with your hiring team.
            We hire across clinical care, operations, G&amp;A, engineering, product, and go-to-market.
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-stone-600">
            For founders, COOs, and People leaders at growing care delivery, digital health,
            and healthcare technology companies, especially from early stage through growth.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={PRIMARY_CTA_HREF} trackId="healthcare_service_hero_hiring_call">{PRIMARY_CTA_LABEL}</Button>
            <Button href="#healthcare-searches" variant="secondary" trackId="healthcare_service_see_fit">See where we fit</Button>
          </div>
        </Container>
      </section>

      <section id="healthcare-searches" aria-labelledby="healthcare-fit" className="scroll-mt-24 py-14 sm:py-20">
        <Container>
          <h2 id="healthcare-fit" className="text-3xl leading-tight text-ink sm:text-4xl">When we can help</h2>
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {SCENARIOS.map(({ lane, title, description }) => (
              <article key={lane} className="rounded-lg border border-stone-200 bg-ivory p-5 sm:p-6">
                <p className="eyebrow">{lane}</p>
                <h3 className="mt-2 text-xl leading-snug text-ink">{title}</h3>
                <p className="mt-3 leading-relaxed text-stone-700">{description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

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
            <Link href="/resources/recruiting-partnership#first-two-weeks" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
              See what the first two weeks could look like
            </Link>
            <Link href="/resources/when-to-hire-a-fractional-recruiter" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
              Decide what to hand off
            </Link>
            <Link href="/fractional-recruiting#pricing" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
              Compare engagement options
            </Link>
          </div>
        </Container>
      </section>

      <OfferCards heading="Three ways to work with JGR Talent" />

      <section className="border-t border-stone-200 bg-ivory py-14 sm:py-20" aria-labelledby="healthcare-proof">
        <Container>
          <h2 id="healthcare-proof" className="text-3xl leading-tight sm:text-4xl">What people who&rsquo;ve worked with Derek say</h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {HEALTHCARE_TESTIMONIALS.map((testimonial) => (
              <TestimonialCard key={testimonial.name} testimonial={testimonial} />
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="healthcare-start" className="bg-ink py-14 text-ivory sm:py-20">
        <Container>
          <h2 id="healthcare-start" className="text-3xl leading-tight sm:text-4xl">Which hire is holding up the next step?</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-stone-300">
            Tell us what the hire needs to do and what your team already covers.
            We can help you decide whether to hand off a search or start with a smaller piece of work.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={PRIMARY_CTA_HREF} variant="inverse" trackId="healthcare_service_final_hiring_call">{PRIMARY_CTA_LABEL}</Button>
            <Button href="/contact" variant="inverse-outline" trackId="healthcare_service_contact">Send a note</Button>
          </div>
        </Container>
      </section>
      <CTASection />
    </>
  );
}
