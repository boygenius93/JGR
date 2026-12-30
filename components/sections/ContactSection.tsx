import Link from "next/link";
import { Container } from "@/components/Container";
import { SectionHeader } from "@/components/SectionHeader";
import { ContactForm } from "@/components/ContactForm";
import { HiringBriefQuietLine } from "@/components/HiringBriefQuietLine";
import { Button } from "@/components/Button";
import { PRIMARY_CTA_HREF, PRIMARY_CTA_LABEL } from "@/lib/constants";

export function ContactSection() {
  return (
    <section id="contact" className="bg-ivory-alt py-16 sm:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <SectionHeader
              eyebrow="Contact"
              heading="h1"
              title="Prefer to write first? Tell us about the hire."
              description="Bring one priority role or a hiring bottleneck. We'll talk through what your team can keep, what JGR Talent could take on, and whether outside help makes sense."
            />
            <Button href={PRIMARY_CTA_HREF} size="lg" className="mt-8" trackId="contact_book_call">
              {PRIMARY_CTA_LABEL}
            </Button>
          </div>
          <div>
            <h2 className="mb-6 text-base font-semibold text-ink">Send a note</h2>
            <ContactForm />
            <HiringBriefQuietLine content="contact" className="mt-6" />
            <p className="mt-6 text-sm leading-relaxed text-stone-600">
              Looking for a role?{" "}
              <Link href="/candidates" className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dim" data-track="contact_talent_network">
                Join the JGR Talent Network
              </Link>
              .
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
