// ALBANIA 1997 v5 - PART 1 (sample): disclaimer + trailer + bridge + title + hook + closed-country era up to the bunkers.
// Time base: audio/vo_v5_106.wav (1.06x, pauses added). V = VO second; composition second = V + D (4 s disclaimer).
import React from 'react';
import {AbsoluteFill, Sequence, interpolate, useCurrentFrame, Easing, OffthreadVideo, staticFile, Img} from 'remotion';
import WORLD from './world.json';
import {Fonts, Stamp, Paper} from '../doc/kit';
import {Watermark, Bg, Framed, BalkanMap, BL, MapLabel, Counter, Chip, C, HI, NUM, clamp, inn} from './common';
import {BanCard, IconPlane, IconTV, IconFaith, IconHouse, IconSheep, IconGold} from './scenes';
import * as S from '../clay/scenes';
import type {Key} from '../clay/stage';

import MAP from './b11_map.json';
const D = 4;
// old cue times (1.06x edit) -> seconds in VO_1.1x_amplified.mp3 (voice untouched)
const m = (v: number) => { const K = MAP as number[][]; let i = 0; while (i < K.length - 2 && K[i + 1][0] < v) i++; const [a, x] = K[i], [b, y] = K[i + 1]; return x + (y - x) * Math.min(1, Math.max(0, (v - a) / (b - a))); };
const dt = (a: number, v: number) => m(v) - m(a);
const NEW_END = 125.0; // new-audio second: bunker pause hold
export const B1_END = 999; // sentinel (old time) -> NEW_END
export const B15_TOTAL = Math.round((NEW_END + D) * 30) + 6;
const fr = (v: number) => Math.round(((v >= 900 ? NEW_END : m(v)) + D) * 30);
const Seg: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => <Sequence from={fr(a)} durationInFrames={fr(b) - fr(a)}>{children}</Sequence>;
const L = (a: number) => (v: number) => Math.round((m(v) - m(a)) * 30); // VO second -> local frame in a Seg starting at a

const Disc: React.FC = () => {
  const f = useCurrentFrame(); const o = interpolate(f, [0, 8, 110, 120], [0, 1, 1, 0], clamp);
  const L1 = ['इस वीडियो की सभी घटनाएँ ऐतिहासिक स्रोतों, रिपोर्टों और', 'समाचारों पर आधारित हैं।', 'कुछ दृश्य एनिमेशन / AI से दोबारा बनाए गए हैं — ये असली फुटेज नहीं हैं।', 'इलिर का परिवार एक काल्पनिक उदाहरण है।', 'यह वीडियो केवल जानकारी के लिए है, निवेश की सलाह नहीं।'];
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #2a1210 0%, #0b0606 75%)', opacity: o}}>
    <div style={{position: 'absolute', left: 230, right: 230, top: 150, bottom: 150, border: '6px solid #c62a1c', borderRadius: 18, boxShadow: '0 0 60px rgba(198,42,28,.35), inset 0 0 60px rgba(198,42,28,.18)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 120, letterSpacing: 22, color: '#e0331f', textShadow: '0 0 30px rgba(224,51,31,.5)', transform: `scale(${interpolate(f, [0, 12], [1.15, 1], {...clamp, easing: Easing.out(Easing.cubic)})})`}}>⚠ DISCLAIMER</div>
    <div style={{position: 'absolute', left: 260, right: 260, top: 370, textAlign: 'center'}}>
      {L1.map((t, i) => <div key={i} style={{fontFamily: HI, fontWeight: 700, fontSize: 56, lineHeight: 1.55, color: i === 2 || i === 4 ? '#ff5a45' : '#f3e6cc', opacity: inn(f, 6 + i * 5, 8)}}>{t}</div>)}
    </div>
  </AbsoluteFill>;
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

/** AI-generated recreation clip (vidIQ / Veo) - always tagged on screen */
const AIClip: React.FC<{src: string; from?: number; rate?: number}> = ({src, from = 0, rate = 1}) => <AbsoluteFill style={{background: '#000'}}>
  <OffthreadVideo src={staticFile(src)} startFrom={Math.round(from * 30)} playbackRate={rate} muted style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.06) saturate(.85)'}} />
  <div style={{position: 'absolute', right: 40, bottom: 34, fontFamily: NUM, fontSize: 24, letterSpacing: 4, color: 'rgba(255,255,255,.75)', background: 'rgba(0,0,0,.45)', padding: '4px 14px'}}>AI RECREATION</div></AbsoluteFill>;
/** Google Flow clips cut back to back: [src, from(s), dur(s)] */
const FlowCut: React.FC<{parts: [string, number, number][]}> = ({parts}) => { let t = 0;
  return <AbsoluteFill style={{background: '#000'}}>{parts.map(([src, from, d], i) => { const st = Math.round(t * 30); t += d;
    return <Sequence key={i} from={st} durationInFrames={Math.round(d * 30) + (i === parts.length - 1 ? 30 : 0)}><OffthreadVideo src={staticFile(src)} startFrom={Math.round(from * 30)} muted style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.04) saturate(.9)'}} /></Sequence>; })}
    <div style={{position: 'absolute', right: 40, bottom: 34, fontFamily: NUM, fontSize: 24, letterSpacing: 4, color: 'rgba(255,255,255,.75)', background: 'rgba(0,0,0,.45)', padding: '4px 14px'}}>AI RECREATION</div></AbsoluteFill>; };
/** ricks-clips 3D cartoon reel (src/videos/22_b13 -> public/alb/reel13.mp4) */
const Reel: React.FC<{r: number; src?: string}> = ({r, src = 'alb/reel13.mp4'}) => <AbsoluteFill style={{background: '#000'}}><OffthreadVideo src={staticFile(src)} startFrom={Math.round(r * 30)} muted style={{width: '100%', height: '100%'}} /></AbsoluteFill>;
/** orthographic globe from Natural Earth 1:50m (assets/geo) */
const Globe: React.FC<{lon: number; lat: number; R: number; cx?: number; cy?: number; hl: Record<string, string>; labels?: {n: string; lon: number; lat: number; t: string; at: number; size?: number; col?: string}[]}> = ({lon, lat, R, cx = 960, cy = 560, hl, labels = []}) => {
  const f = useCurrentFrame(); const d = Math.PI / 180, l0 = lon * d, p0 = lat * d;
  const P = (x: number, y: number): [number, number, boolean] => { const l = x * d - l0, p = y * d; const c = Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l);
    let X = Math.cos(p) * Math.sin(l), Y = Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l); if (c < 0) { const n = Math.hypot(X, Y) || 1; X /= n; Y /= n; } return [cx + X * R, cy - Y * R, c >= 0]; };
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #12202e 0%, #05080c 75%)'}}>
    <svg width={1920} height={1080}>
      <defs><radialGradient id="oc" cx="40%" cy="35%" r="70%"><stop offset="0%" stopColor="#2f5f86" /><stop offset="100%" stopColor="#0f2a40" /></radialGradient>
        <radialGradient id="sh" cx="35%" cy="30%" r="80%"><stop offset="55%" stopColor="rgba(0,0,0,0)" /><stop offset="100%" stopColor="rgba(0,0,0,.55)" /></radialGradient></defs>
      <circle cx={cx} cy={cy} r={R + 14} fill="rgba(90,160,220,.12)" />
      <circle cx={cx} cy={cy} r={R} fill="url(#oc)" />
      {(WORLD as any[]).map((c, i) => c.r.map((ring: number[][], j: number) => { const pts = ring.map(([x, y]) => P(x, y)); if (!pts.some((q) => q[2])) return null;
        return <path key={i + '_' + j} d={'M' + pts.map((q) => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join('L') + 'Z'} fill={hl[c.n] ?? '#c9bb97'} stroke="#3a2f26" strokeWidth={0.8} strokeLinejoin="round" />; }))}
      <circle cx={cx} cy={cy} r={R} fill="url(#sh)" />
    </svg>
    {labels.map((q) => { const [x, y, vis] = P(q.lon, q.lat); return vis ? <div key={q.n} style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%,-50%)', fontFamily: q.t.match(/[\u0900-\u097F]/) ? HI : NUM, fontWeight: 700, fontSize: q.size ?? 46, letterSpacing: 3, color: q.col ?? '#fff', textShadow: '0 3px 12px rgba(0,0,0,.9)', opacity: inn(f, q.at, 8), whiteSpace: 'nowrap'}}>{q.t}</div> : null; })}
  </AbsoluteFill>;
};
const GlobeTurn: React.FC<{d: number}> = ({d}) => { const f = useCurrentFrame(); const k = interpolate(f, [4, d], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  return <Globe lon={20 + 58 * k} lat={41 - 19 * k} R={430 + 60 * k} hl={{Albania: '#c62a1c', India: '#ff8a2a'}} labels={[{n: 'alb', lon: 20, lat: 44.5, t: 'ALBANIA', at: 0, size: 36}, {n: 'ind', lon: 79, lat: 22, t: 'INDIA · भारत', at: d - 20, size: 54, col: '#ffe1b8'}]} />; };
const GlobeZoom: React.FC<{d: number}> = ({d}) => { const f = useCurrentFrame(); const k = interpolate(f, [0, d], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)});
  return <Globe lon={79} lat={22} R={520 + 500 * k} cy={560 + 120 * k} hl={{India: '#ff8a2a'}} labels={[{n: 'ind', lon: 79, lat: 23, t: 'INDIA', at: 6, size: 60, col: '#fff3d6'}]} />; };
/** 15x: written comparison (no figures) */
const Compare15: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a);
  const Row: React.FC<{y: number; at: number; flag: string; who: string; n: string; c: string; w: number}> = ({y, at, flag, who, n, c, w}) => <div style={{position: 'absolute', left: 200, top: y, width: 1520, opacity: inn(f, at, 8)}}>
    <div style={{fontFamily: who.match(/[\u0900-\u097F]/) ? HI : NUM, fontWeight: 700, fontSize: 60, letterSpacing: 3, color: '#f3e6cc'}}>{flag} {who}</div>
    <div style={{marginTop: 10, height: 70, width: w * interpolate(f, [at, at + 24], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)}), background: c, borderRadius: 8, boxShadow: `0 0 30px ${c}66`}} />
    <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 72, color: '#fff', marginTop: 8}}>{n}</div></div>;
  return <Paper dark>
    <Row y={230} at={4} flag="" who="ALBANIA · THE WHOLE COUNTRY" n="≈ 3,000,000 PEOPLE" c="#c62a1c" w={100} />
    <Row y={560} at={l(17.4)} flag="" who="भारत · सिर्फ़ एक स्कीम" n="5 CRORE+ INVESTORS" c="#ff8a2a" w={1500} />
    <Big at={2} text="ONE SCAM vs A WHOLE COUNTRY" y={80} size={60} col="#e8dcc0" /><Stamp at={l(19.5)} text="15X BIGGER" x={1380} y={900} size={120} rot={-6} hold={1} />
  </Paper>; };
/** sold: house, sheep, jewellery - circled in red marker, then crossed out */
const SoldCards: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a);
  const items: [number, React.ReactNode, string][] = [[l(45.4), <IconHouse />, 'HOUSE'], [l(47.0), <IconSheep />, 'SHEEP & GOATS'], [l(48.4), <IconGold />, 'JEWELLERY']];
  return <Paper dark><Big at={2} text="EVERYTHING WENT IN" y={80} size={64} col="#e8dcc0" />
    {items.map(([at, ic, lb], i) => { const x = 300 + i * 560, k = interpolate(f, [at + 6, at + 22], [0, 1], clamp), kx = interpolate(f, [at + 22, at + 30], [0, 1], clamp);
      return <div key={i} style={{position: 'absolute', left: x, top: 260, width: 440, height: 480, opacity: inn(f, at - 4, 6), transform: `rotate(${[-3, 2, -1][i]}deg)`}}>
        <div style={{position: 'absolute', inset: 0, background: '#f4efe4', boxShadow: '0 24px 60px rgba(0,0,0,.6)', padding: 18}}>
          <div style={{height: 340, background: '#e7dcc4', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{ic}</div>
          <div style={{textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 46, letterSpacing: 4, color: C.ink, marginTop: 22}}>{lb}</div></div>
        <svg width={560} height={600} style={{position: 'absolute', left: -60, top: -60, overflow: 'visible'}}>
          <ellipse cx={280} cy={240} rx={250} ry={200} fill="none" stroke="#d1261a" strokeWidth={14} strokeLinecap="round" strokeDasharray={1420} strokeDashoffset={1420 * (1 - k)} transform="rotate(-8 280 240)" />
          <path d="M90,90 L470,420 M470,90 L90,420" stroke="#d1261a" strokeWidth={16} strokeLinecap="round" strokeDasharray={510} strokeDashoffset={510 * (1 - kx)} /></svg>
        <Stamp at={at + 30} text="SOLD" x={220} y={560} size={70} rot={-6} /></div>; })}
  </Paper>; };
/** Enver Hoxha: real portrait + timeline 1944 -> 1985 running */
const HoxhaReal: React.FC<{a: number; b: number}> = ({a, b}) => { const f = useCurrentFrame(); const l = L(a); const d = l(b) - 10;
  const k = interpolate(f, [6, d], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)}); const yr = Math.round(1944 + 41 * k);
  return <Paper dark>
    <div style={{position: 'absolute', left: 220, top: 150, width: 520, height: 680, background: '#f4efe4', padding: 18, transform: 'rotate(-2deg)', boxShadow: '0 30px 70px rgba(0,0,0,.7)', opacity: inn(f, 0, 10)}}>
      <Img src={staticFile('alb/hoxha.jpg')} style={{width: '100%', height: 'calc(100% - 4px)', objectFit: 'cover', filter: 'sepia(.25) contrast(1.05)'}} />
      <div style={{position: 'absolute', left: 14, top: 10, background: C.red, color: '#fff', fontFamily: NUM, fontSize: 22, letterSpacing: 3, padding: '2px 10px'}}>REAL PHOTO</div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: -76, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 48, letterSpacing: 6, color: '#efe3c8'}}>ENVER HOXHA</div></div>
    <div style={{position: 'absolute', left: 900, top: 250, fontFamily: NUM, fontWeight: 700, fontSize: 210, color: '#fff3d6', letterSpacing: 8, textShadow: '0 8px 30px rgba(0,0,0,.6)'}}>{yr}</div>
    <div style={{position: 'absolute', left: 910, top: 540, width: 820, height: 10, background: 'rgba(255,255,255,.15)', borderRadius: 5}}>
      <div style={{width: `${k * 100}%`, height: '100%', background: C.red, borderRadius: 5, boxShadow: `0 0 18px ${C.red}`}} />
      {[1944, 1955, 1965, 1975, 1985].map((y) => <div key={y} style={{position: 'absolute', left: `${(y - 1944) / 41 * 100}%`, top: 24, transform: 'translateX(-50%)', fontFamily: NUM, fontSize: 30, color: yr >= y ? '#fff3d6' : 'rgba(255,255,255,.35)'}}>{y}</div>)}</div>
    <div style={{position: 'absolute', left: 910, top: 640, fontFamily: NUM, fontSize: 42, letterSpacing: 8, color: '#b9a98a', opacity: inn(f, 10)}}>41 YEARS · ONE MAN'S RULE</div>
    <Stamp at={l(112.9)} text="DICTATOR" x={1320} y={830} size={96} rot={-4} />
  </Paper>; };

/* camera keys for the town street (queue runs along +x from the Foundation door at x=0) */
const QWIDE: Key[] = [{t: 0, pos: [13.5, 3.4, 9.5], at: [4.5, 1.6, -0.5], fov: 36}, {t: 5.1, pos: [9.5, 2.6, 7.4], at: [2.6, 1.6, -0.6], fov: 34}];
const QPUSH: Key[] = [{t: 0, pos: [8.2, 1.7, 3.6], at: [3, 1.35, 0]}, {t: 2.4, pos: [4.6, 1.6, 3.0], at: [0.6, 1.5, -0.6]}, {t: 4.5, pos: [2.4, 1.8, 3.3], at: [0, 1.9, -1.2]}];
const QSHUT: Key[] = [{t: 0, pos: [5.2, 1.9, 4.6], at: [1.2, 1.3, -0.6], fov: 34}, {t: 3.0, pos: [3.2, 1.6, 3.4], at: [0.2, 1.3, -0.8], fov: 32}, {t: 5.6, pos: [2.2, 1.5, 2.6], at: [0, 1.2, -1.0], fov: 30}];

export const B15: React.FC = () => {
  return <AbsoluteFill style={{background: '#000'}}>
    <Fonts />
    <Sequence from={0} durationInFrames={120}><Disc /></Sequence>
    {/* ---------- TRAILER ---------- */}
    <Seg a={0} b={3.92}><Reel r={0} src="alb/reel14.mp4" /><Big at={L(0)(0.8)} text="50%" y={70} size={170} /><Stamp at={L(0)(2.2)} text="EVERY MONTH" x={960} y={330} size={74} rot={-5} /></Seg>
    <Seg a={3.92} b={9.09}><AIClip src="alb/ai/weapons.mp4" from={0.6} /><div style={{position: 'absolute', left: 0, right: 0, top: 80, textAlign: 'center'}}><Fade at={L(3.92)(4.8)}><Counter to={600000} at={L(3.92)(4.8)} d={45} size={150} col="#fff3d6" suffix="+" /></Fade></div><Stamp at={L(3.92)(6.0)} text="WEAPONS" x={960} y={330} size={80} rot={-6} /></Seg>
    <Seg a={9.09} b={16.0}><FlowCut parts={[['alb/flow/boat_people.mp4', 0.4, 3.1], ['alb/flow/boat_empty.mp4', 4.6, 3.4]]} /><div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center'}}><Fade at={L(9.09)(11.8)}><Counter to={80} at={L(9.09)(11.8)} d={30} size={160} col="#fff3d6" suffix="+" /></Fade></div><Stamp at={L(9.09)(14.0)} text="NEVER REACHED SHORE" x={960} y={330} size={60} rot={-4} /><Chip text="KATERI I RADËS · 28 MARCH 1997 · STRAIT OF OTRANTO" at={L(9.09)(10.2)} x={90} y={960} size={34} /></Seg>
    <Seg a={16.0} b={21.59}><Compare15 a={16.0} /></Seg>
    {/* ---------- BRIDGE ---------- */}
    <Seg a={21.59} b={26.75}><Bg src="alb/tirana97_enh.jpg" o={0.5}>
      <Framed src="alb/tirana97_enh.jpg" w={1000} h={666} x={760} y={540} rot={-2} at={0} dur={160} credit="Tirana, 1997 · Wikimedia Commons (Public Domain)" />
      <Stamp at={L(21.59)(22.2)} text="1997" x={1450} y={300} size={130} rot={-8} /><Stamp at={L(21.59)(25.2)} text="ONE FRAUD" x={1460} y={800} size={84} rot={5} /></Bg></Seg>
    <Seg a={26.75} b={29.65}><GlobeTurn d={L(26.75)(29.4)} /><Chip text="THE SAME FRAUD · STILL RUNNING TODAY" at={L(26.75)(28.4)} x={600} y={940} size={42} /></Seg>
    <Seg a={29.65} b={35.34}><Rewind from={1997} to={1996} d={45} hold="NOV" sub="◀◀  BACK TO THE BEGINNING" /><Dark at={L(29.65)(31.6)} o={0.7} /><Stamp at={L(29.65)(31.75)} text="ALBANIA 1997" x={960} y={540} size={150} rot={-4} hold={1} /></Seg>
    {/* ---------- HOOK ---------- */}
    <Seg a={35.34} b={40.39}><Print open={L(35.34)(36.9)}><Reel r={0} /></Print></Seg>
    <Seg a={40.39} b={44.85}><Reel r={dt(35.34, 40.39)} /><Chip text="LIFE SAVINGS" at={L(40.39)(41.9)} x={90} y={90} size={40} /></Seg>
    
    
    
    <Seg a={44.85} b={50.09}><SoldCards a={44.85} /></Seg>
    <Seg a={50.09} b={52.94}><FlowCut parts={[['alb/flow/receipt.mp4', 4.6, 3.4]]} /><Stamp at={L(50.09)(52.4)} text="ONLY A PROMISE" x={1350} y={820} size={78} rot={-7} /></Seg>
    <Seg a={52.94} b={58.98}><MapNov a={52.94} /></Seg>
    <Seg a={58.98} b={63.51}><Reel r={4.0} src="alb/reel14.mp4" /><Big at={L(58.98)(60.5)} text="2 OF EVERY 3 ALBANIANS" y={870} size={84} /></Seg>
    <Seg a={63.51} b={69.14}><FlowCut parts={[['alb/flow/locked.mp4', 3.4, 4.5]]} /><Stamp at={L(63.51)(64.1)} text="JANUARY 1997" x={480} y={170} size={84} rot={-5} /><Big at={L(63.51)(66.45)} text="THE DOOR NEVER OPENED" y={900} size={62} col="#fff3d6" /></Seg>
    <Seg a={69.14} b={76.81}><AIClip src="alb/ai/riot.mp4" />
      <Chip text="ORDINARY PEOPLE" at={L(69.14)(71.1)} x={90} y={90} /><Chip text="SHOPKEEPERS" at={L(69.14)(72.2)} x={90} y={160} /><Chip text="FARMERS" at={L(69.14)(73.4)} x={90} y={230} />
      <Stamp at={L(69.14)(76.2)} text="ARMY DEPOTS BROKEN" x={1340} y={900} size={64} rot={-5} /></Seg>
    
    <Seg a={76.81} b={86.19}><AIClip src="alb/ai/collapse.mp4" /><Chip text="POLICE · GONE" at={L(76.81)(77.4)} x={90} y={90} size={44} /><Chip text="SOLDIERS · FLED" at={L(76.81)(79.1)} x={90} y={170} size={44} /><Stamp at={L(76.81)(81.6)} text="GOVERNMENT FALLING" x={960} y={170} size={70} rot={-4} />
      <Dark at={L(76.81)(83.9)} o={0.72} /><div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center'}}><Fade at={L(76.81)(84.3)}><Counter to={2000} at={L(76.81)(84.3)} d={36} size={220} col="#fff3d6" prefix="~" /></Fade></div><Big at={L(76.81)(85.4)} text="DEAD" y={640} size={90} col={'#e0533a'} /></Seg>
    <Seg a={86.19} b={93.27}><FlowCut parts={[['alb/flow/door.mp4', 0.3, 7.7]]} /><Big at={L(86.19)(86.6)} text="WHAT WAS BEHIND THIS DOOR?" y={90} size={66} /><Chip text="A WHOLE COUNTRY FOOLED" at={L(86.19)(89.5)} x={720} y={930} size={42} /></Seg>
    <Seg a={93.27} b={99.62}><GlobeZoom d={L(93.27)(99.62)} /><Big at={L(93.27)(95.9)} text="THE SCARIEST PART" y={90} size={70} /><Big at={L(93.27)(96.9)} text="NOT IN EUROPE" y={190} size={50} col="#b9a98a" /><Dark at={L(93.27)(98.7)} o={0.55} /><Big at={L(93.27)(98.8)} text="भारत" font={HI} y={360} size={220} col="#ff9a3c" /></Seg>
    {/* ---------- PART 1: THE CLOSED COUNTRY ---------- */}
    <Seg a={99.62} b={108.04}><MapAlb a={99.62} /><Lower at={6} top="CHAPTER 1" main="THE CLOSED COUNTRY" /></Seg>
    <Seg a={108.04} b={110.4}><Rewind from={1996} to={1944} d={50} hold="1944" sub="◀◀  BACK TO 1944" /></Seg>
    <Seg a={110.4} b={114.36}><HoxhaReal a={110.4} b={114.36} /></Seg>
    <Seg a={114.36} b={122.1}><Bans a={114.36} /></Seg>
    <Seg a={122.1} b={B1_END}><S.BunkerShot tPop={dt(122.1, 124.6)} dur={NEW_END - m(122.1)} />
      <div style={{position: 'absolute', left: 90, top: 80}}><Fade at={L(122.1)(124.8)}><Counter to={173000} at={L(122.1)(124.8)} d={60} size={120} col="#fff3d6" suffix="+" /></Fade><Fade at={L(122.1)(125.4)}><div style={{fontFamily: NUM, fontWeight: 700, fontSize: 42, letterSpacing: 8, color: '#fff3d6'}}>CONCRETE BUNKERS</div></Fade></div>
      <Stamp at={L(122.1)(129.1)} text="NO ATTACK EVER CAME" x={1300} y={880} size={66} rot={-5} hold={1} /></Seg>
    <Watermark />
  </AbsoluteFill>;
};
