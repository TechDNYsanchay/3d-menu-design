"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useExperience } from "@/lib/store";
import { CHAPTERS, pizzaFor, type ChapterConfig } from "@/data/chapters";
import BuildSequence from "./BuildSequence";
import Floaters from "./Floaters";
import Turntable from "./Turntable";
import Opening from "./Opening";

type Stop = { at: number; frame: number };
type Phase = "opening" | "hero" | "build" | "done";
interface Frame { key: string; land: string; port: string; pizzaLeft?: boolean; priority?: boolean }

/** Piecewise timeline: which frame shows at scroll progress p, and how far into the crossfade to the next one. */
function frameAt(stops: Stop[], p: number): { a: number; b: number; t: number } {
  for (let i = 0; i < stops.length - 1; i++) {
    const s = stops[i], n = stops[i + 1];
    if (p >= s.at && p <= n.at) {
      const t = n.at === s.at ? 0 : (p - s.at) / (n.at - s.at);
      return s.frame === n.frame ? { a: s.frame, b: s.frame, t: 0 } : { a: s.frame, b: n.frame, t };
    }
  }
  const last = stops[stops.length - 1];
  return { a: last.frame, b: last.frame, t: 0 };
}

/**
 * One pizza, one set. A pinned stage inside a tall section; scrolling plays the chapter:
 * opening (chapter 1 only) → the finished pizza on its set → built stage by stage → finished again.
 * Continuous values are written straight to the DOM; React only re-renders on a phase or stage change.
 */
export default function Chapter({ cfg, index }: { cfg: ChapterConfig; index: number }) {
  const pizza = pizzaFor(cfg.slug);
  const set = cfg.set;
  const opening = index === 0;
  const favourites = useExperience((s) => s.favourites);
  const toggleFavourite = useExperience((s) => s.toggleFavourite);
  const saved = favourites.includes(cfg.slug);
  const sectionRef = useRef<HTMLElement>(null);
  const frameRefs = useRef<(HTMLDivElement | null)[]>([]);
  const barRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>(opening ? "opening" : "hero");
  const [stage, setStage] = useState(0);
  const next = CHAPTERS[index + 1];

  // frames and the timeline they play on
  const { frames, stops, marks, height } = useMemo(() => {
    if (!set) return { frames: [] as Frame[], stops: [{ at: 0, frame: 0 }, { at: 1, frame: 0 }], marks: { hero: 0, build: 2, done: 2 }, height: 220 };
    const frames: Frame[] = [];
    if (opening) frames.push({ key: "empty", land: set.empty, port: set.emptyPortrait, priority: true });
    const heroIdx = frames.length;
    frames.push({ key: "hero", land: set.hero, port: set.heroPortrait, priority: opening });
    const firstBuild = frames.length;
    set.build.forEach((b, i) => frames.push({ key: `build-${i}`, land: b.src, port: b.square, pizzaLeft: true }));
    const stops: Stop[] = [];
    let p = 0;
    if (opening) { stops.push({ at: 0, frame: 0 }, { at: 0.09, frame: 0 }); p = 0.09; stops.push({ at: 0.14, frame: heroIdx }); p = 0.14; }
    else stops.push({ at: 0, frame: heroIdx });
    const heroHold = p + 0.14;
    stops.push({ at: heroHold, frame: heroIdx });
    const buildStart = heroHold + 0.04;
    const buildEnd = 0.84;
    const n = set.build.length;
    const step = (buildEnd - buildStart) / n;
    for (let i = 0; i < n; i++) {
      stops.push({ at: buildStart + i * step, frame: firstBuild + i });
      stops.push({ at: buildStart + (i + 0.6) * step, frame: firstBuild + i });
    }
    stops.push({ at: buildEnd + 0.04, frame: heroIdx }, { at: 1, frame: heroIdx });
    const marks = { hero: opening ? 0.12 : 0, build: buildStart - 0.02, done: buildEnd + 0.01 };
    return { frames, stops, marks, height: opening ? 760 : 620 };
  }, [set, opening]);

  const heroAt = opening ? 0.2 : 0.06;

  useEffect(() => {
    const el = sectionRef.current; if (!el) return;
    const buildFirst = opening ? 2 : 1;
    const n = set?.build.length ?? 0;
    let lastPhase: Phase | null = null, lastStage = -1;
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
      el.style.setProperty("--p", p.toFixed(4));
      const { a, b, t } = frameAt(stops, p);
      frameRefs.current.forEach((f, i) => {
        if (!f) return;
        if (i === a) { f.style.opacity = "1"; f.style.zIndex = "1"; }
        else if (i === b) { f.style.opacity = t.toFixed(3); f.style.zIndex = "2"; }
        else { f.style.opacity = "0"; f.style.zIndex = "0"; }
      });
      const ph: Phase = !set ? "hero" : p < marks.hero ? "opening" : p < marks.build ? "hero" : p < marks.done ? "build" : "done";
      if (ph !== lastPhase) { lastPhase = ph; setPhase(ph); }
      if (n) {
        const cur = t > 0.5 ? b : a;
        const st = Math.max(0, Math.min(n - 1, cur - buildFirst));
        if (st !== lastStage) { lastStage = st; setStage(st); }
        if (barRef.current) barRef.current.style.width = `${Math.round(Math.min(1, Math.max(0, (cur - buildFirst + t) / n)) * 100)}%`;
      }
      if (heroTextRef.current) {
        const drift = !set ? 0 : ph === "hero" ? (p - marks.hero) * -120 : ph === "done" ? (1 - p) * 60 : 0;
        heroTextRef.current.style.transform = `translate3d(0, ${drift.toFixed(1)}px, 0)`;
      }
    };
    const onMove = (e: PointerEvent) => {
      el.style.setProperty("--mx", (e.clientX / window.innerWidth - 0.5).toFixed(3));
      el.style.setProperty("--my", (e.clientY / window.innerHeight - 0.5).toFixed(3));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    el.addEventListener("pointermove", onMove, { passive: true });
    onScroll();
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); el.removeEventListener("pointermove", onMove); };
  }, [stops, marks, set, opening]);

  const [first, ...rest] = pizza.name.split(" ");
  const fg = set ? "#16120f" : cfg.atmosphere.fg;
  const showHero = phase === "hero" || phase === "done";

  return (
    <section ref={sectionRef} id={index === 0 ? "the-eight" : undefined} data-scene data-room="chapters" data-chapter={index} data-fg={phase === "opening" ? "#16120f" : fg} data-hero-at={heroAt} className="relative" style={{ height: `${height}svh`, ["--accent" as string]: cfg.atmosphere.accent, color: fg }} aria-label={`${String(index + 1).padStart(2, "0")} ${pizza.name}`}>
      <div className="sticky top-0 h-[100svh] overflow-hidden" style={{ background: set ? "#e9e4dc" : cfg.atmosphere.bg }}>
        {/* photographs */}
        {frames.map((f, i) => (
          <div key={f.key} ref={(n) => { frameRefs.current[i] = n; }} className={`frame ${f.pizzaLeft ? "pizza-left" : ""}`} style={{ opacity: i === 0 ? 1 : 0, zIndex: i === 0 ? 1 : 0 }}>
            <div className="absolute inset-0 portrait:hidden"><Image src={f.land} alt={i === 0 && opening ? `The empty ${set?.name} set, marble dusted with flour` : `${pizza.name}: ${f.key.replace("-", " ")}`} fill sizes="100vw" priority={f.priority} quality={78} /></div>
            <div className="absolute inset-0 landscape:hidden"><Image src={f.port} alt="" fill sizes="100vw" priority={f.priority} quality={78} /></div>
          </div>
        ))}

        {/* chapters whose set is not photographed yet: the keyed concept crop on the set colour, labelled */}
        {!set && cfg.prototypeHero ? (
          <div className="absolute inset-0 z-10 flex items-end justify-center portrait:items-end landscape:justify-end landscape:pr-[6vw]">
            <div className="relative w-[min(78vw,68svh)] landscape:w-[min(46vw,82svh)]" style={{ transform: "translate3d(0, calc((0.5 - var(--p, 0)) * 60px), 0) rotate(calc(var(--p, 0) * 18deg))", filter: "drop-shadow(0 40px 50px rgba(0,0,0,0.35))" }}>
              <Image src={cfg.prototypeHero} alt={`${pizza.name}, concept photograph`} width={886} height={886} sizes="(orientation: portrait) 78vw, 46vw" className="h-auto w-full" />
            </div>
            <span className="chip absolute bottom-5 right-5 sm:bottom-8 sm:right-10">Set photography pending · concept crop</span>
          </div>
        ) : null}

        {set ? <Floaters items={set.floaters} /> : null}

        {/* opening copy, chapter 1 only */}
        {opening ? <Opening visible={phase === "opening"} /> : null}

        {/* the name over the empty side of the set */}
        <div ref={heroTextRef} className={`pointer-events-none absolute inset-0 z-30 flex flex-col justify-start px-5 pt-[88px] transition-opacity duration-500 sm:px-10 landscape:justify-center landscape:pt-0 ${showHero ? "opacity-100" : "opacity-0"}`}>
          <div className="max-w-[min(94vw,760px)]">
            <p className="eyebrow flex flex-wrap items-center gap-x-3" style={{ color: set ? "var(--accent)" : fg }}>
              <span className="num text-[15px]">{String(index + 1).padStart(2, "0")}</span>
              <span>{pizza.theme}</span>
              <span aria-hidden>·</span>
              <span>Pure veg</span>
              <span aria-hidden>·</span>
              <span>Spice {pizza.spice.toLowerCase()}</span>
            </p>
            <h2 className="display mt-3" style={{ fontSize: "var(--t-name)" }}>
              {first}<br />{rest.join(" ")}
            </h2>
            <p className="mt-5 max-w-[30rem] text-[17px] leading-7 sm:text-[18px]" style={{ opacity: 0.88 }}>{pizza.description}</p>
            <div className={`pointer-events-auto mt-6 flex flex-wrap items-center gap-4 ${showHero ? "" : "pointer-events-none"}`}>
              <button className={`cta ${saved ? "on" : ""}`} onClick={() => toggleFavourite(cfg.slug)} aria-pressed={saved} style={!set && cfg.atmosphere.fg !== "#16120f" ? { background: cfg.atmosphere.fg, color: cfg.atmosphere.bg } : undefined}>
                {saved ? "On your receipt" : "Add to receipt"}
              </button>
              {set && phase === "hero" ? <span className="eyebrow inline-flex items-center gap-2 opacity-80"><span aria-hidden>↓</span> Scroll to build it, layer by layer</span> : null}
              {set && phase === "done" && next ? <a className="textbtn" href={`#chapter-${next.slug}`} onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent("sobo:goto", { detail: index + 1 })); }}>Next, {pizzaFor(next.slug).name} ↓</a> : null}
            </div>
          </div>
        </div>

        {set ? <BuildSequence stages={set.build} stage={stage} visible={phase === "build"} barRef={barRef} /> : null}

        {/* the turntable: 72 photographed angles, once the orbit film is cut */}
        {set && set.turn.length ? (
          <div className={`absolute inset-y-[10svh] right-[4vw] z-20 w-[min(52vw,80svh)] transition-opacity duration-500 ${phase === "done" ? "opacity-100" : "pointer-events-none opacity-0"}`}>
            <Turntable frames={set.turn} className="h-full w-full" />
          </div>
        ) : null}
        {set && phase === "done" ? (
          <div className="absolute bottom-5 right-5 z-30 flex items-center gap-3 sm:bottom-8 sm:right-10">
            <span className="chip">{set.turn.length ? "Drag to turn · 72 photographed angles" : "Turntable arrives with the orbit film"}</span>
          </div>
        ) : null}
        {opening ? <span id="pizzeria" className="absolute top-0" /> : null}
      </div>
    </section>
  );
}
