"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { services, sessionMessage, waLink } from "@/lib/site";
import { Develop } from "./Develop";
import { EASE } from "./motion";

export function Sessions() {
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 300, damping: 30 });
  const y = useSpring(my, { stiffness: 300, damping: 30 });

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !listRef.current) return;
    const r = listRef.current.getBoundingClientRect();
    mx.set(e.clientX - r.left + 24);
    my.set(e.clientY - r.top - 80);
  };

  return (
    <section id="services" className="scroll-mt-4 bg-soft">
      <div className="mx-auto max-w-[880px] px-5 py-16 md:grid md:grid-cols-[100px_minmax(0,1fr)] md:gap-10 md:px-10 md:py-24">
        <div className="hidden flex-col justify-between pb-[120px] pt-[150px] md:flex">
          <span className="self-start rounded-md bg-white px-2.5 py-1.5 text-xs">Studio</span>
          <span className="self-start rounded-md bg-white px-2.5 py-1.5 text-xs">Events</span>
        </div>
        <div>
          <span className="mb-4 inline-block rounded-md bg-white px-2.5 py-1.5 text-xs md:hidden">Studio &amp; Events</span>
          <h2 className="mb-[22px] font-serif text-[38px] leading-[1.05] md:mb-7 md:text-5xl">
            Signature Sessions,<br /><i>Crafted For You</i>
          </h2>
          <Develop className="mb-3 h-[220px] rounded-photo md:mb-7 md:h-[300px]">
            <Image src="/photos/black-dress-frame.jpg" alt="Black dress on the white frame set" fill sizes="(min-width:768px) 740px, 100vw" className="object-cover" style={{ objectPosition: "50% 25%" }} />
          </Develop>

          <div ref={listRef} className="relative" onPointerMove={onMove} onPointerLeave={() => setHover(null)}>
            {services.map((s, i) => {
              const expanded = open === i;
              return (
                <div key={s.name} className={`border-b transition-colors duration-[350ms] ease-print ${hover === i || expanded ? "border-ink" : "border-line"}`}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setHover(i)}>
                  <button type="button" aria-expanded={expanded} aria-controls={`session-${i}`}
                    onClick={() => setOpen(expanded ? null : i)}
                    className="flex w-full items-baseline justify-between gap-3 py-3.5 text-left md:gap-4 md:py-4">
                    <span className="font-serif text-[23px] md:text-[28px]">{s.name}</span>
                    <span className="whitespace-nowrap text-xs font-medium md:text-[13px]">From {s.price}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {expanded && (
                      <motion.div id={`session-${i}`} key="panel" className="overflow-hidden"
                        initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: reduce ? 0.2 : 0.35, ease: EASE }}>
                        <div className="flex items-end gap-4 pb-4">
                          <div className="relative h-[120px] w-[100px] shrink-0 overflow-hidden rounded-thumb">
                            <Image src={s.photo} alt={`${s.name} sample`} fill sizes="100px" className="object-cover" />
                          </div>
                          <a href={waLink(sessionMessage(s.name))} target="_blank" rel="noopener"
                            className="btn-fill rounded-full bg-ink px-5 py-3 text-[13px] font-medium text-white">
                            Reserve This Session
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

            {/* Cursor-follow preview (mouse only) */}
            <motion.div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-10 hidden h-[200px] w-[160px] overflow-hidden rounded-thumb shadow-print md:block"
              style={{ x, y }}
              initial={false}
              animate={{ opacity: hover !== null && open === null ? 1 : 0, scale: hover !== null && open === null && !reduce ? 1 : 0.96 }}
              transition={{ duration: reduce ? 0.2 : 0.35, ease: EASE }}>
              {services.map((s, i) => (
                <Image key={s.photo} src={s.photo} alt="" fill sizes="160px"
                  className={`object-cover transition-opacity duration-300 ${hover === i ? "opacity-100" : "opacity-0"}`} />
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
