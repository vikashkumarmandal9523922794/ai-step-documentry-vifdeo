// SET - Albania Part 3: a shiny company office (deposit), an empty warehouse (no business), a town square (the money chain). Flat toon solids; the engine's ink pass outlines everything.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon, type Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null as any;
type P = {d: any; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V3 = [number, number, number];
const MAT = new Map<string, THREE.Material>();
const M = (c: string) => { if (!MAT.has(c)) MAT.set(c, lookToon({color: c})); return MAT.get(c)!; };
const TX = new Map<string, THREE.CanvasTexture>();
const FONT = '"Archivo Black", Impact, sans-serif';
function card(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) {
  if (TX.has(key)) return TX.get(key)!;
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d')!; draw(g);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; TX.set(key, t); return t;
}
/** speech/label bubble */
const bub = (txt: string, bg = '#fff7df', fg = '#241726', fs = 64) => card('b-' + txt + bg + fs, 1024, 260, (g) => {
  g.fillStyle = bg; g.beginPath(); g.roundRect(10, 10, 1004, 190, 34); g.fill(); g.lineWidth = 12; g.strokeStyle = '#241726'; g.stroke();
  g.beginPath(); g.moveTo(470, 198); g.lineTo(512, 250); g.lineTo(554, 198); g.fillStyle = bg; g.fill(); g.stroke();
  g.fillStyle = fg; g.font = `900 ${fs}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 512, 108);
});
const sign = (txt: string, bg: string, fg: string, w = 1024, h = 256, fs = 130) => card('s-' + txt + bg, w, h, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = fg; g.lineWidth = 12; g.strokeRect(12, 12, w - 24, h - 24);
  g.fillStyle = fg; g.font = `900 ${fs}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h / 2 + 6);
});
const Bx: React.FC<{p: V3; s: V3; c: string; r?: V3}> = ({p, s, c, r}) => <mesh position={p} rotation={r} material={M(c)} castShadow receiveShadow><boxGeometry args={s} /></mesh>;
const Cy: React.FC<{p: V3; r: number; h: number; c: string; rot?: V3}> = ({p, r, h, c, rot}) => <mesh position={p} rotation={rot} material={M(c)} castShadow><cylinderGeometry args={[r, r, h, 20]} /></mesh>;
const Sg: React.FC<{p: V3; w: number; h: number; tex: THREE.Texture; r?: V3}> = ({p, w, h, tex, r}) => <mesh position={p} rotation={r}><planeGeometry args={[w, h]} /><meshBasicMaterial map={tex} toneMapped={false} /></mesh>;
const Bill: React.FC<{p: V3; cam: THREE.Vector3; tex: THREE.Texture; w: number; h: number; k: number}> = ({p, cam, tex, w, h, k}) => {
  const q = useMemo(() => new THREE.Object3D(), []); q.position.set(...p); q.lookAt(cam);
  return k <= 0.001 ? null : <mesh position={p} quaternion={q.quaternion} scale={[k, k, k]} renderOrder={10}><planeGeometry args={[w, h]} /><meshBasicMaterial map={tex} transparent toneMapped={false} depthTest={false} /></mesh>;
};
const pop = (t: number) => { t = Math.min(1, Math.max(0, t)); return t < 1 ? 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2) : 1; };
const Tree: React.FC<{p: V3; c?: string; s?: number}> = ({p, c = '#5f8a4a', s = 1}) => <group position={p} scale={s}><Cy p={[0, 1.0, 0]} r={0.16} h={2.0} c="#6b4a2f" /><mesh position={[0, 2.5, 0]} material={M(c)} castShadow><sphereGeometry args={[1.05, 16, 12]} /></mesh></group>;


/* ---------- shiny company office: the $1,000 deposit ---------- */
const Office: React.FC<{t: number; cam: THREE.Vector3}> = ({t, cam}) => {
  const fly = Math.min(1, Math.max(0, (t - 1.5) / 0.6));
  return <group>
  <Bx p={[0, -0.05, 0]} s={[14, 0.1, 10]} c="#c9b99a" />
  {Array.from({length: 7}, (_, i) => <Bx key={i} p={[-6 + i * 2, 0.003, 0]} s={[0.03, 0.01, 10]} c="#b3a283" />)}
  <Bx p={[0, 2.0, -2.2]} s={[14, 4, 0.2]} c="#1f5d63" />
  <Bx p={[0, 0.5, -2.08]} s={[14, 1.0, 0.04]} c="#16454a" />
  <Sg p={[0, 2.75, -2.08]} w={3.6} h={0.8} tex={sign('40% EVERY MONTH', '#e8b53a', '#1b2a2c', 2048, 455, 230)} />
  {[-2.6, 2.6].map((x) => <group key={x}><Bx p={[x, 2.4, -2.07]} s={[1.0, 0.75, 0.04]} c="#c9a24a" /><Bx p={[x, 2.4, -2.05]} s={[0.84, 0.6, 0.02]} c="#f4efe4" /></group>)}
  {[-4.2, 4.2].map((x) => <Cy key={x} p={[x, 2.0, -1.9]} r={0.22} h={4} c="#e9dfc8" />)}
  {/* counter */}
  <Bx p={[0, 0.42, -0.1]} s={[0.5, 0.84, 1.0]} c="#7a4e2e" /><Bx p={[0, 0.87, -0.1]} s={[0.6, 0.06, 1.1]} c="#e8d9b5" />
  <Bx p={[0.12, 0.94, -0.4]} s={[0.26, 0.07, 0.16]} c="#7fae6a" />
  {/* the $1,000 note flying from "you" to the counter */}
  <Bx p={[-0.55 + fly * 0.5, 1.05 + Math.sin(fly * Math.PI) * 0.25, 0.2 - fly * 0.2]} s={[0.26, 0.03, 0.12]} c="#7fae6a" r={[0, fly * 1.5, 0]} />
  <mesh position={[-3.6, 0.45, -1.4]} material={M('#b0433a')}><cylinderGeometry args={[0.28, 0.22, 0.9, 16]} /></mesh>
  <mesh position={[-3.6, 1.2, -1.4]} material={M('#3f8a4a')}><sphereGeometry args={[0.55, 14, 10]} /></mesh>
</group>; };

/* ---------- empty warehouse: no factory, no business ---------- */
const Empty: React.FC<{t: number}> = ({t}) => <group>
  <Bx p={[0, -0.05, 0]} s={[30, 0.1, 24]} c="#8e8b84" />
  <Bx p={[0, 3.5, -5]} s={[24, 7, 0.3]} c="#a9a59b" />
  {[-6, -2, 2, 6].map((x) => <Bx key={x} p={[x, 5.3, -4.83]} s={[2.4, 1.2, 0.04]} c="#d8e4e6" />)}
  {[-8, -4, 0, 4, 8].map((x) => <Bx key={'b' + x} p={[x, 3.5, -4.7]} s={[0.35, 7, 0.35]} c="#7b776e" />)}
  <Bx p={[-7, 3.5, 0]} s={[0.3, 7, 20]} c="#9d998f" />
  <Bx p={[2.2, 0.08, -1.6]} s={[1.2, 0.16, 1.0]} c="#a98a5c" /><Bx p={[-2.4, 0.08, -2.4]} s={[1.2, 0.16, 1.0]} c="#a98a5c" />
  <Bx p={[3.4, 0.25, -3.2]} s={[0.6, 0.5, 0.6]} c="#9c7c50" r={[0, 0.4, 0]} />
  {/* light shafts with floating dust */}
  {Array.from({length: 26}, (_, i) => { const x = ((i * 37) % 60) / 10 - 3, y = 0.4 + ((i * 53 + t * 18) % 40) / 10, z = -2 + ((i * 29) % 30) / 10;
    return <mesh key={i} position={[x, y, z]}><sphereGeometry args={[0.018, 6, 4]} /><meshBasicMaterial color="#fff6d8" transparent opacity={0.6} /></mesh>; })}
  <mesh position={[-6.85, 6.3, -4.8]} rotation={[0, Math.PI / 2, 0]}><circleGeometry args={[0.6, 6, 0, Math.PI / 2]} /><meshBasicMaterial color="#d9d6cf" transparent opacity={0.55} side={THREE.DoubleSide} /></mesh>
</group>;

/* ---------- town square: the money chain ---------- */
const BILLS = [2.4, 5.2, 7.2, 8.6, 10.0, 12.4];
const Square: React.FC<{t: number; cam: THREE.Vector3}> = ({t, cam}) => {
  const X = (i: number) => (i < 0 ? 1.9 : 0.75 - i * 0.85);
  return <group>
  <Bx p={[0, -0.05, 0]} s={[44, 0.1, 30]} c="#c7b59a" />
  {Array.from({length: 22}, (_, i) => <Bx key={i} p={[-11 + i, 0.003, 0]} s={[0.03, 0.01, 30]} c="#b19f84" />)}
  {/* pastel facades */}
  {[['#c98fb0', -9], ['#e6c870', -5.2], ['#8fb6c9', -1.4], ['#d79a6a', 2.4], ['#a7c48a', 6.2]].map(([c, x]) => <group key={x as number}>
    <Bx p={[x as number, 2.6, -4.6]} s={[3.8, 5.2, 1.2]} c={c as string} />
    {[-1, 0, 1].map((k) => [1.7, 3.5].map((y) => <Bx key={k + '_' + y} p={[(x as number) + k * 1.1, y, -3.98]} s={[0.6, 0.8, 0.04]} c="#4f6a82" />))}
    <Bx p={[x as number, 5.3, -4.6]} s={[4.0, 0.2, 1.4]} c="#7a5a44" /></group>)}
  {/* company kiosk at the head of the line */}
  <Bx p={[3.1, 1.2, -0.4]} s={[1.6, 2.4, 1.4]} c="#2f6f7a" /><Bx p={[3.1, 2.5, -0.4]} s={[1.8, 0.16, 1.6]} c="#e8b53a" />
  <Bx p={[2.29, 1.3, -0.4]} s={[0.02, 0.6, 0.9]} c="#a9d3ea" />
  <Sg p={[3.1, 2.0, 0.31]} w={1.4} h={0.36} tex={sign('COMPANY', '#e8b53a', '#1b2a2c', 1024, 260, 150)} />
  {/* bills: each one moves from the person behind to the person in front */}
  {BILLS.map((b, i) => { const k = (t - b) / 0.9; if (k < 0 || k > 1.35) return null; const kk = Math.min(1, k);
    const a = X(i + 1), c = X(i); const x = a + (c - a) * kk, y = 1.35 + Math.sin(kk * Math.PI) * 0.5;
    return <group key={i}><Bx p={[x, y, 0.4]} s={[0.3, 0.03, 0.14]} c="#7fae6a" r={[0, 0, kk * 6]} /><Bx p={[x - 0.1, y + 0.05, 0.42]} s={[0.3, 0.03, 0.14]} c="#6f9e5a" r={[0, 0, kk * 6 + 0.5]} /></group>; })}
  <Bill p={[X(0), 1.95, 0.2]} cam={cam} tex={bub('YOU', '#fff7df', '#241726', 120)} w={0.75} h={0.19} k={pop((t - 0.3) / 0.35)} />
  <Bill p={[X(1), 2.3, 0.3]} cam={cam} tex={bub('NEXT', '#fff7df', '#241726', 120)} w={0.75} h={0.19} k={pop((t - 1.3) / 0.35)} />
  <Bill p={[-4.65, 1.95, 0.7]} cam={cam} tex={bub('NEW', '#e6f4dc', '#1b7a3a', 120)} w={0.8} h={0.2} k={pop((t - 9.6) / 0.35)} />
</group>; };

export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const t = shotAt(f).lf / 30, n = st.extra[0];
  if (n === 'deposit') return <Office t={t} cam={cam} />;
  if (n === 'empty') return <Empty t={t} />;
  return <Square t={t} cam={cam} />;
};
export const SetAfter: React.FC<P> = () => null;
