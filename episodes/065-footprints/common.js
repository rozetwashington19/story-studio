// Episode 065 (Somebody Stands at My Door) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, walk, idle, HAIR_COLORS, lane65, main65, bridge65, hill65, home65, trail65, ORANGE65, SILVER65, RED65, GREEN65, BLUE65 } from '../../engine/kit.js';

// Etta (narrator), 11: brown skin, dark puffs, ORANGE hoodie, navy jeans, white boots, teal scarf. Her footprints are orange.
export const ETTA = { skin: 'brown', shirt: 0xf28a1e, shirtStyle: 'hoodie', pants: 0x2a3a6a, pantsStyle: 'jeans', hair: 'puffs', hairCol: HAIR_COLORS.darkbrown, rosy: true, outfit: [['scarf', { col: 0x2ab8a8 }], ['boots', { col: 0xf4f0e6 }]] };
// Finn, 11: pale skin, platinum tousled hair, freckles, SILVER-blue sweater, charcoal trousers, grey boots, ice-blue wristband. His footprints are silver.
export const FINN = { skin: 'pale', shirt: 0xb4c2dc, shirtStyle: 'sweater', pants: 0x3a3e4a, pantsStyle: 'plain', hair: 'tousled', hairCol: HAIR_COLORS.platinum, freckles: true, outfit: [['boots', { col: 0x8a90a0 }], ['wristband', { col: 0x8ad0f4 }]] };
// Mom, 38: brown skin, dark low bun, glasses, RED cardigan, cream apron, tan trousers.
export const MOM = { skin: 'brown', shirt: 0xc8322a, shirtStyle: 'sweater', pants: 0xb89a6a, pantsStyle: 'plain', hair: 'lowbun', hairCol: HAIR_COLORS.black, outfit: ['glasses', ['apron', { col: 0xf6efdc }]] };
// Teddy, 6: brown skin, GREEN beanie, green striped tee, brown shorts.
export const TEDDY = { skin: 'brown', shirt: 0x3ab85a, shirtStyle: 'stripes', pants: 0x6a4a30, pantsStyle: 'plain', hair: 'short', hairCol: HAIR_COLORS.black, rosy: true, outfit: [['beanie', { col: 0x2a9a4a }]] };
// The mailman, 60: light skin, grey walrus moustache, BLUE uniform + cap, brown satchel.
export const MAIL = { skin: 'light', shirt: 0x2a5ad8, shirtStyle: 'uniform', pants: 0x1e3a8a, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.gray, beard: 'walrus', beardCol: HAIR_COLORS.gray, wrinkles: true, outfit: [['cap', { col: 0x2a5ad8 }], ['satchel', { col: 0x8a5a30 }]] };
// Mr. Abel (reads by the mailman's path), 70: tan, white balding, glasses, mustard sweater.
export const ABEL = { skin: 'tan', shirt: 0xd8a020, shirtStyle: 'sweater', pants: 0x4a4038, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.white, wrinkles: true, beard: 'mustache', beardCol: HAIR_COLORS.white, outfit: ['glasses'] };
export const CAST = { Etta: ETTA, Finn: FINN, Mom: MOM, Teddy: TEDDY, Mailman: MAIL, 'Mr. Abel': ABEL };
const CROWD_SH = [0x8a5ad0, 0xd8a040, 0xe86a8a, 0x5a9a6a, 0x4a9aa0, 0xd8706a], CROWD_HAIR = ['short', 'long', 'bun', 'crew', 'bob', 'afro'], CROWD_SKIN = ['tan', 'light', 'yellow', 'pale', 'brown'], CROWD_HC = ['brown', 'blonde', 'darkbrown', 'gray', 'black', 'auburn'], CROWD_ST = ['tee', 'shirt', 'plaid', 'sweater', 'jacket'];
export const crowdP = (i) => ({ skin: CROWD_SKIN[i % 5], shirt: CROWD_SH[(i * 3) % 6], shirtStyle: CROWD_ST[(i * 2) % 5], pants: [0x4a3a5a, 0x4a3a2a, 0x3a3a40][i % 3], hair: CROWD_HAIR[(i * 5) % 6], hairCol: HAIR_COLORS[CROWD_HC[(i * 4) % 6]], ...(i % 3 === 1 ? { outfit: ['glasses'] } : {}), ...(i % 4 === 2 ? { wrinkles: true } : {}) });

export const KS = 0.86, TS = 0.66;   // kid / Teddy scale
export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const etta = (S, f, pos, ry = 0) => mk(S, ETTA, 'etta', f, pos, ry, KS);
export const finn = (S, f, pos, ry = 0) => mk(S, FINN, 'finn', f, pos, ry, KS);
export const mom = (S, f, pos, ry = 0) => mk(S, MOM, 'mom', f, pos, ry, 1);
export const teddy = (S, f, pos, ry = 0) => mk(S, TEDDY, 'teddy', f, pos, ry, TS);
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
export const C = (cam, p, ...a) => camPath(cam, clamp01(p), ...a);
export const rnd = (seed) => { let s = seed * 9301 + 49297; return () => (s = (s * 9301 + 49297) % 233280) / 233280; };
// a second world in the same shot, parked far away: W = sub(S, [6000, 0, 0]); bridge65(W.S, …) builds into W.g (its sun + hemisphere are dropped: the first world's light the scene).
// W.p([x, y, z]) converts a set-local point to scene coordinates (for cameras); actors and trails go in through W.S too.
export const sub = (S, off = [6000, 0, 0]) => { const g = new THREE.Group(); g.position.set(...off); S.add(g); const P = { add: (...o) => { o.forEach(x => { if (x.isHemisphereLight || x.isDirectionalLight) return; g.add(x); }); return P; }, userData: S.userData, set background(v) {}, get background() { return S.background; }, set fog(v) {}, get fog() { return S.fog; } }; return { S: P, g, p: (v) => [v[0] + off[0], v[1] + off[1], v[2] + off[2]] }; };

// ---- worlds ----
export const LANE = (S, cam, o = {}) => { const E = lane65(S, o); far(cam); return E; };
export const MAIN = (S, cam, o = {}) => { const E = main65(S, o); far(cam); return E; };
export const BRIDGE = (S, cam, o = {}) => { const E = bridge65(S, o); far(cam); return E; };
export const HILL = (S, cam, o = {}) => { const E = hill65(S, o); far(cam); return E; };
export const HOME = (S, cam, o = {}) => { const E = home65(S, o); return E; };

// ---- walking on a trail: the avatar follows the path and its prints appear behind it ----
// wspd(v, s): walk()/run() speed for v studs per second at avatar scale s (no foot sliding)
export const wspd = (v, s = 1) => v / (6.2 * s);
export const onTrail = (A, T, dist, { lag = 0.5, dry = 0 } = {}) => { const p = T.pos(dist); A.root.position.set(p[0], p[1] + dry, p[2]); A.root.rotation.y = p[3] * D; T.upTo(dist - lag); return p; };
export const WALK = (t, v, s = 1, amp = 34) => walk(t, wspd(v, s) * 38 / amp, amp);
export { ORANGE65 as ORANGE, SILVER65 as SILVER, RED65 as RED, GREEN65 as GREEN, BLUE65 as BLUE };
