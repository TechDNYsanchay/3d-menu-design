"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Lenis from "lenis";
import { CHAPTERS } from "@/data/chapters";
import { useExperience } from "@/lib/store";
import { detectCapabilities } from "@/lib/quality";
import Nav from "./ui/Nav";
import Opening from "./ui/Opening";
import Theatre from "./ui/Theatre";
import Finale from "./ui/Finale";
import Crust from "./ui/Crust";
import Half from "./ui/Half";
import Backdrop from "./ui/Backdrop";
import DevTag from "./ui/DevTag";
import StaticStage from "./ui/StaticStage";
import ErrorBoundary from "./ErrorBoundary";

const Stage = dynamic(() => import("./canvas/Stage"), { ssr: false });

export default function Experience() {
  const [ready, setReady] = useState(false);
  const webgl = useExperience((s) => s.webgl);
  const reducedMotion = useExperience((s) => s.reducedMotion);
  const exploded = useExperience((s) => s.exploded);
  const lenis = useRef<Lenis | null>(null);
  const theatreRef = useRef<HTMLElement>(null);
  const openingRef = useRef<HTMLElement>(null);
  const finaleRef = useRef<HTMLElement>(null);
  const crustRef = useRef<HTMLElement>(null);

  useEffect(() => {
    useExperience.getState().setCapabilities(detectCapabilities());
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // smooth scroll + section progress
  useEffect(() => {
    if (!ready) return;
    const s = useExperience.getState();
    const l = new Lenis({ lerp: s.reducedMotion ? 1 : 0.09, wheelMultiplier: 0.9, touchMultiplier: 1.2 });
    lenis.current = l;
    let raf = 0;
    let lastY = window.scrollY, lastT = performance.now();
    const onScroll = () => {
      const st = useExperience.getState();
      const vh = window.innerHeight;
      const y = window.scrollY, t = performance.now();
      const v = ((y - lastY) / Math.max(1, t - lastT)) * 16;
      lastY = y; lastT = t;
      st.setScrollVelocity(Math.max(-60, Math.min(60, v)));
      const th = theatreRef.current, op = openingRef.current, fi = finaleRef.current, cr = crustRef.current;
      if (!th || !op || !fi) return;
      const tr = th.getBoundingClientRect();
      const fr = fi.getBoundingClientRect();
      const crTop = cr ? cr.getBoundingClientRect().top : fr.top;
      if (fr.top < vh * 0.45 || crTop < vh * 0.5) st.setRoom("finale");
      else if (tr.top <= vh * 0.5) st.setRoom("theatre");
      else st.setRoom("opening");
      if (tr.top <= vh * 0.5 && !st.introDone) st.finishIntro();
      const progress = Math.min(0.999, Math.max(0, -tr.top / (tr.height - vh)));
      if (!st.exploded && tr.top <= 0) st.setChapter(Math.floor(progress * CHAPTERS.length));
    };
    const loop = (time: number) => { l?.raf(time); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    const goto = (e: Event) => {
      const i = (e as CustomEvent<number>).detail;
      const th = theatreRef.current; if (!th) return;
      const vh = window.innerHeight;
      const top = th.getBoundingClientRect().top + window.scrollY;
      const target = top + ((i + 0.5) / CHAPTERS.length) * (th.offsetHeight - vh);
      if (l) l.scrollTo(target, { duration: 1.1 }); else window.scrollTo({ top: target, behavior: "smooth" });
    };
    const key = (e: KeyboardEvent) => {
      const st = useExperience.getState();
      if (e.key === "Escape" && st.exploded) st.setExploded(false);
      if (st.room !== "theatre" || st.exploded) return;
      if (e.key === "ArrowRight") window.dispatchEvent(new CustomEvent("sobo:goto", { detail: Math.min(CHAPTERS.length - 1, st.chapter + 1) }));
      if (e.key === "ArrowLeft") window.dispatchEvent(new CustomEvent("sobo:goto", { detail: Math.max(0, st.chapter - 1) }));
      if (e.key.toLowerCase() === "t" && !(e.target instanceof HTMLInputElement)) st.toggleChefTable();
    };
    window.addEventListener("sobo:goto", goto);
    window.addEventListener("keydown", key);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("sobo:goto", goto);
      window.removeEventListener("keydown", key);
      l?.destroy();
    };
  }, [ready]);

  // the exploded view owns the scroll
  useEffect(() => {
    const l = lenis.current;
    if (exploded) { l?.stop(); document.documentElement.classList.add("lenis-stopped"); }
    else { l?.start(); document.documentElement.classList.remove("lenis-stopped"); }
  }, [exploded]);

  const immersive = ready && webgl;
  void reducedMotion;

  return (
    <>
      <Backdrop />
      {immersive ? <ErrorBoundary fallback={<StaticStage />}><Stage /></ErrorBoundary> : ready ? <StaticStage /> : null}
      <Nav lenis={lenis} />
      <main className="relative z-10">
        <section ref={openingRef} id="pizzeria" className="relative h-[100svh]">
          <Opening lenis={lenis} />
        </section>
        <section ref={theatreRef} id="theatre" className="relative" style={{ height: `${CHAPTERS.length * 100}svh` }}>
          <Theatre />
        </section>
        <section ref={crustRef} id="crust" className="scalloped relative -mt-px bg-butter">
          <Crust />
        </section>
        <section id="half" className="scalloped relative -mt-px bg-basil">
          <Half />
        </section>
        <section ref={finaleRef} id="finale" className="scalloped relative -mt-px h-[100svh] bg-tomato">
          <Finale />
        </section>
      </main>
      <DevTag />
    </>
  );
}
