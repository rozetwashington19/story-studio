// Episode 070 — My Own Cloud Hates Me — lines 17–32: the Bureau of Clouds, the file, what the eleven rains were for, the walk home.
import * as THREE from 'three';
import { idle, walk, run, D, hit, talk, lookAt, anticipate, SIT, umbrella, hail70, file70, page70, sunCostume70, B70, P70, bridgeY70 } from '../../engine/kit.js';
import { CANAL, HILL, STAGE, BUREAU, C, mk, em, crowdP, person, CL, over, RAIN, pour, wet, swell, MINE, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hw, hn, sml, shake, look, face, hand, hold, allow, WALK, EMMETT, EMMETT_DARK, KID, LENA, CLERK, HAILMAN } from './common.js';
import { standers } from './shots_a.js';

const CK = [2.2, 0, -6.6], CU = [-0.6, 0, -0.4];           // clerk / customer marks
const clerk = (S, f, pos = CK, ry = 0) => mk(S, CLERK, 'clerk', f, pos, ry);
const LOG = [['CLOUD No. 0311', 0.9], ['RAIN LOG   11 of 12', 0.55, '#2a6a7a'], ['1.  SCHOOL PLAY', 0.7], ['4 sec. before owner cried', 0.5, '#c8402a'], ['7.  GOODBYE, DAD', 0.7], ['2 sec. before owner cried', 0.5, '#c8402a'], ['11.  FIRST DATE', 0.7], ['1 sec. before owner cried', 0.5, '#c8402a']];
const mourners = (S) => standers(S, [[-10, -2.5, 18, 'frown', 1.2], [-5.2, -5.2, 8, 'sad', 1.0], [5.2, -5.2, -8, 'weepy', 1.3], [10, -2.5, -18, 'frown', 0.95], [-14.6, 0.6, 30, 'sad', 1.1], [14.6, 0.6, -30, 'frown', 1.25]], 0, true);

export const SHOTS_B = [
  // 17 — So I took him to the Bureau of Clouds.
  //   Blocking: (a) from across the canal: the Bureau — columns, a copper dome, a brass funnel with a cloud parked on it — and one small yellow raincoat walking up to its door, a very small cloud dragging behind. (b) close on Emmett, jaw set; the cloud over his shoulder reads the sign and looks worried.
  //   Camera: (a) low and wide, tilting up the building (lens 20) — scale shot; (b) in front of him, backing away (lens 36).
  (S, cam) => { const E = CANAL(S, cam, { time: 'golden' }); const A = em(S, 'determined', [44, 0, -27], 180); const c = CL(S, { s: MINE, seed: 1 }); E.focus(44, -30);
    return (t, d) => { E.update(t); const cut = d * 0.56, b = t >= cut; const z = -27 - t * 2.3; A.root.position.z = z; A.pose(ps(WALK(t, 2.3, 1, 32), { lean: 3 })); face(A, t, [[0, 'determined'], [cut + 0.5, 'stern']]);
      over(c, A, t, cam, { dz: 2.6 - sm(t, cut, cut + 0.6) * 1.4, h: 6.3, lx: b ? sml([[cut, 0], [cut + 0.5, -0.6]], t) : 0, ly: b ? 0.7 : -0.2, k: 1.4 });
      if (!b) { const k = sm(t, 0, cut); C(cam, 0, [39.5, 1.3, 3.5 - k * 2], [0, 0, 0], [44, 9 + k * 12, -52], [0, 0, 0], 20); } else { E.key(42.4, 5.4, z - 5, 0.9, 0, 0xffe6cc, 16); C(cam, (t - cut) / (d - cut), [43, 4.3, z - 7.4], [43, 4.4, z - 7.0], [44, 4.9, z], [44, 4.9, z], 36); } }; },
  // 18 — The man ahead of me was returning hail.
  //   Blocking: inside. A man in a hard hat at the counter, arms out, under a lumpy grey cloud that drops hail on the counter, the bell, his hat. The clerk doesn't blink. Emmett waits behind him (foreground, back to us), his cloud peeking over at the hail.
  //   Camera: from the queue, past Emmett's shoulder, slow push (lens 22).
  (S, cam) => { const E = BUREAU(S, cam); const H = person(S, HAILMAN, 'hailman', 'frown', CU, 180, { cs: 1.0, seed: 4 }); const K = clerk(S, 'unimpressed'); const A = em(S, 'flat', [1.6, 0, 6.6], 180); const c = CL(S, { s: MINE, seed: 1 }); const hl = hail70(S, 30);
    return (t, d) => { E.update(t); H.U(t, cam, ps(idle(t, 0.8, 1), talk(t, 0.7), hit([[0.2, { rUp: 10, lUp: 10 }], [0.55, { rUp: 44, lUp: 44, rFwd: 30, lFwd: 30 }], [1.4, { rUp: 36, lUp: 36, rFwd: 30, lFwd: 30 }]], t), { bob: Math.abs(Math.sin(t * 7)) * 0.03 }), { dz: -2.4, dark: 0.55, ly: -0.6, h: 8.2 }); hl.update(t, [H.c.position.x, H.c.position.y - 0.4, H.c.position.z], 3.14, 1, 2.6);
      K.pose(ps(idle(t, 0.5, 2), { rFwd: 30, lFwd: 30, rUp: -10, lUp: -10 }, look(lookAt(K, hd(H.A)), 0.6))); face(K, t, [[0, 'unimpressed'], [1.5, 'flat']]);
      A.pose(ps(idle(t, 0.7, 3), { turn: sml([[0.8, 0], [1.3, 14]], t) })); over(c, A, t, cam, { lx: -0.5, ly: 0.2, dx: sml([[0.6, 0], [1.2, -0.7]], t) });
      C(cam, t / d, [7.6, 5.6, 12.2], [6.6, 5.4, 10.6], [0, 4.6, -3], [0, 4.8, -3], 22); }; },
  // 19 — "I'd like to trade mine in. He only rains on me."
  //   Blocking: Emmett at the counter, jerking a thumb up at the cloud; the cloud hears it and sinks a little. The clerk (back to us, foreground right) listens.
  //   Camera: over the clerk's shoulder onto Emmett + cloud, slow push (lens 30).
  (S, cam) => { const E = BUREAU(S, cam); const A = em(S, 'stern', CU, 180); const c = CL(S, { s: MINE, seed: 1 }); const K = clerk(S, 'flat');
    return (t, d) => { E.update(t); A.pose(ps(idle(t, 0.6, 1), talk(t), hit([[0.3, { rFwd: 0, rUp: 4 }], [0.6, { rFwd: 150, rUp: 26 }], [1.2, { rFwd: 140, rUp: 26 }], [1.45, { rFwd: 152, rUp: 26 }], [2.2, { rFwd: 20, rUp: 4 }]], t), look(lookAt(A, hd(K)), 0.5))); face(A, t, [[0, 'stern'], [1.3, 'grumpy']]);
      over(c, A, t, cam, { lx: sml([[1.0, 0], [1.5, 0.5]], t), ly: sml([[0.6, -0.2], [1.2, -0.95]], t), k: 0.6 }); c.position.y -= sm(t, 0.9, 1.6) * 0.45; c.userData.puff(1 - sm(t, 0.9, 1.6) * 0.08, 1 - sm(t, 0.9, 1.6) * 0.1);
      K.pose(ps(idle(t, 0.5, 2), { rFwd: 28, lFwd: 28, rUp: -8, lUp: -8, tilt: sml([[1.0, 0], [1.5, 6]], t) }));
      C(cam, t / d, [5.0, 5.7, -9.6], [4.5, 5.6, -9.2], [-0.5, 5.3, -0.4], [-0.5, 5.4, -0.4], 30); }; },
  // 20 — The clerk pulled his file. It was very thin.
  //   Blocking: (a) the clerk at the filing cabinet: a drawer rolls out, she walks two fingers along the tabs and lifts one folder. (b) back at the counter she holds it up by one corner next to somebody else's file — a brick of paper. His is one sheet.
  //   Camera: (a) across the counter onto the cabinet (lens 30); (b) Emmett's point of view, push in (lens 34).
  (S, cam) => { const E = BUREAU(S, cam); const K = clerk(S, 'flat', [8.9, 0, -6.6], 180); const f = file70(); S.add(f); const fat = mk; const st = new THREE.Group(); S.add(st); for (let i = 0; i < 9; i++) { const p = file70(); p.rotation.x = -Math.PI / 2; p.rotation.z = (i % 3 - 1) * 0.08; p.position.y = i * 0.1; st.add(p); } st.position.set(4.2, 3.15, -3.9);
    return (t, d) => { E.update(t); const cut = d * 0.5, b = t >= cut;
      if (!b) { place(K, 8.9, 0, -6.6, 180); E.drawer(sm(t, 0.2, 0.75)); K.pose(ps(idle(t, 0.5, 2), hit([[0.1, { rFwd: 20 }], [0.5, { rFwd: 84, rUp: -4 }], [1.0, { rFwd: 78, rUp: sml([[0.9, -12], [1.3, 12]], t) }], [1.5, { rFwd: 112, rUp: 4 }]], t), { nod: 14 })); face(K, t, [[0, 'flat'], [1.3, 'eyebrow']]); if (t > 1.3) { hold(f, K, 'R', 0.3, 0, 0); f.visible = true; } else f.visible = false;
        C(cam, t / cut, [2.4, 6.4, -1.6], [3.0, 6.2, -2.2], [8.4, 4.4, -8.4], [8.4, 4.6, -8.4], 26); }
      else { const u = t - cut; place(K, CK[0], 0, CK[2], 0); E.drawer(0); K.pose(ps(idle(t, 0.5, 2), talk(t, 0.3), hit([[0, { rFwd: 60, rUp: -10 }], [0.35, { rFwd: 112, rUp: -24 }]], u), { lFwd: 30, lUp: -8, tilt: 5 })); face(K, t, [[0, 'eyebrow'], [cut + 0.8, 'flat']]); f.visible = true; f.position.set(CK[0] - 1.25, 3.7 + sm(u, 0, 0.35) * 0.5, CK[2] + 1.3); f.rotation.z = Math.sin(t * 3) * 0.12;
        C(cam, u / (d - cut), [-0.2, 5.2, 1.6], [0.4, 5.0, 0.4], [2.7, 4.3, -5.8], [2.8, 4.4, -5.8], 30); } }; },
  // 21 — "Sir. Clouds don't refill."
  //   Blocking: close on the clerk. She pushes her glasses up, looks at him over them, and says it flat.
  //   Camera: face close-up, slow push; jars of clouds soft behind her (lens 38).
  (S, cam) => { const E = BUREAU(S, cam); const K = clerk(S, 'flat');
    return (t, d) => { E.update(t); K.pose(ps(idle(t, 0.5, 2), talk(t), hit([[0, { lFwd: 124, lUp: -26 }], [0.45, { lFwd: 124, lUp: -26 }], [0.8, { lFwd: 26, lUp: -6 }]], t), { nod: sml([[0.4, 8], [0.9, 2]], t), rFwd: 26, rUp: -8 })); face(K, t, [[0, 'flat'], [1.1, 'stern']]);
      faceCam(cam, t / d, hd(K), 0, { dist: 6.0, lens: 38, side: -0.6, up: 0.1 }); }; },
  // 22 — "He's this small because he's nearly used up."
  //   Blocking: Emmett's head at the bottom of the frame tips back to look; above it the cloud — small, caught out — shrinks a little more and looks at the floor.
  //   Camera: from behind the counter, low, up at the cloud with the lamps soft behind (lens 40).
  (S, cam) => { const E = BUREAU(S, cam); const A = em(S, 'flat', CU, 180); const c = CL(S, { s: MINE, seed: 1 });
    return (t, d) => { E.update(t); A.pose(ps(idle(t, 0.5, 1), { nod: sml([[0.2, 0], [0.8, -30]], t), rUp: 3, lUp: 3 })); face(A, t, [[0, 'flat'], [1.3, 'stunned']]);
      over(c, A, t, cam, { lx: sml([[0.9, 0], [1.4, 0.7]], t), ly: sml([[0.5, -0.4], [1.2, -1]], t), k: 0.5, h: 7.0 }); c.userData.puff(1 - sm(t, 0.8, 1.6) * 0.1, 1 - sm(t, 0.8, 1.6) * 0.12);
      C(cam, t / d, [-3.6, 5.6, -7.6], [-3.2, 5.8, -7.0], [-0.6, 6.2, -0.4], [-0.6, 6.5, -0.4], 40); }; },
  // 23 — "And he never rained on you. Look at the times."
  //   Blocking: (a) profile two-shot across the counter: the clerk slides one sheet over to him and taps it. (b) the sheet: RAIN LOG, three entries, each with a red line under it.
  //   Camera: (a) from the side, counter running through frame (lens 26); (b) straight down onto the page, pushing in (lens 40).
  (S, cam) => { const E = BUREAU(S, cam); S.userData.creep = 0; const A = em(S, 'stunned', [0.2, 0, -0.4], 180); const c = CL(S, { s: MINE, seed: 1 }); const K = clerk(S, 'flat', [0.2, 0, -6.6]); const pg = page70(LOG, { glow: 0 }); pg.material = new THREE.MeshBasicMaterial({ map: pg.material.map, color: 0xc4beb0 }); pg.rotation.x = -Math.PI / 2; S.add(pg);   // unlit, slightly dimmed: the log must stay readable under the lamps + bloom
    return (t, d) => { E.update(t); const cut = d * 0.42, b = t >= cut; const sl = sm(t, 0.3, 0.9); if (b) { E.shaft.intensity = 200; E.lamps[2].intensity = 16; } pg.scale.setScalar(b ? 0.62 : 0.42); pg.position.set(0.2, 3.14, b ? -3.6 : lerp(-4.9, -3.5, sl));
      K.pose(ps(idle(t, 0.5, 2), talk(t), hit([[0.2, { rFwd: 40, lean: 0 }], [0.8, { rFwd: 74, lean: 14 }], [1.2, { rFwd: 70, lean: 12 }], [1.4, { rFwd: 76, lean: 12 }]], t), { lFwd: 26, lUp: -8 })); face(K, t, [[0, 'flat'], [1.0, 'stern']]);
      A.pose(ps(idle(t, 0.5, 1), { nod: sml([[0.6, 0], [1.2, 24]], t), lean: sml([[0.8, 0], [1.3, 8]], t), rFwd: 20, lFwd: 20 })); face(A, t, [[0, 'stunned'], [1.2, 'eyebrow']]); over(c, A, t, cam, { ly: -0.9, k: 0.5 }); A.root.visible = !b; K.root.visible = !b; c.visible = !b;
      if (!b) C(cam, t / cut, [-6.0, 7.6, 4.2], [-5.4, 7.2, 3.4], [0.6, 3.6, -4.4], [0.6, 3.5, -4.4], 26); else { const u = (t - cut) / (d - cut); C(cam, u, [0.2, 9.2, -3.0], [0.2, 8.3, -3.1], [0.2, 3.1, -3.62], [0.2, 3.1, -3.62], 40); } }; },
  // 24 — The school play. Four seconds before I cried.     (memory)
  //   Blocking: the stage again, closer. (a) Emmett at eight under the spotlight: his lip goes, his eyes fill. (b) above him the cloud sees it first — swells, goes dark and pours, and now nobody can tell.
  //   Camera: (a) face close-up (lens 40); (b) low from the front of the stage, boy + cloud (lens 30).
  (S, cam) => { const E = STAGE(S, cam); S.userData.look = 'flash'; S.userData.comp = 1.2; E.spot.intensity = 110; const A = mk(S, KID, 'kid', 'nervous', [0, 1.6, -6.5], 0, 0.8); sunCostume70(A); const c = CL(S, { s: 0.85, seed: 1 }); const R = RAIN(S, 110);
    return (t, d) => { E.update(t); const cut = d * 0.44, b = t >= cut; const T0 = cut + 0.15, T1 = cut + 0.75; over(c, A, t, cam, { ly: -0.95, k: 0.6 }); const u = sm(t, T0, T1); c.userData.puff(1 + u * 0.2 + Math.sin(t * 40) * 0.012 * u, 1 + u * 0.1); c.userData.set(u * 0.45); pour(R, c, t, sm(t, T1 - 0.1, T1 + 0.25), 1.62);
      A.pose(ps(idle(t, 0.3, 1), { rUp: 62 - sm(t, 0.5, cut) * 30, lUp: 62 - sm(t, 0.5, cut) * 30, nod: sml([[0.3, 0], [cut, 12]], t), bob: Math.sin(t * 34) * 0.01 * sm(t, 0.4, 1) })); face(A, t, [[0, 'nervous'], [0.7, 'puppyeyes'], [T1 + 0.3, 'tearful']]);
      if (!b) faceCam(cam, t / cut, hd(A), 0, { dist: 5.2, lens: 40, side: 0.5, up: 0.1, look: 0.1 }); else C(cam, (t - cut) / (d - cut), [2.4, 4.4, 2.2], [1.8, 4.6, 1.2], [0, 6.4, -6.5], [0, 6.6, -6.5], 30); }; },
  // 25 — Dad's goodbye. Right before the first tear.      (memory)
  //   Blocking: the hill. Emmett in his dark suit, close: his jaw sets, his eyes go, he looks down — and the rain arrives a beat ahead of it.
  //   Camera: slow push on his face, the cloud in the top of the frame, the mourners soft behind (lens 36).
  (S, cam) => { const E = HILL(S, cam, {}); S.userData.look = 'flash'; S.userData.comp = 1.5; const A = em(S, 'frown', [0, 0, 0], 0, EMMETT_DARK); const c = CL(S, { s: 0.62, seed: 1 }); const R = RAIN(S); const By = mourners(S);
    return (t, d) => { E.update(t); const T0 = d * 0.42, T1 = d * 0.62; over(c, A, t, cam, { ly: -0.95, k: 0.6, h: 6.75 }); const u = sm(t, T0, T1); c.userData.puff(1 + u * 0.2 + Math.sin(t * 40) * 0.012 * u, 1 + u * 0.1); c.userData.set(u * 0.8); pour(R, c, t, sm(t, T1 - 0.1, T1 + 0.25));
      A.pose(ps(idle(t, 0.3, 1), { nod: sml([[0.4, 4], [T0, 16]], t), rFwd: 18, lFwd: 18, rUp: -8, lUp: -8, bob: Math.sin(t * 30) * 0.008 * sm(t, 0.5, T0) })); face(A, t, [[0, 'frown'], [T0 - 0.35, 'puppyeyes'], [T1 + 0.35, 'tearful']]); By.forEach((P, i) => P.U(t, cam, ps(idle(t, 0.5, i), { nod: 12, rFwd: 16, lFwd: 16, rUp: -8, lUp: -8 }), { ly: -0.5, k: 0.5 }));
      C(cam, t / d, [1.3, 5.0, 9.8], [1.0, 5.1, 8.4], [0, 5.0, 0], [0, 5.05, 0], 32); }; },
  // 26 — The date. She had just asked about my father.     (memory)
  //   Blocking: the café table. Lena says something, smiling (we're on Emmett): his smile goes, his eyes fill — and it rains on his half of the table.
  //   Camera: 3/4 close on Emmett, push in; Lena's shoulder soft on the right edge (lens 36).
  (S, cam) => { const E = CANAL(S, cam, { time: 'golden' }); S.userData.look = 'flash'; S.userData.comp = 1.5; const [cx, , cz] = P70.cafe; E.focus(cx, cz); const A = em(S, 'cheerful', [cx - 2.55, 0.2, cz], 90); const L = person(S, LENA, 'lena', 'happy', [cx + 2.55, 0.2, cz], -90, { cs: 1.1, seed: 7 }); const c = CL(S, { s: 0.52, seed: 1 }); const R = RAIN(S);
    return (t, d) => { E.update(t); const T0 = d * 0.45, T1 = d * 0.66; over(c, A, t, cam, { ly: -0.95, k: 0.6, h: 6.9 }); const u = sm(t, T0, T1); c.userData.puff(1 + u * 0.2 + Math.sin(t * 40) * 0.012 * u, 1 + u * 0.1); c.userData.set(u * 0.8); pour(R, c, t, sm(t, T1 - 0.1, T1 + 0.2), 0, { w: 2.2 });
      A.pose(ps(SIT, idle(t, 0.4, 1), { rFwd: 30, lFwd: 30, rUp: -6, lUp: -6, nod: sml([[0.5, 0], [T0, 12]], t) })); face(A, t, [[0, 'cheerful'], [d * 0.24, 'frown'], [T0 - 0.2, 'puppyeyes'], [T1 + 0.3, 'tearful']]); L.U(t, cam, ps(SIT, idle(t, 0.6, 2), talk(t, t < T0 ? 1 : 0), { rFwd: 40, lFwd: 40, rUp: -6, lUp: -6 }), { h: 7.9, lx: -0.6 }); face(L.A, t, [[0, 'happy'], [T1, 'stunned']]);
      faceCam(cam, t / d, hd(A), 58, { dist: 7.0, lens: 34, side: 0, up: 0.2, look: -0.7, push: 1.2 }); }; },
  // 27 — He wasn't raining on me.
  //   Blocking: the Bureau, now. Emmett reads the last line, and his face comes apart quietly; his head comes up.
  //   Camera: from behind the counter, slow push on his face in the light from the round window (lens 38).
  (S, cam) => { const E = BUREAU(S, cam); const A = em(S, 'stunned', CU, 180);
    return (t, d) => { E.update(t); A.pose(ps(idle(t, 0.4, 1), { nod: sml([[0.2, 22], [1.5, -4]], t), rFwd: 20, lFwd: 20, lean: sml([[0.2, 8], [1.4, 0]], t) })); face(A, t, [[0, 'stunned'], [1.1, 'puppyeyes']]);
      faceCam(cam, t / d, hd(A), 180, { dist: 6.0, lens: 38, side: 0.7, up: 0.1, look: 0, push: 1.2 }); }; },
  // 28 — He was raining so nobody would see.
  //   Blocking: the hill, toward the low sun. Emmett is a small dark figure inside a bright column of rain; around him the mourners look at the ground, the sea, each other — nobody is looking at him. Above him, one small cloud is emptying itself.
  //   Camera: low and wide, against the sun, the rain lit from behind; slow push (lens 24). Shadow + scale shot.
  (S, cam) => { const E = HILL(S, cam, { sun: [-50, 44, -260] }); const A = em(S, 'tearful', [0, 0, 0], 0, EMMETT_DARK); const c = CL(S, { s: 0.62, seed: 1 }); const R = RAIN(S, 120, 0xe8f4ff); const By = mourners(S); E.key(1.5, 5, 6, 0.35, 0, 0xffe0c0, 20);
    return (t, d) => { E.update(t); over(c, A, t, cam, { ly: -0.95, dark: 0.7, k: 0.6, h: 6.75 }); c.userData.puff(1.18, 1.08); pour(R, c, t, 1); A.pose(ps(idle(t, 0.3, 1), { nod: 20, rFwd: 18, lFwd: 18, rUp: -8, lUp: -8 }, { bob: Math.abs(Math.sin(t * 8)) * 0.02 }));
      By.forEach((P, i) => P.U(t, cam, ps(idle(t, 0.5, i), { nod: 14, rFwd: 16, lFwd: 16, rUp: -8, lUp: -8, turn: [30, -40, 35, -30, 40, -35][i] }), { ly: -0.5, k: 0.5 }));
      C(cam, t / d, [-1.9, 1.5, 14.5], [-1.2, 1.9, 12], [0, 5.8, 0], [0, 6.1, 0], 24); }; },
  // 29 — I looked up at him. He looked away, like it was nothing.
  //   Blocking: (a) from the cloud's side: Emmett's upturned face, wet-eyed. (b) the cloud, close: it meets his eye for half a second, then turns its whole self to look at the lamps, the jars, anything.
  //   Camera: (a) high angle down onto his face (lens 36); (b) close on the cloud, level (lens 50).
  (S, cam) => { const E = BUREAU(S, cam); const A = em(S, 'puppyeyes', CU, 180); const c = CL(S, { s: MINE, seed: 1 });
    return (t, d) => { E.update(t); const cut = d * 0.42, b = t >= cut; A.pose(ps(idle(t, 0.4, 1), { nod: sml([[0, -8], [0.6, -34]], t), rUp: 3, lUp: 3 })); over(c, A, t, cam, { k: 0.5, h: 7.0, lx: b ? sml([[cut + 0.5, 0], [cut + 0.85, 0.95]], t) : 0, ly: b ? sml([[cut + 0.5, -0.9], [cut + 0.85, 0.35]], t) : -0.9 });
      c.userData.set(0.16); if (b) { c.rotation.y += sml([[cut + 0.6, 0], [cut + 1.1, 0.6]], t); c.position.x += sml([[cut + 0.7, 0], [cut + 1.5, 0.35]], t); }
      if (!b) C(cam, t / cut, [-1.4, 8.6, -4.0], [-1.2, 8.2, -3.6], [-0.6, 4.7, -0.4], [-0.6, 4.8, -0.4], 36); else C(cam, (t - cut) / (d - cut), [-2.6, 7.0, -5.6], [-2.4, 7.0, -5.0], [-0.5, 7.0, -0.7], [-0.4, 7.0, -0.7], 50); }; },
  // 30 — "He has one rain left," the clerk said.
  //   Blocking: the clerk holds up one finger; for the first time her face isn't flat.
  //   Camera: medium close, slow push (lens 34).
  (S, cam) => { const E = BUREAU(S, cam); const K = clerk(S, 'frown');
    return (t, d) => { E.update(t); K.pose(ps(idle(t, 0.5, 2), talk(t, t < d * 0.6 ? 1 : 0), anticipate(t, 0.5), hit([[0.25, { rFwd: 30, rUp: 0 }], [0.55, { rFwd: 132, rUp: 14 }]], t), { lFwd: 26, lUp: -8, tilt: sml([[1.2, 0], [1.8, -5]], t) })); face(K, t, [[0, 'frown'], [d * 0.7, 'softsmile']]);
      faceCam(cam, t / d, hd(K), 0, { dist: 7.2, lens: 34, side: 0.7, up: 0.0, look: -0.5 }); }; },
  // 31 — So I tore up the form.
  //   Blocking: Emmett at the counter holds the TRADE-IN form up in both hands — and rips it down the middle (0.5 s). The halves go wide; scraps flutter.
  //   Camera: from the clerk's side, slightly low, small push (lens 32).
  (S, cam) => { const E = BUREAU(S, cam); const A = em(S, 'determined', CU, 180); const c = CL(S, { s: MINE, seed: 1 }); const pm = new THREE.MeshStandardMaterial({ color: 0xf8f2e0, side: THREE.DoubleSide, roughness: 0.9 }); const H = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 1.5), pm); S.add(m); return m; });
    const bits = [...Array(14)].map((_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.12), pm); S.add(m); return m; });
    return (t, d) => { E.update(t); const T0 = 0.5; A.pose(ps(idle(t, 0.4, 1), anticipate(t, T0), hit([[0, { rFwd: 70, lFwd: 70, rUp: -16, lUp: -16 }], [T0, { rFwd: 74, lFwd: 74, rUp: -16, lUp: -16 }], [T0 + 0.22, { rFwd: 66, lFwd: 66, rUp: 26, lUp: 26 }]], t))); face(A, t, [[0, 'determined'], [T0 + 0.3, 'happy']]); over(c, A, t, cam, { ly: -0.6, k: 0.8, h: 7.0 }); c.position.y += Math.sin(clamp01((t - T0 - 0.1) / 0.5) * Math.PI) * 0.3;
      const hr = hand(A, 'R'), hl = hand(A, 'L'); const k = sm(t, T0, T0 + 0.2); H[0].position.set(lerp((hr[0] + hl[0]) / 2 - 0.31, hr[0], k), hr[1] + 0.5, hr[2] - 0.1); H[1].position.set(lerp((hr[0] + hl[0]) / 2 + 0.31, hl[0], k), hl[1] + 0.5, hl[2] - 0.1); H[0].rotation.z = k * 0.35; H[1].rotation.z = -k * 0.35;
      bits.forEach((m, i) => { const u = t - T0 - i * 0.012; m.visible = u > 0; if (u > 0) { m.position.set(-0.6 + Math.sin(i * 2.4) * (0.3 + u * 1.2), 4.3 + Math.cos(i * 1.7) * 0.4 + u * 0.8 - u * u * 2.2, -1.5 - Math.abs(Math.cos(i)) * u * 0.8); m.rotation.set(u * 7 + i, u * 5, i); } });
      C(cam, t / d, [1.9, 3.9, -7.6], [1.6, 4.0, -7.0], [-0.6, 4.5, -0.6], [-0.6, 4.6, -0.6], 28); }; },
  // 32 — And I walked him home, under my umbrella.
  //   Blocking: toward the setting sun. Emmett comes over the crest of the bridge holding the red umbrella as high as his arm goes — not over himself: over the cloud, which rides underneath it, looking around like a king.
  //   Camera: low and wide from the quay, the bridge a silhouette against the sun, long shadows; slow push (lens 24). Sun + scale shot.
  (S, cam) => { const E = CANAL(S, cam, { time: 'golden', sun: [-60, 52, -260] }); const A = em(S, 'happy', [0, 0, -22], 0); const c = CL(S, { s: MINE, seed: 1 }); const um = umbrella(S, 0xd8402a, 2.3); E.key(1, 6, -6, 0.7, 0, 0xffe0c0, 26);
    return (t, d) => { E.update(t); const z = -21 + t * 2.4; A.root.position.set(0, bridgeY70(z), z); E.focus(0, z); A.pose(ps(WALK(t, 2.4, 1, 30), { rFwd: 0, rUp: 0 }, { rFwd: 122, rUp: -6 })); const p = WALK(t, 2.4, 1, 30); A.pose({ ...p, rFwd: 122, rUp: -6, turn: 10, nod: -8 }); face(A, t, [[0, 'happy'], [1.4, 'chill']]);
      hold(um, A, 'R'); c.position.set(um.position.x, um.position.y + 2.45, um.position.z); c.userData.faceTo(cam); c.userData.bob(t, 0.4); c.userData.look(sml([[0.3, -0.8], [1.3, 0.8], [2.3, 0]], t), 0.1);
      C(cam, t / d, [1.8, 1.3, 8.5], [1.1, 1.8, 5.6], [0, 6.6, -17], [0, 6.9, -16], 26); }; },
];
