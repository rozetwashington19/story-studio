// Episode 074 (quiz: What Desert Hero Would You Be?) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS, idle, run, walk, zahara74, cobra74, Z74 } from '../../engine/kit.js';

// YOU, the slipper seller of Zahara (second person; a teen): tan skin, freckles, a cream turban with a teal jewel, an open teal vest over a cream shirt, plum trousers, a gold sash. No powers. Yet.
export const YOU = { skin: 'tan', freckles: true, shirt: 0xf4e8d0, shirtStyle: 'plain', pants: 0x7a3a8a, pantsStyle: 'plain', hair: 'short', hairCol: HAIR_COLORS.darkbrown,
  outfit: [['turban', { col: 0xf4ead4, gem: 0x2ac8c0 }], ['vest', { col: 0x1e8a8a }], ['belt', { col: 0xf2c030 }], ['wristband', { col: 0xf2c030 }]] };
export const youUnlock = (col) => ({ ...YOU, outfit: [['turban', { col, gem: 0xfff0a0, feather: 0xffffff }], ['vest', { col: 0x1e8a8a }], ['cape', { col }], ['belt', { col: 0xf2c030 }], ['wristband', { col }]] });
// SAMI (scale 0.62): the littlest kid in Zahara — brown skin, rosy, black curls, an orange tunic with a blue sash; sand on everything.
export const SAMI = { skin: 'brown', rosy: true, shirt: 0xf08a2a, shirtStyle: 'plain', pants: 0xf4e8d0, pantsStyle: 'plain', hair: 'curly', hairCol: HAIR_COLORS.black, outfit: [['sash', { col: 0x3a6ae8 }]] };
const TC = [0xe83a4a, 0x2a8a9a, 0xf2c030, 0x8a4ab0, 0x3ac86a, 0xe86a2a, 0xf0e0c0, 0x3a6ae8], SK = ['light', 'tan', 'brown', 'pale', 'tan'], BD = [{}, { beard: 'full' }, { beard: 'mustache' }, {}, { beard: 'goatee' }];
export const TOWN = (i) => ({ skin: SK[i % 5], shirt: TC[(i + 4) % 8], shirtStyle: 'plain', pants: TC[(i + 6) % 8], pantsStyle: 'plain', hair: 'short', hairCol: HAIR_COLORS.black, ...BD[i % 5], ...(i % 7 === 3 ? { wrinkles: true, beardCol: 0xe8e8e8 } : {}),
  outfit: [['turban', { col: TC[i % 8], gem: TC[(i + 2) % 8] }], ...(i % 2 ? [['vest', { col: TC[(i + 1) % 8] }]] : [['sash', { col: TC[(i + 3) % 8] }]])] });
// the gate GUARDS: red turbans with a white feather, steel armour, gold sashes, full beards
export const GUARD = (i) => ({ skin: i ? 'brown' : 'light', shirt: 0x8a2a2a, shirtStyle: 'plain', pants: 0x2a2a4a, pantsStyle: 'plain', hair: 'short', hairCol: HAIR_COLORS.black, beard: i ? 'full' : 'mustache', outfit: [['turban', { col: 0xc8282a, gem: 0xf2c030, feather: 0xffffff }], 'armor', ['sash', { col: 0xf2c030 }], 'boots'] });
// the SNAKE CHARMER: an old man, white walrus moustache, purple turban, gold vest
export const CHARMER = { skin: 'tan', wrinkles: true, shirt: 0xf0e0c0, shirtStyle: 'plain', pants: 0x3a2a5a, pantsStyle: 'plain', hair: 'short', hairCol: HAIR_COLORS.white, beard: 'full', beardCol: 0xf0f0f0, outfit: [['turban', { col: 0x7a3ab0, gem: 0xf2c030, feather: 0xff6a4a }], ['vest', { col: 0xd8a030 }]] };
export const CAST = { 'You': YOU, 'You (unlocked)': youUnlock(0x4a90ff), 'Sami': SAMI, 'Guard': GUARD(1), 'Charmer': CHARMER, 'Townsfolk 1': TOWN(1), 'Townsfolk 4': TOWN(4) };

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const you = (S, face, pos, ry = 0, o = {}) => mk(S, o.unlock ? youUnlock(o.unlock) : YOU, o.name || 'you', face, pos, ry, 1);
export const PS = 0.62;
export const sami = (S, face = 'happy', pos = Z74.sami, ry = Z74.samiRy) => mk(S, SAMI, 'sami', face, pos, ry, PS);
export const folk = (S, i, face, pos, ry = 0, sc = 1) => mk(S, TOWN(i), 'folk' + i, face, pos, ry, sc);
export const guard = (S, i, face, pos, ry = 0) => mk(S, GUARD(i), 'guard' + i, face, pos, ry, 1.08);

export const ps = (...a) => a.reduce((x, y) => addPose(x, y), {});
export const clamp01 = x => Math.max(0, Math.min(1, x));
export const ramp = (t, a, b) => clamp01((t - a) / (b - a));
export const sm = (t, a, b) => { const x = ramp(t, a, b); return x * x * (3 - 2 * x); };
export const lerp = (a, b, k) => a + (b - a) * k;
export const lv = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
export const lp = (a, b, k) => { const o = {}; for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) o[key] = (a[key] || 0) + ((b[key] || 0) - (a[key] || 0)) * k; return o; };
export const place = (A, x, y, z, ry) => { A.root.position.set(x, y, z); if (ry !== undefined) A.root.rotation.y = ry * D; };
export function faceCam(cam, p, h, ry, { dist = 6.8, lens = 34, side = 0.8, up = 0.2, push = 0.8, look = -0.3 } = {}) {
  dist *= 1.16; const fx = Math.sin(ry * D), fz = Math.cos(ry * D), rx = fz, rz = -fx; const at = d => [h[0] + fx * d + rx * side, h[1] + up, h[2] + fz * d + rz * side];
  camPath(cam, p, at(dist), at(dist - push), [h[0], h[1] + look, h[2]], [h[0], h[1] + look + 0.02, h[2]], lens); }
export const hd = (A, y = 0) => { const v = new THREE.Vector3(); A.root.updateMatrixWorld(true); A.headMesh.getWorldPosition(v); return [v.x, v.y + y, v.z]; };
export const allow = (S, ...pairs) => { S.userData.allowContact = [...(S.userData.allowContact || []), ...pairs]; };
const backOut = t => { if (t <= 0) return 0; if (t >= 1) return 1; const c = 1.7, u = t - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
const kf = (fn) => (keys, t) => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 0; i < keys.length - 1; i++) { const [t0, a] = keys[i], [t1, b] = keys[i + 1]; if (t <= t1) return lp(a, b, fn((t - t0) / (t1 - t0))); } return keys[keys.length - 1][1]; };
export const hp = kf(backOut), sp = kf(x => x * x * (3 - 2 * x));
export const shake = (cam, t, t0, k = 1, len = 0.7) => { const u = t - t0; if (u < 0 || u > len) return; const a = Math.exp(-u * 6 * 0.7 / len) * 0.25 * k; cam.position.x += Math.sin(u * 60) * a; cam.position.y += Math.sin(u * 47 + 1) * a; };
export const rumble = (cam, t, k = 1) => { cam.position.x += Math.sin(t * 53) * 0.05 * k; cam.position.y += Math.sin(t * 41 + 1) * 0.06 * k; };
export const face = (A, t, keys) => { let f = keys[0][1]; for (const [t0, n] of keys) if (t >= t0) f = n; if (A._f !== f) { A.setFace(f); A._f = f; } };
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const C = camPath;
export const trem = (t, k = 1) => ({ tilt: Math.sin(t * 31) * 1.6 * k, bob: Math.sin(t * 37) * 0.02 * k, rUp: 6 + Math.sin(t * 29) * 2 * k, lUp: 6 + Math.cos(t * 33) * 2 * k });
export const flee = (t, sp_ = 1.7) => { const r = run(t, sp_, 46); return { ...r, rUp: 118 + Math.sin(t * 17) * 22, lUp: 118 + Math.cos(t * 15) * 22, rFwd: 0, lFwd: 0 }; };
export const inHand = (g, A, dy = 0, side = 'R') => { const p = pinky(A, side); g.position.set(p.x, p.y + dy, p.z); return p; };
export const v3a = (v) => [v.x, v.y, v.z];
// the chicken-on-hot-sand dance: hop foot to foot, elbows flapping, head bobbing (k = energy)
export const chicken = (t, k = 1) => { const s = Math.sin(t * 11), c = Math.cos(t * 11); return { rLeg: Math.max(0, s) * 62 * k, lLeg: Math.max(0, -s) * 62 * k, bob: Math.abs(c) * 0.5 * k, rUp: 58 + c * 34 * k, lUp: 58 - c * 34 * k, rFwd: 16, lFwd: 16, nod: s * 14 * k, turn: c * 12 * k, bodyTilt: s * 9 * k, lean: 6 }; };
// a happy groove for everybody else (ph = per-dancer phase)
export const groove = (t, ph = 0, k = 1) => { const s = Math.sin(t * 5 + ph); return { bodyTilt: s * 12 * k, bob: Math.abs(Math.cos(t * 5 + ph)) * 0.35 * k, rUp: 80 + s * 50 * k, lUp: 80 - s * 50 * k, tilt: -s * 10 * k, rLeg: Math.max(0, s) * 26 * k, lLeg: Math.max(0, -s) * 26 * k }; };
export const YAWN = { nod: -22, rFwd: 118, rUp: -16, lUp: 132, lean: -8, tilt: 6 };

// ---- THE COBRA ----
export const KS = 1.0;
const CDEF = { rise: 1, lean: 0, sway: 0, phase: 0, hood: 1, jaw: 0.1, pitch: 0, yaw: 0, roll: 0, tongue: 0, lid: 0, brow: 0.6, cross: 0, reach: 0 };
export const cl = (a, b, k) => { const o = {}; for (const key in CDEF) { const x = a[key] ?? CDEF[key], y = b[key] ?? CDEF[key]; o[key] = x + (y - x) * k; } return o; };
const ckf = (fn) => (keys, t) => { if (t <= keys[0][0]) return { ...CDEF, ...keys[0][1] }; for (let i = 0; i < keys.length - 1; i++) { const [t0, a] = keys[i], [t1, b] = keys[i + 1]; if (t <= t1) return cl(a, b, fn((t - t0) / (t1 - t0))); } return { ...CDEF, ...keys[keys.length - 1][1] }; };
export const csp = ckf(x => x * x * (3 - 2 * x)), chp = ckf(backOut);
export const CP = { stand: { rise: 1, jaw: 0.12, brow: 0.7 }, loom: { rise: 1, lean: 0.34, pitch: 16, jaw: 0.4, brow: 1 }, hiss: { rise: 1, lean: 0.2, pitch: 6, jaw: 0.95, tongue: 1, brow: 1 }, strike: { rise: 0.92, lean: 1, pitch: 4, jaw: 1, brow: 1 },
  sniff: { rise: 0.8, lean: 0.86, pitch: 16, jaw: 0.04, tongue: 0.7, brow: 0.1, hood: 0.5 }, huh: { rise: 1, roll: 18, pitch: 8, jaw: 0.04, brow: -0.5, hood: 0.6 }, ouch: { rise: 1, lean: -0.1, pitch: -14, jaw: 0.3, brow: -0.6, cross: 1, hood: 0.7 },
  yawn: { rise: 1, pitch: -30, jaw: 1, lid: 0.8, brow: -1, hood: 0.45 }, sleep: { rise: 0.05, hood: 0, lid: 1, jaw: 0.02, brow: -1, pitch: 0 }, groove: { rise: 1, jaw: 0.3, brow: -0.7, hood: 0.8, sway: 1.5 } };
// cobra(S, pos, ry, s) → K with K.U(t, ...poses) (idle sway + tongue flicks on top; later poses override earlier keys) and K.at(x, y, z, ry)
export const cobra = (S, pos = Z74.cobra, ry = 0, s = KS) => { const K = cobra74(S, { s }); K.at = (x, y, z, r) => { K.g.position.set(x, y, z); if (r !== undefined) K.g.rotation.y = r * D; }; K.at(pos[0], pos[1], pos[2], ry);
  K.U = (t, ...poses) => { const p = { ...CDEF, ...CP.stand, ...poses.reduce((a, b) => ({ ...a, ...b }), {}) }; const fl = Math.sin(t * 2.3) > 0.78 ? 1 : 0; K.pose({ ...p, t, sway: p.sway * Math.sin(t * 5) + Math.sin(t * 1.2) * 0.22 * p.rise, phase: p.phase + (p.sway ? 0 : Math.sin(t * 0.7) * 0.4), tongue: Math.max(p.tongue, p.jaw < 0.3 && p.lid < 0.5 ? fl : 0) }); }; return K; };
export const kv = (K, name, ...a) => v3a(K[name](...a));

// ---- the world ----
export const FRONT = { sun: [-120, 74, 200], k: 0.85 };   // low sun behind the camera side: faces + fronts glow
export const BACK = { sun: [90, 46, -220] };              // low sun behind the cobra: backlit, long shadows toward the camera
export const SIDE = { sun: [-220, 66, 70] };              // low west sun: side light (default for action)
export const LOW = { sun: [30, 26, 200], k: 0.95 };       // very low sun behind YOU: your shadow runs all the way to the cobra (path B)
export const SRY = Z74.samiRy;
export const HERO = Z74.hero, COB = Z74.cobra, CAS = Z74.castle, SAM = Z74.sami, STALL = Z74.stall, JAR = Z74.jar, GATE = Z74.gate;
export const world = (S, cam, o = {}) => { const E = zahara74(S, { ...SIDE, ...o }); cam.far = 2600; cam.updateProjectionMatrix(); E.U = (t) => E.update(t); return E; };
export const OC = [0xff4a4a, 0x4a90ff, 0xffd23a, 0x3ad26a];   // A red, B blue, C yellow, D green
export const RED = 0xff5a3a, BLUE = 0x4a9aff, GOLD = 0xffd23a, GREEN = 0x5aff8a;
