import type { SchoolEvent } from "@/content/events";
import { SmartImage } from "./SmartImage";
import { TiltCard } from "./TiltCard";

export function DateBadge({ e }: { e: SchoolEvent }) {
  if (!e.date) {
    return <span className="rounded-2xl bg-white px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider text-royal shadow-soft">{e.category}</span>;
  }
  const d = new Date(`${e.date}T00:00:00`);
  return (
    <time dateTime={e.date} className="flex min-w-14 flex-col items-center rounded-2xl bg-white px-3 py-1.5 text-center leading-none shadow-soft">
      <span className="font-display text-2xl font-bold text-ink">{d.getDate()}</span>
      <span className="mt-0.5 text-[0.7rem] font-extrabold uppercase tracking-wider text-orange-700">
        {d.toLocaleString("en-IN", { month: "short" })} {d.getFullYear()}
      </span>
    </time>
  );
}

export function EventCard({ e, sizes }: { e: SchoolEvent; sizes: string }) {
  return (
    <TiltCard>
      <article id={e.slug} className="group flex h-full scroll-mt-28 flex-col overflow-hidden rounded-card bg-white shadow-soft ring-1 ring-ink/5">
        <div className="relative aspect-[16/11] overflow-hidden">
          <SmartImage slug={e.image} sizes={sizes} className="transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute left-4 top-4">
            <DateBadge e={e} />
          </div>
        </div>
        <div className="flex-1 p-6">
          <h3 className="font-display text-xl font-bold text-ink md:text-2xl">{e.title}</h3>
          <p className="mt-2 text-ink-soft">{e.description}</p>
        </div>
      </article>
    </TiltCard>
  );
}
