// Episode 068 (quiz: What Space Hero Would You Be?) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS, idle, run, walk, SIT, luna68, robotParts68, LN68 } from '../../engine/kit.js';

// YOU, the pizza delivery kid of Moon Town (second person; a teen): brown skin, freckles, a red delivery cap worn backwards over short black hair, white-and-red spacesuit, navy trousers, red boots + gloves. No powers. Yet.
export const YOU = { skin: 'brown', freckles: true, shirt: 0xf2f2f6, shirtStyle: 'spacesuit', pants: 0x24306a, pantsStyle: 'plain', hair: 'short', hairCol: HAIR_COLORS.black,
  outfit: [['cap', { col: 0xe8303a, back: true }], ['belt', { col: 0xe8303a }], ['gloves', { col: 0xe8303a }], ['boots', { col: 0xe8303a }]] };
export const youUnlock = (col) => ({ ...YOU, outfit: [['cap', { col, back: true }], ['cape', { col }], ['belt', { col: 0xf2c030 }], ['gloves', { col }], ['boots', { col }]] });
// JUNO (scale 0.62): the littlest kid in Moon Town — light skin, rosy, ginger puffs, a sunflower-yellow spacesuit, pink boots, and an ice-cream cone she will not put down.
export const JUNO = { skin: 'light', rosy: true, freckles: true, shirt: 0xffd23a, shirtStyle: 'spacesuit', pants: 0xffd23a, pantsStyle: 'plain', hair: 'puffs', hairCol: HAIR_COLORS.ginger, outfit: [['boots', { col: 0xff7ab0 }], ['scarf', { col: 0xff7ab0 }]] };
// THE ROBOT: a scale-5 avatar — brushed steel head and hands, gunmetal body, antenna, ear bolts, chest lights (robotParts68).
export const ROBOT = { skin: 0xaab4c6, shirt: 0x6a7690, shirtStyle: 'plain', pants: 0x4a5468, pantsStyle: 'plain' };
const SUIT = [0x2a8ad8, 0xe07a2a, 0x3ab86a, 0xb04ad0, 0xff7ab0, 0x2fa39a, 0xd8d8e2, 0xe8b23a], SK = ['light', 'tan', 'pale', 'yellow', 'brown'], HR = ['bob', 'crew', 'bun', 'afro', 'slick', 'long', 'buzz', 'braids'], HC = ['brown', 'blonde', 'black', 'auburn', 'saltpepper', 'darkbrown', 'gray', 'platinum'];
export const TOWN = (i) => ({ skin: SK[i % 5], rosy: i % 2 === 0, shirt: SUIT[i % 8], shirtStyle: 'spacesuit', pants: i % 2 ? 0x3a4258 : 0x2a3048, pantsStyle: 'plain', hair: HR[i % 8], hairCol: HAIR_COLORS[HC[i % 8]], outfit: [['boots', { col: 0x3a3a48 }], ...(i % 3 === 0 ? [['backpack', { col: 0xd8d8e2 }]] : i % 3 === 1 ? [['belt', { col: 0x22242e }]] : ['headphones'])] });
export const CAST = { 'You': YOU, 'You (unlocked)': youUnlock(0x4a90ff), 'Juno': JUNO, 'The Robot': ROBOT, 'Townsfolk': TOWN(0), 'Townsfolk 3': TOWN(3) };
export const CAST_SET = 'night';

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const you = (S, face, pos, ry = 0, o = {}) => mk(S, o.unlock ? youUnlock(o.unlock) : YOU, o.name || 'you', face, pos, ry, 1);
export const JS = 0.62;
export const juno = (S, face = 'happy', pos = LN68.juno, ry = 0) => mk(S, JUNO, 'juno', face, pos, ry, JS);
export const folk = (S, i, face, pos, ry = 0, sc = 1) => mk(S, TOWN(i), 'folk' + i, face, pos, ry, sc);
export const RS = 5;
export const robot = (S, face = 'cyclops', pos = LN68.robot, ry = 0, s = RS, name = 'robot') => { const A = mk(S, ROBOT, name, face, pos, ry, s); robotParts68(A);
  A.U = (t, ...poses) => { A.pose(ps({ bob: Math.sin(t * 1.3) * 0.02, nod: Math.sin(t * 0.9) * 1.2, tilt: Math.sin(t * 0.7) * 1.0 }, ...poses)); A.lights(t); }; return A; };
export const RP = { stand: { rUp: 12, lUp: 12 }, loom: { lean: 14, nod: 24, rUp: 16, lUp: 18, rFwd: 8, lFwd: 8 }, claws: { lean: 10, nod: 18, rFwd: 70, lFwd: 70, rUp: 30, lUp: 30 }, roar: { lean: 8, nod: -10, rUp: 62, lUp: 68, rFwd: 30, lFwd: 26 },
  over: { rUp: 150, lUp: 150, rFwd: 10, lFwd: 10, nod: -10, lean: -8 }, grab: { lean: 26, nod: 26, rFwd: 64, rUp: -8, lUp: 20, lFwd: -10 }, sit: { ...SIT, rLegOut: 16, lLegOut: 16, lean: -16, rFwd: 42, lFwd: 42, rUp: -26, lUp: -26, nod: -6 }, salute: { rFwd: 120, rUp: 40, lUp: 6, nod: -4 } };
export const stomp = (t, sp_ = 4.4, k = 1) => { const st = Math.sin(t * sp_); return { rLeg: st * 24 * k, lLeg: -st * 24 * k, rFwd: 8 - st * 16 * k, lFwd: 8 + st * 16 * k, bodyTurn: st * 5 * k }; };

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
export const headPt = (A, x = 0, y = 0.19, z = 0.62) => { A.root.updateMatrixWorld(true); const v = A.headMesh.localToWorld(new THREE.Vector3(x, y, z)); return [v.x, v.y, v.z]; };

// ---- the world ----
export const FRONT = { sun: [-120, 74, 200], k: 0.8 };    // low sun behind the camera side: faces + fronts glow
export const BACK = { sun: [70, 50, -220] };              // low sun behind the robot: backlit, long shadows toward the camera
export const SIDE = { sun: [-220, 64, 60] };              // low west sun: side light (default for action)
export const NIGHT = { sun: [-120, 120, 120], night: 1 }; // no sun disc: cool earth-light (the REWIND sky)
export const HERO = LN68.hero, R0 = LN68.robot, JU = LN68.juno, HIDE = LN68.hide, CRASH = LN68.crash, RK = LN68.rockets;
export const world = (S, cam, o = {}) => { const E = luna68(S, { ...SIDE, ...o }); cam.far = 2600; cam.updateProjectionMatrix(); E.U = (t) => E.update(t); return E; };
export const OC = [0xff4a4a, 0x4a90ff, 0xffd23a, 0x3ad26a];   // A red, B blue, C yellow, D green
export const RED = 0xff4a4a, BLUE = 0x6ac8ff, GOLD = 0xffc828, GREEN = 0x4aff7a;
// soft light on the robot's face (light index 1)
export const rkey = (E, O, k = 2.6, i = 1) => { const h = hd(O); return E.key(h[0] + 3, h[1] - 2, h[2] + 14, k, i, 0xdfe8ff, 90); };
