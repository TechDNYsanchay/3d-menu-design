"use client";
import Image from "next/image";
import { useExperience } from "@/lib/store";
import { SHARED, BRAND } from "@/data/chapters";

const light = (hex: string) => parseInt(hex.slice(1, 3), 16) + parseInt(hex.slice(3, 5), 16) > 300;
const to = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); window.dispatchEvent(new CustomEvent("sobo:scrollto", { detail: id })); };

export default function Nav() {
  const fg = useExperience((s) => s.fg);
  const favourites = useExperience((s) => s.favourites);
  const onLight = light(fg); // light text means a dark room
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex h-[72px] items-center justify-between px-5 transition-colors duration-500 sm:px-10" style={{ color: fg }}>
      <a href="#top" onClick={to("top")} className="pointer-events-auto flex items-center" aria-label={`${BRAND.name}, home`}>
        <Image src={SHARED.logo.full} alt="" width={SHARED.logo.size[0]} height={SHARED.logo.size[1]} priority className="h-8 w-auto transition-[filter] duration-500" style={{ filter: onLight ? "brightness(0) invert(1)" : "brightness(0) saturate(100%)" }} />
        <span className="sr-only">{BRAND.name}</span>
      </a>
      <nav className="pointer-events-auto hidden items-center gap-8 lg:flex" aria-label="Primary">
        <a className="textbtn" href="#menu" onClick={to("menu")}>Menu</a>
        <a className="textbtn" href="#story" onClick={to("story")}>Our story</a>
        <a className="textbtn" href="#experience" onClick={to("experience")}>The experience</a>
        <a className="textbtn" href="#build" onClick={to("build")}>Build your order</a>
        <a className="textbtn" href="#more" onClick={to("more")}>More</a>
      </nav>
      <a className="pill pointer-events-auto" href="#menu" onClick={to("menu")}>
        Explore menu <span aria-hidden>→</span>{favourites.length ? <span className="num ml-1 inline-grid h-5 min-w-5 place-items-center rounded-full bg-tomato px-1 text-[11px] text-white">{favourites.length}</span> : null}
      </a>
    </header>
  );
}
