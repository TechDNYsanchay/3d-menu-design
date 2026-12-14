// Writes public/assets/grain.png: a 256px tile of monochrome noise used by .grain in globals.css (replaces the SVG turbulence
// filter, which re-rasterises on every animation step and cost ~12ms a frame in software rendering).
import sharp from "sharp";
const S = 256, px = Buffer.alloc(S * S * 4);
let seed = 1337; const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
for (let i = 0; i < S * S; i++) { const v = Math.round(rnd() * 255); px[i * 4] = px[i * 4 + 1] = px[i * 4 + 2] = v; px[i * 4 + 3] = 230; }
await sharp(px, { raw: { width: S, height: S, channels: 4 } }).png({ compressionLevel: 9 }).toFile("public/assets/grain.png");
console.log("ok");
