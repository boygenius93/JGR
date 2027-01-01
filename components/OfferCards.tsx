import Link from "next/link";
import { Container } from "@/components/Container";
import { Reveal, Stagger } from "@/components/Reveal";

const OFFERS = [
  {
    title: "Sourcing Sprint",
    meta: "Fixed fee, one role, 2 weeks",
    who: "Teams that need candidates for one role and can run interviews and offers themselves.",
    what: "We calibrate the candidate profile, map the market, reach out to candidates and present a calibrated slate, with a note on why each person is worth interviewing. Your team takes it from interviews through offer. If you want the first phone screens included, live recruiter screening can be added.",
    secondary: { label: "See the Sourcing Sprint", href: "/talent-projects#sourcing-sprint" },
  },
  {
    title: "Fractional Partnership: Foundational or Growth",
    meta: "90-day initial commitment",
    who: "Teams with one or more priority searches that need someone to own recruiting. Foundational covers one or two priority searches. Growth covers several searches across teams.",
    what: "We run the agreed searches with your hiring managers, from role intake and sourcing through screening and interview coordination. Weekly updates land in your ATS, with a live sync when calibration or a hiring decision needs a conversation. Growth also adds ongoing role calibration, talent-market mapping and hiring planning.",
    secondary: { label: "Compare Foundational and Growth", href: "/fractional-recruiting#partnerships" },
  },
  {
    title: "Recruiting Audit",
    meta: "A fixed-scope talent project",
    who: "Teams that know hiring is slow but aren't sure why.",
    what: "We review your current process, funnel, interviews and ATS to find what's slowing hiring down. You get a practical 30/60/90-day plan to fix it.",
    secondary: { label: "See all talent projects", href: "/talent-projects" },
    footnote: true,
  },
] as const;

export function OfferCards({
  heading = "Three ways to work with JGR Talent",
}: {
  heading?: string;
}) {
  return (
    <section id="offers" tabIndex={-1} className="scroll-mt-24 py-16 sm:py-24">
      <Container>
        <Reveal>
          <h2 className="max-w-2xl text-3xl leading-[1.1] sm:text-4xl lg:text-[2.75rem]">{heading}</h2>
        </Reveal>
        <Stagger className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {OFFERS.map((offer) => (
            <article key={offer.title} className="card-tint flex h-full flex-col rounded-lg border border-stone-200 bg-ivory p-6 sm:p-7">
              <h3 className="text-xl leading-snug text-ink">{offer.title}</h3>
              <p className="mt-2 text-sm italic text-stone-600">{offer.meta}</p>
              <p className="mt-5 text-sm font-semibold text-ink">Who it&rsquo;s for</p>
              <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{offer.who}</p>
              <p className="mt-4 text-sm font-semibold text-ink">What you get</p>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-stone-600">{offer.what}</p>
              <div className="mt-6 flex flex-col items-start gap-3">
                <Link href={offer.secondary.href} className="inline-flex min-h-11 min-w-11 items-center text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-dim">
                  {offer.secondary.label}
                </Link>
                {"footnote" in offer && offer.footnote ? (
                  <p className="text-sm leading-relaxed text-stone-600">
                    Want the automation side too?{" "}
                    <Link
                      href="/ai-talent-engineering"
                      className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim"
                    >
                      See the AI Hiring Audit
                    </Link>
                    .
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
