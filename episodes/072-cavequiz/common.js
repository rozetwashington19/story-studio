// Episode 072 (quiz: What Cave Hero Would You Be?) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS, idle, run, walk, SIT, boulder72, rex72, basket72, BH72, hillY72 } from '../../engine/kit.js';

const TAN = 0xd9a066, BRN = 0x8a5a3a, LGT = 0xf2c9a0;
// YOU, the berry picker of Boulder Hollow (second person; a teen): tan skin, freckles, tousled auburn hair under a leather headband, a spotted tawny fur wrap over one shoulder, bare arms and legs, a tooth necklace. No powers. Yet.
export const YOU = { skin: 'tan', freckles: true, shirt: TAN, shirtStyle: 'plain', pants: TAN, pantsStyle: 'plain', hair: 'tousled', hairCol: HAIR_COLORS.auburn,
  outfit: [['fur', { col: 0xc98a3c, spot: 0x5a3414 }], ['headband', { col: 0x6a4424 }], 'toothnecklace', ['wristband', { col: 0x6a4424 }]] };
export const youUnlock = (col) => ({ ...YOU, outfit: [['fur', { col: 0xc98a3c, spot: 0x5a3414 }], ['headband', { col }], ['cape', { col }], ['belt', { col: 0xf2c030 }], 'toothnecklace', ['wristband', { col }]] });
// PEBBLE (scale 0.62): the littlest kid in the village — brown skin, rosy, black pigtails with a bone tied on top, a cream fur wrap with rust spots, red paint on her brush (and everywhere else).
export const PEBBLE = { skin: 'brown', rosy: true, shirt: BRN, shirtStyle: 'plain', pants: BRN, pantsStyle: 'plain', hair: 'pigtails', hairCol: HAIR_COLORS.black, outfit: [['fur', { col: 0xead8b0, spot: 0xb8562a, strap: false }], 'bonehair'] };
const FUR = [[0x8a5a34, 0x3a2412], [0xb0a08a, 0x5a5040], [0x6a4a3a, 0xd8b890], [0xd0b070, 0x7a4a1c], [0x7a7a70, 0x2a2a2a], [0xa86a3a, 0xf0d8a8], [0x5a4030, 0x1e140c], [0xc8b8a0, 0x8a5a34]], SKC = [LGT, TAN, BRN, 0xf0d5c0, TAN], SK = ['light', 'tan', 'brown', 'pale', 'tan'], HR = ['long', 'crew', 'bun', 'afro', 'braids', 'buzz', 'ponytail', 'slick'], HC = ['darkbrown', 'black', 'brown', 'black', 'auburn', 'saltpepper', 'blonde', 'gray'];
export const TRIBE = (i) => ({ skin: SK[i % 5], shirt: SKC[i % 5], shirtStyle: 'plain', pants: SKC[i % 5], pantsStyle: 'plain', hair: HR[i % 8], hairCol: HAIR_COLORS[HC[i % 8]], ...(i % 3 === 1 ? { beard: 'full' } : i % 3 === 2 ? { beard: 'stubble' } : {}), ...(i % 8 === 5 ? { wrinkles: true } : {}),
  outfit: [['fur', { col: FUR[i % 8][0], spot: FUR[i % 8][1], strap: i % 2 === 0 }], ...(i % 3 === 0 ? ['toothnecklace'] : i % 3 === 1 ? [['belt', { col: 0x3a2412 }]] : [['headband', { col: 0x8a5a34 }]])] });
export const CAST = { 'You': YOU, 'You (unlocked)': youUnlock(0x4a90ff), 'Pebble': PEBBLE, 'Villager 0': TRIBE(0), 'Villager 1': TRIBE(1), 'Villager 5': TRIBE(5) };

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const you = (S, face, pos, ry = 0, o = {}) => mk(S, o.unlock ? youUnlock(o.unlock) : YOU, o.name || 'you', face, pos, ry, 1);
export const PS = 0.62;
export const pebble = (S, face = 'happy', pos = BH72.peb, ry = -100) => mk(S, PEBBLE, 'pebble', face, pos, ry, PS);
export const folk = (S, i, face, pos, ry = 0, sc = 1) => mk(S, TRIBE(i), 'folk' + i, face, pos, ry, sc);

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

// ---- THE T-REX ----
export const RS = 1.25;
// rex pose algebra: numbers add, arrays add element-wise
export const rp = (...a) => { const o = {}; for (const p of a) for (const k in p) { const v = p[k]; if (Array.isArray(v)) { const b = o[k] || []; o[k] = v.map((x, i) => x + (b[i] || 0)); if (b.length > v.length) for (let i = v.length; i < b.length; i++) o[k][i] = b[i]; } else o[k] = (o[k] || 0) + v; } return o; };
const RKEYS = { pitch: 0, bob: 0, roll: 0, jaw: 0, arms: 0, brow: 0, eye: 0, puff: 0, breath: 0 };
export const rl = (a, b, k) => { const o = {}; for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[key], y = b[key]; if (Array.isArray(x) || Array.isArray(y)) { const xa = x || [], ya = y || []; o[key] = [...Array(Math.max(xa.length, ya.length))].map((_, i) => (xa[i] || 0) + ((ya[i] || 0) - (xa[i] || 0)) * k); } else o[key] = (x ?? RDEF[key] ?? 0) + ((y ?? RDEF[key] ?? 0) - (x ?? RDEF[key] ?? 0)) * k; } return o; };
const RDEF = { pitch: 10, arms: 30, brow: 0.7, eye: 1 };
const rkf = (fn) => (keys, t) => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 0; i < keys.length - 1; i++) { const [t0, a] = keys[i], [t1, b] = keys[i + 1]; if (t <= t1) return rl(a, b, fn((t - t0) / (t1 - t0))); } return keys[keys.length - 1][1]; };
export const rsp = rkf(x => x * x * (3 - 2 * x)), rhp = rkf(backOut);
export const XP = { stand: { pitch: 10, jaw: 0.12, arms: 30, brow: 0.7, eye: 1 }, loom: { pitch: 2, neck: [-20, 0], head: [24, 0, 0], jaw: 0.3, arms: 40, brow: 1, eye: 1 }, roar: { pitch: 24, neck: [14, 0], head: [-30, 0, 0], jaw: 1, arms: 80, brow: 1, eye: 1.1 },
  low: { pitch: -8, neck: [-8, 0], head: [8, 0, 0], jaw: 0.85, arms: 50, brow: 1, eye: 1 }, sniff: { pitch: -14, neck: [-24, 0], head: [16, 0, 0], jaw: 0.04, arms: 20, brow: 0.2, eye: 1 }, sad: { pitch: -6, neck: [-26, 0], head: [22, 0, 0], jaw: 0, arms: 8, brow: -1, eye: 0.9, tail: [0, -12, 0] },
  up: { pitch: 26, neck: [26, 0], head: [-44, 0, 0], jaw: 0.2, arms: 30, brow: -0.4, eye: 1.25 }, shut: { pitch: 8, jaw: 0, arms: 30, brow: 0.2, eye: 1.2 } };
// rex(S, pos, ry, s) → R with R.U(t, pose) (breathing + tail idle on top) and R.at(x, y, z, ry)
export const rex = (S, pos = BH72.rex, ry = 0, s = RS) => { const R = rex72(S, { s }); R.at = (x, y, z, r) => { R.g.position.set(x, y, z); if (r !== undefined) R.g.rotation.y = r * D; }; R.at(pos[0], pos[1], pos[2], ry);
  R.U = (t, ...poses) => { const p = poses.length ? poses.reduce((a, b) => ({ ...a, ...b }), {}) : XP.stand; const tl = p.tail || [0, 0, 0]; R.pose({ ...p, breath: Math.sin(t * 2.2), tail: [(tl[0] || 0) + Math.sin(t * 1.3) * 7, (tl[1] || 0) + 3, (tl[2] || 0) + t * 1.6], bob: (p.bob || 0) + Math.sin(t * 2.2) * 0.12 }); }; return R; };
// R.U merges poses left to right: later poses override earlier keys (rl with k = 1)
export const rv = (R, name, ...a) => v3a(R[name](...a));

// ---- the world ----
export const FRONT = { sun: [-120, 74, 200], k: 0.85 };   // low sun behind the camera side: faces + fronts glow
export const BACK = { sun: [90, 46, -220] };              // low sun behind the T-rex: backlit, long shadows toward the camera
export const SIDE = { sun: [-220, 66, 70] };              // low west sun: side light (default for action)
export const HERO = BH72.hero, R0 = [0, 0, -36], PEB = BH72.peb, SLAB = BH72.slab, HILL = BH72.hill, LOG = BH72.log, FIRE = BH72.fire, CART = BH72.cart, BUSH = BH72.bush;
export const world = (S, cam, o = {}) => { const E = boulder72(S, { ...SIDE, ...o }); cam.far = 2600; cam.updateProjectionMatrix(); E.U = (t) => E.update(t); return E; };
export const OC = [0xff4a4a, 0x4a90ff, 0xffd23a, 0x3ad26a];   // A red, B blue, C yellow, D green
export const RED = 0xff4a5a, BLUE = 0x6ac8ff, GOLD = 0xffd23a, GREEN = 0x4aff7a;
// the berry basket on YOUR left forearm
export const bask = (S) => basket72(S, 1.0);
export const BASK = { lFwd: 58, lUp: 10 };
export const carryB = (B, Y, dy = -0.95) => { const p = pinky(Y, 'L'); B.position.set(p.x, p.y + dy, p.z); B.rotation.set(0, Y.root.rotation.y, 0); };
export { hillY72 };
