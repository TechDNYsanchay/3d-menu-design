"use client";
import { useExperience } from "@/lib/store";
import { chapterFor } from "@/data/chapters";

/** The room behind the table: near-black with the chapter's warm cast, an oven glow high in the frame and a heavy vignette. */
export default function Backdrop() {
  const room = useExperience((s) => s.room);
  const chapter = useExperience((s) => s.chapter);
  const atm = chapterFor(chapter).atmosphere;
  const theatre = room === "theatre";
  const bg = theatre ? atm.bg : "#0c0e0b";
  const key = theatre ? atm.key : "#ff8a3c";
  return (
    <div className="fixed inset-0 -z-10 transition-[background-color] duration-[1400ms]" style={{ backgroundColor: bg, transitionTimingFunction: "var(--ease-in-out-soft)" }} aria-hidden>
      <div className="absolute inset-0 transition-opacity duration-[1400ms]" style={{ background: `radial-gradient(55% 45% at 62% 8%, ${key}66 0%, ${key}1a 40%, transparent 72%)`, opacity: theatre ? 0.9 : 0.55 }} />
      <div className="absolute inset-0" style={{ background: `radial-gradient(50% 40% at 30% 85%, ${atm.accent}26 0%, transparent 70%)`, opacity: theatre ? 1 : 0, transition: "opacity 1400ms" }} />
      <div className="vignette" />
    </div>
  );
}
