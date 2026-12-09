// Episode 046 (Gull Rock) — lines 28–55: the nap, the memory, the cove at sunset, the buoy, the row, the rock, the swap back, Sunday.
import * as THREE from 'three';
import { idle, walk, D, camPath as C, seg, hit, talk, lookAt, anticipate, pinky, sitOn, SIT, B46, K46, hy46, photo46, boat46 } from '../../engine/kit.js';
import { cleo, win, mk, ps, ramp, sm, lerp, place, faceCam, hd, hw, hn, sml, lin, shake, look, face, V, hold, allow, W, PROM, COVE, KIT, PX, PY, STOOP, SHUFFLE, swapFx, SWIM, SWIM_Y, TREAD, rowRig, ROW, RAFA } from './common.js';
import { ripple46, splash46 } from '../../engine/kit.js';

const SEAT = PY + 1.64;
const [RX, RZ] = B46.rock; const [BX, BZ] = B46.buoy;
const LEDGE_Z = -86.8, LEDGE_Y = 1.0;
const rafa = (S, f, pos, ry) => mk(S, RAFA, 'rafa', f, pos, ry);
const swimmer = (S, f, x, z, ry = 180) => { const A = win(S, f, [x, SWIM_Y, z], ry, true); A.root.scale.setScalar(0.88); A.s = 0.88; if (A.blob) A.blob.visible = false; return A; };
const sy = (x, z) => hy46(x, z);

// the swim to the rock: boat + Winnie holding the transom, moving from the buoy toward the rock. u 0..1 along the route.
function crossing(S, E, { old = true } = {}) { const R = rowRig(S, { old, f: 'determined' }); const Wn = swimmer(S, 'determined', 0, 0, 180); const rp = ripple46(S, 3), sp = splash46(S, 20);
  const U = (t, u, { k = 1 } = {}) => { const z = lerp(BZ + 4, LEDGE_Z + 6.2, u), x = lerp(BX - 1.2, 0, u); R.U(t, { x, z, ry: 0, k, sp: 1.0 }); place(Wn, x, SWIM_Y + Math.sin(t * 2) * 0.06, z + 5.4, 180); Wn.pose(ps(idle(t, 0.4), { rFwd: 120, lFwd: 120, rUp: -6, lUp: -6, nod: -4, rLeg: Math.sin(t * 9) * 30, lLeg: -Math.sin(t * 9) * 30 }));
    rp.at(x, z + 5.8, t, 1); if (Math.sin(t * 9) > 0.96) sp(t, t - 0.01, [x, B46.sea, z + 6.6], 0.5); return { x, z }; };
  return { R, Wn, U, sp }; }

export const SHOTS_B = [
  // 28 — I sat down for one second,
  //   Blocking: old Cleo drops onto a bench, puffs out her cheeks, her eyelids droop… head tips back; she's asleep, mouth open.
  //   Camera: medium front, slow push (lens 30).
  (S, cam) => { const E = PROM(S, cam, { time: 'golden' }); const [bx, bz] = B46.bench[2]; const A = cleo(S, 'exhausted', [bx, 0, bz], 0, true); sitOn(A, SEAT);
    return (t, d) => { E.update(t, cam); A.pose(ps(idle(t, 0.5), SIT, { rUp: 26, lUp: 26, nod: -26 * sm(t, d * 0.4, d), lean: -8 * sm(t, d * 0.4, d), bob: -0.1 })); face(A, t, [[0, 'exhausted'], [d * 0.35, 'drowsy'], [d * 0.7, 'sleeping']]);
      C(cam, t / d, [bx + 1.4, PY + 4.0, bz + 9], [bx + 1.0, PY + 4.0, bz + 7.8], [bx, PY + 3.4, bz], [bx, PY + 3.4, bz], 30); }; },
  // 29 — and woke up with the sun low.
  //   Blocking: the same bench, now orange sunset light and long shadows; she jerks awake, glasses askew, and gapes at the sky.
  //   Camera: wide from behind the bench toward the sunset (lens 22) → close on her face (lens 34).
  (S, cam) => { const E = PROM(S, cam, { time: 'sunset' }); const [bx, bz] = B46.bench[2]; const A = cleo(S, 'sleeping', [bx, 0, bz], 0, true); sitOn(A, SEAT);
    return (t, d) => { const [i, p] = seg(t, d, [0.45]); E.update(t, cam); const k = hit([[0.25, 0], [0.45, 1]], t); A.pose(ps(idle(t), SIT, { rUp: 26 - 10 * k, lUp: 26, nod: -26 * (1 - k), lean: -8 * (1 - k) + 8 * k, bob: 0.2 * k * (1 - sm(t, 0.5, 0.9)) })); face(A, t, [[0, 'sleeping'], [0.3, 'bugeyes'], [d * 0.6, 'terror']]);
      if (!i) C(cam, p, [bx - 1, PY + 5.6, bz + 13], [bx - 1, PY + 5.2, bz + 12], [bx - 6, PY + 2, bz - 40], [bx - 6, PY + 2, bz - 40], 22); else faceCam(cam, p, hd(A), 0, { dist: 6.4, lens: 34, side: -0.8 }); }; },
  // 30 — Then I heard it.
  //   Blocking: she goes very still, sunset on her face; her eyes widen as if a voice is behind her.
  //   Camera: tight push-in, straight on (lens 40).
  (S, cam) => { const E = PROM(S, cam, { time: 'sunset' }); const [bx, bz] = B46.bench[2]; const A = cleo(S, 'stunned', [bx, 0, bz], 0, true); sitOn(A, SEAT); S.userData.dofScale = 2;
    return (t, d) => { E.update(t, cam); A.pose(ps(idle(t, 0.2), SIT, { rUp: 16, lUp: 26, turn: 8 * sm(t, 0, d), tilt: -4 * sm(t, 0, d) })); face(A, t, [[0, 'stunned'], [d * 0.5, 'awe']]); faceCam(cam, t / d, hd(A), 0, { dist: 6.2, lens: 40, side: 0, push: 1.6 }); }; },
  // 31 — "The summer I swam to Gull Rock."
  //   Blocking: memory: Grandma's kitchen in a warm faded glow; old Winnie at the photo wall tapping the old photo, telling it for the fortieth time.
  //   Camera: slow drift toward the photo (lens 30), flashback grade.
  (S, cam) => { const E = KIT(S, cam, { time: 'day' }); S.userData.look = 'flash'; S.userData.comp = 1.5; const Wn = win(S, 'happy', [-5.9, 0, -0.6], 24);
    return (t, d) => { E.update(t); Wn.pose(ps(idle(t), talk(t), { rUp: 110 + Math.sin(t * 5) * 4, rFwd: -24, turn: 10 })); face(Wn, t, [[0, 'happy'], [d * 0.5, 'softsmile']]); const [x, y, z] = K46.photo;
      C(cam, t / d, [x + 8.6, y + 0.2, z + 7.4], [x + 7.6, y + 0.1, z + 6.4], [x + 1.4, y - 0.7, z + 1.0], [x + 0.9, y - 0.5, z + 0.6], 28); }; },
  // 32 — Forty times. I knew where she was.
  //   Blocking: back at sunset: Cleo pushes herself up off the bench and turns to the sea — far out past the headland, Gull Rock black against the sun. Her jaw sets.
  //   Camera: over her shoulder, craning up to reveal the rock (lens 26 → 22).
  (S, cam) => { const E = PROM(S, cam, { time: 'sunset' }); const A = cleo(S, 'determined', [134, PY, 1.6], 200, true);
    return (t, d) => { E.update(t, cam); A.pose(ps(idle(t), STOOP(t, 0.3 * (1 - sm(t, 0, d))), { rFwd: 30, lFwd: 30, rUp: -10, lUp: -10 })); A.root.rotation.y = lerp(160, 214, sm(t, 0, d * 0.6)) * D; face(A, t, [[0, 'worried'], [d * 0.5, 'determined']]);
      C(cam, t / d, [136.6, PY + 5.0, 7.2], [136.8, PY + 8.4, 8.4], [120, PY + 3, -20], [20, 3, -96], 24); }; },
  // 33 — Grandma was in the water, halfway out.
  //   Blocking: the cove at sunset: far out on the glittering water, a small head with auburn ringlets swims toward the black rock. Huts, the lifeguard tower, the empty shingle.
  //   Camera: high wide from the beach, slow push (lens 22) — scale shot.
  (S, cam) => { const E = COVE(S, cam); E.focus(4, -10); const Wn = swimmer(S, 'determined', BX - 2, -34); const rp = ripple46(S, 3);
    return (t, d) => { E.update(t, cam); const z = -34 - t * 0.6; place(Wn, BX - 2, SWIM_Y, z, 180); Wn.pose(SWIM(t)); rp.at(BX - 2, z, t, 1); C(cam, t / d, [10, 11, 22], [9, 10, 19], [0, 0, -50], [0, 0, -52], 22); }; },
  // 34 — "Fourth try," said the lifeguard.
  //   Blocking: by the tower, Rafa the lifeguard (red cap, shades, whistle) lowers his binoculars and turns to old Cleo hobbling up the shingle; he holds up four fingers.
  //   Camera: medium two-shot from the shingle, the sea and sunset behind them (lens 26).
  (S, cam) => { const E = COVE(S, cam); E.focus(10, 6); const Rf = rafa(S, 'stern', [6.2, sy(6.2, 4.4), 4.4], -100); const A = cleo(S, 'frazzled', [1.8, sy(1.8, 5.6), 5.6], 80, true);
    return (t, d) => { E.update(t, cam); Rf.pose(ps(idle(t), t > d * 0.3 ? talk(t) : {}, hit([[0.2, { rFwd: 110, lFwd: 110, rUp: -20, lUp: -20 }], [0.6, { rFwd: 10, lFwd: 10 }], [d * 0.5, { rFwd: 10 }], [d * 0.7, { rFwd: 30, rUp: 140 }]], t)));
      A.pose(ps(idle(t), STOOP(t, 0.6), { lean: 16 + Math.sin(t * 6) * 3, rFwd: 40, lFwd: 40 })); face(Rf, t, [[0, 'stern'], [d * 0.6, 'frown']]); face(A, t, [[0, 'frazzled'], [d * 0.6, 'worried']]);
      C(cam, t / d, [4.6, sy(4, 15) + 4.2, 16.4], [4.4, sy(4, 15) + 4.2, 15.4], [4.0, sy(4, 5) + 3.6, 5], [4.0, sy(4, 5) + 3.6, 5], 26); }; },
  // 35 — "She always turns back at the red buoy."
  //   Blocking: Rafa's arm points out to sea; far out, the red buoy bobs, and beside it the small swimmer has stopped.
  //   Camera: long lens past his shoulder and pointing hand, onto the buoy (lens 44), slow push.
  (S, cam) => { const E = COVE(S, cam); E.focus(10, 6); const Rf = rafa(S, 'frown', [6.2, sy(6.2, 4.4), 4.4], 196); Rf.root.visible = false; const Wn = swimmer(S, 'worried', BX - 2.4, BZ - 1.2, 180);
    return (t, d) => { E.update(t, cam); Rf.pose(ps(idle(t), talk(t), { rFwd: 96, rUp: 8 })); Wn.pose(TREAD(t)); const h = hd(Rf);
      C(cam, t / d, [h[0] + 3.2, h[1] + 1.4, h[2] + 7.0], [h[0] + 3.0, h[1] + 1.3, h[2] + 6.4], [BX - 1.4, 0.4, BZ], [BX - 1.4, 0.3, BZ], 44); }; },
  // 36 — That's when I understood.
  //   Blocking: old Cleo's face in the low sun, eyes on the buoy; the worry melts into something quieter.
  //   Camera: close, almost still (lens 38).
  (S, cam) => { const E = COVE(S, cam); E.focus(8, 6); const A = cleo(S, 'worried', [1.8, sy(1.8, 5.6), 5.6], 190, true);
    return (t, d) => { E.update(t, cam); A.pose(ps(idle(t, 0.3), STOOP(t, 0.3), { nod: 4 })); face(A, t, [[0, 'worried'], [d * 0.45, 'teary']]); faceCam(cam, t / d, hd(A), 190, { dist: 6.0, lens: 38, side: 0.5, push: 0.5 }); }; },
  // 37 — She never made it. Not at thirteen. Not ever.
  //   Blocking: at the red buoy, young Winnie clings to it, breathing hard, staring at the rock still far away; her grip slips and she lets go, turning back toward shore.
  //   Camera: low on the water facing her, the rock behind her (lens 30) → wider as she turns (lens 26).
  (S, cam) => { const E = COVE(S, cam); E.focus(BX, BZ); const Wn = swimmer(S, 'tearful', BX - 2.2, BZ, 180); const rp = ripple46(S, 3);
    return (t, d) => { const [i, p] = seg(t, d, [0.5]); E.update(t, cam); const turn = sm(t, d * 0.55, d * 0.9); place(Wn, BX - 2.2, SWIM_Y + Math.sin(t * 2) * 0.06, BZ, lerp(180, 0, turn)); Wn.pose(ps(TREAD(t, 0.7), { rUp: lerp(150, 40, turn), rFwd: lerp(20, 30, turn), turn: lerp(30, 0, sm(t, 0, d * 0.4)) }));
      rp.at(BX - 2.2, BZ, t, 1); face(Wn, t, [[0, 'exhausted'], [d * 0.4, 'tearful'], [d * 0.75, 'weepy']]); const h = hd(Wn);
      if (!i) C(cam, p, [h[0] - 1.0, 0.9, h[2] - 7.6], [h[0] - 0.8, 0.9, h[2] - 6.6], [h[0], h[1] - 0.1, h[2]], [h[0], h[1] - 0.1, h[2]], 30); else C(cam, p, [h[0] + 3.0, 1.6, h[2] + 9.6], [h[0] + 2.6, 1.7, h[2] + 8.6], [h[0] - 1, h[1] - 0.2, h[2] - 10], [h[0] - 1, h[1], h[2] - 12], 26); }; },
  // 38 — She told it forty times because she wished it was true.
  //   Blocking: close on Winnie treading water, tears on her face, looking back over her shoulder at the rock she never reached.
  //   Camera: close 3/4, water in the foreground, slow push (lens 36).
  (S, cam) => { const E = COVE(S, cam); E.focus(BX, BZ + 6); const Wn = swimmer(S, 'weepy', BX - 2.0, BZ + 5, 20); const rp = ripple46(S, 3); S.userData.dofScale = 1.6;
    return (t, d) => { E.update(t, cam); place(Wn, BX - 2.0, SWIM_Y + Math.sin(t * 2) * 0.06, BZ + 5 + t * 0.3, 20); Wn.pose(ps(TREAD(t, 0.5), { turn: lerp(10, 60, sm(t, d * 0.3, d * 0.8)) })); rp.at(BX - 2, BZ + 5 + t * 0.3, t, 1); face(Wn, t, [[0, 'weepy'], [d * 0.6, 'tearful']]); const h = hd(Wn);
      C(cam, t / d, [h[0] + 2.6, 0.7, h[2] + 5.2], [h[0] + 2.2, 0.75, h[2] + 4.4], [h[0], h[1] - 0.1, h[2]], [h[0], h[1] - 0.1, h[2]], 36); }; },
  // 39 — Two minutes to sunset.
  //   Blocking: the sun touching the sea beside Gull Rock, a gull crossing the disc. (one second)
  //   Camera: long lens on the horizon, slow tilt down (lens 40).
  (S, cam) => { const E = COVE(S, cam); E.focus(0, -60);
    return (t, d) => { E.update(t, cam); C(cam, t / d, [-6, 2.6, -20], [-6, 2.4, -22], [50, 18, -420], [50, 14, -420], 30); }; },
  // 40 — I took the lifeguard's rowboat.
  //   Blocking: old Cleo shoves the little white rowboat (RESCUE 2) off the shingle into the shallows and clambers in; Rafa, too late, throws up his arms behind her.
  //   Camera: low side angle on the shingle, panning with the boat (lens 26).
  (S, cam) => { const E = COVE(S, cam); E.focus(-6, 0); const B = boat46(S); const A = cleo(S, 'determined', [-7, sy(-7, 6.6), 6.6], 180, true); const Rf = rafa(S, 'gasp', [2.6, sy(2.6, 10), 10], -120); const sp = splash46(S, 20);
    return (t, d) => { E.update(t, cam); const k = sm(t, 0.2, d * 0.75); const bz = lerp(1, -6.4, k); B.g.position.set(-7, Math.max(B46.sea - 0.45, sy(-7, bz) - 0.2), bz); B.g.rotation.set(0, 0, 0); B.oarPose(0.2, 0.2);
      const az = bz + 5.2; place(A, -7, Math.max(sy(-7, az), B46.sea + 0.1), az, 180); A.pose(ps(walk(t, 1.2, 24), { rFwd: 100, lFwd: 100, rUp: -10, lUp: -10, lean: 22 })); face(A, t, [[0, 'determined'], [d * 0.4, 'furious']]); sp(t, 1.0, [-7, B46.sea, bz - 2], 1);
      Rf.pose(ps(idle(t), hit([[d * 0.4, {}], [d * 0.6, { rUp: 150, lUp: 150, bob: 0.2 }]], t), t > d * 0.5 ? talk(t) : {})); face(Rf, t, [[0, 'gasp'], [d * 0.5, 'yell']]);
      C(cam, t / d, [6.6, 2.6, 7.2], [5.6, 2.4, 4.6], [-7, 1.4, 2.6], [-7, 1.2, -2.6], 26); }; },
  // 41 — My arms were seventy-nine. They rowed anyway.
  //   Blocking: out on the water old Cleo hauls on the oars, face screwed up, glasses fogging, the boat lurching forward stroke by stroke. Cut: her gritted face, the sunset behind.
  //   Camera: from off the stern (she faces us), tracking (lens 26) → close (lens 34).
  (S, cam) => { const E = COVE(S, cam); E.focus(BX, -20); const R = rowRig(S, { f: 'frazzled' });
    return (t, d) => { const [i, p] = seg(t, d, [0.5]); E.update(t, cam); const z = lerp(-14, -26, t / d); R.U(t, { x: BX - 1.4, z, k: 1.2, sp: 1.05 }); face(R.A, t, [[0, 'frazzled'], [d * 0.5, 'furious'], [d * 0.8, 'determined']]); const h = hw(R.A);
      if (!i) C(cam, p, [BX + 2.4, 3.6, z + 12.4], [BX + 1.6, 3.2, z + 11.4], [BX - 1.4, 1.4, z - 1], [BX - 1.4, 1.4, z - 1], 26); else C(cam, p, [h[0] + 1.4, h[1] + 0.3, h[2] + 6.4], [h[0] + 1.1, h[1] + 0.2, h[2] + 5.6], h, h, 34); }; },
  // 42 — At the buoy, she was crying. "I can't."
  //   Blocking: young Winnie hangs onto the red buoy, crying; the rowboat glides up beside her, Cleo looking down at her.
  //   Camera: close on Winnie from the water, the boat's white side coming into frame (lens 32).
  (S, cam) => { const E = COVE(S, cam); E.focus(BX, BZ); const Wn = swimmer(S, 'sob', BX - 1.6, BZ + 0.6, -20); const R = rowRig(S, { f: 'worried' }); const rp = ripple46(S, 3);
    return (t, d) => { E.update(t, cam); const bz = lerp(BZ + 13, BZ + 5.4, sm(t, 0, d * 0.7)); R.U(t, { x: BX - 5.4, z: bz, ry: 0, k: 1 - sm(t, d * 0.4, d * 0.7) }); place(Wn, BX - 1.6, SWIM_Y + Math.sin(t * 2) * 0.05, BZ + 0.6, -20);
      Wn.pose(ps(TREAD(t, 0.4), { rUp: 120, rFwd: 40, lUp: 30, nod: -8 }, t > d * 0.5 ? talk(t, 0.8) : {})); rp.at(BX - 1.6, BZ + 0.6, t, 1); face(Wn, t, [[0, 'sob'], [d * 0.55, 'weepy']]); const h = hd(Wn);
      C(cam, t / d, [h[0] + 3.0, 1.5, h[2] + 5.4], [h[0] + 2.6, 1.4, h[2] + 4.8], [h[0] - 0.3, h[1], h[2] + 0.4], [h[0] - 0.3, h[1], h[2] + 0.4], 30); }; },
  // 43 — "Then hold on."
  //   Blocking: old Cleo leans over the stern and holds out her hand, steady and kind; Winnie looks up at it.
  //   Camera: over Winnie's shoulder up at Cleo's face and hand (lens 32).
  (S, cam) => { const E = COVE(S, cam); E.focus(BX, BZ); const R = rowRig(S, { f: 'softsmile' }); const Wn = swimmer(S, 'tearful', BX - 4.4, BZ + 10.8, 180); allow(S, ['cleo79', 'winnie13']);
    return (t, d) => { E.update(t, cam); R.U(t, { x: BX - 4.4, z: BZ + 5.4, k: 0, pose: { ...talk(t), rFwd: 100, rUp: -4, lFwd: 20, lean: 22, nod: 14 } }); place(Wn, BX - 4.4, SWIM_Y + Math.sin(t * 2) * 0.05, BZ + 10.8, 180); Wn.pose(ps(TREAD(t, 0.4), { nod: -14 }));
      face(R.A, t, [[0, 'softsmile']]); face(Wn, t, [[0, 'tearful'], [d * 0.7, 'puppyeyes']]); const h = hw(R.A);
      C(cam, t / d, [BX - 3.0, 1.3, BZ + 14.4], [BX - 3.2, 1.4, BZ + 13.8], [h[0], h[1] - 0.6, h[2]], [h[0], h[1] - 0.5, h[2]], 32); }; },
  // 44 — I rowed. She kicked.   (also the hook)
  //   Blocking: the boat crosses the glittering sunset water toward Gull Rock, Cleo rowing, Winnie holding the stern and kicking up white water; gulls wheel over the rock.
  //   Camera: low wide from the side, trucking with them (lens 24).
  (S, cam) => { const E = COVE(S, cam); E.focus(0, -60); const X = crossing(S, E);
    return (t, d) => { const { x, z } = X.U(t, 0.36 + 0.2 * (t / Math.max(d, 1.5))); E.key(x - 2, 4.5, z + 9, 1.3, 0, 0xffd0b0); face(X.R.A, t, [[0, 'determined']]); face(X.Wn, t, [[0, 'determined']]);
      C(cam, t / d, [x - 6.4, 2.8, z + 16], [x - 5.2, 2.6, z + 13.4], [x + 2.6, 1.8, z - 22], [x + 2.6, 1.8, z - 24], 24); E.update(t, cam); }; },
  // 45 — We hit Gull Rock with ten seconds to spare.
  //   Blocking: the bow bumps the landing ledge with a jolt (camera shake); Winnie lets go and grabs the rock; cut: Cleo twisting round to look up at the top, the sun almost gone.
  //   Camera: wide from the side of the rock (lens 24) → close on Cleo (lens 34).
  (S, cam) => { const E = COVE(S, cam); E.focus(0, -86); const X = crossing(S, E); const sp = splash46(S, 26);
    return (t, d) => { const [i, p] = seg(t, d, [0.5]); E.update(t, cam); const u = hn([[0, 0.9], [d * 0.4, 1.0]], t); const { x, z } = X.U(t, u, { k: t < d * 0.4 ? 1 : 0.2 }); sp(t, d * 0.4, [x, B46.sea, z - 4.6], 1.2);
      face(X.R.A, t, [[0, 'determined'], [d * 0.42, 'stunned'], [d * 0.7, 'awe']]); X.R.A.pose(ps(idle(t), ROW(t, 0.2), t > d * 0.5 ? { turn: 70, nod: -18 } : {}));
      if (!i) { C(cam, p, [x - 5, 3.2, z + 14], [x - 4.4, 3.0, z + 12.6], [x + 1, 2.6, z - 8], [x + 1, 2.8, z - 8], 24); shake(cam, t, d * 0.4, 1.4); } else { const h = hw(X.R.A); C(cam, p, [h[0] - 2.2, h[1] - 0.2, h[2] + 6.0], [h[0] - 1.9, h[1] - 0.1, h[2] + 5.4], h, h, 34); } }; },
  // 46 — She climbed up and grabbed my hand,
  //   Blocking: young Winnie scrambles up onto the landing ledge, turns and reaches down; old Cleo, standing in the bow, reaches up — their hands lock.
  //   Camera: side two-shot at water level, the rock face behind (lens 28).
  (S, cam) => { const E = COVE(S, cam); E.focus(0, -86); const B = boat46(S); B.g.position.set(0, B46.sea - 0.45, LEDGE_Z + 5.2); B.oarPose(0.1, 0.1); const A = cleo(S, 'determined', [0, B46.sea - 0.45 + 1.0, LEDGE_Z + 3.1], 180, true);
    const Wn = win(S, 'determined', [0, LEDGE_Y, LEDGE_Z - 0.3], 0, true); Wn.root.scale.setScalar(0.88); Wn.s = 0.88; allow(S, ['cleo79', 'winnie13']);
    return (t, d) => { E.update(t, cam); B.g.position.y = B46.sea - 0.45 + Math.sin(t * 1.5) * 0.08; const up = sm(t, 0, d * 0.45); Wn.root.position.y = lerp(SWIM_Y + 0.5, LEDGE_Y, up); Wn.root.position.z = lerp(LEDGE_Z + 1.2, LEDGE_Z - 0.3, up);
      Wn.pose(ps(idle(t), up < 1 ? { rUp: 150 * (1 - up), lUp: 150 * (1 - up), rLeg: 60 * (1 - up) } : {}, hit([[d * 0.45, { rFwd: 0 }], [d * 0.7, { rFwd: 96, rUp: -6, lean: 20, nod: 10 }]], t))); A.pose(ps(idle(t), hit([[d * 0.3, {}], [d * 0.65, { lFwd: 110, lUp: 8, nod: -20 }]], t)));
      face(Wn, t, [[0, 'determined'], [d * 0.7, 'eager']]); face(A, t, [[0, 'determined'], [d * 0.75, 'relieved']]);
      C(cam, t / d, [11.6, 3.2, LEDGE_Z + 4.0], [10.8, 3.1, LEDGE_Z + 3.4], [0, 2.8, LEDGE_Z + 1.4], [0, 2.9, LEDGE_Z + 1.4], 26); }; },
  // 47 — and the sun went down.
  //   Blocking: the two of them on the ledge in silhouette, hands held, as the last sliver of sun slips into the sea — a gold flash, and the sparks swap them back.
  //   Camera: wide from the water toward the sun, slow push (lens 26) — the biggest shot of the episode.
  (S, cam) => { const E = COVE(S, cam); E.focus(0, -86); const A = cleo(S, 'relieved', [1.4, LEDGE_Y, LEDGE_Z + 0.2], 0, true); const Wn = win(S, 'eager', [-1.4, LEDGE_Y, LEDGE_Z + 0.2], 0, true); Wn.root.scale.setScalar(0.88); Wn.s = 0.88;
    const A2 = cleo(S, 'beam', [1.4, LEDGE_Y, LEDGE_Z + 0.2], 0, false); A2.root.scale.setScalar(0.88); A2.s = 0.88; const W2 = win(S, 'haha', [-1.4, LEDGE_Y, LEDGE_Z + 0.2], 0, false); A2.root.visible = W2.root.visible = false; const f1 = swapFx(S), f2 = swapFx(S);
    allow(S, ['cleo79', 'winnie13'], ['cleo', 'winnie'], ['cleo', 'cleo79'], ['winnie', 'winnie13'], ['cleo', 'winnie13'], ['winnie', 'cleo79']);
    return (t, d) => { E.update(t, cam); const t0 = d * 0.62; f1(t, t0, [1.4, LEDGE_Y, LEDGE_Z + 0.2], A, A2, 1.3); f2(t, t0 + 0.04, [-1.4, LEDGE_Y, LEDGE_Z + 0.2], Wn, W2, 1.3);
      const hp = { lUp: -14, lFwd: 20 }, hp2 = { rUp: -14, rFwd: 20 }; A.pose(ps(idle(t), hp)); A2.pose(ps(idle(t), hp, hit([[t0, {}], [t0 + 0.3, { rUp: 150, bob: 0.2 }]], t))); Wn.pose(ps(idle(t), hp2)); W2.pose(ps(idle(t), hp2, hit([[t0, {}], [t0 + 0.35, { lUp: 140, bob: 0.1 }]], t)));
      C(cam, t / d, [-6, 2.6, LEDGE_Z + 22], [-5, 2.6, LEDGE_Z + 18], [0, 3.6, LEDGE_Z], [0, 3.8, LEDGE_Z], 26); if (t > t0) shake(cam, t, t0, 0.8); }; },
  // 48 — I was thirteen. She was seventy-nine, soaking wet, laughing.
  //   Blocking: dusk on the ledge: Cleo, thirteen again, laughing; Grandma Winnie, seventy-nine again, drenched, ringlets gone back to her white perm, laughing so hard she bends over; they hug.
  //   Camera: medium two-shot from the boat side (lens 26) → close on Winnie's laughing face (lens 34).
  (S, cam) => { const E = COVE(S, cam, { time: 'dusk' }); E.focus(0, -86); const A = cleo(S, 'laugh', [1.8, LEDGE_Y, LEDGE_Z + 0.3], -30); const Wn = win(S, 'haha', [-1.8, LEDGE_Y, LEDGE_Z + 0.3], 30); allow(S, ['cleo', 'winnie']); E.key(0, 4, LEDGE_Z + 6, 1.2, 0, 0xffd0b0);
    return (t, d) => { const [i, p] = seg(t, d, [0.5]); E.update(t, cam); const hug = sm(t, d * 0.55, d * 0.8); place(A, lerp(1.8, 1.2, hug), LEDGE_Y, LEDGE_Z + 0.3, -30); place(Wn, lerp(-1.8, -1.2, hug), LEDGE_Y, LEDGE_Z + 0.3, 30);
      Wn.pose(ps(idle(t), { lean: 18 * (1 - hug) + Math.sin(t * 14) * 3, bob: Math.abs(Math.sin(t * 12)) * 0.05 }, hug > 0.01 ? { rFwd: 80 * hug, rUp: -30 * hug } : { rFwd: 40, lFwd: 40 })); A.pose(ps(idle(t), { bob: Math.abs(Math.sin(t * 11)) * 0.05 }, hug > 0.01 ? { lFwd: 80 * hug, lUp: -30 * hug } : {}));
      face(Wn, t, [[0, 'haha'], [d * 0.6, 'beam']]); face(A, t, [[0, 'laugh'], [d * 0.6, 'beam']]);
      if (!i) C(cam, p, [2.4, 3.4, LEDGE_Z + 11.6], [2.0, 3.4, LEDGE_Z + 10.4], [0, 3.6, LEDGE_Z], [0, 3.6, LEDGE_Z], 26); else faceCam(cam, p, hd(Wn), 30, { dist: 6.4, lens: 34, side: -0.6 }); }; },
  // 49 — "We made it."
  //   Blocking: Grandma, cheek to Cleo's head, whispers it.
  //   Camera: close (lens 36). (half a second)
  (S, cam) => { const E = COVE(S, cam, { time: 'dusk' }); E.focus(0, -86); const A = cleo(S, 'beam', [1.2, LEDGE_Y, LEDGE_Z + 0.3], -30); const Wn = win(S, 'tearful', [-1.2, LEDGE_Y, LEDGE_Z + 0.3], 30); allow(S, ['cleo', 'winnie']); E.key(0, 4, LEDGE_Z + 6, 1.2, 0, 0xffd0b0);
    return (t, d) => { E.update(t, cam); Wn.pose(ps(idle(t), talk(t, 0.6), { rFwd: 80, rUp: -30, tilt: -8 })); A.pose(ps(idle(t), { lFwd: 80, lUp: -30 })); faceCam(cam, t / d, hd(Wn), 30, { dist: 6.0, lens: 36, side: -0.4 }); }; },
  // 50 — Now I visit every Sunday.
  //   Blocking: Sunday, Grandma's kitchen in clear daylight: Cleo comes in through the door side with a bunch of sea-pinks and kisses Grandma's cheek; Grandma beams.
  //   Camera: medium wide from the front (lens 24).
  (S, cam) => { const E = KIT(S, cam, { time: 'day' }); E.cake.visible = false; const Wn = win(S, 'happy', [3.4, 0, -0.5], -90); sitOn(Wn, K46.seat); const A = cleo(S, 'happy', [6, 0, 5], -120); const fl = new THREE.Group(); S.add(fl);
    for (let i = 0; i < 7; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 6), new THREE.MeshStandardMaterial({ color: 0xf28ab8 })); b.position.set(Math.cos(i) * 0.25, 0.4 + (i % 3) * 0.12, Math.sin(i) * 0.25); fl.add(b); } const st = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.9, 5), new THREE.MeshStandardMaterial({ color: 0x4a8a3a })); fl.add(st); allow(S, ['cleo', 'winnie']);
    return (t, d) => { E.update(t); const k = sm(t, 0, d * 0.7); place(A, lerp(6, 4.6, k), 0, lerp(5, 1.8, k), lerp(-120, -150, k)); A.pose(ps(k < 0.99 ? walk(t, 0.8, 22) : idle(t), { rFwd: 70, rUp: -10, lean: 10 * sm(t, d * 0.7, d) })); hold(fl, A, 'R', -0.2);
      Wn.pose(ps(idle(t), SIT, look(lookAt(Wn, hd(A)), 0.7))); face(Wn, t, [[0, 'happy'], [d * 0.6, 'beam']]); C(cam, t / d, [0.6, 5.4, 11.6], [0.8, 5.3, 10.6], [2.6, 3.6, 0.6], [3.0, 3.6, 0.6], 24); }; },
  // 51 — And she tells the story.
  //   Blocking: Grandma, arms wide, mid-story. (under a second)
  //   Camera: close 3/4 (lens 32).
  (S, cam) => { const E = KIT(S, cam, { time: 'day' }); E.cake.visible = false; const Wn = win(S, 'eager', [3.4, 0, -0.5], -90); sitOn(Wn, K46.seat);
    return (t, d) => { E.update(t); Wn.pose(ps(idle(t), SIT, talk(t, 1.2), { rUp: 70 + Math.sin(t * 6) * 10, lUp: 70, rFwd: 30, lFwd: 30 })); faceCam(cam, t / d, hd(Wn), -90, { dist: 6.6, lens: 32, side: -0.8 }); }; },
  // 52 — The summer she swam to Gull Rock, with her granddaughter rowing beside her.
  //   Blocking: the story, as she tells it now: the sunset crossing in a warm faded glow — boat and swimmer side by side, the rock ahead. Cut: Cleo at the table, chin in her hands, smiling, listening.
  //   Camera: wide trucking shot (lens 24, flashback grade) → close on Cleo (lens 34).
  (S, cam) => { const [s0] = [0]; const dd = { v: 4.3 }; const E = COVE(S, cam); E.focus(0, -60); S.userData.look = 'flash'; S.userData.comp = 1.4; const X = crossing(S, E);
    return (t, d) => { const [i, p] = seg(t, d, [0.5]); E.update(t, cam); const { x, z } = X.U(t, 0.45 + 0.25 * t / d); face(X.R.A, t, [[0, 'determined'], [d * 0.6, 'softsmile']]); face(X.Wn, t, [[0, 'determined'], [d * 0.6, 'happy']]);
      if (!i) C(cam, p, [x - 16, 3.0, z + 4], [x - 15, 3.2, z - 1], [x, 1.2, z + 2], [x, 1.4, z - 3], 24); else C(cam, p, [x + 3.2, 1.6, z + 12.6], [x + 2.6, 1.7, z + 11.2], [x, 1.6, z + 3.2], [x, 1.6, z + 3], 30); }; },
  // 53 — Grandma hung the new photo next to the old one.
  //   Blocking: Grandma stands at the photo wall and presses the new frame (the two of them on the rock at sunset) onto its nail beside the old sepia one, straightening it with one finger.
  //   Camera: medium from behind her shoulder, the two frames in view (lens 28).
  (S, cam) => { const E = KIT(S, cam, { time: 'day' }); E.cake.visible = false; E.newPhoto(false); const Wn = win(S, 'softsmile', [-5.5, 0, 0.6], -100); const P = photo46(S, 'new'); const [x, y, z] = K46.photo2;
    return (t, d) => { E.update(t); const k = sm(t, 0.1, d * 0.55); P.position.set(lerp(x + 1.2, x + 0.02, k), lerp(y - 1.2, y, k), z); P.rotation.set(0, Math.PI / 2, lerp(0.2, 0, sm(t, d * 0.6, d * 0.85)) * (t > d * 0.55 ? 1 : 1));
      Wn.pose(ps(idle(t), { rFwd: 100 + 20 * k, rUp: 10, lFwd: 100 + 16 * k, lUp: 20, nod: -10 })); face(Wn, t, [[0, 'softsmile'], [d * 0.7, 'happy']]);
      C(cam, t / d, [-0.6, 5.6, -6.2], [-1.0, 5.6, -5.6], [-6.6, 5.0, -0.6], [-6.6, 5.0, -0.8], 26); }; },
  // 54 — I've heard it forty-one times.
  //   Blocking: the two photos side by side — the sepia girl pointing at the rock, and the two of them on top of it at sunset.
  //   Camera: insert, slow lateral slide from the old one to the new one (lens 34).
  (S, cam) => { const E = KIT(S, cam, { time: 'day' }); E.cake.visible = false; E.newPhoto(true); S.userData.creep = 0; const [x, y, z] = K46.photo; const z2 = K46.photo2[2];
    return (t, d) => { E.update(t); C(cam, t / d, [x + 5.4, y + 0.1, z + 0.6], [x + 5.2, y + 0.1, z2 - 0.4], [x, y, z + 0.4], [x, y, z2 - 0.4], 34); }; },
  // 55 — And it gets better every time.
  //   Blocking: Cleo and Grandma at the table, both laughing at the punchline; the camera pulls back and up until the big window fills the frame — Gull Rock out in the bay.
  //   Camera: pull-back crane (lens 26 → 22), ending on the window.
  (S, cam) => { const E = KIT(S, cam, { time: 'day' }); E.cake.visible = false; E.newPhoto(true); S.userData.creep = -1; const A = cleo(S, 'laugh', [-3.4, 0, -0.5], 90); sitOn(A, K46.seat); const Wn = win(S, 'haha', [3.4, 0, -0.5], -90); sitOn(Wn, K46.seat);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), SIT, { rFwd: 60, lFwd: 60, rUp: -20, lUp: -20, lean: Math.sin(t * 12) * 3, nod: -6 })); Wn.pose(ps(idle(t), SIT, talk(t), { rUp: 60, rFwd: 40, lean: Math.sin(t * 11) * 4 })); face(A, t, [[0, 'laugh'], [d * 0.5, 'beam']]); face(Wn, t, [[0, 'haha'], [d * 0.5, 'beam']]);
      C(cam, t / d, [0.3, 5.0, 7.4], [0.2, 6.4, 12.6], [0, 3.8, -1.0], [0, 4.8, -7.0], 26); }; },
];
