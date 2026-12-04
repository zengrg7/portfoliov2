import { Download } from "@/components/ui/icons";
import { LogoMark } from "@/components/ui/LogoMark";
import { copy } from "@/content/copy";
import { nav, site } from "@/content/site";
import { AutoHideHeader } from "./AutoHideHeader";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  return (
    <AutoHideHeader>
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-x-6 gap-y-2 @max-[480px]:gap-x-3 px-[clamp(16px,4cqi,48px)] py-3">
        <a href="#top" aria-label={`${site.name}, ${copy.header.home}`} className="flex min-h-11 flex-none items-center gap-3">
          <LogoMark size={36} className="block flex-none rounded-sm shadow-sm" />
          <span className="font-display text-[17px] font-semibold tracking-[-0.01em]">{site.name}</span>
        </a>

        <nav
          aria-label={copy.header.navLabel}
          className="nav-scroll flex flex-[1_1_520px] justify-center whitespace-nowrap @max-[1100px]:order-3 @max-[1100px]:-mx-3 @max-[1100px]:basis-full @max-[1100px]:justify-start @max-[1100px]:overflow-x-auto @max-[1100px]:[scrollbar-width:none]"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              data-label={item.label}
              className="nav-a rounded-sm px-3 py-[11px] text-sm font-medium text-muted hover:font-bold hover:text-fg @max-[480px]:px-2 @max-[480px]:text-[13px]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <a
            href={site.resume.href}
            download={site.resume.fileName}
            className="btn inline-flex h-11 items-center gap-2 rounded-md border border-line-strong bg-surface px-4 text-sm @max-[480px]:px-3 font-semibold text-fg shadow-sm hover:border-accent hover:bg-accent-soft hover:text-accent"
          >
            <span>{copy.header.resume}</span>
            <Download size={16} />
          </a>
        </div>
      </div>
    </AutoHideHeader>
  );
}
