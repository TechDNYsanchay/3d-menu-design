"use client";
import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { WORLDS } from "@/data/chapters";
import { useExperience, type Room } from "@/lib/store";
import Intro from "./ui/Intro";
import Nav from "./ui/Nav";
import Hero from "./ui/Hero";
import Pizzas from "./ui/Pizzas";
import Strip from "./ui/Strip";
import Cravings from "./ui/Cravings";
import Builder from "./ui/Builder";
import Story from "./ui/Story";
import Ticker from "./ui/Ticker";
import Menu from "./ui/Menu";
import Footer from "./ui/Footer";
import DevTag from "./ui/DevTag";

/** The page, in the order of the reference: logo intro, hero, the eight rooms, the strip, the slice, the builder, the story, the characters, the end. */
export default function Experience() {
  const [ready, setReady] = useState(false);
  const [intro, setIntro] = useState<boolean | null>(null); // null until we know whether it already played this session
  const lenis = useRef<Lenis | null>(null);

  useEffect(() => {
    useExperience.getState().setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    // The intro plays on every full load, deep link or not; a hash (#menu, #story...) is followed once it has finished.
    const id = requestAnimationFrame(() => { setIntro(true); setReady(true); });
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const s = useExperience.getState();
    const l = new Lenis({ lerp: s.reducedMotion ? 1 : 0.075, wheelMultiplier: 0.85, touchMultiplier: 1.2 });
    lenis.current = l;
    let raf = 0;
    const scrollTo = (target: number | HTMLElement, duration = 1.2) => {
      if (l) l.scrollTo(target, { duration }); else if (typeof target === "number") window.scrollTo({ top: target, behavior: "smooth" }); else target.scrollIntoView({ behavior: "smooth" });
    };
    const onScroll = () => {
      const st = useExperience.getState();
      const mid = window.innerHeight * 0.5;
      const scenes = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]"));
      const hit = scenes.find((el) => { const r = el.getBoundingClientRect(); return r.top <= mid && r.bottom > mid; }) ?? scenes[0];
      if (!hit) return;
      st.setScene({ room: (hit.dataset.room ?? "after") as Room, chapter: Number(hit.dataset.chapter ?? st.chapter), fg: hit.dataset.fg ?? "#fbf3ea" });
    };
    // Inside the menu, once the scroll comes to rest it settles on the nearest room, so a short flick lands on the next pizza.
    let idle = 0, snapping = false;
    const snap = () => {
      const st = useExperience.getState(); if (st.room !== "chapters" || snapping) return;
      const el = document.getElementById("menu"); if (!el) return;
      const vh = window.innerHeight, top = el.getBoundingClientRect().top + window.scrollY, run = el.offsetHeight - vh;
      const k = Math.round(((window.scrollY - top) / run) * WORLDS.length - 0.5);
      const target = top + ((Math.max(0, Math.min(WORLDS.length - 1, k)) + 0.5) / WORLDS.length) * run;
      if (Math.abs(target - window.scrollY) < 2) return;
      snapping = true; scrollTo(target, 0.75); window.setTimeout(() => { snapping = false; }, 800);
    };
    const settle = () => { window.clearTimeout(idle); if (!s.reducedMotion) idle = window.setTimeout(snap, 160); };
    const loop = (time: number) => { l?.raf(time); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scroll", settle, { passive: true });
    onScroll();
    const goto = (e: Event) => {
      const i = (e as CustomEvent<number>).detail;
      const el = document.getElementById("menu"); if (!el) return;
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top + window.scrollY;
      scrollTo(top + ((Math.max(0, Math.min(WORLDS.length - 1, i)) + 0.5) / WORLDS.length) * (el.offsetHeight - vh), 1.3);
    };
    const px = (e: Event) => scrollTo((e as CustomEvent<number>).detail, 1.1);
    const to = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (id === "top") { scrollTo(0, 1.2); return; }
      if (id === "menu") { goto(new CustomEvent("sobo:goto", { detail: 0 })); return; }
      const el = document.getElementById(id); if (el) scrollTo(el, 1.4);
    };
    const key = (e: KeyboardEvent) => {
      const st = useExperience.getState();
      if (st.room !== "chapters" || e.target instanceof HTMLInputElement) return;
      if (e.key === "ArrowRight") goto(new CustomEvent("sobo:goto", { detail: st.chapter + 1 }));
      if (e.key === "ArrowLeft") goto(new CustomEvent("sobo:goto", { detail: st.chapter - 1 }));
    };
    window.addEventListener("sobo:goto", goto);
    window.addEventListener("sobo:scrollpx", px);
    window.addEventListener("sobo:scrollto", to);
    window.addEventListener("keydown", key);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", settle); window.clearTimeout(idle);
      window.removeEventListener("sobo:goto", goto);
      window.removeEventListener("sobo:scrollpx", px);
      window.removeEventListener("sobo:scrollto", to);
      window.removeEventListener("keydown", key);
      l?.destroy();
    };
  }, [ready]);

  // the intro owns the scroll while it plays
  useEffect(() => {
    const l = lenis.current;
    if (intro) { l?.stop(); document.documentElement.classList.add("lenis-stopped"); }
    else { l?.start(); document.documentElement.classList.remove("lenis-stopped"); }
  }, [intro, ready]);

  return (
    <>
      {intro === null ? <div className="fixed inset-0 z-[80] bg-paper" aria-hidden /> : intro ? <Intro onDone={() => { setIntro(false); const h = window.location.hash.slice(1); if (h) window.dispatchEvent(new CustomEvent("sobo:scrollto", { detail: h })); }} /> : null}
      <div className="grain" aria-hidden />
      <Nav />
      <main className="relative">
        <Hero started={intro === false} />
        <Pizzas />
        <Strip />
        <Cravings />
        <Builder />
        <Story />
        <Ticker />
        <Menu />
        <Footer />
      </main>
      <DevTag />
    </>
  );
}
