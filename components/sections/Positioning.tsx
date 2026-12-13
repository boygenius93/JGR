import { Container } from "@/components/Container";
import { BeliefGrid } from "@/components/BeliefGrid";
import { UN_AGENCY_BELIEFS } from "@/lib/positioning-data";

export function Positioning() {
  return (
    <section className="border-y border-stone-200 bg-ink py-20 text-ivory sm:py-28">
      <Container>
        <p className="eyebrow text-accent-soft">The Un-Agency Approach</p>
        <h2 className="mt-6 max-w-2xl text-3xl leading-[1.1] text-ivory sm:text-4xl lg:text-[2.75rem]">
          Recruiting, without the agency part.
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-300">
          We can take a critical search off a founder&rsquo;s calendar or give an
          existing People or Talent team extra capacity. We agree up front on what
          we&rsquo;ll own, what your team will decide, and how we&rsquo;ll work together.
        </p>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-300">
          At check-ins, you see who we recommend, why they meet the bar we set
          together, and what needs your decision. If the search isn&rsquo;t moving,
          we&rsquo;ll show you what we&rsquo;re learning and agree on what to change.
        </p>

        <div className="mt-16 flex flex-col items-stretch gap-0 sm:flex-row sm:items-center">
          <ContinuumStage label="Your hiring priorities" subtle />
          <ContinuumArrow />
          <ContinuumStage label="Search work we own" featured />
          <ContinuumArrow />
          <ContinuumStage label="Your hiring decisions" subtle />
        </div>

        <BeliefGrid beliefs={UN_AGENCY_BELIEFS} dark className="mt-16" />
      </Container>
    </section>
  );
}

function ContinuumStage({ label, featured = false, subtle = false }: { label: string; featured?: boolean; subtle?: boolean }) {
  return (
    <div
      className={
        featured
          ? "flex-1 rounded-lg border-2 border-accent bg-accent/10 px-6 py-8 text-center"
          : "flex-1 rounded-lg border border-white/15 px-6 py-8 text-center"
      }
    >
      <span
        className={
          featured
            ? "text-lg font-semibold text-ivory sm:text-xl"
            : `text-base font-medium ${subtle ? "text-stone-400" : "text-stone-200"}`
        }
      >
        {label}
      </span>
    </div>
  );
}

function ContinuumArrow() {
  return (
    <div className="flex shrink-0 items-center justify-center py-3 sm:rotate-[-90deg] sm:py-0 sm:px-3" aria-hidden="true">
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M11 3V19M11 19L5 13M11 19L17 13" stroke="#9C978A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
