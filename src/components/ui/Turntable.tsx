"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Drag to turn: scrubs through photographed angles cut from the orbit film.
 * It is a sequence of real photographs, never called a 3D model. Unused until `frames` has the 72 angles.
 */
export default function Turntable({ frames, className = "" }: { frames: string[]; className?: string }) {
  const [i, setI] = useState(0);
  const [loaded, setLoaded] = useState(0);
  const drag = useRef<{ x: number; start: number; v: number; t: number } | null>(null);
  const raf = useRef(0);
  const n = frames.length;

  useEffect(() => {
    let alive = true;
    frames.forEach((src) => { const im = new window.Image(); im.onload = () => alive && setLoaded((c) => c + 1); im.src = src; });
    return () => { alive = false; cancelAnimationFrame(raf.current); };
  }, [frames]);

  if (!n) return null;
  const perFrame = 6; // px of drag per angle
  const wrap = (k: number) => ((Math.round(k) % n) + n) % n;
  const down = (e: React.PointerEvent) => { cancelAnimationFrame(raf.current); drag.current = { x: e.clientX, start: i, v: 0, t: performance.now() }; (e.target as Element).setPointerCapture?.(e.pointerId); };
  const move = (e: React.PointerEvent) => {
    const d = drag.current; if (!d) return;
    const now = performance.now(); const next = wrap(d.start - (e.clientX - d.x) / perFrame);
    d.v = (next - i) / Math.max(1, now - d.t); d.t = now; setI(next);
  };
  const up = () => {
    const d = drag.current; drag.current = null; if (!d) return;
    let v = d.v * 16; let k = i;
    const spin = () => { v *= 0.92; k += v; setI(wrap(k)); if (Math.abs(v) > 0.05) raf.current = requestAnimationFrame(spin); };
    raf.current = requestAnimationFrame(spin);
  };
  const key = (e: React.KeyboardEvent) => { if (e.key === "ArrowLeft") setI(wrap(i - 1)); if (e.key === "ArrowRight") setI(wrap(i + 1)); };

  return (
    <div className={`relative touch-pan-y select-none ${className}`} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={key} tabIndex={0} role="img" aria-label={`Pizza turntable, angle ${i + 1} of ${n}. Drag or use the arrow keys to turn.`} style={{ cursor: "grab" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={frames[i]} alt="" draggable={false} className="h-full w-full object-contain" />
      {loaded < n ? <span className="chip absolute bottom-3 left-3">Loading angles {loaded}/{n}</span> : null}
    </div>
  );
}
