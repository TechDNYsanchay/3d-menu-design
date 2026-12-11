"use client";
import Image from "next/image";
import { motion } from "motion/react";
import { BRAND, CHAPTERS } from "@/data/chapters";

export default function Finale() {
  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden px-6 text-center text-paper">
      <motion.div initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ amount: 0.5, once: true }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="relative h-[46vmin] w-[46vmin] overflow-hidden rounded-full border-4 border-paper" style={{ boxShadow: "14px 14px 0 var(--color-ink)" }}>
        <Image src={CHAPTERS[0].macro!} alt="Close-up of a Margherita Classica crust with basil and rosemary oil" fill sizes="50vmin" className="object-cover" />
      </motion.div>
      <motion.p initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ amount: 0.5, once: true }} transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }} className="display mt-10" style={{ fontSize: "var(--t-h1)" }}>
        {BRAND.closingLine}
      </motion.p>
      <p className="mt-5 text-[16px] opacity-90">{BRAND.name}, {BRAND.location}</p>
      <p className="meta mt-1 text-paper/70">The slice-lift video and contact details arrive with batch 2</p>
      <a className="btn-outline mt-8" href="/menu">View the simple menu</a>
    </div>
  );
}
