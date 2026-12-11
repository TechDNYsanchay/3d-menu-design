"use client";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture, Preload } from "@react-three/drei";
import { useGesture } from "@use-gesture/react";
import { CHAPTERS, chapterFor } from "@/data/chapters";
import { useExperience } from "@/lib/store";
import { dprFor } from "@/lib/quality";
import PizzaStack from "./PizzaStack";
import { stageInput, resetStageInput } from "./textures";

const img = (t: THREE.Texture) => (t.image as { width?: number; height?: number } | undefined) ?? {};
const srgb = (t: THREE.Texture | THREE.Texture[]) => { for (const x of Array.isArray(t) ? t : [t]) { x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 8; } };

/** Fixed, full-screen, transparent canvas behind the DOM. */
export default function Stage() {
  const quality = useExperience((s) => s.quality);
  const room = useExperience((s) => s.room);
  const exploded = useExperience((s) => s.exploded);
  const setChapter = useExperience((s) => s.setChapter);
  const chapter = useExperience((s) => s.chapter);
  const wrap = useRef<HTMLDivElement>(null);

  const bind = useGesture(
    {
      onDrag: ({ movement: [mx, my], delta: [dx, dy], velocity: [vx], direction: [dirx], last, first, event }) => {
        const s = useExperience.getState();
        stageInput.dragging = !last;
        if (s.exploded) {
          stageInput.yawTarget += dx * 0.012;
          stageInput.tiltTarget = 0;
        } else {
          stageInput.tiltTarget = THREE.MathUtils.clamp(-my * 0.0025, -0.22, 0.22);
          stageInput.yawTarget = THREE.MathUtils.clamp(mx * 0.0015, -0.18, 0.18);
          if (last) {
            stageInput.tiltTarget = 0;
            stageInput.yawTarget = 0;
            // swipe between chapters in the Theatre
            if (s.room === "theatre" && Math.abs(mx) > 70 && vx > 0.3) {
              const next = THREE.MathUtils.clamp(s.chapter - Math.sign(dirx), 0, CHAPTERS.length - 1);
              if (next !== s.chapter) window.dispatchEvent(new CustomEvent("sobo:goto", { detail: next }));
            }
          }
        }
        if (first) event?.preventDefault?.();
        void dy; void setChapter; void chapter;
      },
      onWheel: ({ delta: [, dy], event }) => {
        const s = useExperience.getState();
        if (!s.exploded) return;
        event.preventDefault();
        stageInput.zoomTarget = THREE.MathUtils.clamp(stageInput.zoomTarget - dy * 0.0012, 0.8, 1.6);
      },
      onPinch: ({ offset: [d] }) => {
        if (!useExperience.getState().exploded) return;
        stageInput.zoomTarget = THREE.MathUtils.clamp(d, 0.8, 1.6);
      },
      onMove: ({ xy: [x, y] }) => {
        stageInput.pointer.x = (x / window.innerWidth) * 2 - 1;
        stageInput.pointer.y = (y / window.innerHeight) * 2 - 1;
      },
    },
    { drag: { filterTaps: true, pointer: { touch: true } }, wheel: { eventOptions: { passive: false } }, pinch: { scaleBounds: { min: 0.8, max: 1.6 } } }
  );

  useEffect(() => { if (!exploded) resetStageInput(); }, [exploded, chapter]);

  const interactive = room === "theatre";
  return (
    <div
      ref={wrap}
      {...bind()}
      className={`fixed inset-0 z-0 ${interactive ? "cutter-cursor" : ""}`}
      style={{ pointerEvents: interactive ? "auto" : "none", touchAction: exploded ? "none" : "pan-y" }}
      aria-hidden
    >
      <Canvas
        dpr={dprFor(quality)}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: false }}
        camera={{ fov: 32, near: 0.05, far: 40, position: [0.4, 0.7, 3.4] }}
        onCreated={({ gl }) => { gl.setClearColor(0x000000, 0); gl.toneMapping = THREE.NoToneMapping; gl.outputColorSpace = THREE.SRGBColorSpace; }}
        style={{ position: "absolute", inset: 0 }}
      >
        <CameraRig />
        <Suspense fallback={null}>
          <Pizzas />
          {quality !== "low" && <FloatingSprites />}

          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}

/* ---------------------------------------------------------------- camera */

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const PRESETS = {
  far: { pos: V(0.2, 3.4, 1.6), look: V(0, 0.1, 0) },
  hero: { pos: V(0, 1.42, 2.2), look: V(0, 0.12, 0) },
  explode: { pos: V(1.5, 2.15, 2.35), look: V(0, 0.5, 0) },
  chef: { pos: V(0, 3.1, 0.02), look: V(0, 0, 0) },
  finale: { pos: V(0, 1.6, 3.6), look: V(0, 0.1, 0) },
};
const OFFSET_LANDSCAPE = V(-0.42, 0.08, 0); // look left of the pizza so it sits right of centre, panel on the left
const OFFSET_PORTRAIT = V(0, -0.3, 0); // phones: pizza in the band between the title and the card
const OFFSET_PORTRAIT_EXPLODE = V(0, -0.85, 0);
const OFFSET_EXPLODE = V(-0.3, -0.3, 0); // stack right of the legend card, labels either side, clear of the controls

function CameraRig() {
  const { camera, size } = useThree();
  const pos = useRef(PRESETS.far.pos.clone());
  const look = useRef(PRESETS.far.look.clone());
  const tmp = useMemo(() => ({ p: new THREE.Vector3(), l: new THREE.Vector3(), ol: new THREE.Vector3(), op: new THREE.Vector3() }), []);
  useFrame((_, dt) => {
    const s = useExperience.getState();
    const d = Math.min(dt, 0.05);
    // intro progress: time-based, jumps to 1 once skipped/finished
    if (s.introDone) stageInput.intro = 1;
    else stageInput.intro = Math.min(1, stageInput.intro + d / 2.6);
    const intro = easeInOut(stageInput.intro);
    let target: { pos: THREE.Vector3; look: THREE.Vector3 };
    if (s.room === "opening") {
      tmp.op.lerpVectors(PRESETS.far.pos, PRESETS.hero.pos, intro);
      tmp.ol.lerpVectors(PRESETS.far.look, PRESETS.hero.look, intro);
      target = { pos: tmp.op, look: tmp.ol };
    } else if (s.room === "finale") target = PRESETS.finale;
    else if (s.chefTable) target = PRESETS.chef;
    else if (s.exploded) target = PRESETS.explode;
    else target = PRESETS.hero;
    const portrait = size.width < size.height;
    const dist = (portrait ? (s.exploded ? 1.6 : 2.1) : 1) * (s.exploded ? 1 / stageInput.zoom : 1);
    stageInput.zoom += (stageInput.zoomTarget - stageInput.zoom) * Math.min(1, d * 6);
    const off = s.chefTable || s.room === "finale" ? ZERO : portrait ? (s.exploded ? OFFSET_PORTRAIT_EXPLODE : OFFSET_PORTRAIT) : s.exploded ? OFFSET_EXPLODE : OFFSET_LANDSCAPE;
    tmp.p.copy(target.look).add(target.pos.clone().sub(target.look).multiplyScalar(dist)).add(off);
    tmp.l.copy(target.look).add(off);
    const k = Math.min(1, d * (s.room === "opening" ? 2.2 : 3.2));
    pos.current.lerp(tmp.p, k);
    look.current.lerp(tmp.l, k);
    camera.position.copy(pos.current);
    camera.lookAt(look.current);
  });
  return null;
}
const ZERO = V(0, 0, 0);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/* ---------------------------------------------------------------- scenery */

/** Current + leaving pizza, so chapter changes overlap like a camera move rather than a cut. */
function Pizzas() {
  const chapter = useExperience((s) => s.chapter);
  const direction = useExperience((s) => s.direction);
  const room = useExperience((s) => s.room);
  const [leaving, setLeaving] = useState<number | null>(null);
  const prev = useRef(chapter);
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (prev.current !== chapter) { setLeaving(prev.current); prev.current = chapter; }
  }, [chapter]);
  // the opening pizza arrives after the room resolves
  useEffect(() => {
    const id = setInterval(() => { if (stageInput.intro > 0.42 || useExperience.getState().introDone) { setShow(true); clearInterval(id); } }, 100);
    return () => clearInterval(id);
  }, []);
  const g = useRef<THREE.Group>(null);
  useFrame(() => { if (g.current) g.current.visible = room !== "finale"; });
  if (!show) return null;
  return (
    <group ref={g}>
      {leaving !== null && leaving !== chapter && (
        <Suspense fallback={null} key={`leave-${leaving}`}>
          <PizzaStack chapter={chapterFor(leaving)} role="leaving" direction={direction} onLeft={() => setLeaving(null)} />
        </Suspense>
      )}
      <Suspense fallback={null} key={`cur-${chapter}`}>
        <PizzaStack chapter={chapterFor(chapter)} role="current" direction={direction} />
      </Suspense>
    </group>
  );
}

/** Ingredient gravity: a few sprites drift around the stage and answer to scroll and pointer. */
function FloatingSprites() {
  const urls = useMemo(() => ["/assets/_derived/ingredients/basil/02.png", "/assets/_derived/ingredients/basil/05.png", "/assets/_derived/ingredients/fior-di-latte/01.png", "/assets/_derived/ingredients/basil/07.png", "/assets/_derived/ingredients/fior-di-latte/03.png", "/assets/_derived/ingredients/basil/04.png"], []);
  const tex = useTexture(urls, srgb);
  const refs = useRef<THREE.Mesh[]>([]);
  const seeds = useMemo(() => urls.map((_, i) => ({ r: 0.95 + (i % 3) * 0.22, a: (i / urls.length) * Math.PI * 2, y: 0.35 + (i % 2) * 0.35, sp: 0.15 + (i % 3) * 0.05, rot: i * 0.7 })), [urls]);
  const { size } = useThree();
  useFrame(({ clock }) => {
    const s = useExperience.getState();
    const t = clock.elapsedTime;
    const vis = s.room === "theatre" && !s.exploded && !s.reducedMotion ? 1 : 0;
    const mobile = size.width < 820;
    refs.current.forEach((m, i) => {
      if (!m) return;
      const k = seeds[i];
      if (mobile && i > 2) { m.visible = false; return; }
      const a = k.a + t * k.sp * 0.3;
      m.position.set(Math.cos(a) * k.r, k.y + Math.sin(t * 0.8 + i) * 0.06 - s.scrollVelocity * 0.004, Math.sin(a) * k.r * 0.5 - 0.2);
      m.rotation.set(-Math.PI / 2 + stageInput.pointer.y * 0.2, 0, k.rot + t * 0.1 + stageInput.pointer.x * 0.2);
      const mat = m.material as THREE.MeshBasicMaterial;
      mat.opacity += (vis * 0.7 - mat.opacity) * 0.05;
      m.visible = mat.opacity > 0.01;
    });
  });
  return (
    <group>
      {tex.map((t, i) => {
        const asp = (img(t).height ?? 1) / (img(t).width ?? 1);
        return (
          <mesh key={i} ref={(el) => { if (el) refs.current[i] = el; }} renderOrder={60}>
            <planeGeometry args={[0.13, 0.13 * asp]} />
            <meshBasicMaterial map={t} transparent opacity={0} depthWrite={false} toneMapped={false} alphaTest={0.05} />
          </mesh>
        );
      })}
    </group>
  );
}
