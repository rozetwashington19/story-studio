// Episode 033 (Time Out) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS, walk, run, idle, itArrow33, crowd33 } from '../../engine/kit.js';

// Arlo, 31 (narrator; new in town, "it" since Monday): light skin, scruffy ginger hair, stubble, freckles, green varsity jacket, cream trousers, white sneakers, red wristband.
export const ARLO = { skin: 'light', shirt: 0x2f8a5a, shirtStyle: 'jacket', pants: 0xd8cfb8, pantsStyle: 'plain', hair: 'scruffy', hairCol: HAIR_COLORS.ginger, beard: 'stubble', freckles: true,
  outfit: [['wristband', { col: 0xc8281e }], ['boots', { col: 0xf4f0e6 }]] };
// Mabel, 84: tiny, white bun, glasses, hot-pink tracksuit, white sweatband, turquoise running shoes. The fastest person in Tagalong.
export const MABEL = { skin: 'tan', shirt: 0xe84a9a, shirtStyle: 'hoodie', pants: 0xe84a9a, pantsStyle: 'plain', hair: 'bun', hairCol: HAIR_COLORS.white, wrinkles: true, rosy: true,
  outfit: ['glasses', ['headband', { col: 0xf4f0e6 }], ['boots', { col: 0x38d0c0 }]] };
// Mayor Quill, 60: brown skin, navy top hat + blazer, gold sash, red bow tie, white walrus moustache. Lives mostly in a hot-air balloon.
export const QUILL = { skin: 'brown', shirt: 0x26365a, shirtStyle: 'blazer', pants: 0x5a5a6a, pantsStyle: 'plain', hair: 'slick', hairCol: HAIR_COLORS.silver, beard: 'walrus', beardCol: HAIR_COLORS.white, wrinkles: true, hat: true, hatCol: 0x26365a,
  outfit: [['sash', { col: 0xe8b830 }], ['bowtie', { col: 0xc8281e }]] };
// Bo the baker: big, black full beard, chef hat, sky-blue apron. Serves bread on a ten-foot pole.
export const BO = { skin: 'yellow', shirt: 0xf4f0e6, shirtStyle: 'shirt', pants: 0x4a4a52, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.black, beard: 'full', outfit: ['chefhat', ['apron', { col: 0x4a9ad8 }]] };
// the mailman: pale, blond moustache, blue uniform + cap, brown satchel
export const MAIL = { skin: 'pale', shirt: 0x4a7ab8, shirtStyle: 'uniform', pants: 0x26365a, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.blonde, beard: 'mustache', outfit: [['cap', { col: 0x26365a }], ['satchel', { col: 0x8a5a30 }]] };
// the yoga class: three tees + sweatbands (purple / teal / orange, like their mats)
export const YOGA = [
  { skin: 0x7a4a2a, shirt: 0x8a5ad0, shirtStyle: 'tee', pants: 0x3a3a42, pantsStyle: 'plain', hair: 'afro', hairCol: HAIR_COLORS.black, outfit: [['wristband', { col: 0xf2c21e }]] },
  { skin: 'light', shirt: 0x2a9a8a, shirtStyle: 'tee', pants: 0x26365a, pantsStyle: 'plain', hair: 'ponytail', hairCol: HAIR_COLORS.auburn, outfit: [['headband', { col: 0xe86a8a }]] },
  { skin: 'tan', shirt: 0xe8802a, shirtStyle: 'tee', pants: 0x4a4a52, pantsStyle: 'plain', hair: 'buzz', hairCol: HAIR_COLORS.darkbrown, beard: 'goatee', outfit: [['headband', { col: 0x4a9ad8 }]] }];
// the commuter who has to catch a bus that never stops
export const COMM = { skin: 'tan', shirt: 0x8a8a92, shirtStyle: 'blazer', pants: 0x3a3a42, pantsStyle: 'plain', hair: 'combover', hairCol: HAIR_COLORS.brown, outfit: ['glasses', ['tie', { col: 0xc8281e }]] };
const TOWN = [
  { skin: 0x7a4a2a, shirt: 0x3a7ad8, shirtStyle: 'hoodie', pants: 0x3a3a42, hair: 'braids', hairCol: HAIR_COLORS.black },
  { skin: 'light', shirt: 0xb8281e, shirtStyle: 'plaid', pants: 0x5a4a3c, pantsStyle: 'plain', hair: 'receding', hairCol: HAIR_COLORS.brown, beard: 'goatee' },
  { skin: 'tan', shirt: 0xf2c21e, shirtStyle: 'sweater', pants: 0x26365a, hair: 'lowbun', hairCol: HAIR_COLORS.black },
  { skin: 'pale', shirt: 0x8a5ad0, shirtStyle: 'stripes', pants: 0x4a4a52, hair: 'mohawk', hairCol: HAIR_COLORS.platinum },
  { skin: 'yellow', shirt: 0xe8a02a, shirtStyle: 'shirt', pants: 0x3a3a42, pantsStyle: 'plain', hair: 'bob', hairCol: HAIR_COLORS.darkbrown, outfit: ['glasses'] },
  { skin: 'brown', shirt: 0xf4f0e6, shirtStyle: 'tee', pants: 0x26365a, pantsStyle: 'jeans', hair: 'curly', hairCol: HAIR_COLORS.black, outfit: [['cap', { col: 0xc8281e }]] },
  { skin: 'light', shirt: 0x2a8a8a, shirtStyle: 'hoodie', pants: 0x5a5a6a, hair: 'long', hairCol: HAIR_COLORS.blonde },
  { skin: 'tan', shirt: 0x6a4a8a, shirtStyle: 'jacket', pants: 0x5a4a3c, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.gray, wrinkles: true, beard: 'mustache' },
];
export const CAST = { Arlo: ARLO, Mabel: MABEL, 'Mayor Quill': QUILL, 'Bo (baker)': BO, Mailman: MAIL, 'Yoga 1': YOGA[0], 'Yoga 2': YOGA[1], 'Yoga 3': YOGA[2], Commuter: COMM, 'Town 1': TOWN[0], 'Town 4': TOWN[3] };

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const arlo = (S, face, pos, ry = 0) => mk(S, ARLO, 'arlo', face, pos, ry, 1.0);
export const mabel = (S, face, pos, ry = 0) => mk(S, MABEL, 'mabel', face, pos, ry, 0.84);
export const quill = (S, face, pos, ry = 0) => mk(S, QUILL, 'quill', face, pos, ry, 1.08);
export const bo = (S, face, pos, ry = 0) => mk(S, BO, 'bo', face, pos, ry, 1.1);
export const mail = (S, face, pos, ry = 0) => mk(S, MAIL, 'mail', face, pos, ry, 1.0);
export const yoga = (S, i, face, pos, ry = 0) => mk(S, YOGA[i], 'yoga' + i, face, pos, ry, 0.96);
export const comm = (S, face, pos, ry = 0) => mk(S, COMM, 'comm', face, pos, ry, 1.0);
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
  const fx = Math.sin(ry * D), fz = Math.cos(ry * D), rx = fz, rz = -fx; const at = d => [h[0] + fx * d + rx * side, h[1] + up, h[2] + fz * d + rz * side];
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
export const two = (cam, p, cx, y, z, { dist = 14, lens = 24, push = 1, dx = 0.7, up = 0.5 } = {}) => camPath(cam, p, [cx + dx, y + up, z + dist], [cx, y + up * 0.7, z + dist - push], [cx, y, z], [cx, y, z], lens);
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
// running with your hands in your pockets (arms pinned, shoulders up)
export const POCKETS = (t, sp = 1.7, amp = 46) => { const w = run(t, sp, amp); return { ...w, rFwd: 6 + Math.sin(t * 8 * sp) * 3, lFwd: 6 - Math.sin(t * 8 * sp) * 3, rUp: -4, lUp: -4, lean: 14, nod: -4 }; };
// reaching for a tag: both arms forward, grabbing
export const REACH = (t, k = 1, ph = 0) => ({ rFwd: 82 + Math.sin(t * 9 + ph) * 10 * k, lFwd: 74 + Math.sin(t * 8 + ph + 1) * 12 * k, rUp: 6, lUp: 6, lean: 8, nod: -6 });
export const HANDSUP = (t, k = 1, ph = 0) => ({ rUp: 150 + Math.sin(t * 7 + ph) * 12 * k, lUp: 146 + Math.sin(t * 6 + ph + 1) * 12 * k, nod: -24, bob: Math.abs(Math.sin(t * 5 + ph)) * 0.25 * k });
export const TPOSE = { rUp: 90, lUp: 90, rFwd: 0, lFwd: 0, nod: -6 };
// move A along x/z between t0..t1 at a run (no easing = constant speed); returns the run pose
export function dash(A, t, t0, t1, a, b, { sp = 1.7, amp = 46, faceDir = true } = {}) { const u = ramp(t, t0, t1), e = u; A.root.position.x = lerp(a[0], b[0], e); A.root.position.z = lerp(a[1], b[1], e); if (faceDir) A.root.rotation.y = Math.atan2(b[0] - a[0], b[1] - a[1]); return u > 0 && u < 1 ? run(t, sp, amp) : {}; }
// the IT arrow over someone's head: pops in with an overshoot at t0
export const pop = (t, t0, len = 0.35) => t < t0 ? 0 : hn([[0, 0], [len, 1]], t - t0);
// a block of crowd spots: jittered grid in [x0,x1]×[z0,z1], skipping circles in `avoid` [[x, z, r]] and capsule lanes [[ax, az, bx, bz, r]]
export function spots(n, seed, { x0, x1, z0, z1, avoid = [], lanes = [] }) { let s = seed * 9301 + 49297; const R = () => (s = (s * 9301 + 49297) % 233280) / 233280; const out = []; const area = (x1 - x0) * (z1 - z0), gap = Math.sqrt(area / (n * 1.25)); let guard = 0;
  for (let z = z0 + gap / 2; z < z1 && out.length < n; z += gap) for (let x = x0 + gap / 2 + ((Math.round((z - z0) / gap)) % 2) * gap * 0.5; x < x1 && out.length < n; x += gap) { const px = x + (R() - 0.5) * gap * 0.5, pz = z + (R() - 0.5) * gap * 0.5; if (avoid.some(([ax, az, r]) => Math.hypot(px - ax, pz - az) < r)) continue;
    if (lanes.some(([ax, az, bx, bz, r]) => { const dx = bx - ax, dz = bz - az, u = clamp01(((px - ax) * dx + (pz - az) * dz) / (dx * dx + dz * dz)); return Math.hypot(px - ax - dx * u, pz - az - dz * u) < r; })) continue; out.push([px, pz, R() * 6.28]); if (++guard > 5000) break; } return out; }
// an instanced crowd standing on `pts`, all facing the point `to` with their arms up / out; fn(i, t, p) may override
export function mob(S, pts, seed = 5) { const C = crowd33(S, pts.length, { seed }); return { C, pts, update(t, { to = [0, 0], arms = 150, k = 1, hop = 0.25, fn } = {}) { C.update(t, (i, tt, inf) => { const [x, z, ph] = pts[i]; const ry = Math.atan2(to[0] - x, to[1] - z);
      const o = { x, z, ry, arms: arms + Math.sin(tt * 6 + ph) * 14 * k, armL: arms - 10 + Math.sin(tt * 5 + ph * 2) * 16 * k, bob: Math.abs(Math.sin(tt * 5 + ph)) * hop * k, nod: -18 * (arms > 90 ? 1 : 0), spread: 10 + (i % 3) * 5 }; return fn ? fn(i, tt, o, ph) : o; }); } }; }
