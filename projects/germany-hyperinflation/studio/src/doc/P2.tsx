// PART 2 edit (16:9): VO 139.9-297.3 of vo_final.wav (Munich 1918 -> reparations -> Ruhr -> printing). No captions.
import React from 'react';
import {AbsoluteFill, Sequence, OffthreadVideo, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import {C, HI, NUM, TYPE, Fonts, Paper, Stamp, Note, EuropeMap, LBL, Pin, clamp, inn, useSpr} from './kit';
import {Watermark} from './P1';
import {Shake} from './kit';

export const P2_A = 139.9, P2_B = 297.3;
const V = (s: number) => Math.round((s - P2_A) * 30);
export const P2_TOTAL = V(P2_B) + 20;
const Reel: React.FC<{a: number; b: number; r: number; children?: React.ReactNode}> = ({a, b, r, children}) => (
  <Sequence from={V(a)} durationInFrames={V(b) - V(a)}><OffthreadVideo src={staticFile('p2/reel.mp4')} startFrom={Math.round(r * 30)} muted />{children}</Sequence>);
const Seg: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => <Sequence from={V(a)} durationInFrames={V(b) - V(a)}>{children}</Sequence>;
const L = (a: number) => (s: number) => Math.round((s - a) * 30);
const big = (n: number) => Math.round(n).toLocaleString('en-US');

const Sign: React.FC<{at: number}> = ({at}) => {   // beer price board over the Munich crowd
  const f = useCurrentFrame(); const s = useSpr(at, 10); if (f < at) return null;
  return <div style={{position: 'absolute', left: 1300, top: 120, width: 460, padding: 24, background: '#2a211b', border: `10px solid ${C.gold}`, transform: `rotate(4deg) scale(${s})`, textAlign: 'center', boxShadow: '0 20px 40px rgba(0,0,0,.5)'}}>
    <div style={{fontFamily: NUM, fontWeight: 600, fontSize: 60, color: '#efe3c8'}}>BEER · 1 L</div>
    <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 96, color: C.red, lineHeight: 1.1}}>+6 PFENNIG</div>
  </div>;
};

const MapMunich: React.FC = () => {
  const f = useCurrentFrame(); const [mx, my] = LBL.munich; const t = interpolate(f, [0, 60], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const cam = {cx: 960 + (mx - 960) * t, cy: 540 + (my - 540) * t, z: 1 + 1.6 * t};
  return <><EuropeMap hl={{germany: '#d9a441'}} cam={cam} dim={0.85}><Pin at={30} x={mx} y={my} label="Munich" z={cam.z} /></EuropeMap>
    <Stamp at={8} text="NOV 1918" x={360} y={150} size={120} color={C.ink} rot={-5} /></>;
};

const Bill: React.FC = () => {   // 132 billion gold marks bill unrolls
  const f = useCurrentFrame(); const len = interpolate(f, [0, 150], [200, 2600], {...clamp, easing: Easing.out(Easing.cubic)});
  const n = interpolate(f, [20, 140], [0, 132e9], {...clamp, easing: Easing.out(Easing.cubic)});
  return <Paper>
    <div style={{position: 'absolute', left: 660, top: 0, width: 600, height: 1080, overflow: 'hidden', transform: 'perspective(1400px) rotateX(28deg)', transformOrigin: '50% 0'}}>
      <div style={{position: 'absolute', left: 0, top: -2600 + len, width: 600, height: 2600, background: '#fbf6e9', borderLeft: `6px solid ${C.ink}`, borderRight: `6px solid ${C.ink}`,
        backgroundImage: 'repeating-linear-gradient(#fbf6e9 0 54px, #d7ccb5 54px 57px)'}} />
    </div>
    <div style={{position: 'absolute', top: 360, width: '100%', textAlign: 'center'}}>
      <div style={{display: 'inline-block', background: C.paper, border: `8px solid ${C.ink}`, padding: '20px 50px', boxShadow: '0 20px 40px rgba(0,0,0,.4)'}}>
        <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 150, color: C.red, lineHeight: 1}}>{big(n)}</div>
        <div style={{fontFamily: NUM, fontWeight: 600, fontSize: 70, color: C.gold, letterSpacing: 12}}>GOLD MARKS</div></div></div>
  </Paper>;
};

const GoldVsPaper: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const l = L(a);
  return <Paper>
    <div style={{position: 'absolute', left: 230, top: 330}}>
      {Array.from({length: 10}).map((_, i) => { const r = Math.floor(i / 4), c = i % 4; const at = 6 + i * 4;
        return <div key={i} style={{position: 'absolute', left: c * 130 + r * 65, top: 300 - r * 70, width: 120, height: 64, background: 'linear-gradient(160deg,#f7d774,#c9962e 60%,#8a6418)', border: `5px solid ${C.ink}`, borderRadius: 8,
          transform: `scale(${interpolate(f, [at, at + 8], [0, 1], {...clamp, easing: Easing.out(Easing.back(2))})})`}} />; })}
      <div style={{position: 'absolute', left: 150, top: 430, fontFamily: NUM, fontWeight: 700, fontSize: 110, color: C.green, opacity: inn(f, l(170.5))}}>✓</div>
    </div>
    <div style={{position: 'absolute', left: 1150, top: 380}}>
      {Array.from({length: 5}).map((_, i) => <div key={i} style={{position: 'absolute', left: i * 18, top: i * -14, transform: `rotate(${i * 4 - 8}deg)`, opacity: inn(f, l(172.4) + i * 3)}}><Note w={420} v="1,000" /></div>)}
      <div style={{position: 'absolute', left: 60, top: -120, fontFamily: NUM, fontWeight: 700, fontSize: 380, color: C.red, opacity: inn(f, l(175.0)), lineHeight: 1}}>✗</div>
    </div>
    <div style={{position: 'absolute', left: 952, top: 120, width: 14, height: 840, background: C.ink, opacity: 0.6}} />
  </Paper>;
};

const ScaleTilt: React.FC<{a: number}> = ({a}) => {   // $1 = 8.91 Mark, pan sinks; war bond melts
  const f = useCurrentFrame(); const l = L(a);
  const tilt = interpolate(f, [0, 40], [0, -12], {...clamp, easing: Easing.out(Easing.back(1.5))});
  const melt = interpolate(f, [l(185.3), l(189.0)], [0, 1], clamp);
  return <Paper>
    <div style={{position: 'absolute', left: 950, top: 400, width: 20, height: 460, background: C.ink, borderRadius: 6}} />
    <div style={{position: 'absolute', left: 810, top: 840, width: 300, height: 40, background: C.ink, borderRadius: 10}} />
    <div style={{position: 'absolute', left: 960, top: 400, transform: `rotate(${tilt}deg)`}}>
      <div style={{position: 'absolute', left: -560, top: -10, width: 1120, height: 20, background: C.ink, borderRadius: 8}} />
      {[-520, 520].map((x) => (<div key={x} style={{position: 'absolute', left: x - 170, top: 0, transform: `rotate(${-tilt}deg)`, transformOrigin: '170px 0'}}>
        <div style={{position: 'absolute', left: 168, top: 0, width: 4, height: 220, background: C.ink}} />
        <div style={{position: 'absolute', left: 0, top: 220, width: 340, height: 26, background: C.ink, borderRadius: '0 0 170px 170px'}} />
        {x < 0 ? <div style={{position: 'absolute', left: 50, top: 80, width: 240, height: 130, background: '#8fae84', border: `5px solid ${C.ink}`, borderRadius: 8, fontFamily: NUM, fontWeight: 700, fontSize: 86, textAlign: 'center', lineHeight: '120px', color: C.ink}}>$1</div>
          : <div style={{position: 'absolute', left: 10, top: 40, width: 320, height: 180, display: 'flex', flexWrap: 'wrap-reverse', justifyContent: 'center', gap: 4}}>
            {Array.from({length: 9}).map((_, i) => <div key={i} style={{width: 58, height: 58, borderRadius: '50%', background: C.gold, border: `4px solid ${C.ink}`, opacity: inn(f, 6 + i * 3)}} />)}</div>}
      </div>))}
    </div>
    <div style={{position: 'absolute', top: 70, width: '100%', textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 130, color: C.ink}}>$1 = <span style={{color: C.red}}>8.91</span> MARK</div>
    <div style={{position: 'absolute', left: 80, bottom: 80, width: 420, height: 260, background: '#f1e6c8', border: `7px double ${C.ink}`, transform: `rotate(-5deg) skewY(${melt * 8}deg) scaleY(${1 - melt * 0.6})`, transformOrigin: '50% 100%',
      opacity: inn(f, l(185.3)) * (1 - melt * 0.4), filter: `sepia(${melt})`}}>
      <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 44, textAlign: 'center', marginTop: 24}}>WAR BOND</div>
      <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 100, textAlign: 'center', color: C.red}}>5%</div></div>
  </Paper>;
};

const MoneyOut: React.FC = () => {   // capital flight arrows from Germany
  const f = useCurrentFrame(); const [gx, gy] = LBL.germany;
  const dst: [number, number, string][] = [[LBL.germany[0] - 150, LBL.germany[1] + 260, 'CHF'], [LBL.uk[0], LBL.uk[1], '£'], [LBL.germany[0] - 200, LBL.germany[1] - 120, 'ƒ'], [LBL.germany[0] - 700, LBL.germany[1] - 340, '$']];
  return <EuropeMap hl={{germany: '#c9553a', switzerland: '#8fae84', uk: '#8fae84', netherlands: '#8fae84'}} cam={{cx: gx - 150, cy: gy, z: 1.4}} dim={0.9}>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {dst.map(([x, y], i) => { const t = interpolate(f, [8 + i * 10, 40 + i * 10], [0, 1], clamp); const cx = (gx + x) / 2, cy = Math.min(gy, y) - 120;
        return <path key={i} d={`M${gx},${gy} Q${cx},${cy} ${x},${y}`} stroke={C.ink} strokeWidth={9} fill="none" strokeDasharray={1400} strokeDashoffset={1400 * (1 - t)} strokeLinecap="round" />; })}
    </svg>
    {dst.map(([x, y, s], i) => <div key={i} style={{position: 'absolute', left: x - 42, top: y - 42, width: 84, height: 84, borderRadius: '50%', background: C.gold, border: `5px solid ${C.ink}`, fontFamily: NUM, fontWeight: 700, fontSize: 40, textAlign: 'center', lineHeight: '74px',
      transform: `scale(${interpolate(f, [38 + i * 10, 46 + i * 10], [0, 1], {...clamp, easing: Easing.out(Easing.back(2))}) / 1.4})`}}>{s}</div>)}
  </EuropeMap>;
};

const Zeros: React.FC<{a: number}> = ({a}) => {   // minister's desk (no face): his words typed out + a 1 that keeps gaining zeros
  const f = useCurrentFrame(); const l = L(a);
  const type = (txt: string, t0: number, t1: number) => { const ch = Array.from(txt); return ch.slice(0, Math.floor(interpolate(f, [l(t0), l(t1)], [0, ch.length], clamp))).join(''); };
  const nz = Math.floor(interpolate(f, [l(205.1), l(208.0)], [0, 9], clamp));
  const num = (1 * 10 ** nz).toLocaleString('en-US');
  const arab = f >= l(208.1);
  return <Paper dark>
    <div style={{position: 'absolute', left: 0, right: 0, top: 700, height: 380, background: 'linear-gradient(#5a3a22,#3a2414)'}} />
    <div style={{position: 'absolute', left: 170, top: 110, width: 1080, height: 760, background: '#f6efdc', transform: 'rotate(-2deg)', boxShadow: '0 20px 50px rgba(0,0,0,.6)', padding: '50px 60px', boxSizing: 'border-box',
      backgroundImage: 'repeating-linear-gradient(#f6efdc 0 78px, #d9cdb2 78px 80px)', color: C.ink}}>
      <div style={{fontFamily: HI, fontWeight: 800, fontSize: 46, color: C.red, opacity: inn(f, l(199.6))}}>W. RATHENAU · 1922</div>
      <div style={{fontFamily: HI, fontWeight: 600, fontSize: 66, lineHeight: 1.4, marginTop: 10, minHeight: 80}}>“{type('लोग काग़ज़ पर ज़ीरो लिखते जा रहे हैं…', 205.1, 207.4)}</div>
      <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 150, color: C.red, lineHeight: 1.1, opacity: f >= l(205.1) ? 1 : 0, fontVariantNumeric: 'tabular-nums'}}>{num}</div>
      <div style={{fontFamily: HI, fontWeight: 600, fontSize: 66, lineHeight: 1.4, minHeight: 80}}>{type('अरब बोलना आसान है…', 208.1, 209.6)}</div>
      <div style={{fontFamily: HI, fontWeight: 800, fontSize: 70, lineHeight: 1.4}}>{type('लेकिन अरब होता क्या है?”', 210.1, 211.8)}</div>
    </div>
    {arab && <Stamp at={l(208.1)} text="= 1 अरब" x={1560} y={470} size={100} rot={-8} />}
    <div style={{position: 'absolute', left: 1330, top: 780, width: 520, height: 120, background: 'linear-gradient(#e8c060,#a87a1e)', border: `6px solid ${C.ink}`, transform: `perspective(600px) rotateX(18deg) scale(${useSpr(6, 13)})`,
      fontFamily: NUM, fontWeight: 700, fontSize: 52, textAlign: 'center', lineHeight: '108px', color: C.ink}}>W. RATHENAU</div>
    <Stamp at={8} text="1922" x={1650} y={170} size={110} color={C.gold} rot={6} />
  </Paper>;
};

const Forest: React.FC = () => {   // counting a billion leaves
  const f = useCurrentFrame(); const cnt = Math.floor(interpolate(f, [0, 100], [1, 47], clamp));
  return <Paper>
    {Array.from({length: 9}).map((_, i) => <div key={i} style={{position: 'absolute', left: 60 + i * 210, top: 280 + (i % 3) * 40}}>
      <div style={{position: 'absolute', left: 80, top: 260, width: 40, height: 380, background: '#5a3a22', border: `4px solid ${C.ink}`}} />
      {Array.from({length: 7}).map((__, k) => <div key={k} style={{position: 'absolute', left: Math.cos(k) * 70 + 20, top: Math.sin(k * 1.7) * 70 + 90, width: 160, height: 160, borderRadius: '50%', background: k % 2 ? '#4f7a4a' : '#3f6a3a', border: `4px solid ${C.ink}`}} />)}
    </div>)}
    <div style={{position: 'absolute', top: 60, width: '100%', textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 150, color: C.ink}}>{cnt}… <span style={{color: C.red}}>1,000,000,000?</span></div>
  </Paper>;
};

const Storm: React.FC = () => {
  const f = useCurrentFrame(); const fl = f >= 20 && f < 26 ? 1 : 0;
  return <AbsoluteFill style={{background: fl ? '#d8dcef' : 'linear-gradient(#141821,#2a2f3a)'}}>
    {Array.from({length: 8}).map((_, i) => <div key={i} style={{position: 'absolute', left: -200 + i * 300 + f * (i % 2 ? 2 : 3), top: 40 + (i % 3) * 90, width: 520, height: 240, borderRadius: 140, background: fl ? '#9aa0b6' : '#3a3f4c'}} />)}
    {fl ? <svg width={1920} height={1080} style={{position: 'absolute'}}><path d="M1100,200 L1020,480 L1090,480 L980,820" stroke="#fff" strokeWidth={14} fill="none" /></svg> : null}
  </AbsoluteFill>;
};

const Ruhr: React.FC<{a: number}> = ({a}) => {   // 1922 "no more payments" -> Jan 1923 France+Belgium occupy the Ruhr
  const f = useCurrentFrame(); const l = L(a); const [rx, ry] = LBL.ruhr;
  const t = interpolate(f, [0, 70], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const cam = {cx: 960 + (rx - 960) * t, cy: 540 + (ry - 540) * t, z: 1 + 1.8 * t};
  const inv = interpolate(f, [l(231.0), l(236.0)], [0, 1], clamp);
  const fr: [number, number][] = [[LBL.france[0] + 60, LBL.france[1] - 160], [rx - 120, ry + 20]];
  return <>
    <EuropeMap hl={{germany: '#d9a441', france: '#6f8aa6', belgium: '#6f8aa6'}} cam={cam} dim={0.85}>
      {inv > 0 && <div style={{position: 'absolute', left: rx - 70, top: ry - 50, width: 140, height: 100, borderRadius: '50%', background: `rgba(178,57,31,${0.75 * inv})`, border: `4px solid ${C.ink}`}} />}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {[fr, [[LBL.france[0] + 160, LBL.france[1] - 260], [rx - 40, ry]] as [number, number][]].map((p, i) =>
          <path key={i} d={`M${p[0][0]},${p[0][1]} L${p[1][0]},${p[1][1]}`} stroke={C.red} strokeWidth={10} strokeDasharray={600} strokeDashoffset={600 * (1 - inv)} markerEnd="" />)}
      </svg>
      <Pin at={l(233.0)} x={rx} y={ry} label="Ruhr" z={cam.z} />
    </EuropeMap>
    <Stamp at={l(226.6)} text="1922" x={300} y={160} size={110} color={C.ink} rot={-6} />
    <Stamp at={l(231.0)} text="JAN 1923" x={1520} y={160} size={110} rot={6} />
    <div style={{position: 'absolute', right: 80, bottom: 80, display: 'flex', gap: 24}}>
      {['⛏️', '🏭'].map((e, i) => <div key={i} style={{width: 160, height: 160, borderRadius: 24, background: C.paper, border: `6px solid ${C.ink}`, fontSize: 96, textAlign: 'center', lineHeight: '150px',
        transform: `scale(${interpolate(f, [l(238.4) + i * 8, l(238.4) + i * 8 + 8], [0, 1], {...clamp, easing: Easing.out(Easing.back(2))})})`}}>{e}</div>)}
    </div>
  </>;
};

const Wages: React.FC<{a: number}> = ({a}) => {   // who pays the wages?
  const f = useCurrentFrame(); const l = L(a);
  return <Paper>
    {Array.from({length: 6}).map((_, i) => <div key={i} style={{position: 'absolute', left: 260 + i * 240, top: 360, width: 200, height: 140, background: '#e8d3a0', border: `6px solid ${C.ink}`, borderRadius: 8,
      transform: `rotate(${(i % 2 ? 4 : -4)}deg) scale(${interpolate(f, [i * 4, i * 4 + 8], [0, 1], {...clamp, easing: Easing.out(Easing.back(2))})})`, fontFamily: NUM, fontWeight: 700, fontSize: 46, textAlign: 'center', lineHeight: '128px'}}>WAGES</div>)}
    <div style={{position: 'absolute', top: 560, width: '100%', textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 300, color: C.red, transform: `scale(${useSpr(l(253.0), 9)})`}}>?</div>
  </Paper>;
};

const Counters: React.FC<{a: number}> = ({a}) => {   // 133 firms, ~1,800 presses, 30+ paper mills
  const f = useCurrentFrame(); const l = L(a);
  const cards: [number, number, string, string][] = [[l(260.5), 133, '', '🏢'], [l(264.6), 1800, '~', '🖨️'], [l(270.0), 30, '+', '📜']];
  const thump = Math.max(0, Math.sin(f * 0.9)) ** 8;
  return <Paper dark>
    {Array.from({length: 24}).map((_, i) => { const t = ((f * 1.3 + i * 7) % 70) / 70; return <div key={i} style={{position: 'absolute', left: (i * 83) % 1920, top: -200 + t * 1400, transform: `rotate(${t * 400 + i * 30}deg)`, opacity: 0.55}}><Note w={170} v="1,000,000" /></div>; })}
    <div style={{position: 'absolute', top: 300, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 60}}>
      {cards.map(([at, n, pre, ic], i) => { const v = Math.round(interpolate(f, [at, at + 40], [0, n], {...clamp, easing: Easing.out(Easing.cubic)}));
        return <div key={i} style={{width: 470, height: 470, background: C.paper, border: `8px solid ${C.ink}`, borderRadius: 24, textAlign: 'center', opacity: f >= at ? 1 : 0,
          transform: `scale(${interpolate(f, [at, at + 10], [0.6, 1], {...clamp, easing: Easing.out(Easing.back(2))})})`}}>
          <div style={{fontSize: 140, marginTop: 30}}>{ic}</div>
          <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 150, color: C.red, lineHeight: 1.1}}>{pre === '~' ? '~' : ''}{v.toLocaleString('en-US')}{pre === '+' ? '+' : ''}</div></div>; })}
    </div>
  </Paper>;
};

const OneDay: React.FC<{a: number}> = ({a}) => {   // 25 Oct 1923: 120,000 trillion marks in one day
  const f = useCurrentFrame(); const l = L(a);
  const n = interpolate(f, [l(279.0), l(283.5)], [0, 1.2e17], {...clamp, easing: Easing.out(Easing.cubic)});
  return <Paper>
    <div style={{position: 'absolute', left: 120, top: 200, width: 460, height: 560, background: '#fff', border: `8px solid ${C.ink}`, borderRadius: 16, transform: `rotate(-4deg) scale(${useSpr(4, 12)})`, textAlign: 'center', overflow: 'hidden'}}>
      <div style={{background: C.red, color: '#fff', fontFamily: NUM, fontWeight: 700, fontSize: 70, padding: 10}}>OCT 1923</div>
      <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 300, color: C.ink, lineHeight: 1.3}}>25</div></div>
    <div style={{position: 'absolute', left: 660, top: 330, width: 1200}}>
      <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 100, color: C.red, opacity: f >= l(279.0) ? 1 : 0}}>{big(n)}</div>
      <div style={{fontFamily: NUM, fontWeight: 600, fontSize: 70, color: C.ink, letterSpacing: 10, opacity: inn(f, l(282.0))}}>MARK</div>
    </div>
    <Stamp at={l(284.0)} text="1 दिन" x={1250} y={820} size={130} rot={-6} />
  </Paper>;
};

const Market: React.FC<{a: number}> = ({a}) => {   // goods stay the same, notes keep piling up
  const f = useCurrentFrame(); const l = L(a);
  const pile = Math.floor(interpolate(f, [0, l(291.3)], [1, 30], clamp));
  return <Paper>
    <div style={{position: 'absolute', left: 200, top: 380, display: 'flex', gap: 40}}>
      {['🍞', '🥛', '🪨'].map((e, i) => <div key={i} style={{width: 200, height: 200, borderRadius: 24, background: '#fff', border: `6px solid ${C.ink}`, fontSize: 120, textAlign: 'center', lineHeight: '190px', opacity: inn(f, l(288.0) + i * 8)}}>{e}</div>)}
    </div>
    <div style={{position: 'absolute', left: 230, top: 640, fontFamily: NUM, fontWeight: 700, fontSize: 110, color: C.green}}>= ×1</div>
    {Array.from({length: pile}).map((_, i) => <div key={i} style={{position: 'absolute', left: 1180 + Math.sin(i * 2.1) * 120, top: 820 - i * 22, transform: `rotate(${Math.sin(i * 3.3) * 14}deg)`}}><Note w={360} v="1,000,000" /></div>)}
    <div style={{position: 'absolute', right: 80, top: 90, fontFamily: NUM, fontWeight: 700, fontSize: 130, color: C.red}}>×{pile * 10}</div>
  </Paper>;
};

const FallingNote: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame(); if (f < at) return null; const t = interpolate(f, [at, at + 120], [0, 1], clamp);
  return <div style={{position: 'absolute', left: 1180 + Math.sin(t * 9) * 80, top: -200 + t * 1000, transform: `rotate(${Math.sin(t * 7) * 30}deg)`, filter: `grayscale(${t}) brightness(${1 - t * 0.5})`}}><Note w={380} v="1,000,000,000" /></div>;
};

export const P2: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Fonts />
    <Shake ats={[V(148.77), V(198.77), V(208.1), V(142.0), V(226.6), V(231.0), V(246.5), V(284.0)]}>
    <Reel a={139.9} b={148.5} r={0}><Sign at={30} /><Stamp at={L(139.9)(142.0)} text="MUNICH · 1918" x={420} y={130} size={80} rot={-5} /></Reel>
    <Seg a={148.5} b={152.1}><MapMunich /></Seg>
    <Reel a={152.1} b={160.9} r={8.6} />
    <Seg a={160.9} b={168.3}><Bill /></Seg>
    <Seg a={168.3} b={179.5}><GoldVsPaper a={168.3} /></Seg>
    <Seg a={179.5} b={189.4}><ScaleTilt a={179.5} /></Seg>
    <Reel a={189.4} b={193.9} r={17.6} />
    <Seg a={193.9} b={198.5}><MoneyOut /></Seg>
    <Seg a={198.5} b={212.4}><Zeros a={198.5} /></Seg>
    <Seg a={212.4} b={216.0}><Forest /></Seg>
    <Reel a={216.0} b={222.3} r={22.2} />
    <Seg a={222.3} b={225.9}><Storm /></Seg>
    <Seg a={225.9} b={242.1}><Ruhr a={225.9} /></Seg>
    <Reel a={242.1} b={250.8} r={28.7}><Stamp at={L(242.1)(246.5)} text="STRIKE" x={1560} y={170} size={110} rot={6} /></Reel>
    <Seg a={250.8} b={259.6}><Wages a={250.8} /></Seg>
    <Seg a={259.6} b={274.5}><Counters a={259.6} /></Seg>
    <Seg a={274.5} b={286.6}><OneDay a={274.5} /></Seg>
    <Seg a={286.6} b={291.3}><Market a={286.6} /></Seg>
    <Reel a={291.3} b={P2_B + 0.7} r={37.6}><FallingNote at={L(291.3)(293.6)} /></Reel>
    </Shake>
    <Watermark />
  </AbsoluteFill>
);
