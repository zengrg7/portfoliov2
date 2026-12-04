"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { reducedMotionQuery } from "@/lib/motion";

const REVEAL_ZONE = 80; // always visible this close to the top
const IDLE_MS = 250; // slide back in once scrolling stops
const JITTER = 4; // ignore tiny scroll changes

/**
 * Sticky header that slides up while scrolling down and returns when scrolling
 * up or stops. It stays put while focus is inside (handled in CSS), and never hides when the
 * visitor asks for reduced motion, also when they turn that on mid-visit.
 */
export function AutoHideHeader({ children }: { children: ReactNode }) {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const idle = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const reduced = reducedMotionQuery();
    lastY.current = window.scrollY;

    // Scroll events already fire at most once per frame, and setState with an
    // unchanged value is a no-op, so no extra throttling is needed.
    const onScroll = () => {
      if (reduced.matches) return setHidden(false);
      const y = window.scrollY;
      const delta = y - lastY.current;
      if (y < REVEAL_ZONE) setHidden(false);
      else if (delta > JITTER) setHidden(true);
      else if (delta < -JITTER) setHidden(false);
      if (Math.abs(delta) > JITTER || y < REVEAL_ZONE) lastY.current = y;

      if (idle.current) clearTimeout(idle.current);
      idle.current = setTimeout(() => setHidden(false), IDLE_MS);
    };

    // turning reduced motion on mid-visit brings a hidden header back at once
    const onMotionChange = () => {
      if (reduced.matches) setHidden(false);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    reduced.addEventListener("change", onMotionChange);
    return () => {
      window.removeEventListener("scroll", onScroll);
      reduced.removeEventListener("change", onMotionChange);
      if (idle.current) clearTimeout(idle.current);
    };
  }, []);

  return (
    <header data-hidden={hidden} className="site-header sticky top-0 z-40 border-b border-line">
      {children}
    </header>
  );
}
