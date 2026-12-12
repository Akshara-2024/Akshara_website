"use client";
import { m, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useCanHover } from "@/lib/hooks";
import { cn } from "@/lib/utils";

/**
 * Card that lifts 6px with a slight 3D tilt following the mouse (desktop only).
 * On touch devices it gives a gentle press feedback instead.
 */
export function TiltCard({ children, className, maxTilt = 5 }: { children: React.ReactNode; className?: string; maxTilt?: number }) {
  const canHover = useCanHover();
  const reduced = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [maxTilt, -maxTilt]), { stiffness: 220, damping: 20 });
  const ry = useSpring(useTransform(px, [0, 1], [-maxTilt, maxTilt]), { stiffness: 220, damping: 20 });
  const tilt = canHover && !reduced;

  return (
    <m.div
      className={cn("h-full [transform-style:preserve-3d]", className)}
      style={tilt ? { rotateX: rx, rotateY: ry, transformPerspective: 900 } : undefined}
      whileHover={canHover ? { y: -6 } : undefined}
      whileTap={!canHover ? { scale: 0.98 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onPointerMove={(e) => {
        if (!tilt) return;
        const r = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width);
        py.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => {
        px.set(0.5);
        py.set(0.5);
      }}
    >
      {children}
    </m.div>
  );
}
