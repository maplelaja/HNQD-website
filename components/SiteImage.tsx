import type { ImgHTMLAttributes } from "react";
import imageManifest from "@/lib/image-manifest.json";

type ImageEntry = { width: number; height: number; src: string; srcSet: string };
const images: Record<string, ImageEntry> = imageManifest;
type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt"> & { src: string; alt: string };

/** Static responsive files: no image API request or client-side loader required. */
export function SiteImage({ src, alt, loading = "lazy", sizes, ...props }: Props) {
  const image = images[src];
  return <img
    width={image?.width}
    height={image?.height}
    src={image?.src || src}
    srcSet={image?.srcSet}
    sizes={image ? sizes || "(max-width: 768px) calc(100vw - 40px), (max-width: 1100px) 50vw, 600px" : undefined}
    alt={alt}
    loading={loading}
    decoding="async"
    {...props}
  />;
}
