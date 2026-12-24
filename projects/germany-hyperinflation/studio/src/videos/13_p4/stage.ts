// STAGE - Germany Part 4 reel: trust returns (Rentenmark), beer-hall crowd startled (leader off-screen), Hans's lesson.
import {TOTAL, shotAt} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: any[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: any};
const F = (s: number) => Math.round(s * 30);
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [], extra: string[] = [], th: Things = {};
  const street = () => { K.push({p: [6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [-6.75, 0, 9.45], ry: Math.PI, col: '#a8443a'}); };
  switch (s.name) {
    case 'relief': {
      street();
      P.push({who: 'goldman', p: [-1.6, 0, 6.6], ...seq(lf, [[0, 'present', 'happy'], [F(3.0), 'idle', 'happy']]), gaze: [0.2, 1.5, 7.0]});
      P.push({who: 'man', p: [0.2, 0, 7.0], ...seq(lf, [[0, 'present', 'surprised'], [F(2.2), 'cheer', 'happy'], [F(4.4), 'idle', 'grin']]), gaze: [-1.6, 1.5, 6.6]});
      P.push({who: 'woman', p: [1.4, 0, 7.2], ...seq(lf, [[0, 'idle', 'worried'], [F(2.4), 'bounce', 'happy']]), basket: true, gaze: [0.2, 1.5, 7.0]});
      P.push({who: 'kid', p: [2.3, 0, 7.4], ...seq(lf, [[0, 'idle', 'neutral'], [F(2.6), 'cheer', 'happy']]), gaze: 'cam'});
      break;
    }
    case 'crowd': {
      street(); extra.push('sepia');
      const who = ['rancher', 'youngman', 'shopper', 'man', 'cop', 'shopper2'] as const;
      who.forEach((w, i) => P.push({who: w as any, p: [-2.5 + i * 1.0, 0, 6.8 + (i % 2) * 0.5], ...seq(lf, [[0, 'idle', 'neutral'], [F(0.3 + i * 0.05), 'lookSide', 'shock'], [F(1.6), 'shrug', 'surprised']]), gaze: [0, 2.2, 3.0]}));
      break;
    }
    case 'lesson': {
      street(); extra.push('sepia');
      P.push({who: 'man', p: [-0.5, 0, 7.2], ...seq(lf, [[0, 'think', 'sad'], [F(4.5), 'cross', 'tired']]), gaze: 'cam'});
      P.push({who: 'woman', p: [0.6, 0, 7.4], ...seq(lf, [[0, 'idle', 'sad'], [F(5.0), 'slump', 'tired']]), gaze: [-0.5, 1.5, 7.2]});
      break;
    }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra, cars: K, meters: Mt, things: th, clock: 9 + f / 30 / 120, nStoryCars: K.length, fx: {}};
}
