"use client";
import { m, useReducedMotion, type Variants } from "framer-motion";
import { useRevealControls } from "./useRevealControls";

const spring = { type: "spring", stiffness: 120, damping: 18 } as const;

export function revealVariants(distance: number, reduced: boolean | null): Variants {
  return reduced
    ? { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.3 } } }
    : {
        hidden: { opacity: 0, y: distance, scale: 0.96 },
        visible: { opacity: 1, y: 0, scale: 1, transition: spring },
      };
}

type Props = { children: React.ReactNode; className?: string; delay?: number; as?: "div" | "li" | "section" };

/** Fade + slide up (24px desktop, 14px mobile) + scale 0.96→1 as it enters the viewport. */
export function Reveal({ children, className, delay = 0, as = "div" }: Props) {
  const { ref, controls, isMobile } = useRevealControls<HTMLDivElement>();
  const reduced = useReducedMotion();
  const v = revealVariants(isMobile ? 14 : 24, reduced);
  const variants: Variants = delay
    ? { ...v, visible: { ...(v.visible as object), transition: { ...spring, delay } } }
    : v;
  const Comp = m[as] as typeof m.div;
  return (
    <Comp ref={ref} className={className} initial={false} animate={controls} variants={variants}>
      {children}
    </Comp>
  );
}
