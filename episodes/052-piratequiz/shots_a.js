// Episode 052 (quiz: What Pirate Would You Be?) — the loop shot (lines 1 + 44) and lines 2–14: hook, setup, the four option cards, PICK ONE.
import * as THREE from 'three';
import { idle, walk, run, D, seg, hit, track, pinky, orb44, burst44, dust44, glow44, barrel52, chest52, mop52, splash52, bubbles52, ring52, LB52 } from '../../engine/kit.js';
import { you, nibs, capt, hand, ps, ramp, sm, lerp, lv, place, faceCam, hd, hn, lin, sml, shake, rumble, face, clamp01, C, V, allow, ship, FRONT, BACK, SIDE, SEA, KX, KZ, krak, KP, kidle, gadd, gmix, gtrack, hug, wavy, flee, inHand, onShroud, climb } from './common.js';

export const OC = [0xff4a4a, 0x4a90ff, 0xffd23a, 0x3ad26a];   // A red, B blue, C yellow, D green
// four option orbs circling a point
export const orbs = (S) => { const O = OC.map(c => orb44(S, c, 0.3)); return (t, c, r = 2.1, k = 1, sp = 2.2) => O.forEach((o, i) => { const a = t * sp + i * Math.PI / 2; o.g.position.set(c[0] + Math.cos(a) * r, c[1] + Math.sin(a * 0.5 + i) * 0.5, c[2] + Math.sin(a) * r * 0.55); o.g.scale.setScalar(k); }); };
export const trem = (t, k = 1) => ({ tilt: Math.sin(t * 31) * 1.6 * k, bob: Math.sin(t * 37) * 0.02 * k, rUp: 6 + Math.sin(t * 29) * 2 * k, lUp: 6 + Math.cos(t * 33) * 2 * k });
export const kkey = (E, i = 14) => E.key(KX, 15, -7, i, 0xffd8c8, 70);     // soft light on the kraken's face
export const BRL = [-13, 0, 4];                                             // the big open barrel (path D)
export const dbarrel = (S, pos = BRL) => { const B = barrel52(S, { r: 1.9, h: 3.3, open: true, col: 0x8a5c30 }); B.g.position.set(...pos); B.lid.position.set(-2.35, 1.3, 0.5); B.lid.rotation.set(0, 0, 1.25); return B; };
export const mopIn = (M, A, dy = 2.0, tilt = 0, side = 'R') => { const p = pinky(A, side); M.g.position.set(p.x, p.y + dy, p.z); M.g.rotation.set(tilt * D, 0, 0); };
export const HERO = [8, 0, 3.5];
export const NEST = [0, 32, 1.25];

// LOOP — the opening frame and the frame the video ends on. u = seconds relative to the cut (line 1 plays u 0 → +2.9, line 44 plays u −d → 0).
//   Blocking: BACK-lit deck at sunset. The kraken (x 4, z −27) looms over the far rail, two tentacles arched over the ship, and roars down at YOU (foreground, 3/4 back, mop in hand, trembling);
//   you look up at it, then turn your head toward us. Camera: low slow crane-in from behind your shoulder, lens 20 — a scale shot against the sun.
export const LOOP = (u0) => (S, cam) => { const E = ship(S, cam, BACK); const K = krak(S); const Y = you(S, 'terror', HERO, 165); const M = mop52(S); E.key(9.5, 5, 12, 10); kkey(E, 10);
  return (t, d) => { const u = u0 === 0 ? t : t - d; E.update(u + 10);
    K.pose(gadd(gtrack([[-3, KP.loom], [-0.6, KP.loom], [0.9, KP.roar]], u), kidle(u + 10))); K.update(u + 10); hug(K, u + 10, 1);
    const turn = sm(u, -1.6, -0.6); Y.pose(ps(idle(u + 10), { nod: -24, turn: lerp(0, 50, turn), rUp: 14, lUp: 26, lean: -6 }, trem(u, 1))); face(Y, u, [[-9, 'gasp'], [-1.0, 'terror']]); mopIn(M, Y, 2.0, -6);
    const p = sm(u, -3.2, 3.0); C(cam, p, [13.5, 2.7, 16.5], [12.5, 2.3, 13.5], [5.5, 9.5, -8], [5, 12, -18], 20); if (u > 0.9) rumble(cam, u, 0.6); }; };

export const SHOTS_A = [
  // 2 — Your choice decides the power you unlock.
  //   Blocking: YOU alone on the calm sunny deck (far rail, sea, an island behind), palms up, four orbs — red, blue, yellow, green — circle you; you follow them, amazed. Camera: front medium, push-in, lens 30.
  (S, cam) => { const E = ship(S, cam, FRONT); const Y = you(S, 'ooh', HERO, -8); const O = orbs(S); E.key(6, 6, 12, 8);
    return (t, d) => { E.update(t); Y.pose(ps(idle(t), hit([[0, { rFwd: 30, lFwd: 30 }], [0.35, { rFwd: 72, lFwd: 72, rUp: 22, lUp: 22 }]], t), { turn: Math.sin(t * 2.2) * 26, nod: -6 })); face(Y, t, [[0, 'ooh'], [d * 0.5, 'whoa']]);
      O(t + 1, [HERO[0], 5.3, HERO[2]], 2.3, sm(t, 0, 0.3)); C(cam, t / d, [6.8, 4.9, 17], [7.2, 4.8, 15], [8, 4.4, 3.5], [8, 4.6, 3.5], 30); }; },
  // 3 — You sail on the Lucky Barnacle.
  //   Blocking: scale shot — the whole ship under sail on the golden sea, gulls round the masts, Captain Marlow at the wheel, two deckhands on deck, Skull Rock far behind. Camera: low over the water off the bow quarter, craning up, lens 20.
  (S, cam) => { const E = ship(S, cam, FRONT); const Cp = capt(S, 'stern', [-23.2, 3.2, 0], 90); const H1 = hand(S, 0, 'happy', [12, 0, 4], 20), H2 = hand(S, 1, 'chill', [-6, 0, -3], 60);
    return (t, d) => { E.update(t); Cp.pose(ps(idle(t), { rFwd: 60, lFwd: 60, bodyTurn: Math.sin(t * 0.7) * 8 })); H1.pose(ps(idle(t), { rUp: 150, turn: 20 }, { rUp: Math.sin(t * 8) * 14 })); H2.pose(idle(t, 1, 2));
      C(cam, t / d, [50, 3, 66], [43, 11, 62], [0, 12, 0], [0, 15, 0], 20); }; },
  // 4 — You only scrub the deck. No sword. No hat.
  //   Blocking: YOU mop the deck by the big open barrel (the PICKLES barrels behind), pushing the mop back and forth; you stop, lean on it, pat your bandana and shrug at us. The captain points from the quarterdeck.
  //   Camera: front 3/4 medium, slow push, lens 28.
  (S, cam) => { const E = ship(S, cam, FRONT); const Y = you(S, 'happy', [-9, 0, 3], -10); const M = mop52(S); const B = dbarrel(S); const Cp = capt(S, 'scold', [-21.6, 3.2, -3.4], 80); E.key(-10, 6, 12, 8);
    return (t, d) => { E.update(t); const w = 1 - sm(t, d * 0.42, d * 0.5); const sw = Math.sin(t * 7) * w;
      Y.pose(ps(idle(t), { rFwd: 46 + sw * 22, lFwd: 30 + sw * 16, lean: 12 * w + sw * 5, bodyTurn: sw * 8, nod: 10 * w }, hit([[0, {}], [d * 0.5, {}], [d * 0.6, { lUp: 150, lFwd: 0, nod: -4 }], [d * 0.76, { lUp: 40, lFwd: 40, rUp: 30, tilt: 8 }]], t)));
      face(Y, t, [[0, 'happy'], [d * 0.46, 'exhausted'], [d * 0.74, 'flat']]); const p = pinky(Y, 'R'); M.g.position.set(p.x, p.y + 1.9, p.z + 0.2 + sw * 0.5); M.g.rotation.set((-16 - sw * 14) * w * D, 0, 0);
      Cp.pose(ps(idle(t), { rFwd: 86, rUp: -14, turn: 10 }, { rFwd: Math.sin(t * 9) * 6 })); C(cam, t / d, [-12.6, 4.6, 15.5], [-12.2, 4.5, 14], [-9, 4.0, 3], [-9, 4.2, 3], 28); }; },
  // 5 — Then the sea starts to bubble,
  //   Blocking: (a) from high on the mast looking down past the far rail: the sea boils — bubbles, foam rings — while YOU (below, small) run to the rail. (b) from outside the far rail: YOU lean over it, suspicious → gasp, bubbles popping in the foreground.
  //   Camera: (a) high angle, lens 24, slow push; (b) low front medium, lens 30.
  (S, cam) => { const E = ship(S, cam, FRONT); const Y = you(S, 'suspicious', [10.5, 0, -2], 180); const bub = bubbles52(S, 60), r1 = ring52(S), r2 = ring52(S); E.key(10, 4, -12, 10);
    return (t, d) => { const [k, q] = seg(t, d, [0.48]); E.update(t); bub(t, [KX, KZ + 6], sm(t, 0, d), 12); r1(t % 1.2, 0, [KX, KZ + 6], 16, 1.2); r2((t + 0.6) % 1.2, 0, [KX - 3, KZ + 8], 12, 1.2);
      const w = sm(t, 0, d * 0.4); place(Y, 10.5, 0, lerp(-1, -6.4, w), 180); Y.pose(ps(t < d * 0.4 ? run(t, 1.1, 40) : idle(t), k ? { lean: 16, nod: 14, rFwd: 40, lFwd: 40 } : {})); face(Y, t, [[0, 'suspicious'], [d * 0.78, 'gasp']]);
      if (k === 0) C(cam, q, [16, 20, 6], [15, 18, 3], [6, -4, -18], [6, -5, -20], 24); else C(cam, q, [7.4, 2.6, -15.5], [7.8, 2.8, -14.4], [10.5, 3.6, -6.4], [10.5, 3.8, -6.4], 30); }; },
  // 6 — and a giant kraken rises beside the ship.
  //   Blocking: the kraken bursts out of the sea beyond the far rail — water flying, tentacles unrolling upward — and towers over YOU (foreground, back to us, staggering backward). Camera: low on the deck looking up, lens 20, shake on the burst.
  (S, cam) => { const E = ship(S, cam, SIDE); const K = krak(S); const Y = you(S, 'terror', [10, 0, -3], 180); const s1 = splash52(S, 44), s2 = splash52(S, 44), rg = ring52(S); kkey(E); const up = 0.25;
    return (t, d) => { E.update(t); const r = sm(t, up, up + 0.75); K.pose(gadd(gtrack([[0, KP.under], [up, KP.under], [up + 0.75, gadd(KP.roar, { y: 3 })], [up + 1.5, KP.roar]], t), kidle(t))); K.update(t);
      for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + 0.39; K.arm(i, { t, to: [KX + Math.cos(a) * (10 + r * 14), SEA - 6 + r * (26 + (i % 3) * 5), KZ + Math.sin(a) * (6 + r * 8)], up: 8 * r, wig: 1.8 }); }
      s1(t, up, [KX, SEA, KZ + 4], 3.4); s2(t, up + 0.15, [KX + 4, SEA, KZ + 8], 2.8); rg(t, up, [KX, KZ], 34, 1.6);
      place(Y, 9.4, 0, lerp(-4.5, -1.2, sm(t, up, d)), 180); Y.pose(ps(idle(t), { lean: -14, nod: -30, rUp: 60, lUp: 60 }, trem(t, 1.2), { rLeg: Math.sin(t * 9) * 20, lLeg: -Math.sin(t * 9) * 20 })); face(Y, t, [[0, 'gasp'], [up + 0.3, 'terror']]);
      C(cam, t / d, [14, 2.4, 7], [13, 2.0, 6], [5, 6, -12], [4.5, 14, -20], 20); shake(cam, t, up + 0.1, 2.0, 0.9); }; },
  // 7 — It's huge. It's angry. It's hugging the whole ship.
  //   Blocking: (a) worm's-eye from the far rail straight up its body to the eyes (huge); (b) close on the eyes — the brows slam down (angry); (c) high wide: two tentacles arch right over the deck and squeeze, the hull creaks, the crew scatter (hugging).
  //   Camera: (a) lens 18 tilt up; (b) lens 34 push; (c) high 3/4, lens 22, slow pull-back.
  (S, cam) => { const E = ship(S, cam, SIDE); const K = krak(S); const H1 = hand(S, 0, 'terror', [10, 0, 3], -40), H2 = hand(S, 1, 'bigmouth', [-6, 0, -1], 30); kkey(E);
    return (t, d) => { const [k, q] = seg(t, d, [0.3, 0.6]); E.update(t); const hk = k < 2 ? 0.25 : 0.25 + 0.75 * sm(q, 0, 0.7);
      K.pose(gadd(k === 1 ? gmix(KP.loom, { y: 9, tilt: 10, mood: 1.3, mouth: 0.3, look: [0, -0.4] }, sm(q, 0.1, 0.4)) : k === 2 ? KP.loom : gadd(KP.loom, { tilt: 6 }), kidle(t))); K.update(t); hug(K, t, hk);
      H1.pose(flee(t, 1.3)); place(H1, 10 + (k === 2 ? q * 6 : 0), 0, 3, 90); H2.pose(flee(t + 1, 1.3)); place(H2, -6 - (k === 2 ? q * 5 : 0), 0, -1, -90);
      if (k === 0) C(cam, q, [10, 1.8, -5], [10, 2.2, -6], [5, 10, -20], [4.5, 17, -22], 18); else if (k === 1) { const h = K.headPos(); C(cam, q, [10, 12.5, 0], [9, 12.2, -4], [h.x, h.y + 0.6, h.z], [h.x, h.y + 0.6, h.z], 40); }
      else { C(cam, q, [46, 30, 54], [50, 33, 58], [0, 6, -6], [0, 6, -6], 22); if (q > 0.5) rumble(cam, t, 0.5); } }; },
  // 8 — And little Nibs is stuck in the crow's nest.
  //   Blocking: (a) up in the crow's nest: Nibs clings to the mast, peering over the rim, as a tentacle tip rises past the rim and curls toward him; (b) from the deck looking straight up the mast: the nest tiny and high, the tentacle coiling up toward it.
  //   Camera: (a) level with the nest, lens 30, slow push; (b) worm's-eye, lens 20.
  (S, cam) => { const E = ship(S, cam, FRONT); const K = krak(S); const N = nibs(S, 'nervous', NEST, 0); E.key(4, 36, 10, 8); kkey(E);
    return (t, d) => { const [k, q] = seg(t, d, [0.6]); E.update(t); K.pose(gadd(KP.loom, kidle(t))); K.update(t); hug(K, t, 1, { skip: [2] });
      const r = sm(t, 0, d * 0.35); K.arm(2, { t, to: [-3.4 + Math.sin(t * 2.4) * 0.4, lerp(27, 35.6, r), -0.2], up: 9, side: [-6, 0, -3], wig: 0.7 });
      N.pose(ps(idle(t), trem(t, 1.3), hit([[0, { rFwd: 60, lFwd: 60, nod: 14 }], [d * 0.3, { rFwd: 60, lFwd: 60, turn: -50, nod: 0 }], [d * 0.45, { rUp: 60, lUp: 60, rFwd: 20, lFwd: 20, turn: -60, lean: -8 }]], t))); face(N, t, [[0, 'nervous'], [d * 0.3, 'terror']]);
      if (k === 0) C(cam, q, [5.5, 35.2, 11.5], [4.6, 35.1, 10], [0, 34.4, 1], [-0.4, 34.5, 1], 30); else C(cam, q, [30, 29, 34], [28, 31, 32], [0, 29, 0], [0, 30, 0], 24); }; },
  // 9 — So, what do you do?
  //   Blocking: close-up of YOU as the roar hits — you grip the mop, look from the nest to the kraken, and set your jaw. Camera: front close-up push, lens 36.
  (S, cam) => { const E = ship(S, cam, SIDE); const Y = you(S, 'gasp', HERO, -30); E.key(8, 6, 12, 10);
    return (t, d) => { E.update(t); Y.pose(ps(idle(t), trem(t, 0.6), hit([[0, { lean: -8, nod: -16, turn: 30 }], [0.45, { turn: -20, nod: -8, rFwd: 30, lFwd: 30 }], [d * 0.7, { turn: 0, nod: -4 }]], t))); face(Y, t, [[0, 'gasp'], [d * 0.6, 'determined']]);
      faceCam(cam, sm(t, 0, d), hd(Y), -30, { dist: 7.6, lens: 36, side: 0.6, push: 1.0, look: -0.1 }); }; },
  // 10 — Option A: fire the cannon.  (card + dots own the top 30 %: action in the lower two thirds)
  //   Blocking: YOU sprint to the cannon at the far rail, skid in behind it and shove it round toward the kraken. Camera: low 3/4 from the right, lens 26.
  (S, cam) => { const E = ship(S, cam, SIDE); const K = krak(S); const Y = you(S, 'determined', [12, 0, 3], -150); const [CX, CZ] = LB52.cannon; E.key(10, 5, 2, 10); kkey(E);
    return (t, d) => { E.update(t); K.pose(gadd(KP.loom, kidle(t))); K.update(t); hug(K, t, 1); const w = sm(t, 0, 0.9); place(Y, lerp(12, CX + 0.2, w), 0, lerp(3, CZ + 4.3, w), lerp(-140, 180, sm(t, 0.5, 1.0)));
      Y.pose(ps(t < 0.9 ? run(t, 1.2, 40) : idle(t), hit([[0.9, {}], [1.15, { rFwd: 70, lFwd: 70, lean: 16 }], [1.6, { rFwd: 76, lFwd: 76, lean: 20, bodyTurn: 6 }]], t))); face(Y, t, [[0, 'determined'], [1.2, 'furious']]);
      E.cannons[1].g.rotation.y = Math.PI + sm(t, 1.1, 1.7) * -0.12; C(cam, t / d, [17.4, 3.2, 4.2], [16.6, 3.4, 3.6], [7.6, 3.6, -2.6], [7.2, 4.0, -3.4], 22); }; },
  // 11 — Option B: climb up and save Nibs.
  //   Blocking: YOU leap onto the rope ladder at the near rail and start climbing hand over hand; far above, the nest. Camera: from beside the shroud looking up along it, lens 24.
  (S, cam) => { const E = ship(S, cam, SIDE); const K = krak(S); const Y = you(S, 'determined', [0, 0, 6], 180); E.key(-9, 5, 13.5, 16); kkey(E);
    return (t, d) => { E.update(t); K.pose(gadd(KP.loom, kidle(t))); K.update(t); hug(K, t, 1); const s = lerp(0.03, 0.15, sm(t, 0.2, d)); onShroud(Y, s, 0); Y.pose(climb(t, 1)); face(Y, t, [[0, 'determined']]);
      C(cam, t / d, [-11.6, 2.6, 14.8], [-11.2, 2.8, 14], [-5.2, 4.4, 7.6], [-5, 5.4, 7.4], 24); }; },
  // 12 — Option C: throw it the treasure.
  //   Blocking: YOU throw open the captain's treasure chest on the deck — gold light on your face — and scoop up a double handful of coins. Camera: front low medium, lens 28.
  (S, cam) => { const E = ship(S, cam, SIDE); const K = krak(S); const Y = you(S, 'sly', [8, 0, 1.8], 0); const Ch = chest52(S); Ch.g.position.set(8, 0, 4.6); E.key(9, 5, 12, 10); kkey(E);
    return (t, d) => { E.update(t); K.pose(gadd(KP.loom, kidle(t))); K.update(t); hug(K, t, 1); const o = sm(t, 0.15, 0.6); Ch.open(o); Ch.glow(o);
      Y.pose(ps(idle(t), hit([[0, { lean: 20, rFwd: 50, lFwd: 50, nod: 20 }], [0.6, { lean: 22, rFwd: 40, lFwd: 40, nod: 24 }], [1.3, { lean: 0, rFwd: 70, lFwd: 70, rUp: 14, lUp: 14, nod: 6 }]], t))); face(Y, t, [[0, 'sly'], [0.7, 'sparkle'], [1.5, 'smug']]);
      C(cam, t / d, [11.5, 2.4, 13.4], [10.8, 2.5, 12], [8, 3.4, 3], [8, 3.8, 2.6], 28); }; },
  // 13 — Option D: hide in a barrel.
  //   Blocking: YOU spin on the spot and bolt for the big open barrel, arms flailing. Camera: beside the barrel looking back at you, lens 26.
  (S, cam) => { const E = ship(S, cam, SIDE); const K = krak(S); const Y = you(S, 'terror', [3, 0, 3], 180); const B = dbarrel(S); E.key(-6, 6, 12, 12); kkey(E);
    return (t, d) => { E.update(t); K.pose(gadd(KP.roar, kidle(t))); K.update(t); hug(K, t, 1); const turn = sm(t, 0, 0.35); const go = Math.max(0, t - 0.35); const x = 3 - go * 5.6, z = 3 + go * 0.4;
      place(Y, Math.max(x, BRL[0] + 4), 0, z, lerp(180, -92, turn)); Y.pose(t < 0.35 ? { lean: -10, rUp: 40, lUp: 40 } : flee(t, 1.25)); face(Y, t, [[0, 'terror'], [0.6, 'bigmouth']]);
      C(cam, t / d, [-12, 2.8, 13], [-12.6, 3.0, 13.6], [-6, 3.6, 3.5], [-7, 3.8, 3.5], 26); }; },
  // 14 — Pick one! You have five seconds.  (+5.3 s countdown: grid 0.19–0.43 and ring 0.48–0.62 over the frame, so YOU stay in the bottom third)
  //   Blocking: YOU stand on the deck facing us, looking left / right / up at the nest, deciding, fists clenching; behind you the kraken looms over the rail, tentacles flexing.
  //   Camera: very slow orbit + push from a high-ish angle so you sit low in frame, lens 26.
  (S, cam) => { const E = ship(S, cam, SIDE); const K = krak(S); const Y = you(S, 'thinking', [9, 0, 5], 0); E.key(9, 7, 14, 12); kkey(E);
    return (t, d) => { E.update(t); K.pose(gadd(KP.loom, kidle(t))); K.update(t); hug(K, t, 1);
      Y.pose(ps(idle(t), { turn: Math.sin(t * 1.3) * 34, nod: -4 + (Math.sin(t * 0.65) > 0.8 ? -16 : 0) }, t > d * 0.75 ? { rFwd: 20, lFwd: 20, rUp: 20, lUp: 20 } : {})); face(Y, t, [[0, 'thinking'], [d * 0.35, 'suspicious'], [d * 0.7, 'determined']]);
      C(cam, t / d, [12.5, 10.5, 19], [11, 9.8, 17], [7.5, 8.8, -6], [7.5, 9.2, -8], 26); }; },
];
