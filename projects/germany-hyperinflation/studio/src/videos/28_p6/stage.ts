import {TOTAL, shotAt} from '../../engine/core/clock';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: any[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: any};
const F = (s: number) => Math.round(s * 30);
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = lf / 30, P: PersonP[] = [], extra: string[] = [s.name];
  switch (s.name) {
    case 'nohouse':   // Ilir walks away alone down the street at dusk
      P.push({who: 'man', p: [0.8 - t * 0.55, 0, 2.2], act: 'tiredWalk', expr: 'sad', gaze: [-4, 1.3, 2.2], dir: -1, pace: 0.8} as any);
      break;
    case 'phone':     // night, an Indian young man at his door reads a message: money double in 30 days
      P.push({who: 'gramin1', p: [-16.6, 0, 1.4], ...seq(lf, [[0, 'idle', 'neutral'], [F(0.9), 'lookSide', 'surprised'], [F(2.4), 'think', 'smirk'], [F(4.0), 'eureka', 'happy']]), gaze: [-16.0, 1.7, 2.0]});
      break;
    case 'queue':     // the line at the chit-fund office, one glowing empty spot: YOU?
      [['gramin3', 23.0, 1.2], ['patni', 22.6, 1.9], ['gramin4', 22.1, 2.6], ['chacha', 21.6, 3.2], ['gramin5', 21.1, 3.8], ['gramin2', 20.1, 5.0], ['gramin6', 19.6, 5.6]].forEach(([w, x, z], i) =>
        P.push({who: w as any, p: [x as number, 0, z as number], act: i % 3 ? 'idle' : 'think', expr: 'happy', gaze: [23, 1.5, 0.2], seed: 90 + i}));
      break;
  }
  return {people: P, carts: [], extra, cars: [], meters: [], things: {} as Things, clock: 0, nStoryCars: 0, fx: {}};
}
