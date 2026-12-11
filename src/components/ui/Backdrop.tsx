"use client";
import { useEffect } from "react";
import { useExperience } from "@/lib/store";
import { chapterFor } from "@/data/chapters";

const PAPER = "#fff4e1", INK = "#1b1612";

/** The poster field behind everything: paper in the opening, the chapter's colour in the theatre. Publishes --field and --fg for the UI. */
export default function Backdrop() {
  const room = useExperience((s) => s.room);
  const chapter = useExperience((s) => s.chapter);
  const atm = chapterFor(chapter).atmosphere;
  const theatre = room === "theatre";
  const bg = theatre ? atm.bg : PAPER;
  const fg = theatre ? atm.fg : INK;
  useEffect(() => {
    const r = document.documentElement.style;
    r.setProperty("--field", bg);
    r.setProperty("--fg", fg);
    r.setProperty("--logo-filter", fg === PAPER ? "brightness(0) invert(1)" : "brightness(0)");
  }, [bg, fg]);
  return <div className="fixed inset-0 -z-10 transition-[background-color] duration-700" style={{ backgroundColor: bg, transitionTimingFunction: "var(--ease-out-expo)" }} aria-hidden />;
}
