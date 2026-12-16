import { WhoWeServe } from "@/components/sections/WhoWeServe";
import { TalentExpertise } from "@/components/sections/TalentExpertise";
import { CTASection } from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Who We Help",
  description:
    "We work alongside founders, hiring managers and any recruiter you already have. Series A B2B SaaS teams of 15 to 60 people are where we do our best work.",
  path: "/who-we-help",
});

export default function WhoWeHelpPage() {
  return (
    <>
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
