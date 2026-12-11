# IMAGE GENERATION PROMPTS — SoBo Patty

Every prompt below starts from the shared style prefix so the whole set reads as one shoot. Generate at the stated size or larger and downscale. For transparent assets: generate on flat white with no shadow, cut out, deliver PNG with alpha. Do not add ingredients that are not in the prompt. If the generator adds meat, text or extra pizzas, regenerate.

## Shared style prefix (already included in each prompt)

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. 
```

## Shared negative prompt

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look
```

## Batch 1 — Margherita Classica + shared environment

### `ENV-01` — Opening scene backdrop (desktop)

**File:** `public/assets/environments/pizzeria-interior-dusk.webp` · 2560×1440 · webp · P0 · Batch 1

**Prompt**

```
Interior of a small, warm Italian pizzeria at dusk: textured plaster walls in warm parchment tones, a wood-fired oven glowing amber in the far wall, a rustic walnut table in the foreground left empty, terracotta floor tiles, linen-shaded lamps, soft haze, no people, no text, no food on the table. Wide 35 mm, eye level, deep depth of field, cinematic, quiet.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, people, crowd, menus, signage, bright daylight, modern cafe, chairs blocking the table
```

### `ENV-02` — Table surface under every pizza (top-down)

**File:** `public/assets/environments/walnut-table-top.webp` · 2048×2048 · webp · P0 · Batch 1

**Prompt**

```
Exactly top-down photograph of a rustic dark walnut table surface with visible grain, light wear and a very faint dusting of flour, evenly lit, no objects, tileable at the edges if possible.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, objects, strong vignette, glare
```

### `TEX-01` — Parchment paper texture for UI panels and the receipt

**File:** `public/assets/textures/parchment.webp` · 2048×2048 · webp · P0 · Batch 1

**Prompt**

```
Flat, evenly lit scan-like photograph of handmade warm parchment paper (#F3E9D7 tone) with fine fibres and subtle mottling, no creases, no text, tileable.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, folds, burn marks, text
```

### `ING-base-sourdough` — Exploded-view layer: House sourdough (disc)

**File:** `public/assets/ingredients/base-sourdough.png` · 2048×2048 · png · transparent PNG · P0 · Batch 1

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. a plain baked Neapolitan sourdough base with no sauce and no toppings: puffy leopard-spotted cornicione, pale golden centre with faint char, seen exactly top-down, filling 82% of the square frame. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ING-sauce-san-marzano` — Exploded-view layer: San Marzano tomato (disc)

**File:** `public/assets/ingredients/sauce-san-marzano.png` · 2048×2048 · png · transparent PNG · P0 · Batch 1

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. a layer of San Marzano tomato sauce spread by hand in a spiral, slightly irregular edge, glossy and rustic with small tomato pieces, seen exactly top-down as a flat disc about 70% of the frame, nothing else. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ING-fior-di-latte` — Exploded-view layer: Fior di latte (set)

**File:** `public/assets/ingredients/fior-di-latte.png` · 2048×2048 · png · transparent PNG · P0 · Batch 1

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. eight separate hand-torn pieces of fior di latte after baking: soft white, slightly melted with creamy edges and a few golden spots, spaced apart on the canvas, not touching, seen top-down. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ING-basil` — Exploded-view layer: Hand-torn basil (set)

**File:** `public/assets/ingredients/basil.png` · 2048×2048 · png · transparent PNG · P0 · Batch 1

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. eight separate hand-torn fresh basil leaves of varied size, some slightly wilted from heat, deep green with visible veins, spaced apart, seen top-down. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `MC-01` — Finished pizza at 45 degrees, transparent (chapter hero)

**File:** `public/assets/pizzas/margherita-classica/hero-45.png` · 2048×2048 · png · transparent PNG · P0 · Batch 1

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A whole baked Margherita Classica pizza: San Marzano tomato sauce spread to the cornicione, torn fior di latte melted in soft white pools (not a uniform blanket), 5-7 hand-torn basil leaves added after the bake (some wilted by heat, some fresh), a thin glossy drizzle of extra virgin olive oil and rosemary oil with a few rosemary flecks. Seen from 45 degrees, centred, filling 85% of the frame. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `MC-02` — Perfect top-down, transparent (baked state of the exploded view; Half & Half halves are cut from this)

**File:** `public/assets/pizzas/margherita-classica/top-down.png` · 2048×2048 · png · transparent PNG · P0 · Batch 1

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A whole baked Margherita Classica pizza: San Marzano tomato sauce spread to the cornicione, torn fior di latte melted in soft white pools (not a uniform blanket), 5-7 hand-torn basil leaves added after the bake (some wilted by heat, some fresh), a thin glossy drizzle of extra virgin olive oil and rosemary oil with a few rosemary flecks. Seen exactly top-down, centred, outer crust at 82% of frame width. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `MC-05` — Macro crust and topping detail

**File:** `public/assets/pizzas/margherita-classica/macro.webp` · 2048×1365 · webp · P0 · Batch 1

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. Macro close-up of one edge of a baked Margherita Classica: the leopard-spotted cornicione in sharp focus, the topping layer (San Marzano tomato, Fior di latte, Hand-torn basil, Extra virgin olive oil, Rosemary oil) falling softly out of focus behind it, a glossy finishing-oil highlight. Shallow depth of field.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look
```


## Batch 2 — Margherita crust profiles, Thin & Crisp variant, low-angle hero, finishing oils, remaining shared environment, final-bite video.

### `ENV-01M` — Opening scene backdrop (mobile, portrait)

**File:** `public/assets/environments/pizzeria-interior-dusk-mobile.webp` · 1440×2560 · webp · P0 · Batch 2

**Prompt**

```
Same pizzeria interior as ENV-01 reframed in portrait: oven glow centred in the upper third, empty walnut table filling the lower third. Identical lighting and materials.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, people, crowd, menus, signage
```

### `ENV-03` — Handmade ceramic plate, top-down, transparent

**File:** `public/assets/environments/ceramic-plate-top.png` · 2048×2048 · png · transparent PNG · P1 · Batch 2

**Prompt**

```
A handmade porcelain-cream ceramic plate with a softly irregular rim and matte glaze, seen exactly top-down, isolated for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ENV-05` — Wood-fired oven close-up for the opening and the Diavola chapter

**File:** `public/assets/environments/oven-mouth.webp` · 2560×1440 · webp · P1 · Batch 2

**Prompt**

```
Close-up of the mouth of a wood-fired brick pizza oven, flames licking the dome on the left, embers glowing, soot-darkened brick, warm amber light spilling onto a stone hearth, slight haze. No pizza inside, no peel, no people.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, gas flame, modern oven, people
```

### `TEX-02` — Wall texture for chapter backgrounds

**File:** `public/assets/textures/italian-plaster.webp` · 2048×2048 · webp · P1 · Batch 2

**Prompt**

```
Flat photograph of hand-troweled Italian lime plaster in warm cream with soft tonal variation, tileable.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, cracks, graffiti
```

### `TEX-05` — Linen fabric texture for backgrounds

**File:** `public/assets/textures/linen-weave.webp` · 2048×2048 · webp · P1 · Batch 2

**Prompt**

```
Flat photograph of natural ivory linen fabric with visible weave, soft light, tileable.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look
```

### `ING-base-sourdough-thin` — Exploded-view layer: House sourdough (Thin & Crisp) (disc)

**File:** `public/assets/ingredients/base-sourdough-thin.png` · 2048×2048 · png · transparent PNG · P1 · Batch 2

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. a plain baked Thin & Crisp sourdough base: the same dough rolled thin and docked (small fork holes visible), crisp golden surface, a low even edge with light blistering, seen exactly top-down, filling 82% of the square frame. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ING-extra-virgin-olive-oil` — Exploded-view layer: Extra virgin olive oil (drizzle)

**File:** `public/assets/ingredients/extra-virgin-olive-oil.png` · 2048×2048 · png · transparent PNG · P1 · Batch 2

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. a delicate drizzle of extra virgin olive oil: thin glossy green-gold threads and droplets photographed on matte black so they can be keyed, seen top-down, nothing else.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ING-olio-al-rosmarino` — Exploded-view layer: Rosemary oil (drizzle)

**File:** `public/assets/ingredients/olio-al-rosmarino.png` · 2048×2048 · png · transparent PNG · P1 · Batch 2

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. a drizzle of rosemary-infused olive oil with a few rosemary needles, glossy green-gold threads and droplets on matte black so they can be keyed, seen top-down.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `MC-03` — Side-profile cross-section, Classic crust, transparent

**File:** `public/assets/pizzas/margherita-classica/side-classic.png` · 2048×1024 · png · transparent PNG · P0 · Batch 2

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A single cut slice of Margherita Classica seen in true side profile: a tall airy Classic Neapolitan sourdough cornicione with open crumb, thin centre, the topping layer (San Marzano tomato, Fior di latte, Hand-torn basil, Extra virgin olive oil, Rosemary oil) visible on top. Pure white background, no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `MC-04` — Low-angle cinematic hero in its environment (chapter atmosphere)

**File:** `public/assets/pizzas/margherita-classica/low-angle.webp` · 2560×1440 · webp · P1 · Batch 2

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A whole baked Margherita Classica pizza on a rustic walnut table in sunlit Italian home kitchen, ivory linen, rustic wood, a bowl of San Marzano tomatoes and a basil plant softly out of focus. San Marzano tomato sauce spread to the cornicione, torn fior di latte melted in soft white pools (not a uniform blanket), 5-7 hand-torn basil leaves added after the bake (some wilted by heat, some fresh), a thin glossy drizzle of extra virgin olive oil and rosemary oil with a few rosemary flecks. Camera at table height, 12 degrees elevation, 35 mm, pizza filling the lower two thirds, background softly out of focus, accent colours: tomato red and basil green on ivory. No people, no text.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, people, menus, signage
```

### `MC-20` — Top-down, Thin & Crisp crust, transparent

**File:** `public/assets/pizzas/margherita-classica/top-down-thin.png` · 2048×2048 · png · transparent PNG · P1 · Batch 2

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. The same Margherita Classica on a Thin & Crisp sourdough base: rolled thin and docked, low crisp edge with light blistering, same toppings (San Marzano tomato sauce spread to the cornicione, torn fior di latte melted in soft white pools (not a uniform blanket), 5-7 hand-torn basil leaves added after the bake (some wilted by heat, some fresh), a thin glossy drizzle of extra virgin olive oil and rosemary oil with a few rosemary flecks), seen exactly top-down, outer edge at 82% of frame. Pure white background, no shadow.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `MC-21` — Side-profile cross-section, Thin & Crisp crust, transparent

**File:** `public/assets/pizzas/margherita-classica/side-thin.png` · 2048×1024 · png · transparent PNG · P1 · Batch 2

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A single cut slice of Margherita Classica on the Thin & Crisp base seen in true side profile: a thin, crisp, docked sourdough base with a low edge, the same topping layer on top. Pure white background, no shadow.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```


## Batch 3 — Burrata e Pesto and Quattro Formaggi (the two showpiece chapters) + their videos + remaining ingredient sprites.

### `ENV-04` — Linen napkin prop, transparent

**File:** `public/assets/environments/linen-napkin.png` · 2048×2048 · png · transparent PNG · P2 · Batch 3

**Prompt**

```
A loosely folded natural ivory linen napkin with visible weave, top-down, isolated for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ING-sauce-garlic-cream` — Exploded-view layer: Garlic cream (disc)

**File:** `public/assets/ingredients/sauce-garlic-cream.png` · 2048×2048 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. a layer of silky white garlic-parmesan cream spread by hand, slightly irregular edge, soft sheen, seen exactly top-down as a flat disc about 70% of the frame, nothing else. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ING-sauce-basil-pesto` — Exploded-view layer: Basil pesto (disc)

**File:** `public/assets/ingredients/sauce-basil-pesto.png` · 2048×2048 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. a layer of bright basil pesto spread by hand, slightly irregular edge, visible pine-nut and basil texture, seen exactly top-down as a flat disc about 70% of the frame, nothing else. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ING-mozzarella` — Exploded-view layer: Mozzarella (set)

**File:** `public/assets/ingredients/mozzarella.png` · 2048×2048 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. eight separate patches of melted mozzarella after baking: pale cream with golden-brown blisters, soft stretched edges, spaced apart, not touching, seen top-down. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ING-cheddar` — Exploded-view layer: Cheddar (set)

**File:** `public/assets/ingredients/cheddar.png` · 2048×2048 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. six separate patches of melted cheddar after baking: warm golden-orange, slightly bubbled, spaced apart, seen top-down. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ING-parmesan` — Exploded-view layer: Parmesan (set)

**File:** `public/assets/ingredients/parmesan.png` · 2048×2048 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. ten separate thin parmesan shavings and a small pile of grated parmesan, pale straw colour, spaced apart, seen top-down. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ING-burrata` — Exploded-view layer: Burrata (set)

**File:** `public/assets/ingredients/burrata.png` · 2048×2048 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. six separate torn pieces of burrata: creamy white skin with stracciatella and cream spilling, spaced apart, seen top-down. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ING-burrata-whole` — Exploded-view layer: Whole burrata (whole)

**File:** `public/assets/ingredients/burrata-whole.png` · 2048×2048 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. one whole burrata ball, creamy white with a knotted top, seen from 45 degrees, and a second image of the same burrata torn open with stracciatella and cream spilling out. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ING-cherry-tomatoes` — Exploded-view layer: Cherry tomatoes (set)

**File:** `public/assets/ingredients/cherry-tomatoes.png` · 2048×2048 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. ten separate halved cherry tomatoes, oven-blistered with slightly charred skin and glossy seeds, spaced apart, seen top-down. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ING-peppers` — Exploded-view layer: Peppers (set)

**File:** `public/assets/ingredients/peppers.png` · 2048×2048 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. ten separate pepper strips, lightly roasted (colour to be confirmed), spaced apart, seen top-down. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ING-onion` — Exploded-view layer: Onion (set)

**File:** `public/assets/ingredients/onion.png` · 2048×2048 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. ten separate thin onion slivers, lightly softened from the oven (onion type to be confirmed), spaced apart, seen top-down. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ING-mushroom` — Exploded-view layer: Mushroom (set)

**File:** `public/assets/ingredients/mushroom.png` · 2048×2048 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. ten separate sliced mushrooms, roasted golden at the edges, spaced apart, seen top-down. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ING-mixed-mushrooms` — Exploded-view layer: Mixed mushrooms (set)

**File:** `public/assets/ingredients/mixed-mushrooms.png` · 2048×2048 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. twelve separate pieces of mixed mushrooms, roasted golden at the edges (varieties to be confirmed), spaced apart, seen top-down. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ING-sweet-corn` — Exploded-view layer: Sweet corn (set)

**File:** `public/assets/ingredients/sweet-corn.png` · 2048×2048 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. twelve separate sweet corn kernels and three small clusters, lightly roasted, golden yellow, spaced apart, seen top-down. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ING-olives` — Exploded-view layer: Olives (set)

**File:** `public/assets/ingredients/olives.png` · 2048×2048 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. ten separate sliced olive rings (type to be confirmed), spaced apart, seen top-down. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ING-roasted-pumpkin` — Exploded-view layer: Roasted pumpkin (set)

**File:** `public/assets/ingredients/roasted-pumpkin.png` · 2048×2048 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. eight separate roasted pumpkin pieces, deep orange with caramelised edges, spaced apart, seen top-down. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ING-caramelised-onion` — Exploded-view layer: Caramelised onion (set)

**File:** `public/assets/ingredients/caramelised-onion.png` · 2048×2048 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. eight separate soft ribbons of caramelised onion, deep amber and glossy, spaced apart, seen top-down. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ING-jalapeno` — Exploded-view layer: Jalapeño (set)

**File:** `public/assets/ingredients/jalapeno.png` · 2048×2048 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. ten separate jalapeño rings, bright green with pale seeds, lightly roasted, spaced apart, seen top-down. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ING-fire-roasted-peppers` — Exploded-view layer: Fire-roasted peppers (set)

**File:** `public/assets/ingredients/fire-roasted-peppers.png` · 2048×2048 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. eight separate strips of fire-roasted red pepper with blistered charred skin, glossy, spaced apart, seen top-down. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ING-pickled-chilli` — Exploded-view layer: Pickled chilli (set)

**File:** `public/assets/ingredients/pickled-chilli.png` · 2048×2048 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. ten separate pickled chilli slices, red and green, glossy from brine, spaced apart, seen top-down. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ING-thin-sliced-potato` — Exploded-view layer: Thin-sliced potato (set)

**File:** `public/assets/ingredients/thin-sliced-potato.png` · 2048×2048 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. twelve separate paper-thin potato slices, roasted golden at the edges and translucent in the centre, spaced apart, seen top-down. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ING-olio-al-timo` — Exploded-view layer: Thyme oil (drizzle)

**File:** `public/assets/ingredients/olio-al-timo.png` · 2048×2048 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. a drizzle of thyme-infused olive oil with a few thyme leaves, glossy gold threads and droplets on matte black, seen top-down.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ING-olio-piccante` — Exploded-view layer: House chilli oil (drizzle)

**File:** `public/assets/ingredients/olio-piccante.png` · 2048×2048 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. a drizzle of house chilli oil, deep red-amber glossy threads with chilli flakes on matte black, seen top-down.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ING-olio-al-tartufo` — Exploded-view layer: Truffle oil (drizzle)

**File:** `public/assets/ingredients/olio-al-tartufo.png` · 2048×2048 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. a drizzle of truffle oil, pale gold glossy threads and droplets with tiny dark flecks on matte black, seen top-down.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ING-kokum-hot-honey` — Exploded-view layer: Kokum Hot Honey (drizzle)

**File:** `public/assets/ingredients/kokum-hot-honey.png` · 2048×2048 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. a swirl of chilli-infused hot honey, thick glossy amber threads with visible chilli flakes, on matte black so it can be keyed, seen top-down.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `QF-01` — Finished pizza at 45 degrees, transparent (chapter hero)

**File:** `public/assets/pizzas/quattro-formaggi/hero-45.png` · 2048×2048 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A whole baked Quattro Formaggi pizza: white garlic-cream base, four distinct cheeses visible: melted mozzarella, golden melted cheddar patches, parmesan shavings and torn burrata pieces added after the bake, finished with a swirl of chilli-flecked Kokum Hot Honey drizzled over the top (honey must read as glossy amber threads, clearly distinct from the cheese). Seen from 45 degrees, centred, filling 85% of the frame. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `QF-02` — Perfect top-down, transparent (baked state of the exploded view; Half & Half halves are cut from this)

**File:** `public/assets/pizzas/quattro-formaggi/top-down.png` · 2048×2048 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A whole baked Quattro Formaggi pizza: white garlic-cream base, four distinct cheeses visible: melted mozzarella, golden melted cheddar patches, parmesan shavings and torn burrata pieces added after the bake, finished with a swirl of chilli-flecked Kokum Hot Honey drizzled over the top (honey must read as glossy amber threads, clearly distinct from the cheese). Seen exactly top-down, centred, outer crust at 82% of frame width. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `QF-03` — Side-profile cross-section, Classic crust, transparent

**File:** `public/assets/pizzas/quattro-formaggi/side-classic.png` · 2048×1024 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A single cut slice of Quattro Formaggi seen in true side profile: a tall airy Classic Neapolitan sourdough cornicione with open crumb, thin centre, the topping layer (Garlic cream, Mozzarella, Cheddar, Parmesan, Burrata, Kokum Hot Honey) visible on top. Pure white background, no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `QF-04` — Low-angle cinematic hero in its environment (chapter atmosphere)

**File:** `public/assets/pizzas/quattro-formaggi/low-angle.webp` · 2560×1440 · webp · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A whole baked Quattro Formaggi pizza on a rustic walnut table in warm ivory tablecloth, antique gold accents, cream ceramics, dark walnut. white garlic-cream base, four distinct cheeses visible: melted mozzarella, golden melted cheddar patches, parmesan shavings and torn burrata pieces added after the bake, finished with a swirl of chilli-flecked Kokum Hot Honey drizzled over the top (honey must read as glossy amber threads, clearly distinct from the cheese). Camera at table height, 12 degrees elevation, 35 mm, pizza filling the lower two thirds, background softly out of focus, accent colours: ivory, antique gold, honey amber. No people, no text.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, people, menus, signage
```

### `QF-05` — Macro crust and topping detail

**File:** `public/assets/pizzas/quattro-formaggi/macro.webp` · 2048×1365 · webp · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. Macro close-up of one edge of a baked Quattro Formaggi: the leopard-spotted cornicione in sharp focus, the topping layer (Garlic cream, Mozzarella, Cheddar, Parmesan, Burrata, Kokum Hot Honey) falling softly out of focus behind it, a glossy finishing-oil highlight. Shallow depth of field.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look
```

### `QF-20` — Top-down, Thin & Crisp crust, transparent

**File:** `public/assets/pizzas/quattro-formaggi/top-down-thin.png` · 2048×2048 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. The same Quattro Formaggi on a Thin & Crisp sourdough base: rolled thin and docked, low crisp edge with light blistering, same toppings (white garlic-cream base, four distinct cheeses visible: melted mozzarella, golden melted cheddar patches, parmesan shavings and torn burrata pieces added after the bake, finished with a swirl of chilli-flecked Kokum Hot Honey drizzled over the top (honey must read as glossy amber threads, clearly distinct from the cheese)), seen exactly top-down, outer edge at 82% of frame. Pure white background, no shadow.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `QF-21` — Side-profile cross-section, Thin & Crisp crust, transparent

**File:** `public/assets/pizzas/quattro-formaggi/side-thin.png` · 2048×1024 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A single cut slice of Quattro Formaggi on the Thin & Crisp base seen in true side profile: a thin, crisp, docked sourdough base with a low edge, the same topping layer on top. Pure white background, no shadow.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `BP-01` — Finished pizza at 45 degrees, transparent (chapter hero)

**File:** `public/assets/pizzas/burrata-e-pesto/hero-45.png` · 2048×2048 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A whole baked Burrata e Pesto pizza: basil pesto base, melted mozzarella, halved cherry tomatoes blistered from the oven, one whole burrata placed in the centre after the bake and torn open so its creamy stracciatella interior spills out. Seen from 45 degrees, centred, filling 85% of the frame. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `BP-02` — Perfect top-down, transparent (baked state of the exploded view; Half & Half halves are cut from this)

**File:** `public/assets/pizzas/burrata-e-pesto/top-down.png` · 2048×2048 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A whole baked Burrata e Pesto pizza: basil pesto base, melted mozzarella, halved cherry tomatoes blistered from the oven, one whole burrata placed in the centre after the bake and torn open so its creamy stracciatella interior spills out. Seen exactly top-down, centred, outer crust at 82% of frame width. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `BP-03` — Side-profile cross-section, Classic crust, transparent

**File:** `public/assets/pizzas/burrata-e-pesto/side-classic.png` · 2048×1024 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A single cut slice of Burrata e Pesto seen in true side profile: a tall airy Classic Neapolitan sourdough cornicione with open crumb, thin centre, the topping layer (Basil pesto, Mozzarella, Cherry tomatoes, Burrata) visible on top. Pure white background, no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `BP-04` — Low-angle cinematic hero in its environment (chapter atmosphere)

**File:** `public/assets/pizzas/burrata-e-pesto/low-angle.webp` · 2560×1440 · webp · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A whole baked Burrata e Pesto pizza on a rustic walnut table in fresh olive-green linen, ivory ceramic plate, bright natural sunlight, basil leaves nearby. basil pesto base, melted mozzarella, halved cherry tomatoes blistered from the oven, one whole burrata placed in the centre after the bake and torn open so its creamy stracciatella interior spills out. Camera at table height, 12 degrees elevation, 35 mm, pizza filling the lower two thirds, background softly out of focus, accent colours: pesto green, cream white, tomato red. No people, no text.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, people, menus, signage
```

### `BP-05` — Macro crust and topping detail

**File:** `public/assets/pizzas/burrata-e-pesto/macro.webp` · 2048×1365 · webp · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. Macro close-up of one edge of a baked Burrata e Pesto: the leopard-spotted cornicione in sharp focus, the topping layer (Basil pesto, Mozzarella, Cherry tomatoes, Burrata) falling softly out of focus behind it, a glossy finishing-oil highlight. Shallow depth of field.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look
```

### `BP-20` — Top-down, Thin & Crisp crust, transparent

**File:** `public/assets/pizzas/burrata-e-pesto/top-down-thin.png` · 2048×2048 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. The same Burrata e Pesto on a Thin & Crisp sourdough base: rolled thin and docked, low crisp edge with light blistering, same toppings (basil pesto base, melted mozzarella, halved cherry tomatoes blistered from the oven, one whole burrata placed in the centre after the bake and torn open so its creamy stracciatella interior spills out), seen exactly top-down, outer edge at 82% of frame. Pure white background, no shadow.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `BP-21` — Side-profile cross-section, Thin & Crisp crust, transparent

**File:** `public/assets/pizzas/burrata-e-pesto/side-thin.png` · 2048×1024 · png · transparent PNG · P1 · Batch 3

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A single cut slice of Burrata e Pesto on the Thin & Crisp base seen in true side profile: a thin, crisp, docked sourdough base with a low edge, the same topping layer on top. Pure white background, no shadow.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```


## Batch 4 — Il Giardino, Zucca e Timo, Diavola Piccante, Funghi al Tartufo, Patate e Rosmarino.

### `ENV-06` — Chef's table hidden mode backdrop (top-down)

**File:** `public/assets/environments/flour-prep-table.webp` · 2560×1440 · webp · P2 · Batch 4

**Prompt**

```
Exactly top-down view of a flour-dusted wooden preparation surface with a hand-shaped ball of sourdough dough, a small bowl of flour, a wooden peel edge at one side, soft warm light, no hands.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, hands, text
```

### `TEX-03` — Flour particle overlay, transparent

**File:** `public/assets/textures/flour-dust.png` · 2048×2048 · png · transparent PNG · P2 · Batch 4

**Prompt**

```
Scattered fine flour dust and a few small clumps on matte black so it can be keyed, top-down.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look
```

### `TEX-04` — Floor texture for the pizzeria scene

**File:** `public/assets/textures/terracotta-tiles.webp` · 2048×2048 · webp · P2 · Batch 4

**Prompt**

```
Flat top-down photograph of aged terracotta floor tiles with worn edges and warm variation, tileable.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look
```

### `IG-01` — Finished pizza at 45 degrees, transparent (chapter hero) (ingredient questions pending: Rosemary oil)

**File:** `public/assets/pizzas/il-giardino/hero-45.png` · 2048×2048 · png · transparent PNG · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A whole baked Il Giardino pizza: San Marzano tomato sauce, melted mozzarella, and a generous scatter of pepper strips, onion slivers, sliced mushroom, sweet corn kernels and sliced olives (pepper colour, onion type and olive type to be confirmed; do not add any other vegetable). Seen from 45 degrees, centred, filling 85% of the frame. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `IG-02` — Perfect top-down, transparent (baked state of the exploded view; Half & Half halves are cut from this) (ingredient questions pending: Rosemary oil)

**File:** `public/assets/pizzas/il-giardino/top-down.png` · 2048×2048 · png · transparent PNG · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A whole baked Il Giardino pizza: San Marzano tomato sauce, melted mozzarella, and a generous scatter of pepper strips, onion slivers, sliced mushroom, sweet corn kernels and sliced olives (pepper colour, onion type and olive type to be confirmed; do not add any other vegetable). Seen exactly top-down, centred, outer crust at 82% of frame width. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `IG-03` — Side-profile cross-section, Classic crust, transparent (ingredient questions pending: Rosemary oil)

**File:** `public/assets/pizzas/il-giardino/side-classic.png` · 2048×1024 · png · transparent PNG · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A single cut slice of Il Giardino seen in true side profile: a tall airy Classic Neapolitan sourdough cornicione with open crumb, thin centre, the topping layer (San Marzano tomato, Mozzarella, Peppers, Onion, Mushroom, Sweet corn, Olives) visible on top. Pure white background, no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `IG-04` — Low-angle cinematic hero in its environment (chapter atmosphere) (ingredient questions pending: Rosemary oil)

**File:** `public/assets/pizzas/il-giardino/low-angle.webp` · 2560×1440 · webp · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A whole baked Il Giardino pizza on a rustic walnut table in sunlit Italian herb garden table, terracotta pots, olive-green linen, dappled morning light. San Marzano tomato sauce, melted mozzarella, and a generous scatter of pepper strips, onion slivers, sliced mushroom, sweet corn kernels and sliced olives (pepper colour, onion type and olive type to be confirmed; do not add any other vegetable). Camera at table height, 12 degrees elevation, 35 mm, pizza filling the lower two thirds, background softly out of focus, accent colours: garden greens, corn yellow, pepper red. No people, no text.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, people, menus, signage
```

### `IG-05` — Macro crust and topping detail (ingredient questions pending: Rosemary oil)

**File:** `public/assets/pizzas/il-giardino/macro.webp` · 2048×1365 · webp · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. Macro close-up of one edge of a baked Il Giardino: the leopard-spotted cornicione in sharp focus, the topping layer (San Marzano tomato, Mozzarella, Peppers, Onion, Mushroom, Sweet corn, Olives) falling softly out of focus behind it, a glossy finishing-oil highlight. Shallow depth of field.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look
```

### `IG-20` — Top-down, Thin & Crisp crust, transparent (ingredient questions pending: Rosemary oil)

**File:** `public/assets/pizzas/il-giardino/top-down-thin.png` · 2048×2048 · png · transparent PNG · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. The same Il Giardino on a Thin & Crisp sourdough base: rolled thin and docked, low crisp edge with light blistering, same toppings (San Marzano tomato sauce, melted mozzarella, and a generous scatter of pepper strips, onion slivers, sliced mushroom, sweet corn kernels and sliced olives (pepper colour, onion type and olive type to be confirmed; do not add any other vegetable)), seen exactly top-down, outer edge at 82% of frame. Pure white background, no shadow.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `IG-21` — Side-profile cross-section, Thin & Crisp crust, transparent (ingredient questions pending: Rosemary oil)

**File:** `public/assets/pizzas/il-giardino/side-thin.png` · 2048×1024 · png · transparent PNG · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A single cut slice of Il Giardino on the Thin & Crisp base seen in true side profile: a thin, crisp, docked sourdough base with a low edge, the same topping layer on top. Pure white background, no shadow.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ZT-01` — Finished pizza at 45 degrees, transparent (chapter hero)

**File:** `public/assets/pizzas/zucca-e-timo/hero-45.png` · 2048×2048 · png · transparent PNG · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A whole baked Zucca e Timo pizza: white garlic-cream base, melted mozzarella, parmesan, roasted pumpkin pieces with caramelised edges, soft ribbons of caramelised onion, thyme oil drizzle with a few thyme sprigs. Seen from 45 degrees, centred, filling 85% of the frame. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ZT-02` — Perfect top-down, transparent (baked state of the exploded view; Half & Half halves are cut from this)

**File:** `public/assets/pizzas/zucca-e-timo/top-down.png` · 2048×2048 · png · transparent PNG · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A whole baked Zucca e Timo pizza: white garlic-cream base, melted mozzarella, parmesan, roasted pumpkin pieces with caramelised edges, soft ribbons of caramelised onion, thyme oil drizzle with a few thyme sprigs. Seen exactly top-down, centred, outer crust at 82% of frame width. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ZT-03` — Side-profile cross-section, Classic crust, transparent

**File:** `public/assets/pizzas/zucca-e-timo/side-classic.png` · 2048×1024 · png · transparent PNG · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A single cut slice of Zucca e Timo seen in true side profile: a tall airy Classic Neapolitan sourdough cornicione with open crumb, thin centre, the topping layer (Garlic cream, Mozzarella, Parmesan, Roasted pumpkin, Caramelised onion, Thyme oil) visible on top. Pure white background, no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ZT-04` — Low-angle cinematic hero in its environment (chapter atmosphere)

**File:** `public/assets/pizzas/zucca-e-timo/low-angle.webp` · 2560×1440 · webp · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A whole baked Zucca e Timo pizza on a rustic walnut table in golden autumn light, earthy terracotta, dried botanicals, a wedge of pumpkin out of focus. white garlic-cream base, melted mozzarella, parmesan, roasted pumpkin pieces with caramelised edges, soft ribbons of caramelised onion, thyme oil drizzle with a few thyme sprigs. Camera at table height, 12 degrees elevation, 35 mm, pizza filling the lower two thirds, background softly out of focus, accent colours: pumpkin orange, terracotta, thyme green. No people, no text.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, people, menus, signage
```

### `ZT-05` — Macro crust and topping detail

**File:** `public/assets/pizzas/zucca-e-timo/macro.webp` · 2048×1365 · webp · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. Macro close-up of one edge of a baked Zucca e Timo: the leopard-spotted cornicione in sharp focus, the topping layer (Garlic cream, Mozzarella, Parmesan, Roasted pumpkin, Caramelised onion, Thyme oil) falling softly out of focus behind it, a glossy finishing-oil highlight. Shallow depth of field.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look
```

### `ZT-20` — Top-down, Thin & Crisp crust, transparent

**File:** `public/assets/pizzas/zucca-e-timo/top-down-thin.png` · 2048×2048 · png · transparent PNG · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. The same Zucca e Timo on a Thin & Crisp sourdough base: rolled thin and docked, low crisp edge with light blistering, same toppings (white garlic-cream base, melted mozzarella, parmesan, roasted pumpkin pieces with caramelised edges, soft ribbons of caramelised onion, thyme oil drizzle with a few thyme sprigs), seen exactly top-down, outer edge at 82% of frame. Pure white background, no shadow.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `ZT-21` — Side-profile cross-section, Thin & Crisp crust, transparent

**File:** `public/assets/pizzas/zucca-e-timo/side-thin.png` · 2048×1024 · png · transparent PNG · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A single cut slice of Zucca e Timo on the Thin & Crisp base seen in true side profile: a thin, crisp, docked sourdough base with a low edge, the same topping layer on top. Pure white background, no shadow.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `DP-01` — Finished pizza at 45 degrees, transparent (chapter hero) (ingredient questions pending: San Marzano tomato)

**File:** `public/assets/pizzas/diavola-piccante/hero-45.png` · 2048×2048 · png · transparent PNG · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A whole baked Diavola Piccante pizza: melted mozzarella with sliced jalapeño rings, strips of fire-roasted peppers (charred skin), pickled chilli slices, finished with a slow drizzle of house chilli oil with chilli flakes (sauce base to be confirmed; NO pepperoni, salami or any meat). Seen from 45 degrees, centred, filling 85% of the frame. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `DP-02` — Perfect top-down, transparent (baked state of the exploded view; Half & Half halves are cut from this) (ingredient questions pending: San Marzano tomato)

**File:** `public/assets/pizzas/diavola-piccante/top-down.png` · 2048×2048 · png · transparent PNG · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A whole baked Diavola Piccante pizza: melted mozzarella with sliced jalapeño rings, strips of fire-roasted peppers (charred skin), pickled chilli slices, finished with a slow drizzle of house chilli oil with chilli flakes (sauce base to be confirmed; NO pepperoni, salami or any meat). Seen exactly top-down, centred, outer crust at 82% of frame width. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `DP-03` — Side-profile cross-section, Classic crust, transparent (ingredient questions pending: San Marzano tomato)

**File:** `public/assets/pizzas/diavola-piccante/side-classic.png` · 2048×1024 · png · transparent PNG · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A single cut slice of Diavola Piccante seen in true side profile: a tall airy Classic Neapolitan sourdough cornicione with open crumb, thin centre, the topping layer (Mozzarella, Jalapeño, Fire-roasted peppers, Pickled chilli, House chilli oil) visible on top. Pure white background, no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `DP-04` — Low-angle cinematic hero in its environment (chapter atmosphere) (ingredient questions pending: San Marzano tomato)

**File:** `public/assets/pizzas/diavola-piccante/low-angle.webp` · 2560×1440 · webp · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A whole baked Diavola Piccante pizza on a rustic walnut table in deep terracotta wall, dark wood, glowing oven embers behind, dramatic directional light. melted mozzarella with sliced jalapeño rings, strips of fire-roasted peppers (charred skin), pickled chilli slices, finished with a slow drizzle of house chilli oil with chilli flakes (sauce base to be confirmed; NO pepperoni, salami or any meat). Camera at table height, 12 degrees elevation, 35 mm, pizza filling the lower two thirds, background softly out of focus, accent colours: ember red, chilli oil amber, charcoal. No people, no text.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, people, menus, signage
```

### `DP-05` — Macro crust and topping detail (ingredient questions pending: San Marzano tomato)

**File:** `public/assets/pizzas/diavola-piccante/macro.webp` · 2048×1365 · webp · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. Macro close-up of one edge of a baked Diavola Piccante: the leopard-spotted cornicione in sharp focus, the topping layer (Mozzarella, Jalapeño, Fire-roasted peppers, Pickled chilli, House chilli oil) falling softly out of focus behind it, a glossy finishing-oil highlight. Shallow depth of field.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look
```

### `DP-20` — Top-down, Thin & Crisp crust, transparent (ingredient questions pending: San Marzano tomato)

**File:** `public/assets/pizzas/diavola-piccante/top-down-thin.png` · 2048×2048 · png · transparent PNG · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. The same Diavola Piccante on a Thin & Crisp sourdough base: rolled thin and docked, low crisp edge with light blistering, same toppings (melted mozzarella with sliced jalapeño rings, strips of fire-roasted peppers (charred skin), pickled chilli slices, finished with a slow drizzle of house chilli oil with chilli flakes (sauce base to be confirmed; NO pepperoni, salami or any meat)), seen exactly top-down, outer edge at 82% of frame. Pure white background, no shadow.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `DP-21` — Side-profile cross-section, Thin & Crisp crust, transparent (ingredient questions pending: San Marzano tomato)

**File:** `public/assets/pizzas/diavola-piccante/side-thin.png` · 2048×1024 · png · transparent PNG · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A single cut slice of Diavola Piccante on the Thin & Crisp base seen in true side profile: a thin, crisp, docked sourdough base with a low edge, the same topping layer on top. Pure white background, no shadow.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `FT-01` — Finished pizza at 45 degrees, transparent (chapter hero) (ingredient questions pending: Garlic cream, Rosemary oil)

**File:** `public/assets/pizzas/funghi-al-tartufo/hero-45.png` · 2048×2048 · png · transparent PNG · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A whole baked Funghi al Tartufo pizza: white base, melted mozzarella, parmesan, a generous scatter of mixed mushrooms roasted golden at the edges (varieties to be confirmed; do not add fresh truffle shavings), finished with truffle oil. Seen from 45 degrees, centred, filling 85% of the frame. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `FT-02` — Perfect top-down, transparent (baked state of the exploded view; Half & Half halves are cut from this) (ingredient questions pending: Garlic cream, Rosemary oil)

**File:** `public/assets/pizzas/funghi-al-tartufo/top-down.png` · 2048×2048 · png · transparent PNG · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A whole baked Funghi al Tartufo pizza: white base, melted mozzarella, parmesan, a generous scatter of mixed mushrooms roasted golden at the edges (varieties to be confirmed; do not add fresh truffle shavings), finished with truffle oil. Seen exactly top-down, centred, outer crust at 82% of frame width. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `FT-03` — Side-profile cross-section, Classic crust, transparent (ingredient questions pending: Garlic cream, Rosemary oil)

**File:** `public/assets/pizzas/funghi-al-tartufo/side-classic.png` · 2048×1024 · png · transparent PNG · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A single cut slice of Funghi al Tartufo seen in true side profile: a tall airy Classic Neapolitan sourdough cornicione with open crumb, thin centre, the topping layer (Garlic cream, Mozzarella, Parmesan, Mixed mushrooms, Truffle oil) visible on top. Pure white background, no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `FT-04` — Low-angle cinematic hero in its environment (chapter atmosphere) (ingredient questions pending: Garlic cream, Rosemary oil)

**File:** `public/assets/pizzas/funghi-al-tartufo/low-angle.webp` · 2560×1440 · webp · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A whole baked Funghi al Tartufo pizza on a rustic walnut table in dark olive-green linen, forest textures, walnut board, moody soft light. white base, melted mozzarella, parmesan, a generous scatter of mixed mushrooms roasted golden at the edges (varieties to be confirmed; do not add fresh truffle shavings), finished with truffle oil. Camera at table height, 12 degrees elevation, 35 mm, pizza filling the lower two thirds, background softly out of focus, accent colours: deep olive, mushroom umber, walnut. No people, no text.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, people, menus, signage
```

### `FT-05` — Macro crust and topping detail (ingredient questions pending: Garlic cream, Rosemary oil)

**File:** `public/assets/pizzas/funghi-al-tartufo/macro.webp` · 2048×1365 · webp · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. Macro close-up of one edge of a baked Funghi al Tartufo: the leopard-spotted cornicione in sharp focus, the topping layer (Garlic cream, Mozzarella, Parmesan, Mixed mushrooms, Truffle oil) falling softly out of focus behind it, a glossy finishing-oil highlight. Shallow depth of field.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look
```

### `FT-20` — Top-down, Thin & Crisp crust, transparent (ingredient questions pending: Garlic cream, Rosemary oil)

**File:** `public/assets/pizzas/funghi-al-tartufo/top-down-thin.png` · 2048×2048 · png · transparent PNG · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. The same Funghi al Tartufo on a Thin & Crisp sourdough base: rolled thin and docked, low crisp edge with light blistering, same toppings (white base, melted mozzarella, parmesan, a generous scatter of mixed mushrooms roasted golden at the edges (varieties to be confirmed; do not add fresh truffle shavings), finished with truffle oil), seen exactly top-down, outer edge at 82% of frame. Pure white background, no shadow.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `FT-21` — Side-profile cross-section, Thin & Crisp crust, transparent (ingredient questions pending: Garlic cream, Rosemary oil)

**File:** `public/assets/pizzas/funghi-al-tartufo/side-thin.png` · 2048×1024 · png · transparent PNG · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A single cut slice of Funghi al Tartufo on the Thin & Crisp base seen in true side profile: a thin, crisp, docked sourdough base with a low edge, the same topping layer on top. Pure white background, no shadow.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `PR-01` — Finished pizza at 45 degrees, transparent (chapter hero)

**File:** `public/assets/pizzas/patate-e-rosmarino/hero-45.png` · 2048×2048 · png · transparent PNG · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A whole baked Patate e Rosmarino pizza: garlic cream base, melted mozzarella, parmesan, thin potato slices laid in an elegant overlapping shingle pattern and roasted golden at the edges, finished with rosemary oil and a few rosemary needles. Seen from 45 degrees, centred, filling 85% of the frame. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `PR-02` — Perfect top-down, transparent (baked state of the exploded view; Half & Half halves are cut from this)

**File:** `public/assets/pizzas/patate-e-rosmarino/top-down.png` · 2048×2048 · png · transparent PNG · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A whole baked Patate e Rosmarino pizza: garlic cream base, melted mozzarella, parmesan, thin potato slices laid in an elegant overlapping shingle pattern and roasted golden at the edges, finished with rosemary oil and a few rosemary needles. Seen exactly top-down, centred, outer crust at 82% of frame width. Shot on a flat pure white background with no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `PR-03` — Side-profile cross-section, Classic crust, transparent

**File:** `public/assets/pizzas/patate-e-rosmarino/side-classic.png` · 2048×1024 · png · transparent PNG · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A single cut slice of Patate e Rosmarino seen in true side profile: a tall airy Classic Neapolitan sourdough cornicione with open crumb, thin centre, the topping layer (Garlic cream, Mozzarella, Parmesan, Thin-sliced potato, Rosemary oil) visible on top. Pure white background, no shadow, for cut-out.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `PR-04` — Low-angle cinematic hero in its environment (chapter atmosphere)

**File:** `public/assets/pizzas/patate-e-rosmarino/low-angle.webp` · 2560×1440 · webp · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A whole baked Patate e Rosmarino pizza on a rustic walnut table in rustic Roman kitchen, soft cream plaster, rosemary sprigs, pale wood. garlic cream base, melted mozzarella, parmesan, thin potato slices laid in an elegant overlapping shingle pattern and roasted golden at the edges, finished with rosemary oil and a few rosemary needles. Camera at table height, 12 degrees elevation, 35 mm, pizza filling the lower two thirds, background softly out of focus, accent colours: cream, potato gold, rosemary green. No people, no text.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, people, menus, signage
```

### `PR-05` — Macro crust and topping detail

**File:** `public/assets/pizzas/patate-e-rosmarino/macro.webp` · 2048×1365 · webp · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. Macro close-up of one edge of a baked Patate e Rosmarino: the leopard-spotted cornicione in sharp focus, the topping layer (Garlic cream, Mozzarella, Parmesan, Thin-sliced potato, Rosemary oil) falling softly out of focus behind it, a glossy finishing-oil highlight. Shallow depth of field.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look
```

### `PR-20` — Top-down, Thin & Crisp crust, transparent

**File:** `public/assets/pizzas/patate-e-rosmarino/top-down-thin.png` · 2048×2048 · png · transparent PNG · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. The same Patate e Rosmarino on a Thin & Crisp sourdough base: rolled thin and docked, low crisp edge with light blistering, same toppings (garlic cream base, melted mozzarella, parmesan, thin potato slices laid in an elegant overlapping shingle pattern and roasted golden at the edges, finished with rosemary oil and a few rosemary needles), seen exactly top-down, outer edge at 82% of frame. Pure white background, no shadow.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```

### `PR-21` — Side-profile cross-section, Thin & Crisp crust, transparent

**File:** `public/assets/pizzas/patate-e-rosmarino/side-thin.png` · 2048×1024 · png · transparent PNG · P1 · Batch 4

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. A single cut slice of Patate e Rosmarino on the Thin & Crisp base seen in true side profile: a thin, crisp, docked sourdough base with a low edge, the same topping layer on top. Pure white background, no shadow.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, plate, table, background, shadow, reflection, cropped edge, vignette
```


## Batch 5 — Ingredient Atelier exhibits.

### `ATL-sauce-san-marzano` — Ingredient Atelier exhibit: San Marzano tomato

**File:** `public/assets/ingredients/exhibits/sauce-san-marzano.webp` · 2048×1365 · webp · P1 · Batch 5

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. Still life, macro, shallow depth of field: whole San Marzano tomatoes, elongated, deep red, one cut open, on ivory linen. Quiet, cinematic, one subject only.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look
```

### `ATL-sauce-basil-pesto` — Ingredient Atelier exhibit: Basil pesto

**File:** `public/assets/ingredients/exhibits/sauce-basil-pesto.webp` · 2048×1365 · webp · P1 · Batch 5

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. Still life, macro, shallow depth of field: a small ceramic bowl of fresh basil pesto with basil leaves and a few pine nuts beside it. Quiet, cinematic, one subject only.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look
```

### `ATL-fior-di-latte` — Ingredient Atelier exhibit: Fior di latte

**File:** `public/assets/ingredients/exhibits/fior-di-latte.webp` · 2048×1365 · webp · P1 · Batch 5

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. Still life, macro, shallow depth of field: a ball of fresh fior di latte in a little whey, torn once, on a ceramic plate. Quiet, cinematic, one subject only.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look
```

### `ATL-parmesan` — Ingredient Atelier exhibit: Parmesan

**File:** `public/assets/ingredients/exhibits/parmesan.webp` · 2048×1365 · webp · P1 · Batch 5

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. Still life, macro, shallow depth of field: a wedge of parmesan with a few shavings curling off it on a walnut board. Quiet, cinematic, one subject only.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look
```

### `ATL-burrata-whole` — Ingredient Atelier exhibit: Whole burrata

**File:** `public/assets/ingredients/exhibits/burrata-whole.webp` · 2048×1365 · webp · P1 · Batch 5

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. Still life, macro, shallow depth of field: a whole burrata on a ceramic plate with a knife beside it, one torn open. Quiet, cinematic, one subject only.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look
```

### `ATL-olio-al-rosmarino` — Ingredient Atelier exhibit: Rosemary oil

**File:** `public/assets/ingredients/exhibits/olio-al-rosmarino.webp` · 2048×1365 · webp · P1 · Batch 5

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. Still life, macro, shallow depth of field: a small glass bottle of rosemary oil with fresh rosemary sprigs on pale wood. Quiet, cinematic, one subject only.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look
```

### `ATL-olio-al-timo` — Ingredient Atelier exhibit: Thyme oil

**File:** `public/assets/ingredients/exhibits/olio-al-timo.webp` · 2048×1365 · webp · P1 · Batch 5

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. Still life, macro, shallow depth of field: a small glass bottle of thyme oil with fresh thyme on cream plaster. Quiet, cinematic, one subject only.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look
```

### `ATL-olio-piccante` — Ingredient Atelier exhibit: House chilli oil

**File:** `public/assets/ingredients/exhibits/olio-piccante.webp` · 2048×1365 · webp · P1 · Batch 5

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. Still life, macro, shallow depth of field: a small glass bottle of deep red chilli oil with dried red chillies beside it on dark wood. Quiet, cinematic, one subject only.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look
```

### `ATL-olio-al-tartufo` — Ingredient Atelier exhibit: Truffle oil

**File:** `public/assets/ingredients/exhibits/olio-al-tartufo.webp` · 2048×1365 · webp · P1 · Batch 5

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. Still life, macro, shallow depth of field: a small glass bottle of truffle oil beside mixed mushrooms on dark olive linen. Quiet, cinematic, one subject only.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look
```

### `ATL-kokum-hot-honey` — Ingredient Atelier exhibit: Kokum Hot Honey

**File:** `public/assets/ingredients/exhibits/kokum-hot-honey.webp` · 2048×1365 · webp · P1 · Batch 5

**Prompt**

```
Photorealistic editorial food photograph for a premium pure-vegetarian Italian sourdough pizzeria. Neapolitan-style sourdough pizza: puffy irregular cornicione with leopard-spotted blistering, thin supple centre. Soft warm window light from the upper-left (about 3500 K), gentle amber fill from the right, soft shadows to the lower-right, true-to-life colour, subtle film grain, no HDR. Still life, macro, shallow depth of field: a small glass pot of chilli-infused honey with a wooden honey dipper lifting a thick amber thread, chilli flakes suspended. Quiet, cinematic, one subject only.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look
```

