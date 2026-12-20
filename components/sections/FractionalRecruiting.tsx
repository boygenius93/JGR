import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Reveal, Stagger } from "@/components/Reveal";
import { PRIMARY_CTA_LABEL } from "@/lib/constants";

const CAPABILITIES = [
  "Candidate sourcing and passive outreach",
  "Screening and candidate presentation",
  "Interview coordination and communication",
  "Recruiting strategy and role calibration",
  "Hiring-manager partnership",
  "Works inside your existing ATS, or we help set one up",
];

export function FractionalRecruiting() {
  return (
    <section id="fractional-recruiting" className="bg-ivory-alt py-16 sm:py-24">
      <Container>
        <p className="eyebrow hero-in">Fractional Recruiting</p>
        <h1 className="hero-rise hero-d1 mt-6 max-w-3xl text-4xl leading-[1.08] text-ink sm:text-5xl">
          Fractional recruiting for priority hires
        </h1>
        <p className="hero-in hero-d2 mt-6 max-w-2xl text-lg leading-relaxed text-stone-600">
          Hand us one priority search or a defined set of roles. We work alongside your team, in the tools you already use, or help you set them up. We can run the agreed searches from role calibration through offer support. If sourcing is the bottleneck, we can focus on building the pipeline while your team handles interviews and decisions.
        </p>
        <div className="hero-in hero-d3 mt-8">
          <Button href="/book?help=search" size="lg" trackId="fractional_hero_book_hiring_call">
            {PRIMARY_CTA_LABEL}
          </Button>
        </div>
        <Stagger as="ul" className="mt-10 grid max-w-3xl grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
          {CAPABILITIES.map((item) => (
            <li key={item} className="flex items-start gap-3 text-stone-700">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </Stagger>
        <Reveal>
        <ul className="mt-8 max-w-2xl space-y-2 text-sm">
          <li>
            <Link href="/series-a-saas" className="inline-flex min-h-11 min-w-11 items-center font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
              See how we help SaaS teams
            </Link>
          </li>
          <li>
            <Link href="/talent-projects" className="inline-flex min-h-11 min-w-11 items-center font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
              Need a shortlist or a fix to your hiring process? Explore Talent Projects
            </Link>
          </li>
        </ul>
        </Reveal>
      </Container>
    </section>
  );
}
