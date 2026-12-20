"use client";

import { useEffect, useRef, useState, type ReactNode, type Ref } from "react";
import { cn } from "@/lib/utils";

/**
 * Scroll reveal that stays readable without JavaScript.
 *
 * Server HTML and the first client render are fully visible (`idle`).
 * After hydration, groups below the initial viewport are armed (`is-wait`)
 * and fade in once they scroll into view. Anything already on screen is
 * marked shown without first hiding it, so there is no blank flash.
 * Reduced motion and a missing IntersectionObserver skip straight to shown.
 */
type Phase = "idle" | "wait" | "in";

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  // Transitions turn on only after the hidden state has painted, so arming
  // an off-screen group does not fade it out before the visitor arrives.
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let alive = true;
    let outerFrame = 0;
    let innerFrame = 0;
    const go = (next: Phase) => {
      if (alive) setPhase(next);
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typeof IntersectionObserver === "undefined") {
      go("in");
      return () => {
        alive = false;
      };
    }

    const vh = window.innerHeight || document.documentElement.clientHeight || 1;
    const rect = el.getBoundingClientRect();
    // Only groups already inside the initial viewport start shown. Anything
    // whose top is at 90% of the viewport or lower waits, so a section
    // cannot finish its entrance before the visitor scrolls it into view.
    if (rect.top < vh * 0.9 && rect.bottom > 0) {
      go("in");
      return () => {
        alive = false;
      };
    }

    go("wait");
    outerFrame = requestAnimationFrame(() => {
      innerFrame = requestAnimationFrame(() => {
        if (alive) setReady(true);
      });
    });

    let observer: IntersectionObserver;
    const finish = () => {
      go("in");
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
    // A fast scroll can move a section from below the root to fully above it
    // without the intersection ratio crossing a threshold, so the observer
    // never fires. The scroll listener catches that miss. The observer still
    // reveals on the way in, and also reveals immediately when a callback
    // reports the section is already above the viewport.
    const onScroll = () => {
      if (!alive) return;
      if (el.getBoundingClientRect().top < 0) finish();
    };
    observer = new IntersectionObserver(
      (entries) => {
        const shouldReveal = entries.some((entry) => {
          if (entry.boundingClientRect.top < 0) return true;
          return entry.isIntersecting;
        });
        if (shouldReveal) finish();
      },
      { threshold: 0.01, rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      alive = false;
      cancelAnimationFrame(outerFrame);
      cancelAnimationFrame(innerFrame);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return { ref, phase, ready };
}

function phaseClass(phase: Phase) {
  if (phase === "wait") return "is-wait";
  if (phase === "in") return "is-in";
  return undefined;
}

export function Reveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { ref, phase, ready } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={cn("reveal", phaseClass(phase), ready && "is-ready", className)}>
      {children}
    </div>
  );
}

type StaggerTag = "div" | "ol" | "ul" | "dl";

export function Stagger({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: StaggerTag;
}) {
  const { ref, phase, ready } = useReveal<HTMLElement>();
  const classes = cn("stagger", phaseClass(phase), ready && "is-ready", className);

  if (as === "ol") {
    return (
      <ol ref={ref as Ref<HTMLOListElement>} className={classes}>
        {children}
      </ol>
    );
  }

  if (as === "ul") {
    return (
      <ul ref={ref as Ref<HTMLUListElement>} className={classes}>
        {children}
      </ul>
    );
  }

  if (as === "dl") {
    return (
      <dl ref={ref as Ref<HTMLDListElement>} className={classes}>
        {children}
      </dl>
    );
  }

  return (
    <div ref={ref as Ref<HTMLDivElement>} className={classes}>
      {children}
    </div>
  );
}
