// Episode 044 (quiz: What Wizard Would You Be?) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS, idle, run, spellhaven44, cupboard44, golem44, SP44 } from '../../engine/kit.js';

// YOU, a first-year on day one (second person; teen): tan skin, feathered brown hair, navy academy jumper, gold scarf, leather satchel, short navy cape. No hat, no wand.
export const YOU = { skin: 'tan', shirt: 0x2f3c66, shirtStyle: 'sweater', pants: 0x2a2a36, pantsStyle: 'plain', hair: 'feathered', hairCol: HAIR_COLORS.brown,
  outfit: [['scarf', { col: 0xd8a82a }], ['satchel', { col: 0x7a4a22 }], ['cape', { col: 0x232c4c }], ['boots', { col: 0x3a2a1c }]] };
// Pip, the smallest first-year: brown skin, black braids, round glasses, freckles, lilac jumper, pink scarf, a teal wizard hat two sizes too big.
export const PIP = { skin: 'brown', shirt: 0x8a5ac8, shirtStyle: 'sweater', pants: 0x3a2a5a, pantsStyle: 'plain', hair: 'braids', hairCol: HAIR_COLORS.black, freckles: true, rosy: true,
  outfit: [['wizardhat', { col: 0x1f9a8a }], 'glasses', ['scarf', { col: 0xe86a9a }]] };
// Professor Quill, 70s (reads the wrong spell, never spills his tea): pale, white beard, wrinkles, tall purple wizard hat, plum blazer, gold bow tie, violet cape.
export const QUILL = { skin: 'pale', shirt: 0x6a2a8a, shirtStyle: 'blazer', pants: 0x3a2a4a, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.white, beard: 'full', wrinkles: true,
  outfit: [['wizardhat', { col: 0x3a2a7a }], ['bowtie', { col: 0xd8b050 }], ['cape', { col: 0x4a1f6a }]] };
// students (background crowd): robes in house colours
const ST = [
  { skin: 'light', shirt: 0x8a2a3a, shirtStyle: 'sweater', pants: 0x2a2a30, hair: 'bob', hairCol: HAIR_COLORS.ginger, outfit: [['wizardhat', { col: 0x8a2a3a }]] },
  { skin: 'brown', shirt: 0x2a6a4a, shirtStyle: 'sweater', pants: 0x2a2a30, hair: 'afro', hairCol: HAIR_COLORS.black, outfit: [['scarf', { col: 0xe8d040 }], ['cape', { col: 0x1f4a34 }]] },
  { skin: 'yellow', shirt: 0x2a4a8a, shirtStyle: 'sweater', pants: 0x30303a, hair: 'ponytail', hairCol: HAIR_COLORS.darkbrown, outfit: [['wizardhat', { col: 0x2a4a8a }], ['scarf', { col: 0xf0f0f0 }]] },
  { skin: 'pale', shirt: 0x7a5a1a, shirtStyle: 'sweater', pants: 0x2a2a30, hair: 'spiky', hairCol: HAIR_COLORS.blonde, outfit: [['cape', { col: 0x5a4212 }], 'backpack'] },
  { skin: 'tan', shirt: 0x5a2a7a, shirtStyle: 'sweater', pants: 0x2a2a30, hair: 'long', hairCol: HAIR_COLORS.auburn, outfit: [['wizardhat', { col: 0x5a2a7a }], ['scarf', { col: 0x40c0c0 }]] },
  { skin: 'light', shirt: 0x1f6a7a, shirtStyle: 'sweater', pants: 0x30303a, hair: 'curly', hairCol: HAIR_COLORS.brown, outfit: [['scarf', { col: 0xe86a2a }], ['satchel', { col: 0x4a3a2a }]] },
];
export const CAST = { 'You': YOU, 'Pip': PIP, 'Professor Quill': QUILL, 'Student 1': ST[0], 'Student 2': ST[1], 'Student 3': ST[3] };

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const you = (S, face, pos, ry = 0, scale = 1) => mk(S, YOU, 'you', face, pos, ry, scale);
export const pip = (S, face, pos, ry = 0) => mk(S, PIP, 'pip', face, pos, ry, 0.74);
export const quill = (S, face, pos, ry = 0) => mk(S, QUILL, 'quill', face, pos, ry, 1.0);
export const student = (S, i, face, pos, ry = 0) => mk(S, ST[i % ST.length], 'stu' + i, face, pos, ry, 0.88 + (i % 3) * 0.05);
// a crowd of n students at seeded spots inside a box [x0, x1, z0, z1] (kept 4.6 apart)
export function crowd(S, n, [x0, x1, z0, z1], { seed = 1, face = 'terror', ry = 0, i0 = 0 } = {}) { let s = seed * 9301 + 49297; const R = () => (s = (s * 9301 + 49297) % 233280) / 233280; const out = []; let guard = 0;
  while (out.length < n && guard++ < 4000) { const x = x0 + R() * (x1 - x0), z = z0 + R() * (z1 - z0); if (out.some(o => Math.hypot(o.x - x, o.z - z) < 4.8)) continue; const A = student(S, i0 + out.length, face, [x, 0, z], ry); out.push({ A, x, z, ph: R() * 6.28, k: 0.85 + R() * 0.3 }); } return out; }

export const ps = (...a) => a.reduce((x, y) => addPose(x, y), {});
export const clamp01 = x => Math.max(0, Math.min(1, x));
export const ramp = (t, a, b) => clamp01((t - a) / (b - a));
export const sm = (t, a, b) => { const x = ramp(t, a, b); return x * x * (3 - 2 * x); };
export const lerp = (a, b, k) => a + (b - a) * k;
export const place = (A, x, y, z, ry) => { A.root.position.set(x, y, z); if (ry !== undefined) A.root.rotation.y = ry * D; };
// close-up from the front / 3-4 of a character facing `ry` whose head is at h
export function faceCam(cam, p, h, ry, { dist = 6.8, lens = 34, side = 0.8, up = 0.2, push = 0.8, look = -0.3 } = {}) {
  dist *= 1.16; const fx = Math.sin(ry * D), fz = Math.cos(ry * D), rx = fz, rz = -fx; const at = d => [h[0] + fx * d + rx * side, h[1] + up, h[2] + fz * d + rz * side];
  camPath(cam, p, at(dist), at(dist - push), [h[0], h[1] + look, h[2]], [h[0], h[1] + look + 0.02, h[2]], lens); }
export const hd = (A, y = 0) => [A.root.position.x, A.root.position.y + 4.64 * (A.s || 1) + y, A.root.position.z];
export const allow = (S, ...pairs) => { S.userData.allowContact = [...(S.userData.allowContact || []), ...pairs]; };
export const hold = (g, A, side = 'R', off = [0, 0, 0]) => { const p = pinky(A, side); g.position.set(p.x + off[0], p.y + off[1], p.z + off[2]); return p; };
const backOut = t => { if (t <= 0) return 0; if (t >= 1) return 1; const c = 1.7, u = t - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
export function hn(keys, t, fn = backOut) { if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) { const [t0, a] = keys[i], [t1, b] = keys[i + 1]; if (t <= t1) return a + (b - a) * fn((t - t0) / (t1 - t0)); } return keys[keys.length - 1][1]; }
export const lin = (keys, t) => hn(keys, t, x => x);
export const sml = (keys, t) => hn(keys, t, x => x * x * (3 - 2 * x));
export const shake = (cam, t, t0, k = 1, len = 0.7) => { const u = t - t0; if (u < 0 || u > len) return; const a = Math.exp(-u * 6 * 0.7 / len) * 0.25 * k; cam.position.x += Math.sin(u * 60) * a; cam.position.y += Math.sin(u * 47 + 1) * a; };
export const rumble = (cam, t, k = 1) => { cam.position.x += Math.sin(t * 53) * 0.05 * k; cam.position.y += Math.sin(t * 41 + 1) * 0.06 * k; };
export const look = (l, k = 0.45) => ({ turn: l.turn * k, nod: l.nod * k });
export const face = (A, t, keys) => { let f = keys[0][1]; for (const [t0, n] of keys) if (t >= t0) f = n; if (A._f !== f) { A.setFace(f); A._f = f; } };
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const C = camPath;

// ---- the world ----
export const FRONT = { sunAt: [-17, 9.5, 15], sunPos: [-9, 14, 12] };          // sun behind the camera: the castle glows
export const BACK = { sunAt: [7, 10, -16], sunPos: [5, 14, -12] };             // sun behind the Guardian: its shadow falls down the yard, toward us
export const yard = (S, cam, o = {}) => { const E = spellhaven44(S, { ...FRONT, ...o }); cam.far = 900; cam.updateProjectionMatrix(); return E; };
export const cup = (S, cam) => { const E = cupboard44(S); cam.far = 300; S.userData.creep = 0.5; return E; };
export const GZ = -8;                                                           // where the woken Guardian stands (x 0)
export const PIPAT = [1.5, 0, 7], YOUAT = [-8, 0, 18];
// ---- the Guardian: pose algebra ([fwd, out, elbow] arrays are mixed element-wise) ----
const mixv = (a, b, k) => Array.isArray(a) || Array.isArray(b) ? (a || [0, 0, 0]).map((v, i) => v + (((b || [])[i] || 0) - v) * k).concat((b || []).slice((a || [0, 0, 0]).length).map(v => v * k)) : (a || 0) + ((b || 0) - (a || 0)) * k;
export const gmix = (a, b, k) => { const o = {}; for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) o[key] = mixv(a[key], b[key], k); return o; };
export const gadd = (...ps_) => { const o = {}; for (const p of ps_) for (const key in p) { const v = p[key]; if (Array.isArray(v)) { const c = o[key] || [0, 0, 0]; o[key] = [0, 1, 2].map(i => (c[i] || 0) + (v[i] || 0)); } else o[key] = (o[key] || 0) + v; } return o; };
export const gtrack = (keys, t, fn = x => x * x * (3 - 2 * x)) => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 0; i < keys.length - 1; i++) { const [t0, a] = keys[i], [t1, b] = keys[i + 1]; if (t <= t1) return gmix(a, b, fn((t - t0) / (t1 - t0))); } return keys[keys.length - 1][1]; };
export const GP = {
  statue: { aR: [0, 4, 0], aL: [0, 4, 0], nod: 12 },
  stand: { aR: [4, 9, 14], aL: [4, 9, 14] },
  roar: { aR: [-20, 58, 70], aL: [-20, 58, 70], lean: -12, nod: -24, jaw: 1 },
  fistUp: { aR: [168, 6, 16], aL: [-12, 16, 30], lean: -9, nod: 22, twist: -8 },
  smash: { aR: [90, -4, 6], aL: [-24, 18, 30], lean: 30, nod: 26, twist: 10 },
  peer: { aR: [10, 10, 20], aL: [10, 10, 20], lean: 26, nod: 34 },
  sit: { lR: [86, 0, 24], lL: [86, 0, 24], aR: [20, 12, 40], aL: [20, 12, 40], lean: 8, nod: 30 },
  gulp: { aR: [30, 20, 100], aL: [30, 20, 100], lean: -14, nod: -34 },
};
export const gidle = (t, k = 1) => ({ aR: [Math.sin(t * 1.1) * 3 * k, Math.sin(t * 0.8) * 1.5 * k, 0], aL: [Math.sin(t * 1.1 + 1) * 3 * k, Math.sin(t * 0.8 + 2) * 1.5 * k, 0], lean: Math.sin(t * 0.9) * 1.2 * k, bob: Math.sin(t * 1.8) * 0.12 * k, turn: Math.sin(t * 0.6) * 3 * k });
export const gol = (S, pos = [0, 0, GZ], ry = 0, s = 1) => { const G = golem44(S, { s }); G.root.position.set(...pos); G.root.rotation.y = ry * D; return G; };
// golem head turned toward a world point (approximate: yaw + pitch from the head's world position)
export const glook = (G, p) => { const h = G.head.getWorldPosition(new THREE.Vector3()); const dx = p[0] - h.x, dy = p[1] - h.y, dz = p[2] - h.z; const yaw = Math.atan2(dx, dz) / D - G.root.rotation.y / D; return { turn: Math.max(-60, Math.min(60, yaw)), nod: Math.max(-40, Math.min(50, Math.atan2(-dy, Math.hypot(dx, dz)) / D)) }; };
// broom riding: sit astride, both hands on the handle
export const RIDE = { rLeg: 38, lLeg: 38, rLegOut: 14, lLegOut: 14, rFwd: 58, lFwd: 58, rUp: -12, lUp: -12, lean: 24, nod: -14 };
export const mount = (B, A, dy = 0) => { const p = A.root.position, s = A.s || 1; B.g.position.set(p.x, p.y + 1.72 * s + dy, p.z); B.g.rotation.set(0, A.root.rotation.y, 0); B.g.scale.setScalar(s); };
// scared sprint with flailing arms
export const flee = (t, sp = 1.7) => { const r = run(t, sp, 46); return { ...r, rUp: 118 + Math.sin(t * 17) * 22, lUp: 118 + Math.cos(t * 15) * 22, rFwd: 0, lFwd: 0 }; };

export const SIDE = { sunAt: [-20, 11, -3], sunPos: [-12, 14, -4] };            // low sun from the west: side light on everyone
// a wand in the hand, pointing along heading `ry` (deg) pitched up `pitch` (deg)
export const wandIn = (Wd, A, ry, pitch = 0, side = 'R') => { const p = pinky(A, side); Wd.g.position.copy(p); Wd.g.rotation.order = 'YXZ'; Wd.g.rotation.set(-pitch * D, ry * D, 0); Wd.g.scale.setScalar(A.s || 1); };
export const YA = [-3, 0, 15];                                                 // where you stand for path A
export const SITY = -6.0;                                                      // root y of the sitting Guardian (s 1)
// put the Guardian where its right fist, in pose `p`, ends up over the world point [x, z]; returns the fist's world position
export const aimFist = (G, p, [x, z]) => { G.pose(p); G.root.updateMatrixWorld(true); const f = G.fistR.getWorldPosition(new THREE.Vector3()); G.root.position.x += x - f.x; G.root.position.z += z - f.z; G.root.updateMatrixWorld(true); return G.fistR.getWorldPosition(new THREE.Vector3()); };
