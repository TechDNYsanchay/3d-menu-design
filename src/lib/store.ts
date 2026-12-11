import { create } from "zustand";

export type Room = "opening" | "theatre" | "finale";
export type Crust = "classic" | "thin-crisp";
export type Size = "regular" | "large";
export type Quality = "high" | "medium" | "low";

export interface ExperienceState {
  room: Room;
  introDone: boolean;
  chapter: number; // 0-based index into menu.pizzas
  direction: 1 | -1;
  exploded: boolean;
  explode: number; // 0..1 timeline progress of the exploded view
  hovered: string | null; // layer id
  crust: Crust;
  size: Size;
  favourites: string[]; // pizza slugs
  scrollVelocity: number;
  quality: Quality;
  webgl: boolean;
  reducedMotion: boolean;
  chefTable: boolean;
  setRoom: (r: Room) => void;
  finishIntro: () => void;
  setChapter: (i: number) => void;
  setExploded: (v: boolean) => void;
  setExplode: (p: number) => void;
  setHovered: (id: string | null) => void;
  setCrust: (c: Crust) => void;
  setSize: (s: Size) => void;
  toggleFavourite: (slug: string) => void;
  setScrollVelocity: (v: number) => void;
  setCapabilities: (c: { quality: Quality; webgl: boolean; reducedMotion: boolean }) => void;
  toggleChefTable: () => void;
}

export const useExperience = create<ExperienceState>((set, get) => ({
  room: "opening",
  introDone: false,
  chapter: 0,
  direction: 1,
  exploded: false,
  explode: 0,
  hovered: null,
  crust: "classic",
  size: "large",
  favourites: [],
  scrollVelocity: 0,
  quality: "high",
  webgl: true,
  reducedMotion: false,
  chefTable: false,
  setRoom: (room) => get().room !== room && set({ room }),
  finishIntro: () => set({ introDone: true }),
  setChapter: (i) => {
    const prev = get().chapter;
    if (i === prev) return;
    set({ chapter: i, direction: i > prev ? 1 : -1, exploded: false, explode: 0, hovered: null });
  },
  setExploded: (exploded) => set({ exploded, hovered: null }),
  setExplode: (explode) => set({ explode: Math.min(1, Math.max(0, explode)) }),
  setHovered: (hovered) => set({ hovered }),
  setCrust: (crust) => set({ crust }),
  setSize: (size) => set({ size }),
  toggleFavourite: (slug) =>
    set((s) => ({ favourites: s.favourites.includes(slug) ? s.favourites.filter((x) => x !== slug) : [...s.favourites, slug] })),
  setScrollVelocity: (scrollVelocity) => set({ scrollVelocity }),
  setCapabilities: (c) => set(c),
  toggleChefTable: () => set((s) => ({ chefTable: !s.chefTable })),
}));
