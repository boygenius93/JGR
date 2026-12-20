import { Container } from "@/components/Container";
import { Reveal, Stagger } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";

const CATEGORIES = [
  {
    title: "GTM",
    roles: ["Sales", "Customer Success", "Partnerships", "Marketing", "Revenue Operations"],
  },
  {
    title: "Technical",
    roles: ["Software Engineering", "AI / ML", "Data", "Technical Leadership"],
  },
  {
    title: "Product",
    roles: ["Product"],
  },
  {
    title: "G&A",
    roles: ["People", "Finance", "Operations", "Administrative Leadership"],
  },
  {
    title: "Clinical",
    roles: ["Clinical leadership", "Providers", "Care operations"],
  },
];

export function TalentExpertise() {
  return (
    <section className="bg-ivory-alt py-16 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Talent expertise"
            title="Recruiting across the teams that build and scale companies."
            description="Go-to-market, engineering, product, operations, finance and clinical roles for growing SaaS, healthcare and healthtech teams."
          />
        </Reveal>

        <div className="card-tint mt-10 rounded-lg border border-stone-200 bg-ivory p-7 sm:p-8">
          <Stagger className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-5">
            {CATEGORIES.map((category) => (
              <div key={category.title}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-accent">
                  {category.title}
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {category.roles.map((role) => (
                    <span key={role} className="rounded-full bg-stone-50 px-2.5 py-1 text-xs text-stone-600">
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </Stagger>
        </div>
      </Container>
    </section>
  );
}
