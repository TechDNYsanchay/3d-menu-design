"use client";
import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { CHAPTERS } from "@/data/chapters";
import { useExperience, type Room } from "@/lib/store";
import Nav from "./ui/Nav";
import Chapter from "./ui/Chapter";
import Finale from "./ui/Finale";
import Crust from "./ui/Crust";
import Half from "./ui/Half";
import DevTag from "./ui/DevTag";

/** The page: eight chapters, each a pinned photographic stage, then crust, the perfect half and the last bite. */
export default function Experience() {
  const [ready, setReady] = useState(false);
  const lenis = useRef<Lenis | null>(null);

  useEffect(() => {
    useExperience.getState().setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const s = useExperience.getState();
    const l = new Lenis({ lerp: s.reducedMotion ? 1 : 0.09, wheelMultiplier: 0.9, touchMultiplier: 1.2 });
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
      const chapter = Number(hit.dataset.chapter ?? st.chapter);
      let room = (hit.dataset.room ?? "chapters") as Room;
      if (room === "chapters" && chapter === 0 && window.scrollY < window.innerHeight * 0.6) room = "opening";
      st.setScene({ room, chapter, fg: hit.dataset.fg ?? "#16120f" });
    };
    const loop = (time: number) => { l?.raf(time); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    const goto = (e: Event) => {
      const i = (e as CustomEvent<number>).detail;
      const el = document.querySelector<HTMLElement>(`[data-scene][data-chapter="${i}"]`); if (!el) return;
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top + window.scrollY;
      scrollTo(top + Number(el.dataset.heroAt ?? 0) * (el.offsetHeight - vh), 1.3);
    };
    const to = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (id === "pizzeria") { scrollTo(0, 1.2); return; }
      const el = document.getElementById(id); if (el) scrollTo(el, 1.4);
    };
    const key = (e: KeyboardEvent) => {
      const st = useExperience.getState();
      if (st.room !== "chapters" || e.target instanceof HTMLInputElement) return;
      if (e.key === "ArrowRight") window.dispatchEvent(new CustomEvent("sobo:goto", { detail: Math.min(CHAPTERS.length - 1, st.chapter + 1) }));
      if (e.key === "ArrowLeft") window.dispatchEvent(new CustomEvent("sobo:goto", { detail: Math.max(0, st.chapter - 1) }));
    };
    window.addEventListener("sobo:goto", goto);
    window.addEventListener("sobo:scrollto", to);
    window.addEventListener("keydown", key);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("sobo:goto", goto);
      window.removeEventListener("sobo:scrollto", to);
      window.removeEventListener("keydown", key);
      l?.destroy();
    };
  }, [ready]);

  return (
    <>
      <Nav />
      <main className="relative">
        {CHAPTERS.map((c, i) => <Chapter key={c.slug} cfg={c} index={i} />)}
        <section id="crust" data-scene data-room="after" data-fg="#16120f" className="relative bg-paper">
          <Crust />
        </section>
        <section id="half" data-scene data-room="after" data-fg="#fbf3ea" className="relative bg-basil">
          <Half />
        </section>
        <section id="finale" data-scene data-room="after" data-fg="#fbf3ea" className="relative h-[100svh]">
          <Finale />
        </section>
      </main>
      <DevTag />
    </>
  );
}
