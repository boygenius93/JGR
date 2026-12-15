import { renderOgImage, OG_IMAGE_SIZE, OG_IMAGE_CONTENT_TYPE } from "@/lib/og-image";

export const runtime = "nodejs";
export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;
export const alt = "JGR Talent (Just Genius Recruiting)";

export default function OpengraphImage() {
  return renderOgImage({
    eyebrow: "Talent Projects",
    title: "Fix one part of how your team hires.",
    description:
      "Fixed-scope talent projects: a Sourcing Sprint, a Recruiting Audit, ATS setup, interview design and scorecards.",
  });
}
