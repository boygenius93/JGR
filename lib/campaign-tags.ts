import { UTM_KEYS, sanitizeUtmValue } from "@/lib/attribution";

// Only forward the standard Calendly campaign fields, never arbitrary query data.
export function campaignTags(query: Pick<URLSearchParams, "get">): URLSearchParams {
  const tags = new URLSearchParams();
  for (const key of UTM_KEYS) {
    const value = sanitizeUtmValue(query.get(key));
    if (value) tags.set(key, value);
  }
  return tags;
}
