// Episode 025 (Typos Included) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, pinky, addPose, HAIR_COLORS, pekin, textPhone } from '../../engine/kit.js';

// Ruby, 24 (narrator, works the line at Loaf & Sons): feathered auburn hair (owner model `feathered`), freckles, coral striped shirt, flour-dusted cream apron, jeans, brown boots, red headband.
export const RUBY = { skin: 'brown', shirt: 0xe8604a, shirtStyle: 'stripes', pants: 0x3a5a8a, pantsStyle: 'jeans', hair: 'feathered', hairCol: HAIR_COLORS.auburn, freckles: true,
  outfit: [['apron', { col: 0xf6eedc }], ['boots', { col: 0x6a3a22 }], ['wristband', { col: 0xf2c420 }]] };
// Mr. Crust, 50s (the boss): yellow hard hat, moustache, white lab coat over a pale-blue shirt + red tie, charcoal trousers, badge.
export const CRUST = { skin: 'light', shirt: 0xbfd4ea, shirtStyle: 'shirt', pants: 0x3a3c44, pantsStyle: 'plain', hair: 'receding', hairCol: HAIR_COLORS.saltpepper, beard: 'mustache', beardCol: HAIR_COLORS.saltpepper, wrinkles: true,
  outfit: [['hardhat', { col: 0xf2c420 }], 'labcoat', ['tie', { col: 0xb8262a }], ['badge', { col: 0xd8a848 }], ['boots', { col: 0x1a1a1e }]] };
// Mrs. Drake, 60s (buys bread for every store in the country): silver bun, glasses, emerald blazer, gold scarf, cream trousers, satchel.
export const DRAKE = { skin: 0xf0d2b4, shirt: 0x1f7a5a, shirtStyle: 'blazer', pants: 0xe8e0d0, pantsStyle: 'plain', hair: 'bun', hairCol: HAIR_COLORS.silver, wrinkles: true,
  outfit: ['glasses', ['scarf', { col: 0xe8b830 }], ['satchel', { col: 0x6a3a22 }], ['boots', { col: 0x3a2a1e }]] };
// Dad, 60s (one S): balding grey hair, full grey beard, red plaid shirt, khaki trousers, navy apron.
export const DAD25 = { skin: 'brown', shirt: 0xb83a2a, shirtStyle: 'plaid', pants: 0x8a7a5a, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.gray, beard: 'full', beardCol: HAIR_COLORS.gray, wrinkles: true,
  outfit: [['apron', { col: 0x2a3a6a }], ['boots', { col: 0x4a3222 }]] };
// Tino, 20s (co-worker on the line, background): black buzz cut, backwards teal cap, purple tee, grey apron.
export const TINO = { skin: 'yellow', shirt: 0x7a4ab8, shirtStyle: 'tee', pants: 0x4a4e5a, pantsStyle: 'jeans', hair: 'buzz', hairCol: HAIR_COLORS.black,
  outfit: [['cap', { col: 0x2aa8a0, back: true }], ['apron', { col: 0xc8ccd4 }], ['boots', { col: 0x1a1a1e }]] };
export const CAST = { Ruby: RUBY, 'Mr. Crust': CRUST, 'Mrs. Drake': DRAKE, Dad: DAD25, Tino: TINO };

export const mk = (S, o, name, face, pos, ry = 0, scale = 1) => { const A = add(S, makeAvatar({ ...o, name, face }), pos, ry); if (scale !== 1) A.root.scale.setScalar(scale); A.s = scale; return A; };
export const ruby = (S, face, pos, ry = 0) => mk(S, RUBY, 'ruby', face, pos, ry, 1.0);
export const crust = (S, face, pos, ry = 0) => mk(S, CRUST, 'crust', face, pos, ry, 1.05);
export const drake = (S, face, pos, ry = 0) => mk(S, DRAKE, 'drake', face, pos, ry, 0.98);
export const dad = (S, face, pos, ry = 0) => mk(S, DAD25, 'dad', face, pos, ry, 1.03);
export const tino = (S, face, pos, ry = 0) => mk(S, TINO, 'tino', face, pos, ry, 1.0);

export const ps = (...a) => a.reduce((x, y) => addPose(x, y), {});
export const clamp01 = x => Math.max(0, Math.min(1, x));
export const ramp = (t, a, b) => clamp01((t - a) / (b - a));
export const sm = (t, a, b) => { const x = ramp(t, a, b); return x * x * (3 - 2 * x); };
export const lerp = (a, b, k) => a + (b - a) * k;
export const headOf = (A) => { A.root.updateMatrixWorld(true); return A.headMesh.getWorldPosition(new THREE.Vector3()); };
export const v3 = (p) => [p.x, p.y, p.z];
export const place = (A, x, y, z, ry) => { A.root.position.set(x, y, z); if (ry !== undefined) A.root.rotation.y = ry * D; };
// close-up from the front / 3-4 of a head at h, facing ry
export function faceCam(cam, p, h, ry, { dist = 6.8, lens = 34, side = 0.8, up = 0.2, push = 0.8, look = -0.3 } = {}) {
  const fx = Math.sin(ry * D), fz = Math.cos(ry * D), rx = fz, rz = -fx;
  const at = d => [h[0] + fx * d + rx * side, h[1] + up, h[2] + fz * d + rz * side];
  camPath(cam, p, at(dist), at(dist - push), [h[0], h[1] + look, h[2]], [h[0], h[1] + look + 0.02, h[2]], lens);
}
export const allow = (S, ...pairs) => { S.userData.allowContact = [...(S.userData.allowContact || []), ...pairs]; };
export const hold = (g, A, side = 'R', off = [0, -0.3, 0.2]) => { const p = pinky(A, side); g.position.set(p.x + off[0], p.y + off[1], p.z + off[2]); return p; };
const backOut = t => { if (t <= 0) return 0; if (t >= 1) return 1; const c = 1.7, u = t - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
// numeric keyframes with overshoot (hit() only works on pose objects)
export function hn(keys, t, fn = backOut) { if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) { const [t0, a] = keys[i], [t1, b] = keys[i + 1]; if (t <= t1) return a + (b - a) * fn((t - t0) / (t1 - t0)); }
  return keys[keys.length - 1][1]; }
export const shake = (cam, t, t0, k = 1) => { const u = t - t0; if (u < 0 || u > 0.7) return; const a = Math.exp(-u * 6) * 0.25 * k; cam.position.x += Math.sin(u * 60) * a; cam.position.y += Math.sin(u * 47 + 1) * a; };
export const arc = (a, b, h, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * h, lerp(a[2], b[2], u)];
export const look = (l, k = 0.45) => ({ turn: l.turn * k, nod: l.nod * k });
// phone held up in front of the chest in the right hand, thumb typing: add TYPE(t) to the pose; `phoneIn(ph, A)` puts a small textPhone in that hand, screen toward the holder's face
export const PHONE = { rFwd: 78, rUp: -14, lFwd: 64, lUp: -16, nod: 16 };
export const TYPE = (t, k = 1) => ({ lFwd: Math.sin(t * 22) * 3 * k, rFwd: Math.sin(t * 19 + 1) * 1.5 * k, nod: Math.sin(t * 3) * 1.5 });
export function phoneIn(ph, A, side = 'R') { const p = pinky(A, side); A.root.updateMatrixWorld(true); const ry = A.root.rotation.y; ph.position.set(p.x - Math.sin(ry) * 0.05, p.y + 0.42, p.z - Math.cos(ry) * 0.05); ph.rotation.set(-0.45, ry + Math.PI, 0, 'YXZ'); }
// full-frame phone insert: floats the big phone in front of the camera (call AFTER camPath), tilted a little, with a small settle
export function insert(ph, cam, { dist = 9.2, x = 0, y = 0.35, tilt = 0.06, roll = -0.04 } = {}) { cam.updateMatrixWorld(true); const p = new THREE.Vector3(x, y, -dist).applyMatrix4(cam.matrixWorld); ph.position.copy(p); ph.quaternion.copy(cam.quaternion); ph.rotateX(tilt); ph.rotateZ(roll); }

// ---------- duck crowds ----------
import { waddle, duckFlock, FLOOR } from '../../engine/kit.js';
const rnd = (seed) => { let s = seed * 9301 + 49297; return () => (s = (s * 9301 + 49297) % 233280) / 233280; };
// n floor spots on a jittered grid inside [x0,x1]×[z0,z1], pushed out of the `avoid` circles [[x, z, r], …]
export function crowd(n, seed = 1, { x0 = -16.5, x1 = 16.5, z0 = -2.0, z1 = 13, avoid = [] } = {}) { const R = rnd(seed), w = x1 - x0, d = z1 - z0, cols = Math.ceil(Math.sqrt(n * w / d)), rows = Math.ceil(n / cols), out = [];
  for (let i = 0; i < n; i++) { let x = x0 + ((i % cols) + 0.5 + (R() - 0.5) * 0.7) * w / cols, z = z0 + (Math.floor(i / cols) + 0.5 + (R() - 0.5) * 0.7) * d / rows;
    for (const [ax, az, ar] of avoid) { const dx = x - ax, dz = z - az, dd = Math.hypot(dx, dz); if (dd < ar) { const k = ar / Math.max(0.05, dd); x = ax + dx * k; z = az + dz * k; } }
    out.push({ x, z, ry: R() * 6.283, ph: R() * 6.283, sp: 0.6 + R() * 0.8, r: R() }); } return out; }
// a duck milling about its base spot b (k = how lively), optionally facing a point
export const mill = (b, i, t, k = 1, face) => { const w = waddle(i, t * b.sp, k); const x = b.x + Math.sin(t * 0.6 * b.sp + b.ph) * 0.45 * k, z = b.z + Math.cos(t * 0.5 * b.sp + b.ph * 1.7) * 0.35 * k;
  return { x, z, y: w.y, roll: w.roll, ry: face ? Math.atan2(face[0] - x, face[1] - z) + Math.sin(b.ph * 3) * 0.15 : b.ry + Math.sin(t * 0.7 + b.ph) * 0.9 }; };
// high perches around the factory floor: [x, y, z, ry]
export const PERCH = [[-16.6, 10.05, -6.5, 0.9], [-15.2, 10.05, -2.4, 0.5], [-13.6, 10.05, -5.2, 1.2], [-14.4, 10.05, -7.6, 0.2], [-2.0, 12.3, -7.0, 0], [-1.2, 12.3, -7.9, 0.6], [-2.9, 12.3, -7.8, -0.5], [6.9, 4.85, -4.7, 0.3], [7.6, 3.4, -8.6, 0],
  [13.0, 2.3, 5.2, -0.6], [14.4, 1.5, 5.9, -0.9], [15.2, 5.7, -2.5, -1.2], [-10.5, 2.3, -1.2, 0.4], [-9, 10.85, 0.5, 0], [-1, 10.85, 0.5, 0.4], [7, 10.85, 0.5, -0.4], [4.2, 2.3, -3.5, 0.2], [-14.6, 7.6, 6.2, 0.9], [5.9, 2.7, -3.4, 0.5], [7.7, 2.7, -5.6, -0.3]];
// ducks standing on the belt / ledge: x spread along the conveyor
export const onBelt = (i, n, z = FLOOR.belt.z) => ({ x: FLOOR.belt.x0 + 0.9 + (i + 0.5) * (FLOOR.belt.x1 - FLOOR.belt.x0 - 1.4) / n, y: FLOOR.belt.top, z });
// the standard chaos flock: `nFloor` on the floor + the perches + `nBelt` on the belt and ledge. returns (t, { k, hat(i, o) → 0..1, face: [x, z] }) updater
export function chaos(S, nFloor, { seed = 5, avoid = [], nBelt = 10, hats = 0, area = {} } = {}) { const base = crowd(nFloor, seed, { avoid, ...area }), n = nFloor + PERCH.length + nBelt * 2, F = duckFlock(S, n);
  const fn = (t, { k = 1, hat = hats, face, hop = 0 } = {}) => F.update(t, (i, tt) => { let o; if (i < nFloor) { o = mill(base[i], i, tt, k, face); } else if (i < nFloor + PERCH.length) { const p = PERCH[i - nFloor]; o = { x: p[0], y: p[1], z: p[2], ry: p[3] + Math.sin(tt * 0.8 + i) * 0.5, roll: Math.sin(tt * 2 + i) * 0.04 }; }
      else { const j = i - nFloor - PERCH.length, led = j >= nBelt, b = onBelt(led ? j - nBelt : j, nBelt, led ? FLOOR.ledgeZ : FLOOR.belt.z + Math.sin(j * 7) * 0.3); const w = waddle(i, tt, led ? 0.3 : 0.8); o = { ...b, y: b.y + w.y, roll: w.roll, ry: Math.sin(tt * 0.9 + j * 2) * 1.2 }; }
      o.hat = typeof hat === 'function' ? hat(i, o) : hat; if (hop) o.y = (o.y || 0) + Math.abs(Math.sin(tt * 9 + i * 0.7)) * hop; return o; });
  fn.F = F; fn.base = base; fn.n = n; return fn; }

// ---------- phone screens + inserts ----------
const CRUSTC = { name: 'Mr. Crust', sub: 'boss', col: '#f2a420' }, BEX = { name: 'Bex', sub: 'best friend', col: '#d84a8a' }, DADC = { name: 'Dad', sub: 'online', col: '#2a8a5a' }, RUBYC = { name: 'Ruby', sub: 'line 1', col: '#e8604a' };
const pend = (t, o = {}) => ({ t, col: '#8ab4f8', note: 'typing…', ...o }), sent = (t, hl, o = {}) => ({ t, hl, note: 'Delivered', ...o });
export const SCR = {
  dad1: [{ ...DADC, msgs: [{ t: "I'm bringing desert", them: true, hl: 'desert', note: 'Sunday 6:02 PM' }] }],
  raise: [{ ...CRUSTC, msgs: [pend('Mr. Crust, I deserve a raise.')] }, { ...CRUSTC, msgs: [sent('Mr. Crust, I deserve a raisin.', 'raisin')] }],
  duck: [{ ...BEX, msgs: [pend('I hate this')], chips: ['ducking', 'duck', 'ducks'] }, { ...BEX, msgs: [pend('I hate this ducking job.', { hl: 'ducking', note: 'autocorrect' })] }, { ...BEX, msgs: [sent('I hate this ducking job.', 'ducking')] }],
  comma: [{ ...BEX, msgs: [sent('I hate this ducking job.', 'ducking', { size: 40 }), pend('No more ducks.')] }, { ...BEX, msgs: [sent('I hate this ducking job.', 'ducking', { size: 40 }), pend('No, more ducks.', { hl: 'no', note: 'autocorrect' })] }, { ...BEX, msgs: [sent('I hate this ducking job.', 'ducking', { size: 40 }), sent('No, more ducks.', 'no')] }],
  gnome: [{ ...BEX, msgs: [sent('No, more ducks.', 'no', { size: 40 }), pend('Ducks, go home.')] }, { ...BEX, msgs: [sent('No, more ducks.', 'no', { size: 40 }), sent('Ducks, go gnome.', 'gnome')] }],
  row: [{ ...BEX, msgs: [sent('Ducks, go gnome.', 'gnome', { size: 40 }), pend('I need my ducks in a row.')] }, { ...BEX, msgs: [sent('Ducks, go gnome.', 'gnome', { size: 40 }), sent('I need my ducks in a row.', 'row')] }],
  boss: [{ ...RUBYC, msgs: [pend('Ruby, you get your raise.')] }, { ...RUBYC, msgs: [sent('Ruby, you get your raise.', 'raise')] }],
  dad2: [{ ...DADC, msgs: [{ t: "I'm bringing desert", them: true, hl: 'desert', size: 40, note: 'Sunday 6:02 PM' }, { t: "So proud of you. I'm bringing desert.", them: true, hl: 'desert', note: 'now' }] }],
};
// insert shot of the big phone: camera at `from` looking toward `toward` with the phone floating `dist` in front of the lens (focus on the phone)
export function ins(cam, ph, lt, from, toward, { lens = 30, lens2 = lens, push = 0.4, dist = 9.2, x = 0, y = 0.3 } = {}) { const a = new THREE.Vector3(...from), d = new THREE.Vector3(...toward).sub(a).normalize(), b = a.clone().addScaledVector(d, push), tg = b.clone().addScaledVector(d, dist);
  camPath(cam, lt, [a.x, a.y, a.z], [b.x, b.y, b.z], [tg.x, tg.y, tg.z], [tg.x, tg.y, tg.z], lens, lens2); insert(ph, cam, { dist, x, y }); }
// legs only (walk cycle without the arm swing) for someone carrying something
export const legs = (t, sp = 1, amp = 34) => { const s = Math.sin(t * 8 * sp); return { rLeg: s * amp, lLeg: -s * amp, bob: Math.abs(Math.cos(t * 8 * sp)) * 0.1 }; };
export const dk = (S, x, y, z, ry = 0, s = 1, hat = 0) => pekin(S, { s, hat }).at(x, y, z, ry);
// a duck sitting on top of someone's head / hard hat
export const hatDuck = (d, A, lift = 1.0) => { const h = headOf(A); d.root.position.set(h.x, h.y + lift * (A.s || 1), h.z); d.root.rotation.y = A.root.rotation.y; };
export const camSpace = (cam, x, y, z) => { cam.updateMatrixWorld(true); return new THREE.Vector3(x, y, z).applyMatrix4(cam.matrixWorld); };
export const RM = [-5.5, 0, 0.6];   // Ruby's mark (her lift square)
