import { LogoMark } from "@/components/ui/LogoMark";
import { anchors, hash } from "@/content/copy";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { homeLinkLabel } from "@/lib/labels";

/** The logo and name, linking to the top of the page. `label` names where the link goes. */
export function HomeLink({
  label,
  logoSize,
  className,
  logoClassName,
}: {
  label: string;
  logoSize: number;
  className?: string;
  logoClassName?: string;
}) {
  return (
    <a href={hash(anchors.top)} aria-label={homeLinkLabel(label)} className={cn("min-h-11 items-center gap-3", className)}>
      <LogoMark size={logoSize} className={cn("block flex-none rounded-sm", logoClassName)} />
      <span className="font-display text-[17px] font-semibold tracking-[-0.01em]">{site.name}</span>
    </a>
  );
}
