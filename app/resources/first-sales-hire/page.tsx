import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { campaignTags } from "@/lib/campaign-tags";
import { Reveal, Stagger } from "@/components/Reveal";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { HiringBriefGuideCta } from "@/components/HiringBriefGuideCta";
import { buildPageMetadata } from "@/lib/metadata";

const firstSalesMetadata = buildPageMetadata({
  title: "First Sales Hire Worksheet for Founders",
  description:
    "Use five questions to define your first account executive's role, decide what to hand off by day 90, and plan what to assess in interviews.",
  path: "/resources/first-sales-hire",
  type: "article",
});

const firstSalesShareTitle = "First Sales Hire Worksheet for Founders | JGR Talent";
const firstSalesShareDescription = "Use five questions to define your first account executive's role, decide what to hand off by day 90, and plan what to assess in interviews.";

export const metadata = {
  ...firstSalesMetadata,
  openGraph: {
    ...firstSalesMetadata.openGraph,
    title: firstSalesShareTitle,
    description: firstSalesShareDescription,
  },
  twitter: {
    ...firstSalesMetadata.twitter,
    title: firstSalesShareTitle,
    description: firstSalesShareDescription,
  },
};

type SearchParams = Record<string, string | string[] | undefined>;

const QUESTIONS = [
  "Pick three recent deals. Who sourced each one, earned the buyer’s trust and moved it to a decision?",
  "Which of those steps should the new hire own by day 90? What will the founder still handle?",
  "What evidence would show the handoff is working? Choose one observable result the hire can influence within your sales cycle.",
  "What would a candidate need to have done before to succeed here? Turn that answer into a short work sample using a fictional buyer.",
  "Who owns sourcing, screens, interview feedback and the offer decision? Put one name beside each responsibility before opening the role.",
];

export default async function FirstSalesHirePage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const query = await searchParams;
  const tags = campaignTags({
    get: (key) => {
      const value = query[key];
      return Array.isArray(value) ? value[0] ?? null : value ?? null;
    },
  });
  const bookHref = tags.size ? `/book?${tags}` : "/book";

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "First Sales Hire Worksheet", path: "/resources/first-sales-hire" },
        ]}
      />
      <section className="border-b border-stone-200 bg-ivory py-14 sm:py-20">
        <Container className="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)] lg:items-start">
          <div>
            <p className="eyebrow hero-in">A free worksheet for founders</p>
            <h1 className="hero-rise hero-d1 mt-4 max-w-3xl text-4xl leading-[1.08] text-ink sm:text-5xl">Define your first sales hire.</h1>
            <p className="hero-in hero-d2 mt-6 max-w-2xl text-lg leading-relaxed text-stone-700">
              Before you write the job description, look at the last three deals you closed. Where did the deal need you personally? Use five questions to decide what your first account executive should own by day 90 and what candidates need to show in interviews.
            </p>
            <div className="hero-in hero-d3 mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <a className="btn-motion inline-flex min-h-11 items-center rounded-md bg-accent px-5 text-sm font-semibold text-ivory hover:bg-accent-dim" href="/resources/jgr-assets/First-Sales-Hire-Worksheet.pdf" download>
                Download the fillable worksheet (PDF)
              </a>
              <Link href="#worksheet" className="inline-flex min-h-11 min-w-11 items-center text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
                Read the five questions
              </Link>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-stone-600">Open the downloaded PDF in a reader to type and save your answers, or print a blank copy.</p>
          </div>
          <aside className="card-tint hero-rise hero-d4 rounded-lg border border-stone-200 bg-ivory-alt p-6">
            <p className="eyebrow">A useful test</p>
            <h2 className="mt-3 text-2xl leading-snug text-ink">By day 90, this person can take ___ off my calendar.</h2>
            <p className="mt-3 leading-relaxed text-stone-600">If you and your co-founder fill in that blank differently, start there.</p>
          </aside>
        </Container>
      </section>

      <section id="worksheet" className="scroll-mt-24 py-14 sm:py-20" aria-labelledby="questions">
        <Container>
          <Reveal>
            <p className="eyebrow">The five questions</p>
            <h2 id="questions" className="mt-4 max-w-2xl text-3xl leading-tight sm:text-4xl">Your first sales hire&rsquo;s mandate</h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-stone-700">Bring three recent deals and work through these questions with your co-founder. Keep your notes in your own document.</p>
          </Reveal>
          <Stagger as="ol" className="mt-8 max-w-3xl space-y-4">
            {QUESTIONS.map((question, index) => (
              <li key={question} className="card-tint flex gap-4 rounded-lg border border-stone-200 bg-ivory p-5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-semibold text-ivory">{index + 1}</span>
                <p className="leading-relaxed text-stone-700">{question}</p>
              </li>
            ))}
          </Stagger>
        </Container>
      </section>

      <Reveal>
      <section className="py-14 sm:py-20" aria-labelledby="next">
        <Container>
          <div className="max-w-3xl rounded-lg border border-[#d8d2fa] bg-accent-soft p-6 sm:p-8">
            <p className="eyebrow">JGR Talent (Just Genius Recruiting)</p>
            <h2 id="next" className="mt-4 max-w-2xl text-3xl leading-tight text-ink sm:text-4xl">Want a second opinion on the role?</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-stone-700">Bring one deal you closed and the part you want to hand off. We can talk through what to test in interviews and where JGR Talent could run the search.</p>
            <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Button href={bookHref} trackId="first_sales_hire_book_hiring_call">Book a Hiring Call</Button>
              <Link href="/resources/recruiting-partnership#offers" className="inline-flex min-h-11 min-w-11 items-center text-sm font-semibold text-accent underline underline-offset-4">
                See how JGR Talent works
              </Link>
            </div>
          </div>
        </Container>
      </section>
      </Reveal>
      <HiringBriefGuideCta content="guide_first-sales-hire" />
    </>
  );
}
