import { logoMark } from "@/lib/brand";

/** The "bg" monogram. The tile follows the theme's accent fill. */
export function LogoMark({ size = 36, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={logoMark.viewBox}
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect width="64" height="64" rx={logoMark.radius} fill="var(--accent-fill)" />
      <g fill="none" stroke="var(--logo-ink)" strokeWidth={logoMark.strokeWidth}>
        {logoMark.paths.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
}
