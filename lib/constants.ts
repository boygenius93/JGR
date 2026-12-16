export const SITE_NAME = "JGR Talent";
export const SITE_LEGAL_NAME = "Just Genius Recruiting";
export const SITE_SHORT_NAME = SITE_LEGAL_NAME;
// Prefer an explicit override (set NEXT_PUBLIC_SITE_URL once the custom domain
// is live). Otherwise fall back to the domain Vercel actually deployed this
// build to, so absolute URLs (OG image, sitemap, canonical) never point at a
// domain that isn't serving the site, which is what makes social platforms
// abandon the OG image and scrape a fallback image from the page instead.
const VERCEL_PRODUCTION_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : undefined;

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  VERCEL_PRODUCTION_URL ??
  "https://www.jgrtalent.com";

export const TAGLINE = "Hand off what's stuck.";
export const TAGLINE_SUPPORT = "We run it alongside your team.";
export const TAGLINE_INLINE = `${TAGLINE} ${TAGLINE_SUPPORT}`;
export const DESCRIPTION =
  "Stuck on a critical hire? We run the search alongside your team. We work with your hiring managers, or next to your recruiter if you have one.";

export const CONTACT_EMAIL = process.env.CONTACT_EMAIL ?? "team@jgrtalent.com";
export const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL || "https://calendly.com/derek-jgrtalent/30min";

/** Route visitors through the branded booking page. */
export const PRIMARY_CTA_HREF = "/book";
export const PRIMARY_CTA_LABEL = "Book a Hiring Call";

export const LINKEDIN_URL =
  process.env.NEXT_PUBLIC_LINKEDIN_URL ||
  "https://www.linkedin.com/company/just-genius-recruiting-jgr";

export const NAV_LINKS = [
  { label: "Series A SaaS", href: "/series-a-saas" },
  { label: "Fractional Recruiting", href: "/fractional-recruiting" },
  { label: "Talent Projects", href: "/talent-projects" },
  { label: "Who We Help", href: "/who-we-help" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
] as const;
