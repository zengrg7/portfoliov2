import { ArrowUp } from "@/components/ui/icons";
import { LogoMark } from "@/components/ui/LogoMark";
import { copy } from "@/content/copy";
import { site } from "@/content/site";

export function SiteFooter() {
  // The page is static, so this is the year of the last deploy.
  const year = new Date().getFullYear();
  return (
    <footer className="mx-auto mt-[clamp(56px,7cqi,96px)] max-w-[1280px] px-[clamp(16px,4cqi,48px)] pb-10 text-sm @max-[560px]:pb-4 text-muted">
      <div className="reveal reveal-fade flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line pt-6">
        <a href="#top" aria-label={`${site.name}, ${copy.footer.backToTop}`} className="inline-flex min-h-11 items-center gap-3 text-fg">
          <LogoMark size={32} className="block flex-none rounded-sm" />
          <span className="font-display text-[17px] font-semibold">{site.name}</span>
        </a>
        <span>
          {copy.footer.copyright} {year} {site.name}
        </span>
        <a href="#top" className="u-link inline-flex min-h-11 items-center gap-2 @max-[560px]:hidden">
          <span>{copy.footer.backToTop}</span>
          <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}
