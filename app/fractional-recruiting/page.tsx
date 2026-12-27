import Link from "next/link";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { CTASection } from "@/components/CTASection";
import { FractionalRecruiting } from "@/components/sections/FractionalRecruiting";
import { WhyFractional } from "@/components/sections/WhyFractional";
import { Pricing } from "@/components/sections/Pricing";
import { Reveal, Stagger } from "@/components/Reveal";
import { PRIMARY_CTA_LABEL } from "@/lib/constants";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { HiringBriefInlineCta } from "@/components/HiringBriefInlineCta";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Fractional Recruiting Services for Growing Teams",
  description:
    "Fractional recruiting from JGR Talent: hands-on recruiting for one priority search or a defined set of roles, working alongside your team. 90-day initial commitment.",
  path: "/fractional-recruiting",
});

export default function FractionalRecruitingPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Fractional Recruiting", path: "/fractional-recruiting" },
        ]}
      />
      <FractionalRecruiting />
      <section id="one-search-or-ongoing" aria-labelledby="one-search-or-ongoing-title" className="scroll-mt-24 border-b border-stone-200 py-12 sm:py-16">
        <Container>
          <Reveal>
            <h2 id="one-search-or-ongoing-title" className="text-2xl leading-tight text-ink sm:text-3xl">
              One search or ongoing recruiting support?
            </h2>
          </Reveal>
          <Stagger className="mt-6 grid gap-4 sm:grid-cols-2">
            <article className="card-tint rounded-lg border border-stone-200 bg-ivory p-6">
              <h3 className="text-lg">One role, a shortlist</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-700">
                If you only need a shortlist, choose a Sourcing Sprint. We show why each candidate is worth interviewing, and your team keeps interviews and offers.
              </p>
              <Button href="/book?help=sourcing" className="mt-4" trackId="fractional_one_role_book">
                {PRIMARY_CTA_LABEL}
              </Button>
            </article>
            <article className="card-tint rounded-lg border border-stone-200 bg-ivory p-6">
              <h3 className="text-lg">Ongoing fractional support</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-700">
                If your team needs recurring recruiting capacity, we agree on which searches we&rsquo;ll own. Foundational and Growth start with a 90-day commitment.
              </p>
              <Link href="#partnerships" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4">
                Compare partnerships
              </Link>
            </article>
          </Stagger>
        </Container>
      </section>
      <WhyFractional />
      <Pricing />
      <CTASection
        bookHref="/book?help=search"
        heading="Give the search an owner. Keep the hiring decision."
        body="Bring the searches your team keeps putting off. In 30 minutes, we’ll talk through which ones we’d own, the bar we’d set with you, and how you’ll see the pipeline as it moves."
      />
      <HiringBriefInlineCta content="fractional_recruiting" />
    </>
  );
}
