// Episode 037 (Somebody Is Fixing My Trash) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS, PEB37, sling37 } from '../../engine/kit.js';

// Gwen, 45 (narrator; runs the only diner in Pebble, burns everything): light skin, freckles, ginger bob, red headband, teal diner uniform, cream apron, white boots.
export const GWEN = { skin: 'light', shirt: 0x2a9a94, shirtStyle: 'uniform', pants: 0x2a9a94, pantsStyle: 'plain', hair: 'bob', hairCol: HAIR_COLORS.ginger, freckles: true,
  outfit: [['headband', { col: 0xd8362e }], ['apron', { col: 0xf6efe0 }], ['boots', { col: 0xf2f0ea }]] };
// Hugo, 75 (the repairman on the far side): brown skin, white balding hair + walrus moustache, wrinkles, mustard plaid shirt, navy overalls, goggles on his forehead, work gloves, left arm in a sling.
export const HUGO = { skin: 'brown', shirt: 0xd8a02a, shirtStyle: 'plaid', pants: 0x2a3a6a, pantsStyle: 'jeans', hair: 'balding', hairCol: HAIR_COLORS.white, beard: 'walrus', beardCol: HAIR_COLORS.white, wrinkles: true,
  outfit: [['overalls', { col: 0x2a3a6a }], 'goggles', ['gloves', { col: 0x6a4a2a }], ['boots', { col: 0x4a3424 }]] };
// Big Moe, 50 (regular at table four; the best throwing arm in Pebble): tan skin, full brown beard, red trucker cap, grey tee under an olive vest, jeans, boots. Scale 1.14.
export const MOE = { skin: 'tan', shirt: 0x8a8a92, shirtStyle: 'tee', pants: 0x2a3a5a, pantsStyle: 'jeans', hair: 'crew', hairCol: HAIR_COLORS.brown, beard: 'full',
  outfit: [['cap', { col: 0xc8281e }], ['vest', { col: 0x5a6a3a }], ['boots', { col: 0x5a3a22 }]] };
// the banana-peel man: pale, slick black hair, moustache, navy blazer, yellow tie, top hat
export const PEEL = { skin: 'pale', shirt: 0x26365a, shirtStyle: 'blazer', pants: 0x3a3a42, pantsStyle: 'plain', hair: 'slick', hairCol: HAIR_COLORS.black, beard: 'mustache', hat: true, hatCol: 0x26365a, outfit: [['tie', { col: 0xf2c21e }]] };
// customers / townsfolk
const TOWN = [
  { skin: 'yellow', shirt: 0x8a5ad0, shirtStyle: 'sweater', pants: 0x4a4a52, pantsStyle: 'plain', hair: 'perm', hairCol: HAIR_COLORS.silver, wrinkles: true, outfit: ['glasses', ['scarf', { col: 0xf2a0b8 }]] },
  { skin: 0x7a4a2a, shirt: 0x2a6ad8, shirtStyle: 'uniform', pants: 0x26365a, pantsStyle: 'plain', hair: 'buzz', hairCol: HAIR_COLORS.black, outfit: [['cap', { col: 0x2a6ad8 }], ['satchel', { col: 0x8a5a30 }]] },
  { skin: 'light', shirt: 0xf2c21e, shirtStyle: 'hoodie', pants: 0x3a6a4a, hair: 'pigtails', hairCol: HAIR_COLORS.blonde, freckles: true, rosy: true },
  { skin: 'tan', shirt: 0xe86a3a, shirtStyle: 'stripes', pants: 0x5a4a3c, pantsStyle: 'plain', hair: 'afro', hairCol: HAIR_COLORS.darkbrown, beard: 'goatee' },
  { skin: 'pale', shirt: 0x3a8a5a, shirtStyle: 'shirt', pants: 0x3a3a42, pantsStyle: 'plain', hair: 'lowbun', hairCol: HAIR_COLORS.auburn, outfit: [['bowtie', { col: 0xd8362e }]] },
];
export const CAST = { Gwen: GWEN, Hugo: HUGO, 'Big Moe': MOE, 'Peel man': PEEL, 'Town 0': TOWN[0], 'Town 1': TOWN[1], 'Town 2': TOWN[2], 'Town 3': TOWN[3], 'Town 4': TOWN[4] };

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const gwen = (S, face, pos, ry = 0) => mk(S, GWEN, 'gwen', face, pos, ry, 1.0);
export const hugo = (S, face, pos, ry = 0) => { const A = mk(S, HUGO, 'hugo', face, pos, ry, 0.92); sling37(A); return A; };
export const moe = (S, face, pos, ry = 0) => mk(S, MOE, 'moe', face, pos, ry, 1.14);
export const peel = (S, face, pos, ry = 0) => mk(S, PEEL, 'peel', face, pos, ry, 1.0);
export const town = (S, i, face, pos, ry = 0) => mk(S, TOWN[i % TOWN.length], 'town' + i, face, pos, ry, i === 2 ? 0.72 : 0.94 + (i % 4) * 0.03);
export const SLING = { lFwd: 52, lUp: -30 };
// put an avatar on the planet's curve (outside the flat cap): keeps its scale, tilts it to the ground normal
export const stand = (A, x, z, ry = 0) => { PEB37.stand(A, x, z, ry); return A; };

export const ps = (...a) => a.reduce((x, y) => addPose(x, y), {});
export const clamp01 = x => Math.max(0, Math.min(1, x));
export const ramp = (t, a, b) => clamp01((t - a) / (b - a));
export const sm = (t, a, b) => { const x = ramp(t, a, b); return x * x * (3 - 2 * x); };
export const lerp = (a, b, k) => a + (b - a) * k;
export const headOf = (A) => { A.root.updateMatrixWorld(true); return A.headMesh.getWorldPosition(new THREE.Vector3()); };
export const place = (A, x, y, z, ry) => { A.root.position.set(x, y, z); if (ry !== undefined) A.root.rotation.y = ry * D; };
// close-up from the front / 3-4 of a character facing `ry` whose head is at h
export function faceCam(cam, p, h, ry, { dist = 6.8, lens = 34, side = 0.8, up = 0.2, push = 0.8, look = -0.3 } = {}) {
  dist *= 1.16; const fx = Math.sin(ry * D), fz = Math.cos(ry * D), rx = fz, rz = -fx; const at = d => [h[0] + fx * d + rx * side, h[1] + up, h[2] + fz * d + rz * side];
  camPath(cam, p, at(dist), at(dist - push), [h[0], h[1] + look, h[2]], [h[0], h[1] + look + 0.02, h[2]], lens); }
export const hd = (A, y = 0) => { const v = headOf(A); return [v.x, v.y + y, v.z]; };
export const allow = (S, ...pairs) => { S.userData.allowContact = [...(S.userData.allowContact || []), ...pairs]; };
export const hold = (g, A, side = 'R', off = [0, -0.3, 0.2]) => { const p = pinky(A, side); g.position.set(p.x + off[0], p.y + off[1], p.z + off[2]); return p; };
const backOut = t => { if (t <= 0) return 0; if (t >= 1) return 1; const c = 1.7, u = t - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
export function hn(keys, t, fn = backOut) { if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) { const [t0, a] = keys[i], [t1, b] = keys[i + 1]; if (t <= t1) return a + (b - a) * fn((t - t0) / (t1 - t0)); } return keys[keys.length - 1][1]; }
export const lin = (keys, t) => hn(keys, t, x => x);
export const sml = (keys, t) => hn(keys, t, x => x * x * (3 - 2 * x));
export const shake = (cam, t, t0, k = 1, len = 0.7) => { const u = t - t0; if (u < 0 || u > len) return; const a = Math.exp(-u * 6 * 0.7 / len) * 0.25 * k; cam.position.x += Math.sin(u * 60) * a; cam.position.y += Math.sin(u * 47 + 1) * a; };
export const arc = (a, b, h, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * h, lerp(a[2], b[2], u)];
export const look = (l, k = 0.45) => ({ turn: l.turn * k, nod: l.nod * k });
export const face = (A, t, keys) => { let f = keys[0][1]; for (const [t0, n] of keys) if (t >= t0) f = n; if (A._f !== f) { A.setFace(f); A._f = f; } };
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const hop = (x, a, b, h) => x > a && x < b ? Math.sin((x - a) / (b - a) * Math.PI) * h : 0;
export const mid = (A) => { const a = pinky(A, 'R'), b = pinky(A, 'L'); return [(a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2]; };
