import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Container } from "@/components/Container";
import { BRIEF_PATH } from "@/lib/hiring-brief";
import { isJobsBoardEnabled } from "@/lib/jobs-board";
import { getTalentIntakeConfig } from "@/lib/talent-network";
import { SITE_NAME, SITE_INITIALS, LINKEDIN_URL } from "@/lib/constants";

const footerLink =
  "inline-block py-1 text-sm leading-relaxed text-stone-600 underline-offset-4 hover:text-ink hover:underline focus-visible:underline";

export function Footer() {
  const year = new Date().getFullYear();
  const groups = [
    {
      title: "Services",
      links: [
        { label: "Fractional Recruiting", href: "/fractional-recruiting" },
        { label: "Talent Projects", href: "/talent-projects" },
        { label: "Who We Help", href: "/who-we-help" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "When to Hire a Fractional Recruiter", href: "/resources/when-to-hire-a-fractional-recruiter" },
        { label: "The Hiring Brief", href: BRIEF_PATH },
        { label: "FAQ", href: "/faq" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About JGR", href: "/about" },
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
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-stone-600">
              Fractional recruiting and talent acquisition support for growing
              healthcare and SaaS companies.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-3 sm:gap-x-8">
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

        <div className="mt-10 flex flex-col gap-3 border-t border-stone-200 pt-6 text-xs text-stone-500 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} {SITE_NAME} ({SITE_INITIALS}). All rights reserved.</p>
          <Link href="/privacy" className="underline-offset-4 hover:text-ink hover:underline focus-visible:underline">
            Privacy Policy
          </Link>
        </div>
      </Container>
    </footer>
  );
}
