"use client";
import { useState } from "react";
import { useExperience } from "@/lib/store";
import { SHARED, chapterFor } from "@/data/chapters";

/** Honesty tag: what is real, what is a placeholder, and which rotation tier is live. Phase 3 only. */
export default function DevTag() {
  const [open, setOpen] = useState(false);
  const chapter = useExperience((s) => s.chapter);
  const exploded = useExperience((s) => s.exploded);
  const webgl = useExperience((s) => s.webgl);
  const reduced = useExperience((s) => s.reducedMotion);
  const quality = useExperience((s) => s.quality);
  const cfg = chapterFor(chapter);
  const tier = !webgl || reduced ? "static poster" : exploded ? "360° layer stack (top-down sprites)" : cfg.hero45 ? "2.5D tilt (45° photograph)" : "flat prototype crop";
  return (
    <div className="fixed left-1/2 top-3 z-50 -translate-x-1/2 text-[10px] text-porcelain sm:left-2 sm:top-auto sm:bottom-2 sm:translate-x-0">
      <button onClick={() => setOpen((o) => !o)} className="rounded-sm bg-charcoal/75 px-2 py-1 font-mono tracking-wide backdrop-blur-sm">
        prototype · phase 3 · {quality} {open ? "▾" : "▸"}
      </button>
      {open && (
        <div className="mt-1 max-w-[320px] rounded-sm bg-charcoal/85 p-3 font-mono leading-relaxed backdrop-blur-sm">
          <div>rotation tier: <b>{tier}</b></div>
          <div className="mt-1">placeholders here: {[...cfg.placeholders, ...SHARED.placeholders].join("; ")}</div>
          <div className="mt-1 opacity-60">webgl {String(webgl)} · reduced-motion {String(reduced)} · T = chef&apos;s table · Esc = reassemble</div>
        </div>
      )}
    </div>
  );
}
