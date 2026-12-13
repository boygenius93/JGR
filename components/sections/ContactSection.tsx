import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { ContactForm } from "@/components/ContactForm";
import { Button } from "@/components/Button";
import { PRIMARY_CTA_HREF } from "@/lib/constants";

export function ContactSection({ embeddedInquiry = false }: { embeddedInquiry?: boolean }) {
  return (
    <section id="contact" className="bg-ivory-alt py-20 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <SectionHeader
              eyebrow={embeddedInquiry ? "Embedded Recruiting" : "Get Started"}
              heading="h1"
              title={embeddedInquiry ? "Ask about embedded availability." : "Bring one hiring priority."}
              description={embeddedInquiry
                ? "We take on one embedded partnership at a time. Tell us when you need support and what you’d want JGR to own. We’ll confirm whether the timing could work before discussing a start date."
                : "Bring one priority role or a hiring bottleneck. We’ll talk through what your team can keep, what JGR could take on, and whether outside help makes sense."}
            />
            {!embeddedInquiry ? (
              <Button href={PRIMARY_CTA_HREF} size="lg" className="mt-8" trackId="contact_book_call">
                Book a Hiring Call
              </Button>
            ) : null}
          </div>
          <div>
            <div className="mb-6">
              <h2 className="text-base font-semibold text-ink">{embeddedInquiry ? "Tell us what you need covered" : "Not ready to book a call yet?"}</h2>
              <p className="mt-1.5 text-sm text-stone-600">
                {embeddedInquiry
                  ? "A target start date and the work you’d like to hand off are enough to get started."
                  : "Send a quick note instead. We want to hear from you even if you’re not ready to move forward yet."}
              </p>
            </div>
            <ContactForm embeddedInquiry={embeddedInquiry} />
          </div>
        </div>
      </Container>
    </section>
  );
}
