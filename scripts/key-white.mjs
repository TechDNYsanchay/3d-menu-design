// Keys a pizza photographed on plain white. Flood-fills the background from the border (near-white and its neutral grey
// shadow), estimates a real alpha on the edge band from how much white is mixed in, removes that white from the edge
// colour (no halo), feathers lightly, sharpens a touch and trims. Usage: node scripts/key-white.mjs <in> <out.png> [maxWidth]
import sharp from "sharp";
const [inp, out, maxW = "2000"] = process.argv.slice(2);
const { data, info } = await sharp(inp).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height, N = W * H;
const px = (i) => [data[i * 3], data[i * 3 + 1], data[i * 3 + 2]];
// background: white, or the neutral grey of the pizza's own shadow on the white
const isBg = (i) => { const [r, g, b] = px(i); const mx = Math.max(r, g, b), mn = Math.min(r, g, b); return (mn > 168 && mx - mn < 30) || (mx - mn < 22 && mn > 30); };
const bg = new Uint8Array(N);
const stack = [];
for (let x = 0; x < W; x++) stack.push(x, (H - 1) * W + x);
for (let y = 0; y < H; y++) stack.push(y * W, y * W + W - 1);
for (const s of stack) if (isBg(s)) bg[s] = 1;
const todo = stack.filter((s) => bg[s]);
while (todo.length) { const p = todo.pop(); const x = p % W, y = (p / W) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue; const n = ny * W + nx; if (!bg[n] && isBg(n)) { bg[n] = 1; todo.push(n); } } }
// edge band: foreground pixels within 2px of background
const band = new Uint8Array(N);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (bg[i]) continue; let near = 0; for (let dy = -2; dy <= 2 && !near; dy++) for (let dx = -2; dx <= 2; dx++) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue; if (bg[ny * W + nx]) { near = 1; break; } } band[i] = near; }
const rgba = Buffer.alloc(N * 4);
const FG_MIN = 110; // a crust pixel with no white mixed in has its darkest channel around here or below
for (let i = 0; i < N; i++) {
  let [r, g, b] = px(i); let a = bg[i] ? 0 : 255;
  if (band[i]) {
    const mn = Math.min(r, g, b);
    const alpha = Math.max(0.08, Math.min(1, (255 - mn) / (255 - FG_MIN)));
    // remove the white that was mixed in: c = (c - (1-a)*255) / a
    const un = (c) => Math.max(0, Math.min(255, Math.round((c - (1 - alpha) * 255) / alpha)));
    r = un(r); g = un(g); b = un(b); a = Math.round(alpha * 255);
  }
  rgba[i * 4] = r; rgba[i * 4 + 1] = g; rgba[i * 4 + 2] = b; rgba[i * 4 + 3] = a;
}
// erode the alpha one pixel (min over 3x3) so no light fringe survives, then feather it: one 3x3 mean
const a0 = Buffer.alloc(N); for (let i = 0; i < N; i++) a0[i] = rgba[i * 4 + 3];
const al = Buffer.alloc(N);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let m = 255; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const nx = x + dx, ny = y + dy; const v = nx < 0 || ny < 0 || nx >= W || ny >= H ? 0 : a0[ny * W + nx]; if (v < m) m = v; } al[y * W + x] = m; }
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let s = 0, n = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue; s += al[ny * W + nx]; n++; } rgba[(y * W + x) * 4 + 3] = Math.round(s / n); }
const keyed = await sharp(rgba, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer();
const trimmed = await sharp(keyed).trim({ threshold: 6 }).png().toBuffer();
await sharp(trimmed).resize({ width: Number(maxW), withoutEnlargement: true }).sharpen({ sigma: 0.9, m1: 0.3, m2: 1.3 }).png({ compressionLevel: 9 }).toFile(out);
const m = await sharp(out).metadata();
console.log(out, m.width, m.height, "bg px", bg.reduce((x, y) => x + y, 0), "of", N);
