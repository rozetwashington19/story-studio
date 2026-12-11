// Episode 052 (quiz: What Pirate Would You Be?) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS, idle, run, barnacle52, kraken52, LB52 } from '../../engine/kit.js';

// YOU, the deck scrubber (second person; a teen): tan skin + freckles, red polka bandana (no hat!), striped blue-and-cream shirt, brown vest, rolled dark trousers, rope belt, boots. No sword.
export const YOU = { skin: 'tan', freckles: true, shirt: 0x3a6ab8, shirtStyle: 'stripes', pants: 0x3a3a48, pantsStyle: 'plain', hair: 'tousled', hairCol: HAIR_COLORS.darkbrown,
  outfit: [['bandana', { col: 0xd83a2e }], ['vest', { col: 0x7a4a22 }], ['belt', { col: 0xc8a868 }], ['boots', { col: 0x3a2a1c }], ['wristband', { col: 0xc8a868 }]] };
// little Nibs, the cabin kid (scale 0.72): brown skin, big ginger curls, oversized mustard coat, green sash, a spyglass on the belt.
export const NIBS = { skin: 'brown', shirt: 0xd8a02a, shirtStyle: 'jacket', pants: 0x5a3a2a, pantsStyle: 'plain', hair: 'curlymop', hairCol: HAIR_COLORS.ginger, rosy: true, freckles: true,
  outfit: [['sash', { col: 0x2a9a6a }], ['boots', { col: 0x2a1a12 }], ['scarf', { col: 0x2a9a6a }]] };
// Captain Marlow (background cameo at the wheel): pale, big black beard, pirate hat, crimson blazer, gold sash.
export const CAPT = { skin: 'pale', shirt: 0x8a1f2a, shirtStyle: 'blazer', pants: 0x1c1c24, pantsStyle: 'plain', hair: 'slick', hairCol: HAIR_COLORS.black, beard: 'full', wrinkles: true, outfit: [['piratehat', { col: 0x1c1c24 }], ['sash', { col: 0xe0b040 }], ['boots', { col: 0x1c1410 }]] };
// two deckhands (background): Olga (yellow skin, teal headband, plaid) and Bram (light skin, grey beanie, sweater)
export const HAND1 = { skin: 'yellow', shirt: 0x2a8a8a, shirtStyle: 'plaid', pants: 0x4a3a2a, pantsStyle: 'plain', hair: 'bun', hairCol: HAIR_COLORS.black, outfit: [['headband', { col: 0xe8e2d0 }], ['belt', { col: 0x3a2414 }], ['boots', { col: 0x3a2a1c }]] };
export const HAND2 = { skin: 'light', shirt: 0x8a8a7a, shirtStyle: 'sweater', pants: 0x2a3a5a, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.auburn, beard: 'stubble', outfit: [['beanie', { col: 0x5a6a7a }], ['gloves', { col: 0x7a5a3a }], ['boots', { col: 0x2a2a2a }]] };
export const CAST = { 'You': YOU, 'Nibs': NIBS, 'Captain Marlow': CAPT, 'Olga (deckhand)': HAND1, 'Bram (deckhand)': HAND2 };

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const you = (S, face, pos, ry = 0, o = {}) => mk(S, { ...YOU, ...o }, 'you', face, pos, ry, 1);
export const nibs = (S, face, pos, ry = 0) => mk(S, NIBS, 'nibs', face, pos, ry, 0.72);
export const capt = (S, face, pos, ry = 0) => mk(S, CAPT, 'capt', face, pos, ry, 1);
export const hand = (S, i, face, pos, ry = 0) => mk(S, [HAND1, HAND2][i % 2], 'hand' + i, face, pos, ry, 1);

export const ps = (...a) => a.reduce((x, y) => addPose(x, y), {});
export const clamp01 = x => Math.max(0, Math.min(1, x));
export const ramp = (t, a, b) => clamp01((t - a) / (b - a));
export const sm = (t, a, b) => { const x = ramp(t, a, b); return x * x * (3 - 2 * x); };
export const lerp = (a, b, k) => a + (b - a) * k;
export const lv = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
export const place = (A, x, y, z, ry) => { A.root.position.set(x, y, z); if (ry !== undefined) A.root.rotation.y = ry * D; };
export function faceCam(cam, p, h, ry, { dist = 6.8, lens = 34, side = 0.8, up = 0.2, push = 0.8, look = -0.3 } = {}) {
  dist *= 1.16; const fx = Math.sin(ry * D), fz = Math.cos(ry * D), rx = fz, rz = -fx; const at = d => [h[0] + fx * d + rx * side, h[1] + up, h[2] + fz * d + rz * side];
  camPath(cam, p, at(dist), at(dist - push), [h[0], h[1] + look, h[2]], [h[0], h[1] + look + 0.02, h[2]], lens); }
export const hd = (A, y = 0) => [A.root.position.x, A.root.position.y + 4.64 * (A.s || 1) + y, A.root.position.z];
export const allow = (S, ...pairs) => { S.userData.allowContact = [...(S.userData.allowContact || []), ...pairs]; };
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
export const SEA = LB52.sea;

// ---- the world ----
export const FRONT = { sunPos: [-9, 14, 12] };     // low sun behind the camera side: the kraken + the far rail glow
export const BACK = { sunPos: [9, 14, -14] };      // low sun behind the kraken: backlit silhouette, long shadows toward the camera
export const SIDE = { sunPos: [-14, 14, -3] };     // low west (stern) sun: side light (default for action)
export const ship = (S, cam, o = {}) => { const E = barnacle52(S, { ...SIDE, ...o }); cam.far = 1600; cam.updateProjectionMatrix(); return E; };
export const KX = LB52.kraken[0], KZ = LB52.kraken[1];   // where the kraken rises (far side of the ship, faces +z)

// kraken pose algebra (numbers and arrays)
const mixv = (a, b, k) => Array.isArray(a) || Array.isArray(b) ? [0, 1, 2].slice(0, Math.max((a || []).length, (b || []).length)).map(i => ((a || [])[i] || 0) + ((((b || [])[i]) || 0) - ((a || [])[i] || 0)) * k) : (a || 0) + ((b || 0) - (a || 0)) * k;
export const gmix = (a, b, k) => { const o = {}; for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) o[key] = mixv(a[key], b[key], k); return o; };
export const gadd = (...ps_) => { const o = {}; for (const p of ps_) for (const key in p) { const v = p[key]; if (Array.isArray(v)) { const c = o[key] || []; o[key] = [0, 1, 2].slice(0, Math.max(v.length, c.length)).map(i => (c[i] || 0) + (v[i] || 0)); } else o[key] = (o[key] || 0) + v; } return o; };
export const gtrack = (keys, t, fn = x => x * x * (3 - 2 * x)) => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 0; i < keys.length - 1; i++) { const [t0, a] = keys[i], [t1, b] = keys[i + 1]; if (t <= t1) return gmix(a, b, fn((t - t0) / (t1 - t0))); } return keys[keys.length - 1][1]; };
// kraken body presets: y (rise above the sea), tilt (+ = leans toward the ship), mouth, mood (+1 angry … -1 soft), look
export const KP = {
  under: { y: -24, mood: 1 },
  loom: { y: 9, tilt: 8, mood: 1, mouth: 0.15, look: [0, -0.3] },
  roar: { y: 12, tilt: 14, mood: 1, mouth: 1, look: [0, -0.4], squash: -0.05 },
  peer: { y: 7, tilt: 16, mood: 0.5, mouth: 0, look: [0, -0.5] },
  strain: { y: 8, tilt: -10, mood: 0.6, mouth: 0.5, squash: 0.08 },
  yuck: { y: 9, tilt: -6, mood: 0.2, mouth: 0.7, squash: 0.1, look: [0, 0.2] },
  love: { y: 10, tilt: 4, mood: -1, mouth: 0.4, spark: 1, blush: 1 },
  gasp: { y: 11, tilt: -4, mood: -1, mouth: 0.9, blush: 0.6 },
  shy: { y: 6, tilt: 2, mood: -1, mouth: 0.1, blush: 1 },
};
export const kidle = (t, k = 1) => ({ y: Math.sin(t * 1.3) * 0.5 * k, roll: Math.sin(t * 0.9) * 2.5 * k, turn: Math.sin(t * 0.6) * 4 * k, squash: Math.sin(t * 1.7) * 0.012 * k });
export const krak = (S, pos = [KX, SEA, KZ], ry = 0, o = {}) => { const K = kraken52(S, o); K.root.position.set(...pos); K.root.rotation.y = ry * D; return K; };
// tentacle layouts. HUG: two arches over the deck (x -15 and x 15), one round the main mast toward the nest, the rest waving from the sea.
export const ARCH = [-15.5, 15.5];
export function hug(K, t, k = 1, { skip = [], nest = 1, wave = 1 } = {}) {
  const A = (i, o) => { if (!skip.includes(i)) K.arm(i, { t, ...o }); };
  A(0, { from: [ARCH[0] + 2, SEA - 1, -13], to: [ARCH[0], SEA + 3 + (1 - k) * 4, 11.5], up: 30 * k + 4, wig: 0.5, k });
  A(1, { from: [ARCH[1] - 2, SEA - 1, -13], to: [ARCH[1], SEA + 3 + (1 - k) * 4, 11.5], up: 31 * k + 4, wig: 0.5, k });
  A(2, { to: lv([KX - 8, 20, KZ + 6], [-1.2, 26 + nest * 5, -1.6], k), up: 10, side: [-5, 0, -4], wig: 0.8 });                 // reaches for the crow's nest
  A(3, { to: [KX + 20 + Math.sin(t * 1.1) * 3, 24 + Math.sin(t * 0.9) * 4, KZ + 4], up: 12, side: [6, 0, 0], wig: 1.6 * wave });
  A(4, { to: [KX - 22 + Math.sin(t * 0.8 + 1) * 3, 18 + Math.sin(t * 1.2) * 4, KZ + 2], up: 12, side: [-6, 0, 0], wig: 1.6 * wave });
  A(5, { from: [34, SEA - 1, -16], to: [36 + Math.sin(t) * 2, 20 + Math.sin(t * 1.3) * 3, -6], up: 8, side: [5, 0, -4], wig: 1.4 * wave });
  A(6, { from: [-34, SEA - 1, -15], to: [-40 + Math.sin(t * 0.9) * 2, 17 + Math.sin(t * 1.1 + 2) * 3, -5], up: 8, side: [-5, 0, -4], wig: 1.4 * wave });
  A(7, { from: [28, SEA - 1, 15], to: [31 + Math.sin(t * 0.7) * 2, 13 + Math.sin(t * 1.4) * 3, 12], up: 6, side: [4, 0, 5], wig: 1.3 * wave });
}
// all eight waving freely round the body (no ship contact)
export function wavy(K, t, { skip = [], h = 16, r = 20, wig = 1.6, up = 10, sw = 1 } = {}) { const p = K.root.position; for (let i = 0; i < 8; i++) { if (skip.includes(i)) continue; const a = i / 8 * 6.283 + 0.39;
  K.arm(i, { t, to: [p.x + Math.cos(a) * (r + Math.sin(t * 0.9 + i) * 3 * sw), p.y + h + Math.sin(t * 1.2 + i * 1.3) * 5 * sw, p.z + Math.sin(a) * (r * 0.7 + Math.cos(t * 0.8 + i) * 3 * sw)], up, wig }); } }
// trailing behind a flying / swimming body (dir = unit travel direction)
export function trail(K, t, dir, { skip = [], len = 22, spread = 5 } = {}) { const p = K.root.position; for (let i = 0; i < 8; i++) { if (skip.includes(i)) continue; const a = i / 8 * 6.283;
  K.arm(i, { t, to: [p.x - dir[0] * len + Math.cos(a) * spread, p.y - dir[1] * len + Math.sin(a) * spread + 2, p.z - dir[2] * len + Math.sin(a * 2) * spread], up: 2, wig: 1.8 }); } }
// scared sprint with flailing arms
export const flee = (t, sp = 1.7) => { const r = run(t, sp, 46); return { ...r, rUp: 118 + Math.sin(t * 17) * 22, lUp: 118 + Math.cos(t * 15) * 22, rFwd: 0, lFwd: 0 }; };
// put a held prop's group at a hand, oriented along heading ry (deg) and pitch (deg)
export const inHand = (g, A, ry, pitch = 0, side = 'R', s = 1) => { const p = pinky(A, side); g.position.copy(p); g.rotation.order = 'YXZ'; g.rotation.set(-pitch * D, ry * D, 0); g.scale.setScalar(s); return p; };
// full-screen white flash for the biggest hits: const F = whiteFlash(S); then F(cam, k) every frame
export const whiteFlash = (S) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false })); m.renderOrder = 999; m.frustumCulled = false; S.add(m);
  return (cam, k) => { m.visible = k > 0.01; m.material.opacity = Math.min(1, k); cam.updateMatrixWorld(true); m.position.copy(cam.position).add(new THREE.Vector3(0, 0, -0.5).applyQuaternion(cam.quaternion)); m.quaternion.copy(cam.quaternion); }; };
// climbing the near shroud of the main mast: s 0 (rail) … 1 (just under the crow's nest)
export const onShroud = (A, s, dx = 0) => { const [a, b] = LB52.shroud; A.root.position.set(lerp(a[0], b[0], s) + dx * (1 - s), lerp(a[1], b[1], s) - 2.2, lerp(a[2], b[2], s) + 1.15); A.root.rotation.set(-0.24, Math.PI, 0); };
export const climb = (t, sp = 1) => { const a = Math.sin(t * 7 * sp), b = Math.cos(t * 7 * sp); return { rFwd: 120 + a * 34, lFwd: 120 - a * 34, rUp: 8, lUp: 8, rLeg: 24 - a * 26, lLeg: 24 + a * 26, nod: -22, bob: Math.abs(b) * 0.12 }; };
