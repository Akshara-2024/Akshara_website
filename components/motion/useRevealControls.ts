"use client";
import { useAnimationControls, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { useIsomorphicLayoutEffect } from "@/lib/hooks";

/**
 * Content stays visible in the server HTML (good for LCP and no-JS readers).
 * After hydration, anything still below the fold is set to "hidden" before the first paint,
 * then animated to "visible" when it scrolls into view. Things already on screen never flash.
 * With "reduce motion" switched on, nothing is ever hidden: content is simply there.
 */
export function useRevealControls<T extends Element>(amount: { mobile: number; desktop: number } = { mobile: 0.1, desktop: 0.2 }) {
  const ref = useRef<T>(null);
  const controls = useAnimationControls();
  const isMobile = typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;
  const inView = useInView(ref, { once: true, amount: isMobile ? amount.mobile : amount.desktop });
  const armed = useRef(false);
  const reduced = useReducedMotion();

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const r = el.getBoundingClientRect();
    const onScreen = r.top < window.innerHeight && r.bottom > 0;
    if (!onScreen) {
      controls.set("hidden");
      armed.current = true;
    }
  }, [controls, reduced]);

  useEffect(() => {
    if (inView && armed.current) controls.start("visible");
  }, [inView, controls]);

  return { ref, controls, isMobile };
}
