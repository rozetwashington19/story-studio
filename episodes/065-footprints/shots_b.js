// Episode 065 — lines 14–26: the stake-out, the bell, the shadow on the door, and following the prints.
import * as THREE from 'three';
import { idle, walk, D, hit, talk, lookAt, anticipate, wallShadow, trail65, web65, puddle65, cat65, flash65, L65, I65 } from '../../engine/kit.js';
import { LANE, HOME, far, C, mk, etta, finn, mom, teddy, KS, TS, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hw, hn, sml, shake, look, face, hand, hold, allow, onTrail, WALK, wspd, ORANGE, SILVER, RED, GREEN, BLUE } from './common.js';
import { porchPts, rev, walker, silverIn, silverOut, homeWeb, laneWeb } from './shots_a.js';

// Etta behind her window (the lane seen from outside): standing in the hall, elbows on the sill; a small warm light on her face
const atWindow = (S, f) => { const A = etta(S, f, [-6.6, 1, -7.05], 0); const l = new THREE.PointLight(0xffc890, 9, 8, 1.5); l.position.set(-6.0, 5.4, -5.6); S.add(l); A.kl = l; return A; };
const SILL = { rFwd: 62, lFwd: 62, rUp: -26, lUp: -26 };
// the silhouette behind the frosted glass of the front door (seen from the hall)
const doorShadow = (S) => { const G = wallShadow(S, { hair: 'spiky' }, [0, -7.3], { size: KS * 1.06, mat: new THREE.MeshBasicMaterial({ color: 0x2a1c14 }) }); return G; };
const winCam = (cam, p, a = 0, lens = 30) => C(cam, p, [-3.4 - a, 4.3, 0.2], [-4.3 - a, 4.6, -1.5], [-6.6, 5.1, -7], [-6.6, 5.1, -7], lens);
// the reverse close-up in the hall: camera by the door, looking back at Etta's face
const revCam = (cam, p, A, lens = 32, push = 0.5) => faceCam(cam, p, hd(A), A.root.rotation.y / D, { dist: 4.6, lens, side: 0.5, up: -0.1, push });
const hot = (T, t, k = 3.4) => T.hot(k * (0.88 + Math.sin(t * 5) * 0.12) / 2.4);

export const SHOTS_B = [
  // 14 — So that night, I waited up at the window.
  //   Blocking: the hall at night, one lamp on. Etta climbs onto the window seat, flashlight in her lap, wipes the glass with a sleeve and settles in to watch. Clock: nine.
  //   Camera: slow push across the dark room toward the blue window (lens 28).
  (S, cam) => { const E = HOME(S, cam, { time: 'night' }); homeWeb(S, 1.5); E.clock(9); const A = etta(S, 'determined', [-7.6, 1.7 - 1.5 * KS, -5.8], 90); const fl = flash65(); S.add(fl);
    return (t, d) => { E.update(t); const w = hn([[0.3, 0], [0.6, 1], [1.3, 1], [1.6, 0]], t); A.pose(ps(idle(t, 0.7, 1), { rLeg: 86, lLeg: 86, turn: lerp(-24, 62, sm(t, d * 0.55, d * 0.8)), nod: -2, lFwd: 30 + w * 70, lUp: w * (30 + Math.sin(t * 16) * 14), rFwd: 34, rUp: -10, lean: 6 + sm(t, 1.5, d) * 8 })); face(A, t, [[0, 'determined'], [d * 0.7, 'suspicious']]); const h = hand(A, 'R'); fl.position.set(h[0] + 0.2, h[1] + 0.05, h[2]); fl.rotation.y = Math.PI / 2;
      C(cam, t / d, [1.2, 4.4, 5.6], [-1.4, 3.9, 1.6], [-6.4, 3.5, -6], [-6.6, 3.7, -6], 28); }; },
  // 15 — Nine o'clock. Ten o'clock. Nothing.
  //   Blocking: outside, looking in: Etta's face at the glass, eyes left, right, left … determined → suspicious → bored. The porch is empty; last night's silver is still on the boards.
  //   Camera: on the porch, creeping toward the window (lens 30).
  (S, cam) => { const E = LANE(S, cam, { time: 'night' }); silverIn(S, 1.6); silverOut(S, 1.6); const A = atWindow(S, 'determined');
    return (t, d) => { E.update(t); const k = sm(t, d * 0.55, d); A.pose(ps(idle(t, 0.6, 1), SILL, { turn: Math.sin(t * 2.6) * 34 * (1 - k), nod: k * 14, tilt: k * 8 })); face(A, t, [[0, 'determined'], [d * 0.36, 'suspicious'], [d * 0.68, 'bored']]); winCam(cam, t / d); }; },
  // 16 — I fell asleep at ten oh five.
  //   Blocking: same window, closer: her eyelids go, her head tips sideways and bumps the window frame; she doesn't wake.
  //   Camera: tight, from the other side of the porch (lens 36).
  (S, cam) => { const E = LANE(S, cam, { time: 'night' }); silverIn(S, 1.6); silverOut(S, 1.6); const A = atWindow(S, 'drowsy');
    return (t, d) => { E.update(t); const T1 = Math.min(0.9, d * 0.42); const k = hn([[T1 - 0.4, 0], [T1, 1]], t); A.root.position.x = -6.6 + k * 0.5; A.pose(ps(idle(t, 0.5, 1), SILL, { nod: 14 + k * 6 + Math.sin(t * 2.2) * 1.5 * k, tilt: 8 + k * 20, turn: -10 * k, bob: -0.1 * k })); face(A, t, [[0, 'drowsy'], [T1 - 0.2, 'sleeping']]);
      C(cam, t / d, [-9.4, 4.5, -0.9], [-8.9, 4.7, -1.9], [-6.4, 5.0, -7], [-6.3, 4.9, -7], 34); shake(cam, t, T1, 0.25, 0.3); }; },
  // 17 — In the morning, fresh silver. Right under my nose.
  //   Blocking: dawn. Etta is still asleep against the glass. Under her window, on the porch boards: brand-new prints, glowing. She wakes (40 %), sees them, and squashes her face to the glass.
  //   Camera: starts on her, drops and pulls back until the fresh prints fill the foreground (lens 26).
  (S, cam) => { const E = LANE(S, cam, { time: 'dawn' }); const Ti = silverIn(S, 2.4), To = silverOut(S, 2.4); const X = trail65(S, [[0.4, 1, -4.4], [-3.2, 1, -3.6], [-6.4, 1, -4.6], [-6.5, 1, -2.4], [-0.6, 1, -2.2]], SILVER, { s: KS, glow: 2.4 }); const A = atWindow(S, 'sleeping'); A.root.position.x = -6.1;
    return (t, d) => { E.update(t); hot(X, t, 3.8); const T1 = d * 0.42; const w = sm(t, T1, T1 + 0.2); A.root.position.x = -6.1 - w * 0.5; A.pose(ps(idle(t, 0.5, 1), SILL, hit([[T1 - 0.01, { nod: 20, tilt: 28, turn: -10 }], [T1 + 0.2, { nod: -6, tilt: 0, turn: 0 }], [T1 + 0.7, { nod: 34, tilt: 0, lean: 10 }]], t))); face(A, t, [[0, 'sleeping'], [T1, 'stunned'], [T1 + 0.6, 'bugeyes']]);
      const k = sm(t, T1 + 0.35, d * 0.92); C(cam, 0, lerp3([-4.4, 4.7, -2.4], [-4.7, 5.9, -2.2], k), [0, 0, 0], lerp3([-6.5, 5.0, -7], [-5.7, 1.1, -3.9], k), [0, 0, 0], 26); }; },
  // 18 — So I tied a bell to the gate.
  //   Blocking: dusk. Etta at the gate post, reaching over the fence to knot a string; she gives the little brass bell a test flick (60 %) — it rings — and nods. Far behind her, one window is lit on Lantern Hill.
  //   Camera: from the street, low 3/4, drifting in (lens 30).
  (S, cam) => { const E = LANE(S, cam, { time: 'dusk', hillLit: true }); laneWeb(S, 1.3); silverIn(S, 1.6); silverOut(S, 1.6); E.bell.visible = true; const A = etta(S, 'determined', [3.5, 0, 7.4], -28);
    return (t, d) => { E.update(t); const T1 = d * 0.58; const kn = t < T1 - 0.2 ? Math.sin(t * 13) : 0; A.pose(ps(idle(t, 0.6, 1), { rFwd: 84 + kn * 7, lFwd: 78 - kn * 7, rUp: -16, lUp: -4, lean: 14, nod: 16 }, anticipate(t, T1), hit([[T1, {}], [T1 + 0.14, { rFwd: 14, lean: -6, nod: -12 }], [T1 + 0.6, { rFwd: -80, lFwd: -70, rUp: 30, lUp: 30, lean: -18, nod: -16 }]], t))); face(A, t, [[0, 'determined'], [T1 + 0.2, 'smug']]); E.bellG.userData.ring = t > T1 ? Math.exp(-(t - T1) * 2.2) : 0;
      C(cam, t / d, [6.6, 2.2, 14.6], [5.6, 2.6, 13.2], [2.8, 3.5, 8.4], [2.7, 3.6, 8.4], 30); }; },
  // 19 — The cat rang it. Eleven times.
  //   Blocking: night. (a) A black cat sits on the gate post, patting the bell — ding, ding, ding. (b) Etta at her window: eyes like saucers, has not slept.
  //   Camera: (a) close, low on the cat against the stars (lens 34); (b) the window (lens 32).
  (S, cam) => { const E = LANE(S, cam, { time: 'night', hillLit: true }); silverIn(S, 1.6); silverOut(S, 1.6); E.bell.visible = true; const ct = cat65(); S.add(ct); ct.position.set(2.2, 3.72, 8.5); ct.rotation.y = 20 * D; ct.scale.setScalar(1.15); const A = atWindow(S, 'exhausted'); E.key(4.4, 5.2, 11.8, 0.9, 0, 0xbcd0ff, 14);
    return (t, d) => { E.update(t); const cut = d * 0.56, b = t >= cut; const pat = Math.max(0, Math.sin(t * 11)); ct.userData.set(t, 0); ct.rotation.x = 0.28 + pat * 0.22; ct.userData.head.rotation.x = 0.3 + pat * 0.2; E.bellG.userData.ring = 0.5 + pat * 0.6;
      A.pose(ps(idle(t, 0.4, 1), SILL, { nod: 6, tilt: Math.sin(t * 22) * 1.2, turn: 8 })); face(A, t, [[0, 'exhausted'], [cut + (d - cut) * 0.55, 'grumpy']]);
      if (!b) C(cam, t / cut, [5.6, 2.8, 15.2], [5.2, 3.0, 14.4], [2.3, 4.1, 8.7], [2.3, 4.2, 8.7], 34); else winCam(cam, (t - cut) / (d - cut), 0.3, 32); }; },
  // 20 — At midnight, I looked through the glass.
  //   Blocking: the dark hall. Etta tiptoes toward the front door (toward us), flashlight off in her fist; the frosted glass throws warm light on her face.
  //   Camera: by the door, looking back at her as she comes: medium → close (lens 30).
  (S, cam) => { const E = HOME(S, cam, { time: 'night' }); homeWeb(S, 1.5); E.clock(12); const A = etta(S, 'nervous', [0.5, 0, 1.4], 180); const fl = flash65(); S.add(fl);
    return (t, d) => { E.update(t); E.glass(0.9); const k = sm(t, 0, d * 0.85); A.root.position.z = lerp(1.6, -2.9, k); A.pose(ps(k < 0.98 ? WALK(t, 2.2, KS, 20) : idle(t, 0.8, 1), { lean: 5, rFwd: 30, rUp: 8, nod: -2, turn: Math.sin(t * 1.7) * 8 })); face(A, t, [[0, 'nervous'], [d * 0.7, 'determined']]); const h = hand(A, 'R'); fl.position.set(h[0], h[1], h[2]); fl.rotation.x = Math.PI / 2;
      const hh = hd(A); C(cam, t / d, [-1.5, 3.3, -6.4], [-1.2, 3.6, -6.5], [hh[0], hh[1] - 0.3, hh[2]], [hh[0], hh[1] - 0.2, hh[2]], 30); }; },
  // 21 — Somebody was there. A shadow, right on the door.   (also the HOOK, from 0.5 s)
  //   Blocking: over Etta's shoulder: the glowing glass. A small dark shape slides onto it (0.2–0.6 s) and stops. Etta jerks back a step, arms up. (b) Reverse: her face, lit by the glass, with the shadow's shape falling across it.
  //   Camera: (a) over-the-shoulder, quick push at the glass (lens 30); (b) close on her (lens 34).
  (S, cam) => { const E = HOME(S, cam, { time: 'night' }); homeWeb(S, 1.5); E.clock(12); const A = etta(S, 'nervous', [1.8, 0, -3.3], -128); const G = doorShadow(S);
    return (t, d) => { E.update(t); const cut = d * 0.56, b = t >= cut; const T0 = 0.6; G.flat.position.x = lerp(2.9, 0.42, sm(t, 0.15, 0.6)); G.pose(ps({ rUp: 6, lUp: 6, nod: 4, bob: Math.sin(t * 3) * 0.03 }, t > cut ? { rUp: 30 * sm(t, cut, d) } : {})); E.glass(0.9 + Math.sin(t * 9) * 0.04);
      A.root.position.z = -3.3 + hn([[T0, 0], [T0 + 0.22, 0.9]], t); A.root.position.x = 1.8 + hn([[T0, 0], [T0 + 0.22, 0.5]], t); A.pose(ps(idle(t, 0.6, 1), anticipate(t, T0), hit([[T0, { rUp: 6, lUp: 6 }], [T0 + 0.18, { rUp: 70, lUp: 62, rFwd: 40, lFwd: 40, lean: -14, nod: -8 }], [T0 + 0.8, { rUp: 34, lUp: 30, rFwd: 50, lFwd: 50, lean: -6 }]], t), { bob: t > T0 ? Math.sin(t * 34) * 0.012 : 0 })); face(A, t, [[0, 'nervous'], [T0, 'terror'], [cut + (d - cut) * 0.5, 'gasp']]);
      if (!b) { const k = sm(t, 0.3, 0.9); C(cam, 0, [-2.2 + k * 0.5, 4.2 - k * 0.3, 2.4 - k * 1.8], [0, 0, 0], [0.7, 3.5, -7.3], [0, 0, 0], 30 + k * 3); shake(cam, t, T0, 0.5, 0.4); } else revCam(cam, (t - cut) / (d - cut), A, 34, 0.6); }; },
  // 22 — It lifted one hand to knock.
  //   Blocking: the glass, close. The silhouette's arm comes up, slowly, a fist beside its head. It hangs there. Etta (edge of frame, back to us) stops breathing.
  //   Camera: close on the door, sinking a little, slow push (lens 34).
  (S, cam) => { const E = HOME(S, cam, { time: 'night' }); homeWeb(S, 1.5); const A = etta(S, 'terror', [2.8, 0, -2.4], -128); const G = doorShadow(S); G.flat.position.x = 0.42;
    return (t, d) => { E.update(t); const k = hn([[0.1, 0], [d * 0.48, 1]], t, x => x * x * (3 - 2 * x)); G.pose({ rUp: 30 + k * 128 + (k > 0.95 ? Math.sin(t * 26) * 2.5 : 0), lUp: 6, nod: 4 + k * 4, bob: Math.sin(t * 3) * 0.03 }); A.pose(ps(idle(t, 0.3, 1), { rUp: 34, lUp: 30, rFwd: 50, lFwd: 50, lean: -6, bob: Math.sin(t * 34) * 0.01 }));
      E.glass(0.9); C(cam, t / d, [-0.9, 3.9, 2.2], [-0.5, 3.7, 0.6], [0.5, 3.5, -7.3], [0.6, 3.7, -7.3], 30); }; },
  // 23 — It never knocked.
  //   Blocking: half a second: the fist drops, the head goes down with it.
  //   Camera: the same close angle on the door, a small pull back (lens 30). (The line is 0.5 s long: one beat, no cut.)
  (S, cam) => { const E = HOME(S, cam, { time: 'night' }); homeWeb(S, 1.5); const A = etta(S, 'terror', [2.8, 0, -2.4], -128); const G = doorShadow(S); G.flat.position.x = 0.42;
    return (t, d) => { E.update(t); E.glass(0.9); const k = sm(t, 0.02, d * 0.75); G.pose({ rUp: 158 - k * 152, lUp: 6, nod: 8 + k * 24, bob: -k * 0.08 }); A.pose(ps(idle(t, 0.5, 1), { rUp: 34, lUp: 30, rFwd: 50, lFwd: 50, lean: -6 }));
      C(cam, t / d, [-0.5, 3.7, 0.6], [-0.6, 3.75, 1.0], [0.6, 3.7, -7.3], [0.5, 3.6, -7.3], 30); }; },
  // 24 — I opened the door. Nobody. Just footprints, still glowing.
  //   Blocking: the porch at night. The door flies open: Etta in the doorway, flashlight up. Nothing — she looks left, right, then down. (b) From the gate: a line of fresh silver prints, burning bright, runs from her feet to the lens and out into the street.
  //   Camera: (a) porch medium, low (lens 28); (b) ground level at the gate looking back up the path at her, small in the lit doorway (lens 22). Shadow/light shot: the door's light fan on the boards.
  (S, cam) => { const E = LANE(S, cam, { time: 'night', hillLit: true, inLit: true }); laneWeb(S, 0.8); silverIn(S, 1.5); const To = silverOut(S, 2.4); E.bell.visible = true; E.gate(1); E.porch(0.3); const A = etta(S, 'scared', [0.2, 1, -8.4], 0); const fl = flash65(); S.add(fl); const sp = new THREE.PointLight(0xffd8a0, 0, 16, 1.4); sp.position.set(0, 4.5, -5.0); S.add(sp);
    return (t, d) => { E.update(t); hot(To, t, 4.2); const cut = d * 0.5, b = t >= cut; const o = hn([[0.05, 0], [0.38, 1]], t); E.door(o); sp.intensity = 7 * o; A.root.position.z = lerp(-8.4, -6.2, sm(t, 0.25, 0.7));
      A.pose(ps(idle(t, 0.7, 1), t > 0.25 && t < 0.7 ? WALK(t, 3.4, KS, 24) : {}, { rFwd: 78, rUp: -10, turn: b ? 0 : sml([[0.7, 0], [1.1, -44], [1.6, 40], [cut, 0]], t), nod: b ? 26 : sm(t, cut - 0.35, cut) * 26 })); face(A, t, [[0, 'scared'], [1.0, 'suspicious'], [cut - 0.3, 'confused']]); const h = hand(A, 'R'); fl.position.set(h[0], h[1], h[2] + 0.2);
      if (!b) C(cam, t / cut, [3.0, 2.9, 0.4], [2.4, 3.2, -0.6], [0.2, 4.6, -6.2], [0.2, 4.5, -6.2], 28); else C(cam, (t - cut) / (d - cut), [1.1, 0.55, 11.8], [0.9, 0.8, 10.6], [-0.1, 2.0, -3], [0, 2.6, -5], 22); }; },
  // 25 — So I did what anybody would do.
  //   Blocking: Etta on the top step, close. She tugs her scarf tight, clicks the flashlight on (0.5 s — it lights her chin), sets her jaw.
  //   Camera: close-up, low hero angle, slow push (lens 38).
  (S, cam) => { const E = LANE(S, cam, { time: 'night', hillLit: true, inLit: true }); silverIn(S, 1.5); const To = silverOut(S, 2.4); E.door(1); E.key(2.5, 4.6, 1.5, 0.5, 0, 0xffd8b0, 16); const A = etta(S, 'confused', [0.1, 1, -2.6], 8); const fl = flash65(); S.add(fl); const ul = new THREE.PointLight(0xffe8b0, 0, 9, 1.4); S.add(ul);
    return (t, d) => { E.update(t); hot(To, t, 4.0); const T1 = Math.min(0.55, d * 0.4); A.pose(ps(idle(t, 0.7, 1), hit([[0, { lFwd: 20, rFwd: 16 }], [0.3, { lFwd: 64, lUp: -26, rFwd: 16, nod: 8 }], [T1 + 0.3, { lFwd: 20, rFwd: 52, rUp: -8, nod: -6, lean: -4 }]], t))); face(A, t, [[0, 'confused'], [T1, 'determined']]); const h = hand(A, 'R'); fl.position.set(h[0], h[1], h[2] + 0.2); ul.position.set(h[0], h[1] + 0.3, h[2] + 0.8); ul.intensity = t > T1 ? 12 : 0;
      faceCam(cam, t / d, hd(A), 20, { dist: 6.4, lens: 38, side: 0.4, up: -0.9, push: 0.8, look: -0.1 }); }; },
  // 26 — I followed them.
  //   Blocking: (a) boots: Etta walks down the garden path between the two silver lines, an orange print landing beside every silver one. (b) Wide: she jogs along the street to the corner, where the silver line turns up the side road — toward Lantern Hill and its one lit window.
  //   Camera: (a) ground-level side track on her boots (lens 28); (b) high and wide behind her, tilting up to the hill (lens 22). Scale shot.
  (S, cam) => { const E = LANE(S, cam, { time: 'night', hillLit: true, inLit: true }); laneWeb(S, 0.8); silverIn(S, 1.5); const To = trail65(S, porchPts(-0.5, -4.5, 8.6, [[-0.4, 0, 14.4], [43, 0, 16], [46.5, 0, 6], [47, 0, -150]]), SILVER, { s: KS, glow: 3.4 }); E.gate(1); E.bell.visible = true; const A = etta(S, 'determined', [0, 0, 0]); const pts = porchPts(0.3, -2.4, 8.6, [[0.6, 0, 15.2], [42, 0, 17], [45.6, 0, 6], [46, 0, -60]]); const T = trail65(S, pts, ORANGE, { s: KS, glow: 2.0 });
    return (t, d) => { E.update(t); const cut = d * 0.45, b = t >= cut; const v = b ? 7.5 : 3.6; const dist = b ? 34 + (t - cut) * v : 1.2 + t * v; const p = onTrail(A, T, dist); A.pose(ps(WALK(t, v, KS, b ? 44 : 32), { rFwd: 20 })); E.focus(p[0], p[2]);
      if (!b) C(cam, 0, [p[0] + 6.8, p[1] + 1.1, p[2] + 3.6], [0, 0, 0], [p[0] - 0.2, p[1] + 1.0, p[2] + 0.8], [0, 0, 0], 26); else { const k = sm(t, cut, d); C(cam, 0, [p[0] + 13 - k * 3, 5.5 - k * 1.5, 31 - k * 2], [0, 0, 0], [p[0] + 1 + k * 4, 2 + k * 3, p[2] - 4 - k * 10], [0, 0, 0], 22); } }; },
];
