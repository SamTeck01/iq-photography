"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { waLink } from "@/lib/site";
import { EASE } from "./motion";

/** Sticky mobile booking bar, slides up once the hero is passed. */
export function WhatsAppBar() {
  const [show, setShow] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting), { rootMargin: "-200px 0px 0px 0px" });
    io.observe(hero);
    return () => io.disconnect();
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.a href={waLink()} target="_blank" rel="noopener"
          className="fixed inset-x-4 bottom-5 z-40 flex items-center justify-center gap-2.5 rounded-full bg-white p-[15px] text-sm font-semibold text-ink shadow-bar md:hidden"
          style={{ marginBottom: "env(safe-area-inset-bottom)" }}
          initial={reduce ? { opacity: 0 } : { y: 120 }}
          animate={reduce ? { opacity: 1 } : { y: 0 }}
          exit={reduce ? { opacity: 0 } : { y: 120 }}
          transition={reduce ? { duration: 0.2 } : { duration: 0.5, ease: EASE }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1F1E1C" strokeWidth="1.6" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" /></svg>
          Reserve on WhatsApp
        </motion.a>
      )}
    </AnimatePresence>
  );
}
