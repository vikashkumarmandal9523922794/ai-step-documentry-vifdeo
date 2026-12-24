// CAMERA - Germany Part 1 reel: one continuous take per clip.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'bakery', why: 'queue at the counter, push to Hans as one bread costs everything', keys: [
    K(R.bakery, ['man', 'goldman', 'shopper', 'shopper2'], 'WS', 18, 8, 42, {push: 1.04}),
    K(R.bakery + 3.0, ['man', 'goldman'], 'MS', 65, 6, 38, {move: 'arc', lead: 0.2, dur: 1.0, push: 1.04}),
    K(R.bakery + 4.4, 'man', 'MS', 40, 3, 36, {move: 'dolly', lead: 0.12, dur: 0.6, push: 1.05})]},
  {name: 'kid', why: 'the Indian kid wonders: why not print more?', keys: [
    K(R.kid, 'kid', 'MS', 12, 4, 38, {push: 1.05}),
    K(R.kid + 3.0, 'kid', 'MS', 6, 2, 38, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.05})]},
  {name: 'hans', why: 'meet Hans: he walks in, waves at us', keys: [
    K(R.hans, 'man', 'FS', -16, 6, 40, {push: 1.03, track: 8}),
    K(R.hans + 3.4, 'man', 'MS', 8, 4, 38, {move: 'dolly', lead: 0.2, dur: 0.9, push: 1.05})]},
  {name: 'family', why: '1914: Hans, Greta, Liesel - happy family', keys: [
    K(R.family, ['man', 'woman', 'kid'], 'MS', 10, 6, 40, {push: 1.05})]},
  {name: 'paperboy', why: 'KRIEG! the paperboy shouts the news', keys: [
    K(R.paperboy, ['kid', 'shopper2'], 'MS', -12, 2, 38, {push: 1.07})]},
  {name: 'bond', why: 'Hans buys war bonds, proud', keys: [
    K(R.bond, ['man', 'magee'], 'MS', 14, 6, 40, {push: 1.04}),
    K(R.bond + 6.5, 'man', 'MCU', 10, 3, 36, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.04})]},
  {name: 'slump', why: 'Germany lost the war: Hans slumps', keys: [
    K(R.slump, 'man', 'MS', -6, 8, 38, {push: 1.06})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
