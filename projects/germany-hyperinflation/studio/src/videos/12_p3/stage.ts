// STAGE - Germany Part 3 reel (1923): payday twice a day, savers ruined, a rich man smiles, Hans angry.
import {TOTAL, shotAt} from '../../engine/core/clock';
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
    case 'payday': {
      const go = lf > F(6.0); const u = Math.min(1, Math.max(0, (lf - F(6.0)) / F(4.5)));
      P.push({who: 'magee', p: [-2.2, 0, 6.4], ...seq(lf, [[0, 'present', 'neutral'], [F(2.6), 'idle', 'neutral']]), gaze: [-1.0, 1.5, 6.9]});
      P.push({who: 'man', p: [go ? -1.0 + 2.6 * u : -1.0, 0, 6.9], ...seq(lf, [[0, 'idle', 'happy'], [F(1.0), 'present', 'happy'], [F(3.5), 'point', 'worried'], [F(6.0), 'walk', 'worried']]), pace: go ? 1.8 : 1, gaze: go ? undefined : [1.3, 1.5, 7.1]});
      P.push({who: 'woman', p: [go ? 1.3 + 2.6 * u : 1.3, 0, 7.1], ...seq(lf, [[0, 'idle', 'worried'], [F(2.5), 'wave', 'worried'], [F(6.0), 'walk', 'worried']]), pace: go ? 1.8 : 1, basket: true, gaze: go ? undefined : [-1.0, 1.5, 6.9]});
      break;
    }
    case 'losers': {
      street(); extra.push('sepia');
      P.push({who: 'grandma', p: [-1.4, 0, 7.0], ...seq(lf, [[0, 'idle', 'sad'], [F(2.0), 'slump', 'sad']]), gaze: 'cam'});
      P.push({who: 'man', p: [-0.2, 0, 7.2], ...seq(lf, [[0, 'think', 'worried'], [F(2.5), 'slump', 'sad']]), gaze: [-0.2, 0.6, 8.0]});
      P.push({who: 'goldman', p: [1.1, 0, 6.9], ...seq(lf, [[0, 'shrug', 'worried'], [F(3.0), 'tired', 'sad']]), gaze: 'cam'});
      break;
    }
    case 'rich': {
      street();
      P.push({who: 'preacher', p: [-0.4, 0, 7.0], ...seq(lf, [[0, 'proud', 'smug'], [F(1.6), 'present', 'smirk']]), gaze: 'cam'});
      break;
    }
    case 'angry': {
      street(); extra.push('sepia');
      P.push({who: 'man', p: [-0.6, 0, 7.2], ...seq(lf, [[0, 'idle', 'sad'], [F(1.5), 'flex', 'angry'], [F(3.2), 'cheer', 'rage']]), gaze: 'cam'});
      break;
    }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra, cars: K, meters: Mt, things: th, clock: 9 + f / 30 / 120, nStoryCars: K.length, fx: {}};
}
