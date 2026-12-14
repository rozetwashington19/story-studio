// Episode 054 (quiz: What Viking Would You Be?) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS, idle, run, raven54, wolf54, goat54, vhelm54, RF54 } from '../../engine/kit.js';

// YOU, the goat feeder (second person; a teen): light skin, freckles, rosy cheeks, scruffy ginger hair (no helmet!), teal wool tunic, cream fur vest, mustard scarf, rope belt, fur boots, mittens. A feed bucket. No axe.
export const YOU = { skin: 'light', freckles: true, rosy: true, shirt: 0x2e7a72, shirtStyle: 'sweater', pants: 0x4a3a30, pantsStyle: 'plain', hair: 'scruffy', hairCol: HAIR_COLORS.ginger,
  outfit: [['vest', { col: 0xe8dcc0 }], ['scarf', { col: 0xd8a02a }], ['belt', { col: 0x6a4424 }], ['boots', { col: 0x8a6a4a }], ['gloves', { col: 0x7a5a3a }]] };
// little Runa (scale 0.72): brown skin, black braids, big white fur earmuffs (she hears nothing), berry-red jumper, sky-blue scarf.
export const RUNA = { skin: 'brown', rosy: true, shirt: 0xb8324a, shirtStyle: 'sweater', pants: 0x3a3a50, pantsStyle: 'plain', hair: 'braids', hairCol: HAIR_COLORS.black,
  outfit: [['headphones', { col: 0xf4f0e8 }], ['scarf', { col: 0x5ab8e8 }], ['boots', { col: 0x5a4030 }], ['gloves', { col: 0xf4f0e8 }]] };
// Chief Bjorn (cameo): big auburn beard, horned helmet (vhelm54), wine tunic, steel armor, blue cape.
export const CHIEF = { skin: 'tan', shirt: 0x7a2a2a, shirtStyle: 'plain', pants: 0x2a2a30, pantsStyle: 'plain', hair: 'long', hairCol: HAIR_COLORS.auburn, beard: 'full', wrinkles: true, outfit: [['armor', { col: 0x9aa2ae }], ['cape', { col: 0x2a4a9a }], ['boots', { col: 0x2a1a12 }], ['belt', { col: 0xc89a3a }]] };
// villagers: Helga (yellow skin, blonde bun, green plaid, apron) and Sten (brown skin, grey beanie, grey jacket, stubble)
export const VIL1 = { skin: 'yellow', shirt: 0x3a7a3a, shirtStyle: 'plaid', pants: 0x5a4a3a, pantsStyle: 'plain', hair: 'bun', hairCol: HAIR_COLORS.blonde, outfit: [['apron', { col: 0xe8e0d0 }], ['boots', { col: 0x3a2a1c }]] };
export const VIL2 = { skin: 'brown', shirt: 0x6a6a78, shirtStyle: 'jacket', pants: 0x3a3028, pantsStyle: 'plain', hair: 'buzz', hairCol: HAIR_COLORS.black, beard: 'stubble', outfit: [['beanie', { col: 0x8a8a9a }], ['scarf', { col: 0x9a3a2a }], ['boots', { col: 0x2a2a2a }]] };
export const CAST = { 'You': YOU, 'Runa': RUNA, 'Chief Bjorn': CHIEF, 'Helga (villager)': VIL1, 'Sten (villager)': VIL2 };

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const you = (S, face, pos, ry = 0, o = {}) => mk(S, { ...YOU, ...o }, 'you', face, pos, ry, 1);
export const runa = (S, face, pos, ry = 0) => mk(S, RUNA, 'runa', face, pos, ry, 0.72);
export const chief = (S, face, pos, ry = 0) => { const A = mk(S, CHIEF, 'chief', face, pos, ry, 1); vhelm54(A); return A; };
export const vil = (S, i, face, pos, ry = 0) => mk(S, [VIL1, VIL2][i % 2], 'vil' + i, face, pos, ry, 1);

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
export const trem = (t, k = 1) => ({ tilt: Math.sin(t * 31) * 1.6 * k, bob: Math.sin(t * 37) * 0.02 * k, rUp: 6 + Math.sin(t * 29) * 2 * k, lUp: 6 + Math.cos(t * 33) * 2 * k });
export const cheer = (t, ph = 0) => ({ rUp: 150 + Math.sin(t * 9 + ph) * 12, lUp: 150 + Math.cos(t * 9 + ph) * 12, bob: Math.abs(Math.sin(t * 6 + ph)) * 0.4, nod: -14 });
export const flee = (t, sp = 1.7) => { const r = run(t, sp, 46); return { ...r, rUp: 118 + Math.sin(t * 17) * 22, lUp: 118 + Math.cos(t * 15) * 22, rFwd: 0, lFwd: 0 }; };
export const whiteFlash = (S) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false })); m.renderOrder = 999; m.frustumCulled = false; S.add(m);
  return (cam, k) => { m.visible = k > 0.01; m.material.opacity = Math.min(1, k); cam.updateMatrixWorld(true); m.position.copy(cam.position).add(new THREE.Vector3(0, 0, -0.5).applyQuaternion(cam.quaternion)); m.quaternion.copy(cam.quaternion); }; };
export const inHand = (g, A, dy = 0, side = 'R') => { const p = pinky(A, side); g.position.set(p.x, p.y + dy, p.z); return p; };

// ---- the world ----
export const FRONT = { sun: [-120, 78, 200], k: 0.72 };    // low sun behind the camera side: the wolf's face + the village fronts glow
export const BACK = { sun: [70, 62, -220] };      // low sun behind the mountains: backlit wolf, long shadows toward the camera
export const SIDE = { sun: [-220, 72, 50] };      // low west sun: side light (default for action)
export const world = (S, cam, o = {}) => { const E = raven54(S, { ...SIDE, ...o }); cam.far = 1800; cam.updateProjectionMatrix(); return E; };
export const HERO = RF54.hero, W0 = [4, 0, -30], WS = 5;
export const OC = [0xff4a4a, 0x4a90ff, 0xffd23a, 0x3ad26a];   // A red, B blue, C yellow, D green
export const RED = 0xff5a3a, BLUE = 0x4ab8ff, GOLD = 0xffd23a, GREEN = 0x5aff8a, GHOST = 0xffa800;

// ---- the frost wolf: pose algebra (numbers; `legs` = 4 × [swing, knee]) ----
const L4 = (l) => [0, 1, 2, 3].map(i => { const v = (l || [])[i] || 0; return Array.isArray(v) ? [v[0] || 0, v[1] || 0] : [v, 0]; });
export const wmix = (a, b, k) => { const o = {}; for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) { if (key === 'legs') { const A = L4(a.legs), B = L4(b.legs); o.legs = A.map((v, i) => [v[0] + (B[i][0] - v[0]) * k, v[1] + (B[i][1] - v[1]) * k]); } else { const x = a[key] ?? (key === 'mood' ? 0.6 : 0), y = b[key] ?? (key === 'mood' ? 0.6 : 0); o[key] = x + (y - x) * k; } } return o; };
export const wadd = (...ps_) => { const o = {}; for (const p of ps_) for (const key in p) { if (key === 'legs') { const A = L4(o.legs), B = L4(p.legs); o.legs = A.map((v, i) => [v[0] + B[i][0], v[1] + B[i][1]]); } else o[key] = (o[key] || 0) + p[key]; } return o; };
export const wtrack = (keys, t, fn = x => x * x * (3 - 2 * x)) => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 0; i < keys.length - 1; i++) { const [t0, a] = keys[i], [t1, b] = keys[i + 1]; if (t <= t1) return wmix(a, b, fn((t - t0) / (t1 - t0))); } return keys[keys.length - 1][1]; };
export const WP = {
  stand: { mood: 0.8 },
  loom: { neck: -16, nod: 26, mood: 1, jaw: 0.12 },                       // head lowered toward someone small in front
  roar: { neck: 6, nod: -4, jaw: 1, mood: 1.3, lean: 3, ear: 0.3 },
  snarl: { neck: -20, nod: 24, jaw: 0.55, mood: 1.4, ear: 0.4, crouch: 0.25 },
  sniff: { neck: -50, nod: 30, mood: 0.3, crouch: 0.35 },
  laugh: { neck: 16, nod: -22, jaw: 0.7, mood: -0.3, lean: 6 },
  leap: { lean: 16, neck: -18, nod: 8, jaw: 0.9, mood: 1.3, tail: 14, legs: [[70, 20], [60, 25], [-62, 20], [-52, 10]] },
  scared: { mood: -1, ear: 1, tail: -80, crouch: 0.3, neck: -6, nod: 4, jaw: 0.35, cry: 0.6 },
  curious: { neck: -6, nod: 16, mood: -0.1, htilt: 16 },
  sit: { lean: 26, neck: -22, nod: 10, mood: -0.5, tail: -10, legs: [[-26, 0], [-26, 0], [70, -50], [70, -50]], y: -0.55 },
};
export const widle = (t, k = 1) => ({ nod: Math.sin(t * 1.1) * 2.5 * k, hturn: Math.sin(t * 0.7) * 5 * k, wag: Math.sin(t * 1.6) * 10 * k, bob: Math.sin(t * 1.5) * 0.03 * k });
export const wolf = (S, pos = W0, ry = 0, o = {}) => { const W = wolf54(S, { s: WS, ...o }); W.g.position.set(...pos); W.g.rotation.y = ry * D; return W; };
export const wset = (W, t, ...poses) => { W.pose(wadd(...poses, widle(t))); W.update(t); };
// goats: a list of goats; G.forEach(g => g.pose({...}))
export const herd = (S, n, seed = 0, s = 1) => [...Array(n)].map((_, i) => goat54(S, { seed: i + seed, s }));
export const gplace = (g, x, y, z, ry) => { g.g.position.set(x, y, z); if (ry !== undefined) g.g.rotation.y = ry * D; };
