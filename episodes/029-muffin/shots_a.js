// Episode 029 (Never Give My Neighbor a Muffin) — lines 2–33: the rule, the mailman, Felix, the muffin, the gift war (cake → piano → boat → lake), the siren, the mayor, the lighthouse, the whale.
import * as THREE from 'three';
import { POSES, idle, walk, D, camPath, seg, hit, track, talk, lookAt, anticipate, pinky, pup, box, std,
  tulipLane, mayorOffice, TL29, gift29, muffin29, cookie29, candle29, pen29, card29, whale29, piano29, couch29, toaster29, bow29 } from '../../engine/kit.js';
import { felix, plum, mayor, mailman, neighA, neighB, ps, ramp, sm, lerp, headOf, place, faceCam, hd, allow, hold, hn, shake, rumble, arc, look, go, OFFER, CARRY, GASP, two, clamp01 } from './common.js';

const B_ = (...f) => f.reduce((a, k) => ({ ...a, [k]: true }), {});
export const ST = [B_(), B_('cake'), B_('cake', 'toaster'), B_('cake', 'toaster', 'piano'), B_('cake', 'toaster', 'piano', 'couch'), B_('cake', 'toaster', 'piano', 'couch', 'boat'), B_('cake', 'toaster', 'piano', 'couch', 'boat', 'lake'), B_('cake', 'toaster', 'piano', 'couch', 'boat', 'lake', 'lighthouse')];
export const lane = (S, st, time = 'day', o = {}) => tulipLane(S, { time, ...ST[st], ...o });
export const FX = 5.6, PX = 10.6, DZ = -5.4, CX = 8.1;          // the two marks on Mrs. Plum's lawn (Felix left, Plum right, both 3/4 to camera)
export const duo = (S, ff, pf) => [felix(S, ff, [FX, 0, DZ], 58), plum(S, pf, [PX, 0, DZ], -58)];
export const FENCE = (S, ff, pf) => [felix(S, ff, [-2.5, 0, -3], 55), plum(S, pf, [2.5, 0, -3], -55)];   // talking over the picket fence
export const WH = TL29.whale;
export const whaleAt = (S, y = 0.35, ry = -0.45) => { const W = whale29(S); W.root.scale.setScalar(1.2); W.root.position.set(WH[0], y, WH[1]); W.root.rotation.y = ry; return W; };
const splash = (S, n = 26) => { const m = std({ color: 0xe8f4ff, roughness: 0.2, emissive: 0x9ac8f0, emissiveIntensity: 0.3 }); const ds = [...Array(n)].map((_, i) => { const d = new THREE.Mesh(new THREE.SphereGeometry(0.16 + (i % 3) * 0.07, 8, 6), m); S.add(d); return d; });
  return (t, t0, [x, y, z], k = 1) => ds.forEach((d, i) => { const u = t - t0; d.visible = u > 0 && u < 1.6; if (!d.visible) return; const a = i * 2.4, r = (1.6 + (i % 5) * 0.7) * k, v = 7 + (i % 4) * 2.2; d.position.set(x + Math.cos(a) * r * u * 1.6, y + v * u - 9 * u * u, z + Math.sin(a) * r * u * 1.6); }); };

export const SHOTS_A = [
  // 2 "In this town, you always give back something bigger."
  //   Blocking: sidewalk in front of the wrapped houses. (a) Neighbour A (left) holds a tiny gift out to B (right); B takes a look, grins. (b) wide: B's answer drops out of the sky between them — a gift taller than both — A jumps back.
  //   Camera: (a) two-shot, quick push (her arm is already moving on frame 1); (b) low wide, shake on the landing.
  (S, cam) => { const E = lane(S, 0); const A = neighA(S, 'cheerful', [23.6, 0, 4.2], 60), B = neighB(S, 'happy', [28.4, 0, 4.2], -60); const g1 = gift29(S, [0.55, 0.55, 0.55], 0xf2a424, 0xd8362e), big = gift29(S, [3.4, 4.8, 3.2], 0x3aa8a0, 0xf2c430);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.45]); const tc = dur * 0.45, u = t - tc; E.update(t);
      if (k === 0) { A.pose(ps(idle(t), hit([[0, { rFwd: 30 }], [0.3, { rFwd: 84, lean: 6 }]], t), look(lookAt(A, hd(B))))); hold(g1, A, 'R', [0.35, -0.1, 0]); B.setFace(t > 0.5 ? 'sly' : 'happy'); B.pose(ps(idle(t, 1, 2), hit([[0.3, {}], [0.6, { lean: 8, nod: 10 }]], t))); big.position.set(26, 30, 4.2);
        two(cam, lt, 26, 4.3, 4.2, { dist: 14, lens: 24, push: 1.6 }); }
      else { const land = 0.32; place(A, 21.6 - hn([[land, 0], [land + 0.3, 0.9]], u), 0, 4.2, 60); place(B, 30.4, 0, 4.2, -60); g1.position.set(22.9, 3.0, 4.2); hold(g1, A, 'R', [0.3, -0.1, 0]);
        big.position.set(26, Math.max(0, 16 * (1 - u / land)), 4.2); const sq = u > land ? 1 - Math.exp(-(u - land) * 9) * Math.cos((u - land) * 26) * 0.16 : 1; big.scale.set(2 - sq, sq, 2 - sq);
        A.setFace(u > land ? 'shock' : 'cheerful'); A.pose(ps(idle(t), u > land ? hit([[land, { rFwd: 60 }], [land + 0.25, { rUp: 70, lUp: 70, lean: -12, nod: -16 }]], u) : { rFwd: 70 }, anticipate(u, land))); B.setFace('smug'); B.pose(ps(idle(t, 1, 2), POSES.hips, { nod: -4 }));
        camPath(cam, lt, [25.4, 1.8, 22], [25.7, 2.0, 20.6], [26, 3.2, 4.2], [26, 3.4, 4.2], 24); shake(cam, u, land, 1.3); } }; },
  // 3 "Our mailman once accepted a free cookie."
  //   Blocking: on a front lawn, a neighbour (left) holds a cookie out; the mailman (right) takes it, delighted, and bites. Camera: medium two-shot, slow push; the house's bow flutters behind.
  (S, cam) => { const E = lane(S, 0); const A = neighA(S, 'sly', [-34.4, 0, -6], 58), Mn = mailman(S, 'happy', [-29.6, 0, -6], -58); const ck = cookie29(S, 1.2);
    return (t, dur) => { E.update(t); const tk = dur * 0.45, got = t > tk; A.pose(ps(idle(t), got ? hit([[tk, { rFwd: 84 }], [tk + 0.3, {}]], t) : hit([[0, { rFwd: 40 }], [0.25, { rFwd: 84, lean: 5 }]], t), look(lookAt(A, hd(Mn))))); A.setFace(got ? 'smug' : 'sly');
      Mn.setFace(t < tk ? 'happy' : t < tk + 0.5 ? 'eager' : 'cheerful'); Mn.pose(ps(idle(t, 1, 3), got ? hit([[tk, { rFwd: 84 }], [tk + 0.45, { rFwd: 126, rUp: -12, nod: 6 }]], t) : hit([[0.2, {}], [tk, { rFwd: 84, lean: 5 }]], t), got && t > tk + 0.5 ? { nod: Math.sin(t * 12) * 3 } : {}));
      if (got) hold(ck, Mn, 'R', [-0.15, 0.05, 0.1]); else hold(ck, A, 'R', [0.3, 0, 0.1]); ck.rotation.y = 0;
      two(cam, sm(t, 0, dur), -32, 4.2, -6, { dist: 14, lens: 24, push: 1.2 }); }; },
  // 4 "He had to give back a piano."
  //   Blocking: the mailman shoves an upright piano with a bow across the lawn toward the neighbour, bent double, boots slipping; she waits with her hands on her hips. Camera: low side tracking shot, the piano fills the frame.
  (S, cam) => { const E = lane(S, 0); const Mn = mailman(S, 'exhausted', [-28, 0, -4], -50); const P = piano29(S); const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1, 6), std({ color: 0xc8a060 })); S.add(rope); const up = new THREE.Vector3(0, 1, 0);
    return (t, dur) => { E.update(t); const s = sm(t, -0.2, dur) * 2.6 + Math.max(0, Math.sin(t * 5)) * 0.08, dx = -Math.sin(50 * D), dz = Math.cos(50 * D); const mx = -27 + dx * s, mz = -6.5 + dz * s; place(Mn, mx, 0, mz, -50); P.position.set(mx - dx * 5.4, 0, mz - dz * 5.4); P.rotation.y = -50 * D;
      const w = walk(t, 0.7, 24); Mn.setFace(Math.sin(t * 5) > 0.2 ? 'wince' : 'exhausted'); Mn.pose(ps(w, { lean: 30, nod: -18, rFwd: 118 - w.rFwd, lFwd: 108 - w.lFwd, rUp: -14, lUp: -34 }));
      const a = new THREE.Vector3(mx + dx * 0.5 + 0.4, 3.6, mz + dz * 0.5), b = new THREE.Vector3(mx - dx * 4.5, 2.5, mz - dz * 4.5); rope.position.copy(a).add(b).multiplyScalar(0.5); rope.scale.y = a.distanceTo(b); rope.quaternion.setFromUnitVectors(up, b.clone().sub(a).normalize());
      camPath(cam, sm(t, 0, dur), [-34.5, 3.0, 6], [-34, 3.2, 5.2], [-25.9, 3.1, -7.9], [-26.7, 3.2, -7.1], 26); }; },
  // 5 "I'm Felix. I moved to Muchmore on a Monday."
  //   Blocking: Felix in front of the only unwrapped house on the street, a moving box in his arms; he looks around at the bows, sets the box down and waves at the camera (cheerful). Camera: (a) wide low push, the plain blue house behind; (b) front close-up on the wave.
  (S, cam) => { const E = lane(S, 0); const F = felix(S, 'happy', [-8.4, 0, -4.6], 0); const bx = box(S, [1.7, 1.5, 1.4], [-8.4, 3, -3.6], std({ color: 0xc8a070 }), { r: 0.04, name: 'movebox' }); allow(S, ['felix', 'movebox']);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.5]); E.update(t); const tc = dur * 0.5;
      if (k === 0) { F.pose(ps(idle(t), CARRY, track([[0, { turn: -28, nod: -8 }], [tc * 0.6, { turn: 30, nod: -10 }], [tc, { turn: 0 }]], t))); bx.position.set(-8.4, 2.75 + Math.sin(t * 3) * 0.035, -3.35); camPath(cam, lt, [-5.4, 2.0, 7.2], [-6.2, 2.6, 5.2], [-8.6, 4.3, -5], [-8.5, 4.4, -5], 24); }
      else { bx.position.set(-11.2, 0.75, -4.0); F.setFace('cheerful'); F.pose(ps(idle(t), hit([[tc, {}], [tc + 0.3, { rUp: 132, tilt: -8 }]], t), { rFwd: Math.sin(t * 13) * 12 })); faceCam(cam, lt, hd(F), 0, { dist: 7.4, lens: 34, side: 0.6 }); } }; },
  // 6 "Nobody told me the rule."
  //   Blocking: Felix on the sidewalk grinning at nothing (classic); behind him, out of focus, a neighbour staggers along the far sidewalk under a gift three times his size. Felix never notices. Camera: front close-up from his lawn (reverse angle: the far row of houses), slow push.
  (S, cam) => { const E = lane(S, 0); const F = felix(S, 'classic', [-6, 0, 3.4], 180), B = neighB(S, 'frazzled', [3, 0, 15.6], -90); const g = gift29(S, [3.2, 3.6, 2.6], 0xd8362e, 0xfbf6ea);
    return (t, dur) => { E.update(t); const x = lerp(1.5, -9.5, t / dur); place(B, x, 0, 15.6, -90); B.pose(ps(walk(t, 0.75, 22), { lean: -14, rUp: 60, lUp: 60, rFwd: 40, lFwd: 40 })); g.position.set(x - 0.2, 5.4 + Math.abs(Math.sin(t * 6)) * 0.12, 15.6); g.rotation.z = Math.sin(t * 3) * 0.06;
      F.pose(ps(idle(t, 1.2), POSES.hips, track([[0, { tilt: -6 }], [dur * 0.5, { tilt: 7, turn: 10 }], [dur, { tilt: -3 }]], t))); F.setFace(t > dur * 0.55 ? 'happy' : 'classic');
      faceCam(cam, sm(t, 0, dur), hd(F), 180, { dist: 7.6, lens: 34, side: -1.0, push: 1.0 }); }; },
  // 7 "So I baked my neighbor one muffin."
  //   Blocking: Felix marches along the sidewalk past the fence end toward Mrs. Plum's side, one muffin held out in front of him like a trophy (cheerful → proud). Camera: tracking medium from the road, muffin leading the frame.
  (S, cam) => { const E = lane(S, 0); const F = felix(S, 'cheerful', [-6, 0, -1], 38); const m = muffin29(S, 1.5);
    return (t, dur) => { E.update(t); const u = t / dur, x = lerp(-6.9, -6.2, u), z = lerp(-4.2, 1.4, u); place(F, x, 0, z, 8); const w = walk(t, 1.1, 32); F.setFace(u > 0.55 ? 'proud' : 'cheerful'); F.pose(ps(w, { rFwd: 82 - w.rFwd, nod: -4, lean: 3 })); hold(m, F, 'R', [0.12, 0, 0.16]);
      camPath(cam, u, [x + 1.8, 4.2, z + 10.6], [x + 1.6, 4.2, z + 10.0], [x + 0.3, 3.9, z], [x + 0.3, 3.9, z], 30); }; },
  // 8 "Mrs. Plum stared at it like it was ticking."
  //   Blocking: Plum's lawn. Felix (left) offers the muffin; Mrs. Plum (right, tiny) leans in, peers over her glasses, leans back, eyes wide. Camera: (a) two-shot; (b) close on Plum, the muffin in the foreground.
  (S, cam) => { const E = lane(S, 0); const [F, P] = duo(S, 'cheerful', 'suspicious'); const m = muffin29(S, 1.5);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.45]); E.update(t); F.pose(ps(idle(t), OFFER, look(lookAt(F, hd(P))))); hold(m, F, 'R', [0.25, 0, 0.05]);
      P.setFace(t < dur * 0.62 ? 'suspicious' : 'shock'); P.pose(ps(idle(t, 1, 2), hit([[0.1, {}], [0.5, { lean: 16, nod: 12, tilt: 8 }], [dur * 0.6, { lean: 16, nod: 12, tilt: -6 }], [dur * 0.72, { lean: -8, nod: -6 }]], t), look(lookAt(P, m.position), 0.5)));
      if (k === 0) two(cam, lt, CX, 3.9, DZ, { dist: 14, lens: 24 }); else faceCam(cam, lt, hd(P), -25, { dist: 6.4, lens: 38, side: -0.5, up: 0.1 }); }; },
  // 9 "Oh, you sweet boy," she said. "It's on."
  //   Blocking: (a) Plum pats the air sweetly and takes the muffin (cheerful, talking); Felix beams. (b) close: her smile drops into a villain grin on "It's on" — she cracks her knuckles. Camera: (a) two-shot drift, (b) slow push-in, low.
  (S, cam) => { const E = lane(S, 0); const [F, P] = duo(S, 'happy', 'cheerful'); const m = muffin29(S, 1.5);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.55]); const tc = dur * 0.55, tk = dur * 0.3; E.update(t); F.setFace(k ? 'classic' : 'happy'); F.pose(ps(idle(t), t < tk ? OFFER : hit([[tk, OFFER], [tk + 0.3, {}]], t), look(lookAt(F, hd(P)))));
      P.setFace(k ? 'evil' : 'cheerful'); P.pose(ps(idle(t, 1, 2), k ? {} : talk(t), k ? hit([[tc, { lFwd: 38 }], [tc + 0.45, { lFwd: 38, lean: 10, nod: 8, tilt: -8 }]], t) : hit([[0.15, {}], [tk, { lFwd: 76, lUp: -8 }], [tk + 0.45, { lFwd: 38 }]], t), look(lookAt(P, hd(F)))));
      if (t < tk) hold(m, F, 'R', [0.25, 0, 0.05]); else hold(m, P, 'L', [-0.2, 0.05, 0.1]);
      if (k === 0) two(cam, lt, CX, 3.9, DZ, { dist: 14, lens: 24, dx: -0.6 }); else faceCam(cam, lt, hd(P), -25, { dist: 6.6, lens: 40, side: -0.4, up: -0.5, push: 1.2, look: -0.1 }); }; },
  // 10 "Next morning, a cake was on my porch."
  //   Blocking: morning. Felix steps out of his door stretching, turns his head — and freezes: a three-tier cake stands beside the step, sparklers fizzing. Camera: wide from the lawn, push toward him; the cake holds the right third.
  (S, cam) => { const E = lane(S, 1, 'morning'); const F = felix(S, 'drowsy', [-10.4, 0.3, -10.6], 0);
    return (t, dur) => { E.update(t); const ts = dur * 0.45; F.setFace(t < ts ? 'drowsy' : 'appalled'); F.pose(ps(idle(t), t < ts ? hit([[0, { rUp: 60, lUp: 60 }], [0.4, { rUp: 140, lUp: 130, nod: -12, lean: -6 }]], t) : hit([[ts, { rUp: 140, lUp: 130 }], [ts + 0.25, { rUp: 20, lUp: 20, turn: 58, lean: -8 }]], t), anticipate(t, ts)));
      camPath(cam, sm(t, 0, dur), [-7, 3.2, 3.5], [-7.6, 3.6, 0.8], [-8.3, 4.2, -10.2], [-8.3, 4.3, -10.2], 26); }; },
  // 11 "Taller than me. With sparklers."
  //   Blocking: Felix walks around the cake, looks up its side to the sparklers (whoa), measures himself against it with a flat hand. Camera: low angle tilting up the tiers to the sparklers; cut to his face lit by them.
  (S, cam) => { const E = lane(S, 1, 'morning'); const F = felix(S, 'whoa', [-10.2, 0, -8.2], 62);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.5]); E.update(t); F.setFace(k ? 'appalled' : 'whoa'); F.pose(ps(idle(t), { nod: -24, turn: 6 }, hit([[0.1, {}], [0.45, { rUp: 150, rFwd: 20 }]], t), k ? { rUp: Math.sin(t * 6) * 4 } : {}));
      if (k === 0) camPath(cam, lt, [-7.4, 0.9, -3.6], [-7.2, 1.6, -4.4], [-6.6, 2.4, -9.8], [-6.4, 6.2, -9.8], 24); else faceCam(cam, lt, hd(F), 62, { dist: 6.6, lens: 36, side: 0.5, up: 0.7, look: -0.2 }); }; },
  // 12 "Then the mayor showed up."
  //   Blocking: Mayor Dunn strides up the lawn toward the camera (top hat, sash), rule book energy, stops, plants his feet (stern). Felix's cake sparkles at frame right. Camera: low, from the doorstep, he grows in frame; small settle when he stops.
  (S, cam) => { const E = lane(S, 1, 'morning'); const M = mayor(S, 'stern', [-10, 0, 3], 180);
    return (t, dur) => { E.update(t); const te = dur * 0.8; const w = go(M, t, 0, te, [-10.6, 3.4], [-10.2, -4.4], { speed: 1.0 }); M.root.rotation.y = Math.PI; M.pose(ps(idle(t, 0.5), w, t > te ? hit([[te, {}], [te + 0.2, { rUp: 24, lUp: 24, nod: 6 }]], t) : {})); M.setFace(t > te ? 'scold' : 'stern');
      camPath(cam, sm(t, 0, dur), [-9.2, 2.6, -9.6], [-9.4, 3.0, -9.9], [-10.3, 4.2, -2], [-10.2, 4.6, -4.4], 28); }; },
  // 13 "Top it by sundown," he said. "It's the law."
  //   Blocking: the Mayor (lawn, facing the house) jabs a finger at the cake, then straight up at the sun; Felix on his step (confused → appalled). Camera: (a) over-the-step medium on the Mayor talking; (b) close on Felix's reaction.
  (S, cam) => { const E = lane(S, 1, 'morning'); const M = mayor(S, 'stern', [-10.2, 0, -4.4], 180), F = felix(S, 'confused', [-10.4, 0.3, -10.6], 0);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.6]); const tc = dur * 0.6; E.update(t); M.setFace(t < dur * 0.3 ? 'scold' : 'stern');
      M.pose(ps(idle(t, 0.6), k === 0 ? talk(t) : {}, hit([[0, {}], [0.25, { lFwd: 84, lUp: 30, turn: -20 }], [dur * 0.3, { lFwd: 84, lUp: 30, turn: -20 }], [dur * 0.38, { lUp: 150, lFwd: 10 }]], t)));
      F.setFace(t < tc + 0.3 ? 'confused' : 'appalled'); F.pose(ps(idle(t), hit([[tc, { tilt: 8 }], [tc + 0.4, { lean: -8, rUp: 30, lUp: 30, nod: -6 }]], t), look(lookAt(F, hd(M)), 0.6)));
      if (k === 0) camPath(cam, lt, [-8.2, 4.6, -9.8], [-8.5, 4.7, -9.2], [-10.2, 4.75, -4.4], [-10.2, 4.8, -4.4], 32); else faceCam(cam, lt, hd(F), 0, { dist: 5.6, lens: 36, side: 0.9, up: 0.1, push: 0.6 }); }; },
  // 14 "So I gave her my toaster. With a bow."
  //   Blocking: Plum's lawn. Felix (left) presents his toaster in both hands, a small bow on top, hopeful; Plum (right) lowers her glasses at it: unimpressed, then a slow sly smile. Camera: two-shot push, then close on the toaster and her eyebrow.
  (S, cam) => { const E = lane(S, 1); const [F, P] = duo(S, 'eager', 'unimpressed'); const tt = toaster29(S, false); tt.scale.setScalar(0.9);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.5]); E.update(t); F.pose(ps(idle(t), CARRY, hit([[0, {}], [0.3, { lean: 8, rFwd: 16, lFwd: 16 }]], t), look(lookAt(F, hd(P))))); const a = pinky(F, 'R'), b = pinky(F, 'L'); tt.position.set((a.x + b.x) / 2 + 0.25, a.y - 0.25, (a.z + b.z) / 2 - 0.15); tt.rotation.y = 58 * D;
      P.setFace(t < dur * 0.6 ? 'unimpressed' : 'sly'); P.pose(ps(idle(t, 1, 2), POSES.hips, hit([[0.2, {}], [0.6, { nod: 14, tilt: 6, lean: 6 }]], t), look(lookAt(P, tt.position), 0.5)));
      if (k === 0) two(cam, lt, CX, 3.8, DZ, { dist: 14, lens: 24 }); else faceCam(cam, lt, hd(P, -0.3), -25, { dist: 7.2, lens: 36, side: -1.4, up: 0 }); }; },
  // 15 "She gave me a piano."
  //   Blocking: seen from the road: tiny Mrs. Plum pushes an upright piano along the sidewalk with one finger, humming (smug); behind it Felix on his lawn turns to watch it roll past, mouth open. Camera: locked wide, slight pan with the piano.
  (S, cam) => { const E = lane(S, 2); const F = felix(S, 'appalled', [-11.4, 0, 1.3], 70), P = plum(S, 'smug', [0, 0, 8.7], -90); const pn = piano29(S); pn.rotation.y = -Math.PI / 2;
    return (t, dur) => { E.update(t); const x = lerp(1.5, -5.4, sm(t, -0.2, dur + 0.2)); pn.position.set(x, 0, 4.3); place(P, x + 0.2, 0, 8.7, -90); const w = walk(t, 0.9, 20); P.pose(ps(w, { rUp: 62, rFwd: -w.rFwd, lFwd: -w.lFwd, tilt: -5, nod: -4 }));
      F.pose(ps(idle(t), hit([[0.2, {}], [0.5, { rUp: 30, lUp: 30, lean: -8 }]], t)));
      camPath(cam, sm(t, 0, dur), [-20, 3.9, 5.0], [-19.4, 3.8, 5.0], [-4, 3.2, 5.3], [-4.6, 3.2, 5.3], 26); }; },
  // 16 "I gave her my couch. I loved that couch."
  //   Blocking: (a) Felix shoves his teal couch (bow on the back) along the sidewalk toward Plum's side, crying; (b) close: he pats the armrest goodbye (tearful). Camera: (a) low tracking from the road; (b) front close-up.
  (S, cam) => { const E = lane(S, 3); const F = felix(S, 'weepy', [-7, 0, 4.4], 90); const c = couch29(S); c.rotation.y = Math.PI / 2;
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.5]); const tc = dur * 0.5; E.update(t);
      if (k === 0) { const x = lerp(-5.5, -1.2, sm(t, -0.3, tc + 0.2)); c.position.set(x + 2.4, 0, 4.4); place(F, x - 1.4, 0, 4.4, 90); const w = walk(t, 0.8, 24); F.pose(ps(w, { lean: 30, nod: -14, rFwd: 60 - w.rFwd, lFwd: 60 - w.lFwd })); camPath(cam, lt, [x + 9.6, 3.3, 10.6], [x + 9.2, 3.3, 9.8], [x + 0.8, 3.1, 4.4], [x + 1.0, 3.1, 4.4], 28); }
      else { c.position.set(3.1, 0, 4.6); place(F, -0.9, 0, 4.6, 90); F.setFace(t > tc + 0.7 ? 'sob' : 'tearful'); F.pose(ps(idle(t), { rFwd: 62 + Math.abs(Math.sin((t - tc) * 6)) * 12, nod: 12, lean: 6 }, t > tc + 0.7 ? { bob: Math.abs(Math.sin(t * 9)) * 0.05 } : {})); faceCam(cam, lt, hd(F), 90, { dist: 6.4, lens: 36, side: -2.6, up: 0.1 }); } }; },
  // 17 "She gave me a boat."
  //   Blocking: wide on Felix's lawn: a rowboat with a bow drops out of the sky and thuds onto the grass beside him; he leaps sideways (yell). Mrs. Plum waves from behind the fence (smug). Camera: wide from across the road, shake on impact.
  (S, cam) => { const E = lane(S, 4); const F = felix(S, 'happy', [-12.6, 0, -1], 20), P = plum(S, 'smug', [2.4, 0, -1.4], -40); const bt = new THREE.Group(); S.add(bt);
    const hull = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.1, 6.4), std({ color: 0x3a8a8a })); hull.castShadow = true; bt.add(hull); const inn = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.3, 5.8), std({ color: 0x8a5a34 })); inn.position.y = 0.5; bt.add(inn); const st = new THREE.Mesh(new THREE.BoxGeometry(2.66, 0.22, 6.46), std({ color: 0xfbf4e2 })); st.position.y = 0.36; bt.add(st); const bw = bow29(0xd8362e, 1.0); bw.position.set(0, 0.8, 3.0); bt.add(bw); bt.rotation.y = 0.7;
    return (t, dur) => { E.update(t); const land = 0.4; const y = t < land ? 0.55 + 22 * (1 - t / land) : 0.55 + Math.abs(Math.sin((t - land) * 11)) * Math.exp(-(t - land) * 5) * 1.2; bt.position.set(TL29.boat[0], y, TL29.boat[1]); bt.rotation.z = 0.16 + (t > land ? Math.sin((t - land) * 14) * Math.exp(-(t - land) * 4) * 0.2 : 0);
      F.setFace(t > land ? 'yell' : 'happy'); place(F, -12.6 - hn([[land, 0], [land + 0.3, 1.6]], t), t > land ? Math.abs(Math.sin(clamp01((t - land) / 0.4) * Math.PI)) * 1.1 : 0, -1, 20); F.pose(ps(idle(t), anticipate(t, land), t > land ? hit([[land, {}], [land + 0.2, { rUp: 110, lUp: 110, rLeg: 30, lLegOut: 20, lean: -10 }], [land + 0.6, { rUp: 60, lUp: 60 }]], t) : {}));
      P.pose(ps(idle(t, 1, 2), { rUp: 128, rFwd: Math.sin(t * 12) * 14 })); camPath(cam, sm(t, 0, dur), [-5.6, 4.6, 20.5], [-6.2, 4.4, 19], [-10, 3.2, -1], [-10, 3.2, -1], 24); shake(cam, t, land, 1.5); }; },
  // 18 "I don't live near water," I told her.
  //   Blocking: over the picket fence. Felix (left) thumbs back at the boat stranded on his lawn (eyebrow, talking); Mrs. Plum (right) taps her chin, looks at the lawn… and smiles slowly (thinking → sly). Camera: two-shot push; the boat sits behind him.
  (S, cam) => { const E = lane(S, 5); const [F, P] = FENCE(S, 'eyebrow', 'happy');
    return (t, dur) => { E.update(t); F.pose(ps(idle(t), talk(t), hit([[0.1, {}], [0.4, { rUp: 70, rFwd: -30, tilt: -8 }], [dur * 0.6, { rUp: 70, rFwd: -30 }], [dur * 0.8, { rUp: 30, lUp: 30 }]], t), look(lookAt(F, hd(P)))));
      P.setFace(t < dur * 0.35 ? 'happy' : t < dur * 0.7 ? 'thinking' : 'sly'); P.pose(ps(idle(t, 1, 2), hit([[dur * 0.3, {}], [dur * 0.45, { rFwd: 118, rUp: -10, tilt: 8 }], [dur * 0.7, { rFwd: 118, rUp: -10, tilt: -6, turn: 30 }]], t)));
      camPath(cam, sm(t, 0, dur), [0.9, 4.7, 10.6], [0.4, 4.5, 9.6], [0, 3.9, -3], [0, 3.9, -3], 24); }; },
  // 19 "Next morning, I had a lake."
  //   Blocking: morning. The camera rises off the water: Felix's whole lawn is a pond — boat afloat, lily pads, ripples; Felix on his doorstep in the distance rubs his eyes and looks again (bugeyes). Camera: crane up from the surface, wide.
  (S, cam) => { const E = lane(S, 6, 'morning'); const F = felix(S, 'drowsy', [-10.4, 0.3, -10.6], 0);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.6]); E.update(t); const tr = dur * 0.45; F.setFace(t < tr ? 'drowsy' : 'shock'); F.pose(ps(idle(t), t < tr ? { rFwd: 124, lFwd: 124, rUp: -12, lUp: -12, nod: 8 + Math.sin(t * 14) * 2 } : hit([[tr, { rFwd: 124, lFwd: 124 }], [tr + 0.25, { rUp: 40, lUp: 40, lean: 10, nod: -4 }]], t)));
      if (k === 0) camPath(cam, lt, [-7.8, 0.7, 8.4], [-8.2, 5.4, 11.2], [-9.4, 1.0, -3], [-9.6, 2.6, -4.5], 22); else faceCam(cam, lt, hd(F), 0, { dist: 6.2, lens: 36, side: -0.8, up: 0.1 }); }; },
  // 20 "I tried saying no, thank you."
  //   Blocking: over the fence. Mrs. Plum (right) holds out a wrapped gift, beaming; Felix (left) raises both palms, shaking his head with a polite smile, backing off half a step. Camera: two-shot, slow drift; the lake glitters behind him.
  (S, cam) => { const E = lane(S, 6); const [F, P] = FENCE(S, 'fakesmile', 'cheerful'); const g = gift29(S, [0.9, 0.9, 0.9], 0x8a4ad8, 0xf2c430);
    return (t, dur) => { E.update(t); P.pose(ps(idle(t, 1, 2), hit([[0, { rFwd: 40, lFwd: 40 }], [0.3, { rFwd: 80, lFwd: 80, rUp: -16, lUp: -16, lean: 6 }]], t))); const a = pinky(P, 'R'), b = pinky(P, 'L'); g.position.set((a.x + b.x) / 2 - 0.3, a.y - 0.35, (a.z + b.z) / 2);
      F.pose(ps(idle(t), hit([[0.2, {}], [0.5, { rFwd: 74, lFwd: 74, rUp: 18, lUp: 18, lean: -8 }]], t), { turn: Math.sin(t * 7) * 16 })); F.setFace(t > dur * 0.6 ? 'nervous' : 'fakesmile');
      camPath(cam, sm(t, 0, dur), [-0.8, 4.6, 10.6], [-0.2, 4.5, 9.8], [0, 3.8, -3], [0, 3.8, -3], 24); }; },
  // 21 "Refusing a gift sets off a siren."
  //   Blocking: (a) low angle on the GIFT ALARM pole: the red beacon flares and spins; (b) both at the fence, lit red: Felix claps his hands over his ears (terror), Plum just tuts and shakes her head (unimpressed). Camera: (a) tilt up the pole, (b) two-shot with shake.
  (S, cam) => { const E = lane(S, 6); const [F, P] = FENCE(S, 'terror', 'unimpressed');
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.4]); E.update(t); E.siren(t, 1); F.pose(ps(idle(t), { rUp: 96, lUp: 96, rFwd: 30, lFwd: 30, nod: 10, lean: 8, bob: Math.abs(Math.sin(t * 14)) * 0.05 })); P.pose(ps(idle(t, 1, 2), POSES.hips, { turn: Math.sin(t * 5) * 14, nod: 6 }));
      if (k === 0) camPath(cam, lt, [2.4, 1.6, -5.2], [2.0, 2.0, -5.8], [0, 5.6, -11.95], [0, 7.3, -11.95], 30); else { camPath(cam, lt, [0.5, 4.6, 10.2], [0.2, 4.5, 9.8], [0, 3.9, -3], [0, 3.9, -3], 24); rumble(cam, t, 1.2); } }; },
  // 22 "I tried giving something smaller. One candle."
  //   Blocking: Felix (left of the fence) holds up one small lit candle between finger and thumb with a hopeful, sweaty smile; he glances at Plum, back at the candle. Camera: close on Felix past the flame, slow push.
  (S, cam) => { const E = lane(S, 6); const [F, P] = FENCE(S, 'nervous', 'flat'); const c = candle29(S); c.scale.setScalar(1.3);
    return (t, dur) => { E.update(t); F.pose(ps(idle(t), hit([[0, { rFwd: 40 }], [0.3, { rFwd: 94, rUp: 16 }]], t), track([[0.3, { turn: 0 }], [dur * 0.5, { turn: -24 }], [dur * 0.8, { turn: -4 }]], t))); hold(c, F, 'R', [0.1, -0.1, 0.1]); c.userData.flame.scale.set(1 + Math.sin(t * 20) * 0.15, 1.6 + Math.sin(t * 17) * 0.3, 1);
      F.setFace(t > dur * 0.6 ? 'fakesmile' : 'nervous'); P.pose(ps(idle(t, 1, 2), POSES.hips));
      faceCam(cam, sm(t, 0, dur), hd(F), 28, { dist: 7.6, lens: 34, side: -0.4, up: 0.0, look: -0.6 }); }; },
  // 23 "The whole street gasped. A dog fainted."
  //   Blocking: (a) reverse from the lake: three neighbours on the sidewalk clap their hands to their mouths one after another (staggered 0.15 s); (b) a dog on the sidewalk wobbles and tips over sideways, legs in the air. Camera: (a) wide push, (b) low close on the dog, bump on the thud.
  (S, cam) => { const E = lane(S, 6); const A = neighA(S, 'happy', [-10.9, 0, 4.6], 180), Mn = mailman(S, 'happy', [-6.5, 0, 4.6], 180), B = neighB(S, 'happy', [-2.1, 0, 4.9], 180); const d = pup(S, { name: 'dog', col: 0xe8d8b8, spot: 0x8a5a34 }); d.root.position.set(9, 0, 4.6); d.root.rotation.y = -0.6;
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.5]); const tc = dur * 0.5; E.update(t); [[A, 'gasp', 0.1], [Mn, 'appalled', 0.25], [B, 'shock', 0.4]].forEach(([X, f, t0], i) => { X.setFace(t > t0 ? f : 'happy'); X.pose(ps(idle(t, 1, i), anticipate(t, t0), t > t0 ? hit([[t0, {}], [t0 + 0.2, GASP]], t) : {})); });
      if (k === 0) { d.update(t, 'sit'); camPath(cam, lt, [-9.8, 5.0, -11.4], [-9.4, 4.8, -10.8], [-6.5, 4.2, 4.6], [-6.5, 4.2, 4.6], 20); }
      else { const u = t - tc, f = 0.45; d.update(u < f ? t : tc + f, 'sit'); d.root.rotation.z = u < f ? Math.sin(u * 14) * 0.12 * (u / f) : -hn([[f, 0], [f + 0.25, Math.PI / 2]], u); d.root.position.y = u > f ? 0.45 * clamp01((u - f) / 0.2) : 0; camPath(cam, lt, [6.4, 1.7, 12], [6.9, 1.6, 11.2], [9.2, 0.6, 4.6], [10, -0.5, 4.6], 30); shake(cam, u, f + 0.2, 0.6); } }; },
  // 24 "The mayor's office was buried in thank-you cards."
  //   Blocking: the Mayor behind his desk, bent over a card, writing, a tower of cards beside him; cards drift down from above; Felix stands in the doorway side (back 3/4), turning his head across the drifts (whoa). Camera: high wide, slow crane down and in.
  (S, cam) => { const E = mayorOffice(S); const M = mayor(S, 'exhausted', [0, 0, -6.7], 0), F = felix(S, 'whoa', [-3.6, 0, 1.2], 165);
    return (t, dur) => { E.update(t); M.pose(ps(idle(t, 0.5), { lean: 20, nod: 22, rFwd: 52 + Math.sin(t * 13) * 4, rUp: -10 + Math.sin(t * 9) * 5, lFwd: 52 })); F.pose(ps(idle(t), track([[0, { turn: -40, nod: -6 }], [dur * 0.5, { turn: 36, nod: 8 }], [dur, { turn: 8 }]], t)));
      camPath(cam, sm(t, 0, dur), [5.2, 7.6, 4.2], [4.4, 6.4, 3.6], [-0.4, 3.2, -4], [-0.2, 3.3, -4.2], 22); }; },
  // 25 "Whoever can't top a gift becomes mayor."
  //   Blocking: the Mayor looks up from the card (exhausted, talking), pen still in his fist, and points it at his own sash. Felix (reverse) blinks: confused. Camera: (a) front close on the Mayor over the desk, (b) close on Felix.
  (S, cam) => { const E = mayorOffice(S); const M = mayor(S, 'exhausted', [0, 0, -6.7], 0), F = felix(S, 'confused', [-4.6, 0, -0.2], 160); const pn = pen29(S);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.68]); E.update(t); M.pose(ps(idle(t, 0.6), talk(t), hit([[0, { lean: 20, nod: 22, rFwd: 52 }], [0.35, { lean: 8, nod: 0, rFwd: 70, rUp: 10 }], [dur * 0.5, { lean: 8, rFwd: 96, rUp: -30 }]], t))); hold(pn, M, 'R', [0, -0.2, 0.1]); pn.rotation.z = 0.5;
      F.setFace(t > dur * 0.8 ? 'eyebrow' : 'confused'); F.pose(ps(idle(t), { tilt: 8 }, look(lookAt(F, hd(M)), 0.5)));
      if (k === 0) faceCam(cam, lt, headOf(M).toArray(), 0, { dist: 6.6, lens: 36, side: 0.8, up: 0.2 }); else faceCam(cam, lt, hd(F), 160, { dist: 4.8, lens: 36, side: 0.3, up: 0.1, push: 0.4 }); }; },
  // 26 "And the mayor writes every thank-you card in town."
  //   Blocking: (a) the camera slides across the card drifts and sacks to the desk tower; (b) the Mayor holds up his writing hand: it trembles, cramped into a claw (frazzled). Camera: (a) low lateral dolly, (b) medium front.
  (S, cam) => { const E = mayorOffice(S); const M = mayor(S, 'weepy', [0, 0, -6.7], 0), F = felix(S, 'appalled', [-6, 0, 3.6], 150);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.45]); E.update(t); M.setFace(k ? 'frazzled' : 'weepy'); M.pose(ps(idle(t, 0.6), k ? talk(t) : {}, k ? hit([[dur * 0.45, { rFwd: 60 }], [dur * 0.45 + 0.3, { rFwd: 96, rUp: 34, nod: -4 }]], t) : { lean: 16, nod: 16, rFwd: 54 + Math.sin(t * 13) * 4 }, k ? { rUp: Math.sin(t * 34) * 3, rFwd: Math.sin(t * 29) * 3 } : {})); F.pose(ps(idle(t)));
      if (k === 0) camPath(cam, lt, [-6.4, 2.4, 0.2], [2.2, 3.4, 1.2], [-7, 2.0, -7], [2.2, 3.8, -4.6], 26); else camPath(cam, lt, [1.9, 4.9, 1.4], [1.6, 4.9, 0.6], [0.2, 4.6, -6], [0.2, 4.6, -6], 34); }; },
  // 27 "I lost to a fruit basket. Thirty-one years ago."
  //   Blocking: (a) the Mayor half-turns to the gilt portrait behind him — THE BASKET — picture light glowing; push in on the painting; (b) close: he turns back, lip wobbling (tearful). Camera: (a) push to the portrait past his shoulder, (b) close-up.
  (S, cam) => { const E = mayorOffice(S); const M = mayor(S, 'frown', [0, 0, -6.7], 0);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.5]); const tc = dur * 0.5; E.update(t); M.setFace(k ? 'tearful' : 'frown'); M.pose(ps(idle(t, 0.6), talk(t), k ? hit([[tc, { turn: 50 }], [tc + 0.3, { turn: 0, nod: 8 }]], t) : hit([[0, {}], [0.4, { turn: 62, bodyTurn: 24, nod: -12, lUp: 50, lFwd: 20 }]], t)));
      if (k === 0) camPath(cam, lt, [-1.6, 4.9, 0.8], [0.6, 5.4, -2.4], [3.2, 5.4, -8.8], [4.4, 5.8, -8.8], 30); else faceCam(cam, lt, headOf(M).toArray(), 0, { dist: 6.0, lens: 38, side: -0.6, up: 0.1 }); }; },
  // 28 He leaned over the desk. "Please. Lose."
  //   Blocking: profile two-shot across the desk: the Mayor (left of frame, behind the desk) plants both hands and leans far over it toward Felix (right), who leans back (nervous). Then close: puppy eyes, a whisper. Camera: (a) side wide, (b) front close, slow push.
  (S, cam) => { const E = mayorOffice(S); const M = mayor(S, 'weepy', [0, 0, -6.7], 0), F = felix(S, 'nervous', [-1.8, 0, -0.2], 170);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.42]); E.update(t); M.setFace(t > dur * 0.4 ? 'puppyeyes' : 'weepy'); M.pose(ps(idle(t, 0.5), t > dur * 0.5 ? talk(t, 0.7) : {}, hit([[0, { lean: 6, rFwd: 30, lFwd: 30 }], [0.5, { lean: 30, rFwd: 56, lFwd: 56, nod: -20 }]], t)));
      F.pose(ps(idle(t), hit([[0.25, {}], [0.6, { lean: -12, rUp: 24, lUp: 24, nod: 6 }]], t)));
      if (k === 0) camPath(cam, lt, [4.8, 5.8, 3.8], [4.2, 5.5, 3.2], [-0.4, 4.2, -4.6], [-0.4, 4.1, -4.4], 26); else { const h = headOf(M); camPath(cam, lt, [h.x + 1.5, h.y + 0.1, h.z + 5.4], [h.x + 1.3, h.y + 0.1, h.z + 4.6], [h.x, h.y - 0.1, h.z], [h.x, h.y - 0.1, h.z], 40); } }; },
  // 29 "I ran home. Mrs. Plum had been busy."
  //   Blocking: Felix sprints along the sidewalk right-to-left (frazzled), arms pumping, and skids to a stop at his lake, head snapping toward it. Camera: fast lateral track from the road; water glints behind him, the reveal held back.
  (S, cam) => { const E = lane(S, 7, 'day'); const F = felix(S, 'frazzled', [12, 0, 5.2], -90);
    return (t, dur) => { E.update(t); const te = dur * 0.7; const x = lerp(13, -1.5, sm(t, -0.3, te)); place(F, x, 0, 5.2, -90); const run = t < te; F.setFace(run ? 'frazzled' : 'appalled'); F.pose(run ? ps(walk(t, 1.7, 46), { lean: 16 }) : ps(idle(t), hit([[te, { lean: -14, rUp: 40, lUp: 40 }], [te + 0.25, { lean: 0, rUp: 14, lUp: 14, turn: -34 }]], t)));
      camPath(cam, sm(t, 0, dur), [-10.4, 3.4, 7.4], [-9.6, 3.8, 7.0], [x, 4.0, 5.2], [x, 4.2, 5.2], 30); }; },
  // 30 "A lighthouse. In my lake."
  //   Blocking: (a) tilt up a red-and-white striped lighthouse standing in the pond, a gold bow on its roof, lamp turning; (b) reverse close on Felix at the shore (appalled), the beam sweeping across his face. Camera: (a) low tilt-up, (b) front close.
  (S, cam) => { const E = lane(S, 7, 'day'); const F = felix(S, 'appalled', [-9.5, 0, 3.6], 195);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.55]); E.update(t); F.pose(ps(idle(t), { nod: -14 }, hit([[dur * 0.55, {}], [dur * 0.55 + 0.3, { rUp: 34, lUp: 34 }]], t)));
      if (k === 0) camPath(cam, lt, [-11.5, 1.2, 6.8], [-11.8, 1.8, 6.2], [-15.2, 2.5, -5.4], [-15.6, 11.5, -5.4], 24); else faceCam(cam, lt, hd(F), 195, { dist: 6.4, lens: 36, side: 0.7, up: -0.4 }); }; },
  // 31 "And next to the lighthouse…"
  //   Blocking: the camera pans right from the lighthouse's base across the water: ripples spreading from one spot, bubbles — and one red bow gliding along the surface like a shark fin. Felix (foreground, back 3/4) leans toward it. Camera: slow lateral pan, low over the water.
  (S, cam) => { const E = lane(S, 7, 'day'); const F = felix(S, 'suspicious', [-1.5, 0, 3.8], 200); const W = whaleAt(S, -2.75);
    return (t, dur) => { E.update(t); W.update(t, { spout: 0 }); W.root.position.x = WH[0] - 1.6 + sm(t, 0, dur) * 1.6; W.root.position.y = -2.75 + Math.sin(t * 2) * 0.05; F.pose(ps(idle(t), hit([[0.2, {}], [0.7, { lean: 12, nod: 6 }]], t), lookAt(F, [W.root.position.x, 0.5, WH[1]])));
      camPath(cam, sm(t, 0, dur), [-11, 2.6, 9.6], [-5.8, 2.4, 8.4], [-14.5, 1.8, -5], [-4.4, 0.5, -3.6], 30); }; },
  // 32 "a whale."  (also the HOOK)
  //   Blocking: Felix on the sidewalk facing the camera, frozen; behind him the pond erupts — a blue whale with a bow on its head rears out of the water (lighthouse behind at left), spouts, and the spray rains on him. He doesn't turn around. Camera: low on the road, slight push, shake on the breach.
  (S, cam) => { const E = lane(S, 7, 'day'); const F = felix(S, 'blank', [-6.2, 0, 5.2], 8); const W = whaleAt(S, -2.9), sp = splash(S);
    return (t, dur) => { E.update(t); const t0 = 0.12, r = hn([[t0, 0], [t0 + 0.45, 1]], t); W.update(t, { spout: sm(t, t0 + 0.3, t0 + 0.7) * 1.3 }); W.root.position.y = lerp(-2.9, 1.5, r) + Math.sin(t * 2) * 0.05; W.root.rotation.x = -0.34 * r; sp(t, t0, [WH[0], 0.2, WH[1]], 1.3);
      F.setFace(t < t0 + 0.2 ? 'blank' : t < t0 + 1.5 ? 'terror' : 'flat'); F.pose(ps(idle(t, 0.4), anticipate(t, t0 + 0.25), hit([[t0 + 0.2, {}], [t0 + 0.4, { rUp: 40, lUp: 40, bob: -0.12, nod: 6 }], [t0 + 1.5, { rUp: 40, lUp: 40, nod: 6 }], [t0 + 1.8, { rUp: 8, lUp: 8 }]], t)));
      camPath(cam, sm(t, 0, Math.max(dur, 1.2)), [0.8, 2.6, 17.4], [0.4, 2.7, 16.4], [-6, 3.0, -2], [-6, 3.1, -2], 22); shake(cam, t, t0 + 0.1, 1.4); }; },
  // 33 He had a gift tag. "To Felix. Enjoy."
  //   Blocking: close on the whale's flank: a cream gift tag on a red string — "To: Felix — ENJOY!" — swinging; the whale's eye rolls toward the camera and it spouts once, pleased. Camera: push in on the tag.
  (S, cam) => { const E = lane(S, 7, 'day'); const W = whaleAt(S, 1.3, -0.45); W.root.rotation.x = -0.2; const F = felix(S, 'flat', [-4.4, 0, 4.6], 180);
    return (t, dur) => { E.update(t); W.update(t, { spout: 0.7 }); W.tag.rotation.z = Math.sin(t * 3) * 0.12; W.root.updateMatrixWorld(true); const tp = W.tag.localToWorld(new THREE.Vector3(0, -0.3, 0)), c0 = W.tag.localToWorld(new THREE.Vector3(0.4, 0.3, 5.6)), c1 = W.tag.localToWorld(new THREE.Vector3(0.2, 0.1, 3.6));
      F.pose(ps(idle(t), { nod: 6 })); camPath(cam, sm(t, 0, dur), c0.toArray(), c1.toArray(), tp.toArray(), tp.toArray(), 34); }; },
];
