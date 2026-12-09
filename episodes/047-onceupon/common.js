// Episode 047 (I Wished for a Bigger Place) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, idle, HAIR_COLORS, onceUpon47, studio47, hall47, catDragon47, hamster47, wand47, O47 } from '../../engine/kit.js';

// Rudy (narrator), 32: tan, dark-brown curly mop + stubble, round glasses, mustard hoodie, olive jeans, red sneakers.
export const RUDY = { skin: 'tan', shirt: 0xe8a830, shirtStyle: 'hoodie', pants: 0x5a6a3a, pantsStyle: 'jeans', hair: 'curlymop', hairCol: HAIR_COLORS.darkbrown, beard: 'stubble', beardCol: HAIR_COLORS.darkbrown, outfit: ['glasses', ['boots', { col: 0xc83a2a }]] };
// Rudy in armor: the same face in an open knight helm with a red plume, plate armor, gauntlets.
export const RUDY_K = { ...RUDY, shirt: 0xb8bcc8, shirtStyle: 'knight', pants: 0x9a9ea8, pantsStyle: 'plain', outfit: ['glasses', ['knighthelm', { col: 0xc8ccd8, plume: 0xd83a3a }], 'armor', ['gloves', { col: 0x9a9ea8 }], ['boots', { col: 0x8a8e98 }]] };
// The fairy godmother, 902: pale, white bun, wrinkles, big glasses, lavender sweater, purple skirt, lilac cape, pink sash, a wand.
export const GM = { skin: 'pale', shirt: 0xa88ae0, shirtStyle: 'sweater', pants: 0x6a4aa8, pantsStyle: 'plain', hair: 'bun', hairCol: HAIR_COLORS.white, wrinkles: true, outfit: ['glasses', ['cape', { col: 0x8a6ad8 }], ['sash', { col: 0xf4a0d0 }], ['boots', { col: 0x4a2a6a }]] };
// Mayor Hattie: brown skin, salt-and-pepper afro, red blazer, navy trousers, gold MAYOR sash + badge, a hamster on her shoulder.
export const HAT = { skin: 0x7a4a2a, shirt: 0xc8283a, shirtStyle: 'blazer', pants: 0x2a2a44, pantsStyle: 'plain', hair: 'afro', hairCol: HAIR_COLORS.saltpepper, outfit: [['sash', { col: 0xe0b040 }], ['badge', { col: 0xe0b040 }], ['boots', { col: 0x2a1a1a }]] };
// Kiki, 17, prom night: light skin, blonde long waves, teal gown, silver circlet.
export const KIKI = { skin: 'light', shirt: 0x3ac0b0, shirtStyle: 'shirt', pants: 0x2aa89a, pantsStyle: 'plain', hair: 'longwaves', hairCol: HAIR_COLORS.blonde, outfit: [['circlet', { col: 0xd8dce8, gem: 0x7af0ff }]] };
// The mailman: brown skin, black crew cut + mustache, blue uniform, cap, satchel.
export const MAIL = { skin: 'brown', shirt: 0x3a5a9a, shirtStyle: 'uniform', pants: 0x2a3a5a, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.black, beard: 'mustache', beardCol: HAIR_COLORS.black, outfit: [['cap', { col: 0x2a3a6a }], ['satchel', { col: 0x8a5a2a }]] };
// The baker: yellow skin, grey walrus mustache, chef hat, white shirt + apron.
export const BAKER = { skin: 'yellow', shirt: 0xf4f0e8, shirtStyle: 'shirt', pants: 0x4a4a52, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.gray, beard: 'walrus', beardCol: HAIR_COLORS.gray, wrinkles: true, outfit: ['chefhat', ['apron', { col: 0xffffff }]] };
export const TOWN = [
  { skin: 'light', shirt: 0x4a8ad8, shirtStyle: 'plaid', pants: 0x3a3a44, pantsStyle: 'jeans', hair: 'receding', hairCol: HAIR_COLORS.brown, beard: 'full' },
  { skin: 'brown', shirt: 0xf2d040, shirtStyle: 'tee', pants: 0x2a4a6a, pantsStyle: 'jeans', hair: 'puffs', hairCol: HAIR_COLORS.black },
  { skin: 'yellow', shirt: 0x5ab070, shirtStyle: 'sweater', pants: 0x5a4a3a, pantsStyle: 'plain', hair: 'slick', hairCol: HAIR_COLORS.black },
  { skin: 'pale', shirt: 0xe86a8a, shirtStyle: 'stripes', pants: 0x3a3a5a, pantsStyle: 'plain', hair: 'ponytail', hairCol: HAIR_COLORS.ginger, freckles: true },
  { skin: 0x5a3a24, shirt: 0xf4f0e8, shirtStyle: 'shirt', pants: 0x6a5a4a, pantsStyle: 'plain', hair: 'perm', hairCol: HAIR_COLORS.silver, wrinkles: true },
  { skin: 'tan', shirt: 0x8a4ac8, shirtStyle: 'hoodie', pants: 0x2a2a30, pantsStyle: 'jeans', hair: 'spikes', hairCol: HAIR_COLORS.black },
  { skin: 'light', shirt: 0xd86a3a, shirtStyle: 'jacket', pants: 0x3a4a3a, pantsStyle: 'jeans', hair: 'bob', hairCol: HAIR_COLORS.platinum },
  { skin: 0x8a5a3a, shirt: 0x2a8a8a, shirtStyle: 'plain', pants: 0x2a2a34, pantsStyle: 'plain', hair: 'buzz', hairCol: HAIR_COLORS.black, beard: 'goatee' },
];
export const CAST = { Rudy: RUDY, 'Rudy (armor)': RUDY_K, 'Fairy godmother': GM, 'Mayor Hattie': HAT, Kiki: KIKI, Mailman: MAIL, Baker: BAKER, 'Town 1': TOWN[0], 'Town 2': TOWN[1], 'Town 3': TOWN[3] };

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const rudy = (S, f, pos, ry = 0, knight = false) => mk(S, knight ? RUDY_K : RUDY, 'rudy', f, pos, ry);
export const gm = (S, f, pos, ry = 0) => { const A = mk(S, GM, 'godmother', f, pos, ry); A.wand = wand47(S); return A; };
export const hattie = (S, f, pos, ry = 0) => { const A = mk(S, HAT, 'hattie', f, pos, ry); const h = hamster47(S); A.root.add(h.g); h.g.position.set(-1.25, 4.05, 0.05); A.ham = h; return A; };
export const townie = (S, i, pos, ry = 0, f = 'happy') => mk(S, TOWN[i % TOWN.length], 'town' + i, f, pos, ry);
export const crowd = (S, n, cx, cz, { r = 10, ry = 180, f = 'happy', seed = 0, rows = 3, gap = 4.6 } = {}) => { const out = []; for (let i = 0; i < n; i++) { const row = i % rows, col = Math.floor(i / rows); const per = Math.ceil(n / rows); const x = cx + (col - (per - 1) / 2) * gap + (row % 2) * gap / 2, z = cz + row * 4.2 * (ry === 180 ? -1 : 1);
  out.push(townie(S, i + seed, [x, 0, z], ry + ((i * 37) % 30) - 15, f)); } return out; };
export const pickles = (S, o = {}) => catDragon47(S, { s: 0.85, ...o });
export const kitty = (S, o = {}) => catDragon47(S, { s: 0.12, wings: false, name: 'kitty', ...o });

export const ps = (...a) => a.reduce((x, y) => addPose(x, y), {});
export const clamp01 = x => Math.max(0, Math.min(1, x));
export const ramp = (t, a, b) => clamp01((t - a) / (b - a));
export const sm = (t, a, b) => { const x = ramp(t, a, b); return x * x * (3 - 2 * x); };
export const lerp = (a, b, k) => a + (b - a) * k;
export const lerp3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
export const headOf = (A) => { A.root.updateMatrixWorld(true); return A.headMesh.getWorldPosition(new THREE.Vector3()); };
export const place = (A, x, y, z, ry) => { A.root.position.set(x, y, z); if (ry !== undefined) A.root.rotation.y = ry * D; };
export function faceCam(cam, p, h, ry, { dist = 6.8, lens = 34, side = 0.8, up = 0.2, push = 0.8, look = -0.3 } = {}) {
  dist *= 1.16; const fx = Math.sin(ry * D), fz = Math.cos(ry * D), rx = fz, rz = -fx; const at = d => [h[0] + fx * d + rx * side, h[1] + up, h[2] + fz * d + rz * side];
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
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const hold = (obj, A, side = 'R', dy = -0.75, dx = 0, dz = 0) => { const p = pinky(A, side); obj.position.set(p.x + dx, p.y + dy, p.z + dz); };
// lying on the back (face up, head toward -z of the root's yaw): y = mattress top + 0.45
export const lie = (A, x, y, z, ry = 0) => { A.root.position.set(x, y, z); A.root.rotation.set(-Math.PI / 2, 0, 0); A.root.rotation.order = 'YXZ'; A.root.rotation.y = ry * D; if (A.blob) A.blob.visible = false; };
// armor clank-walk: stiff legs, arms out
export const CLANK = (t, k = 1) => { const s = Math.sin(t * 6); return { rLeg: s * 18 * k, lLeg: -s * 18 * k, rUp: 22, lUp: 22, rFwd: -s * 8, lFwd: s * 8, bodyTilt: s * 4 * k, bob: Math.abs(s) * 0.12 * k }; };

// ---- the worlds ----
export const TOWNW = (S, cam, o = {}) => { const E = onceUpon47(S, o); cam.far = 2400; cam.updateProjectionMatrix(); return E; };
export const STU = (S, cam, o = {}) => { const E = studio47(S, o); cam.far = 200; cam.updateProjectionMatrix(); S.userData.creep = 0; return E; };
export const HALL = (S, cam, o = {}) => { const E = hall47(S, o); cam.far = 400; cam.updateProjectionMatrix(); S.userData.creep = 0.5; return E; };
export const TT = O47.top, TX = O47.tower[0], TZ = O47.tower[1];
export const BX = O47.booth[0], BZ = O47.booth[1];
