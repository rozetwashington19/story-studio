// Episode 070 — My Own Cloud Hates Me — lines 2–16: the rule, three proofs, Emmett and the cloud that only rains on him, three ways to lose it.
import * as THREE from 'three';
import { idle, walk, run, D, hit, talk, lookAt, anticipate, SIT, HUDDLE, umbrella, bolt70, baby70, sunCostume70, R70, P70, bridgeY70 } from '../../engine/kit.js';
import { CANAL, HILL, STAGE, ROOM, C, mk, em, towns, crowdP, person, CL, over, RAIN, pour, wet, swell, MINE, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hw, hn, sml, shake, look, face, hand, hold, allow, WALK, rnd, EMMETT, EMMETT_DARK, KID, LENA, BOSS, TIRED } from './common.js';

const zap = (t, ...ts) => Math.max(...ts.map(t0 => { const u = t - t0; return u > 0 && u < 0.24 ? 1 - u / 0.24 : 0; }));
// bystanders with clouds, standing: [[x, z, ry, face, cloudScale], …]
export const standers = (S, list, i0 = 0, dark = false) => list.map(([x, z, ry, f, cs], i) => { const P = person(S, crowdP(i + i0, dark), 'by' + (i + i0), f, [x, 0, z], ry, { cs, seed: i + i0 + 2, scale: 0.94 + ((i + i0) % 3) * 0.04 }); P.f = f; return P; });

export const SHOTS_A = [
  // 2 — Everybody is born with a cloud.
  //   Blocking: golden hour on Nimbus Quay. Fourteen people cross the quay in both directions, each with a cloud of their own floating over their head (all sizes).
  //   Camera: starts low, looking up at the clouds going by against the sky, cranes up and back over the crowd; bridge + canal houses + the Bureau's dome behind (lens 22). Scale shot (crowd).
  (S, cam) => { const E = CANAL(S, cam, { time: 'golden' }); const LN = [[-3, 1, 3, 3.0], [1.5, -1, 2, 2.7], [6, 1, 3, 3.3], [10.5, -1, 2, 2.9], [15, 1, 2, 3.1]]; const W = []; let n = 0; LN.forEach(([z, dir, cnt, v], l) => { for (let k = 0; k < cnt; k++) { const i = n++; const x0 = (-dir * 6) + (k - (cnt - 1) / 2) * 9.5 + (l % 2) * 2; const P = person(S, crowdP(i), 'w' + i, ['happy', 'classic', 'cheerful', 'chill', 'happy', 'flat', 'cheerful'][i % 7], [x0, 0, z], dir * 90, { cs: [1.0, 1.35, 0.8, 1.15, 1.5, 0.9, 1.2][(i * 3) % 7], seed: i + 1, scale: 0.94 + (i % 3) * 0.04 }); W.push({ P, dir, x0, v }); } });
    return (t, d) => { E.update(t); W.forEach(({ P, dir, x0, v }, i) => { P.A.root.position.x = x0 + dir * v * (t + 0.6); P.U(t + i * 0.37, cam, WALK(t + i * 0.37, v, P.A.s), { lx: dir * 0.5 }); });
      C(cam, t / d, [-2.4, 1.3, 21.5], [0.6, 5.2, 26.5], [0, 7.0, 4], [0, 6.0, 0], 22); }; },
  // 3 — Babies get tiny ones. They thunder at three in the morning.
  //   Blocking: a nursery at night. A baby in the crib; over it a cloud the size of a fist, dark and furious, throwing tiny lightning (1.5 s, 2.1 s, 3.1 s). (b) the father in the doorway, wrecked; his own cloud is asleep.
  //   Camera: (a) push in on the crib + the tiny storm (lens 30); (b) 3/4 on the father's face, the hall light behind him (lens 30).
  (S, cam) => { const E = ROOM(S, cam, { mode: 'nursery' }); const [cx, , cz] = R70.crib; const b = baby70({ wrap: 0xfff0a8 }); b.position.set(cx - 0.4, R70.cribTop + 0.4, cz); S.add(b); const c = CL(S, { s: 0.2, seed: 5 }); const bolt = bolt70(S); const P = person(S, TIRED, 'tired', 'exhausted', R70.door, -122, { cs: 0.9, seed: 3 }); E.key(2.8, 5.4, 0.6, 1.3, 0, 0xdfe6ff, 12);
    return (t, d) => { E.update(t); const cut = d * 0.6, k = zap(t, 1.2, 1.75, 2.3 + 0.55, 3.4); c.position.set(cx - 0.3 + Math.sin(t * 23) * 0.03, 4.9, cz); c.userData.faceTo(cam); c.userData.bob(t, 0.5); c.userData.look(0, -0.6); c.userData.set(0.8); c.userData.puff(1 + k * 0.35, 1 + k * 0.25); bolt.userData.zap([cx - 0.3, 4.76, cz + 0.05], [cx - 0.1, 3.2, cz + 0.2], k, Math.floor(t * 8)); b.rotation.x = Math.sin(t * 14) * 0.05 * (k > 0 ? 1 : 0.3);
      P.U(t, cam, ps(idle(t, 0.5, 2), { lean: 3, nod: 2 + k * 8, rUp: 6, lUp: 6, bodyTilt: -4, bob: -k * 0.05 }, look(lookAt(P.A, [cx, 4.6, cz]), 0.5)), { k: 0.3, ly: -0.2 }); P.c.userData.blink(1); P.c.rotation.z = 0.25; face(P.A, t, [[0, 'exhausted'], [cut + 0.5, 'drowsy']]);
      if (t < cut) C(cam, t / cut, [2.8, 4.9, 2.8], [1.7, 4.6, 1.5], [cx - 0.2, 4.1, cz], [cx - 0.2, 4.3, cz], 30); else faceCam(cam, (t - cut) / (d - cut), hd(P.A, 0.6), -104, { dist: 7.0, lens: 30, side: 0.3, up: 0.1, look: 0 }); }; },
  // 4 — My boss has lightning. Meetings are short.
  //   Blocking: a meeting room. The boss at the far end of the table under a big black cloud, jabbing a finger at the PROFITS chart (it points down). The cloud cracks a bolt into the table (0.55 s); three employees leave their chairs and run for the door.
  //   Camera: low over the near end of the table, slow push; shake on the bolt (lens 24).
  (S, cam) => { const E = ROOM(S, cam, { mode: 'office' }); S.userData.creep = 0; const B = person(S, BOSS, 'boss', 'scold', R70.boss, 0, { cs: 1.3, seed: 2 }); const bolt = bolt70(S); const seats = [0, 1, 3].map(i => R70.seats[i]), ends = [[-6.2, 5.0], [7.3, -0.4], [6.4, 5.4]];
    const Em = seats.map(([x, z], i) => mk(S, crowdP(i + 2), 'emp' + i, 'nervous', [x, 0.2, z], x < 0 ? 90 : -90));
    return (t, d) => { E.update(t); const T0 = 0.55, k = zap(t, T0, T0 + 0.4);
      B.U(t, cam, ps(idle(t, 0.6, 1), talk(t), hit([[0, { rFwd: 30, rUp: 10 }], [T0 - 0.12, { rFwd: 96, rUp: 6, lean: 8 }], [T0 + 0.5, { rFwd: 84, lean: 4 }], [1.7, { rFwd: 20, rUp: 6 }]], t)), { dark: 0.88, ly: -0.5 }); B.c.userData.puff(1 + k * 0.2, 1 + k * 0.15); face(B.A, t, [[0, 'scold'], [1.75, 'eyebrow'], [2.2, 'flat']]);
      bolt.userData.zap([B.c.position.x, B.c.position.y - 0.6, B.c.position.z + 0.7], [0.3, 2.9, -2.4], k, Math.floor(t * 9));
      Em.forEach((A, i) => { const [sx, sz] = seats[i], [ex, ez] = ends[i]; const t0 = T0 + 0.22 + i * 0.13, u = sm(t, t0, t0 + 0.9), mv = u > 0.01 && u < 0.985; if (u <= 0.01) { place(A, sx, 0.2, sz, sx < 0 ? 90 : -90); A.pose(ps(SIT, idle(t, 0.5, i), { rFwd: 40, lFwd: 40 }, look(lookAt(A, hd(B.A)), 0.7), t > T0 ? { bob: 0.25, rUp: 16, lUp: 16, rFwd: 70, lFwd: 70 } : {})); }
        else { place(A, lerp(sx, ex, u), 0, lerp(sz, ez, u), Math.atan2(ex - sx, ez - sz) / D); A.pose(mv ? ps(run(t + i, 1.9, 46), { rUp: 30, lUp: 30 }) : ps(idle(t, 1.5, i), { rUp: 70, lUp: 70, lean: 6 })); } face(A, t, [[0, 'nervous'], [T0, 'terror']]); });
      C(cam, t / d, [-1.2, 6.3, 6.7], [-0.8, 6.0, 6.3], [0, 4.2, -4], [0, 4.4, -4], 18); shake(cam, t, T0, 1.2); shake(cam, t, T0 + 0.4, 0.6); }; },
  // 5 — And when two people fall in love, their clouds rain on each other. It's disgusting.
  //   Blocking: toward the low sun. A couple on the crest of the bridge, hands joined; their two clouds drift together above them, blush pink and rain on both — they love it. (b, "It's disgusting") Emmett in the foreground on the quay, deadpan; beside his head his own tiny cloud glances at them, then at him.
  //   Camera: (a) low from the quay up at the bridge against the sun (lens 28); (b) close on Emmett, the couple soft behind him (lens 36).
  (S, cam) => { const E = CANAL(S, cam, { time: 'golden', sun: [-70, 62, -260] }); E.focus(0, -10); const y = bridgeY70(-15); const A = mk(S, crowdP(3), 'lovA', 'happy', [-2.3, y, -15], 90), B = mk(S, crowdP(5), 'lovB', 'cheerful', [2.3, y, -15], -90); allow(S, ['lovA', 'lovB']); const cA = CL(S, { s: 1.05, seed: 4 }), cB = CL(S, { s: 0.95, seed: 6 }); const R = RAIN(S, 110, 0xffc4e0); const pink = new THREE.Color(0xffb4d6), wh = new THREE.Color(0xffffff);
    const Em = em(S, 'unimpressed', [3.4, 0, 5], 0); const c = CL(S, { s: MINE, seed: 1 }); E.key(1, 6, 11, 0.5, 0, 0xffe0c0, 30);
    return (t, d) => { E.update(t); const cut = d * 0.66, b = t >= cut; const m = sm(t, 0.2, 1.5), r = sm(t, 1.5, 2.2);
      cA.position.set(lerp(-6.5, -1.3, m), y + 8.3, -15.2); cB.position.set(lerp(6.5, 1.3, m), y + 8.5, -15); [cA, cB].forEach((q, i) => { q.userData.faceTo(cam); q.userData.bob(t + i, 1); q.userData.look(i ? -0.8 : 0.8, -0.1); q.userData.mat.color.copy(wh).lerp(pink, sm(t, 1.0, 1.8)); q.userData.puff(1 + r * 0.08, 1); }); R.update(t, [0, y + 7.9, -15], r, { w: 7.4, d: 1.6, floor: y + 0.1 });
      const hop = Math.abs(Math.sin(t * 6)) * 0.12 * r; A.pose(ps(idle(t, 1, 1), { rFwd: 62, lFwd: 62, rUp: -8, lUp: -8, nod: -8 * r, bob: hop })); B.pose(ps(idle(t, 1, 2), { rFwd: 62, lFwd: 62, rUp: -8, lUp: -8, nod: -8 * r, bob: hop })); face(A, t, [[0, 'happy'], [1.7, 'beam']]); face(B, t, [[0, 'cheerful'], [1.9, 'gleeful']]);
      Em.root.visible = b; c.visible = b; if (b) { const u = t - cut; Em.pose(ps(idle(t, 0.6, 3), { turn: sml([[0, -24], [0.5, 0]], u), rUp: 4, lUp: 4 })); face(Em, t, [[0, 'unimpressed'], [cut + 1.1, 'flat']]); over(c, Em, t, cam, { dx: 1.75, h: 5.15, dz: 0.4, lx: sml([[0, -0.9], [0.7, -0.9], [1.0, 0.9]], u), ly: -0.1 }); faceCam(cam, u / (d - cut), hd(Em), 0, { dist: 7.2, lens: 36, side: 0.9, up: 0.1 }); }
      else C(cam, t / cut, [1.8, 1.5, 9.5], [1.0, 2.1, 6.4], [0, y + 5.0, -15], [0, y + 5.6, -15], 28); }; },
  // 6 — I'm Emmett. I'm thirty four.
  //   Blocking: Emmett walks off the bridge toward us in his yellow raincoat, hands in pockets, deadpan; a small nod hello.
  //   Camera: medium, backing away with him, tight enough that we don't see what floats over his head yet (lens 40).
  (S, cam) => { const E = CANAL(S, cam, { time: 'golden' }); const A = em(S, 'flat', [0, 0, -2], 0);
    return (t, d) => { E.update(t); const z = -2 + t * 2.4; A.root.position.z = z; E.focus(0, z); A.pose(ps(WALK(t, 2.4, 1, 30), { rUp: 2, lUp: 2 }, hit([[d * 0.5, { nod: 0 }], [d * 0.5 + 0.2, { nod: 9 }], [d * 0.5 + 0.5, { nod: 0 }]], t))); face(A, t, [[0, 'flat'], [d * 0.55, 'chill']]);
      C(cam, t / d, [1.3, 4.3, z + 9.6], [1.3, 4.3, z + 9.0], [0, 4.2, z], [0, 4.2, z], 40); }; },
  // 7 — And my cloud is the smallest one in town.
  //   Blocking: Emmett stops; the camera tilts up to it — a cloud the size of a sofa cushion, pleased to be noticed. Two neighbours stroll by behind him under clouds five times the size.
  //   Camera: low 3/4, tilting up from his face to the cloud with the sky behind (lens 26).
  (S, cam) => { const E = CANAL(S, cam, { time: 'golden' }); const A = em(S, 'flat', [0, 0, 4], 0); const c = CL(S, { s: MINE, seed: 1 }); const P1 = person(S, crowdP(1), 'n1', 'happy', [-9, 0, -1], 90, { cs: 1.55, seed: 8 }), P2 = person(S, crowdP(4), 'n2', 'cheerful', [10, 0, -4.2], -90, { cs: 1.4, seed: 9 });
    return (t, d) => { E.update(t); E.focus(0, 2); A.pose(ps(idle(t, 0.8, 1), { rUp: 3, lUp: 3 }, look({ turn: 0, nod: -26 * sm(t, 0.5, 1.1) }, 1))); face(A, t, [[0, 'flat'], [1.3, 'unimpressed']]); over(c, A, t, cam, { ly: -0.7, k: 1.2 }); c.position.y += Math.sin(clamp01((t - 1.1) / 0.5) * Math.PI) * 0.35;
      P1.A.root.position.x = -9 + t * 2.6; P1.U(t, cam, WALK(t, 2.6), { lx: 0.4 }); P2.A.root.position.x = 10 - t * 2.4; P2.U(t + 1, cam, WALK(t + 1, 2.4), { lx: -0.4 });
      const k = sm(t, 0.15, d * 0.8); C(cam, 0, [3.6, 2.2, 15.5], [0, 0, 0], [0, 4.4 + k * 2.2, 4], [0, 0, 0], 26); }; },
  // 8 — He has rained eleven times in my whole life.   (THE HOOK plays this shot from 1.0 s)
  //   Blocking: the middle of the quay. The little cloud shivers, goes dark (0.45 s) and lets go (0.85 s): a column of rain exactly one Emmett wide. He looks up, then stands there and takes it. Three neighbours under big dry clouds stop and stare.
  //   Camera: low and wide from his left, sky and the lit rain column, slow push (lens 24).
  (S, cam) => { const E = CANAL(S, cam, { time: 'golden', sun: [-150, 80, -40] }); const A = em(S, 'flat', [0, 0, 4], 0); const c = CL(S, { s: MINE, seed: 1 }); const R = RAIN(S); const W = wet(S, 0, 4.3, 2.3); const By = standers(S, [[-7.4, 0.5, 60, 'eyebrow', 1.3], [7.6, -0.6, -55, 'stunned', 1.1], [5.6, 10.5, -150, 'whoa', 1.2]]); E.focus(0, 4);
    return (t, d) => { E.update(t); const r = sm(t, 0.85, 1.15); over(c, A, t, cam, { ly: -0.8 }); swell(c, t, 0.35, 0.85); pour(R, c, t, r); W(sm(t, 0.9, 1.8));
      A.pose(ps(idle(t, 0.6, 1), hit([[0.3, { nod: 0, rUp: 3, lUp: 3 }], [0.6, { nod: -28 }], [1.1, { nod: -28 }], [1.5, { nod: 6, lean: 4, rUp: 1, lUp: 1 }]], t), { bob: -0.05 * r })); face(A, t, [[0, 'flat'], [0.5, 'eyebrow'], [1.2, 'unimpressed']]);
      By.forEach((P, i) => { P.U(t, cam, ps(idle(t, 0.8, i), look(lookAt(P.A, hd(A)), 0.9), i === 0 ? hit([[1.3, { rFwd: 0 }], [1.6, { rFwd: 80, rUp: 8 }]], t) : {}), { lx: i ? -0.5 : 0.6 }); });
      C(cam, t / d, [-6.4, 1.3, 21.5], [-4.8, 1.8, 19], [0, 5.4, 4], [0, 5.1, 4], 24); }; },
  // 9 — Every time on me. Every time at the worst moment.
  //   Blocking: (a) close: Emmett soaked under the streaks, eyes rolling up at it. (b) from above the quay: one small wet circle with a man in it; around it five dry neighbours under five dry clouds, one pointing.
  //   Camera: (a) face close-up (lens 38); (b) high 3/4 angle, drifting (lens 24).
  (S, cam) => { const E = CANAL(S, cam, { time: 'golden', sun: [-150, 80, -40] }); const A = em(S, 'unimpressed', [0, 0, 4], 0); const c = CL(S, { s: MINE, seed: 1 }); const R = RAIN(S); const W = wet(S, 0, 4.3, 2.3); W(1); E.focus(0, 4);
    const By = standers(S, [[-7.4, 0.5, 60, 'eyebrow', 1.3], [7.6, -0.6, -55, 'smug', 1.1], [10, 6.5, -100, 'cheerful', 1.2], [-9.6, 7, 100, 'whoa', 0.95], [0.6, -5, 0, 'happy', 1.4]]);
    return (t, d) => { E.update(t); const cut = d * 0.47, b = t >= cut; over(c, A, t, cam, { ly: -0.8, dark: 0.85 }); c.userData.puff(1.2, 1.1); pour(R, c, t, 1);
      A.pose(ps(idle(t, 0.5, 1), { nod: b ? 8 : sml([[0, 4], [0.6, -18], [1.4, 4]], t), lean: 3, rUp: 1, lUp: 1 })); face(A, t, [[0, 'unimpressed'], [cut, 'grumpy']]);
      By.forEach((P, i) => P.U(t, cam, ps(idle(t, 0.8, i), look(lookAt(P.A, hd(A)), 0.9), i === 0 ? { rFwd: 80, rUp: 8 } : i === 3 ? { rFwd: 120, rUp: -10 } : {}), { lx: i % 2 ? -0.5 : 0.6 }));
      if (!b) faceCam(cam, t / cut, hd(A), 0, { dist: 6.2, lens: 38, side: 0.7, up: 0.3, look: 0.2 }); else { const u = (t - cut) / (d - cut); C(cam, u, [3.4, 13, 19], [2.4, 13.8, 17.8], [0, 2.4, 4], [0, 2.6, 4], 24); } }; },
  // 10 — My school play. In front of everyone.
  //   Blocking: a school stage, years ago. Emmett at eight, dressed as the sun, arms out, in the spotlight — and his cloud (a good deal bigger back then) rains on him indoors. Two flower kids turn to stare. The audience is rows of dark heads under dim clouds.
  //   Camera: from the back of the audience over the heads, pushing toward the stage (lens 26).
  (S, cam) => { const E = STAGE(S, cam); const A = mk(S, KID, 'kid', 'terror', [0, 1.6, -6.5], 0, 0.8); sunCostume70(A); const c = CL(S, { s: 0.85, seed: 1 }); const R = RAIN(S, 110); const W = wet(S, 0, -6.2, 2.4, 1.63); const F = [[-5.4, 0xff7ab0, 'whoa'], [5.4, 0xc88aff, 'stunned']].map(([x, col, f], i) => { const K = mk(S, crowdP(i + 7), 'fl' + i, f, [x, 1.6, -7.2], x < 0 ? 20 : -20, 0.78); sunCostume70(K, col); return K; });
    return (t, d) => { E.update(t); over(c, A, t, cam, { ly: -0.8, dark: 0.4 }); c.userData.puff(1.15, 1.08); pour(R, c, t, sm(t, 0, 0.3), 1.62); W(sm(t, 0.2, 1));
      A.pose(ps(idle(t, 0.3, 1), { rUp: 62, lUp: 62, nod: sml([[0.4, 0], [1.0, 14]], t), bob: Math.sin(t * 30) * 0.008 })); face(A, t, [[0, 'terror'], [1.1, 'wince']]); F.forEach((K, i) => K.pose(ps(idle(t, 0.8, i + 2), { rUp: 40, lUp: 40 }, look(lookAt(K, hd(A)), sm(t, 0.3 + i * 0.25, 0.7 + i * 0.25)))));
      C(cam, t / d, [0, 5.7, 11.4], [0, 5.9, 9.0], [0, 5.6, -6.5], [0, 5.9, -6.5], 26); }; },
  // 11 — The day we said goodbye to my dad.
  //   Blocking: a green hill above the sea, an old oak, a framed photo on an easel between two white wreaths (foreground). Emmett in a dark suit at the front of a small group in black. Their clouds hang still and dry; his is the only one raining.
  //   Camera: low and wide past a wreath, the oak and the sky above them, slow push (lens 22). Scale shot (small figures, big sky).
  (S, cam) => { const E = HILL(S, cam, {}); const A = em(S, 'frown', [0, 0, 0], 0, EMMETT_DARK); const c = CL(S, { s: 0.62, seed: 1 }); const R = RAIN(S); const By = standers(S, [[-10, -2.5, 18, 'frown', 1.2], [-5.2, -5.2, 8, 'sad', 1.0], [5.2, -5.2, -8, 'weepy', 1.3], [10, -2.5, -18, 'frown', 0.95], [-14.6, 0.6, 30, 'sad', 1.1], [14.6, 0.6, -30, 'frown', 1.25]], 0, true);
    return (t, d) => { E.update(t); over(c, A, t, cam, { ly: -0.8, dark: 0.8 }); c.userData.puff(1.15, 1.08); pour(R, c, t, sm(t, 0.1, 0.5)); A.pose(ps(idle(t, 0.4, 1), { nod: 16, rFwd: 18, lFwd: 18, rUp: -8, lUp: -8 })); By.forEach((P, i) => P.U(t, cam, ps(idle(t, 0.5, i), { nod: 12, rFwd: 16, lFwd: 16, rUp: -8, lUp: -8 }, i === 2 ? { nod: 22 } : {}), { ly: -0.5, k: 0.5 }));
      C(cam, t / d, [-2.6, 2.0, 19.5], [-1.6, 2.4, 16.6], [0, 6.0, 0], [0, 5.8, 0], 22); }; },
  // 12 — My first date. Only my side of the table.
  //   Blocking: a café table by the canal rail. Emmett (left) and Lena (right), cups between them. His cloud pours on his half of the table; her half is bone dry. She freezes, then hides a laugh behind her hand. (b) close on Emmett, dripping, deadpan.
  //   Camera: (a) two-shot square on the table, canal houses behind (lens 28); (b) 3/4 close on him (lens 36).
  (S, cam) => { const E = CANAL(S, cam, { time: 'golden' }); const [cx, , cz] = P70.cafe; E.focus(cx, cz); const A = em(S, 'cheerful', [cx - 2.55, 0.2, cz], 90); const L = person(S, LENA, 'lena', 'happy', [cx + 2.55, 0.2, cz], -90, { cs: 1.1, seed: 7 }); const c = CL(S, { s: 0.52, seed: 1 }); const R = RAIN(S); const W = wet(S, cx - 2.2, cz + 0.2, 2.2);
    return (t, d) => { E.update(t); const cut = d * 0.6, b = t >= cut; over(c, A, t, cam, { ly: -0.8, h: 6.9 }); swell(c, t, 0.0, 0.3); pour(R, c, t, sm(t, 0.3, 0.55), 0, { w: 2.2 }); W(sm(t, 0.4, 1.2));
      A.pose(ps(SIT, idle(t, 0.4, 1), { rFwd: 30, lFwd: 30, rUp: -6, lUp: -6, nod: sml([[0.5, 0], [0.9, 8]], t) })); face(A, t, [[0, 'cheerful'], [0.55, 'stunned'], [1.2, 'flat']]);
      L.U(t, cam, ps(SIT, idle(t, 0.6, 2), hit([[0.7, { rFwd: 46, lFwd: 46, rUp: -6, lUp: -6, lean: 0 }], [1.0, { rFwd: 46, lFwd: 46, lean: -8 }], [1.5, { rFwd: 128, lFwd: 46, rUp: -24, lean: -2 }]], t), { bob: t > 1.5 ? Math.abs(Math.sin(t * 14)) * 0.03 : 0 }), { lx: -0.7, h: 7.9 }); face(L.A, t, [[0, 'happy'], [0.75, 'stunned'], [1.5, 'gleeful']]);
      if (!b) C(cam, t / cut, [cx, 4.6, cz + 17], [cx, 4.8, cz + 15], [cx, 5.0, cz], [cx, 5.0, cz], 28); else faceCam(cam, (t - cut) / (d - cut), hd(A), 58, { dist: 7.2, lens: 36, side: 0, up: 0.2, look: -0.8 }); }; },
  // 13 — So I tried to lose him.
  //   Blocking: Emmett, still dripping, jabs a finger up at the cloud. The cloud looks anywhere else.
  //   Camera: low angle past his shoulder up at the cloud against the sky (lens 30).
  (S, cam) => { const E = CANAL(S, cam, { time: 'golden' }); const A = em(S, 'grumpy', [0, 0, 4], 0); const c = CL(S, { s: MINE, seed: 1 }); E.focus(0, 4);
    return (t, d) => { E.update(t); A.pose(ps(idle(t, 0.6, 1), anticipate(t, 0.45), hit([[0.2, { rFwd: 0, nod: -10 }], [0.5, { rFwd: 150, rUp: 10, nod: -26, lean: -4 }], [0.9, { rFwd: 142, rUp: 10, nod: -26 }], [1.15, { rFwd: 152, rUp: 10, nod: -26 }]], t), talk(t, 0.5))); face(A, t, [[0, 'grumpy'], [0.5, 'stern']]);
      over(c, A, t, cam, { lx: sml([[0.3, 0], [0.8, 0.95]], t), ly: sml([[0.3, -0.7], [0.8, 0.5]], t), dx: sml([[0.6, 0], [1.6, 0.9]], t) });
      C(cam, t / d, [2.9, 2.5, 11.6], [2.4, 2.8, 10.6], [0.2, 5.5, 4], [0.3, 5.7, 4], 30); }; },
  // 14 — I ran. He's faster than he looks.
  //   Blocking: Emmett sprints along the quay (left to right). The cloud, leaning into it like a little comet, catches up, passes him and waits ahead, looking back. He sees it and his face drops.
  //   Camera: tracking alongside at speed, canal + houses streaking by (lens 26).
  (S, cam) => { const E = CANAL(S, cam, { time: 'golden' }); const A = em(S, 'determined', [-8, 0, 6], 90); const c = CL(S, { s: MINE, seed: 1 });
    return (t, d) => { E.update(t); const x = -8 + t * 11.5; A.root.position.x = x; E.focus(x, 6); A.pose(ps(run(t, 1.85, 46), { turn: sml([[0.5, 0], [0.75, -60], [1.1, -60], [1.3, 0]], t) })); face(A, t, [[0, 'determined'], [0.75, 'smug'], [1.45, 'stunned']]);
      const cxp = x - 4.2 + 8.6 * sm(t, 0.7, 1.5); c.position.set(cxp, 6.7, 6); c.userData.faceTo(cam); c.userData.bob(t * 3, 0.6); c.rotation.z = -0.35 * (1 - sm(t, 1.4, 1.8)); c.userData.look(sml([[1.3, 0.9], [1.7, -0.9]], t), -0.2); c.userData.puff(1.15 - sm(t, 1.4, 1.8) * 0.15, 0.9 + sm(t, 1.4, 1.8) * 0.1);
      C(cam, 0, [x + 2.5, 3.2, 22], [0, 0, 0], [x + 1.6, 4.6, 6], [0, 0, 0], 26); }; },
  // 15 — I bought an umbrella. He got under it.
  //   Blocking: Emmett snaps a red umbrella open over his head (0.4 s) and smirks. The cloud drops out of the sky, swings round the rim and tucks itself in under the canopy, cheek to cheek with him. Blink.
  //   Camera: medium from the front, slow push (lens 30).
  (S, cam) => { const E = CANAL(S, cam, { time: 'golden' }); const A = em(S, 'smug', [0, 0, 4], 0); const c = CL(S, { s: MINE, seed: 1 }); const um = umbrella(S, 0xd8402a, 2.3); E.focus(0, 4);
    return (t, d) => { E.update(t); A.pose(ps(idle(t, 0.6, 1), hit([[0, { rFwd: 30, rUp: -10 }], [0.4, { rFwd: 66, rUp: -22 }]], t), { turn: sml([[1.9, 0], [2.2, 20]], t) })); face(A, t, [[0, 'smug'], [2.15, 'flat']]); hold(um, A, 'R'); um.children[0].scale.set(hn([[0.2, 0.12], [0.5, 1]], t), 1, hn([[0.2, 0.12], [0.5, 1]], t));
      const k = sm(t, 0.9, 1.9); const P0 = [0.4, 9.6, 3.8], P1 = [3.6, 8.0, 5.2], P2 = [1.75, 5.55, 4.7]; const a = lerp3(P0, P1, Math.min(1, k * 2)), p = k < 0.5 ? a : lerp3(P1, P2, (k - 0.5) * 2); c.position.set(...p); c.userData.faceTo(cam); c.userData.bob(t, 0.5); c.userData.look(sml([[1.9, 0], [2.2, -0.9]], t), 0); c.userData.puff(1, 1 - sm(t, 1.6, 1.9) * 0.12);
      C(cam, t / d, [-1.6, 4.6, 14.2], [-1.1, 4.9, 12.4], [0.5, 5.4, 4], [0.6, 5.5, 4], 30); }; },
  // 16 — I hid under a bridge. He waited six hours.
  //   Blocking: night. (a) Emmett hunched in a rowing boat under the arch, hugging his knees, peeking up and out — pleased with himself. (b) on the parapet right above him: the cloud, sitting, looking down over the edge. Patient. Stars, moon, lit windows.
  //   Camera: (a) at water level looking into the arch (lens 30); (b) from beside the bridge up at the cloud against the night sky (lens 34).
  (S, cam) => { const E = CANAL(S, cam, { time: 'night' }); const A = em(S, 'nervous', [0.4, -2.15 - 1.5, -15], 90); const c = CL(S, { s: MINE, seed: 1 }); E.key(5.5, 0.2, -14.4, 1.6, 0, 0xffc880, 18); E.key(6.5, 6.4, -12, 0.5, 1, 0xbcd0ff, 18);
    return (t, d) => { E.update(t); const cut = d * 0.5, b = t >= cut; A.root.position.y = E.boats[3].position.y - 1.5 + 0.15; A.pose(ps(HUDDLE, idle(t, 0.5, 1), { nod: sml([[0.2, -20], [0.7, -52]], t), turn: sml([[0.8, 0], [1.2, 16]], t) })); face(A, t, [[0, 'nervous'], [0.9, 'smug']]);
      c.position.set(4.3, bridgeY70(-15) + 1.35 + 0.33, -15); c.userData.faceTo([14, 5, -6]); c.userData.bob(t, 0.25); c.position.y += Math.abs(Math.sin(t * 5)) * 0.05; c.userData.look(0.2, -0.95); c.rotation.z = 0.12;
      if (!b) C(cam, t / cut, [13.5, -0.7, -13.2], [11.4, -0.9, -13.8], [0.4, 0.1, -15], [0.4, 0.2, -15], 30); else C(cam, (t - cut) / (d - cut), [11.5, 6.6, -8.2], [10.6, 6.2, -9], [4.3, 4.6, -15], [4.3, 4.7, -15], 34); }; },
];
