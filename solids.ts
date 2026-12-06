// Tutorial 04's studio: solids for the checkers (the camera must not enter walls, desks, the bench).
import {studioSolids} from '../../engine/kits/studio/studioData';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = studioSolids([0, 0, 0]);
/** people's feet: everything low, except what people sit at / on (the judges sit on their platform) */
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0 && !['judge platform', 'corridor front wall'].includes(b[6]));
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
