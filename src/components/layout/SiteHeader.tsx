import { Download } from "@/components/ui/icons";
import { LogoMark } from "@/components/ui/LogoMark";
import { nav, site } from "@/content/site";
import { AutoHideHeader } from "./AutoHideHeader";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  return (
    <AutoHideHeader>
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-x-6 gap-y-2 @max-[480px]:gap-x-3 px-[clamp(16px,4cqi,48px)] py-3">
        <a href="#top" aria-label={`${site.name}, home`} className="flex min-h-11 flex-none items-center gap-3">
          <LogoMark size={36} className="block flex-none rounded-sm shadow-sm" />
          <span className="font-display text-[17px] font-semibold tracking-[-0.01em]">{site.name}</span>
        </a>

        <nav
          aria-label="Primary"
          className="flex flex-[1_1_520px] justify-center whitespace-nowrap @max-[1100px]:order-3 @max-[1100px]:-mx-3 @max-[1100px]:basis-full @max-[1100px]:justify-start @max-[1100px]:overflow-x-auto @max-[1100px]:[mask-image:linear-gradient(90deg,#000_85%,transparent)] @max-[1100px]:[scrollbar-width:none]"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              data-label={item.label}
              className="nav-a rounded-sm px-3 py-[11px] text-sm font-medium text-muted hover:font-bold hover:text-fg"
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
            <span>
              Résumé<span className="@max-[480px]:hidden"> (PDF)</span>
            </span>
            <Download size={16} />
          </a>
        </div>
      </div>
    </AutoHideHeader>
  );
}
