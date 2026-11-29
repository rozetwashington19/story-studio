// Episode 027 (THE FOG, Part 4) — series cast + the Part 3 helpers, plus this part's one-off extras and builders.
import * as THREE from 'three';
import { makeAvatar, add, gramophone, musicNotes } from '../../engine/kit.js';
export * from '../019-fog-part3/common.js';
import { allow } from '../019-fog-part3/common.js';
import { CAST as SCAST } from '../series/fog/cast.js';
// one-offs (not series cast): the people the fog caught on the bridge and in the lobby
export const NURSE = { skin: 'brown', shirt: 0x3aa8a0, shirtStyle: 'uniform', pants: 0x3aa8a0, pantsStyle: 'plain', hair: 'bun', hairCol: 0x6a2a1a, outfit: [['badge', { col: 0xf2f2f2 }]] };
export const WHEEL_MAN = { skin: 'pale', shirt: 0x6a8ac8, shirtStyle: 'plaid', pants: 0x8a98b8, pantsStyle: 'plain', hair: 'receding', hairCol: 0xc8c8cc, wrinkles: true, beard: 'walrus', beardCol: 0xd8d8d8, outfit: ['glasses'] };
export const RECEPTION = { skin: 'tan', shirt: 0xd86a9a, shirtStyle: 'sweater', pants: 0x2a2a3a, pantsStyle: 'plain', hair: 'afro', hairCol: 0x1a1210, outfit: [['headphones', { col: 0xf2f2f2 }]] };
export const VISITOR = { skin: 'light', shirt: 0xe8a84a, shirtStyle: 'hoodie', pants: 0x4a5a3a, pantsStyle: 'jeans', hair: 'swoop', hairCol: 0xd8b060, freckles: true };
export const COFFEE_MAN = { skin: 'light', shirt: 0x2a3a5a, shirtStyle: 'blazer', pants: 0x2a2a34, pantsStyle: 'plain', hair: 'slick', hairCol: 0x3a2a1a, beard: 'goatee', outfit: [['tie', { col: 0xc8a02a }]] };
export const DRIVER_A = { skin: 'yellow', shirt: 0xc83a3a, shirtStyle: 'jacket', pants: 0x2a2a3a, pantsStyle: 'jeans', hair: 'bob', hairCol: 0x1a1a1a, outfit: [['scarf', { col: 0xf2f2e2 }]] };
export const DRIVER_B = { skin: 'brown', shirt: 0xf28a2a, shirtStyle: 'hoodie', pants: 0x3a3a44, pantsStyle: 'plain', hair: 'buzz', hairCol: 0x1a1210, beard: 'stubble', outfit: [['cap', { col: 0x2a5a8a }]] };
export const CAST = { You: SCAST.You, Abe: SCAST.Abe, Nell: SCAST.Nell, Pip: SCAST.Pip, Nurse: NURSE, 'Wheelchair man': WHEEL_MAN, Receptionist: RECEPTION, Visitor: VISITOR, 'Coffee man': COFFEE_MAN, 'Driver A': DRIVER_A, 'Driver B': DRIVER_B };
export const CAST_SET = 'night';
export const extra = (S, preset, name, pos, ry = 0, face = 'blank') => add(S, makeAvatar({ ...preset, name, face }), pos, ry);
// run the set's fog update AFTER camPath (clear pocket round the camera) — the shot calls env.update(t, o) as usual
export const lateFog = (S, env, cam) => { const up0 = env.update; let pend = null; env.update = (t, o = {}) => { pend = [t, o]; }; (S.userData.tickers = S.userData.tickers || []).push(() => { if (pend) up0(pend[0], { ...pend[1], cam }); }); return env; };
// you carry the wind-up record player (crank snapped off on the bridge): .carry(t, musicK, spin) → world position
export const carrier = (S, A, { crank = false } = {}) => { const g = gramophone(S); g.scale.setScalar(0.65); g.crank.visible = crank; const notes = musicNotes(S, 12); allow(S, ['you', 'gramophone'], ['biscuit', 'you'], ['biscuit', 'gramophone']);
  return { g, notes, carry(t, k = 1, spin = 1, drop = 0) { A.root.updateMatrixWorld(true); const c = A.root.localToWorld(new THREE.Vector3(0, 1.9 - drop, 1.35)); g.position.copy(c); g.rotation.y = A.root.rotation.y - Math.PI / 2; g.update(t, { spin }); notes.update(t, g.bellPos(), k, { up: 3, spread: 1.8, size: 0.4 }); return c; } }; };
export const HOLD = { rFwd: 30, lFwd: 30, rUp: -18, lUp: -18 };
export const frozenP = (A, t, base = {}, seed = 0) => A.pose({ ...base, nod: (base.nod || 0) - 2 + Math.sin(t * 0.6 + seed) * 1.5, turn: (base.turn || 0) + Math.sin(t * 0.4 + seed) * 4, tilt: (base.tilt || 0) + Math.sin(t * 0.7 + seed) * 1.5, bob: Math.sin(t * 1.1 + seed) * 0.02 });
// the dog: place + animate + look in one call
export const dog = (B, t, [x, y, z], ryDeg, mode = 'sit', look = null, k = 1, tt = t) => { B.root.position.set(x, y, z); B.root.rotation.y = ryDeg * Math.PI / 180; B.update(tt, mode); if (look) { B.root.updateMatrixWorld(true); const l = B.root.worldToLocal(new THREE.Vector3(...look)); B.head.rotation.y = k * Math.max(-1.1, Math.min(1.1, Math.atan2(l.x, l.z))); B.head.rotation.x += -k * Math.max(-0.6, Math.min(0.8, Math.atan2(l.y - 1.9, Math.hypot(l.x, l.z)))); } else B.head.rotation.y = 0; };
