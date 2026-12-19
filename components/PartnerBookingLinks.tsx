"use client";

import { useLayoutEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { effectiveUtms } from "@/lib/attribution";
import { partnerBookHref } from "@/lib/partner-booking";

function isBookLink(url: URL): boolean {
  if (url.origin !== window.location.origin) return false;
  const path = url.pathname.length > 1 && url.pathname.endsWith("/") ? url.pathname.slice(0, -1) : url.pathname;
  return path === "/book";
}

/**
 * Book a Hiring Call on /partners.
 * Incoming utm_* tags from the URL or this tab win.
 * An untagged visit uses the partner referral tags.
 * Applies to the page CTAs and the nav CTA while this page is open.
 */
export function PartnerBookingLinks() {
  const router = useRouter();
  const searchKey = useSearchParams().toString();

  useLayoutEffect(() => {
    const originals = new Map<HTMLAnchorElement, string>();

    function applyBookHrefs() {
      const incoming = effectiveUtms();
      document.querySelectorAll<HTMLAnchorElement>("a[href]").forEach((anchor) => {
        let url: URL;
        try {
          url = new URL(anchor.href, window.location.href);
        } catch {
          return;
        }
        if (!isBookLink(url)) return;
        if (!originals.has(anchor)) originals.set(anchor, anchor.href);
        const next = new URL(partnerBookHref(originals.get(anchor) || anchor.href, incoming), window.location.origin);
        if (anchor.href !== next.href) anchor.href = next.href;
      });
    }

    applyBookHrefs();
    const observer = new MutationObserver(applyBookHrefs);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      originals.forEach((href, anchor) => {
        if (anchor.isConnected) anchor.href = href;
      });
    };
  }, [searchKey]);

  useLayoutEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }
      if (!isBookLink(url)) return;

      const destination = partnerBookHref(anchor.href, effectiveUtms());
      const openElsewhere = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
      if (openElsewhere) {
        anchor.href = new URL(destination, window.location.origin).href;
        return;
      }

      event.preventDefault();
      router.push(destination);
    }

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  return null;
}
