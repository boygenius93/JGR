import Link from "next/link";
import { Container } from "@/components/Container";
import { Stagger } from "@/components/Reveal";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { buildPageMetadata } from "@/lib/metadata";
import { BRIEF_PATH } from "@/lib/hiring-brief";

export const metadata = buildPageMetadata({
  title: "Hiring Resources for Growing Teams",
  description:
    "Practical hiring guides and worksheets from JGR Talent, including how to audit your recruiting process, when to add a fractional recruiter, and a first sales hire worksheet.",
  path: "/resources",
});

const RESOURCES = [
  {
    href: "/resources/how-to-audit-your-recruiting-process",
    eyebrow: "Hiring guide",
    title: "How to Audit Your Recruiting Process (Before You Hire Help)",
    body: "A plain checklist for finding where hiring stalls: funnel, interviews, offers and the ATS.",
  },
  {
    href: "/resources/when-to-hire-a-fractional-recruiter",
    eyebrow: "Hiring guide",
    title: "When to Add a Fractional Recruiter",
    body: "Decide when to add fractional recruiting support, what to hand off, and what to keep in-house.",
  },
  {
    href: "/resources/first-sales-hire",
    eyebrow: "Worksheet",
    title: "First Sales Hire Worksheet for Founders",
    body: "Five questions to define your first account executive's role and what to assess in interviews.",
  },
  {
    href: "/resources/recruiting-partnership",
    eyebrow: "How we work",
    title: "How We Work: Running a Critical Search",
    body: "What JGR Talent takes off your plate and what stays with your team.",
  },
  {
    href: BRIEF_PATH,
    eyebrow: "Newsletter",
    title: "The Hiring Brief",
    body: "One hiring decision and one practical tool every other week, starting January 2027.",
  },
] as const;

export default function ResourcesIndexPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
        ]}
      />
      <section className="border-b border-stone-200 bg-ivory py-14 sm:py-20">
        <Container>
          <p className="eyebrow hero-in">Resources</p>
          <h1 className="hero-rise hero-d1 mt-4 max-w-3xl text-4xl leading-[1.08] text-ink sm:text-5xl">
            Practical hiring guides for growing teams.
          </h1>
          <p className="hero-in hero-d2 mt-6 max-w-2xl text-lg leading-relaxed text-stone-700">
            Short guides and worksheets from JGR Talent (Just Genius Recruiting) for founders,
            hiring managers and People leads. Use them with your own team, then decide what to
            hand off.
          </p>
        </Container>
      </section>

      <section className="py-14 sm:py-20" aria-labelledby="resource-list">
        <Container>
          <h2 id="resource-list" className="sr-only">
            Resource list
          </h2>
          <Stagger className="grid gap-5 md:grid-cols-2">
            {RESOURCES.map((resource) => (
              <Link
                key={resource.href}
                href={resource.href}
                className="card-link flex h-full flex-col rounded-lg border border-stone-200 bg-ivory p-6 shadow-card"
              >
                <p className="eyebrow">{resource.eyebrow}</p>
                <h3 className="mt-3 text-xl leading-snug text-ink">{resource.title}</h3>
                <p className="mt-3 leading-relaxed text-stone-600">{resource.body}</p>
              </Link>
            ))}
          </Stagger>
        </Container>
      </section>
    </>
  );
}
