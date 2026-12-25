import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'nohouse', why: 'Ilir never got his house back: alone on the street at dusk', keys: [K(R.nohouse, ['man'], 'FS', 20, 7, 40, {push: 1.05, track: -3})]},
  {name: 'phone', why: 'the next time a message comes: money double in 30 days', keys: [
    K(R.phone, ['gramin1'], 'MS', 22, 5, 38), K(R.phone + 0.6, ['gramin1'], 'MS', 16, 4, 32, {move: 'push', dur: 4.6})]},
  {name: 'queue', why: 'in the next line... it could be you', keys: [
    K(R.queue, ['gramin3', 'patni', 'gramin4', 'chacha', 'gramin5', 'gramin2'], 'WS', -22, 12, 48), K(R.queue + 0.4, ['gramin5', 'gramin2'], 'MS', -14, 9, 40, {move: 'push', dur: 3.8})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
