// Tutorial 04's studio set: the whole «سوّيها ستوديو» (corridor + five rooms) at the origin, driven by the stage
// (sign, counter, pulled tape, screens, score paddles), plus the props in hands. No voice here: the tutorial carries it.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {charPts} from '../../engine/camera/camera';
import {Studio, Tape, Magnifier, type V3} from '../../engine/kits/studio';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const HeldProp: React.FC<{st: Stage; f: number; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; h: Stage['held'][number]}> = ({st, f, cam, vel, h}) => {
  const i = st.people.findIndex((p) => p.who === h.who); if (i < 0) return null;
  const q = charPts(st.people[i], f, cam, vel[i]).handR, d = cam.clone().sub(q).normalize().multiplyScalar(0.05), p: V3 = [q.x + d.x, q.y + d.y, q.z + d.z];
  const ry = Math.atan2(cam.x - p[0], cam.z - p[2]);
  if (h.what === 'tape') return <Tape position={p} rotation={[0, ry, 0]} label={h.label ?? 'v1'} />;
  return <Magnifier position={p} rotation={[0, ry, 0]} />;
};
export const SetBefore: React.FC<P> = ({f, st, cam, vel}) => <>
  <Studio signOn={st.signOn} count={st.count} pulled={st.pulled} tvA={st.tvA} tvB={st.tvB} cards={st.cards} />
  {st.held.map((h, i) => <HeldProp key={i} st={st} f={f} cam={cam} vel={vel} h={h} />)}
</>;
export const SetAfter: React.FC<P> = () => null;
