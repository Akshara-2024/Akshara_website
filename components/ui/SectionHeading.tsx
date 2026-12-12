import { Reveal } from "@/components/motion";
import { cn } from "@/lib/utils";
import { Squiggle } from "./Doodles";

export function SectionHeading({
  eyebrow, title, text, align = "center", className, id, tone = "dark",
}: { eyebrow?: string; title: string; text?: string; align?: "center" | "left"; className?: string; id?: string; tone?: "dark" | "light" }) {
  return (
    <Reveal className={cn("mb-10 md:mb-14", align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl", className)}>
      {eyebrow && (
        <p className={cn("mb-3 inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-[0.14em]", tone === "dark" ? "text-orange-700" : "text-star")}>
          <span aria-hidden className="text-base">★</span>
          {eyebrow}
        </p>
      )}
      <h2 id={id} className={cn("font-display text-display-lg font-bold", tone === "dark" ? "text-ink" : "text-white")}>
        {title}
      </h2>
      <Squiggle className={cn("mt-3 h-3 w-24 text-star-500", align === "center" && "mx-auto")} />
      {text && <p className={cn("mt-4 text-lead", tone === "dark" ? "text-ink-soft" : "text-white/85")}>{text}</p>}
    </Reveal>
  );
}
