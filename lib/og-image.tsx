import { readFile } from "fs/promises";
import path from "path";
import { ImageResponse } from "next/og";

/**
 * One share image for every page: the Ascent mark, "JGR Talent", and
 * the tagline with its support line on ivory. Page files re-export the route config.
 */
export const OG_IMAGE_SIZE = { width: 1200, height: 630 };
export const OG_IMAGE_CONTENT_TYPE = "image/png";
export const OG_ALT = "JGR Talent. Hand off what's stuck. We run it alongside your team.";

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

export async function renderOgImage() {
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
          backgroundColor: "#FAF8F3",
          color: "#15161A",
          fontFamily: "Plus Jakarta Sans",
          padding: "88px 96px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <svg width="84" height="84" viewBox="0 0 64 64" fill="none">
            <line x1="14" y1="46" x2="32" y2="28" stroke="#79766D" strokeWidth="6" strokeLinecap="round" />
            <line x1="32" y1="28" x2="50" y2="14" stroke="#4536D9" strokeWidth="6" strokeLinecap="round" />
            <circle cx="14" cy="46" r="6" fill="#79766D" />
            <circle cx="32" cy="28" r="7.5" fill="#454339" />
            <circle cx="50" cy="14" r="9.5" fill="#4536D9" />
          </svg>
          <div style={{ display: "flex", marginLeft: 28, fontSize: 72, fontWeight: 700, letterSpacing: -1.5 }}>
            JGR Talent
          </div>
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 36,
            fontSize: 42,
            fontWeight: 500,
            letterSpacing: -0.6,
            color: "#454339",
          }}
        >
          {"Hand off what's stuck."}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 12,
            fontSize: 28,
            fontWeight: 400,
            letterSpacing: -0.3,
            color: "#79766D",
          }}
        >
          {"We run it alongside your team."}
        </div>
      </div>
    ),
    { ...OG_IMAGE_SIZE, fonts }
  );
}
