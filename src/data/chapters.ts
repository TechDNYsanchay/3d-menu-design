import menu from "./menu.json";
import sections from "./menu-sections.json";
import sprites from "../../public/assets/ingredients/index.json";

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
  light: boolean; // steam reads white on this field (dark rooms) or as a darker haze (light rooms)
  floaters: Floater[];
}
export interface BuildStage { src: string; square: string; title: string; caption: string }

export const PIZZAS = menu.pizzas;
export const INGREDIENTS = menu.ingredients as Record<string, { name: string; kind: string; italian?: string }>;
export const BRAND = menu.brand;
export const COLLECTION = menu.collection;

const A = "/assets";
const P = "/assets/_prototype";
const MC = `${A}/pizzas/margherita-classica`;

const proto = (slug: string) => `${P}/pizzas/${slug}/hero-keyed-900.png`;

/** The ingredient cut-outs split from the supplied sheet (public/assets/ingredients, scripts/split-sheet.mjs). */
export type Sprite = keyof typeof sprites;
export const SPRITES = sprites as Record<Sprite, [number, number]>;
const sprite = (k: Sprite, w: number, x: number, y: number, depth: number, rot: number, dur: number): Floater => ({ src: `${A}/ingredients/${k}.png`, w, x, y, depth, rot, dur });

/** Seven places around the pizza, far to near. */
const SLOTS: Array<[x: number, y: number, w: number, rot: number, depth: number, dur: number]> = [
  [5, 26, 150, -20, 1.4, 7], [85, 15, 118, 25, 2, 9], [79, 68, 96, 50, 1.1, 8], [15, 66, 88, 110, 1.7, 10], [49, 9, 66, -30, 2.4, 11], [29, 44, 60, 15, 1.2, 9], [93, 44, 74, -60, 1.6, 8],
];
/** Only what the workbook puts on that pizza drifts around it; the sheet has no cheddar, burrata or honey, so those stay off. */
const PROPS: Record<string, Sprite[]> = {
  "margherita-classica": ["basil", "tomato-half", "basil", "tomato", "rosemary", "basil", "oil"],
  "il-giardino": ["pepper", "onion", "mushroom", "corn", "olive", "tomato-half", "pepper"],
  "quattro-formaggi": ["parmesan", "oil", "parmesan", "parmesan", "oil"],
  "zucca-e-timo": ["pumpkin", "onion", "thyme", "parmesan", "pumpkin", "thyme"],
  "diavola-piccante": ["chilli", "jalapeno", "tomato-half", "chilli", "oil", "jalapeno", "chilli"],
  "funghi-al-tartufo": ["mushroom", "parmesan", "mushroom", "oil", "mushroom", "parmesan"],
  "burrata-e-pesto": ["basil", "tomato-half", "tomato", "basil", "tomato-half", "basil"],
  "patate-e-rosmarino": ["potato", "rosemary", "parmesan", "potato", "oil", "rosemary"],
};
const propsFor = (slug: string): Floater[] => (PROPS[slug] ?? []).map((k, i) => { const [x, y, w, rot, depth, dur] = SLOTS[i]; return sprite(k, w, x, y, depth, rot, dur); });
/** The mix that drifts through the end of the page. */
export const END_PROPS: Floater[] = (["basil", "tomato", "chilli", "mushroom", "rosemary", "olive", "parmesan"] as Sprite[]).map((k, i) => { const [x, y, w, rot, depth, dur] = SLOTS[i]; return sprite(k, w, x, y, depth, rot, dur); });

const base = {
  "margherita-classica": { word: "Margherita", bg: "#e63a2b", fg: "#fff3ec", name: "#fff1e8", accent: "#ffd6cb", light: true, label: "Tomato red", setName: "Noon in Naples" },
  "il-giardino": { word: "Giardino", bg: "#2f8f4e", fg: "#f1fae9", name: "#eefbe0", accent: "#f6e27a", light: true, label: "Garden green", setName: "Market garden" },
  "quattro-formaggi": { word: "Formaggi", bg: "#efc45c", fg: "#1c1408", name: "#8f4a06", accent: "#8f4a06", light: false, label: "Honey gold", setName: "The cheese room" },
  "zucca-e-timo": { word: "Zucca", bg: "#ec7a24", fg: "#fff4e8", name: "#fff3e4", accent: "#ffe1c4", light: true, label: "Pumpkin orange", setName: "Harvest table" },
  "diavola-piccante": { word: "Diavola", bg: "#1a0f0e", fg: "#ffe9e4", name: "#e63a2b", accent: "#e63a2b", light: true, label: "Chilli red on black", setName: "The fire" },
  "funghi-al-tartufo": { word: "Tartufo", bg: "#2b3a26", fg: "#f0f2e6", name: "#eef2dd", accent: "#c9b36a", light: true, label: "Deep forest", setName: "Forest floor" },
  "burrata-e-pesto": { word: "Burrata", bg: "#f3d9d2", fg: "#1c1412", name: "#24783f", accent: "#2f8f4e", light: false, label: "Blush and pesto green", setName: "The showpiece" },
  "patate-e-rosmarino": { word: "Patate", bg: "#c3562e", fg: "#fff1e6", name: "#ffeadb", accent: "#ffe0c6", light: true, label: "Terracotta", setName: "Roman evening" },
} as const;

/** Final keyed heroes, as they are photographed. Everything else falls back to the labelled concept crop. */
const HEROES: Record<string, { src: string; size: [number, number] }> = {
  "margherita-classica": { src: `${MC}/hero-45.png`, size: [1536, 1024] },
  "il-giardino": { src: `${A}/pizzas/il-giardino/hero.png`, size: [1195, 950] },
  "quattro-formaggi": { src: `${A}/pizzas/quattro-formaggi/hero.png`, size: [1193, 953] },
  "funghi-al-tartufo": { src: `${A}/pizzas/funghi-al-tartufo/hero.png`, size: [1187, 957] },
  "zucca-e-timo": { src: `${A}/pizzas/zucca-e-timo/hero.png`, size: [1193, 955] },
  "burrata-e-pesto": { src: `${A}/pizzas/burrata-e-pesto/hero.png`, size: [1188, 952] },
  "patate-e-rosmarino": { src: `${A}/pizzas/patate-e-rosmarino/hero.png`, size: [1192, 955] },
  "diavola-piccante": { src: `${A}/pizzas/diavola-piccante/hero.png`, size: [1186, 960] },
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
    whole: `${A}/brand/logo-whole.png`, // SOBO uncut, built by scripts/logo-whole.mjs for the first beat of the intro
    top: `${A}/brand/logo-top.png`,
    bottom: `${A}/brand/logo-bottom.png`,
    blade: `${A}/brand/logo-blade.png`,
    patty: `${A}/brand/logo-patty.png`,
    size: [1774, 887] as [number, number],
    green: "#2b3e00",
  },
  placeholders: ["the slice pull is a wedge cut from the top-down photograph with drawn cheese strings, until the slice-lift film", "the build stages are round crops of the board photographs", "logo pieces are cut from the supplied raster, SVG pending"],
};

export const worldFor = (i: number) => WORLDS[Math.max(0, Math.min(WORLDS.length - 1, i))];
export const pizzaFor = (slug: string) => PIZZAS.find((p) => p.slug === slug)!;
export const onTop = (slug: string) => pizzaFor(slug).layers.filter((l) => l !== "base-sourdough").map((l) => INGREDIENTS[l]?.name ?? l);

/** Sections 02 to 11 of the workbook's Menu sheet, customer-facing columns only. */
export const MENU_SECTIONS = sections.sections as Array<{ no: string; title: string; note: string | null; items: Array<{ name: string; description: string | null; spice: string | null }> }>;
