// Episode 035 (I Complimented the Sun) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS, walk, run, idle, crowd33 } from '../../engine/kit.js';

// Vince, 36 (narrator; wedding photographer, professionally nice): tan skin, feathered dark-brown hair, stubble, mustard blazer, teal bow tie, grey trousers, brown satchel, a camera in his hand.
export const VINCE = { skin: 'tan', shirt: 0xdba520, shirtStyle: 'blazer', pants: 0x5a5a66, pantsStyle: 'plain', hair: 'feathered', hairCol: HAIR_COLORS.darkbrown, beard: 'stubble',
  outfit: [['bowtie', { col: 0x1f9a9a }], ['satchel', { col: 0x8a5a30 }], ['boots', { col: 0x6a4428 }]] };
// Granny Olive, 80: the rudest woman in Humble and its wedding officiant. Tiny, white perm, glasses, lavender cardigan, plum trousers, a mint scarf.
export const OLIVE = { skin: 'light', shirt: 0xa98ad8, shirtStyle: 'sweater', pants: 0x5a2a5a, pantsStyle: 'plain', hair: 'perm', hairCol: HAIR_COLORS.white, wrinkles: true, rosy: true,
  outfit: ['glasses', ['scarf', { col: 0x8ad8c0 }]] };
// Polly, the bride (`bea` in the shot code): brown skin, black curly buns, white dress with a white train, pink bow.
export const BEA = { skin: 'brown', shirt: 0xfdfaf4, shirtStyle: 'plain', pants: 0xfdfaf4, pantsStyle: 'plain', hair: 'curlybuns', hairCol: HAIR_COLORS.black, outfit: [['cape', { col: 0xfdfaf4 }], ['bow', { col: 0xff8ab0 }]] };
// Norm, the groom: pale, blond crew cut + moustache, powder-blue tux and top hat, pink bow tie.
export const NORM = { skin: 'pale', shirt: 0x7ab0e8, shirtStyle: 'blazer', pants: 0x7ab0e8, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.blonde, beard: 'mustache', hat: true, hatCol: 0x7ab0e8, outfit: [['bowtie', { col: 0xff8ab0 }]] };
// Carl (awful haircut: an auburn mohawk on a sixty-year-old), red plaid shirt, braces-brown trousers.
export const CARL = { skin: 'light', shirt: 0xb8281e, shirtStyle: 'plaid', pants: 0x5a4a3c, pantsStyle: 'plain', hair: 'mohawk', hairCol: HAIR_COLORS.auburn, beard: 'stubble', wrinkles: true };
// Pat, his neighbour (the pie tastes like socks): yellow skin, grey low bun, green sweater, cream apron.
export const PAT = { skin: 'yellow', shirt: 0x3a8a5a, shirtStyle: 'sweater', pants: 0x4a4a52, pantsStyle: 'plain', hair: 'lowbun', hairCol: HAIR_COLORS.gray, wrinkles: true, outfit: [['apron', { col: 0xf4ecd8 }]] };
// the baby (yellow onesie, one tuft of hair) and his mum (orange hoodie, auburn ponytail)
export const BABY = { skin: 'light', shirt: 0xffe27a, shirtStyle: 'plain', pants: 0xffe27a, pantsStyle: 'plain', hair: 'tuft', hairCol: HAIR_COLORS.blonde, rosy: true };
export const MUM = { skin: 'light', shirt: 0xe8802a, shirtStyle: 'hoodie', pants: 0x26365a, pantsStyle: 'jeans', hair: 'ponytail', hairCol: HAIR_COLORS.auburn, freckles: true };
const TOWN = [
  { skin: 0x7a4a2a, shirt: 0x3a7ad8, shirtStyle: 'shirt', pants: 0x3a3a42, pantsStyle: 'plain', hair: 'afro', hairCol: HAIR_COLORS.black, outfit: [['tie', { col: 0xf2c21e }]] },
  { skin: 'tan', shirt: 0xe86a8a, shirtStyle: 'sweater', pants: 0x5a4a3c, pantsStyle: 'plain', hair: 'bob', hairCol: HAIR_COLORS.darkbrown, outfit: ['glasses'] },
  { skin: 'pale', shirt: 0x2a8a8a, shirtStyle: 'stripes', pants: 0x26365a, hair: 'receding', hairCol: HAIR_COLORS.brown, beard: 'full' },
  { skin: 'yellow', shirt: 0x8a5ad0, shirtStyle: 'blazer', pants: 0x3a3a42, pantsStyle: 'plain', hair: 'long', hairCol: HAIR_COLORS.black },
  { skin: 'brown', shirt: 0xf4f0e6, shirtStyle: 'shirt', pants: 0x4a4a52, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.gray, wrinkles: true, beard: 'walrus', outfit: [['vest', { col: 0x6a4a8a }]] },
  { skin: 'light', shirt: 0x4a9a44, shirtStyle: 'tee', pants: 0x5a5a6a, hair: 'braids', hairCol: HAIR_COLORS.ginger, freckles: true },
];
export const CAST = { Vince: VINCE, 'Granny Olive': OLIVE, Polly: BEA, Norm: NORM, Carl: CARL, Pat: PAT, Baby: BABY, Mum: MUM, 'Town 0': TOWN[0], 'Town 1': TOWN[1], 'Town 4': TOWN[4] };

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const vince = (S, face, pos, ry = 0) => mk(S, VINCE, 'vince', face, pos, ry, 1.0);
export const olive = (S, face, pos, ry = 0) => mk(S, OLIVE, 'olive', face, pos, ry, 0.84);
export const bea = (S, face, pos, ry = 0) => mk(S, BEA, 'bea', face, pos, ry, 0.98);
export const norm = (S, face, pos, ry = 0) => mk(S, NORM, 'norm', face, pos, ry, 1.04);
export const carl = (S, face, pos, ry = 0) => mk(S, CARL, 'carl', face, pos, ry, 1.0);
export const pat = (S, face, pos, ry = 0) => mk(S, PAT, 'pat', face, pos, ry, 0.95);
export const baby = (S, face, pos, ry = 0, scale = 0.4) => mk(S, BABY, 'baby', face, pos, ry, scale);
export const mum = (S, face, pos, ry = 0) => mk(S, MUM, 'mum', face, pos, ry, 0.97);
export const town = (S, i, face, pos, ry = 0) => mk(S, TOWN[i % TOWN.length], 'town' + i, face, pos, ry, 0.94 + (i % 4) * 0.04);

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
export const allow = (S, ...pairs) => { S.userData.allowContact = [...(S.userData.allowContact || []), ...pairs]; };
export const hold = (g, A, side = 'R', off = [0, -0.3, 0.2]) => { const p = pinky(A, side); g.position.set(p.x + off[0], p.y + off[1], p.z + off[2]); return p; };
const backOut = t => { if (t <= 0) return 0; if (t >= 1) return 1; const c = 1.7, u = t - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
export function hn(keys, t, fn = backOut) { if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) { const [t0, a] = keys[i], [t1, b] = keys[i + 1]; if (t <= t1) return a + (b - a) * fn((t - t0) / (t1 - t0)); } return keys[keys.length - 1][1]; }
export const lin = (keys, t) => hn(keys, t, x => x);
export const sml = (keys, t) => hn(keys, t, x => x * x * (3 - 2 * x));
export const shake = (cam, t, t0, k = 1, len = 0.7) => { const u = t - t0; if (u < 0 || u > len) return; const a = Math.exp(-u * 6 * 0.7 / len) * 0.25 * k; cam.position.x += Math.sin(u * 60) * a; cam.position.y += Math.sin(u * 47 + 1) * a; };
export const arc = (a, b, h, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * h, lerp(a[2], b[2], u)];
export const look = (l, k = 0.45) => ({ turn: l.turn * k, nod: l.nod * k });
export const face = (A, t, keys) => { let f = keys[0][1]; for (const [t0, n] of keys) if (t >= t0) f = n; if (A._f !== f) { A.setFace(f); A._f = f; } };
export const two = (cam, p, cx, y, z, { dist = 19, lens = 23, push = 1, dx = 0.7, up = 0.5 } = {}) => camPath(cam, p, [cx + dx, y + up, z + dist], [cx, y + up * 0.7, z + dist - push], [cx, y, z], [cx, y, z], lens);
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
// a block of crowd spots: jittered grid in [x0,x1]×[z0,z1], skipping circles in `avoid` [[x, z, r]] and capsule lanes [[ax, az, bx, bz, r]]
export function spots(n, seed, { x0, x1, z0, z1, avoid = [], lanes = [] }) { let s = seed * 9301 + 49297; const R = () => (s = (s * 9301 + 49297) % 233280) / 233280; const out = []; const area = (x1 - x0) * (z1 - z0), gap = Math.sqrt(area / (n * 1.25)); let guard = 0;
  for (let z = z0 + gap / 2; z < z1 && out.length < n; z += gap) for (let x = x0 + gap / 2 + ((Math.round((z - z0) / gap)) % 2) * gap * 0.5; x < x1 && out.length < n; x += gap) { const px = x + (R() - 0.5) * gap * 0.5, pz = z + (R() - 0.5) * gap * 0.5; if (avoid.some(([ax, az, r]) => Math.hypot(px - ax, pz - az) < r)) continue;
    if (lanes.some(([ax, az, bx, bz, r]) => { const dx = bx - ax, dz = bz - az, u = clamp01(((px - ax) * dx + (pz - az) * dz) / (dx * dx + dz * dz)); return Math.hypot(px - ax - dx * u, pz - az - dz * u) < r; })) continue; out.push([px, pz, R() * 6.28]); if (++guard > 5000) break; } return out; }
// an instanced crowd standing on `pts`, all facing the point `to` with their arms up / out; fn(i, t, p) may override
export function mob(S, pts, seed = 5) { const C = crowd33(S, pts.length, { seed }); return { C, pts, update(t, { to = [0, 0], arms = 150, k = 1, hop = 0.25, fn } = {}) { C.update(t, (i, tt, inf) => { const [x, z, ph] = pts[i]; const ry = Math.atan2(to[0] - x, to[1] - z);
      const o = { x, z, ry, arms: arms + Math.sin(tt * 6 + ph) * 14 * k, armL: arms - 10 + Math.sin(tt * 5 + ph * 2) * 16 * k, bob: Math.abs(Math.sin(tt * 5 + ph)) * hop * k, nod: -18 * (arms > 90 ? 1 : 0), spread: 10 + (i % 3) * 5 }; return fn ? fn(i, tt, o, ph) : o; }); } }; }
