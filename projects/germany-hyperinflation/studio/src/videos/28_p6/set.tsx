// SET - Albania Part 6: Ilir alone on the Albanian street at dusk (Part 4 street), an Indian young man's phone at night and a chit-fund queue with an empty spot (Azamgarh kit).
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

const Home: React.FC<{dollars: boolean; t: number; cam: THREE.Vector3; night?: boolean}> = ({dollars, t, cam, night}) => <group>
  <Bx p={[0, -0.05, 0]} s={[10, 0.1, 8]} c="#8a5a3a" />
  {Array.from({length: 9}, (_, i) => <Bx key={i} p={[-4 + i, 0.002, 0]} s={[0.04, 0.01, 8]} c="#74482c" />)}
  <Bx p={[0, 1.6, -2.0]} s={[10, 3.2, 0.2]} c="#e2c9a0" />
  <Bx p={[0, 0.45, -1.88]} s={[10, 0.9, 0.04]} c="#9b6a46" />
  <Bx p={[-4.0, 1.6, 0]} s={[0.2, 3.2, 8]} c="#d8bd93" />
  {/* window with curtains */}
  <Bx p={[1.9, 1.75, -1.88]} s={[1.4, 1.1, 0.04]} c={dollars || night ? '#1a2438' : '#a9d3ea'} />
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


/* ---------- the company office street: one building for the whole part ---------- */
const Snow: React.FC<{t: number}> = ({t}) => <group>{Array.from({length: 140}, (_, i) => {
  const x = ((i * 73) % 100) / 10 - 5.5, z = ((i * 41) % 60) / 10 - 0.8, sp = 0.35 + (i % 5) * 0.07, y = 5 - ((t * sp + (i * 0.137) % 5) % 5);
  return <mesh key={i} position={[x + Math.sin(t * 1.3 + i) * 0.08, y, z]}><sphereGeometry args={[0.022, 5, 4]} /><meshBasicMaterial color="#ffffff" /></mesh>; })}</group>;
const Street: React.FC<{t: number; cam: THREE.Vector3; mode: 'dusk' | 'snow' | 'night'}> = ({t, cam, mode}) => {
  const shut = mode !== 'dusk', snow = mode === 'snow', night = mode === 'night';
  const ground = snow ? '#e9eef2' : night ? '#6f6a63' : '#bdb4a0';
  return <group>
  <Bx p={[0, -0.05, 2]} s={[30, 0.1, 24]} c={ground} />
  <Bx p={[0, 0.01, 4.5]} s={[30, 0.02, 2.4]} c={snow ? '#d6dde3' : '#8a8578'} />
  <Bx p={[-0.5, 2.2, -1.0]} s={[6.5, 4.4, 1.2]} c="#f2e6c8" />
  <Bx p={[-0.5, 4.5, -0.45]} s={[6.7, 0.3, 0.3]} c="#2f6f7a" />
  {snow && <Bx p={[-0.5, 4.67, -0.95]} s={[6.7, 0.06, 1.4]} c="#ffffff" />}
  <Sg p={[-0.5, 3.55, -0.38]} w={5.2} h={1.1} tex={sign('INTEREST EVERY MONTH', '#2f6f7a', '#f6d36b', 2048, 420, 190)} />
  {/* door + windows, or a pulled-down metal shutter */}
  {!shut ? <>
    <Bx p={[-0.5, 1.15, -0.38]} s={[1.3, 2.3, 0.05]} c="#e8b53a" />
    {[-2.6, 1.6].map((x) => <Bx key={x} p={[x, 1.5, -0.38]} s={[1.4, 1.3, 0.05]} c="#a9d3ea" />)}
  </> : <>
    {[-2.6, -0.5, 1.6].map((x) => <group key={x}>
      <Bx p={[x, x === -0.5 ? 1.2 : 1.5, -0.37]} s={[x === -0.5 ? 1.5 : 1.5, x === -0.5 ? 2.4 : 1.4, 0.06]} c="#8d9298" />
      {Array.from({length: x === -0.5 ? 12 : 7}, (_, k) => <Bx key={k} p={[x, (x === -0.5 ? 0.1 : 0.9) + k * 0.2, -0.33]} s={[1.5, 0.03, 0.02]} c="#6d7277" />)}</group>)}
    <Sg p={[-0.5, 1.6, -0.3]} w={1.1} h={0.38} tex={sign('CLOSED', '#f4efe4', '#a3241c', 1024, 340, 200)} r={[0, 0, -0.05]} />
  </>}
  {Array.from({length: 12}, (_, i) => <mesh key={i} position={[-3.4 + i * 0.55, 4.15 - Math.sin(i / 11 * Math.PI) * 0.25, -0.3]} rotation={[0, 0, Math.PI]} material={M(shut ? ['#8a4a40', '#8a7a4a', '#3f5a60'][i % 3] : ['#d1261a', '#e8b53a', '#2f6f7a'][i % 3])}><coneGeometry args={[0.13, 0.3, 3]} /></mesh>)}
  <Bx p={[-6.6, 2.6, -1.4]} s={[5.4, 5.2, 1.4]} c="#c99a7a" /><Bx p={[5.7, 2.4, -1.4]} s={[5.0, 4.8, 1.4]} c="#a9b3a0" />
  {snow && <><Bx p={[-6.6, 5.24, -1.4]} s={[5.4, 0.08, 1.4]} c="#ffffff" /><Bx p={[5.7, 4.84, -1.4]} s={[5.0, 0.08, 1.4]} c="#ffffff" /></>}
  {[-8, -6.6, -5.2].map((x) => [1.6, 3.4].map((y) => <Bx key={x + '_' + y} p={[x, y, -0.68]} s={[0.8, 0.9, 0.05]} c={night ? '#e9c46a' : '#4f6a82'} />))}
  {[4.5, 5.7, 6.9].map((x) => [1.6, 3.4].map((y) => <Bx key={x + '_' + y} p={[x, y, -0.68]} s={[0.8, 0.9, 0.05]} c={night && (x + y) % 2 > 0.5 ? '#e9c46a' : '#2f3c4a'} />))}
  {/* street lamp */}
  <Cy p={[3.2, 1.7, 1.2]} r={0.05} h={3.4} c="#2f3432" /><mesh position={[3.2, 3.45, 1.2]}><sphereGeometry args={[0.18, 12, 8]} /><meshBasicMaterial color={night || snow ? '#ffe7a0' : '#f4efe4'} toneMapped={false} /></mesh>
  {snow && <Snow t={t} />}
  {night && <>
    {/* fire barrel */}
    <Cy p={[0.3, 0.45, -0.1]} r={0.3} h={0.9} c="#4a3a30" />
    {[0, 1, 2].map((k) => <mesh key={k} position={[0.3 + Math.sin(t * 7 + k) * 0.06, 1.05 + k * 0.12, -0.1]} scale={[1, 1 + Math.sin(t * 11 + k * 2) * 0.25, 1]}><coneGeometry args={[0.28 - k * 0.07, 0.7 - k * 0.12, 10]} /><meshBasicMaterial color={['#ff7a1a', '#ffb43a', '#fff0a0'][k]} toneMapped={false} transparent opacity={0.92} /></mesh>)}
    {/* placards */}
    {[[-1.6, 1.2, 'OUR MONEY!', -0.08], [0.5, 1.3, 'GIVE IT BACK', 0.06], [2.4, 1.4, 'THIEVES!', -0.05]].map(([x, z, txt, r], i) => { const bob = Math.sin(t * 5 + i * 2) * 0.08;
      return <group key={i}><Cy p={[(x as number) + 0.25, 1.55 + bob, (z as number) - 0.05]} r={0.025} h={1.5} c="#7a5a3a" />
        <Sg p={[(x as number) + 0.25, 2.45 + bob, (z as number) - 0.04]} w={1.0} h={0.45} tex={sign(txt as string, '#f4efe4', '#a3241c', 1024, 460, 150)} r={[0, 0, r as number]} /></group>; })}
  </>}
  </group>;
};

/* ---------- abandoned government building ---------- */
const Gov: React.FC<{t: number}> = ({t}) => <group>
  <Bx p={[0, -0.05, 2]} s={[40, 0.1, 30]} c="#77736b" />
  <Bx p={[0, 0.25, -2.2]} s={[12, 0.5, 2.4]} c="#a8a398" /><Bx p={[0, 0.55, -2.6]} s={[11, 0.1, 1.8]} c="#9c978c" />
  <Bx p={[0, 3.0, -3.4]} s={[11, 5.2, 1.0]} c="#b9b3a6" />
  <mesh position={[0, 6.2, -3.2]} rotation={[0, Math.PI / 4, 0]} scale={[1.55, 1, 0.25]} material={M('#a39d90')}><coneGeometry args={[4.2, 1.4, 4]} /></mesh>
  {[-4.5, -3, -1.5, 0, 1.5, 3, 4.5].map((x) => <Cy key={x} p={[x, 3.0, -2.2]} r={0.28} h={4.9} c="#d6d0c2" />)}
  {[-3.75, -2.25, -0.75, 0.75, 2.25, 3.75].map((x, i) => <Bx key={x} p={[x, i % 2 ? 3.6 : 2.0, -2.88]} s={[0.8, 1.1, 0.04]} c={i === 2 || i === 4 ? '#1b1d22' : '#3a4250'} />)}
  <Cy p={[5.6, 2.6, -1.3]} r={0.05} h={5.2} c="#3a3a3a" />
  <Bx p={[5.95 + Math.sin(t * 3) * 0.03, 4.9, -1.3]} s={[0.7, 0.45, 0.02]} c="#a3241c" r={[0, Math.sin(t * 2.6) * 0.3, 0.1]} />
  {Array.from({length: 18}, (_, i) => { const x = ((i * 47) % 90) / 10 - 4.5, z = ((i * 31) % 40) / 10 - 0.5, dr = Math.sin(t * 1.5 + i) * 0.15;
    return <Bx key={i} p={[x + dr, 0.02 + (i % 3 === 0 ? Math.abs(Math.sin(t * 2 + i)) * 0.3 : 0), z]} s={[0.22, 0.01, 0.3]} c="#ece6d8" r={[0, i, 0]} />; })}
  {Array.from({length: 8}, (_, i) => { const k = ((t * 0.25 + i / 8) % 1); return <mesh key={'s' + i} position={[-4 + Math.sin(i) * 0.4 + k * 0.6, 1 + k * 5, -1.6]} scale={0.4 + k * 1.2}><sphereGeometry args={[0.4, 10, 8]} /><meshBasicMaterial color="#5a5a5e" transparent opacity={0.35 * (1 - k)} /></mesh>; })}
  <Cy p={[-4, 0.3, -1.6]} r={0.35} h={0.6} c="#3b3b3b" /><mesh position={[-4, 0.75, -1.6]}><coneGeometry args={[0.3, 0.6, 8]} /><meshBasicMaterial color="#ff8a2a" toneMapped={false} /></mesh>
</group>;


const msg = card('msg', 1024, 560, (g) => { g.fillStyle = '#111'; g.beginPath(); g.roundRect(0, 0, 1024, 560, 60); g.fill(); g.fillStyle = '#1f6f5c'; g.fillRect(40, 40, 944, 100);
  g.fillStyle = '#fff'; g.font = `900 54px ${FONT}`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('NEW MESSAGE', 80, 92);
  g.fillStyle = '#fff'; g.beginPath(); g.roundRect(70, 190, 884, 300, 40); g.fill(); g.fillStyle = '#111'; g.font = `900 82px ${FONT}`; g.textAlign = 'center';
  g.fillText('MONEY DOUBLE', 512, 290); g.fillText('IN JUST 30 DAYS!', 512, 400); });
const you = card('you', 512, 300, (g) => { g.fillStyle = '#f2b234'; g.beginPath(); g.roundRect(10, 10, 492, 280, 40); g.fill(); g.lineWidth = 14; g.strokeStyle = '#241726'; g.stroke();
  g.fillStyle = '#241726'; g.font = `900 170px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('YOU?', 256, 160); });
const PhoneMsg: React.FC<{t: number; cam: THREE.Vector3}> = ({t, cam}) => <group>
  <Bill p={[-16.05, 1.45, 1.95]} cam={cam} tex={msg} w={0.62} h={0.34} k={pop((t - 0.8) / 0.5)} />
  <pointLight position={[-16.3, 1.3, 1.9]} intensity={2.2} distance={2.5} color="#9fe8d0" />
</group>;
const Queue: React.FC<{t: number; cam: THREE.Vector3}> = ({t, cam}) => <group>
  <Sg p={[23, 2.4, 0.14]} w={3.0} h={0.62} tex={sign('CHIT FUND OFFICE', '#7a2f1c', '#fbf3e0', 2048, 420, 170)} />
  <Sg p={[23, 1.6, 0.16]} w={2.0} h={0.5} tex={sign('DOUBLE YOUR MONEY', '#2f6f73', '#fbf3e0', 2048, 512, 200)} />
  <mesh position={[23, 0.02, 5.6]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.42, 40]} /><meshBasicMaterial color="#ffd46a" transparent opacity={0.55 + 0.25 * Math.sin(t * 5)} toneMapped={false} /></mesh>
  <Bill p={[23, 1.45, 5.6]} cam={cam} tex={you} w={0.62} h={0.36} k={pop((t - 0.6) / 0.5)} />
</group>;

export const SetBefore: React.FC<P> = ({f, st, cam, tod}) => {
  const t = shotAt(f).lf / 30, n = st.extra[0];
  if (n === 'nohouse') return <Street t={t} cam={cam} mode="dusk" />;
  return <><Azamgarh tod={tod} /><IndiaProps fx={{cal: '2026', offCal: '2026'}} f={f} />
    {n === 'phone' && <PhoneMsg t={t} cam={cam} />}
    {n === 'queue' && <Queue t={t} cam={cam} />}
  </>;
};
export const SetAfter: React.FC<P> = () => null;
