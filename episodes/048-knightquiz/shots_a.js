// Episode 048 (quiz: What Knight Would You Be?) — the loop shot (lines 1 + 44) and lines 2–14: hook, setup, the four option cards, PICK ONE.
import * as THREE from 'three';
import { idle, walk, run, D, seg, hit, track, talk, lookAt, anticipate, pinky, orb44, burst44, dust44, glow44, lance48, shield48, BM48 } from '../../engine/kit.js';
import { you, wren, king, knight, ps, ramp, sm, lerp, place, faceCam, hd, hold, hn, lin, sml, shake, rumble, face, clamp01, C, V, allow, field, FRONT, BACK, SIDE, DZ, WRENAT, drag, DP, didle, gadd, gmix, gtrack, flapP, flee, horse, HRIDE, onHorse, inHand } from './common.js';

export const OC = [0xff4a4a, 0x4a90ff, 0xffd23a, 0x3ad26a];   // A red, B blue, C yellow, D green
// four option orbs circling a point
export const orbs = (S) => { const O = OC.map(c => orb44(S, c, 0.3)); return (t, c, r = 2.1, k = 1, sp = 2.2) => O.forEach((o, i) => { const a = t * sp + i * Math.PI / 2; o.g.position.set(c[0] + Math.cos(a) * r, c[1] + Math.sin(a * 0.5 + i) * 0.5, c[2] + Math.sin(a) * r * 0.55); o.g.scale.setScalar(k); }); };
export const trem = (t, k = 1) => ({ tilt: Math.sin(t * 31) * 1.6 * k, bob: Math.sin(t * 37) * 0.02 * k, rUp: 6 + Math.sin(t * 29) * 2 * k, lUp: 6 + Math.cos(t * 33) * 2 * k });
const cheer = (t, ph = 0) => ({ rUp: 150 + Math.sin(t * 9 + ph) * 12, lUp: 150 + Math.cos(t * 9 + ph) * 12, bob: Math.abs(Math.sin(t * 6 + ph)) * 0.4, nod: -14 });

// LOOP — the opening frame and the frame the video ends on. u = seconds relative to the cut (line 1 plays u 0 → +2.6, line 44 plays u −d → 0).
//   Blocking: BACK-lit field at sunset. The dragon (x 0, z −16) rears over the jousting track with its wings flung open, smoke curling, roaring down at Wren (centre, tiny, back to us, trembling).
//   YOU (left foreground, 3/4 back) look up at it, then turn your head toward us. Camera: low, slow crane-in from behind your shoulder, lens 20 — a scale shot against the sun.
export const LOOP = (u0) => (S, cam) => { const E = field(S, cam, BACK); const G = drag(S); const Y = you(S, 'terror', [-5.2, 0, 13], 160); const W = wren(S, 'terror', [0.6, 0, 5], 180); E.key(-5, 6, 18, 18); E.key(-4, 14, 20, 120, 0xffc890, 60); E.panic(1);
  return (t, d) => { const u = u0 === 0 ? t : t - d; E.update(u + 10);
    G.pose(gadd(gtrack([[-3, DP.loom], [-0.6, DP.loom], [0.9, DP.roar]], u), didle(u + 10), flapP(u + 10, 0.5, sm(u, -0.6, 0.9) * 0.4))); G.smoke(u, 1 - sm(u, 0.3, 0.9)); G.update(u + 10); G.mood(1);
    const turn = sm(u, -1.6, -0.6); Y.pose(ps(idle(u + 10), { nod: -22, turn: lerp(0, 50, turn), rUp: 20, lUp: 26, lean: -6 }, trem(u, 1))); face(Y, u, [[-9, 'gasp'], [-1.0, 'terror']]);
    W.pose(ps(idle(u + 10), { nod: -30, rUp: 28, lUp: 28 }, trem(u, 1.6)));
    const p = sm(u, -3.2, 2.8); C(cam, p, [-4.5, 2.6, 30], [-4, 2.1, 26], [-1, 9, 0], [0, 12.5, -8], 20); if (u > 0.9) rumble(cam, u, 0.6); }; };

export const SHOTS_A = [
  // 2 — Your choice decides the power you unlock.
  //   Blocking: YOU alone on the calm field before it all happens (pennants, the stand behind), palms up, four orbs — red, blue, yellow, green — circle you; you follow them, amazed. Camera: front medium, push-in, lens 30.
  (S, cam) => { const E = field(S, cam, FRONT); const Y = you(S, 'ooh', [6, 0, 18], -10); const O = orbs(S); E.key(8, 6, 26, 12);
    return (t, d) => { E.update(t); Y.pose(ps(idle(t), hit([[0, { rFwd: 30, lFwd: 30 }], [0.35, { rFwd: 72, lFwd: 72, rUp: 22, lUp: 22 }]], t), { turn: Math.sin(t * 2.2) * 26, nod: -6 })); face(Y, t, [[0, 'ooh'], [d * 0.5, 'whoa']]);
      O(t + 1, [6, 5.3, 18], 2.3, sm(t, 0, 0.3)); C(cam, t / d, [4.8, 4.9, 31.5], [5.3, 4.8, 29.5], [6, 4.4, 18], [6, 4.6, 18], 30); }; },
  // 3 — It's tournament day at Castle Brightmoor.
  //   Blocking: (a) scale shot: the full stand cheering, pennants snapping, Castle Brightmoor on its hill behind — crane up from behind the tilt barrier, lens 20.
  //   (b) two knights charge each other along the track on horses (red from the left, green from the right), lances down — tracking low from the side, lens 26.
  (S, cam) => { const E = field(S, cam, FRONT); const K1 = knight(S, 0, 'cocky', [0, 0, 0], 90), K2 = knight(S, 1, 'determined', [0, 0, 0], -90); const H1 = horse(S, [-30, 0, 2.5], 90), H2 = horse(S, [30, 0, -2.5], -90);
    const L1 = lance48(S, { col: '#c83a3a' }), L2 = lance48(S, { col: '#2a8a5a' }); const ki = king(S, 'happy', [BM48.box[0], 11.2, BM48.box[1] - 2], 0); E.key(0, 8, 14, 10);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); ki.pose(ps(idle(t), cheer(t))); const x1 = -26 + t * 9, x2 = 26 - t * 9;
      H1.root.position.x = x1; H2.root.position.x = x2; H1.pose({ gallop: 1, phase: t * 9, neck: 10 }); H2.pose({ gallop: 1, phase: t * 9 + 1, neck: 10 });
      onHorse(H1, K1); onHorse(H2, K2); K1.pose(ps(HRIDE, { rFwd: 58, rUp: 6, lFwd: 40 })); K2.pose(ps(HRIDE, { rFwd: 58, rUp: 6, lFwd: 40 }));
      inHand(L1.g, K1, 90 - 8, -4); inHand(L2.g, K2, -90 + 8, -4);
      if (k === 0) C(cam, q, [2, 3.5, 34], [0, 13, 30], [0, 8, -20], [0, 26, -120], 20); else C(cam, q, [x1 - 2, 5, 32], [x1 + 1, 5, 31], [x1 + 8, 5, 0], [x1 + 10, 5.2, 0], 24); }; },
  // 4 — You're only the stable kid. No armor. No sword.
  //   Blocking: by the water trough, YOU haul a bucket while the old plow horse (straw hat) noses your shoulder; you set it down, wipe your brow, then show us your empty hands with a shrug.
  //   Camera: front 3/4 medium, slow push, lens 28; the stand + pennants behind.
  (S, cam) => { const E = field(S, cam, FRONT); const [WX, WZ] = BM48.trough; const Y = you(S, 'happy', [WX - 1, 0, WZ + 3.4], 0); const H = horse(S, [WX + 7.5, 0, WZ - 1], -60); E.key(WX, 6, WZ + 12, 12);
    const bucket = new THREE.Group(); S.add(bucket); const bm = new THREE.MeshStandardMaterial({ color: 0x7a5a38, roughness: 0.8 }); const b1 = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.34, 0.7, 14), bm); b1.position.y = -0.4; bucket.add(b1);
    return (t, d) => { E.update(t); const set = sm(t, 0.5, 0.9); Y.pose(ps(idle(t), hit([[0, { rUp: -6, rFwd: 8, lean: 6, bodyTilt: -6 }], [0.9, { rUp: 2, rFwd: 0, lean: 0 }], [1.3, { lFwd: 120, lUp: 20, nod: -4 }], [d * 0.62, { lFwd: 120, lUp: 20 }], [d * 0.72, { rFwd: 40, lFwd: 40, rUp: 36, lUp: 36, tilt: 8 }]], t)));
      face(Y, t, [[0, 'happy'], [1.2, 'exhausted'], [d * 0.66, 'flat']]); const hp = pinky(Y, 'R'); bucket.position.set(hp.x, lerp(hp.y, 0.75, set), hp.z + 0.2);
      H.pose({ neck: 20 + Math.sin(t * 1.4) * 8, head: 10, tail: Math.sin(t * 3) * 10 }); C(cam, t / d, [WX + 3.6, 4.6, WZ + 16], [WX + 2.8, 4.5, WZ + 14], [WX + 1, 4.0, WZ + 2.4], [WX + 1, 4.2, WZ + 2.4], 28); }; },
  // 5 — Then a shadow sweeps over the field,
  //   Blocking: (a) from the cheering crowd's level, looking up: the dragon's dark shape crosses the sky over the stand, wings beating, its shadow sliding over the spectators; (b) low angle on YOU (by the trough) as it passes over you — you look up, gasp.
  //   Camera: (a) low wide, lens 20, tilting with it; (b) low behind-left of you looking up past your head, lens 22.
  (S, cam) => { const E = field(S, cam, FRONT); const G = drag(S, [60, 34, -20], -90, 0.8); const Y = you(S, 'happy', [8, 0, 14], 150); E.key(8, 6, 22, 14);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const x = 70 - t * 36; G.root.position.set(x, 36 - t * 2, k ? 0 : -24); G.pose(gadd(DP.fly, flapP(t, 0.7, 1))); G.update(t); E.panic(sm(t, 0.4, 1.4));
      Y.pose(ps(idle(t), k ? { nod: -38, turn: lerp(-30, 20, q), lUp: 10, rFwd: 60, rUp: 30 } : {})); face(Y, t, [[0, 'happy'], [d * 0.5, 'gasp']]);
      if (k === 0) C(cam, q, [-6, 3, 26], [-6, 2.6, 24], [x + 10, 24, -24], [x - 4, 28, -24], 20); else C(cam, q, [4.2, 1.6, 22], [4.6, 1.5, 21], [x + 6, 30, -4], [x - 2, 30, -4], 22); }; },
  // 6 — and a dragon lands right on the jousting track.
  //   Blocking: the dragon drops out of the sky onto the track, wings beating, legs braced; the ground shakes on impact, dust ring rolls out, pennants whip, crowd scatters.
  //   Camera: low wide from the track, lens 20, tilting down with the dragon; shake on the landing.
  (S, cam) => { const E = field(S, cam, SIDE); const G = drag(S); const dr = dust44(S, 34, 0xd8c098); const land = 1.35;
    return (t, d) => { E.update(t); E.panic(1); const y = 26 * Math.pow(1 - sm(t, 0, land), 1.6); G.root.position.y = y; const after = t > land;
      G.pose(gadd(gtrack([[0, gadd(DP.fly, { legs: [-10, -10, -20, -20] })], [land, gmix(DP.stand, { crouch: 0.6 }, 0.6)], [land + 0.7, DP.loom]], t), after ? didle(t) : flapP(t, 1.1, 1), { wing: [after ? 30 * (1 - sm(t, land, land + 0.8)) : 0, after ? sm(t, land, land + 0.9) * 0.6 : 0] }));
      G.update(t); G.mood(1); dr(t, [0, 0, DZ + 2], land, 18, 1.6); C(cam, t / d, [-12, 2.2, 30], [-10, 1.6, 28], [0, 22, -14], [0, 10, -14], 20); shake(cam, t, land, 2.2, 0.9); }; },
  // 7 — It's huge. It's hungry. And it's breathing smoke.
  //   Blocking: (a) from the ground between its forefeet, looking straight up the chest to the head (huge); (b) its head lowers toward us, lips curl, smoke pours from both nostrils, eyes flare (hungry).
  //   Camera: (a) worm's-eye, lens 18, slow tilt; (b) close 3/4 on the head, lens 34, push.
  (S, cam) => { const E = field(S, cam, SIDE); const G = drag(S); E.panic(1);
    return (t, d) => { const [k, q] = seg(t, d, [0.38]); E.update(t); G.pose(gadd(k ? gtrack([[0, DP.loom], [1.0, gadd(DP.stand, { head: [10, 0, 0], jaw: 0.35 })]], t - d * 0.38) : DP.loom, didle(t))); G.smoke(t, k); G.eyes(0.8 + 0.2 * Math.sin(t * 6)); G.mood(1); G.update(t);
      if (k === 0) C(cam, q, [2, 1.2, DZ + 22], [1.5, 1.4, DZ + 20], [0, 9, DZ + 10], [0, 16, DZ + 8], 18); else { const h = G.headPos(); C(cam, q, [h.x + 8, h.y + 0.4, h.z + 9], [h.x + 6.5, h.y + 0.2, h.z + 7.6], [h.x, h.y - 0.6, h.z + 1], [h.x, h.y - 0.6, h.z + 1], 34); } }; },
  // 8 — And little Prince Wren is stuck in its path.
  //   Blocking: Wren (tiny, crown slipping) stands frozen on the track, facing us, while the dragon's head lowers behind him, nostrils smoking over his crown. He glances back up — terror.
  //   Camera: front low medium on Wren with the head looming above/behind, lens 26, slow push.
  (S, cam) => { const E = field(S, cam, SIDE); const G = drag(S); const W = wren(S, 'nervous', WRENAT, 0); E.key(0, 4, 16, 16); E.panic(1);
    return (t, d) => { E.update(t); G.pose(gadd(gtrack([[0, DP.loom], [d * 0.8, gadd(DP.stand, { neck: [-10, 0], head: [18, 0, 0], jaw: 0.2 })]], t), didle(t))); G.smoke(t, 1); G.update(t); G.mood(1);
      W.pose(ps(idle(t), trem(t, 1.4), hit([[0, {}], [d * 0.45, { turn: 0 }], [d * 0.6, { turn: 70, nod: -30, rUp: 30, lUp: 30 }]], t))); face(W, t, [[0, 'nervous'], [d * 0.58, 'terror']]);
      C(cam, t / d, [1.6, 2.4, 22.5], [1.3, 2.5, 21], [0, 6.5, 4], [0, 7.2, 2], 26); }; },
  // 9 — So, what do you do?
  //   Blocking: close-up of YOU (by the trough) as the roar hits — your hair blows back, you grip your gloves and look from Wren to the dragon. Camera: front close-up push, lens 36.
  (S, cam) => { const E = field(S, cam, SIDE); const Y = you(S, 'gasp', [10, 0, 16], -38); E.key(6, 6, 24, 14); E.panic(1);
    return (t, d) => { E.update(t); Y.pose(ps(idle(t), trem(t, 0.6), hit([[0, { lean: -8, nod: -10 }], [0.5, { turn: -30, nod: -6, rFwd: 30, lFwd: 30 }], [d * 0.7, { turn: 10, nod: -16 }]], t))); face(Y, t, [[0, 'gasp'], [d * 0.6, 'determined']]);
      faceCam(cam, sm(t, 0, d), hd(Y), -38, { dist: 6.2, lens: 36, side: 0.6, push: 1.2 }); }; },
  // 10 — Option A: grab a lance and charge it.  (card + dots own the top 30 %: action in the lower two thirds)
  //   Blocking: YOU run to the lance rack, yank a striped lance free and swing it level at the dragon in the background. Camera: low 3/4, lens 26, tracking.
  (S, cam) => { const E = field(S, cam, SIDE); const G = drag(S); const [RX, RZ] = BM48.rack; const Y = you(S, 'determined', [RX + 4, 0, RZ + 7], -150); const L = lance48(S, { col: '#c83a3a' }); E.key(RX, 5, RZ + 10, 14); E.panic(1);
    return (t, d) => { E.update(t); G.pose(gadd(DP.loom, didle(t))); G.update(t); const w = sm(t, 0, 0.8); place(Y, lerp(RX + 4, RX + 1.2, w), 0, lerp(RZ + 7, RZ + 2.2, w), lerp(-150, -120, sm(t, 0.9, 1.4)));
      Y.pose(ps(t < 0.8 ? run(t, 1.2, 40) : idle(t), hit([[0.8, { rFwd: 110, rUp: 10 }], [1.1, { rFwd: 140, rUp: 6, lean: -6 }], [1.6, { rFwd: 70, lFwd: 60, rUp: -8, lean: 10 }]], t))); face(Y, t, [[0, 'determined'], [1.2, 'furious']]);
      const g = sm(t, 1.05, 1.6); if (t > 1.0) inHand(L.g, Y, lerp(-180, -120, g), lerp(80, -4, g)); else { L.g.position.set(RX - 1.5, 5.5, RZ - 0.2); L.g.rotation.set(-Math.PI / 2 - 0.12, 0, 0); }
      C(cam, t / d, [RX + 13, 3.4, RZ + 4], [RX + 12, 3.5, RZ + 3.6], [RX + 1.5, 4.2, RZ + 3], [RX + 1, 4.4, RZ + 3], 26); }; },
  // 11 — Option B: protect Wren with a shield.
  //   Blocking: YOU snatch a round shield off the rack and sprint toward Wren on the track, shield up. Camera: tracking alongside, lens 24.
  (S, cam) => { const E = field(S, cam, SIDE); const G = drag(S); const Y = you(S, 'determined', [16, 0, 14], -100); const W = wren(S, 'terror', WRENAT, 0); const Sh = shield48(S); E.key(8, 6, 20, 14); E.panic(1);
    return (t, d) => { E.update(t); G.pose(gadd(DP.loom, didle(t))); G.update(t); const x = 16 - t * 4.2; place(Y, x, 0, 14 - t * 1.4, -105); Y.pose(ps(run(t, 0.75, 40), { lFwd: 80, lUp: 10, rFwd: 10 })); face(Y, t, [[0, 'determined']]);
      W.pose(ps(idle(t), trem(t, 1.2), { nod: -10 })); const p = pinky(Y, 'L'); Sh.g.position.set(p.x - 0.6, p.y + 0.2, p.z + 0.2); Sh.g.rotation.set(0, -Math.PI / 2 + 0.3, 0);
      C(cam, t / d, [x + 2, 3.2, 27], [x - 2, 3.4, 26], [x - 3, 4, 12], [x - 6, 4.4, 11], 24); }; },
  // 12 — Option C: jump onto its back.
  //   Blocking: YOU sprint at the dragon's swinging tail from behind-left and leap at it, arms out. Camera: low side, lens 22, the whole beast in frame.
  (S, cam) => { const E = field(S, cam, SIDE); const G = drag(S); const Y = you(S, 'cocky', [-22, 0, -14], 140); E.key(-18, 6, 0, 14); E.panic(1);
    return (t, d) => { E.update(t); G.pose(gadd(DP.loom, didle(t))); G.update(t); const jump = sm(t, 1.0, 1.7); const x = lerp(-22, -12, sm(t, 0, 1.0)) + jump * 5, z = lerp(-14, -22, sm(t, 0, 1.0)) - jump * 3;
      place(Y, x, Math.sin(jump * Math.PI) * 4.5 + jump * 3, z, 120); Y.pose(ps(t < 1.0 ? run(t, 1.4, 46) : hit([[1.0, { rLeg: 40, lLeg: -30, lean: 18, rUp: 140, lUp: 140 }], [1.4, { rLeg: 30, lLeg: 30, rUp: 100, lUp: 100, lean: 8 }]], t))); face(Y, t, [[0, 'cocky'], [1.0, 'gleeful']]);
      C(cam, t / d, [-32, 9, -6], [-31, 9.4, -7], [-11, 6, -20], [-9, 7, -21], 26); }; },
  // 13 — Option D: run away and hide.
  //   Blocking: YOU spin on the spot and flee toward the striped tents, arms flailing, past the hay bales. Camera: front, backing away, lens 26.
  (S, cam) => { const E = field(S, cam, SIDE); const G = drag(S); const [HX, HZ] = BM48.hay; const Y = you(S, 'terror', [-6, 0, 12], 180); E.key(-12, 6, 24, 14); E.panic(1);
    return (t, d) => { E.update(t); G.pose(gadd(DP.roar, didle(t))); G.update(t); const turn = sm(t, 0, 0.35); const go = Math.max(0, t - 0.35); const x = -6 - go * 6.5, z = 12 + go * 5.5;
      place(Y, x, 0, z, lerp(180, -50, turn)); Y.pose(t < 0.35 ? { lean: -10, rUp: 40, lUp: 40 } : flee(t, 1.25)); face(Y, t, [[0, 'terror'], [0.6, 'bigmouth']]);
      C(cam, t / d, [x - 9, 3.4, z + 9], [x - 10, 3.4, z + 9.6], [x, 3.8, z], [x - 1, 3.8, z], 26); }; },
  // 14 — Pick one! You have five seconds.  (+5.3 s countdown: grid 0.19–0.43 and ring 0.48–0.62 over the frame, so YOU stay in the bottom third)
  //   Blocking: YOU stand on the track facing us, looking left/right, deciding, fists clenching; behind you the dragon looms, breathing smoke, with Wren small at its feet.
  //   Camera: very slow orbit + push from a high-ish angle so you sit low in frame, lens 26.
  (S, cam) => { const E = field(S, cam, SIDE); const G = drag(S); const Y = you(S, 'thinking', [2, 0, 22], 0); const W = wren(S, 'terror', [-3, 0, 8], 180); E.key(2, 7, 30, 16); E.panic(1);
    return (t, d) => { E.update(t); G.pose(gadd(DP.loom, didle(t))); G.smoke(t, 1); G.update(t); G.mood(1); W.pose(ps(idle(t), trem(t, 1.2)));
      Y.pose(ps(idle(t), { turn: Math.sin(t * 1.3) * 34, nod: -4 }, t > d * 0.75 ? { rFwd: 20, lFwd: 20, rUp: 20, lUp: 20 } : {})); face(Y, t, [[0, 'thinking'], [d * 0.35, 'suspicious'], [d * 0.7, 'determined']]);
      C(cam, t / d, [6, 12, 40], [3, 11, 36.5], [1, 10, 6], [1, 10.5, 4], 26); }; },
];
