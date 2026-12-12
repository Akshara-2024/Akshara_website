"use client";
import { m, useMotionValue, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * A gently wavy vertical line that draws itself (pathLength) as the section scrolls past.
 * Place inside a `relative` container; it stretches to the container's height.
 */
export function ScrollLine({ className, targetRef }: { className?: string; targetRef: React.RefObject<HTMLElement | null> }) {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: targetRef, offset: ["start 75%", "end 60%"] });
  const full = useMotionValue(1);
  const pathLength = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const d = "M10 0 C 18 60, 2 120, 10 180 S 18 300, 10 360 S 2 480, 10 540 S 18 660, 10 720 S 2 840, 10 900 S 18 960, 10 1000";
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 1000"
      preserveAspectRatio="none"
      className={cn("pointer-events-none absolute h-full w-5", className)}
      fill="none"
    >
      <path d={d} stroke="currentColor" strokeOpacity={0.15} strokeWidth={4} vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeDasharray="2 10" />
      <m.path
        d={d}
        stroke="url(#scrollLineGrad)"
        strokeWidth={4}
        vectorEffect="non-scaling-stroke"
        strokeLinecap="round"
        style={{ pathLength: reduced ? full : pathLength }}
      />
      <defs>
        <linearGradient id="scrollLineGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1A2DB0" />
          <stop offset="0.5" stopColor="#E29526" />
          <stop offset="1" stopColor="#4FA34A" />
        </linearGradient>
      </defs>
    </svg>
  );
}
