// Episode 042 (The Desert Closes at Six) — lines 2–26: the rule, the cactuses clock out, Lloyd and the ranger, Earl and his sand, the car, the run, rush hour, the mirage, the curl.
import * as THREE from 'three';
import { POSES, SIT, idle, walk, run, D, camPath as C, seg, hit, track, talk, lookAt, anticipate, pinky, sitOn, cactus42, vac42, car42, bus42, DES42 } from '../../engine/kit.js';
import { lloyd, ranger, earl, ps, ramp, sm, lerp, place, faceCam, hd, allow, hold, hn, lin, sml, shake, rumble, look, face, clamp01, V, W, carry, aim, cw, cidle, cp, cset, herd, burst } from './common.js';

const SH = DES42.shack;                      // Earl's shack origin (front wall centre)
export const PORCH = [SH[0] + 4.2, 2.0, SH[1] + 2.1];      // rocking-chair seat (world)
export const LATE = { time: 'golden', sun: [-80, 12, 30] };
export const DUSK = { time: 'dusk' };
// Earl in his rocking chair
export const seatEarl = (S, E, f = 'suspicious') => { const A = earl(S, f, [PORCH[0], 0, PORCH[2]], -17); sitOn(A, PORCH[1] / 0.98 + 0.05); return A; };
const ROCK = (E, A, t, k = 1) => { const a = Math.sin(t * 1.9) * 0.05 * k; E.shack.userData.chair.rotation.x = a; return { lean: -a / D * 0.6 }; };
const CROSS = { rFwd: 50, lFwd: 50, rUp: -30, lUp: -30 };
// the vacuum demo: wand down at the sand in front of Lloyd
const SWEEP = (t) => ({ rFwd: 52 + Math.sin(t * 5) * 10, rUp: -6, lean: 14 + Math.sin(t * 5) * 3, nod: 18 });
export const RUNV = (t, k = 1) => ps(run(t, 1.7, 46), { rFwd: 0 }, { lean: 6 * k });
// Lloyd runs carrying the canister: the right arm hangs with the weight instead of pumping
export const lug = (t, sp = 1.7) => { const r = run(t, sp, 46); return { ...r, rFwd: 8 + Math.sin(t * 8 * sp) * 6, rUp: 6 }; };

export const SHOTS_A = [
  // 2 — In this world, the desert closes at six.
  //   Blocking: (a) the OPEN 6 AM – 6 PM board swinging under THE DESERT sign, the ranger below it tapping her watch as a cactus waddles out past her. (b) the whole gate from outside, low sun behind it, cactuses filing out, the ranger waving them through.
  //   Camera: (a) close on the board, tilt down to the ranger, lens 34; (b) low wide crane up, lens 20.
  (S, cam) => { const E = W(S, cam, { at: [4, 2] }); const R = ranger(S, 'stern', [3.2, 0, 5.2], 70); const H = herd(S, 5, { seed: 2 }); E.key(12, 8, 8, 1.2); E.key(10, 12, 0, 1.6, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); E.hang.rotation.x = Math.sin(t * 5) * 0.16 * Math.exp(-t * 0.5);
      R.pose(ps(idle(t), hit([[0, { lFwd: 60, lUp: -20, nod: 14 }], [0.3, { lFwd: 96, lUp: -34, nod: 24 }], [d * 0.5, { lFwd: 96, lUp: -34, nod: 20 }], [d * 0.62, { rUp: 60, nod: 0 }], [d, { rUp: 74 }]], t), k ? { rFwd: Math.sin(t * 9) * 12, turn: -30 } : {})); face(R, t, [[0, 'stern'], [d * 0.6, 'flat']]);
      H.forEach((P, i) => { cset(P, -16 + i * 6.5 + t * 4.2, [-2.6, 1.2, -1.0, 2.4, -3.0][i], 90); P.pose(cp(cw(t, P.k, P.ph), cidle(t, P.ph))); });
      if (k === 0) C(cam, q, [15, 9.6, 5], [14, 6.4, 6.4], [0, 9.6, 0.5], [1.5, 6.0, 3.6], 34); else C(cam, q, [36, 1.6, 10], [33, 4.6, 11], [0, 8.5, 0], [0, 9.5, 0], 20); }; },
  // 3 — At five thirty, the cactuses clock out.
  //   Blocking: a queue of cactuses at the PUNCH OUT clock; the front one punches its card (arm snaps out), turns and waddles off toward the gate; the queue shuffles up one place.
  //   Camera: low 3/4 from the road side, slow push toward the clock, lens 26.
  (S, cam) => { const E = W(S, cam, { at: [-12, -5] }); const H = herd(S, 6, { seed: 5 }); const Q0 = [[-10.2, -6.6], [-13.4, -5.2], [-16.6, -3.8], [-19.8, -2.4], [-23, -1.0], [-26.2, 0.4]]; E.key(-6, 5, 1, 1.0);
    return (t, d) => { E.update(t); const go = sm(t, 0.75, 1.5), sh = sm(t, 0.9, 1.7);
      H.forEach((P, i) => { if (i === 0) { cset(P, Q0[0][0] + go * 9, Q0[0][1] + go * 0.6, 180 - go * 90); P.pose(cp(cidle(t, 1), { aL: hn([[0.2, 0], [0.42, 80], [0.62, 10]], t), lean: hn([[0.2, 0], [0.42, 8], [0.7, 0]], t) }, go > 0.05 && go < 1 ? cw(t, 1.1) : {})); }
        else { const a = Q0[i], b = Q0[i - 1]; cset(P, lerp(a[0], b[0], sh), lerp(a[1], b[1], sh), 112); P.pose(cp(cidle(t, P.ph), sh > 0.02 && sh < 0.98 ? cw(t, 1, P.ph) : {}, { look: [0.6, 0.1] })); } });
      C(cam, t / d, [-3.2, 3.0, 4.0], [-4.4, 3.4, 2.6], [-12.5, 4.2, -6.4], [-12, 4.6, -7.0], 24); }; },
  // 4 — They carry little lunchboxes. Nobody talks about it.
  //   Blocking: (a) three cactuses waddle toward the gate, lunchboxes swinging under their arms; (b) the ranger tips her hat to each one as it passes behind her — eyes front, no comment.
  //   Camera: (a) low tracking close on the lunchboxes, lens 34; (b) 3/4 close-up on the ranger, lens 36.
  (S, cam) => { const E = W(S, cam, { at: [-4, 2] }); const R = ranger(S, 'flat', [-2.6, 0, 6.0], 20); const H = [0, 1, 2, 3].map(i => cactus42(S, { h: [6.4, 5.2, 7.0, 5.6][i], seed: i + 11, item: 'lunchbox', flower: i === 1 })); E.key(0, 5, 12, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); H.forEach((P, i) => { const x = -22 + i * 5.2 + t * 4.4; cset(P, x, [1.2, -1.6, 0.8, -2.4][i], 90); P.pose(cp(cw(t, 1, i * 1.7), cidle(t, i))); });
      R.pose(ps(idle(t), k ? hit([[d * 0.56, {}], [d * 0.68, { rFwd: 118, rUp: -8, nod: 10 }], [d * 0.86, { rFwd: 118, rUp: -8, nod: 4 }], [d, {}]], t) : {}, { turn: 8 })); face(R, t, [[0, 'flat'], [d * 0.8, 'stern']]);
      if (k === 0) { const x = -17 + t * 4.4; C(cam, q, [x + 2.5, 1.9, 8.6], [x + 3.6, 2.1, 8.0], [x, 2.7, 1], [x + 1.2, 2.9, 1], 34); } else faceCam(cam, q, hd(R), 20, { lens: 36, side: 0.5, dist: 6.6 }); }; },
  // 5 — I'm Lloyd. I sell vacuum cleaners, door to door.
  //   Blocking: outside the gate, by his mustard sales wagon (LLOYD'S VACUUMS on the roof): (a) Lloyd hoists the red canister out and plants it; (b) he straightens his tie and gives us the full salesman grin.
  //   Camera: (a) medium push, lens 26; (b) close-up, lens 36.
  (S, cam) => { const E = W(S, cam, { at: [20, 2] }); const car = car42(S); car.g.position.set(24, 0, -3.5); car.g.rotation.y = Math.PI; const A = lloyd(S, 'cheerful', [18.5, 0, 5], 8); const V = vac42(S); E.key(22, 6, 14, 1.3);
    return (t, d) => { const [k, q] = seg(t, d, [0.46]); E.update(t); const up = hn([[0.1, 0], [0.5, 1], [0.8, 0]], t);
      A.pose(ps(idle(t), k === 0 ? { rFwd: 20 + up * 30, rUp: 6, lean: 8 - up * 8 } : hit([[d * 0.46, { lFwd: 0 }], [d * 0.6, { lFwd: 118, lUp: -26, nod: 6 }], [d * 0.84, { lFwd: 118, lUp: -26 }], [d, { lFwd: 20 }]], t), k ? talk(t, 0.6) : {})); face(A, t, [[0, 'cheerful'], [d * 0.46, 'happy'], [d * 0.72, 'cheese']]);
      if (k === 0) carry(V, A, { dy: 0 }); else { V.g.position.set(22.6, 0, 5.6); V.g.rotation.y = 0.5; } V.wand.visible = false;
      if (k === 0) C(cam, q, [25.5, 3.0, 16.5], [24, 3.3, 15], [20, 3.4, 2], [19.6, 3.6, 2], 26); else faceCam(cam, q, hd(A), 8, { lens: 36, side: 0.4, dist: 7.8 }); }; },
  // 6 — And the desert has exactly one door.
  //   Blocking: the gate from outside, tiny Lloyd walking up to it with his vacuum; the fence runs off to both horizons; the sun sits behind the sign.
  //   Camera: very low wide, slow crane up, lens 18 (scale shot).
  (S, cam) => { const E = W(S, cam, { at: [8, 0], area: 60 }); const A = lloyd(S, 'happy', [16, 0, 1], -90); const V = vac42(S); const R = ranger(S, 'stern', [3.2, 0, 5.2], 80); E.key(10, 13, 0, 2.2, 0); S.userData.creep = 2;
    return (t, d) => { E.update(t); place(A, 17 - t * 3.6, 0, 1, -90); A.pose(ps(walk(t, 0.75, 34), { rFwd: 6, rUp: 6 })); carry(V, A); R.pose(ps(idle(t), CROSS));
      C(cam, t / d, [52, 1.0, 5.5], [47, 2.4, 4.5], [0, 8.5, 0], [0, 10.5, 0], 18); }; },
  // 7 — "We close at six. Sharp," said the ranger.
  //   Blocking: the ranger (facing Lloyd, who stands off-frame right) raises her wrist and taps her watch twice on "Sharp".
  //   Camera: 3/4 close-up from her left, slow push, lens 36.
  (S, cam) => { const E = W(S, cam, { at: [5, 5] }); const R = ranger(S, 'stern', [2.5, 0, 5], 90); const A = lloyd(S, 'happy', [8.6, 0, 5], -90); const V = vac42(S); V.g.position.set(8.6, 0, 1.8); V.wand.visible = false; E.key(9, 6, 10, 1.1);
    return (t, d) => { E.update(t); R.pose(ps(idle(t), talk(t), hit([[0.2, { lFwd: 20 }], [0.6, { lFwd: 92, lUp: -30, nod: 8 }], [d * 0.62, { lFwd: 92, lUp: -30, nod: 8 }], [d * 0.7, { lFwd: 98, lUp: -30, nod: 16 }], [d * 0.8, { lFwd: 92, lUp: -30, nod: 6 }], [d * 0.9, { lFwd: 98, lUp: -30, nod: 16 }]], t))); face(R, t, [[0, 'stern'], [d * 0.6, 'eyebrow']]);
      A.pose(ps(idle(t), look(lookAt(A, hd(R))))); faceCam(cam, t / d, hd(R), 52, { lens: 36, side: 0.3, dist: 6.6 }); }; },
  // 8 — "What happens at six?"
  //   Blocking: Lloyd, still smiling, one eyebrow up, a small open-hand shrug.
  //   Camera: 3/4 close-up from his right, lens 38.
  (S, cam) => { const E = W(S, cam, { at: [5, 5] }); const R = ranger(S, 'stern', [2.5, 0, 5], 90); const A = lloyd(S, 'eyebrow', [8.6, 0, 5], -90); E.key(3, 6, 10, 1.1);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), talk(t), hit([[0.1, {}], [0.4, { lUp: 34, lFwd: 30, tilt: 8 }], [d, { lUp: 28, lFwd: 26, tilt: 6 }]], t))); R.pose(ps(idle(t), CROSS)); faceCam(cam, t / d, hd(A), -52, { lens: 38, side: -0.3, dist: 6.4 }); }; },
  // 9 — "Just don't be here at six."
  //   Blocking: the ranger leans in a little, dead flat; her eyes go past him to the horizon and back.
  //   Camera: tighter close-up, push, lens 44.
  (S, cam) => { const E = W(S, cam, { at: [5, 5] }); const R = ranger(S, 'flat', [2.5, 0, 5], 90); const A = lloyd(S, 'happy', [8.6, 0, 5], -90); E.key(9, 6, 10, 1.1); A.root.visible = false;
    return (t, d) => { E.update(t); R.pose(ps(idle(t, 0.5), talk(t, 0.8), CROSS, hit([[0, { lean: 0 }], [0.5, { lean: 7, nod: 6 }], [d, { lean: 8, nod: 4 }]], t))); face(R, t, [[0, 'flat'], [d * 0.7, 'stern']]); faceCam(cam, t / d, hd(R), 60, { lens: 44, side: 0.2, dist: 6.2, push: 1.1 }); }; },
  // 10 — It was five o'clock. I only had one customer.
  //   Blocking: (a) the barrier is up; the wagon rolls in under THE DESERT sign past the ranger, who watches it go. (b) the wagon, a speck with a dust tail, on a road that runs to the edge of the world.
  //   Camera: (a) low inside the gate, pan with the car, lens 24; (b) high wide, pulling back, lens 18 (scale shot).
  (S, cam) => { const E = W(S, cam, { at: [-10, 0], area: 70 }); const car = car42(S); car.g.rotation.y = Math.PI; const R = ranger(S, 'stern', [2.8, 0, 9.4], -40); const dust = burst(S, 16), d2 = burst(S, 16); S.userData.creep = -1;
    return (t, d) => { const [k, q] = seg(t, d, [0.44]); E.update(t); const x = k === 0 ? 20 - t * 26 : -70 - (t - d * 0.44) * 22; car.g.position.set(x, Math.abs(Math.sin(t * 13)) * 0.06, k ? 0 : -1); E.focus(k ? -90 : -6, 0);
      R.pose(ps(idle(t), look(lookAt(R, [x, 3, 0]), 0.9), CROSS)); dust([x + 8, 0.6, car.g.position.z], (t * 1.6) % 1, { s: k ? 3 : 1.6, spread: 4 }); d2([x + 14, 0.6, car.g.position.z], (t * 1.6 + 0.5) % 1, { s: k ? 4 : 2, spread: 5 });
      if (k === 0) C(cam, q, [-13, 2.0, 10.5], [-17, 2.4, 9], [8, 6, -1], [-6, 5, -1], 24); else C(cam, q, [-52, 20, 46], [-44, 30, 60], [-92, 0, -4], [-96, 0, -8], 18); }; },
  // 11 — Earl. He lives two miles in, all alone.
  //   Blocking: Earl in his rocking chair on the porch of a plank shack half buried in sand (sign: NO SALESMEN), arms crossed, watching Lloyd walk up with the vacuum (foreground, back to us).
  //   Camera: low wide from the road, push in past Lloyd toward Earl, lens 24.
  (S, cam) => { const E = W(S, cam, { at: [SH[0], SH[1] + 6] }); const A = seatEarl(S, E); const L = lloyd(S, 'cheerful', [-187, 0, -6], -50); const V = vac42(S); E.key(-194, 6, -8, 1.2);
    return (t, d) => { E.update(t); A.pose(ps(SIT, idle(t, 0.5), CROSS, ROCK(E, A, t), look(lookAt(A, hd(L)), 0.5))); face(A, t, [[0, 'suspicious'], [d * 0.6, 'grumpy']]);
      const w = sm(t, 0, d * 0.8); place(L, -185.5 - w * 2.6, 0, -4.6 - w * 3.4, -42); L.pose(ps(w < 0.98 ? walk(t, 0.8, 34) : idle(t), { rFwd: 6, rUp: 6 }, w > 0.9 ? { lUp: 60 } : {})); carry(V, L);
      C(cam, t / d, [-183.5, 2.6, 7], [-185.5, 3.0, 4.6], [-197, 4.4, -16], [-196.6, 4.6, -16], 24); }; },
  // 12 — "Does it pick up sand?" asked Earl.
  //   Blocking: Earl stops rocking, leans forward and jabs a gloved finger at the vacuum; one eyebrow climbs.
  //   Camera: close-up from his front-left, slow push, lens 36.
  (S, cam) => { const E = W(S, cam, { at: [SH[0], SH[1] + 6] }); const A = seatEarl(S, E); E.key(-194, 6, -8, 1.3);
    return (t, d) => { E.update(t); A.pose(ps(SIT, idle(t, 0.5), talk(t), hit([[0, { lFwd: 50, lUp: -30, rFwd: 50, rUp: -30 }], [0.5, { lFwd: 50, lUp: -30, rFwd: 84, rUp: 4, lean: 12, nod: 4 }], [d, { lFwd: 50, lUp: -30, rFwd: 80, rUp: 4, lean: 10 }]], t), { rFwd: Math.sin(t * 12) * 3 })); face(A, t, [[0, 'suspicious'], [d * 0.55, 'eyebrow']]);
      faceCam(cam, t / d, hd(A, -0.2), 12, { lens: 36, side: 0.3, dist: 6.8 }); }; },
  // 13 — "Sir, it picks up everything!"
  //   Blocking: Lloyd, pitchman to the camera in front of the porch, whips the wand up over his head like a sword; Earl behind him on the porch is unmoved.
  //   Camera: low medium, push in, lens 26.
  (S, cam) => { const E = W(S, cam, { at: [SH[0], SH[1] + 8] }); const A = seatEarl(S, E, 'unimpressed'); const L = lloyd(S, 'cheese', [-189.4, 0, -7.6], 6); const V = vac42(S); V.g.position.set(-186.2, 0, -8.2); V.g.rotation.y = -0.6; E.key(-190, 6, 0, 1.3);
    return (t, d) => { E.update(t); A.pose(ps(SIT, idle(t, 0.5), CROSS, ROCK(E, A, t))); const up = hn([[0.15, 0], [0.5, 1]], t);
      L.pose(ps(idle(t), talk(t), anticipate(t, 0.2), { rFwd: 40, rUp: 6 + up * 128, lUp: 30 * up, lean: -4 * up })); L.root.updateMatrixWorld(true); aim(V, L, 6, 20 + up * 62); V.hose(V.nose(), pinky(L, 'R'), 0.6);
      C(cam, t / d, [-190.2, 2.4, 3.2], [-190.6, 2.8, 2.0], [-191.6, 5.0, -8.6], [-191.6, 5.4, -8.6], 26); }; },
  // 14 — So he made me prove it.
  //   Blocking: (a) Earl sweeps one arm across everything he owns; (b) Lloyd follows the gesture — grin frozen, then gone.
  //   Camera: (a) close on Earl, lens 34; (b) close-up on Lloyd turning his head, lens 38.
  (S, cam) => { const E = W(S, cam, { at: [SH[0], SH[1] + 8] }); const A = seatEarl(S, E, 'smug'); const L = lloyd(S, 'cheese', [-192.4, 0, -7.6], 14); E.key(-190, 6, 0, 1.3);
    return (t, d) => { const [k, q] = seg(t, d, [0.48]); E.update(t); A.pose(ps(SIT, idle(t, 0.5), hit([[0, { lUp: 10 }], [0.35, { lUp: 80, turn: 20, bodyTurn: 10 }], [d * 0.48, { lUp: 84, turn: -24, bodyTurn: -14 }]], t)));
      L.pose(ps(idle(t), { turn: sml([[d * 0.5, 0], [d * 0.72, -50], [d * 0.95, 44]], t), lUp: 20 })); face(L, t, [[0, 'cheese'], [d * 0.62, 'stunned'], [d * 0.88, 'appalled']]); L.root.visible = k === 1; A.root.visible = k === 0;
      if (k === 0) faceCam(cam, q, hd(A, -0.2), 14, { lens: 28, side: -0.6, dist: 9.4 }); else faceCam(cam, q, hd(L), 14, { lens: 38, side: 0.2 }); }; },
  // 15 — Earl owns a lot of sand.
  //   Blocking: a tiny Lloyd vacuuming the foot of a dune, dunes to the horizon in every direction, the shack a matchbox beside him.
  //   Camera: high wide pulling up and away, lens 18 (scale shot).
  (S, cam) => { const E = W(S, cam, { at: [-196, -8], area: 80 }); const A = seatEarl(S, E, 'chill'); const L = lloyd(S, 'worried', [-186, 0, -9], -120); const V = vac42(S); V.g.position.set(-184, 0, -6.5); S.userData.creep = -1;
    return (t, d) => { E.update(t); A.pose(ps(SIT, idle(t), ROCK(E, A, t, 2))); L.pose(ps(idle(t), SWEEP(t * 2))); L.root.updateMatrixWorld(true); aim(V, L, -120, -42); V.hose(V.nose(), pinky(L, 'R'), 0.5);
      C(cam, t / d, [-164, 12, 16], [-152, 24, 30], [-198, 2, -16], [-200, 2, -18], 18); }; },
  // 16 — Forty minutes later, he said, "I'll think about it."
  //   Blocking: (a) Lloyd, wrecked, tie over his shoulder, leaning on a vacuum whose bag has swollen to twice its size; (b) Earl, rocking, takes his time: "I'll think about it."
  //   Camera: (a) medium push on Lloyd, lens 28; (b) close-up on Earl, lens 36.
  (S, cam) => { const E = W(S, cam, { ...LATE, at: [SH[0], SH[1] + 8] }); const A = seatEarl(S, E, 'chill'); const L = lloyd(S, 'exhausted', [-192.4, 0, -7.6], 14); const V = vac42(S); V.g.position.set(-188.6, 0, -8.4); V.g.rotation.y = -0.6; V.g.scale.set(1.9, 2.0, 1.5); V.wand.visible = false; E.key(-190, 6, 0, 1.3);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); V.g.scale.set(1.9 + Math.sin(t * 6) * 0.04, 2.0 + Math.sin(t * 6 + 1) * 0.05, 1.5);
      A.pose(ps(SIT, idle(t, 0.5), k ? talk(t, 0.8) : {}, CROSS, ROCK(E, A, t, 1.5))); face(A, t, [[0, 'chill'], [d * 0.85, 'smug']]);
      L.pose(ps(idle(t, 1.5), { nod: 10, tilt: -12, bodyTilt: -5, rUp: 4, lUp: 4, bob: Math.sin(t * 5) * 0.06, lean: 9 + Math.sin(t * 5) * 3 })); face(L, t, [[0, 'exhausted'], [d * 0.9, 'appalled']]);
      if (k === 0) C(cam, q, [-189.6, 3.4, 2.6], [-190.2, 3.6, 1.4], [-191.4, 3.6, -8], [-191.4, 3.7, -8], 28); else faceCam(cam, q, hd(A, -0.2), 10, { lens: 36, side: 0.3, dist: 6.8 }); }; },
  // 17 — Five forty-two. My car wouldn't start.
  //   Blocking: (a) Lloyd by the wagon checks his watch — eyes widen; (b) the wagon shudders, coughs two puffs of dust and dies; he slaps the roof.
  //   Camera: (a) close-up, lens 38; (b) low medium on car + Lloyd, lens 24.
  (S, cam) => { const E = W(S, cam, { ...LATE, at: [-184, 4] }); const car = car42(S); car.g.position.set(-184, 0, 0.5); const L = lloyd(S, 'worried', [-181, 0, 6.6], 14); const V = vac42(S); V.g.position.set(-177, 0, 7.2); V.wand.visible = false; const pf = burst(S, 10, 0x8a7a6a, 0.7), pf2 = burst(S, 10, 0x8a7a6a, 0.7); E.key(-182, 6, 14, 1.3);
    return (t, d) => { const [k, q] = seg(t, d, [0.42]); E.update(t); const u = t - d * 0.42; const shk = k ? Math.exp(-Math.max(0, u - 0.9) * 4) * (u < 0.9 ? 1 : 1) : 0; car.g.position.y = Math.abs(Math.sin(t * 38)) * 0.09 * shk; car.g.rotation.z = Math.sin(t * 31) * 0.012 * shk; pf([-190.5, 1.2, -1], ramp(u, 0.15, 0.75)); pf2([-190.8, 1.2, -1], ramp(u, 0.55, 1.2));
      L.pose(ps(idle(t), k === 0 ? hit([[0, { lFwd: 30 }], [0.3, { lFwd: 96, lUp: -32, nod: 22 }], [d, { lFwd: 96, lUp: -32, nod: 20 }]], t) : hit([[d * 0.42, { rUp: 20, lUp: 20 }], [d * 0.78, { rUp: 24, lUp: 24, turn: 40 }], [d * 0.9, { rUp: 80, lUp: 80, lean: -6, turn: 20 }], [d, { rUp: 30, lUp: 30, lean: 8, nod: 16 }]], t))); face(L, t, [[0, 'worried'], [d * 0.24, 'gasp'], [d * 0.42, 'frazzled']]);
      if (k === 0) faceCam(cam, q, hd(L), 10, { lens: 38, side: 0.3 }); else C(cam, q, [-176.5, 2.2, 17], [-177.5, 2.6, 15.8], [-183, 3.4, 3], [-183.2, 3.5, 3], 24); }; },
  // 18 — There was sand in the engine. Of course there was.
  //   Blocking: (a) Lloyd heaves the bonnet up and a dune's worth of sand slides out over his shoes; (b) he turns his head to us. No expression at all.
  //   Camera: (a) front-quarter medium, lens 26; (b) close-up, push, lens 40.
  (S, cam) => { const E = W(S, cam, { ...LATE, at: [-178, 4] }); const car = car42(S); car.g.position.set(-184, 0, 0.5); const L = lloyd(S, 'frazzled', [-179.6, 0, -4.0], 4); const pile = new THREE.Mesh(new THREE.ConeGeometry(2.6, 2.6, 16), new THREE.MeshStandardMaterial({ color: 0xe0b878, roughness: 1 })); pile.castShadow = true; S.add(pile); const fall = burst(S, 16, 0xe0b878, 0.85), f2 = burst(S, 16, 0xe0b878, 0.85); E.key(-174, 6, 12, 1.3);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const op = hn([[0.15, 0], [0.6, 1]], t); car.hood(op); const pk = sm(t, 0.45, 1.4); pile.position.set(-180.2, 3.2 + pk * 0.9, 0.5); pile.scale.set(0.6 + pk * 0.5, 0.3 + pk * 0.9, 0.6 + pk * 0.5); pile.visible = op > 0.3; fall([-180, 3.4, 3.3], Math.max(0, ((t - 0.5) * 0.9) % 1), { s: 0.7, up: -1.5, spread: 1.6 }); f2([-179.4, 3.0, 3.6], Math.max(0, ((t - 0.2) * 0.9) % 1), { s: 0.7, up: -1.2, spread: 1.4 });
      L.pose(ps(idle(t), k === 0 ? { rUp: 20 + pk * 40, lUp: 20 + pk * 40, nod: 26 } : { ...POSES.hips, nod: sml([[d * 0.5, 26], [d * 0.72, 0]], t), turn: sml([[d * 0.56, 0], [d * 0.76, 44]], t) })); face(L, t, [[0, 'frazzled'], [0.9, 'stunned'], [d * 0.5, 'flat']]);
      if (k === 0) C(cam, q, [-175, 4.6, 12.5], [-176, 4.9, 11.4], [-180, 3.8, 0], [-180, 4.0, -0.4], 26); else faceCam(cam, q, hd(L), 52, { lens: 40, side: 0.2, dist: 7.6, up: 0.4 }); }; },
  // 19 — So I ran. Two miles, eighteen minutes, one vacuum.
  //   Blocking: Lloyd sprints down the road toward the gate, the canister banging against his leg; (a) from the front, the sun behind him; (b) a tiny figure with a long shadow passing the EXIT · 2 MILES sign.
  //   Camera: (a) front tracking medium, lens 28; (b) low side wide tracking, lens 20 (scale shot).
  (S, cam) => { const E = W(S, cam, { ...LATE, at: [-160, 0], area: 60 }); const L = lloyd(S, 'determined', [-172, 0, 1], 90); const V = vac42(S);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const x = -174 + t * 14.5; place(L, x, 0, 1, 90); L.pose(lug(t)); carry(V, L); face(L, t, [[0, 'determined'], [d * 0.3, 'exhausted']]); E.focus(x, 0); E.key(x + 7, 5, 6, 1.4);
      if (k === 0) C(cam, q, [x + 10.5, 3.3, 3.6], [x + 9.5, 3.5, 3.2], [x, 4.3, 1], [x, 4.3, 1], 28); else C(cam, q, [x + 6, 1.1, 30], [x + 9, 1.4, 28], [x + 2, 5, 0], [x + 3, 5.5, 0], 20); }; },
  // 20 — A cactus passed me. Walking. With a briefcase.
  //   Blocking: Lloyd flat out; a cactus with a briefcase waddles past him on the far side at an easy stroll and pulls away. Lloyd's head follows it. (b) from behind: the cactus drawing ahead, briefcase swinging.
  //   Camera: (a) side tracking medium, lens 26; (b) low behind Lloyd, lens 24.
  (S, cam) => { const E = W(S, cam, { ...LATE, at: [-130, 0], area: 60 }); const L = lloyd(S, 'exhausted', [-168, 0, 2], 90); const V = vac42(S); const P = cactus42(S, { h: 6.8, seed: 4, item: 'briefcase' });
    return (t, d) => { const [k, q] = seg(t, d, [0.56]); E.update(t); const x = -168 + t * 13, cx = x - 8.5 + t * 6.2; place(L, x, 0, 2, 90); cset(P, cx, -2.6, 90); P.pose(cp(cw(t, 0.9), cidle(t), { look: [0, 0] })); E.focus(x, 0); E.key(x + 2, 5, 12, 1.2);
      L.pose(ps(lug(t), look(lookAt(L, [cx, 5, -2.6]), 0.4))); carry(V, L); face(L, t, [[0, 'exhausted'], [d * 0.3, 'stunned'], [d * 0.56, 'appalled']]);
      if (k === 0) C(cam, q, [x + 10.5, 3.2, 13], [x + 11, 3.4, 12], [x - 1.5, 3.8, 0], [x - 0.5, 3.8, 0], 26); else C(cam, q, [x - 8, 3.4, 10.5], [x - 7.4, 3.6, 10], [cx + 2, 3.6, -2.2], [cx + 3, 3.8, -2.2], 24); }; },
  // 21 — Then two hundred more. It was rush hour.
  //   Blocking: a river of cactuses, lunchboxes and briefcases, streams toward the gate on both sides of the road and swallows Lloyd.
  //   Camera: high crane rising over the herd, lens 20 (crowd scale shot).
  (S, cam) => { const E = W(S, cam, { ...LATE, at: [-110, 0], area: 80 }); const L = lloyd(S, 'stunned', [-112, 0, 1], 90); const V = vac42(S); const H = herd(S, 56, { seed: 9 }); const pos = H.map((P, i) => [(i % 14) * 7.5 - 62 + ((i * 13) % 5), ((i / 14 | 0) - 1.5) * 9.5 + ((i * 7) % 6) - 2]).map(([x, z]) => [x, Math.abs(z - 1) < 3.2 && Math.abs(x) < 6 ? z + 7 : z]);
    return (t, d) => { E.update(t); const x = -152 + t * 11; place(L, x, 0, 1, 90); L.pose(ps(lug(t, 1.5), { turn: Math.sin(t * 3) * 40 })); carry(V, L); H.forEach((P, i) => { cset(P, x + pos[i][0] + t * 2.2 * P.k, pos[i][1], 90); P.pose(cp(cw(t, P.k, P.ph), cidle(t, P.ph))); }); E.focus(x, 0);
      C(cam, t / d, [x + 34, 9, 30], [x + 40, 20, 36], [x - 4, 2, 0], [x - 8, 0, 0], 20); }; },
  // 22 — "Excuse me! Which way is out?"
  //   Blocking: Lloyd, boxed in, jogging, calls up to the tall cactus beside him; the cactuses slow, stop and turn their eyes on him.
  //   Camera: front tracking medium, slowing to a stop with them, lens 28.
  (S, cam) => { const E = W(S, cam, { ...LATE, at: [-104, 0], area: 60 }); const L = lloyd(S, 'worried', [-106, 0, 1], 90); const V = vac42(S); const H = herd(S, 14, { seed: 14 }); const pos = [[-5, -4.2], [0.5, -4.8], [6, -4], [-8, 5.5], [-2.5, 6.2], [4, 6], [-10, -9], [-4, -10], [3, -10.5], [9, -9], [-11, 0.5], [-16, -5], [-15, 5], [11, 2]];
    return (t, d) => { E.update(t); const u = sml([[0, 0], [d * 0.8, 1]], t), x = -136 + (t - 0.4 * t * t / d) * 9; place(L, x, 0, 1, 90 - u * 62); const mv = u < 0.96; L.pose(ps(mv ? lug(t, 1.2) : idle(t), talk(t), look(lookAt(L, [x + 6, 7.5, -4]), 0.5), { lUp: 50 + Math.sin(t * 7) * 14 })); carry(V, L); face(L, t, [[0, 'worried'], [d * 0.5, 'frazzled']]);
      H.forEach((P, i) => { cset(P, x + pos[i][0], pos[i][1], 90 - u * (pos[i][1] < 0 ? 80 : 100)); const e = lookFor(P, L); P.pose(cp(mv ? cw(t, 0.7 * (1 - u * 0.6), P.ph) : {}, cidle(t, P.ph), { look: e })); }); E.focus(x, 0); E.key(x + 7, 5, 8, 1.3);
      C(cam, t / d, [x + 11, 3.2, 6.2], [x + 10, 3.5, 6.6], [x, 4.4, 0.6], [x, 4.6, 0.4], 28); }; },
  // 23 — They don't talk. They all just pointed.
  //   Blocking: silence. Fourteen cactuses stare at Lloyd; then every left arm snaps out the same way — toward the gate — a beat apart, like a wave. Lloyd looks along the arms.
  //   Camera: front wide, low, slow push, lens 22.
  (S, cam) => { const E = W(S, cam, { ...LATE, at: [-124, 0], area: 60 }); const L = lloyd(S, 'frazzled', [-124, 0, 3], 8); const V = vac42(S); V.g.position.set(-127.4, 0, 3.4); V.wand.visible = false; const H = herd(S, 14, { seed: 14 }); const pos = [[-7.5, -3.6], [-1.5, -5.2], [5.5, -4], [-13, 2], [10.5, 1.5], [-10, -9.5], [-4, -11], [2.5, -11.5], [9, -10], [-16, -6], [15, -5.5], [-19, -12], [14, -13], [-1, -17]]; E.key(-122, 5, 14, 1.3);
    return (t, d) => { E.update(t); H.forEach((P, i) => { cset(P, -124 + pos[i][0], pos[i][1], 0); const t0 = d * 0.5 + i * 0.035; P.pose(cp(cidle(t, P.ph), { aL: hn([[t0, 0], [t0 + 0.16, 90]], t), sway: hn([[t0, 0], [t0 + 0.16, -5], [t0 + 0.4, -2]], t), look: t > t0 ? [0.9, 0] : lookFor(P, L) })); });
      L.pose(ps(idle(t), { turn: sml([[0, -30], [d * 0.3, 30], [d * 0.6, 0], [d * 0.8, 62]], t), lUp: 24 })); face(L, t, [[0, 'frazzled'], [d * 0.62, 'whoa']]);
      C(cam, t / d, [-125.5, 2.0, 21], [-125, 2.6, 18.5], [-123.5, 4.2, 0], [-123, 4.4, 0], 22); }; },
  // 24 — Then I saw a bus stop, and a bus!
  //   Blocking: (a) a bus shelter by the road and, shimmering beside it, a teal bus: EXIT EXPRESS; (b) Lloyd's face lights up — he runs for it.
  //   Camera: (a) his view, push in, lens 30; (b) front tracking close-up, lens 34.
  (S, cam) => { const E = W(S, cam, { ...LATE, at: [-100, -2], area: 60 }); const B = bus42(S); B.g.position.set(-94, 0, -2); B.fade(1); const L = lloyd(S, 'sparkle', [-124, 0, 2], 90); const V = vac42(S);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); B.update(t); B.g.position.x = -94; B.g.position.z = -2; const x = -126 + t * 14; place(L, x, 0, 2, 90); L.pose(ps(lug(t), { lUp: 120 + Math.sin(t * 10) * 12 })); carry(V, L); L.root.visible = V.g.visible = k === 1; E.key(x + 7, 5, 7, 1.4);
      if (k === 0) C(cam, q, [-124, 3.4, 5], [-120, 3.6, 4.4], [-98, 4.6, -3], [-97, 4.6, -3], 30); else C(cam, q, [x + 9.5, 3.8, 4.4], [x + 8.8, 4.0, 4.2], [x, 4.5, 2], [x, 4.5, 2], 34); }; },
  // 25 — It was a mirage. Mirages clock out at five fifty.
  //   Blocking: (a) Lloyd grabs for the door — his hand goes through it; the bus wobbles like hot air and is gone; he stumbles into the empty space. (b) He looks at his empty hand, then at his watch. (c) far ahead, the ghost of the bus drifts out through the gate.
  //   Camera: (a) side medium, lens 26; (b) close-up, lens 38; (c) long lens down the road, lens 44.
  (S, cam) => { const E = W(S, cam, { ...LATE, at: [-100, 0], area: 60 }); const B = bus42(S); const L = lloyd(S, 'sparkle', [-106, 0, 2.6], 90); const V = vac42(S); const pf = burst(S, 12); E.key(-98, 5, 12, 1.3);
    return (t, d) => { const [k, q] = seg(t, d, [0.36, 0.7]); E.update(t); B.update(t); const gone = sm(t, 0.35, 1.0);
      if (k < 2) { B.g.position.x = -92; B.g.position.z = -2; B.fade(1 - gone); } else { B.g.position.x = -40 + (t - d * 0.7) * 9; B.g.position.z = 0; B.fade(0.6 - 0.3 * ramp(t, d * 0.7, d)); }
      const x = -106 + sml([[0, 0], [0.9, 7.2]], t); place(L, x, 0, 3.6, 90 - sm(t, 0.9, 1.4) * 70); L.pose(ps(idle(t), t < 0.9 ? lug(t, 1.3) : {}, hit([[0, { lFwd: 70 }], [0.35, { lFwd: 92, lean: 14 }], [1.0, { lFwd: 40, lean: 4 }], [d * 0.4, { lFwd: 96, lUp: -30, nod: 22 }], [d * 0.62, { lFwd: 96, lUp: -30, nod: 22 }]], t))); carry(V, L); pf([x + 1, 0.4, 3.6], ramp(t, 0.8, 1.5), { s: 0.8 }); face(L, t, [[0, 'sparkle'], [0.5, 'stunned'], [d * 0.36, 'unimpressed'], [d * 0.6, 'frazzled']]);
      if (k === 0) C(cam, q, [-101, 3.2, 18], [-100, 3.4, 16.5], [-99, 4.2, 0], [-98.4, 4.2, 0], 26); else if (k === 1) faceCam(cam, q, hd(L), 20, { lens: 38, side: 0.2 }); else C(cam, q, [-96, 4.6, 3.4], [-94, 4.8, 3.2], [-40, 5, 0], [-36, 5, 0], 44); }; },
  // 26 — That's when the ground behind me started to curl.
  //   Blocking: (a) Lloyd in the foreground, catching his breath, the low sun behind him — and on the horizon the edge of the desert lifts and begins to roll. He hasn't seen it. A pebble by his shoe starts to dance. (b) He turns and looks: the light on his face goes out.
  //   Camera: (a) low medium looking west past him, slow push, lens 30; (b) close-up from the west, his face in the last sun, lens 38.
  (S, cam) => { const E = W(S, cam, { ...DUSK, at: [-92, 0], area: 90 }); const L = lloyd(S, 'exhausted', [-92, 0, 2], 78); const V = vac42(S); V.g.position.set(-90, 0, 5.4); V.wand.visible = false; const K = E.key(-84, 5, 6, 1.5);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.update(t); const g = sm(t, 0.1, d); E.roll(-200 + g * 40, 10 + g * 12); const tu = sm(t, d * 0.5, d * 0.62);
      place(L, -92, 0, 2, 78 - tu * 168); L.pose(ps(idle(t, 1.6), k === 0 ? { ...POSES.hips, lean: 12, nod: 14, bob: Math.sin(t * 6) * 0.05 } : { rUp: 30, lUp: 30, lean: -6 })); face(L, t, [[0, 'exhausted'], [d * 0.58, 'gasp'], [d * 0.8, 'terror']]); if (k) { K.position.set(-100, 5, 4); rumble(cam, t, 0.6); }
      if (k === 0) { C(cam, q, [-82.5, 2.6, 5.2], [-83.5, 2.8, 4.8], [-92, 4.2, 2], [-92, 4.4, 2], 30); rumble(cam, t, 0.3 * g); } else faceCam(cam, q, hd(L), -90, { lens: 38, side: 1.6, dist: 6.6 }); }; },
];
// pupils of cactus P toward avatar A
function lookFor(P, A) { const e = P.eye(), h = hd(A), dx = h[0] - e.x, dz = h[2] - e.z, ry = P.root.rotation.y; const lx = dx * Math.cos(ry) - dz * Math.sin(ry), ly = h[1] - e.y; const n = Math.hypot(lx, ly, 3); return [Math.max(-1, Math.min(1, lx / n * 1.6)), Math.max(-1, Math.min(1, ly / n * 1.6))]; }
