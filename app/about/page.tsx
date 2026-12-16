import { AboutFounders } from "@/components/sections/AboutFounders";
import { CTASection } from "@/components/CTASection";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "About JGR Talent and Founders Derek Johnson and Simone King",
  description:
    "Meet Derek Johnson and Simone King, co-founders of JGR Talent (Just Genius Recruiting), a fractional recruiting firm that works alongside growing teams.",
  path: "/about",
  exactTitle: true,
});

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "About JGR Talent", path: "/about" },
        ]}
      />
      <AboutFounders />
      <CTASection
        heading="Talk with Derek or Simone about your hire."
        body="Bring one role or hiring problem. You’ll talk with one of us directly about what the hire needs to own and where we could help."
      />
    </>
  );
}
