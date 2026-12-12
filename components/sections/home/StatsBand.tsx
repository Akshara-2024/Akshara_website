import { CountUp, Stagger, StaggerItem } from "@/components/motion";
import { StarDoodle, Swirl } from "@/components/ui/Doodles";
import { stats } from "@/content/home";

export function StatsBand() {
  return (
    <section data-surface="dark" aria-label="Akshara Academy in numbers" className="relative overflow-hidden bg-royal py-14 text-white md:py-20">
      <StarDoodle className="pointer-events-none absolute left-[6%] top-6 size-8 text-star/70" />
      <Swirl className="pointer-events-none absolute bottom-4 right-[8%] size-14 text-white/15" />
      <div className="container">
        <Stagger as="ul" className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          {stats.map((s, i) => (
            <StaggerItem as="li" key={i} pop className="text-center">
              <p className="font-display text-[clamp(2.6rem,1.9rem+3vw,4rem)] font-bold leading-none text-star">
                {typeof s.value === "number" ? <CountUp value={s.value} suffix={s.suffix} /> : s.display}
              </p>
              <p className="mx-auto mt-2 max-w-[14ch] font-bold text-white/90 md:text-lg">{s.label}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
