import type { Metadata, ResolvingMetadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { OfferCards } from "@/components/OfferCards";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTASection } from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";
import { buildPageMetadata } from "@/lib/metadata";

export async function generateMetadata(
  _props: unknown,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const verification = (await parent).verification;

  return {
    ...buildPageMetadata({
      title: "Fractional Recruiting for Growing Teams",
      description:
        "JGR Talent (Just Genius Recruiting) is a fractional recruiting firm that runs recruiting alongside growing teams. Sourcing Sprints, fractional partnerships and recruiting audits.",
      path: "/",
    }),
    // The homepage uses generateMetadata. Next does not apply the layout
    // title template to that return value, so set the document title absolutely.
    title: { absolute: "Fractional Recruiting for Growing Teams | JGR Talent" },
    verification: {
      ...verification,
      other: {
        ...verification?.other,
        "business-profile-verification": "WHUE7cAK88z6KaKx8ZO6pfp8NhpILRcAQewCJ3u3i9g",
      },
    },
  };
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Reveal>
        <Problem />
      </Reveal>
      <Reveal>
        <HowItWorks />
      </Reveal>
      <OfferCards />
      <Reveal>
        <Testimonials />
      </Reveal>
      <Reveal>
        <CTASection />
      </Reveal>
    </>
  );
}
