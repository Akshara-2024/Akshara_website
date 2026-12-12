import { Parallax, Reveal } from "@/components/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SmartImage } from "@/components/ui/SmartImage";
import { StarDoodle } from "@/components/ui/Doodles";
import { story } from "@/content/about";

export function Story() {
  return (
    <section aria-labelledby="story-title" className="py-section">
      <div className="container grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative order-2 lg:order-1">
          <StarDoodle className="pointer-events-none absolute -left-3 -top-4 z-10 size-12 text-star-500" />
          <Parallax range={24}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[32px] shadow-lift md:rounded-[44px]">
              <SmartImage slug={story.image} sizes="(min-width: 1024px) 45vw, 100vw" />
            </div>
          </Parallax>
        </div>
        <div className="order-1 lg:order-2">
          <SectionHeading id="story-title" eyebrow={story.eyebrow} title={story.title} align="left" className="!mb-6" />
          <Reveal className="space-y-4 text-lg text-ink-soft">
            {story.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
