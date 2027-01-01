// Episode 082 (quiz: What Fairy Would You Be?) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS, idle, run, walk, hollow82, toad82, wings82, H82 } from '../../engine/kit.js';

// YOU, the dewdrop polisher of Dewdrop Hollow (second person; a teen fairy): brown skin, feathered dark hair under a gold headband, a leaf-green tunic, a cream apron, small pale wings. No powers. Yet.
export const YOU = { skin: 'brown', shirt: 0x5aa84a, shirtStyle: 'plain', pants: 0x7a5a34, pantsStyle: 'plain', hair: 'feathered', hairCol: HAIR_COLORS.darkbrown, outfit: [['headband', { col: 0xffd23a }], ['apron', { col: 0xf2e6cc }], 'belt', 'boots'], wing: [0xe6f6ff, 0.8, 0.3] };
export const youUnlock = (col) => ({ ...YOU, outfit: [['headband', { col }], ['scarf', { col }], ['wristband', { col }], 'belt', 'boots'], wing: [col, 1.25, 1.1] });
// PIM (scale 0.6): the littlest fairy in the village — blonde puffs under an acorn-cap hat, rosy, freckles, a pink petal jumper, tiny pink wings; she chases ladybugs.
export const PIM = { skin: 'light', rosy: true, freckles: true, shirt: 0xff8ab0, shirtStyle: 'sweater', pants: 0xf6ecd8, pantsStyle: 'plain', hair: 'puffs', hairCol: HAIR_COLORS.blonde, outfit: [['beanie', { col: 0x8a5a2a, hair: true }], ['boots', { col: 0x8a5a2a }]], wing: [0xffc8e0, 0.75, 0.4] };
const TC = [0xe86a9a, 0xf0a030, 0x8a5ab8, 0x3a9ac8, 0xf2d84a, 0xd8483a, 0x4aa89a, 0xf6f0e0], SK = ['tan', 'light', 'brown', 'pale', 'brown'], HS = ['bob', 'crew', 'bun', 'afro', 'long', 'slick', 'braids', 'ponytail'], HC = ['auburn', 'black', 'blonde', 'darkbrown', 'gray', 'ginger', 'black', 'brown'], BD = [{}, { beard: 'goatee' }, {}, { beard: 'mustache' }, {}], WC = [0xffd0e8, 0xd8f0ff, 0xfff0b0, 0xd8ffd8, 0xe8d8ff];
export const FOLK = (i) => ({ skin: SK[i % 5], shirt: TC[i % 8], shirtStyle: ['sweater', 'shirt', 'plain', 'vest'][i % 3], pants: TC[(i + 3) % 8], pantsStyle: 'plain', hair: HS[i % 8], hairCol: HAIR_COLORS[HC[i % 8]], ...BD[i % 5], ...(i % 8 === 4 ? { wrinkles: true } : {}),
  outfit: [...(i % 3 === 0 ? [['scarf', { col: TC[(i + 5) % 8] }]] : i % 3 === 1 ? [['headband', { col: TC[(i + 2) % 8] }]] : ['belt']), 'boots'], wing: [WC[i % 5], 0.9, 0.35] });
// CAPTAIN THISTLE of the fairy guard (one-line gag): a plumed helm, polished armour, a thorn spear, big lilac wings, a pointy goatee
export const GUARD = { skin: 'tan', shirt: 0x6a4a9a, shirtStyle: 'knight', pants: 0x3a2a5a, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.black, beard: 'goatee', outfit: [['knighthelm', { plume: 0xd84a9a }], 'armor', 'boots', 'gloves'], wing: [0xd8c0ff, 1.3, 0.6] };
export const CAST = { 'You': YOU, 'You (unlocked)': youUnlock(0x4a90ff), 'Pim': PIM, 'Captain Thistle': GUARD, 'Fairy 1': FOLK(1), 'Fairy 2': FOLK(2), 'Fairy 4': FOLK(4), 'Fairy 6': FOLK(6) };

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const { wing, ...p } = o; const A = add(S, makeAvatar({ ...p, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; if (wing) A.flap = wings82(A, ...wing); else A.flap = () => {}; return A; };
export const you = (S, face, pos, ry = 0, o = {}) => mk(S, o.unlock ? youUnlock(o.unlock) : YOU, o.name || 'you', face, pos, ry, 1);
export const PS = 0.6;
export const pim = (S, face = 'happy', pos = H82.pim, ry = 90) => mk(S, PIM, 'pim', face, pos, ry, PS);
export const folk = (S, i, face, pos, ry = 0, sc = 1) => mk(S, FOLK(i), 'folk' + i, face, pos, ry, sc);

export const ps = (...a) => a.reduce((x, y) => addPose(x, y), {});
export const clamp01 = x => Math.max(0, Math.min(1, x));
export const ramp = (t, a, b) => clamp01((t - a) / (b - a));
export const sm = (t, a, b) => { const x = ramp(t, a, b); return x * x * (3 - 2 * x); };
export const lerp = (a, b, k) => a + (b - a) * k;
export const lv = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
export const lp = (a, b, k) => { const o = {}; for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) o[key] = (a[key] || 0) + ((b[key] || 0) - (a[key] || 0)) * k; return o; };
export const place = (A, x, y, z, ry) => { A.root.position.set(x, y, z); if (ry !== undefined) A.root.rotation.y = ry * D; };
export function faceCam(cam, p, h, ry, { dist = 6.8, lens = 34, side = 0.8, up = 0.2, push = 0.8, look = -0.3 } = {}) {
  dist *= 1.16; const fx = Math.sin(ry * D), fz = Math.cos(ry * D), rx = fz, rz = -fx; const at = d => [h[0] + fx * d + rx * side, h[1] + up, h[2] + fz * d + rz * side];
  camPath(cam, p, at(dist), at(dist - push), [h[0], h[1] + look, h[2]], [h[0], h[1] + look + 0.02, h[2]], lens); }
export const hd = (A, y = 0) => { const v = new THREE.Vector3(); A.root.updateMatrixWorld(true); A.headMesh.getWorldPosition(v); return [v.x, v.y + y, v.z]; };
export const allow = (S, ...pairs) => { S.userData.allowContact = [...(S.userData.allowContact || []), ...pairs]; };
const backOut = t => { if (t <= 0) return 0; if (t >= 1) return 1; const c = 1.7, u = t - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
const kf = (fn) => (keys, t) => { if (t <= keys[0][0]) return keys[0][1]; for (let i = 0; i < keys.length - 1; i++) { const [t0, a] = keys[i], [t1, b] = keys[i + 1]; if (t <= t1) return lp(a, b, fn((t - t0) / (t1 - t0))); } return keys[keys.length - 1][1]; };
export const hp = kf(backOut), sp = kf(x => x * x * (3 - 2 * x));
export const shake = (cam, t, t0, k = 1, len = 0.7) => { const u = t - t0; if (u < 0 || u > len) return; const a = Math.exp(-u * 6 * 0.7 / len) * 0.25 * k; cam.position.x += Math.sin(u * 60) * a; cam.position.y += Math.sin(u * 47 + 1) * a; };
export const rumble = (cam, t, k = 1) => { cam.position.x += Math.sin(t * 53) * 0.05 * k; cam.position.y += Math.sin(t * 41 + 1) * 0.06 * k; };
export const face = (A, t, keys) => { let f = keys[0][1]; for (const [t0, n] of keys) if (t >= t0) f = n; if (A._f !== f) { A.setFace(f); A._f = f; } };
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const C = camPath;
export const trem = (t, k = 1) => ({ tilt: Math.sin(t * 31) * 1.6 * k, bob: Math.sin(t * 37) * 0.02 * k, rUp: 6 + Math.sin(t * 29) * 2 * k, lUp: 6 + Math.cos(t * 33) * 2 * k });
export const flee = (t, sp_ = 1.7) => { const r = run(t, sp_, 46); return { ...r, rUp: 118 + Math.sin(t * 17) * 22, lUp: 118 + Math.cos(t * 15) * 22, rFwd: 0, lFwd: 0 }; };
export const inHand = (g, A, dy = 0, side = 'R') => { const p = pinky(A, side); g.position.set(p.x, p.y + dy, p.z); return p; };
export const v3a = (v) => [v.x, v.y, v.z];
export const flail = (t, k = 1) => ({ rUp: 120 + Math.sin(t * 19) * 30 * k, lUp: 120 + Math.cos(t * 17) * 30 * k, rLeg: Math.sin(t * 15) * 40 * k, lLeg: -Math.sin(t * 15) * 40 * k, lean: -10, nod: -14 });
// crouched small (hiding): root y ≈ −1.1 with this pose
export const CROUCH = { rLeg: 82, lLeg: 82, lean: 24, nod: -14, rUp: 10, lUp: 10, rFwd: 40, lFwd: 40 };

// ---- THE GIANT TOAD ----
const TDEF = { jaw: 0.04, lid: 0, brow: 0.2, lx: 0, ly: 0, throat: 0, squash: 0, pitch: 0, yaw: 0, roll: 0, kick: 0, reach: 0, pink: 0, blush: 0 };
export const tl = (a, b, k) => { const o = {}; for (const key in TDEF) { const x = a[key] ?? TDEF[key], y = b[key] ?? TDEF[key]; o[key] = x + (y - x) * k; } return o; };
const tkf = (fn) => (keys, t) => { if (t <= keys[0][0]) return { ...TDEF, ...keys[0][1] }; for (let i = 0; i < keys.length - 1; i++) { const [t0, a] = keys[i], [t1, b] = keys[i + 1]; if (t <= t1) return tl(a, b, fn((t - t0) / (t1 - t0))); } return { ...TDEF, ...keys[keys.length - 1][1] }; };
export const tsp = tkf(x => x * x * (3 - 2 * x)), thp = tkf(backOut);
export const TP = { calm: { jaw: 0.04, brow: 0.15 }, hungry: { jaw: 0.3, brow: 0.8, ly: -0.5, throat: 0.3 }, roar: { jaw: 1, brow: 1, pitch: -8 }, mad: { jaw: 0.12, brow: 1, pitch: 5, throat: 0.6 }, ouch: { jaw: 0.25, brow: -0.9, lid: 0.9, pitch: -8, squash: 0.2 }, huh: { jaw: 0.06, brow: -0.5, roll: 8 },
  love: { jaw: 0.1, brow: -0.8, lid: 0.45, pink: 1, blush: 1, throat: 0.5, roll: -6 }, sorry: { jaw: 0.02, brow: -1, ly: -0.6, pitch: 6 }, gulp: { jaw: 0, brow: -0.3, throat: 0.8 }, wide: { jaw: 0.95, brow: 0.6, pitch: -4 }, shock: { jaw: 0.5, brow: -1, pitch: -6 } };
// toad(S, pos, ry, s) → W.U(t, ...poses) (later poses override earlier keys; breathing + a throat flutter on top), W.at(x, y, z, ry)
export const toad = (S, pos = H82.toad, ry = 0, s = 1) => { const W = toad82(S, { s }); W.at = (x, y, z, r) => { W.g.position.set(x, y, z); if (r !== undefined) W.g.rotation.y = r * D; }; W.at(pos[0], pos[1], pos[2], ry);
  W.U = (t, ...poses) => { const p = { ...TDEF, ...TP.calm, ...poses.reduce((a, b) => ({ ...a, ...b }), {}) }; W.pose({ ...p, t, look: [p.lx, p.ly] }); }; return W; };
export const wv = (W, name, ...a) => v3a(W[name](...a));
// one hop from a to b (ground points [x, z]) starting at t0, lasting T, h high: crouch → stretch in the air → squash on landing. Moves the toad and returns the pose to merge.
export const hop = (W, t, t0, T, a, b, h = 12) => { const u = clamp01((t - t0) / T); const x = lerp(a[0], b[0], u), z = lerp(a[1], b[1], u); const y = Math.sin(u * Math.PI) * h; W.g.position.set(x, y, z);
  if (t < t0) { const c = sm(t, t0 - 0.28, t0); return { squash: 0.5 * c, pitch: 4 * c }; } if (u < 1) return { squash: -0.28 * Math.sin(u * Math.PI), kick: Math.sin(u * Math.PI), reach: u, pitch: lerp(-20, 16, u) }; const v = t - t0 - T; return { squash: 0.55 * Math.exp(-v * 5) * Math.cos(v * 13), reach: Math.exp(-v * 6) * 0.5 }; };
// several hops in a row: hops(W, t, [[t0, T, a, b, h], …]) → the pose of the current one
export const hops = (W, t, list) => { let cur = list[0]; for (const l of list) if (t >= l[0] - 0.28) cur = l; return hop(W, t, ...cur); };
// the tongue from the mouth to a world point `to` (k 0..1 = how far it has shot out), with a sag
export const lick = (W, to, k, sag = 2, tipR = 1.5) => { if (k <= 0.01) { W.tongue(null); return null; } const m = wv(W, 'mouth'); const e = lv(m, to, k); const mid = lv(m, e, 0.5); mid[1] -= sag * Math.sin(k * Math.PI * 0.5) * 0.6 + sag * 0.4; W.tongue([m, mid, e], 0.9, tipR); return e; };

// ---- the world ----
export const FRONT = { sun: [-120, 96, 200], k: 0.85 };   // low sun behind the camera side: faces + fronts glow
export const BACK = { sun: [90, 64, -220] };              // low sun behind the toad: backlit, long shadows toward the camera
export const SIDE = { sun: [-220, 84, 70] };              // low west sun: side light (default for action)
export const HERO = H82.hero, TD = H82.toad, PIMP = H82.pim, WORK = H82.work, ACORNS = H82.acorns, HIVE = H82.hive, SHROOM = H82.shroom, POST = H82.post;
export const world = (S, cam, o = {}) => { const E = hollow82(S, { ...SIDE, ...o }); cam.far = 2400; cam.updateProjectionMatrix(); E.U = (t) => E.update(t); return E; };
export const OC = [0xff4a4a, 0x4a90ff, 0xffd23a, 0x3ad26a];   // A red, B blue, C yellow, D green
export const PINK = 0xff5a9a, BLUE = 0x6ab8ff, GOLD = 0xffc21e, GREEN = 0x5aff8a;
