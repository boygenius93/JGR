import { TalentProjects } from "@/components/sections/TalentProjects";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Recruiting Operations Projects",
  description:
    "Fixed-scope recruiting operations projects: ATS setup, interview process design, scorecards, and sourcing sprints. No ongoing commitment.",
  path: "/talent-projects",
});

export default function TalentProjectsPage() {
  return <TalentProjects />;
}
