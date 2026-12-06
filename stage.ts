// Tutorial 04's studio: the mascot (the viewer) carries his first version through the five rooms while Nasser
// narrates; each employee mimes his job. The studio is at the world origin (STUDIO-local = world). The tutorial covers
// most beats with cutaways, so the staging matters where the studio shows (see Tutorial04.tsx CUTS).
import {shotAt, TOTAL, cl, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {STUDIO, JUDGE, type RoomKey} from '../../engine/kits/studio/studioData';
import {SHOT_REAL as R} from './timeline';
export {TOTAL, shotAt};

export type Held = {who: string; what: 'tape' | 'magnifier'; label?: string};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number;
  signOn: number; count: number; pulled: number | null; tvA: number; tvB: number; cards: string[]; held: Held[]};

const RM = STUDIO.rooms, sp = (k: RoomKey, n: string) => RM[k].spots[n];
type Key = [number, number, number];
/** straight timed path (eased at both ends) */
function along(keys: Key[], t: number): {p: V3; moving: boolean} {
  if (t <= keys[0][0]) return {p: [keys[0][1], 0, keys[0][2]], moving: false};
  for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) { const [a, x0, z0] = keys[i - 1], [b, x1, z1] = keys[i], u = (t - a) / (b - a), e = u * u * (3 - 2 * u);
    return {p: [x0 + (x1 - x0) * e, 0, z0 + (z1 - z0) * e], moving: Math.hypot(x1 - x0, z1 - z0) > 0.05}; }
  const k = keys[keys.length - 1]; return {p: [k[1], 0, k[2]], moving: false};
}
const SEED: Record<string, number> = {mascot: 1.1, measurer: 2.3, artist: 3.4, builder: 4.6, lighter: 5.2, director: 6.8, inspector: 7.1, judge: 8.9};
const P = (who: string, p: V3, o: Partial<PersonP> = {}): PersonP => ({who: who as PersonP['who'], p, seed: SEED[who], ...o});
const F = (s: number) => Math.round(s * 30);
const WZ = STUDIO.walk.z;
const X = (k: RoomKey) => RM[k].x;
const BEAT_ROOM: Record<string, RoomKey | 'lobby'> = {open: 'lobby', corridor: 'measure', measure: 'measure', rules: 'measure', lie: 'measure', story: 'measure', team: 'team', light: 'team',
  director: 'director', inspector: 'inspect', zero: 'inspect', archive: 'inspect', judge: 'judge', reject: 'judge', skill: 'lobby', money: 'lobby', next: 'lobby'};
const WHO_ROOM: Record<string, RoomKey> = {measurer: 'measure', artist: 'team', builder: 'team', lighter: 'team', director: 'director', inspector: 'inspect', judge: 'judge'};

export function stage(f: number): Stage {
  const s = shotAt(f), t = f / 30, lf = (a: number) => F(t) - F(a);
  const ppl: PersonP[] = [], held: Held[] = [];
  const room = s.name;

  // ---- the employees: always at work in their rooms (the camera passes them) ----
  const mz = sp('measure', 'tableR'), mc = sp('measure', 'chart');
  const atChart = t >= R.rules && t < R.team;
  ppl.push(P('measurer', atChart ? mc.p : mz.p, atChart
    ? {...seq(lf(R.rules), [[0, 'present', 'proud'], [F(2.0), 'point', 'proud']]), gaze: 'cam'}
    : {...seq(lf(R.measure), [[0, 'think', 'neutral'], [F(50.74 - R.measure), 'shrug', 'worried'], [F(51.62 - R.measure), 'point', 'proud']]),
      view: 'side', dir: -1, gaze: t >= 51.62 && t < R.rules ? [X('measure') - 3.6, 1.6, -4.2] : mz.gaze}));
  const tA = sp('team', 'seatA'), tB = sp('team', 'seatB'), tC = sp('team', 'seatC');
  ppl.push(P('artist', tA.p, {sit: true, act: 'write', tool: 'pencil', desk: 0.74, expr: 'happy', gaze: tA.gaze}));
  ppl.push(P('builder', tB.p, {sit: true, act: 'hammer', tool: 'hammer', desk: 0.74, expr: 'proud', gaze: tB.gaze}));
  ppl.push(P('lighter', t >= R.light && t < R.director ? sp('team', 'standC').p : tC.p, t >= R.light && t < R.director
    ? {...seq(lf(R.light), [[0, 'present', 'happy']]), gaze: 'cam'} : {sit: true, act: 'think', expr: 'neutral', gaze: tC.gaze}));
  const dB = sp('director', 'board');
  ppl.push(P('director', dB.p, {...seq(lf(R.director), [[0, 'megaphone', 'proud'], [F(167.3 - R.director), 'point', 'proud']]),
    tool: t < 167.3 ? 'megaphone' : undefined, gaze: t < 167.3 ? [X('director') + 0.55, 1.2, -5.0] : dB.gaze}));
  const iT = sp('inspect', 'tableR'), iA = sp('inspect', 'archive');
  const atArchive = t >= R.archive && t < R.judge;
  ppl.push(P('inspector', atArchive ? iA.p : iT.p, atArchive ? {act: 'idle', expr: 'neutral', view: 'back', gaze: iA.gaze}
    : {...seq(lf(R.inspector), [[0, 'idle', 'neutral'], [F(191.78 - R.inspector), 'lift', 'stern']]), gaze: t >= 191.78 ? 'cam' : iT.gaze}));
  if (!atArchive && t >= 191.78) held.push({who: 'inspector', what: 'magnifier'});
  const jC = sp('judge', 'seatC'), raise = t >= 270.98 && t < R.skill;
  ppl.push(P('judge', jC.p, {sit: true, expr: raise ? 'proud' : 'stern', act: raise ? 'raise2' : 'idle', tool: raise ? 'card' : undefined, card: raise ? '٤٠ قطع' : undefined,
    gaze: t >= R.judge && t < 260.58 ? 'cam' : [X('judge'), 1.2, 0]}));

  // ---- the mascot: carries v1 through the studio ----
  const door: Key = [R.corridor - 0.2, STUDIO.walk.entrance[0], WZ];
  if (t < R.corridor) ppl.push(P('mascot', [STUDIO.walk.entrance[0], 0, WZ], {act: 'idle', expr: 'smirk'}));
  else if (room === 'corridor') { const a = along([door, [44.2, X('measure') - 0.6, WZ]], t);
    ppl.push(P('mascot', a.p, {act: a.moving ? 'walk' : 'idle', expr: 'smirk', gaze: a.moving ? undefined : RM.measure.sign})); held.push({who: 'mascot', what: 'tape', label: 'v1'}); }
  else if (room === 'measure' || room === 'rules' || room === 'lie' || room === 'story') { const tl = sp('measure', 'tableL');
    const a = along([[R.measure, X('measure') - 0.6, WZ], [47.2, tl.p[0], tl.p[2]]], t);
    ppl.push(P('mascot', a.p, a.moving ? {act: 'walk', expr: 'smirk'} : {...seq(lf(47.2), [[0, 'idle', 'smirk'], [F(48.74 - 47.2), 'talk', 'happy'], [F(50.74 - 47.2), 'idle', 'worried']]),
      talk: t >= 48.74 && t < 50.4, view: 'side', dir: 1, gaze: [mz.p[0], 1.2, mz.p[2]]}));
    held.push({who: 'mascot', what: 'tape', label: 'v1'}); }
  else if (room === 'team' || room === 'light') ppl.push(P('mascot', sp('team', 'visitR').p, {act: 'idle', expr: 'happy', view: 'side', dir: 1, gaze: tB.gaze}));
  else if (room === 'director') { const m = sp('director', 'mark'); ppl.push(P('mascot', m.p, {...seq(lf(R.director), [[0, 'idle', 'surprised'], [F(2.5), 'proud', 'smirk']]), gaze: 'cam'})); }
  else if (room === 'inspector' || room === 'zero') ppl.push(P('mascot', sp('inspect', 'tableL').p, {act: 'idle', expr: t >= 202.78 && t < 211.86 ? 'shock' : 'happy', view: 'side', dir: -1, gaze: [X('inspect') - 0.95, 2.35, -6.7]}));
  else if (room === 'archive') ppl.push(P('mascot', [X('inspect') + 0.35, 0, -5.25], {...seq(lf(R.archive), [[0, 'idle', 'happy'], [F(250.06 - R.archive), 'point', 'smirk']]), gaze: STUDIO.tape(0)}));
  else if (room === 'judge' || room === 'reject') { const pa = [X('judge') + 2.75, 0, -1.6] as V3;
    ppl.push(P('mascot', pa, room === 'reject' ? {...seq(lf(R.reject), [[0, 'idle', 'worried'], [F(272.3 - R.reject), 'reject', 'smirk']]), gaze: t < 272.3 ? jC.p : 'cam'}
      : {act: 'idle', expr: 'neutral', gaze: [X('judge'), 1.4, JUDGE.seatZ]})); }
  else { const a = along([[R.skill, X('measure') - 2, WZ], [282.9, STUDIO.sign.p[0] + 0.9, WZ + 0.3]], t);
    ppl.push(P('mascot', a.p, a.moving ? {act: 'walk', expr: 'smirk'} : {...seq(lf(282.9), [[0, 'idle', 'surprised'], [F(283.4 - 282.9), 'cheer', 'grin'], [F(286 - 282.9), 'present', 'smirk']]),
      gaze: t < 284.5 ? STUDIO.sign.p : 'cam'})); }

  // staff in other rooms are behind walls: leave them out (the foreground checks don't know walls)
  const here = BEAT_ROOM[room] ?? 'lobby';
  const vis = ppl.filter((p) => p.who === 'mascot' || WHO_ROOM[p.who] === here);
  ppl.length = 0; ppl.push(...vis);
  autoGaze(ppl, []);
  const count = t < 210.7 ? 290 : t < 211.86 ? 17 : 0;   // the first gate run, then 17, then 0
  const pulled = t >= 250.06 && t < 250.74 ? 0 : t >= 250.74 && t < R.judge ? 1 : null;
  return {people: ppl, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 0, nStoryCars: 0,
    signOn: cl((t - 283.18) / 0.35), count, pulled, tvA: t >= 261.62 ? 1 : 0.35, tvB: t >= 262.38 ? 1 : 0.35, cards: t >= 266.06 ? ['٣', '٦', ''] : t >= 264.06 ? ['٣', '', ''] : ['', '', ''], held};
}
