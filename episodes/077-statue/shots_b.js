// Episode 077 — My Statue Is Riding a Monster — lines 18–35: the stake-out, Mrs. Parker, "it was meant to be a horse", Friday morning, Leonard arrives.
import * as THREE from 'three';
import { idle, walk, run, D, talk, lookAt, anticipate, sitOn, SIT, room77, bread77, breadLoaf77, opener77, torch77, chisel77, mallet77, cat77, goat77 } from '../../engine/kit.js';
import { PARK, C, CT, mk, howard, parker, town, crowd, sparks, leo, setL, onL, HP, LS, KNEES, shade, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hn, sml, shake, look, face, hand, hold, hold2, allow, supine, runTo, go, HOWARD, PARKER, PARKER_N, LOPEZ, MAIL, P77, R77, mtnY77, far } from './common.js';

const BUSH = [12, 0, 25.8];                        // Howard's hiding place (south of the bush)
const HOW = [6, 0, 18];                            // Howard talking up to her
const capY = (k) => Math.max(HP(0, 9.75, 0)[1], P77.heroTop + (6.6 + 3.4 * (1 - (k - 3))) * P77.HS);   // top of the last block (over the statue's right horn) at stage k (3…4)
const PX = 4.4, PZ = -0.9;                         // where she stands on it
const NOSE = [0, HP(0, 6.85, 0)[1], 3.0];          // she sits on the statue's nose
const NH = [0, NOSE[1] - 1.23 + 4.64 * 0.82, 3.0]; // her head when sitting there
// Mrs. Parker at night: headlamp, mallet + chisel.  U() glues the tools to her hands.
const parkerN = (S, f, pos, ry = 0) => { const P = parker(S, f, pos, ry, PARKER_N); const ch = chisel77(), ml = mallet77(); S.add(ch, ml); P.U = (swing = 0) => { hold(ch, P, 'L', 0.1, 0, 0.1); ch.rotation.set(0.5, 0, 0); hold(ml, P, 'R', 0.1, 0, 0.1); ml.rotation.set(0.9 - swing, 0, 0); }; P.tools = [ch, ml]; return P; };
const howardN = (S, f, pos, ry) => { const A = howard(S, f, pos, ry); bread77(A); const tc = torch77(70); S.add(tc); A.T = (on, target) => { hold(tc, A, 'R', 0.15, 0, 0.1); tc.lookAt(...target); tc.userData.on(on); }; A.torch = tc; return A; };
const NIGHT = (S, cam, O, stage, o = {}) => { const E = PARK(S, cam, O, { time: 'night', stage, clock: [12, 0], ...o }); return E; };
const toward = (x, z, tx, tz) => Math.atan2(tx - x, tz - z) / D;

export const SHOTS_B = [
  // 18 — So on Thursday, I hid in the park with a flashlight.
  //   Blocking: night, royal-blue sky, stars, the lamps on. (a) a bush; a bread helmet and two eyes rise slowly over the top of it, look left, look right, sink. (b) from behind him: the statue, nearly finished, black against the moonlit sky.
  //   Camera: (a) low in front of the bush, slow push (lens 30); (b) low behind Howard, wide (lens 22).
  (S, cam) => { const E = NIGHT(S, cam, [8, 16], 3); const A = howardN(S, 'suspicious', BUSH, 180);
    return (t, d) => { E.update(t); const cut = d * 0.55; const up = t < cut ? hn([[0.05, 0], [cut * 0.45, 1], [cut * 0.85, 1], [cut, 0.3]], t) : 0.75; A.pose(ps(idle(t, 1, 1), { lean: 14, bob: -1.25 + up * 0.95, rLeg: 34 * (1 - up * 0.7), lLeg: 34 * (1 - up * 0.7), rFwd: 40, lFwd: 20, turn: t < cut ? Math.sin(t * 3.2) * 38 * up : 0, nod: t < cut ? 0 : -16 })); A.T(0, [0, 12, -4]); face(A, t, [[0, 'suspicious'], [cut, 'nervous']]);
      if (t < cut) { E.key(9, 5.5, 18, 0.5, 0, 0xffc890, 22); C(cam, t / cut, [9.2, 3.4, 15.2], [9.8, 3.6, 16.6], [12.4, 3.9, 24.5], [12.4, 4.2, 24.5], 30); } else { E.key(9, 5.5, 18, 0, 0); C(cam, (t - cut) / (d - cut), [16.5, 2.4, 36], [15.5, 2.8, 34], [2, 10.5, -4], [1.5, 11.2, -4], 22); } }; },
  // 19 — Midnight. Tap. Tap. Tap.
  //   Blocking: (a) the town-hall clock, glowing: twelve. (b) the bush: on each tap Howard's helmet jerks a little higher — tap, tap, tap — eyes like saucers.
  //   Camera: (a) long lens up at the clock (lens 50); (b) close on his eyes, punching in on every tap (lens 34 → 40).
  (S, cam) => { const E = NIGHT(S, cam, [8, 16], 3); const A = howardN(S, 'nervous', BUSH, 180);
    return (t, d) => { E.update(t); const cut = d * 0.3, L = d - cut, u = t - cut; const n = Math.floor(clamp01(u / L) * 3 + 1e-3), up = u < 0 ? 0 : Math.min(1, (n + sm(u % (L / 3), 0, 0.08)) / 3); A.pose(ps(idle(t, 1, 1), { lean: 14, bob: -1.2 + up * 0.75, rLeg: 30, lLeg: 30, rFwd: 40, lFwd: 20 })); A.T(0, [0, 12, -4]); face(A, t, [[0, 'nervous'], [cut + 0.05, 'stunned']]); E.key(9, 5.5, 18, 0.5, 0, 0xffc890, 22);
      if (t < cut) C(cam, t / cut, [10, 9, 6], [10, 9, 5], [18, 40.5, -64], [18, 40.5, -64], 52); else { const z = 16.6 + Math.min(2, n) * 0.9; CT(cam, [10.2, 3.9, z], [12.3, 4.0 + up * 0.3, 24.6], 34 + Math.min(2, n) * 3); shake(cam, t, cut + Math.min(2, n) * L / 3, 0.25, 0.25); } }; },
  // 20 — Somebody tiny was carving my monster. Very fast.
  //   Blocking: on top of the statue's head, a small dark figure with a headlamp hammers at the last block of raw marble, arms a blur; chips spray; the block shrinks under her feet as we watch. Behind her, marble Howard screams at the stars.
  //   Camera: (a) low from the ground, pushing in (lens 24); (b) level with her from the side, the moon behind (lens 30). She stays a silhouette (no face light).
  (S, cam) => { const E = NIGHT(S, cam, [0, 4], 3); S.userData.faceFill = false; const P = parkerN(S, 'determined', [PX, capY(3), PZ], 0); const ch = sparks(S, 0xf4f2ec, 26); allow(S, ['parker', '*']);
    return (t, d) => { E.update(t); const k = 3 + 0.9 * clamp01(t / d); E.hero.userData.stage(k); const y = capY(k), sw = Math.sin(t * 38); place(P, PX, y, PZ, 0); P.pose(ps(idle(t, 1, 1), { lean: 30, nod: 26, rFwd: 70 + sw * 40, lFwd: 50, rUp: -6, lUp: -8, bob: Math.abs(sw) * 0.05 })); P.U(sw * 0.6); for (let i = 0; i < 8; i++) ch(t, [PX, y + 0.4, PZ + 1.3], i * d / 8 + 0.02, 7, 0.55, 0.36);
      const cut = d * 0.55; if (t < cut) C(cam, t / cut, [7.5, 1.8, 29], [6, 2.6, 25], [2.2, 15, -2], [2.6, 16.6, -2], 24); else C(cam, (t - cut) / (d - cut), [15.5, 18.2, 9.4], [14, 18.2, 8], [PX - 1, y + 2.2, PZ - 0.4], [PX - 1, y + 2.2, PZ - 0.4], 30); }; },
  // 21 — I turned on the flashlight.
  //   Blocking: Howard stands up out of the bush, flashlight held in both hands like a sword, thumb on the switch — click: a hard cone of light shoots up past us.
  //   Camera: close 3/4 from the front, low (lens 32).
  (S, cam) => { const E = NIGHT(S, cam, [8, 16], 3.9); const A = howardN(S, 'nervous', BUSH, 195);
    return (t, d) => { E.update(t); const T = d * 0.5, up = sm(t, 0, d * 0.35); A.pose(ps(idle(t, 1, 1), anticipate(t, T), { lean: 14 * (1 - up), bob: -0.5 * (1 - up), rFwd: 40 + 60 * up, lFwd: 20 + 70 * up, lUp: -16 * up, rUp: -8 * up, nod: -14 * up })); A.T(t >= T ? 1 : 0, [PX, 18, PZ]); face(A, t, [[0, 'nervous'], [T, 'determined']]); E.key(8, 5.5, 19, 0.55, 0, 0xffc890, 22);
      C(cam, t / d, [7.6, 3.3, 18.5], [8.2, 3.5, 19.4], [11.8, 4.5, 25.4], [11.8, 4.7, 25.4], 32); }; },
  // 22 — It was Mrs. Parker, from the wool shop. She's eighty-one. [pause]
  //   Blocking: in the beam, on the statue's head: Mrs. Parker, headlamp on, mallet frozen in mid-swing. A beat. She lowers it, smiles, and gives a little wave with the chisel.
  //   Camera: (a) long lens from Howard's bush, racking up the beam to her (lens 46); (b) crane level with her, slow push on the face (lens 36).
  (S, cam) => { const E = NIGHT(S, cam, [0, 4], 3.9); const y = capY(3.9); const P = parkerN(S, 'stunned', [PX, y, PZ], 16); const A = howardN(S, 'stunned', BUSH, 195); allow(S, ['parker', '*']);
    return (t, d) => { E.update(t); const cut = d * 0.42, low = sm(t, cut + 0.2, cut + 0.6), wv = sm(t, d * 0.72, d * 0.8); P.pose(ps(idle(t, 1 - 0.8 * (t < cut), 1), { rFwd: 110 - 80 * low, rUp: -6, lFwd: 50 + 50 * wv, lUp: wv * (18 + Math.sin(t * 12) * 14), lean: 20 - 16 * low, nod: 10 - 10 * low })); P.U(0.3); face(P, t, [[0, 'stunned'], [cut + 0.5, 'cheerful']]);
      A.pose(ps(idle(t, 1, 1), { rFwd: 100, lFwd: 90, lUp: -16, rUp: -8, nod: -14 })); A.T(t < cut ? 0.55 : 0.25, [PX, y + 3, PZ]); E.key(PX + 3, y + 5, 7, 0.5, 0, 0xfff0d0, 26);
      if (t < cut) C(cam, t / cut, [7.4, 5, 31], [7.2, 5.2, 30], [6, 11, 8], [PX, y + 2.6, PZ], 46); else C(cam, (t - cut) / (d - cut), [PX + 4, y + 3.4, 9.5], [PX + 3.3, y + 3.3, 8.2], [PX, y + 3.1, PZ], [PX, y + 3.15, PZ], 36); }; },
  // 23 — "Mrs. Parker! How do you know the future?"
  //   Blocking: Howard has run out onto the gravel under the statue and shouts up, arms flung wide, flashlight still on (it sweeps the sky). Over her shoulder: she looks down at him.
  //   Camera: high over Mrs. Parker's shoulder, looking down at Howard, slow push (lens 28).
  (S, cam) => { const E = NIGHT(S, cam, [4, 12], 3.9); const y = capY(3.9); const P = parkerN(S, 'cheerful', [PX, y, PZ], 18); const A = howardN(S, 'appalled', HOW, 196); allow(S, ['parker', '*']);
    return (t, d) => { E.update(t); const fl = hn([[0.05, 0], [0.3, 1]], t); A.pose(ps(idle(t, 1, 1), talk(t), { rUp: 70 * fl + Math.sin(t * 7) * 8, lUp: 70 * fl - Math.sin(t * 7) * 8, rFwd: 30, lFwd: 30, nod: -30, lean: -6 })); A.T(1, [20 + Math.sin(t * 3) * 10, 40, 10]); face(A, t, [[0, 'appalled'], [d * 0.55, 'frazzled']]);
      P.pose(ps(idle(t, 1, 1), { nod: 26, rFwd: 20, lFwd: 20 })); P.U(0.3); E.key(4.5, 7, 13.5, 0.75, 0, 0xffe2c0, 22);
      C(cam, t / d, [8.4, y + 5.3, -5.6], [8.0, y + 5.0, -4.8], [5.9, 5, 16], [5.9, 4.6, 17], 32); }; },
  // 24 — "The future? Dear, I can't even read the bus timetable."
  //   Blocking: she has hopped down and sits on the statue's nose, between its marble eyes, legs dangling over the teeth. She laughs, shrugs with the mallet.
  //   Camera: close, level with her, slow push; the giant marble brow and eye behind her (lens 34).
  (S, cam) => { const E = NIGHT(S, cam, [0, 4], 4); const P = parkerN(S, 'haha', [NOSE[0], NOSE[1] - 1.23, NOSE[2]], 0); allow(S, ['parker', '*']);
    return (t, d) => { E.update(t); const sh = hn([[d * 0.35, 0], [d * 0.5, 1], [d * 0.8, 1], [d, 0.3]], t); P.pose(ps(idle(t, 1, 1), talk(t), SIT, { rUp: 30 * sh, lUp: 30 * sh, rFwd: 30 + 16 * sh, lFwd: 30 + 16 * sh, tilt: 8 * sh, nod: 8, rLeg: Math.sin(t * 3) * 8, lLeg: -Math.sin(t * 3) * 8 })); P.U(0.6); face(P, t, [[0, 'haha'], [d * 0.34, 'cheerful'], [d * 0.8, 'happy']]); E.key(3.4, NH[1] + 1.5, 9.5, 0.8, 0, 0xffe6c4, 22);
      C(cam, t / d, [4.2, NH[1] - 0.6, 11.4], [3.5, NH[1] - 0.5, 10.2], [0, NH[1], 3], [0, NH[1] + 0.05, 3], 34); }; },
  // 25 — "I just carve whoever needs a little push."
  //   Blocking: (a) from the ground behind Howard: the huge marble face, and tiny on its nose Mrs. Parker, pointing her chisel down at him. (b) close: she gives the air a little push with the mallet hand, eyebrows up.
  //   Camera: (a) low over Howard's shoulder, wide (lens 24); (b) close 3/4 from her other side (lens 36).
  (S, cam) => { const E = NIGHT(S, cam, [2, 10], 4); const P = parkerN(S, 'happy', [NOSE[0], NOSE[1] - 1.23, NOSE[2]], 0); const A = howardN(S, 'frazzled', HOW, 196); allow(S, ['parker', '*']);
    return (t, d) => { E.update(t); const cut = d * 0.48, pu = hn([[cut + 0.2, 0], [cut + 0.45, 1], [cut + 0.7, 0.2], [cut + 0.95, 1]], t); P.pose(ps(idle(t, 1, 1), talk(t), SIT, { lFwd: 60 + (t < cut ? 20 : 0), lUp: 8, rFwd: 30 + 50 * pu, rUp: 14, nod: 16, turn: 16 })); P.U(0.5); P.tools.forEach(o => { o.visible = t < cut; }); face(P, t, [[0, 'happy'], [cut + 0.3, 'eyebrow'], [d * 0.85, 'smug']]);
      A.pose(ps(idle(t, 1, 1), { nod: -30, rFwd: 30, rUp: 10 })); A.T(0.35, [0, NH[1] + 6, 3]); E.key(-3.4, NH[1] + 1.5, 9.5, 0.8, 0, 0xffe6c4, 22);
      if (t < cut) C(cam, t / cut, [9.6, 2.6, 24.5], [9, 3.0, 23], [1.5, 10.5, 3], [1.2, 11, 3], 24); else C(cam, (t - cut) / (d - cut), [-4.4, NH[1] - 0.3, 10.6], [-3.8, NH[1] - 0.3, 9.6], [0, NH[1], 3], [0, NH[1], 3], 36); }; },
  // 26 — "But the cat! The goat!"
  //   Blocking: Howard jabs an arm left (the cat statue), then right (the goat statue), nearly hitting himself with the flashlight.
  //   Camera: close from the front, a little high — her point of view (lens 32).
  (S, cam) => { const E = NIGHT(S, cam, [4, 12], 4); const A = howardN(S, 'appalled', HOW, 196);
    return (t, d) => { E.update(t); const a = hn([[0.02, 0], [d * 0.3, 1], [d * 0.5, 0.2]], t), b = hn([[d * 0.5, 0], [d * 0.75, 1]], t); A.pose(ps(idle(t, 1, 1), talk(t), { lUp: 85 * a, lFwd: 20 * a, rUp: 85 * b, rFwd: 20 * b, nod: -24, turn: 30 * a - 60 * b })); A.T(1, [30, 30, 0]); face(A, t, [[0, 'appalled']]); E.key(4.5, 7, 13.5, 0.8, 0, 0xffe2c0, 22);
      C(cam, t / d, [4.2, 6.6, 9.6], [4.4, 6.5, 10.4], [6, 4.7, 18], [6, 4.7, 18], 32); }; },
  // 27 — "She shook that tree for an hour. He drove to a farm."
  //   Blocking: two memories (warm faded grade). (a) Mrs. Lopez hugging the big tree and shaking it with her whole body; high on the trunk a very annoyed ginger cat hangs on. (b) the mailman at the goat farm's fence, rolling his shoulders like a wrestler; behind the fence a goat chews and stares.
  //   Camera: (a) low 3/4, leaves coming down (lens 26); (b) side-on two-shot across the fence (lens 28).
  (S, cam) => { const E = PARK(S, cam, [-28, 6], { time: 'day', stage: null, farm: true }); S.userData.look = 'flash'; const [tx, , tz] = P77.tree, [fx] = P77.farm; const L = mk(S, LOPEZ, 'lopez', 'determined', [tx + 2.1, 0, tz + 0.4], -90); const c = cat77(); c.scale.setScalar(1.3); S.add(c); const lf = sparks(S, 0x7ac85a, 20);
    const Mm = mk(S, MAIL, 'mail', 'determined', [fx - 1, 0, -2.5], 160); const g = goat77(); g.scale.setScalar(1.25); g.position.set(fx - 0.5, 0, -10.5); g.rotation.y = -0.5; S.add(g); allow(S, ['lopez', '*']);
    return (t, d) => { E.update(t); const cut = d * 0.5; if (t < cut) { E.focus(tx, tz + 4); const s = Math.sin(t * 16); L.pose(ps(idle(t, 1, 1), { rFwd: 84, lFwd: 84, rUp: -14, lUp: -14, lean: 10 + s * 12, bob: Math.abs(s) * 0.1 })); face(L, t, [[0, 'determined'], [cut * 0.6, 'furious']]); c.position.set(tx + 0.75 + s * 0.12, 8.6, tz + 0.6); c.rotation.set(-1.4, 1.57, 0); c.userData.anim(t, { cling: 1, wag: 2 }); for (let i = 0; i < 4; i++) lf(t, [tx + 1, 11.5, tz + 3], i * cut / 4 + 0.02, 5, 1.2, 0.5); E.key(tx + 5, 5, tz + 7, 1.4, 0, 0xfff0e0, 26);
        C(cam, t / cut, [tx + 5.4, 2.6, tz + 12], [tx + 4.6, 3.0, tz + 10.6], [tx + 1, 5.0, tz + 0.5], [tx + 1, 6.6, tz + 0.5], 26); }
      else { const u = t - cut, Ln = d - cut; E.focus(fx, -2); const st = hn([[0.1, 0], [Ln * 0.4, 1], [Ln * 0.7, 0]], u); Mm.pose(ps(idle(t, 1, 2), { rUp: 150 * st + 28 * (1 - st), lUp: 150 * st + 28 * (1 - st), lean: -6 * st, rFwd: -8, lFwd: -8 })); face(Mm, t, [[0, 'determined'], [cut + Ln * 0.7, 'smug']]); g.userData.anim(t, { chew: 1 });
        C(cam, u / Ln, [fx + 11, 3.2, 3], [fx + 10, 3.4, 2.2], [fx - 4.5, 3.4, -6.5], [fx - 4.5, 3.5, -6.5], 22); } }; },
  // 28 — "Nobody wants to let a statue down."
  //   Blocking: Mrs. Parker on the nose, quiet now; she pats the marble under her like a horse's neck.
  //   Camera: close from the other side, slow push (lens 36).
  (S, cam) => { const E = NIGHT(S, cam, [0, 4], 4); const P = parkerN(S, 'happy', [NOSE[0], NOSE[1] - 1.23, NOSE[2]], 0); P.tools.forEach(o => { o.visible = false; }); allow(S, ['parker', '*']);
    return (t, d) => { E.update(t); const pat = Math.max(0, Math.sin(t * 6)); P.pose(ps(idle(t, 1, 1), talk(t, 0.8), SIT, { rUp: 34, rFwd: -10 + pat * 8, lFwd: 30, nod: 10, tilt: -5, turn: -14 })); face(P, t, [[0, 'happy']]); E.key(-3.4, NH[1] + 1.5, 9.5, 0.8, 0, 0xffe6c4, 22);
      C(cam, t / d, [-3.6, NH[1] + 0.3, 10.2], [-3.1, NH[1] + 0.2, 9.2], [0, NH[1], 3], [0, NH[1], 3], 36); }; },
  // 29 — "So there's no monster?"
  //   Blocking: Howard, flashlight lowered, hope dawning all over his face.
  //   Camera: close, slightly high, push (lens 34).
  (S, cam) => { const E = NIGHT(S, cam, [4, 12], 4); const A = howardN(S, 'worried', HOW, 196);
    return (t, d) => { E.update(t); A.pose(ps(idle(t, 1, 1), talk(t), { nod: -24, rFwd: 30, lFwd: 40 * sm(t, 0.1, 0.4), lUp: 10, lean: 4 })); A.T(1, [6, 0, 10]); face(A, t, [[0, 'worried'], [d * 0.5, 'eager']]); E.key(4.5, 7, 13.5, 0.8, 0, 0xffe2c0, 22);
      C(cam, t / d, [4.0, 6.2, 10.6], [4.3, 6.0, 11.6], [6, 4.75, 18], [6, 4.75, 18], 34); }; },
  // 30 — "Heavens, no. It was meant to be a horse."
  //   Blocking: (a) she waves the idea away with the mallet, laughing. (b) the finished statue from the ground: horns, ninety teeth, claws, the moon behind it — and one tiny old lady on its nose.
  //   Camera: (a) close (lens 36); (b) on the gravel looking straight up it — hero scale shot (lens 18).
  (S, cam) => { const E = NIGHT(S, cam, [0, 4], 4); const P = parkerN(S, 'haha', [NOSE[0], NOSE[1] - 1.23, NOSE[2]], 0); allow(S, ['parker', '*']);
    return (t, d) => { E.update(t); const cut = d * 0.45; P.pose(ps(idle(t, 1, 1), talk(t), SIT, { rUp: 30 + Math.sin(t * 9) * 16, rFwd: 50, lFwd: 30, nod: 6, tilt: 6 })); P.U(0.6); face(P, t, [[0, 'haha'], [cut, 'beam']]); E.key(3.4, NH[1] + 1.5, 9.5, 0.8, 0, 0xffe6c4, 22);
      if (t < cut) C(cam, t / cut, [3.9, NH[1] - 0.2, 10.4], [3.5, NH[1] - 0.2, 9.8], [0, NH[1], 3], [0, NH[1], 3], 36); else C(cam, (t - cut) / (d - cut), [3.4, 0.9, 19], [2.6, 1.0, 16.5], [0, 12, -1], [0, 13, -1], 18); }; },
  // 31 — I went home, and slept like an accountant.
  //   Blocking: his bedroom, night lamp on. Howard asleep flat on his back, dead straight, blanket square, slippers parallel; on the nightstand the bread helmet and the letter opener, lined up. The blanket rises and falls.
  //   Camera: steep high angle over the bed, descending slowly (lens 24).
  (S, cam) => { const E = room77(S, 'bed'); S.userData.creep = 0; const A = howard(S, 'sleeping', [0, 2.3, -1.0], 0); supine(A, 1); const lf = breadLoaf77(); lf.position.set(-4.6, 2.3, -5.4); S.add(lf); const op = opener77(); op.position.set(-4.0, 2.36, -5.2); op.rotation.set(1.57, 0, 0); S.add(op); allow(S, ['howard', '*']);
    return (t, d) => { E.update(t); A.pose({ rUp: 2, lUp: 2, nod: Math.sin(t * 2) * 1.5 }); place(A, 0, 2.3 + Math.sin(t * 2) * 0.03, -1.0, 0); E.key(0, 7.5, 0, 0.5, 0, 0xffd8a8, 20);
      C(cam, t / d, [0.9, 8.6, 2.6], [0.5, 8.2, 1.9], [0, 2.4, -3.4], [0, 2.4, -3.6], 24); }; },
  // 32 — Friday morning, the ground shook.
  //   Blocking: dawn in the window. (a) the glass of water on the nightstand: rings race across it; the alarm clock walks. (b) Howard's eyes snap open.
  //   Camera: (a) macro on the glass (lens 40); (b) high angle on his face, the whole frame shaking (lens 32).
  (S, cam) => { const E = room77(S, 'bed', { dawn: true }); S.userData.creep = 0; const A = howard(S, 'sleeping', [0, 2.3, -1.0], 0); supine(A, 1); allow(S, ['howard', '*']);
    return (t, d) => { const cut = d * 0.5; E.ripple(t, 1); E.shake(t, 0.6 + 0.6 * sm(t, 0, d)); A.pose({ rUp: 2, lUp: 2 }); face(A, t, [[0, 'sleeping'], [cut + 0.25, 'stunned']]); E.key(0, 7.5, 0, 0.7, 0, 0xffe0c0, 20);
      if (t < cut) C(cam, t / cut, [1.9, 3.7, -2.4], [2.3, 3.6, -3.0], [4.1, 2.75, -5.5], [4.1, 2.75, -5.5], 40); else C(cam, (t - cut) / (d - cut), [0.6, 8.2, -2.2], [0.4, 7.6, -2.6], [0, 2.6, -5.5], [0, 2.6, -5.5], 32); shake(cam, t, 0.1, 0.6, d); shake(cam, t, cut + 0.25, 1, 0.6); }; },
  // 33 — Something huge came down the mountain. Ninety teeth, at least.
  //   Blocking: (a) the mountain over the rooftops: a shaggy purple shape as big as a barn comes down the track, kicking up dust at every step. (b) his face, coming straight at us down Main Street, the shops small beside him: horns, and a great many teeth.
  //   Camera: (a) long lens from the park, tilting down with him — scale shot (lens 50); (b) low on the road, tracking back in front of his jaws, shaking with every step (lens 24 → 30).
  (S, cam) => { const E = PARK(S, cam, [0, 4], { time: 'morning', stage: 4 }); const B = leo(S, [0, 0, 0], 0, LS); const ds = sparks(S, 0xd8d0c8, 40);
    return (t, d) => { E.update(t); const cut = d * 0.5; if (t < cut) { const u = t / cut; const x = lerp(86, 60, u), z = lerp(-560, -440, u), y = mtnY77(x, z); setL(B, x, y - 2, z, toward(86, -560, 60, -440)); B.scale.setScalar(6); B.rotation.x = 0.5; B.userData.anim(t, { walk: 7, jaw: 0.3, brow: 0.8 }); for (let i = 0; i < 5; i++) ds(t, [x, y, z + 20], i * cut / 5 + 0.02, 40, 0.9, 6);
        C(cam, u, [58, 22, -28], [58, 21, -29], [76, 200, -520], [66, 150, -455], 50); }
      else { const u = t - cut, L = d - cut; B.scale.setScalar(LS); B.rotation.x = 0; const x = 96 - u * 13; setL(B, x, 0, P77.road + 0.5, -90); B.userData.anim(t, { walk: 6.5, jaw: 0.25 + 0.35 * sm(u, L * 0.4, L * 0.8), brow: 0.9, look: [0, -0.3] }); E.focus(x - 20, P77.road);
        C(cam, u / L, [x - 44, 2.6, P77.road + 3.5], [x - 37, 3.2, P77.road + 2.5], [x - 14, 12.5, P77.road + 0.5], [x - 14, 12, P77.road + 0.5], 24, 30); cam.position.y += Math.abs(Math.sin(t * 6.5)) * 0.35; } }; },
  // 34 — The whole town ran. I didn't. My legs had quit.
  //   Blocking: (a) from above: the plaza empties — sixteen people sprint toward us and out of frame; one man in a burgundy vest does not move. Behind the trees something enormous steps over the hedge. (b) Howard, rigid, knees knocking; a huge shadow slides over him from behind us.
  //   Camera: (a) high wide (lens 22) — crowd + scale shot; (b) close from the front, low (lens 30) — shadow shot.
  (S, cam) => { const E = PARK(S, cam, [24, 10], { time: 'morning', stage: 4 }); const A = howard(S, 'terror', [30, 0, 14], 180); const W = crowd(S, 16, (i) => [[-2, 7, 15.5, 23.5, 36.5, 44.5][i % 6] + (i % 2) * 1.2, 2 + Math.floor(i / 6) * 7 + (i % 3) * 2, 0], 'terror', 2); const B = leo(S, [60, 0, -40], -40); const sh = shade(S, 13, 0.55);
    return (t, d) => { E.update(t); const cut = d * 0.45; W.forEach((P, i) => { const [x, z] = P._p; const zz = z + t * 15; place(P, x, 0, zz, 0); P.pose(ps(run(t + i * 0.3, 1.9, 48), { lean: 12, rUp: i % 3 === 0 ? 160 : 0, lUp: i % 3 === 0 ? 160 : 0 })); P.root.visible = t < cut; face(P, t, [[0, ['terror', 'yell', 'gasp'][i % 3]]]); });
      const bx = lerp(64, 38, sm(t, 0, d)), bz = lerp(-44, -20, sm(t, 0, d)); setL(B, bx, 0, bz, -35); B.userData.anim(t, { walk: 5, jaw: 0.3, brow: 0.8 }); B.visible = t < cut;
      A.pose(ps(idle(t, 0.4, 1), KNEES(t, 1), { rUp: 8, lUp: 8, nod: -10 * sm(t, cut, d) })); face(A, t, [[0, 'terror'], [cut + 0.5, 'frazzled']]);
      if (t < cut) { sh.visible = false; C(cam, t / cut, [16, 19, 58], [18, 16, 52], [26, 4, 4], [27, 4, 6], 22); } else { const u = (t - cut) / (d - cut); sh.visible = true; sh.scale.set(1, 1.6 * sm(u, 0, 0.7) + 0.01, 1); sh.position.set(30, 0.14, 2 + 8 * sm(u, 0, 0.7)); E.sun.intensity = 2.7 * (1 - 0.6 * sm(u, 0.3, 0.75)); C(cam, u, [31.2, 3.4, 4.6], [31, 3.6, 5.8], [30, 4.5, 14], [30, 4.6, 14], 30); } }; },
  // 35 — It stopped right over me, and looked at the statue.
  //   Blocking: (a) from the gravel behind Howard: Leonard fills the sky, his jaws three metres above Howard's head. His head swings slowly to the side — toward the statue. (b) his eyes, close: they slide across to the marble copy of himself; the angry brow goes soft.
  //   Camera: (a) very low behind Howard — scale shot (lens 18); (b) close 3/4 on the huge face (lens 34).
  (S, cam) => { const E = PARK(S, cam, [28, 6], { time: 'morning', stage: 4 }); const A = howard(S, 'terror', [30, 0, 14], 180); const B = leo(S, P77.leo, 0);
    return (t, d) => { E.update(t); const cut = d * 0.52, tn = sm(t, cut * 0.35, cut * 0.95); B.userData.anim(t, { headPitch: 16 - 10 * tn, headYaw: -52 * tn, jaw: 0.25 - 0.15 * tn, brow: 0.9 - 1.3 * sm(t, cut, d), look: [-1 * tn, -0.4 * (1 - tn)] });
      A.pose(ps(idle(t, 0.4, 1), KNEES(t, 1), { nod: -38, lean: -8, rUp: 14, lUp: 14 })); face(A, t, [[0, 'terror']]);
      if (t < cut) C(cam, t / cut, [34.5, 1.0, 26], [33.8, 1.2, 24.5], [30.5, 11, 2], [30, 12, 2], 18); else C(cam, (t - cut) / (d - cut), [14, 11.5, 24], [15.5, 12, 22], [30.5, 13.5, 0], [30.5, 13.5, 0], 24); }; },
];
