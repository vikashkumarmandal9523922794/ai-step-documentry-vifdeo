// PART 3 edit (16:9): VO 297.3-422.8 of vo_final.wav (prices doubling -> vicious cycle -> notes as toys/fuel -> savers ruined, debtors win). No captions.
import React from 'react';
import {AbsoluteFill, Sequence, OffthreadVideo, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import {C, HI, NUM, Fonts, Paper, Stamp, Note, Photo, Shake, clamp, inn, useSpr} from './kit';
import {Watermark} from './P1';

export const P3_A = 297.3, P3_B = 422.8;
const V = (s: number) => Math.round((s - P3_A) * 30);
export const P3_TOTAL = V(P3_B) + 20;
const Reel: React.FC<{a: number; b: number; r: number; children?: React.ReactNode}> = ({a, b, r, children}) => (
  <Sequence from={V(a)} durationInFrames={V(b) - V(a)}><OffthreadVideo src={staticFile('p3/reel.mp4')} startFrom={Math.round(r * 30)} muted />{children}</Sequence>);
const Seg: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => <Sequence from={V(a)} durationInFrames={V(b) - V(a)}>{children}</Sequence>;
const L = (a: number) => (s: number) => Math.round((s - a) * 30);
const ease = {...clamp, easing: Easing.out(Easing.cubic)};

/** 1. inflation counter 0 -> 29,500 % */
const Inflation: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const l = L(a);
  const n = interpolate(f, [l(299.0), l(302.6)], [0, 29500], ease);
  const done = f >= l(302.6); const g = done ? Math.exp(-(f - l(302.6)) / 10) : 0;
  return <Paper dark>
    <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center'}}>
      <div style={{display: 'inline-block', padding: '20px 70px', border: `8px solid ${C.gold}`, borderRadius: 20, background: '#1a1410', boxShadow: `0 0 ${20 + 60 * g}px ${C.gold}`}}>
        <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 230, color: '#f4e7c8', lineHeight: 1.05, fontVariantNumeric: 'tabular-nums'}}>{Math.round(n).toLocaleString('en-US')}%</div>
        <div style={{fontFamily: NUM, fontWeight: 600, fontSize: 56, color: C.gold, letterSpacing: 14, opacity: inn(f, l(299.5))}}>PER MONTH · हर महीने</div>
      </div>
    </div>
    <Stamp at={l(298.3)} text="OCT 1923" x={360} y={170} size={90} rot={-7} />
    <div style={{position: 'absolute', right: 160, top: 120, fontFamily: NUM, fontWeight: 700, fontSize: 200, color: C.red, opacity: inn(f, l(302.6)), transform: `translateY(${(1 - inn(f, l(302.6))) * 60}px)`}}>↑</div>
  </Paper>;
};

/** 2. calendar: Monday 100 -> Friday 200 -> Tuesday 400 */
const Doubling: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const l = L(a);
  const days = [['MO', 100, 309.9], ['FR', 200, 311.9], ['DI', 400, 314.4]] as const;
  return <Paper>
    <div style={{position: 'absolute', top: 120, width: '100%', textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 110, color: C.ink, opacity: inn(f, l(305.0))}}>
      3–4 दिन = <span style={{color: C.red}}>×2</span></div>
    {days.map(([d, v, t], i) => { const s = useSpr(l(t), 11); const h = v * 1.1;
      return <div key={d} style={{position: 'absolute', left: 330 + i * 460, bottom: 150, width: 300, textAlign: 'center', opacity: f >= l(t) ? 1 : 0}}>
        <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 96, color: i === 2 ? C.red : C.ink}}>{v}</div>
        <div style={{margin: '0 auto', width: 200, height: h * s, background: i === 2 ? C.red : C.gold, border: `6px solid ${C.ink}`, borderBottom: 'none'}} />
        <div style={{background: '#fff', border: `6px solid ${C.ink}`, borderRadius: 12, fontFamily: NUM, fontWeight: 700, fontSize: 70, color: C.ink, padding: 6}}>{d}</div>
      </div>; })}
    {[0, 1].map((i) => <div key={i} style={{position: 'absolute', left: 610 + i * 460, bottom: 420 + i * 120, fontFamily: NUM, fontWeight: 700, fontSize: 90, color: C.red, opacity: inn(f, l(days[i + 1][2]) - 4)}}>×2 ➜</div>)}
  </Paper>;
};

/** 3. India today: milk ₹50 -> ₹10,000+ in one month */
const Milk: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const l = L(a);
  const n = interpolate(f, [l(323.0), l(326.0)], [50, 10000], {...clamp, easing: Easing.in(Easing.quad)});
  const day = Math.round(interpolate(f, [l(323.0), l(326.0)], [1, 30], clamp));
  const s = useSpr(l(319.7), 11);
  return <Paper>
    <div style={{position: 'absolute', left: 150, top: 90, display: 'flex', alignItems: 'center', gap: 20, opacity: inn(f, 4)}}>
      <div style={{width: 120, height: 80, background: 'linear-gradient(#ff9933 0 33%, #fff 33% 66%, #138808 66%)', border: `5px solid ${C.ink}`}} />
      <div style={{fontFamily: HI, fontWeight: 800, fontSize: 80, color: C.ink}}>भारत · आज</div></div>
    <div style={{position: 'absolute', left: 300, top: 300, width: 330, height: 460, transform: `scale(${s}) rotate(-3deg)`, background: '#f8fbff', border: `8px solid ${C.ink}`, borderRadius: '30px 30px 16px 16px', textAlign: 'center'}}>
      <div style={{height: 120, background: C.blue, borderRadius: '20px 20px 0 0', color: '#fff', fontFamily: NUM, fontWeight: 700, fontSize: 64, lineHeight: '120px'}}>MILK</div>
      <div style={{fontSize: 150, lineHeight: '220px'}}>🥛</div>
      <div style={{fontFamily: HI, fontWeight: 800, fontSize: 56, color: C.ink}}>दूध · 1 L</div>
    </div>
    <div style={{position: 'absolute', left: 820, top: 330, width: 1000, opacity: inn(f, l(320.5))}}>
      <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 210, color: n > 60 ? C.red : C.green, lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>₹{Math.round(n).toLocaleString('en-IN')}{f >= l(326.0) ? '+' : ''}</div>
      <div style={{marginTop: 30, display: 'inline-block', background: '#fff', border: `6px solid ${C.ink}`, borderRadius: 14, padding: '8px 30px', fontFamily: HI, fontWeight: 800, fontSize: 64, color: C.ink, opacity: inn(f, l(323.0))}}>
        दिन {day} / 30</div>
    </div>
    <Stamp at={l(326.1)} text="1 महीना" x={1460} y={860} size={100} rot={-6} />
  </Paper>;
};

/** reel overlay: pay twice a day */
const PayTwice: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame(); const s = useSpr(at, 12); if (f < at) return null;
  return <div style={{position: 'absolute', right: 90, top: 110, display: 'flex', gap: 22, transform: `scale(${s})`, transformOrigin: '100% 0'}}>
    {['☀️ 12:00', '🌙 18:00'].map((t, i) => <div key={i} style={{background: '#fbf6e9', border: `6px solid ${C.ink}`, borderRadius: 14, padding: '10px 22px', fontFamily: NUM, fontWeight: 700, fontSize: 54, color: C.ink, opacity: inn(f, at + i * 14)}}>
      ✉ WAGES<br />{t}</div>)}
  </div>;
};

/** 5. morning money -> half by evening */
const Half: React.FC = () => {
  const f = useCurrentFrame(); const t = interpolate(f, [10, 60], [0, 1], ease);
  return <Paper>
    <div style={{position: 'absolute', left: 260, top: 160, fontFamily: NUM, fontWeight: 700, fontSize: 90, color: C.ink}}>08:00</div>
    <div style={{position: 'absolute', left: 1220, top: 160, fontFamily: NUM, fontWeight: 700, fontSize: 90, color: C.ink, opacity: inn(f, 10)}}>18:00</div>
    <div style={{position: 'absolute', left: 200, top: 360, width: 520, height: 420, background: C.green, border: `8px solid ${C.ink}`, borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 200}}>🍞🍞</div>
    <div style={{position: 'absolute', left: 1160, top: 360, width: 520, height: 420, border: `8px dashed ${C.ink}`, borderRadius: 20}} />
    <div style={{position: 'absolute', left: 1160, top: 360 + 210 * t, width: 520, height: 420 - 210 * t, background: C.red, border: `8px solid ${C.ink}`, borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 200}}>🍞</div>
    <div style={{position: 'absolute', left: 820, top: 470, fontFamily: NUM, fontWeight: 700, fontSize: 160, color: C.ink}}>➜</div>
    <Stamp at={50} text="½" x={1420} y={880} size={150} rot={8} />
  </Paper>;
};

/** 6. vicious cycle: buy -> prices up -> print -> more notes */
const Cycle: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const l = L(a);
  const nodes = [['💵', 'पैसा मिला', 343.5], ['🛒', 'फ़ौरन ख़रीदो', 345.5], ['📈', 'दाम ↑', 347.0], ['🖨️', 'नोट छापो', 349.5]] as const;
  const R = 300, cx = 960, cy = 560;
  const spin = interpolate(f, [l(352.6), l(355.6)], [0, 1], {...clamp, easing: Easing.in(Easing.quad)});
  const ang = (f - l(352.6) > 0 ? (f - l(352.6)) ** 1.6 * 0.4 : 0);
  return <Paper>
    <div style={{position: 'absolute', left: cx - R - 20, top: cy - R - 20, width: 2 * R + 40, height: 2 * R + 40, borderRadius: '50%', border: `14px dashed ${C.red}`, opacity: inn(f, l(341.0)), transform: `rotate(${f * 0.6 + ang}deg)`}} />
    {[0, 1, 2, 3].map((i) => { const th = (i * 90 + 45 + f * 0.6 + ang) * Math.PI / 180; const x = cx + Math.cos(th) * R, y = cy + Math.sin(th) * R;
      return <div key={i} style={{position: 'absolute', left: x - 30, top: y - 40, fontSize: 70, color: C.red, transform: `rotate(${(th * 180 / Math.PI) + 90}deg)`, opacity: inn(f, l(341.0))}}>▲</div>; })}
    {nodes.map(([e, t, at], i) => { const th = (i * 90 - 90) * Math.PI / 180; const x = cx + Math.cos(th) * R, y = cy + Math.sin(th) * R; const s = useSpr(l(at), 11);
      const lit = f >= l(at) ? Math.exp(-(f - l(at)) / 12) : 0;
      return <div key={i} style={{position: 'absolute', left: x - 170, top: y - 110, width: 340, textAlign: 'center', transform: `scale(${s * (1 + 0.08 * lit)})`}}>
        <div style={{margin: '0 auto', width: 150, height: 150, borderRadius: '50%', background: '#fff', border: `7px solid ${C.ink}`, fontSize: 86, lineHeight: '140px', boxShadow: `0 0 ${50 * lit}px ${C.gold}`}}>{e}</div>
        <div style={{marginTop: 6, display: 'inline-block', background: C.ink, color: '#f4e7c8', fontFamily: HI, fontWeight: 800, fontSize: 44, padding: '2px 18px', borderRadius: 8}}>{t}</div>
      </div>; })}
    <div style={{position: 'absolute', left: cx - 160, top: cy - 70, width: 320, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 100, color: C.red, opacity: inn(f, l(352.6)), transform: `scale(${1 + spin * 0.3})`}}>∞</div>
  </Paper>;
};

/** 7a. kids build towers from bundles of notes */
const KidsPlay: React.FC = () => {
  const f = useCurrentFrame();
  return <Paper>
    {Array.from({length: 3}).map((_, c) => Array.from({length: 8}).map((__, r) => {
      const at = 8 + c * 5 + r * 6, s = interpolate(f, [at, at + 7], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.5))});
      return <div key={c + '-' + r} style={{position: 'absolute', left: 260 + c * 520, top: 880 - r * 78, transform: `scale(${s}) rotate(${Math.sin(c * 3 + r) * 3}deg)`}}>
        <div style={{width: 280, height: 74, background: 'linear-gradient(#9aa774,#6f7d4c)', border: '3px solid #2a2418', borderRadius: 6, boxShadow: '0 4px 0 #2a2418'}}>
          <div style={{position: 'absolute', left: 120, top: 0, width: 40, height: 74, background: '#efe3c8', borderLeft: '3px solid #2a2418', borderRight: '3px solid #2a2418'}} /></div></div>;
    }))}
    {[0, 1, 2].map((c) => <div key={c} style={{position: 'absolute', left: 560 + c * 520, top: 800 + Math.abs(Math.sin(f / 6 + c)) * -20, fontSize: 150, opacity: inn(f, 4 + c * 4)}}>🧒</div>)}
    <Stamp at={10} text="1923" x={1650} y={150} size={110} rot={6} />
  </Paper>;
};

/** 7b. kids flying banknote kites */
const Kites: React.FC = () => {
  const f = useCurrentFrame();
  return <Paper>
    <AbsoluteFill style={{background: 'linear-gradient(#9cc3d8, #e8dcc0)', opacity: 0.8}} />
    {[0, 1, 2].map((i) => { const x = 380 + i * 520 + Math.sin(f / 20 + i) * 40, y = 230 + i * 40 + Math.cos(f / 17 + i * 2) * 30;
      return <React.Fragment key={i}>
        <svg style={{position: 'absolute', left: 0, top: 0}} width={1920} height={1080}><path d={`M${x} ${y + 140} Q ${x + 60} ${y + 450} ${300 + i * 520} 900`} stroke={C.ink} strokeWidth={4} fill="none" /></svg>
        <div style={{position: 'absolute', left: x - 140, top: y - 80, transform: `rotate(${-30 + Math.sin(f / 15 + i) * 10}deg)`}}><Note w={280} v="1,000,000" /></div>
        <div style={{position: 'absolute', left: 260 + i * 520, top: 860, fontSize: 130}}>🧒</div>
      </React.Fragment>; })}
  </Paper>;
};

/** 8. a pile of 100,000 marks = $1 */
const PileDollar: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const l = L(a);
  const pile = Math.floor(interpolate(f, [l(364.3), l(367.5)], [1, 42], clamp));
  return <Paper>
    {Array.from({length: pile}).map((_, i) => { const r = Math.floor(i / 6), c = i % 6;
      return <div key={i} style={{position: 'absolute', left: 120 + c * 95 + (r % 2) * 40, top: 860 - r * 70 - (c % 2) * 14, transform: `rotate(${Math.sin(i * 3.1) * 9}deg)`}}><Note w={260} v="1,000" /></div>; })}
    <div style={{position: 'absolute', left: 160, top: 120, background: '#fff', border: `6px solid ${C.ink}`, borderRadius: 14, padding: '6px 26px', fontFamily: NUM, fontWeight: 700, fontSize: 92, color: C.ink, opacity: inn(f, l(368.0))}}>100,000 MARK</div>
    <div style={{position: 'absolute', left: 940, top: 380, fontFamily: NUM, fontWeight: 700, fontSize: 220, color: C.ink, opacity: inn(f, l(369.5))}}>=</div>
    <div style={{position: 'absolute', left: 1240, top: 330, width: 500, height: 260, background: '#8fae84', border: `8px solid ${C.ink}`, borderRadius: 14, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 190, lineHeight: '250px', color: C.ink,
      transform: `scale(${useSpr(l(370.3), 10)})`}}>$1</div>
    <Stamp at={l(371.2)} text="SIRF $1" x={1490} y={760} size={100} rot={-7} />
  </Paper>;
};

/** 9. wall papered with notes */
const Wallpaper: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.floor(interpolate(f, [4, 96], [0, 48], clamp));
  return <Paper>
    <div style={{position: 'absolute', left: 160, top: 90, width: 1600, height: 820, background: '#cdb994', border: `10px solid ${C.ink}`, overflow: 'hidden'}}>
      {Array.from({length: n}).map((_, i) => { const r = Math.floor(i / 8), c = i % 8;
        return <div key={i} style={{position: 'absolute', left: c * 200 - 10, top: r * 138 - 6, transform: `rotate(${(i % 3 - 1) * 1.2}deg)`}}><Note w={214} v="1,000" /></div>; })}
      <div style={{position: 'absolute', left: 60 + (n % 8) * 200, top: 30 + Math.floor(n / 8) * 138, fontSize: 110, transform: `rotate(${Math.sin(f / 3) * 15}deg)`, opacity: n < 48 ? 1 : 0}}>🖌️</div>
    </div>
  </Paper>;
};

/** 10. burning notes give more heat than the wood they could buy */
const Burn: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const l = L(a);
  const heatW = interpolate(f, [l(380.5), l(382.5)], [0, 0.3], ease), heatN = interpolate(f, [l(382.9), l(385.0)], [0, 0.9], ease);
  const Therm: React.FC<{v: number; x: number}> = ({v, x}) => <div style={{position: 'absolute', left: x, top: 220, width: 60, height: 520, background: '#fff', border: `6px solid ${C.ink}`, borderRadius: 30, overflow: 'hidden'}}>
    <div style={{position: 'absolute', bottom: 0, width: '100%', height: `${v * 100}%`, background: C.red}} /></div>;
  return <Paper dark>
    <div style={{position: 'absolute', left: 750, top: 260, width: 420, height: 520, background: '#2b2b2b', border: `10px solid #111`, borderRadius: '20px 20px 0 0'}}>
      <div style={{position: 'absolute', left: 70, top: 200, width: 280, height: 220, background: `radial-gradient(ellipse at 50% 90%, #ffd36b ${20 + 10 * Math.sin(f / 2)}%, #e2541c 55%, #3a1006 85%)`, borderRadius: 20, overflow: 'hidden'}}>
        {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: 20 + i * 70, top: 120 - ((f * 3 + i * 40) % 140), transform: `rotate(${i * 20 - 20}deg) scale(${1 - ((f * 3 + i * 40) % 140) / 160})`}}><Note w={110} v="1,000" /></div>)}
      </div></div>
    <div style={{position: 'absolute', left: 170, top: 820, fontFamily: HI, fontWeight: 800, fontSize: 60, color: '#f4e7c8', opacity: inn(f, l(380.3))}}>🪵 लकड़ी</div>
    <div style={{position: 'absolute', left: 1500, top: 820, fontFamily: HI, fontWeight: 800, fontSize: 60, color: '#f4e7c8', opacity: inn(f, l(382.7))}}>🔥 नोट</div>
    <div style={{opacity: inn(f, l(380.3))}}><Therm v={heatW} x={260} /></div>
    <div style={{opacity: inn(f, l(382.7))}}><Therm v={heatN} x={1590} /></div>
    <div style={{position: 'absolute', left: 1440, top: 120, fontFamily: NUM, fontWeight: 700, fontSize: 120, color: C.gold, opacity: inn(f, l(384.4))}}>&gt;</div>
  </Paper>;
};

/** 11. Hans's savings turn to dust */
const Savings: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const l = L(a);
  const items = [['SAVINGS', '10,000 M', 386.3], ['LIESEL · SCHOOL', '2,000 M', 387.6], ['WAR BOND', '5,000 M', 389.2]] as const;
  const dust = interpolate(f, [l(390.4), l(391.7)], [0, 1], clamp);
  return <Paper>
    {items.map(([t, v, at], i) => { const s = useSpr(l(at), 12);
      return <div key={i} style={{position: 'absolute', left: 190 + i * 540, top: 330, width: 460, height: 340, opacity: 1 - dust, transform: `scale(${s}) translateY(${dust * 60}px) rotate(${(i - 1) * 4}deg)`}}>
        <div style={{width: '100%', height: '100%', background: i === 2 ? '#e9dcb5' : '#7a2d1f', border: `8px solid ${C.ink}`, borderRadius: 14, textAlign: 'center', color: i === 2 ? C.ink : '#f4e7c8'}}>
          <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 52, marginTop: 60, letterSpacing: 4}}>{t}</div>
          <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 96, marginTop: 30}}>{v}</div></div>
      </div>; })}
    {dust > 0 && Array.from({length: 70}).map((_, i) => { const x = 220 + (i * 137) % 1480, y0 = 330 + (i * 71) % 340;
      return <div key={i} style={{position: 'absolute', left: x + Math.sin(i) * 80 * dust, top: y0 + dust * (200 + (i % 7) * 40), width: 10, height: 10, borderRadius: '50%', background: '#8c7a5c', opacity: 1 - dust * 0.6}} />; })}
    <Stamp at={l(390.8)} text="WORTHLESS" x={960} y={520} size={150} rot={-9} hold={0.6} />
  </Paper>;
};

/** 13. the debtor: loan paid off with worthless marks; industrialist shown only as a silhouette + name */
const Loan: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const l = L(a);
  const pay = f >= l(408.4);
  return <Paper dark>
    <div style={{position: 'absolute', left: 140, top: 200, opacity: inn(f, l(405.4))}}>
      <div style={{width: 260, height: 260, borderRadius: '50%', background: '#050403', marginLeft: 80}} />
      <div style={{width: 420, height: 380, borderRadius: '200px 200px 0 0', background: '#050403', marginTop: -20}} />
      <div style={{position: 'absolute', left: 150, top: 84, fontSize: 90, color: '#f4e7c8', fontFamily: NUM, fontWeight: 700}}>?</div>
    </div>
    <div style={{position: 'absolute', left: 90, top: 880, background: C.gold, color: C.ink, fontFamily: NUM, fontWeight: 700, fontSize: 56, padding: '6px 26px', letterSpacing: 6, opacity: inn(f, l(405.8))}}>HUGO STINNES · उद्योगपति</div>
    <div style={{position: 'absolute', left: 800, top: 150, width: 820, height: 640, background: '#fbf6e9', border: `8px solid ${C.ink}`, transform: `rotate(3deg) scale(${useSpr(4, 12)})`, padding: 40, boxSizing: 'border-box'}}>
      <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 90, color: C.ink, letterSpacing: 10}}>LOAN</div>
      <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 120, color: C.blue, marginTop: 30}}>50,000,000 M</div>
      <div style={{height: 8, background: C.ink, opacity: 0.3, margin: '30px 0'}} />
      <div style={{fontFamily: NUM, fontWeight: 600, fontSize: 60, color: C.ink, opacity: 0.6}}>1913 = $12,000,000</div>
      <div style={{fontFamily: NUM, fontWeight: 600, fontSize: 60, color: C.red, opacity: inn(f, l(409.6))}}>1923 = $0.00…</div>
    </div>
    {pay && <div style={{position: 'absolute', left: 1100 - interpolate(f, [l(408.4), l(409.4)], [700, 0], ease), top: 600}}><Note w={300} v="50,000,000" /></div>}
    <Stamp at={l(410.6)} text="PAID" x={1250} y={900} size={120} rot={-8} color={C.green} hold={0.5} />
  </Paper>;
};

/** 14. what he bought: factories, mines, ships */
const Empire: React.FC = () => {
  const f = useCurrentFrame();
  const icons = ['🏭', '⛏️', '🚢', '🏭', '🏨', '⛏️', '🚢', '🏭', '📰', '🏭', '⛏️', '🚢'];
  return <Paper dark>
    <div style={{position: 'absolute', left: 260, top: 200, width: 1400, display: 'flex', flexWrap: 'wrap', gap: 40, justifyContent: 'center'}}>
      {icons.map((e, i) => <div key={i} style={{width: 180, height: 180, borderRadius: 24, background: '#2a211b', border: `6px solid ${C.gold}`, fontSize: 110, textAlign: 'center', lineHeight: '170px',
        transform: `scale(${interpolate(f, [i * 8, i * 8 + 8], [0, 1], {...clamp, easing: Easing.out(Easing.back(2))})})`}}>{e}</div>)}
    </div>
    <div style={{position: 'absolute', top: 70, width: '100%', textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 90, color: C.gold, opacity: inn(f, 6)}}>1,500+ COMPANIES</div>
  </Paper>;
};

/** 15. one country, two worlds */
const TwoWorlds: React.FC = () => {
  const f = useCurrentFrame(); const w = interpolate(f, [0, 16], [380, 960], ease);
  return <AbsoluteFill style={{background: '#000'}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: w, height: 1080, overflow: 'hidden', background: 'radial-gradient(ellipse at 50% 50%, #6a4b17, #1b1206)'}}>
      <div style={{position: 'absolute', left: 300, top: 330, fontSize: 260}}>🏰</div>
      <div style={{position: 'absolute', left: 180, top: 720, fontSize: 110}}>🍾🍖💰</div></div>
    <div style={{position: 'absolute', right: 0, top: 0, width: w, height: 1080, overflow: 'hidden', background: 'radial-gradient(ellipse at 50% 50%, #3d4146, #0e0f11)'}}>
      <div style={{position: 'absolute', right: 340, top: 330, fontSize: 260, opacity: 0.8}}>🏚️</div>
      <div style={{position: 'absolute', right: 260, top: 720, fontSize: 110, opacity: 0.8}}>🥣🕯️</div></div>
    <div style={{position: 'absolute', left: 952, top: 0, width: 16, height: 1080, background: '#f4e7c8', opacity: inn(f, 16)}} />
    <div style={{position: 'absolute', top: 80, width: '100%', textAlign: 'center', fontFamily: HI, fontWeight: 800, fontSize: 96, color: '#f4e7c8', opacity: inn(f, 22)}}>1 देश · 2 दुनिया</div>
  </AbsoluteFill>;
};

export const P3: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Fonts />
    <Shake ats={[V(355.93), V(298.3), V(326.1), V(339.4), V(371.2), V(390.8), V(410.6)]}>
    <Seg a={297.3} b={304.5}><Inflation a={297.3} /></Seg>
    <Seg a={304.5} b={316.1}><Doubling a={304.5} /></Seg>
    <Seg a={316.1} b={326.7}><Milk a={316.1} /></Seg>
    <Reel a={326.7} b={337.6} r={0}><PayTwice at={L(326.7)(328.6)} /></Reel>
    <Seg a={337.6} b={340.4}><Half /></Seg>
    <Seg a={340.4} b={355.6}><Cycle a={340.4} /></Seg>
    <Seg a={355.6} b={360.8}><KidsPlay /></Seg>
    <Seg a={360.8} b={364.0}><Kites /></Seg>
    <Seg a={364.0} b={373.0}><PileDollar a={364.0} /></Seg>
    <Seg a={373.0} b={376.5}><Photo src="arch/wall.jpg" from={0} dur={105} caption="1923 · नोटों का वॉलपेपर" credit="Bundesarchiv, Bild 102-00104 / Georg Pahl / CC-BY-SA 3.0" z0={1.05} z1={1.16} x0={0} x1={-30} /></Seg>
    <Seg a={376.5} b={385.8}><Burn a={376.5} /></Seg>
    <Seg a={385.8} b={391.9}><Savings a={385.8} /></Seg>
    <Reel a={391.9} b={399.8} r={11.2} />
    <Reel a={399.8} b={403.4} r={19.6} />
    <Seg a={403.4} b={412.0}><Loan a={403.4} /></Seg>
    <Seg a={412.0} b={416.1}><Empire /></Seg>
    <Seg a={416.1} b={418.5}><TwoWorlds /></Seg>
    <Reel a={418.5} b={P3_B + 0.7} r={23.4} />
    </Shake>
    <Watermark />
  </AbsoluteFill>
);
