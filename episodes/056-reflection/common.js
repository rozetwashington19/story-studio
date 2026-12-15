// Episode 056 (My Reflection Quit My Job) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS, bath56, backside56, bloom56, office56, patch56, CY56 } from '../../engine/kit.js';

const ROBE = 0x8a2438, TOWEL = 0xf2e6c8;
// Stan (narrator), 43: light skin, receding brown hair, glasses, a burgundy bathrobe with a cream towel collar + belt, blue slippers. He spends the day BEHIND the glass (cyan light).
export const STAN = { skin: 'light', shirt: ROBE, shirtStyle: 'plain', pants: ROBE, pantsStyle: 'plain', hair: 'receding', hairCol: HAIR_COLORS.brown, outfit: ['glasses', ['belt', { col: TOWEL }], ['scarf', { col: TOWEL }], ['boots', { col: 0x4a9ad8 }]] };
// Nats, his reflection: the same man in the same robe (that is the point) — told apart by where he is (the warm real world) and by his face (smug, cocky, beaming).
export const NATS = { ...STAN };
// Stan at work (the flashbacks): grey blazer, sad brown tie.
export const STAN_WORK = { skin: 'light', shirt: 0x7a7f88, shirtStyle: 'blazer', pants: 0x4a4e58, pantsStyle: 'plain', hair: 'receding', hairCol: HAIR_COLORS.brown, outfit: ['glasses', ['tie', { col: 0x6a4a2a }]] };
// Stan at the flower shop (the ending): yellow shirt, green apron.
export const STAN_SHOP = { skin: 'light', shirt: 0xf2c84a, shirtStyle: 'shirt', pants: 0x3a4a6a, pantsStyle: 'jeans', hair: 'receding', hairCol: HAIR_COLORS.brown, outfit: ['glasses', ['apron', { col: 0x2f7a4a }]] };
// Joy, 40, the florist: brown skin, auburn puffs with a pink headband, sunflower-yellow sweater, green apron, jeans.
export const JOY = { skin: 'brown', shirt: 0xf2a81e, shirtStyle: 'sweater', pants: 0x2a4a7a, pantsStyle: 'jeans', hair: 'puffs', hairCol: HAIR_COLORS.auburn, outfit: [['headband', { col: 0xff6ab0 }], ['apron', { col: 0x2f7a4a }]] };
// Mr. Brock, 58, the boss: pale, balding grey, walrus moustache, wrinkles, charcoal blazer, red tie, glasses.
export const BROCK = { skin: 'pale', shirt: 0x3a3a48, shirtStyle: 'blazer', pants: 0x2a2a34, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.gray, beard: 'walrus', wrinkles: true, outfit: ['glasses', ['tie', { col: 0xc8281e }]] };
// the proof vignettes
export const COMMUTER = { skin: 'tan', shirt: 0x1e8a8a, shirtStyle: 'blazer', pants: 0x26263a, pantsStyle: 'plain', hair: 'bob', hairCol: HAIR_COLORS.black, outfit: [['satchel', { col: 0x8a5a2a }]] };
export const COMMUTER_R = { ...COMMUTER, shirt: 0xff7a5a, shirtStyle: 'tee', outfit: ['sunglasses', ['cowboyhat', { col: 0xe8d08a }]] };
export const BUILDER = { skin: 'brown', shirt: 0x3a6ab0, shirtStyle: 'plaid', pants: 0x4a4a52, pantsStyle: 'jeans', hair: 'buzz', hairCol: HAIR_COLORS.black, beard: 'stubble', outfit: [['hardhat', { col: 0xf2c21e }], ['vest', { col: 0xf2702a }]] };
export const BUILDER_R = { ...BUILDER, outfit: [['hardhat', { col: 0xf2c21e }], ['vest', { col: 0xf2702a }], 'sunglasses'] };
export const DENTIST = { skin: 'yellow', shirt: 0x9ad8d0, shirtStyle: 'plain', pants: 0x9ad8d0, pantsStyle: 'plain', hair: 'bun', hairCol: HAIR_COLORS.black, outfit: [['labcoat', { col: 0xf4f4f0 }]] };
export const DINER = { skin: 'light', shirt: 0x8a5ad0, shirtStyle: 'sweater', pants: 0x3a3a48, pantsStyle: 'plain', hair: 'long', hairCol: HAIR_COLORS.blonde };
export const STRANGER = { skin: 'brown', shirt: 0x1c1c22, shirtStyle: 'jacket', pants: 0x2a3a5a, pantsStyle: 'jeans', hair: 'crew', hairCol: HAIR_COLORS.darkbrown, beard: 'goatee' };
// Stan's shadow: the same silhouette, all black — only the eyes and the grin show.
export const SHADOW = { skin: 0x0b0b10, shirt: 0x0b0b10, shirtStyle: 'plain', pants: 0x0b0b10, pantsStyle: 'plain', hair: 'receding', hairCol: 0x0b0b10 };
export const CAST = {  'Stan / Nats': STAN, 'Stan (work)': STAN_WORK, 'Stan (shop)': STAN_SHOP, Joy: JOY, 'Mr. Brock': BROCK, Commuter: COMMUTER, 'Her reflection': COMMUTER_R, Builder: BUILDER, Dentist: DENTIST, Diner: DINER, Stranger: STRANGER, Shadow: SHADOW };

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) { A.root.scale.setScalar(scale); if (A.blob) A.blob.visible = false; } A.s = scale; A._f = face; return A; };
export const stan = (S, f = 'flat', pos = [0, 0, -3.4], ry = 180, o = STAN, name = 'stan') => mk(S, o, name, f, pos, ry);
export const nats = (S, f = 'smug', pos = [0, 0, -8.6], ry = 0, name = 'nats') => mk(S, NATS, name, f, pos, ry);
export const joy = (S, f = 'happy', pos = [4.7, 0, -4.0], ry = -30, name = 'joy') => mk(S, JOY, name, f, pos, ry);
export const brock = (S, f = 'stern') => { const A = mk(S, BROCK, 'brock', f, [5.9, 0.4, -3.5], -90); return A; };
export const mini = (S, f, scale, name = 'mini') => mk(S, STAN, name, f, [0, 0, 0], 0, scale);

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
export const hw = (A, y = 0) => { const v = headOf(A); return [v.x, v.y + y, v.z]; };
export const cu = (cam, p, A, o = {}) => faceCam(cam, p, hw(A), o.ry ?? A.root.rotation.y / D, o);
export const allow = (S, ...pairs) => { S.userData.allowContact = [...(S.userData.allowContact || []), ...pairs]; };
const backOut = t => { if (t <= 0) return 0; if (t >= 1) return 1; const c = 1.7, u = t - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
export function hn(keys, t, fn = backOut) { if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) { const [t0, a] = keys[i], [t1, b] = keys[i + 1]; if (t <= t1) return a + (b - a) * fn((t - t0) / (t1 - t0)); } return keys[keys.length - 1][1]; }
export const sml = (keys, t) => hn(keys, t, x => x * x * (3 - 2 * x));
export const shake = (cam, t, t0, k = 1, len = 0.7) => { const u = t - t0; if (u < 0 || u > len) return; const a = Math.exp(-u * 6 * 0.7 / len) * 0.25 * k; cam.position.x += Math.sin(u * 60) * a; cam.position.y += Math.sin(u * 47 + 1) * a; };
export const look = (l, k = 0.45) => ({ turn: l.turn * k, nod: l.nod * k });
export const face = (A, t, keys) => { let f = keys[0][1]; for (const [t0, n] of keys) if (t >= t0) f = n; if (A._f !== f) { A.setFace(f); A._f = f; } };
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const hold = (obj, A, side = 'R', dy = 0, dx = 0, dz = 0) => { const p = pinky(A, side); obj.position.set(p.x + dx, p.y + dy, p.z + dz); };
const _q = new THREE.Quaternion(), _e = new THREE.Euler();
export const inHand = (obj, A, side = 'R', tilt = 1.2) => { const arm = side === 'R' ? A.armR : A.armL; const p = pinky(A, side); obj.position.copy(p); arm.getWorldQuaternion(obj.quaternion); obj.quaternion.multiply(_q.setFromEuler(_e.set(tilt, 0, 0))); };

// ---- mirror maths ----
const SW = { rUp: 'lUp', lUp: 'rUp', rFwd: 'lFwd', lFwd: 'rFwd', rLeg: 'lLeg', lLeg: 'rLeg', rLegOut: 'lLegOut', lLegOut: 'rLegOut' }, NEG = { turn: 1, tilt: 1, bodyTurn: 1, bodyTilt: 1 };
// the mirror image of a pose (left and right swap, yaw and roll flip)
export const mir = (p) => { const o = {}; for (const k in p) o[SW[k] || k] = NEG[k] ? -p[k] : p[k]; return o; };
// put B where A's reflection stands, for a mirror in the plane z = zm
export const refl = (A, B, zm) => { const p = A.root.position; B.root.position.set(p.x, p.y, 2 * zm - p.z); B.root.rotation.y = Math.PI - A.root.rotation.y; };

// ---- scenes ----
const far = (cam, f = 1600) => { cam.far = f; cam.near = 0.3; cam.updateProjectionMatrix(); };
export const bath = (S, cam, o = {}) => { const E = bath56(S, o); far(cam, 400); S.userData.creep = 0; return E; };
export const street = (S, cam, o = {}) => { const E = bloom56(S, o); far(cam); return E; };
export const office = (S, cam) => { const E = office56(S); far(cam, 400); S.userData.creep = 0; return E; };
export const back = (S, cam, o = {}) => { const E = backside56(S, o); far(cam); return E; };
// build a second set in the same shot and switch between them on a cut: const A = scene(S, () => …); A.on(false)
export const scene = (S, build) => { const n0 = S.children.length; const bg0 = S.background, fog0 = S.fog; const E = build(); const objs = S.children.slice(n0).map(o => [o, o.visible]); const bg = S.background, fog = S.fog; return { E, on(v) { objs.forEach(([o, vis]) => { o.visible = v && vis; }); if (v) { S.background = bg; S.fog = fog; } } }; };

// two round "reflection" lenses on a face (sunglasses / Mr. Brock's glasses); returns where a mini stands in lens i (world position of its feet)
export const lenses = (A, r = 0.26, y = 0.17, dx = 0.31, z = 0.67) => { const L = [-1, 1].map(s => { const p = patch56(r * 2, r * 2, true); p.position.set(s * dx, y, z); A.headMesh.add(p); return p; }); const br = new THREE.Mesh(new THREE.BoxGeometry(dx * 2 - r * 2 + 0.06, 0.05, 0.04), new THREE.MeshStandardMaterial({ color: 0x16161c })); br.position.set(0, y + 0.04, z); A.headMesh.add(br);
  return (i, sc) => { A.root.updateMatrixWorld(true); return A.headMesh.localToWorld(new THREE.Vector3((i ? 1 : -1) * dx, y - r * 0.82, z + 0.035)); }; };
// loose sheets of paper flying up from `o` at t0
export const papers = (S, n = 12) => { const m = new THREE.MeshStandardMaterial({ color: 0xfbf8ee, roughness: 0.8, side: THREE.DoubleSide }); const P = [...Array(n)].map((_, i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 1.0), m); p.castShadow = true; S.add(p); const a = i * 2.4; return [p, Math.cos(a) * (1.2 + (i % 3)), 5 + (i % 4) * 1.4, Math.sin(a) * (1 + (i % 2)), i]; });
  return (t, o, t0) => { const u = t - t0; P.forEach(([p, vx, vy, vz, i]) => { p.visible = u >= 0; if (u < 0) return; const y = o[1] + vy * u - 4.2 * u * u; p.position.set(o[0] + vx * u + Math.sin(u * 5 + i) * 0.3, Math.max(0.05, y), o[2] + vz * u); if (y > 0.05) p.rotation.set(u * 5 + i, u * 3 + i * 2, u * 4); else p.rotation.set(-Math.PI / 2, 0, i); }); }; };
// a little cyan flash where somebody goes through the glass
export const ripple = (S) => { const L = new THREE.PointLight(CY56, 0, 30, 1.5); S.add(L); const r = new THREE.Mesh(new THREE.RingGeometry(0.7, 0.9, 40), new THREE.MeshBasicMaterial({ color: CY56, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, fog: false })); r.renderOrder = 7; S.add(r);
  return (t, o, t0, k = 1) => { const u = t - t0; const on = u >= 0 && u < 0.7; r.visible = on; L.intensity = on ? 60 * k * Math.exp(-u * 5) : 0; if (!on) return; L.position.set(o[0], o[1], o[2] + 1); r.position.set(o[0], o[1], o[2] + 0.12); r.scale.setScalar(0.4 + u * 5 * k); r.material.opacity = 0.9 * (1 - u / 0.7); }; };
export { CY56 };
