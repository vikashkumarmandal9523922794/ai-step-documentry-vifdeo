// SET - B14: a dark-wood counting room with six coin stacks (JAN..JUN, +50% each month), and an apartment-block courtyard for the three neighbours.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon, type Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
import {K1, K2} from './stage';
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
const label = (txt: string, bg: string, fg: string) => card('l-' + txt + bg, 512, 200, (g) => {
  g.fillStyle = bg; g.beginPath(); g.roundRect(8, 8, 496, 150, 26); g.fill(); g.lineWidth = 10; g.strokeStyle = '#241726'; g.stroke();
  g.beginPath(); g.moveTo(230, 156); g.lineTo(256, 196); g.lineTo(282, 156); g.fillStyle = bg; g.fill(); g.stroke();
  g.fillStyle = fg; g.font = `900 78px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 256, 86);
});
const plate = (txt: string) => card('p-' + txt, 256, 128, (g) => {
  g.fillStyle = '#3b2416'; g.fillRect(0, 0, 256, 128); g.strokeStyle = '#d9b15a'; g.lineWidth = 8; g.strokeRect(6, 6, 244, 116);
  g.fillStyle = '#f3e2b6'; g.font = `900 64px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 128, 68);
});
const Bx: React.FC<{p: V3; s: V3; c: string}> = ({p, s, c}) => <mesh position={p} material={M(c)} castShadow receiveShadow><boxGeometry args={s} /></mesh>;
const Bill: React.FC<{p: V3; cam: THREE.Vector3; tex: THREE.Texture; w: number; h: number; k: number}> = ({p, cam, tex, w, h, k}) => {
  const q = useMemo(() => new THREE.Object3D(), []); q.position.set(...p); q.lookAt(cam);
  return k <= 0.001 ? null : <mesh position={p} quaternion={q.quaternion} scale={[k, k, k]} renderOrder={10}><planeGeometry args={[w, h]} /><meshBasicMaterial map={tex} transparent toneMapped={false} depthTest={false} /></mesh>;
};
const pop = (t: number) => { t = Math.min(1, Math.max(0, t)); return t < 1 ? 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2) : 1; };

const Coins: React.FC<{f: number}> = ({f}) => {
  const t = shotAt(f).lf / 30; const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'];
  return <group>
    <Bx p={[0, -0.05, 0]} s={[30, 0.1, 30]} c="#4a3324" />
    <Bx p={[0, 2.5, -3.2]} s={[16, 5, 0.2]} c="#2f4a3c" />
    <Bx p={[0, 0.6, -3.05]} s={[16, 1.2, 0.12]} c="#5a3b26" />
    {[-5, 5].map((x) => <Bx key={x} p={[x, 2.5, -3.0]} s={[0.4, 5, 0.3]} c="#5a3b26" />)}
    <mesh position={[0, 4.2, -2.9]}><circleGeometry args={[0.5, 24]} /><meshBasicMaterial color="#ffe6a8" toneMapped={false} /></mesh>
    {/* long counting table */}
    <Bx p={[0, 0.75, 0.55]} s={[4.4, 0.12, 1.3]} c="#7a4e2e" />
    {[-2.0, 2.0].map((x) => [0.05, 1.05].map((z) => <Bx key={x + '_' + z} p={[x, 0.37, z]} s={[0.15, 0.74, 0.15]} c="#5a3b26" />))}
    {MON.map((m, i) => { const n = Math.round(2 * Math.pow(1.5, i)); const k = Math.min(1, Math.max(0, (t - (0.2 + i * 0.4)) / 0.45)); const x = -1.05 + i * 0.42;
      const shown = Math.round(n * k);
      return <group key={m}>
        {Array.from({length: shown}, (_, j) => <mesh key={j} position={[x, 0.83 + j * 0.042, 0.45]} material={M(j % 2 ? '#e2b13c' : '#f0c24c')} castShadow><cylinderGeometry args={[0.15, 0.15, 0.04, 28]} /></mesh>)}
        <mesh position={[x, 0.815, 0.85]} rotation={[-1.2, 0, 0]}><planeGeometry args={[0.36, 0.18]} /><meshBasicMaterial map={plate(m)} toneMapped={false} /></mesh>
      </group>; })}
  </group>;
};

const Trio: React.FC<{f: number; cam: THREE.Vector3}> = ({f, cam}) => {
  const t = shotAt(f).lf / 30;
  return <group>
    <Bx p={[0, -0.05, 0]} s={[40, 0.1, 30]} c="#a9a390" />
    {Array.from({length: 9}, (_, i) => <Bx key={i} p={[-8 + i * 2, 0.002, 1.5]} s={[1.9, 0.01, 1.9]} c={i % 2 ? '#9d9784' : '#b3ad99'} />)}
    {/* grey apartment blocks behind, balconies + windows */}
    {[-6.5, 0, 6.5].map((x, b) => <group key={b} position={[x, 0, -6]}>
      <Bx p={[0, 4, 0]} s={[5.8, 8, 3]} c={['#c9c1ae', '#bdb7a6', '#cfc6b0'][b]} />
      {Array.from({length: 4}, (_, r) => Array.from({length: 4}, (_, c) => <Bx key={r + '_' + c} p={[-2.1 + c * 1.4, 1.4 + r * 1.8, 1.52]} s={[0.8, 0.95, 0.05]} c="#4f6a82" />))}
      {Array.from({length: 3}, (_, r) => <Bx key={'b' + r} p={[0, 2.4 + r * 1.8, 1.75]} s={[5.4, 0.08, 0.5]} c="#8d8676" />)}
    </group>)}
    {[[-4, -1.5], [4.2, -1.8]].map(([x, z], i) => <group key={i} position={[x, 0, z]}><Bx p={[0, 1.0, 0]} s={[0.25, 2.0, 0.25]} c="#6b4a2f" /><mesh position={[0, 2.5, 0]} material={M('#c98a3a')} castShadow><sphereGeometry args={[1.0, 16, 12]} /></mesh></group>)}
    <Bill p={[-1.25, 2.05, 0]} cam={cam} tex={label('✓ IN', '#e6f4dc', '#1b7a3a')} w={0.8} h={0.31} k={pop((t - K1) / 0.3)} />
    <Bill p={[1.25, 2.05, 0]} cam={cam} tex={label('✓ IN', '#e6f4dc', '#1b7a3a')} w={0.8} h={0.31} k={pop((t - K2) / 0.3)} />
    <Bill p={[0, 2.05, 0]} cam={cam} tex={label('✗', '#ececec', '#8a1c1c')} w={0.5} h={0.31} k={pop((t - 2.3) / 0.3)} />
  </group>;
};
export const SetBefore: React.FC<P> = ({f, st, cam}) => st.extra.includes('coins') ? <Coins f={f} /> : <Trio f={f} cam={cam} />;
export const SetAfter: React.FC<P> = () => null;
