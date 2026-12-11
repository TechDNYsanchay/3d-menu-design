"use client";
import Image from "next/image";
import { motion } from "motion/react";
import { COLLECTION } from "@/data/chapters";
import { SHARED } from "@/data/chapters";
import { useExperience } from "@/lib/store";

const rise = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { amount: 0.4, once: true } };

/** "Two expressions. One dough." Crust cross-sections arrive with batch 2; until then a labelled crop from the concept board stands in. */
export default function Crust() {
  const crust = useExperience((s) => s.crust);
  const setCrust = useExperience((s) => s.setCrust);
  return (
    <div className="relative mx-auto flex min-h-[100svh] max-w-[1200px] flex-col justify-center px-5 py-24 text-porcelain sm:px-10">
      <motion.div {...rise} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} className="text-center">
        <span className="eyebrow justify-center">The house dough</span>
        <h2 className="display mt-5" style={{ fontSize: "var(--t-h1)" }}>Two expressions.<br />One dough.</h2>
        <p className="mx-auto mt-5 max-w-md text-[15px] text-ink-soft">{COLLECTION.crustPriceNote}</p>
      </motion.div>
      <motion.div {...rise} transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }} className="relative mx-auto mt-12 w-full max-w-[880px]">
        <div className="paper relative overflow-hidden">
          <Image src={`${SHARED.board}/crust-sections.webp`} alt="" width={346} height={114} sizes="(min-width: 880px) 880px, 100vw" className="h-auto w-full object-cover opacity-90" />
          <span className="chip absolute left-3 top-3">prototype crop · cross-sections arrive with batch 2</span>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {COLLECTION.crusts.map((c) => (
            <button key={c.id} onClick={() => setCrust(c.id as "classic" | "thin-crisp")} aria-pressed={crust === c.id} className={`paper p-6 text-left transition-colors ${crust === c.id ? "border-gold/60" : ""}`}>
              <span className="label text-[11px] text-gold">{crust === c.id ? "Selected" : "Choose"}</span>
              <span className="display-italic mt-2 block" style={{ fontSize: "var(--t-h2)" }}>{c.name}</span>
              <span className="mt-2 block text-[14px] text-ink-soft">{c.note}</span>
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
