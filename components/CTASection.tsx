import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { Tagline } from "@/components/Tagline";
import { CONTACT_EMAIL, PRIMARY_CTA_HREF, PRIMARY_CTA_LABEL } from "@/lib/constants";

const SHARED_BODY =
  "Tell us what the hire needs to own and where the search is getting stuck. In 30 minutes, we’ll talk through what your team can own and where JGR Talent could help.";

export function CTASection({
  bookHref = PRIMARY_CTA_HREF,
  heading,
  body = SHARED_BODY,
  showBookButton = true,
}: {
  bookHref?: string;
  heading: string;
  body?: string;
  showBookButton?: boolean;
}) {
  return (
    <section id="contact-cta" className="bg-ink py-20 sm:py-28">
      <Reveal>
      <Container className="text-center">
        <Tagline tone="dark" align="center" />
        <h2 className="mx-auto mt-6 max-w-2xl text-3xl leading-[1.1] text-ivory sm:text-4xl lg:text-[2.75rem]">
          {heading}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-stone-300">
          {body}
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          {showBookButton ? (
            <Button href={bookHref} variant="inverse" size="lg" trackId="final_cta_book_hiring_call">
              {PRIMARY_CTA_LABEL}
            </Button>
          ) : null}
          <Button href={`mailto:${CONTACT_EMAIL}`} variant="inverse-outline" size="lg" trackId="final_cta_email">
            Email the Team
          </Button>
        </div>
      </Container>
      </Reveal>
    </section>
  );
}
