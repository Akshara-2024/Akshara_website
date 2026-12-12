"use client";
import { m, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { ctas, mainNav } from "@/content/navigation";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./MobileMenu";

/** Sticky header: transparent over the hero, solid with blur + shadow after 40px of scrolling. */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);
  const pathname = usePathname();
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300",
          "pt-[env(safe-area-inset-top)]",
          scrolled || open ? "bg-cream/85 shadow-[0_8px_30px_-16px_rgba(11,10,74,0.25)] backdrop-blur-md" : "bg-transparent",
        )}
      >
        <div className="container flex h-16 items-center justify-between gap-4 md:h-[76px]">
          <Logo size={44} className="md:[&_img]:size-[52px]" />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((l) => {
                const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
                return (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      aria-current={active ? "page" : undefined}
                      className={cn("link-underline rounded-full px-3 py-2 font-display text-[1.02rem] font-semibold text-ink transition-colors hover:text-royal", active && "text-royal is-active")}
                    >
                      {l.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Button href={ctas.enquire.href} variant="star" className="hidden min-h-11 px-5 sm:inline-flex">
              {ctas.enquire.label}
            </Button>
            <button
              ref={toggleRef}
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="relative grid size-12 place-items-center rounded-full bg-white/80 shadow-soft ring-1 ring-ink/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-star lg:hidden"
            >
              <span className="relative block h-4 w-6" aria-hidden>
                {[0, 1, 2].map((i) => (
                  <m.span
                    key={i}
                    className="absolute left-0 h-[2.5px] w-6 rounded-full bg-ink"
                    style={{ top: i * 7 }}
                    animate={
                      open
                        ? i === 1
                          ? { opacity: 0, scaleX: 0.2 }
                          : { y: i === 0 ? 7 : -7, rotate: i === 0 ? 45 : -45 }
                        : { opacity: 1, scaleX: 1, y: 0, rotate: 0 }
                    }
                    transition={{ type: "spring", stiffness: 400, damping: 26 }}
                  />
                ))}
              </span>
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={close} returnFocusRef={toggleRef} />
    </>
  );
}
