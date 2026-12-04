/**
 * Brand values for places CSS variables can't reach: the Open Graph image, the web manifest and
 * the browser theme colour. They mirror the light and dark tokens in globals.css; change both together.
 */
export const brand = {
  paper: "#FAF9F5", // --bg (light), also the logo ink
  ink: "#1F1E1D", // --fg (light)
  muted: "#5E5D59", // --muted (light)
  accent: "#B4552F", // --accent-fill (light)
  night: "#262624", // --bg (dark)
  glow: "rgba(217,119,87,0.18)",
  grid: "rgba(31,30,29,0.04)",
} as const;

/**
 * The "bg" monogram on its 64×64 tile: a stem and bowl for "b", a bowl and descender for "g".
 * LogoMark and the Open Graph image draw from this. src/app/icon.svg and the PNGs in
 * public/brand/ are exports of the same mark; regenerate them when it changes.
 */
export const logoMark = {
  viewBox: "0 0 64 64",
  radius: 6,
  strokeWidth: 5.5,
  paths: [
    "M14.5 10.5V40.5",
    "M14.5 31.5a7.5 7.5 0 1 0 15 0a7.5 7.5 0 1 0 -15 0",
    "M34.5 31.5a7.5 7.5 0 1 0 15 0a7.5 7.5 0 1 0 -15 0",
    "M49.5 22.5V44A7.5 7.5 0 0 1 42 51.5H36",
  ],
} as const;

/** The mark as a standalone SVG string, for places that take an image URL. */
export function logoMarkSvg(tile: string, ink: string): string {
  const paths = logoMark.paths.map((d) => `<path d="${d}"/>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${logoMark.viewBox}"><rect width="64" height="64" rx="${logoMark.radius}" fill="${tile}"/><g fill="none" stroke="${ink}" stroke-width="${logoMark.strokeWidth}">${paths}</g></svg>`;
}
