"use client";
import { useExperience } from "@/lib/store";
import { chapterFor } from "@/data/chapters";

/** The room behind the table: chapter colour, a soft key light and a vignette. Textures arrive with batch 2. */
export default function Backdrop() {
  const room = useExperience((s) => s.room);
  const chapter = useExperience((s) => s.chapter);
  const atm = chapterFor(chapter).atmosphere;
  const dark = room !== "theatre";
  const bg = dark ? "#24211d" : atm.bg;
  const key = dark ? "#5a3a22" : atm.key;
  return (
    <div className="fixed inset-0 -z-10 transition-[background-color] duration-[1200ms]" style={{ backgroundColor: bg, transitionTimingFunction: "var(--ease-in-out-soft)" }} aria-hidden>
      <div
        className="absolute inset-0 transition-opacity duration-[1200ms]"
        style={{ background: `radial-gradient(70% 60% at 28% 18%, ${key}cc 0%, ${key}33 35%, transparent 70%)`, opacity: dark ? 0.35 : 0.8 }}
      />
      <div className="absolute inset-0" style={{ background: `radial-gradient(60% 50% at 78% 30%, ${atm.accent}22 0%, transparent 70%)`, opacity: dark ? 0 : 1, transition: "opacity 1200ms" }} />
      <div className="vignette" />
    </div>
  );
}
