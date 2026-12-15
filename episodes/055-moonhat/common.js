// Episode 055 (I Made the Moon Disappear) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS, bijou55, bijouFront55, dressing55, hatWorld55, moonGap55, hat55, rabbitParts55, carrot55, B55 } from '../../engine/kit.js';

// Marvin (narrator), 45: light skin, slick black hair, curly moustache, purple tailcoat, red bow tie, midnight cape, white gloves. Purple + red are his colours.
export const MARVIN = { skin: 'light', shirt: 0x5a2a9a, shirtStyle: 'blazer', pants: 0x1c1c24, pantsStyle: 'plain', hair: 'slick', hairCol: HAIR_COLORS.black, beard: 'mustache', outfit: [['bowtie', { col: 0xd8281c }], ['cape', { col: 0x1c1640 }], ['gloves', { col: 0xd8d4cc }]] };
// Marvin the assistant (the ending): the same man in a gold sparkly waistcoat over a white shirt, pink bow tie, no cape.
export const MARVIN2 = { skin: 'light', shirt: 0xd6d2ca, shirtStyle: 'shirt', pants: 0x1c1c24, pantsStyle: 'plain', hair: 'slick', hairCol: HAIR_COLORS.black, beard: 'mustache', outfit: [['vest', { col: 0xf2c21e }], ['bowtie', { col: 0xff5ac8 }], ['gloves', { col: 0xd8d4cc }]] };
// Gloria, 35, his assistant: brown skin, auburn bun with a gold bow, emerald sequin dress (shirt + skirt-coloured legs), gold sash.
export const GLORIA = { skin: 'brown', shirt: 0x12a070, shirtStyle: 'plain', pants: 0x12a070, pantsStyle: 'plain', hair: 'bun', hairCol: HAIR_COLORS.auburn, outfit: [['sash', { col: 0xf2c21e }], ['bow', { col: 0xf2c21e }]] };
// Madame Stone, 65, the judge: pale, silver low bun, wrinkles, glasses, black blazer, crimson scarf.
export const STONE = { skin: 'pale', shirt: 0x1a1a20, shirtStyle: 'blazer', pants: 0x1a1a20, pantsStyle: 'plain', hair: 'lowbun', hairCol: HAIR_COLORS.silver, wrinkles: true, outfit: ['glasses', ['scarf', { col: 0xb01c2c }]] };
// Clive the rabbit: a half-size avatar with white fur, long ears, a cotton tail, reading glasses, a plum waistcoat and a tiny teal bow tie. His magic is PINK, all episode.
export const CLIVE = { skin: 0xe6e3dc, shirt: 0xe6e3dc, shirtStyle: 'plain', pants: 0xe6e3dc, pantsStyle: 'plain', outfit: [['vest', { col: 0x6a2a8a }], ['bowtie', { col: 0x2ad8c8 }], 'glasses'] };
// The neighbour (in his bathtub): bare shoulders, balding grey hair, walrus moustache, a pink shower cap.
export const NEIGHBOR = { skin: 0xf2c9a0, shirt: 0xf2c9a0, shirtStyle: 'plain', pants: 0x3a6ad8, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.gray, beard: 'walrus', wrinkles: true };
export const ASTRO = (i) => ({ skin: i ? 'brown' : 'tan', shirt: i ? 0xf2802a : 0xf4f2ec, shirtStyle: 'spacesuit', pants: i ? 0xf2802a : 0xf4f2ec, pantsStyle: 'plain', hair: i ? 'buzz' : 'crew', hairCol: HAIR_COLORS.black, outfit: ['spacehelmet', ['gloves', { col: 0x8a8e98 }], ['boots', { col: 0x8a8e98 }]] });
// the other magician (the one who cried): yellow skin, ginger curls, star-spangled blue jacket, wizard hat.
export const RIVAL = { skin: 'yellow', shirt: 0x2a4ad8, shirtStyle: 'jacket', pants: 0x26263a, pantsStyle: 'plain', hair: 'curly', hairCol: HAIR_COLORS.ginger, outfit: [['wizardhat', { col: 0x2a4ad8 }]] };
export const CAST = { Marvin: MARVIN, 'Marvin (assistant)': MARVIN2, Gloria: GLORIA, 'Madame Stone': STONE, 'Clive (x0.5)': CLIVE, Neighbor: NEIGHBOR, Astronaut: ASTRO(0), Rival: RIVAL };
export const CAST_SET = 'night';
const CROWD_SH = [0xc0563a, 0x3a7ab0, 0xd8b040, 0x6a9a5a, 0x8a5aa8, 0xd87a9a, 0x4a9a9a, 0xb86a3a], CROWD_HAIR = ['short', 'bob', 'long', 'bun', 'crew', 'afro', 'braids', 'receding', 'curly'], CROWD_SKIN = ['light', 'brown', 'tan', 'pale', 'yellow'], CROWD_HC = ['black', 'brown', 'blonde', 'darkbrown', 'gray', 'auburn', 'platinum'], CROWD_ST = ['tee', 'shirt', 'plaid', 'sweater', 'stripes', 'hoodie'];
export const crowdP = (i) => ({ skin: CROWD_SKIN[i % 5], shirt: CROWD_SH[(i * 3) % 8], shirtStyle: CROWD_ST[(i * 5) % 6], pants: [0x2a3a5a, 0x4a3a2a, 0x3a3a40][i % 3], hair: CROWD_HAIR[(i * 7) % 9], hairCol: HAIR_COLORS[CROWD_HC[(i * 4) % 7]], ...(i % 4 === 1 ? { outfit: ['scarf'] } : {}), ...(i % 5 === 2 ? { wrinkles: true } : {}) });

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; A._f = face; return A; };
export const marvin = (S, f = 'happy', pos = [0, 0, 0.5], ry = 0, o = MARVIN) => mk(S, o, 'marvin', f, pos, ry);
export const gloria = (S, f = 'happy', pos = [-5, 0, 0], ry = 0, name = 'gloria') => mk(S, GLORIA, name, f, pos, ry);
export const stone = (S, f = 'stern', pos = [B55.judge[0], -1.4, B55.judge[2]], ry = 180) => mk(S, STONE, 'stone', f, pos, ry);
export const CS = 0.5;
// Clive: A.W(t, k) keeps the carrot in his right paw (k = pink glow at the tip) and wiggles the ears
export const clive = (S, f = 'flat', pos = [0, 0, 0], ry = 0, { wand = true } = {}) => { const A = rabbitParts55(mk(S, CLIVE, 'clive', f, pos, ry, CS), 0xe6e3dc); const c = wand ? carrot55(S, 0.62) : null; if (A.blob) A.blob.scale.setScalar(0.9);
  A.W = (t, k = 0, tw = 1) => { A.ears.forEach((e, i) => { e.rotation.x = Math.sin(t * 2.1 + i) * 0.06 * tw - 0.05; e.rotation.z = (i ? -1 : 1) * (0.1 + Math.max(0, Math.sin(t * 1.3 + i * 2)) ** 8 * 0.5 * tw); }); if (c) { inHand(c, A, 'R', 1.2); c.userData.glow(k); } }; A.carrot = c; return A; };
export const tipOf = (A) => { const p = pinky(A, 'R'); return [p.x, p.y + 0.5, p.z + 0.2]; };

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
// close-up on an avatar's face from the side it is facing (ry = its facing in degrees; default from its root)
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
// put a rod-like prop (its length along +y) in a hand, pointing forward out of the fist (tilt = extra pitch, radians)
const _q = new THREE.Quaternion(), _e = new THREE.Euler();
export const inHand = (obj, A, side = 'R', tilt = 1.2) => { const arm = side === 'R' ? A.armR : A.armL; const p = pinky(A, side); obj.position.copy(p); arm.getWorldQuaternion(obj.quaternion); obj.quaternion.multiply(_q.setFromEuler(_e.set(tilt, 0, 0))); };
export const cont = (fn, at, len) => (S, cam) => { const u = fn(S, cam); return (t) => u(at + t, len); };
// Marvin's wand: black with white tips (length along +y)
export const wand = (S) => { const g = new THREE.Group(); S.add(g); const b = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.5, 8), new THREE.MeshStandardMaterial({ color: 0x16161c, roughness: 0.4 })); b.position.y = 0.6; g.add(b); for (const y of [-0.1, 1.3]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.066, 0.22, 8), new THREE.MeshStandardMaterial({ color: 0xf6f4ee, roughness: 0.4 })); w.position.y = y; g.add(w); } return g; };
// full-screen white flash (a = 0..1): a plane glued in front of the camera
export const flasher = (S, col = 0xffffff) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false })); m.renderOrder = 999; m.frustumCulled = false; S.add(m); return (cam, a) => { m.visible = a > 0.005; m.material.opacity = a; m.quaternion.copy(cam.quaternion); m.position.copy(cam.position).add(new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion)); }; };
// half an avatar: 'top' hides the legs (sit it on the floor with root y = -2), 'legs' hides everything above the belt
export const half = (A, which) => { if (which === 'top') { A.legR.visible = A.legL.visible = false; } else { A.body.visible = false; } if (A.blob) A.blob.scale.setScalar(0.7); return A; };

const far = (cam, f = 2400) => { cam.far = f; cam.near = 0.3; cam.updateProjectionMatrix(); };
export const stage = (S, cam, o = {}) => { const E = bijou55(S, o); far(cam); return E; };
export const street = (S, cam, o = {}) => { const E = bijouFront55(S, o); far(cam); return E; };
export const dress = (S, cam) => { const E = dressing55(S); far(cam); S.userData.creep = 0; return E; };
export const inHat = (S, cam) => { const E = hatWorld55(S); far(cam); return E; };
export const space = (S, cam, o = {}) => { const E = moonGap55(S, o); far(cam, 3000); return E; };
// the hat on Marvin's stage table / the dressing-room table
export const hatOn = (S, pos, top = 2.6, s = 1) => { const h = hat55(S, s); h.position.set(pos[0], top, pos[2]); return h; };
export const useEnv = (S, T) => { S.background = T.background; S.fog = T.fog; };
export const PINK = B55.PINK;
export { B55 };
