import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Container } from "@/components/Container";
import { BRIEF_PATH } from "@/lib/hiring-brief";
import { isJobsBoardEnabled } from "@/lib/jobs-board";
import { getTalentIntakeConfig } from "@/lib/talent-network";
import { LINKEDIN_URL } from "@/lib/constants";
import { PrivacyChoicesButton } from "@/components/PrivacyChoicesButton";

const footerLink =
  "inline-flex min-h-11 min-w-11 items-center text-sm leading-relaxed text-stone-600 underline-offset-4 hover:text-ink hover:underline focus-visible:underline";

export function Footer() {
  const year = new Date().getFullYear();
  const groups = [
    {
      title: "Services",
      links: [
        { label: "SaaS Teams", href: "/series-a-saas" },
        { label: "Healthcare & Healthtech", href: "/fractional-recruiting/healthcare" },
        { label: "Fractional Recruiting", href: "/fractional-recruiting" },
        { label: "Talent Projects", href: "/talent-projects" },
        { label: "AI Talent Engineering", href: "/ai-talent-engineering" },
        { label: "Who We Help", href: "/who-we-help" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "All Resources", href: "/resources" },
        { label: "How We Work", href: "/resources/recruiting-partnership" },
        { label: "How to Audit Your Recruiting Process", href: "/resources/how-to-audit-your-recruiting-process" },
        { label: "First Sales Hire Worksheet", href: "/resources/first-sales-hire" },
        { label: "When to Hire a Fractional Recruiter", href: "/resources/when-to-hire-a-fractional-recruiter" },
        { label: "The Hiring Brief", href: BRIEF_PATH },
        { label: "FAQ", href: "/faq" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About JGR Talent", href: "/about" },
        { label: "Partners", href: "/partners" },
        { label: "Contact", href: "/contact" },
        ...(LINKEDIN_URL ? [{ label: "LinkedIn", href: LINKEDIN_URL, newTab: true }] : []),
      ],
    },
    {
      title: "For Candidates",
      links: [
        ...(getTalentIntakeConfig() ? [{ label: "Join the Talent Network", href: "/candidates" }] : []),
        ...(isJobsBoardEnabled() ? [{ label: "Open Roles", href: "/jobs" }] : []),
      ],
    },
  ].filter(({ links }) => links.length > 0);

  return (
    <footer className="border-t border-stone-200 bg-ivory-alt">
      <Container className="py-12 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,2.4fr)] lg:gap-12">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-stone-600">
              JGR Talent (Just Genius Recruiting) runs recruiting alongside growing teams in B2B SaaS, healthcare and healthtech.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-4 sm:gap-x-6">
            {groups.map(({ title, links }) => (
              <div key={title} className="min-w-0">
                <h2 className="text-sm font-semibold text-ink">{title}</h2>
                <ul className="mt-2">
                  {links.map((link) => (
                    <li key={link.href}>
                      {"newTab" in link ? (
                        <a href={link.href} target="_blank" rel="noopener noreferrer" className={footerLink}>
                          {link.label}
                        </a>
                      ) : (
                        <Link href={link.href} className={footerLink}>
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-stone-200 pt-6 text-xs text-stone-600 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} JGR Talent (Just Genius Recruiting). All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <PrivacyChoicesButton className="inline-flex min-h-11 min-w-11 items-center underline-offset-4 hover:text-ink hover:underline focus-visible:underline" />
            <Link href="/privacy" className="inline-flex min-h-11 min-w-11 items-center underline-offset-4 hover:text-ink hover:underline focus-visible:underline">
              Privacy Policy
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
