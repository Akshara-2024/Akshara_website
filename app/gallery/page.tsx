import { GalleryGrid } from "@/components/sections/gallery/GalleryGrid";
import { CtaBanner } from "@/components/sections/home/CtaBanner";
import { PageHero } from "@/components/ui/PageHero";
import { galleryHero } from "@/content/gallery";
import { galleryImages } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Gallery",
  description: "Photos of classrooms, activities, festivals, Sports Day and the play area at Akshara Academy play school, Alapakkam, Chennai.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow={galleryHero.eyebrow} title={galleryHero.title} text={galleryHero.text} />
      <section aria-label="Photos" className="pb-section">
        <GalleryGrid images={galleryImages()} />
      </section>
      <CtaBanner />
    </>
  );
}
