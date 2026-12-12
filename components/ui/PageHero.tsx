import { Reveal } from "@/components/motion";
import { Blob, Cloud, Squiggle, StarDoodle } from "./Doodles";
import { SmartImage } from "./SmartImage";

/** Hero band for inner pages. Text stays readable with no image; with an image it becomes two columns. */
export function PageHero({ eyebrow, title, text, image }: { eyebrow: string; title: string; text?: string; image?: string }) {
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden pb-12 pt-[calc(6rem+env(safe-area-inset-top))] md:pb-20 md:pt-36">
      <Blob className="pointer-events-none absolute -right-32 -top-32 size-[28rem] text-star/25 md:size-[38rem]" />
      <Cloud className="pointer-events-none absolute left-[4%] top-24 hidden w-28 text-royal/[0.07] md:block" />
      <StarDoodle className="pointer-events-none absolute right-[8%] top-28 size-8 rotate-12 text-star-500 md:right-[46%]" />
      <div className={`container relative grid items-center gap-8 ${image ? "lg:grid-cols-[1.1fr_1fr] lg:gap-14" : ""}`}>
        <Reveal className={image ? "" : "mx-auto max-w-3xl text-center"}>
          <p className="inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-[0.14em] text-orange-700">
            <span aria-hidden>★</span> {eyebrow}
          </p>
          <h1 id="page-title" className="mt-3 font-display text-display-xl font-bold text-ink">
            {title}
          </h1>
          <Squiggle className={`mt-3 h-3 w-28 text-star-500 ${image ? "" : "mx-auto"}`} />
          {text && <p className="mt-5 max-w-2xl text-lead text-ink-soft">{text}</p>}
        </Reveal>
        {image && (
          <div className="relative aspect-[16/10] overflow-hidden rounded-[32px] border-[6px] border-white shadow-lift md:rounded-[44px] md:border-8">
            <SmartImage slug={image} priority sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
        )}
      </div>
    </section>
  );
}
