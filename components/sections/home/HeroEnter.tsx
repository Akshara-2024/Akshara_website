"use client";
import { m, useReducedMotion } from "framer-motion";

/**
 * Hero entrance: transform-only (no opacity), so the headline and image are painted immediately
 * and LCP isn't delayed. Children rise into place on first load.
 */
export function HeroEnter({ children, delay = 0, className, pop = false }: { children: React.ReactNode; delay?: number; className?: string; pop?: boolean }) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <m.div
      className={className}
      initial={pop ? { scale: 0.85 } : { y: 18 }}
      animate={pop ? { scale: 1 } : { y: 0 }}
      transition={{ type: "spring", stiffness: pop ? 300 : 140, damping: pop ? 14 : 18, delay }}
    >
      {children}
    </m.div>
  );
}
