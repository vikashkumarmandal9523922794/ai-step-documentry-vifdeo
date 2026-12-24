// Albania Part 2 (VO_1.1x_amplified 123.5 -> 267.1 s): closed country -> Ilir -> 1991 -> dollars -> the companies -> 1996 foundations -> 1.2 bn -> silence + ignored warnings.
// Times below are seconds in the 1.1x master VO. Composition second 0 = VO second A.
import React from 'react';
import {AbsoluteFill, Sequence, interpolate, useCurrentFrame, Easing, OffthreadVideo, staticFile} from 'remotion';
import {Fonts, Stamp, Paper} from '../doc/kit';
import {Watermark, BalkanMap, BL, MapLabel, Counter, Chip, C, NUM, clamp, inn} from './common';
import {BanCard, IconShop, IconBank, IconHouse, IconGold} from './scenes';

const A = 123.5, END = 267.1;
export const P2_TOTAL = Math.round((END - A) * 30);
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
const Reel: React.FC<{r: number; src?: string}> = ({r, src = 'alb/reelp2.mp4'}) => <AbsoluteFill style={{background: '#000'}}><OffthreadVideo src={staticFile(src)} startFrom={Math.round(r * 30)} muted style={{width: '100%', height: '100%'}} /></AbsoluteFill>;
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

/* 1 - no private business, no real banks; shares / interest / investment ? */
const NoBiz: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a);
  const W = ['SHARES', 'INTEREST', 'INVESTMENT'];
  const k = inn(f, l(126.2), 10);
  return <Paper dark>
    <div style={{opacity: 1 - k}}>
      <BanCard x={640} y={520} label="PRIVATE BUSINESS" at={l(123.8)} cross={l(124.5)} icon={<IconShop />} />
      <BanCard x={1280} y={520} label="REAL BANKS" at={l(124.8)} cross={l(125.4)} icon={<IconBank />} />
    </div>
    {W.map((w, i) => <div key={w} style={{position: 'absolute', left: 0, right: 0, top: 230 + i * 170, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 110, letterSpacing: 10, color: '#efe3c8', opacity: inn(f, l(126.4 + i * 0.75), 6), transform: `translateX(${(i - 1) * 60}px)`}}>{w}<span style={{color: C.red}}> ?</span></div>)}
    <Stamp at={l(129.3)} text="NEVER HEARD OF" x={1380} y={930} size={70} rot={-5} />
  </Paper>; };

/* 7 - lakhs left for Italy & Greece, dollars came home */
const Migr: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a);
  const z = interpolate(f, [0, l(161)], [1.05, 1.3], clamp);
  const [ax, ay] = BL.albania, [ix, iy] = BL.italy, [gx, gy] = BL.greece;
  const out = interpolate(f, [l(155.6), l(157.6)], [0, 1], clamp), back = interpolate(f, [l(159.0), l(160.6)], [0, 1], clamp);
  const arc = (x1: number, y1: number, x2: number, y2: number, b: number) => `M${x1},${y1} Q${(x1 + x2) / 2},${Math.min(y1, y2) - b} ${x2},${y2}`;
  return <AbsoluteFill><BalkanMap hl={{Albania: C.red, Italy: '#d8c48e', Greece: '#d8c48e'}} cam={{cx: 1040, cy: 560, z}}>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {[[ix + 60, iy + 40, 120], [gx + 10, gy - 10, 40]].map(([x, y, b], i) => <path key={i} d={arc(ax, ay, x, y, b)} fill="none" stroke="#fff3d6" strokeWidth={7 / z} strokeDasharray={600} strokeDashoffset={600 * (1 - out)} strokeLinecap="round" />)}
      {[[ix + 60, iy + 40, 60], [gx + 10, gy - 10, 10]].map(([x, y, b], i) => <path key={'b' + i} d={arc(x, y, ax, ay + 20, -b)} fill="none" stroke="#7fdc8a" strokeWidth={6 / z} strokeDasharray="14 12" opacity={back} />)}
    </svg>
    <MapLabel x={ax + 25} y={ay + 30} z={z} text="ALBANIA" at={0} size={40} col="#fff" />
    <MapLabel x={ix + 40} y={iy} z={z} text="ITALY" at={l(156.3)} size={50} />
    <MapLabel x={gx + 30} y={gy + 10} z={z} text="GREECE" at={l(157.0)} size={46} />
  </BalkanMap>
    {back > 0 && [0, 1, 2, 3, 4].map((i) => { const t = ((f - l(159.0)) / 40 + i / 5) % 1; return <Dollar key={i} x={960 + (1 - t) * (i % 2 ? -300 : 180)} y={560 + (1 - t) * (i % 2 ? -140 : 170)} s={1.1} o={back * (1 - Math.abs(t - 0.5) * 1.6)} />; })}
    <Chip text="HUNDREDS OF THOUSANDS LEFT TO WORK ABROAD" at={l(155.8)} x={90} y={90} size={40} />
    <Stamp at={l(159.2)} text="$ SENT HOME" x={1450} y={900} size={76} rot={-5} />
  </AbsoluteFill>; };

/* 9 - chapter 2: the companies, 1992 */
const Ch2: React.FC<{a: number}> = ({a}) => { const l = L(a);
  return <Paper dark><Big at={l(167.4)} text="THE COMPANIES" y={330} size={170} /><Stamp at={l(169.9)} text="1992" x={960} y={640} size={130} rot={-6} />
    <Lower at={l(166.9)} top="CHAPTER 2" main="THE MONEY MACHINE" /></Paper>; };

/* 11 - state bank vs companies */
const Rates: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a);
  const Col: React.FC<{x: number; at: number; head: string; sub: string; col: string; hgt: number; ic: React.ReactNode}> = ({x, at, head, sub, col, hgt, ic}) => <div style={{position: 'absolute', left: x, top: 150, width: 620, opacity: inn(f, at, 8)}}>
    <div style={{display: 'flex', justifyContent: 'center', transform: 'scale(.8)'}}>{ic}</div>
    <div style={{textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 64, letterSpacing: 5, color: '#efe3c8'}}>{head}</div>
    <div style={{margin: '24px auto 0', width: 180, height: 330, position: 'relative'}}><div style={{position: 'absolute', bottom: 0, width: '100%', height: hgt * interpolate(f, [at + 6, at + 36], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)}), background: col, borderRadius: 10, boxShadow: `0 0 30px ${col}77`}} /></div>
    <div style={{textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 46, letterSpacing: 3, color: col, marginTop: 14}}>{sub}</div></div>;
  return <Paper dark>
    <Col x={250} at={l(178.4)} head="STATE BANKS" sub="SMALL INTEREST · PER YEAR" col="#8fa3b0" hgt={40} ic={<IconBank />} />
    <Col x={1050} at={l(182.2)} head="THE COMPANIES" sub="INTEREST · EVERY MONTH" col="#f0b43c" hgt={330} ic={<IconShop />} />
  </Paper>; };

/* 12 - VEFA: supermarkets, hotels, petrol pumps */
const Vefa: React.FC<{a: number}> = ({a}) => { const l = L(a);
  return <Paper dark><Big at={l(185.8)} text="VEFA HOLDING" y={60} size={110} col="#f0b43c" />
    <Card x={430} y={560} at={l(188.3)} rot={-3}><Ico><IconShop /></Ico><Label t="SUPERMARKETS" /></Card>
    <Card x={960} y={560} at={l(189.3)} rot={2}><Ico><IconHotel /></Ico><Label t="HOTELS" /></Card>
    <Card x={1490} y={560} at={l(190.3)} rot={-2}><Ico><IconFuel /></Ico><Label t="PETROL PUMPS" /></Card>
    <Stamp at={l(186.6)} text="THE BIGGEST" x={960} y={880} size={76} rot={-4} />
  </Paper>; };

/* 14 - it really paid: monthly payday, on time, in cash */
const Payday: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a);
  const M = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'];
  return <Paper dark><Big at={l(197.4)} text="IT ACTUALLY PAID" y={70} size={100} />
    {M.map((m, i) => { const at = l(200.9) + i * 9; return <div key={m} style={{position: 'absolute', left: 230 + i * 250, top: 330, width: 210, height: 260, background: '#f2ead8', borderRadius: 10, boxShadow: '0 20px 40px rgba(0,0,0,.6)', opacity: inn(f, l(198.4) + i * 4, 6), overflow: 'hidden'}}>
      <div style={{height: 60, background: C.red, color: '#fff', fontFamily: NUM, fontWeight: 700, fontSize: 40, letterSpacing: 6, textAlign: 'center', lineHeight: '60px'}}>{m}</div>
      <div style={{textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 110, color: C.ink, lineHeight: '150px'}}>1</div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 8, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 40, color: '#1b7a3a', opacity: inn(f, at, 4), transform: `scale(${interpolate(f, [at, at + 6], [1.6, 1], clamp)})`}}>✓ PAID</div></div>; })}
    <Stamp at={l(202.5)} text="ON TIME · IN CASH" x={960} y={790} size={84} rot={-4} />
  </Paper>; };

/* 16 - word spreads: neighbourhood -> relatives -> whole village */
const Spread: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a);
  const cx = 6, cy = 3; const N = 13 * 6;
  const T = [l(210.1), l(211.6), l(213.1)];
  return <Paper dark>
    {Array.from({length: N}, (_, i) => { const c = i % 13, r = Math.floor(i / 13); const d = Math.hypot(c - cx, (r - cy) * 1.3);
      const wave = d < 1.6 ? T[0] : d < 3.6 ? T[1] : T[2]; const on = inn(f, wave + d * 2.2, 6);
      return <div key={i} style={{position: 'absolute', left: 150 + c * 135, top: 210 + r * 110, transform: 'scale(.34)', transformOrigin: '0 0', filter: on > 0.5 ? 'none' : 'grayscale(1) brightness(.45)'}}><IconHouse /></div>; })}
    <Chip text="NEIGHBOURS" at={T[0]} x={90} y={90} size={40} /><Chip text="RELATIVES" at={T[1]} x={420} y={90} size={40} /><Chip text="THE WHOLE VILLAGE" at={T[2]} x={720} y={90} size={40} />
  </Paper>; };

/* 17 - 1996: Sude, Xhaferri, Populli; 30% 40% ... 50% a month */
const Found: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a);
  const R = [['30%', l(222.0)], ['40%', l(223.1)], ['50%', l(225.6)]] as const;
  return <Paper dark><Stamp at={l(215.7)} text="1996" x={300} y={150} size={110} rot={-6} />
    <Big at={l(216.4)} text="NEW 'FOUNDATIONS'" y={80} size={84} col="#efe3c8" />
    {[['SUDE', l(218.7), 470], ['XHAFERRI', l(219.6), 960], ['POPULLI', l(220.6), 1450]].map(([n, at, x]) => <Card key={n as string} x={x as number} y={420} at={at as number} w={430} h={220} rot={0}>
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 70, letterSpacing: 5, color: C.ink}}>{n}</div></Card>)}
    <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center', gap: 90}}>
      {R.map(([r, at], i) => <div key={r} style={{fontFamily: NUM, fontWeight: 700, fontSize: i === 2 ? 210 : 150, color: i === 2 ? C.red : '#f0b43c', opacity: inn(f, at, 5), transform: `scale(${interpolate(f, [at, at + 8], [1.4, 1], clamp)})`, textShadow: '0 8px 30px rgba(0,0,0,.6)'}}>{r}</div>)}
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 920, textAlign: 'center', fontFamily: NUM, fontSize: 48, letterSpacing: 14, color: '#b9a98a', opacity: inn(f, l(222.4), 8)}}>EVERY MONTH</div>
  </Paper>; };

/* 19b - house mortgaged, jewellery sold -> into one foundation */
const Pledge: React.FC<{a: number}> = ({a}) => { const l = L(a);
  return <Paper dark>
    <Card x={560} y={480} at={l(234.6)} rot={-3}><Ico><IconHouse /></Ico><Label t="THE HOUSE" /></Card>
    <Card x={1360} y={480} at={l(235.8)} rot={3}><Ico><IconGold /></Ico><Label t="MIRA'S JEWELLERY" size={40} /></Card>
    <Stamp at={l(235.3)} text="MORTGAGED" x={560} y={740} size={66} rot={-6} /><Stamp at={l(236.6)} text="SOLD" x={1360} y={740} size={80} rot={5} />
    <Lower at={l(232.1)} top="THE DECISION" main="ILIR & MIRA" x={90} y={70} />
  </Paper>; };

/* 21 - $1.2 billion = about half of the country's yearly income */
const Billion: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a); const k = interpolate(f, [l(251.2), l(253.2)], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  return <Paper dark><div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center'}}><Counter to={1200000000} at={l(247.0)} d={60} size={150} prefix="$" /></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', fontFamily: NUM, fontSize: 52, letterSpacing: 12, color: '#b9a98a', opacity: inn(f, l(248.6), 8)}}>≈ 1.2 BILLION DOLLARS</div>
    <div style={{position: 'absolute', left: 360, top: 600, width: 1200, height: 110, border: '6px solid #efe3c8', borderRadius: 14, opacity: inn(f, l(250.9), 8)}}>
      <div style={{width: `${50 * k}%`, height: '100%', background: C.red}} /><div style={{position: 'absolute', left: '50%', top: -20, bottom: -20, borderLeft: '4px dashed #efe3c8'}} /></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 60, letterSpacing: 5, color: '#fff3d6', opacity: inn(f, l(252.2), 8)}}>≈ HALF OF ALBANIA'S YEARLY INCOME (GDP)</div>
  </Paper>; };

/* 22 - government silent; companies <-> politicians ? */
const Silent: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a); const k = interpolate(f, [l(258.4), l(259.6)], [0, 1], clamp);
  return <Paper dark>
    <Card x={960} y={420} at={l(255.4)} w={520} h={440}><Ico><IconGov /></Ico><Label t="GOVERNMENT" /></Card>
    <Stamp at={l(256.4)} text="SILENT" x={960} y={700} size={100} rot={-6} />
    <div style={{opacity: inn(f, l(258.0), 8)}}>
      <Card x={300} y={880} at={l(258.0)} w={420} h={130}><div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 52, color: C.ink}}>COMPANIES</div></Card>
      <Card x={1620} y={880} at={l(258.3)} w={420} h={130}><div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 52, color: C.ink}}>POLITICIANS</div></Card>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><path d={`M510,880 Q960,${880 + 90} 1410,880`} fill="none" stroke={C.red} strokeWidth={8} strokeDasharray={1000} strokeDashoffset={1000 * (1 - k)} /></svg>
      <div style={{position: 'absolute', left: 930, top: 880, fontFamily: NUM, fontWeight: 700, fontSize: 110, color: C.red, opacity: inn(f, l(259.8), 5)}}>?</div>
    </div>
  </Paper>; };

/* 23 - IMF & World Bank warned; ignored */
const Warn: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const l = L(a);
  return <Paper dark>
    <div style={{position: 'absolute', left: 560, top: 110, width: 800, height: 860, background: '#f4efe4', boxShadow: '0 30px 80px rgba(0,0,0,.7)', transform: 'rotate(-2deg)', padding: '60px 70px', opacity: inn(f, l(262.2), 8)}}>
      <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 40, letterSpacing: 6, color: '#555'}}>IMF · WORLD BANK</div>
      <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 96, letterSpacing: 6, color: C.red, marginTop: 30}}>WARNING</div>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <div key={i} style={{height: 18, width: `${[92, 85, 96, 70, 88, 60, 80][i]}%`, background: '#cfc6b4', marginTop: 34, opacity: inn(f, l(262.6) + i * 3, 4)}} />)}
      <div style={{fontFamily: '"Courier New", monospace', fontSize: 34, color: '#333', marginTop: 40, opacity: inn(f, l(263.4), 8)}}>"These schemes are dangerous."</div>
    </div>
    <Stamp at={l(265.2)} text="IGNORED" x={960} y={620} size={170} rot={-12} />
  </Paper>; };

export const P2: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: '#000'}}>
    <Fonts />
    <Seg a={A} b={131.3}><NoBiz a={A} /></Seg>
    <Seg a={131.3} b={135.4}><Reel r={0} /><Lower at={L(131.3)(131.6)} top="THIS IS" main="ILIR" /><Chip text="STATE FACTORY WORKER" at={L(131.3)(133.3)} x={1280} y={90} size={40} /></Seg>
    <Seg a={135.4} b={141.0}><Reel r={4.4} /><Chip text="MIRA · WIFE" at={L(135.4)(135.7)} x={1180} y={90} size={40} /><Chip text="ELIRA · DAUGHTER" at={L(135.4)(137.2)} x={760} y={170} size={40} /><Big at={L(135.4)(138.5)} text="A SIMPLE LIFE. A SECURE ONE." y={900} size={62} /></Seg>
    <Seg a={141.0} b={148.3}><Reel r={10.3} /><Stamp at={L(141)(141.6)} text="REMEMBER THIS NAME" x={1340} y={200} size={66} rot={-5} hold={1} /><Lower at={L(141)(142.0)} top="OUR STORY'S" main="ILIR" /><Dark at={L(141)(146.6)} o={0.35} /></Seg>
    <Seg a={148.3} b={151.9}><Clip src="alb/ai/statue.mp4" from={0.4} /><Stamp at={L(148.3)(148.7)} text="1991" x={330} y={180} size={120} rot={-6} /><Chip text="COMMUNISM FALLS · BORDERS OPEN" at={L(148.3)(149.9)} x={90} y={960} size={40} /></Seg>
    <Seg a={151.9} b={155.1}><Reel r={17.6} /><Chip text="FACTORIES SHUT · ILIR LOSES HIS JOB" at={L(151.9)(153.2)} x={90} y={90} size={42} /></Seg>
    <Seg a={155.1} b={161.0}><Migr a={155.1} /></Seg>
    <Seg a={161.0} b={166.7}><Reel r={21.2} /><Chip text="FIRST TIME: US DOLLARS AT HOME" at={L(161)(161.3)} x={90} y={90} size={42} /><Bubble at={L(161)(164.0)} text="WHERE DO WE KEEP THIS MONEY?" x={560} y={120} w={800} size={52} /></Seg>
    <Seg a={166.7} b={172.7}><Ch2 a={166.7} /></Seg>
    <Seg a={172.7} b={178.2}><Reel r={27.0} /><Bubble at={L(172.7)(173.2)} text="KEEP YOUR MONEY WITH US…" x={360} y={90} w={760} size={52} tail="l" /><Bubble at={L(172.7)(175.9)} text="…INTEREST EVERY MONTH!" x={720} y={250} w={720} size={56} tail="l" /></Seg>
    <Seg a={178.2} b={185.6}><Rates a={178.2} /></Seg>
    <Seg a={185.6} b={192.1}><Vefa a={185.6} /></Seg>
    <Seg a={192.1} b={197.2}><Reel r={32.5} /><Bubble at={L(192.1)(192.4)} text="SUCH A BIG BUSINESS…" x={230} y={70} w={680} size={52} tail="r" /><Bubble at={L(192.1)(194.0)} text="HOW CAN IT EVER FAIL?" x={760} y={210} w={700} size={56} tail="l" /></Seg>
    <Seg a={197.2} b={204.3}><Clip src="alb/flow/payout.mp4" from={0.1} /><Chip text="IT ACTUALLY PAID" at={L(197.2)(199.2)} x={90} y={90} size={42} /><Stamp at={L(197.2)(202.2)} text="EVERY MONTH · ON TIME · IN CASH" x={960} y={930} size={62} rot={-3} /></Seg>
    <Seg a={204.3} b={209.9}><Reel r={37.8} /><Chip text="ILIR'S NEIGHBOUR" at={L(204.3)(204.6)} x={90} y={90} size={40} /></Seg>
    <Seg a={209.9} b={215.1}><Spread a={209.9} /></Seg>
    <Seg a={215.1} b={228.0}><Found a={215.1} /></Seg>
    <Seg a={228.0} b={231.9}><Reel r={0} src="alb/reel14.mp4" /><Big at={L(228)(228.4)} text="50%" y={70} size={170} /><Stamp at={L(228)(229.6)} text="EVERY MONTH" x={960} y={330} size={74} rot={-5} /></Seg>
    <Seg a={231.9} b={238.0}><Clip src="alb/flow/signing.mp4" from={0.3} /><Lower at={L(231.9)(232.1)} top="THE DECISION" main="ILIR & MIRA" x={90} y={70} /><Stamp at={L(231.9)(234.7)} text="HOUSE: MORTGAGED" x={1450} y={170} size={64} rot={-5} /><Stamp at={L(231.9)(236.7)} text="JEWELLERY: SOLD" x={1450} y={300} size={64} rot={4} /></Seg>
    <Seg a={238.0} b={240.4}><Clip src="alb/flow/receipt.mp4" from={0.2} /><Chip text="EVERYTHING INTO ONE FOUNDATION" at={L(238)(238.2)} x={90} y={90} size={42} /></Seg>
    <Seg a={240.4} b={246.4}><Clip src="alb/ai/crowds.mp4" from={0.2} /><Big at={L(240.4)(241.0)} text="THEY WERE NOT ALONE" y={70} size={80} /><Big at={L(240.4)(243.2)} text="≈ 2 OUT OF 3 ALBANIANS" y={880} size={84} col="#f0b43c" /></Seg>
    <Seg a={246.4} b={255.2}><Billion a={246.4} /></Seg>
    <Seg a={255.2} b={262.0}><Silent a={255.2} /></Seg>
    <Seg a={262.0} b={END}><Warn a={262.0} /></Seg>
    <AbsoluteFill style={{background: '#000', opacity: interpolate(f, [P2_TOTAL - 12, P2_TOTAL], [0, 1], clamp)}} />
    <Watermark />
  </AbsoluteFill>;
};
