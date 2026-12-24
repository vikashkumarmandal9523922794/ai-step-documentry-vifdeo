import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'family', why: 'Hans and family paid the price', keys: [K(R.family, ['man', 'woman', 'kid'], 'FS', 0, 5, 40, {push: 1.08})]},
  {name: 'think', why: 'a question for the viewer', keys: [K(R.think, 'man', 'FS', 8, 5, 36, {push: 1.1})]},
  {name: 'final', why: 'goodbye from the family', keys: [K(R.final, ['man', 'woman', 'kid'], 'FS', -6, 5, 40, {push: 1.04})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
