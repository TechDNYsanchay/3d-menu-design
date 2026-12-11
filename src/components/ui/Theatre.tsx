"use client";
import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import gsap from "gsap";
import { useExperience } from "@/lib/store";
import { CHAPTERS, PIZZAS, INGREDIENTS, COLLECTION, chapterFor } from "@/data/chapters";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Theatre() {
  const chapter = useExperience((s) => s.chapter);
  const exploded = useExperience((s) => s.exploded);
  const room = useExperience((s) => s.room);
  const pizza = PIZZAS[chapter];
  const cfg = chapterFor(chapter);
  const goto = (i: number) => window.dispatchEvent(new CustomEvent("sobo:goto", { detail: Math.max(0, Math.min(CHAPTERS.length - 1, i)) }));
  const visible = room === "theatre";

  return (
    <div className="sticky top-0 h-[100svh] overflow-hidden text-porcelain" style={{ pointerEvents: "none" }}>
      <ExplodeDriver />

      {/* the name across the stage, behind the pizza */}
      <AnimatePresence mode="wait">
        <motion.h2
          key={pizza.slug}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: visible ? 1 : 0, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute left-0 right-0 top-[8vh] -z-[1] select-none px-4 text-center sm:top-[11vh] sm:px-0"
          style={{ opacity: exploded ? 0.22 : 1, transition: "opacity 600ms" }}
          aria-hidden
        >
          <span className="label block text-[11px] text-gold/90">{pad(chapter + 1)}</span>
          <span className="display mt-2 block leading-[0.95] sm:whitespace-nowrap" style={{ fontSize: "var(--t-hero)", color: "rgba(250,245,235,0.94)", textShadow: "0 4px 40px rgba(0,0,0,0.6)" }}>{pizza.name}</span>
          <span className="label mt-3 block text-[11px] tracking-[0.3em] text-gold/80">{pizza.theme}</span>
        </motion.h2>
      </AnimatePresence>

      {/* accessible heading (visually hidden; the big one is decorative) */}
      <h2 className="sr-only">{pad(chapter + 1)} — {pizza.name}: {pizza.theme}</h2>

      {/* panel */}
      <div className={`absolute inset-x-0 bottom-0 flex flex-col justify-end sm:inset-x-auto sm:bottom-10 sm:left-8 sm:w-[min(440px,42vw)] ${visible ? "" : "opacity-0"} transition-opacity duration-700`}>
        <AnimatePresence mode="wait">
          <motion.div key={`${pizza.slug}-${exploded}`} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} className={`paper pointer-events-auto overflow-y-auto p-5 text-porcelain sm:max-h-none sm:p-7 ${exploded ? "max-h-[38svh]" : "max-h-[56svh]"}`} style={{ pointerEvents: visible ? "auto" : "none" }}>
            {exploded ? <Legend chapter={chapter} /> : <Description chapter={chapter} onExplode={() => useExperience.getState().setExploded(true)} />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* chapter indicator + navigation */}
      <div className={`absolute bottom-[calc(56svh+10px)] right-4 flex flex-row-reverse items-center gap-3 rounded-full bg-ink/60 px-3 py-1 text-porcelain backdrop-blur-sm sm:bottom-10 sm:right-8 sm:flex-col sm:items-end sm:rounded-none sm:bg-transparent sm:px-0 sm:py-0 sm:text-current sm:backdrop-blur-none ${visible && !exploded ? "" : "pointer-events-none opacity-0"} transition-opacity duration-500`} style={{ pointerEvents: visible && !exploded ? "auto" : "none" }}>
        <div className="display flex items-baseline gap-2 tabular-nums" style={{ fontSize: "var(--t-h2)" }} aria-live="polite">
          <Roll value={chapter + 1} />
          <span className="text-base opacity-60">/ {pad(CHAPTERS.length)}</span>
        </div>
        <div className="flex items-center gap-4">
          <button className="textbtn" onClick={() => goto(chapter - 1)} disabled={chapter === 0} aria-label="Previous pizza">← Prev</button>
          <div className="hidden items-center gap-1.5 sm:flex" role="tablist" aria-label="Pizzas">
            {CHAPTERS.map((c, i) => (
              <button key={c.slug} role="tab" aria-selected={i === chapter} aria-label={PIZZAS[i].name} onClick={() => goto(i)} className="grid h-5 w-3 place-items-center">
                <span className={`block rounded-full transition-all duration-500 ${i === chapter ? "h-2 w-2 bg-gold" : "h-1 w-1 bg-current opacity-40"}`} />
              </button>
            ))}
          </div>
          <button className="textbtn" onClick={() => goto(chapter + 1)} disabled={chapter === CHAPTERS.length - 1} aria-label="Next pizza">Next →</button>
        </div>
        <span className="label hidden text-[10px] opacity-50 sm:inline">{cfg.atmosphere.label}</span>
      </div>

      {exploded && <ExplodeControls />}
    </div>
  );
}

/* ---------------------------------------------------------------- description state */

function Description({ chapter, onExplode }: { chapter: number; onExplode: () => void }) {
  const p = PIZZAS[chapter];
  const cfg = chapterFor(chapter);
  const crust = useExperience((s) => s.crust);
  const size = useExperience((s) => s.size);
  const setCrust = useExperience((s) => s.setCrust);
  const setSize = useExperience((s) => s.setSize);
  const fav = useExperience((s) => s.favourites.includes(p.slug));
  const toggle = useExperience((s) => s.toggleFavourite);
  const canExplode = cfg.layers.length > 0;
  return (
    <div>
      <span className="eyebrow">{p.theme}</span>
      <h3 className="display-italic mt-2" style={{ fontSize: "var(--t-h2)" }}>{p.name}</h3>
      <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{p.description}</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]">
        <span className="inline-flex items-center gap-2"><span className="veg" aria-hidden /> Vegetarian</span>
        <span className="inline-flex items-center gap-2">
          <span aria-hidden className="text-terracotta">{p.spice === "High" ? "🜂🜂🜂" : "🜂"}</span> Spice: {p.spice}
        </span>
      </div>
      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
        <fieldset className="contents">
          <legend className="sr-only">Crust</legend>
          <div className="seg" role="radiogroup" aria-label="Crust">
            {COLLECTION.crusts.map((c) => (
              <span key={c.id} className="contents">
                <input type="radio" id={`crust-${c.id}`} name="crust" checked={crust === c.id} onChange={() => setCrust(c.id as "classic" | "thin-crisp")} />
                <label htmlFor={`crust-${c.id}`} title={c.note}>{c.name}</label>
              </span>
            ))}
          </div>
        </fieldset>
        <fieldset className="contents">
          <legend className="sr-only">Size</legend>
          <div className="seg" role="radiogroup" aria-label="Size">
            {COLLECTION.sizes.map((s) => (
              <span key={s.id} className="contents">
                <input type="radio" id={`size-${s.id}`} name="size" checked={size === s.id} onChange={() => setSize(s.id as "regular" | "large")} />
                <label htmlFor={`size-${s.id}`}>{s.name} · {s.inches}&quot;</label>
              </span>
            ))}
          </div>
        </fieldset>
      </div>
      <p className="mt-2 text-[12px] text-ink-faint">{COLLECTION.crustPriceNote}{crust === "thin-crisp" ? " · Thin & Crisp imagery pending (batch 2)" : ""}</p>
      <div className="mt-6 flex flex-wrap items-center gap-5">
        <button className="cta" onClick={onExplode} disabled={!canExplode} title={canExplode ? "Open the exploded ingredient view" : "Ingredient layers arrive with this pizza's asset batch"}>
          Discover the layers
        </button>
        <button className="textbtn" onClick={() => toggle(p.slug)} aria-pressed={fav}>{fav ? "♥ On your receipt" : "♡ Add to receipt"}</button>
      </div>
      {!canExplode && <p className="mt-3 text-[12px] text-ink-faint">Prototype chapter: approved assets and layers follow in batches 3–4.</p>}
    </div>
  );
}

/* ---------------------------------------------------------------- exploded state */

function Legend({ chapter }: { chapter: number }) {
  const cfg = chapterFor(chapter);
  const p = PIZZAS[chapter];
  const hovered = useExperience((s) => s.hovered);
  const setHovered = useExperience((s) => s.setHovered);
  const active = cfg.layers.find((l) => l.id === hovered);
  return (
    <div>
      <span className="eyebrow">Layer by layer</span>
      <h3 className="display-italic mt-2" style={{ fontSize: "var(--t-h2)" }}>{p.name}</h3>
      <ol className="mt-4 divide-y divide-[var(--line)]" aria-label="Ingredients, top to bottom">
        {[...cfg.layers].reverse().map((l, i) => {
          const name = INGREDIENTS[l.id]?.name ?? l.id;
          const on = hovered === l.id;
          return (
            <li key={l.id}>
              <button
                className={`flex w-full items-baseline gap-3 py-2 text-left transition-opacity ${hovered && !on ? "opacity-50" : ""}`}
                onMouseEnter={() => setHovered(l.id)} onMouseLeave={() => setHovered(null)} onFocus={() => setHovered(l.id)} onBlur={() => setHovered(null)}
                onClick={() => setHovered(on ? null : l.id)} aria-pressed={on}
              >
                <span className="label w-6 text-[10px] text-gold">{pad(cfg.layers.length - i)}</span>
                <span className="note text-[22px] leading-none">{name}</span>
                {l.placeholder && <span className="label text-[9px] text-ink-faint">placeholder</span>}
              </button>
            </li>
          );
        })}
      </ol>
      <div className="mt-3 min-h-[3.2em] text-[14px] leading-relaxed text-ink-soft" aria-live="polite">
        {active ? active.blurb : "Hover or tap a layer. Drag to turn the stack, scroll to zoom."}
      </div>
    </div>
  );
}

function ExplodeControls() {
  const explode = useExperience((s) => s.explode);
  const setExplode = useExperience((s) => s.setExplode);
  const chef = useExperience((s) => s.chefTable);
  const toggleChef = useExperience((s) => s.toggleChefTable);
  const reassemble = () => window.dispatchEvent(new Event("sobo:reassemble"));
  const reset = () => window.dispatchEvent(new Event("sobo:resetview"));
  return (
    <div className="pointer-events-auto absolute inset-x-4 bottom-[calc(38svh+10px)] sm:inset-x-auto sm:bottom-10 sm:right-8 sm:w-[360px]" style={{ pointerEvents: "auto" }}>
      <div className="paper p-3 text-porcelain sm:p-5">
        <div className="hidden items-center justify-between label text-[10px] text-ink-faint sm:flex">
          <span>Assembled</span><span>Deconstructed</span>
        </div>
        <input className="slider sm:mt-1" type="range" min={0} max={1} step={0.01} value={explode} aria-label="Assembled to deconstructed" onChange={(e) => { window.dispatchEvent(new Event("sobo:killtween")); setExplode(Number(e.target.value)); }} />
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3 sm:mt-3">
          <button className="cta py-2! sm:py-3.5!" onClick={reassemble}>Bring it all together</button>
          <div className="flex items-center gap-4">
            <button className="textbtn" onClick={reset}>Reset view</button>
            <button className="textbtn" onClick={toggleChef} aria-pressed={chef} title="Top-down chef's table (T)">{chef ? "Leave the table" : "Chef's table"}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Tweens the explode progress when the view opens/closes; the slider scrubs the same value. */
function ExplodeDriver() {
  const exploded = useExperience((s) => s.exploded);
  const tween = useRef<gsap.core.Tween | null>(null);
  useEffect(() => {
    const st = useExperience.getState();
    const proxy = { v: st.explode };
    tween.current?.kill();
    if (exploded) {
      tween.current = gsap.to(proxy, { v: 1, duration: st.reducedMotion ? 0.7 : 2.2, ease: "power3.inOut", delay: st.reducedMotion ? 0 : 0.35, onUpdate: () => useExperience.getState().setExplode(proxy.v) });
    } else if (st.explode > 0) {
      tween.current = gsap.to(proxy, { v: 0, duration: st.reducedMotion ? 0.6 : 1.8, ease: "power3.inOut", onUpdate: () => useExperience.getState().setExplode(proxy.v) });
    }
    const kill = () => tween.current?.kill();
    const reassemble = () => {
      tween.current?.kill();
      const p = { v: useExperience.getState().explode };
      tween.current = gsap.to(p, { v: 0, duration: 2.2, ease: "elastic.out(1, 0.75)", onUpdate: () => useExperience.getState().setExplode(p.v), onComplete: () => useExperience.getState().setExploded(false) });
    };
    const resetView = () => { import("../canvas/textures").then((m) => m.resetStageInput()); };
    window.addEventListener("sobo:killtween", kill);
    window.addEventListener("sobo:reassemble", reassemble);
    window.addEventListener("sobo:resetview", resetView);
    return () => { window.removeEventListener("sobo:killtween", kill); window.removeEventListener("sobo:reassemble", reassemble); window.removeEventListener("sobo:resetview", resetView); };
  }, [exploded]);
  return null;
}

/** Vertical digit roll for the chapter counter. */
function Roll({ value }: { value: number }) {
  return (
    <span className="relative inline-block h-[1em] overflow-hidden align-baseline" aria-label={pad(value)}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={value} initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "-100%" }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} className="inline-block">
          {pad(value)}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
