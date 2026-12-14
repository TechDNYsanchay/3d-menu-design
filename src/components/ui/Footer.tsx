"use client";
import { useRef } from "react";
import Image from "next/image";
import { BRAND, WORLDS, pizzaFor } from "@/data/chapters";
import { useProgress } from "@/lib/useProgress";

const SPOTS = [
  { x: -6, y: -8, w: 30, rot: -14 }, { x: 70, y: -10, w: 30, rot: 18 }, { x: -10, y: 56, w: 28, rot: 24 }, { x: 72, y: 54, w: 32, rot: -10 },
  { x: 24, y: -16, w: 20, rot: 8 }, { x: 44, y: 72, w: 22, rot: -22 }, { x: 86, y: 24, w: 18, rot: 30 }, { x: -4, y: 24, w: 16, rot: -30 },
];

/** The end of the road: every pizza drifting around the last line, and the quiet footer. */
export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const field = useRef<HTMLDivElement>(null);
  useProgress(ref, (p) => { if (field.current) field.current.style.setProperty("--p", p.toFixed(3)); });
  const to = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); window.dispatchEvent(new CustomEvent("sobo:scrollto", { detail: id })); };
  return (
    <section ref={ref} id="end" data-scene data-room="after" data-fg="#fbf3ea" className="relative bg-night text-cream" aria-label="Footer">
      <div ref={field} className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 py-28 text-center">
        <div className="absolute inset-0" style={{ background: "radial-gradient(50% 40% at 50% 60%, rgba(230,58,43,0.3), rgba(19,15,13,0) 70%)" }} aria-hidden />
        <div className="dust" aria-hidden />
        <div className="vignette" aria-hidden />
        {WORLDS.map((w, k) => {
          const s = SPOTS[k];
          return (
            <div key={w.slug} className="pointer-events-none absolute" style={{ left: `${s.x}%`, top: `${s.y}%`, width: `${s.w}vw`, transform: `translate3d(0, calc((var(--p, 0) - 0.5) * ${(k % 2 ? 1 : -1) * 90}px), 0) rotate(${s.rot}deg)`, filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.55))" }} aria-hidden>
              <Image src={w.pizza} alt="" width={w.pizzaSize[0]} height={w.pizzaSize[1]} sizes="30vw" className="h-auto w-full" />
            </div>
          );
        })}
        <h2 className="display relative z-10" style={{ fontSize: "var(--t-brand)", textShadow: "0 30px 60px rgba(0,0,0,0.6)" }}>{BRAND.closingLine}</h2>
        <p className="relative z-10 mt-5 max-w-[26rem] text-[14px] leading-6 opacity-85">{BRAND.strapline} {BRAND.concept}.</p>
        <div className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-3">
          <a className="pill solid" href="#menu" onClick={to("menu")}>Explore menu <span aria-hidden>→</span></a>
          <a className="pill" href="/menu">Simple menu</a>
        </div>
      </div>
      <footer className="relative z-10 flex flex-col items-start justify-between gap-4 border-t border-cream/15 px-5 py-6 text-[11px] uppercase tracking-[0.2em] opacity-70 sm:flex-row sm:items-center sm:px-10">
        <span>{BRAND.name} · {BRAND.location}</span>
        <span>{WORLDS.map((w) => pizzaFor(w.slug).name).length} pizzas · One house dough · Pure veg</span>
      </footer>
    </section>
  );
}
