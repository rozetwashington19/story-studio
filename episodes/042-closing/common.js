// Episode 042 (The Desert Closes at Six) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS, desert42, deep42, cactus42, DES42 } from '../../engine/kit.js';

// Lloyd, 52 (narrator; door-to-door vacuum salesman): light skin, receding dark hair going grey, big moustache, glasses, brown plaid sales jacket, teal tie, sample satchel, tan slacks.
export const LLOYD = { skin: 'light', shirt: 0xa8642a, shirtStyle: 'plaid', pants: 0x6a5a48, pantsStyle: 'plain', hair: 'receding', hairCol: HAIR_COLORS.saltpepper, beard: 'mustache', beardCol: HAIR_COLORS.darkbrown,
  outfit: ['glasses', ['tie', { col: 0x1f8a8a }], ['satchel', { col: 0x5a3a22 }]] };
// the ranger (Dolores), 60s: brown skin, silver bun, wrinkles, olive ranger uniform, tan flat-brim hat, gold badge, dark boots. At six-oh-one: the same uniform under a red lifeguard cap.
const RBASE = { skin: 'brown', shirt: 0x6a7a3a, shirtStyle: 'uniform', pants: 0x8a7a52, pantsStyle: 'plain', hair: 'bun', hairCol: HAIR_COLORS.silver, wrinkles: true };
export const RANGER = { ...RBASE, outfit: [['cowboyhat', { col: 0xb89a62 }], 'badge', ['boots', { col: 0x2a2018 }]] };
export const GUARD = { ...RBASE, outfit: [['cap', { col: 0xe8402a }], 'badge', ['boots', { col: 0x2a2018 }]] };
// Earl, 70s: pale, bald on top, huge white beard, wrinkles, faded red undershirt, blue dungarees, miner's goggles pushed up, work gloves, boots.
export const EARL = { skin: 'pale', shirt: 0xa84a3a, shirtStyle: 'plain', pants: 0x3a5a8a, pantsStyle: 'jeans', hair: 'balding', hairCol: HAIR_COLORS.white, beard: 'full', wrinkles: true,
  outfit: [['overalls', { col: 0x3a5a8a }], 'goggles', ['gloves', { col: 0xb8863a }], ['boots', { col: 0x4a3222 }]] };
export const CAST = { Lloyd: LLOYD, 'The ranger': RANGER, 'The ranger (6:01)': GUARD, Earl: EARL };

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const lloyd = (S, face, pos, ry = 0) => mk(S, LLOYD, 'lloyd', face, pos, ry, 1.0);
export const ranger = (S, face, pos, ry = 0, guard = false) => mk(S, guard ? GUARD : RANGER, guard ? 'guard' : 'ranger', face, pos, ry, 0.95);
export const earl = (S, face, pos, ry = 0) => mk(S, EARL, 'earl', face, pos, ry, 0.98);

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
export const hold = (g, A, side = 'R', off = [0, -0.3, 0.2]) => { const p = pinky(A, side); g.position.set(p.x + off[0], p.y + off[1], p.z + off[2]); return p; };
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

// the world
export const W = (S, cam, o = {}) => { const E = desert42(S, o); cam.far = 2400; return E; };
export const DP = (S, cam) => { const E = deep42(S); cam.far = 600; return E; };
// Lloyd carries the canister by its handle in his right hand (the canister hangs beside his leg)
export const carry = (vac, A, { dy = 0 } = {}) => { const p = pinky(A, 'R'); vac.g.position.set(p.x, p.y - 2.3 + dy, p.z); vac.g.rotation.y = A.root.rotation.y; vac.wand.visible = false; };
// wand in the right hand, pointing along the forearm direction `ry` (deg) and pitched `pitch` (deg, + = up)
export const aim = (vac, A, ry, pitch = 0) => { const p = pinky(A, 'R'); vac.wand.visible = true; vac.wand.position.set(p.x, p.y, p.z); vac.wand.rotation.set(0, 0, 0); vac.wand.rotation.order = 'YXZ'; vac.wand.rotation.y = ry * D; vac.wand.rotation.x = -pitch * D; };
// cactus waddle
export const cw = (t, speed = 1, ph = 0) => ({ stride: Math.sin(t * 11 * speed + ph) * 28, bob: Math.abs(Math.sin(t * 11 * speed + ph)) * 0.14, sway: Math.sin(t * 5.5 * speed + ph) * 5 });
export const cidle = (t, ph = 0) => ({ sway: Math.sin(t * 1.4 + ph) * 2, bob: Math.sin(t * 2 + ph) * 0.03, blink: ((t * 0.37 + ph * 0.13) % 1) < 0.05 ? 1 : 0 });
export const cp = (...a) => { const o = {}; for (const p of a) for (const k in p) { if (k === 'look') o.look = p.look; else if (k === 'blink') o.blink = Math.max(o.blink || 0, p.blink); else o[k] = (o[k] || 0) + p[k]; } return o; };
export const cset = (P, x, z, ry = 0, y = 0) => { P.root.position.set(x, y, z); P.root.rotation.y = ry * D; };
// a herd of cactuses: n of them with varied heights + lunchboxes
export function herd(S, n, { seed = 1, weed = false, snorkel = false, items = true, hmin = 4.6, hmax = 7.6 } = {}) { let s = seed * 9301 + 49297; const R = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  return [...Array(n)].map((_, i) => { const P = cactus42(S, { h: hmin + R() * (hmax - hmin), seed: seed * 31 + i, item: items ? (R() < 0.22 ? 'briefcase' : R() < 0.85 ? 'lunchbox' : null) : null, weed, snorkel, flower: R() < 0.3 }); P.ph = R() * 6.28; P.k = 0.85 + R() * 0.3; return P; }); }
// a black veil in front of the lens (fade to / from black)
export function veil(S) { const m = new THREE.Mesh(new THREE.PlaneGeometry(40, 60), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false, toneMapped: false })); m.renderOrder = 999; m.frustumCulled = false; S.add(m);
  return (cam, k) => { m.visible = k > 0.003; m.material.opacity = k; cam.updateMatrixWorld(true); const d = cam.getWorldDirection(new THREE.Vector3()); m.position.copy(cam.position).addScaledVector(d, 1.2); m.quaternion.copy(cam.quaternion); }; }
// soft dust / splash puffs: n spheres thrown from a point
export function burst(S, n = 14, col = 0xe8c898, op = 0.6) { const mat = new THREE.MeshStandardMaterial({ color: col, transparent: true, opacity: op, roughness: 1, depthWrite: false }); const P = [...Array(n)].map((_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), mat); m.visible = false; S.add(m); return { m, a: i * 2.4, v: 0.6 + ((i * 7) % 5) * 0.2 }; });
  return (o, u, { s = 1, up = 2.4, spread = 2.6 } = {}) => P.forEach((p) => { p.m.visible = u > 0 && u < 1; if (!p.m.visible) return; const e = 1 - (1 - u) * (1 - u); p.m.position.set(o[0] + Math.cos(p.a) * spread * e * p.v, o[1] + up * e * p.v - 1.6 * u * u, o[2] + Math.sin(p.a) * spread * e * p.v); p.m.scale.setScalar(s * (0.3 + e * 0.7) * p.v); mat.opacity = op * (1 - u * u); }); }
export { DES42 };
