"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { NAV, waLink } from "@/lib/site";
import { EASE } from "./motion";


export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <button type="button" aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}
        className="btn-glass flex h-11 w-11 items-center justify-center rounded-full md:hidden">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.6" aria-hidden="true"><path d="M4 8h16M4 16h16" /></svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu"
            className="fixed inset-0 z-50 flex flex-col bg-ink px-5 pb-8 pt-[18px] text-white md:hidden on-dark"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: "-100%" }}
            transition={reduce ? { duration: 0.2 } : { duration: 0.5, ease: EASE }}
          >
            <div className="flex items-center justify-between">
              <span className="flex h-[34px] w-[34px] items-center justify-center rounded-lg bg-white font-serif text-[19px] text-ink">iQ</span>
              <button type="button" autoFocus aria-label="Close menu" onClick={() => setOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/35">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.6" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </div>
            <nav aria-label="Mobile" className="mt-12 flex flex-col">
              {NAV.map((l) => (
                <a key={l.label} href={l.href} onClick={() => setOpen(false)}
                  className="border-b border-ink-line py-4 font-serif text-[40px] leading-none">{l.label}</a>
              ))}
            </nav>
            <a href={waLink()} target="_blank" rel="noopener" className="mt-auto rounded-full bg-white py-[15px] text-center text-sm font-semibold text-ink">
              Reserve on WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
