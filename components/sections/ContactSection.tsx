import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { ContactForm } from "@/components/ContactForm";
import { Button } from "@/components/Button";
import { PRIMARY_CTA_HREF } from "@/lib/constants";

export function ContactSection() {
  return (
    <section id="contact" className="bg-ivory-alt py-20 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <SectionHeader
              eyebrow="Get Started"
              title="Bring one hiring priority."
              description="Bring one priority role or a hiring bottleneck. We’ll talk through what your team can keep, what JGR could take on, and whether outside help makes sense."
            />
            <Button href={PRIMARY_CTA_HREF} size="lg" className="mt-8" trackId="contact_book_call">
              Book a Hiring Call
            </Button>
          </div>
          <div>
            <div className="mb-6">
              <p className="text-sm font-semibold text-ink">Not ready to book a call yet?</p>
              <p className="mt-1.5 text-sm text-stone-600">
                Send a quick note instead. We want to hear from you even if you&rsquo;re not
                ready to move forward yet.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
