// Episode 078 (quiz: What Sky Hero Would You Be?) — lines 15–43: the four paths (A rainbow · B clouds · C tickles · D balloon) and the recap.
import * as THREE from 'three';
import { idle, walk, run, D, seg, pinky, orb44, burst44, dust44, aura44, glow44, gravel44, balloon78, parcel78, feather78, miniIsle78, lighthouse78, cow78, puff78, cloudFist78, rainbow78, belly78 } from '../../engine/kit.js';
import { you, tibby, folk, mk, whale, WP, wsp, whp, wv, PS, ps, ramp, sm, lerp, lv, lp, place, faceCam, hd, hp, sp, shake, rumble, face, clamp01, C, V, allow, world, FRONT, BACK, SIDE, HERO, WH, TIB, TRY, CART, MILL, BAL, QUILL, LAD, OC, RED, BLUE, GOLD, GREEN, trem, flee, inHand, v3a, flail, climb, inflate, PUFFP } from './common.js';
import { orbs, moor, kid, fishP, fly, throwP, featherIn, inBasket, plumes, gloom, CLOUDC } from './shots_a.js';

const backOut = (x) => { if (x <= 0) return 0; if (x >= 1) return 1; const c = 1.7, u = x - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
const UA = [-2, 0, 2];                                       // where YOU stand for the unlock cards
const unlockCam = (cam, p, U, dy = 0) => C(cam, p, [U[0] + 2.6, 2.1, U[2] + 10.2], [U[0] + 2.2, 2.2, U[2] + 9.5], [U[0], 5.3 + dy, U[2]], [U[0], 5.35 + dy, U[2]], 22);
const unlockCam2 = (cam, p, U, dy = 0) => C(cam, p, [U[0] - 3.0, 1.7, U[2] + 9.0], [U[0] - 2.4, 1.8, U[2] + 8.2], [U[0], 5.5 + dy, U[2]], [U[0], 5.55 + dy, U[2]], 24);
const clap = (t, s = 14) => ({ rFwd: 70, lFwd: 70, rUp: -18 + Math.sin(t * s) * 14, lUp: -18 + Math.sin(t * s) * 14 });
// the cheering neighbours for the unlock cards (two islanders + Tibby)
const fans = (S, f = ['gleeful', 'delighted', 'gleeful']) => { const a = folk(S, 3, f[0], [UA[0] - 6.4, 0, UA[2] - 3.0], 14), b = folk(S, 6, f[1], [UA[0] + 6.8, 0, UA[2] - 3.4], -14); const j = tibby(S, f[2], [UA[0] - 5.4, 0, UA[2] + 2.6], 16);
  const U = (t) => { a.root.position.y = Math.abs(Math.sin(t * 7)) * 0.35; a.pose(ps(idle(t, 1, 3), clap(t, 15))); b.pose(ps(idle(t, 1, 4), clap(t, 13))); j.root.position.y = Math.abs(Math.sin(t * 8 + 1)) * 0.3; j.pose(ps(idle(t, 1, 5), { rUp: 150, lUp: 150 })); }; U.j = j; U.a = a; U.b = b; return U; };
const glows = (S, col, size = 1.4) => { const a = glow44(col, size, 0.8), b = glow44(col, size, 0.8); S.add(a); S.add(b); return (Y, k, t) => { a.position.copy(pinky(Y, 'R')); b.position.copy(pinky(Y, 'L')); const s = size * k * (1 + Math.sin(t * 14) * 0.15); a.scale.setScalar(Math.max(0.001, s)); b.scale.setScalar(Math.max(0.001, s)); }; };
const heroP = (t, d) => hp([[0, { rFwd: 40, rUp: 60, lUp: 20 }], [0.5, { rFwd: 30, rUp: 138, lUp: 30, lFwd: -12 }], [d * 0.7, { rFwd: 30, rUp: 138, lUp: 30, lFwd: -12 }], [d * 0.8, { rFwd: 100, rUp: 10, lUp: 34, lFwd: -14 }]], t);
// path A marks: where YOU throw from, the whale, the rainbow's path (hands → under his belly → up and over the horizon)
const YA = [4.4, 0, -3.4], WA = [3, 16, -66];
const PA = [[2, 6.8, -5.6], [2.4, 10.5, -18], [3, 6.4, -40], [3, 4.4, -66], [6, 9, -104], [22, 36, -180], [70, 66, -320], [170, 40, -540], [320, -50, -820]];
const ride = (W, R, u, dy = 11.6) => { const p = R.at(u), tn = R.tan(u); W.at(p.x, p.y + dy, p.z, 0); return Math.atan2(tn.y, -tn.z) / D; };
// path B marks: the cloud you land on, where you two stand on it, the giant fist, the whale
const CPB = [-8.5, -46, -40], TOPY = -43.3, YB = [-10.8, TOPY, -40.4], TB = [-6.0, TOPY + 0.5, -39.2], WB = [3, 17, -70];
const cloudB = (S) => { const P = puff78(S, { r: 10, n: 18, seed: 3 }); P.g.position.set(...CPB); return P; };
// path C marks: YOU on the windmill balcony, the whale with his nose at the rail
const YC = [-23, 14.4, -2.3], WC = [-23, 18.5, -40];
const ISL = [[-4, 13, -22, 1.2, 0], [-10, 22, -10, 1.0, 1], [2, 19, -14, 0.9, 2]];   // where the three coughed-up islands end up hovering
// path D marks: the whale that swallows the balloon
const WD = [19, 19, -78];
const wloc = (W, x, y, z) => { W.g.updateMatrixWorld(true); return v3a(W.b.localToWorld(new THREE.Vector3(x, y, z))); };

export const SHOTS_B = [
  // ================= PATH A — throw the mail → PRISM, rainbow powers =================
  // 15 — If you picked A, you throw the mail.
  //   Blocking: YOU by the mail cart wind up like a pitcher and hurl a parcel — it spins up past the lens toward the whale; you snatch the next one. Camera: low front 3/4 from the north, the village behind you, lens 28.
  (S, cam) => { const E = world(S, cam, BACK); const Y = you(S, 'determined', YA, 180); const Pc = parcel78(S, 1.3), P2 = parcel78(S, 1.0, 1); const B = moor(S); E.key(3, 5, -12, 0.9);
    return (t, d) => { E.U(t); B.U(t); const tr = 0.85; Y.pose(ps(idle(t), throwP(t, tr), t > tr + 0.6 ? hp([[tr + 0.6, {}], [tr + 0.9, { lFwd: 80, lUp: 20 }]], t) : {})); face(Y, t, [[0, 'determined'], [tr - 0.3, 'yell'], [tr + 0.5, 'eager']]); if (t < tr) inHand(Pc, Y, 0.3); else fly(Pc, [YA[0] - 1, 6.4, YA[2] - 1.6], [-1.4, 12.6, -14], clamp01((t - tr) / 0.7), 3); inHand(P2, Y, 0.2, 'L');
      C(cam, t / d, [1.2, 2.3, -11.6], [1.8, 2.5, -10.6], [4.4, 4.7, -3.4], [4.4, 4.9, -3.4], 28); }; },
  // 16 — One parcel bounces off his eye, and now he's mad.
  //   Blocking: close on the whale's huge face: the little parcel sails in, bounces off his eye (both eyes squeeze shut) and tumbles away; (b) his brows slam down and the great mouth opens in a roar.
  //   Camera: (a) 3/4 low on the head, lens 28; (b) the other side, lower and closer, lens 30, rumble.
  (S, cam) => { const E = world(S, cam, SIDE); const W = whale(S, WA, 0); const Pc = parcel78(S, 2.4); const st = burst44(S, 24, 0xfff0a0); let h0 = null; E.key(9, 22, -30, 4.2, 1, 0xffe0c0, 120);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.U(t); const tb = 0.42, t2 = d * 0.55; W.U(t, whp([[0, WP.hungry], [tb, WP.hungry], [tb + 0.14, WP.ouch], [t2, WP.ouch], [t2 + 0.3, WP.roar]], t), t > t2 + 0.3 ? { jaw: 0.92 + Math.sin(t * 28) * 0.07 } : {});
      if (!h0) { h0 = W.headPos().clone(); h0.n = wv(W, 'eye', 1); } const n = h0.n; if (t < tb) fly(Pc, [n[0] + 3, n[1] - 12, n[2] + 12], n, t / tb, 2.5); else fly(Pc, n, [n[0] + 12, n[1] - 26, n[2] + 14], clamp01((t - tb) / 1.0), 6); st(t, n, tb, { speed: 9, size: 1.5, life: 0.5 });
      if (k === 0) C(cam, q, [h0.x + 12, h0.y - 5, h0.z + 26], [h0.x + 10.6, h0.y - 4.4, h0.z + 23], [h0.x + 2, h0.y - 1, h0.z + 2], [h0.x + 2, h0.y - 1, h0.z + 2], 28); else C(cam, q, [h0.x - 9, h0.y - 10, h0.z + 23], [h0.x - 8, h0.y - 9, h0.z + 20], [h0.x, h0.y - 2.4, h0.z + 2], [h0.x, h0.y - 2.4, h0.z + 2], 30); if (t > t2 + 0.3) rumble(cam, t, 0.5); }; },
  // 17 — He opens his mouth, you scream, and throw up your hands,
  //   Blocking: (a) from behind YOU: the whale surges in over the rim with his mouth wide open, straight at the lens; (b) close: you scream, eyes squeezed shut, and throw both hands up; (c) from above: sparks of every colour jump from your fingertips.
  //   Camera: (a) very low behind you, lens 20, shake; (b) front close-up, lens 32; (c) high front, lens 28.
  (S, cam) => { const E = world(S, cam, BACK); const W = whale(S, WA, 0); const Y = you(S, 'terror', HERO, 180); const gl = glows(S, 0xffffff, 1.3), au = [RED, GOLD, 0x4a9aff].map(c => aura44(S, 40, c)); E.key(1, 6, -12, 0.9); E.key(2, 14, -16, 4.6, 1, 0xffe0c0, 110);
    return (t, d) => { const [k, q] = seg(t, d, [0.38, 0.7]); E.U(t); const tb = d * 0.38, tc = d * 0.7; W.g.visible = k === 0; W.at(3, 15.4, -66 + sm(t, 0.1, 1.1) * 15); W.U(t, whp([[0, WP.mad], [0.3, { ...WP.hungry, pitch: -4 }], [0.9, WP.roar]], t));
      Y.pose(ps(idle(t), hp([[tb, { rUp: 10, lUp: 10 }], [tb + 0.25, { rUp: 150, lUp: 150, lean: -12, nod: 10 }]], t), trem(t, 1))); face(Y, t, [[0, 'terror'], [tb + 0.2, 'wince'], [tc + 0.5, 'whoa']]);
      const pk = sm(t, tc, tc + 0.4); gl(Y, pk, t); au.forEach((a, i) => a(t + i, [HERO[0] + (i - 1) * 1.2, 6.5, HERO[2]], pk, 1.6, 5, 0.45));
      if (k === 0) { C(cam, q, [3.4, 1.2, 5.4], [3.0, 1.2, 4.0], [2, 8, -20], [2, 10, -24], 20); shake(cam, t, 0.6, 1.2); } else if (k === 1) faceCam(cam, q, hd(Y), 180, { dist: 7.0, lens: 32, side: 0.6, push: 0.7, look: 0.5, up: 0.5 }); else C(cam, q, [3.0, 10.4, -13.6], [2.8, 9.8, -12.6], [2, 5.8, -4], [2, 5.9, -4], 28); }; },
  // 18 — and a rainbow shoots right out of them.
  //   Blocking: wide from behind your shoulder: a solid rainbow fires from your raised hands, arcs over the rim, dives under the whale's belly and scoops him up — his mouth snaps shut and his brows shoot up.
  //   Camera: low 3/4 behind you, lens 20, pushing back as it grows; a white flash on the first frames.
  (S, cam) => { const E = world(S, cam, SIDE); const W = whale(S, [3, 15.4, -58], 0); const Y = you(S, 'whoa', HERO, 180); const R = rainbow78(S, PA); const gl = glows(S, 0xffffff, 1.6), sp1 = burst44(S, 60, GOLD), sp2 = burst44(S, 60, RED); const K = kid(S); E.key(2, 6, 6, 1.0); E.key(4, 14, -30, 4.0, 1, 0xffe0c0, 120);
    return (t, d) => { E.U(t); K.U(t); const g0 = sm(t, 0.05, 1.05) * 0.46; R.grow(g0); const hitT = 0.86; const lift = backOut(sm(t, hitT, hitT + 0.5)); W.at(3, 15.4 + lift * 1.6, lerp(-58, -66, sm(t, hitT, d))); W.U(t, whp([[0, WP.roar], [hitT, WP.roar], [hitT + 0.2, { jaw: 0.02, brow: -1, pitch: -8, ly: 0.8 }]], t));
      Y.pose(ps(idle(t), { rUp: 150, lUp: 150, lean: -8, nod: -8, bob: Math.sin(t * 30) * 0.03 })); face(Y, t, [[0, 'whoa'], [1.0, 'sparkle']]); gl(Y, 1, t); sp1(t, [2, 7.4, -5.2], 0.05, { speed: 12, size: 1.2, life: 0.8 }); sp2(t, [3, 5, -50], hitT, { speed: 20, size: 2.2, life: 0.9 });
      C(cam, t / d, [-5.6, 3.6, 7], [-7.0, 4.6, 9.4], [3, 8, -30], [3, 9.5, -36], 20); shake(cam, t, hitT, 0.8); }; },
  // 19 — It scoops him up, like a slide,
  //   Blocking: side-on scale shot: the whale, wide-eyed, sits on the glowing rainbow as it tips him backwards and he starts to slide away from the island, flippers scrabbling. Camera: far from the east, lens 22, tracking him.
  (S, cam) => { const E = world(S, cam, SIDE); const W = whale(S, WA, 0); const R = rainbow78(S, PA); const sp1 = aura44(S, 60, GOLD); E.key(60, 20, -60, 5, 1, 0xffe0c0, 160);
    return (t, d) => { E.U(t); R.grow(lerp(0.5, 1, sm(t, 0, 1.2))); const u = lerp(0.375, 0.51, t / d * t / d); const pt = ride(W, R, u); W.U(t, { jaw: 0.3 + Math.sin(t * 20) * 0.1, brow: -1, ly: 0.6, fin: 1, tail: 2.4, pitch: pt * 0.8 }); const p = W.g.position; sp1(t, [p.x, p.y - 11, p.z], 1, 12, 6, 0.8);
      C(cam, t / d, [84, 46, -30], [90, 52, -38], [4, 10, -76], [6, 14, -94], 22); }; },
  // 20 — and he slides right over the horizon.
  //   Blocking: from behind YOU (arms flung up, jumping): the whale shoots away up the rainbow, over the top and down behind the far clouds — a twinkle where he went. Tibby reels in her line, none the wiser.
  //   Camera: low behind you, tilting up along the rainbow, lens 24.
  (S, cam) => { const E = world(S, cam, SIDE); const W = whale(S, WA, 0); const R = rainbow78(S, PA); const Y = you(S, 'gleeful', HERO, 180); const K = kid(S); const tw = glow44(0xffffff, 1, 1); S.add(tw); const B = moor(S); E.key(2, 6, 6, 1.0);
    return (t, d) => { E.U(t); B.U(t); K.U(t); R.grow(1); const u = lerp(0.5, 1.02, Math.pow(clamp01(t / 1.55), 1.7)); const pt = ride(W, R, Math.min(u, 1)); W.g.visible = u < 1; W.g.scale.setScalar(lerp(1, 0.5, sm(u, 0.6, 1))); W.U(t, { jaw: 0.5, brow: -1, fin: 1, tail: 2.4, pitch: pt * 0.8, roll: Math.sin(t * 9) * 6 });
      const e = R.at(0.985); tw.position.set(e.x, e.y + 8, e.z); const tk = Math.max(0, 1 - Math.abs(t - 1.68) / 0.22); tw.scale.setScalar(0.001 + tk * 110); tw.material.rotation = t * 3;
      Y.root.position.y = Math.abs(Math.sin(t * 6)) * 0.9 * sm(t, 0.3, 0.6); Y.pose(ps(idle(t), { rUp: 150, lUp: 150, nod: -16 })); face(Y, t, [[0, 'gleeful'], [1.6, 'haha']]);
      C(cam, t / d, [-1.4, 3, 10], [-1.8, 3.4, 8], [10, 15, -70], [56, 38, -260], 24); }; },
  // 21 — You are Prism. Rainbow powers, unlocked!   (unlock card: the face stays under y 0.50)
  //   Blocking: hero low angle: YOU in a red scarf and cape raise one hand — a rainbow arcs across the whole sky behind you, motes of three colours rising; Tibby and two neighbours cheer.
  //   Camera: low front, lens 22, slow push; second angle from the other side, lens 24.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'smug', UA, 0, { unlock: OC[0] }); const au = [RED, GOLD, 0x4a9aff].map(c => aura44(S, 50, c)), gl = glows(S, 0xffffff, 1.2); const R = rainbow78(S, [[-70, -20, -70], [-40, 34, -84], [-2, 56, -90], [36, 34, -84], [66, -20, -70]], { w: 10 }); const F = fans(S); E.key(0, 4, 11, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.U(t); F(t); R.grow(sm(t, 0.2, 1.3)); Y.pose(ps(idle(t), heroP(t, d))); face(Y, t, [[0, 'smug'], [d * 0.5, 'cocky'], [d * 0.8, 'wink']]); gl(Y, 0.8, t); au.forEach((a, i) => a(t + i * 2, [UA[0], 1.2, UA[2]], 1, 2.4 + i * 0.5, 6.5, 0.42));
      if (k === 0) unlockCam(cam, q, UA); else unlockCam2(cam, q, UA); }; },

  // ================= PATH B — run and grab Tibby → NIMBUS, cloud powers (blue) =================
  // 22 — If you picked B, you run and grab Tibby.
  //   Blocking: (a) side-on from out over the clouds: YOU sprint down the pier toward Tibby, the whale's open mouth filling the sky beyond her; (b) close two-shot: you skid in and throw your arms round her — she looks up, startled.
  //   Camera: (a) off the pier's east side, tracking, lens 26; (b) from the north-east, lens 30.
  (S, cam) => { const E = world(S, cam, SIDE); const W = whale(S, [-7, 17, -84], 0); const Y = you(S, 'yell', [-9, 0.5, -28], 180); const K = kid(S); allow(S, ['you', 'tibby']); E.key(-3, 5, -34, 1.0); E.key(-7, 16, -46, 4, 1, 0xffe0c0, 110);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.U(t); const tb = d * 0.55; W.at(-7, 17, -84 + sm(t, 0, d) * 6); W.U(t, WP.roar, { jaw: 0.8 + Math.sin(t * 3) * 0.15, pitch: 4 });
      const u = sm(t, 0, tb + 0.15); place(Y, -9, 0.5, lerp(-27.6, -34.5, u), 180); Y.pose(ps(u < 0.95 ? run(t, 1.9, 46) : idle(t), u < 0.95 ? { lean: 8 } : { rFwd: 78, lFwd: 78, rUp: -10, lUp: -10, lean: 14, nod: 10 })); face(Y, t, [[0, 'yell'], [tb + 0.1, 'determined']]);
      K.U(t, t > tb + 0.1 ? { turn: -42, nod: -12 } : {}); face(K.P, t, [[0, 'happy'], [tb + 0.1, 'whoa']]);
      if (k === 0) C(cam, q, [5, 3.2, -30], [4, 3.4, -33.4], [-9, 3.6, -31], [-9, 3.6, -34.6], 26); else C(cam, q, [3.4, 3.6, -38.4], [2.6, 3.7, -38], [-9, 3.5, -36], [-9, 3.6, -36], 24); }; },
  // 23 — The edge crumbles, and you both fall.
  //   Blocking: (a) the pier cracks at the rim and tips — planks, posts, YOU and Tibby slide off into thin air; (b) from above: the two of you tumbling down, arms flailing, toward the cloud sea.
  //   Camera: (a) low from the east, lens 24, shake; (b) top-down following the fall, lens 26.
  (S, cam) => { const E = world(S, cam, SIDE); const W = whale(S, [-7, 17, -78], 0); const Y = you(S, 'terror', [-9, 0.5, -34.5], 180); const K = kid(S, 'terror'); K.rod = false; const gv = gravel44(S, 40); const Pl = cloudB(S); allow(S, ['you', 'tibby']); E.key(-3, 5, -34, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.44]); E.U(t); const tb = d * 0.44; W.U(t, WP.roar, { jaw: 0.9 }); const tk = sm(t, 0.2, 0.75), fl = Math.max(0, t - 0.7); E.pier.rotation.x = -tk * 0.62; E.pier.position.y = -fl * fl * 34;
      gv(t, [[-11, 0, -28], [-7, 0, -28], [-9, -1, -28.5]], sm(t, 0.2, 0.5), { spread: 2.4, fall: 26 });
      if (k === 0) { const yy = (zl) => 0.5 - Math.sin(tk * 0.62) * zl - fl * fl * 34; place(Y, -9 - 0.6 * tk, yy(7) + 0.2, -34.5 - tk * 1.2, 180); place(K.P, -9 + 0.5 * tk, yy(9.9), -37.4 - tk * 1.6, TRY); Y.root.rotation.x = K.P.root.rotation.x = 0; Y.pose(ps(flail(t), { lean: -tk * 20 })); K.U(t, flail(t + 1)); C(cam, q, [6.5, 1.8, -40], [7.4, 0.2, -41.4], [-9, 1.4, -35], [-9, -2.4, -36], 24); shake(cam, t, 0.2, 1.0); }
      else { const y = lerp(-8, -30, q); place(Y, -10.6, y, -39, 180); place(K.P, -6.4, y + 1.6, -37.6, 200); Y.root.rotation.x = -1.2; K.P.root.rotation.x = -1.2; Y.pose(flail(t)); K.U(t, flail(t + 1)); face(Y, t, [[0, 'yell']]); C(cam, q, [-8.6, y + 17, -32], [-8.6, y + 15.5, -32], [-8.6, y, -38.6], [-8.6, y, -38.6], 26); } }; },
  // 24 — But you land on a cloud, and it holds,
  //   Blocking: a fat little cloud drifts under you: YOU and Tibby drop into it — it squashes like a mattress and bounces you once; you stare at your own feet, knee-deep in cloud.
  //   Camera: level with the cloud from the south-east, the island's rock root and the cloud sea behind, lens 28.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'terror', YB, 46); const T = tibby(S, 'terror', TB, 30); const Pl = cloudB(S); const pf = burst44(S, 50, CLOUDC); E.focus(-8.5, -40, -44); E.key(-2, -38, -30, 1.4);
    return (t, d) => { E.U(t); const tl = 0.42; const drop = (t0) => t < t0 ? lerp(18, 0, (t / t0) * (t / t0)) : -Math.exp(-(t - t0) * 5) * Math.sin((t - t0) * 13) * 1.3; place(Y, YB[0], YB[1] + drop(tl), YB[2], 46); place(T, TB[0], TB[1] + drop(tl + 0.06), TB[2], 30); const rx = t < tl ? lerp(-1.2, 0, sm(t, 0.05, tl)) : 0; Y.root.rotation.x = rx; T.root.rotation.x = rx;
      Pl.g.scale.y = 1 - (t > tl ? Math.exp(-(t - tl) * 5) * Math.cos((t - tl) * 13) * 0.22 : 0); Pl.g.position.y = CPB[1] + Math.sin(t * 1.4) * 0.3; pf(t, [-8.5, TOPY + 0.6, -40], tl, { speed: 9, size: 2.2, life: 0.8, up: 5 });
      Y.pose(ps(idle(t), t < tl ? flail(t) : hp([[tl, { rUp: 60, lUp: 60 }], [tl + 0.4, { rUp: 30, lUp: 30, nod: 26 }]], t))); T.pose(ps(idle(t, 1, 3), t < tl ? flail(t + 1) : { rUp: 40, lUp: 40, nod: 20 })); face(Y, t, [[0, 'terror'], [tl + 0.1, 'stunned'], [tl + 0.7, 'whoa']]); face(T, t, [[0, 'terror'], [tl + 0.3, 'ooh']]);
      C(cam, t / d, [4.4, -39.6, -27], [3.4, -40, -28.4], [-8.5, -39.2, -40], [-8.5, -39.6, -40], 28); }; },
  // 25 — you squeeze it, and it squishes like clay.
  //   Blocking: (a) close: YOU scoop up a double handful of cloud — it stretches like taffy between your hands, glowing blue at your fingertips; (b) two-shot: you squash it into a ball and grin up at the whale; Tibby pokes the cloud and giggles.
  //   Camera: (a) front close-up, lens 34; (b) wider two-shot, lens 28.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'ooh', YB, 46); const T = tibby(S, 'ooh', TB, 20); const Pl = cloudB(S); const L = puff78(S, { r: 1.3, n: 7, seed: 5, em: 0.6 }); const gl = glows(S, BLUE, 1.1), au = aura44(S, 50, BLUE); E.focus(-8.5, -40, -44); E.key(-2, -38, -30, 1.4);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.U(t); const tb = d * 0.5; Pl.g.position.y = CPB[1] + Math.sin(t * 1.4 + 3) * 0.3;
      const st = sm(t, 0.35, 0.9) * (1 - sm(t, tb, tb + 0.4)); Y.pose(ps(idle(t), sp([[0, { rFwd: 52, lFwd: 52, lean: 16, nod: 12 }], [0.35, { rFwd: 52, lFwd: 52, lean: 16, nod: 12 }], [0.9, { rFwd: 86, lFwd: 86, rUp: 34, lUp: 34, lean: 4, nod: 10 }], [tb, { rFwd: 86, lFwd: 86, rUp: 34, lUp: 34, lean: 4, nod: 10 }], [tb + 0.4, { rFwd: 84, lFwd: 84, rUp: -6, lUp: -6, lean: 2 }], [d, { rFwd: 84, lFwd: 84, rUp: -6, lUp: -6, nod: -16 }]], t)));
      const r = pinky(Y, 'R'), l = pinky(Y, 'L'); L.g.position.set((r.x + l.x) / 2, (r.y + l.y) / 2 - 0.1, (r.z + l.z) / 2); L.g.rotation.y = 46 * D + t * (t > tb ? 4 : 0); L.g.scale.set(0.7 + st * 1.5, 1.0 - st * 0.45 + Math.sin(t * 16) * 0.05, 0.8); face(Y, t, [[0, 'ooh'], [0.9, 'sparkle'], [tb + 0.3, 'mischief']]); gl(Y, sm(t, 0.3, 0.7), t); au(t, [YB[0], TOPY + 1, YB[2]], sm(t, 0.3, 0.8), 2.2, 5, 0.4);
      T.pose(ps(idle(t, 1, 3), k ? { lean: 18, rFwd: 60 + Math.sin(t * 9) * 16, nod: 6 } : { nod: 10, turn: -40 })); face(T, t, [[0, 'ooh'], [tb, 'gleeful']]);
      if (k === 0) faceCam(cam, q, [YB[0], TOPY + 4.2, YB[2]], 46, { dist: 6.4, lens: 34, side: 0.4, push: 0.7, look: -0.9, up: 0.5 }); else C(cam, q, [1.4, -39.2, -30.6], [0.6, -39.4, -31.4], [-8.4, -39.6, -40], [-8.4, -39.4, -40], 28); }; },
  // 26 — So you roll up the biggest fist in the sky,
  //   Blocking: scale shot from the little cloud: YOU, arms sweeping like a conductor, drag the cloud sea upward — it heaps into a colossal white fist that climbs past you toward the whale's belly. Tibby holds on to your leg.
  //   Camera: low wide from behind the cloud looking up, lens 20, tilting up with the fist.
  (S, cam) => { const E = world(S, cam, SIDE); const W = whale(S, WB, 0); const Y = you(S, 'determined', YB, -60); const T = tibby(S, 'awe', [TB[0], TB[1], TB[2] + 0.6], -50); const Pl = cloudB(S); const F = cloudFist78(S, { s: 1 }); const gl = glows(S, BLUE, 1.5), au = aura44(S, 90, CLOUDC), au2 = aura44(S, 50, BLUE); E.focus(-12, -44, -30); E.key(-4, -38, -32, 1.4);
    return (t, d) => { E.U(t); W.U(t, WP.hungry); Pl.g.position.y = CPB[1] + Math.sin(t * 1.4 + 1) * 0.3; const u = sm(t, 0.1, d); F.g.position.set(-28, lerp(-78, -16, u), -52); F.g.scale.setScalar(lerp(0.5, 1.25, u)); F.g.rotation.set(0, 0.5, Math.sin(t * 3) * 0.05);
      Y.pose(ps(idle(t), { rUp: 110 + Math.sin(t * 5) * 34, lUp: 110 - Math.sin(t * 5) * 34, rFwd: 20, lFwd: 20, nod: -22, bodyTilt: Math.sin(t * 5) * 6 })); face(Y, t, [[0, 'determined'], [d * 0.6, 'yell']]); T.pose(ps(idle(t, 1, 3), { nod: -24, rUp: 30 })); gl(Y, 1, t); const f = F.g.position; au(t, [f.x, f.y - 26, f.z], 1, 16, 30, 2.2); au2(t, [YB[0], TOPY + 1, YB[2]], 1, 2.4, 6, 0.4);
      C(cam, t / d, [4.6, -41.6, -25], [5.6, -41.2, -23.4], [-14, -34, -44], [-17, -22, -46], 20); rumble(cam, t, 0.4); }; },
  // 27 — and bop his nose, and he swims home crying.
  //   Blocking: (a) from the island's rim: the giant cloud fist swings up over the whale and BOPS him square on the nose — his eyes squeeze shut, his whole head dips; (b) he spins round and paddles away north, wailing, tears flying; the fist waves him off.
  //   Camera: (a) 3/4 from the east rim, lens 22, shake + a white flash on the hit; (b) from the meadow looking north, lens 24.
  (S, cam) => { const E = world(S, cam, SIDE); const W = whale(S, WB, 0); const F = cloudFist78(S, { s: 1.2 }); const b1 = burst44(S, 90, CLOUDC), b2 = burst44(S, 30, 0xfff0a0), tr = [0, 1, 2].map(() => burst44(S, 24, 0x8ad0ff)); const fl = glow44(0xffffff, 1, 1); S.add(fl); E.key(14, 22, -30, 4.4, 1, 0xffe0c0, 130);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.U(t); const th = 0.72, tb = d * 0.5; const fp = sp([[0, { x: -22, y: 2, z: -44 }], [0.42, { x: -8, y: 40, z: -42 }], [th, { x: 2, y: 29.4, z: -42 }], [th + 0.3, { x: -4, y: 38, z: -43 }], [tb + 0.2, { x: -22, y: 30, z: -44 }], [d, { x: -24, y: 28, z: -44 }]], t); F.g.position.set(fp.x, fp.y, fp.z); F.g.rotation.set(t < th + 0.2 ? 0.5 : 0, 0.3, t > tb ? Math.sin(t * 9) * 0.25 : (fp.x + 2) * -0.02);
      const dip = Math.max(0, t - th) < 0.5 ? Math.sin(Math.max(0, t - th) / 0.5 * Math.PI) : 0; const turn = sm(t, tb - 0.25, tb + 0.35), go = sm(t, tb, d + 0.4); W.at(3, 17 - dip * 4, lerp(-70, -150, go * go) - dip * 3, turn * 180);
      W.U(t, whp([[0, WP.hungry], [th - 0.05, { ...WP.hungry, ly: 0.9 }], [th + 0.1, { ...WP.ouch, pitch: 14 }], [tb - 0.2, { ...WP.ouch, pitch: 4 }], [tb + 0.1, WP.cry]], t), t > tb ? { jaw: 0.5 + Math.sin(t * 16) * 0.3, tail: 3, fin: 1 } : {});
      const n = wv(W, 'nose'); b1(t, [3, 21, -40], th, { speed: 26, size: 3.2, life: 0.8 }); b2(t, [3, 22, -39], th, { speed: 16, size: 2, life: 0.6 }); fl.position.set(3, 22, -38); fl.scale.setScalar(0.001 + Math.max(0, 1 - Math.abs(t - th - 0.03) / 0.07) * 90);
      if (t > tb) tr.forEach((b, i) => b(t, wv(W, 'eye', i % 2 ? 1 : -1), tb + 0.1 + i * 0.3, { speed: 10, size: 1.6, life: 0.7, up: 6, grav: 22 }));
      if (k === 0) { C(cam, q, [26, 11, -25], [24, 12.5, -27], [0, 20, -46], [0, 20, -46], 22); shake(cam, t, th, 1.4); } else C(cam, q, [12, 4.6, -14], [11, 5.4, -16.4], [2, 18, -76], [0, 22, -120], 24); }; },
  // 28 — You are Nimbus. Cloud powers, unlocked!
  //   Blocking: hero low angle: YOU in a blue scarf and cape ride a little cloud a hand above the meadow, one fist raised — behind you a cloud fist copies the pose; blue motes rise; Tibby and two neighbours cheer.
  //   Camera: low front, lens 22, slow push; second angle from the other side, lens 24.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'smug', UA, 0, { unlock: OC[1] }); const au = aura44(S, 70, BLUE), au2 = aura44(S, 50, CLOUDC), gl = glows(S, BLUE, 1.2); const Pl = puff78(S, { r: 3.6, n: 10, seed: 8 }); const F = cloudFist78(S, { s: 0.42 }); const Fn = fans(S); E.key(0, 4, 11, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.U(t); Fn(t); const y = 1.5 + Math.sin(t * 2.2) * 0.3; Pl.g.position.set(UA[0], y - 0.5, UA[2]); place(Y, UA[0], y, UA[2], 0); F.g.position.set(UA[0] + 10.5, lerp(-12, 13, backOut(sm(t, 0.3, 1.0))), UA[2] - 12); F.g.rotation.set(0, 0, Math.sin(t * 7) * 0.12);
      Y.pose(ps(idle(t), heroP(t, d))); face(Y, t, [[0, 'smug'], [d * 0.5, 'cocky'], [d * 0.8, 'wink']]); gl(Y, 0.8, t); au(t, [UA[0], y + 1.2, UA[2]], 1, 2.6, 6, 0.4); au2(t * 1.3, [UA[0], y - 0.4, UA[2]], 1, 3.6, 4, 0.7);
      if (k === 0) unlockCam(cam, q, UA, 1.4); else unlockCam2(cam, q, UA, 1.4); }; },

  // ================= PATH C — tickle him with a feather → GIGGLES, tickle powers (yellow) =================
  // 29 — If you picked C, you tickle him with a feather.
  //   Blocking: (a) YOU dash past the mail cart to the giant quill in its inkwell and yank it out; (b) close: you hold the feather up like a sword and grin.
  //   Camera: (a) low from the south-west, the balloon and the whale behind, lens 28; (b) front close-up, lens 34.
  (S, cam) => { const E = world(S, cam, SIDE); const W = whale(S, [2, 17, -66], 0); const Y = you(S, 'determined', [6, 0, 12], 128); const Fe = feather78(S, 1.6); const B = moor(S); const sp1 = burst44(S, 30, GOLD); E.key(8, 5, 12, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.U(t); B.U(t); W.U(t, WP.hungry); const tb = d * 0.5, tg = 0.85; const u = sm(t, 0, 0.7); place(Y, lerp(6, 12.0, u), 0, lerp(12, 7.4, u), k ? 215 : lerp(128, 152, sm(t, 0.5, 0.75)));
      Y.pose(ps(u < 0.97 ? run(t, 1.8, 44) : idle(t), u < 0.97 ? {} : hp([[0.7, { rFwd: 70 }], [tg, { rFwd: 84, lean: 14 }], [tg + 0.3, { rUp: 150, rFwd: 10, lean: -4 }], [d, { rUp: 142, rFwd: 10 }]], t))); face(Y, t, [[0, 'determined'], [tg + 0.2, 'eager'], [tb + 0.2, 'sly'], [d * 0.8, 'mischief']]);
      const got = t > tg; E.quill.visible = !got; Fe.visible = got; if (got) featherIn(Fe, Y, k ? 215 : 150, 1.35 + Math.sin(t * 10) * 0.1); sp1(t, [QUILL[0], 4, QUILL[2]], tg, { speed: 8, size: 0.9, life: 0.5 });
      if (k === 0) C(cam, q, [4.6, 2.6, 16.6], [5.6, 2.9, 15.2], [12.6, 4.2, 5.6], [12.8, 4.6, 5.6], 28); else faceCam(cam, q, hd(Y), 215, { dist: 7.6, lens: 34, side: -0.7, push: 0.8, look: 0.5, up: 0.4 }); }; },
  // 30 — You climb the windmill, and tickle his giant nose.
  //   Blocking: (a) YOU scramble up the windmill ladder, the feather across your back, the sails turning overhead; (b) on the balcony: the whale's nose is right at the rail — you lean out and brush the feather across it.
  //   Camera: (a) low from the south-east tilting up, lens 26; (b) from the east, you on the left and the vast face on the right, lens 28.
  (S, cam) => { const E = world(S, cam, SIDE); const W = whale(S, WC, 0); const Y = you(S, 'determined', [LAD[0] + 0.1, 0, LAD[2]], 270); const Fe = feather78(S, 1.6); E.key(-10, 12, 10, 1.2); E.key(-14, 19, -2, 1.2, 1); E.quill.visible = false;
    return (t, d) => { const [k, q] = seg(t, d, [0.45]); E.U(t); const tb = d * 0.45; W.U(t, WP.hungry, { ly: -0.6, lx: 0, jaw: 0.3 });
      if (k === 0) { place(Y, LAD[0] + 0.1, lerp(0.4, 8.6, q), LAD[2], 270); Y.pose(climb(t, 9)); const p = Y.root.position; Fe.position.set(p.x + 0.75, p.y + 1.4, p.z - 1.0); Fe.rotation.set(-1.0, 0, 0); C(cam, q, [-5.6, 2.6, -6.4], [-6.6, 5.4, -5.4], [-14.2, 5, 4], [-14.4, 11, 4], 26); }
      else { place(Y, YC[0], YC[1], YC[2], 180); Y.pose(ps(idle(t), { rFwd: 84 + Math.sin(t * 13) * 5, rUp: 4 + Math.sin(t * 13) * 10, lean: 14, lUp: 30, nod: -6 })); featherIn(Fe, Y, 180 + Math.sin(t * 13) * 10, 0.22 + Math.sin(t * 13 + 1) * 0.08); C(cam, q, [1, 18.4, -4.5], [-0.6, 18.6, -5.6], [-22.6, 19, -8.4], [-22.6, 19.1, -8.4], 22); }
      face(Y, t, [[0, 'determined'], [tb, 'sly'], [tb + 0.7, 'mischief']]); }; },
  // 31 — He snorts, he wiggles, and Tibby covers her eyes.
  //   Blocking: (a) close on the whale's face: the feather dances on his nose — his eyes squeeze shut and he SNORTS a puff of cloud; (b) wide: all sixty studs of him wriggle like a puppy, flippers flapping; (c) on the pier, Tibby claps both hands over her eyes … and peeks.
  //   Camera: (a) 3/4 on the face from the west, lens 30; (b) wide from the meadow, lens 22; (c) close-up of Tibby, lens 34.
  (S, cam) => { const E = world(S, cam, SIDE); const W = whale(S, WC, 0); const Y = you(S, 'mischief', YC, 180); const Fe = feather78(S, 1.6); const K = kid(S, 'worried'); K.rod = false; const sn = burst44(S, 50, CLOUDC); E.key(-34, 22, -6, 3.4, 0, 0xffe0c0, 90); E.quill.visible = false;
    return (t, d) => { const [k, q] = seg(t, d, [0.36, 0.68]); E.U(t); const ts = 0.55, tb = d * 0.36, tc = d * 0.68; const wig = sm(t, tb - 0.2, tb + 0.2);
      W.U(t, whp([[0, { ...WP.hungry, jaw: 0.2, lx: -0.5, ly: -0.7 }], [ts - 0.15, { ...WP.snort, pitch: -10 }], [ts + 0.1, { ...WP.snort, pitch: 6, jaw: 0.3 }], [ts + 0.5, WP.snort]], t), { roll: Math.sin(t * 15) * 7 * wig, yaw: Math.sin(t * 11) * 4 * wig, fin: wig, tail: 1 + wig * 2 });
      Y.pose(ps(idle(t), { rFwd: 84 + Math.sin(t * 13) * 5, rUp: 4 + Math.sin(t * 13) * 10, lean: 14, lUp: 30, nod: -6 })); featherIn(Fe, Y, 180 + Math.sin(t * 13) * 10, 0.22 + Math.sin(t * 13 + 1) * 0.08); sn(t, wv(W, 'nose'), ts, { speed: 12, size: 2.2, life: 0.7, up: 3 });
      K.U(t, hp([[tc, { rFwd: 20, lFwd: 20 }], [tc + 0.25, { rFwd: 128, lFwd: 128, rUp: -16, lUp: -16, nod: 8 }], [d - 0.45, { rFwd: 128, lFwd: 128, rUp: -16, lUp: -16, nod: 8 }], [d - 0.2, { rFwd: 128, lFwd: 96, rUp: -16, lUp: 10, nod: 2 }]], t)); face(K.P, t, [[0, 'worried'], [tc + 0.2, 'wince'], [d - 0.3, 'wink']]); K.P.root.rotation.y = 100 * D;
      if (k === 0) C(cam, q, [-46, 21, 4], [-44, 21.4, 2], [-23, 19.5, -12], [-23, 19.5, -12], 22); else if (k === 1) C(cam, q, [11, 5.6, -7], [9, 6.6, -9], [-22, 18, -26], [-22, 18.4, -26], 22); else { const h = hd(K.P); C(cam, q, [h[0] + 6.4, h[1] + 0.6, h[2] - 0.6], [h[0] + 5.6, h[1] + 0.5, h[2] - 0.5], [h[0], h[1] - 0.1, h[2]], [h[0], h[1] - 0.1, h[2]], 34); } }; },
  // 32 — Then your finger glows, and he laughs so hard,
  //   Blocking: (a) close on YOU: a golden glow lights up at your fingertips and runs down the feather; your grin widens; (b) the whale throws his head back and roars with laughter, mouth wide, tears of joy flying, gold motes all round his nose.
  //   Camera: (a) front close-up on the balcony, lens 34; (b) wide 3/4 from the west, lens 24, shaking with him.
  (S, cam) => { const E = world(S, cam, SIDE); const W = whale(S, WC, 0); const Y = you(S, 'ooh', YC, 180); const Fe = feather78(S, 1.6); const gl = glow44(GOLD, 1, 0.9); S.add(gl); const au = aura44(S, 80, GOLD), tr = [0, 1].map(() => burst44(S, 24, 0x8ad0ff)); E.key(-23, 20, -9, 1.4); E.key(-38, 24, -8, 3.6, 1, 0xffe0c0, 100); E.quill.visible = false;
    return (t, d) => { const [k, q] = seg(t, d, [0.45]); E.U(t); const tb = d * 0.45; W.g.visible = k === 1; const lf = sm(t, tb - 0.1, tb + 0.3);
      W.U(t, wsp([[0, WP.snort], [tb, WP.snort], [tb + 0.25, WP.laugh]], t), { jaw: lerp(0.15, 0.7 + Math.sin(t * 18) * 0.3, lf), pitch: lerp(-4, -12 + Math.sin(t * 18) * 5, lf), roll: Math.sin(t * 9) * 5 * lf, fin: lf, tail: 1 + lf * 2 });
      Y.pose(ps(idle(t), { rFwd: 84 + Math.sin(t * 13) * 5, rUp: 4 + Math.sin(t * 13) * 10, lean: 14, lUp: 30, nod: -6 })); featherIn(Fe, Y, 180 + Math.sin(t * 13) * 10, 0.22 + Math.sin(t * 13 + 1) * 0.08); face(Y, t, [[0, 'ooh'], [0.5, 'sparkle'], [tb, 'gleeful']]);
      const g0 = sm(t, 0.1, 0.6); gl.position.copy(pinky(Y, 'R')); gl.scale.setScalar(0.001 + g0 * (2.2 + Math.sin(t * 14) * 0.3)); au(t, wv(W, 'nose'), k ? 1 : 0, 6, 8, 0.6); if (k) tr.forEach((b, i) => b((t - tb) % 0.6, wv(W, 'eye', i ? 1 : -1), 0.05 + i * 0.2, { speed: 9, size: 1.4, life: 0.5, up: 7, grav: 20 }));
      if (k === 0) faceCam(cam, q, hd(Y), 180, { dist: 6.6, lens: 34, side: 2.2, push: 0.6, look: 0.2, up: 0.5 }); else { C(cam, q, [-46, 23, 6], [-44, 23, 3], [-23, 19.5, -22], [-23, 19.5, -22], 24); rumble(cam, t, 0.5); } }; },
  // 33 — he coughs up three islands, a lighthouse, and a cow.
  //   Blocking: wide from the meadow: every cough fires something out of his mouth over the island — one little island, two, three (cottage, cherry trees, a tower), a striped lighthouse, and last a very calm cow, paddling its legs, that floats right up to the lens.
  //   Camera: 3/4 from the south-east, lens 22, easing back as things pile up in the air.
  (S, cam) => { const E = world(S, cam, SIDE); const W = whale(S, WC, 0); const Y = you(S, 'haha', YC, 180); const I = ISL.map(([, , , s, kd]) => miniIsle78(S, s, kd)); const Lh = lighthouse78(S, 0.95); const Cw = cow78(S, 1.0); const pf = [0, 1, 2, 3, 4].map(() => burst44(S, 26, CLOUDC)); const B = moor(S); E.key(4, 12, 2, 1.6); E.key(-20, 20, -10, 3.4, 1, 0xffe0c0, 100); E.quill.visible = false;
    const TS = [0.2, 0.62, 1.04, 1.6, 2.25], TG = [...ISL.map(([x, y, z]) => [x, y, z]), [-9, 9, -5], [5.4, 9.3, 0.4]], OB = [...I, Lh, Cw.g];
    return (t, d) => { E.U(t); B.U(t); const ck = Math.max(...TS.map(ts => Math.max(0, 1 - Math.abs(t - ts) / 0.16))); W.U(t, WP.laugh, { jaw: 0.55 + ck * 0.45 + Math.sin(t * 18) * 0.12, pitch: -8 + ck * 10, roll: Math.sin(t * 9) * 4, fin: 1, tail: 2 }); const m = wv(W, 'mouth');
      OB.forEach((o, i) => { const u = clamp01((t - TS[i]) / 0.75), e = 1 - (1 - u) * (1 - u); const g = TG[i]; o.visible = t > TS[i]; o.position.set(lerp(m[0], g[0], e), lerp(m[1], g[1], e) + Math.sin(u * Math.PI) * 3 + (u >= 1 ? Math.sin((t - TS[i]) * 2 + i) * 0.4 : 0), lerp(m[2], g[2], e)); o.scale.setScalar((i < 3 ? ISL[i][3] : i === 3 ? 0.95 : 1.0) * lerp(0.25, 1, e)); o.rotation.y = (1 - e) * 6 + i + (i === 4 ? 2.6 : 0); o.rotation.z = (1 - e) * 2; pf[i](t, m, TS[i], { speed: 12, size: 2, life: 0.5 }); });
      Cw.legs.forEach((l, i) => { l.rotation.x = Math.sin(t * 6 + i * 1.6) * 0.5; }); Cw.tail.rotation.z = Math.sin(t * 5) * 0.5; Cw.hd.rotation.z = Math.sin(t * 1.6) * 0.12;
      Y.pose(ps(idle(t), { rUp: 140, lUp: 30, lean: -6 })); C(cam, t / d, [8.6, 9.6, 5.4], [9.4, 10, 6.6], [-10, 14.6, -14], [-9, 14.2, -13], 22); }; },
  // 34 — He rolls away across the sky, still giggling.
  //   Blocking: over your shoulder on the balcony: the whale barrel-rolls away into the golden sky like a giggling log, mouth flapping, getting smaller; the little islands he coughed up hang in the air; you wave the feather goodbye.
  //   Camera: behind and beside you on the balcony, lens 24, drifting up.
  (S, cam) => { const E = world(S, cam, SIDE); const W = whale(S, WC, 0); const Y = you(S, 'gleeful', YC, 170); const Fe = feather78(S, 1.6); const I = ISL.map(([x, y, z, s, kd]) => { const m = miniIsle78(S, s, kd); m.position.set(x - 6, y + 8, z - 16); return m; }); const au = aura44(S, 60, GOLD); E.key(-18, 19, 0, 1.3); E.quill.visible = false;
    return (t, d) => { E.U(t); const u = sm(t, 0, d + 0.6); W.at(lerp(-23, -80, u), lerp(18.5, 44, u), lerp(-40, -250, u), lerp(0, 150, sm(t, 0, 0.9))); W.U(t, WP.laugh, { jaw: 0.6 + Math.sin(t * 18) * 0.3, roll: t * 250, fin: 1, tail: 2.5, pitch: 0 }); au(t, wv(W, 'headPos'), 1, 10, 10, 0.9);
      I.forEach((m, i) => { m.position.y = ISL[i][1] + 8 + Math.sin(t * 1.6 + i * 2) * 0.5; m.rotation.y = t * 0.3 + i; }); Y.pose(ps(idle(t), { rUp: 150 + Math.sin(t * 8) * 16, rFwd: 10, lUp: 20, nod: -10 })); featherIn(Fe, Y, 170, 1.5 + Math.sin(t * 8) * 0.3); face(Y, t, [[0, 'gleeful'], [d * 0.6, 'haha']]);
      C(cam, t / d, [-13.6, 19.4, 2.4], [-14.2, 20, 1.2], [-32, 21, -60], [-44, 27, -110], 24); }; },
  // 35 — You are Giggles. Tickle powers, unlocked!
  //   Blocking: hero low angle: YOU in a yellow scarf and cape hold the feather high like a sword, gold motes rising; behind you the coughed-up cow floats past, perfectly calm; Tibby and two neighbours fall about laughing.
  //   Camera: low front, lens 22, slow push; second angle from the other side, lens 24.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'smug', UA, 0, { unlock: OC[2] }); const Fe = feather78(S, 1.5); const au = aura44(S, 80, GOLD), gl = glows(S, GOLD, 1.2); const Cw = cow78(S, 1.0); const F = fans(S, ['haha', 'haha', 'haha']); E.key(0, 4, 11, 1.0); E.quill.visible = false;
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.U(t); F(t); Y.pose(ps(idle(t), hp([[0, { rFwd: 40, rUp: 60, lUp: 20 }], [0.5, { rFwd: 16, rUp: 150, lUp: 34, lFwd: -12 }]], t))); face(Y, t, [[0, 'smug'], [d * 0.5, 'cocky'], [d * 0.8, 'wink']]); featherIn(Fe, Y, 0, 1.45 + Math.sin(t * 6) * 0.08);
      Cw.g.position.set(UA[0] + lerp(14, 5.6, t / d), 11.6 + Math.sin(t * 2) * 0.5, UA[2] - 10); Cw.g.rotation.y = -1.9; Cw.legs.forEach((l, i) => { l.rotation.x = Math.sin(t * 5 + i * 1.6) * 0.45; }); Cw.tail.rotation.z = Math.sin(t * 5) * 0.5; gl(Y, 0.8, t); au(t, [UA[0], 1.2, UA[2]], 1, 2.6, 7, 0.42);
      if (k === 0) unlockCam(cam, q, UA); else unlockCam2(cam, q, UA); }; },

  // ================= PATH D — hide in the mail balloon → PUFF, balloon powers (green) =================
  // 36 — If you picked D, you hide in the mail balloon.
  //   Blocking: YOU sprint across the meadow, arms flailing, and dive head-first into the basket of the moored mail balloon — the basket rocks, then two wide eyes come up over the rim.
  //   Camera: low from the north looking back at the village, lens 26.
  (S, cam) => { const E = world(S, cam, BACK); const B = moor(S); const Y = you(S, 'terror', [7, 0, -11], 90); E.key(15, 5, -19, 1.0);
    return (t, d) => { E.U(t); B.U(t); const t1 = 0.85, t2 = 1.4, t3 = 1.7; const a = [7, -10.4], b = [BAL[0] - 4.3, BAL[2]]; if (t < t1) { place(Y, lerp(a[0], b[0], t / t1), 0, lerp(a[1], b[1], t / t1), 84); Y.pose(flee(t)); }
      else if (t < t2) { const u = (t - t1) / (t2 - t1); place(Y, lerp(b[0], BAL[0], u), Math.sin(u * Math.PI) * 5.4 + u * 0.3 + (u > 0.75 ? -(u - 0.75) * 9 : 0), lerp(b[1], BAL[2], u), 84 + u * 118); Y.pose({ rUp: 150, lUp: 150, rLeg: 60, lLeg: 30, lean: 20 }); }
      else Y.pose(ps(inBasket(Y, B, sm(t, t3, t3 + 0.3), 202), { nod: 4, turn: Math.sin(t * 3) * 20 })); face(Y, t, [[0, 'terror'], [t2, 'scared'], [t3, 'bugeyes']]); B.g.rotation.z = Math.sin((t - t2) * 22) * 0.05 * Math.exp(-Math.max(0, t - t2) * 5) * (t > t2 ? 1 : 0);
      C(cam, t / d, [12.6, 2.6, -23.4], [13.6, 2.8, -21.6], [18.6, 4.6, -9], [18.8, 5.0, -9], 26); }; },
  // 37 — The rope snaps, and you float right into his mouth.
  //   Blocking: (a) from behind the basket: the mooring rope snaps, the balloon lifts off the meadow and drifts — you, peeking over the rim, look back at us — straight toward the open mouth; (b) from INSIDE the mouth: teeth above, tongue below, the little striped balloon sails in … and the jaws close on the light.
  //   Camera: (a) low from the south, craning up, lens 22; (b) inside the mouth looking out, lens 20.
  (S, cam) => { const E = world(S, cam, BACK); const W = whale(S, WD, 0); const B = moor(S); const Y = you(S, 'bugeyes', BAL, 0); const sn = burst44(S, 20, 0xfff0a0); E.key(19, 12, -30, 3, 0, 0xffe0c0, 90); E.key(20, 5, -2, 1.0, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.U(t); B.U(t); const ts = 0.35, tb = d * 0.5, tc = d - 0.42; B.rope.visible = t < ts; sn(t, [BAL[0] + 4, 2, BAL[2] + 1.6], ts, { speed: 7, size: 0.8, life: 0.4 });
      const u = sm(t, ts, tb + 0.1), u2 = sm(t, tb, tc + 0.2); const m = wloc(W, 0, -3.4, 15); B.g.position.set(lerp(BAL[0], m[0], u2), lerp(lerp(0, 9, u), m[1] - 7, u2) + Math.sin(t * 2.4) * 0.3 * u, lerp(lerp(BAL[2], -30, u), m[2], u2)); B.g.rotation.z = Math.sin(t * 2.1) * 0.06 * u; B.g.rotation.x = -u2 * 0.5;
      W.U(t, wsp([[0, WP.hungry], [ts + 0.3, WP.roar], [tc, { ...WP.roar, pitch: 0 }], [d - 0.08, { jaw: 0.0, brow: 0.2 }]], t)); Y.pose(ps(inBasket(Y, B, 1, k ? 180 : lerp(180, 0, sm(t, 0.5, 0.9))), { nod: k ? -16 : 0, turn: Math.sin(t * 7) * 8 })); face(Y, t, [[0, 'bugeyes'], [0.8, 'terror']]);
      if (k === 0) C(cam, q, [23, 3.4, 3], [22, 5.6, -0.6], [19.4, 8, -24], [19.2, 13, -40], 22); else { const c = wloc(W, 0.6, -2.6, 5), l = wloc(W, 0, -3.2, 22); C(cam, q, c, c, l, l, 20); S.userData.creep = 0; } }; },
  // 38 — Gulp, it's dark, you gasp, and you can't stop,
  //   Blocking: INSIDE THE WHALE: a ribbed purple cavern, a glowing puddle, swallowed islands bobbing in the gloom. The basket has landed in the shallows; (a) YOU stand up in it and stare around; (b) close: you gasp … and gasp … and gasp, cheeks filling.
  //   Camera: (a) wide low, lens 24, slow push; (b) front close-up, lens 34.
  (S, cam) => { const E = belly78(S); const B = balloon78(S); B.top.visible = false; B.rope.visible = false; const Y = you(S, 'scared', [0, 0, 0], 20); const inf = inflate(Y); const gl = glow44(0xffc880, 5, 0.5); gl.position.set(3, 7, 6); S.add(gl); S.userData.creep = 0.5;
    return (t, d) => { const [k, q] = seg(t, d, [0.36]); E.update(t); const tb = d * 0.36; B.g.position.set(0, 0.2 + Math.sin(t * 1.6) * 0.15, 0); B.g.rotation.z = Math.sin(t * 1.3) * 0.03; const gs = Math.max(0, Math.sin((t - tb) * 7.5)) * (t > tb ? 1 : 0); const pk = sm(t, tb + 0.5, d) * 0.22; inf(pk);
      Y.pose(ps(inBasket(Y, B, lerp(1, 2, sm(t, 0.1, 0.6)), 20), idle(t), { turn: k ? 0 : Math.sin(t * 2.6) * 40, nod: k ? -6 - gs * 10 : -10, lean: -gs * 7, bob: gs * 0.14, rUp: 14 + gs * 16 + pk * 200, lUp: 14 + gs * 16 + pk * 200 })); face(Y, t, [[0, 'scared'], [tb, 'gasp'], [tb + 0.42, 'whoa'], [tb + 0.84, 'gasp'], [tb + 1.26, 'whoa'], [tb + 1.68, 'gasp']]);
      if (k === 0) C(cam, q, [9.6, 4.4, 16.4], [8.4, 4.8, 14.2], [0, 5, 0], [0, 5.2, 0], 24); else faceCam(cam, q, hd(Y), 20, { dist: 6.6, lens: 34, side: 0.5, push: 0.7, look: -0.4, up: 0.3 }); }; },
  // 39 — and you puff up, round as a balloon.
  //   Blocking: still inside: YOU swell — boing — into a perfect ball, hands and boots sticking out, and lift out of the basket, bobbing up toward the roof, green sparks popping off you.
  //   Camera: low front, tilting up as you rise, lens 26.
  (S, cam) => { const E = belly78(S); const B = balloon78(S); B.top.visible = false; B.rope.visible = false; B.g.position.set(0, 0.2, 0); const Y = you(S, 'whoa', [0, 0.5, 0], 20); const inf = inflate(Y); const au = aura44(S, 60, GREEN), pp = burst44(S, 50, GREEN); S.userData.creep = 0.5;
    return (t, d) => { E.update(t); const k = 0.22 + backOut(sm(t, 0.15, 0.85)) * 0.78; inf(k); const up = sm(t, 0.6, d + 0.4); place(Y, 0, 0.5 + up * 6.5 + Math.sin(t * 3) * 0.2, 0, 20 + Math.sin(t * 1.4) * 14); Y.root.rotation.z = Math.sin(t * 2.2) * 0.12;
      Y.pose(ps(lp({ rUp: 60, lUp: 60 }, PUFFP, sm(t, 0.15, 0.6)), { rLeg: Math.sin(t * 8) * 14, lLeg: -Math.sin(t * 8) * 14 })); face(Y, t, [[0, 'whoa'], [0.5, 'bugeyes'], [1.3, 'derp']]); const p = Y.root.position; au(t, [p.x, p.y + 1, p.z], sm(t, 0.2, 0.6), 3.4, 6, 0.45); pp(t, [0, 4, 0], 0.5, { speed: 12, size: 1.2, life: 0.7 });
      C(cam, t / d, [4.4, 3.0, 13.4], [4.0, 3.8, 12], [0, 4.6, 0], [0, 8.2, 0], 26); }; },
  // 40 — So does he, the whole whale goes round,
  //   Blocking: outside: the whale stops mid-chew, eyes popping — and swells up, boing, into a ball as round as the moon, flippers and tail sticking out. Two neighbours on the meadow point up at him.
  //   Camera: low from the meadow behind the neighbours, lens 22, tilting up.
  (S, cam) => { const E = world(S, cam, FRONT); const W = whale(S, [4, 21, -62], 0); const A1 = folk(S, 1, 'gasp', [0.2, 0, -14], 176), A2 = folk(S, 4, 'whoa', [8.2, 0, -15.4], 186); const pp = burst44(S, 70, GREEN); const B0 = 0; E.key(4, 8, -6, 1.0); E.key(6, 20, -24, 3.6, 1, 0xffe0c0, 120);
    return (t, d) => { E.U(t); const tp = 0.7; const pf = backOut(sm(t, tp, tp + 0.7)); W.U(t, whp([[0, WP.gulp], [0.35, { jaw: 0, brow: -1, ly: 0.7 }], [tp, { jaw: 0, brow: -1, ly: 0.9 }]], t), { puff: pf + Math.sin(t * 16) * 0.03 * pf, fin: pf, tail: 1 + pf * 2, roll: Math.sin(t * 5) * 4 * pf }); pp(t, wv(W, 'headPos'), tp + 0.1, { speed: 26, size: 2.4, life: 0.9 });
      A1.pose(ps(idle(t, 1, 2), hp([[0.3, {}], [0.7, { rUp: 140, rFwd: 20, nod: -22 }]], t))); A2.pose(ps(idle(t, 1, 3), hp([[0.5, {}], [0.9, { lFwd: 110, nod: -22, lean: -6 }]], t))); face(A1, t, [[0, 'gasp'], [tp + 0.5, 'haha']]);
      C(cam, t / d, [5.4, 2.8, -2.6], [5.0, 3.2, -4.4], [4, 13, -40], [4, 18, -46], 22); shake(cam, t, tp, 0.6, 0.5); }; },
  // 41 — and he floats away, squeaking, like a lost balloon.
  //   Blocking: (a) the round whale wobbles up and away, zig-zagging like a let-go party balloon, smaller and smaller; (b) on the meadow: YOU, still round as a ball, drift down out of the sky like a soap bubble — Tibby jumps for your boot.
  //   Camera: (a) low wide tilting up after him, lens 22; (b) low front, tilting down with you, lens 26.
  (S, cam) => { const E = world(S, cam, FRONT); const W = whale(S, [4, 21, -62], 0); const Y = you(S, 'dizzy', [UA[0], 20, UA[2]], 10); const inf = inflate(Y); const T = tibby(S, 'awe', [UA[0] - 4.8, 0, UA[2] + 1.2], 60); const au = aura44(S, 50, GREEN), pf = [0, 1, 2].map(() => burst44(S, 20, CLOUDC)); const B0 = 0; E.key(0, 6, 10, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.U(t); const tb = d * 0.55; const u = sm(t, 0, d) * 1.0; W.at(4 + Math.sin(t * 5.2) * 16 * u, 21 + u * 90, -62 - u * 210, Math.sin(t * 5.2) * 30); W.U(t, WP.round, { ly: 0.8, fin: 1, tail: 3, roll: Math.sin(t * 7) * 16, pitch: -20 }); pf.forEach((b, i) => b(t, wv(W, 'blow'), 0.2 + i * 0.5, { speed: 9, size: 2.4, life: 0.6 }));
      inf(0.86); const dn = sm(t, tb - 0.1, d + 0.3); place(Y, UA[0] + Math.sin(t * 1.7) * 0.8, lerp(15, 3.0, dn) + Math.sin(t * 3) * 0.2, UA[2], 10 + Math.sin(t * 1.3) * 20); Y.root.rotation.z = Math.sin(t * 2.2) * 0.14; Y.pose(ps(PUFFP, { rLeg: Math.sin(t * 7) * 12, lLeg: -Math.sin(t * 7) * 12 })); face(Y, t, [[0, 'dizzy'], [tb + 0.6, 'happy']]); const p = Y.root.position; au(t, [p.x, p.y + 1, p.z], 1, 3.4, 6, 0.42);
      T.root.position.y = k ? Math.abs(Math.sin(t * 7)) * 0.7 : 0; T.pose(ps(idle(t, 1, 3), { rUp: 150, lUp: 150, nod: -24 })); face(T, t, [[0, 'awe'], [tb + 0.4, 'gleeful']]);
      if (k === 0) C(cam, q, [5.6, 2.6, -2], [5.2, 3, -4], [4, 24, -70], [8, 60, -160], 22); else C(cam, q, [1.4, 2.2, 13], [1.0, 2.4, 11.8], [UA[0], 9, UA[2]], [UA[0], 5.6, UA[2]], 26); }; },
  // 42 — You are Puff. Balloon powers, unlocked!
  //   Blocking: hero low angle: YOU, round as a beach ball in a green scarf and cape, float a head above the meadow with one fist raised, green motes rising — Tibby holds you by a string like a balloon; two neighbours cheer.
  //   Camera: low front, lens 22, slow push; second angle from the other side, lens 24.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'smug', UA, 0, { unlock: OC[3] }); const inf = inflate(Y); const au = aura44(S, 80, GREEN), gl = glows(S, GREEN, 1.1); const F = fans(S); const str = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1, 5), new THREE.MeshBasicMaterial({ color: 0xffffff })); S.add(str); E.key(0, 4, 11, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.U(t); F(t); F.j.root.position.y = 0; F.j.pose(ps(idle(t, 1, 5), { rUp: 150, nod: -22 })); inf(0.8); const y = 2.3 + Math.sin(t * 2.2) * 0.3; place(Y, UA[0], y, UA[2], Math.sin(t * 1.2) * 8); Y.root.rotation.z = Math.sin(t * 1.8) * 0.06;
      Y.pose(ps(PUFFP, hp([[0, {}], [0.5, { rUp: 60 }]], t), { rLeg: Math.sin(t * 6) * 8, lLeg: -Math.sin(t * 6) * 8 })); face(Y, t, [[0, 'smug'], [d * 0.5, 'cocky'], [d * 0.8, 'wink']]); gl(Y, 0.7, t); au(t, [UA[0], y + 1, UA[2]], 1, 3.4, 7, 0.42);
      const a = pinky(F.j, 'R'), b = new THREE.Vector3(UA[0] - 1.0, y + 0.3, UA[2] + 0.2); str.position.copy(a).add(b).multiplyScalar(0.5); str.scale.y = a.distanceTo(b); str.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
      if (k === 0) unlockCam(cam, q, UA, 4.8); else unlockCam2(cam, q, UA, 4.8); }; },

  // 43 — So, which sky hero did you get?
  //   Blocking: calm golden evening on the meadow: YOU shrug at us, then point straight at the viewer; Tibby (rod over her shoulder) and a neighbour wave beside you. Camera: high-ish front so you sit low in the frame under the recap list, lens 26.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'happy', [3, 0, 2], 0); const P = tibby(S, 'happy', [-1.6, 0, 0], 12); const A2 = folk(S, 6, 'happy', [8.8, 0, -1.4], -12); const B = moor(S); E.key(3, 7, 10, 1.0);
    return (t, d) => { E.U(t); B.U(t); Y.pose(ps(idle(t), hp([[0, { rUp: 36, rFwd: 40, lUp: 36, lFwd: 40, tilt: 8 }], [d * 0.4, { rUp: 36, rFwd: 40, lUp: 36, lFwd: 40, tilt: 8 }], [d * 0.6, { rFwd: 92, rUp: -6, tilt: 0 }]], t))); face(Y, t, [[0, 'happy'], [d * 0.6, 'wink']]);
      P.pose(ps(idle(t, 1, 3), { lUp: 150 + Math.sin(t * 9) * 14 })); A2.pose(ps(idle(t, 1, 5), { lUp: 150 + Math.sin(t * 8) * 14 })); C(cam, t / d, [6.5, 10.5, 19], [5, 9.8, 17], [3, 9.0, -10], [3, 9.4, -12], 26); }; },
];
