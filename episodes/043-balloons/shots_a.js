// Episode 043 (I Never Said It) — lines 2–30: the rule, the neighbour, the crooked haircut, nine balloons, the bricks, Josie's news, "take a coat", dinner, Sunday, "check your tires".
import * as THREE from 'three';
import { idle, walk, D, camPath as C, seg, hit, talk, lookAt, anticipate, pinky, sitOn, HUG, HAIR_COLORS, car43, suitcase43, brick43, table43, chair43, salt43, mirror43, coin43, cape43, fringe43, shade43, B43, K43 } from '../../engine/kit.js';
import { sid, josie, mk, townie, BABBAGE, NEIGH, CUST, ps, ramp, sm, lerp, place, faceCam, hd, allow, hn, sml, shake, look, face, V, H, BB, KT, bal, big, bunch, inflate, fly, flyBunch, popAt, bricks, pup } from './common.js';

export const DAY = { time: 'day' }, GOLD = { time: 'golden' };
export const bab = (S, f, pos, ry = 0, cape = false) => { const A = mk(S, BABBAGE, 'bab', f, pos, ry); fringe43(A, HAIR_COLORS.brown); if (cape) cape43(A); return A; };
const seatBab = (S, f, cape = true) => { const A = bab(S, f, [B43.chairL[0], 0, B43.chairL[1] + 0.25], 0, cape); sitOn(A, B43.seat); return A; };
const SITP = { rLeg: 90, lLeg: 90 };
export const TUG = (t, k = 1) => ({ lUp: (36 + Math.sin(t * 1.7) * 4) * k });                 // the little ones tug the wrist
export const ARM_UP = (t, k = 1) => ({ lUp: (152 + Math.sin(t * 2) * 3) * k });               // the big one pulls the whole arm up
const SNIP = (t) => ({ rFwd: 78 + Math.sin(t * 9) * 5, rUp: -8 + Math.sin(t * 4.5) * 4, lFwd: 60, lUp: -10, lean: 6, nod: 8 });
const uglyHat = (A) => { const g = new THREE.Group(); A.headMesh.add(g); g.position.y = 0.6; const add = (geo, c, p, r) => { const o = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: c, roughness: 0.8 })); o.position.set(...p); if (r) o.rotation.set(...r); g.add(o); return o; };
  add(new THREE.CylinderGeometry(1.3, 1.3, 0.08, 20), 0x9a3ab8, [0, 0.05, 0]); add(new THREE.CylinderGeometry(0.6, 0.66, 0.7, 16), 0x9a3ab8, [0, 0.42, 0]); add(new THREE.ConeGeometry(0.22, 1.7, 6), 0xf28a1e, [0.5, 1.15, 0], [0, 0, -0.5]); add(new THREE.SphereGeometry(0.32, 8, 6), 0x3ad86a, [-0.5, 0.5, 0.5]); add(new THREE.SphereGeometry(0.26, 8, 6), 0xf2e21e, [0.1, 0.55, 0.64]); return g; };
// the hat lady and the polite man outside HATS
const hatPair = (S, cam) => { const E = H(S, cam, { ...GOLD, at: [17, 2] }); const W = townie(S, 0, [15.6, 0, 0.8], 90, 'cheerful'); uglyHat(W); const M = townie(S, 4, [19.6, 0, 0.8], -90, 'happy'); const B = bal(S, ['UGLY', 'HAT'], 0x8a4ad8, 0.95); E.key(18, 6, 9, 1.0); return { E, W, M, B }; };
// Sid on the ground with his balloons: n little ones (+ the big one of radius r)
export function ground(S, f, pos, ry, { n = 0, r = 0, br = true, from = 0 } = {}) { const A = sid(S, f, pos, ry); const Bs = n ? bunch(S, n, from) : []; const B = r ? big(S, r) : null; if (br === true && r) bricks(S, A);
  const U = (t, cam, o = {}) => { if (B) { const w = pinky(A, 'L'); B.g.position.set(w.x + (o.bx ?? 0) + Math.sin(t * 0.8) * 0.25, w.y + (o.len ?? 2.4) + B.r * 1.3, w.z + (o.bz ?? 0)); if (o.y != null) B.g.position.y = o.y; B.g.rotation.y = Math.atan2(cam.position.x - B.g.position.x, cam.position.z - B.g.position.z); B.tie(w); } if (Bs.length) flyBunch(Bs, A, t, cam, { len: o.blen ?? 1.5, spread: o.spread ?? 1, off: o.boff }); };
  return { A, Bs, B, U }; }

export const SHOTS_A = [
  // 2 — Everything you don't say turns into a balloon.
  //   Blocking: outside HATS a woman twirls in a huge ugly hat; the man facing her gives a thumbs-up and a big grin — and a purple balloon inflates above his wrist: UGLY HAT. He winces at it.
  //   Camera: medium two-shot from the road, push in and up as the balloon rises, lens 28.
  (S, cam) => { const { E, W, M, B } = hatPair(S, cam);
    return (t, d) => { E.update(t); C(cam, t / d, [15.2, 4.6, 15.8], [15.8, 5.4, 14.4], [18.0, 5.0, 0.8], [18.2, 5.6, 0.8], 24);
      W.pose(ps(idle(t), hit([[0, { rUp: 60 }], [0.3, { rUp: 124, lUp: 34, tilt: 8 }], [d, { rUp: 116, lUp: 30, tilt: -6 }]], t), look(lookAt(W, hd(M))))); face(W, t, [[0, 'cheerful'], [d * 0.7, 'beam']]);
      M.pose(ps(idle(t, 1, 2), talk(t, 0.5), hit([[0, { rFwd: 30 }], [0.22, { rFwd: 84, rUp: 12 }], [d, { rFwd: 76, rUp: 12 }]], t), { lUp: 32 * sm(t, 0.2, 0.8) }, t > d * 0.6 ? { turn: 30, nod: -16 } : {})); face(M, t, [[0, 'cheese'], [d * 0.6, 'wince']]);
      inflate(B, hn([[0.08, 0], [0.42, 1.14], [0.66, 1]], t)); fly(B, M, t, cam, { len: 3.2 * sm(t, 0.06, 0.6) + 0.2, seed: 1, dx: 1.2 }); }; },
  // 3 — It ties itself to your wrist, words and all.
  //   Blocking: the string on the man's wrist; he lifts the arm, looks up along the string to the words; the hat lady keeps beaming.
  //   Camera: close on the wrist, tilt up the string to the balloon, lens 40 → 34.
  (S, cam) => { const { E, W, M, B } = hatPair(S, cam);
    return (t, d) => { E.update(t); M.pose(ps(idle(t, 1, 2), { lUp: 32 + sm(t, 0.3, 1.2) * 26, turn: 34, nod: -8 - sm(t, 0.4, 1.4) * 16 })); face(M, t, [[0, 'wince'], [d * 0.6, 'flat']]); W.pose(ps(idle(t), { rUp: 112, lUp: 30 }));
      const w = pinky(M, 'L'); C(cam, t / d, [22.6, 2.8, 6.4], [22.8, 6.0, 10.4], [w.x, w.y + 0.5, w.z], [20.2, 7.0, 1.9], 40, 34); inflate(B, 1); fly(B, M, t, cam, { len: 3.2, seed: 1, dx: 1.2 }); }; },
  // 4 — My neighbor's balloon says, "I hate your dog."
  //   Blocking: the neighbour behind his picket fence, arms folded, glaring down at my dog; the dog wags at him. Above his wrist, a blue balloon: I HATE YOUR DOG.
  //   Camera: low from behind the dog, push toward the balloon, lens 30.
  (S, cam) => { const E = H(S, cam, { ...DAY, at: [-15, 0] }); const N = mk(S, NEIGH, 'neigh', 'grumpy', [-17, 0, -4.7], 14); const Dg = pup(S, [-12.4, 0, 1.6], 228); const B = bal(S, ['I HATE', 'YOUR DOG'], 0x2a7ad8, 1.0); E.key(-14, 6, 4, 0.9);
    return (t, d) => { E.update(t); C(cam, t / d, [-13.6, 4.2, 9.6], [-14.2, 4.6, 8.2], [-16.2, 5.0, -4.7], [-16.4, 5.5, -4.7], 28);
      N.pose(ps(idle(t), { lUp: 34, rUp: 26 }, look(lookAt(N, [-12.4, 1.5, 1.6]), 0.8))); face(N, t, [[0, 'grumpy'], [d * 0.6, 'stern']]); Dg.update(t, { wag: 1, tilt: Math.sin(t * 2) * 10, nod: -14 }); fly(B, N, t, cam, { len: 2.0 }); }; },
  // 5 — He waves every morning.
  //   Blocking: the neighbour snaps on a huge grin and waves; Sid (apron, moustache) waves back from the pavement; the dog wags between them. The balloon bobs over the wave.
  //   Camera: wide 3/4 from the road, slow drift left, lens 26.
  (S, cam) => { const E = H(S, cam, { ...DAY, at: [-14, 0] }); const N = mk(S, NEIGH, 'neigh', 'cheese', [-17, 0, -4.7], 20); const A = sid(S, 'happy', [-10.6, 0, 3.6], -30); const Dg = pup(S, [-14.6, 0, 1.6], 200); const B = bal(S, ['I HATE', 'YOUR DOG'], 0x2a7ad8, 1.0); E.key(-12, 6, 8, 1.0);
    return (t, d) => { E.update(t); C(cam, t / d, [-11.0, 4.4, 10.4], [-11.8, 4.5, 9.6], [-16.0, 4.6, -4.7], [-16.2, 4.8, -4.7], 26);
      N.pose(ps(idle(t), { lUp: 34 }, hit([[0, { rUp: 40 }], [0.25, { rUp: 150 }]], t), { rUp: Math.sin(t * 9) * 14 }, look(lookAt(N, hd(A)), 0.5))); A.pose(ps(idle(t, 1, 3), hit([[0.25, {}], [0.6, { rUp: 128 }]], t), { rUp: t > 0.6 ? Math.sin(t * 8) * 10 : 0 }, look(lookAt(A, hd(N)), 0.6))); face(A, t, [[0, 'happy'], [d * 0.6, 'classic']]);
      Dg.update(t, { wag: 1, yaw: Math.sin(t * 1.5) * 20 }); fly(B, N, t, cam, { len: 2.0 }); }; },
  // 6 — I'm Sid, a barber. Barbers don't say things.
  //   Blocking: (a) Sid snips at Mr. Babbage's hair (caped, in the red chair); (b) Sid to camera: a flat look, then he zips his lips with two fingers.
  //   Camera: (a) medium from the shop floor, push, lens 28; (b) close-up, lens 36.
  (S, cam) => { const E = BB(S, cam); const Bb = seatBab(S, 'happy'); const A = sid(S, 'happy', [-1.4, 0, -3.0], -72); allow(S, ['sid', 'bab']); E.key(0, 5, 5, 0.8);
    return (t, d) => { const [k, q] = seg(t, d, [0.46]); E.update(t); Bb.pose(ps(idle(t, 0.6), SITP, { tilt: Math.sin(t * 1.3) * 3 }));
      if (k === 0) { A.pose(ps(idle(t), SNIP(t))); C(cam, q, [2.4, 4.8, 7.4], [1.6, 4.6, 6.0], [-3.0, 4.0, -3.2], [-3.0, 4.1, -3.2], 28); }
      else { place(A, -1.4, 0, -3.0, 10); A.pose(ps(idle(t), talk(t, 0.5), hit([[d * 0.62, {}], [d * 0.74, { rFwd: 122, rUp: -20 }], [d * 0.9, { rFwd: 122, rUp: 6 }], [d, { rFwd: 40 }]], t))); faceCam(cam, q, hd(A), 10, { lens: 36, side: 0.5, dist: 6.8 }); } face(A, t, [[0, 'happy'], [d * 0.46, 'flat'], [d * 0.8, 'smug']]); }; },
  // 7 — Mr. Babbage asked me, "Is it straight?"
  //   Blocking: Babbage in the chair holds up the hand mirror, tilts his head one way and the other. His fringe runs downhill.
  //   Camera: close-up from the front, slow push, lens 36.
  (S, cam) => { const E = BB(S, cam); const Bb = seatBab(S, 'eager'); const Mi = mirror43(S); const A = sid(S, 'nervous', [-0.6, 0, -4.6], -60); E.key(-3, 5, 4, 0.9);
    return (t, d) => { E.update(t); Bb.pose(ps(idle(t, 0.6), SITP, talk(t, 0.8), hit([[0, { rFwd: 40 }], [0.35, { rFwd: 96, rUp: -12 }]], t), { tilt: Math.sin(t * 2.4) * 9 })); face(Bb, t, [[0, 'eager'], [d * 0.7, 'happy']]); const h = pinky(Bb, 'R'); Mi.position.set(h.x, h.y + 0.1, h.z + 0.1); Mi.rotation.set(-0.3, Math.PI, 0);
      A.pose(ps(idle(t), { rFwd: 30, lean: -4 }, look(lookAt(A, hd(Bb))))); faceCam(cam, t / d, hd(Bb, -0.2), 0, { lens: 36, side: -0.9, dist: 6.6, up: 0.1 }); }; },
  // 8 — It was not straight.
  //   Blocking: the fringe, very close: a clean diagonal. Babbage smiles under it.
  //   Camera: tight on the forehead, tiny tilt along the slope, lens 50.
  (S, cam) => { const E = BB(S, cam); const Bb = seatBab(S, 'classic'); E.key(-3, 5, 4, 1.0);
    return (t, d) => { E.update(t); Bb.pose(ps(idle(t, 0.5), SITP, { tilt: 2 })); const h = hd(Bb); C(cam, t / d, [h[0] - 0.9, h[1] + 0.5, h[2] + 5.4], [h[0] + 0.5, h[1] + 0.25, h[2] + 4.9], [h[0] - 0.2, h[1] + 0.3, h[2]], [h[0] + 0.2, h[1] + 0.2, h[2]], 50); }; },
  // 9 — "Looks great," I said.
  //   Blocking: Sid, comb in the air, the widest fake smile in town; a firm little nod.
  //   Camera: close-up 3/4, lens 38.
  (S, cam) => { const E = BB(S, cam); const A = sid(S, 'nervous', [-1.2, 0, -2.6], -30); E.key(0, 5, 4, 0.9);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), talk(t), hit([[0, { rFwd: 60 }], [0.25, { rFwd: 96, rUp: 22, nod: 8 }], [0.5, { rFwd: 96, rUp: 22, nod: -2 }]], t), anticipate(t, 0.25))); face(A, t, [[0, 'nervous'], [0.18, 'fakesmile'], [d * 0.85, 'cheese']]); faceCam(cam, t / d, hd(A), -30, { lens: 38, side: 0.6, dist: 6.6 }); }; },
  // 10 — Pop. One little red balloon. "It's crooked."
  //   Blocking: (a) pop — a red balloon inflates over Sid's left wrist; he looks at it out of the corner of his eye; (b) the words IT'S CROOKED, Babbage's head below turning up to read them.
  //   Camera: (a) medium, lens 30; (b) low close on the balloon with Babbage in the foreground, lens 34.
  (S, cam) => { const E = BB(S, cam); const Bb = seatBab(S, 'happy'); const A = sid(S, 'fakesmile', [-0.6, 0, -2.0], 8); const B = bal(S, ["IT'S", 'CROOKED'], 0xd8281e, 0.92); E.key(0, 5, 5, 0.8);
    return (t, d) => { const [k, q] = seg(t, d, [0.42]); E.update(t); if (k === 0) C(cam, q, [2.0, 4.8, 8.4], [1.8, 5.3, 7.4], [0.6, 5.6, -2.0], [0.7, 6.0, -2.0], 28); else C(cam, q, [3.0, 6.2, 5.8], [2.8, 6.5, 5.0], [1.7, 6.7, -2.0], [1.8, 6.9, -2.0], 38);
      A.pose(ps(idle(t), TUG(t, sm(t, 0.1, 0.6)), { turn: t > 0.5 ? 30 : 0, nod: t > 0.5 ? -8 : 0 })); face(A, t, [[0, 'fakesmile'], [0.45, 'flat'], [d * 0.7, 'wince']]);
      Bb.pose(ps(idle(t, 0.6), SITP, k ? look(lookAt(Bb, [-0.2, 7, -2.4]), 0.9) : {})); face(Bb, t, [[0, 'happy'], [d * 0.55, 'flat']]);
      inflate(B, hn([[0.1, 0], [0.4, 1.16], [0.62, 1]], t)); fly(B, A, t, cam, { len: 2.5 * sm(t, 0.1, 0.6) + 0.2, dx: 0.5 }); }; },
  // 11 — He read it, tipped me, and left.
  //   Blocking: (a) Babbage, standing now, reads the balloon, looks Sid in the eye, and presses a coin into his hand; (b) he walks out of the door without a word; Sid looks at the coin.
  //   Camera: (a) two-shot, lens 28; (b) wide toward the door, he crosses frame, lens 24.
  (S, cam) => { const E = BB(S, cam); const Bb = bab(S, 'flat', [2.5, 0, 1.0], -90); const A = sid(S, 'wince', [-1.1, 0, 1.0], 90); allow(S, ['sid', 'bab']); const B = bal(S, ["IT'S", 'CROOKED'], 0xd8281e, 0.92); const Co = coin43(S); E.key(1, 5, 7, 0.8);
    return (t, d) => { const [k, q] = seg(t, d, [0.52]); E.update(t); const T2 = d * 0.52;
      if (k === 0) { C(cam, q, [0.5, 4.8, 12.4], [0.7, 4.8, 11.4], [0.7, 4.9, 1.0], [0.7, 5.0, 1.0], 24); Bb.pose(ps(idle(t), hit([[0, { nod: -14 }], [0.5, { nod: 0 }], [0.75, { rFwd: 74 }], [T2, { rFwd: 70 }]], t), look(lookAt(Bb, t < 0.5 ? [-1.8, 7.2, 1] : hd(A)), 0.5))); A.pose(ps(idle(t), TUG(t), hit([[0.6, {}], [0.9, { rFwd: 66 }]], t))); const h = pinky(Bb, 'R'); Co.position.set(h.x - 0.1, h.y + 0.05, h.z); Co.rotation.z = 1.2; }
      else { const u = t - T2, x = 2.5 + sm(u, 0, d - T2) * 5.7, z = 1.0 + sm(u, 0, d - T2) * 3.7; place(Bb, x, 0, z, 55); Bb.pose(walk(u, 0.85, 34)); E.door(sm(u, 0.2, 0.9)); E.ring(u > 0.3 ? 1 : 0); A.pose(ps(idle(t), TUG(t), { rFwd: 60, nod: 22 }, look(lookAt(A, [x, 4, z]), 0.3))); const h = pinky(A, 'R'); Co.position.set(h.x, h.y + 0.08, h.z); Co.rotation.z = 0; C(cam, q, [-5.2, 4.6, 10.4], [-4.6, 4.5, 9.6], [3.6, 3.9, 2.6], [5.0, 3.9, 3.2], 24); }
      face(A, t, [[0, 'wince'], [T2, 'flat'], [d * 0.85, 'eyebrow']]); fly(B, A, t, cam, { len: 2.0 }); }; },
  // 12 — That's our town. You read it. You don't mention it.
  //   Blocking: (a) Barber Row at golden hour, eight neighbours crossing with a balloon each; hats tipped, nobody speaks; (b) two of them pass: both pairs of eyes flick up to the other's balloon, then dead ahead.
  //   Camera: (a) wide down the street toward the sun, crane down, lens 22 (crowd + long shadows); (b) close two-shot, lens 34.
  (S, cam) => { const E = H(S, cam, { ...GOLD, at: [6, 6] }); const TX = [['NICE', 'TRY'], ["YOU'RE", 'LATE'], ['I ATE', 'IT'], ['BAD', 'PIE'], ["I'M", 'LOST'], ['CALL', 'ME'], ['I FORGOT', 'YOUR NAME'], ['IT WAS', 'ME']], CL = [0xd8281e, 0x2a7ad8, 0x3aa85a, 0xe8862a, 0xd84a9a, 0x2ab0b0, 0x8a4ad8, 0xe8b020];
    const P = [...Array(8)].map((_, i) => { const dir = i % 2 ? -1 : 1; const A = townie(S, i, [0, 0, 0], dir * 90, 'happy'); return { A, dir, x0: -14 + i * 5.6, z: [4.6, 9.4, 6.2, 11.2, 5.0, 12.9, 7.2, 11.8][i], B: bal(S, TX[i], CL[i], 0.9), sp: 2.4 }; }); E.key(6, 7, 14, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.update(t); if (k === 0) C(cam, q, [-24, 9.5, 12.5], [-21, 6.5, 11.5], [8, 4.5, 7.5], [8, 4.5, 7.5], 22); else faceCam(cam, q, hd(P[3].A, 0.5), -90, { lens: 32, side: 3.4, dist: 6.4, up: 0.5 });
      const T2 = d * 0.55; P.forEach(({ A, dir, x0, z, B, sp }, i) => { const pair = k === 1 && (i === 2 || i === 3); const x = pair ? (i === 2 ? 2.2 + (t - T2) * 2.5 : 7.4 - (t - T2) * 2.5) : x0 + dir * t * sp; place(A, x, 0, z, dir * 90); const ob = P[i === 2 ? 3 : 2].B.g.position; const gl = pair && q > 0.25 && q < 0.62;
        A.pose(ps(walk(t + i, 0.72, 30), { lUp: 32 }, gl ? look(lookAt(A, [ob.x, ob.y, ob.z]), 1) : (i % 3 === 0 ? { rFwd: 20 + Math.sin(t * 3 + i) * 20 } : {}))); if (pair) face(A, t, [[0, 'happy'], [T2 + (d - T2) * 0.25, 'suspicious'], [T2 + (d - T2) * 0.62, 'blank']]); fly(B, A, t, cam, { len: 2.0, seed: i }); }); }; },
  // 13 — By Friday, I had nine.
  //   Blocking: Sid sweeping; nine balloons crowd over his left wrist, bumping the lamp. He blows one out of his face.
  //   Camera: start on his deadpan face, crane up and back to take in all nine, lens 30 → 24.
  (S, cam) => { const E = BB(S, cam); const G = ground(S, 'unimpressed', [0.5, 0, 0.5], 12, { n: 9 }); E.key(1, 5, 7, 0.8);
    return (t, d) => { E.update(t); C(cam, t / d, [2.6, 4.6, 8.0], [3.6, 5.8, 12.0], [0.6, 4.6, 0.5], [0.4, 6.4, 0.5], 30, 24); G.A.pose(ps(idle(t), TUG(t, 1.3), { rFwd: 40 + Math.sin(t * 3) * 14, rUp: -10, lean: 4 }, t > d * 0.55 ? { turn: 28, nod: -10 } : {})); face(G.A, t, [[0, 'unimpressed'], [d * 0.55, 'eyeroll']]); G.U(t, cam, { blen: 1.3 }); }; },
  // 14 — "You've had your brother's haircut since March."
  //   Blocking: (a) the purple balloon turns its words to us; (b) below it the customer in the chair reads it in the mirror, one eyebrow up; Sid studies the ceiling and whistles.
  //   Camera: (a) close on the balloon, lens 40; (b) medium on customer + Sid, lens 30.
  (S, cam) => { const E = BB(S, cam); const Cu = mk(S, CUST, 'cust', 'happy', [B43.chairR[0], 0, B43.chairR[1] + 0.25], 0); sitOn(Cu, B43.seat); cape43(Cu); const G = ground(S, 'nervous', [1.0, 0, -2.6], 62, { n: 9 }); allow(S, ['sid', 'cust']); E.key(3, 5, 5, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const B = G.Bs[3]; const HP = [2.5, 7.0 + Math.sin(t * 1.4) * 0.12, -1.6]; if (k === 0) C(cam, q, [3.6, 6.6, 4.6], [3.2, 6.8, 3.8], [2.5, 7.0, -1.6], [2.5, 7.0, -1.6], 40); else C(cam, q, [6.6, 4.9, 6.4], [6.2, 4.9, 5.6], [2.7, 5.2, -3.0], [2.7, 5.3, -3.0], 26);
      Cu.pose(ps(idle(t, 0.6), SITP, k ? look(lookAt(Cu, [2.5, 7.4, -1.6]), 0.9) : {})); face(Cu, t, [[0, 'happy'], [d * 0.5, 'suspicious'], [d * 0.8, 'eyebrow']]);
      G.A.pose(ps(idle(t), TUG(t, 1.3), k ? { rFwd: 30, turn: -40, nod: -18, tilt: 6 } : SNIP(t))); face(G.A, t, [[0, 'nervous'], [d * 0.5, 'ooh']]); G.U(t, cam, { blen: 1.4, spread: 1.0, boff: [-2.8, 0.4, -1.6] }); const w = pinky(G.A, 'L'); B.g.position.set(...HP); B.g.rotation.set(0, Math.atan2(cam.position.x - HP[0], cam.position.z - HP[2]), 0); B.tie(w); }; },
  // 15 — My heels came off the floor.
  //   Blocking: Sid's shoes on the checker tiles: heels lift, then the toes, then daylight under both soles; the feet paddle.
  //   Camera: floor level, slight push and tilt up, lens 34.
  (S, cam) => { const E = BB(S, cam); const G = ground(S, 'whoa', [0.5, 0, 1.5], 20, { n: 9 }); E.key(1, 3, 6, 0.8);
    return (t, d) => { E.update(t); const y = hn([[0.25, 0], [0.9, 0.62], [d, 0.5]], t); place(G.A, 0.5, y + Math.sin(t * 2.4) * 0.05, 1.5, 20); C(cam, t / d, [3.6, 0.35, 8.4], [3.2, 0.5, 7.6], [0.5, 1.1, 1.5], [0.5, 1.5, 1.5], 30);
      G.A.pose(ps(TUG(t, 2.2), { rUp: 30 + Math.sin(t * 7) * 14, rLeg: Math.sin(t * 7) * 16 * ramp(t, 0.4, 0.9), lLeg: -Math.sin(t * 7) * 16 * ramp(t, 0.4, 0.9), nod: 20 })); G.U(t, cam, { blen: 1.3 }); }; },
  // 16 — So I put bricks in my pockets. Problem solved.
  //   Blocking: (a) Sid, hovering, drops a brick into each apron pocket — and lands with a thud that shakes the bottles; (b) he dusts his hands, smug; the balloons strain upward, the bricks stick out of his pockets.
  //   Camera: (a) medium low, lens 28, shake on the landing; (b) close-up, lens 36.
  (S, cam) => { const E = BB(S, cam); const G = ground(S, 'determined', [0.5, 0, 1.5], 8, { n: 9 }); const br = bricks(S, G.A); const hb = brick43(S); E.key(1, 5, 7, 0.8);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const T0 = d * 0.3, y = t < T0 ? 0.55 + Math.sin(t * 2.4) * 0.05 : Math.max(0, 0.55 - (t - T0) * (t - T0) * 40); place(G.A, 0.5, y, 1.5, 8); br.forEach((b, i) => { b.visible = t > T0 - 0.15 * (1 - i); });
      const drop = hit([[0, { rFwd: 96, rUp: 10 }], [T0 - 0.2, { rFwd: 96, rUp: 10 }], [T0, { rFwd: 30, rUp: -16 }]], t); hb.visible = t < T0 - 0.05; const h = pinky(G.A, 'R'); hb.position.set(h.x, h.y - 0.1, h.z + 0.2);
      if (k === 0) { C(cam, q, [3.8, 2.2, 8.6], [3.4, 2.6, 7.8], [0.5, 3.2, 1.5], [0.5, 3.0, 1.5], 28); shake(cam, t, T0 + 0.12, 1.2); G.A.pose(ps(TUG(t, 2), drop, t < T0 ? { rLeg: Math.sin(t * 7) * 14, lLeg: -Math.sin(t * 7) * 14 } : hit([[T0 + 0.1, { bob: -0.25, lean: 10 }], [T0 + 0.5, { bob: 0, lean: 0 }]], t))); }
      else { faceCam(cam, q, hd(G.A), 8, { lens: 36, side: 0.6, dist: 7.0 }); G.A.pose(ps(idle(t), TUG(t, 2), talk(t, 0.4), { rFwd: 60 + Math.sin(t * 10) * 12, rUp: -24 })); } face(G.A, t, [[0, 'determined'], [T0 + 0.1, 'wince'], [d * 0.5, 'smug'], [d * 0.85, 'chill']]); G.U(t, cam, { blen: 1.3 }); }; },
  // 17 — Then my daughter Josie walked in with a suitcase.
  //   Blocking: (a) the door swings, the bell jumps; Josie strides in with a blue suitcase, beaming; (b) Sid turns from the chair — his whole face lifts.
  //   Camera: (a) wide from the back of the shop, lens 24; (b) close-up on Sid, lens 36.
  (S, cam) => { const E = BB(S, cam); const J = josie(S, 'beam', [11, 0, 4.8], -90); const Su = suitcase43(S); const G = ground(S, 'flat', [-1.0, 0, 0.5], -20, { n: 9 }); bricks(S, G.A); E.key(4, 5, 8, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.58]); E.update(t); E.door(hn([[0, 0], [0.4, 1]], t)); E.ring(t > 0.15 && t < 1.6 ? 1 : 0); const x = 11 - sm(t, 0.2, d * 0.75) * 7.4; place(J, x, 0, 4.8, -90); const wk = x > 3.7; J.pose(ps(wk ? walk(t, 0.9, 34) : idle(t), { rFwd: 8, rUp: 8 }, wk ? {} : hit([[d * 0.75, {}], [d * 0.9, { lUp: 130 }]], t))); const h = pinky(J, 'R'); Su.position.set(h.x, h.y - 1.5, h.z); Su.rotation.y = Math.PI / 2;
      const turn = sm(t, d * 0.4, d * 0.7); place(G.A, -1.0, 0, 0.5, -20 + turn * 80); G.A.pose(ps(idle(t), TUG(t, 2), look(lookAt(G.A, hd(J)), 0.5 * turn))); face(G.A, t, [[0, 'flat'], [d * 0.5, 'gasp'], [d * 0.72, 'cheerful']]);
      if (k === 0) C(cam, q, [-6.6, 4.6, 10.4], [-5.8, 4.5, 9.8], [6.6, 4.0, 4.7], [5.2, 4.1, 4.7], 24); else faceCam(cam, q, hd(G.A), 60, { lens: 36, side: -2.6, dist: 6.6 }); G.U(t, cam, { blen: 1.3 }); }; },
  // 18 — "Dad, I got the job! In the city. I leave Sunday."
  //   Blocking: (a) Josie, both fists up, bouncing; on "Sunday" the bounce runs out and she watches him; (b) two-shot: Sid frozen, the nine balloons very still.
  //   Camera: (a) close-up, lens 36; (b) profile two-shot, slow push, lens 28.
  (S, cam) => { const E = BB(S, cam); const J = josie(S, 'beam', [3.2, 0, 2.6], -90); const Su = suitcase43(S); Su.position.set(5.6, 0, 3.6); Su.rotation.y = 0.5; const G = ground(S, 'cheerful', [-0.6, 0, 2.6], 90, { n: 9 }); bricks(S, G.A); E.key(2, 5, 9, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.62]); E.update(t); const calm = sm(t, d * 0.55, d * 0.7);
      J.pose(ps(idle(t), talk(t), { rUp: 130 * (1 - calm) + Math.sin(t * 9) * 8 * (1 - calm), lUp: 130 * (1 - calm), bob: Math.abs(Math.sin(t * 7)) * 0.2 * (1 - calm) }, look(lookAt(J, hd(G.A)), 0.4))); face(J, t, [[0, 'beam'], [d * 0.3, 'cheerful'], [d * 0.62, 'softsmile'], [d * 0.85, 'nervous']]);
      G.A.pose(ps(idle(t, 1 - calm * 0.7), TUG(t, 2), look(lookAt(G.A, hd(J)), 0.4))); face(G.A, t, [[0, 'cheerful'], [d * 0.5, 'happy'], [d * 0.62, 'stunned']]);
      G.A.root.visible = k === 1; G.Bs.forEach(b => { b.g.visible = k === 1; }); if (k === 0) faceCam(cam, q, hd(J), -90, { lens: 36, side: 1.4, dist: 6.6 }); else C(cam, q, [1.3, 4.7, 12.5], [1.3, 4.7, 11.9], [1.3, 5.1, 2.6], [1.3, 5.2, 2.6], 20); G.U(t, cam, { blen: 2.6, boff: [-0.8, 0, -1.4] }); if (k === 0) G.Bs.forEach(b => { b.g.visible = false; b.str.visible = false; }); }; },
  // 19 — I had a whole speech ready.
  //   Blocking: Sid draws a huge breath, one finger up, mouth open, eyes shining…
  //   Camera: close-up, push in, lens 38.
  (S, cam) => { const E = BB(S, cam); const G = ground(S, 'stunned', [-0.6, 0, 2.6], 90, { n: 9 }); bricks(S, G.A); E.key(3, 5, 6, 0.9);
    return (t, d) => { E.update(t); G.A.pose(ps(idle(t), TUG(t, 2), hit([[0, {}], [0.35, { bob: 0.14, lean: -6, nod: -6 }], [0.7, { rFwd: 104, rUp: 6, bob: 0.2, lean: -8, nod: -8 }]], t), anticipate(t, 0.35))); face(G.A, t, [[0, 'stunned'], [0.3, 'determined'], [0.7, 'gasp']]); faceCam(cam, t / d, hd(G.A), 90, { lens: 38, side: -1.3, dist: 6.8, push: 1.2 }); G.U(t, cam, { blen: 1.3 }); }; },
  // 20 — "Good," I said. "Take a coat."
  //   Blocking: (a) the breath goes out of him; a flat "Good", a thumb jerked at the coat rack; (b) Josie's smile slips for one second, then she puts it back and nods.
  //   Camera: (a) close-up on Sid, lens 38; (b) close-up on Josie, lens 38.
  (S, cam) => { const E = BB(S, cam); const J = josie(S, 'eager', [3.2, 0, 2.6], -90); const G = ground(S, 'gasp', [-0.6, 0, 2.6], 90, { n: 9 }); bricks(S, G.A); E.key(2, 5, 8, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.update(t); G.A.pose(ps(idle(t), TUG(t, 2), talk(t, 0.7), hit([[0, { bob: 0.2, lean: -8, rFwd: 104 }], [0.3, { bob: 0, lean: 4, rFwd: 20, nod: 8 }], [d * 0.3, { rFwd: 20 }], [d * 0.42, { rUp: 70, rFwd: 30 }], [d * 0.6, { rUp: 20 }]], t))); face(G.A, t, [[0, 'gasp'], [0.25, 'flat'], [d * 0.5, 'frown']]);
      J.pose(ps(idle(t), look(lookAt(J, hd(G.A)), 0.4), hit([[d * 0.75, {}], [d * 0.88, { nod: 12 }], [d, { nod: 2 }]], t))); face(J, t, [[0, 'eager'], [d * 0.55, 'frown'], [d * 0.8, 'softsmile']]);
      J.root.visible = k === 1; G.A.root.visible = k === 0; if (k === 0) faceCam(cam, q, hd(G.A), 90, { lens: 38, side: -1.3, dist: 6.6 }); else faceCam(cam, q, hd(J), -90, { lens: 38, side: 1.4, dist: 6.6 }); G.U(t, cam, { blen: 1.3 }); if (k === 1) G.Bs.forEach(b => { b.g.visible = false; b.str.visible = false; }); }; },
  // 21 — That balloon came out the size of an armchair.
  //   Blocking: a yellow balloon swells out of nothing above Sid until it squeaks against the ceiling, shoving the nine aside: I'M GOING TO MISS YOU SO MUCH. His arm is hauled straight up. Josie reads it and smiles to herself; Sid stares at the floor.
  //   Camera: low wide from the shop floor, tilt up with the swelling, lens 22.
  (S, cam) => { const E = BB(S, cam); const J = josie(S, 'softsmile', [3.9, 0, 2.6], -90); const G = ground(S, 'frown', [-0.6, 0, 2.2], 30, { n: 9, r: 2.3, br: true }); G.B.r0 = 2.3; E.key(2, 4, 9, 0.9);
    return (t, d) => { E.update(t); C(cam, t / d, [2.6, 1.8, 12.6], [2.4, 2.2, 12.2], [1.6, 4.4, 2.4], [1.5, 5.2, 2.4], 20); const k = hn([[0.15, 0], [1.0, 1.1], [1.4, 1]], t); inflate(G.B, k);
      G.A.pose(ps(idle(t), { lUp: 36 + 40 * sm(t, 0.2, 1.0) }, { nod: 16, rFwd: 10 })); face(G.A, t, [[0, 'frown'], [0.8, 'nervous']]); J.pose(ps(idle(t), look(lookAt(J, [0, 6.6, 1.4]), 0.9 * sm(t, 0.4, 1.0)))); face(J, t, [[0, 'softsmile'], [0.9, 'whoa'], [d * 0.7, 'softsmile']]); G.U(t, cam, { len: 1.3, blen: 0.6, spread: 1.0, boff: [-4.6 * sm(t, 0.2, 1.0), 0.6, -2.0], y: 8.95 - G.B.r * 1.16, bx: -0.4, bz: -1.0 }); }; },
  // 22 — Saturday, at dinner, I tried again.
  //   Blocking: the kitchen behind the shop, night. Sid and Josie across the round table under the lamp; the armchair-balloon fills the corner over Sid. He puts down his fork, clears his throat; she looks up, hopeful.
  //   Camera: wide push toward the table, lens 24.
  (S, cam) => { const E = KT(S, cam); const { A, J, U } = dinner(S, 'nervous', 'happy', 2.3);
    return (t, d) => { E.update(t); C(cam, t / d, [0.6, 4.8, 13.4], [0.4, 4.5, 12.0], [0, 4.2, -1], [0, 4.2, -1], 20); A.pose(ps(idle(t, 0.6), SITP, { lUp: 24 }, hit([[0, { rFwd: 60 }], [d * 0.5, { rFwd: 60 }], [d * 0.7, { rFwd: 122, rUp: -16 }]], t), look(lookAt(A, hd(J)), 0.3))); face(A, t, [[0, 'nervous'], [d * 0.7, 'determined']]);
      J.pose(ps(idle(t, 0.6), SITP, { rFwd: 58 + Math.sin(t * 3) * 6 }, look(lookAt(J, hd(A)), 0.4 * sm(t, d * 0.5, d * 0.8)))); face(J, t, [[0, 'happy'], [d * 0.6, 'eager']]); U(t, cam); }; },
  // 23 — I said, "Pass the salt."
  //   Blocking: (a) Sid, face set for the big sentence — and out comes the salt; (b) Josie slides the shaker across without looking away from him, one eyebrow up.
  //   Camera: (a) close-up 3/4, lens 38; (b) close on Josie over the table, lens 36.
  (S, cam) => { const E = KT(S, cam); const { A, J, U, B } = dinner(S, 'determined', 'eager', 2.3); const Sa = salt43(S); B.mat.emissiveIntensity = 0.1; E.lamp.intensity = 20;
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); A.pose(ps(idle(t, 0.6), SITP, { lUp: 24 }, talk(t, 0.7), { rFwd: 70 }, hit([[0, { nod: -4 }], [0.3, { nod: 10 }]], t))); face(A, t, [[0, 'determined'], [0.28, 'flat']]);
      const s = sm(t, d * 0.55, d * 0.85); J.pose(ps(idle(t, 0.6), SITP, { rFwd: 62 + s * 26, rUp: -6 })); face(J, t, [[0, 'eager'], [d * 0.45, 'unimpressed'], [d * 0.8, 'eyebrow']]); Sa.position.set(1.2 - s * 1.9, K43.top, -0.3);
      if (k === 0) faceCam(cam, q, hd(A), 90, { lens: 38, side: -4.6, dist: 5.6 }); else faceCam(cam, q, hd(J), -90, { lens: 36, side: 4.6, dist: 5.8, up: 0.5 }); U(t, cam); }; },
  // 24 — Now it was the size of the kitchen. We ate outside.
  //   Blocking: (a) the balloon swells until it fills the kitchen, pressing both of them down over their plates; (b) the pavement outside the shop at night: the two of them at the little table under the street lamp, eating in silence, while the shop window bulges yellow behind them: …MISS YOU SO MUCH.
  //   Camera: (a) wide, the balloon coming at the lens, lens 22; (b) wide from the road, slow push, lens 24.
  (S, cam) => { const K = new THREE.Group(), O = new THREE.Group(); S.add(K); S.add(O); let E, E2, DN, A2, J2, tb;
    E = KT(K, cam); DN = dinner(K, 'flat', 'unimpressed', 2.3); S.background = K.background; S.userData.look = 'night'; S.userData.creep = 0.5;
    return (t, d) => { const [k, q] = seg(t, d, [0.5]);
      if (k === 0) { E.update(t); C(cam, q, [0.6, 3.6, 13.4], [0.4, 3.4, 12.4], [0, 4.6, -1], [0, 4.4, -1], 20); const dn = sm(t, 0.1, d * 0.42), r = 2.3 + dn * 2.1; DN.B.set(r);
        DN.A.pose(ps(SITP, { lUp: 24, lean: -12 * dn, tilt: -10 * dn, nod: 8 * dn, rFwd: 60 })); DN.J.pose(ps(SITP, { lean: -12 * dn, tilt: -10 * dn, nod: 8 * dn, rFwd: 60, lFwd: 60 })); face(DN.A, t, [[0, 'flat'], [0.5, 'wince']]); face(DN.J, t, [[0, 'unimpressed'], [0.6, 'wince']]); DN.B.g.position.set(lerp(-3.2, 0, dn), lerp(5.73, 7.2, dn), lerp(-3.4, -3.2, dn)); DN.B.g.rotation.y = 0.05; DN.B.tie(pinky(DN.A, 'L')); DN.Bs.forEach(b => { b.g.visible = false; b.str.visible = false; }); }
      else { if (!E2) { K.visible = false; S.remove(K); [...S.children].forEach(c => { if (c.isLight) S.remove(c); }); E2 = H(S, cam, { time: 'night', at: [3, 1], bulge: true }); tb = table43(S, 2.2, 2.75); tb.position.set(3.4, 0, 0.6); const c1 = chair43(S, 90), c2 = chair43(S, -90); c1.position.set(-0.3, 0, 0.6); c2.position.set(7.1, 0, 0.6); A2 = sid(S, 'flat', [-0.3, 0, 0.6], 90); J2 = josie(S, 'flat', [7.1, 0, 0.6], -90); sitOn(A2, 1.7); sitOn(J2, 1.7); E2.key(3.4, 5, 8, 0.45); E2.key(3.4, 7.5, 2, 0.4, 1, 0xffc880); }
        E2.update(t); C(cam, q, [5.6, 3.4, 13.6], [5.0, 3.6, 12.2], [2.6, 4.6, -1], [2.4, 4.8, -1], 24); const ch = Math.sin(t * 5);
        A2.pose(ps(idle(t, 0.5), SITP, { rFwd: 66 + ch * 8, nod: 14, lFwd: 50 })); J2.pose(ps(idle(t, 0.5, 2), SITP, { rFwd: 66 - ch * 8, nod: 12, lFwd: 50 }, q > 0.5 ? { turn: -50, nod: -8 } : {})); face(J2, t, [[0, 'flat'], [d * 0.78, 'eyebrow']]); } }; },
  // 25 — Sunday, she packed her little yellow car.
  //   Blocking: morning on Barber Row. Josie heaves the suitcase into the back of a small yellow hatchback; Sid stands on the kerb, arm hauled up by a balloon the size of a kitchen, bricks in his pockets.
  //   Camera: low wide from across the road, crane up a little, lens 20 (scale).
  (S, cam) => { const E = H(S, cam, { ...DAY, at: [0, 5] }); const car = car43(S); car.g.position.set(3.2, 0, 8.6); car.hatch(1); const J = josie(S, 'determined', [-4.4, 0, 8.6], 90); const Su = suitcase43(S); const G = ground(S, 'frown', [-3.4, 0, 1.6], 30, { n: 9, r: 5.6 }); E.key(-1, 6, 12, 0.9);
    return (t, d) => { E.update(t); C(cam, t / d, [-11.5, 2.0, 17.4], [-10.5, 2.8, 17.2], [-0.4, 6.4, 5.0], [-0.4, 7.2, 5.0], 20); const k = hn([[0.2, 0], [1.0, 1]], t, x => x * x * (3 - 2 * x));
      J.pose(ps(idle(t), hit([[0, { rFwd: 40, lFwd: 40, lean: 10 }], [0.6, { rFwd: 96, lFwd: 96, lean: -4 }], [1.1, { rFwd: 84, lFwd: 84, lean: 12 }], [1.6, { rFwd: 20, lFwd: 20 }]], t), anticipate(t, 0.4))); const a = pinky(J, 'R'), b = pinky(J, 'L'); if (t < 1.1) Su.position.set((a.x + b.x) / 2 + 0.3, (a.y + b.y) / 2 - 0.7, 8.6); else Su.position.set(-0.6, 2.2, 8.6); Su.rotation.y = Math.PI / 2; face(J, t, [[0, 'determined'], [1.2, 'happy']]);
      G.A.pose(ps(idle(t), ARM_UP(t), look(lookAt(G.A, hd(J)), 0.6))); G.U(t, cam, { len: 2.6, blen: 0.8, spread: 2.2 }); }; },
  // 26 — This was it. I opened my mouth.
  //   Blocking: Sid on the kerb, jaw working; he squares his shoulders, breathes in, opens his mouth…
  //   Camera: close-up 3/4, slow push, lens 38.
  (S, cam) => { const E = H(S, cam, { ...DAY, at: [0, 5] }); const car = car43(S); car.g.position.set(5.0, 0, 9.4); const J = josie(S, 'eager', [1.4, 0, 4.2], -90); J.root.visible = false; const G = ground(S, 'nervous', [-3.4, 0, 4.2], 90, { n: 9, r: 5.6 }); E.key(0, 6, 10, 0.9);
    return (t, d) => { E.update(t); faceCam(cam, t / d, hd(G.A), 90, { lens: 38, side: -3.0, dist: 6.4, push: 1.1 }); G.A.pose(ps(idle(t), ARM_UP(t), hit([[0, {}], [d * 0.45, { nod: 6 }], [d * 0.7, { bob: 0.16, lean: -6, nod: -6 }]], t), anticipate(t, d * 0.6))); face(G.A, t, [[0, 'nervous'], [d * 0.4, 'determined'], [d * 0.78, 'gasp']]); J.pose(ps(idle(t), look(lookAt(J, hd(G.A)), 0.4))); G.U(t, cam, { len: 2.6 }); }; },
  // 27 — "Check your tires."
  //   Blocking: over Sid's pointing arm: Josie's hopeful face falls; she nods at the tyre, then gives him the small smile again.
  //   Camera: close on Josie past Sid's shoulder, lens 36.
  (S, cam) => { const E = H(S, cam, { ...DAY, at: [0, 5] }); const car = car43(S); car.g.position.set(5.0, 0, 9.4); const J = josie(S, 'eager', [1.4, 0, 4.2], -90); const G = ground(S, 'flat', [-3.4, 0, 4.2], 90, { n: 9, r: 5.6 }); E.key(-2, 6, 9, 0.9);
    return (t, d) => { E.update(t); C(cam, t / d, [-5.8, 5.4, 8.6], [-5.2, 5.3, 7.8], [1.2, 4.5, 4.2], [1.3, 4.5, 4.2], 36); G.A.pose(ps(idle(t), ARM_UP(t), talk(t, 0.7), hit([[0, { rFwd: 20 }], [0.25, { rFwd: 62, rUp: 30 }]], t))); J.pose(ps(idle(t), look(lookAt(J, hd(G.A)), 0.4), hit([[d * 0.5, {}], [d * 0.7, { nod: 14 }], [d * 0.9, { nod: 0 }]], t))); face(J, t, [[0, 'eager'], [d * 0.35, 'frown'], [d * 0.8, 'softsmile']]); G.U(t, cam, { len: 2.6 }); }; },
  // 28 — She hugged me, around the bricks, and drove away.
  //   Blocking: (a) Josie hugs him; Sid's free arm hovers, then pats her back twice; (b) the yellow car pulls out and shrinks down Barber Row toward the hill; Sid, small on the kerb, lifts a hand too late.
  //   Camera: (a) medium two-shot, lens 30; (b) low wide down the street after the car, lens 22.
  (S, cam) => { const E = H(S, cam, { ...DAY, at: [0, 5] }); const car = car43(S); const J = josie(S, 'softsmile', [-0.7, 0, 4.2], -90); const G = ground(S, 'stunned', [-3.4, 0, 4.2], 90, { n: 9, r: 5.6 }); allow(S, ['sid', 'josie']); E.key(0, 6, 10, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.46]); E.update(t); const T2 = d * 0.46, u = Math.max(0, t - T2);
      if (k === 0) { car.g.position.set(5.0, 0, 9.4); J.root.visible = true; J.pose(ps(HUG, { nod: 16, lean: 6 })); G.A.pose(ps(ARM_UP(t), hit([[0, { rFwd: 20 }], [0.5, { rFwd: 70, rUp: -10 }]], t), { rFwd: t > 0.6 ? Math.max(0, Math.sin(t * 9)) * 12 : 0, nod: 10 })); C(cam, q, [-1.8, 4.8, 13.6], [-2.0, 4.7, 12.2], [-2.1, 4.2, 4.2], [-2.1, 4.3, 4.2], 30); }
      else { J.root.visible = false; const x = 5.0 + u * u * 9 + u * 6; car.g.position.set(x, 0, 9.4); car.spin(x); place(G.A, -3.4, 0, 4.2, 90); G.A.pose(ps(idle(t), ARM_UP(t), hit([[T2 + 0.5, {}], [T2 + 0.9, { rUp: 110 }]], t))); C(cam, q, [-14, 2.8, 6.2], [-13, 3.2, 6.4], [14, 4.2, 8.2], [20, 4.6, 8.2], 22); }
      face(G.A, t, [[0, 'stunned'], [0.6, 'nervous'], [T2, 'frown'], [d * 0.85, 'worried']]); G.U(t, cam, { len: 2.6 }); }; },
  // 29 — And the balloon got bigger than my shop.
  //   Blocking: the balloon swells — past the awning, past the roof, wider than the whole building; its shadow spreads over the cobbles and over Sid, who looks up.
  //   Camera: very low on the road looking up, slow tilt, lens 18 (scale + shadow).
  (S, cam) => { const E = H(S, cam, { ...DAY, at: [0, 5] }); const G = ground(S, 'worried', [0.5, 0, 4.0], 20, { n: 9, r: 5.6 }); const Sh = shade43(S, 6); E.key(1, 4, 10, 1.0);
    return (t, d) => { E.update(t); C(cam, t / d, [6.5, 0.9, 16.2], [5.5, 1.2, 15.6], [0, 9, 2], [-0.4, 13.5, 1], 18); const r = 5.6 + sm(t, 0.1, d * 0.9) * 6.2; G.B.set(r); Sh.scale.set(r * 1.1, r * 0.9, 1); Sh.position.set(-2, 0.06, 5); Sh.material.opacity = 0.2 + 0.25 * sm(t, 0.1, d); E.sun.intensity = 3.3 - 1.2 * sm(t, 0.2, d);
      G.A.pose(ps(idle(t), ARM_UP(t), { nod: -26 * sm(t, 0.3, 1.0), rUp: 20 }, { bob: Math.sin(t * 9) * 0.03 })); face(G.A, t, [[0, 'worried'], [d * 0.5, 'gasp']]); G.U(t, cam, { len: 3.2 }); }; },
  // 30 — The bricks did nothing. I grabbed the barber pole.
  //   Blocking: (a) his shoes leave the pavement; two bricks slide out of the pockets and clatter down; (b) Sid drifts up past his own shop front and throws his free arm around the striped pole on the wall.
  //   Camera: (a) ground level on the feet, lens 34; (b) 3/4 from the street, tilting up with him, lens 28.
  (S, cam) => { const E = H(S, cam, { ...DAY, at: [4, 2] }); const G = ground(S, 'terror', [3.6, 0, 1.6], 20, { n: 9, r: 11.8, br: false }); const br = [brick43(S), brick43(S)]; E.key(6, 7, 6, 1.0); E.sun.intensity = 2.3;
    return (t, d) => { const [k, q] = seg(t, d, [0.42]); E.update(t); const T2 = d * 0.42;
      if (k === 0) { const y = sm(t, 0.15, T2) * 1.5; place(G.A, 3.6, y, 1.6, 20); C(cam, q, [8.6, 0.5, 9.6], [8.0, 0.8, 8.8], [3.8, 1.2, 1.8], [3.8, 2.0, 1.8], 30); br.forEach((b, i) => { const u = Math.max(0, t - 0.3 - i * 0.25), yy = Math.max(0.22, y + 1.9 - u * u * 16); b.position.set(3.0 + i * 1.3, u > 0 ? yy : y + 1.9, 2.2 + i * 0.3); b.rotation.set(u * 5, i, u * 3 * (yy > 0.23 ? 1 : 0)); b.visible = u > 0; }); G.A.pose(ps(ARM_UP(t), { rUp: 40 + Math.sin(t * 9) * 20, rLeg: Math.sin(t * 8) * 22, lLeg: -Math.sin(t * 8) * 22 })); }
      else { const u = t - T2, y = 1.5 + sm(u, 0, d - T2) * 2.4, m = sm(u, 0, 0.9); place(G.A, 3.6 + m * 4.0, y, 1.6 - m * 3.0, 20 - m * 80); C(cam, q, [1.6, 4.2, 8.6], [2.2, 5.6, 7.8], [6.6, 5.2, -1.4], [6.8, 7.0, -1.6], 28); G.A.pose(ps(ARM_UP(t), hit([[T2, { rUp: 40 }], [T2 + 0.9, { rUp: 86, rFwd: 10 }]], t), { rLeg: Math.sin(t * 8) * 18, lLeg: -Math.sin(t * 8) * 18 })); }
      face(G.A, t, [[0, 'terror'], [T2, 'yell'], [d * 0.8, 'determined']]); G.U(t, cam, { len: 4, bz: 1.5 }); }; },
];

// dinner in the kitchen: Sid (left chair) and Josie (right chair) at the round table, the big balloon over Sid
export function dinner(S, fa, fj, r = 2.3) { const A = sid(S, fa, [-3.3, 0, -1], 90); sitOn(A, K43.seat); const J = josie(S, fj, [3.3, 0, -1], -90); sitOn(J, K43.seat); const B = big(S, r); const Bs = bunch(S, 9); bricks(S, A);
  const U = (t, cam) => { const w = pinky(A, 'L'); B.g.position.set(-3.2 + Math.sin(t * 0.8) * 0.12, 8.4 - B.r * 1.16, -3.4); B.g.rotation.y = Math.atan2(cam.position.x - B.g.position.x, cam.position.z - B.g.position.z) * 0.6; B.tie(w); flyBunch(Bs, A, t, cam, { at: [-5.4, 2.6, -5.2], len: 0.4, spread: 0.8 }); Bs.forEach(b => b.tie(w)); };
  return { A, J, B, Bs, U }; }
