// Episode 053 (The Troll Caught My Bus) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, idle, HAIR_COLORS, gulp53, G53, trollParts53, holdArm53, bus53, feet26, SIT } from '../../engine/kit.js';

// Trudy (narrator), 34: tan, ginger ponytail, teal driver's uniform + mustard tie, badge, ticket satchel, red sneakers (one of them spends most of the episode on a shelf).
export const TRUDY = { skin: 'tan', shirt: 0x1f8a8a, shirtStyle: 'uniform', pants: 0x26365a, pantsStyle: 'plain', hair: 'ponytail', hairCol: HAIR_COLORS.ginger, freckles: true, outfit: [['tie', { col: 0xf2b21e }], 'badge', 'satchel', ['headband', { col: 0xf2b21e }]] };
// Gary the troll: moss-green, sixty feet tall (scale 5), brown patched tunic + belt, mossy tuft, big ears, two little tusks, a tiny bowler hat. Green is his colour all episode.
export const GARY = { skin: G53.skin, shirt: 0x7a5a36, shirtStyle: 'plain', pants: 0x4a3a2a, pantsStyle: 'plain', hair: 'balding', hairCol: 0x3f7a34, outfit: [['belt', { col: 0x3a2a1a }]] };
// The mayor, 60: pale, silver bob, crimson blazer, gold sash, pearls of office (a bow tie), one shoe.
export const MAYOR = { skin: 'pale', shirt: 0xb0263a, shirtStyle: 'blazer', pants: 0x2a2a34, pantsStyle: 'plain', hair: 'bob', hairCol: HAIR_COLORS.silver, wrinkles: true, outfit: [['sash', { col: 0xf2c420 }], 'glasses'] };
// Her cousin the dentist: brown skin, black buzz cut + goatee, white lab coat, mint shirt, goggles pushed up, gloves.
export const DENTIST = { skin: 'brown', shirt: 0x8ad8c0, shirtStyle: 'shirt', pants: 0x5a6a7a, pantsStyle: 'plain', hair: 'buzz', hairCol: HAIR_COLORS.black, beard: 'goatee', outfit: ['labcoat', ['gloves', { col: 0x7ac8ff }]] };
export const CAST = { Trudy: TRUDY, 'Gary the troll (x5)': GARY, Mayor: MAYOR, 'The dentist': DENTIST };
const CROWD_SH = [0xc0563a, 0x3a7ab0, 0xd8b040, 0x6a9a5a, 0x8a5aa8, 0xd87a9a, 0x4a9a9a, 0xb86a3a], CROWD_HAIR = ['short', 'bob', 'long', 'bun', 'crew', 'afro', 'braids', 'slick', 'receding', 'curly'], CROWD_SKIN = ['light', 'brown', 'tan', 'pale', 'yellow'], CROWD_HC = ['black', 'brown', 'blonde', 'darkbrown', 'gray', 'auburn', 'platinum'], CROWD_ST = ['tee', 'shirt', 'plaid', 'sweater', 'stripes', 'hoodie'];
export const crowdP = (i) => ({ skin: CROWD_SKIN[i % 5], shirt: CROWD_SH[(i * 3) % 8], shirtStyle: CROWD_ST[(i * 5) % 6], pants: [0x2a3a5a, 0x4a3a2a, 0x3a3a40][i % 3], hair: CROWD_HAIR[(i * 7) % 10], hairCol: HAIR_COLORS[CROWD_HC[(i * 4) % 7]], ...(i % 4 === 1 ? { outfit: ['scarf'] } : {}), ...(i % 5 === 2 ? { wrinkles: true } : {}) });

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
// shoes: both = two red sneakers; one = the left one is a striped sock (Wednesday onward)
export const SOCK = { sock: 0xf4f0e6, pattern: 'stripes', pcol: 0xe8742a };
export const shoes = (A, both = false, col = 0xd8342a) => { feet26(A, { R: { shoe: col }, L: both ? { shoe: col } : SOCK }); return A; };
export const trudy = (S, f, pos, ry = 0, both = false) => shoes(mk(S, TRUDY, 'trudy', f, pos, ry), both);
export const mayor = (S, f, pos, ry = 0, both = false) => shoes(mk(S, MAYOR, 'mayor', f, pos, ry), both, 0x1e1e22);
export const towns = (S, i, f, pos, ry = 0, both = false) => shoes(mk(S, crowdP(i), 'town' + i, f, pos, ry, 0.94 + (i % 3) * 0.04), both, [0x2a6ad8, 0x8a5a2a, 0x3a3a42, 0x3a9a5a][i % 4]);

export const ps = (...a) => a.reduce((x, y) => addPose(x, y), {});
export const clamp01 = x => Math.max(0, Math.min(1, x));
export const ramp = (t, a, b) => clamp01((t - a) / (b - a));
export const sm = (t, a, b) => { const x = ramp(t, a, b); return x * x * (3 - 2 * x); };
export const lerp = (a, b, k) => a + (b - a) * k;
export const lerp3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
export const headOf = (A) => { A.root.updateMatrixWorld(true); return A.headMesh.getWorldPosition(new THREE.Vector3()); };
export const place = (A, x, y, z, ry) => { A.root.position.set(x, y, z); if (ry !== undefined) A.root.rotation.y = ry * D; };
export function faceCam(cam, p, h, ry, { dist = 6.8, lens = 34, side = 0.8, up = 0.2, push = 0.8, look = -0.3 } = {}) {
  dist *= 1.16; const fx = Math.sin(ry * D), fz = Math.cos(ry * D), rx = fz, rz = -fx; const at = d => [h[0] + fx * d + rx * side, h[1] + up, h[2] + fz * d + rz * side];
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
export const hold = (obj, A, side = 'R', dy = -0.75, dx = 0, dz = 0) => { const p = pinky(A, side); obj.position.set(p.x + dx, p.y + dy, p.z + dz); };
export const cont = (fn, at, len) => (S, cam) => { const u = fn(S, cam); return (t) => u(at + t, len); };

// ---- the world ----
export const W = (S, cam, time = 'day', o = {}) => { const E = gulp53(S, { time, ...o }); cam.far = 2400; cam.near = 0.3; cam.updateProjectionMatrix(); return E; };
// Gary at his mark: a scale-5 avatar; his left arm is the fixed one under the bridge. G.U(t, pose) poses him (never give lUp / lFwd) and re-aims the holding arm.
export const GS = G53.S, GX = G53.troll[0], GZ = G53.troll[2], GY = G53.troll[1];
export const GHEAD = [GX, GY + 4.64 * GS, GZ + 2.2];           // the front of his face, roughly
export const gary = (S, f = 'stern', o = {}) => { const A = mk(S, GARY, 'gary', f, G53.troll, 0, GS); trollParts53(A); const H = holdArm53(S, A); A.cast = true; const L = new THREE.PointLight(0xfff0d8, o.k ?? 0, 60, 1.4); L.position.set(GX + 2, GY + 26, GZ + 16); S.add(L);
  A.U = (t, pose = {}) => { A.pose(ps({ bob: Math.sin(t * 1.3) * 0.03, nod: Math.sin(t * 0.9) * 1.2 }, pose)); H.update(); }; A.H = H; A.L = L; return A; };
// the eyes of Gary in world space (for eyelines and cameras)
export const geye = (A) => { const v = headOf(A); return [v.x, v.y + 0.5, v.z + 3]; };
// the bus with Trudy at the wheel (+ optional passengers); R.at(x, z, y, ryDeg) moves it; faces -x at ry 0
export const DRIVE = { ...SIT, rFwd: 62, lFwd: 62, rUp: -8, lUp: -8 };
export const busRig = (S, f = 'happy', { pax = 0, both = false, parent } = {}) => { const B = bus53(parent || S); const A = shoes(mk(B.g, TRUDY, 'trudy', f, B.seat, -90), both); if (A.blob) A.blob.visible = false; const P = [];
  for (let i = 0; i < Math.min(pax, 2); i++) { const a = mk(B.g, crowdP(i + 3), 'pax' + i, ['happy', 'classic', 'cheerful', 'flat'][i % 4], B.pax[i], -90, 0.8); if (a.blob) a.blob.visible = false; a.pose(SIT); P.push(a); }
  let x0 = 0; return { B, A, P, at: (x, z = 0.2, y = 0, ry = 0) => { B.g.position.set(x, y, z); B.g.rotation.y = ry * D; B.spin(x); }, head: () => hw(A) }; };
export { G53 };
