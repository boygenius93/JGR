import { UTM_KEYS, hasUtmParams, type UtmParams } from "@/lib/attribution";

/** Default tags for an untagged visit to the partner referral page. */
export const PARTNER_BOOK_HREF =
  "/book?utm_source=partner&utm_medium=referral_onepager&utm_campaign=vc_fractional_partners&utm_content=partners_page";

export const PARTNER_BOOK_UTMS: UtmParams = {
  utm_source: "partner",
  utm_medium: "referral_onepager",
  utm_campaign: "vc_fractional_partners",
  utm_content: "partners_page",
};

/**
 * Build a /book href for the partner page.
 * Tags already on the visit (URL or session) replace the partner default.
 * Other query params, such as help=, stay in place.
 */
export function partnerBookHref(currentHref: string, incoming: UtmParams): string {
  let url: URL;
  try {
    url = new URL(currentHref, "https://www.jgrtalent.com");
  } catch {
    return PARTNER_BOOK_HREF;
  }

  let path = url.pathname;
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
  if (path !== "/book") return currentHref;

  const params = new URLSearchParams(url.search);
  for (const key of UTM_KEYS) params.delete(key);
  const utms = hasUtmParams(incoming) ? incoming : PARTNER_BOOK_UTMS;
  for (const key of UTM_KEYS) {
    const value = utms[key];
    if (value) params.set(key, value);
  }
  const query = params.toString();
  return `${path}${query ? `?${query}` : ""}${url.hash}`;
}
