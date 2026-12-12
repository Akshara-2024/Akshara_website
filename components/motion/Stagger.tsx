"use client";
import { m, useReducedMotion, type Variants } from "framer-motion";
import { useRevealControls } from "./useRevealControls";
import { revealVariants } from "./Reveal";
import { popItem } from "./PopIn";

type Props = { children: React.ReactNode; className?: string; stagger?: number; as?: "div" | "ul" | "ol" };

/** Parent that reveals its <StaggerItem> children one after another (0.08–0.12s apart). */
export function Stagger({ children, className, stagger = 0.1, as = "div" }: Props) {
  const { ref, controls, isMobile } = useRevealControls<HTMLDivElement>();
  const variants: Variants = {
    hidden: {},
    // Fewer simultaneous animations on phones: tighter stagger.
    visible: { transition: { staggerChildren: isMobile ? Math.min(stagger, 0.08) : stagger } },
  };
  const Comp = m[as] as typeof m.div;
  return (
    <Comp ref={ref} className={className} initial={false} animate={controls} variants={variants}>
      {children}
    </Comp>
  );
}

export function StaggerItem({ children, className, as = "div", pop = false }: { children: React.ReactNode; className?: string; as?: "div" | "li"; pop?: boolean }) {
  const reduced = useReducedMotion();
  const isMobile = typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;
  const Comp = m[as] as typeof m.div;
  return (
    <Comp className={className} variants={pop && !reduced ? popItem : revealVariants(isMobile ? 14 : 24, reduced)}>
      {children}
    </Comp>
  );
}
