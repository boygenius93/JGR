import type { Metadata, ResolvingMetadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { Positioning } from "@/components/sections/Positioning";
import { ServicePaths } from "@/components/sections/ServicePaths";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTASection } from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";

export async function generateMetadata(
  _props: unknown,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const verification = (await parent).verification;

  return {
    verification: {
      ...verification,
      other: {
        ...verification?.other,
        "business-profile-verification": "HGJn6SAAOLC8o1xk-aHK8tE7dqoA317I324l2ZPHJpM",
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
        <Positioning />
      </Reveal>
      <Reveal>
        <ServicePaths />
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
