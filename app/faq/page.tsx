import { FAQ } from "@/components/sections/FAQ";
import { CTASection } from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "FAQ",
  description:
    "Answers about fractional recruiting, Sourcing Sprints, talent projects, pricing and how JGR Talent works with teams that have no recruiter yet.",
  path: "/faq",
});

export default function FAQPage() {
  return (
    <>
      <FAQ />
      <Reveal>
        <CTASection />
      </Reveal>
    </>
  );
}
