"use client";

import { useEffect, useRef, useState, type ReactNode, type Ref } from "react";
import { cn } from "@/lib/utils";

/**
 * Scroll reveal that stays readable without JavaScript.
 *
 * Server HTML and the first client render are fully visible (`idle`).
 * After hydration, off-screen groups are armed (`is-wait`) and fade in once
 * as they near the viewport. Anything already on screen is marked shown
 * without first hiding it, so there is no blank flash. Reduced motion and a
 * missing IntersectionObserver skip straight to shown.
 */
type Phase = "idle" | "wait" | "in";

const LOOKAHEAD = 0.15;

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
    const lookahead = vh * LOOKAHEAD;
    if (rect.top <= vh + lookahead && rect.bottom >= 0) {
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

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          go("in");
          observer.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px 15% 0px" },
    );
    observer.observe(el);

    return () => {
      alive = false;
      cancelAnimationFrame(outerFrame);
      cancelAnimationFrame(innerFrame);
      observer.disconnect();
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
