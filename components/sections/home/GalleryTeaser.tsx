import Link from "next/link";
import { PopIn, Stagger, StaggerItem } from "@/components/motion";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SmartImage } from "@/components/ui/SmartImage";
import { galleryTeaser } from "@/content/home";
import { ctas } from "@/content/navigation";
import { cn } from "@/lib/utils";

// Asymmetric layout: [big] [tall] [ ] / [ ] [wide] / ...
const spans = [
  "col-span-2 row-span-2",
  "row-span-2",
  "",
  "",
  "col-span-2 md:col-span-1",
  "md:col-span-2",
  "",
];
const sizes = ["(min-width: 768px) 50vw, 100vw", "(min-width: 768px) 25vw, 50vw"];

export function GalleryTeaser() {
  return (
    <section aria-labelledby="gallery-title" className="py-section">
      <div className="container">
        <SectionHeading id="gallery-title" eyebrow={galleryTeaser.eyebrow} title={galleryTeaser.title} />
        <Stagger as="ul" className="grid auto-rows-[150px] grid-cols-2 gap-3 md:auto-rows-[200px] md:grid-cols-4 md:gap-4" stagger={0.08}>
          {galleryTeaser.images.map((slug, i) => (
            <StaggerItem as="li" key={slug} className={cn(spans[i % spans.length])}>
              <Link
                href="/gallery"
                className="group relative block size-full overflow-hidden rounded-[24px] bg-star-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-star md:rounded-card"
              >
                <SmartImage slug={slug} sizes={i === 0 || i === 5 ? sizes[0] : sizes[1]} className="transition-transform duration-700 ease-out group-hover:scale-[1.06]" />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
        <PopIn className="mt-10 flex justify-center">
          <Button href={ctas.gallery.href} variant="primary">
            {ctas.gallery.label}
          </Button>
        </PopIn>
      </div>
    </section>
  );
}
