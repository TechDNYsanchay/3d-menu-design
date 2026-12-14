// Splits an ingredient sheet photographed on plain white into one alpha cut-out per item.
// Keys the white (and its grey shadow) from the border, groups foreground into items by proximity, writes NN.png
// in reading order (rows top to bottom, then left to right) plus index.json. Usage: node scripts/split-sheet.mjs <in> <outDir> [gap]
import sharp from "sharp";
import fs from "node:fs";
const [inp, outDir, gapArg = "28"] = process.argv.slice(2);
const GAP = Number(gapArg);
const { data, info } = await sharp(inp).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height, N = W * H;
const px = (i) => [data[i * 3], data[i * 3 + 1], data[i * 3 + 2]];
const isBg = (i) => { const [r, g, b] = px(i); const mx = Math.max(r, g, b), mn = Math.min(r, g, b); return mn > 150 && mx - mn < 30; }; // the sheet's shadows are light, so dark items (olives) stay
const bg = new Uint8Array(N); const st = [];
for (let x = 0; x < W; x++) st.push(x, (H - 1) * W + x);
for (let y = 0; y < H; y++) st.push(y * W, y * W + W - 1);
for (const s of st) if (isBg(s)) bg[s] = 1;
const todo = st.filter((s) => bg[s]);
while (todo.length) { const p = todo.pop(); const x = p % W, y = (p / W) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue; const n = ny * W + nx; if (!bg[n] && isBg(n)) { bg[n] = 1; todo.push(n); } } }
// alpha with edge decontamination, as key-white.mjs
const band = new Uint8Array(N);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (bg[i]) continue; let near = 0; for (let dy = -2; dy <= 2 && !near; dy++) for (let dx = -2; dx <= 2; dx++) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue; if (bg[ny * W + nx]) { near = 1; break; } } band[i] = near; }
const rgba = Buffer.alloc(N * 4); const FG_MIN = 110;
for (let i = 0; i < N; i++) { let [r, g, b] = px(i); let a = bg[i] ? 0 : 255; if (band[i]) { const mn = Math.min(r, g, b); const al = Math.max(0.08, Math.min(1, (255 - mn) / (255 - FG_MIN))); const un = (c) => Math.max(0, Math.min(255, Math.round((c - (1 - al) * 255) / al))); r = un(r); g = un(g); b = un(b); a = Math.round(al * 255); } rgba[i * 4] = r; rgba[i * 4 + 1] = g; rgba[i * 4 + 2] = b; rgba[i * 4 + 3] = a; }
// group foreground into items: label components of the foreground dilated by GAP (coarse grid for speed)
const C = 4, GW = Math.ceil(W / C), GH = Math.ceil(H / C);
const fgC = new Uint8Array(GW * GH);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!bg[y * W + x]) fgC[((y / C) | 0) * GW + ((x / C) | 0)] = 1;
const R = Math.ceil(GAP / C); const dil = new Uint8Array(GW * GH);
for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) { if (!fgC[y * GW + x]) continue; for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= GW || ny >= GH) continue; dil[ny * GW + nx] = 1; } }
const lab = new Int32Array(GW * GH).fill(-1); const items = [];
for (let s = 0; s < GW * GH; s++) { if (!dil[s] || lab[s] >= 0) continue; const id = items.length; const q = [s]; lab[s] = id; let minx = GW, maxx = 0, miny = GH, maxy = 0, n = 0; while (q.length) { const p = q.pop(); const x = p % GW, y = (p / GW) | 0; if (fgC[p]) { n++; if (x < minx) minx = x; if (x > maxx) maxx = x; if (y < miny) miny = y; if (y > maxy) maxy = y; } for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= GW || ny >= GH) continue; const t = ny * GW + nx; if (dil[t] && lab[t] < 0) { lab[t] = id; q.push(t); } } } if (n > 12) items.push({ id, x0: minx * C, y0: miny * C, x1: Math.min(W, (maxx + 1) * C), y1: Math.min(H, (maxy + 1) * C), n }); }
// reading order: cluster rows by centre y
items.sort((a, b) => (a.y0 + a.y1) / 2 - (b.y0 + b.y1) / 2);
const rows = []; for (const it of items) { const cy = (it.y0 + it.y1) / 2; const row = rows.find((r) => Math.abs(r.cy - cy) < Math.max(80, (it.y1 - it.y0) * 0.6)); if (row) { row.items.push(it); row.cy = (row.cy * (row.items.length - 1) + cy) / row.items.length; } else rows.push({ cy, items: [it] }); }
const ordered = rows.flatMap((r) => r.items.sort((a, b) => a.x0 - b.x0));
fs.mkdirSync(outDir, { recursive: true });
const index = [];
let k = 0;
for (const it of ordered) {
  k++; const pad = 6; const x0 = Math.max(0, it.x0 - pad), y0 = Math.max(0, it.y0 - pad), w = Math.min(W, it.x1 + pad) - x0, h = Math.min(H, it.y1 + pad) - y0;
  const buf = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y0 + y) * W + (x0 + x); const o = (y * w + x) * 4; const gx = ((x0 + x) / C) | 0, gy = ((y0 + y) / C) | 0; const mine = lab[gy * GW + gx] === it.id; buf[o] = rgba[i * 4]; buf[o + 1] = rgba[i * 4 + 1]; buf[o + 2] = rgba[i * 4 + 2]; buf[o + 3] = mine ? rgba[i * 4 + 3] : 0; }
  const name = `${String(k).padStart(2, "0")}.png`;
  const out = await sharp(buf, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();
  const t = await sharp(out).trim({ threshold: 6 }).sharpen({ sigma: 0.8, m1: 0.3, m2: 1.2 }).png({ compressionLevel: 9 }).toFile(`${outDir}/${name}`);
  index.push({ file: name, w: t.width, h: t.height, x: x0, y: y0 });
}
fs.writeFileSync(`${outDir}/index.json`, JSON.stringify(index, null, 1));
console.log(index.map((i) => `${i.file} ${i.w}x${i.h} @${i.x},${i.y}`).join("\n"));
