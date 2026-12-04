import { readFile } from "node:fs/promises";
import { join } from "node:path";

// The portrait at a fixed URL for the sitemap and JSON-LD, so search engines keep one image
// address across builds; the page itself uses the hashed next/image copy. Read at build time.
export const dynamic = "force-static";

/** Must match the portrait import in src/content/profile.ts. */
const SOURCE = join(process.cwd(), "src/assets/bijen-gurung.webp");

export async function GET() {
  return new Response(new Uint8Array(await readFile(SOURCE)), { headers: { "Content-Type": "image/webp" } });
}
