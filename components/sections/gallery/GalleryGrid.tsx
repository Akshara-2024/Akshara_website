"use client";
import { AnimatePresence, m } from "framer-motion";
import Image from "next/image";
import { useMemo, useState } from "react";
import { galleryFilters } from "@/content/gallery";
import type { SiteImage } from "@/lib/images";
import { cn } from "@/lib/utils";
import { Lightbox } from "./Lightbox";

/** Filterable masonry grid (2 columns on phones) that opens the lightbox. */
export function GalleryGrid({ images }: { images: SiteImage[] }) {
  const [filter, setFilter] = useState<(typeof galleryFilters)[number]["id"]>("all");
  const [open, setOpen] = useState<number | null>(null);
  const shown = useMemo(() => (filter === "all" ? images : images.filter((i) => i.galleryCategory === filter)), [filter, images]);
  // CSS columns fill top-to-bottom, so the photos at the top of each column
  // (the ones visible without scrolling) aren't simply the first few in the
  // list. Estimate where each column starts from the known aspect ratios and
  // load those eagerly; the browser lazy-loads the rest.
  const aboveFold = useMemo(() => columnStarts(shown), [shown]);
  const counts = useMemo(() => Object.fromEntries(galleryFilters.map((f) => [f.id, f.id === "all" ? images.length : images.filter((i) => i.galleryCategory === f.id).length])), [images]);

  return (
    <div className="container">
      <div role="group" aria-label="Filter photos" className="no-scrollbar -mx-5 mb-8 flex gap-2 overflow-x-auto px-5 md:mx-0 md:justify-center md:px-0">
        {galleryFilters.map((f) => {
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f.id)}
              className={cn(
                "relative inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full px-5 font-display font-bold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-star",
                active ? "text-white" : "bg-white text-ink shadow-soft ring-1 ring-ink/5 hover:text-royal",
              )}
            >
              {active && <m.span className="absolute inset-0 rounded-full bg-royal shadow-lift" initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 400, damping: 22 }} />}
              <span className="relative">{f.label}</span>
              <span className={cn("relative text-sm", active ? "text-white/75" : "text-ink-muted")}>{counts[f.id]}</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {shown.length} photos
      </p>

      <ul className="columns-2 gap-3 md:columns-3 md:gap-5 lg:columns-4">
        <AnimatePresence initial={false}>
          {shown.map((img, i) => (
            <m.li
              key={img.slug}
              className="mb-3 break-inside-avoid md:mb-5"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
            >
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Open photo: ${img.alt}`}
                className="group relative block w-full overflow-hidden rounded-[20px] bg-star-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-star md:rounded-[24px]"
              >
                <Image
                  src={img.src}
                  alt=""
                  width={img.width}
                  height={img.height}
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                  quality={70}
                  loading={aboveFold.eager.has(i) ? "eager" : "lazy"}
                  fetchPriority={aboveFold.high.has(i) ? "high" : undefined}
                  placeholder="blur"
                  blurDataURL={img.blurDataURL}
                  style={{ objectPosition: img.objectPosition }}
                  className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              </button>
            </m.li>
          ))}
        </AnimatePresence>
      </ul>

      <Lightbox images={shown} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </div>
  );
}

/** Indices of the photos that begin each column, for 2, 3 and 4 columns. */
function columnStarts(items: { width: number; height: number }[]) {
  const heights = items.map((it) => it.height / it.width);
  const total = heights.reduce((a, b) => a + b, 0);
  const eager = new Set<number>();
  const high = new Set<number>();
  for (const cols of [2, 3, 4]) {
    let acc = 0;
    let col = 1;
    eager.add(0).add(1);
    if (cols === 2) high.add(0);
    heights.forEach((h, i) => {
      if (col < cols && acc + h / 2 > (total * col) / cols) {
        // the browser's split can land one either side of the estimate
        [i - 1, i, i + 1].forEach((j) => j >= 0 && j < items.length && eager.add(j));
        if (cols === 2) high.add(i);
        col++;
      }
      acc += h;
    });
  }
  return { eager, high };
}
