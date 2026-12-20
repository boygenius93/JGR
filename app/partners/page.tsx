import { Suspense } from "react";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { PartnerBookingLinks } from "@/components/PartnerBookingLinks";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { PARTNER_BOOK_HREF } from "@/lib/partner-booking";
import { Reveal, Stagger } from "@/components/Reveal";
import { buildPageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: "Partner Referral Guide",
  description:
    "Partner referral guide for introducing a founder or People lead when a key search is stuck. JGR Talent runs fractional recruiting alongside the team.",
  path: "/partners",
});

const INTRO =
  "You probably know the moment. A founder mentions, almost in passing, that the sales lead search has been open since the fall. Or a People lead tells you they're covering recruiting on top of everything else. JGR Talent is fractional recruiting for exactly those moments: we step in for the hires that are stuck and run the search alongside the team.";

const WHO_WE_HELP =
  "Growing SaaS, healthcare, and healthtech teams. That includes Series A teams with no recruiter yet, well-funded Seed teams, and teams whose solo recruiter or People lead is stretched thin across a full slate of open roles. Other stages are welcome too. If a hiring team is stretched and a key search is stuck, it's worth an intro.";

const TRIGGERS = [
  {
    title: "A critical search has been stuck for weeks.",
    body: "The role keeps getting reposted, and nobody has time to rethink it.",
  },
  {
    title: "A founder or VP is sourcing late into the night.",
    body: "Hiring has quietly become their second job.",
  },
  {
    title: "A solo recruiter is carrying too many reqs.",
    body: "One hard search is starving the rest of the slate.",
  },
  {
    title: "A launch, go-live, or board milestone is coming.",
    body: "A key seat is still empty, and the date is getting closer.",
  },
  {
    title: "The hiring process or setup needs an audit.",
    body: "Interview loops, scorecards, or the ATS itself could use a closer look and some tightening, so searches move faster and the team gets time back.",
  },
] as const;

const HOW_WE_WORK =
  "We plug directly into their ATS and work alongside their team, from sourcing through offer. Their team keeps the interviews and the final call, so the people who know the company best stay in charge of who joins it.";

const SOLO_RECRUITER =
  "Your recruiter keeps the searches they own, and we take the one nobody can cover.";

const PRICING =
  "You pay for the recruiting work itself, scoped up front. Every engagement is scoped in a proposal before any work begins, with no placement fee or percentage of salary.";

const SIGNATURE = '"You pay for the work, not the person."';

const INTRO_EASY =
  "A quick email intro to Derek is plenty, or send the founder our way and they can pick a time that suits them. Either way, we'll start by listening to what's stuck and what it means for the team.";

const PDF_HREF = "/JGR-Talent-Partner-Referral-One-Pager.pdf";
const PDF_LABEL = "Download 1-Page Partner Guide (PDF)";

function PdfDownloadLink({ tone, className }: { tone: "light" | "dark"; className?: string }) {
  return (
    <a
      href={PDF_HREF}
      download="JGR-Talent-Partner-Referral-One-Pager.pdf"
      data-track="partner_pdf_download"
      className={cn(
        "btn-motion inline-flex min-h-11 min-w-11 items-center justify-center rounded-md px-7 py-3.5 text-center text-base font-semibold leading-snug",
        tone === "dark"
          ? "border border-stone-500 bg-transparent text-ivory hover:border-ivory hover:bg-white/5"
          : "border border-stone-300 bg-transparent text-ink hover:border-ink hover:bg-stone-50",
        className
      )}
    >
      {PDF_LABEL}
    </a>
  );
}

export default function PartnersPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Partner Referral Guide", path: "/partners" },
        ]}
      />
      <Suspense fallback={null}>
        <PartnerBookingLinks />
      </Suspense>

      <section className="border-b border-stone-200 pb-16 pt-14 sm:pb-20 sm:pt-16" aria-labelledby="partners-title">
        <Container>
          <p className="eyebrow hero-in">Partner referral guide</p>
          <h1 id="partners-title" className="hero-rise hero-d1 mt-4 max-w-3xl text-4xl leading-[1.08] text-ink sm:text-5xl lg:text-6xl">
            {"Hand off what's stuck."}
          </h1>
          <p className="hero-in hero-d2 mt-3 max-w-2xl text-2xl font-medium leading-snug text-ink sm:text-3xl">We run it alongside your team.</p>
          <p className="hero-in hero-d3 mt-6 max-w-2xl text-lg leading-relaxed text-stone-600">{INTRO}</p>
          <div className="hero-in hero-d4 mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href={PARTNER_BOOK_HREF} size="lg" className="w-full sm:w-auto" trackId="partners_hero_book_hiring_call">
              Book a Hiring Call
            </Button>
            <PdfDownloadLink tone="light" className="w-full sm:w-auto" />
          </div>
        </Container>
      </section>

      <Reveal>
      <section className="bg-ivory-alt py-14 sm:py-20" aria-labelledby="who-we-help-best">
        <Container>
          <h2 id="who-we-help-best" className="max-w-2xl text-3xl leading-tight sm:text-4xl">
            Who we help best
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-stone-700">{WHO_WE_HELP}</p>
        </Container>
      </section>
      </Reveal>

      <section className="py-14 sm:py-20" aria-labelledby="when-to-refer">
        <Container>
          <Reveal>
            <h2 id="when-to-refer" className="max-w-2xl text-3xl leading-tight sm:text-4xl">
              When to refer a founder or People lead
            </h2>
          </Reveal>
          <Stagger as="ol" className="mt-8 grid max-w-3xl gap-4">
            {TRIGGERS.map((item, index) => (
              <li key={item.title} className="card-tint flex items-start gap-4 rounded-lg border border-stone-200 bg-ivory px-5 py-5">
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-soft text-sm font-semibold text-accent"
                >
                  {index + 1}
                </span>
                <p className="leading-relaxed text-stone-700">
                  <strong className="font-semibold text-ink">{item.title}</strong> {item.body}
                </p>
              </li>
            ))}
          </Stagger>
        </Container>
      </section>

      <Reveal>
      <section className="border-y border-stone-200 bg-ivory-alt py-14 sm:py-20" aria-labelledby="how-we-work">
        <Container>
          <h2 id="how-we-work" className="max-w-2xl text-3xl leading-tight sm:text-4xl">
            How we work
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-stone-700">{HOW_WE_WORK}</p>
          <p className="mt-8 max-w-2xl border-l-[3px] border-accent bg-ivory px-5 py-4 text-lg leading-relaxed text-ink">
            {SOLO_RECRUITER}
          </p>
        </Container>
      </section>
      </Reveal>

      <Reveal>
      <section className="py-14 sm:py-20" aria-labelledby="how-pricing-works">
        <Container>
          <h2 id="how-pricing-works" className="max-w-2xl text-3xl leading-tight sm:text-4xl">
            How pricing works
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-stone-700">{PRICING}</p>
          <blockquote className="mt-8 max-w-2xl border-l-[3px] border-accent pl-5">
            <p className="text-2xl font-semibold leading-snug text-ink sm:text-3xl">{SIGNATURE}</p>
          </blockquote>
        </Container>
      </section>
      </Reveal>

      <section className="bg-ink py-16 text-ivory sm:py-20" aria-labelledby="making-an-intro">
        <Reveal>
        <Container>
          <h2 id="making-an-intro" className="max-w-2xl text-3xl leading-tight text-ivory sm:text-4xl">
            Making an easy intro
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-stone-300">{INTRO_EASY}</p>
          <p className="mt-8 text-sm font-semibold uppercase tracking-[0.14em] text-stone-300">Direct email</p>
          <a
            href="mailto:derek@jgrtalent.com"
            className="mt-1 inline-flex min-h-11 items-center text-lg font-semibold text-ivory underline decoration-white/40 underline-offset-4 hover:decoration-ivory"
          >
            derek@jgrtalent.com
          </a>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button
              href={PARTNER_BOOK_HREF}
              variant="inverse"
              size="lg"
              className="w-full sm:w-auto"
              trackId="partners_close_book_hiring_call"
            >
              Book a Hiring Call
            </Button>
            <PdfDownloadLink tone="dark" className="w-full sm:w-auto" />
          </div>
        </Container>
        </Reveal>
      </section>
    </>
  );
}
