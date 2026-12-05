// Episode 039 (The Forest Followed Me Home) — lines 2–31: the sign, one pine cone, the trees get closer, the highway chase, the gas station, the bus, the lift, the knock, the ranger.
import * as THREE from 'three';
import { POSES, SIT, idle, walk, run, D, camPath as C, seg, hit, track, talk, lookAt, anticipate, pinky, sitOn, pines39, road39, grayStreet39, beaFlat39, hall39, PINES39, GAS39, GRAY39, FLAT39, HALL39, BUS39, pine39, pineWalk, car39, bus39, cone39, bow39, ticket39, squeegee39, phone36, mug38 } from '../../engine/kit.js';
import { bea, mk, BEA, DUKE, HOLLIS, OFFICER, ps, ramp, sm, lerp, headOf, place, faceCam, hd, hw, allow, hold, hn, lin, sml, shake, rumble, arc, look, face, clamp01, V, grove, tp, tidle, tset, ARMS, twalk, spots, tlook } from './common.js';

export const far = (cam, f = 1600) => { cam.far = f; cam.updateProjectionMatrix(); };
export const CROUCH = { rLeg: 85, lLeg: 85 };
export const ox = (v, X) => [v[0] + X, v[1], v[2]];
// Bea in the driver's seat of car39 (the car faces +x)
export const ride = (car, A) => { car.g.add(A.root); A.root.position.set(car.seat[0], car.seat[1] - 1.5, car.seat[2]); A.root.rotation.y = 90 * D; };
export const DRIVE = { ...SIT, rFwd: 62, lFwd: 62, rUp: -8, lUp: -8 };
// the trailhead with Bea's car parked and the eight "ordinary" trees along the forest edge (eyes shut until they move)
const EDGE = [-21, -15, -9.5, -4, 2.5, 8, 14, -1];
export const trail = (S, cam, o = {}) => { const E = pines39(S, o); far(cam); const car = car39(S); car.g.position.set(-9, 0, 8); const TR = grove(S, 8, { seed: 2, hmin: 14, hmax: 19 }); TR.forEach((P, i) => { tset(P, EDGE[i], i === 7 ? -8.2 : -10 - (i % 2) * 0.8, 0); P.pose({ blink: 1 }); }); return { E, car, TR }; };
const still = (TR, t, eyes = 1) => TR.forEach(P => P.pose(tp(ARMS, { tilt: Math.sin(t * 0.8 + P.ph) * 0.8, blink: eyes })));
// a file / herd of trees running along +x behind X (rows across the road)
export const herdPos = (n, seed = 3, { gap = 8, w = 11 } = {}) => { let s = seed * 77; const R = () => (s = (s * 9301 + 49297) % 233280) / 233280; return [...Array(n)].map((_, i) => [-(Math.floor(i / 3)) * gap - R() * 4, ((i % 3) - 1) * (w * 0.62) + (R() - 0.5) * 3]); };

export const SHOTS_A = [
  // 2 — The sign said, "Take nothing from Whisper Pines."
  //   Blocking: golden hour at the trailhead. (a) low and wide: the sign towers over Bea, who walks up to it reading, the forest wall and Mount Grady behind; (b) her face next to the red "(WE MEAN IT)" board —
  //   she reads it, glances both ways, smirks. Camera: (a) ground-level push-in tilting up the sign, lens 20; (b) 3/4 close-up, lens 36.
  (S, cam) => { const { E, TR } = trail(S, cam); const A = bea(S, 'happy', [-3, 0, 6], -140); E.key(-5, 5, 6, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.52]); E.update(t); still(TR, t);
      if (k === 0) { const u = sm(t, 0, d * 0.45); place(A, lerp(-1.5, -4.6, u), 0, lerp(7.5, 1.2, u), -146); A.pose(ps(idle(t), u < 1 ? walk(t, 1.25, 26) : {}, { nod: -14 * u })); C(cam, q, [6.5, 1.2, 21], [4.4, 1.8, 17], [-6, 5.0, -5], [-7, 6.2, -5], 20); }
      else { place(A, -5.4, 0, -1.2, 16); A.pose(ps(idle(t), hit([[d * 0.52, { turn: -28, nod: -8 }], [d * 0.7, { turn: 30, nod: 2 }], [d * 0.84, { turn: -24 }], [d * 0.95, { turn: 4, tilt: 6 }]], t))); face(A, t, [[0, 'eyebrow'], [d * 0.72, 'suspicious'], [d * 0.9, 'sly']]); faceCam(cam, q, hd(A), 16, { dist: 6.4, lens: 36, side: 1.3, push: 0.9 }); } }; },
  // 3 — I took one pine cone. One.
  //   Blocking: Bea bends, picks the cone off the gravel, comes up grinning and holds it at the lens ("One."). Behind her, at the forest edge, one tree opens its eyes. Then another.
  //   Camera: low medium push-in, lens 30; the cone ends big in the foreground.
  (S, cam) => { const { E, TR } = trail(S, cam); const A = bea(S, 'sly', [-2.2, 0, 1.4], 8); const cn = cone39(S, 1.5); E.key(0, 5, 8, 1.0); S.userData.dofScale = 0.6;
    return (t, d) => { E.update(t); const tt = t / d * 1.35; const up = sm(tt, 0.4, 0.75), dn = (0.35 + 0.65 * sm(tt, 0, 0.3)) * (1 - up);
      A.pose(ps(idle(t), { lean: 52 * dn, rFwd: 58 * dn + hn([[0.45, 0], [0.9, 104], [1.2, 96]], tt), nod: 20 * dn, lUp: -6 })); face(A, t, [[0, 'sly'], [d * 0.55, 'cheese']]);
      if (tt < 0.36) cn.position.set(-1.5, 0.12, 3.2); else hold(cn, A, 'R', [0, 0.05, 0.25]); cn.rotation.y = t * 2;
      TR.forEach((P, i) => { const t0 = i === 3 ? d * 0.56 : i === 2 ? d * 0.74 : 99; P.pose(tp(ARMS, { tilt: Math.sin(t * 0.8 + P.ph) * 0.8, blink: 1 - sm(t, t0, t0 + 0.12) }, tlook(P, hw(A)))); });
      C(cam, t / d, [1.8, 2.4, 10.5], [0.2, 3.8, 8.0], [-2.2, 3.2, 1.4], [-2.0, 4.5, 1.4], 30); }; },
  // 4 — I'm Bea. I keep a souvenir from every hike.
  //   Blocking: front medium. She drops the cone into her satchel, pats it, and waves at us — while three trees behind her now have their eyes open and follow her hand.
  //   Camera: push-in on her face, lens 28 → 32; the watchers stay readable over her shoulder.
  (S, cam) => { const { E, TR } = trail(S, cam); const A = bea(S, 'cheerful', [-2.2, 0, 1.4], 4); const cn = cone39(S, 1.5); E.key(0, 5, 8, 1.0); S.userData.dofScale = 0.5;
    return (t, d) => { E.update(t); const tuck = sm(t, 0.15, 0.6);
      A.pose(ps(idle(t), { rFwd: lerp(96, 20, tuck), rUp: -18 * tuck, nod: 14 * tuck * (1 - sm(t, 0.7, 1.0)) }, hit([[0.9, {}], [1.3, { lUp: 150 }], [d, { lUp: 140 }]], t), t > 1.3 ? { lUp: Math.sin(t * 9) * 12 } : {})); face(A, t, [[0, 'cheerful'], [0.25, 'happy'], [1.1, 'beam'], [d * 0.8, 'classic']]);
      hold(cn, A, 'R', [0, 0.05, 0.25]); cn.visible = tuck < 0.95; cn.scale.setScalar(1.5 * (1 - tuck * 0.5));
      TR.forEach((P, i) => { const open = [2, 3, 4].includes(i) ? 0 : i === 5 ? 1 - sm(t, d * 0.6, d * 0.6 + 0.12) : 1; const h = pinky(A, 'L'); P.pose(tp(ARMS, { tilt: Math.sin(t * 0.8 + P.ph) * 1.2, blink: open, turn: i === 3 ? Math.sin(t * 2) * 4 : 0 }, tlook(P, [h.x, h.y, h.z]))); });
      C(cam, t / d, [0.6, 4.5, 10.8], [-0.6, 4.6, 8.6], [-2.2, 4.4, 1.4], [-2.2, 4.6, 1.4], 28, 32); }; },
  // 5 — A feather. A shell. A pebble from Mount Grady.
  //   Blocking: her flat, morning. (a) Bea presents the souvenir shelf like a museum guide; (b) the lens slides along the labels FEATHER → SHELL; (c) and pushes in on the grey pebble labelled MT GRADY (it matters later).
  //   Camera: (a) medium, lens 30; (b) lateral slide, lens 44; (c) macro push-in, lens 50.
  (S, cam) => { const E = beaFlat39(S, { time: 'day' }); S.userData.creep = 0; const A = bea(S, 'happy', [-0.6, 0, -6.2], 14);
    return (t, d) => { const [k, q] = seg(t, d, [0.3, 0.64]); E.update(t); A.root.visible = k === 0; A.pose(ps(idle(t), hit([[0, {}], [0.3, { lUp: 78, turn: 26, tilt: 5 }], [0.8, { lUp: 70, turn: 22 }]], t))); face(A, t, [[0, 'happy'], [0.3, 'beam']]);
      if (k === 0) C(cam, q, [1.2, 5.2, 5.0], [1.5, 5.3, 3.4], [1.5, 4.9, -8.5], [1.7, 5.0, -8.5], 30);
      else if (k === 1) C(cam, q, [2.0, 5.8, -5.0], [3.4, 5.8, -5.0], [2.1, 5.55, -8.5], [3.5, 5.55, -8.5], 44);
      else C(cam, q, [4.0, 6.0, -3.6], [4.2, 5.8, -5.2], [4.2, 5.45, -8.5], [4.3, 5.4, -8.5], 50); }; },
  // 6 — In the parking lot, something creaked behind me.
  //   Blocking: Bea at her car, digging in the satchel for her keys, the forest behind her. On "creaked" one tree in the background takes a single step forward and freezes; her head comes up, eyes wide, and turns half-way.
  //   Camera: 3/4 close-up with the forest soft behind, slow push, lens 34.
  (S, cam) => { const { E, TR } = trail(S, cam); const A = bea(S, 'happy', [-9, 0, 12], 18); E.key(-7, 5, 17, 1.0); S.userData.dofScale = 0.45;
    return (t, d) => { E.update(t); const t0 = d * 0.42; A.pose(ps(idle(t), { rFwd: 30, rUp: -26, nod: 22 * (1 - sm(t, t0, t0 + 0.15)) }, t < t0 ? { rFwd: Math.sin(t * 12) * 6 } : {}, hit([[t0 + 0.25, {}], [t0 + 0.6, { turn: -52, bodyTurn: -8 }]], t))); face(A, t, [[0, 'happy'], [t0 + 0.05, 'stunned'], [t0 + 0.6, 'suspicious']]);
      TR.forEach((P, i) => { const st = i === 4 ? sm(t, t0 - 0.25, t0 + 0.1) : 0; if (i === 4) tset(P, 2.5, -10 + st * 2.6, 0); P.pose(tp(ARMS, { tilt: Math.sin(t * 0.8 + P.ph) * 0.8, blink: 1 }, i === 4 && st > 0 && st < 1 ? twalk(t - t0, 1.2, 24) : {})); });
      C(cam, t / d, [-5.6, 4.7, 20.5], [-6.6, 4.8, 18.6], [-8.6, 4.5, 12], [-8.8, 4.6, 12], 34); }; },
  // 7 — The trees were closer than before.
  //   Blocking: red light, green light — three cuts. (a) she looks back: the trees stand innocently at the forest edge. (b) she turns to the car: they are past the fence, frozen mid-tiptoe, eyes on her.
  //   (c) she turns again: they tower right behind the car, leaning over her. Camera: (a) wide, lens 24; (b) closer, lens 28; (c) low angle looking up past her at the wall of trees, lens 20.
  (S, cam) => { const { E, TR } = trail(S, cam); const A = bea(S, 'suspicious', [-9, 0, 12], 180); E.key(-7, 5, 17, 1.0); S.userData.dofScale = 0.3;
    return (t, d) => { const [k, q] = seg(t, d, [0.34, 0.67]); E.update(t); const zs = [-10, -2.6, 2.8][k], pull = [0, 0.25, 0.55][k];
      TR.forEach((P, i) => { const x = lerp(EDGE[i], -9 + (i - 3.5) * 3.4, pull), z = zs - (i % 2) * (k ? 1.6 : 0.8) + (i === 7 ? 2.4 : 0); tset(P, x, z + (k === 2 && i !== 7 ? 0 : 0), 0);
        P.pose(k === 0 ? tp(ARMS, { blink: 1, tilt: Math.sin(t * 0.8 + P.ph) * 0.8 }) : k === 1 ? tp({ aR: 60 + (i % 3) * 20, aL: 50 + (i % 2) * 30, stride: (i % 2 ? 1 : -1) * 20, lean: -6, tilt: (i % 2 ? 4 : -4) }, tlook(P, hw(A))) : tp({ aR: 40, aL: 40, lean: 12 + Math.sin(t * 3 + i) * 1.2, tilt: (EDGE[i] < -9 ? -1 : 1) * 3, mouth: 0.3 }, tlook(P, hw(A)))); });
      if (k === 0) { place(A, -9, 0, 12, 176); A.pose(ps(idle(t), { turn: Math.sin(t * 5) * 14 })); C(cam, q, [4, 5.5, 26], [3.2, 5.4, 24.5], [-5, 5, -2], [-5, 5, -2], 24); }
      else if (k === 1) { place(A, -9, 0, 12, 12); A.pose(ps(idle(t), { rFwd: 40, rUp: -20, nod: 10 }, { rFwd: Math.sin(t * 16) * 5 })); face(A, t, [[0, 'nervous']]); C(cam, q, [-2, 4.8, 23], [-2.6, 4.8, 22], [-8, 5.2, 4], [-8, 5.2, 4], 28); }
      else { place(A, -9, 0, 12, 6); A.pose(ps(idle(t, 0.4), { rUp: 26, lUp: 26, bob: Math.sin(t * 30) * 0.02 })); face(A, t, [[0, 'bugeyes']]); C(cam, q, [-6.4, 1.3, 19.5], [-6.8, 1.5, 18.6], [-8.6, 7.5, 6], [-8.6, 8.2, 6], 20); } }; },
  // 8 — I got in the car, and checked the mirror.
  //   Blocking: dusk on the highway. Bea at the wheel, both hands tight; her eyes flick up to the mirror — and stay there. Through the back window, far behind, a line of dark shapes is on the road.
  //   Camera: through the windscreen, 3/4 front, riding with the car, slow push, lens 38.
  (S, cam) => { const E = road39(S); far(cam); const car = car39(S); const A = bea(S, 'nervous', [0, 0, 0], 90); ride(car, A); const TR = grove(S, 10, { seed: 4 }); E.key(6, 5, 2, 0.5); S.userData.dofScale = 0.5;
    return (t, d) => { const X = t * 7; E.update(t); E.key(X + 7, 4.6, -3, 1.3); car.g.position.x = X; car.spin(t, 7); E.focus(X, 0);
      A.pose(ps(idle(t, 0.5), DRIVE, hit([[d * 0.45, {}], [d * 0.45 + 0.25, { nod: -9, turn: -14 }]], t))); face(A, t, [[0, 'nervous'], [d * 0.6, 'gasp']]);
      TR.forEach((P, i) => { tset(P, -64 - (i % 2) * 3, -40 + i * 7 + t * 4, 0); P.pose(tp(tidle(P, t), twalk(t + P.ph, 1.3, 20))); });
      C(cam, t / d, ox([9.8, 4.5, -3.6], X), ox([8.8, 4.45, -3.0], X), ox([-0.2, 4.35, -1.25], X), ox([-0.2, 4.4, -1.25], X), 38); }; },
  // 9 — The forest was crossing the road.
  //   Blocking: SCALE + SHADOWS. The view back down the highway into the low sun: two dozen pines crossing the road in one long line, their shadows reaching all the way to the lens.
  //   Camera: on the tarmac, lens 22, slow rise.
  (S, cam) => { const E = road39(S); far(cam); const TR = grove(S, 24, { seed: 5, hmin: 13, hmax: 20 }); E.focus(-40, 0);
    return (t, d) => { E.update(t); TR.forEach((P, i) => { tset(P, -44 + Math.sin(i * 1.7) * 1.4, -78 + i * 6.6 + t * 4.2, 0); P.pose(tp(tidle(P, t), twalk(t + P.ph, 1.25, 21), { turn: i % 5 === 2 ? 50 : 0 }, { look: [i % 5 === 2 ? 1 : 0, 0] })); });
      C(cam, t / d, [26, 0.9, 2.6], [22, 1.8, 2.2], [-44, 7.5, 0], [-44, 8.5, 0], 22); }; },
  // 10 — In single file. Looking both ways.
  //   Blocking: at the edge of the tarmac the lead tree stops, the ones behind bunch up into it; it looks left, looks right (pupils, then the whole crown), and steps out. The little one copies it a beat late.
  //   Camera: from the far verge, low 3/4, lens 26, drifting sideways with the leader.
  (S, cam) => { const E = road39(S); far(cam); const TR = grove(S, 6, { seed: 6, hmin: 14, hmax: 18 }); E.focus(-40, -6); E.key(-38, 6, 8, 0.8);
    return (t, d) => { E.update(t); const lk = hn([[0.1, 0], [0.4, -1], [d * 0.5, -1], [d * 0.5 + 0.3, 1], [d * 0.85, 1], [d * 0.85 + 0.2, 0]], t), go = sm(t, d * 0.86, d + 0.4);
      TR.forEach((P, i) => { const lit = i === 5, dl = lit ? 0.22 : 0; const l2 = hn([[0.1 + dl, 0], [0.4 + dl, -1], [d * 0.5 + dl, -1], [d * 0.5 + 0.3 + dl, 1], [d * 0.85, 1], [d * 0.85 + 0.2, 0]], t);
        if (lit) { tset(P, -37.4, -6.6 + go * 2, 0); P.pose(tp(ARMS, tidle(P, t), { turn: l2 * 30, look: [l2, 0] })); return; }
        const arrive = sm(t, i * 0.12, 0.5 + i * 0.12); tset(P, -42 + (i % 2) * 0.8, -8.4 - i * 5.4 - (1 - arrive) * 2.2 + go * 3.4, 0);
        P.pose(tp(ARMS, tidle(P, t), i === 0 ? { turn: lk * 28, look: [lk, 0], lean: go * 6 } : { look: [lk * 0.6, 0.2], squash: 1 - Math.sin(arrive * Math.PI) * 0.07 }, arrive < 1 || go > 0 ? twalk(t + P.ph, 1.3, 14) : {})); });
      C(cam, t / d, [-33.5, 2.6, 13], [-35, 3.0, 11], [-41.4, 8.2, -8], [-41, 8.6, -7], 26); }; },
  // 11 — I hit the gas. They started to run.   (also the hook, from the cut)
  //   Blocking: (a) through the windscreen: Bea's foot goes down, the car squats, her face is a scream. (b) HERO SHOT toward the sunset: the little car tearing straight at the lens, and behind it,
  //   across both lanes and both verges, the whole forest at a full sprint, branches pumping, the sun flaring between the trunks. Camera: (a) lens 36, shaking; (b) ground level, racing backward ahead of the car, lens 20.
  (S, cam) => { const E = road39(S); far(cam); const car = car39(S); const A = bea(S, 'terror', [0, 0, 0], 90); ride(car, A); const TR = grove(S, 27, { seed: 7, hmin: 13, hmax: 20 }); const HP = herdPos(27, 3); E.key(8, 5, 2, 0.5);
    return (t, d) => { const [k, q] = seg(t, d, [0.36]); const X = t * 38; E.update(t); E.key(X + 7, 4.6, -3, 1.3); car.g.position.x = X; car.spin(t, 38); E.focus(X - 20, 0); car.body.rotation.z += -0.05 * Math.exp(-t * 3);
      A.pose(ps(idle(t, 0.4), DRIVE, { lean: -8 * Math.exp(-t * 3), bob: Math.sin(t * 40) * 0.015 })); face(A, t, [[0, 'gasp'], [0.25, 'terror'], [d * 0.36, 'yell']]);
      TR.forEach((P, i) => { const [hx, hz] = HP[i]; const lit = i === 26; tset(P, X - 20 + hx * 0.8 + sm(t, 0, d) * 6 + (lit ? 16 : 0), lit ? 8.5 : hz, 90); P.pose(tp(tidle(P, t), twalk(t + P.ph, lit ? 3.8 : 2.2 + (i % 3) * 0.2, 42), { mouth: i % 4 === 0 ? 0.8 : 0.2, look: [0, 0.2] })); });
      if (k === 0) { C(cam, q, ox([9.4, 4.5, -3.2], X), ox([8.4, 4.4, -2.6], X), ox([-0.2, 4.4, -1.25], X), ox([-0.2, 4.4, -1.25], X), 36); rumble(cam, t, 1.2); }
      else { C(cam, q, ox([19, 1.6, 3.4], X), ox([22, 2.6, 4.4], X), ox([-10, 6.5, 0], X), ox([-12, 7.5, 0], X), 20); rumble(cam, t, 0.8); } }; },
  // 12 — Do you know how fast a pine tree runs?
  //   Blocking: SCALE. Side-on tracking shot: nine pines in profile at a dead sprint along the verge, roots a blur, telephone poles whipping past; the little one in front, legs going twice as fast.
  //   Camera: travelling alongside at their speed, lens 24, low.
  (S, cam) => { const E = road39(S); far(cam); const TR = grove(S, 10, { seed: 8, hmin: 13, hmax: 19 });
    return (t, d) => { const X = t * 38; E.update(t); E.focus(X, 0); TR.forEach((P, i) => { const lit = i === 9; tset(P, X + (lit ? 9 : -i * 7.4 + Math.sin(i * 2.3) * 2), lit ? 5.5 : -4.5 + (i % 3) * 3.6, 90); P.pose(tp(tidle(P, t), twalk(t + P.ph, lit ? 4.2 : 2.3 + (i % 3) * 0.15, 44), { mouth: i % 3 === 0 ? 0.7 : 0.15 })); });
      C(cam, t / d, ox([-2, 2.0, 44], X), ox([4, 2.4, 40], X), ox([-10, 9, 0], X), ox([-6, 9.4, 0], X), 24); rumble(cam, t, 0.5); }; },
  // 13 — Forty miles an hour. I checked.
  //   Blocking: Bea glances down at the dial, up at the mirror, then slowly to her left: a pine is running level with her window, bent down, looking in. It blinks. She looks straight ahead again.
  //   Camera: riding on the bonnet, 3/4 front through the glass, lens 32.
  (S, cam) => { const E = road39(S); far(cam); const car = car39(S); const A = bea(S, 'nervous', [0, 0, 0], 90); ride(car, A); const TR = grove(S, 4, { seed: 9, hmin: 15, hmax: 17, little: false }); E.key(7, 5, 0, 0.5); S.userData.dofScale = 0.35;
    return (t, d) => { const X = t * 38; E.update(t); E.key(X + 7, 4.8, 1, 1.4); car.g.position.x = X; car.spin(t, 38); E.focus(X, 0);
      A.pose(ps(idle(t, 0.4), DRIVE, hit([[0.1, { nod: 16 }], [0.7, { nod: 14 }], [1.0, { nod: -6 }], [d * 0.55, { nod: -4 }], [d * 0.55 + 0.4, { turn: 58 }], [d * 0.85, { turn: 58 }], [d * 0.85 + 0.2, { turn: 0 }]], t))); face(A, t, [[0, 'nervous'], [1.0, 'appalled'], [d * 0.62, 'blank'], [d * 0.88, 'frazzled']]);
      TR.forEach((P, i) => { tset(P, X + [0.6, -14, -22, -31][i], [-8.2, -9, 7, -5][i], 90); P.pose(tp(tidle(P, t), twalk(t + P.ph, 2.3, 42), i === 0 ? { tilt: 16, look: [-1, -0.5], turn: -24, mouth: 0.2, blink: (t > d * 0.7 && t < d * 0.7 + 0.14) ? 1 : 0 } : {})); });
      C(cam, t / d, ox([11.5, 4.9, 0.6], X), ox([10.5, 4.8, 0.4], X), ox([-0.2, 4.7, -2.6], X), ox([-0.2, 4.8, -2.8], X), 30); rumble(cam, t, 0.5); }; },
  // 14 — I hid at a gas station, behind the pumps.
  //   Blocking: dusk at the last gas station before the city. (a) wide: her car skewed across the forecourt, door open, nobody in it, the canopy lights buzzing. (b) Bea crouched behind pump two,
  //   peeking round it at the road — then her eyes go wide at something beside her. Camera: (a) low from the road, lens 22, creeping in; (b) close-up, lens 38.
  (S, cam) => { const E = road39(S, { gas: true }); far(cam); const car = car39(S); car.g.position.set(1, 0, -8.6); car.g.rotation.y = 0.14; const A = bea(S, 'nervous', [-5.9, -1.2, -16.2], 4); E.key(-6, 4, -11, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.46]); E.update(t); A.pose(ps(idle(t, 0.6), CROUCH, { rFwd: 70, lFwd: 20, tilt: 8, turn: -10 }, hit([[d * 0.46, { turn: -12 }], [d * 0.7, { turn: -12 }], [d * 0.7 + 0.25, { turn: 44 }]], t))); face(A, t, [[0, 'nervous'], [d * 0.78, 'gasp']]);
      if (k === 0) C(cam, q, [16, 1.6, 17], [12.5, 2.4, 13], [-2, 7, -18], [-2, 7.5, -18], 22); else C(cam, q, [-6.6, 3.7, -7.4], [-6.5, 3.6, -8.6], [-5.9, 3.4, -16.2], [-5.9, 3.45, -16.2], 38); }; },
  // 15 — The man said, "Lady, your trees are blocking pump four."
  //   Blocking: (a) Duke, rag over his shoulder, looks down at the woman hiding behind his pump and jerks a thumb sideways. (b) pump four: three pines and the little one queued in the lane like cars, the first one
  //   holding the nozzle and studying it. Camera: (a) two-shot from the forecourt, lens 30; (b) lens 24 pan along the queue.
  (S, cam) => { const E = road39(S, { gas: true }); far(cam); const A = bea(S, 'nervous', [-5.2, -1.2, -16.2], -20); const Du = mk(S, DUKE, 'duke', 'unimpressed', [-7.4, 0, -19.6], 6); const TR = grove(S, 4, { seed: 10, hmin: 13, hmax: 16 }); E.key(-6, 5, -11, 1.0); E.key(12, 6, -5, 0.8, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.56]); E.update(t); A.pose(ps(idle(t, 0.6), CROUCH, { rFwd: 60, lFwd: 30 }, look(lookAt(A, hd(Du)), 0.8))); face(A, t, [[0, 'nervous'], [d * 0.3, 'puppyeyes']]);
      Du.pose(ps(idle(t), talk(t), { rFwd: 24, rUp: -10 }, look(lookAt(Du, hd(A)), 0.6), hit([[d * 0.22, {}], [d * 0.22 + 0.3, { lUp: 84, tilt: -6 }], [d * 0.5, { lUp: 78 }]], t))); face(Du, t, [[0, 'unimpressed'], [d * 0.3, 'eyebrow']]);
      TR.forEach((P, i) => { const lit = i === 3; tset(P, lit ? 12.6 : 9.4 + i * 6.6, lit ? -6.4 : -10.2, 0); P.pose(tp(ARMS, tidle(P, t), i === 0 ? { aRf: 70, aR: 10, look: [-0.8, -0.8], tilt: -4, mouth: 0.3 } : { look: [-0.6, 0], tilt: Math.sin(t * 2 + i) * 3 }, lit ? { aL: 120 + Math.sin(t * 8) * 20 } : {})); });
      if (k === 0) C(cam, q, [-6.6, 3.7, -4.6], [-6.5, 3.8, -5.8], [-6.2, 3.7, -18], [-6.2, 3.8, -18], 30); else C(cam, q, [2, 3.0, 4], [5, 3.6, 2.5], [10, 7.5, -10], [14, 7.5, -10], 24); }; },
  // 16 — "They're not my trees!"
  //   Blocking: Bea springs up from behind the pump, arms flung wide, shouting at Duke; the little tree beside her looks up at her — and flings its branches wide too. Camera: close-up from the front, lens 34, snap push.
  (S, cam) => { const E = road39(S, { gas: true }); far(cam); const A = bea(S, 'yell', [-5.4, 0, -16.2], -8); const L = pine39(S, { h: 5.5, seed: 77 }); L.ph = 1; tset(L, -8.2, -19.2, 10); E.key(-6, 5, -10, 1.0); S.userData.dofScale = 0.5;
    return (t, d) => { E.update(t); A.root.position.y = lerp(-1.2, 0, hn([[0, 0], [0.22, 1]], t)); const up = hn([[0, 0], [0.3, 1], [d, 0.92]], t);
      A.pose(ps(idle(t), talk(t, 1.3), lerp(1, 0, up) ? { rLeg: 85 * (1 - up), lLeg: 85 * (1 - up) } : {}, { rUp: 72 * up, lUp: 76 * up, lean: -6 * up }, { rUp: Math.sin(t * 13) * 5, lUp: Math.cos(t * 12) * 5 })); face(A, t, [[0, 'yell'], [d * 0.75, 'furious']]);
      const cp = hn([[0.55, 0], [0.9, 1]], t); L.pose(tp(tidle(L, t), { aR: 24 + 96 * cp, aL: 24 + 96 * cp, mouth: cp * 0.9, lean: -8 }, tlook(L, hw(A))));
      faceCam(cam, t / d, [-6.2, 4.5, -16.6], -8, { dist: 8.6, lens: 34, side: 0, push: 1.4, look: -0.9 }); }; },
  // 17 — One of them was washing my windshield.
  //   Blocking: Bea slumped in the driver's seat, staring dead ahead, while a pine bends over the bonnet and squeegees the glass in front of her face, back and forth, very thoroughly.
  //   Camera: from between the pumps, front 3/4, lens 28, slow push.
  (S, cam) => { const E = road39(S, { gas: true }); far(cam); const car = car39(S); car.g.position.set(1, 0, -8.6); const A = bea(S, 'flat', [0, 0, 0], 90); ride(car, A); const P = pine39(S, { h: 11, seed: 31 }); P.ph = 2; tset(P, 4.6, -3.6, 205); const sq = squeegee39(S, 1.6); E.key(5, 5, -13, 0.9); S.userData.dofScale = 0.4;
    return (t, d) => { E.update(t); const w = Math.sin(t * 4.2); A.pose(ps(idle(t, 0.5), SIT, { rFwd: 30, lFwd: 30, turn: w * 7 })); face(A, t, [[0, 'flat'], [d * 0.6, 'unimpressed']]);
      P.pose(tp(tidle(P, t, 0.4), { lean: 20, aRf: 66, aR: 6 + w * 12, aL: 30, look: [0.3, -1], mouth: 0.25, tilt: w * 2 })); const h = P.hand('R'); sq.position.set(h.x, h.y - 2.2, h.z); sq.rotation.set(0.5, 0.4, w * 0.2);
      C(cam, t / d, [12.8, 4.4, -13.2], [11.8, 4.6, -12.8], [3.2, 5.4, -7.6], [3.0, 5.6, -7.6], 26); }; },
  // 18 — So I raced to the city. Trees can't do cities, right?
  //   Blocking: (a) the car rips past the lens down the empty highway. (b) night, Gray Street: it brakes hard outside THE ELMS; Bea, behind the glass, lets go of the wheel and smiles for the first time.
  //   Camera: (a) roadside whip-pan, lens 22; (b) low from the kerb, lens 26, settling as the car stops.
  (S, cam) => { let E, car, A, built = -1; const G = [new THREE.Group(), new THREE.Group()]; G.forEach(g => S.add(g));
    E = grayStreet39(S, { time: 'night' }); far(cam); car = car39(S); A = bea(S, 'determined', [0, 0, 0], 90); ride(car, A); E.key(-10, 4, 3, 0.8);
    return (t, d) => { const [k, q] = seg(t, d, [0.42]); E.update(t);
      if (k === 0) { const X = -140 + q * 100; car.g.position.set(X, 0, -3.2); car.spin(t, 44); A.pose(ps(idle(t, 0.4), DRIVE)); C(cam, q, [-64, 1.3, 5.5], [-64, 1.5, 5.5], [X + 2, 3.2, -3.2], [X + 2, 3.2, -3.2], 22); }
      else { const u = hn([[0, 0], [0.62, 1]], q, x => 1 - (1 - x) * (1 - x)); const X = lerp(-64, -15, u); car.g.position.set(X, 0, -3.2); car.spin(t * (1 - u), 30); car.body.rotation.z = 0.05 * Math.sin(clamp01(q / 0.7) * Math.PI);
        A.pose(ps(idle(t, 0.5), SIT, { rFwd: 62 * (1 - sm(q, 0.66, 0.9)), lFwd: 62 * (1 - sm(q, 0.66, 0.9)), lean: -4 * sm(q, 0.66, 0.9) })); face(A, t, [[0, 'determined'], [d * 0.42 + (d * 0.58) * 0.7, 'smug']]);
        C(cam, q, [-3.5, 1.6, 9], [-5.5, 2.6, 7.5], [-15, 3.6, -3.4], [-15, 4.0, -3.4], 26); } void built; void G; }; },
  // 19 — They took the bus.
  //   Blocking: the number 9 open-top bus pulls up at the stop with seven pines and the little one standing on the top deck, swaying forward together as it brakes. All of them look at Bea, frozen on the pavement.
  //   Camera: low 3/4 from the road, lens 22, push in as the bus stops; Bea small in the corner of the frame.
  (S, cam) => { const E = grayStreet39(S, { time: 'night' }); far(cam); const bus = bus39(S); const A = bea(S, 'stunned', [-30, 0.5, -9.2], 20); const TR = grove(bus.g, 8, { seed: 12, hmin: 8.5, hmax: 10.5 }); TR.forEach((P, i) => { tset(P, i === 7 ? 10 : -9 + i * 2.9, (i % 2 ? -1 : 1) * 1.0, 0, BUS39.deck); if (i === 7) P.root.scale.setScalar(0.8); }); E.key(-34, 5, 6, 1.0); E.key(-46, 10, 6, 0.9, 1); S.userData.dofScale = 0.4;
    return (t, d) => { E.update(t); const u = hn([[0, 0], [d * 0.62, 1]], t, x => 1 - (1 - x) * (1 - x)); const X = lerp(-92, -46, u); bus.g.position.set(X, 0, -3.4); bus.spin(t * (1 - u * 0.9)); const jolt = Math.sin(clamp01((t - d * 0.5) / 0.7) * Math.PI);
      TR.forEach((P, i) => P.pose(tp(ARMS, tidle(P, t), { lean: jolt * 14, tilt: Math.sin(t * 2.2 + i) * 2 }, tlook(P, hw(A)), i === 7 ? { aR: 120 + Math.sin(t * 9) * 22 } : {})));
      A.pose(ps(idle(t, 0.5), { turn: -50, rUp: 16, lUp: 16 })); face(A, t, [[0, 'stunned'], [d * 0.7, 'appalled']]);
      C(cam, t / d, [-33, 1.8, 14], [-36, 2.8, 11], [-44, 8.6, -3.4], [-44, 9.2, -3.4], 22); }; },
  // 20 — They waited at the crosswalk.
  //   Blocking: red light. Nine pines in two rows at the kerb, toes on the edge, swaying; one presses the button with a twig, again and again; a car hisses past. The light turns green and they all step off together.
  //   Camera: from across the street, head-on, lens 22, slow push.
  (S, cam) => { const E = grayStreet39(S, { time: 'night' }); far(cam); const TR = grove(S, 9, { seed: 13, hmin: 13, hmax: 18 }); const car = car39(S, { col: 0x3a5a8a }); const X0 = GRAY39.cross; E.key(68, 6, 6, 1.0); E.key(60, 10, -4, 0.8, 1, 0xff5040);
    return (t, d) => { E.update(t); const go = sm(t, d * 0.8, d + 0.5); E.signal(t > d * 0.78); car.g.position.set(110 - t * 60, 0, 3); car.spin(t, 40);
      TR.forEach((P, i) => { const lit = i === 8; tset(P, lit ? X0 + 5.5 : X0 + 0.5 + (i % 5) * 3.6 + (i > 4 ? 1.8 : 0), (lit ? -7.2 : i > 4 ? -12 : -8.4) + go * 3, 0, 0.5 * (1 - go)); P.pose(tp(ARMS, tidle(P, t, 1.6), { look: [go ? 0 : Math.sin(t * 1.4 + i) * 0.5 - 0.5, 0.5 - go * 0.5] }, i === 0 ? { aR: 74 + Math.abs(Math.sin(t * 7)) * 16, tilt: -4 } : {}, go > 0 ? twalk(t + P.ph, 1.2, 18) : {})); });
      C(cam, t / d, [X0 + 7, 2.6, 12.6], [X0 + 6.5, 3.2, 11], [X0 + 5.5, 7.5, -9], [X0 + 5.5, 8, -9], 22); }; },
  // 21 — One of them got a parking ticket.
  //   Blocking: a pine stands in a parking bay beside a meter. The officer finishes writing, tears off the ticket and slaps it on the trunk; the tree looks down at it, branches drooping, then at her as she walks away.
  //   Camera: medium from the road, lens 28, slight low angle.
  (S, cam) => { const E = grayStreet39(S, { time: 'night' }); far(cam); const P = pine39(S, { h: 15, seed: 41 }); P.ph = 0.5; tset(P, 5, -4.2, 0); const O = mk(S, OFFICER, 'officer', 'stern', [9.6, 0, -2.2], -72); const tk = ticket39(P.body, 1.5); tk.position.set(0.1, 2.3 * P.k, 0.95 * P.k + 0.05); tk.rotation.z = 0.12; E.key(8, 5, 6, 1.0); E.key(4, 9, 2, 0.8, 1); S.userData.dofScale = 0.4;
    return (t, d) => { E.update(t); const t0 = d * 0.42, slap = hn([[t0, 0], [t0 + 0.16, 1]], t); tk.visible = t > t0 + 0.12; const away = sm(t, t0 + 0.5, d + 0.6);
      place(O, 9.6 + away * 5, 0, -2.2 + away * 0.6, lerp(-72, 80, sm(t, t0 + 0.4, t0 + 0.8))); O.pose(ps(idle(t), t < t0 ? { rFwd: 50, lFwd: 56, nod: 18, rUp: -14 + Math.sin(t * 14) * 4 } : { rFwd: 96 * slap * (1 - sm(t, t0 + 0.3, t0 + 0.55)) }, anticipate(t, t0), away > 0 ? walk(t, 1.3, 24) : {})); face(O, t, [[0, 'stern'], [t0 + 0.3, 'smug']]);
      P.pose(tp(tidle(P, t), { aR: 24 - 14 * sm(t, t0, t0 + 0.5), aL: 24 - 14 * sm(t, t0, t0 + 0.5), squash: 1 - 0.06 * Math.sin(clamp01((t - t0 - 0.12) / 0.3) * Math.PI), mouth: sm(t, t0 + 0.2, t0 + 0.6) * 0.5, lean: 5 * sm(t, t0 + 0.2, t0 + 0.6), look: t < t0 ? [0.8, -0.5] : t < t0 + 0.9 ? [0, -1] : [1, -0.3] }));
      C(cam, t / d, [4.2, 2.6, 12.6], [5.0, 3.2, 11.4], [6.4, 6.6, -4], [6.4, 7.0, -4], 26); }; },
  // 22 — I ran up nine flights of stairs.
  //   Blocking: the ninth-floor corridor. The stairwell door bangs open and Bea staggers out, drops her hands to her knees and heaves for air. Camera: low, down the corridor, lens 26, pulling back as she comes.
  (S, cam) => { const E = hall39(S); S.userData.creep = 0; const A = bea(S, 'exhausted', [-9.4, 0, -4.6], 0);
    return (t, d) => { E.update(t); E.stair(hn([[0.02, 0], [0.22, 1]], t)); const u = sm(t, 0.1, 0.95); place(A, lerp(-9.4, -6.6, u), 0, lerp(-5.2, 0.4, u), lerp(0, 40, u));
      A.pose(ps(idle(t, 1.6), u < 1 ? walk(t, 1.3, 30) : {}, hit([[0.95, {}], [1.3, { lean: 38, rFwd: 40, lFwd: 40, nod: 16 }]], t), u >= 1 ? { bob: Math.sin(t * 7) * 0.05, lean: Math.sin(t * 7) * 3 } : {})); face(A, t, [[0, 'frazzled'], [1.0, 'exhausted']]);
      C(cam, t / d, [-1.5, 2.6, 5.5], [0.6, 3.0, 7], [-8, 4.0, -3], [-6.6, 3.6, 0], 26); }; },
  // 23 — They took the elevator.
  //   Blocking: "ding". The lift doors slide apart: a pine is folded into the car with the little one tucked under its branch. They blink at her. Bea, still bent double, turns only her head.
  //   Camera: 3/4 on the lift with Bea in the left foreground, lens 26, push toward the doors.
  (S, cam) => { const E = hall39(S); S.userData.creep = 0; const A = bea(S, 'exhausted', [-6.6, 0, 0.4], 40); const P = pine39(S, { h: 8.2, seed: 51 }); P.ph = 0; tset(P, -0.3, -6.4, 0); P.root.scale.set(0.82, 1, 0.82); const L = pine39(S, { h: 4.2, seed: 52 }); L.ph = 2; tset(L, 1.5, -5.2, 0);
    return (t, d) => { E.update(t); const o = sm(t, d * 0.22, d * 0.22 + 0.6); E.lift(o); const tn = hn([[d * 0.4, 0], [d * 0.4 + 0.5, 1]], t, x => x * x * (3 - 2 * x));
      A.pose(ps(idle(t, 1.4), { lean: 38 - 14 * tn, rFwd: 40, lFwd: 40, nod: 16 - 22 * tn, turn: 46 * tn, bob: Math.sin(t * 7) * 0.04 * (1 - tn) })); face(A, t, [[0, 'exhausted'], [d * 0.4 + 0.3, 'bugeyes']]);
      P.pose(tp(tidle(P, t, 0.3), { aR: 8, aL: 30, lean: 4, tilt: 5, mouth: 0.2, blink: (t > d * 0.7 && t < d * 0.7 + 0.13) ? 1 : 0 }, tlook(P, hw(A)))); L.pose(tp(tidle(L, t), { aL: 24, aR: 110 * sm(t, d * 0.75, d * 0.75 + 0.3) + Math.sin(t * 9) * 12 * sm(t, d * 0.75, d), mouth: 0.6 }, tlook(L, hw(A))));
      C(cam, t / d, [-3.6, 3.9, 8.4], [-2.6, 4.0, 6.6], [-1.6, 3.9, -4], [-0.8, 4.0, -4.5], 26); }; },
  // 24 — I locked my door. Something knocked.
  //   Blocking: her flat, night. Bea slams the door, snaps the three locks one, two, three, and leans back against it with a long breath. Knock, knock, knock — the door jumps against her back and so does she.
  //   Camera: inside, medium on the door, lens 28, slow push.
  (S, cam) => { const E = beaFlat39(S); S.userData.creep = 0; const A = bea(S, 'determined', [7.2, 0, -7.4], 180); allow(S, ['bea', 'door']);
    return (t, d) => { E.update(t); const t0 = d * 0.62; const kn = t > t0 ? Math.max(0, Math.sin((t - t0) * 21)) * (t - t0 < 0.9 ? 1 : 0) : 0; E.door(hn([[0, 0.5], [0.16, 0]], t, x => x * x) + kn * 0.012);
      const tr = sm(t, 0.6, 0.85); A.root.rotation.y = lerp(180, -42, tr) * D; A.root.position.z = lerp(-7.4, -7.3, tr); A.root.position.y = t > t0 ? Math.abs(Math.sin(clamp01((t - t0) / 0.35) * Math.PI)) * 0.5 : 0;
      A.pose(ps(idle(t), t < 0.6 ? { rFwd: 92, rUp: -10 + Math.floor(clamp01((t - 0.12) / 0.45) * 3) * 6, bob: Math.sin(t * 26) * 0.02 } : {}, t > 0.85 && t < t0 ? { lean: -5, nod: -8 + sm(t, 0.85, t0) * 16, rUp: 10, lUp: 10 } : {}, t >= t0 ? hit([[t0, {}], [t0 + 0.2, { rUp: 60, lUp: 60, lean: 8 }], [t0 + 0.7, { rUp: 30, lUp: 34, turn: 30 }]], t) : {})); face(A, t, [[0, 'determined'], [0.85, 'relieved'], [t0, 'terror']]);
      C(cam, t / d, [0.6, 4.8, -0.6], [1.6, 4.8, -1.8], [7.0, 4.4, -8.6], [7.0, 4.5, -8.6], 28); }; },
  // 25 — Wood, on wood.
  //   Blocking: the corridor. A pine at door 9C, knocking politely with the tip of a branch — three raps — then it turns to the lens and blinks. The little one stands on the doormat, wiping its roots.
  //   Camera: 3/4 from the corridor, lens 28, push.
  (S, cam) => { const E = hall39(S); S.userData.creep = 0; const P = pine39(S, { h: 8.4, seed: 51 }); P.ph = 0; const L = pine39(S, { h: 4.2, seed: 52 }); L.ph = 2;
    return (t, d) => { E.update(t); const kn = Math.max(0, Math.sin(t * 30)) * (t < d * 0.3 ? 1 : 0), tn = sm(t, d * 0.3, d * 0.3 + 0.3); tset(P, 8.0, -0.9, lerp(196, 128, tn)); tset(L, 11.2, -2.2, 190 - tn * 40);
      P.pose(tp(tidle(P, t, 0.4), { aRf: 62 + kn * 16, aR: 14, aL: 26, lean: 6, mouth: 0.15, look: [tn * 0.8, 0], blink: (t > d * 0.86 && t < d * 0.86 + 0.13) ? 1 : 0 })); L.pose(tp(tidle(L, t), ARMS, { stride: Math.sin(t * 10) * 22 * (1 - tn), look: [0, -0.8 + tn * 0.8] }));
      C(cam, t / d, [1.8, 4.2, 7.6], [3.2, 4.4, 6.0], [8.2, 4.6, -2.4], [8.4, 4.9, -2.0], 28); }; },
  // 26 — So I threw the pine cone out the window. "Take it!"
  //   Blocking: (a) Bea heaves the sash up, winds up like a pitcher and hurls the cone into the night, yelling after it. (b) the street below, from above: the cone drops onto the crown of the biggest pine
  //   and bounces off; forty pairs of eyes follow it down, then look back up. Camera: (a) inside, 3/4, lens 28; (b) top-down from the ninth floor, lens 26.
  (S, cam) => { const E = beaFlat39(S); S.userData.creep = 0; const A = bea(S, 'furious', [-1.2, 0, -6.8], 168); const cn = cone39(S, 1.4); const sub = new THREE.Group(); sub.position.set(400, 0, 0); S.add(sub); const TR = grove(sub, 18, { seed: 15, hmin: 13, hmax: 19 }); const PT = spots(18, 4, { x0: -14, x1: 14, z0: -6, z1: 9 });
    const gr = new THREE.Mesh(new THREE.PlaneGeometry(90, 60), new THREE.MeshStandardMaterial({ color: 0x8a8a94, roughness: 0.95 })); gr.rotation.x = -Math.PI / 2; gr.receiveShadow = true; sub.add(gr); const sl = new THREE.PointLight(0xffd090, 110, 120, 1.2); sl.position.set(0, 40, 12); sub.add(sl); const c2 = cone39(sub, 2.2);
    return (t, d) => { const [k, q] = seg(t, d, [0.6]); E.update(t); const t0 = d * 0.3; E.sash(hn([[0.05, 0], [0.4, 1]], t));
      A.pose(ps(idle(t), talk(t, t > t0 ? 1.2 : 0), hit([[0.05, { rFwd: 60, lFwd: 60, lean: 10 }], [0.4, { rFwd: 110, lFwd: 110 }], [t0 - 0.28, { rFwd: -30, rUp: 60, lean: -14, lFwd: 40 }], [t0, { rFwd: 120, rUp: 10, lean: 22, lFwd: 0 }], [t0 + 0.5, { rFwd: 70, rUp: 20, lean: 12, lUp: 40 }]], t))); face(A, t, [[0, 'furious'], [t0, 'yell']]);
      if (t < t0) hold(cn, A, 'R', [0, 0, -0.2]); else { const u = (t - t0) / 0.5; cn.position.set(-1.6 - u * 0.6, 6.0 + u * 1.4 - u * u * 1.5, -8 - u * 14); cn.rotation.x = t * 14; }
      TR.forEach((P, i) => { const [x, z] = PT[i] || [0, 0]; tset(P, x, z, 0); const u = clamp01((q - 0.35) / 0.2); P.pose(tp(ARMS, tidle(P, t), { lean: -16, look: k ? (q < 0.35 ? [0, 1] : q < 0.75 ? [(2 - x) * 0.2, -1] : [0, 1]) : [0, 1] }, i === 8 ? { squash: 1 - Math.sin(u * Math.PI) * 0.08 } : {})); });
      if (k === 1) { const b = PT[8], u = clamp01(q / 0.36), v = clamp01((q - 0.36) / 0.5); c2.position.set(...(u < 1 ? [b[0], lerp(46, 17, u * u), b[1] + 1] : arc([b[0], 17, b[1] + 1], [b[0] + 6, 0.5, b[1] + 6], 5, v))); c2.rotation.x = t * 9; }
      if (k === 0) C(cam, q, [4.6, 5.2, 1.5], [3.8, 5.3, 0.4], [-1.4, 5.0, -7.6], [-1.6, 5.2, -8], 28); else C(cam, q, [400, 46, 16], [400, 44, 15], [401, 0, 1], [401, 0, 0.5], 26); }; },
  // 27 — A minute later, another knock.
  //   Blocking: Bea sunk in the armchair with a mug, eyes closed, finally breathing out. Knock-knock. One eye opens. Her head turns slowly to the door. Camera: slow push on her face, lens 36.
  (S, cam) => { const E = beaFlat39(S); S.userData.creep = 0; const A = bea(S, 'relieved', [FLAT39.chair[0] - 0.1, 0, FLAT39.chair[1] + 0.5], -28); sitOn(A, 1.5); const mg = mug38(S); allow(S, ['bea', 'chair']);
    return (t, d) => { E.update(t); const t0 = d * 0.45, kn = t > t0 && t < t0 + 0.7 ? Math.max(0, Math.sin((t - t0) * 22)) : 0; E.door(kn * 0.012);
      A.pose(ps(idle(t, 0.7), SIT, { rFwd: 52, rUp: -8, nod: 6 }, hit([[t0 + 0.15, {}], [t0 + 0.3, { bob: 0.08, nod: -6 }], [t0 + 0.9, { turn: 56, nod: 0 }], [d, { turn: 62 }]], t))); face(A, t, [[0, 'relieved'], [t0 + 0.12, 'blank'], [t0 + 0.9, 'unimpressed']]); hold(mg.g, A, 'R', [0, -0.1, 0.25]);
      faceCam(cam, t / d, hd(A), -28, { dist: 7.6, lens: 36, side: -0.8, push: 1.3 }); }; },
  // 28 — They had brought it back. With a bow on it.
  //   Blocking: (a) the door swings open: a pine fills the doorway, bowing as low as the frame allows, holding the cone out on the flat of a branch; the little one peeks round its trunk. Bea, door handle in hand, just looks.
  //   (b) the cone on its bed of needles, a neat red bow on top. Camera: (a) from inside the room over Bea's shoulder, lens 28; (b) macro, lens 44, slow push.
  (S, cam) => { const E = beaFlat39(S); S.userData.creep = 0; const A = bea(S, 'unimpressed', [3.2, 0, -6.4], 140); const P = pine39(S, { h: 8.2, seed: 51 }); P.ph = 0; tset(P, 7.2, -11.6, 0); const L = pine39(S, { h: 4.2, seed: 52 }); L.ph = 2; tset(L, 8.6, -10.2, 0); const cn = cone39(S, 1.8); bow39(cn, 1.1).position.set(0, 0.86, 0);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.update(t); E.door(hn([[0, 0.1], [0.4, 1]], t)); const off = sm(t, 0.3, 0.9);
      P.pose(tp(tidle(P, t, 0.3), { lean: 14 + off * 8, aLf: 70 * off, aL: 4, aR: 20, mouth: 0.5, look: [-0.5, 0.2], tilt: Math.sin(t * 2) * 1.5 })); L.pose(tp(tidle(L, t), { tilt: -8, aR: 24, aL: 110 + Math.sin(t * 8) * 16, mouth: 0.7 }, tlook(L, hw(A)))); const h = P.hand('L'); cn.position.set(h.x, h.y + 0.5, h.z + 0.3);
      A.pose(ps(idle(t), { rFwd: 30, turn: -6 }, hit([[0.9, {}], [1.3, { tilt: 8, nod: 6 }]], t))); face(A, t, [[0, 'stunned'], [1.0, 'unimpressed']]);
      if (k === 0) C(cam, q, [4.6, 5.3, -2.6], [5.0, 5.2, -3.6], [7.0, 4.4, -10.5], [7.2, 4.4, -10.5], 26); else C(cam, q, [h.x - 2.6, h.y + 2.6, h.z + 6.6], [h.x - 2.2, h.y + 2.2, h.z + 5.6], [h.x, h.y + 1.0, h.z + 0.3], [h.x, h.y + 1.0, h.z + 0.3], 40); }; },
  // 29 — I called the ranger. "Ma'am, did you take a pine cone?"
  //   Blocking: (a) Bea pacing with the phone, the cone (and its bow) held at arm's length like something that ticks. (b) Whisper Pines at dusk: Ranger Hollis on his phone in front of the hut — and behind him,
  //   where the forest was, nothing but holes. Camera: (a) tracking medium, lens 30; (b) medium push-in that lets the empty hillside into frame, lens 26.
  (S, cam) => { const sub = new THREE.Group(); S.add(sub); const E = pines39(S, { time: 'dusk', gone: true }); far(cam); const H = mk(S, HOLLIS, 'hollis', 'stern', [3, 0, 2], -8); const ph = phone36(S, ['PINE', 'CONE', 'LADY'], { w: 0.5 }); E.key(4, 5, 9, 1.1);
    const F = beaFlat39(sub); sub.position.set(0, 0, 600); const A = bea(S, 'worried', [0, 0, 598], 0); const cn = cone39(S, 1.6); bow39(cn, 1.1).position.set(0, 0.86, 0); const p2 = phone36(S, ['RANGER'], { w: 0.5 });
    return (t, d) => { const [k, q] = seg(t, d, [0.36]); E.update(t); F.update(t);
      if (k === 0) { S.userData.look = 'night'; const u = q; place(A, lerp(-3, 1.5, u), 0, 598.5, 60); A.pose(ps(idle(t), walk(t, 1.1, 22), { rFwd: 125, rUp: 14, lFwd: 86, lUp: 30, turn: -50 })); face(A, t, [[0, 'worried']]); hold(cn, A, 'L', [0, 0, 0.3]); const p = pinky(A, 'R'); p2.g.position.set(p.x, p.y + 0.2, p.z); p2.g.rotation.y = 1.6; C(cam, q, [0, 5, 607], [1.2, 5, 606], [-1.6, 4.5, 598.5], [1.2, 4.5, 598.5], 30); }
      else { H.pose(ps(idle(t), talk(t), { rFwd: 125, rUp: -30, lUp: 12, turn: 6 }, hit([[d * 0.6, {}], [d * 0.6 + 0.3, { tilt: 7, nod: 5 }]], t))); face(H, t, [[0, 'stern'], [d * 0.62, 'eyebrow']]); const p = pinky(H, 'R'); ph.g.position.set(p.x + 0.1, p.y + 0.2, p.z); ph.g.rotation.y = 1.4;
        C(cam, q, [5.4, 4.6, 10.5], [6.6, 4.4, 12.8], [3, 4.5, 2], [2.6, 4.6, 2], 26); } }; },
  // 30 — "Maybe."
  //   Blocking: Bea close, phone to her ear, eyes sliding away to the cone in her other hand; the smallest possible smile. Camera: close-up, lens 40, tiny push.
  (S, cam) => { const E = beaFlat39(S); S.userData.creep = 0; const A = bea(S, 'nervous', [-1, 0, -2], 10); const cn = cone39(S, 1.6); bow39(cn, 1.1).position.set(0, 0.86, 0); const p2 = phone36(S, ['RANGER'], { w: 0.5 });
    return (t, d) => { E.update(t); A.pose(ps(idle(t), talk(t, t > d * 0.3 ? 1 : 0), { rFwd: 125, rUp: -30, lFwd: 70, lUp: 20 }, hit([[0.1, {}], [0.5, { turn: 34, nod: 8 }], [d * 0.7, { turn: 30 }], [d * 0.7 + 0.25, { turn: 0, tilt: 6 }]], t))); face(A, t, [[0, 'nervous'], [d * 0.35, 'fakesmile'], [d * 0.8, 'wince']]);
      hold(cn, A, 'L', [0, 0, 0.3]); const p = pinky(A, 'R'); p2.g.position.set(p.x - 0.1, p.y + 0.2, p.z); p2.g.rotation.y = 1.5; faceCam(cam, t / d, hd(A), 10, { dist: 6.2, lens: 40, side: 0.9, push: 0.5 }); }; },
  // 31 — "They get attached. Why do you think they're called pines?" [pause]
  //   Blocking: (a) low on Ranger Hollis: flat, patient, he has made this speech before; on "pines" one eyebrow goes up. (b) SCALE: the widest shot of the episode — the ranger and his hut tiny at the bottom,
  //   and the whole hillside where a forest stood this morning: hundreds of holes in the dusk. Camera: (a) low close-up, lens 36; (b) high crane pulling back and up, lens 18.
  (S, cam) => { const E = pines39(S, { time: 'dusk', gone: true }); far(cam); const H = mk(S, HOLLIS, 'hollis', 'stern', [3, 0, 2], -8); const ph = phone36(S, ['PINE', 'CONE', 'LADY'], { w: 0.5 }); E.key(4, 5, 9, 1.1);
    return (t, d) => { const [k, q] = seg(t, d, [0.6]); E.update(t); H.pose(ps(idle(t), talk(t), { rFwd: 125, rUp: -30, lUp: 12 }, hit([[d * 0.3, {}], [d * 0.3 + 0.3, { tilt: -6, lUp: 40, lFwd: 30 }], [d * 0.55, { tilt: 6, lUp: 10 }]], t))); face(H, t, [[0, 'stern'], [d * 0.34, 'flat'], [d * 0.52, 'eyebrow'], [d * 0.8, 'smug']]);
      const p = pinky(H, 'R'); ph.g.position.set(p.x + 0.1, p.y + 0.2, p.z); ph.g.rotation.y = 1.4; S.userData.creep = k ? -1 : 1;
      if (k === 0) faceCam(cam, q, hd(H), -8, { dist: 6.8, lens: 36, side: -1.0, up: -1.0, push: 0.8, look: -0.1 }); else C(cam, q, [10, 9, 26], [16, 22, 44], [2, 4, -10], [0, 2, -30], 18); }; },
];
