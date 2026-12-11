"use client";
import type { RefObject } from "react";
import type Lenis from "lenis";
import Image from "next/image";
import { useExperience } from "@/lib/store";
import { SHARED, BRAND } from "@/data/chapters";

export default function Nav({ lenis }: { lenis: RefObject<Lenis | null> }) {
  const room = useExperience((s) => s.room);
  const favourites = useExperience((s) => s.favourites);
  const chapter = useExperience((s) => s.chapter);
  const dark = room !== "theatre" || ["diavola-piccante", "funghi-al-tartufo"].includes(["", "il-giardino", "quattro-formaggi", "zucca-e-timo", "diavola-piccante", "funghi-al-tartufo", "burrata-e-pesto", "patate-e-rosmarino"][chapter] ?? "");
  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis.current) lenis.current.scrollTo(el, { duration: 1.4 }); else el.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <header className={`pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between px-5 py-4 transition-colors duration-700 sm:px-8 ${dark ? "text-porcelain" : "text-espresso"}`}>
      <a href="#pizzeria" onClick={go("pizzeria")} className="pointer-events-auto flex items-center gap-3" aria-label={`${BRAND.name} — home`}>
        <Image src={SHARED.logo} alt="" width={1774} height={887} priority className={`h-7 w-auto ${dark ? "brightness-0 invert" : ""}`} style={{ opacity: 0.92 }} />
        <span className="sr-only">{BRAND.name}</span>
      </a>
      <nav className="pointer-events-auto hidden items-center gap-7 sm:flex" aria-label="Primary">
        <a className="textbtn" href="#theatre" onClick={go("theatre")}>Pizzas</a>
        <a className="textbtn opacity-50" href="#atelier" aria-disabled title="Ingredient Atelier — Phase 5">Ingredients</a>
        <a className="textbtn opacity-50" href="#crust" aria-disabled title="Crust section — Phase 5">Crust</a>
        <a className="textbtn" href="#receipt" onClick={(e) => e.preventDefault()} title="Your receipt — Phase 5">
          Your receipt{favourites.length ? <span className="ml-2 inline-grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[11px] text-espresso">{favourites.length}</span> : null}
        </a>
      </nav>
      <a className="pointer-events-auto textbtn sm:hidden" href="#theatre" onClick={go("theatre")}>Menu</a>
    </header>
  );
}
