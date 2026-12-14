"use client";
import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { BUILD } from "@/data/chapters";
import { useProgress } from "@/lib/useProgress";

const EASE = [0.22, 1, 0.36, 1] as const;
const N = BUILD.length;

/** Our story: six photographed stages of the Margherita, dough to finished pizza, swapping as you scroll. */
export default function Story() {
  const ref = useRef<HTMLElement>(null);
  const disc = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const last = useRef(0);
  useProgress(ref, useCallback((p: number) => {
    const k = Math.min(N - 1, Math.floor(p * N + 0.0001));
    if (k !== last.current) { last.current = k; setI(k); }
    if (disc.current) disc.current.style.transform = `rotate(${(p * 90).toFixed(2)}deg)`;
  }, []));
  const s = BUILD[i];
  return (
    <section ref={ref} id="story" data-scene data-room="after" data-fg="#16120f" className="relative bg-paper text-ink" style={{ height: `${N * 80}svh` }} aria-label="Our story">
      <div className="sticky top-0 grid h-[100svh] grid-cols-1 items-center gap-8 overflow-hidden px-5 sm:px-10 landscape:grid-cols-[1.1fr_1fr]">
        <div className="pt-[84px] landscape:pt-0">
          <p className="eyebrow text-ink-faint">Our story</p>
          <h2 className="display mt-3 text-tomato" style={{ fontSize: "var(--t-h2)" }}>Good pizza takes good things.</h2>
          <p className="num mt-6 text-[13px] text-ink-faint">{String(i + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}</p>
          <div className="relative mt-2 min-h-[1.85em]" style={{ fontSize: "clamp(40px, 5.6vw, 88px)" }}>
            <AnimatePresence mode="wait">
              <motion.h3 key={i} className="display" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.4, ease: EASE }}>{s.title}</motion.h3>
            </AnimatePresence>
          </div>
          <AnimatePresence mode="wait">
            <motion.p key={`c-${i}`} className="mt-4 max-w-[26rem] text-[14px] leading-6 text-ink-soft" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>{s.caption}</motion.p>
          </AnimatePresence>
          <div className="mt-8 flex gap-2" aria-hidden>
            {BUILD.map((_, k) => <span key={k} className="h-[2px] w-9 rounded-full transition-colors duration-300" style={{ background: k <= i ? "#e63a2b" : "rgba(22,18,15,0.18)" }} />)}
          </div>
        </div>
        <div className="relative mx-auto aspect-square w-[min(80vw,62svh)] landscape:w-[min(40vw,76svh)]">
          <div ref={disc} className="absolute inset-0 overflow-hidden rounded-full will-change-transform" style={{ boxShadow: "0 40px 70px rgba(22,18,15,0.28)" }}>
            <AnimatePresence initial={false}>
              <motion.div key={i} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
                <Image src={s.square} alt={`${s.title}: the Margherita on its board`} fill sizes="(orientation: landscape) 40vw, 80vw" className="object-cover" />
              </motion.div>
            </AnimatePresence>
          </div>
          <span className="chip absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap">Round crop of the board photograph</span>
        </div>
      </div>
    </section>
  );
}
