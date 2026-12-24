// Albania Part 3 (VO 267.1 -> 320.6 s): the real game - $1,000 at 40% a month, where the $400 comes from, the chain, Ponzi 1920, the maths, January 1997.
// Times below are seconds in the 1.1x master VO. Composition second 0 = VO second A.
import React from 'react';
import {AbsoluteFill, Sequence, interpolate, useCurrentFrame, Easing, OffthreadVideo, staticFile} from 'remotion';
import {Fonts, Stamp, Paper} from '../doc/kit';
import {Watermark, BalkanMap, BL, MapLabel, Counter, Chip, C, NUM, clamp, inn} from './common';
import {BanCard, IconShop, IconBank} from './scenes';

const A = 267.1, END = 320.6;
export const P3_TOTAL = Math.round((END - A) * 30);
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
const Clip: React.FC<{src: string; from?: number; rate?: number; zoom?: number; oy?: string}> = ({src, from = 0, rate = 1, zoom = 1, oy = '50%'}) => <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
  <OffthreadVideo src={staticFile(src)} startFrom={Math.round(from * 30)} playbackRate={rate} muted style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})`, transformOrigin: `50% ${oy}`, filter: 'contrast(1.05) saturate(.88)'}} />
  <Tag text="AI RECREATION" /></AbsoluteFill>;
/** ricks-clips 3D reel for this part */
const Reel: React.FC<{r: number; src?: string}> = ({r, src = 'alb/reelp3.mp4'}) => <AbsoluteFill style={{background: '#000'}}><OffthreadVideo src={staticFile(src)} startFrom={Math.round(r * 30)} muted style={{width: '100%', height: '100%'}} /></AbsoluteFill>;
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


/* 1 - the real game */
const Title: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a);
  return <Paper dark><Big at={l(267.6)} text="THE REAL GAME" y={360} size={170} /><Lower at={l(267.3)} top="CHAPTER 3" main="HOW A PONZI WORKS" />
    {[0, 1, 2].map((i) => <Dollar key={i} x={760 + i * 200} y={700 + Math.sin(f / 9 + i) * 14} s={1.6} o={inn(f, l(268.6) + i * 4, 6)} />)}</Paper>; };

/* 3 - $1,000 x 40% = $400 ... from where? */
const Sum: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a); const q = inn(f, l(281.4), 6);
  const row = (t: string, at: number, col = '#efe3c8') => <span style={{opacity: inn(f, at, 6), color: col, display: 'inline-block', margin: '0 22px', transform: `scale(${interpolate(f, [at, at + 8], [1.3, 1], clamp)})`}}>{t}</span>;
  return <Paper dark>
    <div style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 130, letterSpacing: 4}}>
      {row('$1,000', l(277.5))}{row('×', l(278.1), '#b9a98a')}{row('40%', l(278.4), '#f0b43c')}{row('=', l(279.0), '#b9a98a')}{row('$400', l(279.4), '#7fdc8a')}</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 450, textAlign: 'center', fontFamily: NUM, fontSize: 50, letterSpacing: 14, color: '#b9a98a', opacity: inn(f, l(279.8), 8)}}>INTEREST · NEXT MONTH</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 600, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 110, color: '#fff3d6', opacity: q}}>WHERE DOES THE $400 COME FROM<span style={{color: C.red, fontSize: 170}}> ?</span></div>
  </Paper>; };

/* 7 - PONZI SCHEME */
const PonziT: React.FC<{a: number}> = ({a}) => { const l = L(a);
  return <Paper dark><Big at={l(301.2)} text="THIS IS CALLED A" y={300} size={70} col="#b9a98a" /><Stamp at={l(301.9)} text="PONZI SCHEME" x={960} y={560} size={170} rot={-5} /></Paper>; };

/* 9 - the maths: every month needs more new people than the last */
const Maths: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a);
  const N = 13, lim = 3000000, maxW = 1150;
  const hit = l(313.0);
  return <Paper dark>
    <div style={{position: 'absolute', left: 120, top: 50, fontFamily: NUM, fontWeight: 700, fontSize: 56, letterSpacing: 5, color: '#efe3c8', opacity: inn(f, l(308.1), 8)}}>NEW PEOPLE NEEDED EVERY MONTH</div>
    <div style={{position: 'absolute', right: 120, top: 64, fontFamily: NUM, fontSize: 28, letterSpacing: 6, color: '#8a7c66', opacity: inn(f, l(308.1), 8)}}>ILLUSTRATION · IF THE NUMBER DOUBLES</div>
    {Array.from({length: N}, (_, i) => { const v = 1000 * 2 ** i, at = l(308.6) + i * 9, over = v > lim;
      const w = Math.max(6, Math.min(1.15, v / lim) * maxW) * interpolate(f, [at, at + 8], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
      return <div key={i} style={{position: 'absolute', left: 230, top: 140 + i * 60, height: 46, display: 'flex', alignItems: 'center', opacity: inn(f, at, 4)}}>
        <div style={{width: 170, whiteSpace: 'nowrap', fontFamily: NUM, fontSize: 30, color: '#b9a98a', letterSpacing: 3}}>MONTH {i + 1}</div>
        <div style={{width: w, height: 40, background: over ? C.red : '#f0b43c', borderRadius: 6}} />
        <div style={{marginLeft: 18, fontFamily: NUM, fontWeight: 700, fontSize: 34, color: over ? '#ff7a66' : '#fff3d6'}}>{v.toLocaleString('en-US')}</div></div>; })}
    <div style={{position: 'absolute', left: 400 + maxW, top: 130, bottom: 100, borderLeft: `6px dashed ${C.red}`, opacity: inn(f, hit, 6)}} />
    <div style={{position: 'absolute', right: 40, bottom: 50, fontFamily: NUM, fontWeight: 700, fontSize: 40, letterSpacing: 4, color: '#ff7a66', opacity: inn(f, hit, 6)}}>ALBANIA ≈ 3 MILLION PEOPLE</div>
    <Stamp at={l(314.4)} text="NO ONE LEFT TO JOIN" x={1250} y={380} size={88} rot={-6} />
  </Paper>; };

/* 10 - in Albania that day came: January 1997 */
const Jan97: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a); const z = interpolate(f, [0, 120], [0.9, 1.4], clamp);
  return <AbsoluteFill><BalkanMap hl={{Albania: C.red}} cam={{cx: BL.albania[0] - 40, cy: BL.albania[1] - 20, z}}>
    <MapLabel x={BL.albania[0] + 25} y={BL.albania[1] + 30} z={z} text="ALBANIA" at={l(317.0)} size={44} col="#fff" /></BalkanMap>
    <Stamp at={l(318.9)} text="JANUARY 1997" x={1340} y={860} size={110} rot={-5} hold={1} />
    <AbsoluteFill style={{background: '#000', opacity: interpolate(f, [l(320.0), l(320.6)], [0, 0.5], clamp)}} /></AbsoluteFill>; };

export const P3: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: '#000'}}>
    <Fonts />
    <Seg a={A} b={270.7}><Title a={A} /></Seg>
    <Seg a={270.7} b={277.3}><Reel r={0} /><Chip text="SUPPOSE YOU PUT IN $1,000" at={L(270.7)(271.0)} x={90} y={90} size={42} /><Big at={L(270.7)(274.6)} text="40% EVERY MONTH" y={880} size={96} col="#f0b43c" /></Seg>
    <Seg a={277.3} b={283.7}><Sum a={277.3} /></Seg>
    <Seg a={283.7} b={288.1}><Reel r={6.5} /><Chip text="NO FACTORY ✗" at={L(283.7)(284.3)} x={90} y={90} size={44} /><Chip text="NO REAL BUSINESS ✗" at={L(283.7)(285.9)} x={90} y={170} size={44} /></Seg>
    <Seg a={288.1} b={301.1}><Reel r={11.0} /><Chip text="YOUR INTEREST = THE NEXT PERSON'S MONEY" at={L(288.1)(288.5)} x={90} y={90} size={42} /><Lower at={L(288.1)(297.3)} top="IT ONLY WORKS" main="WHILE NEW PEOPLE KEEP JOINING" y={80} /></Seg>
    <Seg a={301.1} b={303.8}><PonziT a={301.1} /></Seg>
    <Seg a={303.8} b={308.0}><Clip src="alb/ai/ponzi1920.mp4" from={0.2} /><Stamp at={L(303.8)(304.1)} text="1920 · USA" x={330} y={170} size={90} rot={-6} /><Chip text="NAMED AFTER CHARLES PONZI, A SWINDLER" at={L(303.8)(305.5)} x={90} y={950} size={40} /></Seg>
    <Seg a={308.0} b={316.8}><Maths a={308.0} /></Seg>
    <Seg a={316.8} b={END}><Jan97 a={316.8} /></Seg>
    <Watermark />
  </AbsoluteFill>;
};
