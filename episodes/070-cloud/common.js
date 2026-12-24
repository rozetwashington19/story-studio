// Episode 070 (My Own Cloud Hates Me) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, walk, idle, HAIR_COLORS, canal70, bureau70, hill70, stage70, room70, cloud70, rain70 } from '../../engine/kit.js';

// Emmett (narrator), 34: tan, dark-brown crop, stubble, YELLOW raincoat (he is the one who gets rained on), red scarf, navy jeans, slate rain boots.
export const EMMETT = { skin: 'tan', shirt: 0xf2c230, shirtStyle: 'jacket', pants: 0x2a3a5a, pantsStyle: 'jeans', hair: 'crop', hairCol: HAIR_COLORS.darkbrown, beard: 'stubble', outfit: [['scarf', { col: 0xc8402a }], ['boots', { col: 0x4a5a7a }]] };
export const EMMETT_DARK = { ...EMMETT, shirt: 0x2a2a32, shirtStyle: 'blazer', pants: 0x1e1e24, pantsStyle: 'plain', outfit: [['tie', { col: 0x101014 }]] };     // the day of the goodbye
export const EMMETT_HOME = { ...EMMETT, shirtStyle: 'sweater', outfit: [] };                                                                       // two years later
export const KID = { skin: 'tan', shirt: 0xffd84a, shirtStyle: 'tee', pants: 0x7a5a3a, pantsStyle: 'plain', hair: 'crop', hairCol: HAIR_COLORS.darkbrown, freckles: true, rosy: true };   // Emmett at eight, in the sun costume
// Lena: brown skin, long black waves, CORAL sweater, charcoal trousers.
export const LENA = { skin: 'brown', shirt: 0xe8604a, shirtStyle: 'sweater', pants: 0x3a3a4a, pantsStyle: 'plain', hair: 'longwaves', hairCol: HAIR_COLORS.black };
export const LENA_BED = { ...LENA, shirt: 0xbfd8ee, shirtStyle: 'plain' };
// The clerk, 63: pale, silver bun, glasses, TEAL blazer, violet bow tie, badge.
export const CLERK = { skin: 'pale', shirt: 0x1f6a6a, shirtStyle: 'blazer', pants: 0x2a3a40, pantsStyle: 'plain', hair: 'bun', hairCol: HAIR_COLORS.silver, wrinkles: true, outfit: ['glasses', ['bowtie', { col: 0x8a4ac8 }], 'badge'] };
// The boss: light, black receding hair, moustache, CHARCOAL blazer, red tie.
export const BOSS = { skin: 'light', shirt: 0x3a3a44, shirtStyle: 'blazer', pants: 0x2a2a30, pantsStyle: 'plain', hair: 'receding', hairCol: HAIR_COLORS.black, beard: 'mustache', outfit: [['tie', { col: 0xc82a2a }]] };
// The man returning hail: yellow skin, brown beard, ORANGE vest, green plaid, hard hat (obviously).
export const HAILMAN = { skin: 'yellow', shirt: 0x3a8a5a, shirtStyle: 'plaid', pants: 0x5a4a3a, pantsStyle: 'plain', hair: 'short', hairCol: HAIR_COLORS.brown, beard: 'full', outfit: ['hardhat', ['vest', { col: 0xf08020 }]] };
// The nurse: light, auburn bob, LILAC scrubs, badge.
export const NURSE = { skin: 'light', shirt: 0xb49ae0, shirtStyle: 'uniform', pants: 0xb49ae0, pantsStyle: 'plain', hair: 'bob', hairCol: HAIR_COLORS.auburn, outfit: ['badge'] };
// The tired dad of line 3: brown, afro, blue robe.
export const TIRED = { skin: 'brown', shirt: 0x5a7ad0, shirtStyle: 'plain', pants: 0x8a9ad8, pantsStyle: 'plain', hair: 'afro', hairCol: HAIR_COLORS.black, beard: 'stubble' };
export const CAST = { Emmett: EMMETT, 'Emmett (8)': KID, Lena: LENA, Clerk: CLERK, Boss: BOSS, 'Hail man': HAILMAN, Nurse: NURSE };
const CROWD_SH = [0x8a5ad0, 0xd8a040, 0xe86a8a, 0x5a9a6a, 0x4a9aa0, 0xd8706a, 0x3a6ad8], CROWD_HAIR = ['short', 'long', 'bun', 'crew', 'bob', 'afro', 'slick'], CROWD_SKIN = ['light', 'brown', 'yellow', 'pale', 'tan'], CROWD_HC = ['brown', 'blonde', 'darkbrown', 'gray', 'black', 'auburn'], CROWD_ST = ['tee', 'shirt', 'plaid', 'sweater', 'stripes'];
export const crowdP = (i, dark = false) => ({ skin: CROWD_SKIN[i % 5], shirt: dark ? [0x2a2a32, 0x34303a, 0x26303a][i % 3] : CROWD_SH[(i * 3) % 7], shirtStyle: dark ? 'blazer' : CROWD_ST[(i * 2) % 5], pants: dark ? 0x1e1e24 : [0x4a3a5a, 0x4a3a2a, 0x3a3a40][i % 3], pantsStyle: 'plain', hair: CROWD_HAIR[(i * 5) % 7], hairCol: HAIR_COLORS[CROWD_HC[(i * 4) % 6]], ...(i % 3 === 1 ? { outfit: ['glasses'] } : {}), ...(i % 4 === 2 ? { wrinkles: true } : {}) });

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const em = (S, f, pos, ry = 0, o = EMMETT) => mk(S, o, 'emmett', f, pos, ry, 1);
export const towns = (S, i, f, pos, ry = 0, dark = false) => mk(S, crowdP(i, dark), 'town' + i, f, pos, ry, 0.94 + (i % 3) * 0.04);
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
export const C = (cam, p, ...a) => camPath(cam, clamp01(p), ...a);
export const rnd = (seed) => { let s = seed * 9301 + 49297; return () => (s = (s * 9301 + 49297) % 233280) / 233280; };
export const wspd = (v, s = 1) => v / (6.2 * s);
export const WALK = (t, v, s = 1, amp = 34) => walk(t, wspd(v, s) * 38 / amp, amp);

// ---- worlds ----
export const CANAL = (S, cam, o = {}) => { const E = canal70(S, o); far(cam); return E; };
export const HILL = (S, cam, o = {}) => { const E = hill70(S, o); far(cam); return E; };
export const BUREAU = (S, cam) => bureau70(S);
export const STAGE = (S, cam) => stage70(S);
export const ROOM = (S, cam, o = {}) => room70(S, o);

// ---- clouds ----
// Emmett's cloud: the smallest in town (and it used to be bigger — it shrinks every time it rains).
export const MINE = 0.44, RAINCOL = 0xbfe4ff;
export const CL = (S, o = {}) => { const c = cloud70(o); S.add(c); c._s = o.s || 1; return c; };
// keep a cloud over an avatar's head (call every frame): faces the camera, floats, glances
export const over = (c, A, t, cam, { h, dx = 0, dz = -0.3, k = 1, lx = 0, ly = -0.35, dark } = {}) => { const s = A.s || 1; const p = A.root.position; const y = p.y + (h ?? (5.3 * s + 1.0 + 0.9 * c._s)); c.position.set(p.x + dx, y, p.z + dz); if (cam) c.userData.faceTo(cam); c.userData.bob(t, k); c.userData.look(lx, ly); if (dark !== undefined) c.userData.set(dark); return c; };
// a person with a cloud: P.A, P.c; P.U(t, cam, pose, cloudOpts)
export const person = (S, preset, name, f, pos, ry = 0, { cs = 1, seed = 1, scale = 1, eyes = true } = {}) => { const A = mk(S, preset, name, f, pos, ry, scale); const c = CL(S, { s: cs, seed, eyes }); return { A, c, U(t, cam, pose, o) { if (pose) A.pose(pose); over(c, A, t + seed, cam, o); } }; };
export const RAIN = (S, n = 90, col = RAINCOL) => rain70(S, { n, col });
// the rain column under a cloud (k 0…1), falling to floor y
export const pour = (R, c, t, k, floor = 0, o = {}) => R.update(t, [c.position.x, c.position.y - 0.45 * c._s, c.position.z], k, { w: 3.0 * c._s + 0.5, d: 1.5 * c._s + 0.4, floor, ...o });
export const wet = (S, x, z, r = 2.2, y = 0.03) => { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 28), new THREE.MeshBasicMaterial({ color: 0x1a2430, transparent: true, opacity: 0, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); S.add(m); return (k) => { m.material.opacity = 0.3 * k; }; };
// a cloud shivering before it rains: returns [puff, dark]
export const swell = (c, t, t0, t1, k = 1) => { const u = sm(t, t0, t1); c.userData.puff(1 + u * 0.22 * k + Math.sin(t * 40) * 0.012 * u, 1 + u * 0.12 * k); c.userData.set(u * 0.85 * k); return u; };
