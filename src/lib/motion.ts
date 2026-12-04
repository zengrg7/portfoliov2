/** The reduced-motion media query. Client only: it reads `window`. */
export const reducedMotionQuery = () => window.matchMedia("(prefers-reduced-motion: reduce)");

/** True when the visitor asked for less motion. Client only: it reads `window`. */
export const prefersReducedMotion = () => reducedMotionQuery().matches;
