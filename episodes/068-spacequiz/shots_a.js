// Episode 068 (quiz: What Space Hero Would You Be?) — the loop shot (lines 1 + 44) and lines 2–14: hook, setup, the four option cards, PICK ONE.
import * as THREE from 'three';
import { idle, walk, run, D, seg, hit, track, pinky, SIT, orb44, burst44, dust44, glow44, aura44, toss62, flash58, rock68, pizza68, pizzaBox68, cone68, remote68, fireball68, LN68 } from '../../engine/kit.js';
import { you, juno, folk, robot, RP, RS, JS, stomp, ps, ramp, sm, lerp, lv, lp, place, faceCam, hd, hp, sp, shake, rumble, face, clamp01, C, V, allow, world, FRONT, BACK, SIDE, HERO, R0, JU, HIDE, CRASH, RK, OC, GOLD, GREEN, trem, flee, inHand, rkey, headPt } from './common.js';

// four option orbs circling a point
export const orbs = (S) => { const O = OC.map(c => orb44(S, c, 0.3)); return (t, c, r = 2.1, k = 1, sp_ = 2.2) => O.forEach((o, i) => { const a = t * sp_ + i * Math.PI / 2; o.g.position.set(c[0] + Math.cos(a) * r, c[1] + Math.sin(a * 0.5 + i) * 0.5, c[2] + Math.sin(a) * r * 0.55); o.g.scale.setScalar(k); }); };
// the pizza box YOU carry flat on your left palm: carryBox(B, Y) + BOXHOLD
export const pbox = (S) => pizzaBox68(S, 0.8);
export const BOXHOLD = { lFwd: 64, lUp: -6 };
export const carryBox = (B, Y, dy = 0.1) => { const p = pinky(Y, 'L'); B.position.set(p.x, p.y + dy, p.z); B.rotation.set(0, Y.root.rotation.y, 0); };
// a stack of n boxes carried in both arms
export const stack = (S, n = 4) => { const g = new THREE.Group(); S.add(g); for (let i = 0; i < n; i++) { const b = pizzaBox68(g, 0.8); b.position.y = i * 0.25; b.rotation.y = (i % 2 ? 0.12 : -0.08) * i; } return g; };
export const CARRY = { rFwd: 66, lFwd: 66, rUp: -10, lUp: -10 };
export const carryP = (P, A, dy = 0.05) => { const a = pinky(A, 'R'), b = pinky(A, 'L'); P.position.set((a.x + b.x) / 2, (a.y + b.y) / 2 + dy, (a.z + b.z) / 2); P.rotation.y = A.root.rotation.y; };
// Juno's ice-cream cone in her right hand: carryCone(Cn, J) + LICK
export const icone = (S) => cone68(S, JS * 1.0);
export const LICK = { rFwd: 112, rUp: -16 };
export const carryCone = (Cn, J) => { const p = pinky(J, 'R'); Cn.position.set(p.x, p.y - 0.15, p.z); Cn.rotation.set(0, J.root.rotation.y, 0); };
const lick = (t) => ({ nod: 8 + Math.max(0, Math.sin(t * 5)) * 10, rFwd: Math.max(0, Math.sin(t * 5)) * 6 });

// LOOP — the opening frame and the frame the video ends on. u = seconds relative to the cut (line 1 plays u 0 → +2.7, line 44 plays u −d → 0).
//   Blocking: backlit landing pad at lunar dusk, the Earth and a thousand stars overhead. The robot (x 0, z −30) glares down at YOU (foreground, 3/4 back, pizza box on your palm, trembling); he throws his arms wide and roars;
//   you look up at him, then turn your head toward us. Little Juno licks her ice cream between you, not a care in the world. Camera: low slow crane-in from behind your shoulder, lens 20 — a scale shot against the low sun.
export const LOOP = (u0) => (S, cam) => { const E = world(S, cam, BACK); const O = robot(S, 'rage'); const Y = you(S, 'terror', [2.5, 0, 7.5], 168); const Bx = pbox(S); const J = juno(S, 'happy', JU, 24); const Cn = icone(S); E.key(8, 5, 15, 1.1);
  return (t, d) => { const u = u0 === 0 ? t : t - d; E.U(u + 10); O.U(u + 10, sp([[-3, RP.loom], [-0.3, RP.loom], [0.9, RP.roar]], u)); face(O, u, [[-9, 'rage'], [0.5, 'yell']]); rkey(E, O, 3);
    const turn = sm(u, -1.6, -0.6); Y.pose(ps(idle(u + 10), BOXHOLD, { nod: -24, turn: lerp(0, 50, turn), rUp: 14, lean: -6 }, trem(u, 1))); face(Y, u, [[-9, 'gasp'], [-1.0, 'terror']]); carryBox(Bx, Y);
    J.pose(ps(idle(u + 10, 1, 3), LICK, lick(u + 10))); carryCone(Cn, J);
    const p = sm(u, -3.2, 3.0); C(cam, p, [9.5, 1.3, 20.5], [8.6, 1.2, 17.8], [1.6, 7.7, -4], [1.2, 8.9, -10], 20); if (u > 0.8) rumble(cam, u, 0.6); }; };

export const SHOTS_A = [
  // 2 — Your choice decides the power you unlock.
  //   Blocking: YOU alone on the landing pad (LUNA PIZZA glowing behind on the left, rockets on the right), box on one palm, the other palm up; four orbs — red, blue, yellow, green — circle you; you follow them, amazed. Camera: front medium, push-in, lens 30.
  (S, cam) => { const E = world(S, cam, { ...FRONT, crash: 0 }); const Y = you(S, 'ooh', HERO, -8); const O = orbs(S); const Bx = pbox(S); E.key(2, 6, 16, 0.8);
    return (t, d) => { E.U(t); Y.pose(ps(idle(t), BOXHOLD, hit([[0, { rFwd: 30 }], [0.35, { rFwd: 72, rUp: 22 }]], t), { turn: Math.sin(t * 2.2) * 26, nod: -6 })); face(Y, t, [[0, 'ooh'], [d * 0.5, 'whoa']]); carryBox(Bx, Y);
      O(t + 1, [HERO[0], 6.0, HERO[2]], 2.6, sm(t, 0, 0.3) * 0.75); C(cam, t / d, [1.6, 4.9, 24], [2.0, 4.8, 22], [3, 4.2, 8], [3, 4.4, 8], 30); }; },
  // 3 — You live on the moon.
  //   Blocking: scale shot — all of Moon Town under the Earth: dome houses with warm windows, LUNA PIZZA's neon on the left, three rockets on their pads on the right, the comms tower, far ridges. Townsfolk stroll about; YOU cross the pad with a pizza box.
  //   Camera: low wide crane rising from the south, lens 20, horizon low so the Earth and the stars fill the frame.
  (S, cam) => { const E = world(S, cam, { ...FRONT, crash: 0 }); const Y = you(S, 'happy', [-1, 0, 9], 80); const Bx = pbox(S); const W0 = [[-20, 6, 80, 1], [10, 22, -90, 2], [-30, 16, 60, 3], [24, 12, -100, 4], [14, -22, 250, 5], [-6, 34, 0, 6], [36, 14, 200, 7], [-14, -18, 110, 0]]; const W = W0.map(([x, z, ry, i]) => folk(S, i, 'happy', [x, 0, z], ry));
    return (t, d) => { E.U(t); W.forEach((w, i) => { const [x, z, ry] = W0[i]; place(w, x + Math.sin(ry * D) * t * 1.9, 0, z + Math.cos(ry * D) * t * 1.9); w.pose(walk(t + i, 0.9, 22)); });
      place(Y, -1 + t * 2.0, 0, 9); Y.pose(ps(walk(t, 1.0, 24), BOXHOLD)); carryBox(Bx, Y); C(cam, t / d, [12, 5, 66], [9, 11, 60], [-3, 17, -30], [-3, 21, -30], 20); }; },
  // 4 — You're no hero. You just deliver pizza.
  //   Blocking: (a) YOU cross the pad behind a wobbling stack of four LUNA PIZZA boxes; two townsfolk stride past the other way and don't even look; (b) close: you peer round the stack at us, deadpan, then a small smile — no powers, just pizza.
  //   Camera: (a) 3/4 front low tracking, lens 26; (b) front close-up, lens 34.
  (S, cam) => { const E = world(S, cam, { ...FRONT, crash: 0 }); const Y = you(S, 'chill', [0.5, 0, 8], 70); const St = stack(S, 4); const A1 = folk(S, 1, 'stern', [9, 0, 2.2], -90), A2 = folk(S, 4, 'happy', [14, 0, 0.6], -90); E.key(4, 4, 16, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.52]); E.U(t); const w = Math.min(t, d * 0.52);
      place(Y, 0.5 + w * 2.0, 0, 8, k === 0 ? 70 : lerp(70, 14, sm(t, d * 0.52, d * 0.62))); Y.pose(ps(k === 0 ? walk(t, 1.0, 24) : idle(t), CARRY, k === 0 ? { tilt: Math.sin(t * 6) * 5 } : hp([[d * 0.52, { tilt: 0, turn: 0 }], [d * 0.68, { tilt: 14, turn: 10, bodyTilt: 6 }]], t))); face(Y, t, [[0, 'chill'], [d * 0.52, 'flat'], [d * 0.82, 'happy']]); carryP(St, Y); St.rotation.z = Math.sin(t * 6) * 0.05;
      [A1, A2].forEach((a, i) => { place(a, (i ? 14 : 9) - t * 4.0, 0, i ? 0.6 : 2.2); a.pose(walk(t + i, 1.1, 26)); });
      if (k === 0) C(cam, q, [9.5, 2.6, 17.6], [9.6, 2.8, 16.6], [2.0, 3.2, 8], [3.6, 3.4, 8], 26); else faceCam(cam, q, hd(Y), 14, { dist: 8.8, lens: 34, side: 0.9, push: 0.7, look: -0.2, up: 0 }); }; },
  // 5 — Then one night, something crashes outside town,
  //   Blocking: (a) over your shoulder (back to us, box in hand) a fireball tears across the stars and comes down behind the town — a white flash, then a ring of dust; (b) close: you spin round toward us lit orange by the glow, alarmed; the ground shakes.
  //   Camera: (a) low behind you tilting down with the fireball, lens 22; (b) close-up from the crash side, lens 32, rumble.
  (S, cam) => { const E = world(S, cam, { ...FRONT, crash: 0 }); const Y = you(S, 'happy', HERO, 176); const Bx = pbox(S); const fb = fireball68(S, 2.4); const fl = flash58(S, 0xffffff), du = dust44(S, 30, 0xc8c8e0); E.key(1, 5, 2, 1.1);
    return (t, d) => { const [k, q] = seg(t, d, [0.56]); const ti = d * 0.5; E.U(t); E.crash.visible = t >= ti; const f = ramp(t, 0.05, ti); const P0 = [190, 250, -400], P1 = [CRASH[0], 3, CRASH[2]]; fb.visible = t < ti; fb.position.set(...lv(P0, P1, f * f * 0.4 + f * 0.6)); const dn = Math.hypot(190, 247, 326); fb.userData.tail([190 / dn, 247 / dn, -326 / dn], 1.2);
      du(t, [CRASH[0], 1, CRASH[2]], ti, 46, 1.4); fl(cam, t >= ti ? Math.max(0, 1 - (t - ti) * 9) : 0); E.key(CRASH[0], 14, CRASH[2] + 8, t >= ti ? 16 * Math.exp(-(t - ti) * 2.2) + 2 : 0, 2, 0xff8a40, 400);
      Y.pose(ps(idle(t), BOXHOLD, k === 0 ? { nod: -28, rUp: 20 } : hp([[d * 0.56, { nod: 10 }], [d * 0.7, { nod: -8, lean: -6, rUp: 20 }]], t), trem(t, k * 0.8))); face(Y, t, [[0, 'happy'], [0.5, 'ooh'], [d * 0.56, 'suspicious'], [d * 0.8, 'gasp']]); carryBox(Bx, Y);
      if (k === 0) { C(cam, q, [7.5, 2.2, 22], [7, 2.6, 20], [40, 50, -120], [1, 9, -74], 22); if (t >= ti) shake(cam, t, ti, 2.4, 0.6); } else { C(cam, q, [-0.6, 4.4, 1.2], [-0.2, 4.5, 2.0], [3, 4.6, 8], [3, 4.7, 8], 32); rumble(cam, t, 0.7); } }; },
  // 6 — and a giant robot climbs out.
  //   Blocking: beyond the town the robot hauls himself out of the smoking crater — antenna first, then the one-eyed steel head, arms swinging — and strides toward us. YOU (foreground, back to us, small) stagger backward; townsfolk sprint across; something small and green
  //   arcs out of the crater and bounces away to the right (the plant for path D). Camera: low on the pad looking up, lens 30, rumble + a shake on each stride.
  (S, cam) => { const E = world(S, cam, BACK); const O = robot(S, 'rage', [0, -22, CRASH[2]]); const Y = you(S, 'terror', [6.6, 0, 13], 180); const Bx = pbox(S); const N = folk(S, 2, 'terror', [-14, 0, 2], 90), N2 = folk(S, 5, 'terror', [16, 0, -4], -90); const rm = remote68(S, 2.4); const d1 = dust44(S, 24, 0xc8c8e0), d2 = dust44(S, 24, 0xc8c8e0);
    return (t, d) => { E.U(t); const up = sm(t, -0.5, 0.75); const z = lerp(CRASH[2], -52, sm(t, 0.2, d + 0.4)); place(O, 0, lerp(-22, 0, up), z); O.U(t, sp([[0, RP.over], [0.7, RP.loom]], t), up > 0.95 ? stomp(t) : {}); face(O, t, [[0, 'cyclops'], [d * 0.5, 'rage']]); rkey(E, O, 3.4);
      d1(t, [-2.5, 0.5, -62], 0.8, 12, 1.0); d2(t, [2.5, 0.5, -56], 1.4, 12, 1.0);
      const f = ramp(t, 0.15, 1.5); rm.position.set(lerp(3, 26, f), 8 + Math.sin(f * Math.PI) * 26, lerp(-70, 2, f)); rm.rotation.set(t * 9, t * 7, 0); rm.userData.glow(1);
      place(Y, 6.6, 0, lerp(13, 15.2, sm(t, 0.3, d))); Y.pose(ps(idle(t), BOXHOLD, { lean: -12, nod: -26, rUp: 50 }, trem(t, 1.2), { rLeg: Math.sin(t * 9) * 16, lLeg: -Math.sin(t * 9) * 16 })); face(Y, t, [[0, 'gasp'], [0.4, 'terror']]); carryBox(Bx, Y);
      place(N, -14 + t * 11, 0, 2, 90); N.pose(flee(t, 1.5)); place(N2, 16 - t * 10, 0, -4, -90); N2.pose(flee(t + 1, 1.5)); C(cam, t / d, [5.5, 2.3, 28], [5.2, 2.1, 26], [0.6, 8, -40], [0.6, 11, -44], 30); rumble(cam, t, 0.5); shake(cam, t, 0.8, 1.4, 0.5); shake(cam, t, 1.4, 1.4, 0.5); }; },
  // 7 — He's hungry. And he eats rockets.
  //   Blocking: (a) the robot snatches the nearest rocket off its pad like a hot dog, tips it into his mouth and bites the nose clean off — bits fly; (b) low hero angle on his face: he stuffs the rest in, chews with a huge grin, then his eye slides down toward the next one.
  //   Camera: (a) low 3/4 from the pad, lens 24, shake on the bite; (b) worm's-eye push on the face, lens 30.
  (S, cam) => { const E = world(S, cam, SIDE); const O = robot(S, 'cyclops'); const rk = E.rockets[0]; const bits = toss62(S, 18, [0xe8303a, 0xf6f6fa, 0x8a94ac], 0.5); const P0 = [RK[0][0], 0.55, RK[0][2]];
    return (t, d) => { const [k, q] = seg(t, d, [0.56]); E.U(t); const tB = d * 0.4; O.U(t, sp([[0, { ...RP.stand, lUp: 50, lean: 8, bodyTilt: -8 }], [0.4, { ...RP.stand, lUp: 60, lean: 10, bodyTilt: -10 }], [tB - 0.1, { lFwd: 122, lUp: -8, nod: -6, rUp: 14 }], [tB + 0.12, { lFwd: 126, lUp: -8, nod: 12, rUp: 14 }], [tB + 0.5, { lFwd: 110, lUp: -8, nod: 8, rUp: 14 }], [tB + 0.85, { lFwd: 14, lUp: 14, nod: 4 + Math.sin(t * 14) * 6, rUp: 14 }], [d, { lFwd: 8, lUp: 14, nod: 10 + Math.sin(t * 14) * 5, rUp: 14, turn: 24 }]], t)); face(O, t, [[0, 'cyclops'], [tB - 0.3, 'bigmouth'], [tB + 0.1, 'cheese'], [d * 0.84, 'evil']]); rkey(E, O, 2.8);
      const g1 = sm(t, 0.12, 0.42), rz = sm(t, 0.4, tB - 0.05) * 1.75; const h = pinky(O, 'L'); const m = 6.4; const tgt = [h.x + Math.sin(rz) * m, h.y - Math.cos(rz) * m + 1, h.z + 1.5]; const p = lv(P0, tgt, g1); const gone = sm(t, tB + 0.2, tB + 0.55); rk.position.set(p[0] - gone * 5, p[1], p[2]); rk.rotation.z = rz; rk.userData.bite(t >= tB ? 1 : 0); rk.scale.setScalar(1.25 * (1 - gone * 0.96)); rk.visible = gone < 0.99;
      const mo = headPt(O, 0, -0.2, 1.0); bits(t, mo, [mo[0] + 4, 2, mo[2] + 16], tB, { arc: 5, spread: 12, life: 1.1, bounce: 0.5 });
      if (k === 0) { C(cam, q, [21, 4, 7], [19, 5, 5], [6, 16, -30], [5, 20.5, -30], 24); shake(cam, t, tB, 2.0, 0.5); } else { const hh = hd(O); C(cam, q, [hh[0] + 6, hh[1] - 13, hh[2] + 26], [hh[0] + 5, hh[1] - 11, hh[2] + 23], [hh[0], hh[1] - 0.5, hh[2] + 2], [hh[0], hh[1], hh[2] + 2], 30); } }; },
  // 8 — And little Juno is eating ice cream, right in his way.
  //   Blocking: (a) little Juno stands in the open, licking a pink ice cream, her back to the danger; behind her a steel foot the size of a truck slams down and the dust rolls past her; (b) close: Juno's happy face — the scoop wobbles with the next footstep; she steadies it and keeps licking.
  //   Camera: (a) low 3/4 front, lens 26, shake on the footfall; (b) close-up, lens 36.
  (S, cam) => { const E = world(S, cam, SIDE); const O = robot(S, 'evil', [0, 0, -46]); const J = juno(S, 'happy', JU, 24); const Cn = icone(S); const du = dust44(S, 30, 0xc8c8e0); E.key(-2, 4, -3, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.U(t); const st = sm(t, 0.3, 1.1), st2 = sm(t, d * 0.55, d * 0.8); place(O, 0, 0, lerp(-46, -36, st) + st2 * 6); O.U(t, RP.loom, { rLeg: Math.sin(st * Math.PI) * 40, lLeg: Math.sin(st2 * Math.PI) * 40 }); rkey(E, O, 2.6); du(t, [-2.5, 0.5, -28], 1.1, 14, 1.2);
      const wob = t > d * 0.8 ? Math.sin((t - d * 0.8) * 30) * Math.exp(-(t - d * 0.8) * 5) : 0; J.pose(ps(idle(t, 1, 3), LICK, t > d * 0.8 && t < d * 0.92 ? { nod: 0 } : lick(t))); face(J, t, [[0, 'happy'], [d * 0.5, 'beam'], [d * 0.8, 'ooh'], [d * 0.93, 'happy']]); carryCone(Cn, J); Cn.userData.scoop.position.x = wob * 0.2; Cn.rotation.z = wob * 0.3;
      if (k === 0) { C(cam, q, [0.5, 1.5, -1.5], [-0.2, 1.7, -2.8], [-4, 4.2, -11], [-4, 5.2, -12], 26); shake(cam, t, 1.1, 1.8, 0.6); } else { faceCam(cam, q, hd(J), 24, { dist: 4.6, lens: 36, side: 0.4, push: 0.5, look: -0.1, up: 0 }); shake(cam, t, d * 0.8, 0.8, 0.4); } }; },
  // 9 — So, what do you do?
  //   Blocking: close-up of YOU: you look toward Juno, then up at the robot, and set your jaw. Camera: front close-up push, lens 36.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'gasp', HERO, -20); const Bx = pbox(S); E.key(2, 6, 16, 0.9);
    return (t, d) => { E.U(t); Y.pose(ps(idle(t), BOXHOLD, trem(t, 0.6), hp([[0, { turn: -44, nod: 4 }], [0.22, { turn: 20, nod: -22, lean: -6 }], [d * 0.7, { turn: 0, nod: -4 }]], t))); face(Y, t, [[0, 'gasp'], [d * 0.6, 'determined']]); carryBox(Bx, Y);
      faceCam(cam, sm(t, 0, d), hd(Y), -20, { dist: 7.6, lens: 36, side: 0.6, push: 1.0, look: 0.5 }); }; },
  // 10 — Option A: throw a moon rock at him.  (card + dots own the top 30 %: action in the lower two thirds)
  //   Blocking: YOU crouch, scoop up a moon rock with both hands, wind up like a pitcher and let fly — the rock streaks up and out of frame toward the two giant steel legs behind you. Camera: low front 3/4, lens 24.
  (S, cam) => { const E = world(S, cam, SIDE); const O = robot(S, 'rage'); const Y = you(S, 'determined', HERO, 28); const ball = rock68(S, 0.5, 5); E.key(8, 4, 14, 0.9);
    return (t, d) => { E.U(t); O.U(t, RP.loom); rkey(E, O); Y.pose(ps(idle(t), hp([[0, { rFwd: 40, lFwd: 40, lean: 40, nod: 20, bob: -0.5 }], [0.55, { rFwd: 70, lFwd: 70, rUp: -24, lUp: -24, lean: 6 }], [1.0, { rFwd: -60, rUp: 20, lean: -12, bodyTurn: -24, nod: -10, lFwd: 60 }], [1.35, { rFwd: 150, rUp: 6, lean: 14, bodyTurn: 20, rLeg: -18, lLeg: 22 }], [2.2, { rFwd: 110, lean: 8, bodyTurn: 10 }]], t))); face(Y, t, [[0, 'determined'], [1.0, 'furious'], [1.4, 'yell']]);
      const p = pinky(Y, 'R'); const fl = ramp(t, 1.3, 2.0); ball.visible = t > 0.3 && fl < 1; ball.position.set(lerp(p.x, -2, fl), lerp(p.y + 0.3, 26, fl) + Math.sin(fl * Math.PI) * 2, lerp(p.z, -16, fl)); ball.rotation.set(t * 8, t * 5, 0); C(cam, t / d, [11, 1.8, 17.5], [10.4, 2.0, 16.4], [2.8, 6.8, 6], [2.8, 7.2, 6], 24); }; },
  // 11 — Option B: run and grab Juno.
  //   Blocking: seen from the robot's side: little Juno in the foreground (back to us, licking away), YOU sprint in from the pad straight toward her, arms out, and drop to one knee to scoop her up. Camera: low, pulling back a touch, lens 30.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'determined', [1, 0, 2], -161); const J = juno(S, 'happy', JU, 20); const Cn = icone(S); E.key(-6, 5, -18, 1.6);
    return (t, d) => { E.U(t); const w = sm(t, 0, 1.5); place(Y, lerp(1.2, -3.2, w), 0, lerp(3, -8.2, w), -161); Y.pose(ps(w < 0.97 ? run(t, 1.6, 46) : idle(t), hp([[1.2, {}], [1.6, { rFwd: 80, lFwd: 80, rUp: 18, lUp: 18, lean: 26, bob: -0.5 }]], t))); face(Y, t, [[0, 'determined'], [1.3, 'yell']]);
      J.pose(ps(idle(t, 1, 3), LICK, lick(t), hp([[1.3, { turn: 0 }], [1.6, { turn: 0, nod: -14 }]], t))); face(J, t, [[0, 'happy'], [1.5, 'ooh']]); carryCone(Cn, J);
      C(cam, t / d, [-11, 2.0, -16.4], [-11.5, 2.2, -17.4], [-2.5, 2.9, -7], [-2.5, 3.2, -7], 26); }; },
  // 12 — Option C: throw him a pizza.
  //   Blocking: YOU whip a whole pizza out of the box, wind up and fling it like a frisbee — it spins up and away toward the giant steel legs behind you. Camera: low front 3/4 from the other side, lens 26.
  (S, cam) => { const E = world(S, cam, SIDE); const O = robot(S, 'rage'); const Y = you(S, 'mischief', HERO, -24); const pz = pizza68(S, 1.0); E.key(-3, 4, 15, 0.9);
    return (t, d) => { E.U(t); O.U(t, RP.loom); rkey(E, O); Y.pose(ps(idle(t), hp([[0, { rFwd: 60, rUp: -10, lFwd: 40 }], [0.5, { rFwd: 50, rUp: -50, bodyTurn: 34, lean: 6, lFwd: 30 }], [0.95, { rFwd: 96, rUp: 50, bodyTurn: -30, lean: 10, rLeg: -14, lLeg: 18 }], [1.7, { rFwd: 90, rUp: 30, bodyTurn: -14, lean: 6 }]], t))); face(Y, t, [[0, 'mischief'], [0.6, 'furious'], [0.95, 'yell']]);
      const p = pinky(Y, 'R'); const fl = ramp(t, 0.9, 1.7); pz.visible = fl < 1; pz.position.set(lerp(p.x, 4, fl), lerp(p.y + 0.15, 25, fl) + Math.sin(fl * Math.PI) * 2, lerp(p.z, -14, fl)); pz.rotation.set(fl * 0.9, t * 16, 0.2); C(cam, t / d, [-5, 1.8, 17.5], [-4.4, 2.0, 16.4], [3.2, 6.6, 6], [3.2, 7.0, 6], 26); }; },
  // 13 — Option D: hide in a crater.
  //   Blocking: YOU sprint across the dust, arms flailing, and dive feet-first into a little crater — only your red cap and two wide eyes stick out over the rim, shaking. Camera: low from the east looking across the rim, lens 28.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'terror', [14.5, 0, 9], 110); E.key(28, 5, 12, 1.2);
    return (t, d) => { E.U(t); const w = ramp(t, 0, 1.0), j = sm(t, 1.0, 1.7); const x = w < 1 ? lerp(14.5, 17, w) : lerp(17, HIDE[0], j), z = w < 1 ? lerp(9, 6.6, w) : lerp(6.6, HIDE[2], j); const y = j > 0 ? lerp(0, -1.45, j) + Math.sin(j * Math.PI) * 4.6 : 0; place(Y, x, y, z, w < 1 ? 118 : lerp(118, 62, j));
      Y.pose(j <= 0 ? flee(t, 1.3) : j < 1 ? { rUp: 150, lUp: 150, rLeg: 60, lLeg: 60 } : ps(SIT, { nod: 20, lean: 6, rFwd: 60, lFwd: 60 }, trem(t, 2))); face(Y, t, [[0, 'terror'], [1.0, 'bigmouth'], [1.7, 'scared']]);
      C(cam, t / d, [31.5, 3.6, 13.5], [30.5, 3.3, 12.4], [22, 2.6, 4], [22, 3.0, 4], 28); }; },
  // 14 — Pick one! You have five seconds.  (+5.3 s countdown: grid 0.19–0.43 and ring 0.48–0.62 over the frame, so YOU stay in the bottom third)
  //   Blocking: YOU stand on the pad facing us, pizza box in hand, looking toward the rocks / Juno / the box / the crater, deciding; behind you the robot looms, chest lights blinking, flexing his fingers; Juno licks on.
  //   Camera: very slow orbit + push from a high-ish angle so you sit low in frame, lens 26.
  (S, cam) => { const E = world(S, cam, SIDE); const O = robot(S, 'rage'); const Y = you(S, 'thinking', [3, 0, 10], 0); const Bx = pbox(S); const J = juno(S, 'happy', JU, 24); const Cn = icone(S); E.key(3, 7, 18, 1.1);
    return (t, d) => { E.U(t); O.U(t, RP.loom, { rFwd: 8 + Math.max(0, Math.sin(t * 2.4)) * 10, turn: Math.sin(t * 0.5) * 6 }); face(O, t, [[0, 'rage'], [d * 0.5, 'eyebrow'], [d * 0.8, 'evil']]); rkey(E, O);
      Y.pose(ps(idle(t), BOXHOLD, { turn: Math.sin(t * 1.3) * 36, nod: -4 + (Math.sin(t * 0.65) > 0.8 ? 14 : 0) }, t > d * 0.75 ? { rFwd: 20, rUp: 20 } : {})); face(Y, t, [[0, 'thinking'], [d * 0.35, 'suspicious'], [d * 0.7, 'determined']]); carryBox(Bx, Y);
      J.pose(ps(idle(t, 1, 3), LICK, lick(t))); carryCone(Cn, J); C(cam, t / d, [6.5, 10.5, 27], [5, 9.8, 25], [3, 9.0, -2], [3, 9.4, -4], 26); }; },
];
