import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/content/profile";

// The portrait at a fixed URL for the sitemap and JSON-LD, so search engines keep one image
// address across builds; the page itself uses the hashed next/image copy. Read at build time.
export const dynamic = "force-static";

/**
 * The source file behind the portrait import in src/content/profile.ts, found from the
 * imported asset's URL (".../media/bijen-gurung.<hash>.webp"), so the two can't drift apart.
 */
function sourcePath(): string {
  const file = profile.portrait.src.src.split("/").pop() ?? "";
  const [name, , ext] = file.split(".");
  if (!name || !ext) throw new Error(`Unexpected portrait asset URL: ${profile.portrait.src.src}`);
  return join(process.cwd(), "src/assets", `${name}.${ext}`);
}

export async function GET() {
  return new Response(new Uint8Array(await readFile(sourcePath())), { headers: { "Content-Type": "image/webp" } });
}
