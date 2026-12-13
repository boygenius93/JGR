import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { FAQAccordion, type FAQItem } from "@/components/FAQAccordion";

const FAQS: FAQItem[] = [
  {
    question: "What is fractional recruiting?",
    answer:
      "Dedicated, part-time recruiting support for agreed searches. We can work directly with your hiring managers or alongside your existing recruiter without adding permanent headcount.",
  },
  {
    question: "How is JGR different from a traditional recruiting agency?",
    answer:
      "A traditional placement agency typically introduces candidates and earns a fee if you hire one. With JGR, you pay for a defined scope of recruiting work. If your team can run interviews and close hires but needs a stronger pipeline, we can focus just on finding, engaging, and screening candidates against criteria we agree on together. If you need more support, we can run the full search or improve how your team interviews and makes decisions. Either way, you know what we’ll own and what it’ll cost upfront, and your team makes the final hiring decision.",
  },
  {
    question: "What’s the difference between Fractional Recruiting and a Talent Project?",
    answer:
      "Fractional Recruiting is an ongoing monthly partnership for companies with continuous hiring demand. Talent Projects are fixed-scope engagements for a specific problem, like setting up an ATS, building interview scorecards, or sourcing for one role. No ongoing commitment is required.",
  },
  {
    question: "Who do you work with?",
    answer:
      "We work with healthcare, healthtech, and SaaS companies (B2B and consumer) that need help covering a critical hire or a defined set of searches. We partner with founders, COOs, People leaders, and hiring managers, including teams that already have an in-house recruiter.",
  },
  {
    question: "What company stages do you work with?",
    answer:
      "Seed through Series B is our primary focus. We also work with teams outside that range when there is a well-defined hiring need we can own.",
  },
  {
    question: "What roles can you recruit for?",
    answer:
      "Clinical and healthcare operations, technical roles like engineering and product, GTM roles like sales and customer success, and G&A roles like people and finance.",
  },
  {
    question: "How long are engagements?",
    answer:
      "Foundation and Growth fractional partnerships start with a 90-day commitment. Embedded terms and fixed-scope Talent Project timelines are agreed separately.",
  },
  {
    question: "How many Embedded partnerships do you take on at once?",
    answer:
      "Just one. Embedded is close to a full-time commitment, so we take on one Embedded partnership at a time to make sure it gets the attention a real internal hire would.",
  },
  {
    question: "Can you help with one difficult search?",
    answer:
      "Yes. A Talent Sourcing Sprint ends with candidate presentation; your team runs interviews and offers. If you need us to run one search through offer support, we can scope that separately as a defined project.",
  },
  {
    question: "How does pricing work?",
    answer:
      "Every engagement is scoped around your hiring goals, complexity, seniority, and volume, so there isn’t a one-size number that fits every company. Let’s talk about what you’re building and we’ll recommend the right level of support and a price to match.",
  },
  {
    question: "What happens after I reach out?",
    answer:
      "If you book a call, you’re on the calendar, we’ll meet then. If you send a note through the contact form instead, we’ll follow up to schedule a call and see if Just Genius is a fit.",
  },
];

export function FAQ() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeader eyebrow="FAQ" heading="h1" title="Common questions." />
        <div className="mt-12 max-w-3xl">
          <FAQAccordion items={FAQS} />
        </div>
      </Container>
    </section>
  );
}
