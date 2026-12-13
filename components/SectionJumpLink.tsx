"use client";

import type { ReactNode } from "react";

export function SectionJumpLink({
  href,
  className,
  trackId,
  children,
}: {
  href: string;
  className: string;
  trackId?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={className}
      data-track={trackId}
      onClick={(event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        // Let the browser handle new fragments and history. Explicitly jump
        // again if this fragment is already in the URL and the visitor moved.
        if (window.location.hash !== href) return;
        const target = document.getElementById(href.slice(1));
        if (!target) return;
        event.preventDefault();
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: "start" });
      }}
    >
      {children}
    </a>
  );
}
