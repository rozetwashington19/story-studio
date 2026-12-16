// Episode 057 (I Brought a Tuba to the Quiet Town) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, idle, HAIR_COLORS, SIT, feet26, pindrop57, P57, shushParts57, tuba57, triangle57, beater57, chalk53, stickSign57, slopeY57 } from '../../engine/kit.js';

// Bonnie (narrator), 30: brown skin, black bun + gold headband, red marching-band jacket with a gold sash, navy trousers, boots — and the tuba, always. Red + gold.
export const BONNIE = { skin: 'brown', shirt: 0xd8342a, shirtStyle: 'jacket', pants: 0x26365a, pantsStyle: 'plain', hair: 'bun', hairCol: HAIR_COLORS.black, outfit: [['sash', { col: 0xf2c420 }], ['headband', { col: 0xf2c420 }], ['boots', { col: 0x1e1e22 }]] };
// THE SHUSH: sixty feet of indigo fur (a scale-9 avatar), periwinkle face, ears like sails, pale belly. Indigo is his colour all episode; his eyes are moon-yellow in the dark.
export const SHUSH = { skin: P57.skin, shirt: 0x4a4594, shirtStyle: 'plain', pants: 0x443f8a, pantsStyle: 'plain', hair: 'buzz', hairCol: 0x3a3580 };
// Mayor Mimms, 60: pale, grey combover, walrus moustache, plum blazer, green bow tie, glasses, a tiny chalkboard. Plum + grey.
export const MAYOR = { skin: 'pale', shirt: 0x6a3a6a, shirtStyle: 'blazer', pants: 0x4a4a54, pantsStyle: 'plain', hair: 'combover', hairCol: HAIR_COLORS.gray, beard: 'walrus', wrinkles: true, outfit: [['bowtie', { col: 0x3a8a5a }], 'glasses'] };
// Mr. Figg, 91 (scale 0.9): light skin, white balding hair, white moustache, mustard cardigan, olive trousers, round glasses, red bow tie. Mustard + olive.
export const FIGG = { skin: 'light', shirt: 0xc89a3a, shirtStyle: 'sweater', pants: 0x5a5a3a, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.white, beard: 'mustache', beardCol: HAIR_COLORS.white, wrinkles: true, outfit: [['bowtie', { col: 0xc8322a }], 'glasses'] };
// Mr. Figg at 31 (the flashback): same glasses and bow tie, brown hair.
export const FIGG31 = { ...FIGG, hair: 'slick', hairCol: HAIR_COLORS.brown, wrinkles: false, shirt: 0xf4f0e6, shirtStyle: 'uniform', outfit: [['bowtie', { col: 0xc8322a }], 'glasses', ['sash', { col: 0x9a3a3e }]] };
// The mailman: tan, brown crew cut, blue uniform, cap, satchel — striped socks (later: enormous boots).
export const MAIL = { skin: 'tan', shirt: 0x3a6ab0, shirtStyle: 'uniform', pants: 0x2a3a5a, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.brown, beard: 'stubble', outfit: [['cap', { col: 0x2a4a8a }], 'satchel'] };
// the 1966 town band (flashback): cream uniforms + maroon sashes
export const BANDIE = (i) => ({ skin: ['tan', 'brown', 'yellow'][i % 3], shirt: 0xf4f0e6, shirtStyle: 'uniform', pants: 0x3a3a44, pantsStyle: 'plain', hair: ['afro', 'bob', 'crew'][i % 3], hairCol: HAIR_COLORS[['black', 'auburn', 'blonde'][i % 3]], ...(i === 0 ? { beard: 'goatee' } : {}), outfit: [['sash', { col: 0x9a3a3e }]] });
export const CAST = { Bonnie: BONNIE, 'The Shush (x9)': SHUSH, 'Mayor Mimms': MAYOR, 'Mr. Figg, 91': FIGG, 'Figg at 31': FIGG31, 'The mailman': MAIL, 'Band 1966': BANDIE(0) };
const CROWD_SH = [0xc0563a, 0x3a7ab0, 0xd8b040, 0x6a9a5a, 0x8a5aa8, 0xd87a9a, 0x4a9a9a, 0xb86a3a], CROWD_HAIR = ['short', 'bob', 'long', 'lowbun', 'crew', 'braids', 'receding', 'curly', 'ponytail', 'buzz'], CROWD_SKIN = ['light', 'tan', 'yellow', 'pale', 'brown'], CROWD_HC = ['brown', 'blonde', 'darkbrown', 'gray', 'auburn', 'platinum', 'black'], CROWD_ST = ['tee', 'shirt', 'plaid', 'sweater', 'stripes', 'hoodie'];
export const crowdP = (i) => ({ skin: CROWD_SKIN[i % 5], shirt: CROWD_SH[(i * 3) % 8], shirtStyle: CROWD_ST[(i * 5) % 6], pants: [0x2a3a5a, 0x4a3a2a, 0x3a3a40][i % 3], hair: CROWD_HAIR[(i * 7) % 10], hairCol: HAIR_COLORS[CROWD_HC[(i * 4) % 7]], ...(i % 4 === 1 ? { outfit: ['scarf'] } : {}), ...(i % 5 === 2 ? { wrinkles: true } : {}) });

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
export const cont = (fn, at, len) => (S, cam) => { const u = fn(S, cam); return (t) => u(at + t, len); };

// build two sets in one shot and switch on a cut: `.on(bool)` toggles everything that set added (lights included) and restores its background / fog
export const scene = (S, build) => { const n0 = S.children.length; const E = build(); const objs = S.children.slice(n0).map(o => [o, o.visible]); const bg = S.background, fog = S.fog; return { E, on(v) { objs.forEach(([o, vis]) => { o.visible = v && vis; }); if (v) { S.background = bg; S.fog = fog; } } }; };
// ---- the world ----
export const W = (S, cam, time = 'golden', o = {}) => { const E = pindrop57(S, { time, ...o }); cam.far = 2400; cam.near = 0.3; cam.updateProjectionMatrix(); return E; };
// Bonnie with her tuba (B.tuba; B.bell() = world position of the bell mouth). TUBA = the arms round it. `sock: true` = the sock is in the bell.
export const TUBA = { rFwd: 56, lFwd: 50, rUp: -16, lUp: -4 };
export const bonnie = (S, f, pos, ry = 0, { sock = false, tuba = true } = {}) => { const A = mk(S, BONNIE, 'bonnie', f, pos, ry); if (tuba) { const T = tuba57(); A.body.add(T); T.userData.sock.visible = sock; A.tuba = T; A.bell = () => { A.root.updateMatrixWorld(true); return T.userData.bell(); }; } return A; };
// playing: puffed cheeks + a pump of the body on every note (k = strength)
export const PLAY = (t, k = 1) => ({ bob: Math.abs(Math.sin(t * 7)) * 0.07 * k, lean: -4 * k + Math.sin(t * 7) * 2 * k, nod: -6 * k });
// The Shush: A.U(t, pose, { sw, flap }) poses him with breathing + ear motion. SS = 9.
export const SS = P57.SS;
export const shush = (S, f = 'flat', pos = P57.kneel, ry = 0, name = 'shush') => { const A = mk(S, { ...SHUSH, cast: true }, name, f, pos, ry, SS); shushParts57(A); if (A.blob) A.blob.visible = false;
  A.U = (t, pose = {}, { sw = 0, flap = 0, twitch = 1 } = {}) => { A.pose(ps({ bob: Math.sin(t * 1.1) * 0.035, nod: Math.sin(t * 0.8) * 1.0 }, pose)); const tw = Math.max(0, Math.sin(t * 2.3 + 1) - 0.86) * 2.2 * twitch; A.ear(sw + tw * 0.5, flap + Math.sin(t * 1.7) * 0.03 + tw * 0.3, null); }; return A; };
export const sface = (A) => hw(A);
// Mr. Figg (0.9) with his triangle in the left hand and the beater in the right: F.tri / F.beat; F.H(t, shake) keeps them in his hands.
export const figg = (S, f, pos, ry = 0, { tri = false, young = false } = {}) => { const A = mk(S, young ? FIGG31 : FIGG, young ? 'figg31' : 'figg', f, pos, ry, young ? 1 : 0.9); if (tri) { A.tri = triangle57(1.1); S.add(A.tri); A.beat = beater57(1.1); S.add(A.beat);
    A.H = (t, k = 0) => { const l = pinky(A, 'L'), r = pinky(A, 'R'); A.tri.position.set(l.x, l.y - 1.05, l.z + 0.15); A.tri.rotation.set(0, A.root.rotation.y, Math.sin(t * 30) * 0.12 * k); A.beat.position.set(r.x, r.y - 0.1, r.z + 0.1); A.beat.rotation.set(0.5, A.root.rotation.y, -0.6); }; } return A; };
// the mayor with his tiny chalkboard (M.board, `.userData.set(lines)`); M.H() keeps it in front of his chest. BOARD = the arms holding it.
export const BOARD = { rFwd: 62, lFwd: 62, rUp: -10, lUp: -10 };
export const mayor = (S, f, pos, ry = 0, lines = ['THE SHUSH', 'WILL HEAR', 'YOU']) => { const A = mk(S, MAYOR, 'mayor', f, pos, ry); const b = chalk53(lines, { w: 2.3, h: 1.75 }); S.add(b); A.board = b;
  A.H = (dy = 0, tilt = 0) => { A.root.updateMatrixWorld(true); const p = A.body.localToWorld(V(0, 1.25 + dy, 1.75)); b.position.copy(p); b.rotation.set(-0.12, A.root.rotation.y, tilt); }; return A; };
export { P57, slopeY57 };
