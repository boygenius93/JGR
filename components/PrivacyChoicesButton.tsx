"use client";

import { openPrivacyChoices } from "@/lib/privacy-consent";

const footerLink =
  "inline-flex min-h-11 min-w-11 items-center text-sm leading-relaxed text-stone-600 underline-offset-4 hover:text-ink hover:underline focus-visible:underline";

export function PrivacyChoicesButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={className ?? footerLink}
      aria-haspopup="dialog"
      onClick={() => openPrivacyChoices()}
    >
      Your Privacy Choices
    </button>
  );
}
