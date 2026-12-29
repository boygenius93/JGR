import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Reveal, Stagger } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { TalentProjectCard } from "@/components/TalentProjectCard";
import { PRIMARY_CTA_LABEL } from "@/lib/constants";
import { TALENT_PROJECTS } from "@/lib/services-data";

export function TalentProjects() {
  const featured = TALENT_PROJECTS.filter((project) => project.featured);
  const others = TALENT_PROJECTS.filter((project) => !project.featured);

  return (
    <section id="talent-projects" className="py-16 sm:py-24">
      <Container>
        <SectionHeader
          eyebrow="Talent Projects"
          heading="h1"
          title="Fix one part of how your team hires."
          description="We agree on the work and what you’ll get before we start, with no ongoing commitment. You don’t have to hand us a search to get help fixing how hiring runs."
          entrance
        />
        <div className="hero-in hero-d3 mt-8">
          <Button href="/book?help=operations" size="lg" trackId="talent_projects_hero_book">
            {PRIMARY_CTA_LABEL}
          </Button>
        </div>

        <Reveal>
          <h2 className="mt-16 text-2xl leading-tight sm:text-3xl">Start with the search or the bottleneck</h2>
        </Reveal>
        <Stagger className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {featured.map((project) => (
            <div key={project.id} id={project.id} className="scroll-mt-28">
              <TalentProjectCard project={project} />
            </div>
          ))}
        </Stagger>

        <Reveal>
          <article className="card-tint mt-8 rounded-lg border border-stone-200 bg-ivory p-6 sm:p-8">
            <p className="eyebrow">Hiring guide</p>
            <h2 className="mt-3 text-2xl leading-tight text-ink">Want to look at the process first?</h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-stone-700">
              Use a short self-audit of funnel, interviews, offers and the ATS with your own team, then decide whether a project should come next.
            </p>
            <Link
              href="/resources/how-to-audit-your-recruiting-process"
              className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-dim"
            >
              How to audit your recruiting process
            </Link>
          </article>
        </Reveal>

        <Reveal>
          <h2 className="mt-16 text-2xl leading-tight sm:text-3xl">Other talent projects</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-stone-600">
            We can set up or clean up your ATS, build interview stages and scorecards, or help hiring managers use them consistently. Your team keeps the tools and templates we build.
          </p>
        </Reveal>
        <Stagger className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {others.map((project) => (
            <TalentProjectCard key={project.id} project={project} />
          ))}
        </Stagger>

        <Reveal>
        <section id="recruiting-ops-example" aria-labelledby="recruiting-ops-example-title" className="card-tint mt-16 scroll-mt-24 rounded-xl border border-stone-200 bg-ivory-alt p-6 sm:p-8">
          <p className="eyebrow">Recruiting ops example</p>
          <h2 id="recruiting-ops-example-title" className="mt-3 text-2xl leading-tight">Same role. Three different interviews.</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-stone-700">Imagine a SaaS team hiring customer success managers. Each interviewer asks different questions, feedback lives in Slack, and the hiring manager has to chase it down before every debrief.</p>
          <p className="mt-3 max-w-2xl leading-relaxed text-stone-700"><strong>What JGR Talent would build:</strong> one interview plan that spells out what each person assesses, a shared scorecard in the ATS, and a short walkthrough with hiring managers. <strong>What your team keeps:</strong> the setup, templates, and every hiring decision. JGR Talent doesn’t need to take over the search.</p>
          <p className="mt-3 max-w-2xl leading-relaxed text-stone-700"><strong>How we&rsquo;d test it:</strong> have the interviewers score the same sample answer, compare where they disagree, and tighten the criteria before the next interview.</p>
          <Button href="/book?help=operations" className="mt-5" trackId="recruiting_ops_example_book">
            {PRIMARY_CTA_LABEL}
          </Button>
        </section>
        </Reveal>

        <Reveal>
        <div className="mt-16 max-w-2xl">
          <p className="leading-relaxed text-stone-600">
            Some projects solve a single problem. Others uncover a larger recruiting need. When ongoing support makes sense, a project can lead into a fractional partnership.
          </p>
          <Button href="/book?help=operations" className="mt-6" trackId="talent_projects_closing_book">
            {PRIMARY_CTA_LABEL}
          </Button>
        </div>
        </Reveal>
      </Container>
    </section>
  );
}
