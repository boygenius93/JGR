import type { Metadata, ResolvingMetadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { Positioning } from "@/components/sections/Positioning";
import { OfferCards } from "@/components/OfferCards";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTASection } from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";

const TITLE = "Stuck on a Critical Hire?";
const DESCRIPTION =
  "Hands-on recruiting for the roles that matter most. We work with your hiring managers, or next to your recruiter if you have one. Series A B2B SaaS is where we do our best work.";

export async function generateMetadata(
  _props: unknown,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const verification = (await parent).verification;

  return {
    title: { absolute: `${TITLE} | JGR Talent` },
    description: DESCRIPTION,
    openGraph: {
      title: `${TITLE} | JGR Talent`,
      description: DESCRIPTION,
    },
    twitter: {
      title: `${TITLE} | JGR Talent`,
      description: DESCRIPTION,
    },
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
      <OfferCards />
      <Reveal>
        <Problem />
      </Reveal>
      <Reveal>
        <Positioning />
      </Reveal>
      <Reveal>
        <HowItWorks />
      </Reveal>
      <Reveal>
        <Testimonials />
      </Reveal>
      <Reveal>
        <CTASection />
      </Reveal>
    </>
  );
}
