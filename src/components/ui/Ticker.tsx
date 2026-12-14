"use client";
import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { PIZZAS, SHARED } from "@/data/chapters";
import { useProgress } from "@/lib/useProgress";

const N = PIZZAS.length;

/** Eight characters, one dough: the themes tick through on the red band beside the set photograph. */
export default function Ticker() {
  const ref = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);
  const last = useRef(0);
  useProgress(ref, useCallback((p: number) => { const k = Math.min(N - 1, Math.floor(p * N + 0.0001)); if (k !== last.current) { last.current = k; setI(k); } }, []));
  return (
    <section ref={ref} id="characters" data-scene data-room="after" data-fg="#fff3ec" className="relative h-[220svh] bg-tomato text-cream" aria-label="Eight characters">
      <div className="sticky top-0 grid h-[100svh] grid-cols-1 items-center gap-8 overflow-hidden px-5 sm:px-10 landscape:grid-cols-[1fr_1fr]">
        <ul className="display pt-[84px] landscape:pt-0" style={{ fontSize: "clamp(30px, 4.6vw, 72px)" }}>
          {PIZZAS.map((p, k) => (
            <li key={p.slug} className="transition-[opacity,transform] duration-500" style={{ opacity: k === i ? 1 : 0.38, transform: `translateX(${k === i ? 12 : 0}px)` }}>{p.theme}</li>
          ))}
        </ul>
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm" style={{ boxShadow: "0 40px 80px rgba(0,0,0,0.35)" }}>
          <Image src={SHARED.setHero} alt="Margherita Classica on white marble" fill sizes="(orientation: landscape) 50vw, 90vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
