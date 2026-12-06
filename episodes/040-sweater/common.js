// Episode 040 (My Whole Town Got a Sweater) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS, crowd33 } from '../../engine/kit.js';

// Greta, 44 (narrator; owns GRETA'S KNITS): light skin, freckles, auburn low bun, mustard headband, her own flawless teal sweater, cream apron, mustard scarf, brown boots; a magnifying glass.
export const GRETA = { skin: 'light', shirt: 0x1f7a7a, shirtStyle: 'sweater', pants: 0x3a3a48, pantsStyle: 'plain', hair: 'lowbun', hairCol: HAIR_COLORS.auburn, freckles: true,
  outfit: [['headband', { col: 0xe0a828 }], ['apron', { col: 0xf2ead8 }], ['scarf', { col: 0xe0a828 }], ['boots', { col: 0x6a4226 }]] };
// the shepherd, 70s: pale, white full beard, balding, red plaid shirt, grey-blue overalls, green flat cap, mud boots.
export const SHEP = { skin: 'pale', shirt: 0xb83a2a, shirtStyle: 'plaid', pants: 0x5a6a7a, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.white, beard: 'full', wrinkles: true,
  outfit: [['cap', { col: 0x4a6a3a }], ['overalls', { col: 0x5a6a7a }], ['boots', { col: 0x3a2a1c }]] };
const TOWN = [
  { skin: 'brown', shirt: 0x2a4a9a, shirtStyle: 'uniform', pants: 0x26365a, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.black, beard: 'mustache', outfit: [['cap', { col: 0x2a4a9a }], ['satchel', { col: 0x8a5a2a }]] },                 // 0 the mail carrier
  { skin: 'tan', shirt: 0x2a2a30, shirtStyle: 'jacket', pants: 0x2a2a30, pantsStyle: 'plain', hair: 'bob', hairCol: HAIR_COLORS.black, outfit: [['helmet', { col: 0xf2c420 }], ['boots', { col: 0x1a1a1e }], ['gloves', { col: 0xd8a838 }]] },         // 1 the fire chief
  { skin: 'yellow', shirt: 0x8a5ad0, shirtStyle: 'hoodie', pants: 0x4a4a52, pantsStyle: 'jeans', hair: 'long', hairCol: HAIR_COLORS.darkbrown, rosy: true, outfit: [['earmuffs', { col: 0xf2f2f6 }], ['scarf', { col: 0xe86a8a }]] },                // 2 earmuffs
  { skin: 0x7a4a2a, shirt: 0xe07a28, shirtStyle: 'jacket', pants: 0x3a3a42, pantsStyle: 'plain', hair: 'afro', hairCol: HAIR_COLORS.black, beard: 'goatee', outfit: [['gloves', { col: 0x2a2a30 }], ['scarf', { col: 0x2a9a8a }]] },                  // 3 the neighbour
  { skin: 'light', shirt: 0x3a8a4a, shirtStyle: 'stripes', pants: 0x5a4a3c, pantsStyle: 'plain', hair: 'perm', hairCol: HAIR_COLORS.silver, wrinkles: true, outfit: ['glasses', ['scarf', { col: 0xd8404a }]] },                                      // 4 the old lady
  { skin: 'pale', shirt: 0x2a7ac8, shirtStyle: 'uniform', pants: 0x26365a, pantsStyle: 'plain', hair: 'receding', hairCol: HAIR_COLORS.saltpepper, beard: 'stubble', outfit: [['cap', { col: 0x26365a }], ['tie', { col: 0xd8404a }]] },              // 5 the bus driver
  { skin: 'tan', shirt: 0xe86a8a, shirtStyle: 'sweater', pants: 0x4a6a8a, pantsStyle: 'jeans', hair: 'pigtails', hairCol: HAIR_COLORS.blonde, freckles: true, rosy: true, outfit: [['beanie', { col: 0xf4f0e6, hair: true }], ['skates', {}]] },      // 6 the skater kid
];
export const CAST = { Greta: GRETA, Shepherd: SHEP, 'Mail carrier': TOWN[0], 'Fire chief': TOWN[1], Earmuffs: TOWN[2], Neighbour: TOWN[3], 'Old lady': TOWN[4], 'Bus driver': TOWN[5], 'Skater kid': TOWN[6] };

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const greta = (S, face, pos, ry = 0) => mk(S, GRETA, 'greta', face, pos, ry, 1.0);
export const shep = (S, face, pos, ry = 0) => mk(S, SHEP, 'shep', face, pos, ry, 1.02);
export const town = (S, i, face, pos, ry = 0, sc) => mk(S, TOWN[i % TOWN.length], 'town' + i, face, pos, ry, sc || (i === 6 ? 0.74 : 0.95 + (i % 4) * 0.025));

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
export const look = (l, k = 0.45) => ({ turn: l.turn * k, nod: l.nod * k });
export const face = (A, t, keys) => { let f = keys[0][1]; for (const [t0, n] of keys) if (t >= t0) f = n; if (A._f !== f) { A.setFace(f); A._f = f; } };
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const v3 = (p) => [p.x, p.y, p.z];
// a block of crowd spots: jittered grid in [x0,x1]×[z0,z1], skipping circles in `avoid` [[x, z, r]]
export function spots(n, seed, { x0, x1, z0, z1, avoid = [] }) { let s = seed * 9301 + 49297; const R = () => (s = (s * 9301 + 49297) % 233280) / 233280; const out = []; const area = (x1 - x0) * (z1 - z0), gap = Math.sqrt(area / (n * 1.2));
  for (let z = z0 + gap / 2; z < z1 && out.length < n; z += gap) for (let x = x0 + gap / 2 + ((Math.round((z - z0) / gap)) % 2) * gap * 0.5; x < x1 && out.length < n; x += gap) { const px = x + (R() - 0.5) * gap * 0.45, pz = z + (R() - 0.5) * gap * 0.45; if (avoid.some(([ax, az, r]) => Math.hypot(px - ax, pz - az) < r)) continue; out.push([px, pz, R() * 6.28]); } return out; }
// an instanced crowd on `pts`; fn(i, t, o, ph) returns the per-person pose { x, z, ry, arms, armL, bob, nod, turn, lean }
export function mob(S, pts, seed = 5) { const C = crowd33(S, pts.length, { seed }); return { C, pts, update(t, fn) { C.update(t, (i, tt) => { const [x, z, ph] = pts[i]; return fn(i, tt, { x, z, ry: 0 }, ph); }); } }; }
// yeti helpers: breathing + blinking base pose, talking mouth
export const yIdle = (t, seed = 0) => ({ breathe: Math.sin(t * 1.5 + seed), blink: (Math.sin(t * 0.9 + seed * 3) > 0.985 || ((t * 0.31 + seed) % 1) < 0.045) ? 1 : 0 });
export const yak = (t, on = 1) => on * (0.28 + 0.5 * Math.abs(Math.sin(t * 8.5)) * (0.6 + 0.4 * Math.sin(t * 3.3)));
export const yp = (...a) => Object.assign({}, ...a);
