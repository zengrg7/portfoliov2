import { brand } from "./brand";

export type Theme = "light" | "dark";

/** Browser theme colour for each theme: the page background. */
export const THEME_COLOR: Record<Theme, string> = { light: brand.paper, dark: brand.night };

export const THEME_STORAGE_KEY = "theme";

/**
 * Runs in <head> before first paint so the page never flashes the wrong theme.
 * Order: saved choice, then the OS preference, then light.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="light"}})();`;
