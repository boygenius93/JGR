import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Reveal, Stagger } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { TestimonialCard } from "@/components/TestimonialCard";
import { PRIMARY_CTA_HREF, PRIMARY_CTA_LABEL } from "@/lib/constants";
import { TESTIMONIALS } from "@/lib/testimonials-data";

const HOME_TESTIMONIALS = TESTIMONIALS.filter(
  (testimonial) =>
    testimonial.name !== "Sav Cole, MS, MBA, LMFT" &&
    testimonial.name !== "Donesha Gipson",
);

export function Testimonials() {
  return (
    <section className="bg-ivory py-16 sm:py-24">
      <Container>
        {/*
          PROOF BLOCK: DISABLED. Enable only after Derek supplies approved client material.
          ## H2: What clients say about working with JGR Talent
          [CLIENT RESULT: needs Derek's approved proof]
          [CLIENT QUOTE: needs Derek's approved proof]
          [CLIENT LOGOS: optional, only with permission]
        */}
        <Reveal>
          <SectionHeader
            title="What people who&rsquo;ve worked with Derek say."
            description="Feedback from hiring managers, recruiting leaders and colleagues Derek has worked with directly."
          />
        </Reveal>
        <Stagger className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {HOME_TESTIMONIALS.map((testimonial) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} />
          ))}
        </Stagger>
        <div className="mt-10">
          <Button href={PRIMARY_CTA_HREF} size="lg" trackId="testimonials_book_hiring_call">
            {PRIMARY_CTA_LABEL}
          </Button>
        </div>
      </Container>
    </section>
  );
}
