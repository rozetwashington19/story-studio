// Episode 059 (I Bit the Hook on Purpose) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, idle, HAIR_COLORS, outfit, lowtide59, deck59, P59, hookLine59, pot59, cocoa59, megaphone59, blanketWrap59, vestLabel59, dust44, burst44 } from '../../engine/kit.js';

// Wade (narrator), 34: tan, auburn crew cut + stubble, yellow raincoat, teal scarf, navy trousers, red boots — later a cooking pot on his head. Yellow + teal.
export const WADE = { skin: 'tan', shirt: 0xf2c230, shirtStyle: 'jacket', pants: 0x26466a, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.auburn, beard: 'stubble', outfit: [['boots', { col: 0xc8322a }], ['scarf', { col: 0x2a9a9a }], 'belt'] };
// Mayor Brine, 63: pale, white slick hair + full white beard, top hat, maroon blazer, gold sash. Maroon + gold.
export const MAYOR = { skin: 'pale', shirt: 0x7a2a3a, shirtStyle: 'blazer', pants: 0x2a2a30, pantsStyle: 'plain', hair: 'slick', hairCol: HAIR_COLORS.white, beard: 'full', beardCol: HAIR_COLORS.white, wrinkles: true, hat: true, hatCol: 0x2a2a30, outfit: [['sash', { col: 0xf2c84a }], ['bowtie', { col: 0xf2c84a }]] };
// Gus the mailman, 45: brown skin, black buzz cut, moustache, blue uniform, cap, satchel. Blue.
export const MAIL = { skin: 'brown', shirt: 0x3a6ab0, shirtStyle: 'uniform', pants: 0x2a3a5a, pantsStyle: 'plain', hair: 'buzz', hairCol: HAIR_COLORS.black, beard: 'mustache', outfit: [['cap', { col: 0x2a4a8a }], 'satchel'] };
// Dr. Molar the dentist, 38: black bob, glasses, mint shirt, white lab coat. Mint + white.
export const DENT = { skin: 'yellow', shirt: 0x7ad8c0, shirtStyle: 'shirt', pants: 0xe8e8ec, pantsStyle: 'plain', hair: 'bob', hairCol: HAIR_COLORS.black, outfit: ['labcoat', 'glasses'] };
// Grandma Pearl, 81 (scale 0.88): silver perm, glasses, pink sweater, pearl-white scarf, plum skirt-trousers. Pink + pearl.
export const PEARL = { skin: 'light', shirt: 0xd870a8, shirtStyle: 'sweater', pants: 0x6a4a7a, pantsStyle: 'plain', hair: 'perm', hairCol: HAIR_COLORS.silver, wrinkles: true, rosy: true, outfit: ['glasses', ['scarf', { col: 0xfaf6ff }]] };
// Captain Marge, 52: brown skin, salt-and-pepper low bun, white captain's cap, navy uniform, orange life vest, badge. Navy + ORANGE (rescue colour).
export const MARGE = { skin: 'brown', shirt: 0x1e3a5a, shirtStyle: 'uniform', pants: 0x1e2a3a, pantsStyle: 'plain', hair: 'buzz', hairCol: HAIR_COLORS.black, outfit: [['lifevest', { col: P59.orange }], ['boots', { col: 0x2a2a30 }]] };
// the deckhands: orange beanie / navy beanie, teal sweaters, life vests
export const HAND = (i) => ({ skin: ['light', 'tan'][i % 2], shirt: [0x2a7a8a, 0x4a5a9a][i % 2], shirtStyle: 'sweater', pants: 0x2a3a4a, pantsStyle: 'plain', hair: 'short', hairCol: HAIR_COLORS.brown, ...(i % 2 ? { beard: 'full' } : { freckles: true }), outfit: [['lifevest', { col: P59.orange }], ['beanie', { col: i % 2 ? 0x1e3a5a : 0xf2a23a }], ['gloves', { col: 0x2a2a30 }]] });
export const CAST = { Wade: WADE, 'Mayor Brine': MAYOR, 'Gus (mail)': MAIL, 'Dr. Molar': DENT, 'Grandma Pearl': PEARL, 'Capt. Marge': MARGE, 'Deckhand': HAND(0), 'Deckhand 2': HAND(1) };
const CROWD_SH = [0xc0563a, 0x8a5aa8, 0xd8b040, 0x6a9a5a, 0xd87a9a, 0x4a9a9a, 0xb86a3a, 0xe8e0d0], CROWD_HAIR = ['short', 'long', 'lowbun', 'receding', 'braids', 'curly', 'ponytail', 'afro', 'bun', 'spiky'], CROWD_SKIN = ['light', 'tan', 'yellow', 'pale', 'brown'], CROWD_HC = ['brown', 'blonde', 'darkbrown', 'gray', 'ginger', 'platinum', 'black'], CROWD_ST = ['tee', 'shirt', 'plaid', 'sweater', 'stripes', 'hoodie'];
export const crowdP = (i) => ({ skin: CROWD_SKIN[i % 5], shirt: CROWD_SH[(i * 3) % 8], shirtStyle: CROWD_ST[(i * 5) % 6], pants: [0x4a3a5a, 0x4a3a2a, 0x3a3a40][i % 3], hair: CROWD_HAIR[(i * 7) % 10], hairCol: HAIR_COLORS[CROWD_HC[(i * 4) % 7]], ...(i % 4 === 1 ? { outfit: ['glasses'] } : {}), ...(i % 5 === 2 ? { wrinkles: true } : {}), ...(i % 6 === 3 ? { beard: 'goatee' } : {}) });

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const towns = (S, i, f, pos, ry = 0) => mk(S, crowdP(i), 'town' + i, f, pos, ry, 0.94 + (i % 3) * 0.04);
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
export const allowAll = (S, names) => { for (let i = 0; i < names.length; i++) for (let j = i + 1; j < names.length; j++) allow(S, [names[i], names[j]]); };
const backOut = t => { if (t <= 0) return 0; if (t >= 1) return 1; const c = 1.7, u = t - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
export function hn(keys, t, fn = backOut) { if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) { const [t0, a] = keys[i], [t1, b] = keys[i + 1]; if (t <= t1) return a + (b - a) * fn((t - t0) / (t1 - t0)); } return keys[keys.length - 1][1]; }
export const sml = (keys, t) => hn(keys, t, x => x * x * (3 - 2 * x));
export const shake = (cam, t, t0, k = 1, len = 0.7) => { const u = t - t0; if (u < 0 || u > len) return; const a = Math.exp(-u * 6 * 0.7 / len) * 0.25 * k; cam.position.x += Math.sin(u * 60) * a; cam.position.y += Math.sin(u * 47 + 1) * a; };
export const look = (l, k = 0.45) => ({ turn: l.turn * k, nod: l.nod * k });
export const face = (A, t, keys) => { let f = keys[0][1]; for (const [t0, n] of keys) if (t >= t0) f = n; if (A._f !== f) { A.setFace(f); A._f = f; } };
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const hold = (obj, A, side = 'R', dy = 0, dx = 0, dz = 0) => { const p = pinky(A, side); obj.position.set(p.x + dx, p.y + dy, p.z + dz); };

// ---- the worlds ----
export const W = (S, cam, o = {}) => { const E = lowtide59(S, o); cam.far = 1700; cam.near = 0.3; cam.updateProjectionMatrix(); return E; };
export const DK = (S, cam, o = {}) => { const E = deck59(S, o); cam.far = 2600; cam.near = 0.3; cam.updateProjectionMatrix(); return E; };

// ---- props on people ----
const vestMeshes = (A) => { const out = []; A.body.traverse(c => { if (c.isMesh && c.userData.part === 'outfit lifevest') out.push(c); }); return out; };
// kit(A, { pot, vest, blanket, cup }): the pot on the head (A.pot), the orange bib (A.vestOn(bool)), the blanket (A.blanket), the cocoa (A.cup; call A.H(t) every frame)
export const kit = (S, A, { pot = false, vest = false, blanket = false, cup = false } = {}) => {
  if (pot) { const p = pot59(); p.position.set(0, 0.7, 0); p.rotation.y = 0.5; A.headMesh.add(p); A.pot = p; }
  if (vest) { outfit(A, [['lifevest', { col: P59.orange }]]); const vm = [...vestMeshes(A), ...vestLabel59(A)]; A.vestOn = (v) => vm.forEach(m => { m.visible = v; }); }
  if (blanket) { A.blanket = blanketWrap59(A); }
  if (cup) { A.cup = cocoa59(); S.add(A.cup); }
  A.H = (t = 0, side = 'R') => { if (!A.cup) return; const p = pinky(A, side); A.cup.position.set(p.x, p.y + 0.1, p.z + 0.12); A.cup.rotation.y = A.root.rotation.y; A.cup.userData.steam(t); };
  return A; };
export const CUP = { rFwd: 58, rUp: -8 };                       // holding a cup in front of the chest
export const wade = (S, f, pos, ry = 0, o = {}) => kit(S, mk(S, WADE, 'wade', f, pos, ry), o);
// somebody the lifeboat threw back: blanket, orange bib, cocoa
export const back = (S, preset, name, f, pos, ry = 0, scale = 1) => kit(S, mk(S, preset, name, f, pos, ry, scale), { vest: true, blanket: true, cup: true });
// Captain Marge with her megaphone (M.mega; M.G(up) keeps it in her right hand, pointing where she faces)
export const capMesh = () => { const g = new THREE.Group(); const w = new THREE.MeshStandardMaterial({ color: 0xf6f4ee, roughness: 0.6 }), n = new THREE.MeshStandardMaterial({ color: 0x1e3a5a, roughness: 0.5 }); const d = new THREE.Mesh(new THREE.SphereGeometry(0.69, 20, 10, 0, 6.283, 0, Math.PI / 2), w); d.scale.y = 0.72; d.position.y = 0.1; g.add(d); const br = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.06, 0.3), n); br.position.set(0, 0.1, 0.74); g.add(br); const bd = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.2, 20), n); bd.position.y = 0.1; g.add(bd); const bdg = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), new THREE.MeshStandardMaterial({ color: 0xf2c84a, metalness: 0.8, roughness: 0.3 })); bdg.position.set(0, 0.26, 0.6); g.add(bdg); g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g; };
export const marge = (S, f, pos, ry = 0, { mega = true } = {}) => { const A = mk(S, MARGE, 'marge', f, pos, ry); vestLabel59(A); A.cap = capMesh(); A.cap.position.y = 0.5; A.headMesh.add(A.cap); if (mega) { A.mega = megaphone59(); S.add(A.mega); }
  A.G = (up = 0) => { if (!A.mega) return; const p = pinky(A, 'R'); A.mega.position.set(p.x, p.y + 0.25, p.z); A.mega.rotation.set(-up, A.root.rotation.y, 0); }; return A; };
export const MEGA = { rFwd: 118, rUp: -6 };                     // megaphone at the mouth
export const hand_ = (S, i, f, pos, ry = 0) => mk(S, HAND(i), 'hand' + i, f, pos, ry);

// ---- hooks ----
export const HK = (S, kind = 'donut', s = 1) => hookLine59(S, kind, { s });
// bite(A, H, t, {...}): the snack on the line H comes down in front of A's face (from t0), A leans in and bites at tb, and a beat later both leave for the surface.
// Returns { u (0…1 of the yank), lean, bit, pose } — add `pose` to A's pose. `base` = where A stands [x, y, z]; ry = A's facing.
export const bite = (A, H, t, { t0 = 0, tb = 1, base, ry = 0, hang = 0.14, h = 150, dur = 0.8, dist = 1.2, mouthY = 4.38, drop = 34, side = 0 }) => { const sc = A.s || 1; const fx = Math.sin(ry * D), fz = Math.cos(ry * D), rx = fz, rz = -fx;
  const dy = hn([[t0, drop], [t0 + 0.6, 0]], t), u = ramp(t, tb + hang, tb + hang + dur), up = h * u * u, lean = sm(t, tb - 0.22, tb), d = lerp(dist, 0.78, lean);
  const sd = side * (1 - lean) * sc; H.position.set(base[0] + fx * d * sc + rx * sd, base[1] + mouthY * sc + dy + up + Math.sin(t * 2.2) * 0.07 * (1 - lean), base[2] + fz * d * sc + rz * sd); H.rotation.y = ry * D; H.rotation.z = Math.sin(t * 1.7) * 0.05 * (1 - lean);
  A.root.position.set(base[0], base[1] + up, base[2]); A.root.rotation.y = ry * D;
  return { u, lean, bit: t >= tb, pose: u > 0 ? { lean: -12, nod: -30, rLeg: -16 + Math.sin(t * 24) * 12, lLeg: 8 - Math.sin(t * 24) * 12, rUp: 20 + Math.sin(t * 19) * 8, lUp: 20 - Math.sin(t * 19) * 8 } : { lean: 13 * lean, nod: -5 * lean } }; };
// sand puff + a burst of bubbles where somebody leaves the sea floor
export const puff = (S, n = 14, col = 0xf2e2b8) => { const b = burst44(S, n, col); return (t, o, t0, r = 2, life = 0.8) => b(t, o, t0, { speed: r * 2.4, size: 0.5, life, up: 1.6, grav: 3 }); };
export const zipFx = (S) => { const d = puff(S, 18, 0xf2e2b8), b = burst44(S, 36, 0xe8fbff); return (t, pos, t0) => { d(t, [pos[0], 0.3, pos[2]], t0, 2.4, 0.9); b(t, [pos[0], pos[1] + 3, pos[2]], t0, { speed: 6, size: 0.5, life: 0.9, up: 9, grav: -4 }); }; };
export { P59 };
// build two sets in one shot and switch on a cut: `.on(bool)` toggles everything that set added (lights included) and restores its background / fog
export const scene = (S, build) => { const n0 = S.children.length; const E = build(); const objs = S.children.slice(n0).map(o => [o, o.visible]); const bg = S.background, fog = S.fog; return { E, on(v) { objs.forEach(([o, vis]) => { o.visible = v && vis; }); if (v) { S.background = bg; S.fog = fog; } } }; };
export const two = (fa, fb, cut = 0.5) => (S, cam) => { const a = scene(S, () => fa(S, cam)), b = scene(S, () => fb(S, cam)); return (t, d) => { const first = t < d * cut; a.on(first); b.on(!first); if (first) a.E(t, d * cut); else b.E(t - d * cut, d * (1 - cut)); }; };
