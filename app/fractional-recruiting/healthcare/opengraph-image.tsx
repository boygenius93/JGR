import { renderOgImage, OG_IMAGE_SIZE, OG_IMAGE_CONTENT_TYPE, OG_ALT } from "@/lib/og-image";

export const runtime = "nodejs";
export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;
export const alt = OG_ALT;

export default function OpengraphImage() {
  return renderOgImage();
}
