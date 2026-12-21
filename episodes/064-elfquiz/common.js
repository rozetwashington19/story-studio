// Episode 064 (quiz: What Elf Would You Be?) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS, idle, run, walk, SIT, pole64, yetiParts64, zzz61, NP64 } from '../../engine/kit.js';

const SKINHEX = { tan: 0xd9a066, light: 0xf2c9a0, brown: 0x8a5a3a, yellow: 0xf5cd30, pale: 0xf0d5c0 };
const hat = (skin, col, trim = 0xfaf6ec) => ['elfhat', { col, trim, skin: SKINHEX[skin] }];
// YOU, the newest elf at the North Pole (second person; a teen): tan skin, freckles, green tunic, rust-brown work hat, brown apron + boots. You just sweep glitter. No magic. Yet.
export const YOU = { skin: 'tan', freckles: true, shirt: 0x2f9a5a, shirtStyle: 'plain', pants: 0x6a4630, pantsStyle: 'plain', hair: 'short', hairCol: HAIR_COLORS.auburn,
  outfit: [hat('tan', 0xa8522e), ['apron', { col: 0x8a5a36 }], ['belt', { col: 0x3a2a1a }], ['boots', { col: 0x4a3020 }]] };
export const youUnlock = (col) => ({ ...YOU, outfit: [hat('tan', col, 0xffe070), ['cape', { col }], ['belt', { col: 0xf2c030 }], ['boots', { col: 0x4a3020 }]] });
// SANTA (scale 1.25): fast asleep in the sleigh from the first shot to the last. Light skin, rosy, white beard, red suit, black belt + boots.
export const SANTA = { skin: 'light', rosy: true, wrinkles: true, shirt: 0xc8202c, shirtStyle: 'plain', pants: 0xc8202c, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.white, beard: 'full', beardCol: HAIR_COLORS.white,
  outfit: ['santahat', ['belt', { col: 0x1a1a1e }], ['boots', { col: 0x1a1a1e }], ['gloves', { col: 0xfaf8f2 }]] };
// THE YETI: a scale-5 avatar — ice-blue face and hands, white fur, slate horns (yetiParts64).
export const YETI = { skin: 0x7fb2de, shirt: 0xeaf1ff, shirtStyle: 'plain', pants: 0xd8e4fa, pantsStyle: 'plain' };
const TUN = [0xd8303a, 0x2f9a5a, 0x2a8ad8, 0xe8b23a, 0xb04ad0, 0xff7ab0, 0x2fa39a, 0xe07a2a], HATS = [0x2f9a5a, 0xd8303a, 0xe8b23a, 0x2a8ad8, 0x2fa39a, 0xb04ad0, 0xd8303a, 0x2f9a5a], SK = ['light', 'brown', 'tan', 'pale', 'yellow'];
export const ELF = (i) => ({ skin: SK[i % 5], rosy: i % 2 === 0, shirt: TUN[i % 8], shirtStyle: i % 3 ? 'plain' : 'stripes', pants: i % 2 ? 0x3a5a3a : 0x5a3a2a, pantsStyle: 'plain', hair: 'short', hairCol: HAIR_COLORS.brown, outfit: [hat(SK[i % 5], HATS[i % 8]), [i % 2 ? 'scarf' : 'belt', { col: i % 2 ? 0xfaf6ec : 0x1a1a1e }], ['boots', { col: 0x3a2a1a }]] });
export const CAST = { 'You': YOU, 'You (unlocked)': youUnlock(0x4a90ff), 'Santa': SANTA, 'The Yeti': YETI, 'Elves': ELF(0), 'Elf 3': ELF(3) };
export const CAST_SET = 'night';

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const you = (S, face, pos, ry = 0, o = {}) => mk(S, o.unlock ? youUnlock(o.unlock) : YOU, o.name || 'you', face, pos, ry, 1);
export const elf = (S, i, face, pos, ry = 0, sc = 0.9) => mk(S, ELF(i), 'elf' + i, face, pos, ry, sc);
export const YS = 5;
export const yeti = (S, face = 'rage', pos = NP64.yeti, ry = 0, s = YS, name = 'yeti') => { const A = mk(S, YETI, name, face, pos, ry, s); yetiParts64(A);
  A.U = (t, ...poses) => { A.pose(ps({ bob: Math.sin(t * 1.3) * 0.03, nod: Math.sin(t * 0.9) * 1.5, tilt: Math.sin(t * 0.7) * 1.2 }, ...poses)); A.fur(t); }; return A; };
export const YP = { stand: { rUp: 14, lUp: 16 }, loom: { lean: 14, nod: 24, rUp: 16, lUp: 18, rFwd: 8, lFwd: 8 }, claws: { lean: 10, nod: 18, rFwd: 70, lFwd: 70, rUp: 30, lUp: 30 }, roar: { lean: 8, nod: -10, rUp: 62, lUp: 68, rFwd: 30, lFwd: 26 },
  over: { rUp: 150, lUp: 150, rFwd: 10, lFwd: 10, nod: -10, lean: -8 }, hug: { rFwd: 86, lFwd: 86, rUp: -24, lUp: -24, nod: 16, lean: 4 }, sit: { ...SIT, rLegOut: 16, lLegOut: 16, lean: -16, rFwd: 42, lFwd: 42, rUp: -26, lUp: -26, nod: -6 }, pinned: { rUp: 2, lUp: 2 } };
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
export const hd = (A, y = 0) => { const v = new THREE.Vector3(); A.headMesh.getWorldPosition(v); return [v.x, v.y + y, v.z]; };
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
export const clap = (t, sp_ = 14) => ({ rFwd: 96 + Math.sin(t * sp_) * 12, lFwd: 96 - Math.sin(t * sp_) * 12, rUp: -18, lUp: -18 });

// ---- the world ----
export const FRONT = { sun: [-120, 74, 200], k: 0.78 };   // low sun behind the camera side: faces + fronts glow
export const BACK = { sun: [70, 54, -220] };              // low sun behind the yeti: backlit, long shadows toward the camera
export const SIDE = { sun: [-220, 64, 60] };              // low west sun: side light (default for action)
export const HERO = NP64.hero, Y0 = NP64.yeti, SLP = NP64.sleigh, SKP = NP64.sack, BELT = NP64.belt, BOX = NP64.box, LAND = [3, 0, -21];
// world(): the North Pole + Santa asleep in the sleigh (E.santa; E.U(t, awake) = set update + his snore + zzz)
export const world = (S, cam, o = {}) => { const E = pole64(S, { ...SIDE, ...o }); cam.far = 2400; cam.updateProjectionMatrix(); const A = makeAvatar({ ...SANTA, name: 'santa', face: 'sleeping' }); A._f = 'sleeping'; A.s = 1.25; E.sleigh.add(A.root); const st = E.sleigh.userData.seat; A.root.scale.setScalar(1.25); A.root.position.set(st[0], st[1] - 1.5 * 1.25, st[2]); A.root.rotation.y = Math.PI / 2; E.santa = A; const zz = o.zzz === false ? null : zzz61(S, 1.7);
  E.U = (t, awake = 0, pose) => { E.update(t); A.pose(pose || ps(SIT, { rLeg: -8, lLeg: -8 }, awake ? idle(t, 1, 7) : { nod: 26 + Math.sin(t * 1.6) * 5, tilt: 12, lean: -8, bob: Math.sin(t * 1.6) * 0.03, rFwd: 30, lFwd: 30, rUp: -20, lUp: -20 })); if (zz) { const h = hd(A); zz(t, [h[0] + 0.4, h[1] + 1.2, h[2]], awake ? 0 : 0.85); } }; return E; };
export const OC = [0xff4a4a, 0x4a90ff, 0xffd23a, 0x3ad26a];   // A red, B blue, C yellow, D green
export const RED = 0xff5a8a, PINK = 0xff86c0, BLUE = 0x6ac8ff, GOLD = 0xffd23a, GREEN = 0x5aff8a;
// soft light on the yeti's face (light index 1)
export const ykey = (E, O, k = 2.6, i = 1) => { const h = hd(O); return E.key(h[0] + 3, h[1] - 2, h[2] + 14, k, i, 0xffe8d8, 90); };
