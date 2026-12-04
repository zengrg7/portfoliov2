"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { copy } from "@/content/copy";
import { prefersReducedMotion } from "@/lib/motion";
import { THEME_COLOR, THEME_STORAGE_KEY, type Theme } from "@/lib/theme";

// The new theme grows out of the button as a circle, timed by --dur-4 and --ease-out in globals.css:
// a strong ease-out, so the circle answers the click at once and slows as it fills the screen.
const REVEAL_DURATION = "--dur-4";
const REVEAL_EASING = "--ease-out";
// Set on <html> while switching: colours change at once instead of fading (see globals.css).
const SWITCHING_CLASS = "theme-switching";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const getTheme = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");
const getServerTheme = (): Theme | null => null;

/** A CSS time token ("600ms" or "1s") in milliseconds. */
const toMs = (value: string) => parseFloat(value) * (value.trim().endsWith("ms") ? 1 : 1000);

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

  // Keep the theme-color tags on the page's theme when it is toggled (themeInitScript sets them on load),
  // so the browser chrome matches a saved or toggled choice.
  useEffect(() => {
    if (!theme) return;
    for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) {
      meta.content = THEME_COLOR[theme];
    }
  }, [theme]);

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

    const reduce = prefersReducedMotion();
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

    const tokens = getComputedStyle(root);
    const duration = toMs(tokens.getPropertyValue(REVEAL_DURATION));
    const easing = tokens.getPropertyValue(REVEAL_EASING).trim();

    const transition = document.startViewTransition(apply);
    transition.ready
      .then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration, easing, pseudoElement: "::view-transition-new(root)" },
        );
      })
      // A skipped transition (hidden tab, rapid clicks) rejects `ready`; the theme still applies.
      .catch(() => {});
    transition.finished.finally(settle).catch(() => {});
  };

  // The one theme-dependent thing read from state, not CSS: an aria-label can't be swapped in CSS.
  // It stays hydration-safe because the server value is null, which renders the neutral label.
  const label =
    theme === null ? copy.theme.toggle : theme === "dark" ? copy.theme.toLight : copy.theme.toDark;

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
