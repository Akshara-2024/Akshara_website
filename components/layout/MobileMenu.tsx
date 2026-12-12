"use client";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Icon, WhatsAppIcon } from "@/components/ui/Icon";
import { StarDoodle } from "@/components/ui/Doodles";
import { ctas, mainNav } from "@/content/navigation";
import { site, telHref, whatsappHref } from "@/content/site";
import { cn } from "@/lib/utils";

type Props = { open: boolean; onClose: () => void; returnFocusRef: React.RefObject<HTMLButtonElement | null> };

/**
 * Full-screen mobile menu. Closes on: link tap, Escape, the phone's back button/gesture,
 * and swiping right or down. Focus is trapped inside while open.
 */
export function MobileMenu({ open, onClose, returnFocusRef }: Props) {
  const panel = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const touch = useRef<{ x: number; y: number } | null>(null);
  // Why the menu closed: only a UI close (X, Escape, swipe) needs to drop the history entry we pushed.
  const reason = useRef<"ui" | "nav" | "back">("ui");
  const closeForNav = () => {
    reason.current = "nav";
    onClose();
  };

  // Scroll lock + focus + Escape + back button
  useEffect(() => {
    if (!open) return;
    reason.current = "ui";
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    const firstLink = panel.current?.querySelector<HTMLElement>("a,button");
    firstLink?.focus({ preventScroll: true });

    // Keep the router's own state so going back to this entry restores the same page.
    history.pushState({ ...history.state, menu: true }, "");
    const onPop = () => {
      reason.current = "back";
      onClose();
    };
    window.addEventListener("popstate", onPop);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>("a[href],button:not([disabled])");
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
    const toggle = returnFocusRef.current;

    return () => {
      html.style.overflow = prev;
      window.removeEventListener("popstate", onPop);
      document.removeEventListener("keydown", onKey);
      // Closed with X / Escape / swipe: drop the history entry we added.
      if (reason.current === "ui" && history.state?.menu) history.back();
      toggle?.focus({ preventScroll: true });
    };
  }, [open, onClose, returnFocusRef]);

  // Close when the route changes.
  const firstPath = useRef(true);
  useEffect(() => {
    if (firstPath.current) {
      firstPath.current = false;
      return;
    }
    closeForNav();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const list = {
    hidden: {},
    show: { transition: { staggerChildren: reduced ? 0 : 0.06, delayChildren: 0.08 } },
  };
  const item = reduced
    ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
    : { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 260, damping: 22 } } };

  return (
    <AnimatePresence>
      {open && (
        <m.div
          id="mobile-menu"
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-cream px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-[calc(5.5rem+env(safe-area-inset-top))] lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
          transition={{ duration: 0.25 }}
          onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
          onTouchEnd={(e) => {
            if (!touch.current) return;
            const dx = e.changedTouches[0].clientX - touch.current.x;
            const dy = e.changedTouches[0].clientY - touch.current.y;
            if ((dx > 80 && Math.abs(dy) < 60) || (dy > 110 && Math.abs(dx) < 60 && (panel.current?.scrollTop ?? 0) <= 0)) onClose();
            touch.current = null;
          }}
        >
          <StarDoodle className="pointer-events-none absolute bottom-44 right-8 size-10 rotate-12 text-star" />
          <StarDoodle className="pointer-events-none absolute bottom-64 left-6 size-6 -rotate-12 text-orange/60" />

          <m.nav aria-label="Mobile" variants={list} initial="hidden" animate="show">
            <ul className="flex flex-col gap-1">
              {mainNav.map((l) => {
                const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
                return (
                  <m.li key={l.href} variants={item}>
                    <Link
                      href={l.href}
                      onClick={closeForNav}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-h-14 items-center justify-between rounded-2xl px-4 font-display text-[1.75rem] font-bold text-ink transition-colors active:bg-royal-50",
                        active && "bg-royal-50 text-royal",
                      )}
                    >
                      {l.label}
                      <Icon name="arrow" className="size-5 opacity-40" />
                    </Link>
                  </m.li>
                );
              })}
            </ul>
          </m.nav>

          <m.div className="mt-auto flex flex-col gap-3 pt-8" variants={list} initial="hidden" animate="show">
            <m.div variants={item} className="grid grid-cols-2 gap-3">
              <Button href={telHref(site.contact.phones[0].tel)} variant="secondary" className="w-full">
                <Icon name="phone" className="size-5" /> Call
              </Button>
              <Button href={whatsappHref()} variant="secondary" className="w-full" ariaLabel="Chat on WhatsApp">
                <WhatsAppIcon className="size-5 text-[#128C4A]" /> WhatsApp
              </Button>
            </m.div>
            <m.div variants={item}>
              <Button href={ctas.enquire.href} variant="star" className="w-full text-lg" onClick={closeForNav}>
                {ctas.enquire.label}
              </Button>
            </m.div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
