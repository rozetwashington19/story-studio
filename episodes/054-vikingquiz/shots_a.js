// Episode 054 (quiz: What Viking Would You Be?) — the loop shot (lines 1 + 44) and lines 2–14: hook, setup, the four option cards, PICK ONE.
import * as THREE from 'three';
import { idle, walk, run, D, seg, hit, track, pinky, SIT, orb44, burst44, dust44, glow44, bucket54, rod54, RF54 } from '../../engine/kit.js';
import { you, runa, chief, vil, ps, ramp, sm, lerp, lv, place, faceCam, hd, hn, lin, sml, shake, rumble, face, clamp01, C, V, allow, world, FRONT, BACK, SIDE, HERO, W0, OC, trem, cheer, flee, inHand,
  wolf, wset, wadd, wmix, wtrack, WP, widle, herd, gplace } from './common.js';

// four option orbs circling a point
export const orbs = (S) => { const O = OC.map(c => orb44(S, c, 0.3)); return (t, c, r = 2.1, k = 1, sp = 2.2) => O.forEach((o, i) => { const a = t * sp + i * Math.PI / 2; o.g.position.set(c[0] + Math.cos(a) * r, c[1] + Math.sin(a * 0.5 + i) * 0.5, c[2] + Math.sin(a) * r * 0.55); o.g.scale.setScalar(k); }); };
export const wkey = (E, W, k = 2.4, i = 1) => { const h = W.headPos(); return E.key(h.x + 3, h.y - 3, h.z + 14, k, i, 0xdfe6ff, 90); };   // soft light on the wolf's face
export const PEN = [[-19.6, 5.6, 80], [-13.4, 5.8, -90], [-17.6, 8.8, 170], [-21.2, 2.2, 50], [-13.6, 9.2, -140]];                        // five goats in the pen: x, z, ry
export const penGoats = (S, n = 5) => { const G = herd(S, n); G.forEach((g, i) => gplace(g, PEN[i][0], 0, PEN[i][1], PEN[i][2])); return G; };
export const RUNA = RF54.runa, HORN = RF54.hornSpot;
// Runa on her stool with the rod: returns an updater (t, bite 0..1)
export const fisher = (S, f = 'happy') => { const R = runa(S, f, [RUNA[0], 0.03, RUNA[2]], 0); const Rd = rod54(S);
  const U = (t, bite = 0, extra = {}) => { R.pose(ps(idle(t), SIT, { rFwd: 52 + bite * 16, lFwd: 48 + bite * 16, rUp: -10, lUp: -10, nod: 6 - bite * 10, tilt: Math.sin(t * 2.2) * 5 * (1 - bite) }, extra)); const p = pinky(R, 'R'); Rd.g.position.set(p.x - 0.5, p.y, p.z + 0.1); Rd.g.rotation.x = -bite * 0.18 + Math.sin(t * 9) * 0.03 * bite; Rd.line(4.3 - bite * 0.5); };
  return { R, Rd, U }; };

// LOOP — the opening frame and the frame the video ends on. u = seconds relative to the cut (line 1 plays u 0 → +2.6, line 44 plays u −d → 0).
//   Blocking: backlit village at sunset, the storm still boiling in the pass. The frost wolf (x 4, z −27) lowers its head over YOU (foreground, 3/4 back, feed bucket in hand, trembling) and snarls;
//   you look up at it, then turn your head toward us. Camera: low slow crane-in from behind your shoulder, lens 20 — a scale shot against the sun.
export const LOOP = (u0) => (S, cam) => { const E = world(S, cam, { ...BACK, storm: 0.8 }); const W = wolf(S, [4, 0, -27]); const Y = you(S, 'terror', [5.5, 0, 7.5], 165); const Bk = bucket54(S); E.key(9, 5, 15, 1.1);
  return (t, d) => { const u = u0 === 0 ? t : t - d; E.update(u + 10); wset(W, u + 10, wtrack([[-3, WP.loom], [-0.5, WP.loom], [0.8, wadd(WP.snarl, { jaw: 0.4 })]], u)); wkey(E, W, 3);
    const turn = sm(u, -1.6, -0.6); Y.pose(ps(idle(u + 10), { nod: -24, turn: lerp(0, 50, turn), rUp: 14, lUp: 26, lean: -6 }, trem(u, 1))); face(Y, u, [[-9, 'gasp'], [-1.0, 'terror']]); inHand(Bk.g, Y, 0.15);
    const p = sm(u, -3.2, 3.0); C(cam, p, [11.5, 2.7, 19], [10.5, 2.3, 16.2], [4.6, 8.6, -4], [4.3, 11.2, -10], 20); if (u > 0.8) rumble(cam, u, 0.6); }; };

export const SHOTS_A = [
  // 2 — Your choice decides the power you unlock.
  //   Blocking: YOU alone in the calm snowy square (longhouse, mountains behind), palms up, four orbs — red, blue, yellow, green — circle you; you follow them, amazed. Camera: front medium, push-in, lens 30.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'ooh', HERO, -8); const O = orbs(S); E.key(3, 6, 14, 0.8);
    return (t, d) => { E.update(t); Y.pose(ps(idle(t), hit([[0, { rFwd: 30, lFwd: 30 }], [0.35, { rFwd: 72, lFwd: 72, rUp: 22, lUp: 22 }]], t), { turn: Math.sin(t * 2.2) * 26, nod: -6 })); face(Y, t, [[0, 'ooh'], [d * 0.5, 'whoa']]);
      O(t + 1, [HERO[0], 5.3, HERO[2]], 2.3, sm(t, 0, 0.3)); C(cam, t / d, [2.6, 4.9, 22], [3.0, 4.8, 20], [4, 4.2, 6], [4, 4.4, 6], 30); }; },
  // 3 — You live in the village of Ravenfjord.
  //   Blocking: scale shot from out on the ice — the longship frozen in on the right, the dragon posts, the longhouse, smoke, the mountains; Chief Bjorn warms his hands at the fire, Helga carries on, Runa skips toward the ice, goats in the pen.
  //   Camera: low over the ice, craning up, lens 20.
  (S, cam) => { const E = world(S, cam, FRONT); const Cf = chief(S, 'stern', [-1.5, 0, -3.5], -70); const H1 = vil(S, 0, 'happy', [14, 0, 4], 200), H2 = vil(S, 1, 'chill', [-2, 0, 12], 90); const R = runa(S, 'happy', [6, 0, 22], 0); const G = penGoats(S);
    return (t, d) => { E.update(t); Cf.pose(ps(idle(t), { rFwd: 60, lFwd: 60, nod: 8 })); place(H1, 14 - t * 1.6, 0, 4 - t * 0.4); H1.pose(walk(t, 1, 26)); place(H2, -2 + t * 1.8, 0, 12); H2.pose(walk(t + 1, 1, 26)); place(R, 6, Math.abs(Math.sin(t * 5)) * 0.5, 22 + t * 2.2); R.pose(ps(walk(t, 1.4, 34), { rUp: 30, lUp: 30 }));
      G.forEach((g, i) => g.pose({ nod: Math.sin(t * 2 + i) * 14, hop: Math.max(0, Math.sin(t * 4 + i * 2)) * 0.2 })); C(cam, t / d, [14, 5, 80], [10, 12, 72], [3, 9, -20], [3, 12, -24], 20); }; },
  // 4 — You only feed the goats. No axe. No helmet.
  //   Blocking: (a) in the goat pen YOU swing the feed bucket and five goats hop around you; (b) close: you pat your bare head (no helmet), shrug at us, and a goat starts chewing your scarf.
  //   Camera: (a) over the fence, 3/4 front, lens 26; (b) front close-up, lens 34.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'happy', [-16, 0, 5], 25); const Bk = bucket54(S); const G = penGoats(S); E.key(-12, 6, 13, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.46]); E.update(t); const sw = Math.sin(t * 5) * (1 - k);
      Y.pose(ps(idle(t), k === 0 ? { rFwd: 40 + sw * 26, rUp: 10, lUp: 16, bodyTurn: sw * 10 } : hit([[d * 0.46, { rFwd: 30 }], [d * 0.58, { lUp: 152, nod: 6 }], [d * 0.78, { lUp: 36, lFwd: 40, rUp: 36, rFwd: 40, tilt: 9 }]], t))); face(Y, t, [[0, 'happy'], [d * 0.5, 'flat'], [d * 0.8, 'tinysmile']]); inHand(Bk.g, Y, 0.15);
      G.forEach((g, i) => g.pose({ hop: Math.max(0, Math.sin(t * 7 + i * 1.9)) * 0.45 * (i === 1 ? 0.2 : 1), nod: i === 1 ? -22 + Math.sin(t * 12) * 8 : -10, turn: Math.sin(t * 1.5 + i) * 12 })); gplace(G[1], -13.7, 0, 5.9, -100);
      if (k === 0) C(cam, q, [-9.2, 4.8, 14.2], [-10.2, 4.6, 13.2], [-16, 3.3, 5], [-16, 3.5, 5], 26); else faceCam(cam, q, hd(Y), 25, { dist: 7.4, lens: 34, side: 0.5, push: 0.8, look: -0.5 }); }; },
  // 5 — Then the mountain starts to shake,
  //   Blocking: (a) the pass between the mountains: a dark snow storm boils up, the ground trembles; (b) in the pen YOU look up from the bucket toward the mountain, the goats freeze mid-chew.
  //   Camera: (a) long lens up the pass, rumble; (b) front close-up from the shed side, lens 32.
  (S, cam) => { const E = world(S, cam, { ...FRONT, storm: 0 }); const Y = you(S, 'happy', [-16, 0, 5], 180); const Bk = bucket54(S); const G = penGoats(S);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); E.storm(sm(t, 0, d * 0.8)); Y.pose(ps(idle(t), hit([[d * 0.5, { nod: 14, rFwd: 30 }], [d * 0.66, { nod: -22, lean: -6 }]], t), trem(t, k))); face(Y, t, [[0, 'happy'], [d * 0.62, 'suspicious'], [d * 0.86, 'gasp']]); inHand(Bk.g, Y, 0.15);
      G.forEach((g, i) => g.pose({ nod: k ? -30 : 0, turn: k ? 0 : Math.sin(t + i) * 10 })); if (k) G.forEach((g, i) => { g.g.rotation.y = Math.PI + (i - 2) * 0.2; });
      if (k === 0) { C(cam, q, [6, 5, 18], [6, 5.6, 14], [0, 46, -300], [0, 52, -300], 30); rumble(cam, t, 0.5 + q); } else { C(cam, q, [-14.4, 4.3, -1.8], [-14.8, 4.4, -1.0], [-16, 4.5, 5], [-16, 4.7, 5], 32); rumble(cam, t, 0.5); } }; },
  // 6 — and a giant frost wolf walks out of the storm.
  //   Blocking: the wolf strides out of the dark cloud in the pass, eyes glowing, straight toward the village; YOU (foreground, back to us, small) stagger backward; Helga runs across the square.
  //   Camera: low in the square looking up the pass, lens 26, rumble on the footfalls.
  (S, cam) => { const E = world(S, cam, { ...BACK, storm: 1 }); const W = wolf(S, [3, 0, -170]); const Y = you(S, 'terror', [0, 0, 12], 180); const H1 = vil(S, 0, 'terror', [-12, 0, -6], 90);
    return (t, d) => { E.update(t); const z = lerp(-175, -70, t / d); W.g.position.z = z; wset(W, t, WP.stand, { neck: -8, nod: 12, jaw: 0.2 }, W.walk(t, 1.15, 28)); E.key(3, 16, z + 26, 4, 1, 0xcfe0ff, 120);
      place(Y, 0, 0, lerp(11, 13.5, sm(t, 0.3, d))); Y.pose(ps(idle(t), { lean: -12, nod: -26, rUp: 50, lUp: 50 }, trem(t, 1.2), { rLeg: Math.sin(t * 9) * 16, lLeg: -Math.sin(t * 9) * 16 })); face(Y, t, [[0, 'gasp'], [0.6, 'terror']]);
      place(H1, -12 + t * 9, 0, -6, 90); H1.pose(flee(t, 1.5)); C(cam, t / d, [6.5, 2.4, 29], [6.2, 2.2, 27], [3.4, 10, -60], [3.4, 13, -70], 26); rumble(cam, t, 0.4 + Math.abs(Math.sin(t * 2.6 * 1.15)) * 0.7); }; },
  // 7 — It's huge. It's hungry. It's taller than the longhouse.
  //   Blocking: (a) worm's-eye from between its paws up the chest to the jaw (huge); (b) its face: it licks its teeth, jaws opening (hungry); (c) it walks past the longhouse, head and shoulders above the dragon gables, Sten and Helga running toward us.
  //   Camera: (a) lens 18 tilt up; (b) lens 40 push; (c) low 3/4 from the square, lens 24.
  (S, cam) => { const E = world(S, cam, { ...SIDE, storm: 0.7 }); const W = wolf(S); const H1 = vil(S, 0, 'terror', [-10, 0, -12], 20), H2 = vil(S, 1, 'bigmouth', [-18, 0, -16], 10);
    return (t, d) => { const [k, q] = seg(t, d, [0.3, 0.6]); E.update(t);
      if (k === 2) { W.g.position.set(-11, 0, lerp(-58, -44, q)); wset(W, t, WP.stand, { neck: 4, nod: 8, jaw: 0.25, hturn: 16 }, W.walk(t, 1, 26)); } else { W.g.position.set(...W0); wset(W, t, k === 1 ? wmix(WP.loom, wadd(WP.loom, { jaw: 0.9, mood: 0.6 }), sm(q, 0.2, 0.7)) : WP.loom); }
      wkey(E, W, 2.6); place(H1, -10 + q * 6, 0, -12 + q * 12 * (k === 2 ? 1 : 0), 30); H1.pose(flee(t, 1.4)); place(H2, -18 + q * 5, 0, -16 + q * 12 * (k === 2 ? 1 : 0), 20); H2.pose(flee(t + 1, 1.4));
      if (k === 0) C(cam, q, [5.5, 1.3, -7], [5.5, 1.8, -9.5], [4, 10, -20], [4, 16, -22], 18); else if (k === 1) { const h = W.headPos(); C(cam, q, [h.x + 3.5, h.y - 5, h.z + 17], [h.x + 2.5, h.y - 4, h.z + 13], [h.x, h.y - 0.5, h.z], [h.x, h.y - 0.5, h.z], 40); }
      else { C(cam, q, [20, 3.4, 8], [22, 3.8, 10], [-22, 11.5, -42], [-22, 12, -42], 24); rumble(cam, t, 0.5); } }; },
  // 8 — And little Runa is ice fishing. She hasn't noticed.
  //   Blocking: (a) out on the ice: Runa on her stool, earmuffs on, humming over her fishing hole — and far behind her the wolf stalking through the village toward the shore; (b) close: she gets a bite and grins, the wolf's head lowering behind her, out of focus.
  //   Camera: (a) low front wide, lens 26, slow push; (b) front close-up, lens 36.
  (S, cam) => { const E = world(S, cam, FRONT); const F = fisher(S); const W = wolf(S, [4, 0, -40]);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); W.g.position.z = lerp(-40, -22, t / d); wset(W, t, WP.loom, W.walk(t, 0.7, 22)); const bite = k ? sm(q, 0.35, 0.6) : 0; F.U(t, bite); face(F.R, t, [[0, 'happy'], [d * 0.7, 'gleeful']]);
      if (k === 0) C(cam, q, [8.6, 2.6, 44.4], [8.1, 2.7, 43], [5.8, 4.4, 34], [5.8, 4.6, 34], 26); else faceCam(cam, q, hd(F.R, -1.5), 0, { dist: 6.2, lens: 36, side: 0.9, push: 0.7, look: 0.1, up: 0.3 }); }; },
  // 9 — So, what do you do?
  //   Blocking: close-up of YOU: you look toward the ice (Runa), then up at the wolf, and set your jaw. Camera: front close-up push, lens 36.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'gasp', HERO, -20); E.key(3, 6, 14, 0.9);
    return (t, d) => { E.update(t); Y.pose(ps(idle(t), trem(t, 0.6), hit([[0, { turn: -44, nod: 4 }], [0.5, { turn: 30, nod: -22, lean: -6 }], [d * 0.72, { turn: 0, nod: -4, rFwd: 24, lFwd: 24 }]], t))); face(Y, t, [[0, 'gasp'], [d * 0.66, 'determined']]);
      faceCam(cam, sm(t, 0, d), hd(Y), -20, { dist: 7.6, lens: 36, side: 0.6, push: 1.0, look: -0.1 }); }; },
  // 10 — Option A: blow the war horn.  (card + dots own the top 30 %: action in the lower two thirds)
  //   Blocking: side-on — YOU sprint to the great war horn and grab the mouthpiece with both hands; the horn curves up and away to the left. Camera: low from the square, lens 22.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'determined', [18, 0, 12], 180);
    return (t, d) => { E.update(t); const w = sm(t, 0, 0.8); place(Y, 18, 0, lerp(12, HORN[2], w), 180); Y.pose(t < 0.8 ? run(t, 1.5, 44) : ps(idle(t), hit([[0.8, { rFwd: 40, lFwd: 40 }], [1.05, { rFwd: 104, lFwd: 104, rUp: -8, lUp: -8, lean: 8 }]], t))); face(Y, t, [[0, 'determined']]);
      C(cam, t / d, [2.5, 2.4, 3.6], [3.4, 2.6, 3.4], [18, 6.0, 3.0], [18, 6.3, 2.8], 20); }; },
  // 11 — Option B: run and grab Runa.
  //   Blocking: seen from the ice: YOU sprint between the two dragon posts toward us, the wolf roaring behind you over the village. Camera: low, pulling back, lens 24.
  (S, cam) => { const E = world(S, cam, SIDE); const W = wolf(S); const Y = you(S, 'determined', [4, 0, 5], 0);
    return (t, d) => { E.update(t); wset(W, t, wtrack([[0, WP.loom], [d * 0.6, WP.roar]], t)); wkey(E, W); const z = lerp(5, 22, t / d); place(Y, 4.4, 0, z, 0); Y.pose(run(t, 1.6, 46)); face(Y, t, [[0, 'determined'], [d * 0.6, 'yell']]); E.key(5, 4, z + 8, 0.9, 0);
      C(cam, t / d, [7.6, 1.9, 31], [7.9, 2.0, 36], [4.4, 6.2, z], [4.4, 6.4, z], 24); }; },
  // 12 — Option C: trick the wolf.
  //   Blocking: YOU face us with a sly grin, tap your temple, then jerk a thumb over your shoulder toward the mountains. Camera: front medium, lens 30.
  (S, cam) => { const E = world(S, cam, SIDE); const W = wolf(S); const Y = you(S, 'sly', HERO, 0); E.key(4, 6, 14, 0.9);
    return (t, d) => { E.update(t); wset(W, t, WP.loom); Y.pose(ps(idle(t), hit([[0, { rFwd: 30 }], [0.4, { rFwd: 128, rUp: 24, tilt: -8 }], [1.1, { rFwd: 128, rUp: 24, tilt: -8 }], [1.45, { rUp: 128, rFwd: 0, turn: 24, tilt: 6 }]], t))); face(Y, t, [[0, 'sly'], [1.3, 'mischief']]);
      C(cam, t / d, [5.4, 3.6, 16.5], [5.0, 3.7, 15.2], [4, 5.6, 6], [4, 5.8, 6], 30); }; },
  // 13 — Option D: hide with the goats.
  //   Blocking: from inside the pen: YOU bolt for the gate, arms flailing; two goats in the foreground watch you come. Camera: low beside the goats, lens 26.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'terror', [3, 0, 6], -90); const G = herd(S, 2); gplace(G[0], -17.5, 0, 8.2, 80); gplace(G[1], -15.6, 0, 4.4, 100); E.key(-12, 5, 10, 0.9);
    return (t, d) => { E.update(t); const x = lerp(3, -8.2, sm(t, 0.1, d)); place(Y, x, 0, 6, -90); Y.pose(flee(t, 1.3)); face(Y, t, [[0, 'terror'], [0.7, 'bigmouth']]); G.forEach((g, i) => g.pose({ nod: -8, turn: Math.sin(t * 2 + i) * 6, tilt: i ? 14 : 0 }));
      C(cam, t / d, [-22, 2.2, 10.6], [-22.6, 2.4, 11], [-10, 4.6, 6], [-10.5, 4.8, 6], 26); }; },
  // 14 — Pick one! You have five seconds.  (+5.3 s countdown: grid 0.19–0.43 and ring 0.48–0.62 over the frame, so YOU stay in the bottom third)
  //   Blocking: YOU stand in the square facing us, looking toward the horn / the ice / the goats / up at the wolf, deciding; behind you the wolf looms, breath steaming.
  //   Camera: very slow orbit + push from a high-ish angle so you sit low in frame, lens 26.
  (S, cam) => { const E = world(S, cam, SIDE); const W = wolf(S); const Y = you(S, 'thinking', [4, 0, 9], 0); E.key(4, 7, 17, 1.1);
    return (t, d) => { E.update(t); wset(W, t, WP.loom, { jaw: 0.15 + Math.max(0, Math.sin(t * 1.4)) * 0.2 }); wkey(E, W);
      Y.pose(ps(idle(t), { turn: Math.sin(t * 1.3) * 36, nod: -4 + (Math.sin(t * 0.65) > 0.8 ? -16 : 0) }, t > d * 0.75 ? { rFwd: 20, lFwd: 20, rUp: 20, lUp: 20 } : {})); face(Y, t, [[0, 'thinking'], [d * 0.35, 'suspicious'], [d * 0.7, 'determined']]);
      C(cam, t / d, [7.5, 10.5, 25], [6, 9.8, 23], [4, 9.0, -4], [4, 9.4, -6], 26); }; },
];
