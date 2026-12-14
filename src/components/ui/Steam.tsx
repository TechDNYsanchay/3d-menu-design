"use client";
import { useEffect, useRef } from "react";

/**
 * Steam off the pizza, drawn live: soft puffs rise from an origin, wander, swell and fade. With `embers`, a few sparks
 * rise with them. Pauses off-screen and draws nothing under reduced motion. Cheap: one pre-rendered puff sprite,
 * twenty-odd draws a frame, drawn at 0.6 of the CSS size and scaled up.
 */
export default function Steam({ origin = [50, 55], originPortrait, spread = 28, intensity = 1, embers = false, light = true, className = "" }: {
  origin?: [number, number]; originPortrait?: [number, number]; spread?: number; intensity?: number; embers?: boolean; light?: boolean; className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d"); if (!ctx) return;
    const dpr = 0.6; // the puffs are soft, so a low-resolution canvas scaled up by CSS looks the same and costs a quarter
    let W = 0, H = 0, running = false, raf = 0, last = 0;
    // one soft puff, drawn once
    const S = 192; const sprite = document.createElement("canvas"); sprite.width = sprite.height = S;
    const sc = sprite.getContext("2d")!; const g = sc.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
    const col = light ? "255,255,255" : "20,14,10";
    g.addColorStop(0, `rgba(${col},0.55)`); g.addColorStop(0.35, `rgba(${col},0.22)`); g.addColorStop(1, `rgba(${col},0)`); sc.fillStyle = g; sc.fillRect(0, 0, S, S);
    type P = { x: number; y: number; r: number; vy: number; vx: number; t: number; life: number; ph: number; a: number };
    const puffs: P[] = []; const sparks: P[] = [];
    const N = Math.round(20 * intensity), NE = embers ? 30 : 0;
    const portrait = () => H > W;
    const ox = () => ((portrait() && originPortrait ? originPortrait[0] : origin[0]) / 100) * W;
    const oy = () => ((portrait() && originPortrait ? originPortrait[1] : origin[1]) / 100) * H;
    const birth = (p: P, first = false) => {
      const sx = (spread / 100) * W;
      p.x = ox() + (Math.random() - 0.5) * sx; p.y = oy() + (Math.random() - 0.3) * sx * 0.25;
      p.r = (0.09 + Math.random() * 0.12) * Math.min(W, H); p.vy = (18 + Math.random() * 22) * (H / 900); p.vx = (Math.random() - 0.5) * 10;
      p.life = 4.5 + Math.random() * 4; p.t = first ? Math.random() * p.life : 0; p.ph = Math.random() * Math.PI * 2; p.a = (light ? 0.5 : 0.35) * (0.6 + Math.random() * 0.6);
    };
    const spark = (p: P, first = false) => {
      const sx = (spread / 100) * W * 1.1;
      p.x = ox() + (Math.random() - 0.5) * sx; p.y = oy() + (Math.random() - 0.2) * sx * 0.3;
      p.r = 0.8 + Math.random() * 1.6; p.vy = (40 + Math.random() * 70) * (H / 900); p.vx = (Math.random() - 0.5) * 24;
      p.life = 2.5 + Math.random() * 3; p.t = first ? Math.random() * p.life : 0; p.ph = Math.random() * Math.PI * 2; p.a = 0.5 + Math.random() * 0.5;
    };
    const resize = () => {
      const r = canvas.getBoundingClientRect(); W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height));
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      puffs.length = 0; sparks.length = 0;
      for (let i = 0; i < N; i++) { const p = {} as P; birth(p, true); puffs.push(p); }
      for (let i = 0; i < NE; i++) { const p = {} as P; spark(p, true); sparks.push(p); }
    };
    const frame = (now: number) => {
      if (!running) return;
      const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = light ? "lighter" : "source-over";
      for (const p of puffs) {
        p.t += dt; if (p.t > p.life) birth(p);
        const k = p.t / p.life; const fade = Math.sin(Math.PI * Math.min(1, k)) ** 1.2; // in, then out
        const grow = 1 + k * 1.6; const x = p.x + p.vx * p.t + Math.sin(p.ph + p.t * 0.9) * 14 * k; const y = p.y - p.vy * p.t;
        const d = p.r * 2 * grow;
        ctx.globalAlpha = p.a * fade * 0.55; ctx.drawImage(sprite, x - d / 2, y - d / 2, d, d);
      }
      if (NE) {
        ctx.globalCompositeOperation = "lighter";
        for (const p of sparks) {
          p.t += dt; if (p.t > p.life) spark(p);
          const k = p.t / p.life; const tw = 0.55 + 0.45 * Math.sin(p.ph + p.t * 9); const fade = Math.sin(Math.PI * Math.min(1, k));
          const x = p.x + p.vx * p.t + Math.sin(p.ph + p.t * 2.2) * 9; const y = p.y - p.vy * p.t;
          ctx.globalAlpha = p.a * fade * tw; ctx.fillStyle = k < 0.5 ? "#ffb24a" : "#ff6a2b";
          ctx.beginPath(); ctx.arc(x, y, p.r, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };
    const start = () => { if (running) return; running = true; last = 0; raf = requestAnimationFrame(frame); };
    const stop = () => { running = false; cancelAnimationFrame(raf); };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { threshold: 0.05 }); io.observe(canvas);
    const vis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", vis);
    return () => { stop(); ro.disconnect(); io.disconnect(); document.removeEventListener("visibilitychange", vis); };
  }, [origin, originPortrait, spread, intensity, embers, light]);
  return <canvas ref={ref} className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden />;
}
