import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { PRIMARY_CTA_HREF, PRIMARY_CTA_LABEL } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Fractional Recruiting for B2B SaaS Teams",
  description:
    "Fractional recruiting across go-to-market, G&A, engineering, and product for B2B SaaS teams. Hand off one priority search or a defined set of roles.",
  path: "/fractional-recruiting/saas",
});

const SCENARIOS = [
  {
    lane: "Go-to-market",
    title: "Customers are signed, but implementation needs an owner",
    description:
      "Scope and run a search for an implementation lead or customer success manager when onboarding is at risk. We also support sales, marketing, partnerships, and revenue operations hiring.",
  },
  {
    lane: "Engineering",
    title: "An engineering hire is holding up a release",
    description:
      "For a platform or backend search, agree with the engineering lead on what the hire must own, then build a targeted pipeline and align on what to test in interviews.",
  },
  {
    lane: "Product",
    title: "The roadmap needs a dedicated owner",
    description:
      "Define a product manager or product lead around the work that needs doing: customer discovery, roadmap decisions, or shipping a new capability. Build the search around that mandate.",
  },
  {
    lane: "General & administrative",
    title: "An operations or finance role can’t stay with the founder",
    description:
      "Turn an undefined handoff into a search for a People, Finance, or Operations hire. Agree on the decisions the new hire will own and screen for evidence they’ve handled them before.",
  },
];

const SUPPORT = [
  "Clarify what the hire needs to accomplish and turn it into a search brief.",
  "Map the market, reach out to candidates, and run initial screens.",
  "Coordinate interviews and support the offer when that’s part of the scope.",
];

const CLIENT_KEEPS = [
  "Visibility into candidates, progress, and what we’re learning about the market.",
  "The final say on who to hire and what to offer.",
  "The scorecards, interview materials, and process we build together.",
];

export default function SaasRecruitingPage() {
  return (
    <>
      <section className="border-b border-stone-200 bg-ivory-alt py-14 sm:py-20">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-7 text-sm text-stone-600">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="underline underline-offset-4 hover:text-ink">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/fractional-recruiting" className="underline underline-offset-4 hover:text-ink">Fractional Recruiting</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-ink">B2B SaaS</li>
            </ol>
          </nav>
          <p className="eyebrow">Just Genius Recruiting</p>
          <h1 className="mt-5 max-w-3xl text-4xl leading-[1.08] text-ink sm:text-5xl">
            Fractional recruiting for B2B SaaS teams
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-700 sm:text-xl">
            We help SaaS teams hire across go-to-market, general and administrative (G&amp;A),
            engineering, and product. Hand off one critical search or a defined set of roles.
            We work with your hiring managers and can partner alongside the recruiter you already have.
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-stone-600">
            For founders, COOs, and People leaders at lean SaaS companies, especially Seed
            through Series B.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={PRIMARY_CTA_HREF} trackId="saas_service_hero_hiring_call">{PRIMARY_CTA_LABEL}</Button>
            <Button href="#saas-searches" variant="secondary" trackId="saas_service_see_fit">See where we fit</Button>
          </div>
        </Container>
      </section>

      <section id="saas-searches" aria-labelledby="saas-fit" className="scroll-mt-24 py-14 sm:py-20">
        <Container>
          <h2 id="saas-fit" className="text-3xl leading-tight text-ink sm:text-4xl">When we can help</h2>
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {SCENARIOS.map(({ lane, title, description }) => (
              <article key={lane} className="rounded-lg border border-stone-200 bg-white p-5 sm:p-6">
                <p className="eyebrow">{lane}</p>
                <h3 className="mt-2 text-xl leading-snug text-ink">{title}</h3>
                <p className="mt-3 leading-relaxed text-stone-700">{description}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-stone-700">
            If a role is stalled because the scope, budget, or decision-maker is unclear,
            solve that before adding sourcing capacity.
          </p>
        </Container>
      </section>

      <section aria-labelledby="saas-scope" className="border-y border-stone-200 bg-ivory-alt py-14 sm:py-20">
        <Container>
          <h2 id="saas-scope" className="text-3xl leading-tight text-ink sm:text-4xl">Agree on the handoff before we start</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-stone-700">
            We work inside your recruiting tools and agree on how we&rsquo;ll review the
            pipeline with you. If you already have a recruiter, we decide together which
            roles stay with them and which we&rsquo;ll own.
          </p>
          <div className="mt-7 grid gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-stone-200 bg-white p-5 sm:p-6">
              <h3 className="text-xl text-ink">What JGR can own</h3>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-stone-700">
                {SUPPORT.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div className="rounded-lg border border-stone-200 bg-white p-5 sm:p-6">
              <h3 className="text-xl text-ink">What stays with your team</h3>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-stone-700">
                {CLIENT_KEEPS.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="saas-options" className="py-14 sm:py-20">
        <Container>
          <h2 id="saas-options" className="text-3xl leading-tight text-ink sm:text-4xl">One critical search or help across several</h2>
          <div className="mt-7 grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-xl text-ink">A defined project</h3>
              <p className="mt-3 max-w-prose leading-relaxed text-stone-700">
                For one role, we can scope a search through offer support. If you only need
                candidates to get the process moving, a sourcing sprint ends at candidate
                presentation. Your team handles interviews and offers.
              </p>
              <Link href="/talent-projects" className="mt-3 inline-block text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
                Explore Talent Projects
              </Link>
            </div>
            <div>
              <h3 className="text-xl text-ink">A fractional partnership</h3>
              <p className="mt-3 max-w-prose leading-relaxed text-stone-700">
                For sustained hiring or a defined surge, we agree on the roles and capacity
                up front. Foundation and Growth start with a 90-day commitment. We price the
                agreed work, not each placement.
              </p>
              <Link href="/fractional-recruiting#pricing" className="mt-3 inline-block text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
                Compare engagement options
              </Link>
            </div>
          </div>

          <aside aria-labelledby="saas-resources" className="mt-10 rounded-lg border border-stone-200 bg-white p-5 sm:p-6">
            <h3 id="saas-resources" className="text-xl text-ink">Still working out what you need?</h3>
            <ul className="mt-4 space-y-3 text-sm text-stone-700">
              <li>
                <Link href="/resources/when-to-hire-a-fractional-recruiter" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
                  When to bring in a fractional recruiter
                </Link>{" "}
                if you already have one.
              </li>
              <li>
                <Link href="/resources/first-sales-hire" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
                  First Sales Hire Worksheet
                </Link>{" "}
                to decide what your first account executive should own.
              </li>
            </ul>
          </aside>
        </Container>
      </section>

      <section aria-labelledby="saas-start" className="bg-ink py-14 text-ivory sm:py-20">
        <Container>
          <h2 id="saas-start" className="text-3xl leading-tight sm:text-4xl">Bring us one role you need to get moving</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-stone-300">
            Tell us what the hire needs to accomplish and what your team already covers.
            We&rsquo;ll talk through the smallest scope that would help.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={PRIMARY_CTA_HREF} variant="inverse" trackId="saas_service_final_hiring_call">{PRIMARY_CTA_LABEL}</Button>
            <Button href="/contact" variant="inverse-outline" trackId="saas_service_contact">Send a note</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
