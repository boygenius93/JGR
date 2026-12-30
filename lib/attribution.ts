// Session-only campaign tags for booking links and CTA events.
// sessionStorage only: no cookies, no visitor ids, and no raw query strings.

export const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

export type UtmKey = (typeof UTM_KEYS)[number];
export type UtmParams = Partial<Record<UtmKey, string>>;

const STORAGE_KEY = "jgr-utm";
// Same allowlist the booking page already uses when it forwards tags to Calendly.
const UTM_VALUE = /^[a-z0-9][a-z0-9 _-]{0,79}$/i;

export function sanitizeUtmValue(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return UTM_VALUE.test(trimmed) ? trimmed : undefined;
}

export function hasUtmParams(utms: UtmParams): boolean {
  return UTM_KEYS.some((key) => Boolean(utms[key]));
}

export function utmsFromSearch(search: string): UtmParams {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const utms: UtmParams = {};
  for (const key of UTM_KEYS) {
    const value = sanitizeUtmValue(params.get(key));
    if (value) utms[key] = value;
  }
  return utms;
}

/**
 * Internal Hiring Brief CTAs tag the hub URL with utm_medium=inline_cta.
 * Those tags measure the newsletter click. They are not a booking campaign.
 */
export function isInternalInlineCtaUtms(utms: UtmParams): boolean {
  return utms.utm_medium === "inline_cta";
}

function sanitizeUtmRecord(input: unknown): UtmParams {
  if (!input || typeof input !== "object") return {};
  const record = input as Record<string, unknown>;
  const utms: UtmParams = {};
  for (const key of UTM_KEYS) {
    const value = sanitizeUtmValue(record[key]);
    if (value) utms[key] = value;
  }
  return utms;
}

export function readStoredUtms(): UtmParams {
  try {
    if (typeof window === "undefined") return {};
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return sanitizeUtmRecord(JSON.parse(raw));
  } catch {
    return {};
  }
}

/** Current URL tags win. Otherwise keep the tags already stored for this tab. */
export function effectiveUtms(search?: string): UtmParams {
  const query = search ?? (typeof window === "undefined" ? "" : window.location.search);
  const current = utmsFromSearch(query);
  if (hasUtmParams(current) && !isInternalInlineCtaUtms(current)) return current;
  return readStoredUtms();
}

/**
 * If this URL has any utm_* tag, replace the session set with just those tags.
 * Pages without tags leave the stored set in place.
 * Internal inline_cta tags never replace a stored booking campaign.
 */
export function captureUtmsFromLocation(search?: string): UtmParams {
  const query = search ?? (typeof window === "undefined" ? "" : window.location.search);
  const current = utmsFromSearch(query);
  if (!hasUtmParams(current) || isInternalInlineCtaUtms(current)) return readStoredUtms();
  try {
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(current));
    }
  } catch {
    // Private browsing and blocked storage still leave the current URL usable.
  }
  return current;
}

/**
 * Add utm_* tags that the URL does not already have.
 * Existing query params are left as they are. With no tags, the href is returned unchanged.
 */
export function appendUtmParams(href: string, utms: UtmParams): string {
  if (!hasUtmParams(utms)) return href;
  let url: URL;
  try {
    url = new URL(href, "https://www.jgrtalent.com");
  } catch {
    return href;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return href;

  let changed = false;
  for (const key of UTM_KEYS) {
    const value = utms[key];
    if (!value || url.searchParams.has(key)) continue;
    url.searchParams.set(key, value);
    changed = true;
  }
  if (!changed) return href;

  if (/^[a-z][a-z\d+.-]*:/i.test(href)) return url.href;
  return `${url.pathname}${url.search}${url.hash}`;
}

/** Append the current URL's tags, or the tags stored for this tab. */
export function appendActiveUtms(href: string): string {
  return appendUtmParams(href, effectiveUtms());
}

export function isCalendlyUrl(href: string): boolean {
  try {
    const host = new URL(href, "https://www.jgrtalent.com").hostname.toLowerCase();
    return host === "calendly.com" || host === "www.calendly.com";
  } catch {
    return false;
  }
}
