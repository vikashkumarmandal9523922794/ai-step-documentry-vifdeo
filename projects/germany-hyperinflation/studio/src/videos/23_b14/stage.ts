import {TOTAL, shotAt} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: any[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: any};
const F = (s: number) => Math.round(s * 30);
export const K1 = 1.4, K2 = 1.65;
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], extra: string[] = [];
  if (s.name === 'coins') {
    extra.push('coins');
    P.push({who: 'goldman', p: [0, 0, -0.5], ...seq(lf, [[0, 'present', 'smug'], [F(1.8), 'proud', 'grin'], [F(3.0), 'present', 'smug']]), gaze: 'cam'});
  } else {
    extra.push('trio');
    P.push({who: 'man', p: [-1.25, 0, 0], ...seq(lf, [[0, 'idle', 'neutral'], [F(K1), 'present', 'happy']]), gaze: 'cam', seed: 1});
    P.push({who: 'youngman', p: [0, 0, 0], ...seq(lf, [[0, 'idle', 'neutral'], [F(2.3), 'shrug', 'worried']]), gaze: 'cam', seed: 2});
    P.push({who: 'woman', p: [1.25, 0, 0], ...seq(lf, [[0, 'idle', 'neutral'], [F(K2), 'present', 'happy']]), gaze: 'cam', seed: 3});
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 10, nStoryCars: 0, fx: {}};
}
