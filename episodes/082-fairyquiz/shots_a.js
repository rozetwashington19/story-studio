// Episode 082 (quiz: What Fairy Would You Be?) — the loop shot (lines 1 + 44) and lines 2–14: hook, setup, the four option cards, PICK ONE.
import * as THREE from 'three';
import { idle, walk, run, D, seg, pinky, orb44, burst44, dust44, aura44, glow44, acorn82, bucket82, ladybug82, dewdrop82, stick82, spear82, hut82, bees82, SIT, HUDDLE } from '../../engine/kit.js';
import { you, pim, folk, mk, GUARD, toad, TP, tsp, thp, wv, hop, hops, lick, PS, ps, ramp, sm, lerp, lv, lp, place, faceCam, hd, hp, sp, shake, rumble, face, clamp01, C, V, allow, world, FRONT, BACK, SIDE, HERO, TD, PIMP, WORK, ACORNS, HIVE, SHROOM, POST, OC, trem, flee, inHand, v3a } from './common.js';

export const DARK = 0x24340f;
// four option orbs circling a point
export const orbs = (S) => { const O = OC.map(c => orb44(S, c, 0.3)); return (t, c, r = 2.1, k = 1, sp_ = 2.2) => O.forEach((o, i) => { const a = t * sp_ + i * Math.PI / 2; o.g.position.set(c[0] + Math.cos(a) * r, c[1] + Math.sin(a * 0.5 + i) * 0.5, c[2] + Math.sin(a) * r * 0.55); o.g.scale.setScalar(k); }); };
// wings: everybody's flutter a little
export const fl = (t, ...A) => A.forEach((a, i) => a.flap(t + i * 0.7, 1));
// little Pim chasing her ladybug round and round PIMP: chase(S, face) → { P, L, on, U(t, extra) }
export const chase = (S, f = 'gleeful', c = PIMP, r = 2.6) => { const P = pim(S, f, c, 90); const L = ladybug82(S, 0.8); const K = { P, L, on: true, c, r, w: 1.5 };
  K.U = (t, extra = {}) => { const a = t * K.w; L.position.set(K.c[0] + Math.cos(a) * K.r, 0, K.c[2] + Math.sin(a) * K.r); L.rotation.y = -a; L.userData.legs(t); P.flap(t, 1);
    if (K.on) { const b = a - 1.05; place(P, K.c[0] + Math.cos(b) * K.r, 0, K.c[2] + Math.sin(b) * K.r, -b / D); P.pose(ps(run(t, 1.5, 38), { rFwd: 62, lFwd: 62, nod: 12, lean: 8 }, extra)); } else P.pose(ps(idle(t, 1, 3), extra)); }; return K; };
// something thrown from a → b with a spin (u 0..1)
export const fly = (g, a, b, u, arc = 4, spin = 14) => { g.position.set(lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * arc, lerp(a[2], b[2], u)); g.rotation.set(u * spin, u * spin * 0.6, 0); };
// the wind-up-and-throw arm (tr = release time)
export const throwP = (t, tr) => hp([[0, { rFwd: 30, rUp: 10 }], [tr - 0.38, { rFwd: -50, rUp: 60, lean: -10, bodyTurn: -24, lFwd: 50 }], [tr, { rFwd: 130, rUp: 10, lean: 16, bodyTurn: 22, lFwd: -20 }], [tr + 0.5, { rFwd: 70, rUp: 6, lean: 6 }]], t);
// a stick held in a hand, pointing along `heading` (deg) and tipped up by `pitch` (rad)
export const stickIn = (F, A, heading, pitch = 0.3, side = 'R') => { const p = pinky(A, side); F.position.copy(p); F.rotation.set(0, 0, 0); F.rotation.order = 'YXZ'; F.rotation.y = heading * D; F.rotation.x = -pitch; };
// the toad's dark motes
export const gloom = (S) => { const a = aura44(S, 50, DARK); return (t, W, k = 0.8) => a(t, wv(W, 'headPos'), k, 12, 10, 1.0); };
// YOU ducked under the green mushroom (sitting huddled beside the stem, facing south-west)
export const HIDE = [14.5, -1.45, -10.6], HRY = -45;
export const YAC = [11.5, 0, -5.5], YRA = 194;    // where YOU throw the acorn from, facing the toad
export const YHV = [-10.6, 0, -3.4], YRH = 223;   // where YOU poke the hive from

// LOOP — the opening frame and the frame the video ends on. u = seconds relative to the cut (line 1 plays u 0 → +3, line 44 plays u −d → 0).
//   Blocking: backlit, the sun low behind THE TOAD, who squats in the north of the clearing with his mouth wide open; YOU in the foreground (3/4 back, trembling) look up at him, then turn your head toward us.
//   Little Pim keeps chasing her ladybug right under his chin, not a care in the world. Camera: low slow crane-in from behind your shoulder, lens 20 — a scale shot against the low sun.
export const LOOP = (u0) => (S, cam) => { const E = world(S, cam, BACK); const W = toad(S, [0, 0, -48], 0); const Y = you(S, 'terror', [1.2, 0, 6.5], 190); const K = chase(S); const dk = gloom(S); E.key(-1, 5, 12, 1.1); E.key(0, 10, -22, 4.6, 1, 0xffe0c0, 130);
  return (t, d) => { const u = u0 === 0 ? t : t - d; E.U(u + 10); W.at(0, 0, -48 + sm(u, -3.4, 3) * 4); W.U(u + 10, tsp([[-3, TP.hungry], [-0.3, TP.hungry], [0.45, TP.roar], [3.2, TP.roar]], u), u > 0.3 ? { jaw: 0.92 + Math.sin(u * 28) * 0.07 } : {});
    const turn = sm(u, -1.6, -0.6); Y.pose(ps(idle(u + 10), { nod: -26, turn: lerp(0, -56, turn), rUp: 14, lUp: 12, lean: -6 }, trem(u, 1))); face(Y, u, [[-9, 'gasp'], [-1.0, 'terror']]); Y.flap(u + 10, 1.6, 22); K.U(u + 10); dk(u + 10, W);
    const p = sm(u, -3.4, 3.2); C(cam, p, [-2.6, 1.3, 18.5], [-1.8, 1.2, 15.6], [0, 8.8, -8], [0.3, 10.6, -16], 20); if (u > 0.3) rumble(cam, u, 0.5); }; };

export const SHOTS_A = [
  // 2 — Your choice decides the power you unlock.
  //   Blocking: YOU alone on the path, the mushroom village glowing behind you; four orbs — red, blue, yellow, green — circle you; you follow them, amazed. Camera: front medium from the north, push-in, lens 30.
  (S, cam) => { const E = world(S, cam, BACK); const Y = you(S, 'ooh', HERO, 180); const O = orbs(S); E.key(1, 6, -14, 0.9);
    return (t, d) => { E.U(t); Y.pose(ps(idle(t), hp([[0, { rFwd: 30 }], [0.35, { rFwd: 72, rUp: 22 }]], t), { turn: Math.sin(t * 2.2) * 26, nod: -6 })); face(Y, t, [[0, 'ooh'], [d * 0.5, 'whoa']]); fl(t, Y);
      O(t + 1, [HERO[0], 6.0, HERO[2]], 2.6, sm(t, 0, 0.3) * 0.75); C(cam, t / d, [0.4, 4.9, -17], [0.8, 4.8, -15], [1.6, 4.2, -4], [1.6, 4.4, -4], 30); }; },
  // 3 — You live in the mushroom village of Dewdrop Hollow.
  //   Blocking: (a) scale shot — the whole clearing from above the south rim: spotted mushroom roofs, the worn paths, giant daisies and grass blades standing round it like a forest, the golden sky; (b) down in the village: fairies stroll, YOU cross the foreground with your bucket.
  //   Camera: (a) high wide from the south sinking, lens 22; (b) low crane from the north looking south at the DEWDROP HOLLOW sign, lens 22.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'happy', [-8, 0, 8], 90); const B = bucket82(S, 1.1); const W0 = [[-6, 15, 80, 1], [8, 19, -90, 2], [-16, 21, 60, 3], [12, 31, -100, 4], [-2, 29, 200, 6], [19, 20, 0, 7]]; const Wk = W0.map(([x, z, ry, i]) => folk(S, i, 'happy', [x, 0, z], ry));
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.U(t); Wk.forEach((w, i) => { const [x, z, ry] = W0[i]; place(w, x + Math.sin(ry * D) * t * 1.9, 0, z + Math.cos(ry * D) * t * 1.9); w.pose(walk(t + i, 0.9, 22)); w.flap(t + i, 0.6); });
      place(Y, -8 + t * 2.0, 0, 8); Y.pose(ps(walk(t, 1.0, 24), { rUp: 8 })); Y.flap(t, 0.8); inHand(B, Y, -2.0, 'R'); B.rotation.z = Math.sin(t * 6) * 0.12;
      if (k === 0) C(cam, q, [4, 74, 86], [4, 62, 78], [0, 0, 2], [0, 0, 6], 22); else C(cam, q, [-10, 3.4, -8], [-8, 6.5, -6], [2, 8, 26], [2, 9, 26], 22); }; },
  // 4 — You're no fairy guard, you just polish the dewdrops.
  //   Blocking: (a) CAPTAIN THISTLE of the fairy guard strikes a pose under the village sign, thorn spear up, wings flared, while two neighbours clap; (b) close: YOU behind the dewdrop bench polish a dewdrop and hold it up, hopeful … nobody looks; your grin goes flat.
  //   Camera: (a) low from the north looking up at him, lens 26; (b) front medium over the row of dewdrops, lens 32, slow push.
  (S, cam) => { const E = world(S, cam, BACK); const KN = mk(S, GUARD, 'thistle', 'cocky', [2, 0, 17], 180, 1.12); const SPR = spear82(S); const A1 = folk(S, 2, 'delighted', [-2.2, 0, 10.8], 14), A2 = folk(S, 5, 'awe', [6.4, 0, 10.4], -16); const Y = you(S, 'eager', [10.4, 0, -2.8], 0); const Dw = dewdrop82(S, 0.5); const st = burst44(S, 24, 0xfff0a0); E.key(2, 7, 10, 1.0); E.key(10, 6, 6, 0.9, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.46]); E.U(t); const tb = d * 0.46; KN.pose(ps(idle(t), hp([[0, { rUp: 20, lUp: 20 }], [0.3, { rUp: 150, lUp: 40, lFwd: -10, lean: -6, nod: -10 }]], t))); face(KN, t, [[0, 'cocky'], [0.5, 'cheese']]); KN.flap(t, 1.6, 14); const hnd = pinky(KN, 'R'); SPR.position.set(hnd.x, hnd.y - 3.2, hnd.z); st(t, [2, 12.6, 16.6], 0.3, { speed: 7, size: 1.0, life: 0.6 });
      [A1, A2].forEach((a, i) => { a.pose(ps(idle(t, 1, i + 2), { rFwd: 70, lFwd: 70, rUp: -18 + Math.sin(t * 13 + i) * 14, lUp: -18 + Math.sin(t * 13 + i) * 14, nod: -10 })); a.flap(t + i, 1); });
      Y.pose(ps(idle(t), hp([[0, { rFwd: 64, lFwd: 64, rUp: -12, lUp: -12, nod: 14 }], [tb + 0.2, { rFwd: 64, lFwd: 64, rUp: -12, lUp: -12, nod: 14 }], [tb + 0.55, { rUp: 150, rFwd: 10, nod: -4 }], [tb + 1.05, { rUp: 150, rFwd: 10 }], [tb + 1.4, { rUp: 50, rFwd: 40, nod: 8 }]], t), { lFwd: t < tb + 0.3 ? Math.sin(t * 16) * 8 : 0, rUp: Math.sin(t * 9) * 4 })); face(Y, t, [[0, 'happy'], [tb + 0.5, 'eager'], [tb + 1.15, 'flat']]); fl(t, Y); inHand(Dw, Y, 0.1, 'R');
      if (k === 0) C(cam, q, [4.2, 2.2, 2.0], [3.8, 2.4, 3.6], [2, 6.2, 17], [2, 6.4, 17], 26); else faceCam(cam, q, hd(Y), 0, { dist: 8.6, lens: 32, side: 0.5, push: 0.9, look: -0.1, up: 0.5 }); }; },
  // 5 — Then one evening, the grass starts to shake,
  //   Blocking: (a) over your shoulder (back to us) the wall of giant grass in the north thrashes, dust bursts out of its foot and two gold eyes light up inside it; the ground trembles; (b) close: you spin round toward us, alarmed.
  //   Camera: (a) low behind you looking north, lens 24, rumble; (b) close-up, lens 32, rumble.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'happy', [1, 0, -10], -170); const K = chase(S); const Pl = [[-26, 2, -78], [22, 2, -80], [-2, 2, -76]].map(() => burst44(S, 60, 0xe8dcb0)); const eyes = [-1, 1].map(sx => { const g = glow44(0xffd040, 7, 0); g.position.set(sx * 7, 24, -86); S.add(g); return g; }); E.key(1.5, 5, -4, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.56]); const ti = 0.4, tb = d * 0.56; E.U(t); K.U(t); E.shake(sm(t, ti, ti + 0.5)); Pl.forEach((b, i) => b(t, [[-26, 2, -78], [22, 2, -80], [-2, 2, -76]][i], ti + i * 0.25, { speed: 26, size: 6, life: 1.8, up: 16, grav: 14 })); eyes.forEach(g => { g.material.opacity = sm(t, tb - 0.55, tb - 0.25) * 0.9; });
      Y.pose(ps(idle(t), k === 0 ? { nod: -6, rUp: 16 } : hp([[tb, { nod: 10 }], [tb + 0.4, { nod: -6, lean: -6, rUp: 24, lUp: 20 }]], t), trem(t, t > ti ? 1 : 0))); face(Y, t, [[0, 'happy'], [ti + 0.2, 'ooh'], [tb, 'suspicious'], [tb + 0.5, 'gasp']]); fl(t, Y); if (k) Y.root.rotation.y = lerp(-170, 14, sm(t, tb - 0.1, tb + 0.3)) * D;
      if (k === 0) C(cam, q, [3.6, 5.4, -0.4], [3.2, 5.8, -2], [0, 12, -80], [0, 15, -80], 24); else faceCam(cam, q, hd(Y), 14, { dist: 6.6, lens: 32, side: 0.6, push: 0.6, look: -0.2 }); if (t > ti) rumble(cam, t, 0.9); }; },
  // 6 — and a giant toad hops out of it.
  //   Blocking: scale shot — THE TOAD bursts out of the grass wall in one enormous hop and slams down in the north of the clearing, against the low sun; dust rolls out from under him. YOU, tiny, stagger in the foreground corner; Pim chases on.
  //   Camera: low from the path looking up, lens 20, tilting with him; shake on the landing.
  (S, cam) => { const E = world(S, cam, BACK); const W = toad(S, [0, 0, -108], 0); const Y = you(S, 'gasp', [1.2, 0, -8], 176); const K = chase(S); const B1 = burst44(S, 120, 0xe8dcb0), Dn = dust44(S, 40, 0xd8c8a0); const dk = gloom(S); E.key(0, 12, -24, 5.2, 1, 0xffe0c0, 140); E.shake(0.6);
    return (t, d) => { E.U(t); K.U(t); const tl = 1.15; const hpz = hop(W, t, 0.15, 1.0, [0, -108], [0, -52], 30); W.U(t, tsp([[0, { ...TP.calm }], [1.0, TP.hungry], [1.45, TP.roar]], t), hpz);
      B1(t, [0, 12, -78], 0.15, { speed: 40, size: 5, life: 1.6, up: 20, grav: 24 }); Dn(t, [0, 0.5, -44], tl, 30, 1.2); dk(t, W, sm(t, 0.6, 1.2));
      const j = t > tl ? Math.exp(-(t - tl) * 5) * Math.abs(Math.sin((t - tl) * 12)) * 1.1 : 0; Y.pose(ps(idle(t), hp([[0.1, { lean: 0 }], [0.5, { lean: -16, rUp: 60, lUp: 50, nod: -24 }]], t), trem(t, 1))); place(Y, 1.2, j, -8 + sm(t, 0.3, 1.2) * 1.6); fl(t, Y);
      C(cam, t / d, [-5.6, 1.5, 8], [-4.8, 1.5, 5.4], [0.4, 13, -34], [0.4, 12, -40], 20); rumble(cam, t, 0.5); shake(cam, t, tl, 2.2); }; },
  // 7 — He's hungry, and he eats villages for dinner.
  //   Blocking: (a) close on the toad's face: brows down, the great mouth opening, the throat pumping; (b) wide: his tongue shoots out at a little mushroom hut, slaps onto its roof and reels the whole house into his mouth — gulp, and a happy blink.
  //   Camera: (a) 3/4 low on the head, lens 30, push; (b) wide from the south-east, lens 22.
  (S, cam) => { const E = world(S, cam, SIDE); const W = toad(S, TD, 0); const Hu = hut82(S, 0.45); const HP = [-16, 0, -28]; Hu.position.set(...HP); const cr = burst44(S, 40, 0xfff0d0); E.key(8, 14, -20, 4.2, 1, 0xffe0c0, 120);
    return (t, d) => { const [k, q] = seg(t, d, [0.42]); E.U(t); const tb = d * 0.42;
      if (k === 0) { W.U(t, tsp([[0, TP.mad], [0.7, { ...TP.hungry, jaw: 0.6 }]], t)); const h = W.headPos(); C(cam, q, [h.x - 14, h.y - 9, h.z + 26], [h.x - 11.5, h.y - 8, h.z + 22.5], [h.x, h.y - 3, h.z + 4], [h.x, h.y - 3, h.z + 4], 30); }
      else { const t1 = tb + 0.3, t2 = t1 + 0.14, t3 = t2 + 0.2, t4 = t3 + 0.3; const top = [HP[0], 6, HP[2]]; const m = wv(W, 'mouth'); const back = sm(t, t3, t4); const tip = t < t3 ? top : lv(top, m, back); lick(W, tip, t < t2 ? ramp(t, t1, t2) : t < t4 ? 1 : 0, 1.5);
        if (t >= t3) { Hu.position.set(tip[0], tip[1] - 6 * (1 - back * 0.7), tip[2]); Hu.scale.setScalar(0.45 * (1 - back * 0.55)); Hu.rotation.z = back * 1.4; } Hu.visible = t < t4; cr(t, m, t4, { speed: 10, size: 1.6, life: 0.5 });
        W.U(t, thp([[tb, { ...TP.hungry, jaw: 0.25, yaw: 0 }], [t1, { ...TP.wide, yaw: -14 }], [t4 - 0.05, { ...TP.wide, yaw: -14 }], [t4 + 0.12, { ...TP.gulp, yaw: -8 }], [d, { ...TP.gulp, lid: 1, brow: -0.6, throat: 0.3 }]], t));
        C(cam, q, [10, 5, -8], [9, 6, -10], [-8, 8, -34], [-7, 9, -36], 22); } }; },
  // 8 — And little Pim is chasing a ladybug, right in his way.
  //   Blocking: (a) little Pim runs round and round after a ladybug, giggling, her back to the danger; (b) close: her happy face — a shadow falls across her and she doesn't notice; (c) scale shot: tiny Pim and her ladybug under the towering toad.
  //   Camera: (a) low 3/4 front from the south-east, lens 28; (b) close-up riding with her, lens 36; (c) very low wide from the path, lens 20, tilt up.
  (S, cam) => { const E = world(S, cam, SIDE); const W = toad(S, [0, 0, -57], 0); const K = chase(S); const dk = gloom(S); E.key(-3, 5, -18, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.36, 0.7]); E.U(t); W.at(0, 0, -57 + sm(t, 0, d) * 5); W.U(t, tsp([[0, TP.calm], [d * 0.5, TP.hungry], [d, { ...TP.hungry, jaw: 0.7, pitch: 6 }]], t), { ly: -0.8 }); dk(t, W);
      K.U(t); face(K.P, t, [[0, 'gleeful'], [d * 0.5, 'cheerful'], [d * 0.62, 'gleeful']]); E.key(-3, 5, -18, k === 1 ? lerp(0.9, 0.3, q) : 0.9);
      if (k === 0) C(cam, q, [2.5, 2.0, -16], [1.5, 2.2, -17], [-5, 1.9, -24], [-5, 2.0, -24], 28); else if (k === 1) { const h = hd(K.P); C(cam, q, [h[0] + 4.6, h[1] + 0.6, h[2] + 4.2], [h[0] + 4.0, h[1] + 0.5, h[2] + 3.8], [h[0], h[1] - 0.1, h[2]], [h[0], h[1] - 0.1, h[2]], 36); }
      else C(cam, q, [-3, 1.0, -8], [-3.4, 1.0, -9.6], [-5, 6, -30], [-4, 12, -44], 20); }; },
  // 9 — So, what do you do?
  //   Blocking: close-up of YOU: you look toward Pim, then up at the toad, and set your jaw. Camera: front close-up push, lens 36.
  (S, cam) => { const E = world(S, cam, BACK); const Y = you(S, 'worried', HERO, 180); E.key(1, 6, -12, 0.8);
    return (t, d) => { E.U(t); Y.pose(ps(idle(t), sp([[0, { turn: 36, nod: 8 }], [d * 0.45, { turn: 36, nod: 8 }], [d * 0.7, { turn: 0, nod: -20 }]], t))); face(Y, t, [[0, 'worried'], [d * 0.7, 'determined']]); fl(t, Y); faceCam(cam, t / d, hd(Y), 180, { dist: 9.4, lens: 36, side: 0.5, push: 0.9, look: 0.35, up: 0.4 }); }; },
  // 10 — Option A: throw an acorn at him.  (card + dots own the top 30 %: action in the lower two thirds)
  //   Blocking: YOU by the acorn heap heft an acorn as big as your head, wind up like a pitcher and let fly — it spins up and out of frame toward the toad. Camera: low front 3/4 from the north, lens 26.
  (S, cam) => { const E = world(S, cam, BACK); const Y = you(S, 'determined', YAC, YRA); const Ac = acorn82(S, 1.25); E.key(8.5, 4.5, -11.5, 1.9);
    return (t, d) => { E.U(t); const tr = 1.3; Y.pose(ps(idle(t), throwP(t, tr))); face(Y, t, [[0, 'determined'], [tr - 0.3, 'yell'], [tr + 0.5, 'eager']]); fl(t, Y); if (t < tr) { inHand(Ac, Y, 0.4); Ac.rotation.set(0, 0, 0); } else fly(Ac, [10.8, 6.6, -7], [5, 14, -24], clamp01((t - tr) / 0.75), 3);
      C(cam, t / d, [6.5, 2.0, -17.5], [7.1, 2.2, -16.1], [11.5, 6.1, -5.5], [11.5, 6.3, -5.5], 26); }; },
  // 11 — Option B: run and grab Pim.
  //   Blocking: seen from the toad's side: little Pim in the foreground chasing her ladybug in circles, YOU sprint up the path straight toward her, arms out. Camera: low north of her, drifting back, lens 26.
  (S, cam) => { const E = world(S, cam, BACK); const Y = you(S, 'yell', [1, 0, -8], 200); const K = chase(S); E.key(-4, 5, -30, 1.0);
    return (t, d) => { E.U(t); K.U(t); const u = sm(t, 0, d * 0.96); const a = [1, -8], b = [-3.0, -18.6]; place(Y, lerp(a[0], b[0], u), 0, lerp(a[1], b[1], u), 200); Y.pose(ps(u < 0.94 ? run(t, 1.9, 46) : idle(t), { rFwd: 40 + u * 40, lFwd: 40 + u * 40, lean: 10 })); face(Y, t, [[0, 'yell'], [d * 0.7, 'determined']]); Y.flap(t, 1.5, 18);
      C(cam, t / d, [-8, 3.0, -34], [-7.4, 3.2, -35.4], [-4.4, 2.6, -22], [-4.4, 2.8, -21], 26); }; },
  // 12 — Option C: poke the beehive.
  //   Blocking: YOU under the hanging beehive jab it twice with a twig, grinning nervously; it swings, and the first cross bees pop out. Camera: low 3/4 from the north-east, lens 26 (the hive sits under the card).
  (S, cam) => { const E = world(S, cam, BACK); const Y = you(S, 'nervous', YHV, YRH); const F = stick82(S, 7); const Bz = bees82(S, 5); E.key(-15, 4.5, -9, 2.6, 0, 0xffe2c8, 40);
    return (t, d) => { E.U(t); const pk = Math.max(0, Math.sin((t - 0.35) * 7.5)) * (t > 0.35 && t < 1.6 ? 1 : 0); Y.pose(ps(idle(t), { rFwd: 118 + pk * 26, rUp: 8, lean: -4, nod: -22, lUp: 18 })); face(Y, t, [[0, 'nervous'], [0.9, 'sly'], [d * 0.78, 'gasp']]); fl(t, Y);
      stickIn(F, Y, YRH, 1.12 + pk * 0.05); E.hive.rotation.z = Math.sin(t * 9) * 0.16 * sm(t, 0.4, 0.9); Bz(t, [HIVE[0], HIVE[1] - 1.5, HIVE[2] + 0.5], 2.6, t > 1.0);
      C(cam, t / d, [-24.6, 3.0, -18.6], [-23.6, 3.1, -17.4], [-13.6, 8.0, -5], [-13.6, 8.1, -5], 22); }; },
  // 13 — Option D: hide under a mushroom.
  //   Blocking: YOU sprint across the clearing, arms flailing, and dive under the green-spotted mushroom — a beat, then two wide eyes look out from under its cap. Camera: low from the south-west, lens 26.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'terror', [9.5, 0, -6.8], 125); E.key(10, 3, -6, 1.0);
    return (t, d) => { E.U(t); const t1 = 0.95, t2 = 1.45; const a = [9.5, -6.8], b = [12.6, -9.2]; if (t < t1) { place(Y, lerp(a[0], b[0], t / t1), 0, lerp(a[1], b[1], t / t1), 128); Y.pose(flee(t)); Y.flap(t, 1.6, 20); }
      else if (t < t2) { const u = (t - t1) / (t2 - t1); place(Y, lerp(b[0], HIDE[0], u), Math.sin(u * Math.PI) * 1.2 + HIDE[1] * u, lerp(b[1], HIDE[2], u), 128 + u * (HRY + 360 - 128)); Y.pose(lp({ rUp: 120, lUp: 120, lean: 30 }, { ...SIT, ...HUDDLE, nod: 0 }, u)); }
      else { place(Y, ...HIDE, HRY); Y.pose(ps({ ...SIT, rFwd: 55, lFwd: 55, lean: 10, nod: -4 }, trem(t, 1))); } face(Y, t, [[0, 'terror'], [t2, 'scared'], [t2 + 0.3, 'bugeyes']]);
      C(cam, t / d, [5.5, 2.2, -1.2], [6.6, 2.4, -2.4], [15.5, 3.4, -11.5], [15.5, 3.2, -11.5], 26); }; },
  // 14 — Pick one! You have five seconds.  (+5.3 s countdown: grid 0.19–0.43 and ring 0.48–0.62 over the frame, so YOU stay in the bottom third)
  //   Blocking: YOU stand on the path facing us, looking toward the acorns / Pim / the hive / the mushroom, deciding; behind you the toad squats, mouth working; Pim chases on.
  //   Camera: very slow orbit + push from a high-ish angle so you sit low in frame, lens 26.
  (S, cam) => { const E = world(S, cam, SIDE); const W = toad(S, TD, 0); const Y = you(S, 'thinking', [-1, 0, 2], 0); const K = chase(S); const dk = gloom(S); E.key(-1, 7, 10, 1.1); E.key(2, 12, -22, 3.4, 1, 0xffe0c0, 120);
    return (t, d) => { E.U(t); W.U(t, TP.hungry, { jaw: 0.4 + Math.sin(t * 1.4) * 0.2, yaw: Math.sin(t * 0.6) * 5, pitch: 4 + Math.sin(t * 0.5) * 3, brow: t > d * 0.5 ? 1 : 0.7, lx: Math.sin(t * 0.8) * 0.5, ly: -0.6 }); dk(t, W); K.U(t);
      Y.pose(ps(idle(t), { turn: Math.sin(t * 1.3) * 36, nod: -4 + (Math.sin(t * 0.65) > 0.8 ? 14 : 0) }, t > d * 0.75 ? { rFwd: 20, rUp: 20 } : {})); face(Y, t, [[0, 'thinking'], [d * 0.35, 'suspicious'], [d * 0.7, 'determined']]); fl(t, Y);
      C(cam, t / d, [-4.5, 10.5, 19], [-3.2, 9.8, 17], [-1, 7.2, -10], [-1, 7.6, -12], 26); }; },
];
