import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'relief', why: 'a new note buys bread again, the family smiles', keys: [K(R.relief, ['goldman', 'man', 'woman', 'kid'], 'FS', 4, 6, 44, {push: 1.05})]},
  {name: 'crowd', why: 'beer-hall crowd startled by a shot (leader off-screen)', keys: [K(R.crowd, ['rancher', 'youngman', 'shopper', 'man', 'cop', 'shopper2'], 'FS', -4, 5, 36, {push: 1.08})]},
  {name: 'lesson', why: 'Hans no longer trusts government or money', keys: [K(R.lesson, ['man', 'woman'], 'FS', 6, 5, 40, {push: 1.1})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
