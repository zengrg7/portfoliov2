"use client";

import { useRef, useSyncExternalStore } from "react";
import { THEME_STORAGE_KEY, type Theme } from "@/lib/theme";

// The new theme grows out of the button as a circle. Values mirror --dur-4 and --ease-out in globals.css:
// a strong ease-out, so the circle answers the click at once and slows as it fills the screen.
const REVEAL_MS = 600;
const REVEAL_EASING = "cubic-bezier(0.22, 1, 0.36, 1)";
// Set on <html> while switching: colours change at once instead of fading (see globals.css).
const SWITCHING_CLASS = "theme-switching";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const getTheme = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");
const getServerTheme = (): Theme | null => null;

/** Sun that morphs into a moon. Its state comes from data-theme in CSS, so server and client markup match. */
function SunMoonIcon() {
  return (
    <svg className="sun-moon" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <mask id="sun-moon-mask">
        <rect width="24" height="24" fill="white" />
        <circle className="sun-moon-cut" cx="24" cy="10" r="6" fill="black" />
      </mask>
      <circle className="sun-moon-core" cx="12" cy="12" r="6" fill="currentColor" mask="url(#sun-moon-mask)" />
      <g className="sun-moon-beams" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
      </g>
    </svg>
  );
}

/** Icon-only theme switch. */
export function ThemeToggle() {
  const theme = useSyncExternalStore<Theme | null>(subscribe, getTheme, getServerTheme);
  const button = useRef<HTMLButtonElement>(null);

  const toggle = () => {
    const root = document.documentElement;
    // Flip whatever theme is current when the switch actually happens: the view transition calls
    // this asynchronously, so two quick clicks each flip it instead of both setting the same value.
    const apply = () => {
      const next: Theme = getTheme() === "dark" ? "light" : "dark";
      root.classList.add(SWITCHING_CLASS);
      root.dataset.theme = next;
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Storage can be blocked; the theme still applies for this visit.
      }
    };
    const settle = () => root.classList.remove(SWITCHING_CLASS);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("startViewTransition" in document) || reduce || !button.current) {
      apply();
      // read a style so the new colours apply with transitions off, then turn them back on
      void getComputedStyle(root).color;
      settle();
      return;
    }

    // Circle centred on the button, ending at the farthest viewport corner.
    const rect = button.current.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const transition = document.startViewTransition(apply);
    transition.ready
      .then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: REVEAL_MS, easing: REVEAL_EASING, pseudoElement: "::view-transition-new(root)" },
        );
      })
      // A skipped transition (hidden tab, rapid clicks) rejects `ready`; the theme still applies.
      .catch(() => {});
    transition.finished.finally(settle);
  };

  const label =
    theme === null ? "Toggle colour theme" : theme === "dark" ? "Switch to light theme" : "Switch to dark theme";

  return (
    <button
      ref={button}
      type="button"
      onClick={toggle}
      aria-label={label}
      className="theme-toggle grid size-11 cursor-pointer place-items-center rounded-md border-0 bg-transparent p-0 text-fg"
    >
      <SunMoonIcon />
    </button>
  );
}
