// Keys a pizza photographed on plain white: flood-fills the near-white, low-saturation background (and its soft shadow)
// from the border, feathers the edge, trims to content. Usage: node scripts/key-white.mjs <in> <out.png> [maxWidth]
import sharp from "sharp";
const [inp, out, maxW = "2000"] = process.argv.slice(2);
const { data, info } = await sharp(inp).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height;
const bg = new Uint8Array(W * H);
const isBg = (i) => { const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2]; const mx = Math.max(r, g, b), mn = Math.min(r, g, b); return mn > 168 && mx - mn < 28; };
const q = [];
for (let x = 0; x < W; x++) { q.push(x, (H - 1) * W + x); }
for (let y = 0; y < H; y++) { q.push(y * W, y * W + W - 1); }
for (const s of q) if (!bg[s] && isBg(s)) { bg[s] = 1; }
const stack = q.filter((s) => bg[s]);
while (stack.length) { const p = stack.pop(); const x = p % W, y = (p / W) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue; const n = ny * W + nx; if (!bg[n] && isBg(n)) { bg[n] = 1; stack.push(n); } } }
const alpha = Buffer.alloc(W * H); for (let i = 0; i < W * H; i++) alpha[i] = bg[i] ? 0 : 255;
// feather: 3x3 box, twice
let a = alpha;
for (let pass = 0; pass < 2; pass++) { const b = Buffer.alloc(W * H); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let s = 0, n = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue; s += a[ny * W + nx]; n++; } b[y * W + x] = Math.round(s / n); } a = b; }
const rgba = Buffer.alloc(W * H * 4);
for (let i = 0; i < W * H; i++) { rgba[i * 4] = data[i * 3]; rgba[i * 4 + 1] = data[i * 3 + 1]; rgba[i * 4 + 2] = data[i * 3 + 2]; rgba[i * 4 + 3] = a[i]; }
const trimmed = await sharp(rgba, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer();
const t = await sharp(trimmed).trim({ threshold: 4 }).png().toBuffer();
await sharp(t).resize({ width: Number(maxW), withoutEnlargement: true }).png({ compressionLevel: 9 }).toFile(out);
const m = await sharp(out).metadata();
console.log(out, m.width, m.height, m.channels, "bg px", bg.reduce((x, y) => x + y, 0), "of", W * H);
