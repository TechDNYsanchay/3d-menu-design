"use client";
import Image from "next/image";
import { motion } from "motion/react";
import { COLLECTION, SHARED } from "@/data/chapters";

const rise = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { amount: 0.4, once: true } };
const large = COLLECTION.sizes.find((s) => s.id === "large");

/** "The perfect half": two pizzas on one Large. The split-pizza hero arrives with batch 2. */
export default function Half() {
  return (
    <div className="relative mx-auto grid min-h-[90svh] max-w-[1200px] items-center gap-12 px-5 py-24 text-porcelain sm:grid-cols-2 sm:px-10">
      <motion.div {...rise} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} className="paper relative overflow-hidden sm:order-2">
        <Image src={`${SHARED.board}/half.webp`} alt="" width={382} height={230} sizes="(min-width: 640px) 50vw, 100vw" className="h-auto w-full object-cover opacity-90" />
        <span className="chip absolute left-3 top-3">prototype crop · split hero arrives with batch 2</span>
      </motion.div>
      <motion.div {...rise} transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}>
        <span className="eyebrow">Can&apos;t decide?</span>
        <h2 className="display mt-5" style={{ fontSize: "var(--t-h1)" }}>{COLLECTION.halfAndHalf.name}</h2>
        <p className="mt-5 max-w-md text-[16px] text-ink-soft">{COLLECTION.halfAndHalf.note}. Pick any two of the eight on a {large?.name} {large?.inches}&quot;.</p>
        <p className="label mt-6 text-[11px] text-ink-faint">{large?.name} only · {COLLECTION.crustPriceNote}</p>
      </motion.div>
    </div>
  );
}
