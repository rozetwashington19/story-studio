// Episode 026 (The Sock Hop) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS, sockGuy, sockFlock, sockDance, feet26, CLUB } from '../../engine/kit.js';

// Hank, 34 (narrator, night manager of Suds Palace): curly dark mop, stubble, round glasses, teal staff polo under a purple vest with a brass badge, navy trousers, white sneakers, mustard socks with red stripes.
export const HANK = { skin: 'tan', shirt: 0x1f9a94, shirtStyle: 'polo', pants: 0x2a3350, pantsStyle: 'plain', hair: 'curlymop', hairCol: HAIR_COLORS.darkbrown, beard: 'stubble',
  outfit: ['glasses', ['vest', { col: 0x6a3ab0 }], ['badge', { col: 0xd8a848 }], ['wristband', { col: 0xf2c420 }]] };
// Mrs. Vale, 60s (owner): dyed-red perm, plum blazer, mustard scarf, cream trousers, sensible navy shoes.
export const VALE = { skin: 0xf0d2b4, shirt: 0x7a2a6a, shirtStyle: 'blazer', pants: 0xe8e0d0, pantsStyle: 'plain', hair: 'perm', hairCol: 0xb8362a, wrinkles: true,
  outfit: [['scarf', { col: 0xf2c420 }], ['satchel', { col: 0x3a2414 }]] };
// Mr. Dobbs, 50s (customer, lost six socks): balding grey hair, walrus moustache, orange hawaiian shirt, khaki trousers, white socks in sandals.
export const DOBBS = { skin: 'light', shirt: 0xf07a2a, shirtStyle: 'hawaiian', pants: 0xc8b48a, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.gray, beard: 'walrus', beardCol: HAIR_COLORS.gray, wrinkles: true,
  outfit: [['sunglasses', { up: true }]] };
// Lola, 20s (customer with one sock): curly buns, lilac hoodie, headphones round her neck feel (grey phones), teal trousers.
export const LOLA = { skin: 'brown', shirt: 0xb89af0, shirtStyle: 'hoodie', pants: 0x2a8a8a, pantsStyle: 'jeans', hair: 'curlybuns', hairCol: HAIR_COLORS.black, freckles: true, outfit: [['boots', { col: 0xf6f1e6 }]] };
// Dr. Pim, 40s (science, giving up): black low bun, lab coat, goggles, green shirt.
export const PIM = { skin: 'yellow', shirt: 0x38a86a, shirtStyle: 'shirt', pants: 0x3a3c44, pantsStyle: 'plain', hair: 'lowbun', hairCol: HAIR_COLORS.black, outfit: ['labcoat', 'goggles', ['boots', { col: 0x1a1a1e }]] };
export const CAST = { Hank: HANK, 'Mrs. Vale': VALE, 'Mr. Dobbs': DOBBS, Lola: LOLA, 'Dr. Pim': PIM };

export const HSOCK = { col: 0xe2b020, pattern: 'stripes', pcol: 0xd8362e, cuff: 0xd8362e };
export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; return A; };
// feet: 'both' = two socks, 'lost' = left foot bare (no shoe), 'shoe' = left shoe on, no sock
export const hank = (S, face, pos, ry = 0, feet = 'both', name = 'hank') => { const A = mk(S, HANK, name, face, pos, ry, 1.0); const sk = { sock: HSOCK.col, pattern: 'stripes', pcol: HSOCK.pcol, cuff: HSOCK.cuff, shoe: 0xf4f4f4 };
  feet26(A, { R: sk, L: feet === 'both' ? sk : feet === 'lost' ? { bare: 0xd9a877 } : { bare: 0xd9a877, shoe: 0xf4f4f4 } }); return A; };
export const vale = (S, face, pos, ry = 0) => { const A = mk(S, VALE, 'vale', face, pos, ry, 0.95); feet26(A, { R: { shoe: 0x2a3350 }, L: { shoe: 0x2a3350 } }); return A; };
export const dobbs = (S, face, pos, ry = 0, shoes = false) => { const A = mk(S, DOBBS, 'dobbs', face, pos, ry, 1.06); const w = { sock: 0xf6f1e6, cuff: 0x3a8ad8 };
  feet26(A, shoes ? { R: { ...w, shoe: 0x6a3a22 }, L: { ...w, shoe: 0x6a3a22 } } : { R: { ...w, sandal: true }, L: { bare: 0xe8b890, sandal: true } }); return A; };
export const lola = (S, face, pos, ry = 0) => mk(S, LOLA, 'lola', face, pos, ry, 0.97);
export const pim = (S, face, pos, ry = 0) => mk(S, PIM, 'pim', face, pos, ry, 1.0);
// the socks with names
export const bouncer = (S, s = 1.45) => sockGuy(S, { col: 0x8a8f9a, cuff: 0xd8362e, toe: 0x5a5e68, pattern: 'dots', pcol: 0x7a7f8a, s, shades: true });
export const queen = (S, s = 1.0) => sockGuy(S, { col: 0xf29ab8, cuff: 0xfbf3e4, toe: 0xf7c2d4, s, hole: true, glasses: true });
export const lefty = (S, s = 1.0) => sockGuy(S, { ...HSOCK, s });
export const dj = (S, s = 1.0) => sockGuy(S, { col: 0x2a2e3a, cuff: 0x4ae0ff, pattern: 'argyle', pcol: 0xff5aa8, s, phones: true });

export const ps = (...a) => a.reduce((x, y) => addPose(x, y), {});
export const clamp01 = x => Math.max(0, Math.min(1, x));
export const ramp = (t, a, b) => clamp01((t - a) / (b - a));
export const sm = (t, a, b) => { const x = ramp(t, a, b); return x * x * (3 - 2 * x); };
export const lerp = (a, b, k) => a + (b - a) * k;
export const headOf = (A) => { A.root.updateMatrixWorld(true); return A.headMesh.getWorldPosition(new THREE.Vector3()); };
export const place = (A, x, y, z, ry) => { A.root.position.set(x, y, z); if (ry !== undefined) A.root.rotation.y = ry * D; };
// close-up from the front / 3-4 of a head at h, facing ry
export function faceCam(cam, p, h, ry, { dist = 6.8, lens = 34, side = 0.8, up = 0.2, push = 0.8, look = -0.3 } = {}) {
  const fx = Math.sin(ry * D), fz = Math.cos(ry * D), rx = fz, rz = -fx; const at = d => [h[0] + fx * d + rx * side, h[1] + up, h[2] + fz * d + rz * side];
  camPath(cam, p, at(dist), at(dist - push), [h[0], h[1] + look, h[2]], [h[0], h[1] + look + 0.02, h[2]], lens); }
export const allow = (S, ...pairs) => { S.userData.allowContact = [...(S.userData.allowContact || []), ...pairs]; };
export const hold = (g, A, side = 'R', off = [0, -0.3, 0.2]) => { const p = pinky(A, side); g.position.set(p.x + off[0], p.y + off[1], p.z + off[2]); return p; };
const backOut = t => { if (t <= 0) return 0; if (t >= 1) return 1; const c = 1.7, u = t - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
export function hn(keys, t, fn = backOut) { if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) { const [t0, a] = keys[i], [t1, b] = keys[i + 1]; if (t <= t1) return a + (b - a) * fn((t - t0) / (t1 - t0)); } return keys[keys.length - 1][1]; }
export const shake = (cam, t, t0, k = 1) => { const u = t - t0; if (u < 0 || u > 0.7) return; const a = Math.exp(-u * 6) * 0.25 * k; cam.position.x += Math.sin(u * 60) * a; cam.position.y += Math.sin(u * 47 + 1) * a; };
export const arc = (a, b, h, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * h, lerp(a[2], b[2], u)];
export const look = (l, k = 0.45) => ({ turn: l.turn * k, nod: l.nod * k });
export const rnd = (seed) => { let s = seed * 9301 + 49297; return () => (s = (s * 9301 + 49297) % 233280) / 233280; };
export const legs = (t, sp = 1, amp = 34) => { const s = Math.sin(t * 8 * sp); return { rLeg: s * amp, lLeg: -s * amp, bob: Math.abs(Math.cos(t * 8 * sp)) * 0.1 }; };

// ---------- sock crowds ----------
// n spots on a jittered grid, pushed out of the `avoid` circles [[x, z, r], …]
export function spots(n, seed = 1, { x0 = -10, x1 = 10, z0 = -10, z1 = 10, avoid = [], lanes = [], gap = 2.2 } = {}) { const R = rnd(seed), out = []; const inLane = (x, z, [ax, az, bx, bz, r]) => { const dx = bx - ax, dz = bz - az, L2 = dx * dx + dz * dz || 1, u = clamp01(((x - ax) * dx + (z - az) * dz) / L2); return Math.hypot(x - ax - dx * u, z - az - dz * u) < r; };
  let row = 0; for (let z = z0 + gap / 2; z <= z1; z += gap, row++) for (let x = x0 + gap / 2 + (row % 2) * gap * 0.5; x <= x1; x += gap) { const px = x + (R() - 0.5) * gap * 0.4, pz = z + (R() - 0.5) * gap * 0.4, o = { x: px, z: pz, ry: R() * 6.283, ph: R() * 6.283, r: R() }; if (avoid.some(([ax, az, ar]) => Math.hypot(px - ax, pz - az) < ar) || lanes.some(l => inLane(px, pz, l))) continue; out.push(o); } return out.slice(0, n); }
// the club crowd: fn(t, { k: dance 0..1, face: [x, z] | null, faceK 0..1, hop }) ; socks dance in place and can all turn to stare at a point
export function clubCrowd(S, n, { seed = 4, avoid = [], lanes = [], gap = 2.2, area = {}, s = 1 } = {}) { const base = spots(n, seed, { avoid, lanes, gap, ...area }), F = sockFlock(S, Math.max(1, base.length), { seed });
  const fn = (t, { k = 1, face = null, faceK = 1, hop = 0, lean = 0 } = {}) => F.update(t, (i, tt) => { const b = base[i]; if (!b) return null; const d = sockDance(i, tt, k); let ry = b.ry + Math.sin(tt * 0.9 + b.ph) * 0.8 * k;
      if (face) { const a = Math.atan2(face[0] - b.x, face[1] - b.z); let dl = a - ry; dl = Math.atan2(Math.sin(dl), Math.cos(dl)); ry += dl * faceK; }
      return { x: b.x, z: b.z, y: d.y + Math.abs(Math.sin(tt * 9 + i)) * hop, ry, roll: d.roll, turn: d.turn * (face ? 1 - faceK : 1), lean: d.lean + lean + Math.sin(tt * 1.6 + b.ph) * 0.03, sq: d.sq * (1 + Math.sin(tt * 2.3 + b.ph) * 0.012), s: s * (0.82 + b.r * 0.36) }; }); fn.F = F; fn.base = base; return fn; }
// Hank's giant face behind the porthole (club set): avatar ×8, head centred on the glass
export function giantHank(S, face = 'whoa') { const A = hank(S, face, [CLUB.port[0], CLUB.port[1] - 4.64 * 8 - 0.4, CLUB.port[2] - 9.5], 0, 'both', 'ghank'); A.root.scale.setScalar(8);
  const l = new THREE.PointLight(0xffe0f0, 120, 44, 1.4); l.position.set(-7, CLUB.port[1] + 6, CLUB.port[2] - 1.2); S.add(l); A.light = l; return A; }
