import Link from "next/link";
import { Container } from "@/components/Container";
import { Reveal, Stagger } from "@/components/Reveal";

const STARTING_POINTS = [
  {
    label: "Founders and CEOs",
    line: "The search that keeps landing back on your calendar.",
    href: "/series-a-saas",
    trackId: "starting_point_founders",
  },
  {
    label: "Hiring managers, People leads and COOs",
    line: "One shared bar for candidates, and a pipeline you can see as it moves.",
    href: "/fractional-recruiting",
    trackId: "starting_point_hiring_managers",
  },
  {
    label: "Healthcare and healthtech",
    line: "The hire holding up your next step, like a care program launch or a health system rollout.",
    href: "/fractional-recruiting/healthcare",
    trackId: "starting_point_healthcare",
  },
  {
    label: "Teams with a solo recruiter or People lead",
    line: "Your recruiter keeps the searches they own, and we take the one nobody can cover.",
    href: "/resources/when-to-hire-a-fractional-recruiter",
    trackId: "starting_point_solo_recruiter",
  },
] as const;

export function StartingPoint() {
  return (
    <section aria-labelledby="starting-point" className="pb-2 pt-2 sm:pb-4 sm:pt-4">
      <Container>
        <Reveal>
          <h2 id="starting-point" className="text-2xl leading-tight text-ink sm:text-3xl">
            Find your starting point
          </h2>
        </Reveal>
        <Stagger className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {STARTING_POINTS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              data-track={item.trackId}
              className="card-link flex h-full flex-col rounded-lg border border-stone-200 bg-ivory p-6 shadow-card sm:p-7"
            >
              <h3 className="text-lg leading-snug text-ink">{item.label}</h3>
              <p className="mt-3 leading-relaxed text-stone-600">{item.line}</p>
            </Link>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
