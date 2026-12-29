// Episode 076 — Who Keeps Stopping My Train? — lines 18–30: tonight, Larkhill slides past, the brake, the run back along the track, the waiting room, the wall.
import * as THREE from 'three';
import { idle, walk, run, D, talk, lookAt, anticipate, car76, wait76, watch76, lantern76 } from '../../engine/kit.js';
import { W, C, CT, mk, faye, pax, train, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hn, sml, shake, look, face, hand, hold, hold2, allow, scene, M76, C76, W76, far } from './common.js';
import { ride, LARK } from './shots_a.js';

const GY = M76.gy;
const DARK = { name: 'LARKHILL', trim: 0x2f5a44, lit: 0, lamps: 0.6 };
// Faye's lantern in a hand: L = lamp(S, k); L.at(A, side)
export const lamp = (S, k = 1, dist = 26) => { const g = lantern76(k, dist); S.add(g); g.at = (A, side = 'L', dy = -1.1) => hold(g, A, side, dy, 0, 0); return g; };
// the waiting room at night: room(S, cam, { lamp }) → E
export const room = (S, cam, o = {}) => { const E = wait76(S, o); S.userData.creep = 0; return E; };

export const SHOTS_B = [
  // 18 — Then came tonight. Six twelve.
  //   Blocking: night. (a) Faye's pocket watch in her hand: 6:12 exactly. (b) she looks up from it toward the window, already braced for the brakes.
  //   Camera: (a) close on the watch (lens 44); (b) her face, 3/4, the dark moor running past behind her (lens 36).
  (S, cam) => { const { E, Car } = ride(S, cam, { time: 'night', lit: 0.8 }); const A = faye(S, 'flat', [4, 0, 6], 90); const w = watch76(6, 12); w.scale.setScalar(0.62); S.add(w);
    return (t, d) => { E.update(t); E.scroll(-420 + t * 34); Car.spin(t * 60); const cut = d * 0.46; const lk = sm(t, cut, cut + 0.3); A.pose(ps(idle(t, 1, 1), { rFwd: 78, rUp: -14, nod: 16 * (1 - lk), turn: 50 * lk, bob: Math.sin(t * 12) * 0.02 })); face(A, t, [[0, 'flat'], [cut + 0.2, 'worried']]); hold(w, A, 'R', 0.3, 0.1, 0); w.rotation.y = 0.6;
      if (t < cut) { const p = w.position; C(cam, t / cut, [p.x + 1.5, p.y + 0.5, p.z + 2.0], [p.x + 1.2, p.y + 0.4, p.z + 1.6], [p.x, p.y, p.z], [p.x, p.y, p.z], 44); } else faceCam(cam, (t - cut) / (d - cut), hd(A), 90, { dist: 6.2, lens: 36, side: -1.4, up: 0.1 }); }; },
  // 19 — Larkhill slid past my window, and kept on sliding.   (THE HOOK)
  //   Blocking: night. Faye stands at the door window, both hands on the glass. The running-in board LARKHILL slides across the window — then the dark station — and none of it slows down. (b) from outside, riding with the train: her face behind the glass, a platform lamp whipping across it.
  //   Camera: (a) inside, over her shoulder, the station sliding through the windows (lens 24); (b) on the platform side, travelling with her, close (lens 36).
  (S, cam) => { const { E, Car } = ride(S, cam, { time: 'night', lit: 0.9, station: DARK }); const A = faye(S, 'worried', [10, 0, 3.45], 180); const K = E.key(9.2, 4.9, -0.6, 0, 0, 0xffe2c0, 11);
    return (t, d) => { E.update(t); const X = -62 + t * 34; K.intensity = t < d * 0.47 ? 0 : 13; E.scroll(X); Car.spin(t * 60); Car.doorN(0); const cut = d * 0.47; const hu = sm(t, 0.15, 0.5); const tg = t < cut ? [-22 - X, 5, -5] : [4 - X, 4.3, -7];
      A.pose(ps(idle(t, 0.6, 1), { rFwd: 92 * hu, lFwd: 92 * hu, rUp: 16 * hu, lUp: 16 * hu, lean: 5 * hu }, look(lookAt(A, tg), t < cut ? 0.8 : 0.3))); face(A, t, [[0, 'worried'], [cut * 0.7, 'stunned'], [cut + (d - cut) * 0.55, 'gasp']]);
      if (t < cut) C(cam, t / cut, [12.3, 5.2, 8.8], [12.0, 5.1, 8.1], [8.6, 4.3, 0], [8.2, 4.3, 0], 24); else C(cam, (t - cut) / (d - cut), [8.2, 4.5, -3.8], [8.7, 4.5, -3.1], [10, 4.55, 3.45], [10, 4.55, 3.45], 36); }; },
  // 20 — No brakes, and no light in the window.
  //   Blocking: (a) what she sees: the waiting-room window, black, sliding by under one cold lamp. (b) her face against the glass, breath caught.
  //   Camera: (a) from the door, panning to hold the dark window as it goes (lens 30); (b) outside, tight on her eyes (lens 46).
  (S, cam) => { const { E, Car } = ride(S, cam, { time: 'night', lit: 0.9, station: DARK }); const A = faye(S, 'gasp', [10, 0, 3.45], 180); const K = E.key(10.6, 4.8, -0.4, 0, 0, 0xffe2c0, 11);
    return (t, d) => { E.update(t); const X = -13 + t * 22; K.intensity = t < d * 0.5 ? 0 : 13; E.scroll(X); Car.spin(t * 60); const cut = d * 0.5; A.root.visible = t >= cut; A.pose(ps(idle(t, 0.6, 1), { rFwd: 92, lFwd: 92, rUp: 16, lUp: 16, lean: 5 }, look(lookAt(A, [4 - X, 4.3, -7]), 0.3))); face(A, t, [[0, 'gasp'], [cut + (d - cut) * 0.5, 'worried']]);
      if (t < cut) CT(cam, [9.9, 4.6, 3.0], [4 - X, 4.3, -7], 30); else C(cam, (t - cut) / (d - cut), [11.3, 4.4, -2.6], [11.1, 4.45, -2.1], [10, 4.6, 3.45], [10, 4.6, 3.45], 38); }; },
  // 21 — That's how I knew who the stop was for.
  //   Blocking: she turns from the door and stares back down the carriage, one hand coming up to her mouth; her eyes fill.
  //   Camera: close-up from the aisle, slow push (lens 38).
  (S, cam) => { const { E, Car } = ride(S, cam, { time: 'night', lit: 0.9 }); const A = faye(S, 'stunned', [9.4, 0, 5.4], -90);
    return (t, d) => { E.update(t); E.scroll(80 + t * 34); Car.spin(t * 60); const h = sm(t, d * 0.25, d * 0.6); A.pose(ps(idle(t, 1, 1), { lFwd: 122 * h, lUp: -10 * h, nod: 4 * h })); face(A, t, [[0, 'stunned'], [d * 0.5, 'teary']]); faceCam(cam, t / d, hd(A), -90, { dist: 5.8, lens: 38, side: 0.7, up: 0.1 }); }; },
  // 22 — You only notice a light the night it goes out.
  //   Blocking: memory — the frosted window on any other evening: warm, and (if you look) the soft shape of somebody sitting behind it. At "goes out" the glow dies and the glass is just glass.
  //   Camera: drifting in on the window from the track (lens 34), dreamy grade.
  (S, cam) => { const E = W(S, cam, { time: 'dusk', station: LARK }, [4, -4]); S.userData.comp = 1.5; let base = null;
    return (t, d) => { E.update(t); const g = E.St.glass, L = E.St.WL; if (base === null) base = [1.0, L.intensity]; const T = d * 0.66; const k = t < T ? 0.92 + Math.sin(t * 9) * 0.05 : Math.max(0, 1 - (t - T) / 0.12); g.emissiveIntensity = base[0] * k + 0.02; g.color.setScalar(0.1 + 0.9 * k); L.intensity = base[1] * k;
      C(cam, t / d, [7.4, 3.7, 1.4], [5.6, 4.1, -1.8], [4, 4.3, -7], [4, 4.3, -7], 34); }; },
  // 23 — I pulled the emergency brake. Nothing. Rules are rules.
  //   Blocking: (a) Faye throws herself at the red handle on the end wall and hauls it down, twice, with her whole weight. The moor keeps flying past the windows. (b) the Number Nine, tiny, lit, not slowing, crossing the whole dark moor under the moon.
  //   Camera: (a) from the cut side, 3/4 on her (lens 30); (b) very wide from the south, half the frame is night sky (lens 20) — scale shot.
  (S, cam) => { const { E, Car } = ride(S, cam, { time: 'night', lit: 0.9, cut: 'S+' }); const A = faye(S, 'determined', [11.5, 0, 7.0], 52); const Tr = train(S, { coaches: 2 }); Tr.g.visible = false;
    return (t, d) => { E.update(t); const cut = d * 0.6; if (t < cut) { E.scroll(200 + t * 38); Car.spin(t * 66); const y1 = hn([[0.15, 0], [0.38, 1], [0.62, 0.15], [0.85, 1], [1.2, 1]], t); Car.brake(y1); A.pose(ps(idle(t, 0.5, 1), { rFwd: 132 - 46 * y1, lFwd: 126 - 44 * y1, rUp: 6, lUp: -6, bob: -0.5 * y1, lean: 8 * y1 })); face(A, t, [[0, 'determined'], [0.5, 'furious'], [cut * 0.86, 'frazzled']]); C(cam, t / cut, [8.4, 4.9, 12.8], [8.9, 4.8, 12], [12.0, 4.5, 7.2], [12.0, 4.4, 7.2], 30); }
      else { const u = t - cut; Car.g.visible = false; A.root.visible = false; Tr.g.visible = true; E.scroll(480); Tr.X(-70 + u * 46); Tr.U(t, 46); C(cam, u / (d - cut), [14, 5, 92], [10, 6.5, 86], [-6, 14, 6], [-2, 14, 6], 20); } }; },
  // 24 — So at the next station, I jumped off, and I ran.
  //   Blocking: MOORSIDE at night; somebody is waiting under the lamp for somebody else, so the train stops. Faye drops out of the door before it has finished, lantern in her fist, lands, and sprints down the platform — the wrong way.
  //   Camera: on the platform ahead of her, low; she runs at us and past (lens 26).
  (S, cam) => { const E = W(S, cam, { time: 'night', station: { name: 'MOORSIDE', trim: 0x2a4a7a, lit: 1 } }, [4, 0]); const Tr = train(S, { real: true }); Tr.car.doorN(1); const A = faye(S, 'determined', [10, 0, 3.6], 180); const L = lamp(S, 1); const Wt = pax(S, 7, 'happy', [15, 0, -4.4], 20);
    return (t, d) => { E.update(t); Tr.U(t, 0); const T = 0.5; const j = clamp01(t / T); if (t < T) { place(A, 10, Math.sin(j * Math.PI) * 0.9, lerp(3.6, -0.6, j), 180); A.pose(ps({ rLeg: 30 * Math.sin(j * Math.PI), lLeg: -20 * Math.sin(j * Math.PI), rUp: 40, lUp: 40, lean: 10 })); } else { const u = clamp01((t - T) / (d - T)); const x = lerp(10, -4.5, u * u * 0.4 + u * 0.6); const tr = sm(t, T, T + 0.25); place(A, x, 0, lerp(-0.6, -1.2, u), lerp(180, 270, tr)); A.pose(ps(run(t, 1.9, 48), { lean: 12 })); }
      face(A, t, [[0, 'determined']]); L.at(A, 'L'); Wt.pose(ps(idle(t, 1, 3), { rUp: 120 + Math.sin(t * 9) * 14, turn: -30 * sm(t, 0.6, 1.0) })); face(Wt, t, [[0, 'happy'], [0.9, 'confused']]);
      C(cam, t / d, [-7.5, 2.3, -3.8], [-8.6, 2.6, -4.0], [7, 3.6, -0.4], [-2, 3.8, -1.2], 26); }; },
  // 25 — Three miles back, along the track.
  //   Blocking: the moor at night, enormous. Two rails catching the moonlight all the way to the horizon, and one small warm light bobbing along between them: Faye, running.
  //   Camera: high and wide, craning up and away as she comes (lens 20) — scale shot.
  (S, cam) => { const E = W(S, cam, { time: 'night', station: null, area: 70 }, [0, 6]); const A = faye(S, 'determined', [14, GY + 0.45, 6], -90); const L = lamp(S, 1.6, 40);
    return (t, d) => { E.update(t); place(A, 14 - t * 9.5, GY + 0.45, 6, -90); A.pose(ps(run(t, 1.8, 48), { lean: 12 })); L.at(A, 'L'); C(cam, t / d, [-20, 4.5, 15], [-25, 9, 20], [3, 1.5, 6], [0, 1, 6], 20); }; },
  // 26 — The waiting room was dark. I'd never looked inside.
  //   Blocking: (a) Larkhill at night. Faye, out of breath, in front of the WAITING ROOM door; she lifts the lantern and pushes — it was never locked. (b) inside: the door swings, moonlight and lantern light fall into a room she has never seen; she takes two steps in.
  //   Camera: (a) behind her, 3/4, pushing toward the door (lens 28); (b) from deep in the room looking back at her in the doorway (lens 24).
  (S, cam) => { const Out = scene(S, () => W(S, cam, { time: 'night', station: DARK }, [-3, -3])); const A1 = faye(S, 'exhausted', [-3.5, 0, -4.4], 180); const L1 = lamp(S, 1); const o1 = [A1.root, L1];
    const In = scene(S, () => room(S, cam, { doorOpen: 0 })); const A2 = faye(S, 'worried', [6.6, 0, -3.5], -90); const L2 = lamp(S, 1.5, 30); const o2 = [A2.root, L2];
    return (t, d) => { const cut = d * 0.46; const a = t < cut; Out.on(a); In.on(!a); o1.forEach(o => { o.visible = a; }); o2.forEach(o => { o.visible = !a; }); S.userData.look = 'night';
      if (a) { Out.E.update(t); const k = sm(t, cut * 0.55, cut); Out.E.door(k * 0.6); const up = sm(t, cut * 0.2, cut * 0.5); A1.pose(ps(idle(t, 1, 1), { lFwd: 84 * up, lUp: 10, rFwd: 70 * k, bob: Math.sin(t * 7) * 0.06 * (1 - k), lean: 6 + 6 * k })); face(A1, t, [[0, 'exhausted'], [cut * 0.5, 'worried']]); L1.at(A1, 'L', -1.0); C(cam, t / cut, [3.2, 4.2, 2.4], [1.6, 4.3, 0.6], [-3.3, 3.9, -7], [-3.3, 3.9, -7], 28); }
      else { const u = t - cut, Ln = d - cut; In.E.update(t); In.E.door(sm(u, 0, 0.5)); const st = sm(u, 0.4, Ln * 0.9); place(A2, lerp(7.0, 4.6, st), 0, -3.5, -90); A2.pose(ps(st > 0 && st < 1 ? walk(t, 0.8, 18) : idle(t, 1, 1), { lFwd: 96, lUp: 12 }, look(lookAt(A2, [-5, 3.5, -4]), 0.5))); face(A2, t, [[0, 'worried'], [cut + Ln * 0.6, 'ooh']]); L2.at(A2, 'L', -1.0); C(cam, u / Ln, [-3.8, 4.3, 2.4], [-3.2, 4.2, 1.6], [5.2, 4.1, -3.6], [5.0, 4.1, -3.6], 24); } }; },
  // 27 — One chair, pulled right up to the window.
  //   Blocking: the chair, square to the window, moonlight across its seat, the plaid blanket over its back. Faye walks slowly toward it, lantern first.
  //   Camera: over her shoulder, gliding in on the chair and the window (lens 26).
  (S, cam) => { const E = room(S, cam, {}); const A = faye(S, 'ooh', [2.4, 0, -2.4], -90); const L = lamp(S, 1.5, 30);
    return (t, d) => { E.update(t); const wk = clamp01(t / d); place(A, lerp(2.6, 1.0, wk), 0, lerp(-6.9, -6.3, wk), -104); A.pose(ps(walk(t, 0.7, 16), { lFwd: 80, lUp: 8 }, look(lookAt(A, [-5.4, 3, -4.2]), 0.6))); L.at(A, 'L', -1.0); C(cam, t / d, [5.6, 5.3, 2.8], [4.0, 4.9, 1.8], [-5.0, 3.2, -4.4], [-5.2, 3.1, -4.4], 26); }; },
  // 28 — A blanket, a flask, two cups. One never used.
  //   Blocking: three looks in her lantern light. (a) the blanket, worn through at one corner. (b) the little table: a tartan flask, a brown-ringed mug — and a second mug. (c) the second mug: still white, its price tag still on its string.
  //   Camera: (a) lens 36, (b) lens 30 pushing, (c) lens 44, each drifting.
  (S, cam) => { const E = room(S, cam, {}); const A = faye(S, 'worried', [-3.3, 0, -8.0], -90); const L = lamp(S, 0.6, 30);
    return (t, d) => { E.update(t); const c1 = d * 0.27, c2 = d * 0.58; A.pose(ps(idle(t, 1, 1), { lFwd: 80, lUp: 8 })); L.position.set(-2.6, 4.6, -4.0); if (t < c1) { L.position.set(-2.4, 3.6 + Math.sin(t * 2) * 0.1, -3.6); C(cam, t / c1, [-1.0, 4.7, -2.0], [-1.6, 4.5, -2.4], [-4.3, 3.7, -4.2], [-4.3, 3.7, -4.2], 36); }
      else if (t < c2) C(cam, (t - c1) / (c2 - c1), [-3.9, 4.0, -5.7], [-4.3, 3.8, -6.0], [-6.4, 2.9, -6.9], [-6.4, 2.9, -6.9], 30); else C(cam, (t - c2) / (d - c2), [-4.6, 3.9, -4.9], [-5.0, 3.7, -5.2], [-7.05, 2.72, -6.15], [-7.05, 2.72, -6.15], 44); }; },
  // 29 — And on the wall, pencil marks. Thousands of them.
  //   Blocking: (a) the lantern comes up beside the back wall: pencil strokes, in fives, row on row. (b) she steps back with the lantern over her head — the whole wall, corner to corner, floor rail to ceiling.
  //   Camera: (a) gliding along the wall, close (lens 30); (b) pulling back behind her to the whole wall (lens 22).
  (S, cam) => { const E = room(S, cam, {}); const A = faye(S, 'ooh', [-3.6, 0, -6.8], 180); const L = lamp(S, 1.2, 34); S.userData.creep = -1;
    return (t, d) => { E.update(t); const cut = d * 0.46; if (t < cut) { place(A, -3.6, 0, -6.8, 180); A.pose(ps(idle(t, 1, 1), { rFwd: 100, rUp: -20 })); L.position.set(-2.2 + t * 1.6, 4.9, -7.7); C(cam, t / cut, [-1.8, 4.7, -6.3], [1.0, 4.9, -6.5], [-1.4, 4.9, -9], [1.4, 5.0, -9], 30); }
      else { const u = t - cut, Ln = d - cut; const bk = sm(u, 0, Ln); place(A, 0.6, 0, lerp(-6.8, -5.6, bk), 180); A.pose(ps(idle(t, 1, 1), { rFwd: 150, rUp: 8, nod: -14, lUp: 14 })); face(A, t, [[0, 'ooh'], [cut + Ln * 0.5, 'stunned']]); L.at(A, 'R', -0.9); C(cam, u / Ln, [0.3, 4.2, -1.4], [0.8, 4.7, 3.3], [0.2, 4.9, -9], [0.2, 4.9, -9], 22); } }; },
  // 30 — One for every evening, for nineteen years.
  //   Blocking: (a) the last row, low on the wall: the newest group has three strokes, and a pencil hangs beside it on a string. (b) Faye, lantern at her feet, one hand over her mouth; her eyes go along the wall and spill over.
  //   Camera: (a) close on the last marks (lens 40); (b) her face, 3/4 from the wall side, slow push (lens 30).
  (S, cam) => { const E = room(S, cam, {}); const A = faye(S, 'tearful', [0.6, 0, -6.4], 150); const L = lamp(S, 1.5, 30); L.position.set(2.0, 0, -7.5);
    return (t, d) => { E.update(t); const cut = d * 0.36; const h = sm(t, cut, cut + 0.5); A.pose(ps(idle(t, 1, 1), { lFwd: 124 * h, lUp: -8, nod: 10 - 16 * sm(t, cut + 0.6, d), turn: -30 * sm(t, cut + 0.6, d) }, t > d * 0.75 ? { bob: Math.abs(Math.sin(t * 9)) * 0.03 } : {})); face(A, t, [[0, 'tearful'], [cut + (d - cut) * 0.6, 'weepy']]);
      if (t < cut) C(cam, t / cut, [1.5, 3.2, -6.9], [1.2, 3.05, -7.3], [0.6, 2.72, -8.92], [0.6, 2.72, -8.92], 40); else C(cam, (t - cut) / (d - cut), [4.3, 4.3, -8.1], [3.8, 4.4, -8.0], [0.6, 4.6, -6.4], [0.6, 4.62, -6.4], 28); }; },
];
