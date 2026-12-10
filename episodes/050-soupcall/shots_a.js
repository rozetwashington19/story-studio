// Episode 050 (Don't Eat the Soup) — lines 2–27: the rule, Betty, Coach Dale, Gil's call, twenty years without soup, the festival, the guard, noon.
import * as THREE from 'three';
import { idle, walk, run, D, camPath as C, seg, hit, talk, lookAt, anticipate, sitOn, SIT, POSES, C50, D50, hold50, painting50, bowl50, spoon50, cup50, ball50, sandwich50, bin50, can50, label50 } from '../../engine/kit.js';
import { gil, marge, mk, townie, ps, ramp, sm, lerp, lerp3, place, faceCam, hd, hw, hn, sml, shake, rumble, look, face, V, CROUCH,
  TOWNW, DIN, YACHT, FIELD, POTZ, GIL, GIL19, GIL_BOMB, MAYOR, BETTY, BETTY_RICH, DALE, MOM, LOU } from './common.js';
import { drops, flashFx, steamFx, crowd } from './fx.js';

const CX = C50.caller[0], CZ = C50.caller[2];
// the handset: in the caller's LEFT hand (the phone hangs on their left), or back on its cradle
//   HS(E, A, true) = at the ear (parented to the head, left arm straight up beside it: pose PH); HS(E, A, 'hand') = in the left hand (arm out in front); false = cradle
export const HS = (E, A, on) => { const h = E.handset; if (on === 'hand') { if (h.parent !== A.armL) hold50(A, 'L', h, [0, -1.55, 0.2], [Math.PI / 2, 0, 0]); } else if (on) { if (h.parent !== A.headMesh) { A.headMesh.add(h); h.position.set(0.9, -0.08, 0.22); h.rotation.set(0, -Math.PI / 2, 0.12); h.scale.setScalar(0.9); } } else if (h.parent !== E.booth) { E.booth.add(h); h.scale.setScalar(1); E.handsetHome(); } if (on === 'hand') h.scale.setScalar(1); };
export const PH = { lFwd: 166, lUp: -2 };                     // handset at the ear
const mesh = (g, m) => { const o = new THREE.Mesh(g, m); o.castShadow = true; o.receiveShadow = true; return o; };
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.7, ...o });

export const SHOTS_A = [
  // 2 — In this town, your future self calls you. Once.
  //   Blocking: the square at golden hour. The red booth is RINGING (yellow marks pulse over the roof, handset rattling) from frame 0; a teenager sprints in from the right
  //   toward it; two passers-by on the left stop and turn. Town hall + clouds behind, the SOUP FESTIVAL poster on the notice board (plant #1).
  //   Camera: low wide from front-left, slow push-in, lots of sky (lens 22).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden' }); const R = townie(S, 3, [15, 0, 12], -126, 'eager'); const B1 = townie(S, 0, [-10.5, 0, -2], 70, 'happy'), B2 = townie(S, 6, [-13, 0, 4.5], 80, 'happy');
    return (t, d) => { E.update(t, cam); E.ring(t, 1); const k = sm(t, 0, d * 0.95); place(R, lerp(15, 4.6, k), 0, lerp(12, 4.2, k)); R.pose(ps(run(t, 1.7, 46), { lFwd: 40 * k }));
      B1.pose(ps(idle(t), look(lookAt(B1, [0, 6, 0]), 1), hit([[0.3, { rFwd: 0 }], [0.7, { rFwd: 85 }]], t))); B2.pose(ps(idle(t + 1), look(lookAt(B2, [0, 6, 0]), 1))); face(B1, t, [[0, 'happy'], [0.5, 'ooh']]); face(B2, t, [[0, 'happy'], [0.8, 'eager']]);
      C(cam, t / d, [-9.5, 1.9, 31], [-8, 2.3, 26], [1.2, 6.4, 0], [1, 6.2, 0], 22); }; },
  // 3 — Ten seconds, on the red phone in the square.
  //   Blocking: (a) hero low angle up at the booth roof — TELEPHONE sign, ring marks, sky; the teenager slides in and grabs the handset with the left hand (0.55).
  //   (b) close 3/4 on her listening: eager → stunned → beam. Camera: (a) low, tilting up (lens 24); (b) push-in close-up (lens 36).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden' }); const R = townie(S, 3, [CX, 0, CZ], 0, 'eager');
    return (t, d) => { E.update(t, cam); const [i, p] = seg(t, d, [0.46]); const t0 = d * 0.25; const got = i === 1 || t > t0; E.ring(t, got ? 0 : 1); HS(E, R, got);
      if (i === 0) { const k = sm(t, 0, t0); place(R, lerp(4.4, CX, k), 0, lerp(4, CZ, k), lerp(-126, 0, k)); R.pose(ps(k < 1 ? run(t, 1.5, 40) : idle(t), got ? PH : { lFwd: 90 * k, bodyTurn: 20 * k })); C(cam, p, [3.6, 1.5, 9.5], [3.0, 1.8, 8.4], [0.3, 7.6, 0], [0.2, 7.2, 0], 22); }
      else { place(R, CX, 0, CZ, 0); R.pose(ps(idle(t), PH, { tilt: 5 })); face(R, t, [[0, 'eager'], [d * 0.6, 'stunned'], [d * 0.85, 'beam']]); faceCam(cam, p, hd(R), 0, { dist: 6.2, lens: 36, side: -1.2, look: -0.2 }); } }; },
  // 4 — Betty's call said, "Buy the ugly painting."
  //   Blocking: (a) Betty in the booth, handset to her ear, stunned. (b) the yard sale: she hoists a hideous cat painting over her head in triumph, the seller behind his table
  //   raises an eyebrow. Camera: (a) close-up push (lens 34); (b) low medium from the front, push-in (lens 26).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden' }); const B = mk(S, BETTY, 'betty', 'happy', [CX, 0, CZ], 0); const P = painting50(S); const Sl = townie(S, 7, [17.8, 0, 7.9], -20, 'eyebrow');
    return (t, d) => { E.update(t, cam); const [i, p] = seg(t, d, [0.44]); HS(E, B, i === 0); P.visible = i === 1;
      if (i === 0) { place(B, CX, 0, CZ, 0); B.pose(ps(idle(t), PH, { tilt: 4 })); face(B, t, [[0, 'happy'], [d * 0.15, 'stunned']]); faceCam(cam, p, hd(B), 0, { dist: 6.4, lens: 34, side: -1.1, look: -0.2 }); }
      else { const u = t - d * 0.44; place(B, 12.6, 0, 13.4, 8); B.pose(ps(idle(t), hit([[0, { rUp: 60, lUp: 60 }], [0.3, { rUp: 152, lUp: 152, bob: 0.3 }], [0.55, { rUp: 148, lUp: 148, bob: 0 }]], u))); face(B, t, [[0, 'cheese']]); const h = hw(B); P.position.set(h[0], h[1] + 3.1 + Math.sin(t * 9) * 0.05, h[2] + 0.1); P.rotation.set(0, 8 * D, Math.sin(t * 5) * 0.05);
        Sl.pose(ps(idle(t), look(lookAt(Sl, hd(B)), 0.8), { rUp: 30, lUp: 30, rFwd: 20, lFwd: 20 })); C(cam, p, [10.4, 4.6, 29], [10.8, 4.8, 26.4], [13, 6.3, 13], [13, 6.4, 13], 26); } }; },
  // 5 — It sold for four million.
  //   Blocking: Betty on her yacht at golden hour in sunglasses, toasting the camera with a lemonade; the ugly painting hangs on the cabin wall behind her; flag, gulls.
  //   Camera: medium from the deck, push-in, low sun behind the cabin (lens 28).
  (S, cam) => { const E = YACHT(S, cam); const B = mk(S, BETTY_RICH, 'betty', 'chill', [1.6, 0, 2.5], -12); const cp = cup50(S); hold50(B, 'R', cp, [0, -1.6, 0.3], [Math.PI / 2, 0, 0]);
    return (t, d) => { E.update(t); B.pose(ps(idle(t), hit([[0, { rFwd: 60, lUp: 28 }], [d * 0.45, { rFwd: 112, rUp: 20, lUp: 30, tilt: -6 }], [d * 0.7, { rFwd: 104, rUp: 20, lUp: 30, tilt: -6 }]], t))); face(B, t, [[0, 'chill'], [d * 0.5, 'cheese']]);
      C(cam, t / d, [4.4, 4.2, 14], [3.6, 4.4, 11.4], [0.2, 4.5, 0], [0.3, 4.6, 0], 28); }; },
  // 6 — Coach Dale's just said, "Duck."
  //   Blocking: the football pitch. Coach Dale stands hands on hips; at 0.4 he drops into a crouch, hands on his cap — a football screams through where his head was.
  //   Camera: low medium from the front (lens 26), tiny push.
  (S, cam) => { const E = FIELD(S, cam); const A = mk(S, DALE, 'dale', 'happy', [0, 0, 0], 0); const b = ball50(S);
    return (t, d) => { const t0 = d * 0.38; A.pose(ps(idle(t), anticipate(t, t0), hit([[0, POSES.hips], [t0, POSES.hips], [t0 + 0.22, { ...CROUCH, rUp: 40, lUp: 40, rFwd: 120, lFwd: 120 }]], t))); face(A, t, [[0, 'happy'], [d * 0.2, 'gasp'], [t0 + 0.15, 'wince']]);
      const u = ramp(t, t0 + 0.05, d * 1.05); b.position.set(lerp(-9, 9, u), lerp(4.6, 9.4, u), lerp(11, -15.5, u)); b.rotation.set(t * 20, t * 12, 0); b.visible = t > t0;
      C(cam, t / d, [-2.4, 2.4, 11.4], [-2, 2.6, 10], [0, 3.8, 0], [0, 3.4, 0], 26); }; },
  // 7 — Good call.
  //   Blocking: the ball smashes the scoreboard behind him (shards fly, the board tilts); Dale, still crouched, looks back at it, then gives the camera a thumbs-up.
  //   Camera: low wide, Dale lower-left, scoreboard upper-right (lens 22).
  (S, cam) => { const E = FIELD(S, cam); const A = mk(S, DALE, 'dale', 'wince', [-1, 0, 2], 10);
    return (t, d) => { E.board(Math.max(0, t - 0.08) * 1.1); A.pose(ps(idle(t), CROUCH, hit([[0, { turn: 60, rFwd: 110, lFwd: 110 }], [d * 0.45, { turn: 60, rFwd: 20, lFwd: 20 }], [d * 0.7, { turn: -8, rFwd: 92, rUp: 10 }]], t))); face(A, t, [[0, 'wince'], [d * 0.3, 'whoa'], [d * 0.65, 'smug']]);
      C(cam, t / d, [-5.6, 2, 13], [-5, 2.2, 11.8], [2.4, 5.6, -6], [2.2, 5.4, -6], 22); shake(cam, t, 0.1, 0.8, 0.5); }; },
  // 8 — I'm Gil. I was nineteen when mine rang.
  //   Blocking: memory grade. Nineteen-year-old Gil (green hoodie) strolls toward camera across the square; the booth behind him starts ringing — he stops mid-step
  //   and looks back over his shoulder, then at us: "me?". Camera: medium, backing off slightly then push (lens 30); booth with ring marks over his shoulder.
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden' }); S.userData.look = 'flash'; const A = gil(S, 'happy', [-5, 0, 5], 0, GIL19);
    return (t, d) => { E.update(t, cam); E.key(-7, 5.4, 12, 0.9); const t0 = d * 0.4; E.ring(t, t > t0 * 0.6 ? 1 : 0); const k = sm(t, 0, t0); place(A, -5, 0, lerp(4.4, 7.6, k));
      A.pose(ps(k < 1 ? walk(t, 0.9, 30) : idle(t), hit([[t0, { turn: 0, bodyTurn: 0 }], [t0 + 0.3, { turn: 68, bodyTurn: 30 }], [d * 0.78, { turn: 68, bodyTurn: 30 }], [d * 0.95, { turn: 0, bodyTurn: 8, rFwd: 70, rUp: -30 }]], t))); face(A, t, [[0, 'happy'], [t0 + 0.1, 'eyebrow'], [d * 0.85, 'ooh']]);
      C(cam, t / d, [-7.4, 4.3, 17.6], [-7, 4.5, 16], [-4.4, 4.7, 7], [-4.4, 4.7, 7.6], 30); }; },
  // 9 — My future self screamed, "Don't eat the soup!"
  //   Blocking: young Gil in the booth, handset at his ear, eager; at 0.25 the voice blasts — he jerks the handset away at arm's length, hair-raised stunned.
  //   (b) close-up: the handset shaking in his fist, him staring at it, appalled. Camera: (a) medium 3/4 (lens 30) with a shake on the scream; (b) close (lens 38).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden' }); S.userData.look = 'flash'; const A = gil(S, 'eager', [CX, 0, CZ], 0, GIL19);
    return (t, d) => { E.update(t, cam); E.key(-2.5, 5.4, 5, 0.8); const [i, p] = seg(t, d, [0.42]); const t0 = d * 0.2; HS(E, A, t > t0 ? 'hand' : true);
      A.pose(ps(idle(t), hit([[0, PH], [t0, PH], [t0 + 0.18, { lFwd: 96, lUp: 46, lean: -8, tilt: -10, turn: -16 }]], t), t > t0 ? { lUp: Math.sin(t * 40) * 4 } : {})); face(A, t, [[0, 'eager'], [t0, 'stunned'], [d * 0.7, 'appalled']]);
      if (i === 0) { C(cam, p, [-3.4, 4.5, 11.4], [-2.8, 4.6, 9.8], [-0.1, 4.8, 0], [0, 4.8, 0], 30); shake(cam, t, t0, 0.7, 0.5); } else faceCam(cam, p, hd(A), 0, { dist: 5.9, lens: 38, side: 1.3, look: -0.15 }); }; },
  // 10 — I heard splashing. And a woman laughing.
  //   Blocking: he presses the handset back to his ear, squinting: suspicious → one eyebrow up. Soup-orange drops spit out of the earpiece (the splashing).
  //   Camera: close-up from his other side, slow push (lens 36).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden' }); S.userData.look = 'flash'; const A = gil(S, 'suspicious', [CX, 0, CZ], 0, GIL19); const dr = drops(S, 7, 0xe2531c, 0.1), dr2 = drops(S, 6, 0xe2531c, 0.09, 5);
    return (t, d) => { E.update(t, cam); E.key(-2.5, 5.4, 5, 0.8); HS(E, A, true); A.pose(ps(idle(t), PH, { tilt: 8, turn: 10, lean: 3 }, hit([[d * 0.45, { nod: 0 }], [d * 0.6, { nod: -6, tilt: 4 }]], t))); face(A, t, [[0, 'suspicious'], [d * 0.5, 'eyebrow']]);
      const h = hw(A); dr(t, [h[0] + 1.0, h[1] + 0.5, h[2] + 0.4], 0.25, { speed: 2.2, g: 9, life: 0.7 }); dr2(t, [h[0] + 1.0, h[1] + 0.5, h[2] + 0.4], 0.9, { speed: 2.4, g: 9, life: 0.7 });
      faceCam(cam, t / d, hd(A), 0, { dist: 6.2, lens: 36, side: -1.2, look: -0.15, push: 0.9 }); }; },
  // 11 — Then, click.
  //   Blocking: he holds the dead handset out and stares at it, blank. The booth alone in the big square, its long golden-hour shadow stretching across the cobbles.
  //   Camera: high wide, slow pull-back (lens 24).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden', sun: [-300, 60, 40] }); S.userData.look = 'flash'; S.userData.creep = -1; const A = gil(S, 'blank', [CX, 0, CZ], 0, GIL19);
    return (t, d) => { E.update(t, cam); HS(E, A, t > 0.15 ? 'hand' : true); A.pose(ps(idle(t), hit([[0, PH], [0.3, { lFwd: 82, lUp: 14, nod: 12, turn: 22 }]], t))); C(cam, t / d, [12, 11, 17], [15, 14.5, 21], [0, 3.6, 0], [0, 3, 0], 24); }; },
  // 12 — Which soup? He didn't say.
  //   Blocking: outside Marge's diner. Camera starts on the sandwich board — SOUP OF THE DAY: SOUP — and tilts up to young Gil behind it, scratching his head.
  //   Camera: low, rising rack from the sign to his face (lens 30).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden' }); S.userData.look = 'flash'; const A = gil(S, 'confused', [-17.2, 0, 4.6], 8, GIL19); const sb = sandwich50(S); sb.position.set(-20.6, 0, 7.4); sb.rotation.y = 24 * D;
    return (t, d) => { E.update(t, cam); A.pose(ps(idle(t), { rUp: 118, rFwd: 38 + Math.sin(t * 11) * 9, tilt: 9, nod: 8 }, look(lookAt(A, [-20.6, 2.4, 7.4]), 0.6))); face(A, t, [[0, 'confused'], [d * 0.6, 'worried']]);
      const k = sm(t, d * 0.15, d * 0.8); E.key(-19, 5.4, 9, 0.8); C(cam, k, [-21, 2.4, 18.5], [-19.4, 4.4, 14.4], [-20.5, 2.5, 7.4], [-17.4, 4.5, 4.6], 30); }; },
  // 13 — So I quit soup. All of it.
  //   Blocking: young Gil tips a whole crate of SOUP cans into a bin in the square — cans tumble in one after another; determined face. Booth behind.
  //   Camera: low medium, push-in (lens 28).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden' }); S.userData.look = 'flash'; const A = gil(S, 'determined', [9.2, 0, 12], -28, GIL19); const bn = bin50(S); bn.position.set(6.2, 0, 13.8); const crate = mesh(new THREE.BoxGeometry(2.2, 1.3, 1.6), M(0xb08a5a)); S.add(crate);
    const cans = Array.from({ length: 8 }, () => can50(S));
    return (t, d) => { E.update(t, cam); A.pose(ps(idle(t), { rFwd: 78, lFwd: 78, rUp: -8, lUp: -8, lean: 10 + Math.sin(t * 7) * 2, nod: 8 })); crate.position.set(7.6, 3.3, 13.3); crate.rotation.set(0.2, -28 * D, 0.75 + Math.sin(t * 7) * 0.06);
      cans.forEach((c, i) => { const u = ((t * 1.5 + i / 8) % 1); c.position.set(lerp(7.1, 6.3, u), 3.5 - 2.4 * u * u, 13.6 + (i % 3 - 1) * 0.25); c.rotation.set(u * 9 + i, 0, u * 7); c.visible = u < 0.82; });
      C(cam, t / d, [3.2, 5, 23.5], [4, 5, 21.2], [7.8, 3.6, 13], [7.8, 3.7, 13], 28); }; },
  // 14 — Twenty years. Not one spoonful.
  //   Blocking: same spot, same pose — "no thanks" palm out, head turned away from a spoon — as nineteen-year-old Gil; white flash at 0.5; now he's thirty-nine, mustache,
  //   plaid shirt, same pose, older trees of bunting behind. Camera: close-up, slow push (lens 36).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden' }); const Y = gil(S, 'stern', [-6, 0, 7], 0, GIL19); const O = mk(S, GIL, 'gilold', 'stern', [-6, 0, 7], 0); O.root.visible = false; const fl = flashFx(S); const sp = spoon50(); S.add(sp);
    return (t, d) => { E.update(t, cam); const old = t > d * 0.5; Y.root.visible = !old; O.root.visible = old; S.userData.look = old ? undefined : 'flash'; const P = ps(idle(t), { lFwd: 86, lUp: -14, turn: -34, tilt: -5, lean: -4 }); Y.pose(P); O.pose(P);
      sp.position.set(-3.2 + Math.sin(t * 3) * 0.12, 4.1, 8.3); sp.rotation.set(0, 0, 1.35); faceCam(cam, t / d, [-6, 4.64, 7], 0, { dist: 6.6, lens: 36, side: 0.9, look: -0.2, push: 0.9 }); fl(cam, Math.max(0, 1 - Math.abs(t - d * 0.5) / 0.05)); }; },
  // 15 — I skipped Mom's chowder. She still brings it up.
  //   Blocking: the diner booth. Gil sits (arms folded, leaning away); Mom stands at the table end holding a big pot of chowder out to him, then wags a finger.
  //   (b) close on Mom: scold → puppy eyes. Camera: (a) two-shot from the front (lens 22); (b) 3/4 close-up (lens 34).
  (S, cam) => { const E = DIN(S, cam); const A = gil(S, 'nervous', [-3, 0, -4.4], 0); sitOn(A, D50.seat); const Mo = mk(S, MOM, 'mom', 'scold', [2.2, 0, -1.8], -42); const pot = mesh(new THREE.CylinderGeometry(0.9, 0.8, 1.1, 18), M(0x4a7ab8, { roughness: 0.4 })); S.add(pot); const st = steamFx(S, 4);
    return (t, d) => { E.update(t); const [i, p] = seg(t, d, [0.5]); A.pose(ps(idle(t), SIT, { rFwd: 42, lFwd: 42, rUp: -22, lUp: -22, lean: -6, turn: i ? -30 : 26, tilt: 5 })); face(A, t, [[0, 'nervous'], [d * 0.5, 'wince']]);
      Mo.pose(ps(idle(t), talk(t, 0.7), i === 0 ? { rFwd: 74, lFwd: 74, rUp: -10, lUp: -10 } : { lFwd: 70, lUp: -10, rFwd: 96 + Math.sin(t * 12) * 12, rUp: 12 })); face(Mo, t, [[0, 'scold'], [d * 0.78, 'puppyeyes']]);
      const hp = hw(Mo); pot.position.set(i === 0 ? 0.9 : 1.1, i === 0 ? 3.3 : 2.7, i === 0 ? -1.0 : -0.9); st(t, [pot.position.x, 4, pot.position.z], 1, { rise: 1.4, size: 0.6 }); void hp;
      if (i === 0) C(cam, p, [-0.3, 4.5, 11.2], [-0.5, 4.4, 10.2], [-0.5, 3.7, -3], [-0.5, 3.7, -3], 22); else faceCam(cam, p, hd(Mo), -42, { dist: 6.2, lens: 34, side: -0.4, look: -0.25 }); }; },
  // 16 — Marge runs the diner. Every day, she offers me soup.
  //   Blocking: (a) Marge comes from the counter carrying a steaming bowl in both hands, hopeful smile (walks 4 studs). (b) two-shot: she sets the bowl in front of Gil
  //   with a little flourish; he leans back and eyes it. Camera: (a) medium tracking with her (lens 28); (b) two-shot, slow push (lens 22).
  (S, cam) => { const E = DIN(S, cam); const A = gil(S, 'flat', [-3, 0, -4.4], 0); sitOn(A, D50.seat); const Mg = marge(S, 'happy', [6, 0, -2.4], -70); const bw = bowl50(S); const st = steamFx(S, 4);
    return (t, d) => { E.update(t); const [i, p] = seg(t, d, [0.42]); const k = sm(t, 0, d * 0.42); place(Mg, lerp(6.4, 2.2, k), 0, lerp(-2.6, -1.8, k), lerp(-80, -42, k)); const u = t - d * 0.42; const set = sm(u, 0.25, 0.6);
      Mg.pose(ps(i === 0 && k < 1 ? walk(t, 0.8, 22) : idle(t), { rFwd: 70 + 18 * set, lFwd: 70 + 18 * set, rUp: -12, lUp: -12, lean: 12 * set, rLeg: 0, lLeg: 0 })); if (i === 0) Mg.pose(ps(walk(t, 0.8, 22), { rFwd: 70, lFwd: 70, rUp: -12, lUp: -12 }));
      const hp = [Mg.root.position.x - 1.5, 3.2, Mg.root.position.z + 1.1]; const tb = [-2.6, 3.06, -1.9]; const bp = i === 0 ? hp : lerp3([0.9, 3.3, -0.9], tb, set); bw.position.set(...bp); st(t, [bp[0], bp[1] + 0.4, bp[2]], 1, { rise: 1.3, size: 0.5 });
      A.pose(ps(idle(t), SIT, { rFwd: 30, lFwd: 30, lean: -8 * set, turn: 20, nod: 12 * set })); face(A, t, [[0, 'flat'], [d * 0.42 + 0.5, 'suspicious']]); face(Mg, t, [[0, 'happy'], [d * 0.42 + 0.55, 'cheerful']]);
      if (i === 0) { const h = hd(Mg); C(cam, p, [h[0] - 3.6, 4.5, 8.4], [h[0] - 3.4, 4.5, 7.8], [h[0] - 0.4, 4.1, h[2]], [h[0] - 0.4, 4.1, h[2]], 28); } else C(cam, p, [-0.3, 4.5, 11.2], [-0.5, 4.3, 9.8], [-0.5, 3.7, -3], [-0.5, 3.7, -3], 22); }; },
  // 17 — Every day, I say no.
  //   Blocking: (a) low over the table: Gil's one finger slides the bowl away, stern. (b) close on Marge: the smile drops — cheerful → frown, shoulders sink.
  //   Camera: (a) low close past the bowl to his face (lens 30); (b) 3/4 close-up, slow push (lens 34).
  (S, cam) => { const E = DIN(S, cam); const A = gil(S, 'stern', [-3, 0, -4.4], 0); sitOn(A, D50.seat); const Mg = marge(S, 'cheerful', [2.2, 0, -1.8], -42); const bw = bowl50(S); const st = steamFx(S, 4);
    return (t, d) => { E.update(t); const [i, p] = seg(t, d, [0.5]); const k = sm(t, 0.15, d * 0.45); bw.position.set(lerp(-2.6, -1.3, k), 3.06, lerp(-1.9, -1.5, k)); st(t, [bw.position.x, 3.5, bw.position.z], 1, { rise: 0.9, size: 0.3 });
      A.pose(ps(idle(t), SIT, { rFwd: 62 + 22 * k, rUp: -14 + 20 * k, lFwd: 30, turn: 12, nod: 6 })); face(A, t, [[0, 'stern']]);
      Mg.pose(ps(idle(t), hit([[d * 0.55, { rFwd: 60, lFwd: 60, rUp: -12, lUp: -12, nod: 0, bob: 0 }], [d * 0.75, { rFwd: 16, lFwd: 16, rUp: 4, lUp: 4, nod: 14, bob: -0.12, tilt: 5 }]], t))); face(Mg, t, [[0, 'cheerful'], [d * 0.62, 'frown']]);
      if (i === 0) C(cam, p, [-0.6, 4.9, 3.4], [-1, 4.9, 2.6], [-2.8, 3.9, -3.6], [-2.9, 4, -3.8], 28); else faceCam(cam, p, hd(Mg), -42, { dist: 6.4, lens: 34, side: -0.3, look: -0.25 }); }; },
  // 18 — I tested bowls like a bomb squad.
  //   Blocking: Gil in a visor helmet and black gloves crouches far right, poking a soup bowl on the floor with a very long pole; the bowl scoots; Marge behind, hands
  //   on hips, unimpressed. Camera: floor-level by the bowl, looking up the pole at him (lens 22), small push.
  (S, cam) => { const E = DIN(S, cam); const A = gil(S, 'determined', [5.2, 0, 3.4], -86, GIL_BOMB); const Mg = marge(S, 'unimpressed', [2.4, 0, -1.4], 14); const bw = bowl50(S, { s: 1.2 }); const pole = mesh(new THREE.CylinderGeometry(0.07, 0.07, 6.6, 8), M(0xc8ccd0, { metalness: 0.4, roughness: 0.4 })); S.add(pole); const st = steamFx(S, 3);
    return (t, d) => { E.update(t); const jab = Math.max(0, Math.sin(t * 7)) * 0.35; A.pose(ps(idle(t), CROUCH, { rFwd: 82, lFwd: 70, rUp: -8, lUp: -8, lean: 4, nod: -8 })); const bx = -1.6 - jab * 0.5; bw.position.set(bx, 0.36, 3.2); st(t, [bx, 0.9, 3.2], 1, { rise: 1.2, size: 0.5 });
      const a = V(3.5, 2.2, 3.5), b = V(bx + 0.9, 0.7, 3.25); pole.position.copy(a).add(b).multiplyScalar(0.5); pole.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize());
      Mg.pose(ps(idle(t), POSES.hips, look(lookAt(Mg, [5.2, 3, 3.4]), 0.9), { tilt: 6 })); face(Mg, t, [[0, 'unimpressed'], [d * 0.6, 'eyeroll']]);
      C(cam, t / d, [-5.4, 1.3, 7.4], [-4.8, 1.5, 6.8], [2, 3, 2.4], [2.2, 3.1, 2.4], 24); }; },
  // 19 — I hired a food taster. He gained nine pounds.
  //   Blocking: (a) big Lou in the booth shovelling soup (spoon up-down), four empty bowls on the table; Gil stands by with folded arms, watching him like a hawk.
  //   (b) Lou leans back, wider now, a tower of seven bowls, beaming thumbs-up; Gil's hand goes to his face. Camera: (a) two-shot (lens 22); (b) closer on Lou (lens 28).
  (S, cam) => { const E = DIN(S, cam); const L = mk(S, LOU, 'lou', 'eager', [-3, 0, -4.4], 0, 1.08); sitOn(L, D50.seat); L.root.position.y = 0; const A = gil(S, 'suspicious', [2.6, 0, -1.6], -46); const sp = hold50(L, 'R', spoon50(), [0, -1.5, 0.25], [Math.PI / 2, 0, 0]);
    const bowls = Array.from({ length: 8 }, (_, i) => bowl50(S, { soup: i === 0 }));
    return (t, d) => { E.update(t); const [i, p] = seg(t, d, [0.5]); sp.visible = i === 0; L.root.scale.set(i ? 1.42 : 1.08, 1.08, i ? 1.3 : 1.08);
      bowls.forEach((b, k) => { if (k === 0) b.position.set(-3, 3.06, -2.2); else if (i === 0) { b.visible = k < 5; b.position.set(-5.2 + (k - 1) * 1.05, 3.06, -1.3); } else { b.visible = true; b.position.set(-4.9, 3.06 + (k - 1) * 0.42, -1.3); b.rotation.z = Math.sin(k * 2.1) * 0.06; } });
      if (i === 0) { const c = Math.sin(t * 13); L.pose(ps(idle(t), SIT, { rFwd: 86 + c * 26, rUp: -18, lFwd: 50, lUp: -20, nod: 10 - c * 6, lean: 8 })); face(L, t, [[0, 'eager']]); A.pose(ps(idle(t), { rFwd: 42, lFwd: 42, rUp: -22, lUp: -22, lean: 8 }, look(lookAt(A, [-3, 4.4, -4.4]), 0.9))); face(A, t, [[0, 'suspicious']]);
        C(cam, p, [-0.3, 4.5, 11.2], [-0.5, 4.4, 10], [-0.3, 3.7, -3], [-0.3, 3.7, -3], 22); }
      else { const u = t - d * 0.5; L.pose(ps(idle(t), SIT, hit([[0, { lean: 0, rFwd: 30, lFwd: 40 }], [0.3, { lean: -10, rFwd: 96, rUp: 16, lFwd: 58, lUp: -24, nod: -4 }]], u))); face(L, t, [[0, 'beam']]);
        A.pose(ps(idle(t), hit([[0.2, { rFwd: 42, lFwd: 42, rUp: -22, lUp: -22 }], [0.6, { rFwd: 126, rUp: -8, lFwd: 42, lUp: -22, nod: 14 }]], u))); face(A, t, [[0, 'unimpressed'], [d * 0.5 + 0.5, 'exhausted']]);
        C(cam, p, [-1.8, 4.1, 8.6], [-2.1, 4.1, 7.6], [-2.7, 4, -3.4], [-2.8, 4, -3.4], 24); } }; },
  // 20 — Nothing. It was always just soup.
  //   Blocking: evening light. Gil alone in the booth, holding a bowl up at eye level, squinting into it (suspicious) … then deadpan. He lowers it.
  //   Camera: close-up over the bowl, slow push (lens 36).
  (S, cam) => { const E = DIN(S, cam, { time: 'evening' }); const A = gil(S, 'suspicious', [-3, 0, -4.4], 0); sitOn(A, D50.seat); const bw = bowl50(S); const st = steamFx(S, 4);
    return (t, d) => { E.update(t); const k = sm(t, d * 0.62, d * 0.9); A.pose(ps(idle(t), SIT, { rFwd: 96 - 34 * k, lFwd: 96 - 34 * k, rUp: -16, lUp: -16, nod: 8 - 6 * k, lean: 6 - 6 * k })); face(A, t, [[0, 'suspicious'], [d * 0.55, 'flat']]);
      bw.position.set(-3, lerp(4.1, 3.06, k), lerp(-2.9, -2.3, k)); st(t, [-3, bw.position.y + 0.4, bw.position.z], 1, { rise: 1.5, size: 0.55 });
      faceCam(cam, t / d, [-3, 4.64, -4.4], 0, { dist: 6.6, lens: 36, side: 1.0, up: 0.1, look: -0.35, push: 1.0 }); }; },
  // 21 — Then the town announced the Soup Festival.
  //   Blocking: the mayor on the town-hall balcony pulls a cord: a giant SOUP FESTIVAL poster unrolls down the front of the hall; a crowd of ten below throws its arms up.
  //   Foreground: Gil, back to it, turns to camera in horror. Camera: starts on the banner, pulls focus down to Gil's face (lens 26) (payoff of the poster plant).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'day' }); const Mr = mk(S, MAYOR, 'mayor', 'cheerful', [0, 8.2, -34.2], 0); const cr = crowd(S, 10, 0, -22, { ry: 180, rows: 2, gap: 4.6, dz: 4.6, f: 'happy' }); const A = gil(S, 'gasp', [9.5, 0, -13], 18);
    const bt = label50(['SOUP', 'FESTIVAL', 'SATURDAY · NOON'], { w: 512, h: 640, bg: '#f6e7c2', fg: ['#c8281c', '#c8281c', '#2a1e16'], frame: '#c8281c', font: 900 }); const bn = new THREE.Mesh(new THREE.PlaneGeometry(10, 12), new THREE.MeshStandardMaterial({ map: bt, roughness: 0.8, side: THREE.DoubleSide })); S.add(bn);
    return (t, d) => { E.update(t, cam); const k = hn([[0.1, 0.04], [0.75, 1]], t); bn.scale.y = k; bn.position.set(0, 9.6 - 6 * k, -32.4 + 0.2); Mr.pose(ps(idle(t), talk(t, 0.6), hit([[0, { rUp: 60, lUp: 60 }], [0.4, { rUp: 150, lUp: 150 }]], t)));
      cr.forEach((c, i) => c.pose(ps(idle(t + i), hit([[0.4 + (i % 4) * 0.12, { rUp: 5, lUp: 5, bob: 0 }], [0.75 + (i % 4) * 0.12, { rFwd: 165, lFwd: 150, bob: 0.25 }], [1.1 + (i % 4) * 0.12, { rFwd: 150, lFwd: 165, bob: 0 }]], t))));
      A.pose(ps(idle(t), hit([[0, { turn: 70, bodyTurn: 40 }], [d * 0.5, { turn: 70, bodyTurn: 40 }], [d * 0.72, { turn: -6, bodyTurn: 0, rUp: 30, lUp: 30, lean: -4 }]], t))); face(A, t, [[0, 'gasp'], [d * 0.6, 'terror']]);
      const q = sm(t, d * 0.35, d * 0.85); C(cam, q, [12.6, 4.2, -3.4], [12.2, 4.5, -5.4], [1.5, 6.6, -32], [8.4, 5, -13], 26); }; },
  // 22 — The biggest pot on Earth. Forty tons of tomato.
  //   Blocking: (a) ground-level looking straight up the side of the pot — rim, steam, clouds; Gil tiny at its foot looking up; two workers on the plaza with a crate.
  //   (b) high aerial: the pot at the end of Main Street, stalls, bunting, the whole town running back to the square. Camera: (a) low tilt-up (lens 18); (b) crane (lens 24).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'day', sun: [-180, 200, -160] }); E.focus(0, 185); const A = gil(S, 'worried', [4.5, 0, 180], 6); const W1 = townie(S, 1, [-9, 0, 178], 40), W2 = townie(S, 7, [-13.5, 0, 181], 20); const cr = crowd(S, 6, 14, 160, { ry: 30, rows: 2, gap: 6, dz: 6, seed: 3 });
    return (t, d) => { E.update(t, cam); const [i, p] = seg(t, d, [0.5]); A.pose(ps(idle(t), { nod: -34, rUp: 12, lUp: 12 })); W1.pose(ps(idle(t), { rFwd: 70, lFwd: 70, nod: -20 })); W2.pose(ps(idle(t + 1), { rUp: 150, nod: -25 })); cr.forEach((c, k) => c.pose(ps(idle(t + k), { nod: -24 })));
      if (i === 0) C(cam, p, [12, 1.1, 170], [10.5, 1.4, 172], [1, 15, POTZ - 8], [0.6, 17, POTZ - 8], 18); else C(cam, p, [-46, 74, 96], [-38, 64, 106], [0, 9, 188], [0, 8, 186], 24); }; },
  // 23 — This was it. The soup.
  //   Blocking: Gil faces us, the pot towering out of focus behind him, backlit: its long shadow lies over him and across the plaza. worried → determined; fists close.
  //   Camera: low close-up, slow push, pot filling the top of frame (lens 32).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'day', sun: [70, 120, 330] }); E.focus(0, 178, 0, true); const A = gil(S, 'worried', [0, 0, 170], 180);
    return (t, d) => { E.update(t, cam); E.key(1.5, 5.4, 164, 1.3); A.pose(ps(idle(t), hit([[d * 0.5, { rFwd: 0, lFwd: 0, nod: 4 }], [d * 0.72, { rFwd: 46, lFwd: 46, rUp: -10, lUp: -10, nod: -4 }]], t))); face(A, t, [[0, 'worried'], [d * 0.55, 'determined']]);
      faceCam(cam, t / d, hd(A), 180, { dist: 6.8, lens: 30, side: 0.9, up: -1.3, look: 0.1, push: 0.9 }); }; },
  // 24 — I begged the mayor. "Cancel it!"
  //   Blocking: in front of the town hall. Gil (left) half-kneels, hands clasped, pleading up at Mayor Pruitt (right, top hat, sash), who leans back, one eyebrow up.
  //   Camera: two-shot, both turned 3/4 to the lens, slow push (lens 22).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'day' }); E.focus(0, -20); const A = gil(S, 'puppyeyes', [-3, 0, -20], 58); const Mr = mk(S, MAYOR, 'mayor', 'eyebrow', [2.4, 0, -20], -58);
    return (t, d) => { E.update(t, cam); A.pose(ps(idle(t), talk(t), { rFwd: 98, lFwd: 98, rUp: -26, lUp: -26, lean: 16, bob: -0.5 + Math.sin(t * 8) * 0.06, rLeg: 30, lLeg: 30, nod: -14 })); face(A, t, [[0, 'puppyeyes'], [d * 0.45, 'yell']]);
      Mr.pose(ps(idle(t), { lean: -6, rUp: 20, lUp: 20, rFwd: -8, lFwd: -8 }, look(lookAt(Mr, hd(A)), 0.7))); face(Mr, t, [[0, 'eyebrow']]); C(cam, t / d, [-0.3, 3.9, -7], [-0.3, 4.1, -8.4], [-0.3, 4.3, -20], [-0.3, 4.3, -20], 22); }; },
  // 25 — "Gil. It's soup."
  //   Blocking: close on the mayor, deadpan, mustache moving. Camera: 3/4 close-up push (lens 36).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'day' }); E.focus(0, -20); const Mr = mk(S, MAYOR, 'mayor', 'flat', [2.4, 0, -20], -58);
    return (t, d) => { E.update(t, cam); Mr.pose(ps(idle(t), talk(t), { rUp: 20, lUp: 20, tilt: 4 })); faceCam(cam, t / d, hd(Mr, 0.5), -58, { dist: 8, lens: 30, side: 0.5, look: -0.1 }); }; },
  // 26 — So I guarded that pot all night.
  //   Blocking: night, navy sky + stars, the hearth glowing orange. Gil sits on a crate in front of the pot with a flashlight, sweeping the beam left and right,
  //   eyes narrow. Camera: low wide from the plaza, slow drift, pot + stars filling the top (lens 22).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'night' }); E.focus(0, 180); const cr = mesh(new THREE.BoxGeometry(2.6, 1.5, 2.6), M(0x9a7040)); cr.position.set(-5, 0.75, 180.4); S.add(cr); const A = gil(S, 'suspicious', [-5, 0, 180], 180); sitOn(A, 1.5);
    const beam = new THREE.Mesh(new THREE.ConeGeometry(1.5, 8, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff0b0, transparent: true, opacity: 0.1, side: THREE.DoubleSide, depthWrite: false })); beam.geometry.translate(0, -4, 0); S.add(beam); const sl = new THREE.SpotLight(0xfff0c0, 220, 60, 0.3, 0.6, 1.4); S.add(sl, sl.target);
    return (t, d) => { E.update(t, cam); E.key(-6.5, 5.2, 174.5, 1.1, 0, 0xffd0a0); const a = 0.9 + Math.sin(t * 1.6) * 0.6; A.pose(ps(idle(t), SIT, { rFwd: 74, rUp: -a * 30, lFwd: 24, turn: -a * 42, nod: 2 })); face(A, t, [[0, 'suspicious'], [d * 0.6, 'stern']]);
      const o = V(-6.4, 3.1, 178.4), dir = V(-Math.sin(a), -0.12, -Math.cos(a)).normalize(); beam.position.copy(o); beam.quaternion.setFromUnitVectors(V(0, -1, 0), dir); sl.position.copy(o); sl.target.position.copy(o).add(dir.multiplyScalar(20));
      C(cam, t / d, [-12, 1.8, 163], [-10.6, 2.1, 165], [-3.6, 8, 186], [-3.2, 8.6, 186], 20); }; },
  // 27 — At noon, the whole town lined up with spoons.
  //   Blocking: (a) from up by the pot rim looking down: sixteen townspeople in rows, spoons raised and bobbing, Main Street and the town behind them (crowd scale shot).
  //   (b) the mayor on a crate rings a hand bell; a kid at the front bounces with her spoon. Camera: (a) high wide, craning down (lens 20); (b) medium (lens 28).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'day' }); E.focus(0, 165); const cr = crowd(S, 16, 0, 152, { ry: 0, rows: 3, gap: 4.7, dz: 4.6, f: 'eager', spoons: true }); const Mr = mk(S, MAYOR, 'mayor', 'cheerful', [-9.5, 1.5, 176], 150);
    const box1 = mesh(new THREE.BoxGeometry(2.6, 1.5, 2.6), M(0x9a7040)); box1.position.set(-9.5, 0.75, 176); S.add(box1); const bell = mesh(new THREE.ConeGeometry(0.5, 0.9, 14), M(0xe8c050, { metalness: 0.6, roughness: 0.3 })); hold50(Mr, 'R', bell, [0, -1.9, 0.1], [0, 0, 0]);
    return (t, d) => { E.update(t, cam); const [i, p] = seg(t, d, [0.55]); cr.forEach((c, k) => { c.pose(ps(idle(t + k), { rFwd: 132 + Math.sin(t * 6 + k) * 14, rUp: 6, bob: Math.abs(Math.sin(t * 6 + k * 0.7)) * 0.16, nod: -14 })); });
      Mr.pose(ps(idle(t), talk(t, 0.6), { rUp: 120 + Math.sin(t * 16) * 22, lUp: 30 })); if (i === 0) C(cam, p, [9, 19, 190], [7, 16, 187], [0, 3, 160], [0, 3, 158], 20);
      else { E.key(-8, 6, 170, 1.2); C(cam, p, [-5.4, 3.2, 163.5], [-6, 3.5, 165], [-9, 6, 176], [-9.2, 6.2, 176], 26); } }; },
];
