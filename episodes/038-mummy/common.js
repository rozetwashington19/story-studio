// Episode 038 (I Covered a Mummy's Shift) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS, crowd33 } from '../../engine/kit.js';

const BAND = 0xe8dfc6, OLD = 0xd9cba2;
// Dennis, 39 (narrator; tour guide at the Great Pyramid): light skin, receding brown hair, stubble, teal hibiscus shirt, khaki trousers, tan boots, straw hat, orange wristband; a red tour pennant.
export const DENNIS = { skin: 'light', shirt: 0x1f9a9a, shirtStyle: 'hawaiian', pants: 0xc8b07a, pantsStyle: 'plain', hair: 'receding', hairCol: HAIR_COLORS.brown, beard: 'stubble',
  outfit: [['cowboyhat', { col: 0xe8cf8a }], ['boots', { col: 0xa87a48 }], ['wristband', { col: 0xf2802a }]] };
// Dennis wrapped head to toe (lines 8–26), and half unrolled (27–33: white vest + polka-dot shorts, head and legs still wrapped)
export const DENNIS_M = { skin: 'light', shirt: BAND, pants: BAND, pantsStyle: 'plain', hair: 'receding', hairCol: HAIR_COLORS.brown, beard: 'stubble', outfit: [['bandages', { col: BAND }]] };
export const DENNIS_H = { skin: 'light', shirt: 0xf4f0e6, shirtStyle: 'plain', pants: 0xe8dfc6, pantsStyle: 'plain', hair: 'receding', hairCol: HAIR_COLORS.brown, beard: 'stubble', sleeves: false, outfit: [['bandages', { col: BAND, torso: false, arms: false }]] };
// Dennis afterwards (40–45): white vest, khaki trousers, his hat back
export const DENNIS_V = { skin: 'light', shirt: 0xf4f0e6, shirtStyle: 'plain', pants: 0xc8b07a, pantsStyle: 'plain', hair: 'receding', hairCol: HAIR_COLORS.brown, beard: 'stubble', sleeves: false, outfit: [['boots', { col: 0xa87a48 }], ['wristband', { col: 0xf2802a }]] };
export const DENNIS_S = { ...DENNIS_V, outfit: [['nemes', {}], ['boots', { col: 0xa87a48 }], ['wristband', { col: 0xf2802a }]] };
// Mr. Tut, ≈4,000 (the mummy on duty): grey-green skin, old yellowed wraps, gold cuffs, a teal sash of office.
export const TUT = { skin: 0x8fae8c, shirt: OLD, pants: OLD, pantsStyle: 'plain', wrinkles: true, outfit: [['bandages', { col: OLD }], ['sash', { col: 0x2a8a8a }], ['wristband', { col: 0xe8b830 }], ['belt', { col: 0xe8b830 }]] };
// Tut on holiday / as the new guide: sunburned, Dennis's shirt + hat, sunglasses pushed up
export const TUT_V = { skin: 0xd8705a, shirt: 0x1f9a9a, shirtStyle: 'hawaiian', pants: OLD, pantsStyle: 'plain', wrinkles: true, outfit: [['bandages', { col: OLD, torso: false, head: true }], ['cowboyhat', { col: 0xe8cf8a }], ['wristband', { col: 0xe8b830 }]] };
const TOUR = [
  { skin: 'tan', shirt: 0xf2c21e, shirtStyle: 'tee', pants: 0x4a6a8a, pantsStyle: 'jeans', hair: 'pigtails', hairCol: HAIR_COLORS.black, rosy: true, outfit: [['backpack', { col: 0xe86a8a }]] },                      // 0 the kid with the stickers
  { skin: 'pale', shirt: 0xe8e0d0, shirtStyle: 'shirt', pants: 0x6a5a48, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.gray, beard: 'mustache', wrinkles: true, outfit: [['satchel', { col: 0x3a3a42 }], 'glasses'] },   // 1 the man who yawns
  { skin: 'brown', shirt: 0xe86a8a, shirtStyle: 'stripes', pants: 0xf4f0e6, pantsStyle: 'plain', hair: 'afro', hairCol: HAIR_COLORS.black, outfit: [['sunglasses', { up: true }]] },                                  // 2 phone lady
  { skin: 'yellow', shirt: 0x3a8a3a, shirtStyle: 'polo', pants: 0x26365a, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.black, outfit: [['cap', { col: 0xf4f0e6 }]] },                                    // 3 cap guy
  { skin: 0x7a4a2a, shirt: 0x8a5ad0, shirtStyle: 'hoodie', pants: 0x3a3a42, pantsStyle: 'jeans', hair: 'braids', hairCol: HAIR_COLORS.darkbrown, outfit: ['headphones'] },                                         // 4 teen
  { skin: 'light', shirt: 0xf2802a, shirtStyle: 'plaid', pants: 0x5a4a3c, pantsStyle: 'plain', hair: 'bob', hairCol: HAIR_COLORS.auburn, freckles: true, outfit: [['scarf', { col: 0xf4f0e6 }]] },                  // 5 auntie
];
// Tut in Dennis's clothes before the sunburn (line 9, 10, 15)
export const TUT_T = { ...TUT_V, skin: 0x8fae8c };
export const CAST = { Dennis: DENNIS, 'Dennis (wrapped)': DENNIS_M, 'Dennis (half)': DENNIS_H, 'Dennis (sphinx)': DENNIS_S, 'Mr. Tut': TUT, 'Tut (holiday)': TUT_V, 'Kid': TOUR[0], 'Yawner': TOUR[1], 'Phone lady': TOUR[2], 'Cap guy': TOUR[3] };

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const dennis = (S, face, pos, ry = 0, o = DENNIS, name = 'dennis') => mk(S, o, name, face, pos, ry, 1.0);
export const tut = (S, face, pos, ry = 0, o = TUT) => mk(S, o, 'tut', face, pos, ry, 1.03);
export const tour = (S, i, face, pos, ry = 0, sc) => mk(S, TOUR[i % TOUR.length], 'tour' + i, face, pos, ry, sc || (i === 0 ? 0.72 : 0.94 + (i % 4) * 0.03));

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
// a block of crowd spots: jittered grid in [x0,x1]×[z0,z1], skipping circles in `avoid` [[x, z, r]]
export function spots(n, seed, { x0, x1, z0, z1, avoid = [] }) { let s = seed * 9301 + 49297; const R = () => (s = (s * 9301 + 49297) % 233280) / 233280; const out = []; const area = (x1 - x0) * (z1 - z0), gap = Math.sqrt(area / (n * 1.2));
  for (let z = z0 + gap / 2; z < z1 && out.length < n; z += gap) for (let x = x0 + gap / 2 + ((Math.round((z - z0) / gap)) % 2) * gap * 0.5; x < x1 && out.length < n; x += gap) { const px = x + (R() - 0.5) * gap * 0.45, pz = z + (R() - 0.5) * gap * 0.45; if (avoid.some(([ax, az, r]) => Math.hypot(px - ax, pz - az) < r)) continue; out.push([px, pz, R() * 6.28]); } return out; }
// an instanced crowd on `pts`; fn(i, t, o, ph) returns the per-person pose { x, z, ry, arms, armL, bob, nod, turn, lean }
export function mob(S, pts, seed = 5) { const C = crowd33(S, pts.length, { seed }); return { C, pts, update(t, fn) { C.update(t, (i, tt) => { const [x, z, ph] = pts[i]; return fn(i, tt, { x, z, ry: 0 }, ph); }); } }; }
