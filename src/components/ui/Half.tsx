"use client";
import Image from "next/image";
import { motion } from "motion/react";
import { COLLECTION, SHARED } from "@/data/chapters";

const rise = { initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: { amount: 0.3, once: true }, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } };
const large = COLLECTION.sizes.find((s) => s.id === "large");

/** "The perfect half": two pizzas on one Large. The split-pizza hero arrives with batch 2. */
export default function Half() {
  return (
    <div className="mx-auto grid min-h-[90svh] max-w-[1200px] items-center gap-10 px-5 py-24 text-paper sm:grid-cols-2 sm:px-10">
      <motion.div {...rise} className="card relative overflow-hidden rounded-2xl p-2 sm:order-2" style={{ boxShadow: "8px 8px 0 var(--color-ink)" }}>
        <Image src={`${SHARED.board}/half.webp`} alt="A Large pizza split into two halves" width={382} height={230} sizes="(min-width: 1200px) 560px, 50vw" className="h-auto w-full rounded-[10px] object-cover" />
        <span className="chip absolute left-4 top-4">Prototype crop, split hero arrives with batch 2</span>
      </motion.div>
      <motion.div {...rise}>
        <span className="stamp">02</span>
        <h2 className="display mt-5" style={{ fontSize: "var(--t-h1)" }}>{COLLECTION.halfAndHalf.name}</h2>
        <p className="mt-5 max-w-[28rem] text-[18px] leading-7 opacity-90">{COLLECTION.halfAndHalf.note}. Pick any two of the eight on a {large?.inches}&quot; {large?.name}.</p>
        <p className="mt-4 text-[14px] opacity-75">{large?.name} only. {COLLECTION.crustPriceNote}</p>
      </motion.div>
    </div>
  );
}
