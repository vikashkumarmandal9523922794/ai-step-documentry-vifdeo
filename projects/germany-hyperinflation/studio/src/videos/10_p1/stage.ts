// STAGE - Germany Part 1 reel: Hans (man), Greta (woman), Liesel (kid). Shots are independent clips.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: any};
const F = (s: number) => Math.round(s * 30);
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [], extra: string[] = [], th: Things = {};
  const street = () => { K.push({p: [6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [-6.75, 0, 9.45], ry: Math.PI, col: '#a8443a'}); };
  switch (s.name) {
    case 'bakery': {
      street();
      P.push({who: 'goldman', p: [-0.2, 0, 4.75], ...seq(lf, [[0, 'idle', 'neutral'], [F(3.2), 'present', 'smug'], [F(6.5), 'shrug', 'neutral']]), gaze: [-0.5, 1.5, 6.0]});
      P.push({who: 'man', p: [-0.5, 0, 6.0], ...seq(lf, [[0, 'present', 'proud'], [F(3.6), 'idle', 'surprised'], [F(4.4), 'slump', 'shock']]), gaze: [-0.2, 1.5, 4.75]});
      P.push({who: 'shopper', p: [0.7, 0, 6.5], act: 'tired', expr: 'tired'});
      P.push({who: 'shopper2', p: [1.6, 0, 6.8], act: 'cross', expr: 'worried'});
      P.push({who: 'grandma', p: [2.5, 0, 7.1], act: 'idle', expr: 'sad'});
      break;
    }
    case 'kid': {
      extra.push('india');
      P.push({who: 'kid', p: [3.55, 0, 2.3], ...seq(lf, [[0, 'think', 'neutral'], [F(3.0), 'eureka', 'surprised'], [F(6.2), 'shrug', 'worried'], [F(9.0), 'point', 'happy']]), gaze: 'cam'});
      P.push({who: 'gramin2', p: [1.6, 0, 1.6], act: 'idle', expr: 'happy', bg: true});
      break;
    }
    case 'hans': {
      street();
      const u = Math.min(1, lf / F(3.4)), x = -4.2 + 3.6 * (u * (2 - u));
      P.push({who: 'man', p: [x, 0, 7.0], ...seq(lf, [[0, 'walk', 'happy'], [F(3.4), 'wave', 'grin'], [F(6.0), 'proud', 'happy']]), gaze: lf > F(3.2) ? 'cam' : undefined});
      P.push({who: 'youngman', p: [4.5 - lf * 0.03, 0, 6.2], act: 'walk', bg: true});
      break;
    }
    case 'family': {
      street();
      P.push({who: 'man', p: [-0.9, 0, 7.0], ...seq(lf, [[0, 'idle', 'happy'], [F(3.5), 'proud', 'proud']]), gaze: [0.1, 1.5, 7.1]});
      P.push({who: 'woman', p: [0.15, 0, 7.15], ...seq(lf, [[0, 'talk', 'happy'], [F(4), 'idle', 'happy']]), gaze: [-0.9, 1.6, 7.0]});
      P.push({who: 'kid', p: [1.0, 0, 7.35], ...seq(lf, [[0, 'bounce', 'grin'], [F(4.5), 'cheer', 'happy']]), gaze: 'cam'});
      break;
    }
    case 'paperboy': {
      street();
      P.push({who: 'kid', p: [-0.6, 0, 7.2], ...seq(lf, [[0, 'present', 'surprised'], [F(1.4), 'point', 'shock']]), gaze: 'cam'});
      P.push({who: 'shopper2', p: [0.6, 0, 7.0], act: 'idle', expr: 'worried', gaze: [-0.6, 1.0, 7.2]});
      th.paper = {p: [-0.25, 1.0, 7.45], t: Math.min(1, lf / 12)};
      break;
    }
    case 'bond': {
      street();
      P.push({who: 'magee', p: [0.4, 0, 6.6], ...seq(lf, [[0, 'talk', 'smug'], [F(3.5), 'present', 'happy'], [F(7.0), 'idle', 'smug']]), gaze: [-0.6, 1.5, 7.2]});
      P.push({who: 'man', p: [-0.6, 0, 7.2], ...seq(lf, [[0, 'idle', 'happy'], [F(3.8), 'proud', 'proud'], [F(6.5), 'flex', 'grin']]), gaze: lf > F(6.5) ? 'cam' : [0.4, 1.6, 6.6]});
      break;
    }
    case 'slump': {
      street(); extra.push('sepia');
      P.push({who: 'man', p: [-0.6, 0, 7.2], ...seq(lf, [[0, 'idle', 'worried'], [F(1.2), 'slump', 'sad']]), gaze: [-0.6, 0.2, 8.5]});
      break;
    }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra, cars: K, meters: Mt, things: th, clock: 9 + f / 30 / 120, nStoryCars: K.length, fx: {}};
}
