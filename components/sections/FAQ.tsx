import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { FAQAccordion, type FAQItem } from "@/components/FAQAccordion";

const FAQS: FAQItem[] = [
  {
    question: "Who runs this day to day?",
    answer:
      "We do, with your founders, hiring managers and recruiters. We work inside your applicant tracking system, or help you set one up if you don't have one. We agree up front on who owns each step, and your team makes the hiring decision.",
  },
  {
    question: "We already have a recruiter. Can you still help?",
    answer:
      "Yes. Your recruiter keeps the searches they own, and we take the one nobody can cover. We agree on the handoff up front, we work in your system, and your team keeps the hiring decision.",
  },
  {
    question: "Can we bring you in for just one search or a short sprint?",
    answer:
      "Yes. The Sourcing Sprint covers one role over 2 weeks and ends with a calibrated candidate slate. Your team runs interviews and offers. Live recruiter screening can be added when you want the initial phone screens included. If you want us to run one search through offer support, we can scope that separately as a defined project.",
  },
  {
    question: "How does pricing work?",
    answer:
      "You pay for the recruiting work itself, scoped up front. The Sourcing Sprint and talent projects like the Recruiting Audit are a fixed fee. Fractional Partnerships are a monthly fee and start with a 90-day commitment. We agree on the scope and fee with you before work starts, and we'll walk you through it on the call.",
  },
  {
    question: "Do you charge per hire?",
    answer:
      "No. The fee covers the recruiting work we agree on, and it stays the same whether or not you make a hire.",
  },
  {
    question: "How long are engagements?",
    answer:
      "A Sourcing Sprint runs 2 weeks. Foundational and Growth fractional partnerships start with a 90-day commitment. Talent project timelines are agreed when we scope the work.",
  },
  {
    question: "What does our team still own?",
    answer:
      "The hiring decision, always. You run interviews and decide who gets the offer, unless we agree otherwise. You also keep the scorecards, process and market intel we build together.",
  },
  {
    question: "How do weekly pipeline updates work?",
    answer:
      "Weekly pipeline updates run asynchronously inside your ATS with a concise summary of movement, slates, and blockers, and live syncs stay available whenever we need to calibrate on a role, review finalists, or unblock a decision.",
  },
  {
    question: "What is fractional recruiting?",
    answer:
      "Part-time recruiting for the searches we agree to own. We work with your founders, hiring managers and recruiters. No new full-time seat required.",
  },
  {
    question: "How is JGR Talent different from a traditional recruiting agency?",
    answer:
      "A traditional placement agency typically introduces candidates and earns a fee if you hire one. With JGR Talent, if your team can run interviews and close hires but needs a stronger pipeline, we can focus on finding, engaging and screening candidates against criteria we agree on together. If you need more support, we can run the full search or improve how your team interviews and makes decisions. Either way, you know what we'll own and what it will cost before we start, and your team makes the final hiring decision.",
  },
  {
    question: "What's the difference between a Fractional Partnership and a Talent Project?",
    answer:
      "A Fractional Partnership is ongoing monthly recruiting support for companies with continuous hiring demand, starting with a 90-day commitment. Talent Projects are fixed-scope engagements for a specific problem, like a Sourcing Sprint for one role, a Recruiting Audit, or setting up an ATS. No ongoing commitment is required.",
  },
  {
    question: "Who do you work with?",
    answer:
      "Founders and CEOs, and the hiring managers, People leads and COOs running a search between the rest of their work. Healthcare and healthtech teams. Teams that already have a recruiter, when one approved search still has no one on it.",
  },
  {
    question: "What company stages do you work with?",
    answer:
      "Most of our work is with Series A B2B SaaS teams of 15 to 75 people. We take earlier and later-stage teams when the hiring need is clear and we can own it.",
  },
  {
    question: "What roles can you recruit for?",
    answer:
      "Go-to-market roles like sales and customer success, technical roles like engineering and product, G&A roles like operations, people and finance, and clinical and healthcare operations.",
  },
  {
    question: "What happens after I reach out?",
    answer:
      "If you book a call, you're on the calendar, and we'll meet then. If you send a note through the contact form instead, we'll follow up to schedule a call and see if JGR Talent is a fit.",
  },
  {
    question: "What happens on the call?",
    answer:
      "On the call, you'll talk with the JGR Talent team about one role or bottleneck. We'll ask what the hire needs to own and where the search is stuck, and tell you honestly whether outside help makes sense. If it's a fit, we'll send a written scope and fee after the call.",
  },
  {
    question: "I'm looking for a job. How do I get on your radar?",
    answer:
      "Join the JGR Talent Network. Tell us what you want to do next. If a client role looks like a fit, we may reach out.",
  },
];

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export function FAQ() {
  return (
    <section className="py-16 sm:py-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }} />
      <Container>
        <SectionHeader eyebrow="FAQ" heading="h1" title="Common questions." entrance />
        <Reveal className="mt-12 max-w-3xl">
          <FAQAccordion items={FAQS} />
        </Reveal>
      </Container>
    </section>
  );
}
