// Episode 053 (The Troll Caught My Bus) — lines 36–69: ping, the fall, the catch, the toll, the other hand, three hundred years, the bench, the joke, the hug.
import * as THREE from 'three';
import { idle, walk, run, D, camPath as C, seg, hit, talk, lookAt, anticipate, POSES, SIT, sitOn, pinky, goldCoin, goldSack, car41, crowd33, shoe53, label53, chalk53, cup53, teacup51, burst44, dust44, gravel44 } from '../../engine/kit.js';
import { trudy, mayor, towns, mk, ps, ramp, sm, lerp, lerp3, place, faceCam, hd, hw, hn, sml, shake, look, face, V, hold, allow, W, gary, geye, busRig, DRIVE, DENTIST, crowdP, G53, GX, GZ, GY, GS, GHEAD } from './common.js';
import { GATE, STOP, fistTop, glook, gcu, tcu, two } from './shots_a.js';

const NB = { newBridge: true, toll: ['TOLL TODAY', 'NOTHING'] };
const BX = -6;                                                    // where the bus is on the rope bridge when it goes
// the bus riding on Gary's right forearm (parented to the arm: it follows every pose)
const onArm = (S, A, f, pax = 2) => { const R = busRig(S, f, { pax, parent: A.armR }); R.B.g.scale.setScalar(1 / GS); R.B.g.position.set(0, -1.28, 0.5); R.B.g.rotation.x = Math.PI / 2; allow(S, ['gary', 'trudy'], ['gary', 'pax*'], ['trudy', 'pax*']); return R; };
const HOLD = { rFwd: 95, lean: 1 };
const broke = (S, cam, time = 'golden', o = {}) => { const E = W(S, cam, time, { ...NB, ...o }); E.nb.snap(1); return E; };
const PANIC = (t, i = 0) => ({ ...SIT, rUp: 140 + Math.sin(t * 14 + i) * 20, lUp: 140 + Math.cos(t * 13 + i) * 20, turn: Math.sin(t * 9 + i) * 20 });
const bolt = (S) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.5, 8), new THREE.MeshStandardMaterial({ color: 0xd0d4da, metalness: 0.9, roughness: 0.3 })); S.add(m); return m; };
// the talking spot on the deck after the rescue: Trudy stands 3/4 to a camera on the far-bank side, Gary's face behind her
const TALK = [-3.6, 0, 1.0];
const talkCam = (cam, p, lens = 22) => C(cam, p, [-15.6, 4.4, 11.4], [-14.8, 4.6, 10.6], [-6.1, 5.6, -1], [-6.1, 5.8, -1], lens - 2);
const nameTag = (A) => { const tg = chalk53(['HELLO, MY NAME IS', 'GARY'], { w: 0.74, h: 0.5, bg: '#d8342a', fg: '#ffffff', frame: false }); tg.position.set(-0.45, 1.35, 0.53); A.body.add(tg); return tg; };

export const SHOTS_B = [
  // 36 — Halfway over, something went ping.
  //   Blocking: (a) one shiny bolt pops out of a rope post right beside the bus wheel and spins away. (b) Trudy freezes at the wheel; only her eyes move.
  //   Camera: (a) tight low on the plank edge + wheel (lens 34); (b) close through the windscreen (lens 38).
  (S, cam) => { const E = W(S, cam, 'golden', NB); const A = gary(S, 'worried'); const R = busRig(S, 'nervous', { pax: 3 }); const b = bolt(S); const y0 = E.nb.y(BX);
    return (t, d) => { E.update(t, cam); const [k, p] = seg(t, d, [0.5]); R.at(BX, G53.nbZ, y0 + 0.1); R.A.pose(ps(DRIVE, { turn: k ? hn([[d * 0.5, 0], [d * 0.5 + 0.3, 30]], t) : 0 })); face(R.A, t, [[0, 'nervous'], [d * 0.5, 'gasp']]); R.P.forEach(a => a.pose(SIT)); A.U(t, { rFwd: 30, ...glook(A, [BX, 2, 8], 0.8) });
      const u = Math.max(0, t - d * 0.16); b.position.set(BX - 5.2 - u * 3, y0 + 2.4 + u * 9 - u * u * 14, G53.nbZ + 1.6 + u * 2); b.rotation.set(u * 20, 0, u * 14); b.visible = k === 0;
      if (k === 0) C(cam, p, [BX - 8.6, y0 + 1.6, G53.nbZ + 6], [BX - 8.2, y0 + 1.8, G53.nbZ + 5.4], [BX - 4.8, y0 + 1.8, G53.nbZ + 1.2], [BX - 4.8, y0 + 2.2, G53.nbZ + 1.2], 34); else tcu(cam, p, R, { lens: 38 }); }; },
  // 37 — Then everything went ping.
  //   Blocking: the whole rope bridge: bolts fire off it like popcorn, ropes whip, the planks ripple from both ends toward the bus; the passengers' arms go up.
  //   Camera: wide from the front and a little above, shaking harder and harder (lens 22).
  (S, cam) => { const E = W(S, cam, 'golden', NB); const A = gary(S, 'gasp'); const R = busRig(S, 'terror', { pax: 3 }); const bs = [...Array(9)].map(() => bolt(S)); const sp = burst44(S, 50, 0xfff0c0);
    return (t, d) => { E.update(t, cam); const y0 = E.nb.y(BX); R.at(BX, G53.nbZ, y0 + 0.1 + Math.sin(t * 30) * 0.12 * (t / d)); R.B.g.rotation.z = Math.sin(t * 17) * 0.06 * (t / d); R.A.pose(PANIC(t)); R.P.forEach((a, i) => a.pose(PANIC(t, i + 1))); E.nb.snap(sm(t, d * 0.7, d) * 0.06); E.nb.g.position.y = Math.sin(t * 26) * 0.1 * (t / d);
      bs.forEach((b, i) => { const t0 = 0.1 + i * d * 0.09; const u = Math.max(0, t - t0); const x = -24 + i * 6; b.visible = u > 0; b.position.set(x + Math.sin(i * 3) * u * 3, 2.2 + u * 11 - u * u * 13, G53.nbZ + (i % 2 ? 1.6 : -1.6) + u * (i % 2 ? 3 : -3)); b.rotation.set(u * 20, 0, u * 12); });
      A.U(t, { rFwd: 40, lean: 6, ...glook(A, [BX, 2, 8], 0.9) }); sp(t, [BX, 2, G53.nbZ], d * 0.5, { speed: 14, size: 0.5 }); C(cam, t / d, [3, 8, 37], [1, 7.4, 34], [-5, 2.4, 8], [-5.4, 2.4, 8], 22); cam.position.x += Math.sin(t * 50) * 0.12 * (t / d); cam.position.y += Math.sin(t * 43) * 0.1 * (t / d); }; },
  // 38 — Dentists should not build bridges.
  //   Blocking: the plaza end. The cousin hides the giant toothbrush behind his back and whistles at the sky; the mayor turns her whole body to glare at him.
  //   Camera: medium two-shot from the plaza, small push on the cousin (lens 26).
  (S, cam) => { const E = W(S, cam, 'golden', NB); E.focus(36, 10); const Dn = mk(S, DENTIST, 'dentist', 'nervous', [39.4, 0, G53.nbZ + 2.6], 46), M = mayor(S, 'stern', [34.9, 0, G53.nbZ + 3.6], 62);
    return (t, d) => { E.update(t, cam); Dn.pose(ps(idle(t), { rFwd: -30, lFwd: -30, rUp: 10, lUp: 10, turn: -hn([[0, 0], [0.4, 16]], t), nod: -hn([[0, 0], [0.4, 12]], t), tilt: Math.sin(t * 3) * 6 })); face(Dn, t, [[0, 'nervous'], [0.5, 'ooh']]); M.pose(ps(idle(t), POSES.hips, glook(M, hd(Dn), 0.5), { lean: hn([[0.2, 0], [0.6, 8]], t) })); face(M, t, [[0, 'stern'], [d * 0.5, 'furious']]);
      C(cam, t / d, [44.6, 3.8, 20.4], [43.8, 4, 19.4], [37.2, 4, G53.nbZ], [37, 4.1, G53.nbZ], 26); }; },
  // 39 — The bus dropped. I screamed. So did the bus.
  //   Blocking: (a) the rope bridge parts in the middle: both halves swing away and the bus drops out of the gap, nose first. (b) inside the falling bus: Trudy, mouth as wide as the windscreen; the horn is going.
  //   Camera: (a) from low in the gorge looking up at the bus falling toward us (lens 22); (b) riding with the bus, close on Trudy, sky streaking (lens 34).
  (S, cam) => { const E = W(S, cam, 'golden', NB); const A = gary(S, 'terror'); const R = busRig(S, 'yell', { pax: 3 }); R.P.forEach(a => a.setFace('terror')); const grv = gravel44(S, 24);
    return (t, d) => { E.update(t, cam); const [k, p] = seg(t, d, [0.52]); E.nb.snap(sm(t, 0, 0.55)); const u = Math.max(0, t - 0.12); const y = E.nb.y(BX) - Math.min(15, u * u * 13); R.at(BX - u * 2, G53.nbZ - Math.min(6, u * 6), y); R.B.g.rotation.z = -Math.min(0.5, u * 0.7); R.B.g.rotation.x = -Math.min(0.3, u * 0.4); R.A.pose(PANIC(t)); R.P.forEach((a, i) => a.pose(PANIC(t, i + 1)));
      A.U(t, { rFwd: hn([[0, 30], [0.5, 100]], t), lean: hn([[0, 0], [0.6, 24]], t), ...glook(A, [BX, y, 6], 0.9) }); grv(t, [[BX - 4, 0, G53.nbZ], [BX + 4, 0, G53.nbZ]], 1, { fall: 30, floor: -44, spread: 3 });
      if (k === 0) { C(cam, p, [2, -17, 28], [1, -16, 26], [BX, -2, 9], [BX - 1, -5, 7], 22); shake(cam, t, 0.1, 1.2, 0.5); } else { tcu(cam, p, R, { lens: 34, dx: -7 }); cam.position.y += Math.sin(t * 40) * 0.08; } }; },
  // 40 — And a giant green hand caught us.
  //   Blocking: a forearm the size of a tree trunk sweeps in under the bus through the gap in the parapet (frame 0: impact) — the bus bounces once on it and sits there, rocking. Dust. Gary, leaning far over his bridge, holds his breath.
  //   Camera: low from the far-bank side, the arm coming straight through frame; hard shake on the catch, then still (lens 24).
  (S, cam) => { const E = broke(S, cam); const A = gary(S, 'wince'); const R = onArm(S, A, 'terror', 3); const dust = dust44(S, 20);
    return (t, d) => { E.update(t, cam); A.U(t, { rFwd: hn([[0, 92], [0.16, 120], [0.3, 108], [0.6, 114]], t), lean: hn([[0, 28], [0.3, 25], [d, 22]], t), ...glook(A, R.head(), 0.6) }); face(A, t, [[0, 'wince'], [d * 0.5, 'gasp']]); R.A.pose(PANIC(t, 0)); R.P.forEach((a, i) => a.pose(PANIC(t, i + 1))); face(R.A, t, [[0, 'terror'], [d * 0.6, 'stunned']]);
      const h = R.head(); dust(t, [h[0], h[1] - 4, h[2]], 0.12, 6, 0.9); C(cam, t / d, [-27, 1.6, 15], [-25.6, 2.4, 14], [-14, 5.2, 0], [-14, 6, 0], 24); shake(cam, t, 0.14, 2, 0.6); }; },
  // 41 — He lifted my bus up to his face.
  //   Blocking: the forearm rises, the bus riding on it like a toy on a tray, until Trudy at her windscreen is level with one enormous eye. He straightens up. They look at each other.
  //   Camera: wide from the front, rising with the bus, pushing in (lens 24). (Also the hook: frame 0 is the bus already on the arm, moving up.)
  (S, cam) => { const E = broke(S, cam); const A = gary(S, 'stern'); const R = onArm(S, A, 'terror', 3);
    return (t, d) => { E.update(t, cam); const u = sm(t, 0, d * 0.75); A.U(t, { rFwd: lerp(114, 95, u), lean: lerp(22, 1, u), turn: -lerp(10, 30, u), nod: lerp(14, 4, u) }); face(A, t, [[0, 'stern']]); R.A.pose(ps(SIT, { rUp: 110, lUp: 110, turn: 40, bob: Math.sin(t * 30) * 0.03 })); face(R.A, t, [[0, 'terror'], [d * 0.7, 'stunned']]); R.P.forEach((a, i) => a.pose(PANIC(t, i + 1)));
      C(cam, t / d, [-13, 5.5, 30], [-11.6, 8, 26], [-11, 6.4, -3], [-11, 8.6, -3], 24); }; },
  // 42 — "Toll."
  //   Blocking: Gary, enormous, deadpan, eyes on the bus.
  //   Camera: low close-up on his face, push (lens 34).
  (S, cam) => { const E = broke(S, cam); const A = gary(S, 'stern'); const R = onArm(S, A, 'stunned', 3);
    return (t, d) => { E.update(t, cam); A.U(t, { ...HOLD, turn: -30, nod: 4, ...talk(t, 0.6) }); R.A.pose(SIT); R.P.forEach(a => a.pose(SIT)); C(cam, t / d, [GX + 4.6, 7.4, 13], [GX + 4, 7.6, 12], [GX, 8.7, GZ + 2.5], [GX, 8.7, GZ + 2.5], 34); }; },
  // 43 — "Anything! What do you want?"
  //   Blocking: Trudy in the bus on his arm, both hands up off the wheel, pleading through the windscreen; passengers nod frantically behind her.
  //   Camera: close through the windscreen, the sky and his shoulder behind (lens 36).
  (S, cam) => { const E = broke(S, cam); const A = gary(S, 'stern'); const R = onArm(S, A, 'frazzled', 3);
    return (t, d) => { E.update(t, cam); A.U(t, { ...HOLD, turn: -30, ...(t < 0.42 ? talk(t, 0.6) : {}) }); R.A.pose(ps(SIT, hit([[0, { rUp: 60, lUp: 60 }], [0.25, { rUp: 140, lUp: 140 }], [d * 0.5, { rFwd: 80, lFwd: 80, rUp: 30, lUp: 30 }]], t), talk(t, 1.2), { turn: 34 })); face(R.A, t, [[0, 'yell'], [d * 0.4, 'frazzled']]); R.P.forEach((a, i) => a.pose(ps(SIT, { nod: Math.sin(t * 14 + i) * 14 })));
      if (t < 0.42) C(cam, 0.7 + t * 0.5, [GX + 4.6, 7.4, 13], [GX + 4, 7.6, 12], [GX, 8.7, GZ + 2.5], [GX, 8.7, GZ + 2.5], 34); else tcu(cam, t / d, R, { lens: 36, dx: -6.4, dz: 2.4 }); }; },
  // 44 — He thought about it for a long time.
  //   Blocking: Gary's eyes drift up to the sky. A bird lands on his tiny hat. A second bird. Trudy, on the arm, checks her watch.
  //   Camera: (a) close on the thinking face (lens 34); (b) wide: giant, bus, sunset clouds (lens 22).
  (S, cam) => { const E = broke(S, cam); const A = gary(S, 'thinking'); const R = onArm(S, A, 'confused', 3); const bm = new THREE.MeshStandardMaterial({ color: 0x2a2a30 }); const bd = [0, 1].map(i => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.42, 8, 6), bm); const hd2 = new THREE.Mesh(new THREE.SphereGeometry(0.26, 8, 6), bm); hd2.position.set(0.3, 0.36, 0); b.add(hd2); S.add(b); return b; });
    return (t, d) => { E.update(t, cam); const [k, p] = seg(t, d, [0.5]); A.U(t, { ...HOLD, turn: hn([[0, -30], [0.5, -6]], t), nod: -hn([[0, 0], [0.6, 14]], t), tilt: 7 }); R.A.pose(ps(SIT, { lFwd: 96, lUp: -30, nod: 22 })); R.P.forEach(a => a.pose(SIT));
      bd.forEach((b, i) => { const t0 = d * (0.2 + i * 0.3); const u = sm(t, t0 - 0.5, t0); b.position.set(GX + 1 + i * 1.6 + (1 - u) * 10, GY + 5.62 * GS + 0.3 + (1 - u) * 6 + (u >= 1 ? Math.abs(Math.sin(t * 9)) * 0.1 : 0), GZ - 0.3 + i * 0.5); });
      if (k === 0) gcu(cam, p, { sx: 2.6, y: 7.6, lens: 32, ly: 9.4 }); else C(cam, p, [-9, 6, 34], [-9.6, 6.6, 32], [-10, 7.4, -3], [-10, 7.6, -3], 22); }; },
  // 45 — "How was your day?"
  //   Blocking: his eyes come back down to her. The stern face goes; what is left is shy. He asks it very quietly for someone sixty feet tall.
  //   Camera: close on his face from Trudy's side, slow push (lens 36).
  (S, cam) => { const E = broke(S, cam); const A = gary(S, 'nervous'); const R = onArm(S, A, 'confused', 3);
    return (t, d) => { E.update(t, cam); A.U(t, { ...HOLD, turn: -28, nod: hn([[0, 0], [0.4, 10]], t), tilt: -5, ...talk(t, 0.6) }); face(A, t, [[0, 'nervous'], [d * 0.7, 'blush']]); R.A.pose(SIT); R.P.forEach(a => a.pose(SIT)); C(cam, t / d, [GX - 3.4, 8.6, 12.6], [GX - 3, 8.7, 11.2], [GX, 8.7, GZ + 2.5], [GX, 8.7, GZ + 2.5], 36); }; },
  // 46 — That's when I saw his other hand.
  //   Blocking: (a) Trudy leans out of her window and looks past his chin, down. Her face changes. (b) her view: his left shoulder, the arm running down behind the old bridge — the camera follows it down, under the deck…
  //   Camera: (a) close on Trudy (lens 36); (b) from high over the parapet, tilting down the arm into the shadow (lens 24).
  (S, cam) => { const E = broke(S, cam); const A = gary(S, 'blush'); const R = onArm(S, A, 'confused', 3);
    return (t, d) => { E.update(t, cam); const [k, p] = seg(t, d, [0.45]); A.U(t, { ...HOLD, turn: -28, nod: 8 }); R.A.pose(ps(SIT, { turn: hn([[0, 40], [0.4, -16]], t), lean: 8, nod: hn([[0, 0], [0.4, 22]], t) })); face(R.A, t, [[0, 'confused'], [d * 0.35, 'gasp']]); R.P.forEach(a => a.pose(SIT));
      if (k === 0) tcu(cam, p, R, { lens: 36, dx: -6.4, dz: 2.6 }); else C(cam, p, [5, 5, 15], [6.5, -5, 15.5], [0.5, 3, -7], [0, -5.4, -1], 24); }; },
  // 47 — It was under the old bridge. Holding it up.
  //   Blocking: from below: the two stone halves of the old bridge meet over nothing — on one broken stump of pillar, sitting on a green fist. Grit sifts down past it. The knuckles are mossy.
  //   Camera: low in the gorge looking up, slow push toward the fist; the sky and the tiny bus on his other arm far above (lens 22).
  (S, cam) => { const E = broke(S, cam); const A = gary(S, 'blush'); const R = onArm(S, A, 'gasp', 3); const grv = gravel44(S, 14); E.key(4, -9, 9, 5, 1, 0xffe0c0).distance = 40;
    return (t, d) => { E.update(t, cam); A.U(t, { ...HOLD, turn: -20, nod: 10 }); R.A.pose(SIT); R.P.forEach(a => a.pose(SIT)); grv(t, [[0.6, -2.2, 2.4], [-0.8, -2.2, 2.8]], 1, { fall: 26, floor: -44, spread: 1.4 });
      C(cam, t / d, [9.5, -13, 19], [7.6, -11.4, 15.4], [0, -4.6, 0], [0, -4.2, 0], 22); }; },
  // 48 — There's no middle pillar. There never was.
  //   Blocking: the whole span from far out: two stone arms reaching for each other across the gorge, one fist between them, and a hundred feet of air down to a foundation nobody finished.
  //   Camera: very wide from the front, tilting down from the fist to the river (scale shot, lens 20).
  (S, cam) => { const E = broke(S, cam); const A = gary(S, 'blush'); const R = onArm(S, A, 'gasp', 3);
    return (t, d) => { E.update(t, cam); A.U(t, { ...HOLD, turn: -20, nod: 10 }); R.A.pose(SIT); R.P.forEach(a => a.pose(SIT)); C(cam, t / d, [8, -6, 76], [6, -12, 70], [0, -2, 0], [0, -20, 0], 20); }; },
  // 49 — The builders ran out of stone, three hundred years ago.
  //   Blocking: flashback, warm and faded. Two builders in hard hats on the bridge beside an empty stone cart, shrugging at each other. Behind them, unnoticed, a helpful green face rises over the parapet and one fist goes up: me, I'll do it.
  //   Camera: medium on the builders, Gary appearing over their shoulders; push (lens 24).
  (S, cam) => { const E = W(S, cam, 'golden'); S.userData.look = 'flash'; const A = gary(S, 'eager'); const B1 = mk(S, { ...crowdP(1), outfit: ['hardhat', 'vest'] }, 'b1', 'confused', [-3.4, 0, 1.6], 24), B2 = mk(S, { ...crowdP(6), outfit: ['hardhat', 'overalls'] }, 'b2', 'frown', [2.6, 0, 1.2], -24);
    const cart = new THREE.Group(); S.add(cart); cart.position.set(7.4, 0, 0.4); const wd = new THREE.MeshStandardMaterial({ color: 0x8a5a30, roughness: 0.9 }); const bd = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.2, 2.4), wd); bd.position.y = 1.3; cart.add(bd); for (const z of [-1.3, 1.3]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.2, 14), wd); w.rotation.x = Math.PI / 2; w.position.set(0, 0.8, z); cart.add(w); }
    return (t, d) => { E.update(t, cam); A.root.position.y = GY - 9 + sm(t, d * 0.25, d * 0.6) * 9; A.U(t, { rFwd: hn([[d * 0.55, 30], [d * 0.8, 150]], t), ...glook(A, [0, 3, 6], 0.4) }); A.H.g.visible = false; face(A, t, [[0, 'eager'], [d * 0.7, 'cheerful']]);
      B1.pose(ps(idle(t), hit([[0, {}], [0.4, POSES.shrug]], t), glook(B1, hd(B2), 0.5))); B2.pose(ps(idle(t, 1, 2), hit([[0.3, {}], [0.7, POSES.shrug]], t), glook(B2, hd(B1), 0.5))); C(cam, t / d, [2, 3.8, 17], [1.4, 4.2, 15.6], [-1.6, 4.6, -1], [-2, 5.2, -1], 24); }; },
  // 50 — So he's stood there ever since. Holding.
  //   Blocking: dusk, the sun low behind him: one giant silhouette under a bridge, the little bus on his raised arm, long shadows down the gorge, birds going home.
  //   Camera: wide and low from the front, slow crane up into the sunset (lens 22).
  (S, cam) => { const E = broke(S, cam, 'dusk', { sun: [-40, 26, -300] }); const A = gary(S, 'softsmile', { k: 16 }); const R = onArm(S, A, 'softsmile', 3);
    return (t, d) => { E.update(t, cam); A.U(t, { ...HOLD, turn: -24, nod: 6 }); R.A.pose(SIT); R.P.forEach(a => a.pose(SIT)); C(cam, t / d, [2, 1.6, 30], [0, 4.6, 27], [-8, 6, -4], [-8, 7.4, -4], 22); }; },
  // 51 — The toll was never about the coin.
  //   Blocking: the ledge under the bridge by day: jar after jar of coins, dusty, cobwebbed, never spent; one coin rolls off the last jar and falls into the gorge, unnoticed.
  //   Camera: close slide along the jars (lens 32).
  (S, cam) => { const E = broke(S, cam); const c = goldCoin(S, 0.34); E.key(-25, -5, -8, 3, 1, 0xffe0b0);
    return (t, d) => { E.update(t, cam); const u = Math.max(0, t - d * 0.4); c.position.set(-28.6 + u * 2.2, G53.ledge + 1.2 - Math.max(0, u - 0.25) * Math.max(0, u - 0.25) * 12, -6); c.rotation.z = Math.PI / 2; c.rotation.x = u * 9; C(cam, t / d, [-24.4, -7.4, -4.2], [-24.6, -7.4, -6.6], [-29.2, -8.3, -8], [-29.2, -8.3, -10.5], 32); }; },
  // 52 — It just made people stop. For one minute.
  //   Blocking: memory. A woman drops her coin on the fist without looking up and is already walking; behind her Gary's whole face lights up — he lifts the fist in a tiny wave — and falls again as she goes.
  //   Camera: medium from the front, the walker crossing frame, his face above (lens 24).
  (S, cam) => { const E = W(S, cam, 'golden'); S.userData.look = 'flash'; const A = gary(S, 'cheerful'); const P = towns(S, 2, 'flat', [-9, 0, 1.2], 90, true);
    return (t, d) => { E.update(t, cam); const x = lerp(-9.5, -2, sm(t, d * 0.2, d)); place(P, x, 0, 1.4, 60); P.pose(ps(t > d * 0.2 ? walk(t, 1.3, 30) : idle(t), { nod: 14 })); A.U(t, { rFwd: 72 + hn([[d * 0.25, 0], [d * 0.45, 26], [d * 0.6, 14], [d * 0.72, 26], [d * 0.95, 0]], t), ...glook(A, hd(P), 0.7) }); face(A, t, [[0, 'cheerful'], [d * 0.8, 'frown']]);
      C(cam, t / d, [-3, 3.4, 18.5], [-2.4, 3.8, 17], [-6.6, 4.5, -2], [-6, 4.8, -2], 24); }; },
  // 53 — So I told him about my day.
  //   Blocking: the bus is parked safe on the old bridge. Trudy stands on the deck under his chin, telling it with both hands — the size of a pothole, a turn too sharp — and he hangs on every word, nodding.
  //   Camera: two-shot from the far-bank side, Trudy 3/4 in front, the face behind her; push (lens 22).
  (S, cam) => { const E = broke(S, cam); const A = gary(S, 'happy'); const T = trudy(S, 'cheerful', TALK, -118); const R = busRig(S, 'happy'); R.A.root.visible = false; R.at(9);
    return (t, d) => { E.update(t, cam); A.U(t, { rFwd: 26, ...glook(A, hd(T), 0.6), nod: 14 + Math.sin(t * 3) * 5 }); face(A, t, [[0, 'happy'], [d * 0.5, 'ooh']]); T.pose(ps(idle(t), { rFwd: 70 + Math.sin(t * 5) * 30, lFwd: 70 + Math.cos(t * 4) * 30, rUp: 30 + Math.sin(t * 3) * 20, lUp: 30 }, talk(t, 1), { turn: 30, nod: -14 })); face(T, t, [[0, 'cheerful'], [d * 0.5, 'goofy']]); talkCam(cam, t / d); }; },
  // 54 — It took an hour. He asked follow-up questions.
  //   Blocking: later: dusk, lamps lit. Trudy has run out of day and slumps, still talking; Gary leans in closer, one more question, eyebrows up, thrilled.
  //   Camera: (a) the same two-shot, later light (lens 22); (b) close on Gary asking (lens 34).
  (S, cam) => { const E = broke(S, cam, 'dusk'); const A = gary(S, 'eager', { k: 22 }); const T = trudy(S, 'exhausted', TALK, -118); const R = busRig(S, 'happy'); R.A.root.visible = false; R.at(9); E.key(-7, 5, 5, 1.6, 1, 0xffd0a0);
    return (t, d) => { E.update(t, cam); const [k, p] = seg(t, d, [0.5]); A.U(t, { rFwd: 26, ...glook(A, hd(T), 0.6), lean: 5, ...(k ? talk(t, 0.9) : {}) }); face(A, t, [[0, 'eager'], [d * 0.5, 'ooh']]); T.pose(ps(idle(t), POSES.slump, k ? {} : talk(t, 0.6), { turn: 30 }));
      if (k === 0) talkCam(cam, p); else gcu(cam, p, { sx: -3, y: 7.4, lens: 34 }); }; },
  // 55 — The mayor offered him three hundred years of back pay.
  //   Blocking: morning. The mayor (two shoes at last) heaves a sack of gold bigger than she is toward the fist and presents it with a bow; the sack tips over and spills.
  //   Camera: low medium from the front, sack + mayor, Gary looking down at it, puzzled (lens 24).
  (S, cam) => { const E = W(S, cam, 'morning', { toll: ['TOLL TODAY', 'NOTHING'] }); const A = gary(S, 'confused'); const M = mayor(S, 'cheese', [-6.4, 0, 1.2], -56, true); const sk = goldSack(S, 2.2); sk.position.set(-10.2, 0, 1.0); const sp = burst44(S, 40, 0xffd040);
    return (t, d) => { E.update(t, cam); A.U(t, { ...GATE, ...glook(A, [-10, 2, 1], 0.6) }); M.pose(ps(idle(t), hit([[0, { rFwd: 80, lFwd: 80 }], [0.4, { rFwd: 60, lFwd: 60, lean: 20, nod: 10 }], [d * 0.7, { rUp: 100, lUp: 20 }]], t))); sk.rotation.z = hn([[d * 0.45, 0], [d * 0.7, 1.2]], t, x => x * x); sp(t, [-12, 0.6, 1], d * 0.68, { speed: 7, size: 0.6, up: 3 });
      C(cam, t / d, [-5, 2.4, 12.6], [-5.8, 2.8, 11.4], [-9.4, 4.2, -1], [-9.4, 4.5, -1], 24); }; },
  // 56 — He asked for a bench instead. Facing him.
  //   Blocking: (a) Gary, shy, points his fist at a spot on the deck. (b) the bench, brand new, brass plaque, facing the wrong way for the view and the right way for him; an old couple sit on it, wave up, and settle in to chat.
  //   Camera: (a) close on Gary (lens 34); (b) from over the back parapet down at the bench and the couple's faces, the gorge behind them (lens 24).
  (S, cam) => { const E = W(S, cam, 'golden', { bench: true, toll: ['TOLL TODAY', 'ONE HELLO'] }); const A = gary(S, 'blush'); const P1 = towns(S, 2, 'cheerful', [4.2, 0, 2.45], 180, true), P2 = towns(S, 7, 'happy', [7.8, 0, 2.45], 180, true); allow(S, ['town*', '*']);
    return (t, d) => { E.update(t, cam); const [k, p] = seg(t, d, [0.42]); A.U(t, { rFwd: hn([[0, 30], [0.4, 84]], t), rUp: -30, nod: 10, turn: 18 }); P1.pose(ps(SIT, idle(t), hit([[d * 0.45, {}], [d * 0.45 + 0.3, { rUp: 150 }]], t), { nod: -18, rUp: Math.sin(t * 10) * 8 })); P2.pose(ps(SIT, idle(t, 1, 3), { nod: -16, tilt: 6 }, talk(t, 0.7)));
      if (k === 0) gcu(cam, p, { sx: 3, y: 7, lens: 34 }); else C(cam, p, [9.2, 3.5, -3.1], [8.6, 3.7, -3.1], [6, 4.0, 2.5], [6, 4.1, 2.5], 18); }; },
  // 57 — Now the toll is one hello.
  //   Blocking: the board says ONE HELLO. A kid on the deck waves both arms up at him; Gary waves his fist back, beaming, and lifts it out of the road like a gate.
  //   Camera: low two-shot, kid in front, fist + face above (lens 24).
  (S, cam) => { const E = W(S, cam, 'day', { toll: ['TOLL TODAY', 'ONE HELLO'] }); const A = gary(S, 'beam'); const K = mk(S, { skin: 'brown', shirt: 0xf2b21e, shirtStyle: 'stripes', pants: 0x3a6ad8, hair: 'puffs', hairCol: 0x1a1410, rosy: true, outfit: ['backpack'] }, 'kid', 'gleeful', [-9.2, 0, 1.4], -40, 0.74);
    return (t, d) => { E.update(t, cam); K.pose(ps({ rUp: 150 + Math.sin(t * 9) * 16, lUp: 150 - Math.sin(t * 9) * 16, bob: Math.abs(Math.sin(t * 6)) * 0.4, nod: -20 }, talk(t, 1))); A.U(t, { rFwd: hn([[0, 72], [d * 0.4, 118], [d, 140]], t), rUp: Math.sin(t * 7) * 10 * ramp(t, d * 0.3, d * 0.5), ...glook(A, hd(K), 0.6) }); face(A, t, [[0, 'happy'], [d * 0.3, 'beam']]);
      C(cam, t / d, [-5.4, 2.0, 12.4], [-6, 2.4, 11.4], [-9.6, 4.6, -1], [-9.6, 5.0, -1], 24); }; },
  // 58 — Everybody got their shoe back. He'd named them all.
  //   Blocking: (a) the plaza: townsfolk hold their left shoes over their heads like trophies, the mayor hugging hers. (b) Gary, tears the size of buckets, waving goodbye to one small sneaker.
  //   Camera: (a) medium on the cheering group (lens 24); (b) close on Gary sniffling (lens 34).
  (S, cam) => { const E = W(S, cam, 'golden', { bench: true, toll: ['TOLL TODAY', 'ONE HELLO'] }); const A = gary(S, 'tearful'); const P = [...Array(5)].map((_, i) => towns(S, i + 1, ['gleeful', 'cheese', 'beam', 'cheerful', 'haha'][i], [46 + (i % 3) * 4.6, 0, -3 + Math.floor(i / 3) * 4.6 + (i % 3)], -92 + i * 8, true)); const sh = P.map((_, i) => shoe53(S, [0x8a5a2a, 0x3a3a42, 0x3a9a5a, 0x2a6ad8, 0xe86a9a][i], 0.9));
    return (t, d) => { const [k, p] = seg(t, d, [0.5]); E.focus(k ? -6 : 48, 0); E.update(t, cam); P.forEach((a, i) => { a.pose(ps(idle(t, 1, i), { rUp: 152, bob: Math.abs(Math.sin(t * 6 + i)) * 0.3 })); const h = pinky(a, 'R'); sh[i].position.set(h.x, h.y + 0.1, h.z); sh[i].rotation.y = -1.4; }); A.U(t, { rFwd: 110 + Math.sin(t * 6) * 10, rUp: 20, nod: 8 + Math.sin(t * 11) * 2, turn: 24 }); face(A, t, [[0, 'tearful'], [d * 0.8, 'weepy']]);
      if (k === 0) C(cam, p, [35.6, 3.2, 5.4], [36.6, 3.6, 5], [49, 5.4, -1], [49, 5.8, -1], 22); else gcu(cam, p, { sx: 3.4, y: 7.6, lens: 34 }); }; },
  // 59 — Tuesdays, we all have tea on the bridge.
  //   Blocking: golden hour. The deck is a tea party: townsfolk with cups raised in a toast, the couple on the bench; Gary lifts a teacup the size of a bathtub on his fist and sips with enormous care.
  //   Camera: wide from the front right, sliding left along the party (lens 22).
  (S, cam) => { const E = W(S, cam, 'golden', { toll: ['TOLL TODAY', 'ONE HELLO'] }); const A = gary(S, 'happy'); const cup = cup53(S, 2.3); const P = [...Array(6)].map((_, i) => towns(S, i, ['cheerful', 'happy', 'beam', 'classic', 'gleeful', 'chill'][i], [[7, 1.7], [-2, 1.7], [2.5, 1.7], [4.8, -1.6], [-4.25, -1.6], [0.3, -1.6]][i].flatMap((v, j) => j ? [0, v] : [v]), [30, -24, 24, 10, -10, -30][i], true)); const cs = P.map(() => teacup51(S, 1.1)); const T = trudy(S, 'happy', [-6.5, 0, 1.7], 6, true); const tc = teacup51(S, 1.1);
    return (t, d) => { E.update(t, cam); A.U(t, { rFwd: hn([[0, 96], [d * 0.5, 116]], t), rUp: -26, nod: hn([[0, 0], [d * 0.5, 14]], t), turn: -6 }); const f = fistTop(A, 2.5, -2.3); cup.position.set(f[0], f[1], f[2]);
      P.forEach((a, i) => { a.pose(ps(idle(t, 1, i), { rFwd: 96 + hn([[0.3 + i * 0.1, 0], [0.6 + i * 0.1, 40]], t), rUp: 10 })); hold(cs[i], a, 'R', -0.15); }); T.pose(ps(idle(t), { rFwd: 100 + hn([[0.5, 0], [0.8, 40]], t), rUp: 10 })); hold(tc, T, 'R', -0.15);
      C(cam, t / d, [8, 4.4, 19], [6, 4.8, 18], [-4.6, 5, -2], [-5, 5.4, -2], 22); }; },
  // 60 — And I finally found a joke he likes.
  //   Blocking: Trudy on the deck, cracking her knuckles, a sly grin; behind her the huge face, eyebrow already up.
  //   Camera: two-shot from the far-bank side, push on Trudy (lens 24).
  (S, cam) => { const E = W(S, cam, 'golden', { bench: true, toll: ['TOLL TODAY', 'ONE HELLO'] }); const A = gary(S, 'eyebrow'); const T = trudy(S, 'sly', TALK, -118, true);
    return (t, d) => { E.update(t, cam); A.U(t, { rFwd: 26, ...glook(A, hd(T), 0.6), nod: 12 }); T.pose(ps(idle(t), hit([[0, { rFwd: 40, lFwd: 40 }], [0.4, { rFwd: 86, lFwd: 86, rUp: -26, lUp: -26 }]], t), { turn: 30 })); face(T, t, [[0, 'sly'], [d * 0.6, 'mischief']]); talkCam(cam, t / d, 24); }; },
  // 61 — "Why did the troll cross the bridge?"
  //   Blocking: Trudy, close, delivering the set-up straight up at him with one hand out.
  //   Camera: 3/4 close-up of Trudy, his chin soft behind her (lens 36).
  (S, cam) => { const E = W(S, cam, 'golden', { bench: true, toll: ['TOLL TODAY', 'ONE HELLO'] }); const A = gary(S, 'eyebrow'); const T = trudy(S, 'cheerful', TALK, -118, true);
    return (t, d) => { E.update(t, cam); A.U(t, { rFwd: 26, ...glook(A, hd(T), 0.6), nod: 12 }); T.pose(ps(idle(t), hit([[0, {}], [0.3, { rFwd: 100, rUp: 24 }]], t), talk(t, 1), { turn: 20, nod: -10 })); faceCam(cam, t / d, hd(T), -118, { dist: 6.4, lens: 36, side: -0.8 }); }; },
  // 62 — "He didn't. He's holding it."
  //   Blocking: Trudy points both hands down at the bridge under her feet, grinning her widest. Behind her Gary's flat face cracks: a twitch, a snort.
  //   Camera: two-shot, push toward Gary as it lands (lens 23).
  (S, cam) => { const E = W(S, cam, 'golden', { bench: true, toll: ['TOLL TODAY', 'ONE HELLO'] }); const A = gary(S, 'flat'); const T = trudy(S, 'cheese', TALK, -118, true);
    return (t, d) => { E.update(t, cam); A.U(t, { rFwd: 26, ...glook(A, hd(T), 0.6), nod: 12, bob: t > d * 0.75 ? Math.sin(t * 30) * 0.03 : 0 }); face(A, t, [[0, 'flat'], [d * 0.55, 'stunned'], [d * 0.8, 'gleeful']]); T.pose(ps(idle(t), hit([[0, { rFwd: 100, rUp: 24 }], [d * 0.3, { rFwd: 40, lFwd: 40, rUp: 16, lUp: 16, lean: 8 }]], t), talk(t, 1), { turn: 30, nod: -10 })); talkCam(cam, t / d, 23); }; },
  // 63 — He laughed so hard, the bridge bounced.
  //   Blocking: Gary throws his head back and roars with laughter; his whole body shakes and the old bridge bucks up and down with it; Trudy staggers, arms out, laughing too.
  //   Camera: wide from the front, shaking with every bounce (lens 22).
  (S, cam) => { const E = W(S, cam, 'golden', { bench: true, toll: ['TOLL TODAY', 'ONE HELLO'] }); const A = gary(S, 'haha'); const T = trudy(S, 'haha', [-3.6, 0, 1], 0, true);
    return (t, d) => { E.update(t, cam); const b = Math.sin(t * 9); E.bridge.position.y = b * 0.5; A.U(t, { rFwd: 40 + b * 10, nod: -5 + b * 5, lean: -3, bob: Math.abs(b) * 0.12 }); T.root.position.y = Math.max(0, b * 0.5) + Math.abs(Math.sin(t * 9)) * 0.5; T.pose({ rUp: 80 + b * 20, lUp: 80 - b * 20, rLeg: b * 20, lLeg: -b * 20, bodyTilt: b * 8 });
      C(cam, t / d, [1.6, 5, 24], [0.6, 5.4, 22], [-6.4, 5.4, -2], [-6.4, 5.8, -2], 22); cam.position.y += b * 0.12; }; },
  // 64 — Three cars took off.
  //   Blocking: three little cars on the bouncing deck are flicked into the air one after another like pancakes, wheels spinning, and hang there.
  //   Camera: low side angle along the deck, tilting up with the cars into the sky (lens 22).
  (S, cam) => { const E = W(S, cam, 'golden', { bench: false, toll: ['TOLL TODAY', 'ONE HELLO'] }); const A = gary(S, 'haha'); const cars = [0xd8342a, 0x3a8ad0, 0xf2c21e].map((c, i) => { const k = car41(S, { col: c }); k.g.position.set(4 + i * 8, 0, 0.3); return k; });
    return (t, d) => { E.update(t, cam); const b = Math.sin(t * 9); E.bridge.position.y = b * 0.5; A.U(t, { rFwd: 40 + b * 10, nod: -16 + b * 6, lean: -4 }); cars.forEach((k, i) => { const u = Math.max(0, t - 0.1 - i * 0.22); k.g.position.y = u * 22 - u * u * 13 + (u > 0 ? 0 : b * 0.5); k.g.rotation.z = u * (i % 2 ? 2.4 : -2); k.g.rotation.x = u * 1.2; k.spin(t * 30); });
      C(cam, t / d, [-9, 2.0, 14], [-10, 2.6, 15], [9, 3.4, 0], [10, 8.5, 0], 22); }; },
  // 65 — His name is Gary, by the way. Nobody ever asked.
  //   Blocking: a red HELLO, MY NAME IS · GARY sticker on his tunic; tilt up to his face — proud, a little bashful; he straightens his tiny hat with one enormous fist.
  //   Camera: tilt from the name tag up to the face (lens 34).
  (S, cam) => { const E = W(S, cam, 'golden', { bench: true, toll: ['TOLL TODAY', 'ONE HELLO'] }); const A = gary(S, 'blush'); nameTag(A);
    return (t, d) => { E.update(t, cam); A.U(t, { rFwd: 30, nod: 6, tilt: Math.sin(t * 2) * 3 }); face(A, t, [[0, 'blush'], [d * 0.6, 'proud']]); C(cam, t / d, [-8.6, 4, 9.6], [-8, 7.6, 12.6], [-9.6, 2.6, -5.2], [GX, 8.6, GZ + 2.5], 34); }; },
  // 66 — This morning, the sign changed again.
  //   Blocking: morning. Trudy's bus rolls up and stops; the fist is already wiping the chalkboard; she leans forward over the wheel to read it.
  //   Camera: from the front, bus right, board + arm left; push toward the board (lens 24).
  (S, cam) => { const E = W(S, cam, 'morning', { bench: true, toll: ['TOLL TODAY', 'ONE HELLO'] }); const A = gary(S, 'sly'); nameTag(A); const R = busRig(S, 'happy', { both: true, pax: 2 });
    return (t, d) => { E.update(t, cam); const x = lerp(10, STOP - 2, sm(t, 0, d * 0.6)); R.at(x); R.A.pose(ps(DRIVE, { lean: hn([[d * 0.6, 0], [d * 0.8, 10]], t), turn: -14 })); face(R.A, t, [[0, 'happy'], [d * 0.75, 'confused']]); R.P.forEach(a => a.pose(SIT)); const w = d * 0.5; E.toll(t < w ? ['TOLL TODAY', 'ONE HELLO'] : ['TOLL TODAY', 'ONE HUG']); const s = hn([[w - 0.35, 0], [w, 1], [w + 0.4, 0]], t, q => q * q * (3 - 2 * q)); A.U(t, { rFwd: 72 + s * 38, rUp: s * 40, ...glook(A, [-21, 5, -3], 0.4) });
      if (t < w - 0.3) two(cam, t / (w - 0.3), { x: -5.5 }); else C(cam, (t - w + 0.3) / (d - w + 0.3), [-19.4, 4.6, 10.4], [-20.2, 4.8, 9.2], [-20.4, 4.9, -4], [-20.6, 4.9, -4], 30); }; },
  // 67 — Toll today, one hug.
  //   Blocking: the chalkboard: TOLL TODAY · ONE HUG, with a wobbly chalk heart. Chalk dust still falling.
  //   Camera: push in on the board (lens 40).
  (S, cam) => { const E = W(S, cam, 'morning', { bench: true, toll: ['TOLL TODAY', 'ONE HUG ♥'] }); const A = gary(S, 'blush'); const sp = burst44(S, 30, 0xffffff);
    return (t, d) => { E.update(t, cam); A.U(t, { rFwd: 60, rUp: 20 }); sp(t, [G53.sign[0], 5, -3.4], 0, { speed: 3, size: 0.3, life: 1.4, grav: 5 }); C(cam, t / d, [-20.2, 4.8, 10.4], [-20.8, 4.8, 8.0], [-21.3, 4.8, -4], [-21.4, 4.8, -4], 30); }; },
  // 68 — He's sixty feet tall.
  //   Blocking: from behind tiny Trudy on the deck, looking up: Gary towers over the parapet against the morning clouds, beaming, his one free arm swinging wide open.
  //   Camera: very low over-the-shoulder, tilting up and up (scale shot, lens 18).
  (S, cam) => { const E = W(S, cam, 'morning', { bench: true, toll: ['TOLL TODAY', 'ONE HUG ♥'] }); const A = gary(S, 'beam'); nameTag(A); const T = trudy(S, 'nervous', [0, 0, 2.8], 212, true);
    return (t, d) => { E.update(t, cam); A.U(t, { rFwd: hn([[0, 40], [0.5, 64]], t), rUp: hn([[0, 0], [0.5, 62]], t), nod: 16, lean: 6 }); T.pose(ps(idle(t), { nod: -34, rUp: 14, lUp: 14, bob: -hn([[0.4, 0], [0.7, 0.15]], t) })); C(cam, t / d, [-1.4, 1.3, 10.4], [-1.8, 1.5, 9.6], [-5.6, 5.4, -4], [-6, 7.6, -5], 18); }; },
  // 69 — Wish me luck.
  //   Blocking: Trudy, close, looking up: a gulp, a nervous smile, then she squares her shoulders and opens her arms. His shadow slides over her.
  //   Camera: close-up from the giant's side, slight high angle, slow push; ends on her face (lens 32).
  (S, cam) => { const E = W(S, cam, 'morning', { bench: true, toll: ['TOLL TODAY', 'ONE HUG ♥'] }); const T = trudy(S, 'nervous', [-5, 0, 1.6], 180, true);
    return (t, d) => { E.update(t, cam); T.pose(ps(idle(t), { nod: -16 }, hit([[0, { rUp: 10, lUp: 10 }], [d * 0.55, { rUp: 10, lUp: 10 }], [d * 0.8, { rUp: 70, lUp: 70 }]], t), talk(t, t < d * 0.6 ? 0.7 : 0), { bob: -hn([[0.2, 0], [0.4, 0.12], [0.6, 0]], t) })); face(T, t, [[0, 'nervous'], [d * 0.6, 'determined']]); E.key(-6.5, 6, -2.5, 2.4, 1, 0xfff0e0);
      C(cam, t / d, [-5.8, 5.6, -3.3], [-5.6, 5.5, -2.8], [-5, 4.6, 1.6], [-5, 4.6, 1.6], 30); }; },
];
