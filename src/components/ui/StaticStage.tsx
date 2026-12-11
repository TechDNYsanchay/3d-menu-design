"use client";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useExperience } from "@/lib/store";
import { chapterFor, PIZZAS } from "@/data/chapters";

/** No-WebGL stage: the same chapters as still images with cross-fades, and a plain note saying why. */
export default function StaticStage() {
  const chapter = useExperience((s) => s.chapter);
  const room = useExperience((s) => s.room);
  const explode = useExperience((s) => s.explode);
  const cfg = chapterFor(chapter);
  const src = explode > 0.5 && cfg.topDown ? cfg.topDown : cfg.hero45 ?? cfg.prototypeHero!;
  return (
    <div className="fixed inset-0 z-0 grid place-items-center" aria-hidden style={{ opacity: room === "finale" ? 0 : 1, transition: "opacity 600ms" }}>
      <AnimatePresence mode="wait">
        <motion.div key={src} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="relative h-[52vmin] w-[70vmin] sm:h-[60vmin] sm:w-[80vmin]">
          <Image src={src} alt={PIZZAS[chapter].name} fill sizes="80vmin" className="object-contain drop-shadow-[0_30px_40px_rgba(36,33,29,0.45)]" />
        </motion.div>
      </AnimatePresence>
      <p className="chip absolute bottom-16 left-1/2 -translate-x-1/2 whitespace-nowrap sm:bottom-10">3D is off: this browser has WebGL disabled · showing still images</p>
    </div>
  );
}
