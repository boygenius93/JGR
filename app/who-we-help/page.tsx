import { WhoWeServe } from "@/components/sections/WhoWeServe";
import { TalentExpertise } from "@/components/sections/TalentExpertise";
import { CTASection } from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Who We Help",
  description:
    "Recruiting support for healthtech and B2B SaaS founders, COOs and People leaders making a critical hire or adding capacity alongside their team.",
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
