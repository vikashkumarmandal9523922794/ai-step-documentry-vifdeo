import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'munich', why: 'angry crowd, push in', keys: [K(R.munich, ['rancher', 'shopper2', 'man', 'cop', 'magee'], 'WS', 8, 8, 42, {push: 1.06})]},
  {name: 'worried', why: 'Hans and Greta worried', keys: [K(R.worried, ['man', 'woman'], 'MS', -12, 5, 40, {push: 1.04}), K(R.worried + 3.5, 'man', 'FS', 6, 3, 38, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.04})]},
  {name: 'rich', why: 'a rich man walks off with his money, Hans watches', keys: [K(R.rich, ['goldman', 'man'], 'FS', 14, 6, 42, {push: 1.02, track: 8})]},
  {name: 'think', why: 'Hans: what does a billion even mean?', keys: [K(R.think, 'man', 'FS', 10, 4, 38, {push: 1.08})]},
  {name: 'strike', why: 'passive resistance: workers cross arms', keys: [K(R.strike, ['rancher', 'man', 'cop', 'shopper2', 'youngman'], 'WS', 0, 8, 42, {push: 1.05})]},
  {name: 'note', why: 'Hans holds a worthless note', keys: [K(R.note, 'man', 'FS', -8, 6, 38, {push: 1.1})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
