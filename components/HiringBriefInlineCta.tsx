import Link from "next/link";
import { Container } from "@/components/Container";

const BRIEF_PATH = "/resources/hiring-brief";

const ALLOWED_CONTENT = [
  "series_a_saas",
  "fractional_recruiting_healthcare",
  "fractional_recruiting",
  "faq",
] as const;

export type HiringBriefInlineContent = (typeof ALLOWED_CONTENT)[number];

function briefHref(content: HiringBriefInlineContent) {
  const params = new URLSearchParams({
    utm_source: "website",
    utm_medium: "inline_cta",
    utm_campaign: "hiring_brief",
    utm_content: content,
  });
  return `${BRIEF_PATH}?${params.toString()}`;
}

export function HiringBriefInlineCta({
  content,
}: {
  content: HiringBriefInlineContent;
}) {
  return (
    <section
      aria-labelledby="hiring-brief-inline-title"
      className="border-y border-stone-200 bg-ivory py-10 sm:py-12"
    >
      <Container>
        <div className="max-w-2xl">
          <h2
            id="hiring-brief-inline-title"
            className="text-xl leading-snug text-ink sm:text-2xl"
          >
            Not ready for a call yet?
          </h2>
          <p className="mt-3 leading-relaxed text-stone-600">
            Get one hiring decision and one practical tool every other week in The Hiring Brief.
          </p>
          <p className="mt-3">
            <Link
              href={briefHref(content)}
              className="inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-dim"
            >
              Subscribe to The Hiring Brief
            </Link>
          </p>
        </div>
      </Container>
    </section>
  );
}
