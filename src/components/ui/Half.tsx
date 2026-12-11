"use client";
import Image from "next/image";
import { motion } from "motion/react";
import { COLLECTION, SHARED } from "@/data/chapters";

const rise = { initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: { amount: 0.3, once: true }, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } };
const large = COLLECTION.sizes.find((s) => s.id === "large");

/** The perfect half: two pizzas on one Large. The split-pizza photograph is on the asset list. */
export default function Half() {
  return (
    <div className="mx-auto grid min-h-[90svh] max-w-[1280px] items-center gap-10 px-5 py-24 text-cream sm:grid-cols-2 sm:px-10">
      <motion.div {...rise} className="relative overflow-hidden rounded-2xl sm:order-2">
        <Image src={`${SHARED.board}/half.webp`} alt="A Large pizza split into two halves" width={382} height={230} sizes="(min-width: 1280px) 560px, 50vw" className="h-auto w-full object-cover" />
        <span className="chip absolute left-4 top-4">Concept crop · the half to be photographed</span>
      </motion.div>
      <motion.div {...rise}>
        <p className="eyebrow opacity-80"><span className="num text-[15px]">02</span> &nbsp;{large?.name} only</p>
        <h2 className="display mt-3" style={{ fontSize: "var(--t-h1)" }}>{COLLECTION.halfAndHalf.name}</h2>
        <p className="mt-5 max-w-[28rem] text-[18px] leading-7 opacity-90">{COLLECTION.halfAndHalf.note}. Pick any two of the eight on a {large?.inches}&quot; {large?.name}.</p>
        <p className="mt-4 text-[14px] opacity-75">{COLLECTION.crustPriceNote}</p>
      </motion.div>
    </div>
  );
}
