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
    case 'factory':
      P.push({who: 'man', p: [0, 0, 0.6], ...seq(lf, [[0, 'pull', 'neutral'], [F(1.6), 'push', 'neutral'], [F(3.0), 'pull', 'happy']]), gaze: [0.8, 1.1, 0.2]});
      P.push({who: 'shopper2', p: [-2.2, 0, -0.6], act: 'push', expr: 'neutral', gaze: [-2.2, 1.0, -1.4], seed: 2});
      P.push({who: 'youngman', p: [2.4, 0, -1.2], act: 'pull', expr: 'tired', gaze: [2.4, 1.0, -2], seed: 3});
      break;
    case 'home': case 'ilircu':
      P.push({who: 'man', p: [-0.85, 0, -0.55], ...(s.name === 'home' ? seq(lf, [[0, 'talk', 'happy'], [F(3.0), 'proud', 'happy']]) : seq(lf, [[0, 'idle', 'neutral'], [F(3.5), 'idle', 'worried']])), gaze: s.name === 'home' ? [0.85, 1.4, -0.55] : 'cam'});
      P.push({who: 'woman', p: [0.85, 0, -0.55], ...seq(lf, [[0, 'talk', 'happy'], [F(2.5), 'idle', 'happy']]), gaze: [-0.85, 1.4, -0.55], seed: 4});
      P.push({who: 'kid', p: [0.05, 0, -0.95], ...seq(lf, [[0, 'bounce', 'happy'], [F(3.4), 'cheer', 'happy']]), gaze: 'cam', seed: 5});
      break;
    case 'closed': {
      const z = -1.2 + Math.min(t, 3.4) * 0.55;
      P.push({who: 'man', p: [0.3, 0, z], act: 'tiredWalk', expr: 'sad', gaze: [0.3, 1.2, z + 3]});
      break;
    }
    case 'dollars':
      P.push({who: 'man', p: [-0.85, 0, -0.55], ...seq(lf, [[0, 'present', 'happy'], [F(2.9), 'think', 'worried']]), gaze: [0, 0.8, 0.3]});
      P.push({who: 'woman', p: [0.85, 0, -0.55], ...seq(lf, [[0, 'cheer', 'surprised'], [F(2.9), 'think', 'worried']]), gaze: [0, 0.8, 0.3], seed: 4});
      break;
    case 'agent':
      P.push({who: 'goldman', p: [-0.6, 0, 1.0], ...seq(lf, [[0, 'present', 'smug'], [F(1.8), 'talk', 'happy'], [F(3.2), 'point', 'smug']]), gaze: [1.2, 1.4, 1.6]});
      P.push({who: 'grandma', p: [0.9, 0, 1.9], ...seq(lf, [[0, 'idle', 'neutral'], [F(3.4), 'idle', 'happy']]), gaze: [-0.6, 1.5, 1.0], seed: 6});
      P.push({who: 'youngman', p: [1.7, 0, 1.4], ...seq(lf, [[0, 'idle', 'neutral'], [F(3.4), 'cheer', 'happy']]), gaze: [-0.6, 1.5, 1.0], seed: 7});
      P.push({who: 'magee', p: [1.4, 0, 2.6], ...seq(lf, [[0, 'think', 'neutral'], [F(3.6), 'idle', 'happy']]), gaze: [-0.6, 1.5, 1.0], seed: 8});
      break;
    case 'chat':
      P.push({who: 'rancher', p: [-0.7, 0, 0], ...seq(lf, [[0, 'present', 'proud'], [F(2.2), 'flex', 'smug']]), gaze: [0.7, 1.5, 0]});
      P.push({who: 'shopper2', p: [0.7, 0, 0], ...seq(lf, [[0, 'think', 'neutral'], [F(2.6), 'shrug', 'happy']]), gaze: [-0.7, 1.5, 0], seed: 2});
      break;
    case 'neighbour':
      P.push({who: 'rancher', p: [-1.4, 0, 0.4], ...seq(lf, [[0, 'present', 'happy'], [F(2.4), 'cheer', 'proud'], [F(4.2), 'wave', 'happy']]), gaze: [1.5, 1.5, 0.2]});
      P.push({who: 'man', p: [1.5, 0, 0.2], ...seq(lf, [[0, 'idle', 'neutral'], [F(2.6), 'idle', 'surprised'], [F(4.4), 'think', 'neutral']]), gaze: [-1.4, 1.5, 0.4], seed: 9});
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 10, nStoryCars: 0, fx: {}};
}
