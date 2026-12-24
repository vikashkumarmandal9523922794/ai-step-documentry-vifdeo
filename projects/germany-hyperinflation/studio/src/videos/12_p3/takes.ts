import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'payday', why: 'pay at the gate, Greta waits, both hurry to the shop', keys: [K(R.payday, ['magee', 'man', 'woman'], 'FS', 6, 6, 42, {push: 1.04})]},
  {name: 'losers', why: 'pensioner, Hans, shopkeeper ruined', keys: [K(R.losers, ['grandma', 'man', 'goldman'], 'FS', 0, 6, 42, {push: 1.06})]},
  {name: 'rich', why: 'an industrialist smiles', keys: [K(R.rich, 'preacher', 'FS', 10, 6, 38, {push: 1.08})]},
  {name: 'angry', why: 'anger boils', keys: [K(R.angry, 'man', 'FS', -6, 4, 38, {push: 1.12})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
