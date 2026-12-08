// Episode 045 (Something Is Eating the Night) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, idle, HAIR_COLORS, night45, N45, moth45, cradle45, lantern45, scarf45 } from '../../engine/kit.js';

// Curtis, 58 (narrator; he pulls the night shut every evening): brown skin, grey crew cut + full grey beard, wrinkles, mustard sweater, olive flat cap, red scarf, work gloves, boots.
export const CURTIS = { skin: 'brown', shirt: 0xd8a030, shirtStyle: 'sweater', pants: 0x5a4a3c, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.gray, beard: 'full', beardCol: HAIR_COLORS.gray, wrinkles: true, outfit: [['cap', { col: 0x5a6a4a }], ['scarf', { col: 0xd8402a }], ['gloves', { col: 0x8a6a4a }], 'boots'] };
export const CURTIS_NS = { ...CURTIS, outfit: [['cap', { col: 0x5a6a4a }], ['gloves', { col: 0x8a6a4a }], 'boots'] };   // after the moth ate the scarf
// Director Umbra (his boss, Department of Darkness): pale, black bun, plum blazer, silver tie, badge, sunglasses at night. UMBRA2 = sunglasses off (after "Hire it").
export const UMBRA = { skin: 'pale', shirt: 0x5a2a6a, shirtStyle: 'blazer', pants: 0x1c1c26, pantsStyle: 'plain', hair: 'bun', hairCol: HAIR_COLORS.black, outfit: ['sunglasses', ['tie', { col: 0xc8ccd8 }], ['badge', { col: 0xd8dce4 }]] };
export const UMBRA2 = { ...UMBRA, outfit: [['tie', { col: 0xc8ccd8 }], ['badge', { col: 0xd8dce4 }]] };
// Poppy, 7 (names the first star): light skin, ginger pigtails, freckles, lilac striped pyjamas.
export const POPPY = { skin: 'light', shirt: 0xb8a0e8, shirtStyle: 'stripes', pants: 0xb8a0e8, pantsStyle: 'plain', hair: 'pigtails', hairCol: HAIR_COLORS.ginger, freckles: true, rosy: true };
// her grandpa: yellow skin, white balding hair + walrus moustache, green plaid dressing gown.
export const GRAMPS = { skin: 'yellow', shirt: 0x3a7a4a, shirtStyle: 'plaid', pants: 0x6a6a74, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.white, beard: 'walrus', wrinkles: true, outfit: ['glasses'] };
// the sailor: dark skin, white beard, navy striped jersey, navy cap.
export const SAILOR = { skin: 0x7a4a2a, shirt: 0x2a3a6a, shirtStyle: 'stripes', pants: 0xe8e2d4, pantsStyle: 'plain', hair: 'buzz', hairCol: HAIR_COLORS.white, beard: 'full', beardCol: HAIR_COLORS.white, wrinkles: true, outfit: [['cap', { col: 0x1c2a4a }], 'boots'] };
// the telescope seller: pale, auburn slick hair, moustache, teal blazer, yellow bow tie, top hat.
export const SELLER = { skin: 'pale', shirt: 0x2a8a8a, shirtStyle: 'blazer', pants: 0x3a3a44, pantsStyle: 'plain', hair: 'slick', hairCol: HAIR_COLORS.auburn, beard: 'mustache', hat: true, hatCol: 0x2a2a34, outfit: [['bowtie', { col: 0xe8c040 }]] };
export const TOWN = [   // the town in its pyjamas
  { skin: 'tan', shirt: 0x6ab0d8, shirtStyle: 'stripes', pants: 0x6ab0d8, pantsStyle: 'plain', hair: 'bob', hairCol: HAIR_COLORS.darkbrown },
  { skin: 'light', shirt: 0xe88a8a, shirtStyle: 'plain', pants: 0xe8d8c8, pantsStyle: 'plain', hair: 'receding', hairCol: HAIR_COLORS.blonde, beard: 'stubble' },
  { skin: 'brown', shirt: 0xf2e6c8, shirtStyle: 'shirt', pants: 0x8a9ad8, pantsStyle: 'plain', hair: 'afro', hairCol: HAIR_COLORS.black },
  { skin: 'pale', shirt: 0x7ac8a0, shirtStyle: 'sweater', pants: 0x4a4a52, pantsStyle: 'plain', hair: 'perm', hairCol: HAIR_COLORS.silver, wrinkles: true, outfit: ['glasses'] },
  { skin: 'yellow', shirt: 0xe8a858, shirtStyle: 'tee', pants: 0x5a6a8a, pantsStyle: 'plain', hair: 'spiky', hairCol: HAIR_COLORS.black, freckles: true },
  { skin: 0x7a4a2a, shirt: 0xd86a9a, shirtStyle: 'hoodie', pants: 0x3a3a44, pantsStyle: 'plain', hair: 'braids', hairCol: HAIR_COLORS.black },
  { skin: 'tan', shirt: 0x8a8ad8, shirtStyle: 'plaid', pants: 0x8a8ad8, pantsStyle: 'plain', hair: 'combover', hairCol: HAIR_COLORS.saltpepper, beard: 'goatee' },
  { skin: 'light', shirt: 0xf2f2f2, shirtStyle: 'tee', pants: 0xd84a4a, pantsStyle: 'plain', hair: 'curly', hairCol: HAIR_COLORS.brown, rosy: true },
];
export const CAST = { Curtis: CURTIS, 'Director Umbra': UMBRA, 'Umbra (later)': UMBRA2, Poppy: POPPY, Grandpa: GRAMPS, Sailor: SAILOR, 'Telescope seller': SELLER, 'Town A': TOWN[0], 'Town B': TOWN[1], 'Town C': TOWN[3] };
export const CAST_SET = 'night';

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const curtis = (S, f, pos, ry = 0, ns = false) => mk(S, ns ? CURTIS_NS : CURTIS, 'curtis', f, pos, ry);
export const umbra = (S, f, pos, ry = 0, off = false) => mk(S, off ? UMBRA2 : UMBRA, 'umbra', f, pos, ry);
export const poppy = (S, f, pos, ry = 0) => mk(S, POPPY, 'poppy', f, pos, ry, 0.7);
export const townie = (S, i, pos, ry = 0, f = 'happy') => mk(S, TOWN[i % TOWN.length], 'town' + i, f, pos, ry, i % 8 === 4 || i % 8 === 7 ? 0.72 : 1);

export const ps = (...a) => a.reduce((x, y) => addPose(x, y), {});
export const clamp01 = x => Math.max(0, Math.min(1, x));
export const ramp = (t, a, b) => clamp01((t - a) / (b - a));
export const sm = (t, a, b) => { const x = ramp(t, a, b); return x * x * (3 - 2 * x); };
export const lerp = (a, b, k) => a + (b - a) * k;
export const headOf = (A) => { A.root.updateMatrixWorld(true); return A.headMesh.getWorldPosition(new THREE.Vector3()); };
export const place = (A, x, y, z, ry) => { A.root.position.set(x, y, z); if (ry !== undefined) A.root.rotation.y = ry * D; };
// close-up from the front / 3-4 of a character facing `ry` whose head is at h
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

// ---- the world ----
export const W = (S, cam, o = {}) => { const E = night45(S, o); cam.far = 3000; cam.updateProjectionMatrix(); return E; };
// on the deck of the Night Works at night
export const DK = (S, cam, o = {}) => { const E = W(S, cam, { at: [0, 0, 0], ...o }); E.focus(0, 0, 0); return E; };
export const [CX, CY, CZ] = N45.cradle;
// hold a lantern (or any group) in a hand
export const hold = (obj, A, side = 'R', dy = -0.75, dx = 0, dz = 0) => { const p = pinky(A, side); obj.position.set(p.x + dx, p.y + dy, p.z + dz); };
// up in front of the night: the cradle + Curtis + his lantern on the pole.  U(t, { x, y, sw }) moves / swings the cradle and keeps everything attached.
export function UP(S, cam, { f = 'happy', ry = 0, ns = false, lit = 1, cx = -1.0, lant = true, ...o } = {}) { const E = W(S, cam, { at: N45.cradle, ...o }); E.focus(CX, CY, CZ); const Cr = cradle45(S); Cr.position.set(CX, CY, CZ); const A = curtis(S, f, [CX + cx, CY, CZ], ry, ns); if (A.blob) A.blob.visible = false;
  const L = lant ? lantern45(S, { s: 1.25 }) : null; if (L) L.set(lit); const v = new THREE.Vector3();
  const U = (t, { x = CX, y = CY, sw = 0, hand = false } = {}) => { Cr.position.set(x, y, CZ); Cr.rotation.z = sw * D; const c = Math.cos(sw * D), s = Math.sin(sw * D); A.root.position.set(x + cx * c, y + cx * s, CZ); A.root.rotation.z = sw * D;
    if (L && !hand) { Cr.updateMatrixWorld(true); Cr.userData.pole.getWorldPosition(v); L.g.position.set(v.x + Math.sin(t * 2.2) * 0.06 - sw * 0.02, v.y, v.z); L.g.rotation.z = -sw * D * 0.6 + Math.sin(t * 2.2) * 0.05; } else if (L) hold(L.g, A, hand === true ? 'R' : hand); };
  U(0); return { E, Cr, A, L, U }; }
// Dusty
export const dusty = (S, pos = N45.moth, o = {}) => { const M = moth45(S, o); M.g.position.set(...pos); return M; };
// perched: slow wing breathing, antennae, a blink now and then;  flying: fast flaps
export const perch = (M, t, o = {}) => M.set({ flap: 5 + Math.sin(t * 1.3) * 5, ant: Math.sin(t * 2.1) * 7, blink: (t % 2.9) < 0.13 ? 1 : 0, ...o });
export const flap = (M, t, o = {}) => M.set({ flap: 30 + Math.sin(t * 15) * 42, ant: Math.sin(t * 6) * 10, blink: 0, ...o });
export const chew = (t, k = 1) => (0.5 + 0.5 * Math.sin(t * 13)) * k;
