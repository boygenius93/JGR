import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Reveal, Stagger } from "@/components/Reveal";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { HiringBriefGuideCta } from "@/components/HiringBriefGuideCta";
import { buildPageMetadata } from "@/lib/metadata";
import { PRIMARY_CTA_HREF, PRIMARY_CTA_LABEL } from "@/lib/constants";
import { CANONICAL_ORIGIN } from "@/lib/breadcrumbs";

const PAGE_PATH = "/resources/how-to-audit-your-recruiting-process";
const TITLE = "How to Audit Your Recruiting Process (Before You Hire Help)";
const DESCRIPTION =
  "A plain checklist for growing teams to find where hiring stalls: funnel, interviews, offers and the ATS. Run it yourself in an afternoon.";
const PAGE_URL = `${CANONICAL_ORIGIN}${PAGE_PATH}`;
const ORG_ID = "https://www.jgrtalent.com/#organization";

export const metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PAGE_PATH,
  type: "article",
});

const ARTICLE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESCRIPTION,
  url: PAGE_URL,
  datePublished: "2026-12-29",
  dateModified: "2026-12-29",
  author: {
    "@type": "Organization",
    "@id": ORG_ID,
    name: "JGR Talent",
  },
  publisher: {
    "@type": "Organization",
    "@id": ORG_ID,
    name: "JGR Talent",
  },
};

const PARTS = [
  {
    id: "funnel",
    title: "Funnel",
    intro: "Where candidates drop off, and how long each stage really takes.",
    questions: [
      "Pick one recent search. At which stage did people leave: after they applied, after a first conversation, after interviews, or at the offer?",
      "For that same search, how long did candidates actually wait between stages?",
      "Can you see those waits and drop-offs in one place, or do you have to piece them together from inboxes and chat?",
    ],
    redFlag: "You know the search is slow, and nobody can name the stage where people leave.",
  },
  {
    id: "role-clarity",
    title: "Role clarity",
    intro: "Can the hiring manager say what this person owns in 90 days?",
    questions: [
      "Can the hiring manager say, in plain language, what this person owns in 90 days?",
      "If you asked two interviewers separately what a strong hire looks like, would you hear the same must-haves?",
      "Does the job post describe the work this person will do, or a long list of tools and years?",
    ],
    redFlag: "The hiring manager and the job post describe two different jobs.",
  },
  {
    id: "interview-loop",
    title: "Interview loop",
    intro: "Who interviews, what each person is assessing, and how decisions get made.",
    questions: [
      "Who interviews for this role, and what is each person there to assess?",
      "After the last interview, how does the team decide: a debrief, a shared scorecard, or whoever has the strongest opinion in the room?",
      "Does each interviewer know which questions belong to someone else, so candidates hear the job once?",
    ],
    redFlag: "Candidates meet several people and still hear different versions of the job.",
  },
  {
    id: "speed-and-follow-up",
    title: "Speed and follow-up",
    intro: "Time from final interview to offer, and who owns candidate updates.",
    questions: [
      "After the final interview, how long until the candidate hears a decision or an offer?",
      "Who owns candidate updates while the team is still deciding?",
      "If a strong candidate is waiting, who notices and follows up?",
    ],
    redFlag: "Candidates go quiet at the end because nobody owns the next update.",
  },
  {
    id: "tools",
    title: "Tools",
    intro: "Is the ATS helping, or is it just storing resumes?",
    questions: [
      "Do stages, notes and next steps live in the ATS, or does the ATS mostly hold resumes?",
      "Can a hiring manager open a role and see who is waiting on feedback?",
      "If someone new joined the search tomorrow, could they pick it up from the ATS alone?",
    ],
    redFlag: "The ATS stores resumes, and the real process lives in inboxes and chat.",
  },
] as const;

export default function RecruitingProcessAuditGuide() {
  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ARTICLE_JSON_LD) }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: TITLE, path: PAGE_PATH },
        ]}
      />
      <header className="border-b border-stone-200 bg-ivory-alt py-16 sm:py-24">
        <Container>
          <div className="max-w-3xl">
            <p className="eyebrow hero-in">Hiring guide</p>
            <h1 className="hero-rise hero-d1 mt-5 text-4xl leading-[1.08] text-ink sm:text-5xl">{TITLE}</h1>
            <p className="hero-in hero-d2 mt-6 max-w-2xl text-lg leading-relaxed text-stone-700 sm:text-xl">
              Hiring can stall even when the role is real and people are applying. This checklist
              is for a founder, hiring manager or People lead who wants a straight look at the
              process before bringing in outside help. JGR Talent (Just Genius Recruiting) uses
              the same questions when a team asks why a search feels stuck. Pull one recent role,
              sit down with the people who interview, and answer honestly.
            </p>
            <p className="mt-5 text-sm font-semibold text-stone-600">By JGR Talent (Just Genius Recruiting)</p>
          </div>
        </Container>
      </header>

      <Container className="py-12 sm:py-16">
        <div className="max-w-3xl space-y-12 text-base leading-relaxed text-stone-700">
          <Stagger as="ol" className="space-y-8">
            {PARTS.map((part, index) => (
              <li key={part.id}>
                <section aria-labelledby={part.id} className="card-tint rounded-lg border border-stone-200 bg-ivory p-5 sm:p-8">
                  <p className="eyebrow">Part {index + 1}</p>
                  <h2 id={part.id} className="mt-3 text-2xl leading-tight text-ink sm:text-3xl">
                    {part.title}
                  </h2>
                  <p className="mt-3">{part.intro}</p>
                  <ul className="mt-4 list-disc space-y-2 pl-6">
                    {part.questions.map((question) => (
                      <li key={question}>{question}</li>
                    ))}
                  </ul>
                  <p className="mt-4">
                    <strong className="text-ink">Red flag:</strong> {part.redFlag}
                  </p>
                </section>
              </li>
            ))}
          </Stagger>

          <Reveal>
            <section aria-labelledby="guide-next" className="rounded-lg bg-ink p-6 text-ivory sm:p-8">
              <h2 id="guide-next" className="text-2xl leading-tight text-ivory sm:text-3xl">
                What to do with what you found
              </h2>
              <p className="mt-4 text-stone-300">
                If two or more of these felt uncomfortable, that&rsquo;s normal. It&rsquo;s also what our{" "}
                <Link
                  href="/talent-projects/recruiting-audit"
                  className="font-semibold text-ivory underline underline-offset-4 hover:text-white"
                >
                  Recruiting Audit
                </Link>{" "}
                is for.
              </p>
              <p className="mt-4 text-stone-300">You pay for the recruiting work itself, scoped up front.</p>
              <div className="mt-5">
                <Button href={PRIMARY_CTA_HREF} variant="inverse" trackId="recruiting_audit_guide_hiring_call">
                  {PRIMARY_CTA_LABEL}
                </Button>
              </div>
              <p className="mt-5 text-stone-300">Hand off what&rsquo;s stuck. We run it alongside your team.</p>
            </section>
          </Reveal>
        </div>
      </Container>
      <HiringBriefGuideCta content="guide_how-to-audit-your-recruiting-process" />
    </article>
  );
}
