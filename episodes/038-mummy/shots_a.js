// Episode 038 (I Covered a Mummy's Shift) — lines 2–23: the rule, the mummy's 4,000-year shift, Dennis + the wrong door, the swap, the first scream, the postcard, the Sphinx's review, the scares that don't work.
import * as THREE from 'three';
import { POSES, SIT, idle, walk, run, D, camPath as C, seg, hit, track, talk, lookAt, anticipate, pinky, std, sitOn, giza38, tomb38, breakroom38, beach38, GIZA38, TOMB38, BREAK38, BEACH38, flag38, iceCream38, postcard38, mug38, chart38, suitcase38, sticker38, phone36 } from '../../engine/kit.js';
import { dennis, tut, tour, DENNIS, DENNIS_M, DENNIS_H, DENNIS_V, TUT, TUT_T, TUT_V, ps, ramp, sm, lerp, headOf, place, faceCam, hd, allow, hold, hn, lin, sml, shake, arc, look, face, clamp01, V, spots, mob } from './common.js';

export const G = (S, cam, o = {}) => { const E = giza38(S, o); cam.far = 1600; return E; };
export const mum = (S, f, pos, ry = 0) => dennis(S, f, pos, ry, DENNIS_M);
export const MUMMY = { rFwd: 86, lFwd: 82, rUp: -4, lUp: -4 };            // the classic arms
// the Sphinx: facing direction F, right R; Dennis's mark in front of her
export const SF = [-0.616, 0.788], SR = [0.788, 0.616], D0 = [27, 0, 9], DRY = 144;
export const stalk = (t, on = 1) => on * (0.2 + 0.42 * Math.abs(Math.sin(t * 9.5)) * (0.6 + 0.4 * Math.sin(t * 3.1)));
export const spxCam = (cam, p, X, { dist = 54, lens = 27, up = -13, side = 0, push = 2, lk = 0 } = {}) => { const h = X.head(); const at = d => [h.x + SF[0] * d + SR[0] * side, h.y + up, h.z + SF[1] * d + SR[1] * side]; C(cam, p, at(dist), at(dist - push), [h.x, h.y + lk, h.z], [h.x, h.y + lk, h.z], lens); };
export const lowWide = (cam, p, { back = 10, side = 4, y = 1.6, to = [44, 22, -14], to2, lens = 18 } = {}) => C(cam, p, [D0[0] + SF[0] * back + SR[0] * side, y, D0[2] + SF[1] * back + SR[1] * side], [D0[0] + SF[0] * (back - 1.2) + SR[0] * side, y + 0.3, D0[2] + SF[1] * (back - 1.2) + SR[1] * side], to, to2 || to, lens);
export const povCam = (cam, p, A, { lens = 30, up = 7.5, back = 9, push = 0.8 } = {}) => { const h = hd(A); C(cam, p, [D0[0] - SF[0] * back, h[1] + up, D0[2] - SF[1] * back], [D0[0] - SF[0] * (back - push), h[1] + up - 0.4, D0[2] - SF[1] * (back - push)], [h[0], h[1] - 0.2, h[2]], [h[0], h[1] - 0.2, h[2]], lens); };
// tourists in the chamber (instanced): the middle lane stays free for the lens and the roll
export const tombPts = (n = 60, seed = 3, extra = [], lane = 2.7) => spots(n, seed, { x0: -13, x1: 13, z0: -2.6, z1: 16, avoid: [...[-3, 0, 3, 6, 9, 12, 15, 18].map(z => [0, z, lane]), [-10.5, 9, 2.4], [10.5, 12, 2.4], ...extra] });
export const stand = (to = [0, -10], o = {}) => (i, t, p, ph) => ({ ...p, ry: Math.atan2(to[0] - p.x, to[1] - p.z), bob: Math.sin(t * 2 + ph) * 0.04, arms: 4, turn: Math.sin(t * 0.7 + ph) * 10, ...o });
const phoneOf = (S, A) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.6, 0.06), new THREE.MeshBasicMaterial({ color: 0xbfe0ff, toneMapped: false })); S.add(m); return (t) => { const p = pinky(A, 'R'); m.position.set(p.x, p.y + 0.3, p.z); m.rotation.set(-0.5, A.root.rotation.y, 0); }; };
const PHONE = { rFwd: 64, rUp: -12, nod: 30 };
const sunscreen = (S) => { const g = new THREE.Group(); S.add(g); const b = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.7, 10), std({ color: 0xf2802a, roughness: 0.4 })); b.position.y = 0.35; g.add(b); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.2, 8), std({ color: 0xf4f0e6 })); c.position.y = 0.8; g.add(c); return g; };
// a bandage being wound from a hand to a body
const band = (S) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.05, 1), std({ color: 0xe8dfc6, roughness: 1 })); m.geometry.translate(0, 0, 0.5); S.add(m); return (a, b, on = true) => { m.visible = on; if (!on) return; m.position.set(a.x, a.y, a.z); m.lookAt(b.x, b.y, b.z); m.scale.z = Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z); }; };

export const SHOTS_A = [
  // 2 — "In this world, every pyramid has a mummy on duty."
  //   Blocking: the burial chamber. Two tourists pose for a selfie with their backs to the gold coffin; behind them the lid swings open (from frame 6) and Mr. Tut steps out, arms first. They spin round and jump.
  //   Camera: front, lens 20, fast push-in past the tourists toward the coffin.
  (S, cam) => { const E = tomb38(S, { lid: 0 }); const T = tut(S, 'stern', [0, 1, -12], 0); const A = tour(S, 3, 'cheese', [-3.1, 0, -1.6], 8), B = tour(S, 5, 'beam', [3.1, 0, -1.2], -10); const ph = phoneOf(S, A); E.key(0, 6, 5, 1.1);
    return (t, d) => { E.update(t); E.lid(hn([[0.1, 0], [0.55, 1]], t)); const st = sm(t, 0.5, 1.25); place(T, 0, 1, lerp(-12, -9.5, st));
      T.pose(ps(idle(t), { rFwd: 88 * sm(t, 0.3, 0.75), lFwd: 84 * sm(t, 0.4, 0.85), rUp: -4, lUp: -4, lean: 9 * st, tilt: Math.sin(t * 5) * 4 }, st > 0 && st < 1 ? walk(t, 0.55, 14) : {})); face(T, t, [[0, 'stern'], [0.9, 'yell']]);
      [[A, 1.0, 8], [B, 1.22, -10]].forEach(([P, t0, r0], i) => { const u = sm(t, t0, t0 + 0.28); P.root.rotation.y = lerp(r0, r0 + (i ? -170 : 172), u) * D; P.root.position.y = Math.sin(clamp01((t - t0) / 0.5) * Math.PI) * 1.1;
        P.pose(ps(idle(t, 1, i), u <= 0 ? (i ? { lUp: 28, rFwd: 20, tilt: -8 } : { rFwd: 104, rUp: 18, tilt: 8 }) : hit([[t0, {}], [t0 + 0.3, { rUp: 150, lUp: 146, lean: -8 }], [t0 + 0.8, { rUp: 138, lUp: 150, lean: -4 }]], t))); face(P, t, [[0, i ? 'beam' : 'cheese'], [t0 - 0.05, 'gasp'], [t0 + 0.25, i ? 'terror' : 'yell']]); }); ph(t);
      C(cam, t / d, [1.4, 4.2, 12.5], [0.5, 4.9, 9.2], [0, 4.6, -5], [0, 5.2, -9], 20); }; },
  // 3 — "Ours has scared tourists for four thousand years."
  //   Blocking: golden hour on the plateau. (a) SCALE: the queue of tiny tourists on the path under the Great Pyramid, camera craning up from the sand. (b) at the gate: three tourists sprint out of the doorway toward us,
  //   arms up; in the dark doorway Mr. Tut lowers his arms and checks a wrist that has no watch. Camera: (a) lens 18 crane; (b) low on the path, lens 22, pulling back with the runners.
  (S, cam) => { const E = G(S, cam, { at: [0, 0] }); const Q = mob(S, spots(18, 4, { x0: -3.2, x1: 3.2, z0: -12, z1: 16 }), 8); const T = tut(S, 'yell', [0, 0, -18.4], 0);
    const R = [tour(S, 1, 'terror', [-2.6, 0, -15], 0), tour(S, 2, 'yell', [0.4, 0, -13.6], 0), tour(S, 4, 'bigmouth', [3.2, 0, -16], 0)]; E.key(0, 5, -8, 1.2);
    return (t, d) => { const [k, q] = seg(t, d, [0.46]); E.update(t); Q.update(t, (i, tt, p, ph) => k ? null : ({ ...p, ry: Math.PI, bob: Math.abs(Math.sin(tt * 2.2 + ph)) * 0.08, z: p.z - tt * 0.5, arms: i % 5 === 0 ? 100 : 4, turn: Math.sin(tt + ph) * 14 }));
      const tb = t - d * 0.46; R.forEach((P, i) => { P.root.visible = k === 1; place(P, [-3.8, 0.5, 4.9][i], 0, [-16.6, -14.4, -18][i] + Math.max(0, tb) * 8.2); P.pose(ps(run(t + i * 0.3, 1.75, 46), { rUp: 120 + Math.sin(t * 11 + i) * 20, lUp: 126 + Math.cos(t * 10 + i) * 20 })); });
      T.root.visible = k === 1; T.pose(ps(idle(t), hit([[d * 0.46, MUMMY], [d * 0.46 + 0.7, { rFwd: 4, lFwd: 70, lUp: -30, nod: 24 }]], t))); face(T, t, [[0, 'yell'], [d * 0.46 + 0.6, 'flat']]);
      if (k === 0) C(cam, q, [-5, 1.2, 46], [-4, 5, 42], [0, 20, -30], [0, 30, -40], 18); else C(cam, q, [2.6, 1.6, 0], [3.4, 1.9, 10], [0, 4.6, -14], [0, 4.4, -6], 22); }; },
  // 4 — "No weekends. No lunch break."
  //   Blocking: the break room. Tut slumps in his swivel chair under the wall of 1,460,000 tally marks, mug in hand, and lets out four thousand years of sigh. Camera: tilt down the tally wall onto his face, lens 30.
  (S, cam) => { const E = breakroom38(S); S.userData.creep = 0; const T = tut(S, 'exhausted', [BREAK38.chair[0], 0, BREAK38.chair[2] + 0.3], 14); sitOn(T, 1.9); const mg = mug38(S); E.key(-2, 5, 3, 0.9);
    return (t, d) => { E.update(t); T.pose(ps(idle(t), SIT, { rFwd: 46, rUp: -6, nod: 6 }, hit([[0.3, {}], [0.9, { nod: 20, lean: 7, bob: -0.12 }], [1.5, { nod: 14, lean: 5, bob: -0.08 }]], t))); face(T, t, [[0, 'exhausted'], [1.2, 'drowsy']]); hold(mg.g, T, 'R', [0, -0.1, 0.25]);
      C(cam, t / d, [-0.5, 6.2, 6.5], [-2.2, 4.6, 4.2], [-1.6, 6.6, -8], [-4.3, 4.2, -4.2], 30); }; },
  // 5 — "I'm Dennis. I give the tours. And I just needed the bathroom."
  //   Blocking: golden hour at the gate. (a) Dennis faces us, pennant up, big guide smile, the pyramid behind him. (b) SCALE: high and wide — he backs toward the gate leading sixteen tourists. (c) by the doorway he
  //   does the knees-together dance, looking left and right. Camera: (a) low medium, lens 28 push; (b) crane, lens 20; (c) close-up, lens 34.
  (S, cam) => { const E = G(S, cam, { at: [0, 0] }); const A = dennis(S, 'cheerful', [0, 0, 8], 0); const fl = flag38(S); const Q = mob(S, spots(16, 6, { x0: -6, x1: 6, z0: 8, z1: 22 }), 12); E.key(1.5, 5, 14, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.34, 0.66]); E.update(t); fl.wave(t);
      if (k === 0) { place(A, 0, 0, 8, 0); A.pose(ps(idle(t), hit([[0, { rUp: 40 }], [0.35, { rUp: 150, lUp: 20 }], [0.8, { rUp: 142, lUp: 26, tilt: 6 }]], t), { rUp: Math.sin(t * 7) * 6 })); face(A, t, [[0, 'cheerful'], [0.7, 'beam']]); }
      else if (k === 1) { place(A, 0, 0, 1 - q * 3.6, 0); A.pose(ps(walk(-t, 0.7, 24), { rUp: 150, lUp: 24 })); face(A, t, [[0, 'cheerful']]); }
      else { place(A, 1.6 + Math.sin(t * 9) * 0.12, 0, -13.5, 0); A.pose(ps(idle(t, 2), { rLegOut: -9, lLegOut: -9, rLeg: Math.sin(t * 12) * 9, lLeg: -Math.sin(t * 12) * 9, lean: 10, rFwd: 30, lFwd: 30, rUp: -16, lUp: -16, bob: Math.abs(Math.sin(t * 12)) * 0.1, turn: Math.sin(t * 5) * 34 })); face(A, t, [[0, 'wince'], [d * 0.84, 'frazzled']]); }
      hold(fl.g, A, 'R', [0, -1.2, 0.1]); fl.g.visible = k < 2;
      Q.update(t, (i, tt, p, ph) => k === 1 ? ({ ...p, z: p.z - q * 3.6, ry: Math.PI, bob: Math.abs(Math.sin(tt * 5.6 + ph)) * 0.12, armR: Math.sin(tt * 5.6 + ph) * 30, armL: -Math.sin(tt * 5.6 + ph) * 30 }) : null);
      if (k === 0) C(cam, q, [1.6, 3.0, 17.5], [1.0, 3.2, 15.4], [0, 5.4, 8], [0, 5.6, 8], 28); else if (k === 1) C(cam, q, [12, 13, 40], [9, 11, 35], [0, 9, -14], [0, 10, -16], 20); else faceCam(cam, q, hd(A), 0, { dist: 6.2, lens: 34, side: 0.9 }); }; },
  // 6 — "I opened the wrong door. It was his break room."
  //   Blocking: the chamber's left wall — RESTROOM and STAFF ONLY side by side. (a) Dennis scuttles across, knees together, and yanks the wrong one: cold office light spills out. (b) reverse from inside the doorway:
  //   relief on his face turns to a gasp. Camera: (a) wide on both signs, lens 18; (b) close-up from the door, lens 34.
  (S, cam) => { const E = tomb38(S); const A = dennis(S, 'wince', [-6, 0, 2], -90); const kl = E.key(-17.6, 5, -4.5, 0, 0, 0xcfe4ff); E.key(-8, 6, 4, 0.8, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.update(t); const w = sm(t, 0, d * 0.42); place(A, lerp(-5, -12.7, w), 0, lerp(3, -4.5, w), k ? -90 : lerp(-130, -90, sm(t, d * 0.3, d * 0.45)));
      const op = sm(t, d * 0.4, d * 0.56); E.doorOpen(E.dStaff, op); kl.intensity = 30 * op;
      A.pose(ps(w < 1 ? ps(walk(t, 1.5, 22), { lean: 10, rLegOut: -6, lLegOut: -6 }) : idle(t), hit([[d * 0.36, {}], [d * 0.46, { rFwd: 84, lean: 6 }], [d * 0.6, { rFwd: 20 }], [d * 0.78, { rFwd: 60, lFwd: 60, rUp: 20, lUp: 20, lean: -8 }]], t))); face(A, t, [[0, 'wince'], [d * 0.5, 'relieved'], [d * 0.7, 'gasp'], [d * 0.86, 'stunned']]);
      if (k === 0) C(cam, q, [6, 5.6, 0.6], [4, 5.4, 0.2], [-16, 5.2, 0.3], [-16, 5.0, -1.4], 18); else faceCam(cam, q, hd(A), -90, { dist: 4.6, lens: 34, side: 0.5, push: 0.5 }); }; },
  // 7 — "He looked me up and down, and said, 'You're my size.'"
  //   Blocking: the break room from the doorway (Dennis's eyes). (a) Tut at his desk turns in the chair, mug halfway up, eyebrow rising. (b) close on Tut: his eyes travel down to our shoes and back up; a slow smug grin; he talks.
  //   Camera: (a) push-in from the door, lens 24; (b) lens 36.
  (S, cam) => { const E = breakroom38(S); S.userData.creep = 0; const T = tut(S, 'flat', [BREAK38.chair[0], 0, BREAK38.chair[2] + 0.3], 50); sitOn(T, 1.9); const mg = mug38(S); E.key(1, 5, 0, 1.0); E.door(1);
    return (t, d) => { const [k, q] = seg(t, d, [0.36]); E.update(t); const tb = t - d * 0.36;
      T.pose(ps(idle(t), SIT, { rFwd: 52, rUp: -6 }, k === 0 ? hit([[0.05, { turn: -40 }], [0.4, { turn: 4, tilt: 5 }]], t) : ps({ turn: 4, nod: sml([[0, -8], [0.45, 22], [0.95, -4]], tb) }, tb > 0.6 ? talk(t) : {}))); face(T, t, [[0, 'flat'], [0.35, 'eyebrow'], [d * 0.36 + 0.55, 'smug']]); hold(mg.g, T, 'R', [0, -0.1, 0.25]);
      if (k === 0) C(cam, q, [6.6, 5.2, 2.4], [5.2, 5.0, 1.6], [-4.3, 3.9, -4.2], [-4.3, 4.0, -4.2], 24); else faceCam(cam, q, hd(T), 50, { dist: 5.4, lens: 36, side: -0.6, push: 0.7 }); }; },
  // 8 — "Ten seconds later, I was wrapped head to toe."
  //   Blocking: the break room rug. Tut cranks a roll of bandage hand over hand; Dennis spins like a top on the end of it, arms up, and comes out of the blur wrapped. (b) close-up: he wobbles to a stop, dizzy, then stunned.
  //   Camera: (a) wide, lens 18; (b) lens 34 push.
  (S, cam) => { const E = breakroom38(S); S.userData.creep = 0; const T = tut(S, 'determined', [-2.4, 0, -1], 90), A = dennis(S, 'whoa', [2.4, 0, -1], 0), B = dennis(S, 'dizzy', [2.4, 0, -1], 0, DENNIS_M, 'dennisM'); allow(S, ['dennis', 'dennisM']); const bd = band(S); E.key(1, 5.5, 6, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.66]); E.update(t); const sp = sm(t, 0.1, 1.85), ang = sp * Math.PI * 2 * 7, wrapped = t > 0.95; A.root.visible = !wrapped; B.root.visible = wrapped; A.root.rotation.y = B.root.rotation.y = ang;
      const wob = Math.exp(-Math.max(0, t - 1.85) * 2.2) * (t > 1.85 ? 1 : 0); A.pose(ps({ rUp: 150, lUp: 150, bob: Math.sin(t * 20) * 0.05 })); B.pose(ps(idle(t), { rUp: 6, lUp: 6, tilt: Math.sin(t * 9) * 12 * wob, bodyTilt: Math.sin(t * 9) * 5 * wob })); face(B, t, [[0, 'dizzy'], [d * 0.66 + 0.55, 'stunned']]);
      const cr = t < 1.9 ? 1 : 0; T.pose(ps(idle(t), { rFwd: 70 + Math.sin(t * 16) * 22 * cr, lFwd: 70 - Math.sin(t * 16) * 22 * cr, rUp: -6, lUp: -6, lean: 6 * cr }, t > 1.95 ? hit([[1.95, {}], [2.3, { rFwd: 10, lFwd: 10, rUp: 28, lUp: 28 }]], t) : {})); face(T, t, [[0, 'determined'], [1.95, 'smug']]);
      const hp = pinky(T, 'R'); bd(hp, V(2.4 - 0.9, lerp(4.2, 0.6, sp), -1), t < 1.9);
      if (k === 0) C(cam, q, [0.6, 5.2, 11.2], [0.2, 4.8, 10.2], [0, 3.6, -1], [0, 3.8, -1], 18); else faceCam(cam, q, hd(B), 0, { dist: 5.6, lens: 34, side: 0.6 }); }; },
  // 9 — "He took my hat, my shirt, and my sunscreen."
  //   Blocking: Tut, now in the straw hat and the hibiscus shirt, tips the hat, tugs the collar, then holds up the sunscreen and squirts it at his own nose. Behind him Dennis the mummy protests with both stiff arms.
  //   Camera: medium two-shot, lens 20, drifting right to keep both.
  (S, cam) => { const E = breakroom38(S); S.userData.creep = 0; const T = tut(S, 'smug', [0.5, 0, 0.2], 6, TUT_T), A = mum(S, 'appalled', [4.9, 0, -2.2], -16); const sc = sunscreen(S); E.key(2, 5.5, 7, 1.0);
    return (t, d) => { E.update(t); T.pose(ps(idle(t), hit([[0.15, {}], [0.45, { rUp: 60, rFwd: 108, tilt: 8 }], [0.85, { rFwd: 30 }], [1.05, { lFwd: 70, lUp: -28, nod: 14 }], [1.45, { lFwd: 20 }], [1.65, { rFwd: 96, rUp: 4, nod: -6 }], [2.2, { rFwd: 104, rUp: 6, nod: -8 }]], t))); face(T, t, [[0, 'smug'], [1.05, 'chill'], [1.7, 'cheese']]);
      const p = pinky(T, 'R'); sc.position.set(p.x, p.y - 0.1, p.z + 0.1); sc.visible = t > 1.5; sc.rotation.z = t > 1.9 ? Math.sin(t * 20) * 0.1 : 0;
      A.pose(ps(idle(t, 1, 3), { rFwd: 58 + Math.sin(t * 8) * 16, lFwd: 58 - Math.sin(t * 8) * 16, rUp: 10, lUp: 10 }, look(lookAt(A, hd(T))))); face(A, t, [[0, 'appalled'], [1.1, 'scold'], [1.8, 'stunned']]);
      C(cam, t / d, [2.2, 4.9, 10.8], [3.0, 4.8, 9.6], [2.5, 4.3, -1], [2.8, 4.3, -1], 20); }; },
  // 10 — "'Back in an hour,' he said."
  //   Blocking: the door. Tut, suitcase in hand, turns in the doorway, salutes with two fingers and steps out into the light. Camera: medium, lens 30, push.
  (S, cam) => { const E = breakroom38(S); S.userData.creep = 0; const T = tut(S, 'cheerful', [6.4, 0, 1], -62, TUT_T); const sk = suitcase38(S); E.key(3, 5, 5, 1.1);
    return (t, d) => { E.update(t); E.door(sm(t, 0, 0.35)); const out = sm(t, d * 0.66, d); place(T, 6.4 + out * 2.4, 0, 1, lerp(-62, 88, out));
      T.pose(ps(idle(t), { lFwd: 8, lUp: 6 }, t < d * 0.66 ? ps(talk(t), hit([[0.1, {}], [0.4, { rFwd: 120, rUp: 30, tilt: 8 }], [0.85, { rFwd: 96, rUp: 44 }]], t)) : walk(t, 0.9, 26))); face(T, t, [[0, 'cheerful'], [d * 0.6, 'cocky']]); const p = pinky(T, 'L'); sk.g.position.set(p.x, p.y - 1.5, p.z); sk.g.rotation.y = T.root.rotation.y;
      C(cam, t / d, [0.8, 5.0, 7.2], [1.6, 4.9, 6.2], [6.6, 4.4, 1], [7.2, 4.4, 1], 30); }; },
  // 11 — "Then a tour group walked in. I said, 'Um... help?'"
  //   Blocking: the chamber. (a) four tourists stroll in through the daylight doorway with more behind; Dennis the mummy, mid-floor, turns toward them. (b) close on Dennis: he raises a hand, then steps forward with both arms out —
  //   which is exactly what a mummy does. Camera: (a) wide from the back-left, lens 20; (b) 3/4 close-up, lens 34.
  (S, cam) => { const E = tomb38(S); const A = mum(S, 'nervous', [-2, 0, -2.6], 10); const Ts = [[1, -1.7, 'happy'], [2, 3.4, 'cheerful'], [3, 0.5, 'chill'], [5, 5.3, 'happy']].map(([i, z, f], n) => [tour(S, i, f, [17 + (n > 1 ? 4.8 : 0), 0, z], -90), z, n]);
    const Q = mob(S, [[19, 0.5, 1], [20.5, 3.4, 2], [22, 1.2, 3], [23.6, 4, 4], [25, 0, 5], [26.5, 2.6, 6]], 9); E.key(-3, 5.5, 5, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const w = sm(t, 0, d * 0.62); Ts.forEach(([P, z, n]) => { place(P, lerp(17, 7.4, w) + (n > 1 ? 4.8 : 0), 0, z, -90); P.pose(ps(w < 1 ? walk(t + n * 0.4, 0.95, 28) : idle(t, 1, n), n === 1 ? { rFwd: 70, rUp: -10 } : {}, w >= 1 ? hit([[d * 0.62, {}], [d * 0.62 + 0.3, { lean: -9, rUp: 16, lUp: 16, rFwd: 40, lFwd: 40 }]], t) : {})); face(P, t, [[0, ['happy', 'cheerful', 'chill', 'happy'][n]], [d * 0.7 + n * 0.08, 'gasp']]); });
      Q.update(t, (i, tt, p, ph) => ({ ...p, x: p.x - w * 6.5, ry: -Math.PI / 2, bob: Math.abs(Math.sin(tt * 5.5 + ph)) * 0.1, armR: Math.sin(tt * 5.5 + ph) * 28, armL: -Math.sin(tt * 5.5 + ph) * 28 }));
      const tb = t - d * 0.5; A.root.rotation.y = lerp(10, 72, sm(t, 0.3, 1.0)) * D; const stp = sm(tb, 0.7, 1.5); place(A, -2 + stp * 1.6, 0, -2.6 + stp * 0.5);
      A.pose(ps(idle(t), hit([[d * 0.5 + 0.1, { rUp: 4 }], [d * 0.5 + 0.4, { rFwd: 96, rUp: 24, tilt: 6 }], [d * 0.5 + 0.9, { rFwd: 86, lFwd: 82, lean: 8 }]], t), tb > 0.2 ? talk(t) : {}, stp > 0 && stp < 1 ? walk(t, 0.5, 14) : {})); face(A, t, [[0, 'nervous'], [d * 0.5 + 0.3, 'puppyeyes']]);
      if (k === 0) C(cam, q, [-2.4, 6.6, 18.6], [-2, 6.3, 17.2], [3, 4, -1], [3, 4, -1], 16); else faceCam(cam, q, hd(A), 72, { dist: 6.4, lens: 34, side: 1.6 }); }; },
  // 12 — "They screamed, and ran all the way to the bus."
  //   Blocking: golden hour outside. (a) low on the path: the tour group explodes out of the gate straight at the lens, arms over their heads. (b) SCALE: high and wide — tiny figures streaking across the sand to the coach, long shadows.
  //   Camera: (a) lens 20 at knee height, pulling back; (b) lens 20 crane.
  (S, cam) => { const E = G(S, cam, { at: [-12, 0], area: 60 }); const R = [tour(S, 1, 'terror', [0, 0, -16], 0), tour(S, 2, 'yell', [0, 0, -16], 0), tour(S, 5, 'bigmouth', [0, 0, -16], 0)]; const Q = mob(S, [...Array(11)].map((_, i) => [(i % 4 - 1.5) * 2.6, -19 - (i / 4 | 0) * 3.2, i * 1.7]), 5); E.key(1, 4, 0, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.48]); E.update(t); const tb = Math.max(0, t - d * 0.48);
      R.forEach((P, i) => { const x0 = [-2.8, 0.3, 3.2][i], z0 = [-15, -12.6, -16.4][i]; if (k === 0) place(P, x0, 0, z0 + t * 8.6, 0); else { const u = clamp01(0.2 + tb * 0.5); place(P, lerp([-5.6, 0.3, 5.8][i], [-20, -14.4, -8.8][i], u), 0, lerp([-4, 0.5, -3][i], [12, 15.6, 19.2][i], u), -62); }
        P.pose(ps(run(t + i * 0.31, 1.75, 46), { rUp: 124 + Math.sin(t * 11 + i) * 18, lUp: 128 + Math.cos(t * 10 + i) * 18 })); });
      Q.update(t, (i, tt, p, ph) => { const s = Math.abs(Math.sin(tt * 13 + ph)); if (k === 0) return { ...p, z: p.z + tt * 8.6, ry: 0, arms: 150 + Math.sin(tt * 11 + ph) * 16, bob: s * 0.3, lean: 12 }; const u = clamp01(0.1 + tb * 0.5 - (i % 4) * 0.03 + (i / 11) * 0.12); return { x: lerp(p.x, -26 + (i % 5) * 2.4, u), z: lerp(-8 + (i % 3) * 2, 12 + (i % 4) * 1.6, u), ry: -1.08, arms: 150 + Math.sin(tt * 11 + ph) * 16, bob: s * 0.3, lean: 12 }; });
      if (k === 0) C(cam, q, [1.8, 1.5, -1], [2.6, 1.8, 6.5], [0, 4.6, -12], [0, 4.4, -6], 20); else C(cam, q, [26, 22, 44], [22, 26, 50], [-12, 2, 2], [-14, 2, 4], 20); }; },
  // 13 — "Okay. That was kind of fun."
  //   Blocking: the chamber, alone. Dennis looks down at his two wrapped hands, turns them over… and a slow grin spreads. Camera: close-up push, lens 36.
  (S, cam) => { const E = tomb38(S); const A = mum(S, 'stunned', [-0.4, 0, -2.4], 20); E.key(2, 5.5, 4, 1.1);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), hit([[0, { rFwd: 60, lFwd: 60, rUp: -8, lUp: -8, nod: 26 }], [0.75, { rFwd: 66, lFwd: 56, rUp: -4, lUp: -12, nod: 22, tilt: 5 }], [1.1, { rFwd: 20, lFwd: 20, nod: -4, rUp: 26, lUp: 26 }]], t))); face(A, t, [[0, 'stunned'], [0.6, 'ooh'], [1.0, 'smug']]);
      faceCam(cam, t / d, hd(A), 20, { dist: 6.2, lens: 36, side: 0.8, push: 1.0 }); }; },
  // 14 — "An hour went by. Then a day. Then a postcard."
  //   Blocking: Dennis sits on the edge of the dais, chin on his fist, while the daylight in the doorway sweeps through a day and a night and a day (time-lapse). (b) a postcard flutters down out of the dark;
  //   he catches it in both hands and looks. Camera: (a) wide, lens 22, slow creep; (b) medium, lens 30.
  (S, cam) => { const E = tomb38(S); const A = mum(S, 'bored', [2, 0, -8.5], 0); sitOn(A, 1.0); allow(S, ['dennis', 'box*']); const pc = postcard38(S); E.key(3, 5, 0, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.58]); E.update(t); const day = 0.5 + 0.5 * Math.cos(t * 5.2); E.shaft.intensity = 900 * (0.06 + 0.94 * day); E.shaft.color.setHSL(0.09 + 0.5 * (1 - day), 0.7, 0.55 + 0.2 * day);
      const tb = t - d * 0.58, fall = sm(tb, -0.1, 0.75); pc.g.visible = tb > -0.1; const hp = pinky(A, 'R'), hl = pinky(A, 'L'); const cx = (hp.x + hl.x) / 2, cy = Math.max(hp.y, hl.y) - 0.5, cz = (hp.z + hl.z) / 2 + 0.5; pc.g.position.set(cx + Math.sin(tb * 7) * 1.4 * (1 - fall), lerp(11, cy, fall), cz); pc.g.rotation.set(-0.5 * fall + Math.sin(tb * 6) * 0.8 * (1 - fall), 0, Math.sin(tb * 5) * 0.7 * (1 - fall));
      A.pose(ps(idle(t), SIT, k === 0 ? { rFwd: 118, rUp: -22, nod: 12, tilt: 8, lFwd: 30, lLeg: Math.sin(t * 6) * 6 } : hit([[d * 0.58 - 0.1, { rFwd: 118, rUp: -22, nod: 12 }], [d * 0.58 + 0.25, { rFwd: 40, lFwd: 40, nod: -22 }], [d * 0.58 + 0.75, { rFwd: 72, lFwd: 72, rUp: -14, lUp: -14, nod: 24 }]], t))); face(A, t, [[0, 'bored'], [d * 0.58, 'ooh'], [d * 0.58 + 0.8, 'eyebrow']]);
      if (k === 0) C(cam, q, [-3, 3.6, 8], [-2, 3.4, 6.4], [2.4, 3.6, -8.5], [2.4, 3.6, -8.5], 22); else C(cam, q, [3.6, 4.4, -1.2], [3.2, 4.0, -2.2], [2, 3.4, -8], [2, 3.2, -8], 30); }; },
  // 15 — "'Day three. Tried ice cream. Don't wait up.'"
  //   Blocking: a postcard beach. Tut on a striped lounger in the stolen shirt and hat eyes the ice-cream cone with four thousand years of suspicion, licks it — and his eyes turn to stars. (b) close-up of the second lick.
  //   Camera: (a) wide push, lens 24; (b) lens 36.
  (S, cam) => { const E = beach38(S); cam.far = 1600; const T = tut(S, 'suspicious', [0, 0, -5.6], 0, TUT_T); sitOn(T, 1.5); const ic = iceCream38(S);
    return (t, d) => { const [k, q] = seg(t, d, [0.52]); E.update(t); const lick = hn([[0.5, 0], [0.9, 1], [1.2, 0.2], [d * 0.52 + 0.35, 0.2], [d * 0.52 + 0.7, 1], [d * 0.52 + 1.1, 0.3]], t, x => x * x * (3 - 2 * x));
      T.pose(ps(idle(t), SIT, { lean: -14, rFwd: 74 + lick * 44, rUp: -10 - lick * 12, nod: 10 + lick * 8, lFwd: 10 })); face(T, t, [[0, 'suspicious'], [0.95, 'whoa'], [1.2, 'sparkle'], [d * 0.52 + 0.75, 'beam']]); const p = pinky(T, 'R'); ic.g.position.set(p.x, p.y - 0.1, p.z + 0.1);
      if (k === 0) C(cam, q, [5.5, 4.2, 12], [4, 4.2, 8.6], [0, 4.4, -5], [0, 4.4, -5], 24); else faceCam(cam, q, hd(T), 0, { dist: 5.6, lens: 36, side: 1.1, push: 0.6 }); }; },
  // 16 — "That night, I met his boss. The Sphinx."
  //   Blocking: night on the plateau, torches lit. Dennis the mummy stands on his mark in front of the Sphinx, a statue against the stars — then the ground rumbles, her stone eyelids lift and her head grinds round to look at him.
  //   Camera: (a) SCALE: low and wide from behind Dennis, lens 18; (b) her face, lens 27, slow push as the eyes open.
  (S, cam) => { const E = G(S, cam, { time: 'night', at: [36, -6], area: 70 }); const X = E.sphinx; const A = mum(S, 'nervous', D0, DRY); E.key(D0[0] - 3, 5, D0[2] + 5, 0.9); const fk = E.key(30, 30, 6, 0, 1, 0xbfd0ff); fk.distance = 90;
    return (t, d) => { const [k, q] = seg(t, d, [0.48]); E.update(t); const wake = sm(t, 0.7, 1.5); fk.intensity = 300 + 500 * wake; X.pose({ blink: 1 - sm(t, 0.9, 1.35), turn: lerp(34, 0, wake), nod: lerp(0, 30, sm(t, 1.2, 2.2)), brow: -0.7 * wake, eyeY: -0.6 * wake });
      A.pose(ps(idle(t), look(lookAt(A, X.head()), 0.9), hit([[0.7, {}], [1.0, { lean: -10, rUp: 30, lUp: 30 }]], t))); face(A, t, [[0, 'nervous'], [0.9, 'gasp']]);
      if (k === 0) { lowWide(cam, q, {}); shake(cam, t, 0.7, 1.2, 0.8); } else spxCam(cam, q, X, { dist: 56, push: 5 }); }; },
  // 17 — "She's nine stories tall, and she does the paperwork."
  //   Blocking: (a) SCALE: from the sand at Dennis's heels, tilting from his bandaged back up… and up… to her face. (b) she pushes a pair of reading glasses onto her nose and looks down at a chart the size of a garage door.
  //   Camera: (a) lens 16 tilt-up; (b) lens 18 wide with the chart in the foreground.
  (S, cam) => { const E = G(S, cam, { time: 'night', at: [36, -6], area: 70 }); const X = E.sphinx; const A = mum(S, 'worried', D0, DRY); const ch = chart38(S, 3); ch.g.position.set(34.5, 0, 10.5); ch.g.rotation.y = -10 * D; E.key(D0[0] - 3, 5, D0[2] + 5, 0.9); const fk = E.key(30, 30, 6, 0, 1, 0xbfd0ff); fk.distance = 90; fk.intensity = 800; E.key(33, 7, 17, 1.2, 2);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const tb = t - d * 0.5; X.pose({ nod: 30 + (tb > 0.2 ? 6 * sm(tb, 0.2, 0.6) : 0), brow: -0.4, eyeY: -0.7, glasses: tb > 0.15 ? 1 : 0, turn: tb > 0.2 ? Math.sin(tb * 14) * 4 * Math.exp(-tb * 4) - 6 * sm(tb, 0.3, 0.8) : 0 });
      A.pose(ps(idle(t), look(lookAt(A, X.head()), 0.9), { rUp: 8, lUp: 8 })); ch.g.visible = k === 1;
      if (k === 0) C(cam, q, [D0[0] + SF[0] * 6 + SR[0] * 3, 0.8, D0[2] + SF[1] * 6 + SR[1] * 3], [D0[0] + SF[0] * 7 + SR[0] * 3, 0.9, D0[2] + SF[1] * 7 + SR[1] * 3], [D0[0], 4, D0[2]], [46, 30, -18], 16); else C(cam, q, [27, 2.6, 30], [28, 3, 28], [40, 21, -10], [40, 22, -10], 18); }; },
  // 18 — "'Your screams are down, mummy. Ninety percent.'"
  //   Blocking: (a) her face, glasses on, peering over them, mouth working. (b) Dennis beside the chart: the red line falls off a cliff; he follows it down with his whole head and gulps.
  //   Camera: (a) lens 27; (b) medium on Dennis + chart, lens 26.
  (S, cam) => { const E = G(S, cam, { time: 'night', at: [36, -6], area: 70 }); const X = E.sphinx; const A = mum(S, 'worried', D0, 28); const ch = chart38(S, 3); ch.g.position.set(34.5, 0, 10.5); ch.g.rotation.y = -10 * D; const fk = E.key(30, 30, 6, 0, 1, 0xbfd0ff); fk.distance = 90; fk.intensity = 800; E.key(31, 7, 20, 1.5, 2);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); X.pose({ nod: 34, brow: -0.6, eyeY: -0.8, glasses: 1, mouth: stalk(t), tilt: Math.sin(t * 2.2) * 2 });
      const tb = t - d * 0.5; A.pose(ps(idle(t), tb < 0 ? {} : hit([[d * 0.5, { turn: 30, nod: -12 }], [d * 0.5 + 0.7, { turn: 44, nod: 26 }], [d * 0.5 + 1.05, { turn: 0, nod: 4, bob: -0.1 }]], t))); face(A, t, [[0, 'worried'], [d * 0.5 + 0.7, 'nervous'], [d * 0.5 + 1.05, 'wince']]);
      if (k === 0) spxCam(cam, q, X, { dist: 52, lk: -1 }); else C(cam, q, [30.5, 5.6, 41], [31, 5.8, 38.5], [32, 6.6, 10], [32, 6.6, 10], 24); }; },
  // 19 — "'One more quiet week, and I seal this pyramid.'"
  //   Blocking: she lifts one paw the size of a bus and brings it down beside him — the plateau jumps, and so does he. Camera: low and wide from the side, lens 20, shake on the hit.
  (S, cam) => { const E = G(S, cam, { time: 'night', at: [30, 0], area: 70 }); const X = E.sphinx; const A = mum(S, 'worried', D0, DRY); E.key(D0[0] - 4, 5, D0[2] + 5, 1.0); const fk = E.key(30, 30, 6, 0, 1, 0xbfd0ff); fk.distance = 90; fk.intensity = 800;
    return (t, d) => { E.update(t); const pw = hn([[0.1, 0], [0.85, 26], [1.15, 28], [1.36, 0]], t, x => x * x); X.pose({ nod: 32, lean: 10 * sm(t, 0.2, 1.3), brow: -1, eyeY: -0.8, glasses: 1, mouth: stalk(t), paw: pw });
      const hop = t > 1.36 ? Math.sin(clamp01((t - 1.36) / 0.5) * Math.PI) * 1.6 : 0; place(A, D0[0], hop, D0[2]); A.pose(ps(idle(t), look(lookAt(A, X.head()), 0.9), t > 1.3 ? hit([[1.3, {}], [1.55, { rUp: 140, lUp: 140, rLeg: 30, lLeg: -20 }], [2.1, { rUp: 30, lUp: 30, lean: -8 }]], t) : { lean: -4 * sm(t, 0.2, 1) })); face(A, t, [[0, 'worried'], [1.0, 'gasp'], [1.36, 'terror']]);
      C(cam, t / d, [15.5, 1.6, 23], [17, 1.9, 21.5], [31, 9, -6], [31, 8, -5], 20); shake(cam, t, 1.36, 2.2, 0.9); }; },
  // 20 — "'With you inside it.'"
  //   Blocking: (a) her eyes, close: the pupils drop onto him. (b) from her height, Dennis very small and very still, eyes like saucers. Camera: (a) lens 36 creep; (b) high angle, lens 30.
  (S, cam) => { const E = G(S, cam, { time: 'night', at: [30, 0], area: 70 }); const X = E.sphinx; const A = mum(S, 'bugeyes', D0, DRY); E.key(D0[0] + 4, 9, D0[2] - 4, 1.4); const fk = E.key(30, 30, 6, 0, 1, 0xbfd0ff); fk.distance = 90; fk.intensity = 800;
    return (t, d) => { const [k, q] = seg(t, d, [0.58]); E.update(t); X.pose({ nod: 38, lean: 10, brow: -1, eyeY: -1, glasses: 1, mouth: stalk(t, t < d * 0.75 ? 1 : 0) });
      A.pose(ps(idle(t, 0.5), look(lookAt(A, X.head()), 0.9), { rUp: 10, lUp: 10, bob: Math.sin(t * 22) * 0.025 }, hit([[d * 0.58 + 0.3, {}], [d * 0.58 + 0.5, { nod: 10, bob: -0.1 }]], t)));
      if (k === 0) spxCam(cam, q, X, { dist: 50, lens: 30, up: -11, lk: -2, push: 4 }); else povCam(cam, q, A, {}); }; },
  // 21 — "So I groaned. Nobody looked up from their phones."
  //   Blocking: the chamber by day. Dennis on the dais in the full pose, groaning and swaying; in front of him two tourists and a kid stand with their backs to him, faces lit blue by their phones. (b) his arms sag; flat stare.
  //   Camera: (a) wide over the tourists, lens 20, drifting; (b) close-up, lens 34.
  (S, cam) => { const E = tomb38(S, { lid: 1 }); const A = mum(S, 'yell', [0, 1, -9.6], 0); const Ts = [tour(S, 2, 'flat', [-3.9, 0, 1.2], 8), tour(S, 0, 'happy', [0, 0, 3.4], 0), tour(S, 4, 'chill', [3.9, 0, 1], -6)]; const phs = Ts.map(P => phoneOf(S, P));
    const Q = mob(S, spots(10, 7, { x0: -13, x1: 13, z0: -2, z1: 6, avoid: [[0, 2, 7.5]] }), 4); E.key(0, 4.5, 9, 0.9, 0, 0xcfe0ff); E.key(0, 7, -5, 0.8, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.56]); E.update(t); const tb = t - d * 0.56;
      A.pose(ps(idle(t), tb < 0.1 ? ps(MUMMY, talk(t), { bodyTilt: Math.sin(t * 3) * 6, lean: 8 }) : hit([[d * 0.56 + 0.1, MUMMY], [d * 0.56 + 0.5, { rFwd: 6, lFwd: 6, nod: 8, bob: -0.1 }]], t))); face(A, t, [[0, 'yell'], [d * 0.56 + 0.2, 'unimpressed']]);
      Ts.forEach((P, i) => { P.pose(ps(idle(t, 0.6, i), PHONE, { tilt: i ? 4 : -4 }, i === 1 ? { rFwd: 70 + Math.sin(t * 9) * 4 } : {})); phs[i](t); });
      Q.update(t, (i, tt, p, ph) => ({ ...p, ry: (i % 2 ? 0.4 : -0.3), armR: 62, nod: 28, bob: Math.sin(tt * 2 + ph) * 0.03 }));
      if (k === 0) C(cam, q, [-0.8, 5.6, 16.5], [0.4, 5.4, 15], [0, 4.4, -4], [0, 4.6, -4], 20); else faceCam(cam, q, hd(A), 0, { dist: 5.6, lens: 34, side: 0.7, up: -0.4 }); }; },
  // 22 — "I jumped out of the coffin. A kid gave me a sticker."
  //   Blocking: (a) the lid bangs open and Dennis launches out of the coffin, over the rope, arms high — and lands in front of a small girl who does not blink. (b) she reaches up and presses a gold star onto his chest.
  //   He looks down at it. Camera: (a) low wide, lens 20; (b) two-shot close, lens 30.
  (S, cam) => { const E = tomb38(S, { lid: 0 }); const A = mum(S, 'yell', [0, 1, -12], 0); const K = tour(S, 0, 'happy', [2.9, 0, -3.1], -76); const stk = sticker38(A.body); stk.position.set(0.35, 1.25, 0.6); stk.scale.setScalar(0.01); E.key(1, 4.5, 3, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); E.lid(hn([[0.02, 0], [0.22, 1]], t)); const u = sm(t, 0.2, 0.85), tb = t - d * 0.5; const p = arc([0, 1, -12], [-1.3, 0, -4.2], 3.4, u); place(A, p[0], p[1], p[2], lerp(0, 22, sm(tb, 0, 0.4)));
      A.pose(ps(idle(t), anticipate(t, 0.2), u < 1 ? { rUp: 150, lUp: 146, rLeg: 30 * Math.sin(u * 3.14), lLeg: -24 * Math.sin(u * 3.14) } : hit([[0.85, { rUp: 150, lUp: 146, bob: -0.25 }], [1.05, { rUp: 140, lUp: 150 }], [d * 0.5 + 0.35, { rUp: 18, lUp: 18, nod: 0 }], [d * 0.5 + 0.9, { rUp: 8, lUp: 8, nod: 30 }]], t))); face(A, t, [[0, 'yell'], [d * 0.5 + 0.2, 'eyebrow'], [d * 0.5 + 0.75, 'flat']]);
      K.pose(ps(idle(t, 1, 4), look(lookAt(K, hd(A)), 0.8), tb > 0.2 ? hit([[d * 0.5 + 0.2, {}], [d * 0.5 + 0.5, { rFwd: 118, lean: 8 }], [d * 0.5 + 0.8, { rFwd: 20 }]], t) : {})); face(K, t, [[0, 'happy'], [d * 0.5 + 0.55, 'beam']]); stk.scale.setScalar(tb > 0.5 ? 1 + 0.6 * Math.exp(-(tb - 0.5) * 8) : 0.01);
      if (k === 0) C(cam, q, [-5.5, 1.9, 5.5], [-4.6, 2.2, 4.6], [0, 5.4, -8], [0.8, 4.2, -5], 20); else C(cam, q, [0.5, 4.0, 9.6], [0.9, 3.9, 8.8], [0.9, 3.4, -3.6], [0.9, 3.4, -3.6], 20); }; },
  // 23 — "Somebody left a review. One star. 'The mummy said sorry.'"
  //   Blocking: (a) a phone fills the frame: one star, NOT SCARY, "The mummy said sorry." — the tourist behind it smirks as she types. (b) Dennis on the edge of the dais, head in his hands, gold star still on his chest.
  //   Camera: (a) insert push-in, lens 34; (b) slow push, lens 28.
  (S, cam) => { const E = tomb38(S, { lid: 1 }); const A = mum(S, 'frown', [2, 0, -8.5], 0); sitOn(A, 1.0); allow(S, ['dennis', 'box*']); const stk = sticker38(A.body); stk.position.set(0.35, 1.25, 0.6); const L = tour(S, 2, 'smug', [-7, 0, 7.4], 20);
    const ph = phone36(S, ['★ ☆ ☆ ☆ ☆', 'NOT SCARY.', '"The mummy', 'said sorry."', '', ''], { w: 2.2 }); ph.g.position.set(-6.2, 4.6, 11.6); ph.g.rotation.y = 0.12; E.key(-5, 5, 13, 1.0, 0, 0xcfe0ff); E.key(3, 5, -2, 1.0, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.56]); E.update(t); L.pose(ps(idle(t, 1, 2), { rFwd: 70, lFwd: 70, rUp: -14, lUp: -14, nod: 22 }, { rFwd: Math.sin(t * 18) * 5 })); ph.g.position.y = 4.6 + Math.sin(t * 2) * 0.05; ph.g.visible = k === 0;
      A.pose(ps(idle(t, 0.5), SIT, hit([[d * 0.56, { rFwd: 60, lFwd: 60, nod: 10 }], [d * 0.56 + 0.5, { rFwd: 128, lFwd: 128, rUp: -20, lUp: -20, nod: 34, lean: 14 }]], t))); face(A, t, [[0, 'frown'], [d * 0.56 + 0.4, 'weepy']]);
      if (k === 0) C(cam, q, [-5.4, 4.3, 19], [-5.9, 4.2, 18], [-6.2, 4.0, 11.6], [-6.2, 4.0, 11.6], 26); else C(cam, q, [-1.5, 3.6, 0.5], [-0.6, 3.5, -1.2], [2, 3.3, -8.4], [2, 3.3, -8.4], 28); }; },
];
