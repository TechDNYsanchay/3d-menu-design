"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { BRAND, WORLDS } from "@/data/chapters";
import { useProgress } from "@/lib/useProgress";
import Props from "./Props";
import Steam from "./Steam";

const EASE = [0.22, 1, 0.36, 1] as const;
const w = WORLDS[0];

/** The entrance: the house name over a dark room, the Margherita rising into it, props drifting. */
export default function Hero({ started }: { started: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const pizza = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLDivElement>(null);
  useProgress(ref, (p) => {
    if (pizza.current) pizza.current.style.transform = `translate3d(-50%, ${(p * 220).toFixed(1)}px, 0) scale(${(1 + p * 0.1).toFixed(3)})`;
    if (title.current) title.current.style.transform = `translate3d(0, ${(p * -160).toFixed(1)}px, 0)`;
  });
  const onMove = (e: React.PointerEvent) => { const el = ref.current; if (!el) return; el.style.setProperty("--mx", (e.clientX / window.innerWidth - 0.5).toFixed(3)); el.style.setProperty("--my", (e.clientY / window.innerHeight - 0.5).toFixed(3)); };
  return (
    <section ref={ref} id="top" data-scene data-room="opening" data-fg="#fbf3ea" className="relative h-[120svh] text-cream" onPointerMove={onMove}>
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-night">
        <div className="absolute inset-0" style={{ background: "radial-gradient(60% 55% at 50% 78%, rgba(230,58,43,0.42), rgba(70,22,12,0.35) 45%, rgba(19,15,13,0) 72%)" }} aria-hidden />
        <div className="dust" aria-hidden />
        <div className="vignette" aria-hidden />
        <div className="ring absolute left-1/2 top-[38svh] -translate-x-1/2" style={{ width: "min(112vw, 1260px)", height: "min(112vw, 1260px)", marginTop: "calc(min(96vw, 1080px) * 0.33 - min(112vw, 1260px) / 2)", opacity: 0.22 }} aria-hidden />
        <div className="ring absolute left-1/2 top-[38svh] -translate-x-1/2" style={{ width: "min(146vw, 1640px)", height: "min(146vw, 1640px)", marginTop: "calc(min(96vw, 1080px) * 0.33 - min(146vw, 1640px) / 2)", opacity: 0.12 }} aria-hidden />
        <Steam className="z-[15]" origin={[50, 58]} originPortrait={[50, 50]} spread={42} intensity={1.4} embers />
        <Props items={w.floaters} />
        <div ref={title} className="absolute inset-x-0 top-[20svh] z-10 flex flex-col items-center text-center landscape:top-[16svh]">
          <motion.p className="eyebrow opacity-80" initial={{ opacity: 0, y: 8 }} animate={started ? { opacity: 0.8, y: 0 } : {}} transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}>{BRAND.tagline} · {BRAND.location}</motion.p>
          <h1 className="display mt-3 px-4" style={{ fontSize: "var(--t-brand)", textShadow: "0 30px 60px rgba(0,0,0,0.45)" }}>
            <span className="block overflow-hidden"><motion.span className="block" initial={{ y: "110%" }} animate={started ? { y: 0 } : {}} transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}>{BRAND.name}</motion.span></span>
          </h1>
        </div>
        <motion.div ref={pizza} className="absolute left-1/2 top-[38svh] z-20 w-[min(96vw,1080px)] landscape:top-[34svh]" style={{ transform: "translate3d(-50%,0,0)" }} initial={{ opacity: 0 }} animate={started ? { opacity: 1 } : {}} transition={{ duration: 1.1, ease: EASE, delay: 0.3 }}>
          <motion.div initial={{ y: 160, rotate: -6, scale: 0.9 }} animate={started ? { y: 0, rotate: 0, scale: 1 } : {}} transition={{ duration: 1.3, ease: EASE, delay: 0.3 }} style={{ filter: "drop-shadow(0 70px 70px rgba(0,0,0,0.65)) drop-shadow(0 10px 14px rgba(0,0,0,0.3))" }}>
            <Image src={w.pizza} alt="Margherita Classica" width={w.pizzaSize[0]} height={w.pizzaSize[1]} priority sizes="(min-width: 1100px) 980px, 92vw" className="h-auto w-full" />
          </motion.div>
        </motion.div>
        <motion.div className="absolute bottom-8 right-5 z-30 sm:right-10" initial={{ opacity: 0 }} animate={started ? { opacity: 1 } : {}} transition={{ delay: 1.2, duration: 0.5 }}>
          <button className="pill" onClick={() => window.dispatchEvent(new CustomEvent("sobo:scrollto", { detail: "menu" }))}>Skip <span aria-hidden>↓</span></button>
        </motion.div>
      </div>
    </section>
  );
}
