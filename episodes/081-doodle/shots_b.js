// Episode 081 — Somebody Is Drawing on My Farm — lines 20–38: the crayon, the flower, the barn, the cow, "Hey!", the kid, the big one, his mom.
import * as THREE from 'three';
import { idle, walk, run, D, talk, lookAt, anticipate, seg } from '../../engine/kit.js';
import { FARM, C, CT, top, earl, zib, mom, ufo, crayon, crTo, big, torch, watch, PIC, PAD, HUB, RAMP, SP, E1, Z0, M0, F81, picPath81, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hn, sml, shake, look, face, hand, hold, hold2, go, runTo, puff, sparks, flash } from './common.js';

const N = (S, cam, O, o = {}) => FARM(S, cam, O, { time: 'night', ...o, pics: { pad: 1, flower: 1, ...(o.pics || {}) } });
const lk = (A, p, k = 0.6) => look(lookAt(A, p), k);
const HIDE = [7, -0.6, -39.8];                                  // where Earl crouches in the wheat
const COWH = [F81.paddock[0] - 13.4, 4.7, F81.paddock[1] + 4.6];  // the best cow's muzzle
const HOV = [F81.paddock[0] - 17, 11, F81.paddock[1] + 2];        // the saucer hovering by the paddock
const MINT = 0x7affd8, ROSE = 0xffc0e6;
// the saucer parked on the pad, hatch open, empty
const parked = (S, o = {}) => { const U = ufo(S, { kid: null, ...o }); U.at(SP[0], SP[1], SP[2], 30); return U; };

export const SHOTS_B = [
  // 20 — Out came a crayon as long as my truck.
  //   Blocking: night. (a) the saucer hovers over the wheat beyond the pad; a blue crayon slides out of its belly, longer and longer, until the tip touches the ground. (b) Earl's eyes over the wheat, lit mint, getting wider.
  //   Camera: (a) low on the pad looking up at it, push (lens 24); (b) in front of Earl at wheat height (lens 36).
  (S, cam) => { const E = N(S, cam, [PAD[0], PAD[1] - 10], { pics: { flower: 0 } }); const U = ufo(S, { kid: 'eager' }); const cr = crayon(S, 14); const A = earl(S, 'suspicious', HIDE, 0);
    return (t, d) => { E.update(t); const [sg, p] = seg(t, d, [0.62]); const h = [PAD[0] + 1, 10, PAD[1] - 17]; U.at(h[0], h[1] + Math.sin(t * 2.2) * 0.3, h[2], 180); U.U(t, { wob: 1.1, beam: 0.25, len: 9 });
      const k = hn([[0.1, 0.02], [d * 0.5, 1]], t), tip = [h[0], 10 - 9.9 * k, h[2] + 1 + 7 * k], dir = [0, -0.816, 0.577]; crTo(cr, [tip[0] - dir[0] * 14 * k, tip[1] - dir[1] * 14 * k, tip[2] - dir[2] * 14 * k], tip); cr.scale.set(1, 1, Math.max(0.02, k));
      A.pose(ps(idle(t, 1, 1), { rLeg: 84, lLeg: 84, lean: 10 })); face(A, t, [[0, 'suspicious'], [d * 0.62, 'stunned']]); E.key(HIDE[0], 4, HIDE[2] + 3, 0.9, 0, MINT, 16);
      if (sg === 0) C(cam, p, [PAD[0] + 5.5, 1.6, PAD[1] + 5], [PAD[0] + 4.6, 1.8, PAD[1] + 3.4], [h[0], 7.4, h[2] + 2], [h[0], 6.2, h[2] + 3], 24); else C(cam, p, [7.6, 4.1, -30.6], [7.4, 4.15, -31.8], [7, 4.1, -39.8], [7, 4.15, -39.8], 36); }; },
  // 21 — It drew a flower. Then it drew on my barn.
  //   Blocking: night. (a) from above: the saucer drags the crayon through the wheat and a flower appears behind it — stem, leaf, six pink petals, a yellow middle. (b) the back wall of the barn: the crayon scribbles a big blue smiley on the planks.
  //   Camera: (a) top-down, rising as the flower grows (lens 30); (b) above the wheat looking at the wall, push (lens 28).
  (S, cam) => { const c = PIC.flower; const E = N(S, cam, c, { area: 60, pics: { flower: 0 } }); const U = ufo(S, { kid: 'gleeful' }); const cr = crayon(S, 14); const at = picPath81('flower'); const bw = [F81.barn[0], 7.2, F81.barnBack - 0.2];
    return (t, d) => { E.update(t); const [sg, p] = seg(t, d, [0.52]);
      if (sg === 0) { const u = sm(p, -0.08, 0.97); E.draw('flower', u); E.barnDoodle(0); const [x, z] = at(u), [x2, z2] = at(Math.min(1, u + 0.01)); const ry = Math.atan2(x2 - x, z2 - z) / D; U.at(x, 9, z, ry); U.U(t, { wob: 0.8, beam: 0.3, len: 9 }); crTo(cr, [x, 11, z], [x, 0.3, z]); E.focus(c[0], c[1], 0, 60); top(cam, p, [c[0], c[1] + 4], 84, 104, 30, 0.12); }
      else { E.draw('flower', 1); const k = sm(p, 0, 0.9); E.barnDoodle(k * 1.15); const a = p * 15, tip = [bw[0] + Math.cos(a) * 4.2 * (0.4 + 0.6 * Math.sin(p * 3.1)), bw[1] + Math.sin(a) * 4.2, bw[2] - 0.5]; U.at(tip[0] * 0.5 + bw[0] * 0.5, 15.5, bw[2] - 11, 0); U.U(t, { wob: 1, beam: 0.2, len: 6 }); crTo(cr, [U.g.position.x, 14.8, bw[2] - 10.4], tip); E.focus(bw[0], bw[2], 0, 40); E.key(bw[0], 8, bw[2] - 9, 1.6, 0, 0xdfffee, 40);
        C(cam, p, [bw[0] - 9, 8.5, bw[2] - 25], [bw[0] - 7.6, 8.3, bw[2] - 22.6], [bw[0], 8, bw[2]], [bw[0], 8, bw[2]], 28); } }; },
  // 22 — Then a mustache, on my best cow.
  //   Blocking: night, the paddock. The best cow chews, looking at us. The crayon tip comes in from above, wiggles under her nose — and she has a curly blue mustache. She blinks at it, cross-eyed. The cow behind her stares.
  //   Camera: close on her face over the fence, push (lens 34).
  (S, cam) => { const E = N(S, cam, [F81.paddock[0] - 8, F81.paddock[1]]); const U = ufo(S, { kid: 'gleeful' }); const cr = crayon(S, 14); const cow = E.cows[0];
    return (t, d) => { const T = d * 0.55; cow.userData.o = { up: -0.12 * sm(t, T, T + 0.3), chew: t < T * 0.5 ? 1 : 0 }; E.cows[2].userData.o = { up: 0.1 }; E.update(t); cow.userData.must.visible = t > T; const k = sm(t, 0, T * 0.7), out = sm(t, T + 0.15, d);
      const hv = [COWH[0] + 5, 14 + out * 2, COWH[2] - 10]; U.at(hv[0], hv[1], hv[2], -30); U.U(t, { wob: 0.9, beam: 0.15, len: 5 }); const w = t < T ? Math.sin(t * 24) * 0.25 * k : 0; crTo(cr, [hv[0] - 0.4, hv[1] - 0.4, hv[2] + 0.8], [COWH[0] - 0.5 + w, COWH[1] + 0.3 + (1 - k) * 3.4 + out * 3, COWH[2] + 0.5 + w * 0.5]);
      E.key(COWH[0] - 4, 5.5, COWH[2] + 4, 1.3, 0, 0xe6fff4, 22);
      C(cam, t / d, [COWH[0] - 7.6, 5.6, COWH[2] + 5.4], [COWH[0] - 6.6, 5.4, COWH[2] + 4.6], [COWH[0] + 0.6, 4.7, COWH[2] - 0.2], [COWH[0] + 0.6, 4.6, COWH[2] - 0.2], 34); }; },
  // 23 — That did it. I jumped out. "Hey!"
  //   Blocking: night. Earl explodes up out of the wheat — a real jump — flashlight snapping on and pointing at the saucer, mouth wide open.
  //   Camera: low three-quarter from the pad, tilting up with the jump; a small shake when he lands (lens 28).
  (S, cam) => { const E = N(S, cam, [22, -42]); const A = earl(S, 'suspicious', HIDE, 70); const fl = torch(S);
    return (t, d) => { E.update(t); const T = d * 0.42, k = hn([[T - 0.05, 0], [T + 0.16, 1]], t), j = Math.max(0, Math.sin(clamp01((t - T) / 0.42) * Math.PI)) * 1.5; place(A, HIDE[0], -0.6 * (1 - k) + j, HIDE[2], 70); A.pose(ps(idle(t, 1, 1), { rLeg: 84 * (1 - k), lLeg: 84 * (1 - k), lean: 10 * (1 - k) + 8 * k, rFwd: 58 + k * 36, rUp: -22 * (1 - k), lUp: k * 64, nod: -k * 10 }, anticipate(t, T, 2), t > T ? talk(t, 1) : {})); face(A, t, [[0, 'suspicious'], [T - 0.05, 'furious'], [T + 0.12, 'yell']]);
      hold(fl, A, 'R', 0, 0, 0); fl.lookAt(COWH[0] - 4, 15, COWH[2] - 9); fl.userData.on(t > T ? 1 : 0); E.key(HIDE[0] + 4, 4.5, HIDE[2] - 5, 1.2, 0, 0xe6fff4, 20);
      C(cam, t / d, [14.4, 2.4, -47.4], [14, 2.8, -46.8], [HIDE[0], 3.6 + k * 1.2 + j * 0.6, HIDE[2]], [HIDE[0], 3.8 + k * 1.2 + j * 0.6, HIDE[2]], 28); shake(cam, t, T + 0.42, 0.5, 0.3); }; },
  // 24 — The saucer jumped. The crayon snapped.
  //   Blocking: night. The saucer, caught in the flashlight beam above the paddock, leaps straight up like a startled cat; the crayon snaps in two — the front half drops, spinning, into the wheat.
  //   Camera: from the pad, low, looking up at it; shake on the snap (lens 26).
  (S, cam) => { const E = N(S, cam, [F81.paddock[0] - 12, F81.paddock[1]]); E.cows[0].userData.must.visible = true; const U = ufo(S, { kid: 'terror' }); const cr = crayon(S, 14), tipC = crayon(S, 14); cr.userData.tip.visible = false; tipC.userData.back.visible = false; const sp = sparks(S, 0x6aa8ff, 40); const beam = torch(S);
    const a0 = [COWH[0] - 4, 15, COWH[2] - 9], b0 = [COWH[0] - 1.5, COWH[1] + 1.5, COWH[2] + 0.4], L = Math.hypot(b0[0] - a0[0], b0[1] - a0[1], b0[2] - a0[2]), dir = [(b0[0] - a0[0]) / L, (b0[1] - a0[1]) / L, (b0[2] - a0[2]) / L], mid = [a0[0] + dir[0] * 7, a0[1] + dir[1] * 7, a0[2] + dir[2] * 7];
    return (t, d) => { E.update(t); const T = d * 0.4, k = hn([[T - 0.04, 0], [T + 0.2, 1]], t), f = clamp01((t - T) / 0.7); const y = a0[1] + k * 5 + Math.sin(t * 30) * 0.12 * (1 - f); U.at(a0[0], y, a0[2], -20); U.U(t, { wob: 1 + k * 3 * (1 - f), beam: 0 }); U.g.rotation.z = k * 0.35 * (1 - f * 0.6);
      const a = [a0[0], y - 0.3, a0[2]], b = [a[0] + dir[0] * 14, a[1] + dir[1] * 14, a[2] + dir[2] * 14]; crTo(cr, a, b); if (t < T) crTo(tipC, a, b); else { tipC.position.set(mid[0] + dir[0] * 3.5 - f * 2, Math.max(1.2, mid[1] + dir[1] * 3.5 + f * 4 - f * f * 13), mid[2] + dir[2] * 3.5 + f * 2.5); tipC.rotation.set(t * 8, 0.6, t * 5); }
      sp(t, mid, T, 9, 0.6, 0.5); beam.position.set(HIDE[0], 4.6, HIDE[2]); beam.lookAt(a0[0], y, a0[2]); E.key(a0[0] - 6, 6, a0[2] + 10, 1.2, 0, 0xfff0c0, 30);
      C(cam, t / d, [15, 2.0, -52], [15.6, 2.2, -51.6], [a0[0] + 1, 9.6 + k * 2.4, a0[2] + 3], [a0[0] + 1, 10 + k * 2.4, a0[2] + 3], 26); shake(cam, t, T, 1, 0.45); }; },
  // 25 — A hatch popped open, and out he climbed.
  //   Blocking: night, the pad. The saucer sits on its training wheels, rocking. The dome pops open with a hiss; two antennae come up, then a small green head; he swings over the rim and drops to the ground.
  //   Camera: low on the pad, three-quarter front of the saucer, slow push (lens 28).
  (S, cam) => { const E = N(S, cam, PAD); const U = ufo(S, { kid: 'worried' }); const pf = puff(S, 12, 0xd8fff0);
    return (t, d) => { E.update(t); const T = d * 0.22, T2 = d * 0.55, op = hn([[T, 0], [T + 0.22, 1]], t); U.at(SP[0], SP[1], SP[2], 30); const K = U.kid; const up = sm(t, T + 0.1, T2), o = sm(t, T2, d * 0.92); U.out = true; const a = [SP[0], SP[1] - 1.6 + up * 2.5, SP[2]], b = [SP[0] + 4.6, 0, SP[2] + 5.6]; const x = lerp(a[0], b[0], o), z = lerp(a[2], b[2], o), y = lerp(a[1], b[1], o) + Math.sin(o * Math.PI) * 2.2;
      place(K, x, y, z, 30); K.pose(ps(idle(t, 1, 2), { rUp: 40 + Math.sin(o * Math.PI) * 80, lUp: 40 + Math.sin(o * Math.PI) * 80, rLeg: Math.sin(o * Math.PI) * 50, lLeg: Math.sin(o * Math.PI) * 30, nod: 8 })); face(K, t, [[0, 'worried'], [T2, 'whoa'], [d * 0.92, 'classic']]); U.U(t, { open: op, wob: 0.5 + (1 - o) * 0.6 }); pf(t, [SP[0], 3.4, SP[2]], T, 1.1, 0.7);
      E.key(SP[0] + 8, 5, SP[2] + 10, 1.3, 0, 0xfff0d0, 30);
      C(cam, t / d, [SP[0] + 10.5, 1.9, SP[2] + 12], [SP[0] + 9.4, 2.1, SP[2] + 10.8], [SP[0] + 1.6, 3.0, SP[2] + 1.5], [SP[0] + 2.2, 2.6, SP[2] + 2.5], 28); }; },
  // 26 — Green. Three feet tall. In pajamas.
  //   Blocking: night, the pad, in the flashlight beam: blue slippers, orange striped pajamas, a green face squinting into the light, two antennae. He gives a very small wave.
  //   Camera: a tilt up from the slippers to the antennae, from Earl's side (lens 34).
  (S, cam) => { const E = N(S, cam, PAD); const U = parked(S); const K = zib(S, 'puppyeyes', Z0, -70); const fl = torch(S);
    return (t, d) => { E.update(t); U.U(t, { open: 1, wob: 0.2 }); const k = sm(t, 0, d * 0.7), w = sm(t, d * 0.62, d * 0.8); K.pose(ps(idle(t, 1, 2), { rUp: 10 + w * 50, rFwd: w * 40 + Math.sin(t * 16) * 8 * w, lUp: 8, nod: -10, bodyTurn: Math.sin(t * 2) * 4 })); face(K, t, [[0, 'puppyeyes'], [d * 0.6, 'tinysmile' ], [d * 0.78, 'classic']]);
      fl.position.set(E1[0] + 0.6, 3.1, E1[2] - 0.3); fl.lookAt(Z0[0], 0.4 + k * 2.2, Z0[2]); fl.userData.on(0.07); E.key(Z0[0] - 3, 2.4, Z0[2] + 2.6, 0.5, 0, 0xfff0c0, 14);
      C(cam, t / d, [Z0[0] - 6.6, 1.1, Z0[2] + 3.2], [Z0[0] - 6.4, 1.9, Z0[2] + 3.0], [Z0[0], 0.5 + k * 2.1, Z0[2]], [Z0[0], 0.5 + k * 2.1, Z0[2]], 34); }; },
  // 27 — Then he hid the crayon behind his back.
  //   Blocking: night, the pad. Earl (left, flashlight) and Zib (right). Zib holds his half of the crayon — longer than he is — then whips it behind his back, where it sticks out a yard on both sides, and looks at the sky, whistling.
  //   Camera: two-shot, slow push toward Zib (lens 28).
  (S, cam) => { const E = N(S, cam, PAD); const U = parked(S); const A = earl(S, 'flat', E1, 100); const K = zib(S, 'classic', Z0, -20); const cr = crayon(S, 11); cr.userData.tip.visible = false; cr.rotation.order = 'YXZ'; const fl = torch(S);
    return (t, d) => { E.update(t); U.U(t, { open: 1, wob: 0.15 }); const T = d * 0.3, k = hn([[T, 0], [T + 0.18, 1]], t); K.pose(ps(idle(t, 1, 2), { rFwd: -k * 30, lFwd: 30 - k * 60, rUp: 14, lUp: 40 * (1 - k) + 14, nod: -k * 16, turn: -40 + k * 74, tilt: k * 6 }, anticipate(t, T))); face(K, t, [[0, 'classic'], [T - 0.1, 'stunned'], [T + 0.2, 'sly'], [d * 0.7, 'classic']]);
      cr.position.set(Z0[0] + 1.8 + k * 0.95, 5.6 - k * 4.1, Z0[2] + 0.2 - k * 1.1); cr.rotation.set(-Math.PI / 2 * (1 - k), Math.PI / 2, 0);
      A.pose(ps(idle(t, 1, 1), { rFwd: 52, rUp: -6, lUp: 12 }, lk(A, [Z0[0], 2.7, Z0[2]], 0.8))); face(A, t, [[0, 'flat'], [T + 0.3, 'eyebrow'], [d * 0.8, 'unimpressed']]); hold(fl, A, 'R'); fl.lookAt(Z0[0], 2.2, Z0[2]); fl.userData.on(0.08);
      E.key(PAD[0] + 2, 4.5, PAD[1] + 8, 1.2, 0, 0xe6ecff, 26);
      C(cam, t / d, [PAD[0] + 1.4, 2.3, PAD[1] + 12.8], [PAD[0] + 1.8, 2.3, PAD[1] + 11.6], [PAD[0] + 1.5, 2.8, PAD[1] - 0.6], [PAD[0] + 1.9, 2.7, PAD[1] - 0.8], 24); }; },
  // 28 — All week, my farm had been somebody's wall.
  //   Blocking: night, rising over the farm: the flower, the cow, the sun, the man, all glowing faintly in the wheat; two tiny figures and a flashlight beam on the pad.
  //   Camera: a crane up and back from above the pad until all four pictures fit (lens 22).
  (S, cam) => { const E = N(S, cam, [-30, -120], { pics: { flower: 1 }, area: 150 }); E.cows[0].userData.must.visible = true; E.barnDoodle(1); const U = parked(S); const A = earl(S, 'flat', E1, 100); const K = zib(S, 'classic', Z0, -70); const fl = torch(S);
    return (t, d) => { E.update(t); U.U(t, { open: 1, wob: 0.1 }); A.pose(idle(t, 1, 1)); K.pose(idle(t, 1, 2)); fl.position.set(E1[0] + 0.6, 3.1, E1[2]); fl.lookAt(Z0[0], 2, Z0[2]); fl.userData.on(0.4);
      C(cam, t / d, [PAD[0] + 10, 46, PAD[1] + 50], [-8, 168, 44], [PAD[0] - 8, 0, PAD[1] - 20], [-36, 0, -128], 22); }; },
  // 29 — Then the stars went out. All of them.
  //   Blocking: night, the pad. Earl and Zib, backs to us, look up: from the east a black edge with a rim of pink lights slides across the sky and the stars go out behind it. The moonlight dies on the wheat.
  //   Camera: low behind them, mostly sky (lens 20).
  (S, cam) => { const E = N(S, cam, PAD, { pics: { flower: 1 } }); const B = big(S); const U = parked(S); const A = earl(S, 'flat', E1, 40); const K = zib(S, 'classic', Z0, 40);
    return (t, d) => { E.update(t); const k = sm(t, -0.2, d); B.at(HUB[0] + 330 - k * 250, 44, HUB[1]).U(t, { ramp: 0, light: 0.18 }); U.U(t, { open: 1, wob: 0.1 }); E.sun.intensity = 1.35 * (1 - k * 0.8);
      A.pose(ps(idle(t, 1, 1), { nod: -10 - k * 26, lean: -k * 6 })); K.pose(ps(idle(t, 1, 2), { nod: -10 - k * 30, lean: -k * 8, rUp: k * 20, lUp: k * 20 })); face(K, t, [[0, 'classic'], [d * 0.45, 'wince']]); E.key(PAD[0] - 2, 4, PAD[1] + 10, 0.8, 0, 0xdfe6ff, 24);
      C(cam, t / d, [PAD[0] + 0.6, 1.3, PAD[1] + 12.6], [PAD[0] + 0.8, 1.4, PAD[1] + 11.6], [PAD[0] + 7, 13, PAD[1] - 18], [PAD[0] + 8, 17, PAD[1] - 20], 18); }; },
  // 30 — The big one was bigger than my farm.
  //   Blocking: night, from far off: the barn, the silo, the house and the whole field are toys under a disc that covers them all, its rings of pink lights turning the wheat rose. It sinks lower.
  //   Camera: very wide from the south-west, drifting; a long rumble shake (lens 20).
  (S, cam) => { const E = N(S, cam, [10, -40], { pics: { flower: 1 }, area: 150 }); const B = big(S);
    return (t, d) => { E.update(t); const k = sm(t, 0, d); B.at(HUB[0] + 16 * (1 - k), 52 - k * 14, HUB[1]).U(t, { ramp: 0, light: 0.7 + k * 0.3 }); E.sun.intensity = 0.3;
      C(cam, t / d, [26, 7, 176], [30, 9, 164], [46, 36, -70], [48, 32, -70], 20); shake(cam, t, 0, 0.5, d); }; },
  // 31 — It parked on Lyle's circle. So that's what those are for.
  //   Blocking: night. (a) in Lyle's field: the hub comes down exactly inside the perfect ring, like a car into a marked space; dust rolls out. (b) Earl, lit rose, watches it, and his eyebrows go up: oh.
  //   Camera: (a) low in the green field, the hub landing in the ring (lens 22); (b) close on Earl, push (lens 36).
  (S, cam) => { const E = N(S, cam, [HUB[0] - 30, HUB[1]], { pics: { flower: 1 }, area: 90 }); const B = big(S); const pf = puff(S, 16, 0xe8dcc8), pf2 = puff(S, 16, 0xe8dcc8); const A = earl(S, 'stunned', E1, 80);
    return (t, d) => { E.update(t); const [sg, p] = seg(t, d, [0.5]); const k = sm(t, 0, d * 0.4); B.at(HUB[0], 38 - k * 28, HUB[1]).U(t, { ramp: 0, light: 1 }); E.sun.intensity = 0.3; pf(t, [HUB[0] - 12, 1.5, HUB[1] + 27], d * 0.36, 3.4, 1.1); pf2(t, [HUB[0] + 14, 1.5, HUB[1] + 26], d * 0.38, 3.4, 1.1);
      A.pose(ps(idle(t, 1, 1), { nod: -8 + sm(p, 0.4, 0.7) * 10, lUp: 10, rUp: 10 }, lk(A, [HUB[0] - 26, 14, HUB[1]], 0.5))); face(A, t, [[0, 'stunned'], [d * 0.72, 'eyebrow'], [d * 0.9, 'flat']]); E.key(E1[0] + 5, 5, E1[2] + 3, 1.3, 0, ROSE, 22);
      if (sg === 0) { C(cam, p, [HUB[0] + 14, 2.2, HUB[1] + 66], [HUB[0] + 12, 2.6, HUB[1] + 62], [HUB[0], 16 - k * 8, HUB[1]], [HUB[0], 14 - k * 8, HUB[1]], 22); shake(cam, t, d * 0.36, 1, 0.6); } else faceCam(cam, p, hd(A), 80, { dist: 6.6, lens: 36, side: 1.4, up: 0.1 }); }; },
  // 32 — A ramp came down. I said goodbye to my cows.
  //   Blocking: night. (a) a bright door opens in the hub and a ramp swings down over the gap in the fence into the wheat. (b) Earl, waist-deep in wheat by the paddock, gives his cows a small, brave wave; five cows look back at him.
  //   Camera: (a) low in the wheat looking up at the door (lens 24); (b) from among the cows, Earl beyond the fence (lens 30).
  (S, cam) => { const E = N(S, cam, [46, -70], { pics: { flower: 1 }, area: 70 }); E.cows[0].userData.must.visible = true; const B = big(S); const A = earl(S, 'tearful', [F81.paddock[0] - 19.5, 0, F81.paddock[1] + 4], 84);
    return (t, d) => { const [sg, p] = seg(t, d, [0.5]); E.cows.forEach((c, i) => { c.userData.o = { up: 0.06, chew: 0 }; }); E.update(t); E.sun.intensity = 0.3; B.U(t, { ramp: hn([[0.1, 0], [d * 0.42, 1]], t), light: 1 });
      A.pose(ps(idle(t, 1, 1), { rUp: 30, rFwd: 66 + Math.sin(t * 10) * 14, nod: 4 })); face(A, t, [[0, 'tearful'], [d * 0.85, 'weepy']]); E.key(A.root.position.x + 4, 5, A.root.position.z + 4, 1.2, 0, ROSE, 20);
      if (sg === 0) { C(cam, p, [42, 4.6, HUB[1] + 15], [44, 4.4, HUB[1] + 13], [HUB[0] - 34, 8, HUB[1]], [HUB[0] - 34, 7, HUB[1]], 24); shake(cam, t, d * 0.42, 0.6, 0.35); } else C(cam, p, [F81.paddock[0] - 8.6, 4.8, F81.paddock[1] + 12], [F81.paddock[0] - 9.6, 4.8, F81.paddock[1] + 11.2], [A.root.position.x, 4.5, A.root.position.z], [A.root.position.x, 4.5, A.root.position.z], 30); }; },
  // 33 — Out came a very tall lady. In a bathrobe.
  //   Blocking: night. A very tall figure steps out into the door's light: pink bathrobe, curlers, antennae. She comes down the ramp with long, unhurried steps, lips thin.
  //   Camera: low at the foot of the ramp looking up at her, she grows in frame; then her face (lens 24 → 34).
  (S, cam) => { const E = N(S, cam, [HUB[0] - 44, HUB[1]], { pics: { flower: 1 }, area: 60 }); const B = big(S); const M = mom(S, 'stern', RAMP(0.05), -90);
    return (t, d) => { E.update(t); E.sun.intensity = 0.3; B.U(t, { ramp: 1, light: 1 }); const [sg, p] = seg(t, d, [0.56]); const u = 0.05 + (t / d) * 0.62, [x, y, z] = RAMP(u); place(M, x, y, z, -90); M.pose(ps(walk(t, 0.8, 22), { lean: -3, rUp: 6, lUp: 6, nod: 6 })); face(M, t, [[0, 'stern'], [d * 0.7, 'unimpressed']]);
      E.key(x - 7, y + 7, z + 3, 1.6, 0, 0xfff0f6, 30);
      if (sg === 0) C(cam, p, [HUB[0] - 47.4, 3.0, HUB[1] + 1.8], [HUB[0] - 47, 3.2, HUB[1] + 1.6], [x, y + 5, z], [x, y + 5.4, z], 24); else C(cam, p, [x - 8.2, y + 5.0, z + 2.4], [x - 7.6, y + 5.2, z + 2.2], [x, y + 6.1, z], [x, y + 6.1, z], 34); }; },
  // 34 — She used his whole name. It took a while.
  //   Blocking: night, the pad, rose light. Mom (back right, towering) shouts the name, one fist on her hip; Zib (middle) shrinks with every word; Earl (front left) waits, then checks his pocket watch.
  //   Camera: three-shot from the south edge of the pad, a little high, slow push (lens 26).
  (S, cam) => { const E = N(S, cam, PAD, { pics: { flower: 1 } }); const B = big(S); const U = parked(S); const A = earl(S, 'flat', E1, 100); const K = zib(S, 'wince', Z0, 55); const M = mom(S, 'scold', M0, -30); const w = watch(S);
    return (t, d) => { E.update(t); E.sun.intensity = 0.3; B.U(t, { ramp: 1, light: 1 }); U.U(t, { open: 1, wob: 0.1 }); M.pose(ps(idle(t, 1, 3), { lUp: 28, lFwd: -10, rFwd: 40 + Math.sin(t * 7) * 10, rUp: 10, lean: 8, nod: 12 }, talk(t, 1.2))); face(M, t, [[0, 'scold'], [d * 0.85, 'stern']]);
      const s = sm(t, 0, d * 0.8); K.pose(ps(idle(t, 1, 2), { lean: -6, nod: 18 * s, bob: -s * 0.35, rUp: 12, lUp: 12, rFwd: -10 * s, lFwd: -10 * s })); face(K, t, [[0, 'wince'], [d * 0.5, 'frazzled']]);
      const T = d * 0.55, k = hn([[T, 0], [T + 0.25, 1]], t); A.pose(ps(idle(t, 1, 1), { rFwd: 92 * k, rUp: -14 * k, nod: 14 * k }, lk(A, k > 0.5 ? hand(A, 'R') : hd(M), 0.5 * (1 - k)))); face(A, t, [[0, 'flat'], [T + 0.3, 'unimpressed']]); w.visible = k > 0.2; hold(w, A, 'R', 0.5, 0, 0.1);
      E.key(PAD[0] + 3, 6, PAD[1] + 9, 1.5, 0, ROSE, 34);
      C(cam, t / d, [PAD[0] + 1.2, 4.4, PAD[1] + 14.2], [PAD[0] + 1.6, 4.2, PAD[1] + 13.2], [PAD[0] + 2.8, 3.6, PAD[1] - 4], [PAD[0] + 3.0, 3.6, PAD[1] - 4], 23); }; },
  // 35 — "We do not draw on other people's planets!"
  //   Blocking: night. Mom, towering, wags a finger on every word; the underside of her ship fills the sky behind her.
  //   Camera: low angle close-up from Zib's height, slow push (lens 34).
  (S, cam) => { const E = N(S, cam, PAD, { pics: { flower: 1 } }); const B = big(S); const M = mom(S, 'scold', M0, -30);
    return (t, d) => { E.update(t); E.sun.intensity = 0.3; B.U(t, { ramp: 1, light: 1 }); M.pose(ps(idle(t, 1, 3), { rFwd: 86 + Math.sin(t * 11) * 12, rUp: -6, lUp: 26, lFwd: -8, lean: 12, nod: 16 }, talk(t, 1.2))); face(M, t, [[0, 'scold'], [d * 0.5, 'furious'], [d * 0.8, 'scold']]);
      E.key(M0[0] - 5, 5, M0[2] + 5, 1.5, 0, 0xfff0f6, 24); faceCam(cam, t / d, [M0[0], 6.0, M0[2]], -30, { dist: 7.4, lens: 34, side: 1.2, up: -2.4, look: 0.1 }); }; },
  // 36 — He pointed at me. Like I started it.
  //   Blocking: night, the pad. Zib (right), looking up at his mom off-frame, flings one arm straight out sideways at Earl. Earl (left) looks at the finger, then points at his own chest: me?
  //   Camera: two-shot from the front, slow push (lens 28).
  (S, cam) => { const E = N(S, cam, PAD, { pics: { flower: 1 } }); const B = big(S); const U = parked(S); const A = earl(S, 'flat', [E1[0], 0, E1[2] - 1], 60); const K = zib(S, 'puppyeyes', [Z0[0], 0, Z0[2] - 1], 8);
    return (t, d) => { E.update(t); E.sun.intensity = 0.3; B.U(t, { ramp: 1, light: 1 }); U.U(t, { open: 1, wob: 0.1 }); const T = d * 0.16, k = hn([[T, 0], [T + 0.18, 1]], t); K.pose(ps(idle(t, 1, 2), { rUp: 92 * k + Math.sin(t * 20) * 3 * k, turn: 40, nod: -22, lUp: 10 }, anticipate(t, T))); face(K, t, [[0, 'puppyeyes'], [d * 0.7, 'sly']]);
      const T2 = d * 0.5, k2 = hn([[T2, 0], [T2 + 0.2, 1]], t); A.pose(ps(idle(t, 1, 1), { lFwd: 118 * k2, lUp: -20 * k2, lean: -k2 * 5 }, lk(A, k2 > 0.5 ? [Z0[0] + 8, 7, Z0[2] - 4] : [Z0[0] - 2, 2.4, Z0[2] - 1], 0.7))); face(A, t, [[0, 'flat'], [T + 0.25, 'eyebrow'], [T2, 'appalled']]);
      E.key(PAD[0] + 2, 5, PAD[1] + 8, 1.5, 0, ROSE, 30);
      C(cam, t / d, [PAD[0] + 1.4, 2.8, PAD[1] + 13.6], [PAD[0] + 1.4, 2.9, PAD[1] + 12.4], [PAD[0] + 1.4, 3.1, PAD[1] - 1.5], [PAD[0] + 1.4, 3.1, PAD[1] - 1.5], 25); }; },
  // 37 — She marched him over. He stared at his slippers.
  //   Blocking: night, the pad. Mom walks Zib across to Earl, one hand steering him by the shoulder; Zib shuffles, chin on his chest. Earl (left edge) takes his hat brim, unsure what to do with his hands.
  //   Camera: tracking with them from the front-left, then settling as they stop (lens 28).
  (S, cam) => { const E = N(S, cam, PAD, { pics: { flower: 1 } }); const B = big(S); const U = parked(S); const A = earl(S, 'nervous', [E1[0] - 1, 0, E1[2]], 95); const K = zib(S, 'pout', Z0, -75); const M = mom(S, 'stern', M0, -75);
    return (t, d) => { E.update(t); E.sun.intensity = 0.3; B.U(t, { ramp: 1, light: 1 }); U.U(t, { open: 1, wob: 0.1 }); const k = sm(t, 0, d * 0.78), mv = k < 0.98; const kz = lerp3([Z0[0] + 5.5, 0, Z0[2] - 2.6], [E1[0] + 4.2, 0, E1[2] - 0.2], k), mz = lerp3([M0[0] + 3.5, 0, M0[2] - 1.2], [E1[0] + 9.4, 0, E1[2] - 1.8], k);
      place(K, kz[0], 0, kz[2], -76); place(M, mz[0], 0, mz[2], -76); K.pose(ps(mv ? walk(t, 1.3, 16) : idle(t, 1, 2), { nod: 32, rUp: 6, lUp: 6, lean: 6 })); M.pose(ps(mv ? walk(t, 0.75, 22) : idle(t, 1, 3), { rFwd: 46, rUp: -4, nod: 14 })); face(M, t, [[0, 'stern']]); face(K, t, [[0, 'pout'], [d * 0.8, 'frown']]);
      A.pose(ps(idle(t, 1, 1), { rFwd: 128 * sm(t, d * 0.4, d * 0.6), rUp: 14 }, lk(A, [mz[0], 6.5, mz[2]], 0.6))); face(A, t, [[0, 'nervous'], [d * 0.7, 'fakesmile']]); E.key(kz[0] - 2, 5, kz[2] + 9, 1.5, 0, ROSE, 30);
      C(cam, t / d, [kz[0] - 0.5, 2.8, PAD[1] + 13.6], [kz[0] - 0.8, 3.0, PAD[1] + 13], [lerp(kz[0], mz[0], 0.45), 3.6, kz[2]], [lerp(kz[0], mz[0], 0.45), 3.6, kz[2]], 25); }; },
  // 38 — "Say sorry to the nice farmer."
  //   Blocking: night, the pad. Mom bends toward Zib, one finger pointing at Earl; Zib studies the ground; Earl does an awkward little wave.
  //   Camera: three-shot, a touch high; push toward Mom and Zib (lens 28).
  (S, cam) => { const E = N(S, cam, PAD, { pics: { flower: 1 } }); const B = big(S); const U = parked(S); const A = earl(S, 'fakesmile', [E1[0] - 1, 0, E1[2]], 95); const K = zib(S, 'frown', [E1[0] + 4.2, 0, E1[2] - 0.2], -76); const M = mom(S, 'stern', [E1[0] + 9.4, 0, E1[2] - 1.8], -76);
    return (t, d) => { E.update(t); E.sun.intensity = 0.3; B.U(t, { ramp: 1, light: 1 }); U.U(t, { open: 1, wob: 0.1 }); M.pose(ps(idle(t, 1, 3), { lean: 16, nod: 20, rFwd: 72 + Math.sin(t * 8) * 5, rUp: 8, turn: 8 }, talk(t, 1))); face(M, t, [[0, 'stern'], [d * 0.6, 'eyebrow']]);
      K.pose(ps(idle(t, 1, 2), { nod: 34, rUp: 6, lUp: 6, rLeg: Math.sin(t * 3) * 8 })); A.pose(ps(idle(t, 1, 1), { rUp: 34, rFwd: 60 + Math.sin(t * 9) * 10 }, lk(A, hd(K), 0.6))); face(A, t, [[0, 'fakesmile'], [d * 0.5, 'nervous']]); E.key(E1[0] + 4, 5.5, E1[2] + 8, 1.5, 0, ROSE, 30);
      C(cam, t / d, [E1[0] + 4.4, 4.2, PAD[1] + 14.2], [E1[0] + 5, 4.0, PAD[1] + 13.2], [E1[0] + 5.2, 3.6, E1[2] - 0.6], [E1[0] + 5.8, 3.6, E1[2] - 0.6], 24); }; },
];
