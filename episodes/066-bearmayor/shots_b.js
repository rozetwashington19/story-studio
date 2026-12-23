// Episode 066 — Our Mayor Is a Bear — lines 16–30: the town meeting, the tie, the night the raccoons came.
import * as THREE from 'three';
import { idle, walk, run, D, seg, hit, talk, lookAt, anticipate, sitGround, SIT, HUDDLE, jar66, photo66, charter66, tie66, raccoon66, label55 } from '../../engine/kit.js';
import { W, HALL, clyde, bear, peg, sher, gary, towns, mk, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hw, hn, sml, shake, look, face, hand, hold, allow, sparks, puff, P66, H66 } from './common.js';
import { C, eyes, CLAP, THUMBS, sit } from './shots_a.js';

const SITP = { ...SIT, rFwd: 30, lFwd: 30, rUp: -10, lUp: -10 };
// the meeting: Barnaby on the stage, Peg + the Sheriff in the front row (left), Gary alone at the back (right), Clyde in the second row on the aisle, townsfolk in between
const CL = [3.8, 0, 3.8], PG = [-3.8, 0, -1.2], SH = [-8.1, 0, -1.2], GY = [8.1, 0, 8.8], BN = [0, H66.stage, -8.9];
const meeting = (S, cam, { cf = 'flat', stand = 0 } = {}) => { const E = HALL(S, cam); const B = bear(S, 'bear', BN, 0), A = clyde(S, cf, CL, 180), P = peg(S, 'flat', PG, 180), Sh = sher(S, 'flat', SH, 180), G = gary(S, 'classic', GY, 180);
  const N = [[3, 0], [5, 0], [0, 0], [0, 1], [1, 1], [2, 1], [5, 1], [0, 2], [1, 2], [2, 2]].map(([c, r], i) => { const T = towns(S, i + 2, 'flat', [H66.cols[c], 0, H66.rows[r] - 0.2], 180); sit(T, H66.seat); return T; }); [P, Sh, G].forEach(x => sit(x, H66.seat)); if (!stand) sit(A, H66.seat); else place(A, 0.6, 0, 3.0, 180);
  const base = (t, f = 'flat') => { E.update(t); E.key(0, 7.5, -2, 1.1); N.forEach((T, i) => T.pose(ps(SITP, idle(t, 0.5, i)))); P.pose(ps(SITP, idle(t, 0.5, 20))); Sh.pose(ps(SITP, idle(t, 0.5, 21))); G.pose(ps(SITP, idle(t, 0.5, 22))); B.pose(ps(idle(t, 1, 30), { rUp: 8, lUp: 8 })); };
  return { E, B, A, P, Sh, G, N, base }; };
const rac = (S, pos, ry, s = 1, eyesOn = 1) => { const r = raccoon66({ s }); r.position.set(...pos); r.rotation.y = ry * D; S.add(r); r.userData.eyes(eyesOn); return r; };

export const SHOTS_B = [
  // 16 — At the town meeting, I stood up.
  //   Blocking: the hall, full. Over the mayor's shoulder (his ear and sash, left foreground) at the benches; Clyde, second row on the aisle, stands (0.7 s) and steps into the aisle, photo in his fist.
  //   Camera: high over-the-shoulder from the stage, small push (lens 24).
  (S, cam) => { const M = meeting(S, cam, { cf: 'determined' }); const { A, B } = M; const ph = photo66(); ph.scale.setScalar(0.7); S.add(ph); const TS = 0.7;
    return (t, d) => { M.base(t); const k = sm(t, TS, TS + 0.5); place(A, lerp(CL[0], 0.6, sm(t, TS + 0.3, TS + 1.1)), 0, lerp(CL[2], 3.0, k), 180); A.pose(ps(idle(t), { rLeg: 90 * (1 - k), lLeg: 90 * (1 - k), bob: Math.sin(k * Math.PI) * 0.25, rFwd: 40, rUp: 6 }, anticipate(t, TS, 1.5))); hold(ph, A, 'R', 0.5); ph.rotation.y = Math.PI;
      M.N.forEach((T, i) => { if (t > TS + 0.3 + (i % 4) * 0.12) T.pose(ps(SITP, idle(t, 0.5, i), eyes(T, A, 0.7))); });
      C(cam, t / d, [5.2, 9.4, -13.2], [4.6, 9.2, -12.4], [1.4, 3.6, 3], [1.4, 3.8, 3], 24); }; },
  // 17 — "Your mayor is a bear!"
  //   Blocking: Clyde in the aisle, the photo thrust overhead, shouting; heads in the rows behind him turn.
  //   Camera: close 3/4 from the stage side, quick push (lens 34).
  (S, cam) => { const M = meeting(S, cam, { cf: 'yell', stand: 1 }); const { A } = M; const ph = photo66(); S.add(ph);
    return (t, d) => { M.base(t); A.pose(ps(idle(t), hit([[0, { rFwd: 60, rUp: 10 }], [0.28, { rFwd: 150, rUp: 16, lean: -6 }], [0.7, { rFwd: 142, rUp: 14, lean: -3 }]], t), { lFwd: 30, lUp: 24 }, talk(t, 1.4))); hold(ph, A, 'R', 0.9, 0.1, -0.2); ph.rotation.set(0, Math.PI, Math.sin(t * 20) * 0.05);
      C(cam, t / d, [2.6, 5.0, -5.4], [2.2, 5.2, -4.2], [1.0, 5.9, 3], [1.0, 6.1, 3], 26); }; },
  // 18 — Nobody gasped. One guy coughed.
  //   Blocking: (a) the rows, from the stage: every face flat, a blink; Clyde's arm sinks. (b) one man in the front row coughs into his fist (0.35 s); his neighbour doesn't even look.
  //   Camera: (a) slow diagonal drift along the faces (lens 22); (b) close on the cougher (lens 34).
  (S, cam) => { const M = meeting(S, cam, { cf: 'yell', stand: 1 }); const { A, N } = M; const ph = photo66(); S.add(ph);
    return (t, d) => { M.base(t); const [k, p] = seg(t, d, [0.5]); const u = t - d * 0.5; A.pose(ps(idle(t), { rFwd: sml([[0.2, 142], [1.2, 96]], t), rUp: 12, turn: Math.sin(t * 2.4) * 30 })); face(A, t, [[0, 'yell'], [0.25, 'stunned'], [1.3, 'nervous']]); hold(ph, A, 'R', 0.9, 0.1, -0.2); ph.rotation.y = Math.PI;
      const cg = N[0]; if (k === 1) { const c = u > 0.3 && u < 0.75 ? Math.abs(Math.sin((u - 0.3) * 20)) : 0; cg.pose(ps(SITP, { lFwd: u > 0.2 && u < 1.0 ? 122 : 30, lUp: -20, bob: -c * 0.12, nod: c * 14, lean: c * 8 })); }
      if (k === 0) C(cam, p, [-13.5, 5.6, -9.4], [-10.5, 5.4, -9.2], [3, 3.8, 2.6], [4.5, 3.8, 2.6], 22); else faceCam(cam, p, hd(cg), 180, { dist: 6.4, lens: 32, side: 1.6, push: 0.5 }); }; },
  // 19 — The baker said, "Clyde. We know."
  //   Blocking: Peg, front row, turns in her seat to Clyde and says it flat. (b) Clyde: the photo droops.
  //   Camera: (a) medium on Peg from the aisle (lens 32); (b) close on Clyde (lens 36).
  (S, cam) => { const M = meeting(S, cam, { cf: 'stunned', stand: 1 }); const { A, P } = M; const ph = photo66(); S.add(ph);
    return (t, d) => { M.base(t); const [k, p] = seg(t, d, [0.62]); P.root.rotation.y = (180 - sm(t, 0, 0.4) * 116) * D; P.pose(ps(SITP, { bodyTurn: 0 }, eyes(P, A, 0.5), t > 0.9 ? talk(t, 0.7) : {})); face(P, t, [[0, 'flat'], [0.5, 'unimpressed']]);
      A.pose(ps(idle(t), { rFwd: sml([[0, 96], [d * 0.62 + 0.6, 50]], t), rUp: 10 }, eyes(A, P, 0.6))); face(A, t, [[0, 'stunned'], [d * 0.62 + 0.5, 'blank']]); hold(ph, A, 'R', 0.9, 0.1, -0.2); ph.rotation.y = Math.PI;
      if (k === 0) C(cam, p, [0.2, 4.6, 5.2], [-0.2, 4.6, 4.4], [-3.8, 4.4, -1.2], [-3.8, 4.4, -1.2], 32); else C(cam, p, [2.4, 5.0, -3.6], [2.2, 5.0, -3.0], [0.7, 4.7, 3], [0.7, 4.7, 3], 34); }; },
  // 20 — "We voted for him. Twice."
  //   Blocking: from the back of the hall: every hand goes up, staggered; the Sheriff holds up two fingers; on the stage the mayor gives a small modest wave.
  //   Camera: wide from the back over the raised arms toward the stage and the banner (lens 22).
  (S, cam) => { const M = meeting(S, cam, { cf: 'blank', stand: 1 }); const { A, B, P, Sh, G, N } = M;
    return (t, d) => { M.base(t); [...N, P].forEach((T, i) => { const u = hn([[0.1 + (i % 5) * 0.07, 0], [0.4 + (i % 5) * 0.07, 1]], t); T.pose(ps(SITP, idle(t, 0.5, i), { rFwd: 130 * u, rUp: 10 * u })); }); Sh.pose(ps(SITP, { rFwd: 130 * hn([[0.1, 0], [0.4, 1]], t), lFwd: 130 * hn([[0.5, 0], [0.8, 1]], t) }, talk(t, 0.7)));
      B.pose(ps(idle(t, 1), { rUp: 64 + Math.sin(t * 9) * 10, rFwd: 20, nod: 6 })); face(B, t, [[0, 'bearhappy']]); A.pose(ps(idle(t), { turn: Math.sin(t * 3) * 40 }));
      C(cam, t / d, [7.4, 7.6, 14.6], [6.8, 7.4, 13.6], [-1, 5.2, -6], [-1, 5.2, -6], 22); }; },
  // 21 — "The other choice was Gary."
  //   Blocking: Peg jerks her thumb over her shoulder; whip pan (0.8 s) to the back row: Gary, alone on his bench.
  //   Camera: medium on Peg, whip pan to Gary, settle (lens 30).
  (S, cam) => { const M = meeting(S, cam, { cf: 'blank', stand: 1 }); const { A, P, G } = M; P.root.rotation.y = 64 * D;
    return (t, d) => { M.base(t); P.pose(ps(SITP, hit([[0, { lUp: -10 }], [0.35, { lUp: 100, lFwd: -20 }], [0.9, { lUp: 92, lFwd: -20 }]], t), talk(t, 0.7), eyes(P, A, 0.4))); face(P, t, [[0, 'unimpressed']]); G.pose(ps(SITP, idle(t, 0.6, 5), { turn: t > 1.3 ? 0 : -30 })); face(G, t, [[0, 'classic'], [1.5, 'happy']]);
      const w = sml([[0.75, 0], [1.1, 1]], t); const lk = lerp3([-3.8, 4.4, -1.2], [8.1, 4.4, 8.8], w); const cp = lerp3([0.6, 4.8, 4.2], [3.6, 4.8, 3.0], w); C(cam, t / d, cp, [cp[0], cp[1], cp[2] + 0.3], lk, lk, 30); }; },
  // 22 — Gary waved. Gary seemed fine.
  //   Blocking: Gary, alone: a tiny hopeful wave, a little GARY flag in his other hand.
  //   Camera: close 3/4, gentle push (lens 34).
  (S, cam) => { const M = meeting(S, cam, { cf: 'blank', stand: 1 }); const { G } = M; const fl = label55([['GARY', 1]], { w: 1.3, h: 0.7, bg: '#9ab8d8', fg: '#24406a', frame: '#24406a', px: 256 }); fl.material.side = THREE.DoubleSide; S.add(fl); const st = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.6, 6), new THREE.MeshStandardMaterial({ color: 0xf4ead0 })); S.add(st);
    return (t, d) => { M.base(t); G.pose(ps(SITP, idle(t, 0.6, 5), { rUp: 96 + Math.sin(t * 10) * 12 * ramp(t, 0.2, 0.5), rFwd: 10, lFwd: 30, lUp: 52, tilt: 5 })); face(G, t, [[0, 'happy'], [1.2, 'classic']]); const h = hand(G, 'L'); st.position.set(h[0], h[1] + 0.6, h[2]); fl.position.set(h[0] + 0.66, h[1] + 1.05, h[2]); fl.rotation.set(0, Math.PI + Math.sin(t * 6) * 0.2, 0);
      faceCam(cam, t / d, hd(G), 180, { dist: 6.8, lens: 34, side: -0.5, push: 0.9, look: -0.6 }); }; },
  // 23 — But I'd read the town rules. Rule one.
  //   Blocking: Clyde in the aisle whips out the town charter and lets it unroll (0.5 s), finger on rule one. (b) the sheet itself: TOWN RULES — 1. THE MAYOR MUST BE A PERSON.
  //   Camera: (a) low 3/4 medium (lens 30); (b) push in on the sheet (lens 40).
  (S, cam) => { const M = meeting(S, cam, { cf: 'smug', stand: 1 }); const { A } = M; const ch = charter66(); S.add(ch);
    return (t, d) => { M.base(t); const [k, p] = seg(t, d, [0.52]); A.pose(ps(idle(t), hit([[0, { rFwd: 30, lFwd: 30 }], [0.4, { rFwd: 74, lFwd: 74, rUp: -6, lUp: -6, lean: -4 }], [0.9, { rFwd: 70, lFwd: 70, rUp: -6, lUp: -6 }]], t))); face(A, t, [[0, 'smug'], [1.0, 'cocky']]); const un = hn([[0.3, 0.15], [0.75, 1]], t); ch.scale.set(1.3, 1.3 * un, 1.3); ch.position.set(0.6, 4.3 - 1.3 * un, 1.5); ch.rotation.y = Math.PI;
      if (k === 0) C(cam, p, [-0.6, 4.6, -6.6], [-0.2, 4.6, -5.4], [0.6, 3.9, 3], [0.6, 3.9, 3], 28); else C(cam, p, [ch.position.x + 0.3, ch.position.y + 0.2, ch.position.z - 7.6], [ch.position.x + 0.1, ch.position.y + 0.1, ch.position.z - 6.2], [ch.position.x, ch.position.y, ch.position.z], [ch.position.x, ch.position.y, ch.position.z], 40); }; },
  // 24 — "The mayor must be a person."
  //   Blocking: (a) on the stage, Barnaby hears it: looks down at his own paws, turns them over, ears sink. (b) the rows all turn and glare — at Clyde; Peg furious.
  //   Camera: (a) low hero angle that slowly sinks with him (lens 32); (b) from behind Clyde's shoulder at forty angry faces (lens 24).
  (S, cam) => { const M = meeting(S, cam, { cf: 'cocky', stand: 1 }); const { A, B, P, Sh, N } = M; const ch = charter66(); ch.scale.setScalar(1.3); S.add(ch);
    return (t, d) => { M.base(t); const [k, p] = seg(t, d, [0.55]); const u = t - d * 0.55; B.pose(ps(idle(t), hit([[0.2, { rFwd: 10, lFwd: 10 }], [0.7, { rFwd: 62, lFwd: 62, rUp: -8, lUp: -8, nod: 26, lean: 6 }], [1.4, { rFwd: 58, lFwd: 58, rUp: -8, lUp: -8, nod: 30, lean: 8 }]], t))); face(B, t, [[0, 'bear'], [0.35, 'bearooh'], [0.9, 'bearsad']]);
      A.pose(ps(idle(t), { rFwd: 70, lFwd: 70, rUp: -6, lUp: -6 }, talk(t, 0.8))); ch.position.set(0.6, 3.0, 1.5); ch.rotation.y = Math.PI; face(A, t, [[0, 'cocky'], [d * 0.55 + 0.5, 'nervous']]);
      if (k === 1) { [...N, P, Sh].forEach((T, i) => { const on = sm(u, 0.05 + (i % 5) * 0.08, 0.4 + (i % 5) * 0.08); const l = lookAt(T, hd(A)); T.pose(ps(SITP, { turn: l.turn * on, nod: l.nod * on })); if (on > 0.5 && T._f !== 'frown' && T !== P) { T.setFace(i % 3 ? 'frown' : 'stern'); T._f = 'frown'; } }); face(P, u, [[0, 'flat'], [0.3, 'furious']]); P.root.rotation.y = (180 - 110 * sm(u, 0, 0.4)) * D; }
      if (k === 0) C(cam, p, [2.6, 4.4, -1.6], [2.2, 4.0, -2.4], [0, 7.6, -8.9], [0, 7.2, -8.9], 32); else C(cam, p, [5.6, 6.6, 10.4], [5.2, 6.6, 9.6], [-3, 3.8, -1], [-3, 3.8, -1], 22); }; },
  // 25 — So the mayor took off his tie, and walked into the woods.
  //   Blocking: (a) outside the hall, low sun: Barnaby slides the tie off over his head (0.6 s) and looks at it in his paw. (b) wide: a small brown figure walks the dirt road toward the wall of pines, tie trailing from one paw, long shadow — past the ivy sign (PLANT 2); Peg, the Sheriff and Clyde watch from the square, backs to us.
  //   Camera: (a) close, pushing in (lens 34); (b) a held wide with a slow crane up — he is tiny, the forest is huge (lens 22).
  (S, cam) => { const E = W(S, cam); const B = bear(S, 'bearsad', [0, 0, -15], 16), A = clyde(S, 'worried', [23, 0, 10.8], 96), P = peg(S, 'frown', [21.4, 0, 1.2], 84), Sh = sher(S, 'frown', [26.4, 0, 14.6], 100); const tie = tie66(); tie.scale.setScalar(0.93); S.add(tie); const TT = 0.6;
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.42]); const u = t - d * 0.42; B.tie.visible = k === 0 && t < TT;
      if (k === 0) { E.focus(0, -14); place(B, 0, 0, -15, 16); B.pose(ps(idle(t), hit([[0, { rFwd: 118, rUp: -20, nod: 10 }], [TT, { rFwd: 150, rUp: -6, nod: 18 }], [TT + 0.45, { rFwd: 72, rUp: -10, nod: 24 }]], t), { lUp: 8 })); const h = hand(B, 'R'); tie.visible = t >= TT; tie.position.set(h[0], h[1] + 0.2, h[2] + 0.2); tie.rotation.set(0, 0.3, Math.sin(t * 5) * 0.12); [A, P, Sh].forEach(x => x.pose(idle(t)));
        C(cam, p, [3.4, 5.6, -5.4], [2.8, 6.0, -6.6], [0.2, 6.6, -15], [0.2, 6.4, -15], 34); }
      else { E.focus(40, 6); const x = 38 + u * 2.6; place(B, x, 0, 6, 90); B.pose(ps(walk(t, 0.8, 20), { nod: 16, lean: 5, rUp: 4, lUp: 4 })); const h = hand(B, 'R'); tie.visible = true; tie.position.set(h[0], h[1], h[2]); tie.rotation.set(0, Math.PI / 2, 0.25 + Math.sin(t * 4) * 0.12);
        A.pose(ps(idle(t), eyes(A, B, 0.8))); P.pose(ps(idle(t, 1, 1), eyes(P, B, 0.8), { rFwd: 100, rUp: -30 })); Sh.pose(ps(idle(t, 1, 2), eyes(Sh, B, 0.8), { rUp: 30, rFwd: 110 }));
        C(cam, p, [11, 4.6, 6.2], [11, 7.0, 6.2], [48, 8, 5.6], [48, 9.5, 5.6], 22); } }; },
  // 26 — That night, the streetlights went out.
  //   Blocking: night. (a) the square, hive lamps glowing — they stutter and die, one flicker after another (0.5–1.2 s); only windows stay lit. (b) Clyde under a dead lamp, looking around in the blue dark.
  //   Camera: (a) wide, slow pull back (lens 22); (b) low close 3/4 (lens 34).
  (S, cam) => { const E = W(S, cam, { time: 'night' }); const A = clyde(S, 'worried', [8, 0, 22.6], 12);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.56]); const fl = t < 0.45 ? 1 : t < 1.15 ? (Math.sin(t * 55) > 0.1 ? 0.9 * (1 - ramp(t, 0.45, 1.15) * 0.7) : 0.08) : 0; E.lamps(fl); E.key(6, 6.5, 30, 0.35 + fl * 0.9, 0, fl > 0.3 ? 0xffc890 : 0x9ab4ff, 50);
      A.pose(ps(idle(t), { turn: sml([[0.2, -40], [1.3, 44], [2.2, -10]], t), nod: -10, rFwd: 40, lFwd: 40, rUp: -10, lUp: -10 })); face(A, t, [[0, 'worried'], [1.2, 'nervous']]);
      if (k === 0) C(cam, p, [-6, 7, 36], [-7, 8, 40], [2, 6, 0], [2, 6, 0], 22); else faceCam(cam, p, hd(A), 12, { dist: 6.6, lens: 34, side: -1.0, up: -0.6, push: 0.6 }); }; },
  // 27 — Something stood at the edge of the forest.
  //   Blocking: the dirt road where it enters the pines. One pair of yellow eyes opens in the black between the trunks (0.4 s) — then the shape steps out into the moonlight: a raccoon, as tall as the sign.
  //   Camera: low over Clyde's shoulder down the road, slow push (lens 28).
  (S, cam) => { const E = W(S, cam, { time: 'night', lamps: 0, eyes: 1 }); E.focus(46, 6); const A = clyde(S, 'nervous', [40.6, 0, 9.9], 80); const R1 = rac(S, [66, 0, 6], -90, 1, 0);
    return (t, d) => { E.update(t); E._eyeK = 0; const on = sm(t, 0.35, 0.6); R1.userData.eyes(on); const x = 66 - sm(t, 0.8, d + 0.4) * 11; R1.position.x = x; R1.userData.walk(t, t > 0.8 ? 0.8 : 0); A.pose(ps(idle(t), { lean: -6 * sm(t, 0.5, 1), rFwd: 30, lFwd: 30 }, eyes(A, [x, 4, 6], 0.6))); E.key(52, 7, 12, 0.5 * sm(t, 0.9, 1.8), 0, 0x9ab4ff, 40);
      C(cam, t / d, [33.6, 2.4, 8.3], [35.0, 2.6, 8.1], [56, 4.6, 6], [55, 4.6, 6], 28); }; },
  // 28 — Then forty somethings. Raccoons, the size of trucks.
  //   Blocking: (a) the whole tree line: eyes open in pairs, left to right, dozens. (b) the road, ground level: the herd waddles out and straight at us, shoulder to shoulder, eyes burning; Clyde, tiny in the foreground, backs away and bolts.
  //   Camera: (a) wide pan along the forest edge (lens 24); (b) ground-level scale shot, rumble (lens 21).
  (S, cam) => { const E = W(S, cam, { time: 'night', lamps: 0, eyes: 44 }); E.focus(40, 6); const A = clyde(S, 'terror', [27, 0, 12.8], 90); const RS = [[54, 6], [49, 1], [50, 11.5], [58, -3], [60, 15], [63, 5], [66, 10.5], [67, 0], [72, 6]].map(([x, z], i) => rac(S, [x, 0, z], -90, 0.92 + (i % 3) * 0.1));
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.38]); const u = t - d * 0.38; E._eyeK = k === 0 ? p * 1.1 : 1; RS.forEach((r, i) => { r.visible = k === 1 || i === 0; r.position.x = [54, 49, 50, 58, 60, 63, 66, 67, 72][i] - (k === 1 ? u * 4.2 : 0); r.userData.walk(t + i * 0.37, k === 1 ? 1 : 0.15); });
      if (k === 0) { place(A, 27, 0, 12.8, 90); A.pose(idle(t)); C(cam, p, [30, 4.4, 34], [36, 4.8, 30], [50, 5.4, -14], [52, 5.4, 10], 24); }
      else { const bk = sm(u, 0.2, 1.2); place(A, 27 - bk * 1.8 - Math.max(0, u - 1.2) * 9, 0, 12.8, u > 1.2 ? -90 : 90); A.pose(ps(u > 1.2 ? run(t, 1.8, 46) : walk(t, 1.2, 12), u > 1.2 ? {} : { lean: -10, rFwd: 50, lFwd: 50, rUp: 20, lUp: 20 })); E.key(18, 5, 12, 0.7, 0, 0x9ab4ff, 30);
        C(cam, p, [13.5, 1.3, 10.4], [12.5, 1.5, 10.6], [44, 4.6, 6], [42, 4.6, 6], 21); cam.position.y += Math.sin(t * 31) * 0.05; cam.position.x += Math.sin(t * 23) * 0.04; } }; },
  // 29 — They ate the bakery. Not the bread. The bakery.
  //   Blocking: (a) PEG'S BAKERY with four raccoons at it like a trough — the building vanishes block by block from the roof down. (b) one of them, close, chewing a pink striped chunk of wall. (c) what's left: a door in a frame, crumbs, and Peg holding her tray.
  //   Camera: (a) wide 3/4, pushing (lens 24); (b) low close-up (lens 34); (c) pull back from the door (lens 26).
  (S, cam) => { const E = W(S, cam, { time: 'night', lamps: 0 }); E.focus(-27, -16); const RS = [[-34.5, -17.4, 172], [-29.6, -16.6, 180], [-23.6, -16.8, 186], [-18.4, -17.6, 196]].map(([x, z, ry], i) => rac(S, [x, 0, z], ry, 0.95 + (i % 2) * 0.1)); const RC = rac(S, [-12.5, 0, -6], 24, 1); const P = peg(S, 'stunned', [-24, 0, -13.6], 14);
    const chunk = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.0, 0.8), new THREE.MeshStandardMaterial({ color: 0xf8c8d4, roughness: 0.9 })); S.add(chunk); const du = puff(S, 22, 0xfff0e0), du2 = puff(S, 22, 0xf8c8d4);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.36, 0.63]); E.bite(k === 0 ? Math.floor(p * 7.99) : k === 1 ? 9 : 12); RS.forEach((r, i) => { r.visible = k < 2; r.userData.munch(t + i * 0.4); }); P.root.visible = k === 2; RC.visible = k > 0; chunk.visible = k === 1; E.key(-26, 9, -8, 1.3, 0, 0x9ab4ff, 60);
      du(t, [-19, 9, -24], 0.25, 6, 0.9); du2(t, [-26, 7, -24], 0.8, 6, 0.9);
      if (k === 0) C(cam, p, [-13.5, 3.4, 1.5], [-15.5, 3.8, -1.5], [-27, 5.6, -22], [-27, 5.2, -22], 24);
      else if (k === 1) { RC.position.set(-12.5, 0, -6); RC.rotation.y = 24 * D; RC.userData.munch(t); chunk.position.set(-11.6, 3.05 + Math.abs(Math.sin(t * 11)) * 0.1, -2.05); chunk.rotation.set(0.3, 0.6, 0.2); E.key(-9, 5, 3, 1.0, 1, 0xb8c8ff, 30); C(cam, p, [-8.6, 2.6, 4.6], [-9.0, 2.8, 3.8], [-11.6, 3.7, -2.6], [-11.6, 3.7, -2.6], 32); }
      else { const u = t - d * 0.63; RC.position.set(-14 + u * 2.4, 0, -12); RC.rotation.y = 90 * D; RC.userData.walk(t, 0.8); P.pose(ps(idle(t), { rFwd: 62, lFwd: 62, rUp: -14, lUp: -14, turn: sml([[0.2, 0], [0.9, -40]], u) })); face(P, u, [[0, 'stunned'], [0.8, 'appalled']]); E.key(-22, 6, -5, 1.2, 1, 0xb8c8ff, 30); C(cam, p, [-25.6, 3.6, -5.5], [-25.2, 4.4, -2.5], [-27.6, 3.6, -23], [-27.6, 4.0, -23], 26); } }; },
  // 30 — The sheriff whispered, "This never happened with the bear."
  //   Blocking: behind the fountain: Peg, the Sheriff and Clyde crouched in a row, a raccoon lumbering past in the background. The Sheriff whispers it sideways; then both of them slowly turn their heads to Clyde. (b) Clyde swallows.
  //   Camera: (a) low three-shot, slow push (lens 21); (b) close on Clyde (lens 36).
  (S, cam) => { const E = W(S, cam, { time: 'night', lamps: 0, bite: 12 }); E.focus(0, 8); const P = peg(S, 'worried', [-4.6, 0, 7.6], 6), Sh = sher(S, 'nervous', [0, 0, 7.8], 0), A = clyde(S, 'nervous', [4.6, 0, 7.6], -6); [P, Sh, A].forEach(x => sitGround(x)); const R1 = rac(S, [-16, 0, -13], 90, 1), R2 = rac(S, [14, 0, -18], -70, 1.05);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.6]); const u = t - d * 0.6; R1.position.x = -16 + t * 2.6; R1.userData.walk(t, 0.9); R2.userData.munch(t); E.key(0, 4.5, 16, 1.7, 0, 0xa8bcff, 34);
      const T1 = 1.5; Sh.pose(ps(HUDDLE, { nod: 4, turn: sml([[0.1, -24], [T1, -24], [T1 + 0.4, 46]], t) }, t > 0.9 && t < T1 + 0.2 ? talk(t, 0.6) : {})); face(Sh, t, [[0, 'nervous'], [T1 + 0.3, 'stern']]); P.pose(ps(HUDDLE, { nod: 2, turn: sml([[T1 + 0.2, 0], [T1 + 0.65, 52]], t) })); face(P, t, [[0, 'worried'], [T1 + 0.6, 'unimpressed']]);
      A.pose(ps(HUDDLE, { nod: 0, turn: sml([[T1 + 0.5, 0], [T1 + 0.9, -30], [T1 + 1.5, 6]], t), bob: k ? -Math.sin(clamp01(u / 0.4) * Math.PI) * 0.08 : 0 })); face(A, t, [[0, 'nervous'], [T1 + 0.9, 'wince'], [d * 0.6 + 0.9, 'determined']]);
      if (k === 0) C(cam, p, [0.6, 2.2, 27.5], [0.4, 2.3, 26], [0, 3.4, 7.6], [0, 3.4, 7.6], 21); else faceCam(cam, p, hw(A), -6, { dist: 6.4, lens: 36, side: 0.8, push: 0.7 }); }; },
];
