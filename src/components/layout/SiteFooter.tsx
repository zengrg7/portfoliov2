import { ArrowUp } from "@/components/ui/icons";
import { LogoMark } from "@/components/ui/LogoMark";
import { copy } from "@/content/copy";
import { site } from "@/content/site";
import { builtAt } from "@/lib/dates";

const YEAR_ID = "footer-year";

/**
 * The page is static, so the server renders the build year; this inline script swaps in the
 * visitor's current year as the footer is parsed, before paint. Without JavaScript the build
 * year stays. A script, not a client component, so the page ships no extra React code.
 */
const yearScript = `document.getElementById("${YEAR_ID}").textContent=new Date().getFullYear();`;

export function SiteFooter() {
  const buildYear = builtAt.getUTCFullYear();
  return (
    <footer className="mx-auto mt-[clamp(56px,7cqi,96px)] max-w-[1280px] px-[clamp(16px,4cqi,48px)] pb-10 text-sm @max-[560px]:pb-4 text-muted">
      <div className="reveal reveal-fade flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line pt-6">
        <a href="#top" aria-label={`${site.name}, ${copy.footer.backToTop}`} className="inline-flex min-h-11 items-center gap-3 text-fg">
          <LogoMark size={32} className="block flex-none rounded-sm" />
          <span className="font-display text-[17px] font-semibold">{site.name}</span>
        </a>
        <span>
          {copy.footer.copyright}{" "}
          {/* the script changes this text before hydration */}
          <span id={YEAR_ID} suppressHydrationWarning>
            {buildYear}
          </span>{" "}
          {site.name}
        </span>
        <script dangerouslySetInnerHTML={{ __html: yearScript }} />
        <a href="#top" className="u-link inline-flex min-h-11 items-center gap-2 @max-[560px]:hidden">
          <span>{copy.footer.backToTop}</span>
          <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}
