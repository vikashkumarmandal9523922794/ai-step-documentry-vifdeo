// ALBANIA 1997 - PART 1: disclaimer + trailer (own VO lines) + title + hook + Hoxha era + Ilir's family. Edited time 0 -> E(119.8).
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Easing, OffthreadVideo, staticFile} from 'remotion';
import {Fonts, Stamp, Shake, Paper} from '../doc/kit';
import {E, TR, NEWL, TITLE_AT, mkSeg, Lf, Watermark, Bg, Framed, BalkanMap, BL, MapLabel, Counter, Person, Clip, Chip, C, HI, NUM, clamp, inn} from './common';
import {QueueStreet, Crowd, Sea, Bunkers, BanCard, IconHouse, IconSheep, IconGold, IconPlane, IconTV, IconFaith, IconBank, IconShop, Family, Question} from './scenes';

export const A1_START = 0;
const ILN = NEWL.find((b) => b.name === 'ilir')!; const BRG = NEWL.find((b) => b.name === 'bridge')!;
export const A1_END = ILN.out + ILN.b + 1.0;
export const A1_TOTAL = Math.round(A1_END * 30) + 15;
const Seg = mkSeg(A1_START);
const F = (o: number) => Math.round((o - A1_START) * 30);
/** 3D cartoon reel (src/videos/20_a1 -> public/alb/reel1.mp4) from reel-second r */
const Reel: React.FC<{r: number; sepia?: boolean; children?: React.ReactNode}> = ({r, sepia, children}) => <AbsoluteFill style={{background: '#000'}}>
  <OffthreadVideo src={staticFile('alb/reel1.mp4')} startFrom={Math.round(r * 30)} muted style={{width: '100%', height: '100%', filter: sepia ? 'sepia(.35) saturate(.85)' : undefined}} />{children}</AbsoluteFill>;
const RS = {q_out: 0, q_in: 5.6, promise: 11.0, shut: 14.6, angry: 21.4, india: 30.0, family: 37.6};

const Disc: React.FC = () => {
  const f = useCurrentFrame();
  return <Paper dark><div style={{position: 'absolute', left: 160, right: 160, top: 330, textAlign: 'center', opacity: interpolate(f, [0, 8, 110, 120], [0, 1, 1, 0], clamp)}}>
    <div style={{fontFamily: HI, fontWeight: 600, fontSize: 56, color: '#efe3c8', lineHeight: 1.6}}>घटनाएँ और आँकड़े ऐतिहासिक स्रोतों पर आधारित हैं।<br />इलिर का परिवार एक काल्पनिक किरदार है।<br /><span style={{fontSize: 38, color: '#b9a98a'}}>यह वीडियो केवल जानकारी के लिए है, निवेश सलाह नहीं।</span></div>
  </div></Paper>;
};

/* ---------- trailer ---------- */
const T1: React.FC = () => { // "सोचिए... 50% - हर महीने"
  const f = useCurrentFrame(); const s = interpolate(f, [24, 40], [0.4, 1], {...clamp, easing: Easing.out(Easing.back(1.6))});
  return <Bg tint="#1a0806"><AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
    <div style={{transform: `scale(${s})`, opacity: inn(f, 24, 6), textAlign: 'center'}}><Counter to={50} at={24} d={40} size={330} col="#ffe7c2" suffix="%" /></div>
  </AbsoluteFill><Stamp at={78} text="EVERY MONTH" x={960} y={830} size={92} rot={-6} /></Bg>;
};
const T2: React.FC = () => { // 6 lakh weapons
  const f = useCurrentFrame();
  return <Bg src="alb/tirana97.jpg" o={0.5}>
    <Framed src="alb/tirana97.jpg" w={1000} h={666} x={700} y={520} rot={-2} at={0} dur={180} credit="Tirana, 1997 · Wikimedia Commons (Public Domain)" />
    <div style={{position: 'absolute', left: 1240, top: 360, opacity: inn(f, 30, 8)}}><Counter to={600000} at={30} d={60} size={150} suffix="+" /></div>
    <Stamp at={95} text="WEAPONS" x={1500} y={640} size={90} rot={-7} />
  </Bg>;
};
const T3: React.FC = () => { // boat sank, 80+ never reached shore
  const f = useCurrentFrame(); const sink = interpolate(f, [60, 200], [0, 1], {...clamp, easing: Easing.in(Easing.quad)});
  return <AbsoluteFill><Clip name="boat" dim={0.15 + sink * 0.45} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: inn(f, 150, 10)}}><Counter to={80} at={150} d={30} size={190} suffix="+" /></div>
    <Stamp at={185} text="NEVER REACHED SHORE" x={960} y={420} size={64} rot={-4} />
  </AbsoluteFill>;
};
const T4: React.FC = () => { // India: one scheme 15x Albania
  const f = useCurrentFrame(); const g = interpolate(f, [70, 140], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  return <Bg tint="#160c06"><div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: HI, fontWeight: 800, fontSize: 120, color: '#ff9a3c', opacity: inn(f, 0, 8), textShadow: '0 0 40px rgba(255,120,40,.5)'}}>भारत</div>
    <div style={{position: 'absolute', left: 300, top: 420, width: 1320}}>
      <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 44, color: '#e8dcc0', letterSpacing: 3, opacity: inn(f, 20)}}>ALBANIA · 3,000,000 PEOPLE</div>
      <div style={{height: 70, width: 1320 / 16.7 * inn(f, 24, 14), background: '#b9a98a', margin: '10px 0 40px'}} />
      <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 44, color: '#ffb36b', letterSpacing: 3, opacity: inn(f, 60)}}>INDIA · ONE SCHEME · 50,000,000+ INVESTORS</div>
      <div style={{height: 70, width: 1320 * g, background: C.red, marginTop: 10}} />
    </div>
    <Stamp at={145} text="15X" x={1500} y={300} size={130} rot={-10} />
  </Bg>;
};
const TitleCard: React.FC = () => {
  const f = useCurrentFrame();
  return <Paper dark><Stamp at={6} text="ALBANIA 1997" x={960} y={480} size={150} rot={-4} hold={1} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', fontFamily: NUM, fontWeight: 600, fontSize: 52, letterSpacing: 16, color: C.gold, opacity: inn(f, 30, 12)}}>THE COUNTRY THAT INVESTED EVERYTHING</div>
  </Paper>;
};

/* ---------- hook ---------- */
const Sacrifice: React.FC<{a: number}> = ({a}) => {
  const L = Lf(a);
  return <Bg tint="#120d0a">
    <BanCard x={420} y={500} label="HOUSE" at={L(E(11.2))} icon={<IconHouse />} />
    <BanCard x={960} y={500} label="SHEEP" at={L(E(12.74))} icon={<IconSheep />} />
    <BanCard x={1500} y={500} label="JEWELLERY" at={L(E(14.46))} icon={<IconGold />} />
    <Stamp at={L(E(11.9))} text="SOLD" x={440} y={440} size={70} rot={-12} />
    <Stamp at={L(E(13.5))} text="SOLD" x={980} y={440} size={70} rot={8} />
    <Stamp at={L(E(15.6))} text="SOLD" x={1520} y={440} size={70} rot={-6} />
  </Bg>;
};
const Promise: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const L = Lf(a); const s = interpolate(f, [0, 14], [0.7, 1], {...clamp, easing: Easing.out(Easing.back(1.4))});
  return <Bg tint="#120d0a"><div style={{position: 'absolute', left: 560, top: 180, width: 800, height: 640, background: '#efe3c8', transform: `rotate(-3deg) scale(${s})`, boxShadow: '0 30px 70px rgba(0,0,0,.7)', padding: 60}}>
    <div style={{fontFamily: NUM, fontWeight: 700, fontSize: 64, letterSpacing: 10, color: C.ink, borderBottom: `5px solid ${C.ink}`, paddingBottom: 12}}>RECEIPT</div>
    {[0, 1, 2, 3].map((i) => <div key={i} style={{height: 14, background: '#c8b896', width: 600 - i * 90, margin: '38px 0'}} />)}
  </div><Stamp at={L(E(18.6))} text="ONLY A PROMISE" x={960} y={640} size={80} rot={-10} /></Bg>;
};
const MapNov96: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const L = Lf(a); const z = interpolate(f, [0, 150], [0.75, 1.5], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const reveal = inn(f, L(E(22.4)), 14);
  return <AbsoluteFill><BalkanMap hl={{Albania: interpolate(reveal, [0, 1], [0, 1]) > 0.5 ? C.red : '#d9cba8'}} cam={{cx: BL.albania[0], cy: BL.albania[1], z}}>
    <MapLabel x={BL.albania[0] + 70} y={BL.albania[1] - 20} z={z} text="???" at={L(E(23.9))} size={56} col={C.red} />
  </BalkanMap><Stamp at={L(E(20.72))} text="NOV 1996" x={480} y={250} size={90} rot={-8} /></AbsoluteFill>;
};
const TwoOfThree: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const L = Lf(a);
  return <Bg tint="#120d0a">{[0, 1, 2].map((i) => { const on = i < 2 && f > L(E(28.2)) + i * 6;
    return <div key={i} style={{opacity: inn(f, i * 6, 8)}}><Person x={600 + i * 360} y={860} h={420} ph={i} mode="stand" col={on ? C.red : '#e8dcc0'} /></div>; })}
    <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', opacity: inn(f, L(E(28.2)), 10)}}><span style={{fontFamily: NUM, fontWeight: 700, fontSize: 150, color: '#fff3d6'}}>2 </span><span style={{fontFamily: NUM, fontSize: 70, color: '#b9a98a'}}>OUT OF </span><span style={{fontFamily: NUM, fontWeight: 700, fontSize: 150, color: '#fff3d6'}}>3</span></div>
  </Bg>;
};
const DoorShut: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const L = Lf(a); const k = L(E(34.0)); const z = interpolate(f, [0, k + 60], [1, 1.35], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const rattle = f > k + 12 && f < k + 60 ? Math.sin(f * 2.5) * 3 * ((f - k) % 20 < 8 ? 1 : 0) : 0;
  return <AbsoluteFill><AbsoluteFill style={{transform: `translateX(${rattle}px) scale(${z})`, transformOrigin: '72% 60%'}}>
    <QueueStreet dawn={0.2} shut sign="FOUNDATION" panX={-300} /></AbsoluteFill>
    <Stamp at={L(E(31.76))} text="JAN 1997" x={420} y={200} size={84} rot={-6} />
    <Stamp at={k + 6} text="CLOSED" x={1340} y={600} size={96} rot={8} hold={1} />
  </AbsoluteFill>;
};
const Armory: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const L = Lf(a); const gate = interpolate(f, [L(E(41.1)), L(E(43.2))], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
  return <AbsoluteFill><Crowd n={36} gate={gate} signs={['OUR MONEY!', 'GIVE IT BACK']} />
    <div style={{position: 'absolute', left: 80, top: 90, display: 'flex', gap: 18}}>
      {['SHOPKEEPERS', 'FARMERS', 'WORKERS'].map((w, i) => <div key={w} style={{background: 'rgba(15,10,8,.75)', border: `3px solid ${C.gold}`, color: '#f3e4c4', fontFamily: NUM, fontWeight: 700, fontSize: 40, letterSpacing: 4, padding: '6px 20px', opacity: inn(f, L(E([37.56, 38.82, 39.94][i])), 8)}}>{w}</div>)}
    </div>
  </AbsoluteFill>;
};
const Fall: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const L = Lf(a);
  return <Bg src="alb/tirana97.jpg" o={0.4}>
    <Framed src="alb/tirana97.jpg" w={1150} h={766} x={960} y={500} rot={1.2} at={0} dur={250} z1={1.25} credit="Tirana, 1997 · Wikimedia Commons (Public Domain)" />
    <Stamp at={L(E(44.3)) + 8} text="POLICE GONE" x={420} y={230} size={66} rot={-8} />
    <Stamp at={L(E(47.6)) + 8} text="STATE COLLAPSING" x={1450} y={880} size={62} rot={6} />
  </Bg>;
};
const Dead: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const L = Lf(a);
  return <Paper dark><div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center'}}><Counter to={2000} at={L(E(49.95))} d={50} size={260} col="#f0d9b5" prefix="~" /></div>
    <Stamp at={L(E(51.6))} text="KILLED" x={960} y={720} size={100} rot={-5} />
    {Array.from({length: 40}).map((_, i) => <div key={i} style={{position: 'absolute', left: 160 + (i % 20) * 82, top: i < 20 ? 120 : 900, width: 22, height: 50, background: '#3a2a22', opacity: inn(f, L(E(49.95)) + i, 6) * 0.8, borderRadius: '11px 11px 2px 2px'}} />)}
  </Paper>;
};
const Behind: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const L = Lf(a); const z = interpolate(f, [0, 220], [1.0, 1.6], clamp);
  return <AbsoluteFill><div style={{position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: '78% 64%'}}><QueueStreet dawn={0.1} n={0} shut panX={-300} /></div>
    <AbsoluteFill style={{background: 'rgba(40,0,0,.35)'}} />
    <div style={{position: 'absolute', left: 1100, top: 260, fontFamily: NUM, fontWeight: 700, fontSize: 300, color: '#ffdfb0', opacity: inn(f, 30, 10), textShadow: '0 0 60px rgba(255,120,60,.6)'}}>?</div>
    <Question text="उस दरवाज़े के पीछे आख़िर क्या था?" at={6} />
  </AbsoluteFill>;
};
const IndiaTease: React.FC<{a: number; over?: boolean}> = ({a, over}) => {
  const f = useCurrentFrame(); const L = Lf(a); const at = L(E(65.6));
  const W: React.FC<{children: React.ReactNode}> = ({children}) => over ? <AbsoluteFill style={{background: `rgba(14,8,4,${interpolate(f, [0, 20, at - 6, at + 6], [0, 0.15, 0.15, 0.88], clamp)})`}}><AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(10,6,3,.85) 100%)'}} />{children}</AbsoluteFill> : <Bg tint="#140804">{children}</Bg>;
  return <W>
    <div style={{position: 'absolute', left: 0, right: 0, top: over ? 740 : 230, textAlign: 'center', fontFamily: HI, fontWeight: 800, fontSize: 90, color: '#e8dcc0', opacity: inn(f, 0, 10) * interpolate(f, [at - 10, at], [1, 0.35], clamp)}}>सबसे डरावना हिस्सा…</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: over ? 890 : 420, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 70, letterSpacing: 14, color: '#b9a98a', opacity: inn(f, L(E(64.2)), 8) * interpolate(f, [at - 10, at], [1, 0.3], clamp)}}>NOT IN EUROPE</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', fontFamily: HI, fontWeight: 800, fontSize: 200, color: '#ff9a3c', opacity: inn(f, at, 10), transform: `scale(${interpolate(f, [at, at + 14], [1.4, 1], {...clamp, easing: Easing.out(Easing.cubic)})})`, textShadow: '0 0 60px rgba(255,120,40,.55)'}}>भारत</div>
  </W>;
};
const MapAlbania: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const L = Lf(a); const z = interpolate(f, [0, L(E(76.9))], [0.8, 2.1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const cx = interpolate(f, [0, L(E(76.9))], [BL.albania[0] - 160, BL.albania[0] - 60], clamp);
  return <AbsoluteFill><BalkanMap hl={{Albania: C.red, Italy: '#c9b48a'}} cam={{cx, cy: BL.albania[1], z}}>
    <MapLabel x={BL.albania[0] + 25} y={BL.albania[1] + 30} z={z} text="ALBANIA" at={6} size={46} col="#fff" />
    <MapLabel x={BL.italy[0] + 30} y={BL.italy[1]} z={z} text="ITALY" at={L(E(69.9))} size={50} />
    <MapLabel x={1040} y={495} z={z} text="ADRIATIC SEA" at={L(E(71.7))} size={30} col="#e6f0f5" />
    <MapLabel x={BL.tirana[0]} y={BL.tirana[1] - 8} z={z} text="TIRANA" at={L(E(73.3))} size={26} dot />
  </BalkanMap><Stamp at={L(E(75.2))} text="POOREST IN EUROPE" x={1380} y={900} size={64} rot={-5} /></AbsoluteFill>;
};
const Hoxha: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const L = Lf(a);
  return <Paper dark>
    <div style={{position: 'absolute', left: 340, top: 160, width: 520, height: 680, background: '#f4efe4', padding: 18, transform: 'rotate(-2deg)', boxShadow: '0 30px 70px rgba(0,0,0,.7)', opacity: inn(f, 0, 10)}}>
      <div style={{width: '100%', height: '100%', background: 'radial-gradient(ellipse at 50% 35%, #6b5d50, #2a221c)', position: 'relative', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 150, top: 120, width: 190, height: 230, borderRadius: '50% 50% 45% 45%', background: '#120e0b'}} />
        <div style={{position: 'absolute', left: 60, top: 360, width: 370, height: 400, borderRadius: '180px 180px 0 0', background: '#120e0b'}} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: -70, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 44, letterSpacing: 6, color: '#efe3c8'}}>ENVER HOXHA</div>
    </div>
    <Stamp at={L(E(77.6))} text="1944" x={1250} y={330} size={110} rot={-8} />
    <Stamp at={L(E(79.0))} text="1985" x={1450} y={540} size={110} rot={5} />
    <Stamp at={L(E(82.2))} text="DICTATOR" x={1300} y={780} size={84} rot={-4} />
  </Paper>;
};
const Bans: React.FC<{a: number}> = ({a}) => {
  const L = Lf(a);
  return <Bg tint="#120d0a">
    <BanCard x={420} y={540} label="FOREIGN TRAVEL" at={4} cross={L(E(88.4))} icon={<IconPlane />} />
    <BanCard x={960} y={540} label="FOREIGN TV" at={L(E(88.9))} cross={L(E(90.2))} icon={<IconTV />} />
    <BanCard x={1500} y={540} label="RELIGION" at={L(E(90.7))} cross={L(E(92.2))} icon={<IconFaith />} />
  </Bg>;
};
const BunkerScene: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const L = Lf(a); const z = interpolate(f, [0, 300], [1, 1.12], clamp);
  return <AbsoluteFill><AbsoluteFill style={{transform: `scale(${z})`}}><Bunkers n={90} at={L(E(94.5))} /></AbsoluteFill>
    <div style={{position: 'absolute', left: 90, top: 80, opacity: inn(f, L(E(95.5)), 10)}}><Counter to={173000} at={L(E(95.5))} d={70} size={110} col="#1d1714" suffix="+" /><div style={{fontFamily: NUM, fontWeight: 700, fontSize: 44, letterSpacing: 8, color: C.ink}}>CONCRETE BUNKERS</div></div>
    <Stamp at={L(E(100.2))} text="NO ATTACK EVER CAME" x={1300} y={200} size={60} rot={-5} />
  </AbsoluteFill>;
};
const NoMarket: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const L = Lf(a);
  return <Bg tint="#120d0a">
    <BanCard x={560} y={420} label="PRIVATE BUSINESS" at={4} cross={L(E(102.6))} icon={<IconShop />} />
    <BanCard x={1360} y={420} label="REAL BANKS" at={L(E(102.9))} cross={L(E(103.9))} icon={<IconBank />} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 800, display: 'flex', justifyContent: 'center', gap: 60}}>
      {['SHARES?', 'INTEREST?', 'INVESTMENT?'].map((w, i) => <div key={w} style={{fontFamily: TYPEF, fontSize: 62, color: '#e8dcc0', opacity: inn(f, L(E(104.3 + i * 1.0)), 8) * 0.9}}>{w}</div>)}
    </div>
  </Bg>;
};
const TYPEF = '"SpecialElite", monospace';
const Ilir: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const L = Lf(a);
  return <AbsoluteFill style={{background: 'linear-gradient(180deg,#c99a6a 0%,#e2c79c 60%,#8b7a66 100%)'}}>
    {/* factory */}
    <div style={{position: 'absolute', left: 1240, top: 260, width: 560, height: 420, background: '#7d6f60', border: '6px solid #4b4036'}}>
      <div style={{position: 'absolute', left: 60, top: -200, width: 70, height: 200, background: '#5e5246'}} /><div style={{position: 'absolute', left: 200, top: -150, width: 60, height: 150, background: '#5e5246'}} />
      {Array.from({length: 8}).map((_, i) => <div key={i} style={{position: 'absolute', left: 40 + (i % 4) * 130, top: 60 + Math.floor(i / 4) * 150, width: 80, height: 90, background: '#3b322b'}} />)}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 30, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 44, letterSpacing: 8, color: '#e8dcc0'}}>STATE FACTORY</div>
    </div>
    {Array.from({length: 3}).map((_, i) => <div key={'s' + i} style={{position: 'absolute', left: 1300 + i * 30 + Math.sin(f / 20 + i) * 20, top: 30 - ((f * 1.2 + i * 50) % 150), width: 90, height: 90, borderRadius: '50%', background: 'rgba(90,80,70,.35)'}} />)}
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 190, background: '#6d6050'}} />
    <Family at={0} />
    {[['ILIR', 760, L(E(109.8))], ['MIRA', 1000, L(E(114.2))], ['ELIRA', 1170, L(E(115.6))]].map(([n, x, at]) => <div key={n as string} style={{position: 'absolute', left: (x as number) - 100, width: 200, top: 935, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 44, letterSpacing: 6, color: '#fff3d6', opacity: inn(f, at as number, 8)}}>{n}</div>)}
    <div style={{position: 'absolute', left: 60, top: 60, background: 'rgba(15,10,8,.7)', color: '#e8dcc0', fontFamily: NUM, fontSize: 28, letterSpacing: 4, padding: '6px 16px', opacity: inn(f, 0, 8)}}>FICTIONAL FAMILY</div>
  </AbsoluteFill>;
};

export const A1: React.FC = () => {
  const stamps = [F(TR[0].out) + 78, F(TR[1].out) + 95, F(TR[2].out) + 185, F(TR[3].out) + 145, F(BRG.out) + 5, F(BRG.out + 4.15) + 15, F(TITLE_AT) + 6, F(E(11.9)), F(E(13.5)), F(E(15.6)), F(E(100.2)), F(ILN.out) + 8, F(E(20.72)), F(E(31.76)), F(E(34.0)) + 6, F(E(51.6)), F(E(77.6)), F(E(79.0)), F(E(82.2))];
  const seg = (s: number) => E(s);
  return <AbsoluteFill style={{background: '#000'}}>
    <Fonts />
    <Shake ats={stamps}>
      <Seg a={0} b={4}><Disc /></Seg>
      <Seg a={4} b={TR[1].out}><T1 /></Seg>
      <Seg a={TR[1].out} b={TR[2].out}><T2 /></Seg>
      <Seg a={TR[2].out} b={TR[3].out}><T3 /></Seg>
      <Seg a={TR[3].out} b={BRG.out}><T4 /></Seg>
      <Seg a={BRG.out} b={TITLE_AT}><Bridge /></Seg>
      <Seg a={TITLE_AT} b={seg(0)}><TitleCard /></Seg>
      <Seg a={seg(0)} b={seg(5.64)}><Reel r={RS.q_out}><Chip text="ALBANIA · 1996" at={8} x={80} y={90} /></Reel></Seg>
      <Seg a={seg(5.64)} b={seg(10.9)}><Reel r={RS.q_in}><Chip text="LIFE SAVINGS" at={10} x={80} y={90} /></Reel></Seg>
      <Seg a={seg(10.9)} b={seg(16.85)}><Sacrifice a={seg(10.9)} /></Seg>
      <Seg a={seg(16.85)} b={seg(20.45)}><Reel r={RS.promise}><PromiseStamp a={seg(16.85)} /></Reel></Seg>
      <Seg a={seg(20.45)} b={seg(26.78)}><MapNov96 a={seg(20.45)} /></Seg>
      <Seg a={seg(26.78)} b={seg(31.7)}><TwoOfThree a={seg(26.78)} /></Seg>
      <Seg a={seg(31.7)} b={seg(35.83) + 2.5}><Reel r={RS.shut} sepia><ShutStamps a={seg(31.7)} /></Reel></Seg>
      <Seg a={seg(35.83) + 2.5} b={seg(44.2)}><Reel r={RS.angry} sepia><AngryTags a={seg(35.83) + 2.5} /></Reel></Seg>
      <Seg a={seg(44.2)} b={seg(49.931) + 2.0}><Fall a={seg(44.2)} /></Seg>
      <Seg a={seg(49.931) + 2.0} b={seg(52.6)}><Dead a={seg(49.931) + 2.0} /></Seg>
      <Seg a={seg(52.6)} b={seg(60.2)}><Behind a={seg(52.6)} /></Seg>
      <Seg a={seg(60.2)} b={seg(67.6)}><Reel r={RS.india}><IndiaTease a={seg(60.2)} over /></Reel></Seg>
      <Seg a={seg(67.6)} b={seg(76.95)}><MapAlbania a={seg(67.6)} /></Seg>
      <Seg a={seg(76.95)} b={seg(84.05)}><Hoxha a={seg(76.95)} /></Seg>
      <Seg a={seg(84.05)} b={seg(92.6)}><Bans a={seg(84.05)} /></Seg>
      <Seg a={seg(92.6)} b={seg(101.379) + 3.0}><BunkerScene a={seg(92.6)} /></Seg>
      <Seg a={seg(101.379) + 3.0} b={seg(109.65)}><NoMarket a={seg(101.379) + 3.0} /></Seg>
      <Seg a={seg(109.65)} b={A1_END + 0.5}><Reel r={RS.family}><IlirTags a={seg(109.65)} /></Reel></Seg>
    </Shake>
    <Watermark />
  </AbsoluteFill>;
};

const HookQueue: React.FC<{a: number}> = ({a}) => {
  const f = useCurrentFrame(); const L = Lf(a); const pan = interpolate(f, [0, L(E(10.9))], [0, -420], {...clamp, easing: Easing.inOut(Easing.sin)});
  return <Bg tint="#0e0b09">
    <div style={{position: 'absolute', left: 160, top: 90, width: 1600, height: 860, background: '#f4efe4', padding: 18, boxShadow: '0 30px 80px rgba(0,0,0,.75)', transform: `rotate(-1deg) scale(${interpolate(f, [0, 300], [1, 1.05], clamp)})`}}>
      <div style={{width: '100%', height: '100%', overflow: 'hidden', position: 'relative', filter: 'sepia(.45) contrast(1.05)'}}><QueueStreet panX={pan} /></div>
      <div style={{position: 'absolute', left: -12, top: -18, background: C.red, color: '#fff', fontFamily: NUM, fontWeight: 700, fontSize: 26, letterSpacing: 3, padding: '3px 14px', transform: 'rotate(-3deg)'}}>RECONSTRUCTION · 1996</div>
    </div>
  </Bg>;
};

/* ---------- v2: realistic reconstruction clips ---------- */
const Bridge: React.FC = () => { // NEW line: "1997... यूरोप का एक पूरा देश, एक धोखे की वजह से टूट गया। और यही धोखा... आज भी भारत में चल रहा है। ... शुरू से शुरू करते हैं।"
  const f = useCurrentFrame(); const a = BRG.out; const S = mkSeg(a); const T = (s: number) => Math.round(s * 30);
  return <AbsoluteFill>
    <S a={a} b={a + 4.15}><Bg src="alb/tirana97.jpg" o={0.45}><Framed src="alb/tirana97.jpg" w={1100} h={732} x={980} y={540} rot={1.5} at={0} dur={130} credit="Tirana, 1997 · Wikimedia Commons (Public Domain)" /><Stamp at={T(0.15)} text="1997" x={300} y={900} size={120} rot={-6} /><Chip text="EUROPE" at={T(2.0)} x={1450} y={110} /></Bg></S>
    <S a={a + 4.15} b={a + 6.78}><Clip name="fire"><Stamp at={T(0.5)} text="ONE FRAUD" x={1350} y={820} size={90} rot={-5} /></Clip></S>
    <S a={a + 6.78} b={a + 10.58}><Bg tint="#140804">
      <div style={{position: 'absolute', left: 0, right: 0, top: 250, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 70, letterSpacing: 14, color: '#b9a98a', opacity: inn(f - T(6.78), 4, 10)}}>THE SAME FRAUD</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 400, textAlign: 'center', fontFamily: HI, fontWeight: 800, fontSize: 210, color: '#ff9a3c', opacity: inn(f - T(6.78), T(2.05), 10), transform: `scale(${interpolate(f - T(6.78), [T(2.05), T(2.05) + 14], [1.4, 1], {...clamp, easing: Easing.out(Easing.cubic)})})`, textShadow: '0 0 60px rgba(255,120,40,.55)'}}>भारत</div>
      <Chip text="STILL RUNNING TODAY" at={T(3.0)} x={700} y={780} />
    </Bg></S>
    <S a={a + 10.58} b={TITLE_AT + 0.2}><Reel r={RS.q_out + 0.3} sepia><AbsoluteFill style={{background: 'rgba(20,12,6,.3)'}} />
      <Chip text="BACK TO THE BEGINNING" at={T(1.7)} x={620} y={860} size={46} /></Reel></S>
  </AbsoluteFill>;
};
const HookClips: React.FC<{a: number}> = ({a}) => {
  const S = mkSeg(a);
  return <AbsoluteFill>
    <S a={E(0)} b={E(2.48)}><Clip name="q_wide"><Chip text="ALBANIA · 1996" at={8} x={80} y={90} /></Clip></S>
    <S a={E(2.48)} b={E(5.64)}><Clip name="q_street" /></S>
    <S a={E(5.64)} b={E(7.96)}><Clip name="q_cash"><Chip text="LIFE SAVINGS" at={10} x={80} y={90} /></Clip></S>
    <S a={E(7.96)} b={E(10.9)}><Clip name="q_wide" from={2.5} /></S>
  </AbsoluteFill>;
};
const DoorClip: React.FC = () => <Clip name="q_door"><Chip text="THE DOOR NEVER OPENED" at={10} x={80} y={90} /></Clip>;

const IlirStamp: React.FC<{a: number}> = ({a}) => { const L = Lf(a);
  return <AbsoluteFill><Stamp at={L(ILN.out) + 8} text="REMEMBER THIS NAME: ILIR" x={760} y={200} size={64} rot={-4} hold={1} /></AbsoluteFill>; };

const PromiseStamp: React.FC<{a: number}> = ({a}) => { const L = Lf(a); return <AbsoluteFill><Stamp at={L(E(18.6))} text="ONLY A PROMISE" x={1320} y={820} size={80} rot={-8} /></AbsoluteFill>; };
const ShutStamps: React.FC<{a: number}> = ({a}) => { const L = Lf(a); const k = L(E(34.0));
  return <AbsoluteFill><Stamp at={L(E(31.76))} text="JAN 1997" x={420} y={200} size={84} rot={-6} /><Stamp at={k + 6} text="CLOSED" x={1420} y={300} size={96} rot={8} hold={1} /></AbsoluteFill>; };
const AngryTags: React.FC<{a: number}> = ({a}) => { const L = Lf(a);
  return <AbsoluteFill>
    {['SHOPKEEPERS', 'FARMERS', 'WORKERS'].map((w, i) => <Chip key={w} text={w} at={L(E([37.56, 38.82, 39.94][i]))} x={[80, 440, 720][i]} y={90} />)}
    <Stamp at={L(E(41.6))} text="ARMY DEPOTS LOOTED" x={1350} y={900} size={66} rot={-5} /></AbsoluteFill>; };
const IlirTags: React.FC<{a: number}> = ({a}) => { const f = useCurrentFrame(); const L = Lf(a);
  return <AbsoluteFill>
    <AbsoluteFill style={{opacity: interpolate(f, [L(ILN.out) - 12, L(ILN.out)], [1, 0], clamp)}}>{[['ILIR', 640, L(E(110.9))], ['MIRA', 960, L(E(114.3))], ['ELIRA', 1250, L(E(115.7))]].map(([n, x, at]) => <Chip key={n as string} text={n as string} at={at as number} x={(x as number) - 70} y={940} size={44} />)}</AbsoluteFill>
    <div style={{position: 'absolute', right: 60, top: 70, background: 'rgba(15,10,8,.7)', color: '#e8dcc0', fontFamily: NUM, fontSize: 28, letterSpacing: 4, padding: '6px 16px', opacity: inn(f, 0, 8)}}>FICTIONAL FAMILY</div>
    <div style={{position: 'absolute', left: 90, bottom: 110, background: 'rgba(12,8,6,.82)', borderLeft: `10px solid ${C.red}`, padding: '14px 30px', opacity: inn(f, L(ILN.out) + 8, 8), transform: `translateX(${(1 - inn(f, L(ILN.out) + 8, 10)) * -40}px)`}}>
      <div style={{fontFamily: NUM, fontSize: 34, letterSpacing: 8, color: '#b9a98a'}}>REMEMBER THIS NAME</div><div style={{fontFamily: NUM, fontWeight: 700, fontSize: 96, letterSpacing: 10, color: '#fff3d6'}}>ILIR</div></div>
  </AbsoluteFill>; };
