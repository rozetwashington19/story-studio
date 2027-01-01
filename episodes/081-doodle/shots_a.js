// Episode 081 — Somebody Is Drawing on My Farm — lines 1–19: the hook, the neighbours' circles, Earl's pictures, the clues, the stake-out, the saucer.
import * as THREE from 'three';
import { idle, walk, D, talk, lookAt, anticipate, seg, POSES } from '../../engine/kit.js';
import { FARM, C, CT, top, earl, zib, lyle, sci, dunn, ufo, crayon, crTo, big, torch, watch, page, people, PIC, PAD, HUB, F81, picPath81, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hn, sml, shake, look, face, hand, hold, hold2, supine, go } from './common.js';

const N = (S, cam, O, o = {}) => FARM(S, cam, O, { time: 'night', ...o });
const lk = (A, p, k = 0.6) => look(lookAt(A, p), k);
const HIPS = { rUp: 28, lUp: 28, rFwd: -10, lFwd: -10 };

export const SHOTS_A = [
  // 1 — HOOK: Then the big one showed up.
  //   Blocking: night, the landing pad. The little saucer sits open; Zib (right) and Earl (left, flashlight) both look up to the east as a disc bigger than the farm slides over the stars.
  //   Camera: low on the pad behind them, looking up north-east, pushing in; shake all through (lens 20).
  (S, cam) => { S.userData.hook = true; const E = N(S, cam, PAD, { pics: { pad: 1, flower: 1 } }); const B = big(S); const U = ufo(S, { kid: null }); U.at(PAD[0] - 3, 0.5, PAD[1] - 10, 30); const K = zib(S, 'stunned', [PAD[0] + 5.6, 0, PAD[1] + 0.5], 70); const A = earl(S, 'stunned', [PAD[0] + 1.2, 0, PAD[1] + 3.4], 60); const fl = torch(S);
    return (t, d) => { E.update(t); const k = sm(t, -0.5, d * 0.95); B.at(HUB[0] + 236 * (1 - k), 16 + (1 - k) * 26, HUB[1]).U(t, { ramp: 0, light: 0.5 + k * 0.5 }); U.U(t, { open: 1, wob: 0.25 });
      A.pose(ps(idle(t, 1, 1), { nod: -30, lean: -7, rFwd: 34, rUp: 8, lUp: 22 + Math.sin(t * 13) * 3, bob: Math.sin(t * 21) * 0.02 })); K.pose(ps(idle(t, 1, 2), { nod: -34, lean: -10, rUp: 30, lUp: 30 })); face(A, t, [[0, 'stunned'], [d * 0.5, 'terror']]); face(K, t, [[0, 'stunned'], [d * 0.4, 'wince']]);
      hold(fl, A, 'R', 0, 0, 0.3); fl.lookAt(PAD[0] + 30, 22, PAD[1] - 20); E.key(PAD[0] - 4, 5, PAD[1] + 9, 1.3, 0, 0xffd0f0, 30);
      C(cam, t / d, [PAD[0] - 1.5, 1.5, PAD[1] + 12.5], [PAD[0] - 1, 1.7, PAD[1] + 11.2], [PAD[0] + 9, 12, PAD[1] - 10], [PAD[0] + 10, 14, PAD[1] - 11], 20); shake(cam, t, 0, 0.7, d); }; },
  // 2 — In this world, every farm gets crop circles.
  //   Blocking: dusk, from above Lyle's green field: a grown-up saucer (no training wheels) flies a perfect ring, its beam pressing the circle into the crop as it goes.
  //   Camera: high three-quarter, craning up as the ring closes (lens 26).
  (S, cam) => { const c = PIC.circle; const E = FARM(S, cam, c, { time: 'dusk', pics: { circle: 0 }, area: 70 }); const U = ufo(S, { kid: null, s: 1.7, wheels: false }); const at = picPath81('circle');
    return (t, d) => { E.update(t); const u = sm(t, -0.5, d * 0.96); E.draw('circle', u); const [x, z] = at(u); U.at(x, 8, z, t * 160); U.U(t, { beam: 1, len: 8, wob: 0.3 });
      C(cam, t / d, [c[0] - 34, 46, c[1] + 70], [c[0] - 24, 62, c[1] + 64], [c[0], 0, c[1] + 2], [c[0], 0, c[1] - 2], 26); }; },
  // 3 — Lyle next door got a perfect circle. Scientists came.
  //   Blocking: day. Lyle stands in the middle of his circle, hands on hips, smug. Three scientists: one kneels to measure (left), one takes notes (right), one walks the ring.
  //   Camera: (a) high wide, the whole perfect ring (lens 24); (b) low in front of Lyle, the scientists fussing either side, clouds behind (lens 26).
  (S, cam) => { const c = PIC.circle; const E = FARM(S, cam, c, { time: 'day', area: 60 }); const L = lyle(S, 'smug', [c[0], 0, c[1] + 2], 8); const s0 = sci(S, 0, 'ooh', [c[0] - 5.6, 0, c[1] + 1], 70), s1 = sci(S, 1, 'eager', [c[0] + 5.6, 0, c[1] + 0.5], -60), s2 = sci(S, 2, 'awe', [c[0], 0, c[1]], 0);
    return (t, d) => { E.update(t); const [sg, p] = seg(t, d, [0.46]); L.pose(ps(idle(t, 1, 1), HIPS, { nod: -8, turn: Math.sin(t * 1.4) * 14, bob: Math.abs(Math.sin(t * 3)) * 0.04 })); face(L, t, [[0, 'smug'], [d * 0.7, 'cocky']]);
      s0.pose(ps(idle(t, 1, 2), { lean: 34 + Math.sin(t * 5) * 4, rFwd: 60, lFwd: 50, nod: 20 })); s1.pose(ps(idle(t, 1, 3), { lFwd: 70, rFwd: 84 + Math.sin(t * 16) * 6, nod: 16 + Math.sin(t * 3) * 6 }, lk(s1, hd(L), 0.3))); const a = 3.6 + t * 0.22; place(s2, c[0] + Math.cos(a) * 26, 0, c[1] + Math.sin(a) * 26, -a / D); s2.pose(ps(walk(t, 1.2, 30), { nod: 22 }));
      if (sg === 0) C(cam, p, [c[0] + 22, 44, c[1] + 74], [c[0] + 16, 40, c[1] + 68], [c[0], 0, c[1] + 4], [c[0], 0, c[1] + 4], 24); else C(cam, p, [c[0] + 2.5, 2.6, c[1] + 23], [c[0] + 1.8, 2.8, c[1] + 21.4], [c[0], 4.6, c[1] + 2], [c[0], 4.8, c[1] + 2], 26); }; },
  // 4 — The Dunns got a spiral. Five bucks a look.
  //   Blocking: golden hour. (a) the spiral in the lavender field from above, a queue at the striped booth. (b) Mrs. Dunn in the booth holds out her hand; the first in line pays; the queue shuffles.
  //   Camera: (a) high, drifting (lens 24); (b) at the booth, three-quarter (lens 28).
  (S, cam) => { const c = PIC.spiral, bx = c[0] + 30, bz = c[1] + 62; const E = FARM(S, cam, [c[0] + 10, c[1] + 30], { time: 'golden', area: 90 }); const Dn = dunn(S, 'cheerful', [bx, 0, bz - 0.7], 0); const Q = people(S, 12, 4);
    return (t, d) => { E.update(t); const [sg, p] = seg(t, d, [0.45]); Dn.pose(ps(idle(t, 1, 1), { rFwd: 62 + Math.sin(t * 6) * 6, rUp: 6 }, talk(t, 0.5))); face(Dn, t, [[0, 'cheerful'], [d * 0.75, 'cheese']]);
      Q.update(t, (i) => ({ x: bx + 1.8 + i * 3.3, y: 0, z: bz + 4.8 + (i ? 0.6 + Math.sin(i * 2.1) * 0.5 : 0), ry: i ? -Math.PI / 2 : Math.PI, arms: i === 0 ? 70 + Math.sin(t * 6) * 8 : 6 + Math.sin(t * 2 + i) * 6, bob: Math.abs(Math.sin(t * 2.2 + i)) * 0.06, turn: Math.sin(t * 0.9 + i * 1.7) * 0.4 }));
      if (sg === 0) C(cam, p, [c[0] + 34, 62, c[1] + 112], [c[0] + 28, 70, c[1] + 108], [c[0] + 8, 0, c[1] + 16], [c[0] + 8, 0, c[1] + 12], 24); else C(cam, p, [bx - 7.5, 4.3, bz + 13.5], [bx - 6.6, 4.4, bz + 12.2], [bx + 0.6, 4.2, bz + 1], [bx + 0.8, 4.3, bz + 1], 28); }; },
  // 5 — I'm Earl. I grow wheat. Here's what I got.
  //   Blocking: golden hour in the yard. Earl, thumbs in his bib, the barn and the windmill behind him; on "here's what I got" he jerks a thumb over his shoulder at the field and his face drops.
  //   Camera: low hero angle in front of him, slow push-in, lots of sky (lens 26).
  (S, cam) => { const E = FARM(S, cam, [4, 14], { time: 'golden' }); const A = earl(S, 'happy', [2, 0, 22], 6);
    return (t, d) => { E.update(t); const T = d * 0.58, k = hn([[T - 0.12, 0], [T + 0.22, 1]], t); A.pose(ps(idle(t, 1, 1), { rFwd: 30 * (1 - k), lFwd: 30, rUp: -14 * (1 - k) + 118 * k, lUp: -14, nod: -4 + k * 6, turn: -k * 16, bodyTurn: -k * 8 }, anticipate(t, T), talk(t, 0.8))); face(A, t, [[0, 'happy'], [d * 0.3, 'classic'], [T, 'unimpressed']]);
      C(cam, t / d, [5.4, 2.4, 33.5], [4.6, 2.7, 31.4], [2, 5.1, 22], [2, 5.3, 22], 26); }; },
  // 6 — A cow. With five legs.
  //   Blocking: day, straight down on the blue crayon cow pressed into the wheat; Earl, a speck below it, scratches his head.
  //   Camera: top-down, sinking toward the legs (lens 30).
  (S, cam) => { const c = PIC.cow; const E = FARM(S, cam, c, { time: 'day', area: 70 }); const A = earl(S, 'confused', [c[0] - 4, 0, c[1] + 28], 180);
    return (t, d) => { E.update(t); A.pose(ps(idle(t, 1, 1), { rFwd: 128, rUp: 12, nod: 6 + Math.sin(t * 7) * 3, tilt: 8 })); top(cam, t / d, [c[0], c[1] - 2], 112, 96, 30, 0.12, [c[0], c[1] + 5]); }; },
  // 7 — Tuesday, a sun wearing sunglasses.
  //   Blocking: day, the yellow sun with black sunglasses and a red grin; Earl stands at a ray's end, hands on hips, looking along it.
  //   Camera: top-down, a slow drift and push (lens 30).
  (S, cam) => { const c = PIC.sun; const E = FARM(S, cam, c, { time: 'day', area: 70 }); const A = earl(S, 'flat', [c[0] + 3, 0, c[1] + 29], 180);
    return (t, d) => { E.update(t); A.pose(ps(idle(t, 1, 1), HIPS, { nod: 8, turn: Math.sin(t * 2) * 20 })); top(cam, t / d, [c[0] - 3, c[1] + 2], 104, 88, 30, 0.12, [c[0] + 2, c[1]]); }; },
  // 8 — Wednesday, a man with a big belly and a hat.
  //   Blocking: day. (a) straight down on the red man: big round belly, brown hat (the frame stops at his right hand). (b) Earl stands on the belly line, looks down at it, then slowly up at us.
  //   Camera: (a) top-down, push (lens 30); (b) high three-quarter on Earl in the lane (lens 30).
  (S, cam) => { const c = PIC.earl, m = [c[0] - 11, c[1] - 1]; const E = FARM(S, cam, m, { time: 'day', area: 60 }); const A = earl(S, 'suspicious', [c[0] - 7, 0, c[1] + 12.5], 35);
    return (t, d) => { E.update(t); const [sg, p] = seg(t, d, [0.55]); const k = sm(p, 0.35, 0.7); A.pose(ps(idle(t, 1, 1), { nod: 26 - k * 34, lUp: 14, rUp: 14, rFwd: sg ? 30 * (1 - k) : 0 })); face(A, t, [[0, 'suspicious'], [d * 0.8, 'unimpressed']]);
      if (sg === 0) top(cam, p, m, 80, 70, 30, 0.1); else C(cam, p, [c[0] + 2.5, 11.5, c[1] + 25], [c[0] + 1.2, 10.4, c[1] + 23.6], [c[0] - 7, 4.2, c[1] + 12.5], [c[0] - 7, 4.4, c[1] + 12.5], 30); }; },
  // 9 — I don't look like that.
  //   Blocking: golden hour by the red barn wall. Earl in profile — hat, beard, belly exactly like the drawing — turns only his head to us, deadpan.
  //   Camera: side-on medium, tiny push (lens 32).
  (S, cam) => { const E = FARM(S, cam, [20, 2], { time: 'golden' }); const A = earl(S, 'flat', [19, 0, 2], 90);
    return (t, d) => { E.update(t); const k = hn([[d * 0.18, 0], [d * 0.42, 1]], t); A.pose(ps(idle(t, 1, 1), { turn: -68 * k, lUp: 10, rUp: 10, lean: -4 }, talk(t, 0.6 * k))); face(A, t, [[0, 'flat'], [d * 0.45, 'eyebrow']]);
      C(cam, t / d, [18.4, 3.9, 15.6], [18.7, 3.9, 14.4], [19.4, 3.6, 2], [19.4, 3.7, 2], 32); }; },
  // 10 — Each one flattened an acre of wheat.
  //   Blocking: day, inside the cow: Earl walks toward us down one leg — a blue crayon lane between two walls of wheat — arms out, looking left and right at the damage.
  //   Camera: low in the lane, pulling back ahead of him (lens 26).
  (S, cam) => { const c = PIC.cow, x = c[0] + 2; const E = FARM(S, cam, [x, c[1] + 12], { time: 'day' }); const A = earl(S, 'frown', [x, 0, c[1] + 6.5], 0);
    return (t, d) => { E.update(t); const z = c[1] + 6.5 + (t / d) * 4.5; place(A, x, 0, z, 0); A.pose(ps(walk(t, 0.75, 24), { rUp: 46, lUp: 46, turn: Math.sin(t * 2.6) * 34, nod: 8 })); face(A, t, [[0, 'frown'], [d * 0.6, 'appalled']]);
      C(cam, t / d, [x - 0.4, 3.3, c[1] + 17.4], [x - 0.4, 3.5, c[1] + 20.2], [x, 3.9, z], [x, 4.0, z], 26); }; },
  // 11 — And harvest was Friday. No wheat, no farm.
  //   Blocking: golden hour. (a) a calendar page nailed to the barn door: FRIDAY — HARVEST, circled. (b) Earl at the edge of the yard looks out at the field, shoulders dropping.
  //   Camera: (a) close on the page, push (lens 40); (b) three-quarter front medium, slow push (lens 30).
  (S, cam) => { const E = FARM(S, cam, [24, -10], { time: 'golden' }); const pg = page(S, [['FRIDAY', 1.1, '#d8322a'], ['HARVEST', 1], ['★ ★ ★', 0.6, '#d8322a']]); pg.position.set(39.5, 5.4, -3.52); const A = earl(S, 'worried', [6, 0, -27], 196);
    return (t, d) => { E.update(t); const [sg, p] = seg(t, d, [0.42]); pg.rotation.z = Math.sin(t * 2.2) * 0.03 - 0.04; A.pose(ps(idle(t, 1, 1), { lean: 4 + p * 8, nod: 4 + p * 12, rUp: 8, lUp: 8, bob: -p * 0.1 })); face(A, t, [[0, 'worried'], [d * 0.78, 'frown']]);
      if (sg === 0) C(cam, p, [40.2, 5.5, 5.4], [39.9, 5.45, 3.6], [39.5, 5.4, -3.5], [39.5, 5.4, -3.5], 40); else C(cam, p, [1.2, 4.3, -36.4], [2, 4.4, -35.2], [6, 4.5, -27], [6, 4.4, -27], 30); }; },
  // 12 — Lyle laughed so hard, he fell off my fence.
  //   Blocking: day, the fence between the farms. Lyle sits on the top rail, rocking with laughter, slapping his knee — and tips over backwards, boots in the air. Earl (left) watches, deadpan, then the corner of his mouth goes up.
  //   Camera: two-shot from the yard, a small push; shake on the thud (lens 26).
  (S, cam) => { const E = FARM(S, cam, [56, 18], { time: 'day' }); const L = lyle(S, 'haha', [60, 1.3, 18], -90); const A = earl(S, 'unimpressed', [51.5, 0, 20.5], 50);
    return (t, d) => { E.update(t); const T = d * 0.56, k = sm(t, T, T + 0.32), dn = sm(t, T + 0.1, T + 0.42); place(L, 60 + k * 2.6, 1.3 - dn * 0.9, 18, -90); supine(L, k); L.pose(ps({ rLeg: 80 + k * 30 + Math.sin(t * 22) * 8 * k, lLeg: 80 + k * 44 - Math.sin(t * 22) * 8 * k, nod: -18 + Math.sin(t * 15) * 8, bob: Math.abs(Math.sin(t * 13)) * 0.12 * (1 - k), rFwd: 40 + Math.sin(t * 13) * 26, lFwd: 30, rUp: k * 90, lUp: k * 90, lean: Math.sin(t * 6.5) * 10 * (1 - k) - 6 }, anticipate(t, T, 1.5))); face(L, t, [[0, 'haha'], [T + 0.05, 'whoa']]);
      A.pose(ps(idle(t, 1, 1), { lUp: 10, rUp: 10 }, lk(A, [60, 5.4 - k * 4, 18], 0.8))); face(A, t, [[0, 'unimpressed'], [T + 0.45, 'smug']]);
      C(cam, t / d, [53, 3.8, 37.4], [53.6, 3.9, 35.8], [55.9, 4.0, 19], [56, 4.0, 19], 26); shake(cam, t, T + 0.36, 0.7, 0.4); }; },
  // 13 — Clue one. The same squiggle in every corner.
  //   Blocking: golden hour. (a) Earl kneels by the purple squiggle in the corner of the cow. (b) the same squiggle in the corner of the sun — he taps it with a finger.
  //   Camera: both straight down and close, the second pushed in tighter (lens 30).
  (S, cam) => { const a = [PIC.cow[0] + 22, PIC.cow[1] + 25], b = [PIC.sun[0] + 22, PIC.sun[1] + 26]; const E = FARM(S, cam, a, { time: 'golden', area: 40 }); const A = earl(S, 'thinking', [a[0] - 9, 0, a[1] + 1], 90);
    return (t, d) => { const [sg, p] = seg(t, d, [0.5]); const o = sg ? b : a; E.update(t); if (sg) E.focus(b[0], b[1], 0, 40); place(A, o[0] - 7, 0, o[1] + 1.5, 90); A.pose(ps(idle(t, 1, 1), { lean: 14, rFwd: 58 + Math.sin(t * 9) * (sg ? 10 : 2), nod: 24 })); face(A, t, [[0, 'thinking'], [d * 0.5, 'suspicious']]);
      top(cam, p, [o[0] - 2, o[1]], sg ? 30 : 36, sg ? 25 : 31, 30, 0.16); }; },
  // 14 — Clue two. Every picture stopped half finished, at eight sharp.
  //   Blocking: dusk. (a) the man's arm from above: the red line runs off toward nothing; Earl walks along it and stops where it ends. (b) his pocket watch, held up: eight o'clock exactly.
  //   Camera: (a) top-down, tracking the arm (lens 30); (b) close on the watch in his hand, his face behind it, push (lens 38).
  (S, cam) => { const c = PIC.earl, m = [c[0] - 2, c[1] - 1]; const E = FARM(S, cam, m, { time: 'dusk', area: 50 }); const A = earl(S, 'thinking', [c[0] + 3.5, 0, c[1] - 4], 60); const w = watch(S);
    return (t, d) => { E.update(t); const [sg, p] = seg(t, d, [0.52]); if (sg === 0) { const [x, y, z] = lerp3([c[0] + 3.5, 0, c[1] - 4], [c[0] + 9.2, 0, c[1] - 0.2], sm(p, 0, 0.8)); place(A, x, y, z, 58); A.pose(ps(p < 0.8 ? walk(t, 0.8, 24) : idle(t, 1, 1), { nod: 24 })); w.visible = false; top(cam, p, [c[0] - 8, c[1] - 1], 64, 56, 30, 0.1, [c[0] - 5, c[1] - 1]); }
      else { place(A, 6, 0, -30, 0); w.visible = true; A.pose(ps(idle(t, 1, 1), { rFwd: 96, rUp: -16, nod: 10 - p * 8 })); hold(w, A, 'R', 0.3, 0.5, 0.3); w.rotation.set(0, 0, Math.sin(t * 3) * 0.08); E.key(7, 5, -24, 1.2, 0, 0xffe0c0, 24); face(A, t, [[0, 'thinking'], [d * 0.8, 'suspicious']]); C(cam, p, [5.7, 4.1, -23.4], [5.6, 4.1, -24.6], [5.4, 4.0, -29.4], [5.4, 4.05, -29.4], 38); } }; },
  // 15 — Clue three was stuck in the cow.
  //   Blocking: golden hour, the cow's head from above: something big and blue stands in its eye like a pin. Earl pushes through the wheat toward it and stops dead.
  //   Camera: high three-quarter, craning down toward it (lens 28).
  (S, cam) => { const e = [PIC.cow[0] - 22.5, PIC.cow[1] - 11.5]; const E = FARM(S, cam, e, { time: 'golden' }); const cr = crayon(S, 12); const A = earl(S, 'suspicious', [e[0] + 12, 0, e[1] + 9], -50);
    return (t, d) => { E.update(t); crTo(cr, [e[0] + 2.4, 8.6, e[1] + 2], [e[0], -1.4, e[1]]); const k = sm(t, 0, d * 0.62); place(A, e[0] + 12 - k * 5.6, 0, e[1] + 9 - k * 3.2, -58); A.pose(ps(k < 0.99 ? walk(t, 0.9, 26) : idle(t, 1, 1), lk(A, [e[0] + 1.5, 6, e[1] + 1], 0.8))); face(A, t, [[0, 'suspicious'], [d * 0.66, 'gasp']]);
      C(cam, t / d, [e[0] + 8, 22, e[1] + 27], [e[0] + 7, 16, e[1] + 23], [e[0] + 2, 2, e[1] + 1], [e[0] + 2.4, 3.4, e[1] + 1.4], 28); }; },
  // 16 — A crayon. Blue. The size of a canoe.
  //   Blocking: golden hour in the yard. Earl heaves the blue crayon up over his head like a canoe, knees bending, and staggers a step under it.
  //   Camera: low and wide in front of him, the crayon across the whole frame (lens 24).
  (S, cam) => { const E = FARM(S, cam, [0, 16], { time: 'golden' }); const cr = crayon(S, 12); const A = earl(S, 'frazzled', [0, 0, 16], 0);
    return (t, d) => { E.update(t); const k = hn([[0.05, 0], [d * 0.5, 1]], t), st = Math.sin(t * 3.2) * sm(t, d * 0.5, d) * 0.5; place(A, st, 0, 16, 0); A.pose(ps(idle(t, 1, 1), { rUp: 40 + k * 112, lUp: 40 + k * 112, rFwd: 40 * (1 - k), lFwd: 40 * (1 - k), lean: 20 * (1 - k), bob: -0.25 * (1 - k) + Math.sin(t * 17) * 0.02, rLeg: st * 14, lLeg: -st * 14, nod: -k * 8 }, anticipate(t, 0.3, 2))); face(A, t, [[0, 'frazzled'], [d * 0.5, 'determined'], [d * 0.85, 'wince']]);
      const y = 1.6 + k * 5.6; cr.position.set(st + Math.sin(t * 4) * 0.12 * k, y, 16.2); cr.rotation.set(Math.sin(t * 3.1) * 0.05 * k, Math.PI / 2, 0);
      C(cam, t / d, [2.6, 2.0, 35], [2.0, 2.3, 33.2], [0, 5.4, 16], [0, 5.8, 16], 24); }; },
  // 17 — Thursday night, I hid in the wheat with a flashlight.
  //   Blocking: night at the edge of the field. Only Earl's hat and eyes show above the wheat; his eyes slide left, right — then the flashlight clicks on under his chin.
  //   Camera: in front of him at wheat height, slow push (lens 34).
  (S, cam) => { const E = N(S, cam, [7, -38]); const A = earl(S, 'suspicious', [7, -0.6, -39.8], 0); const fl = torch(S);
    return (t, d) => { E.update(t); const T = d * 0.62, on = t > T ? 1 : 0; A.pose(ps(idle(t, 1, 1), { rLeg: 84, lLeg: 84, lean: 10, turn: Math.sin(t * 2.4) * 30 * (1 - on), rFwd: 58, rUp: -22, bob: on ? 0.1 : 0 })); face(A, t, [[0, 'suspicious'], [T, 'eyebrow']]);
      fl.position.set(7.1, 2.2, -38.7); fl.lookAt(7.1, 9, -39.6); fl.userData.on(on * 0.25); E.key(7, 2.9, -38.0, 0.3 + on * 0.25, 0, on ? 0xffe8a0 : 0xbfd0ff, 14);
      C(cam, t / d, [7.8, 4.1, -29.0], [7.5, 4.15, -30.6], [7, 4.1, -39.8], [7, 4.15, -39.8], 34); }; },
  // 18 — At seven, my cows all looked up.
  //   Blocking: night in the paddock. Five cows chewing; a mint-green glow grows over them and, one after another, every head tips up to the sky.
  //   Camera: low among them, tilting up a little with their heads (lens 24).
  (S, cam) => { const [px, pz] = F81.paddock; const E = N(S, cam, [px - 2, pz]);
    return (t, d) => { E.cows.forEach((c, i) => { c.userData.o = { up: hn([[d * 0.25 + i * 0.16, 0], [d * 0.25 + i * 0.16 + 0.3, 1]], t), chew: 1 }; }); E.update(t); const g = sm(t, d * 0.15, d * 0.8); E.key(px - 4, 15, pz + 4, g * 2.6, 0, 0x7affd8, 60); E.key(px - 17, 5, pz + 8, 1.0, 1, 0xdfe6ff, 30);
      C(cam, t / d, [px - 21, 4.7, pz + 7.5], [px - 20, 4.9, pz + 7], [px - 4, 4.2, pz + 0.5], [px - 4, 6.0, pz + 0.5], 24); }; },
  // 19 — A little saucer wobbled down. It had training wheels.
  //   Blocking: night. (a) a small saucer comes down across the moon, rocking like a kid on a bike. (b) close on its side: two little red wheels on struts, spinning, as it settles over the wheat and the wheat lies down in a spiral under it.
  //   Camera: (a) long lens up at the moon (lens 44); (b) low beside the pad, push (lens 30).
  (S, cam) => { const E = N(S, cam, PAD, { pics: { pad: 0 } }); const U = ufo(S, { kid: 'eager' });
    return (t, d) => { E.update(t); const [sg, p] = seg(t, d, [0.46]);
      if (sg === 0) { E.draw('pad', 0); U.at(-4.3 + Math.sin(t * 2.6) * 1.6, 21.5 - p * 8, -64.4, 20 + Math.sin(t * 2) * 20); U.U(t, { wob: 2.4, beam: 0.3, len: 6 }); C(cam, p, [10, 2, -30], [10, 2, -30], [-4.3, 18.4 - p * 4.4, -64.4], [-4.3, 17.4 - p * 4.4, -64.4], 44); }
      else { const k = sm(p, 0, 0.85); E.draw('pad', sm(p, 0.1, 0.9)); U.at(PAD[0], 8 - k * 6.4, PAD[1], 35); U.U(t, { wob: 1.6 - k, beam: 0.6, len: 8 - k * 6.4 + 1 }); E.key(PAD[0] + 8, 4, PAD[1] + 9, 1, 1, 0xdfe6ff, 26);
        C(cam, p, [PAD[0] + 12.6, 2.6, PAD[1] + 8.2], [PAD[0] + 11.4, 2.5, PAD[1] + 7.2], [PAD[0] + 4.4, 7.2 - k * 6.2, PAD[1]], [PAD[0] + 4.4, 7.0 - k * 6.2, PAD[1]], 30); } }; },
];
