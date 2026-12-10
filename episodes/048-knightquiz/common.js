// Episode 048 (quiz: What Knight Would You Be?) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS, idle, run, brightmoor48, dragon48, horse48, BM48 } from '../../engine/kit.js';

// YOU, the stable kid (second person; a teen): light skin + freckles, messy ginger hair, olive work tunic, brown leather vest + belt, patched brown trousers, boots, work gloves. No armor, no sword.
export const YOU = { skin: 'light', freckles: true, shirt: 0x6a7a34, shirtStyle: 'shirt', pants: 0x5a3e26, pantsStyle: 'plain', hair: 'tousled', hairCol: HAIR_COLORS.ginger,
  outfit: [['vest', { col: 0x7a4a22 }], ['belt', { col: 0x3a2414 }], ['boots', { col: 0x3a2a1c }], ['gloves', { col: 0xb08850 }]] };
// little Prince Wren (scale 0.72): brown skin, black curly mop, royal-blue tunic with gold trim, short crimson cape, a small gold crown that keeps slipping.
export const WREN = { skin: 'brown', shirt: 0x2a4ac8, shirtStyle: 'knight', pants: 0xf0e6d0, pantsStyle: 'plain', hair: 'curlymop', hairCol: HAIR_COLORS.black, rosy: true,
  outfit: [['crown', { col: 0xf2c420 }], ['cape', { col: 0xa81f2a }], ['boots', { col: 0x2a1a12 }]] };
// King Aldric (background, in the royal box): pale, white walrus moustache + full beard, wrinkles, big crown, purple blazer, red cape.
export const KING = { skin: 'pale', shirt: 0x5a2a8a, shirtStyle: 'blazer', pants: 0x2a2a3a, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.white, beard: 'full', wrinkles: true, outfit: [['crown', { col: 0xf2c420 }], ['cape', { col: 0xb8202a }]] };
// two tournament knights + a herald (background)
export const KN1 = { skin: 'tan', shirt: 0xb8202a, shirtStyle: 'knight', pants: 0x9aa0aa, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.darkbrown, beard: 'stubble', outfit: [['knighthelm', { col: 0xc8ccd4, plume: 0xc8302a }], ['armor', { col: 0xc8ccd4 }], ['cape', { col: 0x8a1f1f }]] };
export const KN2 = { skin: 'yellow', shirt: 0x2a8a5a, shirtStyle: 'knight', pants: 0x9aa0aa, pantsStyle: 'plain', hair: 'bun', hairCol: HAIR_COLORS.black, outfit: [['knighthelm', { col: 0xd8c070, plume: 0x2aa86a }], ['armor', { col: 0xd8c070 }]] };
export const HERALD = { skin: 'light', shirt: 0xe8b030, shirtStyle: 'stripes', pants: 0xc83a3a, pantsStyle: 'plain', hair: 'slick', hairCol: HAIR_COLORS.auburn, beard: 'mustache', outfit: [['cap', { col: 0xc83a3a }]] };
export const CAST = { 'You': YOU, 'Prince Wren': WREN, 'King Aldric': KING, 'Sir Knight (red)': KN1, 'Dame Knight (green)': KN2, 'Herald': HERALD };

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const you = (S, face, pos, ry = 0, o = {}) => mk(S, { ...YOU, ...o }, 'you', face, pos, ry, 1);
export const wren = (S, face, pos, ry = 0) => mk(S, WREN, 'wren', face, pos, ry, 0.72);
export const king = (S, face, pos, ry = 0) => mk(S, KING, 'king', face, pos, ry, 1);
export const knight = (S, i, face, pos, ry = 0) => mk(S, [KN1, KN2, HERALD][i % 3], 'kn' + i, face, pos, ry, 1);
// YOU in the rusty suit of armor (path D)
export const RUSTY = { ...YOU, shirt: 0x7a5a3a, shirtStyle: 'knight', pants: 0x6a5040, outfit: [['knighthelm', { col: 0x9a6a42, plume: 0x5a4a3a }], ['armor', { col: 0x9a6a42 }], ['boots', { col: 0x6a4a32 }], ['gloves', { col: 0x8a6040 }]] };

export const ps = (...a) => a.reduce((x, y) => addPose(x, y), {});
export const clamp01 = x => Math.max(0, Math.min(1, x));
export const ramp = (t, a, b) => clamp01((t - a) / (b - a));
export const sm = (t, a, b) => { const x = ramp(t, a, b); return x * x * (3 - 2 * x); };
export const lerp = (a, b, k) => a + (b - a) * k;
export const place = (A, x, y, z, ry) => { A.root.position.set(x, y, z); if (ry !== undefined) A.root.rotation.y = ry * D; };
export function faceCam(cam, p, h, ry, { dist = 6.8, lens = 34, side = 0.8, up = 0.2, push = 0.8, look = -0.3 } = {}) {
  dist *= 1.16; const fx = Math.sin(ry * D), fz = Math.cos(ry * D), rx = fz, rz = -fx; const at = d => [h[0] + fx * d + rx * side, h[1] + up, h[2] + fz * d + rz * side];
  camPath(cam, p, at(dist), at(dist - push), [h[0], h[1] + look, h[2]], [h[0], h[1] + look + 0.02, h[2]], lens); }
export const hd = (A, y = 0) => [A.root.position.x, A.root.position.y + 4.64 * (A.s || 1) + y, A.root.position.z];
export const allow = (S, ...pairs) => { S.userData.allowContact = [...(S.userData.allowContact || []), ...pairs]; };
export const hold = (g, A, side = 'R', off = [0, 0, 0]) => { const p = pinky(A, side); g.position.set(p.x + off[0], p.y + off[1], p.z + off[2]); return p; };
const backOut = t => { if (t <= 0) return 0; if (t >= 1) return 1; const c = 1.7, u = t - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
export function hn(keys, t, fn = backOut) { if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) { const [t0, a] = keys[i], [t1, b] = keys[i + 1]; if (t <= t1) return a + (b - a) * fn((t - t0) / (t1 - t0)); } return keys[keys.length - 1][1]; }
export const lin = (keys, t) => hn(keys, t, x => x);
export const sml = (keys, t) => hn(keys, t, x => x * x * (3 - 2 * x));
export const shake = (cam, t, t0, k = 1, len = 0.7) => { const u = t - t0; if (u < 0 || u > len) return; const a = Math.exp(-u * 6 * 0.7 / len) * 0.25 * k; cam.position.x += Math.sin(u * 60) * a; cam.position.y += Math.sin(u * 47 + 1) * a; };
export const rumble = (cam, t, k = 1) => { cam.position.x += Math.sin(t * 53) * 0.05 * k; cam.position.y += Math.sin(t * 41 + 1) * 0.06 * k; };
export const face = (A, t, keys) => { let f = keys[0][1]; for (const [t0, n] of keys) if (t >= t0) f = n; if (A._f !== f) { A.setFace(f); A._f = f; } };
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const C = camPath;

// ---- the world ----
export const FRONT = { sunPos: [-9, 14, 12] };     // low sun behind the camera side: the dragon + the stand glow
export const BACK = { sunPos: [8, 14, -14] };      // low sun behind the dragon/stand: long shadows toward the camera, backlit silhouettes
export const SIDE = { sunPos: [-14, 14, -2] };     // low west sun: side light (default for action)
export const field = (S, cam, o = {}) => { const E = brightmoor48(S, { ...SIDE, ...o }); cam.far = 1400; cam.updateProjectionMatrix(); return E; };
export const DZ = BM48.dragon[1];                  // where the dragon stands (x 0, faces +z)
export const WRENAT = [0, 0, 8];
// the dragon
export const drag = (S, pos = [0, 0, DZ], ry = 0, s = 0.8) => { const G = dragon48(S, { s }); G.root.position.set(...pos); G.root.rotation.y = ry * D; return G; };
const mixv = (a, b, k) => Array.isArray(a) || Array.isArray(b) ? [0, 1, 2, 3].slice(0, Math.max((a || []).length, (b || []).length)).map(i => ((a || [])[i] || 0) + ((((b || [])[i]) || 0) - ((a || [])[i] || 0)) * k) : (a || 0) + ((b || 0) - (a || 0)) * k;
export const gmix = (a, b, k) => { const o = {}; for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) o[key] = mixv(a[key], b[key], k); return o; };
export const gadd = (...ps_) => { const o = {}; for (const p of ps_) for (const key in p) { const v = p[key]; if (Array.isArray(v)) { const c = o[key] || []; o[key] = [0, 1, 2, 3].slice(0, Math.max(v.length, c.length)).map(i => (c[i] || 0) + (v[i] || 0)); } else o[key] = (o[key] || 0) + v; } return o; };
export const gtrack = (keys, t, fn = x => x * x * (3 - 2 * x)) => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 0; i < keys.length - 1; i++) { const [t0, a] = keys[i], [t1, b] = keys[i + 1]; if (t <= t1) return gmix(a, b, fn((t - t0) / (t1 - t0))); } return keys[keys.length - 1][1]; };
// dragon poses: neck [lift, yaw], head [nod, yaw, roll], wing [flap, fold], legs [fl, fr, bl, br], tail [sway, lift]
export const DP = {
  stand: { neck: [22, 0], head: [-8, 0, 0], wing: [8, 0.85], tail: [0, 6] },
  loom: { neck: [36, 0], head: [-16, 0, 0], wing: [20, 0.55], tail: [0, 10], jaw: 0.25 },
  roar: { neck: [46, 0], head: [-40, 0, 0], wing: [48, 0.05], tail: [0, 18], jaw: 1, rear: 8 },
  low: { neck: [10, 0], head: [8, 0, 0], wing: [6, 0.9], tail: [0, 4], crouch: 0.35 },
  breath: { neck: [46, 0], head: [-34, 0, 0], wing: [34, 0.2], tail: [0, 14], jaw: 0.15, rear: 10 },
  blast: { neck: [22, 0], head: [22, 0, 0], wing: [26, 0.25], tail: [0, 8], jaw: 1, crouch: 0.2 },
  fly: { neck: [8, 0], head: [6, 0, 0], wing: [0, 0], tail: [0, -2], legs: [-40, -40, -60, -60] },
  sniff: { neck: [-4, 0], head: [24, 0, 0], wing: [6, 0.9], tail: [0, 2], crouch: 0.45 },
};
export const didle = (t, k = 1) => ({ neck: [Math.sin(t * 0.9) * 4 * k, Math.sin(t * 0.6) * 6 * k], head: [Math.sin(t * 1.3) * 3 * k, Math.sin(t * 0.8) * 5 * k, 0], wing: [Math.sin(t * 1.1) * 3 * k, 0], tail: [Math.sin(t * 0.7) * 30 * k, Math.sin(t * 0.9) * 4 * k], y: Math.sin(t * 1.6) * 0.15 * k });
export const flapP = (t, sp = 1, amp = 1) => ({ wing: [Math.sin(t * 5 * sp) * 55 * amp, 0] });
// riding the dragon's neck: astride, hands down on the scales
export const RIDE = { rLeg: 50, lLeg: 50, rLegOut: 24, lLegOut: 24, rFwd: 64, lFwd: 64, rUp: -10, lUp: -10, lean: 26, nod: -14 };
export const onDragon = (G, A, dy = 0) => { const { p, q } = G.seat(); A.root.position.copy(p); A.root.position.y += dy - 1.9; A.root.quaternion.copy(q); };
// riding the horse
export const HRIDE = { rLeg: 46, lLeg: 46, rLegOut: 26, lLegOut: 26, lean: 14 };
export const onHorse = (H, A) => { const p = H.saddle(); A.root.position.set(p.x, p.y - 1.95, p.z); A.root.rotation.set(H.body.rotation.x * 0.8, H.root.rotation.y, 0); };
export const horse = (S, pos, ry = 0) => { const H = horse48(S, {}); H.root.position.set(...pos); H.root.rotation.y = ry * D; return H; };
// scared sprint with flailing arms
export const flee = (t, sp = 1.7) => { const r = run(t, sp, 46); return { ...r, rUp: 118 + Math.sin(t * 17) * 22, lUp: 118 + Math.cos(t * 15) * 22, rFwd: 0, lFwd: 0 }; };
// put a held prop's group at a hand, oriented along heading ry (deg) and pitch (deg)
export const inHand = (g, A, ry, pitch = 0, side = 'R', s = 1) => { const p = pinky(A, side); g.position.copy(p); g.rotation.order = 'YXZ'; g.rotation.set(-pitch * D, ry * D, 0); g.scale.setScalar(s); return p; };
// full-screen white flash for the biggest hits: const F = whiteFlash(S); then F(cam, k) every frame
export const whiteFlash = (S) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false })); m.renderOrder = 999; m.frustumCulled = false; S.add(m);
  return (cam, k) => { m.visible = k > 0.01; m.material.opacity = Math.min(1, k); cam.updateMatrixWorld(true); m.position.copy(cam.position).add(new THREE.Vector3(0, 0, -0.5).applyQuaternion(cam.quaternion)); m.quaternion.copy(cam.quaternion); }; };
