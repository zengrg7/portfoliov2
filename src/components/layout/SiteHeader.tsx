import { Download } from "@/components/ui/icons";
import { HomeLink } from "@/components/ui/HomeLink";
import { copy } from "@/content/copy";
import { site } from "@/content/site";
import { AutoHideHeader } from "./AutoHideHeader";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  return (
    <AutoHideHeader>
      <div className="page-gutter flex flex-wrap items-center gap-x-6 gap-y-2 @max-[480px]:gap-x-3 py-3">
        <HomeLink label={copy.header.home} logoSize={36} className="flex flex-none" logoClassName="shadow-sm" />

        <nav
          aria-label={copy.header.navLabel}
          className="nav-scroll flex flex-[1_1_520px] justify-center whitespace-nowrap @max-[1100px]:order-3 @max-[1100px]:-mx-3 @max-[1100px]:basis-full @max-[1100px]:justify-start @max-[1100px]:overflow-x-auto @max-[1100px]:[scrollbar-width:none]"
        >
          {copy.nav.map((item) => (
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
