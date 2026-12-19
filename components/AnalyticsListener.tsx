"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";
import { UTM_KEYS, effectiveUtms, isCalendlyUrl, type UtmParams } from "@/lib/attribution";
import { captureInquirySource } from "@/lib/inquiry-source";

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
      const help = new URLSearchParams(window.location.search).get("help") || "general";
      trackSafe("booking_completed", contextProps(help));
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
