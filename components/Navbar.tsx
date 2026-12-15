"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { NAV_LINKS, PRIMARY_CTA_HREF } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close the mobile menu on route/hash navigation.
  useEffect(() => {
    if (!open) return;
    function onHashChange() {
      setOpen(false);
    }
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-200",
        scrolled || open
          ? "border-stone-200 bg-ivory/95 backdrop-blur"
          : "border-transparent bg-ivory/0"
      )}
    >
      <Container className="flex h-[72px] items-center justify-between gap-3">
        <Logo />

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-stone-600 transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button href={PRIMARY_CTA_HREF} size="md" trackId="nav_book_hiring_call">
            Book a Hiring Call
          </Button>
        </div>

        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <Button href={PRIMARY_CTA_HREF} size="md" className="whitespace-nowrap px-3 py-2 text-[13px] leading-none" trackId="mobile_nav_book_hiring_call">
            Book a Hiring Call
          </Button>
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-md text-ink"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
            {open ? (
              <path d="M4 4L18 18M18 4L4 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            ) : (
              <path d="M2 6H20M2 11H20M2 16H20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            )}
          </svg>
        </button>
        </div>
      </Container>

      {open ? (
        <div id="mobile-menu" className="border-t border-stone-200 bg-ivory lg:hidden">
          <Container className="flex flex-col gap-1 py-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-base font-medium text-ink hover:bg-stone-50"
              >
                {link.label}
              </Link>
            ))}
            <Button
              href={PRIMARY_CTA_HREF}
              size="lg"
              className="mt-3 w-full"
              trackId="mobile_menu_book_hiring_call"
              onClick={() => setOpen(false)}
            >
              Book a Hiring Call
            </Button>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
