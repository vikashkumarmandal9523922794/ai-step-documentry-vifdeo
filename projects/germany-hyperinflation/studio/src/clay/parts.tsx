// TIJORI "clay documentary" 3D kit: matte clay materials, rounded primitives, full-body clay people
// with real arm/leg poses, Balkan houses, props. Every motion is a pure function of time t (seconds).
import React from 'react';
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export type V3 = [number, number, number];
export const P = {
  wall1: '#e9dcc3', wall2: '#d8c09a', wall3: '#c9b8a0', wall4: '#e4cfa8', stone: '#a59a8a', stoneD: '#857a6c',
  roof: '#b5583a', roofD: '#97462e', wood: '#7a5236', woodL: '#a4744d', glassN: '#2b3038', glassL: '#ffcf7a',
  ground: '#cdb994', road: '#8e877b', walk: '#b9ab92', grass: '#8d9a5c', grassD: '#6c7a45', hill: '#7f8c55', mount: '#8d93a0',
  skin: '#e3b089', skin2: '#c98d64', skin3: '#a86f4b', hairD: '#2f2620', hairB: '#5a4030', hairG: '#b9b3ab',
  coat1: '#4b5563', coat2: '#6b4f3a', coat3: '#3f5a4a', coat4: '#7c3b34', coat5: '#5d5470', coat6: '#8a7a5a',
  pants: '#3a3d48', pants2: '#4a3f36', shoe: '#2a2420', white: '#f3efe6', red: '#b2391f', gold: '#d6a23c',
  concrete: '#a6a39a', concreteD: '#86847c', crate: '#7e6a46', metal: '#55595f', sea: '#23435a', ink: '#1d1714',
};

const mats = new Map<string, THREE.MeshStandardMaterial>();
export const clay = (color: string, e?: string, ei = 0, rough = 0.85) => {
  const k = `${color}|${e ?? ''}|${ei}|${rough}`;
  let m = mats.get(k);
  if (!m) { m = new THREE.MeshStandardMaterial({color, roughness: rough, metalness: 0, emissive: e ?? '#000000', emissiveIntensity: ei}); mats.set(k, m); }
  return m;
};
const geos = new Map<string, THREE.BufferGeometry>();
export const rbox = (w: number, h: number, d: number, r = 0.06) => {
  const k = `${w},${h},${d},${r}`;
  let g = geos.get(k);
  if (!g) { g = new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01)); geos.set(k, g); }
  return g;
};

type GP = {p?: V3; r?: V3; s?: number | V3; children?: React.ReactNode};
export const G: React.FC<GP> = ({p = [0, 0, 0], r = [0, 0, 0], s = 1, children}) => <group position={p} rotation={r} scale={typeof s === 'number' ? [s, s, s] : s}>{children}</group>;
export const Box: React.FC<{p?: V3; size: V3; color: string; r?: V3; round?: number; e?: string; ei?: number; mat?: THREE.Material; ns?: boolean}> = ({p = [0, 0, 0], size, color, r = [0, 0, 0], round = 0.05, e, ei, mat, ns}) =>
  <mesh position={p} rotation={r} geometry={rbox(size[0], size[1], size[2], round)} material={mat ?? clay(color, e, ei)} castShadow={!ns} receiveShadow />;
export const Ball: React.FC<{p?: V3; r: number; color: string; s?: V3; e?: string; ei?: number; seg?: number}> = ({p = [0, 0, 0], r, color, s = [1, 1, 1], e, ei, seg = 20}) =>
  <mesh position={p} scale={s} material={clay(color, e, ei)} castShadow receiveShadow><sphereGeometry args={[r, seg, Math.round(seg * 0.7)]} /></mesh>;
export const Cyl: React.FC<{p?: V3; rt: number; rb?: number; h: number; color: string; r?: V3; seg?: number; e?: string; ei?: number}> = ({p = [0, 0, 0], rt, rb, h, color, r = [0, 0, 0], seg = 20, e, ei}) =>
  <mesh position={p} rotation={r} material={clay(color, e, ei)} castShadow receiveShadow><cylinderGeometry args={[rt, rb ?? rt, h, seg]} /></mesh>;
export const Cap: React.FC<{p?: V3; rad: number; len: number; color: string; r?: V3}> = ({p = [0, 0, 0], rad, len, color, r = [0, 0, 0]}) =>
  <mesh position={p} rotation={r} material={clay(color)} castShadow receiveShadow><capsuleGeometry args={[rad, len, 5, 12]} /></mesh>;

// ---------- text textures (signs, labels) ----------
const texs = new Map<string, THREE.CanvasTexture>();
export const textTex = (lines: string[], o: {w?: number; h?: number; bg?: string; fg?: string; font?: string; sizes?: number[]} = {}) => {
  const k = JSON.stringify([lines, o]);
  let t = texs.get(k);
  if (!t && typeof document !== 'undefined') {
    const W = o.w ?? 1024, H = o.h ?? 256; const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d')!; g.fillStyle = o.bg ?? '#2d3b33'; g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(255,240,210,.55)'; g.lineWidth = 10; g.strokeRect(14, 14, W - 28, H - 28);
    g.fillStyle = o.fg ?? '#f1e2bf'; g.textAlign = 'center'; g.textBaseline = 'middle';
    const sz = o.sizes ?? lines.map((_, i) => (i === 0 ? H * 0.42 : H * 0.2));
    const tot = sz.reduce((a, b) => a + b * 1.15, 0); let y = H / 2 - tot / 2;
    lines.forEach((l, i) => { g.font = `700 ${sz[i]}px ${o.font ?? 'Oswald, Arial Narrow, sans-serif'}`; y += sz[i] * 1.15 / 2; g.fillText(l, W / 2, y + 2); y += sz[i] * 1.15 / 2; });
    t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; texs.set(k, t);
  }
  return t ?? null;
};
export const Sign: React.FC<{p: V3; r?: V3; w: number; h: number; lines: string[]; bg?: string; fg?: string; sizes?: number[]; glow?: number}> = ({p, r = [0, 0, 0], w, h, lines, bg, fg, sizes, glow = 0}) => {
  const tex = textTex(lines, {w: 1024, h: Math.round(1024 * h / w), bg, fg, sizes});
  return <group position={p} rotation={r}>
    <Box size={[w + 0.08, h + 0.08, 0.06]} color={P.wood} round={0.02} />
    <mesh position={[0, 0, 0.032]}><planeGeometry args={[w, h]} /><meshStandardMaterial map={tex ?? undefined} roughness={0.9} emissive={glow ? '#ffffff' : '#000000'} emissiveMap={glow ? tex ?? undefined : undefined} emissiveIntensity={glow} /></mesh>
  </group>;
};

// ---------- math ----------
export const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const sm = (x: number) => { const k = cl(x); return k * k * (3 - 2 * k); };
export const ramp = (t: number, a: number, d: number) => sm((t - a) / d);
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const lerp3 = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
export const pop = (t: number, a: number, d = 0.35) => { const k = cl((t - a) / d); if (k <= 0) return 0; const s = 1.70158 * 1.4; const x = k - 1; return 1 + (s + 1) * x * x * x + s * x * x; };

// ---------- clay person ----------
export type Pose = 'idle' | 'walk' | 'protest' | 'knock' | 'despair' | 'push' | 'point' | 'phone' | 'carry' | 'hold' | 'give' | 'wave' | 'cross' | 'run';
export type Look = {coat?: string; pants?: string; skin?: string; hair?: string; hat?: 'cap' | 'scarf' | 'fedora' | 'none' | 'straw' | 'police' | 'beret'; hatC?: string; female?: boolean; old?: boolean; kid?: boolean; apron?: string; mustache?: boolean; tie?: string};
export const LOOKS: Look[] = [
  {coat: P.coat1, hat: 'cap', hatC: '#3b3a3f', mustache: true}, {coat: P.coat4, female: true, hat: 'scarf', hatC: '#6e2f2a'},
  {coat: P.coat2, hat: 'fedora', hatC: '#3d3128', old: true, hair: P.hairG}, {coat: P.coat3, female: true, hair: P.hairB},
  {coat: P.coat5, hat: 'none', hair: P.hairD}, {coat: P.coat6, hat: 'straw', hatC: '#c9a764', skin: P.skin2, mustache: true},
  {coat: '#5e6b7a', female: true, old: true, hat: 'scarf', hatC: '#2f3138'}, {coat: '#6f4a3b', apron: '#e8e0cf', hat: 'none', hair: P.hairD, mustache: true},
  {coat: '#455a64', hat: 'beret', hatC: '#2a2a2e', skin: P.skin2}, {coat: '#8b5e3c', female: true, hair: P.hairD},
];

export const Person: React.FC<{p: V3; ry?: number; s?: number; look?: Look; pose?: Pose; t?: number; seed?: number; brow?: 'calm' | 'worry' | 'angry' | 'happy'; mouth?: 'n' | 'o' | 'smile' | 'shout'; lean?: number; prop?: React.ReactNode}> =
  ({p, ry = 0, s = 1, look = LOOKS[0], pose = 'idle', t = 0, seed = 0, brow = 'calm', mouth = 'n', lean = 0, prop}) => {
    if (s <= 0.001) return null;
    const L = {coat: P.coat1, pants: P.pants, skin: P.skin, hair: P.hairD, hat: 'none' as const, hatC: '#333', ...look};
    const k = (L.kid ? 0.68 : 1) * (L.old ? 0.97 : 1);
    const ph = t * 1.9 * Math.PI * 2 + seed * 1.7;
    const w = pose === 'walk' || pose === 'run' || pose === 'carry';
    const amp = pose === 'run' ? 0.85 : 0.5;
    const legA = w ? Math.sin(ph) * amp : 0, legB = -legA;
    const bob = w ? Math.abs(Math.sin(ph)) * 0.035 : Math.sin(t * 1.6 + seed) * 0.006;
    // arm rotations [x, z] for left/right (x<0 = forward/up)
    let aL: [number, number] = [0.05, 0.12], aR: [number, number] = [0.05, -0.12];
    let fL = 0, fR = 0; // forearm bend (negative = bend forward)
    const sw = Math.sin(ph) * 0.45;
    if (w) { aL = [sw, 0.1]; aR = [-sw, -0.1]; fL = fR = -0.35; }
    if (pose === 'carry') { aL = [-0.9, 0.15]; aR = [-0.9, -0.15]; fL = fR = -0.7; }
    if (pose === 'protest') { const pm = Math.sin(t * 5.5 + seed * 2) * 0.22; aL = [-2.7 + pm, 0.25]; aR = [-2.7 - pm, -0.25]; fL = fR = -0.2; }
    if (pose === 'knock') { const kk = Math.max(0, Math.sin(t * 7 + seed)); aR = [-1.45, -0.05]; fR = -0.5 - kk * 0.9; aL = [-0.1, 0.15]; }
    if (pose === 'despair') { aL = [-2.2, 0.75]; aR = [-2.2, -0.75]; fL = fR = -1.9; }
    if (pose === 'push') { aL = [-1.45, 0.12]; aR = [-1.45, -0.12]; fL = fR = -0.25; }
    if (pose === 'point') { aR = [-1.55, -0.2]; fR = 0; }
    if (pose === 'phone') { aR = [-0.75, -0.35]; fR = -2.0; aL = [-0.4, 0.3]; fL = -1.2; }
    if (pose === 'hold' || pose === 'give') { const g = pose === 'give' ? Math.sin(cl((t % 2.6) / 1.3) * Math.PI) * 0.4 : 0; aR = [-0.95 - g, -0.1]; fR = -0.6 + g * 0.6; aL = [-0.9, 0.1]; fL = -0.7; }
    if (pose === 'wave') { aR = [-2.6, -0.4]; fR = -0.3 + Math.sin(t * 8) * 0.35; }
    if (pose === 'cross') { aL = [-0.7, 0.5]; aR = [-0.7, -0.5]; fL = fR = -1.6; }
    const leanX = lean + (pose === 'push' ? 0.28 : 0) + (pose === 'despair' ? 0.12 : 0) + (pose === 'run' ? 0.18 : 0);
    const browRot = brow === 'worry' ? 0.35 : brow === 'angry' ? -0.4 : brow === 'happy' ? 0.15 : 0;
    const Arm: React.FC<{side: -1 | 1; a: [number, number]; f: number}> = ({side, a, f}) => (
      <group position={[side * 0.25, 0.37, 0]} rotation={[a[0], 0, a[1]]}>
        <Cap p={[0, -0.14, 0]} rad={0.065} len={0.2} color={L.coat} />
        <group position={[0, -0.27, 0]} rotation={[f, 0, 0]}>
          <Cap p={[0, -0.12, 0]} rad={0.058} len={0.17} color={L.coat} />
          <Ball p={[0, -0.27, 0]} r={0.07} color={L.skin} seg={12} />
          {side === 1 && prop && <group position={[0, -0.3, 0.04]}>{prop}</group>}
        </group>
      </group>
    );
    const Leg: React.FC<{side: -1 | 1; a: number}> = ({side, a}) => (
      <group position={[side * 0.1, 0.56, 0]} rotation={[a, 0, 0]}>
        <Cap p={[0, -0.24, 0]} rad={0.078} len={0.34} color={L.pants} />
        <Box p={[0, -0.5, 0.05]} size={[0.13, 0.08, 0.24]} color={P.shoe} round={0.035} />
      </group>
    );
    return (
      <group position={p} rotation={[0, ry, 0]} scale={[s * k, s * k, s * k]}>
        <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={1}><circleGeometry args={[0.34, 20]} /><meshBasicMaterial color="#000" transparent opacity={0.18} depthWrite={false} /></mesh>
        <Leg side={-1} a={legA} /><Leg side={1} a={legB} />
        <group position={[0, 0.56 + bob, 0]} rotation={[leanX, 0, 0]}>
          {/* torso: coat (+skirt for women) */}
          <Cap p={[0, 0.2, 0]} rad={0.21} len={0.26} color={L.coat} />
          {L.female && <Cyl p={[0, -0.05, 0]} rt={0.2} rb={0.27} h={0.3} color={L.coat} />}
          {L.apron && <Box p={[0, 0.08, 0.17]} size={[0.3, 0.42, 0.05]} color={L.apron} round={0.02} />}
          {L.tie && <Box p={[0, 0.3, 0.205]} size={[0.06, 0.24, 0.02]} color={L.tie} round={0.01} />}
          <Box p={[0, 0.0, 0.0]} size={[0.44, 0.05, 0.4]} color={P.pants2} round={0.02} ns />
          <Arm side={-1} a={aL} f={fL} /><Arm side={1} a={aR} f={fR} />
          {/* head */}
          <group position={[0, 0.72, 0]} rotation={[pose === 'despair' ? 0.25 : pose === 'phone' ? 0.3 : 0, Math.sin(t * 0.7 + seed) * 0.08, 0]}>
            <Cyl p={[0, -0.12, 0]} rt={0.07} h={0.1} color={L.skin} />
            <Ball r={0.21} color={L.skin} s={[1, 1.06, 1]} />
            <Ball p={[0, -0.02, 0.2]} r={0.04} color={L.skin} seg={10} />
            {/* eyes */}
            <Ball p={[-0.075, 0.04, 0.18]} r={0.032} color={P.white} seg={10} /><Ball p={[0.075, 0.04, 0.18]} r={0.032} color={P.white} seg={10} />
            <Ball p={[-0.075, 0.04, 0.205]} r={0.017} color={P.ink} seg={8} /><Ball p={[0.075, 0.04, 0.205]} r={0.017} color={P.ink} seg={8} />
            <Box p={[-0.075, 0.1, 0.19]} r={[0, 0, browRot]} size={[0.07, 0.016, 0.02]} color={L.old ? P.hairG : P.hairD} round={0.006} ns />
            <Box p={[0.075, 0.1, 0.19]} r={[0, 0, -browRot]} size={[0.07, 0.016, 0.02]} color={L.old ? P.hairG : P.hairD} round={0.006} ns />
            {L.mustache && <Box p={[0, -0.07, 0.19]} size={[0.1, 0.025, 0.03]} color={L.old ? P.hairG : P.hairD} round={0.012} ns />}
            {mouth === 'o' || mouth === 'shout' ? <Ball p={[0, -0.12, 0.185]} r={mouth === 'shout' ? 0.035 : 0.022} color="#5a2a22" s={[1, 1.2, 0.5]} seg={10} />
              : <Box p={[0, -0.12, 0.19]} r={[0, 0, 0]} size={[mouth === 'smile' ? 0.09 : 0.065, 0.014, 0.02]} color="#6a3a2e" round={0.006} ns />}
            {/* hair / hats */}
            {L.hat !== 'scarf' && <Ball p={[0, 0.05, -0.03]} r={0.215} color={L.hair} s={[1.02, L.female ? 0.95 : 0.78, 1.02]} />}
            {L.female && L.hat === 'none' && <Ball p={[0, -0.05, -0.12]} r={0.15} color={L.hair} />}
            {L.hat === 'scarf' && <><Ball p={[0, 0.03, -0.02]} r={0.235} color={L.hatC} s={[1.05, 1.02, 1.05]} /><Cyl p={[0, -0.17, -0.02]} rt={0.2} rb={0.24} h={0.12} color={L.hatC} /></>}
            {L.hat === 'cap' && <><Ball p={[0, 0.1, 0]} r={0.22} color={L.hatC} s={[1.05, 0.55, 1.05]} /><Box p={[0, 0.1, 0.2]} r={[0.15, 0, 0]} size={[0.26, 0.03, 0.14]} color={L.hatC} round={0.012} /></>}
            {L.hat === 'fedora' && <><Cyl p={[0, 0.15, 0]} rt={0.33} h={0.025} color={L.hatC} /><Cyl p={[0, 0.25, 0]} rt={0.17} rb={0.2} h={0.18} color={L.hatC} /></>}
            {L.hat === 'straw' && <><Cyl p={[0, 0.14, 0]} rt={0.38} h={0.02} color={L.hatC} /><Cyl p={[0, 0.22, 0]} rt={0.16} rb={0.19} h={0.14} color={L.hatC} /></>}
            {L.hat === 'beret' && <Cyl p={[0.03, 0.17, 0]} r={[0, 0, -0.2]} rt={0.2} rb={0.23} h={0.07} color={L.hatC} />}
            {L.hat === 'police' && <><Cyl p={[0, 0.17, 0]} rt={0.24} rb={0.21} h={0.12} color="#2c3b52" /><Box p={[0, 0.12, 0.2]} size={[0.26, 0.03, 0.12]} color="#1b1b1b" round={0.01} /></>}
          </group>
        </group>
      </group>
    );
  };

// ---------- buildings ----------
const Window: React.FC<{p: V3; w?: number; h?: number; lit?: number; shutter?: string}> = ({p, w = 0.5, h = 0.7, lit = 0, shutter}) => (
  <group position={p}>
    <Box size={[w + 0.1, h + 0.1, 0.06]} color={P.white} round={0.02} />
    <Box p={[0, 0, 0.025]} size={[w, h, 0.04]} color={lit ? P.glassL : P.glassN} e={lit ? P.glassL : undefined} ei={lit} round={0.01} ns />
    <Box p={[0, 0, 0.05]} size={[0.035, h, 0.02]} color={P.white} round={0.005} ns />
    {shutter && <><Box p={[-w / 2 - 0.16, 0, 0.03]} size={[0.24, h + 0.06, 0.04]} color={shutter} round={0.015} /><Box p={[w / 2 + 0.16, 0, 0.03]} size={[0.24, h + 0.06, 0.04]} color={shutter} round={0.015} /></>}
  </group>
);
/** Balkan town house: plastered walls, hipped terracotta roof, shuttered windows, wooden door. Front face = +z. */
export const House: React.FC<{p: V3; ry?: number; w?: number; d?: number; floors?: number; wall?: string; roof?: string; shutter?: string; lit?: number; door?: boolean; balcony?: boolean; doorOpen?: number; children?: React.ReactNode}> =
  ({p, ry = 0, w = 3, d = 3, floors = 2, wall = P.wall1, roof = P.roof, shutter = '#5d6b4f', lit = 0, door = true, balcony, doorOpen = 0, children}) => {
    const H = floors * 1.45 + 0.3; const nw = Math.max(1, Math.floor(w / 1.1));
    return <group position={p} rotation={[0, ry, 0]}>
      <Box p={[0, H / 2, 0]} size={[w, H, d]} color={wall} round={0.05} />
      <Box p={[0, 0.18, 0]} size={[w + 0.06, 0.36, d + 0.06]} color={P.stone} round={0.04} />
      <mesh position={[0, H + 0.62, 0]} rotation={[0, Math.PI / 4, 0]} scale={[w / d, 1, 1]} material={clay(roof)} castShadow receiveShadow><cylinderGeometry args={[0, d * 0.82, 1.25, 4]} /></mesh>
      <Box p={[0, H + 0.03, 0]} size={[w + 0.36, 0.1, d + 0.36]} color={roof} round={0.03} />
      {Array.from({length: floors}, (_, f) => Array.from({length: nw}, (_, i) => {
        const x = -w / 2 + (i + 0.5) * (w / nw);
        if (f === 0 && door && i === Math.floor(nw / 2)) return null;
        return <Window key={`${f}-${i}`} p={[x, 0.95 + f * 1.45, d / 2 + 0.01]} lit={lit * ((i + f) % 2 ? 1 : 0.6)} shutter={shutter} />;
      }))}
      {door && <group position={[-w / 2 + (Math.floor(nw / 2) + 0.5) * (w / nw), 0, d / 2 + 0.01]}>
        <Box p={[0, 0.72, 0]} size={[0.82, 1.32, 0.06]} color={P.white} round={0.02} />
        <group position={[-0.34, 0, 0.04]} rotation={[0, -doorOpen * 1.3, 0]}><Box p={[0.34, 0.68, 0]} size={[0.68, 1.22, 0.07]} color={P.wood} round={0.02} /><Ball p={[0.6, 0.68, 0.05]} r={0.03} color={P.gold} seg={8} /></group>
        <Box p={[0, 0.03, 0.2]} size={[1.0, 0.06, 0.4]} color={P.stone} round={0.02} />
      </group>}
      {balcony && floors > 1 && <group position={[0, 1.55, d / 2 + 0.3]}><Box size={[1.4, 0.08, 0.6]} color={P.stone} round={0.02} />{[-0.6, -0.3, 0, 0.3, 0.6].map((x) => <Box key={x} p={[x, 0.3, 0.26]} size={[0.04, 0.55, 0.04]} color={P.metal} round={0.01} />)}<Box p={[0, 0.58, 0.26]} size={[1.36, 0.04, 0.05]} color={P.metal} round={0.01} /></group>}
      {children}
    </group>;
  };

export const Tree: React.FC<{p: V3; s?: number; kind?: 0 | 1; color?: string}> = ({p, s = 1, kind = 0, color = P.grassD}) => (
  <G p={p} s={s}>
    <Cyl p={[0, 0.5, 0]} rt={0.07} rb={0.11} h={1.0} color={P.wood} seg={8} />
    {kind === 0 ? <><Ball p={[0, 1.35, 0]} r={0.55} color={color} seg={12} /><Ball p={[0.3, 1.1, 0.1]} r={0.38} color={color} seg={10} /></>
      : <mesh position={[0, 1.6, 0]} material={clay(color)} castShadow><coneGeometry args={[0.45, 1.9, 8]} /></mesh>}
  </G>
);
export const Hill: React.FC<{p: V3; s: V3; color?: string}> = ({p, s, color = P.hill}) => <mesh position={p} scale={s} material={clay(color)} receiveShadow castShadow><sphereGeometry args={[1, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>;
export const Mountain: React.FC<{p: V3; s: V3; color?: string}> = ({p, s, color = P.mount}) => <mesh position={p} scale={s} material={clay(color)} receiveShadow><coneGeometry args={[1, 1, 7]} /></mesh>;

/** Hoxha-era concrete bunker: dome + slit. `k` = 0..1 pop-up. */
export const Bunker: React.FC<{p: V3; ry?: number; s?: number; k?: number}> = ({p, ry = 0, s = 1, k = 1}) => {
  if (k <= 0.001) return null;
  return <group position={[p[0], p[1] - (1 - Math.min(1, k)) * 0.6 * s, p[2]]} rotation={[0, ry, 0]} scale={[s, s * Math.max(0.05, k), s]}>
    <Cyl p={[0, 0.12, 0]} rt={0.62} rb={0.68} h={0.24} color={P.concreteD} seg={20} />
    <mesh position={[0, 0.24, 0]} material={clay(P.concrete)} castShadow receiveShadow><sphereGeometry args={[0.6, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
    <Box p={[0, 0.36, 0.54]} r={[-0.35, 0, 0]} size={[0.42, 0.08, 0.1]} color="#2a2a28" round={0.02} ns />
    <Cyl p={[0, 0.83, 0]} rt={0.12} rb={0.16} h={0.08} color={P.concreteD} seg={12} />
  </group>;
};
export const Sheep: React.FC<{p: V3; ry?: number; t?: number; seed?: number; walk?: boolean}> = ({p, ry = 0, t = 0, seed = 0, walk}) => {
  const b = walk ? Math.abs(Math.sin(t * 9 + seed)) * 0.04 : 0;
  return <group position={p} rotation={[0, ry, 0]}>
    {[[-0.16, 0.12], [0.16, 0.12], [-0.16, -0.18], [0.16, -0.18]].map(([x, z], i) => <Cyl key={i} p={[x * 0.8, 0.15, z]} rt={0.035} h={0.3} color="#3a3330" seg={6} />)}
    <group position={[0, b, 0]}>
      {[[0, 0.42, 0, 0.26], [0.14, 0.45, 0.12, 0.18], [-0.14, 0.45, 0.12, 0.18], [0.12, 0.44, -0.16, 0.19], [-0.12, 0.44, -0.16, 0.19], [0, 0.55, 0, 0.18]].map(([x, y, z, r], i) => <Ball key={i} p={[x, y, z]} r={r} color="#efe9dc" seg={10} />)}
      <Ball p={[0, 0.5, 0.33]} r={0.12} color="#3a3330" s={[0.9, 1, 1.2]} seg={10} />
      <Ball p={[-0.11, 0.55, 0.3]} r={0.05} color="#3a3330" s={[1.4, 0.6, 0.8]} seg={8} /><Ball p={[0.11, 0.55, 0.3]} r={0.05} color="#3a3330" s={[1.4, 0.6, 0.8]} seg={8} />
    </group>
  </group>;
};
export const Crate: React.FC<{p: V3; ry?: number; s?: number; open?: number}> = ({p, ry = 0, s = 1, open = 0}) => (
  <group position={p} rotation={[0, ry, 0]} scale={[s, s, s]}>
    <Box p={[0, 0.3, 0]} size={[1.2, 0.6, 0.6]} color={P.crate} round={0.03} />
    {[-0.4, 0, 0.4].map((x) => <Box key={x} p={[x, 0.3, 0.305]} size={[0.06, 0.58, 0.02]} color="#5d4c30" round={0.01} ns />)}
    <group position={[0, 0.6, -0.3]} rotation={[-open * 1.9, 0, 0]}><Box p={[0, 0.02, 0.3]} size={[1.22, 0.05, 0.62]} color="#6d5a3a" round={0.02} /></group>
  </group>
);
/** stylised toy rifle (wood + dark metal), lying along x */
export const Rifle: React.FC<{p?: V3; r?: V3; s?: number}> = ({p = [0, 0, 0], r = [0, 0, 0], s = 1}) => (
  <group position={p} rotation={r} scale={[s, s, s]}>
    <Box p={[-0.22, 0, 0]} size={[0.36, 0.09, 0.06]} color="#6b4a2c" round={0.02} />
    <Box p={[0.12, 0.02, 0]} size={[0.36, 0.06, 0.05]} color="#2e2f33" round={0.015} />
    <Cyl p={[0.42, 0.035, 0]} r={[0, 0, Math.PI / 2]} rt={0.018} h={0.34} color="#2e2f33" seg={8} />
    <Box p={[0.06, -0.08, 0]} size={[0.05, 0.12, 0.04]} r={[0, 0, 0.3]} color="#2e2f33" round={0.01} />
  </group>
);
export const Coin: React.FC<{p: V3; s?: number}> = ({p, s = 1}) => <mesh position={p} scale={[s, s, s]} material={clay(P.gold, '#7a5a10', 0.15, 0.45)} castShadow receiveShadow><cylinderGeometry args={[0.3, 0.3, 0.08, 24]} /></mesh>;
