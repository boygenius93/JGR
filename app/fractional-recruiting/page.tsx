import Link from "next/link";
import { Container } from "@/components/Container";
import { FractionalRecruiting } from "@/components/sections/FractionalRecruiting";
import { WhyFractional } from "@/components/sections/WhyFractional";
import { Pricing } from "@/components/sections/Pricing";
import { Reveal } from "@/components/Reveal";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Fractional Recruiting",
  description:
    "Fractional recruiting for healthcare and SaaS teams. Hand off one priority search or get dedicated sourcing alongside your team. No per-hire placement fee.",
  path: "/fractional-recruiting",
});

export default function FractionalRecruitingPage() {
  return (
    <>
      <FractionalRecruiting />
      <section aria-labelledby="fractional-decision-guide" className="border-y border-stone-200 bg-ivory py-8">
        <Container>
          <h2 id="fractional-decision-guide" className="font-semibold text-ink">Already have a recruiter?</h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-700">
            <Link href="/resources/when-to-hire-a-fractional-recruiter" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
              Read the guide to deciding what to hand off
            </Link>{" "}
            and when to keep the work in-house.
          </p>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <li>
              <Link href="/fractional-recruiting/healthcare" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
                See fractional recruiting for healthcare and healthtech teams
              </Link>
            </li>
            <li>
              <Link href="/fractional-recruiting/saas" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
                See fractional recruiting for SaaS teams
              </Link>
            </li>
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-stone-700">
            Need to fix the ATS or interview process without handing off a search?{" "}
            <Link href="/talent-projects" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
              Explore Talent Projects
            </Link>.
          </p>
        </Container>
      </section>
      <section id="one-search-or-ongoing" aria-labelledby="one-search-or-ongoing-title" className="scroll-mt-24 border-b border-stone-200 py-10 sm:py-12">
        <Container>
          <h2 id="one-search-or-ongoing-title" className="text-2xl leading-tight text-ink sm:text-3xl">One search or ongoing recruiting support?</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <article className="rounded-lg border border-stone-200 bg-ivory p-5">
              <h3 className="text-lg">One search, defined up front</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-700">If we run one search through offer support, you see who meets the agreed bar, why, and what needs your decision. If you only need a shortlist, choose a sourcing sprint. We show why each candidate is worth interviewing, and your team keeps interviews and offers.</p>
              <Link href="/book?help=search" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4">Talk through one search</Link>
            </article>
            <article className="rounded-lg border border-stone-200 bg-ivory p-5">
              <h3 className="text-lg">Ongoing fractional support</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-700">If your team needs recurring recruiting capacity, we agree on which searches we’ll own. Foundation and Growth start with a 90-day commitment. Embedded terms are scoped separately and depend on availability.</p>
              <Link href="#pricing" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4">Compare engagement models</Link>
            </article>
          </div>
        </Container>
      </section>
      <Reveal>
        <WhyFractional />
      </Reveal>
      <Reveal>
        <Pricing />
      </Reveal>
    </>
  );
}
