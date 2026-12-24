// CAMERA - B13 reel: the bank queue (wide -> teller) and the boat at sea.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
const Q = ['man', 'grandma', 'youngman', 'shopper', 'rancher', 'youngwoman', 'shopper2', 'woman'];
const B = ['man', 'woman', 'youngman', 'shopper', 'rancher', 'youngwoman', 'grandma', 'shopper2', 'kid'];
export const TAKES: Take[] = [
  {name: 'bank', why: 'the long line outside the BANK, then the deposit at the window', keys: [
    K(R.bank, Q, 'WS', 24, 8, 40, {push: 1.06, track: 6}),
    K(R.bank + 5.0, ['goldman', 'man'], 'MS', -40, 6, 40, {move: 'arc', lead: 0.2, dur: 1.2, push: 1.05})]},
  {name: 'boat', why: 'an overloaded boat in the night sea; it sinks', keys: [
    K(R.boat, B, 'WS', 18, 10, 40, {push: 1.08, track: 8})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
