// Episode 032 (The Storm With No Name) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS, walk, idle, storm32, letter32 } from '../../engine/kit.js';

// Lottie, 24 (narrator; the new weather clerk who names the storms): brown skin, dark curly buns, yellow rain jacket, teal scarf, red boots, brass badge.
export const LOTTIE = { skin: 'brown', shirt: 0xf2c21e, shirtStyle: 'jacket', pants: 0x26365a, pantsStyle: 'jeans', hair: 'curlybuns', hairCol: HAIR_COLORS.darkbrown, freckles: true,
  outfit: [['scarf', { col: 0x1f9a94 }], ['boots', { col: 0xc8281e }], 'badge'] };
// Mayor Pike, 58: tall, pale, slicked salt-and-pepper hair, goatee, glasses, dark-green blazer, crimson sash, orange tie.
export const PIKE = { skin: 'pale', shirt: 0x1f4a3a, shirtStyle: 'blazer', pants: 0x2a2a32, pantsStyle: 'plain', hair: 'slick', hairCol: HAIR_COLORS.saltpepper, beard: 'goatee', wrinkles: true,
  outfit: ['glasses', ['sash', { col: 0xb8202a }], ['tie', { col: 0xe8802a }]] };
// the old weatherman (flashback): balding white hair, white walrus moustache, mustard sweater, brown vest, plaid scarf.
export const OLDMAN = { skin: 'light', shirt: 0xc89a2a, shirtStyle: 'sweater', pants: 0x5a4a3c, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.white, beard: 'walrus', beardCol: HAIR_COLORS.white, wrinkles: true,
  outfit: [['vest', { col: 0x5a3a22 }], ['bowtie', { col: 0x2f6a66 }]] };
// the donut baker: pink apron, chef hat, black moustache
export const BAKER = { skin: 'tan', shirt: 0xf4f0e6, shirtStyle: 'shirt', pants: 0x4a4a52, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.black, beard: 'mustache', outfit: ['chefhat', ['apron', { col: 0xe89ab0 }]] };
// the candy-shop owner: mint stripes, auburn bob, bow
export const CANDY = { skin: 'light', shirt: 0x2a8a72, shirtStyle: 'stripes', pants: 0xf4f0e6, pantsStyle: 'plain', hair: 'bob', hairCol: HAIR_COLORS.auburn, rosy: true, outfit: [['bow', { col: 0xe85a8a }], ['apron', { col: 0xf4ecd8 }]] };
// the gardener with the teacup: silver perm, lilac cardigan, glasses
export const GRAN = { skin: 'yellow', shirt: 0x9a7ad0, shirtStyle: 'sweater', pants: 0x5a5a6a, pantsStyle: 'plain', hair: 'perm', hairCol: HAIR_COLORS.silver, wrinkles: true, outfit: ['glasses', ['scarf', { col: 0xf4ecd8 }]] };
export const KID = { skin: 'tan', shirt: 0xe8502a, shirtStyle: 'tee', pants: 0x3a6ad8, pantsStyle: 'jeans', hair: 'tousled', hairCol: HAIR_COLORS.blonde, rosy: true, freckles: true, outfit: [['backpack', { col: 0x3aa86a }]] };
const TOWN = [
  { skin: 0x7a4a2a, shirt: 0x3a7ad8, shirtStyle: 'hoodie', pants: 0x3a3a42, hair: 'afro', hairCol: HAIR_COLORS.black },
  { skin: 'light', shirt: 0xb8281e, shirtStyle: 'plaid', pants: 0x5a4a3c, pantsStyle: 'plain', hair: 'receding', hairCol: HAIR_COLORS.brown, beard: 'full' },
  { skin: 'tan', shirt: 0x8a5ad0, shirtStyle: 'sweater', pants: 0x26365a, hair: 'ponytail', hairCol: HAIR_COLORS.black },
  { skin: 'pale', shirt: 0x3aa86a, shirtStyle: 'tee', pants: 0x4a4a52, hair: 'buzz', hairCol: HAIR_COLORS.ginger, beard: 'stubble' },
  { skin: 'yellow', shirt: 0xe8a02a, shirtStyle: 'shirt', pants: 0x3a3a42, pantsStyle: 'plain', hair: 'lowbun', hairCol: HAIR_COLORS.darkbrown },
  { skin: 'brown', shirt: 0xf4f0e6, shirtStyle: 'uniform', pants: 0x26365a, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.black, outfit: [['cap', { col: 0x26365a }]] },
  { skin: 'light', shirt: 0xe85a8a, shirtStyle: 'hoodie', pants: 0x5a5a6a, hair: 'long', hairCol: HAIR_COLORS.blonde },
  { skin: 'tan', shirt: 0x2a8a8a, shirtStyle: 'jacket', pants: 0x5a4a3c, pantsStyle: 'plain', hair: 'combover', hairCol: HAIR_COLORS.gray, wrinkles: true, beard: 'mustache' },
];
export const CAST = { Lottie: LOTTIE, 'Mayor Pike': PIKE, 'Old weatherman': OLDMAN, Baker: BAKER, 'Candy shop': CANDY, Gardener: GRAN, Kid: KID, 'Town 1': TOWN[0], 'Town 2': TOWN[1] };

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; return A; };
export const lottie = (S, face, pos, ry = 0) => mk(S, LOTTIE, 'lottie', face, pos, ry, 1.0);
export const pike = (S, face, pos, ry = 0) => mk(S, PIKE, 'pike', face, pos, ry, 1.12);
export const oldman = (S, face, pos, ry = 0) => mk(S, OLDMAN, 'oldman', face, pos, ry, 1.0);
export const baker = (S, face, pos, ry = 0) => mk(S, BAKER, 'baker', face, pos, ry, 1.04);
export const candy = (S, face, pos, ry = 0) => mk(S, CANDY, 'candy', face, pos, ry, 0.97);
export const gran = (S, face, pos, ry = 0) => mk(S, GRAN, 'gran', face, pos, ry, 0.92);
export const kid = (S, face, pos, ry = 0) => mk(S, KID, 'kid', face, pos, ry, 0.68);
export const town = (S, i, face, pos, ry = 0) => mk(S, TOWN[i % TOWN.length], 'town' + i, face, pos, ry, 0.94 + (i % 4) * 0.04);
// a crowd of n townsfolk on a grid of spots [[x, z], …] (returns the avatars)
export const crowd = (S, spots, faces = ['worried', 'stern', 'frown', 'gasp'], ry = 0) => spots.map(([x, z, r], i) => town(S, i, faces[i % faces.length], [x, 0, z], r ?? ry));

export const ps = (...a) => a.reduce((x, y) => addPose(x, y), {});
export const clamp01 = x => Math.max(0, Math.min(1, x));
export const ramp = (t, a, b) => clamp01((t - a) / (b - a));
export const sm = (t, a, b) => { const x = ramp(t, a, b); return x * x * (3 - 2 * x); };
export const lerp = (a, b, k) => a + (b - a) * k;
export const headOf = (A) => { A.root.updateMatrixWorld(true); return A.headMesh.getWorldPosition(new THREE.Vector3()); };
export const place = (A, x, y, z, ry) => { A.root.position.set(x, y, z); if (ry !== undefined) A.root.rotation.y = ry * D; };
// close-up from the front / 3-4 of a character facing `ry` whose head is at h
export function faceCam(cam, p, h, ry, { dist = 6.8, lens = 34, side = 0.8, up = 0.2, push = 0.8, look = -0.3 } = {}) {
  const fx = Math.sin(ry * D), fz = Math.cos(ry * D), rx = fz, rz = -fx; const at = d => [h[0] + fx * d + rx * side, h[1] + up, h[2] + fz * d + rz * side];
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
// walk A from a to b (xz) between t0..t1 with ease in/out and a lean into the start/stop; returns the pose to add
export function go(A, t, t0, t1, a, b, { speed = 1.15, amp = 1, face = true } = {}) { const u = sm(t, t0, t1), x = lerp(a[0], b[0], u), z = lerp(a[1], b[1], u); A.root.position.x = x; A.root.position.z = z; if (face) A.root.rotation.y = Math.atan2(b[0] - a[0], b[1] - a[1]);
  const mv = t > t0 && t < t1 ? Math.sin(ramp(t, t0, t1) * Math.PI) : 0; const k = Math.min(1, mv * 2.5); return ps(k > 0.02 ? walk(t, speed, 38 * amp * k) : {}, { lean: mv * 5 }); }
export const two = (cam, p, cx, y, z, { dist = 14, lens = 24, push = 1, dx = 0.7, up = 0.5 } = {}) => camPath(cam, p, [cx + dx, y + up, z + dist], [cx, y + up * 0.7, z + dist - push], [cx, y, z], [cx, y, z], lens);
export const FLAIL = (t, k = 1) => ({ rUp: 110 + Math.sin(t * 17) * 40 * k, lUp: 110 + Math.sin(t * 15 + 1) * 40 * k, rLeg: Math.sin(t * 13) * 40 * k, lLeg: -Math.sin(t * 13) * 40 * k, nod: -10 });

// ---- the storm ----
// the nameless storm (later Buddy): pos = centre of its base
export const buddy = (S, pos, s = 5, o = {}) => { const B = storm32(S, { s, name: 'storm', ...o }); B.root.position.set(...pos); return B; };
export const ANGRY = { angry: 1, sad: 0, happy: 0, open: 1, pupil: 0 }, BLANK = { angry: 0, sad: 0, happy: 0, open: 1, pupil: 0 }, SADF = { angry: 0, sad: 1, happy: 0, open: 1, pupil: 0.9 }, CALM = { angry: 0, sad: 0, happy: 0, open: 1, pupil: 1 }, HAPPY = { angry: 0, sad: 0, happy: 0.8, open: 1, pupil: 1 };
export const mixFace = (a, b, k) => { const o = {}; for (const key of ['angry', 'sad', 'happy', 'open', 'pupil']) o[key] = lerp(a[key], b[key], k); return o; };
// lightning flicker 0..1: irregular double flashes at the listed shot times
export const bolt = (t, times) => { let k = 0; for (const t0 of times) { const u = t - t0; if (u < 0 || u > 0.7) continue; k = Math.max(k, Math.exp(-u * 18) + (u > 0.14 ? 0.7 * Math.exp(-(u - 0.14) * 12) : 0)); } return Math.min(1, k); };
// stolen letters: make n glowing letters; swirl() spins them in a flattened ring around c; line() eases them into a word at c (letters face +Z)
export const LET = (S, word, h = 2.2) => [...word].map(ch => { const l = letter32(ch, { h, col: '#fff4c8', edge: '#3a2410' }); S.add(l); return l; });
export function swirl(L, t, c, { r = 8, ry = 3, sp = 1.4, tilt = 0.25 } = {}) { L.forEach((l, i) => { const a = t * sp + i * (Math.PI * 2 / L.length); l.visible = true; l.position.set(c[0] + Math.cos(a) * r, c[1] + Math.sin(a * 1.0 + i) * ry * 0.4 + Math.sin(a) * r * tilt, c[2] + Math.sin(a) * r * 0.5); l.rotation.set(Math.sin(t * 1.7 + i) * 0.5, a + t * 0.8, Math.sin(t * 1.3 + i * 2) * 0.6); }); }
export function line(L, t, k, c, { pitch = 2.0, order = null, bob = 0.12 } = {}) { const n = L.length; L.forEach((l, i) => { const j = order ? order[i] : i; if (j < 0) return; const tx = c[0] + (j - (n - 1) / 2) * pitch, ty = c[1] + Math.sin(t * 2 + i) * bob, tz = c[2]; l.position.x = lerp(l.position.x, tx, k); l.position.y = lerp(l.position.y, ty, k); l.position.z = lerp(l.position.z, tz, k); l.rotation.set(l.rotation.x * (1 - k), l.rotation.y * (1 - k) % (Math.PI * 2) * (1 - k), l.rotation.z * (1 - k)); }); }
// simple rain curtain following the camera is in engine (rain()); gust = a few fast streak planes for wind
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
