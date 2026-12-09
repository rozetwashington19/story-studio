// Episode 046 (Gull Rock) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, idle, HAIR_COLORS, bay46, kitchen46, B46, K46, hy46, pearls46, burst44, aura44, sitOn, boat46, SIT } from '../../engine/kit.js';

// Cleo (narrator) — 13: brown skin, dark curly buns, mint hoodie, jeans, white sneakers, yellow wristband. 79: the same clothes, silver buns, wrinkles, glasses.
export const CLEO = { skin: 'brown', shirt: 0x5ccaa8, shirtStyle: 'hoodie', pants: 0x34447a, pantsStyle: 'jeans', hair: 'curlybuns', hairCol: HAIR_COLORS.darkbrown, outfit: [['wristband', { col: 0xf2c040 }], ['boots', { col: 0x4a5a80 }]] };
export const CLEO_OLD = { ...CLEO, hairCol: HAIR_COLORS.silver, wrinkles: true, outfit: [['wristband', { col: 0xf2c040 }], ['boots', { col: 0x4a5a80 }], 'glasses'] };
// Grandma Winnie — 79: brown skin, white perm, wrinkles, lavender cardigan, plum trousers, glasses, pearls. 13: the same clothes, auburn ringlets, rosy cheeks.
export const WIN = { skin: 'brown', shirt: 0xb49ad8, shirtStyle: 'sweater', pants: 0x5a4470, pantsStyle: 'plain', hair: 'perm', hairCol: HAIR_COLORS.white, wrinkles: true, outfit: ['glasses', ['boots', { col: 0x6a3a5a }]] };
export const WIN_YOUNG = { ...WIN, hair: 'ringlets', hairCol: HAIR_COLORS.auburn, wrinkles: false, rosy: true };
// Mr. Okafor — 81 → 13: dark skin, flat cap, mustard cardigan, red bow tie; his grandson — 13 → 80: red tee, black cap-cut, jeans.
export const OKA = { skin: 0x5a3a24, shirt: 0xc8a040, shirtStyle: 'sweater', pants: 0x4a4a52, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.white, beard: 'mustache', beardCol: HAIR_COLORS.white, wrinkles: true, outfit: [['cap', { col: 0x6a5a4a }], ['bowtie', { col: 0xc83a2a }], ['boots', { col: 0x3a2a1a }]] };
export const OKA_YOUNG = { ...OKA, hair: 'crew', hairCol: HAIR_COLORS.black, beard: undefined, wrinkles: false };
export const GSON = { skin: 0x5a3a24, shirt: 0xe84a3a, shirtStyle: 'tee', pants: 0x2a2e44, pantsStyle: 'jeans', hair: 'capcut', hairCol: HAIR_COLORS.black, outfit: [['boots', { col: 0x2a2a30 }]] };
export const GSON_OLD = { ...GSON, hairCol: HAIR_COLORS.gray, wrinkles: true, beard: 'stubble', beardCol: HAIR_COLORS.gray };
// Rafa the lifeguard: tan, salt-and-pepper crew cut + mustache, red tee + cap, white shorts, sunglasses, whistle badge.
export const RAFA = { skin: 'tan', shirt: 0xd8281e, shirtStyle: 'tee', pants: 0xf2ead6, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.saltpepper, beard: 'mustache', beardCol: HAIR_COLORS.saltpepper, outfit: [['cap', { col: 0xd8281e }], 'sunglasses', ['badge', { col: 0xf2f2f2 }]] };
// Cleo's best friends: Priya (long black waves, yellow jacket, headphones) and Jade (blonde shag, purple hoodie).
export const PRIYA = { skin: 'tan', shirt: 0xf2c040, shirtStyle: 'jacket', pants: 0x3a3a5a, pantsStyle: 'jeans', hair: 'longwaves', hairCol: HAIR_COLORS.black, outfit: ['studiophones'] };
export const JADE = { skin: 'light', shirt: 0x8a5ad8, shirtStyle: 'hoodie', pants: 0x2a2a30, pantsStyle: 'jeans', hair: 'shag', hairCol: HAIR_COLORS.blonde, freckles: true };
// the kiosk boy: pale, ginger tousled hair, freckles, pink-striped shirt, apron, pink cap.
export const TEDDY = { skin: 'pale', shirt: 0xf4a0b8, shirtStyle: 'stripes', pants: 0x3a3a44, pantsStyle: 'plain', hair: 'tousled', hairCol: HAIR_COLORS.ginger, freckles: true, outfit: [['apron', { col: 0xffffff }]] };
// the "young man": big, brown skin, black buzz cut + full beard, navy blazer, gold tie.
export const BIG = { skin: 0x8a5a3a, shirt: 0x2a3a5a, shirtStyle: 'blazer', pants: 0x2a2a34, pantsStyle: 'plain', hair: 'buzz', hairCol: HAIR_COLORS.black, beard: 'full', outfit: [['tie', { col: 0xe0b040 }]] };
// the lady on the bench: light skin, brown bob, sky-blue shirt, sunglasses pushed up.
export const LADY = { skin: 'light', shirt: 0x6ab0d8, shirtStyle: 'shirt', pants: 0xe8e0d0, pantsStyle: 'plain', hair: 'bob', hairCol: HAIR_COLORS.brown, outfit: ['sunglasses'] };
export const TOWN = [
  { skin: 'yellow', shirt: 0xf2f2f2, shirtStyle: 'stripes', pants: 0x3a5a8a, pantsStyle: 'plain', hair: 'slick', hairCol: HAIR_COLORS.black },
  { skin: 'pale', shirt: 0xe88a6a, shirtStyle: 'tee', pants: 0x5a6a4a, pantsStyle: 'plain', hair: 'bun', hairCol: HAIR_COLORS.blonde },
  { skin: 0x7a4a2a, shirt: 0x7ac0e0, shirtStyle: 'shirt', pants: 0xe8dcc8, pantsStyle: 'plain', hair: 'afro', hairCol: HAIR_COLORS.black },
  { skin: 'tan', shirt: 0x9ad070, shirtStyle: 'hoodie', pants: 0x2a2a34, pantsStyle: 'jeans', hair: 'spikes', hairCol: HAIR_COLORS.brown },
  { skin: 'light', shirt: 0xd86a9a, shirtStyle: 'plain', pants: 0x3a3a44, pantsStyle: 'plain', hair: 'ponytail', hairCol: HAIR_COLORS.ginger },
];
export const CAST = { 'Cleo (13)': CLEO, 'Cleo (79)': CLEO_OLD, 'Winnie (79)': WIN, 'Winnie (13)': WIN_YOUNG, 'Mr. Okafor (81)': OKA, 'Okafor (13)': OKA_YOUNG, 'Grandson (13)': GSON, 'Grandson (80)': GSON_OLD, Rafa: RAFA, Priya: PRIYA, Jade: JADE, Teddy: TEDDY, 'Young man': BIG, Lady: LADY };

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; if (o === WIN || o === WIN_YOUNG) pearls46(A); return A; };
export const cleo = (S, f, pos, ry = 0, old = false) => mk(S, old ? CLEO_OLD : CLEO, old ? 'cleo79' : 'cleo', f, pos, ry);
export const win = (S, f, pos, ry = 0, young = false) => mk(S, young ? WIN_YOUNG : WIN, young ? 'winnie13' : 'winnie', f, pos, ry);
export const townie = (S, i, pos, ry = 0, f = 'happy') => mk(S, TOWN[i % TOWN.length], 'town' + i, f, pos, ry);

export const ps = (...a) => a.reduce((x, y) => addPose(x, y), {});
export const clamp01 = x => Math.max(0, Math.min(1, x));
export const ramp = (t, a, b) => clamp01((t - a) / (b - a));
export const sm = (t, a, b) => { const x = ramp(t, a, b); return x * x * (3 - 2 * x); };
export const lerp = (a, b, k) => a + (b - a) * k;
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
export const lin = (keys, t) => hn(keys, t, x => x);
export const sml = (keys, t) => hn(keys, t, x => x * x * (3 - 2 * x));
export const shake = (cam, t, t0, k = 1, len = 0.7) => { const u = t - t0; if (u < 0 || u > len) return; const a = Math.exp(-u * 6 * 0.7 / len) * 0.25 * k; cam.position.x += Math.sin(u * 60) * a; cam.position.y += Math.sin(u * 47 + 1) * a; };
export const look = (l, k = 0.45) => ({ turn: l.turn * k, nod: l.nod * k });
export const face = (A, t, keys) => { let f = keys[0][1]; for (const [t0, n] of keys) if (t >= t0) f = n; if (A._f !== f) { A.setFace(f); A._f = f; } };
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const hold = (obj, A, side = 'R', dy = -0.75, dx = 0, dz = 0) => { const p = pinky(A, side); obj.position.set(p.x + dx, p.y + dy, p.z + dz); };

// ---- old-body acting ----
export const STOOP = (t, k = 1) => ({ lean: 12 * k, nod: 6 * k, bob: -0.12 * k, rFwd: 8 * k, lFwd: 8 * k });
export const SHUFFLE = (t, k = 1) => { const s = Math.sin(t * 6); return { rLeg: s * 14 * k, lLeg: -s * 14 * k, rFwd: -s * 10 * k, lFwd: s * 10 * k, bob: -Math.abs(s) * 0.05 * k, bodyTilt: s * 2 * k }; };
// swimming: head and shoulders out of the water, breaststroke arms
export const SWIM_Y = B46.sea - 3.3;
export const SWIM = (t, k = 1, sp = 1) => { const s = Math.sin(t * 3.2 * sp); return { rFwd: 95 + s * 20 * k, lFwd: 95 + s * 20 * k, rUp: 20 + Math.cos(t * 3.2 * sp) * 30 * k, lUp: 20 + Math.cos(t * 3.2 * sp) * 30 * k, nod: -10 - s * 6 * k, bob: Math.max(0, s) * 0.18 * k, rLeg: s * 20, lLeg: -s * 20 }; };
export const TREAD = (t, k = 1) => ({ rUp: 40 + Math.sin(t * 4) * 20 * k, lUp: 40 - Math.sin(t * 4) * 20 * k, rFwd: 30, lFwd: 30, bob: Math.sin(t * 2) * 0.12 * k, rLeg: Math.sin(t * 5) * 20, lLeg: -Math.sin(t * 5) * 20 });

// ---- the world ----
export const W = (S, cam, o = {}) => { const E = bay46(S, o); cam.far = 2600; cam.updateProjectionMatrix(); return E; };
export const PX = B46.prom, PY = B46.py;
export const PROM = (S, cam, o = {}) => { const E = W(S, cam, { time: 'day', at: [PX, 6], ...o }); return E; };
export const COVE = (S, cam, o = {}) => W(S, cam, { time: 'sunset', at: [0, 4], ...o });
export const KIT = (S, cam, o = {}) => { const E = kitchen46(S, o); cam.far = 200; cam.updateProjectionMatrix(); S.userData.creep = 0.5; return E; };

// the swap: a gold flash + burst at a body; swaps visibility of the two versions at t0
export function swapFx(S) { const b = burst44(S, 70, 0xffd070), b2 = burst44(S, 40, 0xffffff), a = aura44(S, 50, 0xffe090); const fl = new THREE.PointLight(0xffd890, 0, 18, 1.6); S.add(fl);
  return (t, t0, pos, A1, A2, k = 1) => { const u = t - t0; b(t, [pos[0], pos[1] + 2.6, pos[2]], t0, { speed: 7 * k, size: 0.55 * k, life: 1.1 }); b2(t, [pos[0], pos[1] + 2.6, pos[2]], t0 + 0.05, { speed: 4 * k, size: 0.4 * k, life: 0.8 }); a(t, [pos[0], pos[1], pos[2]], u < 0 ? clamp01((u + 0.6) / 0.6) * 0.9 : clamp01(1 - u / 0.8), 1.8, 5.5, 0.4);
    fl.position.set(pos[0], pos[1] + 3, pos[2] + 1.5); fl.intensity = 30 * Math.max(0, 1 - Math.abs(u) / 0.35) * k; if (A1) A1.root.visible = u < 0; if (A2) A2.root.visible = u >= 0; }; }

// the rowboat with Cleo rowing (old by default), facing the stern (+z of the boat). U(t, { x, z, ry, k (stroke strength), sp }) moves boat + rower.
export const ROW = (t, k = 1, sp = 0.9) => { const c = Math.cos(t * sp * 6.283); return { ...SIT, rFwd: 78 - c * 22 * k, lFwd: 78 - c * 22 * k, rUp: -8, lUp: -8, lean: c * 16 * k, nod: -c * 6 * k }; };
export function rowRig(S, { old = true, f = 'determined', x = 0, z = -30, ry = 0, name } = {}) { const B = boat46(S); const A = cleo(S, f, [0, 0, 0], 0, old); S.remove(A.root); B.g.add(A.root); A.root.position.set(0, 1.0 - 1.5, 1.0); A.root.rotation.y = 0; if (A.blob) A.blob.visible = false;
  const U = (t, { x: bx = x, z: bz = z, ry: r = ry, k = 1, sp = 0.9, pose = {} } = {}) => { B.g.position.set(bx, B46.sea - 0.45 + Math.sin(t * 1.5) * 0.08, bz); B.g.rotation.set(Math.sin(t * 1.1) * 0.03, r * D, Math.sin(t * 1.3) * 0.03); B.row(t, k, sp); A.pose(ps(idle(t, 0.4), ROW(t, k, sp), pose)); };
  U(0); return { B, A, U }; }
