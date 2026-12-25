import {TOTAL, shotAt} from '../../engine/core/clock';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: any[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: any};
const F = (s: number) => Math.round(s * 30);
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = lf / 30, P: PersonP[] = [], extra: string[] = [s.name];
  switch (s.name) {
    case 'agent':   // the chit-fund agent at the chai stall takes small instalments from villagers
      P.push({who: 'babu', p: [-9.0, 0, 4.3], ...seq(lf, [[0, 'talk', 'happy'], [F(1.4), 'present', 'smirk'], [F(3.0), 'talk', 'happy']]), gaze: [-7.2, 1.4, 4.3], dir: 1});
      [['gramin1', -7.6, 4.2, 'push'], ['patni', -6.8, 4.8, 'idle'], ['gramin3', -6.0, 4.0, 'think'], ['gramin6', -5.2, 4.7, 'idle']].forEach(([w, x, z, a], i) =>
        P.push({who: w as any, p: [x as number, 0, z as number], ...seq(lf, [[0, a as any, 'happy'], [F(1.2 + i * 0.9), 'push', 'happy'], [F(2.0 + i * 0.9), 'idle', 'happy']]), gaze: [-9.0, 1.5, 4.3], dir: -1, seed: 60 + i}));
      P.push({who: 'gramin2', p: [-12.2, 0, 1.75], sit: true, act: 'idle', expr: 'neutral', gaze: [-9, 1.3, 3]} as any);
      break;
    case 'locked':  // April 2013: the office is shut; depositors at the shutter
      [['gramin1', 21.9, 1.1, 'point', 'angry'], ['patni', 23.0, 2.2, 'think', 'worried'], ['gramin3', 24.0, 1.0, 'push', 'angry'], ['gramin4', 21.4, 2.1, 'idle', 'worried'],
       ['gramin5', 24.7, 2.0, 'point', 'angry'], ['gramin6', 22.6, 2.6, 'idle', 'sad'], ['chacha', 24.0, 2.8, 'think', 'worried'], ['gramin2', 21.0, 3.0, 'idle', 'worried']].forEach(([w, x, z, a, e], i) =>
        P.push({who: w as any, p: [x as number, 0, z as number], act: a as any, expr: e as any, gaze: [23, 1.4, 0.2], seed: 70 + i}));
      break;
    case 'agentsad':  // night: the agent alone on the charpai - he had brought his own neighbours in
      P.push({who: 'babu', p: [-12.2, 0, 1.75], sit: true, ...seq(lf, [[0, 'idle', 'sad'], [F(2.2), 'slump', 'sad'], [F(4.4), 'tired', 'sad']]), gaze: [-11.0, 0.4, 3.4]} as any);
      break;
    case 'field':   // the same agent among farmers: a known face, a 'safe' promise
      P.push({who: 'babu', p: [-33.6, 0, 3.9], ...seq(lf, [[0, 'talk', 'happy'], [F(1.8), 'present', 'smirk'], [F(3.8), 'point', 'happy']]), gaze: [-31.5, 1.5, 4.3], dir: 1});
      [['chacha', -32.0, 4.6, 'think', 'neutral'], ['gramin4', -31.1, 3.8, 'idle', 'happy'], ['gramin5', -30.2, 4.6, 'think', 'happy']].forEach(([w, x, z, a, e], i) =>
        P.push({who: w as any, p: [x as number, 0, z as number], ...seq(lf, [[0, a as any, e as any], [F(2.6 + i * 0.5), 'cheer', 'happy']]), gaze: [-33.6, 1.5, 3.9], dir: -1, seed: 80 + i}));
      break;
  }
  return {people: P, carts: [], extra, cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx: {}};
}
