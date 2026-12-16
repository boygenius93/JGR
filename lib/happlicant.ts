// Server-side only: called by the contact route after Gmail accepts the lead.
const api = "https://api.happlicant.com/api/public";

type Contact = { name: string; email: string; company: string };
type Row = { id?: string; client_id?: string; name?: string; trading_name?: string; email?: string; contact_email?: string; website?: string };
type List = { success?: boolean; data?: Row[]; pagination?: { has_more?: boolean } };

const norm = (s?: string) => s?.trim().replace(/\s+/g, " ").toLowerCase() || "";
const domain = (email?: string) => norm(email).split("@")[1] || "";
const sharedDomains = new Set(["gmail.com", "outlook.com", "hotmail.com", "yahoo.com", "icloud.com", "aol.com", "proton.me", "protonmail.com", "live.com", "msn.com"]);

export async function logWebsiteLead(
  data: Contact,
  options: { key?: string; stage?: string; source?: string; request?: typeof fetch } = {},
): Promise<"disabled" | "created" | "contact_added" | "already_exists" | "review_in_gmail"> {
  const key = options.key?.trim();
  if (!key) return "disabled";
  const request = options.request ?? fetch;
  const signal = AbortSignal.timeout(4500);
  async function call(path: string, payload?: object) {
    const response = await request(api + path, {
      method: payload ? "POST" : "GET",
      headers: { Authorization: "Bearer " + key, ...(payload ? { "Content-Type": "application/json" } : {}) },
      body: payload ? JSON.stringify(payload) : undefined,
      redirect: "error",
      cache: "no-store",
      signal,
    });
    if (!response.ok) throw new Error("Happlicant HTTP " + response.status);
    const result = await response.json();
    if (result?.success !== true) throw new Error("Happlicant returned an unsuccessful response");
    return result;
  }
  async function lookup(path: string, search: string): Promise<List> {
    const result: List = await call(path + "?" + new URLSearchParams({ search, limit: "100" }));
    if (!Array.isArray(result.data)) throw new Error("Unexpected Happlicant lookup response");
    return result;
  }
  const email = norm(data.email);
  const company = data.company.trim();
  const [firstName, ...rest] = data.name.trim().split(/\s+/);
  const contact = { first_name: firstName, ...(rest.length ? { last_name: rest.join(" ") } : {}), email };

  const contactResults = await lookup("/client-contacts", email);
  if (contactResults.data!.some(row => norm(row.email) === email)) return "already_exists";
  if (contactResults.pagination?.has_more) return "review_in_gmail";

  const companyResults = await lookup("/clients", company);
  if (companyResults.pagination?.has_more) return "review_in_gmail";
  const matches = companyResults.data!.filter(row => [norm(row.name), norm(row.trading_name)].includes(norm(company)));
  if (matches.length) {
    const existing = matches[0];
    if (!existing) return "review_in_gmail";
    const incomingDomain = domain(email);
    let host = "";
    try { host = new URL(existing.website || "").hostname.toLowerCase().replace(/^www\./, ""); } catch { /* No usable company URL. */ }
    // Don't associate people with ambiguous or unverified existing companies.
    if (matches.length !== 1 || !existing.id || !incomingDomain || sharedDomains.has(incomingDomain) ||
        (incomingDomain !== domain(existing.contact_email) && incomingDomain !== host)) return "review_in_gmail";
    await call("/client-contacts", { client_id: existing.id, ...contact });
    return "contact_added";
  }

  // The full inquiry remains in Gmail, not duplicated into the CRM.
  const stage = options.stage?.trim();
  await call("/clients/with-contact", {
    client: { name: company, contact_email: email, description: ["Source: JGR Talent website contact form", options.source].filter(Boolean).join("\n"), ...(stage ? { stage } : {}) },
    contact,
  });
  return "created";
}
