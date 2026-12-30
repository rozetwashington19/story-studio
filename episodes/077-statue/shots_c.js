// Episode 077 — My Statue Is Riding a Monster — lines 36–52: Leonard clears his throat, the pose, the school run, and one more statue.
import * as THREE from 'three';
import { idle, walk, run, D, talk, lookAt, anticipate, sitOn, SIT, bread77, breadLoaf77, bag77, chisel77, mallet77, crow77, raw77, label55 } from '../../engine/kit.js';
import { PARK, C, CT, mk, howard, parker, town, crowd, sparks, leo, setL, onL, ride, RIDE, HP, LS, KNEES, shade, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hn, sml, shake, look, face, hand, hold, hold2, allow, flash, runTo, go, CHEER, HOWARD, HOWARD_N, PARKER, KID1, KID2, kidP, P77, far } from './common.js';

const HW = [30, 0, 14];                  // Howard, under Leonard's nose
const LH = [31, 13.4, -2];               // Leonard's head (standing at P77.leo)
const FRI = (S, cam, O, o = {}) => { const E = PARK(S, cam, O, { time: 'morning', stage: 4, ...o }); E.bushes.forEach(b => { b.visible = false; }); return E; };
const toward = (x, z, tx, tz) => Math.atan2(tx - x, tz - z) / D;
const AUD = [[-2, 31], [3, 33], [8, 30.5], [13, 33], [18, 31], [23, 33.5], [28, 31], [33, 33], [38, 30.5], [-7, 33], [0.5, 37], [10.5, 37], [20.5, 37.5], [30.5, 37], [41, 34.5], [-5, 28]];   // the town, watching from the south

export const SHOTS_C = [
  // 36 — Then it cleared its throat. [pause]
  //   Blocking: the huge face. One paw comes up to the mouth; a small, polite cough; the eyes drop to Howard.
  //   Camera: close 3/4, slightly below (lens 32).
  (S, cam) => { const E = FRI(S, cam, [28, 6]); const B = leo(S, P77.leo, 0);
    return (t, d) => { E.update(t); const p = hn([[0.05, 0], [d * 0.4, 1], [d * 0.8, 1], [d, 0.6]], t), co = Math.max(0, Math.sin((t - d * 0.45) * 14)) * (t > d * 0.45 && t < d * 0.9 ? 1 : 0); B.userData.anim(t, { paw: p * 0.8, jaw: 0.08 + co * 0.2, headPitch: 6 + co * 4, headYaw: -52 * (1 - sm(t, 0, d * 0.35)), brow: -0.5, browUp: 0.6, look: [-0.2, -0.7] });
      C(cam, t / d, [15.5, 10, 24], [16.5, 10.4, 22.5], [30.6, 12.6, 0], [30.6, 12.8, 0], 24); if (co > 0.5) shake(cam, t, d * 0.45, 0.4, 0.4); }; },
  // 37 — "Excuse me. Is this where I'm supposed to be?"
  //   Blocking: (a) Leonard bows his whole front end down toward the little man, eyebrows up, and asks — jaw flapping politely. (b) Howard, from under the chin: the scream dies; he blinks.
  //   Camera: (a) low side two-shot, Howard small in the corner (lens 24); (b) close on Howard (lens 34).
  (S, cam) => { const E = FRI(S, cam, [28, 6]); const B = leo(S, P77.leo, 0); const A = howard(S, 'terror', HW, 180);
    return (t, d) => { E.update(t); const cut = d * 0.6, bow = sm(t, 0, 0.5); B.rotation.x = 0.1 * bow; B.userData.anim(t, { talk: 1, headPitch: 22 * bow, brow: -0.7, browUp: 0.8, look: [-0.1, -0.8], headTilt: 6 * Math.sin(t * 2) });
      A.pose(ps(idle(t, 0.6, 1), KNEES(t, 1 - sm(t, cut, d)), { nod: -36, lean: -6, rUp: 10, lUp: 10 })); face(A, t, [[0, 'terror'], [cut + 0.15, 'stunned'], [d * 0.9, 'blank']]);
      if (t < cut) C(cam, t / cut, [44, 2.2, 29], [42.5, 2.6, 27.5], [30.2, 8.5, 7], [30.2, 8.8, 7], 24); else { E.key(31, 6, 8, 0.7, 0, 0xfff0e0, 20); C(cam, (t - cut) / (d - cut), [30.9, 5.6, 7.6], [30.8, 5.5, 8.4], [30, 4.7, 14], [30, 4.7, 14], 34); } }; },
  // 38 — "A crow told me about the statue. I walked three days."
  //   Blocking: (a) a crow flaps down and lands on Leonard's horn; his eyes roll up to it — that's the one. (b) he holds up one enormous sore paw and wiggles it.
  //   Camera: (a) close on the face and the horn (lens 32); (b) low wide from Howard's side, the paw coming over us (lens 20).
  (S, cam) => { const E = FRI(S, cam, [28, 6]); const B = leo(S, P77.leo, 0); const A = howard(S, 'blank', HW, 180); const cw = crow77(2.2); S.add(cw);
    return (t, d) => { E.update(t); const cut = d * 0.5, ln = sm(t, 0, cut * 0.55); B.rotation.x = 0.1; B.userData.anim(t, { talk: 1, headPitch: 18 - 8 * ln, brow: -0.6, browUp: 0.6, look: t < cut ? [0.8 * ln, 0.9 * ln] : [-0.1, -0.7], paw: t < cut ? 0 : 0.9 * hn([[cut, 0], [cut + 0.5, 1]], t) + (t > cut + 0.5 ? Math.sin(t * 9) * 0.08 : 0) });
      const hp = onL(B, [3.25, 3.25, 0.2], true); const from = [hp[0] + 16, hp[1] + 9, hp[2] + 6]; cw.position.set(...lerp3(from, hp, ln)); cw.rotation.y = -1.9; cw.userData.anim(t, ln < 1 ? 1 : 0);
      A.pose(ps(idle(t, 1, 1), { nod: -34, lean: -4, turn: 10 * Math.sin(t * 1.5) })); face(A, t, [[0, 'blank'], [cut, 'eyebrow']]);
      if (t < cut) C(cam, t / cut, [15, 13, 24], [16.5, 13.4, 22], [32, 15.5, -1], [32.4, 15.8, -1], 24); else C(cam, (t - cut) / (d - cut), [24.5, 1.4, 25], [25.5, 1.8, 23.5], [33, 9, 2], [33.4, 9.4, 2], 20); }; },
  // 39 — "I don't even chase people. I just couldn't let it down."
  //   Blocking: (a) Leonard, shy: eyes on the ground, then sideways to the statue; a huge sigh lifts Howard's hair. (b) Howard: the fear goes; he almost smiles.
  //   Camera: (a) close on the face, pushing (lens 36); (b) close on Howard from under the chin (lens 36).
  (S, cam) => { const E = FRI(S, cam, [28, 6]); const B = leo(S, P77.leo, 0); const A = howard(S, 'eyebrow', HW, 180);
    return (t, d) => { E.update(t); const cut = d * 0.6, sd = sm(t, cut * 0.45, cut * 0.8); B.rotation.x = 0.1; B.userData.anim(t, { talk: 1, headPitch: 20 - 6 * sd, headYaw: -30 * sd, brow: -1, browUp: 0.4, look: [-0.9 * sd, -0.9 * (1 - sd)], headTilt: -5 });
      A.pose(ps(idle(t, 1, 1), { nod: -32, lean: -2, tilt: 6 * sm(t, cut, d) })); face(A, t, [[0, 'eyebrow'], [cut + 0.2, 'worried'], [cut + (d - cut) * 0.6, 'happy']]);
      if (t < cut) C(cam, t / cut, [15.5, 11.5, 24], [17.5, 12, 21], [30.6, 13.2, 1], [30.4, 13.2, 1], 26); else { E.key(31, 6, 8, 0.7, 0, 0xfff0e0, 20); C(cam, (t - cut) / (d - cut), [29.2, 5.4, 7.8], [29.3, 5.3, 8.6], [30, 4.7, 14], [30, 4.7, 14], 36); } }; },
  // 40 — He looked at me. We both looked at the statue.
  //   Blocking: wide. Left: the marble monster with marble Howard on top, mid-scream. Right: the real monster, head down to the real Howard. A beat — then first Howard's head, then Leonard's, turns slowly to the statue.
  //   Camera: low wide from the south, drifting left (lens 18) — both monsters against the morning sky.
  (S, cam) => { const E = FRI(S, cam, [18, 6]); const B = leo(S, P77.leo, 0); const A = howard(S, 'happy', HW, 180);
    return (t, d) => { E.update(t); const a = sm(t, d * 0.4, d * 0.6), b = sm(t, d * 0.55, d * 0.85); B.rotation.x = 0.1 * (1 - b); B.userData.anim(t, { headPitch: 20 * (1 - b), headYaw: -58 * b, brow: -0.6, browUp: 0.5, look: [-0.8 * b, -0.8 * (1 - b)] });
      const lk = lookAt(A, [0, 16, -7]); A.pose(ps(idle(t, 1, 1), { nod: -32 * (1 - a) + lk.nod * a, turn: lk.turn * a, lean: -3 })); face(A, t, [[0, 'happy'], [d * 0.6, 'thinking']]);
      C(cam, t / d, [21, 2.4, 41], [19, 3.0, 39], [17, 10.5, -4], [17, 11, -4], 16); }; },
  // 41 — "Should we just, do it?"
  //   Blocking: Howard shrugs up at him, palms out.
  //   Camera: close, high (Leonard's point of view), quick push (lens 32).
  (S, cam) => { const E = FRI(S, cam, [28, 6]); const A = howard(S, 'eyebrow', HW, 180);
    return (t, d) => { E.update(t); const s = hn([[0.02, 0], [d * 0.45, 1]], t); A.pose(ps(idle(t, 1, 1), talk(t), { rUp: 36 * s, lUp: 36 * s, rFwd: 28 * s, lFwd: 28 * s, tilt: 9 * s, nod: -30 })); face(A, t, [[0, 'eyebrow'], [d * 0.6, 'cheese']]); E.key(31, 7, 8, 0.7, 0, 0xfff0e0, 20);
      C(cam, t / d, [30.8, 7.2, 6.6], [30.7, 6.9, 7.6], [30, 4.7, 14], [30, 4.7, 14], 32); }; },
  // 42 — So I put on the bread helmet, and climbed up.
  //   Blocking: (a) Howard slams the loaf onto his head with both hands (crumbs), chin up. (b) Leonard has laid his chin down low; a small burgundy figure scrambles up his nose, between his eyes (they cross to watch him) and onto the top of his head — and the head lifts him into the sky.
  //   Camera: (a) close, low (lens 32); (b) 3/4 on the huge face, craning up with the lift (lens 24).
  (S, cam) => { const E = FRI(S, cam, [32, 0]); const B = leo(S, P77.leo, 0); const A = howard(S, 'determined', HW, -14); const lf = breadLoaf77(); S.add(lf); const hm = bread77(A); hm.visible = false; const cr = sparks(S, 0xe8c078, 18); allow(S, ['howard', '*']);
    return (t, d) => { E.update(t); const cut = d * 0.36, T = cut * 0.55; if (t < cut) { const k = sm(t, 0, T); hm.visible = t >= T; lf.visible = t < T; place(A, HW[0], 0, HW[2], -14); A.pose(ps(idle(t, 1, 1), anticipate(t, T), { rUp: 150 * k, lUp: 150 * k, rFwd: 10, lFwd: 10, nod: -8 * k, bob: t >= T ? -0.12 * Math.exp(-(t - T) * 9) : 0 })); const h = hd(A, 0.2); lf.position.set(h[0], h[1] + 2.2 * (1 - k), h[2]); cr(t, hd(A, 0.9), T, 5, 0.6, 0.3); face(A, t, [[0, 'determined']]); B.userData.anim(t, { headPitch: 14, brow: -0.4, browUp: 0.6, look: [0, -0.8] }); E.key(27, 6, 21, 0.6, 0, 0xfff0e0, 22);
        C(cam, t / cut, [28.2, 3.2, 23], [28.5, 3.4, 22], [30, 4.9, 14], [30, 5.1, 14], 32); }
      else { const u = (t - cut) / (d - cut); hm.visible = true; lf.visible = false; const low = 1 - sm(u, 0.45, 0.95); B.rotation.x = 0.24 * low; B.userData.anim(t, { headPitch: 30 * low, brow: -0.6, browUp: 1, look: [0, 0.9], jaw: 0.1 }); const cl = sm(u, 0, 0.6); const p = onL(B, lerp3([0, 0.9, 4.3], [0, 2.75, -0.5], cl), true); place(A, p[0], p[1] - (cl < 1 ? 0.6 : 1.75 * sm(u, 0.6, 0.8)), p[2], 180 + 180 * sm(u, 0.62, 0.85)); const cw = 1 - sm(u, 0.55, 0.7); A.pose({ rUp: (110 + Math.sin(t * 16) * 40) * cw + 150 * (1 - cw), lUp: (110 - Math.sin(t * 16) * 40) * cw + 150 * (1 - cw), rLeg: (30 + Math.sin(t * 16) * 30) * cw + 40 * (1 - cw), lLeg: (30 - Math.sin(t * 16) * 30) * cw + 40 * (1 - cw), rLegOut: 62 * (1 - cw), lLegOut: 62 * (1 - cw), lean: 50 * cw }); face(A, t, [[0, 'determined'], [cut + (d - cut) * 0.8, 'cheese']]);
        const hp = onL(B, [0, 1, 0], true); C(cam, u, [16, 6, 27], [15, 9, 25], [hp[0], hp[1], hp[2] + 2], [hp[0], hp[1] + 1, hp[2] + 2], 24); } }; },
  // 43 — He roared. I screamed. We held it for four seconds.     (also the HOOK, from 0.05 s)
  //   Blocking: (a) wide: the marble monster and the real one side by side in the same pose — Leonard reared up, jaws wide, ROARING (white flash, shake); on his back Howard, arms up, bread helmet, screaming exactly like his statue. The town in front, backs to us. (b) close on Howard up there: still screaming, eyes sliding sideways — is that four seconds yet? Leonard's eye rolls up to check on him.
  //   Camera: (a) low wide from behind the crowd, pushing in (lens 18); (b) close on the rider, the horns and one eye in frame (lens 30).
  (S, cam) => { const E = FRI(S, cam, [18, 4]); const B = leo(S, P77.leo, 0); const A = howard(S, 'yell', HW, 0); bread77(A); const W = crowd(S, 12, (i) => [AUD[i][0], AUD[i][1], 180], 'gasp', 3); const fl = flash(S, cam); allow(S, ['howard', '*']);
    return (t, d) => { E.update(t); const cut = d * 0.5, T = 0.16, r = hn([[-0.3, 0.55], [T, 1], [cut, 0.92], [d, 0.9]], t), hold4 = t > cut; B.userData.anim(t, { rear: r, jaw: hold4 ? 0.9 : 0.75 + 0.25 * sm(t, 0, T) + Math.sin(t * 40) * 0.03, brow: 1, headPitch: 10, look: hold4 ? [0.2, 0.9 * sm(t, cut + 0.3, cut + 0.6)] : [0, 0], breathe: hold4 ? 0 : 1, tail: 9, tailK: hold4 ? 0.2 : 2 }); ride(A, B, 0.15);
      A.pose(ps(RIDE, { rUp: 150 + (hold4 ? Math.sin(t * 30) * 3 : Math.sin(t * 22) * 8), lUp: 150 - (hold4 ? Math.sin(t * 34) * 3 : Math.sin(t * 22) * 8), nod: -14, lean: -6, turn: hold4 ? -24 * sm(t, cut + 0.5, cut + 0.75) : 0 })); face(A, t, [[0, 'yell'], [cut + (d - cut) * 0.7, 'cheese']]);
      W.forEach((P, i) => { P.pose(ps(idle(t, 1, i), { nod: -26, rUp: i % 3 === 0 ? 160 : 6, lUp: i % 4 === 0 ? 160 : 6, bob: Math.abs(Math.sin(t * 8 + i)) * 0.08 })); });
      if (!hold4) { C(cam, t / cut, [17.5, 3.4, 51], [17.5, 4.0, 46.5], [16.5, 13.5, -6], [16.5, 14, -6], 18); shake(cam, t, T, 1.6, 0.9); fl(t, T - 0.04); } else { const h = hd(A); C(cam, (t - cut) / (d - cut), [h[0] - 9, h[1] + 1.2, h[2] + 14], [h[0] - 7.5, h[1] + 1.0, h[2] + 12], [h[0], h[1] - 1.6, h[2]], [h[0], h[1] - 1.6, h[2]], 28); } }; },
  // 44 — The town went wild. Nobody got a refund.
  //   Blocking: (a) from up by Leonard's shoulder: sixteen neighbours jumping and cheering, confetti. (b) the ticket stand: one kid slams the cash box shut and sits on it; the other holds up a sign: NO REFUNDS.
  //   Camera: (a) high angle down onto the crowd (lens 22); (b) 3/4 on the stand (lens 28).
  (S, cam) => { const E = FRI(S, cam, [10, 28], { tickets: true, bunting: true }); const W = crowd(S, 16, (i) => [AUD[i][0], AUD[i][1], 180], 'gleeful', 3); const cf = [0xf25a7a, 0xffd23a, 0x4aa8e8, 0x6ad86a].map(c => sparks(S, c, 30));
    const [sx, , sz] = P77.tix, f = [Math.sin(20 * D), Math.cos(20 * D)], r = [f[1], -f[0]]; const at = (a, b, y = 0) => [sx + r[0] * a + f[0] * b, y, sz + r[1] * a + f[1] * b]; const K1 = mk(S, KID1, 'kid1', 'smug', at(-0.9, -1.7, 1.3), 20, 0.7), K2 = mk(S, KID2, 'kid2', 'cheese', at(1.4, -1.7, 1.3), 20, 0.68); const sg = label55([['NO', 1, '#d8281e'], ['REFUNDS', 1, '#2a2a34']], { w: 2.6, h: 1.6, bg: '#fbf6ee', frame: '#d8281e' }); S.add(sg); allow(S, ['kid1', '*'], ['kid2', '*']);
    return (t, d) => { E.update(t); const cut = d * 0.5; W.forEach((P, i) => { P.pose(ps(idle(t, 1, i), { rUp: 160 + Math.sin(t * 9 + i) * 9, lUp: 160 - Math.sin(t * 9 + i) * 9, nod: -22 })); P.root.position.y = Math.abs(Math.sin(t * 7 + i)) * 0.5; face(P, t, [[0, ['gleeful', 'cheese', 'beam', 'haha'][i % 4]]]); }); cf.forEach((c, i) => { c(t, [6 + i * 9, 9, 32], 0.05 + i * 0.12, 9, 1.4, 0.5); });
      const up = hn([[cut, 0], [cut + 0.3, 1]], t); K1.pose(ps(idle(t, 1, 1), talk(t, 0.6), { rUp: 150 * up, lUp: 150 * up })); hold2(sg, K1, 1.0, 0.1); sg.rotation.y = 20 * D; sg.visible = t >= cut; K2.pose(ps(idle(t, 1, 2), { rFwd: 60, lFwd: 60, rUp: -16, lUp: -16, nod: 10, turn: Math.sin(t * 9) * 22 }));
      if (t < cut) C(cam, t / cut, [19.5, 6.5, 13.5], [19, 6, 16.5], [17, 4, 33], [17, 4, 33.5], 24); else { const c0 = at(-0.5, 12.5, 4.2), c1 = at(-0.3, 11, 4.2), lk = at(0.3, 0, 4.6); C(cam, (t - cut) / (d - cut), c0, c1, lk, lk, 28); } }; },
  // 45 — His name is Leonard. He does the school run now.
  //   Blocking: Main Street, blue-sky day. Leonard ambles past the shops with four kids in a row on his back, backpacks on, waving; a little yellow SCHOOL RUN plate hangs on his flank; his tail wags like a dog's.
  //   Camera: low from the park railings, tracking with him; shop fronts and big clouds behind (lens 24).
  (S, cam) => { const E = PARK(S, cam, [100, -48], { time: 'day', stage: null }); const B = leo(S, [0, 0, 0], -90); const K = [0, 1, 2].map(i => mk(S, kidP(i), 'k' + i, ['gleeful', 'cheese', 'haha'][i], [0, 0, 0], -90, 0.8)); const pl = label55([['SCHOOL RUN', 1, '#2a2a34']], { w: 7, h: 2, bg: '#ffd23a', frame: '#2a2a34' }); S.add(pl); allow(S, ['k*', '*']);
    return (t, d) => { E.update(t); const x = 112 - t * 7; setL(B, x, 0, P77.road, -90); B.userData.anim(t, { walk: 4.2, brow: -0.6, browUp: 0.7, jaw: 0.15, tail: 8, tailK: 2, look: [-0.5, -0.2], headYaw: -18 }); E.focus(x, -48);
      K.forEach((A, i) => { const p = onL(B, [0, [8.5, 8.6, 8.3][i], 2.0 - i * 2.4]); place(A, p[0], p[1] - 1.75 * 0.8 + 1.7 + Math.abs(Math.sin(t * 4.2)) * 0.4, p[2], -90); A.pose(ps(RIDE, { rUp: i % 2 ? 150 + Math.sin(t * 9 + i) * 16 : 30, lUp: i % 2 ? 30 : 150 + Math.sin(t * 9 + i) * 16, turn: -50, nod: 4 })); });
      pl.position.set(x + 2, 9.5, P77.road + 8.9); CT(cam, [x - 23 + t * 1.2, 4, -15], [x - 3, 12.5, P77.road], 22); }; },
  // 46 — Last night, I couldn't sleep. So I borrowed a chisel.
  //   Blocking: night, under a park lamp. Howard in a headlamp attacks a block of marble with a mallet and chisel, all concentration; chips fly; something round starts to come out of it. Then he hits his thumb.
  //   Camera: (a) 3/4 past the block onto him (lens 28); (b) close on his face, wincing, thumb up (lens 36).
  (S, cam) => { const E = PARK(S, cam, [20, 22], { time: 'night', stage: 4, clock: [3, 10] }); const rw = raw77(); rw.position.set(20.9, 0, 29.6); rw.rotation.y = 1.6; rw.scale.setScalar(0.8); S.add(rw); const A = mk(S, HOWARD_N, 'howard', 'determined', [18.4, 0, 26.6], 40); const ch = chisel77(), ml = mallet77(); S.add(ch, ml); const cp = sparks(S, 0xf4f2ec, 22);
    return (t, d) => { E.update(t); const cut = d * 0.62, sw = Math.sin(t * 15), ow = t > cut + 0.15; rw.userData.carve(clamp01(t / cut));
      A.pose(ps(idle(t, 1, 1), ow ? { rFwd: 20, lFwd: 118, lUp: 10, lean: 4, bob: Math.abs(Math.sin(t * 16)) * 0.1 } : { rFwd: 74 + sw * 30, lFwd: 66, rUp: -4, lUp: -12, lean: 12, nod: 10 })); hold(ch, A, 'L', 0.1, 0, 0.15); ch.rotation.set(1.2, 0.9, 0); ch.visible = !ow; hold(ml, A, 'R', 0.1, 0, 0.1); ml.rotation.set(1.0 - sw * 0.5, 0.9, 0); face(A, t, [[0, 'determined'], [cut + 0.15, 'wince']]); for (let i = 0; i < 6; i++) cp(t, [20, 4.0, 28.4], i * cut / 6 + 0.05, 6, 0.5, 0.3); E.key(25, 6, 27, 0.8, 0, 0xffd8a0, 24);
      if (t < cut) C(cam, t / cut, [27, 4.6, 30.6], [26, 4.8, 30.2], [19.8, 4.0, 27.8], [19.8, 4.2, 27.8], 28); else C(cam, (t - cut) / (d - cut), [24, 5.3, 28.4], [23.4, 5.2, 28.2], [18.4, 4.75, 26.6], [18.4, 4.75, 26.6], 36); }; },
  // 47 — This morning, there's a new statue in the park.
  //   Blocking: seen from the new statue's place: eight neighbours in a half circle staring at us, heads tilting one after the other, one scratching his head. From the back Mrs. Parker works her way to the front with her knitting bag, and stops.
  //   Camera: at statue height, slow pull back (lens 24).
  (S, cam) => { const E = PARK(S, cam, [-11, 22], { time: 'golden', stage: 4, potato: true, deck: true }); const [px, , pz] = P77.potato; E.potG.visible = false; E.deckG.visible = false; const sl = [[-7.5, 8], [-4.6, 11.6], [4.6, 9.4], [9.4, 6.6], [-9.2, 15.2], [9.6, 12.6], [-4.8, 16.6], [5, 15.8]]; const W = crowd(S, 8, (i) => [px + sl[i][0], pz + sl[i][1], toward(sl[i][0], sl[i][1], 0, 0)], 'eyebrow', 5); const P = parker(S, 'happy', [px, 0, pz + 19], 180); const bag = bag77(); S.add(bag);
    return (t, d) => { E.update(t); W.forEach((A, i) => { const k = sm(t, 0.2 + i * 0.12, 0.5 + i * 0.12); A.pose(ps(idle(t, 1, i), { tilt: (i % 2 ? 14 : -14) * k, nod: 4, rFwd: i === 2 ? 120 * k : 0, rUp: i === 2 ? 20 * k : i === 5 ? 28 : 0, lUp: i === 5 ? 28 : 0 })); face(A, t, [[0, 'eyebrow'], [0.4 + i * 0.12, ['confused', 'thinking', 'flat', 'suspicious'][i % 4]]]); });
      const mv = runTo(P, t, [px, 0, pz + 19], [px, 0, pz + 9.4], 0.1, d * 0.8, { amp: 26, extra: { rFwd: 24 } }); if (!mv) P.pose(ps(idle(t, 1, 3), { rFwd: 24, nod: -4 })); hold(bag, P, 'R', -1.2, 0, 0.2); face(P, t, [[0, 'happy'], [d * 0.8, 'blank']]); E.key(px, 6, pz + 2, 0.5, 0, 0xffe2c0, 24);
      C(cam, t / d, [px, 3.8, pz + 1.5], [px, 4.0, pz - 0.6], [px, 3.6, pz + 9], [px, 3.6, pz + 9], 24); }; },
  // 48 — It's Mrs. Parker, in a deck chair, doing absolutely nothing.
  //   Blocking: the reveal: on a low plinth, a lumpy marble thing lounges in a marble deck chair — a round head with two dots and a line, a bun, a marble handbag beside it. Howard stands next to his work, arm out — ta-da — smiling too hard.
  //   Camera: (a) low wide, slow push, the park behind (lens 26); (b) close on the dot-eyed marble face (lens 40).
  (S, cam) => { const E = PARK(S, cam, [-11, 16], { time: 'golden', stage: 4, potato: true, deck: true }); const [px, , pz] = P77.potato; const A = howard(S, 'cheese', [px - 4.8, 0, pz + 1.6], 30);
    return (t, d) => { E.update(t); const cut = d * 0.6, ta = hn([[0.15, 0], [0.5, 1]], t); A.pose(ps(idle(t, 1, 1), anticipate(t, 0.4), { lUp: 80 * ta, lFwd: 20 * ta, rUp: 24, tilt: 6 * ta })); face(A, t, [[0, 'cheese']]);
      if (t < cut) C(cam, t / cut, [px + 0.6, 2.4, pz + 17], [px + 0.2, 2.8, pz + 13.5], [px - 1.4, 3.6, pz], [px - 1.4, 3.8, pz], 26); else C(cam, (t - cut) / (d - cut), [px + 1.8, 5.0, pz + 8.6], [px + 1.4, 5.0, pz + 7.4], [px + 0.1, 4.5, pz - 0.2], [px + 0.1, 4.5, pz - 0.2], 40); }; },
  // 49 — It looks like a potato with a handbag. I'm an accountant.
  //   Blocking: (a) the marble handbag, then up to the potato. (b) Howard: the smile slips; he shrugs, holds up the mallet as if it explained anything.
  //   Camera: (a) close tilt from the handbag up to the face (lens 36); (b) close on Howard (lens 34).
  (S, cam) => { const E = PARK(S, cam, [-11, 16], { time: 'golden', stage: 4, potato: true, deck: true }); const [px, , pz] = P77.potato; const A = howard(S, 'cheese', [px - 4.8, 0, pz + 1.6], 30); const ml = mallet77(); S.add(ml);
    return (t, d) => { E.update(t); const cut = d * 0.5, s = hn([[cut + 0.2, 0], [cut + 0.55, 1]], t); A.pose(ps(idle(t, 1, 1), { rUp: 30 * s, lUp: 30 * s, rFwd: 30 + 30 * s, lFwd: 30 * s, tilt: 8 * s })); hold(ml, A, 'R', 0.1, 0, 0.1); ml.rotation.set(0.4, 0, -0.3); face(A, t, [[0, 'cheese'], [cut + 0.2, 'nervous'], [d * 0.85, 'wince']]);
      if (t < cut) C(cam, t / cut, [px + 5, 2.6, pz + 8.4], [px + 3.4, 4.4, pz + 8], [px + 2.2, 2.0, pz + 1.6], [px + 0.2, 4.5, pz - 0.2], 36); else { E.key(px - 2, 6, pz + 9, 0.5, 0, 0xffe2c0, 20); const h = hd(A); C(cam, (t - cut) / (d - cut), [h[0] + 2.6, 4.9, h[2] + 7.4], [h[0] + 2.3, 4.9, h[2] + 6.6], h, h, 34); } }; },
  // 50 — She stared at it for a long time.
  //   Blocking: Mrs. Parker, knitting bag in hand, looking at it. Nothing moves but her breathing; one eyebrow, slowly.
  //   Camera: close from the statue's side, very slow push (lens 38).
  (S, cam) => { const E = PARK(S, cam, [-11, 20], { time: 'golden', stage: 4, potato: true, deck: true }); const [px, , pz] = P77.potato; const P = parker(S, 'blank', [px + 0.4, 0, pz + 9.4], 180); const bag = bag77(); S.add(bag); const W = crowd(S, 3, (i) => [px - 7 + i * 7, pz + 16 + (i % 2) * 1.5, 180], 'nervous', 5);
    return (t, d) => { E.update(t); P.pose(ps(idle(t, 0.5, 3), { rFwd: 24, nod: -3, tilt: 4 * sm(t, d * 0.4, d) })); hold(bag, P, 'R', -1.2, 0, 0.2); face(P, t, [[0, 'blank'], [d * 0.6, 'eyebrow']]); W.forEach((A, i) => A.pose(idle(t, 1, i))); E.key(px + 2, 5, pz + 3, 0.5, 0, 0xffe2c0, 20);
      C(cam, t / d, [px + 2.0, 3.9, pz + 2.6], [px + 1.7, 3.9, pz + 3.4], [px + 0.4, 3.75, pz + 9.4], [px + 0.4, 3.75, pz + 9.4], 38); }; },
  // 51 — Then she put down her knitting, and sat. [pause]
  //   Blocking: wide: the marble potato in its marble deck chair on the left, the real striped deck chair on the right. Mrs. Parker sets her bag on the gravel, turns round, lowers herself into the chair and leans back — the same pose as the statue. Howard, behind and between the two, stops breathing.
  //   Camera: front on both chairs, slow push (lens 26).
  (S, cam) => { const E = PARK(S, cam, [-8, 16], { time: 'golden', stage: 4, potato: true, deck: true }); const [dx, , dz] = P77.deck; const P = parker(S, 'eyebrow', [dx + 0.2, 0, dz + 3.2], 180); const bag = bag77(); S.add(bag); const A = howard(S, 'nervous', [dx - 3.2, 0, dz - 6.4], 8); allow(S, ['parker', '*']);
    return (t, d) => { E.update(t); const put = sm(t, 0.05, d * 0.3), tn = sm(t, d * 0.28, d * 0.5), sit = sm(t, d * 0.48, d * 0.72), back = hn([[d * 0.7, 0], [d * 0.9, 1]], t); place(P, dx + 0.2 - 0.25 * sit, 0.22 * sit, dz + 3.2 - 2.75 * sit, 180 - 186 * tn);
      P.pose(ps(idle(t, 1, 3), { rFwd: 24 * (1 - put), lean: 18 * put * (1 - tn) - 26 * back, bob: -0.5 * put * (1 - tn), rLeg: 86 * sit, lLeg: 86 * sit, nod: 6 * back, rUp: 10 * back, lUp: 10 * back })); if (put < 1) hold(bag, P, 'R', -1.2 - put * 0.3, 0, 0.2); else bag.position.set(dx + 2.6, 0, dz + 3.4); face(P, t, [[0, 'eyebrow'], [d * 0.72, 'happy']]);
      A.pose(ps(idle(t, 0.3, 1), { rFwd: 100, lFwd: 100, rUp: -20, lUp: -20, nod: 4 }, look(lookAt(A, hd(P)), 0.6))); face(A, t, [[0, 'nervous'], [d * 0.85, 'ooh']]);
      C(cam, t / d, [dx - 3.2, 3.4, dz + 17], [dx - 3.2, 3.5, dz + 14.5], [dx - 3.2, 3.2, dz], [dx - 3.2, 3.3, dz], 26); }; },
  // 52 — Nobody lets a statue down.
  //   Blocking: Mrs. Parker in the deck chair, hands on her knees, face up to the sun; her eyes close; the smallest smile. Behind her, out of focus, the marble potato in the same pose.
  //   Camera: close 3/4, slow push to the face — the last frame is her face (lens 38).
  (S, cam) => { const E = PARK(S, cam, [-8, 16], { time: 'golden', stage: 4, potato: true, deck: true }); const [dx, , dz] = P77.deck; const P = parker(S, 'happy', [dx - 0.05, 0.22, dz + 0.45], -6); const bag = bag77(); bag.position.set(dx + 2.6, 0, dz + 3.4); S.add(bag); allow(S, ['parker', '*']); S.userData.creep = 2;
    return (t, d) => { E.update(t); P.pose(ps(idle(t, 0.6, 3), { rLeg: 86, lLeg: 86, lean: -26, nod: 6 - 8 * sm(t, 0, d * 0.6), rUp: 10, lUp: 10, rFwd: 16, lFwd: 16 })); face(P, t, [[0, 'happy'], [d * 0.5, 'relieved']]); const h = hd(P); h[2] -= 1.4; h[1] -= 0.5; E.key(dx + 3, 6, dz + 7, 0.4, 0, 0xffe2c0, 20);
      C(cam, t / d, [dx + 3.4, h[1] + 0.9, dz + 7.4], [dx + 2.6, h[1] + 0.7, dz + 5.6], h, h, 38); }; },
];
