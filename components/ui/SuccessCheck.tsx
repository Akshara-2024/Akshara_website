"use client";
import { m } from "framer-motion";

/** Check-mark that pops in and draws itself. */
export function SuccessCheck({ className }: { className?: string }) {
  return (
    <m.svg
      viewBox="0 0 52 52"
      className={className}
      initial={{ scale: 0.4, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 360, damping: 14 }}
      aria-hidden
    >
      <circle cx="26" cy="26" r="25" fill="#4FA34A" />
      <m.path
        d="M15 27l7 7 15-16"
        fill="none"
        stroke="#fff"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.15, duration: 0.4, ease: "easeOut" }}
      />
    </m.svg>
  );
}
