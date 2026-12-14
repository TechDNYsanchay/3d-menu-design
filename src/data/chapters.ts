import menu from "./menu.json";

/**
 * Data for the "Pizza Mania" replica: one colour world per pizza, the pizza image floating over it,
 * the props that drift around it, the build stages and the brand pieces.
 * Everything customer-facing (names, themes, descriptions, ingredients, spice) comes from menu.json, which mirrors the workbook.
 */

export interface Floater { src: string; w: number; x: number; y: number; depth: number; rot: number; dur: number }
export interface World {
  slug: string;
  word: string; // the one word from the name that fills the room
  bg: string; // the colour field
  fg: string; // text that reads on it
  name: string; // the giant name's tint
  accent: string;
  label: string;
  setName: string; // the set from docs/ASSET_BRIEF_V2.md, internal
  pizza: string; // keyed pizza image, 3/4 view
  pizzaSize: [number, number];
  prototype: boolean; // true while the image is the concept crop, not final photography
  floaters: Floater[];
}
export interface BuildStage { src: string; square: string; title: string; caption: string }

export const PIZZAS = menu.pizzas;
export const INGREDIENTS = menu.ingredients as Record<string, { name: string; kind: string; italian?: string }>;
export const BRAND = menu.brand;
export const COLLECTION = menu.collection;

const A = "/assets";
const P = "/assets/_prototype";
const D = "/assets/_derived/ingredients";
const MC = `${A}/pizzas/margherita-classica`;

const basil = (x: number, y: number, w: number, rot: number, depth: number, dur: number, i = 1): Floater => ({ src: `${D}/basil/0${i}.png`, w, x, y, depth, rot, dur });
const fior = (x: number, y: number, w: number, rot: number, depth: number, dur: number, i = 2): Floater => ({ src: `${D}/fior-di-latte/0${i}.png`, w, x, y, depth, rot, dur });

const proto = (slug: string) => `${P}/pizzas/${slug}/hero-keyed-900.png`;

/** Only props the workbook puts on that pizza drift around it. */
const WITH_BASIL = new Set(["margherita-classica"]);
const WITH_FIOR = new Set(["margherita-classica"]);
const MOZZ = new Set(["il-giardino", "quattro-formaggi", "zucca-e-timo", "diavola-piccante", "funghi-al-tartufo", "burrata-e-pesto", "patate-e-rosmarino"]);

const propsFor = (slug: string): Floater[] => {
  const f: Floater[] = [];
  if (WITH_BASIL.has(slug)) f.push(basil(8, 30, 120, -20, 1.4, 7, 1), basil(84, 24, 96, 30, 2, 9, 3), basil(72, 72, 80, 60, 1.1, 8, 6), basil(22, 68, 70, 110, 1.7, 10, 4));
  if (WITH_FIOR.has(slug) || MOZZ.has(slug)) f.push(fior(28, 20, 54, 10, 1.9, 8, 2), fior(80, 56, 46, -25, 1.3, 11, 5), fior(14, 56, 40, 40, 2.2, 9, 7));
  return f;
};

const base = {
  "margherita-classica": { word: "Margherita", bg: "#e63a2b", fg: "#fff3ec", name: "#ffd6cb", accent: "#ffd6cb", label: "Tomato red", setName: "Noon in Naples" },
  "il-giardino": { word: "Giardino", bg: "#2f8f4e", fg: "#f1fae9", name: "#d7f0c4", accent: "#f6e27a", label: "Garden green", setName: "Market garden" },
  "quattro-formaggi": { word: "Formaggi", bg: "#efc45c", fg: "#1c1408", name: "#b8690f", accent: "#b8690f", label: "Honey gold", setName: "The cheese room" },
  "zucca-e-timo": { word: "Zucca", bg: "#ec7a24", fg: "#fff4e8", name: "#ffe1c4", accent: "#ffe1c4", label: "Pumpkin orange", setName: "Harvest table" },
  "diavola-piccante": { word: "Diavola", bg: "#1a0f0e", fg: "#ffe9e4", name: "#f3b9ad", accent: "#e63a2b", label: "Chilli red on black", setName: "The fire" },
  "funghi-al-tartufo": { word: "Tartufo", bg: "#2b3a26", fg: "#f0f2e6", name: "#d4dcbd", accent: "#c9b36a", label: "Deep forest", setName: "Forest floor" },
  "burrata-e-pesto": { word: "Burrata", bg: "#f3d9d2", fg: "#1c1412", name: "#2f8f4e", accent: "#2f8f4e", label: "Blush and pesto green", setName: "The showpiece" },
  "patate-e-rosmarino": { word: "Patate", bg: "#c3562e", fg: "#fff1e6", name: "#ffe0c6", accent: "#ffe0c6", label: "Terracotta", setName: "Roman evening" },
} as const;

/** Final keyed heroes, as they are photographed. Everything else falls back to the labelled concept crop. */
const HEROES: Record<string, { src: string; size: [number, number] }> = {
  "margherita-classica": { src: `${MC}/hero-45.png`, size: [1536, 1024] },
  "il-giardino": { src: `${A}/pizzas/il-giardino/hero.png`, size: [1200, 1002] },
  "quattro-formaggi": { src: `${A}/pizzas/quattro-formaggi/hero.png`, size: [1199, 1003] },
  "funghi-al-tartufo": { src: `${A}/pizzas/funghi-al-tartufo/hero.png`, size: [1192, 1004] },
  "zucca-e-timo": { src: `${A}/pizzas/zucca-e-timo/hero.png`, size: [1199, 1001] },
  "burrata-e-pesto": { src: `${A}/pizzas/burrata-e-pesto/hero.png`, size: [1193, 999] },
  "patate-e-rosmarino": { src: `${A}/pizzas/patate-e-rosmarino/hero.png`, size: [1197, 1003] },
};

export const WORLDS: World[] = PIZZAS.map((p) => {
  const b = base[p.slug as keyof typeof base];
  const h = HEROES[p.slug];
  return {
    slug: p.slug,
    ...b,
    pizza: h ? h.src : proto(p.slug),
    pizzaSize: h ? h.size : [900, 900],
    prototype: !h,
    floaters: propsFor(p.slug),
  };
});

export const BUILD: BuildStage[] = [
  { src: `${MC}/build-01.webp`, square: `${MC}/build-01-sq.webp`, title: "House sourdough", caption: "Our one house dough, naturally leavened, stretched by hand into a soft, round base." },
  { src: `${MC}/build-02.webp`, square: `${MC}/build-02-sq.webp`, title: "San Marzano tomato", caption: "Sweet, low-acid plum tomatoes, crushed by hand and spread in a spiral." },
  { src: `${MC}/build-03.webp`, square: `${MC}/build-03-sq.webp`, title: "Fior di latte", caption: "Fresh cow's-milk mozzarella, torn by hand so it melts into soft white pools." },
  { src: `${MC}/build-04.webp`, square: `${MC}/build-04-sq.webp`, title: "The bake", caption: "Into the oven until the rim blisters and the cheese bubbles and browns." },
  { src: `${MC}/build-05.webp`, square: `${MC}/build-05-sq.webp`, title: "Hand-torn basil", caption: "Torn, never cut, and added after the bake so it stays fragrant." },
  { src: `${MC}/build-06.webp`, square: `${MC}/build-06-sq.webp`, title: "Finished pizza", caption: "A thread of extra virgin olive oil and rosemary oil. Out of the oven and onto the table, still sizzling." },
];

export const SHARED = {
  topDown: `${MC}/top-down.png`,
  setHero: `${MC}/set-hero.webp`,
  macro: `${MC}/macro.webp`,
  logo: {
    full: `${A}/brand/logo-full.png`,
    top: `${A}/brand/logo-top.png`,
    bottom: `${A}/brand/logo-bottom.png`,
    blade: `${A}/brand/logo-blade.png`,
    patty: `${A}/brand/logo-patty.png`,
    size: [1774, 887] as [number, number],
    green: "#2b3e00",
  },
  placeholders: ["Diavola Piccante is a keyed concept crop upscaled from 443px until its hero photography lands", "the slice pull is a wedge cut from the top-down photograph with drawn cheese strings, until the slice-lift film", "the build stages are round crops of the board photographs", "logo pieces are cut from the supplied raster, SVG pending"],
};

export const worldFor = (i: number) => WORLDS[Math.max(0, Math.min(WORLDS.length - 1, i))];
export const pizzaFor = (slug: string) => PIZZAS.find((p) => p.slug === slug)!;
export const onTop = (slug: string) => pizzaFor(slug).layers.filter((l) => l !== "base-sourdough").map((l) => INGREDIENTS[l]?.name ?? l);
