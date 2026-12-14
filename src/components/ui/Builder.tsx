"use client";
import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { COLLECTION, WORLDS, pizzaFor } from "@/data/chapters";
import { useExperience, type Crust, type Size } from "@/lib/store";

const EASE = [0.22, 1, 0.36, 1] as const;
const Step = ({ n, title, children }: { n: string; title: string; children: React.ReactNode }) => (
  <div>
    <p className="eyebrow opacity-60"><span className="num mr-2 text-[13px] opacity-100">{n}</span>· {title}</p>
    <div className="mt-3 flex flex-wrap gap-2">{children}</div>
  </div>
);

/** Build your order, from the workbook only: crust, size, pizza, and the perfect half on a Large. */
export default function Builder() {
  const crust = useExperience((s) => s.crust), setCrust = useExperience((s) => s.setCrust);
  const size = useExperience((s) => s.size), setSize = useExperience((s) => s.setSize);
  const toggleFavourite = useExperience((s) => s.toggleFavourite);
  const favourites = useExperience((s) => s.favourites);
  const [pizza, setPizza] = useState(WORLDS[0].slug);
  const [half, setHalf] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const large = size === "large";
  const main = WORLDS.find((w) => w.slug === pizza)!;
  const other = half ? WORLDS.find((w) => w.slug === half) : null;
  const reset = () => { setCrust("classic"); setSize("large"); setPizza(WORLDS[0].slug); setHalf(null); setAdded(false); };
  const add = () => { if (!favourites.includes(pizza)) toggleFavourite(pizza); if (half && !favourites.includes(half)) toggleFavourite(half); setAdded(true); };
  const sz = COLLECTION.sizes.find((s) => s.id === size)!;
  const cr = COLLECTION.crusts.find((c) => c.id === crust)!;

  return (
    <section id="build" data-scene data-room="after" data-fg="#fbf3ea" className="relative bg-night text-cream" aria-label="Build your order">
      <div className="mx-auto grid min-h-[100svh] max-w-[1400px] grid-cols-1 items-center gap-10 px-5 py-28 sm:px-10 landscape:grid-cols-[1.15fr_1fr]">
        <div className="space-y-7">
          <div>
            <p className="eyebrow opacity-60">Build your order</p>
            <h2 className="display mt-3" style={{ fontSize: "var(--t-h2)" }}>{COLLECTION.crustPriceNote}</h2>
          </div>
          <Step n="01" title="Crust">
            {COLLECTION.crusts.map((c) => <button key={c.id} className="chip-btn" aria-pressed={crust === c.id} onClick={() => setCrust(c.id as Crust)} title={c.note}>{c.name}</button>)}
          </Step>
          <Step n="02" title="Size">
            {COLLECTION.sizes.map((s) => <button key={s.id} className="chip-btn" aria-pressed={size === s.id} onClick={() => { setSize(s.id as Size); if (s.id !== "large") setHalf(null); }}>{s.name} · {s.inches}&quot;</button>)}
          </Step>
          <Step n="03" title="Pizza">
            {WORLDS.map((w) => <button key={w.slug} className="chip-btn" aria-pressed={pizza === w.slug} onClick={() => { setPizza(w.slug); if (half === w.slug) setHalf(null); }}>{pizzaFor(w.slug).name}</button>)}
          </Step>
          <Step n="04" title={`${COLLECTION.halfAndHalf.name} · ${COLLECTION.halfAndHalf.note}, Large only`}>
            <button className="chip-btn" aria-pressed={half === null} onClick={() => setHalf(null)}>One pizza</button>
            {WORLDS.filter((w) => w.slug !== pizza).map((w) => <button key={w.slug} className="chip-btn" aria-pressed={half === w.slug} disabled={!large} onClick={() => setHalf(w.slug)}>½ {pizzaFor(w.slug).name}</button>)}
          </Step>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button className="pill solid" onClick={add}>{added ? "On your receipt" : "Add to receipt"} <span aria-hidden>→</span></button>
            <button className="pill" onClick={reset}>Start over</button>
          </div>
          <p className="text-[12px] leading-5 opacity-60">{cr.name} crust, {cr.note.toLowerCase()}. {sz.name}, {sz.inches}&quot;. Your receipt arrives in a later phase.</p>
        </div>
        <div className="relative mx-auto aspect-square w-[min(86vw,560px)]">
          <div className="absolute inset-0 rounded-full" style={{ background: "radial-gradient(50% 50% at 50% 55%, rgba(230,58,43,0.35), rgba(19,15,13,0) 72%)" }} aria-hidden />
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div key={`${pizza}-${half ?? "one"}`} className="absolute inset-0" initial={{ rotate: -24, scale: 0.8, opacity: 0 }} animate={{ rotate: 0, scale: 1, opacity: 1 }} exit={{ rotate: 20, scale: 0.8, opacity: 0 }} transition={{ duration: 0.7, ease: EASE }} style={{ filter: "drop-shadow(0 40px 60px rgba(0,0,0,0.6))" }}>
              <div className="absolute inset-0" style={other ? { clipPath: "inset(0 50% 0 0)" } : undefined}>
                <Image src={main.pizza} alt={pizzaFor(main.slug).name} fill sizes="560px" className="object-contain" />
              </div>
              {other ? (
                <div className="absolute inset-0" style={{ clipPath: "inset(0 0 0 50%)" }}>
                  <Image src={other.pizza} alt={pizzaFor(other.slug).name} fill sizes="560px" className="object-contain" />
                </div>
              ) : null}
              {other ? <div className="absolute inset-y-[6%] left-1/2 w-px bg-night/70" aria-hidden /> : null}
            </motion.div>
          </AnimatePresence>
          {(main.prototype || other?.prototype) ? <span className="chip absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap">Concept crop · hero photography pending</span> : null}
        </div>
      </div>
    </section>
  );
}
