export const BRIEF_PATH = "/resources/hiring-brief";
export const BRIEF_FORM_ID = "63ca97c0-85db-42e1-a14b-76bd0ab765c2";
export const BRIEF_PITCH = "One hiring decision and one practical tool every other week, for leaders building teams in SaaS.";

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
