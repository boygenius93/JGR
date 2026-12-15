"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";
import { captureInquirySource } from "@/lib/inquiry-source";

function eventProps(help: string) {
  const source = captureInquirySource();
  const props: Record<string, string> = {
    page: window.location.pathname,
    help,
  };
  if (source.landingPage) props.landing_page = source.landingPage;
  if (source.source) props.utm_source = source.source;
  if (source.medium) props.utm_medium = source.medium;
  if (source.campaign) props.utm_campaign = source.campaign;
  if (source.referrerHost) props.referrer_host = source.referrerHost;
  return props;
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
      const el = (event.target as HTMLElement | null)?.closest<HTMLElement>("[data-track], a");
      if (!el) return;

      const anchor = el.closest("a");
      if (anchor) {
        try {
          const url = new URL(anchor.href, window.location.origin);
          if (url.origin === window.location.origin && url.pathname === "/book") {
            track("book_hiring_call_click", eventProps(url.searchParams.get("help") || "general"));
          }
        } catch {
          /* Ignore malformed hrefs. */
        }
      }

      const eventName = el.dataset.track;
      if (eventName) track(eventName);
    }

    function handleMessage(event: MessageEvent) {
      if (event.origin !== "https://calendly.com") return;
      const data = event.data as { event?: string } | null;
      if (!data || data.event !== "calendly.event_scheduled") return;
      const help = new URLSearchParams(window.location.search).get("help") || "general";
      track("booking_completed", eventProps(help));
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
