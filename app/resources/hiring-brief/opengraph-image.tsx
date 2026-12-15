import { renderOgImage, OG_IMAGE_SIZE, OG_IMAGE_CONTENT_TYPE } from "@/lib/og-image";

export const runtime = "nodejs";
export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;
export const alt = "JGR Talent (Just Genius Recruiting)";

export default function OpengraphImage() {
  return renderOgImage({
    eyebrow: "The Hiring Brief",
    title: "Hand off what's stuck.",
    description: "One hiring decision and one practical tool every other week, for leaders building teams in SaaS.",
  });
}
