"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { currentPrivacyChoices } from "@/lib/privacy-consent";

const PRODUCTION_HOSTS = new Set(["www.jgrtalent.com", "jgrtalent.com"]);

type ApolloTrackingFunctions = {
  sendPageVisitEvent?: (url: string) => Promise<void> | void;
  __jgrDeduped?: boolean;
};

declare global {
  interface Window {
    trackingFunctions?: ApolloTrackingFunctions;
    __jgrApolloWebsiteTracker?: boolean;
  }
}

function isProductionHost() {
  return PRODUCTION_HOSTS.has(window.location.hostname);
}

/**
 * Apollo's tracker records the first page load, then listens for clicks
 * and compares location.href on the next animation frame. Next.js client
 * navigation can update the URL after that frame, and back/forward
 * navigation is not a click. Record later App Router URL changes through
 * Apollo's page-visit sender, and drop a consecutive duplicate of the
 * same URL if the click listener already sent it.
 */
function dedupeApolloPageVisits() {
  const tracking = window.trackingFunctions;
  if (!tracking || typeof tracking.sendPageVisitEvent !== "function" || tracking.__jgrDeduped) {
    return tracking;
  }

  const original = tracking.sendPageVisitEvent.bind(tracking);
  let lastUrl: string | null = null;
  tracking.sendPageVisitEvent = async (url: string) => {
    if (url === lastUrl) return;
    lastUrl = url;
    return original(url);
  };
  tracking.__jgrDeduped = true;
  return tracking;
}

function sendApolloPageVisit(url: string) {
  const tracking = dedupeApolloPageVisits();
  if (!tracking || typeof tracking.sendPageVisitEvent !== "function") return false;
  void tracking.sendPageVisitEvent(url);
  return true;
}

export function ApolloRouteTracker() {
  const pathname = usePathname();
  const search = useSearchParams().toString();
  const isFirstLoad = useRef(true);

  useEffect(() => {
    if (!isProductionHost()) return;
    if (!currentPrivacyChoices().advertising) return;

    let cancelled = false;
    let intervalId = 0;
    let timeoutId = 0;
    const sendVisit = !isFirstLoad.current;
    isFirstLoad.current = false;

    const tryTrack = () => {
      if (cancelled) return false;
      if (!window.trackingFunctions?.sendPageVisitEvent) return false;
      dedupeApolloPageVisits();
      if (sendVisit) sendApolloPageVisit(window.location.href);
      return true;
    };

    if (tryTrack()) return;

    intervalId = window.setInterval(() => {
      if (tryTrack()) {
        window.clearInterval(intervalId);
        window.clearTimeout(timeoutId);
      }
    }, 50);
    timeoutId = window.setTimeout(() => {
      window.clearInterval(intervalId);
    }, 8000);

    return () => {
      cancelled = true;
      window.clearInterval(intervalId);
      window.clearTimeout(timeoutId);
    };
  }, [pathname, search]);

  return null;
}
