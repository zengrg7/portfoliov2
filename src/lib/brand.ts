/**
 * Brand values for places CSS variables can't reach: the Open Graph image, the web manifest and
 * the browser theme colour. The colours mirror the light and dark tokens in globals.css; change both together.
 */
export const brand = {
  paper: "#FAF6F2", // --bg (light), also the logo ink
  ink: "#1F1C1A", // --fg (light)
  muted: "#5E5B57", // --muted (light)
  accent: "#B94E3F", // --accent-fill (light)
  night: "#272421", // --bg (dark)
  /**
   * The Open Graph image's glow and grid: the --glow and --grid colours, made stronger
   * (0.18 vs 0.13, 0.06 vs 0.038) so they still show in a small link-preview thumbnail.
   */
  ogGlow: "rgba(222,113,101,0.18)",
  ogGrid: "rgba(31,28,26,0.06)",
} as const;

/**
 * The "bg" monogram on its 64×64 tile: a stem and bowl for "b", a bowl and descender for "g".
 * LogoMark, the Open Graph image and every app icon (src/app/icon.tsx, apple-icon.tsx and the
 * manifest icons under /brand/) draw from this. Only src/app/favicon.ico is a static export,
 * because Next.js can't generate it: regenerate that file when the mark changes, with
 * `node --experimental-strip-types scripts/generate-favicon.mjs`.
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

/**
 * The mark as a standalone SVG string, for places that take an image URL. `square` drops the
 * rounded corners, for icons the platform masks itself (Apple touch icon, maskable icon).
 */
export function logoMarkSvg({ square = false }: { square?: boolean } = {}): string {
  const paths = logoMark.paths.map((d) => `<path d="${d}"/>`).join("");
  const rx = square ? 0 : logoMark.radius;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${logoMark.viewBox}"><rect width="64" height="64" rx="${rx}" fill="${brand.accent}"/><g fill="none" stroke="${brand.paper}" stroke-width="${logoMark.strokeWidth}">${paths}</g></svg>`;
}

/** The same SVG as a data URL. */
export const logoMarkDataUrl = (options?: { square?: boolean }) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(logoMarkSvg(options))}`;

/**
 * Manifest icons, served at /brand/<file> and rendered by src/app/brand/[file]. next.config.ts
 * reads this list for their cache header, so this file must not import anything.
 * Maskable icons are square: the platform crops them. */
export const brandIcons = [
  { file: "icon-192.png", size: 192, maskable: false },
  { file: "icon-512.png", size: 512, maskable: false },
  { file: "icon-maskable-512.png", size: 512, maskable: true },
] as const;
