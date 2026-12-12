"use client";
import { AnimatePresence, m, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { Icon, WhatsAppIcon } from "@/components/ui/Icon";
import { ctas } from "@/content/navigation";
import { site, telHref, whatsappHref } from "@/content/site";

/** Thumb-reachable bar on phones: Call · WhatsApp · Enquire. Appears once the hero is scrolled past. */
export function MobileActionBar() {
  const [show, setShow] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setShow(y > window.innerHeight * 0.7));

  const item = "flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-2xl text-[0.8rem] font-bold active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-star";
  return (
    <AnimatePresence>
      {show && (
        <m.nav
          aria-label="Quick contact"
          className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-white/95 px-3 pb-[calc(0.5rem+env(safe-area-inset-bottom))] pt-2 shadow-[0_-10px_30px_-18px_rgba(11,10,74,0.35)] backdrop-blur md:hidden"
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          exit={{ y: "110%" }}
          transition={{ type: "spring", stiffness: 380, damping: 34 }}
        >
          <div className="flex gap-2">
            <a href={telHref(site.contact.phones[0].tel)} className={`${item} text-ink`}>
              <Icon name="phone" className="size-5 text-royal" />
              Call
            </a>
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={`${item} text-ink`}>
              <WhatsAppIcon className="size-5 text-[#128C4A]" />
              WhatsApp
            </a>
            <Link href={ctas.enquire.href} className={`${item} flex-[1.4] bg-star text-ink shadow-star`}>
              <Icon name="mail" className="size-5" />
              Enquire
            </Link>
          </div>
        </m.nav>
      )}
    </AnimatePresence>
  );
}
