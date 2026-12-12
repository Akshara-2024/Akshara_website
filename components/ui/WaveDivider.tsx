import { cn } from "@/lib/utils";

/** Soft wave used between sections and on top of the footer. Colour comes from `className` (text-*). */
export function WaveDivider({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      className={cn("block h-10 w-full md:h-16", flip && "rotate-180", className)}
      fill="currentColor"
    >
      <path d="M0 48c120-26 240-40 360-34s240 34 360 38 240-16 360-28 240-8 360 10v46H0Z" />
    </svg>
  );
}
