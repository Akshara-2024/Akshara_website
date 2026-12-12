import { Parallax } from "@/components/motion";
import { Button } from "@/components/ui/Button";
import { Blob, Squiggle } from "@/components/ui/Doodles";
import { Icon } from "@/components/ui/Icon";
import { SmartImage } from "@/components/ui/SmartImage";
import { hero } from "@/content/home";
import { ctas } from "@/content/navigation";
import { HeroDecor } from "./HeroDecor";
import { HeroEnter } from "./HeroEnter";

export function Hero() {
  const [before, after] = hero.headline.split(hero.highlight);
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-[calc(4.5rem+env(safe-area-inset-top))] md:pt-28">
      {/* soft background blobs */}
      <Blob className="pointer-events-none absolute -right-40 -top-40 size-[34rem] text-star/25 md:size-[46rem]" />
      <Blob className="pointer-events-none absolute -left-48 bottom-0 size-[26rem] rotate-90 text-royal/[0.06]" />

      <div className="container relative grid items-center gap-5 pb-8 md:gap-10 md:pb-20 lg:min-h-[min(88svh,820px)] lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div className="relative z-10">
          <HeroEnter>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-1.5 text-[0.8rem] font-bold text-royal shadow-soft ring-1 ring-royal/10 md:text-sm">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-leaf opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-leaf" />
              </span>
              <span className="sm:hidden">{hero.eyebrowShort}</span>
              <span className="hidden sm:inline">{hero.eyebrow}</span>
            </p>
          </HeroEnter>

          <HeroEnter delay={0.05}>
            <h1 id="hero-title" className="mt-3 font-display text-display-xl font-bold text-ink md:mt-6">
              {before}
              <span className="relative inline-block whitespace-nowrap text-royal">
                {hero.highlight}
                <Squiggle className="absolute -bottom-1 left-0 h-3 w-full text-star-500 md:-bottom-2 md:h-4" />
              </span>
              {after}
            </h1>
          </HeroEnter>

          <HeroEnter delay={0.1}>
            <p className="mt-3 max-w-xl text-lead text-ink-soft md:mt-6">{hero.subtext}</p>
          </HeroEnter>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row md:mt-8">
            <HeroEnter pop delay={0.18}>
              <Button href={ctas.visit.href} variant="star" className="w-full sm:w-auto">
                <Icon name="calendar" className="size-5" />
                {ctas.visit.label}
              </Button>
            </HeroEnter>
            <HeroEnter pop delay={0.24}>
              <Button href={ctas.programs.href} variant="secondary" className="w-full sm:w-auto">
                {ctas.programs.label}
                <Icon name="arrow" className="size-5" />
              </Button>
            </HeroEnter>
          </div>

          <ul className="mt-6 hidden flex-wrap gap-2 sm:flex md:mt-8">
            {hero.badges.map((b) => (
              <li key={b.label} className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-sm font-bold text-ink shadow-soft">
                <Icon name={b.icon} className="size-4 text-leaf-700" />
                {b.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <HeroDecor />
          <Parallax range={30}>
            <HeroEnter pop delay={0.08}>
              <div className="relative h-[clamp(160px,26svh,300px)] overflow-hidden rounded-[32px] border-[6px] border-white bg-star-100 shadow-lift sm:h-auto sm:aspect-[4/3] md:rounded-[44px] md:border-8 lg:aspect-[5/6] lg:[border-radius:44%_56%_48%_52%/42%_40%_60%_58%]">
                <SmartImage slug={hero.image} priority quality={70} sizes="(min-width: 1024px) 46vw, (min-width: 640px) 90vw, 100vw" />
              </div>
            </HeroEnter>
          </Parallax>
          <div className="absolute -bottom-4 right-4 z-10 rounded-2xl bg-white px-4 py-2.5 shadow-soft md:-bottom-2 md:right-10">
            <p className="flex items-center gap-2 font-display text-sm font-bold text-ink">
              <Icon name="star" className="size-4 fill-star text-star-500" />
              {hero.imageCaption}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
