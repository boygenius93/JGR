import { FAQ } from "@/components/sections/FAQ";
import { CTASection } from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Fractional Recruiting FAQ",
  description:
    "Straight answers about fractional recruiting, Sourcing Sprints, Recruiting Audits, how pricing works and how JGR Talent works alongside your team.",
  path: "/faq",
});

export default function FAQPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ]}
      />
      <FAQ />
      <Reveal>
        <CTASection
          heading="Have a question about your hire?"
          body="Bring it to a 30-minute call. We’ll talk through one role or bottleneck and tell you honestly whether outside help makes sense."
        />
      </Reveal>
    </>
  );
}
