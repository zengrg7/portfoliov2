/** The "bg" monogram. The tile follows the theme's accent fill. */
export function LogoMark({ size = 36, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect width="64" height="64" rx="6" fill="var(--accent-fill)" />
      <g fill="none" stroke="#FAF9F5" strokeWidth="5.5">
        <path d="M14.5 10.5V40.5" />
        <circle cx="22" cy="31.5" r="7.5" />
        <circle cx="42" cy="31.5" r="7.5" />
        <path d="M49.5 22.5V44A7.5 7.5 0 0 1 42 51.5H36" />
      </g>
    </svg>
  );
}
