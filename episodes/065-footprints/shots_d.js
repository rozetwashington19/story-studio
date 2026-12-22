// Episode 065 — lines 46–59: the knock, "Everywhere", the scribbled town, and the rule.
import * as THREE from 'three';
import { idle, walk, D, hit, talk, lookAt, anticipate, trail65, web65, bridge65, cookie65, COLS65, L65, H65, M65, I65, slope65 } from '../../engine/kit.js';
import { LANE, MAIN, HILL, HOME, sub, far, C, mk, etta, finn, mom, teddy, ETTA, FINN, KS, TS, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hw, hn, sml, shake, look, face, hand, hold, allow, onTrail, WALK, wspd, ORANGE, SILVER, RED, GREEN, BLUE } from './common.js';
import { porchPts, rev, walker, homeWeb, laneWeb } from './shots_a.js';
import { hillSilver, ettaUp, mainWeb } from './shots_c.js';

const DOORPTS = [[1.0, 0, 4.4], [3.2, 0, 1.6], [3.2, 0, -0.11], [3.2, 0.5, -0.12], [3.2, 0.5, -1.44], [3.2, 1, -1.45], [3.2, 1, -4.3]];
const EP = [3.2, 1, -4.3], FD = [1.7, 1, -7.3];   // Etta on the mat (a little right of the door), Finn in the doorway
const upPrints = (S) => { hillSilver(S); ettaUp(S, 2, [[0.1, 0, 5], [1.0, 0, 4.4]]); return trail65(S, DOORPTS, ORANGE, { s: KS, glow: 2 }); };
const circle = (c, r, n = 40, a0 = 0, dir = 1) => [...Array(n + 1)].map((_, i) => { const a = a0 + dir * i / n * Math.PI * 2; return [c[0] + Math.cos(a) * r, 0, c[2] + Math.sin(a) * r]; });
const scribble = (ph, n = 220) => [...Array(n)].map((_, i) => { const u = i / n * 9 + ph * 0.12; return [38 * Math.sin(1.3 * u + ph) + 8 * Math.sin(5 * u), 0, 15 + 17 * Math.sin(2.1 * u + 1 + ph * 0.3) + 5 * Math.cos(6.3 * u)]; });
// breakfast: Etta + Finn at the round table, Mom and Teddy behind it
const breakfast = (S, cam, fm = 'eyebrow') => { const E = HOME(S, cam, { time: 'morning' }); homeWeb(S, 1.1); trail65(S, [[-0.3, 0, -6.4], [0.4, 0, -2.4], [1.6, 0, 0.6]], ORANGE, { s: KS, glow: 1.9 }); trail65(S, [[0.5, 0, -6.4], [1.6, 0, -4.4], [6.4, 0, -4.2], [9.9, 0, -1.2], [9.7, 0, 0.6]], SILVER, { s: KS, glow: 1.7 });
  const A = etta(S, 'happy', [I65.table[0] - 3.3, 1.7 - 1.5 * KS, I65.table[2]], 90), F = finn(S, 'happy', [I65.table[0] + 3.3, 1.7 - 1.5 * KS, I65.table[2]], -90), M = mom(S, fm, [4.9, 0, -3.3], 8), B = teddy(S, 'suspicious', [7.9, 0, -2.5], 0); E.jar.position.set(I65.table[0], 2.62, I65.table[2] - 0.4); const ca = cookie65(0.8), cf = cookie65(0.8); S.add(ca); S.add(cf); allow(S, ['etta', '*'], ['finn', '*']);
  const U = (t, { a = {}, f = {}, m = {}, b = {} } = {}) => { E.update(t); A.pose(ps(idle(t, 0.7, 1), { rLeg: 88, lLeg: 88, rFwd: 64 + Math.sin(t * 2.2) * 8, rUp: -10, lFwd: 20 }, a)); F.pose(ps(idle(t, 0.7, 2), { rLeg: 88, lLeg: 88, lFwd: 64 + Math.sin(t * 2.2 + 1) * 8, lUp: -10, rFwd: 20 }, f)); M.pose(ps(idle(t, 0.8, 3), { rFwd: 46, lFwd: 46, rUp: -30, lUp: -30 }, m)); B.pose(ps(idle(t, 0.8, 4), b)); hold(ca, A, 'R', 0.1); hold(cf, F, 'L', 0.1); };
  return { E, A, F, M, B, U }; };

export const SHOTS_D = [
  // 46 — So I walked up his steps.
  //   Blocking: Etta crosses the grass to the porch step, up, and stops on the doormat, jaw set, orange prints landing where only silver has ever been.
  //   Camera: from beside the door, looking down the steps at her coming up, the town glowing behind her (lens 28).
  (S, cam) => { const E = HILL(S, cam, { time: 'night' }); hillSilver(S); ettaUp(S, 2, [[0.1, 0, 5], [1.0, 0, 4.4]]); const A = etta(S, 'determined', [0, 0, 0]); const W = walker(S, A, DOORPTS, ORANGE, 3.2, { glow: 2.2, amp: 30, d0: 4.6 });
    return (t, d) => { E.update(t); W.U(t, { nod: -6 }); const h = hd(A); E.key(h[0] + 3, h[1] + 1, h[2] - 2.5, 0.5, 0, 0xffd8b0, 14); C(cam, t / d, [6.6, 4.0, -5.0], [6.3, 4.4, -5.2], [h[0], h[1] - 0.4, h[2]], [h[0], h[1] - 0.2, h[2]], 28); }; },
  // 47 — I lifted one hand. And I knocked.
  //   Blocking: his door — the mirror image of line 39. (a) Over her shoulder: her fist comes up beside the blue glass and hangs there. (b) From the door: her face, set — and she knocks: one, two, three. Gold light floods over her.
  //   Camera: (a) 3/4 behind her from the rail (lens 30); (b) the door's point of view, a tiny shake on each knock (lens 36). Colour shift: cold blue to gold.
  (S, cam) => { const E = HILL(S, cam, { time: 'night' }); upPrints(S); const A = etta(S, 'nervous', [2.5, 1, -4.6], 180); E.key(5.5, 5, -1, 0.6, 0, 0xcfe0ff, 16);
    return (t, d) => { E.update(t); const cut = d * 0.45, b = t >= cut; const T0 = d * 0.12, T1 = cut + (d - cut) * 0.3; const kn = t > T1 && t < T1 + 0.75 ? Math.max(0, Math.sin((t - T1) * 25.1)) : 0; E.door(b ? 1 : 0);
      A.pose(ps(idle(t, 0.7, 1), hit([[T0, { rFwd: 0 }], [T0 + 0.3, { rFwd: 108, rUp: -6, lean: 3 }]], t), { rFwd: -kn * 18, lean: kn * 4, rUp: t < T1 && t > T0 + 0.3 ? Math.sin(t * 26) * 1.6 : 0 })); face(A, t, [[0, 'nervous'], [cut, 'determined'], [T1 + 0.85, 'ooh']]); const g = sm(t, T1 + 0.8, T1 + 1.2); E.spill(g * 0.3);
      if (!b) C(cam, t / cut, [5.9, 5.3, -1.2], [5.5, 5.2, -1.8], [2.3, 4.5, -6], [2.3, 4.6, -6], 30); else { C(cam, (t - cut) / (d - cut), [2.9, 4.8, -9.8], [2.8, 4.8, -9.3], [2.5, 4.6, -4.6], [2.5, 4.6, -4.6], 26); for (let i = 0; i < 3; i++) shake(cam, t, T1 + 0.0625 + i * 0.25, 0.25, 0.18); } }; },
  // 48 — "Hi. I'm Etta. Do you want to go somewhere?"
  //   Blocking: the door is open; warm light on her face. Etta on the mat, one small wave, saying exactly what he has been practising. Finn (foreground, back to us) has frozen with his hand on the door.
  //   Camera: from inside the hall over Finn's shoulder, slow push on Etta; the town behind her (lens 34). Colour shift: the cold porch turns gold.
  (S, cam) => { const E = HILL(S, cam, { time: 'night' }); upPrints(S); const A = etta(S, 'cheerful', EP, 180), F = finn(S, 'stunned', FD, 0); E.door(1); E.spill(0.22);
    return (t, d) => { E.update(t); A.pose(ps(idle(t, 0.8, 1), talk(t, t < d * 0.92 ? 1 : 0), hit([[0, { rUp: 10 }], [0.25, { rUp: 128, rFwd: 10 }], [1.0, { rUp: 128 }], [1.3, { rUp: 10 }], [d * 0.6, { rUp: 10, tilt: 0 }], [d * 0.6 + 0.3, { tilt: 10, rUp: 34, lUp: 34 }]], t), { rUp: t > 0.25 && t < 1.0 ? Math.sin(t * 15) * 12 : 0 })); face(A, t, [[0, 'cheerful'], [d * 0.6, 'happy']]); F.pose(ps(idle(t, 0.4, 2), { lFwd: 40, lUp: 30 }));
      C(cam, t / d, [3.9, 5.2, -10.4], [3.7, 5.1, -9.6], [3.0, 4.9, -4.3], [3.0, 4.9, -4.3], 34); }; },
  // 49 — "Where?"
  //   Blocking: Finn in the doorway, backlit gold. Stunned. One word.
  //   Camera: close-up from the porch past Etta's shoulder (lens 40).
  (S, cam) => { const E = HILL(S, cam, { time: 'night' }); upPrints(S); const A = etta(S, 'happy', EP, 180), F = finn(S, 'stunned', FD, 0); E.door(1); E.spill(0.22);
    return (t, d) => { E.update(t); A.pose(idle(t, 0.8, 1)); F.pose(ps(idle(t, 0.6, 2), talk(t, t > d * 0.2 && t < d * 0.8 ? 1 : 0), { lFwd: 40, lUp: 30, tilt: 8 * sm(t, d * 0.3, d * 0.7) })); face(F, t, [[0, 'stunned'], [d * 0.3, 'confused']]); const h = hd(F); C(cam, t / d, [-0.4, 5.0, 0.2], [-0.2, 5.0, -0.8], [h[0], h[1] - 0.3, h[2]], [h[0], h[1] - 0.3, h[2]], 38); }; },
  // 50 — "I don't know. Everywhere."
  //   Blocking: (a) Etta shrugs — then throws one arm out behind her at the whole glowing valley. (b) Finn: the first real smile, slow; he steps over his own doorstep.
  //   Camera: (a) from the hall, she and the town (lens 30); (b) close on Finn from the porch (lens 40).
  (S, cam) => { const E = HILL(S, cam, { time: 'night' }); upPrints(S); const A = etta(S, 'happy', EP, 180), F = finn(S, 'confused', FD, 0); E.door(1); E.spill(0.22);
    return (t, d) => { E.update(t); const cut = d * 2, b = false; A.pose(ps(idle(t, 0.8, 1), talk(t, 1), hit([[0, {}], [0.3, { rUp: 44, lUp: 44, rFwd: 20, lFwd: 20, tilt: 6 }], [d * 0.4, { rUp: 44, lUp: 44, rFwd: 20, lFwd: 20 }], [d * 0.4 + 0.3, { rUp: 112, lUp: 10, rFwd: -30, bodyTurn: -30, turn: 20, lean: -6 }]], t))); face(A, t, [[0, 'happy'], [d * 0.4, 'beam']]);
      F.root.position.z = FD[2] + sm(t, cut + (d - cut) * 0.5, d) * 1.0; F.pose(ps(idle(t, 0.7, 2), b && t > cut + (d - cut) * 0.5 ? WALK(t, 1.6, KS, 18) : {}, { lFwd: 40 * (1 - sm(t, cut, d)), lUp: 30 * (1 - sm(t, cut, d)) })); face(F, t, [[0, 'confused'], [cut + 0.3, 'softsmile'], [cut + (d - cut) * 0.7, 'happy']]);
      if (!b) C(cam, t / d, [4.1, 5.3, -10.2], [4.3, 5.4, -10.8], [3.0, 4.6, -4.3], [2.8, 4.4, -4.3], 30); else { const h = hd(F); C(cam, (t - cut) / (d - cut), [-0.3, 5.0, -0.2], [-0.1, 5.0, -1.0], [h[0], h[1] - 0.3, h[2]], [h[0], h[1] - 0.3, h[2]], 38); } }; },
  // 51 — We ran down the hill. We crossed the bridge twice.
  //   Blocking: (a) both of them pelt down the lantern path at us, orange and silver side by side for the first time; the door stands open and gold behind them. (b) The old bridge from above: two dots racing over it — over the prints of their first crossing.
  //   Camera: (a) low, retreating down the slope ahead of them (lens 24); (b) high 3/4, they run through (lens 24).
  (S, cam) => { const E = HILL(S, cam, { time: 'night' }); hillSilver(S, 2.2); ettaUp(S, 1.6); E.door(1); E.spill(0.5); const A = etta(S, 'beam', [0, 0, 0]), F = finn(S, 'haha', [0, 0, 0]); const Ta = trail65(S, [[-2.0, 0, 4], [-2.0, 0, 14], [-2.0, -46, 106]], ORANGE, { s: KS, glow: 2.4, y: 0.13 }), Tf = trail65(S, [[2.0, 0, 3], [2.0, 0, 14], [2.0, -46, 106]], SILVER, { s: KS, glow: 3, y: 0.13 });
    const W = sub(S); const E2 = bridge65(W.S, { time: 'night' }); trail65(W.S, [[-2.6, 0, 60], [-2.6, 0, -80]], ORANGE, { s: KS, glow: 2.2 }); trail65(W.S, [[2.8, 0, 60], [2.8, 0, -80]], SILVER, { s: KS, glow: 2.8 }); const T2a = trail65(W.S, [[-2.0, 0, -70], [-2.0, 0, 60]], ORANGE, { s: KS, glow: 2.4 }), T2f = trail65(W.S, [[2.4, 0, -73.4], [2.4, 0, 60]], SILVER, { s: KS, glow: 3 }); const A2 = mk(W.S, ETTA, 'etta2', 'beam', [-1.6, 0, -20], 0, KS), F2 = mk(W.S, FINN, 'finn2', 'haha', [1.9, 0, -24], 0, KS);
    return (t, d) => { E.update(t); E2.update(t); const cut = d * 0.55, b = t >= cut; const v = 9;
      if (!b) { const dist = 18 + t * v; const p = onTrail(A, Ta, dist); onTrail(F, Tf, dist + 1.4); A.pose(WALK(t, v, KS, 46)); F.pose(WALK(t + 0.2, v, KS, 46)); E.focus(0, p[2]); const cz = p[2] + 13; C(cam, 0, [0.4, slope65(cz) + 1.5, cz], [0, 0, 0], [0, p[1] + 3.0, p[2]], [0, 0, 0], 24); }
      else { const dist = 50 + (t - cut) * v; onTrail(A2, T2a, dist); onTrail(F2, T2f, dist + 3.4); A2.pose(WALK(t, v, KS, 46)); F2.pose(WALK(t + 0.2, v, KS, 46)); C(cam, (t - cut) / (d - cut), W.p([8, 5.5, 8]), W.p([7, 5, 5]), W.p([0, 1, -16]), W.p([0, 1.2, -7]), 24); } }; },
  // 52 — We went around the fountain nine times.
  //   Blocking: the fountain from straight above: ring after ring of orange and silver, and the two of them still going round, flat out.
  //   Camera: top-down, turning with them and rising (lens 22).
  (S, cam) => { const E = MAIN(S, cam, { time: 'night' }); mainWeb(S, 1.0, 36); const c = M65.fountain; S.userData.dof = false; for (let i = 0; i < 4; i++) { trail65(S, circle(c, 6.2 + i * 0.42, 44, i), ORANGE, { s: KS, glow: 2.2 }); trail65(S, circle(c, 9.8 + i * 0.42, 60, i * 2), SILVER, { s: KS, glow: 2.8 }); } const A = etta(S, 'beam', [0, 0, 0]), F = finn(S, 'haha', [0, 0, 0]); const Ta = trail65(S, circle(c, 7.9, 48, 0.5), ORANGE, { s: KS, glow: 2.6 }), Tf = trail65(S, circle(c, 12.3, 64, 0.2), SILVER, { s: KS, glow: 3.2 });
    return (t, d) => { E.update(t); onTrail(A, Ta, (4 + t * 13) % Ta.len); Ta.show(Ta.n); onTrail(F, Tf, (9 + t * 19) % Tf.len); Tf.show(Tf.n); A.pose(ps(WALK(t, 9, KS, 46), { bodyTilt: -8 })); F.pose(ps(WALK(t + 0.3, 9, KS, 46), { bodyTilt: -8 })); const k = t / d; C(cam, k, [c[0], 26, c[2] + 5], [c[0], 34, c[2] + 6], [c[0], 0, c[2]], [c[0], 0, c[2]], 22); cam.rotation.z += -0.5 + k * 1.1; }; },
  // 53 — We found a street I'd never been on. Right behind my house.
  //   Blocking: a lane of string lights between two houses. They come running up it toward us and slow to a stop, looking up and around; not one footprint on the stones but theirs.
  //   Camera: low in the alley, they come to us; slight tilt up to the lights (lens 24).
  (S, cam) => { const E = LANE(S, cam, { time: 'night', hillLit: true }); const A = etta(S, 'beam', [0, 0, 0]), F = finn(S, 'happy', [0, 0, 0]); const Wa = walker(S, A, [[13.4, 0, -38], [13.2, 0, -8.5]], ORANGE, 6.5, { glow: 2.4, amp: 42, d0: 15 }), Wf = walker(S, F, [[15.0, 0, -38], [15.2, 0, -12.2]], SILVER, 6.5, { glow: 3, amp: 42, d0: 11.5 }); E.key(14, 4.5, -4, 0.7, 0, 0xffd8a0, 24);
    return (t, d) => { E.update(t); const ma = Wa.U(t, {}), mf = Wf.U(t + 0.1, {}); if (!ma) A.pose(ps(idle(t, 1, 1), { nod: -22, turn: Math.sin(t * 2.2) * 40, rUp: 30, lUp: 30 })); if (!mf) F.pose(ps(idle(t, 1, 2), { nod: -26, turn: -Math.sin(t * 2.0) * 36 })); face(A, t, [[0, 'beam'], [1.0, 'whoa'], [d * 0.7, 'sparkle']]); face(F, t, [[0, 'happy'], [1.2, 'ooh']]);
      C(cam, t / d, [14.4, 1.5, 3.4], [14.2, 1.9, 1.0], [14.1, 3.6, -12], [14.1, 4.6, -12], 24); }; },
  // 54 — By morning, two new colors were scribbled all over town.
  //   Blocking: sunrise over the plaza from high up. An orange line and a silver line loop, zigzag and double back across everything, drawing themselves as two tiny runners finish the job.
  //   Camera: high crane, rising, the sunrise sky above the roofs (lens 22). Scale shot.
  (S, cam) => { const E = MAIN(S, cam, { time: 'dawn' }); web65(S, { rect: [-52, 52, -9, 42], n: 40, seed: 2, len: 56, glow: 0.8, holes: [[6, 9, 5.4]] }); S.userData.dof = false; const Ta = trail65(S, scribble(0), ORANGE, { s: KS * 1.5, glow: 1.9, step: 1.0 }), Tf = trail65(S, scribble(1.1), SILVER, { s: KS * 1.5, glow: 1.9, step: 1.0 }); const A = etta(S, 'beam', [0, 0, 0]), F = finn(S, 'haha', [0, 0, 0]);
    return (t, d) => { E.update(t); const k = 0.25 + 0.75 * sm(t, 0, d * 0.9); onTrail(A, Ta, Ta.len * k); onTrail(F, Tf, Tf.len * k); A.pose(WALK(t, 9, KS, 46)); F.pose(WALK(t + 0.2, 9, KS, 46)); const u = t / d; C(cam, u, [-6, 30, 56], [2, 44, 64], [0, 0, 12], [0, 2, 6], 22); }; },
  // 55 — Mom looked at the floor. "Who's your friend?"
  //   Blocking: the kitchen, morning sun. Two lines of prints come in through the front door, orange and silver. Mom reads them across the floor to the table, where Etta and a pale-haired boy are eating cookies. Teddy's eyes are just above the table edge.
  //   Camera: (a) high, following the prints from the door to the table (lens 24); (b) close on Mom, one eyebrow, then the smile (lens 36).
  (S, cam) => { const { E, A, F, M, B, U } = breakfast(S, cam, 'suspicious');
    return (t, d) => { const cut = d * 0.42, b = t >= cut; U(t, { m: ps(talk(t, t > d * 0.5 && t < d * 0.95 ? 1 : 0), look(lookAt(M, b && t > cut + 0.3 ? hd(F) : [1.5, 0, 0]), 0.9)), f: { turn: -30 * sm(t, cut, cut + 0.4), lUp: sm(t, d * 0.7, d * 0.8) * 60 }, a: { turn: 30 } }); face(M, t, [[0, 'suspicious'], [cut + 0.2, 'eyebrow'], [d * 0.82, 'cheerful']]); face(F, t, [[0, 'happy'], [cut + 0.4, 'nervous'], [d * 0.85, 'happy']]);
      if (!b) { const k = sm(t, 0, cut); C(cam, 0, [-4.6 + k, 6.4, 7.6], [0, 0, 0], lerp3([0.2, 0.4, -5.6], [5, 2.2, 0], k), [0, 0, 0], 24); } else faceCam(cam, (t - cut) / (d - cut), hd(M), -2, { dist: 6.4, lens: 36, side: 0.2, up: 0.1 }); }; },
  // 56 — My brother said, "She's friends with a ghost."
  //   Blocking: (a) Teddy, only his beanie and eyes over the far edge of the table, points a shaking finger at Finn. (b) Finn turns to him, lifts both hands, wiggles his fingers: "boo." Teddy drops out of sight.
  //   Camera: (a) close on Teddy across the table (lens 38); (b) from Teddy's side of the table onto Finn (lens 34).
  (S, cam) => { const { E, A, F, M, B, U } = breakfast(S, cam, 'cheerful');
    return (t, d) => { const cut = d * 0.6, b = t >= cut; const T1 = cut + 0.5; const duck = sm(t, T1 + 0.15, T1 + 0.4); B.root.position.y = -duck * 2.2; U(t, { b: ps(talk(t, t < cut ? 1 : 0), { rFwd: 84, rUp: -30 + Math.sin(t * 24) * 3, nod: -6 }), f: b ? ps({ turn: -62 * sm(t, cut, cut + 0.25) }, hit([[cut + 0.1, {}], [T1, { rFwd: 60, lFwd: 0, rUp: 50, lUp: 60 }]], t), { rUp: t > T1 ? Math.sin(t * 20) * 10 : 0, lUp: t > T1 ? Math.cos(t * 20) * 10 : 0 }) : {}, m: { turn: 20 } }); face(B, t, [[0, 'terror']]); face(F, t, [[0, 'happy'], [T1 - 0.1, 'silly']]); face(M, t, [[0, 'cheerful'], [T1 + 0.2, 'haha']]);
      if (!b) C(cam, t / cut, [5.6, 3.9, 6.4], [6.0, 3.7, 5.2], [7.8, 3.0, -2.5], [7.8, 3.0, -2.5], 38); else C(cam, (t - cut) / (d - cut), [6.7, 4.6, -2.3], [6.8, 4.6, -2.0], [8.9, 4.0, 1], [8.9, 4.0, 1], 20); }; },
  // 57 — In this world, your footprints never fade.
  //   Blocking: golden morning on the lane. Etta and Finn walk up the street toward us, the low sun behind them, long shadows reaching for the lens, an orange line and a silver line trailing back to her gate.
  //   Camera: low, on the street ahead of them, drifting back; half the frame is sky (lens 24). Aimed toward the sun.
  (S, cam) => { const E = LANE(S, cam, { time: 'golden', sun: [-220, 70, 40] }); laneWeb(S, 1.0, { rect: [-60, 60, 19, 34] }); const A = etta(S, 'happy', [0, 0, 0]), F = finn(S, 'happy', [0, 0, 0]); const Wa = walker(S, A, [[0, 0, -0.1], [0, 0, 9], [3, 0, 12.4], [60, 0, 12.4]], ORANGE, 3.6, { glow: 1.7, d0: 16 }), Wf = walker(S, F, [[0.8, 0, -0.1], [0.8, 0, 9.4], [3, 0, 16.2], [60, 0, 16.2]], SILVER, 3.6, { glow: 1.5, d0: 18.6 }); E.gate(1);
    return (t, d) => { E.update(t); Wa.U(t, look(lookAt(A, hd(F)), 0.5 * sm(t, d * 0.4, d * 0.6))); Wf.U(t + 0.2, look(lookAt(F, hd(A)), 0.5 * sm(t, d * 0.5, d * 0.7))); const p = A.root.position; E.focus(p.x, p.z); C(cam, 0, [p.x + 11.5 + t * 0.4, 1.2, 15.2], [0, 0, 0], [p.x, 3.9, 14.2], [0, 0, 0], 24); }; },
  // 58 — So Finn and I made a rule.
  //   Blocking: they stop where her old line runs off down the street — one thick orange stripe, home to school. They look at it. They look at each other. Etta holds up one finger.
  //   Camera: two-shot from the street, low, slow push (lens 30).
  (S, cam) => { const E = LANE(S, cam, { time: 'golden', sun: [-220, 70, 40] }); laneWeb(S, 1.0, { rect: [-60, 60, 19, 34] }); for (const dz of [-0.3, 0, 0.3]) trail65(S, [[0, 0, 9], [1.5, 0, 12.6 + dz], [-80, 0, 13.4 + dz]], ORANGE, { s: KS, glow: 1.9, step: 1.0 + dz * 0.3 }); const A = etta(S, 'thinking', [-0.6, 0, 16], 20), F = finn(S, 'happy', [3.4, 0, 16.4], -24); E.gate(1);
    return (t, d) => { E.update(t); const T1 = d * 0.38, T2 = d * 0.62; A.pose(ps(idle(t, 0.9, 1), { turn: sml([[0, -50], [T1, -50], [T1 + 0.3, 44]], t), nod: sml([[0, 14], [T1, 14], [T1 + 0.3, 0]], t) }, anticipate(t, T2), hit([[T2, {}], [T2 + 0.2, { rUp: 162, rFwd: 8, lean: -3 }]], t))); face(A, t, [[0, 'thinking'], [T1 + 0.2, 'sly'], [T2 + 0.1, 'cheerful']]); F.pose(ps(idle(t, 0.9, 2), { turn: sml([[0, -40], [T1 + 0.1, -40], [T1 + 0.4, -30]], t), nod: sml([[0, 12], [T1 + 0.1, 12], [T1 + 0.4, 0], [T2 + 0.3, 0], [T2 + 0.45, 14], [T2 + 0.6, 0]], t) })); face(F, t, [[0, 'happy'], [T2 + 0.3, 'cheerful']]);
      C(cam, t / d, [2.6, 1.6, 35], [2.2, 2.0, 32.6], [1.4, 3.1, 16], [1.4, 3.3, 16], 26); }; },
  // 59 — Never the same way twice.
  //   Blocking: they turn their backs on the orange stripe and bolt the other way, across bare paving nobody has ever walked. (b) Etta's face, running, laughing; Finn at her shoulder.
  //   Camera: (a) they run past the lens (lens 24); (b) tracking backwards ahead of her, close; hold on her face (lens 36). Ends on a face.
  (S, cam) => { const E = LANE(S, cam, { time: 'golden', sun: [-220, 70, 40] }); laneWeb(S, 1.0, { rect: [-60, -6, 19, 34] }); for (const dz of [-0.3, 0, 0.3]) trail65(S, [[0, 0, 9], [1.5, 0, 12.6 + dz], [-80, 0, 13.4 + dz]], ORANGE, { s: KS, glow: 1.9, step: 1.0 + dz * 0.3 }); const A = etta(S, 'beam', [0, 0, 0]), F = finn(S, 'haha', [0, 0, 0]); const Ta = trail65(S, [[-0.6, 0, 16], [8, 0, 15.2], [90, 0, 15.2]], ORANGE, { s: KS, glow: 2.0 }), Tf = trail65(S, [[3.4, 0, 16.4], [9, 0, 19.6], [90, 0, 19.6]], SILVER, { s: KS, glow: 1.8 }); E.gate(1);
    return (t, d) => { E.update(t); const cut = d * 0.4, b = t >= cut; const v = 8; const dist = 1 + t * v + (b ? 6 : 0); const p = onTrail(A, Ta, dist); onTrail(F, Tf, Math.max(0, dist + (b ? -2.5 : 1.5))); A.pose(ps(WALK(t, v, KS, 44), { turn: b ? 10 : 0 })); F.pose(WALK(t + 0.2, v, KS, 44)); E.focus(p[0], p[2]); face(A, t, [[0, 'beam'], [cut + (d - cut) * 0.5, 'haha']]);
      if (!b) C(cam, t / cut, [15, 1.4, 24], [15.5, 1.6, 23.4], [p[0], 3.2, p[2] + 1], [p[0], 3.2, p[2] + 1], 24); else { const h = hd(A); const u = (t - cut) / (d - cut); E.key(h[0] + 6, h[1] + 1.5, h[2] - 3, 3.2, 0, 0xffe2c0, 22); C(cam, 0, [h[0] + 7.6 - u * 0.9, h[1] - 0.3, h[2] - 1.3], [0, 0, 0], [h[0], h[1] - 0.15, h[2]], [0, 0, 0], 36); } }; },
];
