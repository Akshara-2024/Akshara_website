"use client";
import { m, useReducedMotion, type Variants } from "framer-motion";
import { useRevealControls } from "./useRevealControls";

/** Bouncy scale 0.6→1 for buttons, badges and icons as they scroll into view. */
export function PopIn({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, controls } = useRevealControls<HTMLDivElement>();
  const reduced = useReducedMotion();
  const variants: Variants = reduced
    ? { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.3, delay } } }
    : {
        hidden: { opacity: 0, scale: 0.6 },
        visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 320, damping: 14, mass: 0.8, delay } },
      };
  return (
    <m.div ref={ref} className={className} initial={false} animate={controls} variants={variants}>
      {children}
    </m.div>
  );
}

/** Variant for use inside <Stagger>: pops each child in turn. */
export const popItem: Variants = {
  hidden: { opacity: 0, scale: 0.6 },
  visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 320, damping: 14, mass: 0.8 } },
};
