// Albania Part 4 (VO 320.6 -> 415.9 s): the crash - payments stop, panic, the shut door, anger, Lushnje & Vlore, emergency, depots, boats, foreign force, elections, ~2,000 dead.
// Times below are seconds in the 1.1x master VO. Composition second 0 = VO second A.
import React from 'react';
import {AbsoluteFill, Sequence, interpolate, useCurrentFrame, Easing, OffthreadVideo, staticFile} from 'remotion';
import {Fonts, Stamp, Paper} from '../doc/kit';
import {Watermark, BalkanMap, BL, MapLabel, Counter, Chip, C, NUM, clamp, inn} from './common';
import {IconHouse, IconGold, IconBank} from './scenes';

const A = 320.6, END = 415.9;
export const P4_TOTAL = Math.round((END - A) * 30);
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
const Reel: React.FC<{r: number; src?: string}> = ({r, src = 'alb/reelp4.mp4'}) => <AbsoluteFill style={{background: '#000'}}><OffthreadVideo src={staticFile(src)} startFrom={Math.round(r * 30)} muted style={{width: '100%', height: '100%'}} /></AbsoluteFill>;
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



const Name: React.FC<{t: string; size?: number}> = ({t, size = 56}) => <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: NUM, fontWeight: 700, fontSize: size, letterSpacing: 4, color: C.ink}}>{t}</div>;

/* 1 - November 1996: the first big scheme stops paying */
const Nov96: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a);
  return <Paper dark><Stamp at={l(321.0)} text="NOVEMBER 1996" x={960} y={190} size={100} rot={-4} />
    <Card x={960} y={560} at={l(322.4)} w={760} h={300}><Name t="THE FIRST BIG SCHEME" size={60} /></Card>
    <Stamp at={l(323.6)} text="PAYMENTS STOPPED" x={960} y={760} size={96} rot={-7} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, transparent 40%, rgba(120,0,0,.35))', opacity: inn(f, l(323.6), 10)}} /></Paper>; };

/* 3 - January 1997: the schemes fall one after another (dominoes) */
const Domino: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a);
  const N = ['SUDE', 'XHAFERRI', 'POPULLI', 'GJALLICA', 'MORE…'];
  return <Paper dark><Stamp at={l(329.4)} text="JANUARY 1997" x={420} y={150} size={92} rot={-5} />
    {N.map((n, i) => { const at = l(330.6) + i * 8; const r = interpolate(f, [at, at + 10], [0, 72], {...clamp, easing: Easing.in(Easing.quad)});
      return <div key={n} style={{position: 'absolute', left: 300 + i * 290, top: 360, width: 170, height: 440, transformOrigin: '100% 100%', transform: `rotate(${r}deg)`, background: i === 4 ? '#8a7c66' : '#efe3c8', border: `6px solid ${C.ink}`, borderRadius: 12, boxShadow: '0 20px 40px rgba(0,0,0,.6)'}}>
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', writingMode: 'vertical-rl', transform: 'rotate(180deg)', fontFamily: NUM, fontWeight: 700, fontSize: 56, letterSpacing: 6, color: i === 4 ? '#efe3c8' : C.red}}>{n}</div></div>; })}
    <Big at={l(332.6)} text="COLLAPSE AFTER COLLAPSE" y={900} size={70} col="#ff7a66" /></Paper>; };

/* 5 - over the sad close-up: what Ilir lost */
const Lost: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a); const g = inn(f, l(344.4), 16);
  const items: [React.ReactNode, string, number][] = [[<IconHouse />, 'HIS HOUSE', l(340.0)], [<IconGold />, "MIRA'S JEWELLERY", l(341.3)], [<svg width={200} height={200}><circle cx={100} cy={70} r={42} fill="#f3d6b8" stroke={C.ink} strokeWidth={7} /><path d="M40,190 Q100,100 160,190 Z" fill="#3f9a8c" stroke={C.ink} strokeWidth={7} /></svg>, "ELIRA'S FUTURE", l(342.3)]];
  return <AbsoluteFill>{items.map(([ic, t, at], i) => <div key={t} style={{position: 'absolute', left: 1500, top: 90 + i * 300, opacity: 1 - g * 0.75, filter: `grayscale(${g}) blur(${g * 2}px)`}}>
    <Card x={150} y={130} at={at} w={300} h={260} rot={i % 2 ? 2 : -2}><div style={{position: 'absolute', left: 0, right: 0, top: 10, display: 'flex', justifyContent: 'center', transform: 'scale(.7)'}}>{ic}</div><Label t={t} size={30} /></Card></div>)}
    <Stamp at={l(344.6)} text="GONE" x={1650} y={540} size={120} rot={-10} /></AbsoluteFill>; };


/* 6 - anger on the streets: protest words over the crowd */
const Anger: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a);
  const Plac: React.FC<{t: string; x: number; y: number; at: number; rot: number; size?: number}> = ({t, x, y, at, rot, size = 70}) => { const k = interpolate(f, [at, at + 5], [1.6, 1], {...clamp, easing: Easing.out(Easing.back(2))});
    return f < at ? null : <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${k})`, background: '#fff3d6', border: `8px solid ${C.ink}`, borderRadius: 10, padding: '10px 34px', fontFamily: NUM, fontWeight: 700, fontSize: size, letterSpacing: 4, color: C.red, whiteSpace: 'nowrap', boxShadow: '0 18px 40px rgba(0,0,0,.7)'}}>{t}</div>; };
  return <AbsoluteFill><AbsoluteFill style={{background: 'rgba(0,0,0,.35)'}} />
    <Plac t="DOOR CLOSED" x={470} y={330} at={l(347.1)} rot={-7} />
    <Plac t="THIEVES!" x={1450} y={300} at={l(347.6)} rot={6} size={96} />
    <Plac t="THEY STOLE OUR MONEY" x={800} y={640} at={l(348.1)} rot={-4} />
    <Plac t="GIVE IT BACK!" x={1420} y={870} at={l(348.6)} rot={5} size={86} /></AbsoluteFill>; };

/* 15b - the boat that sank: text only */
const Sank: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a);
  return <AbsoluteFill style={{background: 'linear-gradient(#06121c, #0b2234 60%, #04090f)'}}>
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>{[0, 1, 2, 3].map((i) => <path key={i} d={Array.from({length: 25}, (_, k) => `${k ? 'L' : 'M'}${k * 80},${820 + i * 50 + Math.sin(k * 0.8 + f / 14 + i) * 12}`).join(' ')} fill="none" stroke={`rgba(140,190,220,${0.25 - i * 0.05})`} strokeWidth={3} />)}</svg>
    <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 64, letterSpacing: 10, color: '#9fc3d8', opacity: inn(f, l(392.3), 8)}}>ONE BOAT SANK AT SEA</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center'}}><Counter to={80} at={l(392.6)} d={30} size={240} suffix="+" col="#fff3d6" /></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 590, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 66, letterSpacing: 8, color: '#efe3c8', opacity: inn(f, l(393.4), 8)}}>PEOPLE NEVER REACHED THE SHORE</div></AbsoluteFill>; };

/* 7 - Lushnje and Vlore */
const Unrest: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a);
  const z = interpolate(f, [0, l(354.4), l(356)], [2.0, 2.2, 2.6], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const cy = interpolate(f, [l(354.0), l(355.5)], [BL.lushnje[1], BL.vlora[1] - 10], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const pulse = (at: number) => { const k = ((f - at) % 30) / 30; return f < at ? 0 : 1 - k; };
  const Dot: React.FC<{p: [number, number]; at: number}> = ({p, at}) => <div style={{position: 'absolute', left: p[0] - 14, top: p[1] - 14, width: 28, height: 28, borderRadius: 14, background: C.red, opacity: inn(f, at, 4), boxShadow: `0 0 0 ${12 * (1 - pulse(at))}px rgba(198,42,28,${0.6 * pulse(at)})`}} />;
  return <AbsoluteFill><BalkanMap hl={{Albania: '#d8b48e'}} cam={{cx: BL.lushnje[0] - 30, cy, z}}>
    <Dot p={BL.lushnje} at={l(349.7)} /><Dot p={BL.vlora} at={l(354.6)} />
    <MapLabel x={BL.lushnje[0] + 22} y={BL.lushnje[1] - 4} z={z} text="LUSHNJË" at={l(349.7)} size={36} col="#fff" />
    <MapLabel x={BL.vlora[0] + 22} y={BL.vlora[1] + 6} z={z} text="VLORË" at={l(354.6)} size={36} col="#fff" />
  </BalkanMap>
    <Chip text="A CROWD ATTACKS THE DEPUTY PRIME MINISTER" at={l(350.9)} x={90} y={90} size={40} />
    <Chip text="WHERE PEOPLE HAD INVESTED THE MOST" at={l(356.4)} x={90} y={170} size={40} />
    <Stamp at={l(359.4)} text="REBELLION" x={1400} y={870} size={120} rot={-6} /></AbsoluteFill>; };

/* 8 - March 1997: state of emergency, too late */
const Emerg: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a); const k = inn(f, l(362.2), 8);
  return <Paper dark><Stamp at={l(361.3)} text="MARCH 1997" x={960} y={180} size={96} rot={-4} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 400, height: 220, background: C.red, transform: `scaleX(${k})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 120, letterSpacing: 12, color: '#fff3d6', boxShadow: '0 0 80px rgba(198,42,28,.5)'}}>STATE OF EMERGENCY</div>
    <Stamp at={l(365.6)} text="TOO LATE" x={1350} y={820} size={120} rot={-8} /></Paper>; };

/* 12 - 600,000+ weapons */
const Guns: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a);
  return <Paper dark><div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center'}}><Counter to={600000} at={l(378.3)} d={60} size={230} suffix="+" col="#ff7a66" /></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 600, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 70, letterSpacing: 8, color: '#efe3c8', opacity: inn(f, l(379.4), 8)}}>WEAPONS IN PEOPLE'S HANDS</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 720, textAlign: 'center', fontFamily: NUM, fontSize: 40, letterSpacing: 12, color: '#8a7c66', opacity: inn(f, l(379.4), 8)}}>ESTIMATE</div></Paper>; };

/* 14 - boats to Italy */
const Boats: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a); const z = interpolate(f, [0, 110], [1.6, 1.9], clamp);
  const [vx, vy] = BL.vlora, [bx, by] = BL.brindisi;
  return <AbsoluteFill><BalkanMap hl={{Albania: C.red, Italy: '#d8c48e'}} cam={{cx: (vx + bx) / 2, cy: (vy + by) / 2, z}}>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {[0, 1, 2, 3, 4, 5].map((i) => { const k = ((f - l(385.6)) / 70 + i / 6) % 1; if (f < l(385.6) + i * 6) return null; const x = vx - 10 + (bx - vx + 20) * k, y = vy + (i - 2.5) * 10 + (by - vy) * k - Math.sin(k * Math.PI) * 20;
        return <g key={i} transform={`translate(${x},${y}) scale(${1 / z})`}><path d="M-14,0 L14,0 L9,8 L-9,8 Z" fill="#fff3d6" stroke="#241726" strokeWidth={2} /><rect x={-2} y={-12} width={3} height={12} fill="#241726" /></g>; })}
    </svg>
    <MapLabel x={bx - 40} y={by - 30} z={z} text="ITALY" at={l(386.6)} size={40} />
  </BalkanMap><Chip text="THOUSANDS FLEE TO ITALY BY BOAT" at={l(385.8)} x={90} y={90} size={42} /></AbsoluteFill>; };

/* 16 - Italy-led force */
const Force: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a); const k = interpolate(f, [l(395.9), l(398.6)], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const [ix, iy] = BL.brindisi, [tx, ty] = BL.durres; const z = 2.4;
  const pt = (t: number, o: number) => { const mx = (ix + tx) / 2, my = Math.min(iy, ty) - 40 + o; const u = 1 - t; return [u * u * ix + 2 * u * t * mx + t * t * tx, u * u * (iy + o) + 2 * u * t * my + t * t * (ty + o)]; };
  return <AbsoluteFill><BalkanMap hl={{Albania: C.red, Italy: '#e2c98a'}} cam={{cx: (ix + tx) / 2, cy: (iy + ty) / 2, z}}>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {[-14, 0, 14].map((o, i) => <path key={i} d={`M${ix},${iy + o} Q${(ix + tx) / 2},${Math.min(iy, ty) - 40 + o} ${tx},${ty + o}`} fill="none" stroke="#1f5fc0" strokeWidth={3 / z * 1.4} strokeDasharray={400} strokeDashoffset={400 * (1 - k)} strokeLinecap="round" />)}
      {[-14, 0, 14].map((o, i) => { const [x, y] = pt(Math.max(0, k - i * 0.05), o); return k > 0.02 ? <g key={'s' + i} transform={`translate(${x},${y}) scale(${1 / z})`}><circle r={11} fill="#2f6fd0" stroke="#fff" strokeWidth={3} /><path d="M-6,-1 h12 v6 h-12z" fill="#fff" /></g> : null; })}
    </svg>
    <MapLabel x={ix - 70} y={iy + 30} z={z} text="ITALY" at={l(395.6)} size={44} col="#241726" />
    <MapLabel x={tx + 18} y={ty + 30} z={z} text="ALBANIA" at={l(398.4)} size={44} col="#fff" />
  </BalkanMap>
    <Chip text="APRIL 1997 · ITALY SENDS TROOPS TO ALBANIA" at={l(395.6)} x={90} y={90} size={44} />
    <Chip text="AN ITALY-LED MULTINATIONAL FORCE" at={l(397.0)} x={90} y={170} size={40} />
    <Big at={l(399.9)} text="TO RESTORE ORDER" y={880} size={80} /></AbsoluteFill>; };

/* 17 - June 1997 elections */
const Vote: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a);
  const Row: React.FC<{y: number; t: string; ok: boolean; at: number}> = ({y, t, ok, at}) => { const k = interpolate(f, [at, at + 8], [0, 1], clamp);
    return <div style={{position: 'absolute', left: 1080, top: y, width: 700, height: 150, background: '#efe3c8', border: `6px solid ${C.ink}`, borderRadius: 14, opacity: inn(f, l(402.0), 6), boxShadow: '0 16px 40px rgba(0,0,0,.5)'}}>
      <div style={{position: 'absolute', left: 40, top: 0, bottom: 0, display: 'flex', alignItems: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 60, letterSpacing: 6, color: C.ink}}>{t}</div>
      <div style={{position: 'absolute', right: 30, top: 20, width: 110, height: 110, border: `6px solid ${C.ink}`, borderRadius: 10, background: '#fff'}}>
        <svg width={110} height={110} style={{position: 'absolute', left: -6, top: -6}}>{ok
          ? <path d="M18,58 L45,85 L95,22" fill="none" stroke="#2e9a4a" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={140} strokeDashoffset={140 * (1 - k)} />
          : <g stroke={C.red} strokeWidth={16} strokeLinecap="round"><path d="M22,22 L88,88" strokeDasharray={95} strokeDashoffset={95 * (1 - Math.min(1, k * 2))} /><path d="M88,22 L22,88" strokeDasharray={95} strokeDashoffset={95 * (1 - Math.max(0, k * 2 - 1))} /></g>}</svg></div></div>; };
  return <Paper dark><Stamp at={l(401.7)} text="JUNE 1997" x={420} y={150} size={92} rot={-5} />
    {[0, 1, 2, 3, 4].map((i) => { const at = l(401.9) + i * 14; const k = interpolate(f, [at, at + 12], [0, 1], {...clamp, easing: Easing.in(Easing.quad)});
      return f < at ? null : <div key={i} style={{position: 'absolute', left: 340 + (i % 2) * 30, top: 260 + k * 250, width: 150, height: 190, background: '#f4efe4', border: `5px solid ${C.ink}`, transform: `rotate(${-6 + i * 3}deg)`, opacity: k < 1 ? 1 : 0}}><div style={{margin: '24px 18px', height: 8, background: '#bbb'}} /><div style={{margin: '0 18px', height: 8, width: 70, background: '#bbb'}} /></div>; })}
    <div style={{position: 'absolute', left: 230, top: 470, width: 400, height: 330, background: '#2f6f7a', border: `7px solid ${C.ink}`, borderRadius: 12, opacity: inn(f, l(401.8), 6)}}><div style={{position: 'absolute', left: 120, top: -8, width: 160, height: 16, background: C.ink}} /><Name t="BALLOT BOX" size={46} /></div>
    <div style={{position: 'absolute', left: 230, top: 830, width: 400, textAlign: 'center', fontFamily: NUM, fontSize: 40, letterSpacing: 8, color: '#efe3c8', opacity: inn(f, l(402.2), 8)}}>PEOPLE VOTE</div>
    <Row y={360} t="GOVERNMENT" ok={false} at={l(403.3)} />
    <Row y={560} t="THE PEOPLE" ok at={l(403.9)} />
    <Stamp at={l(404.5)} text="GOVERNMENT LOSES" x={1430} y={880} size={86} rot={-6} /></Paper>; };

/* 18 - about 2,000 dead */
const Dead: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a);
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 60%, #1c1410, #050403 75%)'}}>
    {Array.from({length: 9}, (_, i) => <div key={i} style={{position: 'absolute', left: 560 + i * 100, top: 780, opacity: inn(f, l(406.2) + i * 3, 8)}}>
      <div style={{width: 26, height: 80, background: '#efe3c8', borderRadius: 4}} />
      <div style={{position: 'absolute', left: 5, top: -38 + Math.sin(f / 3 + i) * 2, width: 16, height: 34, borderRadius: '50% 50% 45% 45%', background: 'radial-gradient(#fff6c0, #ff9a2a)', boxShadow: '0 0 30px 10px rgba(255,170,60,.35)'}} /></div>)}
    <div style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center'}}><span style={{fontFamily: NUM, fontSize: 90, color: '#b9a98a', opacity: inn(f, l(406.4), 6)}}>≈ </span><Counter to={2000} at={l(406.4)} d={45} size={210} /></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 520, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 64, letterSpacing: 8, color: '#efe3c8', opacity: inn(f, l(407.4), 8)}}>PEOPLE LOST THEIR LIVES</div></AbsoluteFill>; };

/* 19 - over the night kitchen: one fraud, called 'investment' */
const Fraud: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a); const k = interpolate(f, [l(414.0), l(414.5)], [0, 1], clamp);
  return <AbsoluteFill><AbsoluteFill style={{background: 'linear-gradient(transparent 55%, rgba(0,0,0,.65))'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 820, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 96, letterSpacing: 8, color: '#fff3d6', opacity: inn(f, l(412.9), 8), textShadow: '0 6px 30px rgba(0,0,0,.8)'}}>
      <span style={{position: 'relative'}}>"INVESTMENT"<span style={{position: 'absolute', left: -10, right: -10, top: '52%', height: 12, background: C.red, transform: `scaleX(${k})`, transformOrigin: 'left'}} /></span></div>
    <Stamp at={l(414.6)} text="FRAUD" x={1500} y={760} size={130} rot={-8} hold={1} /></AbsoluteFill>; };

export const P4: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: '#000'}}>
    <Fonts />
    <Seg a={A} b={325.2}><Nov96 a={A} /></Seg>
    <Seg a={325.2} b={329.1}><Clip src="alb/flow/p4_bankdoor.mp4" from={3.0} /><Chip text="PANIC · EVERYONE WANTS THEIR MONEY BACK" at={L(325.2)(325.5)} x={90} y={90} size={42} /></Seg>
    <Seg a={329.1} b={334.2}><Domino a={329.1} /></Seg>
    <Seg a={334.2} b={342.2}><Clip src="alb/flow/p4_knock.mp4" from={0.0} /><Chip text="THAT MORNING, ILIR WAS IN THE LINE TOO" at={L(334.2)(334.5)} x={90} y={90} size={42} /><Big at={L(334.2)(337.3)} text="THE DOOR NEVER OPENED" y={900} size={76} /></Seg>
    <Seg a={342.2} b={347.0}><Clip src="alb/flow/p4_knock2.mp4" from={2.0} rate={0.6} /></Seg>
    <Seg a={339.9} b={347.0}><Lost a={339.9} /></Seg>
    <Seg a={347.0} b={349.4}><Clip src="alb/ai/crowds.mp4" from={1.0} zoom={1.08} /><Anger a={347.0} /><Chip text="ANGER ON THE STREETS" at={L(347)(347.05)} x={90} y={90} size={44} /></Seg>
    <Seg a={349.4} b={361.0}><Unrest a={349.4} /></Seg>
    <Seg a={361.0} b={367.4}><Emerg a={361.0} /></Seg>
    <Seg a={367.4} b={371.1}><Clip src="alb/ai/collapse.mp4" from={0.3} /><Chip text="THE POLICE FLED" at={L(367.4)(367.6)} x={90} y={90} size={44} /><Chip text="SOLDIERS LEFT THEIR UNIFORMS" at={L(367.4)(369.0)} x={90} y={170} size={44} /></Seg>
    <Seg a={371.1} b={374.3}><Clip src="alb/ai/riot.mp4" from={1.6} /><Chip text="ARMY DEPOTS LAY OPEN" at={L(371.1)(371.4)} x={90} y={90} size={44} /></Seg>
    <Seg a={374.3} b={378.0}><Clip src="alb/ai/weapons.mp4" from={0.2} /><Chip text="PEOPLE WALKED OUT WITH GUNS" at={L(374.3)(374.6)} x={90} y={90} size={44} /></Seg>
    <Seg a={378.0} b={382.6}><Guns a={378.0} /></Seg>
    <Seg a={382.6} b={385.3}><Clip src="alb/flow/p4_gov.mp4" from={1.0} /><Big at={L(382.6)(382.9)} text="AS IF NO GOVERNMENT WAS LEFT" y={880} size={70} /></Seg>
    <Seg a={385.3} b={389.0}><Boats a={385.3} /></Seg>
    <Seg a={389.0} b={392.2}><Clip src="alb/flow/boat_people.mp4" from={0.4} /><Chip text="ONE BOAT SANK AT SEA" at={L(389)(389.4)} x={90} y={90} size={44} /></Seg>
    <Seg a={392.2} b={395.4}><Sank a={392.2} /></Seg>
    <Seg a={395.4} b={401.4}><Force a={395.4} /></Seg>
    <Seg a={401.4} b={405.9}><Vote a={401.4} /></Seg>
    <Seg a={405.9} b={410.2}><Dead a={405.9} /></Seg>
    <Seg a={410.2} b={END}><Clip src="alb/flow/signing.mp4" from={0.3} rate={0.8} fx={`grayscale(${interpolate(f, [L(410.2)(412.5), L(410.2)(414.5)], [0, 0.85], clamp)})`} /><Big at={L(410.2)(410.5)} text="ALL BECAUSE OF ONE FRAUD…" y={80} size={72} /><Fraud a={410.2} /></Seg>
    <AbsoluteFill style={{background: '#000', opacity: interpolate(f, [P4_TOTAL - 12, P4_TOTAL], [0, 1], clamp)}} />
    <Watermark />
  </AbsoluteFill>;
};
