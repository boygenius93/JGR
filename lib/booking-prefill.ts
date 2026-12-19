// Calendly "Book a Hiring Call" radios are single_select questions.
// Verified live on https://calendly.com/derek-jgrtalent/30min (Dec 19, 2026):
// a 1-based answer index pre-selects the matching radio (a2=1, a5=2, a6=2).
// Exact option text also pre-selects. We send the index, which is the
// format Calendly documents for radios (aX=#).
//
// a2 "What do you need help with?"
//   1 Help with a critical search
//   2 A shortlist for one role
//   3 Several searches over the next few months
//   4 Fixing how we hire (process, ATS, interviews)
//   5 Not sure yet
// a5 "Industry?"
//   1 SaaS
//   2 Healthcare
//   3 Healthtech
//   4 Other (Will discuss on call)
// a6 "Company Stage?"
//   1 Seed
//   2 Series A
//   3 Series B
//   4 Series C+

const PREFILL_KEYS = ["a2", "a5", "a6"] as const;

type PrefillKey = (typeof PREFILL_KEYS)[number];
type Prefill = Partial<Record<PrefillKey, string>>;

const HELP_PREFILL: Record<string, Prefill> = {
  // Priority search / fractional partnership.
  search: { a2: "1" },
  // Sourcing Sprint and one-role shortlist.
  sourcing: { a2: "2" },
  // Recruiting audit, ATS, interviews, and scorecards.
  operations: { a2: "4" },
  // Healthcare booking copy is a search that is holding up the next step.
  healthcare: { a2: "1", a5: "2" },
  // /series-a-saas primary booking links. Page headings stay as they are.
  "series-a-saas": { a2: "1", a5: "1", a6: "2" },
};

/** Add a2, a5, and a6 only when this help value has a clean Calendly answer. */
export function applyCalendlyPrefill(url: URL, help: string | string[] | undefined): void {
  if (typeof help !== "string") return;
  const prefill = HELP_PREFILL[help];
  if (!prefill) return;
  for (const key of PREFILL_KEYS) {
    const value = prefill[key];
    if (value) url.searchParams.set(key, value);
  }
}
