import {
  GPC_COOKIE,
  REGION_COOKIE,
  type PrivacyRegion,
} from "@/lib/privacy-region";

export const CONSENT_STORAGE_KEY = "jgr-privacy-choices";
export const CONSENT_COOKIE = "jgr-privacy-choices";
export const CONSENT_MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;
export const CONSENT_MAX_AGE_SECONDS = 365 * 24 * 60 * 60;
export const OPEN_PRIVACY_CHOICES_EVENT = "jgr:open-privacy-choices";

export type StoredPrivacyChoices = {
  v: 1;
  analytics: boolean;
  advertising: boolean;
  savedAt: number;
};

export type EffectivePrivacyChoices = {
  analytics: boolean;
  advertising: boolean;
  gpc: boolean;
  region: PrivacyRegion;
  decided: boolean;
  requiresOptIn: boolean;
};

declare global {
  interface Navigator {
    globalPrivacyControl?: boolean;
  }

  interface Window {
    __jgrPrivacyChoices?: EffectivePrivacyChoices;
    __jgrGaLoaded?: boolean;
    __jgrLinkedInLoaded?: boolean;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    _linkedin_partner_id?: string;
    _linkedin_data_partner_ids?: string[];
  }
}

function readCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const parts = document.cookie.split(";");
  for (const part of parts) {
    const [rawKey, ...rest] = part.trim().split("=");
    if (rawKey === name) return decodeURIComponent(rest.join("="));
  }
  return null;
}

function writeCookie(name: string, value: string, maxAgeSeconds: number) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${name}=${encodeURIComponent(value)}; Path=/; Max-Age=${maxAgeSeconds}; SameSite=Lax${secure}`;
}

export function readRegion(): PrivacyRegion {
  return readCookie(REGION_COOKIE) === "eu" ? "eu" : "other";
}

export function detectGpc(): boolean {
  if (typeof navigator !== "undefined" && navigator.globalPrivacyControl === true) {
    return true;
  }
  return readCookie(GPC_COOKIE) === "1";
}

function parseStored(raw: string | null): StoredPrivacyChoices | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<StoredPrivacyChoices>;
    if (parsed.v !== 1) return null;
    if (typeof parsed.analytics !== "boolean" || typeof parsed.advertising !== "boolean") {
      return null;
    }
    if (typeof parsed.savedAt !== "number" || !Number.isFinite(parsed.savedAt)) return null;
    if (Date.now() - parsed.savedAt > CONSENT_MAX_AGE_MS) return null;
    return {
      v: 1,
      analytics: parsed.analytics,
      advertising: parsed.advertising,
      savedAt: parsed.savedAt,
    };
  } catch {
    return null;
  }
}

export function readStoredChoices(): StoredPrivacyChoices | null {
  if (typeof window === "undefined") return null;
  try {
    const fromStorage = parseStored(window.localStorage.getItem(CONSENT_STORAGE_KEY));
    if (fromStorage) return fromStorage;
  } catch {
    // Private mode can block localStorage.
  }
  return parseStored(readCookie(CONSENT_COOKIE));
}

export function writeStoredChoices(choices: { analytics: boolean; advertising: boolean }) {
  const stored: StoredPrivacyChoices = {
    v: 1,
    analytics: choices.analytics,
    advertising: choices.advertising,
    savedAt: Date.now(),
  };
  const raw = JSON.stringify(stored);
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, raw);
  } catch {
    // Cookie fallback still records the choice.
  }
  writeCookie(CONSENT_COOKIE, raw, CONSENT_MAX_AGE_SECONDS);
  return stored;
}

export function resolvePrivacyChoices(
  stored: StoredPrivacyChoices | null = readStoredChoices(),
  region: PrivacyRegion = readRegion(),
  gpc: boolean = detectGpc(),
): EffectivePrivacyChoices {
  const requiresOptIn = region === "eu";
  const decided = stored !== null;
  let analytics = stored ? stored.analytics : !requiresOptIn;
  let advertising = stored ? stored.advertising : !requiresOptIn;
  if (gpc) advertising = false;
  return { analytics, advertising, gpc, region, decided, requiresOptIn };
}

export function publishPrivacyChoices(choices: EffectivePrivacyChoices) {
  window.__jgrPrivacyChoices = choices;
}

export function currentPrivacyChoices(): EffectivePrivacyChoices {
  return window.__jgrPrivacyChoices ?? resolvePrivacyChoices();
}

export function openPrivacyChoices() {
  window.dispatchEvent(new Event(OPEN_PRIVACY_CHOICES_EVENT));
}

export function gaConsentState(choices: EffectivePrivacyChoices) {
  const analytics = choices.analytics ? "granted" : "denied";
  const ads = choices.advertising && !choices.gpc ? "granted" : "denied";
  return {
    analytics_storage: analytics,
    ad_storage: ads,
    ad_user_data: ads,
    ad_personalization: ads,
  } as const;
}
