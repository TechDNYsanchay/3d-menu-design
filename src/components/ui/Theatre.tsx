"use client";
import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import gsap from "gsap";
import { useExperience } from "@/lib/store";
import { CHAPTERS, PIZZAS, INGREDIENTS, COLLECTION, chapterFor } from "@/data/chapters";

const pad = (n: number) => String(n).padStart(2, "0");
const EASE = [0.22, 1, 0.36, 1] as const;

export default function Theatre() {
  const chapter = useExperience((s) => s.chapter);
  const exploded = useExperience((s) => s.exploded);
  const room = useExperience((s) => s.room);
  const pizza = PIZZAS[chapter];
  const goto = (i: number) => window.dispatchEvent(new CustomEvent("sobo:goto", { detail: Math.max(0, Math.min(CHAPTERS.length - 1, i)) }));
  const visible = room === "theatre";

  return (
    <div className="sticky top-0 h-[100svh] overflow-hidden" style={{ pointerEvents: "none", color: "var(--fg)" }}>
      <ExplodeDriver />

      {/* chapter title: stamp, name, tagline */}
      <AnimatePresence mode="wait">
        <motion.div
          key={pizza.slug}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: visible && !exploded ? 1 : 0, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="absolute left-5 right-5 top-16 sm:left-8 sm:top-[11vh] sm:w-[min(640px,48vw)]"
          aria-hidden
        >
          <div className="flex items-center gap-4">
            <span className="stamp">{pad(chapter + 1)}</span>
            <span className="text-[15px] opacity-80">of {pad(CHAPTERS.length)}</span>
          </div>
          <div className="display mt-4" style={{ fontSize: "clamp(44px, 7.6vw, 118px)" }}>{pizza.name}</div>
          <p className="mt-3 text-[18px] sm:text-[20px]">{pizza.theme}</p>
        </motion.div>
      </AnimatePresence>
      <h2 className="sr-only">{pad(chapter + 1)} — {pizza.name}: {pizza.theme}</h2>

      {/* paper card */}
      <div className={`absolute inset-x-4 bottom-4 flex flex-col justify-end sm:inset-x-auto sm:bottom-10 sm:left-8 sm:w-[min(420px,32vw)] ${visible ? "" : "opacity-0"} transition-opacity duration-500`}>
        <AnimatePresence mode="wait">
          <motion.div key={`${pizza.slug}-${exploded}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.4, ease: EASE }} className={`card relative pointer-events-auto overflow-visible p-5 sm:p-6 ${exploded ? "max-h-[30svh] overflow-y-auto sm:max-h-none" : "max-h-[54svh] overflow-y-auto sm:max-h-none"}`} style={{ pointerEvents: visible ? "auto" : "none" }}>
            {exploded ? <Legend chapter={chapter} /> : <Description chapter={chapter} onExplode={() => useExperience.getState().setExploded(true)} />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* chapter navigation */}
      <div className={`absolute bottom-[calc(54svh+28px)] right-4 flex items-center gap-4 sm:bottom-10 sm:right-8 ${visible && !exploded ? "" : "pointer-events-none opacity-0"} transition-opacity duration-300`} style={{ pointerEvents: visible && !exploded ? "auto" : "none" }}>
        <button className="textbtn" onClick={() => goto(chapter - 1)} disabled={chapter === 0} aria-label="Previous pizza">← Prev</button>
        <div className="hidden items-center gap-2 sm:flex" role="tablist" aria-label="Pizzas">
          {CHAPTERS.map((c, i) => (
            <button key={c.slug} role="tab" aria-selected={i === chapter} aria-label={PIZZAS[i].name} onClick={() => goto(i)} className="grid h-6 w-4 place-items-center">
              <span className={`block rounded-full border-2 border-current transition-[width,height,background-color] duration-300 ${i === chapter ? "h-3.5 w-3.5 bg-current" : "h-2.5 w-2.5"}`} />
            </button>
          ))}
        </div>
        <button className="textbtn" onClick={() => goto(chapter + 1)} disabled={chapter === CHAPTERS.length - 1} aria-label="Next pizza">Next →</button>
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
      {/* stickers on the corner */}
      <div className="absolute -right-3 -top-6 flex gap-2 sm:-right-5 sm:-top-7">
        <span className="sticker" style={{ background: "var(--color-basil)", color: "var(--color-paper)" }}>Pure veg</span>
        <span className="sticker" style={{ background: p.spice === "High" ? "var(--color-tomato)" : "var(--color-butter)", color: p.spice === "High" ? "var(--color-paper)" : "var(--color-ink)", transform: "rotate(7deg)" }}>Spice {p.spice.toLowerCase()}</span>
      </div>
      <p className="text-[16px] leading-6 text-ink-soft sm:pr-24">{p.description}</p>
      <div className="mt-5 flex flex-wrap gap-x-4 gap-y-3">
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
                <label htmlFor={`size-${s.id}`}>{s.inches}&quot; {s.name}</label>
              </span>
            ))}
          </div>
        </fieldset>
      </div>
      <p className="meta mt-2">{COLLECTION.crustPriceNote}{crust === "thin-crisp" ? " · Thin & Crisp imagery arrives with batch 2" : ""}</p>
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button className="cta" onClick={onExplode} disabled={!canExplode} title={canExplode ? "Open the exploded ingredient view" : "Ingredient layers arrive with this pizza's asset batch"}>
          Discover the layers
        </button>
        <button className="textbtn" onClick={() => toggle(p.slug)} aria-pressed={fav}>{fav ? "On your receipt" : "Add to receipt"}</button>
      </div>
      {!canExplode && <p className="meta mt-3">Prototype chapter: approved assets and layers follow in batches 3 and 4</p>}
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
      <div className="flex items-center gap-3">
        <span className="stamp stamp-sm shrink-0">{pad(chapter + 1)}</span>
        <h3 className="display-soft" style={{ fontSize: "var(--t-h2)" }}>{p.name}, layer by layer</h3>
      </div>
      <ol className="mt-3 divide-y-2 divide-[var(--color-ink)]/10" aria-label="Ingredients, top to bottom">
        {[...cfg.layers].reverse().map((l, i) => {
          const name = INGREDIENTS[l.id]?.name ?? l.id;
          const on = hovered === l.id;
          return (
            <li key={l.id}>
              <button
                className={`flex w-full items-center gap-3 py-1.5 text-left sm:py-2 transition-opacity ${hovered && !on ? "opacity-40" : ""}`}
                onMouseEnter={() => setHovered(l.id)} onMouseLeave={() => setHovered(null)} onFocus={() => setHovered(l.id)} onBlur={() => setHovered(null)}
                onClick={() => setHovered(on ? null : l.id)} aria-pressed={on}
              >
                <span className="w-6 text-[13px] tabular-nums text-ink-faint">{pad(cfg.layers.length - i)}</span>
                <span className="note">{name}</span>
                {l.placeholder && <span className="meta">placeholder</span>}
              </button>
            </li>
          );
        })}
      </ol>
      <div className="mt-2 min-h-[2.5em] text-[14px] leading-5 text-ink-soft sm:mt-3 sm:min-h-[3em]" aria-live="polite">
        {active ? active.blurb : "Hover or tap a layer. Drag to turn the stack, scroll to zoom"}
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
    <div className="pointer-events-auto absolute inset-x-4 bottom-[calc(30svh+28px)] sm:inset-x-auto sm:bottom-10 sm:right-8 sm:w-[320px]" style={{ pointerEvents: "auto" }}>
      <div className="card p-4 sm:p-5">
        <div className="hidden items-center justify-between text-[13px] text-ink-faint sm:flex">
          <span>Assembled</span><span>Deconstructed</span>
        </div>
        <input className="slider" type="range" min={0} max={1} step={0.01} value={explode} aria-label="Assembled to deconstructed" onChange={(e) => { window.dispatchEvent(new Event("sobo:killtween")); setExplode(Number(e.target.value)); }} />
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
          <button className="cta" onClick={reassemble}>Bring it all together</button>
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
      tween.current = gsap.to(proxy, { v: 1, duration: st.reducedMotion ? 0.7 : 1.8, ease: "power3.inOut", delay: st.reducedMotion ? 0 : 0.2, onUpdate: () => useExperience.getState().setExplode(proxy.v) });
    } else if (st.explode > 0) {
      tween.current = gsap.to(proxy, { v: 0, duration: st.reducedMotion ? 0.6 : 1.4, ease: "power3.inOut", onUpdate: () => useExperience.getState().setExplode(proxy.v) });
    }
    const kill = () => tween.current?.kill();
    const reassemble = () => {
      tween.current?.kill();
      const p = { v: useExperience.getState().explode };
      tween.current = gsap.to(p, { v: 0, duration: 1.6, ease: "back.out(1.4)", onUpdate: () => useExperience.getState().setExplode(p.v), onComplete: () => useExperience.getState().setExploded(false) });
    };
    const resetView = () => { import("../canvas/textures").then((m) => m.resetStageInput()); };
    window.addEventListener("sobo:killtween", kill);
    window.addEventListener("sobo:reassemble", reassemble);
    window.addEventListener("sobo:resetview", resetView);
    return () => { window.removeEventListener("sobo:killtween", kill); window.removeEventListener("sobo:reassemble", reassemble); window.removeEventListener("sobo:resetview", resetView); };
  }, [exploded]);
  return null;
}
