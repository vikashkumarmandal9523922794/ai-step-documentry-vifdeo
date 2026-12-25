// Albania Part 6 (VO 508.6 -> 561.6 s, + end card): the 4 warning signs, Ilir never got his house back, Albania's wound, the next message on your phone, the next line could be you.
// Times below are seconds in the 1.1x master VO. Composition second 0 = VO second A.
import React from 'react';
import {AbsoluteFill, Sequence, interpolate, useCurrentFrame, Easing, OffthreadVideo, staticFile} from 'remotion';
import {Fonts, Stamp, Paper} from '../doc/kit';
import {Watermark, BalkanMap, BL, MapLabel, Counter, Chip, C, HI, NUM, clamp, inn, Framed} from './common';
import {IconBank} from './scenes';
import WORLD from './world.json';

const A = 508.6, END = 564.0;
export const P6_TOTAL = Math.round((END - A) * 30);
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
const Reel: React.FC<{r: number; src?: string}> = ({r, src = 'alb/reelp6.mp4'}) => <AbsoluteFill style={{background: '#000'}}><OffthreadVideo src={staticFile(src)} startFrom={Math.round(r * 30)} muted style={{width: '100%', height: '100%'}} /></AbsoluteFill>;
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


const RULES = ["'GUARANTEED' HIGH RETURNS", "'BRING IN MORE PEOPLE'", 'NOT REGISTERED', "'HURRY, OFFER ENDS SOON'"];
const Rule: React.FC<{n: number; at: number; dark?: boolean}> = ({n, at, dark = true}) => { const f = useCurrentFrame(); const k = interpolate(f, [at, at + 10], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.5))});
  return <div style={{position: 'absolute', left: 90, top: 80, display: 'flex', alignItems: 'center', opacity: inn(f, at, 5), transform: `scale(${0.8 + 0.2 * k})`, transformOrigin: 'left center'}}>
    <div style={{width: 130, height: 130, borderRadius: 65, background: C.red, border: `7px solid ${dark ? '#efe3c8' : C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 84, color: '#fff3d6'}}>{n}</div>
    <div style={{marginLeft: 30, padding: '14px 34px', background: '#efe3c8', border: `6px solid ${C.ink}`, borderRadius: 12, fontFamily: NUM, fontWeight: 700, fontSize: 62, letterSpacing: 4, color: C.ink}}>{RULES[n - 1]}</div></div>; };
const Flag: React.FC<{at: number; x: number; y: number}> = ({at, x, y}) => { const f = useCurrentFrame(); const k = inn(f, at, 6);
  return <svg width={200} height={240} style={{position: 'absolute', left: x, top: y, opacity: k, transform: `rotate(${(1 - k) * -20}deg)`, transformOrigin: '20px 230px'}}><rect x={14} y={10} width={12} height={225} fill="#3a2f26" /><path d={`M26,16 Q80,${0 + Math.sin(f / 5) * 8} 120,26 T190,30 L190,120 Q150,${110 + Math.sin(f / 5 + 1) * 8} 110,118 T26,118 Z`} fill={C.red} stroke={C.ink} strokeWidth={5} /></svg>; };

/* 1 - before you put money anywhere: 4 things */
const Four: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a);
  return <Paper dark><Line at={l(508.9)} t="BEFORE YOU PUT MONEY INTO ANY SCHEME…" y={170} size={60} />
    <Line at={l(511.6)} t="REMEMBER 4 WARNING SIGNS" y={300} size={84} col="#ffd08a" />
    {[0, 1, 2, 3].map((i) => <div key={i} style={{position: 'absolute', left: 330 + i * 330, top: 520, opacity: inn(f, l(511.8) + i * 4, 6), transform: `translateY(${(1 - inn(f, l(511.8) + i * 4, 10)) * 40}px)`}}>
      <div style={{width: 230, height: 300, background: '#efe3c8', border: `7px solid ${C.ink}`, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 160, color: C.red}}>{i + 1}</div></div>)}</Paper>; };

/* 2 - guaranteed high returns */
const R1: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a);
  return <Paper dark><Rule n={1} at={l(513.5)} />
    <div style={{position: 'absolute', left: 520, top: 330, width: 880, height: 300, background: '#f4efe4', border: `7px solid ${C.ink}`, borderRadius: 16, transform: 'rotate(-2deg)', opacity: inn(f, l(514.0), 6)}}>
      <div style={{textAlign: 'center', marginTop: 40, fontFamily: NUM, fontWeight: 700, fontSize: 96, color: '#2e7a3a'}}>40% EVERY MONTH</div>
      <div style={{textAlign: 'center', marginTop: 10, fontFamily: NUM, fontWeight: 700, fontSize: 64, letterSpacing: 8, color: C.ink}}>GUARANTEED!</div></div>
    <Flag at={l(515.0)} x={1420} y={250} />
    <Line at={l(515.9)} t="REAL INVESTMENTS NEVER COME WITH A GUARANTEE" y={760} size={56} /></Paper>; };

/* 4 - registration: check RBI / SEBI yourself */
const R3: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a); const typed = 'Is this company registered?'; const n = Math.round(interpolate(f, [l(527.3), l(529.0)], [0, typed.length], clamp));
  const rows: [string, boolean, number][] = [['RBI  (banks, NBFCs, deposits)', true, l(527.6)], ['SEBI  (investments, funds, brokers)', true, l(528.4)]];
  return <Paper dark><Rule n={3} at={l(525.4)} />
    <div style={{position: 'absolute', left: 380, top: 270, width: 1160, height: 560, background: '#f4efe4', border: `7px solid ${C.ink}`, borderRadius: 18, opacity: inn(f, l(526.0), 6), overflow: 'hidden'}}>
      <div style={{height: 70, background: '#d8cfbf', display: 'flex', alignItems: 'center', paddingLeft: 30, gap: 14}}>{['#c62a1c', '#e0a020', '#2e9a4a'].map((c) => <div key={c} style={{width: 24, height: 24, borderRadius: 12, background: c}} />)}
        <div style={{marginLeft: 30, flex: 1, marginRight: 30, height: 42, background: '#fff', borderRadius: 21, fontFamily: NUM, fontSize: 26, display: 'flex', alignItems: 'center', paddingLeft: 24, color: '#6a5a48'}}>official website</div></div>
      <div style={{margin: '40px 50px 0', height: 90, border: `5px solid ${C.ink}`, borderRadius: 45, background: '#fff', display: 'flex', alignItems: 'center', paddingLeft: 40, fontFamily: NUM, fontSize: 48, color: C.ink}}>{typed.slice(0, n)}<span style={{opacity: f % 20 < 10 ? 1 : 0}}>|</span></div>
      {rows.map(([t, , at], i) => <div key={t} style={{margin: '34px 60px 0', fontFamily: NUM, fontWeight: 700, fontSize: 48, color: C.ink, opacity: inn(f, at, 6)}}>CHECK ON  {t}</div>)}</div>
    <Line at={l(530.9)} t="CHECK THEIR OFFICIAL WEBSITES YOURSELF" y={890} size={60} col="#ffd08a" /></Paper>; };

/* 5 - hurry! */
const R4: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a); const left = Math.max(0, 599 - Math.floor(Math.max(0, f - l(533.4)) / 3));
  const mm = String(Math.floor(left / 60)).padStart(2, '0'), ss = String(left % 60).padStart(2, '0'); const blink = 0.75 + 0.25 * Math.sin(f / 2);
  return <Paper dark><Rule n={4} at={l(533.2)} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', opacity: inn(f, l(533.6), 6)}}>
      <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 56, letterSpacing: 10, color: '#ff9a7a'}}>OFFER ENDS IN</div>
      <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 240, color: '#ff5a3a', fontVariantNumeric: 'tabular-nums', opacity: blink, textShadow: '0 0 40px rgba(255,80,40,.5)'}}>{mm}:{ss}</div></div>
    <Stamp at={l(536.5)} text="HASTE = FRAUD'S OLDEST WEAPON" x={960} y={880} size={80} rot={-4} hold={1} /></Paper>; };

/* 7 - Albania rebuilt itself... but 1997 stayed a wound */
const Wound: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a); const sw = f >= l(546.0);
  const cols = ['#f2b234', '#e8706a', '#6fb7c9', '#9bc46a', '#c88ad8', '#f29a4a', '#5fa0d8', '#f0d060'];
  const k = interpolate(f, [l(547.4), l(548.6)], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  return <AbsoluteFill style={{background: sw ? '#0d0b0a' : 'linear-gradient(#8fd0f0, #f8e6c0)'}}>
    {!sw && <><svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>{cols.map((c, i) => { const h = 380 + ((i * 97) % 260), w = 210; const x = 30 + i * 235, up = inn(f, i * 3, 12);
      return <g key={i} transform={`translate(0,${(1 - up) * 500})`}><rect x={x} y={1000 - h} width={w} height={h} fill={c} stroke={C.ink} strokeWidth={6} />{Array.from({length: Math.floor(h / 90)}, (_, j) => [0, 1, 2].map((q) => <rect key={j + '_' + q} x={x + 25 + q * 62} y={1000 - h + 30 + j * 90} width={36} height={46} fill="#fff6de" stroke={C.ink} strokeWidth={3} />))}</g>; })}
      <rect x={0} y={1000} width={1920} height={80} fill="#6a5a48" /></svg>
      <Chip text="ALBANIA REBUILT ITSELF" at={l(542.8)} x={90} y={90} size={52} /><Chip text="TODAY: A GROWING COUNTRY" at={l(543.8)} x={90} y={180} size={40} /></>}
    {sw && <><Framed src="alb/tirana97_enh.jpg" w={1150} h={766} x={960} y={500} rot={-1.2} at={l(546.0)} dur={140} credit="Albania, 1997 · Wikimedia Commons (Public Domain)" filter="grayscale(.6) contrast(1.1)" />
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}><path d="M380,300 L700,420 L860,380 L1100,560 L1320,520 L1560,700" fill="none" stroke={C.red} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={1500} strokeDashoffset={1500 * (1 - k)} /></svg>
      <Big at={l(547.0)} text="BUT 1997 STAYED A WOUND" y={930} size={76} col="#ffb8a8" /></>}</AbsoluteFill>; };

/* 9 - remember Albania: three flashes */
const Remember: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a);
  const P: [string, number][] = [['alb/flow/signing.mp4', 1.5], ['alb/flow/p4_bankdoor.mp4', 5.0], ['alb/flow/boat_people.mp4', 2.0]];
  return <AbsoluteFill style={{background: '#000'}}>{P.map(([src, from], i) => <Sequence key={src} from={i * 26} durationInFrames={i === 2 ? 40 : 26}><Clip src={src} from={from} fx="grayscale(1) contrast(1.2)" /></Sequence>)}
    <AbsoluteFill style={{background: 'radial-gradient(ellipse, transparent 40%, rgba(0,0,0,.7))'}} />
    <Big at={l(556.1)} text="REMEMBER ALBANIA" y={470} size={110} /></AbsoluteFill>; };

/* 11 - end card */
const End: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a);
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #2a221d, #050403 75%)'}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 170, letterSpacing: 40, color: '#efe3c8', opacity: inn(f, l(561.7), 10)}}>TIJORI</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 600, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 46, letterSpacing: 14, color: '#b9a98a', opacity: inn(f, l(562.2), 10)}}>STAY ALERT · SHARE TO PROTECT SOMEONE</div></AbsoluteFill>; };

export const P6: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: '#000'}}>
    <Fonts />
    <Seg a={A} b={513.3}><Four a={A} /></Seg>
    <Seg a={513.3} b={518.3}><R1 a={513.3} /></Seg>
    <Seg a={518.3} b={525.2}><Reel r={12.5} src="alb/reelp3.mp4" /><AbsoluteFill style={{background: 'rgba(0,0,0,.25)'}} /><Rule n={2} at={L(518.3)(518.5)} dark={false} /><Big at={L(518.3)(521.0)} text="MONEY FROM NEW PEOPLE = A CHAIN, NOT INCOME" y={900} size={60} /></Seg>
    <Seg a={525.2} b={533.0}><R3 a={525.2} /></Seg>
    <Seg a={533.0} b={539.7}><R4 a={533.0} /></Seg>
    <Seg a={539.7} b={542.6}><Clip src="alb/flow/p4_knock2.mp4" from={4.2} rate={0.6} fx="saturate(.8) brightness(.92)" /><Big at={L(539.7)(540.0)} text="ILIR NEVER GOT HIS HOUSE BACK" y={900} size={72} /></Seg>
    <Seg a={542.6} b={550.5}><Wound a={542.6} /></Seg>
    <Seg a={550.5} b={555.8}><Reel r={3.2} /><Chip text="NEXT TIME A MESSAGE LIKE THIS COMES…" at={L(550.5)(550.8)} x={90} y={90} size={44} /></Seg>
    <Seg a={555.8} b={558.6}><Remember a={555.8} /></Seg>
    <Seg a={558.6} b={561.6}><Reel r={8.6} /><Big at={L(558.6)(558.9)} text="IN THE NEXT LINE…" y={860} size={70} /><Big at={L(558.6)(560.2)} text="IT COULD BE YOU" y={960} size={80} col="#ffd08a" /></Seg>
    <Seg a={561.6} b={END}><End a={561.6} /></Seg>
    <AbsoluteFill style={{background: '#000', opacity: interpolate(f, [P6_TOTAL - 15, P6_TOTAL], [0, 1], clamp)}} />
    <Watermark />
  </AbsoluteFill>;
};
