// Shared 2D documentary kit for the TIJORI Germany video (16:9, 1920x1080): paper/ink/red style.
import React from 'react';
import {AbsoluteFill, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Img, Easing} from 'remotion';
import EU from './europe.json';
import {GRUNGE} from './grunge';

export const C = {paper: '#efe3c8', paper2: '#e4d3ad', ink: '#1d1714', red: '#b2391f', gold: '#c9962e', dark: '#120f0d', green: '#3f6a4a', blue: '#2f4f6a'};
export const HI = '"Mukta", sans-serif';
export const NUM = '"Oswald", sans-serif';
export const TYPE = '"SpecialElite", monospace';

export const Fonts: React.FC = () => (
  <style>{`
@font-face{font-family:Mukta;font-weight:800;src:url(${staticFile('fonts/Mukta-ExtraBold.ttf')})}
@font-face{font-family:Mukta;font-weight:600;src:url(${staticFile('fonts/Mukta-SemiBold.ttf')})}
@font-face{font-family:Oswald;font-weight:200 700;src:url(${staticFile('fonts/Oswald.ttf')})}
@font-face{font-family:SpecialElite;src:url(${staticFile('fonts/SpecialElite.ttf')})}`}</style>
);

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const fade = (f: number, a: number, b: number) => interpolate(f, [a, a + 8, b - 8, b], [0, 1, 1, 0], clamp);
export const inn = (f: number, a: number, d = 10) => interpolate(f, [a, a + d], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
export const useSpr = (at: number, damping = 12) => { const f = useCurrentFrame(), {fps} = useVideoConfig(); return spring({frame: f - at, fps, config: {damping, mass: 0.7}}); };

/** paper background with vignette + film grain + slow drift */
export const Paper: React.FC<{dark?: boolean; children?: React.ReactNode}> = ({dark, children}) => {
  const f = useCurrentFrame();
  const n = (f * 7919) % 1000;
  return (
    <AbsoluteFill style={{background: dark ? `radial-gradient(ellipse at 50% 45%, #2a211b 0%, ${C.dark} 75%)` : `radial-gradient(ellipse at 50% 45%, ${C.paper} 0%, ${C.paper2} 70%, #c8b48a 100%)`}}>
      {children}
      <Img src={staticFile(`tex/grain${Math.floor(f / 3) % 4}.png`)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: dark ? 0.35 : 0.5, pointerEvents: 'none'}} />
      <AbsoluteFill style={{pointerEvents: 'none', boxShadow: 'inset 0 0 260px rgba(0,0,0,.55)'}} />
    </AbsoluteFill>
  );
};

export const Title: React.FC<{children: React.ReactNode; at: number; size?: number; color?: string; y?: number; x?: number; w?: number; align?: 'center' | 'left'; font?: string; out?: number}> =
  ({children, at, size = 84, color = C.ink, y = 0, x = 0, w = 1920, align = 'center', font = HI, out}) => {
    const f = useCurrentFrame(); const s = useSpr(at, 14);
    const o = Math.min(inn(f, at, 8), out ? interpolate(f, [out - 8, out], [1, 0], clamp) : 1);
    return <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align, fontFamily: font, fontWeight: 800, fontSize: size, color, lineHeight: 1.15,
      opacity: o, transform: `translateY(${(1 - s) * 40}px)`}}>{children}</div>;
  };

/** rubber stamp (thappa): drops from above, slams with a thud, ink bleed + grunge texture, glow flash, ink specks */
export const STAMP_SHAKE = 9;
export const Stamp: React.FC<{at: number; text: string; x: number; y: number; rot?: number; size?: number; color?: string; hold?: number}> = ({at, text, x, y, rot = -8, size = 110, color = C.red, hold = 0}) => {
  const f = useCurrentFrame(); if (f < at - 6) return null;
  const d = f - at;                                    // impact at d = 0
  const k = d < 0 ? interpolate(d, [-6, 0], [2.6, 1], {easing: Easing.in(Easing.quad)}) : 1 - 0.06 * Math.exp(-d / 2) * Math.cos(d * 1.6);
  const o = d < 0 ? interpolate(d, [-6, -1], [0, 0.5], clamp) : 0.93;
  const glow = d < 0 ? 0 : Math.max(Math.exp(-d / 5), hold * (0.75 + 0.25 * Math.sin(d * 0.18)));
  const bleed = interpolate(d, [0, 10], [0, 1.2], clamp);
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${k})`, opacity: o}}>
    <div style={{position: 'absolute', inset: -40, borderRadius: 30, background: `radial-gradient(ellipse, ${color}77 0%, ${color}22 45%, transparent 72%)`, opacity: glow}} />
    <div style={{position: 'relative', border: `${size * 0.09}px solid ${color}`, borderRadius: 16, padding: `${size * 0.08}px ${size * 0.32}px`, color, fontFamily: NUM, fontWeight: 700, fontSize: size,
      letterSpacing: 6, whiteSpace: 'nowrap', lineHeight: 1.05, 
      WebkitMaskImage: `url(${GRUNGE})`, WebkitMaskSize: '100% 100%', maskImage: `url(${GRUNGE})`, maskSize: '100% 100%',
      boxShadow: `0 0 ${30 * glow}px ${color}, inset 0 0 ${18 * glow}px ${color}`, textShadow: `0 0 ${16 * glow}px ${color}`}}>{text}</div>
    {d >= 0 && Array.from({length: 10}).map((_, i) => { const a = i * 2.39, r = size * (1.4 + (i % 3) * 0.35) * Math.min(1, d / 4 + 0.6);
      return <div key={i} style={{position: 'absolute', left: '50%', top: '50%', width: 6 + (i % 4) * 4, height: 6 + (i % 4) * 4, borderRadius: '50%', background: color, opacity: 0.85 * Math.max(0.5, 1 - d / 40),
        transform: `translate(${Math.cos(a) * r * 1.6}px, ${Math.sin(a) * r * 0.7}px)`}} />; })}
  </div>;
};
/** whole-frame camera shake after each impact frame in `ats` */
export const Shake: React.FC<{ats: number[]; children: React.ReactNode}> = ({ats, children}) => {
  const f = useCurrentFrame(); let dx = 0, dy = 0;
  for (const a of ats) { const d = f - a; if (d >= 0 && d < 12) { const e = Math.exp(-d / 3) * STAMP_SHAKE; dx += Math.sin(d * 2.7 + a) * e; dy += Math.cos(d * 3.3 + a) * e; } }
  return <AbsoluteFill style={{transform: `translate(${Math.round(dx)}px, ${Math.round(dy)}px)`}}>{children}</AbsoluteFill>;
};

/** a 1920s-style banknote drawn in CSS */
export const Note: React.FC<{v?: string; w?: number; col?: string; style?: React.CSSProperties}> = ({v = '1,000,000', w = 300, col = '#7d8a5a', style}) => (
  <div style={{width: w, height: w * 0.5, background: `linear-gradient(135deg, ${col} 0%, #d8cfa8 45%, ${col} 100%)`, border: `${w * 0.012}px solid #3a3424`, borderRadius: w * 0.02,
    boxShadow: '0 6px 14px rgba(0,0,0,.35)', position: 'relative', overflow: 'hidden', ...style}}>
    <div style={{position: 'absolute', inset: w * 0.03, border: `${w * 0.006}px dashed #3a3424`, borderRadius: w * 0.015}} />
    <div style={{position: 'absolute', top: w * 0.05, width: '100%', textAlign: 'center', fontFamily: NUM, fontWeight: 600, fontSize: w * 0.06, color: '#2a2418', letterSpacing: 2}}>REICHSBANKNOTE</div>
    <div style={{position: 'absolute', top: w * 0.15, width: '100%', textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: w * 0.13, color: '#2a2418'}}>{v}</div>
    <div style={{position: 'absolute', bottom: w * 0.06, width: '100%', textAlign: 'center', fontFamily: NUM, fontWeight: 500, fontSize: w * 0.07, color: '#2a2418', letterSpacing: 4}}>MARK</div>
    <div style={{position: 'absolute', left: w * 0.06, top: w * 0.14, width: w * 0.16, height: w * 0.16, borderRadius: '50%', border: `${w * 0.008}px solid #3a3424`, background: 'rgba(58,52,36,.15)'}} />
  </div>
);

/** Ken-Burns archival photo with caption + credit */
export const Photo: React.FC<{src: string; from: number; dur: number; caption: string; credit: string; z0?: number; z1?: number; x0?: number; x1?: number}> = ({src, from, dur, caption, credit, z0 = 1.05, z1 = 1.18, x0 = 0, x1 = -30}) => {
  const f = useCurrentFrame(); const t = interpolate(f, [from, from + dur], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: '#0d0b0a'}}>
      <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'sepia(.35) contrast(1.08)', transform: `scale(${z0 + (z1 - z0) * t}) translateX(${x0 + (x1 - x0) * t}px)`}} />
      <AbsoluteFill style={{boxShadow: 'inset 0 0 220px rgba(0,0,0,.75)'}} />
      <div style={{position: 'absolute', left: 70, bottom: 120, background: C.red, color: '#fff', fontFamily: HI, fontWeight: 800, fontSize: 30, padding: '4px 18px', letterSpacing: 1, opacity: inn(f, from + 6)}}>असली तस्वीर</div>
      <div style={{position: 'absolute', left: 70, bottom: 52, color: '#fff', fontFamily: HI, fontWeight: 800, fontSize: 52, textShadow: '0 3px 10px #000', opacity: inn(f, from + 10)}}>{caption}</div>
      <div style={{position: 'absolute', right: 30, bottom: 16, color: 'rgba(255,255,255,.75)', fontFamily: HI, fontWeight: 600, fontSize: 20}}>{credit}</div>
    </AbsoluteFill>
  );
};

/** Europe map; highlight map id->colour; camera {cx, cy, z} in map px */
export const EuropeMap: React.FC<{hl: Record<string, string>; cam: {cx: number; cy: number; z: number}; children?: React.ReactNode; dim?: number}> = ({hl, cam, children, dim = 1}) => (
  <AbsoluteFill style={{background: '#9fb3b0'}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '0 0', transform: `translate(${960 - cam.cx * cam.z}px, ${540 - cam.cy * cam.z}px) scale(${cam.z})`}}>
      <svg width={1920} height={1080} style={{overflow: 'visible'}}>
        <defs><pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="rgba(0,0,0,.08)" strokeWidth="3" /></pattern></defs>
        {(EU as any).paths.map((p: any, i: number) => <path key={i} d={p.d} fill={hl[p.id] ?? C.paper} stroke={C.ink} strokeWidth={1.6 / cam.z} strokeLinejoin="round" opacity={hl[p.id] ? 1 : dim} />)}
        {(EU as any).paths.map((p: any, i: number) => <path key={'h' + i} d={p.d} fill="url(#hatch)" />)}
      </svg>
      {children}
    </div>
    <AbsoluteFill style={{boxShadow: 'inset 0 0 240px rgba(30,20,10,.6)', pointerEvents: 'none'}} />
  </AbsoluteFill>
);
export const LBL = (EU as any).labels as Record<string, [number, number]>;

export const Pin: React.FC<{at: number; x: number; y: number; label: string; z?: number; col?: string}> = ({at, x, y, label, z = 1, col = C.red}) => {
  const f = useCurrentFrame(); if (f < at) return null; const s = interpolate(f, [at, at + 8], [0, 1], {...clamp, easing: Easing.out(Easing.back(2))});
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${s / z})`}}>
    <div style={{width: 26, height: 26, borderRadius: '50%', background: col, border: '4px solid #fff', boxShadow: '0 0 0 3px ' + C.ink}} />
    <div style={{position: 'absolute', left: 36, top: -14, whiteSpace: 'nowrap', fontFamily: HI, fontWeight: 800, fontSize: 40, color: C.ink, textShadow: '0 0 6px #fff, 0 0 12px #fff'}}>{label}</div>
  </div>;
};
