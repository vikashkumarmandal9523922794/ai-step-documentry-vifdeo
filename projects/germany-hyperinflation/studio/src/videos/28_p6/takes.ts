import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {you: [[23, 0.9, 5.6], [0.35, 0.9, 0.3]], msg: [[-16.3, 1.3, 1.7], [0.45, 0.5, 0.3]]};
export const TAKES: Take[] = [
  {name: 'nohouse', why: 'Ilir never got his house back: alone on the street at dusk', keys: [K(R.nohouse, ['man'], 'FS', 20, 7, 40, {push: 1.05, track: -3})]},
  {name: 'phone', why: 'the next time a message comes: money double in 30 days', keys: [
    K(R.phone, ['gramin1', 'prop:msg'], 'FS', 30, 6, 44), K(R.phone + 0.6, ['gramin1', 'prop:msg'], 'MS', 26, 5, 40, {move: 'push', dur: 4.6})]},
  {name: 'queue', why: 'in the next line... it could be you', keys: [
    K(R.queue, ['gramin3', 'patni', 'gramin4', 'chacha', 'gramin5', 'gramin6'], 'WS', -40, 12, 50), K(R.queue + 0.5, ['prop:you', 'gramin6'], 'FS', -34, 9, 44, {move: 'push', dur: 3.6})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
