import { readFile } from "fs/promises";
import path from "path";
import { ImageResponse } from "next/og";

/**
 * Shared visual template for per-page Open Graph / Twitter card images.
 * Each app/**\/opengraph-image.tsx route file calls this with its own
 * eyebrow/title/description and re-exports the route-segment config
 * (runtime, size, contentType, alt) itself. Those exports are read
 * statically by Next.js from the route file, so they can't live here.
 */
export const OG_IMAGE_SIZE = { width: 1200, height: 630 };
export const OG_IMAGE_CONTENT_TYPE = "image/png";
export const OG_ALT = "JGR Talent (Just Genius Recruiting)";

let fontPromise: Promise<{ name: string; data: Buffer; weight: 400 | 700; style: "normal" }[]> | null =
  null;

function loadFonts() {
  if (!fontPromise) {
    const dir = path.join(process.cwd(), "lib/fonts");
    fontPromise = Promise.all([
      readFile(path.join(dir, "PlusJakartaSans-Regular.ttf")),
      readFile(path.join(dir, "PlusJakartaSans-Bold.ttf")),
    ]).then(([regular, bold]) => [
      { name: "Plus Jakarta Sans", data: regular, weight: 400 as const, style: "normal" as const },
      { name: "Plus Jakarta Sans", data: bold, weight: 700 as const, style: "normal" as const },
    ]);
  }
  return fontPromise;
}

export async function renderOgImage({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description: string;
}) {
  const fonts = await loadFonts();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#15161A",
          color: "#FAF8F3",
          fontFamily: "Plus Jakarta Sans",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, fontWeight: 700, letterSpacing: -0.4 }}>
          JGR Talent
        </div>
        {eyebrow ? (
          <div
            style={{
              display: "flex",
              marginTop: 36,
              fontSize: 22,
              color: "#C4B8FF",
              fontWeight: 700,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            {eyebrow}
          </div>
        ) : null}
        <div
          style={{
            display: "flex",
            marginTop: eyebrow ? 16 : 36,
            fontSize: 64,
            lineHeight: 1.08,
            fontWeight: 700,
            letterSpacing: -1.5,
            maxWidth: 980,
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 28,
            lineHeight: 1.35,
            color: "#DCD9D0",
            fontWeight: 400,
            maxWidth: 920,
          }}
        >
          {description}
        </div>
      </div>
    ),
    { ...OG_IMAGE_SIZE, fonts }
  );
}
