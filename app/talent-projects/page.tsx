import { TalentProjects } from "@/components/sections/TalentProjects";
import { CTASection } from "@/components/CTASection";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Sourcing Sprints and Recruiting Audits",
  description:
    "Fixed-scope talent projects: a Sourcing Sprint for one role, a Recruiting Audit, ATS setup, interview design and scorecards. No ongoing commitment.",
  path: "/talent-projects",
});

export default function TalentProjectsPage() {
  return (
    <>
      <TalentProjects />
      <CTASection />
    </>
  );
}
