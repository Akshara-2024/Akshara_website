import { Blob, StarDoodle } from "@/components/ui/Doodles";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { PopIn, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { SmartImage } from "@/components/ui/SmartImage";
import { afterSchoolActivities, daycareRoutine, preschoolRoutine, programsPage, type Program } from "@/content/programs";
import { accent } from "@/lib/accents";
import { hasImage } from "@/lib/images";
import { cn } from "@/lib/utils";

export function ProgramDetail({ p, index }: { p: Program; index: number }) {
  const a = accent[p.accent];
  const flip = index % 2 === 1;
  const routine = p.slug === "daycare" ? daycareRoutine : p.slug === "after-school" ? null : preschoolRoutine(p);

  return (
    <section id={p.slug} aria-labelledby={`${p.slug}-title`} className={cn("scroll-mt-24 py-14 md:py-20", index % 2 === 1 && "bg-white")}>
      <div className="container grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
        <Reveal className={cn("lg:sticky lg:top-28", flip && "lg:order-2")}>
          <div className={cn("relative aspect-[4/3] overflow-hidden rounded-[32px] shadow-lift md:rounded-[44px]", a.soft)}>
            {hasImage(p.image) ? (
              <SmartImage slug={p.image!} sizes="(min-width: 1024px) 45vw, 100vw" />
            ) : (
              <div className="absolute inset-0 grid place-items-center">
                <Blob className={cn("absolute size-[80%] opacity-25", a.text)} />
                <StarDoodle className="absolute right-10 top-10 size-10 text-star-500" />
                <Icon name={p.icon} className={cn("relative size-28", a.text)} />
              </div>
            )}
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className={cn("inline-flex rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wider", a.bg, p.accent === "royal" ? "text-white" : "text-ink")}>
              Program {index + 1}
            </span>
            <h2 id={`${p.slug}-title`} className="mt-3 font-display text-display-lg font-bold text-ink">
              {p.name}
            </h2>
            <dl className="mt-4 flex flex-wrap gap-2 font-bold">
              <div className={cn("inline-flex items-center gap-2 rounded-full px-4 py-2", a.soft)}>
                <dt className="sr-only">Age</dt>
                <Icon name="smile" className={cn("size-5", a.text)} />
                <dd>{p.age}</dd>
              </div>
              <div className={cn("inline-flex items-center gap-2 rounded-full px-4 py-2", a.soft)}>
                <dt className="sr-only">Timings</dt>
                <Icon name="clock" className={cn("size-5", a.text)} />
                <dd>{p.timings}</dd>
              </div>
            </dl>
            <p className="mt-5 text-lead text-ink-soft">{p.summary}</p>
            <h3 className="mt-7 font-display text-xl font-bold text-ink">Focus areas</h3>
            <ul className="mt-3 space-y-2">
              {p.focus.map((f) => (
                <li key={f} className="flex gap-3">
                  <Icon name="badge" className={cn("mt-0.5 size-5 shrink-0", a.text)} />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>

          {routine && (
            <div className="mt-8">
              <h3 className="font-display text-xl font-bold text-ink">{programsPage.routineTitle}</h3>
              <Stagger as="ol" className="relative mt-4 space-y-3 border-l-[3px] border-dashed border-ink/15 pl-6" stagger={0.06}>
                {routine.map((r) => (
                  <StaggerItem as="li" key={r.title} className="relative">
                    <span aria-hidden className={cn("absolute -left-[33px] top-1.5 size-4 rounded-full ring-4 ring-cream", a.dot)} />
                    {r.time && <span className="mr-2 font-display text-sm font-bold uppercase tracking-wider text-orange-700">{r.time}</span>}
                    <span className="font-semibold text-ink">{r.title}</span>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          )}

          {p.slug === "after-school" && (
            <div className="mt-8">
              <h3 className="font-display text-xl font-bold text-ink">{programsPage.activitiesTitle}</h3>
              <Stagger as="ul" className="mt-4 flex flex-wrap gap-2" stagger={0.03}>
                {afterSchoolActivities.map((act) => (
                  <StaggerItem as="li" key={act} pop>
                    <span className={cn("inline-block rounded-full px-4 py-2 text-sm font-bold text-ink", a.soft)}>{act}</span>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          )}

          <PopIn className="mt-8">
            <Button href={`/contact?program=${encodeURIComponent(p.name)}`} variant="star">
              Enquire about {p.name}
              <Icon name="arrow" className="size-5" />
            </Button>
          </PopIn>
        </div>
      </div>
    </section>
  );
}
