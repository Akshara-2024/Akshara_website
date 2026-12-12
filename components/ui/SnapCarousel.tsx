"use client";
import { useReducedMotion } from "framer-motion";
import { Children, useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";

type Props = {
  children: React.ReactNode;
  label: string;
  /** width of each slide, e.g. "w-[82%] sm:w-[46%]" (the next card peeks so users know to swipe) */
  itemClassName?: string;
  /** classes that turn the track into a grid from md up, e.g. "md:grid md:grid-cols-3". Hides dots/arrows on desktop. */
  desktopGrid?: string;
  autoplay?: number;
  arrows?: boolean;
  className?: string;
};

/**
 * Native scroll-snap carousel: swipe on touch, arrows and dots, keyboard arrows,
 * optional autoplay that pauses on hover, focus, touch, when off-screen, and for reduced motion.
 */
export function SnapCarousel({ children, label, itemClassName = "w-[82%] sm:w-[46%]", desktopGrid, autoplay, arrows = true, className }: Props) {
  const items = Children.toArray(children);
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();

  const goTo = useCallback(
    (i: number) => {
      const el = track.current;
      if (!el) return;
      const n = items.length;
      const idx = ((i % n) + n) % n;
      const child = el.children[idx] as HTMLElement | undefined;
      if (!child) return;
      el.scrollTo({ left: child.offsetLeft - el.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft), behavior: reduced ? "auto" : "smooth" });
    },
    [items.length, reduced],
  );

  // Track the active slide from the scroll position.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const kids = Array.from(el.children) as HTMLElement[];
        const start = el.scrollLeft;
        let best = 0;
        let bestDist = Infinity;
        kids.forEach((k, i) => {
          const d = Math.abs(k.offsetLeft - el.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft) - start);
          if (d < bestDist) {
            bestDist = d;
            best = i;
          }
        });
        // At the very end, the last slide is the active one.
        if (start + el.clientWidth >= el.scrollWidth - 4) best = kids.length - 1;
        setActive(best);
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Only autoplay while on screen.
  useEffect(() => {
    const el = track.current;
    if (!el || !autoplay) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [autoplay]);

  useEffect(() => {
    if (!autoplay || paused || reduced || !visible) return;
    const id = window.setInterval(() => {
      if (!document.hidden) goTo(active + 1);
    }, autoplay);
    return () => window.clearInterval(id);
  }, [autoplay, paused, reduced, visible, active, goTo]);

  const hideOnDesktop = desktopGrid ? "md:hidden" : "";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className={cn("relative", className)}
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <ul
        ref={track}
        tabIndex={0}
        aria-label={`${label}: use arrow keys to scroll`}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            goTo(active + 1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            goTo(active - 1);
          }
        }}
        className={cn(
          "no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-5 pb-4 pt-2 [scroll-padding-inline:1.25rem] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-star/70 md:-mx-8 md:px-8 md:[scroll-padding-inline:2rem]",
          desktopGrid && "md:mx-0 md:gap-6 md:overflow-visible md:px-0 md:pb-0",
          desktopGrid,
        )}
      >
        {items.map((child, i) => (
          <li
            key={i}
            className={cn("shrink-0 snap-start", itemClassName, desktopGrid && "md:w-auto")}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${items.length}`}
          >
            {child}
          </li>
        ))}
      </ul>

      {items.length > 1 && (
        <div className={cn("mt-5 flex items-center justify-center gap-4", hideOnDesktop)}>
          {arrows && (
            <button type="button" onClick={() => goTo(active - 1)} aria-label="Previous slide" className="grid size-12 place-items-center rounded-full bg-white text-ink shadow-soft ring-1 ring-ink/10 transition hover:scale-105 hover:text-royal active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-star">
              <Icon name="left" className="size-5" />
            </button>
          )}
          <div className="flex items-center">
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === active ? "true" : undefined}
                className="grid size-8 place-items-center rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-star"
              >
                <span className={cn("block h-2.5 rounded-full transition-all duration-300", i === active ? "w-6 bg-royal" : "w-2.5 bg-ink/20")} />
              </button>
            ))}
          </div>
          {arrows && (
            <button type="button" onClick={() => goTo(active + 1)} aria-label="Next slide" className="grid size-12 place-items-center rounded-full bg-white text-ink shadow-soft ring-1 ring-ink/10 transition hover:scale-105 hover:text-royal active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-star">
              <Icon name="right" className="size-5" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
