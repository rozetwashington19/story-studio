// Episode 074 (quiz: What Desert Hero Would You Be?) — lines 15–43: the four paths (A sand, B shadow, C dance, D nap) and the recap.
import * as THREE from 'three';
import { idle, walk, run, D, seg, pinky, SIT, burst44, dust44, aura44, glow44, flash58, slipper74, bow74, sandHand74, shade74, ribbon74, zzz74, ring74 } from '../../engine/kit.js';
import { you, sami, folk, guard, cobra, CP, cl, csp, chp, kv, PS, ps, ramp, sm, lerp, lv, lp, place, faceCam, hd, hp, sp, shake, rumble, face, clamp01, C, V, allow, world, FRONT, BACK, SIDE, LOW, HERO, COB, CAS, SAM, SRY, STALL, JAR, GATE, OC, RED, BLUE, GOLD, GREEN, trem, flee, inHand, v3a, chicken, groove, YAWN } from './common.js';
import { SANDC, stage, patP, hjar, JS, fly, throwP, kick } from './shots_a.js';

const UA = [3, 0, 8];                                        // where YOU stand for the unlock cards
const unlockCam = (cam, p, U) => C(cam, p, [U[0] + 2.6, 2.1, U[2] + 10.2], [U[0] + 2.2, 2.2, U[2] + 9.5], [U[0], 5.3, U[2]], [U[0], 5.35, U[2]], 22);
const unlockCam2 = (cam, p, U) => C(cam, p, [U[0] - 3.0, 1.7, U[2] + 9.0], [U[0] - 2.4, 1.8, U[2] + 8.2], [U[0], 5.5, U[2]], [U[0], 5.55, U[2]], 24);
const clap = (t, s = 14) => ({ rFwd: 70, lFwd: 70, rUp: -18 + Math.sin(t * s) * 14, lUp: -18 + Math.sin(t * s) * 14 });
// the fans at every unlock: two neighbours + little Sami. mode 'clap' | 'groove' | 'sleep'
const fans = (S, mode = 'clap') => { const f0 = mode === 'sleep' ? 'sleeping' : 'gleeful'; const a = folk(S, 3, f0, [-3.4, 0, 5.0], 14), b = folk(S, 6, mode === 'sleep' ? 'sleeping' : 'delighted', [9.8, 0, 4.6], -14); const j = sami(S, mode === 'sleep' ? 'yawn' : 'gleeful', [-2.4, 0, 10.6], 16);
  return (t) => { if (mode === 'sleep') { a.pose(ps(idle(t, 1, 3), { nod: 26 + Math.sin(t * 2) * 4, bodyTilt: 8, tilt: 12 })); b.pose(ps(idle(t, 1, 4), { nod: 24 + Math.sin(t * 2 + 1) * 4, bodyTilt: -8, tilt: -12 })); j.pose(ps(idle(t, 1, 5), YAWN)); return; }
    if (mode === 'groove') { a.pose(ps(idle(t, 1, 3), groove(t, 0))); b.pose(ps(idle(t, 1, 4), groove(t, 2))); j.root.position.y = Math.abs(Math.sin(t * 5 + 1)) * 0.3; j.pose(ps(idle(t, 1, 5), groove(t, 1))); return; }
    a.root.position.y = Math.abs(Math.sin(t * 7)) * 0.35; a.pose(ps(idle(t, 1, 3), clap(t, 15))); b.pose(ps(idle(t, 1, 4), clap(t, 13))); j.root.position.y = Math.abs(Math.sin(t * 8 + 1)) * 0.3; j.pose(ps(idle(t, 1, 5), { rUp: 150, lUp: 150 })); }; };
const glows = (S, col, size = 1.4) => { const a = glow44(col, size, 0.8), b = glow44(col, size, 0.8); S.add(a); S.add(b); return (Y, k, t, feet = false) => { const r = pinky(Y, 'R'), l = pinky(Y, 'L'); if (feet) { r.set(Y.root.position.x - 0.5, Y.root.position.y + 0.3, Y.root.position.z + 0.3); l.set(Y.root.position.x + 0.5, Y.root.position.y + 0.3, Y.root.position.z + 0.3); } a.position.copy(r); b.position.copy(l); const s = size * k * (1 + Math.sin(t * 14) * 0.15); a.scale.setScalar(Math.max(0.001, s)); b.scale.setScalar(Math.max(0.001, s)); }; };
const heroP = (t, d) => hp([[0, { rFwd: 40, rUp: 60, lUp: 20 }], [0.5, { rFwd: 30, rUp: 138, lUp: 30, lFwd: -12 }], [d * 0.7, { rFwd: 30, rUp: 138, lUp: 30, lFwd: -12 }], [d * 0.8, { rFwd: 100, rUp: 10, lUp: 34, lFwd: -14 }]], t);
const backOut = (x) => { if (x <= 0) return 0; if (x >= 1) return 1; const c = 1.7, u = x - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
// path B marks: where YOU kneel by Sami, the feet of the standing shadow, its raised hands
const YG = [-13.4, 0, -6.8], YG2 = [-15.6, 0, -6.8], SF = [-11.6, 0, -12], SHS = 5, HC = [-11.6, 29, -12];
// path D marks: the cobra when he sniffs the jar, where you land
const KD = [-13, 0, -17.5], SN = { rise: 0.45, lean: 1, pitch: 10, jaw: 0.05, tongue: 1, hood: 0.4, brow: 0.1 }, LAND = [-9, 0, 15];
const inMouth = (J, K, k = 1, tip = 0, shk = 0, t = 0) => { const m = K.mouth(); J.g.position.set(lerp(JAR[0], m.x, k), lerp(0, m.y - J.H * 0.62, k), lerp(JAR[2], m.z + 0.6, k)); J.g.rotation.set(tip, 0, Math.sin(t * 26) * 0.45 * shk); };

export const SHOTS_B = [
  // ================= PATH A — throw a slipper → DUNE, sand powers (red-gold) =================
  // 15 — If you picked A, you throw a slipper.
  //   Blocking: YOU wind up like a pitcher and hurl a red slipper — it spins up past the lens toward the cobra. Camera: low front 3/4 from the north, the gate of Zahara behind you, lens 28.
  (S, cam) => { const E = world(S, cam, BACK); const Y = you(S, 'determined', HERO, 180); const Sl = slipper74(S, 0xe83a4a, 2.6); E.key(1, 5, 0, 0.9);
    return (t, d) => { E.U(t); const tr = 0.85; Y.pose(ps(idle(t), throwP(t, tr))); face(Y, t, [[0, 'determined'], [tr - 0.3, 'yell'], [tr + 0.5, 'eager']]); if (t < tr) inHand(Sl, Y, 0.1); else fly(Sl, [HERO[0] - 1, 6.4, HERO[2] - 1.6], [-3.4, 12, -10], clamp01((t - tr) / 0.7), 3);
      C(cam, t / d, [-2.8, 2.3, -2.2], [-2.2, 2.5, -1.2], [2, 4.7, 8], [2, 4.9, 8], 28); }; },
  // 16 — It bonks his nose, and he is not happy.
  //   Blocking: close on the cobra's huge face: the little red slipper sails in, bonks him square on the nose (his eyes cross) and drops away; (b) his brows slam down, the hood flares and he hisses.
  //   Camera: (a) 3/4 low on the head, lens 28; (b) the other side, lower and closer, lens 30.
  (S, cam) => { const E = world(S, cam, SIDE); const K = cobra(S, [0, 0, -30], 0); const Sl = slipper74(S, 0xe83a4a, 3.6); const st = burst44(S, 24, GOLD); let h0 = null; E.key(6, 22, -8, 3.2, 1, 0xffe0c0, 100);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.U(t); const tb = 0.42, t2 = d * 0.55; K.U(t, chp([[0, CP.loom], [tb, CP.loom], [tb + 0.14, CP.ouch], [t2, CP.ouch], [t2 + 0.3, { ...CP.hiss, lean: 0.3, brow: 1 }]], t), t > t2 + 0.3 ? { jaw: 0.9 + Math.sin(t * 30) * 0.08 } : {});
      if (!h0) { h0 = K.headPos().clone(); h0.n = kv(K, 'mouth'); h0.n[1] += 1.5; h0.n[2] += 0.8; } const n = h0.n; if (t < tb) fly(Sl, [n[0] + 3, n[1] - 10, n[2] + 9], n, t / tb, 2.5); else fly(Sl, n, [n[0] + 8, n[1] - 26, n[2] + 12], clamp01((t - tb) / 1.0), 6); st(t, n, tb, { speed: 9, size: 1.3, life: 0.5 });
      if (k === 0) C(cam, q, [h0.x + 7, h0.y - 4.5, h0.z + 21], [h0.x + 6, h0.y - 4, h0.z + 18], [h0.x, h0.y, h0.z + 2], [h0.x, h0.y, h0.z + 2], 28); else C(cam, q, [h0.x - 7, h0.y - 8, h0.z + 18], [h0.x - 6, h0.y - 7, h0.z + 15], [h0.x, h0.y + 0.4, h0.z + 2], [h0.x, h0.y + 0.4, h0.z + 2], 30); if (t > t2 + 0.3) rumble(cam, t, 0.4); }; },
  // 17 — He strikes, you scream, and throw up your hands,
  //   Blocking: (a) from behind YOU: the cobra rears back and strikes, jaws wide, straight down at the lens; (b) close: you scream, eyes squeezed shut, and throw both hands up; (c) from above: red-gold sparks jump from your fingertips and the sand round your feet starts to lift.
  //   Camera: (a) very low behind you, lens 20, shake; (b) front close-up, lens 32; (c) high front, lens 28.
  (S, cam) => { const E = world(S, cam, BACK); const K = cobra(S, [0, 0, -24], 0); const Y = you(S, 'terror', HERO, 180); const gl = glows(S, RED, 1.3), au = aura44(S, 70, RED), au2 = aura44(S, 60, SANDC); E.key(1, 6, -2, 0.9); E.key(2, 14, 2, 2.6, 1, 0xffe0c0, 80);
    return (t, d) => { const [k, q] = seg(t, d, [0.38, 0.7]); E.U(t); const tb = d * 0.38, tc = d * 0.7; K.g.visible = k === 0; K.U(t, chp([[0, { ...CP.hiss, lean: 0.2 }], [0.3, { ...CP.stand, lean: -0.15, jaw: 0.6, pitch: -10 }], [0.95, { ...CP.strike, reach: 8, pitch: 20 }]], t));
      Y.pose(ps(idle(t), hp([[tb, { rUp: 10, lUp: 10 }], [tb + 0.25, { rUp: 150, lUp: 150, lean: -12, nod: 10 }]], t), trem(t, 1))); face(Y, t, [[0, 'terror'], [tb + 0.2, 'wince'], [tc + 0.55, 'oneeye']]);
      const g = sm(t, tc, tc + 0.5); gl(Y, g, t); au(t, [HERO[0], 0.5, HERO[2]], g, 2.6, 7, 0.4); au2(t, [HERO[0], 0.2, HERO[2]], g, 6.5, 5, 0.5);
      if (k === 0) { C(cam, q, [5.5, 2.0, 16.5], [5, 2.2, 15], [1, 10, -6], [1.4, 8, -1], 20); if (t > 0.8) shake(cam, t, 0.8, 1.2); } else if (k === 1) faceCam(cam, q, hd(Y), 180, { dist: 7.4, lens: 32, side: 0.4, push: 0.7, look: 0.6, up: 0.9 }); else C(cam, q, [0.2, 9, -3], [0.6, 8.4, -1.8], [2, 4.4, 8], [2, 4.4, 8], 28); }; },
  // 18 — and the whole desert rises with them.
  //   Blocking: scale shot from behind YOU (arms still up, hands glowing): between you and the cobra the desert heaves and a HAND OF SAND taller than the palace rises out of it, fingers uncurling; the cobra rears back, cross-eyed. Sami jumps for joy.
  //   Camera: low wide behind you, lens 20, tilting up with the hand; rumble.
  (S, cam) => { const E = world(S, cam, BACK); const K = cobra(S, [0, 0, -40], 0); const H = sandHand74(S, { s: 1.5 }); H.g.rotation.y = Math.PI; const Y = you(S, 'ooh', HERO, 180); const P = sami(S, 'gleeful'); stage(S); const gl = glows(S, RED, 1.3), au = aura44(S, 70, RED); const B1 = burst44(S, 150, SANDC), B2 = burst44(S, 90, 0xffe8b8), D1 = dust44(S, 30, SANDC); E.key(0, 22, 0, 3.6, 1, 0xffe0c0, 120);
    return (t, d) => { E.U(t); const e = sm(t, 0.1, 1.4); H.g.position.set(0, lerp(-40, 4, e), -13); H.pose({ curl: lerp(0.9, 0, sm(t, 0.8, 1.7)), thumb: lerp(1, 0, sm(t, 0.8, 1.7)) }); B1(t, [0, 1, -13], 0.1, { speed: 40, size: 3.0, life: 2.0, up: 30, grav: 34 }); B2(t, [0, 2, -12], 0.4, { speed: 26, size: 2.2, life: 1.6, up: 34, grav: 40 }); D1(t, [0, 0, -12], 0.15, 34, 2.0);
      K.U(t, chp([[0, { ...CP.strike, lean: 0.5 }], [0.5, CP.ouch], [1.5, { ...CP.ouch, yaw: 14, lean: -0.2 }]], t)); Y.pose(ps(idle(t), { rUp: 150, lUp: 150, nod: -22, lean: -8 })); face(Y, t, [[0, 'ooh'], [1.0, 'whoa']]); gl(Y, 1, t); au(t, [HERO[0], 0.5, HERO[2]], 1, 2.6, 7, 0.4);
      P.root.position.y = Math.abs(Math.sin(t * 8)) * 0.4; P.pose(ps(idle(t, 1, 3), { rUp: 150, lUp: 150 })); C(cam, t / d, [9, 3.4, 31], [8, 4.4, 28], [1, 9, -12], [1, 16, -13], 20); rumble(cam, t, 0.9 * (1 - sm(t, 1.4, 2.0))); }; },
  // 19 — A giant sand hand grabs his tail,
  //   Blocking: (a) close on the tip of the cobra's tail: sandy fingers shoot up round it and snap shut; (b) scale shot: the giant hand hoists him into the sky — the cobra dangles upside down, swinging, cross-eyed.
  //   Camera: (a) low close on the tail, lens 24; (b) low wide from the plaza, lens 20, tilt up.
  (S, cam) => { const E = world(S, cam, BACK); const K = cobra(S, [0, 0, -36], 0); const h2 = sandHand74(S, { s: 0.6 }); const H = sandHand74(S, { s: 1.5 }); const Y = you(S, 'whoa', [-3, 0, 10], 180); const D1 = dust44(S, 20, SANDC), B1 = burst44(S, 60, SANDC); let tp = null; E.key(0, 24, 0, 3.6, 1, 0xffe0c0, 130);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.U(t); const tb = d * 0.5; h2.g.visible = k === 0; H.g.visible = k === 1;
      if (k === 0) { K.at(0, 0, -36); K.g.rotation.z = 0; K.U(t, csp([[0, CP.ouch], [0.4, { ...CP.huh, yaw: 30, pitch: 30, lean: 0.3 }]], t)); if (!tp) tp = K.tailPos().clone(); h2.g.position.set(tp.x + 0.6, lerp(-14, -3.4, backOut(sm(t, 0, 0.4))), tp.z - 1.2); h2.pose({ curl: sm(t, 0.35, 0.6), thumb: sm(t, 0.35, 0.6) }); D1(t, [tp.x, 0, tp.z], 0.02, 9, 0.9); B1(t, [tp.x, 0.5, tp.z], 0.02, { speed: 12, size: 1.2, life: 0.8, up: 10, grav: 20 });
        C(cam, q, [tp.x + 10, 2.6, tp.z + 15], [tp.x + 8, 3.0, tp.z + 12], [tp.x, 3.2, tp.z], [tp.x, 3.8, tp.z], 24); if (t > 0.5) shake(cam, t, 0.5, 0.6, 0.4); }
      else { const yh = lerp(4, 22, sm(q, 0, 0.6)); H.g.position.set(0, yh, -14); H.pose({ curl: 1, thumb: 1 }); K.at(0, yh + 14, -5.5); K.g.rotation.z = Math.PI + Math.sin(t * 4) * 0.16; K.U(t, { ...CP.ouch, hood: 0.25, sway: 0.4, jaw: 0.5 });
        C(cam, q, [-12, 3, 33], [-11, 4, 30], [0, 14, -12], [0, 21, -12], 20); }
      Y.pose(ps(idle(t), { nod: -26, rUp: 150 + Math.sin(t * 12) * 10, rFwd: 10 })); }; },
  // 20 — and ties him in a bow, like a shoelace.
  //   Blocking: the cobra sits on the sand tied in a neat bow, loops wobbling, his dizzy head poking out of one end; behind him the sand hand gives a thumbs-up and crumbles back into the desert. Sami points and laughs.
  //   Camera: low front, lens 22, slow push.
  (S, cam) => { const E = world(S, cam, SIDE); const Bw = bow74(S, { s: 0.72 }); Bw.g.position.set(1, 0, -18); const H = sandHand74(S, { s: 1.0 }); const P = sami(S, 'haha', [-4.4, 0, -2], 150); const D1 = dust44(S, 30, SANDC), st = burst44(S, 20, GOLD); E.key(2, 6, -4, 1.6, 1, 0xffe0c0, 60);
    return (t, d) => { E.U(t); Bw.set({ t, jaw: 0.25 + Math.sin(t * 7) * 0.1, lid: 0.3 + Math.sin(t * 3) * 0.2 }); Bw.g.rotation.z = Math.sin(t * 5) * 0.03; const cr = sm(t, d * 0.62, d * 0.95); H.g.position.set(9, 2 - cr * 30, -30); H.pose({ curl: 1, thumb: 0 }); H.g.rotation.z = Math.sin(t * 6) * 0.05; D1(t, [9, 0, -30], d * 0.62, 16, 1.4);
      const hp_ = Bw.head.getWorldPosition(new THREE.Vector3()); st(t % 1.0, [hp_.x, hp_.y + 4, hp_.z], 0.05, { speed: 5, size: 0.9, life: 0.8, up: 2 });
      P.root.position.y = Math.abs(Math.sin(t * 9)) * 0.3; P.pose(ps(idle(t, 1, 3), { rFwd: 96, rUp: -10, lUp: 30 })); C(cam, t / d, [4, 2.4, 14], [3.2, 2.8, 11], [2, 7, -18], [2, 7.6, -18], 22); }; },
  // 21 — You are Dune. Sand powers, unlocked!   (unlock card: the face stays under y 0.50)
  //   Blocking: hero low angle: YOU in a red turban and cape raise one hand — sand spirals up round you, red-gold motes rising, and a little sand hand waves behind you; Sami and two neighbours cheer.
  //   Camera: low front, lens 22, slow push; second angle from the other side, lens 24.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'smug', UA, 0, { unlock: OC[0] }); const au = aura44(S, 70, RED), au2 = aura44(S, 90, SANDC), gl = glows(S, RED, 1.2); const H = sandHand74(S, { s: 0.5 }); const F = fans(S); E.key(5, 4, 17, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.U(t); F(t); H.g.position.set(UA[0] + 8.6, lerp(-12, -1, backOut(sm(t, 0.3, 1.0))), UA[2] - 9); H.g.rotation.z = Math.sin(t * 7) * 0.22; H.pose({ curl: 0 });
      Y.pose(ps(idle(t), heroP(t, d))); face(Y, t, [[0, 'smug'], [d * 0.5, 'cocky'], [d * 0.8, 'wink']]); gl(Y, 0.8, t); au(t, [UA[0], 1.2, UA[2]], 1, 2.6, 6, 0.4); au2(t * 1.6, [UA[0], 0.2, UA[2]], 1, 4.2, 9, 0.45);
      if (k === 0) unlockCam(cam, q, UA); else unlockCam2(cam, q, UA); }; },

  // ================= PATH B — run and grab Sami → DUSK, shadow powers (blue) =================
  // 22 — If you picked B, you run and grab Sami.
  //   Blocking: (a) YOU sprint across the sand toward little Sami, who is still patting his castle; (b) you slide in beside him, throw an arm round him and you both look up — a huge shadow slides over your faces.
  //   Camera: (a) low in front of the run, lens 26; (b) low front two-shot from the cobra's side, lens 30.
  (S, cam) => { const E = world(S, cam, LOW); const Y = you(S, 'yell', HERO, 226); const P = sami(S); stage(S); const D1 = dust44(S, 14, SANDC); allow(S, ['you', 'sami']); E.key(-11.4, 3.4, -14, 1.2);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.U(t); const tb = d * 0.55; const u = sm(t, 0, tb + 0.1); place(Y, lerp(2, YG[0], u), k ? -0.8 : 0, lerp(8, YG[2], u), k ? 168 : 226); Y.pose(ps(k === 0 ? run(t, 1.8, 46) : idle(t), k === 0 ? { lean: 10 } : { lFwd: 60, lUp: -40, lean: 12, nod: lerp(0, -30, sm(t, tb + 0.2, tb + 0.6)) })); face(Y, t, [[0, 'yell'], [tb, 'determined'], [tb + 0.45, 'gasp']]);
      P.pose(ps(idle(t, 1, 3), k === 0 ? patP(t) : { nod: lerp(10, -30, sm(t, tb + 0.25, tb + 0.6)), rFwd: 30, lFwd: 30 })); if (k) P.root.rotation.y = lerp(SRY, 190, sm(t, tb, tb + 0.3)) * D; face(P, t, [[0, 'happy'], [tb + 0.4, 'ooh']]); D1(t, [YG[0], 0, YG[2]], tb, 5, 0.7); E.key(-11.4, 3.4, -14, k ? lerp(1.2, 0.5, sm(t, tb + 0.3, tb + 0.8)) : 1.2);
      if (k === 0) C(cam, q, [-16, 2.3, -15], [-17, 2.5, -16.4], [-5, 4, 0], [-10, 4, -5], 26); else C(cam, q, [-11.2, 2.0, -22], [-11.2, 2.3, -20.6], [-11.4, 3.2, -6.6], [-11.4, 3.5, -6.6], 28); }; },
  // 23 — His giant fangs come down on you.
  //   Blocking: (a) from behind you both, crouched over Sami: the cobra rears back against the sky and strikes, fangs first; (b) straight down from his point of view: you cover Sami, faces turned up, tiny — and behind you your long, long shadow lies across the sand.
  //   Camera: (a) very low, lens 20, shake; (b) high top-down, lens 28, dropping.
  (S, cam) => { const E = world(S, cam, LOW); const K = cobra(S, [-11, 0, -40], 0); const Y = you(S, 'terror', [YG[0], -0.8, YG[2]], 180); const P = sami(S, 'scared', SAM, 190); stage(S); const dk = aura44(S, 50, 0x3a1a6a); allow(S, ['you', 'sami']); E.key(-11, 16, -16, 3.0, 1, 0xffe0c0, 90);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.U(t); K.g.visible = k === 0; K.U(t, chp([[0, CP.hiss], [0.3, { ...CP.stand, lean: -0.15, jaw: 0.7, pitch: -10 }], [0.95, { ...CP.strike, reach: 6, pitch: 22 }]], t)); dk(t, kv(K, 'headPos'), k === 0 ? 0.8 : 0, 7, 8, 0.9);
      Y.pose(ps(idle(t), { lFwd: 60, lUp: -40, rUp: 120, lean: 14, nod: k ? -52 : -30 }, trem(t, 1))); P.pose(ps(idle(t, 1, 3), { nod: k ? -50 : -30, rFwd: 110, lFwd: 110 }, trem(t, 1)));
      if (k === 0) { C(cam, q, [-9.6, 1.5, 1.4], [-10, 1.7, 0], [-11, 9, -18], [-11, 11, -16], 20); if (t > 0.8) shake(cam, t, 0.8, 1.2); } else C(cam, q, [-11.4, 26, -1.5], [-11.4, 21, -2.5], [-11.6, 0, -9], [-11.6, 0, -9.6], 40); }; },
  // 24 — But the sun is low, and your shadow is huge,
  //   Blocking: (a) high from behind you: the low sun throws your shadow all the way across the sand to the cobra's coils — he stops mid-strike and looks at it; a thin blue light runs round its edge; (b) low at the shadow's head: the rim flares blue and one flat arm peels up off the sand.
  //   Camera: (a) high wide looking north, lens 22, rising; (b) low on the sand, lens 26.
  (S, cam) => { const E = world(S, cam, LOW); const K = cobra(S, [-11, 0, -58], 0); const Y = you(S, 'wince', [YG[0], -0.8, YG[2]], 180); const P = sami(S, 'scared', SAM, 190); stage(S); const Sh = shade74(S, { s: SHS }); Sh.g.position.set(SF[0], 0.1, -8.4); Sh.g.rotation.x = -Math.PI / 2; const au = aura44(S, 60, BLUE); allow(S, ['you', 'sami']);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.U(t); const tb = d * 0.5; K.U(t, csp([[0, { ...CP.strike, lean: 0.5 }], [0.6, CP.huh]], t)); Sh.op(sm(t, 0.15, 1.0)); Sh.pose({ aR: k ? sm(t, tb + 0.2, tb + 0.9) * 40 + Math.sin(t * 9) * 4 : 0, aL: 0 }); Sh.g.position.y = 0.1 + (k ? sm(t, tb + 0.2, tb + 1.0) * 0.5 : 0);
      Y.root.position.y = lerp(-0.8, 0, sm(t, 0.6, 1.1)); Y.pose(ps(idle(t), { lUp: 20, rUp: 20, nod: sm(t, 0.5, 1.0) * 18 })); face(Y, t, [[0, 'wince'], [0.6, 'oneeye'], [1.0, 'ooh']]); P.pose(ps(idle(t, 1, 3), { nod: 10 })); au(t, [SF[0], 0.3, -32], k ? 1 : 0, 5, 5, 0.5);
      if (k === 0) C(cam, q, [-11.4, 17, 11], [-11.4, 21, 8], [-11.5, 0, -24], [-11.5, 0, -26], 22); else C(cam, q, [-20, 2.0, -27], [-19, 2.6, -28], [-11.6, 0.6, -33], [-11.6, 1.2, -33], 26); }; },
  // 25 — and it stands right up.
  //   Blocking: scale shot: the shadow swings up off the sand like a trapdoor and stands — a flat blue-rimmed giant with your turban, five times your size — and flexes; you and Sami stare up at it; far behind, the cobra's eyes cross.
  //   Camera: low from the south-east, lens 20, tilting up.
  (S, cam) => { const E = world(S, cam, LOW); const K = cobra(S, [-11, 0, -58], 0); const Y = you(S, 'whoa', YG2, 180); const P = sami(S, 'awe', SAM, 190); stage(S); const Sh = shade74(S, { s: SHS }); const au = aura44(S, 80, BLUE), D1 = dust44(S, 24, SANDC);
    return (t, d) => { E.U(t); const e = backOut(sm(t, 0.1, 0.95)); Sh.g.position.set(SF[0], 0.1, SF[2]); Sh.g.rotation.x = -Math.PI / 2 * (1 - e); const fl = sm(t, 0.95, 1.3); Sh.pose({ aR: fl * 150, aL: fl * 150, lean: Math.sin(t * 3) * 2 }); D1(t, [SF[0], 0, SF[2]], 0.2, 14, 1.2); au(t, [SF[0], 1, SF[2]], e, 7, 26, 0.6);
      K.U(t, csp([[0, CP.huh], [0.8, CP.ouch]], t)); Y.pose(ps(idle(t), { nod: -34, rUp: 30, lUp: 30, lean: -8 })); P.pose(ps(idle(t, 1, 3), { nod: -36, rUp: 150, lUp: 150 }));
      C(cam, t / d, [-5.6, 1.6, 7], [-6, 1.9, 5.4], [-11.5, 8, -12], [-11.5, 15, -12], 20); }; },
  // 26 — It grabs his shadow, and swings it round and round,
  //   Blocking: scale shot: the shadow giant holds the cobra's own flat shadow over its head like a lasso and whirls it — and the real cobra whirls round the sky on the end of it, dizzy. You and Sami duck every time he comes past.
  //   Camera: very low wide from the plaza, lens 18; a small shake each time he passes.
  (S, cam) => { const E = world(S, cam, LOW); const K = cobra(S, [0, 0, 0], 0, 0.8); const Y = you(S, 'whoa', YG2, 180); const P = sami(S, 'gleeful', SAM, 190); stage(S); const Sh = shade74(S, { s: SHS }); Sh.g.position.set(SF[0], 0.1, SF[2]); const Rb = ribbon74(S, 21, 5); const au = aura44(S, 80, BLUE);
    return (t, d) => { E.U(t); const a = t * 7.2; Sh.pose({ aR: 172, aL: 172, lean: Math.sin(a) * 5 }); Rb.position.set(HC[0], HC[1], HC[2]); Rb.rotation.set(-Math.PI / 2, 0, a); const rx = Math.cos(a), rz = -Math.sin(a); K.at(HC[0] + rx * 21, HC[1] - 1, HC[2] + rz * 21); K.g.rotation.set(0, a, -Math.PI / 2); K.U(t, { ...CP.ouch, hood: 0.3, jaw: 0.6, sway: 0.3 });
      au(t, [SF[0], 1, SF[2]], 1, 7, 26, 0.6); const duck = Math.max(0, Math.sin(a + 1.2)); Y.root.position.y = -duck * 0.6; Y.pose(ps(idle(t), { nod: -30 + duck * 30, rUp: 30 + duck * 100, lUp: 30 + duck * 100 })); P.root.position.y = Math.abs(Math.sin(t * 8)) * 0.3; P.pose(ps(idle(t, 1, 3), { nod: -34, rUp: 150, lUp: 150 }));
      C(cam, t / d, [-3, 2.2, 30], [-4, 2.8, 27], [-11, 19, -12], [-11, 21, -12], 18); cam.position.y += Math.max(0, Math.sin(a + 1.2)) * 0.12 * Math.sin(t * 50); }; },
  // 27 — and where his shadow goes, he follows.
  //   Blocking: the shadow giant lets go: the flat cobra-shadow sails off over the dunes, and the real cobra shoots after it across the whole sky — a twinkle on the horizon. The giant dusts its hands.
  //   Camera: behind the giant looking north, lens 22, tilting up to follow.
  (S, cam) => { const E = world(S, cam, LOW); const K = cobra(S, [0, 0, 0], 0, 0.8); const Y = you(S, 'delighted', YG2, 180); const P = sami(S, 'gleeful', SAM, 190); stage(S); const Sh = shade74(S, { s: SHS }); Sh.g.position.set(SF[0], 0.1, SF[2]); const Rb = ribbon74(S, 21, 5); const tw = glow44(0xffffff, 1, 0.95); S.add(tw); const au = aura44(S, 80, BLUE);
    return (t, d) => { E.U(t); const tr = 0.4; const u = clamp01((t - tr) / 1.15), e = u * u * (3 - 2 * u); const a = t < tr ? Math.PI * 0.5 - (tr - t) * 7.2 : Math.PI * 0.5; const far = [HC[0] + 70, 80, -420];
      if (t < tr) { Rb.position.set(HC[0], HC[1], HC[2]); Rb.rotation.set(-Math.PI / 2, 0, a); K.at(HC[0] + Math.cos(a) * 21, HC[1] - 1, HC[2] - Math.sin(a) * 21); K.g.rotation.set(0, a, -Math.PI / 2); }
      else { Rb.position.set(lerp(HC[0], far[0], Math.min(1, e * 1.25)), lerp(HC[1], far[1], Math.min(1, e * 1.25)), lerp(HC[2] - 17, far[2], Math.min(1, e * 1.25))); Rb.rotation.set(-Math.PI / 2, 0, Math.PI / 2 + t * 5); Rb.scale.setScalar(1 - e * 0.7); K.at(lerp(HC[0], far[0], e), lerp(HC[1], far[1], e) + Math.sin(e * Math.PI) * 10, lerp(HC[2] - 17, far[2], e)); K.g.rotation.set(t * 9, Math.PI / 2, -Math.PI / 2); K.g.scale.setScalar(0.8 * (1 - e * 0.75)); }
      K.U(t, { ...CP.ouch, hood: 0.3, jaw: 0.7 }); K.g.visible = u < 1; Rb.visible = u < 0.85; const tk = clamp01((t - tr - 1.15) / 0.5); tw.position.set(far[0], far[1], far[2]); tw.scale.setScalar(tk > 0 && tk < 1 ? Math.sin(tk * Math.PI) * 60 : 0.001);
      Sh.pose(t < tr ? { aR: 172, aL: 172 } : { aR: lerp(172, 70, sm(t, tr, tr + 0.3)) + (t > tr + 1.2 ? Math.sin(t * 14) * 14 : 0), aL: lerp(172, 70, sm(t, tr, tr + 0.3)) - (t > tr + 1.2 ? Math.sin(t * 14) * 14 : 0), lean: 0 }); au(t, [SF[0], 1, SF[2]], 1, 7, 26, 0.6);
      Y.pose(ps(idle(t), { nod: -26, rUp: 150, lUp: 150 })); Y.root.position.y = Math.abs(Math.sin(t * 8)) * 0.35; P.root.position.y = Math.abs(Math.sin(t * 9 + 1)) * 0.3; P.pose(ps(idle(t, 1, 3), { nod: -30, rUp: 150, lUp: 150 }));
      C(cam, t / d, [-1, 3.4, 27], [-1.6, 4.0, 24.5], [-4, 20, -40], [6, 30, -110], 20); }; },
  // 28 — You are Dusk. Shadow powers, unlocked!
  //   Blocking: hero low angle: YOU in a blue turban and cape plant your fists on your hips, then jerk a thumb over your shoulder — behind you your giant shadow copies every move; blue motes rising; Sami and two neighbours cheer.
  //   Camera: low front, lens 22, slow push; second angle from the other side, lens 24.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'smug', UA, 0, { unlock: OC[1] }); const Sh = shade74(S, { s: 3.6 }); Sh.g.position.set(UA[0] + 0.5, 0.1, UA[2] - 13); const au = aura44(S, 70, BLUE); const F = fans(S); E.key(5, 4, 17, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.U(t); F(t); const up = sm(t, 0.3, 0.7) * (1 - sm(t, d * 0.72, d * 0.84)); Y.pose(ps(idle(t), { rUp: 26 + up * 124, lUp: 26, rFwd: sm(t, d * 0.76, d * 0.9) * 96 })); face(Y, t, [[0, 'smug'], [d * 0.5, 'cocky'], [d * 0.8, 'wink']]);
      Sh.pose({ aR: 26 + sm(t - 0.25, 0.3, 0.7) * (1 - sm(t - 0.25, d * 0.72, d * 0.84)) * 144, aL: 26, lean: Math.sin(t * 2.4) * 3 }); au(t, [UA[0], 1.2, UA[2]], 1, 2.6, 6, 0.4); if (k === 0) unlockCam(cam, q, UA); else unlockCam2(cam, q, UA); }; },

  // ================= PATH C — dance to distract him → BOOGIE, dance powers (yellow) =================
  // 29 — If you picked C, you dance to distract him.
  //   Blocking: (a) YOU face us, the cobra towering behind, and start to dance — badly; (b) low on your feet hopping, sand flying.
  //   Camera: (a) low front, lens 24; (b) ground level, lens 30.
  (S, cam) => { const E = world(S, cam, FRONT); const K = cobra(S, [0, 0, -30], 0); const Y = you(S, 'nervous', HERO, 0); const kk = kick(S); const dk = aura44(S, 50, 0x3a1a6a); E.key(3, 5, 18, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.52]); E.U(t); K.U(t, CP.loom, { tongue: 1 }); dk(t, kv(K, 'headPos'), 0.8, 7, 8, 0.9); const kd = sm(t, 0.3, 0.8); Y.pose(ps(idle(t), chicken(t, kd))); face(Y, t, [[0, 'nervous'], [0.7, 'goofy']]); kk(t, [HERO[0], 0.2, HERO[2]]);
      if (k === 0) C(cam, q, [3.6, 2.2, 20], [3.2, 2.4, 18.4], [1.6, 6.2, 0], [1.6, 6.4, 0], 24); else C(cam, q, [5.4, 0.7, 13.8], [4.6, 0.8, 12.8], [2, 1.4, 8], [2, 1.5, 8], 30); }; },
  // 30 — You dance like a chicken on hot sand.
  //   Blocking: (a) full body: hopping foot to foot, elbows flapping, head pecking — the lanterns of Zahara behind you would rather not look; (b) close: your face, tongue out, completely committed.
  //   Camera: (a) orbiting medium from the north, lens 28; (b) close-up, lens 36.
  (S, cam) => { const E = world(S, cam, BACK); const Y = you(S, 'goofy', HERO, 180); const kk = kick(S); E.key(1, 6, -2, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.U(t); Y.pose(ps(idle(t), chicken(t, 1))); face(Y, t, [[0, 'goofy'], [d * 0.5, 'derp'], [d * 0.8, 'silly']]); kk(t, [HERO[0], 0.2, HERO[2]]);
      if (k === 0) C(cam, q, [6, 3, -1.5], [3.6, 3.2, -1.8], [2, 3.4, 8], [2, 3.4, 8], 28); else C(cam, q, [1.4, 5.0, 0.6], [1.5, 5.0, 1.3], [2, 4.9, 8], [2, 4.9, 8], 36); }; },
  // 31 — The cobra stares, and Sami covers his eyes.
  //   Blocking: (a) the cobra's huge head tilts to one side, hood drooping, one slow blink; (b) little Sami claps both hands over his eyes — then peeks through his fingers.
  //   Camera: (a) 3/4 low on the head, lens 30; (b) close-up beside the castle, lens 36.
  (S, cam) => { const E = world(S, cam, FRONT); const K = cobra(S, [0, 0, -30], 0); const P = sami(S, 'wince'); stage(S); E.key(-8, 3, 0, 0.9); E.key(6, 22, -8, 2.4, 1, 0xffe0c0, 100);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.U(t); const tb = d * 0.5; K.U(t, chp([[0, CP.loom], [0.4, CP.huh]], t), { lid: Math.sin(t * 5) > 0.92 ? 1 : 0, tongue: 0 }); const pk = sm(t, tb + 0.55, tb + 0.8);
      P.pose(ps(idle(t, 1, 3), { rFwd: 140, lFwd: 140, rUp: -22, lUp: -22 + pk * 34, turn: -34, nod: 4 })); face(P, t, [[0, 'wince'], [tb + 0.6, 'oneeye']]);
      if (k === 0) { const h = K.headPos(); C(cam, q, [h.x + 7, h.y - 4.5, h.z + 20], [h.x + 6, h.y - 4, h.z + 17], [h.x, h.y, h.z + 2], [h.x, h.y, h.z + 2], 30); } else { const h = hd(P); C(cam, q, [h[0] + 2.4, h[1] + 0.7, h[2] + 6.4], [h[0] + 2.1, h[1] + 0.6, h[2] + 5.5], [h[0], h[1] - 0.1, h[2]], [h[0], h[1] - 0.1, h[2]], 36); } }; },
  // 32 — Then your feet glow, and the cobra starts to sway,
  //   Blocking: (a) low on your hopping feet: they light up gold and rings of light roll out across the sand; (b) the cobra's eyes go soft and his whole body starts to swing left, right, left; (c) you in front, him behind, both dancing in time.
  //   Camera: (a) ground level, lens 30; (b) low 3/4 on the cobra, lens 24; (c) low front two-shot in depth, lens 24.
  (S, cam) => { const E = world(S, cam, FRONT); const K = cobra(S, [0, 0, -30], 0); const Y = you(S, 'derp', HERO, 0); const gl = glows(S, GOLD, 2.2), au = aura44(S, 70, GOLD), r1 = ring74(S, GOLD), r2 = ring74(S, GOLD), r3 = ring74(S, GOLD); const kk = kick(S); E.key(3, 5, 18, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.34, 0.68]); E.U(t); const tb = d * 0.34; const g = sm(t, 0.15, 0.6); Y.pose(ps(idle(t), chicken(t, 1))); face(Y, t, [[0, 'derp'], [0.5, 'ooh'], [tb + 0.4, 'delighted']]); gl(Y, g, t, true); au(t, [HERO[0], 0.3, HERO[2]], g, 2.6, 6, 0.4); kk(t, [HERO[0], 0.2, HERO[2]]);
      [r1, r2, r3].forEach((r, i) => r(t, [HERO[0], 0.15, HERO[2]], 0.2 + i * 1.05, 44, 1.5)); K.U(t, cl(CP.huh, CP.groove, sm(t, tb, tb + 0.9)));
      if (k === 0) C(cam, q, [-1.8, 0.8, 13.6], [-1.0, 0.9, 12.6], [2, 1.3, 8], [2, 1.5, 8], 30); else if (k === 1) C(cam, q, [13, 3, -4], [12, 4, -6], [0, 14, -29], [0, 16, -29], 24); else C(cam, q, [0.2, 2.2, 19.6], [0.6, 2.4, 18], [1.6, 6.6, 0], [1.6, 6.8, 0], 24); }; },
  // 33 — then the camels, the guards, the whole city.
  //   Blocking: (a) the two camels by the oasis bounce in time, necks swinging; (b) the gate guards drop the stern act and groove with the townsfolk under the lanterns; (c) scale shot: the whole wall of Zahara lined with people dancing, the plaza jumping.
  //   Camera: (a) low 3/4 on the camels, lens 26; (b) low front at the gate, lens 26; (c) rising wide toward the city, lens 20.
  (S, cam) => { const E = world(S, cam, BACK); const G1 = guard(S, 0, 'gleeful', [-8.6, 0, 40], 180), G2 = guard(S, 1, 'delighted', [8.6, 0, 40], 180); const F0 = [[-3.2, 35, 180, 1], [3.6, 36, 180, 2], [0, 30, 180, 4], [-12, 18, 160, 5], [12, 20, 200, 6], [-6, 8, 170, 7], [8, 6, 190, 3], [-16, 30, 150, 0]]; const Fk = F0.map(([x, z, ry, i]) => folk(S, i, i % 2 ? 'gleeful' : 'delighted', [x, 0, z], ry)); const au = aura44(S, 90, GOLD); E.camels.forEach(c => { c.manual = true; }); E.crowd(1, 0); E.key(0, 6, 28, 1.2);
    return (t, d) => { const [k, q] = seg(t, d, [0.3, 0.62]); E.U(t); E.camels.forEach((c, i) => c.bob(t, 1, i * 1.5)); [G1, G2].forEach((g, i) => { g.root.position.y = Math.abs(Math.cos(t * 5 + i * 2)) * 0.3; g.pose(ps(idle(t, 1, i), groove(t, i * 2))); }); Fk.forEach((f, i) => { f.root.position.y = Math.abs(Math.cos(t * 5 + i)) * 0.3; f.pose(ps(idle(t, 1, i), groove(t, i))); });
      au(t, k === 0 ? [29, 1, 1] : [0, 1, 34], 1, 14, 12, 0.5);
      if (k === 0) C(cam, q, [7, 3.6, -15], [8.4, 4.0, -13.6], [28, 6.2, 0.5], [28, 6.4, 0.5], 24); else if (k === 1) C(cam, q, [-2.4, 3.6, 21], [-1.6, 3.9, 23], [0, 5.6, 40], [0, 5.8, 40], 26); else C(cam, q, [-13, 6, -16], [-11, 11, -11], [0, 13, 48], [0, 15, 48], 20); }; },
  // 34 — He dances all the way home, and can't stop.
  //   Blocking: (a) scale shot: the cobra sways away over the dunes into the low sun, still dancing; you and Sami wave him off; (b) his face from the front: worn out, eyes pleading, hips — well, everything — still going.
  //   Camera: (a) low wide behind you looking north, lens 22; (b) tracking in front of his head, lens 30.
  (S, cam) => { const E = world(S, cam, BACK); const K = cobra(S, [0, 0, -50], 180); const Y = you(S, 'happy', [1, 0, 10], 180); const P = sami(S, 'gleeful', [-3.4, 0, 9], 180); const au = aura44(S, 60, GOLD); E.key(0, 20, -80, 3.0, 1, 0xffe0c0, 120);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.U(t); const z = -50 - t * 16; K.at(Math.sin(t * 2.5) * 5, 0, z); K.U(t, CP.groove, k ? { brow: -1, lid: 0.35, jaw: 0.5, tongue: 1 } : {}); au(t, [0, 1, z], 1, 12, 20, 0.6); E.key(0, 20, z - 24, 3.0, 1, 0xffe0c0, 120);
      Y.pose(ps(idle(t), { rUp: 150 + Math.sin(t * 9) * 16 })); P.root.position.y = Math.abs(Math.sin(t * 8)) * 0.3; P.pose(ps(idle(t, 1, 3), { rUp: 150 + Math.sin(t * 10) * 16, lUp: 150 - Math.sin(t * 10) * 16 }));
      if (k === 0) C(cam, q, [3.4, 3.2, 23], [3, 3.6, 21], [0, 8, -40], [0, 9.5, -60], 22); else { const h = K.headPos(); C(cam, q, [h.x - 5, h.y - 3.4, h.z - 20], [h.x - 4, h.y - 3, h.z - 17], [h.x, h.y, h.z - 2], [h.x, h.y, h.z - 2], 30); } }; },
  // 35 — You are Boogie. Dance powers, unlocked!
  //   Blocking: hero low angle: YOU in a yellow turban and cape strike a disco point — gold rings pulse out from your glowing feet; Sami and two neighbours can't stop dancing.
  //   Camera: low front, lens 22, slow push; second angle from the other side, lens 24.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'smug', UA, 0, { unlock: OC[2] }); const au = aura44(S, 70, GOLD), gl = glows(S, GOLD, 1.8), r1 = ring74(S, GOLD), r2 = ring74(S, GOLD), r3 = ring74(S, GOLD); const F = fans(S, 'groove'); E.key(5, 4, 17, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.U(t); F(t); const s = Math.sin(t * 5); Y.pose(ps(idle(t), { rUp: s > 0 ? 140 : 40, rFwd: s > 0 ? 20 : 60, lUp: s > 0 ? 30 : 10, bodyTilt: s * 8, rLeg: Math.max(0, -s) * 20, bob: Math.abs(Math.cos(t * 5)) * 0.25 })); face(Y, t, [[0, 'smug'], [d * 0.5, 'cocky'], [d * 0.8, 'wink']]);
      gl(Y, 0.8, t, true); au(t, [UA[0], 1.2, UA[2]], 1, 2.6, 6, 0.4); [r1, r2, r3].forEach((r, i) => r(t, [UA[0], 0.15, UA[2]], 0.1 + i * 1.05, 30, 1.4)); if (k === 0) unlockCam(cam, q, UA); else unlockCam2(cam, q, UA); }; },

  // ================= PATH D — hide in a clay jar → SIESTA, nap powers (green) =================
  // 36 — If you picked D, you hide in a clay jar.
  //   Blocking: YOU sprint across the bazaar corner, vault into the giant clay jar and vanish; it rocks; two eyes rise over the rim, see the cobra, and sink again.
  //   Camera: low from the east side, the cobra far behind, lens 26.
  (S, cam) => { const E = world(S, cam, SIDE); const K = cobra(S, [-6, 0, -40], 0); const J = hjar(S); const Y = you(S, 'terror', [0, 0, 8], -90); const D1 = dust44(S, 12, SANDC); E.key(-8, 5, 18, 0.9);
    return (t, d) => { E.U(t); K.U(t, CP.loom, { tongue: 1 }); const t1 = 0.85, t2 = 1.4, t3 = 1.75, t4 = 2.2; if (t < t1) { place(Y, lerp(-3.5, JAR[0] + 4.6, t / t1), 0, lerp(8.4, JAR[2] + 0.4, t / t1), -90); Y.pose(flee(t)); }
      else if (t < t2) { const u = (t - t1) / (t2 - t1); place(Y, lerp(JAR[0] + 4.6, JAR[0], u), Math.sin(u * Math.PI) * 6.4 + u * 1.0 + (u > 0.75 ? -(u - 0.75) * 12 : 0), lerp(JAR[2] + 0.4, JAR[2], u), -90 + u * 130); Y.pose({ rUp: 150, lUp: 150, rLeg: 40, lLeg: -30, lean: 20 }); }
      else { place(Y, JAR[0], -1.6 + (sm(t, t3, t3 + 0.2) - sm(t, t4, t4 + 0.15)) * 4.9, JAR[2], 40); Y.pose({ rUp: 4, lUp: 4, nod: 4 }); } face(Y, t, [[0, 'terror'], [t2, 'scared'], [t3, 'bugeyes']]); D1(t, [JAR[0] + 4.6, 0, JAR[2]], t1, 4, 0.7); J.g.rotation.z = t > t2 ? Math.sin((t - t2) * 22) * 0.07 * Math.exp(-(t - t2) * 5) : 0;
      C(cam, t / d, [0, 3, 28.5], [-1.4, 3.3, 27], [-10.6, 4.8, 9], [-11.6, 5.2, 9], 26); }; },
  // 37 — It's warm in there, and you doze off.
  //   Blocking: close on the jar in the warm evening light: little green Zs drift up out of its mouth and it swells gently with every snore — while behind it the cobra's coils slide closer.
  //   Camera: 3/4 close on the jar, lens 30, slow push.
  (S, cam) => { const E = world(S, cam, SIDE); const K = cobra(S, [-13, 0, -34], 0); const J = hjar(S); const Z = zzz74(S); E.key(-9, 6, 15, 1.0);
    return (t, d) => { E.U(t); K.at(-13, 0, -34 + t * 4); K.U(t, CP.loom, { tongue: 1 }); J.g.scale.setScalar(JS * (1 + Math.max(0, Math.sin(t * 3.2)) * 0.02)); Z(t + 1, [JAR[0] - 0.6, J.H + 0.2, JAR[2]], sm(t, 0.2, 0.7), 0.9);
      C(cam, t / d, [-6.6, 5.0, 20], [-7.6, 5.5, 18.4], [-13, 7.4, 9], [-13, 7.8, 9], 28); }; },
  // 38 — He sniffs the jar, and shakes you out,
  //   Blocking: (a) the cobra's head comes down and his tongue flicks over the jar; (b) he picks it up in his jaws, rears up and shakes it like a salt shaker; (c) YOU tumble out, bounce on the sand and sit up, dizzy and half asleep.
  //   Camera: (a) low 3/4, lens 26; (b) low wide, lens 22, tilt up; (c) low close on your landing, lens 30.
  (S, cam) => { const E = world(S, cam, SIDE); const K = cobra(S, KD, 0); const J = hjar(S); const Y = you(S, 'dizzy', LAND, 20); const D1 = dust44(S, 16, SANDC); E.key(-6, 5, 20, 1.0); E.key(-10, 14, 2, 2.6, 1, 0xffe0c0, 80);
    return (t, d) => { const [k, q] = seg(t, d, [0.36, 0.68]); E.U(t); const tb = d * 0.36, tc = d * 0.68; K.U(t, csp([[0, { ...CP.loom, lean: 0.5 }], [0.75, SN], [tb, SN], [tb + 0.5, { rise: 0.95, lean: 0.3, pitch: 12, jaw: 0.4, hood: 1, brow: 0.6 }]], t), t > tb ? { jaw: 0.4, tongue: 0 } : {});
      inMouth(J, K, sm(t, tb - 0.12, tb + 0.08), sm(t, tc - 0.35, tc - 0.05) * 2.5, t > tb + 0.3 ? 1 : 0, t); const m = J.g.position; const u = clamp01((t - tc + 0.1) / 0.55); Y.root.visible = t > tc - 0.1;
      if (u < 1) { place(Y, lerp(m.x, LAND[0], u), lerp(m.y + 2, 0, u * u), lerp(m.z + 3, LAND[2], u), 20); Y.root.rotation.x = u * Math.PI * 4; Y.pose({ rUp: 120, lUp: 120, rLeg: 30, lLeg: -30 }); } else { Y.root.rotation.x = 0; place(Y, LAND[0], -1.45, LAND[2], 20); Y.pose(ps(SIT, idle(t), { tilt: Math.sin(t * 6) * 10, nod: 8, rUp: 20, lUp: 20 })); } D1(t, [LAND[0], 0, LAND[2] - 3], tc + 0.45, 2.4, 0.5);
      if (k === 0) C(cam, q, [-3.5, 3, 20], [-4.5, 3.4, 18.6], [-13, 7, 8], [-13, 7.6, 7], 26); else if (k === 1) C(cam, q, [-4, 2.2, 27], [-4.6, 2.6, 25], [-13, 11, 5], [-13, 15, 3], 22); else { C(cam, q, [-4.6, 2.0, 22.5], [-5.2, 2.2, 21], [-9, 2.8, 15], [-9, 3.0, 15], 30); shake(cam, t, tc + 0.45, 0.6, 0.4); } }; },
  // 39 — and you let out the biggest yawn of your life.
  //   Blocking: (a) close: YOU sitting on the sand, eyes drooping — then an enormous, arm-stretching yawn; a green ring of sleepy light rolls out of it; (b) from above: the ring sweeps across the plaza and up the cobra, who still holds the empty jar.
  //   Camera: (a) front close-up, lens 34; (b) high wide, lens 22.
  (S, cam) => { const E = world(S, cam, SIDE); const K = cobra(S, KD, 0); const J = hjar(S); const Y = you(S, 'dizzy', [LAND[0], -1.45, LAND[2]], 20); const r1 = ring74(S, GREEN), r2 = ring74(S, GREEN), au = aura44(S, 60, GREEN), Z = zzz74(S); E.key(-6, 5, 20, 1.0); E.key(-10, 14, 2, 2.4, 1, 0xffe0c0, 80);
    return (t, d) => { const [k, q] = seg(t, d, [0.58]); E.U(t); const ty = 0.55, tb = d * 0.58; K.U(t, csp([[0, { rise: 0.95, lean: 0.3, pitch: 12, jaw: 0.4, brow: 0.6 }], [tb, { rise: 0.95, lean: 0.36, pitch: 30, jaw: 0.4, brow: -0.4, roll: 10 }]], t), { tongue: 0 }); inMouth(J, K, 1, 2.5, 0, t);
      Y.pose(ps(SIT, idle(t), hp([[0, { nod: 10, tilt: 8 }], [ty, { nod: 10, tilt: 8 }], [ty + 0.4, YAWN]], t))); face(Y, t, [[0, 'dizzy'], [0.25, 'drowsy'], [ty + 0.1, 'yawn']]); const h = hd(Y); r1(t, [h[0], h[1], h[2] + 1], ty + 0.3, 10, 1.0, false); r2(t, [LAND[0], 0.15, LAND[2]], tb - 0.1, 70, 1.3); au(t, [LAND[0], 0.4, LAND[2]], sm(t, ty, ty + 0.4), 3, 6, 0.4); Z(t, [h[0], h[1] + 0.8, h[2]], sm(t, ty + 0.4, ty + 0.8), 0.8);
      if (k === 0) faceCam(cam, q, [LAND[0], 3.2, LAND[2]], 20, { dist: 7.0, lens: 34, side: 0.4, push: 0.7, look: 0.1, up: 0.3 }); else C(cam, q, [4, 17, 38], [3, 20, 36], [-10, 3, 6], [-10, 4, 2], 22); }; },
  // 40 — He yawns too, and so does the whole city.
  //   Blocking: (a) the cobra's eyes cross, the jar drops out of his mouth and he yawns — a yawn you could park a camel in; (b) the gate guards yawn one after the other and lean on each other; (c) the camels fold up, heads drooping, and the crowd on the wall droops with them.
  //   Camera: (a) low 3/4 on the cobra, lens 26; (b) low front at the gate, lens 26; (c) low 3/4 on the camels with the wall behind, lens 24.
  (S, cam) => { const E = world(S, cam, BACK); const K = cobra(S, KD, 0); const J = hjar(S); const G1 = guard(S, 0, 'drowsy', [-8.6, 0, 40], 180), G2 = guard(S, 1, 'drowsy', [8.6, 0, 40], 180); const F1 = folk(S, 2, 'drowsy', [-2.6, 0, 35], 180), F2 = folk(S, 5, 'drowsy', [3.2, 0, 36], 180); const au = aura44(S, 80, GREEN), Z = zzz74(S); E.camels.forEach(c => { c.manual = true; }); E.key(-10, 16, 4, 2.8, 1, 0xffe0c0, 90); E.key(0, 6, 28, 1.2, 2);
    return (t, d) => { const [k, q] = seg(t, d, [0.4, 0.7]); E.U(t); const tb = d * 0.4, tc = d * 0.7; K.U(t, csp([[0, { rise: 0.95, lean: 0.36, pitch: 30, jaw: 0.4, brow: -0.4 }], [0.35, { ...CP.huh, cross: 1, jaw: 0.5 }], [0.9, { ...CP.yawn, pitch: -16 }], [tb + 0.2, { ...CP.yawn, pitch: -16 }]], t), { tongue: 0 });
      const fall = clamp01((t - 0.3) / 0.6); if (fall <= 0) inMouth(J, K, 1, 2.5, 0, t); else { const m = K.mouth(); J.g.position.set(m.x + 3 * fall, Math.max(0, (m.y - J.H * 0.62) * (1 - fall * fall)), m.z + 4 * fall + 2); J.g.rotation.set(2.5 - fall * 0.95, 0, fall * 0.6); } au(t, kv(K, 'headPos'), k === 0 ? 1 : 0, 7, 8, 0.8);
      [G1, G2, F1, F2].forEach((g, i) => { const ys = tb + 0.1 + i * 0.22; g.pose(ps(idle(t, 1, i), hp([[ys, { nod: 4 }], [ys + 0.4, YAWN], [ys + 1.4, { ...YAWN, nod: 10 }]], t))); face(g, t, [[0, 'drowsy'], [ys + 0.1, 'yawn']]); });
      const sl = sm(t, tc, tc + 0.8); E.camels.forEach((c, i) => { c.bob(t, 0.02, i); c.sleep(sl); }); E.crowd(0, sm(t, tb, d)); Z(t, [29, 10.5, 1], k === 2 ? sl : 0, 1.8);
      if (k === 0) { const h = K.headPos(); C(cam, q, [h.x + 9, h.y - 10, h.z + 24], [h.x + 8, h.y - 9, h.z + 21], [h.x, h.y - 1.5, h.z], [h.x, h.y - 1.5, h.z], 26); } else if (k === 1) C(cam, q, [-2.4, 3.6, 21], [-1.6, 3.9, 23], [0, 5.6, 40], [0, 5.8, 40], 26); else C(cam, q, [6, 3.4, -16], [7.4, 3.8, -14.6], [28, 6.6, 0.5], [28, 7, 0.5], 24); }; },
  // 41 — He curls up at the gate, and snores like a kitten.
  //   Blocking: (a) under the lanterns of the gate the giant cobra lies curled in a heap, breathing slowly, huge green Zs floating up; the guards sleep standing; YOU and Sami tiptoe past in the foreground, finger to your lips; (b) close: his sleeping face, a tiny smile, the tongue tip poking out.
  //   Camera: (a) low wide from the north, lens 24, slow push; (b) 3/4 close on the head, lens 30.
  (S, cam) => { const E = world(S, cam, BACK); const K = cobra(S, [0, 0, 24], 180); const G1 = guard(S, 0, 'sleeping', [-9.4, 0, 41.5], 180), G2 = guard(S, 1, 'sleeping', [9.4, 0, 41.5], 180); const Y = you(S, 'whisper', [9, 0, -2], -90); const P = sami(S, 'tinysmile', [13, 0, -1.4], -90); const Z = zzz74(S); E.crowd(0, 1); E.key(2, 9, 6, 2.4, 1, 0xffd8a8, 70); E.key(8, 5, -8, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.U(t); K.g.scale.setScalar(1 + Math.sin(t * 2.2) * 0.018); K.U(t, CP.sleep, { tongue: 0.4, sway: 0, pitch: 6 }); const h = K.headPos(); Z(t, [h.x + 1, h.y + 3.5, h.z], 1, 3.2);
      [G1, G2].forEach((g, i) => g.pose(ps(idle(t, 0.6, i), { nod: 28 + Math.sin(t * 2.2 + i) * 4, bodyTilt: i ? -10 : 10, tilt: i ? -12 : 12 }))); const x = 9 - t * 1.4; place(Y, x, Math.abs(Math.sin(t * 3.2)) * 0.12, -2, -90); Y.pose(ps(walk(t, 0.45, 30), { rFwd: 124, rUp: -14, lean: -6, turn: 50 })); place(P, x + 4, Math.abs(Math.sin(t * 3.2 + 1)) * 0.1, -1.4, -90); P.pose(ps(walk(t + 0.5, 0.45, 30), { rFwd: 124, rUp: -14, turn: 50 }));
      if (k === 0) C(cam, q, [3, 4.4, -13], [2.6, 5, -10.5], [0.5, 6, 20], [0.5, 6.6, 22], 24); else C(cam, q, [h.x + 8, h.y + 0.6, h.z - 13], [h.x + 7, h.y + 0.9, h.z - 11], [h.x, h.y + 0.3, h.z - 2], [h.x, h.y + 0.3, h.z - 2], 30); }; },
  // 42 — You are Siesta. Nap powers, unlocked!
  //   Blocking: hero low angle: YOU in a green turban and cape stretch into one more giant yawn, then a sleepy thumbs-up — a green ring rolls out and your fans nod off on their feet (Sami yawns back); green motes and Zs rising.
  //   Camera: low front, lens 22, slow push; second angle from the other side, lens 24.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'drowsy', UA, 0, { unlock: OC[3] }); const au = aura44(S, 70, GREEN), r1 = ring74(S, GREEN), r2 = ring74(S, GREEN), Z = zzz74(S); const F = fans(S, 'sleep'); E.key(5, 4, 17, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.U(t); F(t); Y.pose(ps(idle(t), hp([[0, { nod: 6 }], [0.4, YAWN], [d * 0.62, YAWN], [d * 0.78, { rFwd: 96, rUp: 6, lUp: 24, tilt: 8 }]], t))); face(Y, t, [[0, 'drowsy'], [0.3, 'yawn'], [d * 0.7, 'sleepy'], [d * 0.84, 'wink']]);
      au(t, [UA[0], 1.2, UA[2]], 1, 2.6, 6, 0.4); r1(t, [UA[0], 0.15, UA[2]], 0.5, 30, 1.5); r2(t, [UA[0], 0.15, UA[2]], 1.9, 30, 1.5); Z(t, [UA[0] + 0.6, 6.4, UA[2]], 1, 0.9); if (k === 0) unlockCam(cam, q, UA); else unlockCam2(cam, q, UA); }; },

  // 43 — So, which desert hero did you get?
  //   Blocking: calm golden evening on the plaza: YOU shrug at us, then point straight at the viewer; Sami and a neighbour wave beside you. Camera: high-ish front so you sit low in the frame under the recap list, lens 26.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'happy', [3, 0, 10], 0); const P = sami(S, 'happy', [-1.6, 0, 8], 12); const A2 = folk(S, 6, 'happy', [8.8, 0, 6.6], -12); E.key(3, 7, 18, 1.0);
    return (t, d) => { E.U(t); Y.pose(ps(idle(t), hp([[0, { rUp: 36, rFwd: 40, lUp: 36, lFwd: 40, tilt: 8 }], [d * 0.4, { rUp: 36, rFwd: 40, lUp: 36, lFwd: 40, tilt: 8 }], [d * 0.6, { rFwd: 92, rUp: -6, tilt: 0 }]], t))); face(Y, t, [[0, 'happy'], [d * 0.6, 'wink']]);
      P.pose(ps(idle(t, 1, 3), { lUp: 150 + Math.sin(t * 9) * 14 })); A2.pose(ps(idle(t, 1, 5), { lUp: 150 + Math.sin(t * 8) * 14 })); C(cam, t / d, [6.5, 10.5, 27], [5, 9.8, 25], [3, 9.0, -2], [3, 9.4, -4], 26); }; },
];
