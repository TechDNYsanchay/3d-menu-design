"use client";
import { useEffect, type RefObject } from "react";

/** Calls `cb(p)` on every scroll frame with the section's scroll progress 0..1 (0 when its top reaches the viewport top, 1 when its bottom reaches the viewport bottom). */
export function useProgress(ref: RefObject<HTMLElement | null>, cb: (p: number, el: HTMLElement) => void) {
  useEffect(() => {
    const el = ref.current; if (!el) return;
    let raf = 0;
    const run = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
      cb(p, el);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); };
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    run();
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, [ref, cb]);
}

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const span = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
