// Tutorial 04's studio, VERTICAL (9:16) for the teasers; same staging and camera as 10_studio with no captions (the tutorial lays its own subtitles over it).
// Light: warm indoor all through, a cooler beat in the inspector's room, warm gold for the judge and the sign.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';
export const ASPECT = 9 / 16;   // the vertical version of 10_studio (teaser Shorts)
export const CAPTIONS = false;
export const TOD: [number, Tod, number?][] = [
  [0, 'indoor'],
  [R.inspector, 'workshop', 1.2],   // the inspector's room: cooler, flatter, a lab
  [R.judge, 'indoor', 1.2],
];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;
