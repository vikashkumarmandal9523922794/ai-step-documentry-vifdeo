import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'agent', why: 'village agent takes small daily instalments at the chai stall', keys: [
    K(R.agent, ['babu', 'gramin1', 'patni', 'gramin3'], 'WS', 14, 8, 44, {push: 1.05, track: 4}),
    K(R.agent + 2.6, ['babu', 'gramin1'], 'MS', 20, 6, 38, {move: 'push', dur: 2.0})]},
  {name: 'locked', why: 'April 2013: the office shutter is down, depositors crowd it', keys: [
    K(R.locked, ['gramin1', 'patni', 'gramin3', 'gramin5', 'chacha'], 'WS', 4, 12, 50, {push: 1.06, track: 3})]},
  {name: 'agentsad', why: 'the agent alone at night - the trust of his own people broken', keys: [
    K(R.agentsad, ['babu'], 'FS', 24, 8, 40), K(R.agentsad + 0.3, ['babu'], 'MS', 18, 5, 36, {move: 'push', dur: 5.2})]},
  {name: 'field', why: 'the same pattern: a trusted local agent among farmers', keys: [
    K(R.field, ['babu', 'chacha', 'gramin4', 'gramin5'], 'FS', -10, 8, 44, {push: 1.06, track: 5})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
