// Builds public/assets/brand/logo-whole.png: SOBO uncut, for the first beat of the intro. The lower half is raised to
// meet the upper (132 px, the measured median gap between the two cut edges), then the seam and the blade notches are healed by closing short vertical
// gaps in a band around the cut line. Letter contours outside the band are untouched.
import sharp from "sharp";
const W = 1774, H = 887, JOIN = 132, SEAM = 400, BAND = 60, MAXGAP = 60, ON = 40; // the halves meet at row ~400 once the lower one is raised 132 px (the measured median gap)
const top = await sharp("public/assets/brand/logo-top.png").ensureAlpha().raw().toBuffer();
const bot = await sharp("public/assets/brand/logo-bottom.png").ensureAlpha().raw().toBuffer();
const out = Buffer.alloc(W * H * 4);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const i = (y * W + x) * 4, ys = y + JOIN; // bottom piece raised
  let a = top[i + 3], src = top, j = i;
  if (ys < H) { const k = (ys * W + x) * 4; if (bot[k + 3] > a) { a = bot[k + 3]; src = bot; j = k; } }
  out[i] = src[j]; out[i + 1] = src[j + 1]; out[i + 2] = src[j + 2]; out[i + 3] = a;
}
// the letters: their most common colour and alpha (the supplied pieces are #2b3e00 at alpha 219, never 255)
const hist = new Map(), ah = new Map(); for (let i = 0; i < W * H; i++) if (out[i * 4 + 3] > 128) { const k = (out[i * 4] << 16) | (out[i * 4 + 1] << 8) | out[i * 4 + 2]; hist.set(k, (hist.get(k) ?? 0) + 1); ah.set(out[i * 4 + 3], (ah.get(out[i * 4 + 3]) ?? 0) + 1); }
const mode = (m) => [...m.entries()].sort((a, b) => b[1] - a[1])[0][0];
const kk = mode(hist), col = [kk >> 16, (kk >> 8) & 255, kk & 255], SOLID = mode(ah);
const y0 = SEAM - BAND, y1 = SEAM + BAND;
// the cut edges carry a dark fringe from how the pieces were cut: in the band, every pixel takes the letter colour
for (let y = y0; y < y1; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4; if (out[i + 3] > 0) { out[i] = col[0]; out[i + 1] = col[1]; out[i + 2] = col[2]; if (out[i + 3] > 160) out[i + 3] = SOLID; } }
for (let x = 0; x < W; x++) {
  let y = y0;
  while (y < y1) {
    if (out[(y * W + x) * 4 + 3] > ON) { y++; continue; }
    let g = y; while (g < y1 && out[(g * W + x) * 4 + 3] <= ON) g++; // transparent run y..g-1
    const above = y > 0 && out[((y - 1) * W + x) * 4 + 3] > ON, below = g < H && out[(g * W + x) * 4 + 3] > ON;
    if (above && below && g - y <= MAXGAP) for (let k = y; k < g; k++) { const i = (k * W + x) * 4; out[i] = col[0]; out[i + 1] = col[1]; out[i + 2] = col[2]; out[i + 3] = SOLID; }
    y = g;
  }
}
// soft edge pixels along the seam, with solid letter above and below, become solid too, so no hairline remains
for (let y = y0; y < y1; y++) for (let x = 0; x < W; x++) {
  const i = (y * W + x) * 4; if (out[i + 3] === 0 || out[i + 3] >= SOLID) continue;
  let up = y - 1, dn = y + 1; while (up > y0 && out[(up * W + x) * 4 + 3] > 0 && out[(up * W + x) * 4 + 3] < SOLID) up--; while (dn < y1 && out[(dn * W + x) * 4 + 3] > 0 && out[(dn * W + x) * 4 + 3] < SOLID) dn++;
  if (out[(up * W + x) * 4 + 3] >= SOLID && out[(dn * W + x) * 4 + 3] >= SOLID) { out[i] = col[0]; out[i + 1] = col[1]; out[i + 2] = col[2]; out[i + 3] = SOLID; }
}
await sharp(out, { raw: { width: W, height: H, channels: 4 } }).png({ compressionLevel: 9 }).toFile("public/assets/brand/logo-whole.png");
console.log("ok");
