// Albania Part 5 (VO 415.9 -> 508.6 s): the India connection - Saradha 2013, Rose Valley, PACL, the same pattern, the 2019 law, the new forms (WhatsApp, task apps, crypto).
// Times below are seconds in the 1.1x master VO. Composition second 0 = VO second A.
import React from 'react';
import {AbsoluteFill, Sequence, interpolate, useCurrentFrame, Easing, OffthreadVideo, staticFile} from 'remotion';
import {Fonts, Stamp, Paper} from '../doc/kit';
import {Watermark, BalkanMap, BL, MapLabel, Counter, Chip, C, HI, NUM, clamp, inn} from './common';
import {IconBank} from './scenes';
import WORLD from './world.json';

const A = 415.9, END = 508.6;
export const P5_TOTAL = Math.round((END - A) * 30);
const fr = (v: number) => Math.round((v - A) * 30);
const Seg: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => <Sequence from={fr(a)} durationInFrames={fr(b) - fr(a)}>{children}</Sequence>;
const L = (a: number) => (v: number) => Math.round((v - a) * 30);

const Big: React.FC<{at: number; text: string; y?: number; size?: number; col?: string}> = ({at, text, y = 120, size = 120, col = '#fff3d6'}) => {
  const f = useCurrentFrame(); const s = interpolate(f, [at, at + 10], [1.25, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  return <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: size, color: col, letterSpacing: 6, opacity: inn(f, at, 6), transform: `scale(${s})`, textShadow: '0 6px 30px rgba(0,0,0,.8)'}}>{text}</div>;
};
const Lower: React.FC<{at: number; top: string; main: string; x?: number; y?: number}> = ({at, top, main, x = 90, y = 110}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: x, bottom: y, background: 'rgba(12,8,6,.82)', borderLeft: `10px solid ${C.red}`, padding: '10px 26px', opacity: inn(f, at, 8), transform: `translateX(${(1 - inn(f, at, 10)) * -40}px)`}}>
    <div style={{fontFamily: NUM, fontSize: 28, letterSpacing: 7, color: '#b9a98a'}}>{top}</div><div style={{fontFamily: NUM, fontWeight: 700, fontSize: 66, letterSpacing: 6, color: '#fff3d6'}}>{main}</div></div>;
};
/** speech / thought bubble drawn over a reel */
const Bubble: React.FC<{at: number; text: string; x: number; y: number; w?: number; size?: number; tail?: 'l' | 'r' | 'c'}> = ({at, text, x, y, w = 760, size = 50, tail = 'c'}) => {
  const f = useCurrentFrame(); const s = interpolate(f, [at, at + 9], [0.4, 1], {...clamp, easing: Easing.out(Easing.back(1.8))});
  const tx = tail === 'l' ? 80 : tail === 'r' ? w - 120 : w / 2 - 20;
  return <div style={{position: 'absolute', left: x, top: y, width: w, opacity: inn(f, at, 5), transform: `scale(${s})`, transformOrigin: `${tx}px 100%`}}>
    <div style={{background: '#fff7df', border: `7px solid ${C.ink}`, borderRadius: 34, padding: '18px 30px', textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: size, color: C.ink, lineHeight: 1.15, boxShadow: '0 16px 40px rgba(0,0,0,.45)'}}>{text}</div>
    <svg width={60} height={46} style={{position: 'absolute', left: tx, top: '100%', marginTop: -7}}><path d="M0,0 L30,44 L52,0" fill="#fff7df" stroke={C.ink} strokeWidth={7} strokeLinejoin="round" /></svg></div>;
};
const Tag: React.FC<{text: string; at?: number}> = ({text}) => <div style={{position: 'absolute', right: 40, bottom: 34, fontFamily: NUM, fontSize: 24, letterSpacing: 4, color: 'rgba(255,255,255,.75)', background: 'rgba(0,0,0,.45)', padding: '4px 14px'}}>{text}</div>;
/** real-looking AI footage (vidIQ / Google Flow): muted, always tagged */
const Clip: React.FC<{src: string; from?: number; rate?: number; zoom?: number; oy?: string; fx?: string}> = ({src, from = 0, rate = 1, zoom = 1, oy = '50%', fx = ''}) => <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
  <OffthreadVideo src={staticFile(src)} startFrom={Math.round(from * 30)} playbackRate={rate} muted style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})`, transformOrigin: `50% ${oy}`, filter: `contrast(1.05) saturate(.88) ${fx}`}} />
  <Tag text="AI RECREATION" /></AbsoluteFill>;
/** ricks-clips 3D reel for this part */
const Reel: React.FC<{r: number; src?: string}> = ({r, src = 'alb/reelp5.mp4'}) => <AbsoluteFill style={{background: '#000'}}><OffthreadVideo src={staticFile(src)} startFrom={Math.round(r * 30)} muted style={{width: '100%', height: '100%'}} /></AbsoluteFill>;
const Dark: React.FC<{at: number; o?: number}> = ({at, o = 0.6}) => { const f = useCurrentFrame(); return <AbsoluteFill style={{background: '#000', opacity: o * inn(f, at, 10)}} />; };
const Card: React.FC<{x: number; y: number; at: number; w?: number; h?: number; rot?: number; children: React.ReactNode}> = ({x, y, at, w = 420, h = 440, rot = 0, children}) => {
  const f = useCurrentFrame(); const s = interpolate(f, [at, at + 10], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.6))});
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `translate(-50%,-50%) scale(${s}) rotate(${rot}deg)`, background: '#f4efe4', border: `6px solid ${C.ink}`, borderRadius: 16, boxShadow: '0 24px 55px rgba(0,0,0,.6)', overflow: 'hidden'}}>{children}</div>;
};
const Label: React.FC<{t: string; size?: number; col?: string}> = ({t, size = 46, col = C.ink}) => <div style={{position: 'absolute', left: 0, right: 0, bottom: 28, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: size, letterSpacing: 4, color: col}}>{t}</div>;
const Ico: React.FC<{children: React.ReactNode}> = ({children}) => <div style={{position: 'absolute', left: 0, right: 0, top: 40, height: 270, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{children}</div>;

/* --- icons drawn here --- */
const IconHotel = () => <svg width={220} height={230}><rect x={40} y={30} width={140} height={190} fill="#d9c7a1" stroke={C.ink} strokeWidth={8} />{[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => <rect key={r + '_' + c} x={58 + c * 40} y={50 + r * 38} width={24} height={24} fill="#8fb3c7" stroke={C.ink} strokeWidth={3} />))}<rect x={95} y={190} width={30} height={30} fill="#6b4a2f" /><rect x={25} y={10} width={170} height={26} fill={C.red} stroke={C.ink} strokeWidth={6} /></svg>;
const IconFuel = () => <svg width={220} height={230}><rect x={50} y={40} width={100} height={170} rx={10} fill={C.red} stroke={C.ink} strokeWidth={8} /><rect x={68} y={62} width={64} height={46} fill="#f4efe4" stroke={C.ink} strokeWidth={5} /><path d="M150,90 L185,110 L185,180 Q185,195 170,195" fill="none" stroke={C.ink} strokeWidth={8} /><rect x={35} y={205} width={130} height={16} fill={C.ink} /></svg>;
const IconGov = () => <svg width={260} height={230}><path d="M20,80 L130,20 L240,80 Z" fill="#c9b48a" stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />{[50, 100, 160, 210].map((x) => <rect key={x} x={x - 12} y={88} width={24} height={100} fill="#e8dcc0" stroke={C.ink} strokeWidth={5} />)}<rect x={15} y={190} width={230} height={24} fill="#c9b48a" stroke={C.ink} strokeWidth={6} /></svg>;
const Dollar: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => <div style={{position: 'absolute', left: x, top: y, width: 90 * s, height: 44 * s, background: '#7fae6a', border: `${3 * s}px solid #1e4a2a`, borderRadius: 6, color: '#1e4a2a', fontFamily: NUM, fontWeight: 700, fontSize: 30 * s, textAlign: 'center', lineHeight: `${38 * s}px`, opacity: o, transform: 'translate(-50%,-50%)'}}>$</div>;




const Name: React.FC<{t: string; size?: number; col?: string}> = ({t, size = 56, col = C.ink}) => <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: NUM, fontWeight: 700, fontSize: size, letterSpacing: 4, color: col}}>{t}</div>;
const Line: React.FC<{at: number; t: string; y: number; size?: number; col?: string}> = ({at, t, y, size = 64, col = '#efe3c8'}) => { const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: size, letterSpacing: 6, color: col, opacity: inn(f, at, 8), transform: `translateY(${(1 - inn(f, at, 10)) * 20}px)`}}>{t}</div>; };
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

/* 1 - "a small country in Europe... why should we care?" -> turn to India */
const Small: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a); const k = interpolate(f, [l(420.5), l(423.2)], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  return <AbsoluteFill><Globe lon={20 + 58 * k} lat={44 - 22 * k} R={460 + 80 * k} hl={{Albania: '#c62a1c', India: '#ff8a2a'}} labels={[{n: 'alb', lon: 20, lat: 44.6, t: 'ALBANIA', at: l(416.3), size: 34}, {n: 'ind', lon: 79, lat: 22, t: 'INDIA · भारत', at: l(421.6), size: 56, col: '#ffe1b8'}]} />
    <Chip text="A SMALL COUNTRY IN EUROPE…" at={l(416.6)} x={90} y={90} size={44} />
    {f < l(420.5) && <Big at={l(418.7)} text="WHY SHOULD WE CARE?" y={900} size={80} />}
    {f >= l(420.5) && <Big at={l(421.0)} text="LET'S COME TO INDIA" y={900} size={80} col="#ffd9a8" />}</AbsoluteFill>; };

/* 2 - 2013, West Bengal, Saradha */
const Bengal: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a); const z = interpolate(f, [0, l(426.9)], [1.0, 1.25], clamp);
  return <AbsoluteFill><Globe lon={83} lat={22} R={1250 * z} cy={600} hl={{India: '#ff8a2a'}} labels={[{n: 'dot', lon: 88.3, lat: 23.0, t: '●', at: l(424.3), size: 54, col: '#c62a1c'}, {n: 'wb', lon: 95.5, lat: 24.6, t: 'WEST BENGAL', at: l(424.5), size: 44, col: '#fff3d6'}]} />
    <Stamp at={l(423.5)} text="2013" x={360} y={190} size={110} rot={-5} />
    <Chip text="SARADHA GROUP" at={l(425.6)} x={90} y={330} size={52} /></AbsoluteFill>; };

/* 7 - Rose Valley */
const Rose: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a);
  return <Paper dark><Card x={960} y={300} at={l(443.6)} w={760} h={200}><Name t="ROSE VALLEY" size={78} col={C.red} /></Card>
    <Line at={l(445.4)} t="₹ THOUSANDS OF CRORES" y={540} size={110} col="#ffd08a" />
    <Line at={l(444.6)} t="ACCORDING TO INVESTIGATING AGENCIES" y={760} size={44} col="#b9a98a" /></Paper>; };

/* 8 - PACL */
const Pacl: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a);
  return <Paper dark><Card x={960} y={200} at={l(448.3)} w={820} h={190}><Name t="PACL  ·  'PEARLS'" size={72} col={C.red} /></Card>
    <div style={{position: 'absolute', left: 0, right: 960, top: 380, textAlign: 'center', opacity: inn(f, l(450.6), 6)}}><Counter to={5} at={l(450.6)} d={25} size={190} suffix=" CRORE+" col="#ffd08a" /></div>
    <div style={{position: 'absolute', left: 0, right: 960, top: 620, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 54, letterSpacing: 6, color: '#efe3c8', opacity: inn(f, l(451.4), 8)}}>INVESTORS</div>
    <div style={{position: 'absolute', left: 960, right: 0, top: 380, textAlign: 'center', opacity: inn(f, l(454.0), 6)}}><Counter prefix="≈ ₹" to={49000} at={l(454.0)} d={35} size={150} col="#ff9a7a" /></div>
    <div style={{position: 'absolute', left: 960, right: 0, top: 620, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 54, letterSpacing: 6, color: '#efe3c8', opacity: inn(f, l(454.6), 8)}}>CRORE RUPEES</div>
    <div style={{position: 'absolute', left: 958, top: 380, width: 4, height: 330, background: '#5a4c3c', opacity: inn(f, l(450.6), 6)}} />
    <Line at={l(451.0)} t="ACCORDING TO SEBI" y={860} size={44} col="#b9a98a" /></Paper>; };

/* 9 - Albania's whole population vs one Indian scheme */
const Compare: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a);
  const w1 = interpolate(f, [l(457.2), l(458.2)], [0, 72], clamp), w2 = interpolate(f, [l(461.4), l(463.0)], [0, 1200], {...clamp, easing: Easing.out(Easing.cubic)});
  const Row: React.FC<{y: number; t: string; v: string; w: number; c: string; at: number}> = ({y, t, v, w, c, at}) => <div style={{position: 'absolute', left: 120, top: y, opacity: inn(f, at, 6)}}>
    <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 46, letterSpacing: 5, color: '#efe3c8'}}>{t}</div>
    <div style={{display: 'flex', alignItems: 'center', marginTop: 16}}><div style={{width: w, height: 110, background: c, border: `5px solid ${C.ink}`, borderRadius: 8}} /><div style={{marginLeft: 26, fontFamily: NUM, fontWeight: 700, fontSize: 70, color: '#fff3d6'}}>{v}</div></div></div>;
  return <Paper dark>
    <Row y={160} t="ALL OF ALBANIA (POPULATION)" v="≈ 30 LAKH" w={w1} c="#c62a1c" at={l(457.0)} />
    <Row y={470} t="ONE SCHEME IN INDIA (PACL INVESTORS)" v="5 CRORE+" w={w2} c="#ff8a2a" at={l(461.1)} />
    <Stamp at={l(463.6)} text="MORE THAN 15×" x={1400} y={880} size={110} rot={-6} /></Paper>; };

/* 11 - the same pattern: Albania vs India checklist */
const Pattern: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a);
  const rows: [string, number][] = [['A TRUSTED LOCAL AGENT', l(472.0)], ["'SAFE' HIGH RETURNS · 'NO RISK'", l(472.3)], ['BIG OFFICES · BIG NAMES · PHOTOS WITH LEADERS', l(474.9)], ['EARLY ON, IT REALLY PAYS', l(478.6)]];
  const Tick: React.FC<{at: number; x: number; y: number}> = ({at, x, y}) => { const k = interpolate(f, [at, at + 7], [0, 1], clamp);
    return <svg width={90} height={90} style={{position: 'absolute', left: x, top: y}}><circle cx={45} cy={45} r={40} fill="#2e9a4a" opacity={k} /><path d="M24,47 L40,62 L68,28" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={70} strokeDashoffset={70 * (1 - k)} /></svg>; };
  return <Paper dark><div style={{position: 'absolute', left: 0, right: 0, top: 60, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 70, letterSpacing: 10, color: '#ffd08a', opacity: inn(f, 0, 6)}}>THE SAME PATTERN</div>
    {[['ALBANIA 1997', 1290], ['INDIA', 1560]].map(([t, x]) => <div key={t as string} style={{position: 'absolute', left: (x as number) - 60, width: 210, top: 190, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 38, letterSpacing: 4, color: '#efe3c8', opacity: inn(f, 0, 6)}}>{t}</div>)}
    {rows.map(([t, at], i) => <React.Fragment key={t}><div style={{position: 'absolute', left: 120, top: 280 + i * 180, width: 1060, height: 140, background: '#efe3c8', border: `6px solid ${C.ink}`, borderRadius: 14, display: 'flex', alignItems: 'center', paddingLeft: 40, fontFamily: NUM, fontWeight: 700, fontSize: i === 2 ? 38 : 52, letterSpacing: 3, color: C.ink, opacity: inn(f, at, 6), transform: `translateX(${(1 - inn(f, at, 10)) * -60}px)`}}>{i + 1} · {t}</div>
      <Tick at={at + 8} x={1300} y={305 + i * 180} /><Tick at={at + 14} x={1570} y={305 + i * 180} /></React.Fragment>)}</Paper>; };

/* 12 - Albania: the whole country at once */
const AllAtOnce: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a); const fl = f > l(482.6) ? 1 : 0;
  return <AbsoluteFill><BalkanMap hl={{Albania: fl ? C.red : '#d8b48e'}} cam={{cx: BL.tirana[0], cy: BL.tirana[1] + 20, z: 1.9}} />
    <AbsoluteFill style={{background: 'rgba(198,42,28,.25)', opacity: fl * interpolate(f, [l(482.6), l(483.4)], [1, 0], clamp)}} />
    <Chip text="ALBANIA" at={l(481.4)} x={90} y={90} size={52} /><Big at={l(482.7)} text="THE WHOLE COUNTRY BROKE AT ONCE" y={880} size={70} /></AbsoluteFill>; };

/* 13 - India: piece by piece, state by state, for years */
const Pieces: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a);
  const D: [number, number][] = [[88.3, 23], [85.3, 20.6], [75.5, 30.8], [74.5, 26.6], [77.2, 28.6], [80.9, 26.8], [91.8, 26.1], [72.8, 19.2], [78.5, 17.4], [76.3, 10.0], [85.1, 25.6], [81.6, 21.3], [72.6, 23.0], [77.4, 23.3], [86.4, 23.6]];
  return <AbsoluteFill><Globe lon={81} lat={22} R={1150} cy={560} hl={{India: '#ff8a2a'}} labels={D.map(([lo, la], i) => ({n: 'd' + i, lon: lo, lat: la, t: '●', at: l(486.2) + i * 9, size: 50, col: '#c62a1c'}))} />
    <Chip text="INDIA" at={l(485.9)} x={90} y={90} size={52} /><Chip text="PIECE BY PIECE · STATE AFTER STATE · FOR YEARS" at={l(487.3)} x={90} y={175} size={40} /></AbsoluteFill>; };

/* 14 - the 2019 law */
const Law: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a);
  return <Paper dark><Stamp at={l(491.5)} text="2019" x={360} y={170} size={110} rot={-5} />
    <div style={{position: 'absolute', left: 560, top: 230, width: 800, height: 640, background: '#f4efe4', border: `7px solid ${C.ink}`, borderRadius: 8, boxShadow: '0 30px 60px rgba(0,0,0,.6)', opacity: inn(f, l(492.0), 8), transform: `rotate(-1.5deg) translateY(${(1 - inn(f, l(492.0), 12)) * 40}px)`}}>
      <div style={{textAlign: 'center', marginTop: 50, fontFamily: NUM, fontWeight: 700, fontSize: 34, letterSpacing: 6, color: '#6a5a48'}}>GOVERNMENT OF INDIA</div>
      <div style={{textAlign: 'center', margin: '40px 60px 0', fontFamily: NUM, fontWeight: 700, fontSize: 58, lineHeight: 1.15, color: C.ink}}>BANNING OF UNREGULATED DEPOSIT SCHEMES ACT, 2019</div>
      {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{margin: '26px 80px 0', height: 10, width: 600 - (i % 2) * 140, background: '#cfc4b0'}} />)}</div>
    <Stamp at={l(495.6)} text="UNREGISTERED SCHEMES: BANNED" x={960} y={930} size={76} rot={-4} /></Paper>; };

/* 15 - the game is back: messages on a phone */
const Phone: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a);
  const msgs: [string, string, number][] = [['Earn ₹5,000 daily from home!', "WHATSAPP MESSAGES", l(500.9)], ['Complete simple tasks, get paid every day', "'DAILY TASK' APPS", l(502.9)], ['Crypto plan: double your money in 30 days', "CRYPTO 'MONEY DOUBLE'", l(504.5)]];
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #1b2a33, #07090b 75%)'}}>
    <div style={{position: 'absolute', left: 720, top: 150, width: 560, height: 940, borderRadius: 70, background: '#111', border: '10px solid #2b2b2b', boxShadow: '0 40px 90px rgba(0,0,0,.7)'}}>
      <div style={{position: 'absolute', left: 26, right: 26, top: 70, bottom: 30, borderRadius: 30, background: '#e9e2d6', overflow: 'hidden'}}>
        <div style={{height: 90, background: '#1f6f5c', display: 'flex', alignItems: 'center', paddingLeft: 30, fontFamily: NUM, fontWeight: 700, fontSize: 34, color: '#fff', letterSpacing: 2}}>UNKNOWN NUMBER</div>
        {msgs.map(([m, , at], i) => { const k = inn(f, at, 6); return <div key={m} style={{margin: '26px 26px 0', maxWidth: 440, padding: '20px 26px', background: '#fff', borderRadius: 22, fontFamily: NUM, fontSize: 38, lineHeight: 1.2, color: '#1b1b1b', boxShadow: '0 4px 10px rgba(0,0,0,.15)', opacity: k, transform: `scale(${0.85 + 0.15 * k})`, transformOrigin: 'left top'}}>{m}</div>; })}</div></div>
    {msgs.map(([, t, at], i) => <Chip key={t} text={t} at={at} x={i === 1 ? 1340 : 90} y={330 + i * 200} size={40} />)}
    <Chip text="THE SAME GAME IS BACK IN A NEW FORM" at={l(498.3)} x={90} y={90} size={44} /></AbsoluteFill>; };

/* 16 - the face changed, not the game */
const Face: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a); const k = interpolate(f, [l(506.8), l(507.5)], [0, 1], clamp);
  return <Paper dark>
    <svg width={300} height={340} style={{position: 'absolute', left: 520, top: 260, opacity: 1 - 0.7 * k}}><circle cx={150} cy={95} r={80} fill="#f2e6d0" stroke={C.ink} strokeWidth={8} /><path d="M30,330 Q150,150 270,330 Z" fill="#b8a06a" stroke={C.ink} strokeWidth={8} /><rect x={110} y={80} width={80} height={22} rx={10} fill="none" stroke={C.ink} strokeWidth={6} /></svg>
    <div style={{position: 'absolute', left: 880, top: 380, fontFamily: NUM, fontWeight: 700, fontSize: 120, color: '#ffd08a', opacity: inn(f, l(506.8), 6)}}>→</div>
    <svg width={220} height={360} style={{position: 'absolute', left: 1140, top: 250, opacity: k}}><rect x={10} y={10} width={200} height={340} rx={34} fill="#111" stroke="#444" strokeWidth={8} /><rect x={28} y={50} width={164} height={270} rx={12} fill="#1f6f5c" /><rect x={45} y={90} width={120} height={36} rx={14} fill="#fff" /><rect x={45} y={145} width={95} height={36} rx={14} fill="#fff" /></svg>
    <Line at={l(506.7)} t="THE FACE CHANGED…" y={700} size={80} />
    <Stamp at={l(507.8)} text="NOT THE GAME" x={960} y={890} size={110} rot={-5} hold={1} /></Paper>; };

export const P5: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: '#000'}}>
    <Fonts />
    <Seg a={A} b={423.3}><Small a={A} /></Seg>
    <Seg a={423.3} b={426.9}><Bengal a={423.3} /></Seg>
    <Seg a={426.9} b={431.5}><Reel r={0} /><Chip text="AGENTS IN EVERY VILLAGE" at={L(426.9)(427.1)} x={90} y={90} size={42} /><Chip text="SMALL INSTALMENTS" at={L(426.9)(428.4)} x={90} y={170} size={42} /><Chip text="PROMISE OF HIGH RETURNS" at={L(426.9)(429.7)} x={90} y={250} size={42} /></Seg>
    <Seg a={431.5} b={437.3}><Reel r={4.6} /><Stamp at={L(431.5)(431.8)} text="APRIL 2013" x={400} y={760} size={92} rot={-5} /><Stamp at={L(431.5)(432.9)} text="COLLAPSED" x={1500} y={760} size={100} rot={6} /><Big at={L(431.5)(434.6)} text="LAKHS OF DEPOSITORS' MONEY STUCK" y={930} size={60} /></Seg>
    <Seg a={437.3} b={443.3}><Reel r={10.0} /><AbsoluteFill style={{background: 'linear-gradient(transparent 55%, rgba(0,0,0,.7))'}} /><Big at={L(437.3)(437.7)} text="MANY AGENTS HAD BROUGHT IN THEIR OWN NEIGHBOURS" y={830} size={50} /><Big at={L(437.3)(441.0)} text="SOME TOOK THEIR OWN LIVES" y={930} size={58} col="#ffb8a8" /></Seg>
    <Seg a={443.3} b={448.1}><Rose a={443.3} /></Seg>
    <Seg a={448.1} b={456.7}><Pacl a={448.1} /></Seg>
    <Seg a={456.7} b={466.2}><Compare a={456.7} /></Seg>
    <Seg a={466.2} b={472.0}><Reel r={15.6} /><Chip text="AND LOOK AT THE PATTERN" at={L(466.2)(466.4)} x={90} y={90} size={44} /><Big at={L(466.2)(468.6)} text="A TRUSTED AGENT · FROM YOUR OWN VILLAGE" y={900} size={60} /></Seg>
    <Seg a={472.0} b={481.2}><Pattern a={472.0} /></Seg>
    <Seg a={481.2} b={485.8}><AllAtOnce a={481.2} /></Seg>
    <Seg a={485.8} b={491.3}><Pieces a={485.8} /></Seg>
    <Seg a={491.3} b={498.0}><Law a={491.3} /></Seg>
    <Seg a={498.0} b={506.4}><Phone a={498.0} /></Seg>
    <Seg a={506.4} b={END}><Face a={506.4} /></Seg>
    <Watermark />
  </AbsoluteFill>;
};
