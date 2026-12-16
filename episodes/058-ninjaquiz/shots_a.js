// Episode 058 (quiz: What Ninja Would You Be?) — the loop shot (lines 1 + 44) and lines 2–14: hook, setup, the four option cards, PICK ONE.
import * as THREE from 'three';
import { idle, walk, run, D, seg, hit, track, pinky, SIT, orb44, burst44, dust44, glow44, zzz58, bomb58 } from '../../engine/kit.js';
import { you, suki, master, nin, oni, OP, ps, ramp, sm, lerp, lv, lp, place, faceCam, hd, hp, sp, shake, rumble, face, clamp01, C, V, allow, world, FRONT, BACK, SIDE, HERO, O0, SK, BK, SW, OC, trem, flee, inHand, hold, broom, okey } from './common.js';

// four option orbs circling a point
export const orbs = (S) => { const O = OC.map(c => orb44(S, c, 0.3)); return (t, c, r = 2.1, k = 1, sp_ = 2.2) => O.forEach((o, i) => { const a = t * sp_ + i * Math.PI / 2; o.g.position.set(c[0] + Math.cos(a) * r, c[1] + Math.sin(a * 0.5 + i) * 0.5, c[2] + Math.sin(a) * r * 0.55); o.g.scale.setScalar(k); }); };
// Suki asleep, sitting against the rice sacks: returns { K, U(t) }
export const SLEEP = { nod: 26, tilt: 16, rFwd: 18, lFwd: 14, rUp: -6, lUp: -6 };
export const sleeper = (S, f = 'sleeping') => { const K = suki(S, f, [SK[0], -1.04, SK[2]], 12); const Z = zzz58(S); const U = (t, k = 1) => { K.pose(ps(SIT, SLEEP, { bob: Math.sin(t * 1.6) * 0.04, nod: Math.sin(t * 1.6) * 3 })); const h = hd(K); Z(t, [h[0] + 0.4, h[1] + 0.3, h[2] + 0.3], k); }; return { K, U }; };

// LOOP — the opening frame and the frame the video ends on. u = seconds relative to the cut (line 1 plays u 0 → +2.7, line 44 plays u −d → 0).
//   Blocking: backlit courtyard at sunset, the gate smashed flat. The ogre (x 0, z −24) glares down at YOU (foreground, 3/4 back, broom in hand, trembling), then heaves the club up and roars;
//   you look up at it, then turn your head toward us. Camera: low slow crane-in from behind your shoulder, lens 20 — a scale shot against the sun.
export const LOOP = (u0) => (S, cam) => { const E = world(S, cam, BACK); const O = oni(S, 'grumpy'); const Y = you(S, 'terror', [2.5, 0, 7.5], 168); const Br = broom(S); E.key(8, 5, 15, 1.1);
  return (t, d) => { const u = u0 === 0 ? t : t - d; E.update(u + 10); O.U(u + 10, sp([[-3, OP.loom], [-0.3, OP.loom], [0.9, ps(OP.raise, { lean: 6, nod: 26 })]], u)); face(O, u, [[-9, 'grumpy'], [0.35, 'yell']]); okey(E, O, 3);
    const turn = sm(u, -1.6, -0.6); Y.pose(ps(idle(u + 10), { nod: -24, turn: lerp(0, 50, turn), rUp: 14, lUp: 26, lean: -6, rFwd: 30 }, trem(u, 1))); face(Y, u, [[-9, 'gasp'], [-1.0, 'terror']]); hold(Br, Y, 0.15, -1.6);
    const p = sm(u, -3.2, 3.0); C(cam, p, [9.5, 2.7, 19.5], [8.5, 2.3, 16.6], [1.6, 9.5, -4], [1.2, 12.6, -10], 20); if (u > 0.8) rumble(cam, u, 0.6); }; };

export const SHOTS_A = [
  // 2 — Your choice decides the power you unlock.
  //   Blocking: YOU alone in the calm courtyard (gate, pagoda behind), palms up, four orbs — red, blue, yellow, green — circle you; you follow them, amazed. Camera: front medium, push-in, lens 30.
  (S, cam) => { const E = world(S, cam, { ...FRONT, burst: 0 }); const Y = you(S, 'ooh', HERO, -8); const O = orbs(S); E.key(2, 6, 16, 0.8);
    return (t, d) => { E.update(t); Y.pose(ps(idle(t), hit([[0, { rFwd: 30, lFwd: 30 }], [0.35, { rFwd: 72, lFwd: 72, rUp: 22, lUp: 22 }]], t), { turn: Math.sin(t * 2.2) * 26, nod: -6 })); face(Y, t, [[0, 'ooh'], [d * 0.5, 'whoa']]);
      O(t + 1, [HERO[0], 5.3, HERO[2]], 2.3, sm(t, 0, 0.3)); C(cam, t / d, [1.6, 4.9, 24], [2.0, 4.8, 22], [3, 4.2, 8], [3, 4.4, 8], 30); }; },
  // 3 — You live in the hidden village of Mistfall.
  //   Blocking: scale shot — the whole mountain-top village at golden hour: the great gate, the pagoda, the dojo, cherry trees, lantern strings, karst spires standing out of the sea of mist. Master Oko strolls, two students spar, Suki skips, YOU sweep by the dojo.
  //   Camera: high crane rising from the south, lens 20.
  (S, cam) => { const E = world(S, cam, { ...FRONT, burst: 0 }); const Ms = master(S, 'chill', [-13, 0, 6], 80); const N1 = nin(S, 0, 'stern', [5, 0, -6], 90), N2 = nin(S, 1, 'stern', [10.4, 0, -6], -90); const K = suki(S, 'happy', [-3, 0, 12], 180); const Y = you(S, 'happy', SW, 30); const Br = broom(S);
    return (t, d) => { E.update(t); place(Ms, -13 + t * 1.5, 0, 6); Ms.pose(ps(walk(t, 0.8, 22), { rFwd: -20, lFwd: -20 })); N1.pose(ps(idle(t), hit([[0, { rFwd: 30 }], [0.5, { rFwd: 95, lean: 10 }], [1.1, { rFwd: 30, lFwd: 60 }], [1.7, { lFwd: 95, lean: 10 }]], t))); N2.pose(ps(idle(t + 1), hit([[0, { lFwd: 60, lean: -8 }], [0.6, { rUp: 80, lean: -10 }], [1.2, { rFwd: 95, lean: 8 }], [1.8, { lUp: 70 }]], t)));
      place(K, -3, Math.abs(Math.sin(t * 5)) * 0.4, 12 - t * 2.2, 180); K.pose(ps(walk(t, 1.4, 34), { rUp: 30, lUp: 30 })); const sw = Math.sin(t * 5); Y.pose(ps(idle(t), { rFwd: 40 + sw * 22, bodyTurn: sw * 10, nod: 12 })); hold(Br, Y, 2.5, -2.4);
      C(cam, t / d, [12, 9, 84], [7, 19, 74], [0, 11, -20], [0, 13.5, -24], 20); }; },
  // 4 — You only sweep the dojo. No sword. No mask.
  //   Blocking: (a) in front of the dojo porch YOU sweep petals with the bamboo broom, big strokes; (b) close: you pat your empty hip (no sword), wave a hand over your bare face (no mask), and shrug at us.
  //   Camera: (a) 3/4 front low, lens 26; (b) front close-up, lens 34.
  (S, cam) => { const E = world(S, cam, { ...FRONT, burst: 0 }); const Y = you(S, 'happy', SW, -30); const Br = broom(S); const du = dust44(S, 8, 0xffc2dc); E.key(13, 6, 8, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.44]); E.update(t); const sw = Math.sin(t * 5.5);
      Y.pose(ps(idle(t), k === 0 ? { rFwd: 42 + sw * 24, lFwd: 20, rUp: 6, bodyTurn: sw * 12, nod: 14, lean: 8 } : hp([[d * 0.44, { rFwd: 30 }], [d * 0.56, { lUp: 28, lFwd: -10, nod: 16, turn: -20 }], [d * 0.72, { lFwd: 118, lUp: 10, nod: 0 }], [d * 0.88, { lUp: 36, lFwd: 40, rUp: 36, rFwd: 40, tilt: 9 }]], t)));
      face(Y, t, [[0, 'happy'], [d * 0.5, 'flat'], [d * 0.86, 'tinysmile']]); hold(Br, Y, k === 0 ? 2.5 : 0.1, k === 0 ? -2.4 : -1.4); 
      if (k === 0) C(cam, q, [9.6, 2.6, 8.6], [10.6, 2.8, 7.8], [17, 3.5, -1], [17, 3.7, -1], 26); else faceCam(cam, q, hd(Y), -30, { dist: 8.6, lens: 34, side: 0.5, push: 0.8, look: -0.5 }); }; },
  // 5 — Then the great gate starts to crack,
  //   Blocking: (a) the great gate: both doors shudder, glowing cracks spread, dust jumps off the hinges; (b) by the dojo YOU look up from the broom toward the gate, petals stop mattering.
  //   Camera: (a) long lens push on the doors, rumble; (b) front close-up from the gate side, lens 32.
  (S, cam) => { const E = world(S, cam, { ...FRONT, burst: 0 }); const Y = you(S, 'happy', SW, -148); const Br = broom(S); const du = dust44(S, 20), du2 = dust44(S, 16); E.key(12, 5, -6, 0.8);
    return (t, d) => { const [k, q] = seg(t, d, [0.56]); E.update(t); E.doors(sm(t, 0.1, d * 0.56), t); du(t, [0, 1, -42.5], 0.45, 7, 0.9); du2(t, [0, 8, -42.5], 1.0, 8, 0.9);
      Y.pose(ps(idle(t), hp([[d * 0.56, { nod: 14, rFwd: 40 }], [d * 0.7, { nod: -14, lean: -6, rFwd: 20 }]], t), trem(t, k))); face(Y, t, [[0, 'happy'], [d * 0.66, 'suspicious'], [d * 0.88, 'gasp']]); hold(Br, Y, k ? 0.2 : 2.5, k ? -1.5 : -2.4);
      if (k === 0) { C(cam, q, [1.5, 5, 6], [1, 6, -6], [0, 8, -44], [0, 9, -44], 30); rumble(cam, t, 0.5 + q * 1.2); } else { C(cam, q, [12.6, 4.2, -5.2], [13.0, 4.3, -4.6], [17, 4.6, -1], [17, 4.7, -1], 32); rumble(cam, t, 0.5); } }; },
  // 6 — and a giant red ogre kicks it down.
  //   Blocking: one enormous red foot kicks through — both doors fly off their hinges and crash flat in the courtyard; the ogre's horned head glares over the gate beam. YOU (foreground, back to us, small) stagger backward; a student sprints across.
  //   Camera: low in the courtyard looking up at the gate, lens 24, shake on the kick and the crash.
  (S, cam) => { const E = world(S, cam, { ...BACK, burst: 0, doors: 1 }); const O = oni(S, 'furious', [0, 0, -52]); const Y = you(S, 'terror', [8, 0, 13], 180); const Br = broom(S); const N = nin(S, 0, 'terror', [-14, 0, -4], 90); const du = dust44(S, 30), b = burst44(S, 50, 0xffc890); const kt = 0.3;
    return (t, d) => { E.update(t); E.burst(sm(t, kt, kt + 0.75), t); O.U(t, hp([[0, { rLeg: -20, lean: -6 }], [kt, { rLeg: 86, lean: -10, rUp: 30, lUp: 40 }], [kt + 0.6, { rLeg: 10, lean: 12, nod: 20, rUp: 14, lUp: 20 }]], t)); face(O, t, [[0, 'furious'], [kt + 0.5, 'grumpy']]); okey(E, O, 3.4);
      b(t, [0, 7, -43], kt, { speed: 22, size: 1.1, life: 0.9 }); du(t, [0, 0.5, -27], kt + 0.62, 16, 1.2);
      place(Y, 8, 0, lerp(13, 15.2, sm(t, kt, d))); Y.pose(ps(idle(t), { lean: -12, nod: -26, rUp: 50, lUp: 50 }, trem(t, 1.2), { rLeg: Math.sin(t * 9) * 16, lLeg: -Math.sin(t * 9) * 16 })); face(Y, t, [[0, 'gasp'], [kt, 'terror']]); hold(Br, Y, 0.3, -1.5);
      place(N, -14 + t * 10, 0, -4, 90); N.pose(flee(t, 1.5)); C(cam, t / d, [5.5, 2.3, 28], [5.2, 2.1, 26], [0.6, 9.5, -40], [0.6, 12, -44], 24); shake(cam, t, kt, 1.6, 0.5); shake(cam, t, kt + 0.62, 2.2, 0.8); }; },
  // 7 — It's huge. It's grumpy. It's taller than the pagoda.
  //   Blocking: (a) worm's-eye from between its feet up the tiger wrap and chest to the chin (huge); (b) its face: one eyebrow down, then a full scowl straight at us (grumpy); (c) it stands beside the pagoda, horns above the golden spire, two students running toward us.
  //   Camera: (a) lens 18 tilt up; (b) lens 40 push; (c) low 3/4 from the courtyard, lens 24.
  (S, cam) => { const E = world(S, cam, SIDE); const O = oni(S, 'grumpy'); const N1 = nin(S, 0, 'terror', [-12, 0, -4], 20), N2 = nin(S, 1, 'bigmouth', [-19, 0, -9], 10);
    return (t, d) => { const [k, q] = seg(t, d, [0.26, 0.56]); E.update(t);
      if (k === 2) { place(O, -9.5, 0, -22, 24); O.U(t, OP.stand, { nod: 10, turn: 14 }); } else { place(O, ...O0, 0); O.U(t, k === 1 ? ps(OP.loom, { nod: -4 }) : OP.stand); }
      face(O, t, [[0, 'eyebrow'], [d * 0.26, 'grumpy'], [d * 0.42, 'furious'], [d * 0.56, 'grumpy']]); okey(E, O, 2.6);
      place(N1, -12 + q * 6, 0, -4 + q * 12 * (k === 2 ? 1 : 0), 30); N1.pose(flee(t, 1.4)); place(N2, -19 + q * 5, 0, -9 + q * 12 * (k === 2 ? 1 : 0), 20); N2.pose(flee(t + 1, 1.4));
      if (k === 0) C(cam, q, [1.5, 1.3, -9], [1.5, 1.8, -11.5], [0, 11, -22], [0, 18, -23.5], 18); else if (k === 1) { const h = hd(O); C(cam, q, [h[0] + 3.5, h[1] - 6, h[2] + 20], [h[0] + 2.5, h[1] - 5, h[2] + 16], [h[0], h[1] - 0.6, h[2] + 4], [h[0], h[1] - 0.6, h[2] + 4], 40); }
      else { C(cam, q, [12, 3.2, 14], [14, 3.6, 16], [-21, 13, -20], [-21, 13.6, -20], 24); rumble(cam, t, 0.4); } }; },
  // 8 — And little Suki is fast asleep, right in its way.
  //   Blocking: (a) Suki sits asleep against the rice sacks under the cherry tree, tea tray beside her, Zs floating — and behind her two giant red feet thump down, the ogre's shadow sliding over her; (b) close: she snores on, smiling, as the shadow covers her face.
  //   Camera: (a) low front wide, lens 24, slow push, shake on the footfall; (b) front close-up, lens 36.
  (S, cam) => { const E = world(S, cam, { ...BACK, sun: [20, 70, -220] }); const Z = sleeper(S); const O = oni(S, 'grumpy', [-3, 0, -34]); E.key(-5, 4, -1, 1.2);
    return (t, d) => { const [k, q] = seg(t, d, [0.52]); E.update(t); const st = sm(t, 0.5, 1.3); place(O, -3, Math.sin(st * Math.PI) * 1.2, lerp(-34, -25, st)); O.U(t, OP.loom, { rLeg: Math.sin(st * Math.PI) * 40 }); Z.U(t); face(Z.K, t, [[0, 'sleeping']]);
      if (k === 0) { C(cam, q, [-3.2, 1.9, 2.2], [-3.8, 2.1, 0.8], [-7, 5.2, -9], [-7, 5.8, -9], 24); shake(cam, t, 1.3, 1.6, 0.6); } else faceCam(cam, q, hd(Z.K, -0.2), 12, { dist: 6.0, lens: 36, side: 0.8, push: 0.7, look: 0.1, up: 0.3 }); }; },
  // 9 — So, what do you do?
  //   Blocking: close-up of YOU: you look toward Suki, then up at the ogre, and set your jaw. Camera: front close-up push, lens 36.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'gasp', HERO, -20); E.key(2, 6, 16, 0.9);
    return (t, d) => { E.update(t); Y.pose(ps(idle(t), trem(t, 0.6), hp([[0, { turn: -44, nod: 4 }], [0.4, { turn: 20, nod: -22, lean: -6 }], [d * 0.72, { turn: 0, nod: -4, rFwd: 24, lFwd: 24 }]], t))); face(Y, t, [[0, 'gasp'], [d * 0.62, 'determined']]);
      faceCam(cam, sm(t, 0, d), hd(Y), -20, { dist: 7.6, lens: 36, side: 0.6, push: 1.0, look: -0.1 }); }; },
  // 10 — Option A: fight it with your broom.  (card + dots own the top 30 %: action in the lower two thirds)
  //   Blocking: YOU spin the broom up off the ground and drop into a fighting stance, broom levelled like a spear at the two giant red shins behind you. Camera: low front 3/4, lens 24.
  (S, cam) => { const E = world(S, cam, SIDE); const O = oni(S, 'grumpy'); const Y = you(S, 'determined', HERO, 28); const Br = broom(S); E.key(8, 4, 14, 0.9);
    return (t, d) => { E.update(t); O.U(t, OP.loom); okey(E, O); const k = sm(t, 0.3, 0.9); Y.pose(ps(idle(t), hp([[0, { rFwd: 20 }], [0.5, { rFwd: 150, lean: -8 }], [1.0, { rFwd: 80, lFwd: 60, lean: 10, rLeg: 24, lLeg: -22, bob: -0.25, turn: 10 }]], t))); face(Y, t, [[0, 'determined'], [1.0, 'furious']]);
      hold(Br, Y, lerp(0.2, 1.45, k) + (t < 0.9 ? Math.sin(t * 12) * 0.4 * (1 - k) : 0), lerp(-1.5, -1.0, k)); C(cam, t / d, [8.5, 1.8, 13.2], [8.0, 2.0, 12.4], [2.6, 6.4, 6], [2.6, 6.8, 6], 24); }; },
  // 11 — Option B: run and grab Suki.
  //   Blocking: from behind the rice sacks: Suki's buns and Zs in the foreground, YOU sprinting straight at us across the courtyard, arms pumping. Camera: low over the sacks, pulling back a touch, lens 26.
  (S, cam) => { const E = world(S, cam, FRONT); const Z = sleeper(S); const Y = you(S, 'determined', HERO, -146); E.key(-4, 5, -14, 1.2);
    return (t, d) => { E.update(t); Z.U(t); const w = t / d; const x = lerp(3, -3.6, w), z = lerp(8, -1.6, w); place(Y, x, 0, z, -146); Y.pose(run(t, 1.6, 46)); face(Y, t, [[0, 'determined'], [d * 0.6, 'yell']]);
      C(cam, t / d, [-12.2, 2.5, -13.6], [-12.8, 2.6, -14.4], [-4.4, 5.6, -3], [-4.8, 5.9, -3.4], 32); }; },
  // 12 — Option C: throw a smoke bomb.
  //   Blocking: YOU face us with a sly grin, whip a little round paper-wrapped ball out of your belt and hold it up beside your face, wind-up. Camera: front medium, lens 30.
  (S, cam) => { const E = world(S, cam, SIDE); const O = oni(S, 'grumpy'); const Y = you(S, 'sly', HERO, 0); const Bm = bomb58(S); E.key(3, 6, 16, 0.9);
    return (t, d) => { E.update(t); O.U(t, OP.loom); Y.pose(ps(idle(t), hp([[0, { rFwd: 20, rUp: -10 }], [0.45, { rFwd: 120, rUp: 30, tilt: -8 }], [1.2, { rFwd: 120, rUp: 30, tilt: -8 }], [1.6, { rFwd: 170, rUp: 20, lean: -10, lFwd: 60 }]], t))); face(Y, t, [[0, 'sly'], [1.3, 'mischief']]);
      const p = inHand(Bm, Y, -0.3); Bm.rotation.y = t * 3; Bm.visible = t > 0.2; C(cam, t / d, [4.4, 3.4, 18.5], [4.0, 3.5, 17.2], [3, 5.9, 8], [3, 6.1, 8], 30); }; },
  // 13 — Option D: hide under a basket.
  //   Blocking: from beside the baskets and rice sacks: YOU bolt toward the big upturned basket, arms flailing, broom abandoned. Camera: low beside the basket, lens 26.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'terror', [1, 0, 8.6], 88); E.key(12, 5, 14, 0.9);
    return (t, d) => { E.update(t); const x = lerp(1, 10.6, sm(t, 0.1, d)); place(Y, x, 0, 8.6, 88); Y.pose(flee(t, 1.3)); face(Y, t, [[0, 'terror'], [0.7, 'bigmouth']]);
      C(cam, t / d, [21.5, 2.0, 15.5], [22.1, 2.2, 15.9], [10, 5.0, 8.8], [10.5, 5.3, 8.8], 26); }; },
  // 14 — Pick one! You have five seconds.  (+5.3 s countdown: grid 0.19–0.43 and ring 0.48–0.62 over the frame, so YOU stay in the bottom third)
  //   Blocking: YOU stand in the courtyard facing us, looking toward the broom / Suki / your pocket / the basket, deciding; behind you the ogre looms, tapping the club.
  //   Camera: very slow orbit + push from a high-ish angle so you sit low in frame, lens 26.
  (S, cam) => { const E = world(S, cam, SIDE); const O = oni(S, 'grumpy'); const Y = you(S, 'thinking', [3, 0, 10], 0); E.key(3, 7, 18, 1.1);
    return (t, d) => { E.update(t); O.U(t, OP.loom, { rFwd: Math.max(0, Math.sin(t * 2.4)) * 10, turn: Math.sin(t * 0.5) * 6 }); face(O, t, [[0, 'grumpy'], [d * 0.5, 'eyebrow'], [d * 0.8, 'furious']]); okey(E, O);
      Y.pose(ps(idle(t), { turn: Math.sin(t * 1.3) * 36, nod: -4 + (Math.sin(t * 0.65) > 0.8 ? -16 : 0) }, t > d * 0.75 ? { rFwd: 20, lFwd: 20, rUp: 20, lUp: 20 } : {})); face(Y, t, [[0, 'thinking'], [d * 0.35, 'suspicious'], [d * 0.7, 'determined']]);
      C(cam, t / d, [6.5, 10.5, 27], [5, 9.8, 25], [3, 9.0, -2], [3, 9.4, -4], 26); }; },
];
