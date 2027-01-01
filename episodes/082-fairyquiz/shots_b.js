// Episode 082 (quiz: What Fairy Would You Be?) — lines 15–43: the four paths (A love · B bubbles · C honey · D bounce) and the recap.
import * as THREE from 'three';
import { idle, walk, run, D, seg, pinky, orb44, burst44, dust44, aura44, glow44, acorn82, bucket82, ladybug82, dewdrop82, stick82, hive82, bees82, hearts82, bubble82, bubbles82, honey82, SIT, HUDDLE } from '../../engine/kit.js';
import { you, pim, folk, mk, toad, TP, tsp, thp, tl, wv, hop, hops, lick, PS, ps, ramp, sm, lerp, lv, lp, place, faceCam, hd, hp, sp, shake, rumble, face, clamp01, C, V, allow, world, FRONT, BACK, SIDE, HERO, TD, PIMP, WORK, ACORNS, HIVE, SHROOM, POST, OC, PINK, BLUE, GOLD, GREEN, trem, flee, inHand, v3a, flail } from './common.js';
import { orbs, fl, chase, fly, throwP, stickIn, gloom, HIDE, HRY, YAC, YRA, YHV, YRH } from './shots_a.js';

const backOut = (x) => { if (x <= 0) return 0; if (x >= 1) return 1; const c = 1.7, u = x - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
const UA = [-2, 0, 2];                                       // where YOU stand for the unlock cards
const unlockCam = (cam, p, U, dy = 0) => C(cam, p, [U[0] + 2.6, 2.1, U[2] + 10.2], [U[0] + 2.2, 2.2, U[2] + 9.5], [U[0], 5.3 + dy, U[2]], [U[0], 5.35 + dy, U[2]], 22);
const unlockCam2 = (cam, p, U, dy = 0) => C(cam, p, [U[0] - 3.0, 1.7, U[2] + 9.0], [U[0] - 2.4, 1.8, U[2] + 8.2], [U[0], 5.5 + dy, U[2]], [U[0], 5.55 + dy, U[2]], 24);
const clap = (t, s = 14) => ({ rFwd: 70, lFwd: 70, rUp: -18 + Math.sin(t * s) * 14, lUp: -18 + Math.sin(t * s) * 14 });
// the cheering neighbours for the unlock cards (two fairies + Pim)
const fans = (S, f = ['gleeful', 'delighted', 'gleeful']) => { const a = folk(S, 3, f[0], [UA[0] - 6.4, 0, UA[2] - 3.0], 14), b = folk(S, 6, f[1], [UA[0] + 6.8, 0, UA[2] - 3.4], -14); const j = pim(S, f[2], [UA[0] - 5.4, 0, UA[2] + 2.6], 16);
  const U = (t) => { a.root.position.y = Math.abs(Math.sin(t * 7)) * 0.35; a.pose(ps(idle(t, 1, 3), clap(t, 15))); b.pose(ps(idle(t, 1, 4), clap(t, 13))); j.root.position.y = Math.abs(Math.sin(t * 8 + 1)) * 0.3; j.pose(ps(idle(t, 1, 5), { rUp: 150, lUp: 150 })); fl(t, a, b, j); }; U.j = j; U.a = a; U.b = b; return U; };
const glows = (S, col, size = 1.4) => { const a = glow44(col, size, 0.8), b = glow44(col, size, 0.8); S.add(a); S.add(b); return (Y, k, t) => { a.position.copy(pinky(Y, 'R')); b.position.copy(pinky(Y, 'L')); const s = size * k * (1 + Math.sin(t * 14) * 0.15); a.scale.setScalar(Math.max(0.001, s)); b.scale.setScalar(Math.max(0.001, s)); }; };
const heroP = (t, d) => hp([[0, { rFwd: 40, rUp: 60, lUp: 20 }], [0.5, { rFwd: 30, rUp: 138, lUp: 30, lFwd: -12 }], [d * 0.7, { rFwd: 30, rUp: 138, lUp: 30, lFwd: -12 }], [d * 0.8, { rFwd: 100, rUp: 10, lUp: 34, lFwd: -14 }]], t);
// Pim towed along by the hand, flying flat out behind YOU (heading ry, degrees)
const tow = (P, Y, ry, t) => { const fx = Math.sin(ry * D), fz = Math.cos(ry * D); const p = Y.root.position; P.root.position.set(p.x - fx * 2.5 + fz * 1.7, p.y + 2.0 + Math.sin(t * 9) * 0.25, p.z - fz * 2.5 - fx * 1.7); P.root.rotation.order = 'YXZ'; P.root.rotation.set(1.05, ry * D, 0); P.pose({ rFwd: 150, lFwd: 150, nod: -50, rLeg: Math.sin(t * 12) * 16, lLeg: -Math.sin(t * 12) * 16 }); P.flap(t, 1.8, 26); };
const upright = (P) => { P.root.rotation.x = 0; P.root.rotation.z = 0; };
// the hive worn as a hat (it landed on your head)
const hiveHat = (S) => { const h = hive82(S, 0.44); return (Y, tilt = 0.22) => { const p = hd(Y); h.position.set(p[0], p[1] + 1.3, p[2]); h.rotation.set(0, Y.root.rotation.y, tilt); return h; }; };
// the tongue wound round the post: mouth → `turns` coils round the stem → an end point. th0 = the angle it arrives at
const coil = (W, turns, end, r = 0.75) => { const m = wv(W, 'mouth'); const th0 = Math.atan2(m[2] - POST[2], m[0] - POST[0]) + Math.PI / 2; const pts = [m, [lerp(m[0], POST[0], 0.5), lerp(m[1], 5, 0.5) - 1, lerp(m[2], POST[2], 0.5)]]; const n = Math.max(1, Math.ceil(turns * 9));
  for (let i = 0; i <= n; i++) { const a = th0 + (i / n) * turns * 6.2832; pts.push([POST[0] + Math.cos(a) * 1.75, 4.4 + (i / n) * turns * 0.55, POST[2] + Math.sin(a) * 1.75]); } if (end) pts.push(end); W.tongue(pts, r, end ? 0.9 : 1.1); return th0; };
// a bounce from a to b (ground [x, y, z] → [x, y, z]) with an apex h: u 0..1
const arc = (a, b, u, h) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * h, lerp(a[2], b[2], u)];

export const SHOTS_B = [
  // ===================== A — THROW AN ACORN → LOVEBUG (love, pink) =====================
  // 15 — If you picked A, you throw an acorn.
  //   Blocking: (a) YOU by the acorn heap wind up and hurl the acorn; (b) we fly behind the spinning acorn as it sails across the clearing at the toad's huge face.
  //   Camera: (a) low front 3/4, lens 28; (b) chasing the acorn, lens 26.
  (S, cam) => { const E = world(S, cam, BACK); const W = toad(S, TD, 0); const Y = you(S, 'determined', YAC, YRA); const Ac = acorn82(S, 1.25); const dk = gloom(S); E.key(9, 5, -14, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.U(t); const tr = 0.72; const a = [10.8, 6.6, -7], n = wv(W, 'nose'); const u = clamp01((t - tr) / (d - tr + 0.25)); W.U(t, TP.hungry, { ly: -0.5 }); dk(t, W);
      Y.pose(ps(idle(t), throwP(t, tr))); face(Y, t, [[0, 'determined'], [tr - 0.3, 'yell'], [tr + 0.4, 'eager']]); fl(t, Y); if (t < tr) { inHand(Ac, Y, 0.4); Ac.rotation.set(0, 0, 0); } else fly(Ac, a, n, u, 6, 16);
      if (k === 0) C(cam, q, [6.9, 2.0, -16.6], [7.3, 2.2, -15.6], [11.5, 5.6, -5.5], [11.5, 5.8, -5.5], 28); else { const p = Ac.position; C(cam, 0, [p.x + 2.2, p.y + 0.6, p.z + 6.5], [p.x + 2.2, p.y + 0.6, p.z + 6.5], [lerp(p.x, n[0], 0.5), lerp(p.y, n[1], 0.5) - 1, lerp(p.z, n[2], 0.5)], [0, 14, -34], 26); } }; },
  // 16 — It bounces off his nose, and now he's mad.
  //   Blocking: (a) close on his nose: the acorn bonks it — boing — and ricochets away; he flinches and blinks; (b) his whole face: the brows slam down, the throat swells, his eyes drop to you.
  //   Camera: (a) 3/4 on the nose, lens 30; (b) low angle from the path looking up, lens 24, rumble.
  (S, cam) => { const E = world(S, cam, SIDE); const W = toad(S, TD, 0); const Ac = acorn82(S, 1.25); const st = burst44(S, 26, 0xfff0a0); const dk = gloom(S); E.key(-4, 12, -22, 3.6, 1, 0xffe0c0, 120);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.U(t); const tb = d * 0.5, th = 0.28; const n = wv(W, 'nose'); if (t < th) fly(Ac, [n[0] + 3, n[1] + 1, n[2] + 12], n, t / th, 1.5, 10); else fly(Ac, n, [n[0] - 12, n[1] - 15, n[2] + 14], clamp01((t - th) / 0.8), 8, 18); st(t, n, th, { speed: 8, size: 1.2, life: 0.5 });
      W.U(t, thp([[0, TP.hungry], [th, TP.hungry], [th + 0.1, TP.ouch], [tb - 0.2, { ...TP.ouch, lid: 0 }], [tb + 0.25, TP.mad], [d, { ...TP.mad, throat: 0.9, pitch: 8 }]], t), { ly: t > tb ? -0.9 : 0 }); dk(t, W, t > tb ? 1 : 0.5);
      if (k === 0) C(cam, q, [-6, 14, -18.5], [-5, 14.4, -20], [0, 15.2, -31], [0, 15.2, -31], 30); else { C(cam, q, [-3, 3, -13], [-2.6, 3.4, -15], [0, 14, -36], [0, 14.5, -36], 24); rumble(cam, t, 0.7); } }; },
  // 17 — His tongue shoots out, and reels you in,
  //   Blocking: (a) over your shoulder: his mouth snaps open and the tongue fires straight down the clearing — splat, onto your tunic; (b) from beside his chin: you are yanked off your feet and fly up the path toward us, arms and legs flailing.
  //   Camera: (a) behind you, lens 22; (b) low beside the mouth looking back at you, lens 24.
  (S, cam) => { const E = world(S, cam, SIDE); const W = toad(S, TD, 0); const Y = you(S, 'scared', HERO, 180); const sp2 = burst44(S, 24, 0xff8ab0); const dk = gloom(S); E.key(2, 5, 4, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.46]); E.U(t); const tb = d * 0.46, t1 = 0.3, t2 = 0.46; const u = sm(t, tb, d + 0.1); const yp = [lerp(2, 0.6, u), lerp(0, 9.4, u) + Math.sin(u * Math.PI) * 2, lerp(-4, -25, u)]; place(Y, ...yp, 180 + u * 540);
      const belly = [yp[0], yp[1] + 3, yp[2] - 0.6]; lick(W, belly, t < t2 ? ramp(t, t1, t2) : 1, 2.2 * (1 - u)); sp2(t, belly, t2, { speed: 6, size: 1, life: 0.4 });
      W.U(t, thp([[0, TP.mad], [t1 - 0.05, { ...TP.mad, jaw: 0.1 }], [t1 + 0.08, TP.wide], [d, TP.wide]], t)); dk(t, W);
      Y.pose(t < t2 ? ps(idle(t), hp([[0, { lean: -6 }], [0.25, { lean: -14, rUp: 50, lUp: 50, nod: -16 }]], t), trem(t, 1)) : ps(flail(t, 1), { lean: 26 })); face(Y, t, [[0, 'scared'], [t2, 'gasp'], [tb, 'terror']]); Y.flap(t, 1.8, 24);
      if (k === 0) C(cam, q, [4.8, 5.6, 4], [4.4, 5.4, 2.6], [1, 9, -30], [1, 9.5, -30], 22); else C(cam, q, [-9, 2.2, 2], [-8, 2.6, 0], [yp[0] * 0.6, yp[1] * 0.7 + 5, yp[2] - 6], [yp[0] * 0.6, yp[1] * 0.7 + 5, yp[2] - 6], 22); }; },
  // 18 — you shut your eyes, and smack, you kiss his nose.
  //   Blocking: (a) close: YOU dangle in front of his face on the end of the tongue, eyes screwed shut, trembling; (b) profile: the tongue swings you in and — smack — you land lips-first on the tip of his nose; pink hearts pop, and his eyes go wide.
  //   Camera: (a) close 3/4 on you, lens 32; (b) profile two-shot of you and the nose, lens 30.
  (S, cam) => { const E = world(S, cam, SIDE); const W = toad(S, TD, 0); const Y = you(S, 'wince', [0.6, 9.4, -25], 125); const hb = burst44(S, 40, PINK), H = hearts82(S, 26, PINK); E.key(6, 15, -22, 1.6); E.key(4, 18, -20, 2.4, 1, 0xffd0e0, 50);
    return (t, d) => { const [k, q] = seg(t, d, [0.42]); E.U(t); const tb = d * 0.42, ts = tb + 0.62; const u = sm(t, tb + 0.1, ts); const n = wv(W, 'nose'); const yp = [lerp(0.6, 0, u), lerp(9.4, 11.0, u) + Math.sin(t * 3) * 0.25 * (1 - u), lerp(-25, n[2] + 1.55, u)]; place(Y, ...yp, lerp(125, 180, u));
      lick(W, [yp[0], yp[1] + 2.6, yp[2] - 0.7], 1, 1.2); W.U(t, thp([[0, { ...TP.wide, jaw: 0.7 }], [ts - 0.05, { ...TP.wide, jaw: 0.6 }], [ts + 0.12, { ...TP.shock, jaw: 0.3, blush: 0.4 }], [d, { ...TP.shock, jaw: 0.2, blush: 1, pink: 0.12 }]], t), { ly: -0.7 });
      Y.pose(ps({ rUp: 30, lUp: 30, rLeg: 10 + Math.sin(t * 5) * 12, lLeg: 10 - Math.sin(t * 5) * 12, lean: u * 14, nod: 6 - u * 6 }, trem(t, 1 - u))); face(Y, t, [[0, 'wince'], [ts + 0.5, 'bugeyes']]); Y.flap(t, 0.6, 30);
      const kiss = [n[0], n[1] + 0.3, n[2] + 0.5]; hb(t, kiss, ts, { speed: 7, size: 1.1, life: 0.6 }); H(t, kiss, ts, ts + 0.8, { size: 1.5, rise: 4.5, spread: 2.2 });
      if (k === 0) { const h = hd(Y); C(cam, q, [h[0] + 6.6, h[1] + 0.5, h[2] - 2.6], [h[0] + 5.8, h[1] + 0.4, h[2] - 2.3], [h[0], h[1] - 0.1, h[2]], [h[0], h[1] - 0.1, h[2]], 32); } else C(cam, q, [12, 16.0, -22], [10.5, 15.8, -23], [0.3, 15.4, n[2] + 1], [0.3, 15.5, n[2] + 1], 30); }; },
  // 19 — Hearts pour out of your hands, he turns bright pink,
  //   Blocking: (a) YOU, dropped on the path in front of him, stare at your hands: they glow pink and hearts stream up out of them; (b) the toad: the pink floods over him from the nose back, his cheeks glow, his eyelids droop — he is in love.
  //   Camera: (a) front medium, low, lens 30; (b) low wide on the toad, lens 22.
  (S, cam) => { const E = world(S, cam, FRONT); const W = toad(S, TD, 0); const Y = you(S, 'stunned', [1, 0, -20], 0); const gl = glows(S, PINK, 1.5); const H1 = hearts82(S, 40, PINK), H2 = hearts82(S, 40, 0xff8ab8), au = aura44(S, 60, PINK); E.key(1, 5, -13, 1.1);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.U(t); const tb = d * 0.5; Y.pose(ps(idle(t), hp([[0, { rFwd: 30, lFwd: 30 }], [0.4, { rFwd: 66, lFwd: 66, rUp: 14, lUp: 14, nod: 18 }], [tb, { rFwd: 80, lFwd: 80, rUp: 34, lUp: 34, nod: -8 }]], t))); face(Y, t, [[0, 'stunned'], [0.8, 'whoa'], [tb, 'sparkle']]); fl(t, Y);
      gl(Y, sm(t, 0.2, 0.7), t); const hnd = v3a(pinky(Y, 'R')); H1(t, [1, hnd[1] + 0.4, -19], 0.3, d, { size: 1.3, rise: 7, spread: 2.4 }); au(t, [1, 0.5, -20], sm(t, 0.3, 0.9), 2.6, 6, 0.4);
      const pk = sm(t, tb - 0.3, tb + 0.9); W.U(t, tl({ ...TP.shock, jaw: 0.2, blush: 1 }, TP.love, pk), { pink: pk }); H2(t, wv(W, 'headPos'), tb, d, { size: 4.2, rise: 14, spread: 15 });
      if (k === 0) faceCam(cam, q, hd(Y), 0, { dist: 8.2, lens: 30, side: 0.6, push: 0.8, look: -0.5, up: -0.8 }); else C(cam, q, [-4, 2.5, -4], [-3, 3, -7], [0, 13, -38], [0, 13.5, -38], 22); }; },
  // 20 — and now he follows you home, carrying your bucket.
  //   Blocking: YOU stroll down the path toward the village, a little embarrassed; the pink toad hops along behind in tiny happy hops with your bucket swinging from his mouth, hearts drifting off him; Pim rides on his head.
  //   Camera: low front, tracking back, lens 22 (a scale shot: the pink toad fills the sky behind you).
  (S, cam) => { const E = world(S, cam, FRONT); const W = toad(S, [0, 0, -42], 0); const Y = you(S, 'nervous', [0, 0, -8], 0); const P = pim(S, 'gleeful', [0, 20, -30], 0); const Bk = bucket82(S, 3.2); const H2 = hearts82(S, 40, PINK), Dn = [0, 1, 2].map(() => dust44(S, 20, 0xd8c8a0)); E.key(1, 5, 8, 1.0);
    return (t, d) => { E.U(t); place(Y, t * 0.3, 0, -8 + t * 3.3, 0); Y.pose(ps(walk(t, 1.25, 28), { turn: Math.sin(t * 1.4) * 22 })); face(Y, t, [[0, 'nervous'], [d * 0.5, 'unimpressed'], [d * 0.8, 'tinysmile']]); fl(t, Y);
      const L = [[0.25, 0.5, [0, -42], [0, -38.8], 3.4], [1.15, 0.5, [0, -38.8], [0, -35.6], 3.4], [2.05, 0.5, [0, -35.6], [0, -32.4], 3.4]]; const hz = hops(W, t, L); W.U(t, TP.love, hz, { jaw: 0.22, ly: -0.5 }); L.forEach((l, i) => Dn[i](t, [0, 0.5, l[3][1] + 12], l[0] + l[1], 14, 0.8));
      const m = wv(W, 'mouth'); Bk.position.set(m[0], m[1] - 4.6, m[2] + 0.4); Bk.rotation.z = Math.sin(t * 5) * 0.2; W.g.updateMatrixWorld(true); const tp = W.head.localToWorld(V(0, 7.3, 2.6)); place(P, tp.x, tp.y - 0.87, tp.z, 0); P.pose(ps({ ...SIT }, { rUp: 150 + Math.sin(t * 9) * 12, lUp: 20 })); P.flap(t, 1);
      H2(t, wv(W, 'headPos'), 0, d, { size: 3.6, rise: 13, spread: 14 }); C(cam, t / d, [3, 2.2, 6], [3.8, 2.4, 15.5], [0.4, 7, -12], [0.6, 7.6, -4], 22); L.forEach(l => shake(cam, t, l[0] + l[1], 0.5, 0.4)); }; },
  // 21 — You are Lovebug. Love powers, unlocked!   (unlock card: the face stays under y 0.50)
  //   Blocking: hero low angle: YOU with glowing pink-red wings blow a kiss — hearts pour off your hands; behind you the love-struck pink toad sighs; Pim and two neighbours cheer.
  //   Camera: low front, lens 22, slow push; second angle from the other side, lens 24.
  (S, cam) => { const E = world(S, cam, FRONT); const W = toad(S, [-2, 0, -46], 0); const Y = you(S, 'smug', UA, 0, { unlock: 0xff4a6a }); const au = aura44(S, 60, PINK), gl = glows(S, PINK, 1.2), H1 = hearts82(S, 40, PINK), H2 = hearts82(S, 40, 0xff8ab8); const F = fans(S); E.key(0, 4, 11, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.U(t); F(t); W.U(t, TP.love, { ly: -0.4, roll: Math.sin(t * 1.5) * 5 }); Y.pose(ps(idle(t), heroP(t, d))); face(Y, t, [[0, 'smug'], [d * 0.5, 'cocky'], [d * 0.8, 'wink']]); Y.flap(t, 1.4, 12); gl(Y, 0.8, t); au(t, [UA[0], 1.2, UA[2]], 1, 2.6, 6.5, 0.42);
      H1(t, [UA[0], 6, UA[2]], 0.2, d, { size: 1.5, rise: 9, spread: 5 }); H2(t, wv(W, 'headPos'), 0, d, { size: 4, rise: 12, spread: 14 }); if (k === 0) unlockCam(cam, q, UA); else unlockCam2(cam, q, UA); }; },

  // ===================== B — RUN AND GRAB PIM → FIZZ (bubbles, blue) =====================
  // 22 — If you picked B, you run and grab Pim.
  //   Blocking: (a) from under the toad's chin: YOU sprint up the path at Pim, arms out; (b) front: you catch her hand mid-circle, spin round and bolt toward us with Pim flying out behind you like a flag, still pointing at her ladybug; the toad's mouth opens behind.
  //   Camera: (a) low north of her, lens 26; (b) low front from the path, lens 24.
  (S, cam) => { const E = world(S, cam, BACK); const W = toad(S, TD, 0); const Y = you(S, 'yell', [1, 0, -10], 200); const K = chase(S); allow(S, ['you', 'pim']); const dk = gloom(S); E.key(-3, 5, -12, 1.1);
    return (t, d) => { const [k, q] = seg(t, d, [0.42]); E.U(t); const tb = d * 0.42, tg = tb + 0.28; W.U(t, tsp([[0, TP.hungry], [tg, TP.hungry], [d, { ...TP.wide, jaw: 0.8 }]], t), { ly: -0.8 }); dk(t, W);
      if (t < tg) { const u = sm(t, 0, tg); place(Y, lerp(1, -2.6, u), 0, lerp(-10, -19.8, u), 200); Y.pose(ps(run(t, 1.9, 46), { rFwd: 40 + u * 40, lFwd: 40 + u * 40, lean: 10 })); K.U(t); }
      else { const u = sm(t, tg, d + 0.2); const ry = lerp(200, 372, sm(t, tg, tg + 0.22)); place(Y, lerp(-2.6, -0.6, u), 0, lerp(-19.8, -12, u), ry); Y.pose(ps(run(t, 1.9, 46), { lFwd: -30, lUp: 30 })); K.on = true; K.U(t); const p0 = K.P.root.position.clone(), r0 = K.P.root.rotation.y; const bl = sm(t, tg, tg + 0.22); tow(K.P, Y, ry, t); K.P.root.position.lerpVectors(p0, K.P.root.position, bl); K.P.root.rotation.x *= bl; }
      face(Y, t, [[0, 'yell'], [tg, 'determined']]); face(K.P, t, [[0, 'gleeful'], [tg + 0.1, 'whoa'], [tg + 0.5, 'gleeful']]); Y.flap(t, 1.5, 18);
      if (k === 0) C(cam, q, [-8, 3.0, -34], [-7.6, 3.1, -34.6], [-4.4, 2.6, -22], [-4.4, 2.8, -21], 26); else C(cam, q, [0.6, 2.2, -5], [1.0, 2.3, -3.6], [-2, 5.2, -22], [-1.4, 5.6, -20], 24); }; },
  // 23 — He hops after you, every hop shakes the ground.
  //   Blocking: the chase: YOU run down the path toward us with Pim in tow; behind you the toad comes on in three enormous hops — every landing throws up a ring of dust, jolts the camera and bounces you both off the ground.
  //   Camera: (a) low front tracking back, lens 20; (b) ground level from the west side for the last hop, lens 20.
  (S, cam) => { const E = world(S, cam, SIDE); const W = toad(S, TD, 0); const Y = you(S, 'terror', [-1, 0, -14], 0); const P = pim(S, 'gleeful', [0, 0, 0], 0); allow(S, ['you', 'pim']); const Dn = [0, 1, 2].map(() => dust44(S, 34, 0xd8c8a0)); const dk = gloom(S); E.key(1, 5, 10, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.6]); E.U(t); const L = [[0.15, 0.62, [0, -52], [0, -43], 10], [1.2, 0.62, [0, -43], [0, -34], 10], [2.25, 0.62, [0, -34], [0, -25], 10]]; const hz = hops(W, t, L); W.U(t, TP.hungry, { jaw: 0.5, ly: -0.8 }, hz); dk(t, W);
      let j = 0; L.forEach((l, i) => { const tl_ = l[0] + l[1]; Dn[i](t, [0, 0.5, l[3][1] + 14], tl_, 26, 1.0); shake(cam, t, tl_, 1.6); if (t > tl_) j = Math.max(j, Math.sin(Math.min(1, (t - tl_) / 0.42) * Math.PI) * 1.3); });
      const u = t / d; place(Y, lerp(-1, 2, u), j, lerp(-14, 7, u), 0); Y.pose(j > 0.1 ? flail(t, 0.7) : ps(run(t, 1.75, 46), { lFwd: -30, lUp: 30 })); face(Y, t, [[0, 'terror'], [d * 0.5, 'yell']]); Y.flap(t, 1.6, 22); tow(P, Y, 0, t);
      if (k === 0) C(cam, u / 0.6, [2.6, 1.6, 1], [3.6, 1.8, 15], [0, 7, -22], [0, 7.5, -12], 20); else C(cam, q, [-14, 0.9, 6], [-13, 1.1, 9], [0, 6.5, -18], [0.5, 6.5, -12], 20); L.forEach(l => shake(cam, t, l[0] + l[1], 1.6)); }; },
  // 24 — You trip, he opens wide, you get the hiccups,
  //   Blocking: (a) you catch a toe and go sprawling; Pim tumbles free and sits up, delighted; (b) from the ground: the toad lands over you and his mouth opens like a cave; (c) close: you sit up, stare into it … and hiccup — a tiny bubble pops out of your mouth.
  //   Camera: (a) low side from the east, lens 22; (b) your view, low, lens 20; (c) close-up, lens 34.
  (S, cam) => { const E = world(S, cam, SIDE); const W = toad(S, [0, 0, -25], 0); const Y = you(S, 'terror', [2, 0, 2], 0); const P = pim(S, 'whoa', [0, 0, 0], 0); allow(S, ['you', 'pim']); const Dn = dust44(S, 24, 0xd8c8a0), Bb = bubbles82(S, 4, BLUE); const dk = gloom(S); E.key(2, 3, 2, 1.2);
    return (t, d) => { const [k, q] = seg(t, d, [0.34, 0.66]); E.U(t); const ta = d * 0.34, tc = d * 0.66, tt = 0.3, th = tc + 0.45; const hz = hop(W, t, 0.2, 0.55, [0, -25], [0, -21], 6); W.U(t, thp([[0, TP.hungry], [ta, { ...TP.hungry, jaw: 0.4 }], [ta + 0.5, TP.wide], [d, TP.wide]], t), hz, { ly: -0.9 }); dk(t, W); shake(cam, t, 0.75, 1.2);
      if (t < tc) { const f = sm(t, tt, tt + 0.3); place(Y, 2, f * 0.5, lerp(2, 6, sm(t, 0, tt + 0.3)), 0); Y.root.rotation.order = 'YXZ'; Y.root.rotation.x = f * 1.45; Y.pose(t < tt ? run(t, 1.75, 46) : { rUp: 100, lUp: 100, rFwd: 40, lFwd: 40, nod: -30 }); Dn(t, [2, 0.3, 8], tt + 0.28, 5, 0.7); }
      else { Y.root.rotation.x = 0; const hc = Math.max(0, Math.sin((t - th) * 18)) * Math.exp(-(t - th) * 7) * (t > th ? 1 : 0); place(Y, 2, -1.45 + hc * 0.5, 6.5, 180); Y.pose(ps({ ...SIT, rUp: 16, lUp: 16, rFwd: -30, lFwd: -30, lean: -16, nod: -18 }, trem(t, 1))); Bb(t, [2, 3.3, 5.4], th, { rise: 2.6, spread: 0.7, size: 0.32, life: 1.1, loop: false }); }
      face(Y, t, [[0, 'terror'], [tt + 0.2, 'wince'], [tc, 'terror'], [th, 'ooh']]); Y.flap(t, 0.8, 20);
      const pu = sm(t, tt, tt + 0.5); if (t < tt) tow(P, Y, 0, t); else { upright(P); place(P, lerp(3.7, 7.5, pu), Math.sin(pu * Math.PI) * 1.6 - 0.87 * pu, lerp(0, 8.4, pu), 200); P.pose(ps({ ...SIT }, { rUp: 40, lUp: 40 })); P.flap(t, 1); } face(P, t, [[0, 'whoa'], [tt + 0.6, 'gleeful'], [ta, 'awe']]);
      if (k === 0) C(cam, q, [10, 1.4, 14], [9.4, 1.6, 13], [2.5, 2.4, 4], [2.5, 2.2, 6], 22); else if (k === 1) C(cam, q, [2.6, 1.2, 7.6], [2.6, 1.4, 6.8], [0, 11, -8], [0, 12.5, -10], 20); else faceCam(cam, q, hd(Y), 180, { dist: 5.6, lens: 34, side: 0.6, push: 0.5, look: -0.1, up: 0.3 }); }; },
  // 25 — and out pops a bubble, big as a house.
  //   Blocking: scale shot from the side: YOU sit on the path, hiccup again — and a bubble swells out of your mouth, wobbling, bigger than you, bigger than the mushroom houses, and rolls toward the toad, whose jaw drops. Pim points.
  //   Camera: low wide from the west, pulling back as it grows, lens 20.
  (S, cam) => { const E = world(S, cam, SIDE); const W = toad(S, [0, 0, -21], 0); const Y = you(S, 'ooh', [2, -1.45, 6.5], 180); const P = pim(S, 'awe', [7.5, -0.87, 8.4], 200); const B = bubble82(S, BLUE), Bb = bubbles82(S, 14, BLUE); const sp2 = burst44(S, 30, 0xd0f0ff); E.key(2, 3, 2, 1.2); E.key(0, 10, -2, 2.4, 1, 0x9ad0ff, 70); S.userData.creep = -1;
    return (t, d) => { E.U(t); const g = backOut(sm(t, 0.2, 1.5)); const r = 0.3 + g * 13; const u = sm(t, 0.5, d); const c = [lerp(2, 0.6, u), Math.max(3.3, r + 0.6), lerp(5.2, 5.2 - r * 0.9 - u * 4, 1)]; B.set(r); B.g.position.set(...c); B.wob(t, 0.05); sp2(t, [2, 3.3, 5.4], 0.2, { speed: 5, size: 0.8, life: 0.4 });
      Y.pose(ps({ ...SIT, rUp: 40, lUp: 40, lean: -20 - g * 10, nod: -24 }, trem(t, 0.5))); face(Y, t, [[0, 'ooh'], [0.5, 'bugeyes'], [d * 0.7, 'whoa']]); Y.flap(t, 1); P.pose(ps({ ...SIT }, { rFwd: 100, rUp: 30 })); P.flap(t, 1); Bb(t, [2, 3.3, 5.0], 0.6, { rise: 8, spread: 4, size: 0.45, life: 1.8 });
      W.U(t, tsp([[0, TP.wide], [0.6, TP.wide], [1.1, { ...TP.shock, jaw: 0.6 }], [d, { ...TP.shock, jaw: 0.7, pitch: -10 }]], t), { ly: -0.3 });
      C(cam, t / d, [-22, 2.6, 13], [-27, 3.6, 15], [1, 7, 0], [0, 10, -4], 20); }; },
  // 26 — It swallows him, and lifts him over the treetops,
  //   Blocking: (a) the bubble rolls over the toad and closes round him — he hangs inside it, legs dangling, eyes huge — and it lifts off; (b) scale shot: YOU and Pim, tiny, watch the bubble carry him up past the giant daisies and grass blades into the golden sky.
  //   Camera: (a) low from the path, tilting up, lens 20; (b) very low behind you two, looking up, lens 20.
  (S, cam) => { const E = world(S, cam, BACK); const W = toad(S, [0, 0, -21], 0); const Y = you(S, 'whoa', [2, 0, 6.5], 180); const P = pim(S, 'awe', [6.6, 0, 8], 190); const B = bubble82(S, BLUE), Bb = bubbles82(S, 18, BLUE); E.key(2, 4, 12, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.U(t); const tb = d * 0.5; const en = sm(t, 0, 0.7), up = sm(t, 0.6, d + 0.6); const r = lerp(13, 21.5, en); const ty = up * up * 110; W.at(Math.sin(t * 0.9) * 2 * up, ty, -21 - up * 30); const c = [W.g.position.x, lerp(13.6, 11.5, en) + ty, lerp(-6, -21, en) - up * 30]; B.set(r); B.g.position.set(...c); B.wob(t, 0.03);
      W.U(t, TP.shock, { jaw: 0.45 + Math.sin(t * 6) * 0.1, kick: 0.5 + Math.sin(t * 7) * 0.4, reach: 0.5 + Math.cos(t * 7) * 0.4, roll: Math.sin(t * 1.7) * 10 * up, pitch: -8 * up, ly: -0.8, throat: 0.6 });
      Y.pose(ps(idle(t), { nod: -30 - up * 10, rUp: 30 * up, lUp: 20 })); face(Y, t, [[0, 'whoa'], [tb, 'awe'], [d * 0.8, 'gleeful']]); fl(t, Y, P); P.root.position.y = Math.abs(Math.sin(t * 7)) * 0.5; P.pose(ps(idle(t, 1, 3), { rUp: 150, lUp: 150, nod: -30 })); Bb(t, [2, 2, 2], 0, { rise: 16, spread: 9, size: 0.5, life: 2.4 });
      if (k === 0) C(cam, q, [6, 1.6, 15], [6, 1.8, 17], [0, 10, -16], [0, 18, -20], 20); else C(cam, q, [-3, 1.2, 19], [-3.4, 1.2, 20.5], [1, 22, -20], [0, 40 + ty * 0.25, -40], 20); }; },
  // 27 — and Pim pops the little ones, all the way home.
  //   Blocking: YOU walk home down the path, hiccuping — a little bubble leaves your mouth with every hic; Pim zigzags round you in the air, popping them with one finger, shrieking with joy; far up in the sky the big bubble drifts off with the toad in it.
  //   Camera: front medium, tracking back, lens 26.
  (S, cam) => { const E = world(S, cam, FRONT); const W = toad(S, [-46, 150, -330], 30, 0.8); const B = bubble82(S, BLUE); const Y = you(S, 'happy', [1, 0, -4], 0); const P = pim(S, 'gleeful', [4, 3, -2], -30); const Bb = bubbles82(S, 18, BLUE), pops = [0, 1, 2, 3, 4].map(() => burst44(S, 14, 0xe0f6ff)); E.key(1, 5, 10, 1.0);
    return (t, d) => { E.U(t); W.at(-46 + t * 3, 150 + t * 4, -330, 30); W.U(t, TP.shock, { kick: 0.5 + Math.sin(t * 7) * 0.4, roll: Math.sin(t) * 14 }); B.set(17.5); B.g.position.set(W.g.position.x, W.g.position.y + 9.5, W.g.position.z);
      const hcT = Math.floor(t / 0.62) * 0.62, hc = Math.max(0, Math.sin((t - hcT) * 16)) * Math.exp(-(t - hcT) * 8); place(Y, 1, hc * 0.35, -4 + t * 2.7, 0); Y.pose(ps(walk(t, 1.1, 26), { rUp: 20, lUp: 20, nod: -hc * 14 })); face(Y, t, [[0, 'happy'], [0.62, 'ooh'], [0.9, 'happy'], [1.24, 'ooh'], [1.5, 'beam'], [1.86, 'ooh'], [2.1, 'haha']]); fl(t, Y);
      const yh = hd(Y); Bb(t, [yh[0], yh[1] + 0.6, yh[2] + 1.4], 0, { rise: 5.5, spread: 3.6, size: 0.42, life: 1.9 });
      const a = t * 3.1; const px = yh[0] + 3.7 + Math.cos(a) * 1.0, py = 5.2 + Math.sin(t * 6.2) * 1.3, pz = yh[2] + 1.0 + Math.sin(a) * 1.2; place(P, px, py - 2.6, pz, Math.cos(a) > 0 ? -50 : 50); P.pose({ rUp: 150 + Math.sin(t * 12.4) * 14, rFwd: 10, lUp: 30, rLeg: 24, lLeg: -16, nod: -16 }); P.flap(t, 2, 30); pops.forEach((b, i) => b(t, [px - 0.3, py + 0.6, pz], 0.3 + i * 0.5, { speed: 4, size: 0.7, life: 0.3 }));
      C(cam, t / d, [3.6, 3.6, 8], [4.2, 3.8, 16], [2.6, 5.2, -4], [2.8, 5.6, 4], 26); }; },
  // 28 — You are Fizz. Bubble powers, unlocked!
  //   Blocking: hero low angle: YOU with glowing blue wings float a hand above the path inside a bubble of your own, one fist raised; bubbles stream up all round you; Pim and two neighbours cheer.
  //   Camera: low front, lens 22, slow push; second angle from the other side, lens 24.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'smug', UA, 0, { unlock: OC[1] }); const au = aura44(S, 60, BLUE), gl = glows(S, BLUE, 1.2); const B = bubble82(S, BLUE), Bb = bubbles82(S, 18, BLUE), Bc = bubbles82(S, 14, 0xd0f0ff); const F = fans(S); E.key(0, 4, 11, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.U(t); F(t); const y = 1.4 + Math.sin(t * 2.2) * 0.3; place(Y, UA[0], y, UA[2], 0); B.set(4.6 * backOut(sm(t, 0.1, 0.6))); B.g.position.set(UA[0], y + 2.9, UA[2]); B.wob(t, 0.03);
      Y.pose(ps(idle(t), heroP(t, d))); face(Y, t, [[0, 'smug'], [d * 0.5, 'cocky'], [d * 0.8, 'wink']]); Y.flap(t, 1.4, 12); gl(Y, 0.7, t); au(t, [UA[0], y + 0.4, UA[2]], 1, 3.0, 6, 0.4); Bb(t, [UA[0], 0.5, UA[2] - 3], -1, { rise: 15, spread: 11, size: 0.55, life: 2.6 }); Bc(t, [UA[0], 0.5, UA[2] - 1], -2, { rise: 12, spread: 12, size: 0.32, life: 2.1 });
      if (k === 0) unlockCam(cam, q, UA, 1.2); else unlockCam2(cam, q, UA, 1.2); }; },

  // ===================== C — POKE THE BEEHIVE → BUZZ (honey, gold) =====================
  // 29 — If you picked C, you poke the beehive.
  //   Blocking: (a) YOU jab the hanging hive with the twig, once, twice — it swings; (b) close: the doorway of the hive boils over with bees, and below it your nervous grin slides off your face.
  //   Camera: (a) low 3/4 from the north-east, lens 26; (b) closer and higher on the hive with your head at the bottom of the frame, lens 28.
  (S, cam) => { const E = world(S, cam, BACK); const Y = you(S, 'sly', YHV, YRH); const F = stick82(S, 7); const Bz = bees82(S, 16); E.key(-15, 4.5, -9, 2.6, 0, 0xffe2c8, 40); E.key(-14, 8, -11, 1.4, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.U(t); const tb = d * 0.5; const pk = Math.max(0, Math.sin((t - 0.15) * 9)) * (t > 0.15 && t < 0.85 ? 1 : 0); Y.pose(ps(idle(t), { rFwd: 118 + pk * 26, rUp: 8, lean: -4, nod: -22, lUp: 18 }, t > tb ? trem(t, 1) : {})); face(Y, t, [[0, 'sly'], [tb, 'nervous'], [tb + 0.5, 'gasp']]); fl(t, Y);
      stickIn(F, Y, YRH, 1.12 + pk * 0.05); E.hive.rotation.z = Math.sin(t * 9) * 0.2 * sm(t, 0.2, 0.6); const bo = sm(t, 0.7, d); Bz(t, [HIVE[0] + 0.4, HIVE[1] - 0.8 - bo, HIVE[2] + 1 + bo], 0.8 + bo * 2.6, t > 0.7);
      if (k === 0) C(cam, q, [-24.6, 3.0, -18.6], [-23.6, 3.1, -17.4], [-13.6, 8.0, -5], [-13.6, 8.1, -5], 22); else C(cam, q, [-22, 6.0, -16.5], [-21, 5.8, -15.5], [-12, 7.6, -5], [-12, 7.5, -5], 24); }; },
  // 30 — The bees chase you, not him.
  //   Blocking: YOU tear down the path toward us, arms windmilling, the whole swarm right behind your head; far behind, the toad turns his head to watch, one brow up — nobody is chasing HIM.
  //   Camera: low front, tracking back, lens 24.
  (S, cam) => { const E = world(S, cam, SIDE); const W = toad(S, TD, 0); const Y = you(S, 'terror', [-8, 0, -6], 40); const Bz = bees82(S, 16); E.key(2, 5, 10, 1.0);
    return (t, d) => { E.U(t); const u = t / d; const x = lerp(-8, 3, u), z = lerp(-6, 7, u); place(Y, x, 0, z, 40); Y.pose(flee(t, 1.9)); face(Y, t, [[0, 'terror'], [d * 0.5, 'yell']]); Y.flap(t, 1.8, 26); Bz(t, [x - 2.4, 6.2, z - 2.6], 1.8, true);
      W.U(t, TP.huh, { yaw: lerp(-10, 6, u), lx: lerp(-0.6, 0.5, u), ly: -0.5, jaw: 0.1 }); C(cam, u, [5.5, 2.4, 14], [7.5, 2.6, 19], [-2, 5.4, -2], [2, 5.8, 5], 24); }; },
  // 31 — The hive lands on your head, honey runs down your arms,
  //   Blocking: (a) you skid to a stop right back under the stalk, look up — the hive drops off its thread and lands on your head like a hat, in a splash of gold; the bees scatter; (b) close: under the hive your face goes flat while honey runs down both arms and your hands start to glow gold.
  //   Camera: (a) low 3/4 from the north-east, lens 26; (b) front close-up, lens 32.
  (S, cam) => { const E = world(S, cam, BACK); const YP = [-13, 0, -6], RY = 142; const Y = you(S, 'frazzled', YP, RY); const Hv = hive82(S, 1); const hat = hiveHat(S); const Hn = honey82(Y); const Bz = bees82(S, 16); const sp2 = burst44(S, 50, GOLD), gl = glows(S, GOLD, 1.3), au = aura44(S, 40, GOLD); E.hive.visible = false; E.key(-9, 5, -10, 1.0); E.key(-10, 7, -9, 0.8, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.45]); E.U(t); const tb = d * 0.45, t0 = 0.5, t1 = 0.85; const h = hat(Y, 0.24); const f = clamp01((t - t0) / (t1 - t0)); Hv.visible = t < t1; h.visible = t >= t1; Hv.position.set(HIVE[0], lerp(HIVE[1], 7.2, f * f), HIVE[2]); Hv.rotation.z = Math.sin(t * 9) * 0.1 * (t < t0 ? 1 : 0) + f * 0.3; Hv.scale.setScalar(lerp(1, 0.46, f));
      const sq = t > t1 ? Math.exp(-(t - t1) * 7) * Math.cos((t - t1) * 16) : 0; Y.pose(ps(idle(t), hp([[0, { nod: 10, lean: 14 }], [0.3, { nod: -30, lean: 0 }], [t1, { nod: -30 }], [t1 + 0.12, { nod: 6, bob: -0.3 }], [t1 + 0.5, { nod: 0, bob: 0 }], [tb + 0.5, { rFwd: 62, lFwd: 62, rUp: 18, lUp: 18, nod: 14 }]], t), { bob: -0.2 * sq })); face(Y, t, [[0, 'frazzled'], [0.3, 'gasp'], [t1, 'wince'], [tb, 'flat'], [tb + 0.9, 'eyebrow']]); fl(t, Y);
      sp2(t, [YP[0], 6.6, YP[2]], t1, { speed: 9, size: 1.1, life: 0.7, up: 3, grav: 14 }); Bz(t, [YP[0] + sm(t, t1, d) * 14, 8 + sm(t, t1, d) * 10, YP[2] + 2 - sm(t, t1, d) * 6], 2.4 + sm(t, t1, d) * 3, true);
      const hk = sm(t, t1 + 0.1, tb + 0.9); Hn(hk, t); gl(Y, sm(t, tb + 0.4, d) * 0.9, t); au(t, [YP[0], 1, YP[2]], sm(t, tb + 0.3, d), 2.2, 5, 0.38);
      if (k === 0) C(cam, q, [-6, 3, -15], [-6.6, 3.2, -14], [-13, 6.4, -6], [-13, 6.2, -6], 26); else faceCam(cam, q, hd(Y), RY, { dist: 7.8, lens: 32, side: 0.5, push: 0.7, look: 0.5, up: 0.5 }); }; },
  // 32 — his tongue shoots out, and sticks to your hand,
  //   Blocking: (a) over your shoulder: the toad's mouth snaps open and the tongue fires at you — you throw up one honey-gold hand and it slaps onto your palm; (b) close on the hand: the tongue tip is glued to it; he tugs once, twice — it will not come off; your flat face turns into a slow grin.
  //   Camera: (a) behind you, lens 22; (b) close 3/4 on you and the stuck tongue, lens 32.
  (S, cam) => { const E = world(S, cam, SIDE); const YP = [-5, 0, -8]; const W = toad(S, TD, 0); const Y = you(S, 'flat', YP, 180); const hat = hiveHat(S); const Hn = honey82(Y); const sp2 = burst44(S, 40, GOLD), gl = glows(S, GOLD, 1.3); const dk = gloom(S); E.key(-5, 5, -2, 0.9); E.key(-9.5, 5.5, -12, 2.6, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.45]); E.U(t); const tb = d * 0.45, t1 = 0.42, t2 = 0.6; hat(Y, 0.24); Hn(1, t); Y.pose(ps(idle(t), hp([[0, { rFwd: 30 }], [t1, { rFwd: 40 }], [t2 - 0.05, { rFwd: 112, rUp: 24, lean: -8 }], [d, { rFwd: 112, rUp: 24, lean: -8 }]], t), { lean: t > t2 ? Math.sin(t * 9) * 3 : 0 })); face(Y, t, [[0, 'flat'], [t1, 'gasp'], [tb + 0.2, 'eyebrow'], [tb + 0.9, 'cocky']]); fl(t, Y); gl(Y, 0.9, t);
      const hnd = v3a(pinky(Y, 'R')); const tug = t > t2 ? Math.max(0, Math.sin((t - t2) * 8)) : 0; lick(W, hnd, t < t2 ? ramp(t, t1, t2) : 1, 2.4 - tug * 2.2, 0.8); sp2(t, hnd, t2, { speed: 8, size: 1.1, life: 0.6 });
      W.U(t, thp([[0, TP.mad], [t1 - 0.05, { ...TP.mad, jaw: 0.1 }], [t1 + 0.08, TP.wide], [tb + 0.3, TP.wide], [tb + 0.7, { ...TP.shock, jaw: 0.6 }]], t), { pitch: -tug * 5, ly: -0.6 }); dk(t, W); W.g.position.z = TD[2] - tug * 1.4;
      if (k === 0) C(cam, q, [-8.6, 5.6, 0], [-8.2, 5.4, -1.4], [-2, 9, -30], [-2, 9.5, -30], 22); else C(cam, q, [-12.5, 5.4, -14.4], [-11.8, 5.5, -13.8], [-5.1, 5.3, -8.4], [-5.1, 5.3, -8.4], 30); }; },
  // 33 — so you wrap it round a mushroom, three times,
  //   Blocking: from above: YOU sprint round and round the tall thin toadstool with the tongue stuck to your hand — one, two, three coils — while the toad is dragged forward by the face, eyes following you in circles.
  //   Camera: high 3/4 from the south-east looking down on the post, slow push, lens 24.
  (S, cam) => { const E = world(S, cam, SIDE); const W = toad(S, TD, 0); const Y = you(S, 'determined', [POST[0] + 4.6, 0, POST[2]], 0); const hat = hiveHat(S); const Hn = honey82(Y); const gl = glows(S, GOLD, 1.1); const Dn = dust44(S, 24, 0xd8c8a0); E.key(7, 8, -12, 1.2);
    return (t, d) => { E.U(t); const g = sm(t, 0.1, d - 0.25); const turns = g * 3.1; W.U(t, TP.shock, { jaw: 0.55, pitch: 4 + g * 8, lx: Math.sin(turns * 6.2832) * 0.9, ly: -0.7 }); W.g.position.z = TD[2] + g * 2.5;
      const m = wv(W, 'mouth'); const th0 = Math.atan2(m[2] - POST[2], m[0] - POST[0]) + Math.PI / 2; const a = th0 + turns * 6.2832 + 0.5; const R = 4.6; place(Y, POST[0] + Math.cos(a) * R, 0, POST[2] + Math.sin(a) * R, (-a) / D); Y.pose(ps(run(t, 2.4, 46), { lUp: 64, lean: 12, bodyTilt: 10 })); face(Y, t, [[0, 'determined'], [d * 0.6, 'sly']]); Y.flap(t, 1.6, 24); hat(Y, 0.3); Hn(1, t); gl(Y, 0.8, t);
      coil(W, turns, v3a(pinky(Y, 'L'))); Dn(t, [POST[0], 0.4, POST[2]], 0.2, 7, d);
      C(cam, t / d, [17, 25, -5], [15.4, 22, -7.5], [6, 4, -22], [6, 4.4, -22], 24); }; },
  // 34 — and he sits there, stuck, and very sorry.
  //   Blocking: (a) wide: the toad squats at the end of his own tongue, which runs tight from his mouth to three neat coils round the toadstool; he pulls back once, twangs, and sags. YOU lean on the post in your hive hat, arms folded; Pim hovers up and pats his nose. (b) close: his big eyes, brows tilted, looking down — a single tear.
  //   Camera: (a) low wide from the south-west, lens 22; (b) close on his eyes, lens 34.
  (S, cam) => { const E = world(S, cam, SIDE); const W = toad(S, [0, 0, -49.5], 0); const Y = you(S, 'smug', [10.6, 0, -22.4], 250); const P = pim(S, 'happy', [-3, 12, -26], 170); const hat = hiveHat(S); const Hn = honey82(Y); const Tear = dewdrop82(S, 0.7); E.key(9, 5, -12, 1.0); E.key(-4, 15, -22, 1.8, 1, 0xffe0c0, 60);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.U(t); const tb = d * 0.55; const pull = Math.max(0, Math.sin((t - 0.3) * 5.2)) * (t > 0.3 && t < 0.9 ? 1 : 0); W.g.position.z = -49.5 - pull * 2.2; W.U(t, tl({ ...TP.shock, jaw: 0.5 }, { ...TP.sorry, jaw: 0.42 }, sm(t, 0.9, 1.5)), { pitch: -pull * 6 + sm(t, 0.9, 1.5) * 5, lid: sm(t, 1.2, 1.8) * 0.35 });
      coil(W, 3.1, null); hat(Y, 0.3); Hn(1, t); Y.pose(ps(idle(t), { rFwd: 70, lFwd: 70, rUp: -34, lUp: -34, lean: -6, bodyTilt: -6 })); face(Y, t, [[0, 'smug'], [tb, 'cocky']]); fl(t, Y);
      const n = wv(W, 'nose'); place(P, n[0] - 2.6, n[1] - 3.2 + Math.sin(t * 3) * 0.3, n[2] + 1.6, 150); P.pose({ rFwd: 80 + Math.sin(t * 7) * 16, rUp: -20, lUp: 24, rLeg: 14, lLeg: -10, nod: 4 }); P.flap(t, 2, 30); face(P, t, [[0, 'happy'], [tb, 'softsmile']]);
      const e = wv(W, 'eye', -1); const tu = clamp01((t - tb - 0.4) / 1.0); Tear.visible = k === 1 && tu > 0; Tear.position.set(e[0] - 0.6, e[1] - 2.6 - tu * tu * 6, e[2] + 2.4); Tear.scale.setScalar(Math.min(1, tu * 5));
      if (k === 0) C(cam, q, [4.4, 2.2, 3], [4.2, 2.5, 1], [3.6, 8, -30], [3.6, 8.5, -30], 20); else C(cam, q, [-22, 14, -20], [-20.5, 14.4, -21.5], [-3, 16.6, -35], [-3, 16.6, -35], 24); }; },
  // 35 — You are Buzz. Honey powers, unlocked!
  //   Blocking: hero low angle: YOU in the hive hat, glowing yellow wings, honey-gold fists — one punches the sky; the bees circle your head like a crown now; gold motes rise; Pim and two neighbours cheer.
  //   Camera: low front, lens 22, slow push; second angle from the other side, lens 24.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'smug', UA, 0, { unlock: OC[2] }); const au = aura44(S, 70, GOLD), au2 = aura44(S, 40, 0xfff0a0), gl = glows(S, GOLD, 1.4); const hat = hiveHat(S); const Hn = honey82(Y); const Bz = bees82(S, 12); const F = fans(S); E.key(0, 4, 11, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.U(t); F(t); Y.pose(ps(idle(t), heroP(t, d))); face(Y, t, [[0, 'smug'], [d * 0.5, 'cocky'], [d * 0.8, 'wink']]); Y.flap(t, 1.4, 12); hat(Y, 0.2); Hn(1, t); gl(Y, 0.8, t); au(t, [UA[0], 1.2, UA[2]], 1, 2.6, 6.5, 0.42); au2(t * 1.3, [UA[0], 0.4, UA[2]], 1, 3.4, 4, 0.5);
      const h = hd(Y); Bz(t, [h[0], h[1] + 3.6, h[2]], 2.2, true); if (k === 0) unlockCam(cam, q, UA, 0.5); else unlockCam2(cam, q, UA, 0.5); }; },

  // ===================== D — HIDE UNDER A MUSHROOM → BOING (bounce, green) =====================
  // 36 — If you picked D, you hide under a mushroom.
  //   Blocking: (a) YOU bolt across the clearing and dive under the green-spotted mushroom; (b) close under the cap: you hug your knees, eyes like saucers, as a huge shadow slides over the mushroom.
  //   Camera: (a) low from the south-west, lens 28; (b) low close-up under the cap, lens 32.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'terror', [9.5, 0, -6.8], 128); E.key(10, 3, -6, 1.1); E.key(12, 2, -8, 0.6, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.U(t); const tb = d * 0.5, t1 = 0.75, t2 = 1.2; const a = [9.5, -6.8], b = [12.6, -9.2]; if (t < t1) { place(Y, lerp(a[0], b[0], t / t1), 0, lerp(a[1], b[1], t / t1), 128); Y.pose(flee(t)); Y.flap(t, 1.6, 20); }
      else if (t < t2) { const u = (t - t1) / (t2 - t1); place(Y, lerp(b[0], HIDE[0], u), Math.sin(u * Math.PI) * 1.2 + HIDE[1] * u, lerp(b[1], HIDE[2], u), 128 + u * (HRY + 360 - 128)); Y.pose(lp({ rUp: 120, lUp: 120, lean: 30 }, { ...SIT, ...HUDDLE, nod: 0 }, u)); }
      else { place(Y, ...HIDE, HRY); Y.pose(ps({ ...SIT, rFwd: 55, lFwd: 55, lean: 10, nod: -4 + sm(t, tb + 0.4, d) * -16 }, trem(t, 1))); } face(Y, t, [[0, 'terror'], [t2, 'scared'], [tb, 'bugeyes']]); E.key(12, 2, -8, k ? lerp(1.3, 0.55, q) : 0.6, 1); E.sun.intensity = k ? lerp(2.7, 1.1, sm(q, 0.3, 0.9)) : 2.7;
      if (k === 0) C(cam, q, [5.8, 2.2, -1.6], [6.8, 2.4, -2.8], [15.5, 3.4, -11.5], [15.5, 3.2, -11.5], 28); else faceCam(cam, q, hd(Y), HRY, { dist: 5.6, lens: 32, side: 0.4, push: 0.5, look: 0.2, up: -0.6 }); }; },
  // 37 — He leaps, and lands right on top of it.
  //   Blocking: (a) wide: the toad crouches and launches himself clear across the clearing in one enormous arc; (b) from beside the mushroom, looking up: his pale belly drops out of the sky and lands — whump — right on the cap, which buckles under him; your eyes peer out from below.
  //   Camera: (a) low wide from the south-west, panning with the leap, lens 20; (b) low beside the mushroom, lens 22, shake.
  (S, cam) => { const E = world(S, cam, SIDE); const RY = 23.5; const W = toad(S, TD, RY); const Y = you(S, 'bugeyes', HIDE, HRY); const Dn = dust44(S, 40, 0xd8c8a0); const dk = gloom(S); E.key(12, 2, -8, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.U(t); const t0 = 0.3, tl_ = d * 0.8, T = tl_ - t0; const u = clamp01((t - t0) / T); const hz = hop(W, t, t0, T, [TD[0], TD[2]], [SHROOM[0], SHROOM[2]], 34); const sq = sm(t, tl_, d + 0.3) * 0.55; E.shroom.squash(sq); W.g.position.y += lerp(0, 8.0, u) - (t > tl_ ? 8.0 - (E.shroom.top() - 0.7) : 0);
      W.U(t, u < 1 ? { ...TP.wide, jaw: 0.5 } : TP.gulp, hz, { ly: -0.9 }); dk(t, W); Dn(t, [SHROOM[0], 0.4, SHROOM[2]], tl_, 14, 0.8); place(Y, HIDE[0], HIDE[1] - sq * 0.4, HIDE[2], HRY); Y.pose(ps({ ...SIT, rFwd: 55, lFwd: 55, lean: 10 + sq * 20, nod: -24 }, trem(t, 1))); face(Y, t, [[0, 'bugeyes'], [tl_, 'wince']]);
      if (k === 0) C(cam, q, [-6, 1.6, 10], [-5, 1.8, 8.6], [4, 16, -34], [12, 26, -22], 20); else { C(cam, q, [8.6, 1.4, -3.4], [9.2, 1.6, -4.4], [16, 12, -12], [16, 6, -12], 22); shake(cam, t, tl_, 2.2); } }; },
  // 38 — It squishes flat, you gasp, and then, boing,
  //   Blocking: (a) the toad settles, and the mushroom squashes down and down under him until the cap is nearly on the ground; he looks round, pleased; (b) close: YOU, squeezed under the rim, cheeks squashed, suck in one huge gasp; (c) BOING — the stem fires back up like a spring and the toad leaves the frame straight upward, eyes popping.
  //   Camera: (a) + (c) low wide from the south-west, lens 22; (b) close-up under the rim, lens 34.
  (S, cam) => { const E = world(S, cam, SIDE); const W = toad(S, [SHROOM[0], 0, SHROOM[2]], 23.5); const Y = you(S, 'wince', HIDE, HRY); const Dn = dust44(S, 40, 0xd8c8a0), Bs = burst44(S, 80, GREEN), au = aura44(S, 50, GREEN); E.key(11, 2, -7, 1.1);
    return (t, d) => { const [k, q] = seg(t, d, [0.36, 0.8]); E.U(t); const ta = d * 0.36, tc = d * 0.8 + 0.06; const sq = t < tc ? lerp(0.55, 1, sm(t, 0, ta + 0.5)) + Math.sin(t * 24) * 0.012 : 1 - backOut(clamp01((t - tc) / 0.16)) * 1.45 + Math.sin((t - tc) * 22) * 0.12 * Math.exp(-(t - tc) * 4); E.shroom.squash(sq);
      const fly_ = t > tc ? (t - tc) * 150 + 3 : 0; W.g.position.y = E.shroom.top() - 0.7 + fly_; W.U(t, t < tc ? tl(TP.gulp, { ...TP.calm, lid: 0.45, brow: -0.3, jaw: 0.14 }, sm(t, 0.2, 0.8)) : { ...TP.shock, jaw: 0.8, kick: 1, reach: 1 }, { lx: t < tc ? Math.sin(t * 2.4) * 0.8 : 0, squash: t < tc ? 0.12 : -0.4 });
      place(Y, HIDE[0], HIDE[1] - sq * 0.5, HIDE[2], HRY); Y.root.scale.set(1 + sq * 0.12, 1 - Math.max(0, sq - 0.5) * 0.44, 1 + sq * 0.12); Y.pose(ps({ ...SIT, rFwd: 40, lFwd: 40, rUp: 30, lUp: 30, lean: 16, nod: -10 }, trem(t, 1))); face(Y, t, [[0, 'wince'], [ta + (tc - ta) * 0.5, 'gasp'], [tc, 'bugeyes']]);
      Bs(t, [SHROOM[0], 5, SHROOM[2]], tc, { speed: 16, size: 1.2, life: 0.9, up: 8, grav: 10 }); Dn(t, [SHROOM[0], 0.4, SHROOM[2]], tc, 12, 0.7); au(t, [SHROOM[0], 1, SHROOM[2]], t > tc ? 1 : 0, 6, 9, 0.5);
      if (k === 1) faceCam(cam, q, hd(Y), HRY, { dist: 5.2, lens: 34, side: 0.4, push: 0.4, look: 0.1, up: -0.5 }); else { C(cam, k === 0 ? q : 1, [6.4, 1.6, -0.6], [7, 1.8, -1.6], [15.5, 9, -12], [15.5, 7.5, -12], 22); shake(cam, t, tc, 2.4); } }; },
  // 39 — it springs back, and shoots him past the clouds.
  //   Blocking: (a) looking straight up past the wobbling mushroom: the toad rockets into the sky, tumbling, legs out, getting small fast, a trail of green motes behind him; (b) high in the golden sky he punches through the clouds, a dot — and winks out with a twinkle.
  //   Camera: (a) low, tilting up after him, lens 24; (b) long lens on the clouds, lens 34.
  (S, cam) => { const E = world(S, cam, BACK); const W = toad(S, [SHROOM[0], 0, SHROOM[2]], 23.5); const Y = you(S, 'bugeyes', HIDE, HRY); const tr = aura44(S, 70, GREEN); const tw = glow44(0xffffff, 6, 0); S.add(tw); E.key(11, 2, -7, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.U(t); const tb = d * 0.5; E.shroom.squash(-0.45 * Math.cos(t * 20) * Math.exp(-t * 3.2)); const y = 24 + t * 150 + (k ? 240 : 0), x = SHROOM[0] - t * 6, z = SHROOM[2] - t * 34 - (k ? 240 : 0); W.at(x, y, z, 23.5 + t * 200); W.g.rotation.z = t * 3.4; W.g.scale.setScalar(k ? lerp(0.9, 0.12, q) : 1);
      W.U(t, { ...TP.shock, jaw: 0.8, kick: 0.6 + Math.sin(t * 14) * 0.4, reach: 0.6 + Math.cos(t * 14) * 0.4 }); tr(t * 2, [x, y - 24, z], k ? 0 : 1, 8, 30, 1.4); place(Y, HIDE[0], HIDE[1], HIDE[2], HRY); Y.pose(ps({ ...SIT, rFwd: 40, lFwd: 40, nod: -40 }));
      const tk = clamp01((t - d + 0.5) / 0.5); tw.position.set(x, y + 10, z); tw.material.opacity = k ? Math.sin(tk * Math.PI) : 0; tw.scale.setScalar(20 + Math.sin(tk * Math.PI) * 90);
      if (k === 0) C(cam, q, [9, 1.6, -3], [9.4, 1.6, -3.6], [x, lerp(9, y * 0.6, q), z], [x, y, z], 24); else C(cam, q, [6, 6, 10], [6, 6, 10], [x, y - 20, z], [x, y + 6, z], 34); }; },
  // 40 — You crawl out, all green dust, take one step,
  //   Blocking: YOU crawl out from under the cap, glittering head to toe with green spore dust, stand, look at your glowing green hands … and put one foot forward. A green ring flashes under it.
  //   Camera: low front 3/4, pulling back as you stand, lens 28.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'frazzled', HIDE, HRY); const au = aura44(S, 80, GREEN), gl = glows(S, GREEN, 1.3), Dn = dust44(S, 30, GREEN), Bs = burst44(S, 40, GREEN); const spr = [...Array(10)].map((_, i) => { const g = glow44(GREEN, 0.3, 0.8); Y.body.add(g); g.position.set(Math.sin(i * 2.4) * 0.9, 0.3 + (i % 5) * 0.55, Math.cos(i * 2.4) * 0.5 + 0.3); return g; }); E.key(9, 4, -4, 1.1);
    return (t, d) => { E.U(t); const t1 = 1.0, t2 = 1.5, ts = d - 0.55; const u = sm(t, 0, t1), st = sm(t, t1, t2); const fx = Math.sin(HRY * D), fz = Math.cos(HRY * D); const adv = u * 4.2 + sm(t, ts - 0.1, ts + 0.1) * 1.2; place(Y, HIDE[0] + fx * adv, lerp(HIDE[1], 0, st) + (t > ts + 0.1 ? (t - ts - 0.1) * 9 : 0), HIDE[2] + fz * adv, HRY);
      Y.pose(t < t1 ? ps({ ...SIT, lean: 40, nod: -30 }, { rFwd: 70 + Math.sin(t * 10) * 30, lFwd: 70 - Math.sin(t * 10) * 30 }) : ps(idle(t), lp({ rLeg: 90, lLeg: 90, lean: 40 }, {}, st), hp([[t2, {}], [t2 + 0.3, { rFwd: 64, lFwd: 64, rUp: 14, lUp: 14, nod: 20 }], [ts - 0.15, { rFwd: 64, lFwd: 64, rUp: 14, lUp: 14, nod: 20 }], [ts, { rLeg: 40, lLeg: -16, rFwd: -20, lFwd: 30, nod: 0 }], [ts + 0.2, { rLeg: 0, rUp: 60, lUp: 60, nod: -10 }]], t)));
      face(Y, t, [[0, 'frazzled'], [t2, 'confused'], [t2 + 0.4, 'ooh'], [ts + 0.12, 'bugeyes']]); fl(t, Y); const p = Y.root.position; au(t, [p.x, p.y + 0.6, p.z], 1, 2.2, 5.5, 0.36); gl(Y, sm(t, t2, t2 + 0.4), t); spr.forEach((g, i) => g.scale.setScalar(0.28 + Math.sin(t * 9 + i) * 0.1));
      Dn(t, [p.x, 0.3, p.z], ts + 0.06, 6, 0.7); Bs(t, [p.x, 0.5, p.z], ts + 0.06, { speed: 8, size: 0.9, life: 0.5, up: 4 }); C(cam, t / d, [8.4, 1.8, -5.6], [6.6, 2.6, -3], [13.6, 2.2, -9.6], [11.6, 4.4, -7.4], 28); }; },
  // 41 — and bounce higher than the houses, you can't stop.
  //   Blocking: scale shot: YOU boing across the whole village in three enormous bounces — over the lantern, over the sign, onto the roof of a mushroom house and off it again — arms and legs everywhere, a green ring at every landing; neighbours on the path follow you with their heads.
  //   Camera: low wide from the north-west, panning up with each bounce, lens 20.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'terror', [8, 0, -6], 200); const au = aura44(S, 60, GREEN); const Dn = [0, 1, 2].map(() => dust44(S, 26, GREEN)), Bs = [0, 1, 2].map(() => burst44(S, 30, GREEN)); const N = [[-3, 0, 12, 20], [4.5, 0, 17, -10], [-8, 0, 19, 40]].map(([x, y, z, ry], i) => folk(S, [1, 4, 7][i], 'awe', [x, y, z], ry)); E.key(0, 6, 6, 1.0);
    return (t, d) => { E.U(t); const P = [[8, 0, -6], [3, 0, 8], [-9, 0, 24], [10, 15.6, 42], [24, 0, 70]], T = [0, 0.95, 2.0, 2.95, 4.2], Hh = [20, 27, 22, 34]; let i = 0; while (i < 3 && t > T[i + 1]) i++; const u = clamp01((t - T[i]) / (T[i + 1] - T[i])); const p = arc(P[i], P[i + 1], u, Hh[i]); const ry = Math.atan2(P[i + 1][0] - P[i][0], P[i + 1][2] - P[i][2]) / D;
      place(Y, ...p, ry + t * 40); Y.root.rotation.order = 'YXZ'; Y.root.rotation.x = Math.sin(u * Math.PI * 2) * 0.5; Y.pose(ps(flail(t, 1), u < 0.12 || u > 0.9 ? { rLeg: 50, lLeg: 50 } : {})); face(Y, t, [[0, 'terror'], [T[1], 'yell'], [T[2], 'whoa'], [T[3] - 0.2, 'haha']]); Y.flap(t, 1.8, 28); au(t, [p[0], p[1] - 0.5, p[2]], 1, 2, 5, 0.4);
      [1, 2, 3].forEach((j, n) => { Dn[n](t, [P[j][0], P[j][1] + 0.4, P[j][2]], T[j], 8, 0.8); Bs[n](t, [P[j][0], P[j][1] + 0.6, P[j][2]], T[j], { speed: 10, size: 1.0, life: 0.5, up: 5 }); });
      N.forEach((a, n) => { const dx = p[0] - a.root.position.x, dz = p[2] - a.root.position.z; a.root.rotation.y = Math.atan2(dx, dz); a.pose(ps(idle(t, 1, n + 2), { nod: -Math.min(40, p[1] * 2.2), rFwd: n === 0 ? 110 : 0, rUp: n === 0 ? 30 : 0 })); a.flap(t + n, 1); }); face(N[1], t, [[0, 'awe'], [T[2], 'gasp']]);
      C(cam, t / d, [-13, 1.8, -11], [-11, 2.2, -7], [2, 11, 6], [4, 17, 30], 20); }; },
  // 42 — You are Boing. Bounce powers, unlocked!
  //   Blocking: hero low angle: YOU with glowing green wings bounce on the spot — up into the pose, down, up again — green rings popping under your boots, green motes rising; Pim and two neighbours cheer (Pim tries to bounce too).
  //   Camera: low front, lens 22, slow push; second angle from the other side, lens 24.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'smug', UA, 0, { unlock: OC[3] }); const au = aura44(S, 70, GREEN), gl = glows(S, GREEN, 1.2), Dn = [0, 1, 2, 3].map(() => dust44(S, 14, GREEN)); const F = fans(S); E.key(0, 4, 11, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.U(t); F(t); const per = 1.0, ph = (t % per) / per; const y = Math.sin(ph * Math.PI) * 2.6; place(Y, UA[0], y, UA[2], 0); Y.pose(ps(idle(t), heroP(t, d), { rLeg: ph < 0.12 || ph > 0.88 ? 30 : -6, lLeg: ph < 0.12 || ph > 0.88 ? 30 : 10 })); face(Y, t, [[0, 'smug'], [d * 0.5, 'cocky'], [d * 0.8, 'wink']]); Y.flap(t, 1.4, 12);
      gl(Y, 0.8, t); au(t, [UA[0], y + 0.6, UA[2]], 1, 2.6, 6.5, 0.42); Dn.forEach((dn, i) => dn(t, [UA[0], 0.2, UA[2]], i * per, 3.2, 0.45)); if (k === 0) unlockCam(cam, q, UA, 1.0); else unlockCam2(cam, q, UA, 1.0); }; },

  // 43 — So, which fairy did you get?
  //   Blocking: calm golden evening on the path: YOU shrug at us, then point straight at the viewer; Pim (her ladybug on her acorn cap) and a neighbour wave beside you. Camera: high-ish front so you sit low in the frame under the recap list, lens 26.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'happy', [3, 0, 2], 0); const P = pim(S, 'happy', [-1.6, 0, 0], 12); const A2 = folk(S, 6, 'happy', [8.8, 0, -1.4], -12); const L = ladybug82(S, 0.45); E.key(3, 7, 10, 1.0);
    return (t, d) => { E.U(t); Y.pose(ps(idle(t), hp([[0, { rUp: 36, rFwd: 40, lUp: 36, lFwd: 40, tilt: 8 }], [d * 0.4, { rUp: 36, rFwd: 40, lUp: 36, lFwd: 40, tilt: 8 }], [d * 0.6, { rFwd: 92, rUp: -6, tilt: 0 }]], t))); face(Y, t, [[0, 'happy'], [d * 0.6, 'wink']]);
      P.pose(ps(idle(t, 1, 3), { lUp: 150 + Math.sin(t * 9) * 14 })); A2.pose(ps(idle(t, 1, 5), { lUp: 150 + Math.sin(t * 8) * 14 })); fl(t, Y, P, A2); const h = hd(P); L.position.set(h[0], h[1] + 0.62, h[2]); L.rotation.y = t * 0.8; C(cam, t / d, [6.5, 10.5, 19], [5, 9.8, 17], [3, 3.2, -10], [3, 3.6, -12], 26); }; },
];
