import { renderOgImage, OG_IMAGE_SIZE, OG_IMAGE_CONTENT_TYPE } from "@/lib/og-image";

export const runtime = "nodejs";
export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;
export const alt = "JGR Talent (Just Genius Recruiting)";

export default function OpengraphImage() {
  return renderOgImage({
    eyebrow: "Fractional Recruiting",
    title: "Fractional recruiting for priority hires",
    description:
      "Foundational and Growth partnerships for growing SaaS teams. 90-day initial commitment.",
  });
}
