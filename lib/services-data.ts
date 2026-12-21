/**
 * Structured content for Fractional Recruiting partnerships and fixed-scope
 * Talent Projects. Pricing is intentionally not part of this data. Engagement
 * cost is scoped through conversation, not published on the site.
 */

import { PRIMARY_CTA_LABEL } from "@/lib/constants";

export interface FractionalPlan {
  name: string;
  positioning: string;
  bestFor: string;
  capacity?: string;
  features: string[];
  engagement?: string;
  badge?: string;
  featured?: boolean;
  ctaLabel: string;
  ctaHref: string;
  trackId: string;
}

export const FRACTIONAL_PLANS: FractionalPlan[] = [
  {
    name: "Foundational",
    positioning: "Cover one or two priority searches. 90-day initial commitment.",
    bestFor:
      "Give critical roles a dedicated recruiter, working directly with your founders, hiring managers and in-house recruiter.",
    features: [
      "Recruiting strategy",
      "Role intake and calibration",
      "Candidate sourcing",
      "Passive candidate outreach",
      "Candidate screening",
      "Candidate presentation",
      "Interview coordination",
      "Candidate communication",
      "Async weekly pipeline updates in your ATS",
      "Live syncs when calibration or a decision needs a conversation",
      "Hiring-manager partnership",
    ],
    ctaLabel: PRIMARY_CTA_LABEL,
    ctaHref: "/book?help=search",
    trackId: "pricing_foundational",
  },
  {
    name: "Growth",
    positioning: "Run several searches across teams. 90-day initial commitment.",
    featured: true,
    bestFor: "For companies actively scaling and hiring across multiple functions.",
    features: [
      "Everything in Foundational",
      "Ongoing role calibration",
      "Talent-market mapping",
      "Interview process optimization",
      "Working inside your ATS on the searches you hand off",
      "Compensation-market insight",
      "Employer messaging and outreach strategy",
      "Offer support",
      "Hiring planning",
    ],
    ctaLabel: PRIMARY_CTA_LABEL,
    ctaHref: "/book?help=search",
    trackId: "pricing_growth",
  },
];

export interface TalentProject {
  id: string;
  category: string;
  name: string;
  description: string;
  deliverables: string[];
  duration?: string;
  kicker?: string;
  ctaLabel: string;
  ctaHref: string;
  featured?: boolean;
  secondary?: {
    label: string;
    href: string;
  };
}

export const TALENT_PROJECTS: TalentProject[] = [
  {
    id: "sourcing-sprint",
    category: "Sourcing",
    name: "Sourcing Sprint",
    description:
      "We map the market, reach out to candidates and present a calibrated slate. Your team takes it from interviews through offer. Live recruiter screening is an optional add-on for the initial phone screens.",
    deliverables: [
      "Candidate profile calibration",
      "Talent-market mapping",
      "Passive candidate outreach",
      "Candidate presentation",
    ],
    kicker: "Fixed fee, one role, 2 weeks",
    ctaLabel: PRIMARY_CTA_LABEL,
    ctaHref: "/book?help=sourcing",
    secondary: {
      label: "See the Sourcing Sprint",
      href: "/talent-projects/sourcing-sprint",
    },
    featured: true,
  },
  {
    id: "recruiting-audit",
    category: "Process",
    name: "Recruiting Audit",
    description: "We find what's slowing down your hiring and give you a practical plan to fix it.",
    deliverables: [
      "Current-state assessment",
      "Funnel and bottleneck analysis",
      "Interview and ATS review",
      "30/60/90-day action plan",
    ],
    kicker: "A fixed-scope talent project",
    ctaLabel: PRIMARY_CTA_LABEL,
    ctaHref: "/book?help=operations",
    secondary: {
      label: "See the Recruiting Audit",
      href: "/talent-projects/recruiting-audit",
    },
    featured: true,
  },
  {
    id: "ats-setup",
    category: "Systems",
    name: "ATS Setup + Optimization",
    description: "Set up or clean up the systems and workflows that power your recruiting process.",
    deliverables: [
      "ATS configuration",
      "Hiring and interview stages",
      "Scorecards and templates",
      "Reporting and automations",
    ],
    ctaLabel: PRIMARY_CTA_LABEL,
    ctaHref: "/book?help=operations",
  },
  {
    id: "process-design",
    category: "Process",
    name: "Hiring Process Design",
    description: "Build a consistent hiring process before recruiting volume gets out of control.",
    deliverables: [
      "Intake and job description framework",
      "Interview structure and scorecards",
      "Candidate communication framework",
      "Hiring SOP",
    ],
    ctaLabel: PRIMARY_CTA_LABEL,
    ctaHref: "/book?help=operations",
  },
  {
    id: "job-architecture",
    category: "Systems",
    name: "Job Architecture + Scorecards",
    description: "Create the structure your hiring team needs to consistently evaluate the right candidates.",
    deliverables: [
      "Job description framework",
      "Role competencies and candidate profile",
      "Scorecards and interview criteria",
    ],
    ctaLabel: PRIMARY_CTA_LABEL,
    ctaHref: "/book?help=operations",
  },
  {
    id: "hiring-strategy-intensive",
    category: "Strategy",
    name: "Hiring Strategy Intensive",
    description: "A focused working session to clarify your hiring priorities, recruiting strategy and next steps.",
    deliverables: [
      "Hiring plan and role prioritization",
      "Recruiting strategy and capacity",
      "Written strategy and action plan",
    ],
    kicker: "Half-day or full-day",
    ctaLabel: PRIMARY_CTA_LABEL,
    ctaHref: "/book?help=operations",
  },
];
