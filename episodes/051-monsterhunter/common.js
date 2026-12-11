// Episode 051 (My Mom Caught 99 Monsters) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, idle, HAIR_COLORS, bogside51, blackmoor51, kitchen51, bogger51, monster, bow51, ropes51, B51, K51, KT51 } from '../../engine/kit.js';

// Monty (narrator), 36: tan, brown crew cut + stubble, olive hunter's jacket, big brown cowboy hat, orange neckerchief, satchel, belt, badge, boots.
export const MONTY = { skin: 'tan', shirt: 0x6a7a3a, shirtStyle: 'jacket', pants: 0x5a4630, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.brown, beard: 'stubble', outfit: [['cowboyhat', { col: 0x8a5a2a }], ['scarf', { col: 0xe8742a }], 'belt', 'satchel', 'badge', ['boots', { col: 0x3a2414 }]] };
// Mom, 70-ish: small, silver perm, glasses, pink robe (sweater + belt), fluffy pink slippers. Pink is her colour all episode.
export const MOM = { skin: 'tan', shirt: 0xf49ac0, shirtStyle: 'sweater', pants: 0xf49ac0, pantsStyle: 'plain', hair: 'perm', hairCol: HAIR_COLORS.silver, wrinkles: true, rosy: true, outfit: ['glasses', ['belt', { col: 0xd85a98 }], ['boots', { col: 0xff8ac0 }]] };
// The mayor: brown skin, balding grey + walrus moustache, plum blazer, top hat, gold sash, bow tie.
export const MAYOR = { skin: 'brown', shirt: 0x5a2a6a, shirtStyle: 'blazer', pants: 0x2a2a34, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.gray, beard: 'walrus', beardCol: HAIR_COLORS.gray, hat: true, hatCol: 0x2a2a34, outfit: [['sash', { col: 0xf2c420 }], ['bowtie', { col: 0xc0262b }]] };
// Mudville's hunter: huge, yellow skin, black full beard, red bandana, mustard plaid shirt, vest, gloves.
export const NETGUY = { skin: 'yellow', shirt: 0xd8a020, shirtStyle: 'plaid', pants: 0x3a3a40, hair: 'buzz', hairCol: HAIR_COLORS.black, beard: 'full', beardCol: HAIR_COLORS.black, outfit: [['bandana', { col: 0xc0262b }], 'vest', 'gloves', 'boots'] };
// Fenwick's hunter: pale, blond comb-over under a steel helmet, goggles, blue striped shirt.
export const BARREL = { skin: 'pale', shirt: 0x4a7ab8, shirtStyle: 'stripes', pants: 0x2a3a5a, hair: 'combover', hairCol: HAIR_COLORS.blonde, outfit: [['helmet', { col: 0x9aa0a8 }], 'goggles'] };
// Flashback: Monty at six (same hat, far too big) + Mom thirty years younger (auburn bun, apron).
export const KID = { skin: 'tan', shirt: 0x8aa050, shirtStyle: 'tee', pants: 0x5a4630, pantsStyle: 'plain', hair: 'short', hairCol: HAIR_COLORS.brown, freckles: true, rosy: true, outfit: [['cowboyhat', { col: 0x8a5a2a }]] };
export const MOM30 = { skin: 'tan', shirt: 0xe87aa8, shirtStyle: 'shirt', pants: 0x8a5a7a, pantsStyle: 'plain', hair: 'bun', hairCol: HAIR_COLORS.auburn, outfit: [['apron', { col: 0xfff0f4 }], ['boots', { col: 0xff8ac0 }]] };
export const CAST = { Monty: MONTY, Mom: MOM, Mayor: MAYOR, 'Mudville hunter': NETGUY, 'Fenwick hunter': BARREL, 'Monty at six': KID, 'Mom, 30 years ago': MOM30 };
export const CAST_SET = 'night';
const CROWD_SH = [0xc0563a, 0x3a7ab0, 0xd8b040, 0x6a9a5a, 0x8a5aa8, 0xd87a9a, 0x4a9a9a, 0xb86a3a], CROWD_HAIR = ['short', 'bob', 'long', 'bun', 'crew', 'afro', 'ponytail', 'slick', 'receding', 'braids'], CROWD_SKIN = ['light', 'brown', 'tan', 'pale', 'yellow'], CROWD_HC = ['black', 'brown', 'blonde', 'ginger', 'gray', 'darkbrown', 'auburn'], CROWD_ST = ['tee', 'shirt', 'plaid', 'sweater', 'stripes', 'hoodie'];
export const crowdP = (i) => ({ skin: CROWD_SKIN[i % 5], shirt: CROWD_SH[(i * 3) % 8], shirtStyle: CROWD_ST[(i * 5) % 6], pants: [0x2a3a5a, 0x4a3a2a, 0x3a3a40][i % 3], hair: CROWD_HAIR[(i * 7) % 10], hairCol: HAIR_COLORS[CROWD_HC[(i * 4) % 7]], ...(i % 4 === 1 ? { outfit: [['cap', { col: CROWD_SH[(i + 3) % 8] }]] } : {}) });

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const monty = (S, f, pos, ry = 0) => mk(S, MONTY, 'monty', f, pos, ry);
export const mom = (S, f, pos, ry = 0) => mk(S, MOM, 'mom', f, pos, ry, 0.88);

export const ps = (...a) => a.reduce((x, y) => addPose(x, y), {});
export const clamp01 = x => Math.max(0, Math.min(1, x));
export const ramp = (t, a, b) => clamp01((t - a) / (b - a));
export const sm = (t, a, b) => { const x = ramp(t, a, b); return x * x * (3 - 2 * x); };
export const lerp = (a, b, k) => a + (b - a) * k;
export const lerp3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
export const headOf = (A) => { A.root.updateMatrixWorld(true); return A.headMesh.getWorldPosition(new THREE.Vector3()); };
export const place = (A, x, y, z, ry) => { A.root.position.set(x, y, z); if (ry !== undefined) A.root.rotation.y = ry * D; };
export function faceCam(cam, p, h, ry, { dist = 6.8, lens = 34, side = 0.8, up = 0.2, push = 0.8, look = -0.3 } = {}) {
  dist *= 1.16; const fx = Math.sin(ry * D), fz = Math.cos(ry * D), rx = fz, rz = -fx; const at = d => [h[0] + fx * d + rx * side, h[1] + up, h[2] + fz * d + rz * side];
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
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const V3 = (a) => new THREE.Vector3(a[0], a[1], a[2]);
export const hold = (obj, A, side = 'R', dy = -0.75, dx = 0, dz = 0) => { const p = pinky(A, side); obj.position.set(p.x + dx, p.y + dy, p.z + dz); };
// hanging upside down by one boot: root = where the boot is held (feet up), head 5.3 below
export const flip = (A, x, y, z, rz = Math.PI, ry = 0) => { A.root.rotation.order = 'YZX'; A.root.position.set(x, y, z); A.root.rotation.set(0, ry * D, rz); if (A.blob) A.blob.visible = false; };
export const FLAIL = (t, k = 1) => ({ rUp: 150 + Math.sin(t * 13) * 25 * k, lUp: 150 + Math.sin(t * 11 + 2) * 25 * k, lLeg: 30 + Math.sin(t * 12) * 30 * k, rLeg: 0 });
export const TEA = { rFwd: 62, rUp: -8 };   // Mom holding her cup

// ---- the worlds ----
export const YARD = (S, cam, time = 'morning', o = {}) => { const E = bogside51(S, { time, ...o }); cam.far = 1100; cam.updateProjectionMatrix(); return E; };
export const SWAMP = (S, cam, o = {}) => { const E = blackmoor51(S, o); cam.far = 1300; cam.near = 0.3; cam.updateProjectionMatrix(); S.userData.faceFill = 1.3; return E; };
export const KIT = (S, cam, time = 'morning') => { const E = kitchen51(S, { time }); cam.far = 200; cam.updateProjectionMatrix(); S.userData.creep = 0.5; return E; };
// the hundredth monster at its mark, lit by its own two lights (a point light can't light a 34-stud prop evenly)
export const bog = (S, pos = K51.mon, ry = 0, k = 1) => { const m = bogger51(S); m.g.position.set(...pos); m.g.rotation.y = ry * D; const L1 = new THREE.SpotLight(0xcfe0ff, 520 * k, 170, 0.6, 0.8, 1.3); L1.position.set(pos[0] - 18, 30, pos[2] + 44); L1.target.position.set(pos[0], 20, pos[2]); S.add(L1, L1.target); const L2 = new THREE.PointLight(0x9affe0, 26 * k, 50, 1.4); L2.position.set(pos[0] + 7, 15, pos[2] + 15); S.add(L2); m.L = [L1, L2]; return m; };
// a caught monster from the trap: a cute blob tied up with rope rings and a big pink bow on its head
export const caught = (S, o, pos, ry = 0) => { const m = monster(S, o); m.root.position.set(...pos); m.root.rotation.y = ry * D; const s = o.size || 1; const rp = ropes51(m.body, 1.56, 3); rp.position.y = 1.7; rp.scale.set(1, 1, 0.86); const bw = bow51(m.body, 1.15); bw.position.set(0, (o.shape === 'tall' ? 4.5 : 3.7), 0.2); m.ropes = rp; m.bow = bw; m.tied = (t) => { m.animate(t, 'scared'); m.arms.forEach((a, i) => { a.rotation.z = (i ? 1 : -1) * 0.05; a.rotation.x = 0; }); }; return m; };
export { B51, K51, KT51 };
// Mom's slippers: fluffy pompoms on her pink boots, and (after a night in the swamp) mud
export const fluffy = (A, muddy = false) => { const fl = new THREE.MeshStandardMaterial({ color: 0xffd0e8, roughness: 1 }), mud = new THREE.MeshStandardMaterial({ color: 0x4a3420, roughness: 0.6 }); for (const leg of [A.legR, A.legL]) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), fl); p.position.set(0, -1.28, 0.62); leg.add(p);
    if (muddy) [[0.42, -1.86, 0.5, 0.22], [-0.44, -1.8, 0.3, 0.2], [0.1, -1.9, 0.62, 0.24], [-0.3, -1.5, 0.6, 0.15], [0.46, -1.6, -0.2, 0.17], [-0.5, -1.9, -0.3, 0.2], [0.2, -1.4, 0.64, 0.12]].forEach(([x, y, z, r]) => { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), mud); b.position.set(x, y, z); b.scale.y = 0.7; leg.add(b); }); } return A; };
export const swampMom = (S, f, pos, ry = 0) => fluffy(mom(S, f, pos, ry), true);
// the monster once it has tied itself up: sitting, ropes on, bow on, hands on its knees (k = how tied, 0..1)
export const tiedUp = (m, t = 0, k = 1, o = {}) => { m.set({ sit: 1, brow: -0.8, jaw: 0.05, lids: 0, lean: 0.06, bob: Math.sin(t * 1.8) * 0.08, ...o }); const [x, , z] = m.g.position; m.reach('R', V(x - 9, 5.4, z + 11.5)); m.reach('L', V(x + 9, 5.4, z + 11.5)); m.ropes.visible = k > 0; m.ropes.userData.set(k); m.bow.visible = k >= 1; return m; };
// play one builder across two script lines (the second line picks the same action up `at` seconds in)
export const cont = (fn, at, len) => (S, cam) => { const u = fn(S, cam); return (t) => u(at + t, len); };
