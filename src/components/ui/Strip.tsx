"use client";
import { useRef } from "react";
import Image from "next/image";
import { WORLDS, pizzaFor, BRAND, onTop } from "@/data/chapters";
import { useProgress } from "@/lib/useProgress";

/** The menu strip: eight colour cards that scroll sideways as you scroll down, the pizza hanging over each card's corner. */
export default function Strip() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const ghost = useRef<HTMLDivElement>(null);
  useProgress(ref, (p) => {
    const t = track.current; if (!t) return;
    const max = t.scrollWidth - window.innerWidth;
    t.style.transform = `translate3d(${(-p * max).toFixed(1)}px, 0, 0)`;
    if (ghost.current) ghost.current.style.transform = `translate3d(${(-p * max * 0.35).toFixed(1)}px, 0, 0)`;
  });
  const go = (slug: string) => window.dispatchEvent(new CustomEvent("sobo:goto", { detail: WORLDS.findIndex((w) => w.slug === slug) }));
  return (
    <section ref={ref} id="strip" data-scene data-room="after" data-fg="#16120f" className="relative h-[420svh] bg-paper text-ink" aria-label="The menu">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div ref={ghost} className="display pointer-events-none absolute top-[14svh] left-[55vw] whitespace-nowrap text-ink/[0.06]" style={{ fontSize: "clamp(120px, 26vw, 420px)" }} aria-hidden>
          {WORLDS.map((w) => pizzaFor(w.slug).name).join("   ·   ")}
        </div>
        <div className="absolute inset-x-5 top-[92px] z-10 flex flex-col gap-4 sm:inset-x-10 sm:top-[104px] landscape:flex-row landscape:items-end landscape:justify-between">
          <div>
            <p className="eyebrow text-ink-faint">The menu</p>
            <h2 className="display mt-3 text-tomato" style={{ fontSize: "clamp(40px, 5.4vw, 84px)" }}>Eight pizzas.<br />Zero boring bites.</h2>
          </div>
          <p className="max-w-[22rem] text-[14px] leading-6 text-ink-soft landscape:pb-2 landscape:text-right">{BRAND.strapline} {BRAND.concept}, {BRAND.location}.</p>
        </div>
        <div ref={track} className="absolute bottom-[8svh] left-0 flex gap-5 pl-[min(44vw,560px)] pr-10 will-change-transform landscape:bottom-[7svh]">
          {WORLDS.map((w, i) => {
            const p = pizzaFor(w.slug);
            return (
              <article key={w.slug} className="relative h-[min(52svh,470px)] w-[min(78vw,400px)] shrink-0 rounded-sm p-6 sm:p-7" style={{ background: w.bg, color: w.fg }}>
                <div className="flex items-center justify-between border-b border-current/30 pb-3 text-[11px] font-semibold uppercase tracking-[0.22em]">
                  <span className="num">{String(i + 1).padStart(2, "0")}</span><span className="opacity-70">{p.theme}</span>
                </div>
                <h3 className="display mt-5 max-w-[60%]" style={{ fontSize: "clamp(28px, 3.2vw, 46px)", color: w.name === w.bg ? w.fg : w.name }}>{p.name}</h3>
                <p className="mt-3 max-w-[58%] text-[12px] leading-5 opacity-85">{p.description}</p>
                <p className="mt-4 max-w-[58%] text-[10px] font-semibold uppercase leading-4 tracking-[0.18em] opacity-70">{onTop(w.slug).join(" · ")}</p>
                <button className="pill absolute bottom-6 left-6 sm:left-7" onClick={() => go(w.slug)}>Explore <span aria-hidden>→</span></button>
                <div className="absolute -bottom-12 -right-12 w-[min(50vw,290px)]" style={{ filter: "drop-shadow(0 36px 40px rgba(0,0,0,0.5))" }}>
                  <Image src={w.pizza} alt="" width={w.pizzaSize[0]} height={w.pizzaSize[1]} sizes="260px" className="h-auto w-full" />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
