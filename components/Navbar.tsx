"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { NAV_LINKS, PRIMARY_CTA_HREF, WHO_WE_HELP_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const desktopLink =
  "inline-flex min-h-11 min-w-11 items-center px-2 -mx-2 text-sm font-medium text-stone-600 transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";
const activeLink = "text-accent";
const menuLink =
  "flex min-h-11 items-center rounded-md px-3 text-base font-medium text-ink hover:bg-stone-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

function isCurrent(pathname: string, href: string) {
  return pathname === href;
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0 transition-transform", open && "rotate-180")}
    >
      <path d="M3.5 6L8 10.5L12.5 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Navbar({ showTalentNetwork = false }: { showTalentNetwork?: boolean }) {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [whoOpen, setWhoOpen] = useState(false);
  const [whoMobileOpen, setWhoMobileOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const desktopWhoRef = useRef<HTMLDivElement>(null);
  const whoButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const whoOpenRef = useRef(false);
  const hoverOpenTimer = useRef<number | null>(null);
  const desktopMenuId = useId();
  const mobileMenuId = useId();
  const whoHelpsActive = WHO_WE_HELP_LINKS.some((link) => isCurrent(pathname, link.href));
  const showBuyerCta = pathname !== "/candidates";

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
    setWhoOpen(false);
    setWhoMobileOpen(false);
  }

  function setWhoOpenState(next: boolean) {
    whoOpenRef.current = next;
    setWhoOpen(next);
  }

  function clearHoverOpenTimer() {
    if (hoverOpenTimer.current === null) return;
    window.clearTimeout(hoverOpenTimer.current);
    hoverOpenTimer.current = null;
  }

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    clearHoverOpenTimer();
    whoOpenRef.current = false;
  }, [pathname]);

  useEffect(() => {
    if (!whoOpen) return;
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setWhoOpenState(false);
      whoButtonRef.current?.focus();
    }
    function onPointer(event: MouseEvent) {
      if (!desktopWhoRef.current?.contains(event.target as Node)) setWhoOpenState(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, [whoOpen]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButtonRef.current?.focus();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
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
          {NAV_LINKS.map((link) =>
            "children" in link ? (
              <div
                key={link.label}
                ref={desktopWhoRef}
                className="relative"
                onPointerEnter={(event) => {
                  if (event.pointerType !== "mouse") return;
                  // Let a click in this same gesture toggle before hover opens the menu.
                  clearHoverOpenTimer();
                  hoverOpenTimer.current = window.setTimeout(() => {
                    hoverOpenTimer.current = null;
                    setWhoOpenState(true);
                  }, 0);
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType !== "mouse") return;
                  clearHoverOpenTimer();
                  setWhoOpenState(false);
                }}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setWhoOpenState(false);
                }}
              >
                <button
                  ref={whoButtonRef}
                  type="button"
                  className={cn(desktopLink, "inline-flex items-center gap-1", whoHelpsActive && activeLink)}
                  aria-expanded={whoOpen}
                  aria-controls={desktopMenuId}
                  aria-haspopup="true"
                  data-track={link.trackId}
                  onClick={(event) => {
                    if (event.detail === 0) return;
                    clearHoverOpenTimer();
                    setWhoOpenState(!whoOpenRef.current);
                  }}
                  onKeyDown={(event) => {
                    if (event.key !== "Enter" && event.key !== " " && event.key !== "ArrowDown") return;
                    event.preventDefault();
                    setWhoOpenState(true);
                  }}
                >
                  {link.label}
                  <Chevron open={whoOpen} />
                </button>
                <div
                  id={desktopMenuId}
                  hidden={!whoOpen}
                  className="absolute left-0 top-full z-50 min-w-64 pt-2"
                >
                  <ul className="rounded-md border border-stone-200 bg-ivory p-2 shadow-raised">
                    {link.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          data-track={child.trackId}
                          aria-current={isCurrent(pathname, child.href) ? "page" : undefined}
                          className={cn(
                            "flex min-h-11 items-center rounded-md px-3 text-sm font-medium text-stone-600 hover:bg-stone-50 hover:text-ink",
                            isCurrent(pathname, child.href) && activeLink
                          )}
                          onClick={() => setWhoOpenState(false)}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                data-track={link.trackId}
                aria-current={isCurrent(pathname, link.href) ? "page" : undefined}
                className={cn(desktopLink, isCurrent(pathname, link.href) && activeLink)}
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden lg:block">
          {showBuyerCta ? (
            <Button href={PRIMARY_CTA_HREF} size="md" trackId="nav_book_hiring_call">
              Book a Hiring Call
            </Button>
          ) : (
            <span
              aria-hidden="true"
              className="invisible inline-flex min-h-11 min-w-11 select-none items-center px-5 py-2.5 text-sm font-semibold"
            >
              Book a Hiring Call
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          {showBuyerCta ? (
            <Button href={PRIMARY_CTA_HREF} size="md" className="min-h-11 whitespace-nowrap px-3 text-[13px]" trackId="mobile_nav_book_hiring_call">
              Book a Hiring Call
            </Button>
          ) : null}
          <button
            ref={menuButtonRef}
            type="button"
            className="flex h-11 min-h-11 w-11 min-w-11 items-center justify-center rounded-md text-ink"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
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
          <Container className="flex flex-col gap-1 py-4">
            {NAV_LINKS.map((link) =>
              "children" in link ? (
                <div key={link.label}>
                  <button
                    type="button"
                    className={cn(menuLink, "w-full justify-between", whoHelpsActive && activeLink)}
                    aria-expanded={whoMobileOpen}
                    aria-controls={mobileMenuId}
                    data-track={link.trackId.replace(/^nav_/, "mobile_menu_")}
                    onClick={() => setWhoMobileOpen((value) => !value)}
                  >
                    {link.label}
                    <Chevron open={whoMobileOpen} />
                  </button>
                  {whoMobileOpen ? (
                    <ul id={mobileMenuId} className="pb-1">
                      {link.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={() => setOpen(false)}
                            data-track={child.trackId.replace(/^nav_/, "mobile_menu_")}
                            aria-current={isCurrent(pathname, child.href) ? "page" : undefined}
                            className={cn(menuLink, "pl-8", isCurrent(pathname, child.href) && activeLink)}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  data-track={link.trackId.replace(/^nav_/, "mobile_menu_")}
                  aria-current={isCurrent(pathname, link.href) ? "page" : undefined}
                  className={cn(menuLink, isCurrent(pathname, link.href) && activeLink)}
                >
                  {link.label}
                </Link>
              )
            )}
            {showTalentNetwork ? (
              <Link
                href="/candidates"
                onClick={() => setOpen(false)}
                data-track="mobile_menu_talent_network"
                className={menuLink}
              >
                Looking for a role? Join the JGR Talent Network
              </Link>
            ) : null}
            {showBuyerCta ? (
              <Button
                href={PRIMARY_CTA_HREF}
                size="lg"
                className="mt-3 w-full"
                trackId="mobile_menu_book_hiring_call"
                onClick={() => setOpen(false)}
              >
                Book a Hiring Call
              </Button>
            ) : null}
          </Container>
        </div>
      ) : null}
    </header>
  );
}
