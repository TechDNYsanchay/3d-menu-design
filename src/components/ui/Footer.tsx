"use client";
import { useRef } from "react";
import { BRAND, WORLDS, pizzaFor, END_PROPS } from "@/data/chapters";
import Props from "./Props";
import Steam from "./Steam";
import { useProgress } from "@/lib/useProgress";

/** The end of the road: the ingredients drifting around the last line, and the quiet footer. */
export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const field = useRef<HTMLDivElement>(null);
  useProgress(ref, (p) => { if (field.current) field.current.style.setProperty("--p", p.toFixed(3)); });
  const to = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); window.dispatchEvent(new CustomEvent("sobo:scrollto", { detail: id })); };
  return (
    <section ref={ref} id="end" data-scene data-room="after" data-fg="#fbf3ea" className="relative bg-night text-cream" aria-label="Footer">
      <div ref={field} className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 py-28 text-center" onPointerMove={(e) => { const el = field.current; if (!el) return; el.style.setProperty("--mx", (e.clientX / window.innerWidth - 0.5).toFixed(3)); el.style.setProperty("--my", (e.clientY / window.innerHeight - 0.5).toFixed(3)); }}>
        <div className="absolute inset-0" style={{ background: "radial-gradient(50% 40% at 50% 60%, rgba(230,58,43,0.3), rgba(19,15,13,0) 70%)" }} aria-hidden />
        <div className="dust" aria-hidden />
        <div className="vignette" aria-hidden />
        <Steam className="z-[1]" origin={[50, 70]} spread={50} intensity={1.1} embers />
        <Props items={END_PROPS.map((f) => ({ ...f, w: Math.round(f.w * 1.5) }))} className="z-0" />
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
