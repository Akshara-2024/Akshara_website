"use client";
import { AnimatePresence, m, useAnimationControls, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/Icon";
import { whatsappHref } from "@/content/site";

/**
 * Floating WhatsApp button (tablet/desktop). On phones the bottom action bar replaces it.
 * Pops in after 300px of scrolling, then does a gentle bounce every ~6s.
 */
export function WhatsAppFab() {
  const [show, setShow] = useState(false);
  const { scrollY } = useScroll();
  const reduced = useReducedMotion();
  const bounce = useAnimationControls();
  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 300));

  useEffect(() => {
    if (!show || reduced) return;
    const id = window.setInterval(() => {
      bounce.start({ y: [0, -10, 0, -4, 0], transition: { duration: 0.8, ease: "easeOut" } });
    }, 6000);
    return () => window.clearInterval(id);
  }, [show, reduced, bounce]);

  return (
    <AnimatePresence>
      {show && (
        <m.div
          className="fixed bottom-[calc(1.5rem+env(safe-area-inset-bottom))] right-6 z-40 hidden md:block"
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.4, opacity: 0 }}
          transition={{ type: "spring", stiffness: 420, damping: 16 }}
        >
          <m.a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with us on WhatsApp"
            animate={bounce}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            className="relative grid size-16 place-items-center rounded-full bg-[#1FA855] text-white shadow-[0_14px_30px_-10px_rgba(18,140,74,0.6)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-star"
          >
            {!reduced && <span aria-hidden className="absolute inset-0 rounded-full bg-[#1FA855] animate-pulse-ring" />}
            <WhatsAppIcon className="relative size-8" />
          </m.a>
        </m.div>
      )}
    </AnimatePresence>
  );
}
