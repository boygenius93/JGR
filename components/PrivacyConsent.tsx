"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/Button";
import { applyConsentTrackers } from "@/components/ConsentTrackers";
import {
  OPEN_PRIVACY_CHOICES_EVENT,
  detectGpc,
  readRegion,
  resolvePrivacyChoices,
  writeStoredChoices,
  type EffectivePrivacyChoices,
} from "@/lib/privacy-consent";
import { cn } from "@/lib/utils";

function emitChoices(choices: EffectivePrivacyChoices) {
  applyConsentTrackers(choices);
  window.dispatchEvent(new CustomEvent("jgr:privacy-choices", { detail: choices }));
}

function subscribePrivacy(onStoreChange: () => void) {
  window.addEventListener("jgr:privacy-choices", onStoreChange);
  return () => window.removeEventListener("jgr:privacy-choices", onStoreChange);
}

function getPrivacySnapshot() {
  return JSON.stringify(resolvePrivacyChoices());
}

function getServerPrivacySnapshot() {
  return "";
}

function Toggle({
  id,
  label,
  description,
  checked,
  disabled,
  onChange,
}: {
  id: string;
  label: string;
  description: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-t border-stone-200 py-4">
      <div className="min-w-0">
        <label htmlFor={id} className="text-sm font-semibold text-ink">
          {label}
        </label>
        <p id={`${id}-help`} className="mt-1 text-sm leading-relaxed text-stone-600">
          {description}
        </p>
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-describedby={`${id}-help`}
        aria-disabled={disabled || undefined}
        disabled={disabled}
        onClick={() => {
          if (!disabled) onChange(!checked);
        }}
        className={cn(
          "relative mt-0.5 inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors",
          checked ? "border-accent bg-accent" : "border-stone-300 bg-stone-100",
          disabled && "cursor-not-allowed opacity-60",
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "inline-block h-5 w-5 rounded-full bg-ivory shadow-sm transition-transform",
            checked ? "translate-x-6" : "translate-x-1",
          )}
        />
        <span className="sr-only">{checked ? "On" : "Off"}</span>
      </button>
    </div>
  );
}

export function PrivacyConsent() {
  const titleId = useId();
  const bannerTitleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);
  const analyticsId = useId();
  const advertisingId = useId();

  const snapshot = useSyncExternalStore(
    subscribePrivacy,
    getPrivacySnapshot,
    getServerPrivacySnapshot,
  );
  const choices = snapshot ? (JSON.parse(snapshot) as EffectivePrivacyChoices) : null;

  const [panelOpen, setPanelOpen] = useState(false);
  const [draftAnalytics, setDraftAnalytics] = useState(false);
  const [draftAdvertising, setDraftAdvertising] = useState(false);

  useEffect(() => {
    function openPanel() {
      const current = resolvePrivacyChoices();
      setDraftAnalytics(current.analytics);
      setDraftAdvertising(current.advertising);
      lastFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setPanelOpen(true);
    }

    window.addEventListener(OPEN_PRIVACY_CHOICES_EVENT, openPanel);
    return () => window.removeEventListener(OPEN_PRIVACY_CHOICES_EVENT, openPanel);
  }, []);

  useEffect(() => {
    if (!panelOpen) return;
    const dialog = dialogRef.current;
    if (!dialog) return;

    const focusable = () =>
      Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => !el.hasAttribute("disabled") && el.tabIndex !== -1);

    const first = focusable()[0];
    first?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setPanelOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusable();
      if (items.length === 0) return;
      const firstItem = items[0];
      const lastItem = items[items.length - 1];
      if (!firstItem || !lastItem) return;
      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      lastFocusRef.current?.focus();
    };
  }, [panelOpen]);

  useEffect(() => {
    if (!choices) return;
    document.documentElement.dataset.jgrRegion = readRegion();
    document.documentElement.dataset.jgrGpc = detectGpc() ? "1" : "0";
    document.documentElement.dataset.jgrAnalytics = choices.analytics ? "1" : "0";
    document.documentElement.dataset.jgrAdvertising = choices.advertising ? "1" : "0";
    applyConsentTrackers(choices);
    const bannerVisible = choices.requiresOptIn && !choices.decided && !panelOpen;
    document.body.style.paddingBottom = bannerVisible ? "7.5rem" : "";
    return () => {
      document.body.style.paddingBottom = "";
    };
  }, [choices, panelOpen, snapshot]);

  function saveChoices(analytics: boolean, advertising: boolean) {
    const gpc = detectGpc();
    writeStoredChoices({
      analytics,
      advertising: gpc ? false : advertising,
    });
    emitChoices(resolvePrivacyChoices());
    setPanelOpen(false);
  }

  function openPanelFromBanner() {
    const current = resolvePrivacyChoices();
    setDraftAnalytics(current.analytics);
    setDraftAdvertising(current.advertising);
    lastFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setPanelOpen(true);
  }

  if (!choices) return null;

  const showBanner = choices.requiresOptIn && !choices.decided && !panelOpen;
  const gpc = choices.gpc;

  return (
    <>
      {showBanner ? (
        <div
          role="region"
          aria-labelledby={bannerTitleId}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-stone-200 bg-ivory/95 px-4 py-3 shadow-raised backdrop-blur-sm sm:px-6"
        >
          <div className="mx-auto flex max-w-content flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p id={bannerTitleId} className="text-sm font-semibold text-ink">
                Your privacy choices
              </p>
              <p className="mt-1 text-sm leading-relaxed text-stone-600">
                JGR Talent uses optional Google Analytics, LinkedIn, and Apollo tools.
                You can accept, reject, or choose.{" "}
                <a href="/privacy" className="font-semibold text-accent underline underline-offset-4">
                  Privacy Policy
                </a>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="secondary"
                className="min-w-[7.5rem] flex-1 sm:flex-none"
                onClick={() => saveChoices(false, false)}
              >
                Reject
              </Button>
              <Button
                type="button"
                variant="secondary"
                className="min-w-[7.5rem] flex-1 sm:flex-none"
                onClick={() => saveChoices(true, true)}
              >
                Accept
              </Button>
              <button
                type="button"
                className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-accent underline underline-offset-4"
                onClick={openPanelFromBanner}
              >
                Choices
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {panelOpen ? (
        <div className="fixed inset-0 z-[70] flex items-end justify-center p-3 sm:items-center sm:p-6">
          <button
            type="button"
            aria-label="Close privacy choices"
            className="absolute inset-0 bg-ink/40"
            onClick={() => setPanelOpen(false)}
          />
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative z-10 max-h-[min(36rem,calc(100vh-1.5rem))] w-full max-w-lg overflow-y-auto rounded-2xl border border-stone-200 bg-ivory p-5 shadow-raised sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 id={titleId} className="text-xl text-ink">
                Your Privacy Choices
              </h2>
              <button
                type="button"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-sm font-semibold text-stone-600 hover:text-ink"
                onClick={() => setPanelOpen(false)}
              >
                Close
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              Choose which optional tools JGR Talent may use. Vercel Analytics stays on
              for every visitor and does not use cookies.
            </p>
            {gpc ? (
              <p className="mt-3 text-sm leading-relaxed text-stone-600">
                Your browser sent a Global Privacy Control signal. Advertising and
                business development tools stay off while that signal is on.
              </p>
            ) : null}

            <div className="mt-2">
              <Toggle
                id={analyticsId}
                label="Analytics"
                description="Google Analytics measures visits, traffic sources, and booked-call conversions."
                checked={draftAnalytics}
                onChange={setDraftAnalytics}
              />
              <Toggle
                id={advertisingId}
                label="Advertising and business development"
                description="LinkedIn Insight Tag and Apollo website visitor tracking."
                checked={gpc ? false : draftAdvertising}
                disabled={gpc}
                onChange={setDraftAdvertising}
              />
            </div>

            <div className="mt-2 flex justify-end">
              <Button type="button" onClick={() => saveChoices(draftAnalytics, gpc ? false : draftAdvertising)}>
                Save
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
