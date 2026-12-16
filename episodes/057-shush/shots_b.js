// Episode 057 (I Brought a Tuba to the Quiet Town) — lines 22–41: the bandstand, the poster, Mr. Figg's story, the plan, the first note, the mountain stands up.
import * as THREE from 'three';
import { idle, walk, run, D, camPath as C, seg, hit, talk, lookAt, anticipate, POSES, SIT, pinky, crowd33, dust44, rings54, figg57, F57, sock57, tuba57, drum57, horn57, triangle57, pillow57 } from '../../engine/kit.js';
import { bonnie, mayor, shush, figg, towns, mk, ps, ramp, sm, lerp, place, faceCam, hd, hw, hn, sml, shake, look, face, V, scene, W, TUBA, PLAY, BOARD, BANDIE, P57, slopeY57, SS } from './common.js';
import { GOLD, notes, mtCam } from './shots_a.js';

export const BM = [0, 1.5, -4.4];                                   // Bonnie's mark on the bandstand (north edge, facing the mountain: ry 180)
export const KN = P57.kneel;                                        // the Shush kneeling behind the wall
export const mtY = (z) => z < -172 ? slopeY57(-172) + (-172 - z) * 1.0 : slopeY57(z);
// the 1966 band on the platform: tuba, drum, cornet + young Mr. Figg on triangle. band.U(t, k) plays (k = 0 frozen)
export const oldBand = (S) => { const tu = mk(S, BANDIE(0), 'plunk', 'cheerful', [-3.2, 1.5, 0.4], 8), dr = mk(S, BANDIE(1), 'rattle', 'happy', [3.2, 1.5, 0.4], -8), co = mk(S, BANDIE(2), 'toot', 'cheerful', [0, 1.5, -2.6], 0), fg = figg(S, 'eager', [0, 1.5, 3.4], 0, { tri: true, young: true });
  const T = tuba57(); tu.body.add(T); const dm = drum57(); dm.scale.setScalar(0.62); dm.position.set(0, 0.7, 1.35); dr.body.add(dm); const hn_ = horn57(); hn_.scale.setScalar(1.5); S.add(hn_); [tu, dr, co, fg].forEach(a => { if (a.blob) a.blob.visible = false; });
  const U = (t, k = 1) => { tu.pose(ps(idle(t, 1, 1), TUBA, PLAY(t, k))); dr.pose(ps(idle(t, 1, 2), { rFwd: 52 + Math.sin(t * 14) * 26 * k, lFwd: 52 - Math.sin(t * 14) * 26 * k, rUp: -14, lUp: -14, bob: Math.abs(Math.sin(t * 7)) * 0.06 * k }));
    co.pose(ps(idle(t, 1, 3), { rFwd: 118, lFwd: 112, rUp: -22, lUp: -16, nod: -8, bob: Math.abs(Math.sin(t * 7 + 1)) * 0.06 * k, bodyTilt: Math.sin(t * 3.5) * 4 * k })); co.root.updateMatrixWorld(true); const q = co.body.localToWorld(V(0, 2.5, 1.0)); hn_.position.copy(q); hn_.rotation.set(-0.15, co.root.rotation.y, 0);
    const dg = Math.max(0, Math.sin(t * 7)) * k; fg.pose(ps(idle(t, 1, 4), { lFwd: 92, lUp: -6, rFwd: 70 + dg * 22, rUp: -26, bob: Math.abs(Math.sin(t * 7)) * 0.05 * k })); fg.H(t, k * 0.5); };
  return { tu, dr, co, fg, T, hn: hn_, all: [tu, dr, co, fg], U }; };

export const SHOTS_B = [
  // 22 — I found the answer at the old bandstand.
  //   Blocking: golden hour. Bonnie walks across the carpet toward the boarded-up bandstand, looking up at it; leaves drift.
  //   Camera: very low and wide from Main Street, the bandstand towering, the mountain above its roof (lens 22).
  (S, cam) => { const E = W(S, cam, 'golden'); const A = bonnie(S, 'thinking', [7, 0, 17], -60, { sock: true });
    return (t, d) => { E.update(t); const u = sm(t, -0.3, d * 0.95); const x = lerp(8, -1.6, u), z = lerp(18, 12.4, u); place(A, x, 0, z, lerp(-70, -150, u)); const w = walk(t, 1.0, 32); A.pose(ps({ rLeg: w.rLeg * (1 - u * u), lLeg: w.lLeg * (1 - u * u), bob: w.bob }, TUBA, { nod: -14, turn: lerp(-30, 0, u) })); face(A, t, [[0, 'thinking'], [d * 0.6, 'ooh']]);
      C(cam, t / d, [-8, 1.3, 30], [-6.5, 1.7, 27], [0, 7.6, 0], [0, 8.2, 0], 22); }; },
  // 23 — A poster: "Pindrop Town Band. Summer Concert." Sixty years old.
  //   Blocking: (a) Bonnie wipes sixty years of dust off the poster nailed to the boards (a puff). (b) the poster: PINDROP TOWN BAND · Summer Concert. (c) her face: ooh.
  //   Camera: (a) over her shoulder (lens 28); (b) close push on the poster (lens 40); (c) 3/4 close on her from beside the poster (lens 34).
  (S, cam) => { const E = W(S, cam, 'golden'); E.focus(-4, 6); const A = bonnie(S, 'ooh', [-9.6, 0, 6.4], 110, { sock: true }); const dust = dust44(S, 12, 0xd8c8a8); const P = [-4.06, 4.3, 4.06];
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.0, 0.66]); const wp = Math.sin(ramp(t, 0.1, d * 0.3) * Math.PI * 2.5); A.pose(ps(idle(t), TUBA, k === 0 ? { rFwd: 96 + wp * 14, rUp: -8 + wp * 16, lean: 8 } : { lean: 6, nod: -4 })); face(A, t, [[0, 'thinking'], [d * 0.72, 'ooh'], [d * 0.88, 'eager']]); dust(t, [-4.7, 3.4, 4.7], 0.05, 0.5, 0.7);
      if (k === 0) C(cam, p, [-10.6, 5.2, 12.2], [-10, 5.1, 11.4], [-4.6, 4.4, 4.4], [-4.4, 4.4, 4.2], 28); else if (k === 1) C(cam, p, [-9.2, 5.4, 9.2], [-8.0, 4.6, 8.0], [P[0], 5.0, P[2]], [P[0], 4.3, P[2]], 36); else { E.key(-4.6, 5.4, 6.8, 1.4); C(cam, p, [-3.3, 5.0, 8.0], [-3.6, 4.95, 7.8], [-9.6, 4.7, 6.4], [-9.6, 4.7, 6.4], 30); } }; },
  // 24 — One name still lived in town. Mr. Figg, triangle.
  //   Blocking: (a) the bottom of the poster, the one boxed name: MR. FIGG — TRIANGLE. (b) the boarded-up front of FIGG'S MUSIC: Bonnie knocks with one knuckle; the door creaks open on darkness; she leans in.
  //   Camera: (a) macro pan along the name (lens 44); (b) along the shop front, her profile against the door (lens 28).
  (S, cam) => { const E = W(S, cam, 'golden'); E.focus(-30, -6); const A = bonnie(S, 'nervous', [-36.1, 0, -11.2], 118, { sock: true }); const dr = E.figg.userData.door; E.key(-33.5, 4.6, -10.4, 1.4);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.45]); if (k === 0) { const c = [-4.06, 2.92, 4.06]; C(cam, p, [c[0] - 3.9, 3.0, c[2] + 3.1], [c[0] - 3.1, 3.0, c[2] + 3.9], [c[0] - 0.3, c[1], c[2] - 0.3], [c[0] + 0.3, c[1], c[2] + 0.3], 36); }
      else { const u = t - d * 0.45; const kn = Math.max(0, Math.sin(u * 22)) * (u < 0.45 ? 1 : 0); dr.rotation.y = -0.62 * sm(u, 0.5, 1.1); A.pose(ps(idle(t), TUBA, { lFwd: 20, lUp: 62 + kn * 10, turn: 30 + sm(u, 0.7, 1.2) * 34, bodyTilt: sm(u, 0.7, 1.2) * 6 })); face(A, t, [[0, 'nervous'], [d * 0.8, 'ooh']]); C(cam, p, [-29.2, 3.9, -7.6], [-29.9, 4.0, -8.2], [-36.2, 4.6, -12.2], [-36.2, 4.6, -12.2], 28); } }; },
  // 25 — He was ninety-one. He whispered the whole story.
  //   Blocking: inside the shut music shop: dust sheets, one lamp. Mr. Figg, tiny in his wing chair; Bonnie on a stool, tuba on her knee. He beckons her closer and whispers behind his hand.
  //   Camera: (a) two-shot from the door, drifting in (lens 18); (b) close on Figg, the lamp warm on his face (lens 36).
  (S, cam) => { const E = figg57(S); const F = figg(S, 'eyebrow', [F57.chair[0], F57.chair[1] - 1.35, F57.chair[2]], -40), A = bonnie(S, 'eager', [F57.stool[0], F57.stool[1] - 1.5, F57.stool[2]], 70, { sock: true }); E.key(0, 4.8, 3.4, 1.3);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.48]); F.pose(ps(SIT, idle(t, 0.5), hit([[0, { rFwd: 40 }], [0.3, { rFwd: 88, rUp: 10 }], [0.6, { rFwd: 60 }], [d * 0.48, { lFwd: 122, lUp: -22, lean: 12, rFwd: 30 }]], t), talk(t, t > d * 0.48 ? 0.8 : 0), look(lookAt(F, hw(A)), 0.5))); face(F, t, [[0, 'eyebrow'], [d * 0.5, 'sly']]);
      A.pose(ps(SIT, TUBA, idle(t, 0.5), { lean: 4 + sm(t, 0.4, 0.9) * 12 }, look(lookAt(A, hw(F)), 0.5))); face(A, t, [[0, 'eager'], [d * 0.6, 'ooh']]);
      if (k === 0) C(cam, p, [-2.6, 4.7, 4.4], [-2.2, 4.5, 3.4], [1.6, 3.5, -3.2], [1.8, 3.5, -3.2], 22); else faceCam(cam, p, hw(F), -40, { dist: 5.4, lens: 36, side: 0.5, up: 0.1 }); }; },
  // 26 — "We were loud once. Best band in the valley."
  //   Blocking: FLASHBACK, summer 1966, golden. The bandstand in its glory: tuba, drum, cornet and young Mr. Figg on triangle; gold notes pouring out; forty townsfolk dancing on the green.
  //   Camera: crane up from the dancing crowd to the band (lens 24).
  (S, cam) => { const E = W(S, cam, 'golden', { boards: false }); S.userData.look = 'flash'; const B = oldBand(S); const cr = crowd33(S, 40, { seed: 4 }); const n1 = notes(S, 14), n2 = notes(S, 12);
    return (t, d) => { E.update(t); B.U(t, 1); cr.update(t, (i) => { const c = i % 8, r = Math.floor(i / 8); const x = (c - 3.5) * 4.2 + (r % 2) * 1.6 + (c > 3 ? 3.5 : -3.5), z = 13 + r * 2.9; return { x, z, ry: Math.PI + Math.sin(t * 3.5 + i) * 0.5, bob: Math.abs(Math.sin(t * 7 + i)) * 0.6, arms: 110 + Math.sin(t * 7 + i * 2) * 40 }; });
      n1.update(t, { x: -2, y: 5.5, z: 3 }, 1, { up: 9, spread: 9, size: 1.2, speed: 0.5 }); n2.update(t + 0.7, { x: 2, y: 5, z: 4 }, 1, { up: 10, spread: 10, size: 1.0, speed: 0.4 });
      C(cam, t / d, [2.2, 2.6, 32], [1.4, 5.4, 26], [0, 5.6, 2], [0, 6.2, 0], 24); }; },
  // 27 — "One night, in the middle of our big song, it came."
  //   Blocking: flashback, dusk. The band in full swing on the right — and behind them, through the gap, something enormous walks down the road out of the mountain, bigger every step. One by one the players see it.
  //   Camera: from the west of the green: band right, the gap left, the giant growing into the sky (lens 20); shake on each footfall.
  (S, cam) => { const E = W(S, cam, 'dusk', { boards: false }); S.userData.look = 'flash'; E.cap.visible = false; const B = oldBand(S); const A = shush(S, 'ooh', [0, 0, -150]); const nt = notes(S, 12); const sp = 0.6;
    return (t, d) => { E.update(t); const z = lerp(-150, -48, sm(t, -0.3, d * 1.05)); place(A, 0, slopeY57(z), z, 0); A.U(t, ps(walk(t, sp, 32), { nod: 12 }), { sw: 0.5 }); E.giant(-40, 40, 10, 0.6, 0xffd0b0); const sees = [d * 0.5, d * 0.62, d * 0.56, d * 0.7]; const pk = 1 - sm(t, d * 0.55, d * 0.8); B.U(t, pk); B.all.forEach((a, i) => { face(a, t, [[0, i % 2 ? 'cheerful' : 'happy'], [sees[i], ['terror', 'gasp', 'bugeyes', 'terror'][i]]]); });
      nt.update(t, { x: 0, y: 6, z: 3 }, pk, { up: 9, spread: 8, size: 1.1, speed: 0.5 }); for (let i = 1; i < 6; i++) shake(cam, t, (Math.PI / 2 + (i - 1) * Math.PI) / (8 * sp), 0.4 + i * 0.22, 0.35);
      C(cam, t / d, [-10.5, 2.8, 20], [-10, 3.2, 18], [3, 12, -30], [3, 16, -30], 20); }; },
  // 28 — "We screamed. We ran. We never played again."
  //   Blocking: (a) everyone runs: the band off the platform and away, the crowd scattering past us; the giant stands behind the bandstand, baffled, one hand half raised. (b) the empty platform: the triangle, dropped, still rocking on the boards.
  //   Camera: (a) wide from Main Street, pulling back with the runners (lens 22); (b) floor-level close on the triangle (lens 40).
  (S, cam) => { const E = W(S, cam, 'dusk', { boards: false }); S.userData.look = 'flash'; E.cap.visible = false; const B = oldBand(S); B.fg.tri.visible = false; B.fg.beat.visible = false; const A = shush(S, 'confused', [0, 0, -40]); const cr = crowd33(S, 34, { seed: 4 }); const tri = triangle57(1.2); S.add(tri); const ends = [[-22, 30], [22, 31], [-9, 40], [10, 42]];
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.62]); A.U(t, ps(hit([[0, { rFwd: 20 }], [0.5, { rFwd: 66, rUp: 14 }], [1.1, { rFwd: 30 }]], t), { nod: 16, tilt: sm(t, 0.6, 1.1) * 8 }), { sw: 0.4 }); E.giant(-40, 40, 10, 0.6, 0xffd0b0); face(A, t, [[0, 'confused'], [d * 0.5, 'sad']]);
      B.all.forEach((a, i) => { const s = [[-3.2, 0.4], [3.2, 0.4], [0, -2.6], [0, 3.4]][i]; const u = ramp(t, i * 0.06, 1.25 + i * 0.1); const mid = [i % 2 ? 3.6 : -3.6, 9]; const q = u < 0.35 ? [lerp(s[0], mid[0], u / 0.35), lerp(s[1], mid[1], u / 0.35)] : [lerp(mid[0], ends[i][0], (u - 0.35) / 0.65), lerp(mid[1], ends[i][1], (u - 0.35) / 0.65)]; place(a, q[0], 1.5 * (1 - sm(u, 0.1, 0.35)), q[1], Math.atan2(ends[i][0] - s[0], ends[i][1] - s[1]) / D); a.pose(ps(run(t + i, 1.6, 46), { rUp: 60, lUp: 60 })); face(a, t, [[0, 'terror']]); }); B.hn.visible = false;
      cr.update(t, (i) => { const c = i % 8, r = Math.floor(i / 8); const x0 = (c - 3.5) * 4.2 + (c > 3 ? 3.5 : -3.5), z0 = 13 + r * 2.9; const sx = x0 < 0 ? -1 : 1; return { x: x0 + sx * t * 9, z: z0 + t * 7, ry: Math.atan2(sx * 9, 7), bob: Math.abs(Math.sin(t * 12 + i)) * 0.5, arms: 150 }; });
      tri.position.set(0.6, 1.6, 4.4); tri.rotation.set(-Math.PI / 2 + Math.sin(t * 9) * 0.35 * Math.exp(-(t - d * 0.62) * 1.2), 0.4, 0);
      if (k === 0) C(cam, p, [7, 2.0, 30], [8, 2.4, 33.5], [0, 10, 0], [0, 11, 0], 22); else C(cam, p, [2.6, 2.3, 8.6], [2.2, 2.2, 7.9], [0.6, 1.8, 4.4], [0.6, 1.8, 4.4], 40); }; },
  // 29 — "Did it hurt anybody?" "No. It sat down."
  //   Blocking: the shop. (a) Bonnie, braced for the worst. (b) Mr. Figg thinks about it honestly, and shrugs.
  //   Camera: (a) close on Bonnie (lens 34); (b) close on Figg (lens 36).
  (S, cam) => { const E = figg57(S); const F = figg(S, 'thinking', [F57.chair[0], F57.chair[1] - 1.35, F57.chair[2]], -40), A = bonnie(S, 'worried', [F57.stool[0], F57.stool[1] - 1.5, F57.stool[2]], 70, { sock: true }); E.key(0, 4.8, 3.4, 1.3);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.5]); A.pose(ps(SIT, TUBA, idle(t, 0.5), { lean: 14 }, talk(t, k === 0 ? 0.9 : 0), look(lookAt(A, hw(F)), 0.5))); F.pose(ps(SIT, idle(t, 0.5), k === 1 ? hit([[d * 0.5, { rFwd: 20, lFwd: 20 }], [d * 0.5 + 0.3, { rFwd: 52, lFwd: 52, rUp: 26, lUp: 26, bob: 0.06 }], [d * 0.5 + 0.75, { rFwd: 30, lFwd: 30 }]], t) : {}, talk(t, k === 1 ? 0.9 : 0), look(lookAt(F, hw(A)), 0.5))); face(F, t, [[0, 'thinking'], [d * 0.55, 'flat']]);
      if (k === 0) faceCam(cam, p, hw(A), 70, { dist: 5.6, lens: 34, side: -0.9, up: 0.1 }); else faceCam(cam, p, hw(F), -40, { dist: 5.4, lens: 36, side: 0.5, up: 0.1 }); }; },
  // 30 — "It sat down?" "On the bakery. But politely."
  //   Blocking: flashback, golden. The giant lowers itself onto the bakery (0.25 s: the bakery squashes to a third, crumbs of roof, shake), folds its hands in its lap, and looks at the empty bandstand, expectantly.
  //   Camera: low and wide from the green, the squashed bakery and the giant filling the sky (scale shot, lens 20).
  (S, cam) => { const E = W(S, cam, 'golden', { boards: false }); S.userData.look = 'flash'; E.cap.visible = false; E.trees[0].visible = false; E.focus(-14, -10); const A = shush(S, 'happy', [-24, -3, -20], 50); const dust = dust44(S, 20, 0xe8d8c8);
    return (t, d) => { E.update(t); const st = 0.3; const dn = hn([[0.05, 0], [st, 1]], t, x => x * x); const sq = hn([[st - 0.08, 1], [st + 0.1, 0.27], [st + 0.4, 0.3]], t); E.bakery.scale.y = sq; A.root.position.y = lerp(-1.5, -9.9, dn) + (sq - 0.3) * 4; A.U(t, ps(SIT, hit([[0, { rFwd: 60, lFwd: 60, rUp: 30, lUp: 30, lean: 16 }], [st + 0.15, { rFwd: 70, lFwd: 70, lean: 6 }], [st + 0.7, { rFwd: 42, lFwd: 42, rUp: -18, lUp: -18, lean: 4 }]], t), { nod: 14, tilt: sm(t, d * 0.6, d * 0.85) * 7 }), { sw: 0.5 }); face(A, t, [[0, 'happy'], [d * 0.6, 'eager']]);
      dust(t, [-24, 1, -15], st, 14, 1.3); C(cam, t / d, [4, 1.8, 36], [3, 2.2, 33], [-15, 13, -18], [-15, 14, -18], 18); shake(cam, t, st, 1.8, 0.6); }; },
  // 31 — It wasn't hunting noise. It came for the concert.
  //   Blocking: (a) the shop: it lands on Bonnie — thinking… gasp. (b) flashback: the giant on the bakery, leaning forward, both ears cupped toward the empty bandstand, hopeful. Waiting.
  //   Camera: (a) close on Bonnie, push (lens 34); (b) up at its face from the bandstand roof, the ears filling the frame (lens 28).
  (S, cam) => { let A, F, G; const I = scene(S, () => { const E = figg57(S); F = figg(S, 'flat', [F57.chair[0], F57.chair[1] - 1.35, F57.chair[2]], -40); A = bonnie(S, 'thinking', [F57.stool[0], F57.stool[1] - 1.5, F57.stool[2]], 70, { sock: true }); E.key(0, 4.8, 3.4, 1.3); return E; }); const X = scene(S, () => { const E = W(S, cam, 'golden', { boards: false }); E.cap.visible = false; E.bakery.scale.y = 0.3; G = shush(S, 'eager', [-24, -9.9, -20], 50); return E; });
    return (t, d) => { const [k, p] = seg(t, d, [0.44]); I.on(k === 0); X.on(k === 1); if (k === 0) { I.E.update(t); const g = d * 0.2; A.pose(ps(SIT, TUBA, idle(t, 0.5), anticipate(t, g), hit([[0, { lean: 12, nod: 8 }], [g, { lean: -4, nod: -8 }], [g + 0.4, { lean: 2, nod: -2 }]], t))); face(A, t, [[0, 'thinking'], [g, 'gasp'], [g + 0.45, 'eager']]); F.pose(ps(SIT, idle(t)));
        faceCam(cam, p, hw(A), 70, { dist: 6.2, lens: 34, side: -0.9, up: 0.1, push: 1.2 }); }
      else { const E = X.E; E.update(t); const u = t - d * 0.44; G.U(t, ps(SIT, { rFwd: 42, lFwd: 42, rUp: -18, lUp: -18, lean: 8 + sm(u, 0, 0.8) * 16, nod: 16 }), { sw: 0.55 + sm(u, 0.1, 0.7) * 0.7, flap: -0.1, twitch: 2 }); face(G, t, [[0, 'eager'], [d * 0.85, 'puppyeyes']]); E.giant(10, 16, 16, 0.3, 0xffe0c0); const h = hw(G); C(cam, p, [h[0] + 15, 13, h[2] + 20], [h[0] + 13.5, 13.6, h[2] + 18], [h[0], h[1] + 1, h[2]], [h[0], h[1] + 1, h[2]], 28); } }; },
  // 32 — For sixty years, it's waited for the end of that song!
  //   Blocking: night. (a) the mountain top against the moon: the Shush sitting up there alone, knees up, ears drooping, looking down at the silent town. (b) its face: patient, sad, one ear still turned toward us.
  //   Camera: (a) long lens from the town, slow pull back (lens 50); (b) close beside the peak (lens 34).
  (S, cam) => { const E = W(S, cam, 'night'); E.cap.visible = false; E.eyes(0); const A = shush(S, 'sad', [0, 109, -239]); E.moon.position.set(30, 262, -470); E.moon.lookAt(-20, 6, 34);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.5]); A.U(t, ps(SIT, { rFwd: 46, lFwd: 46, rUp: -16, lUp: -16, lean: 16, nod: 20 + Math.sin(t * 0.9) * 2, tilt: 5 }), { flap: 0.45, sw: k ? 0.5 : 0, twitch: k ? 1.6 : 0 }); E.giant(k ? 20 : -60, 170, -180, k ? 0.35 : 0.8); face(A, t, [[0, 'sad'], [d * 0.78, 'puppyeyes']]);
      if (k === 0) C(cam, p, [-20, 6, 34], [-21, 6, 40], [0, 138, -238], [0, 136, -238], 50, 46); else { const h = hw(A); C(cam, p, [h[0] + 16, h[1] - 3, h[2] + 46], [h[0] + 14, h[1] - 2.5, h[2] + 41], [h[0], h[1] + 1.5, h[2]], [h[0], h[1] + 1.5, h[2]], 30); } }; },
  // 33 — "How does it end?"
  //   Blocking: Bonnie, almost off her stool.
  //   Camera: close, front 3/4, quick push (lens 36).
  (S, cam) => { const E = figg57(S); const F = figg(S, 'softsmile', [F57.chair[0], F57.chair[1] - 1.35, F57.chair[2]], -40), A = bonnie(S, 'eager', [F57.stool[0], F57.stool[1] - 1.5, F57.stool[2]], 70, { sock: true }); E.key(0, 4.8, 3.4, 1.3);
    return (t, d) => { E.update(t); A.pose(ps(SIT, TUBA, idle(t, 0.5), hit([[0, { lean: 8 }], [0.3, { lean: 22 }]], t), talk(t, 1), look(lookAt(A, hw(F)), 0.5))); F.pose(ps(SIT, idle(t))); faceCam(cam, t / d, hw(A), 70, { dist: 5.4, lens: 36, side: -0.9, up: 0.1, push: 0.9 }); }; },
  // 34 — "One note. Mine. I never got to play it."
  //   Blocking: Mr. Figg opens a dusty little case on his knees (0.3 s): gold light on his face. He lifts out the triangle by its string and holds it up between them; his eyes fill.
  //   Camera: close on Figg and the case, tilting up with the triangle (lens 32).
  (S, cam) => { const E = figg57(S); const F = figg(S, 'softsmile', [F57.chair[0], F57.chair[1] - 1.35, F57.chair[2]], -40, { tri: true }), A = bonnie(S, 'ooh', [F57.stool[0], F57.stool[1] - 1.5, F57.stool[2]], 70, { sock: true }); F.beat.visible = false; const cs = new THREE.Group(); S.add(cs); const cm = new THREE.MeshStandardMaterial({ color: 0x2a2224, roughness: 0.6 }); const base = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.3, 1.2), cm); cs.add(base); const lid = new THREE.Group(); lid.position.set(0, 0.15, -0.6); cs.add(lid); const lm = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.16, 1.2), cm); lm.position.set(0, 0.08, 0.6); lid.add(lm); const vel = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.05, 1.0), new THREE.MeshStandardMaterial({ color: 0x8a2a3a, roughness: 1 })); vel.position.y = 0.16; cs.add(vel); const L = new THREE.PointLight(GOLD, 0, 14, 1.5); cs.add(L); L.position.y = 0.8;
    return (t, d) => { E.update(t); const op = 0.3, up = sm(t, op + 0.25, op + 0.9); F.root.updateMatrixWorld(true); cs.position.copy(F.body.localToWorld(V(0, 0.42, 1.25))); cs.rotation.y = F.root.rotation.y; lid.rotation.x = -1.9 * hn([[op - 0.2, 0], [op + 0.1, 1]], t); L.intensity = 5 * sm(t, op - 0.1, op + 0.3);
      F.pose(ps(SIT, idle(t, 0.4), { rFwd: 46, rUp: -12, lFwd: lerp(46, 112, up), lUp: lerp(-12, -4, up), nod: lerp(18, -2, up) }, talk(t, 0.8))); F.H(t, 0.25 * up); F.tri.visible = t > op + 0.2; face(F, t, [[0, 'softsmile'], [d * 0.62, 'tearful']]); A.pose(ps(SIT, TUBA, idle(t, 0.5), { lean: 16 }, look(lookAt(A, F.tri.position), 0.5)));
      const h = hw(F); C(cam, t / d, [h[0] - 2.4, h[1] - 0.6, h[2] + 6.2], [h[0] - 2.0, h[1] - 0.1, h[2] + 5.5], [h[0] + 0.5, h[1] - 1.5, h[2] + 0.4], [h[0] + 0.6, h[1] - 0.7, h[2] + 0.5], 30); }; },
  // 35 — So that night, I climbed the bandstand.
  //   Blocking: night, every window dark. The boards lie pulled off on the grass. Bonnie — tiny — climbs the steps with the tuba toward the black gap and the mountain.
  //   Camera: far back and low on Main Street, slow push; the mountain and the stars above the roof (scale shot, lens 24).
  (S, cam) => { const E = W(S, cam, 'night', { boards: false }); E.windows(0); E.shopWin(0); E.sideWin.emissiveIntensity = 0; E.bandLight(0.4); E.key(0, 5, 13, 1.6, 0, 0xffd8a0, 30); const A = bonnie(S, 'determined', [0, 0, 12], 180, { sock: true }); const old = new THREE.MeshStandardMaterial({ color: 0x6a5e50, roughness: 1 }); [[-4.6, 9.6, 0.5], [-5.4, 11, -0.3], [4.8, 10.2, 1.1]].forEach(([x, z, r]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.14, 0.7), old); b.position.set(x, 0.1, z); b.rotation.y = r; b.castShadow = true; S.add(b); });
    return (t, d) => { E.update(t); const z = lerp(12.4, 4.6, sm(t, -0.2, d * 0.96)); place(A, 0, 1.5 * sm(-z, -8.7, -6.0), z, 180); const w = walk(t, 0.95, 30); A.pose(ps({ rLeg: w.rLeg, lLeg: w.lLeg, bob: w.bob }, TUBA, { nod: -8 }));
      C(cam, t / d, [3.6, 1.4, 38], [2.8, 1.8, 33], [0, 9.5, 0], [0, 10.5, 0], 24); }; },
  // 36 — I took the sock out.
  //   Blocking: on the platform, facing the mountain. She reaches up into the bell, pulls (0.35 s) and flicks the striped sock over her shoulder.
  //   Camera: close from outside the rail, low, her face and the bell (lens 36).
  (S, cam) => { const E = W(S, cam, 'night', { boards: false }); E.windows(0); E.shopWin(0); E.sideWin.emissiveIntensity = 0; E.bandLight(0.6); E.key(-3.5, 7.5, -9.5, 1.5, 0, 0xffd8a0, 30); const A = bonnie(S, 'determined', BM, 180, { sock: true }); const sk = sock57(0.9); S.add(sk); sk.visible = false;
    return (t, d) => { E.update(t); const pu = 0.36; A.pose(ps(idle(t), TUBA, hit([[0, { lUp: 60, lFwd: 60 }], [pu - 0.08, { lUp: 150, lFwd: 30 }], [pu + 0.12, { lUp: 100, lFwd: -20 }], [pu + 0.5, { lUp: -4, lFwd: 50 }]], t), { turn: hn([[pu, 0], [pu + 0.25, 24]], t) })); face(A, t, [[0, 'determined'], [pu + 0.15, 'smirk']]); A.tuba.userData.sock.visible = t < pu; sk.visible = t >= pu; const b = A.bell(), u = t - pu; sk.position.set(b.x + u * 3.2, b.y + u * 5 - u * u * 9, b.z + u * 5.5); sk.rotation.set(u * 9, u * 5, 0);
      C(cam, t / d, [-4.8, 6.6, -10.8], [-4.3, 6.6, -10.0], [-1.0, 6.7, -4.6], [-1.0, 6.7, -4.6], 34); }; },
  // 37 — The mayor's chalkboard said: "Don't you dare."
  //   Blocking: Mayor Mimms at the foot of the steps in the lamplight, hopping from foot to foot, shaking the chalkboard at her: SHHH! DON'T YOU DARE. He mouths it too.
  //   Camera: high from the platform, over the top step, pushing down at him (lens 30).
  (S, cam) => { const E = W(S, cam, 'night', { boards: false }); E.windows(0); E.shopWin(0); E.sideWin.emissiveIntensity = 0; E.bandLight(0.6); E.key(1.5, 5.4, 8.6, 2.6, 0, 0xffd8a0, 30); const M = mayor(S, 'scold', [0.4, 0, 12.4], 180, ['SHHH!', "DON'T YOU", 'DARE']);
    return (t, d) => { E.update(t); const hp = Math.abs(Math.sin(t * 8)); M.pose(ps(BOARD, { bob: hp * 0.3, rLeg: Math.sin(t * 8) > 0 ? 24 : 0, lLeg: Math.sin(t * 8) < 0 ? 24 : 0, nod: -14, lean: -4 }, talk(t, 1))); M.H(-0.3 + hp * 0.15, Math.sin(t * 16) * 0.1); face(M, t, [[0, 'scold'], [d * 0.55, 'furious'], [d * 0.85, 'terror']]);
      C(cam, t / d, [1.7, 5.9, 3.0], [1.4, 5.6, 4.2], [0.4, 3.9, 12.4], [0.4, 3.9, 12.4], 30); }; },
  // 38 — I played, and every window in town lit up.
  //   Blocking: (a) Bonnie fills her lungs and BLOWS: gold rings roll out of the bell toward the mountain, notes everywhere, the string lights jump. (b) the town from above: windows snapping on, street by street.
  //   Camera: (a) low from outside the rail, the bell huge (lens 28), shake; (b) high crane over Main Street, rising (lens 24).
  (S, cam) => { const E = W(S, cam, 'night', { boards: false }); E.key(-3.5, 7.5, -9.5, 1.5, 0, 0xffd8a0, 30); const A = bonnie(S, 'determined', BM, 180); const rg = rings54(S, 7, GOLD), nt = notes(S, 14);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.5]); const bl = 0.3; A.pose(ps(idle(t), TUBA, anticipate(t, bl, 1.6), PLAY(t, ramp(t, bl, bl + 0.08)))); face(A, t, [[0, 'determined'], [bl, 'wince']]); const b = A.bell(); rg(t - bl, [b.x, b.y, b.z], [0.1, 0.55, -1], t > bl ? 1 : 0, { len: 46, r0: 1, grow: 12, rate: 1.3 }); nt.update(t, b, t > bl ? 1 : 0, { up: 8, spread: 6, size: 1.0, speed: 0.6 }); E.bandLight(t > bl ? 1 + Math.sin(t * 30) * 0.2 : 0.6);
      const w = (t0) => sm(t, t0, t0 + 0.12); E.windows(w(bl + 0.5), w(bl + 0.8), w(bl + 1.05)); E.shopWin(w(bl + 0.35)); E.sideWin.emissiveIntensity = 2.2 * w(bl + 0.65); E.eyes(0);
      if (k === 0) { C(cam, p, [-3.6, 4.4, -11.2], [-3.2, 4.7, -10.4], [-0.7, 6.6, -4.4], [-0.7, 6.6, -4.4], 28); shake(cam, t, bl, 0.9, 0.5); } else C(cam, p, [6, 30, 74], [4, 37, 66], [0, 8, -50], [0, 8, -50], 24); }; },
  // 39 — The mountain stood up.
  //   Blocking: the peak: the crags are ears. The whole top of the mountain unfolds — shoulders, arms — and stands against the stars, rocks rolling off it.
  //   Camera: the long-lens mountain frame again (lens 40), rumble shake.
  (S, cam) => { const E = W(S, cam, 'night', { boards: false }); E.cap.visible = false; E.eyes(0); const A = shush(S, 'flat', [0, 104, -241]); const dust = dust44(S, 22, 0x8a90c0);
    return (t, d) => { E.update(t); const up = hn([[0.04, 0], [d * 0.78, 1]], t); A.root.position.y = lerp(100, 122, up); A.U(t, { lean: lerp(74, 4, up), nod: lerp(40, 10, up), rUp: lerp(0, 22, up) - sm(t, d * 0.8, d) * 14, lUp: lerp(0, 22, up) - sm(t, d * 0.8, d) * 14, rFwd: lerp(70, 0, up), lFwd: lerp(70, 0, up) }, { flap: lerp(0.6, -0.15, up), twitch: 0 }); E.giant(-40, 150, -150, 1.0, 0xfff0c0); dust(t, [0, 120, -230], 0.05, 34, d);
      mtCam(cam, t / d, 40); shake(cam, t, 0.05, 1.0, d); }; },
  // 40 — It came down in four steps. The whole park jumped.
  //   Blocking: (a) two strides down the mountainside, each one a hillside long. (b) two more down the road: at the third footfall the benches hop and the bandstand roof jumps; at the fourth the roof pops clean off and sails away behind — and the Shush is standing over the green.
  //   Camera: (a) from the green, long (lens 30); (b) low beside the bandstand looking up the road (lens 20); a shake on every footfall.
  (S, cam) => { const E = W(S, cam, 'night', { boards: false }); E.cap.visible = false; E.eyes(0); const A = shush(S, 'flat', [0, 0, -230]); const d1 = dust44(S, 18, 0x9aa8d0), d2 = dust44(S, 22, 0x9aa8d0); const B = bonnie(S, 'terror', BM, 180); const nt = notes(S, 10);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.38]); const L = d * 0.38, f1 = L * 0.28, f2 = L * 0.8, f3 = L + 0.55, f4 = L + 1.2; let z, ph; if (k === 0) { z = lerp(-236, -128, t / L); ph = Math.PI / 2 + Math.PI * (t - f1) / (f2 - f1); } else { z = lerp(-112, -42, sm(t, L - 0.2, f4 + 0.1)); ph = Math.PI / 2 + Math.PI * (t - f3) / (f4 - f3); if (t > f4) ph = Math.PI * 1.5; }
      const sw = Math.sin(ph) * 36 * (t > f4 ? Math.max(0, 1 - (t - f4) * 3) : 1); place(A, 0, mtY(z), z, 0); A.U(t, { rLeg: sw, lLeg: -sw, rFwd: -sw * 0.7, lFwd: sw * 0.7, rUp: 8, lUp: 8, lean: 8, nod: 16, bob: Math.abs(Math.cos(ph)) * 0.1 }, { flap: -0.1 }); E.giant(-50, 60, -20, 0.45);
      B.pose(ps(idle(t), TUBA, PLAY(t, 1))); nt.update(t, B.bell(), 1, { up: 7, spread: 5, size: 0.8, speed: 0.6 });
      const hop = (t0, h) => { const u = (t - t0) / 0.4; return u > 0 && u < 1 ? Math.sin(u * Math.PI) * h : 0; }; E.benches.forEach((b, i) => { b.position.y = hop(f3 + i * 0.03, 0.8) + hop(f4 + i * 0.03, 1.5); b.rotation.z = hop(f4, 0.1) * (i % 2 ? 1 : -1); }); E.bushes.forEach((b, i) => { b.scale.y = 0.8 + hop(f3, 0.15) + hop(f4, 0.25); });
      const fl = ramp(t, f4, f4 + 1.0); E.roof.position.set(-fl * 14, 8.7 + hop(f3, 1.1) + fl * 16 - fl * fl * 22, -fl * 12); E.roof.rotation.set(-fl * 1.4, 0, fl * 1.9); d1(t, [5, 0.5, -52], f3, 16, 1.0); d2(t, [-5, 0.5, -36], f4, 20, 1.2);
      if (k === 0) C(cam, p, [-17, 3, 9], [-16.6, 3.4, 7.6], [-3, 110, -230], [-2, 70, -170], 30); else C(cam, p, [23, 1.8, 9.5], [22, 2.2, 8], [1, 13, -22], [1, 16, -22], 20); [f1, f2, f3, f4].forEach((f, i) => shake(cam, t, f, [0.5, 0.8, 1.4, 2.2][i], 0.45)); }; },
  // 41 — Everybody hid. I kept playing.
  //   Blocking: (a) two townsfolk drop behind a bench, one after the other; two pairs of eyes come back up over it. (b) Bonnie on the platform, eyes shut, still playing — and behind her the indigo wall of the Shush, standing.
  //   Camera: (a) low in front of the bench (lens 30); (b) her profile from the east rail, notes streaming (lens 30).
  (S, cam) => { const E = W(S, cam, 'night', { boards: false, roof: false }); E.cap.visible = false; E.eyes(0); E.key(1.5, 5.4, 8.6, 2.2, 0, 0xffd8a0, 30); E.key(1, 7.5, -9.5, 1.2, 1, 0xffd8a0, 26); const A = shush(S, 'flat', [0, 0, -42]); const B = bonnie(S, 'wince', BM, 180); const P = [towns(S, 3, 'terror', [-4.4, 0, 13.2], 176), towns(S, 8, 'bugeyes', [5.2, 0, 13.4], -176)]; const M = mayor(S, 'terror', [0.4, 0, 12.4], 180, ['SHHH!', "DON'T YOU", 'DARE']); const nt = notes(S, 12), rg = rings54(S, 5, GOLD);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.45]); A.U(t, { nod: 22, lean: 6, rUp: 8, lUp: 8 }, { sw: 0.6, twitch: 2 }); E.giant(-40, 40, 0, 0.35); P.forEach((a, i) => { const t0 = 0.1 + i * 0.16; a.root.position.y = -2.0 * hn([[t0, 0], [t0 + 0.18, 1.15], [t0 + 0.5, 0.78]], t); a.pose({ rFwd: 150 * ramp(t, t0, t0 + 0.2), lFwd: 150 * ramp(t, t0, t0 + 0.2), tilt: Math.sin(t * 30 + i) * 1.5, nod: -6 }); });
      M.pose(ps(BOARD, { nod: -10, tilt: Math.sin(t * 30) * 1.4, bob: -0.3 * sm(t, 0.05, 0.3) })); M.H(sm(t, 0.05, 0.3) * 1.25, 0);
      B.pose(ps(idle(t), TUBA, PLAY(t, 1), { tilt: Math.sin(t * 26) * 1.0 })); const b = B.bell(); nt.update(t, b, 1, { up: 8, spread: 5, size: 0.9, speed: 0.6 }); rg(t, [b.x, b.y, b.z], [0, 0.7, -1], 1, { len: 30, r0: 1, grow: 9, rate: 1.3 });
      if (k === 0) C(cam, p, [1.7, 6.2, 2.6], [1.4, 5.8, 3.8], [0.4, 3.4, 12.6], [0.4, 3.4, 12.6], 24); else C(cam, p, [1.7, 5.6, -11.4], [1.3, 5.8, -10.4], [0, 6.45, -4.5], [0, 6.45, -4.5], 32); }; },
];
