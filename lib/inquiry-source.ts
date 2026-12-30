// Session-local campaign hints for website inquiries. Never collect raw query
// strings, full referrer URLs, timestamps in CRM, or any visitor identifiers.
const STORAGE_KEY = "jgr-inquiry-source";
const WINDOW_MS = 30 * 60 * 1000;
type Attribution = { landingPage?: string; referrerHost?: string; source?: string; medium?: string; campaign?: string };

function token(v: unknown): string | undefined {
  return typeof v === "string" && /^[a-z0-9][a-z0-9 _-]{0,79}$/i.test(v) ? v : undefined;
}
export function cleanInquirySource(input: unknown): Attribution {
  if (!input || typeof input !== "object") return {};
  const v = input as Record<string, unknown>;
  const path = typeof v.landingPage === "string" &&
    /^\/(?:[a-z0-9-]{1,60}(?:\/[a-z0-9-]{1,80})?)?$/i.test(v.landingPage)
    ? v.landingPage : undefined;
  const host = typeof v.referrerHost === "string" && v.referrerHost.length <= 100 &&
    /^[a-z0-9.-]+\.[a-z]{2,}$/i.test(v.referrerHost) ? v.referrerHost : undefined;
  return { landingPage: path, referrerHost: host, source: token(v.source), medium: token(v.medium), campaign: token(v.campaign) };
}
export function formatInquirySource(input: unknown): string {
  const a = cleanInquirySource(input);
  return [a.landingPage && "Landing page: " + a.landingPage,
    a.source && "Channel: " + a.source,
    a.medium && "Medium: " + a.medium,
    a.campaign && "Campaign: " + a.campaign,
    a.referrerHost && "Referrer: " + a.referrerHost].filter(Boolean).join(" | ");
}
export function captureInquirySource(): Attribution {
  const location = window.location;
  const params = new URLSearchParams(location.search);
  let referrerHost: string | undefined;
  try {
    const host = new URL(document.referrer).hostname;
    const bare = (s: string) => s.replace(/^www\./i, "").toLowerCase();
    if (bare(host) !== bare(location.hostname)) referrerHost = bare(host);
  } catch { /* Direct arrival or unavailable referrer. */ }
  const internalInlineCta = params.get("utm_medium") === "inline_cta";
  const current = cleanInquirySource({
    landingPage: location.pathname, referrerHost,
    source: internalInlineCta ? undefined : params.get("utm_source"),
    medium: internalInlineCta ? undefined : params.get("utm_medium"),
    campaign: internalInlineCta ? undefined : params.get("utm_campaign"),
  });
  try {
    const existing = JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) || "null");
    const tagged = current.source || current.medium || current.campaign;
    if (!tagged && typeof existing?.time === "number" && Date.now() >= existing.time && Date.now() - existing.time < WINDOW_MS) {
      return cleanInquirySource(existing.attribution);
    }
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ time: Date.now(), attribution: current }));
  } catch { /* Form still works when storage is unavailable. */ }
  return current;
}
