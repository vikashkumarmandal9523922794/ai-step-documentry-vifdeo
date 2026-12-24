// Clay documentary shots for Albania 1997. Each scene = one ClayShot; times are seconds from the shot start.
import React from 'react';
import * as THREE from 'three';
import {ClayShot, Ground, Key, Mood} from './stage';
import {P, LOOKS, Look, Person, House, Tree, Hill, Mountain, Bunker, Sheep, Crate, Rifle, Coin, Sign, Box, Ball, Cyl, G, V3, ramp, pop, lerp, cl, sm, textTex} from './parts';

const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/* ---------------- the town street ---------------- */
const ROW: {x: number; w: number; f: number; wall: string; roof?: string; sh?: string; bal?: boolean}[] = [
  {x: -15.5, w: 3.4, f: 2, wall: P.wall4, sh: '#6b5a44'}, {x: -11.6, w: 3.6, f: 3, wall: P.wall3, bal: true}, {x: -7.6, w: 3.2, f: 2, wall: P.wall1, sh: '#4f6170'},
  {x: -3.9, w: 3.4, f: 2, wall: '#d9b48c', roof: P.roofD}, /* x=0 foundation */ {x: 4.2, w: 3.6, f: 3, wall: P.wall1, bal: true, sh: '#7a4a3a'}, {x: 8.2, w: 3.2, f: 2, wall: P.wall3},
  {x: 12.0, w: 3.6, f: 2, wall: P.wall4, sh: '#4f6170'}, {x: 15.9, w: 3.4, f: 3, wall: '#cfc1a8', bal: true}, {x: 19.8, w: 3.4, f: 2, wall: P.wall1},
];
export const Town: React.FC<{t: number; lit?: number; closed?: boolean; doorOpen?: number}> = ({t, lit = 0, closed, doorOpen = 0}) => <>
  <Ground color={P.ground} />
  <Box p={[2, 0.06, 0.2]} size={[60, 0.12, 2.6]} color={P.walk} round={0.03} />
  <Box p={[2, 0.02, 4.2]} size={[60, 0.04, 5.2]} color={P.road} round={0.01} />
  {ROW.map((h, i) => <House key={i} p={[h.x, 0, -2.6]} w={h.w} d={3.2} floors={h.f} wall={h.wall} roof={h.roof} shutter={h.sh} balcony={h.bal} lit={lit} door={i % 2 === 0} />)}
  <House p={[0, 0, -2.6]} w={4.2} d={3.2} floors={2} wall="#e3d3b0" roof={P.roofD} shutter="#3f5a4a" lit={lit} doorOpen={doorOpen}>
    <Sign p={[0, 3.35, 1.63]} w={3.4} h={0.78} lines={['FOUNDATION', 'DEPOSITS  ·  50% A MONTH']} bg="#2d3b33" sizes={[110, 46]} />
    {closed && <Sign p={[-0.0, 1.1, 1.72]} r={[0, 0, -0.08]} w={0.78} h={0.34} lines={['CLOSED']} bg="#7a1f14" fg="#fff" sizes={[60]} />}
  </House>
  {/* lamp posts + trees on the sidewalk */}
  {[-9.6, -1.9, 6.2, 14.0].map((x) => <group key={x} position={[x, 0, 1.25]}><Cyl p={[0, 1.6, 0]} rt={0.05} h={3.2} color={P.metal} seg={8} /><Ball p={[0, 3.25, 0]} r={0.16} color="#fff2cc" e="#ffcf7a" ei={lit ? 1.2 : 0.2} seg={10} /></group>)}
  {[-13.6, 10.1, 18].map((x, i) => <Tree key={x} p={[x, 0, 1.0]} s={1.25} kind={i === 1 ? 1 : 0} />)}
  {/* hills + mountains behind */}
  {[[-30, -28, 16, 7, 10], [0, -34, 22, 9, 10], [28, -30, 18, 8, 10], [-12, -46, 26, 12, 12], [16, -50, 28, 13, 12]].map(([x, z, sx, sy, sz], i) => <Hill key={i} p={[x, 0, z]} s={[sx, sy, sz]} color={i > 2 ? '#8b9468' : P.hill} />)}
  {[[-40, -80, 22, 26], [0, -90, 26, 30], [42, -82, 24, 24]].map(([x, z, s, h], i) => <Mountain key={i} p={[x, h / 2 - 1, z]} s={[s, h, s]} />)}
</>;

/** queue in front of the Foundation door; person 0 is at the door */
export const QPOS = (i: number): V3 => [0.95 + i * 0.86, 0.12, 0.35 + (i % 2) * 0.12];
export const Queue: React.FC<{t: number; n?: number; mode?: 'hope' | 'shut' | 'despair'}> = ({t, n = 16, mode = 'hope'}) => <>
  {Array.from({length: n}, (_, i) => {
    const look = LOOKS[i % LOOKS.length];
    let pose: any = 'idle', brow: any = 'calm', mouth: any = 'n', ry = -Math.PI / 2 + (rnd(i) - 0.5) * 0.4;
    if (mode === 'hope') { if (i % 5 === 2) { ry = Math.PI * 0.15; mouth = 'smile'; } if (i % 7 === 3) pose = 'cross'; brow = i % 3 ? 'happy' : 'calm'; }
    if (mode === 'shut') {
      brow = 'worry';
      if (i === 0) { pose = t > 0.6 ? 'knock' : 'idle'; ry = -Math.PI * 0.82; }
      else if (i === 1) { pose = t > 1.6 ? 'despair' : 'idle'; mouth = 'o'; }
      else if (i < 5) { ry = -Math.PI * 0.62; mouth = i % 2 ? 'o' : 'n'; }
      else { ry = -Math.PI / 2 + Math.sin(t * 0.8 + i) * 0.3; }
    }
    if (mode === 'despair') { brow = 'worry'; pose = i % 3 === 0 ? 'despair' : i % 3 === 1 ? 'cross' : 'idle'; mouth = 'o'; ry = Math.PI * (0.1 + rnd(i) * 0.4); }
    const pos = QPOS(i);
    if (mode === 'shut' && i === 0) { pos[0] = 0.55; pos[2] = -0.55; }
    return <Person key={i} p={pos} ry={ry} look={look} pose={pose} t={t} seed={i} brow={brow} mouth={mouth} />;
  })}
</>;

export const QueueShot: React.FC<{keys: Key[]; mode?: 'hope' | 'shut'; mood?: Mood}> = ({keys, mode = 'hope', mood}) =>
  <ClayShot mood={mood ?? (mode === 'shut' ? 'cold' : 'day')} keys={keys}>{(t) => <><Town t={t} closed={mode === 'shut'} /><Queue t={t} mode={mode} /></>}</ClayShot>;

/* ---------------- sacrifice vignettes ---------------- */
export const SoldShot: React.FC = () => <ClayShot mood="day" keys={[{t: 0, pos: [3.2, 1.8, 8.5], at: [0.2, 1.6, -1]}, {t: 1.8, pos: [2.2, 1.6, 7.6], at: [0.0, 1.5, -1]}]}>{(t) => <>
  <Ground color={P.grass} />
  <House p={[0, 0, -2]} w={4} d={3.2} floors={2} wall={P.wall4} shutter="#5d6b4f" balcony />
  <group position={[2.4, 0, 0.6]} rotation={[0, -0.25, 0]}><Cyl p={[0, 0.7, 0]} rt={0.05} h={1.4} color={P.wood} seg={8} /><Sign p={[0, 1.45, 0.05]} r={[0, 0, -0.06]} w={1.2} h={0.55} lines={['SOLD']} bg="#8a2a1c" fg="#fff" sizes={[150]} /></group>
  <Person p={[lerp(0.8, -2.6, sm(t / 1.8)), 0, 1.3]} ry={-Math.PI / 2 - 0.3} look={LOOKS[0]} pose="carry" t={t} brow="worry" prop={<Box size={[0.5, 0.36, 0.3]} color="#6b4a2c" round={0.04} />} />
  <Tree p={[-4, 0, -1]} s={1.4} /><Tree p={[5, 0, -3]} s={1.6} kind={1} />
  <Hill p={[0, 0, -30]} s={[30, 8, 10]} />
</>}</ClayShot>;

export const SheepShot: React.FC = () => <ClayShot mood="day" keys={[{t: 0, pos: [0.5, 1.6, 8.2], at: [0, 0.7, 0]}, {t: 1.7, pos: [-0.6, 1.5, 7.6], at: [-0.8, 0.7, 0]}]}>{(t) => <>
  <Ground color={P.grass} />
  {Array.from({length: 6}, (_, i) => <Sheep key={i} p={[1.6 + (i % 3) * 0.8 - t * 1.1, 0, -0.4 + Math.floor(i / 3) * 0.75 + rnd(i) * 0.2]} ry={-Math.PI / 2} t={t} seed={i} walk />)}
  <Person p={[0.3 - t * 1.1, 0, 0.9]} ry={-Math.PI / 2 + 0.5} look={LOOKS[5]} pose="walk" t={t} brow="worry" />
  <Person p={[-2.6, 0, -0.6]} ry={0.6} look={{coat: '#3b3a40', hat: 'fedora', hatC: '#222', tie: '#7a1f14'}} pose="cross" t={t} mouth="smile" brow="happy" />
  {[[-5, -3], [4.5, -4], [7, -1.5]].map(([x, z], i) => <Tree key={i} p={[x, 0, z]} s={1.3} />)}
  {Array.from({length: 9}, (_, i) => <Box key={i} p={[-6 + i * 1.5, 0.35, -2.2]} size={[0.08, 0.7, 0.08]} color={P.wood} round={0.02} />)}
  <Box p={[0, 0.55, -2.2]} size={[13, 0.06, 0.05]} color={P.woodL} round={0.02} />
  <Hill p={[0, 0, -26]} s={[30, 7, 10]} /><Hill p={[-20, 0, -34]} s={[20, 9, 10]} color="#8b9468" />
</>}</ClayShot>;

const Necklace: React.FC<{p: V3}> = ({p}) => <G p={p}>{Array.from({length: 14}, (_, i) => { const a = (i / 14) * Math.PI; return <Ball key={i} p={[Math.cos(a) * 0.22, 0, Math.sin(a) * 0.16]} r={0.03} color={P.gold} seg={8} />; })}<Ball p={[0, 0, 0.2]} r={0.06} color="#b2391f" seg={10} /></G>;
export const JewelShot: React.FC = () => <ClayShot mood="studio" keys={[{t: 0, pos: [0.9, 1.55, 3.6], at: [0, 1.25, -0.6]}, {t: 2.0, pos: [0.5, 1.5, 3.0], at: [-0.1, 1.2, -0.5]}]}>{(t) => <>
  <Ground color="#3a2c22" />
  <Box p={[0, 1.8, -2.6]} size={[7, 3.6, 0.2]} color="#5a4636" round={0.03} />
  <Box p={[0, 0.45, 0]} size={[3.4, 0.9, 1.4]} color="#6b4a2c" round={0.04} />
  <group position={[-0.35, 0.92, 0.1]}><Box p={[0, 0.1, 0]} size={[0.8, 0.2, 0.55]} color="#4a1d1d" round={0.04} /><Box p={[0, 0.08, 0]} size={[0.7, 0.16, 0.45]} color="#7a2a2a" round={0.03} /><Necklace p={[0, 0.2, -0.05]} />
    <group position={[0, 0.2, -0.26]} rotation={[-1.1, 0, 0]}><Box p={[0, 0.0, 0.27]} size={[0.8, 0.06, 0.55]} color="#4a1d1d" round={0.03} /></group></group>
  {[[0.45, 0.97, 0.15], [0.62, 0.97, -0.05]].map((q, i) => <mesh key={i} position={q as V3} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.07, 0.02, 8, 18]} /><meshStandardMaterial color={P.gold} roughness={0.4} /></mesh>)}
  <Person p={[0.1, 0, -1.05]} ry={0} look={LOOKS[1]} pose="give" t={t + 0.6} brow="worry" s={1.05} />
  <Cyl p={[1.3, 1.9, -0.4]} rt={0.02} h={1.6} color="#222" seg={6} /><Ball p={[1.3, 1.1, -0.4]} r={0.12} color="#fff0c8" e="#ffcf7a" ei={1.6} />
</>}</ClayShot>;

export const PromiseShot: React.FC<{give?: number}> = ({give = 1.2}) => <ClayShot mood="studio" keys={[{t: 0, pos: [2.8, 1.9, 4.6], at: [-0.2, 1.25, -0.3]}, {t: 3.0, pos: [2.0, 1.7, 3.8], at: [-0.2, 1.3, -0.3]}]}>{(t) => <>
  <Ground color="#3a2c22" />
  <Box p={[0, 1.6, -1.6]} size={[6, 3.2, 0.2]} color="#556b5d" round={0.03} />
  <Sign p={[0, 2.5, -1.48]} w={2.4} h={0.8} lines={['50%', 'EVERY MONTH']} bg="#2d3b33" sizes={[170, 70]} />
  <Box p={[0, 0.42, 0]} size={[3.6, 0.84, 0.8]} color="#6b4a2c" round={0.04} />
  <Box p={[0, 0.86, 0]} size={[3.7, 0.06, 0.9]} color="#8a6542" round={0.02} />
  <Person p={[0.2, 0, -0.75]} ry={0} look={{coat: '#2f3340', tie: '#7a1f14', hair: P.hairD, mustache: true}} pose={t > give ? 'give' : 'idle'} t={t} brow="happy" mouth="smile" />
  <Person p={[-0.2, 0, 1.0]} ry={Math.PI} look={LOOKS[4]} pose={t > give + 0.4 ? 'hold' : 'idle'} t={t} brow="calm" />
  {t > give + 0.6 && <Box p={[-0.15, 1.12, 0.55]} r={[-0.3, 0, 0.1]} size={[0.32, 0.42, 0.01]} color="#f1e6cf" round={0.005} />}
  {[[-1.2, 0.92, 0.1], [-1.3, 1.0, 0.15], [-1.1, 1.08, 0.05]].map((q, i) => <Coin key={i} p={q as V3} s={0.6} />)}
  <Cyl p={[-2.2, 2.4, 0.2]} rt={0.02} h={1.4} color="#222" seg={6} /><Ball p={[-2.2, 1.7, 0.2]} r={0.13} color="#fff0c8" e="#ffcf7a" ei={1.8} />
</>}</ClayShot>;

/* ---------------- 2 of every 3 ---------------- */
export const TwoThreeShot: React.FC<{k1: number; k2: number}> = ({k1, k2}) => <ClayShot mood="studio" keys={[{t: 0, pos: [0, 2.0, 6.4], at: [0, 1.0, 0]}, {t: 4.5, pos: [0, 1.8, 5.4], at: [0, 1.0, 0]}]}>{(t) => <>
  <Ground color="#2a211b" />
  {[-1.3, 0, 1.3].map((x, i) => {
    const on = i === 0 ? ramp(t, k1, 0.4) : i === 2 ? ramp(t, k2, 0.4) : 0;
    return <group key={i}><Cyl p={[x, 0.08, 0]} rt={0.55} h={0.16} color={on ? '#b2391f' : '#4a3d33'} e={on ? '#b2391f' : undefined} ei={on * 0.5} />
      <Person p={[x, 0.16, 0]} look={LOOKS[[3, 7, 1][i]]} pose={on > 0.5 ? 'hold' : 'idle'} t={t} seed={i} brow={on > 0.5 ? 'happy' : 'calm'} mouth={on > 0.5 ? 'smile' : 'n'} prop={on > 0.5 ? <Box size={[0.3, 0.38, 0.01]} color="#f1e6cf" round={0.005} /> : undefined} /></group>;
  })}
</>}</ClayShot>;

/* ---------------- army depot ---------------- */
const Depot: React.FC<{open: number}> = ({open}) => <group position={[0, 0, -3]}>
  <Box p={[0, 2.2, 0]} size={[12, 4.4, 5]} color={P.concrete} round={0.04} />
  <Box p={[0, 4.5, 0]} size={[12.4, 0.3, 5.4]} color={P.concreteD} round={0.03} />
  <Box p={[0, 1.7, 2.45]} size={[4.4, 3.4, 0.2]} color="#1d1c1a" round={0.02} />
  <group position={[-2.1, 0, 2.6]} rotation={[0, -open * 1.6, 0]}><Box p={[1.05, 1.65, 0]} size={[2.1, 3.3, 0.12]} color="#4e5a48" round={0.02} />{[0.4, 1.05, 1.7].map((x) => <Box key={x} p={[x, 1.65, 0.07]} size={[0.06, 3.2, 0.04]} color="#3c4638" round={0.01} ns />)}</group>
  <group position={[2.1, 0, 2.6]} rotation={[0, open * 1.6, 0]}><Box p={[-1.05, 1.65, 0]} size={[2.1, 3.3, 0.12]} color="#4e5a48" round={0.02} />{[-0.4, -1.05, -1.7].map((x) => <Box key={x} p={[x, 1.65, 0.07]} size={[0.06, 3.2, 0.04]} color="#3c4638" round={0.01} ns />)}</group>
  <Sign p={[0, 3.85, 2.56]} w={3.6} h={0.55} lines={['ARMY DEPOT']} bg="#3a3f36" fg="#e6e0d0" sizes={[90]} />
  {open > 0.2 && [[-1.2, 0, 1.2], [0.2, 0, 1.0], [1.3, 0, 1.4], [-0.4, 0.6, 1.1]].map((q, i) => <Crate key={i} p={q as V3} ry={rnd(i) * 0.4} open={1} />)}
  {Array.from({length: 7}, (_, i) => <Box key={i} p={[-6 + i * 2, 0.6, 7.5]} size={[0.08, 1.2, 0.08]} color={P.metal} round={0.01} />)}
</group>;
export const DepotShot: React.FC<{tBreak: number; dur: number}> = ({tBreak, dur}) => <ClayShot mood="grey" shake={0} keys={[{t: 0, pos: [6.5, 2.6, 10.5], at: [0, 1.4, 0]}, {t: tBreak, pos: [4.2, 2.1, 8.0], at: [0, 1.5, 0]}, {t: dur, pos: [2.4, 1.9, 6.6], at: [0, 1.4, -1]}]}>{(t) => {
  const open = ramp(t, tBreak, 0.35); const after = t > tBreak;
  return <>
    <Ground color="#8f8a7e" />
    <Depot open={open} />
    {Array.from({length: 14}, (_, i) => {
      const col = i % 5, row = Math.floor(i / 5); const x0 = -2.4 + col * 1.2 + (row % 2) * 0.5, z0 = 0.4 + row * 1.0;
      const run = after ? ramp(t, tBreak + 0.15 + rnd(i) * 0.5, 1.6) : 0;
      const look = [LOOKS[7], LOOKS[5], LOOKS[0], LOOKS[8], LOOKS[4], LOOKS[2], LOOKS[9]][i % 7];
      const pose = after ? (run > 0 && run < 1 ? 'run' : 'protest') : row === 0 ? 'push' : (i % 2 ? 'protest' : 'point');
      return <Person key={i} p={[x0 * (1 - run * 0.4), 0, z0 - run * 3.6]} ry={Math.PI} look={look} pose={pose as any} t={t} seed={i} brow="angry" mouth={i % 3 ? 'shout' : 'o'} />;
    })}
    <Hill p={[0, 0, -30]} s={[34, 8, 10]} color="#7d8466" />
  </>;
}}</ClayShot>;

/* crates + rifles (trailer: 6 lakh weapons) */
export const CratesShot: React.FC = () => <ClayShot mood="grey" keys={[{t: 0, pos: [0, 2.6, 7.5], at: [0, 1.0, 0]}, {t: 5, pos: [0.8, 1.8, 5.2], at: [0, 0.9, 0]}]}>{(t) => <>
  <Ground color="#6f6b62" />
  {Array.from({length: 12}, (_, i) => <Crate key={i} p={[-4 + (i % 4) * 2.6, Math.floor(i / 8) * 0.6, -1.5 - Math.floor(i / 4) % 2 * 1.4]} ry={rnd(i) * 0.2} open={i % 3 === 0 ? 1 : 0} />)}
  {Array.from({length: 9}, (_, i) => <Rifle key={i} p={[-2.5 + i * 0.6, 0.62 + (i % 2) * 0.05, 0.4]} r={[0, 0.3 + rnd(i) * 0.4, Math.PI / 2 - 0.2]} s={1.1} />)}
  {[0, 1, 2].map((i) => { const k = ramp(t, 0.6 + i * 0.7, 3.0); return <Person key={i} p={[-1.8 + i * 1.6, 0, -0.2 + k * 3.8]} ry={0} look={[LOOKS[5], LOOKS[0], LOOKS[8]][i]} pose="carry" t={t} seed={i} brow="angry" prop={<Rifle r={[0, Math.PI / 2, 0]} s={1.0} />} />; })}
  <Box p={[0, 2.5, -4]} size={[16, 5, 0.3]} color={P.concreteD} round={0.03} />
</>}</ClayShot>;

/* ---------------- empty police post ---------------- */
export const PostShot: React.FC = () => <ClayShot mood="grey" keys={[{t: 0, pos: [4.5, 2.6, 8.6], at: [-0.3, 0.9, -0.4]}, {t: 3.2, pos: [3.2, 1.9, 6.6], at: [-0.1, 0.6, 0.2]}]}>{(t) => <>
  <Ground color="#9a948a" />
  <group position={[-0.8, 0, -1.2]}><Box p={[0, 1.3, 0]} size={[1.8, 2.6, 1.6]} color="#c6c0b2" round={0.04} /><Box p={[0, 1.6, 0.81]} size={[1.2, 0.8, 0.04]} color={P.glassN} round={0.01} /><Box p={[0, 2.7, 0]} size={[2.1, 0.2, 1.9]} color="#2c3b52" round={0.03} />
    <Sign p={[0, 2.25, 0.83]} w={1.3} h={0.3} lines={['POLICE']} bg="#2c3b52" fg="#fff" sizes={[70]} /></group>
  <group position={[0.8, 0.07, 0.9]} rotation={[0.2, 0.6, 0.15]}><Cyl rt={0.24} rb={0.21} h={0.12} color="#2c3b52" /><Box p={[0, -0.05, 0.2]} size={[0.26, 0.03, 0.12]} color="#1b1b1b" round={0.01} /></group>
  <Rifle p={[-0.2, 0.05, 1.3]} r={[Math.PI / 2, 0, 0.5]} s={1.3} />
  <Box p={[1.6, 0.06, 0.2]} r={[0, 0.4, 0]} size={[0.9, 0.08, 0.6]} color="#3d4a3a" round={0.04} />
  <Cyl p={[-2.6, 0.5, 0.6]} rt={0.25} h={1.0} color="#8a5a2a" /><Box p={[2.6, 0.5, -1.6]} size={[1, 1, 1]} color={P.crate} />
  <Hill p={[0, 0, -26]} s={[30, 7, 10]} color="#7d8466" />
</>}</ClayShot>;

/* ---------------- government building + flag ---------------- */
const TRI = (() => { const sh = new THREE.Shape(); sh.moveTo(-5.2, 0); sh.lineTo(5.2, 0); sh.lineTo(0, 1.5); sh.lineTo(-5.2, 0); return sh; })();
const flagTex = () => textTex(['✦'], {w: 512, h: 340, bg: '#c8102e', fg: '#111', sizes: [220]});
export const GovShot: React.FC<{tFlag: number; dur: number}> = ({tFlag, dur}) => <ClayShot mood="grey" keys={[{t: 0, pos: [0, 2.0, 15], at: [0, 3.2, 0]}, {t: dur, pos: [0, 2.6, 11.5], at: [0, 3.6, 0]}]}>{(t) => {
  const fl = ramp(t, tFlag, 2.4); const tex = flagTex();
  return <>
    <Ground color="#a39d90" />
    <group position={[0, 0, -2]}>
      <Box p={[0, 2.6, -0.5]} size={[12, 5.2, 4]} color="#d9d0bf" round={0.04} />
      {[0, 1, 2].map((i) => <Box key={i} p={[0, 0.15 + i * 0.3, 2.2 + (2 - i) * 0.4]} size={[9 - i * 0.5, 0.3, 1.2]} color="#bdb5a5" round={0.03} />)}
      {Array.from({length: 8}, (_, i) => <Cyl key={i} p={[-4.2 + i * 1.2, 2.9, 1.7]} rt={0.24} rb={0.28} h={4.2} color="#ece5d6" />)}
      <mesh position={[0, 5.3, 0.3]} castShadow><extrudeGeometry args={[TRI, {depth: 1.6, bevelEnabled: false}]} /><meshStandardMaterial color="#e2dacb" roughness={0.85} /></mesh>
      <Box p={[0, 5.15, 1.0]} size={[10.4, 0.3, 1.8]} color="#cfc6b4" round={0.03} />
    </group>
    <group position={[5.4, 0, 3.2]}><Cyl p={[0, 4, 0]} rt={0.05} h={8} color="#cfcfcf" seg={8} />
      <group position={[0.75, lerp(7.4, 1.4, fl), 0]} rotation={[0, Math.sin(t * 3) * 0.08, 0]}><mesh><planeGeometry args={[1.5, 1.0, 8, 4]} /><meshStandardMaterial map={tex ?? undefined} side={2} roughness={0.9} /></mesh></group></group>
    <Hill p={[0, 0, -32]} s={[40, 9, 10]} color="#7d8466" />
  </>;
}}</ClayShot>;

/* ---------------- push into the closed door ---------------- */
export const DoorShot: React.FC<{dur: number}> = ({dur}) => <ClayShot mood="cold" keys={[{t: 0, pos: [0.6, 1.7, 6.5], at: [-0.0, 1.5, -1]}, {t: dur, pos: [-0.02, 0.95, 0.35], at: [-0.0, 0.85, -1.2]}]} grade="saturate(.5) contrast(1.15) brightness(.85)">{(t) => <>
  <Town t={t} closed />
</>}</ClayShot>;

/* ---------------- India: village house at dusk ---------------- */
export const IndiaShot: React.FC<{keys?: Key[]; phone?: boolean}> = ({keys, phone = true}) => <ClayShot mood="dusk" keys={keys ?? [{t: 0, pos: [3.4, 1.9, 7.2], at: [0, 1.2, 0]}, {t: 4, pos: [2.2, 1.6, 5.6], at: [0, 1.2, 0]}]}>{(t) => <>
  <Ground color="#b99a72" />
  <group position={[0, 0, -2.4]}>
    <Box p={[0, 1.35, 0]} size={[5, 2.7, 3]} color="#9fb7c4" round={0.04} />
    <Box p={[0, 2.75, 0]} size={[5.3, 0.14, 3.3]} color="#d8cfc0" round={0.02} />
    <Box p={[0, 3.0, 1.55]} size={[5.3, 0.4, 0.12]} color="#d8cfc0" round={0.02} />
    <Box p={[-1.2, 0.95, 1.52]} size={[0.9, 1.6, 0.06]} color="#5d3a28" round={0.02} />
    <Box p={[1.2, 1.5, 1.52]} size={[0.8, 0.7, 0.05]} color="#ffcf7a" e="#ffb24a" ei={0.9} round={0.02} />
    <Cyl p={[2.0, 3.4, -0.6]} rt={0.35} h={0.7} color="#3a3d48" />
  </group>
  <group position={[-2.0, 0, 0.6]}><Box p={[0, 0.42, 0]} size={[1.9, 0.08, 0.95]} color="#c9a764" round={0.02} />{[[-0.85, -0.4], [0.85, -0.4], [-0.85, 0.4], [0.85, 0.4]].map(([x, z], i) => <Box key={i} p={[x, 0.2, z]} size={[0.08, 0.42, 0.08]} color={P.wood} round={0.02} />)}</group>
  <Person p={[0.4, 0, 0.9]} ry={0.35} look={{coat: '#efe9dc', pants: '#e6e0d2', skin: P.skin3, hair: P.hairD, mustache: true}} pose={phone ? 'phone' : 'idle'} t={t} brow="worry" prop={phone ? <Box size={[0.08, 0.15, 0.02]} color="#9fd6ff" e="#9fd6ff" ei={2.2} round={0.01} /> : undefined} />
  <Tree p={[3.6, 0, -1.2]} s={1.6} color="#556b38" /><Tree p={[-4.4, 0, -3]} s={1.3} color="#556b38" />
  <Hill p={[0, 0, -28]} s={[34, 6, 10]} color="#6d6048" />
</>}</ClayShot>;

/* ---------------- trailer: coins growing 50% a month ---------------- */
export const CoinsShot: React.FC = () => <ClayShot mood="studio" keys={[{t: 0, pos: [-1.2, 1.5, 5.6], at: [0.2, 0.75, 0]}, {t: 3.9, pos: [0.2, 1.35, 4.9], at: [0.6, 0.85, 0]}]}>{(t) => <>
  <Ground color="#2a211b" />
  {['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'].map((m, i) => {
    const n = Math.round(2 * Math.pow(1.5, i)); const k = ramp(t, 0.25 + i * 0.35, 0.5); const x = -3 + i * 1.25;
    return <group key={m}><Box p={[x, 0.1, 0]} size={[1.0, 0.2, 1.0]} color="#3d3028" round={0.03} />
      {Array.from({length: Math.round(n * k)}, (_, j) => <Coin key={j} p={[x + (j % 2) * 0.03, 0.25 + j * 0.085, 0]} />)}
      <Sign p={[x, 0.1, 0.52]} w={0.8} h={0.2} lines={[m]} bg="#3d3028" fg="#e8d4a8" sizes={[120]} /></group>;
  })}
</>}</ClayShot>;

/* ---------------- trailer: boat sinking at night ---------------- */
export const BoatShot: React.FC<{tSink: number; dur: number}> = ({tSink, dur}) => <ClayShot mood="night" keys={[{t: 0, pos: [1.5, 2.0, 7.2], at: [0, 0.7, 0]}, {t: dur, pos: [0.6, 1.5, 5.8], at: [0, 0.2, 0]}]}>{(t) => {
  const k = ramp(t, tSink, dur - tSink - 0.8); const rock = Math.sin(t * 1.4) * 0.06;
  return <>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow><planeGeometry args={[200, 200, 1, 1]} /><meshStandardMaterial color={P.sea} roughness={0.35} metalness={0.1} /></mesh>
    {Array.from({length: 18}, (_, i) => <Box key={i} p={[-12 + rnd(i) * 24, 0.02, -8 + rnd(i + 9) * 12]} size={[0.8 + rnd(i) * 1.4, 0.02, 0.05]} color="#3e6680" round={0.01} ns />)}
    <group position={[0, -k * 1.9, 0]} rotation={[k * 0.25 + rock * 0.4, 0, rock + k * 0.5]}>
      <Box p={[0, 0.25, 0]} size={[4.2, 0.7, 1.6]} color="#5a3d2a" round={0.25} />
      <Box p={[0, 0.58, 0]} size={[3.9, 0.08, 1.35]} color="#7a5a3a" round={0.03} />
      {Array.from({length: 11}, (_, i) => <Person key={i} p={[-1.6 + (i % 6) * 0.64, 0.6, -0.35 + Math.floor(i / 6) * 0.6]} ry={0.2 + rnd(i) * 0.6} look={LOOKS[i % LOOKS.length]} s={0.62} pose={k > 0.15 ? (i % 2 ? 'wave' : 'despair') : 'idle'} t={t} seed={i} brow="worry" mouth={k > 0.15 ? 'o' : 'n'} />)}
    </group>
    {k > 0.6 && [0, 1, 2].map((i) => <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}><ringGeometry args={[1 + i * 0.9 + (t - tSink) * 0.4, 1.06 + i * 0.9 + (t - tSink) * 0.4, 48]} /><meshBasicMaterial color="#7fa6c0" transparent opacity={0.35 * (1 - i * 0.25)} /></mesh>)}
    <Ball p={[-9, 9, -40]} r={2.2} color="#f3ead2" e="#f3ead2" ei={1.2} />
  </>;
}}</ClayShot>;

/* ---------------- trailer: Albania vs India (15x) ---------------- */
const Pawn: React.FC<{p: V3; c: string}> = ({p, c}) => <group position={p}><Cyl p={[0, 0.18, 0]} rt={0.08} rb={0.13} h={0.36} color={c} seg={8} /><Ball p={[0, 0.46, 0]} r={0.1} color={P.skin} seg={8} /></group>;
export const CompareShot: React.FC<{tIndia: number}> = ({tIndia}) => <ClayShot mood="studio" keys={[{t: 0, pos: [-6.5, 4.5, 9], at: [-5.5, 0.3, 0]}, {t: tIndia, pos: [-5.5, 6, 11], at: [-4, 0.3, 0]}, {t: tIndia + 2.6, pos: [1.5, 11, 16], at: [1.5, 0, -1]}]}>{(t) => <>
  <Ground color="#2a211b" />
  <group position={[-6.5, 0, 0]}><Box p={[0, 0.04, 0]} size={[1.9, 0.08, 1.9]} color="#6b5a48" round={0.03} />{Array.from({length: 16}, (_, i) => <Pawn key={i} p={[-0.66 + (i % 4) * 0.44, 0.08, -0.66 + Math.floor(i / 4) * 0.44]} c="#9a8a74" />)}</group>
  {Array.from({length: 15}, (_, b) => { const k = pop(t, tIndia + b * 0.09, 0.3); if (k <= 0) return null; const x = -3 + (b % 5) * 2.2, z = -2.2 + Math.floor(b / 5) * 2.2;
    return <group key={b} position={[x, 0, z]} scale={[k, k, k]}><Box p={[0, 0.04, 0]} size={[1.9, 0.08, 1.9]} color="#7a2a1c" round={0.03} />{Array.from({length: 16}, (_, i) => <Pawn key={i} p={[-0.66 + (i % 4) * 0.44, 0.08, -0.66 + Math.floor(i / 4) * 0.44]} c="#d0773e" />)}</group>; })}
</>}</ClayShot>;

/* ---------------- bunkers everywhere ---------------- */
export const BunkerShot: React.FC<{tPop: number; dur: number}> = ({tPop, dur}) => <ClayShot mood="grey" grade="saturate(.7) contrast(1.08) sepia(.1)" keys={[{t: 0, pos: [0, 3.0, 12], at: [0, 1.2, 0]}, {t: tPop + 1.2, pos: [0, 5.5, 14], at: [0, 0.6, -4]}, {t: dur, pos: [0, 14, 20], at: [0, 0, -10]}]}>{(t) => <>
  <Ground color="#8d9466" />
  {[[-22, -30, 16, 6, 12], [0, -40, 22, 8, 12], [24, -34, 18, 7, 12], [-10, -14, 8, 2.2, 6], [12, -18, 9, 2.6, 7]].map(([x, z, sx, sy, sz], i) => <Hill key={i} p={[x, 0, z]} s={[sx, sy, sz]} color={i % 2 ? '#7f8c55' : '#8b9468'} />)}
  <Bunker p={[0, 0, 3]} s={1.6} ry={-0.2} k={ramp(t, 0.15, 0.5)} />
  {Array.from({length: 160}, (_, i) => {
    const a = rnd(i) * Math.PI * 2, d = 3 + Math.sqrt(rnd(i + 50)) * 34; const x = Math.cos(a) * d * 1.3, z = -Math.abs(Math.sin(a)) * d + 2;
    const k = pop(t, tPop + d * 0.07 + rnd(i + 3) * 0.3, 0.35);
    const yy = z < -10 && Math.abs(x + 10) < 8 ? 1.2 : z < -14 && Math.abs(x - 12) < 9 ? 1.3 : 0;
    return <Bunker key={i} p={[x, yy * cl(1 - Math.abs(x) / 30), z]} s={0.8 + rnd(i + 7) * 0.4} ry={rnd(i + 2) * 6} k={k} />;
  })}
  {Array.from({length: 18}, (_, i) => <Tree key={i} p={[-24 + rnd(i + 80) * 48, 0, -4 - rnd(i + 90) * 26]} s={1 + rnd(i) * 0.6} kind={i % 3 ? 0 : 1} color="#5f6e3c" />)}
</>}</ClayShot>;
