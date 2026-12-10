// Episode 050 (Don't Eat the Soup) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, idle, HAIR_COLORS, callback50, diner50, yacht50, field50, C50 } from '../../engine/kit.js';

// Gil (narrator), 39: tan, swept-back dark hair, mustache, red plaid shirt, olive vest, khaki trousers, brown boots.
export const GIL = { skin: 'tan', shirt: 0xc8483a, shirtStyle: 'plaid', pants: 0x8a7a5a, pantsStyle: 'plain', hair: 'slickback', hairCol: HAIR_COLORS.darkbrown, beard: 'mustache', beardCol: HAIR_COLORS.darkbrown, outfit: [['vest', { col: 0x4a5a3a }], ['boots', { col: 0x5a3a22 }]] };
// Gil at nineteen: same hair, no mustache, rosy, green hoodie, jeans, white sneakers.
export const GIL19 = { skin: 'tan', shirt: 0x3aa060, shirtStyle: 'hoodie', pants: 0x3a4a6a, pantsStyle: 'jeans', hair: 'slickback', hairCol: HAIR_COLORS.darkbrown, rosy: true, outfit: [['boots', { col: 0xf2f2f2 }]] };
export const GIL_BOMB = { ...GIL, outfit: [['helmet', { col: 0x4a5a3a, visor: true }], ['vest', { col: 0x2a2c30 }], ['gloves', { col: 0x2a2c30 }], ['boots', { col: 0x2a2c30 }]] };
export const GIL_HELM = { ...GIL, outfit: [['helmet', { col: 0xf2c420 }], ['vest', { col: 0x4a5a3a }], ['boots', { col: 0x5a3a22 }]] };
export const GIL_WED = { ...GIL, shirt: 0x2a2c34, shirtStyle: 'blazer', pants: 0x2a2c34, outfit: [['bowtie', { col: 0xc8281c }], ['boots', { col: 0x1a1a1a }]] };
// Marge: brown skin, auburn low bun, teal diner uniform, white apron, red bow.
export const MARGE = { skin: 'brown', shirt: 0x2aa8a0, shirtStyle: 'uniform', pants: 0x2aa8a0, pantsStyle: 'plain', hair: 'lowbun', hairCol: HAIR_COLORS.auburn, rosy: true, outfit: [['apron', { col: 0xffffff }], ['bow', { col: 0xd83a2a }], ['boots', { col: 0xf2f2f2 }]] };
export const MARGE_HELM = { ...MARGE, outfit: [['helmet', { col: 0x3ab8b0 }], ['apron', { col: 0xffffff }], ['boots', { col: 0xf2f2f2 }]] };
export const MARGE_WED = { ...MARGE, shirt: 0xfaf8f2, pants: 0xfaf8f2, outfit: [['bow', { col: 0xffffff }], ['boots', { col: 0xf2f2f2 }]] };
// Mayor Pruitt: pale, balding grey, white walrus mustache, navy blazer, gold sash, top hat.
export const MAYOR = { skin: 'pale', shirt: 0x2a3a6a, shirtStyle: 'blazer', pants: 0x3a3a44, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.gray, beard: 'walrus', beardCol: HAIR_COLORS.white, wrinkles: true, hat: true, hatCol: 0x1a1a20, outfit: [['sash', { col: 0xe0b040 }], ['boots', { col: 0x1a1a1a }]] };
export const MAYOR_BARE = { ...MAYOR, hat: false };
// Betty: yellow skin, white perm, wrinkles, pink sweater, glasses, lilac scarf (rich: sunglasses + gold).
export const BETTY = { skin: 'yellow', shirt: 0xf08ab0, shirtStyle: 'sweater', pants: 0x8a6ab8, pantsStyle: 'plain', hair: 'perm', hairCol: HAIR_COLORS.white, wrinkles: true, outfit: ['glasses', ['scarf', { col: 0xb89ae0 }]] };
export const BETTY_RICH = { ...BETTY, shirt: 0xf4c840, outfit: ['sunglasses', ['scarf', { col: 0xffffff }]] };
// Coach Dale: dark brown skin, buzz cut, goatee, red track jacket, grey trousers, red cap.
export const DALE = { skin: 0x7a4a2a, shirt: 0xd83a2a, shirtStyle: 'jacket', pants: 0x5a5e68, pantsStyle: 'plain', hair: 'buzz', hairCol: HAIR_COLORS.black, beard: 'goatee', beardCol: HAIR_COLORS.black, outfit: [['cap', { col: 0xd83a2a }], ['wristband', { col: 0xffffff }], ['boots', { col: 0xf2f2f2 }]] };
// Mom: light skin, grey bob, wrinkles, lilac sweater, glasses, pink apron.
export const MOM = { skin: 'light', shirt: 0xa88ae0, shirtStyle: 'sweater', pants: 0x5a4a6a, pantsStyle: 'plain', hair: 'bob', hairCol: HAIR_COLORS.gray, wrinkles: true, outfit: ['glasses', ['apron', { col: 0xf4a0c0 }]] };
// Lou the food taster: pale, receding brown hair, full beard, white tee, red bow tie.
export const LOU = { skin: 'pale', shirt: 0xf2f2f2, shirtStyle: 'tee', pants: 0x3a3a44, pantsStyle: 'plain', hair: 'receding', hairCol: HAIR_COLORS.brown, beard: 'full', beardCol: HAIR_COLORS.brown, outfit: [['bowtie', { col: 0xc8281c }]] };
// Sam, Gil + Marge's son, 9: tan, tousled dark hair, freckles, yellow striped tee.
export const SAM = { skin: 'tan', shirt: 0xf2c030, shirtStyle: 'stripes', pants: 0x3a4a6a, pantsStyle: 'jeans', hair: 'tousled', hairCol: HAIR_COLORS.darkbrown, freckles: true, outfit: [['boots', { col: 0xd83a2a }]] };
export const SAM_HELM = { ...SAM, outfit: [['helmet', { col: 0xd83a2a }], ['boots', { col: 0xd83a2a }]] };
export const TOWN = [
  { skin: 'light', shirt: 0x4a8ad8, shirtStyle: 'plaid', pants: 0x3a3a44, pantsStyle: 'jeans', hair: 'receding', hairCol: HAIR_COLORS.brown, beard: 'full' },
  { skin: 'brown', shirt: 0xf2d040, shirtStyle: 'tee', pants: 0x2a4a6a, pantsStyle: 'jeans', hair: 'puffs', hairCol: HAIR_COLORS.black },
  { skin: 'yellow', shirt: 0x5ab070, shirtStyle: 'sweater', pants: 0x5a4a3a, pantsStyle: 'plain', hair: 'slick', hairCol: HAIR_COLORS.black },
  { skin: 'pale', shirt: 0xe86a8a, shirtStyle: 'stripes', pants: 0x3a3a5a, pantsStyle: 'plain', hair: 'ponytail', hairCol: HAIR_COLORS.ginger, freckles: true },
  { skin: 0x5a3a24, shirt: 0xf4f0e8, shirtStyle: 'shirt', pants: 0x6a5a4a, pantsStyle: 'plain', hair: 'afro', hairCol: HAIR_COLORS.silver, wrinkles: true },
  { skin: 'tan', shirt: 0x8a4ac8, shirtStyle: 'hoodie', pants: 0x2a2a30, pantsStyle: 'jeans', hair: 'spiky', hairCol: HAIR_COLORS.black },
  { skin: 'light', shirt: 0xd86a3a, shirtStyle: 'jacket', pants: 0x3a4a3a, pantsStyle: 'jeans', hair: 'long', hairCol: HAIR_COLORS.platinum },
  { skin: 0x8a5a3a, shirt: 0x2a8a8a, shirtStyle: 'plain', pants: 0x2a2a34, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.black, beard: 'stubble' },
  { skin: 'pale', shirt: 0x9ac8e8, shirtStyle: 'shirt', pants: 0x4a4a5a, pantsStyle: 'plain', hair: 'braids', hairCol: HAIR_COLORS.blonde },
  { skin: 'yellow', shirt: 0xe8e0d0, shirtStyle: 'tee', pants: 0x6a3a3a, pantsStyle: 'jeans', hair: 'swoop', hairCol: HAIR_COLORS.brown },
];
export const CAST = { Gil: GIL, 'Gil at 19': GIL19, 'Gil (bomb squad)': GIL_BOMB, Marge: MARGE, 'Mayor Pruitt': MAYOR, Betty: BETTY, 'Betty (rich)': BETTY_RICH, 'Coach Dale': DALE, Mom: MOM, Lou: LOU, Sam: SAM };

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const gil = (S, f, pos, ry = 0, o = GIL) => mk(S, o, 'gil', f, pos, ry);
export const marge = (S, f, pos, ry = 0, o = MARGE) => mk(S, o, 'marge', f, pos, ry);
export const townie = (S, i, pos, ry = 0, f = 'happy', sc = 1) => mk(S, TOWN[i % TOWN.length], 'town' + i, f, pos, ry, sc);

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
export const rumble = (cam, t, k = 1) => { cam.position.x += Math.sin(t * 53) * 0.06 * k; cam.position.y += Math.sin(t * 41 + 1) * 0.07 * k; };
export const look = (l, k = 0.45) => ({ turn: l.turn * k, nod: l.nod * k });
export const face = (A, t, keys) => { let f = keys[0][1]; for (const [t0, n] of keys) if (t >= t0) f = n; if (A._f !== f) { A.setFace(f); A._f = f; } };
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const hold = (obj, A, side = 'R', dy = -0.75, dx = 0, dz = 0) => { const p = pinky(A, side); obj.position.set(p.x + dx, p.y + dy, p.z + dz); };
// handset to the ear: right hand up beside the head
export const PHONE = { rFwd: 118, rUp: 34 };
export const CROUCH = { rLeg: 62, lLeg: 62, lean: 26, bob: -1.25, nod: -14 };

// ---- the worlds ----
export const TOWNW = (S, cam, o = {}) => { const E = callback50(S, o); cam.far = 2400; cam.updateProjectionMatrix(); return E; };
export const DIN = (S, cam, o = {}) => { const E = diner50(S, o); cam.far = 400; cam.updateProjectionMatrix(); S.userData.creep = 0.5; return E; };
export const YACHT = (S, cam) => { const E = yacht50(S); cam.far = 2400; cam.updateProjectionMatrix(); return E; };
export const FIELD = (S, cam) => { const E = field50(S); cam.far = 2400; cam.updateProjectionMatrix(); return E; };
export const POTZ = C50.pot[1];
