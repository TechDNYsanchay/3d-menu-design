# SoBo Patty — The Art of Pizza

Immersive 3D website for SoBo Patty, a premium pure-vegetarian sourdough pizzeria in Belgaum (a DNY Hospitality project). Next.js, TypeScript, Tailwind, React Three Fiber, GSAP. Deployed on Vercel from `main`.

## Status

**Phase 1 — Creative discovery: done. Phase 2 — first asset request: waiting on batch 1.** No experience code has been written yet, by design; the site still shows a placeholder.

## Read in this order

1. `docs/CREATIVE_DIRECTION.md` — the idea, the reference analysis, page architecture, animation strategy
2. `docs/EXPERIENCE_STORYBOARD.md` — every scene, beat by beat
3. `docs/DESIGN_SYSTEM.md` — colour, type, materials, components, motion tokens
4. `docs/INGREDIENT_VERIFICATION.md` — what the workbook confirms, and the open questions
5. `docs/ASSET_MANIFEST.md` — every asset, its spec, priority and batch (`asset-manifest.json` is the machine-readable source)
6. `docs/IMAGE_GENERATION_PROMPTS.md` and `docs/VIDEO_GENERATION_PROMPTS.md` — exact prompts per asset

`src/data/menu.json` holds the customer-facing menu data extracted from the workbook. The workbook itself is internal and is not in this repo.

## Assets

Approved assets go under `public/assets/` at the exact paths in `asset-manifest.json`. Supplied prototype assets (not production) live in `public/assets/_prototype/`.

```bash
npm run assets:check              # report all assets by batch
npm run assets:check -- --batch 1 # only batch 1
npm run assets:check -- --strict  # fail if a mandatory asset is missing or invalid
```

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000. Pushing to `main` deploys to production on Vercel.
