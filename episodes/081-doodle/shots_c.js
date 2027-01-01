// Episode 081 — Somebody Is Drawing on My Farm — lines 39–57: sorry, the clean-up, the last picture, goodbye, the harvest, the fridge, the whole class.
import * as THREE from 'three';
import { idle, walk, D, talk, lookAt, anticipate, seg, SIT, sitOn } from '../../engine/kit.js';
import { FARM, C, CT, top, earl, zib, mom, lyle, sci, ufo, crayon, crTo, big, torch, fridge, combine, sign, dolly, PIC, PAD, HUB, RAMP, SP, E1, Z0, M0, F81, picPath81, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hn, sml, shake, look, face, hand, hold, hold2, go, puff, sparks, rnd, scene } from './common.js';

const N = (S, cam, O, o = {}) => FARM(S, cam, O, { time: 'night', ...o, pics: { pad: 1, flower: 1, ...(o.pics || {}) } });
const lk = (A, p, k = 0.6) => look(lookAt(A, p), k);
const ROSE = 0xffc0e6, MINT = 0x7affd8;
const parked = (S) => { const U = ufo(S, { kid: null }); U.at(SP[0], SP[1], SP[2], 30); return U; };
const EP = PIC.earl, MAN = [EP[0] - 7, EP[1] + 1], FELLA = [EP[0] + 20.5, EP[1] - 1], HANDS = [EP[0] + 12.5, EP[1] + 1.5];
const EW = [EP[0] + 3, 0, EP[1] + 30], MW = [EP[0] + 8.6, 0, EP[1] + 29.6];   // Earl and Mom standing in the wheat south of the last picture
const COWH = [F81.paddock[0] - 13.4, 4.7, F81.paddock[1] + 4.6];

export const SHOTS_C = [
  // 39 — "Sorry," he told my boots.
  //   Blocking: night, the pad. Zib, chin down, mumbles it at Earl's boots; then his eyes come up for one second to see if it worked.
  //   Camera: high over Earl's shoulder looking down at him, push (lens 34).
  (S, cam) => { const E = N(S, cam, PAD); const B = big(S); const A = earl(S, 'flat', [E1[0] - 1, 0, E1[2]], 95); const K = zib(S, 'pout', [E1[0] + 4.2, 0, E1[2] - 0.2], -76);
    return (t, d) => { E.update(t); E.sun.intensity = 0.3; B.U(t, { ramp: 1, light: 1 }); const k = sm(t, d * 0.62, d * 0.8); K.pose(ps(idle(t, 1, 2), { nod: 32 - k * 46, rUp: 6, lUp: 6, rLeg: Math.sin(t * 4) * 10 * (1 - k) }, t < d * 0.55 ? talk(t, 0.6) : {})); face(K, t, [[0, 'pout'], [d * 0.62, 'puppyeyes']]); A.pose(ps(idle(t, 1, 1), { nod: 24 })); const p = K.root.position;
      E.key(p.x - 2, 4, p.z + 4, 1.3, 0, 0xfff0f6, 18); C(cam, t / d, [p.x - 3.0, 5.3, p.z + 3.8], [p.x - 2.6, 4.9, p.z + 3.4], [p.x, 2.5, p.z], [p.x, 2.6, p.z], 34); }; },
  // 40 — Then she made him clean it all up.
  //   Blocking: night. (a) Mom, arms folded, points one long arm at the field; behind her the little saucer lifts off the pad. (b) from above: the saucer crosses the sun picture with its beam on, and behind it the crayon lines fade.
  //   Camera: (a) low angle on Mom (lens 28); (b) top-down, drifting with the saucer (lens 30).
  (S, cam) => { const c = PIC.sun; const E = N(S, cam, PAD, { area: 60 }); const B = big(S); const U = ufo(S, { kid: 'pout' }); const M = mom(S, 'stern', [PAD[0] - 3, 0, PAD[1] + 4], -30);
    return (t, d) => { E.update(t); E.sun.intensity = 0.3; B.U(t, { ramp: 1, light: 1 }); const [sg, p] = seg(t, d, [0.48]); M.pose(ps(idle(t, 1, 3), { rUp: 96 * hn([[0.1, 0], [0.4, 1]], t), lUp: 24, lFwd: -8, nod: 6, turn: -20 })); face(M, t, [[0, 'stern']]);
      if (sg === 0) { U.at(SP[0], SP[1] + sm(p, 0.2, 1) * 9, SP[2], 30 + p * 90); U.U(t, { wob: 1.4, beam: 0.3, len: 6 }); E.key(PAD[0] - 6, 5, PAD[1] + 10, 1.5, 0, ROSE, 26); C(cam, p, [PAD[0] - 7.6, 1.8, PAD[1] + 11.6], [PAD[0] - 7, 2.0, PAD[1] + 10.6], [PAD[0] - 1, 6.2, PAD[1] + 1], [PAD[0] - 0.6, 6.6, PAD[1]], 28); }
      else { B.g.visible = false; E.sun.intensity = 1.35; E.focus(c[0], c[1], 0, 60); const x = c[0] - 30 + p * 60; U.at(x, 8, c[1] + Math.sin(p * 9) * 12, 90); U.U(t, { wob: 1, beam: 1, len: 8 }); E.rise('sun', sm(p, 0.05, 1.1)); top(cam, p, [c[0] - 4, c[1] + 2], 92, 84, 30, 0.12, [c[0] + 4, c[1] + 2]); } }; },
  // 41 — My wheat stood back up, row by row.
  //   Blocking: night, inside the cow, down one leg: the mint beam sweeps toward us and the flattened lane fills with wheat standing up out of the ground; the blue line fades under it.
  //   Camera: low in the lane, pulling back as the wheat rises toward the lens (lens 26).
  (S, cam) => { const c = PIC.cow, x = c[0] + 2; const E = N(S, cam, [x, c[1] + 12]); const U = ufo(S, { kid: 'pout' }); const sp = sparks(S, 0xbfffe8, 40);
    return (t, d) => { E.update(t); const k = sm(t, d * 0.1, d * 0.85); E.rise('cow', hn([[d * 0.12, 0], [d * 0.8, 1]], t)); U.at(x + Math.sin(t * 1.4) * 3, 11, c[1] - 6 + k * 34, 0); U.U(t, { wob: 1, beam: 1, len: 11 }); sp(t, [x, 2, c[1] + 12], d * 0.3, 7, 0.9, 0.4); E.key(x, 6, c[1] + 6 + k * 10, 1.8, 0, MINT, 30);
      C(cam, t / d, [x - 0.3, 3.0, c[1] + 17.4], [x - 0.3, 4.6, c[1] + 20.4], [x, 2.6, c[1] + 8], [x, 5.4, c[1] + 4], 26); }; },
  // 42 — My real cow kept the mustache. She likes it.
  //   Blocking: night, the paddock, under the barn lamp. The best cow, blue mustache curled, lifts her chin and turns her head one way, then the other, showing it off. The brown cow behind her stares.
  //   Camera: close three-quarter on her, slow push (lens 34).
  (S, cam) => { const E = N(S, cam, [F81.paddock[0] - 8, F81.paddock[1]]); const cow = E.cows[0]; cow.userData.must.visible = true; cow.userData.held = true;
    return (t, d) => { E.cows[2].userData.o = { up: 0.1, chew: 0 }; E.update(t); cow.userData.anim(t, { up: 0.32, chew: 0, ph: 1 }); cow.userData.head.rotation.y = Math.sin(t * 2.4) * 0.5; cow.userData.head.rotation.z = Math.sin(t * 2.4 + 1) * 0.1;
      E.key(COWH[0] - 4, 5.5, COWH[2] + 4, 0.9, 0, 0xffe0c0, 22); C(cam, t / d, [COWH[0] - 7.2, 5.4, COWH[2] + 6.6], [COWH[0] - 6.4, 5.3, COWH[2] + 5.6], [COWH[0] + 0.4, 5.0, COWH[2] - 0.2], [COWH[0] + 0.4, 5.1, COWH[2] - 0.2], 34); }; },
  // 43 — Then he got to the last one. The man with the belly.
  //   Blocking: night, from above: the red man, big belly, brown hat. The saucer slides in over his boots with its beam on … and stops. It hovers. It doesn't start.
  //   Camera: top-down on the man only, slow push (lens 30).
  (S, cam) => { const m = [EP[0] - 11, EP[1] - 1]; const E = N(S, cam, m, { area: 60, pics: { stand: 1 } }); const U = ufo(S, { kid: 'frown' });
    return (t, d) => { E.update(t); const k = hn([[0, 0], [d * 0.5, 1]], t); U.at(EP[0] - 7 + (1 - k) * 22, 9, EP[1] + 24 + (1 - k) * 12, -40 + k * 40); U.U(t, { wob: 0.6 + (1 - k), beam: 1 - sm(t, d * 0.6, d * 0.8) * 0.8, len: 9 }); top(cam, t / d, m, 84, 74, 30, 0.1); }; },
  // 44 — And I saw the part he hadn't finished.
  //   Blocking: dawn is coming. (a) Earl, chest-deep in wheat, follows the red arm with his eyes and frowns, then leans to look. (b) from above: the camera leaves the man's hand and slides east along it …
  //   Camera: (a) close on Earl (lens 36); (b) top-down, travelling right (lens 30).
  (S, cam) => { const E = FARM(S, cam, HANDS, { time: 'dawn', pics: { pad: 1, flower: 1, stand: 1 }, area: 60 }); const A = earl(S, 'confused', EW, 170);
    return (t, d) => { E.update(t); const [sg, p] = seg(t, d, [0.5]); A.pose(ps(idle(t, 1, 1), { turn: -30 * sm(p, 0.2, 0.6), lean: 8 * sm(p, 0.4, 0.8), nod: 12 })); face(A, t, [[0, 'confused'], [d * 0.36, 'ooh']]);
      if (sg === 0) faceCam(cam, p, hd(A), 170, { dist: 6.6, lens: 36, side: -1.2, up: 0.5 }); else top(cam, p, [EP[0] + 2, EP[1] + 1], 62, 56, 30, 0.1, [EP[0] + 13, EP[1] + 1]); }; },
  // 45 — A little green fella, holding the man's hand.
  //   Blocking: dawn, from above: at the end of the man's arm a small green figure — round head, two antennae, a smile, no legs yet — holds his hand.
  //   Camera: top-down, settling on the two joined hands and the little figure, slow push (lens 30).
  (S, cam) => { const E = FARM(S, cam, HANDS, { time: 'dawn', pics: { pad: 1, flower: 1, stand: 1 }, area: 60 });
    return (t, d) => { E.update(t); top(cam, t / d, [EP[0] + 13, EP[1] + 1], 56, 44, 30, 0.1, [EP[0] + 16.5, EP[1] + 0.5]); }; },
  // 46 — "Wait," I said. "Leave that one."
  //   Blocking: dawn, in the wheat. Earl throws a hand up at the saucer overhead: stop. Mom (right) turns her head to him, surprised.
  //   Camera: low three-quarter two-shot, the saucer and its beam above them (lens 28).
  (S, cam) => { const E = FARM(S, cam, [EW[0], EW[2]], { time: 'dawn', pics: { pad: 1, flower: 1, stand: 1 } }); const A = earl(S, 'worried', EW, 10); const M = mom(S, 'stern', MW, -10); const U = ufo(S, { kid: 'frown' });
    return (t, d) => { E.update(t); const T = d * 0.1, k = hn([[T, 0], [T + 0.2, 1]], t); A.pose(ps(idle(t, 1, 1), { rUp: 146 * k, lUp: 20 * k, nod: -18 * k }, anticipate(t, T), talk(t, 1))); face(A, t, [[0, 'worried'], [d * 0.6, 'softsmile']]); M.pose(ps(idle(t, 1, 3), { lUp: 24, lFwd: -8, rUp: 24, rFwd: -8 }, lk(M, hd(A), sm(t, d * 0.3, d * 0.5)))); face(M, t, [[0, 'stern'], [d * 0.4, 'eyebrow']]);
      U.at(EW[0] + 3, 10.6 + Math.sin(t * 2) * 0.3, EW[2] - 6, 0); U.U(t, { wob: 0.8, beam: 0.5 * (1 - sm(t, d * 0.3, d * 0.6)), len: 12 }); E.key(EW[0] + 3, 5, EW[2] + 8, 1.0, 0, 0xffe6d0, 26);
      C(cam, t / d, [EW[0] + 2.6, 4.4, EW[2] + 17.6], [EW[0] + 2.9, 4.5, EW[2] + 16.4], [EW[0] + 2.9, 5.6, EW[2]], [EW[0] + 2.9, 5.8, EW[2]], 24); }; },
  // 47 — Nobody ever drew me before.
  //   Blocking: dawn, first warm light on his face. Earl looks down at the picture, takes a breath, and the smile gets to his eyes.
  //   Camera: close-up, three-quarter, very slow push (lens 38).
  (S, cam) => { const E = FARM(S, cam, [EW[0], EW[2]], { time: 'dawn', pics: { pad: 1, flower: 1, stand: 1 } }); const A = earl(S, 'softsmile', EW, 40);
    return (t, d) => { E.update(t); A.pose(ps(idle(t, 1.3, 1), { nod: 14 - sm(t, d * 0.5, d * 0.9) * 8, tilt: 4, bob: Math.sin(t * 1.6) * 0.03 })); face(A, t, [[0, 'softsmile'], [d * 0.45, 'tearful'], [d * 0.8, 'happy']]); E.key(EW[0] + 5, 5, EW[2] + 5, 0.9, 0, 0xffd8b0, 20);
      faceCam(cam, t / d, hd(A), 40, { dist: 6.4, lens: 38, side: 1.0, up: 0.1, push: 0.7 }); }; },
  // 48 — His mom looked at the picture. Then at me.
  //   Blocking: dawn, in the wheat. Mom looks down at the field for a long second, then turns her head to Earl and looks him up and down. Earl stands very straight.
  //   Camera: two-shot from the front, slow push toward Mom (lens 30).
  (S, cam) => { const E = FARM(S, cam, [EW[0], EW[2]], { time: 'dawn', pics: { pad: 1, flower: 1, stand: 1 } }); const A = earl(S, 'happy', EW, 10); const M = mom(S, 'thinking', MW, -10);
    return (t, d) => { E.update(t); const k = hn([[d * 0.45, 0], [d * 0.62, 1]], t); M.pose(ps(idle(t, 1, 3), { nod: 26 * (1 - k) + 14 * k + Math.sin(t * 3) * 6 * k, turn: -8 * (1 - k) + 56 * k, lUp: 24, lFwd: -8, rFwd: 124 * (1 - k), rUp: -14 })); face(M, t, [[0, 'thinking'], [d * 0.55, 'eyebrow']]);
      A.pose(ps(idle(t, 1, 1), { lean: -4 * k, rUp: 6, lUp: 6 }, lk(A, hd(M), 0.5 * k))); face(A, t, [[0, 'happy'], [d * 0.6, 'nervous']]); E.key(EW[0] + 3, 5, EW[2] + 8, 0.9, 0, 0xffe6d0, 26);
      C(cam, t / d, [EW[0] + 2.6, 4.8, EW[2] + 17.6], [EW[0] + 3.0, 4.9, EW[2] + 16.4], [EW[0] + 2.9, 4.8, EW[2]], [EW[0] + 3.1, 4.9, EW[2]], 24); }; },
  // 49 — "The belly's about right," she said.
  //   Blocking: dawn. Mom, dry, one eyebrow up; she tips her head at his middle. Earl looks down at his own belly and pulls it in. It comes straight back out.
  //   Camera: the same two-shot a step closer, push (lens 32).
  (S, cam) => { const E = FARM(S, cam, [EW[0], EW[2]], { time: 'dawn', pics: { pad: 1, flower: 1, stand: 1 } }); const A = earl(S, 'nervous', EW, 10); const M = mom(S, 'smug', MW, -10);
    return (t, d) => { E.update(t); M.pose(ps(idle(t, 1, 3), { turn: 50, nod: 12, tilt: -8 * sm(t, d * 0.3, d * 0.5), lUp: 24, lFwd: -8, rUp: 24, rFwd: -8 }, talk(t, 0.9))); face(M, t, [[0, 'smug'], [d * 0.75, 'tinysmile' ], [d * 0.76, 'smug']]);
      const k = sm(t, d * 0.35, d * 0.55), s = hn([[d * 0.6, 0], [d * 0.72, 1], [d * 0.9, 0]], t); A.pose(ps(idle(t, 1, 1), { nod: 30 * k, lFwd: 40 * k, rFwd: 40 * k, lUp: -10 * k, rUp: -10 * k, lean: -6 * s, bob: s * 0.08 })); face(A, t, [[0, 'nervous'], [d * 0.4, 'appalled'], [d * 0.9, 'flat']]); E.key(EW[0] + 3, 5, EW[2] + 8, 0.9, 0, 0xffe6d0, 26);
      C(cam, t / d, [EW[0] + 3.2, 4.8, EW[2] + 17.2], [EW[0] + 3.0, 4.9, EW[2] + 16], [EW[0] + 2.9, 4.8, EW[2]], [EW[0] + 2.9, 4.9, EW[2]], 24); }; },
  // 50 — They left before sunrise. He's grounded for a hundred years.
  //   Blocking: dawn. (a) the big one lifts away to the north-east, the little saucer bobbing behind it on a beam like a bike behind a car; Earl waves his hat. (b) in the little dome: Zib, nose against the glass, gives one small wave back.
  //   Camera: (a) low wide behind Earl toward the dawn (lens 22); (b) close on the dome, drifting with it (lens 40).
  (S, cam) => { const E = FARM(S, cam, [EW[0], EW[2]], { time: 'dawn', pics: { pad: 1, flower: 1, stand: 1 }, area: 60 }); const B = big(S); const U = ufo(S, { kid: 'pout' }); const A = earl(S, 'softsmile', EW, 150); const tow = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 1.4, 1, 10, 1, true), new THREE.MeshBasicMaterial({ color: 0xff9ae0, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false, fog: false })); S.add(tow);
    return (t, d) => { E.update(t); const [sg, p] = seg(t, d, [0.55]); const k = sm(t, -0.6, d * 1.2); const bp = [EP[0] + 210 + k * 170, 120 + k * 130, EP[1] - 330 - k * 300]; B.at(...bp).U(t, { ramp: 0, light: 0.7 }); const up = [bp[0] - 150 + 18, bp[1] + 14 + Math.sin(t * 3) * 2.5, bp[2] + 120]; U.at(...up, -30); U.U(t, { wob: sg ? 0.8 : 2.2, beam: 0 }); U.g.scale.setScalar(sg ? 1 : 2.2);
      const a = new THREE.Vector3(bp[0] - 110, bp[1] + 42, bp[2] + 84), b = new THREE.Vector3(...up); tow.position.copy(a).lerp(b, 0.5); tow.scale.set(1, a.distanceTo(b), 1); tow.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); tow.visible = sg === 0;
      A.pose(ps(idle(t, 1, 1), { rUp: 138 + Math.sin(t * 6) * 16, nod: -16 })); U.kid.pose(ps(idle(t, 1, 2), { rUp: 50 + Math.sin(t * 9) * 14, rFwd: 30, nod: 8 })); if (sg) E.key(up[0] - 3, up[1] + 4.5, up[2] + 5, 0.5, 0, 0xffe6d0, 16); face(U.kid, t, [[0, 'pout'], [d * 0.8, 'tinysmile']]);
      if (sg === 0) C(cam, p, [EW[0] - 5, 5.0, EW[2] + 11.5], [EW[0] - 4.4, 5.2, EW[2] + 10.6], [EW[0] + 14, 17, EW[2] - 40], [EW[0] + 16, 19, EW[2] - 40], 22); else C(cam, p, [up[0] - 4.2, up[1] + 3.5, up[2] + 6.6], [up[0] - 3.8, up[1] + 3.5, up[2] + 5.9], [up[0], up[1] + 3.1, up[2]], [up[0], up[1] + 3.1, up[2]], 40); }; },
  // 51 — Friday, I brought in the harvest. All but one acre.
  //   Blocking: day. (a) the red combine rolls through the wheat toward us, reel turning, Earl at the wheel. (b) from high up: the whole field is stubble — except one golden square with a red man and a little green fella in it.
  //   Camera: (a) low in front of the combine, pulling back (lens 24); (b) high wide, slow push (lens 24).
  (S, cam) => { const one = scene(S, () => FARM(S, cam, [-20, -60], { time: 'day' })); const two = scene(S, () => FARM(S, cam, EP, { time: 'day', harvested: true, area: 150 })); const cb = combine(S); const A = earl(S, 'happy', [0, 0, 0], 0);
    return (t, d) => { const [sg, p] = seg(t, d, [0.5]); one.on(sg === 0); two.on(sg === 1); (sg ? two : one).E.update(t); const z = -74 + t * 5; cb.visible = A.root.visible = sg === 0; cb.position.set(-20, 0, z); cb.userData.anim(t, 1); place(A, -20, 5.9, z + 3.2, 0); A.pose(ps(SIT, idle(t, 1, 1), { rFwd: 60, lFwd: 60 }));
      if (sg === 0) C(cam, p, [-11, 6.6, z + 27], [-10.4, 7.0, z + 29], [-20, 6.0, z + 2], [-20, 6.4, z + 2], 24); else C(cam, p, [EP[0] + 40, 120, EP[1] + 150], [EP[0] + 32, 104, EP[1] + 128], [EP[0] + 4, 0, EP[1] + 4], [EP[0] + 4, 0, EP[1] + 2], 24); }; },
  // 52 — You're meant to hang a kid's drawing on the fridge.
  //   Blocking: golden hour, the stubble. Earl leans into a hand truck with his white kitchen fridge strapped on it, boots digging in, pushing it toward the one golden acre; long shadows.
  //   Camera: low side tracking shot, the acre of wheat ahead of him (lens 26).
  (S, cam) => { const E = FARM(S, cam, [EP[0] + 6, EP[1] + 52], { time: 'golden', harvested: true }); const fr = fridge(S), dl = dolly(S); const A = earl(S, 'determined', [0, 0, 0], 0);
    return (t, d) => { E.update(t); const z = EP[1] + 62 - (t / d) * 7, x = EP[0] + 6; place(A, x, 0, z, 180); A.pose(ps(walk(t, 0.7, 26), { lean: 22, rFwd: 64, lFwd: 64, nod: -6 })); face(A, t, [[0, 'determined'], [d * 0.55, 'wince'], [d * 0.8, 'determined']]); fr.position.set(x, 0.5, z - 4.1); fr.rotation.set(0.14, Math.PI, Math.sin(t * 9) * 0.015); dl.position.set(x, 0, z - 2.5); dl.rotation.set(-0.16, Math.PI, 0);
      C(cam, t / d, [x + 14, 2.4, z + 3], [x + 13, 2.6, z + 1.4], [x, 4.4, z - 2], [x, 4.6, z - 2.4], 26); }; },
  // 53 — It wouldn't fit. So I put the fridge on it.
  //   Blocking: golden hour. (a) from above: the red man and the green fella in their golden acre — and a small white fridge standing right where their hands meet. (b) at the fridge: Earl sticks a magnet on the door, steps back and beams at it.
  //   Camera: (a) top-down, push (lens 30); (b) low three-quarter, the fridge tall against the sunset sky (lens 28).
  (S, cam) => { const E = FARM(S, cam, HANDS, { time: 'golden', harvested: true, area: 60 }); const fr = fridge(S); fr.position.set(HANDS[0], 0, HANDS[1] - 0.4); const A = earl(S, 'happy', [HANDS[0] + 4.6, 0, HANDS[1] + 1.2], -50);
    return (t, d) => { E.update(t); const [sg, p] = seg(t, d, [0.45]); const k = sm(p, 0.1, 0.45), b = sm(p, 0.5, 0.8); A.pose(ps(idle(t, 1, 1), sg ? { rFwd: 84 * k * (1 - b), rUp: 28 * b, lUp: 28 * b, lFwd: -10 * b, lean: -4 * b } : { rUp: 28, lUp: 28, rFwd: -10, lFwd: -10 })); face(A, t, [[0, 'happy'], [d * 0.78, 'beam']]);
      if (sg === 0) top(cam, p, [EP[0] + 4, EP[1] - 1], 88, 72, 30, 0.1, [EP[0] + 8, EP[1] - 1]); else C(cam, p, [HANDS[0] + 7.5, 4.4, HANDS[1] + 13.6], [HANDS[0] + 6.8, 4.6, HANDS[1] + 12.4], [HANDS[0] + 2.6, 5.0, HANDS[1]], [HANDS[0] + 2.6, 5.2, HANDS[1]], 28); }; },
  // 54 — Lyle's scientists come to see mine now. I charge ten.
  //   Blocking: day, the south edge of the acre. A hand-painted sign: EARL'S PICTURE · $10. Three scientists queue; the first pays into Earl's open hand. Lyle stands at the back of the line with his arms folded and his wallet out.
  //   Camera: three-quarter along the queue toward Earl and the sign, push (lens 28).
  (S, cam) => { const o = [EP[0] + 4, EP[1] + 44]; const E = FARM(S, cam, o, { time: 'day', harvested: true }); const sg = sign(S, ["EARL'S", 'PICTURE', ['$10 A LOOK', 0.8, '#d8322a']], { w: 9, h: 6, post: 4 }); sg.position.set(o[0] - 6, 0, o[1] - 3.5); sg.rotation.y = 0.2;
    const A = earl(S, 'smug', [o[0] - 1, 0, o[1]], 80); const s0 = sci(S, 0, 'eager', [o[0] + 3.6, 0, o[1] + 0.6], -80), s1 = sci(S, 1, 'ooh', [o[0] + 6.6, 0, o[1] + 1.1], -80), L = lyle(S, 'grumpy', [o[0] + 9.6, 0, o[1] + 1.6], -60), s2 = sci(S, 2, 'awe', [o[0] + 12.6, 0, o[1] + 2.1], -80);
    return (t, d) => { E.update(t); A.pose(ps(idle(t, 1, 1), { rFwd: 70, rUp: 6, lUp: 26, lFwd: -8 }, talk(t, 0.5))); face(A, t, [[0, 'smug'], [d * 0.7, 'cheese']]); s0.pose(ps(idle(t, 1, 2), { rFwd: 66 + Math.sin(t * 5) * 8, nod: 8 })); s1.pose(ps(idle(t, 1, 3), { bob: Math.abs(Math.sin(t * 5)) * 0.12, rUp: 16, lUp: 16 }, lk(s1, [EP[0], 0, EP[1]], 0.5))); s2.pose(ps(idle(t, 1, 4), { rFwd: 120, nod: -6 }));
      L.pose(ps(idle(t, 1, 5), { rUp: 22, rFwd: -12, lFwd: 70, lUp: 4, nod: 10 })); face(L, t, [[0, 'grumpy'], [d * 0.6, 'eyeroll']]);
      C(cam, t / d, [o[0] - 1, 4.0, o[1] + 23], [o[0] - 1.2, 4.1, o[1] + 21.4], [o[0] - 1.6, 4.8, o[1] + 0.6], [o[0] - 1.8, 4.9, o[1] + 0.4], 26); }; },
  // 55 — Last night, the stars went out again.
  //   Blocking: night, the porch. Earl sits on the porch step with his hat on his knee, looking at the stars. They go out — a few at a time, in little round patches. He stands up slowly.
  //   Camera: three-quarter on Earl, the sky over the yard behind him; tilt up with his eyes (lens 28).
  (S, cam) => { const h = F81.house; const E = FARM(S, cam, [h[0], h[1] + 16], { time: 'night', harvested: true }); const A = earl(S, 'happy', [h[0] + 4, 0, h[1] + 17.5], 20); const fleet = mkFleet(S, 14, 5);
    return (t, d) => { E.update(t); const k = sm(t, d * 0.3, d * 0.9); fleet(t, k, [h[0] + 10, h[1] + 80], 0.35); E.sun.intensity = 1.35 * (1 - k * 0.6); const T = d * 0.55, u = hn([[T, 0], [T + 0.3, 1]], t); A.pose(ps(idle(t, 1, 1), { nod: -8 - k * 22, lUp: 10, rUp: 10, lean: -u * 5 })); face(A, t, [[0, 'happy'], [d * 0.35, 'suspicious'], [T, 'stunned']]);
      E.key(h[0] + 7, 5, h[1] + 24, 1.0, 1, 0xffe0b0, 24); C(cam, t / d, [h[0] + 9.5, 3.2, h[1] + 27.5], [h[0] + 9, 3.0, h[1] + 26.4], [h[0] + 4.6, 4.6, h[1] + 17.5], [h[0] + 4.8, 5.6, h[1] + 17.5], 28); }; },
  // 56 — Thirty little saucers. Sixty training wheels.
  //   Blocking: night over the farm: thirty little saucers coming down in a wobbling crowd, every one on training wheels, every one with a crayon hanging under it — red, yellow, green, pink, purple. Earl is a small figure in the yard below.
  //   Camera: low behind Earl, looking up into them, push; then along the row of spinning red wheels (lens 20 → 30).
  (S, cam) => { const h = F81.house; const E = FARM(S, cam, [h[0] + 20, h[1] + 30], { time: 'night', harvested: true }); const A = earl(S, 'stunned', [h[0] + 22, 0, h[1] + 34], 170); const fleet = mkFleet(S, 30, 9);
    return (t, d) => { E.update(t); const [sg, p] = seg(t, d, [0.52]); fleet(t, 1, [h[0] + 26, h[1] - 6], 1, sm(t, 0, d)); E.sun.intensity = 0.6; A.pose(ps(idle(t, 1, 1), { nod: -30, lean: -8, rUp: 24, lUp: 24 })); E.key(h[0] + 22, 6, h[1] + 40, 1.2, 1, MINT, 30);
      if (sg === 0) C(cam, p, [h[0] + 26, 1.6, h[1] + 47], [h[0] + 25.4, 1.8, h[1] + 45.4], [h[0] + 24, 15, h[1] + 10], [h[0] + 24, 17, h[1] + 8], 20); else C(cam, p, [h[0] + 4, 19, h[1] + 26], [h[0] + 12, 18.4, h[1] + 25], [h[0] + 30, 19.5, h[1] - 2], [h[0] + 34, 19, h[1] - 2], 30); }; },
  // 57 — He told his whole class.
  //   Blocking: night. Earl's face, crayon-coloured lights sliding over it: stunned … and then, slowly, the corner of a smile. He takes his hat off to them.
  //   Camera: close-up, low three-quarter, slow push; hold on the face (lens 38).
  (S, cam) => { const h = F81.house; const E = FARM(S, cam, [h[0] + 20, h[1] + 30], { time: 'night', harvested: true }); const A = earl(S, 'stunned', [h[0] + 22, 0, h[1] + 34], 10); const fleet = mkFleet(S, 12, 9);
    return (t, d) => { E.update(t); fleet(t, 1, [h[0] + 26, h[1] - 6], 1, 1); E.sun.intensity = 0.6; const k = sm(t, d * 0.35, d * 0.6); A.pose(ps(idle(t, 1.2, 1), { nod: -16 + k * 6, tilt: k * 4 })); face(A, t, [[0, 'stunned'], [d * 0.32, 'blank'], [d * 0.5, 'happy'], [d * 0.72, 'cheerful']]);
      const cols = [0xff6a5a, 0xffd84a, 0x6aff9a, 0xff7ad8, 0x8a9aff]; const i = Math.floor(t * 2.2) % 5, f = (t * 2.2) % 1; E.key(h[0] + 24 + Math.sin(t * 2) * 3, 7, h[1] + 39, 1.5, 0, cols[i], 22).intensity *= (0.55 + 0.45 * Math.sin(f * Math.PI)); E.key(h[0] + 19, 5, h[1] + 40, 0.8, 1, 0xe6ecff, 22);
      faceCam(cam, t / d, hd(A), 10, { dist: 6.6, lens: 38, side: 1.1, up: -0.5, push: 0.9 }); }; },
];

// thirty little saucers on training wheels, each with a crayon under it: fleet(t, k 0…1 arrived, [cx, cz], spread, drop)
function mkFleet(S, n, seed) { const R = rnd(seed); const cols = [0xe2382e, 0xf7c51e, 0x2faa4a, 0xf25aa8, 0x8a4ad8, 0x2a6af0, 0xf28a1e]; const L = [...Array(n)].map((_, i) => { const U = ufo(S, { kid: null, lamp: false, s: 0.8 + R() * 0.3 }); const cr = crayon(S, 9, cols[i % 7]); return { U, cr, x: (i % 6 - 2.5) * 15 + (R() - 0.5) * 8, z: -Math.floor(i / 6) * 17 + (R() - 0.5) * 8, y: 17 + R() * 16 + Math.floor(i / 6) * 5, ph: R() * 6.28 }; });
  return (t, k, [cx, cz], spread = 1, drop = 0) => { for (const q of L) { const y = q.y + (1 - k) * 60 - drop * 6 + Math.sin(t * 2 + q.ph) * 0.8; const x = cx + q.x * (0.6 + 0.4 * spread) + Math.sin(t * 1.3 + q.ph) * 1.5, z = cz + q.z; q.U.at(x, y, z, Math.sin(t + q.ph) * 30); q.U.U(t + q.ph, { wob: 1.8, beam: 0 }); q.cr.position.set(x, y - 3.6, z + 0.5); q.cr.rotation.set(1.25 + Math.sin(t * 2 + q.ph) * 0.1, 0, 0); } }; }
