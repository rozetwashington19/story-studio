// Episode 058 (quiz: What Ninja Would You Be?) — lines 15–43: the four paths (A Cyclone, B Shadowstep, C Legion, D Downsize) and the recap.
import * as THREE from 'three';
import { idle, walk, run, talk, D, seg, hit, track, pinky, SIT, HUDDLE, POSES, burst44, aura44, dust44, glow44, tornado58, tiles58, puff58, flash58, zzz58, bomb58, riceball58, basket58, cup58, MF58 } from '../../engine/kit.js';
import { you, suki, master, nin, oni, OP, OS, ps, ramp, sm, lerp, lv, lp, place, faceCam, hd, hp, sp, shake, rumble, face, clamp01, C, V, allow, world, FRONT, BACK, SIDE, HERO, O0, SK, BK, SW, TOP, RED, BLUE, GOLD, GREEN, trem, flee, inHand, hold, broom, okey } from './common.js';
import { sleeper, SLEEP } from './shots_a.js';

const UA = [3, 0, 8];                                        // where YOU stand for the unlock cards
const unlockCam = (cam, p, U) => C(cam, p, [U[0] + 2.6, 2.1, U[2] + 10.2], [U[0] + 2.2, 2.2, U[2] + 9.5], [U[0], 5.3, U[2]], [U[0], 5.35, U[2]], 22);
const TOE = [3.0, 0, -17.4];                                 // where YOU stand to whack the ogre's left big toe
const TC = [3, 0, -12];                                      // the centre of the tornado
const CARRY = { lFwd: 80, lUp: -10, rFwd: 72, rUp: -20 };
const carry = (Y, R, t = 0, dy = 0.4) => { const a = Y.root.rotation.y, p = Y.root.position; const lx = -1.25, lz = 1.2; R.root.position.set(p.x + lx * Math.cos(a) + lz * Math.sin(a), p.y + dy, p.z - lx * Math.sin(a) + lz * Math.cos(a)); R.root.rotation.y = a; R.pose(ps(SLEEP, { rLeg: 30, lLeg: 30, nod: Math.sin(t * 1.6) * 3 })); };
const tipOf = (O) => { O.root.updateMatrixWorld(true); return O.club.localToWorld(new THREE.Vector3(0, 3.1, 0)); };
const B2 = [-5.4, 0, -5.6];                                   // where you stand up with Suki in your arms
const BEHIND = [3, 0, -37];                                   // "behind it": between the ogre and the broken gate
const GRID = (i) => [-15.6 + (i % 7) * 4.6, 0, -1.5 + Math.floor(i / 7) * 4.5];   // 28 of you: 4 rows of 7
const OD = [11, 0, -8];                                       // where the ogre stands to lift the basket
const YD = 195;                                               // YOU under the basket face the ogre
const T0 = [14.07, 0, 5.52], TS = 0.18;                       // the mouse-sized ogre + its scale
const tiny = (S, f = 'furious') => oni(S, f, T0, -15, TS, 'oni');
const dropBasket = (E) => { E.basket.position.set(9, 2.2, 17); E.basket.rotation.set(0, 0, 1.45); };
const HID = { ...HUDDLE, nod: 10 };
const sit = (Y) => { Y.root.position.set(BK[0], -1.45, BK[2]); Y.root.rotation.y = YD * D; };

export const SHOTS_B = [
  // ===== A · FIGHT IT WITH YOUR BROOM → CYCLONE =====
  // 15 — If you picked A, you charge with your broom.
  //   Blocking: YOU sprint up the courtyard with the broom levelled like a lance, straight at two red shins; the ogre looks down, bored. Camera: low from the east side, tracking, lens 24.
  (S, cam) => { const E = world(S, cam, SIDE); const O = oni(S, 'eyebrow'); const Y = you(S, 'furious', HERO, 180); const Br = broom(S);
    return (t, d) => { E.update(t); O.U(t, OP.loom); okey(E, O); const z = lerp(8, -14.5, sm(t, 0, d * 1.05)); place(Y, 3, 0, z, 180); Y.pose(ps(run(t, 1.7, 46), { rFwd: 70, lFwd: 50, rUp: -10 })); face(Y, t, [[0, 'furious'], [d * 0.5, 'yell']]); hold(Br, Y, 1.5, -1.0);
      C(cam, t / d, [15, 2.4, 6], [14, 2.7, -6], [2.4, 5.6, z - 3], [2, 6.4, z - 5], 24); }; },
  // 16 — You whack its toe. It doesn't even blink.
  //   Blocking: (a) side-on at ground level: YOU swing the broom overhead and bring it down on one enormous red toe — the bristles just bend; (b) the ogre's face, far above: one slow look down, completely unimpressed.
  //   Camera: (a) low from the east, lens 26; (b) low looking up at the face, lens 40.
  (S, cam) => { const E = world(S, cam, SIDE); const O = oni(S, 'unimpressed'); const Y = you(S, 'furious', TOE, 180); const Br = broom(S); const b = burst44(S, 14, 0xffe0a0); allow(S, ['you', 'oni']); E.key(8, 4, -24, 1.1);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const w = d * 0.26; O.U(t, OP.loom, { nod: 8 }); okey(E, O, 3); face(O, t, [[0, 'unimpressed'], [d * 0.8, 'flat']]);
      Y.pose(ps(idle(t), hp([[0, { rFwd: 60, lFwd: 40 }], [w - 0.12, { rFwd: 172, lFwd: 150, lean: -10 }], [w, { rFwd: 58, lFwd: 50, lean: 22 }], [w + 0.5, { rFwd: 50, lFwd: 40, lean: 10 }]], t))); face(Y, t, [[0, 'furious'], [w + 0.3, 'stunned']]);
      hold(Br, Y, sp([[0, { a: 1.2 }], [w - 0.12, { a: -0.5 }], [w, { a: 1.75 }], [w + 0.15, { a: 1.6 }]], t).a, -0.9); b(t, [2.6, 0.8, -21.2], w, { speed: 5, size: 0.4, life: 0.5 });
      if (k === 0) { C(cam, q, [11.5, 1.9, -24.5], [10.8, 2.0, -24], [3, 3.2, -18.8], [3, 3.5, -18.8], 24); shake(cam, t, w, 0.4, 0.3); } else { const h = hd(O); C(cam, q, [h[0] + 4, h[1] - 8, h[2] + 27], [h[0] + 3.4, h[1] - 7, h[2] + 24], [h[0], h[1] - 0.6, h[2] + 4], [h[0], h[1] - 0.6, h[2] + 4], 40); } }; },
  // 17 — So you swing harder, and you start to spin.
  //   Blocking: YOU step back, wind up and swing the broom flat — it misses, the swing carries you round, and round again, faster each turn; petals begin to follow the broom. Camera: front medium, slow push, lens 30.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'furious', TC, 20); const Br = broom(S); const tn = tornado58(S, RED, 160); E.key(4, 5, -2, 1.0);
    return (t, d) => { E.update(t); const st = 0.5; const a = t < st ? 20 - 50 * sm(t, 0.1, st) : -30 + 130 * (t - st) + 170 * (t - st) * (t - st); place(Y, ...TC, a); const spn = sm(t, st, d);
      Y.pose(ps(idle(t), hp([[0, { rFwd: 50, lFwd: 30 }], [st, { rFwd: 86, rUp: 50, lFwd: 20, lUp: 40, lean: 6 }]], t), { bob: Math.abs(Math.sin(t * 9)) * 0.12 * spn })); face(Y, t, [[0, 'furious'], [st + 0.6, 'whoa'], [d * 0.8, 'bugeyes']]);
      hold(Br, Y, 1.5, -0.9); tn(t, [TC[0], 0, TC[2]], spn * 0.3, { h: 9, r: 4.5 }); C(cam, t / d, [5.6, 3.3, 0], [5.0, 3.6, -1.8], [3, 4.2, -12], [3, 4.6, -12], 30); }; },
  // 18 — Faster, and faster. You can't stop.
  //   Blocking: YOU are a blur with a dizzy face, the broom a propeller; a red-pink funnel of petals climbs around you and the lantern strings whip. Camera: starts close, pulls back and tilts up as the funnel grows, lens 26, building shake.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'dizzy', TC, 0); const Br = broom(S); const tn = tornado58(S, RED, 300), au = aura44(S, 60, RED); E.key(5, 5, -3, 1.0);
    return (t, d) => { E.update(t * 2); const a = 600 * t + 420 * t * t; place(Y, ...TC, a); Y.pose({ rFwd: 86, rUp: 60, lUp: 70, lean: 4, bob: Math.abs(Math.sin(t * 22)) * 0.15 }); face(Y, t, [[0, 'dizzy']]); hold(Br, Y, 1.5, -0.9);
      const k = lerp(0.3, 0.8, sm(t, 0, d)); tn(t, [TC[0], 0, TC[2]], k, { h: 30, r: 7, speed: 12 }); au(t, [TC[0], 0.5, TC[2]], 1, 3, 8, 0.5);
      C(cam, sm(t, 0, d), [5.4, 3.4, -4.4], [9.5, 3.2, 5], [3, 4.4, -12], [3, 11, -12], 26); rumble(cam, t, 0.3 + t * 0.5); }; },
  // 19 — The wind lifts petals, roof tiles, and one giant ogre.
  //   Blocking: (a) wide: a full tornado stands in the courtyard, petals pouring into it from every cherry tree; (b) low, looking up the funnel: dark roof tiles circle overhead; (c) the ogre's feet leave the ground — it goes round the funnel, arms flailing, terrified.
  //   Camera: (a) wide low from the south, lens 20; (b) worm's-eye, lens 18; (c) low 3/4 craning up with it, lens 22. Shake all through.
  (S, cam) => { const E = world(S, cam, SIDE); const O = oni(S, 'gasp'); const tn = tornado58(S, RED, 300), tl = tiles58(S, 40); const TW = [2, 0, -16];
    return (t, d) => { const [k, q] = seg(t, d, [0.28, 0.56]); E.update(t * 2.5); tn(t, TW, 1, { h: 60, r: 11, speed: 11 }); tl(t, [TW[0], 4, TW[2]], k === 0 ? 0 : 1, { h: 34, r: 13, speed: 4 });
      if (k < 2) { place(O, ...O0, 0); O.U(t, OP.stand, { rUp: 30, lUp: 40, lean: -8, nod: -10 }, trem(t, 2)); face(O, t, [[0, 'gasp']]); }
      else { const a = q * 5.5 + 1.2, rr = 8 + q * 3; place(O, TW[0] + Math.sin(a) * rr, sm(q, 0, 1) * 20, TW[2] + Math.cos(a) * rr - 4); O.root.rotation.set(Math.sin(q * 9) * 0.5, a + 1.4, 0.5 * q); O.pose({ rUp: 110 + Math.sin(t * 14) * 30, lUp: 110 + Math.cos(t * 13) * 30, rLeg: Math.sin(t * 11) * 40, lLeg: -Math.sin(t * 11) * 40 }); face(O, t, [[0, 'terror']]); }
      okey(E, O, 3);
      if (k === 0) C(cam, q, [10, 2.6, 30], [9, 3.2, 27], [2, 14, -16], [2, 20, -16], 20); else if (k === 1) C(cam, q, [8, 1.4, -4], [7, 1.6, -6], [2, 20, -15], [2, 30, -16], 18); else C(cam, q, [16, 3, 16], [15, 4, 14], [2, 12, -18], [2, 22, -20], 22);
      rumble(cam, t, 1.2); }; },
  // 20 — It spins up into the clouds, and it's gone.
  //   Blocking: seen from the courtyard: the ogre corkscrews up the funnel, out of the top and away into the sunset clouds, shrinking to a twinkle; the funnel thins out and YOU wobble to a stop, dizzy.
  //   Camera: tilts up and away with the ogre, lens 26.
  (S, cam) => { const E = world(S, cam, SIDE); const O = oni(S, 'terror', [2, 20, -16]); const Y = you(S, 'dizzy', TC, 0); const Br = broom(S); const tn = tornado58(S, RED, 300); const tw = glow44(0xffffff, 1, 1); S.add(tw); E.key(6, 5, -4, 1.0);
    return (t, d) => { E.update(t); const u = sm(t, 0, d * 0.72); const a = u * 9; const p = [lerp(2, -150, u * u) + Math.sin(a) * 10 * (1 - u), lerp(20, 330, Math.sin(u * 1.5708)), lerp(-16, -520, u * u) + Math.cos(a) * 10 * (1 - u)]; place(O, ...p); O.root.rotation.set(t * 6, t * 4, 0.6); O.pose({ rUp: 120, lUp: 120, rLeg: 40, lLeg: -30 }); O.root.visible = u < 0.995;
      const tk = t - d * 0.72; tw.visible = tk > 0; tw.position.set(...p); tw.scale.setScalar(Math.max(0.01, 1 - Math.abs(tk - 0.2) / 0.2) * 46);
      tn(t, [TC[0], 0, TC[2]], 1 - sm(t, 0.2, d * 0.8), { h: 60, r: 9 }); place(Y, ...TC, 600 * (1 - Math.exp(-t * 1.6)) + 20); Y.pose(ps(idle(t), { rFwd: 40, rUp: 30, lUp: 40, tilt: Math.sin(t * 5) * 10, bodyTilt: Math.sin(t * 4) * 6 })); hold(Br, Y, 0.4, -1.4);
      C(cam, u, [9, 2.6, 2], [8.4, 2.4, 0.6], [2.6, 10, -14], [p[0] * 0.55, p[1] * 0.55 + 8, -90], 26); }; },
  // 21 — You are Cyclone. Wind powers, unlocked!   (unlock card: the face stays under y 0.50)
  //   Blocking: hero low angle: YOU in a red headband plant the broom like a staff, wobble once (still dizzy), then grin and hold out your left palm — a little tornado of petals spins on it; Master Oko and a student stare behind you.
  //   Camera: low front, lens 22, slow push.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'dizzy', UA, 0, { band: 0xff4a4a }); const Br = broom(S); const au = aura44(S, 70, RED), tn = tornado58(S, RED, 120); const M1 = master(S, 'whoa', [-3.4, 0, -1.5], 15), N1 = nin(S, 0, 'whoa', [10.2, 0, -1.5], -15); E.key(5, 4, 17, 1.0);
    return (t, d) => { E.update(t); const y2 = d * 0.34; Y.pose(ps(idle(t), hp([[0, { rFwd: 40, rUp: 14, tilt: 12, bodyTilt: 6 }], [y2 - 0.1, { rFwd: 40, rUp: 14, tilt: -8, bodyTilt: -4 }], [y2 + 0.15, { rFwd: 40, rUp: 14, lFwd: 78, lUp: 18 }]], t))); face(Y, t, [[0, 'dizzy'], [y2, 'cocky']]); Y.band.wave(t); hold(Br, Y, 0.05, -1.5);
      const pl = pinky(Y, 'L'); tn(t, [pl.x, pl.y + 0.1, pl.z], sm(t, y2, y2 + 0.5), { h: 3.4, r: 1.1, speed: 12 }); au(t, [UA[0], 1.2, UA[2]], 1, 2.4, 6, 0.4);
      M1.pose(ps(idle(t, 1, 1), t > y2 + 0.5 ? { rUp: 150 + Math.sin(t * 9) * 12, lUp: 150 + Math.cos(t * 9) * 12, bob: Math.abs(Math.sin(t * 6)) * 0.3 } : { nod: -6 })); N1.pose(ps(idle(t, 1, 2), t > y2 + 0.7 ? { rFwd: 100 + Math.sin(t * 16) * 14, lFwd: 100 - Math.sin(t * 16) * 14, rUp: -20, lUp: -20 } : {})); face(M1, t, [[0, 'whoa'], [y2 + 0.5, 'gleeful']]); face(N1, t, [[0, 'whoa'], [y2 + 0.7, 'happy']]);
      unlockCam(cam, t / d, UA); }; },

  // ===== B · RUN AND GRAB SUKI → SHADOWSTEP =====
  // 22 — If you picked B, you run and grab Suki.
  //   Blocking: (a) YOU slide in beside the rice sacks and bend to the sleeping Suki; (b) you straighten with her in your arms (still snoring) and look up — the ogre is heaving the club over its head, its shadow across you both.
  //   Camera: (a) low from the east, lens 26; (b) low front, tilted up past you to the club, lens 22.
  (S, cam) => { const E = world(S, cam, { ...BACK, sun: [20, 70, -220] }); const O = oni(S, 'furious'); const Z = sleeper(S); const Y = you(S, 'determined', [-3.6, 0, -1.6], -146); allow(S, ['you', 'suki']); E.key(-3, 4, 1, 1.3);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); O.U(t, sp([[0, OP.loom], [d * 0.5, OP.loom], [d * 0.92, OP.raise]], t)); okey(E, O, 3);
      if (k === 0) { const w = sm(q, 0, 0.75); place(Y, lerp(-3.6, -5.0, w), 0, lerp(-1.6, -4.6, w), -146); Y.pose(q < 0.75 ? run(t, 1.5, 44) : ps(idle(t), { lean: 34, rFwd: 60, lFwd: 60, nod: 10 })); Z.U(t); face(Y, t, [[0, 'determined']]); C(cam, q, [3, 2.0, -1], [2.2, 2.2, -2], [-6, 3.2, -6.6], [-6.2, 3.3, -6.8], 26); }
      else { place(Y, ...B2, 20); Y.pose(ps(idle(t), CARRY, hp([[d * 0.5, { nod: 6 }], [d * 0.7, { nod: -30, lean: -6 }]], t))); carry(Y, Z.K, t); face(Y, t, [[0, 'determined'], [d * 0.72, 'terror']]); C(cam, q, [-2.8, 1.6, 4.4], [-3.1, 1.5, 3.4], [-4.4, 7.5, -10], [-4, 10.5, -14], 22); } }; },
  // 23 — The giant club comes down, right on top of you.
  //   Blocking: (a) worm's-eye: the ogre fills the sky, the spiked club swinging down straight at us; (b) side-on at ground level: YOU hunch over Suki — the club slams down exactly there: white flash, dust ring, a puff of blue smoke… and nobody under it.
  //   Camera: (a) lens 20, pull back as it falls; (b) low from the east, lens 24, hard shake + a 3-frame flash.
  (S, cam) => { const E = world(S, cam, SIDE); const O = oni(S, 'rage'); O.pose(OP.smash); const SM = tipOf(O); const Y = you(S, 'wince', [SM.x, 0, SM.z + 0.5], 20); const K = suki(S, 'sleeping', [0, 0, 0], 0); allow(S, ['you', 'suki'], ['you', 'oni'], ['suki', 'oni']); const du = dust44(S, 12), pf = puff58(S, BLUE, 12), F = flash58(S);
    return (t, d) => { const [k, q] = seg(t, d, [0.46]); E.update(t); const ti = d * 0.66; O.U(t, sp([[0, OP.raise], [d * 0.2, ps(OP.raise, { lean: -6 })], [d * 0.46, lp(OP.raise, OP.smash, 0.55)], [ti - 0.12, lp(OP.raise, OP.smash, 0.6)], [ti, OP.smash]], t)); okey(E, O, 3);
      const gone = t >= ti; Y.root.visible = K.root.visible = !gone; Y.pose(ps(CARRY, { lean: 26, nod: 30, bob: -0.3 }, trem(t, 1.5))); carry(Y, K, t, 0.2);
      du(t, [SM.x, 0.3, SM.z], ti, 4.5, 0.7); pf(t, [SM.x, 2.5, SM.z + 0.5], ti - 0.03, 3, 0.6); F(cam, t > ti && t < ti + 0.05 ? 0.85 : 0);
      if (k === 0) C(cam, q, [SM.x + 2.4, 1.3, SM.z + 5], [SM.x + 2.8, 1.2, SM.z + 7.5], [-1, 19, -22], [-3, 12, -18], 20); else { C(cam, q, [SM.x + 17, 2.0, SM.z + 12], [SM.x + 16, 2.2, SM.z + 11], [SM.x, 3.6, SM.z], [SM.x, 3.2, SM.z], 24); shake(cam, t, ti, 2.4, 0.8); } }; },
  // 24 — Poof! Now you're standing on the pagoda roof.
  //   Blocking: (a) the very top of the pagoda: a puff of blue smoke and YOU are balancing on the peak with Suki (asleep) in your arms, staring at your own feet; (b) over your shoulder: far below-and-across, the ogre lifts its club off the empty ground, confused, then looks up at you.
  //   Camera: (a) close 3/4 at roof height, lens 30; (b) over-the-shoulder from behind you, lens 22.
  (S, cam) => { const E = world(S, cam, SIDE); E.finial.visible = false; const O = oni(S, 'confused', O0, -30); const Y = you(S, 'whoa', TOP, 30); const K = suki(S, 'sleeping', [0, 0, 0], 0); allow(S, ['you', 'suki']); const pf = puff58(S, BLUE, 22), b = burst44(S, 30, BLUE); E.key(-24, 24, -8, 1.2);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const t0 = 0.12; Y.root.visible = K.root.visible = t > t0 + 0.05; place(Y, ...TOP, k ? 96 : 30); Y.pose(ps(CARRY, { tilt: Math.sin(t * 7) * 6, bodyTilt: Math.sin(t * 5) * 4, rLeg: 8, lLeg: -8 }, k ? { turn: -10, nod: 6 } : hp([[0.3, { nod: 0 }], [0.7, { nod: 34 }], [1.15, { nod: 0, turn: 30 }]], t))); carry(Y, K, t); face(Y, t, [[0, 'whoa'], [0.75, 'terror'], [d * 0.5, 'confused']]);
      pf(t, [TOP[0], TOP[1] + 2.6, TOP[2]], t0, 5, 0.9); b(t, [TOP[0], TOP[1] + 2.6, TOP[2]], t0, { speed: 7, size: 0.5 });
      O.U(t, sp([[0, OP.smash], [d * 0.5, OP.smash], [d * 0.72, ps(OP.stand, { nod: 20 })], [d * 0.92, ps(OP.stand, { nod: -4, turn: -40 })]], t)); face(O, t, [[0, 'confused'], [d * 0.9, 'furious']]); okey(E, O, 3);
      if (k === 0) C(cam, q, [-22, 23.0, -7.6], [-23, 23.3, -8.8], [-30, 23.8, -18], [-30, 24.0, -18], 30); else C(cam, q, [-42.4, 25.6, -19.4], [-41.6, 25.4, -19.6], [-10, 22, -22.5], [-8, 22, -22.5], 22); }; },
  // 25 — The ogre swings again. Poof! You're behind it.
  //   Blocking: (a) over your shoulder: the ogre turns on the pagoda and winds the club right back; (b) wide: the club whooshes across the top of the roof — through a puff of blue smoke where you were; (c) down by the broken gate: poof, YOU (Suki still asleep) are standing behind the ogre's enormous back.
  //   Camera: (a) OTS push, lens 22; (b) low wide from the courtyard, lens 22; (c) low from the gate, behind you, lens 20.
  (S, cam) => { const E = world(S, cam, SIDE); const O = oni(S, 'furious', O0, -70); const Y = you(S, 'terror', TOP, 96); const K = suki(S, 'sleeping', [0, 0, 0], 0); allow(S, ['you', 'suki']); const pf = puff58(S, BLUE, 22), pf2 = puff58(S, BLUE, 22), b = burst44(S, 30, BLUE); E.key(-24, 24, -8, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.3, 0.6]); E.update(t); const sw = d * 0.36, t1 = d * 0.42, t2 = d * 0.6 + 0.1; E.finial.visible = false;
      O.U(t, sp([[0, ps(OP.stand, { nod: -4 })], [d * 0.28, ps(OP.raise, { rUp: 40 })], [sw, ps(OP.raise, { rUp: 40, lean: -10 })], [sw + 0.3, { rFwd: 72, rUp: -24, lean: 20, bodyTurn: 30 }], [d * 0.6, { rFwd: 72, rUp: -24, lean: 20, bodyTurn: 30 }], [d * 0.8, ps(OP.stand, { turn: 30 })]], t)); face(O, t, [[0, 'furious'], [sw, 'yell'], [d * 0.62, 'confused']]); okey(E, O, 3);
      const on = t < t1 || t > t2; Y.root.visible = K.root.visible = on; if (t < t1) place(Y, ...TOP, 96); else place(Y, ...BEHIND, 10); Y.pose(ps(CARRY, t < t1 ? { tilt: Math.sin(t * 9) * 6, lean: -8, rLeg: 8, lLeg: -8 } : hp([[t2, { nod: 0 }], [t2 + 0.4, { nod: -26, lean: -6 }]], t))); carry(Y, K, t); face(Y, t, [[0, 'terror'], [t2, 'whoa'], [t2 + 0.6, 'smug']]);
      pf(t, [TOP[0], TOP[1] + 2.6, TOP[2]], t1 - 0.03, 5, 0.9); pf2(t, [BEHIND[0], 2.8, BEHIND[2]], t2 - 0.03, 5, 0.9); b(t, [BEHIND[0], 2.8, BEHIND[2]], t2, { speed: 7, size: 0.5 });
      if (k === 0) C(cam, q, [-41.6, 25.4, -19.6], [-40.8, 25.2, -19.8], [-8, 22, -22.5], [-6, 22.4, -22.5], 22); else if (k === 1) C(cam, q, [-7, 4.5, 22], [-8, 5, 20], [-17, 17.5, -20], [-19, 18, -20], 22); else C(cam, q, [6.2, 2.0, -47.5], [5.8, 2.2, -46.6], [1.5, 9, -30], [1.2, 10.5, -28], 20); }; },
  // 26 — It spins around, swings, and hits its own foot.
  //   Blocking: (a) from the gate behind you: the ogre stomps round to face you, club up, furious — you give it a little wave and vanish in blue smoke; (b) ground level: the club comes down square on its own big left foot; (c) its face: eyes like saucers, then one enormous howl.
  //   Camera: (a) low OTS, lens 20; (b) low at its toes, lens 26, hard shake; (c) face close-up from the gate side, lens 40.
  (S, cam) => { const E = world(S, cam, SIDE); const O = oni(S, 'furious', O0, -70); const Y = you(S, 'smug', BEHIND, 10); const K = suki(S, 'sleeping', [0, 0, 0], 0); allow(S, ['you', 'suki']); const pf = puff58(S, BLUE, 22), du = dust44(S, 24), F = flash58(S); E.key(2, 14, -44, 2.6, 2, 0xffe8d8, 80);
    return (t, d) => { const [k, q] = seg(t, d, [0.38, 0.66]); E.update(t); const tv = d * 0.34, th = d * 0.5; const ry = lerp(-70, -180, sm(t, 0, d * 0.24)); place(O, O0[0], Math.abs(Math.sin(sm(t, 0, d * 0.24) * Math.PI * 2)) * 0.8, O0[2], ry);
      O.U(t, sp([[0, OP.stand], [d * 0.28, ps(OP.raise, { lean: 4, nod: 24 })], [th - 0.14, ps(OP.raise, { lean: 4, nod: 24 })], [th, { rFwd: -30, rUp: -30, lean: 12, nod: 30 }], [d * 0.66, { rFwd: -30, rUp: -30, lean: 12, nod: 30 }], [d * 0.74, { rFwd: -10, rUp: 20, lUp: 40, lean: -6, nod: -10 }]], t), t > th ? trem(t, 2.5) : {}); face(O, t, [[0, 'furious'], [d * 0.2, 'rage'], [th, 'bugeyes'], [d * 0.8, 'yell']]);
      Y.root.visible = K.root.visible = t < tv; Y.pose(ps(CARRY, { nod: -24 }, t > 0.3 ? { rFwd: 72, rUp: 60 + Math.sin(t * 14) * 16 } : {})); carry(Y, K, t); pf(t, [BEHIND[0], 2.8, BEHIND[2]], tv - 0.03, 5, 0.9);
      du(t, [-2.5, 0.3, -27], th, 9, 1.0); F(cam, t > th && t < th + 0.05 ? 0.7 : 0);
      if (k === 0) C(cam, q, [6.2, 2.0, -47.5], [6.6, 2.1, -48.6], [1.2, 10.5, -28], [0.6, 12, -27], 20); else if (k === 1) { C(cam, q, [-6.5, 1.5, -42.5], [-6.2, 1.7, -41.5], [-2.4, 3.6, -26.6], [-2.4, 4, -26.6], 22); shake(cam, t, th, 2.4, 0.7); }
      else { const h = hd(O); C(cam, q, [h[0] - 3.5, h[1] - 6, h[2] - 20], [h[0] - 3, h[1] - 5, h[2] - 17], [h[0], h[1] - 0.6, h[2] - 4], [h[0], h[1] - 0.6, h[2] - 4], 40); rumble(cam, t, 0.6); } }; },
  // 27 — It hops out of the village, howling.
  //   Blocking: the ogre hops for the broken gate on one leg, hugging its foot, head thrown back over its shoulder, bawling; in the foreground a puff of blue — YOU and the still-sleeping Suki watch it go.
  //   Camera: low from the courtyard, tracking the hops, lens 22, a thump of shake per hop.
  (S, cam) => { const E = world(S, cam, FRONT); const O = oni(S, 'sob', [0, 0, -24], 125); const Y = you(S, 'smug', [10.5, 0, -10], 150); const K = suki(S, 'sleeping', [0, 0, 0], 0); allow(S, ['you', 'suki']); const pf = puff58(S, BLUE, 22); E.key(10, 5, -2, 0.8); E.key(6, 16, -12, 2.6, 2, 0xffe8d8, 90);
    return (t, d) => { E.update(t); const hop = Math.abs(Math.sin(t * 6.4)); place(O, 0, hop * 3, lerp(-24, -34, t / d), 125 + Math.sin(t * 6.4) * 4); O.U(t, { lLeg: 74, lFwd: 58, lUp: -12, rFwd: 30, rUp: 30, lean: 12, turn: 0, nod: -18, tilt: 8 }, talk(t, 1.5)); face(O, t, [[0, 'sob']]);
      Y.root.visible = K.root.visible = t > 0.2; Y.pose(ps(idle(t), CARRY, { nod: -12 })); carry(Y, K, t); pf(t, [10.5, 2.8, -10], 0.15, 4, 0.8);
      C(cam, t / d, [17, 2.4, -2], [16.4, 2.6, -3], [2, 11.5, -27], [1.5, 12.5, -31], 22); rumble(cam, t, hop < 0.2 ? 1.4 : 0.15); }; },
  // 28 — You are Shadowstep. Teleport powers, unlocked!
  //   Blocking: hero low angle: YOU in a blue headband, Suki fast asleep on your arm; you vanish in a puff of blue and reappear one step to the side, twice, then grin at us — blue motes rising.
  //   Camera: low front, lens 22, slow push.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'smug', UA, 0, { band: 0x4a90ff }); const K = suki(S, 'sleeping', [0, 0, 0], 0); allow(S, ['you', 'suki']); const au = aura44(S, 70, BLUE), pf = puff58(S, BLUE, 18), pf2 = puff58(S, BLUE, 18); const Zs = zzz58(S); E.key(5, 4, 17, 1.0);
    return (t, d) => { E.update(t); const a = d * 0.3, b = d * 0.48; const x = t < a ? UA[0] - 1.6 : t < b ? UA[0] + 1.7 : UA[0]; const gap = (t > a - 0.04 && t < a + 0.05) || (t > b - 0.04 && t < b + 0.05); Y.root.visible = K.root.visible = !gap; place(Y, x, 0, UA[2], 0);
      Y.pose(ps(idle(t), CARRY, { tilt: t > b ? 6 : 0 })); carry(Y, K, t); face(Y, t, [[0, 'happy'], [a, 'whoa'], [b + 0.1, 'smug'], [d * 0.8, 'wink']]); Y.band.wave(t); const h = hd(K); Zs(t, [h[0], h[1] + 0.3, h[2] + 0.3], gap ? 0 : 1);
      pf(t, [UA[0] - 1.6, 2.8, UA[2]], a - 0.04, 4, 0.7); pf2(t, [UA[0] + 1.7, 2.8, UA[2]], b - 0.04, 4, 0.7); au(t, [x, 1.2, UA[2]], 1, 2.4, 6, 0.4); unlockCam(cam, t / d, UA); }; },

  // ===== C · THROW A SMOKE BOMB → LEGION =====
  // 29 — If you picked C, you throw a smoke bomb.
  //   Blocking: side wide: YOU (small, bottom) wind up like a pitcher and hurl the little ball — it arcs up, up, toward the ogre's face, which watches it come, one eyebrow raised.
  //   Camera: low from the east, tilting up with the ball, lens 20.
  (S, cam) => { const E = world(S, cam, SIDE); const O = oni(S, 'eyebrow'); const Y = you(S, 'determined', HERO, 180); const Bm = bomb58(S, 1.6);
    return (t, d) => { E.update(t); O.U(t, OP.loom); okey(E, O, 3); const th = d * 0.42; Y.pose(ps(idle(t), hp([[0, { rFwd: 120, rUp: 30 }], [th - 0.15, { rFwd: 190, rUp: 20, lean: -16, lFwd: 70 }], [th + 0.1, { rFwd: 50, lean: 22, lFwd: -20 }]], t))); face(Y, t, [[0, 'determined'], [th, 'yell']]);
      const h = hd(O); const N = [h[0], h[1] - 0.5, h[2] + 4.2]; if (t < th) inHand(Bm, Y, -0.3); else { const u = (t - th) / (d - th); Bm.position.set(lerp(3, N[0], u), lerp(6, N[1], u) + Math.sin(u * Math.PI) * 5, lerp(7, N[2], u)); } Bm.rotation.x = t * 9;
      C(cam, sm(t, th, d), [-4.5, 2.6, 20], [-4, 3, 18], [2.5, 6, 2], [1, 15, -12], 20); }; },
  // 30 — It's not a smoke bomb. It's your lunch.
  //   Blocking: (a) the ogre's face: the ball bonks its nose, the paper pops off — a rice ball sits on the end of its nose, and its eyes cross; (b) YOU pat your belt, your pockets… and your face falls.
  //   Camera: (a) face close-up, lens 40; (b) front close-up, lens 34.
  (S, cam) => { const E = world(S, cam, SIDE); const O = oni(S, 'eyebrow'); const Y = you(S, 'happy', HERO, 180); const Bm = bomb58(S, 1.6), Rb = riceball58(S, 3.4), b = burst44(S, 24, 0xffffff); E.key(1, 5, -2, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const bk = 0.22; O.U(t, OP.loom, hp([[bk, { nod: 0 }], [bk + 0.12, { nod: -12 }], [bk + 0.5, { nod: -4 }]], t)); face(O, t, [[0, 'eyebrow'], [bk, 'derp']]); okey(E, O, 3);
      const h = hd(O); O.root.updateMatrixWorld(true); const N = O.headMesh.localToWorld(new THREE.Vector3(0, 0.06, 0.78)); Bm.visible = t < bk; const u = t / bk; Bm.position.set(lerp(2.6, N.x, u), lerp(N.y - 5, N.y, u), lerp(N.z + 8, N.z + 0.6, u)); Bm.rotation.x = t * 9;
      Rb.visible = t >= bk; const hopy = t < bk + 0.5 ? Math.sin((t - bk) / 0.5 * Math.PI) * 2.2 : 0; Rb.position.set(N.x, N.y + 0.7 + hopy, N.z + 1.4); Rb.rotation.z = Math.sin(t * 3) * 0.1; b(t, [N.x, N.y, N.z + 1], bk, { speed: 7, size: 0.7, life: 0.6 });
      Y.pose(ps(idle(t), hp([[d * 0.5, { rUp: -16, rFwd: 20 }], [d * 0.62, { rFwd: 40, rUp: -24, nod: 28 }], [d * 0.76, { lFwd: 40, lUp: -24, nod: 28 }], [d * 0.9, { rUp: 30, lUp: 30, rFwd: 30, lFwd: 30, nod: 0 }]], t))); face(Y, t, [[0, 'happy'], [d * 0.6, 'gasp'], [d * 0.86, 'appalled']]);
      if (k === 0) { C(cam, q, [h[0] + 4, h[1] - 6, h[2] + 31], [h[0] + 3.4, h[1] - 5.4, h[2] + 28], [h[0], h[1] - 0.2, h[2] + 4], [h[0], h[1] - 0.2, h[2] + 4], 40); shake(cam, t, bk, 0.5, 0.3); } else faceCam(cam, q, hd(Y), 180, { dist: 7.6, lens: 34, side: 0.7, push: 0.8, look: -0.5 }); }; },
  // 31 — The ogre eats it. Now it wants more.
  //   Blocking: (a) face close-up: it flips the rice ball off its nose, snaps it out of the air, chews — and smiles for the first time; (b) over your shoulder: it bends down and holds out one giant open palm, drooling. You shake your empty hands.
  //   Camera: (a) lens 40; (b) low OTS from behind you, lens 22.
  (S, cam) => { const E = world(S, cam, SIDE); const O = oni(S, 'derp'); const Y = you(S, 'nervous', HERO, 180); const Rb = riceball58(S, 3.4); E.key(1, 5, 14, 0.8);
    return (t, d) => { const [k, q] = seg(t, d, [0.52]); E.update(t); const fl = 0.2, ct = 0.62; O.U(t, k === 0 ? ps(OP.loom, hp([[0, { nod: -4 }], [fl, { nod: -26 }], [ct, { nod: -10 }]], t), t > ct ? talk(t, 1.6) : {}) : sp([[d * 0.52, OP.loom], [d * 0.7, { lean: 26, nod: 26, lFwd: 62, lUp: 6, rFwd: 2, rUp: 8 }]], t)); face(O, t, [[0, 'derp'], [fl, 'yell'], [ct, 'happy'], [d * 0.52, 'drool']]); okey(E, O, 3);
      O.root.updateMatrixWorld(true); const N = O.headMesh.localToWorld(new THREE.Vector3(0, 0.06, 0.78)), Mo = O.headMesh.localToWorld(new THREE.Vector3(0, -0.2, 0.6)); const u = ramp(t, fl, ct); Rb.visible = t < ct; Rb.position.set(lerp(N.x, Mo.x, u), lerp(N.y + 0.7, Mo.y, u) + Math.sin(u * Math.PI) * 3.4, lerp(N.z + 1.2, Mo.z + 1, u)); Rb.rotation.x = u * 9;
      Y.pose(ps(idle(t), { nod: -26, lean: -6 }, k ? { rFwd: 70, lFwd: 70, rUp: 20 + Math.sin(t * 14) * 14, lUp: 20 - Math.sin(t * 14) * 14, turn: Math.sin(t * 9) * 14 } : {})); face(Y, t, [[0, 'nervous']]);
      const h = hd(O); if (k === 0) C(cam, q, [h[0] + 3.4, h[1] - 5.4, h[2] + 28], [h[0] + 3, h[1] - 5, h[2] + 26], [h[0], h[1] - 0.2, h[2] + 4], [h[0], h[1] - 0.2, h[2] + 4], 40); else C(cam, q, [6.2, 2.4, 18.5], [5.8, 2.2, 17.4], [1.2, 10, -10], [1, 11, -12], 22); }; },
  // 32 — You clap your hands in panic, and bang!
  //   Blocking: close on YOU: frantic, patting every pocket, eyes darting up at the drooling ogre — you slap your hands together to beg, and the clap goes off like a firework: gold flash, yellow smoke swallowing the frame.
  //   Camera: front close-up, push, lens 34, shake on the bang.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'frazzled', HERO, 180); const pf = puff58(S, GOLD, 30), pf2 = puff58(S, GOLD, 26), b = burst44(S, 50, GOLD), F = flash58(S, 0xfff0a0); E.key(1, 5, -4, 1.1);
    return (t, d) => { E.update(t); const tc = d * 0.74; Y.pose(ps(idle(t), t < tc - 0.3 ? { rFwd: 30 + Math.sin(t * 13) * 20, rUp: -20, lFwd: 30 - Math.sin(t * 13) * 20, lUp: -20, nod: Math.sin(t * 6.5) * 16, turn: Math.sin(t * 5) * 20 } : hp([[tc - 0.3, { rUp: 50, lUp: 50, rFwd: 60, lFwd: 60, nod: -16 }], [tc, { rUp: -26, lUp: -26, rFwd: 84, lFwd: 84, nod: -10, lean: 6 }]], t), trem(t, 1)));
      face(Y, t, [[0, 'frazzled'], [tc - 0.3, 'terror'], [tc, 'stunned']]); const h = hd(Y); pf(t, [HERO[0], 3.4, HERO[2] - 1.2], tc, 9, 1.4); pf2(t, [HERO[0], 4, HERO[2] - 4], tc + 0.02, 12, 1.6); b(t, [HERO[0], 3.6, HERO[2] - 1.4], tc, { speed: 14, size: 0.9 }); F(cam, t > tc && t < tc + 0.07 ? 0.9 : 0);
      faceCam(cam, sm(t, 0, d), h, 180, { dist: 7.4, lens: 34, side: 0.8, push: 1.0, look: -0.4 }); shake(cam, t, tc, 1.6, 0.6); }; },
  // 33 — The smoke clears, and there are fifty of you.
  //   Blocking: scale shot from above: the yellow smoke thins and the whole courtyard is full of YOU — rows and rows, each one checking its hands, poking the one next to it, waving at another. Camera: high crane rising from the south, lens 20.
  (S, cam) => { const E = world(S, cam, FRONT); const Ys = [...Array(28)].map((_, i) => you(S, ['whoa', 'confused', 'happy', 'ooh'][i % 4], GRID(i), [0, 16, -16, 8, -8][i % 5], { name: 'you' + i })); const pf = puff58(S, GOLD, 34), pf2 = puff58(S, GOLD, 30); E.key(0, 10, 22, 1.2, 0, 0xffe2c8, 90);
    return (t, d) => { E.update(t); pf(t, [-2, 2, 2], -1.3, 12, 1.9); pf2(t, [4, 2, 6], -1.2, 10, 1.7);
      Ys.forEach((Y, i) => { const m = i % 4, ph = i * 1.7; Y.pose(ps(idle(t, 1, i), m === 0 ? { rFwd: 70, lFwd: 70, nod: 26 + Math.sin(t * 3 + ph) * 6 } : m === 1 ? { rFwd: 86, turn: Math.sin(t * 2 + ph) * 30 } : m === 2 ? { rUp: 150 + Math.sin(t * 9 + ph) * 14 } : { turn: Math.sin(t * 2.4 + ph) * 50, rFwd: 30, lFwd: 30 })); });
      C(cam, t / d, [3, 8, 27], [2, 13, 31], [-2, 3, 5], [-2, 2.5, 4], 20); }; },
  // 34 — Fifty ninjas yell, "Boo!" The ogre faints.
  //   Blocking: (a) from the ogre's chest height looking down: every one of YOU leans in and yells BOO at once, arms up; (b) side wide: the ogre goes white-eyed, sways, and topples straight back through its own broken gate — the ground jumps.
  //   Camera: (a) high wide, lens 16, a punch of shake on BOO; (b) low from the east, lens 22, hard shake on the thud.
  (S, cam) => { const E = world(S, cam, SIDE); const O = oni(S, 'drool'); const Ys = [...Array(28)].map((_, i) => you(S, 'determined', GRID(i), 180, { name: 'you' + i })); const du = dust44(S, 34); E.key(-2, 8, -8, 1.4, 0, 0xffe2c8, 80);
    return (t, d) => { const [k, q] = seg(t, d, [0.44]); E.update(t); const tb = d * 0.14, tf = d * 0.56, tl = d * 0.86;
      Ys.forEach((Y, i) => { const dl = (i % 5) * 0.02; Y.pose(ps(idle(t, 1, i), hp([[tb - 0.25 + dl, { lean: -8, rUp: 4, lUp: 4 }], [tb + dl, { lean: 20, rFwd: 150, lFwd: 150, rUp: 8, lUp: 8, nod: -22 }], [d * 0.5, { lean: 10, rFwd: 140, lFwd: 140, rUp: 8, lUp: 8, nod: -22 }]], t), t > tb && t < d * 0.44 ? talk(t, 1.4) : {})); face(Y, t, [[0, 'determined'], [tb + dl, 'yell'], [d * 0.5, 'gleeful']]); });
      const e = sm(t, tf, tl); const e2 = e * e; O.root.rotation.x = -e2 * Math.PI / 2; O.root.position.set(0, e2 * 2.4, -24); O.U(t, t < tb ? OP.loom : { lean: -6 * (1 - e), rUp: 60 * (1 - e) + 10, lUp: 60 * (1 - e) + 10, rFwd: 30, lFwd: 30, nod: -10 }, t > tb && t < tf ? trem(t, 2) : {}); face(O, t, [[0, 'drool'], [tb, 'terror'], [tf - 0.15, 'dizzy'], [tl, 'ko']]); okey(E, O, 3);
      du(t, [0, 0.5, -36], tl - 0.02, 22, 1.4);
      if (k === 0) { C(cam, q, [-2, 8.5, -9.5], [-2, 8, -8.5], [-2, 4.2, 5], [-2, 4.2, 5.5], 18); shake(cam, t, tb, 1.2, 0.4); } else { C(cam, q, [-30, 4, 7], [-29, 4.2, 6], [-1, 12, -27], [-1, 8, -31], 20); shake(cam, t, tl, 3, 0.9); } }; },
  // 35 — You are Legion. Clone powers, unlocked!
  //   Blocking: hero low angle: YOU in a yellow headband, arms folded; four more of YOU pop in behind in puffs of gold — one flexes, one waves, one points at you, one copies your pose a beat late. Gold motes.
  //   Camera: low front, lens 22, slow push.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'smug', UA, 0, { band: 0xffd23a }); const P = [[-3.2, 0, -1], [9.2, 0, -1], [-8.5, 0, -9], [14.5, 0, -9]]; const Cs = P.map((p, i) => you(S, 'happy', p, i % 2 ? -12 : 12, { name: 'you' + (i + 1), band: 0xffd23a })); const pfs = P.map(() => puff58(S, GOLD, 14)); const au = aura44(S, 70, GOLD); E.key(5, 4, 17, 1.0);
    return (t, d) => { E.update(t); const FOLD = { rFwd: 62, lFwd: 62, rUp: -34, lUp: -34 }; Y.pose(ps(idle(t), hp([[0, { rUp: 10, lUp: 10 }], [0.45, FOLD]], t), { nod: -4 })); face(Y, t, [[0, 'smug'], [d * 0.7, 'cocky']]); Y.band.wave(t); au(t, [UA[0], 1.2, UA[2]], 1, 2.4, 6, 0.4);
      Cs.forEach((c, i) => { const t0 = 0.35 + i * 0.28; c.root.visible = t > t0 + 0.04; pfs[i](t, [P[i][0], 2.8, P[i][2]], t0, 4.4, 0.8); c.band.wave(t + i);
        c.pose(ps(idle(t, 1, i + 2), i === 0 ? { rUp: 110, lUp: 110, rFwd: 0, bob: Math.abs(Math.sin(t * 5)) * 0.1 } : i === 1 ? { rUp: 150 + Math.sin(t * 10) * 16 } : i === 2 ? { rFwd: 88, rUp: -22 } : hp([[t0 + 0.5, {}], [t0 + 0.9, FOLD]], t))); face(c, t, [[0, 'happy'], [t0 + 0.6, ['cheese', 'gleeful', 'haha', 'smug'][i]]]); });
      unlockCam(cam, t / d, UA); }; },

  // ===== D · HIDE UNDER A BASKET → DOWNSIZE =====
  // 36 — If you picked D, you dive under a basket.
  //   Blocking: YOU skid up to the big rice basket, heave it up over your head with both arms and drop it down over yourself — it lands with a wobble, and two eyes blink out through the weave.
  //   Camera: low beside the rice sacks, lens 26.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'terror', [10.6, 0, 8.6], 88); const du = dust44(S, 14); E.key(20, 5, 16, 0.9);
    return (t, d) => { E.update(t); const up = sm(t, 0.3, 0.7), dn = sm(t, 1.15, 1.4), in_ = sm(t, 0.72, 1.12); place(Y, lerp(10.6, 12.6, sm(t, 0, 0.4)) + in_ * 2.4, -dn * 1.45, lerp(8.6, 9, in_), 88 - in_ * 60); Y.root.visible = t < 1.42;
      Y.pose(ps(t < 0.4 ? flee(t, 1.3) : idle(t), t >= 0.4 ? lp({ rFwd: 165, lFwd: 165, rUp: 20, lUp: 20 }, { ...SIT, rFwd: 150, lFwd: 150 }, dn) : {})); face(Y, t, [[0, 'terror'], [0.5, 'wince']]);
      const B = E.basket; const wob = t > 1.4 ? Math.sin((t - 1.4) * 22) * Math.exp(-(t - 1.4) * 5) * 0.12 : 0; B.position.set(BK[0], (up - dn) * 6.4, BK[2]); B.rotation.set(wob - (up - dn) * 0.35, 0, wob * 0.6 + (up - dn) * 0.2); du(t, [BK[0], 0.2, BK[2]], 1.4, 5, 0.8);
      C(cam, t / d, [23, 2.2, 17], [22.2, 2.4, 16.4], [14, 3.2, 9], [14.4, 3.0, 9], 26); shake(cam, t, 1.4, 0.6, 0.3); }; },
  // 37 — You hug your knees, and wish it was smaller.
  //   Blocking: inside the basket (cutaway — its far half behind you, speckled with light): YOU sit hugging your knees, eyes squeezed shut, lips moving; the ground thumps twice as giant feet arrive, and a green shimmer starts around your hands.
  //   Camera: low close 3/4, slow push, lens 30; shake on each thump.
  (S, cam) => { const E = world(S, cam, SIDE); E.basket.visible = false; const Bc = basket58(S, { cut: true, s: 1.4 }); Bc.position.set(...BK); Bc.rotation.y = (YD + 180) * D; const Y = you(S, 'wince', BK, YD); sit(Y); const au = aura44(S, 40, GREEN), b = burst44(S, 16, GREEN); E.key(BK[0] - 1.5, 2.6, BK[2] - 5.5, 0.7);
    return (t, d) => { E.update(t); Y.pose(ps(HID, { bob: Math.sin(t * 2.2) * 0.03 }, trem(t, 1.6), talk(t, 0.8))); face(Y, t, [[0, 'wince'], [d * 0.45, 'scared'], [d * 0.62, 'wince']]); const hp_ = pinky(Y, 'R'); au(t, [hp_.x, hp_.y - 0.4, hp_.z], sm(t, d * 0.55, d * 0.9), 1.2, 3, 0.35); b(t, [hp_.x, hp_.y, hp_.z], d * 0.58, { speed: 3, size: 0.35, life: 0.7 });
      const f = [Math.sin(YD * D), Math.cos(YD * D)]; C(cam, t / d, [BK[0] + f[0] * 8.6 + 2.6, 1.7, BK[2] + f[1] * 8.6], [BK[0] + f[0] * 7.4 + 2.2, 1.8, BK[2] + f[1] * 7.4], [BK[0], 2.6, BK[2]], [BK[0], 2.7, BK[2]], 30); shake(cam, t, d * 0.3, 1.0, 0.4); shake(cam, t, d * 0.52, 1.4, 0.4); }; },
  // 38 — The ogre lifts the basket, and roars.
  //   Blocking: low behind YOU: the basket is plucked straight up off you into a giant red hand, and there is the ogre, bent double over you, filling the sky — it draws breath and ROARS in your face; you shrink into your shoulders.
  //   Camera: low 3/4 from behind you (45° off its axis), lens 20, shake on the roar.
  (S, cam) => { const E = world(S, cam, SIDE); const O = oni(S, 'furious', OD, 16); const Y = you(S, 'scared', BK, YD); sit(Y); const au = aura44(S, 40, GREEN); E.key(BK[0] + 4, 3, BK[2] + 6, 0.9);
    return (t, d) => { E.update(t); const lf = sm(t, 0.12, 0.55), rr = d * 0.55; O.U(t, sp([[0, { lean: 34, nod: 20, lFwd: 78, lUp: -6, rFwd: 2, rUp: 8 }], [0.5, { lean: 26, nod: 22, lFwd: 110, lUp: 10, rFwd: 2, rUp: 8 }], [rr - 0.15, { lean: 22, nod: 16, lFwd: 120, lUp: 30, rFwd: 2, rUp: 20 }], [rr + 0.1, { lean: 38, nod: 8, lFwd: 130, lUp: 50, rFwd: 10, rUp: 40 }]], t), t > rr ? ps(talk(t, 1.6), trem(t, 1.5)) : {}); face(O, t, [[0, 'furious'], [rr, 'yell']]); okey(E, O, 3);
      const hand = pinky(O, 'L'); const B = E.basket; B.position.set(lerp(BK[0], hand.x, lf), lerp(0, hand.y - 2, lf), lerp(BK[2], hand.z, lf)); B.rotation.set(-lf * 0.9, 0, lf * 0.5);
      Y.pose(ps(HID, { nod: lerp(35, -34, sm(t, 0.3, 0.7)) - 35, lean: -lf * 14 }, trem(t, t > rr ? 3 : 1.2))); face(Y, t, [[0, 'scared'], [0.5, 'terror']]); const hp_ = pinky(Y, 'R'); au(t, [hp_.x, hp_.y - 0.4, hp_.z], 1, 1.2, 3, 0.35);
      C(cam, t / d, [23.5, 1.5, 17.5], [22.5, 1.4, 16.5], [13.6, 9.5, 0], [13.4, 11, -1], 20); if (t > rr) shake(cam, t, rr, 1.8, 0.9); }; },
  // 39 — But the roar comes out as a tiny squeak.
  //   Blocking: wide from the north-east: mid-roar the ogre is swallowed by a burst of green sparkle and drops — forty feet to four inches — landing in front of your boots still roaring, arms up, making no noise at all. YOU lower your hands and stare.
  //   Camera: tilts down and pushes in with the shrink, lens 22.
  (S, cam) => { const E = world(S, cam, SIDE); const O = oni(S, 'yell', OD, 16); const Y = you(S, 'terror', BK, YD); sit(Y); const B = E.basket; dropBasket(E); const pf = puff58(S, GREEN, 26), b = burst44(S, 60, GREEN), au = aura44(S, 50, GREEN); E.key(17, 4, 2, 1.0);
    return (t, d) => { E.update(t); const k = sm(t, 0.4, 0.95), s = lerp(OS, TS, k * k * (3 - 2 * k)); O.root.scale.setScalar(s); O.s = s; place(O, lerp(OD[0], T0[0], k), Math.sin(k * Math.PI) * 2, lerp(OD[2], T0[2], k), lerp(16, -15, k));
      O.U(t, lp({ lean: 38, nod: 8, lFwd: 130, lUp: 50, rFwd: 10, rUp: 40 }, { rUp: 120, lUp: 120, lean: 8, nod: -20 }, k), talk(t, 1.6), k > 0.9 ? { bob: Math.abs(Math.sin(t * 12)) * 0.5 } : trem(t, 1.5)); face(O, t, [[0, 'yell']]); if (k < 0.3) okey(E, O, 3); else E.key(T0[0] + 1, 2, T0[2] - 3, 0.8, 1, 0xffe8d8, 30);
      pf(t, [12.5, 6, -1], 0.42, 12, 1.0); b(t, [12.5, 6, -1], 0.45, { speed: 16, size: 0.9 }); au(t, [T0[0], 0.2, T0[2]], k > 0.8 ? 1 : 0, 1.2, 2.4, 0.3);
      Y.pose(ps(HID, lp({ nod: -70, lean: -14 }, { nod: -6, rFwd: -30, lFwd: -30, lean: -4 }, sm(t, 1.0, 1.5)), trem(t, 1 - k))); face(Y, t, [[0, 'terror'], [1.1, 'stunned'], [d * 0.8, 'eyebrow']]);
      C(cam, sm(t, 0.3, 1.3), [-17, 4, 3], [6.5, 1.9, 5.2], [12.4, 10.5, -3], [14.3, 1.8, 6.6], 22); }; },
  // 40 — You look down. It's the size of a mouse.
  //   Blocking: (a) YOUR face, tilting down, one eyebrow climbing; (b) at boot level: the mouse-sized ogre stamps up and down and whacks your toe with a club the size of a toothpick, squeaking, absolutely furious.
  //   Camera: (a) front close-up, lens 34; (b) macro at ground level, lens 40.
  (S, cam) => { const E = world(S, cam, SIDE); dropBasket(E); const O = tiny(S); const Y = you(S, 'eyebrow', BK, YD); sit(Y); E.key(15, 2.4, 3, 0.9); E.key(T0[0] - 1.5, 1.4, T0[2] - 2.8, 0.25, 1, 0xffe8d8, 14);
    return (t, d) => { const [k, q] = seg(t, d, [0.4]); E.update(t); Y.pose(ps({ ...SIT, rFwd: 20, lFwd: 20, rUp: 16, lUp: 16 }, { nod: lerp(0, 22, sm(t, 0.1, 0.6)), bob: Math.sin(t * 2) * 0.02 })); face(Y, t, [[0, 'stunned'], [0.45, 'eyebrow'], [d * 0.8, 'tinysmile']]);
      const hop = Math.abs(Math.sin(t * 11)); place(O, T0[0], hop * 0.18, T0[2], k ? -150 : -15); O.U(t, hp([[0, { rFwd: 150 }], [0.18, { rFwd: 30, lean: 16 }], [0.36, { rFwd: 150 }]], t % 0.36), { lUp: 60 + Math.sin(t * 20) * 20, nod: -24 }, talk(t, 2)); face(O, t, [[0, 'furious'], [d * 0.7, 'rage']]);
      if (k === 0) faceCam(cam, q, hd(Y), YD, { dist: 7.2, lens: 34, side: 0.7, push: 0.7, look: -0.3, up: -1.4 }); else C(cam, q, [T0[0] - 3.4, 1.1, T0[2] - 2.6], [T0[0] - 3.0, 1.0, T0[2] - 2.3], [T0[0] + 0.4, 0.8, T0[2] + 0.7], [T0[0] + 0.4, 0.8, T0[2] + 0.7], 30); }; },
  // 41 — Suki wakes up, and puts it in a teacup.
  //   Blocking: Suki shuffles in, yawning, hair everywhere, her teacup in both hands; she scoops the squeaking mouse-ogre up in it, lifts it to her face and smiles at it. It hangs over the rim, fuming. YOU watch from the ground.
  //   Camera: medium 3/4 on Suki from the north-east, lens 30, slow push.
  (S, cam) => { const E = world(S, cam, SIDE); dropBasket(E); E.trayCup.visible = false; const O = tiny(S, 'rage'); const Y = you(S, 'tinysmile', BK, YD); sit(Y); const K = suki(S, 'sleepy', [10.6, 0, 6.3], 96); const Cp = cup58(S, 1.05); allow(S, ['oni', 'suki']); E.key(16, 3, 2, 0.9);
    return (t, d) => { E.update(t); const sc = sm(t, 0.35, 0.8), upk = sm(t, 1.05, 1.5); place(K, lerp(10.6, 12.2, sm(t, 0, 0.5)), 0, 6.1, 96); K.pose(ps(t < 0.5 ? walk(t, 1.2, 22) : idle(t), lp({ rFwd: 46, lFwd: 46, rUp: -14, lUp: -14 }, { rFwd: 52, lFwd: 52, rUp: -14, lUp: -14, lean: 52, nod: 10 }, sc - upk), { rFwd: upk * 18, lFwd: upk * 18 })); face(K, t, [[0, 'sleepy'], [0.9, 'ooh'], [1.5, 'happy']]);
      const a = pinky(K, 'R'), b = pinky(K, 'L'); Cp.position.set((a.x + b.x) / 2 + 0.35, (a.y + b.y) / 2 - 0.1, (a.z + b.z) / 2); const inn = sm(t, 0.75, 1.0); const cp = Cp.position; place(O, lerp(T0[0], cp.x, inn), lerp(0, cp.y + 0.12, inn) + Math.sin(inn * Math.PI) * 0.8, lerp(T0[2], cp.z, inn), lerp(-15, -100, inn));
      O.U(t, inn < 1 ? { rUp: 120, lUp: 120 } : { rFwd: 70, lFwd: 70, rUp: 30 + Math.sin(t * 18) * 20, lUp: 30 - Math.sin(t * 18) * 20, lean: 10 }, talk(t, 2)); face(O, t, [[0, 'rage'], [1.0, 'grumpy']]);
      Y.pose(ps({ ...SIT, rFwd: 20, lFwd: 20, rUp: 16, lUp: 16 }, { turn: 40, nod: 6 })); face(Y, t, [[0, 'tinysmile'], [1.3, 'whoa']]);
      C(cam, t / d, [16.6, 2.4, 1.4], [16, 2.5, 2], [12.9, 2.1, 6], [12.9, 2.5, 6], 32); }; },
  // 42 — You are Downsize. Shrink powers, unlocked!
  //   Blocking: hero low angle: YOU in a green headband hold the teacup out on your left hand — the mouse-ogre inside shakes its tiny club at you; you pinch the air with your other hand and grin. Suki, awake at last, claps behind you. Green motes.
  //   Camera: low front, lens 22, slow push.
  (S, cam) => { const E = world(S, cam, FRONT); E.trayCup.visible = false; const Y = you(S, 'smug', UA, 0, { band: 0x3ad26a }); const O = oni(S, 'rage', [0, 0, 0], -30, TS, 'oni'); const Cp = cup58(S, 1.05); const K = suki(S, 'gleeful', [-2.6, 0, 0], 14); const au = aura44(S, 70, GREEN); allow(S, ['you', 'oni']); E.key(5, 4, 17, 1.0);
    return (t, d) => { E.update(t); const y2 = d * 0.3; Y.pose(ps(idle(t), hp([[0, { lFwd: 40, lUp: 10 }], [0.4, { lFwd: 84, lUp: 16 }], [y2, { lFwd: 84, lUp: 16, rFwd: 20 }], [y2 + 0.25, { lFwd: 84, lUp: 16, rFwd: 110, rUp: 26, turn: 14, nod: 4 }]], t))); face(Y, t, [[0, 'smug'], [y2 + 0.2, 'cocky'], [d * 0.8, 'wink']]); Y.band.wave(t);
      const p = pinky(Y, 'L'); Cp.position.set(p.x, p.y + 0.02, p.z + 0.3); place(O, p.x, p.y + 0.16 + Math.abs(Math.sin(t * 12)) * 0.08, p.z + 0.3, -30); O.U(t, { rFwd: 120 + Math.sin(t * 16) * 30, lUp: 50, nod: -20 }, talk(t, 2)); face(O, t, [[0, 'rage'], [d * 0.7, 'grumpy']]);
      K.pose(ps(idle(t, 1, 3), { rFwd: 96 + Math.sin(t * 15) * 12, lFwd: 96 - Math.sin(t * 15) * 12, rUp: -18, lUp: -18, bob: Math.abs(Math.sin(t * 7.5)) * 0.2 })); au(t, [UA[0], 1.2, UA[2]], 1, 2.4, 6, 0.4); unlockCam(cam, t / d, UA); }; },

  // 43 — So, which ninja did you get?
  //   Blocking: calm golden evening in the courtyard, the gate propped back up: YOU shrug at us, then point straight at the viewer; Suki waves her teacup behind you, Master Oko nods. Camera: high-ish front so you sit low in the frame under the recap list, lens 26.
  (S, cam) => { const E = world(S, cam, { ...FRONT, burst: 0 }); const Y = you(S, 'happy', [3, 0, 10], 0); const K = suki(S, 'gleeful', [-1.8, 0, 7], 10); const M1 = master(S, 'chill', [8.2, 0, 6.6], -12); E.key(3, 7, 18, 1.0);
    return (t, d) => { E.update(t); Y.pose(ps(idle(t), hp([[0, { rUp: 36, lUp: 36, rFwd: 40, lFwd: 40, tilt: 8 }], [d * 0.5, { rUp: 36, lUp: 36, rFwd: 40, lFwd: 40, tilt: 8 }], [d * 0.66, { rFwd: 92, rUp: -6, lUp: 8, tilt: 0 }]], t))); face(Y, t, [[0, 'happy'], [d * 0.6, 'wink']]);
      K.pose(ps(idle(t, 1, 3), { rUp: 150 + Math.sin(t * 9) * 16 })); M1.pose(ps(idle(t, 1, 5), { nod: Math.max(0, Math.sin(t * 5)) * 14, rFwd: -16, lFwd: -16 })); C(cam, t / d, [6.5, 10.5, 27], [5, 9.8, 25], [3, 9.0, -2], [3, 9.4, -4], 26); }; },
];
