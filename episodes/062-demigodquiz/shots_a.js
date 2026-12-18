// Episode 062 (quiz: What Demigod Would You Be?) — the loop shot (lines 1 + 44) and lines 2–14: hook, setup, the four option cards, PICK ONE.
import * as THREE from 'three';
import { idle, walk, run, D, seg, hit, track, pinky, SIT, kite, kiteFlutter, orb44, burst44, dust44, glow44, aura44, puff58, oliveBasket62, harp62, beam62, toss62, splash62, string62, symbols62 } from '../../engine/kit.js';
import { you, niko, fisher, priest, town, gorgon, GP, GS, ps, ramp, sm, lerp, lv, lp, place, faceCam, hd, hp, sp, shake, rumble, face, clamp01, C, V, allow, world, FRONT, BACK, SIDE, HERO, G0, NK, SELL, JAR, STAT, HARP, OC, VIO, trem, flee, inHand, gkey, headPt } from './common.js';

// four option orbs circling a point
export const orbs = (S) => { const O = OC.map(c => orb44(S, c, 0.3)); return (t, c, r = 2.1, k = 1, sp_ = 2.2) => O.forEach((o, i) => { const a = t * sp_ + i * Math.PI / 2; o.g.position.set(c[0] + Math.cos(a) * r, c[1] + Math.sin(a * 0.5 + i) * 0.5, c[2] + Math.sin(a) * r * 0.55); o.g.scale.setScalar(k); }); };
// the olive basket on YOUR left arm
export const basket = (S) => oliveBasket62(S);
export const carryB = (Bk, Y, dy = -0.25) => { const p = pinky(Y, 'L'); Bk.position.set(p.x, p.y + dy, p.z); Bk.rotation.y = Y.root.rotation.y; };
export const ARM = { lFwd: 62, lUp: -8 };   // left arm cradling the basket
// glowing eyes on the Gorgon (or on you): ey = eyes(S, col, s); ey(A, k, t)
export const eyes = (S, col = VIO, s = GS) => { const gs = [-1, 1].map(() => { const g = glow44(col, 1, 0.95); S.add(g); return g; }); return (A, k = 1, t = 0) => gs.forEach((g, i) => { const p = headPt(A, (i ? 1 : -1) * 0.2, 0.19, 0.64); g.position.set(...p); g.scale.setScalar(Math.max(0.001, k) * s * (0.46 + Math.sin(t * 30 + i) * 0.06)); g.visible = k > 0.02; }); };
// little Niko flying his kite with his back to the sea: returns { K, U(t, k) }  (k = 0: the kite hangs on the string, forgotten)
export const KITE = [2.9, 13.5, 5];   // kite position relative to Niko
export const kiter = (S, f = 'gleeful', pos = NK) => { const K = niko(S, f, pos, 8); const Kt = kite(S, [pos[0] + KITE[0], KITE[1], pos[2] + KITE[2]], { s: 0.85, c1: 0xe8302a, c2: 0xf2c030 }); const St = string62(S);
  const U = (t, k = 1, pose) => { K.pose(pose || ps(idle(t, 1, 3), { rFwd: 132 + Math.sin(t * 3.1) * 8, rUp: 8, lFwd: 108 + Math.cos(t * 2.7) * 8, lUp: 6, nod: -30, lean: -6, bob: Math.abs(Math.sin(t * 3.1)) * 0.05 })); const kp = [pos[0] + KITE[0] + Math.sin(t * 1.1) * 1.4 * k, KITE[1] + Math.sin(t * 1.7) * 0.8 * k, pos[2] + KITE[2] + Math.cos(t * 0.9) * 0.6]; Kt.position.set(...kp); Kt.rotation.set(-0.5, 0.3, Math.sin(t * 1.3) * 0.25); kiteFlutter(Kt, t, 1); const p = pinky(K, 'R'); St([p.x, p.y, p.z], [kp[0], kp[1] - 2.1, kp[2]]); }; return { K, U, Kt }; };

// LOOP — the opening frame and the frame the video ends on. u = seconds relative to the cut (line 1 plays u 0 → +2.8, line 44 plays u −d → 0).
//   Blocking: backlit agora at sunset, the sea blazing behind. The Gorgon (x 0, z −26) glares down at YOU (foreground, 3/4 back, olive basket on your arm, trembling); her eyes light up violet and she spreads her claws;
//   you look up at her, then turn your head toward us. Camera: low slow crane-in from behind your shoulder, lens 20 — a scale shot against the sun.
export const LOOP = (u0) => (S, cam) => { const E = world(S, cam, BACK); const O = gorgon(S, 'evil'); const ey = eyes(S); const Y = you(S, 'terror', [2.5, 0, 7.5], 168); const Bk = basket(S); E.key(8, 5, 15, 1.1);
  return (t, d) => { const u = u0 === 0 ? t : t - d; E.update(u + 10); O.U(u + 10, sp([[-3, GP.loom], [-0.3, GP.loom], [0.9, ps(GP.claws, { lean: 8, nod: 26 })]], u)); face(O, u, [[-9, 'evil'], [0.5, 'yell']]); gkey(E, O, 3); ey(O, sm(u, -0.6, 0.6), u);
    const turn = sm(u, -1.6, -0.6); Y.pose(ps(idle(u + 10), ARM, { nod: -24, turn: lerp(0, 50, turn), rUp: 14, lean: -6, rFwd: 30 }, trem(u, 1))); face(Y, u, [[-9, 'gasp'], [-1.0, 'terror']]); carryB(Bk, Y);
    const p = sm(u, -3.2, 3.0); C(cam, p, [9.5, 1.3, 20.5], [8.6, 1.2, 17.8], [1.6, 7.7, -4], [1.2, 8.9, -10], 20); if (u > 0.8) rumble(cam, u, 0.6); }; };

export const SHOTS_A = [
  // 2 — Your choice decides the power you unlock.
  //   Blocking: YOU alone in the calm agora (sea + harbour columns behind), palms up, four orbs — red, blue, yellow, green — circle you; you follow them, amazed. Camera: front medium, push-in, lens 30.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'ooh', HERO, -8); const O = orbs(S); E.key(2, 6, 16, 0.8);
    return (t, d) => { E.update(t); Y.pose(ps(idle(t), hit([[0, { rFwd: 30, lFwd: 30 }], [0.35, { rFwd: 72, lFwd: 72, rUp: 22, lUp: 22 }]], t), { turn: Math.sin(t * 2.2) * 26, nod: -6 })); face(Y, t, [[0, 'ooh'], [d * 0.5, 'whoa']]);
      O(t + 1, [HERO[0], 5.3, HERO[2]], 2.3, sm(t, 0, 0.3)); C(cam, t / d, [1.6, 4.9, 24], [2.0, 4.8, 22], [3, 4.2, 8], [3, 4.4, 8], 30); }; },
  // 3 — You live in the marble city of Thessa.
  //   Blocking: scale shot — the whole harbour city at golden hour: the temple on the left, the stairs + white upper town on the right, market awnings, the columns, boats, islands and the sun on the sea. Townsfolk stroll, Niko runs with his kite, the priestess shops, YOU wave from the olive stall.
  //   Camera: high crane rising from the south, lens 20.
  (S, cam) => { const E = world(S, cam, FRONT); const Kd = kiter(S, 'gleeful', [-6, 0, 16]); const Y = you(S, 'happy', SELL, 0); const P = priest(S, 'happy', [17.5, 0, 3.2], 170); const W = [[-18, 6, 80, 1], [8, 20, -90, 2], [-30, 14, 60, 3], [24, 10, -100, 4], [0, -18, 90, 5], [-4, 34, 0, 6]].map(([x, z, ry, i]) => town(S, i, 'happy', [x, 0, z], ry));
    return (t, d) => { E.update(t); W.forEach((w, i) => { const a = w.root.rotation.y; w.root.position.x += Math.sin(a) * 0.028; w.root.position.z += Math.cos(a) * 0.028; w.pose(ps(walk(t + i, 0.85, 22), i % 2 ? { rFwd: -12 } : {})); }); Kd.U(t); P.pose(ps(idle(t, 1, 2), { rFwd: 70 + Math.sin(t * 3) * 6, nod: 8 }));
      Y.pose(ps(idle(t), { rUp: 150 + Math.sin(t * 8) * 14, lFwd: 30 })); C(cam, t / d, [10, 13, 72], [5, 22, 62], [0, 8, -20], [0, 9, -24], 22); }; },
  // 4 — You're no hero. You just sell olives.
  //   Blocking: (a) behind your stall (green-striped awning, crates of olives) YOU offer the priestess an olive with a salesman's grin, she tastes and nods; (b) close: you shrug at us, palms up — no sword, no shield, just olives.
  //   Camera: (a) 3/4 front from the plaza, lens 26; (b) front close-up under the awning, lens 34.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'cheese', SELL, 0); const P = priest(S, 'happy', [22.4, 0, 2.4], 205); E.key(17, 4, 4, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t);
      Y.pose(ps(idle(t), k === 0 ? hp([[0, { rFwd: 40, lUp: 20 }], [0.4, { rFwd: 84, rUp: -8, lUp: 40, lFwd: 30, lean: 8 }]], t) : hp([[d * 0.5, { rFwd: 30 }], [d * 0.62, { lUp: 36, lFwd: 40, rUp: 36, rFwd: 40, tilt: 9 }]], t))); face(Y, t, [[0, 'cheese'], [d * 0.5, 'flat'], [d * 0.84, 'happy']]);
      P.pose(ps(idle(t, 1, 2), hp([[0, { rFwd: 60 }], [0.5, { rFwd: 122, nod: 6 }], [1.0, { rFwd: 60, nod: 10 }]], t), { nod: Math.max(0, Math.sin(t * 6)) * 6 })); face(P, t, [[0, 'happy'], [0.7, 'delighted']]);
      if (k === 0) C(cam, q, [10.5, 3.6, 8.4], [11.3, 3.7, 7.4], [18.4, 3.9, -3.4], [18.6, 4.0, -3.6], 26); else faceCam(cam, q, hd(Y), 0, { dist: 7.8, lens: 34, side: 0.5, push: 0.7, look: -0.4, up: -0.6 }); }; },
  // 5 — Then the sea starts to bubble,
  //   Blocking: (a) between the harbour columns the sea boils: foam domes, spray, the moored boat rocks; (b) at the stall YOU turn from your olives toward the sea, puzzled, then alarmed.
  //   Camera: (a) long push toward the water, rumble; (b) close-up from the sea side, lens 32.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'happy', SELL, -155); const spl = [0, 1, 2, 3, 4].map(() => splash62(S, 26)); const bu = burst44(S, 60, 0xffffff); E.key(15, 5, -10, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.56]); E.update(t); spl.forEach((s, i) => s(t, [-9 + i * 4.2 + (i % 2) * 2, -1.5, -42 - (i % 3) * 5], 0.02 + i * 0.2, { r: 7, h: 8 + i * 2, life: 1.3 })); bu(t, [0, -1, -46], 0.5, { speed: 9, size: 0.9, life: 1.2, up: 1 });
      Y.pose(ps(idle(t), hp([[d * 0.56, { nod: 10, rFwd: 40 }], [d * 0.7, { nod: -8, lean: -6, rFwd: 16 }]], t), trem(t, k * 0.6))); face(Y, t, [[0, 'happy'], [d * 0.62, 'suspicious'], [d * 0.86, 'gasp']]);
      if (k === 0) { C(cam, q, [1.5, 4.4, -4], [1, 5, -14], [0, -1, -46], [0, 0.5, -46], 30); rumble(cam, t, 0.4 + q * 1.0); } else { C(cam, q, [14.4, 4.3, -11.6], [14.9, 4.4, -10.8], [19, 4.6, -5.2], [19, 4.7, -5.2], 32); rumble(cam, t, 0.4); } }; },
  // 6 — and a giant Gorgon walks out of the waves.
  //   Blocking: beyond the quay the Gorgon rises out of the sea — snakes first, then the glowing eyes, shoulders, the violet gown — and wades toward the city, water pouring off her. YOU (foreground, back to us, small) stagger backward; a townsman sprints across.
  //   Camera: low in the agora looking up between the harbour columns, lens 24, rumble + a shake on each stride.
  (S, cam) => { const E = world(S, cam, BACK); const O = gorgon(S, 'evil', [0, -22, -60]); const ey = eyes(S); const Y = you(S, 'terror', [8, 0, 13], 180); const N = town(S, 2, 'terror', [-14, 0, -4], 90); const sp1 = splash62(S, 40), sp2 = splash62(S, 40), sp3 = splash62(S, 30);
    return (t, d) => { E.update(t); const w = sm(t, 0, d); const z = lerp(-60, -43, w), y = lerp(-22, -3, sm(t, 0, d * 0.9)); place(O, 0, y, z); const st = Math.sin(t * 4.4); O.U(t, GP.loom, { rLeg: st * 22, lLeg: -st * 22, rFwd: 8 - st * 16, lFwd: 8 + st * 16, bodyTurn: st * 5 }); face(O, t, [[0, 'evil']]); gkey(E, O, 3.4); ey(O, 1, t);
      sp1(t, [0, -1.5, z + 2], 0.05, { r: 12, h: 16, life: 1.5 }); sp2(t, [-2, -1.5, -50], 0.75, { r: 10, h: 12, life: 1.4 }); sp3(t, [3, -1.5, -45], 1.45, { r: 10, h: 12, life: 1.2 });
      place(Y, 8, 0, lerp(13, 15.2, sm(t, 0.3, d))); Y.pose(ps(idle(t), { lean: -12, nod: -26, rUp: 50, lUp: 50 }, trem(t, 1.2), { rLeg: Math.sin(t * 9) * 16, lLeg: -Math.sin(t * 9) * 16 })); face(Y, t, [[0, 'gasp'], [0.4, 'terror']]);
      place(N, -14 + t * 10, 0, -4, 90); N.pose(flee(t, 1.5)); C(cam, t / d, [5.5, 2.3, 28], [5.2, 2.1, 26], [0.6, 8, -40], [0.6, 11, -44], 24); rumble(cam, t, 0.5); shake(cam, t, 0.72, 1.4, 0.5); shake(cam, t, 1.43, 1.4, 0.5); shake(cam, t, 2.14, 1.6, 0.5); }; },
  // 7 — Snakes for hair. One look turns you to stone.
  //   Blocking: (a) her head against the sky: eleven snakes writhe and hiss, she grins; (b) old Dorus the fisherman runs for it along the quay — a violet beam from her eyes sweeps down and hits him; (c) close: Dorus, frozen mid-stride, grey stone from bandana to boots.
  //   Camera: (a) lens 40 push on the snakes; (b) low 3/4 from the agora, the beam cutting the frame, lens 24; (c) front close-up of the statue, lens 34.
  (S, cam) => { const E = world(S, cam, SIDE); const O = gorgon(S, 'evil'); const ey = eyes(S); const F = fisher(S, 'terror', [-6, 0, -15], 110), FS = fisher(S, 'terror', [0, -400, 0], 110, true); const bm = beam62(S, VIO), pf = puff58(S, 0xc8c8c4, 16), du = dust44(S, 14);
    return (t, d) => { const [k, q] = seg(t, d, [0.3, 0.72]); E.update(t); const hitT = d * 0.6; O.U(t, k === 0 ? GP.stand : ps(GP.point, { rFwd: -30, turn: -24, nod: 10 })); face(O, t, [[0, 'evil'], [d * 0.3, 'smug'], [hitT, 'evil']]); gkey(E, O, 2.6); ey(O, k === 0 ? 0.5 + q * 0.5 : 1, t);
      const fx = lerp(-7, 6, ramp(t, d * 0.3, hitT)); const frozen = t >= hitT; const RUNP = { rLeg: 40, lLeg: -34, rUp: 118, lUp: 96, lean: 16, nod: -10 };
      place(F, frozen ? 0 : fx, frozen ? -400 : 0, -15, 110); place(FS, frozen ? 6 : 0, frozen ? 0 : -400, -15, 110); F.pose(flee(t, 1.5)); FS.pose(RUNP);
      const e = headPt(O, 0, 0.19, 0.66); bm(e, [fx, 3, -15], k === 1 ? ramp(t, hitT - 0.35, hitT - 0.05) * (t < hitT + 0.25 ? 1 : 0) : 0, t, { r: 1.1 }); pf(t, [6, 3, -15], hitT, 3.2, 0.6); du(t, [6, 0.3, -15], hitT, 3, 0.8);
      if (k === 0) { const h = hd(O); C(cam, q, [h[0] + 4, h[1] - 4, h[2] + 24], [h[0] + 3, h[1] - 3, h[2] + 19], [h[0], h[1] + 1.2, h[2] + 2], [h[0], h[1] + 1.4, h[2] + 2], 40); }
      else if (k === 1) { C(cam, q, [-6, 2.6, 12], [-5, 2.8, 10.5], [2, 8.5, -16], [3.5, 7.5, -16], 24); shake(cam, t, hitT, 1.2, 0.4); }
      else C(cam, q, [13.4, 3.6, -15.6], [12.6, 3.8, -15.9], [6, 3.7, -15], [6, 3.9, -15], 34); }; },
  // 8 — And little Niko is flying his kite, right in her way.
  //   Blocking: (a) Niko stands in the middle of the agora, eyes on his red-and-gold kite, tugging the string, grinning — and behind him two giant violet legs thump down, the Gorgon's shadow sliding over him; (b) close: he laughs up at the kite as the shadow covers his face.
  //   Camera: (a) low front wide, lens 24, slow push, shake on the footfall; (b) front close-up, lens 36.
  (S, cam) => { const E = world(S, cam, { ...BACK, sun: [20, 70, -220] }); const Z = kiter(S); const O = gorgon(S, 'evil', [-3, 0, -36]); E.key(-5, 4, -1, 1.2);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.update(t); const st = sm(t, 0.5, 1.3); place(O, -3, Math.sin(st * Math.PI) * 1.2, lerp(-36, -27, st)); O.U(t, GP.loom, { rLeg: Math.sin(st * Math.PI) * 40 }); Z.U(t); face(Z.K, t, [[0, 'gleeful'], [d * 0.7, 'haha']]);
      if (k === 0) { C(cam, q, [-3.2, 1.9, 2.2], [-3.8, 2.1, 0.8], [-7, 3.8, -9], [-7, 4.4, -9], 24); shake(cam, t, 1.3, 1.6, 0.6); } else faceCam(cam, q, hd(Z.K, 0.1), 8, { dist: 6.2, lens: 36, side: 0.9, push: 0.7, look: 0.0, up: 0.9 }); }; },
  // 9 — So, what do you do?
  //   Blocking: close-up of YOU: you look toward Niko, then up at the Gorgon, and set your jaw. Camera: front close-up push, lens 36.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'gasp', HERO, -20); E.key(2, 6, 16, 0.9);
    return (t, d) => { E.update(t); Y.pose(ps(idle(t), trem(t, 0.6), hp([[0, { turn: -44, nod: 4 }], [0.25, { turn: 20, nod: -22, lean: -6 }], [d * 0.7, { turn: 0, nod: -4, rFwd: 24, lFwd: 24 }]], t))); face(Y, t, [[0, 'gasp'], [d * 0.6, 'determined']]);
      faceCam(cam, sm(t, 0, d), hd(Y), -20, { dist: 7.6, lens: 36, side: 0.6, push: 1.0, look: 0.7 }); }; },
  // 10 — Option A: throw your olives at her.  (card + dots own the top 30 %: action in the lower two thirds)
  //   Blocking: YOU scoop a fistful out of the basket, wind up like a pitcher and let fly — olives streak up and out of frame toward the two giant violet legs behind you. Camera: low front 3/4, lens 24.
  (S, cam) => { const E = world(S, cam, SIDE); const O = gorgon(S, 'evil'); const Y = you(S, 'determined', HERO, 28); const Bk = basket(S); const ol = toss62(S, 12); E.key(8, 4, 14, 0.9);
    return (t, d) => { E.update(t); O.U(t, GP.loom); gkey(E, O); Y.pose(ps(idle(t), ARM, hp([[0, { rFwd: 30, rUp: -20 }], [0.5, { rFwd: 60, rUp: -34, nod: 14 }], [1.0, { rFwd: -60, rUp: 20, lean: -12, bodyTurn: -24, nod: -10 }], [1.35, { rFwd: 150, rUp: 6, lean: 14, bodyTurn: 20, rLeg: -18, lLeg: 22 }], [2.2, { rFwd: 110, lean: 8, bodyTurn: 10 }]], t))); face(Y, t, [[0, 'determined'], [1.0, 'furious'], [1.4, 'yell']]); carryB(Bk, Y);
      const p = pinky(Y, 'R'); ol(t, [p.x, p.y + 0.4, p.z], [-2, 24, -14], 1.3, { arc: 2, spread: 1.6, life: 0.9, bounce: 0 }); C(cam, t / d, [11, 1.8, 17.5], [10.4, 2.0, 16.4], [2.8, 6.8, 6], [2.8, 7.2, 6], 24); }; },
  // 11 — Option B: run and cover Niko's eyes.
  //   Blocking: from behind Niko (foreground, back to us, tugging the kite string), YOU sprint straight at us across the agora, arms already reaching for his face. Camera: low behind Niko, pulling back a touch, lens 32.
  (S, cam) => { const E = world(S, cam, FRONT); const Z = kiter(S); const Y = you(S, 'determined', HERO, -146); E.key(-8, 5, -16, 1.4);
    return (t, d) => { E.update(t); Z.U(t); const w = t / d; const x = lerp(4, -5.4, w), z = lerp(9, -4.2, w); place(Y, x, 0, z, -146); Y.pose(ps(run(t, 1.6, 46), w > 0.6 ? { rFwd: 60, lFwd: 60 } : {})); face(Y, t, [[0, 'determined'], [d * 0.55, 'yell']]);
      C(cam, t / d, [-13, 2.5, -13.2], [-13.6, 2.6, -14], [-4, 4.4, -2], [-4.4, 4.7, -2.4], 32); }; },
  // 12 — Option C: grab the golden harp.
  //   Blocking: YOU skid up to the marble pedestal, snatch the golden harp off it and hold it up beside your face with a hopeful grin — it glows. Camera: front medium, lens 30.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'eager', [-4, 0, 6.4], -80); const H = harp62(S); H.visible = false; E.key(-7, 5, 16, 1.0);
    return (t, d) => { E.update(t); const w = sm(t, 0, 0.7); place(Y, lerp(-4, -7.2, w), 0, lerp(6.4, 5.4, w), lerp(-80, -8, sm(t, 0.8, 1.3))); const got = t > 0.85;
      Y.pose(ps(t < 0.7 ? run(t, 1.5, 40) : idle(t), hp([[0.55, { rFwd: 30 }], [0.85, { rFwd: 96, rUp: 34, lean: 10 }], [1.35, { rFwd: 128, rUp: 14, tilt: -8 }]], t))); face(Y, t, [[0, 'eager'], [1.2, 'cheese']]);
      E.harp.visible = !got; H.visible = got; inHand(H, Y, -0.9); H.rotation.y = Y.root.rotation.y * D; H.userData.glow(sm(t, 1.1, 1.7)); C(cam, t / d, [-6.2, 3.4, 16.4], [-6.6, 3.5, 15.2], [-8, 4.6, 5], [-8, 4.8, 5], 30); }; },
  // 13 — Option D: hide in a giant jar.
  //   Blocking: YOU bolt up the east stairs, arms flailing, toward the giant painted jar on the top landing. Camera: low at the foot of the stairs looking up, lens 26.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'terror', [28, 0, -2], 90); E.key(30, 6, 8, 1.2);
    return (t, d) => { E.update(t); const x = lerp(27, 44, sm(t, 0, d * 1.05)); const y = Math.max(0, Math.min(8, (x - 29.4) / 2)); place(Y, x, y + Math.abs(Math.sin(t * 11)) * 0.15, -2, 90); Y.pose(flee(t, 1.3)); face(Y, t, [[0, 'terror'], [0.9, 'bigmouth']]);
      C(cam, t / d, [20, 2.0, 2.2], [21.5, 2.4, 1.6], [38, 6, -2], [40, 8, -2], 26); }; },
  // 14 — Pick one! You have five seconds.  (+5.3 s countdown: grid 0.19–0.43 and ring 0.48–0.62 over the frame, so YOU stay in the bottom third)
  //   Blocking: YOU stand in the agora facing us, basket on your arm, looking toward the olives / Niko / the harp / the stairs, deciding; behind you the Gorgon looms, eyes smouldering, snakes coiling.
  //   Camera: very slow orbit + push from a high-ish angle so you sit low in frame, lens 26.
  (S, cam) => { const E = world(S, cam, SIDE); const O = gorgon(S, 'evil'); const ey = eyes(S); const Y = you(S, 'thinking', [3, 0, 10], 0); const Bk = basket(S); E.key(3, 7, 18, 1.1);
    return (t, d) => { E.update(t); O.U(t, GP.loom, { rFwd: 8 + Math.max(0, Math.sin(t * 2.4)) * 10, turn: Math.sin(t * 0.5) * 6 }); face(O, t, [[0, 'evil'], [d * 0.5, 'eyebrow'], [d * 0.8, 'evil']]); gkey(E, O); ey(O, 0.45 + Math.sin(t * 2) * 0.15, t);
      Y.pose(ps(idle(t), ARM, { turn: Math.sin(t * 1.3) * 36, nod: -4 + (Math.sin(t * 0.65) > 0.8 ? 14 : 0) }, t > d * 0.75 ? { rFwd: 20, rUp: 20 } : {})); face(Y, t, [[0, 'thinking'], [d * 0.35, 'suspicious'], [d * 0.7, 'determined']]); carryB(Bk, Y);
      C(cam, t / d, [6.5, 10.5, 27], [5, 9.8, 25], [3, 9.0, -2], [3, 9.4, -4], 26); }; },
];
