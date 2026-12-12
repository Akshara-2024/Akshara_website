"use client";
import { m, useReducedMotion } from "framer-motion";

const colors = ["#FCE35F", "#1A2DB0", "#E29526", "#4FA34A", "#D9435E"];

/** Small one-shot confetti burst (transform/opacity only). */
export function Confetti() {
  const reduced = useReducedMotion();
  if (reduced) return null;
  return (
    <div aria-hidden className="pointer-events-none absolute left-1/2 top-16">
      {Array.from({ length: 18 }).map((_, i) => {
        const angle = (i / 18) * Math.PI * 2;
        const dist = 90 + (i % 3) * 30;
        return (
          <m.span
            key={i}
            className="absolute block h-2.5 w-1.5 rounded-sm"
            style={{ backgroundColor: colors[i % colors.length] }}
            initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
            animate={{ x: Math.cos(angle) * dist, y: Math.sin(angle) * dist + 40, opacity: 0, rotate: 200 + i * 20 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        );
      })}
    </div>
  );
}
