// PART 4 edit (16:9): VO 422.8-532.7 (Rentenmark -> Dawes -> 8 Nov 1923 beer hall -> trust broken). No captions. Real people only as silhouettes + name text.
import React from 'react';
import {AbsoluteFill, Sequence, OffthreadVideo, interpolate, staticFile, Img, useCurrentFrame, Easing} from 'remotion';
import {C, HI, NUM, Fonts, Paper, Stamp, Note, Photo, EuropeMap, LBL, Shake, clamp, inn, useSpr} from './kit';
import {Watermark} from './P1';

export const P4_A = 422.8, P4_B = 532.7;
const V = (s: number) => Math.round((s - P4_A) * 30);
export const P4_TOTAL = V(P4_B) + 20;
const Reel: React.FC<{a: number; b: number; r: number; children?: React.ReactNode}> = ({a, b, r, children}) => (
  <Sequence from={V(a)} durationInFrames={V(b) - V(a)}><OffthreadVideo src={staticFile('p4/reel.mp4')} startFrom={Math.round(r * 30)} muted />{children}</Sequence>);
const Seg: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => <Sequence from={V(a)} durationInFrames={V(b) - V(a)}>{children}</Sequence>;
const L = (a: number) => (s: number) => Math.round((s - a) * 30);
const ease = {...clamp, easing: Easing.out(Easing.cubic)};

const RentNote: React.FC<{w?: number}> = ({w = 520}) => (
  <div style={{width: w, height: w * 0.52, background: 'linear-gradient(135deg,#d9c38a,#b89a55)', border: `${w / 60}px solid ${C.ink}`, borderRadius: 10, position: 'relative', textAlign: 'center', boxShadow: '0 16px 30px rgba(0,0,0,.35)'}}>
    <div style={{position: 'absolute', inset: w / 30, border: `${w / 120}px solid #6b5426`, borderRadius: 6}} />
    <div style={{fontFamily: NUM, fontWeight: 700, fontSize: w / 9, color: '#3b2a10', marginTop: w / 14, letterSpacing: w / 90}}>RENTENBANK</div>
    <div style={{fontFamily: NUM, fontWeight: 700, fontSize: w / 3.6, color: '#3b2a10', lineHeight: 1}}>1</div>
    <div style={{fontFamily: NUM, fontWeight: 600, fontSize: w / 11, color: '#3b2a10', letterSpacing: w / 60}}>RENTENMARK</div>
  </div>);

const Silhouette: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `scale(${s})`, transformOrigin: '50% 100%', opacity: o}}>
    <div style={{width: 230, height: 230, borderRadius: '50%', background: '#050403', marginLeft: 85}} />
    <div style={{width: 400, height: 360, borderRadius: '190px 190px 0 0', background: '#050403', marginTop: -18}} />
  </div>);

/** 1. 15 Nov 1923: a new note */
const NewNote: React.FC = () => {
  const f = useCurrentFrame();
  return <Paper>
    <div style={{position: 'absolute', left: 140, top: 230, width: 420, height: 520, background: '#fff', border: `8px solid ${C.ink}`, borderRadius: 16, transform: `rotate(-4deg) scale(${useSpr(2, 12)})`, textAlign: 'center', overflow: 'hidden'}}>
      <div style={{background: C.red, color: '#fff', fontFamily: NUM, fontWeight: 700, fontSize: 66, padding: 10}}>NOV 1923</div>
      <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 280, color: C.ink, lineHeight: 1.3}}>15</div></div>
    <div style={{position: 'absolute', left: 860, top: 330, transform: `translateY(${(1 - inn(f, 70, 20)) * 500}px) rotate(${(1 - inn(f, 70, 20)) * 20 - 3}deg)`}}><RentNote w={820} /></div>
    <Stamp at={40} text="NEW" x={1600} y={240} size={110} rot={10} />
  </Paper>;
};

/** 2. 1 Rentenmark = 1,000,000,000,000 old marks; 12 zeros vanish */
const Trillion: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const l = L(a);
  const zs = '000000000000'.split('');
  const gone = l(435.2);
  return <Paper>
    <div style={{position: 'absolute', left: 120, top: 120, transform: `scale(${useSpr(4, 12)})`}}><RentNote w={440} /></div>
    <div style={{position: 'absolute', left: 640, top: 190, fontFamily: NUM, fontWeight: 700, fontSize: 160, color: C.ink, opacity: inn(f, l(430.6))}}>=</div>
    <div style={{position: 'absolute', left: 120, top: 520, width: 1700, textAlign: 'center', whiteSpace: 'nowrap', opacity: inn(f, l(432.2))}}>
      <span style={{fontFamily: NUM, fontWeight: 700, fontSize: 170, color: C.red}}>1</span>
      {zs.map((z, i) => { const t = interpolate(f, [gone + i * 2, gone + i * 2 + 14], [0, 1], {...clamp, easing: Easing.in(Easing.quad)});
        return <span key={i} style={{display: 'inline-block', fontFamily: NUM, fontWeight: 700, fontSize: 170, color: C.red, marginLeft: i % 3 === 0 ? 34 : 0,
          transform: `translate(${t * (i - 6) * 60}px, ${-t * 700}px) rotate(${t * (i % 2 ? 90 : -90)}deg)`, opacity: 1 - t}}>{z}</span>; })}
      <div style={{fontFamily: NUM, fontWeight: 600, fontSize: 70, color: C.ink, letterSpacing: 14}}>OLD MARKS</div>
    </div>
    <div style={{position: 'absolute', left: 860, top: 150, background: C.ink, color: C.paper, fontFamily: HI, fontWeight: 800, fontSize: 80, padding: '8px 34px', borderRadius: 12, opacity: inn(f, l(432.4))}}>1 ट्रिलियन</div>
    <Stamp at={l(436.2)} text="−12 ZEROS" x={1500} y={900} size={100} rot={-6} hold={0.5} />
  </Paper>;
};

/** 3. not gold, but land */
const Backing: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const l = L(a);
  const land = l(442.9);
  return <Paper>
    <div style={{position: 'absolute', left: 700, top: 70, transform: 'scale(.9)'}}><RentNote w={520} /></div>
    <div style={{position: 'absolute', left: 960, top: 350, width: 8, height: 140, background: C.ink, opacity: inn(f, 10)}} />
    <div style={{position: 'absolute', left: 260, top: 520, opacity: inn(f, 6)}}>
      <div style={{width: 420, height: 180, background: 'linear-gradient(160deg,#f7d774,#c9962e 60%,#8a6418)', border: `8px solid ${C.ink}`, borderRadius: 14, fontFamily: NUM, fontWeight: 700, fontSize: 80, textAlign: 'center', lineHeight: '165px', color: '#5a3f0a'}}>GOLD</div>
      <div style={{position: 'absolute', left: 40, top: -150, fontFamily: NUM, fontWeight: 700, fontSize: 380, color: C.red, opacity: inn(f, l(440.3)), lineHeight: 1}}>✗</div>
    </div>
    <div style={{position: 'absolute', left: 1050, top: 500, width: 700, height: 380, opacity: inn(f, land), transform: `scale(${useSpr(land, 12)})`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 20, border: `8px solid ${C.ink}`, background: 'repeating-linear-gradient(170deg,#8aa65b 0 40px,#7a9550 40px 80px)', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 60, top: 30, fontSize: 110}}>🌾🏡🌾</div></div>
      <div style={{position: 'absolute', left: 230, top: 210, background: '#fbf6e9', border: `6px solid ${C.ink}`, padding: '10px 24px', transform: `rotate(-5deg) scale(${useSpr(l(446.0), 12)})`, fontFamily: NUM, fontWeight: 700, fontSize: 56, color: C.ink}}>MORTGAGE</div>
    </div>
    <div style={{position: 'absolute', left: 1240, top: 900, fontFamily: HI, fontWeight: 800, fontSize: 64, color: C.ink, opacity: inn(f, land + 10)}}>ज़मीन</div>
  </Paper>;
};

/** 4. a limit on printing; Schacht (name only); press brakes */
const Limit: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const l = L(a);
  const stop = l(458.8); const run = f < stop;
  const lvl = Math.min(interpolate(f, [0, l(452.5)], [0.2, 0.78], clamp), 0.78);
  return <Paper>
    <div style={{position: 'absolute', left: 160, top: 260, width: 640, height: 520, background: '#3a3430', border: `10px solid ${C.ink}`, borderRadius: 20}}>
      {[0, 1].map((i) => <div key={i} style={{position: 'absolute', left: 90 + i * 260, top: 120, width: 200, height: 200, borderRadius: '50%', border: `14px solid #8c8378`, borderTopColor: C.gold, transform: `rotate(${run ? f * 12 : stop * 12}deg)`}} />)}
      <div style={{position: 'absolute', left: 0, bottom: 30, width: '100%', textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 60, color: '#efe3c8', letterSpacing: 8}}>STATE PRINTING PRESS</div>
    </div>
    <div style={{position: 'absolute', left: 960, top: 180, width: 120, height: 640, border: `8px solid ${C.ink}`, borderRadius: 60, background: '#fff', overflow: 'hidden'}}>
      <div style={{position: 'absolute', bottom: 0, width: '100%', height: `${lvl * 100}%`, background: C.green}} /></div>
    <div style={{position: 'absolute', left: 900, top: 180 + 640 * 0.2 - 6, width: 240, height: 12, background: C.red, opacity: inn(f, l(451.9))}} />
    <div style={{position: 'absolute', left: 1160, top: 280, fontFamily: NUM, fontWeight: 700, fontSize: 70, color: C.red, opacity: inn(f, l(451.9))}}>LIMIT</div>
    <div style={{opacity: inn(f, l(455.2))}}>
      <Silhouette x={1350} y={360} s={0.9} />
      <div style={{position: 'absolute', left: 1300, top: 860, background: C.gold, color: C.ink, fontFamily: NUM, fontWeight: 700, fontSize: 46, padding: '6px 20px', letterSpacing: 4}}>HJALMAR SCHACHT · बैंकर</div>
    </div>
    <Stamp at={stop} text="STOP" x={480} y={520} size={150} rot={-10} hold={0.6} />
  </Paper>;
};

/** 6. Dawes Plan 1924: US loan, easier instalments */
const Dawes: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const l = L(a);
  const t = interpolate(f, [20, 90], [0, 1], ease);
  const ease2 = interpolate(f, [l(472.4), l(474.5)], [1, 0.45], ease);
  return <Paper>
    <div style={{position: 'absolute', left: 120, top: 330, width: 340, height: 220, background: C.blue, border: `8px solid ${C.ink}`, borderRadius: 16, color: '#fff', textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 90, lineHeight: '205px'}}>USA</div>
    <div style={{position: 'absolute', left: 1460, top: 330, width: 340, height: 220, background: C.gold, border: `8px solid ${C.ink}`, borderRadius: 16, color: C.ink, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 52, lineHeight: '205px'}}>GERMANY</div>
    <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}><path d="M470 400 Q 960 160 1450 400" stroke={C.ink} strokeWidth={10} fill="none" strokeDasharray="1400" strokeDashoffset={1400 * (1 - t)} /></svg>
    <div style={{position: 'absolute', left: 470 + 980 * t - 70, top: 400 - Math.sin(t * Math.PI) * 240 - 60, width: 140, height: 100, background: '#8fae84', border: `6px solid ${C.ink}`, borderRadius: 10, fontFamily: NUM, fontWeight: 700, fontSize: 60, textAlign: 'center', lineHeight: '90px', opacity: t > 0 && t < 1 ? 1 : 0}}>$</div>
    <div style={{position: 'absolute', left: 640, top: 640, display: 'flex', alignItems: 'flex-end', gap: 30, opacity: inn(f, l(472.1))}}>
      {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{width: 90, height: 260 * ease2, background: C.red, border: `5px solid ${C.ink}`}} />)}
      <div style={{fontFamily: HI, fontWeight: 800, fontSize: 60, color: C.ink, marginLeft: 20}}>किश्तें ↓</div>
    </div>
    <Stamp at={l(468.4)} text="DAWES PLAN · 1924" x={960} y={140} size={80} rot={-4} />
  </Paper>;
};

/** 7. callback: the man in jail */
const Remember: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const l = L(a);
  const cal = l(484.9); const cs = useSpr(cal - 6, 12);
  return <Paper dark>
    <Silhouette x={760} y={300} />
    {Array.from({length: 7}).map((_, i) => <div key={i} style={{position: 'absolute', left: 620 + i * 110, top: 140, width: 26, height: 800, background: 'linear-gradient(90deg,#3a3633,#8c857c,#3a3633)', opacity: inn(f, l(481.6) + i * 2)}} />)}
    <div style={{position: 'absolute', left: 940, top: 330, fontFamily: NUM, fontWeight: 700, fontSize: 120, color: '#efe3c8', opacity: inn(f, l(482.3))}}>?</div>
    <Stamp at={6} text="1923" x={260} y={170} size={100} color={C.gold} rot={-6} />
    {f >= cal - 6 && <div style={{position: 'absolute', left: 1400, top: 300, width: 380, height: 460, background: '#fff', border: `8px solid ${C.ink}`, borderRadius: 16, transform: `rotate(5deg) scale(${cs})`, textAlign: 'center', overflow: 'hidden'}}>
      <div style={{background: C.red, color: '#fff', fontFamily: NUM, fontWeight: 700, fontSize: 60, padding: 10}}>NOV 1923</div>
      <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 260, color: C.ink, lineHeight: 1.3}}>8</div></div>}
  </Paper>;
};

/** 8. Munich beer hall: tiny party leader on stage (silhouette) */
const BeerHall: React.FC = () => {
  const f = useCurrentFrame(); const z = interpolate(f, [0, 135], [1, 1.12], clamp);
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 30%, #6b4a24, #1a1009 80%)'}}>
    <AbsoluteFill style={{transform: `scale(${z})`}}>
      {Array.from({length: 6}).map((_, i) => <div key={i} style={{position: 'absolute', left: 80 + i * 310, top: 0, width: 60, height: 1080, background: '#2a1a0d', opacity: 0.7}} />)}
      {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{position: 'absolute', left: 260 + i * 300, top: 120, width: 40, height: 40, borderRadius: '50%', background: '#ffd98a', boxShadow: '0 0 80px 30px rgba(255,200,100,.45)'}} />)}
      <div style={{position: 'absolute', left: 560, top: 560, width: 800, height: 60, background: '#3a2413', border: '6px solid #120a05'}} />
      <Silhouette x={760} y={-20} s={0.55} />
      {Array.from({length: 14}).map((_, i) => <div key={i} style={{position: 'absolute', left: -40 + i * 145, top: 760 + (i % 2) * 40, width: 170, height: 170, borderRadius: '50%', background: '#0a0603'}} />)}
      {Array.from({length: 14}).map((_, i) => <div key={i} style={{position: 'absolute', left: -60 + i * 145, top: 900 + (i % 2) * 40, width: 210, height: 260, borderRadius: '90px 90px 0 0', background: '#0a0603'}} />)}
      {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 300 + i * 620, top: 600, fontSize: 110}}>🍺</div>)}
    </AbsoluteFill>
    <div style={{position: 'absolute', left: 90, top: 80, background: '#efe3c8', border: `6px solid ${C.ink}`, padding: '8px 28px', fontFamily: NUM, fontWeight: 700, fontSize: 60, color: C.ink, letterSpacing: 6, opacity: inn(f, 6)}}>BEER HALL · MUNICH</div>
  </AbsoluteFill>;
};

/** gunshot flash over the crowd reel */
const Flash: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame(); const d = f - at; if (d < 0 || d > 10) return null;
  return <AbsoluteFill style={{background: '#fff8e0', opacity: Math.exp(-d / 2) * 0.85}} />;
};

/** real portrait (user-supplied, enhanced) */
const HPhoto: React.FC<{x: number; y: number; w: number; at: number; dur: number}> = ({x, y, w, at, dur}) => {
  const f = useCurrentFrame(); const t = interpolate(f, [at, at + dur], [0, 1], clamp);
  const h = Math.round(w * 1904 / 1596);
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, overflow: 'hidden', opacity: inn(f, at, 12), boxShadow: '0 20px 60px rgba(0,0,0,.7)', border: '10px solid #e9dfc9'}}>
    <Img src={staticFile('arch/hitler.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'contrast(1.05) saturate(.85)', transform: `scale(${1.02 + 0.08 * t})`}} />
    <AbsoluteFill style={{boxShadow: 'inset 0 0 90px rgba(0,0,0,.55)'}} />
    <div style={{position: 'absolute', right: 10, bottom: 6, color: 'rgba(255,255,255,.7)', fontFamily: HI, fontWeight: 600, fontSize: 16, textShadow: '0 1px 3px #000'}}>Colorized: Marina Amaral</div>
  </div>;
};

/** 10. putsch fails: arrested, 5 years -> out in 9 months */
const Failed: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const l = L(a);
  const strike = interpolate(f, [l(503.0), l(503.8)], [0, 1], clamp);
  return <Paper dark>
    <HPhoto x={150} y={150} w={640} at={0} dur={180} />
    {Array.from({length: 6}).map((_, i) => <div key={i} style={{position: 'absolute', left: 120 + i * 110, top: 160, width: 24, height: 900, background: 'linear-gradient(90deg,#3a3633,#8c857c,#3a3633)', opacity: inn(f, l(499.0) + i * 2)}} />)}
    <div style={{position: 'absolute', left: 1000, top: 430, opacity: inn(f, l(500.6))}}>
      <div style={{position: 'relative', display: 'inline-block', fontFamily: HI, fontWeight: 800, fontSize: 150, color: '#efe3c8'}}>5 साल
        <div style={{position: 'absolute', left: -10, top: '52%', width: `${strike * 105}%`, height: 16, background: C.red}} /></div>
    </div>
    <Stamp at={l(504.0)} text="9 MONTHS" x={1320} y={830} size={120} rot={-8} hold={0.5} />
  </Paper>;
};

/** 11. the name (text only) */
const Name: React.FC = () => {
  const f = useCurrentFrame();
  const t = inn(f, 22, 18);
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 42%, #7a2614 0%, #2a0d06 38%, #050403 70%)'}}>
    <HPhoto x={680} y={70} w={560} at={0} dur={120} />
    <div style={{position: 'absolute', top: 800, width: '100%', textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 150, color: '#efe3c8', letterSpacing: 30 * t, opacity: t}}>ADOLF HITLER</div>
  </AbsoluteFill>;
};

/** 12. historians: 1923 -> 1929 depression -> 1933 ; debate */
const Debate: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const l = L(a);
  const pts = [['1923', 'महँगाई', 508.6, C.gold], ['1929', 'महामंदी', 511.4, C.red], ['1933', 'सत्ता', 513.0, C.ink]] as const;
  const w = interpolate(f, [l(508.4), l(513.5)], [0, 1400], ease);
  return <Paper>
    <div style={{position: 'absolute', left: 260, top: 520, width: w, height: 14, background: C.ink}} />
    {pts.map(([y, t, at, col], i) => <div key={y} style={{position: 'absolute', left: 260 + i * 690 - 140, top: 380, width: 280, textAlign: 'center', opacity: inn(f, l(at)), transform: `scale(${(i === 1 ? 1.15 : 1) * useSpr(l(at), 12)})`}}>
      <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 110, color: col}}>{y}</div>
      <div style={{margin: '0 auto', width: 44, height: 44, borderRadius: '50%', background: col, border: `6px solid ${C.ink}`}} />
      <div style={{fontFamily: HI, fontWeight: 800, fontSize: 58, color: C.ink, marginTop: 16}}>{t}</div></div>)}
    {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 300 + i * 200, top: 150 + (i % 2) * 40, fontFamily: NUM, fontWeight: 700, fontSize: 140, color: C.red, opacity: inn(f, l(515.5) + i * 8), transform: `rotate(${(i - 1) * 12}deg)`}}>?</div>)}
  </Paper>;
};

/** 14. broken trust */
const Broken: React.FC = () => {
  const f = useCurrentFrame(); const c = interpolate(f, [30, 50], [0, 1], ease);
  return <Paper dark>
    <div style={{position: 'absolute', top: 400, width: '100%', textAlign: 'center'}}>
      <div style={{display: 'inline-block', position: 'relative'}}>
        <div style={{fontFamily: HI, fontWeight: 800, fontSize: 200, color: '#efe3c8', clipPath: 'polygon(0 0, 52% 0, 47% 100%, 0 100%)', transform: `translate(${-c * 30}px, ${c * 20}px) rotate(${-c * 4}deg)`}}>भरोसा</div>
        <div style={{position: 'absolute', left: 0, top: 0, fontFamily: HI, fontWeight: 800, fontSize: 200, color: '#efe3c8', clipPath: 'polygon(52% 0, 100% 0, 100% 100%, 47% 100%)', transform: `translate(${c * 30}px, ${c * 40}px) rotate(${c * 5}deg)`}}>भरोसा</div>
      </div></div>
    <Stamp at={60} text="1923 ➜ 1933 ➜ 1939" x={960} y={220} size={80} color={C.gold} rot={-3} />
  </Paper>;
};

export const P4: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Fonts />
    <Shake ats={[V(476.9), V(529.3), V(424.1), V(436.2), V(458.8), V(468.4), V(491.9), V(497.0), V(504.0)]}>
    <Seg a={422.8} b={428.0}><NewNote /></Seg>
    <Seg a={428.0} b={438.9}><Trillion a={428.0} /></Seg>
    <Seg a={438.9} b={448.9}><Backing a={438.9} /></Seg>
    <Seg a={448.9} b={460.5}><Limit a={448.9} /></Seg>
    <Reel a={460.5} b={467.1} r={0}><Stamp at={L(460.5)(464.6)} text="MIRACLE" x={1560} y={170} size={100} rot={6} hold={0.5} /></Reel>
    <Seg a={467.1} b={476.7}><Dawes a={467.1} /></Seg>
    <Seg a={476.7} b={487.3}><Remember a={476.7} /></Seg>
    <Seg a={487.3} b={491.8}><BeerHall /></Seg>
    <Reel a={491.8} b={496.2} r={6.8}><Flash at={3} /></Reel>
    <Seg a={496.2} b={499.0}><Photo src="arch/putsch.jpg" from={0} dur={84} caption="9 NOV 1923 · MUNICH" credit="Bundesarchiv, Bild 119-1486 / CC-BY-SA 3.0" z0={1.05} z1={1.15} x0={0} x1={-40} />
      <Stamp at={L(496.2)(497.0)} text="FAILED" x={1500} y={200} size={110} rot={-6} hold={0.5} /></Seg>
    <Seg a={499.0} b={505.0}><Failed a={499.0} /></Seg>
    <Seg a={505.0} b={508.0}><Name /></Seg>
    <Seg a={508.0} b={519.0}><Debate a={508.0} /></Seg>
    <Reel a={519.0} b={527.3} r={11.4} />
    <Seg a={527.3} b={P4_B + 0.7}><Broken /></Seg>
    </Shake>
    <Watermark />
  </AbsoluteFill>
);
