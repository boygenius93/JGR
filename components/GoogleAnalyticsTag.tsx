import Script from "next/script";

const GA4_MEASUREMENT_ID_PATTERN = /^G-[A-Z0-9]+$/i;

/**
 * GA4 measurement ID from the public env var. Blank, malformed, or
 * placeholder values stay gated so no Google Analytics scripts load.
 */
function ga4MeasurementId(): string | null {
  const raw = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID?.trim();
  if (!raw || !GA4_MEASUREMENT_ID_PATTERN.test(raw)) return null;
  return raw;
}

/**
 * Site-wide Google Analytics 4 tag. Loads only when
 * NEXT_PUBLIC_GA4_MEASUREMENT_ID is a valid G- measurement ID.
 * Booked-call events fire from AnalyticsListener after gtag is available.
 */
export function GoogleAnalyticsTag() {
  const measurementId = ga4MeasurementId();
  if (!measurementId) return null;

  const initScript = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${measurementId}');
`;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {initScript}
      </Script>
    </>
  );
}
