// Episode 028 (Who's Driving the Moon?) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS } from '../../engine/kit.js';

// Otis, 41 (narrator, the moon's driver for nineteen years): salt-and-pepper crew cut + full beard, long mustard scarf, navy flight jacket, leather gloves and boots.
export const OTIS = { skin: 0x9a6a44, shirt: 0x27336b, shirtStyle: 'jacket', pants: 0x4a4034, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.saltpepper, beard: 'full', beardCol: HAIR_COLORS.saltpepper,
  outfit: [['scarf', { col: 0xf2c420 }], ['gloves', { col: 0x6a3a22 }], ['boots', { col: 0x3a2414 }], 'belt'] };
// Ms. Vesper, 50s (Head of the Department of Sky): silver bob, glasses, teal uniform with a tie and a brass badge, clipboard.
export const VESPER = { skin: 'pale', shirt: 0x1f7a7a, shirtStyle: 'uniform', pants: 0x22323a, pantsStyle: 'plain', hair: 'bob', hairCol: HAIR_COLORS.silver, wrinkles: true,
  outfit: ['glasses', ['tie', { col: 0xb8432e }], ['badge', { col: 0xd8a848 }], ['boots', { col: 0x1a1a1e }]] };
// Townsfolk
export const BAKER = { skin: 'tan', shirt: 0xf4f0e6, shirtStyle: 'shirt', pants: 0x5a5a66, pantsStyle: 'plain', hair: 'slick', hairCol: HAIR_COLORS.black, beard: 'mustache', outfit: [['apron', { col: 0xd8362e }], 'chefhat'] };
export const FARMER = { skin: 'brown', shirt: 0xc8402e, shirtStyle: 'plaid', pants: 0x3a5a8a, pantsStyle: 'jeans', hair: 'braids', hairCol: HAIR_COLORS.black, outfit: ['overalls', 'cowboyhat', ['boots', { col: 0x6a4526 }]] };
export const KID = { skin: 'yellow', shirt: 0x8a4ad8, shirtStyle: 'stripes', pants: 0x2a8a8a, pantsStyle: 'jeans', hair: 'pigtails', hairCol: HAIR_COLORS.ginger, freckles: true, outfit: [['backpack', { col: 0xf2a424 }]] };
export const GRAN = { skin: 'light', shirt: 0xb89af0, shirtStyle: 'sweater', pants: 0x6a5a7a, pantsStyle: 'plain', hair: 'perm', hairCol: HAIR_COLORS.white, wrinkles: true, outfit: [['scarf', { col: 0x38a86a }]] };
export const CAST = { Otis: OTIS, 'Ms. Vesper': VESPER, Baker: BAKER, Farmer: FARMER, Kid: KID, Gran: GRAN };

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; return A; };
export const otis = (S, face, pos, ry = 0) => mk(S, OTIS, 'otis', face, pos, ry, 1.0);
export const vesper = (S, face, pos, ry = 0) => mk(S, VESPER, 'vesper', face, pos, ry, 1.04);
export const baker = (S, face, pos, ry = 0) => mk(S, BAKER, 'baker', face, pos, ry, 1.05);
export const farmer = (S, face, pos, ry = 0) => mk(S, FARMER, 'farmer', face, pos, ry, 0.98);
export const kid = (S, face, pos, ry = 0) => mk(S, KID, 'kid', face, pos, ry, 0.72);
export const gran = (S, face, pos, ry = 0) => mk(S, GRAN, 'gran', face, pos, ry, 0.92);

export const ps = (...a) => a.reduce((x, y) => addPose(x, y), {});
export const clamp01 = x => Math.max(0, Math.min(1, x));
export const ramp = (t, a, b) => clamp01((t - a) / (b - a));
export const sm = (t, a, b) => { const x = ramp(t, a, b); return x * x * (3 - 2 * x); };
export const lerp = (a, b, k) => a + (b - a) * k;
export const headOf = (A) => { A.root.updateMatrixWorld(true); return A.headMesh.getWorldPosition(new THREE.Vector3()); };
export const place = (A, x, y, z, ry) => { A.root.position.set(x, y, z); if (ry !== undefined) A.root.rotation.y = ry * D; };
export function faceCam(cam, p, h, ry, { dist = 6.8, lens = 34, side = 0.8, up = 0.2, push = 0.8, look = -0.3 } = {}) {
  const fx = Math.sin(ry * D), fz = Math.cos(ry * D), rx = fz, rz = -fx; const at = d => [h[0] + fx * d + rx * side, h[1] + up, h[2] + fz * d + rz * side];
  camPath(cam, p, at(dist), at(dist - push), [h[0], h[1] + look, h[2]], [h[0], h[1] + look + 0.02, h[2]], lens); }
export const allow = (S, ...pairs) => { S.userData.allowContact = [...(S.userData.allowContact || []), ...pairs]; };
export const hold = (g, A, side = 'R', off = [0, -0.3, 0.2]) => { const p = pinky(A, side); g.position.set(p.x + off[0], p.y + off[1], p.z + off[2]); return p; };
const backOut = t => { if (t <= 0) return 0; if (t >= 1) return 1; const c = 1.7, u = t - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
export function hn(keys, t, fn = backOut) { if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) { const [t0, a] = keys[i], [t1, b] = keys[i + 1]; if (t <= t1) return a + (b - a) * fn((t - t0) / (t1 - t0)); } return keys[keys.length - 1][1]; }
export const shake = (cam, t, t0, k = 1, len = 0.7) => { const u = t - t0; if (u < 0 || u > len) return; const a = Math.exp(-u * 6 * 0.7 / len) * 0.25 * k; cam.position.x += Math.sin(u * 60) * a; cam.position.y += Math.sin(u * 47 + 1) * a; };
export const rumble = (cam, t, k = 1) => { cam.position.x += Math.sin(t * 53) * 0.05 * k; cam.position.y += Math.sin(t * 41 + 1) * 0.05 * k; };
export const arc = (a, b, h, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * h, lerp(a[2], b[2], u)];
export const look = (l, k = 0.45) => ({ turn: l.turn * k, nod: l.nod * k });
export const SLEEP = { rLeg: 78, lLeg: 78, rFwd: 18, lFwd: 18, nod: 34, tilt: 14, lean: -8 };
