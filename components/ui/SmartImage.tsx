import Image from "next/image";
import { getImage } from "@/lib/images";
import { cn } from "@/lib/utils";

type Props = {
  slug: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  /** fill the parent (parent must be `relative` with a set size/aspect ratio) */
  fill?: boolean;
  alt?: string;
  quality?: number;
};

/**
 * next/image wrapper that pulls src, size, blur placeholder, alt text and focal point
 * from content/assets-map.ts + the generated image manifest.
 */
export function SmartImage({ slug, sizes, className, priority, fill = true, alt, quality = 70 }: Props) {
  const img = getImage(slug);
  return (
    <Image
      src={img.src}
      alt={alt ?? img.alt}
      sizes={sizes}
      placeholder="blur"
      blurDataURL={img.blurDataURL}
      priority={priority}
      fetchPriority={priority ? "high" : undefined}
      quality={quality}
      {...(fill ? { fill: true } : { width: img.width, height: img.height })}
      style={{ objectPosition: img.objectPosition }}
      className={cn("object-cover", className)}
    />
  );
}
