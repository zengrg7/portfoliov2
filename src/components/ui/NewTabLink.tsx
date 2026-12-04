import type { ReactNode } from "react";
import { copy } from "@/content/copy";

/** A link that opens in a new tab. `label` is its accessible name; the new-tab note is appended. */
export function NewTabLink({
  href,
  label,
  className,
  children,
}: {
  href: string;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} ${copy.newTab}`} className={className}>
      {children}
    </a>
  );
}
