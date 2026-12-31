import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/constants";

/**
 * Builds page-level metadata (title, canonical, Open Graph, Twitter card)
 * for a route. Each page must call this explicitly — Next.js does not deep
 * merge nested metadata objects like `openGraph` across route segments, so
 * a subpage that only sets `title` would otherwise inherit the root
 * layout's Open Graph title/URL and canonical, which point at the
 * homepage. `title` is passed as a plain string so the root layout's
 * `%s | JGR Talent` template still applies. Set `exactTitle` when the
 * document title, og:title, and twitter:title must be that string with
 * no site-name suffix.
 *
 * Share images are the approved static PNGs. Do not add twitter:site or
 * twitter:creator. JGR Talent has no X account.
 */
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

export const DEFAULT_SHARE_IMAGE = {
  url: "/og/default.png",
  width: OG_IMAGE_WIDTH,
  height: OG_IMAGE_HEIGHT,
  alt: "JGR Talent. Hand off what's stuck. We run it alongside your team.",
} as const;

const SERIES_A_SHARE_IMAGE = {
  url: "/og/series-a-saas.png",
  width: OG_IMAGE_WIDTH,
  height: OG_IMAGE_HEIGHT,
  alt: "JGR Talent. Series A SaaS. Stuck on a critical hire? We'll get the search moving.",
} as const;

const HEALTHCARE_SHARE_IMAGE = {
  url: "/og/healthcare.png",
  width: OG_IMAGE_WIDTH,
  height: OG_IMAGE_HEIGHT,
  alt: "JGR Talent. Fractional recruiting for healthcare and healthtech teams.",
} as const;

function shareImageForPath(path: string) {
  if (path === "/series-a-saas") return SERIES_A_SHARE_IMAGE;
  if (path === "/fractional-recruiting/healthcare") return HEALTHCARE_SHARE_IMAGE;
  return DEFAULT_SHARE_IMAGE;
}

const AI_TALENT_SHARE_IMAGE = {
  url: "/og/ai-talent-engineering.png",
  width: OG_IMAGE_WIDTH,
  height: OG_IMAGE_HEIGHT,
  alt: "JGR Talent AI Talent Engineering walkthrough, shown with fictitious Acme Robotics sample data.",
} as const;

export function buildPageMetadata({
  title,
  description,
  path,
  type = "website",
  exactTitle = false,
  image,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  exactTitle?: boolean;
  image?: { url: string; width: number; height: number; alt: string };
}): Metadata {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const fullTitle = exactTitle ? title : `${title} | ${SITE_NAME}`;
  const shareImage =
    image ??
    (path === "/ai-talent-engineering" ? AI_TALENT_SHARE_IMAGE : shareImageForPath(path));
  return {
    title: exactTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url,
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [shareImage.url],
    },
  };
}
