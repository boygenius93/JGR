import { AboutFounders } from "@/components/sections/AboutFounders";
import { CTASection } from "@/components/CTASection";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "About the Co-Founders",
  description:
    "Meet Derek Johnson and Simone King, co-founders of JGR Talent (Just Genius Recruiting). They work alongside growing teams on the searches that matter most.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <AboutFounders />
      <CTASection />
    </>
  );
}
