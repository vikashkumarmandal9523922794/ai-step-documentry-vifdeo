// PART 5 edit (16:9): VO 532.7-633.09 (Hungary 1946, Zimbabwe 2008, why printing doesn't make a country rich, question, next video). No captions.
import React from 'react';
import {AbsoluteFill, Sequence, OffthreadVideo, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import {C, HI, NUM, Fonts, Paper, Stamp, Note, EuropeMap, LBL, Pin, Shake, clamp, inn, useSpr} from './kit';
import {Watermark} from './P1';

export const P5_A = 532.7, P5_B = 633.09, P5_END = 634.6;
const V = (s: number) => Math.round((s - P5_A) * 30);
export const P5_TOTAL = V(P5_END);
const Reel: React.FC<{a: number; b: number; r: number; children?: React.ReactNode}> = ({a, b, r, children}) => (
  <Sequence from={V(a)} durationInFrames={V(b) - V(a)}><OffthreadVideo src={staticFile('p5/reel.mp4')} startFrom={Math.round(r * 30)} muted />{children}</Sequence>);
const Seg: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => <Sequence from={V(a)} durationInFrames={V(b) - V(a)}>{children}</Sequence>;
const L = (a: number) => (s: number) => Math.round((s - a) * 30);
const ease = {...clamp, easing: Easing.out(Easing.cubic)};

/** 1. not only Germany: Hungary 1946, prices double every 15 hours */
const Hungary: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const l = L(a);
  const [gx, gy] = LBL.germany, [hx, hy] = LBL.hungary;
  const t = interpolate(f, [l(535.3), l(537.3)], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const cam = {cx: gx + (hx - gx) * t, cy: gy + (hy - gy) * t, z: 1.5 + 0.5 * t};
  const hours = Math.floor(interpolate(f, [l(539.6), l(542.6)], [0, 15], clamp));
  return <>
    <EuropeMap hl={{germany: t < 0.5 ? '#d9a441' : '#cdbf9f', hungary: t > 0.3 ? C.red : '#cdbf9f'}} cam={cam} dim={0.85}>
      <Pin at={l(536.6)} x={hx} y={hy} label="Hungary" z={cam.z} />
    </EuropeMap>
    <Stamp at={l(536.4)} text="1946" x={300} y={170} size={120} rot={-6} />
    <div style={{position: 'absolute', right: 90, top: 330, width: 420, padding: 26, background: '#fbf6e9', border: `8px solid ${C.ink}`, borderRadius: 20, textAlign: 'center', transform: `scale(${useSpr(l(539.6), 12)})`}}>
      <div style={{fontSize: 110, lineHeight: 1}}>⏱️</div>
      <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 110, color: C.ink, lineHeight: 1.1, fontVariantNumeric: 'tabular-nums'}}>{hours} <span style={{fontFamily: HI, fontSize: 64}}>घंटे</span></div>
      <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 100, color: C.red, opacity: inn(f, l(542.6))}}>= ×2</div>
    </div>
    <Stamp at={l(544.4)} text="#1 सबसे बुरी" x={560} y={900} size={90} rot={-5} hold={0.5} />
  </>;
};

/** 2. Zimbabwe 2008: a 100 trillion dollar note, 1 followed by 14 zeros */
const Zimbabwe: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const l = L(a);
  const nz = Math.floor(interpolate(f, [l(557.0), l(558.8)], [0, 14], clamp));
  const ns = useSpr(l(552.8), 12);
  return <Paper>
    <Stamp at={l(547.4)} text="ZIMBABWE · 2008" x={480} y={150} size={90} rot={-5} />
    <div style={{position: 'absolute', right: 120, top: 90, background: C.ink, color: C.paper, fontFamily: HI, fontWeight: 800, fontSize: 64, padding: '8px 30px', borderRadius: 12, opacity: inn(f, l(549.8))}}>हर दिन ×2</div>
    <div style={{position: 'absolute', left: 360, top: 280, width: 1200, height: 480, transform: `scale(${ns}) rotate(-2deg)`, background: 'linear-gradient(135deg,#c9b27a,#e7d9b0 45%,#b59b5e)', border: `10px solid ${C.ink}`, borderRadius: 18, textAlign: 'center'}}>
      <div style={{position: 'absolute', inset: 22, border: `5px solid #6b5426`, borderRadius: 10}} />
      <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 60, color: '#3b2a10', marginTop: 50, letterSpacing: 10}}>RESERVE BANK OF ZIMBABWE</div>
      <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 150, color: '#3b2a10', lineHeight: 1.2}}>100 TRILLION</div>
      <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 80, color: '#3b2a10', letterSpacing: 12}}>DOLLARS</div>
    </div>
    <div style={{position: 'absolute', top: 820, width: '100%', textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 130, color: C.red, opacity: f >= l(556.9) ? 1 : 0, fontVariantNumeric: 'tabular-nums'}}>
      {(10 ** nz).toLocaleString('en-US')}</div>
    <Stamp at={l(558.9)} text="14 ZEROS" x={1700} y={600} size={70} rot={8} />
  </Paper>;
};

/** 3. the childhood question */
const KidQ: React.FC = () => {
  const f = useCurrentFrame();
  return <Paper>
    <div style={{position: 'absolute', left: 360, top: 380, fontSize: 260, transform: `scale(${useSpr(2, 12)})`}}>🧒</div>
    <div style={{position: 'absolute', left: 780, top: 380, fontSize: 220, transform: `scale(${useSpr(14, 12)})`}}>🖨️</div>
    <div style={{position: 'absolute', left: 1120, top: 410, transform: `scale(${useSpr(22, 12)})`}}><Note w={360} v="1,000,000" /></div>
    <div style={{position: 'absolute', left: 1560, top: 250, fontFamily: NUM, fontWeight: 700, fontSize: 360, color: C.red, transform: `scale(${useSpr(36, 9)})`}}>?</div>
  </Paper>;
};

const Roti: React.FC<{s?: number}> = ({s = 100}) => <div style={{width: s, height: s, borderRadius: '50%', background: 'radial-gradient(circle at 35% 35%, #f3d9a0, #d9a85c 70%, #b9853c)', border: `${s / 25}px solid ${C.ink}`, position: 'relative'}}>
  {[[0.3, 0.35], [0.6, 0.3], [0.45, 0.62], [0.7, 0.6]].map(([x, y], i) => <div key={i} style={{position: 'absolute', left: s * x, top: s * y, width: s * 0.12, height: s * 0.09, borderRadius: '50%', background: '#8a5a22', opacity: 0.7}} />)}</div>;

/** 4. village: 10 people, 10 rotis; notes doubled, rotis still 10, only prices change */
const Village: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const l = L(a);
  const dbl = f >= l(566.6); const still = l(570.5); const price = l(572.0);
  return <Paper>
    {Array.from({length: 10}).map((_, i) => { const x = 130 + i * 168;
      return <React.Fragment key={i}>
        <div style={{position: 'absolute', left: x, top: 200, fontSize: 110, transform: `scale(${interpolate(f, [4 + i * 3, 12 + i * 3], [0, 1], {...clamp, easing: Easing.out(Easing.back(2))})})`}}>🧍</div>
        {[0, 1].map((k) => <div key={k} style={{position: 'absolute', left: x - 10 + k * 22, top: 350 + k * 16, opacity: k === 0 ? inn(f, l(566.2)) : inn(f, l(566.6) + i * 2), transform: `rotate(${k * 8 - 4}deg)`}}><Note w={120} v="1" /></div>)}
        <div style={{position: 'absolute', left: x + 10, top: 570, transform: `scale(${interpolate(f, [l(563.5) + i * 3, l(563.5) + i * 3 + 8], [0, 1], {...clamp, easing: Easing.out(Easing.back(2))})})`}}><Roti s={100} /></div>
      </React.Fragment>; })}
    <div style={{position: 'absolute', left: 130, top: 720, fontFamily: NUM, fontWeight: 700, fontSize: 90, color: C.ink, opacity: inn(f, l(564.0))}}>10 ×</div>
    <div style={{position: 'absolute', left: 290, top: 735, opacity: inn(f, l(564.0))}}><Roti s={80} /></div>
    <div style={{position: 'absolute', left: 700, top: 440, fontFamily: NUM, fontWeight: 700, fontSize: 110, color: C.red, opacity: dbl ? inn(f, l(566.8)) : 0}}>×2</div>
    <Stamp at={still} text="अब भी 10" x={560} y={900} size={90} color={C.green} rot={-5} />
    <div style={{position: 'absolute', left: 1240, top: 740, background: '#fff', border: `6px solid ${C.ink}`, borderRadius: 14, padding: '6px 26px', fontFamily: NUM, fontWeight: 700, fontSize: 80, color: C.ink, opacity: inn(f, price)}}>
      <span style={{display: 'inline-block', verticalAlign: 'middle'}}><Roti s={70} /></span> = {f >= price + 20 ? <span style={{color: C.red}}>2</span> : '1'}</div>
    <Stamp at={price + 20} text="दाम ×2" x={1640} y={930} size={80} rot={-7} />
  </Paper>;
};

/** 5. real wealth = goods & services; a note is only a slip for them */
const Wealth: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const l = L(a);
  const goods = ['🍞', '🏠', '👕', '🚜', '⚙️', '🩺'];
  const slips = Math.floor(interpolate(f, [l(584.3), l(587.5)], [6, 30], clamp));
  const val = interpolate(f, [l(587.2), l(590.0)], [1, 0.2], ease);
  return <Paper>
    <div style={{position: 'absolute', left: 120, top: 160, width: 760, opacity: inn(f, l(576.6))}}>
      <div style={{fontFamily: HI, fontWeight: 800, fontSize: 70, color: C.green}}>असली दौलत</div>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 22, marginTop: 20}}>
        {goods.map((g, i) => <div key={i} style={{width: 220, height: 200, borderRadius: 22, background: '#fff', border: `6px solid ${C.ink}`, fontSize: 120, textAlign: 'center', lineHeight: '190px',
          transform: `scale(${interpolate(f, [l(577.0) + i * 6, l(577.0) + i * 6 + 8], [0, 1], {...clamp, easing: Easing.out(Easing.back(2))})})`}}>{g}</div>)}</div>
    </div>
    <div style={{position: 'absolute', left: 952, top: 120, width: 14, height: 840, background: C.ink, opacity: 0.5}} />
    <div style={{position: 'absolute', left: 1060, top: 160, fontFamily: HI, fontWeight: 800, fontSize: 70, color: C.red, opacity: inn(f, l(581.6))}}>नोट = पर्ची</div>
    {Array.from({length: slips}).map((_, i) => <div key={i} style={{position: 'absolute', left: 1080 + (i % 5) * 150, top: 290 + Math.floor(i / 5) * 90, opacity: inn(f, l(581.8)), transform: `rotate(${Math.sin(i * 2.3) * 8}deg)`}}><Note w={170} v="1" /></div>)}
    <div style={{position: 'absolute', left: 1080, top: 880, width: 700, height: 50, border: `6px solid ${C.ink}`, borderRadius: 25, background: '#fff', overflow: 'hidden', opacity: inn(f, l(587.0))}}>
      <div style={{width: `${val * 100}%`, height: '100%', background: val > 0.5 ? C.green : C.red}} /></div>
    <div style={{position: 'absolute', left: 1080, top: 950, fontFamily: HI, fontWeight: 800, fontSize: 50, color: C.ink, opacity: inn(f, l(587.0))}}>1 पर्ची की क़ीमत ↓</div>
  </Paper>;
};

/** 6. central banks print by measure; Germany broke the balance */
const Balance: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const l = L(a);
  const brk = l(599.7);
  const tilt = f < brk ? Math.sin(f / 14) * 1.5 : interpolate(f, [brk, brk + 20], [0, 13], {...clamp, easing: Easing.out(Easing.back(1.6))});
  return <Paper>
    <div style={{position: 'absolute', left: 90, top: 90, display: 'flex', alignItems: 'center', gap: 20, opacity: inn(f, 4)}}>
      <div style={{fontSize: 90}}>🏛️</div>
      <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 70, color: C.ink, letterSpacing: 6}}>CENTRAL BANKS</div>
      <div style={{width: 96, height: 64, background: 'linear-gradient(#ff9933 0 33%, #fff 33% 66%, #138808 66%)', border: `4px solid ${C.ink}`}} /></div>
    <div style={{position: 'absolute', left: 950, top: 330, width: 20, height: 520, background: C.ink, borderRadius: 6}} />
    <div style={{position: 'absolute', left: 810, top: 840, width: 300, height: 40, background: C.ink, borderRadius: 10}} />
    <div style={{position: 'absolute', left: 960, top: 330, transform: `rotate(${tilt}deg)`}}>
      <div style={{position: 'absolute', left: -560, top: -10, width: 1120, height: 20, background: C.ink, borderRadius: 8}} />
      {[-520, 520].map((x) => <div key={x} style={{position: 'absolute', left: x - 170, top: 0, transform: `rotate(${-tilt}deg)`, transformOrigin: '170px 0'}}>
        <div style={{position: 'absolute', left: 168, top: 0, width: 4, height: 220, background: C.ink}} />
        <div style={{position: 'absolute', left: 0, top: 220, width: 340, height: 26, background: C.ink, borderRadius: '0 0 170px 170px'}} />
        {x < 0 ? <div style={{position: 'absolute', left: 60, top: 90, fontSize: 110}}>🏭🌾</div>
          : <div style={{position: 'absolute', left: 50, top: 100}}>
            {Array.from({length: f < brk ? 1 : 1 + Math.floor(inn(f, brk, 16) * 6)}).map((_, i) => <div key={i} style={{position: 'absolute', left: (i % 2) * 40, top: -i * 34}}><Note w={230} v="1" /></div>)}</div>}
      </div>)}
    </div>
    <div style={{position: 'absolute', left: 260, top: 900, fontFamily: HI, fontWeight: 800, fontSize: 56, color: C.ink, opacity: inn(f, l(596.0))}}>नाप-तोल ⚖️</div>
    <Stamp at={brk} text="GERMANY · 1923" x={1400} y={250} size={75} rot={6} />
  </Paper>;
};

/** 7. a question for you */
const Question: React.FC = () => {
  const f = useCurrentFrame();
  return <Paper dark>
    <div style={{position: 'absolute', top: 240, width: '100%', textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 420, color: C.gold, transform: `scale(${useSpr(2, 9)})`}}>?</div>
    <Stamp at={14} text="सवाल" x={960} y={860} size={120} color={C.gold} rot={-4} />
  </Paper>;
};
/** overlay on Hans: print -> roads & bridges -> inflation? */
const RoadsQ: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const l = L(a);
  const items = [['🖨️', 608.3], ['🛣️', 609.6], ['🌉', 610.3], ['📈?', 611.6]] as const;
  return <div style={{position: 'absolute', right: 70, top: 120, display: 'flex', gap: 16, alignItems: 'center', background: '#fbf6e9', border: `6px solid ${C.ink}`, borderRadius: 20, padding: '14px 26px', opacity: inn(f, l(608.1))}}>
    {items.map(([e, t], i) => <React.Fragment key={i}>{i === 1 || i === 3 ? <span style={{fontFamily: NUM, fontWeight: 700, fontSize: 70, color: C.ink, opacity: inn(f, l(t))}}>{i === 1 ? '➜' : '='}</span> : null}
      <span style={{fontSize: 90, fontFamily: NUM, fontWeight: 700, color: C.red, opacity: inn(f, l(t)), display: 'inline-block', transform: `scale(${interpolate(f, [l(t), l(t) + 8], [0.4, 1], ease)})`}}>{e}</span></React.Fragment>)}
  </div>;
};
const Comment: React.FC = () => {
  const f = useCurrentFrame();
  return <Paper>
    <div style={{position: 'absolute', left: 460, top: 260, width: 1000, height: 420, background: '#fff', border: `8px solid ${C.ink}`, borderRadius: 40, transform: `scale(${useSpr(2, 12)})`}}>
      <div style={{position: 'absolute', left: 60, top: 70, fontSize: 150}}>💬</div>
      {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 300, top: 110 + i * 80, width: interpolate(f, [8 + i * 8, 24 + i * 8], [0, 560 - i * 140], clamp), height: 34, borderRadius: 17, background: '#d8ccb0'}} />)}
      <div style={{position: 'absolute', left: 120, bottom: -90, width: 0, height: 0, borderLeft: '40px solid transparent', borderRight: '40px solid transparent', borderTop: `90px solid ${C.ink}`}} />
    </div>
    <div style={{position: 'absolute', top: 780, width: '100%', textAlign: 'center', fontFamily: HI, fontWeight: 800, fontSize: 80, color: C.ink, opacity: inn(f, 14)}}>👇 कमेंट</div>
  </Paper>;
};

/** 8. next story: 1923 sacks of money -> 16 years -> 1939 */
const NextStory: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const l = L(a);
  const w = interpolate(f, [l(621.0), l(624.6)], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const yr = Math.round(1923 + 16 * w);
  const dark = interpolate(f, [l(624.6), l(627.0)], [0, 1], clamp);
  return <AbsoluteFill style={{background: `linear-gradient(${C.paper}, ${C.paper2})`}}>
    <AbsoluteFill style={{background: '#120f0d', opacity: dark * 0.85}} />
    <div style={{position: 'absolute', left: 160, top: 360, opacity: 1 - dark * 0.6}}>
      <div style={{width: 300, height: 340, background: '#b08a52', border: `8px solid ${C.ink}`, borderRadius: '40% 40% 30px 30px', position: 'relative', transform: `scale(${useSpr(l(617.8), 12)})`}}>
        {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 20 + i * 70, top: -60 + (i % 2) * 20, transform: `rotate(${i * 15 - 15}deg)`}}><Note w={150} v="1,000,000" /></div>)}
      </div>
      <div style={{textAlign: 'center', marginTop: 10, fontSize: 100}}>🍞</div>
    </div>
    <div style={{position: 'absolute', left: 560, top: 600, width: 900 * w, height: 12, background: dark > 0.5 ? '#efe3c8' : C.ink}} />
    <div style={{position: 'absolute', left: 860, top: 380, fontFamily: NUM, fontWeight: 700, fontSize: 160, color: dark > 0.5 ? '#efe3c8' : C.ink, opacity: inn(f, l(621.0)), fontVariantNumeric: 'tabular-nums'}}>{yr}</div>
    <div style={{position: 'absolute', left: 900, top: 630, fontFamily: HI, fontWeight: 800, fontSize: 70, color: dark > 0.5 ? '#efe3c8' : C.ink, opacity: inn(f, l(621.6))}}>16 साल</div>
    <div style={{position: 'absolute', right: 120, top: 330, fontSize: 200, opacity: dark}}>⚔️</div>
    <Stamp at={l(624.7)} text="1939" x={1560} y={760} size={130} rot={-6} hold={0.6} />
    <Stamp at={l(617.8)} text="1923" x={310} y={230} size={100} rot={-6} />
  </AbsoluteFill>;
};
const NextVideo: React.FC = () => {
  const f = useCurrentFrame();
  return <Paper dark>
    <div style={{position: 'absolute', left: 560, top: 300, width: 800, height: 450, border: `10px solid ${C.gold}`, borderRadius: 24, background: '#1a1410', transform: `scale(${useSpr(2, 12)})`}}>
      <div style={{position: 'absolute', left: 330, top: 150, width: 0, height: 0, borderTop: '75px solid transparent', borderBottom: '75px solid transparent', borderLeft: `130px solid ${C.gold}`}} /></div>
    <div style={{position: 'absolute', top: 800, width: '100%', textAlign: 'center', fontFamily: HI, fontWeight: 800, fontSize: 80, color: '#efe3c8', opacity: inn(f, 10)}}>अगला वीडियो</div>
  </Paper>;
};

/** subscribe card over the final family wave */
const Subscribe: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame(); const s = useSpr(at, 11); if (f < at) return null; const press = f >= at + 30;
  return <div style={{position: 'absolute', left: 0, right: 0, bottom: 90, display: 'flex', justifyContent: 'center', transform: `scale(${s})`}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 24, background: '#fbf6e9', border: `6px solid ${C.ink}`, borderRadius: 26, padding: '16px 30px'}}>
      <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 70, letterSpacing: 12, color: C.ink}}>TIJORI</div>
      <div style={{background: press ? '#777' : '#d62a1f', color: '#fff', fontFamily: NUM, fontWeight: 700, fontSize: 54, padding: '8px 30px', borderRadius: 14, transform: `scale(${press ? 0.94 : 1})`}}>{press ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}</div>
      <div style={{fontSize: 64}}>🔔</div>
    </div>
  </div>;
};

const FadeOut: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{background: '#000', opacity: interpolate(f, [0, 30], [0, 1], clamp)}} />; };

export const P5: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Fonts />
    <Shake ats={[V(536.4), V(544.4), V(547.4), V(558.9), V(570.5), V(572.67), V(599.7), V(605.9), V(617.8), V(624.7)]}>
    <Seg a={532.7} b={546.9}><Hungary a={532.7} /></Seg>
    <Seg a={546.9} b={559.0}><Zimbabwe a={546.9} /></Seg>
    <Seg a={559.0} b={562.0}><KidQ /></Seg>
    <Seg a={562.0} b={573.7}><Village a={562.0} /></Seg>
    <Seg a={573.7} b={590.4}><Wealth a={573.7} /></Seg>
    <Seg a={590.4} b={601.9}><Balance a={590.4} /></Seg>
    <Reel a={601.9} b={605.4} r={0.6} />
    <Seg a={605.4} b={607.7}><Question /></Seg>
    <Reel a={607.7} b={613.1} r={6.0}><RoadsQ a={607.7} /></Reel>
    <Seg a={613.1} b={616.0}><Comment /></Seg>
    <Seg a={616.0} b={629.0}><NextStory a={616.0} /></Seg>
    <Seg a={629.0} b={630.9}><NextVideo /></Seg>
    <Reel a={630.9} b={P5_END} r={11.4}><Subscribe at={10} /></Reel>
    </Shake>
    <Sequence from={V(P5_END) - 30}><FadeOut /></Sequence>
    <Watermark />
  </AbsoluteFill>
);
