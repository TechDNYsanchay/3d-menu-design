"use client";
import { useEffect, useState, type RefObject } from "react";
import type Lenis from "lenis";
import { motion, AnimatePresence } from "motion/react";
import { useExperience } from "@/lib/store";
import { BRAND } from "@/data/chapters";

const line = { hidden: { y: "110%" }, show: { y: 0, transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] as const } } };

export default function Opening({ lenis }: { lenis: RefObject<Lenis | null> }) {
  const introDone = useExperience((s) => s.introDone);
  const finishIntro = useExperience((s) => s.finishIntro);
  const reducedMotion = useExperience((s) => s.reducedMotion);
  const [timed, setTimed] = useState(0); // 0 dark, 1 skip visible, 2 type, 3 ctas
  const stage = introDone || reducedMotion ? 3 : timed;

  useEffect(() => {
    if (introDone) return;
    if (reducedMotion) { finishIntro(); return; }
    const t1 = setTimeout(() => setTimed(1), 500);
    const t2 = setTimeout(() => setTimed(2), 5600);
    const t3 = setTimeout(() => finishIntro(), 7600);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [introDone, reducedMotion, finishIntro]);

  const skip = () => finishIntro();
  const toTheatre = () => {
    const el = document.getElementById("theatre");
    if (!el) return;
    if (lenis.current) lenis.current.scrollTo(el, { duration: 1.6 }); else el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="pointer-events-none absolute inset-0 flex flex-col justify-end px-5 pb-10 text-porcelain sm:px-10 sm:pb-14">
      <AnimatePresence>
        {stage === 1 && (
          <motion.button key="skip" onClick={skip} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="textbtn pointer-events-auto absolute right-6 top-20 text-porcelain/80 sm:right-10">
            Skip intro
          </motion.button>
        )}
      </AnimatePresence>

      <div className="max-w-[min(92vw,1100px)]">
        <motion.div initial="hidden" animate={stage >= 2 ? "show" : "hidden"} transition={{ staggerChildren: 0.18 }}>
          <span className="reveal"><motion.span variants={line} className="display block" style={{ fontSize: "var(--t-hero)", textShadow: "0 6px 60px rgba(0,0,0,0.6)" }}>{BRAND.name}</motion.span></span>
          <span className="reveal mt-3"><motion.span variants={line} className="label block text-[13px] tracking-[0.42em] text-gold">{BRAND.tagline}</motion.span></span>
          <span className="reveal mt-5"><motion.span variants={line} className="block max-w-xl text-base text-porcelain/85 sm:text-lg">{BRAND.strapline}</motion.span></span>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={stage >= 3 ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }} className="pointer-events-auto mt-8 flex flex-wrap items-center gap-6">
          <button className="cta" onClick={toTheatre}>Discover the pizzas <span aria-hidden>→</span></button>
          <button className="textbtn text-porcelain/85" onClick={toTheatre} title="Ingredient Atelier arrives in Phase 5; this opens the pizzas">Explore the ingredients</button>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={stage >= 3 ? { opacity: 1 } : {}} transition={{ delay: 0.6, duration: 1 }} className="absolute bottom-8 right-6 flex items-center gap-3 text-porcelain/70 sm:right-10">
        <span className="label text-[11px]">Scroll</span>
        <svg width="28" height="28" viewBox="0 0 32 32" className="animate-[spin_6s_linear_infinite]" aria-hidden>
          <circle cx="16" cy="16" r="11" fill="none" stroke="currentColor" strokeWidth="1" />
          <circle cx="16" cy="16" r="1.6" fill="currentColor" />
          {[0, 45, 90, 135].map((a) => <line key={a} x1="16" y1="5" x2="16" y2="27" stroke="currentColor" strokeWidth="0.5" transform={`rotate(${a} 16 16)`} opacity="0.5" />)}
        </svg>
      </motion.div>
    </div>
  );
}
