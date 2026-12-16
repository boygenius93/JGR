import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { SITE_NAME } from "@/lib/constants";

/**
 * The Ascent mark alone. The header and footer use the official lockup
 * files instead of drawing the wordmark here.
 */
export function AscentMark({ className, dark = false }: { className?: string; dark?: boolean }) {
  const dim = dark ? "#9C978A" : "#79766D";
  const mid = dark ? "#DCD9D0" : "#454339";
  const accent = dark ? "#7A6BFF" : "#4536D9";

  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <line x1="14" y1="46" x2="32" y2="28" stroke={dim} strokeWidth="6" strokeLinecap="round" />
      <line x1="32" y1="28" x2="50" y2="14" stroke={accent} strokeWidth="6" strokeLinecap="round" />
      <circle cx="14" cy="46" r="6" fill={dim} />
      <circle cx="32" cy="28" r="7.5" fill={mid} />
      <circle cx="50" cy="14" r="9.5" fill={accent} />
    </svg>
  );
}

const LOCKUP = {
  light: "/brand/JGR-logo-primary-on-light.svg",
  dark: "/brand/JGR-logo-primary-on-dark.svg",
} as const;

export function Logo({ className, dark = false }: { className?: string; dark?: boolean }) {
  return (
    <Link
      href="/"
      className={cn("inline-flex min-h-11 shrink-0 items-center py-2 -my-2", className)}
      aria-label={`${SITE_NAME} home`}
    >
      <Image
        src={dark ? LOCKUP.dark : LOCKUP.light}
        alt=""
        width={1178}
        height={240}
        unoptimized
        className="h-7 w-auto"
      />
    </Link>
  );
}
