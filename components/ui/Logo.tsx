import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export function Logo({ onDark = false, className, size = 52 }: { onDark?: boolean; className?: string; size?: number }) {
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-3 rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-star", className)}>
      <Image
        src={onDark ? "/brand/logo-on-dark-256.png" : "/brand/logo-256.png"}
        alt=""
        width={size}
        height={size}
        className="shrink-0 transition-transform duration-500 group-hover:rotate-[8deg]"
        priority
      />
      <span className="flex flex-col leading-none">
        <span className={cn("font-display text-[1.3rem] font-bold tracking-tight", onDark ? "text-white" : "text-ink")}>{site.name}</span>{" "}
        <span className={cn("mt-1 whitespace-nowrap text-[0.64rem] font-bold uppercase tracking-[0.12em] min-[360px]:text-[0.72rem] min-[360px]:tracking-[0.14em]", onDark ? "text-star" : "text-orange-700")}>
          Play School &amp; Daycare
        </span>
        <span className="sr-only">, home</span>
      </span>
    </Link>
  );
}
