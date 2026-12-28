"use client";

import { useEffect } from "react";
import { loadApolloTracker } from "@/components/ApolloWebsiteTracker";
import { loadGoogleAnalytics } from "@/components/GoogleAnalyticsTag";
import { loadLinkedInInsight } from "@/components/LinkedInInsightTag";
import {
  currentPrivacyChoices,
  publishPrivacyChoices,
  resolvePrivacyChoices,
  type EffectivePrivacyChoices,
} from "@/lib/privacy-consent";

export function applyConsentTrackers(choices: EffectivePrivacyChoices = resolvePrivacyChoices()) {
  publishPrivacyChoices(choices);
  loadGoogleAnalytics(choices);
  document.documentElement.dataset.jgrApollo = choices.advertising ? "allowed" : "blocked";
  if (choices.advertising) {
    loadLinkedInInsight();
    loadApolloTracker();
  }
}

/**
 * Loads optional trackers only after region, GPC, and stored choices
 * are known. Vercel Analytics stays outside this gate.
 */
export function ConsentTrackers() {
  useEffect(() => {
    applyConsentTrackers(currentPrivacyChoices());

    function onChoices(event: Event) {
      const detail = (event as CustomEvent<EffectivePrivacyChoices>).detail;
      applyConsentTrackers(detail ?? resolvePrivacyChoices());
    }

    window.addEventListener("jgr:privacy-choices", onChoices);
    return () => window.removeEventListener("jgr:privacy-choices", onChoices);
  }, []);

  return null;
}
