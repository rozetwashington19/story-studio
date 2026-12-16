// Episode 058 (quiz: What Ninja Would You Be?) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS, idle, run, mistfall58, oniParts58, club58, band58, broom58, MF58 } from '../../engine/kit.js';

// YOU, the dojo sweeper (second person; a teen): tan skin, tousled dark hair, charcoal-navy gi, white belt, orange scarf, sandals. A bamboo broom. No sword. No mask.
export const YOU = { skin: 'tan', shirt: 0x2b3350, shirtStyle: 'plain', pants: 0x2b3350, pantsStyle: 'plain', hair: 'tousled', hairCol: HAIR_COLORS.darkbrown,
  outfit: [['belt', { col: 0xf2f2f2 }], ['scarf', { col: 0xff8a2a }], ['boots', { col: 0x3a2a20 }]] };
// little Suki (scale 0.72): light skin, rosy, black curly buns, cherry-pink robe, violet belt. Fast asleep.
export const SUKI = { skin: 'light', rosy: true, shirt: 0xf08ab0, shirtStyle: 'plain', pants: 0xf2e6ea, pantsStyle: 'plain', hair: 'curlybuns', hairCol: HAIR_COLORS.black, outfit: [['belt', { col: 0x8a4ad0 }], ['boots', { col: 0x6a4a3a }]] };
// Master Oko (cameo): brown skin, bald on top + long white beard, grey robe, gold sash.
export const MASTER = { skin: 'brown', shirt: 0x8a8a96, shirtStyle: 'plain', pants: 0x5a5a66, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.white, beard: 'full', beardCol: HAIR_COLORS.white, wrinkles: true, outfit: [['sash', { col: 0xe8b030 }], ['boots', { col: 0x3a2a20 }]] };
// two ninja students (they have masks): black gi + hood + red scarf / indigo gi + hood + yellow scarf
export const NIN1 = { skin: 'pale', shirt: 0x1c1c24, shirtStyle: 'plain', pants: 0x1c1c24, pantsStyle: 'plain', hair: 'buzz', hairCol: HAIR_COLORS.black, outfit: [['hood', { col: 0x1c1c24 }], ['scarf', { col: 0xc8322a }], ['belt', { col: 0xc8322a }], ['boots', { col: 0x101014 }]] };
export const NIN2 = { skin: 'yellow', shirt: 0x34306a, shirtStyle: 'plain', pants: 0x34306a, pantsStyle: 'plain', hair: 'buzz', hairCol: HAIR_COLORS.black, outfit: [['hood', { col: 0x34306a }], ['scarf', { col: 0xe8c030 }], ['belt', { col: 0xe8c030 }], ['boots', { col: 0x101014 }]] };
// THE OGRE: a scale-5 avatar, red skin, wild black hair, horns + tusks (oniParts58), tiger-stripe wrap, a spiked club in the right fist.
export const ONI = { skin: 0xd43a2e, shirt: 0xd43a2e, shirtStyle: 'plain', pants: 0xc27a1c, pantsStyle: 'plain', hair: 'spiky', hairCol: HAIR_COLORS.black };
export const CAST = { 'You': YOU, 'Suki': SUKI, 'Master Oko': MASTER, 'Student 1': NIN1, 'Student 2': NIN2, 'The ogre': ONI };

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const you = (S, face, pos, ry = 0, o = {}) => { const A = mk(S, { ...YOU, ...o }, o.name || 'you', face, pos, ry, 1); if (o.band) band58(A, o.band); return A; };
export const suki = (S, face, pos, ry = 0) => mk(S, SUKI, 'suki', face, pos, ry, 0.72);
export const master = (S, face, pos, ry = 0) => mk(S, MASTER, 'master', face, pos, ry, 1);
export const nin = (S, i, face, pos, ry = 0) => mk(S, [NIN1, NIN2][i % 2], 'nin' + i, face, pos, ry, 1);
export const OS = 5;
export const oni = (S, face = 'grumpy', pos = MF58.oni, ry = 0, s = OS, name = 'oni') => { const A = mk(S, ONI, name, face, pos, ry, s); oniParts58(A); A.club = club58(); A.armR.add(A.club);
  A.U = (t, ...poses) => A.pose(ps({ bob: Math.sin(t * 1.3) * 0.03, nod: Math.sin(t * 0.9) * 1.5, tilt: Math.sin(t * 0.7) * 1.2 }, ...poses)); return A; };
export const OP = { stand: { rFwd: 6, rUp: 8, lUp: 12 }, loom: { lean: 14, nod: 24, rFwd: 2, rUp: 8, lUp: 16 }, raise: { rFwd: 168, lean: -8, nod: 14, lUp: 30, rUp: 6 }, smash: { rFwd: 4, lean: 24, nod: 22, lUp: 44, rUp: 4 },
  roar: { lean: 10, nod: -8, rUp: 46, lUp: 52, rFwd: 24 }, hips: { rUp: 34, lUp: 34, rFwd: -14, lFwd: -14 } };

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
export const hd = (A, y = 0) => [A.root.position.x, A.root.position.y + 4.64 * (A.s || 1) + y, A.root.position.z];
export const allow = (S, ...pairs) => { S.userData.allowContact = [...(S.userData.allowContact || []), ...pairs]; };
const backOut = t => { if (t <= 0) return 0; if (t >= 1) return 1; const c = 1.7, u = t - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
// keyframed poses: hp(keys, t) with overshoot, sp(keys, t) smooth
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
// the broom in YOUR right hand: tilt = 0 upright (staff), 2.5 = sweeping (head on the ground ahead), 1.57 = levelled like a lance; yaw follows you
export const hold = (Br, Y, tilt = 0, dy = -1.2, yaw = 0, roll = 0) => { const p = pinky(Y, 'R'); Br.rotation.order = 'YXZ'; Br.rotation.set(tilt, Y.root.rotation.y + yaw, roll); const off = new THREE.Vector3(0, dy, 0).applyEuler(Br.rotation); Br.position.set(p.x + off.x, p.y + off.y, p.z + off.z); };
export const broom = (S) => broom58(S);

// ---- the world ----
export const FRONT = { sun: [-120, 78, 200], k: 0.85 };   // low sun behind the camera side: faces + building fronts glow
export const BACK = { sun: [70, 62, -220] };              // low sun behind the gate: backlit ogre, long shadows toward the camera
export const SIDE = { sun: [-220, 72, 50] };              // low west sun: side light (default for action)
export const world = (S, cam, o = {}) => { const E = mistfall58(S, { ...SIDE, burst: 1, ...o }); cam.far = 2400; cam.updateProjectionMatrix(); return E; };
export const HERO = MF58.hero, O0 = MF58.oni, SK = MF58.suki, BK = MF58.basket, SW = MF58.sweep, TOP = MF58.top;
export const OC = [0xff4a4a, 0x4a90ff, 0xffd23a, 0x3ad26a];   // A red, B blue, C yellow, D green
export const RED = 0xff5a6a, BLUE = 0x4ab8ff, GOLD = 0xffd23a, GREEN = 0x5aff8a;
// soft light on the ogre's face (light index 1)
export const okey = (E, O, k = 2.6, i = 1) => { const h = hd(O); return E.key(h[0] + 3, h[1] - 2, h[2] + 14, k, i, 0xffe8d8, 90); };
