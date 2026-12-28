/** Cookie set by proxy so the static site can read the visitor region. */
export const REGION_COOKIE = "jgr-region";

/** Preview and local override cookie. Ignored on production. */
export const REGION_OVERRIDE_COOKIE = "jgr-region-override";

/** Cookie set when the request includes Sec-GPC: 1. */
export const GPC_COOKIE = "jgr-gpc";

export const REGION_QUERY_PARAM = "jgr_region";

export type PrivacyRegion = "eu" | "other";

/**
 * EU member states, other EEA countries, the United Kingdom, and Switzerland.
 * Visitors in these countries are asked before non-essential trackers load.
 */
export const CONSENT_REQUIRED_COUNTRIES = new Set([
  "AT",
  "BE",
  "BG",
  "HR",
  "CY",
  "CZ",
  "DK",
  "EE",
  "FI",
  "FR",
  "DE",
  "GR",
  "HU",
  "IE",
  "IT",
  "LV",
  "LT",
  "LU",
  "MT",
  "NL",
  "PL",
  "PT",
  "RO",
  "SK",
  "SI",
  "ES",
  "SE",
  "IS",
  "LI",
  "NO",
  "GB",
  "UK",
  "CH",
]);

export function regionFromCountry(country: string | null | undefined): PrivacyRegion {
  if (!country) return "other";
  return CONSENT_REQUIRED_COUNTRIES.has(country.trim().toUpperCase()) ? "eu" : "other";
}

export function parseRegionOverride(value: string | null | undefined): PrivacyRegion | null {
  if (!value) return null;
  const normalized = value.trim().toLowerCase();
  if (normalized === "eu") return "eu";
  if (normalized === "us" || normalized === "other") return "other";
  return null;
}

export function allowsRegionOverride(vercelEnv: string | undefined): boolean {
  return vercelEnv !== "production";
}
