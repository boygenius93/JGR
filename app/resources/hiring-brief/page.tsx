import { Container } from "@/components/Container";
import { HiringBriefSignup } from "@/components/HiringBriefSignup";
import { buildPageMetadata } from "@/lib/metadata";
import { BRIEF_PATH, BRIEF_PITCH } from "@/lib/hiring-brief";

export const metadata = buildPageMetadata({ title: "The Hiring Brief", description: BRIEF_PITCH, path: BRIEF_PATH });

export default function HiringBriefPage() {
  return (
    <div className="bg-ivory-alt">
      <Container className="py-14 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.08fr_1fr] lg:items-start">
          <div className="max-w-xl pt-4">
            <p className="eyebrow">A newsletter by JGR</p>
            <h1 className="mt-4 text-5xl leading-[1.05] text-ink sm:text-6xl">The Hiring Brief</h1>
            <p className="mt-5 text-lg leading-relaxed text-stone-700">{BRIEF_PITCH}</p>
            <p className="mt-5 text-sm font-semibold text-stone-600">By Derek Johnson &amp; Simone King</p>
          </div>
          <HiringBriefSignup />
        </div>
      </Container>
    </div>
  );
}
