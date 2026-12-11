import * as THREE from "three";

/** Fill fractions measured from the delivered PNGs (alpha bounding box / canvas). */
export const FILL = { base: 0.961, sauce: 0.886, topDown: 0.932, hero45: 0.845, prototype: 0.998 };

const cache = new Map<string, THREE.CanvasTexture>();

function canvasTexture(key: string, size: number, draw: (ctx: CanvasRenderingContext2D, s: number) => void) {
  const hit = cache.get(key);
  if (hit) return hit;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  draw(ctx, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  cache.set(key, t);
  return t;
}

/** Soft radial contact shadow. */
export const shadowTexture = () =>
  canvasTexture("shadow", 256, (ctx, s) => {
    // a solid ink disc with a two-pixel feather: a print offset, not a soft shadow
    const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    g.addColorStop(0, "rgba(27,22,18,1)");
    g.addColorStop(0.72, "rgba(27,22,18,1)");
    g.addColorStop(0.75, "rgba(27,22,18,0)");
    g.addColorStop(1, "rgba(27,22,18,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
  });

/**
 * Procedural finishing-oil drizzle: a few glossy bezier threads and droplets.
 * Honest placeholder until a keyed drizzle asset (ING-*-oil) is supplied.
 */
export const drizzleTexture = (color: string, flecks?: string) =>
  canvasTexture(`drizzle:${color}:${flecks ?? ""}`, 1024, (ctx, s) => {
    let seed = color.length * 7919 + (flecks ? 31 : 0);
    const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    const r = s * 0.36;
    ctx.lineCap = "round";
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      let a = rnd() * Math.PI * 2;
      let x = s / 2 + Math.cos(a) * r * 0.5, y = s / 2 + Math.sin(a) * r * 0.5;
      ctx.moveTo(x, y);
      for (let k = 0; k < 6; k++) {
        a += (rnd() - 0.5) * 2.2;
        const nx = Math.max(s / 2 - r, Math.min(s / 2 + r, x + Math.cos(a) * r * 0.45));
        const ny = Math.max(s / 2 - r, Math.min(s / 2 + r, y + Math.sin(a) * r * 0.45));
        ctx.quadraticCurveTo(x + (rnd() - 0.5) * 80, y + (rnd() - 0.5) * 80, nx, ny);
        x = nx; y = ny;
      }
      ctx.strokeStyle = color;
      ctx.globalAlpha = 0.72;
      ctx.lineWidth = 7 + rnd() * 6;
      ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,0.55)";
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.5;
      ctx.stroke();
    }
    for (let i = 0; i < 26; i++) {
      const a = rnd() * Math.PI * 2, d = rnd() * r;
      const x = s / 2 + Math.cos(a) * d, y = s / 2 + Math.sin(a) * d, rad = 3 + rnd() * 9;
      ctx.globalAlpha = 0.7;
      ctx.fillStyle = color;
      ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 0.6;
      ctx.fillStyle = "rgba(255,255,255,0.7)";
      ctx.beginPath(); ctx.arc(x - rad * 0.3, y - rad * 0.3, rad * 0.3, 0, Math.PI * 2); ctx.fill();
    }
    if (flecks) {
      ctx.strokeStyle = flecks;
      ctx.globalAlpha = 0.9;
      ctx.lineWidth = 3;
      for (let i = 0; i < 40; i++) {
        const a = rnd() * Math.PI * 2, d = rnd() * r, len = 10 + rnd() * 22, t = rnd() * Math.PI;
        const x = s / 2 + Math.cos(a) * d, y = s / 2 + Math.sin(a) * d;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(t) * len, y + Math.sin(t) * len); ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  });

/** Shared mutable input for the stage (drag, zoom), written by DOM gestures, read in useFrame. */
export const stageInput = {
  yaw: 0,
  yawTarget: 0,
  tiltX: 0,
  tiltTarget: 0,
  zoom: 1,
  zoomTarget: 1,
  pointer: { x: 0, y: 0 },
  dragging: false,
  intro: 0,
};
export const resetStageInput = () => {
  stageInput.yawTarget = 0;
  stageInput.tiltTarget = 0;
  stageInput.zoomTarget = 1;
};

/** Ink silhouette of an image's alpha, for the print-offset shadow behind the hero cut-out. */
export const silhouetteTexture = (image: HTMLImageElement | undefined) => {
  const c = document.createElement("canvas");
  c.width = image?.width || 2; c.height = image?.height || 2;
  const ctx = c.getContext("2d")!;
  if (image) { ctx.drawImage(image, 0, 0); ctx.globalCompositeOperation = "source-in"; ctx.fillStyle = "#1b1612"; ctx.fillRect(0, 0, c.width, c.height); }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};
