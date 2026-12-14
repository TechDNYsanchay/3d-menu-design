// Second pass over an alpha cut-out: removes the neutral grey drop shadow the sheet rendered under each item (flooded in
// from the transparent side), clears a white hole in the middle of a ring (the onion), erodes the alpha one pixel to
// kill any light fringe, then feathers. Usage: node scripts/clean-cutout.mjs <in.png> <out.png> [--no-shadow] [--hole] [--band=px]
import sharp from "sharp";
const [inp, out, ...flags] = process.argv.slice(2);
const SHADOW = !flags.includes("--no-shadow"), HOLE = flags.includes("--hole");
const BAND = Number((flags.find((f) => f.startsWith("--band=")) ?? "--band=24").slice(7)); // how deep the shadow band may reach; smaller for cream items
const { data, info } = await sharp(inp).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height, N = W * H;
const d = Buffer.from(data);
const neutral = (i) => { const r = d[i * 4], g = d[i * 4 + 1], b = d[i * 4 + 2]; const mx = Math.max(r, g, b), mn = Math.min(r, g, b); return (mx - mn < 16 && mn > 70) || (mn > 232 && mx - mn < 14); };
const white = (i) => { const r = d[i * 4], g = d[i * 4 + 1], b = d[i * 4 + 2]; return Math.min(r, g, b) > 226 && Math.max(r, g, b) - Math.min(r, g, b) < 16; };
// the sheet's drop shadows are a light warm grey (low saturation, bright) and sit in a thin band along the transparent edge
const warmGrey = (i) => { const r = d[i * 4], g = d[i * 4 + 1], b = d[i * 4 + 2]; const mx = Math.max(r, g, b), mn = Math.min(r, g, b); return mx - mn < 64 && mn > 140; };
const dist = new Int16Array(N).fill(-1); { const q = []; for (let i = 0; i < N; i++) if (d[i * 4 + 3] < 40) { dist[i] = 0; q.push(i); } let qi = 0; while (qi < q.length) { const p = q[qi++]; const x = p % W, y = (p / W) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue; const n = ny * W + nx; if (dist[n] < 0) { dist[n] = dist[p] + 1; q.push(n); } } } }
const flood = (seeds, test) => { const seen = new Uint8Array(N); const todo = []; for (const s of seeds) if (!seen[s] && test(s)) { seen[s] = 1; todo.push(s); } while (todo.length) { const p = todo.pop(); const x = p % W, y = (p / W) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue; const n = ny * W + nx; if (!seen[n] && test(n)) { seen[n] = 1; todo.push(n); } } } return seen; };
let removed = 0;
if (SHADOW) {
  // from every transparent pixel, walk into neutral grey or white pixels: that is the shadow (or a white remnant)
  const seeds = []; for (let i = 0; i < N; i++) if (d[i * 4 + 3] < 40) seeds.push(i);
  // the walk may pass through the soft edge pixels (they are not grey once decontaminated), but only grey pixels go
  const shadow = (i) => neutral(i) || (warmGrey(i) && dist[i] <= BAND);
  const grey = flood(seeds, (i) => d[i * 4 + 3] < 200 || shadow(i));
  const lowGrey = (i) => { const r = d[i * 4], g = d[i * 4 + 1], b = d[i * 4 + 2]; return Math.max(r, g, b) - Math.min(r, g, b) < 60; }; // a faint shadow pixel, once its white is removed, is a mid grey
  for (let i = 0; i < N; i++) {
    const a = d[i * 4 + 3];
    if (a < 40) { if (a) { d[i * 4 + 3] = 0; removed++; } continue; } // near-invisible residue
    if (grey[i] && (shadow(i) || (a < 200 && lowGrey(i) && dist[i] <= BAND))) { d[i * 4 + 3] = 0; removed++; }
  }
}
if (HOLE) {
  // a white region around the centre of the item is the sheet showing through a ring
  let minx = W, maxx = 0, miny = H, maxy = 0; for (let i = 0; i < N; i++) if (d[i * 4 + 3] > 40) { const x = i % W, y = (i / W) | 0; if (x < minx) minx = x; if (x > maxx) maxx = x; if (y < miny) miny = y; if (y > maxy) maxy = y; }
  const c = (((miny + maxy) / 2) | 0) * W + (((minx + maxx) / 2) | 0);
  if (white(c)) { const hole = flood([c], (i) => d[i * 4 + 3] > 0 && white(i)); for (let i = 0; i < N; i++) if (hole[i]) { d[i * 4 + 3] = 0; removed++; } }
}
// erode alpha by one pixel (min over 3x3), then feather (mean over 3x3)
const a0 = Buffer.alloc(N); for (let i = 0; i < N; i++) a0[i] = d[i * 4 + 3];
const a1 = Buffer.alloc(N);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let m = 255; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const nx = x + dx, ny = y + dy; const v = nx < 0 || ny < 0 || nx >= W || ny >= H ? 0 : a0[ny * W + nx]; if (v < m) m = v; } a1[y * W + x] = m; }
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let s = 0, n = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue; s += a1[ny * W + nx]; n++; } d[(y * W + x) * 4 + 3] = Math.round(s / n); }
const png = await sharp(d, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer();
await sharp(png).trim({ threshold: 6 }).png({ compressionLevel: 9 }).toFile(out);
const m = await sharp(out).metadata();
console.log(out, m.width, m.height, "removed", removed);
