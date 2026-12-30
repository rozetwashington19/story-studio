// Episode 077 — My Statue Is Riding a Monster — lines 2–17: the rule, two proofs, the stakes, Howard, the statue grows, the town gets him ready.
import * as THREE from 'three';
import { idle, walk, run, D, talk, lookAt, anticipate, sitOn, SIT, room77, bread77, breadLoaf77, opener77, bag77, case77, noodle77, cat77, goat77 } from '../../engine/kit.js';
import { PARK, C, CT, mk, howard, parker, town, crowd, sparks, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hn, sml, shake, look, face, hand, hold, hold2, allow, prone, runTo, go, CHEER, HOWARD, PARKER, MAYOR, BAKER, LOPEZ, MAIL, KID1, KID2, townP, P77, R77, far } from './common.js';

const NOS = { small: [null, null, null, null, null, null] };
// everybody round Howard (line 13): four rows, the centre aisle free
export const RING = [[-14.5, 7.5], [-9, 7.5], [9, 7.5], [14.5, 7.5], [-12, 11.8], [-6.6, 11.8], [6.6, 11.8], [12, 11.8], [-13, 20.5], [-7.6, 20.5], [7.6, 20.5], [13, 20.5], [-10.5, 25.2], [-5.2, 25.2], [5.2, 25.2], [10.5, 25.2]];
const HOORAY = (t, s = 0) => ({ rUp: 160 + Math.sin(t * 9 + s) * 9, lUp: 160 - Math.sin(t * 9 + s) * 9, bob: Math.abs(Math.sin(t * 8 + s)) * 0.16 });
const toward = (x, z, tx, tz) => Math.atan2(tx - x, tz - z) / D;

export const SHOTS_A = [
  // 2 — In this town, your statue shows up before you earn it.
  //   Blocking: Pat strides across in front of a marble statue of himself (arms up, huge grin; motion from frame 0), stops, does a double take over his shoulder, then slowly copies the pose.
  //   Camera: 3/4 on the statue, low, slow push; statue left, Pat right, sky above (lens 26).
  (S, cam) => { const E = PARK(S, cam, [-30, 22], { time: 'day', stage: null }); const A = town(S, 3, 'happy', [-41, 0, 30], 117);
    return (t, d) => { E.update(t); const T = d * 0.4; const mv = runTo(A, t, [-41, 0, 30], [-23.5, 0, 24.5], 0, T, { amp: 34 }); if (!mv) { const k = sm(t, T, T + 0.3), up = hn([[d * 0.66, 0], [d * 0.82, 1]], t); place(A, -23.5, 0, 24.5, lerp(107, 25, k)); A.pose(ps(idle(t, 1, 1), anticipate(t, d * 0.66), { turn: -70 * sm(t, T + 0.15, T + 0.4) * (1 - sm(t, d * 0.6, d * 0.72)), rUp: 150 * up, lUp: 150 * up, nod: -6 * up })); }
      face(A, t, [[0, 'happy'], [T + 0.3, 'bugeyes'], [d * 0.78, 'cheese']]); C(cam, t / d, [-16.5, 3.2, 39.5], [-17.5, 3.6, 37.5], [-28.4, 4.6, 21.8], [-28.4, 4.9, 21.8], 24); }; },
  // 3 — Mrs. Lopez got one catching a cat. Next day, a cat fell.
  //   Blocking: (a) her statue: arms out, a marble cat in mid-air above them. (b) the real Mrs. Lopez under the big tree; leaves shake, a ginger cat drops out of it into her arms; she dips with the weight, then beams.
  //   Camera: (a) low 3/4 push on the statue (lens 30); (b) front, slight low angle, tree and sky above (lens 26).
  (S, cam) => { const E = PARK(S, cam, [-24, 6], { time: 'day', stage: null }); const [tx, , tz] = P77.tree; const A = mk(S, LOPEZ, 'lopez', 'whoa', [tx, 0, tz + 6.2], 0); const c = cat77(); c.scale.setScalar(1.3); S.add(c); const lf = sparks(S, 0x7ac85a, 24); allow(S, ['lopez', '*']);
    return (t, d) => { E.update(t); const cut = d * 0.46; if (t < cut) { c.visible = false; C(cam, t / cut, [-21.5, 2.6, 19], [-20.6, 3.0, 17.4], [-17, 6.4, 7], [-17, 6.6, 7], 30); }
      else { const u = t - cut, L = d - cut, T = L * 0.42; c.visible = true; const k = clamp01(u / T), cy = lerp(14.5, 4.0, k * k); const caught = u >= T; const dip = caught ? Math.exp(-(u - T) * 7) * Math.sin((u - T) * 16) : 0; A.pose(ps(idle(t, 1, 1), { rFwd: 72, lFwd: 72, rUp: -8, lUp: -8, nod: caught ? 10 : -30 + 20 * k, bob: -0.35 * Math.max(0, dip + (caught ? Math.exp(-(u - T) * 9) * 0.6 : 0)), lean: caught ? 4 : -6 })); face(A, t, [[0, 'whoa'], [cut + T, 'gasp'], [cut + T + 0.35, 'beam']]);
        if (caught) { hold2(c, A, -0.75, 0.1); c.rotation.set(0, 1.2, 0); c.userData.anim(t, { cling: 0.4 }); } else { c.position.set(tx + 0.2, lerp(14.5, 2.9, k * k), tz + 7.9); c.rotation.set(u * 9, 1, u * 4); c.userData.anim(t, { cling: 1 }); } lf(t, [tx, 12, tz + 4], cut + 0.02, 5, 1.2, 0.5);
        C(cam, u / L, [tx + 3.2, 2.8, tz + 19.5], [tx + 2.6, 3.2, tz + 17.5], [tx, 6.2, tz + 6], [tx, 5.2, tz + 6.2], 26); } }; },
  // 4 — The mailman's showed him wrestling a goat. Tuesday, goat.
  //   Blocking: (a) his statue: a headlock on a marble goat. (b) a farm: the goat gallops left to right along the fence with the mailman hanging on to its neck, flat out behind it like a flag.
  //   Camera: (a) low 3/4 push (lens 30); (b) side-on, tracking with the goat (lens 26).
  (S, cam) => { const E = PARK(S, cam, [10, 6], { time: 'day', stage: null, farm: true }); const [fx] = P77.farm; const A = mk(S, MAIL, 'mail', 'yell', [fx - 20, 0, 3], 90); const g = goat77(); g.scale.setScalar(1.25); S.add(g); const ds = sparks(S, 0xd8c8a0, 20); allow(S, ['mail', '*']);
    return (t, d) => { E.update(t); const cut = d * 0.56; if (t < cut) { E.focus(10, 6); g.visible = false; A.root.visible = false; C(cam, t / cut, [21.5, 2.6, 19], [20.6, 3.0, 17.4], [17, 5.6, 7.4], [17, 5.8, 7.4], 30); }
      else { const u = t - cut; E.focus(fx, 2); g.visible = A.root.visible = true; const gx = fx - 12 + u * 15; g.position.set(gx, 0, 3); g.rotation.y = 90 * D; g.userData.anim(t, { run: 20 }); prone(A, 1); place(A, gx - 6.4, 2.3 + Math.sin(t * 20) * 0.35, 3, 90); A.pose({ rUp: 172, lUp: 172, rLeg: Math.sin(t * 14) * 30, lLeg: -Math.sin(t * 14) * 30, nod: -40 }); face(A, t, [[0, 'yell'], [cut + 0.7, 'determined']]); ds(t, [gx - 2, 0.4, 3], cut + 0.05, 6, 0.7, 0.5); ds(t, [gx + 4, 0.4, 3], cut + 0.5, 6, 0.7, 0.5);
        CT(cam, [gx + 1.5, 2.8, 20], [gx - 2.2, 2.6, 3], 26); } }; },
  // 5 — Nobody knows who carves them. And nobody lets their statue down.
  //   Blocking: (a) the whole park from above: a dozen people strolling round the plaza, the big plinth in the middle still EMPTY; tiny in the foreground, an old lady knits on a bench. (b) her: Mrs. Parker, knitting, a small smile; in the bag beside her, between the yarn — a chisel.
  //   Camera: (a) high wide, craning down (lens 22, lots of sky); (b) close, slow push, the bag on the right (lens 34).
  (S, cam) => { const E = PARK(S, cam, [0, 8], { time: 'day', stage: null }); const [bx, , bz] = P77.bench; const P = parker(S, 'happy', [bx - 0.6, 0.27, bz + 0.15], 0); const bag = bag77(); bag.position.set(bx + 1.6, 1.5, bz + 0.1); bag.rotation.y = -0.3; S.add(bag); const kn = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.7, 0.08), new THREE.MeshStandardMaterial({ color: 0xf2c030, roughness: 1 })); S.add(kn); allow(S, ['parker', '*']);
    const W = crowd(S, 12, (i) => [0, 0, 0], 'happy', 4); const ph = W.map((_, i) => [i / 12 * 6.283 + (i % 3) * 0.3, 15 + (i % 3) * 2.6, i % 2 ? 1 : -1]);
    return (t, d) => { E.update(t); const cut = d * 0.52; W.forEach((A, i) => { const [a0, r, dir] = ph[i]; const a = a0 + dir * t * 0.11; place(A, Math.cos(a) * r, 0, Math.sin(a) * r * 0.8 + 1, (dir > 0 ? -a / D : 180 - a / D)); A.pose(ps(walk(t + i, 1, 30), i % 4 === 0 ? { rUp: 140, turn: 30 } : {})); });
      const kk = Math.sin(t * 9); P.pose(ps(idle(t, 1, 2), SIT, { rFwd: 52 + kk * 6, lFwd: 52 - kk * 6, rUp: -14, lUp: -14, nod: 16 - 14 * sm(t, cut + 0.5, cut + 0.9), turn: 22 * sm(t, cut + 0.5, cut + 0.9) })); hold2(kn, P, -0.15, 0.25); face(P, t, [[0, 'happy'], [cut + 0.7, 'smug']]);
      if (t < cut) C(cam, t / cut, [-5, 15, 46], [-7, 9.5, 37], [0, 4, 2], [-1, 3.5, 4], 22); else C(cam, (t - cut) / (d - cut), [bx + 2.2, 3.6, bz + 8.6], [bx + 1.6, 3.5, bz + 7.2], [bx - 0.1, 3.3, bz], [bx, 3.3, bz], 32); }; },
  // 6 — I'm Howard. I'm an accountant.
  //   Blocking: his office, everything at right angles. Howard taps a calculator with one finger, looks up at us, pushes his glasses up.
  //   Camera: slow push over the desk (lens 30).
  (S, cam) => { const E = room77(S, 'office'); S.userData.creep = 0; const A = howard(S, 'classic', [0, 0.2, -3.6], 0); allow(S, ['howard', '*']);
    return (t, d) => { E.update(t); const up = sm(t, d * 0.3, d * 0.45), gl = hn([[d * 0.55, 0], [d * 0.7, 1], [d * 0.85, 1], [d, 0]], t); A.pose(ps(idle(t, 1, 1), SIT, { rFwd: 58 + (1 - up) * Math.abs(Math.sin(t * 12)) * 8, rUp: -6, lFwd: 30 + gl * 92, lUp: -18 * gl, nod: 22 * (1 - up), lean: 6 })); face(A, t, [[0, 'classic'], [d * 0.45, 'happy']]);
      C(cam, t / d, [2.6, 5.0, 7.2], [1.3, 4.7, 4.9], [0, 4.4, -3.4], [0, 4.5, -3.4], 30); }; },
  // 7 — The bravest thing I ever did was order the spicy one.
  //   Blocking: same desk, a cup of SPICY x9 noodles. He takes one careful bite; a beat; his whole head goes red, steam shoots out of both ears, he fans his mouth.
  //   Camera: close, pushing in on the face (lens 36).
  (S, cam) => { const E = room77(S, 'office'); S.userData.creep = 0; const A = howard(S, 'happy', [0, 0.2, -3.6], 0); const n = noodle77(); n.position.set(-0.2, 2.9, -1.5); S.add(n); const st = sparks(S, 0xffffff, 26); allow(S, ['howard', '*']); const hm = A.headMesh.material, c0 = hm.color.clone(), red = new THREE.Color(1, 0.42, 0.36);
    return (t, d) => { E.update(t); n.userData.steam(t, 1); const bite = hn([[d * 0.12, 0], [d * 0.3, 1], [d * 0.42, 0]], t), T = d * 0.56, hot = sm(t, T, T + 0.25); hm.color.copy(c0).lerp(red, hot); A.pose(ps(idle(t, 1, 1), SIT, { rFwd: 50 + bite * 70, rUp: -10 * bite, lFwd: hot ? 110 : 30, lUp: hot ? -10 + Math.sin(t * 26) * 22 : 0, nod: 8 * bite - 10 * hot, lean: 4 - 10 * hot, bob: hot * Math.abs(Math.sin(t * 18)) * 0.08 })); face(A, t, [[0, 'happy'], [d * 0.3, 'classic'], [d * 0.46, 'blank'], [T, 'terror']]);
      st(t, [-1.0, 5.0, -3.6], T + 0.1, 7, 0.8, 0.5); st(t, [1.0, 5.0, -3.6], T + 0.14, 7, 0.8, 0.5); st(t, [-1.0, 5.0, -3.6], T + 0.7, 7, 0.8, 0.5); st(t, [1.0, 5.0, -3.6], T + 0.74, 7, 0.8, 0.5);
      C(cam, t / d, [1.0, 5.0, 4.4], [0.5, 4.95, 2.9], [0, 4.7, -3.5], [0, 4.8, -3.5], 36); if (t > T) shake(cam, t, T, 0.5, 0.5); }; },
  // 8 — Then, on Monday, there I was. In marble. Screaming.
  //   Blocking: (a) Howard walks up the path toward us with his briefcase, glances up, stops dead; the briefcase drops. (b) over his shoulder, low: on the big plinth a rough block of marble — and on top of it Howard himself, in marble, arms up, screaming.
  //   Camera: (a) in front of him, tracking back, tilting to his face (lens 30); (b) low behind him, tilting up the statue against the sky (lens 22).
  (S, cam) => { const E = PARK(S, cam, [0, 10], { time: 'day', stage: 0 }); const A = howard(S, 'happy', [1.5, 0, 30], 180); const cs = case77(); S.add(cs);
    return (t, d) => { E.update(t); const cut = d * 0.42, T = cut * 0.62; const mv = runTo(A, t, [1.5, 0, 27], [1.5, 0, 17], 0, T, { amp: 30, e: 0.6 }); const dz = A.root.position.z; if (!mv) A.pose(ps(idle(t, 1, 1), { nod: -30 * sm(t, T, T + 0.15), lean: -6 * sm(t, T, T + 0.2), rUp: 14, lUp: 14 })); else A.pose(ps(walk(t, 1.3, 30), { nod: -24 * sm(t, T * 0.5, T) })); face(A, t, [[0, 'happy'], [T * 0.7, 'eyebrow'], [T + 0.08, 'stunned']]);
      const drop = t - (T + 0.1); if (drop < 0) { hold(cs, A, 'R', 0, 0, 0); cs.rotation.set(0, 1.57, 0); } else { const y = Math.max(0.62, 2.0 - drop * drop * 30); cs.position.set(2.75, y, dz); cs.rotation.set(0, 1.57, y > 0.63 ? drop * 3 : 1.45); }
      E.key(3.5, 6, dz - 8, 0.8, 0, 0xfff0e0, 26); if (t < cut) C(cam, t / cut, [3.2, 4.2, 12.5], [2.6, 4.6, 9.6], [1.5, 4.5, dz], [1.5, 4.7, dz], 30); else C(cam, (t - cut) / (d - cut), [5.4, 1.8, 31], [4.4, 2.4, 27.5], [0.5, 9, -2], [0, 16.5, -4], 22); }; },
  // 9 — I was riding something huge. But it wasn't finished.
  //   Blocking: the whole statue against the sky; Howard a small figure at its foot, craning up; three neighbours wander in from the sides and look from him to it and back.
  //   Camera: very low and far back, drifting sideways — scale shot (lens 20, the sky is half the frame).
  (S, cam) => { const E = PARK(S, cam, [0, 8], { time: 'day', stage: 0 }); const A = howard(S, 'stunned', [1.5, 0, 14], 180); const W = [town(S, 6, 'ooh', [-14, 0, 16], 0), town(S, 9, 'whoa', [13, 0, 13], 0), town(S, 11, 'eyebrow', [-8, 0, 21], 0)]; const from = [[-30, 18], [28, 14], [-22, 30]], to = [[-7, 13], [8.5, 12], [-5, 19.5]];
    return (t, d) => { E.update(t); A.pose(ps(idle(t, 1, 1), { nod: -34, lean: -8, rUp: 20 + 30 * sm(t, d * 0.5, d * 0.7), lUp: 20 + 30 * sm(t, d * 0.5, d * 0.7) })); face(A, t, [[0, 'stunned'], [d * 0.55, 'appalled']]);
      W.forEach((B, i) => { const t1 = d * (0.5 + i * 0.12); const mv = runTo(B, t, [from[i][0], 0, from[i][1]], [to[i][0], 0, to[i][1]], i * 0.2, t1, { amp: 30 }); if (!mv && t >= t1) { place(B, to[i][0], 0, to[i][1], toward(to[i][0], to[i][1], 0, -6)); B.pose(ps(idle(t, 1, i), { nod: -26, rFwd: i === 1 ? 80 : 0, rUp: i === 1 ? 30 : 0 })); } });
      C(cam, t / d, [-7, 1.4, 34], [-4.5, 2.2, 29], [0, 10, -5], [0, 10.6, -5], 20); }; },
  // 10 — Just a rough block, with one clawed foot.
  //   Blocking: one enormous marble paw sticks out of the block. Howard has climbed onto the plinth; he crouches, pokes a claw with one finger — and snatches the hand back.
  //   Camera: on the plinth, the paw big in the foreground, Howard's face beyond it (lens 30).
  (S, cam) => { const E = PARK(S, cam, [2, 4], { time: 'day', stage: 0 }); const A = howard(S, 'suspicious', [-0.4, 3, 1.6], 122); allow(S, ['howard', '*']);
    return (t, d) => { E.update(t); const T = d * 0.55, r = hn([[d * 0.2, 0], [T, 1], [T + 0.16, -0.25], [T + 0.5, -0.1]], t); A.pose(ps(idle(t, 1, 1), anticipate(t, d * 0.2), { rFwd: 20 + 50 * Math.max(0, r), rUp: -8, lean: 14 + 26 * Math.max(0, r) - 20 * Math.max(0, -r), bob: -0.5 * Math.max(0, r), nod: 8, lFwd: r < 0 ? 60 : 0, lUp: r < 0 ? 30 : 4, rLeg: 10 * Math.max(0, r) })); face(A, t, [[0, 'suspicious'], [T + 0.03, 'wince'], [T + 0.5, 'nervous']]);
      C(cam, t / d, [11, 5.4, 7.4], [9.8, 5.1, 6.4], [2.2, 4.6, 0.4], [2.0, 4.6, 0.6], 30); }; },
  // 11 — Tuesday, somebody carved a tail.
  //   Blocking: the block has grown a tail: it curls round the side to the front, fat as a tree trunk, with a tuft. Howard, in the foreground with his back half to us, measures it with his hands like a fisherman, then lets them drop.
  //   Camera: from the east, over his shoulder, pushing in toward the tail (lens 28).
  (S, cam) => { const E = PARK(S, cam, [6, 0], { time: 'day', stage: 1 }); const A = howard(S, 'appalled', [16.5, 0, -0.4], -116);
    return (t, d) => { E.update(t); const m = hn([[d * 0.15, 0], [d * 0.4, 1], [d * 0.7, 1], [d * 0.9, 0]], t); A.pose(ps(idle(t, 1, 1), { rUp: 20 + 62 * m, lUp: 20 + 62 * m, rFwd: 30 * m, lFwd: 30 * m, nod: -22, turn: -10 + 20 * sm(t, d * 0.5, d * 0.8) })); face(A, t, [[0, 'appalled'], [d * 0.7, 'frazzled']]);
      C(cam, t / d, [27, 4.8, -1.5], [25, 5.4, -2.2], [9.4, 7.0, -3.4], [9.2, 7.2, -3.6], 26); }; },
  // 12 — Wednesday, teeth. I stopped counting at ninety.
  //   Blocking: (a) the block has a head now: jaws wide open, two rows of marble teeth; we slide along them. (b) seen from the jaws: Howard below, counting with a stabbing finger, lips moving — then his arm drops and he just stares.
  //   Camera: (a) close pan along the teeth (lens 34); (b) high angle from the mouth down onto him (lens 30).
  (S, cam) => { const E = PARK(S, cam, [0, 4], { time: 'day', stage: 2 }); const A = howard(S, 'determined', [0.4, 0, 13], 180);
    return (t, d) => { E.update(t); const cut = d * 0.42; const give = sm(t, d * 0.8, d * 0.9); A.pose(ps(idle(t, 1, 1), talk(t, 1 - give), { rFwd: (118 + Math.sin(t * 14) * 7) * (1 - give), rUp: (14 + Math.sin(t * 5) * 12) * (1 - give), nod: -30, lean: -4 })); face(A, t, [[0, 'determined'], [d * 0.8, 'blank']]);
      if (t < cut) C(cam, t / cut, [-5.2, 9.6, 14], [4.2, 9.6, 14], [-2, 8.9, 4.5], [2, 8.9, 4.5], 34); else { E.key(1.5, 8, 7.5, 0.7, 0, 0xfff0e0, 22); C(cam, (t - cut) / (d - cut), [2.6, 10.4, 6.9], [2.2, 10.1, 7.4], [0.4, 4.5, 13], [0.4, 4.7, 13], 30); } }; },
  // 13 — So the whole town got me ready.
  //   Blocking: golden hour, bunting up. Sixteen neighbours close in on Howard from all sides (staggered), cheering; two pat him on the shoulders; he stands stiff as a ruler in the middle. The toothy statue looms behind.
  //   Camera: high wide craning down toward him (lens 22) — crowd scale shot.
  (S, cam) => { const E = PARK(S, cam, [0, 10], { time: 'golden', stage: 2, bunting: true }); const A = howard(S, 'nervous', [0, 0, 14.5], 0); const W = crowd(S, 16, (i) => [RING[i][0] * 1.9, RING[i][1] + (RING[i][1] - 14.5) * 0.9, 0], 'cheerful', 1);
    return (t, d) => { E.update(t); W.forEach((B, i) => { const [x, z] = RING[i], t0 = 0.05 + (i % 5) * 0.09, t1 = t0 + d * 0.36; const ry = toward(x, z, 0, 14.5); const mv = runTo(B, t, [x * 1.9, 0, z + (z - 14.5) * 0.9], [x, 0, z], t0, t1, { amp: 36 }); if (!mv) { place(B, t < t0 ? x * 1.9 : x, 0, t < t0 ? z + (z - 14.5) * 0.9 : z, ry); B.pose(ps(idle(t, 1, i), t >= t1 ? HOORAY(t, i) : {})); } face(B, t, [[0, 'cheerful'], [t1, ['cheese', 'beam', 'gleeful', 'happy'][i % 4]]]); });
      A.pose(ps(idle(t, 1, 1), { rUp: 2, lUp: 2, turn: Math.sin(t * 3) * 34, bob: Math.abs(Math.sin(t * 9)) * 0.03 })); face(A, t, [[0, 'nervous'], [d * 0.6, 'frazzled']]);
      C(cam, t / d, [1.5, 13, 46], [0.6, 7.6, 37], [0, 6, 4], [0, 5.4, 8], 22); }; },
  // 14 — The baker made me a helmet, out of bread.
  //   Blocking: two-shot. The baker, beaming, lowers a round loaf onto Howard's head like a crown and gives it a pat; crumbs. Howard does not move a muscle.
  //   Camera: front two-shot, slow push; the statue soft behind (lens 26).
  (S, cam) => { const E = PARK(S, cam, [0, 14], { time: 'golden', stage: 2, bunting: true }); const A = howard(S, 'flat', [2.5, 0, 14.2], -62), B = mk(S, BAKER, 'baker', 'beam', [-2.5, 0, 14], 62); const lf = breadLoaf77(); S.add(lf); const hm = bread77(A); hm.visible = false; const cr = sparks(S, 0xe8c078, 16); allow(S, ['baker', 'howard']);
    return (t, d) => { E.update(t); const T = d * 0.48, k = sm(t, d * 0.1, T); const on = t >= T; hm.visible = on; lf.visible = !on; const pat = on ? Math.max(0, Math.sin((t - T) * 10)) * Math.exp(-(t - T) * 2) : 0; B.pose(ps(idle(t, 1, 2), on ? { rFwd: 96 - pat * 14, rUp: 4, lFwd: 20, lean: 8 } : { rFwd: 60 + 44 * k, lFwd: 60 + 44 * k, rUp: -10, lUp: -10, lean: 10 * k }, look(lookAt(B, hd(A)), 0.5))); if (!on) { hold2(lf, B, 0.2 + k * 0.5, 0.2); const hp = hd(A, 0.2); lf.position.x = lerp(lf.position.x, hp[0], k * k); lf.position.y = lerp(lf.position.y, hp[1] + 0.9 * (1 - k), k); lf.position.z = lerp(lf.position.z, hp[2], k * k); }
      A.pose(ps(idle(t, 0.6, 1), { bob: -pat * 0.12, nod: pat * 6 })); face(A, t, [[0, 'flat'], [T + 0.3, 'unimpressed']]); face(B, t, [[0, 'beam'], [T, 'cheese']]); cr(t, hd(A, 0.9), T + 0.02, 4, 0.6, 0.3);
      C(cam, t / d, [0.9, 5.0, 26.5], [1.2, 5.0, 24.2], [0.2, 4.7, 14], [0.4, 4.8, 14], 26); }; },
  // 15 — The mayor gave me his sword. It was a letter opener.
  //   Blocking: (a) the mayor bows and presents something on both palms with enormous ceremony; Howard (bread on his head) takes it. (b) close: Howard holds it up beside his face. It is four inches long. He looks at it, then at us.
  //   Camera: (a) two-shot from the other side, low (lens 26); (b) close 3/4 on Howard and the tiny blade (lens 36).
  (S, cam) => { const E = PARK(S, cam, [0, 14], { time: 'golden', stage: 2, bunting: true }); const A = howard(S, 'unimpressed', [-2.5, 0, 14.2], 62), B = mk(S, MAYOR, 'mayor', 'proud', [2.6, 0, 14], -62, 1.05); bread77(A); const op = opener77(); op.scale.setScalar(1.2); S.add(op); allow(S, ['mayor', 'howard']);
    return (t, d) => { E.update(t); const cut = d * 0.5, give = sm(t, cut * 0.25, cut * 0.75); if (t < cut) { B.pose(ps(idle(t, 1, 2), { rFwd: 70 * give, lFwd: 70 * give, rUp: -14, lUp: -14, lean: 20 * give, nod: 14 * give })); A.pose(ps(idle(t, 1, 1), { rFwd: 60 * sm(t, cut * 0.6, cut * 0.95), nod: 10 })); hold2(op, B, 0.2, 0); op.rotation.set(0, 0, 1.3); face(A, t, [[0, 'unimpressed'], [cut * 0.7, 'eyebrow']]);
        C(cam, t / cut, [-0.6, 3.2, 25.5], [-0.2, 3.6, 23.6], [0.2, 4.4, 14], [0.2, 4.5, 14], 26); }
      else { const u = (t - cut) / (d - cut); B.root.visible = false; place(A, -2.5, 0, 14.2, 14); E.key(0, 6, 21, 0.7, 0, 0xffe2c0, 22); const lk = sm(u, 0.55, 0.7); A.pose(ps(idle(t, 1, 1), { rFwd: 104, rUp: 34, turn: -30 * (1 - lk), nod: 2 })); hold(op, A, 'R', 0.2, 0, 0.1); op.rotation.set(0, 0, 0.1); face(A, t, [[0, 'eyebrow'], [cut + (d - cut) * 0.6, 'flat']]);
        C(cam, u, [-2.6, 4.9, 23.6], [-2.8, 4.9, 22.6], [-3.1, 4.55, 14.4], [-3.1, 4.6, 14.4], 32); } }; },
  // 16 — The kids sold tickets. "Front row, five dollars!"
  //   Blocking: a ticket stand by the path. One kid on a box shouts through a cupped hand and waves a fan of tickets; the other counts the cash box, smug. First in the queue: Mrs. Parker, handing over five dollars, delighted.
  //   Camera: 3/4 on the stand, slow push (lens 28).
  (S, cam) => { const E = PARK(S, cam, [-15, 24], { time: 'golden', stage: 2, bunting: true, tickets: true }); const [sx, , sz] = P77.tix; const f = [Math.sin(20 * D), Math.cos(20 * D)], r = [f[1], -f[0]]; const at = (a, b, y = 0) => [sx + r[0] * a + f[0] * b, y, sz + r[1] * a + f[1] * b];
    const K1 = mk(S, KID1, 'kid1', 'yell', at(-0.9, -1.7, 1.3), 20, 0.7), K2 = mk(S, KID2, 'kid2', 'smug', at(1.4, -1.7, 1.3), 20, 0.68); const P = parker(S, 'cheerful', at(3.4, 2.6), 250); const Q = [town(S, 7, 'eager', at(9, 2.8), 262), town(S, 12, 'happy', at(13.4, 3.2), 262)]; allow(S, ['kid1', '*'], ['kid2', '*']);
    const tk = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.5, 0.04), new THREE.MeshStandardMaterial({ color: 0xffe27a })); S.add(tk); const bill = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.34, 0.03), new THREE.MeshStandardMaterial({ color: 0x7ac87a })); S.add(bill);
    return (t, d) => { E.update(t); K1.pose(ps(idle(t, 1, 1), talk(t), { lFwd: 118, lUp: 26, rUp: 140 + Math.sin(t * 10) * 16, bob: Math.abs(Math.sin(t * 8)) * 0.1 })); hold(tk, K1, 'R', 0.2); K2.pose(ps(idle(t, 1, 2), { rFwd: 50 + Math.sin(t * 7) * 8, lFwd: 46, nod: 24 })); face(K2, t, [[0, 'smug'], [d * 0.6, 'cheese']]);
      const g = hn([[d * 0.2, 0], [d * 0.45, 1]], t); P.pose(ps(idle(t, 1, 3), { rFwd: 30 + 60 * g, rUp: 6, nod: -6 }, look(lookAt(P, hd(K1)), 0.5))); hold(bill, P, 'R', 0.1); Q.forEach((B, i) => B.pose(ps(idle(t, 1, i + 4), { rUp: i ? 0 : 130 + Math.sin(t * 9) * 12, turn: -20 })));
      const c0 = at(-1.5, 13.5, 4.0), c1 = at(-1.0, 11.8, 4.0), lk = at(1.2, 0, 4.3); C(cam, t / d, c0, c1, lk, lk, 26); }; },
  // 17 — Statues always get finished on Thursday night.
  //   Blocking: dusk. (a) Howard, small, bread helmet on, letter opener in his fist, stands in the statue's long shadow; the toothy silhouette towers against the sunset. (b) his face, lit orange by the low sun: a swallow, then his jaw sets.
  //   Camera: (a) low behind him, looking up into the sun — silhouette + shadow shot (lens 22); (b) close from the front (lens 36).
  (S, cam) => { const E = PARK(S, cam, [0, 10], { time: 'dusk', stage: 2 }); const A = howard(S, 'nervous', [0.6, 0, 17], 180); bread77(A); const op = opener77(); S.add(op);
    return (t, d) => { E.update(t); const cut = d * 0.5; A.pose(ps(idle(t, 1, 1), { rFwd: 24, rUp: 10, nod: -26, lean: -3, bob: -0.08 * hn([[cut + 0.3, 0], [cut + 0.5, 1], [cut + 0.8, 0]], t) })); hold(op, A, 'R', 0.2); face(A, t, [[0, 'nervous'], [cut + (d - cut) * 0.62, 'determined']]);
      if (t < cut) C(cam, t / cut, [4.4, 1.3, 30], [3.4, 1.7, 27.5], [0.3, 10.5, -5], [0.3, 11, -5], 22); else { E.key(1.5, 6, 11, 0.5, 0, 0xffb070, 20); C(cam, (t - cut) / (d - cut), [2.0, 4.6, 10.6], [1.6, 4.7, 11.6], [0.6, 4.75, 17], [0.6, 4.8, 17], 36); } }; },
];
