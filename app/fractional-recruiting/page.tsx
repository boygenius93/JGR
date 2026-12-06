import Link from "next/link";
import { Container } from "@/components/Container";
import { FractionalRecruiting } from "@/components/sections/FractionalRecruiting";
import { WhyFractional } from "@/components/sections/WhyFractional";
import { Pricing } from "@/components/sections/Pricing";
import { Reveal } from "@/components/Reveal";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Fractional Recruiting",
  description:
    "Fractional recruiting capacity for growing healthcare and SaaS companies. We own agreed searches and can work alongside your existing recruiter or People team.",
  path: "/fractional-recruiting",
});

export default function FractionalRecruitingPage() {
  return (
    <>
      <FractionalRecruiting />
      <section aria-labelledby="fractional-decision-guide" className="border-y border-stone-200 bg-white py-8">
        <Container>
          <h2 id="fractional-decision-guide" className="font-semibold text-ink">Already have a recruiter?</h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-700">
            <Link href="/resources/when-to-hire-a-fractional-recruiter" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
              Read the guide to deciding what to hand off
            </Link>{" "}
            and when to keep the work in-house.
          </p>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <li>
              <Link href="/fractional-recruiting/healthcare" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
                See fractional recruiting for healthcare and healthtech teams
              </Link>
            </li>
            <li>
              <Link href="/fractional-recruiting/saas" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
                See fractional recruiting for B2B SaaS teams
              </Link>
            </li>
          </ul>
        </Container>
      </section>
      <Reveal>
        <WhyFractional />
      </Reveal>
      <Reveal>
        <Pricing />
      </Reveal>
    </>
  );
}
