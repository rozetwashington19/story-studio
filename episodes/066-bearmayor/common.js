// Episode 066 (Our Mayor Is a Bear) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, idle, HAIR_COLORS, honey66, hall66, cave66, tie66, bearEars66, burst44, dust44, P66, H66, C66, HONEY66, BEAR66, RAC66 } from '../../engine/kit.js';

// Clyde (narrator), 36 — new in town: light skin, ginger feathered hair, round glasses, teal jacket, mustard scarf, satchel, grey trousers. TEAL + MUSTARD.
export const CLYDE = { skin: 'light', shirt: 0x2a8a8a, shirtStyle: 'jacket', pants: 0x5a5a66, pantsStyle: 'plain', hair: 'feathered', hairCol: HAIR_COLORS.ginger, freckles: true, outfit: ['glasses', ['scarf', { col: 0xe8b020 }], ['satchel', { col: 0x7a4a22 }], ['boots', { col: 0x4a2e18 }]] };
// Mayor Barnaby — a bear (scale 1.5): brown all over, round ears, a pale muzzle (bear* faces), a gold MAYOR sash and a red tie (his own, removable). BROWN + RED + GOLD.
export const BARN = { skin: BEAR66, shirt: BEAR66, shirtStyle: 'plain', pants: 0x7a4e26, pantsStyle: 'plain', hair: 'buzz', hairCol: BEAR66, outfit: [['sash', { col: 0xf2c84a }]] };
// Peg the baker, 61: brown skin, white bun, chef hat, pink apron over a cream sweater, rosy. PINK + CREAM.
export const PEG = { skin: 'brown', shirt: 0xfff0dc, shirtStyle: 'sweater', pants: 0x8a5a6a, pantsStyle: 'plain', hair: 'bun', hairCol: HAIR_COLORS.white, wrinkles: true, rosy: true, outfit: ['chefhat', ['apron', { col: 0xf08aa8 }]] };
// The Sheriff, 52: tan, walrus moustache, tan cowboy hat, khaki uniform, badge, belt, boots. KHAKI + STAR GOLD.
export const SHER = { skin: 'tan', shirt: 0xb89a62, shirtStyle: 'uniform', pants: 0x5a4a34, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.saltpepper, beard: 'walrus', beardCol: HAIR_COLORS.saltpepper, wrinkles: true, outfit: [['cowboyhat', { col: 0xc8a468 }], 'badge', ['belt', { col: 0x2a1c0e }], ['boots', { col: 0x2a1c0e }]] };
// Gary, 44 — the other candidate: pale, blond comb-over, powder-blue sweater, bow tie, a tiny GARY rosette. POWDER BLUE.
export const GARY = { skin: 'pale', shirt: 0x9ab8d8, shirtStyle: 'sweater', pants: 0x6a6a5a, pantsStyle: 'plain', hair: 'combover', hairCol: HAIR_COLORS.blonde, outfit: [['bowtie', { col: 0x4a6a9a }], ['badge', { col: 0x4a8ad8 }]] };
// the other bears (the ending): same fur family, each with one human thing on
export const BEAR2 = (i) => ({ skin: [0x7a4e26, 0x9a6a36, 0x6a4020, 0xa87a46][i % 4], shirt: [0x7a4e26, 0x9a6a36, 0x6a4020, 0xa87a46][i % 4], shirtStyle: 'plain', pants: [0x6a4220, 0x8a5a2e, 0x5a3618, 0x98703e][i % 4], pantsStyle: 'plain', hair: 'buzz', hairCol: [0x7a4e26, 0x9a6a36, 0x6a4020, 0xa87a46][i % 4], outfit: [[['scarf', { col: 0x2a8ad8 }]], ['glasses'], [['bow', { col: 0xe8408a }]], [['cowboyhat', { col: 0x3a2a1c }]], [['bowtie', { col: 0xe8342a }]], [['cap', { col: 0x3aa85a }]]][i % 6] });
export const CAST = { Clyde: CLYDE, 'Mayor Barnaby': BARN, Peg: PEG, Sheriff: SHER, Gary: GARY, 'Bear': BEAR2(0) };
const CROWD_SH = [0xc0563a, 0x8a5aa8, 0xd8b040, 0x6a9a5a, 0xd87a9a, 0x4a9a9a, 0xb86a3a, 0xe8e0d0], CROWD_HAIR = ['short', 'long', 'bob', 'receding', 'braids', 'curly', 'ponytail', 'afro', 'crew', 'spiky'], CROWD_SKIN = ['tan', 'brown', 'yellow', 'pale', 'light'], CROWD_HC = ['brown', 'blonde', 'darkbrown', 'gray', 'auburn', 'platinum', 'black'], CROWD_ST = ['tee', 'shirt', 'plaid', 'sweater', 'stripes', 'hoodie'];
export const crowdP = (i) => ({ skin: CROWD_SKIN[i % 5], shirt: CROWD_SH[(i * 3) % 8], shirtStyle: CROWD_ST[(i * 5) % 6], pants: [0x4a3a5a, 0x4a3a2a, 0x3a3a40][i % 3], hair: CROWD_HAIR[(i * 7) % 10], hairCol: HAIR_COLORS[CROWD_HC[(i * 4) % 7]], ...(i % 4 === 1 ? { outfit: ['glasses'] } : {}), ...(i % 5 === 2 ? { wrinkles: true } : {}), ...(i % 6 === 3 ? { beard: 'goatee' } : {}) });

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const towns = (S, i, f, pos, ry = 0) => mk(S, crowdP(i), 'town' + i, f, pos, ry, 0.94 + (i % 3) * 0.04);
export const ps = (...a) => a.reduce((x, y) => addPose(x, y), {});
export const clamp01 = x => Math.max(0, Math.min(1, x));
export const ramp = (t, a, b) => clamp01((t - a) / (b - a));
export const sm = (t, a, b) => { const x = ramp(t, a, b); return x * x * (3 - 2 * x); };
export const lerp = (a, b, k) => a + (b - a) * k;
export const lerp3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
export const headOf = (A) => { A.root.updateMatrixWorld(true); return A.headMesh.getWorldPosition(new THREE.Vector3()); };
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
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const hand = (A, side = 'R') => { const p = pinky(A, side); return [p.x, p.y, p.z]; };
export const hold = (obj, A, side = 'R', dy = 0, dx = 0, dz = 0) => { const p = pinky(A, side); obj.position.set(p.x + dx, p.y + dy, p.z + dz); };

// ---- the worlds ----
export const W = (S, cam, o = {}) => { const E = honey66(S, o); cam.far = 2400; cam.near = 0.3; cam.updateProjectionMatrix(); return E; };
export const HALL = (S, cam) => { const E = hall66(S); cam.near = 0.3; cam.updateProjectionMatrix(); return E; };
export const CAVE = (S, cam) => { const E = cave66(S); cam.far = 1200; cam.near = 0.3; cam.updateProjectionMatrix(); return E; };

// ---- people ----
export const clyde = (S, f, pos, ry = 0) => mk(S, CLYDE, 'clyde', f, pos, ry);
export const peg = (S, f, pos, ry = 0) => mk(S, PEG, 'peg', f, pos, ry, 0.94);
export const sher = (S, f, pos, ry = 0) => mk(S, SHER, 'sheriff', f, pos, ry, 1.04);
export const gary = (S, f, pos, ry = 0) => mk(S, GARY, 'gary', f, pos, ry, 0.97);
// Barnaby: ears, his own tie on the chest (A.tie; A.tie.visible = false when he takes it off). A.four(k): 0 = upright … 1 = down on all fours (pose with FOUR).
export const bear = (S, f, pos, ry = 0, { s = 1.5, tie = true, preset = BARN, name = 'barnaby' } = {}) => { const A = mk(S, preset, name, f, pos, ry, s); bearEars66(A, preset.skin); A.root.rotation.order = 'YXZ';
  A.tie = tie66(); A.tie.scale.setScalar(0.62); A.tie.position.set(0, 1.93, 0.56); A.body.add(A.tie); A.tie.visible = tie; A.y0 = pos[1];
  A.four = (k) => { A.root.rotation.x = k * 80 * D; A.root.position.y = A.y0 + k * 1.62 * s; }; A.lie = (k = 1) => { A.root.rotation.x = -k * 90 * D; }; return A; };
export const FOUR = (t, k = 1) => ({ rFwd: 88 + Math.sin(t * 6) * 22 * k, lFwd: 88 - Math.sin(t * 6) * 22 * k, rLeg: 80 - Math.sin(t * 6) * 20 * k, lLeg: 80 + Math.sin(t * 6) * 20 * k, nod: -62, bob: Math.abs(Math.sin(t * 6)) * 0.05 * k });
export const obear = (S, i, f, pos, ry = 0, s = 1.4) => bear(S, f, pos, ry, { s, tie: false, preset: BEAR2(i), name: 'bear' + i });
// sparks / dust
export const sparks = (S, col = HONEY66, n = 40) => { const b = burst44(S, n, col); return (t, o, t0, speed = 8, life = 0.6) => b(t, o, t0, { speed, size: 0.5, life, up: 2, grav: 9 }); };
export const puff = (S, n = 16, col = 0xd8c8a8) => { const d = dust44(S, n, col); return (t, o, t0, r = 5, life = 1.1) => d(t, o, t0, r, life); };
export { P66, H66, C66, HONEY66, BEAR66, RAC66 };
// build two (or three) sets in one shot and switch on a cut
export const scene = (S, build) => { const n0 = S.children.length; const E = build(); const objs = S.children.slice(n0).map(o => [o, o.visible]); const bg = S.background, fog = S.fog, lk = S.userData.look; return { E, on(v) { objs.forEach(([o, vis]) => { o.visible = v && vis; }); if (v) { S.background = bg; S.fog = fog; S.userData.look = lk; } } }; };
export const two = (fa, fb, cut = 0.5) => (S, cam) => { S.userData.look = undefined; const a = scene(S, () => fa(S, cam)); S.userData.look = undefined; const b = scene(S, () => fb(S, cam)); return (t, d) => { const first = t < d * cut; a.on(first); b.on(!first); if (first) a.E(t, d * cut); else b.E(t - d * cut, d * (1 - cut)); }; };
