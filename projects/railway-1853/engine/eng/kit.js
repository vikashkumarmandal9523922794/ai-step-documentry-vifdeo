// shared cast, timing and helpers for the three parts
import TM from '../tm.js';
const { SP } = TM;
export const cast = {
  sir:   { body: 'shirt', color: '#3f86c9', color2: '#24588a', pants: '#3a3550', hair: 'short', glasses: 0, seed: 1 },
  boy1:  { body: 'shirt', color: '#fbfbff', color2: '#9aa6c8', pants: '#2f4a86', hair: 'bowl', kid: 1, seed: 2 },
  girl1: { body: 'shirt', color: '#fbfbff', color2: '#9aa6c8', pants: '#2f4a86', hair: 'long', kid: 1, seed: 3 },
  boy2:  { body: 'shirt', color: '#fbfbff', color2: '#9aa6c8', pants: '#2f4a86', hair: 'curly', hairColor: '#3a2418', kid: 1, seed: 4 },
  girl2: { body: 'shirt', color: '#fbfbff', color2: '#9aa6c8', pants: '#2f4a86', hair: 'bun', kid: 1, seed: 5 },
  gandhi:{ body: 'saree', color: '#fbf7ea', color2: '#d8c9a4', hair: 'bald', clean: 1, hairColor: '#b9b3bd', glasses: 1, mustache: 1, mustacheColor: '#b9b3bd', seed: 6 },
  khalifa:{ body: 'coat', color: '#24407c', color2: '#e4b93c', hair: 'short', hairColor: '#b9b3bd', beard: .3, beardColor: '#b9b3bd', mustache: 1, mustacheColor: '#a39cab', hat: 'fez', hatColor: '#c22a2a', fat: .35, seed: 7 },
  turk:  { body: 'coat', color: '#8d7f52', color2: '#5d5230', hair: 'short', mustache: 1, hat: 'fez', hatColor: '#a83228', seed: 8 },
  ally:  { body: 'coat', color: '#b7a26c', color2: '#7c6a3c', hair: 'short', hat: 'helmet', hatColor: '#c9b98a', seed: 9 },
  gora:  { body: 'coat', color: '#c23b34', color2: '#f0c84a', hair: 'short', hairColor: '#a8702e', mustache: 1, mustacheColor: '#a8702e', hat: 'helmet', hatColor: '#f3ead6', seed: 10 },
  saab:  { body: 'coat', color: '#3a3f52', color2: '#cfd4e2', hair: 'short', hairColor: '#a8702e', mustache: 1, mustacheColor: '#a8702e', fat: .4, seed: 11 },
  ali1:  { body: 'kurta', color: '#3d5a48', color2: '#1f3026', hair: 'short', beard: .42, mustache: 1, hat: 'karakul', hatColor: '#4a4550', seed: 12 },
  ali2:  { body: 'kurta', color: '#6b4a3a', color2: '#3a2418', hair: 'short', beard: .6, mustache: 1, hat: 'karakul', hatColor: '#3a3742', fat: .55, seed: 13 },
  mus1:  { body: 'kurta', color: '#f6f3ea', color2: '#a8a294', hair: 'short', beard: .25, hat: 'topi', hatColor: '#ffffff', seed: 14 },
  mus2:  { body: 'kurta', color: '#7fb79a', color2: '#3f6b55', hair: 'short', beard: .1, hat: 'topi', hatColor: '#f4efe2', seed: 15 },
  mus3:  { body: 'kurta', color: '#c9b48a', color2: '#7d6a42', hair: 'short', beard: .5, beardColor: '#a8a2ae', hat: 'topi', hatColor: '#ffffff', seed: 16 },
  mus4:  { body: 'shirt', color: '#8fa8d8', color2: '#4a5f90', pants: '#e9e2d0', hair: 'short', hat: 'topi', hatColor: '#3f6b55', seed: 17 },
  hin1:  { body: 'kurta', color: '#e8892c', color2: '#8a4a14', hair: 'short', hat: 'turban', hatColor: '#d8402c', mustache: 1, seed: 18 },
  hin2:  { body: 'kurta', color: '#fbf7ea', color2: '#a8a294', hair: 'short', mustache: 1, seed: 19 },
  hin3:  { body: 'saree', color: '#c8327a', color2: '#ffcf4a', hair: 'bun', bindi: 1, seed: 20 },
  hin4:  { body: 'vest', color: '#f4efe2', color2: '#a8a294', pants: '#e9dcc0', hair: 'short', hat: 'turban', hatColor: '#f0b429', mustache: 1, seed: 21 },
  net1:  { body: 'coat', color: '#e9e0c8', color2: '#8d8468', hair: 'short', glasses: 1, mustache: 1, seed: 22 },
  net2:  { body: 'kurta', color: '#cfd8ea', color2: '#5a6a90', hair: 'short', hat: 'turban', hatColor: '#f6f1e2', beard: .3, beardColor: '#a8a2ae', seed: 23 },
  guru:  { body: 'saree', color: '#f08a24', color2: '#a8501a', hair: 'long', hairColor: '#ddd8e2', beard: .95, beardColor: '#e6e2ea', mustache: 1, mustacheColor: '#e6e2ea', seed: 24 },
};
export const A = (who, x, z, o = {}) => ({ who, at: [x, z], ...o });
export const LN = [['Next Board', .5, .24, 118, '#ffe27a', 400], ['Nationalism in India', .5, .53, 104, '#f4f4ea', 400], ['भारत में राष्ट्रवाद · भाग 2', .5, .8, 84, '#a8dcff', 400]];
export const cls = (a, b) => [{ pos: a[0], look: a[1] }, { pos: b[0], look: b[1] }];
export const kidsBack = z => [A('boy1', -2.1, z, { back: 1, q: .5 }), A('girl1', -.75, z + .1, { back: 1, q: .5 }), A('boy2', .7, z + .05, { back: 1, q: .5 }), A('girl2', 2.05, z, { back: 1, q: .5 })];
export const deskRow = z => [-2.1, -.7, .7, 2.1].map((x, i) => ({ kind: 'desk', at: [x, 0, z], seed: i }));


const IN = { kaksha: { sunI: 2.05, bloom: .14 }, mahal: { sunI: 1.5, bloom: .18 }, kamra: { sunI: 1.9, bloom: .2, puppet: '#ffeedd' } };
export const SHOPS = ['CHAI', 'KIRANA', 'KAPDA', 'MITHAI', 'ATTAR'];
export const k = s => s / SP;
export function make(part) { const q = TM.P[part], V = s => (s - q.a) / SP + q.z.reduce((x, [t, z]) => x + (t <= s + 1e-6 ? z : 0), 0), shots = [];
  const S = (g, name, a, b, o) => shots.push({ moodOpts: IN[o.set], g, name, oa: a, ob: b, tl: b >= q.b + .5 ? q.tail : 0, dur: V(b) - V(a) + (b >= q.b + .5 ? q.tail : 0), abs: V(a), mood: 'din', focus: [0, 0, 0], shadowR: 9, dof: .35, ...o });
  return { S, V, done: amp => ({ fps: 30, captions: false, amp, q: .6, cast, sizes: { full: [1600, 900], panel: [820, 840], wide: [940, 480] }, shots }) }; }
