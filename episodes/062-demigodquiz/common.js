// Episode 062 (quiz: What Demigod Would You Be?) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS, idle, run, walk, thessa62, gorgonParts62, wreath62, TH62 } from '../../engine/kit.js';

// YOU, the olive seller (second person; a teen): brown skin, curly black mop, terracotta tunic, cream sash + trousers, sandals. A basket of olives. No sword. No shield.
export const YOU = { skin: 'brown', shirt: 0xe0703a, shirtStyle: 'plain', pants: 0xf0e4cc, pantsStyle: 'plain', hair: 'curlymop', hairCol: HAIR_COLORS.black,
  outfit: [['sash', { col: 0xf4ecd8 }], ['belt', { col: 0x8a5a30 }], ['boots', { col: 0x8a5a30 }]] };
// little Niko (scale 0.72): light skin, freckles, spiky blond hair, red tunic, yellow belt. Flying his kite with his back to the sea.
export const NIKO = { skin: 'light', freckles: true, rosy: true, shirt: 0xd83a3a, shirtStyle: 'plain', pants: 0xf6f0e0, pantsStyle: 'plain', hair: 'spiky', hairCol: HAIR_COLORS.blonde, outfit: [['belt', { col: 0xf2c030 }], ['boots', { col: 0x6a4a3a }]] };
// old Dorus the fisherman (the first statue): tan, white walrus moustache, blue bandana, cream shirt, sea-blue trousers.
export const FISHER = { skin: 'tan', shirt: 0xe8e0c8, shirtStyle: 'plain', pants: 0x3a6a9a, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.white, beard: 'walrus', beardCol: HAIR_COLORS.white, wrinkles: true, outfit: [['bandana', { col: 0x2a5ac0 }], ['vest', { col: 0x8a6a42 }], ['boots', { col: 0x4a3a2a }]] };
// the priestess (your best customer): pale, silver bun, lilac robe, gold circlet + sash.
export const PRIEST = { skin: 'pale', shirt: 0xb89ad8, shirtStyle: 'plain', pants: 0xb89ad8, pantsStyle: 'plain', hair: 'bun', hairCol: HAIR_COLORS.silver, wrinkles: true, outfit: [['circlet', { col: 0xf2c030 }], ['sash', { col: 0xf2c030 }]] };
// THE GORGON: a scale-5 avatar, green skin, snakes for hair (gorgonParts62), violet gown, gold collar + cuffs.
export const GORGON = { skin: 0x6ab86a, shirt: 0x7a4ad0, shirtStyle: 'plain', pants: 0xa27af0, pantsStyle: 'plain' };
export const STONE = { skin: 0xa6a6a0, shirt: 0x9a9a94, shirtStyle: 'plain', pants: 0x8e8e88, pantsStyle: 'plain' };
const TUN = [0x4a90d0, 0xe8c040, 0x5ab06a, 0xd86a8a, 0xf2f0e6, 0x8a6ad0, 0xe08a3a, 0x3aa8a0], SK = ['tan', 'light', 'brown', 'pale', 'yellow'], HR = ['short', 'bun', 'crew', 'ponytail', 'bob', 'afro', 'braids', 'slick', 'long', 'curly'], HC = ['black', 'darkbrown', 'brown', 'auburn', 'blonde', 'saltpepper', 'ginger'];
export const TOWN = (i) => ({ skin: SK[i % 5], shirt: TUN[i % 8], shirtStyle: 'plain', pants: i % 3 ? 0xf0e8d8 : TUN[(i + 3) % 8], pantsStyle: 'plain', hair: HR[i % 10], hairCol: HAIR_COLORS[HC[i % 7]], outfit: [[i % 2 ? 'sash' : 'belt', { col: i % 2 ? 0xf4ecd8 : 0x8a5a30 }]] });
export const CAST = { 'You': YOU, 'Niko': NIKO, 'Dorus': FISHER, 'Priestess': PRIEST, 'The Gorgon': GORGON, 'Townsfolk': TOWN(1) };

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const you = (S, face, pos, ry = 0, o = {}) => { const A = mk(S, { ...YOU, ...o }, o.name || 'you', face, pos, ry, 1); if (o.wreath) wreath62(A, o.wreath); return A; };
export const niko = (S, face, pos, ry = 0) => mk(S, NIKO, 'niko', face, pos, ry, 0.72);
export const fisher = (S, face, pos, ry = 0, stone = false) => mk(S, stone ? { ...FISHER, ...STONE, hairCol: 0x8a8a84, beardCol: 0x8a8a84, outfit: [['bandana', { col: 0x8a8a84 }], ['vest', { col: 0x84847e }]] } : FISHER, stone ? 'fisherS' : 'fisher', face, pos, ry, 1);
export const priest = (S, face, pos, ry = 0) => mk(S, PRIEST, 'priest', face, pos, ry, 1);
export const town = (S, i, face, pos, ry = 0) => mk(S, TOWN(i), 'town' + i, face, pos, ry, 1);
export const GS = 5;
export const gorgon = (S, face = 'evil', pos = TH62.gorgon, ry = 0, s = GS, name = 'gorgon', stone = false) => { const A = mk(S, stone ? STONE : GORGON, name, face, pos, ry, s); gorgonParts62(A, { stone });
  A.U = (t, ...poses) => { A.pose(ps({ bob: Math.sin(t * 1.3) * 0.03, nod: Math.sin(t * 0.9) * 1.5, tilt: Math.sin(t * 0.7) * 1.2 }, ...poses)); if (!stone) A.hiss(t, 1, A.dance || 0); }; return A; };
export const GP = { stand: { rUp: 10, lUp: 12 }, loom: { lean: 14, nod: 24, rUp: 14, lUp: 16, rFwd: 8, lFwd: 8 }, claws: { lean: 10, nod: 18, rFwd: 70, lFwd: 70, rUp: 28, lUp: 28 }, point: { lean: 8, nod: 16, rFwd: 84, rUp: -6, lUp: 14 },
  roar: { lean: 10, nod: -8, rUp: 46, lUp: 52, rFwd: 24, lFwd: 20 }, hips: { rUp: 34, lUp: 34, rFwd: -14, lFwd: -14 }, blind: { rFwd: 128, lFwd: 128, rUp: -16, lUp: -16, nod: -6, lean: -14 } };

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
// stone creeping up YOUR legs: st = stoneLegs(A); st(k) 0..1 (k 0.5 = the knees)
export const stoneLegs = (A) => { const m = new THREE.MeshStandardMaterial({ color: 0xa6a6a0, roughness: 1 }); const bs = [A.legR, A.legL].map(l => { const b = new THREE.Mesh(new THREE.BoxGeometry(1.08, 2, 1.08), m); b.geometry.translate(0, 1, 0); b.position.y = -2.02; b.castShadow = true; l.add(b); return b; }); return (k) => bs.forEach(b => { b.visible = k > 0.01; b.scale.y = Math.max(0.01, k); }); };

// ---- the world ----
export const FRONT = { sun: [-120, 78, 200], k: 0.85 };   // low sun behind the camera side: faces + building fronts glow
export const BACK = { sun: [60, 60, -220] };              // low sun over the sea behind the Gorgon: backlit, long shadows toward the camera
export const SIDE = { sun: [-220, 72, 50] };              // low west sun: side light (default for action)
export const world = (S, cam, o = {}) => { const E = thessa62(S, { ...SIDE, ...o }); cam.far = 2400; cam.updateProjectionMatrix(); return E; };
export const HERO = TH62.hero, G0 = TH62.gorgon, NK = TH62.niko, SELL = TH62.sell, JAR = TH62.jar, STAT = TH62.statue, HARP = TH62.harp;
export const OC = [0xff4a4a, 0x4a90ff, 0xffd23a, 0x3ad26a];   // A red, B blue, C yellow, D green
export const RED = 0xff5a6a, BLUE = 0x6ac8ff, GOLD = 0xffd23a, GREEN = 0x5aff8a, VIO = 0xc04aff;
// soft light on the Gorgon's face (light index 1)
export const gkey = (E, O, k = 2.6, i = 1) => { const h = hd(O); return E.key(h[0] + 3, h[1] - 2, h[2] + 14, k, i, 0xffe8d8, 90); };
// world position of a point in an avatar's head space (eyes ≈ [±0.2, 0.19, 0.6])
export const headPt = (A, x = 0, y = 0.19, z = 0.62) => { A.root.updateMatrixWorld(true); const v = A.headMesh.localToWorld(new THREE.Vector3(x, y, z)); return [v.x, v.y, v.z]; };
