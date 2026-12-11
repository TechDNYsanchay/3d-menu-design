import { create } from "zustand";

export type Room = "opening" | "chapters" | "after";
export type Crust = "classic" | "thin-crisp";
export type Size = "regular" | "large";

export interface ExperienceState {
  room: Room;
  chapter: number; // 0-based index into menu.pizzas
  fg: string; // text colour that reads on whatever is under the nav right now
  crust: Crust;
  size: Size;
  favourites: string[]; // pizza slugs
  reducedMotion: boolean;
  setScene: (s: { room: Room; chapter: number; fg: string }) => void;
  setCrust: (c: Crust) => void;
  setSize: (s: Size) => void;
  toggleFavourite: (slug: string) => void;
  setReducedMotion: (v: boolean) => void;
}

export const useExperience = create<ExperienceState>((set, get) => ({
  room: "opening",
  chapter: 0,
  fg: "#16120f",
  crust: "classic",
  size: "large",
  favourites: [],
  reducedMotion: false,
  setScene: (s) => {
    const c = get();
    if (c.room !== s.room || c.chapter !== s.chapter || c.fg !== s.fg) set(s);
  },
  setCrust: (crust) => set({ crust }),
  setSize: (size) => set({ size }),
  toggleFavourite: (slug) =>
    set((s) => ({ favourites: s.favourites.includes(slug) ? s.favourites.filter((x) => x !== slug) : [...s.favourites, slug] })),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
}));
