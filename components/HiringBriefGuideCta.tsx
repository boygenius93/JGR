import Link from "next/link";
import { Container } from "@/components/Container";
import {
  briefQuietTrackId,
  briefSubscribeHref,
  type BriefQuietContent,
} from "@/lib/hiring-brief";

export function HiringBriefGuideCta({
  content,
}: {
  content: Extract<BriefQuietContent, `guide_${string}`>;
}) {
  return (
    <section aria-labelledby="hiring-brief-guide-title" className="border-t border-stone-200 bg-ivory py-10 sm:py-12">
      <Container>
        <div className="max-w-3xl">
          <h2 id="hiring-brief-guide-title" className="sr-only">
            The Hiring Brief
          </h2>
          <p className="leading-relaxed text-stone-600">
            Want more like this? The Hiring Brief brings one hiring decision and one practical tool to your inbox every other week.
          </p>
          <p className="mt-3">
            <Link
              href={briefSubscribeHref(content)}
              className="inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-dim"
              data-track={briefQuietTrackId(content)}
            >
              Subscribe to The Hiring Brief
            </Link>
          </p>
        </div>
      </Container>
    </section>
  );
}
