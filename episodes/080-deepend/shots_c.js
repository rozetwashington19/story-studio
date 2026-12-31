// Episode 080 — Something Lives in the Deep End — lines 30–42: sunrise, letting go, floating, Doreen, the pizza, full price, Bubbles, twelve more.
import * as THREE from 'three';
import { idle, walk, run, D, talk, lookAt, anticipate, sitOn, SIT, coin52, label55 } from '../../engine/kit.js';
import { LIDO, C, CT, ray, doreen, kid, mon, arms, mini, miniU, ripple, splash, bobF, fl, GRIP, POOLC, WL, L80, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hw, hn, sml, shake, look, face, hand, hold, hold2, allow, runTo, go, CHEER } from './common.js';

const DAWN = (S, cam, O, o = {}) => { const E = LIDO(S, cam, O, { time: 'dawn', ...o }); E.level(0.35); return E; };
const NIGHT = (S, cam, O, o = {}) => { const E = LIDO(S, cam, O, { time: 'night', ...o }); E.gate(1); return E; };
const DOR = [0, 0, 25];                                              // where Doreen stops, just inside the gate
const RAY2 = [3, 0, 12];
const up = (B, t, rise, p = {}) => { B.pose({ y: rise + Math.sin(t * 1.4) * 0.15, ...p }); };
const happy = { smile: 0.9, brow: -0.4, blush: 0.6 };
// the car-park queue: twelve little monsters in two rows, facing the gate
const QUEUE = (S) => [...Array(12)].map((_, i) => mini(S, i, [-19 + (i % 6) * 7.6 + (i >= 6 ? 3.4 : 0), 45 + Math.floor(i / 6) * 9.5 + (i % 3) * 0.8], 0.27 + ((i * 7) % 5) * 0.035, 180 + (i % 6 - 2.5) * 5));
const QU = (Ms, t, o = {}) => Ms.forEach(M => miniU(M, t, { wave: M.i === 2 || M.i === 9, lookAt: [0, -0.1], hop: M.i % 4 === 1 ? 0.5 : 0, ...o }));

export const SHOTS_C = [
  // 30 — But by sunrise, it let go of the wall.
  //   Blocking: first light, pink and gold. Ray, on one knee by the edge, palms down: easy, easy. In front of him the tip of one arm uncurls from the coping, hovers, and lifts away.
  //   Camera: low along the edge, Ray beyond the arm, the sunrise behind him (lens 30).
  (S, cam) => { const E = DAWN(S, cam, [10, -24]); const B = mon(S).wear(true, true); const A = ray(S, 'softsmile', [15.2, -1.15, -29.5], -42);
    return (t, d) => { E.update(t); const k = sm(t, d * 0.35, d * 0.85); up(B, t, 5.2, { smile: -0.4, brow: -1, blush: 0.6, look: [0.7, -0.6], lid: 0.2 }); arms(B, t, 'wall', { skip: [7] }); B.arm(7, { to: [GRIP[7][0] - k * 2.2, GRIP[7][1] + k * 3.4 + Math.sin(t * 14) * 0.12 * (1 - k), GRIP[7][2]], up: 3.2 + k * 1.5, wig: 0.14 + k * 0.3, t }); B.update(t);
      A.pose(ps(idle(t, 1, 1), { rLeg: 86, lLeg: -6, lean: 14, rFwd: 60 + Math.sin(t * 5) * 8, lFwd: 60 + Math.sin(t * 5 + 0.6) * 8, rUp: 8, lUp: 8, nod: 4 })); face(A, t, [[0, 'softsmile'], [d * 0.8, 'happy']]); E.key(17, 3.5, -22, 0.7, 0, 0xffd8b8, 18);
      C(cam, t / d, [18.4, 1.5, -22.6], [17.8, 1.7, -23.2], [13.8, 2.3, -27.4], [13.8, 2.7 + k * 0.6, -27.6], 30); }; },
  // 31 — One arm, then another, then all eight.
  //   Blocking: (a) a tip peels off the left edge. (b) another off the far edge. (c) wide: all eight arms come away at once and go up — it sways, eyes shut tight… and does not sink.
  //   Camera: (a)/(b) quick closes on the coping (lens 34); (c) low wide toward the rising sun (lens 22).
  (S, cam) => { const E = DAWN(S, cam, [0, -20]); const B = mon(S).wear(true, true);
    return (t, d) => { E.update(t); const c1 = d * 0.26, c2 = d * 0.5; const all = sm(t, c2 + 0.1, c2 + 0.7), wob = Math.sin(t * 5) * 5 * all; up(B, t, 5.2 - all * 1.2, { smile: all > 0.9 && t > d * 0.86 ? 0.9 : -0.5, brow: -1, blush: 0.7, lid: t > c2 && t < d * 0.86 ? 1.0 : 0.2, roll: wob, look: [0, -0.4] });
      const k1 = t < c1 ? sm(t, 0.1, c1) : 1, k2 = t < c2 ? sm(t, c1 + 0.08, c2) : 1; for (let i = 0; i < 8; i++) { const k = Math.max(all, i === 2 ? k1 : i === 4 ? k2 : 0); const a = i / 8 * 6.283 + 0.39; const upP = [Math.cos(a) * 12, WL + 5.2 + 10 + Math.sin(t * 3 + i) * 1.5, -24 + Math.sin(a) * 9]; B.arm(i, { to: lerp3(GRIP[i], upP, k), up: 3.2, side: [Math.cos(a) * 5 * k, 0, Math.sin(a) * 5 * k], wig: 0.14 + k * 0.6, t }); } B.update(t);
      if (t < c1) C(cam, t / c1, [-19.4, 1.6, -9.6], [-18.9, 1.8, -10.2], [-12.5, 1.6 + k1 * 1.6, -15.5], [-12.5, 2.0 + k1 * 2, -15.5], 22); else if (t < c2) C(cam, (t - c1) / (c2 - c1), [-16.8, 1.5, -35], [-16.4, 1.7, -34.4], [-12.5, 1.6 + k2 * 1.6, -28], [-12.5, 2.0 + k2 * 2, -28], 22);
      else { E.key(-6, 12, -2, 0.9, 0, 0xffe6d0, 44); C(cam, (t - c2) / (d - c2), [-13, 2.4, 13.5], [-12.4, 3.0, 12], [4, 9.5, -24], [4, 10.5, -24], 22); } }; },
  // 32 — It floated on its back. No floaties at all.
  //   Blocking: from straight above: the monster lies on the gold water like a starfish, eyes closed, smiling; the arm bands and the duck ring drift away from it. On the edge, a tiny Ray jumps with both fists in the air.
  //   Camera: top-down, slowly rising and turning (lens 24).
  (S, cam) => { const E = DAWN(S, cam, [0, -14]); const B = mon(S).wear(false, false); const A = ray(S, 'gleeful', [15.5, 0, -16], -90); const loose = [...Array(8)].map(() => fl(S, 'band', 1.5)); const dk = fl(S, 'duck', 1.3); const rg = ripple(S);
    return (t, d) => { E.update(t); B.at(0, WL - 0.35 * 4.2, -13); B.pose({ y: 1.2 + Math.sin(t * 1.6) * 0.15, tilt: -84, smile: 1, lid: 1.0, blush: 0.8, brow: -0.3 }); arms(B, t, 'float', { out: 5, wig: 0.5 }); B.update(t); const wy = WL - 0.35 * 4.2 + 0.35;
      loose.forEach((f, i) => { const a = i * 0.785 + 0.3, r = 15 + t * 1.1 + (i % 3); bobF(f, t, Math.max(-10.6, Math.min(10.6, Math.cos(a) * r * 0.8)), Math.max(-32, Math.min(8, -19 + Math.sin(a) * r)), i, i, wy); }); bobF(dk, t, 7 + t * 0.6, -1 + t * 0.5, 1 + t * 0.3, 2, wy); rg(t, 0.1, [0, -19], 16, 2.2, wy);
      A.pose(ps(idle(t, 1, 1), CHEER(t, 1, 0))); A.root.position.y = Math.abs(Math.sin(t * 8)) * 0.5;
      C(cam, t / d, [0.5, 50, -14], [0.5, 56, -13], [0, 0, -19], [0, 0, -19], 24); }; },
  // 33 — Then my boss walked in.
  //   Blocking: the gate. Doreen comes in under the arch with her clipboard, reading as she walks — looks up — and stops with one foot in the air. The clipboard slides out of her hand.
  //   Camera: inside the gate, low, she walks into a close-up (lens 30).
  (S, cam) => { const E = DAWN(S, cam, [0, 26]); const Dn = doreen(S, 'chill', [0, 0, 36], 180);
    return (t, d) => { E.update(t); const T = d * 0.58; const [x, y, z, , mv] = go(t, [0, 0, 36.5], DOR, 0, T); place(Dn, x, y, z, 180); const drop = sm(t, T + 0.25, T + 0.6); Dn.pose(ps(mv ? walk(t, 0.85, 26) : idle(t, 0.3, 2), { lFwd: 62 * (1 - drop), nod: mv ? 20 : -14, lUp: -8, rFwd: mv ? 0 : 10, lean: mv ? 2 : -6 })); face(Dn, t, [[0, 'chill'], [T, 'stunned'], [T + 0.5, 'gasp']]);
      if (drop <= 0) Dn.U('L'); else { const h = hand(Dn, 'L'); Dn.clip.position.set(h[0], Math.max(0.12, h[1] + 0.3 - drop * drop * 4), h[2] - 0.4); Dn.clip.rotation.set(-0.5 - drop * 1.07, Math.PI, drop * 0.4); } E.key(1.5, 5.5, 18, 0.5, 0, 0xffe6d0, 18);
      C(cam, t / d, [2.4, 3.6, 17.5], [2.0, 4.0, 19], [0, 4.4, 27], [0, 4.5, 25], 30); }; },
  // 34 — She stared at it. It handed her the pizza.
  //   Blocking: (a) over Doreen's shoulder: across the whole pool the monster stands in the sunrise with Ray beside it, both of them waving a little. (b) a long arm arrives at her feet carrying Wednesday's inflatable pizza and holds it out. Without blinking, she takes it.
  //   Camera: (a) over the shoulder, wide (lens 22); (b) side-on medium (lens 28).
  (S, cam) => { const E = DAWN(S, cam, [0, 10]); const B = mon(S).wear(false, false); const Dn = doreen(S, 'stunned', DOR, 180); const A = ray(S, 'cheerful', [15.5, 0, -8], 150); const pz = fl(S, 'pizza', 0.62); Dn.clip.position.set(1.2, 0.1, 24.2); Dn.clip.rotation.set(-Math.PI / 2, 0.4, 0); allow(S, ['doreen', '*']);
    return (t, d) => { E.update(t); const cut = d * 0.44; const p2 = clamp01((t - cut) / (d - cut)); up(B, t, 4.6, { ...happy, look: [0, -0.3], tilt: 4 }); arms(B, t, 'up', { skip: [1, 2], h: 11, wig: 0.5 }); const wv = Math.sin(t * 7) * 2.4; B.arm(2, { to: [-9, WL + 4.6 + 13 + wv * 0.5, -17 + wv], up: 3, side: [-4, 0, 3], wig: 0.3, t });
      const rch = t < cut ? 0 : sm(p2, 0, 0.55), tk = sm(p2, 0.62, 0.8); const tip = lerp3([3, 4, 2], [0.5, 3.9, 21.4], rch); B.arm(1, { to: tip, up: 5 + rch * 3 - tk * 2, side: [-5, 0, 0], wig: 0.25, t, r: 1.25, k: t < cut ? 0.4 : 1 }); B.update(t);
      Dn.pose(ps(idle(t, 0.4, 2), { rFwd: tk * 74, lFwd: tk * 74, rUp: -tk * 16, lUp: -tk * 16, nod: t < cut ? -16 : 6 * rch, lean: -4 })); face(Dn, t, [[0, 'stunned'], [cut + (d - cut) * 0.7, 'blank']]); if (tk < 0.5) { pz.position.set(tip[0], tip[1] + 0.4, tip[2] + 0.6); } else hold2(pz, Dn, 0.5, -0.7); pz.rotation.set(-0.5, 0, 1.2); pz.visible = t >= cut;
      A.pose(ps(idle(t, 1, 1), { rUp: 140 + Math.sin(t * 8) * 16, lFwd: 10 })); E.key(-3, 5.5, 20, 0.55, 0, 0xffe6d0, 18);
      if (t < cut) C(cam, t / cut, [2.7, 5.5, 28.8], [2.6, 5.6, 28.4], [0.5, 8, -16], [0.5, 9, -18], 22); else C(cam, p2, [-8.5, 3.8, 20.5], [-7.6, 3.9, 21.2], [0.2, 4.1, 23.4], [0.2, 4.1, 23.8], 28); }; },
  // 35 — "Ray. What is that?"
  //   Blocking: Doreen, holding a pizza slice as long as she is, does not take her eyes off the pool. Only her mouth moves.
  //   Camera: close 3/4, locked (lens 36).
  (S, cam) => { const E = DAWN(S, cam, [0, 24]); const Dn = doreen(S, 'blank', DOR, 180); const pz = fl(S, 'pizza', 0.62); Dn.clip.position.set(1.2, 0.1, 24.2); Dn.clip.rotation.set(-Math.PI / 2, 0.4, 0); allow(S, ['doreen', '*']);
    return (t, d) => { E.update(t); Dn.pose(ps(idle(t, 0.3, 2), talk(t, 0.7), { rFwd: 74, lFwd: 74, rUp: -16, lUp: -16, lean: -4 })); hold2(pz, Dn, -1.0, -0.7); pz.rotation.order = 'ZYX'; pz.rotation.set(-Math.PI / 2 + 0.2, 0, Math.PI); E.key(-2.5, 5.5, 19, 0.6, 0, 0xffe6d0, 18); faceCam(cam, t / d, hd(Dn), 180, { dist: 6.2, lens: 36, side: 1.1, up: 0.15, push: 0.3 }); }; },
  // 36 — "That's our new beginner class."
  //   Blocking: Ray, soaked and proud, fists on his hips, jerks a thumb over his shoulder. Behind him the monster leans into frame and waves one arm, grinning.
  //   Camera: low on Ray, the monster huge and soft behind him (lens 26).
  (S, cam) => { const E = DAWN(S, cam, [6, 4]); const B = mon(S).wear(false, false); const A = ray(S, 'proud', RAY2, 14);
    return (t, d) => { E.update(t); up(B, t, 4.6, { ...happy, look: [0.4, -0.5], tilt: 9, roll: -5 }); arms(B, t, 'up', { skip: [0], h: 10, wig: 0.5 }); const wv = Math.sin(t * 8) * 2.6; B.arm(0, { to: [12 + wv, WL + 4.6 + 14, -16], up: 3, side: [5, 0, 3], wig: 0.3, t }); B.update(t);
      const th = hn([[d * 0.3, 0], [d * 0.5, 1]], t); A.pose(ps(idle(t, 1, 1), talk(t), { rUp: 28 - th * 10, lUp: 28, rFwd: -14 + th * 60, lFwd: -14, nod: -6, lean: -4, bodyTurn: th * -8 })); face(A, t, [[0, 'proud'], [d * 0.55, 'smug']]); E.key(1, 5.5, 19, 0.7, 0, 0xffe6d0, 18);
      C(cam, t / d, [4.6, 3.0, 20.5], [4.3, 3.2, 19.6], [2.4, 6.2, 12], [2.4, 6.4, 12], 26); }; },
  // 37 — She didn't fire me. She charged it full price.
  //   Blocking: (a) Doreen, pizza under one arm, recovers the way managers do: she holds out a flat hand. (b) the arm tip sets a gold coin the size of a plate in it — then two more. Her face opens like a till.
  //   Camera: (a) medium (lens 30); (b) close on the hand and her face (lens 34).
  (S, cam) => { const E = DAWN(S, cam, [0, 24]); const B = mon(S).wear(false, false); const Dn = doreen(S, 'stern', DOR, 180); const coins = [0, 1, 2].map(() => coin52(S, 0.62)); allow(S, ['doreen', '*']); Dn.clip.position.set(1.2, 0.1, 24.2); Dn.clip.rotation.set(-Math.PI / 2, 0.4, 0);
    return (t, d) => { E.update(t); const cut = d * 0.42; up(B, t, 4.6, { ...happy, look: [0, -0.3] }); arms(B, t, 'up', { skip: [1], h: 11, wig: 0.4 }); const ho = hn([[cut * 0.35, 0], [cut * 0.7, 1]], t); Dn.pose(ps(idle(t, 0.5, 2), { rFwd: ho * 72, rUp: -6, lUp: 20, lFwd: 10, nod: 4 })); face(Dn, t, [[0, 'stern'], [cut * 0.4, 'smug'], [cut + (d - cut) * 0.45, 'cheese']]);
      const h = hand(Dn, 'R'); const p2 = clamp01((t - cut) / (d - cut)); const n = Math.min(3, Math.floor(p2 * 3.6 + 0.2)), ph = (p2 * 3.6 + 0.2) % 1; const tipY = n < 3 ? h[1] + 0.5 + n * 0.16 + (1 - sm(ph, 0, 0.5)) * 2.2 * (t < cut ? 1 : 1) : h[1] + 3.5; B.arm(1, { to: t < cut ? [3, 6, 14] : [h[0] + 0.2, tipY + 0.4, h[2] - 0.5], up: 6, side: [3, 0, 0], wig: 0.2, t }); B.update(t);
      coins.forEach((c, i) => { c.visible = t >= cut && i <= n; if (i < n) c.position.set(h[0], h[1] + 0.22 + i * 0.16, h[2] - 0.15); else c.position.set(h[0], tipY, h[2] - 0.15); c.rotation.set(Math.PI / 2, 0, 0); }); E.key(-2.5, 5.5, 19.5, 0.6, 0, 0xffe6d0, 18);
      if (t < cut) C(cam, t / cut, [-5.4, 4.2, 18.4], [-5, 4.3, 19], [0, 4.2, 24.6], [0, 4.2, 24.6], 30); else C(cam, p2, [-3.4, 4.6, 19.6], [-3.1, 4.6, 20.2], [-0.2, 4.3, 24.2], [-0.2, 4.3, 24.2], 34); }; },
  // 38 — Its name is Bubbles. It picked that itself.
  //   Blocking: bright morning, big clouds. (a) a name tag stuck on a huge teal chest: HELLO my name is BUBBLES. (b) the beginner class: three kids sit on the edge kicking their feet, Ray stands behind them with his whistle — and in the water, the biggest beginner there has ever been, blowing bubbles.
  //   Camera: (a) close on the tag, tilting up to its grin (lens 34); (b) low wide, half the frame sky (lens 20).
  (S, cam) => { const E = LIDO(S, cam, [8, 0], { time: 'day', floaties: 3, flamingo: true }); const B = mon(S).wear(false, false); B.at(0, WL, -15, 4); const tag = label55(['HELLO', ['my name is', 0.6], ['BUBBLES', 1.4, '#1e2a5a']], { w: 4.4, h: 3.2, bg: '#ffffff', fg: '#d8281e', frame: '#d8281e' }); tag.position.set(0, 3.6, 7.72); tag.rotation.x = -0.1; B.bd.add(tag);
    const Ks = [0, 1, 2].map(i => kid(S, i, ['gleeful', 'cheese', 'beam'][i], [-4.4 + i * 3.2, 0, 15.2 + (i === 1 ? 0.9 : 0)], 0)); const A = ray(S, 'proud', [5.9, 0, 14.2], -8); const bs = splash(S, 30);
    return (t, d) => { E.update(t); const cut = d * 0.4; up(B, t, 4.4, { ...happy, mouth: t > cut && (t * 2) % 1 < 0.5 ? 0.6 : 0, puff: t > cut ? 0.4 : 0, look: [0.5, -0.4], tilt: 5 }); arms(B, t, 'up', { h: 9, wig: 0.7, out: 8, skip: [1, 2] }); B.hide(1); B.hide(2); B.update(t);
      Ks.forEach((K, i) => { K.pose(ps(idle(t, 1, i), CHEER(t, 1, i * 2))); K.root.position.y = Math.abs(Math.sin(t * 7 + i * 1.3)) * 0.35; }); A.pose(ps(idle(t, 1, 1), { rUp: 26, lUp: 26, rFwd: -12, lFwd: -12 })); if (t > cut) bs(t, cut + ((t - cut) % 0.8 < 0.4 ? 0 : 0.4) + Math.floor((t - cut) / 0.8) * 0.8, B.pt([0, 6.4, 9]), 1.4);
      if (t < cut) { const g = B.pt([0, 3.6, 7.8]); C(cam, t / cut, [g[0] + 1.6, g[1] - 0.5, g[2] + 10.5], [g[0] + 1.4, g[1], g[2] + 9.5], [g[0], g[1] - 1.0, g[2]], [g[0], g[1] + 1.2, g[2]], 34); } else C(cam, (t - cut) / (d - cut), [1.0, 1.5, 28], [1.0, 1.7, 26.8], [0.6, 6.4, -6], [0.6, 6.8, -6], 20); }; },
  // 39 — Last night, I locked up, and heard a splash.
  //   Blocking: night, outside the gate. Ray turns the key, tests the gate, pockets the key — splash — and stops dead. His head comes round slowly, toward the car park.
  //   Camera: close from the car-park side, slow push (lens 32).
  (S, cam) => { const E = NIGHT(S, cam, [0, 34]); const A = ray(S, 'chill', [0.4, 0, 32.4], 180);
    return (t, d) => { E.update(t); const T = d * 0.42, tn = sm(t, T + 0.1, T + 0.5); place(A, 0.4, 0, 32.4, 180 - tn * 205); const lk = hn([[0.1, 0], [0.35, 1], [T - 0.2, 1], [T, 0.3]], t); A.pose(ps(idle(t, t < T ? 1 : 0.2, 1), { rFwd: 74 * lk + Math.sin(t * 12) * 6 * (t < T ? 1 : 0), rUp: -10 * lk, nod: 10 * (1 - tn), turn: tn * 14 })); face(A, t, [[0, 'chill'], [T, 'stunned'], [T + 0.5, 'suspicious']]); E.key(-2.5, 5.5, 39, 0.85, 0, 0xffe2c0, 18);
      C(cam, t / d, [-3.4, 4.6, 39.4], [-3.0, 4.7, 38.4], [0.4, 4.5, 32.4], [0.4, 4.5, 32.4], 32); }; },
  // 40 — Twelve more of them, in the car park, holding towels.
  //   Blocking: (a) over Ray's shoulder: under the lamps, a queue. Pink, blue, orange, purple, green, red — twelve small monsters in two tidy rows, each one with a towel over an arm, all looking at him. (b) along the front row: twelve hopeful faces; the smallest one waves.
  //   Camera: (a) over the shoulder, wide (lens 20); (b) tracking along the row (lens 28).
  (S, cam) => { const E = NIGHT(S, cam, [0, 48]); const A = ray(S, 'stunned', [0.4, 0, 35.6], 0); const Ms = QUEUE(S);
    return (t, d) => { E.update(t); QU(Ms, t); const cut = d * 0.46; A.pose(ps(idle(t, 0.3, 1), { rUp: 10, lUp: 10 })); E.key(0, 9, 40, 1.4, 0, 0xffe6c8, 40); E.key(-14, 7, 40, 1.0, 1, 0xffe6c8, 34);
      if (t < cut) C(cam, t / cut, [2.5, 5.7, 31.3], [2.4, 5.9, 31.1], [0, 3.2, 52], [0, 3.0, 52], 20); else { const p = (t - cut) / (d - cut); const x = -17 + p * 30; C(cam, 0, [x, 2.6, 37.2], [x, 2.6, 37.2], [x + 1.5, 2.9, 45.6], [x + 1.5, 2.9, 45.6], 28); } }; },
  // 41 — Word travels fast underwater. [pause]
  //   Blocking: from behind the queue: twelve little backs and towels, the gate with tiny Ray in front of it, the lit SUNNY HILL POOL arch — and beyond it, rising out of the pool against the moon, Bubbles, waving at its friends with every arm.
  //   Camera: low wide behind the queue, slow crane up (lens 20).
  (S, cam) => { const E = NIGHT(S, cam, [0, 44]); const A = ray(S, 'stunned', [0.4, 0, 33], 0); const Ms = QUEUE(S); const B = mon(S).wear(false, false);
    return (t, d) => { E.update(t); QU(Ms, t, { hop: 0.4 }); A.pose(ps(idle(t, 0.3, 1), { rUp: 10, lUp: 10, turn: Math.sin(t * 1.2) * 20 })); B.pose({ y: 9 + Math.sin(t * 2) * 0.4, ...happy, look: [0, -0.5] }); arms(B, t, 'up', { h: 14, wig: 1.6, out: 10 }); B.update(t); E.key(0, 9, 40, 1.4, 0, 0xffe6c8, 40); E.key(0, 20, -6, 1.6, 1, 0xcfe0ff, 60);
      C(cam, t / d, [-4, 8.5, 78], [-3.5, 10, 76], [0, 9, 20], [0, 9.5, 20], 20); }; },
  // 42 — I'm going to need more floaties.
  //   Blocking: Ray, close. He looks along the queue one more time, breathes out through his moustache — and the corner of his mouth goes up.
  //   Camera: close, slow push; the lamps soft behind him (lens 36).
  (S, cam) => { const E = NIGHT(S, cam, [0, 34]); const A = ray(S, 'flat', [0.4, 0, 35.6], 0);
    return (t, d) => { E.update(t); const k = sm(t, d * 0.15, d * 0.5); A.pose(ps(idle(t, 0.5, 1), { turn: 16 - k * 16, nod: 2, bob: -0.05 * Math.sin(k * Math.PI) })); face(A, t, [[0, 'flat'], [d * 0.55, 'softsmile']]); E.key(-2, 5.6, 42, 0.9, 0, 0xffe2c0, 18);
      faceCam(cam, t / d, hd(A), 0, { dist: 6.6, lens: 36, side: -0.7, up: 0.15, push: 0.9 }); }; },
];
