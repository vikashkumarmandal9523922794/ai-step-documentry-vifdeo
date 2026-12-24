// SET - Albania Part 2: state factory hall, Ilir's home (kitchen), chained factory gate, a new company office street,
// a park, and two neighbouring yards. Flat toon solids; the engine's ink pass outlines everything.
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

/* ---------- state factory hall ---------- */
const Factory: React.FC<{t: number}> = ({t}) => <group>
  <Bx p={[0, -0.05, 0]} s={[30, 0.1, 24]} c="#8d8a82" />
  <Bx p={[0, 3.5, -4.5]} s={[22, 7, 0.3]} c="#9aa3a0" />
  {[-6, -2, 2, 6].map((x) => <Bx key={x} p={[x, 4.6, -4.32]} s={[2.6, 1.6, 0.05]} c="#cfe3ea" />)}
  {[-8, -4, 0, 4, 8].map((x) => <Bx key={'c' + x} p={[x, 3.5, -4.2]} s={[0.4, 7, 0.4]} c="#6f7774" />)}
  <Sg p={[0, 2.7, -4.3]} w={3.0} h={1.0} tex={sign('★ PLAN 1990 ★', '#a3241c', '#f6d36b', 1024, 340, 120)} />
  {/* machines: lathes */}
  {[[0.9, -0.2], [-2.2, -1.3], [2.4, -1.9]].map(([x, z], i) => <group key={i} position={[x, 0, z]}>
    <Bx p={[0, 0.5, 0]} s={[1.8, 1.0, 0.8]} c="#4f6f5e" /><Bx p={[0, 1.05, 0]} s={[1.9, 0.1, 0.9]} c="#3a5248" />
    <Cy p={[0.2, 1.25, 0]} r={0.12} h={1.2} c="#c9ccc8" rot={[0, 0, Math.PI / 2]} />
    <mesh position={[-0.55, 1.3, 0]} rotation={[0, 0, t * 6 + i]} material={M('#d9a23a')}><cylinderGeometry args={[0.22, 0.22, 0.12, 6]} /></mesh>
  </group>)}
  {/* conveyor with moving crates */}
  <Bx p={[0, 0.6, -3.2]} s={[14, 0.12, 0.9]} c="#2f3432" />
  {Array.from({length: 7}, (_, i) => { const x = ((i * 2.2 + t * 0.6) % 15.4) - 7.7; return <Bx key={i} p={[x, 0.9, -3.2]} s={[0.6, 0.5, 0.6]} c="#b5874f" />; })}
</group>;

/* ---------- Ilir's home (kitchen) ---------- */
const Home: React.FC<{dollars: boolean; t: number; cam: THREE.Vector3}> = ({dollars, t, cam}) => <group>
  <Bx p={[0, -0.05, 0]} s={[10, 0.1, 8]} c="#8a5a3a" />
  {Array.from({length: 9}, (_, i) => <Bx key={i} p={[-4 + i, 0.002, 0]} s={[0.04, 0.01, 8]} c="#74482c" />)}
  <Bx p={[0, 1.6, -2.0]} s={[10, 3.2, 0.2]} c="#e2c9a0" />
  <Bx p={[0, 0.45, -1.88]} s={[10, 0.9, 0.04]} c="#9b6a46" />
  <Bx p={[-4.0, 1.6, 0]} s={[0.2, 3.2, 8]} c="#d8bd93" />
  {/* window with curtains */}
  <Bx p={[1.9, 1.75, -1.88]} s={[1.4, 1.1, 0.04]} c={dollars ? '#22324a' : '#a9d3ea'} />
  <Bx p={[1.9, 1.75, -1.86]} s={[0.06, 1.1, 0.04]} c="#f4efe4" /><Bx p={[1.9, 1.75, -1.86]} s={[1.4, 0.06, 0.04]} c="#f4efe4" />
  <Bx p={[1.05, 1.8, -1.84]} s={[0.35, 1.4, 0.05]} c="#b0433a" /><Bx p={[2.75, 1.8, -1.84]} s={[0.35, 1.4, 0.05]} c="#b0433a" />
  {/* picture frame + cupboard */}
  <Bx p={[-1.6, 2.0, -1.88]} s={[0.8, 0.6, 0.05]} c="#6b4a2f" /><Bx p={[-1.6, 2.0, -1.85]} s={[0.66, 0.46, 0.02]} c="#d9c28a" />
  <Bx p={[-3.2, 1.0, -1.5]} s={[1.2, 2.0, 0.6]} c="#7a4e2e" /><Bx p={[-3.2, 1.45, -1.19]} s={[1.0, 0.04, 0.02]} c="#5a3b26" />
  {/* table with cloth */}
  <Bx p={[0, 0.52, 0.45]} s={[2.2, 0.08, 1.0]} c="#f4efe4" /><Bx p={[0, 0.42, 0.45]} s={[2.26, 0.16, 1.06]} c="#e7dccb" />
  {[[-1, 0.05], [1, 0.05], [-1, 0.85], [1, 0.85]].map(([x, z], i) => <Bx key={i} p={[x, 0.24, z]} s={[0.08, 0.48, 0.08]} c="#5a3b26" />)}
  <Cy p={[0.6, 0.63, 0.4]} r={0.11} h={0.16} c="#c95a3a" /><Cy p={[-0.5, 0.59, 0.55]} r={0.16} h={0.04} c="#ffffff" />
  {/* hanging lamp */}
  <Cy p={[0, 2.95, 0.1]} r={0.01} h={0.5} c="#333333" />
  <mesh position={[0, 2.6, 0.1]} material={M('#d9a23a')}><coneGeometry args={[0.35, 0.3, 20, 1, true]} /></mesh>
  <mesh position={[0, 2.5, 0.1]}><sphereGeometry args={[0.1, 12, 8]} /><meshBasicMaterial color="#fff2c0" toneMapped={false} /></mesh>
  {dollars && <group>
    {Array.from({length: 7}, (_, i) => <Bx key={i} p={[-0.35 + (i % 4) * 0.24, 0.575 + Math.floor(i / 4) * 0.03, 0.45 + (i % 2) * 0.12]} s={[0.22, 0.025, 0.1]} c="#7fae6a" r={[0, (i * 0.7) % 1 - 0.5, 0]} />)}
  </group>}
</group>;

/* ---------- chained factory gate ---------- */
const Gate: React.FC = () => <group>
  <Bx p={[0, -0.05, 0]} s={[30, 0.1, 24]} c="#7d776b" />
  <Bx p={[-4.5, 1.6, -2.6]} s={[6, 3.2, 0.4]} c="#9c5a44" /><Bx p={[4.5, 1.6, -2.6]} s={[6, 3.2, 0.4]} c="#9c5a44" />
  {[-1.6, 1.6].map((x) => <Bx key={x} p={[x, 1.9, -2.6]} s={[0.5, 3.8, 0.5]} c="#7a4636" />)}
  {Array.from({length: 11}, (_, i) => <Cy key={i} p={[-1.25 + i * 0.25, 1.45, -2.6]} r={0.03} h={2.9} c="#3a3a3a" />)}
  <Bx p={[0, 0.3, -2.6]} s={[2.7, 0.06, 0.06]} c="#3a3a3a" /><Bx p={[0, 2.7, -2.6]} s={[2.7, 0.06, 0.06]} c="#3a3a3a" />
  {Array.from({length: 6}, (_, i) => <mesh key={i} position={[-0.25 + i * 0.1, 1.4 - Math.abs(i - 2.5) * 0.04, -2.5]} rotation={[Math.PI / 2, 0, i % 2 ? Math.PI / 2 : 0]} material={M('#8a8f94')}><torusGeometry args={[0.05, 0.015, 6, 12]} /></mesh>)}
  <Bx p={[0.1, 1.28, -2.48]} s={[0.14, 0.16, 0.06]} c="#c9a24a" />
  <Sg p={[0, 2.1, -2.36]} w={1.3} h={0.45} tex={sign('CLOSED', '#f4efe4', '#a3241c', 1024, 340, 200)} r={[0, 0, -0.06]} />
  {/* factory behind the wall: sheds + chimney, no smoke */}
  <Bx p={[-3, 3.5, -7]} s={[7, 4, 4]} c="#8b8f8c" /><Bx p={[4, 3, -8]} s={[6, 3, 4]} c="#9aa09b" />
  <Cy p={[1.5, 5.5, -8]} r={0.45} h={7} c="#8a5a44" />
  <Tree p={[-7, 0, -1]} c="#9a9a6a" s={0.9} />
</group>;

/* ---------- street with a brand-new company office ---------- */
const Office: React.FC<{t: number; cam: THREE.Vector3}> = ({t, cam}) => <group>
  <Bx p={[0, -0.05, 2]} s={[30, 0.1, 24]} c="#bdb4a0" />
  <Bx p={[0, 0.01, 4.5]} s={[30, 0.02, 2.4]} c="#8a8578" />
  <Bx p={[-0.5, 2.2, -1.0]} s={[6.5, 4.4, 1.2]} c="#f2e6c8" />
  <Bx p={[-0.5, 4.5, -0.45]} s={[6.7, 0.3, 0.3]} c="#2f6f7a" />
  <Sg p={[-0.5, 3.55, -0.38]} w={5.2} h={1.1} tex={sign('INTEREST EVERY MONTH', '#2f6f7a', '#f6d36b', 2048, 420, 190)} />
  <Bx p={[-0.5, 1.15, -0.38]} s={[1.3, 2.3, 0.05]} c="#e8b53a" />
  {[-2.6, 1.6].map((x) => <Bx key={x} p={[x, 1.5, -0.38]} s={[1.4, 1.3, 0.05]} c="#a9d3ea" />)}
  {/* bunting */}
  {Array.from({length: 12}, (_, i) => <mesh key={i} position={[-3.4 + i * 0.55, 4.15 - Math.sin(i / 11 * Math.PI) * 0.25, -0.3]} rotation={[0, 0, Math.PI]} material={M(['#d1261a', '#e8b53a', '#2f6f7a'][i % 3])}><coneGeometry args={[0.13, 0.3, 3]} /></mesh>)}
  {/* neighbour buildings: older, different colours */}
  <Bx p={[-6.6, 2.6, -1.4]} s={[5.4, 5.2, 1.4]} c="#c99a7a" /><Bx p={[5.7, 2.4, -1.4]} s={[5.0, 4.8, 1.4]} c="#a9b3a0" />
  {[-8, -6.6, -5.2].map((x) => [1.6, 3.4].map((y) => <Bx key={x + '_' + y} p={[x, y, -0.68]} s={[0.8, 0.9, 0.05]} c="#4f6a82" />))}
  {[4.5, 5.7, 6.9].map((x) => [1.6, 3.4].map((y) => <Bx key={x + '_' + y} p={[x, y, -0.68]} s={[0.8, 0.9, 0.05]} c="#4f6a82" />))}
</group>;

/* ---------- park ---------- */
const Park: React.FC<{t: number; cam: THREE.Vector3}> = ({t, cam}) => <group>
  <Bx p={[0, -0.05, 0]} s={[40, 0.1, 30]} c="#7fa860" />
  <Bx p={[0, 0.005, 0.2]} s={[40, 0.01, 1.6]} c="#d8c9a4" />
  <Bx p={[1.8, 0.45, -1.2]} s={[1.8, 0.08, 0.5]} c="#8a5a3a" /><Bx p={[1.8, 0.75, -1.42]} s={[1.8, 0.45, 0.06]} c="#8a5a3a" />
  {[1.05, 2.55].map((x) => <Bx key={x} p={[x, 0.22, -1.2]} s={[0.08, 0.45, 0.45]} c="#3a3a3a" />)}
  <Cy p={[-2.6, 1.6, -1.0]} r={0.06} h={3.2} c="#2f3432" /><mesh position={[-2.6, 3.25, -1.0]}><sphereGeometry args={[0.16, 12, 8]} /><meshBasicMaterial color="#fff2c0" /></mesh>
  <Tree p={[-4.5, 0, -3]} s={1.2} /><Tree p={[4.5, 0, -3.5]} c="#4f7a3e" s={1.3} /><Tree p={[0.5, 0, -6]} c="#6a9a52" s={1.4} /><Tree p={[-1.5, 0, -8]} s={1.5} />
  <Bx p={[0, 0.5, -11]} s={[40, 1.0, 0.3]} c="#8a8f8c" />
</group>;

/* ---------- two yards, a low fence between ---------- */
const House: React.FC<{p: V3; wall: string; roof: string}> = ({p, wall, roof}) => <group position={p}>
  <Bx p={[0, 1.3, 0]} s={[3.6, 2.6, 2.6]} c={wall} />
  <mesh position={[0, 3.0, 0]} rotation={[0, Math.PI / 4, 0]} material={M(roof)} castShadow><coneGeometry args={[2.8, 1.2, 4]} /></mesh>
  <Bx p={[0, 0.9, 1.31]} s={[0.8, 1.8, 0.04]} c="#5a3b26" />
  {[-1.1, 1.1].map((x) => <Bx key={x} p={[x, 1.55, 1.31]} s={[0.7, 0.7, 0.04]} c="#a9d3ea" />)}
</group>;
const Yards: React.FC<{t: number; cam: THREE.Vector3}> = ({t, cam}) => <group>
  <Bx p={[0, -0.05, 0]} s={[40, 0.1, 30]} c="#9bb070" />
  <House p={[-2.6, 0, -2.8]} wall="#e9d7b0" roof="#b5523a" /><House p={[2.8, 0, -3.0]} wall="#d6e0c8" roof="#9a4632" />
  {Array.from({length: 12}, (_, i) => <Bx key={i} p={[0.05, 0.4, -2.6 + i * 0.4]} s={[0.08, 0.8, 0.08]} c="#a07a4e" />)}
  <Bx p={[0.05, 0.62, -0.4]} s={[0.05, 0.06, 4.6]} c="#a07a4e" /><Bx p={[0.05, 0.3, -0.4]} s={[0.05, 0.06, 4.6]} c="#a07a4e" />
  <Tree p={[-5.5, 0, -2]} c="#6a9a52" /><Tree p={[5.8, 0, -1.5]} c="#c98a3a" />
  <Bill p={[-1.4, 2.3, 0.4]} cam={cam} tex={bub('$1,000 IN', '#e6f4dc', '#1b7a3a', 90)} w={1.1} h={0.29} k={pop((t - 0.9) / 0.35) * (t < 3.1 ? 1 : 0)} />
  <Bill p={[-1.4, 2.3, 0.4]} cam={cam} tex={bub('+ INTEREST EVERY MONTH', '#e6f4dc', '#1b7a3a', 70)} w={1.6} h={0.4} k={pop((t - 3.1) / 0.35)} />
</group>;

export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const t = shotAt(f).lf / 30, n = st.extra[0];
  if (n === 'factory') return <Factory t={t} />;
  if (n === 'home' || n === 'ilircu') return <Home dollars={false} t={t} cam={cam} />;
  if (n === 'dollars') return <Home dollars t={t} cam={cam} />;
  if (n === 'closed') return <Gate />;
  if (n === 'agent') return <Office t={t} cam={cam} />;
  if (n === 'chat') return <Park t={t} cam={cam} />;
  return <Yards t={t} cam={cam} />;
};
export const SetAfter: React.FC<P> = () => null;
