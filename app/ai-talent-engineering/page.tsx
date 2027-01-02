import type { ReactNode } from "react";
import Link from "next/link";
import { AiTalentShowcase } from "@/components/AiTalentShowcase";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { CANONICAL_ORIGIN } from "@/lib/breadcrumbs";
import { buildPageMetadata } from "@/lib/metadata";

const PAGE_PATH = "/ai-talent-engineering";
const TITLE = "AI Talent Engineering | JGR Talent";
const DESCRIPTION =
  "JGR Talent builds practical AI hiring workflows inside your ATS and Google Workspace so lean startup teams stop losing hours to hiring admin.";
const PAGE_URL = `${CANONICAL_ORIGIN}${PAGE_PATH}`;
const BOOK_HREF = "/book?help=operations";
const BRIEF_HREF = "/resources/jgr-assets/Acme-Robotics-Sample-Search-Brief.pdf";
const ORG_ID = "https://www.jgrtalent.com/#organization";

export const metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PAGE_PATH,
  exactTitle: true,
});

const FAQS = [
  {
    question: "What do you need from us for the AI Hiring Audit?",
    answer:
      "Read-only access to your ATS and recruiting calendars, two or three recent job descriptions and scorecards, and two 30-minute conversations with the people closest to hiring.",
  },
  {
    question: "Will AI ever send an email to a candidate, hiring manager, or founder automatically?",
    answer:
      "No. By default, every candidate update and pipeline recap lands as a draft in your inbox. A human reviews and clicks send every time.",
  },
  {
    question: "Do we need to replace our ATS?",
    answer:
      "No. Zapier connects the ATS you already run (whether Happlicant, Greenhouse, Lever, Ashby, or similar) to Google Workspace, Slack, and Calendly.",
  },
  {
    question: "How is this different from the Recruiting Audit?",
    answer:
      "The Recruiting Audit diagnoses what is slowing down your hiring process. The AI Hiring Audit covers that same ground and adds a ranked Automation Opportunity Map showing which workflows to build first.",
  },
  {
    question: "What happens after you hand the workflows over?",
    answer:
      "Everything runs in your own accounts, with written SOPs and a live training session for your team. You only need Automation Care if you want JGR Talent to handle ongoing maintenance and monthly adjustments.",
  },
] as const;

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      isPartOf: { "@id": "https://www.jgrtalent.com/#website" },
      about: { "@id": `${PAGE_URL}#service` },
      publisher: { "@id": ORG_ID },
      inLanguage: "en-US",
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "AI Talent Engineering",
      serviceType: "AI hiring workflow design",
      description: DESCRIPTION,
      url: PAGE_URL,
      provider: { "@id": ORG_ID },
      areaServed: { "@type": "Country", name: "United States" },
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: FAQS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
    {
      "@type": "VideoObject",
      "@id": `${PAGE_URL}#video`,
      name: "AI Talent Engineering walkthrough",
      description:
        "A walkthrough of the workflows JGR Talent runs on our own searches. Shown with fictitious Acme Robotics sample data.",
      thumbnailUrl: `${CANONICAL_ORIGIN}/media/ai-talent-engineering/ai-talent-engineering-poster-v3.png`,
      contentUrl: `${CANONICAL_ORIGIN}/media/ai-talent-engineering/ai-talent-engineering-showcase-v3.mp4`,
      duration: "PT1M10S",
      uploadDate: "2026-12-31T20:10:00-05:00",
    },
  ],
};

const downloadBtn =
  "btn-motion inline-flex min-h-12 min-w-11 items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-stone-200 bg-white px-6 py-3 text-[15px] font-bold text-ink hover:border-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
const downloadBtnLight =
  "btn-motion inline-flex min-h-12 min-w-11 items-center justify-center gap-2 rounded-[10px] border-[1.5px] border-white bg-white px-6 py-3 text-[15px] font-bold text-ink hover:border-accent-soft hover:bg-accent-soft hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory";
const bookBtn =
  "min-h-12 rounded-[10px] px-6 py-3 text-[15px] font-bold";

function Eyebrow({
  children,
  tone = "accent",
}: {
  children: ReactNode;
  tone?: "accent" | "light";
}) {
  const color = tone === "light" ? "text-[#A8A0FF]" : "text-accent";
  const dot = tone === "light" ? "bg-[#A8A0FF]" : "bg-accent";
  return (
    <p className={`mb-3.5 inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.08em] ${color}`}>
      <span className={`h-[7px] w-[7px] rounded-full ${dot}`} aria-hidden="true" />
      {children}
    </p>
  );
}

export default function AiTalentEngineeringPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PAGE_JSON_LD) }} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "AI Talent Engineering", path: PAGE_PATH },
        ]}
      />

      <section className="border-b border-stone-200 py-14 md:py-[72px] lg:pb-[88px] lg:pt-[72px]">
        <Container>
          <div className="mb-11 grid gap-6 min-[960px]:grid-cols-[1.08fr_0.92fr] min-[960px]:items-start min-[960px]:gap-12">
            <div>
              <Eyebrow>AI Talent Engineering</Eyebrow>
              <h1 className="text-[clamp(36px,5vw,56px)] font-extrabold leading-[1.06] tracking-[-0.03em] text-ink">
                Stop losing your week to hiring admin.
              </h1>
            </div>
            <div>
              <p className="mb-6 text-[17px] leading-[1.62] text-ink-soft">
                JGR Talent built three AI workflows to run our own searches: kickoff briefs, candidate check-ins, and Friday pipeline recaps. Now we build them inside your ATS and Google Workspace. You own every workflow, and your team approves every message.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Button href={BOOK_HREF} size="lg" className={bookBtn} trackId="ai_talent_hero_book">
                  Book an AI Hiring Audit
                </Button>
                <a href={BRIEF_HREF} download className={downloadBtn} data-track="ai_talent_hero_brief">
                  Download sample Search Brief
                </a>
              </div>
              <p className="mt-[18px] flex items-center gap-[9px] text-sm font-medium text-stone-600 max-sm:items-start">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true" className="shrink-0 text-accent max-sm:mt-0.5">
                  <path d="M10 2.5 16 5v4.5c0 3.7-2.5 6.2-6 8-3.5-1.8-6-4.3-6-8V5l6-2.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                  <path d="m7.2 10 1.9 1.9 3.8-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>We automate the busywork, not the hiring decisions. Humans review every draft.</span>
              </p>
            </div>
          </div>

          <AiTalentShowcase />
        </Container>
      </section>

      <section className="border-b border-stone-200 bg-white py-[72px] lg:py-[92px]">
        <Container>
          <div className="mb-11 max-w-[720px]">
            <Eyebrow>Why hiring drags</Eyebrow>
            <h2 className="mb-3 text-[clamp(28px,3.6vw,40px)] font-extrabold leading-[1.12] tracking-[-0.025em]">
              Good searches stall in the gaps between interviews.
            </h2>
            <p className="text-[16.5px] leading-[1.6] text-stone-600">
              At Seed through Series C, founders and heads of people wear five hats. The hiring work that gets dropped first is the repeatable admin that keeps a search moving.
            </p>
          </div>
          <div className="grid gap-5 min-[820px]:grid-cols-3 min-[820px]:gap-6">
            <article className="rounded-2xl border border-stone-200 bg-ivory px-[26px] py-7">
              <div className="mb-4 inline-flex h-[34px] w-[34px] items-center justify-center rounded-[9px] bg-accent-soft text-[13px] font-extrabold text-accent">
                01
              </div>
              <h3 className="mb-2.5 text-[19px] font-bold leading-[1.3] tracking-[-0.015em]">Every kickoff starts from a blank page</h3>
              <p className="text-[15px] leading-[1.58] text-ink-soft">
                Hiring managers repeat the same role context across calls, or skip written briefs and scorecards altogether, leaving interviewers grading on gut feel.
              </p>
            </article>
            <article className="rounded-2xl border border-stone-200 bg-ivory px-[26px] py-7">
              <div className="mb-4 inline-flex h-[34px] w-[34px] items-center justify-center rounded-[9px] bg-accent-soft text-[13px] font-extrabold text-accent">
                02
              </div>
              <h3 className="mb-2.5 text-[19px] font-bold leading-[1.3] tracking-[-0.015em]">Strong candidates sit waiting on updates</h3>
              <p className="text-[15px] leading-[1.58] text-ink-soft">
                When a busy week hits, stage moves go uncommunicated and candidates sit untouched for days. By the time someone follows up, they have taken another offer.
              </p>
            </article>
            <article className="rounded-2xl border border-stone-200 bg-ivory px-[26px] py-7">
              <div className="mb-4 inline-flex h-[34px] w-[34px] items-center justify-center rounded-[9px] bg-accent-soft text-[13px] font-extrabold text-accent">
                03
              </div>
              <h3 className="mb-2.5 text-[19px] font-bold leading-[1.3] tracking-[-0.015em]">Weekly recaps eat up Friday afternoons</h3>
              <p className="text-[15px] leading-[1.58] text-ink-soft">
                Pulling stage counts, new volume, and timeline progress out of your ATS by hand takes focus away from closing the people you actually want to hire.
              </p>
            </article>
          </div>
        </Container>
      </section>

      <section id="workflows" className="border-b border-stone-200 py-[72px] lg:py-[92px]">
        <Container>
          <div className="mb-11 max-w-[720px]">
            <Eyebrow>Proven internally</Eyebrow>
            <h2 className="mb-3 text-[clamp(28px,3.6vw,40px)] font-extrabold leading-[1.12] tracking-[-0.025em]">
              Three workflows JGR Talent runs every week.
            </h2>
            <p className="text-[16.5px] leading-[1.6] text-stone-600">
              We built these systems to run our own recruiting searches using Zapier, Claude, Happlicant ATS, and Google Workspace. Every example below uses fictitious Acme Robotics sample data.
            </p>
          </div>

          <div className="flex flex-col gap-14">
            <article className="grid items-center gap-7 min-[960px]:grid-cols-[0.86fr_1.14fr] min-[960px]:gap-12">
              <div>
                <span className="mb-3 inline-block rounded-full bg-accent-soft px-[11px] py-[5px] text-xs font-extrabold uppercase tracking-[0.07em] text-accent">
                  Workflow 01
                </span>
                <h3 className="mb-3.5 text-[clamp(24px,2.6vw,30px)] font-extrabold leading-[1.18] tracking-[-0.02em]">
                  Kickoff to Search Brief
                </h3>
                <p className="mb-[18px] text-[15.5px] leading-[1.62] text-ink-soft">
                  A hiring manager fills out one role intake form. Zapier passes the answers to Claude, which drafts a full Search Brief and a tailored Interview Scorecard in Google Docs, then opens the role inside your ATS pipeline automatically.
                </p>
                <ul className="flex flex-col gap-2.5">
                  <li className="flex items-start gap-2.5 text-[14.5px] leading-normal text-ink-soft">
                    <span className="mt-[7px] h-[7px] w-[7px] shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    Produces a complete Search Brief with 30/60/90-day outcomes, must-haves, and open kickoff questions.
                  </li>
                  <li className="flex items-start gap-2.5 text-[14.5px] leading-normal text-ink-soft">
                    <span className="mt-[7px] h-[7px] w-[7px] shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    Generates a matching Interview Scorecard with competencies and behavioral questions for the panel.
                  </li>
                  <li className="flex items-start gap-2.5 text-[14.5px] leading-normal text-ink-soft">
                    <span className="mt-[7px] h-[7px] w-[7px] shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    Creates the role in your ATS so your team walks into kickoff ready to refine, not start from zero.
                  </li>
                </ul>
              </div>
              <div className="overflow-hidden rounded-[18px] border border-stone-200 bg-white shadow-[0_16px_40px_rgba(21,22,26,0.06)]">
                <div className="flex items-center justify-between gap-2.5 border-b border-stone-200 bg-[#F4F1EA] px-4 py-[11px] text-[12.5px] font-bold text-ink-soft">
                  <span>Intake Form → Google Docs + ATS</span>
                  <span className="whitespace-nowrap rounded-full bg-accent-soft px-[9px] py-[3px] text-[11px] font-extrabold tracking-[0.03em] text-accent">
                    ACME ROBOTICS SAMPLE
                  </span>
                </div>
                <div className="p-[18px]">
                  <div className="grid gap-3 min-[540px]:grid-cols-[0.92fr_1.08fr]">
                    <div className="rounded-xl border border-[#E6E3DA] bg-ivory px-3.5 py-[13px]">
                      <h4 className="mb-2 text-[11.5px] font-extrabold uppercase tracking-[0.05em] text-accent">1. Role Intake Submitted</h4>
                      <div className="mb-1.5 rounded-[7px] border border-stone-200 bg-white px-[9px] py-1.5 text-[12.5px] font-semibold text-ink">
                        <span className="block text-[10px] font-bold uppercase text-stone-600">Company</span>
                        Acme Robotics
                      </div>
                      <div className="mb-1.5 rounded-[7px] border border-stone-200 bg-white px-[9px] py-1.5 text-[12.5px] font-semibold text-ink">
                        <span className="block text-[10px] font-bold uppercase text-stone-600">Role</span>
                        Senior Product Marketing Manager
                      </div>
                      <div className="mb-1.5 rounded-[7px] border border-stone-200 bg-white px-[9px] py-1.5 text-[12.5px] font-semibold text-ink">
                        <span className="block text-[10px] font-bold uppercase text-stone-600">Reports To</span>
                        Maya Chen, VP of Marketing
                      </div>
                      <div className="rounded-[7px] border border-stone-200 bg-white px-[9px] py-1.5 text-[12.5px] font-semibold text-ink">
                        <span className="block text-[10px] font-bold uppercase text-stone-600">Location</span>
                        Remote US | Feb 16, 2027
                      </div>
                    </div>
                    <div className="rounded-xl border border-[#E6E3DA] bg-ivory px-3.5 py-[13px]">
                      <h4 className="mb-2 text-[11.5px] font-extrabold uppercase tracking-[0.05em] text-accent">2. Drafted Automatically</h4>
                      <div className="mb-2 rounded-[9px] border border-stone-200 bg-white px-[11px] py-[9px]">
                        <strong className="mb-0.5 block text-[13px] text-ink">Google Docs: Search Brief</strong>
                        <span className="block text-xs leading-[1.4] text-stone-600">Role snapshot, 30/60/90 outcomes, comp band, sourcing targets, and 5 kickoff questions.</span>
                      </div>
                      <div className="mb-2 rounded-[9px] border border-stone-200 bg-white px-[11px] py-[9px]">
                        <strong className="mb-0.5 block text-[13px] text-ink">Google Docs: Interview Scorecard</strong>
                        <span className="block text-xs leading-[1.4] text-stone-600">Core competencies, what good looks like, and panel questions mapped to the role.</span>
                      </div>
                      <div className="rounded-[9px] border border-stone-200 bg-white px-[11px] py-[9px]">
                        <strong className="mb-0.5 block text-[13px] text-ink">Happlicant ATS Pipeline</strong>
                        <span className="block text-xs leading-[1.4] text-stone-600">Role opened automatically under Acme Robotics.</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-[10px] bg-ink px-3.5 py-2.5 text-[12.5px] font-semibold text-ivory">
                    <span>Saved to Google Drive &amp; ATS ready</span>
                    <span className="rounded-full border border-[#9d93ff]/45 bg-[#9d93ff]/20 px-[9px] py-[3px] text-[11px] font-bold text-[#E2DEFF]">
                      Human review before kickoff
                    </span>
                  </div>
                </div>
              </div>
            </article>

            <article className="grid items-center gap-7 min-[960px]:grid-cols-[0.86fr_1.14fr] min-[960px]:gap-12">
              <div className="min-[960px]:order-2">
                <span className="mb-3 inline-block rounded-full bg-accent-soft px-[11px] py-[5px] text-xs font-extrabold uppercase tracking-[0.07em] text-accent">
                  Workflow 02
                </span>
                <h3 className="mb-3.5 text-[clamp(24px,2.6vw,30px)] font-extrabold leading-[1.18] tracking-[-0.02em]">
                  No Candidate Left Hanging
                </h3>
                <p className="mb-[18px] text-[15.5px] leading-[1.62] text-ink-soft">
                  Twice every weekday (8 AM and 5 PM ET), the workflow scans every open role in your ATS. It catches candidates whose stage changed and anyone sitting idle for 48 hours or more, then drafts a short, warm personal update using the actual stage name from your pipeline.
                </p>
                <ul className="flex flex-col gap-2.5">
                  <li className="flex items-start gap-2.5 text-[14.5px] leading-normal text-ink-soft">
                    <span className="mt-[7px] h-[7px] w-[7px] shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    Uses each job&apos;s real ATS stage name, such as &quot;Hiring Manager Interview&quot; or &quot;Onsite Interview.&quot;
                  </li>
                  <li className="flex items-start gap-2.5 text-[14.5px] leading-normal text-ink-soft">
                    <span className="mt-[7px] h-[7px] w-[7px] shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    Flags anyone untouched for 48+ hours before momentum drops off.
                  </li>
                  <li className="flex items-start gap-2.5 text-[14.5px] leading-normal text-ink-soft">
                    <span className="mt-[7px] h-[7px] w-[7px] shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    Sends one recruiter digest and holds every email as a Gmail draft until a human approves and sends.
                  </li>
                </ul>
              </div>
              <div className="overflow-hidden rounded-[18px] border border-stone-200 bg-white shadow-[0_16px_40px_rgba(21,22,26,0.06)] min-[960px]:order-1">
                <div className="flex items-center justify-between gap-2.5 border-b border-stone-200 bg-[#F4F1EA] px-4 py-[11px] text-[12.5px] font-bold text-ink-soft">
                  <span>Twice-Daily ATS Check (8 AM &amp; 5 PM ET)</span>
                  <span className="whitespace-nowrap rounded-full bg-[#E6F6EC] px-[9px] py-[3px] text-[11px] font-extrabold tracking-[0.03em] text-[#166534]">
                    DRAFT ONLY
                  </span>
                </div>
                <div className="p-[18px]">
                  <div className="mb-3 grid gap-2 min-[540px]:grid-cols-2">
                    <div className="flex items-center justify-between gap-2 rounded-[10px] border border-accent bg-[#F7F6FE] px-3 py-2.5">
                      <div>
                        <strong className="block text-[13px] text-ink">Sam Rivera</strong>
                        <small className="text-[11.5px] text-stone-600">Hiring Manager Interview</small>
                      </div>
                      <span className="whitespace-nowrap rounded-full bg-accent-soft px-[9px] py-[3px] text-[11px] font-extrabold tracking-[0.03em] text-accent">
                        Stage moved
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 rounded-[10px] border border-[#D97706] bg-[#FFFBEB] px-3 py-2.5">
                      <div>
                        <strong className="block text-[13px] text-ink">Jordan Patel</strong>
                        <small className="text-[11.5px] text-stone-600">Recruiter Screen</small>
                      </div>
                      <span className="whitespace-nowrap rounded-full bg-[#FEF3C7] px-[9px] py-[3px] text-[11px] font-extrabold tracking-[0.03em] text-[#92400E]">
                        Idle 51h
                      </span>
                    </div>
                  </div>
                  <div className="overflow-hidden rounded-xl border border-stone-200 bg-ivory">
                    <div className="border-b border-[#EAE7DF] bg-white px-3.5 py-2.5 text-[12.5px] leading-normal text-stone-600">
                      <div>
                        <strong className="mr-1 text-ink">To:</strong>sam.rivera@example.com
                      </div>
                      <div>
                        <strong className="mr-1 text-ink">Subject:</strong>Next step: Hiring Manager Interview
                      </div>
                    </div>
                    <div className="px-3.5 py-[13px] text-[13.5px] leading-[1.55] text-ink">
                      <p className="mb-2.5">
                        Hi Sam, good news. You&apos;re moving on to the Hiring Manager Interview for the Senior Product Marketing Manager role. I&apos;ll reach out shortly to set up times.
                      </p>
                      <p className="text-[12.5px] text-stone-600">
                        <strong className="text-ink">Alex Kim</strong>
                        <br />
                        Talent Lead, Acme Robotics
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-[10px] bg-ink px-3.5 py-2.5 text-[12.5px] font-semibold text-ivory">
                    <span>Digest sent: 2 drafts ready in Gmail</span>
                    <span className="rounded-full border border-[#9d93ff]/45 bg-[#9d93ff]/20 px-[9px] py-[3px] text-[11px] font-bold text-[#E2DEFF]">
                      Human approves &amp; sends
                    </span>
                  </div>
                </div>
              </div>
            </article>

            <article className="grid items-center gap-7 min-[960px]:grid-cols-[0.86fr_1.14fr] min-[960px]:gap-12">
              <div>
                <span className="mb-3 inline-block rounded-full bg-accent-soft px-[11px] py-[5px] text-xs font-extrabold uppercase tracking-[0.07em] text-accent">
                  Workflow 03
                </span>
                <h3 className="mb-3.5 text-[clamp(24px,2.6vw,30px)] font-extrabold leading-[1.18] tracking-[-0.02em]">
                  Friday Pipeline Recap
                </h3>
                <p className="mb-[18px] text-[15.5px] leading-[1.62] text-ink-soft">
                  Every Friday at 2 PM ET, the workflow pulls active pipeline counts and weekly candidate volume for each open role&apos;s hiring manager. It saves a clean recap draft in Gmail that your recruiter or talent lead can send to the hiring manager and founders.
                </p>
                <ul className="flex flex-col gap-2.5">
                  <li className="flex items-start gap-2.5 text-[14.5px] leading-normal text-ink-soft">
                    <span className="mt-[7px] h-[7px] w-[7px] shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    Shows only active stages with real stage names straight from your ATS.
                  </li>
                  <li className="flex items-start gap-2.5 text-[14.5px] leading-normal text-ink-soft">
                    <span className="mt-[7px] h-[7px] w-[7px] shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    Shows how many new candidates joined each open role that week.
                  </li>
                  <li className="flex items-start gap-2.5 text-[14.5px] leading-normal text-ink-soft">
                    <span className="mt-[7px] h-[7px] w-[7px] shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    Lands in your drafts every Friday so you can add nuance and send in minutes.
                  </li>
                </ul>
              </div>
              <div className="overflow-hidden rounded-[18px] border border-stone-200 bg-white shadow-[0_16px_40px_rgba(21,22,26,0.06)]">
                <div className="flex items-center justify-between gap-2.5 border-b border-stone-200 bg-[#F4F1EA] px-4 py-[11px] text-[12.5px] font-bold text-ink-soft">
                  <span>Friday Pipeline Recap (2 PM ET)</span>
                  <span className="whitespace-nowrap rounded-full bg-[#E6F6EC] px-[9px] py-[3px] text-[11px] font-extrabold tracking-[0.03em] text-[#166534]">
                    DRAFT ONLY
                  </span>
                </div>
                <div className="p-[18px]">
                  <div className="mb-3 grid grid-cols-3 gap-2">
                    <div className="rounded-[10px] border border-stone-200 bg-ivory px-2 py-2.5 text-center">
                      <strong className="block text-[22px] font-extrabold leading-[1.1] text-ink">4</strong>
                      <span className="text-[11px] font-semibold text-stone-600">Qualified</span>
                    </div>
                    <div className="rounded-[10px] border border-stone-200 bg-ivory px-2 py-2.5 text-center">
                      <strong className="block text-[22px] font-extrabold leading-[1.1] text-ink">2</strong>
                      <span className="text-[11px] font-semibold text-stone-600">Hiring Manager</span>
                    </div>
                    <div className="rounded-[10px] border border-stone-200 bg-ivory px-2 py-2.5 text-center">
                      <strong className="block text-[22px] font-extrabold leading-[1.1] text-ink">1</strong>
                      <span className="text-[11px] font-semibold text-stone-600">Onsite Interview</span>
                    </div>
                  </div>
                  <div className="overflow-hidden rounded-xl border border-stone-200 bg-ivory">
                    <div className="border-b border-[#EAE7DF] bg-white px-3.5 py-2.5 text-[12.5px] leading-normal text-stone-600">
                      <div>
                        <strong className="mr-1 text-ink">To:</strong>maya@acmerobotics.example
                      </div>
                      <div>
                        <strong className="mr-1 text-ink">Subject:</strong>Weekly pipeline recap: Senior Product Marketing Manager
                      </div>
                    </div>
                    <div className="px-3.5 py-[13px] text-[13.5px] leading-[1.55] text-ink">
                      <p className="mb-2.5">
                        Hi Maya,
                        <br />
                        Here&apos;s a quick update on your search this week.
                      </p>
                      <div className="my-2.5 rounded-lg border border-stone-200 border-l-[3.5px] border-l-accent bg-white px-3 py-2.5 text-[12.5px] leading-[1.55]">
                        <strong>Senior Product Marketing Manager</strong>
                        <br />
                        Pipeline: Qualified: 4, Hiring Manager Interview: 2, Onsite Interview: 1
                        <br />
                        New candidates this week: 3
                      </div>
                      <p>Happy to jump on a quick call if you want to talk through any of this.</p>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-[10px] bg-ink px-3.5 py-2.5 text-[12.5px] font-semibold text-ivory">
                    <span>Saved as draft in Gmail</span>
                    <span className="rounded-full border border-[#9d93ff]/45 bg-[#9d93ff]/20 px-[9px] py-[3px] text-[11px] font-bold text-[#E2DEFF]">
                      Nothing sends without you
                    </span>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </Container>
      </section>

      <section id="sample-brief" className="border-b border-stone-200 bg-white py-[72px] lg:py-[92px]">
        <Container>
          <div className="grid items-center gap-7 rounded-[22px] bg-ink px-[26px] py-8 text-ivory min-[860px]:grid-cols-[1.1fr_0.9fr] min-[860px]:gap-11 min-[860px]:px-12 min-[860px]:py-11">
            <div>
              <Eyebrow tone="light">Sample Deliverable</Eyebrow>
              <h2 className="mb-3 text-[clamp(26px,3vw,34px)] font-extrabold leading-[1.15] tracking-[-0.025em] text-white">
                See an actual Search Brief output.
              </h2>
              <p className="mb-[22px] text-[15.5px] leading-[1.6] text-[#C7C5BE]">
                Download the full 4-page sample Search Brief for Acme Robotics (Senior Product Marketing Manager). It follows the exact structure Workflow 1 drafts in Google Docs from a single hiring manager intake form.
              </p>
              <a href={BRIEF_HREF} download className={downloadBtnLight} data-track="ai_talent_sample_brief">
                Download sample Search Brief (PDF)
              </a>
            </div>
            <div className="rounded-[14px] bg-white px-[22px] py-5 text-ink shadow-[0_18px_40px_rgba(0,0,0,0.28)]" role="group" aria-label="Sample Search Brief contents preview">
              <div className="mb-3 flex items-center justify-between border-b-2 border-ink pb-2.5">
                <strong className="text-sm font-extrabold">Acme Robotics | Search Brief</strong>
                <span className="whitespace-nowrap rounded-full bg-accent-soft px-[9px] py-[3px] text-[11px] font-extrabold tracking-[0.03em] text-accent">
                  4-PAGE PDF
                </span>
              </div>
              <div className="flex justify-between gap-3 border-b border-[#EAE7DF] py-[7px] text-[12.5px]">
                <span className="font-semibold text-stone-600">Role</span>
                <strong className="text-right text-ink">Senior Product Marketing Manager</strong>
              </div>
              <div className="flex justify-between gap-3 border-b border-[#EAE7DF] py-[7px] text-[12.5px]">
                <span className="font-semibold text-stone-600">Included</span>
                <strong className="text-right text-ink">Role Snapshot &amp; Search Summary</strong>
              </div>
              <div className="flex justify-between gap-3 border-b border-[#EAE7DF] py-[7px] text-[12.5px]">
                <span className="font-semibold text-stone-600">Outcomes</span>
                <strong className="text-right text-ink">30 / 60 / 90-Day Milestones</strong>
              </div>
              <div className="flex justify-between gap-3 border-b border-[#EAE7DF] py-[7px] text-[12.5px]">
                <span className="font-semibold text-stone-600">Profile</span>
                <strong className="text-right text-ink">Must-Haves, Nice-to-Haves, Deal Breakers</strong>
              </div>
              <div className="flex justify-between gap-3 border-b border-[#EAE7DF] py-[7px] text-[12.5px]">
                <span className="font-semibold text-stone-600">Alignment</span>
                <strong className="text-right text-ink">Comp Band, Interview Plan &amp; Sourcing</strong>
              </div>
              <div className="flex justify-between gap-3 py-[7px] text-[12.5px]">
                <span className="font-semibold text-stone-600">Kickoff Prep</span>
                <strong className="text-right text-ink">5 Open Questions for the Hiring Manager</strong>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section id="audit" className="border-b border-stone-200 py-[72px] lg:py-[92px]">
        <Container>
          <div className="mb-11 max-w-[720px]">
            <Eyebrow>How an engagement works</Eyebrow>
            <h2 className="mb-3 text-[clamp(28px,3.6vw,40px)] font-extrabold leading-[1.12] tracking-[-0.025em]">
              Start with an Audit, or move straight to a Build.
            </h2>
            <p className="text-[16.5px] leading-[1.6] text-stone-600">
              Every engagement is scoped around your current stack and hiring volume. No long-term lock-in, and you own everything we build.
            </p>
          </div>

          <div className="grid gap-5 min-[900px]:grid-cols-3 min-[900px]:gap-6">
            <article className="flex flex-col rounded-[18px] border border-ink bg-ink px-[26px] py-7 text-ivory">
              <div className="mb-3.5 flex items-center justify-between">
                <span className="text-[12.5px] font-extrabold uppercase tracking-[0.08em] text-[#A8A0FF]">01 &nbsp; Audit</span>
                <span className="rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold text-white">Start here</span>
              </div>
              <h3 className="mb-2 text-2xl font-extrabold tracking-[-0.02em] text-white">AI Hiring Audit</h3>
              <p className="mb-4 border-b border-white/15 pb-4 text-sm font-semibold text-[#C7C5BE]">
                Fixed scope, 1 to 2 weeks, no commitment beyond the audit.
              </p>
              <p className="mb-[18px] text-[15px] leading-[1.55] text-[#E8E6DF]">
                Get a clear map of where hiring slows down and which workflows are worth automating first.
              </p>
              <ul className="mb-6 flex flex-1 flex-col gap-2.5">
                {[
                  "Review of your process, funnel, interviews, and ATS setup",
                  "Automation Opportunity Map ranking 4 to 6 workflows",
                  "30/60/90-day roadmap with effort estimates",
                  "45-minute walkthrough with recording and full documentation",
                ].map((item) => (
                  <li key={item} className="flex gap-[9px] text-sm leading-[1.48] text-[#D8D6CF]">
                    <span className="font-extrabold text-[#A8A0FF]" aria-hidden="true">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href={BOOK_HREF}
                className="inline-flex min-h-11 items-center text-sm font-semibold text-ivory underline underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory"
                data-track="ai_talent_audit_book"
              >
                Book an AI Hiring Audit
              </Link>
            </article>

            <article className="flex flex-col rounded-[18px] border border-stone-200 bg-white px-[26px] py-7">
              <div className="mb-3.5 flex items-center justify-between">
                <span className="text-[12.5px] font-extrabold uppercase tracking-[0.08em] text-accent">02 &nbsp; Build</span>
              </div>
              <h3 className="mb-2 text-2xl font-extrabold tracking-[-0.02em]">Automation Build</h3>
              <p className="mb-4 border-b border-stone-200 pb-4 text-sm font-semibold text-stone-600">
                2 or 3 workflows built and handed over in 2 to 4 weeks.
              </p>
              <p className="mb-[18px] text-[15px] leading-[1.55] text-ink-soft">
                We build, test, and document your chosen workflows directly inside your own Zapier account.
              </p>
              <ul className="mb-6 flex flex-1 flex-col gap-2.5">
                {[
                  "Full ownership of workflows, prompts, templates, and docs",
                  "Written SOPs and practical troubleshooting guides",
                  "60-minute live training and handoff with your team",
                  "14 days of post-launch adjustments and fixes",
                ].map((item) => (
                  <li key={item} className="flex gap-[9px] text-sm leading-[1.48] text-ink-soft">
                    <span className="font-extrabold text-accent" aria-hidden="true">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </article>

            <article className="flex flex-col rounded-[18px] border border-stone-200 bg-white px-[26px] py-7">
              <div className="mb-3.5 flex items-center justify-between">
                <span className="text-[12.5px] font-extrabold uppercase tracking-[0.08em] text-accent">03 &nbsp; Care</span>
              </div>
              <h3 className="mb-2 text-2xl font-extrabold tracking-[-0.02em]">Automation Care</h3>
              <p className="mb-4 border-b border-stone-200 pb-4 text-sm font-semibold text-stone-600">
                Optional ongoing support after your workflows go live.
              </p>
              <p className="mb-[18px] text-[15px] leading-[1.55] text-ink-soft">
                Keep your workflows reliable as your ATS stages, team structure, and hiring plans evolve.
              </p>
              <ul className="mb-6 flex flex-1 flex-col gap-2.5">
                {[
                  "Monitoring and fixes when an integration breaks",
                  "Updates when your ATS or connected tools change",
                  "One small workflow addition or two adjustments each month",
                  "Monthly pipeline health summary",
                ].map((item) => (
                  <li key={item} className="flex gap-[9px] text-sm leading-[1.48] text-ink-soft">
                    <span className="font-extrabold text-accent" aria-hidden="true">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[#D3CEFA] bg-accent-soft px-6 py-5">
            <p className="text-[15px] leading-normal text-ink-soft">
              <strong className="text-ink">Your audit fee carries over.</strong> Move ahead within 30 days and the audit fee credits in full toward an Automation Build, or partly toward a JGR Talent recruiting retainer.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-b border-stone-200 bg-white py-[72px] lg:py-[92px]">
        <Container>
          <div className="grid gap-6 min-[860px]:grid-cols-2 min-[860px]:gap-8">
            <div className="rounded-[18px] border border-stone-200 bg-ivory px-7 py-[30px]">
              <Eyebrow>Operating Principle</Eyebrow>
              <h3 className="mb-3 text-[22px] font-extrabold tracking-[-0.02em]">Humans stay in the loop.</h3>
              <p className="mb-[18px] text-[15px] leading-[1.62] text-ink-soft">
                Recruiting is personal. Candidates can tell immediately when an automated bot is emailing them. Every workflow JGR Talent builds stops at a draft or review step: AI prepares the brief, scorecard, candidate note, or Friday summary, and your team decides what goes out.
              </p>
              <p className="text-[15px] leading-[1.62] text-ink-soft">
                You get the consistency of a system without losing your team&apos;s voice or judgment.
              </p>
            </div>
            <div className="rounded-[18px] border border-stone-200 bg-ivory px-7 py-[30px]">
              <Eyebrow>Your Stack</Eyebrow>
              <h3 className="mb-3 text-[22px] font-extrabold tracking-[-0.02em]">Built inside the tools you already use.</h3>
              <p className="mb-[18px] text-[15px] leading-[1.62] text-ink-soft">
                You do not need to rip out your ATS or buy another SaaS subscription. We connect your existing tools inside your own accounts, so your team keeps full control and ownership after handoff.
              </p>
              <div className="flex flex-wrap gap-2.5">
                {["Zapier", "Claude", "Happlicant", "Greenhouse", "Lever", "Ashby", "Google Workspace", "Slack", "Calendly"].map((tool) => (
                  <span key={tool} className="rounded-[10px] border border-stone-200 bg-white px-3.5 py-[9px] text-[13.5px] font-bold text-ink">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section id="faq" className="border-b border-stone-200 py-[72px] lg:py-[92px]">
        <Container className="grid gap-8 min-[860px]:grid-cols-[0.7fr_1.3fr] min-[860px]:gap-12">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="text-[clamp(26px,3vw,36px)] font-extrabold leading-[1.15] tracking-[-0.025em]">Common questions</h2>
          </div>
          <div className="flex flex-col gap-[22px]">
            {FAQS.map((item, index) => (
              <div key={item.question} className={index === FAQS.length - 1 ? "" : "border-b border-stone-200 pb-[22px]"}>
                <h3 className="mb-2 text-lg font-bold">{item.question}</h3>
                {item.question === "How is this different from the Recruiting Audit?" ? (
                  <p className="text-[15px] leading-[1.62] text-ink-soft">
                    The{" "}
                    <Link
                      href="/talent-projects/recruiting-audit"
                      className="font-semibold text-accent underline underline-offset-[3px] hover:text-accent-dim"
                    >
                      Recruiting Audit
                    </Link>{" "}
                    diagnoses what is slowing down your hiring process. The AI Hiring Audit covers that same ground and adds a ranked Automation Opportunity Map showing which workflows to build first.
                  </p>
                ) : (
                  <p className="text-[15px] leading-[1.62] text-ink-soft">{item.answer}</p>
                )}
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ink py-[72px] text-center lg:py-[92px]">
        <Container>
          <h2 className="mx-auto mb-3.5 max-w-[720px] text-[clamp(28px,3.8vw,42px)] font-extrabold leading-[1.12] tracking-[-0.025em] text-white">
            Which part of hiring takes up too much of your week?
          </h2>
          <p className="mx-auto mb-7 max-w-[580px] text-[17px] leading-[1.6] text-[#C7C5BE]">
            Spend 30 minutes with the JGR Talent team. We will walk through how your team hires today and tell you straight whether an AI Hiring Audit or a Build makes sense.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button href={BOOK_HREF} size="lg" className={bookBtn} trackId="ai_talent_final_book">
              Book an AI Hiring Audit
            </Button>
            <a href={BRIEF_HREF} download className={downloadBtnLight} data-track="ai_talent_final_brief">
              Download sample Search Brief
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}
