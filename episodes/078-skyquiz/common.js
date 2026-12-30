// Episode 078 (quiz: What Sky Hero Would You Be?) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS, idle, run, walk, highwind78, whale78, H78 } from '../../engine/kit.js';

// YOU, the mail carrier of Highwind (second person; a teen): light skin, freckles, an auburn swoop under flying goggles, a brown leather jacket, a red scarf, a blue mail satchel, boots. No powers. Yet.
export const YOU = { skin: 'light', freckles: true, shirt: 0x9a5a2a, shirtStyle: 'jacket', pants: 0x2a3a5a, pantsStyle: 'plain', hair: 'swoop', hairCol: HAIR_COLORS.auburn,
  outfit: ['goggles', ['scarf', { col: 0xe8402e }], ['satchel', { col: 0x2a5a9a }], 'boots'] };
export const youUnlock = (col) => ({ ...YOU, outfit: ['goggles', ['scarf', { col }], ['cape', { col }], ['satchel', { col: 0x2a5a9a }], ['wristband', { col }], 'boots'] });
// TIBBY (scale 0.62): the littlest kid on the island — ginger pigtails, freckles, a yellow raincoat, red boots; she fishes for clouds off the pier.
export const TIBBY = { skin: 'pale', rosy: true, freckles: true, shirt: 0xffd23a, shirtStyle: 'hoodie', pants: 0x2a8a9a, pantsStyle: 'plain', hair: 'pigtails', hairCol: HAIR_COLORS.ginger, outfit: [['boots', { col: 0xd8302a }]] };
const TC = [0x3a7ac8, 0xe8a030, 0x4a9a5a, 0x8a5ab8, 0xd8483a, 0x2a8a9a, 0xf0e0c0, 0xe86a9a], SK = ['tan', 'brown', 'light', 'pale', 'brown'], HS = ['crew', 'bob', 'bun', 'afro', 'long', 'slick', 'braids', 'buzz'], HC = ['black', 'brown', 'blonde', 'darkbrown', 'gray', 'auburn', 'black', 'saltpepper'], BD = [{}, { beard: 'full' }, {}, { beard: 'mustache' }, {}];
export const FOLK = (i) => ({ skin: SK[i % 5], shirt: TC[i % 8], shirtStyle: ['sweater', 'jacket', 'plaid', 'shirt'][i % 4], pants: TC[(i + 3) % 8], pantsStyle: 'plain', hair: HS[i % 8], hairCol: HAIR_COLORS[HC[i % 8]], ...BD[i % 5], ...(i % 8 === 4 ? { wrinkles: true } : {}),
  outfit: [['scarf', { col: TC[(i + 5) % 8] }], ...(i % 3 === 0 ? [['cap', { col: TC[(i + 2) % 8] }]] : i % 3 === 1 ? ['goggles'] : []), 'boots'] });
// SIR GUST, the island's sky knight (one-line gag): shining armour, a plumed helm, a sky-blue cape, a walrus moustache
export const KNIGHT = { skin: 'tan', shirt: 0xb8bcc8, shirtStyle: 'knight', pants: 0x3a4a6a, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.blonde, beard: 'walrus', beardCol: 0xe8c860, outfit: [['knighthelm', { plume: 0x3a9aff }], 'armor', ['cape', { col: 0x3a9aff }], 'boots', 'gloves'] };
export const CAST = { 'You': YOU, 'You (unlocked)': youUnlock(0x4a90ff), 'Tibby': TIBBY, 'Sir Gust': KNIGHT, 'Islander 1': FOLK(1), 'Islander 2': FOLK(2), 'Islander 4': FOLK(4), 'Islander 6': FOLK(6) };

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const you = (S, face, pos, ry = 0, o = {}) => mk(S, o.unlock ? youUnlock(o.unlock) : YOU, o.name || 'you', face, pos, ry, 1);
export const PS = 0.62;
export const tibby = (S, face = 'happy', pos = H78.tibby, ry = H78.tibbyRy) => mk(S, TIBBY, 'tibby', face, pos, ry, PS);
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
// falling: arms and legs flailing
export const flail = (t, k = 1) => ({ rUp: 120 + Math.sin(t * 19) * 30 * k, lUp: 120 + Math.cos(t * 17) * 30 * k, rLeg: Math.sin(t * 15) * 40 * k, lLeg: -Math.sin(t * 15) * 40 * k, lean: -10, nod: -14 });
// climbing a ladder: alternate hands and feet
export const climb = (t, sp_ = 7) => { const s = Math.sin(t * sp_); return { rFwd: 120 + s * 40, lFwd: 120 - s * 40, rLeg: 40 - s * 34, lLeg: 40 + s * 34, lean: 4, nod: -20, bob: Math.abs(Math.cos(t * sp_)) * 0.12 }; };
// YOU, puffed up round as a balloon: a jacket-coloured ball round the torso, the head riding on top, hands and boots poking out. inflate(A) → (k 0..1)
export const inflate = (A, col = 0x9a5a2a) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshStandardMaterial({ color: col, roughness: 0.75 })); m.castShadow = true; m.position.y = 1; A.body.add(m); const band = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 6, 40), new THREE.MeshStandardMaterial({ color: 0x6a3a1a })); band.rotation.y = Math.PI / 2; m.add(band);
  return (k) => { m.visible = k > 0.02; const r = 0.6 + k * 2.3; m.scale.set(r, r * 0.96, r); A.neck.position.y = 2 + k * 1.9; }; };
export const PUFFP = { rUp: 84, lUp: 84, rLegOut: 34, lLegOut: 34 };

// ---- THE SKY WHALE ----
const WDEF = { jaw: 0.05, lid: 0, brow: 0.3, lx: 0, ly: 0, fin: 0, tail: 1, pitch: 0, yaw: 0, roll: 0, puff: 0 };
export const wl = (a, b, k) => { const o = {}; for (const key in WDEF) { const x = a[key] ?? WDEF[key], y = b[key] ?? WDEF[key]; o[key] = x + (y - x) * k; } return o; };
const wkf = (fn) => (keys, t) => { if (t <= keys[0][0]) return { ...WDEF, ...keys[0][1] }; for (let i = 0; i < keys.length - 1; i++) { const [t0, a] = keys[i], [t1, b] = keys[i + 1]; if (t <= t1) return wl(a, b, fn((t - t0) / (t1 - t0))); } return { ...WDEF, ...keys[keys.length - 1][1] }; };
export const wsp = wkf(x => x * x * (3 - 2 * x)), whp = wkf(backOut);
export const WP = { calm: { jaw: 0.05, brow: 0.2 }, hungry: { jaw: 0.4, brow: 0.8, pitch: 4 }, roar: { jaw: 1, brow: 1, pitch: -6 }, mad: { jaw: 0.22, brow: 1, pitch: 6 }, ouch: { jaw: 0.3, brow: -0.9, lid: 1, pitch: -8 }, huh: { jaw: 0.08, brow: -0.5, roll: 12 },
  laugh: { jaw: 0.85, lid: 1, brow: -0.7, pitch: -10 }, cry: { jaw: 0.5, brow: -1, pitch: 8 }, gulp: { jaw: 0, brow: -0.3 }, snort: { jaw: 0.12, brow: -0.6, lid: 1, pitch: -4 }, round: { jaw: 0.02, brow: -1, puff: 1 } };
// whale(S, pos, ry, s) → W.U(t, ...poses) (later poses override earlier keys; a slow bob + fin and tail strokes on top), W.at(x, y, z, ry)
export const whale = (S, pos = H78.whale, ry = 0, s = 1) => { const W = whale78(S, { s }); W.base = [...pos]; W.at = (x, y, z, r) => { W.base = [x, y, z]; W.g.position.set(x, y, z); if (r !== undefined) W.g.rotation.y = r * D; }; W.at(pos[0], pos[1], pos[2], ry);
  W.U = (t, ...poses) => { const p = { ...WDEF, ...WP.calm, ...poses.reduce((a, b) => ({ ...a, ...b }), {}) }; W.g.position.y = W.base[1] + Math.sin(t * 1.1) * 0.7 * (1 - p.puff * 0.5); W.pose({ ...p, t, look: [p.lx, p.ly] }); }; return W; };
export const wv = (W, name, ...a) => v3a(W[name](...a));

// ---- the world ----
export const FRONT = { sun: [-120, 74, 200], k: 0.85 };   // low sun behind the camera side: faces + fronts glow
export const BACK = { sun: [90, 46, -220] };              // low sun behind the whale: backlit, long shadows toward the camera
export const SIDE = { sun: [-220, 66, 70] };              // low west sun: side light (default for action)
export const HERO = H78.hero, WH = H78.whale, TIB = H78.tibby, TRY = H78.tibbyRy, CART = H78.cart, MILL = H78.mill, BAL = H78.balloon, QUILL = H78.quill, LAD = H78.ladder;
export const world = (S, cam, o = {}) => { const E = highwind78(S, { ...SIDE, ...o }); cam.far = 3200; cam.updateProjectionMatrix(); E.U = (t) => E.update(t); return E; };
export const OC = [0xff4a4a, 0x4a90ff, 0xffd23a, 0x3ad26a];   // A red, B blue, C yellow, D green
export const RED = 0xff5a3a, BLUE = 0x6ab0ff, GOLD = 0xffd23a, GREEN = 0x5aff8a;
