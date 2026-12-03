// Episode 034 (I Drive a Taxi for Ghosts) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS, walk, idle, fade, taxi34, monster } from '../../engine/kit.js';

// Pam, 50-ish (narrator; drives the only night taxi in Hollow Gate — and has been dead since '98): pale, auburn bob under a dark driver's cap, maroon leather jacket, mustard scarf, dark gloves.
const PAM_BASE = { shirt: 0x7a2f2a, shirtStyle: 'jacket', pants: 0x2a3244, pantsStyle: 'jeans', hair: 'bob', hairCol: HAIR_COLORS.auburn, outfit: [['cap', { col: 0x23232c }], ['scarf', { col: 0xe8b02a }], ['gloves', { col: 0x23232c }]] };
export const PAM = { ...PAM_BASE, skin: 0xdcd6d2 };                        // the night-shift Pam (a ghost who forgot)
export const PAM_ALIVE = { ...PAM_BASE, skin: 'tan', rosy: true, freckles: true };   // after sunrise
// Mrs. Finch (died 1970): white bun with a lavender bow, coral cardigan, pearl-white scarf, plum trousers, burgundy handbag.
export const FINCH = { skin: 'light', shirt: 0xe8607a, shirtStyle: 'sweater', pants: 0x6a4a8a, pantsStyle: 'plain', hair: 'bun', hairCol: HAIR_COLORS.white, wrinkles: true, rosy: true, outfit: [['bow', { col: 0xb89ae8 }], ['scarf', { col: 0xf4f0e6 }], ['satchel', { col: 0x8a2a3a }]] };
// Stanley, 96: brown skin, grey comb-over under a flat cap, white moustache, navy sweater, red scarf, glasses.
export const STANLEY = { skin: 'brown', shirt: 0x2a4a7a, shirtStyle: 'sweater', pants: 0xb8a88a, pantsStyle: 'plain', hair: 'combover', hairCol: HAIR_COLORS.gray, beard: 'mustache', beardCol: HAIR_COLORS.white, wrinkles: true, outfit: [['cap', { col: 0x6a6a5a }], ['scarf', { col: 0xb83a2a }], 'glasses'] };
// Finch Jr., the nephew asleep on his porch: big, bearded, green plaid.
export const NEPHEW = { skin: 'light', shirt: 0x3a6a3a, shirtStyle: 'plaid', pants: 0x5a4a3c, pantsStyle: 'plain', hair: 'receding', hairCol: HAIR_COLORS.saltpepper, beard: 'full', beardCol: HAIR_COLORS.saltpepper, wrinkles: true };
// Gerald, the ghost in pyjamas who misses sunrise in the cold open
export const GERALD = { skin: 'yellow', shirt: 0x6aa8e8, shirtStyle: 'stripes', pants: 0x6aa8e8, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.black, beard: 'stubble', outfit: [['beanie', { col: 0x3a6ab8, hair: true }]] };
// other late ghosts
export const GHOSTS = [
  { skin: 'pale', shirt: 0x8a8a94, shirtStyle: 'knight', pants: 0x5a5a66, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.brown, outfit: ['knighthelm', 'armor'] },
  { skin: 'tan', shirt: 0xb8281e, shirtStyle: 'stripes', pants: 0x2a2a32, pantsStyle: 'plain', hair: 'long', hairCol: HAIR_COLORS.black, beard: 'goatee', outfit: ['piratehat', ['sash', { col: 0xe8b02a }], 'boots'] },
  { skin: 'light', shirt: 0xf4f0e6, shirtStyle: 'shirt', pants: 0x3a3a42, pantsStyle: 'plain', hair: 'buzz', hairCol: HAIR_COLORS.ginger, beard: 'mustache', outfit: ['chefhat', ['apron', { col: 0xf4f0e6 }]] },
  { skin: 'brown', shirt: 0x3a8a6a, shirtStyle: 'blazer', pants: 0x3a8a6a, pantsStyle: 'plain', hair: 'afro', hairCol: HAIR_COLORS.black, outfit: [['bowtie', { col: 0xe8b02a }]] },
  { skin: 'light', shirt: 0x8a5a2a, shirtStyle: 'shirt', pants: 0x3a4a6a, pantsStyle: 'jeans', hair: 'ponytail', hairCol: HAIR_COLORS.blonde, outfit: ['cowboyhat', ['vest', { col: 0x5a3a22 }], 'boots'] },
  { skin: 'pale', shirt: 0x5a3a8a, shirtStyle: 'plain', pants: 0x5a3a8a, pantsStyle: 'plain', hair: 'long', hairCol: HAIR_COLORS.silver, beard: 'full', beardCol: HAIR_COLORS.silver, wrinkles: true, outfit: ['wizardhat'] },
  { skin: 'tan', shirt: 0xe8a0b8, shirtStyle: 'sweater', pants: 0xf4f0e6, pantsStyle: 'plain', hair: 'lowbun', hairCol: HAIR_COLORS.darkbrown, outfit: ['glasses', ['backpack', { col: 0x8a5a2a }]] },
  { skin: 'yellow', shirt: 0x2a6ae8, shirtStyle: 'uniform', pants: 0x26365a, pantsStyle: 'plain', hair: 'slick', hairCol: HAIR_COLORS.black, outfit: [['tie', { col: 0xb8281e }]] },
];
// the skeleton marching band: bone-white, rib stripes, red shakos
export const SKEL = { skin: 0xf0ecdc, shirt: 0xf0ecdc, shirtStyle: 'stripes', pants: 0xe6e2d2, pantsStyle: 'plain', hat: true, hatCol: 0xb8202a, face: 'skull' };
export const CAST = { Pam: PAM, 'Pam (alive)': PAM_ALIVE, 'Mrs. Finch': FINCH, Stanley: STANLEY, 'Finch Jr.': NEPHEW, Gerald: GERALD, Skeleton: SKEL, Knight: GHOSTS[0], Pirate: GHOSTS[1], Chef: GHOSTS[2], Cowgirl: GHOSTS[4], Wizard: GHOSTS[5] };
export const CAST_SET = 'night';

export const mk = (o, name, face, scale = 1) => { const A = makeAvatar({ ...o, name, face }); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; return A; };
export const put = (S, A, pos, ry = 0) => add(S, A, pos, ry);
export const pam = (face = 'flat') => mk(PAM, 'pam', face), pamAlive = (face = 'stunned') => mk(PAM_ALIVE, 'pamA', face);
export const finch = (face = 'happy') => mk(FINCH, 'finch', face, 0.94), stanley = (face = 'happy') => mk(STANLEY, 'stanley', face, 0.97), nephew = (face = 'sleeping') => mk(NEPHEW, 'nephew', face, 1.1), gerald = (face = 'worried') => mk(GERALD, 'gerald', face);
export const spook = (i, face = 'worried') => mk(GHOSTS[i % GHOSTS.length], 'ghost' + i, face, 0.95 + (i % 3) * 0.04);
export const skel = (i, face = 'skull') => mk(SKEL, 'skel' + i, face, 0.96 + (i % 3) * 0.04);
// ghost look: see-through with a teal glow (k = how solid; legs = solidity of the legs, for "her feet were coming back")
export const ghost = (A, k = 0.5, legs = null, glowK = 1) => fade(A, { body: k, head: Math.min(1, k + 0.4), armR: k, armL: k, legR: legs ?? k, legL: legs ?? k }, { glow: 0x9affd8, glowK, keep: [] });

export const ps = (...a) => a.reduce((x, y) => addPose(x, y), {});
export const clamp01 = x => Math.max(0, Math.min(1, x));
export const ramp = (t, a, b) => clamp01((t - a) / (b - a));
export const sm = (t, a, b) => { const x = ramp(t, a, b); return x * x * (3 - 2 * x); };
export const lerp = (a, b, k) => a + (b - a) * k;
export const headOf = (A) => { A.root.updateMatrixWorld(true); return A.headMesh.getWorldPosition(new THREE.Vector3()); };
export const hw = (A, y = 0) => { const v = headOf(A); return [v.x, v.y + y, v.z]; };
export const face = (A, t, keys) => { let f = keys[0][1]; for (const [t0, n] of keys) if (t >= t0) f = n; if (A._f !== f) { A.setFace(f); A._f = f; } };
export const allow = (S, ...pairs) => { S.userData.allowContact = [...(S.userData.allowContact || []), ...pairs]; };
export const hold = (g, A, side = 'R', off = [0, -0.3, 0.2]) => { const p = pinky(A, side); g.position.set(p.x + off[0], p.y + off[1], p.z + off[2]); return p; };
const backOut = t => { if (t <= 0) return 0; if (t >= 1) return 1; const c = 1.7, u = t - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
export function hn(keys, t, fn = backOut) { if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) { const [t0, a] = keys[i], [t1, b] = keys[i + 1]; if (t <= t1) return a + (b - a) * fn((t - t0) / (t1 - t0)); } return keys[keys.length - 1][1]; }
export const sml = (keys, t) => hn(keys, t, x => x * x * (3 - 2 * x));
export const shake = (cam, t, t0, k = 1, len = 0.7) => { const u = t - t0; if (u < 0 || u > len) return; const a = Math.exp(-u * 6 * 0.7 / len) * 0.25 * k; cam.position.x += Math.sin(u * 60) * a; cam.position.y += Math.sin(u * 47 + 1) * a; };
export const arc = (a, b, h, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * h, lerp(a[2], b[2], u)];
export const look = (l, k = 0.45) => ({ turn: l.turn * k, nod: l.nod * k });
export const SIT = { rLeg: 90, lLeg: 90 };
export const DRIVE = (t, k = 1) => ({ ...SIT, rFwd: 62 + Math.sin(t * 6) * 5 * k, lFwd: 62 - Math.sin(t * 6) * 5 * k, rUp: -6, lUp: -6, lean: 3 });
export const FLOAT = (t, ph = 0) => ({ rLeg: 8 + Math.sin(t * 2 + ph) * 6, lLeg: -6 + Math.sin(t * 2 + ph + 1) * 6, rUp: 14, lUp: 14 });
// walk A from a to b (xz) between t0..t1 with ease in/out; returns the pose to add
export function go(A, t, t0, t1, a, b, { speed = 1.15, amp = 1, turn = true, fn = walk } = {}) { const u = sm(t, t0, t1), x = lerp(a[0], b[0], u), z = lerp(a[1], b[1], u); A.root.position.x = x; A.root.position.z = z; if (turn) A.root.rotation.y = Math.atan2(b[0] - a[0], b[1] - a[1]);
  const mv = t > t0 && t < t1 ? Math.sin(ramp(t, t0, t1) * Math.PI) : 0; const k = Math.min(1, mv * 2.5); return ps(k > 0.02 ? fn(t, speed, 38 * amp * k) : {}, { lean: mv * 5 }); }

// ---- the cab ----
// cab(S, { x, z, ry, clock, pam: 'ghost'|'alive'|'both'|null, fin: true, fk, legs }) → { T, P, PA, F }: the taxi with Pam at the wheel and Mrs. Finch on the back seat
export function cab(S, { x = 0, z = 0, ry = 0, clock = '5:40', pam: who = 'ghost', fin = true, fk = 0.5, legs = null, dome = 6.5, pface = 'flat', fface = 'happy' } = {}) { const T = taxi34(S); T.g.position.set(x, 0, z); T.g.rotation.y = ry * D; T.clock(clock); T.dome.intensity = dome;
  let P = null, PA = null, F = null; if (who === 'ghost' || who === 'both') { P = pam(pface); T.sit(P, 'driver'); } if (who === 'alive' || who === 'both') { PA = pamAlive(pface); T.sit(PA, 'driver'); if (who === 'both') { PA.root.visible = false; allow(S, ['pam', 'pamA']); } }
  if (fin) { F = finch(fface); T.sit(F, 'rear'); if (fk < 1) ghost(F, fk, legs); } return { T, P, PA, F }; }
// world point of a cab-local point
export const L = (T, p) => { T.g.updateMatrixWorld(true); const v = new THREE.Vector3(...p).applyMatrix4(T.g.matrixWorld); return [v.x, v.y, v.z]; };
// camera path given in cab-local coordinates (the camera rides with the cab)
export const CL = (cam, T, p, from, to, lf, lt, lensA, lensB) => camPath(cam, p, L(T, from), L(T, to), L(T, lf), L(T, lt), lensA, lensB);
export const HP = [0.45, 4.64, -1.25], HF = [-3.15, 4.4, 1.25];   // local head centres: Pam (driver), Mrs. Finch (rear)
// roll the cab along the road: x = x0 + v·t (eased by the caller if needed)
export const drive = (T, t, x, k = 1) => { T.g.position.x = x; T.spin(x / 1.05); T.update(t, k); };
export const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ---- skeleton band instruments (parented to the avatar root) ----
const gold = new THREE.MeshStandardMaterial({ color: 0xe8b83a, metalness: 0.85, roughness: 0.25 });
export function instrument(A, kind) { const g = new THREE.Group(); A.root.add(g); const M = (g2, m) => { const o = new THREE.Mesh(g2, m); o.castShadow = true; g.add(o); return o; };
  if (kind === 'tuba') { const r = M(new THREE.TorusGeometry(1.25, 0.2, 8, 22), gold); r.position.set(0, 3.1, 0.15); r.rotation.set(0.25, 0, 0.5); const b = M(new THREE.ConeGeometry(1.0, 1.7, 18, 1, true), gold); b.material = gold.clone(); b.material.side = THREE.DoubleSide; b.position.set(-1.0, 5.6, 0.2); b.rotation.set(0.3, 0, Math.PI + 0.2); }
  else if (kind === 'drum') { const d = M(new THREE.CylinderGeometry(0.85, 0.85, 0.7, 20), new THREE.MeshStandardMaterial({ color: 0xb8202a, roughness: 0.5 })); d.position.set(0, 2.5, 1.25); d.rotation.x = 0.25; const s = M(new THREE.CylinderGeometry(0.8, 0.8, 0.72, 20), new THREE.MeshStandardMaterial({ color: 0xf4f0e6 })); s.position.set(0, 2.52, 1.25); s.rotation.x = 0.25; s.scale.set(1, 1.02, 1); }
  else { const t = M(new THREE.CylinderGeometry(0.07, 0.07, 1.7, 8), gold); t.position.set(0.25, 4.35, 1.55); t.rotation.x = Math.PI / 2; const b = M(new THREE.ConeGeometry(0.34, 0.6, 14, 1, true), gold); b.position.set(0.25, 4.35, 2.55); b.rotation.x = -Math.PI / 2; }
  return g; }
// the pond monster (20 studs tall, one eye, tentacles)
export const pondy = (S) => monster(S, { name: 'pondy', col: 0x3a8a7a, belly: 0xa8e0c0, shape: 'blob', eyes: 1, horns: false, teeth: true, arms: true, tentacles: true, size: 5, spots: true, seed: 4 });
