import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { PRIMARY_CTA_HREF, PRIMARY_CTA_LABEL } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Fractional Recruiting for SaaS Teams",
  description:
    "Fractional recruiting for B2B and consumer SaaS teams. Hand off a priority search in go-to-market, G&A, engineering, or product.",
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
      "Define a product manager or product lead around the work that needs doing: customer discovery, improving onboarding and activation, or shipping a new capability. Build the search around that mandate.",
  },
  {
    lane: "General & administrative",
    title: "An operations or finance role can’t stay with the founder",
    description:
      "Turn an undefined handoff into a search for a People, Finance, or Operations hire. Agree on the decisions the new hire will own and screen for evidence they’ve handled them before.",
  },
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
              <li aria-current="page" className="font-semibold text-ink">SaaS</li>
            </ol>
          </nav>
          <p className="eyebrow">Just Genius Recruiting</p>
          <h1 className="mt-5 max-w-3xl text-4xl leading-[1.08] text-ink sm:text-5xl">
            Fractional recruiting for SaaS teams
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-700 sm:text-xl">
            We help B2B and consumer SaaS teams hire across go-to-market, general and administrative (G&amp;A),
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
              <article key={lane} className="rounded-lg border border-stone-200 bg-ivory p-5 sm:p-6">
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
          <article id="saas-hiring-handoff-example" aria-labelledby="saas-handoff-example-title" className="mt-7 max-w-3xl scroll-mt-24 rounded-lg border border-stone-200 bg-ivory p-5 sm:p-6">
            <h3 id="saas-handoff-example-title" className="text-xl leading-snug text-ink">
              What it looks like to hand off one search
            </h3>
            <p className="mt-2 text-sm font-semibold text-accent">Example: hiring an Implementation Lead</p>
            <p className="mt-4 leading-relaxed text-stone-700">
              Two new customers are waiting to go live. Your Customer Success lead is covering onboarding, and your recruiter is already running two other searches. You need someone to move this hire without taking over the rest of recruiting.
            </p>
            <p className="mt-4 leading-relaxed text-stone-700">
              <strong className="text-ink">JGR owns the search.</strong>{" "}
              We agree on what the hire needs to do, find and screen candidates, and share the pipeline in your ATS so you can see who&rsquo;s moving forward and why.
            </p>
            <p className="mt-4 leading-relaxed text-stone-700">
              <strong className="text-ink">Your team stays in control.</strong>{" "}
              Your recruiter keeps their other searches. Your hiring team runs the interviews and decides who gets the offer.
            </p>
            <p className="mt-4 leading-relaxed text-stone-700">
              We agree on the scope and fee before we start. There&rsquo;s no separate placement fee when you hire.
            </p>
            <div className="mt-5">
              <Button href="/book?help=search" variant="secondary" trackId="saas_handoff_example_book">
                Talk through a priority hire
              </Button>
            </div>
          </article>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <Link href="/resources/recruiting-partnership#saas-first-two-weeks" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
              See a two-week platform engineering example
            </Link>
            <Link href="/talent-projects" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
              Explore Talent Projects
            </Link>
            <Link href="/fractional-recruiting#pricing" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
              Compare engagement options
            </Link>
          </div>
        </Container>
      </section>

      <section aria-labelledby="saas-resources" className="py-14 sm:py-20">
        <Container>
          <div className="rounded-lg border border-stone-200 bg-ivory p-5 sm:p-6">
            <h2 id="saas-resources" className="text-xl text-ink">Still working out what you need?</h2>
            <ul className="mt-4 space-y-3 text-sm text-stone-700">
              <li>
                <Link href="/resources/when-to-hire-a-fractional-recruiter" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
                  When to bring in a fractional recruiter
                </Link>{" "}
                if you already have one.
              </li>
              <li>
                <a href="/resources/jgr-assets/Hiring-Handoff-Worksheet.pdf" download data-track="saas_hiring_handoff_worksheet_download" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
                  Hiring Handoff Worksheet (PDF)
                </a>{" "}
                to decide what to hand off on a priority GTM, engineering, product, or G&amp;A search.
              </li>
            </ul>
          </div>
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
