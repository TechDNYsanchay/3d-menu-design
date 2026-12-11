import menu from "./menu.json";

/**
 * Data-driven stage configuration. Replacing an image never touches animation code:
 * the stage reads `layers[]`, `assets` and `atmosphere` from here and from menu.json.
 * Coordinates are in pizza units: diameter 1 (a Large), centre (0,0), x right, z toward the viewer.
 */

export type LayerKind = "disc" | "pieces" | "drizzle";
export interface Piece { x: number; z: number; rot: number; size: number; sprite: number }
export interface LayerConfig {
  id: string; // ingredient id from menu.json
  kind: LayerKind;
  /** height in the fully exploded state */
  height: number;
  /** disc: single texture; pieces: derived sprite folder; drizzle: procedural */
  texture?: string;
  spriteSet?: string;
  diameter?: number; // disc diameter relative to pizza
  pieces?: Piece[];
  drizzle?: { color: string; flecks?: string };
  /** assembly choreography (seconds, relative) */
  enter: { from: "below" | "above" | "side" | "spin"; delay: number; duration: number };
  blurb: string; // one-line culinary description, pending client sign-off
  placeholder?: boolean;
}
export interface Atmosphere { bg: string; accent: string; key: string; label: string; table: string }
export interface ChapterConfig {
  slug: string;
  hero45?: string;
  topDown?: string;
  macro?: string;
  prototypeHero?: string; // keyed prototype, flat on the table, labelled
  atmosphere: Atmosphere;
  layers: LayerConfig[];
  placeholders: string[];
}

export const PIZZAS = menu.pizzas;
export const INGREDIENTS = menu.ingredients as Record<string, { name: string; kind: string; italian?: string }>;
export const BRAND = menu.brand;
export const COLLECTION = menu.collection;

const A = "/assets";
const P = "/assets/_prototype";

// Ring of fior di latte pools, matching the pattern on MC-02.
const cheese: Piece[] = [
  { x: 0.0, z: -0.23, rot: 0.3, size: 0.2, sprite: 0 },
  { x: 0.21, z: -0.13, rot: 1.2, size: 0.18, sprite: 1 },
  { x: 0.23, z: 0.1, rot: 2.4, size: 0.19, sprite: 2 },
  { x: 0.06, z: 0.25, rot: 0.8, size: 0.2, sprite: 3 },
  { x: -0.2, z: 0.17, rot: 1.9, size: 0.18, sprite: 4 },
  { x: -0.23, z: -0.08, rot: 2.9, size: 0.19, sprite: 5 },
  { x: -0.02, z: 0.01, rot: 0.1, size: 0.21, sprite: 6 },
  { x: 0.12, z: -0.3, rot: 1.5, size: 0.14, sprite: 7 },
];
const basil: Piece[] = [
  { x: -0.06, z: -0.17, rot: 0.4, size: 0.17, sprite: 0 },
  { x: 0.17, z: -0.21, rot: 2.1, size: 0.14, sprite: 1 },
  { x: 0.13, z: 0.03, rot: 1.1, size: 0.16, sprite: 2 },
  { x: -0.19, z: 0.0, rot: 2.8, size: 0.15, sprite: 3 },
  { x: 0.21, z: 0.2, rot: 0.7, size: 0.13, sprite: 4 },
  { x: -0.11, z: 0.21, rot: 1.6, size: 0.16, sprite: 5 },
  { x: 0.02, z: 0.3, rot: 2.3, size: 0.12, sprite: 6 },
  { x: -0.27, z: -0.2, rot: 0.2, size: 0.13, sprite: 7 },
];

const ATMOS: Record<string, Atmosphere> = {
  "il-giardino": { bg: "#dfe0cd", accent: "#424c35", key: "#fff0cf", label: "Herb garden", table: "#a9a27a" },
  "quattro-formaggi": { bg: "#efe4cf", accent: "#c8a16a", key: "#ffdfae", label: "Candlelit ivory", table: "#c4a37a" },
  "zucca-e-timo": { bg: "#e4c8a8", accent: "#b34c35", key: "#ffd2a0", label: "Golden hour", table: "#c89468" },
  "diavola-piccante": { bg: "#2c211b", accent: "#b34c35", key: "#ff9a5a", label: "Ember light", table: "#6e4030" },
  "funghi-al-tartufo": { bg: "#363b2c", accent: "#c8a16a", key: "#e7d6b5", label: "From the forest", table: "#6f6a4e" },
  "burrata-e-pesto": { bg: "#f3eee0", accent: "#424c35", key: "#fff6e3", label: "Bright sun", table: "#c9b394" },
  "patate-e-rosmarino": { bg: "#eadfca", accent: "#c8a16a", key: "#ffe9c8", label: "Roman kitchen", table: "#bda682" },
};

export const CHAPTERS: ChapterConfig[] = [
  {
    slug: "margherita-classica",
    hero45: `${A}/pizzas/margherita-classica/hero-45.png`,
    topDown: `${A}/pizzas/margherita-classica/top-down.png`,
    macro: `${A}/pizzas/margherita-classica/macro.webp`,
    atmosphere: { bg: "#efe3cf", accent: "#b34c35", key: "#ffe3c2", label: "Sunlit kitchen", table: "#c2a27e" },
    placeholders: ["fior di latte sprites (low-res crop)", "Thin & Crisp base (pending asset)"],
    layers: [
      { id: "base-sourdough", kind: "disc", height: 0, texture: `${A}/ingredients/base-sourdough.png`, diameter: 1.0, enter: { from: "spin", delay: 0, duration: 1.4 }, blurb: "Our one house dough, naturally leavened, stretched by hand and baked until the rim blisters." },
      { id: "sauce-san-marzano", kind: "disc", height: 0.13, texture: `${A}/ingredients/sauce-san-marzano.png`, diameter: 0.74, enter: { from: "spin", delay: 1.0, duration: 1.2 }, blurb: "Sweet, low-acid plum tomatoes from the Sarno valley, crushed by hand and spread in a spiral." },
      { id: "fior-di-latte", kind: "pieces", height: 0.28, spriteSet: `${A}/_derived/ingredients/fior-di-latte`, pieces: cheese, enter: { from: "above", delay: 1.9, duration: 1.1 }, blurb: "Fresh cow's-milk mozzarella, torn by hand so it melts into soft white pools rather than a blanket.", placeholder: true },
      { id: "basil", kind: "pieces", height: 0.44, spriteSet: `${A}/_derived/ingredients/basil`, pieces: basil, enter: { from: "above", delay: 2.7, duration: 1.3 }, blurb: "Torn, never cut, and added after the bake so it stays fragrant." },
      { id: "extra-virgin-olive-oil", kind: "drizzle", height: 0.58, drizzle: { color: "#d9b24a" }, enter: { from: "above", delay: 3.6, duration: 0.9 }, blurb: "A thin, glossy finishing thread of cold-pressed olive oil." },
      { id: "olio-al-rosmarino", kind: "drizzle", height: 0.68, drizzle: { color: "#cdb15a", flecks: "#4d5a2e" }, enter: { from: "above", delay: 4.1, duration: 0.9 }, blurb: "Olio al Rosmarino: rosemary warmed slowly in olive oil, piney and fragrant." },
    ],
  },
  ...(["il-giardino", "quattro-formaggi", "zucca-e-timo", "diavola-piccante", "funghi-al-tartufo", "burrata-e-pesto", "patate-e-rosmarino"] as const).map(
    (slug): ChapterConfig => ({
      slug,
      prototypeHero: `${P}/pizzas/${slug}/hero-keyed.png`,
      atmosphere: ATMOS[slug],
      layers: [],
      placeholders: ["prototype hero (concept crop, not approved)", "no ingredient layers yet (batch 3–4)"],
    })
  ),
];


export const SHARED = {
  interior: `${P}/batch1-lowres/environments__pizzeria-interior-dusk.webp`,
  table: `${P}/batch1-lowres/environments__walnut-table-top.webp`,
  parchment: `${P}/batch1-lowres/textures__parchment.webp`,
  logo: `${P}/brand/logo-raster.png`,
  placeholders: ["pizzeria interior (low-res crop)", "walnut table (low-res crop)", "parchment (low-res crop)", "logo (raster, SVG pending)"],
};

export const chapterFor = (i: number) => CHAPTERS[Math.max(0, Math.min(CHAPTERS.length - 1, i))];
