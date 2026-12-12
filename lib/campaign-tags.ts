// Only forward the standard Calendly campaign fields, never arbitrary query data.
export function campaignTags(query: Pick<URLSearchParams, "get">): URLSearchParams {
  const tags = new URLSearchParams();
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]) {
    const value = query.get(key);
    if (value && /^[a-z0-9][a-z0-9 _-]{0,79}$/i.test(value)) tags.set(key, value);
  }
  return tags;
}
