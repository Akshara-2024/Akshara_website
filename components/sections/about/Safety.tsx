import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SmartImage } from "@/components/ui/SmartImage";
import { safety } from "@/content/about";

export function Safety() {
  return (
    <section id="safety" aria-labelledby="safety-title" className="scroll-mt-20 py-section">
      <div className="container grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading id="safety-title" eyebrow={safety.eyebrow} title={safety.title} align="left" className="!mb-8" />
          <Stagger as="ul" className="grid gap-4 sm:grid-cols-2">
            {safety.items.map((s) => (
              <StaggerItem as="li" key={s.title} pop>
                <div className="group flex h-full gap-4 rounded-card bg-white p-5 shadow-soft ring-1 ring-ink/5">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-berry-50 text-berry-700 group-hover:animate-wiggle">
                    <Icon name={s.icon} className="size-6" />
                  </span>
                  <span>
                    <span className="block font-display text-lg font-bold text-ink">{s.title}</span>
                    <span className="block text-[0.95rem] text-ink-soft">{s.text}</span>
                  </span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
        <Reveal>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[32px] shadow-lift md:rounded-[44px]">
            <SmartImage slug={safety.image} sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
