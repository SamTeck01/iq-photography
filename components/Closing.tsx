"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { waLink } from "@/lib/site";
import { useIsDesktop } from "./useIsDesktop";
import { EASE } from "./motion";

type P = { src: string; alt: string; d: string; m: string; img: [number, number]; tilt: [number, number]; from: [number, number, number, number] };
// from = [desktop dx, desktop dy, mobile dx, mobile dy] — offset that puts the print in the centre stack
const prints: P[] = [
  { src: "/photos/agbada-white-set.jpg", alt: "Man in agbada on the white set", d: "md:left-10 md:top-0 md:w-[190px]", m: "left-0 top-0 w-[120px]", img: [170, 120], tilt: [-18, -14], from: [320, 160, 110, 160] },
  { src: "/photos/plum-dress-brown-set.jpg", alt: "Plum dress on the brown set", d: "md:left-[70px] md:bottom-5 md:top-auto md:w-[150px]", m: "left-3.5 bottom-0 w-[104px]", img: [170, 120], tilt: [0, 6], from: [300, -150, 100, -160] },
  { src: "/photos/sunglasses-glam.jpg", alt: "Glam portrait with sunglasses", d: "md:right-[60px] md:top-5 md:w-[170px]", m: "right-1 top-2.5 w-[104px]", img: [200, 124], tilt: [0, 8], from: [-300, 150, -110, 150] },
  { src: "/photos/chandelier-gown.jpg", alt: "Gown by the chandelier set", d: "md:right-5 md:bottom-2.5 md:w-[200px]", m: "right-0 bottom-2.5 w-[124px]", img: [190, 124], tilt: [16, -10], from: [-300, -150, -100, -150] },
];

export function Closing() {
  const reduce = useReducedMotion();
  const desk = useIsDesktop();
  const k = desk ? 0 : 1;
  return (
    <section id="contact" className="scroll-mt-4 mx-auto max-w-container overflow-hidden px-5 py-[72px] md:px-10 md:py-[110px]">
      <motion.div className="relative mx-auto h-[460px] max-w-[900px] md:h-[520px]" initial="stack" whileInView="spread" viewport={{ once: true, amount: 0.4 }}>
        <div className="absolute inset-x-6 inset-y-[70px] rounded-panel bg-panel md:inset-x-[120px] md:inset-y-[60px]" />
        {prints.map((p, i) => (
          <motion.div key={p.src} className={`print ${p.m} ${p.d} hover:z-10`}
            whileHover={reduce ? undefined : { y: -10, rotate: 0, scale: 1.04, transition: { duration: 0.5, ease: EASE } }}
            variants={reduce ? { stack: { opacity: 0, rotate: p.tilt[k] }, spread: { opacity: 1, rotate: p.tilt[k], transition: { duration: 0.2 } } } : {
              stack: { x: p.from[k * 2], y: p.from[k * 2 + 1], rotate: 0, opacity: 0.001 },
              spread: { x: 0, y: 0, rotate: p.tilt[k], opacity: 1, transition: { duration: 1, ease: EASE, delay: i * 0.08 } },
            }}>
            <div className="relative" style={{ height: desk ? p.img[0] : p.img[1] }}>
              <Image src={p.src} alt={p.alt} fill sizes="200px" className="object-cover" />
            </div>
          </motion.div>
        ))}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <h2 className="font-serif text-[34px] leading-[1.08] md:text-[40px] md:leading-[1.1]">Your Moment,<br />Beautifully<br /><i>Framed</i></h2>
          <a href={waLink()} target="_blank" rel="noopener" className="btn-fill pointer-events-auto mt-[18px] rounded-full bg-ink px-[22px] py-[13px] text-[13px] font-medium text-white md:mt-6 md:py-3">
            Reserve on WhatsApp
          </a>
        </div>
      </motion.div>
    </section>
  );
}
