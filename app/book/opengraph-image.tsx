import { renderOgImage, OG_IMAGE_SIZE, OG_IMAGE_CONTENT_TYPE } from "@/lib/og-image";

export const runtime = "nodejs";
export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;
export const alt = "JGR Talent (Just Genius Recruiting)";

export default function OpengraphImage() {
  return renderOgImage({
    eyebrow: "Book a hiring call",
    title: "Hand off what's stuck.",
    description: "Book a 30-minute call with Derek Johnson to talk through a hiring priority.",
  });
}
