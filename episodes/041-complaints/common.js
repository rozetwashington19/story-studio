// Episode 041 (Never Complain in My Town) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS, quibble41, hill41, complaints41, normRoom41, stamp41 } from '../../engine/kit.js';

// Norm, 40-ish (narrator; an accountant who has just moved to Quibble): light skin, receding brown hair, moustache, round glasses, moss-green sweater, tan trousers, brown tie.
export const NORM = { skin: 'light', shirt: 0x6a8a4a, shirtStyle: 'sweater', pants: 0xb89a6a, pantsStyle: 'plain', hair: 'receding', hairCol: HAIR_COLORS.brown, beard: 'mustache', outfit: ['glasses', ['tie', { col: 0x7a4a2a }]] };
// Norm in his pyjamas (blue stripes)
export const NORM_PJ = { ...NORM, shirt: 0x8ab4e0, shirtStyle: 'stripes', pants: 0x8ab4e0, outfit: ['glasses'] };
// Mrs. Quill, the clerk of the Complaints Office: tiny (0.62), pale, silver bun, wrinkles, glasses, plum blazer, red bow.
export const QUILL = { skin: 'pale', shirt: 0x5a3a6a, shirtStyle: 'blazer', pants: 0x2a2a34, pantsStyle: 'plain', hair: 'bun', hairCol: HAIR_COLORS.silver, wrinkles: true, outfit: ['glasses', ['bowtie', { col: 0xc8201a }]] };
// Mr. Dull, the boss: brown skin, balding, goatee, navy blazer, red tie.
export const DULL = { skin: 'brown', shirt: 0x26365a, shirtStyle: 'blazer', pants: 0x26365a, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.black, beard: 'goatee', outfit: [['tie', { col: 0xc8281e }]] };
// the mailman: yellow skin, blonde crew cut, light-blue uniform, navy cap, satchel
export const MAILMAN = { skin: 'yellow', shirt: 0x7ab0e0, shirtStyle: 'uniform', pants: 0x2a3a6a, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.blonde, outfit: [['cap', { col: 0x2a3a6a }], ['satchel', { col: 0x8a5a30 }]] };
// the pothole man: tan, white comb-over, walrus moustache, red plaid shirt, grey cap
export const OLDMAN = { skin: 'tan', shirt: 0xb83a2a, shirtStyle: 'plaid', pants: 0x4a4a52, pantsStyle: 'plain', hair: 'combover', hairCol: HAIR_COLORS.white, beard: 'walrus', wrinkles: true, outfit: [['vest', { col: 0x5a4a3a }]] };
export const NEIGH = [
  { skin: 0x7a4a2a, shirt: 0xe8a020, shirtStyle: 'shirt', pants: 0x3a4a6a, pantsStyle: 'jeans', hair: 'afro', hairCol: HAIR_COLORS.black, outfit: [['apron', { col: 0xf4efe2 }]] },
  { skin: 'tan', shirt: 0xd85a8a, shirtStyle: 'tee', pants: 0x5a4a3c, pantsStyle: 'plain', hair: 'long', hairCol: HAIR_COLORS.auburn, freckles: true },
  { skin: 'pale', shirt: 0x3a9a8a, shirtStyle: 'hoodie', pants: 0x2a2a30, pantsStyle: 'jeans', hair: 'buzz', hairCol: HAIR_COLORS.ginger, beard: 'stubble' },
  { skin: 'brown', shirt: 0x8a6ad8, shirtStyle: 'plaid', pants: 0x3a3a44, pantsStyle: 'plain', hair: 'lowbun', hairCol: HAIR_COLORS.gray, wrinkles: true, outfit: [['scarf', { col: 0xf2c21e }]] },
];
export const WORKER = (i) => ({ skin: ['tan', 'brown', 'light', 'yellow'][i % 4], shirt: 0xf27a1e, shirtStyle: 'tee', pants: 0x3a4a6a, pantsStyle: 'jeans', hair: ['buzz', 'crew', 'short', 'slick'][i % 4], hairCol: [HAIR_COLORS.black, HAIR_COLORS.darkbrown, HAIR_COLORS.ginger, HAIR_COLORS.black][i % 4], beard: i % 2 ? 'stubble' : undefined, outfit: [['hardhat', { col: 0xf2c21e }], ['gloves', { col: 0xd8c8a0 }]] });
export const CAST = { Norm: NORM, 'Norm (pyjamas)': NORM_PJ, 'Mrs. Quill': QUILL, 'Mr. Dull': DULL, Mailman: MAILMAN, 'Pothole man': OLDMAN, 'Neighbour A': NEIGH[0], 'Neighbour B': NEIGH[1], 'Neighbour C': NEIGH[2], 'Neighbour D': NEIGH[3], Worker: WORKER(0) };

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const norm = (S, face, pos, ry = 0, pj = false) => mk(S, pj ? NORM_PJ : NORM, 'norm', face, pos, ry, 1.0);
export const QS = 0.62;
export const quill = (S, face, pos, ry = 0) => mk(S, QUILL, 'quill', face, pos, ry, QS);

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
export const hw = (A, y = 0) => { const v = headOf(A); return [v.x, v.y + y, v.z]; };
export const allow = (S, ...pairs) => { S.userData.allowContact = [...(S.userData.allowContact || []), ...pairs]; };
export const hold = (g, A, side = 'R', off = [0, -0.3, 0.2]) => { const p = pinky(A, side); g.position.set(p.x + off[0], p.y + off[1], p.z + off[2]); return p; };
const backOut = t => { if (t <= 0) return 0; if (t >= 1) return 1; const c = 1.7, u = t - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
export function hn(keys, t, fn = backOut) { if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) { const [t0, a] = keys[i], [t1, b] = keys[i + 1]; if (t <= t1) return a + (b - a) * fn((t - t0) / (t1 - t0)); } return keys[keys.length - 1][1]; }
export const lin = (keys, t) => hn(keys, t, x => x);
export const sml = (keys, t) => hn(keys, t, x => x * x * (3 - 2 * x));
export const shake = (cam, t, t0, k = 1, len = 0.7) => { const u = t - t0; if (u < 0 || u > len) return; const a = Math.exp(-u * 6 * 0.7 / len) * 0.25 * k; cam.position.x += Math.sin(u * 60) * a; cam.position.y += Math.sin(u * 47 + 1) * a; };
export const rumble = (cam, t, k = 1) => { cam.position.x += Math.sin(t * 41) * 0.05 * k; cam.position.y += Math.sin(t * 53 + 1) * 0.05 * k; };
export const look = (l, k = 0.45) => ({ turn: l.turn * k, nod: l.nod * k });
export const face = (A, t, keys) => { let f = keys[0][1]; for (const [t0, n] of keys) if (t >= t0) f = n; if (A._f !== f) { A.setFace(f); A._f = f; } };
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const far = (cam, f = 1800) => { cam.far = f; cam.updateProjectionMatrix(); };

// ---- sets with the usual options ----
export const Q = (S, cam, o = {}) => { const E = quibble41(S, o); far(cam); return E; };
// the clerk's stamp: follows her right hand; `k` 0 = held low, 1 = raised overhead; returns the pose to add
export function stamper(S, A, s = 0.85) { const st = stamp41(S, s); const upd = () => { const p = pinky(A, 'R'); st.position.set(p.x, p.y - 0.05, p.z + 0.1); st.rotation.set(0, A.root.rotation.y, 0); }; return { st, upd, pose: k => ({ rUp: 28 + 122 * k, rFwd: 40 * (1 - k) }) }; }
// a dust / leaf burst: n little cubes flying out from `o` (call .fire(origin, t0) then .update(t))
export function burst(S, n = 14, col = 0x4a8a3a, size = 0.22) { const m = new THREE.MeshStandardMaterial({ color: col, roughness: 0.9 }); const P = [...Array(n)].map((_, i) => { const o = new THREE.Mesh(new THREE.BoxGeometry(size, size, size), m); o.visible = false; S.add(o); const a = i * 2.4, r = 0.6 + (i * 0.37 % 1); return { o, v: [Math.cos(a) * r * 3, 3 + (i * 0.61 % 1) * 4, Math.sin(a) * r * 3] }; }); let O = [0, 0, 0], T0 = 1e9;
  return { fire: (o, t0) => { O = o; T0 = t0; }, update: t => { const u = t - T0; P.forEach(({ o, v }, i) => { o.visible = u > 0 && u < 1.2; if (!o.visible) return; o.position.set(O[0] + v[0] * u, O[1] + v[1] * u - 9 * u * u, O[2] + v[2] * u); o.rotation.set(u * 7 + i, u * 5, 0); }); } }; }
// smoke puffs trailing behind a moving point
export function puffs(S, n = 16, col = 0xe8e4dc) { const m = new THREE.MeshStandardMaterial({ color: col, roughness: 1, transparent: true, opacity: 0.8 }); const P = [...Array(n)].map(() => { const o = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), m); o.visible = false; S.add(o); return o; });
  return (t, at, k = 1, rate = 12, life = 1.3) => P.forEach((o, i) => { const born = Math.floor(t * rate - i) / rate; const u = t - born; const p = at(born); o.visible = k > 0 && u >= 0 && u < life && born > 0; if (!o.visible) return; o.position.set(p[0] + Math.sin(i * 7) * 0.5, p[1] + u * 1.6 + Math.cos(i * 5) * 0.3, p[2] + Math.sin(i * 3) * 0.6); o.scale.setScalar((0.5 + u * 1.8) * k); }); }
