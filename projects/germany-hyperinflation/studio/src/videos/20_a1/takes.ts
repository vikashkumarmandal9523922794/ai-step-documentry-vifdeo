// CAMERA - Albania Part 1 reel: one continuous take per clip.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
const Q = ['grandma', 'youngman', 'shopper', 'rancher', 'youngwoman', 'shopper2', 'man'];
export const TAKES: Take[] = [
  {name: 'q_out', why: 'the queue outside the Foundation', keys: [K(R.q_out, Q, 'WS', 20, 7, 42, {push: 1.05, track: 6})]},
  {name: 'q_in', why: 'the clerk takes the savings', keys: [
    K(R.q_in, ['man', 'goldman', 'woman', 'shopper'], 'WS', 18, 8, 42, {push: 1.04}),
    K(R.q_in + 2.6, ['man', 'goldman'], 'MS', 60, 6, 38, {move: 'arc', lead: 0.2, dur: 1.0, push: 1.04})]},
  {name: 'promise', why: 'only a promise: the clerk winks at us', keys: [K(R.promise, 'goldman', 'MS', 20, 3, 36, {push: 1.06})]},
  {name: 'shut', why: 'the door never opens', keys: [K(R.shut, Q, 'FS', -10, 6, 40, {push: 1.08})]},
  {name: 'angry', why: 'the same people, furious', keys: [K(R.angry, ['shopper', 'rancher', 'man', 'youngman', 'cop', 'shopper2', 'youngwoman'], 'FS', -4, 5, 36, {push: 1.10})]},
  {name: 'india', why: 'India: the same promise', keys: [K(R.india, 'gramin2', 'MS', 12, 4, 38, {push: 1.06})]},
  {name: 'family', why: 'Ilir, Mira, Elira', keys: [
    K(R.family, ['man', 'woman', 'kid'], 'MS', 10, 6, 40, {push: 1.04}),
    K(R.family + 10.4, 'man', 'MS', 6, 3, 36, {move: 'dolly', lead: 0.2, dur: 0.9, push: 1.05})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
