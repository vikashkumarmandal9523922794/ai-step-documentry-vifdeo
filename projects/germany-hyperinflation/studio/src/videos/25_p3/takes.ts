import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'deposit', why: 'you hand $1,000 over the counter; 40% a month is promised', keys: [K(R.deposit, ['goldman', 'youngman'], 'MS', 14, 12, 44, {push: 1.06, track: 4})]},
  {name: 'empty', why: 'no factory, no business: the company warehouse is empty', keys: [K(R.empty, ['goldman'], 'WS', -20, 12, 46, {push: 1.06, track: 3})]},
  {name: 'chain', why: 'the money comes from the next person in the line', keys: [
    K(R.chain, ['goldman', 'youngman', 'shopper2'], 'MS', 22, 8, 40),
    K(R.chain + 5.0, ['goldman', 'youngman', 'shopper2', 'woman', 'grandma', 'rancher'], 'WS', 18, 12, 42, {move: 'push', dur: 3.5}),
    K(R.chain + 9.0, ['youngman', 'shopper2', 'woman', 'grandma', 'rancher', 'magee', 'youngwoman'], 'WS', 14, 14, 46, {move: 'push', dur: 3.5}),
  ]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
