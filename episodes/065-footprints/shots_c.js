// Episode 065 — lines 27–45: across town, up Lantern Hill, the boy at the mirror, and the one straight orange line.
import * as THREE from 'three';
import { idle, walk, D, hit, talk, lookAt, anticipate, trail65, web65, puddle65, lane65, bridge65, label55, COLS65, L65, H65, M65, slope65 } from '../../engine/kit.js';
import { LANE, MAIN, BRIDGE, HILL, HOME, sub, far, C, mk, etta, finn, ETTA, FINN, KS, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hw, hn, sml, shake, look, face, hand, hold, allow, onTrail, WALK, wspd, ORANGE, SILVER, RED, GREEN, BLUE } from './common.js';
import { porchPts, rev, walker, silverIn, silverOut, laneWeb } from './shots_a.js';

// the silver line through Main Street (two passes: there and back), and Etta's route beside it
export const mainSilver = (S, glow = 3.0) => [trail65(S, [[-70, 0, -3.4], [-12, 0, -4.4], [22, 0, 1.6], [70, 0, 5.6]], SILVER, { s: KS, glow }), trail65(S, [[70, 0, 6.6], [22, 0, 2.6], [-12, 0, -3.4], [-70, 0, -2.4]], SILVER, { s: KS, glow })];
const MAINPTS = [[-70, 0, -1.2], [-12, 0, -2.2], [22, 0, 3.8], [70, 0, 7.8]];
export const mainWeb = (S, glow = 1.7, n = 56) => { web65(S, { rect: [-52, 52, -9, 42], n, seed: 2, len: 56, glow, holes: [[6, 9, 5.4]] }); const conv = (x, z, k) => { for (let i = 0; i < 6; i++) { const a = (i / 5 - 0.5) * 2.2; trail65(S, [[x + Math.sin(a) * 26, 0, z + 6 + Math.cos(a) * 22], [x + Math.sin(a) * 5, 0, z + 5], [x, 0, z + 0.8]], COLS65[(i + k) % COLS65.length], { glow: glow * 1.15, s: 0.8 + (i % 3) * 0.12 }); } }; conv(36, -13, 0); conv(-13.4, -14, 3); conv(-33.4, -14, 5); };
// Lantern Hill: Finn's nightly trip (down from his door, and back up), and Etta's climb
const hillPts = (x0, x1) => [[x0, 1, -4.5], [x0, 1, -1.45], [x0, 0.5, -1.44], [x0, 0.5, -0.12], [x0, 0, -0.11], [x1, 0, 7], [x1, 0, 14], [x1, -46, 106]];
export const hillSilver = (S, glow = 3.0) => [trail65(S, hillPts(2.0, 0.7), SILVER, { s: KS, glow, y: 0.13 }), trail65(S, rev(hillPts(2.9, -0.5)), SILVER, { s: KS, glow, y: 0.13 })];
export const ettaUp = (S, glow = 2.0, to = [[0.1, 0, 5]]) => trail65(S, [[0.1, -46, 106], [0.1, 0, 14], ...to], ORANGE, { s: KS, glow, y: 0.13 });
// Finn in his room: F.U(t, pose) — the room is lit by one bulb
export const FP = [H65.finn[0], 1, H65.finn[2]];
// camera on the porch looking through the window into the room
const winIn = (cam, p, lens = 34, a = [-4.4, 5.3, 2.6], b = [-4.2, 5.3, 0.8], la = [-3.6, 4.9, -10.4], lb = la) => C(cam, p, a, b, la, lb, lens);

export const SHOTS_C = [
  // 27 — Down our street. Past the bakery. Across the old bridge.
  //   Blocking: three cuts. (a) Etta runs at us along the silver line. (b) She crosses the bakery's lit window in profile, eyes on the ground. (c) The old bridge from above: one small orange dot crossing over the moonlit river.
  //   Camera: (a) low, backing away from her (lens 26); (b) locked on the bakery, she wipes through (lens 28); (c) high 3/4 on the bridge (lens 24). Scale shot (c).
  (S, cam) => { const E = MAIN(S, cam, { time: 'night' }); mainWeb(S, 1.2, 30); mainSilver(S); const A = etta(S, 'determined', [0, 0, 0]); const T = trail65(S, MAINPTS, ORANGE, { s: KS, glow: 2 });
    const W = sub(S); const E2 = bridge65(W.S, { time: 'night' }); trail65(W.S, [[-0.9, 0, 60], [-0.9, 0, -80]], SILVER, { s: KS, glow: 3 }); trail65(W.S, [[1.9, 0, -80], [1.9, 0, 60]], SILVER, { s: KS, glow: 3 }); const T2 = trail65(W.S, [[0.5, 0, -80], [0.5, 0, 40]], ORANGE, { s: KS, glow: 2 }); E2.key(4, 7, -6, 2.2, 0, 0xbcd0ff, 70); const A2 = mk(W.S, ETTA, 'etta2', 'determined', [0, 0, 0], 0, KS);
    return (t, d) => { E.update(t); E2.update(t); const c1 = d * 0.34, c2 = d * 0.66; const v = 7.6;
      if (t < c2) { const dist = (t < c1 ? 14 : 36) + t * v; const p = onTrail(A, T, dist); A.pose(ps(WALK(t, v, KS, 44), { nod: 10 })); E.focus(p[0], p[2]); E.key(p[0] + 5, 3.6, p[2] + 3, 2.4, 0, 0xcfe0ff, 26);
        if (t < c1) C(cam, 0, [p[0] + 9.5, 1.3, p[2] - 0.4], [0, 0, 0], [p[0], 3.2, p[2]], [0, 0, 0], 26); else C(cam, (t - c1) / (c2 - c1), [-27.5, 2.4, 14], [-26.5, 2.6, 13], [-27, 5.6, -14], [-26.6, 5.6, -14], 28); }
      else { const dist = 56 + (t - c2) * v; onTrail(A2, T2, dist); A2.pose(WALK(t, v, KS, 44)); C(cam, (t - c2) / (d - c2), W.p([10, 8, 16]), W.p([9, 7, 13]), W.p([0, 0.5, -6]), W.p([0, 1, -9]), 24); } }; },
  // 28 — Everybody's footprints go everywhere. School. The park. The candy store.
  //   Blocking: the plaza at night, every colour glowing. Etta stops in the middle of it and turns on the spot. Then three quick looks: prints fanning into the SCHOOL door; loops round a park bench; a fan into CANDY.
  //   Camera: (a) crane up over her (lens 22); (b–d) fast push-ins, one per word (lens 28–30). Scale shot (a).
  (S, cam) => { const E = MAIN(S, cam, { time: 'night' }); mainWeb(S, 2.0); mainSilver(S, 2.6); const A = etta(S, 'determined', [-4, 0, 1.4], 30); for (let i = 0; i < 4; i++) trail65(S, [...Array(25)].map((_, k) => [-20 + Math.cos(k / 24 * 6.283) * (3.4 + i * 0.9), 0, 14 + Math.sin(k / 24 * 6.283) * (2.6 + i * 0.8)]), COLS65[(i * 3 + 1) % COLS65.length], { glow: 2.2, s: 0.85 });
    return (t, d) => { E.update(t); const [i, p] = segs(t, d, [0.46, 0.64, 0.82]); A.root.rotation.y = (30 + sm(t, 0.2, d * 0.46) * 300) * D; A.pose(ps(idle(t, 1, 1), { rUp: 24, lUp: 24, nod: 14 })); face(A, t, [[0, 'determined'], [0.5, 'whoa']]);
      if (i === 0) { const k = sm(p, 0, 1); C(cam, 0, [-9 + k * 2, 2.4 + k * 12, 13 + k * 9], [0, 0, 0], [-4, 2.6 - k * 1.6, 1.4 - k * 3], [0, 0, 0], 22); } else if (i === 1) C(cam, p, [31, 2.6, 12], [33, 3.2, 6], [36, 6, -13], [36, 5, -13], 28); else if (i === 2) C(cam, p, [-13, 3.4, 26], [-15, 3.0, 22.5], [-20, 1, 14], [-20, 1.2, 14], 28); else C(cam, p, [-10.6, 2.6, 9], [-11.4, 3.2, 3], [-13, 5.4, -14], [-12, 7, -14], 28); }; },
  // 29 — The silver ones only went one way. To my house, and back.
  //   Blocking: from high above: the tangle of colours, and through the middle of it two silver lines, dead straight. Etta, tiny, stands on them and looks one way, then the other.
  //   Camera: top-down-ish, slowly turning and sinking (lens 24).
  (S, cam) => { const E = MAIN(S, cam, { time: 'night' }); mainWeb(S, 1.1, 60); const Ts = mainSilver(S, 3.6); const A = etta(S, 'thinking', [-6, 0, -3.4], 20); S.userData.dof = false;
    return (t, d) => { E.update(t); Ts.forEach(T => T.hot(1 + Math.sin(t * 4) * 0.12)); A.pose(ps(idle(t, 1, 1), { turn: sml([[0.2, 60], [d * 0.5, 60], [d * 0.5 + 0.4, -60]], t), nod: 12, rFwd: sm(t, d * 0.5, d * 0.5 + 0.4) * 70, rUp: 20 })); const k = t / d; C(cam, k, [-10, 30, 14], [-4, 24, 10], [-6, 0, -2], [-5, 0, -3], 24); cam.rotation.z += 0.12 - k * 0.2; }; },
  // 30 — And they were small. My size.
  //   Blocking: (a) ground level: one silver print; Etta's white boot comes down right beside it — a perfect match. (b) Her face: whoa … thinking.
  //   Camera: (a) macro on the boards, tiny push (lens 34); (b) low close-up (lens 38).
  (S, cam) => { const E = MAIN(S, cam, { time: 'night' }); mainWeb(S, 1.2, 40); mainSilver(S, 3.0); const A = etta(S, 'whoa', [-6.1, 0, -4.2], 96); E.key(-3, 3, 2, 0.5, 0, 0xcfe0ff, 20);
    return (t, d) => { E.update(t); const cut = d * 0.5, b = t >= cut; const st = hn([[0.1, 1], [0.5, 0]], t, x => x * x); A.pose(ps(idle(t, 0.5, 1), { rLeg: 42 * st, bob: 0, nod: 30, lean: 6, rUp: 20, lUp: 20 }, b ? { nod: -22 * sm(t, cut + 0.2, cut + 0.6) } : {})); face(A, t, [[0, 'ooh'], [cut + 0.5, 'thinking']]);
      if (!b) C(cam, t / cut, [-3.4, 0.7, -1.6], [-3.8, 0.8, -2.0], [-5.6, 0.5, -3.9], [-5.6, 0.5, -3.9], 34); else faceCam(cam, (t - cut) / (d - cut), hd(A), 84, { dist: 6.2, lens: 38, side: 0.4, up: -0.6, look: -0.1 }); shake(cam, t, 0.5, 0.15, 0.25); }; },
  // 31 — They ended at the last house on Lantern Hill. The empty one.
  //   Blocking: Etta, very small, climbs the lantern path. Above her the tall dark house against the moon, the two silver lines running straight up to its door.
  //   Camera: from down the slope, ground level, tilting up the hill (lens 22). Scale shot: low angle on something big.
  (S, cam) => { const E = HILL(S, cam, { time: 'night' }); hillSilver(S); const T = ettaUp(S); const A = etta(S, 'determined', [0, 0, 0]);
    return (t, d) => { E.update(t); const p = onTrail(A, T, 74 + t * 3.4); A.pose(ps(WALK(t, 3.4, KS, 32), { lean: 8, nod: -14 })); const k = sm(t, 0, d); E.focus(0, 20); C(cam, 0, [-1.6, slope65(44 - k * 3) + 1.3, 44 - k * 3], [0, 0, 0], [0.6, lerp(-6, 9, k), lerp(26, -6, k)], [0, 0, 0], 22); }; },
  // 32 — Boxes on the porch. One light on.
  //   Blocking: the porch: taped moving boxes (THIS SIDE UP, FRAGILE), the SOLD sign in the yard. Etta comes up the step on tiptoe and edges toward the one yellow window.
  //   Camera: pans from the boxes on the right across to the lit window on the left, Etta crossing the frame (lens 26).
  (S, cam) => { const E = HILL(S, cam, { time: 'night' }); hillSilver(S); ettaUp(S); E.key(4, 6, 4, 1.4, 0, 0xbcd0ff, 34); const A = etta(S, 'nervous', [0, 0, 0]); const W = walker(S, A, [[0.6, 0, 3], [0.6, 0, -0.11], [0.6, 0.5, -0.12], [0.6, 0.5, -1.44], [0.6, 1, -1.45], [0.2, 1, -2.4], [-3.4, 1, -4.9], [-5.2, 1, -4.9]], ORANGE, 2.6, { glow: 2, amp: 22, d0: 1.5 });
    return (t, d) => { E.update(t); const mv = W.U(t, { lean: 8, rUp: 16, lUp: 16, turn: Math.sin(t * 2) * 10 }); face(A, t, [[0, 'nervous'], [d * 0.6, 'suspicious']]); const k = sm(t, 0.1, d * 0.9); C(cam, 0, [6.6 - k * 5.4, 3.0 + k * 0.6, 5.6 - k * 0.8], [0, 0, 0], lerp3([4.6, 2.4, -3.8], [-4, 4.8, -6], k), [0, 0, 0], 24); }; },
  // 33 — Through the window, I saw a boy.
  //   Blocking: from inside the room: Etta's puffs, then her eyes, rise over the windowsill (0.3 s). In the foreground, soft, the edge of a boy with pale hair, his back to her.
  //   Camera: inside, low, pushing toward the window; then (b) her view: the boy from behind the glass, standing in front of a tall mirror (lens 32).
  (S, cam) => { const E = HILL(S, cam, { time: 'night' }); hillSilver(S); const A = etta(S, 'worried', [-4.6, 1, -4.6], 180); const F = finn(S, 'worried', FP, -59);
    return (t, d) => { E.update(t); const cut = d * 0.5, b = t >= cut; A.root.position.y = 1 - 1.5 + hn([[0.15, 0], [0.6, 1.5]], t); A.pose(ps(idle(t, 0.5, 1), { rFwd: 70, lFwd: 70, rUp: -20, lUp: -20, nod: -4 })); face(A, t, [[0, 'worried'], [0.7, 'whoa']]); F.pose(ps(idle(t, 1, 2), talk(t, 0.6), { rFwd: 30 + Math.sin(t * 3) * 10, lFwd: 10, nod: 6 }));
      if (!b) C(cam, t / cut, [-2.2, 5.0, -9.6], [-2.6, 5.0, -8.8], [-4.6, 4.8, -4.6], [-4.6, 4.9, -4.6], 30); else winIn(cam, (t - cut) / (d - cut), 32, [-3.2, 5.6, 2.4], [-3.1, 5.6, 1.2], [-3.3, 4.9, -10.4]); }; },
  // 34 — He was talking to a mirror.
  //   Blocking: Finn in front of the mirror: straightens his sweater, clears his throat, sticks out a hand to nobody, takes it back.
  //   Camera: through the window frame from the porch, slow push (lens 36).
  (S, cam) => { const E = HILL(S, cam, { time: 'night' }); const F = finn(S, 'worried', FP, -59);
    return (t, d) => { E.update(t); F.pose(ps(idle(t, 1, 2), hit([[0, { rFwd: 40, lFwd: 40, rUp: -20, lUp: -20, nod: 14 }], [0.5, { rFwd: 0, lFwd: 0, nod: -4, lean: -3 }], [d * 0.5, { rFwd: 0, lFwd: 0, nod: -4, lean: -3 }], [d * 0.5 + 0.3, { rFwd: 78, rUp: -4, lean: 6 }], [d * 0.85, { rFwd: 78, rUp: -4, lean: 6 }], [d * 0.85 + 0.3, { rFwd: 20 }]], t))); face(F, t, [[0, 'worried'], [0.5, 'determined'], [d * 0.5 + 0.2, 'fakesmile'], [d * 0.85, 'nervous']]); winIn(cam, t / d, 36); }; },
  // 35 — "Hi. I'm Finn. I'm new here."
  //   Blocking: Finn, closer. A stiff little wave at his own reflection, the words coming out too fast. The smile does not survive the sentence.
  //   Camera: through the window, tighter on his face (lens 44).
  (S, cam) => { const E = HILL(S, cam, { time: 'night' }); const F = finn(S, 'cheerful', FP, -59);
    return (t, d) => { E.update(t); F.pose(ps(idle(t, 1, 2), talk(t, t < d * 0.86 ? 1 : 0), hit([[0, { rUp: 10 }], [0.25, { rUp: 132, rFwd: 10 }], [d * 0.6, { rUp: 132 }], [d * 0.6 + 0.3, { rUp: 10, nod: 10 }]], t), { rUp: t < d * 0.6 && t > 0.25 ? Math.sin(t * 15) * 12 : 0 })); face(F, t, [[0, 'cheerful'], [d * 0.62, 'nervous']]); winIn(cam, t / d, 44, [-4.6, 5.2, 1.4], [-4.5, 5.2, 0.2], [-3.5, 5.0, -10.4]); }; },
  // 36 — "Hi. I'm Finn. Do you want to…"
  //   Blocking: take two. He offers a handshake to the mirror, gets halfway through the question — and runs out of air. (b) At the window: Etta, watching, forgets to hide.
  //   Camera: (a) through the window (lens 40); (b) inside the room looking back at her face in the window (lens 36).
  (S, cam) => { const E = HILL(S, cam, { time: 'night' }); const F = finn(S, 'happy', FP, -59); const A = etta(S, 'ooh', [-4.6, 1, -4.6], 180);
    return (t, d) => { E.update(t); const cut = d * 0.62, b = t >= cut; F.pose(ps(idle(t, 1, 2), talk(t, t < cut * 0.92 ? 1 : 0), hit([[0, { rFwd: 10 }], [0.3, { rFwd: 82, rUp: -6, lean: 8 }], [cut * 0.8, { rFwd: 82, rUp: -6, lean: 8 }], [cut * 0.8 + 0.5, { rFwd: 8, lean: 0, nod: 22 }]], t))); face(F, t, [[0, 'happy'], [cut * 0.8, 'worried'], [cut, 'frown']]); A.pose(ps(idle(t, 0.5, 1), { rFwd: 70, lFwd: 70, rUp: -20, lUp: -20, tilt: 8 * sm(t, cut, d) })); face(A, t, [[0, 'ooh'], [cut + 0.4, 'worried']]);
      A.root.visible = b; if (!b) winIn(cam, t / cut, 40, [-4.6, 5.2, 1.6], [-4.5, 5.2, 0.6], [-3.5, 4.9, -10.4]); else C(cam, (t - cut) / (d - cut), [-3.0, 5.0, -8.6], [-3.2, 5.0, -8.0], [-4.6, 4.9, -4.6], [-4.6, 4.9, -4.6], 36); }; },
  // 37 — He stopped. He sat down on a box.
  //   Blocking: Finn turns away from the mirror, walks two steps and drops onto a moving box, elbows on his knees, head down. The bare bulb swings a little.
  //   Camera: through the window, wide enough for the whole room; slow pull back (lens 30).
  (S, cam) => { const E = HILL(S, cam, { time: 'night' }); const F = finn(S, 'frown', FP, -59); const SP = [-3.6, 2.5 - 1.5 * KS, -14.3];
    return (t, d) => { E.update(t); const T1 = Math.min(1.0, d * 0.4), T2 = T1 + 0.4; const k = sm(t, 0.15, T1), s = hn([[T1, 0], [T2, 1]], t, x => x * x * (3 - 2 * x)); F.root.position.set(lerp(FP[0], SP[0], k), lerp(1, SP[1], s), lerp(FP[2], SP[2], k)); F.root.rotation.y = lerp(-59, 0, k) * D; F.pose(ps(k < 1 && k > 0 ? WALK(t, 2.4, KS, 22) : idle(t, 0.8, 2), { rLeg: 88 * s, lLeg: 88 * s, lean: 26 * s, nod: 14 + 20 * s, rFwd: 30 * s, lFwd: 30 * s, rUp: -8 * s, lUp: -8 * s }, t > T2 ? { bob: -0.05 * Math.exp(-(t - T2) * 6) } : {})); face(F, t, [[0, 'frown'], [T2, 'sad']]);
      winIn(cam, t / d, 32, [-4.2, 5.2, 0.6], [-4.3, 5.3, 2.2], [-3.6, 4.1, -13]); }; },
  // 38 — He practiced it every night. Then he walked all the way to my door.
  //   Blocking: (a) Finn, alone and small, walks down the lantern path toward the glowing town, his silver prints the only ones on the hill. (b) Etta's garden path: he comes through the gate, looks up at the house, keeps walking.
  //   Camera: (a) from below on the slope, wide, the house and the moon above him (lens 22); (b) from the porch, low, he walks at us (lens 28). Scale shot (a): a tiny figure in a vast landscape.
  (S, cam) => { const E = HILL(S, cam, { time: 'night' }); const Td = trail65(S, [[2.0, 1, -4.5], [2.0, 1, -1.45], [2.0, 0.5, -1.44], [2.0, 0.5, -0.12], [2.0, 0, -0.11], [0.7, 0, 7], [0.7, 0, 14], [0.7, -46, 106]], SILVER, { s: KS, glow: 3, y: 0.13 }); const F = finn(S, 'worried', [0, 0, 0]);
    const W = sub(S); const E2 = lane65(W.S, { time: 'night' }); const T2 = trail65(W.S, rev(porchPts(0.5, -4.5, 8.6, [[0.6, 0, 13], [34, 0, 15]])), SILVER, { s: KS, glow: 3 }); const F2 = mk(W.S, FINN, 'finn2', 'nervous', [0, 0, 0], 0, KS); E2.gate(1);
    return (t, d) => { E.update(t); E2.update(t); const cut = d * 0.5, b = t >= cut;
      if (!b) { const p = onTrail(F, Td, 30 + t * 3.0); F.pose(ps(WALK(t, 3.0, KS, 30), { nod: 12, lean: 2 })); E.focus(0, 24); E.key(3, p[1] + 5, p[2] + 6, 0.8, 0, 0xcfe0ff, 30); const k = t / cut; C(cam, k, [-1.8, slope65(46) + 1.3, 46], [-1.6, slope65(44) + 1.5, 44], [0.9, 2, 14], [0.9, 1, 16], 22); }
      else { const u = t - cut; const off = T2.len - 17.4; const p = onTrail(F2, T2, off + 4.4 + u * 2.6); F2.pose(ps(WALK(t, 2.6, KS, 28), { nod: -8 + sm(u, 0.6, 1.1) * 18, rFwd: 10 })); face(F2, t, [[0, 'nervous'], [cut + 0.9, 'worried']]); C(cam, u / (d - cut), W.p([-1.6, 1.9, -2.4]), W.p([-1.9, 2.3, -3.0]), W.p([0.5, 3.4, 5]), W.p([0.5, 3.6, 3]), 28); } }; },
  // 39 — And every night, he couldn't knock.
  //   Blocking: Etta's porch. (a) From the side: Finn at her door under the porch lamp, fist up beside the frosted glass — it shakes. (b) From the door itself: his face. The fist comes down. His head drops. He turns away.
  //   Camera: (a) 3/4 from the right rail, the silver puddle under his boots (lens 30); (b) the door's point of view, close, slow push (lens 36). This is the other side of line 22.
  (S, cam) => { const E = LANE(S, cam, { time: 'night' }); silverIn(S, 2.4); silverOut(S, 2.4); puddle65(S, [0, 1.04, -4.8], SILVER, 34, 1.0, KS, 2.0); const F = finn(S, 'nervous', [0.1, 1, -4.9], 180); E.glass(0.9, 0xffd8a0);
    return (t, d) => { E.update(t); const cut = d * 0.36, b = t >= cut; const T1 = cut + (d - cut) * 0.25, T2 = cut + (d - cut) * 0.72; const k = sm(t, T1, T1 + 0.6), g = sm(t, T2, T2 + 0.5); E.door(b ? 1 : 0); F.root.rotation.y = (180 - g * 70) * D;
      F.pose(ps(idle(t, 0.8, 2), { rFwd: 106 * (1 - k), rUp: -8 * (1 - k) + (t < T1 ? Math.sin(t * 28) * 2.4 : 0), nod: 2 + k * 22, lean: 4 * (1 - k) + k * 6, turn: -g * 20 })); face(F, t, [[0, 'nervous'], [T1 + 0.25, 'frown'], [T2, 'sad']]);
      if (!b) C(cam, t / cut, [6.6, 4.9, -2.6], [6.0, 4.9, -3.0], [0.2, 4.4, -5.4], [0.2, 4.5, -5.4], 30); else { const u = (t - cut) / (d - cut); C(cam, u, [0.6, 4.8, -9.8], [0.5, 4.8, -9.3], [0.1, 4.6, -4.9], [0.1, 4.5, -4.9], 24); } }; },
  // 40 — I looked back at the town.
  //   Blocking: Etta has backed down onto the path. She turns away from the house, and the whole valley is in front of her: hundreds of lit windows and a web of every colour.
  //   Camera: behind her on the porch, rising over her shoulder to the town (lens 22). Scale shot / over-the-shoulder.
  (S, cam) => { const E = HILL(S, cam, { time: 'night' }); hillSilver(S); ettaUp(S, 2, [[0.1, 0, 5], [1.0, 0, 4.4]]); const A = etta(S, 'worried', [1.0, 0, 4.6], 180);
    return (t, d) => { E.update(t); A.root.rotation.y = (180 - sm(t, 0.1, 0.9) * 180) * D; A.pose(ps(idle(t, 1, 1), { rUp: 8, lUp: 8 })); const k = sm(t, 0, d); C(cam, 0, [-1.6 + k * 0.6, 4.0 + k * 2.6, -1.6 - k * 0.6], [0, 0, 0], [2.2, 3 - k * 9, 12 + k * 60], [0, 0, 0], 22); }; },
  // 41 — Everybody already had their paths. He didn't know where his could go.
  //   Blocking: (a) the town from the hill, long lens: lines of every colour crossing and re-crossing between the lit houses. (b) The hill path at her feet: one pair of silver lines, alone, running down into all that.
  //   Camera: (a) slow drift across the valley (lens 44); (b) tilt down from the town to the silver at her boots (lens 24).
  (S, cam) => { const E = HILL(S, cam, { time: 'night' }); const Ts = hillSilver(S, 3.4); ettaUp(S, 2, [[0.1, 0, 5], [1.0, 0, 4.4]]); const A = etta(S, 'sad', [1.0, 0, 4.6], 0); S.userData.dof = false;
    return (t, d) => { E.update(t); const cut = d * 0.45, b = t >= cut; A.pose(ps(idle(t, 1, 1), { nod: b ? sm(t, cut, d) * 26 : 0 })); Ts.forEach(T => T.hot(1 + Math.sin(t * 4) * 0.1));
      if (!b) C(cam, t / cut, [-6, 7, 6], [-2, 7, 6], [-60, -46, 330], [10, -46, 330], 44); else { const k = sm(t, cut, d); C(cam, 0, [4.4, 6.2, 0.6], [0, 0, 0], [0.4, lerp(-30, -3, k), lerp(90, 20, k)], [0, 0, 0], 24); } }; },
  // 42 — But why my door?
  //   Blocking: Etta, close, the town's glow on her face and the tall house behind her. She tilts her head; she really doesn't know.
  //   Camera: low close-up from the valley side, slow push (lens 40).
  (S, cam) => { const E = HILL(S, cam, { time: 'night' }); hillSilver(S); const A = etta(S, 'thinking', [1.0, 0, 4.6], 0); E.key(3, 3.4, 10, 0.55, 0, 0xffd8b0, 22);
    return (t, d) => { E.update(t); A.pose(ps(idle(t, 0.8, 1), hit([[0, { tilt: 0 }], [d * 0.45, { tilt: 12, turn: -14, nod: -4 }]], t))); face(A, t, [[0, 'thinking'], [d * 0.5, 'confused']]); faceCam(cam, t / d, hd(A), 16, { dist: 6.2, lens: 40, side: 0.5, up: -0.6, look: -0.1 }); }; },
  // 43 — Then I looked down at my own footprints.
  //   Blocking: her eyes drop. (b) From above: her white boots on the path, and behind her, coming up the hill beside the two silver lines, one line of orange.
  //   Camera: (a) close, the head tips forward (lens 38); (b) high angle over her shoulder down the slope (lens 24).
  (S, cam) => { const E = HILL(S, cam, { time: 'night' }); hillSilver(S, 2.4); const T = ettaUp(S, 2.6, [[0.1, 0, 5], [1.0, 0, 4.4]]); const A = etta(S, 'confused', [1.0, 0, 4.6], 0); E.key(3, 3.4, 10, 0.55, 0, 0xffd8b0, 22);
    return (t, d) => { E.update(t); const cut = d * 0.45, b = t >= cut; A.pose(ps(idle(t, 0.8, 1), { nod: sm(t, 0.15, cut * 0.9) * 30, rUp: 8, lUp: 8 })); face(A, t, [[0, 'confused'], [cut * 0.8, 'ooh']]); T.hot(1 + Math.sin(t * 5) * 0.12);
      if (!b) faceCam(cam, t / cut, hd(A), -14, { dist: 6.2, lens: 38, side: -0.4, up: 0.3 }); else C(cam, (t - cut) / (d - cut), [3.4, 7.4, -0.6], [3.0, 8.4, -1.4], [0.6, 0, 9], [0.4, -4, 22], 24); }; },
  // 44 — Home. School. Home. One straight orange line.
  //   Blocking: the town below, her part of it: a house marked HOME, a school marked SCHOOL, and between them a single orange line, ruler-straight, worn bright. Nothing branches off it.
  //   Camera: long lens from the hill, whipping HOME → SCHOOL → HOME on the words, then pulling back to show the whole line (lens 50 → 34).
  (S, cam) => { const E = HILL(S, cam, { time: 'night' }); S.userData.dof = false; const a = [-70, -45.4, 190], b = [70, -45.4, 250]; const L = Math.hypot(b[0] - a[0], b[2] - a[2]); const ln = new THREE.Mesh(new THREE.PlaneGeometry(9, L), new THREE.MeshBasicMaterial({ color: 0xff8a1e, toneMapped: false, fog: false })); ln.material.color.multiplyScalar(2.6); ln.position.set(0, -45.3, 220); ln.rotation.set(-Math.PI / 2, 0, -Math.atan2(b[0] - a[0], b[2] - a[2])); S.add(ln);
    const mark = (p, text, col) => { const g = new THREE.Group(); g.position.set(p[0], -46, p[2]); S.add(g); const h = new THREE.Mesh(new THREE.BoxGeometry(22, 18, 18), new THREE.MeshStandardMaterial({ color: col, roughness: 1 })); h.position.y = 9; g.add(h); const r = new THREE.Mesh(new THREE.ConeGeometry(17, 9, 4), new THREE.MeshStandardMaterial({ color: 0x3a3048 })); r.position.y = 22.5; r.rotation.y = Math.PI / 4; g.add(r); for (const sx of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 5.4), new THREE.MeshBasicMaterial({ color: 0xffc86a, toneMapped: false, side: THREE.DoubleSide })); w.material.color.multiplyScalar(1.8); w.position.set(sx * 5, 9, -9.1); w.rotation.y = Math.PI; g.add(w); } const lb = label55([text], { w: 30, h: 9, bg: '#1a2a5a', fg: '#ffffff', frame: '#ffffff', glow: 1.6 }); lb.position.set(0, 36, 0); lb.rotation.y = Math.PI; lb.material.fog = false; g.add(lb); return g; }; mark(a, 'HOME', 0x3a9a9a); mark(b, 'SCHOOL', 0x9a4a3a);
    return (t, d) => { E.update(t); ln.material.color.setHex(0xff8a1e).multiplyScalar(2.4 + Math.sin(t * 5) * 0.3); const k = sml([[0, 0], [d * 0.16, 0], [d * 0.26, 1], [d * 0.36, 1], [d * 0.46, 0], [d * 0.56, 0], [d, 0.5]], t); const z = sm(t, d * 0.56, d); C(cam, 0, [0, 9 + z * 6, 8 - z * 10], [0, 0, 0], [lerp(a[0], b[0], k), -34 - z * 10, lerp(a[2], b[2], k)], [0, 0, 0], 50 - z * 18); }; },
  // 45 — He'd picked the only kid with a path as small as his.
  //   Blocking: Etta, close. It lands: stunned … and then something softer. She turns her head back to the house: behind her, small in its yellow window, a boy sitting on a box.
  //   Camera: from the valley side, close on her with the lit window over her shoulder; push (lens 36).
  (S, cam) => { const E = HILL(S, cam, { time: 'night' }); hillSilver(S); ettaUp(S, 2, [[0.1, 0, 5], [1.0, 0, 4.4]]); const A = etta(S, 'whoa', [1.4, 0, 5.2], 0); E.key(4, 3.4, 11, 0.55, 0, 0xffd8b0, 22); const F = finn(S, 'sad', [-3.6, 2.5 - 1.5 * KS, -14.3], 0);
    return (t, d) => { E.update(t); F.pose(ps(idle(t, 0.8, 2), { rLeg: 88, lLeg: 88, lean: 26, nod: 34, rFwd: 30, lFwd: 30 })); const k = sm(t, d * 0.68, d * 0.95); A.pose(ps(idle(t, 0.8, 1), { turn: -38 * k, nod: -4 * k })); face(A, t, [[0, 'whoa'], [d * 0.38, 'softsmile']]); C(cam, t / d, [3.6, 3.2, 12.6], [3.2, 3.4, 11.4], [1.0, 4.0, 5.2], [0.8, 4.1, 5.2], 36); }; },
];
function segs(t, d, cuts) { let i = 0; while (i < cuts.length && t >= cuts[i] * d) i++; const a = i ? cuts[i - 1] * d : 0, b = i < cuts.length ? cuts[i] * d : d; return [i, (t - a) / (b - a)]; }
