// Episode 063 (I Became King of the Pigeons) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS, crumb63, pier63, yard63, nook63, flock63, bird63, capCrown63, hubcap63, bucket63, cone63, crownFor, armchair63, burst44, dust44, aura44, C63, P63, N63, Y63, GOLD63 } from '../../engine/kit.js';

// Dale (narrator), 41: light skin, receding ginger hair + ginger mustache, cream tee under moss-green overalls, yellow rubber gloves, dark boots. MOSS + YELLOW.
export const DALE = { skin: 'light', shirt: 0xf2ecd8, shirtStyle: 'tee', pants: 0x55783a, pantsStyle: 'plain', hair: 'receding', hairCol: HAIR_COLORS.ginger, beard: 'mustache', beardCol: HAIR_COLORS.ginger, outfit: [['overalls', { col: 0x55783a }], ['gloves', { col: 0xf2c21e }], ['boots', { col: 0x33333a }]] };
// Rhonda (the Queen of the Gulls), 43: brown skin, dark braids, coral lifeguard jacket, white trousers, aqua belt + wristband; crown = an aqua sand bucket. CORAL + AQUA.
export const RHONDA = { skin: 'brown', shirt: 0xf0604a, shirtStyle: 'jacket', pants: 0xf2eee2, pantsStyle: 'plain', hair: 'braids', hairCol: HAIR_COLORS.darkbrown, outfit: [['belt', { col: 0x3ad0c8 }], ['wristband', { col: 0x3ad0c8 }]] };
// Dad, 70: white balding hair + walrus moustache, navy striped shirt, white captain's cap.  Dot (sister, scale 5): ginger ponytail, freckles, yellow sweater, teal trousers.
export const DAD = { skin: 'light', shirt: 0x2a4a8a, shirtStyle: 'stripes', pants: 0xe8e0cc, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.white, beard: 'walrus', beardCol: HAIR_COLORS.white, wrinkles: true, outfit: [['cap', { col: 0xf6f2e6 }]] };
export const DOT = { skin: 'light', shirt: 0xf2c21e, shirtStyle: 'sweater', pants: 0x2a8a8a, pantsStyle: 'plain', hair: 'ponytail', hairCol: HAIR_COLORS.ginger, freckles: true, rosy: true, blob: false };
// Mr. Voss (boss), 55: tan, slick black hair, grey blazer, red tie.   Iris (the date): yellow skin, auburn bob, glasses, violet sweater.
export const BOSS = { skin: 'tan', shirt: 0x5c5c68, shirtStyle: 'blazer', pants: 0x3a3a44, pantsStyle: 'plain', hair: 'slick', hairCol: HAIR_COLORS.black, wrinkles: true, outfit: [['tie', { col: 0xc8281e }]] };
export const IRIS = { skin: 'yellow', shirt: 0x8a5ad0, shirtStyle: 'sweater', pants: 0x3a3a52, pantsStyle: 'plain', hair: 'bob', hairCol: HAIR_COLORS.auburn, outfit: ['glasses'] };
// Mavis (mother-in-law), 68: brown skin, silver perm, wrinkles, magenta sweater, pearls-white scarf; crown = a traffic cone.   Gus (fry vendor): tan, red striped tee, white apron, red cap.
export const MAVIS = { skin: 'brown', shirt: 0xc83a8a, shirtStyle: 'sweater', pants: 0x4a2a5a, pantsStyle: 'plain', hair: 'perm', hairCol: HAIR_COLORS.silver, wrinkles: true, outfit: ['glasses', ['scarf', { col: 0xfaf6ee }]] };
export const GUS = { skin: 'tan', shirt: 0xe8342a, shirtStyle: 'stripes', pants: 0x3a3a44, pantsStyle: 'plain', hair: 'curly', hairCol: HAIR_COLORS.black, beard: 'stubble', outfit: [['apron', { col: 0xfaf6ee }], ['cap', { col: 0xe8342a }]] };
export const KID = { skin: 'tan', shirt: 0x3a9ad8, shirtStyle: 'stripes', pants: 0x3a4a7a, pantsStyle: 'plain', hair: 'puffs', hairCol: HAIR_COLORS.black, rosy: true };
export const CAST = { Dale: DALE, Rhonda: RHONDA, Dad: DAD, 'Dot (×5)': DOT, 'Mr. Voss': BOSS, Iris: IRIS, Mavis: MAVIS, Gus: GUS };
const CROWD_SH = [0x3a6ab0, 0xd8a040, 0x9a5ab0, 0x5a9a6a, 0xd8706a, 0x4a9aa0], CROWD_HAIR = ['short', 'long', 'bun', 'crew', 'curly', 'afro'], CROWD_SKIN = ['tan', 'light', 'yellow', 'pale', 'brown'], CROWD_HC = ['brown', 'blonde', 'darkbrown', 'gray', 'black', 'auburn'], CROWD_ST = ['tee', 'shirt', 'plaid', 'sweater', 'hoodie'];
export const crowdP = (i) => ({ skin: CROWD_SKIN[i % 5], shirt: CROWD_SH[(i * 3) % 6], shirtStyle: CROWD_ST[(i * 2) % 5], pants: [0x4a3a5a, 0x4a3a2a, 0x3a3a40][i % 3], hair: CROWD_HAIR[(i * 5) % 6], hairCol: HAIR_COLORS[CROWD_HC[(i * 4) % 6]], ...(i % 3 === 1 ? { outfit: ['glasses'] } : {}), ...(i % 4 === 2 ? { wrinkles: true } : {}) });

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const towns = (S, i, f, pos, ry = 0) => mk(S, crowdP(i), 'town' + i, f, pos, ry, 0.94 + (i % 3) * 0.04);
export const ps = (...a) => a.reduce((x, y) => addPose(x, y), {});
export const clamp01 = x => Math.max(0, Math.min(1, x));
export const ramp = (t, a, b) => clamp01((t - a) / (b - a));
export const sm = (t, a, b) => { const x = ramp(t, a, b); return x * x * (3 - 2 * x); };
export const lerp = (a, b, k) => a + (b - a) * k;
export const lerp3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
export const headOf = (A) => { A.root.updateWorldMatrix(true, true); return A.headMesh.getWorldPosition(new THREE.Vector3()); };
export const place = (A, x, y, z, ry) => { A.root.position.set(x, y, z); if (ry !== undefined) A.root.rotation.y = ry * D; };
export function faceCam(cam, p, h, ry, { dist = 6.8, lens = 34, side = 0.8, up = 0.2, push = 0.8, look = -0.3 } = {}) {
  p = clamp01(p); dist *= 1.16; const fx = Math.sin(ry * D), fz = Math.cos(ry * D), rx = fz, rz = -fx; const at = d => [h[0] + fx * d + rx * side, h[1] + up, h[2] + fz * d + rz * side];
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
export const hand = (A, side = 'R') => { const p = pinky(A, side); return [p.x, p.y, p.z]; };
export const hold = (obj, A, side = 'R', dy = 0, dx = 0, dz = 0) => { const p = pinky(A, side); obj.position.set(p.x + dx, p.y + dy, p.z + dz); };
export const far = (cam) => { cam.far = 2400; cam.near = 0.3; cam.updateProjectionMatrix(); };
export const C = (cam, p, ...a) => camPath(cam, clamp01(p), ...a);
export const rnd = (seed) => { let s = seed * 9301 + 49297; return () => (s = (s * 9301 + 49297) % 233280) / 233280; };

// ---- worlds ----
export const SQ = (S, cam, o = {}) => { const E = crumb63(S, { time: 'golden', ...o }); far(cam); return E; };
export const PR = (S, cam, o = {}) => { const E = pier63(S, o); far(cam); return E; };
export const YD = (S, cam, o = {}) => { const E = yard63(S, o); far(cam); return E; };

// ---- people ----
// Dale with his crown: 'cap' (bottle cap), 'hub' (hubcap) or none
export const dale = (S, f, pos, ry = 0, crown = null) => { const A = mk(S, DALE, 'dale', f, pos, ry); if (crown === 'cap') A.crown = crownFor(A, capCrown63(0.5), 0.6, 0.12); if (crown === 'hub') A.crown = crownFor(A, hubcap63(1.05), 0.6, 0.1); return A; };
export const rhonda = (S, f, pos, ry = 0, crown = true) => { const A = mk(S, RHONDA, 'rhonda', f, pos, ry); if (crown) A.crown = crownFor(A, bucket63(), 0.56, -0.1); return A; };
export const SITC = { rLeg: 88, lLeg: 88, rUp: 24, lUp: 24, rFwd: 18, lFwd: 18 };   // sitting in an armchair, forearms on the rests
// Dale in his armchair: K.g (group: move / tilt it), K.A (Dale). seat(t) re-seats him after the chair moved.
export const throne = (S, f, pos, ry = 0, crown = 'cap', col = 0x9a3a4a) => { const g = new THREE.Group(); S.add(g); const ch = armchair63(col); g.add(ch); const A = makeAvatar({ ...DALE, name: 'dale', face: f }); A._f = f; A.s = 1; g.add(A.root); A.root.position.set(0, 0.24, 0.05); if (crown === 'cap') A.crown = crownFor(A, capCrown63(0.5), 0.6, 0.12); if (crown === 'hub') A.crown = crownFor(A, hubcap63(1.05), 0.6, 0.1); g.position.set(...pos); g.rotation.y = ry * D; return { g, A, ch }; };

// ---- birds ----
// n stable random spots in a rect [x0, x1, z0, z1], keeping out of the circles in `holes` [[x, z, r], …]; each spot = [x, z, r1, r2, y]
export const spots = (n, [x0, x1, z0, z1], seed = 1, holes = [], y = 0) => { const R = rnd(seed); const out = []; let guard = 0; while (out.length < n && guard++ < n * 40) { const x = x0 + R() * (x1 - x0), z = z0 + R() * (z1 - z0); const a = R(), b = R(); if (holes.some(([hx, hz, r]) => (x - hx) ** 2 + (z - hz) ** 2 < r * r)) continue; out.push([x, z, a, b, y]); } return out; };
// spots along a line a → b (a rail, a roof edge, a statue's arm): [x, y, z] ends
export const perch = (n, a, b, seed = 1, jit = 0.1) => { const R = rnd(seed); return [...Array(n)].map((_, i) => { const u = (i + 0.5) / n; return [lerp(a[0], b[0], u) + (R() - 0.5) * jit, lerp(a[2], b[2], u) + (R() - 0.5) * jit, R(), R(), lerp(a[1], b[1], u)]; }); };
// a standing bird at spot s: looks at `at` [x, z] (or keeps ry), pecks now and then (peck), bows by bow(i, s, t) 0..1, hops by hop(i, s, t) (height)
export const stand = (sp, { at, ry, peck = 1, bow, hop, still = 0, fly } = {}) => (i, t, f) => { const s = sp[i]; if (!s) return null; const [x, z, r, r2, y] = s; const tg = typeof at === 'function' ? at(t, i, s) : at; const a = tg ? Math.atan2(tg[0] - x, tg[1] - z) : (ry ?? r * 6.283); const b = bow ? bow(i, s, t) : 0; const q = 1 - still;
  const pk = peck ? Math.max(0, Math.sin(t * (1.3 + r * 1.6) + f.ph * 3) - 0.8) * 5 * peck * (1 - b) * q : 0; const h = hop ? hop(i, s, t) : 0; const fl = fly ? fly(i, s, t) : (h > 0.05 ? 1 : 0);
  return { x, y: (y || 0) + h, z, ry: a + Math.sin(t * 0.7 + f.ph) * 0.22 * (1 - b) * q * (tg ? 0.5 : 1), pitch: b * 0.9 + pk * 0.75 + Math.sin(t * (5 + r2 * 3) + f.ph) * 0.035 * q, fly: fl }; };
// a flying swarm circling centre c ([x, y, z] or fn(t)): r = [rx, ry, rz], speed
export const swarm = (c, { r = [8, 3, 8], speed = 1, dir = 1 } = {}) => (i, t, f) => { const o = typeof c === 'function' ? c(t) : c; const a = f.ph + t * speed * (0.5 + f.r * 0.7) * dir; const k = 0.35 + f.r2 * 0.65; return { x: o[0] + Math.cos(a) * r[0] * k, y: o[1] + Math.sin(a * 1.3 + f.ph * 2) * r[1] * 0.5 + (f.r - 0.5) * r[1], z: o[2] + Math.sin(a) * r[2] * k, ry: -a * dir + (dir < 0 ? Math.PI : 0), roll: -0.4 * dir, pitch: -0.1, fly: 1 }; };
// birds flying in formation with something (an armchair): a dome of fixed offsets around c, all heading `heading` (rad)
export const escort = (c, { r = [5, 3, 4], heading = Math.PI / 2, up = 6.4, back = 0, side = 0 } = {}) => (i, t, f) => { const o = typeof c === 'function' ? c(t) : c; const a = f.ph, k = Math.sqrt(f.r2); const bx = Math.cos(a) * r[0] * k; let bz = Math.sin(a) * r[2] * k; if (side) bz = side * (Math.abs(bz) + 2.5); const tr = back * f.r * f.r; return { x: o[0] + bx - Math.sin(heading) * tr, y: o[1] + up + f.r * r[1] + Math.sin(t * 3 + f.ph) * 0.3 - tr * 0.08, z: o[2] + bz - Math.cos(heading) * tr, ry: heading + Math.sin(t * 2 + f.ph) * 0.15, pitch: -0.15, fly: 1, flap: 22 }; };
// blend two bird states
export const mixB = (a, b, k) => { if (!a) return b; if (!b) return a; if (k <= 0) return a; if (k >= 1) return b; let dr = b.ry - a.ry; dr = Math.atan2(Math.sin(dr), Math.cos(dr)); return { x: lerp(a.x, b.x, k), y: lerp(a.y || 0, b.y || 0, k) + Math.sin(k * Math.PI) * 1.2, z: lerp(a.z, b.z, k), ry: a.ry + dr * k, pitch: lerp(a.pitch || 0, b.pitch || 0, k), roll: lerp(a.roll || 0, b.roll || 0, k), fly: Math.max(k > 0.02 && k < 0.98 ? 1 : 0, lerp(a.fly || 0, b.fly || 0, k)) }; };
// several groups in one flock: parts = [[count, fn], …]
export const parts = (list) => { const idx = []; list.forEach(([n, fn], g) => { for (let j = 0; j < n; j++) idx.push([g, j]); }); return (i, t, f) => { const e = idx[i]; if (!e) return null; return list[e[0]][1](e[1], t, f); }; };
export const flock = (S, n, kind = 'pigeon', o = {}) => flock63(S, n, kind, o);
// one hero bird: B.g (group), B.set(t, { fly, pitch }), put(x, y, z, ryDeg)
export const hero = (S, kind = 'pigeon', s = 1, tint) => { const g = bird63(kind, { s, ...(tint ? { tint } : {}) }); S.add(g); return { g, h: g.userData.h, set: (t, o) => g.userData.set(t, o), put(x, y, z, ry = 0) { g.position.set(x, y, z); g.rotation.y = ry * D; } }; };
// where a bird sits on top of an avatar's head
export const onHead = (A, dy = 0.66) => { const v = headOf(A); return [v.x, v.y + dy * (A.s || 1), v.z]; };

export const sparks = (S, col = 0xffd060, n = 40) => { const b = burst44(S, n, col); return (t, o, t0, speed = 8, life = 0.6, size = 0.5) => b(t, o, t0, { speed, size, life, up: 2, grav: 9 }); };
export const puff = (S, n = 16, col = 0xd8c8a8) => { const d = dust44(S, n, col); return (t, o, t0, r = 5, life = 1.1) => d(t, o, t0, r, life); };
export const motes = (S, col = GOLD63, n = 40) => { const a = aura44(S, n, col); return (t, o, k = 1, r = 1.3, h = 3.2, size = 0.32) => a(t, o, k, r, h, size); };
// build two (or more) sets in one shot and cut between them (each part gets its own local t, d)
export const scene = (S, build) => { const n0 = S.children.length; const E = build(); const objs = S.children.slice(n0).map(o => [o, o.visible]); const bg = S.background, fog = S.fog, look = S.userData.look; return { E, on(v) { objs.forEach(([o, vis]) => { o.visible = v && vis; }); if (v) { S.background = bg; S.fog = fog; S.userData.look = look; } } }; };
export const multi = (fns, cuts) => (S, cam) => { const sc = fns.map(f => scene(S, () => f(S, cam))); return (t, d) => { let k = 0; while (k < cuts.length && t >= d * cuts[k]) k++; sc.forEach((s, i) => s.on(i === k)); const t0 = k ? d * cuts[k - 1] : 0, t1 = k < cuts.length ? d * cuts[k] : d; sc[k].E(t - t0, t1 - t0); }; };
export const two = (fa, fb, cut = 0.5) => multi([fa, fb], [cut]);
export { C63, P63, N63, Y63 };
