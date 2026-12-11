"use client";
import Image from "next/image";
import { useExperience } from "@/lib/store";
import { SHARED, BRAND } from "@/data/chapters";

const light = (hex: string) => parseInt(hex.slice(1, 3), 16) > 128;

export default function Nav() {
  const favourites = useExperience((s) => s.favourites);
  const fg = useExperience((s) => s.fg);
  const to = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); window.dispatchEvent(new CustomEvent("sobo:scrollto", { detail: id })); };
  const eight = (e: React.MouseEvent) => { e.preventDefault(); window.dispatchEvent(new CustomEvent("sobo:goto", { detail: 0 })); };
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between px-5 transition-colors duration-500 sm:px-10" style={{ color: fg }}>
      <a href="#pizzeria" onClick={to("pizzeria")} className="pointer-events-auto flex items-center gap-3" aria-label={`${BRAND.name}, home`}>
        <Image src={SHARED.logo} alt="" width={1774} height={887} priority className="h-7 w-auto transition-[filter] duration-500" style={{ filter: light(fg) ? "brightness(0) invert(1)" : "brightness(0)" }} />
        <span className="sr-only">{BRAND.name}</span>
      </a>
      <nav className="pointer-events-auto hidden items-center gap-7 sm:flex" aria-label="Primary">
        <a className="textbtn" href="#the-eight" onClick={eight}>The eight</a>
        <a className="textbtn" href="#crust" onClick={to("crust")}>Crust</a>
        <a className="textbtn" href="#half" onClick={to("half")}>The perfect half</a>
        <a className="textbtn" href="/menu">Simple menu</a>
        <span className="inline-flex items-center gap-2 text-[15px] font-medium" title="Your receipt arrives in a later phase">
          Receipt{favourites.length ? <span className="num inline-grid h-6 min-w-6 place-items-center rounded-full bg-current px-1 text-[12px]"><span style={{ color: light(fg) ? "#16120f" : "#fbf3ea" }}>{favourites.length}</span></span> : null}
        </span>
      </nav>
      <a className="pointer-events-auto textbtn sm:hidden!" href="/menu">Menu</a>
    </header>
  );
}
