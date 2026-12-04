import { ArrowUp } from "@/components/ui/icons";
import { HomeLink } from "@/components/ui/HomeLink";
import { anchors, copy, hash } from "@/content/copy";
import { site } from "@/content/site";
import { buildYear } from "@/lib/dates";

const YEAR_ID = "footer-year";

/**
 * The page is static, so the server renders the build year; this inline script swaps in the
 * visitor's current year as the footer is parsed, before paint. Without JavaScript the build
 * year stays. A script, not a client component, so the page ships no extra React code.
 */
const yearScript = `document.getElementById("${YEAR_ID}").textContent=new Date().getFullYear();`;

export function SiteFooter() {
  return (
    <footer className="page-gutter mt-[clamp(56px,7cqi,96px)] pb-10 text-sm @max-[560px]:pb-4 text-muted">
      <div className="reveal reveal-fade flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line pt-6">
        <HomeLink label={copy.footer.backToTop} logoSize={32} className="inline-flex text-fg" />
        <span>
          {copy.footer.copyright}{" "}
          {/* the script changes this text before hydration */}
          <span id={YEAR_ID} suppressHydrationWarning>
            {buildYear}
          </span>{" "}
          {site.name}
        </span>
        <script dangerouslySetInnerHTML={{ __html: yearScript }} />
        <a href={hash(anchors.top)} className="u-link inline-flex min-h-11 items-center gap-2 @max-[560px]:hidden">
          <span>{copy.footer.backToTop}</span>
          <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}
