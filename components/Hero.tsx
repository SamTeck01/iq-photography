"use client";
import Image from "next/image";
import { useIsDesktop } from "./useIsDesktop";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { NAV, waLink } from "@/lib/site";
import { EASE } from "./motion";
import { MobileMenu } from "./MobileMenu";


const prints = [
  { src: "/photos/purple-glam.jpg", alt: "Birthday glam portrait", tilt: -14, mTilt: -12,
    cls: "left-2 top-[70px] w-[118px] md:left-[8%] md:top-[60px] md:w-[190px]", img: "h-[130px] md:h-[200px]", foot: "h-[22px] md:h-[34px]", side: true },
  { src: "/photos/gele-coral-beads.jpg", alt: "Bride in blue gele and coral beads", tilt: 0, mTilt: 0, caption: "The Bridal Edit",
    cls: "left-1/2 top-5 -ml-[91px] w-[170px] md:top-10 md:-ml-[143px] md:w-[270px]", img: "h-[200px] md:h-[280px]", side: false },
  { src: "/photos/black-dress-red-flowers.jpg", alt: "Studio glam with red flowers", tilt: 12, mTilt: 11,
    cls: "right-2 top-20 w-[118px] md:right-[8%] md:top-[50px] md:w-[200px]", img: "h-[130px] md:h-[210px]", foot: "h-[22px] md:h-[34px]", side: true },
];

export function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  // Background at 0.85× scroll, side prints at 1.1×
  const bgY = useTransform(scrollY, (v) => (reduce ? 0 : v * 0.15));
  const sideY = useTransform(scrollY, (v) => (reduce ? 0 : v * -0.1));
  const isDesktop = useIsDesktop();
  // Prints lean toward the cursor, like photos nudged on a table (mouse only)
  const px = useMotionValue(0), py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 20 }), sy = useSpring(py, { stiffness: 60, damping: 20 });
  const depth = [14, 8, 18];
  const leanX = [useTransform(sx, (v) => v * depth[0]), useTransform(sx, (v) => v * depth[1]), useTransform(sx, (v) => v * depth[2])];
  const leanY = [useTransform(sy, (v) => v * depth[0]), useTransform(sy, (v) => v * depth[1]), useTransform(sy, (v) => v * depth[2])];
  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };

  const textItem = (i: number) =>
    reduce
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.2 } }
      : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, ease: EASE, delay: 0.9 + i * 0.12 } };

  return (
    <section id="top" onPointerMove={onMove} onPointerLeave={() => { px.set(0); py.set(0); }} className="relative h-[760px] overflow-hidden bg-hero md:h-[880px]">
      <motion.div className="absolute -inset-y-24 inset-x-0" style={{ y: bgY }}>
        <Image src="/photos/chandelier-gown.jpg" alt="" fill priority quality={35} sizes="(min-width:768px) 100vw, 60vw"
          className="object-cover [filter:blur(2px)_brightness(.8)]" style={{ objectPosition: "50% 30%" }} />
      </motion.div>
      <div className="absolute inset-x-0 bottom-0 h-[60%] bg-[linear-gradient(to_bottom,rgba(255,255,255,0),#fff_76%)] md:h-[62%] md:bg-[linear-gradient(to_bottom,rgba(255,255,255,0),#fff_78%)]" />

      <header className="on-dark relative mx-auto flex max-w-container items-center justify-between gap-4 px-5 py-[18px] md:px-10 md:py-6">
        <a href="#top" aria-label="IQ Photography home" className="flex h-[34px] w-[34px] items-center justify-center rounded-lg bg-white md:h-9 md:w-9">
          <span className="font-serif text-[19px] leading-none text-ink md:text-xl">iQ</span>
        </a>
        <nav aria-label="Main" className="btn-glass hidden gap-1 rounded-full px-2.5 py-1.5 md:flex">
          {NAV.map((n) => (
            <a key={n.label} href={n.href} className="rounded-full px-3 py-1.5 text-sm text-white transition-colors hover:bg-white/15">{n.label}</a>
          ))}
        </nav>
        <a href={waLink()} target="_blank" rel="noopener" className="btn-glass hidden rounded-full px-5 py-2.5 text-sm transition-colors hover:bg-white/30 md:inline-block">
          Reserve a Session
        </a>
        <MobileMenu />
      </header>

      <div className="relative mx-auto h-[330px] max-w-container md:h-[420px]">
        {prints.map((p, i) => {
          const tilt = isDesktop ? p.tilt : p.mTilt;
          return (
            <motion.div key={p.src} className={`absolute ${p.cls}`} style={p.side ? { y: sideY } : undefined}>
             <motion.div style={{ x: leanX[i], y: leanY[i] }}>
              <motion.div
                initial={reduce ? { opacity: 0, rotate: tilt } : { opacity: 0, y: -60, rotate: 0 }}
                animate={{ opacity: 1, y: 0, rotate: tilt }}
                transition={reduce ? { duration: 0.2 } : { duration: 0.9, ease: EASE, delay: i * 0.2 }}
                className={`bg-white p-1.5 shadow-print-sm will-change-transform md:p-2 md:shadow-print ${p.caption ? "!pb-0" : ""}`}
              >
                <div className={`relative ${p.img}`}>
                  <Image src={p.src} alt={p.alt} fill priority={i === 1} sizes="(min-width:768px) 270px, 170px" className="object-cover" />
                </div>
                {p.caption ? (
                  <p className="m-0 pb-2.5 pt-2 text-center font-serif text-[19px] md:pb-3.5 md:pt-3 md:text-[26px]">{p.caption}</p>
                ) : (
                  <div className={p.foot} />
                )}
              </motion.div>
             </motion.div>
            </motion.div>
          );
        })}
      </div>

      <div className="relative px-6 pt-2 text-center md:pt-6">
        <h1 className="m-0 font-serif text-[50px] leading-none tracking-[-.01em] md:text-[clamp(44px,5.6vw,76px)] md:leading-[1.02]">
          <motion.span className="block" {...textItem(0)}>Portraits Worth</motion.span>
          <motion.span className="block italic" {...textItem(1)}>Framing Forever</motion.span>
        </h1>
        <motion.p {...textItem(2)} className="mx-auto mt-4 max-w-[470px] text-[13.5px] font-medium leading-[1.55] md:mt-5 md:text-sm">
          Oyo&apos;s Studio For Glamorous Portraits, Birthdays And Bridal Looks.
          <span className="hidden md:inline"> Styled Sets, Expert Lighting,</span> Hand-Retouched Photos In 48 Hours.
        </motion.p>
        <motion.div {...textItem(3)}>
          <a href={waLink()} target="_blank" rel="noopener" className="btn-fill mt-[22px] inline-block rounded-full bg-ink px-[26px] py-3.5 text-sm font-medium text-white md:mt-7">
            Reserve Your Session
          </a>
        </motion.div>
      </div>

      {/* Camera flash: one soft pop on load, then the prints drop */}
      {!reduce && (
        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 bg-white"
          initial={{ opacity: 0.9 }} animate={{ opacity: 0 }} transition={{ duration: 0.7, ease: EASE }} />
      )}
    </section>
  );
}
