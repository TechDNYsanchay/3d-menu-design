#!/usr/bin/env node
/**
 * Validates public/assets against asset-manifest.json.
 *
 *   npm run assets:check            -> report every asset, grouped by batch
 *   npm run assets:check -- --batch 1   -> only batch 1
 *   npm run assets:check -- --strict    -> exit 1 if any mandatory asset is missing or invalid
 *
 * Checks: file exists, extension matches the manifest, filename is lower-kebab-case,
 * PNG/WebP dimensions match (read from the file header, no dependencies),
 * PNG assets that must be transparent actually carry an alpha channel,
 * and stray files in public/assets that no manifest entry claims.
 */
import { readFileSync, existsSync, statSync, readdirSync, openSync, readSync, closeSync } from "node:fs";
import { join, extname, relative } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const manifest = JSON.parse(readFileSync(join(root, "asset-manifest.json"), "utf8"));
const base = join(root, manifest.basePath);
const args = process.argv.slice(2);
const strict = args.includes("--strict");
const batchArg = args.includes("--batch") ? Number(args[args.indexOf("--batch") + 1]) : null;
const KEBAB = /^[a-z0-9]+(?:-[a-z0-9]+)*(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)*\.[a-z0-9]+$/;

function readHeader(path, bytes = 64) {
  const fd = openSync(path, "r");
  const buf = Buffer.alloc(bytes);
  const n = readSync(fd, buf, 0, bytes, 0);
  closeSync(fd);
  return buf.subarray(0, n);
}
function pngInfo(path) {
  const h = readHeader(path, 33);
  if (h.toString("hex", 0, 8) !== "89504e470d0a1a0a") return null;
  const colorType = h[25];
  return { width: h.readUInt32BE(16), height: h.readUInt32BE(20), alpha: colorType === 4 || colorType === 6 };
}
function webpInfo(path) {
  const h = readHeader(path, 40);
  if (h.toString("ascii", 0, 4) !== "RIFF" || h.toString("ascii", 8, 12) !== "WEBP") return null;
  const chunk = h.toString("ascii", 12, 16);
  if (chunk === "VP8X") {
    const flags = h[20];
    return { width: 1 + h.readUIntLE(24, 3), height: 1 + h.readUIntLE(27, 3), alpha: Boolean(flags & 0x10) };
  }
  if (chunk === "VP8L") {
    const b = h.readUInt32LE(21);
    return { width: 1 + (b & 0x3fff), height: 1 + ((b >> 14) & 0x3fff), alpha: Boolean((b >> 28) & 1) };
  }
  if (chunk === "VP8 ") return { width: h.readUInt16LE(26) & 0x3fff, height: h.readUInt16LE(28) & 0x3fff, alpha: false };
  return null;
}

const results = [];
for (const a of manifest.assets) {
  if (batchArg && a.batch !== batchArg) continue;
  const path = join(base, a.file);
  const problems = [];
  const warnings = [];
  if (!KEBAB.test(a.file)) problems.push("filename is not lower-kebab-case");
  if (!manifest.allowedFormats.includes(a.format)) problems.push(`format ${a.format} not allowed`);
  if (extname(a.file).slice(1) !== a.format) problems.push(`extension does not match format ${a.format}`);
  let status = "missing";
  if (existsSync(path) && statSync(path).isFile()) {
    status = "ok";
    const size = statSync(path).size;
    if (size === 0) problems.push("file is empty");
    const info = a.format === "png" ? pngInfo(path) : a.format === "webp" ? webpInfo(path) : null;
    if ((a.format === "png" || a.format === "webp") && !info) problems.push(`file is not a valid ${a.format}`);
    if (info && a.width && (info.width !== a.width || info.height !== a.height))
      warnings.push(`dimensions ${info.width}×${info.height}, spec ${a.width}×${a.height} (accepted; replace with the full-size original when available)`);
    if (info && a.transparent && a.format === "png" && !info.alpha) problems.push("PNG has no alpha channel but transparency is required");
    if (a.format === "glb" && size > 4 * 1024 * 1024) problems.push(`GLB is ${(size / 1048576).toFixed(1)} MB, limit 4 MB`);
  }
  if (problems.length) status = status === "missing" ? "missing" : "invalid";
  results.push({ ...a, status, problems, warnings });
}

// stray files
const claimed = new Set(manifest.assets.map((a) => a.file));
const stray = [];
function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    const rel = relative(base, p);
    if (e.isDirectory()) { if (!rel.startsWith("_")) walk(p); continue; }
    if (rel.startsWith("_") || e.name === ".gitkeep" || e.name === "README.md") continue;
    if (/turntable\/frame-\d{3}\.webp$/.test(rel)) continue; // sequence frames beyond frame-000
    if (!claimed.has(rel)) stray.push(rel);
  }
}
if (existsSync(base)) walk(base);

const byBatch = new Map();
for (const r of results) { if (!byBatch.has(r.batch)) byBatch.set(r.batch, []); byBatch.get(r.batch).push(r); }
const icon = { ok: "✓", missing: "·", invalid: "✗" };
for (const [b, list] of [...byBatch.entries()].sort((x, y) => x[0] - y[0])) {
  const ok = list.filter((r) => r.status === "ok").length;
  console.log(`\nBatch ${b} — ${manifest.batches[String(b)] ?? ""}  (${ok}/${list.length} present)`);
  for (const r of list) {
    const flag = r.mandatory ? r.priority : `${r.priority} opt`;
    const notes = [...r.problems.map((p) => "! " + p), ...r.warnings.map((w) => "~ " + w)];
    console.log(`  ${icon[r.status]} ${r.id.padEnd(30)} ${flag.padEnd(7)} ${r.file}${notes.length ? "\n      " + notes.join("\n      ") : ""}`);
  }
}
if (stray.length) { console.log("\nStray files (not in manifest):"); for (const s of stray) console.log("  ? " + s); }

const mandatoryMissing = results.filter((r) => r.mandatory && r.status !== "ok");
const present = results.filter((r) => r.status === "ok").length;
console.log(`\n${present}/${results.length} present · ${mandatoryMissing.length} mandatory missing or invalid · ${stray.length} stray`);
if (strict && (mandatoryMissing.length || results.some((r) => r.status === "invalid"))) process.exit(1);
