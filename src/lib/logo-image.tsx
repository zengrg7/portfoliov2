import { ImageResponse } from "next/og";
import { logoMarkDataUrl } from "./brand";

/** The logo mark as a PNG of `size` pixels, rendered at build time. */
export function logoPng(size: number, { square = false }: { square?: boolean } = {}) {
  return new ImageResponse(
    // ImageResponse renders to a PNG with Satori, which takes a plain <img>; next/image can't run there.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={logoMarkDataUrl({ square })} width={size} height={size} alt="" />,
    { width: size, height: size },
  );
}
