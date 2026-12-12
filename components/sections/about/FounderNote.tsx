import { Reveal } from "@/components/motion";
import { Squiggle } from "@/components/ui/Doodles";
import { SmartImage } from "@/components/ui/SmartImage";
import { founder } from "@/content/about";
import { isTodo } from "@/content/site";
import { hasImage } from "@/lib/images";

export function FounderNote() {
  const initials = isTodo(founder.name) ? "★" : founder.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("");
  return (
    <section aria-labelledby="founder-title" className="py-section">
      <div className="container max-w-4xl">
        <Reveal>
          <figure className="relative rounded-[32px] bg-white p-7 shadow-soft ring-1 ring-ink/5 md:rounded-[44px] md:p-14">
            <span aria-hidden className="absolute -top-6 left-8 font-display text-8xl leading-none text-star-500">“</span>
            <h2 id="founder-title" className="font-display text-sm font-bold uppercase tracking-[0.14em] text-orange-700">
              {founder.eyebrow}
            </h2>
            <blockquote className="mt-4 font-display text-display-md font-semibold text-ink">{founder.quote}</blockquote>
            <Squiggle className="mt-6 h-3 w-24 text-star-500" />
            <figcaption className="mt-6 flex items-center gap-4">
              {hasImage(founder.photo) ? (
                <span className="relative size-16 overflow-hidden rounded-full">
                  <SmartImage slug={founder.photo} sizes="64px" />
                </span>
              ) : (
                <span aria-hidden className="grid size-16 place-items-center rounded-full bg-royal font-display text-2xl font-bold text-white">
                  {initials}
                </span>
              )}
              <span>
                <span className="block font-display text-lg font-bold text-ink">{founder.name}</span>
                <span className="block text-ink-muted">{founder.role}</span>
              </span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
