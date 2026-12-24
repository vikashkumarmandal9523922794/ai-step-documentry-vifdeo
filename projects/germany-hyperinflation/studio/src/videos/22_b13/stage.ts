// STAGE - B13: a queue outside a marble BANK (deposits floating above each saver), and the overloaded boat that sank.
import {TOTAL, shotAt} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: any[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: any};
const F = (s: number) => Math.round(s * 30);
const Q = ['man', 'grandma', 'youngman', 'shopper', 'rancher', 'youngwoman', 'shopper2', 'woman'] as const;
const B = ['man', 'woman', 'youngman', 'shopper', 'rancher', 'youngwoman', 'grandma', 'shopper2', 'kid'] as const;
export const sinkK = (lf: number) => { const t = (lf / 30 - 1.9) / 3.4; return Math.min(1, Math.max(0, t)); };
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [], extra: string[] = [], th: Things = {};
  switch (s.name) {
    case 'bank': { // man at the teller window first, the line runs to the right
      extra.push('bank');
      P.push({who: 'goldman', p: [-1.2, 0, 3.0], ...seq(lf, [[0, 'present', 'smug'], [F(5.6), 'talk', 'grin'], [F(7.6), 'proud', 'smug']]), gaze: [-0.4, 1.5, 4.4]});
      Q.forEach((w, i) => P.push({who: w as any, p: [-0.4 + i * 0.85, 0, 4.4 + (i % 2) * 0.25],
        ...(i === 0 ? seq(lf, [[0, 'present', 'happy'], [F(3.0), 'idle', 'happy'], [F(5.4), 'present', 'happy'], [F(7.8), 'proud', 'happy']]) : {act: i % 3 === 1 ? 'tired' : 'idle', expr: i % 2 ? 'happy' : 'neutral'}),
        gaze: i === 0 ? [-1.2, 1.5, 3.2] : [-1.0, 1.4, 3.6], seed: i}));
      break;
    }
    case 'boat': { // the deck is at y=0.55; the whole boat goes down with sinkK
      extra.push('sea');
      const k = sinkK(lf), dy = -k * 2.2;
      B.forEach((w, i) => { const x = -1.6 + (i % 5) * 0.8, z = -0.3 + Math.floor(i / 5) * 0.65;
        P.push({who: w as any, p: [x, 0.55 + dy * (0.9 + 0.2 * (x + 2) / 4), z], ...seq(lf, [[0, 'idle', 'worried'], [F(1.5 + i * 0.1), i % 2 ? 'wave' : 'cheer', 'shock']]), gaze: 'cam', seed: i}); });
      break;
    }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra, cars: K, meters: Mt, things: th, clock: 9 + f / 30 / 120, nStoryCars: 0, fx: {}};
}
