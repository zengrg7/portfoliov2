import { MaskedWords } from "@/components/ui/MaskedWords";
import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  id: string;
  label: string;
  title: string;
  className?: string;
}

/** Numbered eyebrow ("01 —— LABEL") above a section title; the label slides in, then the title rises word by word. */
export function SectionHeading({ id, label, title, className }: SectionHeadingProps) {
  return (
    <div className={cn("reveal reveal-heading flex flex-col gap-3", className)}>
      <span className="section-num text-xs font-semibold tracking-[0.12em] text-accent uppercase">
        {label}
      </span>
      <h2
        id={id}
        className="m-0 font-display text-[clamp(36px,4.5cqi,56px)] leading-none font-semibold tracking-[-0.02em]"
      >
        <MaskedWords text={title} />
      </h2>
    </div>
  );
}
