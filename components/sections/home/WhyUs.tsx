import { Stagger, StaggerItem } from "@/components/motion";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyUs } from "@/content/home";
import { cn } from "@/lib/utils";

const tones = ["bg-royal-50 text-royal", "bg-star-100 text-star-700", "bg-leaf-50 text-leaf-700", "bg-berry-50 text-berry-700", "bg-orange-50 text-orange-700"];

export function WhyUs() {
  return (
    <section aria-labelledby="why-title" className="bg-white py-section">
      <div className="container">
        <SectionHeading id="why-title" eyebrow={whyUs.eyebrow} title={whyUs.title} />
        <Stagger as="ul" className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4" stagger={0.08}>
          {whyUs.items.map((w, i) => (
            <StaggerItem as="li" key={w.title} pop>
              <div className="group h-full rounded-card bg-cream p-5 text-center ring-1 ring-ink/5 transition-transform duration-300 hover:-translate-y-1 md:p-7">
                <span className={cn("mx-auto grid size-14 place-items-center rounded-2xl group-hover:animate-wiggle md:size-16", tones[i % tones.length])}>
                  <Icon name={w.icon} className="size-7 md:size-8" />
                </span>
                <h3 className="mt-4 font-display text-[1.05rem] font-bold leading-snug text-ink md:text-xl">{w.title}</h3>
                <p className="mt-1.5 text-sm text-ink-soft md:text-base">{w.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
