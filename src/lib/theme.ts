import { brand } from "./brand";

export type Theme = "light" | "dark";

/** Browser theme colour for each theme: the page background. */
export const THEME_COLOR: Record<Theme, string> = { light: brand.paper, dark: brand.night };

export const THEME_STORAGE_KEY = "theme";

/**
 * Runs in <head> before first paint so the page never flashes the wrong theme.
 * Order: saved choice, then the OS preference, then light. Blocked storage (some private
 * modes) skips straight to the OS preference.
 * It also points the theme-color tags at that theme, so the browser chrome matches a saved choice
 * from first paint. Tags that come after the script in <head> are set once the document is parsed.
 */
export const themeInitScript = `(function(){var t=null;try{t=localStorage.getItem("${THEME_STORAGE_KEY}")}catch(e){}if(t!=="light"&&t!=="dark"){try{t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}catch(e){t="light"}}document.documentElement.dataset.theme=t;var c=${JSON.stringify(THEME_COLOR)}[t];function s(){var m=document.querySelectorAll('meta[name="theme-color"]');for(var i=0;i<m.length;i++)m[i].content=c;return m.length}if(!s())document.addEventListener("DOMContentLoaded",s)})();`;
