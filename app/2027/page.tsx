import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { buildPageMetadata } from "@/lib/metadata";

const TITLE = "Start 2027 Hiring | JGR Talent";
const DESCRIPTION =
  "Two ways to get 2027 hiring moving. Both are scoped up front, so you know exactly what we’ll run. Pick the one that matches what’s stuck right now.";
const BOOK_HREF =
  "/book?utm_source=website&utm_medium=inline_cta&utm_campaign=new_year_banner&utm_content=2027_page";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: "/2027",
    exactTitle: true,
  }),
  robots: { index: false, follow: true },
};

const CARDS = [
  {
    title: "Sourcing Sprint",
    line: "For the one role that won’t fill.",
    tag: "Fixed fee · One role",
    bullets: [
      "We calibrate the candidate profile with you",
      "We map the market and reach out, including to people who aren’t looking",
      "You get a calibrated slate, with a note on why each person is worth interviewing",
      "Your team runs interviews through offer, and phone screens can be added",
    ],
    href: "/talent-projects",
    linkLabel: "How the sprint works",
  },
  {
    title: "AI Hiring Audit",
    line: "For the week that keeps disappearing into hiring admin.",
    tag: "Fixed scope · Standalone project",
    bullets: [
      "A review of your process, funnel, interviews, and ATS setup",
      "A ranked map of the 4 to 6 workflows most worth automating",
      "A 30/60/90-day roadmap",
      "A walkthrough with recording and full documentation",
    ],
    note: "Humans review every draft, and you keep the map either way.",
    href: "/ai-talent-engineering",
    linkLabel: "See the workflows",
  },
] as const;

export default function NewYearCampaignPage() {
  return (
    <>
      <section className="pb-8 pt-8 sm:pb-10 sm:pt-10 lg:pb-8 lg:pt-8" aria-labelledby="campaign-title">
        <Container>
          <p className="eyebrow">NEW YEAR, SAME OPEN ROLE?</p>
          <h1 id="campaign-title" className="mt-3 max-w-3xl text-3xl leading-[1.1] sm:text-4xl lg:text-[2.5rem]">
            Two ways to get 2027 hiring moving.
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg">
            Both are scoped up front, so you know exactly what we’ll run. Pick the one that matches what’s stuck right now.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-5 lg:mt-7 lg:grid-cols-2">
            {CARDS.map((card) => (
              <article
                key={card.title}
                className="card-tint flex h-full flex-col rounded-lg border border-stone-200 bg-ivory p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h2 className="text-xl leading-snug text-ink">{card.title}</h2>
                  <span className="rounded-full bg-stone-50 px-2.5 py-1 text-xs font-medium text-stone-600">
                    {card.tag}
                  </span>
                </div>
                <p className="mt-2 text-sm italic text-stone-600">{card.line}</p>
                <ul className="mt-4 flex flex-1 flex-col gap-2">
                  {card.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2 text-sm leading-relaxed text-stone-600">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                {"note" in card && card.note ? (
                  <p className="mt-3 text-sm leading-relaxed text-stone-600">{card.note}</p>
                ) : null}
                <Link
                  href={card.href}
                  className="nudge-arrow mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-dim"
                >
                  {card.linkLabel}{" "}
                  <span aria-hidden="true" data-arrow className="ml-1">
                    →
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-stone-200 bg-ivory-alt py-8 sm:py-10" aria-labelledby="campaign-cta-title">
        <Container className="text-center">
          <h2 id="campaign-cta-title" className="text-2xl leading-tight sm:text-3xl">
            Not sure which one fits?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-stone-600">
            Bring the role or the bottleneck to a 30-minute call with the JGR Talent team.
          </p>
          <div className="mt-5 flex justify-center">
            <Button href={BOOK_HREF} size="lg" trackId="new_year_2027_book_hiring_call">
              Book a Hiring Call
            </Button>
          </div>
          <p className="mt-5 text-sm font-semibold text-ink">
            Hand off what’s stuck. We run it alongside your team.
          </p>
        </Container>
      </section>
    </>
  );
}
