// STAGE - Germany Part 5 reel: the family who paid the price; Hans asks the viewer; closing shot.
import {TOTAL, shotAt} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: any[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: any};
const F = (s: number) => Math.round(s * 30);
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [], extra: string[] = [], th: Things = {};
  K.push({p: [6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [-6.75, 0, 9.45], ry: Math.PI, col: '#a8443a'});
  switch (s.name) {
    case 'family': {
      extra.push('sepia');
      P.push({who: 'man', p: [-0.9, 0, 7.1], ...seq(lf, [[0, 'tired', 'sad'], [F(3.0), 'idle', 'sad']]), gaze: 'cam'});
      P.push({who: 'woman', p: [0.2, 0, 7.3], ...seq(lf, [[0, 'idle', 'sad']]), gaze: [-0.9, 1.5, 7.1]});
      P.push({who: 'kid', p: [1.0, 0, 7.5], ...seq(lf, [[0, 'idle', 'worried']]), gaze: 'cam'});
      break;
    }
    case 'think': {
      P.push({who: 'man', p: [-0.3, 0, 7.2], ...seq(lf, [[0, 'think', 'neutral'], [F(2.6), 'point', 'smirk']]), pointUp: true, gaze: 'cam'});
      break;
    }
    case 'final': {
      P.push({who: 'man', p: [-0.9, 0, 7.1], ...seq(lf, [[0, 'idle', 'neutral'], [F(1.5), 'wave', 'happy']]), gaze: 'cam'});
      P.push({who: 'woman', p: [0.2, 0, 7.3], ...seq(lf, [[0, 'idle', 'happy'], [F(1.8), 'wave', 'happy']]), gaze: 'cam'});
      P.push({who: 'kid', p: [1.0, 0, 7.5], ...seq(lf, [[0, 'bounce', 'happy']]), gaze: 'cam'});
      break;
    }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra, cars: K, meters: Mt, things: th, clock: 9 + f / 30 / 120, nStoryCars: K.length, fx: {}};
}
