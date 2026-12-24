// STAGE - Albania Part 1 reel: the queue at the "Foundation", the promise, the shut door, the anger, India, Ilir's family.
import {TOTAL, shotAt} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: any[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: any};
const F = (s: number) => Math.round(s * 30);
const Q = ['grandma', 'youngman', 'shopper', 'rancher', 'youngwoman', 'shopper2', 'man'] as const;
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [], extra: string[] = [], th: Things = {};
  const street = () => { K.push({p: [6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'}, {p: [-6.75, 0, 9.45], ry: Math.PI, col: '#a8443a'}); };
  switch (s.name) {
    case 'q_out': { // a long, hopeful line outside the Foundation; one more man joins it
      K.push({p: [-6.75, 0, 9.45], ry: Math.PI, col: '#a8443a'}); extra.push('sepia');
      Q.forEach((w, i) => P.push({who: w as any, p: [-0.6 + i * 0.8, 0, 7.0 + (i % 2) * 0.25], act: i % 3 === 0 ? 'tired' : 'idle', expr: i % 2 ? 'worried' : 'neutral', gaze: [-2.0, 1.4, 6.0], seed: i}));
      const u = Math.min(1, lf / F(3.2));
      P.push({who: 'cop', p: [-4.6 + 3.2 * (u * (2 - u)), 0, 7.1], ...seq(lf, [[0, 'walk', 'worried'], [F(3.2), 'idle', 'worried']]), gaze: [-0.4, 1.4, 7.0]});
      break;
    }
    case 'q_in': { // inside: a smug clerk takes a family's life savings
      P.push({who: 'goldman', p: [-0.2, 0, 4.75], ...seq(lf, [[0, 'present', 'smug'], [F(2.6), 'talk', 'smug'], [F(4.2), 'proud', 'smug']]), gaze: [-0.5, 1.5, 6.0]});
      P.push({who: 'man', p: [-0.5, 0, 6.0], ...seq(lf, [[0, 'present', 'worried'], [F(2.2), 'idle', 'happy'], [F(4.0), 'proud', 'happy']]), gaze: [-0.2, 1.5, 4.75]});
      P.push({who: 'woman', p: [1.7, 0, 6.9], act: 'idle', expr: 'worried', gaze: [-0.2, 1.5, 4.75]});
      P.push({who: 'shopper', p: [1.5, 0, 6.8], act: 'tired', expr: 'neutral'});
      P.push({who: 'grandma', p: [2.4, 0, 7.1], act: 'idle', expr: 'worried'});
      break;
    }
    case 'promise': { // in return: only a promise
      P.push({who: 'goldman', p: [-0.2, 0, 4.75], ...seq(lf, [[0, 'present', 'grin'], [F(1.6), 'wink', 'smug']]), gaze: 'cam'});
      P.push({who: 'man', p: [-0.5, 0, 6.0], ...seq(lf, [[0, 'idle', 'happy'], [F(1.8), 'think', 'worried']]), gaze: [-0.2, 1.5, 4.75]});
      break;
    }
    case 'shut': { // January 1997: the door does not open
      street(); extra.push('sepia');
      Q.forEach((w, i) => P.push({who: w as any, p: [-1.6 + i * 0.8, 0, 6.6 + (i % 2) * 0.45],
        ...seq(lf, [[0, 'idle', 'neutral'], [F(1.2 + i * 0.12), 'lookSide', 'worried'], [F(3.4 + i * 0.1), i % 2 ? 'push' : 'shrug', 'shock']]), gaze: [0, 1.2, 3.6], seed: i}));
      break;
    }
    case 'weapons': case 'angry': { // shopkeepers, farmers, workers - the same people, now furious
      street(); extra.push('sepia');
      const W = ['shopper', 'rancher', 'man', 'youngman', 'cop', 'shopper2', 'youngwoman'] as const;
      W.forEach((w, i) => P.push({who: w as any, p: [-2.4 + i * 0.8, 0, 6.8 + (i % 2) * 0.5], ...seq(lf, [[0, 'idle', 'angry'], [F(0.6 + i * 0.3), 'flex', 'angry'], [F(3.0 + i * 0.2), 'cheer', 'rage'], [F(5.6), 'point', 'rage']]), gaze: [0, 2.0, 3.0], seed: i}));
      break;
    }
    case 'sac': { // everything handed over: house papers, sheep money, wedding jewellery
      P.push({who: 'goldman', p: [-0.2, 0, 4.75], ...seq(lf, [[0, 'present', 'smug'], [F(2.0), 'talk', 'grin'], [F(4.0), 'proud', 'smug']]), gaze: [0.3, 1.5, 6.0]});
      P.push({who: 'rancher', p: [-0.7, 0, 6.0], ...seq(lf, [[0, 'present', 'worried'], [F(1.4), 'idle', 'neutral']]), gaze: [-0.2, 1.5, 4.75]});
      P.push({who: 'woman', p: [0.5, 0, 6.1], ...seq(lf, [[0, 'idle', 'worried'], [F(1.8), 'present', 'worried'], [F(3.4), 'idle', 'neutral']]), gaze: [-0.2, 1.5, 4.75]});
      P.push({who: 'grandma', p: [1.4, 0, 6.5], ...seq(lf, [[0, 'idle', 'neutral'], [F(3.7), 'present', 'worried']]), gaze: [-0.2, 1.5, 4.75]});
      break;
    }
    case 'trio': { // two of every three stood in such a line
      street();
      (['shopper', 'rancher', 'youngwoman'] as const).forEach((w, i) => P.push({who: w as any, p: [-0.9 + i * 0.9, 0, 7.0], ...seq(lf, i === 1 ? [[0, 'idle', 'neutral'], [F(1.6), 'shrug', 'worried']] : [[0, 'idle', 'neutral'], [F(1.4 + i * 0.12), 'cheer', 'happy'], [F(3.2), 'proud', 'happy']]), gaze: 'cam', seed: i}));
      break;
    }
    case 'india': case 'india2': { // the same promise, in India
      extra.push('india');
      P.push({who: 'gramin2', p: [3.55, 0, 2.3], ...seq(lf, [[0, 'idle', 'neutral'], [F(1.8), 'think', 'worried'], [F(4.6), 'lookSide', 'shock']]), gaze: 'cam'});
      P.push({who: 'gramin1', p: [1.9, 0, 1.7], act: 'idle', expr: 'worried', bg: true});
      P.push({who: 'patni', p: [5.0, 0, 1.6], act: 'idle', expr: 'worried', bg: true});
      break;
    }
    case 'family': { // Ilir, Mira and little Elira - simple life; "remember this name" at 10.6 s
      street();
      P.push({who: 'man', p: [-0.9, 0, 7.0], ...seq(lf, [[0, 'walk', 'neutral'], [F(1.2), 'idle', 'happy'], [F(4.2), 'proud', 'proud'], [F(10.6), 'wave', 'neutral'], [F(13.0), 'idle', 'worried']]), pace: 0.8, gaze: lf > F(10.4) ? 'cam' : [0.15, 1.6, 7.15]});
      P.push({who: 'woman', p: [0.15, 0, 7.15], ...seq(lf, [[0, 'idle', 'happy'], [F(5.0), 'talk', 'happy'], [F(9.0), 'idle', 'happy']]), gaze: [-0.9, 1.6, 7.0]});
      P.push({who: 'kid', p: [1.0, 0, 7.35], ...seq(lf, [[0, 'idle', 'happy'], [F(6.2), 'bounce', 'grin'], [F(10.0), 'idle', 'neutral']]), gaze: lf > F(6.2) && lf < F(10.0) ? 'cam' : [0.15, 1.2, 7.15]});
      break;
    }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra, cars: K, meters: Mt, things: th, clock: 9 + f / 30 / 120, nStoryCars: K.length, fx: {}};
}
