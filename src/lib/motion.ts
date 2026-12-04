/** True when the visitor asked for less motion. Client only: it reads `window`. */
export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
