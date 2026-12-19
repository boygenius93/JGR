import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { BRIEF_PATH } from "@/lib/hiring-brief";

const PUBLIC_ROUTES = [
  "/",
  "/series-a-saas",
  "/fractional-recruiting",
  "/fractional-recruiting/healthcare",
  "/talent-projects",
  "/talent-projects/sourcing-sprint",
  "/talent-projects/recruiting-audit",
  "/who-we-help",
  "/about",
  "/partners",
  "/faq",
  "/contact",
  "/book",
  "/resources/recruiting-partnership",
  "/resources/first-sales-hire",
  "/resources/when-to-hire-a-fractional-recruiter",
  BRIEF_PATH,
  "/privacy",
];

// W3C content-change dates, not the build time. 2026-12-16 is the date this
// branch replaces the company graph rendered on every listed URL. Inner pages
// also gain breadcrumb markup, and title or description edits use that date.
const LAST_MODIFIED: Record<string, string> = {
  "/": "2026-12-16",
  "/series-a-saas": "2026-12-16",
  "/fractional-recruiting": "2026-12-16",
  "/fractional-recruiting/healthcare": "2026-12-16",
  "/talent-projects": "2026-12-16",
  "/talent-projects/sourcing-sprint": "2026-12-16",
  "/talent-projects/recruiting-audit": "2026-12-16",
  "/who-we-help": "2026-12-16",
  "/about": "2026-12-16",
  "/partners": "2026-12-19",
  "/faq": "2026-12-16",
  "/contact": "2026-12-16",
  "/book": "2026-12-16",
  "/resources/recruiting-partnership": "2026-12-16",
  "/resources/first-sales-hire": "2026-12-16",
  "/resources/when-to-hire-a-fractional-recruiter": "2026-12-16",
  [BRIEF_PATH]: "2026-12-16",
  "/privacy": "2026-12-16",
};

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_ROUTES.map((route) => {
    const lastModified = LAST_MODIFIED[route];
    if (!lastModified) throw new Error(`Missing sitemap lastmod for ${route}`);
    return { url: new URL(route, SITE_URL).href, lastModified };
  });
}
