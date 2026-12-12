import { assets, type GalleryCategory } from "@/content/assets-map";
import { generatedImages, collageAlts } from "@/content/images.generated";

export interface SiteImage {
  slug: string;
  src: string;
  width: number;
  height: number;
  blurDataURL: string;
  alt: string;
  objectPosition: string;
  galleryCategory: GalleryCategory | null;
}

const collageCategory: GalleryCategory = "events";

export function getImage(slug: string): SiteImage {
  const gen = generatedImages[slug];
  if (!gen) throw new Error(`Image "${slug}" not found. Run \`npm run images\` or check content/assets-map.ts.`);
  const entry = assets.find((a) => a.slug === slug);
  return {
    slug,
    ...gen,
    alt: entry?.alt ?? collageAlts[slug] ?? "",
    objectPosition: entry?.objectPosition ?? "50% 50%",
    galleryCategory: entry ? entry.galleryCategory : collageAlts[slug] ? collageCategory : null,
  };
}

export const hasImage = (slug?: string) => !!slug && slug in generatedImages;

/** Every image that belongs in the gallery, in assets-map order (collage panels included). */
export function galleryImages(): SiteImage[] {
  const slugs = Object.keys(generatedImages).filter((s) => s !== "logo");
  return slugs.map(getImage).filter((i) => i.galleryCategory !== null);
}
