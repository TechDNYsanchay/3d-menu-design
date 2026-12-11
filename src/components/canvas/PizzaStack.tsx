"use client";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { useTexture, Html, Line } from "@react-three/drei";
import type { ChapterConfig, LayerConfig } from "@/data/chapters";
import { INGREDIENTS } from "@/data/chapters";
import { useExperience } from "@/lib/store";
import { FILL, drizzleTexture, shadowTexture, stageInput } from "./textures";

const smooth = (t: number, a = 0, b = 1) => {
  const x = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return x * x * (3 - 2 * x);
};
const easeOut = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
const img = (t: THREE.Texture) => (t.image as { width?: number; height?: number } | undefined) ?? {};
const srgb = (t: THREE.Texture | THREE.Texture[]) => { for (const x of Array.isArray(t) ? t : [t]) { x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 8; } };

interface Props {
  chapter: ChapterConfig;
  /** -1 leaving left, 0 on stage, 1 entering from right */
  role: "current" | "leaving";
  direction: 1 | -1;
  onLeft?: () => void;
}

/** One pizza on the table: a 45° hero billboard when assembled, a stack of flat sprite layers when exploded. */
export default function PizzaStack({ chapter, role, direction, onLeft }: Props) {
  const group = useRef<THREE.Group>(null);
  const tRef = useRef(role === "current" ? 0 : 1); // transition progress 0..1 (1 = settled)
  const leaveT = useRef(0);
  const sizeRef = useRef(1);

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    const s = useExperience.getState();
    const d = Math.min(dt, 0.05);
    if (role === "current") {
      tRef.current = Math.min(1, tRef.current + d / 1.1);
      const e = easeOut(tRef.current);
      g.position.x = (1 - e) * direction * 1.8;
      g.position.z = (1 - e) * 0.3;
    } else {
      leaveT.current = Math.min(1, leaveT.current + d / 0.9);
      const e = easeOut(leaveT.current);
      g.position.x = -direction * 1.8 * e;
      g.position.z = -0.4 * e;
      if (leaveT.current >= 1) onLeft?.();
    }
    const targetSize = s.size === "large" ? 1 : 0.75;
    sizeRef.current += (targetSize - sizeRef.current) * Math.min(1, d * 6);
    const settle = role === "current" ? easeOut(tRef.current) : 1 - easeOut(leaveT.current);
    g.scale.setScalar(sizeRef.current * (0.85 + 0.15 * settle));
    // yaw: free in the exploded view, a gentle ±4° sway with pointer when assembled
    stageInput.yaw += (stageInput.yawTarget - stageInput.yaw) * Math.min(1, d * 5);
    const sway = s.exploded || s.reducedMotion ? 0 : stageInput.pointer.x * 0.07 + Math.sin(performance.now() / 4000) * 0.03;
    g.rotation.y = stageInput.yaw + sway;
  });

  return (
    <group ref={group}>
      {chapter.layers.length ? <Layers chapter={chapter} /> : <PrototypeHero chapter={chapter} />}
      {chapter.hero45 && <HeroBillboard url={chapter.hero45} />}
      <ContactShadow />
    </group>
  );
}

function ContactShadow() {
  const tex = useMemo(() => shadowTexture(), []);
  const mat = useRef<THREE.MeshBasicMaterial>(null);
  useFrame(() => {
    const s = useExperience.getState();
    if (mat.current) mat.current.opacity = 0.55 * (1 - 0.5 * s.explode);
  });
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.03, 0.002, 0.05]} renderOrder={-1}>
      <planeGeometry args={[1.35, 1.35]} />
      <meshBasicMaterial ref={mat} map={tex} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

/** The approved 45° photograph, facing the camera. Fades out as the exploded view opens. */
function HeroBillboard({ url }: { url: string }) {
  const tex = useTexture(url, srgb);
  const mesh = useRef<THREE.Mesh>(null);
  const mat = useRef<THREE.MeshBasicMaterial>(null);
  const { camera } = useThree();
  const aspect = (img(tex).height ?? 1024) / (img(tex).width ?? 1536);
  const w = 1 / FILL.hero45;
  useFrame(() => {
    const s = useExperience.getState();
    const m = mesh.current;
    if (!m) return;
    m.quaternion.copy(camera.quaternion);
    // tilt with drag in the assembled state (the honest 2.5D tier)
    stageInput.tiltX += (stageInput.tiltTarget - stageInput.tiltX) * 0.1;
    m.rotateX(stageInput.tiltX);
    if (mat.current) mat.current.opacity = 1 - smooth(s.explode, 0, 0.18);
    m.visible = mat.current ? mat.current.opacity > 0.01 : true;
  });
  return (
    <mesh ref={mesh} position={[0, (w * aspect) / 2 - 0.1, 0]} renderOrder={50}>
      <planeGeometry args={[w, w * aspect]} />
      <meshBasicMaterial ref={mat} map={tex} transparent depthWrite={false} toneMapped={false} alphaTest={0.02} />
    </mesh>
  );
}

/** Chapters without approved assets yet: the keyed prototype crop, lying flat, labelled as such. */
function PrototypeHero({ chapter }: { chapter: ChapterConfig }) {
  const tex = useTexture(chapter.prototypeHero!, srgb);
  const w = 1 / FILL.prototype;
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <planeGeometry args={[w, w]} />
        <meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} alphaTest={0.05} />
      </mesh>
      <Html position={[0, 0.02, 0.62]} center zIndexRange={[5, 0]} style={{ pointerEvents: "none" }}>
        <span className="label whitespace-nowrap rounded-sm bg-charcoal/70 px-2 py-1 text-[10px] text-porcelain/80">prototype asset</span>
      </Html>
    </group>
  );
}

/* ---------------------------------------------------------------- the exploded stack */

function Layers({ chapter }: { chapter: ChapterConfig }) {
  const n = chapter.layers.length;
  return (
    <group>
      {chapter.layers.map((l, i) => (
        <Layer key={l.id} layer={l} index={i} count={n} side={i % 2 === 0 ? 1 : -1} />
      ))}
      {chapter.topDown && <BakedOverlay url={chapter.topDown} />}
    </group>
  );
}

/** The baked top-down photo sits on top of the flat stack; it fades as the layers separate. */
function BakedOverlay({ url }: { url: string }) {
  const tex = useTexture(url, srgb);
  const mat = useRef<THREE.MeshBasicMaterial>(null);
  useFrame(() => {
    const s = useExperience.getState();
    if (mat.current) mat.current.opacity = (1 - smooth(s.explode, 0.08, 0.3)) * smooth(s.explode, 0, 0.03);
  });
  const w = 1 / FILL.topDown;
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]} renderOrder={40}>
      <planeGeometry args={[w, w]} />
      <meshBasicMaterial ref={mat} map={tex} transparent depthWrite={false} toneMapped={false} opacity={0} />
    </mesh>
  );
}

function useLayerMotion(index: number, count: number) {
  // per-layer stagger: lower layers settle first on reassembly, upper layers rise last
  const stagger = 0.07;
  return (explode: number) => smooth(explode * (1 + stagger * count) - stagger * index);
}

function Layer({ layer, index, count, side }: { layer: LayerConfig; index: number; count: number; side: 1 | -1 }) {
  const group = useRef<THREE.Group>(null);
  const mats = useRef<THREE.MeshBasicMaterial[]>([]);
  const labelRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<{ opacity: number } | null>(null);
  const progress = useLayerMotion(index, count);
  const hoverLift = useRef(0);
  const shadowTex = useMemo(() => shadowTexture(), []);
  const shadowMat = useRef<THREE.MeshBasicMaterial>(null);
  const name = INGREDIENTS[layer.id]?.name ?? layer.id;
  const setHovered = useExperience((s) => s.setHovered);
  const narrow = useThree((st) => st.size.width < 640); // phones: the legend carries the names, floating labels would clip
  const labelPos = useMemo<[number, number, number]>(() => [side * 0.78, 0.02, 0.05], [side]);
  const anchorPos = useMemo<[number, number, number]>(() => [side * 0.42, 0.0, 0.05], [side]);

  useFrame((_, dt) => {
    const s = useExperience.getState();
    const g = group.current;
    if (!g) return;
    const p = progress(s.explode);
    const hovered = s.hovered === layer.id;
    const anyHovered = s.hovered !== null;
    hoverLift.current += ((hovered ? 1 : 0) - hoverLift.current) * Math.min(1, dt * 8);
    g.position.y = 0.012 + layer.height * p + hoverLift.current * 0.05;
    const sc = 1 + hoverLift.current * 0.06;
    g.scale.set(sc, 1, sc);
    g.rotation.y = hoverLift.current * 0.1;
    const dim = anyHovered && !hovered ? 0.45 : 1;
    const stackVis = smooth(s.explode, 0, 0.03);
    const vis = (layer.kind === "drizzle" ? 0.9 : 1) * stackVis;
    for (const m of mats.current) m.opacity = vis * dim;
    g.visible = stackVis > 0.001;
    if (shadowMat.current) shadowMat.current.opacity = 0.35 * p * stackVis;
    const show = smooth(s.explode, 0.35, 0.6) * (s.exploded ? 1 : 0);
    if (labelRef.current) {
      labelRef.current.style.opacity = String(show * (anyHovered && !hovered ? 0.4 : 1));
      labelRef.current.style.transform = `translateY(${(1 - show) * 8}px)`;
    }
    if (lineRef.current) lineRef.current.opacity = show * 0.8;
  });

  const register = (m: THREE.MeshBasicMaterial | null) => {
    if (m && !mats.current.includes(m)) mats.current.push(m);
  };
  const pointer = {
    onPointerOver: (e: { stopPropagation: () => void }) => { e.stopPropagation(); setHovered(layer.id); },
    onPointerOut: () => setHovered(null),
    onClick: (e: { stopPropagation: () => void }) => { e.stopPropagation(); setHovered(useExperience.getState().hovered === layer.id ? null : layer.id); },
  };

  return (
    <group ref={group} renderOrder={index}>
      {/* soft shadow this layer throws on the one beneath */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.02, -0.01, 0.03]} renderOrder={index - 0.5}>
        <planeGeometry args={[layer.diameter ? layer.diameter * 1.15 : 1.05, layer.diameter ? layer.diameter * 1.15 : 1.05]} />
        <meshBasicMaterial ref={shadowMat} map={shadowTex} transparent depthWrite={false} toneMapped={false} opacity={0} />
      </mesh>
      {layer.kind === "disc" && <Disc layer={layer} register={register} pointer={pointer} />}
      {layer.kind === "pieces" && <Pieces layer={layer} register={register} pointer={pointer} />}
      {layer.kind === "drizzle" && <Drizzle layer={layer} register={register} pointer={pointer} />}
      {!narrow && <Line ref={lineRef as never} points={[anchorPos, labelPos]} color="#c8a16a" lineWidth={1} transparent opacity={0} depthWrite={false} />}
      {!narrow && <Html position={labelPos} zIndexRange={[20, 10]} style={{ pointerEvents: "none" }} center={false}>
        <div ref={labelRef} className="pointer-events-none select-none" style={{ opacity: 0, transform: `translate(${side === 1 ? "8px" : "calc(-100% - 8px)"}, -50%)`, transition: "opacity 240ms, transform 240ms", whiteSpace: "nowrap" }}>
          <span className="note text-porcelain drop-shadow-[0_1px_2px_rgba(36,33,29,0.9)]">{name}{layer.placeholder ? " *" : ""}</span>
        </div>
      </Html>}
    </group>
  );
}

type Reg = (m: THREE.MeshBasicMaterial | null) => void;
type Ptr = { onPointerOver: (e: { stopPropagation: () => void }) => void; onPointerOut: () => void; onClick: (e: { stopPropagation: () => void }) => void };

function Disc({ layer, register, pointer }: { layer: LayerConfig; register: Reg; pointer: Ptr }) {
  const tex = useTexture(layer.texture!, srgb);
  const fill = layer.id === "base-sourdough" ? FILL.base : FILL.sauce;
  const w = (layer.diameter ?? 1) / fill;
  const classic = useExperience((s) => s.crust === "classic");
  const isBase = layer.id === "base-sourdough";
  return (
    <group>
      {/* a little crust volume: two darker copies beneath the base (Classic only) */}
      {isBase && classic && [1, 2].map((k) => (
        <mesh key={k} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.012 * k, 0]} renderOrder={-k}>
          <planeGeometry args={[w * (1 - 0.01 * k), w * (1 - 0.01 * k)]} />
          <meshBasicMaterial ref={register} map={tex} transparent depthWrite={false} toneMapped={false} color={k === 1 ? "#b08a63" : "#8a6a48"} />
        </mesh>
      ))}
      <mesh rotation={[-Math.PI / 2, 0, 0]} {...pointer}>
        <planeGeometry args={[w, w]} />
        <meshBasicMaterial ref={register} map={tex} transparent depthWrite={false} toneMapped={false} alphaTest={0.02} />
      </mesh>
    </group>
  );
}

function Pieces({ layer, register, pointer }: { layer: LayerConfig; register: Reg; pointer: Ptr }) {
  const urls = useMemo(() => {
    const ids = Array.from(new Set(layer.pieces!.map((p) => p.sprite)));
    return ids.map((i) => `${layer.spriteSet}/${String(i + 1).padStart(2, "0")}.png`);
  }, [layer]);
  const textures = useTexture(urls, srgb);
  return (
    <group>
      {layer.pieces!.map((p, i) => {
        const t = textures[Math.min(p.sprite, textures.length - 1)];
        const asp = (img(t).height ?? 1) / (img(t).width ?? 1);
        return (
          <mesh key={i} rotation={[-Math.PI / 2, 0, p.rot]} position={[p.x, 0.001 * i, p.z]} renderOrder={i} {...pointer}>
            <planeGeometry args={[p.size, p.size * asp]} />
            <meshBasicMaterial ref={register} map={t} transparent depthWrite={false} toneMapped={false} alphaTest={0.05} />
          </mesh>
        );
      })}
    </group>
  );
}

function Drizzle({ layer, register, pointer }: { layer: LayerConfig; register: Reg; pointer: Ptr }) {
  const tex = useMemo(() => drizzleTexture(layer.drizzle!.color, layer.drizzle!.flecks), [layer]);
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} {...pointer}>
      <planeGeometry args={[0.8, 0.8]} />
      <meshBasicMaterial ref={register} map={tex} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  );
}
