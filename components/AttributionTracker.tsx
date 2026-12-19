"use client";

import { useLayoutEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { appendActiveUtms, captureUtmsFromLocation, isCalendlyUrl } from "@/lib/attribution";

function pathName(url: URL): string {
  if (url.pathname.length > 1 && url.pathname.endsWith("/")) return url.pathname.slice(0, -1);
  return url.pathname;
}

/** Put the session's tags on Calendly embeds and outbound links already in the DOM. */
function forwardCalendlyUtms() {
  document.querySelectorAll("iframe[src*='calendly.com/'], a[href*='calendly.com/']").forEach((node) => {
    if (node instanceof HTMLIFrameElement && node.src) {
      const next = appendActiveUtms(node.src);
      if (next !== node.src) node.src = next;
      return;
    }
    if (node instanceof HTMLAnchorElement && node.href) {
      const next = appendActiveUtms(node.href);
      if (next !== node.href) node.href = next;
    }
  });
}

/**
 * Remembers utm_* tags for the tab and carries them onto /book and Calendly.
 * Click handling is on the capture phase so Next.js Link sees defaultPrevented
 * and does not navigate to the original href without the tags.
 */
export function AttributionTracker() {
  const pathname = usePathname() || "/";
  const search = useSearchParams().toString();
  const router = useRouter();

  useLayoutEffect(() => {
    captureUtmsFromLocation();
    forwardCalendlyUtms();
  }, [pathname, search]);

  useLayoutEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a");
      if (!anchor || anchor.hasAttribute("download")) return;

      try {
        const url = new URL(anchor.href, window.location.href);
        const booking = url.origin === window.location.origin && pathName(url) === "/book";
        const calendly = isCalendlyUrl(url.href);
        if (!booking && !calendly) return;

        captureUtmsFromLocation();
        const decorated = appendActiveUtms(url.href);
        if (decorated === url.href) return;

        const openElsewhere =
          anchor.target === "_blank" ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey;
        if (calendly || openElsewhere) {
          anchor.href = decorated;
          return;
        }

        const next = new URL(decorated);
        event.preventDefault();
        router.push(`${next.pathname}${next.search}${next.hash}`);
      } catch {
        // Leave the browser's original navigation alone.
      }
    }

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  return null;
}
