// Episode 069 (I Chased a Present All Night) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, idle, run, walk, HAIR_COLORS, tinsel69, gift69, W69, hillY69, burst44, dust44, aura44 } from '../../engine/kit.js';

// Russ (narrator), 41: light skin, receding brown hair, stubble; teal striped pyjama top, navy pyjama trousers, a mustard scarf and brand-new ORANGE running shoes. TEAL + ORANGE.
export const RUSS = { skin: 'light', shirt: 0x2f9aa2, shirtStyle: 'stripes', pants: 0x34406e, pantsStyle: 'plain', hair: 'receding', hairCol: HAIR_COLORS.brown, beard: 'stubble', outfit: [['scarf', { col: 0xf2b830 }], ['boots', { col: 0xff6a1e }]] };
// Doug (the neighbour at number nine), 45: tan skin, blond crew cut, moustache; red tracksuit jacket, white headband + wristband, white trainers. RED + WHITE.
export const DOUG = { skin: 'tan', shirt: 0xd8281e, shirtStyle: 'jacket', pants: 0x1e2440, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.blonde, beard: 'mustache', beardCol: HAIR_COLORS.blonde, outfit: [['headband', { col: 0xfafafa }], ['wristband', { col: 0xfafafa }], ['boots', { col: 0xfafafa }]] };
// Mrs. Bell, 80: pale skin, white perm, wrinkles, glasses; purple sweater, pink scarf. PURPLE + PINK.
export const BELL = { skin: 'pale', shirt: 0x8a5ad0, shirtStyle: 'sweater', pants: 0x5a4a6a, pantsStyle: 'plain', hair: 'perm', hairCol: HAIR_COLORS.white, wrinkles: true, outfit: ['glasses', ['scarf', { col: 0xf9a8c4 }]] };
// Wendy (Russ's daughter), 8: light skin, auburn pigtails, freckles; sunflower-yellow pyjamas. YELLOW.
export const WENDY = { skin: 'light', shirt: 0xffd23a, shirtStyle: 'plain', pants: 0xffd23a, pantsStyle: 'plain', hair: 'pigtails', hairCol: HAIR_COLORS.auburn, freckles: true, rosy: true };
// the choir: four carollers in beanies and scarves
export const CHOIR = [
  { skin: 'brown', shirt: 0x2f6a3a, shirtStyle: 'jacket', pants: 0x2a2a34, pantsStyle: 'plain', hair: 'bun', hairCol: HAIR_COLORS.black, outfit: [['beanie', { col: 0xd8281e }], ['scarf', { col: 0xfbf6ee }]] },
  { skin: 'pale', shirt: 0x7a1e24, shirtStyle: 'jacket', pants: 0x3a3a44, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.gray, beard: 'full', beardCol: HAIR_COLORS.gray, wrinkles: true, outfit: [['scarf', { col: 0x2f8a4a }], 'glasses'] },
  { skin: 'yellow', shirt: 0x2a4a8a, shirtStyle: 'jacket', pants: 0x2a2a34, pantsStyle: 'plain', hair: 'bob', hairCol: HAIR_COLORS.darkbrown, outfit: [['earmuffs', { col: 0xfbf6ee }], ['scarf', { col: 0xd8281e }]] },
  { skin: 'tan', shirt: 0x9a4ad0, shirtStyle: 'jacket', pants: 0x3a3a44, pantsStyle: 'plain', hair: 'curly', hairCol: HAIR_COLORS.ginger, freckles: true, outfit: [['beanie', { col: 0x2f8a4a }], ['scarf', { col: 0xf2c030 }]] }];
export const CAST = { Russ: RUSS, Doug: DOUG, 'Mrs. Bell': BELL, Wendy: WENDY, 'Caroller 1': CHOIR[0], 'Caroller 2': CHOIR[1] };
export const CAST_SET = 'night';
// every parent in town, in pyjamas
const P_SH = [0x5a8ad8, 0xd8706a, 0x6ab07a, 0xb07ad8, 0xe8b85a, 0x4aa8a8, 0xd88ab0, 0x8a9ab0], P_HAIR = ['short', 'long', 'bun', 'crew', 'curly', 'bob', 'slick', 'lowbun', 'afro', 'ponytail'], P_SKIN = ['tan', 'light', 'yellow', 'pale', 'brown'], P_HC = ['brown', 'blonde', 'darkbrown', 'black', 'auburn', 'ginger'], P_ST = ['stripes', 'plaid', 'plain', 'sweater', 'hoodie'];
export const parentP = (i) => ({ skin: P_SKIN[i % 5], shirt: P_SH[(i * 3) % 8], shirtStyle: P_ST[(i * 2) % 5], pants: [0x3a4a7a, 0x6a4a5a, 0x4a5a4a, 0x5a5a6a][i % 4], pantsStyle: 'plain', hair: P_HAIR[(i * 7) % 10], hairCol: HAIR_COLORS[P_HC[(i * 5) % 6]], ...(i % 4 === 1 ? { beard: 'stubble' } : i % 4 === 3 ? { beard: 'mustache' } : {}), outfit: [i % 3 === 0 ? ['beanie', { col: P_SH[(i + 2) % 8], hair: true }] : i % 3 === 1 ? ['scarf', { col: P_SH[(i + 4) % 8] }] : ['earmuffs', { col: P_SH[(i + 5) % 8] }], ['boots', { col: [0x5a3a1e, 0x2a2a34, 0xd8a0b0][i % 3] }]] });

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const russ = (S, f, pos, ry = 0) => mk(S, RUSS, 'russ', f, pos, ry);
// Russ in his socks (no shoes): for the sock scenes
export const russSocks = (S, f, pos, ry = 0) => mk(S, { ...RUSS, outfit: [['scarf', { col: 0xf2b830 }]] }, 'russ', f, pos, ry);
export const doug = (S, f, pos, ry = 0) => mk(S, DOUG, 'doug', f, pos, ry);
export const bell = (S, f, pos, ry = 0) => mk(S, BELL, 'bell', f, pos, ry, 0.94);
export const wendy = (S, f, pos, ry = 0) => mk(S, WENDY, 'wendy', f, pos, ry, 0.72);
export const parent = (S, i, f, pos, ry = 0) => mk(S, parentP(i), 'parent' + i, f, pos, ry, 0.96 + (i % 3) * 0.03);
export const ps = (...a) => a.reduce((x, y) => addPose(x, y), {});
export const clamp01 = x => Math.max(0, Math.min(1, x));
export const ramp = (t, a, b) => clamp01((t - a) / (b - a));
export const sm = (t, a, b) => { const x = ramp(t, a, b); return x * x * (3 - 2 * x); };
export const lerp = (a, b, k) => a + (b - a) * k;
export const lerp3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
export const headOf = (A) => { A.root.updateWorldMatrix(true, true); return A.headMesh.getWorldPosition(new THREE.Vector3()); };
export const place = (A, x, y, z, ry) => { A.root.position.set(x, y, z); if (ry !== undefined) A.root.rotation.y = ry * D; };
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
export const hand = (A, side = 'R') => { const p = pinky(A, side); return [p.x, p.y, p.z]; };
export const hold = (obj, A, side = 'R', dy = 0, dx = 0, dz = 0) => { const p = pinky(A, side); obj.position.set(p.x + dx, p.y + dy, p.z + dz); };
// between both hands
export const hold2 = (obj, A, dy = 0, dz = 0) => { const a = pinky(A, 'R'), b = pinky(A, 'L'); obj.position.set((a.x + b.x) / 2, (a.y + b.y) / 2 + dy, (a.z + b.z) / 2 + dz); };
export const far = (cam) => { cam.far = 2600; cam.near = 0.3; cam.updateProjectionMatrix(); };
// the real 9:16 frame is tighter than the kit's rule of thumb (067 lesson): every lens is widened by LK
export const LK = 0.8;
export const C = (cam, p, a, b, la, lb, l1, l2) => camPath(cam, clamp01(p), a, b, la, lb, l1 * LK, (l2 ?? l1) * LK);
export const rnd = (seed) => { let s = seed * 9301 + 49297; return () => (s = (s * 9301 + 49297) % 233280) / 233280; };
export const rel = (O) => (x = 0, y = 0, z = 0) => [O[0] + x, O[1] + y, O[2] + z];
export const camAt = (cam, O) => (p, a, b, la, lb, l1, l2) => { const o = v => [O[0] + v[0], O[1] + v[1], O[2] + v[2]]; camPath(cam, clamp01(p), o(a), o(b), o(la), o(lb), l1 * LK, (l2 ?? l1) * LK); };
// close-up from the front / three-quarter of a character whatever way they face
export function faceCam(cam, p, h, ry, { dist = 6.8, lens = 34, side = 0.8, up = 0.2, push = 0.8, look = -0.3 } = {}) {
  p = clamp01(p); dist *= 1.16; const fx = Math.sin(ry * D), fz = Math.cos(ry * D), rx = fz, rz = -fx; const at = d => [h[0] + fx * d + rx * side, h[1] + up, h[2] + fz * d + rz * side];
  camPath(cam, p, at(dist), at(dist - push), [h[0], h[1] + look, h[2]], [h[0], h[1] + look + 0.02, h[2]], lens * LK); }

// ---- the world ----
// TW(S, cam, hub, { time }) builds Tinsel Hollow, points the shadow box at the hub and returns E with E.U(t) (ambient motion + snow round the camera)
export const TW = (S, cam, O = [0, 0, 0], o = {}) => { const E = tinsel69(S, o); far(cam); E.focus(O[0], O[2], O[1] || 0); E.U = (t) => E.update(t, cam); return E; };
export { W69, hillY69 };

// ---- movement ----
// travel along a straight line from a to b between t0 and t1 (eased at both ends by e); returns [x, y, z, ryDeg, moving 0/1, u]
export const go = (t, a, b, t0, t1, e = 0) => { let u = clamp01((t - t0) / (t1 - t0)); if (e) u = u * u * (3 - 2 * u) * e + u * (1 - e); const ry = Math.atan2(b[0] - a[0], b[2] - a[2]) / D; return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u), ry, t >= t0 && t < t1 ? 1 : 0, u]; };
// an avatar running a → b (run cycle matched to the speed: one stride ≈ 6.2 studs per unit of speed)
export const runTo = (A, t, a, b, t0, t1, { amp = 46, extra = {}, e = 0 } = {}) => { const [x, y, z, ry, mv] = go(t, a, b, t0, t1, e); place(A, x, y, z, ry); const v = Math.hypot(b[0] - a[0], b[2] - a[2]) / Math.max(0.01, t1 - t0); const sp = Math.max(0.9, v / 7.6); A.pose(mv ? ps(walk(t, sp, amp), { lean: amp > 40 ? 10 : 3 }, extra) : ps(idle(t, 1, 1), extra)); return mv; };
// a present running a → b
export const giftTo = (G, t, a, b, t0, t1, o = {}) => { const [x, y, z, ry, mv] = go(t, a, b, t0, t1); G.position.set(x, y, z); G.rotation.y = ry * D; G.userData.anim(t, { run: mv ? 22 : 0, ...o }); return mv; };
export const setG = (G, x, y, z, ry = 0) => { G.position.set(x, y, z); G.rotation.y = ry * D; };

// ---- the presents ----
export const goldBox = (S) => { const g = gift69({ w: 2.5, h: 2.2, d: 2.3, paper: '#e8b020', alt: '#ffe27a', pat: 'star', rib: 0xd8281e, num: '9', legs: 1.0, tagS: 1.25 }); S.add(g); return g; };
export const greenBox = (S) => { const g = gift69({ w: 1.25, h: 1.0, d: 1.15, paper: '#2f9a4a', alt: '#bfe8a0', pat: 'dot', rib: 0xfbf6ee, num: '6', legs: 0.42, dent: true, tagS: 1.5 }); S.add(g); g.userData.anim(0, { tagK: 1 }); return g; };
export const box = (S, i = 0, o = {}) => { const g = gift69({ w: 1.5 + (i % 3) * 0.4, h: 1.3 + (i % 2) * 0.5, d: 1.5 + (i % 4) * 0.2, paper: ['#d8281e', '#3a7ad8', '#9a4ad0', '#f2f2f6', '#2ab8b0', '#f27a9a'][i % 6], alt: ['#fbf6ee', '#bfe0ff', '#e8c8ff', '#d8281e', '#ffffff', '#ffffff'][i % 6], pat: ['stripe', 'dot', 'star'][i % 3], rib: [0xf2c030, 0xfbf6ee, 0xf2c030, 0x2f8a4a, 0xd8281e, 0xfbf6ee][i % 6], tag: false, legs: 0.8, ...o }); S.add(g); return g; };

// ---- effects ----
export const sparks = (S, col = 0xffd060, n = 40) => { const b = burst44(S, n, col); return (t, o, t0, speed = 8, life = 0.6, size = 0.5) => b(t, o, t0, { speed, size, life, up: 2, grav: 9 }); };
export const puff = (S, n = 12, col = 0xeef4ff) => { const d = dust44(S, n, col); return (t, o, t0, r = 3, life = 0.9) => d(t, o, t0, Math.min(r, 3.4), life); };
export const motes = (S, col = 0xffe070, n = 40) => { const a = aura44(S, n, col); return (t, o, k = 1, r = 1.3, h = 3.2, size = 0.32) => a(t, o, k, r, h, size); };
// a 2–4 frame white flash for the biggest hit: fl = flash(S, cam); fl(t, t0)
export const flash = (S, cam) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(40, 60), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false })); m.renderOrder = 999; S.add(m); return (t, t0, len = 0.07) => { const u = t - t0; m.visible = u >= 0 && u < len * 2; if (!m.visible) return; m.material.opacity = u < len ? 0.95 : 0.95 * (1 - (u - len) / len); const d = new THREE.Vector3(); cam.getWorldDirection(d); m.position.copy(cam.position).addScaledVector(d, 2); m.quaternion.copy(cam.quaternion); }; };
// build two (or more) sets in one shot and cut between them (each part gets its own local t, d)
export const scene = (S, build) => { const n0 = S.children.length; const E = build(); const objs = S.children.slice(n0).map(o => [o, o.visible]); const bg = S.background, fog = S.fog, lk = S.userData.look; return { E, on(v) { objs.forEach(([o, vis]) => { o.visible = v && vis; }); if (v) { S.background = bg; S.fog = fog; S.userData.look = lk; } } }; };
// poses
export const SITP = { rLeg: 88, lLeg: 88, rFwd: 14, lFwd: 14 };
export const CHEER = (t, k = 1, s = 0) => ({ rUp: 130 + Math.sin(t * 9 + s) * 18 * k, lUp: 130 - Math.sin(t * 9 + s) * 18 * k, bob: Math.abs(Math.sin(t * 8 + s)) * 0.16 * k });
export const GRAB = (k = 1) => ({ rFwd: 80 * k, lFwd: 80 * k, rUp: -8 * k, lUp: -8 * k, lean: 22 * k });
// lying face-down (dive / tackle): tips the whole avatar forward about its feet; k 0…1
export const prone = (A, k) => { A.root.rotation.order = 'YXZ'; A.root.rotation.x = k * 86 * D; };
// on its back
export const supine = (A, k) => { A.root.rotation.order = 'YXZ'; A.root.rotation.x = -k * 84 * D; };
