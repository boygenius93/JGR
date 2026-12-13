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
        <h1 className="mt-6 max-w-2xl text-3xl leading-[1.1] text-ink sm:text-4xl lg:text-[2.75rem]">
          Fractional recruiting for priority hires
        </h1>

        <div className="mt-7 max-w-2xl space-y-4 text-lg leading-relaxed text-stone-600">
          <p>
            Hand us one priority search or a defined set of roles. We work with your hiring
            managers in the tools you already use. If you have an in-house recruiter,
            we agree on what stays with them and what we&rsquo;ll own.
          </p>
          <p>
            We can run the agreed searches from role calibration through offer support.
            If sourcing is the bottleneck, we can focus on building the pipeline while your
            team handles interviews and decisions. You pay for the work we agree to
            cover, with no per-hire placement fee.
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
