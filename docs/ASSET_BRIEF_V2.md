# ASSET BRIEF V2 — "Eight sets"

Prepared 11 Dec 2026. Supersedes `IMAGE_GENERATION_PROMPTS.md` and `VIDEO_GENERATION_PROMPTS.md` for anything not yet generated. Everything here follows the workbook descriptions only; nothing is invented. Items marked **PENDING** wait for the answers in `INGREDIENT_VERIFICATION.md`.

## 1. The direction

Look frames (mock-ups made from the existing Margherita hero so you can see the idea before generating anything): `docs/reference/lookframes/01-chapter-margherita.jpg` and `02-finale-macro.jpg`.

- **One idea.** Each of the eight pizzas is photographed on its own built set. The set fills the whole screen edge to edge, the pizza is the hero, and the name is set huge, in a heavy grotesk, over the empty side of the photograph. The site is the photography. The interface almost disappears.
- **What moves.** Scrolling through a chapter *builds* the pizza on the set: raw dough, sauce, cheese, toppings, the bake, the finish. That is the "exploded view" reborn as a real sequence of photographs scrubbed by scroll. Dragging turns the finished pizza through 72 photographed angles (an orbit video cut into frames). Ingredients and props from the set float around the pizza as cut-outs with parallax. Each chapter opens with a macro film still and closes on the next set sliding in.
- **Honesty.** The turntable is real photography of the same pizza from many angles, labelled "72 photographed angles". Nothing is described as a 3D model.
- **Type.** Bricolage Grotesque (heavy, wide) for names and one-line statements. Instrument Sans for everything else. Sentence case. No stamps, stickers or hairlines; the sets carry the character.
- **Colour.** No palette of our own. Every chapter takes its colour from its set photograph (listed below), and the interface over it is cream or ink, whichever reads.

### The eight sets

| # | Pizza | Set | Dominant colour |
|---|---|---|---|
| 01 | Margherita Classica | **Noon in Naples**: a slab of white Carrara marble in hard Mediterranean midday sun, crisp blue-tinted shadows, a few whole San Marzano tomatoes and a sprig of basil at the edge of frame, a faint dusting of flour | tomato red `#e63a2b` |
| 02 | Il Giardino | **Market garden**: a sun-faded green painted wooden market table, a wooden crate behind, whole peppers, an onion, a corn cob, a few mushrooms and olives in a dish, fresh morning light with soft shadows | garden green `#2f8f4e` |
| 03 | Quattro Formaggi | **The cheese room**: a dark warm cheese cellar, an aged oak board, a wedge of parmesan, a wooden honey dipper dripping Kokum Hot Honey, candle-warm light with deep shadows | honey gold `#e3a72f` |
| 04 | Zucca e Timo | **Harvest table**: rust-orange linen on a farmhouse table, two small whole pumpkins, a bunch of fresh thyme, low golden autumn sun from the side | pumpkin orange `#ec7a24` |
| 05 | Diavola Piccante | **The fire**: black slate in near darkness, scattered fresh red chillies and sliced jalapeños, a thin drift of smoke, a hot red-orange ember glow from the right and a cool rim light from the left | chilli red on black `#1a0f0e` |
| 06 | Funghi al Tartufo | **Forest floor**: a bed of moss and bark with a few fallen leaves, mixed mushrooms growing at the edge of frame, cool misty shade pierced by one warm beam of sunlight | deep forest `#2b3a26` |
| 07 | Burrata e Pesto | **The showpiece**: a pale blush-pink seamless studio sweep, cherry tomatoes on the vine and a basil bunch placed as props, bright glossy studio light, clean and glamorous like a perfume advert | blush and pesto green `#f3d9d2` |
| 08 | Patate e Rosmarino | **Roman evening**: worn terracotta tiles, a red-and-white checked napkin, a few small potatoes and sprigs of rosemary, golden-hour trattoria light | terracotta `#c3562e` |

## 2. How to generate

- **Tools.** Stills: any photoreal image model (the hero of each pizza is the reference image for everything else about that pizza). Build stages: an image *editing* model that keeps the rest of the frame identical ("add X, change nothing else"). Turntables, build films and loops: an image-to-video model fed the approved still as the first frame. Higgsfield works for all three.
- **Consistency is everything.** Approve the Margherita hero first. Then every other asset for the Margherita is made *from* that hero (edit or image-to-video), never from a fresh text prompt. Repeat per pizza.
- **Sizes.** Stills 3840×2160 (landscape) or 2160×3840 (portrait) or 2048×2048 (square). Video 1920×1080 or 1080×1920, 24 fps, 6 to 10 s, no audio. Deliver the largest the tool gives; we downscale.
- **Cut-outs.** Generate on flat pure white with no cast shadow. Deliver PNG with real alpha, no fringe. Shadows are added in code.
- **Naming.** Use the IDs below as file names, in the folders given. Send one ZIP per batch.
- **Reject and regenerate** if you see: meat of any kind, text or logos, a second pizza, a perfectly round machine crust, a thick American crust, toppings that are not in the prompt, or a different pizza than the previous stage.

### Master style (prefix of every pizza prompt)

```
Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 90 mm lens, f/5.6, ISO 100. Neapolitan-style sourdough pizza, 12-inch: puffy irregular cornicione with leopard-spotted charred blistering, airy pockets, thin supple centre, a little flour on the underside. Real, slightly imperfect, hand-made. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people unless the prompt says so. Pure vegetarian: absolutely no meat of any kind.
```

### Negative prompt (every image)

```
cartoon, illustration, 3D render, CGI, plastic, waxy cheese, oversaturated, neon, HDR, lens flare, pepperoni, salami, ham, chicken, bacon, meat, egg, anchovy, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly round machine crust, square pizza, blurry, deformed, merged toppings, stock-photo look, cutlery, hands
```


# BATCH A — prove the look

Everything below is one pizza plus the shared pieces. When these are approved, the remaining seven sets follow the same recipe and will match.


## A · 01 Margherita Classica — set "Noon in Naples"

Folder: `public/assets/pizzas/margherita-classica/`

### SET-01-hero · `set-hero.webp` · 3840×2160
The chapter opener. Approve this first, then make everything else for this pizza from it.
```
Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 90 mm lens, f/5.6, ISO 100. Neapolitan-style sourdough pizza, 12-inch: puffy irregular cornicione with leopard-spotted charred blistering, airy pockets, thin supple centre, a little flour on the underside. Real, slightly imperfect, hand-made. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people unless the prompt says so. Pure vegetarian: absolutely no meat of any kind. The pizza: San Marzano tomato sauce, torn fior di latte in soft white pools, hand-torn fresh basil, a glistening finish of extra virgin olive oil and rosemary oil. Scene: a slab of white Carrara marble in hard Mediterranean midday sun, crisp blue-tinted shadows, a few whole San Marzano tomatoes and a sprig of basil at the edge of frame, a faint dusting of flour. Camera at 35° elevation, the pizza placed in the right half of the frame, the left half of the frame left as calm empty set for typography. Shadows soft and natural to the light described.
```

### SET-01-hero-portrait · `set-hero-portrait.webp` · 2160×3840
Phones. Same set, same pizza, same light.
```
Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 90 mm lens, f/5.6, ISO 100. Neapolitan-style sourdough pizza, 12-inch: puffy irregular cornicione with leopard-spotted charred blistering, airy pockets, thin supple centre, a little flour on the underside. Real, slightly imperfect, hand-made. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people unless the prompt says so. Pure vegetarian: absolutely no meat of any kind. The pizza: San Marzano tomato sauce, torn fior di latte in soft white pools, hand-torn fresh basil, a glistening finish of extra virgin olive oil and rosemary oil. Scene: a slab of white Carrara marble in hard Mediterranean midday sun, crisp blue-tinted shadows, a few whole San Marzano tomatoes and a sprig of basil at the edge of frame, a faint dusting of flour. Camera at 35° elevation, portrait framing, the pizza in the lower half of the frame, the upper half left as calm empty set for typography. Shadows soft and natural to the light described.
```

### SET-01-empty · `set-empty.webp` · 3840×2160
The set with no pizza, for the build sequence and transitions. Make it by editing the hero: remove the pizza, keep everything else identical.
```
Edit this image: remove the pizza completely and reconstruct the a slab of white Carrara marble in hard Mediterranean midday sun where it was. Keep the camera, light, props and colour exactly the same. No pizza, no plate, no text.
```

### BUILD-01 · `build-01.webp` … `build-07.webp` · 2048×2048 each
Top-down, camera locked exactly overhead, every stage the SAME pizza. Make stage 01 from a prompt, then every following stage by *editing* the previous one.

- `build-01.webp`
  ```
  Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 50 mm lens, f/5.6, ISO 100. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people. Top-down, camera exactly overhead. A raw stretched 12-inch sourdough dough disc on a floured wooden peel on a slab of white Carrara marble in hard Mediterranean midday sun, crisp blue-tinted shadows, a few whole San Marzano tomatoes and a sprig of basil at the edge of frame, a faint dusting of flour. Soft bubbles in the dough, flour dusting, no toppings at all.
  ```
- `build-02.webp`
  ```
  Edit this image: add a thin even layer of San Marzano tomato sauce spread with the back of a spoon. Keep the dough, peel, camera, light and everything else exactly the same.
  ```
- `build-03.webp`
  ```
  Edit this image: add torn pieces of fior di latte placed in loose pools. Keep the dough, peel, camera, light and everything else exactly the same.
  ```
- `build-04.webp`
  ```
  Edit this image: the pizza has now been baked in a wood-fired oven: the cornicione has risen into a puffy, leopard-spotted, blistered crust, the cheese has melted and the toppings have softened. Still on the peel, still exactly the same camera and light. Nothing added.
  ```
- `build-05.webp`
  ```
  Edit this image: add hand-torn fresh basil leaves scattered on top. Keep everything else exactly the same.
  ```
- `build-06.webp`
  ```
  Edit this image: add a glistening drizzle of extra virgin olive oil and rosemary oil. Keep everything else exactly the same.
  ```

### TURN-01 · `turntable.mp4` · 1920×1080 · 8 s · image-to-video from SET-01-hero
We cut this into 72 frames for drag-to-turn.
```
The pizza stays perfectly still. The camera orbits one full 360° revolution clockwise around the pizza at a constant distance and a constant 35° elevation, constant speed, ending exactly on the starting frame. The set, light and props do not change. No zoom, no cuts, no added objects.
```

### FILM-01 · `build-film.mp4` · 1920×1080 · 10 s · image-to-video from build-01 (optional, if the stills work we may not need it)
```
Locked overhead camera. A pizzaiolo's hands (no face) build the pizza in real time: a thin even layer of San Marzano tomato sauce spread with the back of a spoon, then torn pieces of fior di latte placed in loose pools. The dough and peel never move. Natural speed, no cuts.
```

### MACRO-01 · `macro.webp` · 3840×2160
The chapter's opening frame. One detail fills the frame.
```
Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 90 mm lens, f/5.6, ISO 100. Neapolitan-style sourdough pizza, 12-inch: puffy irregular cornicione with leopard-spotted charred blistering, airy pockets, thin supple centre, a little flour on the underside. Real, slightly imperfect, hand-made. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people unless the prompt says so. Pure vegetarian: absolutely no meat of any kind. Extreme macro, 100 mm, shallow depth of field, 30° elevation, of the finished Margherita Classica: San Marzano tomato sauce, torn fior di latte in soft white pools, hand-torn fresh basil, a glistening finish of extra virgin olive oil and rosemary oil. The most beautiful 10 cm of the pizza fills the frame: blistered crust edge in the foreground, toppings glistening behind. Light of the "Noon in Naples" set: a faint dusting of flour.
```

### PROPS-01 · `prop-01.png` … · cut-outs · 2048×2048 each
The set's props, cut out, to float around the pizza.

- `prop-01.png`
  ```
  Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. whole San Marzano tomato, photographed at a slight 20° angle rather than flat, natural colour, nothing else in frame.
  ```
- `prop-02.png`
  ```
  Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. basil sprig, photographed at a slight 20° angle rather than flat, natural colour, nothing else in frame.
  ```
- `prop-03.png`
  ```
  Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. small pool of extra virgin olive oil in a ceramic dish, photographed at a slight 20° angle rather than flat, natural colour, nothing else in frame.
  ```


## A · Shared

Folder: `public/assets/shared/`

### OPEN-01 · `opening-film.mp4` · 1920×1080 · 10 s · text-to-video
```
Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 90 mm lens, f/5.6, ISO 100. Neapolitan-style sourdough pizza, 12-inch: puffy irregular cornicione with leopard-spotted charred blistering, airy pockets, thin supple centre, a little flour on the underside. Real, slightly imperfect, hand-made. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people unless the prompt says so. Pure vegetarian: absolutely no meat of any kind. Cinematic, locked tripod, 35 mm. A pizzaiolo's floured hands (no face) stretch a ball of sourdough into a disc on the white Carrara marble of the "Noon in Naples" set, in hard midday sun. A soft cloud of flour rises and drifts through the light. Natural speed, no cuts, no text.
```

### OPEN-01P · `opening-film-portrait.mp4` · 1080×1920 · 10 s
```
Same as OPEN-01, portrait framing, hands and dough in the lower two thirds.
```

### FIN-01 · `final-bite.mp4` · 1920×1080 · 8 s · image-to-video from MACRO-01
```
Locked camera. One slice of the Margherita is lifted slowly out of the pizza by a hand entering from the right (no face); the fior di latte stretches in long strings, a basil leaf trembles, oil glistens. Slow, natural, no cuts.
```

### FIN-02 · `final-still.webp` · 3840×2160
```
Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 90 mm lens, f/5.6, ISO 100. Neapolitan-style sourdough pizza, 12-inch: puffy irregular cornicione with leopard-spotted charred blistering, airy pockets, thin supple centre, a little flour on the underside. Real, slightly imperfect, hand-made. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people unless the prompt says so. Pure vegetarian: absolutely no meat of any kind. The Margherita with one slice lifted away, cheese stretching between slice and pizza, on the "Noon in Naples" set, 20° elevation, 90 mm, the lifted slice sharp and the rest soft.
```

### CRUST-01 · `crust-classic-section.webp` · 3840×2160 · side profile
```
Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 90 mm lens, f/5.6, ISO 100. Neapolitan-style sourdough pizza, 12-inch: puffy irregular cornicione with leopard-spotted charred blistering, airy pockets, thin supple centre, a little flour on the underside. Real, slightly imperfect, hand-made. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people unless the prompt says so. Pure vegetarian: absolutely no meat of any kind. True side profile, 0° elevation, 100 mm macro: a cut cross-section of the Classic sourdough crust held up against the white marble set: tall airy open crumb, thin blistered skin, the thin centre of the pizza trailing to the right. No toppings described beyond San Marzano sauce and melted fior di latte.
```

### CRUST-02 · `crust-thin-section.webp` · 3840×2160 · side profile
```
Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 90 mm lens, f/5.6, ISO 100. Neapolitan-style sourdough pizza, 12-inch: puffy irregular cornicione with leopard-spotted charred blistering, airy pockets, thin supple centre, a little flour on the underside. Real, slightly imperfect, hand-made. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people unless the prompt says so. Pure vegetarian: absolutely no meat of any kind. True side profile, 0° elevation, 100 mm macro: a cut cross-section of the Thin & Crisp crust (a lighter dough ball rolled flat and docked) against the white marble set: flat, crisp, fine even crumb, crackled surface, the same San Marzano sauce and melted fior di latte on top.
```

### CRUST-03 · `two-doughs.webp` · 3840×2160
```
Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 90 mm lens, f/5.6, ISO 100. Neapolitan-style sourdough pizza, 12-inch: puffy irregular cornicione with leopard-spotted charred blistering, airy pockets, thin supple centre, a little flour on the underside. Real, slightly imperfect, hand-made. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people unless the prompt says so. Pure vegetarian: absolutely no meat of any kind. Top-down on the white marble set: two raw dough discs side by side on a floured peel, the left one hand-stretched with a thick puffy rim (Classic), the right one rolled flat and docked with a pattern of small holes (Thin & Crisp). Flour, hard sunlight, nothing else.
```

### HALF-01 · `perfect-half.webp` · 2048×2048 · top-down
```
Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 90 mm lens, f/5.6, ISO 100. Neapolitan-style sourdough pizza, 12-inch: puffy irregular cornicione with leopard-spotted charred blistering, airy pockets, thin supple centre, a little flour on the underside. Real, slightly imperfect, hand-made. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people unless the prompt says so. Pure vegetarian: absolutely no meat of any kind. Top-down, camera exactly overhead: one 12-inch Large pizza whose left half is a Margherita Classica (San Marzano tomato sauce, torn fior di latte, hand-torn basil, olive oil) and whose right half is a Burrata e Pesto (basil pesto base, mozzarella, halved cherry tomatoes, a whole burrata torn open at the centre of that half). A clean straight seam down the middle. On the white marble set in hard sunlight.
```

### FLOUR-01 · `flour-burst.mp4` · 1920×1080 · 4 s · on black
```
Slow-motion cloud of white flour thrown into a beam of sunlight against a pure black background, drifting and settling. No hands, no objects, no text.
```

### OVEN-01 · `oven-loop.mp4` · 1920×1080 · 10 s · seamless loop
```
A wood-fired pizza oven mouth, embers and small flames at the back, heat shimmer, no pizza inside, camera locked, framed so the fire sits in the right third. Loops seamlessly.
```

### BRAND-01 · `logo.svg` · vector, from the client
```
Not generated. The approved SoBo Patty logo as SVG, plus any brand colours or type you already use.
```


## A · Shared ingredient cut-outs for the Margherita

Folder: `public/assets/ingredients/`. One image per ingredient on pure white, no shadow, overhead. We cut the pieces apart; they float around the pizza and build the layer view.

### ING-sauce-san-marzano · `sauce-san-marzano.png` · 2048×2048
```
Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. a 12-inch disc of San Marzano tomato sauce spread on nothing, as if lifted off the pizza: rustic, slightly uneven edge, small tomato pieces visible.
```

### ING-fior-di-latte · `fior-di-latte.png` · 2048×2048
```
Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. eight torn pieces of fior di latte, raw, each 3 to 5 cm, arranged apart on the white.
```

### ING-basil · `basil.png` · 2048×2048
```
Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. eight hand-torn fresh basil leaves of different sizes arranged apart.
```

### ING-extra-virgin-olive-oil · `extra-virgin-olive-oil.png` · 2048×2048
```
Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. a loose, glossy drizzle of extra virgin olive oil as a thin ribbon on the white, about 20 cm long.
```

### ING-olio-al-rosmarino · `olio-al-rosmarino.png` · 2048×2048
```
Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. a thin ribbon drizzle of pale green rosemary oil with a few rosemary needles, about 20 cm long.
```


# BATCH B — the other seven sets

Same recipe as Batch A, one section per pizza. Generate in this order: Burrata e Pesto and Quattro Formaggi first (the two showpieces), then Zucca e Timo and Patate e Rosmarino, then Il Giardino, then Diavola Piccante and Funghi al Tartufo once their questions are answered.


## B · 07 Burrata e Pesto — set "The showpiece"

Folder: `public/assets/pizzas/burrata-e-pesto/`

### SET-07-hero · `set-hero.webp` · 3840×2160
The chapter opener. Approve this first, then make everything else for this pizza from it.
```
Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 90 mm lens, f/5.6, ISO 100. Neapolitan-style sourdough pizza, 12-inch: puffy irregular cornicione with leopard-spotted charred blistering, airy pockets, thin supple centre, a little flour on the underside. Real, slightly imperfect, hand-made. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people unless the prompt says so. Pure vegetarian: absolutely no meat of any kind. The pizza: a basil pesto base, mozzarella, halved cherry tomatoes, and one whole burrata torn open in the centre after the bake, cream spilling out. Scene: a pale blush-pink seamless studio sweep, cherry tomatoes on the vine and a basil bunch placed as props, bright glossy studio light, clean and glamorous like a perfume advert. Camera at 35° elevation, the pizza placed in the right half of the frame, the left half of the frame left as calm empty set for typography. Shadows soft and natural to the light described.
```

### SET-07-hero-portrait · `set-hero-portrait.webp` · 2160×3840
Phones. Same set, same pizza, same light.
```
Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 90 mm lens, f/5.6, ISO 100. Neapolitan-style sourdough pizza, 12-inch: puffy irregular cornicione with leopard-spotted charred blistering, airy pockets, thin supple centre, a little flour on the underside. Real, slightly imperfect, hand-made. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people unless the prompt says so. Pure vegetarian: absolutely no meat of any kind. The pizza: a basil pesto base, mozzarella, halved cherry tomatoes, and one whole burrata torn open in the centre after the bake, cream spilling out. Scene: a pale blush-pink seamless studio sweep, cherry tomatoes on the vine and a basil bunch placed as props, bright glossy studio light, clean and glamorous like a perfume advert. Camera at 35° elevation, portrait framing, the pizza in the lower half of the frame, the upper half left as calm empty set for typography. Shadows soft and natural to the light described.
```

### SET-07-empty · `set-empty.webp` · 3840×2160
The set with no pizza, for the build sequence and transitions. Make it by editing the hero: remove the pizza, keep everything else identical.
```
Edit this image: remove the pizza completely and reconstruct the a pale blush-pink seamless studio sweep where it was. Keep the camera, light, props and colour exactly the same. No pizza, no plate, no text.
```

### BUILD-07 · `build-01.webp` … `build-06.webp` · 2048×2048 each
Top-down, camera locked exactly overhead, every stage the SAME pizza. Make stage 01 from a prompt, then every following stage by *editing* the previous one.

- `build-01.webp`
  ```
  Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 50 mm lens, f/5.6, ISO 100. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people. Top-down, camera exactly overhead. A raw stretched 12-inch sourdough dough disc on a floured wooden peel on a pale blush-pink seamless studio sweep, cherry tomatoes on the vine and a basil bunch placed as props, bright glossy studio light, clean and glamorous like a perfume advert. Soft bubbles in the dough, flour dusting, no toppings at all.
  ```
- `build-02.webp`
  ```
  Edit this image: add a thin layer of green basil pesto. Keep the dough, peel, camera, light and everything else exactly the same.
  ```
- `build-03.webp`
  ```
  Edit this image: add shredded mozzarella and halved cherry tomatoes scattered evenly. Keep the dough, peel, camera, light and everything else exactly the same.
  ```
- `build-04.webp`
  ```
  Edit this image: the pizza has now been baked in a wood-fired oven: the cornicione has risen into a puffy, leopard-spotted, blistered crust, the cheese has melted and the toppings have softened. Still on the peel, still exactly the same camera and light. Nothing added.
  ```
- `build-05.webp`
  ```
  Edit this image: add one whole burrata placed in the centre of the baked pizza and torn open, creamy stracciatella spilling out. Keep everything else exactly the same.
  ```

### TURN-07 · `turntable.mp4` · 1920×1080 · 8 s · image-to-video from SET-07-hero
We cut this into 72 frames for drag-to-turn.
```
The pizza stays perfectly still. The camera orbits one full 360° revolution clockwise around the pizza at a constant distance and a constant 35° elevation, constant speed, ending exactly on the starting frame. The set, light and props do not change. No zoom, no cuts, no added objects.
```

### FILM-07 · `build-film.mp4` · 1920×1080 · 10 s · image-to-video from build-01 (optional, if the stills work we may not need it)
```
Locked overhead camera. A pizzaiolo's hands (no face) build the pizza in real time: a thin layer of green basil pesto, then shredded mozzarella and halved cherry tomatoes scattered evenly. The dough and peel never move. Natural speed, no cuts.
```

### MACRO-07 · `macro.webp` · 3840×2160
The chapter's opening frame. One detail fills the frame.
```
Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 90 mm lens, f/5.6, ISO 100. Neapolitan-style sourdough pizza, 12-inch: puffy irregular cornicione with leopard-spotted charred blistering, airy pockets, thin supple centre, a little flour on the underside. Real, slightly imperfect, hand-made. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people unless the prompt says so. Pure vegetarian: absolutely no meat of any kind. Extreme macro, 100 mm, shallow depth of field, 30° elevation, of the finished Burrata e Pesto: a basil pesto base, mozzarella, halved cherry tomatoes, and one whole burrata torn open in the centre after the bake, cream spilling out. The most beautiful 10 cm of the pizza fills the frame: blistered crust edge in the foreground, toppings glistening behind. Light of the "The showpiece" set: clean and glamorous like a perfume advert.
```

### PROPS-07 · `prop-01.png` … · cut-outs · 2048×2048 each
The set's props, cut out, to float around the pizza.

- `prop-01.png`
  ```
  Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. cherry tomatoes on the vine, photographed at a slight 20° angle rather than flat, natural colour, nothing else in frame.
  ```
- `prop-02.png`
  ```
  Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. basil bunch, photographed at a slight 20° angle rather than flat, natural colour, nothing else in frame.
  ```
- `prop-03.png`
  ```
  Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. whole burrata on a plate, photographed at a slight 20° angle rather than flat, natural colour, nothing else in frame.
  ```


## B · 03 Quattro Formaggi — set "The cheese room"

Folder: `public/assets/pizzas/quattro-formaggi/`

### SET-03-hero · `set-hero.webp` · 3840×2160
The chapter opener. Approve this first, then make everything else for this pizza from it.
```
Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 90 mm lens, f/5.6, ISO 100. Neapolitan-style sourdough pizza, 12-inch: puffy irregular cornicione with leopard-spotted charred blistering, airy pockets, thin supple centre, a little flour on the underside. Real, slightly imperfect, hand-made. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people unless the prompt says so. Pure vegetarian: absolutely no meat of any kind. The pizza: a white garlic-cream base, mozzarella, cheddar, parmesan and torn burrata, finished after the bake with a swirl of Kokum Hot Honey. Scene: a dark warm cheese cellar, an aged oak board, a wedge of parmesan, a wooden honey dipper dripping Kokum Hot Honey, candle-warm light with deep shadows. Camera at 35° elevation, the pizza placed in the right half of the frame, the left half of the frame left as calm empty set for typography. Shadows soft and natural to the light described.
```

### SET-03-hero-portrait · `set-hero-portrait.webp` · 2160×3840
Phones. Same set, same pizza, same light.
```
Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 90 mm lens, f/5.6, ISO 100. Neapolitan-style sourdough pizza, 12-inch: puffy irregular cornicione with leopard-spotted charred blistering, airy pockets, thin supple centre, a little flour on the underside. Real, slightly imperfect, hand-made. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people unless the prompt says so. Pure vegetarian: absolutely no meat of any kind. The pizza: a white garlic-cream base, mozzarella, cheddar, parmesan and torn burrata, finished after the bake with a swirl of Kokum Hot Honey. Scene: a dark warm cheese cellar, an aged oak board, a wedge of parmesan, a wooden honey dipper dripping Kokum Hot Honey, candle-warm light with deep shadows. Camera at 35° elevation, portrait framing, the pizza in the lower half of the frame, the upper half left as calm empty set for typography. Shadows soft and natural to the light described.
```

### SET-03-empty · `set-empty.webp` · 3840×2160
The set with no pizza, for the build sequence and transitions. Make it by editing the hero: remove the pizza, keep everything else identical.
```
Edit this image: remove the pizza completely and reconstruct the a dark warm cheese cellar where it was. Keep the camera, light, props and colour exactly the same. No pizza, no plate, no text.
```

### BUILD-03 · `build-01.webp` … `build-07.webp` · 2048×2048 each
Top-down, camera locked exactly overhead, every stage the SAME pizza. Make stage 01 from a prompt, then every following stage by *editing* the previous one.

- `build-01.webp`
  ```
  Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 50 mm lens, f/5.6, ISO 100. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people. Top-down, camera exactly overhead. A raw stretched 12-inch sourdough dough disc on a floured wooden peel on a dark warm cheese cellar, an aged oak board, a wedge of parmesan, a wooden honey dipper dripping Kokum Hot Honey, candle-warm light with deep shadows. Soft bubbles in the dough, flour dusting, no toppings at all.
  ```
- `build-02.webp`
  ```
  Edit this image: add a thin layer of white garlic cream. Keep the dough, peel, camera, light and everything else exactly the same.
  ```
- `build-03.webp`
  ```
  Edit this image: add shredded mozzarella, grated cheddar and shaved parmesan, each visible. Keep the dough, peel, camera, light and everything else exactly the same.
  ```
- `build-04.webp`
  ```
  Edit this image: the pizza has now been baked in a wood-fired oven: the cornicione has risen into a puffy, leopard-spotted, blistered crust, the cheese has melted and the toppings have softened. Still on the peel, still exactly the same camera and light. Nothing added.
  ```
- `build-05.webp`
  ```
  Edit this image: add torn burrata pieces placed on the baked pizza. Keep everything else exactly the same.
  ```
- `build-06.webp`
  ```
  Edit this image: add a swirl of amber Kokum Hot Honey drizzled over the top. Keep everything else exactly the same.
  ```

### TURN-03 · `turntable.mp4` · 1920×1080 · 8 s · image-to-video from SET-03-hero
We cut this into 72 frames for drag-to-turn.
```
The pizza stays perfectly still. The camera orbits one full 360° revolution clockwise around the pizza at a constant distance and a constant 35° elevation, constant speed, ending exactly on the starting frame. The set, light and props do not change. No zoom, no cuts, no added objects.
```

### FILM-03 · `build-film.mp4` · 1920×1080 · 10 s · image-to-video from build-01 (optional, if the stills work we may not need it)
```
Locked overhead camera. A pizzaiolo's hands (no face) build the pizza in real time: a thin layer of white garlic cream, then shredded mozzarella, grated cheddar and shaved parmesan, each visible. The dough and peel never move. Natural speed, no cuts.
```

### MACRO-03 · `macro.webp` · 3840×2160
The chapter's opening frame. One detail fills the frame.
```
Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 90 mm lens, f/5.6, ISO 100. Neapolitan-style sourdough pizza, 12-inch: puffy irregular cornicione with leopard-spotted charred blistering, airy pockets, thin supple centre, a little flour on the underside. Real, slightly imperfect, hand-made. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people unless the prompt says so. Pure vegetarian: absolutely no meat of any kind. Extreme macro, 100 mm, shallow depth of field, 30° elevation, of the finished Quattro Formaggi: a white garlic-cream base, mozzarella, cheddar, parmesan and torn burrata, finished after the bake with a swirl of Kokum Hot Honey. The most beautiful 10 cm of the pizza fills the frame: blistered crust edge in the foreground, toppings glistening behind. Light of the "The cheese room" set: candle-warm light with deep shadows.
```

### PROPS-03 · `prop-01.png` … · cut-outs · 2048×2048 each
The set's props, cut out, to float around the pizza.

- `prop-01.png`
  ```
  Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. wedge of parmesan, photographed at a slight 20° angle rather than flat, natural colour, nothing else in frame.
  ```
- `prop-02.png`
  ```
  Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. honey dipper with dripping hot honey, photographed at a slight 20° angle rather than flat, natural colour, nothing else in frame.
  ```
- `prop-03.png`
  ```
  Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. whole burrata on a plate, photographed at a slight 20° angle rather than flat, natural colour, nothing else in frame.
  ```


## B · 04 Zucca e Timo — set "Harvest table"

Folder: `public/assets/pizzas/zucca-e-timo/`

### SET-04-hero · `set-hero.webp` · 3840×2160
The chapter opener. Approve this first, then make everything else for this pizza from it.
```
Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 90 mm lens, f/5.6, ISO 100. Neapolitan-style sourdough pizza, 12-inch: puffy irregular cornicione with leopard-spotted charred blistering, airy pockets, thin supple centre, a little flour on the underside. Real, slightly imperfect, hand-made. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people unless the prompt says so. Pure vegetarian: absolutely no meat of any kind. The pizza: a white garlic-cream base, mozzarella and parmesan, chunks of roasted pumpkin, caramelised onion, finished with thyme oil. Scene: rust-orange linen on a farmhouse table, two small whole pumpkins, a bunch of fresh thyme, low golden autumn sun from the side. Camera at 35° elevation, the pizza placed in the right half of the frame, the left half of the frame left as calm empty set for typography. Shadows soft and natural to the light described.
```

### SET-04-hero-portrait · `set-hero-portrait.webp` · 2160×3840
Phones. Same set, same pizza, same light.
```
Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 90 mm lens, f/5.6, ISO 100. Neapolitan-style sourdough pizza, 12-inch: puffy irregular cornicione with leopard-spotted charred blistering, airy pockets, thin supple centre, a little flour on the underside. Real, slightly imperfect, hand-made. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people unless the prompt says so. Pure vegetarian: absolutely no meat of any kind. The pizza: a white garlic-cream base, mozzarella and parmesan, chunks of roasted pumpkin, caramelised onion, finished with thyme oil. Scene: rust-orange linen on a farmhouse table, two small whole pumpkins, a bunch of fresh thyme, low golden autumn sun from the side. Camera at 35° elevation, portrait framing, the pizza in the lower half of the frame, the upper half left as calm empty set for typography. Shadows soft and natural to the light described.
```

### SET-04-empty · `set-empty.webp` · 3840×2160
The set with no pizza, for the build sequence and transitions. Make it by editing the hero: remove the pizza, keep everything else identical.
```
Edit this image: remove the pizza completely and reconstruct the rust-orange linen on a farmhouse table where it was. Keep the camera, light, props and colour exactly the same. No pizza, no plate, no text.
```

### BUILD-04 · `build-01.webp` … `build-07.webp` · 2048×2048 each
Top-down, camera locked exactly overhead, every stage the SAME pizza. Make stage 01 from a prompt, then every following stage by *editing* the previous one.

- `build-01.webp`
  ```
  Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 50 mm lens, f/5.6, ISO 100. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people. Top-down, camera exactly overhead. A raw stretched 12-inch sourdough dough disc on a floured wooden peel on rust-orange linen on a farmhouse table, two small whole pumpkins, a bunch of fresh thyme, low golden autumn sun from the side. Soft bubbles in the dough, flour dusting, no toppings at all.
  ```
- `build-02.webp`
  ```
  Edit this image: add a thin layer of white garlic cream. Keep the dough, peel, camera, light and everything else exactly the same.
  ```
- `build-03.webp`
  ```
  Edit this image: add shredded mozzarella and shaved parmesan. Keep the dough, peel, camera, light and everything else exactly the same.
  ```
- `build-04.webp`
  ```
  Edit this image: add chunks of roasted pumpkin and strands of caramelised onion scattered evenly. Keep the dough, peel, camera, light and everything else exactly the same.
  ```
- `build-05.webp`
  ```
  Edit this image: the pizza has now been baked in a wood-fired oven: the cornicione has risen into a puffy, leopard-spotted, blistered crust, the cheese has melted and the toppings have softened. Still on the peel, still exactly the same camera and light. Nothing added.
  ```
- `build-06.webp`
  ```
  Edit this image: add a drizzle of thyme oil and a few thyme leaves. Keep everything else exactly the same.
  ```

### TURN-04 · `turntable.mp4` · 1920×1080 · 8 s · image-to-video from SET-04-hero
We cut this into 72 frames for drag-to-turn.
```
The pizza stays perfectly still. The camera orbits one full 360° revolution clockwise around the pizza at a constant distance and a constant 35° elevation, constant speed, ending exactly on the starting frame. The set, light and props do not change. No zoom, no cuts, no added objects.
```

### FILM-04 · `build-film.mp4` · 1920×1080 · 10 s · image-to-video from build-01 (optional, if the stills work we may not need it)
```
Locked overhead camera. A pizzaiolo's hands (no face) build the pizza in real time: a thin layer of white garlic cream, then shredded mozzarella and shaved parmesan, then chunks of roasted pumpkin and strands of caramelised onion scattered evenly. The dough and peel never move. Natural speed, no cuts.
```

### MACRO-04 · `macro.webp` · 3840×2160
The chapter's opening frame. One detail fills the frame.
```
Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 90 mm lens, f/5.6, ISO 100. Neapolitan-style sourdough pizza, 12-inch: puffy irregular cornicione with leopard-spotted charred blistering, airy pockets, thin supple centre, a little flour on the underside. Real, slightly imperfect, hand-made. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people unless the prompt says so. Pure vegetarian: absolutely no meat of any kind. Extreme macro, 100 mm, shallow depth of field, 30° elevation, of the finished Zucca e Timo: a white garlic-cream base, mozzarella and parmesan, chunks of roasted pumpkin, caramelised onion, finished with thyme oil. The most beautiful 10 cm of the pizza fills the frame: blistered crust edge in the foreground, toppings glistening behind. Light of the "Harvest table" set: low golden autumn sun from the side.
```

### PROPS-04 · `prop-01.png` … · cut-outs · 2048×2048 each
The set's props, cut out, to float around the pizza.

- `prop-01.png`
  ```
  Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. small whole pumpkin, photographed at a slight 20° angle rather than flat, natural colour, nothing else in frame.
  ```
- `prop-02.png`
  ```
  Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. bunch of thyme, photographed at a slight 20° angle rather than flat, natural colour, nothing else in frame.
  ```
- `prop-03.png`
  ```
  Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. a few roasted pumpkin chunks, photographed at a slight 20° angle rather than flat, natural colour, nothing else in frame.
  ```


## B · 08 Patate e Rosmarino — set "Roman evening"

Folder: `public/assets/pizzas/patate-e-rosmarino/`

### SET-08-hero · `set-hero.webp` · 3840×2160
The chapter opener. Approve this first, then make everything else for this pizza from it.
```
Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 90 mm lens, f/5.6, ISO 100. Neapolitan-style sourdough pizza, 12-inch: puffy irregular cornicione with leopard-spotted charred blistering, airy pockets, thin supple centre, a little flour on the underside. Real, slightly imperfect, hand-made. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people unless the prompt says so. Pure vegetarian: absolutely no meat of any kind. The pizza: a white garlic-cream base, mozzarella and parmesan, overlapping paper-thin potato slices, finished with rosemary oil. Scene: worn terracotta tiles, a red-and-white checked napkin, a few small potatoes and sprigs of rosemary, golden-hour trattoria light. Camera at 35° elevation, the pizza placed in the right half of the frame, the left half of the frame left as calm empty set for typography. Shadows soft and natural to the light described.
```

### SET-08-hero-portrait · `set-hero-portrait.webp` · 2160×3840
Phones. Same set, same pizza, same light.
```
Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 90 mm lens, f/5.6, ISO 100. Neapolitan-style sourdough pizza, 12-inch: puffy irregular cornicione with leopard-spotted charred blistering, airy pockets, thin supple centre, a little flour on the underside. Real, slightly imperfect, hand-made. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people unless the prompt says so. Pure vegetarian: absolutely no meat of any kind. The pizza: a white garlic-cream base, mozzarella and parmesan, overlapping paper-thin potato slices, finished with rosemary oil. Scene: worn terracotta tiles, a red-and-white checked napkin, a few small potatoes and sprigs of rosemary, golden-hour trattoria light. Camera at 35° elevation, portrait framing, the pizza in the lower half of the frame, the upper half left as calm empty set for typography. Shadows soft and natural to the light described.
```

### SET-08-empty · `set-empty.webp` · 3840×2160
The set with no pizza, for the build sequence and transitions. Make it by editing the hero: remove the pizza, keep everything else identical.
```
Edit this image: remove the pizza completely and reconstruct the worn terracotta tiles where it was. Keep the camera, light, props and colour exactly the same. No pizza, no plate, no text.
```

### BUILD-08 · `build-01.webp` … `build-07.webp` · 2048×2048 each
Top-down, camera locked exactly overhead, every stage the SAME pizza. Make stage 01 from a prompt, then every following stage by *editing* the previous one.

- `build-01.webp`
  ```
  Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 50 mm lens, f/5.6, ISO 100. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people. Top-down, camera exactly overhead. A raw stretched 12-inch sourdough dough disc on a floured wooden peel on worn terracotta tiles, a red-and-white checked napkin, a few small potatoes and sprigs of rosemary, golden-hour trattoria light. Soft bubbles in the dough, flour dusting, no toppings at all.
  ```
- `build-02.webp`
  ```
  Edit this image: add a thin layer of white garlic cream. Keep the dough, peel, camera, light and everything else exactly the same.
  ```
- `build-03.webp`
  ```
  Edit this image: add shredded mozzarella and shaved parmesan. Keep the dough, peel, camera, light and everything else exactly the same.
  ```
- `build-04.webp`
  ```
  Edit this image: add overlapping paper-thin potato slices arranged in loose rows. Keep the dough, peel, camera, light and everything else exactly the same.
  ```
- `build-05.webp`
  ```
  Edit this image: the pizza has now been baked in a wood-fired oven: the cornicione has risen into a puffy, leopard-spotted, blistered crust, the cheese has melted and the toppings have softened. Still on the peel, still exactly the same camera and light. Nothing added.
  ```
- `build-06.webp`
  ```
  Edit this image: add a drizzle of rosemary oil and a few rosemary needles. Keep everything else exactly the same.
  ```

### TURN-08 · `turntable.mp4` · 1920×1080 · 8 s · image-to-video from SET-08-hero
We cut this into 72 frames for drag-to-turn.
```
The pizza stays perfectly still. The camera orbits one full 360° revolution clockwise around the pizza at a constant distance and a constant 35° elevation, constant speed, ending exactly on the starting frame. The set, light and props do not change. No zoom, no cuts, no added objects.
```

### FILM-08 · `build-film.mp4` · 1920×1080 · 10 s · image-to-video from build-01 (optional, if the stills work we may not need it)
```
Locked overhead camera. A pizzaiolo's hands (no face) build the pizza in real time: a thin layer of white garlic cream, then shredded mozzarella and shaved parmesan, then overlapping paper-thin potato slices arranged in loose rows. The dough and peel never move. Natural speed, no cuts.
```

### MACRO-08 · `macro.webp` · 3840×2160
The chapter's opening frame. One detail fills the frame.
```
Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 90 mm lens, f/5.6, ISO 100. Neapolitan-style sourdough pizza, 12-inch: puffy irregular cornicione with leopard-spotted charred blistering, airy pockets, thin supple centre, a little flour on the underside. Real, slightly imperfect, hand-made. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people unless the prompt says so. Pure vegetarian: absolutely no meat of any kind. Extreme macro, 100 mm, shallow depth of field, 30° elevation, of the finished Patate e Rosmarino: a white garlic-cream base, mozzarella and parmesan, overlapping paper-thin potato slices, finished with rosemary oil. The most beautiful 10 cm of the pizza fills the frame: blistered crust edge in the foreground, toppings glistening behind. Light of the "Roman evening" set: golden-hour trattoria light.
```

### PROPS-08 · `prop-01.png` … · cut-outs · 2048×2048 each
The set's props, cut out, to float around the pizza.

- `prop-01.png`
  ```
  Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. small potato, photographed at a slight 20° angle rather than flat, natural colour, nothing else in frame.
  ```
- `prop-02.png`
  ```
  Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. rosemary sprig, photographed at a slight 20° angle rather than flat, natural colour, nothing else in frame.
  ```
- `prop-03.png`
  ```
  Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. a few paper-thin potato slices, photographed at a slight 20° angle rather than flat, natural colour, nothing else in frame.
  ```


## B · 02 Il Giardino — set "Market garden"

> **Note.** Q5 (pepper colour, onion type, olive type): generate now with the wording below, regenerate the pizza assets if your answer differs from what the generator chose.

Folder: `public/assets/pizzas/il-giardino/`

### SET-02-hero · `set-hero.webp` · 3840×2160
The chapter opener. Approve this first, then make everything else for this pizza from it.
```
Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 90 mm lens, f/5.6, ISO 100. Neapolitan-style sourdough pizza, 12-inch: puffy irregular cornicione with leopard-spotted charred blistering, airy pockets, thin supple centre, a little flour on the underside. Real, slightly imperfect, hand-made. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people unless the prompt says so. Pure vegetarian: absolutely no meat of any kind. The pizza: San Marzano tomato sauce, melted mozzarella, sliced peppers, onion, sliced mushroom, sweet corn and olives. Scene: a sun-faded green painted wooden market table, a wooden crate behind, whole peppers, an onion, a corn cob, a few mushrooms and olives in a dish, fresh morning light with soft shadows. Camera at 35° elevation, the pizza placed in the right half of the frame, the left half of the frame left as calm empty set for typography. Shadows soft and natural to the light described.
```

### SET-02-hero-portrait · `set-hero-portrait.webp` · 2160×3840
Phones. Same set, same pizza, same light.
```
Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 90 mm lens, f/5.6, ISO 100. Neapolitan-style sourdough pizza, 12-inch: puffy irregular cornicione with leopard-spotted charred blistering, airy pockets, thin supple centre, a little flour on the underside. Real, slightly imperfect, hand-made. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people unless the prompt says so. Pure vegetarian: absolutely no meat of any kind. The pizza: San Marzano tomato sauce, melted mozzarella, sliced peppers, onion, sliced mushroom, sweet corn and olives. Scene: a sun-faded green painted wooden market table, a wooden crate behind, whole peppers, an onion, a corn cob, a few mushrooms and olives in a dish, fresh morning light with soft shadows. Camera at 35° elevation, portrait framing, the pizza in the lower half of the frame, the upper half left as calm empty set for typography. Shadows soft and natural to the light described.
```

### SET-02-empty · `set-empty.webp` · 3840×2160
The set with no pizza, for the build sequence and transitions. Make it by editing the hero: remove the pizza, keep everything else identical.
```
Edit this image: remove the pizza completely and reconstruct the a sun-faded green painted wooden market table where it was. Keep the camera, light, props and colour exactly the same. No pizza, no plate, no text.
```

### BUILD-02 · `build-01.webp` … `build-06.webp` · 2048×2048 each
Top-down, camera locked exactly overhead, every stage the SAME pizza. Make stage 01 from a prompt, then every following stage by *editing* the previous one.

- `build-01.webp`
  ```
  Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 50 mm lens, f/5.6, ISO 100. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people. Top-down, camera exactly overhead. A raw stretched 12-inch sourdough dough disc on a floured wooden peel on a sun-faded green painted wooden market table, a wooden crate behind, whole peppers, an onion, a corn cob, a few mushrooms and olives in a dish, fresh morning light with soft shadows. Soft bubbles in the dough, flour dusting, no toppings at all.
  ```
- `build-02.webp`
  ```
  Edit this image: add a thin even layer of San Marzano tomato sauce. Keep the dough, peel, camera, light and everything else exactly the same.
  ```
- `build-03.webp`
  ```
  Edit this image: add shredded mozzarella scattered evenly. Keep the dough, peel, camera, light and everything else exactly the same.
  ```
- `build-04.webp`
  ```
  Edit this image: add sliced peppers, sliced onion, sliced mushroom, sweet corn kernels and olives scattered evenly. Keep the dough, peel, camera, light and everything else exactly the same.
  ```
- `build-05.webp`
  ```
  Edit this image: the pizza has now been baked in a wood-fired oven: the cornicione has risen into a puffy, leopard-spotted, blistered crust, the cheese has melted and the toppings have softened. Still on the peel, still exactly the same camera and light. Nothing added.
  ```

### TURN-02 · `turntable.mp4` · 1920×1080 · 8 s · image-to-video from SET-02-hero
We cut this into 72 frames for drag-to-turn.
```
The pizza stays perfectly still. The camera orbits one full 360° revolution clockwise around the pizza at a constant distance and a constant 35° elevation, constant speed, ending exactly on the starting frame. The set, light and props do not change. No zoom, no cuts, no added objects.
```

### FILM-02 · `build-film.mp4` · 1920×1080 · 10 s · image-to-video from build-01 (optional, if the stills work we may not need it)
```
Locked overhead camera. A pizzaiolo's hands (no face) build the pizza in real time: a thin even layer of San Marzano tomato sauce, then shredded mozzarella scattered evenly, then sliced peppers, sliced onion, sliced mushroom, sweet corn kernels and olives scattered evenly. The dough and peel never move. Natural speed, no cuts.
```

### MACRO-02 · `macro.webp` · 3840×2160
The chapter's opening frame. One detail fills the frame.
```
Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 90 mm lens, f/5.6, ISO 100. Neapolitan-style sourdough pizza, 12-inch: puffy irregular cornicione with leopard-spotted charred blistering, airy pockets, thin supple centre, a little flour on the underside. Real, slightly imperfect, hand-made. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people unless the prompt says so. Pure vegetarian: absolutely no meat of any kind. Extreme macro, 100 mm, shallow depth of field, 30° elevation, of the finished Il Giardino: San Marzano tomato sauce, melted mozzarella, sliced peppers, onion, sliced mushroom, sweet corn and olives. The most beautiful 10 cm of the pizza fills the frame: blistered crust edge in the foreground, toppings glistening behind. Light of the "Market garden" set: fresh morning light with soft shadows.
```

### PROPS-02 · `prop-01.png` … · cut-outs · 2048×2048 each
The set's props, cut out, to float around the pizza.

- `prop-01.png`
  ```
  Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. whole pepper, photographed at a slight 20° angle rather than flat, natural colour, nothing else in frame.
  ```
- `prop-02.png`
  ```
  Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. whole onion, photographed at a slight 20° angle rather than flat, natural colour, nothing else in frame.
  ```
- `prop-03.png`
  ```
  Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. corn cob, photographed at a slight 20° angle rather than flat, natural colour, nothing else in frame.
  ```
- `prop-04.png`
  ```
  Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. whole mushroom, photographed at a slight 20° angle rather than flat, natural colour, nothing else in frame.
  ```
- `prop-05.png`
  ```
  Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. olives in a small dish, photographed at a slight 20° angle rather than flat, natural colour, nothing else in frame.
  ```


## B · 05 Diavola Piccante — set "The fire"

> **BLOCKED until Q1 (sauce base) is answered.** Prompts are ready; do not generate the pizza until the base is confirmed. Set-only and prop assets can be generated now.

Folder: `public/assets/pizzas/diavola-piccante/`

### SET-05-hero · `set-hero.webp` · 3840×2160
The chapter opener. Approve this first, then make everything else for this pizza from it.
```
Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 90 mm lens, f/5.6, ISO 100. Neapolitan-style sourdough pizza, 12-inch: puffy irregular cornicione with leopard-spotted charred blistering, airy pockets, thin supple centre, a little flour on the underside. Real, slightly imperfect, hand-made. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people unless the prompt says so. Pure vegetarian: absolutely no meat of any kind. The pizza: [BASE PENDING Q1] mozzarella, sliced jalapeño, fire-roasted peppers, pickled chilli, finished with house chilli oil. Scene: black slate in near darkness, scattered fresh red chillies and sliced jalapeños, a thin drift of smoke, a hot red-orange ember glow from the right and a cool rim light from the left. Camera at 35° elevation, the pizza placed in the right half of the frame, the left half of the frame left as calm empty set for typography. Shadows soft and natural to the light described.
```

### SET-05-hero-portrait · `set-hero-portrait.webp` · 2160×3840
Phones. Same set, same pizza, same light.
```
Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 90 mm lens, f/5.6, ISO 100. Neapolitan-style sourdough pizza, 12-inch: puffy irregular cornicione with leopard-spotted charred blistering, airy pockets, thin supple centre, a little flour on the underside. Real, slightly imperfect, hand-made. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people unless the prompt says so. Pure vegetarian: absolutely no meat of any kind. The pizza: [BASE PENDING Q1] mozzarella, sliced jalapeño, fire-roasted peppers, pickled chilli, finished with house chilli oil. Scene: black slate in near darkness, scattered fresh red chillies and sliced jalapeños, a thin drift of smoke, a hot red-orange ember glow from the right and a cool rim light from the left. Camera at 35° elevation, portrait framing, the pizza in the lower half of the frame, the upper half left as calm empty set for typography. Shadows soft and natural to the light described.
```

### SET-05-empty · `set-empty.webp` · 3840×2160
The set with no pizza, for the build sequence and transitions. Make it by editing the hero: remove the pizza, keep everything else identical.
```
Edit this image: remove the pizza completely and reconstruct the black slate in near darkness where it was. Keep the camera, light, props and colour exactly the same. No pizza, no plate, no text.
```

### BUILD-05 · `build-01.webp` … `build-07.webp` · 2048×2048 each
Top-down, camera locked exactly overhead, every stage the SAME pizza. Make stage 01 from a prompt, then every following stage by *editing* the previous one.

- `build-01.webp`
  ```
  Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 50 mm lens, f/5.6, ISO 100. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people. Top-down, camera exactly overhead. A raw stretched 12-inch sourdough dough disc on a floured wooden peel on black slate in near darkness, scattered fresh red chillies and sliced jalapeños, a thin drift of smoke, a hot red-orange ember glow from the right and a cool rim light from the left. Soft bubbles in the dough, flour dusting, no toppings at all.
  ```
- `build-02.webp`
  ```
  Edit this image: add [PENDING Q1: sauce base not yet confirmed]. Keep the dough, peel, camera, light and everything else exactly the same.
  ```
- `build-03.webp`
  ```
  Edit this image: add shredded mozzarella scattered evenly. Keep the dough, peel, camera, light and everything else exactly the same.
  ```
- `build-04.webp`
  ```
  Edit this image: add sliced jalapeño, strips of fire-roasted pepper and pickled chilli slices scattered evenly. Keep the dough, peel, camera, light and everything else exactly the same.
  ```
- `build-05.webp`
  ```
  Edit this image: the pizza has now been baked in a wood-fired oven: the cornicione has risen into a puffy, leopard-spotted, blistered crust, the cheese has melted and the toppings have softened. Still on the peel, still exactly the same camera and light. Nothing added.
  ```
- `build-06.webp`
  ```
  Edit this image: add a drizzle of deep red house chilli oil. Keep everything else exactly the same.
  ```

### TURN-05 · `turntable.mp4` · 1920×1080 · 8 s · image-to-video from SET-05-hero
We cut this into 72 frames for drag-to-turn.
```
The pizza stays perfectly still. The camera orbits one full 360° revolution clockwise around the pizza at a constant distance and a constant 35° elevation, constant speed, ending exactly on the starting frame. The set, light and props do not change. No zoom, no cuts, no added objects.
```

### FILM-05 · `build-film.mp4` · 1920×1080 · 10 s · image-to-video from build-01 (optional, if the stills work we may not need it)
```
Locked overhead camera. A pizzaiolo's hands (no face) build the pizza in real time: [PENDING Q1: sauce base not yet confirmed], then shredded mozzarella scattered evenly, then sliced jalapeño, strips of fire-roasted pepper and pickled chilli slices scattered evenly. The dough and peel never move. Natural speed, no cuts.
```

### MACRO-05 · `macro.webp` · 3840×2160
The chapter's opening frame. One detail fills the frame.
```
Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 90 mm lens, f/5.6, ISO 100. Neapolitan-style sourdough pizza, 12-inch: puffy irregular cornicione with leopard-spotted charred blistering, airy pockets, thin supple centre, a little flour on the underside. Real, slightly imperfect, hand-made. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people unless the prompt says so. Pure vegetarian: absolutely no meat of any kind. Extreme macro, 100 mm, shallow depth of field, 30° elevation, of the finished Diavola Piccante: [BASE PENDING Q1] mozzarella, sliced jalapeño, fire-roasted peppers, pickled chilli, finished with house chilli oil. The most beautiful 10 cm of the pizza fills the frame: blistered crust edge in the foreground, toppings glistening behind. Light of the "The fire" set: a hot red-orange ember glow from the right and a cool rim light from the left.
```

### PROPS-05 · `prop-01.png` … · cut-outs · 2048×2048 each
The set's props, cut out, to float around the pizza.

- `prop-01.png`
  ```
  Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. fresh red chilli, photographed at a slight 20° angle rather than flat, natural colour, nothing else in frame.
  ```
- `prop-02.png`
  ```
  Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. jalapeño, photographed at a slight 20° angle rather than flat, natural colour, nothing else in frame.
  ```
- `prop-03.png`
  ```
  Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. pickled chilli slices in a small jar, photographed at a slight 20° angle rather than flat, natural colour, nothing else in frame.
  ```


## B · 06 Funghi al Tartufo — set "Forest floor"

> **BLOCKED until Q3 (white base) and Q4 (mushroom varieties) is answered.** Prompts are ready; do not generate the pizza until the base is confirmed. Set-only and prop assets can be generated now.

Folder: `public/assets/pizzas/funghi-al-tartufo/`

### SET-06-hero · `set-hero.webp` · 3840×2160
The chapter opener. Approve this first, then make everything else for this pizza from it.
```
Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 90 mm lens, f/5.6, ISO 100. Neapolitan-style sourdough pizza, 12-inch: puffy irregular cornicione with leopard-spotted charred blistering, airy pockets, thin supple centre, a little flour on the underside. Real, slightly imperfect, hand-made. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people unless the prompt says so. Pure vegetarian: absolutely no meat of any kind. The pizza: a white base [PENDING Q3], mozzarella and parmesan, mixed mushrooms [varieties PENDING Q4], finished with truffle oil, no truffle shavings. Scene: a bed of moss and bark with a few fallen leaves, mixed mushrooms growing at the edge of frame, cool misty shade pierced by one warm beam of sunlight. Camera at 35° elevation, the pizza placed in the right half of the frame, the left half of the frame left as calm empty set for typography. Shadows soft and natural to the light described.
```

### SET-06-hero-portrait · `set-hero-portrait.webp` · 2160×3840
Phones. Same set, same pizza, same light.
```
Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 90 mm lens, f/5.6, ISO 100. Neapolitan-style sourdough pizza, 12-inch: puffy irregular cornicione with leopard-spotted charred blistering, airy pockets, thin supple centre, a little flour on the underside. Real, slightly imperfect, hand-made. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people unless the prompt says so. Pure vegetarian: absolutely no meat of any kind. The pizza: a white base [PENDING Q3], mozzarella and parmesan, mixed mushrooms [varieties PENDING Q4], finished with truffle oil, no truffle shavings. Scene: a bed of moss and bark with a few fallen leaves, mixed mushrooms growing at the edge of frame, cool misty shade pierced by one warm beam of sunlight. Camera at 35° elevation, portrait framing, the pizza in the lower half of the frame, the upper half left as calm empty set for typography. Shadows soft and natural to the light described.
```

### SET-06-empty · `set-empty.webp` · 3840×2160
The set with no pizza, for the build sequence and transitions. Make it by editing the hero: remove the pizza, keep everything else identical.
```
Edit this image: remove the pizza completely and reconstruct the a bed of moss and bark with a few fallen leaves where it was. Keep the camera, light, props and colour exactly the same. No pizza, no plate, no text.
```

### BUILD-06 · `build-01.webp` … `build-07.webp` · 2048×2048 each
Top-down, camera locked exactly overhead, every stage the SAME pizza. Make stage 01 from a prompt, then every following stage by *editing* the previous one.

- `build-01.webp`
  ```
  Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 50 mm lens, f/5.6, ISO 100. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people. Top-down, camera exactly overhead. A raw stretched 12-inch sourdough dough disc on a floured wooden peel on a bed of moss and bark with a few fallen leaves, mixed mushrooms growing at the edge of frame, cool misty shade pierced by one warm beam of sunlight. Soft bubbles in the dough, flour dusting, no toppings at all.
  ```
- `build-02.webp`
  ```
  Edit this image: add a thin layer of white base [PENDING Q3]. Keep the dough, peel, camera, light and everything else exactly the same.
  ```
- `build-03.webp`
  ```
  Edit this image: add shredded mozzarella and shaved parmesan. Keep the dough, peel, camera, light and everything else exactly the same.
  ```
- `build-04.webp`
  ```
  Edit this image: add sliced mixed mushrooms scattered evenly [varieties PENDING Q4]. Keep the dough, peel, camera, light and everything else exactly the same.
  ```
- `build-05.webp`
  ```
  Edit this image: the pizza has now been baked in a wood-fired oven: the cornicione has risen into a puffy, leopard-spotted, blistered crust, the cheese has melted and the toppings have softened. Still on the peel, still exactly the same camera and light. Nothing added.
  ```
- `build-06.webp`
  ```
  Edit this image: add a light drizzle of truffle oil, no shaved truffle. Keep everything else exactly the same.
  ```

### TURN-06 · `turntable.mp4` · 1920×1080 · 8 s · image-to-video from SET-06-hero
We cut this into 72 frames for drag-to-turn.
```
The pizza stays perfectly still. The camera orbits one full 360° revolution clockwise around the pizza at a constant distance and a constant 35° elevation, constant speed, ending exactly on the starting frame. The set, light and props do not change. No zoom, no cuts, no added objects.
```

### FILM-06 · `build-film.mp4` · 1920×1080 · 10 s · image-to-video from build-01 (optional, if the stills work we may not need it)
```
Locked overhead camera. A pizzaiolo's hands (no face) build the pizza in real time: a thin layer of white base [PENDING Q3], then shredded mozzarella and shaved parmesan, then sliced mixed mushrooms scattered evenly [varieties PENDING Q4]. The dough and peel never move. Natural speed, no cuts.
```

### MACRO-06 · `macro.webp` · 3840×2160
The chapter's opening frame. One detail fills the frame.
```
Photorealistic editorial food photograph, shot on a Hasselblad medium-format camera, 90 mm lens, f/5.6, ISO 100. Neapolitan-style sourdough pizza, 12-inch: puffy irregular cornicione with leopard-spotted charred blistering, airy pockets, thin supple centre, a little flour on the underside. Real, slightly imperfect, hand-made. True-to-life colour, fine film grain, no HDR, no lens flare, no text, no people unless the prompt says so. Pure vegetarian: absolutely no meat of any kind. Extreme macro, 100 mm, shallow depth of field, 30° elevation, of the finished Funghi al Tartufo: a white base [PENDING Q3], mozzarella and parmesan, mixed mushrooms [varieties PENDING Q4], finished with truffle oil, no truffle shavings. The most beautiful 10 cm of the pizza fills the frame: blistered crust edge in the foreground, toppings glistening behind. Light of the "Forest floor" set: cool misty shade pierced by one warm beam of sunlight.
```

### PROPS-06 · `prop-01.png` … · cut-outs · 2048×2048 each
The set's props, cut out, to float around the pizza.

- `prop-01.png`
  ```
  Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. cluster of mixed mushrooms, photographed at a slight 20° angle rather than flat, natural colour, nothing else in frame.
  ```
- `prop-02.png`
  ```
  Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. piece of bark with moss, photographed at a slight 20° angle rather than flat, natural colour, nothing else in frame.
  ```
- `prop-03.png`
  ```
  Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. small bottle of truffle oil, photographed at a slight 20° angle rather than flat, natural colour, nothing else in frame.
  ```


## B · Remaining ingredient cut-outs

Folder: `public/assets/ingredients/`.

### ING-sauce-garlic-cream · `sauce-garlic-cream.png` · 2048×2048
```
Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. a 12-inch disc of white garlic cream spread thinly, as if lifted off the pizza: soft uneven edge.
```

### ING-sauce-basil-pesto · `sauce-basil-pesto.png` · 2048×2048
```
Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. a 12-inch disc of green basil pesto spread thinly, as if lifted off the pizza: rustic uneven edge, flecks of basil.
```

### ING-mozzarella · `mozzarella.png` · 2048×2048
```
Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. a loose scatter of shredded mozzarella, raw, in eight small clumps arranged apart.
```

### ING-cheddar · `cheddar.png` · 2048×2048
```
Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. grated cheddar in eight small clumps arranged apart.
```

### ING-parmesan · `parmesan.png` · 2048×2048
```
Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. eight thin shavings of parmesan arranged apart.
```

### ING-burrata · `burrata.png` · 2048×2048
```
Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. one whole burrata and four torn pieces of burrata with stracciatella spilling, arranged apart.
```

### ING-cherry-tomatoes · `cherry-tomatoes.png` · 2048×2048
```
Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. eight halved cherry tomatoes, cut side up, arranged apart.
```

### ING-peppers · `peppers.png` · 2048×2048
```
Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. eight slices and strips of pepper arranged apart [colour PENDING Q5].
```

### ING-onion · `onion.png` · 2048×2048
```
Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. eight thin slices and petals of onion arranged apart [type PENDING Q5].
```

### ING-mushroom · `mushroom.png` · 2048×2048
```
Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. eight slices of mushroom arranged apart [variety PENDING Q4].
```

### ING-mixed-mushrooms · `mixed-mushrooms.png` · 2048×2048
```
Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. eight slices and pieces of mixed mushrooms arranged apart [varieties PENDING Q4].
```

### ING-sweet-corn · `sweet-corn.png` · 2048×2048
```
Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. eight small clusters of sweet corn kernels arranged apart.
```

### ING-olives · `olives.png` · 2048×2048
```
Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. eight sliced olives arranged apart [type PENDING Q5].
```

### ING-roasted-pumpkin · `roasted-pumpkin.png` · 2048×2048
```
Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. eight chunks of roasted pumpkin with caramelised edges arranged apart.
```

### ING-caramelised-onion · `caramelised-onion.png` · 2048×2048
```
Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. eight small tangles of caramelised onion arranged apart.
```

### ING-jalapeno · `jalapeno.png` · 2048×2048
```
Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. eight slices of jalapeño arranged apart.
```

### ING-fire-roasted-peppers · `fire-roasted-peppers.png` · 2048×2048
```
Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. eight strips of fire-roasted pepper with blistered skin arranged apart.
```

### ING-pickled-chilli · `pickled-chilli.png` · 2048×2048
```
Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. eight slices of pickled chilli arranged apart.
```

### ING-thin-sliced-potato · `thin-sliced-potato.png` · 2048×2048
```
Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. eight paper-thin round potato slices, baked golden at the edges, arranged apart.
```

### ING-olio-al-timo · `olio-al-timo.png` · 2048×2048
```
Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. a thin ribbon drizzle of thyme oil with a few thyme leaves, about 20 cm long.
```

### ING-olio-piccante · `olio-piccante.png` · 2048×2048
```
Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. a thin ribbon drizzle of deep red chilli oil with chilli flakes, about 20 cm long.
```

### ING-olio-al-tartufo · `olio-al-tartufo.png` · 2048×2048
```
Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. a thin ribbon drizzle of truffle oil, about 20 cm long.
```

### ING-kokum-hot-honey · `kokum-hot-honey.png` · 2048×2048
```
Top-down studio photograph, camera exactly overhead, 50 mm, even soft daylight, on a flat pure white background (#FFFFFF) with no cast shadow at all, for cut-out. a swirl of amber hot honey as a thin ribbon on the white, about 20 cm long.
```


# What is blocked and why

- **Diavola Piccante** (every pizza asset): the sauce base is not stated in the workbook. Q1.
- **Funghi al Tartufo** (every pizza asset): which white base, and which mushrooms. Q3, Q4.
- **Il Giardino**: pepper colour, onion type and olive type are not stated. Q5. Generate now; regenerate if your answer differs.
- **Rosemary oil on Il Giardino and Funghi**: the oil's own row says yes, the pizzas' rows do not. Q2. Left out of those two until confirmed.
- **Margherita fior di latte**: shown as torn pools, as the description says. Q6. If the kitchen uses the shredded blend instead, say so before Batch A.

# Delivery checklist
- [ ] One ZIP per batch, folders as named above, files named exactly as the IDs say.
- [ ] Every pizza asset of one pizza derived from that pizza's approved `set-hero`.
- [ ] Cut-outs on pure white, delivered as PNG with alpha.
- [ ] Videos without audio, 24 fps, H.264 MP4.
- [ ] Nothing with meat, text, a second pizza or toppings outside the prompt.
