"use client";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useIsMobile } from "@/lib/hooks";

/**
 * Moves its children vertically by up to `range` px as the element passes through the viewport.
 * Halved on phones, off for reduced motion.
 */
export function Parallax({ children, range = 40, className }: { children: React.ReactNode; range?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();
  const r = reduced ? 0 : isMobile ? range / 2 : range;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [r, -r]);
  return (
    <m.div ref={ref} style={{ y }} className={className}>
      {children}
    </m.div>
  );
}
