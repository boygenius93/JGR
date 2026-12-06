import Image from "next/image";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { CONTACT_EMAIL, LINKEDIN_URL } from "@/lib/constants";

export function AboutDerek() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,320px)_1fr]">
          <div className="relative mx-auto aspect-square w-56 overflow-hidden rounded-full border border-stone-200 bg-ivory-alt lg:mx-0 lg:w-full">
            <Image
              src="/images/derek.jpg"
              alt="Derek, a co-founder of Just Genius"
              fill
              sizes="(min-width: 1024px) 320px, 224px"
              className="object-cover"
              priority
            />
          </div>

          <div>
            <p className="eyebrow">About</p>
            <h2 className="mt-4 text-3xl leading-[1.1] text-ink sm:text-4xl">
              Hi, I&rsquo;m Derek.
            </h2>
            <div className="mt-6 max-w-2xl space-y-5 text-lg leading-relaxed text-stone-600">
              <p>
                I&rsquo;ve spent 6+ years recruiting from inside growing healthcare
                and technology companies, hiring across clinical, technical, GTM, and
                G&amp;A functions.
              </p>
              <p>
                I&rsquo;m one of the co-founders of Just Genius. We started it to give
                growing teams experienced recruiting help for the work they
                can&rsquo;t cover right now, whether that means running one search
                or working alongside their recruiter.
              </p>
              <p>
                I believe great recruiting is less about sending the most resumes
                and more about understanding the business, finding the right
                people, and creating a hiring process that actually works.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Button href={`mailto:${CONTACT_EMAIL}`} variant="secondary" trackId="about_connect_derek">
                Get in Touch
              </Button>
              {LINKEDIN_URL ? (
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="about_linkedin"
                  className="text-sm font-medium text-stone-600 hover:text-ink"
                >
                  Connect on LinkedIn
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
