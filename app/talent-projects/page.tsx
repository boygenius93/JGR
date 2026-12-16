import { TalentProjects } from "@/components/sections/TalentProjects";
import { CTASection } from "@/components/CTASection";
import { BreadcrumbJsonLd } from "@/components/BreadcrumbJsonLd";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Sourcing Sprints and Recruiting Audits",
  description:
    "Fixed-scope talent projects from JGR Talent: a Sourcing Sprint for one role, a Recruiting Audit, ATS setup, interview design and scorecards. No ongoing commitment.",
  path: "/talent-projects",
});

export default function TalentProjectsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Talent Projects", path: "/talent-projects" },
        ]}
      />
      <TalentProjects />
      <CTASection />
    </>
  );
}
