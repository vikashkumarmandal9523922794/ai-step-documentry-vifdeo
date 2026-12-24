import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'coins', why: 'the money grows 50% every month', keys: [K(R.coins, ['goldman'], 'WS', 0, 20, 46, {push: 1.05, track: 2})]},
  {name: 'trio', why: 'three neighbours, two of them invested', keys: [K(R.trio, ['man', 'woman', 'youngman'], 'WS', 0, 6, 34, {push: 1.06, track: 5})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
