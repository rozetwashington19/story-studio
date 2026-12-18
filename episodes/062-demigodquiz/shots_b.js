// Episode 062 (quiz: What Demigod Would You Be?) — lines 15–43: the four paths (A Stonegaze, B Daybreak, C Maestro, D Jackpot) and the recap.
import * as THREE from 'three';
import { idle, walk, run, talk, D, seg, hit, track, pinky, SIT, burst44, aura44, dust44, glow44, puff58, harp62, beam62, toss62, splash62, flash62, rays62, symbols62, gull62, laurel62, TH62 } from '../../engine/kit.js';
import { you, niko, fisher, priest, town, gorgon, GP, GS, ps, ramp, sm, lerp, lv, lp, place, faceCam, hd, hp, sp, shake, rumble, face, clamp01, C, V, allow, world, FRONT, BACK, SIDE, HERO, G0, NK, SELL, JAR, STAT, HARP, RED, BLUE, GOLD, GREEN, VIO, trem, flee, inHand, gkey, headPt, stoneLegs } from './common.js';
import { basket, carryB, ARM, eyes, kiter, KITE } from './shots_a.js';

const UA = [3, 0, 8];                                        // where YOU stand for the unlock cards
const unlockCam = (cam, p, U) => C(cam, p, [U[0] + 2.6, 2.1, U[2] + 10.2], [U[0] + 2.2, 2.2, U[2] + 9.5], [U[0], 5.3, U[2]], [U[0], 5.35, U[2]], 22);
const TH = [3, 0, 6];                                        // where YOU throw from (path A)
const CV = [-7.5, 0, -9.5];                                  // where YOU stand behind Niko (path B)
const COVER = { rFwd: 80, lFwd: 80, rUp: -38, lUp: -38, lean: 20, nod: -16 };
const PL = [-6.6, 0, 5.3];                                   // where YOU play the harp (path C), facing the sea
const STRUM = (t, k = 1) => ({ lFwd: 74, lUp: -6, rFwd: 74 + Math.sin(t * 14 * k) * 22, rUp: -34, bodyTilt: Math.sin(t * 7 * k) * 4 });
const DANCE = (t, k = 1) => ({ rUp: 70 + Math.sin(t * 8) * 60 * k, lUp: 70 - Math.sin(t * 8) * 60 * k, rLeg: Math.max(0, Math.sin(t * 8)) * 40 * k, lLeg: Math.max(0, -Math.sin(t * 8)) * 40 * k, bodyTilt: Math.sin(t * 8) * 8 * k, bob: Math.abs(Math.sin(t * 8)) * 0.12 * k, turn: Math.sin(t * 4) * 14 });
const pitch = (A, x, y, z, ry, deg) => { A.root.position.set(x, y, z); A.root.rotation.set(0, ry * D, 0); A.root.rotateX(deg * D); };
// the rolling jar: tip 0..1 (upright → lying, mouth toward +z), roll (rad, toward −x), yaw (deg)
const _qa = new THREE.Quaternion(), _qb = new THREE.Quaternion(), _qc = new THREE.Quaternion(), AX = new THREE.Vector3(1, 0, 0), AY = new THREE.Vector3(0, 1, 0), AZ = new THREE.Vector3(0, 0, 1);
const jarPose = (J, x, y, z, tip = 1, roll = 0, yaw = 0) => { J.position.set(x, y, z); _qa.setFromAxisAngle(AX, tip * Math.PI / 2); _qb.setFromAxisAngle(AZ, roll); _qc.setFromAxisAngle(AY, yaw * D); J.quaternion.copy(_qc).multiply(_qb).multiply(_qa); };
const INJAR = { nod: -72, rUp: 150, lUp: 150 };
const rider = (E, Y) => { E.jar.add(Y.root); Y.root.position.set(0, -1.5, 0); Y.root.rotation.set(0, 0, 0); };
const stairY = (x) => Math.max(0, Math.min(8, Math.ceil((x - 30) / 2)));
const signT = (a, b) => { const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#f4ecd8'; x.fillRect(0, 0, 512, 256); x.strokeStyle = '#8a5a30'; x.lineWidth = 14; x.strokeRect(7, 7, 498, 242); x.fillStyle = '#2a1a10'; x.textAlign = 'center'; x.font = '900 76px Inter, Arial, sans-serif'; x.fillText(a, 256, 108); x.fillStyle = '#c03a2a'; x.fillText(b, 256, 204); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const perch = (g, t, from, to, t0, len = 1.1) => { const u = sm(t, t0, t0 + len); g.position.set(lerp(from[0], to[0], u), lerp(from[1], to[1], u) + Math.sin(u * Math.PI) * 4, lerp(from[2], to[2], u)); g.rotation.y = Math.atan2(to[0] - from[0], to[2] - from[2]) * (1 - u) + u * 0.4; g.userData.flap(t, u < 0.97 ? 1 : 0); };
const FROZ = ps(GP.claws, { lean: 14, nod: 20, rLeg: 18, lLeg: -8 });

export const SHOTS_B = [
  // ===== A · THROW YOUR OLIVES → STONEGAZE =====
  // 15 — If you picked A, you throw your olives.
  //   Blocking: over your shoulder: YOU (bottom right, back to us) pitch two fistfuls of olives up at the Gorgon towering over the agora; they arc toward her face; she tilts her head, unimpressed. Camera: low behind you, lens 22, drifting in — a scale shot.
  (S, cam) => { const E = world(S, cam, SIDE); const O = gorgon(S, 'evil'); const ey = eyes(S); const Y = you(S, 'yell', TH, 184); const Bk = basket(S); const o1 = toss62(S, 12), o2 = toss62(S, 12); E.key(6, 5, 12, 1.0);
    return (t, d) => { E.update(t); O.U(t, GP.loom, { tilt: sm(t, 1.3, 1.8) * 10 }); face(O, t, [[0, 'evil'], [1.4, 'eyebrow']]); gkey(E, O); ey(O, 0.4, t);
      Y.pose(ps(idle(t), ARM, hp([[0, { rFwd: -50, rUp: 20, lean: -10 }], [0.3, { rFwd: 160, lean: 12 }], [0.75, { rFwd: 40, rUp: -30 }], [1.1, { rFwd: -50, rUp: 20, lean: -10 }], [1.4, { rFwd: 160, lean: 12 }], [2.0, { rFwd: 100, lean: 4 }]], t))); carryB(Bk, Y);
      const nose = headPt(O, 0, 0.02, 0.7); o1(t, [TH[0] + 1.5, 6, TH[2] - 1.5], nose, 0.26, { arc: 6, spread: 2.5, life: 0.95 }); o2(t, [TH[0] + 1.5, 6, TH[2] - 1.5], nose, 1.36, { arc: 6, spread: 2.5, life: 0.95 });
      C(cam, t / d, [7.6, 3.0, 16.5], [6.9, 3.2, 15], [1.5, 11.5, -14], [1, 13, -18], 22); }; },
  // 16 — They bounce off her nose. She looks right at you.
  //   Blocking: (a) her face: olives ping off her nose one after another, she goes cross-eyed, then flat; (b) from where you stand: she bends down over us, snakes fanning out, and her eyes flare violet.
  //   Camera: (a) lens 40 on the face; (b) worm's-eye POV, lens 22, slow push.
  (S, cam) => { const E = world(S, cam, SIDE); const O = gorgon(S, 'eyebrow'); const ey = eyes(S); const o1 = toss62(S, 14);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); O.U(t, k === 0 ? ps(GP.stand, { nod: Math.max(0, Math.sin(t * 16)) * -3 }) : sp([[d * 0.5, GP.loom], [d * 0.85, ps(GP.claws, { lean: 20, nod: 30 })]], t)); face(O, t, [[0, 'eyebrow'], [0.5, 'unimpressed'], [d * 0.5, 'evil']]); gkey(E, O, 3); ey(O, k === 0 ? 0 : 0.3 + q * 0.9, t);
      const nose = headPt(O, 0, 0.02, 0.7); o1(t, [3, 8, 0], nose, -0.5, { arc: 3, spread: 0.6, life: 0.6, stagger: 1.1, bounce: 1.2 });
      if (k === 0) { const h = hd(O); C(cam, q, [h[0] + 3, h[1] - 3, h[2] + 21], [h[0] + 2.4, h[1] - 2.4, h[2] + 18], [h[0], h[1] - 0.2, h[2] + 3], [h[0], h[1] - 0.2, h[2] + 3], 40); }
      else { C(cam, q, [3.2, 2.2, 10], [3.1, 2.4, 8.6], [0.6, 14, -16], [0.6, 15, -15], 22); rumble(cam, t, 0.4); } }; },
  // 17 — Your feet turn to stone. Then your knees.
  //   Blocking: (a) low on your sandals in the violet glare: grey stone creeps over your feet and up your shins; (b) front: you look down, yank at one leg with both hands — stuck — and the stone reaches your knees.
  //   Camera: (a) ground-level close, lens 34; (b) front medium from the sea side, lens 30, push.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'terror', TH, 180); const st = stoneLegs(Y); const bm = beam62(S, VIO); const mo = aura44(S, 40, VIO);
    return (t, d) => { const [k, q] = seg(t, d, [0.42]); E.update(t); st(lerp(0.02, 0.56, sm(t, 0.1, d * 0.92))); E.key(3, 7, 1, 1.2 + Math.sin(t * 30) * 0.2, 2, VIO, 34); mo(t, [TH[0], 0.2, TH[2]], 1, 2.2, 3, 0.35);
      Y.pose(ps(k === 0 ? {} : { nod: 30, lean: 16 + Math.sin(t * 13) * 5, rFwd: 34, lFwd: 34, rUp: -10, lUp: -10, bodyTurn: Math.sin(t * 13) * 9, bob: -0.1 }, trem(t, 1))); face(Y, t, [[0, 'terror'], [d * 0.7, 'bigmouth']]);
      if (k === 0) C(cam, q, [7.4, 1.3, -1.2], [6.8, 1.5, -0.4], [3, 1.6, 6], [3, 2.0, 6], 30); else C(cam, q, [1.4, 3.2, -4.6], [1.8, 3.3, -3.4], [3, 2.7, 6], [3, 2.9, 6], 30); }; },
  // 18 — You get so mad, you stare right back.
  //   Blocking: close on YOU, knee-deep in stone: fear turns to fury — fists up, jaw set, you lift your chin and glare straight up the beam; red motes start to rise. Camera: front close-up, low, fast push, lens 36.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'terror', TH, 180); const st = stoneLegs(Y); st(0.56); const au = aura44(S, 50, RED); const ey = eyes(S, RED, 1);
    return (t, d) => { E.update(t); const m = sm(t, d * 0.3, d * 0.6); E.key(3, 7, 1, 2.2 * (1 - m), 2, VIO, 34); E.key(3, 4, 0, 1.6 * m, 3, RED, 30);
      Y.pose(ps(hp([[0, { nod: 26, rFwd: 30, lFwd: 30 }], [d * 0.34, { nod: 6, rFwd: 70, lFwd: 70, rUp: 20, lUp: 20 }], [d * 0.62, { nod: -22, rFwd: 96, lFwd: 96, rUp: 26, lUp: 26, lean: -6 }]], t), trem(t, 1.4))); face(Y, t, [[0, 'terror'], [d * 0.3, 'furious'], [d * 0.62, 'rage']]); au(t, [TH[0], 0.4, TH[2]], m, 2.2, 6, 0.4); ey(Y, sm(t, d * 0.75, d) * 0.5, t);
      faceCam(cam, sm(t, 0, d), hd(Y), 180, { dist: 8.2, lens: 36, side: 0.7, push: 2.2, look: -0.1, up: -0.9 }); }; },
  // 19 — Your eyes start to glow, and she stops moving.
  //   Blocking: (a) extreme close-up: your eyes blaze red; (b) wide from the west: a red beam climbs from you to her face — she lunges, claws out, and grey sweeps down her from the snakes to her feet: frozen mid-lunge, dust drifting off her.
  //   Camera: (a) lens 44; (b) low wide, lens 22, shake when she sets.
  (S, cam) => { const E = world(S, cam, SIDE); const O = gorgon(S, 'yell'); const OS_ = gorgon(S, 'yell', [0, -400, 0], 0, GS, 'gorgonS', true); const gy = eyes(S); const Y = you(S, 'rage', TH, 180); const st = stoneLegs(Y); const ey = eyes(S, RED, 1); const bm = beam62(S, RED); const au = aura44(S, 50, RED); const pf = puff58(S, 0xd0d0cc, 20), du = dust44(S, 24); const fl = flash62(S, 0xffffff); const Z = kiter(S);
    return (t, d) => { const [k, q] = seg(t, d, [0.3]); E.update(t); const tf = d * 0.66, fr = t >= tf; st(fr ? lerp(0.56, 0, sm(t, tf, tf + 0.5)) : 0.56); Z.U(t);
      O.pose(ps(sp([[0, GP.loom], [tf - 0.5, GP.loom], [tf, FROZ]], t))); O.hiss(t, 1); place(O, 0, fr ? -400 : 0, -26); place(OS_, 0, fr ? 0 : -400, -26); OS_.pose(FROZ); gkey(E, fr ? OS_ : O, 2.6); gy(O, fr ? 0 : 0.8, t);
      Y.pose(ps({ nod: -22, rFwd: 96, lFwd: 96, rUp: 26, lUp: 26, lean: -6 }, trem(t, 1.2))); ey(Y, k === 0 ? 0.4 + q * 0.6 : fr ? 0.5 : 1, t); au(t, [TH[0], 0.4, TH[2]], 1, 2.2, 6, 0.4); E.key(3, 4, 0, 1.6, 3, RED, 30);
      const e = headPt(Y, 0, 0.19, 0.66), g = fr ? headPt(OS_, 0, 0.1, 0.7) : headPt(O, 0, 0.1, 0.7); bm(e, g, k === 1 && t < tf + 0.3 ? ramp(t, d * 0.3, d * 0.3 + 0.4) : 0, t, { r: 0.6 });
      pf(t, [0, 16, -22], tf, 9, 0.9); du(t, [0, 0.5, -24], tf, 9, 1.1);
      if (k === 0) faceCam(cam, q, hd(Y, 0.15), 180, { dist: 5.4, lens: 44, side: 0.3, push: 0.8, look: 0, up: 0 }); else { C(cam, q, [9.5, 2.4, 35], [9, 2.8, 32], [1, 10.5, -12], [1, 11.5, -12], 22); shake(cam, t, tf, 1.6, 0.6); } fl(cam, k === 1 ? Math.max(0, 1 - Math.abs(t - tf - 0.03) / 0.05) * 0.8 : 0); }; },
  // 20 — The Gorgon is a statue now. Seagulls love it.
  //   Blocking: (a) the stone Gorgon, frozen mid-lunge against the golden sky; gulls wheel in and land on her snakes and her claws; (b) her stone face: a gull settles on her nose and squawks, another on a snake.
  //   Camera: (a) low hero angle, lens 20, slow orbit; (b) lens 40 on the face.
  (S, cam) => { const E = world(S, cam, FRONT); E.gulls.forEach(g => { g.visible = false; }); const OS_ = gorgon(S, 'yell', G0, 0, GS, 'gorgonS', true); const Gs = [0, 1, 2, 3].map(() => gull62(S, 2.6)); const Y = you(S, 'smug', [-5, 0, -9], 190);
    return (t, d) => { const [k, q] = seg(t, d, [0.52]); E.update(t); OS_.pose(FROZ); gkey(E, OS_, 2.2); const top = headPt(OS_, 0, 1.25, 0.1), nose = headPt(OS_, 0, 0.12, 0.86), hr = pinky(OS_, 'R'), hl = pinky(OS_, 'L');
      perch(Gs[0], t, [-30, 30, -50], [top[0], top[1] + 0.7, top[2]], 0.05); perch(Gs[1], t, [34, 26, -44], [hr.x, hr.y + 1.4, hr.z], 0.3); perch(Gs[2], t, [20, 34, -60], [hl.x, hl.y + 1.4, hl.z], 0.55); perch(Gs[3], t, [-24, 28, -10], [nose[0], nose[1] + 0.75, nose[2] + 0.3], d * 0.52 - 0.5, 1.0);
      Gs.forEach((g, i) => { if (g.userData.flap && t > 2 + i * 0.2) g.rotation.x = Math.max(0, Math.sin(t * 9 + i)) * 0.3; }); Y.pose(ps(idle(t), { rUp: 34, lUp: 34, rFwd: -14, lFwd: -14, nod: -20 })); face(Y, t, [[0, 'smug']]);
      if (k === 0) C(cam, q, [11, 2.2, 8], [9, 2.6, 5], [0.5, 12, -24], [0.5, 13, -24], 20); else { const h = hd(OS_); C(cam, q, [nose[0] + 4, nose[1] - 2, nose[2] + 17], [nose[0] + 3, nose[1] - 1.6, nose[2] + 15], [nose[0], nose[1] + 0.6, nose[2]], [nose[0], nose[1] + 0.7, nose[2]], 40); } }; },
  // 21 — You are Stonegaze. Stone powers, unlocked!   (unlock card: the face stays under y 0.50)
  //   Blocking: hero low angle: YOU in a red laurel wreath, arms folded, eyes still glowing; you glare at us — then crack a grin and point two fingers from your eyes to ours. Behind you stands your new statue, gulls and all; Niko gapes up at it.
  //   Camera: low front, lens 22, slow push.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'stern', UA, 0, { wreath: 0xff4a4a }); const OS_ = gorgon(S, 'yell', G0, 0, GS, 'gorgonS', true); const Gs = [0, 1].map(() => gull62(S, 2.6)); const ey = eyes(S, RED, 1); const au = aura44(S, 70, RED); const K = niko(S, 'whoa', [-3.6, 0, 3], 160); E.key(5, 4, 17, 1.0);
    return (t, d) => { E.update(t); OS_.pose(FROZ); const hr = pinky(OS_, 'R'), top = headPt(OS_, 0, 1.25, 0.1); Gs[0].position.set(hr.x, hr.y + 1.4, hr.z); Gs[1].position.set(top[0], top[1] + 0.7, top[2]); Gs.forEach((g, i) => { g.userData.flap(t, 0); g.rotation.y = 0.4 + Math.sin(t * 2 + i) * 0.5; });
      const y2 = d * 0.4; const FOLD = { rFwd: 62, lFwd: 62, rUp: -34, lUp: -34 }; Y.pose(ps(idle(t), hp([[0, FOLD], [y2, FOLD], [y2 + 0.3, { rFwd: 128, rUp: -14, lFwd: 30, lUp: 20, nod: 4 }], [y2 + 0.8, { rFwd: 96, rUp: -8, lFwd: 30, lUp: 20 }]], t))); face(Y, t, [[0, 'stern'], [y2, 'cocky']]); ey(Y, t < y2 ? 0.55 : 0.3, t);
      K.pose(ps(idle(t, 1, 3), { nod: -34, rUp: 20, lUp: 20 })); au(t, [UA[0], 1.2, UA[2]], 1, 2.4, 6, 0.4); unlockCam(cam, t / d, UA); }; },

  // ===== B · COVER NIKO'S EYES → DAYBREAK =====
  // 22 — If you picked B, you run and cover Niko's eyes.
  //   Blocking: Niko in the foreground, eyes on his kite; YOU slide in behind him from the right and clap both hands over his eyes — he jumps; behind you both the Gorgon's violet legs stride closer.
  //   Camera: low front on Niko, lens 28, slow push.
  (S, cam) => { const E = world(S, cam, { ...BACK, sun: [20, 70, -220] }); const Z = kiter(S); const Y = you(S, 'yell', [4, 0, -9.9], -90); const O = gorgon(S, 'evil', [-3, 0, -38]); allow(S, ['you', 'niko']); E.key(-5, 4, -1, 1.3);
    return (t, d) => { E.update(t); const a = d * 0.52; const w = sm(t, 0, a); place(Y, lerp(5, CV[0], w), 0, CV[2], lerp(-90, 0, sm(t, a - 0.35, a + 0.1))); const cov = sm(t, a, a + 0.22);
      Y.pose(ps(t < a ? run(t, 1.6, 44) : idle(t), lp({}, COVER, cov))); face(Y, t, [[0, 'yell'], [a + 0.2, 'wince']]);
      Z.U(t, 1, t > a + 0.2 ? ps({ rFwd: 132, rUp: 8, lFwd: 60, lUp: 50 + Math.sin(t * 16) * 16, nod: -4, bob: Math.abs(Math.sin(t * 12)) * 0.08 }) : null); face(Z.K, t, [[0, 'gleeful'], [a + 0.15, 'whoa']]);
      place(O, -3, 0, lerp(-38, -30, sm(t, 0.2, d))); const st = Math.sin(t * 4); O.U(t, GP.loom, { rLeg: st * 20, lLeg: -st * 20 }); C(cam, t / d, [-4.2, 2.5, 1.8], [-4.8, 2.7, 0.6], [-7.5, 3.5, -9], [-7.5, 3.9, -9], 28); }; },
  // 23 — Her shadow falls over you. You shut your eyes, too.
  //   Blocking: (a) wide and low: you two tiny in the agora, the Gorgon thumps up behind and bends over you — her shadow, snakes and all, slides across the marble and swallows you; (b) close: your face screwed shut, hands over Niko's eyes, his arms flapping.
  //   Camera: (a) lens 22 from the ground, shake on the footfall; (b) front close-up, lens 34.
  (S, cam) => { const E = world(S, cam, { ...BACK, sun: [16, 64, -220] }); const Z = kiter(S, 'whoa'); const Y = you(S, 'wince', CV, 0); const O = gorgon(S, 'evil', [-3, 0, -32]); const ey = eyes(S); allow(S, ['you', 'niko']); E.key(-6, 4, -1, 1.4);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.update(t); const st = sm(t, 0.2, 1.0); place(O, -5, Math.sin(st * Math.PI) * 1.2, lerp(-32, -23.5, st)); O.U(t, sp([[1.0, GP.loom], [1.7, ps(GP.claws, { lean: 20, nod: 30 })]], t), { rLeg: Math.sin(st * Math.PI) * 40 }); ey(O, sm(t, 1.2, 1.9), t);
      Y.pose(ps(idle(t), COVER, trem(t, 1.3), { nod: -16 + sm(t, 1.0, 1.6) * 14 })); Z.U(t, 1, ps({ rFwd: 132, rUp: 8, lFwd: 60, lUp: 50 + Math.sin(t * 16) * 16, nod: -4 }));
      if (k === 0) { C(cam, q, [-3.4, 1.7, 5.5], [-4.2, 1.9, 4], [-6.5, 6.5, -12], [-6.5, 8, -13], 22); shake(cam, t, 1.0, 1.6, 0.6); } else faceCam(cam, q, hd(Y, -0.3), 0, { dist: 7.6, lens: 34, side: 1.3, push: 0.8, look: -0.3, up: -0.6 }); }; },
  // 24 — You wait to turn to stone. Nothing happens.
  //   Blocking: (a) from over her shoulder, high: the violet glare pours down on you two — and slides off a faint blue shimmer around you; (b) close: you, still braced… one eye opens. Then the other.
  //   Camera: (a) high angle looking down, lens 28; (b) front close-up, lens 36, slow push.
  (S, cam) => { const E = world(S, cam, { ...BACK, sun: [16, 64, -220] }); const Z = kiter(S, 'whoa'); const Y = you(S, 'wince', CV, 0); const bm = beam62(S, VIO); const sh = aura44(S, 50, BLUE); allow(S, ['you', 'niko']); E.key(-6, 4, -1, 1.2);
    return (t, d) => { const [k, q] = seg(t, d, [0.44]); E.update(t); E.key(-7.5, 9, -8, 1.1, 2, VIO, 30); bm([-16, 26, -22], [CV[0], 3.0, CV[2] + 0.6], k === 0 ? 1 : 0.5, t, { r: 0.9 }); sh(t, [CV[0], 0.3, CV[2] + 1], 0.8, 3.2, 6, 0.36);
      Y.pose(ps(idle(t), COVER, trem(t, k === 0 ? 1.3 : 0.5), { nod: 6 - sm(t, d * 0.6, d * 0.9) * 22 })); face(Y, t, [[0, 'wince'], [d * 0.66, 'eyebrow'], [d * 0.88, 'suspicious']]); Z.U(t, 1, ps({ rFwd: 132, rUp: 8, lFwd: 60, lUp: 40, nod: -4 }));
      if (k === 0) C(cam, q, [-3.6, 15, -15.6], [-4.2, 14, -15], [-7.5, 2.6, -9.4], [-7.5, 2.8, -9.4], 28); else faceCam(cam, q, hd(Y, -0.3), 0, { dist: 7.4, lens: 36, side: -1.0, push: 0.9, look: -0.2, up: -0.6 }); }; },
  // 25 — You peek. Your hands are glowing.
  //   Blocking: close two-shot: YOU lift your hands off Niko's eyes and stare at them — both palms shine blue-white, motes streaming up; Niko twists round to look, starry-eyed. Camera: front close-up, lens 36, push.
  (S, cam) => { const E = world(S, cam, { ...BACK, sun: [16, 64, -220] }); const Z = kiter(S, 'whoa'); const Y = you(S, 'suspicious', CV, 0); const gl = [0, 1].map(() => { const g = glow44(BLUE, 2.2, 0.9); S.add(g); return g; }); const au = aura44(S, 60, BLUE); allow(S, ['you', 'niko']); E.key(-6, 4, -1, 1.2);
    return (t, d) => { E.update(t); const k = sm(t, 0.15, 0.7); Y.pose(ps(idle(t), lp(COVER, { rFwd: 142, lFwd: 142, rUp: 24, lUp: 24, nod: -6, lean: 0 }, k), trem(t, 0.5))); face(Y, t, [[0, 'suspicious'], [0.5, 'whoa'], [d * 0.75, 'awe']]);
      const pr = pinky(Y, 'R'), pl = pinky(Y, 'L'); gl[0].position.copy(pr); gl[1].position.copy(pl); gl.forEach((g, i) => g.scale.setScalar((0.8 + k * 1.6) * (1 + Math.sin(t * 22 + i) * 0.08))); E.key(CV[0], 6.5, CV[2] + 3, 0.3 + k * 0.7, 2, 0xcfeaff, 16); au(t, [CV[0], 3.2, CV[2] + 1.6], k, 1.6, 5, 0.3);
      Z.U(t, 1, ps(idle(t, 1, 2), { rFwd: 132, rUp: 8, nod: -30 * k, turn: 40 * k, lUp: 30 })); face(Z.K, t, [[0, 'whoa'], [0.8, 'sparkle']]); faceCam(cam, sm(t, 0, d), hd(Y, 0.1), 0, { dist: 8.4, lens: 34, side: 1.0, push: 1.0, look: -0.2, up: -0.7 }); }; },
  // 26 — Then light bursts out of you, like a sunrise.
  //   Blocking: wide: YOU throw your arms open and a blinding blue-white sun erupts from your chest — rays fan across the whole agora, the columns throw long shadows, the Gorgon (right over you) reels back with her arms across her eyes.
  //   Camera: low wide from the south, lens 20, pulling back; white flash on the burst.
  (S, cam) => { const E = world(S, cam, { ...BACK, sun: [16, 64, -220] }); const Z = kiter(S, 'sparkle'); const Y = you(S, 'determined', CV, 0); const O = gorgon(S, 'evil', [-5, 0, -23.5]); const ry_ = rays62(S, BLUE, 18); const fl = flash62(S, 0xffffff); const au = aura44(S, 80, BLUE); allow(S, ['you', 'niko']);
    return (t, d) => { E.update(t); const b = 0.55, k = sm(t, b, b + 0.5); Y.pose(ps(idle(t), hp([[0, { rFwd: 142, lFwd: 142, rUp: 24, lUp: 24, nod: -6 }], [b - 0.15, { rFwd: 60, lFwd: 60, rUp: -20, lUp: -20, lean: 14, nod: 20, bob: -0.2 }], [b + 0.1, { rUp: 112, lUp: 112, rFwd: 10, lFwd: 10, lean: -12, nod: -22 }]], t))); face(Y, t, [[0, 'determined'], [b, 'yell']]);
      O.U(t, sp([[0, ps(GP.claws, { lean: 20, nod: 30 })], [b, ps(GP.claws, { lean: 20, nod: 30 })], [b + 0.4, GP.blind]], t)); face(O, t, [[0, 'evil'], [b + 0.1, 'wince']]); if (t > b) O.root.position.z = -23.5 - sm(t, b, d) * 3;
      Z.U(t, 1, ps(idle(t, 1, 2), { rFwd: 132, rUp: 8, nod: -30, turn: 40, lFwd: 110, lUp: 20 })); ry_(cam, [CV[0], 3.6, CV[2] + 0.8], k, t, { len: 46, w: 4.5, light: 90 }); au(t, [CV[0], 1, CV[2]], k, 6, 12, 0.5);
      C(cam, t / d, [6.5, 2.6, 20], [8.5, 3.2, 24], [-6, 7.5, -12], [-6, 8.5, -12], 20); shake(cam, t, b, 1.4, 0.6); fl(cam, Math.max(0, 1 - Math.abs(t - b - 0.05) / 0.07) * 0.95); }; },
  // 27 — The Gorgon can't see. She trips, right back into the sea.
  //   Blocking: (a) her face in the blue glare: eyes screwed shut, hands flapping in front of them, snakes drooping and squinting, staggering; (b) from the pier, side-on against the sunset: she totters backward to the quay edge, one heel finds nothing, arms windmill — and she goes over. A tower of spray.
  //   Camera: (a) lens 36 on the face; (b) wide from the pier, lens 22, shake on the splash.
  (S, cam) => { const E = world(S, cam, SIDE); const O = gorgon(S, 'wince', [-5, 0, -26]); const spl = splash62(S, 60), sp2 = splash62(S, 40); const bu = burst44(S, 70, 0xdff2ff); const Y = you(S, 'awe', [-12.5, 0, -9], 180), Z = kiter(S, 'sparkle'); const gl = glow44(BLUE, 9, 0.8); S.add(gl); gl.position.set(-12.5, 4, -9);
    return (t, d) => { const [k, q] = seg(t, d, [0.33]); E.update(t); const a = d * 0.33, tip = d * 0.6, fall = sm(t, tip, tip + 0.75); const back = sm(t, 0, tip); const z = lerp(-26, -31.6, back) - fall * 9; E.key(-5, 16, -10, 3, 2, BLUE, 80); E.key(16, 14, -44, 2.4, 3, 0xffe8d8, 90);
      O.root.position.set(-5, -fall * fall * 9, z); O.root.rotation.set(0, 0, 0); O.root.rotateX(-fall * 1.45); O.hiss(t, 0.3);
      O.pose(ps(fall > 0 ? { rUp: 90 + Math.sin(t * 20) * 50, lUp: 90 - Math.sin(t * 20) * 50, rLeg: 30, lLeg: -10, nod: -20 } : ps(GP.blind, { rFwd: Math.sin(t * 12) * 14, lFwd: -Math.sin(t * 12) * 14, bodyTilt: Math.sin(t * 5) * 6, rLeg: Math.sin(t * 5) * 14, lLeg: -Math.sin(t * 5) * 14, bob: Math.abs(Math.sin(t * 5)) * 0.05 }))); face(O, t, [[0, 'wince'], [a, 'dizzy'], [tip, 'bigmouth']]);
      const ts = tip + 0.55; spl(t, [-5, -1.5, -47], ts, { r: 17, h: 34, life: 1.7 }); sp2(t, [-5, -1.5, -42], ts + 0.12, { r: 12, h: 20, life: 1.4 }); bu(t, [-5, 0, -46], ts, { speed: 30, size: 1.6, life: 1.3, up: 1.4 });
      Y.pose(ps(idle(t), { rUp: 60, lUp: 60 })); Z.U(t);
      if (k === 0) { const h = hd(O); C(cam, q, [h[0] + 4, h[1] - 5, h[2] + 25], [h[0] + 3, h[1] - 4, h[2] + 21], [h[0], h[1] - 0.6, h[2] + 3], [h[0], h[1] - 0.6, h[2] + 2], 36); }
      else { C(cam, q, [25.5, 3.4, -52], [25.5, 4.4, -55], [-4, 10, -32], [-4, 7, -40], 22); shake(cam, t, ts, 2.2, 0.8); } }; },
  // 28 — You are Daybreak. Light powers, unlocked!
  //   Blocking: hero low angle: YOU in a blue laurel wreath cup a little sun between your palms — it flares when you grin; Niko beside you shades his eyes with one hand and cheers with the other. Blue motes.
  //   Camera: low front, lens 22, slow push.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'happy', UA, 0, { wreath: 0x4a90ff }); const K = niko(S, 'cheese', [-2.2, 0, 6.4], 14); const ry_ = rays62(S, BLUE, 14); const au = aura44(S, 70, BLUE); E.key(5, 4, 17, 1.0);
    return (t, d) => { E.update(t); const y2 = d * 0.36; Y.pose(ps(idle(t), hp([[0, { lUp: 40, lFwd: 20, rUp: 30, rFwd: -14 }], [y2, { lUp: 40, lFwd: 20, rUp: 30, rFwd: -14 }], [y2 + 0.3, { lUp: 84, lFwd: 24, rUp: 34, rFwd: -14, turn: 14 }]], t))); face(Y, t, [[0, 'happy'], [y2, 'cheese'], [d * 0.8, 'wink']]);
      const pl = pinky(Y, 'L'); ry_(cam, [pl.x + 0.2, pl.y + 1.0, pl.z], 0.45 + sm(t, y2, y2 + 0.3) * 0.55, t, { len: 4.6, w: 0.7, light: 4 });
      K.pose(ps(idle(t, 1, 3), { rFwd: 128, rUp: -10, lUp: 150 + Math.sin(t * 10) * 14, bob: Math.abs(Math.sin(t * 6)) * 0.2 })); au(t, [UA[0], 1.2, UA[2]], 1, 2.4, 6, 0.4); unlockCam(cam, t / d, UA); }; },

  // ===== C · GRAB THE GOLDEN HARP → MAESTRO =====
  // 29 — If you picked C, you grab the golden harp.
  //   Blocking: YOU sprint to the marble pedestal, snatch the golden harp with your left hand, swing round to face the sea and raise your right hand over the strings. Camera: low from the sea side so we see your face, lens 28, push.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'determined', [-2.6, 0, 6], -100); const H = harp62(S); H.visible = false; E.key(-5, 4, -4, 1.4);
    return (t, d) => { E.update(t); const a = 0.8; const w = sm(t, 0, a); place(Y, lerp(-2.4, PL[0], w), 0, lerp(6.2, PL[2], w), lerp(-100, -180, sm(t, a - 0.3, a + 0.25))); const got = t > a + 0.1;
      Y.pose(ps(t < a ? run(t, 1.6, 44) : idle(t), hp([[a - 0.2, {}], [a + 0.1, { lUp: 84, lean: 4 }], [a + 0.55, { lFwd: 74, lUp: -6, rFwd: 110, rUp: 10 }], [a + 0.9, { lFwd: 74, lUp: -6, rFwd: 84, rUp: -30 }]], t))); face(Y, t, [[0, 'determined'], [a + 0.5, 'eager']]);
      E.harp.visible = !got; H.visible = got; inHand(H, Y, -1.0, 'L'); H.rotation.y = Y.root.rotation.y; H.userData.glow(sm(t, a + 0.3, a + 0.9)); C(cam, t / d, [-3.6, 2.4, -5], [-4.2, 2.7, -4], [-6.4, 4.2, 5.3], [-6.6, 4.5, 5.3], 28); }; },
  // 30 — You can't play. It sounds like a sick goat.
  //   Blocking: (a) YOU hack at the strings with a flat hand, tongue out — sour, wobbly grey-green notes limp out of the harp; (b) the Gorgon winces, fingers in her ears, every snake flattened back.
  //   Camera: (a) front medium, lens 30; (b) lens 40 on her face.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'derp', PL, 180); const H = harp62(S); E.harp.visible = false; const nt = symbols62(S, 'note', 0x9aa86a, 10); const O = gorgon(S, 'appalled'); E.key(-5, 4, -4, 1.4);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.update(t); Y.pose(ps(idle(t), STRUM(t, 0.8), { tilt: Math.sin(t * 7) * 8 })); face(Y, t, [[0, 'derp'], [d * 0.4, 'silly']]); inHand(H, Y, -1.0, 'L'); H.rotation.y = Math.PI;
      const hp_ = pinky(Y, 'L'); nt(t, [hp_.x, hp_.y + 0.6, hp_.z - 0.5], 1, { r: 2.2, h: 5, speed: 0.5, size: 0.9 });
      O.pose(ps({ rFwd: 150, lFwd: 150, rUp: 34, lUp: 34, lean: -8, nod: 10, tilt: Math.sin(t * 9) * 5, bob: Math.sin(t * 9) * 0.02 })); O.hiss(t, 0.25); face(O, t, [[0, 'appalled'], [d * 0.8, 'wince']]); gkey(E, O, 2.6);
      if (k === 0) C(cam, q, [-5.4, 3.6, -5.2], [-5.6, 3.7, -4.2], [-6.6, 4.0, 5.3], [-6.6, 4.2, 5.3], 30); else { const h = hd(O); C(cam, q, [h[0] - 4, h[1] - 4, h[2] + 24], [h[0] - 3, h[1] - 3.4, h[2] + 21], [h[0], h[1] - 0.4, h[2] + 3], [h[0], h[1] - 0.4, h[2] + 3], 40); } }; },
  // 31 — But her snakes start to dance.
  //   Blocking: her head from below: one snake starts to sway, then all eleven, in time, grinning; her eyes roll up to look at them. Golden notes drift past. Camera: lens 40, low 3/4, push.
  (S, cam) => { const E = world(S, cam, FRONT); const O = gorgon(S, 'wince'); const nt = symbols62(S, 'note', GOLD, 12);
    return (t, d) => { E.update(t); O.dance = sm(t, 0.1, 0.7); O.U(t, { rFwd: 150 * (1 - sm(t, 0.5, 1.0)), lFwd: 150 * (1 - sm(t, 0.5, 1.0)), rUp: 34, lUp: 34, nod: -6 }); face(O, t, [[0, 'wince'], [0.45, 'confused'], [1.1, 'eyeroll']]); gkey(E, O, 2.8);
      const h = hd(O); nt(t + 3, [h[0], h[1] - 4, h[2] + 6], 1, { r: 7, h: 10, speed: 0.4, size: 2.6 }); C(cam, t / d, [h[0] + 6, h[1] - 7, h[2] + 22], [h[0] + 4.6, h[1] - 6, h[2] + 19], [h[0], h[1] + 1.6, h[2] + 2], [h[0], h[1] + 1.8, h[2] + 2], 40); }; },
  // 32 — Then her feet start to dance. She can't stop.
  //   Blocking: (a) her two giant sandalled feet tap, then stomp out a rhythm — dust jumps, the marble shakes; (b) wide: the whole Gorgon is dancing, arms pumping, snakes bopping, grinning — then panicking; YOU (foreground, back to us) keep sawing at the harp.
  //   Camera: (a) ground level, lens 24, a shake per stomp; (b) low wide behind you, lens 22.
  (S, cam) => { const E = world(S, cam, SIDE); const O = gorgon(S, 'confused'); O.dance = 1; const Y = you(S, 'gleeful', [2, 0, 7], 180); const H = harp62(S); E.harp.visible = false; const nt = symbols62(S, 'note', GOLD, 14), n2 = symbols62(S, 'note', GOLD, 10); const du = [0, 1, 2, 3, 4, 5, 6, 7].map(() => dust44(S, 12)); E.key(6, 5, 12, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.4]); E.update(t); O.U(t, DANCE(t, k === 0 ? 0.55 : 1), k === 0 ? { rUp: -50, lUp: -50 } : {}); face(O, t, [[0, 'confused'], [d * 0.4, 'gleeful'], [d * 0.78, 'frazzled']]); gkey(E, O);
      du.forEach((f, i) => { const ts = (i + 0.5) * Math.PI / 8; f(t, [i % 2 ? 2.5 : -2.5, 0.4, -23.5], ts, 5, 0.7); if (k === 0) shake(cam, t, ts, 0.5, 0.25); });
      Y.pose(ps(idle(t), STRUM(t, 1.1))); inHand(H, Y, -1.0, 'L'); H.rotation.y = Math.PI; H.userData.glow(1); const hp_ = pinky(Y, 'L'); nt(t, [hp_.x, hp_.y + 0.6, hp_.z - 0.5], 1, { r: 2.4, h: 6, speed: 0.7, size: 1.0 }); n2(t + 2, [0, 6, -18], k, { r: 9, h: 14, speed: 0.5, size: 3 });
      if (k === 0) C(cam, q, [5, 1.2, 5], [4.4, 1.4, 3.5], [0, 4.6, -25], [0, 5, -25], 24); else C(cam, q, [7.4, 2.6, 19.5], [6.6, 2.9, 18], [0.6, 10, -16], [0.6, 11, -18], 22); }; },
  // 33 — You play faster. She dances right off the pier.
  //   Blocking: (a) close: YOU strum like a maniac, grinning, notes pouring out; (b) from the quay: the Gorgon jigs backwards down the wooden pier, arms and snakes flailing, runs out of pier — and drops. A column of spray.
  //   Camera: (a) front close-up, lens 34; (b) wide along the pier, lens 22, shake on the splash.
  (S, cam) => { const E = world(S, cam, SIDE); const O = gorgon(S, 'frazzled', [25.5, 0, -42], 200); O.dance = 1; const Y = you(S, 'maniac', PL, 180); const H = harp62(S); E.harp.visible = false; const nt = symbols62(S, 'note', GOLD, 14); const spl = splash62(S, 60), bu = burst44(S, 60, 0xdff2ff); E.key(-5, 4, -4, 1.4); E.key(12, 14, -44, 2.4, 3, 0xffe8d8, 90);
    return (t, d) => { const [k, q] = seg(t, d, [0.36]); E.update(t); const a = d * 0.36, off = d * 0.8; Y.pose(ps(idle(t), STRUM(t, 1.8), { bob: Math.abs(Math.sin(t * 12)) * 0.08 })); face(Y, t, [[0, 'maniac'], [a * 0.6, 'gleeful']]); inHand(H, Y, -1.0, 'L'); H.rotation.y = Math.PI; H.userData.glow(1);
      const hp_ = pinky(Y, 'L'); nt(t, [hp_.x, hp_.y + 0.6, hp_.z - 0.5], 1, { r: 2.6, h: 6, speed: 1.1, size: 1.0 });
      const z = lerp(-44, -88, ramp(t, a, off)) - Math.max(0, t - off) * 14; const fall = Math.max(0, t - off); place(O, 25.5, -fall * fall * 46, z, 200 + Math.sin(t * 8) * 10); O.U(t, DANCE(t * 1.3, 1)); face(O, t, [[0, 'frazzled'], [off - 0.05, 'bigmouth']]);
      spl(t, [25.5, -1.5, -93], off + 0.28, { r: 16, h: 32, life: 1.5 }); bu(t, [25.5, 0, -93], off + 0.28, { speed: 30, size: 1.6, life: 1.2, up: 1.4 });
      if (k === 0) faceCam(cam, q, hd(Y), 180, { dist: 6.8, lens: 34, side: 0.9, push: 0.8, look: -0.6, up: -0.2 }); else { C(cam, q, [4, 3.6, -31.5], [5, 4, -32], [25.5, 10, -62], [25.5, 8, -80], 22); shake(cam, t, off + 0.28, 2, 0.7); } }; },
  // 34 — Now she wants lessons, every Tuesday.
  //   Blocking: the Gorgon, soaked, leans on the quay from the water like a kid at a pool edge, chin up, eyes huge, hand in the air; YOU (back to us, harp under your arm) wag a finger like a music teacher beside a little sign: HARP LESSONS · TUESDAYS.
  //   Camera: over your shoulder, lens 26, push.
  (S, cam) => { const E = world(S, cam, FRONT); const O = gorgon(S, 'puppyeyes', [0, -15, -43.5]); O.dance = 0.5; const Y = you(S, 'smug', [0.5, 0, -24], 180); const H = harp62(S); E.harp.visible = false; const nt = symbols62(S, 'note', GOLD, 8);
    const sg = new THREE.Group(); sg.position.set(3.6, 0, -31); sg.rotation.y = 0.2; const pm = new THREE.MeshStandardMaterial({ color: 0x8a5a30 }); const post = new THREE.Mesh(new THREE.BoxGeometry(0.3, 4, 0.3), pm); post.position.y = 2; sg.add(post); const bd = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.2, 0.16), [pm, pm, pm, pm, new THREE.MeshStandardMaterial({ map: signT('HARP LESSONS', 'TUESDAYS') }), pm]); bd.position.set(0, 4.4, 0.1); sg.add(bd); S.add(sg);
    return (t, d) => { E.update(t); O.U(t, { rFwd: 76, lFwd: 20, lUp: 150 + Math.sin(t * 9) * 12, nod: -8, tilt: Math.sin(t * 2) * 6 }); face(O, t, [[0, 'puppyeyes'], [d * 0.6, 'gleeful']]); gkey(E, O, 3);
      Y.pose(ps(idle(t), { lFwd: 74, lUp: -6, rFwd: 110 + Math.sin(t * 8) * 14, rUp: -6 }, talk(t))); inHand(H, Y, -1.0, 'L'); H.rotation.y = Math.PI; nt(t, [0.5, 5, -25], 0.8, { r: 2.4, h: 5, speed: 0.4, size: 0.9 });
      C(cam, t / d, [5.6, 4.0, -13.6], [5.0, 4.2, -15], [0, 6.6, -38], [0, 7, -38], 26); }; },
  // 35 — You are Maestro. Music powers, unlocked!
  //   Blocking: hero low angle: YOU in a yellow laurel wreath, harp on your arm; one flourish across the strings and golden notes spiral up around you; Niko dances behind — he can't stop either.
  //   Camera: low front, lens 22, slow push.
  (S, cam) => { const E = world(S, cam, FRONT); E.harp.visible = false; const Y = you(S, 'smug', UA, 0, { wreath: 0xffd23a }); const H = harp62(S); const K = niko(S, 'gleeful', [-2.6, 0, 5.6], 14); const nt = symbols62(S, 'note', GOLD, 16); const au = aura44(S, 70, GOLD); E.key(5, 4, 17, 1.0);
    return (t, d) => { E.update(t); const y2 = d * 0.34; Y.pose(ps(idle(t), { lFwd: 74, lUp: -6 }, hp([[0, { rFwd: 60, rUp: -30 }], [y2, { rFwd: 60, rUp: -30 }], [y2 + 0.25, { rFwd: 130, rUp: 30, tilt: -6 }]], t))); face(Y, t, [[0, 'smug'], [y2, 'cheese'], [d * 0.8, 'wink']]); inHand(H, Y, -1.0, 'L'); H.rotation.y = 0; H.userData.glow(0.4 + sm(t, y2, y2 + 0.3) * 0.6);
      nt(t, [UA[0], 1.5, UA[2]], sm(t, y2 - 0.2, y2 + 0.4), { r: 3, h: 8, speed: 0.5, size: 1.0 }); const dn = DANCE(t, 0.8); K.pose(ps(idle(t, 1, 3), dn)); K.root.position.y = Math.abs(Math.sin(t * 8)) * 0.25; au(t, [UA[0], 1.2, UA[2]], 1, 2.4, 6, 0.4); unlockCam(cam, t / d, UA); }; },

  // ===== D · HIDE IN A GIANT JAR → JACKPOT =====
  // 36 — If you picked D, you dive into a giant jar.
  //   Blocking: on the top landing of the east stairs: YOU take the last steps at a sprint and dive head-first into the giant painted jar — legs kicking in the air for a moment, then gone; the jar wobbles. A townswoman runs the other way.
  //   Camera: on the landing, 3/4, lens 26, following the dive.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'terror', [40, 5, -2], 90); const W = town(S, 3, 'terror', [56, 8, 3.2], -90); const du = dust44(S, 10); E.key(44, 12, 6, 1.2);
    return (t, d) => { E.update(t); const j = 0.95, in_ = 1.6; const x = lerp(40, 45.6, sm(t, 0, j)); if (t < j) { place(Y, x, stairY(x) + Math.abs(Math.sin(t * 11)) * 0.15, -2, 90); Y.root.rotation.set(0, 90 * D, 0); Y.pose(flee(t, 1.4)); }
      else { const u = ramp(t, j, in_), v = sm(t, in_, in_ + 0.5); pitch(Y, lerp(45.6, JAR[0], u), lerp(8, 16.6, u) + Math.sin(u * Math.PI) * 1.6 - v * 3.0, -2, 90, 180 * sm(t, j, in_ - 0.1)); Y.pose({ rUp: 150, lUp: 150, rLeg: Math.sin(t * 22) * 40, lLeg: -Math.sin(t * 22) * 40 }); }
      face(Y, t, [[0, 'terror'], [j, 'bigmouth']]); const wb = t > in_ ? Math.sin((t - in_) * 14) * 0.07 * Math.exp(-(t - in_) * 1.5) : 0; E.jar.rotation.set(wb, 0, wb * 0.7);
      place(W, 56 - t * 2.4, 8, 3.2, -90); W.pose(flee(t + 1, 1.3)); du(t, [45.6, 8.2, -2], j, 2.4, 0.6); C(cam, t / d, [37.5, 11.5, 11.5], [38.5, 12.5, 10.5], [45.6, 11.5, -2], [47.4, 13.2, -2], 22); }; },
  // 37 — The jar tips over, and starts to roll.
  //   Blocking: the jar rocks, tips onto its side with the mouth toward us — your face and both arms pop out of it — and starts rolling toward the top step. Camera: on the landing, lens 28, tracking.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'terror', [0, 0, 0], 0); rider(E, Y); E.key(46, 12, 8, 1.4);
    return (t, d) => { E.update(t); const a = 0.55, b = 1.15; const tip = sm(t, a, b), r = Math.max(0, t - b); const x = JAR[0] - r * r * 2.6; const wob = t < a ? Math.sin(t * 16) * 0.09 * (t / a) : 0;
      jarPose(E.jar, x, lerp(11.2, 10.8, tip), lerp(-2, -0.6, tip), tip, (JAR[0] - x) / 2.8); if (t < a) E.jar.rotation.z = wob; Y.pose(ps(INJAR, { rUp: 150 + Math.sin(t * 14) * 16, lUp: 150 - Math.sin(t * 14) * 16 })); face(Y, t, [[0, 'terror'], [b, 'bigmouth']]);
      C(cam, t / d, [43.6, 10.6, 10.5], [42.6, 10.6, 10], [48, 11, -1.5], [46, 10.8, -1], 28); }; },
  // 38 — Down the steps, through the market, faster and faster.
  //   Blocking: (a) side-on: the jar bounces down all eight steps, you spinning in the mouth; (b) tracking: it tears between the market stalls — lemons and tomatoes fly, a townsman leaps clear; (c) low in its path: it thunders straight at us.
  //   Camera: (a) lens 26 from the agora; (b) tracking beside the jar, lens 24; (c) ground level, lens 20, shake.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'dizzy', [0, 0, 0], 0); rider(E, Y); const f1 = toss62(S, 14, [0xe84a2a, 0xf2a030, 0xe8d040], 0.3), f2 = toss62(S, 14, [0x8a3ac0, 0xd04a6a, 0x6aa83a], 0.3); const W = town(S, 5, 'terror', [16, 0, -15], 30); const du = dust44(S, 12), du2 = dust44(S, 12); E.key(30, 8, 8, 1.2); let roll = 0;
    return (t, d) => { const [k, q] = seg(t, d, [0.36, 0.72]); E.update(t); Y.pose(ps(INJAR, { rUp: 150 + Math.sin(t * 18) * 20, lUp: 150 - Math.sin(t * 18) * 20 }));
      const a = d * 0.36, b = d * 0.72; let x, y, z, yaw = 0;
      if (k === 0) { x = lerp(45.5, 29.5, q * q * 0.6 + q * 0.4); const sy = Math.max(0, Math.min(8, (x - 29.4) / 2)); y = sy + 2.8 + Math.abs(Math.sin((x - 30) * Math.PI / 2)) * 0.9; z = -0.6; roll = (48.5 - x) / 2.8; }
      else { const u = k === 1 ? q * 0.62 : 0.62 + q * 0.38; x = lerp(29.5, 4, u); z = lerp(-0.6, -19, u); y = 2.8 + Math.abs(Math.sin(t * 9)) * 0.3; yaw = -35.6 * sm(u, 0, 0.2); roll = 6.6 + u * 11.5; }
      jarPose(E.jar, x, y, z, 1, roll, yaw);
      f1(t, [22, 3, -13], [16, 6, -4], a + 0.25, { arc: 5, spread: 5, life: 0.8 }); f2(t, [12.5, 3, -9], [6, 6, -2], a + 0.7, { arc: 5, spread: 5, life: 0.8 }); du(t, [22, 0.4, -6], a + 0.2, 4, 0.7); du2(t, [13, 0.4, -12.5], a + 0.7, 4, 0.7);
      place(W, 16, Math.sin(sm(t, a + 0.3, a + 0.9) * Math.PI) * 2.4, -15 - sm(t, a + 0.3, a + 0.9) * 2.6, 30); W.pose(ps(idle(t), { rUp: 130, lUp: 130, rLeg: 30, lLeg: -30 })); face(W, t, [[0, 'terror']]);
      if (k === 0) { C(cam, q, [39, 6, 17], [36, 5, 16], [41, 7, -1], [33, 3.6, -1], 26); shake(cam, t, 0.3, 0.6, 0.3); shake(cam, t, 0.75, 0.7, 0.3); shake(cam, t, 1.1, 0.8, 0.3); }
      else if (k === 1) { C(cam, 0, [x - 4, 3.2, z + 13], [x - 4, 3.2, z + 13], [x - 1.5, 3.4, z], [x - 1.5, 3.4, z], 24); rumble(cam, t, 0.6); }
      else { C(cam, q, [0.5, 1.4, -24.5], [0.3, 1.5, -25], [x, 3.2, z], [x, 3.2, z], 20); rumble(cam, t, 0.8 + q); } }; },
  // 39 — It bowls the Gorgon right into the sea.
  //   Blocking: wide from the south-west: the Gorgon, bent over Niko, never sees it — the jar takes both her feet out from under her like a bowling pin; she flips backward, sandals in the air, and vanishes behind the quay in a tower of spray. The jar wobbles on toward the statue. Niko, kite in hand, finally turns round.
  //   Camera: low wide, lens 22; white flash + shake on the strike, shake on the splash.
  (S, cam) => { const E = world(S, cam, SIDE); const O = gorgon(S, 'evil'); const Y = you(S, 'dizzy', [0, 0, 0], 0); rider(E, Y); const Z = kiter(S); const spl = splash62(S, 60), bu = burst44(S, 70, 0xdff2ff), st = burst44(S, 40, GREEN); const fl = flash62(S, 0xffffff);
    return (t, d) => { E.update(t); const h = 0.42; const u = ramp(t, 0, h), v = sm(t, h, d); const x = t < h ? lerp(12, 2.6, u) : lerp(2.6, -9.6, v), z = t < h ? lerp(-13.5, -21, u) : lerp(-21, -15.8, v); jarPose(E.jar, x, 2.8 + Math.abs(Math.sin(t * 9)) * 0.25, z, 1, 14 + t * (t < h ? 9 : 4), t < h ? -35.6 : 20); Y.pose(INJAR);
      const f = sm(t, h, h + 0.8); O.root.position.set(0, Math.sin(f * Math.PI) * 9 - f * f * 12, -26 - f * 20); O.root.rotation.set(0, 0, 0); O.root.rotateX(-f * 2.4); O.hiss(t, 1);
      O.pose(t < h ? ps(GP.loom, { turn: -20, nod: 30 }) : { rUp: 120 + Math.sin(t * 20) * 30, lUp: 120 - Math.sin(t * 20) * 30, rLeg: 50, lLeg: 20 }); face(O, t, [[0, 'evil'], [h, 'bigmouth']]); gkey(E, O);
      const ts = h + 0.72; spl(t, [0, -1.5, -47], ts, { r: 18, h: 36, life: 1.4 }); bu(t, [0, 0, -46], ts, { speed: 30, size: 1.6, life: 1.1, up: 1.4 }); st(t, [2.5, 3, -22], h, { speed: 16, size: 1.2, life: 0.7 });
      Z.U(t, 1, t > h + 0.3 ? ps(idle(t, 1, 2), { rFwd: 132, rUp: 8, turn: 150, lUp: 30 }) : null); face(Z.K, t, [[0, 'gleeful'], [h + 0.3, 'whoa']]);
      C(cam, t / d, [-2.5, 2.8, 16], [-2, 3.2, 14], [0.5, 8.5, -24], [0.5, 8, -27], 22); shake(cam, t, h, 2.2, 0.5); shake(cam, t, ts, 1.8, 0.6); fl(cam, Math.max(0, 1 - Math.abs(t - h - 0.03) / 0.05) * 0.85); }; },
  // 40 — You crawl out, dizzy. A gold crown lands on your head.
  //   Blocking: (a) the jar has stopped against the hero statue's plinth; YOU crawl out of its mouth on hands and knees and sit down hard, eyes spinning — above you the statue's golden laurel crown wobbles from the bump; (b) close: it drops out of the sky and lands square on your head. You blink.
  //   Camera: (a) low wide, the statue above you, lens 26; (b) front close-up, lens 32.
  (S, cam) => { const E = world(S, cam, FRONT); const SIT_ = [-9.6, -1.5, -9.4]; const Y = you(S, 'dizzy', [-10, 0, -13], 0); const cl = symbols62(S, 'spark', GREEN, 10); const st = burst44(S, 30, GOLD); E.key(-6, 4, -3, 1.2); jarPose(E.jar, -10.2, 2.8, -15.8, 1, 0.5, 8);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const a = 1.05, land = d * 0.5 + 0.55; const cr = sm(t, 0, a), up = sm(t, a, a + 0.4);
      if (t < a + 0.4) { pitch(Y, -10 + cr * 0.4, lerp(1.3, SIT_[1], up), lerp(-13.2, SIT_[2], cr), 6, 78 * (1 - up)); Y.pose(up > 0 ? lp({ rFwd: 60, lFwd: 60 }, ps(SIT, { rUp: 20, lUp: 20, rFwd: 20, lFwd: 20 }), up) : { rFwd: 100 + Math.sin(t * 10) * 26, lFwd: 100 - Math.sin(t * 10) * 26, rLeg: 60 + Math.sin(t * 10) * 20, lLeg: 60 - Math.sin(t * 10) * 20, nod: -50 }); }
      else { place(Y, SIT_[0], SIT_[1], SIT_[2], 6); Y.root.rotation.set(0, 6 * D, 0); Y.pose(ps(SIT, { rUp: 20, lUp: 20, rFwd: 20, lFwd: 20, tilt: t < land ? Math.sin(t * 5) * 12 : 0, turn: t < land ? Math.cos(t * 5) * 10 : 0, bob: t > land ? -0.06 * Math.exp(-(t - land) * 8) : 0 })); }
      face(Y, t, [[0, 'dizzy'], [land, 'stunned'], [land + 0.45, 'derp']]);
      const h = [SIT_[0], SIT_[1] + 4.64 + 0.36, SIT_[2]]; const c0 = E.crown0; const drop = d * 0.5 - 0.15, u = ramp(t, drop, land); const wob = t < drop ? Math.sin(t * 14) * 0.25 * sm(t, 0.2, drop) : 0;
      E.crown.position.set(lerp(c0.x, h[0], u), lerp(c0.y, h[1], u * u) + Math.sin(u * Math.PI) * 2.5, lerp(c0.z, h[2], u)); E.crown.rotation.set(wob, u < 1 ? u * 9 : 0.1, wob * 0.6); E.crown.scale.setScalar(lerp(2.1, 1.02, u));
      st(t, h, land, { speed: 7, size: 0.8, life: 0.7 }); cl(t, [SIT_[0], 1, SIT_[2] - 1], sm(t, land, land + 0.4), { r: 3.4, h: 6, speed: 0.5, size: 0.3 });
      if (k === 0) C(cam, q, [-5.2, 1.8, -0.6], [-5.6, 2.1, -1.8], [-10.4, 5.2, -13], [-10.6, 5.8, -13], 26); else C(cam, q, [-8.2, 3.2, 0.8], [-8.4, 3.2, -0.2], [-9.6, 3.5, -9.4], [-9.6, 3.7, -9.4], 32); }; },
  // 41 — Everyone cheers. You still don't know what happened.
  //   Blocking: (a) high and wide: the whole town pours into the agora and bounces around you, arms up — Niko, the priestess, old Dorus (flesh again); out in the harbour two giant violet legs stick out of the water, kicking; (b) close: YOU, sitting where you landed, crown crooked, look left, look right, shrug. Clovers and sparkles drift up.
  //   Camera: (a) crane, lens 22; (b) front close-up, lens 34.
  (S, cam) => { const E = world(S, cam, FRONT); const SIT_ = [-9.6, -1.5, -9.4]; jarPose(E.jar, -10.2, 2.8, -15.8, 1, 0.5, 8); E.crown.position.set(SIT_[0], SIT_[1] + 5.0, SIT_[2]); E.crown.scale.setScalar(1.02); E.crown.rotation.set(0.12, 0.1, 0.16); const Y = you(S, 'confused', SIT_, 6);
    const ring = [[-10, 8], [62, 8], [134, 8], [170, 8], [8, 12.5], [32, 12.5], [56, 12.5], [80, 12.5], [152, 12.5], [176, 12.5]].map(([a, r]) => [SIT_[0] + Math.cos(a * D) * r, SIT_[2] - Math.sin(a * D) * r, a]); const Ws = ring.map(([x, z, a], i) => town(S, i, ['gleeful', 'haha', 'cheese', 'happy'][i % 4], [x, 0, z], a - 90 + 180 + 90));
    const K = niko(S, 'gleeful', [-5.2, 0, -4.4], -60), P = priest(S, 'delighted', [-16.8, 0, -5.9], 60), F = fisher(S, 'haha', [-2.4, 0, -12.9], -70); const O = gorgon(S, 'dizzy', [6, 9, -52]); O.root.rotation.set(Math.PI, 0, 0); const cl = symbols62(S, 'clover', GREEN, 14), sp_ = symbols62(S, 'spark', GOLD, 10); const sw = splash62(S, 20); E.key(-6, 5, -2, 1.3);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); Ws.forEach((w, i) => { const [x, z, a] = ring[i]; const run_ = 1 - sm(t, 0, 0.7 + (i % 3) * 0.1); w.root.position.set(x + Math.cos(a * D) * run_ * 9, Math.abs(Math.sin(t * 7 + i * 1.3)) * 0.6 * (1 - run_), z - Math.sin(a * D) * run_ * 9); w.root.rotation.y = Math.atan2(SIT_[0] - x, SIT_[2] - z); w.pose(ps(run_ > 0.05 ? run(t + i, 1.5, 40) : idle(t, 1, i), { rFwd: 150 + Math.sin(t * 9 + i) * 16, lFwd: 150 + Math.cos(t * 8 + i) * 16 })); });
      K.root.position.y = Math.abs(Math.sin(t * 8)) * 0.5; K.pose(ps(idle(t, 1, 2), { rFwd: 150, lFwd: 150 })); P.pose(ps(idle(t, 1, 4), { rFwd: 96 + Math.sin(t * 15) * 12, lFwd: 96 - Math.sin(t * 15) * 12, rUp: -18, lUp: -18 })); F.root.position.y = Math.abs(Math.sin(t * 6 + 1)) * 0.4; F.pose(ps(idle(t, 1, 5), { rFwd: 150, lFwd: 140 }));
      O.pose({ rLeg: Math.sin(t * 7) * 40, lLeg: -Math.sin(t * 7) * 40 }); sw(t % 1.3, [6, -1.5, -52], 0.05, { r: 6, h: 6, life: 1.2 });
      Y.pose(ps(SIT, k === 0 ? { rUp: 20, lUp: 20, rFwd: 20, lFwd: 20, turn: Math.sin(t * 2.4) * 40 } : hp([[d * 0.5, { rUp: 20, lUp: 20, rFwd: 20, lFwd: 20, turn: -38 }], [d * 0.66, { rUp: 20, lUp: 20, rFwd: 20, lFwd: 20, turn: 38 }], [d * 0.82, { rUp: 44, lUp: 44, rFwd: 50, lFwd: 50, tilt: 10, turn: 0 }]], t))); face(Y, t, [[0, 'confused'], [d * 0.82, 'blank']]);
      cl(t, [SIT_[0], 1, SIT_[2] - 1.5], 1, { r: 4.4, h: 8, speed: 0.4, size: 0.42 }); sp_(t + 2, [SIT_[0], 1, SIT_[2] - 1.5], 1, { r: 4, h: 7, speed: 0.5, size: 0.25 });
      if (k === 0) C(cam, q, [-4, 9, 12], [-5, 11, 10], [-9, 3, -14], [-9, 3.4, -16], 22); else C(cam, q, [-8.4, 3.1, 0.4], [-8.6, 3.1, -0.6], [-9.6, 3.3, -9.4], [-9.6, 3.5, -9.4], 34); }; },
  // 42 — You are Jackpot. Luck powers, unlocked!
  //   Blocking: hero low angle: YOU in a green laurel wreath flip a gold coin off your thumb without looking — it spins up, comes down, and lands back on your thumb, every time; four-leaf clovers drift up; Niko and the priestess clap.
  //   Camera: low front, lens 22, slow push.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'smug', UA, 0, { wreath: 0x3ad26a }); const K = niko(S, 'gleeful', [-2.6, 0, 5.6], 14), P = priest(S, 'delighted', [9.4, 0, 5], -14); const cl = symbols62(S, 'clover', GREEN, 16); const au = aura44(S, 70, GREEN); E.key(5, 4, 17, 1.0);
    const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.07, 20), new THREE.MeshStandardMaterial({ color: 0xf2c030, metalness: 0.9, roughness: 0.2, emissive: 0xffb020, emissiveIntensity: 0.4 })); S.add(coin);
    return (t, d) => { E.update(t); const per = 1.1, u = (t % per) / per; Y.pose(ps(idle(t), { lUp: 34, lFwd: -14, rFwd: 70 + (u < 0.12 ? 26 * Math.sin(u / 0.12 * Math.PI) : 0), rUp: -4, turn: 16, nod: -4 })); face(Y, t, [[0, 'smug'], [d * 0.5, 'cocky'], [d * 0.82, 'wink']]);
      const p = pinky(Y, 'R'); coin.position.set(p.x, p.y + 0.3 + Math.sin(u * Math.PI) * 3.4, p.z + 0.2); coin.rotation.set(u * 25, 0, 0.3);
      K.root.position.y = Math.abs(Math.sin(t * 7)) * 0.35; K.pose(ps(idle(t, 1, 3), { rFwd: 96 + Math.sin(t * 15) * 12, lFwd: 96 - Math.sin(t * 15) * 12, rUp: -18, lUp: -18 })); P.pose(ps(idle(t, 1, 4), { rFwd: 96 + Math.sin(t * 13) * 12, lFwd: 96 - Math.sin(t * 13) * 12, rUp: -18, lUp: -18 }));
      cl(t, [UA[0], 1, UA[2] - 1.2], 1, { r: 4, h: 8, speed: 0.4, size: 0.5 }); au(t, [UA[0], 1.2, UA[2]], 1, 2.4, 6, 0.4); unlockCam(cam, t / d, UA); }; },

  // 43 — So, which demigod did you get?
  //   Blocking: calm golden evening in the agora: YOU, olive basket back on your arm, shrug at us, then point straight at the viewer; Niko waves his kite string behind you, the priestess nods. Camera: high-ish front so you sit low in the frame under the recap list, lens 26.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'happy', [3, 0, 10], 0); const Bk = basket(S); const Z = kiter(S, 'gleeful', [-2.4, 0, 6.6]); const P = priest(S, 'chill', [8.6, 0, 6.6], -12); E.key(3, 7, 18, 1.0);
    return (t, d) => { E.update(t); Y.pose(ps(idle(t), ARM, hp([[0, { rUp: 36, rFwd: 40, tilt: 8 }], [d * 0.45, { rUp: 36, rFwd: 40, tilt: 8 }], [d * 0.62, { rFwd: 92, rUp: -6, tilt: 0 }]], t))); face(Y, t, [[0, 'happy'], [d * 0.6, 'wink']]); carryB(Bk, Y);
      Z.U(t); P.pose(ps(idle(t, 1, 5), { nod: Math.max(0, Math.sin(t * 5)) * 14, rFwd: -16, lFwd: -16 })); C(cam, t / d, [6.5, 10.5, 27], [5, 9.8, 25], [3, 9.0, -2], [3, 9.4, -4], 26); }; },
];
