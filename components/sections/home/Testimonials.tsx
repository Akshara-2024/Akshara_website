import { Reveal } from "@/components/motion";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SnapCarousel } from "@/components/ui/SnapCarousel";
import { testimonialsSection } from "@/content/home";
import { testimonials } from "@/content/testimonials";
import { isTodo } from "@/content/site";
import { cn } from "@/lib/utils";

const avatarTones = ["bg-star text-ink", "bg-royal text-white", "bg-leaf-100 text-leaf-700", "bg-berry-100 text-berry-700"];

function initials(name: string) {
  if (isTodo(name)) return "★";
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
}

export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section aria-labelledby="testimonials-title" className="overflow-hidden bg-cream-deep/60 py-section">
      <div className="container">
        <SectionHeading id="testimonials-title" eyebrow={testimonialsSection.eyebrow} title={testimonialsSection.title} />
        <Reveal>
          <SnapCarousel label="Parent testimonials" autoplay={5500} itemClassName="w-[88%] sm:w-[62%] lg:w-[40%]">
            {testimonials.map((t, i) => (
              <figure key={i} className="flex h-full flex-col rounded-card bg-white p-6 shadow-soft ring-1 ring-ink/5 md:p-8">
                <div className="flex gap-1" aria-label={`Rated ${t.rating} out of 5`} role="img">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Icon key={s} name="star" className={cn("size-5", s < t.rating ? "fill-star-500 text-star-500" : "text-ink/20")} />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-ink">
                  <span aria-hidden className="font-display text-4xl leading-none text-royal/30">“</span>
                  {t.quote}
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span aria-hidden className={cn("grid size-12 shrink-0 place-items-center rounded-full font-display text-lg font-bold", avatarTones[i % avatarTones.length])}>
                    {initials(t.name)}
                  </span>
                  <span>
                    <span className="block font-display font-bold text-ink">{t.name}</span>
                    <span className="block text-sm text-ink-muted">{t.relation}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </SnapCarousel>
        </Reveal>
      </div>
    </section>
  );
}
