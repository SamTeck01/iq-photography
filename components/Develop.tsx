"use client";
import { motion, useReducedMotion } from "motion/react";
import { EASE } from "./motion";

/**
 * Photo develops in: clip-path reveal top→bottom + scale 1.08→1, once at 25% in view.
 * The in-view trigger sits on an unclipped wrapper — IntersectionObserver ignores
 * a fully clipped target, so it can't be on the clipped element itself.
 */
export function Develop({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const t = reduce ? { duration: 0.2 } : { duration: 1.2, ease: EASE };
  return (
    <motion.div className={className} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.25 }}>
      <motion.div
        className="h-full w-full overflow-hidden rounded-[inherit]"
        variants={reduce
          ? { hidden: { opacity: 0 }, shown: { opacity: 1, transition: t } }
          : { hidden: { clipPath: "inset(0% 0% 100% 0%)" }, shown: { clipPath: "inset(0% 0% 0% 0%)", transition: t } }}
      >
        <motion.div className="relative h-full w-full"
          variants={reduce ? {} : { hidden: { scale: 1.08 }, shown: { scale: 1, transition: t } }}>
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
