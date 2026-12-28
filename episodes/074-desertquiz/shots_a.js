// Episode 074 (quiz: What Desert Hero Would You Be?) — the loop shot (lines 1 + 44) and lines 2–14: hook, setup, the four option cards, PICK ONE.
import * as THREE from 'three';
import { idle, walk, run, D, seg, pinky, SIT, orb44, burst44, dust44, aura44, glow44, castle74, bucket74, charm74, slipper74, jar74 } from '../../engine/kit.js';
import { you, sami, folk, guard, mk, CHARMER, cobra, CP, csp, chp, kv, PS, ps, ramp, sm, lerp, lv, lp, place, faceCam, hd, hp, sp, shake, rumble, face, clamp01, C, V, allow, world, FRONT, BACK, SIDE, LOW, HERO, COB, CAS, SAM, SRY, STALL, JAR, GATE, OC, RED, GOLD, trem, flee, inHand, v3a, chicken, groove } from './common.js';

export const SANDC = 0xf2cc94;
// four option orbs circling a point
export const orbs = (S) => { const O = OC.map(c => orb44(S, c, 0.3)); return (t, c, r = 2.1, k = 1, sp_ = 2.2) => O.forEach((o, i) => { const a = t * sp_ + i * Math.PI / 2; o.g.position.set(c[0] + Math.cos(a) * r, c[1] + Math.sin(a * 0.5 + i) * 0.5, c[2] + Math.sin(a) * r * 0.55); o.g.scale.setScalar(k); }); };
// Sami's corner: the sandcastle (0.7 scale so his face shows over it) + his blue bucket; patP(t) = Sami patting the castle
export const CS = 0.7;
export const stage = (S) => { const Cs = castle74(S, CS); Cs.g.position.set(...CAS); const b = bucket74(S); b.position.set(CAS[0] - 2.6, 0, CAS[2] - 1.0); return Cs; };
export const patP = (t, k = 1) => ({ rFwd: 64 + Math.sin(t * 8) * 18 * k, lFwd: 64 + Math.cos(t * 8) * 18 * k, lean: 20, nod: 12 + Math.sin(t * 2.6) * 4 });
// the big jar YOU hide in (jar74 at 1.25: 7.5 tall, mouth r 2.4)
export const JS = 1.25;
export const hjar = (S, at = JAR) => { const J = jar74(S, JS); J.g.position.set(...at); return J; };
// a slipper thrown from a → b with a spin (u 0..1)
export const fly = (g, a, b, u, arc = 4, spin = 14) => { g.position.set(lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * arc, lerp(a[2], b[2], u)); g.rotation.set(u * spin, u * spin * 0.6, 0); };
// the wind-up-and-throw arm (tr = release time)
// little sand kicks under dancing feet
export const kick = (S) => { const b = burst44(S, 16, SANDC); return (t, o, per = 0.57) => b(t % per, o, 0.02, { speed: 3.4, size: 0.5, life: 0.45, up: 3.5, grav: 12 }); };
export const throwP = (t, tr) => hp([[0, { rFwd: 30, rUp: 10 }], [tr - 0.38, { rFwd: -50, rUp: 60, lean: -10, bodyTurn: -24, lFwd: 50 }], [tr, { rFwd: 130, rUp: 10, lean: 16, bodyTurn: 22, lFwd: -20 }], [tr + 0.5, { rFwd: 70, rUp: 6, lean: 6 }]], t);

// LOOP — the opening frame and the frame the video ends on. u = seconds relative to the cut (line 1 plays u 0 → +3, line 44 plays u −d → 0).
//   Blocking: backlit dunes at golden evening, the sun low behind the cobra. THE COBRA (x -10, z -33, 3/4) flares his hood over YOU (foreground, 3/4 back, trembling) and hisses; you look up at him, then turn your head toward us.
//   Little Sami keeps patting his sandcastle between you, not a care in the world. Camera: low slow crane-in from behind your shoulder, lens 20 — a scale shot against the low sun.
export const LOOP = (u0) => (S, cam) => { const E = world(S, cam, BACK); const K = cobra(S, [-10, 0, -33], 24); const Y = you(S, 'terror', [0.8, 0, 9.5], 190); const P = sami(S); stage(S); const dk = aura44(S, 50, 0x3a1a6a); E.key(-1, 5, 15, 1.1); E.key(-6, 22, -8, 3.6, 1, 0xffe0c0, 110);
  return (t, d) => { const u = u0 === 0 ? t : t - d; E.U(u + 10); K.U(u + 10, csp([[-3, CP.loom], [-0.3, CP.loom], [0.5, { ...CP.hiss, lean: 0.42, pitch: 14 }], [3.2, { ...CP.hiss, lean: 0.48, pitch: 16 }]], u), u > 0.3 ? { jaw: 0.9 + Math.sin(u * 30) * 0.08 } : {});
    const turn = sm(u, -1.6, -0.6); Y.pose(ps(idle(u + 10), { nod: -26, turn: lerp(0, -56, turn), rUp: 14, lUp: 12, lean: -6 }, trem(u, 1))); face(Y, u, [[-9, 'gasp'], [-1.0, 'terror']]);
    P.pose(ps(idle(u + 10, 1, 3), patP(u + 10))); dk(u + 10, kv(K, 'headPos'), 0.8, 7, 8, 0.9);
    const p = sm(u, -3.4, 3.2); C(cam, p, [-2.6, 1.3, 21.5], [-1.8, 1.2, 18.6], [-1.6, 8.6, -4], [-2.2, 9.6, -10], 20); if (u > 0.3) rumble(cam, u, 0.5); }; };

export const SHOTS_A = [
  // 2 — Your choice decides the power you unlock.
  //   Blocking: YOU alone on the plaza, the lantern-strung gate of Zahara glowing behind you; four orbs — red, blue, yellow, green — circle you; you follow them, amazed. Camera: front medium from the north, push-in, lens 30.
  (S, cam) => { const E = world(S, cam, BACK); const Y = you(S, 'ooh', HERO, 180); const O = orbs(S); const G1 = guard(S, 0, 'stern', [-8.6, 0, 41], 180), G2 = guard(S, 1, 'stern', [8.6, 0, 41], 180); E.key(1, 6, -3, 0.9);
    return (t, d) => { E.U(t); Y.pose(ps(idle(t), hp([[0, { rFwd: 30 }], [0.35, { rFwd: 72, rUp: 22 }]], t), { turn: Math.sin(t * 2.2) * 26, nod: -6 })); face(Y, t, [[0, 'ooh'], [d * 0.5, 'whoa']]); G1.pose(idle(t, 1, 2)); G2.pose(idle(t, 1, 3));
      O(t + 1, [HERO[0], 6.0, HERO[2]], 2.6, sm(t, 0, 0.3) * 0.75); C(cam, t / d, [0.2, 4.9, -8], [0.6, 4.8, -6], [1.2, 4.2, 8], [1.2, 4.4, 8], 30); }; },
  // 3 — You live in the desert city of Zahara.
  //   Blocking: scale shot — all of Zahara at golden evening: the sandstone wall and gate towers, teal and gold domes, the palace and its minarets against the sky, lantern strings, the bazaar, camels by the oasis. Townsfolk stroll; YOU cross the foreground with a slipper in each hand.
  //   Camera: low wide crane rising from the north-west, lens 20, horizon low so the sky and the domes fill the frame.
  (S, cam) => { const E = world(S, cam, BACK); const Y = you(S, 'happy', [-14, 0, -8], 90); const s1 = slipper74(S, 0xe83a4a, 2), s2 = slipper74(S, 0x3a8ae8, 2); const W0 = [[-12, 22, 80, 1], [6, 30, -90, 2], [-20, 14, 60, 3], [10, 16, -100, 4], [-4, 36, 200, 6], [18, 28, 0, 7], [0, 12, 160, 0]]; const W = W0.map(([x, z, ry, i]) => folk(S, i, 'happy', [x, 0, z], ry));
    return (t, d) => { E.U(t); W.forEach((w, i) => { const [x, z, ry] = W0[i]; place(w, x + Math.sin(ry * D) * t * 1.9, 0, z + Math.cos(ry * D) * t * 1.9); w.pose(walk(t + i, 0.9, 22)); });
      place(Y, -14 + t * 2.0, 0, -8); Y.pose(ps(walk(t, 1.0, 24), { rFwd: 50, lFwd: 50 })); inHand(s1, Y, 0.1, 'R'); inHand(s2, Y, 0.1, 'L'); C(cam, t / d, [-30, 5, -44], [-26, 11, -38], [-2, 15, 40], [-2, 17, 40], 20); }; },
  // 4 — You're no snake charmer, you just sell slippers.
  //   Blocking: (a) the old snake charmer plays to his basket — a tiny green snake rises and sways — while two townsfolk clap; (b) close: YOU behind your slipper stall hold a slipper up, hopeful … nobody comes; your grin goes flat.
  //   Camera: (a) low 3/4 from the south, lens 26; (b) front medium over the counter, lens 32, slow push.
  (S, cam) => { const E = world(S, cam, SIDE); const CH = mk(S, CHARMER, 'charmer', 'happy', [-22, 0, 22], 40); const B = charm74(S); B.g.position.set(-20.5, 0, 24.2); const A1 = folk(S, 2, 'delighted', [-15.2, 0, 25.4], -70), A2 = folk(S, 5, 'awe', [-26.8, 0, 26.6], 112); const Y = you(S, 'eager', [17.6, 0, 14.5], -72); const Sl = slipper74(S, 0xf2c030, 2.2); E.key(8, 6, 18, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.46]); E.U(t); const tb = d * 0.46; CH.pose(ps(idle(t), { rFwd: 112, lFwd: 104, rUp: -10, lUp: -10, bodyTilt: Math.sin(t * 3) * 6, nod: 6 })); B.up(sm(t, 0.05, 0.7), t);
      [A1, A2].forEach((a, i) => a.pose(ps(idle(t, 1, i + 2), { rFwd: 70, lFwd: 70, rUp: -18 + Math.sin(t * 13 + i) * 14, lUp: -18 + Math.sin(t * 13 + i) * 14 })));
      Y.pose(ps(idle(t), hp([[tb, { rUp: 150, rFwd: 10 }], [tb + 0.9, { rUp: 150, rFwd: 10 }], [tb + 1.25, { rUp: 60, rFwd: 40, nod: 8 }]], t), { rUp: Math.sin(t * 9) * 5 * (t < tb + 0.9 ? 1 : 0) })); face(Y, t, [[0, 'eager'], [tb + 0.85, 'flat']]); inHand(Sl, Y, 0.05, 'R');
      if (k === 0) C(cam, q, [-17.4, 3.2, 34], [-17.9, 3.5, 32.4], [-21, 3.0, 23.4], [-21, 3.1, 23.4], 26); else faceCam(cam, q, hd(Y), -72, { dist: 8.4, lens: 32, side: 0.5, push: 0.9, look: -0.1, up: 0.3 }); }; },
  // 5 — Then one evening, the dunes start to shake,
  //   Blocking: (a) over your shoulder (back to us) the far dunes shudder and throw up three plumes of sand; the ground shakes; (b) close: you spin round toward us, alarmed.
  //   Camera: (a) low behind you looking north, lens 24, rumble; (b) close-up, lens 32, rumble.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'happy', [-1, 0, 12], -170); const P = [[-66, 12, -92], [58, 16, -100], [-4, 20, -150]].map(() => dust44(S, 26, SANDC)); const B1 = burst44(S, 90, SANDC); E.key(1.5, 5, 18, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.56]); const ti = 0.45, tb = d * 0.56; E.U(t); [[-66, 12, -92], [58, 16, -100], [-4, 20, -150]].forEach((o, i) => P[i](t, o, ti + i * 0.3, 34, 2.2)); B1(t, [-4, 18, -120], ti + 0.2, { speed: 50, size: 3.4, life: 2.0, up: 22, grav: 26 });
      Y.pose(ps(idle(t), k === 0 ? { nod: -14, rUp: 16 } : hp([[tb, { nod: 10 }], [tb + 0.4, { nod: -6, lean: -6, rUp: 24, lUp: 20 }]], t), trem(t, t > ti ? 1 : 0))); face(Y, t, [[0, 'happy'], [ti + 0.2, 'ooh'], [tb, 'suspicious'], [tb + 0.5, 'gasp']]); if (k) Y.root.rotation.y = lerp(-170, 14, sm(t, tb - 0.1, tb + 0.3)) * D;
      if (k === 0) C(cam, q, [0.6, 4.3, 21], [0.3, 4.5, 19.4], [-2.4, 8, -50], [-2.4, 9, -50], 24); else faceCam(cam, q, hd(Y), 14, { dist: 6.6, lens: 32, side: 0.6, push: 0.6, look: -0.2 }); if (t > ti) rumble(cam, t, 0.9); }; },
  // 6 — and a giant cobra rises out of the sand.
  //   Blocking: scale shot — the sand erupts and THE COBRA surges up out of it, taller than the gate towers, against the low sun; his hood snaps open and he hisses. YOU, tiny, stagger in the foreground corner.
  //   Camera: low from the plaza looking up, lens 20, tilting up with him; shake.
  (S, cam) => { const E = world(S, cam, BACK); const K = cobra(S, [0, -34, -36], 0); const Y = you(S, 'gasp', [1.2, 0, -5], 176); const B1 = burst44(S, 150, SANDC), B2 = burst44(S, 90, 0xffe8b8), D1 = dust44(S, 30, SANDC); const dk = aura44(S, 50, 0x3a1a6a); E.key(0, 18, -14, 4.2, 1, 0xffe0c0, 130);
    return (t, d) => { E.U(t); const e = sm(t, 0.12, 1.2); K.at(0, -34 * (1 - e) * (1 - e), -36); K.U(t, csp([[0, { ...CP.stand, hood: 0, jaw: 0.05 }], [1.05, { ...CP.stand, hood: 0, jaw: 0.1 }], [1.35, { ...CP.stand, hood: 1 }], [1.7, { ...CP.hiss, lean: 0.25 }]], t));
      B1(t, [0, 1, -36], 0.12, { speed: 44, size: 3.0, life: 2.0, up: 30, grav: 34 }); B2(t, [0, 2, -34], 0.3, { speed: 30, size: 2.2, life: 1.6, up: 36, grav: 40 }); D1(t, [0, 0, -34], 0.15, 40, 2.1); dk(t, kv(K, 'headPos'), e, 7, 8, 0.9);
      Y.pose(ps(idle(t), hp([[0.1, { lean: 0 }], [0.5, { lean: -16, rUp: 60, lUp: 50, nod: -24 }]], t), trem(t, 1))); place(Y, 1.2, 0, -5 + sm(t, 0.3, 1.2) * 1.6);
      C(cam, t / d, [7.5, 1.5, 14], [6.6, 1.5, 11], [1, 7, -30], [0.6, 16, -34], 20); rumble(cam, t, 1.0); }; },
  // 7 — He's hungry, and he's heading for your city.
  //   Blocking: (a) close on the cobra's face: slit pupils, the forked tongue tasting the air, his head lowering toward us; (b) from behind his hood: the whole city below — townsfolk sprint for the gate, the guards wave them in.
  //   Camera: (a) 3/4 low on the head, lens 30, push; (b) high over his shoulder looking south, lens 22.
  (S, cam) => { const E = world(S, cam, SIDE); const K = cobra(S, COB, 0); const R0 = [[-10, 10, 1], [4, 6, 2], [12, 16, 3], [-4, 20, 4], [-16, 22, 6], [8, 26, 7]]; const Rn = R0.map(([x, z, i]) => folk(S, i, 'terror', [x, 0, z], 0)); const G1 = guard(S, 0, 'yell', [-11, 0, 41], 180), G2 = guard(S, 1, 'yell', [11, 0, 41], 180); E.key(6, 24, -14, 3.0, 1, 0xffe0c0, 100);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.U(t); K.at(0, 0, -36 + t * 1.6); K.U(t, csp([[0, CP.stand], [0.7, { ...CP.loom, lean: 0.3, tongue: 1, jaw: 0.3 }]], t), { tongue: 1 });
      Rn.forEach((r, i) => { const [x, z] = R0[i]; const gx = x * 0.45; place(r, lerp(x, gx, clamp01(t / 3)), 0, z + t * 6, Math.atan2(gx - x, 18) / D); r.pose(flee(t + i * 0.3)); }); [G1, G2].forEach((g, i) => g.pose(ps(idle(t, 1, i), { rUp: 130 + Math.sin(t * 10 + i) * 26, lFwd: 40 })));
      if (k === 0) { const h = K.headPos(); C(cam, q, [h.x + 8, h.y - 5, h.z + 19], [h.x + 6, h.y - 4, h.z + 15.5], [h.x, h.y - 0.5, h.z + 2], [h.x, h.y - 0.5, h.z + 2], 30); } else C(cam, q, [-15, 33, -70], [-14, 32, -66], [0, 9, 30], [0, 8, 30], 22); }; },
  // 8 — And little Sami is building a sandcastle, right in his way.
  //   Blocking: (a) little Sami pats a tower of his sandcastle, humming, his back to the danger; the cobra's coils slide in behind him; (b) close: Sami's happy face over the castle — a shadow falls across him and he doesn't notice; (c) scale shot: tiny Sami and his castle under the towering cobra.
  //   Camera: (a) low 3/4 front, lens 28; (b) close-up over the castle, lens 36; (c) very low wide, lens 20, tilt up.
  (S, cam) => { const E = world(S, cam, SIDE); const K = cobra(S, [-4, 0, -40], 4); const P = sami(S); const Cs = stage(S); const dk = aura44(S, 50, 0x3a1a6a); E.key(-5, 3, 2, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.36, 0.7]); E.U(t); K.at(-4, 0, -40 + sm(t, 0, d) * 9); K.U(t, csp([[0, CP.stand], [d * 0.5, CP.loom], [d, { ...CP.loom, lean: 0.5, pitch: 26, tongue: 1 }]], t)); dk(t, kv(K, 'headPos'), 0.8, 7, 8, 0.9);
      P.pose(ps(idle(t, 1, 3), patP(t), k === 1 ? { nod: -8, turn: -30 } : { turn: -36, nod: -4 })); face(P, t, [[0, 'happy'], [d * 0.5, 'cheerful'], [d * 0.62, 'happy']]); E.key(-5, 3, 2, k === 1 ? lerp(0.9, 0.3, q) : 0.9);
      if (k === 0) C(cam, q, [-8.0, 1.6, 2.6], [-8.2, 1.7, 1.6], [-9.2, 2.3, -6], [-9.2, 2.4, -6], 28); else if (k === 1) { const h = hd(P); C(cam, q, [h[0] + 2.4, h[1] + 0.7, h[2] + 6.4], [h[0] + 2.1, h[1] + 0.6, h[2] + 5.5], [h[0], h[1] - 0.1, h[2]], [h[0], h[1] - 0.1, h[2]], 36); }
      else C(cam, q, [-3, 1.0, 9], [-3.4, 1.0, 7.6], [-5.6, 7, -14], [-5.2, 11, -20], 20); }; },
  // 9 — So, what do you do?
  //   Blocking: close-up of YOU: you look toward Sami, then up at the cobra, and set your jaw. Camera: front close-up push, lens 36.
  (S, cam) => { const E = world(S, cam, BACK); const Y = you(S, 'worried', HERO, 180); E.key(1, 6, -2, 0.8);
    return (t, d) => { E.U(t); Y.pose(ps(idle(t), sp([[0, { turn: 36, nod: 8 }], [d * 0.45, { turn: 36, nod: 8 }], [d * 0.7, { turn: 0, nod: -20 }]], t))); face(Y, t, [[0, 'worried'], [d * 0.7, 'determined']]); faceCam(cam, t / d, hd(Y), 180, { dist: 9.4, lens: 36, side: 0.5, push: 0.9, look: 0.35, up: 0.4 }); }; },
  // 10 — Option A: throw a slipper at him.  (card + dots own the top 30 %: action in the lower two thirds)
  //   Blocking: YOU pull a red slipper off the pile, wind up like a pitcher and let fly — it spins up and out of frame toward the cobra, whose shadow lies across the plaza. Camera: low front 3/4 from the north, lens 26.
  (S, cam) => { const E = world(S, cam, BACK); const Y = you(S, 'determined', HERO, 180); const Sl = slipper74(S, 0xe83a4a, 2.6); E.key(1, 5, 0, 0.9);
    return (t, d) => { E.U(t); const tr = 1.25; Y.pose(ps(idle(t), throwP(t, tr))); face(Y, t, [[0, 'determined'], [tr - 0.3, 'yell'], [tr + 0.5, 'eager']]); if (t < tr) inHand(Sl, Y, 0.1); else fly(Sl, [HERO[0] - 1, 6.4, HERO[2] - 1.6], [-3, 12, -12], clamp01((t - tr) / 0.75), 3);
      C(cam, t / d, [-1.2, 2.0, -5.5], [-0.6, 2.2, -4.2], [2, 5.9, 8], [2, 6.1, 8], 26); }; },
  // 11 — Option B: run and grab Sami.
  //   Blocking: seen from the cobra's side: little Sami in the foreground (back to us, patting his castle), YOU sprint in from the plaza straight toward him, arms out. Camera: low, pulling back a touch, lens 26.
  (S, cam) => { const E = world(S, cam, BACK); const Y = you(S, 'yell', HERO, 200); const P = sami(S); stage(S); E.key(-5, 4, -14, 0.9);
    return (t, d) => { E.U(t); const u = sm(t, 0, d * 0.94); const a = [4, 10], b = [-3, -2]; place(Y, lerp(a[0], b[0], u), 0, lerp(a[1], b[1], u), 210); Y.pose(ps(u < 0.9 ? run(t, 1.8, 46) : idle(t), { rFwd: 40 + u * 40, lFwd: 40 + u * 40, lean: 10 })); face(Y, t, [[0, 'yell'], [d * 0.7, 'determined']]);
      P.pose(ps(idle(t, 1, 3), patP(t))); C(cam, t / d, [-16.3, 2.3, -10.8], [-17.1, 2.5, -11.4], [-4.6, 4.4, -1.5], [-4.8, 4.6, -2], 26); }; },
  // 12 — Option C: dance to distract him.
  //   Blocking: YOU face us and break into a terrible dance — hopping foot to foot, elbows flapping — while the cobra looms behind you, head tilting. Camera: low front, lens 24, slow push.
  (S, cam) => { const E = world(S, cam, FRONT); const K = cobra(S, [0, 0, -30], 0); const Y = you(S, 'nervous', HERO, 0); const kk = kick(S); E.key(3, 5, 18, 0.9);
    return (t, d) => { E.U(t); K.U(t, csp([[0, CP.loom], [d * 0.5, CP.loom], [d * 0.75, CP.huh]], t)); const k = sm(t, 0.25, 0.7); Y.pose(ps(idle(t), chicken(t, k))); face(Y, t, [[0, 'nervous'], [0.5, 'goofy'], [d * 0.7, 'derp']]); kk(t, [HERO[0], 0.2, HERO[2]]);
      C(cam, t / d, [3.6, 2.2, 20], [3.2, 2.4, 18.4], [1.6, 7.6, 0], [1.6, 7.8, 0], 24); }; },
  // 13 — Option D: hide in a clay jar.
  //   Blocking: YOU sprint across the bazaar corner, arms flailing, and vault into a giant clay jar — a beat, then two wide eyes rise over the rim. Camera: low from the south, the cobra far behind, lens 26.
  (S, cam) => { const E = world(S, cam, SIDE); const K = cobra(S, [4, 0, -40], 0); const J = hjar(S); const Y = you(S, 'terror', [0, 0, 8], -90); const D1 = dust44(S, 12, SANDC); E.key(-11, 5, 16, 0.9);
    return (t, d) => { E.U(t); K.U(t, CP.loom); const t1 = 0.95, t2 = 1.5, t3 = 1.72; if (t < t1) { place(Y, lerp(-4.5, JAR[0] + 4.6, t / t1), 0, lerp(8, JAR[2] + 0.4, t / t1), -90); Y.pose(flee(t)); }
      else if (t < t2) { const u = (t - t1) / (t2 - t1); place(Y, lerp(JAR[0] + 4.6, JAR[0], u), Math.sin(u * Math.PI) * 6.4 + u * 1.0 + (u > 0.75 ? -(u - 0.75) * 12 : 0), lerp(JAR[2] + 0.4, JAR[2], u), -90 + u * 100); Y.pose({ rUp: 150, lUp: 150, rLeg: 40, lLeg: -30, lean: 20 }); }
      else { place(Y, JAR[0], -1.6 + sm(t, t3, t3 + 0.3) * 4.9, JAR[2], 10); Y.pose({ rUp: 4, lUp: 4, nod: 4 }); } face(Y, t, [[0, 'terror'], [t2, 'scared'], [t3, 'bugeyes']]); D1(t, [JAR[0] + 4.6, 0, JAR[2]], t1, 4, 0.7); J.g.rotation.z = Math.sin((t - t2) * 22) * 0.06 * Math.exp(-Math.max(0, t - t2) * 5) * (t > t2 ? 1 : 0);
      C(cam, t / d, [-8.6, 3, 31.5], [-9.2, 3.2, 30.2], [-11.2, 7.4, 9], [-11.6, 7.8, 9], 26); }; },
  // 14 — Pick one! You have five seconds.  (+5.3 s countdown: grid 0.19–0.43 and ring 0.48–0.62 over the frame, so YOU stay in the bottom third)
  //   Blocking: YOU stand on the plaza facing us, looking toward your slippers / Sami / your own feet / the jar, deciding; behind you the cobra looms, swaying, tongue flicking; Sami pats on.
  //   Camera: very slow orbit + push from a high-ish angle so you sit low in frame, lens 26.
  (S, cam) => { const E = world(S, cam, SIDE); const K = cobra(S, [0, 0, -30], 0); const Y = you(S, 'thinking', [3, 0, 10], 0); const P = sami(S); stage(S); const dk = aura44(S, 50, 0x3a1a6a); E.key(3, 7, 18, 1.1);
    return (t, d) => { E.U(t); K.U(t, CP.loom, { lean: 0.3 + Math.sin(t * 0.5) * 0.08, yaw: Math.sin(t * 0.6) * 10, tongue: Math.sin(t * 2.4) > 0.3 ? 1 : 0, jaw: 0.3, brow: t > d * 0.5 ? 1 : 0.6 }); dk(t, kv(K, 'headPos'), 0.8, 7, 8, 0.9);
      Y.pose(ps(idle(t), { turn: Math.sin(t * 1.3) * 36, nod: -4 + (Math.sin(t * 0.65) > 0.8 ? 14 : 0) }, t > d * 0.75 ? { rFwd: 20, rUp: 20 } : {})); face(Y, t, [[0, 'thinking'], [d * 0.35, 'suspicious'], [d * 0.7, 'determined']]);
      P.pose(ps(idle(t, 1, 3), patP(t))); C(cam, t / d, [6.5, 10.5, 27], [5, 9.8, 25], [3, 8.0, -2], [3, 8.4, -4], 26); }; },
];
