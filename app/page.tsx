import type { Metadata, ResolvingMetadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { StartingPoint } from "@/components/sections/StartingPoint";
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
      <StartingPoint />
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
        <CTASection
          heading="Tell us about the hire that matters most right now."
          body="Bring one role or one hiring problem. In 30 minutes, you’ll talk with Derek or Simone about what your team keeps, what we could run alongside you, and whether outside help makes sense at all."
        />
      </Reveal>
    </>
  );
}
