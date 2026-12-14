"use client";
import Image from "next/image";
import type { Floater } from "@/data/chapters";

/** Ingredient cut-outs drifting around the pizza, with pointer parallax from --mx/--my on the room. */
export default function Props({ items, className = "" }: { items: Floater[]; className?: string }) {
  if (!items.length) return null;
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {items.map((f, i) => (
        <div key={i} className="floater-par" style={{ left: `${f.x}%`, top: `${f.y}%`, ["--depth" as string]: f.depth }}>
          <div className="floater" style={{ width: `clamp(${Math.round(f.w * 0.5)}px, ${(f.w / 14.4).toFixed(2)}vw, ${f.w}px)`, ["--rot" as string]: `${f.rot}deg`, ["--dur" as string]: `${f.dur}s`, ["--dx" as string]: i % 2 ? -1 : 1, animationDelay: `${-i * 1.7}s` }}>
            <Image src={f.src} alt="" width={f.w * 2} height={f.w * 2} sizes="160px" className="h-auto w-full" />
          </div>
        </div>
      ))}
    </div>
  );
}
