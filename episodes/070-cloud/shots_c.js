// Episode 070 — My Own Cloud Hates Me — lines 33–43: two years later, the last rain he never spent, and three in the morning.
import * as THREE from 'three';
import { idle, D, hit, talk, lookAt, anticipate, SIT, sob, bolt70, baby70, R70 } from '../../engine/kit.js';
import { ROOM, C, mk, em, person, CL, over, RAIN, pour, swell, MINE, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hw, hn, sml, shake, look, face, hand, hold, allow, EMMETT_HOME, LENA_BED, NURSE } from './common.js';

const zap = (t, ...ts) => Math.max(...ts.map(t0 => { const u = t - t0; return u > 0 && u < 0.24 ? 1 - u / 0.24 : 0; }));
const EP = [1.0, 0, -4.9], NP = [4.6, 0, -1.4];       // Emmett / nurse marks in the ward
const CRADLE = { rFwd: 66, lFwd: 66, rUp: -24, lUp: -24 };
// the ward with everybody in it: Lena in bed, Emmett beside it, the baby with whoever holds it
function ward(S, cam, { holder = 'lena', nurse = false, ef = 'happy', lf = 'happy', ery = -70 } = {}) { const E = ROOM(S, cam, { mode: 'ward' }); S.userData.creep = 0; const [bx, by, bz] = R70.bed; const L = person(S, LENA_BED, 'lena', lf, [bx, by - 1.5, bz - 0.3], 0, { cs: 1.1, seed: 7 }); const A = em(S, ef, EP, ery, EMMETT_HOME); const c = CL(S, { s: MINE, seed: 1 }); const b = baby70({ wrap: 0xffd8e4 }); b.scale.setScalar(0.8); S.add(b); const m = CL(S, { s: 0.18, seed: 9 }); allow(S, ['emmett', 'lena']);
  const N = nurse ? person(S, NURSE, 'nurse', 'happy', NP, -128, { cs: 1.0, seed: 5 }) : null;
  const baby = (t) => { const H = holder === 'lena' ? L.A : A; const r = hand(H, 'R'), l = hand(H, 'L'); const ry = H.root.rotation.y, fx = Math.sin(ry), fz = Math.cos(ry); b.position.set((r[0] + l[0]) / 2 - fx * 0.15, (r[1] + l[1]) / 2 + 0.12, (r[2] + l[2]) / 2 - fz * 0.15); b.rotation.y = ry; m.position.set(b.position.x + fz * 1.0 + fx * 0.35, b.position.y + 0.8, b.position.z - fx * 1.0 + fz * 0.35); m.userData.faceTo(cam); m.userData.bob(t + 2, 0.35); m.userData.look(0, -0.6); };
  return { E, L, A, c, b, m, N, baby }; }

export const SHOTS_C = [
  // 33 — Two years later, Lena and I had a daughter.
  //   Blocking: a hospital room at golden hour, IT'S A GIRL on the wall, balloons. Lena sitting up in bed with the baby in her arms; Emmett beside the bed, leaning in; three clouds over three heads — hers, his, and a brand-new one. (b) close on Lena looking down at the baby.
  //   Camera: (a) wide push from the foot of the bed (lens 22); (b) her face (lens 36).
  (S, cam) => { const W = ward(S, cam, { ef: 'beam' }); const { E, L, A, c } = W;
    return (t, d) => { E.update(t); const cut = d * 0.56, b = t >= cut; L.U(t, cam, ps(SIT, idle(t, 0.5, 2), CRADLE, { nod: 14, tilt: Math.sin(t * 1.5) * 3 }), { lx: 0.3, ly: -0.7, k: 0.6 }); face(L.A, t, [[0, 'happy'], [cut + 0.5, 'softsmile']]);
      A.pose(ps(idle(t, 0.7, 1), { lean: 4, nod: 2, rFwd: 30, lFwd: 30, rUp: -8, lUp: -8 }, look(lookAt(A, hd(L.A, 0)), 0.3))); face(A, t, [[0, 'beam'], [1.2, 'happy']]); over(c, A, t, cam, { lx: -0.7, ly: -0.6 }); W.baby(t);
      if (!b) C(cam, t / cut, [-6.6, 5.8, 6.0], [-5.8, 5.4, 4.8], [-1.0, 4.4, -5.4], [-1.0, 4.4, -5.4], 22); else faceCam(cam, (t - cut) / (d - cut), hd(L.A), 0, { dist: 6.4, lens: 36, side: 0.9, up: 0.2, look: -0.4 }); }; },
  // 34 — Her cloud is the size of a marshmallow.
  //   Blocking: close on the baby in Lena's arms. Over her: a cloud you could lose in a cup of cocoa. It blinks. It yawns.
  //   Camera: tight push (lens 44).
  (S, cam) => { const W = ward(S, cam, {}); const { E, L, A, c, m, b } = W;
    return (t, d) => { E.update(t); L.U(t, cam, ps(SIT, idle(t, 0.5, 2), CRADLE, { nod: 14 }), { k: 0.6 }); A.pose(ps(idle(t, 0.7, 1), { lean: 10, nod: 10 })); over(c, A, t, cam, {}); W.baby(t); const y = Math.sin(clamp01((t - 0.7) / 0.7) * Math.PI); m.userData.puff(1 + y * 0.25, 1 + y * 0.3); m.userData.blink(y > 0.3 ? 1 : 0);
      const p = m.position; C(cam, t / d, [p.x + 0.9, p.y + 0.5, p.z + 4.2], [p.x + 0.7, p.y + 0.4, p.z + 3.4], [p.x - 0.3, p.y - 0.5, p.z], [p.x - 0.3, p.y - 0.45, p.z], 44); }; },
  // 35 — I held her, and I felt it coming.
  //   Blocking: Emmett holds his daughter. He's smiling — then his chin goes, and his eyes fill. Above him the cloud looks down and understands.
  //   Camera: face + baby, slow push (lens 34).
  (S, cam) => { const W = ward(S, cam, { holder: 'emmett', ery: 8 }); const { E, L, A, c } = W;
    return (t, d) => { E.update(t); const T0 = d * 0.5; L.U(t, cam, ps(SIT, idle(t, 0.5, 2), { rFwd: 30, lFwd: 30 }), { k: 0.6 }); A.pose(ps(idle(t, 0.5, 1), CRADLE, { nod: sml([[0.2, 16], [T0, 10]], t), bob: Math.sin(t * 30) * 0.007 * sm(t, T0 - 0.3, T0 + 0.3) })); face(A, t, [[0, 'happy'], [T0 - 0.2, 'frown'], [T0 + 0.35, 'puppyeyes']]); over(c, A, t, cam, { ly: -0.95, k: 0.6 }); W.baby(t);
      faceCam(cam, t / d, hd(A), 8, { dist: 7.4, lens: 34, side: 0.6, up: 0.1, look: -0.2, push: 1.4 }); }; },
  // 36 — Above me, he went dark. His last rain.
  //   Blocking: (a) from below: Emmett with the baby, and over his head the cloud swelling, going storm-dark, shaking — the room dims with it. (b) the cloud, close: eyes shut tight, holding everything it has left.
  //   Camera: (a) low hero angle up past him to the cloud (lens 28); (b) cloud close-up (lens 50).
  (S, cam) => { const W = ward(S, cam, { holder: 'emmett', ery: 8, ef: 'puppyeyes' }); const { E, L, A, c } = W;
    return (t, d) => { E.update(t); const cut = d * 0.52, b = t >= cut; L.U(t, cam, ps(SIT, idle(t, 0.5, 2), { rFwd: 30, lFwd: 30 }, look(lookAt(L.A, [1, 7, -5]), 0.6)), { k: 0.6 }); face(L.A, t, [[0, 'happy'], [1.0, 'worried']]); A.pose(ps(idle(t, 0.5, 1), CRADLE, { nod: 10, bob: Math.sin(t * 30) * 0.007 })); over(c, A, t, cam, { ly: b ? -0.25 : -0.95, k: 0.4 }); const u = swell(c, t, 0.2, 1.4, 1.5); c.position.x += Math.sin(t * 46) * 0.02 * u; c.userData.blink(b ? 0.5 : 0); E.key(1.8, 7.6, -2.4, b ? 0.9 : 0.3, 0, 0xbcd4ff, 11); E.ceil.intensity = 60 - u * 38; W.baby(t);
      if (!b) C(cam, t / cut, [2.9, 2.2, 0.6], [2.6, 2.5, -0.2], [1.0, 5.6, -4.9], [1.0, 6.0, -4.9], 28); else C(cam, (t - cut) / (d - cut), [2.2, 6.6, 0.2], [2.0, 6.7, -0.6], [1.0, 6.75, -5.2], [1.0, 6.75, -5.2], 50); }; },
  // 37 — "Don't," I said. "Keep it."
  //   Blocking: Emmett tips his face up to it, one hand lifted off the baby, palm up: stop. He's already crying.
  //   Camera: from the cloud's side, high angle down onto his face (lens 36) — the same angle as the Bureau.
  (S, cam) => { const W = ward(S, cam, { holder: 'emmett', ery: 8, ef: 'tearful' }); const { E, L, A, c } = W; E.ceil.intensity = 26;
    return (t, d) => { E.update(t); L.U(t, cam, ps(SIT, idle(t, 0.5, 2), { rFwd: 30, lFwd: 30 }), { k: 0.6 }); A.pose(ps(idle(t, 0.4, 1), talk(t), { lFwd: 66, lUp: -24, nod: -32 }, hit([[0, { rFwd: 66, rUp: -24 }], [0.35, { rFwd: 150, rUp: 12 }]], t))); over(c, A, t, cam, { dark: 0.85 * 1 - sm(t, 0.9, 1.8) * 0.5, ly: -0.95, k: 0.4 }); c.userData.puff(1.3 - sm(t, 0.9, 1.8) * 0.2, 1.15); c.visible = false; W.baby(t); E.ceil.intensity = 26 + sm(t, 0.9, 1.8) * 20;
      C(cam, t / d, [1.9, 7.8, -0.4], [1.7, 7.6, -0.9], [1.05, 4.7, -4.8], [1.05, 4.75, -4.8], 36); }; },
  // 38 — And I cried. Out loud. In front of everybody.
  //   Blocking: (a) close: Emmett, baby held to his chest, crying with his whole face — in a dry room. (b) the room: Lena in the bed, the nurse stopped by the door, everyone looking right at him; over his head the cloud, white again, hovering close.
  //   Camera: (a) face close-up, handheld (lens 38); (b) wide from the foot of the bed, slow push (lens 20).
  (S, cam) => { const W = ward(S, cam, { holder: 'emmett', ery: 8, ef: 'cry', nurse: true }); const { E, L, A, c, N } = W;
    return (t, d) => { E.update(t); const cut = d * 0.5, b = t >= cut; L.U(t, cam, ps(SIT, idle(t, 0.5, 2), { rFwd: 30, lFwd: 30 }, look(lookAt(L.A, hd(A)), 0.8)), { k: 0.6, lx: 0.6 }); face(L.A, t, [[0, 'worried'], [cut, 'softsmile']]);
      A.pose(ps(idle(t, 0.4, 1), CRADLE, sob(t, 1.3), { nod: 8, lean: 4 })); face(A, t, [[0, 'cry'], [d * 0.82, 'teary']]); over(c, A, t, cam, { dark: 0.3 * (1 - sm(t, 0, 1.2)), ly: -0.95, k: 0.5, h: 6.5 }); c.userData.puff(1, 1); W.baby(t);
      N.U(t, cam, ps(idle(t, 0.5, 3), { rFwd: 40, lFwd: 40, rUp: -16, lUp: -16 }, look(lookAt(N.A, hd(A)), 0.8)), { k: 0.5, lx: -0.6 }); face(N.A, t, [[0, 'stunned'], [cut + 0.6, 'puppyeyes']]);
      if (!b) faceCam(cam, t / cut, hd(A), 8, { dist: 6.0, lens: 38, side: 0.5, up: 0.1, look: -0.1 }); else C(cam, (t - cut) / (d - cut), [1.2, 5.8, 6.6], [1.0, 5.5, 6.0], [-0.2, 4.3, -5], [-0.2, 4.3, -5], 20); }; },
  // 39 — Nobody laughed. The nurse cried too.
  //   Blocking: (a) Lena, close: wet-eyed, smiling at him, one hand reaching out. (b) the nurse by the door, crying into a tissue — and over her head her own cloud opens up and quietly rains on her. Covering for her.
  //   Camera: (a) Lena's face (lens 36); (b) nurse + her cloud, a little wider (lens 30).
  (S, cam) => { const W = ward(S, cam, { holder: 'emmett', ery: -40, ef: 'teary', nurse: true, lf: 'softsmile' }); const { E, L, A, c, N } = W; const R = RAIN(S, 60);
    return (t, d) => { E.update(t); const cut = d * 0.42, b = t >= cut; L.U(t, cam, ps(SIT, idle(t, 0.5, 2), { lFwd: 30 }, hit([[0.2, { rFwd: 30 }], [0.7, { rFwd: 84, rUp: 10 }]], t), look(lookAt(L.A, hd(A)), 0.25)), { k: 0.6 }); face(L.A, t, [[0, 'softsmile'], [0.8, 'teary']]);
      A.pose(ps(idle(t, 0.4, 1), CRADLE, sob(t, 0.6))); over(c, A, t, cam, { ly: -0.9, h: 6.5 }); W.baby(t);
      N.U(t, cam, ps(idle(t, 0.5, 3), sob(t, 0.8), hit([[cut, { rFwd: 40, rUp: -16 }], [cut + 0.4, { rFwd: 126, rUp: -26 }]], t), { lFwd: 40, lUp: -16 }), { k: 0.5, ly: -0.9 }); face(N.A, t, [[0, 'puppyeyes'], [cut + 0.2, 'teary'], [cut + 0.9, 'cry']]); swell(N.c, t, cut + 0.3, cut + 0.9, 0.7); pour(R, N.c, t, sm(t, cut + 0.8, cut + 1.1));
      if (!b) faceCam(cam, t / cut, hd(L.A), 0, { dist: 6.2, lens: 36, side: 1.0, up: 0.2, look: -0.2 }); else faceCam(cam, (t - cut) / (d - cut), hd(N.A, 1.0), -96, { dist: 5.6, lens: 26, side: 0, up: -0.4, look: 0 }); }; },
  // 40 — Now her little cloud thunders at three in the morning.
  //   Blocking: a nursery at night (the first one's framing, a different room). The crib; the marshmallow cloud over it, black with rage, throwing lightning the size of matchsticks (0.7 s, 1.3 s, 2.1 s).
  //   Camera: push in on the crib + the tiny storm (lens 30).
  (S, cam) => { const E = ROOM(S, cam, { mode: 'nursery', wall: 0x4a3a7a }); const [cx, , cz] = R70.crib; const b = baby70({ wrap: 0xffd8e4 }); b.position.set(cx - 0.4, R70.cribTop + 0.4, cz); S.add(b); const m = CL(S, { s: 0.2, seed: 9 }); const bolt = bolt70(S);
    return (t, d) => { E.update(t); const k = zap(t, 0.7, 1.3, 2.1, 2.55); m.position.set(cx - 0.3 + Math.sin(t * 23) * 0.03, 4.9, cz); m.userData.faceTo(cam); m.userData.bob(t, 0.5); m.userData.look(0, -0.6); m.userData.set(0.8); m.userData.puff(1 + k * 0.35, 1 + k * 0.25); bolt.userData.zap([cx - 0.3, 4.76, cz + 0.05], [cx - 0.1, 3.2, cz + 0.2], k, Math.floor(t * 8)); b.rotation.x = Math.sin(t * 14) * 0.05 * (k > 0 ? 1 : 0.3);
      C(cam, t / d, [-5.4, 4.9, 2.2], [-4.4, 4.7, 1.0], [cx - 0.2, 4.1, cz], [cx - 0.2, 4.3, cz], 30); shake(cam, t, 0.7, 0.3, 0.3); shake(cam, t, 1.3, 0.3, 0.3); shake(cam, t, 2.1, 0.3, 0.3); }; },
  // 41 — And he floats over, and keeps it company.
  //   Blocking: Emmett's cloud drifts in from the lit doorway, across the dark room, and settles beside the little one. One more tiny crack of thunder (0.5 s) — then it leans in, and the marshmallow goes white and quiet.
  //   Camera: follows the cloud in from the door to the crib, pushing (lens 34).
  (S, cam) => { const E = ROOM(S, cam, { mode: 'nursery', wall: 0x4a3a7a }); const [cx, , cz] = R70.crib; const b = baby70({ wrap: 0xffd8e4 }); b.position.set(cx - 0.4, R70.cribTop + 0.4, cz); S.add(b); const m = CL(S, { s: 0.2, seed: 9 }); const c = CL(S, { s: MINE, seed: 1 }); const bolt = bolt70(S); E.leaf.visible = false;
    return (t, d) => { E.update(t); const k = zap(t, 0.5), go = sm(t, 0.1, 1.9), calm = sm(t, 1.9, 2.6); m.position.set(cx - 0.45, 4.9, cz); m.userData.faceTo(cam); m.userData.bob(t, 0.5); m.userData.look(calm * 0.8, -0.6 + calm * 0.6); m.userData.set(0.8 * (1 - calm)); m.userData.puff(1 + k * 0.35, 1 + k * 0.25); bolt.userData.zap([cx - 0.45, 4.76, cz + 0.05], [cx - 0.2, 3.2, cz + 0.2], k, 3);
      const p = lerp3([7.4, 6.2, 2.6], [cx + 0.62, 5.0, cz + 0.05], go); c.position.set(p[0], p[1] + Math.sin(go * Math.PI) * 0.5, p[2]); c.userData.faceTo(cam); c.userData.bob(t, 0.5); c.userData.look(-0.8, -0.3); c.position.x -= Math.sin(clamp01((t - 2.0) / 0.6) * Math.PI) * 0.12; c.rotation.z = -sm(t, 1.9, 2.4) * 0.18;
      const lk = lerp3([c.position.x, c.position.y, c.position.z], [cx + 0.1, 4.95, cz], sm(t, 1.3, 2.1)); C(cam, 0, lerp3([-2.6, 5.6, 5.8], [-1.2, 5.2, 1.4], sm(t, 0, d)), [0, 0, 0], lk, lk, 32); }; },
  // 42 — He never rained again.
  //   Blocking: Emmett in the nursery doorway in a yellow sweater, arms folded, leaning on the frame, watching the two of them. Warm hall light behind him.
  //   Camera: 3/4 on his face, slow push (lens 34).
  (S, cam) => { const E = ROOM(S, cam, { mode: 'nursery', wall: 0x4a3a7a }); const A = em(S, 'softsmile', R70.door, -122, EMMETT_HOME); E.key(2.6, 5.6, 0.4, 1.5, 0, 0xffe8d8, 12); E.leaf.visible = false;
    return (t, d) => { E.update(t); A.pose(ps(idle(t, 0.6, 1), { rFwd: 36, lFwd: 36, rUp: -30, lUp: -30, bodyTilt: -5, tilt: 6 }, look(lookAt(A, [R70.crib[0], 5, R70.crib[2]]), 0.5))); face(A, t, [[0, 'softsmile'], [d * 0.6, 'relieved']]);
      faceCam(cam, t / d, hd(A), -104, { dist: 6.6, lens: 34, side: 0.4, up: 0.0, look: -0.25 }); }; },
  // 43 — He doesn't have to.
  //   Blocking: over the crib, in the moonlight: the little grey cloud and the marshmallow, side by side, eyes closing. The star mobile turns.
  //   Camera: close on the two of them, slowly pulling back (lens 44).
  (S, cam) => { const E = ROOM(S, cam, { mode: 'nursery', wall: 0x4a3a7a }); S.userData.creep = -1; const [cx, , cz] = R70.crib; const b = baby70({ wrap: 0xffd8e4 }); b.position.set(cx - 0.4, R70.cribTop + 0.4, cz); S.add(b); const m = CL(S, { s: 0.2, seed: 9 }); const c = CL(S, { s: MINE, seed: 1 }); E.key(0.4, 5.6, -2.6, 0.35, 0, 0xcfe0ff, 10);
    return (t, d) => { E.update(t); m.position.set(cx - 0.45, 4.9, cz); c.position.set(cx + 0.5, 5.0, cz + 0.05); [m, c].forEach((q, i) => { q.userData.faceTo(cam); q.userData.bob(t + i, 0.4); q.userData.look(i ? -0.6 : 0.6, -0.2); q.userData.blink(sm(t, 0.5 + i * 0.4, 0.9 + i * 0.4)); const br = Math.sin(t * 2 + i) * 0.03; q.userData.puff(1 + br, 1 + br); }); c.rotation.z = -0.18;
      C(cam, t / d, [1.0, 5.3, 0.0], [1.5, 5.4, 1.6], [cx + 0.1, 4.95, cz], [cx + 0.1, 4.95, cz], 44); }; },
];
