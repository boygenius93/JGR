import Script from "next/script";

/** Just Genius Recruiting LinkedIn ad account 557951072. */
const LINKEDIN_PARTNER_ID = "10346298";

const LINKEDIN_INSIGHT_PIXEL = `https://px.ads.linkedin.com/collect/?pid=${LINKEDIN_PARTNER_ID}&fmt=gif`;

/**
 * Site-wide LinkedIn Insight Tag. This loads partner ID 10346298.
 * Event-specific booked-call conversions fire from AnalyticsListener
 * only after NEXT_PUBLIC_LINKEDIN_BOOKED_CALL_CONVERSION_ID is a
 * positive integer from Campaign Manager.
 * Inline init and loader stay in one afterInteractive script so the
 * partner id is registered once and insight.min.js is not injected twice.
 */
const LINKEDIN_INSIGHT_SCRIPT = `
_linkedin_partner_id = "${LINKEDIN_PARTNER_ID}";
window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
window._linkedin_data_partner_ids.push(_linkedin_partner_id);
(function(l) {
if (!l){window.lintrk = function(a,b){window.lintrk.q.push([a,b])};
window.lintrk.q=[]}
var s = document.getElementsByTagName("script")[0];
var b = document.createElement("script");
b.type = "text/javascript";b.async = true;
b.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
s.parentNode.insertBefore(b, s);})(window.lintrk);
`;

export function LinkedInInsightTag() {
  return (
    <>
      <Script id="linkedin-insight-tag" strategy="afterInteractive">
        {LINKEDIN_INSIGHT_SCRIPT}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img height="1" width="1" style={{ display: "none" }} alt="" src={LINKEDIN_INSIGHT_PIXEL} />
      </noscript>
    </>
  );
}
