import { WhoWeServe } from "@/components/sections/WhoWeServe";
import { TalentExpertise } from "@/components/sections/TalentExpertise";
import { CTASection } from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Who We Help: SaaS and Healthcare Teams",
  description:
    "Recruiting that runs alongside founders, hiring managers, People leads and COOs, including teams that already have a recruiter. We work with B2B SaaS, healthcare and healthtech teams. Series A B2B SaaS is where we do our best work.",
  path: "/who-we-help",
});

export default function WhoWeHelpPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Who We Help", path: "/who-we-help" },
        ]}
      />
      <WhoWeServe />
      <Reveal>
        <TalentExpertise />
      </Reveal>
      <Reveal>
        <CTASection heading="Explore the ways JGR Talent can enable your team." />
      </Reveal>
    </>
  );
}
