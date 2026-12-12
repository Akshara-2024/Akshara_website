"use client";
import { useRef } from "react";
import { ScrollLine } from "@/components/motion";

/** Wraps the timeline list and draws the connecting line as the user scrolls through it. */
export function TimelineTrack({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref} className="relative">
      <ScrollLine targetRef={ref} className="left-[14px] top-0 text-ink md:left-1/2 md:-translate-x-1/2" />
      {children}
    </div>
  );
}
