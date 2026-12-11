"use client";
import Image from "next/image";
import { motion } from "motion/react";
import { BRAND, CHAPTERS } from "@/data/chapters";

export default function Finale() {
  return (
    <div className="relative h-full overflow-hidden text-porcelain">
      <Image src={CHAPTERS[0].macro!} alt="Close-up of a Margherita Classica crust with basil and rosemary oil" fill priority={false} sizes="100vw" className="object-cover" style={{ transform: "scale(1.04)" }} />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(36,33,29,0.92)_0%,rgba(36,33,29,0.35)_55%,rgba(36,33,29,0.15)_100%)]" />
      <div className="relative flex h-full flex-col items-center justify-end px-6 pb-16 text-center">
        <motion.p initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ amount: 0.6, once: true }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }} className="display-italic" style={{ fontSize: "var(--t-h1)" }}>
          {BRAND.closingLine}
        </motion.p>
        <p className="label mt-6 text-[11px] text-porcelain/60">{BRAND.name} · {BRAND.location}</p>
        <p className="mt-2 text-[12px] text-porcelain/50">The slice-lift video and contact details arrive with batch 2.</p>
        <a className="textbtn mt-6 text-porcelain/80" href="/menu">View as a simple menu</a>
      </div>
    </div>
  );
}
