import { Container } from "@/components/Container";
import { BeliefGrid } from "@/components/BeliefGrid";
import { UN_AGENCY_BELIEFS } from "@/lib/positioning-data";

export function Positioning() {
  return (
    <section className="border-y border-stone-200 bg-ink py-16 text-ivory sm:py-24">
      <Container>
        <p className="eyebrow text-accent-soft">How we work</p>
        <h2 className="mt-6 max-w-2xl text-3xl leading-[1.1] text-ivory sm:text-4xl lg:text-[2.75rem]">
          Recruiting that works like part of your team.
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-300">
          We can take a critical search off a founder&rsquo;s calendar and run it with your hiring managers. We agree up front on what we&rsquo;ll own, what your team will decide, and how we&rsquo;ll work together.
        </p>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-300">
          Each week, a pipeline update lands in your ATS: who we recommend, why they meet the bar we set together, and what needs your decision. If the search isn&rsquo;t moving, that update shows what we&rsquo;re learning. When we need to agree on a change, calibrate, or review finalists, we get on a live sync.
        </p>

        <BeliefGrid beliefs={UN_AGENCY_BELIEFS} dark className="mt-16" />
      </Container>
    </section>
  );
}
