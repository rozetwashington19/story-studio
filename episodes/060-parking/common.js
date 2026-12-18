// Episode 060 (I Booted a Spaceship) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, idle, HAIR_COLORS, plainview60, cityhall60, book60, pole60, ticket60, burst44, dust44, VIO60, CYA60, YEL60, AMB60, P60, U60 } from '../../engine/kit.js';

// Bernice (narrator), 51: light skin, auburn low bun, glasses, navy uniform, hi-vis yellow vest, navy cap, badge, black boots — ticket book in her left hand. Navy + hi-vis YELLOW.
export const BERN = { skin: 'light', shirt: 0x1e2a4a, shirtStyle: 'uniform', pants: 0x1c2233, pantsStyle: 'plain', hair: 'lowbun', hairCol: HAIR_COLORS.auburn, wrinkles: true, outfit: [['vest', { col: 0xe6f032 }], ['cap', { col: 0x1e2a4a }], 'glasses', 'badge', ['belt', { col: 0x1a1a1e }], ['boots', { col: 0x1a1a1e }], ['wristband', { col: 0xd8dce4 }]] };
// Grand Conqueror Zub: green, one giant violet eye, antennae, silver-violet space suit, crimson cape, silver boots + gloves. GREEN + VIOLET (his laser, his ship).
export const ZUB = { skin: 0x6ad04a, shirt: 0x6a56c8, shirtStyle: 'spacesuit', pants: 0x3a2e78, pantsStyle: 'plain', hair: 'buzz', hairCol: 0x58b83c, outfit: [['antennae', { col: VIO60 }], ['cape', { col: 0xb01e4a }], ['belt', { col: 0xd8dce4 }], ['boots', { col: 0xc8ccd8 }], ['gloves', { col: 0xc8ccd8 }]] };
// The Inspector (Galactic Parking Authority): teal-blue, one eye, little white cap, navy uniform, lime hi-vis vest, cyan antennae. TEAL + CYAN.
export const INSP = { skin: 0x3ab0c8, shirt: 0x24345e, shirtStyle: 'uniform', pants: 0x1c2233, pantsStyle: 'plain', hair: 'buzz', hairCol: 0x2f9ab0, outfit: [['antennae', { col: CYA60 }], ['vest', { col: 0xb8f03a }], ['cap', { col: 0xf6f4ee }], 'badge', ['boots', { col: 0x1a1a1e }]] };
// Mabel (Mom), 78 (scale 0.86): white perm, glasses, lilac cardigan, pearl scarf, plum trousers, satchel purse. Lilac + pearl.
export const MOM = { skin: 'light', shirt: 0xb89ae0, shirtStyle: 'sweater', pants: 0x5a3a6a, pantsStyle: 'plain', hair: 'perm', hairCol: HAIR_COLORS.white, wrinkles: true, rosy: true, outfit: ['glasses', ['scarf', { col: 0xfaf6ff }], ['satchel', { col: 0x8a3a5a }]] };
// Mayor Dunn, 58: tan, grey comb-over, moustache, forest-green blazer, gold tie + sash. Green + gold.
export const MAYOR = { skin: 'tan', shirt: 0x2a6a44, shirtStyle: 'blazer', pants: 0x2a2a30, pantsStyle: 'plain', hair: 'combover', hairCol: HAIR_COLORS.gray, beard: 'mustache', beardCol: HAIR_COLORS.gray, wrinkles: true, outfit: [['tie', { col: 0xf2c84a }], ['sash', { col: 0xf2c84a }]] };
export const SOLDIER = (i) => ({ skin: ['brown', 'light', 'tan'][i % 3], shirt: 0x5a6a3a, shirtStyle: 'uniform', pants: 0x4a5630, pantsStyle: 'plain', hair: 'buzz', hairCol: HAIR_COLORS.black, ...(i % 3 === 1 ? { beard: 'stubble' } : {}), outfit: [['helmet', { col: 0x4a5a30 }], ['boots', { col: 0x2a2418 }], ['belt', { col: 0x2a2418 }]] });
export const EMT = { skin: 'brown', shirt: 0xf4f4f0, shirtStyle: 'uniform', pants: 0x26365a, pantsStyle: 'plain', hair: 'braids', hairCol: HAIR_COLORS.black, outfit: [['cap', { col: 0xc8281e }], ['satchel', { col: 0xc8281e }]] };
export const BRIDE = { skin: 'tan', shirt: 0xfaf8f2, shirtStyle: 'sweater', pants: 0xf2eee6, pantsStyle: 'plain', hair: 'bun', hairCol: HAIR_COLORS.darkbrown, rosy: true, outfit: [['bow', { col: 0xfaf8f2 }], ['scarf', { col: 0xffc2dc }]] };
export const GROOM = { skin: 'yellow', shirt: 0x1c1c22, shirtStyle: 'blazer', pants: 0x1c1c22, pantsStyle: 'plain', hair: 'slick', hairCol: HAIR_COLORS.black, outfit: [['bowtie', { col: 0xfaf8f2 }]] };
export const CLERK = { skin: 'pale', shirt: 0x7a9a6a, shirtStyle: 'sweater', pants: 0x4a4a52, pantsStyle: 'plain', hair: 'bob', hairCol: HAIR_COLORS.saltpepper, wrinkles: true, outfit: ['glasses', ['tie', { col: 0x8a3a2a }]] };
export const CAST = { Bernice: BERN, 'Zub': ZUB, 'Inspector': INSP, 'Mom (Mabel)': MOM, 'Mayor Dunn': MAYOR, 'Soldier': SOLDIER(0), 'EMT': EMT, 'Bride': BRIDE, 'Groom': GROOM, 'Clerk': CLERK };
const CROWD_SH = [0xc0563a, 0x8a5aa8, 0xd8b040, 0x6a9a5a, 0xd87a9a, 0x4a9a9a, 0xb86a3a, 0xe8e0d0], CROWD_HAIR = ['short', 'long', 'bun', 'receding', 'braids', 'curly', 'ponytail', 'afro', 'crew', 'spiky'], CROWD_SKIN = ['tan', 'brown', 'yellow', 'pale', 'light'], CROWD_HC = ['brown', 'blonde', 'darkbrown', 'gray', 'ginger', 'platinum', 'black'], CROWD_ST = ['tee', 'shirt', 'plaid', 'sweater', 'stripes', 'hoodie'];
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
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const hand = (A, side = 'R') => { const p = pinky(A, side); return [p.x, p.y, p.z]; };
export const hold = (obj, A, side = 'R', dy = 0, dx = 0, dz = 0) => { const p = pinky(A, side); obj.position.set(p.x + dx, p.y + dy, p.z + dz); };

// ---- the worlds ----
export const W = (S, cam, o = {}) => { const E = plainview60(S, o); cam.far = 2400; cam.near = 0.3; cam.updateProjectionMatrix(); return E; };
export const CH = (S, cam) => { const E = cityhall60(S); cam.near = 0.3; cam.updateProjectionMatrix(); return E; };

// ---- people ----
// Bernice with her ticket book in the left hand (A.book; call A.H(t) after posing). BOOK = the arm pose that carries it; WRITE(t) = scribbling in it.
export const BOOK = { lFwd: 52, lUp: -12 };
export const WRITE = (t, k = 1) => ({ lFwd: 62, lUp: -16, rFwd: 66 + Math.sin(t * 23) * 3 * k, rUp: -24 + Math.sin(t * 17) * 4 * k, nod: 16 });
export const bern = (S, f, pos, ry = 0, { book = true } = {}) => { const A = mk(S, BERN, 'bernice', f, pos, ry); if (book) { A.book = book60(); S.add(A.book); }
  A.H = () => { if (!A.book || !A.book.visible) return; const p = pinky(A, 'L'); A.book.position.set(p.x, p.y + 0.3, p.z); A.book.rotation.set(-0.5, A.root.rotation.y, 0); }; return A; };
export const zub = (S, f, pos, ry = 0, s = 1.18) => mk(S, ZUB, 'zub', f, pos, ry, s);
export const insp = (S, f, pos, ry = 0, s = 1.08) => { const A = mk(S, INSP, 'inspector', f, pos, ry, s); A.book = book60(); S.add(A.book); A.H = () => { const p = pinky(A, 'L'); A.book.position.set(p.x, p.y + 0.3, p.z); A.book.rotation.set(-0.5, A.root.rotation.y, 0); }; return A; };
export const mom = (S, f, pos, ry = 0) => mk(S, MOM, 'mom', f, pos, ry, 0.86);
export const mayor = (S, f, pos, ry = 0) => mk(S, MAYOR, 'mayor', f, pos, ry);
// the mayor's statue: a gold avatar on the plinth (S60.statue.userData.top)
export const statue = (S, pos = P60.statue) => { const A = add(S, makeAvatar({ ...MAYOR, name: 'statue', face: 'proud', blob: false }), [pos[0], 3.6, pos[2]], 0); const gold = new THREE.MeshStandardMaterial({ color: 0xe8b830, metalness: 0.85, roughness: 0.28, emissive: 0x4a3200, emissiveIntensity: 0.5 }); A.root.traverse(o => { if (o.isMesh) o.material = gold; }); A.pose({ rFwd: 100, rUp: 20, lUp: -30, lFwd: 30, nod: -8 }); A.gold = gold; return A; };
// sparks / dust
export const sparks = (S, col = YEL60, n = 40) => { const b = burst44(S, n, col); return (t, o, t0, speed = 8, life = 0.6) => b(t, o, t0, { speed, size: 0.5, life, up: 2, grav: 9 }); };
export const puff = (S, n = 16, col = 0xd8c8a8) => { const d = dust44(S, n, col); return (t, o, t0, r = 5, life = 1.1) => d(t, o, t0, r, life); };
// confetti: n little squares falling inside a box around (cx, cz)
export const confetti = (S, n = 140, cx = 0, cz = 0, w = 40, d = 20, top = 16) => { const cols = [0xe8342a, 0x2a6ad8, 0xf6c518, 0x3aa85a, 0xff8ab8, 0xf6f0e6]; const im = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.34, 0.24), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), n); im.frustumCulled = false; S.add(im); const c = new THREE.Color(), sd = [...Array(n)].map((_, i) => { im.setColorAt(i, c.setHex(cols[i % 6])); const r = (k) => (Math.sin(i * 12.9898 * k) * 43758.5453) % 1; return [Math.abs(r(1)), Math.abs(r(2)), Math.abs(r(3)), Math.abs(r(4))]; }); im.instanceColor.needsUpdate = true; const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
  return (t, k = 1) => { im.visible = k > 0; sd.forEach(([a, b, cph, sp], i) => { const u = (t * (0.16 + sp * 0.12) + cph) % 1; m.compose(v.set(cx + (a - 0.5) * w + Math.sin(t * 1.3 + i) * 0.8, top * (1 - u), cz + (b - 0.5) * d), q.setFromEuler(e.set(t * 3 + i, t * 2.2 + i * 2, i)), one); im.setMatrixAt(i, m); }); im.instanceMatrix.needsUpdate = true; }; };
// a paper slip stuck on something / fluttering: slips(S, n) → array of ticket meshes
export const slips = (S, n, w = 0.9) => [...Array(n)].map(() => { const t = ticket60(w); S.add(t); t.visible = false; return t; });
export { P60, U60, VIO60, CYA60, YEL60, AMB60 };
// build two sets in one shot and switch on a cut
export const scene = (S, build) => { const n0 = S.children.length; const E = build(); const objs = S.children.slice(n0).map(o => [o, o.visible]); const bg = S.background, fog = S.fog, lk = S.userData.look; return { E, on(v) { objs.forEach(([o, vis]) => { o.visible = v && vis; }); if (v) { S.background = bg; S.fog = fog; S.userData.look = lk; } } }; };
export const two = (fa, fb, cut = 0.5) => (S, cam) => { const a = scene(S, () => fa(S, cam)), b = scene(S, () => fb(S, cam)); return (t, d) => { const first = t < d * cut; a.on(first); b.on(!first); if (first) a.E(t, d * cut); else b.E(t - d * cut, d * (1 - cut)); }; };
