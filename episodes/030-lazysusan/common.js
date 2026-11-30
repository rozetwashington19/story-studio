// Episode 030 (My House Threw Me in the Lake) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS, walk, idle } from '../../engine/kit.js';

// Bruno, 38 (narrator, proud slob, lives on THE LAZY SUSAN): messy brown curly mop, stubble, mustard tee, grey-green sweatpants, red wristband.
export const BRUNO = { skin: 'tan', shirt: 0xd8a030, shirtStyle: 'tee', pants: 0x5a6a5c, pantsStyle: 'plain', hair: 'curlymop', hairCol: HAIR_COLORS.brown, beard: 'stubble',
  outfit: [['wristband', { col: 0xd8362e }], ['belt', { col: 0x6a4526 }]] };
// … the morning after he was thrown out: the same Bruno under a blue tarp.
export const BRUNO_TARP = { ...BRUNO, shirt: 0x2a6ad8, shirtStyle: 'plain', outfit: [['cape', { col: 0x2a6ad8 }], ['scarf', { col: 0x2a6ad8 }]] };
// … cleaned up: navy blazer, red tie, hair combed flat.
export const BRUNO_SUIT = { skin: 'tan', shirt: 0x27336b, shirtStyle: 'blazer', pants: 0x27336b, pantsStyle: 'plain', hair: 'slick', hairCol: HAIR_COLORS.brown, beard: 'stubble', outfit: [['tie', { col: 0xd8362e }]] };
export const BRUNO_BOOTS = { ...BRUNO_SUIT, outfit: [['tie', { col: 0xd8362e }], ['boots', { col: 0x3a6a3a }]] };
// … the last scene: his own tee, a tie he did not put on, hair combed.
export const BRUNO_TIE = { ...BRUNO, hair: 'slick', outfit: [['tie', { col: 0xd8362e }], ['wristband', { col: 0xd8362e }]] };
// Pearl, 67 (neighbour; wished for a garden, mows her roof): straw hat, silver perm, pink stripes under green overalls, gloves, boots.
export const PEARL = { skin: 'brown', shirt: 0xf2a0b8, shirtStyle: 'stripes', pants: 0x3a8a5a, pantsStyle: 'plain', hair: 'perm', hairCol: HAIR_COLORS.silver, wrinkles: true, rosy: true,
  outfit: [['cowboyhat', { col: 0xe8c878 }], ['overalls', { col: 0x3a8a5a }], ['gloves', { col: 0xf2c430 }], ['boots', { col: 0x8a5a34 }]] };
// Harbormaster Finch, 58: white captain's cap, grey full beard, navy uniform, gold badge.
export const FINCH = { skin: 'light', shirt: 0x1f2f5a, shirtStyle: 'uniform', pants: 0xf2efe6, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.gray, beard: 'full', beardCol: HAIR_COLORS.gray, wrinkles: true,
  outfit: [['cap', { col: 0xfbf8f0 }], ['badge', { col: 0xf2c430 }], ['wristband', { col: 0xf2c430 }]] };
export const TOUR_A = { skin: 'pale', shirt: 0xe85a8a, shirtStyle: 'hoodie', pants: 0x3a4a6a, pantsStyle: 'jeans', hair: 'bob', hairCol: HAIR_COLORS.blonde, outfit: [['sunglasses', { up: true }], ['satchel', { col: 0x3a8ad8 }]] };
export const TOUR_B = { skin: 0x7a4a2a, shirt: 0x3aa8a0, shirtStyle: 'plaid', pants: 0x5a4a3c, pantsStyle: 'plain', hair: 'crop', hairCol: HAIR_COLORS.black, beard: 'goatee', outfit: [['backpack', { col: 0xf28a2a }]] };
export const TOUR_KID = { skin: 'yellow', shirt: 0x9a6ad8, shirtStyle: 'tee', pants: 0x3a6ad8, pantsStyle: 'jeans', hair: 'pigtails', hairCol: HAIR_COLORS.black, rosy: true, freckles: true };
export const CAST = { Bruno: BRUNO, 'Bruno (tarp)': BRUNO_TARP, 'Bruno (suit)': BRUNO_SUIT, Pearl: PEARL, 'Harbormaster Finch': FINCH, 'Tourist A': TOUR_A, 'Tourist B': TOUR_B, 'Tourist kid': TOUR_KID };

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; return A; };
export const bruno = (S, face, pos, ry = 0, o = BRUNO) => mk(S, o, 'bruno', face, pos, ry, 1.0);
export const pearl = (S, face, pos, ry = 0) => mk(S, PEARL, 'pearl', face, pos, ry, 0.93);
export const finch = (S, face, pos, ry = 0) => mk(S, FINCH, 'finch', face, pos, ry, 1.06);
export const tourA = (S, face, pos, ry = 0) => mk(S, TOUR_A, 'tourA', face, pos, ry, 0.97);
export const tourB = (S, face, pos, ry = 0) => mk(S, TOUR_B, 'tourB', face, pos, ry, 1.03);
export const tourKid = (S, face, pos, ry = 0) => mk(S, TOUR_KID, 'tourKid', face, pos, ry, 0.66);

export const ps = (...a) => a.reduce((x, y) => addPose(x, y), {});
export const clamp01 = x => Math.max(0, Math.min(1, x));
export const ramp = (t, a, b) => clamp01((t - a) / (b - a));
export const sm = (t, a, b) => { const x = ramp(t, a, b); return x * x * (3 - 2 * x); };
export const lerp = (a, b, k) => a + (b - a) * k;
export const headOf = (A) => { A.root.updateMatrixWorld(true); return A.headMesh.getWorldPosition(new THREE.Vector3()); };
export const place = (A, x, y, z, ry) => { A.root.position.set(x, y, z); if (ry !== undefined) A.root.rotation.y = ry * D; };
// close-up from the front / 3-4 of a character facing `ry` whose head is at h
export function faceCam(cam, p, h, ry, { dist = 6.8, lens = 34, side = 0.8, up = 0.2, push = 0.8, look = -0.3 } = {}) {
  const fx = Math.sin(ry * D), fz = Math.cos(ry * D), rx = fz, rz = -fx; const at = d => [h[0] + fx * d + rx * side, h[1] + up, h[2] + fz * d + rz * side];
  camPath(cam, p, at(dist), at(dist - push), [h[0], h[1] + look, h[2]], [h[0], h[1] + look + 0.02, h[2]], lens); }
export const hd = (A, y = 0) => [A.root.position.x, A.root.position.y + 4.64 * (A.s || 1) + y, A.root.position.z];
export const allow = (S, ...pairs) => { S.userData.allowContact = [...(S.userData.allowContact || []), ...pairs]; };
export const hold = (g, A, side = 'R', off = [0, -0.3, 0.2]) => { const p = pinky(A, side); g.position.set(p.x + off[0], p.y + off[1], p.z + off[2]); return p; };
const backOut = t => { if (t <= 0) return 0; if (t >= 1) return 1; const c = 1.7, u = t - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
export function hn(keys, t, fn = backOut) { if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) { const [t0, a] = keys[i], [t1, b] = keys[i + 1]; if (t <= t1) return a + (b - a) * fn((t - t0) / (t1 - t0)); } return keys[keys.length - 1][1]; }
export const lin = (keys, t) => hn(keys, t, x => x);
export const shake = (cam, t, t0, k = 1, len = 0.7) => { const u = t - t0; if (u < 0 || u > len) return; const a = Math.exp(-u * 6 * 0.7 / len) * 0.25 * k; cam.position.x += Math.sin(u * 60) * a; cam.position.y += Math.sin(u * 47 + 1) * a; };
export const arc = (a, b, h, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * h, lerp(a[2], b[2], u)];
export const look = (l, k = 0.45) => ({ turn: l.turn * k, nod: l.nod * k });
// walk A from a to b (xz) between t0..t1 with ease in/out and a lean into the start/stop; returns the pose to add
export function go(A, t, t0, t1, a, b, { speed = 1.15, amp = 1, face = true } = {}) { const u = sm(t, t0, t1), x = lerp(a[0], b[0], u), z = lerp(a[1], b[1], u); A.root.position.x = x; A.root.position.z = z; if (face) A.root.rotation.y = Math.atan2(b[0] - a[0], b[1] - a[1]);
  const mv = t > t0 && t < t1 ? Math.sin(ramp(t, t0, t1) * Math.PI) : 0; const k = Math.min(1, mv * 2.5); return ps(k > 0.02 ? walk(t, speed, 38 * amp * k) : {}, { lean: mv * 5 }); }
export const two = (cam, p, cx, y, z, { dist = 14, lens = 24, push = 1, dx = 0.7, up = 0.5 } = {}) => camPath(cam, p, [cx + dx, y + up, z + dist], [cx, y + up * 0.7, z + dist - push], [cx, y, z], [cx, y, z], lens);
// lie an avatar flat on its back at (x, z) with its head toward +x (k = 1) — used for sleeping on the dock and for flying through the air
export const lie = (A, x, y, z, ry = 90, pitch = -90) => { A.root.position.set(x, y, z); A.root.rotation.order = 'YXZ'; A.root.rotation.set(pitch * D, ry * D, 0); };
export const FLAIL = (t, k = 1) => ({ rUp: 110 + Math.sin(t * 17) * 40 * k, lUp: 110 + Math.sin(t * 15 + 1) * 40 * k, rLeg: Math.sin(t * 13) * 40 * k, lLeg: -Math.sin(t * 13) * 40 * k, nod: -10 });
