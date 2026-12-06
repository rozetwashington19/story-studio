// Episode 041 (Never Complain in My Town) — lines 2–33: the rule, the pothole, Norm moves in, the office on the lawn, the sandwich, the rocket, the cheque, the talking dog, "peace and quiet", the town leaves.
import * as THREE from 'three';
import { POSES, SIT, idle, walk, run, D, camPath as C, seg, hit, track, talk, lookAt, anticipate, pinky, sitOn, Q41, R41, normRoom41, house41, flatbed41, sub41, pickle41, car41, rocket41, check41, form41, dog41, stamp41 } from '../../engine/kit.js';
import { norm, quill, mk, QS, NORM, DULL, MAILMAN, OLDMAN, NEIGH, WORKER, ps, ramp, sm, lerp, place, faceCam, hd, hw, allow, hold, hn, lin, sml, shake, rumble, look, face, clamp01, V, far, Q, stamper, burst, puffs } from './common.js';

export const GONE = { gone: true, time: 'morning', sun: [-80, 11, 4] };
const HC = [[0xf2a8c0, 0x5a4a6a], [0x9ac0e0, 0x4a4a5a], [0xb8d8c8, 0x7a3a3a], [0xf2b8a0, 0x6a4a3a], [0xc8b8e8, 0x6a3a3a], [0xf0e0a0, 0x4a5a4a], [0xa8d0a8, 0x7a4a3a], [0xd8e0b0, 0x5a6a7a]];
// the town on trucks: truck 0 is the LAST one (nearest Norm); they roll toward −x along the road
export function convoy(S, n = 9) { const T = [...Array(n)].map((_, i) => { const g = new THREE.Group(); S.add(g); const tr = flatbed41(g, { col: [0xe8a020, 0x2a7ac8, 0xd8362a, 0x3a9a5a][i % 4] }); const [col, roof] = HC[i % 8]; const h = house41(g, { col, roof, seed: i + 3, w: 13 }); h.scale.setScalar(0.72); h.position.set(5.2, 2.6, -0.2); return { g, tr, h }; });
  return { T, update: (t, x0 = 0, speed = 10, gap = 34, z = 7) => T.forEach((o, i) => { o.g.position.set(x0 - i * gap - speed * t, Math.abs(Math.sin(t * 8 + i * 1.7)) * 0.07, z); o.tr.userData.roll(speed * t); o.h.rotation.z = Math.sin(t * 5 + i) * 0.012; }) }; }
// Norm in the driver's seat of car41 (the car faces +x)
const ride = (car, A) => { car.g.add(A.root); A.root.position.set(car.seat[0], car.seat[1] - 1.5, car.seat[2]); A.root.rotation.y = 90 * D; };
const DRIVE = { ...SIT, rFwd: 62, lFwd: 62, rUp: -8, lUp: -8 };
const EARS = { rFwd: 150, lFwd: 150, rUp: -24, lUp: -24 };
// Norm sitting up in bed (faces +x)
const inBed = (A) => { place(A, R41.norm[0], R41.norm[1], R41.norm[2], 90); };
const BED = { ...SIT, rFwd: 30, lFwd: 30 };

export const SHOTS_A = [
  // 2 — In this town, every complaint gets fixed. By morning.
  //   Blocking: (a) a neighbour drops a card in the red COMPLAINTS box; the lid snaps and the tiny clerk slides out from behind it, stamp already in the air — the lady jumps. (b) the WELCOME TO QUIBBLE sign, the street, the tower on its hill.
  //   Camera: (a) low medium push-in, lens 26; (b) crane up past the sign, lens 18.
  (S, cam) => { const E = Q(S, cam); const L = mk(S, NEIGH[1], 'lady', 'grumpy', [10.1, 0, 2.4], 58); const K = quill(S, 'stern', [13.9, 0, -0.2], -20); const st = stamper(S, K); const card = form41(S, ['COMPLAINT'], { w: 0.7, h: 0.9, stand: true }); E.key(11, 5, 7, 0.8);
    return (t, d) => { const [k, q] = seg(t, d, [0.56]); E.update(t); const drop = sm(t, 0.02, 0.3);
      L.pose(ps(idle(t), { rFwd: 78 - 40 * drop, nod: 8 }, hit([[0.5, {}], [0.68, { bob: 0.35, lean: -10, lUp: 50 }], [0.95, { lean: -6, lUp: 30 }]], t))); face(L, t, [[0, 'grumpy'], [0.52, 'gasp']]); hold(card, L, 'R', [0, 0.1, 0.3]); card.visible = drop < 0.85; E.box.userData.lid(hn([[0.26, 0], [0.42, 1], [0.8, 0.6]], t));
      const out = hn([[0.36, 0], [0.62, 1]], t); place(K, 13.9 + 2.0 * out, 0, -0.2 + 1.0 * out, -14); K.pose(ps(idle(t), st.pose(hn([[0.4, 0], [0.66, 1], [1.0, 1], [1.16, 0.1]], t)), { bodyTilt: -14 * out * (1 - sm(t, 0.62, 0.9)), turn: -20 })); st.upd();
      if (k === 0) C(cam, q, [12.6, 3.4, 13.0], [12.6, 3.5, 11.4], [12.6, 3.1, 1.2], [12.6, 3.2, 1.2], 24); else C(cam, q, [-66, 3.5, 12], [-64, 7.5, 15], [-20, 12, -70], [-20, 17, -70], 18); }; },
  // 3 — A man complained about one pothole.
  //   Blocking: the old man at the kerb jabs a finger at the pothole (and its lonely traffic cone), then glares at us. The clerk's head leans out from behind the complaints box behind him.
  //   Camera: low over the pothole, push-in, lens 24.
  (S, cam) => { const E = Q(S, cam, { street: 'pothole' }); const O = mk(S, OLDMAN, 'oldman', 'grumpy', [10.2, 0, 4.2], 62); const K = quill(S, 'suspicious', [12.6, 0, 0.0], 10); E.key(13, 5, 10, 0.9);
    return (t, d) => { E.update(t); O.pose(ps(idle(t), hit([[0, { rFwd: 30 }], [0.3, { rFwd: 62, lean: 8, nod: 14 }], [0.55, { rFwd: 50, lean: 6, nod: 10 }], [0.75, { rFwd: 64, lean: 9, nod: 4 }]], t), t > d * 0.6 ? look(lookAt(O, cam.position), 0.6) : {}, { rFwd: Math.sin(t * 14) * 4 })); face(O, t, [[0, 'grumpy'], [d * 0.6, 'scold']]);
      const pk = hn([[0.5, 0], [0.9, 1]], t); place(K, 12.4 + 1.5 * pk, 0, 0.0, 14); K.pose(ps(idle(t), { bodyTilt: -16 * pk, tilt: -8 * pk })); C(cam, t / d, [19.6, 1.5, 13.6], [18.6, 1.9, 12.6], [12.2, 3.2, 4.4], [12.0, 3.5, 4.2], 24); }; },
  // 4 — They removed the street.
  //   Blocking: same man, same spot on the kerb — and where the road was there is a trench as deep as a house, barriers along both edges. His cap drops in. He leans over and watches it fall.
  //   Camera: high wide pulling back along the trench, lens 20.
  (S, cam) => { const E = Q(S, cam, { street: 'removed' }); const O = mk(S, OLDMAN, 'oldman', 'stunned', [10.2, 0, 0.4], 10); const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.7, 0.4, 12), new THREE.MeshStandardMaterial({ color: 0x5a5a62 })); S.add(hat); S.userData.creep = -1; E.key(12, 6, 6, 0.9);
    return (t, d) => { E.update(t); O.pose(ps(idle(t), hit([[0, { lean: 0, nod: 0 }], [0.35, { lean: 22, nod: 30 }], [d, { lean: 18, nod: 26 }]], t), { rUp: 20 + sm(t, 0.2, 0.5) * 40, lUp: 20 + sm(t, 0.25, 0.55) * 30 })); face(O, t, [[0, 'stunned'], [d * 0.55, 'bugeyes']]);
      const u = Math.max(0, t - 0.25); hat.position.set(10.3, 5.5 - 9 * u * u, 1.2 + u * 2.6); hat.rotation.set(u * 5, 0, u * 3); C(cam, t / d, [23, 7.5, 16], [26, 9.5, 19], [9.5, 0.5, 4], [9, 0.5, 4.5], 20); }; },
  // 5 — I'm Norm. I moved here on a Monday.
  //   Blocking: Norm on his front path with a moving box (NORM'S STUFF) in both arms, his yellow house behind; he hoists it, grins, and gives us a little wave with two fingers off the box.
  //   Camera: medium push-in, lens 30.
  (S, cam) => { const E = Q(S, cam); const A = norm(S, 'happy', [3.4, 0, -5.4], 4); const bxg = new THREE.Group(); S.add(bxg); const b = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.5, 1.6), new THREE.MeshStandardMaterial({ color: 0xc8a070, roughness: 1 })); b.castShadow = true; bxg.add(b); const lb = form41(bxg, ["NORM'S", 'STUFF'], { w: 1.6, h: 1.2, stand: true }); lb.scale.setScalar(0.8); lb.position.set(0, 0, 0.82); E.key(4, 5, 2, 0.8);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), { rFwd: 58, lFwd: 58, rUp: -6, lUp: -6 }, hit([[0, { bob: 0 }], [0.3, { bob: 0.22, lean: -5 }], [0.6, { bob: 0, lean: -3 }]], t), t > d * 0.5 ? { lUp: 46 + Math.sin(t * 10) * 10, lFwd: 20 } : {})); face(A, t, [[0, 'happy'], [d * 0.45, 'cheerful'], [d * 0.8, 'beam']]);
      const p = pinky(A, 'R'); bxg.position.set(3.4, p.y - 0.35, -5.4 + 1.75); C(cam, t / d, [5.2, 4.3, 6.5], [4.6, 4.5, 4.2], [3.4, 4.0, -5.4], [3.4, 4.2, -5.4], 30); }; },
  // 6 — Nobody warned me.
  //   Blocking: three neighbours behind the picket fence, staring at him with their lips pressed shut. On the cut they see us looking — and drop out of sight one after another.
  //   Camera: over the fence from Norm's lawn, slow push, lens 28.
  (S, cam) => { const E = Q(S, cam); const N = [0, 2, 3].map((j, i) => mk(S, NEIGH[j], 'n' + i, ['blank', 'suspicious', 'bugeyes'][i], [19.0, 0, -3.4 - i * 4.3], -84)); E.key(14, 5, -7.7, 1.2);
    return (t, d) => { E.update(t); N.forEach((A, i) => { const dk = hn([[d * 0.5 + i * 0.13, 0], [d * 0.5 + i * 0.13 + 0.22, 1]], t, x => x * x); A.root.position.y = -3.6 * dk; A.pose(ps(idle(t, 1, i), { nod: -4, turn: 6 - i * 5 }, anticipate(t, d * 0.5 + i * 0.13))); }); face(N[1], t, [[0, 'suspicious'], [d * 0.42, 'gasp']]);
      C(cam, t / d, [0.6, 4.8, -7.7], [2.4, 4.8, -7.7], [19, 3.4, -7.7], [19, 3.4, -7.7], 24); }; },
  // 7 — I told the mailman, "My office is too far away."
  //   Blocking: at the mailbox. Norm (left) takes a letter from the mailman (right), sighs, and throws an arm at the horizon; the mailman's eyes go wide and he looks over his shoulder at the hedge. (b) Norm, 3/4, mid-grumble.
  //   Camera: (a) two-shot, lens 22; (b) close-up push, lens 36.
  (S, cam) => { const E = Q(S, cam); const A = norm(S, 'frown', [6.2, 0, 1.6], 42); const Mm = mk(S, MAILMAN, 'mailman', 'happy', [11.8, 0, 1.4], -46); E.key(9, 5, 8, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t);
      A.pose(ps(idle(t), talk(t), hit([[0.2, {}], [0.6, { lUp: 86, turn: -24, lean: 4 }], [1.3, { lUp: 74, turn: -10 }], [1.8, { lUp: 20, turn: 10 }]], t), look(lookAt(A, hd(Mm)), 0.4))); face(A, t, [[0, 'frown'], [d * 0.5, 'grumpy'], [d * 0.85, 'eyeroll']]);
      Mm.pose(ps(idle(t, 1, 3), { rFwd: 50 * (1 - sm(t, 0.2, 0.6)) }, hit([[0.9, {}], [1.2, { lean: -6, turn: 0 }], [1.6, { turn: -46, nod: 4 }]], t), look(lookAt(Mm, hd(A)), 0.4))); face(Mm, t, [[0, 'happy'], [0.9, 'gasp'], [1.5, 'nervous']]);
      if (k === 0) C(cam, q, [9.3, 4.2, 14.4], [9.1, 4.3, 13.2], [9.0, 3.1, 1.5], [9.0, 3.2, 1.5], 22); else faceCam(cam, q, hd(A), 30, { dist: 6.6, lens: 36, side: 0.6 }); }; },
  // 8 — A tiny woman popped out of my hedge. "Noted."
  //   Blocking: (a) leaves burst; Mrs. Quill shoots up out of the hedge to her waist, stamp over her head; Norm, on the path, jumps back. (b) her face over the leaves, deadpan: the stamp comes down — "Noted."
  //   Camera: (a) medium from the street, lens 22; (b) close-up, lens 38.
  (S, cam) => { const E = Q(S, cam); const A = norm(S, 'frown', [0.6, 0, 1.0], -62); const K = quill(S, 'flat', [-3.6, -3.4, -1.6], 12); const st = stamper(S, K); const B = burst(S, 16, 0x3f8a40, 0.26); B.fire([-3.6, 3.4, -1.4], 0.12); E.key(-2, 5, 6, 0.9); allow(S, ['quill', '*']);
    return (t, d) => { const [k, q] = seg(t, d, [0.46]); E.update(t); B.update(t); K.root.position.y = hn([[0.1, -3.4], [0.34, 1.75]], t); const sl = hn([[0.2, 0], [0.45, 1], [d * 0.66, 1], [d * 0.66 + 0.14, 0]], t, x => x * x);
      K.pose(ps(idle(t), st.pose(sl), t > d * 0.6 ? talk(t) : {}, { turn: 18, lUp: -4, lFwd: 50 })); st.upd(); face(K, t, [[0, 'flat'], [d * 0.6, 'stern']]);
      A.pose(ps(idle(t), hit([[0.12, {}], [0.34, { bob: 0.5, lean: -14, rUp: 60, lUp: 70 }], [0.7, { bob: 0, lean: -8, rUp: 30, lUp: 34 }]], t), look(lookAt(A, hd(K)), 0.5))); face(A, t, [[0, 'frown'], [0.14, 'gasp'], [d * 0.7, 'confused']]);
      if (k === 0) C(cam, q, [-1.6, 3.6, 11.0], [-1.6, 3.7, 9.9], [-1.6, 3.3, -1.2], [-1.6, 3.4, -1.2], 22); else C(cam, q, [-2.6, 4.9, 5.0], [-2.8, 4.9, 4.2], [-3.6, 4.5, -1.6], [-3.6, 4.5, -1.6], 38); }; },
  // 9 — Next morning, my office was on my front lawn.
  //   Blocking: (a) Norm in pyjamas opens his front door, yawning, into the shadow of something very large — his eyes climb. (b) from the grass behind him: nine storeys of DULL & SONS standing on his lawn, its shadow across his house.
  //   Camera: (a) close 3/4 at the door, lens 32; (b) worm's-eye tilt up the block, lens 18.
  (S, cam) => { const E = Q(S, cam, { office: true, time: 'morning' }); const A = norm(S, 'drowsy', [3.4, 0.5, -13.0], 0, true); E.key(4, 5, -8, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.45]); E.update(t); E.door(sm(t, 0, 0.4)); const up = sm(t, 0.45, 0.95);
      if (k === 0) { place(A, 3.4, 0.5, -13.0, -18); A.pose(ps(idle(t), { rUp: 60 * (1 - sm(t, 0.3, 0.6)), rFwd: 110 * (1 - sm(t, 0.3, 0.6)), nod: -22 * up, turn: -30 * up })); face(A, t, [[0, 'drowsy'], [0.5, 'eyebrow'], [0.85, 'bugeyes']]); C(cam, q, [5.6, 4.6, -6.4], [5.2, 4.8, -7.6], [3.4, 4.9, -13], [3.4, 5.0, -13], 32); }
      else { place(A, 1.6, 0, -4.0, -70); A.pose(ps(idle(t), { nod: -30, lean: -8, rUp: 24, lUp: 24 })); face(A, t, [[0, 'bugeyes']]); C(cam, q, [6.6, 0.9, 2.6], [6.0, 1.1, 1.6], [-13, 13, -7], [-14, 20, -7], 18); } }; },
  // 10 — All nine floors of it.
  //   Blocking: crane up the facade from Norm (tiny, slippers, mouth open) to the DULL & SONS sign on the roof and the clouds.
  //   Camera: rising, tilting, lens 20.
  (S, cam) => { const E = Q(S, cam, { office: true, time: 'morning' }); const A = norm(S, 'stunned', [-11.5, 0, 3.0], -30, true); S.userData.creep = 0;
    return (t, d) => { E.update(t); A.pose(ps(idle(t), { nod: -34, lean: -10, rUp: 22, lUp: 22 })); C(cam, t / d, [-9, 2.5, 16], [-7, 17, 26], [-16, 5, -2], [-17, 27, -4], 20); }; },
  // 11 — My boss waved from the window. "Norm! You're late."
  //   Blocking: (a) Mr. Dull on the first-floor balcony, waving, then tapping his wrist. (b) Norm below, in pyjamas, looking up at him; the face of a man doing the maths.
  //   Camera: (a) low angle from the lawn, lens 30; (b) close-up from above, lens 36.
  (S, cam) => { const E = Q(S, cam, { office: true, time: 'morning' }); const Bs = mk(S, DULL, 'boss', 'cheerful', [-17, 6.58, -1.05], 14); const A = norm(S, 'stunned', [-9.0, 0, 3.0], -42, true); E.key(-15, 9, 5, 1.2); E.key(-8, 5, 8, 0.8, 1); allow(S, ['boss', '*']);
    return (t, d) => { const [k, q] = seg(t, d, [0.58]); E.update(t);
      Bs.pose(ps(idle(t), talk(t), hit([[0, { lUp: 60 }], [0.25, { lUp: 150 }], [0.9, { lUp: 140 }], [1.15, { lUp: 20, lFwd: 60, rFwd: 70, rUp: -30, nod: 10 }]], t), t < 0.9 ? { lUp: Math.sin(t * 11) * 12 } : { rFwd: Math.sin(t * 16) * 5 }, { nod: 14, turn: 16 })); face(Bs, t, [[0, 'cheerful'], [1.0, 'stern']]);
      A.pose(ps(idle(t), { nod: -28, lean: -6 }, hit([[d * 0.6, {}], [d * 0.8, { rUp: 26, lUp: 26, tilt: 8 }]], t))); face(A, t, [[0, 'stunned'], [d * 0.7, 'appalled'], [d * 0.9, 'exhausted']]);
      if (k === 0) C(cam, q, [-12.5, 3.2, 11], [-13.2, 3.6, 9.4], [-17, 10.3, -1], [-17, 10.5, -1], 30); else C(cam, q, [-11.6, 7.4, 8.6], [-11.2, 7.2, 7.8], [-9, 4.5, 3.0], [-9, 4.5, 3.0], 36); }; },
  // 12 — At lunch I mumbled, "This sandwich is kind of small."
  //   Blocking: the bench at SAL'S SUBS. (a) Norm holds a sub the size of a thumb up to his glasses. (b) close: he mutters at it. Behind him the bin's lid lifts a crack.
  //   Camera: (a) medium, lens 30; (b) 3/4 close-up, lens 38.
  (S, cam) => { const E = Q(S, cam, { office: true }); const A = norm(S, 'eyebrow', [64, 0, -4.8], 6); sitOn(A, 1.6); const sb = new THREE.Group(); S.add(sb); const s = sub41(sb, 16); s.scale.setScalar(0.045); E.focus(64, -5); E.key(65, 5, 2, 0.8); allow(S, ['norm', '*']);
    return (t, d) => { const [k, q] = seg(t, d, [0.42]); E.update(t); A.pose(ps(SIT, idle(t), { rFwd: 92, rUp: -14, nod: 6 }, t > d * 0.4 ? talk(t, 0.7) : {}, hit([[d * 0.4, {}], [d * 0.55, { tilt: 8, turn: -8 }]], t))); face(A, t, [[0, 'eyebrow'], [d * 0.4, 'unimpressed'], [d * 0.8, 'frown']]); const p = pinky(A, 'R'); sb.position.set(p.x, p.y + 0.05, p.z + 0.2);
      if (k === 0) C(cam, q, [66.5, 3.8, 5.6], [66.0, 3.9, 4.6], [64, 4.0, -4.6], [64, 4.1, -4.6], 30); else C(cam, q, [66.2, 4.2, 2.2], [65.8, 4.2, 1.6], [64.2, 4.5, -4.4], [64.2, 4.5, -4.4], 36); }; },
  // 13 — "Noted."
  //   Blocking: Mrs. Quill rises out from behind the bin wearing its lid as a hat. Stamp. Gone again next shot.
  //   Camera: tight on the bin, lens 40.
  (S, cam) => { const E = Q(S, cam, { office: true }); const K = quill(S, 'flat', [59.5, -1.0, -6.4], 24); const st = stamper(S, K); const lid = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.18, 14), new THREE.MeshStandardMaterial({ color: 0x2a4a34, metalness: 0.4, roughness: 0.5 })); S.add(lid); E.focus(60, -5); E.key(61, 5, 1, 1.0); allow(S, ['quill', '*']);
    return (t, d) => { E.update(t); const y = hn([[0, -1.0], [0.2, 1.3]], t); K.root.position.y = y; K.pose(ps(idle(t), talk(t), st.pose(hn([[0.05, 1], [0.3, 1], [0.42, 0.05]], t, x => x * x)), { turn: 16 })); st.upd(); lid.position.set(59.5, y + 3.62, -6.4); lid.rotation.z = 0.12;
      C(cam, t / d, [62.2, 3.6, 2.2], [62.0, 3.7, 1.6], [59.6, 3.9, -6.2], [59.6, 4.0, -6.2], 40); }; },
  // 14 — They delivered the new one by truck.
  //   Blocking: a flatbed brakes at the kerb with a sandwich as long as a bus on its back; its shadow slides over Norm, who stands up off the bench.
  //   Camera: worm's-eye from the plaza, lens 20, a shake on the brake.
  (S, cam) => { const E = Q(S, cam, { office: true }); const A = norm(S, 'whoa', [63.6, 0, 1.4], 40); const tg = new THREE.Group(); S.add(tg); const tr = flatbed41(tg, { col: 0xd8362a }); const sb = sub41(tg, 16); sb.position.set(5, 2.6, 0); E.focus(66, 2); E.key(60, 4, 4, 0.8);
    return (t, d) => { E.update(t); const u = 1 - Math.pow(1 - clamp01(t / (d * 0.62)), 3); const x = lerp(128, 68, u); tg.position.set(x, 0, 7); tr.userData.roll(x); tg.rotation.z = -hn([[d * 0.62, 0], [d * 0.68, 0.03], [d * 0.9, 0]], t); sb.position.x = 5 - hn([[d * 0.62, 0], [d * 0.7, 0.9], [d, 0.6]], t);
      A.pose(ps(idle(t), { nod: -14, lean: -6 }, look(lookAt(A, [x, 6, 7]), 0.8), hit([[0.3, {}], [0.6, { rUp: 30, lUp: 34 }]], t))); face(A, t, [[0, 'whoa'], [d * 0.6, 'bugeyes']]); C(cam, t / d, [57.5, 1.3, -3.4], [58.4, 1.5, -2.6], [66, 4.6, 6], [67, 5.2, 7], 20); shake(cam, t, d * 0.62, 0.8); }; },
  // 15 — It took four men to lift the pickle.
  //   Blocking: four workers in hard hats carry one enormous pickle overhead across the plaza, knees buckling, the pickle see-sawing; Norm on the bench follows it with his whole head, tiny sandwich forgotten in his hand.
  //   Camera: low side-on track with them, lens 22.
  (S, cam) => { const E = Q(S, cam, { office: true }); const A = norm(S, 'stunned', [64, 0, -4.8], 6); sitOn(A, 1.6); const W = [0, 1, 2, 3].map(i => mk(S, WORKER(i), 'w' + i, ['wince', 'determined', 'frazzled', 'exhausted'][i], [70 - i * 2.9, 0, -0.4], -52)); const pg = new THREE.Group(); S.add(pg); pickle41(pg, 11); E.focus(64, -2); E.key(64, 5, 6, 0.9); allow(S, ['norm', '*'], ['w*', 'w*']);
    return (t, d) => { E.update(t); const x0 = 70.5 - t * 2.3; W.forEach((w, i) => { place(w, x0 - i * 2.9, 0, -0.4 + Math.sin(t * 3 + i) * 0.12, -52); w.pose(ps(walk(t + i * 0.2, 0.75, 16), { rUp: 150, lUp: 150, lean: 4, bob: Math.sin(t * 6 + i * 1.3) * 0.1, bodyTilt: Math.sin(t * 3 + i) * 3 })); });
      pg.position.set(x0 - 4.35, 7.25 + Math.sin(t * 6) * 0.1, -0.4); pg.rotation.z = Math.sin(t * 3) * 0.07; A.pose(ps(SIT, idle(t), { rFwd: 60, rUp: -10 }, look(lookAt(A, [x0 - 4, 7, -0.4]), 0.9))); face(A, t, [[0, 'stunned'], [d * 0.5, 'whoa']]);
      C(cam, t / d, [66.5, 1.8, 14.5], [64.5, 2.0, 14], [66.4, 4.6, -1.2], [63.6, 4.8, -1.2], 22); }; },
  // 16 — So I started complaining on purpose.
  //   Blocking: Norm struts down the pavement at us rubbing his hands, a new man; five steps behind him Mrs. Quill tiptoes from lamp post to lamp post with her stamp ready.
  //   Camera: backing away in front of him, lens 30.
  (S, cam) => { const E = Q(S, cam, { office: true }); const A = norm(S, 'sly', [20, 0, 0.6], 90); const K = quill(S, 'suspicious', [14, 0, 0.2], 90); const st = stamper(S, K); E.key(30, 5, 6, 0.9);
    return (t, d) => { E.update(t); const x = 22 + t * 4.4; place(A, x, 0, 0.6, 76); A.pose(ps(walk(t, 1.1, 26), { rFwd: 74, lFwd: 74, rUp: -26, lUp: -26, nod: -4 }, { rFwd: Math.sin(t * 12) * 6, lFwd: -Math.sin(t * 12) * 6 })); face(A, t, [[0, 'sly'], [d * 0.5, 'smug'], [d * 0.85, 'cheese']]); E.focus(x, 0); E.key(x + 5, 5, 6, 0.9);
      const kx = x - 7.5 - Math.max(0, Math.sin(t * 2.6)) * 1.2; place(K, kx + 1.5, 0, -2.6, 80); K.pose(ps(walk(t, 1.9, 14), st.pose(0.25), { lean: 10 })); st.upd(); C(cam, t / d, [x + 9.5, 4.3, 4.6], [x + 8.2, 4.4, 4.2], [x, 4.0, 0.6], [x, 4.1, 0.6], 30); }; },
  // 17 — "My car is too slow."
  //   Blocking: Norm beside his beige box of a car, jerks a thumb at it and gives it a little kick; it drops a hubcap.
  //   Camera: medium, slight push, lens 28.
  (S, cam) => { const E = Q(S, cam, { office: true }); const car = car41(S); car.g.position.set(-4, 0, 5.5); const A = norm(S, 'unimpressed', [3.2, 0, 7.6], 24); E.key(4, 5, 13, 0.9); const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.08, 12), new THREE.MeshStandardMaterial({ color: 0xc8ccd4, metalness: 0.7, roughness: 0.3 })); S.add(cap); allow(S, ['norm', '*']);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), talk(t), hit([[0.1, {}], [0.35, { rUp: 64, turn: 18 }], [0.7, { rUp: 50, turn: 6 }], [0.9, { rUp: 20, lLeg: 40 }], [1.1, { lLeg: 0 }]], t))); face(A, t, [[0, 'unimpressed'], [d * 0.7, 'grumpy']]); const u = Math.max(0, t - 0.95); cap.position.set(-1.1 + u * 1.5, Math.max(0.06, 1.0 - 4 * u * u), 7.9 + u * 1.2); cap.rotation.x = Math.PI / 2 * Math.max(0, 1 - u * 3); car.body.rotation.z = Math.sin(Math.max(0, t - 0.9) * 30) * 0.02 * Math.exp(-Math.max(0, t - 0.9) * 5);
      C(cam, t / d, [6.6, 3.9, 18], [6.0, 4.0, 16.6], [1.6, 3.9, 6.8], [1.8, 4.0, 6.8], 26); }; },
  // 18 — They strapped a rocket to it.
  //   Blocking: the same car, a rocket twice its length roped to the roof, Norm at the wheel screaming — it lights, squats, and is gone down Fuss Lane on a pillar of flame; the mailbox flag spins.
  //   Camera: low side-on, whip-pans after it, lens 22, rumble.
  (S, cam) => { const E = Q(S, cam, { office: true }); const car = car41(S); const A = norm(S, 'terror', [0, 0, 0], 90); ride(car, A); const rk = rocket41(car.body); rk.position.set(-0.6, 6.5, 0); rk.scale.setScalar(1.15); for (const x of [-2.6, 1.4]) { const r = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.08, 5, 20), new THREE.MeshStandardMaterial({ color: 0x8a6a3a })); r.position.set(x, 4.9, 0); r.rotation.y = Math.PI / 2; r.scale.set(1, 0.72, 1); car.body.add(r); } const P = puffs(S, 18); allow(S, ['norm', '*']);
    return (t, d) => { E.update(t); const go = Math.max(0, t - 0.32); const x = -4 + 46 * go * go * 2.2; car.g.position.set(x, 0, 5.5); car.spin(x); car.body.rotation.z = -sm(t, 0.1, 0.32) * 0.05 + sm(t, 0.32, 0.5) * 0.14; rk.userData.fire(sm(t, 0.08, 0.3), t); A.pose(ps(DRIVE, { lean: -14 * sm(t, 0.3, 0.5), nod: -10 })); face(A, t, [[0, 'worried'], [0.2, 'terror']]);
      P(t, tb => { const g = Math.max(0, tb - 0.32); return [-4 + 46 * g * g * 2.2 - 7, 5.5, 5.5]; }, sm(t, 0.1, 0.3)); E.flag(clamp01(Math.abs(Math.sin(Math.max(0, t - 0.5) * 9)) * (t > 0.5 ? 1 : 0))); E.focus(Math.min(x, 60), 4);
      const lx = lerp(-3, Math.min(x, 150), sm(t, 0.3, d)); C(cam, t / d, [4, 1.8, 20], [8, 2.0, 20.5], [lx, 4.4, 5.5], [lx, 4.4, 5.5], 22); rumble(cam, t, sm(t, 0.1, 0.4) * 1.6); }; },
  // 19 — "My paycheck is too small."
  //   Blocking: Norm on his lawn, pinching a cheque the size of a playing card by one corner, holding it at arm's length and squinting.
  //   Camera: close 3/4 push-in, lens 36.
  (S, cam) => { const E = Q(S, cam, { office: true }); const A = norm(S, 'eyebrow', [5.6, 0, -4.2], 14); const ch = form41(S, ['PAY', '$412.07'], { w: 1.0, h: 0.5, stand: true }); E.key(7, 5, 3, 0.9);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), talk(t), { rFwd: 112, rUp: -6 }, hit([[0.2, {}], [0.5, { lean: 8, nod: 6, tilt: -6 }], [1.2, { lean: 4, tilt: 4 }]], t))); face(A, t, [[0, 'eyebrow'], [d * 0.45, 'frown'], [d * 0.85, 'grumpy']]); hold(ch, A, 'R', [0, 0.25, 0.15]); ch.rotation.y = 0.3;
      faceCam(cam, t / d, hd(A), 14, { dist: 7.4, lens: 32, side: 1.0, push: 0.9, look: -0.9 }); }; },
  // 20 — The new check was the size of a billboard.
  //   Blocking: the new cheque stands on his lawn on timber props, taller than the house, FIXED stamped in the corner; Norm is a small man at the bottom of it looking up, then back at us.
  //   Camera: worm's-eye crane, lens 20.
  (S, cam) => { const E = Q(S, cam, { office: true }); const cg = new THREE.Group(); S.add(cg); check41(cg); cg.position.set(4, 0, -8); const A = norm(S, 'stunned', [-1.0, 0, -1.0], 170); E.key(0, 5, 5, 0.8);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), { nod: -30, lean: -8 }, hit([[d * 0.55, {}], [d * 0.8, { nod: 30 }]], t), t > d * 0.6 ? { turn: -70 * sm(t, d * 0.6, d * 0.85) } : {})); face(A, t, [[0, 'stunned'], [d * 0.7, 'flat']]); cg.rotation.x = Math.sin(t * 1.4) * 0.008;
      C(cam, t / d, [7.5, 1.3, 19], [6.5, 2.6, 21], [4.2, 6.2, -8], [4.0, 6.8, -8], 20); }; },
  // 21 — Same amount.
  //   Blocking: the amount box, three storeys up: $ 412.07.
  //   Camera: long-lens push-in, lens 46.
  (S, cam) => { const E = Q(S, cam, { office: true }); const cg = new THREE.Group(); S.add(cg); check41(cg); cg.position.set(4, 0, -8); S.userData.dof = false;
    return (t, d) => { E.update(t); C(cam, t / d, [11.4, 7.8, 11.5], [11.8, 8.4, 8.6], [11.9, 8.9, -7.8], [12.1, 8.95, -7.8], 36); }; },
  // 22 — "The neighbor's dog barks all night," I said. "Noted."
  //   Blocking: night. (a) Norm in pyjamas at the fence, jabbing a finger at Chester, who barks straight back at him. (b) between them Mrs. Quill's head rises over the pickets; stamp.
  //   Camera: (a) two-shot across the fence, lens 22; (b) close on her, lens 36.
  (S, cam) => { const E = Q(S, cam, { office: true, time: 'night' }); const A = norm(S, 'furious', [12.8, 0, -9.0], 52, true); const Dg = dog41(S); place(Dg, 20.6, 0, -9.6, -58); const K = quill(S, 'flat', [18.2, -3.4, -6.6], -40); const st = stamper(S, K); E.focus(16, -8); E.key(15, 5, -2, 1.0); E.key(19, 4, -3, 0.6, 1, 0xcfd8ff); allow(S, ['quill', '*']);
    return (t, d) => { const [k, q] = seg(t, d, [0.66]); E.update(t); Dg.update(t, { bark: 1, wag: 1, nod: -8 });
      A.pose(ps(idle(t), talk(t), hit([[0, { rFwd: 30 }], [0.25, { rFwd: 84, lean: 10 }], [0.7, { rFwd: 70, lean: 6 }], [0.95, { rFwd: 88, lean: 12 }]], t), { turn: 20 })); face(A, t, [[0, 'furious'], [d * 0.5, 'scold']]);
      K.root.position.y = hn([[d * 0.62, -3.4], [d * 0.72, 0.6]], t); K.pose(ps(idle(t), st.pose(hn([[d * 0.7, 1], [d * 0.84, 1], [d * 0.9, 0.05]], t, x => x * x)), t > d * 0.8 ? talk(t) : {}, { turn: 10 })); st.upd();
      if (k === 0) C(cam, q, [13.4, 3.0, 5.4], [13.6, 3.1, 4.4], [16.1, 2.9, -9.2], [16.1, 3.0, -9.2], 22); else C(cam, q, [15.2, 3.7, -0.4], [15.5, 3.7, -1.0], [18.2, 3.5, -6.6], [18.2, 3.5, -6.6], 36); }; },
  // 23 — They didn't stop the barking.
  //   Blocking: morning. Chester sits by his dog house, mouth shut, tail still. Norm leans over the fence with a hopeful thumbs-up. Chester clears his throat.
  //   Camera: low medium on the dog, Norm soft behind the pickets, lens 28.
  (S, cam) => { const E = Q(S, cam, { office: true, time: 'morning' }); const A = norm(S, 'eager', [14.9, 0, -6.4], 78); const Dg = dog41(S); place(Dg, 21.2, 0, -3.6, -30); E.focus(18, -5); E.key(19, 4, 3, 0.9);
    return (t, d) => { E.update(t); Dg.update(t, { wag: 0.1, nod: hn([[d * 0.55, 0], [d * 0.65, 14], [d * 0.75, -6], [d * 0.9, 0]], t), yaw: -10, talk: t > d * 0.6 && t < d * 0.8 ? 0.4 : 0 }); A.pose(ps(idle(t), { lean: 12, lFwd: 70, lUp: 10 }, look(lookAt(A, [21, 2.5, -3.6]), 0.7))); face(A, t, [[0, 'eager'], [d * 0.6, 'eyebrow']]);
      C(cam, t / d, [21.4, 2.2, 6.2], [21.2, 2.3, 5.0], [18.4, 2.9, -5.0], [18.4, 3.0, -5.0], 26); }; },
  // 24 — They taught him to talk.
  //   Blocking: Chester, close: "Good morning, Norm." Lips and eyebrows and everything. Behind the fence Norm's hopeful face falls off.
  //   Camera: close-up on the dog, lens 40.
  (S, cam) => { const E = Q(S, cam, { office: true, time: 'morning' }); const A = norm(S, 'eyebrow', [14.9, 0, -6.4], 78); const Dg = dog41(S); place(Dg, 21.2, 0, -3.6, -30); E.focus(18, -5); E.key(19, 4, 3, 0.9);
    return (t, d) => { E.update(t); Dg.update(t, { talk: 1, wag: 0.6, yaw: -14 + Math.sin(t * 3) * 6, tilt: Math.sin(t * 2.2) * 8, nod: -6 }); A.pose(ps(idle(t), { lean: 12 - 16 * sm(t, 0.3, 0.6), lFwd: 70 * (1 - sm(t, 0.3, 0.6)) })); face(A, t, [[0, 'eyebrow'], [0.35, 'stunned'], [d * 0.8, 'appalled']]);
      const h = Dg.headPos(); C(cam, t / d, [h.x - 2.4, h.y + 0.3, h.z + 6.6], [h.x - 2.0, h.y + 0.3, h.z + 5.6], [h.x - 0.3, h.y, h.z], [h.x - 0.3, h.y, h.z], 40); }; },
  // 25 — He talks all night now. Mostly about squirrels.
  //   Blocking: Norm's bedroom, 3 a.m. (a) Norm sits bolt upright in bed staring at nothing; in the window behind him Chester, up on his hind legs, is explaining something with one paw. (b) Norm's face: the eye twitch.
  //   Camera: (a) wide of bed + window, slow push, lens 22; (b) close-up, lens 38.
  (S, cam) => { const E = normRoom41(S, { time: 'night' }); S.userData.creep = 0; const A = norm(S, 'exhausted', [0, 0, 0], 90, true); inBed(A); const Dg = dog41(S); place(Dg, 2.6, 0, -8.5, 0); E.key(-1, 5.5, 1, 1.0); allow(S, ['norm', '*']);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.update(t); Dg.update(t, { up: 1, talk: 1, wave: 0.5 + 0.3 * Math.sin(t * 2.4), wag: 1, yaw: -20 + Math.sin(t * 1.6) * 10, tilt: Math.sin(t * 2.1) * 6 });
      A.pose(ps(BED, idle(t, 0.5), { turn: -34, nod: 2, tilt: Math.sin(t * 23) * (t % 1.1 < 0.25 ? 1.6 : 0) })); face(A, t, [[0, 'exhausted'], [d * 0.6, 'blank']]);
      if (k === 0) C(cam, q, [4.6, 5.2, 8.4], [4.0, 5.1, 7.0], [-1.6, 4.3, -6], [-1.6, 4.3, -6], 22); else C(cam, q, [0.6, 5.3, 1.0], [0.2, 5.2, 0.4], [-5.6, 5.0, -5.4], [-5.6, 5.0, -5.4], 38); }; },
  // 26 — "Norm. Norm. Are you awake, Norm?"
  //   Blocking: Chester's face fills the open window, head cocking at each "Norm"; in the foreground Norm drags the pillow over his head.
  //   Camera: from the bed toward the window, push-in, lens 32.
  (S, cam) => { const E = normRoom41(S, { time: 'night' }); S.userData.creep = 0; const A = norm(S, 'frazzled', [0, 0, 0], 90, true); inBed(A); const Dg = dog41(S); place(Dg, 2.6, 0, -8.5, 0); E.key(1.5, 5.5, -3, 1.0); E.key(-3, 5, 0, 0.7, 1); allow(S, ['norm', '*']);
    return (t, d) => { E.update(t); const n = Math.floor(t / (d / 3)); Dg.update(t, { up: 1, talk: 1, wag: 1, yaw: -26, tilt: [-12, 12, -6][n % 3] * sm(t % (d / 3), 0, 0.15), nod: 4 });
      const pu = sm(t, 0.3, 0.9); A.pose(ps(BED, idle(t, 0.5), { rFwd: 30 + 100 * pu, lFwd: 30 + 100 * pu, rUp: -20 * pu, lUp: -20 * pu, nod: 26 * pu, turn: -30 })); face(A, t, [[0, 'frazzled'], [d * 0.7, 'furious']]); E.pillow.position.set(lerp(-7.1, -5.5, pu), lerp(2.9, 6.0, pu), -5.4); E.pillow.rotation.z = Math.PI / 2 * pu;
      C(cam, t / d, [-2.4, 5.6, 2.6], [-1.6, 5.4, 1.2], [0.6, 4.7, -8], [1.0, 4.7, -8], 26); }; },
  // 27 — I yelled out my window, "Can I get some peace and quiet?"
  //   Blocking: night, from the lawn. (a) Norm leans out of his lit bedroom window and bellows at the whole street. (b) wide: the dark street, the moon, one small furious man in a yellow window — and the hedge.
  //   Camera: (a) low push-in, lens 30; (b) wide from the road, lens 20.
  (S, cam) => { const E = Q(S, cam, { office: true, time: 'night' }); const A = norm(S, 'yell', [-4.2, 0, -15.2], 0, true); E.key(-3.6, 5, -10, 1.0); allow(S, ['norm', '*']);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.update(t); A.pose(ps(idle(t), talk(t, 1.3), { lean: 22, rFwd: 118, lFwd: 118, rUp: -30, lUp: -30, nod: -8 }, hit([[0.2, {}], [0.5, { lean: 8, turn: -20 }], [1.3, { lean: 4, turn: 22 }], [2.2, { lean: 10, turn: 0 }]], t))); face(A, t, [[0, 'yell'], [d * 0.9, 'furious']]);
      if (k === 0) C(cam, q, [-1.8, 2.4, -6.0], [-2.4, 2.8, -7.4], [-4.2, 4.9, -14.4], [-4.2, 5.0, -14.4], 30); else C(cam, q, [3, 7.5, 16], [2, 7.2, 14], [-3, 5, -16], [-3, 5.2, -16], 22); shake(cam, t, 0.3, 0.3); }; },
  // 28 — From the dark, a tiny voice said, "Noted." [pause]
  //   Blocking: the hedge at night, Norm's lit window soft behind it. Two round lenses catch the light among the leaves; Mrs. Quill rises until only her eyes clear the top. The stamp falls somewhere in the dark: a red flash.
  //   Camera: very slow push-in from the road, lens 36.
  (S, cam) => { const E = Q(S, cam, { office: true, time: 'night' }); const A = norm(S, 'furious', [-4.2, 0, -15.2], 0, true); const K = quill(S, 'smug', [-5.0, -1.6, -1.6], 4); const fl = new THREE.PointLight(0xff3020, 0, 26, 1.4); fl.position.set(-5, 3, 0.6); S.add(fl); const kl = E.key(-4.4, 4.6, 2.2, 0.01, 0, 0xcfd8ff); allow(S, ['quill', '*'], ['norm', '*']);
    return (t, d) => { E.update(t); K.root.position.y = sml([[0.2, -1.6], [d * 0.5, 1.45]], t); K.pose(ps(idle(t, 0.4), t > d * 0.62 ? talk(t, 0.6) : {})); face(K, t, [[0, 'smug'], [d * 0.6, 'flat']]); kl.intensity = 22 * (0.2 + 0.5 * sm(t, 0.3, d * 0.6));
      A.pose(ps(idle(t), { lean: 14, turn: Math.sin(t * 1.4) * 34 })); face(A, t, [[0, 'furious'], [d * 0.6, 'confused']]); const u = t - d * 0.82; fl.intensity = u > 0 ? 26 * Math.exp(-u * 9) : 0;
      C(cam, t / d, [-4.2, 3.4, 10.5], [-4.6, 3.8, 7.6], [-5, 4.0, -1.6], [-5, 4.2, -1.6], 36); }; },
  // 29 — I woke up to nothing. No birds. No cars.
  //   Blocking: morning light, the same bed. (a) Norm sits up, listens left, listens right; lifts one side of his glasses. (b) the window: where the neighbour's house, the fence and the tree were — a bare plain to the horizon.
  //   Camera: (a) medium, lens 28; (b) push through the room at the window, lens 30.
  (S, cam) => { const E = normRoom41(S, { time: 'morning', gone: true }); S.userData.creep = 0; const A = norm(S, 'drowsy', [0, 0, 0], 90, true); inBed(A); E.key(-1, 5.5, 1, 0.8); allow(S, ['norm', '*']);
    return (t, d) => { const [k, q] = seg(t, d, [0.58]); E.update(t); A.pose(ps(BED, idle(t, 0.6), hit([[0, { lean: -16, nod: 10 }], [0.35, { lean: 0, nod: 0 }], [0.75, { turn: 30 }], [1.2, { turn: -50 }], [1.7, { turn: -30, tilt: 8 }]], t))); face(A, t, [[0, 'drowsy'], [0.5, 'eyebrow'], [1.1, 'suspicious']]);
      if (k === 0) C(cam, q, [1.6, 5.0, 3.6], [1.0, 4.9, 2.6], [-5.4, 4.6, -5.4], [-5.4, 4.6, -5.4], 28); else C(cam, q, [1.6, 5.0, 3.0], [2.3, 5.0, -3.4], [2.6, 4.8, -20], [2.6, 4.6, -20], 30); }; },
  // 30 — I opened my front door.
  //   Blocking: the door swings out; Norm in the doorway, pyjamas, mid-yawn — which stops halfway.
  //   Camera: close push-in on the doorway, lens 34.
  (S, cam) => { const E = Q(S, cam, GONE); const A = norm(S, 'drowsy', [3.4, 0.5, -13.4], 0, true); E.key(4.5, 5, -8, 0.9); S.userData.creep = 2;
    return (t, d) => { E.update(t); E.door(hn([[0, 0], [0.5, 1]], t)); place(A, 3.4, 0.5, lerp(-14.6, -13.2, sm(t, 0.2, 0.7)), 0); A.pose(ps(idle(t), t < 0.7 ? walk(t, 0.8, 14) : {}, { rFwd: 120 * (1 - sm(t, 0.5, 0.8)), rUp: -20 * (1 - sm(t, 0.5, 0.8)) }, hit([[0.7, {}], [0.9, { lean: -8, nod: -6 }]], t))); face(A, t, [[0, 'drowsy'], [0.75, 'stunned']]);
      C(cam, t / d, [4.6, 4.9, -6.6], [4.2, 5.0, -8.0], [3.4, 5.0, -13.4], [3.4, 5.1, -13.4], 34); }; },
  // 31 — The town was leaving.
  //   Blocking: over Norm's shoulder from his doorstep: no street, no neighbours — a bare cracked plain with pale rectangles where the houses stood, and a line of flatbed trucks carrying every one of them into the low morning sun.
  //   Camera: over-the-shoulder, rising to clear his head, lens 20.
  (S, cam) => { const E = Q(S, cam, GONE); const A = norm(S, 'stunned', [4.8, 0, -8.2], -72, true); const Cv = convoy(S); S.userData.dof = false; S.userData.creep = 0;
    return (t, d) => { E.update(t); Cv.update(t, -8); A.pose(ps(idle(t), { rUp: 20 + 14 * sm(t, 0.2, 0.6), lUp: 20 + 14 * sm(t, 0.3, 0.7), lean: -6 })); C(cam, t / d, [10.8, 5.4, -7.6], [10.4, 6.2, -7.4], [-60, 4, 3], [-60, 4, 4], 20); }; },
  // 32 — Every house, on the back of a truck.
  //   Blocking: alongside the convoy at speed: a blue house with its window boxes still on, a neighbour sitting on the edge of the flatbed swinging her legs and waving goodbye, the next house behind, the sun ahead.
  //   Camera: low tracking shot racing beside the trucks, lens 22.
  (S, cam) => { const E = Q(S, cam, GONE); const Cv = convoy(S); const Nb = mk(S, NEIGH[0], 'nb', 'cheerful', [0, 0, 0], 0); Cv.T[2].g.add(Nb.root); Nb.root.position.set(11.4, 1.1, 3.2); const N2 = mk(S, NEIGH[3], 'nb2', 'happy', [0, 0, 0], 0); Cv.T[3].g.add(N2.root); N2.root.position.set(11.0, 1.1, 3.2); S.userData.dof = false; S.userData.creep = 0; allow(S, ['nb*', '*']);
    return (t, d) => { E.update(t); Cv.update(t, 40, 10); const X = 40 - 68 - 10 * t; E.focus(X, 6); Nb.pose(ps(SIT, idle(t), { rUp: 150, rLeg: 90 + Math.sin(t * 5) * 14, lLeg: 90 - Math.sin(t * 5) * 14 }, { rUp: Math.sin(t * 9) * 12 })); N2.pose(ps(SIT, idle(t, 1, 2), { lUp: 140 + Math.sin(t * 8) * 12 }));
      C(cam, t / d, [X + 20, 2.0, 25], [X + 15, 2.4, 23], [X + 3, 6.0, 7], [X + 1, 6.2, 7], 20); rumble(cam, t, 0.5); }; },
  // 33 — The dog waved from the last one. "Bye, Norm."
  //   Blocking: the last truck: the pink house, the dog house — and Chester on the tailboard, up on his hind legs, waving one paw as it pulls away from us.
  //   Camera: chasing the tailboard and losing, lens 32.
  (S, cam) => { const E = Q(S, cam, GONE); const Cv = convoy(S, 4); const Dg = dog41(S); Cv.T[0].g.add(Dg.root); Dg.root.position.set(11.6, 2.6, 0.4); Dg.root.rotation.y = 62 * D; S.userData.creep = 0;
    return (t, d) => { E.update(t); Cv.update(t, 30, 10); const X = 30 - 10 * t; E.focus(X, 6); Dg.update(t, { up: 0.85, wave: 1, talk: t > 0.9 ? 1 : 0, wag: 1, yaw: 10, tilt: Math.sin(t * 2) * 6 }); const cx = 30 + 21.5 - 5.2 * t;
      C(cam, t / d, [cx, 4.6, 13.2], [cx, 4.8, 13.0], [X + 12, 5.3, 7.4], [X + 12, 5.3, 7.4], 32); rumble(cam, t, 0.4); }; },
];
