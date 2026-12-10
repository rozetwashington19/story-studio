// Episode 049 (I Checked Under My Monster's Bed) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, idle, HAIR_COLORS, nedRoom49, nook49, under49, den49, deep49, underBig49, mon49, N49, U49, DEN49, DEEP49, std, T } from '../../engine/kit.js';

// Ned (narrator), 37: light skin, receding ginger hair + ginger mustache, pale-blue striped pajamas, a navy sleep mask pushed up on his forehead, cream slippers.
export const NED = { skin: 'light', shirt: 0x8ab4e8, shirtStyle: 'stripes', pants: 0x8ab4e8, pantsStyle: 'plain', hair: 'receding', hairCol: HAIR_COLORS.ginger, beard: 'mustache', beardCol: HAIR_COLORS.ginger, outfit: [['headband', { col: 0x2a3a6a }], ['boots', { col: 0xe8d8c0 }]] };
// The girl of line 2 (asleep): brown skin, black puffs, pink sweater pajamas.
export const GIRL = { skin: 'brown', shirt: 0xf49ac0, shirtStyle: 'sweater', pants: 0xa880e0, pantsStyle: 'plain', hair: 'puffs', hairCol: HAIR_COLORS.black, rosy: true };
// The cookie boy of line 3: yellow skin, brown tousled hair, freckles, green rocket tee, navy pajama bottoms.
export const BOY = { skin: 'yellow', shirt: 0x5ab070, shirtStyle: 'tee', pants: 0x2a3a6a, pantsStyle: 'plain', hair: 'tousled', hairCol: HAIR_COLORS.brown, freckles: true };
// The dentist of line 4 (asleep): pale, balding grey, glasses, mint pajama shirt.
export const DENT = { skin: 'pale', shirt: 0xa8e0d0, shirtStyle: 'shirt', pants: 0xf4f4f8, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.gray, wrinkles: true, outfit: ['glasses'] };
export const CAST = { Ned: NED, Girl: GIRL, 'Cookie boy': BOY, Dentist: DENT };
export const CAST_SET = 'night';

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const ned = (S, f, pos, ry = 0) => mk(S, NED, 'ned', f, pos, ry);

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
export const hold = (obj, A, side = 'R', dy = -0.75, dx = 0, dz = 0) => { const p = pinky(A, side); obj.position.set(p.x + dx, p.y + dy, p.z + dz); };
// lying on the back (face up, head toward -z of the root's yaw; ry 90 = head toward -x): y = mattress top + 0.45
export const lie = (A, x, y, z, ry = 0) => { A.root.rotation.order = 'YXZ'; A.root.position.set(x, y, z); A.root.rotation.set(-Math.PI / 2, ry * D, 0); if (A.blob) A.blob.visible = false; };
// hanging upside down (the peek under the bed): root above, head below
export const flip = (A, x, y, z) => { A.root.position.set(x, y, z); A.root.rotation.set(0, 0, Math.PI); if (A.blob) A.blob.visible = false; };
export const CLIMB = (t, k = 1) => { const s = Math.sin(t * 5); return { rUp: 0, lUp: 0, rFwd: 110 + s * 30 * k, lFwd: 110 - s * 30 * k, rLeg: 30 - s * 25 * k, lLeg: 30 + s * 25 * k, nod: 10, bob: Math.abs(s) * 0.05 }; };
export const FLAIL = (t) => ({ rUp: 90 + Math.sin(t * 17) * 50, lUp: 90 + Math.sin(t * 15 + 2) * 50, rLeg: Math.sin(t * 14) * 40, lLeg: Math.sin(t * 14 + 3) * 40 });

// ---- the worlds ----
export const NR = (S, cam, o = {}) => { const E = nedRoom49(S, o); cam.far = 200; cam.updateProjectionMatrix(); S.userData.creep = 0.5; return E; };
export const NOOK = (S, cam, kind) => { const E = nook49(S, kind); cam.far = 200; cam.updateProjectionMatrix(); S.userData.creep = 0.5; return E; };
export const UB = (S, cam) => { const E = under49(S); cam.far = 300; cam.updateProjectionMatrix(); S.userData.creep = 0.5; return E; };
export const DEN = (S, cam, who) => { const E = den49(S, who); cam.far = 900; cam.updateProjectionMatrix(); return E; };
export const DEEP = (S, cam, o = {}) => { const E = deep49(S, o); cam.far = 4000; cam.near = 1; cam.updateProjectionMatrix(); S.userData.faceFill = 0.6; return E; };
export const UBIG = (S, cam) => { const E = underBig49(S); cam.far = 1200; cam.updateProjectionMatrix(); return E; };

// several worlds in one shot (for internal cuts): each is built in its own group; sub.on(true) shows it and takes over background / fog / camera range
export const sub = (S, cam, build, { far = 300, near = 0.1 } = {}) => { const g = new THREE.Group(); S.add(g); const E = build(g, cam); const o = { g, E, on(v) { g.visible = v; if (v) { S.background = g.background; S.fog = g.fog || null; S.userData.look = 'night'; if (cam.far !== far || cam.near !== near) { cam.far = far; cam.near = near; cam.updateProjectionMatrix(); } } } }; o.on(false); return o; };
export const pick = (subs, k) => { subs.forEach((s, i) => { if (i !== k) s.on(false); }); subs[k].on(true); };
// ---- the monsters at their marks ----
export const morris = (S, pos = U49.morris, ry = 0) => { const m = mon49(S, 'morris'); m.root.position.set(...pos); m.root.rotation.y = ry * D; m.base = [...pos]; return m; };
export const brenda = (S, ry = 0) => { const m = mon49(S, 'brenda'); m.root.position.set(...DEN49.brenda.root); m.root.rotation.y = ry * D; m.base = [...DEN49.brenda.root]; return m; };
export const tinyM = (S, pos = DEN49.tiny.root, ry = 0) => { const m = mon49(S, 'tiny'); m.root.position.set(...pos); m.root.rotation.y = ry * D; m.base = [...pos]; return m; };
export const big = (S, pos = DEEP49.root, ry = 0) => { const m = mon49(S, 'big'); m.root.position.set(...pos); m.root.rotation.y = ry * D; m.base = [...pos]; return m; };
// animate + an extra tremble (k in studs) on top of the mood
export const mAnim = (m, t, mood = 'idle', k = 0) => { m.animate(t, mood); m.root.position.x = m.base[0] + Math.sin(t * 43) * k; m.root.position.z = m.base[2] + Math.sin(t * 37 + 1) * k * 0.5; };
// Brenda's blanket: a quilted dome she hides under; up 0 = lump, 1 = held up like a hood (eyes + mouth show)
export function blanket(S) { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); const cols = ['#4aa870', '#f49ac0', '#c8ecc0', '#2a7a6a', '#f4f0e8']; for (let i = 0; i < 8; i++) for (let k = 0; k < 8; k++) { x.fillStyle = cols[(i * 3 + k * 5) % 5]; x.fillRect(i * 32, k * 32, 32, 32); } x.strokeStyle = 'rgba(30,30,30,0.5)'; x.lineWidth = 2; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * 32, 0); x.lineTo(i * 32, 256); x.stroke(); x.beginPath(); x.moveTo(0, i * 32); x.lineTo(256, i * 32); x.stroke(); }
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(3, 1.5); const piv = new THREE.Group(); const [bx0, , bz0] = DEN49.brenda.root; piv.position.set(bx0, DEN49.brenda.top, bz0 - 4.4); S.add(piv);
  const m = new THREE.Mesh(new THREE.SphereGeometry(4.5, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), std({ map: tx, roughness: 1, side: THREE.DoubleSide })); m.scale.set(1.05, 1.5, 1); m.position.set(0, 0, 4.4); m.castShadow = true; piv.add(m);
  return { piv, m, set(up, t = 0, tremble = 0) { piv.rotation.x = -0.62 * up; piv.position.y = DEN49.brenda.top + 1.8 * up; m.scale.set(1.05 + Math.sin(t * 41) * 0.012 * tremble, 1.5 + Math.sin(t * 37) * 0.03 * tremble, 1); } }; }
export { N49, U49, DEN49, DEEP49 };
