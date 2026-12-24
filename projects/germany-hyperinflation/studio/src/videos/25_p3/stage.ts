import {TOTAL, shotAt} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: any[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: any};
const F = (s: number) => Math.round(s * 30);
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, t = lf / 30, P: PersonP[] = [], extra: string[] = [s.name];
  switch (s.name) {
    case 'deposit':
      P.push({who: 'goldman', p: [0.75, 0, -0.3], ...seq(lf, [[0, 'present', 'smug'], [F(1.8), 'idle', 'happy'], [F(3.6), 'talk', 'smug']]), gaze: [-0.9, 1.5, 0.3], dir: -1});
      P.push({who: 'youngman', p: [-0.75, 0, 0.2], ...seq(lf, [[0, 'present', 'neutral'], [F(1.8), 'idle', 'neutral'], [F(4.0), 'cheer', 'happy']]), gaze: [0.9, 1.5, -0.3], dir: 1, seed: 7});
      break;
    case 'empty':
      P.push({who: 'goldman', p: [0, 0, 0], ...seq(lf, [[0, 'idle', 'smug'], [F(1.6), 'shrug', 'smirk'], [F(3.2), 'wink', 'smug']]), gaze: 'cam'});
      break;
    case 'chain': {
      const L = ['youngman', 'shopper2', 'woman', 'grandma', 'rancher', 'magee'] as const;
      P.push({who: 'goldman', p: [1.9, 0, 0], ...seq(lf, [[0, 'present', 'smug'], [F(4.6), 'talk', 'smug']]), gaze: [0.6, 1.5, 0], dir: -1});
      L.forEach((w, i) => P.push({who: w as any, p: [0.75 - i * 0.85, 0, i * 0.1], act: i === 0 ? (t > 2.6 ? 'cheer' : 'idle') : 'idle', expr: i === 0 && t > 2.6 ? 'happy' : 'neutral', gaze: [1.9, 1.5, 0], dir: 1, seed: 10 + i}));
      const x = -7.6 + Math.min(Math.max(t - 9.0, 0), 3.0) * 1.0;
      P.push({who: 'youngwoman', p: [x, 0, 0.7], act: t > 9 && t < 12.2 ? 'walk' : 'idle', expr: 'happy', gaze: [1.9, 1.5, 0], dir: 1, seed: 20});
      break;
    }
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 10, nStoryCars: 0, fx: {}};
}
