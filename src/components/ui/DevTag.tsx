"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useExperience } from "@/lib/store";
import { SHARED, chapterFor } from "@/data/chapters";

/** Honesty + diagnostics tag: what is real, what is a placeholder, which rotation tier is live, and whether the script is running. Phase 3 only. */
export default function DevTag() {
  const [open, setOpen] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [scrollY, setScrollY] = useState(0);
  const chapter = useExperience((s) => s.chapter);
  const room = useExperience((s) => s.room);
  const introDone = useExperience((s) => s.introDone);
  const exploded = useExperience((s) => s.exploded);
  const webgl = useExperience((s) => s.webgl);
  const reduced = useExperience((s) => s.reducedMotion);
  const quality = useExperience((s) => s.quality);
  useEffect(() => {
    const push = (m: string) => setErrors((e) => (e.length > 5 ? e : [...e, m]));
    const onErr = (e: ErrorEvent) => push(e.message || "script error");
    const onRej = (e: PromiseRejectionEvent) => push(`promise: ${String(e.reason?.message ?? e.reason).slice(0, 160)}`);
    const onStage = (e: Event) => push((e as CustomEvent<string>).detail);
    const onScroll = () => setScrollY(Math.round(window.scrollY));
    window.addEventListener("error", onErr);
    window.addEventListener("unhandledrejection", onRej);
    window.addEventListener("sobo:error", onStage);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("error", onErr);
      window.removeEventListener("unhandledrejection", onRej);
      window.removeEventListener("sobo:error", onStage);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  const cfg = chapterFor(chapter);
  const tier = !webgl || reduced ? "static poster" : exploded ? "360° layer stack (top-down sprites)" : cfg.hero45 ? "2.5D tilt (45° photograph)" : "flat prototype crop";
  const status = !mounted ? "script not running" : errors.length ? `${errors.length} error${errors.length > 1 ? "s" : ""}` : `${quality} · ok`;
  return (
    <div className="fixed left-1/2 top-3 z-50 -translate-x-1/2 text-[10px] text-porcelain sm:left-2 sm:top-auto sm:bottom-2 sm:translate-x-0">
      <button onClick={() => setOpen((o) => !o)} className={`rounded-sm px-2 py-1 font-mono tracking-wide backdrop-blur-sm ${errors.length ? "bg-terracotta/90" : "bg-charcoal/75"}`}>
        prototype · phase 3 · {status} {open ? "▾" : "▸"}
      </button>
      {open && (
        <div className="mt-1 max-w-[320px] rounded-sm bg-charcoal/85 p-3 font-mono leading-relaxed backdrop-blur-sm">
          <div>rotation tier: <b>{tier}</b></div>
          <div className="mt-1">placeholders here: {[...cfg.placeholders, ...SHARED.placeholders].join("; ")}</div>
          <div className="mt-1 opacity-60">webgl {String(webgl)} · reduced-motion {String(reduced)} · T = chef&apos;s table · Esc = reassemble</div>
          <div className="mt-1 opacity-60">room {room} · chapter {chapter + 1} · intro {introDone ? "done" : "running"} · scroll {scrollY}px · {typeof navigator !== "undefined" ? navigator.userAgent.slice(0, 90) : ""}</div>
          {errors.map((e, i) => <div key={i} className="mt-1 text-gold">{e}</div>)}
        </div>
      )}
    </div>
  );
}
