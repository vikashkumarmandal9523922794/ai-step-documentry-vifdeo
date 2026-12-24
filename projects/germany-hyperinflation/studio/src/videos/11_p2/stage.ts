// STAGE - Germany Part 2 reel (1918-1923): Munich anger, Hans worried, the rich slip away, strike, the note.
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
    case 'munich': {
      street(); extra.push('sepia');
      const crowd: [any, number, number, string][] = [['rancher', -1.8, 6.4, 'angry'], ['shopper2', -0.9, 6.9, 'rage'], ['man', 0.0, 6.5, 'angry'], ['cop', 1.0, 7.0, 'angry'], ['magee', 1.9, 6.5, 'rage'], ['youngman', -2.6, 7.2, 'angry']];
      crowd.forEach(([w, x, z, e], i) => P.push({who: w, p: [x, 0, z], ...seq(lf + i * 5, [[0, 'idle', 'worried'], [F(1.2), 'cheer', e as any], [F(4.5), 'point', e as any], [F(6.5), 'cheer', e as any]]), gaze: 'cam'}));
      break;
    }
    case 'worried': {
      street();
      P.push({who: 'man', p: [-0.6, 0, 7.2], ...seq(lf, [[0, 'think', 'worried'], [F(3.5), 'shrug', 'worried'], [F(6.5), 'slump', 'sad']]), gaze: lf > F(3.5) ? 'cam' : [-0.6, 0.6, 8.0]});
      P.push({who: 'woman', p: [0.4, 0, 7.0], ...seq(lf, [[0, 'idle', 'worried'], [F(4), 'cross', 'sad']]), gaze: [-0.6, 1.5, 7.2]});
      break;
    }
    case 'rich': {
      street();
      const u = Math.min(1, lf / F(4.4)), x = -3.4 + 6.0 * u;
      P.push({who: 'goldman', p: [x, 0, 6.9], ...seq(lf, [[0, 'walk', 'smirk']])});
      P.push({who: 'man', p: [2.2, 0, 6.0], act: 'idle', expr: 'surprised', gaze: [x, 1.4, 6.9]});
      break;
    }
    case 'think': {
      street();
      P.push({who: 'man', p: [-0.6, 0, 7.2], ...seq(lf, [[0, 'think', 'worried'], [F(3.2), 'shrug', 'surprised']]), gaze: 'cam'});
      break;
    }
    case 'strike': {
      street();
      const w: [any, number, number][] = [['rancher', -2.0, 6.0], ['man', -0.8, 6.6], ['gramin4', 0.4, 6.3], ['shopper2', 1.6, 6.6], ['youngman', 2.6, 6.1]];
      w.forEach(([who, x, z], i) => P.push({who: who === 'gramin4' ? 'cop' : who, p: [x, 0, z], ...seq(lf + i * 4, [[0, 'idle', 'neutral'], [F(1.0), 'cross', 'angry']]), gaze: 'cam'}));
      break;
    }
    case 'note': {
      street(); extra.push('sepia');
      P.push({who: 'man', p: [-0.6, 0, 7.2], ...seq(lf, [[0, 'present', 'worried'], [F(3.0), 'slump', 'sad']]), gaze: [-0.6, 0.9, 7.8]});
      break;
    }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra, cars: K, meters: Mt, things: th, clock: 9 + f / 30 / 120, nStoryCars: K.length, fx: {}};
}
