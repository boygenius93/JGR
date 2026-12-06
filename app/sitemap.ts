import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";

const PUBLIC_ROUTES = [
  "/",
  "/fractional-recruiting",
  "/fractional-recruiting/saas",
  "/fractional-recruiting/healthcare",
  "/talent-projects",
  "/who-we-help",
  "/about",
  "/faq",
  "/contact",
  "/resources/recruiting-partnership",
  "/resources/first-sales-hire",
  "/resources/when-to-hire-a-fractional-recruiter",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_ROUTES.map((route) => ({ url: new URL(route, SITE_URL).href }));
}
