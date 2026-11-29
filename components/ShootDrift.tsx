"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/** "SHOOT" slides into place as the footer scrolls in. */
export function ShootDrift() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end 70%"] });
  const x = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [80, 0]);
  return (
    <motion.p ref={ref} style={{ x }} className="font-serif text-[68px] leading-[.92] md:text-[84px] md:leading-[.95]">
      SHOOT
    </motion.p>
  );
}
