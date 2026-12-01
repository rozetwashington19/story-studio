// Episode 031 (Everybody Gets a Dragon. I Got Doris.) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS, walk, idle, dragon31, hen31, DRAGON_COLS, emberSquare31, path31 } from '../../engine/kit.js';

// Maggie, 27 (narrator; the only person in Emberton whose egg hatched a chicken): ginger braids, freckles, green plaid shirt under brown overalls, tan gloves, boots, yellow headband.
export const MAGGIE = { skin: 'light', shirt: 0x3a9a5a, shirtStyle: 'plaid', pants: 0x7a5232, pantsStyle: 'plain', hair: 'braids', hairCol: HAIR_COLORS.ginger, freckles: true, rosy: true,
  outfit: [['overalls', { col: 0x7a5232 }], ['gloves', { col: 0xd8b070 }], ['boots', { col: 0x4a3020 }], ['headband', { col: 0xf2c430 }]] };
// Mayor Brock, 61: big, purple blazer, gold sash, red bow tie, top hat (until his dragon burns it), white walrus moustache.
export const BROCK = { skin: 'tan', shirt: 0x5a2a7a, shirtStyle: 'blazer', pants: 0x2a2030, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.white, beard: 'walrus', beardCol: HAIR_COLORS.white, wrinkles: true, hat: true, hatCol: 0x2a1a3a,
  outfit: [['sash', { col: 0xf2c430 }], ['bowtie', { col: 0xd8362e }]] };
export const BROCK_NOHAT = { ...BROCK, hat: false };
// the baker: chef hat, apron, black moustache
export const BAKER = { skin: 'brown', shirt: 0xf4f0e6, shirtStyle: 'shirt', pants: 0x4a4a52, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.black, beard: 'mustache', outfit: ['chefhat', ['apron', { col: 0xe8dcc0 }]] };
// the mailman: blue uniform, cap, satchel
export const MAILMAN = { skin: 'pale', shirt: 0x2a5ab8, shirtStyle: 'uniform', pants: 0x24304f, pantsStyle: 'plain', hair: 'crop', hairCol: HAIR_COLORS.blonde, beard: 'stubble', outfit: [['cap', { col: 0x2a5ab8 }], ['satchel', { col: 0x8a5a34 }]] };
// the fire-show judge: silver bun, glasses, teal blazer, yellow bow tie
export const JUDGE = { skin: 'yellow', shirt: 0x2a8a8a, shirtStyle: 'blazer', pants: 0x3a3a42, pantsStyle: 'plain', hair: 'bun', hairCol: HAIR_COLORS.silver, wrinkles: true, outfit: ['glasses', ['bowtie', { col: 0xf2c430 }]] };
export const TOWN_A = { skin: 0x7a4a2a, shirt: 0xe8802a, shirtStyle: 'sweater', pants: 0x3a4a6a, pantsStyle: 'jeans', hair: 'afro', hairCol: HAIR_COLORS.black, outfit: [['scarf', { col: 0x3a7ad8 }]] };
export const TOWN_B = { skin: 'light', shirt: 0xb8281e, shirtStyle: 'stripes', pants: 0x5a4a3c, pantsStyle: 'plain', hair: 'receding', hairCol: HAIR_COLORS.brown, beard: 'full', outfit: [['vest', { col: 0x5a3a22 }]] };
export const TOWN_KID = { skin: 'tan', shirt: 0xe85a8a, shirtStyle: 'tee', pants: 0x3a6ad8, pantsStyle: 'jeans', hair: 'puffs', hairCol: HAIR_COLORS.darkbrown, rosy: true, freckles: true };
export const CAST = { Maggie: MAGGIE, 'Mayor Brock': BROCK, Baker: BAKER, Mailman: MAILMAN, Judge: JUDGE, 'Town A': TOWN_A, 'Town B': TOWN_B, 'Town kid': TOWN_KID };

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; return A; };
export const maggie = (S, face, pos, ry = 0) => mk(S, MAGGIE, 'maggie', face, pos, ry, 1.0);
export const brock = (S, face, pos, ry = 0, o = BROCK_NOHAT) => mk(S, o, 'brock', face, pos, ry, 1.1);
export const baker = (S, face, pos, ry = 0) => mk(S, BAKER, 'baker', face, pos, ry, 1.02);
export const mailman = (S, face, pos, ry = 0) => mk(S, MAILMAN, 'mailman', face, pos, ry, 0.98);
export const judge = (S, face, pos, ry = 0) => mk(S, JUDGE, 'judge', face, pos, ry, 0.94);
export const townA = (S, face, pos, ry = 0) => mk(S, TOWN_A, 'townA', face, pos, ry, 0.98);
export const townB = (S, face, pos, ry = 0) => mk(S, TOWN_B, 'townB', face, pos, ry, 1.05);
export const townKid = (S, face, pos, ry = 0) => mk(S, TOWN_KID, 'townKid', face, pos, ry, 0.66);
// a town dragon in palette i; the mayor's dragon CRUSHER is big, purple and wears a gold collar
export const drg = (S, i, pos, ry = 0, s = 0.9, name) => { const [col, belly] = DRAGON_COLS[i % DRAGON_COLS.length]; const d = dragon31(S, { s, col, belly, name: name || 'dragon' + i }); d.root.position.set(...pos); d.root.rotation.y = ry * D; return d; };
export const crusher = (S, pos, ry = 0, s = 2.0) => { const d = dragon31(S, { s, col: 0x7a3ab8, belly: 0xf2c8e8, collar: 0xf2c430, name: 'crusher', horn: 0xf2c430 }); d.root.position.set(...pos); d.root.rotation.y = ry * D; return d; };
export const doris = (S, pos, ry = 0, s = 1.2) => { const h = hen31(S, { s }); h.root.position.set(...pos); h.root.rotation.y = ry * D; return h; };
export const setp = (o, x, y, z, ry) => { o.root.position.set(x, y, z); if (ry !== undefined) o.root.rotation.y = ry * D; };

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
export const shake = (cam, t, t0, k = 1, len = 0.7) => { const u = t - t0; if (u < 0 || u > len) return; const a = Math.exp(-u * 6 * 0.7 / len) * 0.25 * k; cam.position.x += Math.sin(u * 60) * a; cam.position.y += Math.sin(u * 47 + 1) * a; };
export const arc = (a, b, h, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * h, lerp(a[2], b[2], u)];
export const look = (l, k = 0.45) => ({ turn: l.turn * k, nod: l.nod * k });
// walk A from a to b (xz) between t0..t1 with ease in/out and a lean into the start/stop; returns the pose to add
export function go(A, t, t0, t1, a, b, { speed = 1.15, amp = 1, face = true } = {}) { const u = sm(t, t0, t1), x = lerp(a[0], b[0], u), z = lerp(a[1], b[1], u); A.root.position.x = x; A.root.position.z = z; if (face) A.root.rotation.y = Math.atan2(b[0] - a[0], b[1] - a[1]);
  const mv = t > t0 && t < t1 ? Math.sin(ramp(t, t0, t1) * Math.PI) : 0; const k = Math.min(1, mv * 2.5); return ps(k > 0.02 ? walk(t, speed, 38 * amp * k) : {}, { lean: mv * 5 }); }
export const two = (cam, p, cx, y, z, { dist = 14, lens = 24, push = 1, dx = 0.7, up = 0.5 } = {}) => camPath(cam, p, [cx + dx, y + up, z + dist], [cx, y + up * 0.7, z + dist - push], [cx, y, z], [cx, y, z], lens);

// lie an avatar: pitch -90 = on its back, +90 = on its belly; head toward the direction it faces (ry)
export const lie = (A, x, y, z, ry = 90, pitch = -90) => { A.root.position.set(x, y, z); A.root.rotation.order = 'YXZ'; A.root.rotation.set(pitch * D, ry * D, 0); };
export const FLAIL = (t, k = 1) => ({ rUp: 110 + Math.sin(t * 17) * 40 * k, lUp: 110 + Math.sin(t * 15 + 1) * 40 * k, rLeg: Math.sin(t * 13) * 40 * k, lLeg: -Math.sin(t * 13) * 40 * k, nod: -10 });
// little particle burst (stateless): fn(t, t0, [x, y, z], { spread, up, life, grav })
export const burst = (S, n = 18, col = 0xffe680, size = 0.14) => { const m = new THREE.MeshBasicMaterial({ color: col }); const ds = [...Array(n)].map(() => { const d = new THREE.Mesh(new THREE.OctahedronGeometry(size), m); d.visible = false; S.add(d); return d; });
  return (t, t0, [x, y, z], { spread = 3, up = 2, life = 0.9, grav = 3 } = {}) => ds.forEach((d, i) => { const u = (t - t0) / life; d.visible = u > 0 && u < 1; if (!d.visible) return; const a = i * 2.4, e = (i % 5) / 5 * 1.6 - 0.4, r = spread * (0.5 + (i % 3) * 0.25) * (1 - (1 - u) * (1 - u)); d.position.set(x + Math.cos(a) * Math.cos(e) * r, y + Math.sin(e) * r + up * u - grav * u * u, z + Math.sin(a) * Math.cos(e) * r); d.rotation.set(t * 5 + i, t * 4, 0); d.scale.setScalar(1 - u * 0.7); }); };
// the square with the sinkhole moved to where the worm comes up (next to the fountain)
export const HOLE = [3, 2];
export const sqr = (S, o = {}) => { const E = emberSquare31(S, o); E.holeG.position.set(HOLE[0], 0, HOLE[1]); return E; };
// a worm path that starts 60 units down the hole; out(W, curve, s) puts the head s units out of the ground along it
export const upPath = (pts) => path31([[HOLE[0], -60, HOLE[1]], [HOLE[0], -30, HOLE[1]], [HOLE[0], 0, HOLE[1]], ...pts]);
export const out = (W, c, s, t = 0, wig = 0) => W.place(c, (60 + s) / c.getLength(), null, wig, t);
