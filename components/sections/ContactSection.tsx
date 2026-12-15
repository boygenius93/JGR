import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { ContactForm } from "@/components/ContactForm";
import { Button } from "@/components/Button";
import { PRIMARY_CTA_HREF, PRIMARY_CTA_LABEL } from "@/lib/constants";

export function ContactSection() {
  return (
    <section id="contact" className="bg-ivory-alt py-16 sm:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <SectionHeader
              eyebrow="Get Started"
              heading="h1"
              title="Bring one hiring priority."
              description="Bring one priority role or a hiring bottleneck. We'll talk through what your team can keep, what JGR Talent could take on, and whether outside help makes sense."
            />
            <Button href={PRIMARY_CTA_HREF} size="lg" className="mt-8" trackId="contact_book_call">
              {PRIMARY_CTA_LABEL}
            </Button>
          </div>
          <div>
            <div className="mb-6">
              <h2 className="text-base font-semibold text-ink">Prefer to write first?</h2>
            </div>
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
