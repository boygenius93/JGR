import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Container } from "@/components/Container";
import { BRIEF_PATH } from "@/lib/hiring-brief";
import { NAV_LINKS, CONTACT_EMAIL, SITE_NAME, SITE_INITIALS, LINKEDIN_URL } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-stone-200 bg-ivory-alt">
      <Container className="py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-stone-600">
              Fractional recruiting and talent acquisition support for growing
              healthcare and SaaS companies.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-2 sm:flex sm:gap-10">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-stone-600 hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col items-start gap-2 text-sm text-stone-600">
            <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-ink">
              {CONTACT_EMAIL}
            </a>
            <Link href={BRIEF_PATH} className="hover:text-ink">The Hiring Brief</Link>
            {LINKEDIN_URL ? (
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ink"
              >
                LinkedIn
              </a>
            ) : null}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-stone-200 pt-6 text-xs text-stone-500 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} {SITE_NAME} ({SITE_INITIALS}). All rights reserved.</p>
          <Link href="/privacy" className="hover:text-ink">
            Privacy Policy
          </Link>
        </div>
      </Container>
    </footer>
  );
}
