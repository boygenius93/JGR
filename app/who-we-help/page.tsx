import { WhoWeServe } from "@/components/sections/WhoWeServe";
import { TalentExpertise } from "@/components/sections/TalentExpertise";
import { CTASection } from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Who We Help: Series A B2B SaaS Hiring",
  description:
    "Built for U.S. Series A B2B SaaS teams of 15–60 people with no recruiter yet and a stuck search in any function. We also support healthcare teams.",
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
