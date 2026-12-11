import type { Quality } from "./store";

/** Detects WebGL, reduced-motion and a quality tier. Runs once on the client. */
export function detectCapabilities(): { quality: Quality; webgl: boolean; reducedMotion: boolean } {
  if (typeof window === "undefined") return { quality: "high", webgl: true, reducedMotion: false };
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let webgl = false;
  let renderer = "";
  try {
    const c = document.createElement("canvas");
    const gl = (c.getContext("webgl2") || c.getContext("webgl")) as WebGLRenderingContext | null;
    if (gl) {
      webgl = true;
      const ext = gl.getExtension("WEBGL_debug_renderer_info");
      renderer = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : "";
    }
  } catch {
    webgl = false;
  }
  const nav = navigator as Navigator & { deviceMemory?: number };
  const mem = nav.deviceMemory ?? 8;
  const cores = navigator.hardwareConcurrency ?? 8;
  const dpr = window.devicePixelRatio || 1;
  const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || window.innerWidth < 820;
  const weakGpu = /SwiftShader|llvmpipe|Mali-4|Adreno 3|PowerVR/i.test(renderer);
  let quality: Quality = "high";
  if (weakGpu || mem <= 2 || cores <= 2) quality = "low";
  else if (mobile || mem <= 4 || dpr > 2.5) quality = "medium";
  return { quality, webgl, reducedMotion };
}

export const dprFor = (q: Quality): [number, number] => (q === "high" ? [1, 2] : q === "medium" ? [1, 1.5] : [1, 1]);
