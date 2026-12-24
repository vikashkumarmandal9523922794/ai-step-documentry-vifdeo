import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'rush', why: 'panic: everyone runs to the company office to get money back', keys: [
    K(R.rush, ['youngman', 'woman', 'rancher', 'magee', 'shopper'], 'WS', 8, 12, 50, {push: 1.06, track: 5}),
  ]},
  {name: 'door', why: 'that snowy morning the office door did not open; Ilir at the front of the line', keys: [
    K(R.door, ['man', 'woman', 'grandma', 'youngman', 'rancher'], 'WS', 10, 14, 46),
    K(R.door + 2.4, ['man'], 'MS', 18, 8, 38, {move: 'push', dur: 3.3}),
  ]},
  {name: 'ilirsad', why: 'his house, the jewellery, Elira\'s future - gone behind a shut door', keys: [K(R.ilirsad, ['man'], 'MS', -14, 4, 34), K(R.ilirsad + 0.4, ['man'], 'MS', -10, 3, 27, {move: 'push', dur: 6.6})]},
  {name: 'protest', why: 'anger in the streets at night', keys: [K(R.protest, ['youngman', 'rancher', 'shopper2', 'magee', 'youngwoman'], 'WS', 25, 6, 44, {push: 1.08, track: 3})]},
  {name: 'nogov', why: 'as if there was no government left', keys: [K(R.nogov, ['cop'], 'WS', 0, 10, 50, {push: 1.06, track: 2})]},
  {name: 'night', why: 'Ilir and Mira at the kitchen table at night', keys: [K(R.night, ['man', 'woman'], 'MS', 8, 14, 42, {push: 1.07, track: 3})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
