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
    case 'rush': {
      const R: [any, number, number, number][] = [['grandma', -4.2, 1.2, 0.9], ['youngman', -5.0, 0.4, 1.25], ['woman', -5.8, 1.6, 1.15], ['rancher', -6.6, 0.8, 1.3], ['magee', -7.6, 1.9, 1.1], ['shopper', -8.4, 0.2, 1.2], ['shopper2', -9.4, 1.3, 1.25], ['youngwoman', -10.2, 0.6, 1.2]];
      R.forEach(([w, x0, z, v], i) => { const x = Math.min(x0 + t * v * 1.6, -0.9 - (i % 4) * 0.55); const moving = x0 + t * v * 1.6 < -0.9 - (i % 4) * 0.55;
        P.push({who: w, p: [x, 0, z + 0.6], act: moving ? 'walk' : 'point', expr: i % 2 ? 'worried' : 'angry', pace: 2.2, gaze: [1.2, 1.6, 1.2], dir: 1, seed: 30 + i}); });
      break;
    }
    case 'door':
      P.push({who: 'man', p: [-0.2, 0, 1.0], ...seq(lf, [[0, 'idle', 'worried'], [F(1.4), 'push', 'worried'], [F(3.6), 'idle', 'sad']]), gaze: [-0.2, 1.3, -0.4], dir: 1});
      [['woman', -1.1, 1.5], ['grandma', -1.9, 1.7], ['youngman', -2.8, 1.5], ['rancher', -3.7, 1.8], ['shopper2', -4.6, 1.6]].forEach(([w, x, z], i) => P.push({who: w as any, p: [x as number, 0, z as number], act: i % 2 ? 'think' : 'idle', expr: 'worried', gaze: [-0.2, 1.4, 0.2], dir: 1, seed: 40 + i}));
      break;
    case 'ilirsad':
      P.push({who: 'man', p: [-0.2, 0, 1.0], ...seq(lf, [[0, 'idle', 'sad'], [F(2.4), 'slump', 'sad'], [F(5.0), 'tired', 'sad']]), gaze: 'cam', sweat: true});
      break;
    case 'protest':
      [['youngman', -1.6, 1.2, 'cheer'], ['rancher', -0.6, 0.6, 'point'], ['shopper2', 0.5, 1.3, 'cheer'], ['magee', 1.5, 0.7, 'flex'], ['youngwoman', 2.4, 1.4, 'cheer'], ['shopper', -2.6, 0.5, 'point']].forEach(([w, x, z, a], i) => P.push({who: w as any, p: [x as number, 0, z as number], act: a as any, expr: 'angry', gaze: [0.2, 2.2, -1.5], seed: 50 + i}));
      break;
    case 'nogov':
      P.push({who: 'cop', p: [0.6 + t * 0.5, 0, 1.6], act: 'tiredWalk', expr: 'tired', gaze: [6, 1.3, 1.6], dir: 1, bg: false});
      break;
    case 'night':
      P.push({who: 'man', p: [-0.75, 0, -0.45], ...seq(lf, [[0, 'slump', 'sad'], [F(3.2), 'idle', 'sad']]), gaze: [0, 0.6, 0.4]});
      P.push({who: 'woman', p: [0.75, 0, -0.45], ...seq(lf, [[0, 'idle', 'sad'], [F(2.0), 'think', 'sad']]), gaze: [-0.75, 1.3, -0.45], seed: 4});
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 10, nStoryCars: 0, fx: {}};
}
