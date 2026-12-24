// PART 1 edit (16:9): disclaimer + VO 0:00-2:19.9 of vo_final.wav. No captions; only number/year/map labels + TIJORI watermark.
import React from 'react';
import {AbsoluteFill, Sequence, OffthreadVideo, interpolate, staticFile, useCurrentFrame, Easing, Img} from 'remotion';
import {Shake} from './kit';
import {C, HI, NUM, TYPE, Fonts, Paper, Title, Stamp, Note, Photo, EuropeMap, LBL, Pin, clamp, inn, fade, useSpr} from './kit';

export const DISC = 6;                          // disclaimer seconds before the voice
export const V = (s: number) => Math.round((DISC + s) * 30);   // VO seconds -> part frame
export const P1_VO_END = 139.9;
export const P1_TOTAL = V(P1_VO_END) + 45;

/** 3D reel clip: part VO window [a,b] shows reel from reel-second r */
const Reel: React.FC<{a: number; b: number; r: number; src?: string; children?: React.ReactNode}> = ({a, b, r, src = 'p1/reel.mp4', children}) => (
  <Sequence from={V(a)} durationInFrames={V(b) - V(a)}>
    <OffthreadVideo src={staticFile(src)} startFrom={Math.round(r * 30)} muted />
    {children}
  </Sequence>
);
const Seg: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => <Sequence from={V(a)} durationInFrames={V(b) - V(a)}>{children}</Sequence>;
/** local frame helper inside a Seg: VO second -> local frame */
const L = (a: number) => (s: number) => Math.round((s - a) * 30);

export const Watermark: React.FC = () => (
  <div style={{position: 'absolute', top: 26, left: 0, right: 0, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 38, letterSpacing: 14, color: '#fff',
    opacity: 0.5, mixBlendMode: 'soft-light', textShadow: '0 0 2px rgba(0,0,0,.3)'}}>TIJORI</div>
);

const Disclaimer: React.FC = () => {
  const f = useCurrentFrame();
  return <Paper dark>
    <div style={{position: 'absolute', left: 140, right: 140, top: 230, textAlign: 'center', opacity: fade(f, 0, DISC * 30)}}>
      <div style={{fontFamily: HI, fontWeight: 800, fontSize: 64, color: C.gold, letterSpacing: 2}}>सूचना / Disclaimer</div>
      <div style={{height: 4, background: C.gold, width: interpolate(f, [5, 30], [0, 520], clamp), margin: '22px auto 34px'}} />
      <div style={{fontFamily: HI, fontWeight: 600, fontSize: 54, color: '#efe3c8', lineHeight: 1.55}}>
        इस वीडियो की सभी जानकारी सार्वजनिक ऐतिहासिक स्रोतों पर आधारित है।<br />
        किसी भी फ़ैसले से पहले कृपया स्वयं पुष्टि कर लें।<br />
        कहानी का किरदार “हैंस” काल्पनिक है। चैनल किसी भी नुक़सान के लिए ज़िम्मेदार नहीं है।
      </div>
    </div>
  </Paper>;
};

const Hook: React.FC = () => {   // VO 0-5.9: stack of notes + clear counter to 200,000,000,000 MARK
  const f = useCurrentFrame(); const n = interpolate(f, [6, 110], [0, 200e9], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const done = f >= 110; const pulse = done ? 1 + 0.04 * Math.exp(-(f - 110) / 6) : 1;
  const z = interpolate(f, [0, 177], [1.0, 1.06], clamp);
  return <Paper dark>
    <AbsoluteFill style={{transform: `scale(${z})`}}>
      {Array.from({length: 12}).map((_, i) => {
        const at = 4 + i * 7, s = interpolate(f, [at, at + 12], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.4))});
        return <div key={i} style={{position: 'absolute', left: 960 - 300 + Math.sin(i * 1.7) * 50, top: 760 - i * 14, transform: `rotate(${Math.sin(i * 2.3) * 7}deg) scale(${s})`}}><Note v="1.000.000.000" w={600} /></div>;
      })}
      <div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center'}}>
        <div style={{display: 'inline-block', padding: '10px 46px 18px', background: 'rgba(10,8,7,.72)', borderRadius: 18, border: `4px solid ${done ? C.gold : 'rgba(201,150,46,.4)'}`, transform: `scale(${pulse})`,
          boxShadow: done ? '0 0 50px rgba(201,150,46,.45)' : 'none'}}>
          <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 150, color: '#fff3d6', letterSpacing: 3, fontVariantNumeric: 'tabular-nums', lineHeight: 1.1}}>{Math.round(n).toLocaleString('en-US')}</div>
          <div style={{fontFamily: NUM, fontWeight: 600, fontSize: 64, color: C.gold, letterSpacing: 20}}>MARK</div>
        </div>
      </div>
    </AbsoluteFill>
  </Paper>;
};

const Hand: React.FC<{flip?: boolean}> = ({flip}) => (   // simple cartoon open hand (palm up), ink outline
  <div style={{position: 'relative', width: 420, height: 260, transform: flip ? 'scaleX(-1)' : undefined}}>
    <div style={{position: 'absolute', left: -200, top: 120, width: 330, height: 120, background: '#e9c39f', border: `7px solid ${C.ink}`, borderRadius: '0 60px 60px 0'}} />
    <div style={{position: 'absolute', left: 90, top: 90, width: 300, height: 150, background: '#f2d6bd', border: `7px solid ${C.ink}`, borderRadius: '40px 80px 90px 70px'}} />
    <div style={{position: 'absolute', left: 330, top: 40, width: 70, height: 120, background: '#f2d6bd', border: `7px solid ${C.ink}`, borderRadius: 40, transform: 'rotate(28deg)'}} />
  </div>);
const Bread: React.FC = () => (
  <div style={{position: 'relative', width: 230, height: 130}}>
    <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 40% 30%, #e7b56a 0%, #c07a33 60%, #8a5220 100%)', border: `7px solid ${C.ink}`, borderRadius: '115px 115px 50px 50px'}} />
    {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 50 + i * 50, top: 26, width: 14, height: 50, borderRadius: 8, background: '#f3d39a', transform: 'rotate(25deg)'}} />)}
  </div>);
const Compare: React.FC = () => {   // VO 5.95-9.9: a hand full of money vs one bread
  const f = useCurrentFrame();
  const L1 = interpolate(f, [0, 14], [-700, 0], {...clamp, easing: Easing.out(Easing.back(1.2))});
  const R1 = interpolate(f, [30, 44], [700, 0], {...clamp, easing: Easing.out(Easing.back(1.2))});
  const eq = interpolate(f, [52, 62], [0, 1], {...clamp, easing: Easing.out(Easing.back(2.5))});
  return <Paper>
    <div style={{position: 'absolute', left: 140, top: 520, transform: `translateX(${L1}px)`}}>
      <div style={{position: 'absolute', left: 70, top: -250}}>
        {Array.from({length: 9}).map((_, i) => <div key={i} style={{position: 'absolute', left: Math.sin(i * 1.9) * 16, top: 230 - i * 30, transform: `rotate(${Math.sin(i * 2.7) * 6}deg)`}}><Note w={360} v="1.000.000.000" /></div>)}
      </div>
      <Hand />
      <div style={{position: 'absolute', left: 0, top: 290, width: 640, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 84, color: C.ink, fontVariantNumeric: 'tabular-nums'}}>200,000,000,000</div>
      <div style={{position: 'absolute', left: 0, top: 390, width: 640, textAlign: 'center', fontFamily: NUM, fontWeight: 600, fontSize: 50, color: C.red, letterSpacing: 12}}>MARK</div>
    </div>
    <div style={{position: 'absolute', left: 890, top: 520, fontFamily: NUM, fontWeight: 700, fontSize: 200, color: C.red, transform: `scale(${eq})`}}>=</div>
    <div style={{position: 'absolute', left: 1240, top: 520, transform: `translateX(${R1}px)`}}>
      <div style={{position: 'absolute', left: 120, top: -40}}><Bread /></div>
      <Hand flip />
      <div style={{position: 'absolute', left: -60, top: 290, width: 560, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 130, color: C.ink}}>1 🍞</div>
    </div>
  </Paper>;
};

const KidsTower: React.FC = () => {   // VO 15.2-18.2 kids build towers from note bundles (illustrated)
  const f = useCurrentFrame();
  return <Paper>
    {Array.from({length: 4}).map((_, c) => Array.from({length: 9}).map((__, r) => {
      const at = c * 4 + r * 5, s = interpolate(f, [at, at + 7], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.5))});
      return <div key={c + '-' + r} style={{position: 'absolute', left: 300 + c * 360, top: 900 - r * 78, transform: `scale(${s}) rotate(${Math.sin(c * 3 + r) * 3}deg)`}}>
        <div style={{width: 280, height: 74, background: 'linear-gradient(#9aa774,#6f7d4c)', border: '3px solid #2a2418', borderRadius: 6, boxShadow: '0 4px 0 #2a2418'}}>
          <div style={{position: 'absolute', left: 120, top: 0, width: 40, height: 74, background: '#efe3c8', borderLeft: '3px solid #2a2418', borderRight: '3px solid #2a2418'}} /></div></div>;
    }))}
    <Stamp at={10} text="1923" x={1650} y={150} size={110} rot={6} />
  </Paper>;
};

const Stove: React.FC = () => {   // VO 24.6-28.2: notes into the stove
  const f = useCurrentFrame();
  const flick = 1 + Math.sin(f * 0.9) * 0.06 + Math.sin(f * 2.3) * 0.04;
  return <Paper dark>
    <div style={{position: 'absolute', left: 660, top: 360, width: 600, height: 560, background: '#2b2522', border: '10px solid #0a0807', borderRadius: 20}}>
      <div style={{position: 'absolute', left: 90, top: 160, width: 420, height: 300, background: '#0a0807', borderRadius: '200px 200px 10px 10px', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 30, right: 30, bottom: -40, height: 300 * flick, background: 'radial-gradient(ellipse at 50% 100%, #fff3b0 0%, #ffb02e 30%, #e2511c 55%, rgba(120,20,0,0) 75%)'}} />
      </div>
    </div>
    {Array.from({length: 6}).map((_, i) => {
      const at = i * 15, t = interpolate(f, [at, at + 26], [0, 1], clamp);
      if (f < at || t >= 1) return null;
      return <div key={i} style={{position: 'absolute', left: 820 + (i % 3) * 60, top: 80 + t * 600, transform: `rotate(${t * 220 + i * 40}deg) scale(${1 - t * 0.5})`, opacity: 1 - t * 0.6}}><Note w={260} v="100.000" /></div>;
    })}
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 75%, rgba(255,140,40,${0.25 * flick}) 0%, transparent 55%)`}} />
  </Paper>;
};

const ThoughtBubble: React.FC<{at: number}> = ({at}) => {   // over the kid shot: printing machine + rupee notes
  const f = useCurrentFrame(); const s = useSpr(at, 11); if (f < at) return null;
  const run = f - at;
  return <div style={{position: 'absolute', right: 110, top: 90, transform: `scale(${s})`, transformOrigin: '0% 100%'}}>
    <div style={{width: 620, height: 400, background: '#fff', borderRadius: '50%', border: `7px solid ${C.ink}`, position: 'relative', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 140, top: 110, width: 260, height: 170, background: C.blue, border: `6px solid ${C.ink}`, borderRadius: 14}}>
        <div style={{position: 'absolute', left: 30, top: 30, width: 70, height: 70, borderRadius: '50%', border: `8px solid ${C.ink}`, background: '#ccd', transform: `rotate(${run * 12}deg)`, borderTopColor: C.red}} />
        <div style={{position: 'absolute', left: 130, top: 30, width: 70, height: 70, borderRadius: '50%', border: `8px solid ${C.ink}`, background: '#ccd', transform: `rotate(${-run * 12}deg)`, borderTopColor: C.red}} />
      </div>
      {Array.from({length: 5}).map((_, i) => { const t = ((run + i * 9) % 45) / 45; return (
        <div key={i} style={{position: 'absolute', left: 390 + t * 120, top: 200 - t * 120 + i * 8, transform: `rotate(${t * 90}deg)`, width: 110, height: 52, background: '#b9a6c9', border: `3px solid ${C.ink}`, borderRadius: 4,
          fontFamily: NUM, fontWeight: 700, fontSize: 30, textAlign: 'center', lineHeight: '48px', color: C.ink}}>₹500</div>); })}
    </div>
    <div style={{position: 'absolute', left: -40, bottom: -70, width: 70, height: 70, borderRadius: '50%', background: '#fff', border: `6px solid ${C.ink}`}} />
    <div style={{position: 'absolute', left: -90, bottom: -120, width: 40, height: 40, borderRadius: '50%', background: '#fff', border: `5px solid ${C.ink}`}} />
  </div>;
};

const StoryCard: React.FC = () => {   // VO 39.5-42.7: timeline rewinds 2026 -> 1914
  const f = useCurrentFrame();
  const yr = interpolate(f, [4, 84], [2026, 1914], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const PX = 26;                                       // px per year
  const landed = f >= 84; const land = landed ? Math.exp(-(f - 84) / 5) : 0;
  const speed = Math.abs(interpolate(f + 1, [4, 84], [2026, 1914], {...clamp, easing: Easing.inOut(Easing.cubic)}) - yr);
  const marks: [number, string][] = [[2026, 'आज'], [2000, ''], [1947, ''], [1923, ''], [1914, '']];
  return <Paper dark>
    <div style={{position: 'absolute', left: 0, right: 0, top: 560, height: 8, background: '#efe3c8', opacity: 0.85}} />
    <div style={{position: 'absolute', left: 960, top: 0, width: 0, height: 0}}>
      {Array.from({length: 2040 - 1900 + 1}).map((_, i) => { const y = 1900 + i, x = (y - yr) * PX; if (Math.abs(x) > 1100) return null;
        const dec = y % 10 === 0, half = y % 5 === 0;
        return <div key={y} style={{position: 'absolute', left: x - 2, top: dec ? 500 : half ? 525 : 540, width: dec ? 6 : 3, height: dec ? 130 : half ? 80 : 46, background: '#efe3c8', opacity: dec ? 0.95 : 0.55}}>
          {dec && <div style={{position: 'absolute', top: 150, left: -80, width: 160, textAlign: 'center', fontFamily: NUM, fontWeight: 600, fontSize: 44, color: '#efe3c8', opacity: 0.8}}>{y}</div>}
        </div>; })}
      {marks.map(([y, t]) => { const x = (y - yr) * PX; if (Math.abs(x) > 1100) return null;
        return <div key={y} style={{position: 'absolute', left: x - 14, top: 548, width: 28, height: 28, borderRadius: '50%', background: y === 1914 ? C.red : C.gold, border: '4px solid #120f0d'}}>
          {t && <div style={{position: 'absolute', top: -70, left: -60, width: 150, textAlign: 'center', fontFamily: HI, fontWeight: 800, fontSize: 40, color: C.gold}}>{t}</div>}</div>; })}
    </div>
    <div style={{position: 'absolute', left: 955, top: 430, width: 10, height: 290, background: C.red, boxShadow: `0 0 ${20 + 40 * land}px ${C.red}`}} />
    <div style={{position: 'absolute', left: 940, top: 410, width: 0, height: 0, borderLeft: '20px solid transparent', borderRight: '20px solid transparent', borderTop: `26px solid ${C.red}`}} />
    <div style={{position: 'absolute', top: 150, width: '100%', textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 230, color: landed ? '#fff3d6' : '#efe3c8', letterSpacing: 8,
      fontVariantNumeric: 'tabular-nums', transform: `scale(${1 + 0.08 * land})`, textShadow: `0 0 ${50 * land}px ${C.gold}`}}>{Math.round(yr)}</div>
    {Array.from({length: 16}).map((_, i) => <div key={i} style={{position: 'absolute', top: 60 + i * 64, left: ((i * 397 + f * 60 * (0.5 + speed / 3)) % 2200) - 140, width: 120 + (i % 3) * 80, height: 3, background: 'rgba(240,220,180,.18)', opacity: Math.min(1, speed)}} />)}
  </Paper>;
};

const Jail: React.FC = () => {   // VO 52.9-65.4: jail cell, a silhouette, ?
  const f = useCurrentFrame(); const l = L(52.9);
  const lamp = 0.85 + Math.sin(f * 0.35) * 0.08;
  return <Paper dark>
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 70% 25%, rgba(240,210,150,${0.28 * lamp}) 0%, transparent 50%)`}} />
    <div style={{position: 'absolute', left: 1240, top: 120, width: 220, height: 160, background: `rgba(240,215,160,${0.5 * lamp})`, boxShadow: '0 0 80px rgba(240,215,160,.5)'}}>
      {[0, 1, 2, 3].map((i) => <div key={i} style={{position: 'absolute', left: 20 + i * 55, top: 0, width: 14, height: 160, background: '#0c0a09'}} />)}</div>
    {/* silhouette (no face): head + shoulders */}
    <div style={{position: 'absolute', left: 820, top: 430, width: 280, height: 650, transform: `scale(${interpolate(f, [0, l(65.4)], [1, 1.12], clamp)})`, transformOrigin: '50% 100%'}}>
      <div style={{position: 'absolute', left: 80, top: 0, width: 120, height: 150, borderRadius: '50%', background: '#050404'}} />
      <div style={{position: 'absolute', left: 0, top: 150, width: 280, height: 500, borderRadius: '120px 120px 0 0', background: '#050404'}} /></div>
    {Array.from({length: 9}).map((_, i) => <div key={i} style={{position: 'absolute', left: 160 + i * 200, top: 0, width: 34, height: 1080, background: 'linear-gradient(90deg,#2a2522,#5a524c 40%,#1a1715)', boxShadow: '8px 0 20px rgba(0,0,0,.6)'}} />)}
    <div style={{position: 'absolute', left: 0, right: 0, top: 120, height: 30, background: 'linear-gradient(#2a2522,#5a524c,#1a1715)'}} />
    <Stamp at={l(57.2)} text="+10 साल" x={1520} y={640} size={110} color="#e0502e" rot={-6} hold={0.7} />
    <div style={{position: 'absolute', left: 900, top: 230, fontFamily: NUM, fontWeight: 700, fontSize: 260, color: C.red, opacity: inn(f, l(62.4)), transform: `scale(${useSpr(l(62.4), 9)})`}}>?</div>
  </Paper>;
};

const Map1914: React.FC = () => {   // VO 65.4-69.1: zoom into Germany 1914, Berlin
  const f = useCurrentFrame(); const t = interpolate(f, [0, 100], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const [gx, gy] = LBL.germany, [bx, by] = LBL.berlin;
  const cam = {cx: 960 + (gx - 960) * t, cy: 540 + (gy - 540) * t, z: 1 + 1.3 * t};
  return <>
    <EuropeMap hl={{germany: interpolate(f, [10, 30], [0, 1], clamp) > 0.5 ? '#d9a441' : C.paper}} cam={cam} dim={0.85}>
      <Pin at={40} x={bx} y={by} label="Berlin" z={cam.z} />
    </EuropeMap>
    <Stamp at={4} text="1914" x={330} y={170} size={140} color={C.ink} rot={-5} />
  </>;
};

const Piggy: React.FC<{at: number}> = ({at}) => {   // over the family shot: savings jar filling with coins
  const f = useCurrentFrame(); const s = useSpr(at, 12); if (f < at) return null;
  const fill = interpolate(f, [at + 10, at + 120], [0.15, 0.7], clamp);
  return <div style={{position: 'absolute', right: 120, top: 200, transform: `scale(${s})`}}>
    <div style={{width: 230, height: 300, border: `8px solid ${C.ink}`, borderRadius: '30px 30px 60px 60px', background: 'rgba(255,255,255,.55)', overflow: 'hidden', position: 'relative'}}>
      <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: `${fill * 100}%`, background: `repeating-radial-gradient(circle at 30% 30%, ${C.gold} 0 18px, #a87a1e 18px 22px)`}} /></div>
    <div style={{position: 'absolute', top: -34, left: 40, width: 150, height: 40, background: C.ink, borderRadius: 8}} />
    {Array.from({length: 4}).map((_, i) => { const a = at + 12 + i * 22, t = interpolate(f, [a, a + 14], [0, 1], clamp); if (f < a || t >= 1) return null;
      return <div key={i} style={{position: 'absolute', left: 95, top: -160 + t * 260, width: 46, height: 46, borderRadius: '50%', background: C.gold, border: `4px solid ${C.ink}`}} />; })}
  </div>;
};

const Scale: React.FC<{a: number}> = ({a}) => {   // VO 75.2-83.7: $1 = 4.2 Mark, balanced
  const f = useCurrentFrame(); const l = L(a);
  const tilt = interpolate(f, [l(77.5), l(80.5), l(81.5)], [-12, 2, 0], {...clamp, easing: Easing.out(Easing.back(2))});
  const k = Math.min(1, inn(f, l(79.0), 14));
  return <Paper>
    <div style={{position: 'absolute', left: 950, top: 300, width: 20, height: 560, background: C.ink, borderRadius: 6}} />
    <div style={{position: 'absolute', left: 810, top: 840, width: 300, height: 40, background: C.ink, borderRadius: 10}} />
    <div style={{position: 'absolute', left: 960, top: 300, transform: `rotate(${tilt}deg)`}}>
      <div style={{position: 'absolute', left: -560, top: -10, width: 1120, height: 20, background: C.ink, borderRadius: 8}} />
      {[[-520, 'L'], [520, 'R']].map(([x, s]) => (
        <div key={s as string} style={{position: 'absolute', left: (x as number) - 170, top: 0, transform: `rotate(${-tilt}deg)`, transformOrigin: '170px 0'}}>
          <div style={{position: 'absolute', left: 168, top: 0, width: 4, height: 220, background: C.ink}} />
          <div style={{position: 'absolute', left: 0, top: 220, width: 340, height: 26, background: C.ink, borderRadius: '0 0 170px 170px'}} />
          {s === 'L' ? <div style={{position: 'absolute', left: 50, top: 80, width: 240, height: 130, background: '#8fae84', border: `5px solid ${C.ink}`, borderRadius: 8, fontFamily: NUM, fontWeight: 700, fontSize: 86, textAlign: 'center', lineHeight: '120px', color: C.ink, opacity: inn(f, l(76.6))}}>$1</div>
            : <div style={{position: 'absolute', left: 20, top: 210 - 130, width: 300, height: 130, display: 'flex', flexWrap: 'wrap-reverse', justifyContent: 'center', gap: 6, alignContent: 'flex-start'}}>
              {Array.from({length: 5}).map((_, i) => <div key={i} style={{width: i === 4 ? 26 : 64, height: 64, borderRadius: i === 4 ? '32px 0 0 32px' : '50%', background: C.gold, border: `4px solid ${C.ink}`, opacity: inn(f, l(77.8) + i * 4)}} />)}</div>}
        </div>))}
    </div>
    <div style={{position: 'absolute', top: 70, width: '100%', textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 130, color: C.ink, opacity: k}}>
      $1 = <span style={{color: C.red}}>4.2</span> MARK</div>
    <Stamp at={l(75.4)} text="1914" x={1660} y={960} size={80} rot={-6} />
  </Paper>;
};

const WarCost: React.FC<{a: number}> = ({a}) => {   // VO 87.1-92.9: Europe at war + war cost icons
  const f = useCurrentFrame(); const l = L(a);
  const [gx, gy] = LBL.germany; const pulse = 0.5 + 0.5 * Math.sin(f * 0.3);
  const items: [string, number][] = [['💣', l(88.6)], ['🎖', l(89.6)], ['💰', l(90.3)]];
  return <>
    <EuropeMap hl={{germany: '#c9553a', austria: '#c97a5a', france: '#6f8aa6', uk: '#6f8aa6', russia: '#6f8aa6', belgium: '#6f8aa6', italy: '#8ea0b2'}} cam={{cx: gx - 120, cy: gy + 30, z: 1.15 + f * 0.0015}} dim={0.9}>
      {[[gx - 180, gy + 20], [gx + 260, gy - 10], [gx - 260, gy + 160]].map(([x, y], i) => <div key={i} style={{position: 'absolute', left: x - 40, top: y - 40, width: 80, height: 80, borderRadius: '50%',
        background: `radial-gradient(circle, rgba(255,170,40,${0.5 + 0.4 * pulse * ((f + i * 7) % 20 < 10 ? 1 : 0.3)}) 0%, transparent 70%)`}} />)}
    </EuropeMap>
    <Stamp at={2} text="1914–1918" x={420} y={130} size={100} rot={-5} color={C.ink} />
    <div style={{position: 'absolute', right: 70, top: 200, display: 'flex', flexDirection: 'column', gap: 26}}>
      {items.map(([ic, at], i) => <div key={i} style={{width: 150, height: 150, borderRadius: 24, background: C.paper, border: `6px solid ${C.ink}`, fontSize: 90, textAlign: 'center', lineHeight: '140px',
        transform: `scale(${interpolate(f, [at, at + 8], [0, 1], {...clamp, easing: Easing.out(Easing.back(2))})})`}}>{ic}</div>)}
    </div>
  </>;
};

const PosterArt: React.FC<{at: number}> = ({at}) => {   // drawn 1917-style war-loan poster (text in German)
  const f = useCurrentFrame(); const s = useSpr(at, 13);
  return <div style={{width: 520, height: 720, background: '#e8d3a0', border: `10px solid ${C.ink}`, position: 'relative', transform: `scale(${s}) rotate(2deg)`, boxShadow: '0 20px 40px rgba(0,0,0,.4)'}}>
    <div style={{position: 'absolute', top: 40, width: '100%', textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 70, color: C.red, lineHeight: 1}}>BUY</div>
    <div style={{position: 'absolute', left: 150, top: 150, width: 220, height: 280, background: C.ink, borderRadius: '110px 110px 20px 20px'}} />
    <div style={{position: 'absolute', left: 180, top: 120, width: 160, height: 90, background: '#3d4a3a', borderRadius: '80px 80px 10px 10px'}} />
    <div style={{position: 'absolute', bottom: 70, width: '100%', textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 58, color: C.ink, lineHeight: 1.1}}>WAR<br />BONDS</div>
    <div style={{position: 'absolute', bottom: 20, width: '100%', textAlign: 'center', fontFamily: NUM, fontWeight: 500, fontSize: 30, color: C.red, opacity: f > at ? 1 : 0}}>5%</div>
  </div>;
};

const Split: React.FC<{a: number}> = ({a}) => {   // VO 92.9-106.6: Britain TAX vs Germany WAR BONDS
  const f = useCurrentFrame(); const l = L(a);
  const wipe = interpolate(f, [0, 16], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const right = interpolate(f, [l(97.3), l(97.3) + 14], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  return <Paper>
    <div style={{position: 'absolute', left: 0, top: 0, width: 960, height: 1080, background: '#cfd9df', clipPath: `inset(0 ${(1 - wipe) * 100}% 0 0)`}}>
      <div style={{position: 'absolute', top: 70, width: 960, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 92, color: '#1f3550'}}>BRITAIN</div>
      <div style={{position: 'absolute', left: 260, top: 260, width: 440, height: 560, background: '#fff', border: `8px solid ${C.ink}`, transform: `rotate(-3deg) scale(${useSpr(l(93.8), 13)})`}}>
        <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 110, color: C.red, textAlign: 'center', marginTop: 40}}>TAX</div>
        {Array.from({length: 6}).map((_, i) => <div key={i} style={{height: 14, background: '#c9c2b4', margin: '28px 50px', width: 300 - (i % 3) * 60}} />)}
      </div>
      <Stamp at={l(95.4)} text="PAID" x={480} y={700} size={90} color="#1f3550" rot={-14} />
    </div>
    <div style={{position: 'absolute', left: 960, top: 0, width: 960, height: 1080, background: '#e7d4ac', clipPath: `inset(0 0 0 ${(1 - right) * 100}%)`}}>
      <div style={{position: 'absolute', top: 70, width: 960, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 92, color: C.red}}>GERMANY</div>
      <div style={{position: 'absolute', left: 220, top: 230}}><PosterArt at={l(101.6)} /></div>
      <div style={{position: 'absolute', left: 120, top: 250, fontSize: 160, opacity: interpolate(f, [l(98.6), l(99.0), l(101.2), l(101.6)], [0, 1, 1, 0], clamp)}}>😠</div>
    </div>
    <div style={{position: 'absolute', left: 952, top: 0, width: 16, height: 1080, background: C.ink}} />
  </Paper>;
};

const BondPaper: React.FC<{at: number}> = ({at}) => {   // over the bond 3D shot
  const f = useCurrentFrame(); const s = useSpr(at, 13); if (f < at) return null;
  return <div style={{position: 'absolute', left: 90, top: 130, width: 520, height: 360, background: '#f1e6c8', border: `8px double ${C.ink}`, transform: `rotate(-4deg) scale(${s})`, boxShadow: '0 16px 40px rgba(0,0,0,.45)'}}>
    <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 52, textAlign: 'center', marginTop: 30, color: C.ink, letterSpacing: 2}}>WAR BOND</div>
    <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 120, textAlign: 'center', color: C.red, lineHeight: 1.1}}>5%</div>
    <div style={{fontFamily: NUM, fontWeight: 500, fontSize: 40, textAlign: 'center', color: C.ink}}>1.000 MARK</div>
  </div>;
};

const Press: React.FC<{a: number}> = ({a}) => {   // VO 116-130.7: printing + notes x5 chart
  const f = useCurrentFrame(); const l = L(a);
  const showChart = f >= l(122.6); const x5 = useSpr(l(128.4), 9);
  const g = interpolate(f, [l(123.2), l(127.6)], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const thump = Math.max(0, Math.sin(f * 0.9)) ** 8;
  return <Paper dark={!showChart}>
    {!showChart && <>
      <div style={{position: 'absolute', left: 560, top: 280 + thump * 14, width: 800, height: 160, background: '#3b3632', border: '8px solid #0a0807', borderRadius: 16}} />
      <div style={{position: 'absolute', left: 520, top: 520, width: 880, height: 330, background: '#2b2724', border: '8px solid #0a0807', borderRadius: 16}}>
        {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 90 + i * 260, top: 70, width: 180, height: 180, borderRadius: '50%', border: '16px solid #0a0807', borderTopColor: C.red, transform: `rotate(${f * 14 * (i % 2 ? -1 : 1)}deg)`}} />)}
      </div>
      {Array.from({length: 14}).map((_, i) => { const t = ((f * 1.6 + i * 11) % 60) / 60; return (
        <div key={i} style={{position: 'absolute', left: 1360 + t * 520, top: 600 - Math.sin(t * Math.PI) * 360 + i * 6, transform: `rotate(${t * 300 + i * 20}deg)`, opacity: f > l(116.8) ? 1 : 0}}><Note w={200} v="1.000" /></div>); })}
    </>}
    {showChart && <>
      <div style={{position: 'absolute', left: 300, bottom: 160, width: 1320, height: 6, background: C.ink}} />
      {[['1913', 1], ['1917', 1 + 4 * g]].map(([y, v], i) => (
        <div key={i as number} style={{position: 'absolute', left: 520 + i * 560, bottom: 166, width: 320}}>
          <div style={{height: (v as number) * 120, background: i ? C.red : '#6f7d4c', border: `6px solid ${C.ink}`, borderBottom: 0, display: 'flex', flexDirection: 'column-reverse', overflow: 'hidden'}}>
            {Array.from({length: Math.ceil(v as number)}).map((_, k) => <div key={k} style={{height: 120, borderTop: `4px dashed rgba(0,0,0,.3)`, flex: 'none'}} />)}</div>
          <div style={{position: 'absolute', bottom: -110, width: 320, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 80, color: C.ink}}>{y}</div>
        </div>))}
      <div style={{position: 'absolute', left: 1180, top: 60, fontFamily: NUM, fontWeight: 700, fontSize: 200, color: C.red, opacity: inn(f, l(128.4)), transform: `scale(${x5})`}}>×5</div>
    </>}
  </Paper>;
};

const Plan: React.FC<{a: number}> = ({a}) => {   // VO 130.7-136.9: plan: win war -> loser pays
  const f = useCurrentFrame(); const l = L(a);
  const rip = interpolate(f, [l(136.5), l(136.9)], [0, 1], clamp);
  return <Paper>
    <div style={{position: 'absolute', left: 380, top: 330, width: 1160, height: 420, transform: `rotate(${rip * 6}deg) translateY(${rip * 200}px)`, opacity: 1 - rip * 0.6}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 520, height: 420, background: '#fff', border: `8px solid ${C.ink}`, borderRadius: 20, transform: `scale(${useSpr(l(132.3), 12)})`}}>
        <div style={{fontSize: 170, textAlign: 'center', marginTop: 40}}>⚔️</div>
        <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 90, textAlign: 'center', color: C.green}}>✓</div></div>
      <div style={{position: 'absolute', left: 560, top: 150, fontFamily: NUM, fontWeight: 700, fontSize: 110, color: C.ink, opacity: inn(f, l(133.6))}}>→</div>
      <div style={{position: 'absolute', left: 660, top: 0, width: 500, height: 420, background: '#fff', border: `8px solid ${C.ink}`, borderRadius: 20, transform: `scale(${useSpr(l(134.2), 12)})`}}>
        <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 70, textAlign: 'center', marginTop: 40, color: C.ink}}>BILL</div>
        <div style={{fontSize: 140, textAlign: 'center'}}>🧾</div></div>
    </div>
  </Paper>;
};

const Flash: React.FC<{at: number; d?: number; col?: string}> = ({at, d = 6, col = '#fff'}) => { const f = useCurrentFrame(); return <AbsoluteFill style={{background: col, opacity: interpolate(f, [at, at + 1, at + d], [0, 0.8, 0], clamp), pointerEvents: 'none'}} />; };

export const P1: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Fonts />
    <Shake ats={[V(15.53), V(65.53), V(75.4), V(12.2), V(57.2), V(87.1) + 2, V(95.4), V(138.2)]}>
    <Sequence durationInFrames={DISC * 30 + 4}><Disclaimer /></Sequence>
    <Seg a={0} b={5.95}><Hook /></Seg>
    <Seg a={5.95} b={9.95}><Compare /></Seg>
    <Reel a={9.95} b={15.2} r={2.8}>
      <Stamp at={L(9.95)(12.2)} text="BERLIN · 1923" x={360} y={900} size={100} rot={-7} />
    </Reel>
    <Seg a={15.2} b={18.25}><KidsTower /></Seg>
    <Seg a={18.25} b={24.6}><Photo src="arch/wall.jpg" from={0} dur={190} caption="1923" credit="Bundesarchiv, Bild 102-00104 / Georg Pahl / CC-BY-SA 3.0" /></Seg>
    <Seg a={24.6} b={28.2}><Stove /></Seg>
    <Reel a={28.2} b={39.5} r={9.4}><ThoughtBubble at={L(28.2)(31.5)} /></Reel>
    <Seg a={39.5} b={42.7}><StoryCard /></Seg>
    <Reel a={42.7} b={52.9} r={20.8}>
      <NameTag at={L(42.7)(43.2)} />
    </Reel>
    <Seg a={52.9} b={65.4}><Jail /></Seg>
    <Seg a={65.4} b={69.1}><Map1914 /></Seg>
    <Reel a={69.1} b={75.2} r={31.1}><Piggy at={L(69.1)(70.8)} /></Reel>
    <Seg a={75.2} b={83.7}><Scale a={75.2} /></Seg>
    <Reel a={83.7} b={87.1} r={39.4} />
    <Seg a={87.1} b={92.9}><WarCost a={87.1} /></Seg>
    <Seg a={92.9} b={106.6}><Split a={92.9} /></Seg>
    <Reel a={106.6} b={116.0} r={42.9}><BondPaper at={L(106.6)(108.3)} /></Reel>
    <Seg a={116.0} b={130.7}><Press a={116.0} /></Seg>
    <Seg a={130.7} b={136.9}><Plan a={130.7} /></Seg>
    <Reel a={136.9} b={P1_VO_END + 1.5} r={52.6}>
      <Stamp at={L(136.9)(138.2)} text="1918" x={300} y={880} size={150} rot={-8} />
    </Reel>
    <Flash at={V(136.9)} col="#000" d={8} />
    </Shake>
    <Sequence from={P1_TOTAL - 20}><FadeOut /></Sequence>
    <Watermark />
  </AbsoluteFill>
);

const NameTag: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame(); const s = useSpr(at, 12); if (f < at) return null;
  return <div style={{position: 'absolute', left: 120, bottom: 140, transform: `translateX(${(1 - s) * -500}px)`, display: 'flex', alignItems: 'stretch'}}>
    <div style={{width: 18, background: C.red}} />
    <div style={{background: 'rgba(239,227,200,.95)', padding: '10px 34px', fontFamily: NUM, fontWeight: 700, fontSize: 76, color: C.ink, letterSpacing: 4}}>HANS</div>
  </div>;
};
const FadeOut: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{background: '#000', opacity: interpolate(f, [0, 20], [0, 1], clamp)}} />; };
