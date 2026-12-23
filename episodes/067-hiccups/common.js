// Episode 067 (I Got the Hiccups at My Wedding) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS, vale67, room67, pop67, V67, FIZZ67, burst44, dust44, aura44 } from '../../engine/kit.js';

// Poppy (narrator, the bride), 29: tan skin, auburn bun, freckles; white tee + blocky white gown, coral belt, tiara + veil. WHITE + CORAL (+ her sunflower bouquet).
export const POPPY = { skin: 'tan', shirt: 0xfdfaf2, shirtStyle: 'tee', pants: 0xfdfaf2, pantsStyle: 'plain', hair: 'bun', hairCol: HAIR_COLORS.auburn, freckles: true, rosy: true, outfit: [['gown', {}], ['belt', { col: 0xf0604a }], ['veil', {}]] };
// Ollie (the groom), 31: brown skin, black afro, glasses, powder-blue blazer, navy trousers, sunflower-yellow bow tie. POWDER BLUE + YELLOW.
export const OLLIE = { skin: 'brown', shirt: 0x8ab8e8, shirtStyle: 'blazer', pants: 0x2a3a6a, pantsStyle: 'plain', hair: 'afro', hairCol: HAIR_COLORS.black, outfit: ['glasses', ['bowtie', { col: 0xffd21e }]] };
// The minister, 70: light skin, white balding hair + full white beard, wrinkles, glasses, black blazer, purple stole. BLACK + PURPLE.
export const MINISTER = { skin: 'light', shirt: 0x26262e, shirtStyle: 'blazer', pants: 0x1e1e24, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.white, beard: 'full', beardCol: HAIR_COLORS.white, wrinkles: true, outfit: ['glasses', ['sash', { col: 0x8a5ad0 }]] };
// Grandma, 78: pale skin, silver perm, wrinkles, lavender sweater, pink scarf, glasses. LAVENDER.
export const GRANDMA = { skin: 'pale', shirt: 0xb89ae0, shirtStyle: 'sweater', pants: 0x6a5a8a, pantsStyle: 'plain', hair: 'perm', hairCol: HAIR_COLORS.silver, wrinkles: true, outfit: ['glasses', ['scarf', { col: 0xf9a8c4 }]] };
// The farmer, 55: light skin, salt-and-pepper crew cut, walrus moustache, red plaid shirt, denim overalls, straw hat, boots. RED PLAID + DENIM.
export const FARMER = { skin: 'light', shirt: 0xc8342a, shirtStyle: 'plaid', pants: 0x3a5a9a, pantsStyle: 'jeans', hair: 'crew', hairCol: HAIR_COLORS.saltpepper, beard: 'walrus', beardCol: HAIR_COLORS.saltpepper, wrinkles: true, outfit: [['overalls', { col: 0x3a5a9a }], ['cowboyhat', { col: 0xd8b060 }], ['boots', { col: 0x5a3a1e }]] };
// The birthday boy, 8: yellow skin, blond spiky hair, blue striped tee, coral swim shorts, party hat.
export const BOY = { skin: 'yellow', shirt: 0x3a9ad8, shirtStyle: 'stripes', pants: 0xf0604a, pantsStyle: 'plain', hair: 'spiky', hairCol: HAIR_COLORS.blonde, freckles: true, rosy: true, outfit: [['partyhat', {}]] };
// Somebody's grandpa (on the lilo): pale, grey balding hair, moustache, mint hawaiian shirt, yellow shorts, sunglasses.
export const GRANDPA = { skin: 'pale', shirt: 0x4ae8d8, shirtStyle: 'hawaiian', pants: 0xffd21e, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.gray, beard: 'mustache', beardCol: HAIR_COLORS.gray, wrinkles: true, outfit: ['sunglasses'] };
// The mailman, 45: brown skin, buzz cut, goatee, blue uniform, navy cap, satchel.
export const MAILMAN = { skin: 'brown', shirt: 0x5a8ad8, shirtStyle: 'uniform', pants: 0x2a3a6a, pantsStyle: 'plain', hair: 'buzz', hairCol: HAIR_COLORS.black, beard: 'goatee', outfit: [['cap', { col: 0x2a3a6a }], ['satchel', { col: 0x8a5a2a }]] };
// The chili man (a tourist at the zoo), 40: pale, blond comb-over, orange hawaiian shirt, khaki shorts, green cap.
export const CHILI = { skin: 'pale', shirt: 0xf2802a, shirtStyle: 'hawaiian', pants: 0xc8b88a, pantsStyle: 'plain', hair: 'combover', hairCol: HAIR_COLORS.blonde, beard: 'stubble', outfit: [['cap', { col: 0x3a8a3a }]] };
export const BABY = { skin: 'light', shirt: 0xffe14a, shirtStyle: 'plain', pants: 0xffe14a, pantsStyle: 'plain', hair: 'tuft', hairCol: HAIR_COLORS.blonde, rosy: true, blob: false };
export const FISHER = { skin: 'tan', shirt: 0xf2c21e, shirtStyle: 'jacket', pants: 0x4a5a3a, pantsStyle: 'plain', hair: 'slick', hairCol: HAIR_COLORS.gray, beard: 'full', beardCol: HAIR_COLORS.gray, wrinkles: true, outfit: [['beanie', { col: 0x2a6a8a }]] };
export const PILOT = { skin: 'yellow', shirt: 0x8a5a2a, shirtStyle: 'jacket', pants: 0x4a3a2a, pantsStyle: 'plain', hair: 'ponytail', hairCol: HAIR_COLORS.ginger, outfit: ['goggles', ['scarf', { col: 0xfdfaf0 }]] };
export const VENDOR = { skin: 'tan', shirt: 0xe8342a, shirtStyle: 'stripes', pants: 0x3a3a44, pantsStyle: 'plain', hair: 'curly', hairCol: HAIR_COLORS.black, outfit: [['apron', { col: 0xfaf6ee }], ['cap', { col: 0x4ae8d8 }]] };
export const HOTDOG = { skin: 'light', shirt: 0xffd21e, shirtStyle: 'tee', pants: 0x3a3a44, pantsStyle: 'plain', hair: 'receding', hairCol: HAIR_COLORS.darkbrown, beard: 'mustache', outfit: [['apron', { col: 0xc8342a }], 'chefhat'] };
export const KID2 = { skin: 'brown', shirt: 0xf24a8a, shirtStyle: 'tee', pants: 0x4ae8d8, pantsStyle: 'plain', hair: 'puffs', hairCol: HAIR_COLORS.black, rosy: true, outfit: [['partyhat', { col: 0x4ae8d8, dot: 0xf24a8a }]] };
export const KID3 = { skin: 'light', shirt: 0x5ac86a, shirtStyle: 'tee', pants: 0x3a4a7a, pantsStyle: 'plain', hair: 'bob', hairCol: HAIR_COLORS.ginger, freckles: true, outfit: [['partyhat', { col: 0xffd21e, dot: 0x9a6ad8 }]] };
export const MOM = { skin: 'light', shirt: 0x5ac8a8, shirtStyle: 'sweater', pants: 0x3a4a7a, pantsStyle: 'jeans', hair: 'long', hairCol: HAIR_COLORS.blonde };
export const CAST = { Poppy: POPPY, Ollie: OLLIE, 'The minister': MINISTER, Grandma: GRANDMA, 'The farmer': FARMER, 'Birthday boy': BOY, "Somebody's grandpa": GRANDPA, 'The mailman': MAILMAN, 'Chili man': CHILI };
// wedding guests: dressed-up generics
const G_SH = [0x3a6ab0, 0xd8a040, 0x9a5ab0, 0x5a9a6a, 0xd8706a, 0x4a9aa0, 0x6a6a7a, 0xe8c8d8], G_HAIR = ['short', 'long', 'bun', 'crew', 'curly', 'bob', 'slick', 'lowbun'], G_SKIN = ['tan', 'light', 'yellow', 'pale', 'brown'], G_HC = ['brown', 'blonde', 'darkbrown', 'gray', 'black', 'auburn'], G_ST = ['blazer', 'shirt', 'sweater', 'blazer', 'jacket'];
export const guestP = (i) => ({ skin: G_SKIN[i % 5], shirt: G_SH[(i * 3) % 8], shirtStyle: G_ST[(i * 2) % 5], pants: [0x3a3a52, 0x4a3a2a, 0x2a2a30, 0x5a5a6a][i % 4], hair: G_HAIR[(i * 5) % 8], hairCol: HAIR_COLORS[G_HC[(i * 4) % 6]], ...(i % 3 === 1 ? { outfit: [['tie', { col: [0xc8281e, 0xffd21e, 0x4ae8d8][i % 3] }]] } : i % 3 === 2 ? { outfit: ['glasses'] } : {}), ...(i % 4 === 2 ? { wrinkles: true } : {}) });

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const guest = (S, i, f, pos, ry = 0) => mk(S, guestP(i), 'guest' + i, f, pos, ry, 0.94 + (i % 3) * 0.04);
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
export const far = (cam) => { cam.far = 2800; cam.near = 0.3; cam.updateProjectionMatrix(); };
// the real 9:16 frame is about a quarter tighter than the kit's rule of thumb: every lens in this episode is widened by LK
export const LK = 0.8;
export const C = (cam, p, a, b, la, lb, l1, l2) => camPath(cam, clamp01(p), a, b, la, lb, l1 * LK, (l2 ?? l1) * LK);
export const rnd = (seed) => { let s = seed * 9301 + 49297; return () => (s = (s * 9301 + 49297) % 233280) / 233280; };
// positions relative to a mark of the vale: const P = rel(V67.corn); P(1, 0, 2) → world [x, y, z]
export const rel = (O) => (x = 0, y = 0, z = 0) => [O[0] + x, O[1] + y, O[2] + z];
// camera relative to a mark: K = camAt(cam, O); K(p, from, to, lookFrom, lookTo, lensA, lensB)
export const camAt = (cam, O) => (p, a, b, la, lb, l1, l2) => { const o = v => [O[0] + v[0], O[1] + v[1], O[2] + v[2]]; camPath(cam, clamp01(p), o(a), o(b), o(la), o(lb), l1 * LK, (l2 ?? l1) * LK); };
// close-up from the front / three-quarter of a character whatever way they face
export function faceCam(cam, p, h, ry, { dist = 6.8, lens = 34, side = 0.8, up = 0.2, push = 0.8, look = -0.3 } = {}) {
  p = clamp01(p); dist *= 1.16; const fx = Math.sin(ry * D), fz = Math.cos(ry * D), rx = fz, rz = -fx; const at = d => [h[0] + fx * d + rx * side, h[1] + up, h[2] + fz * d + rz * side];
  camPath(cam, p, at(dist), at(dist - push), [h[0], h[1] + look, h[2]], [h[0], h[1] + look + 0.02, h[2]], lens); }

// ---- the world ----
export const VL = (S, cam, O, o = {}) => { const E = vale67(S, o); far(cam); E.focus(O[0], O[2], O[1] > 20 ? O[1] : 0); return E; };
export const RM = (S, cam, o = {}) => room67(S, o);

// ---- hiccups ----
// the jolt of a hiccup at T (add to a pose): shoulders jump, head jerks back, a little hop
export const HIC = (t, T, k = 1) => { const u = (t - (T - 0.16)) / 0.34; if (u < 0 || u > 1) return {}; const s = Math.sin(Math.min(1, u * 1.6) * Math.PI) * k; return { bob: 0.28 * s, rUp: 16 * s, lUp: 16 * s, nod: -16 * s, lean: -7 * s }; };
// pop out at T (squash to nothing in 0.09 s) / pop in at T (overshoot). Call every frame after place().
export const vanish = (A, t, T) => { const s = A.s || 1; const u = (t - T) / 0.09; if (u <= 0) { A.root.visible = true; A.root.scale.setScalar(s); return 1; } if (u >= 1) { A.root.visible = false; return 0; } A.root.visible = true; A.root.scale.set(s * (1 - u * 0.8), s * (1 + u * 0.35) * (1 - u * 0.6), s * (1 - u * 0.8)); return 1 - u; };
export const arrive = (A, t, T) => { const s = A.s || 1; const u = (t - T) / 0.3; if (u <= 0) { A.root.visible = false; return 0; } A.root.visible = true; const k = u >= 1 ? 1 : backOut(u); A.root.scale.set(s * (0.3 + 0.7 * k), s * k, s * (0.3 + 0.7 * k)); return Math.min(1, u); };
// a pop effect bound to a body: P = popper(S); P(t, A or [x, y, z], T, size, cam)
export const popper = (S, col = FIZZ67) => { const fx = pop67(S, col); let last = null; return (t, o, T, s = 1, cam) => { if (!Array.isArray(o)) { if (t <= T + 0.02 || !last) last = [o.root.position.x, o.root.position.y + 2.8 * (o.s || 1), o.root.position.z]; o = last; } fx(t, o, T, s, cam); }; };
// a landing after a pop-in at T: a little drop + knees
export const LAND = (t, T, k = 1) => { const u = (t - T) / 0.5; if (u < 0 || u > 1) return {}; const s = Math.sin(u * Math.PI) * (1 - u) * 1.6 * k; return { bob: -0.22 * s, lean: 8 * s, rUp: 26 * s, lUp: 26 * s, nod: 8 * s }; };
export const sparks = (S, col = 0xffd060, n = 40) => { const b = burst44(S, n, col); return (t, o, t0, speed = 8, life = 0.6, size = 0.5) => b(t, o, t0, { speed, size, life, up: 2, grav: 9 }); };
export const puff = (S, n = 16, col = 0xd8c8a8) => { const d = dust44(S, n, col); return (t, o, t0, r = 5, life = 1.1) => d(t, o, t0, r, life); };
export const motes = (S, col = FIZZ67, n = 40) => { const a = aura44(S, n, col); return (t, o, k = 1, r = 1.3, h = 3.2, size = 0.32) => a(t, o, k, r, h, size); };
// build two (or more) sets in one shot and cut between them (each part gets its own local t, d)
export const scene = (S, build) => { const n0 = S.children.length; const E = build(); const objs = S.children.slice(n0).map(o => [o, o.visible]); const bg = S.background, fog = S.fog, lk = S.userData.look; return { E, on(v) { objs.forEach(([o, vis]) => { o.visible = v && vis; }); if (v) { S.background = bg; S.fog = fog; S.userData.look = lk; } } }; };
export const multi = (fns, cuts) => (S, cam) => { const sc = fns.map(f => scene(S, () => f(S, cam))); return (t, d) => { let k = 0; while (k < cuts.length && t >= d * cuts[k]) k++; sc.forEach((s, i) => s.on(i === k)); const t0 = k ? d * cuts[k - 1] : 0, t1 = k < cuts.length ? d * cuts[k] : d; sc[k].E(t - t0, t1 - t0); }; };
export const two = (fa, fb, cut = 0.5) => multi([fa, fb], [cut]);
export { V67, FIZZ67 };

// ---- Poppy + props (appended helpers) ----
import { soda67, bouquet67, label55 } from '../../engine/kit.js';
const _m = (g, m) => { const o = new THREE.Mesh(g, m); o.castShadow = true; return o; };
const _mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.7, ...o });
// Poppy. mess: 0 = fresh, 1 = straw in her veil, 2 = straw + a corn cob
export const poppy = (S, f, pos, ry = 0, mess = 0) => { const A = mk(S, POPPY, 'poppy', f, pos, ry); if (mess) { const st = _mat(0xe2bc52); for (let i = 0; i < 7; i++) { const s = _m(new THREE.BoxGeometry(0.05, 0.05, 0.55), st); s.position.set(Math.sin(i * 2.3) * 0.5, 0.5 + (i % 3) * 0.12, Math.cos(i * 2.3) * 0.45 - 0.1); s.rotation.set(i, i * 1.7, i * 0.6); A.headMesh.add(s); }
    if (mess > 1) { const cob = _m(new THREE.CapsuleGeometry(0.13, 0.5, 4, 8), _mat(0xf2c81e)); cob.position.set(0.42, 0.8, -0.05); cob.rotation.z = -0.9; A.headMesh.add(cob); const hk = _m(new THREE.ConeGeometry(0.17, 0.5, 6), _mat(0x6aa83a)); hk.position.set(0.66, 0.62, -0.05); hk.rotation.z = -0.9 + Math.PI; A.headMesh.add(hk); } } return A; };
export const can = (S, col = 0xe8342a) => { const c = soda67(col); S.add(c); return c; };
export const bq = (S, s = 1) => { const b = bouquet67(s); S.add(b); return b; };
// drinking: can to the mouth, head back (k 0…1)
export const DRINK = (k = 1) => ({ rFwd: 118 * k, rUp: -16 * k, nod: -20 * k, lean: -5 * k });
// can in the right hand (follows the arm)
export const inHand = (c, A, side = 'R', dy = -0.2) => { const p = pinky(A, side); c.position.set(p.x, p.y + dy, p.z); c.rotation.y = A.root.rotation.y; };
// a wooden signpost with a board: lines as for label55
export const signpost = (S, pos, lines, { ry = 0, w = 5, h = 1.6, bg = '#fffbe8', fg = '#3a2a14', frame = '#8a5a2a', y = 4.4 } = {}) => { const g = new THREE.Group(); g.position.set(...pos); g.rotation.y = ry * D; S.add(g); const p = _m(new THREE.BoxGeometry(0.36, y + h / 2 + 0.4, 0.36), _mat(0x8a5a2a, { roughness: 0.9 })); p.position.y = (y + h / 2 + 0.4) / 2; g.add(p); const b = _m(new THREE.BoxGeometry(w + 0.3, h + 0.3, 0.2), _mat(0x8a5a2a, { roughness: 0.9 })); b.position.set(0, y, 0.2); g.add(b); const l = label55(lines, { w, h, bg, fg, frame, px: 1024 }); l.position.set(0, y, 0.32); g.add(l); return g; };
// the purple of someone holding their breath (k 0…1) — tints the head
export const purple = (A, k) => { A.faceMat.color.setRGB(1 - 0.32 * k, 1 - 0.5 * k, 1 - 0.05 * k); };
// the wedding guests on the benches (16 seats: 4 rows × 2 sides × 2). Seat 13 (front row, right of the aisle) is Grandma. stand = true: on their feet in front of the benches.
export const seatPos = (i) => { const r = i >> 2, side = i & 1 ? 1 : -1, s = (i >> 1) & 1; return [side * V67.seats[s], 0, V67.rows[r]]; };
export const guests = (S, { n = 16, f = 'happy', stand = false, skip = [] } = {}) => { const out = []; for (let i = 0; i < n; i++) { if (skip.includes(i)) { out.push(null); continue; } const p = seatPos(i); const A = i === 13 ? mk(S, GRANDMA, 'grandma', f, p, 180) : guest(S, i, f, p, 180); if (stand) A.root.position.z -= 1.9; else A.root.position.y = V67.seat - 1.5 + 0.02; A.seat = i; out.push(A); } return out; };
export const SITP = { rLeg: 88, lLeg: 88, rFwd: 16, lFwd: 16 };
