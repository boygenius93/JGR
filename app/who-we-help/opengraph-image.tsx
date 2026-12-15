import { renderOgImage, OG_IMAGE_SIZE, OG_IMAGE_CONTENT_TYPE } from "@/lib/og-image";

export const runtime = "nodejs";
export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;
export const alt = "JGR Talent (Just Genius Recruiting)";

export default function OpengraphImage() {
  return renderOgImage({
    eyebrow: "Who We Help",
    title: "Recruiting that works alongside your team.",
    description: "Series A B2B SaaS teams of 15–60 people are where we do our best work.",
  });
}
