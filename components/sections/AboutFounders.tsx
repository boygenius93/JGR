import Image from "next/image";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { PRIMARY_CTA_HREF, PRIMARY_CTA_LABEL } from "@/lib/constants";

const founders = [
  {
    name: "Derek Johnson",
    title: "Co-Founder & Chief Executive Officer",
    image: "/images/derek.jpg",
    imagePosition: "object-center",
    bio: [
      "Derek has spent more than six years recruiting inside growing healthcare and technology companies, hiring across go-to-market, G&A, engineering, product and clinical teams. His background in industrial and organizational psychology and organizational development shapes how he thinks about roles: what the team needs today, how the work fits together, and what success should look like once someone is in the seat.",
      "As an advisor and recruiting partner, Derek helps leaders decide what to hire for, what to assess, and where to be flexible. He asks hard questions early, shares what he's hearing from candidates, and helps hiring managers agree on what matters before interviews begin. He stays close throughout the search so the team can adjust together as they learn.",
    ],
  },
  {
    name: "Simone King",
    title: "Co-Founder & Chief Operating Officer",
    image: "/images/simone-king.jpg",
    imagePosition: "object-[50%_20%]",
    bio: [
      "Simone King is a recruiter, talent operations leader and U.S. Air Force veteran with more than six years of recruiting experience. She's worked with growing healthcare and technology companies across clinical, engineering, product, go-to-market and business roles. Her experience spans sourcing, full-cycle recruiting and talent operations, giving her a firsthand view of where hiring gets stuck and what it takes to move it forward.",
      "At JGR Talent, Simone leads operations and works directly with clients on searches and hiring projects. She helps teams define what success looks like in a role, build interviews that assess what matters, and keep candidates informed along the way. She brings structure to fast-moving teams so hiring managers can make clear, timely decisions and candidates know where they stand.",
    ],
  },
] as const;

export function AboutFounders() {
  return (
    <section id="about" className="py-16 sm:py-24" aria-labelledby="about-title">
      <Container>
        <header className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">About JGR Talent</p>
          <h1 id="about-title" className="mt-4 text-4xl leading-[1.1] sm:text-5xl">
            Meet the co-founders
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-stone-600">
            We built JGR Talent (Just Genius Recruiting) to work alongside growing teams when a key search gets stuck. We partner with founders, hiring managers, People leaders and COOs who are carrying a search on top of their day job. We can own a critical search, build a shortlist for one role, or help a team get its hiring process in order. Series A B2B SaaS teams of 15 to 60 people are where we do our best work, and we partner with growing teams at other stages too. We recruit for healthcare and healthtech teams, from a clinical lead for a new care program to the people behind a health system rollout. We&rsquo;ve both recruited from inside growing companies, and we bring that same ownership to the teams we partner with.
          </p>
        </header>

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2 lg:gap-8">
          {founders.map((founder) => (
            <article key={founder.name} className="rounded-2xl border border-stone-200 bg-ivory px-6 py-8 sm:px-8">
              <div className="relative mx-auto aspect-square w-44 overflow-hidden rounded-full border border-stone-200 bg-ivory-alt sm:w-52">
                <Image
                  src={founder.image}
                  alt={founder.name}
                  fill
                  sizes="(min-width: 640px) 208px, 176px"
                  className={`object-cover ${founder.imagePosition}`}
                />
              </div>
              <div className="mt-6 text-center">
                <h2 className="text-2xl sm:text-3xl">{founder.name}</h2>
                <p className="mt-2 text-sm font-semibold text-accent">{founder.title}</p>
              </div>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-stone-600">
                {founder.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button href={PRIMARY_CTA_HREF} size="lg" trackId="about_book_hiring_call">{PRIMARY_CTA_LABEL}</Button>
        </div>
      </Container>
    </section>
  );
}
