import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Reveal, Stagger } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { PRIMARY_CTA_HREF, PRIMARY_CTA_LABEL } from "@/lib/constants";

export function WhoWeServe() {
  return (
    <section id="who-we-serve" className="py-16 sm:py-24">
      <Container>
        <SectionHeader
          eyebrow="Who we help"
          heading="h1"
          title="Who we work with, and how we help."
          description="Founders, hiring managers, People leads and COOs come to us with a search they can't get to. So do teams whose solo recruiter or People generalist is already at capacity. Much of that work is with Series A B2B SaaS companies of 15 to 75 people, and with growing teams at other stages when the role is clear."
          entrance
        />
        <div className="hero-in hero-d3 mt-8">
          <Button href={PRIMARY_CTA_HREF} size="lg" trackId="who_we_help_hero_book">
            {PRIMARY_CTA_LABEL}
          </Button>
        </div>

        <Reveal>
          <h2 className="mt-14 text-2xl leading-tight text-ink sm:text-3xl">How we can help</h2>
        </Reveal>
        <Stagger className="mt-6 grid gap-6 md:grid-cols-2">
          <article className="card-tint flex h-full flex-col rounded-lg border border-stone-200 bg-ivory p-6 sm:p-7">
            <h3 className="text-xl text-ink">I&rsquo;m making a pivotal hire</h3>
            <p className="mt-3 leading-relaxed text-stone-600">
              A first sales leader, or the technical lead the team can&rsquo;t ship without. We&rsquo;ll help define the role, agree on what good looks like, and run the parts of the search you want to hand off.
            </p>
            <Link href="/series-a-saas" className="mt-auto inline-flex min-h-11 items-center pt-3 text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
              See how we help with a critical hire
            </Link>
          </article>
          <article className="card-tint flex h-full flex-col rounded-lg border border-stone-200 bg-ivory p-6 sm:p-7">
            <h3 className="text-xl text-ink">My team is at capacity</h3>
            <p className="mt-3 leading-relaxed text-stone-600">
              A founder or hiring manager is running the search between everything else on the calendar. We can take it. You still see the pipeline and make the hire.
            </p>
            <Link href="/fractional-recruiting" className="mt-auto inline-flex min-h-11 items-center pt-3 text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
              See fractional recruiting
            </Link>
          </article>
          <article className="card-tint flex h-full flex-col rounded-lg border border-stone-200 bg-ivory p-6 sm:p-7">
            <h3 className="text-xl text-ink">We need to fix how we hire</h3>
            <p className="mt-3 leading-relaxed text-stone-600">
              Maybe interview feedback is scattered and every manager uses a different scorecard. We can set up consistent interview stages and scorecards in your ATS while your team keeps running the searches.
            </p>
            <Link href="/talent-projects#recruiting-ops-example" className="mt-auto inline-flex min-h-11 items-center pt-3 text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
              See a recruiting ops example
            </Link>
          </article>
          <article className="card-tint flex h-full flex-col rounded-lg border border-stone-200 bg-ivory p-6 sm:p-7">
            <h3 className="text-xl text-ink">We already have a recruiter.</h3>
            <p className="mt-3 leading-relaxed text-stone-600">
              When they are at capacity, we can take the search that still needs an owner. We agree on the handoff before outreach starts, and the work stays in your system.
            </p>
            <Link href="/resources/when-to-hire-a-fractional-recruiter" className="mt-auto inline-flex min-h-11 items-center pt-3 text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
              See when to add a fractional recruiter
            </Link>
          </article>
        </Stagger>

        <Reveal>
          <h2 className="mt-14 text-2xl leading-tight text-ink sm:text-3xl">Teams we work with</h2>
        </Reveal>
        <Stagger className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <article className="card-tint rounded-lg border border-stone-200 bg-ivory p-6">
            <h3 className="text-lg text-ink">Stage</h3>
            <p className="mt-3 leading-relaxed text-stone-600">
              Series A B2B SaaS, and growing teams at other stages when a search needs an owner.
            </p>
          </article>
          <article className="card-tint rounded-lg border border-stone-200 bg-ivory p-6">
            <h3 className="text-lg text-ink">B2B SaaS</h3>
            <p className="mt-3 leading-relaxed text-stone-600">
              Software companies building product, go-to-market and engineering teams.
            </p>
            <Link href="/series-a-saas" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
              See how we help SaaS teams
            </Link>
          </article>
          <article className="card-tint rounded-lg border border-stone-200 bg-ivory p-6">
            <h3 className="text-lg text-ink">Healthcare &amp; Healthtech</h3>
            <p className="mt-3 leading-relaxed text-stone-600">Clinical, operations and product teams at healthcare and healthtech companies.</p>
            <Link href="/fractional-recruiting/healthcare" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
              See fractional recruiting for healthcare and healthtech teams
            </Link>
          </article>
        </Stagger>
      </Container>
    </section>
  );
}
