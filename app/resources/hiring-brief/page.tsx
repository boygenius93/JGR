import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { HiringBriefPollThanks } from "@/components/HiringBriefPollThanks";
import { HiringBriefSignup } from "@/components/HiringBriefSignup";
import { SectionJumpLink } from "@/components/SectionJumpLink";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { buildPageMetadata } from "@/lib/metadata";
import { Reveal, Stagger } from "@/components/Reveal";
import { BRIEF_PATH, HIRING_BRIEF_ISSUES, ISSUE_1 } from "@/lib/hiring-brief";

export const metadata = buildPageMetadata({
  title: "The Hiring Brief: SaaS Hiring Newsletter",
  description:
    "The Hiring Brief from JGR Talent: one hiring decision and one practical tool every other week, for leaders building teams in SaaS. Starting January 2027.",
  path: BRIEF_PATH,
});

const columns = [
  { label: "The decision", title: "Know what to do next.", detail: "Should you open the role, fix the interview process, or bring in help? We take one decision at a time." },
  { label: "The tradeoff", title: "See what you’re giving up.", detail: "Hear how we’d weigh the options when budget, timing, and the rest of the hiring plan are all in play." },
  { label: "The tool", title: "Bring something to your next meeting.", detail: "Take a worksheet, a checklist, or a set of questions you can use with your team right away." },
];

export default function HiringBriefPage() {
  return (
    <div className="bg-ivory">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "The Hiring Brief", path: BRIEF_PATH },
        ]}
      />
      <Suspense fallback={null}>
        <HiringBriefPollThanks />
      </Suspense>
      <section aria-labelledby="hiring-brief-title" className="overflow-hidden bg-ink text-ivory">
        <Container className="grid items-center gap-9 py-11 sm:gap-12 sm:py-16 lg:grid-cols-[minmax(0,1.14fr)_minmax(0,0.86fr)] lg:gap-14 lg:py-20">
          <div className="min-w-0">
            <p className="hero-in flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.15em] text-accent-soft">
              <span aria-hidden="true" className="h-0.5 w-7 shrink-0 bg-[#a99fff]" />
              An editorial newsletter from JGR Talent
            </p>
            <h1 id="hiring-brief-title" className="hero-rise hero-d1 mt-5 text-5xl leading-none tracking-[-0.072em] text-ivory sm:text-7xl lg:text-[5.25rem] xl:text-[6.25rem]">The Hiring <span className="lg:block">Brief</span></h1>
            <p className="hero-in hero-d2 mt-5 max-w-xl text-lg leading-relaxed text-stone-100 sm:text-xl">
              One hiring decision and one practical tool every other week, for leaders building teams in SaaS.
            </p>
            <div className="hero-in hero-d3 mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link href={ISSUE_1.path} data-track="brief_hero_read_issue_1" className="btn-motion inline-flex min-h-12 items-center justify-center rounded-md bg-ivory px-5 py-3 text-sm font-bold text-ink hover:bg-accent-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft">
                Read Issue 1
              </Link>
              <SectionJumpLink href="#subscribe" trackId="brief_hero_subscribe" className="inline-flex min-h-11 items-center text-sm font-semibold text-ivory underline decoration-white/60 underline-offset-4 hover:decoration-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft">
                Subscribe for future issues <span aria-hidden="true" className="ml-2">↓</span>
              </SectionJumpLink>
              <span className="text-sm text-stone-300">Issue 1 · {ISSUE_1.displayDate}</span>
            </div>
          </div>
          <div className="hero-rise hero-d4 relative isolate min-w-0 overflow-hidden rounded-xl border border-white/20 bg-[#3b2bc2] bg-gradient-to-br from-[#4939df] to-[#271d66] p-5 shadow-raised sm:p-8 lg:p-9">
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -right-24 -z-10 h-80 w-80 rounded-full border-[30px] border-[#7466fc]/40 before:absolute before:inset-4 before:rounded-full before:border before:border-white/20 after:absolute after:-inset-12 after:rounded-full after:border after:border-white/15" />
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/25 pb-3 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-accent-soft">
              <span>Inside the Brief</span><span>Issue {ISSUE_1.issueNumber}</span>
            </div>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#ded8ff] sm:mt-7">The hiring decision</p>
            <p className="mt-2 max-w-sm text-2xl font-bold leading-tight tracking-[-0.045em] text-ivory sm:text-3xl lg:text-4xl">
              {ISSUE_1.title}
            </p>
            <p className="mt-4 max-w-[30ch] text-sm leading-relaxed text-[#f0edff]">{ISSUE_1.subtitle}</p>
            <Link href={ISSUE_1.path} data-track="brief_hero_issue_1_card" className="nudge-arrow mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-white underline decoration-white/60 underline-offset-4 hover:decoration-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              Read Issue 1 <span aria-hidden="true" data-arrow className="ml-1">→</span>
            </Link>
          </div>
        </Container>
      </section>

      <section aria-labelledby="brief-inside-title" className="border-b border-stone-200 bg-ivory">
        <Container className="py-11 sm:py-16">
          <Reveal>
            <p className="eyebrow">The format</p>
            <h2 id="brief-inside-title" className="mt-2 text-3xl leading-tight tracking-tight text-ink sm:text-4xl">What lands in your inbox</h2>
          </Reveal>
          <Stagger as="dl" className="mt-7 grid gap-4 sm:grid-cols-3 sm:gap-5">
            {columns.map((card, index) => (
              <div key={card.label} className="card-tint min-w-0 rounded-lg border border-stone-200 bg-ivory p-5 sm:p-6">
                <dt className="text-xs font-bold uppercase tracking-[0.13em] text-accent"><span aria-hidden="true">0{index + 1} / </span>{card.label}</dt>
                <dd className="mt-2">
                  <p className="text-lg font-bold leading-snug tracking-tight text-ink">{card.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-stone-700">{card.detail}</p>
                </dd>
              </div>
            ))}
          </Stagger>
        </Container>
      </section>

      <section aria-labelledby="brief-issues-title" className="border-b border-stone-200 bg-ivory">
        <Container className="py-11 sm:py-16">
          <Reveal>
            <p className="eyebrow">Issues</p>
            <h2 id="brief-issues-title" className="mt-2 text-3xl leading-tight tracking-tight text-ink sm:text-4xl">Read the latest issue</h2>
          </Reveal>
          <Stagger as="ul" className="mt-7 space-y-4">
            {HIRING_BRIEF_ISSUES.map((issue) => (
              <li key={issue.slug}>
                <Link
                  href={issue.path}
                  data-track={`brief_issue_${issue.issueNumber}`}
                  className="card-link block rounded-lg border border-stone-200 bg-ivory p-5 sm:p-6"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.13em] text-accent">
                    Issue {issue.issueNumber} · {issue.displayDate}
                  </p>
                  <p className="mt-2 text-xl font-bold leading-snug tracking-tight text-ink sm:text-2xl">{issue.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-stone-700">{issue.subtitle}</p>
                  <p className="nudge-arrow mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-accent">
                    Read Issue {issue.issueNumber} <span aria-hidden="true" data-arrow className="ml-1">→</span>
                  </p>
                </Link>
              </li>
            ))}
          </Stagger>
        </Container>
      </section>

      <Reveal>
      <Container className="py-10 sm:py-14">
        <HiringBriefSignup />
        <aside aria-labelledby="brief-editors-title" className="mt-8 flex flex-col gap-4 border-t border-stone-200 pt-6 sm:flex-row sm:items-center">
          <div className="flex shrink-0 -space-x-2" aria-hidden="true">
            <Image src="/images/derek.jpg" alt="" width={48} height={48} className="h-12 w-12 rounded-full border-2 border-ivory object-cover" />
            <Image src="/images/simone-king.jpg" alt="" width={48} height={48} className="h-12 w-12 rounded-full border-2 border-ivory object-cover" />
          </div>
          <div>
            <h2 id="brief-editors-title" className="font-bold text-ink">Written by Derek Johnson &amp; Simone King</h2>
            <p className="mt-1 text-sm leading-relaxed text-stone-700">From the co-founders of JGR Talent (Just Genius Recruiting), drawing on what we’ve learned building hiring teams from the inside.</p>
          </div>
        </aside>
      </Container>
      </Reveal>
    </div>
  );
}
