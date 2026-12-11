# CREATIVE DIRECTION — SoBo Patty, The Art of Pizza

*Phase 1 deliverable: creative direction, moodboard, page architecture and animation strategy. The storyboard is in `EXPERIENCE_STORYBOARD.md`, the visual rules in `DESIGN_SYSTEM.md`, the ingredient audit in `INGREDIENT_VERIFICATION.md`.*

## 1. What we learned from the references

The three supplied videos are phone recordings of laptop screens, so they give direction rather than pixels.

| Reference | What it is | What we take | What we leave |
|---|---|---|---|
| `snapgram.io_ne41hq2o2f24.mp4` | A pizza site ("Pizza Mania"): one bold word per pizza, chapter counters `01 / 06`, floating ingredients, a colour change per chapter, a crust picker, "Good pizza takes good things" | The chapter structure with a counter; the pizza as the dominant subject with type behind it; ingredients that drift in space; a per-chapter atmosphere | Flat saturated red/green/mustard backgrounds, grotesque display type, the "card per pizza" feel |
| `snapgram.io_oxk8ew2nleil.mp4` | A ramen site ("Ramenverse"): a cinematic shopfront intro, a bowl as hero on a parchment-and-ink stage, chapters per bowl, a closing noodle-lift close-up | The cinematic walk-in opening; paper textures under editorial type; a food close-up as the finale (our "final bite") | Japanese motifs, falling petals |
| `snapgram.io_lhiav5t31txm.mp4` | A hand-drawn 3D portfolio you walk through, doors as navigation | Space as navigation: the site is three rooms, not pages; the camera moves you between them | The sketch style |

Shared qualities, all kept: immersive food environments, animated camera, bold editorial typography, seamless scene transitions, playful microinteractions, a site that feels directed.

The supplied `premium-concept-board.png` is a single generated illustration; it is a useful mood reference (warm light, leopard-spotted crusts, exploded layers, the cheese pull, the crust comparison, the half & half) and we treat it as a moodboard, not as assets.

## 2. The idea

**Every pizza has a story. Discover it, layer by layer.**

The site is one continuous space with three rooms. You arrive in a quiet pizzeria at dusk. You are led to a table where the eight pizzas are shown to you one at a time, each in its own light. Any pizza can be lifted apart into its layers and put back together. On the way out you pass the ingredient shelves and leave with a receipt of your favourites.

Proportion: 70% food storytelling (the pizza is the subject of every frame), 20% editorial (type, paper, hairlines), 10% play (the cutter cursor, ingredient gravity, the chef's table, the receipt).

## 3. Moodboard (in words, until batch 1 exists)

- **Light:** late-afternoon window light with the oven as a second, amber source. Nothing is lit flat.
- **Surfaces:** walnut with flour in the grain, hand-troweled cream plaster, ivory linen, terracotta, handmade porcelain, parchment.
- **The pizza:** a true Neapolitan sourdough with an irregular, leopard-spotted cornicione. It is always slightly imperfect and always the sharpest thing in frame.
- **Type:** a light Cormorant Garamond set enormous, partly hidden by the crust; small Manrope for everything functional; Caveat handwriting for the ingredient notes, like a chef's labels on the pass.
- **Colour:** parchment and espresso carry the site; terracotta, olive and gold appear only where the food brings them.
- **Camera:** 45° and low; never a flat product shot except the deliberate top-down of the exploded view.
- **Texture of time:** film grain, slow flicker, dust in the oven light. The site is calm. Nothing rushes.

## 4. Experience architecture

```
/                       The full experience (one scroll, one persistent canvas)
  ├─ #pizzeria          Room 1 · The Pizzeria — opening sequence (skippable)
  ├─ #theatre           Room 2 · The Pizza Theatre — 8 pinned chapters
  │    └─ /pizza/[slug] Deep link that opens the Theatre at that chapter
  ├─ #atelier           Room 3 · The Ingredient Atelier (exploded view lives inside each chapter; the Atelier is the cross-collection gallery)
  ├─ #crust             Two expressions. One dough.
  ├─ #size              Sizes + The perfect half
  ├─ #receipt           Your shortlist (menu receipt)
  └─ #finale            The final bite · "Good things take dough."
/menu                   Semantic HTML fallback: all eight pizzas, descriptions, crusts, sizes; no WebGL, no motion. Also the reduced-motion and no-WebGL destination.
```

Navigation is a thin top bar: wordmark left; "Pizzas · Ingredients · Crust · Your receipt" right; the chapter indicator appears in the Theatre. There is no hamburger menu on desktop; on mobile the same four links sit in a bottom sheet behind one "Menu" word.

State lives in one store (`experience`): `room`, `chapter`, `view` (`assembled | exploded`), `explode` (0–1), `crust`, `size`, `halfA/halfB`, `favourites[]`, `quality`, `reducedMotion`, `webgl`. URL hash mirrors `chapter` and `view` so every state is shareable.

## 5. Animation strategy

**One canvas, one controller.** A single React Three Fiber `<Canvas>` persists for the whole session. Rooms are not separate canvases; they are camera rigs and lighting presets that the `ExperienceController` tweens between with GSAP. Scroll is smoothed by Lenis and drives GSAP `ScrollTrigger` timelines; every scroll-driven animation is scrubbed so it reverses cleanly.

**The pizza is a stack of planes, honestly.** Until real ingredient meshes exist, each pizza is built from the shared top-down sprites (`ING-*`): a sourdough disc, a sauce disc, and individual topping sprites placed at data-defined positions on a horizontal plane. Each sprite is its own object, so each can rise, rotate, dim and be labelled. The baked hero (`*-02 top-down.png`) is cross-faded over the stack in the assembled state. Camera tilt gives true parallax between layers (a 2.5D effect, labelled as such in dev). When a `MDL-*` mesh is supplied the same component swaps in geometry; the animation code does not change because it drives an abstract `layers[]` array from `menu.json`, never file names.

**Rotation has three honest tiers.** A true mesh rotates 360°; a 36-frame turntable scrubs real frames; a single hero only tilts. The dev build shows which tier is active and the UI never offers a 360° gesture it cannot honour.

**Chapter transitions are camera moves.** Changing chapter is one 1.2 s timeline: the current pizza slides back along the table and fades, the backdrop texture and key light blend to the next atmosphere, the next pizza enters from the opposite side, the name wipes in behind it, and the counter rolls. Direction follows the input (scroll down / swipe left / →).

**The exploded view is a timeline with a scrubber.** "Discover the layers" tweens the camera to a three-quarter view and plays the explode timeline to 1; the "Assembled — Deconstructed" slider scrubs the same timeline; "Bring it all together" plays it back to 0 with a staggered settle. Hover/tap on a layer raises its progress a little, scales it 1.06 and dims the others.

**Assembly stories per pizza** (dough rotates in, sauce spreads, cheese descends, basil floats, oil drizzles, bake cross-fade) are the same timeline with per-pizza choreography defined in data: each layer has `enter: { from, delay, duration, ease }`. Only Burrata e Pesto, Quattro Formaggi and Diavola add a video texture for the moment that cannot be faked (tear, honey, drizzle).

**Ingredient gravity.** Six to ten small ingredient sprites float in the stage with slow drift, respond to scroll velocity (GSAP `quickTo`) and to pointer proximity. Mobile reduces them to three and disables pointer response.

**Quality tiers.** `quality` is set at boot from device memory, GPU renderer string, DPR and a 1 s benchmark: `high` (DPR ≤ 2, grain animated, particles on), `medium` (DPR 1.5, static grain), `low` (DPR 1, no particles, no video textures, sprites halved). No WebGL or `prefers-reduced-motion` → static posters with cross-fades, same content, same controls.

## 6. Stack

Next.js (App Router, TypeScript) · React · Three.js via React Three Fiber + Drei · GSAP + ScrollTrigger · Lenis · Motion (UI microinteractions) · Tailwind CSS with the design tokens as CSS variables · zustand for the experience store · `@use-gesture/react` for drag/swipe · Playwright for visual checks at 390, 768, 1440 and 1920 px. Versions are pinned at install time in Phase 3 to a tested compatible set.

## 7. Phases

1. **Creative discovery** — this document set. *Done.*
2. **First asset request** — batch 1 (Margherita Classica + shared environment). *Waiting on you.*
3. **Interactive prototype** — the Margherita chapter end to end with labelled temporary assets where batch 1 is still pending.
4. **Visual expansion** — seven more chapters, batches 3–4.
5. **Complete experience** — Atelier, crust, size, half & half, receipt, finale.
6. **Refinement** — performance, accessibility, device testing, handover notes.
