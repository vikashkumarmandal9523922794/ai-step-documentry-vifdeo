// Shared pieces for the TIJORI Albania 1997 video (16:9). Time base = EDITED voice track (audio/vo_edit.wav).
import React from 'react';
import {AbsoluteFill, Sequence, interpolate, staticFile, useCurrentFrame, Img, Easing, OffthreadVideo} from 'remotion';
import {C, HI, NUM, clamp, inn} from '../doc/kit';
import EDL from './edl.json';
import BK from './balkans.json';

type Block = {kind: string; out: number; a: number; b: number; gap_after?: number};
const VB = (EDL as any).blocks.filter((b: Block) => b.kind === 'vo') as Block[];
/** source VO second -> edited (output) second */
export const E = (s: number) => {
  for (const b of VB) { if (s < b.a) return b.out; if (s <= b.b + 1e-6) return b.out + (s - b.a); }  // removed gap -> next block
  return VB[VB.length - 1].out + (s - VB[VB.length - 1].a);
};
export const TR = (EDL as any).blocks.filter((b: Block) => b.kind === 'trailer') as Block[];
export const NEWL = (EDL as any).blocks.filter((b: Block) => b.kind === 'new') as (Block & {name: string})[];
export const TITLE_AT: number = (EDL as any).title_at;

/** sequence between two OUTPUT seconds, relative to the part start p0 */
export const mkSeg = (p0: number) => ({a, b, children}: {a: number; b: number; children: React.ReactNode}) => {
  const from = Math.round((a - p0) * 30), to = Math.round((b - p0) * 30);
  return <Sequence from={from} durationInFrames={Math.max(1, to - from)}>{children}</Sequence>;
};
/** local frame inside a segment that starts at output second a */
export const Lf = (a: number) => (o: number) => Math.round((o - a) * 30);

export const Watermark: React.FC = () => (
  <div style={{position: 'absolute', top: 26, left: 0, right: 0, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 38, letterSpacing: 14, color: '#fff',
    opacity: 0.5, mixBlendMode: 'soft-light', textShadow: '0 0 2px rgba(0,0,0,.3)'}}>TIJORI</div>
);

/** dark cinematic background: blurred photo (optional) + gradient + grain + vignette */
export const Bg: React.FC<{src?: string; tint?: string; children?: React.ReactNode; blur?: number; o?: number}> = ({src, tint = '#0d0b0a', children, blur = 18, o = 0.45}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 40%, #2a221d 0%, ${tint} 80%)`}}>
    {src && <Img src={staticFile(src)} style={{position: 'absolute', inset: -60, width: 2040, height: 1200, objectFit: 'cover', filter: `blur(${blur}px) sepia(.4) brightness(.55)`, opacity: o,
      transform: `scale(${1.05 + f * 0.0002})`}} />}
    {children}
    <Img src={staticFile(`tex/grain${Math.floor(f / 3) % 4}.png`)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.3, pointerEvents: 'none'}} />
    <AbsoluteFill style={{pointerEvents: 'none', boxShadow: 'inset 0 0 280px rgba(0,0,0,.75)'}} />
  </AbsoluteFill>;
};

/** real photo in a white print border with drop shadow; slow Ken Burns; credit line + red tag */
export const Framed: React.FC<{src: string; w: number; h: number; x?: number; y?: number; rot?: number; at?: number; dur?: number; caption?: string; credit?: string; tag?: string; z0?: number; z1?: number; filter?: string; children?: React.ReactNode}> =
  ({src, w, h, x = 960, y = 520, rot = -1.5, at = 0, dur = 300, caption, credit, tag = 'REAL PHOTO', z0 = 1.02, z1 = 1.14, filter = 'sepia(.25) contrast(1.08)', children}) => {
    const f = useCurrentFrame(); const s = interpolate(f, [at, at + 12], [0.85, 1], {...clamp, easing: Easing.out(Easing.back(1.3))}); const t = interpolate(f, [at, at + dur], [0, 1], clamp);
    return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`, opacity: inn(f, at, 8)}}>
      <div style={{background: '#f4efe4', padding: 18, paddingBottom: caption ? 74 : 18, boxShadow: '0 30px 70px rgba(0,0,0,.7), 0 0 0 2px rgba(0,0,0,.25)'}}>
        <div style={{width: w, height: h, overflow: 'hidden', position: 'relative', background: '#111'}}>
          <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', filter, transform: `scale(${z0 + (z1 - z0) * t})`}} />
          {children}
        </div>
        {caption && <div style={{position: 'absolute', left: 0, right: 0, bottom: 14, textAlign: 'center', fontFamily: HI, fontWeight: 800, fontSize: 38, color: C.ink}}>{caption}</div>}
      </div>
      {tag && <div style={{position: 'absolute', left: -12, top: -18, background: C.red, color: '#fff', fontFamily: NUM, fontWeight: 700, fontSize: 26, letterSpacing: 3, padding: '3px 14px', transform: 'rotate(-3deg)', boxShadow: '0 6px 14px rgba(0,0,0,.5)'}}>{tag}</div>}
      {credit && <div style={{position: 'absolute', right: 0, bottom: -34, color: 'rgba(255,255,255,.7)', fontFamily: NUM, fontSize: 19, letterSpacing: 1, whiteSpace: 'nowrap'}}>{credit}</div>}
    </div>;
  };

/** Silhouette person (feet at x,y; height h). mode: walk | stand | fist | sign | flee | carry. Limbs move with the frame. */
export const Person: React.FC<{x: number; y: number; h: number; ph?: number; mode?: string; col?: string; speed?: number; sign?: string; dir?: 1 | -1; child?: boolean; skirt?: boolean; cap?: boolean}> =
  ({x, y, h, ph = 0, mode = 'stand', col = '#15110e', speed = 1, sign, dir = 1, child, skirt, cap}) => {
    const f = useCurrentFrame(); const t = f / 30 * speed * 2 * Math.PI * (mode === 'flee' ? 1.6 : 0.9) + ph;
    const u = h / 100; const sw = 7 * u;
    const walk = mode === 'walk' || mode === 'flee' || mode === 'carry';
    const legA = walk ? Math.sin(t) * (mode === 'flee' ? 34 : 24) : 3, legB = -legA;
    const bob = walk ? Math.abs(Math.cos(t)) * 2.2 * u : (mode === 'fist' ? Math.max(0, Math.sin(t * 1.2)) * 1.5 * u : Math.sin(t * 0.3) * 0.5 * u);
    const hipY = -46 * u - bob, shY = -78 * u - bob, headY = -89 * u - bob;
    const lean = (mode === 'flee' ? 10 : walk ? 4 : 0) * dir;
    const seg = (x0: number, y0: number, a1: number, l1: number, a2: number, l2: number) => {
      const r1 = a1 * Math.PI / 180, x1 = x0 + Math.sin(r1) * l1, y1 = y0 + Math.cos(r1) * l1;
      const r2 = (a1 + a2) * Math.PI / 180; return `M${x0},${y0} L${x1},${y1} L${x1 + Math.sin(r2) * l2},${y1 + Math.cos(r2) * l2}`;
    };
    let armA: [number, number], armB: [number, number];
    if (mode === 'fist') { const up = 160 + Math.sin(t * 1.2) * 18; armA = [up, 20]; armB = [-20 + Math.sin(t * 0.7) * 6, -10]; }
    else if (mode === 'sign') { const up = 172 + Math.sin(t * 0.8) * 6; armA = [up, 6]; armB = [-up, -6]; }
    else if (mode === 'carry') { armA = [-60, -40]; armB = [-50, -50]; }
    else if (walk) { armA = [-legA * 0.9, -14]; armB = [legA * 0.9, -14]; }
    else { armA = [8 + Math.sin(t * 0.4) * 3, -6]; armB = [-8 - Math.sin(t * 0.4) * 3, 6]; }
    const sx = h * 0.6;
    return <svg style={{position: 'absolute', left: x - sx, top: y - h * 1.25, overflow: 'visible'}} width={sx * 2} height={h * 1.3} viewBox={`${-sx} ${-h * 1.25} ${sx * 2} ${h * 1.3}`}>
      <g transform={`scale(${dir},1) rotate(${lean})`} stroke={col} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d={seg(-5 * u, hipY, legA, 24 * u, walk && Math.sin(t) < 0 ? 0 : -18, 23 * u)} strokeWidth={sw * 1.15} />
        <path d={seg(5 * u, hipY, legB, 24 * u, walk && Math.sin(t) > 0 ? 0 : -18, 23 * u)} strokeWidth={sw * 1.15} />
        <path d={`M${-12 * u},${shY - 1 * u} Q0,${shY - 5 * u} ${12 * u},${shY - 1 * u} L${9 * u},${hipY + (skirt ? 18 : 4) * u} L${-9 * u},${hipY + (skirt ? 18 : 4) * u} Z`} fill={col} stroke={col} strokeWidth={sw * 0.5} />
        {skirt && <path d={`M${-9 * u},${hipY - 4 * u} L${9 * u},${hipY - 4 * u} L${15 * u},${hipY + 30 * u} L${-15 * u},${hipY + 30 * u} Z`} fill={col} stroke="none" />}
        <path d={`M0,${shY - 3 * u} L0,${headY + 6 * u}`} strokeWidth={sw * 0.9} />
        <path d={seg(-9 * u, shY + 2 * u, armA[0], 17 * u, armA[1], 16 * u)} strokeWidth={sw * 0.85} />
        <path d={seg(9 * u, shY + 2 * u, armB[0], 17 * u, armB[1], 16 * u)} strokeWidth={sw * 0.85} />
        <circle cx={0} cy={headY} r={9.5 * u} fill={col} stroke="none" />
        {cap && <path d={`M${-11 * u},${headY - 3 * u} Q0,${headY - 17 * u} ${11 * u},${headY - 3 * u} L${16 * u},${headY - 1 * u} Z`} fill={col} stroke="none" />}
        {mode === 'sign' && <g stroke="none"><rect x={-33 * u} y={headY - 52 * u} width={66 * u} height={30 * u} fill="#e9dcc0" /><rect x={-1.5 * u} y={headY - 22 * u} width={3 * u} height={22 * u} fill={col} />
          {sign && <text x={0} y={headY - 31 * u} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={11 * u} fill={C.red} transform={`scale(${dir},1)`}>{sign}</text>}</g>}
      </g>
    </svg>;
  };

/** Balkans / Italy map (Natural Earth, Mercator). hl: country name -> colour. cam in map px. */
export const BalkanMap: React.FC<{hl: Record<string, string>; cam: {cx: number; cy: number; z: number}; children?: React.ReactNode}> = ({hl, cam, children}) => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #47667a 0%, #23394a 80%)'}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '0 0', transform: `translate(${960 - cam.cx * cam.z}px, ${540 - cam.cy * cam.z}px) scale(${cam.z})`}}>
      <svg width={1920} height={1080} style={{overflow: 'visible'}}>
        {(BK as any).paths.map((p: any, i: number) => <path key={i} d={p.d} fill={hl[p.id] ?? '#d9cba8'} stroke="#3a2f26" strokeWidth={1.4 / cam.z} strokeLinejoin="round" />)}
      </svg>
      {children}
    </div>
    <AbsoluteFill style={{boxShadow: 'inset 0 0 260px rgba(0,0,0,.65)', pointerEvents: 'none'}} />
  </AbsoluteFill>
);
export const BL = (BK as any).labels as Record<string, [number, number]>;
export const MapLabel: React.FC<{x: number; y: number; z: number; text: string; at: number; size?: number; col?: string; dot?: boolean}> = ({x, y, z, text, at, size = 44, col = C.ink, dot}) => {
  const f = useCurrentFrame(); const o = inn(f, at, 10);
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${1 / z})`, opacity: o, whiteSpace: 'nowrap'}}>
    {dot && <div style={{position: 'absolute', left: -14, top: -14, width: 28, height: 28, borderRadius: '50%', background: C.red, border: '5px solid #fff'}} />}
    <div style={{position: 'relative', left: dot ? 30 : 0, top: dot ? -30 : 0, transform: dot ? 'none' : 'translate(0,0)', fontFamily: NUM, fontWeight: 700, fontSize: size, letterSpacing: 4, color: col, textShadow: '0 0 8px rgba(255,255,255,.7)'}}>{text}</div>
  </div>;
};

/** big counter */
export const Counter: React.FC<{from?: number; to: number; at: number; d: number; size?: number; col?: string; suffix?: string; prefix?: string}> = ({from = 0, to, at, d, size = 200, col = '#fff3d6', suffix = '', prefix = ''}) => {
  const f = useCurrentFrame(); const v = interpolate(f, [at, at + d], [from, to], {...clamp, easing: Easing.out(Easing.cubic)});
  return <span style={{fontFamily: NUM, fontWeight: 700, fontSize: size, color: col, fontVariantNumeric: 'tabular-nums', letterSpacing: 2}}>{prefix}{Math.round(v).toLocaleString('en-US')}{suffix}</span>;
};
export {C, HI, NUM, clamp, inn};

/** full-bleed generated "reconstruction" clip (public/alb/clips/<name>.mp4) with an honest small tag */
export const Clip: React.FC<{name: string; from?: number; dim?: number; tag?: boolean; children?: React.ReactNode}> = ({name, from = 0, dim = 0, tag = true, children}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: '#000'}}>
    <OffthreadVideo src={staticFile(`alb/clips/${name}.mp4`)} startFrom={Math.round(from * 30)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    {dim > 0 && <AbsoluteFill style={{background: `rgba(8,5,3,${dim})`}} />}
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,.55) 0%, rgba(0,0,0,0) 26%)'}} />
    {tag && <div style={{position: 'absolute', left: 40, bottom: 34, fontFamily: NUM, fontSize: 22, letterSpacing: 4, color: 'rgba(240,228,205,.75)', background: 'rgba(0,0,0,.35)', padding: '3px 10px', opacity: inn(f, 0, 6)}}>AI RECONSTRUCTION</div>}
    {children}
  </AbsoluteFill>;
};
/** label chip used over clips */
export const Chip: React.FC<{text: string; at: number; x: number; y: number; size?: number}> = ({text, at, x, y, size = 40}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: x, top: y, background: 'rgba(15,10,8,.78)', border: `3px solid ${C.gold}`, color: '#f3e4c4', fontFamily: NUM, fontWeight: 700, fontSize: size, letterSpacing: 4, padding: '6px 20px', opacity: inn(f, at, 8), transform: `translateY(${(1 - inn(f, at, 8)) * 14}px)`}}>{text}</div>;
};
