import Link from "next/link";
import { Stagger, StaggerItem } from "@/components/motion";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { pillars } from "@/content/home";
import { accent } from "@/lib/accents";
import { cn } from "@/lib/utils";

export function Pillars() {
  return (
    <section aria-labelledby="pillars-title" className="py-section">
      <div className="container">
        <SectionHeading id="pillars-title" eyebrow={pillars.eyebrow} title={pillars.title} />
        <Stagger className="grid gap-5 md:grid-cols-3 md:gap-6" stagger={0.12}>
          {pillars.items.map((p) => {
            const a = accent[p.accent];
            return (
              <StaggerItem key={p.title} pop>
                <TiltCard>
                  <article className={cn("group relative flex h-full flex-col rounded-card bg-white p-7 shadow-soft ring-1 ring-ink/5 transition-shadow md:p-8", a.shadow)}>
                    <span className={cn("grid size-16 place-items-center rounded-[22px] text-ink group-hover:animate-wiggle", a.soft)}>
                      <Icon name={p.icon} className={cn("size-8", a.text)} />
                    </span>
                    <h3 className="mt-6 font-display text-display-md font-bold text-ink">{p.title}</h3>
                    <p className="mt-3 flex-1 text-ink-soft">{p.text}</p>
                    <Link
                      href={p.href}
                      className="mt-5 inline-flex min-h-11 items-center gap-1.5 self-start font-display font-bold text-royal after:absolute after:inset-0 after:rounded-card focus-visible:outline-none focus-visible:after:ring-4 focus-visible:after:ring-star"
                    >
                      Read more <span className="sr-only">about {p.title.toLowerCase()}</span>
                      <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </article>
                </TiltCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
