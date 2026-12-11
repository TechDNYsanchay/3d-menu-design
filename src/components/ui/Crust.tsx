"use client";
import Image from "next/image";
import { motion } from "motion/react";
import { COLLECTION, SHARED } from "@/data/chapters";
import { useExperience } from "@/lib/store";

const rise = { initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: { amount: 0.3, once: true }, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } };

/** Two expressions, one dough. The crust cross-section photographs are on the asset list; a labelled concept crop stands in. */
export default function Crust() {
  const crust = useExperience((s) => s.crust);
  const setCrust = useExperience((s) => s.setCrust);
  return (
    <div className="mx-auto grid min-h-[100svh] max-w-[1280px] items-center gap-10 px-5 py-24 text-ink sm:grid-cols-[1.1fr_1fr] sm:px-10">
      <motion.div {...rise}>
        <p className="eyebrow text-tomato"><span className="num text-[15px]">01</span> &nbsp;One dough</p>
        <h2 className="display mt-3" style={{ fontSize: "var(--t-h1)" }}>Two expressions.<br />One dough.</h2>
        <p className="mt-5 max-w-[30rem] text-[18px] leading-7 text-ink-soft">One naturally leavened house dough, shaped two ways. {COLLECTION.crustPriceNote}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {COLLECTION.crusts.map((c) => (
            <button key={c.id} onClick={() => setCrust(c.id as "classic" | "thin-crisp")} aria-pressed={crust === c.id} className={`rounded-2xl border-[1.5px] p-5 text-left transition-colors duration-200 ${crust === c.id ? "border-ink bg-ink text-paper" : "border-ink/30 bg-transparent text-ink hover:border-ink"}`}>
              <span className="text-[13px] opacity-70">{crust === c.id ? "Selected" : "Choose"}</span>
              <span className="display-soft mt-1 block" style={{ fontSize: "var(--t-h2)" }}>{c.name}</span>
              <span className="mt-2 block text-[15px] opacity-80">{c.note}</span>
            </button>
          ))}
        </div>
      </motion.div>
      <motion.div {...rise} className="relative overflow-hidden rounded-2xl">
        <Image src={`${SHARED.board}/crust-sections.webp`} alt="Cross-sections of the Classic and Thin & Crisp crusts" width={346} height={114} sizes="(min-width: 1280px) 560px, 50vw" className="h-auto w-full object-cover" />
        <span className="chip absolute left-4 top-4">Concept crop · crust sections to be photographed</span>
      </motion.div>
    </div>
  );
}
