// Episode 080 — Something Lives in the Deep End — lines 1–14: the hook, the thefts, Ray and Doreen, the stake-out, the drag, the hoard, the eyes.
import * as THREE from 'three';
import { idle, walk, run, D, talk, lookAt, anticipate, sitOn, SIT, crowd33 } from '../../engine/kit.js';
import { LIDO, DEEP, C, CT, ray, doreen, mon, arms, eyeGlow, ripple, splash, bobF, fl, rope, SWIM, GRIP, POOLC, WL, L80, D80, slideAt80, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hw, hn, sml, shake, look, face, hand, hold, hold2, allow, supine, prone, runTo, go, CHEER } from './common.js';

const N = (S, cam, O, o = {}) => LIDO(S, cam, O, { time: 'night', ...o });
const CH = [L80.chair[0], L80.seat - 1.5, L80.chair[1]];            // Ray's root when he sits in the lifeguard chair
const CHH = [CH[0], CH[1] + 4.64, CH[2]];                            // his head there
const onChair = (A) => { place(A, CH[0], CH[1], CH[2], L80.chairRy); };
const FLAM = [3.5, -19];                                             // where the flamingo floats
const under = (B) => { B.pose({ y: -19 }); };                        // the body well under water
const hideAll = (B, t, skip = []) => arms(B, t, 'hide', { skip });

export const SHOTS_A = [
  // 1 — HOOK: It pulled the whole diving board under.
  //   Blocking: night. Ray stands on the tip of the springboard, whistle hand out, wobbling; a huge arm is already arched over the board and bends it — then yanks it, and him, under. Splash.
  //   Camera: low over the water in front of the board, pushing in; shake on the yank (lens 24).
  (S, cam) => { S.userData.hook = true; const E = N(S, cam, [-6, -28]); E.dark(1); const B = mon(S); const A = ray(S, 'terror', [-6, 1.9, -28.6], 10); const sp = splash(S, 40), sp2 = splash(S, 30), rp = ripple(S), eg = eyeGlow(S); const [bx, by, bz] = [E.board.position.x, E.board.position.y, E.board.position.z];
    return (t, d) => { E.update(t); under(B); hideAll(B, t, [3, 4, 5]); const T = d * 0.56, k = sm(t, T, T + 0.22), th = 0.16 + Math.sin(t * 26) * 0.03 * (1 - k) + k * 1.05, sink = sm(t, T + 0.1, T + 0.5) * 9; E.board.rotation.x = th; E.board.position.y = by - sink;
      const tip = [bx, by - sink - 6.4 * Math.sin(th), bz + 6.4 * Math.cos(th)]; B.arm(3, { from: [-11.5, WL - 1, -24], to: [tip[0] + 0.3, tip[1] + 0.5, tip[2] - 1.2], up: 8 - k * 7, side: [0, 0, 3], wig: 0.25, t, r: 1.15 }); const rk = sm(t, T + 0.25, d); for (const [i, x, z] of [[4, -8.6, -26.5], [5, -4.4, -30]]) { if (rk < 0.03) B.hide(i); else { B.arms[i].off = false; B.arm(i, { from: [x, WL - 2, z], to: [x + 1, WL + rk * 11, z + 1.5], up: 1, side: [1.5, 0, 1], wig: 0.8, t, r: 1.05, k: rk }); } } B.update(t);
      const fall = sm(t, T + 0.05, T + 0.45); place(A, -6, by + 0.14 - sink - 5.2 * Math.sin(th) - fall * 3, bz + 5.2 * Math.cos(th), 10); A.root.rotation.x = -fall * 0.9; A.pose(ps(idle(t, 1, 1), { rUp: 96 + Math.sin(t * 17) * 34, lUp: 96 - Math.sin(t * 17) * 34, rLeg: Math.sin(t * 15) * 10, lLeg: -Math.sin(t * 15) * 10, lean: -8 + fall * 20, nod: -10 })); face(A, t, [[0, 'terror'], [T, 'yell']]);
      sp(t, T + 0.3, [-6, WL, -29.5], 2.0); sp2(t, T + 0.42, [-5, WL, -28.5], 1.6); rp(t, T + 0.3, [-6, -28.5], 12, 1.4); eg(0.9, [-12.5 + 0, -31.5], 2.2); E.key(-3.5, 4.5, -21, 1.3, 0, 0xcfe8ff, 26);
      C(cam, t / d, [-2.6, 1.6, -19.2], [-3.0, 1.8, -20.6], [-6.4, 5.0 - k * 1.4, -28.6], [-6.4, 4.8 - k * 1.2, -28.6], 24); shake(cam, t, T, 1.2, 0.5); }; },
  // 2 — Every night, something in the deep end steals one floatie.
  //   Blocking: (a) the pool at night, glowing turquoise under a navy sky; one striped ring drifts on the deep end. (b) close on the ring: two yellow glows open under it, and the tip of an arm rises without a sound behind it.
  //   Camera: (a) low wide from the near deck, the diving tower against the moon (lens 22); (b) at water level, slow push (lens 34).
  (S, cam) => { const E = N(S, cam, [0, -10]); const B = mon(S); const f = fl(S, 'ring'); const eg = eyeGlow(S);
    return (t, d) => { E.update(t); under(B); hideAll(B, t, [0]); const cut = d * 0.5; bobF(f, t, 2 + t * 0.25, -20, t * 0.2); const k = t < cut ? 0 : sm(t, cut + 0.1, d); eg(k * 0.9, [2.4, -22.5], 2.4); B.arm(0, { from: [6.5, WL - 2, -24.5], to: [5.6 - k * 0.8, WL + 0.4 + k * 5.2, -23.6], up: 1 + k * 2, side: [1.5, 0, -1], wig: 0.35, t, r: 0.8, k: Math.max(0.02, k) }); if (k < 0.03) B.hide(0); B.update(t);
      if (t < cut) C(cam, t / cut, [15, 4.2, 27], [13.6, 4.6, 24.5], [0, 5.5, -22], [0, 6, -22], 22); else C(cam, (t - cut) / (d - cut), [7.6, 1.0, -8.6], [7.0, 1.2, -10], [3.4, 2.2, -21], [3.6, 3.0, -21.4], 30); }; },
  // 3 — Monday, a duck ring.
  //   Blocking: the duck ring bobs, beak toward us. An arm tip loops over it from behind — plop — and it is gone; a ring of ripples.
  //   Camera: close and low, a little push (lens 36).
  (S, cam) => { const E = N(S, cam, [0, -18]); const B = mon(S); const f = fl(S, 'duck', 1.15); const sp = splash(S, 22), rp = ripple(S);
    return (t, d) => { E.update(t); under(B); hideAll(B, t, [5]); const T = d * 0.52, k = sm(t, T, T + 0.16); bobF(f, t, -1, -19.5, 0.25, 1, WL + 0.35 - k * 5); f.rotation.x += k * 0.9; B.arm(5, { from: [-2, WL - 3, -24], to: [-1, WL + 1.3 - k * 6, -19.2], up: 4.2 - k * 3, wig: 0.2, t, r: 0.7, k: sm(t, 0, T * 0.8) }); B.update(t); sp(t, T + 0.1, [-1, WL, -19.5], 1.0); rp(t, T + 0.1, [-1, -19.5], 6, 1.1);
      C(cam, t / d, [-4.6, 2.0, -10.6], [-4.2, 1.9, -11.6], [-1, 1.2, -19.5], [-1, 0.8, -19.5], 34); }; },
  // 4 — Tuesday, a unicorn. Wednesday, an entire inflatable pizza.
  //   Blocking: (a) the unicorn is towed backwards across the water by an arm hooked on its tail, a wake behind it, and goes under. (b) the giant pizza slice stands up on its crust like a sinking ship, an arm hugging it, and slides down.
  //   Camera: (a) tracking beside it (lens 30); (b) low, tilting down with it (lens 28).
  (S, cam) => { const E = N(S, cam, [0, -18]); const B = mon(S); const u = fl(S, 'unicorn', 1.2), pz = fl(S, 'pizza', 1.25); const sp = splash(S, 22), rp = ripple(S), rp2 = ripple(S);
    return (t, d) => { E.update(t); under(B); hideAll(B, t, [1, 6]); const cut = d * 0.46;
      if (t < cut) { pz.visible = false; const p = t / cut, x = 7 - p * p * 12, dn = sm(p, 0.72, 1); bobF(u, t, x, -17, 90, 0, WL + 0.35 - dn * 5); u.rotation.z += dn * 0.7; B.arm(1, { from: [x - 9, WL - 2.5, -19], to: [x - 1.9, WL + 0.5 - dn * 5, -17], up: 2.2, wig: 0.2, t, r: 0.7 }); B.hide(6); rp(t, 0.1, [x + 2, -17], 4, 0.8); rp2(t, cut * 0.45, [x + 2, -17], 4, 0.8); sp(t, cut * 0.78, [x, WL, -17], 1.4);
        C(cam, p, [9, 2.0, -6], [1, 1.8, -6], [x + 0.5, 1.6, -17], [x + 0.5, 1.4, -17], 30); }
      else { u.visible = false; pz.visible = true; const p = (t - cut) / (d - cut), up = sm(p, 0, 0.3), dn = sm(p, 0.42, 1); pz.position.set(0, WL + 0.3 + up * 2.2 - dn * 9.5, -20); pz.rotation.set(up * 1.42, 0.2, Math.sin(t * 9) * 0.04 * (1 - dn)); B.arm(6, { from: [3, WL - 2, -23.5], to: [-0.6, WL + 2.2 + up * 3 - dn * 9.5, -20.6], up: 2, side: [2.5, 0, 1], wig: 0.2, t, r: 0.8 }); B.hide(1); sp(t, cut + (d - cut) * 0.75, [0, WL, -20], 2); rp(t, cut + (d - cut) * 0.45, [0, -20], 8, 1.3);
        C(cam, p, [-3.4, 1.4, -6.6], [-2.8, 1.5, -7.8], [0, 3.6, -21], [0, 1.8, -21], 28); }
      B.update(t); }; },
  // 5 — I'm Ray, the night lifeguard, and my boss thinks it's me.
  //   Blocking: golden hour. (a) Ray in his high chair waves as the day's last swimmers walk out to the gate, long shadows stretching back toward us, the sun low over the fence. (b) in front of the office: Doreen jabs her pen at the FLOATIES pegs — one flamingo left — then at Ray; he shrugs. The SWIM LESSONS poster is on the door between them.
  //   Camera: (a) high behind the chair toward the gate and the sun (lens 22); (b) two-shot, slow push (lens 26).
  (S, cam) => { const E = LIDO(S, cam, [6, 16], { time: 'golden', flamingo: true }); const A = ray(S, 'happy', CH, L80.chairRy); const Dn = doreen(S, 'stern', [-18.4, 0, 9], -62); const cr = crowd33(S, 16, { seed: 8 });
    const pts = [...Array(16)].map((_, i) => [-2 + (i % 6) * 3.4 + ((i * 7) % 3) * 0.6, 10 + Math.floor(i / 6) * 4.6 + ((i * 5) % 4) * 0.7]);
    return (t, d) => { E.update(t); const cut = d * 0.5; cr.update(t, (i) => { if (t >= cut) return null; const [x, z] = pts[i]; const zz = z + t * 3.2, xx = x * Math.max(0.25, 1 - Math.max(0, zz - 16) / 16); return { x: xx, y: 0, z: zz, ry: Math.atan2(-xx * 0.1, 1), arms: i % 5 === 0 ? 150 : Math.sin(t * 7 + i) * 28, bob: Math.abs(Math.sin(t * 7 + i)) * 0.12, s: 0.86 + (i % 4) * 0.06 }; });
      if (t < cut) { onChair(A); A.pose(ps(idle(t, 1, 1), SIT, { rUp: 138 + Math.sin(t * 8) * 16, rFwd: 10, lFwd: 20, turn: 24 })); Dn.root.visible = false; Dn.clip.visible = false; E.key(12, 9, 0, 1.4, 0, 0xffd8a0, 30); C(cam, t / cut, [12.5, 3.0, -15], [12, 3.2, -13.5], [10, 5.2, 26], [10, 5.4, 26], 22); }
      else { const u = t - cut, L = d - cut; Dn.root.visible = true; Dn.clip.visible = true; place(A, -24.8, 0, 9, 64); const jab = hn([[L * 0.1, 0], [L * 0.3, 1], [L * 0.5, 1], [L * 0.62, 0]], u), jab2 = hn([[L * 0.6, 0], [L * 0.75, 1]], u); Dn.pose(ps(idle(t, 1, 2), { rFwd: 30 + 60 * Math.max(jab, jab2), rUp: jab * 34 - jab2 * 10, turn: jab * 62 * (1 - jab2), nod: 4 })); Dn.U('L'); face(Dn, t, [[0, 'stern'], [cut + L * 0.6, 'suspicious']]);
        const sh = hn([[L * 0.68, 0], [L * 0.86, 1]], u); A.pose(ps(idle(t, 1, 1), { rUp: sh * 34, lUp: sh * 34, rFwd: sh * 30, lFwd: sh * 30, bob: sh * 0.12, turn: (1 - sh) * 30 * sm(u, L * 0.1, L * 0.3), tilt: sh * 6 })); face(A, t, [[0, 'eyebrow'], [cut + L * 0.62, 'nervous']]);
        E.key(-21.5, 6, 17, 1.3, 0, 0xffe0b8, 26); C(cam, u / L, [-19.6, 4.7, 24.2], [-20.1, 4.6, 22.4], [-21.0, 4.3, 6], [-21.0, 4.3, 6], 26); } }; },
  // 6 — "One more missing floatie, Ray, and you're fired."
  //   Blocking: (a) Doreen close, pen hand jabbing on "one" and "fired", eyebrows down. (b) Ray swallows; behind his shoulder the poster on the office door.
  //   Camera: (a) 3/4 close-up, slow push (lens 36); (b) close on Ray (lens 34).
  (S, cam) => { const E = LIDO(S, cam, [-20, 10], { time: 'golden', flamingo: true }); const A = ray(S, 'nervous', [-24.8, 0, 9], 64); const Dn = doreen(S, 'stern', [-18.4, 0, 9], -62);
    return (t, d) => { E.update(t); const cut = d * 0.66; const j = hn([[0.1, 0], [0.3, 1], [0.6, 0.3], [cut - 0.5, 0.3], [cut - 0.3, 1]], t); Dn.pose(ps(idle(t, 1, 2), talk(t), { rFwd: 60 + j * 34, rUp: -8, lean: 4 + j * 6, nod: 4 })); Dn.U('L'); face(Dn, t, [[0, 'stern'], [cut - 0.45, 'scold']]);
      const gl = hn([[cut + 0.15, 0], [cut + 0.35, 1], [cut + 0.6, 0]], t); A.pose(ps(idle(t, 1, 1), { bob: -gl * 0.1, nod: gl * 8, rUp: 4, lUp: 4, lean: -3 })); face(A, t, [[0, 'nervous'], [cut + 0.4, 'worried']]); E.key(-21.5, 6, 16, 1.3, 0, 0xffe0b8, 26);
      if (t < cut) faceCam(cam, t / cut, hd(Dn), -62, { dist: 6.6, lens: 36, side: 1.6, up: 0.1 }); else C(cam, (t - cut) / (d - cut), [-21.2, 4.9, 15.8], [-21.6, 4.85, 15], [-24.0, 4.5, 9], [-24.0, 4.5, 9], 34); }; },
  // 7 — So tonight, I tied a rope to our last flamingo, and waited.
  //   Blocking: dusk. (a) Ray kneels at the edge of the deep end and knots a rope round the flamingo's neck, tugs it tight, pats its head. (b) the flamingo drifts out over the deep end, pink against the dark water; the rope runs back to Ray, a small figure paying it out under the diving tower and the last of the sunset.
  //   Camera: (a) close from over the water (lens 32); (b) low wide toward the sunset, slow crane up (lens 22).
  (S, cam) => { const E = LIDO(S, cam, [8, -14], { time: 'dusk' }); const A = ray(S, 'determined', [14.4, 0, -16], -90); const f = fl(S, 'flamingo', 1.1); const rp = rope(S);
    return (t, d) => { E.update(t); const cut = d * 0.42;
      if (t < cut) { const tug = hn([[cut * 0.45, 0], [cut * 0.6, 1], [cut * 0.75, 0]], t), pat = sm(t, cut * 0.78, cut * 0.9); place(A, 14.4, -1.15, -16, -90); A.pose(ps(idle(t, 1, 1), { rLeg: 86, lLeg: -6, lean: 26, rFwd: 62 - tug * 16 + Math.sin(t * 14) * 6 * (1 - tug), lFwd: 60 - tug * 14 - Math.sin(t * 14) * 6 * (1 - tug) + pat * 30, rUp: -10, lUp: -10, nod: 14 })); face(A, t, [[0, 'determined'], [cut * 0.8, 'smug']]);
        f.position.set(11.6, 0.95, -16); f.rotation.set(0, -Math.PI / 2 + 0.2, Math.sin(t * 10) * 0.03 + tug * 0.08); rp([hand(A, 'R'), [11.9, 2.9, -16.2], [12.0, 2.7, -15.6], hand(A, 'L')], 0.08); E.key(8, 4, -12, 1.0, 0, 0xffc8a0, 20);
        C(cam, t / cut, [6.6, 3.4, -10.2], [7.2, 3.2, -11], [12.9, 2.5, -16], [12.9, 2.4, -16], 28); }
      else { const p = (t - cut) / (d - cut); place(A, 14.4 + p * 1.2, 0, -12 + p * 5, -120); A.pose(ps(walk(t, 0.5, 20), { rFwd: 56, lFwd: 40, lean: -4 })); face(A, t, [[0, 'suspicious']]); const fx = lerp(9, FLAM[0], sm(p, 0, 0.9)), fz = lerp(-17, FLAM[1], sm(p, 0, 0.9)); bobF(f, t, fx, fz, -1.2 + p * 0.5); rp([hand(A, 'R'), [fx + 0.9, WL + 1.5, fz + 0.9]], 0.08, 1.4);
        C(cam, p, [25, 2.2, -1], [24, 3.2, -2.5], [4, 6.5, -26], [3, 7.5, -26], 22); } }; },
  // 8 — At midnight, the water went flat.
  //   Blocking: night. (a) Ray in the chair, rope looped round his wrist, chin sinking onto his chest… his eyes snap open. (b) the pool: every ripple dies at once; the flamingo stops bobbing; the moon lies in the water like a plate.
  //   Camera: (a) close 3/4 (lens 34); (b) low over the water, slow push (lens 26).
  (S, cam) => { const E = N(S, cam, [10, -4]); const A = ray(S, 'drowsy', CH, L80.chairRy); const f = fl(S, 'flamingo', 1.1); const rp = rope(S);
    return (t, d) => { E.update(t); const cut = d * 0.46; onChair(A); const nodK = t < cut * 0.72 ? 0.5 + 0.5 * Math.sin(t * 3.4) : 0; A.pose(ps(idle(t, 0.6, 1), SIT, { nod: 22 * nodK, rFwd: 34, lFwd: 20, tilt: 5 * nodK })); face(A, t, [[0, 'drowsy'], [cut * 0.72, 'stunned'], [cut * 0.9, 'suspicious']]); const fk = t < cut ? 0 : sm(t, cut, cut + (d - cut) * 0.55); E.flat(fk); bobF(f, t * (1 - fk) + 3 * fk, FLAM[0], FLAM[1], -0.7); f.rotation.x *= (1 - fk); f.rotation.z *= (1 - fk); rp([hand(A, 'R'), [13, 0.6, -6], [FLAM[0] + 0.9, WL + 1.5, FLAM[1] + 0.9]], 0.08); E.key(12, 9.5, 11, 0.65, 0, 0xcfe0ff, 24);
      if (t < cut) C(cam, t / cut, [11.4, 9.6, 11.6], [11.9, 9.5, 11], CHH, CHH, 34); else C(cam, (t - cut) / (d - cut), [7.5, 1.3, 7], [7, 1.5, 4.5], [3.5, 0.4, -19], [3.5, 0.8, -19], 26); }; },
  // 9 — Then the deep end went dark.
  //   Blocking: the whole pool from high up: the far half of the glowing water goes black, as if somebody pulled a plug on the light; the lamp at the deep end flickers and dies. Ray is a speck in his chair.
  //   Camera: high wide, slow push (lens 22).
  (S, cam) => { const E = N(S, cam, [4, -8]); const A = ray(S, 'stunned', CH, L80.chairRy); const f = fl(S, 'flamingo', 1.1);
    return (t, d) => { E.update(t); E.flat(1); onChair(A); A.pose(ps(idle(t, 1, 1), SIT, { rFwd: 34, lFwd: 20, lean: 10 * sm(t, d * 0.3, d * 0.6) })); const k = sm(t, d * 0.2, d * 0.62); E.dark(k); E.lamps(k < 0.3 ? 1 : k < 0.9 ? (Math.sin(t * 60) > 0 ? 0.9 : 0.15) : 0.25); f.position.set(FLAM[0], WL + 0.35, FLAM[1]); f.rotation.y = -0.7;
      C(cam, t / d, [5, 27, 33], [4, 25, 30], [1, 0, -13], [1, 0, -14], 22); }; },
  // 10 — One long arm slid out, and gently took the flamingo.
  //   Blocking: (a) black water. Behind the flamingo an arm rises and rises, dripping, three times the height of the chair. (b) its tip comes down, strokes the flamingo's head once, curls round its neck like somebody picking a flower, and draws it under without a ripple.
  //   Camera: (a) low at the surface, tilting up with the arm (lens 24); (b) close (lens 36).
  (S, cam) => { const E = N(S, cam, [3, -18]); E.dark(1); E.flat(0.8); const B = mon(S); const f = fl(S, 'flamingo', 1.1); const rp = rope(S), rg = ripple(S);
    return (t, d) => { E.update(t); E.lamps(0.25); under(B); hideAll(B, t, [0]); const cut = d * 0.5;
      if (t < cut) { const k = sm(t, 0, cut * 0.9); f.position.set(FLAM[0], WL + 0.35, FLAM[1]); f.rotation.set(0, -0.7, 0); B.arm(0, { from: [6, WL - 2, -27], to: [5.2, WL + 1 + k * 15, -24.5 + k * 1.2], up: 1, side: [2.4 * k, 0, -2 * k], wig: 0.45, t, r: 1.05, k: Math.max(0.03, k) }); rg(t, 0.05, [6, -27], 5, 1.5);
        C(cam, t / cut, [8.6, 0.9, -9.5], [8.2, 1.0, -10.5], [4.4, 2.5, -21], [4.6, 2.5 + k * 7, -22], 24); }
      else { const p = (t - cut) / (d - cut), pat = hn([[0.08, 0], [0.22, 1], [0.34, 0.2]], p), grab = sm(p, 0.36, 0.52), dn = sm(p, 0.62, 1); const fy = WL + 0.35 - dn * 5.5; f.position.set(FLAM[0], fy, FLAM[1]); f.rotation.set(0, -0.7, dn * 0.25); const hdF = [FLAM[0] + 1.75, fy + 2.75, FLAM[1] + 2.15];
        B.arm(0, { from: [6, WL - 2, -27], to: [hdF[0] + 0.2 - grab * 0.9, hdF[1] + 1.6 - pat * 0.9 - grab * 1.6, hdF[2] - 0.3 - grab * 0.7], up: 6.5 - dn * 3, side: [1.6, 0, 0], wig: 0.22, t, r: 1.05 }); if (dn > 0.3) rg(t, cut + (d - cut) * 0.75, [FLAM[0], FLAM[1]], 5, 1.2);
        C(cam, p, [-2.2, 3.2, -10], [-1.6, 3.0, -11], [4.6, 2.8, -18], [4.6, 2.0 - dn * 0.8, -18], 30); }
      rp([[14, 0.5, -8], [FLAM[0] + 0.9, f.position.y + 1.2, FLAM[1] + 0.9]], 0.08, t < cut ? 0.9 : 0.3); B.update(t); }; },
  // 11 — I grabbed the rope. Mistake.
  //   Blocking: Ray in the chair grabs the running rope in both fists, jaw set. It goes tight. One frame of understanding — and he leaves the chair like a cork.
  //   Camera: close 3/4 from the front; a whip after him as he goes (lens 32).
  (S, cam) => { const E = N(S, cam, [14, 2]); E.dark(1); const A = ray(S, 'determined', CH, L80.chairRy); const rp = rope(S);
    return (t, d) => { E.update(t); E.lamps(0.25); const T = d * 0.62, g = hn([[0.05, 0], [0.3, 1]], t), y = sm(t, T, d); const fx = Math.sin(L80.chairRy * D), fz = Math.cos(L80.chairRy * D); place(A, CH[0] + fx * y * 13 - y * 6, CH[1] + Math.sin(y * 2.6) * 1.6 - y * 2.2, CH[2] + fz * y * 4 - y * 6, L80.chairRy - y * 40); A.root.rotation.x = y * 1.1;
      A.pose(ps(idle(t, 1, 1), y > 0 ? { rLeg: -20, lLeg: 10 } : SIT, anticipate(t, T), { rFwd: 30 + g * 58, lFwd: 20 + g * 66, rUp: -10 * g, lUp: -12 * g, lean: 8 * g + sm(t, T - 0.35, T) * 16, nod: -6 })); face(A, t, [[0, 'determined'], [T - 0.32, 'stunned'], [T, 'terror']]); const h = hand(A, 'R'); rp([h, [h[0] - 4, h[1] - 2 + (t < T - 0.3 ? 1.4 : 0), h[2] - 5], [8, 0.4, -12]], 0.08); E.key(12, 9.5, 11, 0.7, 0, 0xcfe0ff, 24);
      const hh = hd(A); C(cam, t / d, [11.5, 9.4, 11.8], [11.8, 9.2 - y * 3, 11.2], [lerp(CHH[0], hh[0], 0.8), lerp(CHH[1], hh[1], 0.8), lerp(CHH[2], hh[2], 0.8)], [lerp(CHH[0], hh[0], 0.8), lerp(CHH[1], hh[1], 0.8), lerp(CHH[2], hh[2], 0.8)], 32); }; },
  // 12 — It dragged me across the deck, down the slide, and into the pool.
  //   Blocking: (a) Ray on his belly, towed across the paving at speed by the rope, one hand holding his cap. (b) he comes down the yellow-and-blue slide on his back, feet first, round both bends. (c) the lip of the slide — and a tall white splash in the shallow end.
  //   Camera: (a) tracking beside him, low (lens 26); (b) from the pool looking up the chute (lens 24); (c) wide across the water (lens 22).
  (S, cam) => { const E = N(S, cam, [-8, 4]); E.dark(1); const A = ray(S, 'yell', [10, 0, 17], -90); const rp = rope(S); const sp = splash(S, 44), sp2 = splash(S, 30), rg = ripple(S);
    return (t, d) => { E.update(t); E.lamps(0.25); const c1 = d * 0.34, c2 = d * 0.7;
      if (t < c1) { const p = t / c1, x = 12 - p * 30; place(A, x, 0.75, 17, -90); A.root.rotation.order = 'YXZ'; A.root.rotation.x = 86 * D; A.pose({ rUp: 165, lUp: 20, lFwd: 150, rLeg: Math.sin(t * 20) * 12, lLeg: -Math.sin(t * 20) * 12, nod: -40 }); face(A, t, [[0, 'yell']]); const h = hand(A, 'R'); rp([h, [x - 14, 0.5, 13], [x - 20, 1, 2]], 0.08); E.key(x, 4, 24, 0.7, 0, 0xcfe0ff, 26);
        C(cam, p, [x + 1.5, 1.5, 26], [x - 1.5, 1.5, 26], [x - 1, 1.6, 17], [x - 2.5, 1.6, 17], 26); }
      else if (t < c2) { const p = (t - c1) / (c2 - c1), u = 0.02 + p * 0.98, q = slideAt80(u), q2 = slideAt80(Math.min(1, u + 0.04)); const ry = Math.atan2(q2[0] - q[0], q2[2] - q[2]) / D; place(A, q[0], q[1] + 0.9, q[2], ry); A.root.rotation.order = 'YXZ'; A.root.rotation.x = -50 * D; A.pose({ rUp: 150 + Math.sin(t * 22) * 10, lUp: 150 - Math.sin(t * 22) * 10, rLeg: 30, lLeg: 22, nod: 20 }); face(A, t, [[0, 'terror']]); rp([hand(A, 'R'), [q2[0] + 3, q2[1] - 1, q2[2]], [-8, 0, -19]], 0.08); E.key(-12, 9, -10, 1.2, 0, 0xcfe0ff, 34);
        C(cam, p, [-9, 10.5, -6.5], [-8.5, 9.5, -7.5], [-21, 7.6, -19.5], [-16, 3.6, -19.5], 24); }
      else { const p = (t - c2) / (d - c2), T = c2 + 0.12; const q = slideAt80(1); const fall = sm(p, 0, 0.25); place(A, q[0] + fall * 4.5, q[1] + 0.3 - fall * 6, q[2] + fall * 0.6, 90); A.root.rotation.x = -62 * D; A.pose({ rUp: 150, lUp: 150, rLeg: 30, lLeg: 22 }); rp([[q[0] + fall * 4.5, WL - 1, q[2]], [0, WL - 0.5, -24]], 0.08); sp(t, T, [-8.5, WL, -17.4], 3.4); sp2(t, T + 0.1, [-7.5, WL, -17.8], 2.4); rg(t, T, [-8.5, -17.4], 13, 1.5);
        C(cam, p, [4.5, 2.6, -5], [3.8, 2.9, -6], [-8, 2.6, -17.4], [-8, 3.6, -17.4], 22); shake(cam, t, T, 0.6, 0.4); } }; },
  // 13 — Down there, I saw them. Every floatie we ever lost.
  //   Blocking: under water. (a) Ray tumbles down through his own bubbles, eyes screwed shut — and opens them. (b) over his shoulder: a mountain of ducks, rings, unicorns and doughnuts on the tiles, in shafts of blue light.
  //   Camera: (a) close, drifting down with him (lens 30); (b) rising pull-back behind him (lens 22).
  (S, cam) => { const E = DEEP(S, cam); S.userData.creep = -1; const A = ray(S, 'wince', [1, 9, 4], 20);
    return (t, d) => { E.update(t); const cut = d * 0.4;
      if (t < cut) { const p = t / cut; place(A, 1 - p * 0.6, 11.5 - p * 5.5, 4, 20 + p * 50); A.root.rotation.z = (1 - sm(p, 0, 0.8)) * 1.2; A.pose({ rUp: 110 + Math.sin(t * 7) * 30, lUp: 120 - Math.sin(t * 7) * 30, rLeg: Math.sin(t * 6) * 26, lLeg: -Math.sin(t * 6) * 26, rLegOut: 12, lLegOut: 12 }); face(A, t, [[0, 'wince'], [cut * 0.7, 'stunned']]); E.key(2, 9, 9, 0.5, 0, 0xdff6ff, 20); const h = hw(A); C(cam, p, [2.4, h[1] + 0.6, 9.6], [2.2, h[1] + 0.3, 9.4], h, h, 30); }
      else { const p = (t - cut) / (d - cut); place(A, 6.6, 3.0 + Math.sin(t * 2) * 0.25, 2.2, 212); A.root.rotation.z = 0; A.pose({ rUp: 62 + Math.sin(t * 3) * 14, lUp: 62 - Math.sin(t * 3) * 14, rLeg: Math.sin(t * 4) * 18, lLeg: -Math.sin(t * 4) * 18, nod: 6 }); face(A, t, [[0, 'stunned']]); E.key(-3, 9, -4, 0.9, 0, 0xdff6ff, 30);
        C(cam, p, [7.4, 5.6, 8.6], [8.0, 7.8, 9.8], [-1.5, 3.2, -10], [-1.5, 3.0, -10], 22); } }; },
  // 14 — And two yellow eyes, each bigger than me.
  //   Blocking: (a) behind the hoard the dark is not empty: two lids slide open, yellow, as tall as he is. Ray hangs in the water in front of them, very small. (b) his face: cheeks full of air, eyes like plates; one eye fills the frame behind him and its pupil swings onto him.
  //   Camera: (a) low wide past Ray (lens 22); (b) close on Ray, the eye behind (lens 30).
  (S, cam) => { const E = DEEP(S, cam); const B = mon(S); const A = ray(S, 'stunned', [0.5, 3, 2], 180);
    return (t, d) => { E.update(t); const cut = d * 0.52;
      if (t < cut) { const k = sm(t, cut * 0.15, cut * 0.6); B.at(D80.lair[0], -2.5, D80.lair[1], -8); B.pose({ lid: 1.04 - k * 0.98, look: [-0.3, -0.5], brow: 0.2 }); arms(B, t, 'low', { out: 7 }); place(A, 0.8, 3 + Math.sin(t * 2) * 0.2, 1.5, 172); A.pose({ rUp: 62 + Math.sin(t * 3) * 14, lUp: 62 - Math.sin(t * 3) * 14, rLeg: Math.sin(t * 4) * 18, lLeg: -Math.sin(t * 4) * 18 }); E.key(3, 9, -6, 0.35 + k * 0.4, 0, 0xffe8a0, 26);
        C(cam, t / cut, [-1.4, 2.4, 9.8], [-1.0, 2.6, 9.2], [3.2, 6.4, -12], [3.4, 6.9, -12], 22); }
      else { const p = (t - cut) / (d - cut); B.at(-2.3, -4.6, -6.5, 6); B.pose({ lid: 0.06, look: [sm(p, 0.25, 0.5) * -0.5, sm(p, 0.25, 0.5) * 0.25], brow: 0.1 }); arms(B, t, 'low', { out: 7 }); place(A, 0.6, 1.3 + Math.sin(t * 2) * 0.12, 3.2, 8); A.pose({ rUp: 50 + Math.sin(t * 3) * 10, lUp: 50 - Math.sin(t * 3) * 10, rLeg: Math.sin(t * 4) * 14, lLeg: -Math.sin(t * 4) * 14, turn: sm(p, 0.45, 0.6) * -30, nod: -4 }); face(A, t, [[0, 'ooh'], [cut + (d - cut) * 0.55, 'terror']]); E.key(1.5, 7, 8.5, 0.55, 0, 0xdff6ff, 16);
        const h = hd(A); C(cam, p, [1.4, h[1] + 0.3, 9.7], [1.2, h[1] + 0.2, 9.2], [h[0] + 0.1, h[1] - 0.2, h[2]], [h[0] + 0.1, h[1] - 0.2, h[2]], 30); }
      B.update(t); }; },
];
