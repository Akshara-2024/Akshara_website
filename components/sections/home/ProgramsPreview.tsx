import Link from "next/link";
import { Reveal } from "@/components/motion";
import { Blob, StarDoodle } from "@/components/ui/Doodles";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SmartImage } from "@/components/ui/SmartImage";
import { SnapCarousel } from "@/components/ui/SnapCarousel";
import { TiltCard } from "@/components/ui/TiltCard";
import { programsPreview } from "@/content/home";
import { programs, type Program } from "@/content/programs";
import { accent } from "@/lib/accents";
import { hasImage } from "@/lib/images";
import { cn } from "@/lib/utils";

function ProgramCard({ p }: { p: Program }) {
  const a = accent[p.accent];
  return (
    <TiltCard>
      <article className={cn("group relative flex h-full flex-col overflow-hidden rounded-card bg-white shadow-soft ring-1 ring-ink/5 transition-shadow", a.shadow)}>
        <div className={cn("relative aspect-[4/3] overflow-hidden", a.soft)}>
          {hasImage(p.image) ? (
            <SmartImage slug={p.image!} sizes="(min-width: 1280px) 24vw, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 82vw" className="transition-transform duration-700 group-hover:scale-105" />
          ) : (
            // Illustration fallback for programs without a photo
            <div className="absolute inset-0 grid place-items-center">
              <Blob className={cn("absolute size-[85%] opacity-25", a.text)} />
              <StarDoodle className="absolute right-6 top-6 size-8 text-star-500" />
              <Icon name={p.icon} className={cn("relative size-20", a.text)} />
            </div>
          )}
          <span className={cn("absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-ink", a.bg, p.accent === "royal" && "text-white")}>
            {p.name}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-2xl font-bold text-ink">{p.name}</h3>
          <dl className="mt-3 flex flex-wrap gap-2 text-sm font-bold">
            <div className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1", a.soft)}>
              <dt className="sr-only">Age</dt>
              <Icon name="smile" className={cn("size-4", a.text)} />
              <dd>{p.age}</dd>
            </div>
            <div className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1", a.soft)}>
              <dt className="sr-only">Timings</dt>
              <Icon name="clock" className={cn("size-4", a.text)} />
              <dd>{p.timings}</dd>
            </div>
          </dl>
          <p className="mt-4 text-ink-soft">{p.summary}</p>
          <ul className="mt-4 space-y-1.5 text-[0.95rem]">
            {p.focus.map((f) => (
              <li key={f} className="flex gap-2">
                <span aria-hidden className={cn("mt-2 size-2 shrink-0 rounded-full", a.dot)} />
                {f}
              </li>
            ))}
          </ul>
          <Link
            href={`/programs#${p.slug}`}
            className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-5 font-display font-bold text-royal after:absolute after:inset-0 after:rounded-card focus-visible:outline-none focus-visible:after:ring-4 focus-visible:after:ring-star"
          >
            Learn more <span className="sr-only">about {p.name}</span>
            <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </article>
    </TiltCard>
  );
}

export function ProgramsPreview() {
  return (
    <section id="programs" aria-labelledby="programs-title" className="overflow-hidden bg-cream-deep/60 py-section">
      <div className="container">
        <SectionHeading id="programs-title" eyebrow={programsPreview.eyebrow} title={programsPreview.title} text={programsPreview.text} />
        <Reveal>
          <SnapCarousel label="Programs" itemClassName="w-[82%] sm:w-[46%] lg:w-[31%] xl:w-[23.5%]">
            {programs.map((p) => (
              <ProgramCard key={p.slug} p={p} />
            ))}
          </SnapCarousel>
        </Reveal>
      </div>
    </section>
  );
}
