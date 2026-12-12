"use client";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { useIsomorphicLayoutEffect } from "@/lib/hooks";

/**
 * Counts from 0 to `value` when scrolled into view.
 * The final number is in the server HTML, so it is readable (and indexable) before JS runs.
 */
export function CountUp({ value, suffix = "", duration = 0.8, className }: { value: number; suffix?: string; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const armed = useRef(false);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    const r = el.getBoundingClientRect();
    if (r.top > window.innerHeight || r.bottom < 0) {
      el.textContent = `0${suffix}`;
      armed.current = true;
    }
  }, [reduced, suffix]);

  useEffect(() => {
    if (!inView || !armed.current || !ref.current) return;
    const el = ref.current;
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => (el.textContent = `${Math.round(v)}${suffix}`),
    });
    return () => controls.stop();
  }, [inView, value, suffix, duration]);

  return (
    <span ref={ref} className={className}>
      {value}
      {suffix}
    </span>
  );
}
