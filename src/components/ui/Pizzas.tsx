"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { WORLDS, pizzaFor, onTop } from "@/data/chapters";
import { useExperience } from "@/lib/store";
import { useProgress } from "@/lib/useProgress";
import Props from "./Props";
import Steam from "./Steam";

const EASE = [0.16, 1, 0.3, 1] as const; // expo out: fast start, long soft landing
const N = WORLDS.length;

/** The menu: one room per pizza, pinned. Scrolling, the arrows, the thumbnails or the keyboard move between rooms; each change swaps the colour, the name, the pizza and the props. */
export default function Pizzas() {
  const ref = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const last = useRef(0);
  const spin = useRef<HTMLDivElement>(null); // the pizza makes one full turn a room, so it is upright at every room's centre
  const [portrait, setPortrait] = useState(false);
  useEffect(() => { const m = window.matchMedia("(orientation: portrait)"); const on = () => setPortrait(m.matches); on(); m.addEventListener("change", on); return () => m.removeEventListener("change", on); }, []);
  const at = portrait ? "50% 55%" : "55% 68%"; // where the colour floods out from: the pizza's centre
  const favourites = useExperience((s) => s.favourites);
  const toggleFavourite = useExperience((s) => s.toggleFavourite);
  useProgress(ref, useCallback((p: number) => {
    const k = Math.min(N - 1, Math.floor(p * N + 0.0001));
    if (k !== last.current) { last.current = k; setI(k); }
    if (spin.current) spin.current.style.transform = `rotate(${((p * N - 0.5) * 360).toFixed(2)}deg)`;
  }, []));
  const go = (k: number) => {
    const el = ref.current; if (!el) return;
    const vh = window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.dispatchEvent(new CustomEvent("sobo:scrollpx", { detail: top + ((Math.max(0, Math.min(N - 1, k)) + 0.5) / N) * (el.offsetHeight - vh) }));
  };
  const onMove = (e: React.PointerEvent) => { const el = ref.current; if (!el) return; el.style.setProperty("--mx", (e.clientX / window.innerWidth - 0.5).toFixed(3)); el.style.setProperty("--my", (e.clientY / window.innerHeight - 0.5).toFixed(3)); };

  const w = WORLDS[i];
  const dark = parseInt(w.bg.slice(1, 3), 16) * 0.3 + parseInt(w.bg.slice(3, 5), 16) * 0.59 + parseInt(w.bg.slice(5, 7), 16) * 0.11 < 80; // near-black rooms get an ember glow, not a white one
  const pz = pizzaFor(w.slug);
  const saved = favourites.includes(w.slug);
  const letters = w.word.split("");

  return (
    <section ref={ref} id="menu" data-scene data-room="chapters" data-chapter={i} data-fg={w.fg} className="relative" style={{ height: `${N * 55}svh`, ["--bg" as string]: w.bg }} onPointerMove={onMove} aria-label="The eight pizzas">
      <motion.div className="room sticky top-0 h-[100svh] overflow-hidden" animate={{ backgroundColor: w.bg, color: w.fg }} transition={{ duration: 1, ease: EASE }}>
        {/* the new colour floods out from the pizza: a bright shockwave in the accent leads, the room colour fills behind it, and a flash of light follows */}
        <AnimatePresence initial={false}>
          <motion.div key={`lead-${i}`} className="wipe" style={{ background: w.accent }} initial={{ clipPath: `circle(0% at ${at})` }} animate={{ clipPath: `circle(150% at ${at})` }} exit={{ opacity: 0 }} transition={{ clipPath: { duration: 0.75, ease: EASE }, opacity: { duration: 0.3 } }} aria-hidden />
          <motion.div key={`wipe-${i}`} className="wipe" style={{ background: w.bg }} initial={{ clipPath: `circle(0% at ${at})` }} animate={{ clipPath: `circle(150% at ${at})` }} exit={{ opacity: 0 }} transition={{ clipPath: { duration: 0.95, ease: EASE, delay: 0.1 }, opacity: { duration: 0.3 } }} aria-hidden />
          <motion.div key={`flash-${i}`} className="wipe" style={{ background: `radial-gradient(closest-side at ${at}, rgba(255,255,255,0.55), rgba(255,255,255,0) 70%)` }} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: [0, 1, 0], scale: [0.6, 1.4, 1.8] }} exit={{ opacity: 0 }} transition={{ duration: 0.9, ease: "easeOut", times: [0, 0.25, 1] }} aria-hidden />
        </AnimatePresence>
        {/* the light behind the pizza, the darkening at the edges, the rings */}
        <div className="room-centre glow" style={{ width: "calc(var(--pw) * 1.7)", height: "calc(var(--pw) * 1.7)", background: dark ? "radial-gradient(closest-side, rgba(255, 128, 56, 0.26), rgba(255, 90, 40, 0.09) 46%, rgba(255, 90, 40, 0) 74%)" : undefined }} aria-hidden />
        <div className="vignette" aria-hidden />
        <div className="scrim-room" aria-hidden />
        <div className="room-centre ring" style={{ width: "calc(var(--pw) * 1.18)", height: "calc(var(--pw) * 1.18)", opacity: 0.3 }} aria-hidden />
        <div className="room-centre ring turn" style={{ width: "calc(var(--pw) * 1.52)", height: "calc(var(--pw) * 1.52)", opacity: 0.22 }} aria-hidden />
        <div className="room-centre ring" style={{ width: "calc(var(--pw) * 1.96)", height: "calc(var(--pw) * 1.96)", opacity: 0.1 }} aria-hidden />

        {/* the name across the whole room */}
        <div className="absolute inset-x-0 top-[104px] z-10 flex flex-col items-center text-center landscape:top-[64px]">
          <AnimatePresence mode="wait">
            <motion.p key={`eye-${i}`} className="eyebrow opacity-85" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 0.85, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35 }}>{pz.theme}.</motion.p>
          </AnimatePresence>
          <div className="relative mt-2 w-full overflow-hidden px-2">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.h2 key={`name-${i}`} className="display mx-auto whitespace-nowrap" style={{ fontSize: "var(--t-giant)", color: w.name }} initial={{ x: "-14%", opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: "14%", opacity: 0 }} transition={{ duration: 0.9, ease: EASE }} aria-label={pz.name}>
                {letters.map((c, k) => (
                  <span key={k} className="inline-block overflow-hidden align-top">
                    <motion.span className="inline-block" initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.04 + k * 0.03 }}>{c}</motion.span>
                  </span>
                ))}
              </motion.h2>
            </AnimatePresence>
          </div>
        </div>

        {/* the arcs that point at the pizza, redrawn for each room */}
        <svg key={`arc-${i}`} className="arc z-10 hidden landscape:block" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          <path d="M 14 64 C 22 54, 32 48, 44 49" pathLength={1} style={{ opacity: 0.55 }} />
          <circle cx="44" cy="49" r="0.5" style={{ opacity: 0.8 }} />
          <path d="M 91 24 C 86 34, 82 40, 73 41" pathLength={1} style={{ opacity: 0.45 }} />
          <circle cx="73" cy="41" r="0.5" style={{ opacity: 0.8 }} />
        </svg>

        {/* the pizza */}
        <div className="room-pizza z-20">
          <div className="tilt">
            <div ref={spin} className="will-change-transform">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div key={`pz-${i}`} initial={{ rotate: -40, scale: 0.7, y: 120, opacity: 0 }} animate={{ rotate: 0, scale: 1, y: 0, opacity: 1 }} exit={{ rotate: 30, scale: 0.72, y: 120, opacity: 0 }} transition={{ duration: 1.05, ease: EASE, opacity: { duration: 0.4 } }} style={{ filter: "drop-shadow(0 70px 60px rgba(0,0,0,0.55)) drop-shadow(0 10px 12px rgba(0,0,0,0.25))" }}>
                  <Image src={w.pizza} alt={pz.name} width={w.pizzaSize[0]} height={w.pizzaSize[1]} sizes="(orientation: landscape) 61vw, 94vw" priority={i === 0} className="h-auto w-full" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
        {w.prototype ? <span className="chip absolute right-5 top-[76px] z-30 whitespace-nowrap sm:right-10 landscape:top-[80px]"><span className="landscape:hidden">Concept crop</span><span className="portrait:hidden">Concept crop · hero photography pending</span></span> : null}
        <Steam key={`steam-${w.slug}`} className={dark ? "z-[25] opacity-60" : "z-[25]"} origin={[55, 52]} originPortrait={[50, 44]} spread={30} intensity={w.slug === "diavola-piccante" ? 1.1 : 0.85} embers={w.slug === "diavola-piccante"} light={w.light} />
        <Props items={w.floaters} className="z-30" />

        {/* number, name, description: lower left */}
        <div className="absolute bottom-[88px] left-5 z-30 max-w-[min(70vw,300px)] sm:left-10 landscape:bottom-[96px]">
          <AnimatePresence mode="wait">
            <motion.div key={`txt-${i}`} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.6, ease: EASE }}>
              <p className="num text-[44px] leading-none"><span>{String(i + 1).padStart(2, "0")}</span><span className="ml-2 text-[13px] opacity-60">/ {String(N).padStart(2, "0")}</span></p>
              <p className="display-soft mt-3 text-[24px] sm:text-[30px]">{pz.name}</p>
              <p className="mt-3 text-[13px] leading-5 opacity-85 sm:text-[14px]">{pz.description}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* the eight pizzas as thumbnails: right, mid-height */}
        <nav className="absolute right-10 top-[48svh] z-30 hidden items-center gap-2.5 landscape:flex" aria-label="Pizzas">
          {WORLDS.map((x, k) => (
            <button key={x.slug} className="thumb" aria-current={k === i ? "true" : undefined} aria-label={pizzaFor(x.slug).name} onClick={() => go(k)}>
              <Image src={x.pizza} alt="" width={52} height={52} sizes="52px" />
            </button>
          ))}
        </nav>

        {/* on top: lower right */}
        <div className="absolute bottom-[88px] right-5 z-30 hidden text-right sm:right-10 sm:block landscape:bottom-[96px]">
          <AnimatePresence mode="wait">
            <motion.div key={`top-${i}`} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }} transition={{ duration: 0.4 }}>
              <p className="eyebrow opacity-60">On top</p>
              <ul className="mt-3 space-y-1.5">
                {onTop(w.slug).map((n, k) => <motion.li key={n} className="flex items-center justify-end gap-2 text-[11px] font-semibold uppercase tracking-[0.2em]" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, ease: EASE, delay: 0.25 + k * 0.06 }}><span>{n}</span><span className="h-1.5 w-1.5 rounded-full" style={{ background: w.accent }} aria-hidden /></motion.li>)}
              </ul>
              <p className="eyebrow mt-4 opacity-60">Pure veg · Spice {pz.spice.toLowerCase()}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* controls */}
        <div className="absolute bottom-6 left-5 z-30 flex items-center gap-3 sm:left-10">
          <button className="round" onClick={() => go(i - 1)} aria-label="Previous pizza" disabled={i === 0} style={{ opacity: i === 0 ? 0.35 : 1 }}><span aria-hidden>←</span></button>
          <button className="round" onClick={() => go(i + 1)} aria-label="Next pizza" disabled={i === N - 1} style={{ opacity: i === N - 1 ? 0.35 : 1 }}><span aria-hidden>→</span></button>
        </div>
        <div className="absolute bottom-6 right-5 z-30 flex items-center gap-3 sm:right-10">
          <button className={`pill ${saved ? "solid" : ""}`} onClick={() => toggleFavourite(w.slug)} aria-pressed={saved}>{saved ? "On your receipt" : "Add to receipt"}</button>
        </div>
        <div className="absolute bottom-[26px] left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 landscape:hidden" aria-hidden>
          {WORLDS.map((x, k) => <span key={x.slug} className="h-1 rounded-full transition-[width,opacity] duration-300" style={{ width: k === i ? 22 : 6, background: "currentColor", opacity: k === i ? 0.9 : 0.35 }} />)}
        </div>
      </motion.div>
    </section>
  );
}
