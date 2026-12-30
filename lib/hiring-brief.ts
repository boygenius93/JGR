export const BRIEF_PATH = "/resources/hiring-brief";
export const BRIEF_FORM_ID = "63ca97c0-85db-42e1-a14b-76bd0ab765c2";
export const BRIEF_PITCH = "One hiring decision and one practical tool every other week, for leaders building teams in SaaS.";

/** Same utm_source / utm_medium / utm_campaign as existing inline Hiring Brief CTAs. */
export const BRIEF_INLINE_UTM_SOURCE = "website";
export const BRIEF_INLINE_UTM_MEDIUM = "inline_cta";
export const BRIEF_INLINE_UTM_CAMPAIGN = "hiring_brief";

export const BRIEF_QUIET_CONTENT = [
  "guide_how-to-audit-your-recruiting-process",
  "guide_first-sales-hire",
  "guide_recruiting-partnership",
  "guide_when-to-hire-a-fractional-recruiter",
  "homepage_hero",
  "book",
  "contact",
] as const;

export type BriefQuietContent = (typeof BRIEF_QUIET_CONTENT)[number];

/** Query before hash so AttributionTracker and the hub subscribe target both work. */
export function briefSubscribeHref(content: BriefQuietContent): string {
  const params = new URLSearchParams({
    utm_source: BRIEF_INLINE_UTM_SOURCE,
    utm_medium: BRIEF_INLINE_UTM_MEDIUM,
    utm_campaign: BRIEF_INLINE_UTM_CAMPAIGN,
    utm_content: content,
  });
  return `${BRIEF_PATH}?${params.toString()}#subscribe`;
}

export function briefQuietTrackId(content: BriefQuietContent): string {
  return `hiring_brief_${content.replace(/-/g, "_")}`;
}

export type HiringBriefIssue = {
  slug: string;
  path: string;
  issueNumber: number;
  title: string;
  subtitle: string;
  publishedDate: string;
  displayDate: string;
  author: string;
  signoff: string;
};

export const ISSUE_1: HiringBriefIssue = {
  slug: "most-sourcing-problems-are-actually-decision-problems",
  path: "/resources/hiring-brief/most-sourcing-problems-are-actually-decision-problems",
  issueNumber: 1,
  title: 'Most "sourcing problems" are actually decision problems.',
  subtitle: "Before you ask for more candidates, name who owns the next call.",
  publishedDate: "2027-01-20",
  displayDate: "January 20, 2027",
  author: "Derek Johnson",
  signoff: "Derek & Simone",
};

export const HIRING_BRIEF_ISSUES: readonly HiringBriefIssue[] = [ISSUE_1];

export function getHiringBriefIssue(slug: string): HiringBriefIssue | undefined {
  return HIRING_BRIEF_ISSUES.find((issue) => issue.slug === slug);
}
