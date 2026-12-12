import { PopIn, Reveal } from "@/components/motion";
import { Cloud } from "@/components/ui/Doodles";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SmartImage } from "@/components/ui/SmartImage";
import { dayTimeline } from "@/content/home";
import { hasImage } from "@/lib/images";
import { cn } from "@/lib/utils";
import { TimelineTrack } from "./TimelineTrack";

const tones = ["bg-star", "bg-royal-100", "bg-leaf-100", "bg-berry-100", "bg-orange-100", "bg-star-100", "bg-royal-100"];

export function DayTimeline() {
  return (
    <section aria-labelledby="day-title" className="relative overflow-hidden py-section">
      <Cloud className="pointer-events-none absolute -left-10 top-24 w-40 text-royal/[0.06]" />
      <Cloud className="pointer-events-none absolute -right-8 bottom-24 w-52 text-star/30" />
      <div className="container max-w-5xl">
        <SectionHeading id="day-title" eyebrow={dayTimeline.eyebrow} title={dayTimeline.title} />
        <TimelineTrack>
          <ol className="relative space-y-8 md:space-y-4">
            {dayTimeline.steps.map((s, i) => {
              const right = i % 2 === 1;
              return (
                <li key={s.title} className="relative grid grid-cols-[30px_1fr] gap-5 md:grid-cols-[1fr_64px_1fr] md:gap-6">
                  {/* bubble on the line */}
                  <div className="relative z-10 flex justify-center pt-4 md:col-start-2 md:row-start-1">
                    <PopIn>
                      <span className={cn("grid size-[30px] place-items-center rounded-full text-ink ring-4 ring-cream md:size-14", tones[i % tones.length])}>
                        <Icon name={s.icon} className="size-4 md:size-6" />
                      </span>
                    </PopIn>
                  </div>
                  <Reveal className={cn("md:row-start-1", right ? "md:col-start-3" : "md:col-start-1")}>
                    <div className={cn("flex items-center gap-4 rounded-card bg-white p-4 shadow-soft ring-1 ring-ink/5 md:p-5", !right && "md:flex-row-reverse md:text-right")}>
                      {hasImage(s.image) && (
                        <div className="relative size-20 shrink-0 overflow-hidden rounded-[22px] md:size-24">
                          <SmartImage slug={s.image} sizes="96px" />
                        </div>
                      )}
                      <div>
                        {s.time && <p className="font-display text-sm font-bold uppercase tracking-wider text-orange-700">{s.time}</p>}
                        <h3 className="font-display text-xl font-bold text-ink md:text-2xl">{s.title}</h3>
                        <p className="mt-1 text-[0.95rem] text-ink-soft">{s.text}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </TimelineTrack>
      </div>
    </section>
  );
}
