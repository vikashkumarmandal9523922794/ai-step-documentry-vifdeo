import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'factory', why: 'Ilir at his machine in the state factory', keys: [K(R.factory, ['man', 'shopper2'], 'MS', 28, 8, 40, {push: 1.07, track: 4})]},
  {name: 'home', why: 'Ilir, Mira and little Elira at home', keys: [K(R.home, ['man', 'woman', 'kid'], 'MS', -8, 18, 44, {push: 1.06, track: 3})]},
  {name: 'ilircu', why: 'remember this name: slow push to Ilir', keys: [K(R.ilircu, ['man'], 'MS', 12, 8, 38), K(R.ilircu + 0.5, ['man'], 'MS', 8, 6, 30, {move: 'push', dur: 6.5})]},
  {name: 'closed', why: 'the factory gate is chained; Ilir walks away', keys: [K(R.closed, ['man'], 'WS', -18, 8, 44, {push: 1.05, track: 4})]},
  {name: 'dollars', why: 'first dollars on the kitchen table: where to keep them?', keys: [K(R.dollars, ['man', 'woman'], 'MS', 20, 20, 44, {push: 1.05, track: 3})]},
  {name: 'agent', why: 'a company man pitches monthly interest', keys: [K(R.agent, ['goldman', 'grandma', 'youngman'], 'WS', 30, 8, 40, {push: 1.06, track: 5})]},
  {name: 'chat', why: 'such a big business, how can it fail?', keys: [K(R.chat, ['rancher', 'shopper2'], 'FS', -25, 6, 40, {push: 1.06, track: 4})]},
  {name: 'neighbour', why: 'the neighbour put in $1,000 and brings interest home', keys: [K(R.neighbour, ['rancher', 'man'], 'WS', 15, 9, 40, {push: 1.06, track: 5})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
