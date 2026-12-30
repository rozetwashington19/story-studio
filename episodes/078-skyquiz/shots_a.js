// Episode 078 (quiz: What Sky Hero Would You Be?) — the loop shot (lines 1 + 44) and lines 2–14: hook, setup, the four option cards, PICK ONE.
import * as THREE from 'three';
import { idle, walk, run, D, seg, pinky, orb44, burst44, dust44, aura44, glow44, balloon78, rod78, parcel78, feather78, miniIsle78 } from '../../engine/kit.js';
import { you, tibby, folk, mk, KNIGHT, whale, WP, wsp, whp, wv, PS, ps, ramp, sm, lerp, lv, lp, place, faceCam, hd, hp, sp, shake, rumble, face, clamp01, C, V, allow, world, FRONT, BACK, SIDE, HERO, WH, TIB, TRY, CART, MILL, BAL, QUILL, OC, trem, flee, inHand, v3a } from './common.js';

export const CLOUDC = 0xffffff, DARK = 0x1a2a5a;
// four option orbs circling a point
export const orbs = (S) => { const O = OC.map(c => orb44(S, c, 0.3)); return (t, c, r = 2.1, k = 1, sp_ = 2.2) => O.forEach((o, i) => { const a = t * sp_ + i * Math.PI / 2; o.g.position.set(c[0] + Math.cos(a) * r, c[1] + Math.sin(a * 0.5 + i) * 0.5, c[2] + Math.sin(a) * r * 0.55); o.g.scale.setScalar(k); }); };
// the mail balloon on its mooring at BAL (every exterior shot plants it)
export const moor = (S) => { const B = balloon78(S); B.g.position.set(...BAL); B.U = (t) => { B.top.rotation.z = Math.sin(t * 0.9) * 0.025; B.flame.material.opacity = 0.7 + Math.sin(t * 17) * 0.12; }; return B; };
// Tibby on the pier with her rod: kid(S, face) → { P, U(t, extraPose) }
export const fishP = (t) => ({ rFwd: 64 + Math.sin(t * 1.3) * 4, lFwd: 52, rUp: -8, lUp: -8, nod: 8 + Math.sin(t * 0.9) * 3, lean: 5 });
export const kid = (S, f = 'happy', pos = TIB, ry = TRY) => { const P = tibby(S, f, pos, ry); const r = rod78(S); r.g.scale.setScalar(0.72); const K = { P, r, rod: true }; K.U = (t, extra = {}) => { P.pose(ps(idle(t, 1, 3), K.rod ? fishP(t) : {}, extra)); r.g.visible = K.rod; if (K.rod) { const h = pinky(P, 'R'); r.g.position.set(h.x, h.y, h.z); r.g.rotation.set(Math.sin(t * 1.3) * 0.05, P.root.rotation.y, 0); } }; return K; };
// something thrown from a → b with a spin (u 0..1)
export const fly = (g, a, b, u, arc = 4, spin = 14) => { g.position.set(lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * arc, lerp(a[2], b[2], u)); g.rotation.set(u * spin, u * spin * 0.6, 0); };
// the wind-up-and-throw arm (tr = release time)
export const throwP = (t, tr) => hp([[0, { rFwd: 30, rUp: 10 }], [tr - 0.38, { rFwd: -50, rUp: 60, lean: -10, bodyTurn: -24, lFwd: 50 }], [tr, { rFwd: 130, rUp: 10, lean: 16, bodyTurn: 22, lFwd: -20 }], [tr + 0.5, { rFwd: 70, rUp: 6, lean: 6 }]], t);
// the feather held in a hand, pointing along `heading` (deg) and tipped up by `pitch` (rad)
export const featherIn = (F, A, heading, pitch = 0.3, side = 'R') => { const p = pinky(A, side); F.position.copy(p); F.rotation.set(0, 0, 0); F.rotation.order = 'YXZ'; F.rotation.y = heading * D; F.rotation.x = -pitch; };
// YOU inside the balloon basket: k 0 = ducked out of sight, 1 = eyes over the rim, 2 = standing
export const inBasket = (Y, B, k, ry = 0) => { const b = B.g.position; const y = k <= 1 ? lerp(-2.0, -1.1, k) : lerp(-1.1, 0.3, k - 1); place(Y, b.x, b.y + y, b.z, ry); return k < 1.5 ? { rLeg: 88, lLeg: 88, rUp: 4, lUp: 4 } : {}; };
// white cloud plumes thrown up out of the cloud sea
export const plumes = (S, at) => { const B = at.map(() => burst44(S, 70, CLOUDC)); return (t, t0, k = 1) => at.forEach((o, i) => B[i](t, o, t0 + i * 0.22, { speed: 30 * k, size: 8, life: 2.2, up: 26 * k, grav: 20 })); };
// the whale's dark motes
export const gloom = (S) => { const a = aura44(S, 50, DARK); return (t, W, k = 0.8) => a(t, wv(W, 'headPos'), k, 9, 9, 0.9); };

// LOOP — the opening frame and the frame the video ends on. u = seconds relative to the cut (line 1 plays u 0 → +3, line 44 plays u −d → 0).
//   Blocking: backlit, the sun low behind THE WHALE, who hangs over the north rim of the island with his mouth wide open (x 2, z −64); YOU in the foreground (3/4 back, trembling) look up at him, then turn your head toward us.
//   Little Tibby keeps fishing off the pier, not a care in the world. Camera: low slow crane-in from behind your shoulder, lens 20 — a scale shot against the low sun.
export const LOOP = (u0) => (S, cam) => { const E = world(S, cam, BACK); const W = whale(S, [2, 17, -64], 0); const Y = you(S, 'terror', [0.8, 0, 6.5], 190); const K = kid(S); const B = moor(S); const dk = gloom(S); E.key(-1, 5, 12, 1.1); E.key(2, 14, -22, 4.6, 1, 0xffe0c0, 130);
  return (t, d) => { const u = u0 === 0 ? t : t - d; E.U(u + 10); B.U(u + 10); W.at(2, 17, -66 + sm(u, -3.4, 3) * 5); W.U(u + 10, wsp([[-3, WP.hungry], [-0.3, WP.hungry], [0.45, WP.roar], [3.2, WP.roar]], u), u > 0.3 ? { jaw: 0.92 + Math.sin(u * 28) * 0.07 } : {});
    const turn = sm(u, -1.6, -0.6); Y.pose(ps(idle(u + 10), { nod: -26, turn: lerp(0, -56, turn), rUp: 14, lUp: 12, lean: -6 }, trem(u, 1))); face(Y, u, [[-9, 'gasp'], [-1.0, 'terror']]); K.U(u + 10); dk(u + 10, W);
    const p = sm(u, -3.4, 3.2); C(cam, p, [-2.6, 1.3, 18.5], [-1.8, 1.2, 15.6], [0, 8.6, -8], [0.4, 10.4, -16], 20); if (u > 0.3) rumble(cam, u, 0.5); }; };

export const SHOTS_A = [
  // 2 — Your choice decides the power you unlock.
  //   Blocking: YOU alone on the meadow path, the post office, cottages and the turning windmill glowing behind you; four orbs — red, blue, yellow, green — circle you; you follow them, amazed. Camera: front medium from the north, push-in, lens 30.
  (S, cam) => { const E = world(S, cam, BACK); const Y = you(S, 'ooh', HERO, 180); const O = orbs(S); const B = moor(S); E.key(1, 6, -14, 0.9);
    return (t, d) => { E.U(t); B.U(t); Y.pose(ps(idle(t), hp([[0, { rFwd: 30 }], [0.35, { rFwd: 72, rUp: 22 }]], t), { turn: Math.sin(t * 2.2) * 26, nod: -6 })); face(Y, t, [[0, 'ooh'], [d * 0.5, 'whoa']]);
      O(t + 1, [HERO[0], 6.0, HERO[2]], 2.6, sm(t, 0, 0.3) * 0.75); C(cam, t / d, [0.4, 4.9, -17], [0.8, 4.8, -15], [1.6, 4.2, -4], [1.6, 4.4, -4], 30); }; },
  // 3 — You live on the floating island of Highwind.
  //   Blocking: (a) scale shot — the whole island hanging in the golden sky over the cloud sea: the rocky root, the waterfall, the windmill turning, the mail balloon, far islands; (b) down in the village: neighbours stroll, YOU cross the foreground with a parcel under each arm.
  //   Camera: (a) far low wide from the south-west rising, lens 22, horizon low; (b) low crane from the north looking south, lens 22.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'happy', [-12, 0, -9], 90); const p1 = parcel78(S, 1.1), p2 = parcel78(S, 0.9); const B = moor(S); const W0 = [[-10, 12, 80, 1], [8, 22, -90, 2], [-16, 20, 60, 3], [12, 8, -100, 4], [-2, 30, 200, 6], [20, 24, 0, 7]]; const Wk = W0.map(([x, z, ry, i]) => folk(S, i, 'happy', [x, 0, z], ry));
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.U(t); B.U(t); Wk.forEach((w, i) => { const [x, z, ry] = W0[i]; place(w, x + Math.sin(ry * D) * t * 1.9, 0, z + Math.cos(ry * D) * t * 1.9); w.pose(walk(t + i, 0.9, 22)); });
      place(Y, -12 + t * 2.0, 0, -9); Y.pose(ps(walk(t, 1.0, 24), { rFwd: 50, lFwd: 50 })); inHand(p1, Y, 0.3, 'R'); inHand(p2, Y, 0.3, 'L');
      if (k === 0) C(cam, q, [-112, 4, 104], [-100, 13, 94], [0, -6, 12], [0, -3, 12], 22); else C(cam, q, [-18, 3.4, -24], [-15, 7.5, -22], [2, 10, 16], [2, 11, 16], 22); }; },
  // 4 — You're no sky knight, you just deliver the mail.
  //   Blocking: (a) SIR GUST the sky knight strikes a pose on the green, cape flying, while two neighbours clap; (b) close: YOU by the mail cart hold a letter up, hopeful … nobody comes; your grin goes flat.
  //   Camera: (a) low from the north looking up at him, lens 26; (b) front medium, lens 32, slow push.
  (S, cam) => { const E = world(S, cam, BACK); const KN = mk(S, KNIGHT, 'gust', 'cocky', [2, 0, 20], 180, 1.12); const A1 = folk(S, 2, 'delighted', [-1.5, 0, 12.8], 14), A2 = folk(S, 5, 'awe', [6.2, 0, 12.4], -16); const Y = you(S, 'eager', [4.4, 0, -3.4], 200); const L = parcel78(S, 1.2, 1); const B = moor(S); const st = burst44(S, 24, 0xfff0a0); E.key(2, 7, 12, 1.0); E.key(3, 6, -12, 0.9, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.46]); E.U(t); B.U(t); const tb = d * 0.46; KN.pose(ps(idle(t), hp([[0, { rUp: 20, lUp: 20 }], [0.3, { rUp: 150, lUp: 40, lFwd: -10, lean: -6, nod: -10 }]], t))); face(KN, t, [[0, 'cocky'], [0.5, 'cheese']]); st(t, [2, 9.6, 19], 0.3, { speed: 7, size: 1.0, life: 0.6 });
      [A1, A2].forEach((a, i) => a.pose(ps(idle(t, 1, i + 2), { rFwd: 70, lFwd: 70, rUp: -18 + Math.sin(t * 13 + i) * 14, lUp: -18 + Math.sin(t * 13 + i) * 14, nod: -10 })));
      Y.pose(ps(idle(t), hp([[tb, { rUp: 150, rFwd: 10 }], [tb + 0.8, { rUp: 150, rFwd: 10 }], [tb + 1.15, { rUp: 50, rFwd: 40, nod: 8 }]], t), { rUp: Math.sin(t * 9) * 5 * (t < tb + 0.8 ? 1 : 0) })); face(Y, t, [[0, 'eager'], [tb + 0.75, 'flat']]); inHand(L, Y, 0.1, 'R'); L.rotation.set(0, 200 * D, 0);
      if (k === 0) C(cam, q, [4.2, 2.2, 4.5], [3.8, 2.4, 6], [2, 5.6, 20], [2, 5.8, 20], 26); else faceCam(cam, q, hd(Y), 200, { dist: 8.4, lens: 32, side: 0.5, push: 0.9, look: -0.1, up: 0.3 }); }; },
  // 5 — Then one evening, the clouds start to shake,
  //   Blocking: (a) over your shoulder (back to us) the cloud sea beyond the north rim heaves and throws up three great plumes; the island trembles; (b) close: you spin round toward us, alarmed.
  //   Camera: (a) low behind you looking north past the pier, lens 24, rumble; (b) close-up, lens 32, rumble.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'happy', [-1, 0, -12], -170); const K = kid(S); const Pl = plumes(S, [[-50, -62, -150], [46, -60, -170], [-2, -58, -120]]); E.key(1.5, 5, -6, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.56]); const ti = 0.4, tb = d * 0.56; E.U(t); K.U(t); Pl(t, ti);
      Y.pose(ps(idle(t), k === 0 ? { nod: -6, rUp: 16 } : hp([[tb, { nod: 10 }], [tb + 0.4, { nod: -6, lean: -6, rUp: 24, lUp: 20 }]], t), trem(t, t > ti ? 1 : 0))); face(Y, t, [[0, 'happy'], [ti + 0.2, 'ooh'], [tb, 'suspicious'], [tb + 0.5, 'gasp']]); if (k) Y.root.rotation.y = lerp(-170, 14, sm(t, tb - 0.1, tb + 0.3)) * D;
      if (k === 0) C(cam, q, [1.6, 5.4, -2.4], [1.2, 5.8, -4], [-2.4, -4, -70], [-2.4, -2, -70], 24); else faceCam(cam, q, hd(Y), 14, { dist: 6.6, lens: 32, side: 0.6, push: 0.6, look: -0.2 }); if (t > ti) rumble(cam, t, 0.9); }; },
  // 6 — and a giant sky whale rises out of them.
  //   Blocking: scale shot — the clouds burst and THE WHALE surges up past the rim, bigger than the island's whole north end, against the low sun; his mouth swings open. YOU, tiny, stagger in the foreground corner; Tibby fishes on.
  //   Camera: low from the meadow looking up, lens 20, tilting up with him; shake.
  (S, cam) => { const E = world(S, cam, BACK); const W = whale(S, [0, -60, -68], 0); const Y = you(S, 'gasp', [1.2, 0, -12], 176); const K = kid(S); const B1 = burst44(S, 150, CLOUDC), B2 = burst44(S, 90, 0xffe8d0); const dk = gloom(S); E.key(0, 16, -26, 5.2, 1, 0xffe0c0, 140);
    return (t, d) => { E.U(t); K.U(t); const e = sm(t, 0.1, 1.25); W.at(0, 17 - 82 * (1 - e) * (1 - e), -68); W.U(t, wsp([[0, { ...WP.calm, pitch: -24 }], [1.0, { ...WP.calm, pitch: -8 }], [1.35, WP.hungry], [1.75, WP.roar]], t));
      B1(t, [0, -4, -52], 0.1, { speed: 46, size: 4.6, life: 2.0, up: 34, grav: 30 }); B2(t, [0, 0, -46], 0.3, { speed: 30, size: 3.4, life: 1.6, up: 38, grav: 36 }); dk(t, W, e);
      Y.pose(ps(idle(t), hp([[0.1, { lean: 0 }], [0.5, { lean: -16, rUp: 60, lUp: 50, nod: -24 }]], t), trem(t, 1))); place(Y, 1.2, 0, -12 + sm(t, 0.3, 1.2) * 1.6);
      C(cam, t / d, [-5.6, 1.5, 5], [-4.8, 1.5, 2.4], [0.4, 6, -30], [0.4, 15, -44], 20); rumble(cam, t, 1.0); }; },
  // 7 — He's hungry, and he swallows islands whole.
  //   Blocking: (a) close on the whale's face: brows down, the great mouth opening on its square teeth; (b) far off he cruises up to a little floating island — cottage, trees and all — and swallows it in one gulp.
  //   Camera: (a) 3/4 low on the head, lens 30, push; (b) wide from our rim looking north-east, lens 20, tracking him.
  (S, cam) => { const E = world(S, cam, SIDE); const W = whale(S, [0, 16, -66], 0); const I = miniIsle78(S, 3.4, 0); const cr = burst44(S, 40, CLOUDC); E.key(8, 20, -26, 4.2, 1, 0xffe0c0, 120);
    return (t, d) => { const [k, q] = seg(t, d, [0.44]); E.U(t); const tb = d * 0.44;
      if (k === 0) { W.at(0, 16, -66 + t * 1.6, 0); W.U(t, wsp([[0, WP.mad], [0.8, { ...WP.hungry, jaw: 0.6 }]], t)); I.visible = false; const h = W.headPos(); C(cam, q, [h.x + 12, h.y - 7, h.z + 24], [h.x + 9.6, h.y - 6, h.z + 20.5], [h.x, h.y - 2, h.z + 2], [h.x, h.y - 2, h.z + 2], 30); }
      else { const u = sm(t, tb, d - 0.1); const gt = tb + (d - tb) * 0.66; W.at(lerp(-30, 34, u), 26, -170, 90); W.U(t, whp([[tb, { ...WP.hungry, jaw: 0.9 }], [gt - 0.12, { ...WP.roar, pitch: 0 }], [gt + 0.1, WP.gulp], [d, { ...WP.gulp, lid: 1, brow: -0.6 }]], t)); I.visible = t < gt; I.position.set(46, 27 + Math.sin(t * 2) * 0.6, -170); cr(t, [46, 26, -170], gt, { speed: 14, size: 3, life: 0.7 });
        C(cam, q, [22, 9, -44], [25, 10, -47], [30, 24, -170], [36, 24, -170], 20); } }; },
  // 8 — And little Tibby is fishing off the edge, right in his way.
  //   Blocking: (a) little Tibby on the end of the pier, rod out over the clouds, humming, her back to the danger; (b) close: her happy face — a tiny cloud bobs up on her hook, a shadow falls across her and she doesn't notice; (c) scale shot: tiny Tibby and the pier under the towering whale.
  //   Camera: (a) low 3/4 front from the east, lens 28; (b) close-up, lens 36; (c) very low wide from the meadow, lens 20, tilt up.
  (S, cam) => { const E = world(S, cam, SIDE); const W = whale(S, [-3, 17, -78], 0); const K = kid(S); const dk = gloom(S); E.key(-3, 5, -34, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.36, 0.7]); E.U(t); W.at(-3, 17, -80 + sm(t, 0, d) * 9); W.U(t, wsp([[0, WP.calm], [d * 0.5, WP.hungry], [d, { ...WP.hungry, jaw: 0.8, pitch: 8 }]], t)); dk(t, W);
      K.U(t, k === 1 ? { nod: -6, turn: 24 } : { turn: 10 }); face(K.P, t, [[0, 'happy'], [d * 0.5, 'cheerful'], [d * 0.62, 'happy']]); E.key(-3, 5, -34, k === 1 ? lerp(0.9, 0.35, q) : 0.9);
      if (k === 0) C(cam, q, [0.6, 2.4, -32.4], [-0.4, 2.6, -33], [-8.6, 2.9, -37], [-8.6, 3.0, -37], 28); else if (k === 1) { const h = hd(K.P); C(cam, q, [h[0] + 6.2, h[1] + 0.7, h[2] + 2.4], [h[0] + 5.4, h[1] + 0.6, h[2] + 2.1], [h[0], h[1] - 0.1, h[2]], [h[0], h[1] - 0.1, h[2]], 36); }
      else C(cam, q, [-5, 1.0, -12], [-5.4, 1.0, -13.6], [-7.4, 6, -40], [-6.6, 12, -50], 20); }; },
  // 9 — So, what do you do?
  //   Blocking: close-up of YOU: you look toward Tibby, then up at the whale, and set your jaw. Camera: front close-up push, lens 36.
  (S, cam) => { const E = world(S, cam, BACK); const Y = you(S, 'worried', HERO, 180); const B = moor(S); E.key(1, 6, -12, 0.8);
    return (t, d) => { E.U(t); B.U(t); Y.pose(ps(idle(t), sp([[0, { turn: 36, nod: 8 }], [d * 0.45, { turn: 36, nod: 8 }], [d * 0.7, { turn: 0, nod: -20 }]], t))); face(Y, t, [[0, 'worried'], [d * 0.7, 'determined']]); faceCam(cam, t / d, hd(Y), 180, { dist: 9.4, lens: 36, side: 0.5, push: 0.9, look: 0.35, up: 0.4 }); }; },
  // 10 — Option A: throw the mail at him.  (card + dots own the top 30 %: action in the lower two thirds)
  //   Blocking: YOU grab a parcel off the mail cart, wind up like a pitcher and let fly — it spins up and out of frame toward the whale. Camera: low front 3/4 from the north, lens 26.
  (S, cam) => { const E = world(S, cam, BACK); const Y = you(S, 'determined', [4.4, 0, -3.4], 180); const Pc = parcel78(S, 1.3); const B = moor(S); E.key(3, 5, -12, 0.9);
    return (t, d) => { E.U(t); B.U(t); const tr = 1.25; Y.pose(ps(idle(t), throwP(t, tr))); face(Y, t, [[0, 'determined'], [tr - 0.3, 'yell'], [tr + 0.5, 'eager']]); if (t < tr) inHand(Pc, Y, 0.3); else fly(Pc, [3.4, 6.4, -5], [-1, 13, -22], clamp01((t - tr) / 0.75), 3);
      C(cam, t / d, [1.0, 2.0, -17], [1.6, 2.2, -15.6], [4.4, 5.9, -3.4], [4.4, 6.1, -3.4], 26); }; },
  // 11 — Option B: run and grab Tibby.
  //   Blocking: seen from out over the clouds: little Tibby in the foreground on the pier end (fishing), YOU sprint down the path and onto the planks straight toward her, arms out. Camera: low off the pier's north-east corner, drifting back, lens 26.
  (S, cam) => { const E = world(S, cam, BACK); const Y = you(S, 'yell', [-3, 0, -12], 200); const K = kid(S); E.key(-4, 5, -42, 1.0);
    return (t, d) => { E.U(t); K.U(t); const u = sm(t, 0, d * 0.96); const a = [-3.4, -12], b = [-8.8, -31]; place(Y, lerp(a[0], b[0], u), u > 0.78 ? 0.5 : 0, lerp(a[1], b[1], u), 196); Y.pose(ps(u < 0.94 ? run(t, 1.9, 46) : idle(t), { rFwd: 40 + u * 40, lFwd: 40 + u * 40, lean: 10 })); face(Y, t, [[0, 'yell'], [d * 0.7, 'determined']]);
      C(cam, t / d, [-4.6, 3.3, -46.6], [-4.0, 3.5, -48], [-9, 2.6, -34], [-9, 2.8, -33], 26); }; },
  // 12 — Option C: tickle him with a feather.
  //   Blocking: YOU face us holding the giant white quill like a sword, wiggling it with a sly grin, while the whale looms behind you, one brow going up. Camera: low front, lens 24, slow push.
  (S, cam) => { const E = world(S, cam, FRONT); const W = whale(S, [2, 17, -66], 0); const Y = you(S, 'nervous', HERO, 0); const F = feather78(S, 1.5); E.key(3, 5, 6, 0.9);
    return (t, d) => { E.U(t); W.U(t, wsp([[0, WP.hungry], [d * 0.5, WP.hungry], [d * 0.75, WP.huh]], t)); Y.pose(ps(idle(t), hp([[0, { rFwd: 40 }], [0.4, { rFwd: 84, rUp: 16 }]], t), { rUp: Math.sin(t * 12) * 9 * sm(t, 0.4, 0.7) })); face(Y, t, [[0, 'nervous'], [0.5, 'sly'], [d * 0.7, 'mischief']]);
      featherIn(F, Y, Math.sin(t * 12) * 14, 1.15 + Math.sin(t * 12 + 1) * 0.12); C(cam, t / d, [2.4, 2.2, 8.4], [2.0, 2.4, 6.8], [0.7, 6.6, -12], [0.7, 6.8, -12], 24); }; },
  // 13 — Option D: hide in the mail balloon.
  //   Blocking: YOU sprint across the meadow, arms flailing, and vault into the basket of the moored mail balloon — a beat, then two wide eyes rise over the rim. Camera: low from the south-west, the whale far behind, lens 26.
  (S, cam) => { const E = world(S, cam, SIDE); const W = whale(S, [60, 17, -110], 0); const B = moor(S); const Y = you(S, 'terror', [7, 0, -3], 120); E.key(12, 5, 2, 0.9);
    return (t, d) => { E.U(t); B.U(t); W.U(t, WP.hungry); const t1 = 0.95, t2 = 1.5, t3 = 1.75; const a = [7, -3], b = [BAL[0] - 3.9, BAL[2] + 1.4]; if (t < t1) { place(Y, lerp(a[0], b[0], t / t1), 0, lerp(a[1], b[1], t / t1), 112); Y.pose(flee(t)); }
      else if (t < t2) { const u = (t - t1) / (t2 - t1); place(Y, lerp(b[0], BAL[0], u), Math.sin(u * Math.PI) * 5.4 + u * 0.3 + (u > 0.75 ? -(u - 0.75) * 9 : 0), lerp(b[1], BAL[2], u), 112 + u * 140); Y.pose({ rUp: 150, lUp: 150, rLeg: 60, lLeg: 30, lean: 20 }); }
      else Y.pose(ps(inBasket(Y, B, sm(t, t3, t3 + 0.3), 240), { nod: 4 })); face(Y, t, [[0, 'terror'], [t2, 'scared'], [t3, 'bugeyes']]); B.g.rotation.z = Math.sin((t - t2) * 22) * 0.05 * Math.exp(-Math.max(0, t - t2) * 5) * (t > t2 ? 1 : 0);
      C(cam, t / d, [4.2, 2.6, -17.4], [5.4, 2.8, -16.2], [17.6, 4.6, -9], [17.8, 5.0, -9], 26); }; },
  // 14 — Pick one! You have five seconds.  (+5.3 s countdown: grid 0.19–0.43 and ring 0.48–0.62 over the frame, so YOU stay in the bottom third)
  //   Blocking: YOU stand on the meadow facing us, looking toward the mail cart / the pier / the quill / the balloon, deciding; behind you the whale hangs over the rim, mouth working; Tibby fishes on.
  //   Camera: very slow orbit + push from a high-ish angle so you sit low in frame, lens 26.
  (S, cam) => { const E = world(S, cam, SIDE); const W = whale(S, [2, 17, -66], 0); const Y = you(S, 'thinking', [3, 0, 2], 0); const K = kid(S); const dk = gloom(S); E.key(3, 7, 10, 1.1); E.key(2, 16, -24, 3.4, 1, 0xffe0c0, 120);
    return (t, d) => { E.U(t); W.U(t, WP.hungry, { jaw: 0.45 + Math.sin(t * 1.4) * 0.2, yaw: Math.sin(t * 0.6) * 6, pitch: 6 + Math.sin(t * 0.5) * 3, brow: t > d * 0.5 ? 1 : 0.7 }); dk(t, W); K.U(t);
      Y.pose(ps(idle(t), { turn: Math.sin(t * 1.3) * 36, nod: -4 + (Math.sin(t * 0.65) > 0.8 ? 14 : 0) }, t > d * 0.75 ? { rFwd: 20, rUp: 20 } : {})); face(Y, t, [[0, 'thinking'], [d * 0.35, 'suspicious'], [d * 0.7, 'determined']]);
      C(cam, t / d, [6.5, 10.5, 19], [5, 9.8, 17], [3, 8.0, -10], [3, 8.4, -12], 26); }; },
];
