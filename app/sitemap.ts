import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { BRIEF_PATH, HIRING_BRIEF_ISSUES } from "@/lib/hiring-brief";

const PUBLIC_ROUTES = [
  "/",
  "/series-a-saas",
  "/fractional-recruiting",
  "/fractional-recruiting/healthcare",
  "/talent-projects",
  "/talent-projects/sourcing-sprint",
  "/talent-projects/recruiting-audit",
  "/ai-talent-engineering",
  "/resources",
  "/who-we-help",
  "/about",
  "/partners",
  "/faq",
  "/contact",
  "/book",
  "/resources/recruiting-partnership",
  "/resources/first-sales-hire",
  "/resources/when-to-hire-a-fractional-recruiter",
  "/resources/how-to-audit-your-recruiting-process",
  BRIEF_PATH,
  ...HIRING_BRIEF_ISSUES.map((issue) => issue.path),
  "/privacy",
];

// W3C content-change dates in America/New_York, not the build time.
// Each lastmod is the latest substantive copy or page-content commit for that
// route. Site-wide schema, tracking tags, and motion-only edits do not bump it.
const LAST_MODIFIED: Record<string, string> = {
  "/": "2026-12-20",
  "/series-a-saas": "2026-12-20",
  "/fractional-recruiting": "2026-12-20",
  "/fractional-recruiting/healthcare": "2026-12-20",
  "/talent-projects": "2026-12-29",
  "/talent-projects/sourcing-sprint": "2026-12-20",
  "/talent-projects/recruiting-audit": "2026-12-29",
  "/ai-talent-engineering": "2027-01-01",
  "/resources": "2026-12-29",
  "/who-we-help": "2026-12-18",
  "/about": "2026-12-18",
  "/partners": "2026-12-19",
  "/faq": "2026-12-20",
  "/contact": "2026-12-18",
  "/book": "2026-12-18",
  "/resources/recruiting-partnership": "2026-12-20",
  "/resources/first-sales-hire": "2026-12-16",
  "/resources/when-to-hire-a-fractional-recruiter": "2026-12-20",
  "/resources/how-to-audit-your-recruiting-process": "2026-12-29",
  [BRIEF_PATH]: "2027-01-20",
  ...Object.fromEntries(HIRING_BRIEF_ISSUES.map((issue) => [issue.path, issue.publishedDate])),
  "/privacy": "2026-12-28",
};

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_ROUTES.map((route) => {
    const lastModified = LAST_MODIFIED[route];
    if (!lastModified) throw new Error(`Missing sitemap lastmod for ${route}`);
    return { url: new URL(route, SITE_URL).href, lastModified };
  });
}
