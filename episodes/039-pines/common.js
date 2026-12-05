// Episode 039 (The Forest Followed Me Home) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS, pine39, pineWalk } from '../../engine/kit.js';

// Bea, 29 (narrator; weekend hiker who keeps a souvenir from every hike): tan skin, freckles, ginger ponytail, teal headband, mustard jacket, olive trousers, brown boots, a leather satchel.
export const BEA = { skin: 'tan', shirt: 0xe8b830, shirtStyle: 'jacket', pants: 0x55653a, pantsStyle: 'plain', hair: 'ponytail', hairCol: HAIR_COLORS.ginger, freckles: true,
  outfit: [['headband', { col: 0x2a9a9a }], ['boots', { col: 0x7a4a2a }], ['satchel', { col: 0x8a5a30 }]] };
// Duke, 60-ish (gas station man): pale, grey walrus moustache, balding, navy overalls over a cream shirt, red cap, work gloves.
export const DUKE = { skin: 'pale', shirt: 0x2a4a7a, shirtStyle: 'overalls', pants: 0x2a4a7a, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.gray, beard: 'walrus', wrinkles: true,
  outfit: [['cap', { col: 0xc8281e }], ['gloves', { col: 0xd8c8a0 }]] };
// Ranger Hollis, 50-ish: brown skin, salt-and-pepper crew cut + goatee, khaki uniform, olive ranger hat, badge, belt.
export const HOLLIS = { skin: 'brown', shirt: 0xb0a070, shirtStyle: 'uniform', pants: 0x4a5a3a, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.saltpepper, beard: 'goatee',
  outfit: [['cowboyhat', { col: 0x5a6a3a }], ['badge', { col: 0xe8c040 }], ['belt', { col: 0x3a2a20 }]] };
// Mr. Krantz, the landlord: light skin, black comb-over, moustache, purple blazer, tie, glasses.
export const KRANTZ = { skin: 'light', shirt: 0x5a3a7a, shirtStyle: 'blazer', pants: 0x2a2a30, pantsStyle: 'plain', hair: 'combover', hairCol: HAIR_COLORS.black, beard: 'mustache', wrinkles: true, outfit: [['tie', { col: 0xe8b830 }], 'glasses'] };
// the parking officer: dark skin, black bun, navy uniform, cap, badge
export const OFFICER = { skin: 0x7a4a2a, shirt: 0x26365a, shirtStyle: 'uniform', pants: 0x26365a, pantsStyle: 'plain', hair: 'bun', hairCol: HAIR_COLORS.black, outfit: [['cap', { col: 0x26365a }], ['badge', { col: 0xe8c040 }]] };
// the news anchor: light skin, platinum bob, wine blazer
export const ANCHOR = { skin: 'light', shirt: 0x7a2a4a, shirtStyle: 'blazer', pants: 0x2a2a30, pantsStyle: 'plain', hair: 'bob', hairCol: HAIR_COLORS.platinum, outfit: [['tie', { col: 0xf2ead8 }]] };
export const KIDS = [
  { skin: 'yellow', shirt: 0xc8281e, shirtStyle: 'tee', pants: 0x3a4a6a, pantsStyle: 'jeans', hair: 'spiky', hairCol: HAIR_COLORS.black, rosy: true },
  { skin: 'brown', shirt: 0x2a9a8a, shirtStyle: 'stripes', pants: 0x5a4a3c, pantsStyle: 'plain', hair: 'puffs', hairCol: HAIR_COLORS.darkbrown, freckles: true, outfit: [['backpack', { col: 0xe86a9a }]] },
];
export const CAST = { Bea: BEA, Duke: DUKE, 'Ranger Hollis': HOLLIS, 'Mr. Krantz': KRANTZ, Officer: OFFICER, Anchor: ANCHOR, 'Kid A': KIDS[0], 'Kid B': KIDS[1] };

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const bea = (S, face, pos, ry = 0) => mk(S, BEA, 'bea', face, pos, ry, 1.0);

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
export const hd = (A, y = 0) => [A.root.position.x, A.root.position.y + 4.64 * (A.s || 1) + y, A.root.position.z];
export const hw = (A, y = 0) => { const v = headOf(A); return [v.x, v.y + y, v.z]; };
export const allow = (S, ...pairs) => { S.userData.allowContact = [...(S.userData.allowContact || []), ...pairs]; };
export const hold = (g, A, side = 'R', off = [0, -0.3, 0.2]) => { const p = pinky(A, side); g.position.set(p.x + off[0], p.y + off[1], p.z + off[2]); return p; };
const backOut = t => { if (t <= 0) return 0; if (t >= 1) return 1; const c = 1.7, u = t - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
export function hn(keys, t, fn = backOut) { if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) { const [t0, a] = keys[i], [t1, b] = keys[i + 1]; if (t <= t1) return a + (b - a) * fn((t - t0) / (t1 - t0)); } return keys[keys.length - 1][1]; }
export const lin = (keys, t) => hn(keys, t, x => x);
export const sml = (keys, t) => hn(keys, t, x => x * x * (3 - 2 * x));
export const shake = (cam, t, t0, k = 1, len = 0.7) => { const u = t - t0; if (u < 0 || u > len) return; const a = Math.exp(-u * 6 * 0.7 / len) * 0.25 * k; cam.position.x += Math.sin(u * 60) * a; cam.position.y += Math.sin(u * 47 + 1) * a; };
export const rumble = (cam, t, k = 1) => { cam.position.x += Math.sin(t * 41) * 0.05 * k; cam.position.y += Math.sin(t * 53 + 1) * 0.05 * k; };
export const arc = (a, b, h, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * h, lerp(a[2], b[2], u)];
export const look = (l, k = 0.45) => ({ turn: l.turn * k, nod: l.nod * k });
export const face = (A, t, keys) => { let f = keys[0][1]; for (const [t0, n] of keys) if (t >= t0) f = n; if (A._f !== f) { A.setFace(f); A._f = f; } };
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
const rng = (seed) => { let s = seed * 9301 + 49297; return () => (s = (s * 9301 + 49297) % 233280) / 233280; };

// ---- the trees ----
// a herd: n pines, heights hmin..hmax; with `little`, the last one is the little one (5.5 tall)
export function grove(S, n, { seed = 1, hmin = 13, hmax = 19, little = true } = {}) { const R = rng(seed); return [...Array(n)].map((_, i) => { const P = pine39(S, { h: little && i === n - 1 ? 5.5 : hmin + R() * (hmax - hmin), seed: seed * 50 + i }); P.ph = R() * 6.28; P.i = i; return P; }); }
// sum numeric pose fields; arrays (look) = last wins
export const tp = (...a) => { const o = {}; for (const p of a) for (const k in p) { if (Array.isArray(p[k])) o[k] = p[k]; else o[k] = (o[k] || 0) + p[k]; } return o; };
export const tidle = (P, t, k = 1) => ({ tilt: Math.sin(t * 1.3 + P.ph) * 1.6 * k, bob: Math.sin(t * 2.1 + P.ph) * 0.06 * k, blink: ((t * 0.31 + P.ph * 0.16) % 1) < 0.04 ? 1 : 0 });
export const tset = (P, x, z, ry = 0, y = 0) => { P.root.position.set(x, y, z); P.root.rotation.y = ry * D; };
// default arms for a standing tree (pose() defaults apply only when aR/aL are absent, so add explicit ones when summing)
export const ARMS = { aR: 24, aL: 24 };
export const twalk = (t, sp, amp) => pineWalk(t, sp, amp);
// jittered grid of n spots in a box, skipping circles in `avoid`
export function spots(n, seed, { x0, x1, z0, z1, avoid = [] }) { const R = rng(seed); const out = []; const area = (x1 - x0) * (z1 - z0), gap = Math.sqrt(area / (n * 1.15));
  for (let z = z0 + gap / 2; z < z1 && out.length < n; z += gap) for (let x = x0 + gap / 2 + ((Math.round((z - z0) / gap)) % 2) * gap * 0.5; x < x1 && out.length < n; x += gap) { const px = x + (R() - 0.5) * gap * 0.4, pz = z + (R() - 0.5) * gap * 0.4; if (avoid.some(([ax, az, r]) => Math.hypot(px - ax, pz - az) < r)) continue; out.push([px, pz, R() * 6.28]); } return out; }
// make a tree look at a world point (returns a pose with `look`)
export const tlook = (P, p) => ({ look: P.lookAt(Array.isArray(p) ? { x: p[0], y: p[1], z: p[2] } : p) });
