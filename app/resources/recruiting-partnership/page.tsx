import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Reveal, Stagger } from "@/components/Reveal";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { HiringBriefGuideCta } from "@/components/HiringBriefGuideCta";
import { buildPageMetadata } from "@/lib/metadata";

const howWeWorkMetadata = buildPageMetadata({
  title: "How We Work: Running a Critical Search",
  description:
    "What JGR Talent takes off your plate and what stays with your team, for one critical hire or a defined set of searches, with a two-week search example.",
  path: "/resources/recruiting-partnership",
  type: "article",
});

const howWeWorkShareTitle = "How We Work: Running a Critical Search | JGR Talent";
const howWeWorkShareDescription = "What JGR Talent takes off your plate and what stays with your team, for one critical hire or a defined set of searches, with a two-week search example.";

export const metadata = {
  ...howWeWorkMetadata,
  openGraph: {
    ...howWeWorkMetadata.openGraph,
    title: howWeWorkShareTitle,
    description: howWeWorkShareDescription,
  },
  twitter: {
    ...howWeWorkMetadata.twitter,
    title: howWeWorkShareTitle,
    description: howWeWorkShareDescription,
  },
};

export default function HowWeWorkPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "How We Work", path: "/resources/recruiting-partnership" },
        ]}
      />
      <section className="border-b border-stone-200 bg-ivory py-14 sm:py-20">
        <Container className="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)] lg:items-start">
          <div>
            <p className="eyebrow hero-in">JGR Talent (Just Genius Recruiting)</p>
            <h1 className="hero-rise hero-d1 mt-4 max-w-3xl text-4xl leading-[1.08] text-ink sm:text-5xl">
              What we take off your plate. What stays with your team.
            </h1>
            <p className="hero-in hero-d2 mt-6 max-w-2xl text-lg leading-relaxed text-stone-700">
              When a priority hire needs more attention than your team can give it, we can run that search or take on several alongside your existing team.
            </p>
            <div className="hero-in hero-d3 mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Link href="#saas-first-two-weeks" className="inline-flex min-h-11 min-w-11 items-center text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
                See a two-week example
              </Link>
              <a className="btn-motion inline-flex min-h-11 items-center rounded-md bg-accent px-5 text-sm font-semibold text-ivory hover:bg-accent-dim" href="/resources/jgr-assets/How-We-Work.pdf" download>
                Download the one-page overview (PDF)
              </a>
            </div>
          </div>
          <aside className="card-tint hero-rise hero-d4 rounded-lg border border-stone-200 bg-ivory-alt p-6">
            <p className="eyebrow">Start with the hire</p>
            <h2 className="mt-3 text-2xl leading-snug text-ink">What needs to come off your plate?</h2>
            <p className="mt-3 leading-relaxed text-stone-600">
              It might be defining the role, finding the right people, or running the search through offer. We agree on what we&rsquo;ll own before work starts.
            </p>
          </aside>
        </Container>
      </section>

      <section className="bg-ivory-alt py-14 sm:py-20" aria-labelledby="difference">
        <Container>
          <Reveal>
            <h2 id="difference" className="max-w-2xl text-3xl leading-tight text-ink sm:text-4xl">We take on the work behind the hire.</h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-stone-700">
            We start with what the hire needs to do. Then we agree with your team on what we&rsquo;ll own, what you&rsquo;ll decide, and how you&rsquo;ll know the search is progressing.
            </p>
          </Reveal>
          <Stagger className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="card-tint rounded-md border-t-[3px] border-accent bg-ivory px-5 pb-4 pt-5">
              <h3 className="text-lg text-ink">Define the role</h3>
              <p className="mt-2 leading-relaxed text-stone-700">Get clear on what the hire needs to own and what candidates should show in interviews.</p>
            </div>
            <div className="card-tint rounded-md border-t-[3px] border-accent bg-ivory px-5 pb-4 pt-5">
              <h3 className="text-lg text-ink">Run the work</h3>
              <p className="mt-2 leading-relaxed text-stone-700">We can source, screen, coordinate interviews, and help close the offer.</p>
            </div>
            <div className="card-tint rounded-md border-t-[3px] border-accent bg-ivory px-5 pb-4 pt-5">
              <h3 className="text-lg text-ink">Keep your process</h3>
              <p className="mt-2 leading-relaxed text-stone-700">Your team makes the hiring decision and keeps the scorecard, process, and records you build together.</p>
            </div>
          </Stagger>
        </Container>
      </section>

      <section id="offers" className="scroll-mt-24 py-14 sm:py-20" aria-labelledby="offers-title">
        <Container>
          <Reveal>
            <p className="eyebrow">Two ways to work together</p>
            <h2 id="offers-title" className="mt-4 max-w-2xl text-3xl leading-tight sm:text-4xl">A focused project or ongoing recruiting support.</h2>
          </Reveal>
          <Stagger className="mt-8 grid gap-6 lg:grid-cols-2">
            <article className="card-tint rounded-lg border border-stone-200 bg-ivory p-6">
              <p className="eyebrow">Defined project</p>
              <h3 className="mt-3 text-2xl text-ink">Talent Project</h3>
              <p className="mt-3 leading-relaxed text-stone-700">Need a shortlist for one role, help setting up your ATS, or a better interview process? We can take on a defined project without an ongoing commitment.</p>
              <p className="mt-3 leading-relaxed text-stone-700">A sourcing sprint ends when we present candidates. If you want us to run the search through offer, we scope that separately.</p>
              <Link href="/talent-projects" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4">See Talent Projects</Link>
            </article>
            <article className="card-tint rounded-lg border border-stone-200 bg-ivory p-6">
              <p className="eyebrow">Part-time recruiting partner</p>
              <h3 className="mt-3 text-2xl text-ink">Fractional Partnership</h3>
              <p className="mt-3 leading-relaxed text-stone-700">For teams with several searches and a gap in coverage, including teams that already have a recruiter. We agree on the searches we&rsquo;ll own and work inside your process. Foundational and Growth begin with a 90-day commitment. You pay for the recruiting work itself, scoped up front.</p>
              <p className="mt-3 leading-relaxed text-stone-700">Weekly pipeline updates run asynchronously inside your ATS with a concise summary of movement, slates, and blockers, and live syncs stay available whenever we need to calibrate on a role, review finalists, or unblock a decision.</p>
            </article>
          </Stagger>
        </Container>
      </section>

      <section id="saas-first-two-weeks" className="scroll-mt-24 border-y border-stone-200 bg-ivory-alt py-14 sm:py-20" aria-labelledby="saas-first-two-weeks-title">
        <Container>
          <Reveal>
            <p className="eyebrow">Illustrative SaaS example</p>
            <h2 id="saas-first-two-weeks-title" className="mt-4 max-w-3xl text-3xl leading-tight sm:text-4xl">The first two weeks of a platform engineering search</h2>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-stone-700">
            A B2B SaaS team is preparing for a release, but its engineering lead is still the only person who can own the infrastructure migration. The team hands JGR Talent the platform engineer search.             Engineering owns the technical interviews and the hiring decision.
            </p>
          </Reveal>
          <Stagger className="mt-8 grid gap-6 lg:grid-cols-2">
            <article className="card-tint rounded-lg border border-stone-200 bg-ivory p-6">
              <p className="eyebrow">Week 1</p>
              <h3 className="mt-3 text-xl text-ink">Define what the engineer needs to own</h3>
              <p className="mt-3 leading-relaxed text-stone-700">You bring the release milestone, the current job brief, and the engineering lead. Together we define what the new hire needs to take over in the first 90 days and separate production experience from preferences about specific tools.</p>
              <p className="mt-3 leading-relaxed text-stone-700"><strong>What you get:</strong> a one-page search brief and a screening scorecard built around evidence, such as how a candidate planned a migration or handled a risky rollout.</p>
            </article>
            <article className="card-tint rounded-lg border border-stone-200 bg-ivory p-6">
              <p className="eyebrow">Week 2</p>
              <h3 className="mt-3 text-xl text-ink">Start outreach and review the trade-offs</h3>
              <p className="mt-3 leading-relaxed text-stone-700">JGR Talent starts sourcing and screening. We review what candidates are responding to and where the brief might be too narrow. For example, if strong candidates have led similar migrations on a different stack, we decide together whether that tooling requirement can flex.</p>
              <p className="mt-3 leading-relaxed text-stone-700"><strong>What you get:</strong> an async update in your ATS on outreach, early screening signals, and any decisions that could improve the search.</p>
            </article>
          </Stagger>
          <Reveal>
            <p className="mt-6 text-sm leading-relaxed text-stone-600">This example is hypothetical. Timing and deliverables depend on the scope we agree on.</p>
          </Reveal>
        </Container>
      </section>

      <section id="first-two-weeks" className="scroll-mt-24 py-14 sm:py-20" aria-labelledby="first-two-weeks-title">
        <Container>
          <Reveal>
            <p className="eyebrow">Illustrative example</p>
            <h2 id="first-two-weeks-title" className="mt-4 max-w-3xl text-3xl leading-tight sm:text-4xl">What the first two weeks could look like</h2>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-stone-700">
            A virtual care company is opening a second market and needs a Care Operations Manager to own patient onboarding and staffing coordination.             The People lead hands JGR Talent that search and keeps the final hiring decision.
            </p>
          </Reveal>
          <Stagger className="mt-8 grid gap-6 lg:grid-cols-2">
            <article className="card-tint rounded-lg border border-stone-200 bg-ivory p-6">
              <p className="eyebrow">Week 1</p>
              <h3 className="mt-3 text-xl text-ink">Agree on the role and the handoff</h3>
              <p className="mt-3 leading-relaxed text-stone-700">You bring the hiring goal, your current job brief, and the people who need a say. We work with your hiring manager to define the first 90 days, separate must-haves from preferences, and agree on who owns screens, interviews, and feedback.</p>
              <p className="mt-3 leading-relaxed text-stone-700"><strong>What you get:</strong> a one-page search brief, a short screening scorecard, and a named owner for each step.</p>
            </article>
            <article className="card-tint rounded-lg border border-stone-200 bg-ivory p-6">
              <p className="eyebrow">Week 2</p>
              <h3 className="mt-3 text-xl text-ink">Start outreach and review what we&rsquo;re learning</h3>
              <p className="mt-3 leading-relaxed text-stone-700">JGR Talent starts sourcing in your recruiting tools and runs initial screens as candidates are ready. The weekly update lands in your ATS. When early feedback says the profile, compensation, or search strategy should change, we get on a live sync and decide together.</p>
              <p className="mt-3 leading-relaxed text-stone-700"><strong>What you get:</strong> an async update in your ATS on who we&rsquo;re reaching, what we&rsquo;re hearing, and what needs a decision.</p>
            </article>
          </Stagger>
          <Reveal>
            <p className="mt-6 text-sm leading-relaxed text-stone-600">This example is hypothetical. Timing and deliverables depend on the scope we agree on.</p>
          </Reveal>
        </Container>
      </section>

      <Reveal>
      <section className="py-14 sm:py-20" aria-labelledby="next">
        <Container>
          <div className="max-w-3xl rounded-lg border border-[#d8d2fa] bg-accent-soft p-6 sm:p-8">
            <p className="eyebrow">A place to start</p>
            <h2 id="next" className="mt-4 max-w-2xl text-3xl leading-tight text-ink sm:text-4xl">Tell us about the hire you&rsquo;re trying to make.</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-stone-700">Tell us what you need this person to own and where you could use help. We can talk through whether a single search or part-time coverage makes more sense.</p>
            <div className="mt-6">
              <Button href="/book" trackId="how_we_work_book_hiring_call">Book a Hiring Call</Button>
            </div>
          </div>
        </Container>
      </section>
      </Reveal>
      <HiringBriefGuideCta content="guide_recruiting-partnership" />
    </>
  );
}
