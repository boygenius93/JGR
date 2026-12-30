import Image from "next/image";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { HiringBriefQuietLine } from "@/components/HiringBriefQuietLine";
import { Tagline } from "@/components/Tagline";
import { PRIMARY_CTA_HREF, PRIMARY_CTA_LABEL } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-6 pt-14 sm:pb-10 sm:pt-20">
      <HeroBackdrop />
      <Container className="relative">
        <Tagline className="hero-in" />
        <h1 className="hero-rise hero-d1 mt-6 max-w-4xl text-4xl leading-[1.08] text-ink sm:text-5xl lg:text-[3.25rem]">
          Recruiting that runs alongside your team.
        </h1>
        <p className="hero-in hero-d2 mt-7 max-w-2xl text-lg leading-relaxed text-stone-600 sm:text-xl">
          JGR Talent (Just Genius Recruiting) gives growing teams hands-on recruiting help for the roles that matter most. We agree up front on what we&rsquo;ll own, what your team will decide, and how we&rsquo;ll work together.
        </p>

        <div className="hero-rise hero-d3 mt-8 flex max-w-xl items-center gap-4">
          <div className="flex shrink-0 -space-x-3">
            <Image src="/images/derek.jpg" alt="Derek Johnson" width={56} height={56} className="h-14 w-14 rounded-full border-2 border-ivory object-cover" />
            <Image src="/images/simone-king.jpg" alt="Simone King" width={56} height={56} className="h-14 w-14 rounded-full border-2 border-ivory object-cover object-[50%_20%]" />
          </div>
          <p className="text-sm leading-relaxed text-stone-500">
            Derek and Simone, the co-founders of JGR Talent, have each spent more than six years recruiting inside growing companies.
          </p>
        </div>

        <div className="hero-in hero-d4 mt-8 flex flex-col gap-4 sm:flex-row">
          <Button href={PRIMARY_CTA_HREF} size="lg" trackId="hero_book_hiring_call">
            {PRIMARY_CTA_LABEL}
          </Button>
          <Button href="#offers" sectionJump variant="secondary" size="lg" trackId="hero_see_offers">
            See the three ways to work with us
          </Button>
        </div>
        <HiringBriefQuietLine content="homepage_hero" className="hero-in hero-d4 mt-4" />
      </Container>
    </section>
  );
}

function HeroBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      <svg
        className="absolute right-[-10%] top-[-15%] h-[140%] w-[70%] text-stone-200 sm:right-0 sm:w-[55%]"
        viewBox="0 0 600 600"
        fill="none"
      >
        <g stroke="currentColor" strokeWidth="1">
          {Array.from({ length: 7 }).map((_, row) =>
            Array.from({ length: 7 }).map((_, col) => {
              const x = 40 + col * 90;
              const y = 40 + row * 90;
              return <circle key={`${row}-${col}`} cx={x} cy={y} r="2.5" fill="currentColor" />;
            })
          )}
        </g>
      </svg>
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ivory to-transparent" />
    </div>
  );
}
