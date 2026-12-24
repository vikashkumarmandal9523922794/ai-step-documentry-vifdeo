// CAMERA - Albania Part 1 (B12) reel: one continuous take per clip.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
const Q = ['grandma', 'youngman', 'shopper', 'rancher', 'youngwoman', 'shopper2', 'man'];
const MOB = ['shopper', 'rancher', 'man', 'youngman', 'cop', 'shopper2', 'youngwoman'];
export const TAKES: Take[] = [
  {name: 'weapons', why: 'armed ordinary people', keys: [K(R.weapons, MOB, 'FS', 8, 5, 36, {push: 1.08})]},
  {name: 'india', why: 'India: the same fraud today', keys: [K(R.india, 'gramin2', 'MS', 14, 4, 38, {push: 1.06})]},
  {name: 'q_out', why: 'the queue outside the Foundation', keys: [K(R.q_out, Q, 'WS', 20, 7, 42, {push: 1.05, track: 6})]},
  {name: 'q_in', why: 'the clerk takes the savings', keys: [
    K(R.q_in, ['man', 'goldman', 'woman', 'shopper'], 'WS', 18, 8, 42, {push: 1.04}),
    K(R.q_in + 2.4, ['man', 'goldman'], 'MS', 60, 6, 38, {move: 'arc', lead: 0.2, dur: 1.0, push: 1.04})]},
  {name: 'sac', why: 'house, sheep, jewellery - everything handed over', keys: [
    K(R.sac, ['rancher', 'goldman'], 'MS', -20, 5, 38, {push: 1.05}),
    K(R.sac + 1.7, ['woman', 'goldman'], 'MS', 25, 5, 38, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.05}),
    K(R.sac + 3.6, ['grandma', 'goldman'], 'MS', -10, 5, 38, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.05})]},
  {name: 'promise', why: 'only a promise: the clerk winks at us', keys: [K(R.promise, 'goldman', 'MS', 20, 3, 36, {push: 1.06})]},
  {name: 'trio', why: 'two of every three invested', keys: [K(R.trio, ['shopper', 'rancher', 'youngwoman'], 'MS', 0, 5, 38, {push: 1.05})]},
  {name: 'shut', why: 'the door never opens', keys: [K(R.shut, Q, 'FS', -10, 6, 40, {push: 1.08})]},
  {name: 'angry', why: 'the same people, furious', keys: [K(R.angry, MOB, 'FS', -4, 5, 36, {push: 1.10})]},
  {name: 'india2', why: 'the scariest part: India', keys: [K(R.india2, ['gramin2', 'gramin1', 'patni'], 'MS', -8, 5, 40, {push: 1.06})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
