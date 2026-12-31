// Episode 080 — Something Lives in the Deep End — lines 15–29: the ladder, the gate, the whistle, it rises, the arm bands, "you can't swim", the poster, lesson one.
import * as THREE from 'three';
import { idle, walk, run, D, talk, lookAt, anticipate, sitOn, SIT, poster80 } from '../../engine/kit.js';
import { LIDO, DEEP, C, CT, ray, mon, arms, eyeGlow, ripple, splash, bobF, fl, rope, SWIM, whistle, GRIP, POOLC, WL, L80, D80, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hw, hn, sml, shake, look, face, hand, hold, hold2, allow, supine, prone, runTo, go, CHEER, flash } from './common.js';

const N = (S, cam, O, o = {}) => { const E = LIDO(S, cam, O, { time: 'night', ...o }); E.dark(0.55); E.lamps(0.8); return E; };
const RAYP = [0, 0, 14];                                             // Ray facing the monster from the near end of the pool
const SIDE = [15.6, 0, -13];                                         // Ray coaching from the deck beside the deep end
const sideRy = Math.atan2(POOLC[0] - SIDE[0], POOLC[1] - SIDE[2]) / D;
// the monster standing in the deep end: rise = how far its "waterline" is above the water
const up = (B, t, rise, p = {}) => { B.pose({ y: rise + Math.sin(t * 1.4) * 0.15, ...p }); };
const shy = { smile: -0.6, brow: -0.9, blush: 0.7 };

export const SHOTS_B = [
  // 15 — I swam for the ladder. An arm was on the ladder.
  //   Blocking: under water. (a) Ray swims for his life, up toward the chrome ladder on the wall. (b) the ladder: one long arm is wound round it, top to bottom; its tip uncurls and gives a small wave. Ray stops, treading water, and turns his flat face to us.
  //   Camera: (a) following him up (lens 26); (b) past his shoulder to the ladder (lens 28).
  (S, cam) => { const E = DEEP(S, cam); const B = mon(S); const A = ray(S, 'terror', [0, 4, 3], 60);
    return (t, d) => { E.update(t); B.at(D80.lair[0] - 4, -3.5, D80.lair[1] - 2, 10); B.pose({ lid: 0.1, look: [0.5, 0.3] }); arms(B, t, 'low', { out: 7, skip: [0] }); const cut = d * 0.46; const [lx, lz] = D80.ladder;
      if (t < cut) { const p = t / cut, pos = lerp3([-2, 3.2, 4.5], [6.4, 8.4, -0.5], sm(p, 0, 1)); place(A, pos[0], pos[1], pos[2], 118); prone(A, 0.62); A.pose(SWIM(t, 1, 13)); B.hide(0); E.key(2, 9, 9, 0.5, 0, 0xdff6ff, 22); const h = hw(A); C(cam, p, [h[0] - 5.5, h[1] + 1, 9.6], [h[0] - 4.5, h[1] + 0.6, 9.2], h, h, 26); }
      else { const p = (t - cut) / (d - cut), wv = sm(p, 0.2, 0.4); place(A, 5.6, 7.2 + Math.sin(t * 2.4) * 0.2, 0.4, 118 - sm(p, 0.6, 0.8) * 150); prone(A, 0); A.pose({ rUp: 60 + Math.sin(t * 3) * 14, lUp: 60 - Math.sin(t * 3) * 14, rLeg: Math.sin(t * 4) * 16, lLeg: -Math.sin(t * 4) * 16 }); face(A, t, [[0, 'stunned'], [cut + (d - cut) * 0.62, 'flat']]);
        B.arm(0, { from: [10.2, -1, lz - 5], to: [lx - 1.6 - wv * 0.8, 12.8 + wv * (0.6 + Math.sin(t * 11) * 0.8), lz + 0.4 + wv * 1.2], up: 2, side: [1.6, 0, 3.4], wig: 0.95, t: t * 0.4, r: 0.85 }); E.key(8, 10, 6, 0.7, 0, 0xdff6ff, 22);
        C(cam, p, [1.0, 9.6, 6.2], [1.6, 9.8, 5.6], [8.6, 9.6, -1.6], [8.8, 10, -1.6], 28); }
      B.update(t); }; },
  // 16 — I ran for the gate. An arm closed the gate.
  //   Blocking: from outside the gate, under the SUNNY HILL POOL arch: Ray sprints straight at us, dripping. An arm overtakes him along the ground on his left, and swings both leaves shut in his face — clang. He skids into the bars.
  //   Camera: low outside the gate, he runs into a close-up (lens 22).
  (S, cam) => { const E = N(S, cam, [0, 22]); const B = mon(S); const A = ray(S, 'terror', [0, 0, 6], 0); allow(S, ['ray', '*']);
    return (t, d) => { E.update(t); B.pose({ y: -19 }); arms(B, t, 'hide', { skip: [2] }); const T = d * 0.5; const mv = runTo(A, t, [0.6, 0, 9], [0.6, 0, 27.4], 0, T + 0.22, { amp: 48, e: 0 }); if (!mv) { const sk = sm(t, T + 0.22, T + 0.5); A.pose(ps(idle(t, 1, 1), { lean: -14 * (1 - sk) + 4, rFwd: 70, lFwd: 70, rUp: 14, lUp: 14, nod: -4 })); } face(A, t, [[0, 'terror'], [T + 0.1, 'yell'], [T + 0.55, 'frazzled']]);
      const g = sm(t, T - 0.12, T + 0.1); E.gate(g); const ak = sm(t, 0.05, T - 0.1); B.arm(2, { from: [-9, 0.6, 9], to: [lerp(-6, -3.4, ak), 0.8 + g * 3 * (1 - sm(t, T + 0.3, d)) + sm(t, T + 0.3, d) * 2.2, lerp(12, 29.2, ak)], up: 1.2 + g * 2.4, side: [-2.4, 0, 0], wig: 0.4, t, r: 0.9 }); B.update(t); E.key(1.5, 5, 33, 0.8, 0, 0xffe2c0, 20);
      C(cam, t / d, [2.6, 3.0, 40.5], [2.0, 3.4, 37.5], [0.4, 5.0, 28], [0.4, 5.0, 28], 22); shake(cam, t, T + 0.08, 0.5, 0.3); }; },
  // 17 — I blew my whistle. It took my whistle.
  //   Blocking: Ray, back against the gate, lifts his whistle and blows — two blasts. The tip of an arm comes in from the side, pinches the whistle out of his fingers and takes it away. He is left with his lips pursed and nothing in his hand.
  //   Camera: close, straight on; a small pan as the whistle leaves (lens 34).
  (S, cam) => { const E = N(S, cam, [0, 22]); E.gate(1); const B = mon(S); const A = ray(S, 'frazzled', [0, 0, 27.4], 180); const w = whistle(S);
    return (t, d) => { E.update(t); B.pose({ y: -19 }); arms(B, t, 'hide', { skip: [7] }); const T = d * 0.52, upk = hn([[0.05, 0], [0.3, 1]], t), bl = (t > 0.4 && t < 0.75) || (t > 0.9 && t < 1.25) ? 1 : 0, tk = sm(t, T, T + 0.25), aw = sm(t, T + 0.3, T + 0.8);
      A.pose(ps(idle(t, 1, 1), { rFwd: 122 * upk * (1 - aw * 0.4), rUp: -36 * upk, bob: bl * 0.05, lean: -3, lFwd: 10 })); face(A, t, [[0, 'frazzled'], [0.38, 'ooh'], [T + 0.3, 'flat'], [d * 0.86, 'unimpressed']]); const h0 = hd(A); const wp = lerp3([h0[0], h0[1] - 0.5, h0[2] - 0.85], [6, 7.5, 21], aw); w.position.set(...wp); w.rotation.y = Math.PI; w.scale.setScalar(2.2); w.visible = upk > 0.5;
      B.arm(7, { from: [9, 0.5, 14], to: tk < 0.02 ? [8, 3, 18] : [wp[0] + 0.25 * (1 - aw), wp[1] + 0.1, wp[2] - 0.1], up: 3 + aw * 2, side: [2, 0, 0], wig: 0.25, t, r: 0.6, k: Math.max(0.03, sm(t, T - 0.5, T + 0.1)) }); B.update(t); E.key(-1.5, 5.6, 21, 0.75, 0, 0xffe6cc, 18);
      const hh = hd(A); C(cam, t / d, [-1.6, 4.8, 18.6], [-1.3, 4.8, 19.4], [hh[0] + 0.6 + aw * 0.6, hh[1] - 0.5, hh[2]], [hh[0] + 0.6 + aw * 0.6, hh[1] - 0.5, hh[2]], 30); }; },
  // 18 — Then it rose out of the water, taller than the diving tower. [pause]
  //   Blocking: (a) past Ray's shoulder, the black water at the far end swells, and it comes up: a head, two yellow eyes, a body like a hill, eight arms unfolding against the moon, water pouring off it. (b) from the paving at its feet: it stands over the diving tower, blotting out the stars.
  //   Camera: (a) over the shoulder, wide, tilting up (lens 20); (b) worm's-eye, shake (lens 18).
  (S, cam) => { const E = N(S, cam, [0, -10]); E.dark(1); E.lamps(0.3); const B = mon(S).wear(true, true); const A = ray(S, 'terror', RAYP, 180); const sp = splash(S, 46), sp2 = splash(S, 40), rg = ripple(S), rg2 = ripple(S);
    return (t, d) => { E.update(t); const cut = d * 0.52; const k = sm(t, 0.1, cut * 1.15), rise = -18 + k * 23.5; up(B, t, rise, { brow: 0.5, look: [0, -0.5], smile: -0.4 }); arms(B, t, 'up', { k: Math.max(0.03, sm(t, cut * 0.35, cut * 1.3)), h: 13, wig: 0.7 }); B.update(t);
      A.pose(ps(idle(t, 1, 1), { lean: -10 * k, rUp: 30 * k, lUp: 30 * k, nod: -22 * k, rFwd: 20 * k, lFwd: 20 * k })); sp(t, 0.5, [-3, WL, -22], 5); sp2(t, 0.9, [4, WL, -25], 5); rg(t, 0.2, POOLC, 16, 1.6); rg2(t, 1.0, POOLC, 18, 1.8); E.dark(1 - k * 0.45); E.key(0, 14, -8, 0.9 * k, 0, 0xcfe0ff, 44);
      if (t < cut) { C(cam, t / cut, [2.5, 5.3, 19.2], [2.3, 5.5, 18.4], [0, 4, -20], [0, 11.5, -22], 20); shake(cam, t, 0.5, 0.5, 1.2); } else { C(cam, (t - cut) / (d - cut), [21, 1.0, 3], [20, 1.2, 1.5], [2.5, 11, -26], [2.5, 12.5, -26], 18); shake(cam, t, cut, 0.7, 0.9); } }; },
  // 19 — And that's when I noticed, it was wearing them.
  //   Blocking: (a) Ray, frozen. His terror turns into a squint; his head tips to one side. (b) what he is looking at: high on one of the arms, an orange-and-white arm band, squeezed on tight.
  //   Camera: (a) close on Ray from the water side (lens 36); (b) long lens up the arm to the band (lens 50).
  (S, cam) => { const E = N(S, cam, [0, 0]); const B = mon(S).wear(true, true); const A = ray(S, 'terror', RAYP, 180);
    return (t, d) => { E.update(t); const cut = d * 0.5; up(B, t, 5.5, shy); arms(B, t, 'up', { h: 12.5, wig: 0.5 }); B.update(t); const q = sm(t, cut * 0.5, cut * 0.8); A.pose(ps(idle(t, 1, 1), { lean: -8 + q * 14, tilt: q * 10, nod: -16 + q * 6, rUp: 20 * (1 - q), lUp: 20 * (1 - q) })); face(A, t, [[0, 'terror'], [cut * 0.5, 'suspicious'], [cut * 0.92, 'confused']]); E.key(-1.5, 5.6, 8.5, 0.7, 0, 0xcfe8ff, 16);
      if (t < cut) faceCam(cam, t / cut, hd(A), 180, { dist: 6.4, lens: 36, side: -0.9, up: 0.1 }); else { const b = B.bands[0].position; C(cam, (t - cut) / (d - cut), [3, 4.8, 12], [3, 4.8, 12], [b.x, b.y - 2.5, b.z], [b.x, b.y + 0.3, b.z], 52); } }; },
  // 20 — Arm bands, on every arm. The duck ring, like a little hat.
  //   Blocking: (a) the whole of it: eight arms in the air, a band on each, like a toddler showing you both hands. It looks away. (b) the top of its head: Monday's duck ring, perched like a tiny hat. Its eyes roll up to it, then guiltily away.
  //   Camera: (a) wide low (lens 22); (b) high close on the hat, the eyes below (lens 38).
  (S, cam) => { const E = N(S, cam, [0, -10]); const B = mon(S).wear(true, true);
    return (t, d) => { E.update(t); const cut = d * 0.5; const p2 = clamp01((t - cut) / (d - cut)); up(B, t, 5.5, { ...shy, look: t < cut ? [0.7, -0.2] : [0, hn([[0.15, 0], [0.4, 0.9], [0.7, 0.9], [0.9, -0.3]], p2)], lid: 0.15 }); arms(B, t, 'up', { h: 13, wig: 0.9 }); B.update(t); E.key(0, 16, -6, 1.0, 0, 0xcfe0ff, 44);
      if (t < cut) C(cam, t / cut, [0.5, 3.2, 12], [0.3, 3.6, 10.5], [0, 10.5, -24], [0, 11, -24], 22); else C(cam, p2, [3.5, 24.5, -6.5], [3, 24, -8], [0, 18.3, -21], [0, 18.1, -21], 34); }; },
  // 21 — It wasn't chasing me. It was holding the wall.
  //   Blocking: (a) down at the coping: the tips of three arms are clamped over the pool edge, white-knuckled, trembling. (b) its face: it glances down at the deep water under it, and swallows.
  //   Camera: (a) low along the paving (lens 30); (b) close on the face from below (lens 34).
  (S, cam) => { const E = N(S, cam, [8, -22]); const B = mon(S).wear(true, true);
    return (t, d) => { E.update(t); const cut = d * 0.5; const p2 = clamp01((t - cut) / (d - cut)), gulp = hn([[0.45, 0], [0.58, 1], [0.75, 0]], p2); up(B, t, 5.5, { ...shy, look: [0, t < cut ? -0.3 : -0.9 * sm(p2, 0.1, 0.35)], squash: gulp * 0.03, lid: 0.2 }); arms(B, t, 'wall'); B.update(t); E.key(16.5, 3, -28, 0.8, 0, 0xffe2c0, 16); E.key(0, 15, -8, 0.9, 1, 0xcfe0ff, 40);
      if (t < cut) C(cam, t / cut, [18.6, 1.0, -31.5], [17.8, 1.1, -30.6], [12.5, 0.9, -26], [12.5, 1.0, -25.6], 30); else C(cam, p2, [3.2, 6.5, -5.5], [2.8, 6.8, -6.5], [0, 16.2, -18.4], [0, 16.2, -18.4], 34); }; },
  // 22 — "Hang on. You can't swim, can you?"
  //   Blocking: Ray takes a step toward the water, head tilted, and points up at it — not scared any more. Behind him the gate and the lit sign.
  //   Camera: low from the pool side, slow push (lens 30).
  (S, cam) => { const E = N(S, cam, [0, 14]); E.gate(1); const A = ray(S, 'confused', RAYP, 180);
    return (t, d) => { E.update(t); const st = sm(t, 0.1, 0.6), pt = hn([[d * 0.4, 0], [d * 0.58, 1]], t); place(A, 0, 0, 14.4 - st * 1.4, 180); A.pose(ps(idle(t, 1, 1), talk(t), anticipate(t, d * 0.4), st < 1 ? walk(t, 0.6, 16) : {}, { rFwd: pt * 96, rUp: pt * 8, tilt: 8, nod: -14, lean: 4 })); face(A, t, [[0, 'confused'], [d * 0.45, 'eyebrow']]); E.key(-2, 5.5, 8, 0.8, 0, 0xcfe8ff, 16);
      const h = hd(A); C(cam, t / d, [-2.6, 3.3, 6.4], [-2.2, 3.5, 7.4], [h[0], h[1] - 0.2, h[2]], [h[0], h[1] - 0.2, h[2]], 30); }; },
  // 23 — The biggest monster I've ever seen shook its head.
  //   Blocking: it looks at the water, cheeks pink, and shakes its enormous head — slowly, twice. The duck ring slides a little.
  //   Camera: from Ray's height looking up, slow push (lens 28).
  (S, cam) => { const E = N(S, cam, [0, -10]); const B = mon(S).wear(true, true); const A = ray(S, 'eyebrow', [0, 0, 13], 180);
    return (t, d) => { E.update(t); const k = sm(t, d * 0.22, d * 0.9), tr = Math.sin(clamp01((t - d * 0.22) / (d * 0.7)) * Math.PI * 4) * 20 * Math.sin(k * Math.PI); up(B, t, 5.5, { ...shy, blush: 1, turn: tr, look: [0, -0.8], lid: 0.4, tilt: 6 }); arms(B, t, 'wall'); B.duck.position.x = 0.6 - tr * 0.03; B.duck.rotation.z = -0.12 - tr * 0.012; B.update(t); A.pose(ps(idle(t, 1, 1), { nod: -20, rFwd: 20 })); E.key(0, 15, -8, 1.0, 0, 0xcfe0ff, 40);
      C(cam, t / d, [4.5, 6.2, 22], [4.2, 6.2, 20.5], [0, 12.5, -24], [0, 13, -24], 26); }; },
  // 24 — Then it pointed, at the poster on my office door.
  //   Blocking: (a) one arm lets go of the wall, stretches out over the paving, over Ray's head — he ducks and turns to follow it — all the way to the office. (b) the tip taps the poster on the door. Twice.
  //   Camera: (a) wide from behind Ray's right, panning with the arm (lens 22); (b) close on the door (lens 34).
  (S, cam) => { const E = N(S, cam, [-10, 4]); const B = mon(S).wear(true, true); const A = ray(S, 'confused', [0, 0, 13], 180);
    return (t, d) => { E.update(t); const cut = d * 0.55; up(B, t, 5.5, { ...shy, look: [-0.8, -0.3], turn: -14 }); arms(B, t, 'wall', { skip: [2] });
      if (t < cut) { const k = sm(t, 0.1, cut * 0.95); B.arm(2, { to: lerp3(GRIP[2], [-21, 5.4, 5.2], k), up: 3 + k * 6, side: [0, 0, 0], wig: 0.3, t, r: 1 }); A.pose(ps(idle(t, 1, 1), { bob: -0.5 * Math.sin(clamp01((k - 0.25) * 3) * Math.PI), turn: -70 * sm(k, 0.4, 0.9), nod: -10, lean: 6 })); face(A, t, [[0, 'confused'], [cut * 0.5, 'stunned']]); E.key(2, 5.5, 19, 0.6, 0, 0xcfe8ff, 16);
        C(cam, t / cut, [9, 4.4, 24], [7.5, 4.4, 23], [-2, 5, 6], [-9, 5, 5], 22); }
      else { const p = (t - cut) / (d - cut), tap = Math.max(0, Math.sin(p * Math.PI * 4 - 0.6)) * (p > 0.15 && p < 0.72 ? 1 : 0); B.arm(2, { to: [-20.45, 3.9, 3.8 + (1 - tap) * 0.7], up: 9, side: [4, 0, 0], wig: 0.2, t, r: 1 }); A.pose(ps(idle(t, 1, 1), { turn: -70, nod: -6 })); E.key(-19, 6, 10, 0.5, 0, 0xffe2c0, 18);
        C(cam, p, [-17.4, 4.5, 13], [-18.2, 4.6, 11.6], [-21.8, 4.7, 3.2], [-21.8, 4.7, 3.2], 34); }
      B.update(t); }; },
  // 25 — Swim lessons. All ages. Nobody too big. [pause]
  //   Blocking: (a) the poster, full frame: SWIM LESSONS · ALL AGES · NOBODY TOO BIG; the arm tip slides down it and stops under the last line. (b) the monster, waiting for the answer: eyes huge, the smallest hopeful smile, arm bands quivering.
  //   Camera: (a) straight on, slow push (lens 40); (b) low, push in (lens 30).
  (S, cam) => { const E = N(S, cam, [-10, 4]); const B = mon(S).wear(true, true);
    return (t, d) => { E.update(t); const cut = d * 0.62; const p2 = clamp01((t - cut) / (d - cut)); up(B, t, 5.5, { smile: p2 > 0.4 ? 0.5 : -0.1, brow: -0.8, blush: 0.9, look: [0, -0.35], tilt: 7 + Math.sin(t * 5) * 0.8 }); arms(B, t, 'wall', { skip: [2] });
      if (t < cut) { const s = sm(t, 0.15, cut * 0.8); B.arm(2, { to: [-20.35, 6.2 - s * 2.5, 3.75], up: 9, side: [4, 0, 0], wig: 0.15, t, r: 1 }); E.key(-22, 5.5, 9, 0.5, 0, 0xfff0d8, 14); C(cam, t / cut, [-21.9, 4.15, 11.4], [-21.9, 4.15, 10.6], [-21.9, 4.15, 3.2], [-21.9, 4.15, 3.2], 40); }
      else { B.arm(2, { to: GRIP[2], up: 3.2, wig: 0.14, t, r: 1 }); E.key(0, 15, -8, 1.1, 0, 0xcfe0ff, 40); C(cam, p2, [0.6, 6.8, 2], [0.4, 7.4, -1], [0, 15.4, -19], [0, 15.6, -19], 30); }
      B.update(t); }; },
  // 26 — It didn't want to eat me. It wanted lesson one.
  //   Blocking: (a) Ray by the office door looks from the poster to the pool; his face comes down from shock to something like a smile. (b) he walks out to the water, tugging his cap straight — a small man going to work — and the monster bounces, all eight bands in the air.
  //   Camera: (a) close on Ray (lens 34); (b) low wide behind him (lens 22).
  (S, cam) => { const E = N(S, cam, [0, 0]); const B = mon(S).wear(true, true); const A = ray(S, 'stunned', [-19.5, 0, 8.5], 100);
    return (t, d) => { E.update(t); const cut = d * 0.46; const p2 = clamp01((t - cut) / (d - cut)); up(B, t, 5.5 + Math.abs(Math.sin(t * 6)) * 0.7 * p2, { smile: 0.8, brow: -0.5, blush: 0.8, look: [0, -0.4], tilt: 5 }); arms(B, t, 'up', { h: 13.5, wig: 1.0 }); B.update(t);
      if (t < cut) { const q = sm(t, cut * 0.25, cut * 0.55); place(A, -19.5, 0, 8.5, 100); A.pose(ps(idle(t, 1, 1), { turn: -60 * (1 - q) + 10, nod: -6 * q })); face(A, t, [[0, 'stunned'], [cut * 0.5, 'softsmile']]); E.key(-15, 5.5, 12, 0.7, 0, 0xffe6cc, 16); faceCam(cam, t / cut, hd(A), 100, { dist: 6.6, lens: 34, side: -1.4, up: 0.1 }); }
      else { place(A, -1.5 + p2 * 1.2, 0, 21 - p2 * 5.5, 180); const cp = hn([[0.15, 0], [0.4, 1], [0.7, 0]], p2); A.pose(ps(walk(t, 0.75, 26), { rFwd: cp * 150, rUp: -cp * 20 })); face(A, t, [[0, 'determined']]); E.key(0, 16, -6, 1.0, 0, 0xcfe0ff, 44); C(cam, p2, [-4.5, 2.2, 29.5], [-4, 2.6, 27.5], [0, 8.5, -8], [0, 9.5, -12], 22); } }; },
  // 27 — "Okay, kick! No, smaller. Smaller!"
  //   Blocking: (a) Ray on the deck beside the deep end, both hands paddling to show it: kick, kick. (b) it kicks. A wall of white water stands up behind it, taller than the tower, and comes down on everything. Ray, arms out, shouting into the spray.
  //   Camera: (a) close from the water (lens 32); (b) wide from the far corner, big shake (lens 20).
  (S, cam) => { const E = N(S, cam, [6, -16]); const B = mon(S).wear(true, true); const A = ray(S, 'determined', SIDE, sideRy); const sps = [0, 1, 2, 3, 4].map(() => splash(S, 46)); const fl2 = flash(S, cam);
    return (t, d) => { E.update(t); const cut = d * 0.36; const kick = t < cut ? 0 : 1; up(B, t, 5.5 + kick * Math.sin(t * 16) * 0.6, { smile: kick ? 0.2 : 0.5, brow: kick ? 0.4 : -0.5, blush: 0.6, look: [0.6, -0.3], tilt: kick * 16, lid: kick * 0.5 }); arms(B, t, 'wall'); B.update(t);
      const pd = Math.sin(t * 13); A.pose(ps(idle(t, 1, 1), talk(t), t < cut ? { rFwd: 60 + pd * 26, lFwd: 60 - pd * 26, lean: 6 } : { rUp: 70, lUp: 70, rFwd: 30, lFwd: 30, lean: -8, bob: Math.sin(t * 30) * 0.03 })); face(A, t, [[0, 'eager'], [cut, 'stunned'], [cut + 0.45, 'yell']]);
      if (t < cut) { E.key(10, 5.5, -17, 0.7, 0, 0xcfe8ff, 16); const h = hd(A); C(cam, t / cut, [9.4, 4.2, -17.4], [9.9, 4.3, -17], [h[0], h[1] - 0.3, h[2]], [h[0], h[1] - 0.3, h[2]], 32); }
      else { const u = t - cut; sps.forEach((s, i) => s(t, cut + 0.05 + i * 0.22, [(i % 3 - 1) * 7, WL, -29 + (i % 2) * 5], 9 + i)); E.level(sm(u, 0.2, 1.4) * 0.6); fl2(t, cut + 0.3, 0.05); E.key(8, 14, -4, 1.0, 0, 0xcfe0ff, 44);
        C(cam, u / (d - cut), [24, 3.2, 3], [23, 3.6, 2], [3, 9, -24], [3, 11, -24], 20); shake(cam, t, cut + 0.1, 1.3, 1.6); } }; },
  // 28 — One kick put half the pool in the car park.
  //   Blocking: the car park: a wave comes over the gate and the SUNNY HILL POOL arch and across the tarmac; the parked cars lift, turn and bump together like bath toys; a duck ring sails past.
  //   Camera: low in the car park looking back at the gate, the wave coming at us (lens 20).
  (S, cam) => { const E = N(S, cam, [0, 50]); E.gate(1); E.level(0.6); const sps = [0, 1, 2, 3].map(() => splash(S, 46)); const dk = fl(S, 'duck', 1.2); const wm = new THREE.Mesh(new THREE.CylinderGeometry(4.5, 4.5, 84, 20, 1), new THREE.MeshStandardMaterial({ color: 0x3ac0e8, roughness: 0.1, transparent: true, opacity: 0.8, emissive: 0x18a8d0, emissiveIntensity: 0.6 })); wm.rotation.z = Math.PI / 2; S.add(wm);
    E.cars[2].position.set(9, 0, 47); E.cars[3].position.set(-12, 0, 51); E.cars[3].rotation.y = 0.4; const c0 = E.cars.map(c => [c.position.x, c.position.z, c.rotation.y]);
    return (t, d) => { E.update(t); const k = sm(t, 0.05, d * 0.8); const wz = 28 + k * 44; const wr = 1.5 - k * 1.25; wm.position.set(0, -1.2 + wr * 1.2, wz); wm.scale.set(wr, 1, wr); E.flood(sm(t, 0.2, d * 0.7)); sps.forEach((s, i) => s(t, 0.05 + i * 0.3, [(i - 1.5) * 9, 4 - i, 31 + i * 5], 7));
      E.cars.forEach((c, i) => { const f = sm(t, 0.3 + i * 0.12, d); c.position.set(c0[i][0] + f * (i % 2 ? -5 : 6), f * (0.9 + Math.sin(t * 3 + i) * 0.3), c0[i][1] + f * 8); c.rotation.set(Math.sin(t * 2.4 + i) * 0.08 * f, c0[i][2] + f * (i % 2 ? 0.7 : -0.5), Math.cos(t * 2 + i) * 0.1 * f); }); dk.position.set(-6 + t * 2.5, 0.8 + Math.sin(t * 5) * 0.15, 40 + k * 20); dk.rotation.y = t * 1.2; dk.visible = k > 0.3; E.key(-6, 6, 60, 0.6, 0, 0xffe2c0, 30);
      C(cam, t / d, [-9, 2.6, 68], [-8, 3.4, 72], [-2, 6.5, 32], [-2, 5.5, 34], 20); shake(cam, t, 0.3, 0.6, 1.2); }; },
  // 29 — "Now, blow bubbles." The snack bar lost its roof.
  //   Blocking: (a) Ray, soaked, cap dripping, completely calm: one finger up — and puffs his cheeks to demonstrate. (b) the monster fills its cheeks like two beach balls, turns to the side, and blows: a gale of bubbles hits the snack bar, and the striped roof lifts off whole and sails away into the stars.
  //   Camera: (a) close on Ray (lens 34); (b) wide past the monster to the snack bar, tilting up after the roof (lens 22).
  (S, cam) => { const E = N(S, cam, [10, -14]); E.level(0.6); const B = mon(S).wear(true, true); const A = ray(S, 'flat', SIDE, sideRy); const bs = [0, 1, 2].map(() => splash(S, 40)); const r0 = E.roof.position.clone();
    return (t, d) => { E.update(t); const cut = d * 0.4; const p2 = clamp01((t - cut) / (d - cut)), inh = sm(p2, 0, 0.3), blow = sm(p2, 0.34, 0.44); B.root.rotation.y = sm(p2, 0, 0.3) * 62 * D; up(B, t, 5.5, { puff: inh * (1 - blow) * 1.1 + (t < cut ? 0 : 0.2), mouth: blow * (p2 < 0.9 ? 0.9 : 0.2), brow: 0.2, blush: 0.6, squash: -inh * 0.05 + blow * 0.06, look: [0, 0] }); arms(B, t, 'wall'); B.update(t);
      const fg = hn([[0.1, 0], [0.3, 1]], t), pf = sm(t, cut * 0.62, cut * 0.8); A.pose(ps(idle(t, 1, 1), t < cut * 0.6 ? talk(t) : {}, { rFwd: fg * 168 * (1 - pf), rUp: fg * 8, lean: pf * 8 })); face(A, t, [[0, 'flat'], [cut * 0.62, 'ooh'], [cut + (d - cut) * 0.5, 'stunned']]);
      const fly = sm(p2, 0.44, 1); E.roof.position.set(r0.x + fly * 26, r0.y + fly * fly * 60 + Math.sin(fly * 3) * 4, r0.z - fly * 12); E.roof.rotation.set(fly * 2.4, fly * 5, fly * 1.3); const m = B.pt([0, 6.8, 8.5]); bs.forEach((s, i) => s(t, cut + (d - cut) * (0.36 + i * 0.1), [lerp(m[0], 24, 0.25 + i * 0.3), 7 - i * 0.5, lerp(m[2], -14, 0.25 + i * 0.3)], 4));
      if (t < cut) { E.key(10, 5.5, -17, 0.7, 0, 0xcfe8ff, 16); const h = hd(A); C(cam, t / cut, [10, 4.3, -17], [10.4, 4.4, -16.6], [h[0], h[1] - 0.3, h[2]], [h[0], h[1] - 0.3, h[2]], 34); }
      else { E.key(8, 14, -4, 1.0, 0, 0xcfe0ff, 44); E.key(20, 8, -4, 0.8, 1, 0xffe2c0, 30); C(cam, p2, [-12, 4.6, 10], [-11, 5, 9], [14, 8.5, -18], [17, 9.5 + fly * 11, -18], 22); shake(cam, t, cut + (d - cut) * 0.36, 0.5, 0.8); } }; },
];
