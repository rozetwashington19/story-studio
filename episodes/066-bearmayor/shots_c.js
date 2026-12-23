// Episode 066 — Our Mayor Is a Bear — lines 31–45: the cave, the roar, the vote, the sign.
import * as THREE from 'three';
import { idle, walk, run, D, seg, hit, talk, lookAt, anticipate, sitGround, SIT, jar66, tie66, raccoon66, ballot66, label55, glow44 } from '../../engine/kit.js';
import { W, CAVE, clyde, bear, obear, peg, sher, gary, towns, mk, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hw, hn, sml, shake, look, face, hand, hold, allow, sparks, puff, P66, C66, HONEY66 } from './common.js';
import { C, eyes, CLAP, THUMBS } from './shots_a.js';

const rac = (S, pos, ry, s = 1, eyesOn = 1) => { const r = raccoon66({ s }); r.position.set(...pos); r.rotation.y = ry * D; S.add(r); r.userData.eyes(eyesOn); return r; };
const SN = [-0.276, 0.961], ST = [0.961, 0.276];                          // the WELCOME sign's normal and its left→right direction (x, z)
const sgn = (n, t = 0, y = 0) => [P66.sign[0] + SN[0] * n + ST[0] * t, y, P66.sign[2] + SN[1] * n + ST[1] * t];
const box = (S, w, h, d, pos, col) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color: col, roughness: 0.8 })); m.position.set(...pos); m.castShadow = true; m.receiveShadow = true; S.add(m); return m; };

// 36 — He walked down Main Street, and roared. Once.   (also the HOOK, from 1.35 s)
//   Blocking: night, lamps dead, the bakery a door in a frame. Barnaby walks in from Main Street (west), tie on, plants his feet (1.5 s), rears back and ROARS — a shock ring rolls out, the hive lamps
//   snap back on (the square floods warm), the raccoons in the foreground jump… then (2.9 s) spin and bolt.
//   Camera: low hero angle from the square, raccoon backs and striped tails framing him; push in, shake on the roar (lens 24).
export const ROAR = (S, cam) => { const E = W(S, cam, { time: 'night', lamps: 0, bite: 12 }); E.focus(-18, 6); const B = bear(S, 'bearmad', [-30, 0, 4], 90); const R1 = rac(S, [-17, 0, 0.6], -84, 1), R2 = rac(S, [-16.4, 0, 10.6], -104, 1.05), R3 = rac(S, [-16, 0, -12], -60, 0.95);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 8, 64), new THREE.MeshBasicMaterial({ color: 0xffe0a0, transparent: true, opacity: 0, depthWrite: false, fog: false })); ring.rotation.y = Math.PI / 2; S.add(ring); const du = puff(S, 10, 0xd8c8a8), sp = sparks(S, HONEY66, 50); const TR = 1.55, TF = 2.9;
  return (t, d) => { E.update(t); const x = -30 + sm(t, 0, TR - 0.15) * 8.4; place(B, x, 0, 4, 90); const r = t - TR;
    B.pose(ps(t < TR - 0.2 ? walk(t, 0.85, 26) : idle(t, 1.4), anticipate(t, TR, 2), hit([[TR - 0.45, { rUp: 6, lUp: 6 }], [TR - 0.12, { lean: -16, nod: -18, rUp: 30, lUp: 30, rFwd: -10, lFwd: -10 }], [TR + 0.12, { lean: 24, nod: -10, rUp: 62, lUp: 62, rFwd: 34, lFwd: 34 }], [TR + 1.1, { lean: 20, nod: -8, rUp: 56, lUp: 56, rFwd: 30, lFwd: 30 }], [TR + 1.7, { lean: 4, nod: 0, rUp: 10, lUp: 10 }]], t), r > 0 && r < 1.1 ? { tilt: Math.sin(t * 46) * 2.2, bob: Math.sin(t * 52) * 0.03 } : {})); face(B, t, [[0, 'bearmad'], [TR - 0.08, 'bearroar'], [TR + 1.25, 'bearmad']]);
    const lk = sm(r, 0.1, 0.55); E.lamps(r > 0 ? lk * (Math.sin(t * 60) > -0.4 || r > 0.5 ? 1 : 0.3) : 0); E.key(-17.5, 5, 9, 3.4 - lk * 1.4, 0, r > 0.2 ? 0xffc890 : 0xa8bcff, 46);
    ring.material.opacity = r > 0 && r < 0.9 ? 0.8 * (1 - r / 0.9) : 0; ring.scale.setScalar(1 + Math.max(r, 0) * 30); ring.position.set(x + 2 + Math.max(r, 0) * 16, 6.4, 4); du(t, [x + 1.5, 0.2, 4], TR, 5, 0.8); sp(t, [x + 2.4, 6.6, 4], TR, 12, 0.7);
    [R1, R2, R3].forEach((R, i) => { const b = [[-17, 0.6, -84], [-16.4, 10.6, -104], [-16, -12, -60]][i]; const j = r > 0.12 + i * 0.07 ? Math.max(0, Math.sin((r - 0.12 - i * 0.07) * 7)) * Math.exp(-(r - 0.12) * 3) * 1.6 : 0; const f = Math.max(0, t - TF - i * 0.1); const tu = sm(f, 0, 0.3); R.rotation.y = (b[2] + tu * (90 - b[2]) * (i === 1 ? 1 : 1)) * D + (r > 0 && f === 0 ? Math.sin(t * 40) * 0.02 : 0); R.position.set(b[0] + Math.max(0, f - 0.25) * 17, j, b[1]); R.userData.walk(t * (f > 0 ? 2.2 : 1) + i, f > 0 ? 1.4 : r > 0 ? 0 : 0.25); });
    C(cam, t / 3.4, [-5.6, 1.5, 9.6], [-7.2, 1.7, 9.2], [-21, 5.4, 4], [-21.4, 5.8, 4], 24); shake(cam, t, TR, 1.5, 1.0); }; };

export const SHOTS_C = [
  // 31 — So I grabbed the honey, and ran into the woods.
  //   Blocking: night: Clyde snatches the jar off the crate on the run and sprints down the dirt road for the black pines, the jar glowing amber in his fist; a raccoon turns to watch him go.
  //   Camera: tracking alongside at knee height (lens 28).
  (S, cam) => { const E = W(S, cam, { time: 'night', lamps: 0, bite: 12 }); const A = clyde(S, 'determined', [26, 0, 6.2], 90); const j = jar66(); S.add(j); const R1 = rac(S, [34, 0, -6], 150, 1);
    return (t, d) => { E.update(t); const x = 22 + t * 9.2; E.focus(x, 6); place(A, x, 0, 6.2, 90); A.pose(ps(run(t, 1.9, 48), { lUp: -6, turn: -20 })); const h = hand(A, 'L'); j.position.set(h[0], h[1] - 0.2, h[2] + 0.2); j.userData.glow.material.opacity = 0.8; E.key(x + 2.5, 4.6, 11, 1.1, 0, 0xffc070, 22); R1.userData.walk(t, 0.2); R1.rotation.y = (150 - sm(t, 0.3, 1.2) * 70) * D;
      C(cam, t / d, [x + 5.5, 3.0, 15.5], [x + 4.6, 3.1, 14.6], [x + 0.8, 4.0, 6.2], [x + 0.8, 4.0, 6.2], 28); }; },
  // 32 — I found him in a cave, using his tie as a blanket.
  //   Blocking: the cave. (a) from the back of it: the mayor flat on his back on the leaf bed (foreground), Clyde small in the moonlit mouth with the glowing jar. (b) from above: a very large bear, a very small red tie laid across his tummy, breathing; one eye opens.
  //   Camera: (a) wide, slow push toward the mouth (lens 22); (b) high angle, sinking (lens 30).
  (S, cam) => { const E = CAVE(S, cam); const B = bear(S, 'bearsleep', [-4.4, 0.9 - 1.45 * 1.5, -3], 82, { tie: false }); const A = clyde(S, 'worried', [16.5, 0, 0.6], -90); const j = jar66(); S.add(j); const tie = tie66(); tie.scale.setScalar(1.5); tie.rotation.set(-Math.PI / 2, 0, -Math.PI / 2); S.add(tie);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.45]); const u = t - d * 0.45; const br = Math.sin(t * 1.8); B.pose(ps(SIT, { rFwd: 30, lFwd: 30, rUp: 12, lUp: 12, nod: 30 + br * 4 - sm(u, 0.9, 1.3) * 22, tilt: 10 * (1 - sm(u, 0.9, 1.3)), bob: br * 0.04 })); face(B, t, [[0, 'bearsleep'], [d * 0.45 + 1.0, 'bearsad']]); tie.position.set(-1.5, 2.6, -2.7);
      const x = 16.5 - sm(t, 0, d) * 3.4; place(A, x, 0, 0.6, -90); A.pose(ps(walk(t, 0.7, 14), { lFwd: 60, lUp: -10 })); const h = hand(A, 'L'); j.position.set(h[0], h[1], h[2]); E.key(-6, 7, 5, k ? 1.5 : 0.8, 0, 0xffd8a8, 30); E.key(x - 1.5, 4, 2.5, 0.5, 1, 0xffb040, 12);
      if (k === 0) C(cam, p, [-15.5, 4.4, 5.6], [-14, 4.2, 5.2], [10, 3.6, -0.6], [10, 3.6, -0.6], 22); else C(cam, p, [4.6, 5.8, 4.6], [3.8, 5.4, 3.8], [-3.0, 3.9, -3], [-3.0, 3.9, -3], 30); }; },
  // 33 — "Mayor Barnaby. I was wrong. Please come home."
  //   Blocking: Clyde, close, holding the jar out in both hands like an offering; the amber glow on his face, the moonlit forest in the cave mouth behind him.
  //   Camera: close 3/4, slow push (lens 36).
  (S, cam) => { const E = CAVE(S, cam); const A = clyde(S, 'worried', [6.4, 0, -3.6], -94); const j = jar66(); S.add(j);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), { rFwd: 74, lFwd: 74, rUp: -16, lUp: -16, nod: 4, lean: 5 }, talk(t, 0.8))); face(A, t, [[0, 'worried'], [1.9, 'puppyeyes']]); const h = hand(A, 'R'), h2 = hand(A, 'L'); j.position.set((h[0] + h2[0]) / 2 - 0.3, h[1] - 0.2, (h[2] + h2[2]) / 2); j.userData.glow.material.opacity = 0.75 + Math.sin(t * 5) * 0.1; E.key(4.2, 4.2, -2.6, 0.75, 0, 0xffb040, 12); E.key(0, 6, 2, 0.6, 1, 0xa8bcff, 24);
      faceCam(cam, t / d, hd(A), -94, { dist: 6.6, lens: 36, side: -1.3, push: 0.9, up: 0.1 }); }; },
  // 34 — He looked at the honey. He looked at me.
  //   Blocking: Barnaby sits up on the leaves. (a) close: his eyes on the jar, nose twitching. (b) profile two-shot: his head lifts from the jar to Clyde's face; Clyde tries a smile.
  //   Camera: (a) close 3/4 on the bear (lens 34); (b) two-shot across the cave, the lantern behind (lens 24).
  (S, cam) => { const E = CAVE(S, cam); const B = bear(S, 'bearooh', [-4.4, 0.9 - 1.45 * 1.5, -3], 82, { tie: false }); const A = clyde(S, 'nervous', [6.4, 0, -3.6], -94); const j = jar66(); S.add(j);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.47]); const u = t - d * 0.47; B.pose(ps(SIT, { rFwd: 34, lFwd: 34, rUp: 12, lUp: 12 }, { nod: k === 0 ? 10 + Math.sin(t * 16) * 1.5 : sml([[0.15, 10], [0.6, -8]], u), bob: Math.sin(t * 2) * 0.03 })); face(B, t, [[0, 'bearooh'], [d * 0.47 + 0.55, 'bearflat']]);
      A.pose(ps(idle(t), { rFwd: 74, lFwd: 74, rUp: -16, lUp: -16, lean: 5 })); face(A, t, [[0, 'nervous'], [d * 0.47 + 0.8, 'fakesmile']]); const h = hand(A, 'R'), h2 = hand(A, 'L'); j.position.set((h[0] + h2[0]) / 2 - 0.3, h[1] - 0.2, (h[2] + h2[2]) / 2); E.key(-1, 6, 7, 2.0, 0, 0xffd8a8, 34); E.key(4.2, 4.2, -2.6, 0.6, 1, 0xffb040, 12);
      if (k === 0) C(cam, p, [4.4, 5.6, 3.2], [3.8, 5.6, 2.6], [-4.2, 5.5, -3], [-4.2, 5.5, -3], 34); else C(cam, p, [1.4, 4.2, 17.5], [1.2, 4.3, 16.2], [1.0, 4.4, -3.3], [1.0, 4.4, -3.3], 24); }; },
  // 35 — He ate the honey. Then he put on the tie.
  //   Blocking: (a) the jar upended over his open mouth, one paw, gone in a second. (b) he stands — taller than the lantern shelf — the tie snaps back on with a little flash, one tug to straighten it.
  //   Camera: (a) close, slightly low (lens 32); (b) low hero angle, crane up (lens 26).
  (S, cam) => { const E = CAVE(S, cam); const B = bear(S, 'beareat', [-4.4, 0.9 - 1.45 * 1.5, -3], 70, { tie: false }); const j = jar66(); j.scale.setScalar(1.3); S.add(j); const sp = sparks(S, 0xff5040, 30), sp2 = sparks(S, HONEY66, 24); const TT = 0.55;
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.47]); const u = t - d * 0.47; E.key(1, 6, 7, 1.5, 0, 0xffd8a8, 30);
      if (k === 0) { B.pose(ps(SIT, { rFwd: 128, rUp: -22, lFwd: 30, lUp: 10, nod: -24 + Math.sin(t * 13) * 3, lean: -6 })); const h = hand(B, 'R'); j.position.set(h[0] + 0.1, h[1] + 0.9, h[2] + 0.1); j.rotation.set(0, 0, 2.5); sp2(t, [h[0], h[1] + 0.3, h[2]], 0.3, 3, 0.5); C(cam, p, [3.2, 4.4, 4.6], [2.8, 4.6, 3.8], [-4.0, 5.9, -3], [-4.0, 6.0, -3], 32); }
      else { j.visible = false; place(B, -2.4, 0, -2, 54); B.tie.visible = u > TT; B.pose(ps(idle(t), hit([[0, { lean: 20, nod: 14 }], [0.4, { lean: 0, nod: -4, rFwd: 124, rUp: -24 }], [TT + 0.25, { rFwd: 112, rUp: -22, nod: 8 }], [TT + 0.5, { rFwd: 122, rUp: -22, nod: -6 }], [TT + 0.9, { rFwd: 10, rUp: 6, nod: -8, lean: -3 }]], u))); face(B, u, [[0, 'bearhappy'], [0.35, 'bear'], [TT + 0.45, 'bearmad']]); sp(u, [-1.9, 5.3, -1.2], TT, 5, 0.5);
        C(cam, p, [4.4, 1.7, 6.6], [3.8, 2.6, 5.8], [-2.2, 6.0, -2], [-2.2, 6.6, -2], 26); } }; },
  ROAR,
  // 37 — Forty raccoons ran. One fainted.
  //   Blocking: (a) the dirt road: the whole herd stampedes for the pines between the relit lamps, tails up, dust. (b) the square: one last raccoon sways… and tips over backwards, feet in the air; the mayor looks down at it.
  //   Camera: (a) low, panning with the stampede (lens 22); (b) low wide, a small shake when it lands (lens 26).
  (S, cam) => { const E = W(S, cam, { time: 'night', lamps: 1, bite: 12 }); const RS = [[26, 6], [29, 1.5], [31, 10.5], [35, 5], [37, 10], [39, 0], [43, 7], [45, 2.5], [22, 9.5]].map(([x, z], i) => rac(S, [x, 0, z], 90, 0.9 + (i % 3) * 0.1)); const RF = rac(S, [9.5, 0, 12], -40, 1.1); const B = bear(S, 'bearflat', [0.6, 0, 9.6], 84); const du = puff(S, 30, 0xb8a888), du2 = puff(S, 16, 0xd8c8a8); const TFl = 0.75;
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.5]); const u = t - d * 0.5; RS.forEach((r, i) => { r.visible = k === 0; r.position.x = [26, 29, 31, 35, 37, 39, 43, 45, 22][i] + t * 15; r.userData.walk(t * 2.4 + i, 1.5); }); RF.visible = B.root.visible = k === 1;
      if (k === 0) { E.focus(44, 6); du(t, [38 + t * 15, 0.5, 6], 0.05, 12, 1.4); C(cam, p, [34, 2.2, 25], [38, 2.4, 24], [44, 3.6, 6], [58, 4.2, 6], 22); cam.position.y += Math.sin(t * 34) * 0.04; }
      else { E.focus(6, 10); const fk = hn([[TFl - 0.25, 0], [TFl + 0.15, 1]], u, x => x * x); RF.rotation.y = -40 * D; RF.rotation.z = u < TFl - 0.25 ? Math.sin(u * 9) * 0.07 : 0; RF.userData.walk(0, 0); RF.userData.flop(fk); RF.userData.eyes(1 - fk); du2(u, [9.5, 0.4, 12], TFl + 0.12, 6, 0.9);
        B.pose(ps(idle(t), eyes(B, [9.5, 2, 12], 0.9), u > TFl + 0.6 ? { rUp: 34, lUp: 34, rFwd: 20, lFwd: 20 } : {})); face(B, u, [[0, 'bearmad'], [TFl + 0.3, 'bearflat']]); E.key(4, 6, 20, 1.0, 0, 0xffc890, 40);
        C(cam, p, [6.4, 2.2, 30], [6.0, 2.4, 29], [5.4, 3.8, 11], [5.4, 3.8, 11], 26); shake(cam, u, TFl + 0.12, 0.8, 0.4); } }; },
  // 38 — We voted again by sunrise. I counted myself.
  //   Blocking: dawn; the bakery has a bite out of it. (a) a ballot box on a table by the hall steps, the town in a line dropping slips; the mayor stands by, paws folded. (b) Clyde at the counting table flicking slips from one pile to the other — every one has a paw print.
  //   Camera: (a) wide across the line toward the hall and the sunrise sky (lens 24); (b) close over the table (lens 32).
  (S, cam) => { const E = W(S, cam, { time: 'dawn', bite: 7 }); E.focus(2, -12); const bb = ballot66(); bb.position.set(-2, 2.4, -13); S.add(bb); box(S, 3, 2.4, 2, [-2, 1.2, -13], 0x8a5a2e); const B = bear(S, 'bearhappy', [-9, 0, -15.5], 20); const L = [0, 1, 2, 3, 4].map(i => towns(S, i + 7, 'happy', [1.4 + i * 3.4, 0, -12.2 + i * 0.5], -90)); const P = peg(S, 'cheerful', [-2, 0, -9.6], 180 - 20);
    const A = clyde(S, 'determined', [14, 0, 6.5], -24); box(S, 4.4, 0.3, 2.2, [13.3, 3.0, 8.3], 0x8a5a2e).rotation.y = -24 * D; box(S, 0.4, 3, 0.4, [13.3, 1.5, 8.3], 0x5a3216); const sl = [...Array(7)].map((_, i) => { const s = label55([['🐾', 1]], { w: 0.7, h: 0.5, bg: '#fff8e8', fg: '#5a2e12', frame: '#c8b080', px: 128 }); s.rotation.x = -Math.PI / 2; S.add(s); return s; });
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.5]); const u = t - d * 0.5; B.pose(ps(idle(t), { rFwd: 46, lFwd: 46, rUp: -24, lUp: -24 })); L.forEach((T, i) => { T.pose(ps(idle(t, 1, i), i === 0 ? hit([[0.2, { rFwd: 40 }], [0.6, { rFwd: 96, rUp: -10, lean: 8 }], [1.1, { rFwd: 30 }]], t) : { rFwd: 40, rUp: -10 })); }); P.pose(ps(idle(t, 1, 9), CLAP(t, 0.6)));
      const fl = (u * 3.2) % 1, n = Math.floor(Math.max(u, 0) * 3.2); A.pose(ps(idle(t), { lean: 12, nod: 16, lFwd: 58, lUp: -12, rFwd: 58 + Math.sin(fl * Math.PI) * 14, rUp: -30 + fl * 50 })); face(A, u, [[0, 'determined'], [0.9, 'eyebrow']]);
      sl.forEach((s, i) => { const done = i < n, mv = i === n; const a = [12.2, 3.17 + (6 - i) * 0.02, 8.6], b = [14.3, 3.17 + i * 0.02, 9.2]; const q = done ? 1 : mv ? fl : 0; s.position.set(lerp(a[0], b[0], q), lerp(a[1], b[1], q) + Math.sin(q * Math.PI) * 0.7, lerp(a[2], b[2], q)); s.rotation.z = -24 * D; });
      if (k === 0) C(cam, p, [13.5, 3.6, -2.5], [12.5, 3.9, -3.5], [0, 6.2, -15], [-1, 6.6, -15], 24); else C(cam, p, [11.4, 5.2, 14.2], [11.9, 5.0, 13.4], [13.6, 4.0, 7.4], [13.6, 4.0, 7.4], 32); }; },
  // 39 — Gary got one vote. It was Gary's.
  //   Blocking: (a) Clyde holds up the only different slip: GARY. (b) Gary, by the fountain, both fists in the air — best result of his career.
  //   Camera: (a) close on the slip and Clyde's raised eyebrow (lens 34); (b) low hero angle on Gary, sunrise behind (lens 30).
  (S, cam) => { const E = W(S, cam, { time: 'dawn', bite: 7 }); const A = clyde(S, 'eyebrow', [14, 0, 6.5], -24); const s = label55([['GARY', 1]], { w: 1.3, h: 0.9, bg: '#fff8e8', fg: '#24406a', frame: '#c8b080', px: 256 }); S.add(s); const G = gary(S, 'gleeful', [-9, 0, 10], 30);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.5]); const u = t - d * 0.5; A.pose(ps(idle(t), hit([[0, { lFwd: 60, lUp: 0 }], [0.3, { lFwd: 112, lUp: 22 }], [0.8, { lFwd: 106, lUp: 22 }]], t), { tilt: -6 })); face(A, t, [[0, 'eyebrow'], [0.9, 'unimpressed']]); const sy = hn([[0, 3.4], [0.35, 5.1]], t); s.position.set(15.4, sy, 7.4); s.rotation.set(0, -24 * D, Math.sin(t * 7) * 0.05);
      G.pose(ps(idle(t), hit([[0, { rUp: 20, lUp: 20 }], [0.3, { rUp: 152, lUp: 152, lean: -6 }], [0.7, { rUp: 140, lUp: 140 }]], u), { bob: Math.abs(Math.sin(t * 8)) * 0.18 })); face(G, u, [[0, 'gleeful'], [0.9, 'beam']]);
      if (k === 0) { E.focus(14, 6); C(cam, p, [12.0, 4.8, 14.6], [12.4, 5.0, 13.6], [14.6, 4.9, 6.6], [14.6, 5.0, 6.6], 32); } else { E.focus(-9, 10); C(cam, p, [-6.6, 2.2, 17.4], [-6.9, 2.4, 16.6], [-9, 4.9, 10], [-9, 5.1, 10], 30); } }; },
  // 40 — To say sorry, I cleaned the ivy off the old welcome sign.
  //   Blocking: dawn at the WELCOME sign: (a) Clyde reaches up and rips the ivy away in armfuls, leaves raining down. (b) profile close: the letters come clear in front of his nose; his mouth opens.
  //   Camera: (a) 3/4 from behind him, the sign at an angle (lens 26); (b) profile close-up, slow push (lens 36).
  (S, cam) => { const E = W(S, cam, { time: 'dawn', bite: 7 }); E.focus(42, -2); const ap = sgn(2.6, -1.2); const A = clyde(S, 'determined', ap, 164); const lf = sparks(S, 0x3a9a3a, 40), lf2 = sparks(S, 0x2a7a2a, 40);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.52]); const u = t - d * 0.52; E.ivy(lerp(1, 0.34, sm(t, 0.2, d)), t); const pu = Math.sin(t * 6.5);
      A.pose(ps(idle(t), k === 0 ? { rFwd: 128 + pu * 22, lFwd: 128 - pu * 22, rUp: -8, lUp: -8, lean: 6 + pu * 3, nod: -14 } : { rFwd: sml([[0, 120], [0.6, 40]], u), lFwd: sml([[0, 120], [0.7, 30]], u), nod: -8, turn: -sml([[0.5, 0], [1.1, 62]], u) })); face(A, t, [[0, 'determined'], [d * 0.52 + 0.25, 'ooh'], [d * 0.52 + 1.0, 'stunned']]);
      const c = sgn(0.8, -1.2, 4.6); lf(t, c, 0.45, 4, 1.1); lf2(t, [c[0] + 1, c[1] - 0.6, c[2]], 1.4, 4, 1.1);
      if (k === 0) C(cam, p, sgn(11, 8.5, 3.6), sgn(10, 7.5, 3.9), sgn(0.5, -0.6, 4.8), sgn(0.5, -0.6, 4.8), 26); else C(cam, p, sgn(0.95, 7.0, 4.9), sgn(1.0, 6.6, 4.9), [ap[0], 4.75, ap[2]], [ap[0], 4.75, ap[2]], 40); }; },
  // 41 — "Honeybrook. Founded by bears."
  //   Blocking: the sign, head-on, sunrise on the boards: the last leaves drop off FOUNDED BY BEARS. Clyde stands off to the left, small, looking up at it.
  //   Camera: steady push straight in on the line (lens 28).
  (S, cam) => { const E = W(S, cam, { time: 'dawn', bite: 7 }); E.focus(42, -2); const A = clyde(S, 'stunned', sgn(3.4, -7.2), 164 + 28); const lf = sparks(S, 0x3a9a3a, 30);
    return (t, d) => { E.update(t); E.ivy(lerp(0.34, 0, sm(t, 0.05, 0.7)), t); A.pose(ps(idle(t), { nod: -16, rFwd: 10 })); lf(t, sgn(0.8, 1, 4.4), 0.1, 4, 1.0);
      C(cam, t / d, sgn(24, 0, 4.2), sgn(20, 0, 4.4), sgn(0, 0, 3.5), sgn(0, 0, 3.3), 28); }; },
  // 42 — "Humans welcome since nineteen fifty two."
  //   Blocking: the bottom line of the sign — and a shadow slides across it from the right: round ears, a very large head (the mayor has walked up behind Clyde, the sunrise at his back).
  //   Camera: tighter, drifting down to the last line (lens 34).
  (S, cam) => { const E = W(S, cam, { time: 'dawn', bite: 7, ivy: 0, area: 40 }); E.focus(44, -4); const A = clyde(S, 'stunned', sgn(3.4, -7.2), 164 + 28);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), { nod: -14, turn: sml([[1.0, 0], [1.6, -50]], t) }));
      C(cam, t / d, sgn(9.5, -8.5, 2.0), sgn(8.6, -7.6, 2.2), sgn(0, 0.8, 3.9), sgn(0, 0.8, 3.5), 23); }; },
  // 43 — I looked at the mayor. He patted my head.
  //   Blocking: in front of the sign: Clyde (left) looks up at Barnaby (right), who looks down, beams, and pats him on the head — pat, pat, pat. Clyde bobs under each one.
  //   Camera: (a) close on Clyde looking up (lens 36); (b) two-shot, low, the clean sign behind them (lens 26).
  (S, cam) => { const E = W(S, cam, { time: 'dawn', bite: 7, ivy: 0 }); E.focus(41, -2); const ap = sgn(4.2, -2.7), bp = sgn(4.2, 0.9); const A = clyde(S, 'stunned', ap, -16), B = bear(S, 'bear', bp, -16); allow(S, ['barnaby', 'clyde']);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.38]); const u = t - d * 0.38; place(B, ...sgn(4.2, k === 0 ? 4.6 : 0.9), -16); const pat = u > 0.25 ? Math.max(0, Math.sin((u - 0.25) * 11)) : 0; A.pose(ps(idle(t), { turn: sml([[0, 10], [0.5, 52]], t), nod: -22 + pat * 10, bob: -pat * 0.16 })); face(A, t, [[0, 'stunned'], [d * 0.38 + 0.9, 'blank']]);
      B.pose(ps(idle(t), { turn: -40, nod: 16, rUp: sml([[d * 0.38, 10], [d * 0.38 + 0.3, 92]], t) - pat * 7, rFwd: 8 })); face(B, t, [[0, 'bear'], [d * 0.38 + 0.2, 'bearhappy']]);
      E.key(36, 6, 6, 1.2, 0, 0xffe2d0, 30); if (k === 0) faceCam(cam, p, hd(A), -16, { dist: 6.4, lens: 36, side: -1.6, up: 0.4, push: 0.6 }); else C(cam, p, sgn(20, -2.0, 3.8), sgn(18.6, -1.8, 4.0), sgn(4.2, -1.1, 4.8), sgn(4.2, -1.1, 5.0), 26); }; },
  // 44 — He never needed our votes.
  //   Blocking: what they are looking at: all along the edge of the forest, in the sunrise, bears. A scarf, a pair of glasses, a bow, a hat. Standing between the trunks, watching the town. A few of them wave.
  //   Camera: over Clyde's and the mayor's shoulders, wide, craning up; the sun behind the pines (lens 22).
  (S, cam) => { const E = W(S, cam, { time: 'dawn', bite: 7, ivy: 0 }); E.focus(46, 6); const A = clyde(S, 'stunned', [34, 0, 0.8], 90), B = bear(S, 'bearhappy', [34.6, 0, 12.4], 90); const BS = [[50.5, -11], [53, -4], [50, 2.6], [52.5, 9.6], [50.5, 16.4], [53.5, 23], [56.5, 6]].map(([x, z], i) => obear(S, i, i % 2 ? 'bearhappy' : 'bear', [x, 0, z], -90 + (z - 6) * 0.8, 1.25 + (i % 3) * 0.12));
    return (t, d) => { E.update(t); E.key(42, 9, 6, 5.0, 0, 0xffd8b0, 80); A.pose(ps(idle(t), { nod: -6 })); B.pose(ps(idle(t), { rUp: 130 + Math.sin(t * 8) * 14 })); BS.forEach((b, i) => { const w = i % 2 === 0 ? sm(t, 0.3 + i * 0.12, 0.7 + i * 0.12) : 0; b.pose(ps(idle(t, 1, i), { rUp: w * (128 + Math.sin(t * 8 + i) * 14), lUp: 6 })); });
      C(cam, t / d, [29, 5.4, 6.4], [28, 6.8, 6.4], [52, 5.6, 6], [52, 6.4, 6], 25); }; },
  // 45 — This was never our town.
  //   Blocking: Clyde, close, the mayor's huge paw resting on his head: he stares at the bears… and, very slowly, raises one hand and waves back.
  //   Camera: slow push in on his face; the town and the beehive dome soft behind him (lens 38).
  (S, cam) => { const E = W(S, cam, { time: 'dawn', bite: 7, ivy: 0 }); E.focus(35, 4); const A = clyde(S, 'stunned', [35, 0, 4.4], 90), B = bear(S, 'bearhappy', [30.5, 0, 10.6], 90);
    return (t, d) => { E.update(t); E.key(41, 6, 6, 1.0, 0, 0xffe2d0, 30); B.pose(ps(idle(t), { rUp: 128 + Math.sin(t * 8) * 12 })); A.pose(ps(idle(t), { rUp: sml([[0.9, 0], [1.4, 104]], t) + (t > 1.4 ? Math.sin(t * 9) * 8 : 0) })); face(A, t, [[0, 'stunned'], [1.25, 'tinysmile']]);
      faceCam(cam, t / d, hd(A), 90, { dist: 7.4, lens: 38, side: -1.2, up: 0.2, push: 1.4 }); }; },
];
