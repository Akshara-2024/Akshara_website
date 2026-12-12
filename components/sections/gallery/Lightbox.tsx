"use client";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { Icon } from "@/components/ui/Icon";
import type { SiteImage } from "@/lib/images";
import { useBackToClose } from "@/lib/useBackToClose";

type Props = { images: SiteImage[]; index: number | null; onClose: () => void; onIndex: (i: number) => void };

/**
 * Full-screen photo viewer.
 * Keyboard: ←/→ to move, Esc to close. Touch: swipe left/right, swipe down to close.
 * Pinch-zoom is left to the browser (two-finger gestures are ignored by the swipe handler).
 */
export function Lightbox({ images, index, onClose, onIndex }: Props) {
  const open = index !== null;
  const dialog = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number; multi: boolean } | null>(null);
  const dir = useRef(0);
  const reduced = useReducedMotion();
  useBackToClose(open, onClose);

  const go = (d: number) => {
    if (index === null) return;
    dir.current = d;
    onIndex((index + d + images.length) % images.length);
  };

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    dialog.current?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab" && dialog.current) {
        const f = dialog.current.querySelectorAll<HTMLElement>("button");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      html.style.overflow = prevOverflow;
      prevFocus?.focus({ preventScroll: true });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, index]);

  const img = index !== null ? images[index] : null;
  const offset = reduced ? 0 : 60;

  return (
    <AnimatePresence>
      {img && (
        <m.div
          ref={dialog}
          role="dialog"
          aria-modal="true"
          aria-label={`Photo ${index! + 1} of ${images.length}`}
          data-surface="dark"
          className="fixed inset-0 z-[60] flex flex-col bg-ink [touch-action:pinch-zoom]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, multi: e.touches.length > 1 })}
          onTouchMove={(e) => {
            if (touch.current && e.touches.length > 1) touch.current.multi = true;
          }}
          onTouchEnd={(e) => {
            const t = touch.current;
            touch.current = null;
            // Ignore pinch gestures and anything while the page is zoomed in.
            if (!t || t.multi || (window.visualViewport && window.visualViewport.scale > 1.05)) return;
            const dx = e.changedTouches[0].clientX - t.x;
            const dy = e.changedTouches[0].clientY - t.y;
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
            else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) onClose();
          }}
        >
          <div className="flex items-center justify-between gap-4 px-4 pb-2 pt-[calc(0.75rem+env(safe-area-inset-top))] text-white">
            <p className="font-display font-bold" aria-live="polite">
              {index! + 1} / {images.length}
            </p>
            <button type="button" onClick={onClose} aria-label="Close photo viewer" className="grid size-12 place-items-center rounded-full bg-white/10 text-2xl hover:bg-white/20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-star">
              ✕
            </button>
          </div>

          <div className="relative flex-1">
            <AnimatePresence initial={false} mode="popLayout">
              <m.div
                key={img.slug}
                className="absolute inset-0"
                initial={{ opacity: 0, x: dir.current * offset }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -dir.current * offset }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image src={img.src} alt={img.alt} fill sizes="100vw" quality={75} className="object-contain px-2 md:px-20" />
              </m.div>
            </AnimatePresence>
            <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="absolute left-3 top-1/2 hidden size-14 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-star md:grid">
              <Icon name="left" className="size-7" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next photo" className="absolute right-3 top-1/2 hidden size-14 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-star md:grid">
              <Icon name="right" className="size-7" />
            </button>
          </div>

          <div className="px-5 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-3 text-center">
            <p className="mx-auto max-w-2xl text-sm text-white/85 md:text-base">{img.alt}</p>
            <div className="mt-3 flex justify-center gap-3 md:hidden">
              <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="grid size-12 place-items-center rounded-full bg-white/10 text-white">
                <Icon name="left" className="size-6" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next photo" className="grid size-12 place-items-center rounded-full bg-white/10 text-white">
                <Icon name="right" className="size-6" />
              </button>
            </div>
            <p className="mt-2 hidden text-xs text-white/50 md:block">Use ← → keys to browse · Esc to close</p>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
