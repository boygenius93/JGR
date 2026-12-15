import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";

const ROWS = [
  {
    label: "Engagement Model",
    agency: "Pay-per-placement, transactional",
    fullTime: "Salary and benefits",
    jgr: "Scoped monthly engagement",
  },
  {
    label: "Recruiting Ownership",
    agency: "External vendor, limited ongoing ownership",
    fullTime: "Owned in-house, requires internal hiring",
    jgr: "Hands-on, working with your team",
  },
  {
    label: "Capacity",
    agency: "Limited to what you post",
    fullTime: "Fixed, may fluctuate with hiring demand",
    jgr: "Matched to the searches we agree to own",
  },
  {
    label: "Relationship",
    agency: "Transactional",
    fullTime: "Long-term, single company",
    jgr: "Ongoing, hiring-manager partnership",
  },
  {
    label: "Strategic Support",
    agency: "Limited beyond the search itself",
    fullTime: "Depends on the individual hire",
    jgr: "Strategic recruiting support built in",
  },
];

export function WhyFractional() {
  return (
    <section className="bg-ivory-alt py-16 sm:py-24">
      <Container>
        <SectionHeader
          eyebrow="How we work"
          title="Hands-on recruiting that works with your team."
          description="We work with your founders and hiring managers and agree on which searches we’ll own. Here’s how that compares to a pay-per-placement agency or a full-time hire."
        />

        <p className="mt-10 text-sm font-medium text-accent sm:hidden">
          Swipe to see how JGR Talent compares &rarr;
        </p>

        <div className="relative mt-4 sm:mt-12">
          <div className="overflow-x-auto rounded-lg border border-stone-200 bg-ivory">
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-stone-200">
                  <th scope="col" className="p-5 text-left">
                    <span className="sr-only">Comparison dimension</span>
                  </th>
                  <th scope="col" className="p-5 text-left text-xs font-semibold uppercase tracking-[0.1em] text-stone-500">
                    Contingency Agency
                  </th>
                  <th scope="col" className="p-5 text-left text-xs font-semibold uppercase tracking-[0.1em] text-stone-500">
                    Full-Time Recruiter
                  </th>
                  <th scope="col" className="bg-accent-soft p-5 text-left text-xs font-semibold uppercase tracking-[0.1em] text-accent-dim">
                    JGR Talent
                  </th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row) => (
                  <tr key={row.label} className="border-b border-stone-100 last:border-0">
                    <th scope="row" className="p-5 text-left align-top text-sm font-semibold text-ink">
                      {row.label}
                    </th>
                    <td className="p-5 align-top text-stone-600">{row.agency}</td>
                    <td className="p-5 align-top text-stone-600">{row.fullTime}</td>
                    <td className="bg-accent-soft/50 p-5 align-top font-medium text-ink">{row.jgr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white to-transparent sm:hidden" aria-hidden="true" />
        </div>
      </Container>
    </section>
  );
}
