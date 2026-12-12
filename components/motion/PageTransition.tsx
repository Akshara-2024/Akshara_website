"use client";
import { m } from "framer-motion";
import { useEffect } from "react";

// First load: no transition, so the server-rendered page shows instantly (LCP).
// Client-side navigations: a quick fade + slide.
let firstRender = true;

export function PageTransition({ children }: { children: React.ReactNode }) {
  const skip = firstRender;
  useEffect(() => {
    firstRender = false;
  }, []);
  return (
    <m.div
      initial={skip ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}
