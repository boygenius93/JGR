import { WhoWeServe } from "@/components/sections/WhoWeServe";
import { TalentExpertise } from "@/components/sections/TalentExpertise";
import { CTASection } from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Who We Help: SaaS and Healthcare Teams",
  description:
    "Fractional recruiting that works alongside founders, hiring managers and any recruiter you already have. Series A B2B SaaS teams of 15 to 60 are where we do our best work.",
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
        <CTASection />
      </Reveal>
    </>
  );
}
