// Episode 043 (I Never Said It) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, idle, HAIR_COLORS, hush43, barber43, kitchen43, ridge43, balloon43, pole43, dryer43, brick43, dog41 } from '../../engine/kit.js';

// Sid, 57 (narrator; the barber who never says it): tan, balding grey hair, grey moustache, wrinkles, glasses, pale-blue shirt, dark-green apron.
export const SID = { skin: 'tan', shirt: 0xdfe8f2, shirtStyle: 'shirt', pants: 0x2a2e3a, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.gray, beard: 'mustache', wrinkles: true, outfit: ['glasses', ['apron', { col: 0x2f6a5c }]] };
// Josie, 22 (his daughter): tan, auburn ponytail, freckles, coral striped shirt, jeans, brown satchel. No coat.
export const JOSIE = { skin: 'tan', shirt: 0xe8604a, shirtStyle: 'stripes', pants: 0x3a5a8a, pantsStyle: 'jeans', hair: 'ponytail', hairCol: HAIR_COLORS.auburn, freckles: true, outfit: [['satchel', { col: 0x8a5a2a }]] };
// Mr. Babbage (the crooked haircut): pale, slick brown hair + a crooked fringe, brown blazer, red bow tie.
export const BABBAGE = { skin: 'pale', shirt: 0x7a5a3a, shirtStyle: 'blazer', pants: 0x4a4a52, pantsStyle: 'plain', hair: 'slick', hairCol: HAIR_COLORS.brown, outfit: [['bowtie', { col: 0xc8281e }]] };
// the neighbour: brown skin, black crew cut, full beard, green plaid shirt, blue overalls.  His wife: dark skin, black bun, purple sweater, white apron.
export const NEIGH = { skin: 'brown', shirt: 0x3a8a4a, shirtStyle: 'plaid', pants: 0x3a5a9a, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.black, beard: 'full', outfit: [['overalls', { col: 0x3a5a9a }]] };
export const WIFE = { skin: 0x7a4a2a, shirt: 0x8a5ab8, shirtStyle: 'sweater', pants: 0x3a3a44, pantsStyle: 'plain', hair: 'bun', hairCol: HAIR_COLORS.black, outfit: [['apron', { col: 0xf4efe2 }]] };
// the customer with his brother's haircut
export const CUST = { skin: 'yellow', shirt: 0x3a7ab8, shirtStyle: 'tee', pants: 0x5a4a3c, pantsStyle: 'plain', hair: 'buzz', hairCol: HAIR_COLORS.blonde, beard: 'stubble' };
export const TOWN = [
  { skin: 'light', shirt: 0xd85a8a, shirtStyle: 'sweater', pants: 0x3a3a44, pantsStyle: 'plain', hair: 'bob', hairCol: HAIR_COLORS.blonde, outfit: [['scarf', { col: 0x3a9a8a }]] },
  { skin: 'brown', shirt: 0xe8a020, shirtStyle: 'hoodie', pants: 0x2a2a30, pantsStyle: 'jeans', hair: 'afro', hairCol: HAIR_COLORS.black },
  { skin: 'pale', shirt: 0x3a9a8a, shirtStyle: 'jacket', pants: 0x5a4a3c, pantsStyle: 'plain', hair: 'long', hairCol: HAIR_COLORS.ginger, freckles: true },
  { skin: 'yellow', shirt: 0x8a6ad8, shirtStyle: 'plaid', pants: 0x3a4a6a, pantsStyle: 'jeans', hair: 'lowbun', hairCol: HAIR_COLORS.silver, wrinkles: true, outfit: ['glasses'] },
  { skin: 'tan', shirt: 0x2a6ab8, shirtStyle: 'uniform', pants: 0x2a3a6a, pantsStyle: 'plain', hair: 'receding', hairCol: HAIR_COLORS.saltpepper, beard: 'goatee', outfit: [['cap', { col: 0x2a3a6a }]] },
  { skin: 0x7a4a2a, shirt: 0xf2e6c8, shirtStyle: 'shirt', pants: 0x6a3a2a, pantsStyle: 'plain', hair: 'braids', hairCol: HAIR_COLORS.black, outfit: [['vest', { col: 0x8a3a3a }]] },
  { skin: 'light', shirt: 0xc84a3a, shirtStyle: 'tee', pants: 0x4a5a3a, pantsStyle: 'plain', hair: 'curly', hairCol: HAIR_COLORS.darkbrown, freckles: true, rosy: true },
  { skin: 'pale', shirt: 0x5a5a66, shirtStyle: 'blazer', pants: 0x2a2a30, pantsStyle: 'plain', hair: 'combover', hairCol: HAIR_COLORS.white, wrinkles: true, beard: 'walrus' },
];
export const CAST = { Sid: SID, Josie: JOSIE, 'Mr. Babbage': BABBAGE, Neighbour: NEIGH, 'His wife': WIFE, Customer: CUST, 'Town A': TOWN[0], 'Town B': TOWN[1], 'Town C': TOWN[2], 'Town D': TOWN[3] };

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const sid = (S, face, pos, ry = 0) => mk(S, SID, 'sid', face, pos, ry);
export const josie = (S, face, pos, ry = 0) => mk(S, JOSIE, 'josie', face, pos, ry);
export const townie = (S, i, pos, ry = 0, face = 'happy') => mk(S, TOWN[i % TOWN.length], 'town' + i, face, pos, ry, i % 8 === 6 ? 0.72 : 1);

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

// ---- sets ----
export const H = (S, cam, o = {}) => { const E = hush43(S, o); cam.far = 2600; cam.updateProjectionMatrix(); return E; };
export const RG = (S, cam, o = {}) => { const E = ridge43(S, o); cam.far = 3200; cam.updateProjectionMatrix(); return E; };
export const BB = (S, cam, o = {}) => { const E = barber43(S, o); S.userData.creep = 0.5; return E; };
export const KT = (S, cam, o = {}) => { const E = kitchen43(S, o); S.userData.creep = 0.5; return E; };

// ---- balloons ----
export const MISS = ["I'M GOING TO", 'MISS YOU', 'SO MUCH'];
export const NINE = [["IT'S", 'CROOKED'], ['YOUR JOKE', "WASN'T FUNNY"], ["THAT'S MY", 'PARKING SPOT'], ["YOU'VE HAD YOUR", "BROTHER'S HAIRCUT", 'SINCE MARCH'], ['NICE', 'WIG'], ['YOU STILL', 'OWE ME 5'], ['I LIKED', 'THE BEARD'], ["IT'S A", 'COMB-OVER'], ['NO MORE', 'FISH STORIES']];
const COLS = [0xd8281e, 0x2a7ad8, 0x3aa85a, 0x8a4ad8, 0xe8862a, 0xd84a9a, 0x2ab0b0, 0x6a8a2a, 0x4a5ac8];
export const bal = (S, lines, col = 0xd8281e, r = 0.9, o = {}) => { const B = balloon43(S, { col, r, lines, ...o }); B.r0 = r; return B; };
export const big = (S, r = 2.2) => { const B = bal(S, MISS, 0xe8a818, r); B.mat.emissiveIntensity = 0.42; return B; };
export const bunch = (S, n = 9, from = 0) => [...Array(n)].map((_, i) => bal(S, NINE[(i + from) % 9], COLS[(i + from) % 9], 0.82 + ((i * 7) % 3) * 0.07));
// turn a balloon's words toward the camera
export const toCam = (B, cam) => { B.g.rotation.y = Math.atan2(cam.position.x - B.g.position.x, cam.position.z - B.g.position.z); };
// grow a balloon out of nothing: k 0..1(+overshoot)
export const inflate = (B, k) => { B.set(Math.max(0.001, B.r0 * k)); B.g.visible = k > 0.02 && !B.popped; };
// float a balloon above a wrist (or any point) on a string of length len
export function fly(B, A, t, cam, { side = 'L', len = 3, dx = 0, dz = 0, seed = 0, sway = 1, at } = {}) { const w = at ? (Array.isArray(at) ? V(...at) : at) : pinky(A, side); const s = Math.sin(t * 1.3 + seed) * 0.22 * sway, c = Math.cos(t * 1.1 + seed * 2) * 0.16 * sway;
  B.g.position.set(w.x + dx + s, w.y + len + B.r * 1.3, w.z + dz + c); if (cam) toCam(B, cam); B.g.rotation.z = -s * 0.2; B.tie(w); return w; }
// the bunch of nine above one wrist
export function flyBunch(Bs, A, t, cam, { side = 'L', len = 2.2, spread = 1, at, off = [0, 0, 0] } = {}) { const w = at ? V(...at) : pinky(A, side); Bs.forEach((B, i) => { const a = i * 2.4, rr = (0.9 + (i % 3) * 0.55) * spread; B.g.position.set(w.x + off[0] + Math.cos(a) * rr + Math.sin(t * 1.4 + i) * 0.14, w.y + off[1] + len + B.r * 1.3 + (i % 4) * 0.72 + Math.sin(t * 1.1 + i * 2) * 0.1, w.z + off[2] + Math.sin(a) * rr * 0.7 + 0.3); if (cam) toCam(B, cam); B.g.rotation.z = Math.sin(t * 1.3 + i) * 0.08; B.tie(w); }); return w; }
// pop balloon B at shot time t0 (call every frame, after fly)
export const popAt = (B, t, t0) => B.pop(t - t0);

// ---- Sid in the air: one arm up on the strings, the barber pole hugged in the other ----
export const DANGLE = (t, k = 1) => ({ lUp: 166 + Math.sin(t * 2.1) * 3, rLeg: Math.sin(t * 5.2) * 22 * k, lLeg: -Math.sin(t * 5.2) * 22 * k, bodyTilt: Math.sin(t * 1.7) * 4, tilt: Math.sin(t * 1.7 + 0.6) * 5, lean: 4 });
export const HUG_POLE = { rFwd: 62, rUp: -34 };
export function airSid(S, { f = 'yell', small = 9, pole = true, back = false, dryer = false, r = 11.8, from = 0 } = {}) { const A = sid(S, f, [0, 0, 0], 0); if (A.blob) A.blob.visible = false; const B = big(S, r); const Bs = small ? bunch(S, small, from) : []; const P = pole ? pole43(S) : null; const Dr = dryer ? dryer43(S) : null;
  if (P && back) { S.remove(P.g); A.body.add(P.g); P.g.position.set(0, 1.1, -0.85); P.g.rotation.set(0, 0, 0.7); P.g.scale.setScalar(0.85); }
  const U = (t, [x, y, z], ry = 0, cam = null, o = {}) => { place(A, x, y + Math.sin(t * 1.2) * 0.3 * (o.bobK ?? 1), z, ry); A.pose(ps(o.base || DANGLE(t, o.kick ?? 1), P && !back ? HUG_POLE : {}, o.pose || {})); const w = pinky(A, 'L');
    B.g.position.set(w.x + Math.sin(t * 0.7) * 0.5 + (o.bx ?? 0), w.y + (o.len ?? 5) + B.r * 1.3, w.z + (o.bz ?? 0)); if (cam) toCam(B, cam); B.tie(w);
    if (Bs.length) flyBunch(Bs, A, t, cam, { len: o.blen ?? 1.6, spread: o.spread ?? 1.15, off: o.boff });
    if (P && !back) { const h = pinky(A, 'R'); const c = Math.cos(ry * D), s = Math.sin(ry * D); P.g.position.set(h.x - 0.75 * c, h.y - 0.5, h.z + 0.75 * s); P.g.rotation.set(0.1, ry * D, 0.5); } if (P) P.spin(t);
    if (Dr) { const h = pinky(A, 'R'); Dr.position.copy(h); Dr.rotation.set(0, (o.dry ?? ry + 180) * D, 0); } };
  return { A, B, Bs, P, Dr, U }; }
// bricks in his apron pockets
export function bricks(S, A) { const b = [brick43(S), brick43(S)]; b.forEach((o, i) => { S.remove(o); A.body.add(o); o.position.set(i ? 0.72 : -0.72, 0.32, 0.5); o.rotation.set(0.2, 0, i ? -0.5 : 0.5); o.scale.setScalar(0.8); }); return b; }
// a dog (Sid's): a golden terrier
export const pup = (S, pos, ry = 0, s = 0.85) => { const d = dog41(S, { s, col: 0xe8b860, patch: 0x7a4a22, name: 'pup' }); d.root.position.set(...pos); d.root.rotation.y = ry * D; return d; };
// puffs of air (hair dryer, the deflating balloon)
export function puffs(S, n = 14, col = 0xffffff) { const m = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.35, depthWrite: false }); const P = [...Array(n)].map(() => { const o = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), m); o.visible = false; S.add(o); return o; });
  return (t, from, dir, k = 1, rate = 10, life = 0.9, size = 0.3) => P.forEach((o, i) => { const u = ((t * rate + i) % n) / rate; o.visible = k > 0 && u < life; if (!o.visible) return; o.position.set(from[0] + dir[0] * u * 6 + Math.sin(i * 7) * 0.15, from[1] + dir[1] * u * 6 + Math.cos(i * 5) * 0.15, from[2] + dir[2] * u * 6); o.scale.setScalar(size * (0.6 + u * 2.4) * k); }); }
