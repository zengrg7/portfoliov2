// Regenerates src/app/favicon.ico from logoMarkSvg() in src/lib/brand.ts.
// Run after changing the mark: node --experimental-strip-types scripts/generate-favicon.mjs
//
// Renders with sharp (librsvg), which Next.js installs. Don't use ImageMagick's built-in SVG
// renderer: it drops the mark's strokes and produces a plain accent tile.
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { logoMarkSvg } from "../src/lib/brand.ts";

const require = createRequire(import.meta.url);
const sharp = require(require.resolve("sharp", { paths: [require.resolve("next")] }));

const sizes = [16, 32, 48];
const svg = Buffer.from(logoMarkSvg());

// Render well above 72 dpi so small sizes are downsampled, not drawn at low resolution.
const pngs = await Promise.all(
  sizes.map((size) => sharp(svg, { density: (72 * size * 4) / 64 }).resize(size, size).png().toBuffer()),
);

// ICO with PNG-encoded frames: 6-byte header, a 16-byte entry per frame, then the PNG data.
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(pngs.length, 4);

let offset = 6 + 16 * pngs.length;
const entries = pngs.map((png, i) => {
  const entry = Buffer.alloc(16);
  entry.writeUInt8(sizes[i] % 256, 0);
  entry.writeUInt8(sizes[i] % 256, 1);
  entry.writeUInt16LE(1, 4); // colour planes
  entry.writeUInt16LE(32, 6); // bits per pixel
  entry.writeUInt32LE(png.length, 8);
  entry.writeUInt32LE(offset, 12);
  offset += png.length;
  return entry;
});

const out = new URL("../src/app/favicon.ico", import.meta.url);
writeFileSync(out, Buffer.concat([header, ...entries, ...pngs]));
console.log(`Wrote ${out.pathname} (${sizes.join(", ")} px)`);
