"use client";
import Image from "next/image";
import type { Floater } from "@/data/chapters";

/** Set props as cut-outs floating over the photograph. Scroll parallax comes from --p, pointer parallax from --mx/--my on the chapter. */
export default function Floaters({ items }: { items: Floater[] }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden" aria-hidden>
      {items.map((f, i) => (
        <div key={i} className="floater" style={{ left: `${f.x}%`, top: `${f.y}%`, width: `clamp(${Math.round(f.w * 0.55)}px, ${(f.w / 14.4).toFixed(2)}vw, ${f.w}px)`, ["--depth" as string]: f.depth, ["--rot" as string]: `${f.rot}deg` }}>
          <Image src={f.src} alt="" width={f.w * 2} height={f.w * 2} sizes="200px" className="h-auto w-full" />
        </div>
      ))}
    </div>
  );
}
