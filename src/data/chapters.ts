import menu from "./menu.json";

/**
 * "Eight sets": every pizza is photographed on its own built set, and the page is those photographs.
 * Replacing an image never touches animation code: a chapter reads its set, build stages and props from here.
 * Everything customer-facing (names, descriptions, spice) comes from menu.json, which mirrors the workbook.
 */

export interface BuildStage {
  src: string; // landscape frame
  square: string; // square crop of the same frame, for portrait viewports
  caption: string; // what this stage adds, in the workbook's words
  ingredient: string; // ingredient id from menu.json
}
export interface Floater {
  src: string;
  w: number; // display width in px at 1440 wide
  x: number; // % of the stage
  y: number; // % of the stage
  depth: number; // parallax factor, higher = closer
  rot: number; // degrees
}
export interface SetConfig {
  name: string; // the set's working title, internal, shown only in the dev tag
  hero: string; // the finished pizza on its set, landscape
  heroPortrait: string;
  empty: string; // the same set before the pizza
  emptyPortrait: string;
  build: BuildStage[];
  turn: string[]; // 72 photographed angles, cut from the orbit film. Empty until the film arrives.
  macro?: string;
  floaters: Floater[];
}
/** The colour of each set: the field behind chapters that have no photography yet, and the accent inside those that do. */
export interface Atmosphere { bg: string; fg: string; accent: string; label: string }
export interface ChapterConfig {
  slug: string;
  atmosphere: Atmosphere;
  set?: SetConfig;
  prototypeHero?: string; // keyed concept crop, labelled, until the set is photographed
  placeholders: string[];
}

export const PIZZAS = menu.pizzas;
export const INGREDIENTS = menu.ingredients as Record<string, { name: string; kind: string; italian?: string }>;
export const BRAND = menu.brand;
export const COLLECTION = menu.collection;

const A = "/assets";
const P = "/assets/_prototype";
const D = "/assets/_derived/ingredients";

/** The eight sets, from docs/ASSET_BRIEF_V2.md. `fg` is the text colour that reads on the field. */
export const SETS: Record<string, Atmosphere & { set: string }> = {
  "margherita-classica": { set: "Noon in Naples", bg: "#e63a2b", fg: "#fbf3ea", accent: "#e63a2b", label: "Tomato red" },
  "il-giardino": { set: "Market garden", bg: "#2f8f4e", fg: "#fbf3ea", accent: "#2f8f4e", label: "Garden green" },
  "quattro-formaggi": { set: "The cheese room", bg: "#e3a72f", fg: "#16120f", accent: "#b97a12", label: "Honey gold" },
  "zucca-e-timo": { set: "Harvest table", bg: "#ec7a24", fg: "#16120f", accent: "#ec7a24", label: "Pumpkin orange" },
  "diavola-piccante": { set: "The fire", bg: "#1a0f0e", fg: "#fbf3ea", accent: "#e63a2b", label: "Chilli red on black" },
  "funghi-al-tartufo": { set: "Forest floor", bg: "#2b3a26", fg: "#fbf3ea", accent: "#c9b36a", label: "Deep forest" },
  "burrata-e-pesto": { set: "The showpiece", bg: "#f3d9d2", fg: "#16120f", accent: "#2f8f4e", label: "Blush and pesto green" },
  "patate-e-rosmarino": { set: "Roman evening", bg: "#c3562e", fg: "#fbf3ea", accent: "#f1c27d", label: "Terracotta" },
};

const MC = `${A}/pizzas/margherita-classica`;

export const CHAPTERS: ChapterConfig[] = [
  {
    slug: "margherita-classica",
    atmosphere: SETS["margherita-classica"],
    placeholders: ["basil and fior di latte floaters are crops of the top-down photo, the prop cut-outs replace them", "turntable waits for the orbit film", "macro is the batch-1 walnut-table close-up until the set macro arrives"],
    set: {
      name: SETS["margherita-classica"].set,
      hero: `${MC}/set-hero.webp`,
      heroPortrait: `${MC}/set-hero-portrait.webp`,
      empty: `${MC}/set-empty.webp`,
      emptyPortrait: `${MC}/set-empty-portrait.webp`,
      macro: `${MC}/macro.webp`,
      turn: [],
      build: [
        { src: `${MC}/build-01.webp`, square: `${MC}/build-01-sq.webp`, caption: "House sourdough", ingredient: "base-sourdough" },
        { src: `${MC}/build-02.webp`, square: `${MC}/build-02-sq.webp`, caption: "San Marzano tomato", ingredient: "sauce-san-marzano" },
        { src: `${MC}/build-03.webp`, square: `${MC}/build-03-sq.webp`, caption: "Fior di latte", ingredient: "fior-di-latte" },
        { src: `${MC}/build-04.webp`, square: `${MC}/build-04-sq.webp`, caption: "The bake", ingredient: "base-sourdough" },
        { src: `${MC}/build-05.webp`, square: `${MC}/build-05-sq.webp`, caption: "Hand-torn basil", ingredient: "basil" },
        { src: `${MC}/build-06.webp`, square: `${MC}/build-06-sq.webp`, caption: "Olive oil and rosemary oil", ingredient: "extra-virgin-olive-oil" },
      ],
      floaters: [
        { src: `${D}/basil/01.png`, w: 150, x: 30, y: 10, depth: 1.6, rot: -18 },
        { src: `${D}/basil/03.png`, w: 110, x: 86, y: 70, depth: 2.2, rot: 24 },
        { src: `${D}/basil/06.png`, w: 90, x: 8, y: 78, depth: 1.2, rot: 40 },
        { src: `${D}/fior-di-latte/02.png`, w: 64, x: 62, y: 84, depth: 1.9, rot: 8 },
      ],
    },
  },
  ...(["il-giardino", "quattro-formaggi", "zucca-e-timo", "diavola-piccante", "funghi-al-tartufo", "burrata-e-pesto", "patate-e-rosmarino"] as const).map(
    (slug): ChapterConfig => ({
      slug,
      prototypeHero: `${P}/pizzas/${slug}/hero-keyed.png`,
      atmosphere: SETS[slug],
      placeholders: [`set "${SETS[slug].set}" not photographed yet, keyed concept crop on the set colour`],
    })
  ),
];

export const SHARED = {
  board: `${P}/board`,
  logo: `${P}/brand/logo-raster.png`,
  placeholders: ["crust cross-sections and the half are concept-board crops", "logo is a raster, SVG pending"],
};

export const chapterFor = (i: number) => CHAPTERS[Math.max(0, Math.min(CHAPTERS.length - 1, i))];
export const pizzaFor = (slug: string) => PIZZAS.find((p) => p.slug === slug)!;
