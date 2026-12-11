"use client";
import { BRAND } from "@/data/chapters";

/** The first screen: the empty Margherita set, the name of the house. Scrolling puts the pizza on the marble. */
export default function Opening({ visible }: { visible: boolean }) {
  const go = (i: number) => window.dispatchEvent(new CustomEvent("sobo:goto", { detail: i }));
  const toCrust = () => window.dispatchEvent(new CustomEvent("sobo:scrollto", { detail: "crust" }));
  return (
    <div className={`absolute inset-0 z-30 flex flex-col justify-start px-5 pt-[96px] text-ink transition-opacity duration-500 sm:px-10 landscape:justify-center landscape:pt-0 ${visible ? "opacity-100" : "pointer-events-none opacity-0"}`} style={{ transform: "translate3d(0, calc(var(--p, 0) * -600px), 0)" }}>
      <div className="max-w-[min(94vw,900px)]">
        <p className="eyebrow text-tomato">{BRAND.concept} · {BRAND.location}</p>
        <h1 className="display mt-3" style={{ fontSize: "var(--t-brand)" }}>{BRAND.name}</h1>
        <p className="display-soft mt-4 text-tomato" style={{ fontSize: "var(--t-h2)" }}>{BRAND.tagline}</p>
        <p className="mt-5 max-w-[32rem] text-[17px] leading-7 text-ink-soft sm:text-[18px]">{BRAND.strapline}</p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button className="cta" onClick={() => go(0)}>See the eight pizzas <span aria-hidden>→</span></button>
          <button className="btn-outline" onClick={toCrust}>Pick your crust</button>
        </div>
      </div>
      <div className="absolute bottom-7 right-5 flex items-center gap-3 text-[13px] sm:bottom-9 sm:right-10">
        Scroll <span className="inline-grid h-9 w-9 place-items-center rounded-full border-[1.5px] border-current" aria-hidden>↓</span>
      </div>
    </div>
  );
}
