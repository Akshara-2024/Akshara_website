"use client";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";

/**
 * LazyMotion keeps the Framer Motion bundle small (only `m.*` components are used).
 * reducedMotion="user" turns transform animations into instant changes when the OS asks for reduced motion.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
