"use client";
import { useEffect, useState, type RefObject } from "react";
import type Lenis from "lenis";
import { motion } from "motion/react";
import { useExperience } from "@/lib/store";
import { BRAND } from "@/data/chapters";

const EASE = [0.22, 1, 0.36, 1] as const;
const line = { hidden: { y: "110%" }, show: { y: 0, transition: { duration: 0.7, ease: EASE } } };

export default function Opening({ lenis }: { lenis: RefObject<Lenis | null> }) {
  const introDone = useExperience((s) => s.introDone);
  const finishIntro = useExperience((s) => s.finishIntro);
  const reducedMotion = useExperience((s) => s.reducedMotion);
  const [timed, setTimed] = useState(0); // 0 blank, 1 type, 2 actions
  const stage = introDone || reducedMotion ? 2 : timed;

  useEffect(() => {
    if (introDone) return;
    if (reducedMotion) { finishIntro(); return; }
    const t1 = setTimeout(() => setTimed(1), 150);
    const t2 = setTimeout(() => setTimed(2), 1200);
    const t3 = setTimeout(() => finishIntro(), 2600);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [introDone, reducedMotion, finishIntro]);

  const toTheatre = () => {
    const el = document.getElementById("theatre");
    if (!el) return;
    if (lenis.current) lenis.current.scrollTo(el, { duration: 1.2 }); else el.scrollIntoView({ behavior: "smooth" });
  };
  const toCrust = () => {
    const el = document.getElementById("crust");
    if (!el) return;
    if (lenis.current) lenis.current.scrollTo(el, { duration: 1.6 }); else el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="pointer-events-none absolute inset-0 flex flex-col justify-end px-5 pb-10 text-ink sm:justify-center sm:px-10 sm:pb-0">
      <div className="max-w-[min(92vw,760px)]">
        <motion.div initial={{ opacity: 0, rotate: -14 }} animate={stage >= 1 ? { opacity: 1, rotate: -8 } : {}} transition={{ duration: 0.5, ease: EASE }} className="mb-6 inline-flex items-center gap-3 rounded-full border-2 border-tomato px-4 py-2 text-[14px] font-medium text-tomato">
          <span className="h-2 w-2 rounded-full bg-tomato" aria-hidden />
          Pure-veg sourdough · {BRAND.location.split(",")[0]}
        </motion.div>
        <motion.div initial="hidden" animate={stage >= 1 ? "show" : "hidden"} transition={{ staggerChildren: 0.08 }}>
          <span className="reveal"><motion.span variants={line} className="display block" style={{ fontSize: "var(--t-hero)" }}>{BRAND.name}</motion.span></span>
          <span className="reveal mt-3"><motion.span variants={line} className="display-soft block text-tomato" style={{ fontSize: "var(--t-h2)" }}>{BRAND.tagline}</motion.span></span>
          <span className="reveal mt-4"><motion.span variants={line} className="block max-w-[34rem] text-[18px] leading-7 text-ink-soft">{BRAND.strapline}</motion.span></span>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 8 }} animate={stage >= 2 ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.4, ease: EASE }} className="pointer-events-auto mt-8 flex flex-wrap items-center gap-4">
          <button className="cta" onClick={toTheatre}>See the eight pizzas <span aria-hidden>→</span></button>
          <button className="btn-outline" onClick={toCrust}>Pick your crust</button>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={stage >= 2 ? { opacity: 1 } : {}} transition={{ delay: 0.3, duration: 0.5 }} className="absolute bottom-8 right-6 flex items-center gap-3 text-ink sm:right-10">
        <span className="text-[13px]">Scroll</span>
        <span className="stamp stamp-sm">↓</span>
      </motion.div>
    </div>
  );
}
