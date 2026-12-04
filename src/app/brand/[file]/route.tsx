import { brandIcons } from "@/lib/brand";
import { logoPng } from "@/lib/logo-image";

// Each icon is rendered once at build time; any other /brand/ path is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return brandIcons.map(({ file }) => ({ file }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const icon = brandIcons.find((entry) => entry.file === file);
  if (!icon) return new Response(null, { status: 404 });
  return logoPng(icon.size, { square: icon.maskable });
}
