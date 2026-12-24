// ALBANIA 1997 v5 - PART 1 (sample): disclaimer + trailer + bridge + title + hook + closed-country era up to the bunkers.
// Time base: audio/vo_v5_106.wav (1.06x, pauses added). V = VO second; composition second = V + D (4 s disclaimer).
import React from 'react';
import {AbsoluteFill, Sequence, interpolate, useCurrentFrame, Easing, OffthreadVideo, staticFile} from 'remotion';
import {SHOT_REAL as RS} from '../videos/21_b12/timeline';
import {Fonts, Stamp, Paper} from '../doc/kit';
import {Watermark, Bg, Framed, BalkanMap, BL, MapLabel, Counter, Chip, C, HI, NUM, clamp, inn} from './common';
import {BanCard, IconPlane, IconTV, IconFaith} from './scenes';
import * as S from '../clay/scenes';
import type {Key} from '../clay/stage';

import MAP from './b11_map.json';
const D = 4;
// old cue times (1.06x edit) -> seconds in VO_1.1x_amplified.mp3 (voice untouched)
const m = (v: number) => { const K = MAP as number[][]; let i = 0; while (i < K.length - 2 && K[i + 1][0] < v) i++; const [a, x] = K[i], [b, y] = K[i + 1]; return x + (y - x) * Math.min(1, Math.max(0, (v - a) / (b - a))); };
const dt = (a: number, v: number) => m(v) - m(a);
const NEW_END = 125.0; // new-audio second: bunker pause hold
export const B1_END = 999; // sentinel (old time) -> NEW_END
export const B12_TOTAL = Math.round((NEW_END + D) * 30) + 6;
const fr = (v: number) => Math.round(((v >= 900 ? NEW_END : m(v)) + D) * 30);
const Seg: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => <Sequence from={fr(a)} durationInFrames={fr(b) - fr(a)}>{children}</Sequence>;
const L = (a: number) => (v: number) => Math.round((m(v) - m(a)) * 30); // VO second -> local frame in a Seg starting at a

/** ricks-clips 3D cartoon reel (src/videos/21_b12 -> public/alb/reel12.mp4) from reel-second r */
const Reel: React.FC<{r: number; sepia?: boolean}> = ({r, sepia}) => <AbsoluteFill style={{background: '#000'}}><OffthreadVideo src={staticFile('alb/reel12.mp4')} startFrom={Math.round(r * 30)} muted style={{width: '100%', height: '100%', filter: sepia ? 'sepia(.35) saturate(.85)' : undefined}} /></AbsoluteFill>;
const Disc: React.FC = () => {
  const f = useCurrentFrame();
  return <Paper dark><div style={{position: 'absolute', left: 160, right: 160, top: 360, textAlign: 'center', opacity: interpolate(f, [0, 8, 108, 120], [0, 1, 1, 0], clamp)}}>
    <div style={{fontFamily: HI, fontWeight: 600, fontSize: 50, color: '#efe3c8', lineHeight: 1.6}}>घटनाएँ ऐतिहासिक स्रोतों पर आधारित · इलिर का परिवार काल्पनिक है · यह निवेश सलाह नहीं है</div>
  </div></Paper>;
};
const Big: React.FC<{at: number; text: string; y?: number; size?: number; col?: string; font?: string}> = ({at, text, y = 120, size = 120, col = '#fff3d6', font = NUM}) => {
  const f = useCurrentFrame(); const s = interpolate(f, [at, at + 10], [1.25, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  return <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: font, fontWeight: 700, fontSize: size, color: col, letterSpacing: font === NUM ? 6 : 0, opacity: inn(f, at, 6), transform: `scale(${s})`, textShadow: '0 6px 30px rgba(0,0,0,.75)'}}>{text}</div>;
};
const Lower: React.FC<{at: number; top: string; main: string; x?: number}> = ({at, top, main, x = 90}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: x, bottom: 110, background: 'rgba(12,8,6,.82)', borderLeft: `10px solid ${C.red}`, padding: '12px 28px', opacity: inn(f, at, 8), transform: `translateX(${(1 - inn(f, at, 10)) * -40}px)`}}>
    <div style={{fontFamily: NUM, fontSize: 30, letterSpacing: 7, color: '#b9a98a'}}>{top}</div><div style={{fontFamily: NUM, fontWeight: 700, fontSize: 74, letterSpacing: 6, color: '#fff3d6'}}>{main}</div></div>;
};
const Dark: React.FC<{at: number; to?: number; o?: number}> = ({at, to = 1e9, o = 0.6}) => { const f = useCurrentFrame(); return <AbsoluteFill style={{background: '#000', opacity: o * inn(f, at, 8) * (1 - inn(f, to, 8))}} />; };

const Fade: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => { const f = useCurrentFrame(); return <div style={{opacity: inn(f, at)}}>{children}</div>; };
/** calendar that runs backwards ("timeline rewind") */
const Rewind: React.FC<{from: number; to: number; d: number; hold?: string; sub?: string}> = ({from, to, d, hold, sub}) => {
  const f = useCurrentFrame(); const k = interpolate(f, [6, 6 + d], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const y = Math.round(from + (to - from) * k); const m = ['DEC', 'NOV', 'OCT', 'SEP', 'AUG', 'JUL', 'JUN', 'MAY', 'APR', 'MAR', 'FEB', 'JAN'][Math.floor(k * 400) % 12];
  const flip = (f % 3) / 3;
  return <Paper dark>
    <AbsoluteFill style={{background: 'repeating-linear-gradient(90deg, rgba(255,255,255,.025) 0 2px, transparent 2px 120px)'}} />
    <div style={{position: 'absolute', left: 660, top: 230, width: 600, height: 560, background: '#f2ead8', borderRadius: 14, boxShadow: '0 40px 90px rgba(0,0,0,.7)', overflow: 'hidden', transform: k > 0 && k < 1 ? `rotateX(${flip * 8}deg)` : undefined}}>
      <div style={{height: 120, background: C.red, color: '#fff', fontFamily: NUM, fontWeight: 700, fontSize: 70, letterSpacing: 12, textAlign: 'center', lineHeight: '120px'}}>{k >= 1 && hold ? hold : m}</div>
      <div style={{textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 250, color: C.ink, lineHeight: '400px'}}>{y}</div>
      {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{position: 'absolute', top: -14, left: 60 + i * 96, width: 26, height: 44, borderRadius: 13, background: '#3a312a'}} />)}
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 850, textAlign: 'center', fontFamily: NUM, fontSize: 46, letterSpacing: 16, color: '#b9a98a', opacity: inn(f, 8)}}>{sub ?? '◀◀  REWIND'}</div>
  </Paper>;
};
const TitleCard: React.FC = () => {
  const f = useCurrentFrame();
  return <Paper dark><Stamp at={4} text="ALBANIA 1997" x={960} y={470} size={160} rot={-4} hold={1} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', fontFamily: NUM, fontWeight: 600, fontSize: 50, letterSpacing: 16, color: C.gold, opacity: inn(f, 26, 12)}}>THE COUNTRY THAT INVESTED EVERYTHING</div>
  </Paper>;
};
/** "look at this picture": the 3D shot starts as a bordered print and opens to full screen */
const Print: React.FC<{open: number; children: React.ReactNode}> = ({open, children}) => {
  const f = useCurrentFrame(); const k = interpolate(f, [open, open + 22], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const s = 0.7 + 0.3 * k, pad = 22 * (1 - k);
  return <AbsoluteFill style={{background: '#14100d'}}>
    <AbsoluteFill style={{transform: `scale(${s}) rotate(${-2 * (1 - k)}deg)`, boxShadow: `0 0 0 ${pad}px #f4efe4, 0 40px 90px rgba(0,0,0,${0.8 * (1 - k)})`}}>{children}</AbsoluteFill>
  </AbsoluteFill>;
};

const MapAlb: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const l = L(a); const z = interpolate(f, [0, l(a + 7)], [0.85, 2.0], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const cx = interpolate(f, [0, l(a + 7)], [BL.albania[0] - 160, BL.albania[0] - 60], clamp);
  return <AbsoluteFill><BalkanMap hl={{Albania: C.red, Italy: '#c9b48a'}} cam={{cx, cy: BL.albania[1], z}}>
    <MapLabel x={BL.albania[0] + 25} y={BL.albania[1] + 30} z={z} text="ALBANIA" at={l(100.8)} size={46} col="#fff" />
    <MapLabel x={BL.italy[0] + 30} y={BL.italy[1]} z={z} text="ITALY" at={l(101.7)} size={50} />
    <MapLabel x={1040} y={495} z={z} text="ADRIATIC SEA" at={l(103.1)} size={30} col="#e6f0f5" />
  </BalkanMap><Stamp at={l(105.9)} text="POOREST IN EUROPE" x={1380} y={860} size={62} rot={-5} /><Stamp at={l(107.3)} text="MOST CLOSED" x={1420} y={980} size={58} rot={4} /></AbsoluteFill>;
};
const MapNov: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const l = L(a); const z = interpolate(f, [0, 170], [0.7, 1.15], {...clamp, easing: Easing.inOut(Easing.cubic)});
  return <AbsoluteFill><BalkanMap hl={{Albania: C.red}} cam={{cx: BL.albania[0] - 60, cy: BL.albania[1] - 40, z}}>
    <MapLabel x={BL.albania[0] + 25} y={BL.albania[1] + 30} z={z} text="?" at={l(56.5)} size={70} col="#fff" />
  </BalkanMap><Stamp at={l(53.7)} text="NOVEMBER 1996" x={520} y={190} size={84} rot={-5} /><Chip text="A COUNTRY IN EUROPE" at={l(55.4)} x={1320} y={900} size={42} /><Chip text="SCHEMES' DEBTS ≈ HALF OF ALBANIA'S GDP" at={l(57.2)} x={1080} y={970} size={36} /></AbsoluteFill>;
};
const Hoxha: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const l = L(a);
  return <Paper dark>
    <div style={{position: 'absolute', left: 300, top: 170, width: 500, height: 640, background: '#f4efe4', padding: 18, transform: 'rotate(-2deg)', boxShadow: '0 30px 70px rgba(0,0,0,.7)', opacity: inn(f, 0, 10)}}>
      <div style={{width: '100%', height: '100%', background: 'radial-gradient(ellipse at 50% 35%, #6b5d50, #2a221c)', position: 'relative', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 145, top: 110, width: 190, height: 230, borderRadius: '50% 50% 45% 45%', background: '#120e0b'}} />
        <div style={{position: 'absolute', left: 55, top: 350, width: 370, height: 400, borderRadius: '180px 180px 0 0', background: '#120e0b'}} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: -70, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 44, letterSpacing: 6, color: '#efe3c8'}}>ENVER HOXHA</div>
    </div>
    <Stamp at={0} text="1944" x={1200} y={320} size={110} rot={-8} hold={1} />
    <Stamp at={l(110.75)} text="1985" x={1480} y={470} size={110} rot={5} />
    <Stamp at={l(112.9)} text="DICTATOR" x={1300} y={720} size={88} rot={-4} />
  </Paper>;
};
const Bans: React.FC<{a: number}> = ({a}) => {
  const l = L(a);
  return <Bg tint="#120d0a"><Big at={l(114.5)} text="CUT OFF FROM THE WORLD" y={90} size={64} col="#e8dcc0" />
    <BanCard x={420} y={560} label="FOREIGN TRAVEL" at={l(117.7)} cross={l(118.6)} icon={<IconPlane />} />
    <BanCard x={960} y={560} label="FOREIGN TV" at={l(119.2)} cross={l(120.0)} icon={<IconTV />} />
    <BanCard x={1500} y={560} label="RELIGION" at={l(121.0)} cross={l(121.7)} icon={<IconFaith />} />
  </Bg>;
};

/* camera keys for the town street (queue runs along +x from the Foundation door at x=0) */
const QWIDE: Key[] = [{t: 0, pos: [13.5, 3.4, 9.5], at: [4.5, 1.6, -0.5], fov: 36}, {t: 5.1, pos: [9.5, 2.6, 7.4], at: [2.6, 1.6, -0.6], fov: 34}];
const QPUSH: Key[] = [{t: 0, pos: [8.2, 1.7, 3.6], at: [3, 1.35, 0]}, {t: 2.4, pos: [4.6, 1.6, 3.0], at: [0.6, 1.5, -0.6]}, {t: 4.5, pos: [2.4, 1.8, 3.3], at: [0, 1.9, -1.2]}];
const QSHUT: Key[] = [{t: 0, pos: [5.2, 1.9, 4.6], at: [1.2, 1.3, -0.6], fov: 34}, {t: 3.0, pos: [3.2, 1.6, 3.4], at: [0.2, 1.3, -0.8], fov: 32}, {t: 5.6, pos: [2.2, 1.5, 2.6], at: [0, 1.2, -1.0], fov: 30}];

export const B12: React.FC = () => {
  return <AbsoluteFill style={{background: '#000'}}>
    <Fonts />
    <Sequence from={0} durationInFrames={120}><Disc /></Sequence>
    {/* ---------- TRAILER ---------- */}
    <Seg a={0} b={3.92}><S.CoinsShot /><Big at={L(0)(0.8)} text="50%" y={70} size={170} /><Stamp at={L(0)(2.2)} text="EVERY MONTH" x={960} y={330} size={74} rot={-5} /></Seg>
    <Seg a={3.92} b={9.09}><Reel r={RS.weapons} sepia /><div style={{position: 'absolute', left: 0, right: 0, top: 80, textAlign: 'center'}}><Fade at={L(3.92)(4.8)}><Counter to={600000} at={L(3.92)(4.8)} d={45} size={150} col="#fff3d6" suffix="+" /></Fade></div><Stamp at={L(3.92)(6.0)} text="WEAPONS" x={960} y={330} size={80} rot={-6} /></Seg>
    <Seg a={9.09} b={16.0}><S.BoatShot tSink={dt(9.09, 10.99)} dur={dt(9.09, 16)} /><div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center'}}><Fade at={L(9.09)(11.8)}><Counter to={80} at={L(9.09)(11.8)} d={30} size={160} col="#fff3d6" suffix="+" /></Fade></div><Stamp at={L(9.09)(14.0)} text="NEVER REACHED SHORE" x={960} y={330} size={60} rot={-4} /><Chip text="KATERI I RADËS · 28 MARCH 1997 · STRAIT OF OTRANTO" at={L(9.09)(10.2)} x={90} y={960} size={34} /></Seg>
    <Seg a={16.0} b={21.59}><S.CompareShot tIndia={dt(16, 17.5)} /><Chip text="ALBANIA · 3,000,000" at={L(16)(16.2)} x={90} y={90} size={40} /><Big at={L(16)(16.4)} text="भारत · ONE SCHEME" font={HI} y={860} size={70} col="#ffb36b" /><Stamp at={L(16)(19.5)} text="15X" x={1580} y={220} size={140} rot={-10} /></Seg>
    {/* ---------- BRIDGE ---------- */}
    <Seg a={21.59} b={26.75}><Bg src="alb/tirana97_enh.jpg" o={0.5}>
      <Framed src="alb/tirana97_enh.jpg" w={1000} h={666} x={760} y={540} rot={-2} at={0} dur={160} credit="Tirana, 1997 · Wikimedia Commons (Public Domain)" />
      <Stamp at={L(21.59)(22.2)} text="1997" x={1450} y={300} size={130} rot={-8} /><Stamp at={L(21.59)(25.2)} text="ONE FRAUD" x={1460} y={800} size={84} rot={5} /></Bg></Seg>
    <Seg a={26.75} b={29.65}><Reel r={RS.india} /><Big at={L(26.75)(28.4)} text="भारत" font={HI} y={80} size={150} col="#ffb36b" /><Chip text="STILL RUNNING TODAY" at={L(26.75)(29.0)} x={760} y={900} size={42} /></Seg>
    <Seg a={29.65} b={35.34}><Rewind from={1997} to={1996} d={45} hold="NOV" sub="◀◀  BACK TO THE BEGINNING" /><Dark at={L(29.65)(31.6)} o={0.7} /><Stamp at={L(29.65)(31.75)} text="ALBANIA 1997" x={960} y={540} size={150} rot={-4} hold={1} /></Seg>
    {/* ---------- HOOK ---------- */}
    <Seg a={35.34} b={40.39}><Print open={L(35.34)(36.9)}><Reel r={RS.q_out} /></Print></Seg>
    <Seg a={40.39} b={44.85}><Reel r={RS.q_in} /><Chip text="LIFE SAVINGS" at={L(40.39)(41.9)} x={90} y={90} size={40} /></Seg>
    <Seg a={44.85} b={46.49}><Reel r={RS.sac} /><Chip text="SOLD THE HOUSE" at={4} x={90} y={90} /></Seg>
    <Seg a={46.49} b={48.09}><Reel r={RS.sac + dt(44.85, 46.49)} /><Chip text="SOLD THE SHEEP" at={4} x={90} y={90} /></Seg>
    <Seg a={48.09} b={50.09}><Reel r={RS.sac + dt(44.85, 48.09)} /><Chip text="WEDDING JEWELLERY" at={4} x={90} y={90} /></Seg>
    <Seg a={50.09} b={52.94}><Reel r={RS.promise} /><Stamp at={L(50.09)(52.4)} text="ONLY A PROMISE" x={1350} y={820} size={78} rot={-7} /></Seg>
    <Seg a={52.94} b={58.98}><MapNov a={52.94} /></Seg>
    <Seg a={58.98} b={63.51}><Reel r={RS.trio} /><Big at={L(58.98)(60.5)} text="2 OF EVERY 3" y={90} size={110} /><Chip text="≈ 2 OUT OF 3 ALBANIANS HAD MONEY IN THEM" at={L(58.98)(62.0)} x={620} y={930} size={40} /></Seg>
    <Seg a={63.51} b={69.14}><Reel r={RS.shut} sepia /><Stamp at={L(63.51)(64.1)} text="JANUARY 1997" x={480} y={170} size={84} rot={-5} /><Big at={L(63.51)(66.45)} text="THE DOOR NEVER OPENED" y={900} size={62} col="#fff3d6" /></Seg>
    <Seg a={69.14} b={76.81}><Reel r={RS.angry} sepia />
      <Chip text="ORDINARY PEOPLE" at={L(69.14)(71.1)} x={90} y={90} /><Chip text="SHOPKEEPERS" at={L(69.14)(72.2)} x={90} y={160} /><Chip text="FARMERS" at={L(69.14)(73.4)} x={90} y={230} />
      <Stamp at={L(69.14)(76.2)} text="ARMY DEPOTS BROKEN" x={1340} y={900} size={64} rot={-5} /></Seg>
    <Seg a={76.81} b={80.0}><S.PostShot /><Chip text="POLICE · GONE" at={L(76.81)(77.4)} x={90} y={90} size={44} /><Chip text="SOLDIERS · FLED" at={L(76.81)(79.1)} x={90} y={170} size={44} /></Seg>
    <Seg a={80.0} b={86.19}><S.GovShot tFlag={dt(80, 80.86)} dur={dt(80, 86.19)} /><Stamp at={L(80)(81.6)} text="GOVERNMENT FALLING" x={960} y={170} size={70} rot={-4} />
      <Dark at={L(80)(83.9)} o={0.72} /><div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center'}}><Fade at={L(80)(84.3)}><Counter to={2000} at={L(80)(84.3)} d={36} size={220} col="#fff3d6" prefix="~" /></Fade></div><Big at={L(80)(85.4)} text="DEAD" y={640} size={90} col={'#e0533a'} /></Seg>
    <Seg a={86.19} b={93.27}><S.DoorShot dur={dt(86.19, 93.27)} /><Big at={L(86.19)(86.6)} text="WHAT WAS BEHIND THIS DOOR?" y={90} size={66} /><Chip text="A WHOLE COUNTRY FOOLED" at={L(86.19)(89.5)} x={720} y={930} size={42} /></Seg>
    <Seg a={93.27} b={99.62}><Reel r={RS.india2} /><Big at={L(93.27)(95.9)} text="THE SCARIEST PART" y={90} size={70} /><Big at={L(93.27)(96.9)} text="NOT IN EUROPE" y={190} size={50} col="#b9a98a" /><Dark at={L(93.27)(98.7)} o={0.55} /><Big at={L(93.27)(98.8)} text="भारत" font={HI} y={360} size={220} col="#ff9a3c" /></Seg>
    {/* ---------- PART 1: THE CLOSED COUNTRY ---------- */}
    <Seg a={99.62} b={108.04}><MapAlb a={99.62} /><Lower at={6} top="CHAPTER 1" main="THE CLOSED COUNTRY" /></Seg>
    <Seg a={108.04} b={110.4}><Rewind from={1996} to={1944} d={50} hold="1944" sub="◀◀  BACK TO 1944" /></Seg>
    <Seg a={110.4} b={114.36}><Hoxha a={110.4} /></Seg>
    <Seg a={114.36} b={122.1}><Bans a={114.36} /></Seg>
    <Seg a={122.1} b={B1_END}><S.BunkerShot tPop={dt(122.1, 124.6)} dur={NEW_END - m(122.1)} />
      <div style={{position: 'absolute', left: 90, top: 80}}><Fade at={L(122.1)(124.8)}><Counter to={173000} at={L(122.1)(124.8)} d={60} size={120} col="#fff3d6" suffix="+" /></Fade><Fade at={L(122.1)(125.4)}><div style={{fontFamily: NUM, fontWeight: 700, fontSize: 42, letterSpacing: 8, color: '#fff3d6'}}>CONCRETE BUNKERS</div></Fade></div>
      <Stamp at={L(122.1)(129.1)} text="NO ATTACK EVER CAME" x={1300} y={880} size={66} rot={-5} hold={1} /></Seg>
    <Watermark />
  </AbsoluteFill>;
};
