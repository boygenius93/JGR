import Link from "next/link";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { TalentProjectCard } from "@/components/TalentProjectCard";
import { TALENT_PROJECTS } from "@/lib/services-data";
import { PRIMARY_CTA_HREF, PRIMARY_CTA_LABEL } from "@/lib/constants";

const CONVERSION_PATH = [
  "Specific Problem",
  "Talent Project",
  "Hiring Need Grows",
  "Fractional Partnership",
];

export function TalentProjects() {
  return (
    <section id="talent-projects" className="py-20 sm:py-28">
      <Container>
        <SectionHeader
          eyebrow="Talent Projects"
          heading="h1"
          title="Recruiting Operations Projects"
          description="Fix one part of how your team hires. We agree on the work and what you’ll get before we start, with no ongoing commitment."
        />

        <div className="mt-8 max-w-2xl space-y-1.5 text-stone-600">
          <p className="font-medium text-ink">You don&rsquo;t have to hand us a search to get help fixing how hiring runs.</p>
          <p>We can set up or clean up your ATS, build interview stages and scorecards, or help hiring managers use them consistently. Your team keeps the tools and templates we build.</p>
          <p>If the problem is finding candidates for one role, our Talent Sourcing Sprint ends with a shortlist. We scope full search ownership separately.</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TALENT_PROJECTS.map((project) => (
            <TalentProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="mt-16 rounded-xl border border-stone-200 bg-ivory-alt p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-3">
            {CONVERSION_PATH.map((step, i) => (
              <div key={step} className="flex items-center gap-2">
                <span
                  className={
                    i === CONVERSION_PATH.length - 1
                      ? "text-sm font-semibold text-accent"
                      : "text-sm font-medium text-stone-500"
                  }
                >
                  {step}
                </span>
                {i < CONVERSION_PATH.length - 1 ? (
                  <span className="text-stone-300" aria-hidden="true">
                    &rarr;
                  </span>
                ) : null}
              </div>
            ))}
          </div>
          <p className="mx-auto mt-5 max-w-xl text-center text-sm leading-relaxed text-stone-500">
            Some projects solve a single problem. Others uncover a larger recruiting need.
            When ongoing support makes sense, a project can evolve into a fractional
            partnership.
          </p>
          <p className="mt-5 text-center text-sm text-stone-500">
            Not sure which model fits?{" "}
            <Link
              href={PRIMARY_CTA_HREF}
              data-track="talent_projects_assessment"
              className="font-semibold text-accent hover:text-accent-dim"
            >
              {PRIMARY_CTA_LABEL} &rarr;
            </Link>
          </p>
        </div>
      </Container>
    </section>
  );
}
