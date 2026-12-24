// SET - B13: a marble BANK front on a plain square (no old shop row), and a night sea with an overloaded wooden boat.
// Flat toon solids; the engine's ink pass outlines everything.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon, type Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
import {sinkK} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null as any;
type P = {d: any; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V3 = [number, number, number];

const MAT = new Map<string, THREE.Material>();
const M = (c: string) => { if (!MAT.has(c)) MAT.set(c, lookToon({color: c})); return MAT.get(c)!; };
const TX = new Map<string, THREE.CanvasTexture>();
function card(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) {
  if (TX.has(key)) return TX.get(key)!;
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d')!; draw(g);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; TX.set(key, t); return t;
}
const FONT = '"Archivo Black", Impact, sans-serif';
const signTex = () => card('bank-sign', 1024, 256, (g) => {
  g.fillStyle = '#1f3b5c'; g.fillRect(0, 0, 1024, 256); g.strokeStyle = '#e9c46a'; g.lineWidth = 14; g.strokeRect(14, 14, 996, 228);
  g.fillStyle = '#f6ecd2'; g.font = `900 150px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BANK', 512, 120);
  g.font = `700 34px ${FONT}`; g.fillStyle = '#e9c46a'; g.fillText('DEPOSITS  ·  50% EVERY MONTH', 512, 214);
});
const tagTex = (amt: string) => card('dep-' + amt, 512, 200, (g) => {
  g.fillStyle = '#fff7df'; g.beginPath(); g.roundRect(8, 8, 496, 150, 26); g.fill(); g.lineWidth = 10; g.strokeStyle = '#241726'; g.stroke();
  g.beginPath(); g.moveTo(230, 156); g.lineTo(256, 196); g.lineTo(282, 156); g.fillStyle = '#fff7df'; g.fill(); g.stroke();
  g.fillStyle = '#1b7a3a'; g.font = `900 40px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('DEPOSIT', 256, 52);
  g.fillStyle = '#241726'; g.font = `900 70px ${FONT}`; g.fillText(amt, 256, 112);
});
const Bx: React.FC<{p: V3; s: V3; c: string; r?: V3}> = ({p, s, c, r}) => <mesh position={p} rotation={r} material={M(c)} castShadow receiveShadow><boxGeometry args={s} /></mesh>;
const Cy: React.FC<{p: V3; r: number; h: number; c: string}> = ({p, r, h, c}) => <mesh position={p} material={M(c)} castShadow><cylinderGeometry args={[r, r * 1.08, h, 20]} /></mesh>;
const Bill: React.FC<{p: V3; cam: THREE.Vector3; tex: THREE.Texture; w: number; h: number; k: number}> = ({p, cam, tex, w, h, k}) => {
  const q = useMemo(() => new THREE.Object3D(), []); q.position.set(...p); q.lookAt(cam);
  return k <= 0 ? null : <mesh position={p} quaternion={q.quaternion} scale={[k, k, k]} renderOrder={10}><planeGeometry args={[w, h]} /><meshBasicMaterial map={tex} transparent toneMapped={false} depthTest={false} /></mesh>;
};
const pop = (t: number) => { t = Math.min(1, Math.max(0, t)); return t < 1 ? 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2) : 1; };

const Bank: React.FC<{f: number; cam: THREE.Vector3; st: Stage}> = ({f, cam, st}) => {
  const lf = shotAt(f).lf; const T = signTex();
  const AM = ['$1,000', '$2,000', '$500', '$3,000', '$1,500', '$800', '$2,500', '$1,200'];
  return <group>
    <Bx p={[2, -0.05, 2]} s={[40, 0.1, 30]} c="#cdbfa6" />
    {Array.from({length: 12}, (_, i) => <Bx key={i} p={[-12 + i * 2.2, 0.001, 6.5]} s={[2.1, 0.012, 1.4]} c={i % 2 ? '#bfb196' : '#c8baa0'} />)}
    {/* marble bank: plinth, steps, columns, pediment, sign, teller window */}
    <Bx p={[0, 0.15, 1.7]} s={[9, 0.3, 1.2]} c="#e7e0d2" /><Bx p={[0, 0.06, 2.4]} s={[9.4, 0.12, 0.6]} c="#ded6c6" />
    <Bx p={[0, 2.2, 0.6]} s={[9, 4.4, 1.0]} c="#efe8da" />
    {[-3.8, -2.3, 2.3, 3.8].map((x) => <Cy key={x} p={[x, 2.2, 1.95]} r={0.26} h={3.8} c="#f7f2e6" />)}
    <Bx p={[0, 4.35, 1.6]} s={[9.6, 0.5, 1.6]} c="#e2d9c6" />
    <mesh position={[0, 4.6, 1.5]} rotation={[0, 0, 0]} material={M('#e9e1cf')} castShadow><cylinderGeometry args={[0.01, 5.0, 1.3, 3, 1, false, Math.PI / 2, Math.PI * 2]} /></mesh>
    <mesh position={[0, 3.45, 2.45]}><planeGeometry args={[4.4, 1.1]} /><meshBasicMaterial map={T} toneMapped={false} /></mesh>
    {/* teller window with a counter */}
    <Bx p={[-1.2, 1.55, 1.12]} s={[1.9, 1.5, 0.06]} c="#3c5a76" />
    <Bx p={[-1.2, 0.3, 3.45]} s={[2.2, 0.6, 0.45]} c="#7a5236" /><Bx p={[-1.2, 0.62, 3.45]} s={[2.3, 0.06, 0.55]} c="#9b6c45" />
    <Bx p={[1.2, 1.4, 1.12]} s={[1.2, 2.2, 0.06]} c="#5b3b26" />
    {/* rope posts for the queue */}

    {/* plane trees on the square */}
    {[[-7, 3], [8.5, 3.5], [-9, 8]].map(([x, z], i) => <group key={i} position={[x, 0, z]}><Cy p={[0, 1.0, 0]} r={0.16} h={2.0} c="#6b4a2f" /><mesh position={[0, 2.6, 0]} material={M('#5f8a4a')} castShadow><sphereGeometry args={[1.2, 16, 12]} /></mesh></group>)}
    {/* deposits: one tag pops over each saver as they move up */}
    {st.people.filter((p) => p.who !== 'goldman').map((p, i) => <Bill key={i} p={[p.p[0], 1.95 + (i % 2) * 0.12, p.p[2]]} cam={cam} tex={tagTex(AM[i])} w={0.66} h={0.26} k={pop((lf - (8 + i * 9)) / 9)} />)}
  </group>;
};

const Sea: React.FC<{f: number}> = ({f}) => {
  const lf = shotAt(f).lf, k = sinkK(lf), t = lf / 30, rock = Math.sin(t * 1.5) * 0.05;
  return <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} material={M('#0f2236')} receiveShadow><planeGeometry args={[200, 200]} /></mesh>
    {Array.from({length: 26}, (_, i) => { const x = ((i * 37) % 30) - 15, z = -((i * 23) % 20) + 4; return <Bx key={i} p={[x + Math.sin(t + i) * 0.2, 0.04, z]} s={[1.0 + (i % 3) * 0.5, 0.02, 0.06]} c="#6f9fc4" />; })}
    <group position={[0, -k * 2.2, 0]} rotation={[k * 0.2 + rock * 0.5, 0, rock + k * 0.35]}>
      <Bx p={[0, 0.25, 0.1]} s={[4.6, 0.6, 1.8]} c="#7a4b2a" />
      <Bx p={[0, 0.52, 0.1]} s={[4.3, 0.06, 1.55]} c="#a47048" />
      <Cy p={[-1.9, 1.4, -0.5]} r={0.05} h={2.0} c="#5b3b26" />
      <Bx p={[0, 0.62, 0.92]} s={[4.4, 0.18, 0.06]} c="#c8452c" />
    </group>
    {k > 0.75 && [0, 1, 2].map((i) => <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0.2]}><ringGeometry args={[1.4 + i * 0.9 + (t - 4) * 0.5, 1.5 + i * 0.9 + (t - 4) * 0.5, 48]} /><meshBasicMaterial color="#a9cbe3" transparent opacity={0.5 - i * 0.12} /></mesh>)}
    <mesh position={[-14, 9, -40]}><sphereGeometry args={[2.0, 24, 16]} /><meshBasicMaterial color="#f6efd6" toneMapped={false} /></mesh>
  </group>;
};

export const SetBefore: React.FC<P> = ({f, st, cam}) => st.extra.includes('sea') ? <Sea f={f} /> : <Bank f={f} cam={cam} st={st} />;
export const SetAfter: React.FC<P> = () => null;
