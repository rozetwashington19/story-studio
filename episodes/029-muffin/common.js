// Episode 029 (Never Give My Neighbor a Muffin) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS, walk, idle } from '../../engine/kit.js';

// Felix, 33 (narrator, new in town): auburn feathered hair, freckles, teal sweater, brown satchel, boots.
export const FELIX = { skin: 'light', shirt: 0x2a9d8f, shirtStyle: 'sweater', pants: 0x4a4a5a, pantsStyle: 'plain', hair: 'feathered', hairCol: HAIR_COLORS.auburn, freckles: true,
  outfit: [['satchel', { col: 0x8a5a34 }], ['boots', { col: 0x6a4526 }], ['wristband', { col: 0xf2c430 }]] };
// Mrs. Plum, 78 (the neighbour; undefeated): tiny, white bun with a gold bow, glasses, plum cardigan, pink apron.
export const PLUM = { skin: 'pale', shirt: 0x7a3a9a, shirtStyle: 'sweater', pants: 0x4a3a5a, pantsStyle: 'plain', hair: 'bun', hairCol: HAIR_COLORS.white, wrinkles: true, rosy: true,
  outfit: ['glasses', ['bow', { col: 0xf2c430 }], ['apron', { col: 0xf7d8e0 }]] };
// Mayor Dunn, 60s (lost to a fruit basket thirty-one years ago): top hat, walrus moustache, navy blazer, red sash, gold tie.
export const MAYOR = { skin: 'tan', shirt: 0x27336b, shirtStyle: 'blazer', pants: 0x3a3a44, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.gray, beard: 'walrus', beardCol: HAIR_COLORS.gray, wrinkles: true, hat: true, hatCol: 0x1a1a22,
  outfit: [['sash', { col: 0xd8362e }], ['tie', { col: 0xf2c430 }]] };
export const MAILMAN = { skin: 'brown', shirt: 0x4a7ad8, shirtStyle: 'uniform', pants: 0x2a3a6a, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.black, beard: 'stubble', outfit: [['cap', { col: 0x2a3a6a }], ['satchel', { col: 0x6a4526 }]] };
export const KID = { skin: 'brown', shirt: 0xf2c430, shirtStyle: 'stripes', pants: 0x3a6ad8, pantsStyle: 'jeans', hair: 'puffs', hairCol: HAIR_COLORS.darkbrown, rosy: true, outfit: [['backpack', { col: 0xd8362e }]] };
export const OWNER = { skin: 'yellow', shirt: 0xfbf6ea, shirtStyle: 'shirt', pants: 0x2a2a34, pantsStyle: 'plain', hair: 'slick', hairCol: HAIR_COLORS.black, beard: 'goatee', outfit: [['vest', { col: 0xb8262e }], ['bowtie', { col: 0xf2c430 }]] };
export const NEIGH_A = { skin: 'tan', shirt: 0x4a9a5a, shirtStyle: 'plaid', pants: 0x5a4a3c, pantsStyle: 'plain', hair: 'longwaves', hairCol: HAIR_COLORS.brown };
export const NEIGH_B = { skin: 0x7a4a2a, shirt: 0xf28a3a, shirtStyle: 'tee', pants: 0x3a3a44, pantsStyle: 'jeans', hair: 'afro', hairCol: HAIR_COLORS.black, outfit: ['headphones'] };
export const TRAV_A = { skin: 'light', shirt: 0x8a5a34, shirtStyle: 'jacket', pants: 0x3a4a6a, pantsStyle: 'jeans', hair: 'short', hairCol: HAIR_COLORS.blonde, outfit: [['beanie', { col: 0xd8362e }], ['backpack', { col: 0x3a6a4a }]] };
export const TRAV_B = { skin: 'tan', shirt: 0x6a6a7a, shirtStyle: 'hoodie', pants: 0x2a2a34, pantsStyle: 'jeans', hair: 'buzz', hairCol: HAIR_COLORS.black, beard: 'full', outfit: [['scarf', { col: 0x3aa8a0 }]] };
export const CAST = { Felix: FELIX, 'Mrs. Plum': PLUM, 'Mayor Dunn': MAYOR, Mailman: MAILMAN, Kid: KID, 'Shop owner': OWNER, 'Neighbour A': NEIGH_A, 'Neighbour B': NEIGH_B, 'Traveller A': TRAV_A, 'Traveller B': TRAV_B };

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; return A; };
export const felix = (S, face, pos, ry = 0) => mk(S, FELIX, 'felix', face, pos, ry, 1.0);
export const plum = (S, face, pos, ry = 0) => mk(S, PLUM, 'plum', face, pos, ry, 0.84);
export const mayor = (S, face, pos, ry = 0) => mk(S, MAYOR, 'mayor', face, pos, ry, 1.06);
export const mailman = (S, face, pos, ry = 0) => mk(S, MAILMAN, 'mailman', face, pos, ry, 1.0);
export const kid = (S, face, pos, ry = 0) => mk(S, KID, 'kid', face, pos, ry, 0.66);
export const owner = (S, face, pos, ry = 0) => mk(S, OWNER, 'owner', face, pos, ry, 1.02);
export const neighA = (S, face, pos, ry = 0) => mk(S, NEIGH_A, 'neighA', face, pos, ry, 0.97);
export const neighB = (S, face, pos, ry = 0) => mk(S, NEIGH_B, 'neighB', face, pos, ry, 1.03);
export const travA = (S, face, pos, ry = 0) => mk(S, TRAV_A, 'travA', face, pos, ry, 1.0);
export const travB = (S, face, pos, ry = 0) => mk(S, TRAV_B, 'travB', face, pos, ry, 1.02);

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
export const shake = (cam, t, t0, k = 1, len = 0.7) => { const u = t - t0; if (u < 0 || u > len) return; const a = Math.exp(-u * 6 * 0.7 / len) * 0.25 * k; cam.position.x += Math.sin(u * 60) * a; cam.position.y += Math.sin(u * 47 + 1) * a; };
export const rumble = (cam, t, k = 1) => { cam.position.x += Math.sin(t * 53) * 0.05 * k; cam.position.y += Math.sin(t * 41 + 1) * 0.05 * k; };
export const arc = (a, b, h, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * h, lerp(a[2], b[2], u)];
export const look = (l, k = 0.45) => ({ turn: l.turn * k, nod: l.nod * k });
// walk A from a to b (xz) between t0..t1 with ease in/out and a lean into the start/stop; returns the pose to add
export function go(A, t, t0, t1, a, b, { speed = 1.15, amp = 1, face = true } = {}) { const u = sm(t, t0, t1), x = lerp(a[0], b[0], u), z = lerp(a[1], b[1], u); A.root.position.x = x; A.root.position.z = z; if (face) A.root.rotation.y = Math.atan2(b[0] - a[0], b[1] - a[1]);
  const mv = t > t0 && t < t1 ? Math.sin(ramp(t, t0, t1) * Math.PI) : 0; const k = Math.min(1, mv * 2.5); return ps(k > 0.02 ? walk(t, speed, 38 * amp * k) : {}, { lean: mv * 5 }); }
// holding something small in front of the chest with the right hand
export const OFFER = { rFwd: 78, rUp: -6 };
export const CARRY = { rFwd: 62, lFwd: 62, rUp: -14, lUp: -14 };
export const GASP = { rFwd: 122, lFwd: 122, rUp: -16, lUp: -16, lean: -4 };
export const two = (cam, p, cx, y, z, { dist = 14, lens = 24, push = 1, dx = 0.7, up = 0.5 } = {}) => camPath(cam, p, [cx + dx, y + up, z + dist], [cx, y + up * 0.7, z + dist - push], [cx, y, z], [cx, y, z], lens);
