"use client";
import { m, type MotionValue, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";
import { Cloud, StarDoodle, Sun, Swirl } from "@/components/ui/Doodles";
import { useCanHover } from "@/lib/hooks";

/**
 * Floating decorative shapes around the hero image: slow idle drift,
 * scroll parallax, and mouse parallax on desktop. All off for reduced motion.
 */
export function HeroDecor() {
  const reduced = useReducedMotion();
  const canHover = useCanHover();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const { scrollY } = useScroll();
  const scrollShift = useTransform(scrollY, [0, 600], [0, -60]);

  useEffect(() => {
    if (!canHover || reduced) return;
    const onMove = (e: PointerEvent) => {
      mx.set((e.clientX / window.innerWidth - 0.5) * 2);
      my.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [canHover, reduced, mx, my]);

  const shapes = [
    { C: StarDoodle, cls: "left-[-4%] top-[6%] size-10 text-star-500 md:size-14", depth: 22, drift: 10, dur: 6 },
    { C: Cloud, cls: "right-[-6%] top-[-6%] w-24 text-white drop-shadow md:w-32", depth: -14, drift: 8, dur: 8 },
    { C: Sun, cls: "-bottom-6 -left-6 size-14 text-orange md:size-20", depth: 16, drift: 6, dur: 7 },
    { C: Swirl, cls: "right-[4%] -bottom-8 size-12 text-berry md:size-16", depth: -20, drift: 9, dur: 9, desktopOnly: true },
    { C: StarDoodle, cls: "right-[-3%] top-[42%] size-7 text-leaf md:size-9", depth: 28, drift: 12, dur: 5.5, desktopOnly: true },
  ];

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {shapes.map(({ C, cls, depth, drift, dur, desktopOnly }, i) => (
        <Shape key={i} className={`${cls} ${desktopOnly ? "hidden md:block" : ""}`} sx={sx} sy={sy} scrollShift={scrollShift} depth={depth} drift={drift} dur={dur} reduced={!!reduced}>
          <C className="h-auto w-full" />
        </Shape>
      ))}
    </div>
  );
}

type ShapeProps = {
  children: React.ReactNode;
  className: string;
  sx: MotionValue<number>;
  sy: MotionValue<number>;
  scrollShift: MotionValue<number>;
  depth: number;
  drift: number;
  dur: number;
  reduced: boolean;
};

function Shape({ children, className, sx, sy, scrollShift, depth, drift, dur, reduced }: ShapeProps) {
  const x = useTransform(sx, (v) => v * depth);
  const yMouse = useTransform(sy, (v) => v * depth);
  const y = useTransform([yMouse, scrollShift], (v: number[]) => v[0] + v[1] * (depth / 20));
  return (
    <m.div className={`absolute ${className}`} style={reduced ? undefined : { x, y }}>
      <m.div
        animate={reduced ? undefined : { y: [0, -drift, 0], rotate: [0, 6, 0] }}
        transition={{ duration: dur, repeat: Infinity, ease: "easeInOut" }}
      >
        {children}
      </m.div>
    </m.div>
  );
}
