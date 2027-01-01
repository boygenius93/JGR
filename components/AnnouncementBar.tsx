"use client";

import { useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ANNOUNCEMENT_COPY,
  ANNOUNCEMENT_CTA_HREF,
  ANNOUNCEMENT_CTA_LABEL,
  announcementExpiresAtMs,
  isAnnouncementDismissed,
  isAnnouncementExpired,
  persistAnnouncementDismissed,
  setAnnouncementHidden,
} from "@/lib/announcement-bar";

const DISMISS_EVENT = "jgr-banner-newyear-2027-dismissed";

function subscribeAnnouncement(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(DISMISS_EVENT, onStoreChange);

  const remaining = announcementExpiresAtMs() - Date.now();
  let timer: number | undefined;
  if (remaining > 0 && remaining < 2_147_483_647) {
    timer = window.setTimeout(onStoreChange, remaining + 1);
  }

  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(DISMISS_EVENT, onStoreChange);
    if (timer !== undefined) window.clearTimeout(timer);
  };
}

function getAnnouncementSnapshot() {
  return isAnnouncementExpired() || isAnnouncementDismissed() ? "1" : "0";
}

function getServerAnnouncementSnapshot() {
  return "0";
}

function trackCtaClick() {
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", "select_promotion", {
        promotion_id: "new_year_banner",
        promotion_name: "New Year announcement bar",
        creative_name: "announcement_bar",
        items: [
          {
            item_id: "new_year_banner",
            item_name: ANNOUNCEMENT_CTA_LABEL,
          },
        ],
      });
    }
  } catch {
    // Analytics must never block the CTA.
  }
}

export function AnnouncementBar() {
  const pathname = usePathname() || "/";
  const hideOnCampaign = pathname === "/2027" || pathname === "/2027/";
  const suppressed =
    useSyncExternalStore(
      subscribeAnnouncement,
      getAnnouncementSnapshot,
      getServerAnnouncementSnapshot
    ) === "1";

  useEffect(() => {
    setAnnouncementHidden(hideOnCampaign || suppressed);
  }, [hideOnCampaign, suppressed]);

  function dismiss() {
    persistAnnouncementDismissed();
    window.dispatchEvent(new Event(DISMISS_EVENT));
  }

  if (hideOnCampaign || suppressed) return null;

  return (
    <div
      id="jgr-announcement-bar"
      role="region"
      aria-label="Announcement"
      className="relative z-[60] overflow-visible bg-ink font-sans text-white"
    >
      <div className="relative mx-auto flex min-h-11 max-w-content items-center justify-center overflow-visible px-11 py-2 sm:px-14">
        <p className="flex flex-wrap items-baseline justify-center gap-x-1.5 text-center text-[13px] leading-snug text-white sm:text-sm">
          <span>{ANNOUNCEMENT_COPY}</span>
          <Link
            href={ANNOUNCEMENT_CTA_HREF}
            data-track="new_year_banner_cta"
            className="whitespace-nowrap font-semibold text-accent-soft underline underline-offset-2 hover:text-white hover:decoration-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft"
            onClick={trackCtaClick}
          >
            {ANNOUNCEMENT_CTA_LABEL}
          </Link>
        </p>
        <button
          type="button"
          aria-label="Dismiss announcement"
          className="absolute right-1.5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center overflow-visible rounded-md text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft sm:right-2"
          onClick={dismiss}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 3L13 13M13 3L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
