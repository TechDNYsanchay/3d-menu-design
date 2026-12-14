"use client";
import { useRef } from "react";
import Image from "next/image";
import { SHARED } from "@/data/chapters";
import { useProgress, span } from "@/lib/useProgress";
import Steam from "./Steam";

// the wedge, in % of the pizza box, around the centre at (50, 50)
const A = [198.5, 29.1], B = [171.4, 138.2];
const WEDGE = `polygon(50% 50%, ${A[0]}% ${A[1]}%, ${B[0]}% ${B[1]}%)`;
const REST = `polygon(50% 50%, ${B[0]}% ${B[1]}%, 300% 300%, -200% 300%, -200% -200%, 300% -200%, ${A[0]}% ${A[1]}%)`;

/** The experience: scroll pulls the first slice out of the top-down photograph. The cheese strings are drawn, and labelled so, until the slice-lift film is shot. */
export default function Cravings() {
  const ref = useRef<HTMLElement>(null);
  const slice = useRef<HTMLDivElement>(null);
  const strings = useRef<SVGSVGElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const whole = useRef<HTMLDivElement>(null);
  useProgress(ref, (p) => {
    const t = span(p, 0.15, 0.85);
    const snap = span(p, 0.82, 0.9);
    if (slice.current) slice.current.style.transform = `translate3d(${(t * 150).toFixed(1)}px, ${(-t * 120).toFixed(1)}px, 0) rotate(${(t * 9).toFixed(2)}deg)`;
    if (whole.current) whole.current.style.transform = `rotate(${(p * -6).toFixed(2)}deg)`;
    if (strings.current) { strings.current.style.opacity = String(t > 0.03 ? 1 - snap : 0); strings.current.style.setProperty("--t", t.toFixed(3)); }
    if (bar.current) bar.current.style.width = `${Math.round(t * 100)}%`;
  });
  return (
    <section ref={ref} id="experience" data-scene data-room="after" data-fg="#fbf3ea" className="relative h-[190svh] bg-night text-cream" aria-label="The experience">
      <div className="sticky top-0 grid h-[100svh] grid-cols-1 items-center overflow-hidden px-5 sm:px-10 landscape:grid-cols-[1fr_1.1fr]">
        <div className="absolute inset-0" style={{ background: "radial-gradient(45% 45% at 68% 55%, rgba(230,58,43,0.28), rgba(19,15,13,0) 70%)" }} aria-hidden />
        <div className="dust" aria-hidden />
        <Steam className="z-[5]" origin={[68, 50]} originPortrait={[50, 68]} spread={30} intensity={0.8} />
        <div className="relative z-10 pt-[84px] landscape:pt-0">
          <p className="eyebrow opacity-70">The experience</p>
          <h2 className="display mt-3 text-lime" style={{ fontSize: "var(--t-h1)" }}>This is what<br />cravings<br />look like.</h2>
          <p className="mt-5 max-w-[24rem] text-[14px] leading-6 opacity-85">Keep scrolling and pull the first slice. Fior di latte stretches, thins and finally lets go.</p>
          <div className="mt-8 flex items-center gap-4">
            <span className="eyebrow opacity-70">Stretch</span>
            <div className="h-px w-[min(40vw,220px)] bg-cream/20"><div ref={bar} className="h-px bg-lime" style={{ width: "0%" }} /></div>
          </div>
        </div>
        <div className="relative z-10 mx-auto aspect-square w-[min(88vw,70svh)] landscape:w-[min(44vw,78svh)]">
          <div className="absolute inset-[7%] rounded-full" style={{ background: "#0d0908", boxShadow: "0 50px 80px rgba(0,0,0,0.6)" }} aria-hidden />
          <div ref={whole} className="absolute inset-0" style={{ clipPath: REST }}>
            <Image src={SHARED.topDown} alt="Margherita Classica from above" fill sizes="(orientation: landscape) 44vw, 88vw" className="object-contain" />
          </div>
          <svg ref={strings} className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 100 100" style={{ opacity: 0, ["--t" as string]: 0 }} aria-hidden>
            {[[62, 44, 0.9], [66, 52, 0.7], [70, 48, 0.5]].map(([x, y, w], k) => (
              <path key={k} d={`M ${x} ${y} C ${x + 10} ${y - 6}, ${x + 20} ${y - 14}, ${x + 28} ${y - 20}`} fill="none" stroke="#f3e2bf" strokeWidth={w} strokeLinecap="round" style={{ transform: `translate(calc(var(--t) * ${(k - 1) * 2}px), 0) scaleX(calc(0.2 + var(--t) * 1.0))`, transformOrigin: `${x}px ${y}px`, opacity: 0.9 }} />
            ))}
          </svg>
          <div ref={slice} className="absolute inset-0 will-change-transform" style={{ clipPath: WEDGE, filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.6))" }}>
            <Image src={SHARED.topDown} alt="" fill sizes="(orientation: landscape) 44vw, 88vw" className="object-contain" />
          </div>
          <span className="chip absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap">Drawn strings · slice-lift film pending</span>
        </div>
      </div>
    </section>
  );
}
