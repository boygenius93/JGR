import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/Container";
import { BOOKING_URL, SITE_URL } from "@/lib/constants";
import { campaignTags } from "@/lib/campaign-tags";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { HiringBriefQuietLine } from "@/components/HiringBriefQuietLine";
import { buildPageMetadata } from "@/lib/metadata";
import { getTalentIntakeConfig } from "@/lib/talent-network";

export const metadata = buildPageMetadata({
  title: "Book a Hiring Call",
  description:
    "Book a 30-minute call with Derek or Simone at JGR Talent to talk through a hiring priority and where JGR Talent could help.",
  path: "/book",
});

type SearchParams = Record<string, string | string[] | undefined>;

function bookingCopy(help: SearchParams[string]) {
  switch (help) {
    case "search":
      return {
        heading: "Talk through your priority search.",
        detail: "In 30 minutes, we’ll talk through the role, where it’s getting stuck, and what JGR Talent could take off your team’s plate.",
      };
    case "sourcing":
      return {
        heading: "Tell us who you need to find.",
        detail: "In 30 minutes, we’ll talk through the role, what makes someone worth interviewing, and how JGR Talent could build your shortlist.",
      };
    case "operations":
      return {
        heading: "Tell us what’s slowing down hiring.",
        detail: "Bring one thing you’d like to fix, whether it’s your ATS, interviews or role scorecards. In 30 minutes, we’ll talk through what JGR Talent could take on as a project.",
      };
    case "healthcare":
      return {
        heading: "Tell us about the hire holding up your next step.",
        detail: "In 30 minutes, we’ll talk through the role, what it’s holding up, and how we’d run the search with your team.",
      };
    default:
      return {
        heading: "Bring one hiring priority.",
        detail: "In 30 minutes, we’ll talk through the role or bottleneck, what your team can own, and where JGR Talent could help.",
      };
  }
}

export default async function BookPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const query = await searchParams;
  const copy = bookingCopy(query.help);
  const tags = campaignTags({
    get: (key) => {
      const value = query[key];
      return Array.isArray(value) ? value[0] ?? null : value ?? null;
    },
  });
  const direct = new URL(BOOKING_URL);
  for (const [key, value] of tags) direct.searchParams.set(key, value);
  const calendar = new URL(direct);
  const contact = tags.size ? `/contact?${tags}` : "/contact";
  calendar.searchParams.set("embed_domain", new URL(SITE_URL).hostname);
  calendar.searchParams.set("embed_type", "Inline");
  calendar.searchParams.set("hide_event_type_details", "1");
  calendar.searchParams.set("primary_color", "4536d9");
  const talentNetwork = Boolean(getTalentIntakeConfig());

  return (
    <>
    <BreadcrumbJsonLd
      items={[
        { name: "Home", path: "/" },
        { name: "Book a Hiring Call", path: "/book" },
      ]}
    />
    <section className="py-10 sm:py-16 lg:py-20" aria-labelledby="booking-title">
      <Container className="grid gap-y-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-x-12 lg:gap-y-7">
        <header className="lg:col-start-1 lg:row-start-1">
          <p className="eyebrow hero-in">Book a hiring call</p>
          <h1 id="booking-title" className="hero-rise hero-d1 mt-4 max-w-md text-4xl leading-[1.08] sm:text-5xl xl:text-6xl">
            {copy.heading}
          </h1>
          <p className="hero-in hero-d2 mt-5 max-w-md text-base leading-relaxed text-stone-600 sm:text-lg">
            {copy.detail}
          </p>
          <p className="hero-in hero-d3 mt-4 max-w-md text-base leading-relaxed text-stone-600">
            You&rsquo;ll talk with Derek or Simone. We&rsquo;ll tell you honestly if outside help makes sense. If it does, you&rsquo;ll get a written scope and fee after the call.
          </p>
        </header>

        <section aria-labelledby="availability-title" className="-mx-4 min-w-0 rounded-2xl border border-stone-200 bg-ivory shadow-sm sm:mx-0 lg:col-start-2 lg:row-start-1 lg:row-span-2">
          <div className="border-b border-stone-200 px-4 py-5 sm:flex sm:items-center sm:justify-between sm:gap-4 sm:px-6">
            <div>
              <h2 id="availability-title" className="text-xl">Choose a time</h2>
              <p className="mt-1 text-sm text-stone-600">30-minute introductory call</p>
            </div>
            <a href={direct.href} className="mt-3 inline-block text-sm font-semibold text-accent underline underline-offset-4 sm:mt-0" data-track="booking_open_calendly">
              Open in Calendly
            </a>
          </div>
          <iframe
            src={calendar.href}
            title="Choose a time with Derek Johnson on Calendly"
            loading="lazy"
            className="block h-[775px] w-full border-0"
          />
          <div className="rounded-b-2xl border-t border-stone-200 px-4 py-4 sm:px-6">
            <HiringBriefQuietLine content="book" />
          </div>
        </section>

        <div className="hero-in hero-d4 self-start lg:col-start-1 lg:row-start-2">
          <div className="flex max-w-md items-center gap-4 rounded-2xl border border-stone-200 bg-ivory p-4">
            <Image src="/images/derek.jpg" alt="" width={56} height={56} className="h-14 w-14 shrink-0 rounded-full object-cover" />
            <div>
              <p className="font-semibold text-ink">Derek Johnson</p>
              <p className="mt-1 text-sm text-stone-600">Co-Founder &amp; CEO, JGR Talent</p>
            </div>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-stone-600">
            Prefer to start in writing?{" "}
            <Link href={contact} className="font-semibold text-accent underline underline-offset-4" data-track="booking_send_note">Send us a note</Link>.
          </p>
          {talentNetwork ? (
            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              Looking for a role?{" "}
              <Link href="/candidates" className="font-semibold text-accent underline underline-offset-4" data-track="booking_talent_network">
                Join the JGR Talent Network
              </Link>
            </p>
          ) : null}
        </div>
      </Container>
    </section>
    </>
  );
}
