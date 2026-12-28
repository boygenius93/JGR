import {
  gaConsentState,
  type EffectivePrivacyChoices,
} from "@/lib/privacy-consent";

const GA4_MEASUREMENT_ID_PATTERN = /^G-[A-Z0-9]+$/i;

/**
 * GA4 measurement ID from the public env var. Blank, malformed, or
 * placeholder values stay gated so no Google Analytics scripts load.
 */
export function ga4MeasurementId(): string | null {
  const raw = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID?.trim();
  if (!raw || !GA4_MEASUREMENT_ID_PATTERN.test(raw)) return null;
  return raw;
}

function ensureGtag() {
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag() {
      // gtag.js expects the Arguments object, not a rest array.
      window.dataLayer?.push(arguments);
    };
  }
}

/**
 * Load GA4 only after the visitor's analytics choice is known.
 * Consent Mode v2 defaults are set before gtag.js is requested.
 */
export function loadGoogleAnalytics(choices: EffectivePrivacyChoices) {
  const measurementId = ga4MeasurementId();
  if (!measurementId) return;

  ensureGtag();
  const consent = gaConsentState(choices);

  if (!choices.analytics) {
    if (window.__jgrGaLoaded) {
      window.gtag?.("consent", "update", consent);
    }
    return;
  }

  if (window.__jgrGaLoaded) {
    window.gtag?.("consent", "update", consent);
    return;
  }

  window.gtag?.("consent", "default", consent);
  window.gtag?.("js", new Date());
  window.gtag?.("config", measurementId);

  const script = document.createElement("script");
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  script.async = true;
  script.dataset.jgrGa = "true";
  document.head.appendChild(script);
  window.__jgrGaLoaded = true;
}
