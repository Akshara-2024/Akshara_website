import { programs } from "@/content/programs";
import { accent } from "@/lib/accents";
import { cn } from "@/lib/utils";

/** Quick links to each program (swipeable on phones). */
export function ProgramJumpNav() {
  return (
    <nav aria-label="Programs on this page" className="container">
      <ul className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:justify-center md:px-0">
        {programs.map((p) => (
          <li key={p.slug} className="shrink-0">
            <a
              href={`#${p.slug}`}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-5 font-display font-bold text-ink shadow-soft ring-1 ring-ink/5 transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-star"
            >
              <span aria-hidden className={cn("size-3 rounded-full ring-1 ring-ink/15", accent[p.accent].dot)} />
              {p.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
