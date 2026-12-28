/** Just Genius Recruiting LinkedIn ad account 557951072. */
const LINKEDIN_PARTNER_ID = "10346298";

/**
 * Load the LinkedIn Insight Tag after advertising consent is granted.
 * Event-specific booked-call conversions fire from AnalyticsListener
 * only after NEXT_PUBLIC_LINKEDIN_BOOKED_CALL_CONVERSION_ID is a
 * positive integer from Campaign Manager.
 */
export function loadLinkedInInsight() {
  if (window.__jgrLinkedInLoaded) return;
  if (window.__jgrPrivacyChoices && !window.__jgrPrivacyChoices.advertising) return;

  window._linkedin_partner_id = LINKEDIN_PARTNER_ID;
  window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
  if (!window._linkedin_data_partner_ids.includes(LINKEDIN_PARTNER_ID)) {
    window._linkedin_data_partner_ids.push(LINKEDIN_PARTNER_ID);
  }

  if (!window.lintrk) {
    const queue: unknown[] = [];
    const lintrk = ((action: "track", data: { conversion_id: number }) => {
      queue.push([action, data]);
    }) as NonNullable<Window["lintrk"]> & { q: unknown[] };
    lintrk.q = queue;
    window.lintrk = lintrk;
  }

  const script = document.createElement("script");
  script.type = "text/javascript";
  script.async = true;
  script.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
  script.dataset.jgrLinkedin = "true";
  const firstScript = document.getElementsByTagName("script")[0];
  if (firstScript?.parentNode) {
    firstScript.parentNode.insertBefore(script, firstScript);
  } else {
    document.head.appendChild(script);
  }

  window.__jgrLinkedInLoaded = true;
}
