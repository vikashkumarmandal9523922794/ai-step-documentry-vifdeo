// SET - Albania Part 5 (India): the Azamgarh kit (engine/kits/india) dressed as a West Bengal-style chit-fund story - agent at the chai stall, the shut chit-fund office, the agent alone at night, the agent among farmers.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon, type Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';
import {Azamgarh, IndiaProps} from '../../engine/kits/india/azamgarh';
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



const note = card('rupee', 512, 256, (g) => { g.fillStyle = '#9fc98a'; g.fillRect(0, 0, 512, 256); g.strokeStyle = '#2f5a3a'; g.lineWidth = 14; g.strokeRect(10, 10, 492, 236);
  g.fillStyle = '#2f5a3a'; g.font = `900 120px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('₹100', 256, 134); });
const book = card('passbook', 384, 512, (g) => { g.fillStyle = '#c8432a'; g.fillRect(0, 0, 384, 512); g.strokeStyle = '#241726'; g.lineWidth = 14; g.strokeRect(8, 8, 368, 496);
  g.fillStyle = '#fbf3e0'; g.font = `900 64px ${FONT}`; g.textAlign = 'center'; g.fillText('PASS', 192, 220); g.fillText('BOOK', 192, 300); });

/* agent at the chai stall: a banner on the kirana, notes flying from villagers to the agent */
const Collect: React.FC<{t: number; cam: THREE.Vector3}> = ({t, cam}) => <group>
  <Sg p={[-6.5, 2.85, 0.14]} w={4.2} h={0.75} tex={sign('DEPOSIT ₹100 DAILY · HIGH RETURNS', '#f2b234', '#7a2f1c', 2048, 360, 150)} />
  <Sg p={[-11.0, 3.0, 0.14]} w={1.6} h={0.9} tex={sign('AGENT', '#2f6f73', '#fbf3e0', 1024, 560, 260)} />
  {[0, 1, 2].map((i) => { const k = ((t - 0.6 - i * 1.1) / 0.9); if (k < 0 || k > 1) return null; const x0 = -7.0 - i * 0.7 + 1.6, x1 = -8.95;
    return <Bill key={i} p={[x0 + (x1 - x0) * k, 1.15 + Math.sin(k * Math.PI) * 0.4, 4.4]} cam={cam} tex={note} w={0.44} h={0.22} k={1} />; })}
  <Bill p={[-8.55, 0.95, 4.45]} cam={cam} tex={book} w={0.2} h={0.27} k={pop((t - 0.2) / 0.4)} />
</group>;

/* the chit-fund office (the pink building at x 21..25): shutter down, CLOSED, a company sign */
const Shut: React.FC = () => <group>
  <Sg p={[23, 2.4, 0.14]} w={3.0} h={0.62} tex={sign('CHIT FUND OFFICE', '#7a2f1c', '#fbf3e0', 2048, 420, 170)} />
  {Array.from({length: 9}, (_, i) => <Bx key={i} p={[23, 0.1 + i * 0.2, 0.16]} s={[1.5, 0.17, 0.05]} c={i % 2 ? '#8a9098' : '#9aa0a8'} />)}
  <Bx p={[23, 1.9, 0.18]} s={[1.6, 0.14, 0.12]} c="#5a6068" />
  <Sg p={[23, 1.15, 0.2]} w={1.1} h={0.42} tex={sign('CLOSED', '#fbf3e0', '#c8202a', 1024, 380, 250)} r={[0, 0, -0.06]} />
</group>;

export const SetBefore: React.FC<P> = ({f, st, cam, tod}) => {
  const t = shotAt(f).lf / 30, n = st.extra[0];
  return <><Azamgarh tod={tod} /><IndiaProps fx={{cal: '2013', offCal: '2013'}} f={f} />
    {n === 'agent' && <Collect t={t} cam={cam} />}
    {n === 'locked' && <Shut />}
  </>;
};
export const SetAfter: React.FC<P> = () => null;
