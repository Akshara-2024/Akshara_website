"use client";
import { m, useAnimationFrame, useMotionValue, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

/** Infinite, seamless horizontal scroll. Pauses on hover/focus; static row for reduced motion. */
export function Marquee({ children, speed = 40, className }: { children: React.ReactNode; speed?: number; className?: string }) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const track = useRef<HTMLDivElement>(null);
  const paused = useRef(false);

  useAnimationFrame((_, delta) => {
    if (reduced || paused.current || !track.current) return;
    const half = track.current.scrollWidth / 2;
    let next = x.get() - (speed * delta) / 1000;
    if (-next >= half) next += half;
    x.set(next);
  });

  if (reduced) return <div className={cn("flex flex-wrap justify-center gap-10", className)}>{children}</div>;

  return (
    <div
      className={cn("overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]", className)}
      onPointerEnter={() => (paused.current = true)}
      onPointerLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
    >
      <m.div ref={track} style={{ x }} className="flex w-max gap-10">
        <div className="flex shrink-0 items-center gap-10">{children}</div>
        <div className="flex shrink-0 items-center gap-10" aria-hidden>
          {children}
        </div>
      </m.div>
    </div>
  );
}
