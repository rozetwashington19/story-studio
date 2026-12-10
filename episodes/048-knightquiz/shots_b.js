// Episode 048 (quiz: What Knight Would You Be?) — lines 15–43: the four paths (A Stormbreaker, B Ironclad, C Dragonheart, D the Phantom Knight) and the recap.
import * as THREE from 'three';
import { idle, walk, run, D, seg, hit, track, talk, lookAt, anticipate, pinky, burst44, aura44, dust44, glow44, lance48, shield48, bolt48, spark48, steel48, ghost48, cloudSea48, rust48, BM48 } from '../../engine/kit.js';
import { you, wren, king, knight, RUSTY, ps, ramp, sm, lerp, place, faceCam, hd, hold, hn, lin, sml, shake, rumble, face, clamp01, C, V, allow, field, FRONT, BACK, SIDE, DZ, WRENAT, drag, DP, didle, gadd, gmix, gtrack, flapP, flee, horse, HRIDE, onHorse, inHand, RIDE, onDragon, whiteFlash } from './common.js';
import { orbs, trem } from './shots_a.js';

const CDR = [12, 0, -34];   // the dragon beside the royal box in path C (faces -x)
const ZAP = 0x9fd8ff, STEEL = 0xdfe8f4, GOLD = 0xffb040, GHOST = 0xb89aff;
const cheer = (t, ph = 0) => ({ rUp: 150 + Math.sin(t * 9 + ph) * 12, lUp: 150 + Math.cos(t * 9 + ph) * 12, bob: Math.abs(Math.sin(t * 6 + ph)) * 0.4, nod: -14 });
const HIPS = { rUp: 38, lUp: 38, rFwd: -8, lFwd: -8 };
const LAUGH = (t) => ({ lean: -10 + Math.sin(t * 12) * 4, nod: -16, bob: Math.abs(Math.sin(t * 12)) * 0.12, rUp: 30, lUp: 30, rFwd: 40, lFwd: 40 });
// path A rig: YOU on the plow horse with a lance, galloping along z toward the dragon
const AX = 6;                      // path A runs down x = 6
const rideA = (S, { col = '#c83a3a' } = {}) => { const H = horse(S, [AX, 0, 40], 180); const Y = you(S, 'determined', [AX, 0, 40], 180); const L = lance48(S, { col }); return { H, Y, L,
  U(t, { z, gallop = 1, rear = 0, pose = {}, lance = [180, -6], ry = 180 }) { H.root.position.set(AX, 0, z); H.root.rotation.y = ry * D; H.pose({ gallop, phase: t * 9, rear, neck: 10 }); onHorse(H, Y); Y.pose(ps(HRIDE, { rFwd: 58, rUp: 6, lFwd: 40, lUp: -6 }, pose)); inHand(L.g, Y, lance[0], lance[1]); } }; };

export const SHOTS_B = [
  // ===== A · CHARGE IT → STORMBREAKER =====
  // 15 — If you picked A, you jump on the old plow horse.
  //   Blocking: by the trough, YOU run two steps and vault onto the plow horse's back; it rears, straw hat flapping, then wheels toward the dragon. Camera: low 3/4 front, lens 26.
  (S, cam) => { const E = field(S, cam, SIDE); const G = drag(S); const H = horse(S, [AX, 0, 30], 200); const Y = you(S, 'determined', [AX - 5, 0, 33], 110); E.key(AX, 6, 40, 14); E.panic(1);
    return (t, d) => { E.update(t); G.pose(gadd(DP.loom, didle(t))); G.update(t); const jump = sm(t, 0.45, 1.0);
      const rear = Math.sin(sm(t, 1.0, d) * Math.PI) * 26; H.pose({ rear, neck: 20 - rear * 0.5, tail: 20, gallop: 0.2, phase: t * 6 }); H.root.rotation.y = lerp(200, 180, sm(t, 1.4, d)) * D;
      if (t < 1.0) { place(Y, lerp(AX - 5, AX - 1.2, sm(t, 0, 0.5)), Math.sin(jump * Math.PI) * 2.4, lerp(33, 30, jump), 110); Y.pose(t < 0.45 ? run(t, 1.1, 42) : { rLeg: 50, lLeg: -20, rUp: 90, lUp: 90, lean: 10 }); }
      else { onHorse(H, Y); Y.pose(ps(HRIDE, { rFwd: 40, lFwd: 40, rUp: 20, lUp: 20, lean: rear * -0.3 })); } face(Y, t, [[0, 'determined'], [1.0, 'cocky']]);
      C(cam, t / d, [AX - 20, 5, 36], [AX - 19, 5, 35], [AX - 1, 4.5, 30.5], [AX, 5, 30], 24); }; },
  // 16 — You grab a lance and charge!
  //   Blocking: galloping down the track side toward the dragon, lance levelled; the dragon rears ahead. Camera: tracking ahead of you, low, lens 26, then a whip to the dragon's face.
  (S, cam) => { const E = field(S, cam, SIDE); const G = drag(S); const R = rideA(S); E.key(AX, 6, 30, 14); E.panic(1);
    return (t, d) => { E.update(t); G.pose(gadd(DP.roar, didle(t))); G.update(t); G.mood(1); const z = 34 - t * 9; R.U(t, { z, pose: { lean: 12 } }); face(R.Y, t, [[0, 'furious']]);
      C(cam, t / d, [AX - 16, 5, z - 10], [AX - 15, 5, z - 9], [AX, 5.6, z - 1], [AX, 5.8, z - 1], 24); }; },
  // 17 — The dragon swats it. The lance snaps in half.
  //   Blocking: (a) the dragon's head swings sideways like a bat and smacks the lance tip — the front half spins away with splinters; (b) YOU stare at the stub, blinking, the horse skidding to a halt.
  //   Camera: (a) side wide, lens 24, shake on the hit; (b) front medium on you, lens 32.
  (S, cam) => { const E = field(S, cam, SIDE); const G = drag(S); const R = rideA(S); const b = burst44(S, 30, 0xf4e8c8); const hitT = 0.75; E.key(AX, 6, 22, 14); E.panic(1);
    return (t, d) => { const [k, q] = seg(t, d, [0.46]); E.update(t); const z = lerp(16, 9, sm(t, 0, hitT + 0.3));
      G.pose(gadd(gtrack([[0, gadd(DP.stand, { neck: [10, -30] })], [hitT - 0.2, gadd(DP.stand, { neck: [14, -36], head: [0, -20, 0] })], [hitT + 0.15, gadd(DP.stand, { neck: [6, 40], head: [0, 30, 0], jaw: 0.5 })], [hitT + 1.2, DP.loom]], t), didle(t))); G.update(t); G.mood(1);
      R.U(t, { z, gallop: 1 - sm(t, hitT, hitT + 0.6), pose: k ? { nod: 16, turn: -10 } : { lean: 12 } }); R.L.snap(sm(t, hitT, hitT + 0.9)); const tp = R.L.tip(); b(t, [tp.x, tp.y, tp.z - 4], hitT, { speed: 6, size: 0.6 });
      face(R.Y, t, [[0, 'furious'], [hitT + 0.1, 'stunned'], [d * 0.6, 'blank']]);
      if (k === 0) { C(cam, q, [AX + 18, 6, 16], [AX + 17, 6, 15], [AX - 1, 8, 6], [AX - 1, 8, 6], 24); shake(cam, t, hitT, 1.6); } else { const h = hd(R.Y); C(cam, q, [h[0] + 5.4, h[1] + 0.9, h[2] - 5.4], [h[0] + 4.6, h[1] + 0.7, h[2] - 4.6], [h[0], h[1] - 0.3, h[2]], [h[0], h[1] - 0.3, h[2]], 32); } }; },
  // 18 — Then the sky cracks, and lightning hits your broken lance.
  //   Blocking: the golden sky goes stormy; YOU raise the broken lance in protest — a jagged bolt cracks down onto its stub, white flash, sparks fountain off you and the horse.
  //   Camera: low wide behind-left of you looking up into the bolt, lens 20; flash frames on the strike.
  (S, cam) => { const E = field(S, cam, SIDE); const G = drag(S); const R = rideA(S); R.L.snap(1); const B = bolt48(S); const sp = burst44(S, 60, ZAP); const st = 1.6; const WF = whiteFlash(S); E.key(AX, 7, 16, 16); E.panic(1);
    return (t, d) => { E.update(t); E.storm(sm(t, 0, 1.2)); G.pose(gadd(DP.stand, didle(t))); G.update(t); R.U(t, { z: 9, gallop: 0, pose: hit([[0.4, {}], [1.0, { rFwd: 160, rUp: 4, nod: -24 }]], t), lance: [180, lerp(-6, 72, sm(t, 0.4, 1.0))] });
      const tp = R.L.tip(); const k = t > st ? Math.max(0, 1 - (t - st) / 0.9) * (0.6 + 0.4 * Math.sin(t * 60)) : 0; B.strike([tp.x + 14, 90, tp.z - 40], [tp.x, tp.y, tp.z], k, t); E.flash(k); sp(t, [tp.x, tp.y, tp.z], st, { speed: 10, size: 0.7, life: 1.1 });
      face(R.Y, t, [[0, 'eyebrow'], [st, 'bugeyes']]); C(cam, t / d, [AX - 6, 2.0, 20], [AX - 5, 1.8, 18.5], [AX, 9, 6], [AX + 1, 13, 4], 20); shake(cam, t, st, 1.8); WF(cam, t > st && t < st + 0.06 ? 0.85 : 0); }; },
  // 19 — It doesn't hurt. Your hair stands straight up.
  //   Blocking: close-up of YOU on the horse, electricity crackling all over you, your ginger hair rising straight up (stretches), then a slow grin. Camera: front close-up, lens 36, push.
  (S, cam) => { const E = field(S, cam, SIDE); E.storm(1); const R = rideA(S); R.L.snap(1); const sk = spark48(S); const au = aura44(S, 60, ZAP); E.key(AX, 7, 2, 18, 0xbfe0ff);
    return (t, d) => { E.update(t); R.U(t, { z: 9, gallop: 0, pose: hit([[0, { rFwd: 150, nod: -10 }], [0.6, { rFwd: 160, nod: 4, rUp: 10 }]], t), lance: [180, 78] }); const h = hd(R.Y);
      if (R.Y.hairMesh) R.Y.hairMesh.scale.set(1, 1 + 0.9 * sm(t, 0.5, 1.4), 1); sk.set(t, [h[0], h[1], h[2]], 1.8, 1); au(t, [h[0], h[1] - 3, h[2]], 1, 2.2, 5, 0.4);
      face(R.Y, t, [[0, 'bugeyes'], [d * 0.55, 'gleeful']]); const p = sm(t, 0, d); C(cam, p, [h[0] - 5.2, h[1] + 1.2, h[2] - 5.6], [h[0] - 4.2, h[1] + 1.0, h[2] - 4.6], [h[0], h[1] + 0.3, h[2]], [h[0], h[1] + 0.4, h[2]], 34); }; },
  // 20 — You point it. Zap! The dragon flees, tail smoking.
  //   Blocking: (a) YOU point the stub at the dragon — a bolt leaps from it into the dragon's chest; the dragon jolts, eyes wide. (b) the dragon scrambles up and flies off over the stand, its tail tip smoking.
  //   Camera: (a) over your shoulder toward the dragon, lens 24; (b) wide low from the track, lens 20, tilting up as it flies away.
  (S, cam) => { const E = field(S, cam, SIDE); E.storm(1); const G = drag(S); const R = rideA(S); R.L.snap(1); const B = bolt48(S); const sk = spark48(S); const zt = 0.55; const WF = whiteFlash(S); E.key(AX, 7, 16, 14); E.panic(1);
    return (t, d) => { const [k, q] = seg(t, d, [0.45]); E.update(t); R.U(t, { z: 9, gallop: 0, pose: { rFwd: 90, rUp: 0, nod: -6 }, lance: [180, 6] }); const tp = R.L.tip();
      const zap = t > zt && t < zt + 0.7 ? 0.8 + 0.2 * Math.sin(t * 60) : 0; const ch = G.headPos(); B.strike([tp.x, tp.y, tp.z], [ch.x, ch.y - 5, ch.z - 2], zap, t); E.flash(zap * 0.6);
      const fly = sm(t, d * 0.45, d); G.root.position.set(0, fly * 34, DZ - fly * 40); G.root.rotation.x = -fly * 0.4;
      G.pose(gadd(t < zt ? DP.stand : t < d * 0.45 ? gadd(DP.roar, { jaw: 1, wing: [40, -0.1] }) : gadd(DP.fly, flapP(t, 1.4, 1)), { tail: [Math.sin(t * 20) * 20, 0] })); G.eyes(1); G.mood(t > zt ? -1 : 1); G.smoke(t, t > zt ? 1 : 0); G.update(t);
      sk.set(t, [ch.x, ch.y - 4, ch.z - 2], 3, zap); face(R.Y, t, [[0, 'determined'], [zt + 0.2, 'gleeful']]);
      if (k === 0) { C(cam, q, [AX + 16, 6, 8], [AX + 15, 6.2, 7], [2, 9, -3], [2, 9, -3], 24); shake(cam, t, zt, 1.2); } else C(cam, q, [AX + 4, 2.4, 22], [AX + 4, 2.2, 21], [0, 12, -24], [0, 30, -60], 20); WF(cam, t > zt && t < zt + 0.05 ? 0.7 : 0); }; },
  // 21 — You are Stormbreaker. Lightning powers, unlocked!  (unlock card over y 0.24–0.50: the stormy sky; YOU low in frame)
  //   Blocking: hero low angle — YOU on the rearing plow horse, the broken lance raised, electricity arcing down your arm, ice-blue motes swirling, storm clouds splitting to gold behind.
  //   Camera: low angle orbit, lens 22.
  (S, cam) => { const E = field(S, cam, BACK); E.storm(0.6); const R = rideA(S); R.L.snap(1); const sk = spark48(S); const au = aura44(S, 90, ZAP); const B = bolt48(S); E.key(AX, 6, 18, 20, 0xbfe0ff);
    return (t, d) => { E.update(t); const rear = 18 + Math.sin(t * 2) * 4; R.U(t, { z: 9, gallop: 0, rear, pose: { rFwd: 170, rUp: 6, nod: -10 }, lance: [180, 80] }); if (R.Y.hairMesh) R.Y.hairMesh.scale.set(1, 1.7, 1); const tp = R.L.tip();
      sk.set(t, [tp.x, tp.y, tp.z], 1.6, 1); au(t, [AX, 1, 9], 1, 3.6, 9, 0.5); const k = (t % 1.1) < 0.18 ? 0.9 : 0; B.strike([tp.x - 8, 80, tp.z - 30], [tp.x, tp.y, tp.z], k, t); E.flash(k * 0.4);
      face(R.Y, t, [[0, 'cocky'], [d * 0.5, 'beam']]); C(cam, t / d, [AX - 10, 5.5, 7], [AX - 8.6, 5.4, 7.4], [AX, 8.6, 9], [AX, 9.0, 9], 22); }; },

  // ===== B · SHIELD WREN → IRONCLAD =====
  // 22 — If you picked B, you grab a shield and run to Wren.
  //   Blocking: YOU sprint across the track with the round shield and skid to a stop in front of Wren, shield up, between him and the dragon. Camera: low tracking from the side, lens 24.
  (S, cam) => { const E = field(S, cam, SIDE); const G = drag(S); const W = wren(S, 'terror', WRENAT, 180); const Y = you(S, 'determined', [18, 0, 7], -90); const Sh = shield48(S); E.key(4, 6, 18, 14); E.panic(1);
    return (t, d) => { E.update(t); G.pose(gadd(DP.loom, didle(t))); G.smoke(t, 1); G.update(t); W.pose(ps(idle(t), trem(t, 1.3), { nod: -20 })); const arr = sm(t, 0, d * 0.75); const x = lerp(18, 0.4, arr), z = lerp(7, 5.6, arr);
      place(Y, x, 0, z, lerp(-90, 180, sm(t, d * 0.6, d * 0.85))); Y.pose(arr < 0.98 ? ps(run(t, 1.4, 44), { lFwd: 70 }) : ps(idle(t), { lFwd: 95, lUp: 0, rFwd: 40, lean: 10 })); face(Y, t, [[0, 'determined'], [d * 0.8, 'furious']]);
      const p = pinky(Y, 'L'); Sh.g.position.set(p.x, p.y + 0.3, p.z); Sh.g.quaternion.copy(Y.root.quaternion); Sh.g.rotateY(arr > 0.9 ? 0 : 0.8); if (arr > 0.9) Sh.g.position.z -= 0.5;
      C(cam, t / d, [x + 3, 2.6, 22], [x + 1, 2.6, 21], [x - 1, 4, 6], [x - 1, 4.4, 6], 24); }; },
  // 23 — The dragon takes a huge breath.
  //   Blocking: the dragon rears up, its chest swelling, wings half-open, a glow building in its throat; YOU (small, foreground) brace the shield. Camera: low over your shoulder looking up, lens 20.
  (S, cam) => { const E = field(S, cam, BACK); const G = drag(S); const W = wren(S, 'terror', WRENAT, 180); const Y = you(S, 'furious', [0.4, 0, 5.6], 180); const Sh = shield48(S); const gl = glow44(0xff7a20, 6, 0); S.add(gl); E.key(2, 6, 12, 16); E.panic(1);
    return (t, d) => { E.update(t); G.pose(gadd(gtrack([[0, DP.loom], [d * 0.8, DP.breath]], t), didle(t))); G.torso.scale.setScalar(1 + 0.08 * sm(t, 0, d)); G.update(t); G.mood(1); const h = G.headPos(); gl.position.set(h.x, h.y - 3, h.z); gl.material.opacity = 0.7 * sm(t, d * 0.4, d);
      W.pose(ps(idle(t), trem(t, 1.3), { nod: -30 })); Y.pose(ps(idle(t), { lFwd: 120, lUp: 0, rFwd: 40, lean: 10, nod: -24 })); const p = pinky(Y, 'L'); Sh.g.position.set(p.x, p.y + 0.4, p.z - 0.4); Sh.g.rotation.set(-0.5, 0, 0);
      C(cam, t / d, [-3.5, 2.2, 15], [-3, 2.0, 13.5], [0, 12, -6], [0, 15, -10], 20); }; },
  // 24 — Fire pours down. The shield burns away.
  //   Blocking: (a) a torrent of orange fire pours from the jaws onto your shield; (b) close on the shield: it blackens, glows, and crumbles to embers in your hand.
  //   Camera: (a) side wide, lens 22; (b) close on the shield + your face, lens 34.
  (S, cam) => { const E = field(S, cam, SIDE); const G = drag(S); const W = wren(S, 'terror', [0.4, 0, 8.6], 180); const Y = you(S, 'furious', [0.4, 0, 5.6], 180); const Sh = shield48(S); E.key(3, 5, 10, 18, 0xffa060); E.panic(1); S.userData.allowContact = [];
    return (t, d) => { const [k, q] = seg(t, d, [0.45]); E.update(t); G.pose(gadd(DP.blast, didle(t, 0.4))); G.fire(t, sm(t, 0, 0.3)); G.update(t); G.mood(1); W.pose(ps(idle(t), trem(t, 1.5), { nod: -10, rFwd: 120, lFwd: 120 }));
      Y.pose(ps(idle(t), trem(t, 0.8), { lFwd: 125, lUp: 0, rFwd: 40, lean: 14, nod: 10 })); const p = pinky(Y, 'L'); Sh.g.position.set(p.x, p.y + 0.5, p.z - 0.5); Sh.g.rotation.set(-0.7, 0, 0); Sh.burn(sm(t, 0.4, d * 0.95), t);
      face(Y, t, [[0, 'furious'], [d * 0.7, 'gasp']]);
      if (k === 0) C(cam, q, [17, 4, 14], [16, 4.2, 13], [0, 7, 0], [0, 7, 0], 22); else C(cam, q, [-7, 5.2, 0.5], [-6.3, 5.2, 1.0], [0.4, 5.0, 4.8], [0.4, 5.0, 5.0], 32); }; },
  // 25 — But you don't. Your skin turns to shining steel.
  //   Blocking: through the flames, close-up: YOU open your eyes; a silver sheen sweeps over your face and hands — chrome skin catching the fire light. Camera: front close-up, lens 38, push.
  (S, cam) => { const E = field(S, cam, SIDE); const G = drag(S); const Y = you(S, 'wince', [0.4, 0, 5.6], 180); const W = wren(S, 'terror', [0.4, 0, 8.6], 180); const fl = aura44(S, 90, 0xff8a2a); const sh = aura44(S, 40, STEEL); E.key(0.4, 5, -4, 24, 0xffa060); E.key(2, 6, -2, 10, 0xffffff);
    return (t, d) => { E.update(t); G.pose(gadd(DP.blast, didle(t, 0.4))); G.fire(t, 0.5); G.update(t); const st = sm(t, 0.5, 1.8); steel48(Y, st); Y.pose(ps(idle(t), trem(t, 1 - st), hit([[0, { lFwd: 60, rFwd: 60, nod: 6 }], [1.2, { lFwd: 95, rFwd: 95, rUp: -10, lUp: -10, nod: 12 }]], t)));
      W.pose(ps(idle(t), trem(t, 1.5))); face(Y, t, [[0, 'wince'], [0.7, 'stunned'], [1.8, 'whoa']]); const h = hd(Y); fl(t, [h[0], 0.5, h[2]], 1, 2.6, 7, 0.9); sh(t, [h[0], 1, h[2]], st, 1.6, 5, 0.35);
      C(cam, sm(t, 0, d), [h[0] - 6, h[1] + 0.4, h[2] - 3.5], [h[0] - 5.2, h[1] + 0.4, h[2] - 3.0], [h[0], h[1] - 0.4, h[2]], [h[0], h[1] - 0.4, h[2]], 34); }; },
  // 26 — The fire just tickles. You actually laugh.
  //   Blocking: YOU stand in the stream of fire laughing, shoulders bouncing, scratching your neck where it tickles; Wren peeks out from behind you, jaw dropping. Camera: front medium, lens 30, slow arc.
  (S, cam) => { const E = field(S, cam, SIDE); const G = drag(S); const Y = you(S, 'haha', [0.4, 0, 5.6], 180); const W = wren(S, 'stunned', [3.2, 0, 9.6], 160); steel48(Y, 1); E.key(1, 5, 14, 14, 0xffa060); E.key(3, 4, 1, 16, 0xff8a40);
    return (t, d) => { E.update(t); G.pose(gadd(DP.blast, didle(t, 0.4))); G.fire(t, 1); G.update(t); Y.pose(ps(idle(t), LAUGH(t), t > d * 0.5 ? { rFwd: 150, rUp: -20, lFwd: 10 } : {})); face(Y, t, [[0, 'haha'], [d * 0.5, 'beam']]);
      W.pose(ps(idle(t), hit([[0, { turn: -20 }], [d * 0.4, { turn: -50, nod: -10, lean: -6 }]], t))); face(W, t, [[0, 'stunned'], [d * 0.5, 'whoa']]);
      C(cam, t / d, [-5, 5, 21], [-2.5, 5, 21.5], [1.4, 4.2, 6], [1.4, 4.3, 6], 30); }; },
  // 27 — The dragon checks its own mouth, confused.
  //   Blocking: the fire sputters out; the dragon pulls its head back, cranes it down and sideways to peer at its own jaws, opening and closing them, then looks at YOU, brows worried; a puff of smoke.
  //   Camera: close 3/4 on the head, lens 32, push.
  (S, cam) => { const E = field(S, cam, SIDE); const G = drag(S); const Y = you(S, 'smug', [0.4, 0, 5.6], 180); steel48(Y, 1); E.key(6, 14, 6, 20);
    return (t, d) => { E.update(t); G.pose(gadd(gtrack([[0, DP.blast], [0.6, gadd(DP.stand, { neck: [20, 24], head: [30, -10, 34], jaw: 0.7 })], [d * 0.55, gadd(DP.stand, { neck: [20, 24], head: [26, -10, 34], jaw: 0.1 })], [d * 0.85, gadd(DP.stand, { neck: [14, -8], head: [24, 0, -10], jaw: 0.3 })]], t), { jaw: Math.max(0, Math.sin(t * 7)) * 0.4 * sm(t, 0.6, d * 0.55) }));
      G.fire(t, 1 - sm(t, 0, 0.35)); G.smoke(t, sm(t, 0.3, 0.6)); G.mood(lerp(1, -1, sm(t, 0.4, 1.0))); G.update(t); Y.pose(ps(idle(t), HIPS));
      const h = G.headPos(); C(cam, t / d, [h.x + 9, h.y + 1, h.z + 8], [h.x + 7.5, h.y + 0.6, h.z + 7], [h.x, h.y - 1.2, h.z + 1.5], [h.x, h.y - 1.2, h.z + 1.5], 32); }; },
  // 28 — You are Ironclad. Steel skin, unlocked!  (unlock card over y 0.24–0.50: the dragon's chest + sky; YOU low)
  //   Blocking: hero shot: YOU, chrome-skinned, fists on hips on the scorched track; Wren cheering beside you; silver motes rising; the stunned dragon behind with a smoke puff. Camera: low push-in, lens 24.
  (S, cam) => { const E = field(S, cam, FRONT); const G = drag(S); const Y = you(S, 'cocky', [0.4, 0, 5.6], 0); const W = wren(S, 'cheese', [5.2, 0, 6.4], -20); steel48(Y, 1); E.scorch(1); const au = aura44(S, 80, STEEL); E.key(1, 6, 16, 18, 0xffffff);
    return (t, d) => { E.update(t); G.pose(gadd(DP.stand, { neck: [14, -6], head: [24, 0, -8] }, didle(t))); G.mood(-1); G.smoke(t, 0.5); G.update(t); Y.pose(ps(idle(t), HIPS, { nod: -6 })); W.pose(ps(idle(t), cheer(t)));
      au(t, [0.4, 0.5, 5.6], 1, 2.4, 7, 0.4); face(Y, t, [[0, 'cocky'], [d * 0.5, 'beam']]); C(cam, t / d, [3, 1.6, 21], [2.4, 1.4, 19], [1.4, 6.6, 4], [1.4, 7.0, 4], 24); }; },

  // ===== C · JUMP ON ITS BACK → DRAGONHEART =====
  // 29 — If you picked C, you climb the royal stands,
  //   Blocking: the dragon has prowled up to the grandstand (side-on, head swinging over the royal box); YOU scramble up the empty tiers beside the box, tier to tier, past fleeing spectators. Camera: front-left, tilting up with you, lens 24.
  (S, cam) => { const E = field(S, cam, FRONT); const G = drag(S, CDR, -90); const Y = you(S, 'determined', [-10.2, 0, -42.6], 180); E.key(-10, 10, -36, 16); E.panic(1);
    const steps = [[0, 0, -42.6], [0.7, 2.85, -46.0], [1.4, 5.45, -50.2], [2.1, 8.05, -54.0]];
    return (t, d) => { E.update(t); G.pose(gadd(DP.loom, { neck: [0, -24] }, didle(t))); G.update(t); G.mood(1); let i = 0; while (i < steps.length - 1 && t > steps[i + 1][0]) i++; const a = steps[i], b = steps[Math.min(i + 1, steps.length - 1)]; const u = i === steps.length - 1 ? 1 : ramp(t, a[0], b[0]);
      place(Y, -10.2, lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * 1.4, lerp(a[2], b[2], u), 180); Y.pose(ps(run(t, 1.1, 44), { rUp: 60, lUp: 30, lean: 16 })); face(Y, t, [[0, 'determined']]);
      C(cam, t / d, [-22, 6, -26], [-21, 10, -28], [-10, 4, -44], [-10, 10, -52], 24); }; },
  // 30 — and leap right onto the dragon's neck!
  //   Blocking: from the top of the royal box YOU leap across the gap — arms out, a high arc against the sky — and land astride the base of the dragon's neck. Camera: low, looking up at the leap, lens 22.
  (S, cam) => { const E = field(S, cam, FRONT); const G = drag(S, CDR, -90); const Y = you(S, 'gleeful', [-4, 11.3, -45], 90); E.panic(1);
    return (t, d) => { E.update(t); G.pose(gadd(DP.loom, { neck: [0, -24] }, didle(t, 0.5))); G.update(t); const s = G.seat(); const k = sm(t, 0.3, d * 0.8);
      if (k < 1) { place(Y, lerp(-4, s.p.x, k), lerp(11.3, s.p.y - 1.9, k) + Math.sin(k * Math.PI) * 6, lerp(-45, s.p.z, k), lerp(90, 60, k)); Y.pose(t < 0.3 ? { lean: 14, rUp: 30, lUp: 30, rLeg: 20 } : { rUp: 150, lUp: 150, rLeg: 40, lLeg: -30, lean: 10 }); }
      else { onDragon(G, Y); Y.pose(RIDE); } face(Y, t, [[0, 'gleeful'], [d * 0.8, 'whoa']]); C(cam, t / d, [-2, 2, -14], [-1, 2, -15], [0, 12, -40], [3, 13, -38], 22); }; },
  // 31 — It bucks. It spins. It shoots into the sky.
  //   Blocking: (a) the dragon bucks — rears and stamps with YOU clinging on; (b) it spins in place, tail whipping; (c) it crouches and launches straight up, dust exploding off the track.
  //   Camera: (a) side medium lens 24, (b) high wide lens 22, (c) low looking up lens 18.
  (S, cam) => { const E = field(S, cam, SIDE); const G = drag(S, [0, 0, DZ], 0); const Y = you(S, 'terror', [0, 0, 0], 0); const dr = dust44(S, 34, 0xd8c098); E.panic(1);
    return (t, d) => { const [k, q] = seg(t, d, [0.33, 0.66]); E.update(t); const ta = d * 0.33, tb = d * 0.66;
      if (k === 0) { const r = Math.abs(Math.sin(t * 5)) * 22; G.pose(gadd(DP.stand, { rear: r, tail: [Math.sin(t * 8) * 40, 20] })); }
      else if (k === 1) { G.root.rotation.y = (t - ta) * 5; G.pose(gadd(DP.stand, { tail: [60, 10], wing: [30, 0.3] })); }
      else { const u = t - tb; const lift = sm(u, 0.15, 1.2); G.root.rotation.y = (tb - ta) * 5; G.root.position.y = lift * lift * 40; G.pose(gadd(u < 0.15 ? gadd(DP.stand, { crouch: 0.7 }) : DP.fly, flapP(t, 1.4, 1), { pitch: -lift * 20 })); dr(t, [0, 0, DZ], tb + 0.15, 20, 1.4); }
      G.update(t); onDragon(G, Y); Y.pose(ps(RIDE, { lean: 34 + Math.sin(t * 9) * 6, rUp: k === 1 ? 60 : -10, lUp: k === 1 ? 70 : -10 })); face(Y, t, [[0, 'terror'], [ta, 'dizzy'], [tb, 'bigmouth']]);
      if (k === 0) C(cam, q, [24, 6, 6], [23, 6.4, 5], [0, 10, DZ + 4], [0, 10, DZ + 4], 24); else if (k === 1) C(cam, q, [30, 30, 30], [26, 28, 32], [0, 6, DZ], [0, 6, DZ], 22); else { C(cam, q, [6, 1.2, DZ + 26], [6, 1.0, DZ + 25], [0, 10, DZ], [0, 40, DZ - 4], 18); shake(cam, t, tb + 0.15, 1.5); } }; },
  // 32 — You hold on, above the clouds, screaming.
  //   Blocking: high above the clouds, the dragon banks and dives with YOU flat on its neck, screaming, hair whipping; clouds rush past. Camera: flying alongside, lens 26, slight roll.
  (S, cam) => { const E = field(S, cam, BACK); cloudSea48(S, { y: 172 }); const G = drag(S, [0, 200, 0], 0); const Y = you(S, 'bigmouth', [0, 0, 0], 0);
    return (t, d) => { E.update(t); const z = -t * 30; G.root.position.set(Math.sin(t * 1.4) * 3, 200 + Math.sin(t * 2.2) * 3, z); G.pose(gadd(DP.fly, flapP(t, 1.2, 1), { roll: Math.sin(t * 1.4) * 22, pitch: Math.sin(t * 2.2) * 6 })); G.update(t); onDragon(G, Y);
      Y.pose(ps(RIDE, { lean: 40, nod: -30 + Math.sin(t * 14) * 4 })); if (Y.hairMesh) Y.hairMesh.rotation.x = -0.3 + Math.sin(t * 30) * 0.05; face(Y, t, [[0, 'bigmouth'], [d * 0.5, 'terror']]);
      const s = G.seat().p; C(cam, t / d, [s.x + 14, s.y + 7, s.z + 8], [s.x + 12, s.y + 6, s.z + 6], [s.x, s.y, s.z], [s.x, s.y, s.z], 26); }; },
  // 33 — Then it slows down, and starts to purr.
  //   Blocking: the dragon levels into a lazy glide over golden clouds, wings spread still; its eyes half-close happily, a rumble through its neck; YOU slowly sit up, blinking. Camera: front 3/4 on the head + you, lens 28.
  (S, cam) => { const E = field(S, cam, FRONT); cloudSea48(S, { y: 172, tint: 0xffe0c0 }); const G = drag(S, [0, 200, 0], 0); const Y = you(S, 'stunned', [0, 0, 0], 0);
    return (t, d) => { E.update(t); G.root.position.set(0, 200 + Math.sin(t * 1.2) * 1, -t * 18); G.pose(gadd(DP.fly, { wing: [6 + Math.sin(t * 1.5) * 4, 0], neck: [6, Math.sin(t * 0.8) * 8], head: [0, 0, Math.sin(t * 9) * 2] })); G.eyes(1 - 0.7 * sm(t, 0.4, 1.2)); G.mood(-1); G.update(t);
      onDragon(G, Y); Y.pose(ps(RIDE, { lean: lerp(36, 6, sm(t, 0.4, 1.6)), nod: lerp(-20, 0, sm(t, 0.4, 1.6)) })); face(Y, t, [[0, 'stunned'], [d * 0.6, 'tinysmile']]);
      const s = G.seat().p; C(cam, t / d, [s.x - 10, s.y + 4, s.z + 18], [s.x - 8, s.y + 3.4, s.z + 16], [s.x, s.y + 2, s.z + 4], [s.x, s.y + 2, s.z + 4], 28); }; },
  // 34 — Nobody ever dared to ride it. Now it's yours.
  //   Blocking: YOU pat the dragon's neck; the dragon turns its huge head back toward you and nuzzles your hand; you grin. Golden sun behind. Camera: close two-shot from the side, lens 30.
  (S, cam) => { const E = field(S, cam, BACK); cloudSea48(S, { y: 172, tint: 0xffd0a0 }); const G = drag(S, [0, 200, 0], 0); const Y = you(S, 'happy', [0, 0, 0], 0);
    return (t, d) => { E.update(t); G.root.position.set(0, 200, -t * 16); G.pose(gadd(DP.fly, { wing: [6 + Math.sin(t * 1.5) * 4, 0], neck: [lerp(6, 40, sm(t, 0.3, 1.4)), lerp(0, 70, sm(t, 0.3, 1.4))], head: [0, lerp(0, 60, sm(t, 0.3, 1.4)), 0] })); G.eyes(0.5); G.mood(-1); G.update(t);
      onDragon(G, Y); Y.pose(ps(RIDE, { lean: 6, rFwd: 60 + Math.sin(t * 6) * 10, rUp: 20, turn: 30 })); face(Y, t, [[0, 'happy'], [d * 0.5, 'beam']]);
      const s = G.seat().p; C(cam, t / d, [s.x + 17, s.y + 4, s.z + 7], [s.x + 15.5, s.y + 3.6, s.z + 6], [s.x + 1.5, s.y + 2.6, s.z + 2], [s.x + 1.5, s.y + 2.6, s.z + 2], 28); }; },
  // 35 — You are Dragonheart. Dragon bond, unlocked!  (unlock card over y 0.24–0.50: sunset sky; the dragon + YOU low in frame)
  //   Blocking: the dragon swoops past the low sun, wings wide, YOU sitting tall on its neck with one fist raised; orange-gold motes trail behind. Camera: low, backlit, lens 24.
  (S, cam) => { const E = field(S, cam, FRONT); cloudSea48(S, { y: 172, tint: 0xffd0a0 }); const G = drag(S, [0, 200, 0], 0); const Y = you(S, 'beam', [0, 0, 0], 0); const au = aura44(S, 120, GOLD);
    return (t, d) => { E.update(t); G.root.position.set(-6 + t * 4, 196 + t * 1.2, -20); G.root.rotation.y = 70 * D; G.pose(gadd(DP.fly, flapP(t, 0.7, 0.7), { neck: [16, 0], head: [-10, 0, 0] })); G.eyes(1); G.mood(0); G.update(t);
      onDragon(G, Y); Y.pose(ps(RIDE, { lean: 0, rUp: 150, rFwd: 0, nod: -8 })); const s = G.seat().p; au(t, [s.x, s.y - 4, s.z], 1, 7, 10, 0.7); face(Y, t, [[0, 'beam']]);
      C(cam, t / d, [s.x + 6, s.y - 9, s.z + 30], [s.x + 4, s.y - 9, s.z + 27], [s.x, s.y + 7, s.z], [s.x, s.y + 7.6, s.z], 24); }; },

  // ===== D · RUN AND HIDE → THE PHANTOM KNIGHT =====
  // 36 — If you picked D, you run.
  //   Blocking: YOU bolt past the hay bales toward the striped ARMOR tent, arms flailing, the dragon's roar behind; cartoonishly fast. Camera: low front backing away, lens 24, the dragon roaring behind.
  (S, cam) => { const E = field(S, cam, SIDE); const G = drag(S); const [TX, TZ] = BM48.tent; const Y = you(S, 'bigmouth', [-6, 0, 10], -60); E.key(-14, 6, 20, 14); E.panic(1);
    return (t, d) => { E.update(t); G.pose(gadd(DP.roar, didle(t))); G.update(t); const x = -6 - t * 10, z = 10 + t * 3.6; place(Y, x, 0, z, -70); Y.pose(flee(t, 1.6)); face(Y, t, [[0, 'bigmouth']]);
      C(cam, t / d, [x - 12, 2.6, z + 8], [x - 13, 2.6, z + 8.6], [x + 2, 5, z - 2], [x + 2, 5, z - 2], 24); }; },
  // 37 — You dive into the armor tent and hide in a rusty suit.
  //   Blocking: (a) inside the tent: YOU dive through the door and roll; (b) a rusty suit of armor stands between the polished ones — its visor clanks down, and two eyes blink inside (it's YOU).
  //   Camera: (a) inside, wide, lens 22; (b) slow push on the rusty suit, lens 30.
  (S, cam) => { const E = field(S, cam, SIDE); const [TX, TZ] = BM48.tent; const Y = you(S, 'terror', [TX + 9, 0, TZ], -90); const R = you(S, 'suspicious', [TX, 0, TZ - 4.6], 0, RUSTY); rust48(R); E.key(TX + 2, 5, TZ + 3, 12); S.userData.creep = 0.5; E.stands[1].visible = false;
    return (t, d) => { const [k, q] = seg(t, d, [0.45]); E.update(t); Y.root.visible = k === 0; R.root.visible = k === 1;
      if (k === 0) { const u = sm(t, 0, d * 0.45); place(Y, lerp(TX + 9, TX + 1, u), Math.sin(u * Math.PI) * 1.2, TZ + 0.5, -90); Y.pose({ lean: 50 * u, rUp: 160, lUp: 160, rLeg: -20 }); face(Y, t, [[0, 'terror']]); C(cam, q, [TX - 4, 3.2, TZ + 4.5], [TX - 4.2, 3.0, TZ + 4.2], [TX + 4, 2.6, TZ], [TX + 2, 2, TZ], 22); }
      else { R.pose(ps(idle(t, 0.3), { rUp: -4, lUp: -4, turn: Math.sin(t * 3) * 8 })); face(R, t, [[0, 'suspicious'], [d * 0.8, 'nervous']]); C(cam, q, [TX + 3.4, 4.8, TZ + 2.6], [TX + 2.8, 4.8, TZ + 1.8], [TX, 4.4, TZ - 4.6], [TX, 4.6, TZ - 4.6], 30); } }; },
  // 38 — The dragon rips the whole tent away.
  //   Blocking: the dragon's head comes down over the tent, jaws clamp the peak and the whole striped canvas tears away upward, sunlight pouring in on the rack of armor (the rusty one trembling).
  //   Camera: wide low from the field side, lens 22, tilting up with the canvas.
  (S, cam) => { const E = field(S, cam, SIDE); const [TX, TZ] = BM48.tent; const G = drag(S, [TX + 6, 0, TZ - 26], -10); const R = you(S, 'terror', [TX, 0, TZ - 4.6], 0, RUSTY); rust48(R); E.stands[1].visible = false; E.key(TX, 6, TZ + 6, 14);
    return (t, d) => { E.update(t); const rip = sm(t, 0.7, d * 0.95); G.pose(gadd(gtrack([[0, DP.loom], [0.7, gadd(DP.sniff, { neck: [30, 0], head: [30, 0, 0], jaw: 0.6 })], [d, gadd(DP.loom, { neck: [70, 0], head: [-30, 0, 0], jaw: 0.1 })]], t), didle(t, 0.4))); G.update(t); G.mood(1);
      E.rip(rip); R.pose(ps(idle(t), trem(t, 1.5), { rUp: -4, lUp: -4 })); face(R, t, [[0, 'nervous'], [d * 0.6, 'terror']]); C(cam, t / d, [TX + 30, 4, TZ + 14], [TX + 29, 3.8, TZ + 13], [TX + 2, 9, TZ - 8], [TX + 2, 14, TZ - 10], 20); }; },
  // 39 — It stares right at you, and sees nothing.
  //   Blocking: the dragon's head lowers right in front of the rusty suit, one huge eye level with your visor, sniffing; you shimmer and fade — the dragon squints, sees an empty stand, tilts its head.
  //   Camera: over the dragon's snout onto you, then a close on its eye; lens 30.
  (S, cam) => { const E = field(S, cam, SIDE); const [TX, TZ] = BM48.tent; E.rip(1); const G = drag(S, [TX + 1, 0, TZ - 26], 0); const R = you(S, 'terror', [TX, 0, TZ - 4.6], 0, RUSTY); rust48(R); const sh = aura44(S, 60, GHOST); E.stands[1].visible = false; E.key(TX + 2, 6, TZ + 4, 14);
    return (t, d) => { E.update(t); G.pose(gadd(DP.sniff, { neck: [12, 0], head: [10, 0, Math.sin(t * 2) * 16 * sm(t, d * 0.6, d)], jaw: 0.05 }, didle(t, 0.3))); G.smoke(t, 0.6); G.update(t); G.mood(lerp(1, -0.6, sm(t, d * 0.6, d)));
      const gk = sm(t, 0.6, d * 0.8); ghost48(R, gk * 0.92); R.pose(ps(idle(t), trem(t, 1 - gk), { rUp: -4, lUp: -4 })); face(R, t, [[0, 'terror'], [d * 0.6, 'wince']]); sh(t, [TX, 0.5, TZ - 4.6], gk * (1 - gk) * 4, 1.6, 5, 0.3);
      const h = G.headPos(); const mx = (TX + h.x) / 2, mz = (TZ - 4.6 + h.z) / 2; C(cam, t / d, [mx + 16, 6, mz + 3], [mx + 15, 5.8, mz + 2.4], [mx, 5, mz], [mx, 5, mz], 22); }; },
  // 40 — You look down. Your hands are gone. You're invisible!
  //   Blocking: close: a faint shimmer outline of YOU (violet motes where your hands should be) raises its hands and turns them over; the face flickers into view for a beat — delighted. Camera: front close-up, lens 34.
  (S, cam) => { const E = field(S, cam, SIDE); const [TX, TZ] = BM48.tent; E.rip(1); const R = you(S, 'whoa', [TX, 0, TZ - 4.6], 20, RUSTY); rust48(R); const sh = aura44(S, 80, GHOST); const hs = aura44(S, 40, GHOST); E.stands[1].visible = false; E.key(TX + 2, 6, TZ + 4, 14);
    return (t, d) => { E.update(t); const flick = (t > d * 0.55 && t < d * 0.75) ? 0.45 : 0.74; ghost48(R, flick); R.pose(ps(idle(t), hit([[0, { nod: 30, rFwd: 40, lFwd: 40 }], [0.6, { nod: 34, rFwd: 80, lFwd: 80, rUp: 10, lUp: 10 }], [d * 0.55, { nod: -4, rFwd: 70, lFwd: 70, rUp: 30, lUp: 30 }]], t)));
      face(R, t, [[0, 'whoa'], [d * 0.55, 'gleeful']]); const p = pinky(R, 'R'), q = pinky(R, 'L'); hs(t, [(p.x + q.x) / 2, (p.y + q.y) / 2 - 0.6, (p.z + q.z) / 2], 1, 1.0, 1.6, 0.3); sh(t, [TX, 0.2, TZ - 4.6], 0.6, 1.8, 6, 0.3);
      faceCam(cam, sm(t, 0, d), hd(R, -0.8), 20, { dist: 7.2, lens: 34, side: 0.6, push: 0.8, look: -0.6 }); }; },
  // 41 — You grab Wren, tickle its nose, and it sneezes itself away.
  //   Blocking: (a) on the track, Wren floats sideways out of the dragon's path (carried by invisible hands), legs kicking, baffled; (b) a feather drifts up and tickles the dragon's nostril — nose twitch… a colossal sneeze blasts it backward into the sky in a cloud of dust.
  //   Camera: (a) front medium, lens 28; (b) side wide, lens 20, shake on the sneeze.
  (S, cam) => { const E = field(S, cam, SIDE); const G = drag(S); const W = wren(S, 'confused', WRENAT, 0); const R = you(S, 'gleeful', [WRENAT[0] - 1, 0, WRENAT[2] + 2.6], 0, RUSTY); rust48(R); ghost48(R, 0.93); const sn = burst44(S, 80, 0xe8f0ff); const dr = dust44(S, 34, 0xd8c098);
    const fe = new THREE.Mesh(new THREE.ConeGeometry(0.18, 1.4, 6), new THREE.MeshStandardMaterial({ color: 0xf4f0ff, roughness: 0.8 })); S.add(fe); E.key(0, 6, 18, 14); E.panic(1); allow(S, ['you', 'wren']);
    return (t, d) => { const [k, q] = seg(t, d, [0.42]); E.update(t); const ta = d * 0.42, sz = ta + 1.2;
      if (k === 0) { const u = sm(t, 0.1, ta); place(W, lerp(WRENAT[0], 8, u), 1.6 + Math.sin(t * 9) * 0.2, lerp(WRENAT[2], 14, u), lerp(0, -60, u)); place(R, W.root.position.x - 0.2, 0, W.root.position.z + 2.4, -60);
        R.pose(ps(walk(t, 0.6), { rFwd: 90, lFwd: 90 })); W.pose(ps(walk(t * 2, 1.4, 40), { rUp: 30, lUp: 30, nod: -10 })); face(W, t, [[0, 'confused'], [ta * 0.6, 'dopey']]); G.pose(gadd(DP.stand, didle(t))); fe.visible = false;
        C(cam, q, [2, 4, 28], [4, 4, 27], [3, 4, 11], [5, 4, 12], 28); }
      else { W.root.visible = false; R.root.visible = false; const u = t - ta; const h = G.headPos(); fe.visible = u < 1.3; fe.position.set(h.x + 1 + Math.sin(u * 9) * 0.4, h.y - 1 + Math.sin(u * 4) * 0.4, h.z + 4.6); fe.rotation.z = Math.sin(u * 12) * 0.6;
        const blow = sm(t, sz, d); G.root.position.set(0, blow * 30, DZ - blow * 50); G.root.rotation.x = -blow * 1.2; G.pose(gadd(t < sz ? gadd(DP.stand, { head: [-20 * sm(u, 0.4, 1.1), 0, 0], neck: [10 * sm(u, 0.4, 1.1), 0], jaw: 0.3 * sm(u, 0.4, 1.1) }) : gadd(DP.roar, { jaw: 1, wing: [60, 0] }), didle(t, 0.3)));
        G.mood(-1); G.update(t); sn(t, [h.x, h.y, h.z + 5], sz, { speed: 18, size: 1.6, life: 1.0 }); dr(t, [0, 0, DZ + 6], sz, 22, 1.4); C(cam, q, [-24, 5, 24], [-23, 5.4, 23], [0, 12, DZ + 2], [0, 16, DZ - 8], 20); shake(cam, t, sz, 2); } }; },
  // 42 — You are the Phantom Knight. Invisibility, unlocked!  (unlock card over y 0.24–0.50: sky; Wren + the shimmer low)
  //   Blocking: on the empty track, Wren holds hands with a faint violet shimmer-outline of YOU in rusty armor; the shimmer gives a thumbs-up and flickers half-visible, grinning. Violet motes swirl. Camera: low push, lens 26.
  (S, cam) => { const E = field(S, cam, FRONT); const W = wren(S, 'cheese', [2.6, 0, 8], -14); const R = you(S, 'cocky', [-1.8, 0, 8], 10, RUSTY); rust48(R); const au = aura44(S, 100, GHOST); E.scorch(0); E.key(0, 6, 20, 16); allow(S, ['you', 'wren']);
    return (t, d) => { E.update(t); ghost48(R, 0.45 + 0.12 * Math.sin(t * 5)); R.pose(ps(idle(t), { rFwd: 70, rUp: 20, lFwd: 20, lUp: 40 })); W.pose(ps(idle(t), cheer(t), { lUp: 60 })); au(t, [-1.8, 0.4, 8], 1, 2.4, 7, 0.45); face(R, t, [[0, 'cocky'], [d * 0.5, 'wink']]);
      C(cam, t / d, [0.6, 1.6, 23], [0.4, 1.4, 21], [0.4, 6.8, 7], [0.4, 7.0, 7], 26); }; },
  // 43 — So, which knight did you get?
  //   Blocking: YOU back on the calm field (as in line 2), the four orbs circling, you point at us. Camera: front medium, lens 30.
  (S, cam) => { const E = field(S, cam, FRONT); const Y = you(S, 'smug', [6, 0, 18], -10); const O = orbs(S); E.key(8, 6, 26, 12);
    return (t, d) => { E.update(t); Y.pose(ps(idle(t), hit([[0, {}], [0.4, { rFwd: 92, rUp: -6 }]], t))); face(Y, t, [[0, 'smug'], [d * 0.5, 'wink']]); O(t + 1, [6, 5.3, 18], 2.5, 1, 3);
      C(cam, t / d, [5.2, 4.9, 30], [5.5, 4.8, 28.5], [6, 4.4, 18], [6, 4.6, 18], 30); }; },
];
