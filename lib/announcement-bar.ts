/** Temporary New Year announcement. Client checks keep static pages current. */

export const ANNOUNCEMENT_DISMISS_KEY = "jgr-banner-newyear-2027-dismissed";
export const ANNOUNCEMENT_HIDDEN_ATTR = "data-jgr-banner-hidden";
export const ANNOUNCEMENT_EXPIRES_AT = "2027-01-31T23:59:59-05:00";
export const ANNOUNCEMENT_COPY =
  "New year, same open role? Start 2027 with a Sourcing Sprint or AI Hiring Audit.";
export const ANNOUNCEMENT_CTA_LABEL = "See how it works";
/** No site page explains both offers, so the CTA goes to the booking page. */
export const ANNOUNCEMENT_CTA_HREF = "/book";
export const ANNOUNCEMENT_HIDE_ON_PATH = "/book";

export function announcementExpiresAtMs(): number {
  return Date.parse(ANNOUNCEMENT_EXPIRES_AT);
}

export function isAnnouncementExpired(now = Date.now()): boolean {
  return now > announcementExpiresAtMs();
}

export function isAnnouncementDismissed(): boolean {
  try {
    return window.localStorage.getItem(ANNOUNCEMENT_DISMISS_KEY) === "1";
  } catch {
    return false;
  }
}

export function persistAnnouncementDismissed(): void {
  try {
    window.localStorage.setItem(ANNOUNCEMENT_DISMISS_KEY, "1");
  } catch {
    // Private browsing can block storage. Hiding for this visit is enough.
  }
}

export function setAnnouncementHidden(hidden: boolean): void {
  if (typeof document === "undefined") return;
  if (hidden) {
    document.documentElement.setAttribute(ANNOUNCEMENT_HIDDEN_ATTR, "1");
  } else {
    document.documentElement.removeAttribute(ANNOUNCEMENT_HIDDEN_ATTR);
  }
}

/** Runs before paint so dismissed or expired visitors never see a flash. */
export const ANNOUNCEMENT_BOOT_SCRIPT = `(function(){try{var p=location.pathname;if(p.length>1&&p.charAt(p.length-1)==="/")p=p.slice(0,-1);var hide=p===${JSON.stringify(ANNOUNCEMENT_HIDE_ON_PATH)}||Date.now()>${announcementExpiresAtMs()}||localStorage.getItem(${JSON.stringify(ANNOUNCEMENT_DISMISS_KEY)})==="1";if(hide)document.documentElement.setAttribute(${JSON.stringify(ANNOUNCEMENT_HIDDEN_ATTR)},"1");}catch(e){}})();`;
