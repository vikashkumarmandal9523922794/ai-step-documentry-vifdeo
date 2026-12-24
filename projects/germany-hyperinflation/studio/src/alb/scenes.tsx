// Reusable illustrated scenes for the Albania video (no real people drawn; silhouettes only).
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, Easing} from 'remotion';
import {C, HI, NUM, clamp, inn, Person} from './common';

/** street with a "foundation" office and a long queue of silhouettes; doorOpen 0..1 */
export const QueueStreet: React.FC<{doorOpen?: number; dawn?: number; n?: number; sign?: string; panX?: number; shut?: boolean}> = ({doorOpen = 0, dawn = 0.6, n = 26, sign = 'FOUNDATION', panX = 0, shut}) => {
  const f = useCurrentFrame();
  const sky = `linear-gradient(180deg, ${dawn > 0.5 ? '#c99a6a' : '#3b4656'} 0%, ${dawn > 0.5 ? '#e7c49a' : '#6b7280'} 55%, #8b7a66 100%)`;
  return <AbsoluteFill style={{background: sky, overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: -200 + panX, top: 0, width: 2600, height: 1080}}>
      {/* back buildings */}
      {Array.from({length: 9}).map((_, i) => <div key={i} style={{position: 'absolute', left: i * 300 - 40, bottom: 300, width: 260, height: 260 + (i * 97) % 220, background: '#6d5f52', opacity: 0.55, borderTop: '6px solid #5c4f44'}}>
        {Array.from({length: 6}).map((_, j) => <div key={j} style={{position: 'absolute', left: 30 + (j % 3) * 75, top: 40 + Math.floor(j / 3) * 90, width: 40, height: 52, background: '#3b322b', opacity: 0.8}} />)}
      </div>)}
      {/* office */}
      <div style={{position: 'absolute', left: 1550, bottom: 250, width: 720, height: 560, background: 'linear-gradient(180deg,#a89a86,#8c7f6d)', border: '6px solid #4b4036', boxShadow: '0 20px 60px rgba(0,0,0,.4)'}}>
        <div style={{position: 'absolute', left: 60, right: 60, top: 40, height: 96, background: '#1f3a52', border: '5px solid #d8c08a', color: '#f2d98f', fontFamily: NUM, fontWeight: 700, fontSize: 64, letterSpacing: 10, textAlign: 'center', lineHeight: '88px'}}>{sign}</div>
        <div style={{position: 'absolute', left: 250, bottom: 0, width: 220, height: 330, background: '#20160f', border: '8px solid #4b4036', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 110, height: '100%', background: 'linear-gradient(90deg,#5a3e28,#6e4c31)', borderRight: '3px solid #2a1c12', transformOrigin: 'left', transform: `perspective(600px) rotateY(${-doorOpen * 70}deg)`}} />
          <div style={{position: 'absolute', right: 0, top: 0, width: 110, height: '100%', background: 'linear-gradient(90deg,#6e4c31,#5a3e28)', borderLeft: '3px solid #2a1c12', transformOrigin: 'right', transform: `perspective(600px) rotateY(${doorOpen * 70}deg)`}} />
          {shut && <div style={{position: 'absolute', left: 30, right: 30, top: 150, height: 22, background: '#888', border: '3px solid #333', borderRadius: 4}} />}
        </div>
        {[70, 520].map((l) => <div key={l} style={{position: 'absolute', left: l, top: 200, width: 130, height: 150, background: '#2d3a44', border: '6px solid #4b4036'}} />)}
      </div>
      {/* pavement */}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 260, background: 'linear-gradient(180deg,#7b6d5e,#5a4f44)'}} />
      {/* queue: far to near, standing with small sways; a few late-comers walking in */}
      {Array.from({length: n}).map((_, i) => {
        const x = 1760 - i * 62 - (i % 3) * 8, y = 830 + (i % 2) * 22; const h = 210 + ((i * 37) % 30);
        return <Person key={i} x={x} y={y} h={h} ph={i * 1.3} mode="stand" dir={1} col={i % 4 === 0 ? '#2a211b' : '#16110d'} child={i % 9 === 4} skirt={i % 3 === 1} cap={i % 5 === 0} />;
      })}
      {[0, 1].map((k) => { const x = interpolate(f, [0, 240], [-100 - k * 160, 140 - k * 120], clamp); return <Person key={'w' + k} x={x} y={860 + k * 14} h={225} ph={k * 2} mode={f < 240 ? 'walk' : 'stand'} />; })}
    </div>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 60%, rgba(0,0,0,.35) 100%)'}} />
  </AbsoluteFill>;
};

/** protest / armory: crowd marching right with raised fists and signs, smoke haze */
export const Crowd: React.FC<{n?: number; walk?: boolean; signs?: string[]; tint?: string; gate?: number; rifles?: boolean}> = ({n = 34, walk = true, signs = ['OUR MONEY!', 'GIVE IT BACK'], tint = '#2b1d18', gate, rifles}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: `linear-gradient(180deg, #5b3a2a 0%, #a3633f 45%, ${tint} 100%)`, overflow: 'hidden'}}>
    {/* smoke */}
    {Array.from({length: 6}).map((_, i) => <div key={i} style={{position: 'absolute', left: (i * 330 + f * (0.6 + i * 0.15)) % 2300 - 300, top: 120 + (i % 3) * 90, width: 600, height: 260, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(60,45,40,.55), transparent 70%)'}} />)}
    {gate !== undefined && <div style={{position: 'absolute', left: 1380, bottom: 230, width: 520, height: 420, background: '#4a4f45', border: '8px solid #2b2e28'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 30, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 48, letterSpacing: 8, color: '#d8d2b8'}}>ARMY DEPOT</div>
      {[0, 1].map((k) => <div key={k} style={{position: 'absolute', bottom: 0, [k ? 'right' : 'left']: 30, width: 220, height: 300, transformOrigin: k ? 'right' : 'left',
        transform: `perspective(700px) rotateY(${(k ? 1 : -1) * gate * 75}deg)`, background: 'repeating-linear-gradient(90deg,#2d302a 0 10px,#565b50 10px 34px)', border: '5px solid #1f211d'}} />)}
    </div>}
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 250, background: '#2a1d17'}} />
    {Array.from({length: n}).map((_, i) => {
      const row = i % 3; const base = (i * 97) % 1700; const x = (base + (walk ? f * (1.2 + row * 0.25) : 0)) % 1900 - 80;
      const y = 860 + row * 70; const h = 200 + row * 55;
      const mode = signs.length && i % 7 === 2 ? 'sign' : (i % 2 ? 'fist' : walk ? 'walk' : 'fist');
      return <Person key={i} x={x} y={y} h={h} ph={i * 0.9} mode={mode} sign={signs[i % signs.length]} col={row === 2 ? '#0e0a08' : row === 1 ? '#1c1411' : '#2c211c'} />;
    })}
    {rifles && Array.from({length: 7}).map((_, i) => { const x = (i * 260 + f * 1.5) % 1900; return <div key={'r' + i} style={{position: 'absolute', left: x, top: 640 - (i % 2) * 40, width: 150, height: 12, background: '#0b0807', transform: `rotate(${-35 + Math.sin(f / 9 + i) * 6}deg)`, borderRadius: 3}} />; })}
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, transparent 40%, rgba(0,0,0,.55) 100%)'}} />
  </AbsoluteFill>;
};

/** night sea with an overcrowded boat; sink 0..1 */
export const Sea: React.FC<{sink?: number; night?: boolean; boats?: number}> = ({sink = 0, night = true, boats = 1}) => {
  const f = useCurrentFrame();
  const wave = (k: number, amp: number, y: number, col: string) => {
    const pts = Array.from({length: 41}).map((_, i) => { const x = i * 50; return `${x},${y + Math.sin(i * 0.6 + f * 0.05 * (k + 1) + k) * amp}`; }).join(' ');
    return <polygon points={`0,1080 ${pts} 2000,1080`} fill={col} />;
  };
  return <AbsoluteFill style={{background: night ? 'linear-gradient(180deg,#05080d 0%,#142033 60%,#1c2b3d 100%)' : 'linear-gradient(180deg,#7d95a8,#b9c4c8)'}}>
    {night && <div style={{position: 'absolute', left: 1480, top: 120, width: 90, height: 90, borderRadius: '50%', background: '#d9d6c4', boxShadow: '0 0 80px 20px rgba(217,214,196,.25)'}} />}
    <svg width={1920} height={1080} style={{position: 'absolute'}}>{wave(0, 10, 620, '#1b2a3a')}</svg>
    {Array.from({length: boats}).map((_, b) => {
      const bx = 760 + b * 520 - (boats - 1) * 260 + Math.sin(f / 40 + b) * 20; const tilt = Math.sin(f / 22 + b) * 4 + sink * 24; const dy = sink * 170;
      return <div key={b} style={{position: 'absolute', left: bx, top: 520 + dy, width: 420, height: 170, transform: `rotate(${tilt}deg)`, opacity: 1 - sink * 0.5}}>
        {Array.from({length: 11}).map((_, i) => <div key={i} style={{position: 'absolute', left: 40 + i * 32, top: -54 - (i % 3) * 6, width: 24, height: 24, borderRadius: '50%', background: '#07090c'}} />)}
        {Array.from({length: 11}).map((_, i) => <div key={'b' + i} style={{position: 'absolute', left: 36 + i * 32, top: -32 - (i % 3) * 6, width: 30, height: 40, borderRadius: '12px 12px 0 0', background: '#07090c'}} />)}
        <div style={{position: 'absolute', left: 0, top: 0, width: 420, height: 90, background: '#0a0d12', clipPath: 'polygon(0 0,100% 0,86% 100%,10% 100%)'}} />
      </div>;
    })}
    <svg width={1920} height={1080} style={{position: 'absolute'}}>{wave(1, 16, 700, '#142131')}{wave(2, 22, 800, '#0d1724')}</svg>
    <AbsoluteFill style={{boxShadow: 'inset 0 0 300px rgba(0,0,0,.8)'}} />
  </AbsoluteFill>;
};

/** hills full of concrete bunkers popping up */
export const Bunkers: React.FC<{n?: number; at?: number}> = ({n = 60, at = 0}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: 'linear-gradient(180deg,#9fb0b4 0%,#cdbf9f 70%)'}}>
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <path d="M0,560 C300,450 560,520 820,470 C1120,410 1400,520 1920,440 L1920,1080 L0,1080Z" fill="#8c8a64" />
      <path d="M0,700 C360,620 700,700 1000,640 C1300,590 1600,680 1920,630 L1920,1080 L0,1080Z" fill="#76764f" />
      <path d="M0,860 C400,800 800,880 1200,820 C1500,780 1700,840 1920,810 L1920,1080 L0,1080Z" fill="#5f6141" />
    </svg>
    {Array.from({length: n}).map((_, i) => {
      const row = i % 3; const x = (i * 389 + row * 140) % 1900 + 10; const y = [520, 680, 860][row] + ((i * 37) % 40); const s = [0.7, 1.1, 1.6][row];
      const t0 = at + (i * 7) % 160; const k = interpolate(f, [t0, t0 + 10], [0, 1], {...clamp, easing: Easing.out(Easing.back(2))});
      return <div key={i} style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-100%) scale(${s * k})`, transformOrigin: 'bottom center'}}>
        <div style={{width: 150, height: 80, borderRadius: '75px 75px 8px 8px', background: 'radial-gradient(ellipse at 40% 30%, #d2cfc6, #8d8a83 70%)', border: '4px solid #4c4a45', position: 'relative'}}>
          <div style={{position: 'absolute', left: 40, top: 30, width: 70, height: 12, background: '#1b1a18', borderRadius: 6}} />
        </div>
      </div>;
    })}
    <AbsoluteFill style={{boxShadow: 'inset 0 0 220px rgba(0,0,0,.5)'}} />
  </AbsoluteFill>;
};

/** icon card with a big red cross / BANNED stamp */
export const BanCard: React.FC<{x: number; y: number; label: string; at: number; icon: React.ReactNode; cross?: number}> = ({x, y, label, at, icon, cross}) => {
  const f = useCurrentFrame(); const s = interpolate(f, [at, at + 10], [0, 1], {...clamp, easing: Easing.out(Easing.back(1.8))});
  const cx = cross === undefined ? 0 : interpolate(f, [cross, cross + 6], [0, 1], clamp);
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${s})`, width: 400, height: 420, background: '#efe3c8', border: `6px solid ${C.ink}`, borderRadius: 18, boxShadow: '0 24px 50px rgba(0,0,0,.6)'}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 30, height: 260, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{icon}</div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 34, textAlign: 'center', fontFamily: NUM, fontWeight: 700, fontSize: 46, letterSpacing: 4, color: C.ink}}>{label}</div>
    <svg width={400} height={420} style={{position: 'absolute', left: 0, top: 0}}>
      <line x1={70} y1={40} x2={70 + 260 * cx} y2={40 + 250 * cx} stroke={C.red} strokeWidth={20} strokeLinecap="round" />
      <line x1={330} y1={40} x2={330 - 260 * cx} y2={40 + 250 * cx} stroke={C.red} strokeWidth={20} strokeLinecap="round" opacity={cx > 0.5 ? 1 : 0} />
    </svg>
  </div>;
};

/** simple drawn icons */
export const IconHouse = () => <svg width={220} height={200}><path d="M20,100 L110,20 L200,100 Z" fill={C.red} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" /><rect x={45} y={100} width={130} height={90} fill="#d9b98a" stroke={C.ink} strokeWidth={8} /><rect x={92} y={130} width={36} height={60} fill="#6b4a2f" stroke={C.ink} strokeWidth={6} /></svg>;
export const IconSheep = () => <svg width={240} height={190}>{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={70 + (i % 3) * 45} cy={80 + Math.floor(i / 3) * 34} r={34} fill="#f6f1e6" stroke={C.ink} strokeWidth={6} />)}<ellipse cx={205} cy={80} rx={26} ry={20} fill="#3b2f27" />{[80, 120, 150, 180].map((x) => <rect key={x} x={x} y={130} width={12} height={46} fill="#3b2f27" />)}</svg>;
export const IconGold = () => <svg width={230} height={200}><circle cx={115} cy={95} r={70} fill="none" stroke={C.gold} strokeWidth={18} /><circle cx={115} cy={95} r={70} fill="none" stroke={C.ink} strokeWidth={3} /><path d="M115,10 l18,22 l-18,16 l-18,-16 z" fill="#c8e2f2" stroke={C.ink} strokeWidth={5} />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <circle key={i} cx={115 + Math.cos(i * 0.785) * 90} cy={95 + Math.sin(i * 0.785) * 90} r={7} fill={C.gold} />)}</svg>;
export const IconPlane = () => <svg width={240} height={200}><path d="M20,110 L210,70 Q235,70 220,90 L40,130 Z" fill="#4f6b84" stroke={C.ink} strokeWidth={6} /><path d="M100,95 L150,30 L170,30 L140,90 Z M90,115 L140,175 L160,175 L130,110Z" fill="#4f6b84" stroke={C.ink} strokeWidth={6} /></svg>;
export const IconTV = () => <svg width={240} height={210}><rect x={20} y={40} width={200} height={140} rx={14} fill="#3a3a3a" stroke={C.ink} strokeWidth={8} /><rect x={40} y={58} width={140} height={104} fill="#8fb3c7" /><line x1={90} y1={40} x2={60} y2={6} stroke={C.ink} strokeWidth={6} /><line x1={150} y1={40} x2={180} y2={6} stroke={C.ink} strokeWidth={6} /></svg>;
export const IconFaith = () => <svg width={240} height={210}><path d="M40,190 L40,90 L120,30 L200,90 L200,190 Z" fill="#d9c7a1" stroke={C.ink} strokeWidth={8} strokeLinejoin="round" /><path d="M120,60 L120,120 M95,82 L145,82" stroke={C.ink} strokeWidth={10} strokeLinecap="round" /><path d="M100,190 L100,145 Q120,125 140,145 L140,190" fill="#6b4a2f" stroke={C.ink} strokeWidth={6} /></svg>;
export const IconBank = () => <svg width={240} height={210}><path d="M20,70 L120,15 L220,70 Z" fill="#c9b48a" stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />{[45, 95, 145, 195].map((x) => <rect key={x} x={x - 12} y={80} width={24} height={90} fill="#e8dcc0" stroke={C.ink} strokeWidth={5} />)}<rect x={20} y={172} width={200} height={22} fill="#c9b48a" stroke={C.ink} strokeWidth={6} /></svg>;
export const IconShop = () => <svg width={240} height={210}><rect x={30} y={80} width={180} height={110} fill="#e8dcc0" stroke={C.ink} strokeWidth={8} /><path d="M20,80 L40,30 L200,30 L220,80 Z" fill={C.red} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" /><rect x={100} y={120} width={40} height={70} fill="#6b4a2f" stroke={C.ink} strokeWidth={5} /></svg>;

/** the fictional family: man (worker cap), woman, small girl -- silhouettes on a warm background */
export const Family: React.FC<{at?: number}> = ({at = 0}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill>
    <Person x={760} y={900} h={400} ph={0} mode="stand" col="#1a130f" cap />
    <Person x={980} y={905} h={360} ph={1} mode="stand" col="#2a1c16" skirt />
    <Person x={1140} y={910} h={220} ph={2} mode="stand" col="#2a1c16" child skirt />
  </AbsoluteFill>;
};

/** red-tinted "?" door for the question */
export const Question: React.FC<{text: string; at: number}> = ({text, at}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 120, right: 120, top: 760, textAlign: 'center', fontFamily: HI, fontWeight: 800, fontSize: 66, color: '#fff3d6', textShadow: '0 4px 18px #000', opacity: inn(f, at, 10)}}>{text}</div>;
};
