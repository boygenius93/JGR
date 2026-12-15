import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { PRIMARY_CTA_HREF, PRIMARY_CTA_LABEL } from "@/lib/constants";

export function WhoWeServe() {
  return (
    <section id="who-we-serve" className="py-16 sm:py-24">
      <Container>
        <SectionHeader
          eyebrow="Who we help"
          heading="h1"
          title="Built for Series A SaaS teams with a stuck search."
          description="We work best with U.S. Series A B2B SaaS teams of 15–60 people that don't have a recruiter yet and have a search stuck in any function. We partner with founders, COOs, People leaders and hiring managers."
        />
        <div className="mt-8">
          <Button href={PRIMARY_CTA_HREF} size="lg" trackId="who_we_help_hero_book">
            {PRIMARY_CTA_LABEL}
          </Button>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <article className="rounded-lg border border-stone-200 bg-ivory p-6 sm:p-7">
            <h3 className="text-xl text-ink">I&rsquo;m making a pivotal hire</h3>
            <p className="mt-3 leading-relaxed text-stone-600">
              Maybe you&rsquo;re hiring your first sales leader or a technical lead. We can help define the role, agree on what good looks like, and run the parts of the search you want to hand off.
            </p>
          </article>
          <article className="rounded-lg border border-stone-200 bg-ivory p-6 sm:p-7">
            <h3 className="text-xl text-ink">My team is at capacity</h3>
            <p className="mt-3 leading-relaxed text-stone-600">
              Maybe a founder or hiring manager is running a critical search on top of their day job. We can own that search, while you see the pipeline and make the hiring decision.
            </p>
          </article>
          <article className="rounded-lg border border-stone-200 bg-ivory p-6 sm:p-7">
            <h3 className="text-xl text-ink">We need to fix how we hire</h3>
            <p className="mt-3 leading-relaxed text-stone-600">
              Maybe interview feedback is scattered and every manager uses a different scorecard. We can set up consistent interview stages and scorecards in your ATS while your team keeps running the searches.
            </p>
            <Link href="/talent-projects#recruiting-ops-example" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4">
              See a recruiting ops example
            </Link>
          </article>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <article className="rounded-lg border border-stone-200 bg-ivory p-6">
            <h3 className="text-lg text-ink">Stage</h3>
            <p className="mt-3 leading-relaxed text-stone-600">
              Series A is our sweet spot. We also work with earlier and later-stage teams when there&rsquo;s a well-defined hiring need we can own.
            </p>
          </article>
          <article className="rounded-lg border border-stone-200 bg-ivory p-6">
            <h3 className="text-lg text-ink">B2B SaaS</h3>
            <p className="mt-3 leading-relaxed text-stone-600">
              Software companies building product, go-to-market and engineering teams.
            </p>
            <Link href="/series-a-saas" className="mt-3 inline-flex text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
              See Series A SaaS recruiting
            </Link>
          </article>
          <article className="rounded-lg border border-stone-200 bg-ivory p-6">
            <h3 className="text-lg text-ink">Healthcare &amp; Healthtech</h3>
            <p className="mt-3 leading-relaxed text-stone-600">JGR Talent also supports healthcare teams.</p>
            <Link href="/fractional-recruiting/healthcare" className="mt-3 inline-flex text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
              See fractional recruiting for healthcare and healthtech teams
            </Link>
          </article>
        </div>
      </Container>
    </section>
  );
}
