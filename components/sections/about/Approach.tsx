import { Stagger, StaggerItem } from "@/components/motion";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { approach } from "@/content/about";
import { cn } from "@/lib/utils";

const tones = ["bg-royal-50 text-royal", "bg-leaf-50 text-leaf-700", "bg-berry-50 text-berry-700", "bg-orange-50 text-orange-700"];

export function Approach() {
  return (
    <section aria-labelledby="approach-title" className="bg-cream-deep/60 py-section">
      <div className="container">
        <SectionHeading id="approach-title" eyebrow={approach.eyebrow} title={approach.title} text={approach.text} />
        <Stagger as="ul" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {approach.items.map((a, i) => (
            <StaggerItem as="li" key={a.title} pop>
              <TiltCard>
                <div className="group h-full rounded-card bg-white p-7 shadow-soft ring-1 ring-ink/5">
                  <span className={cn("grid size-14 place-items-center rounded-2xl group-hover:animate-wiggle", tones[i % tones.length])}>
                    <Icon name={a.icon} className="size-7" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-ink">{a.title}</h3>
                  <p className="mt-2 text-ink-soft">{a.text}</p>
                </div>
              </TiltCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
