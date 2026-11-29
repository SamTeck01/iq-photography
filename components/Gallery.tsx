"use client";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { thumbs } from "@/lib/site";
import { Develop } from "./Develop";
import { EASE } from "./motion";

const DEFAULT = { src: "/photos/floral-moon-set.jpg", alt: "Floral gown on the moon set" };

export function Gallery() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<number | null>(null);
  const shown = active === null ? DEFAULT : thumbs[active];

  return (
    <section id="collections" className="scroll-mt-4 mx-auto max-w-container px-5 py-16 md:px-10 md:py-24">
      <div className="flex flex-col md:grid md:grid-cols-2 md:items-start md:gap-8">
        <div className="contents md:block">
          <h2 className="mb-2.5 font-serif text-[38px] leading-[1.05] md:mb-8 md:text-5xl">
            Every Look Deserves<br />A <i>Masterpiece</i>
          </h2>
          <ul aria-label="Recent sessions"
            className="no-scrollbar order-last -mx-5 mt-2 flex snap-x snap-mandatory gap-2 overflow-x-auto px-5 md:order-none md:mx-0 md:mt-0 md:grid md:grid-cols-5 md:gap-2.5 md:overflow-visible md:px-0">
            {thumbs.map((t, i) => {
              const on = active === i;
              return (
                <li key={t.src} className="shrink-0 snap-start">
                  <button type="button" aria-pressed={on} aria-label={`Show ${t.alt}`}
                    onClick={() => setActive(on ? null : i)}
                    className={`relative block h-[104px] w-[86px] overflow-hidden rounded-thumb transition-[transform,opacity] duration-500 ease-print md:h-[130px] md:w-full ${on ? "-translate-y-1.5" : "opacity-90 hover:-translate-y-1 hover:opacity-100"}`}>
                    <Image src={t.src} alt="" fill sizes="(min-width:768px) 120px, 86px" className="object-cover" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="contents md:flex md:flex-col md:items-end md:gap-4 md:pt-2">
          <p className="mb-[22px] max-w-[220px] text-[13px] font-medium leading-[1.45] text-muted md:mb-0 md:text-right md:text-ink">
            A Glimpse Of Recent Sessions From Our Oyo Studio.
          </p>
          <Develop className="h-[420px] w-full rounded-photo md:h-[440px] md:max-w-[360px]">
            <AnimatePresence initial={false}>
              <motion.div key={shown.src} className="absolute inset-0"
                initial={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)", scale: 1.06 }}
                animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
                exit={{ opacity: 1 }}
                transition={reduce ? { duration: 0.2 } : { duration: 0.9, ease: EASE }}>
                <Image src={shown.src} alt={shown.alt} fill sizes="(min-width:768px) 360px, 100vw" className="object-cover" />
              </motion.div>
            </AnimatePresence>
          </Develop>
        </div>
      </div>
    </section>
  );
}
