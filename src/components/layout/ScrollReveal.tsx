"use client";

import { useEffect } from "react";

// Reveal a block once its top is this far up from the viewport's bottom edge, so the entrance
// plays where it can be seen, not just under the fold. Short blocks at the very end of the page
// that never get this high are caught by the bottom-of-page check below.
const TRIGGER_MARGIN = "-18%";
const MAX_STAGGER_STEPS = 4;

// Experience timelines: the line's tip is held this far down the viewport while it draws.
const RAIL_TIP_AT = 0.6;

/**
 * Draws each Experience `.story-rail` down as you scroll, led by its tip, and pops each role's
 * dot as the tip reaches it. Progress only ever goes up, so like every other entrance it plays
 * once: scrolling back up never undraws it. Without this (no JS, reduced motion) the CSS
 * default shows the line fully drawn.
 */
function useStoryRails() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rails = Array.from(document.querySelectorAll<HTMLElement>(".story-rail")).map((el) => ({
      el,
      progress: 0,
      dots: Array.from(el.querySelectorAll<HTMLElement>(".story-dot")),
    }));
    if (rails.length === 0) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const tipLine = window.innerHeight * RAIL_TIP_AT;
      for (const rail of rails) {
        if (rail.progress >= 1) continue;
        const box = rail.el.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, (tipLine - box.top) / box.height));
        if (progress <= rail.progress) continue;
        rail.progress = progress;
        rail.el.style.setProperty("--rail-p", progress.toFixed(4));
        for (const dot of rail.dots) {
          const dotBox = dot.getBoundingClientRect();
          if (dotBox.top + dotBox.height / 2 <= tipLine) dot.dataset.lit = "";
        }
      }
      if (rails.every((rail) => rail.progress >= 1)) stop();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };

    // Arm with transitions off, so a timeline already on screen doesn't visibly undraw first.
    for (const rail of rails) {
      rail.el.dataset.rail = "arming";
      rail.el.style.setProperty("--rail-p", "0");
    }
    update();
    void document.body.offsetHeight; // apply the armed state before transitions turn on
    for (const rail of rails) rail.el.dataset.rail = "live";
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      stop();
      // on unmount, fall back to the fully drawn default
      for (const rail of rails) {
        delete rail.el.dataset.rail;
        rail.el.style.removeProperty("--rail-p");
        for (const dot of rail.dots) delete dot.dataset.lit;
      }
    };
  }, []);
}

/**
 * Plays the entrance animation on each `.reveal` block when it scrolls into view.
 * Only blocks still below the fold when this runs are hidden, so the page reads fine
 * before hydration, without JavaScript, and with reduced motion (then nothing is hidden).
 */
export function ScrollReveal() {
  useStoryRails();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    // Only blocks wholly below the fold are hidden: anything already painted stays put.
    const pending = new Set(
      Array.from(document.querySelectorAll<HTMLElement>(".reveal")).filter(
        (el) => el.getBoundingClientRect().top >= window.innerHeight,
      ),
    );
    if (pending.size === 0) return;

    const reveal = (els: HTMLElement[]) => {
      els.forEach((el, step) => {
        if (el.matches(":focus-within")) {
          // Already showing for a keyboard user: just unmark it, with no entrance to play.
          delete el.dataset.reveal;
        } else {
          // --stagger-block (globals.css): the gap between blocks that come into view together
          el.style.setProperty("--reveal-delay", `calc(${Math.min(step, MAX_STAGGER_STEPS)} * var(--stagger-block))`);
          el.dataset.reveal = "in";
        }
        pending.delete(el);
        observer.unobserve(el);
        inFull.unobserve(el);
      });
      if (pending.size === 0) cleanup();
    };

    const onEntries = (entries: IntersectionObserverEntry[]) =>
      reveal(entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement));
    const observer = new IntersectionObserver(onEntries, { rootMargin: `0px 0px ${TRIGGER_MARGIN} 0px` });
    // A short block near the end of the page (the footer) may never get above the trigger
    // line; reveal it as soon as it is wholly on screen instead of leaving a blank band.
    // Filter on the ratio, not isIntersecting, so no browser can fire this one at the bottom edge.
    const inFull = new IntersectionObserver(
      (entries) => reveal(entries.filter((e) => e.intersectionRatio >= 0.99).map((e) => e.target as HTMLElement)),
      { threshold: 1 },
    );

    // Safety net: at the bottom of the page, show whatever is left (blocks skipped by an
    // anchor jump, or a last block too short to cross the trigger line).
    const onScroll = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) reveal([...pending]);
    };

    // Tabbing into a block that hasn't been revealed yet shows it at once (see reveal()),
    // along with any blocks nested inside it, such as the Contact title in its panel.
    const onFocusIn = (event: FocusEvent) => {
      const target = event.target as Element;
      const holders = [...pending].filter((el) => el.contains(target));
      reveal([...pending].filter((el) => holders.some((holder) => holder.contains(el))));
    };

    const cleanup = () => {
      observer.disconnect();
      inFull.disconnect();
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("focusin", onFocusIn);
      // on unmount (or a dev remount), never leave a block hidden with nothing to reveal it
      for (const el of pending) delete el.dataset.reveal;
    };

    for (const el of pending) {
      el.dataset.reveal = "pending";
      observer.observe(el);
      inFull.observe(el);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("focusin", onFocusIn);
    return cleanup;
  }, []);

  return null;
}
