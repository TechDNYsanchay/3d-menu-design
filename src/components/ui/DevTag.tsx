"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useExperience } from "@/lib/store";
import { SHARED, worldFor } from "@/data/chapters";

/** Honesty tag: what on this screen is final photography, what is a labelled stand-in, and whether the script is running. Development only. */
export default function DevTag() {
  const [open, setOpen] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const chapter = useExperience((s) => s.chapter);
  const room = useExperience((s) => s.room);
  useEffect(() => {
    const push = (m: string) => setErrors((e) => (e.length > 5 ? e : [...e, m]));
    const onErr = (e: ErrorEvent) => push(e.message || "script error");
    const onRej = (e: PromiseRejectionEvent) => push(`promise: ${String(e.reason?.message ?? e.reason).slice(0, 160)}`);
    window.addEventListener("error", onErr);
    window.addEventListener("unhandledrejection", onRej);
    return () => { window.removeEventListener("error", onErr); window.removeEventListener("unhandledrejection", onRej); };
  }, []);
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  const w = worldFor(chapter);
  const status = !mounted ? "script not running" : errors.length ? `${errors.length} error${errors.length > 1 ? "s" : ""}` : "ok";
  return (
    <div className="fixed bottom-2 left-2 z-50 text-[10px]">
      <button onClick={() => setOpen((o) => !o)} className={`rounded-md px-2 py-1 font-mono ${errors.length ? "bg-tomato text-cream" : "bg-ink/80 text-cream"}`}>
        prototype · replica · {status} {open ? "▾" : "▸"}
      </button>
      {open && (
        <div className="mt-1 max-w-[360px] rounded-md bg-ink/90 p-3 font-mono leading-relaxed text-cream">
          <div>room {room} · pizza {chapter + 1} {w.slug} · {w.prototype ? "concept crop" : "final hero photograph"} · set &quot;{w.setName}&quot; {w.slug === "margherita-classica" ? "photographed" : "pending"}</div>
          <div className="mt-1">stand-ins: {SHARED.placeholders.join("; ")}</div>
          <div className="mt-1 opacity-60">← → change pizza · click the intro to skip it</div>
          {errors.map((e, i) => <div key={i} className="mt-1 text-butter">{e}</div>)}
        </div>
      )}
    </div>
  );
}
