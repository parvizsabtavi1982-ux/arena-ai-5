// Tutorial 04's studio in 9:16 (for the teaser Shorts): the same staging as 10_studio, a camera made for a tall frame.
// Room-wide framings would pull a 9:16 camera back through the corridor's front wall, so every key frames people or a
// small part of a room (the stats board's first number, the counter) with a wide lens.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {studioProps, INSPECT, roomX} from '../../engine/kits/studio/studioData';
export const PROPS: Props = studioProps([0, 0, 0]) as Props;
const pos = (p: [number, number, number], r: number) => `pos:${p[0].toFixed(2)},${p[1].toFixed(2)},${p[2].toFixed(2)},${r}`;
const IX = roomX('inspect'), MX = roomX('measure');
const BOARD84 = pos([MX + 0.95, 1.98, -6.6], 0.6), COUNTER = pos([IX + INSPECT.counter.x, INSPECT.counter.y, -6.6], 0.8);

export const TAKES: Take[] = [
  {name: 'open', keys: [K(R.open, 'mascot', 'FS', 70, 5, 50)]},
  {name: 'corridor', edit: 'dissolve', keys: [
    K(R.corridor, 'mascot', 'FS', 75, 5, 50, {push: 1.03}),
    K(40.06, 'mascot', 'MS', 45, 5, 46, {move: 'dolly', dur: 0.8}),
    K(R.measure, 'measurer', 'MS', 30, 14, 50, {move: 'dolly', dur: 0.9}),
    K(48.74, 'mascot', 'MCU', -35, 10, 40, {move: 'arc', dur: 0.6, push: 1.06}),
    K(50.74, 'measurer', 'MCU', 30, 12, 40, {move: 'arc', dur: 0.6, push: 1.06}),
    K(54.1, 'mascot', 'MS', -35, 12, 50, {move: 'arc', dur: 0.8}),
    K(R.rules, BOARD84, 'MS', 0, 10, 50, {move: 'dolly', dur: 0.8}),
    K(65.06, 'measurer', 'MS', 30, 14, 46, {move: 'arc', dur: 0.7})]},
  {name: 'team', edit: 'dissolve', keys: [K(R.team, 'builder', 'MS', -28, 8, 46), K(R.light, 'lighter', 'MS', -10, 6, 46, {move: 'arc', dur: 0.8})]},
  {name: 'director', edit: 'dissolve', keys: [K(R.director, 'mascot', 'MS', -12, 6, 46)]},   // the teasers don't use this room; the director stands behind the dolly prop
  {name: 'inspector', edit: 'dissolve', keys: [
    K(R.inspector, 'inspector', 'MS', 18, 4, 46, {push: 1.04}),
    K(195.66, 'mascot', 'MS', 10, 6, 46, {move: 'arc', dur: 0.7}),
    K(201.74, COUNTER, 'MS', 0, 6, 60, {move: 'dolly', dur: 0.8}),
    K(215.06, 'mascot', 'MS', 10, 6, 46, {move: 'dolly', dur: 0.8})]},
  {name: 'archive', edit: 'dissolve', keys: [K(R.archive, 'mascot', 'MS', 20, 6, 46)]},
  {name: 'judge', edit: 'dissolve', keys: [K(R.judge, 'judge', 'MS', 0, 16, 46), K(R.reject, 'mascot', 'MS', -20, 6, 46, {move: 'arc', dur: 0.8})]},
  {name: 'skill', edit: 'dissolve', keys: [K(R.skill, 'mascot', 'MS', 45, 4, 50)]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
