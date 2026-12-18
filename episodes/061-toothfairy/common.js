// Episode 061 (I'm the Tooth Fairy for Giants) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS, room61, valley61, wings61, R61, V61, slopeY61, burst44, dust44, aura44 } from '../../engine/kit.js';

// Midge (narrator), 28: brown skin, lavender curly buns, teal work uniform, yellow tool belt, orange gloves, white boots, headlamp, MINT wings. Teal + lavender + yellow.
export const MIDGE = { skin: 'brown', shirt: 0x1f9a94, shirtStyle: 'uniform', pants: 0x1a6a70, pantsStyle: 'plain', hair: 'curlybuns', hairCol: 0xb48ae8, blob: false, outfit: [['belt', { col: 0xf2c84a }], ['gloves', { col: 0xf08a3a }], ['boots', { col: 0xf6f4ee }], ['wristband', { col: 0xf2c84a }]] };
// Ms. Floss (the boss), 61: light skin, white bun, glasses, hot-pink blazer, plum trousers, gold tie, clipboard, PINK wings. Pink + plum.
export const FLOSS = { skin: 'light', shirt: 0xe8508a, shirtStyle: 'blazer', pants: 0x5a2a5a, pantsStyle: 'plain', hair: 'bun', hairCol: HAIR_COLORS.white, wrinkles: true, blob: false, outfit: ['glasses', ['tie', { col: 0xf2c84a }]] };
// Humphrey (the giant, scale 14): tan, ginger full beard, purple striped pyjamas, plum nightcap. PURPLE + ginger; his teeth (and his greed) are GOLD.
export const HUMPH = { skin: 'tan', shirt: 0x6a4aa8, shirtStyle: 'stripes', pants: 0x4a3480, pantsStyle: 'plain', hair: 'buzz', hairCol: HAIR_COLORS.ginger, beard: 'full', beardCol: HAIR_COLORS.ginger, wrinkles: true, rosy: true, blob: false, outfit: [['beanie', { col: 0x7a3a8a }]] };
// Pip (kids' district fairy): yellow skin, blonde ponytail, sky-blue sweater, BLUE wings.  Coral (sharks' district): pale, navy bob, goggles, wetsuit-navy tee, AQUA wings.
export const PIP = { skin: 'yellow', shirt: 0x5aa8e8, shirtStyle: 'sweater', pants: 0x3a5a9a, pantsStyle: 'plain', hair: 'ponytail', hairCol: HAIR_COLORS.blonde, rosy: true, blob: false, outfit: [['scarf', { col: 0xfaf6ff }]] };
export const CORAL = { skin: 'pale', shirt: 0x24345e, shirtStyle: 'tee', pants: 0x1c2233, pantsStyle: 'plain', hair: 'bob', hairCol: 0x2a4a9a, blob: false, outfit: [['goggles', { col: 0xf08a3a }], ['belt', { col: 0xf08a3a }]] };
export const KID = { skin: 'light', shirt: 0x6ab0e8, shirtStyle: 'stripes', pants: 0x4a6ab0, pantsStyle: 'plain', hair: 'short', hairCol: HAIR_COLORS.brown, freckles: true, rosy: true, blob: false };
export const CAST = { Midge: MIDGE, 'Ms. Floss': FLOSS, Humphrey: HUMPH, Pip: PIP, Coral: CORAL, Kid: KID }; export const CAST_SET = 'night';
const CROWD_SH = [0xc0563a, 0x8a5aa8, 0xd8b040, 0x6a9a5a, 0xd87a9a, 0x4a9a9a], CROWD_HAIR = ['short', 'long', 'receding', 'braids', 'curly', 'afro'], CROWD_SKIN = ['tan', 'light', 'yellow', 'pale', 'brown'], CROWD_HC = ['brown', 'blonde', 'darkbrown', 'gray', 'ginger', 'black'], CROWD_ST = ['tee', 'shirt', 'plaid', 'sweater', 'hoodie'];
export const crowdP = (i) => ({ skin: CROWD_SKIN[i % 5], shirt: CROWD_SH[(i * 3) % 6], shirtStyle: CROWD_ST[(i * 2) % 5], pants: [0x4a3a5a, 0x4a3a2a, 0x3a3a40][i % 3], hair: CROWD_HAIR[(i * 5) % 6], hairCol: HAIR_COLORS[CROWD_HC[(i * 4) % 6]], ...(i % 3 === 1 ? { outfit: ['glasses'] } : {}), ...(i % 4 === 2 ? { wrinkles: true } : {}) });

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const towns = (S, i, f, pos, ry = 0) => mk(S, crowdP(i), 'town' + i, f, pos, ry, 0.94 + (i % 3) * 0.04);
export const ps = (...a) => a.reduce((x, y) => addPose(x, y), {});
export const clamp01 = x => Math.max(0, Math.min(1, x));
export const ramp = (t, a, b) => clamp01((t - a) / (b - a));
export const sm = (t, a, b) => { const x = ramp(t, a, b); return x * x * (3 - 2 * x); };
export const lerp = (a, b, k) => a + (b - a) * k;
export const lerp3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
export const headOf = (A) => { A.root.updateWorldMatrix(true, true); return A.headMesh.getWorldPosition(new THREE.Vector3()); };
export const place = (A, x, y, z, ry) => { A.root.position.set(x, y, z); if (ry !== undefined) A.root.rotation.y = ry * D; };
export function faceCam(cam, p, h, ry, { dist = 6.8, lens = 34, side = 0.8, up = 0.2, push = 0.8, look = -0.3 } = {}) {
  p = clamp01(p); dist *= 1.16; const fx = Math.sin(ry * D), fz = Math.cos(ry * D), rx = fz, rz = -fx; const at = d => [h[0] + fx * d + rx * side, h[1] + up, h[2] + fz * d + rz * side];
  camPath(cam, p, at(dist), at(dist - push), [h[0], h[1] + look, h[2]], [h[0], h[1] + look + 0.02, h[2]], lens); }
export const hd = (A, y = 0) => [A.root.position.x, A.root.position.y + 4.64 * (A.s || 1) + y, A.root.position.z];
export const hw = (A, y = 0) => { const v = headOf(A); return [v.x, v.y + y, v.z]; };
export const allow = (S, ...pairs) => { S.userData.allowContact = [...(S.userData.allowContact || []), ...pairs]; };
const backOut = t => { if (t <= 0) return 0; if (t >= 1) return 1; const c = 1.7, u = t - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
export function hn(keys, t, fn = backOut) { if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) { const [t0, a] = keys[i], [t1, b] = keys[i + 1]; if (t <= t1) return a + (b - a) * fn((t - t0) / (t1 - t0)); } return keys[keys.length - 1][1]; }
export const sml = (keys, t) => hn(keys, t, x => x * x * (3 - 2 * x));
export const shake = (cam, t, t0, k = 1, len = 0.7) => { const u = t - t0; if (u < 0 || u > len) return; const a = Math.exp(-u * 6 * 0.7 / len) * 0.25 * k; cam.position.x += Math.sin(u * 60) * a; cam.position.y += Math.sin(u * 47 + 1) * a; };
export const look = (l, k = 0.45) => ({ turn: l.turn * k, nod: l.nod * k });
export const face = (A, t, keys) => { let f = keys[0][1]; for (const [t0, n] of keys) if (t >= t0) f = n; if (A._f !== f) { A.setFace(f); A._f = f; } };
export const hand = (A, side = 'R') => { const p = pinky(A, side); return [p.x, p.y, p.z]; };
export const hold = (obj, A, side = 'R', dy = 0, dx = 0, dz = 0) => { const p = pinky(A, side); obj.position.set(p.x + dx, p.y + dy, p.z + dz); };
export const far = (cam) => { cam.far = 2400; cam.near = 0.3; cam.updateProjectionMatrix(); };

// ---- the worlds ----
export const RM = (S, cam, o = {}) => { const E = room61(S, o); far(cam); allow(S, ['midge', 'humphrey']); return E; };
export const VL = (S, cam, o = {}) => { const E = valley61(S, o); far(cam); return E; };

// ---- people ----
// a fairy: wings (A.flap), flying pose FLY, fly(A, t, [x, y, z], ry) = place + hover bob + flap
export const FLY = { lean: 14, rLeg: -14, lLeg: 10, rUp: 14, lUp: 14 };
export const fairy = (S, o, name, f, pos, ry = 0, col = 0x9af0e0) => { const A = mk(S, o, name, f, pos, ry); wings61(A, col); return A; };
export const midge = (S, f, pos, ry = 0) => fairy(S, MIDGE, 'midge', f, pos, ry, 0x9af0e0);
export const floss = (S, f, pos, ry = 0) => fairy(S, FLOSS, 'floss', f, pos, ry, 0xffa8d8);
export const fly = (A, t, p, ry, k = 1) => { place(A, p[0], p[1] + Math.sin(t * 3.1 + 1) * 0.22 * k, p[2], ry); A.flap(t, 1); };
// Humphrey: a scale-14 avatar on his back in the bed (head toward −z). H.P = the pivot group. HP(t, extra) = asleep / breathing pose.
export const humph = (S, f = 'sleeping') => { const P = new THREE.Group(); P.position.set(8, 7.2, 62); P.rotation.x = -Math.PI / 2; S.add(P); const A = makeAvatar({ ...HUMPH, name: 'humphrey', face: f }); A.root.scale.setScalar(14); P.add(A.root); A.P = P; A._f = f; A.s = 14; return A; };
export const HP = (t, o = {}) => ps({ nod: 30 + Math.sin(t * 1.5) * 1.6, rUp: 4, lUp: 4 }, o);
// where his mouth is in the world (in front of the face, a little below the head centre)
export const mouthOf = (H, out = 9.4, down = 3.4) => { H.root.updateWorldMatrix(true, true); const v = new THREE.Vector3(0, 0.64 - down / 14, out / 14); return H.neck.localToWorld(v); };
export const sparks = (S, col = 0xffd060, n = 40) => { const b = burst44(S, n, col); return (t, o, t0, speed = 8, life = 0.6, size = 0.5) => b(t, o, t0, { speed, size, life, up: 2, grav: 9 }); };
export const puff = (S, n = 16, col = 0xd8c8a8) => { const d = dust44(S, n, col); return (t, o, t0, r = 5, life = 1.1) => d(t, o, t0, r, life); };
export const trail = (S, col = 0x9af0e0, n = 30) => { const a = aura44(S, n, col); return (t, A, k = 1) => a(t, [A.root.position.x, A.root.position.y + 0.5, A.root.position.z], k, 1.3, 3.2, 0.32); };
// build two sets in one shot and cut between them (each part gets its own local t, d)
export const scene = (S, build) => { const n0 = S.children.length; const E = build(); const objs = S.children.slice(n0).map(o => [o, o.visible]); const bg = S.background, fog = S.fog; return { E, on(v) { objs.forEach(([o, vis]) => { o.visible = v && vis; }); if (v) { S.background = bg; S.fog = fog; } } }; };
export const two = (fa, fb, cut = 0.5) => (S, cam) => { const a = scene(S, () => fa(S, cam)), b = scene(S, () => fb(S, cam)); return (t, d) => { const first = t < d * cut; a.on(first); b.on(!first); if (first) a.E(t, d * cut); else b.E(t - d * cut, d * (1 - cut)); }; };
export { R61, V61, slopeY61 };
