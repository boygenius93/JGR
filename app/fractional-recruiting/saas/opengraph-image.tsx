import { renderOgImage, OG_IMAGE_SIZE, OG_IMAGE_CONTENT_TYPE } from "@/lib/og-image";

export const runtime = "nodejs";
export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;

export default function OpengraphImage() {
  return renderOgImage({
    eyebrow: "Just Genius Recruiting",
    title: "Fractional recruiting for B2B SaaS teams",
    description: "One critical search or extra recruiting capacity alongside your team.",
  });
}
