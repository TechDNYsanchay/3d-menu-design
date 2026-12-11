"use client";
import Image from "next/image";
import { motion } from "motion/react";
import { BRAND, CHAPTERS } from "@/data/chapters";

/** The last bite: the macro fills the screen. The slice-lift film plays here once it is shot. */
export default function Finale() {
  const macro = CHAPTERS[0].set?.macro;
  return (
    <div className="relative h-full overflow-hidden bg-ink text-cream">
      {macro ? <Image src={macro} alt="Close-up of a Margherita Classica crust with basil and rosemary oil" fill sizes="100vw" quality={78} className="object-cover" /> : null}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-5 px-5 pb-10 sm:px-10 sm:pb-14">
        <motion.p initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ amount: 0.5, once: true }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="display" style={{ fontSize: "var(--t-brand)" }}>
          The art of pizza.
        </motion.p>
        <p className="max-w-[28rem] text-[16px] opacity-90">{BRAND.closingLine} {BRAND.name}, {BRAND.location}.</p>
        <div className="flex flex-wrap items-center gap-4">
          <a className="btn-outline" href="/menu">View the simple menu</a>
          <span className="chip">Batch-1 close-up · set macro and slice-lift film pending</span>
        </div>
      </div>
    </div>
  );
}
