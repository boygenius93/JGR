import { Container } from "@/components/Container";

const CAPABILITIES = [
  "Candidate sourcing and passive outreach",
  "Screening and candidate presentation",
  "Interview coordination and communication",
  "Recruiting strategy and role calibration",
  "Hiring-manager partnership",
  "Works inside your existing ATS and tools",
];

export function FractionalRecruiting() {
  return (
    <section id="fractional-recruiting" className="bg-ivory-alt py-20 sm:py-28">
      <Container>
        <p className="eyebrow">Fractional Recruiting</p>
        <h2 className="mt-6 max-w-2xl text-3xl leading-[1.1] text-ink sm:text-4xl lg:text-[2.75rem]">
          Experienced recruiting capacity, when you need it.
        </h2>

        <div className="mt-7 max-w-2xl space-y-4 text-lg leading-relaxed text-stone-600">
          <p>
            We take ownership of an agreed set of searches, working with your hiring
            managers and in your existing tools. If you already have a recruiter or
            People team, we define the handoff together so work isn&rsquo;t duplicated.
          </p>
          <p>
            We can run the agreed searches from role calibration through offer support.
            You can see the pipeline as it develops, and your team makes the hiring decisions.
          </p>
        </div>

        <ul className="mt-10 grid max-w-3xl grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
          {CAPABILITIES.map((item) => (
            <li key={item} className="flex items-start gap-3 text-stone-700">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
