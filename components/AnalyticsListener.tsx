"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";
import { UTM_KEYS, effectiveUtms, isCalendlyUrl, type UtmParams } from "@/lib/attribution";
import { captureInquirySource } from "@/lib/inquiry-source";

const GA4_MEASUREMENT_ID_PATTERN = /^G-[A-Z0-9]+$/i;

/**
 * GA4 measurement ID from the public env var. Blank, malformed, or
 * placeholder values stay gated so booked-call events do not fire.
 */
function ga4MeasurementId(): string | null {
  const raw = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID?.trim();
  if (!raw || !GA4_MEASUREMENT_ID_PATTERN.test(raw)) return null;
  return raw;
}

// Set only when Google Ads launches. Example: "AW-XXXXXXXXX/AbCdEfGhIj"
const GOOGLE_ADS_BOOKED_CALL_SEND_TO: string | null = null;

const BOOKING_DEDUPE_MS = 5000;
let lastBookingAt = 0;

declare global {
  interface Window {
    lintrk?: (action: "track", data: { conversion_id: number }) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

function trackSafe(name: string, properties?: Record<string, string>) {
  try {
    track(name, properties);
  } catch {
    // Analytics must never block a click or a booking.
  }
}

function utmProps(utms: UtmParams): Record<string, string> {
  const props: Record<string, string> = {};
  for (const key of UTM_KEYS) {
    const value = utms[key];
    if (value) props[key] = value;
  }
  return props;
}

function contextProps(help: string): Record<string, string> {
  const source = captureInquirySource();
  const props: Record<string, string> = {
    page: window.location.pathname,
    help,
  };
  if (source.landingPage) props.landing_page = source.landingPage;
  if (source.referrerHost) props.referrer_host = source.referrerHost;
  return { ...props, ...utmProps(effectiveUtms()) };
}

/** utm_source, then referrer host, then direct. Never a full referrer URL. */
function bookingSource(): string {
  const utmSource = effectiveUtms().utm_source;
  if (utmSource) return utmSource;
  const referrerHost = captureInquirySource().referrerHost;
  if (referrerHost) return referrerHost;
  return "direct";
}

/**
 * LinkedIn Campaign Manager conversion ID. Unset, blank, or non-numeric
 * values stay gated so lintrk does not fire until a real ID is supplied.
 */
function linkedInBookedCallConversionId(): number | null {
  const raw = process.env.NEXT_PUBLIC_LINKEDIN_BOOKED_CALL_CONVERSION_ID;
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!/^[1-9]\d*$/.test(trimmed)) return null;
  const parsed = Number(trimmed);
  return Number.isSafeInteger(parsed) ? parsed : null;
}

function trackLinkedInBookedCall() {
  const conversionId = linkedInBookedCallConversionId();
  if (!conversionId || typeof window.lintrk !== "function") return;
  try {
    window.lintrk("track", { conversion_id: conversionId });
  } catch {
    // Conversion pixels must never block a booking.
  }
}

function trackGa4BookedCall(source: string) {
  if (!ga4MeasurementId() || typeof window.gtag !== "function") return;
  try {
    window.gtag("event", "generate_lead", {
      lead_source: source,
      method: "calendly",
      page_path: window.location.pathname,
    });
    window.gtag("event", "booked_discovery_call", {
      lead_source: source,
      method: "calendly",
      page_path: window.location.pathname,
    });
  } catch {
    // Conversion pixels must never block a booking.
  }
}

function trackGoogleAdsBookedCall() {
  // Leave gated until Google Ads launches and a conversion action exists.
  // if (GOOGLE_ADS_BOOKED_CALL_SEND_TO && typeof window.gtag === "function") {
  //   window.gtag("event", "conversion", { send_to: GOOGLE_ADS_BOOKED_CALL_SEND_TO });
  // }
}

function ctaLocation(target: Element, anchor: HTMLElement, fallback: string): string {
  const tracked = target.closest<HTMLElement>("[data-track]") ?? anchor.closest<HTMLElement>("[data-track]");
  if (tracked?.dataset.track) return tracked.dataset.track;
  if (anchor.closest("footer")) return "footer";
  return fallback;
}

function pathName(url: URL): string {
  if (url.pathname.length > 1 && url.pathname.endsWith("/")) return url.pathname.slice(0, -1);
  return url.pathname;
}

/**
 * Booking clicks and completed Calendly bookings.
 * Book a Hiring Call links are detected from their /book href so every
 * label on the site is covered. A completed booking comes from Calendly's
 * calendly.event_scheduled postMessage. No extra analytics vendor.
 */
export function AnalyticsListener() {
  useEffect(() => {
    captureInquirySource();

    function handleClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const el = target.closest<HTMLElement>("[data-track], a");
      if (!el) return;

      const anchor = el.closest("a");
      if (anchor) {
        try {
          const url = new URL(anchor.href, window.location.origin);
          const sameOrigin = url.origin === window.location.origin;
          const path = pathName(url);
          if (sameOrigin && path === "/book") {
            trackSafe("book_hiring_call_click", {
              source_page: window.location.pathname,
              cta_location: ctaLocation(target, anchor, "book_link"),
              ...contextProps(url.searchParams.get("help") || "general"),
            });
          } else if (isCalendlyUrl(url.href)) {
            const help = new URLSearchParams(window.location.search).get("help") || "general";
            trackSafe("book_hiring_call_click", {
              source_page: window.location.pathname,
              cta_location: ctaLocation(target, anchor, "calendly"),
              ...contextProps(help),
            });
          } else if (sameOrigin && path === "/candidates") {
            trackSafe("talent_network_click", {
              source_page: window.location.pathname,
              cta_location: ctaLocation(target, anchor, "talent_network_link"),
              ...utmProps(effectiveUtms()),
            });
          }
        } catch {
          // Ignore malformed hrefs.
        }
      }

      const eventName = el.dataset.track;
      if (eventName) trackSafe(eventName);
    }

    function handleMessage(event: MessageEvent) {
      if (event.origin !== "https://calendly.com") return;
      const data = event.data as { event?: string } | null;
      if (!data || data.event !== "calendly.event_scheduled") return;

      // Guard against a duplicate postMessage for the same booking.
      const now = Date.now();
      if (now - lastBookingAt < BOOKING_DEDUPE_MS) return;
      lastBookingAt = now;

      const help = new URLSearchParams(window.location.search).get("help") || "general";
      const completed = contextProps(help);
      const source = bookingSource();

      // Keep booking_completed for historical Vercel reporting.
      trackSafe("booking_completed", completed);
      // Cross-channel name. Drop this call if reporting should keep one Vercel event.
      trackSafe("booked_call", { source, ...completed });

      trackLinkedInBookedCall();
      trackGa4BookedCall(source);
      trackGoogleAdsBookedCall();
    }

    document.addEventListener("click", handleClick);
    window.addEventListener("message", handleMessage);
    return () => {
      document.removeEventListener("click", handleClick);
      window.removeEventListener("message", handleMessage);
    };
  }, []);

  return null;
}
