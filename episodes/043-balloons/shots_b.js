// Episode 043 (I Never Said It) — lines 31–63: up over the rooftops, the town pops like popcorn, the slow chase, the hill road, sixty feet tall, the back seat, "I'm going to miss you", the whoopee cushion, the tiny balloon, home.
import * as THREE from 'three';
import { idle, walk, D, camPath as C, seg, hit, talk, lookAt, anticipate, pinky, sitOn, HUG, car43, coat43, handset43, pole43, shade43, B43 } from '../../engine/kit.js';
import { sid, josie, mk, townie, NEIGH, WIFE, ps, ramp, sm, lerp, place, faceCam, hd, allow, hn, sml, shake, look, face, V, H, BB, RG, bal, inflate, fly, popAt, airSid, pup, puffs } from './common.js';
import { DAY, GOLD, bab } from './shots_a.js';

const CX = 10;                                            // where the car stops on the hill road
const J0 = [CX - 1.5, 0, 7.4], S0 = [CX + 5, 3.2, 8.4];   // she gets out / he hangs there
const JH = [CX - 6.2, 0, 2.0];                            // Josie at the hatch
const J1 = [CX - 5.4, 0, 7.6], S1 = [CX - 0.2, 0, 8.4];   // the last talk
const RY = (a, b) => Math.atan2(b[0] - a[0], b[2] - a[2]) / D;
const HANG = (t) => ({ lUp: 166 + Math.sin(t * 2.1) * 3, rLeg: Math.sin(t * 1.9) * 7, lLeg: -Math.sin(t * 1.9) * 7, bodyTilt: Math.sin(t * 1.3) * 3, lean: 3 });
const UP = (t) => ({ lUp: 160 + Math.sin(t * 2) * 3 });
// Josie driving: seated in the car at cx
const drive = (S, car, f = 'happy') => { const J = josie(S, f, [0, 0, 0], 90); if (J.blob) J.blob.visible = false; return { J, U: (cx, t, pose = {}) => { car.g.position.set(cx, 0, 2); car.spin(cx); place(J, cx + 0.4, -0.6, 3.1, 90); J.pose(ps({ rLeg: 90, lLeg: 90, rFwd: 66, lFwd: 66, bob: Math.sin(t * 13) * 0.02 }, pose)); } }; };
// far balloons over the roofs that pop one after another
function popcorn(S, n = 34, seed = 5) { let s = seed * 9301 + 49297; const R = () => (s = (s * 9301 + 49297) % 233280) / 233280; const cols = [0xd8281e, 0x2a7ad8, 0x3aa85a, 0xe8862a, 0xd84a9a, 0x2ab0b0, 0x8a4ad8, 0xe8b020]; const L = [...Array(n)].map((_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1.5, 14, 10), new THREE.MeshStandardMaterial({ color: cols[i % 8], roughness: 0.3, emissive: cols[i % 8], emissiveIntensity: 0.15 })); m.scale.y = 1.14; const far = i > 12; m.position.set(far ? -90 + R() * 240 : -30 + R() * 80, far ? 16 + R() * 12 : 9 + R() * 5, far ? (R() < 0.6 ? -20 - R() * 110 : 34 + R() * 70) : 4 + R() * 9); S.add(m); const f = new THREE.Mesh(new THREE.SphereGeometry(2.6, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 })); f.position.copy(m.position); f.visible = false; S.add(f); return { m, f, t0: R(), y: m.position.y, ph: R() * 6 }; });
  return (t, d, a = 0.1, b = 0.95) => L.forEach(({ m, f, t0, y, ph }) => { const tp = (a + t0 * (b - a)) * d; m.visible = t < tp; m.position.y = y + Math.sin(t * 1.4 + ph) * 0.3; f.visible = t >= tp && t < tp + 0.1; if (f.visible) f.scale.setScalar(0.5 + (t - tp) * 12); }); }

export const SHOTS_B = [
  // 31 — The pole came with me.
  //   Blocking: the brackets let go with a crack and a puff of plaster; Sid rises past the upstairs windows hugging four feet of striped pole, face completely blank.
  //   Camera: 3/4 from the street, tilting up with him, lens 28.
  (S, cam) => { const E = H(S, cam, { ...DAY, at: [6, 2], pole: false }); const F = airSid(S, { f: 'terror', r: 11.8 }); const pf = puffs(S, 10, 0xf4ead2); E.key(4, 9, 8, 1.0); E.sun.intensity = 2.3;
    return (t, d) => { E.update(t); const y = 3.9 + sm(t, 0.15, d) * 7.5, z = -1.2 + sm(t, 0.15, d) * 2.6; C(cam, t / d, [1.4, 4.6, 9.6], [1.0, 7.0, 10.4], [6.6, 7.6, -1.2], [6.4, y + 5.0, 0], 28); shake(cam, t, 0.15, 1.0);
      F.U(t, [7.2, y, z], -24, cam, { len: 4, bz: 1.5, kick: 0.6 }); face(F.A, t, [[0, 'terror'], [0.45, 'blank'], [d * 0.8, 'flat']]); pf(t - 0.15, [6.3, 7.4, -2.6], [0, 0.15, 0.25], t > 0.15 && t < 1.2 ? 1 : 0, 9, 0.8, 0.5); }; },
  // 32 — I went up over the rooftops, yelling.   (also the HOOK)
  //   Blocking: Sid, tiny, legs pedalling, rises over Barber Row under a balloon bigger than his shop; chimneys, the clock tower and the hills drop away below him.
  //   Camera: high wide beside him, craning up and back as he climbs, lens 22 (scale: tiny man, huge balloon, the whole town).
  (S, cam) => { const E = H(S, cam, { ...GOLD, at: [0, 4], pole: false, area: 70 }); const F = airSid(S, { f: 'yell', r: 11.8 }); E.key(-6, 30, 16, 1.4);
    return (t, d) => { E.update(t); const p = Math.min(1.25, t / d), y = 15 + p * 13; C(cam, Math.min(1, p), [-20, 23, 33], [-25, 31, 38], [2, y + 15, 3], [2, y + 16, 3], 22); E.key(-6, y + 6, 14, 1.4);
      F.U(t, [3 - p * 2, y, 3], -30, cam, { kick: 1.5, pose: talk(t, 0.6) }); face(F.A, t, [[0, 'yell'], [d * 0.7, 'terror']]); }; },
  // 33 — Only one way down. You say them.
  //   Blocking: high over the town, Sid looks along his arm at the nine little balloons bobbing round his fist — then sets his jaw.
  //   Camera: medium on Sid and the bunch against the sky, slow push, lens 30.
  (S, cam) => { const E = H(S, cam, { ...GOLD, at: [0, 4], pole: false }); const F = airSid(S, { f: 'worried' }); E.key(8, 46, 14, 1.3);
    return (t, d) => { E.update(t); C(cam, t / d, [7.4, 46.4, 16.5], [6.4, 46.8, 15.0], [2.8, 47.0, 4], [2.8, 47.2, 4], 30); F.U(t, [2, 40, 4], 14, cam, { kick: 0.5, pose: { turn: 30 * (1 - sm(t, d * 0.55, d * 0.75)), nod: -22 * (1 - sm(t, d * 0.55, d * 0.75)) } }); face(F.A, t, [[0, 'worried'], [d * 0.6, 'determined']]); }; },
  // 34 — "Babbage! It's crooked! It's always been crooked!"
  //   Blocking: (a) Sid bellows straight down between his shoes; (b) far below on the cobbles Mr. Babbage looks up, one hand flying to his fringe; two neighbours turn to stare at it.
  //   Camera: (a) from below and in front, lens 30; (b) steep high angle (Sid's view), push in, lens 34.
  (S, cam) => { const E = H(S, cam, { ...GOLD, at: [2, 7], pole: false }); const F = airSid(S, { f: 'yell' }); const Bb = bab(S, 'happy', [2, 0, 7.5], 10); const T1 = townie(S, 1, [-3.2, 0, 9.4], 60, 'happy'), T2 = townie(S, 2, [7.2, 0, 9.0], -70, 'happy'); E.key(8, 44, 14, 1.3); E.key(3, 8, 13, 0.9, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); F.U(t, [2, 40, 4], 10, cam, { kick: 0.8, pose: ps(talk(t), { nod: 30, lean: 14 }) });
      if (k === 0) C(cam, q, [6.6, 41.5, 15], [6.0, 42.0, 14], [2.6, 46.0, 4], [2.6, 46.2, 4], 30); else C(cam, q, [3.4, 15, 15.5], [3.0, 13.4, 14.4], [2, 4.2, 7.5], [2, 4.4, 7.5], 34);
      Bb.pose(ps(idle(t), { nod: -34 }, hit([[d * 0.6, {}], [d * 0.74, { rFwd: 132, rUp: -14 }]], t))); face(Bb, t, [[0, 'happy'], [d * 0.56, 'appalled'], [d * 0.85, 'gasp']]); [T1, T2].forEach((A, i) => { A.pose(ps(idle(t, 1, i), look(lookAt(A, t > d * 0.75 ? hd(Bb) : [2, 30, 4]), 0.9))); face(A, t, [[0, 'happy'], [d * 0.8 + i * 0.08, 'ooh']]); }); }; },
  // 35 — Pop. I dropped a foot.
  //   Blocking: the red balloon by his fist bursts; Sid drops one notch, bounces on the strings, and looks at us: that's it?
  //   Camera: medium, a small drop with him, lens 30.
  (S, cam) => { const E = H(S, cam, { ...GOLD, at: [0, 4], pole: false }); const F = airSid(S, { f: 'yell' }); E.key(8, 46, 14, 1.3);
    return (t, d) => { E.update(t); const y = 40 - hn([[0.2, 0], [0.5, 1.3], [0.8, 1.0]], t); C(cam, t / d, [6.6, 46.0, 15.4], [6.4, 45.4, 15.0], [2.8, 46.6, 4], [2.8, 45.8, 4], 30); F.U(t, [2, y, 4], 14, cam, { kick: 0.5, bobK: 0.3, pose: t > 0.9 ? { turn: -8, nod: 6 } : { turn: 28, nod: -20 } }); popAt(F.Bs[0], t, 0.2); face(F.A, t, [[0, 'yell'], [0.2, 'wince'], [0.8, 'flat'], [d * 0.8, 'eyebrow']]); }; },
  // 36 — Then my neighbor yelled, "I hate your dog!"
  //   Blocking: the neighbour at his fence, hands cupped, roars it at the dog; his blue balloon bursts over his head and he blinks at the shreds. The dog tilts its head.
  //   Camera: low 3/4 from the pavement, quick push, lens 30.
  (S, cam) => { const E = H(S, cam, { ...GOLD, at: [-15, 0] }); const N = mk(S, NEIGH, 'neigh', 'yell', [-17, 0, -4.7], 20); const Dg = pup(S, [-12.4, 0, 1.6], 228); const B = bal(S, ['I HATE', 'YOUR DOG'], 0x2a7ad8, 1.0); E.key(-14, 6, 5, 1.0);
    return (t, d) => { E.update(t); const T0 = d * 0.62; C(cam, t / d, [-13.4, 3.8, 9.6], [-14.0, 4.2, 8.2], [-16.4, 4.9, -4.7], [-16.6, 5.2, -4.7], 28);
      N.pose(ps(idle(t), talk(t, 1.2), { lUp: 34, lean: 14, nod: 10 }, hit([[0, { rFwd: 60 }], [0.25, { rFwd: 124, rUp: -16 }], [T0, { rFwd: 124, rUp: -16 }], [T0 + 0.3, { rFwd: 30, lean: -14, nod: -24 }]], t), anticipate(t, 0.25))); face(N, t, [[0, 'yell'], [T0, 'stunned'], [d * 0.88, 'relieved']]);
      Dg.update(t, { wag: t > T0 ? 1 : 0.2, tilt: 18 * sm(t, 0.3, 0.7), nod: -14 }); fly(B, N, t, cam, { len: 2.0 }); popAt(B, t, T0); }; },
  // 37 — His wife yelled, "I hate your singing!"
  //   Blocking: his wife leans in beside him, fists on her apron, and lets him have it; her pink balloon bursts. He turns to her with his mouth open.
  //   Camera: two-shot over the fence, lens 28.
  (S, cam) => { const E = H(S, cam, { ...GOLD, at: [-15, 0] }); const N = mk(S, NEIGH, 'neigh', 'relieved', [-18.6, 0, -4.7], 30); const Wf = mk(S, WIFE, 'wife', 'scold', [-13.4, 0, -4.7], -62); const B = bal(S, ['I HATE YOUR', 'SINGING'], 0xd84a9a, 1.0); E.key(-15, 6, 5, 1.0);
    return (t, d) => { E.update(t); const T0 = d * 0.66; C(cam, t / d, [-13.4, 3.6, 9.6], [-14.2, 3.8, 8.4], [-16.0, 3.9, -4.7], [-16.0, 4.1, -4.7], 28);
      Wf.pose(ps(idle(t), talk(t, 1.3), { lUp: 34, rFwd: 40, rUp: -40, lean: 5 }, hit([[0.1, {}], [0.35, { lean: 5, nod: 4 }]], t))); face(Wf, t, [[0, 'scold'], [T0, 'gasp'], [d * 0.9, 'smug']]);
      N.pose(ps(idle(t), hit([[0.2, { turn: 0 }], [0.55, { turn: 40, lean: -8 }]], t))); face(N, t, [[0, 'relieved'], [0.4, 'stunned'], [d * 0.8, 'appalled']]); fly(B, Wf, t, cam, { len: 2.0 }); popAt(B, t, T0); }; },
  // 38 — The whole town started popping like popcorn.
  //   Blocking: the whole of Barber Row from the air: sixteen neighbours in pairs, yelling and pointing; balloons bursting all down the street and out over the roofs, one after another.
  //   Camera: high crane looking down the street, descending, lens 20 (crowd scale).
  (S, cam) => { const E = H(S, cam, { ...GOLD, at: [4, 6], pole: false, area: 60 }); const pc = popcorn(S); const P = [...Array(16)].map((_, i) => { const pr = Math.floor(i / 2), a = i % 2; const x = -22 + pr * 7.2 + a * 2.9, z = pr % 2 ? 10.4 : 5.2; const A = townie(S, i, [x, 0, z], a ? -90 : 90, 'yell'); A.root.name = 'town' + i; return { A, a }; }); E.key(4, 12, 14, 1.2);
    return (t, d) => { E.update(t); C(cam, t / d, [-36, 25, 25], [-31, 19, 23], [6, 4, 7], [8, 4, 7], 20); pc(t, d);
      P.forEach(({ A, a }, i) => { const on = Math.sin(t * 2.2 + Math.floor(i / 2)) > 0 ? a : 1 - a; A.pose(ps(idle(t, 1, i), on ? talk(t + i, 1.2) : {}, on ? { rFwd: 70 + Math.sin(t * 7 + i) * 20, lean: 10 } : { lean: -8, rUp: 30 })); }); }; },
  // 39 — But the big one only pops for one person.
  //   Blocking: from under his shoes: Sid looks up the string at the words filling the sky. They do not budge.
  //   Camera: low angle up past him to the balloon, slow push up the string, lens 20.
  (S, cam) => { const E = H(S, cam, { ...GOLD, at: [0, 4], pole: false }); const F = airSid(S, { f: 'worried', small: 8, from: 1 }); E.key(6, 42, 12, 1.2);
    return (t, d) => { E.update(t); C(cam, t / d, [6.5, 33, 26], [6.0, 35, 24], [2.4, 50, 4], [2.4, 53, 4], 18); F.U(t, [2, 40, 4], 10, cam, { kick: 0.4, pose: { nod: -34, rFwd: 0 } }); face(F.A, t, [[0, 'worried'], [d * 0.6, 'frown']]); }; },
  // 40 — And she was a yellow dot on the hill road.
  //   Blocking: over Sid's shoulder: far across the roofs the road winds up the east hill, and on it one small yellow dot is climbing away.
  //   Camera: long lens past his shoulder, slow push toward the dot, lens 36 → 44.
  (S, cam) => { const E = H(S, cam, { ...GOLD, at: [60, 6], pole: false, fog: [160, 1700] });
    return (t, d) => { E.update(t); const p = E.dot(0.55 + t / d * 0.05); C(cam, t / d, [44, 52, 12], [47, 52.4, 11.5], [p.x - 6, p.y + 10, p.z], [p.x, p.y + 6, p.z], 44, 58); cam.position.y += Math.sin(t * 1.2) * 0.3; }; },
  // 41 — All I had was a hair dryer.
  //   Blocking: Sid fishes the teal hair dryer out of his apron, looks at it, looks at the hill, and clicks it on.
  //   Camera: close-up, lens 36.
  (S, cam) => { const E = H(S, cam, { ...GOLD, at: [60, 6], pole: false }); const F = airSid(S, { f: 'eyebrow', small: 8, from: 1, back: true, dryer: true }); const pf = puffs(S, 10); E.key(64, 50, 14, 1.2);
    return (t, d) => { E.update(t); const up = hit([[0, { rFwd: 10 }], [0.45, { rFwd: 92, rUp: -22 }]], t); F.Dr.scale.setScalar(1.1); F.U(t, [60, 44.4, 6.4], 24, cam, { kick: 0.4, pose: ps(up, { turn: t < d * 0.55 ? -26 : 20, nod: t < d * 0.55 ? 16 : -4 }), dry: -60 }); faceCam(cam, t / d, hd(F.A, 0.0), 24, { lens: 32, side: -0.8, dist: 7.6, up: 0.1 }); face(F.A, t, [[0, 'eyebrow'], [d * 0.55, 'determined']]);
      const h = pinky(F.A, 'R'); pf(t, [h.x - 0.9, h.y + 0.45, h.z + 0.5], [-0.87, 0, 0.5], t > d * 0.7 ? 0.7 : 0, 12, 0.6, 0.2); }; },
  // 42 — It was a slow chase.
  //   Blocking: a huge empty sky over the fields: one small man under one big balloon, hair dryer puffing behind him, inching to the right. A bird overtakes him without trying.
  //   Camera: locked-off extreme wide with a slow drift, lens 24 (scale: tiny figure, vast landscape).
  (S, cam) => { const E = H(S, cam, { ...GOLD, at: [200, 0], pole: false, fog: [200, 1800] }); const F = airSid(S, { f: 'determined', small: 8, from: 1, back: true, dryer: true }); const pf = puffs(S, 12); const bird = new THREE.Group(); S.add(bird); const wm = new THREE.MeshStandardMaterial({ color: 0x2a2a30, roughness: 0.8 }); const wings = [-1, 1].map(s => { const w = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.08, 1.6), wm); w.geometry.translate(0, 0, 0.8 * s); bird.add(w); return w; }); bird.add(new THREE.Mesh(new THREE.SphereGeometry(0.4, 8, 6), wm)); bird.scale.setScalar(1.6);
    return (t, d) => { E.update(t); const x = 186 + t * 2.2; C(cam, t / d, [196, 46, 150], [199, 46, 146], [198, 58, 0], [199, 58, 0], 24); F.U(t, [x, 44, 6], 90, cam, { kick: 0.3, pose: { rFwd: -30, rUp: 20 }, dry: -90 }); const h = pinky(F.A, 'R'); pf(t, [h.x - 0.8, h.y + 0.4, h.z], [-1, 0, 0], 1, 10, 0.9, 0.5);
      bird.position.set(150 + t * 34, 52 + Math.sin(t * 2) * 0.8, 10); wings.forEach((w, i) => { w.rotation.x = Math.sin(t * 14) * 0.7 * (i ? 1 : -1); }); }; },
  // 43 — I caught her on the hill, and knocked on her window.
  //   Blocking: the hill road at golden hour. The yellow car hums along; Sid drifts up beside the driver's door under the balloon and raps on the window frame. Josie, singing along to something, hasn't noticed yet.
  //   Camera: tracking backward ahead of the car, lens 28.
  (S, cam) => { const E = RG(S, cam, { at: [-30, 2] }); const car = car43(S); const Dv = drive(S, car, 'happy'); const F = airSid(S, { f: 'determined', small: 8, from: 1, back: true }); E.key(-20, 6, 12, 0.9);
    return (t, d) => { const cx = -50 + t * 12; E.update(t); E.focus(cx, 2); E.key(cx + 8, 6, 10, 0.9); C(cam, t / d, [cx + 19, 4.2, 8.0], [cx + 16.5, 4.5, 8.4], [cx + 0.6, 4.4, 4.6], [cx + 0.6, 4.6, 4.6], 28);
      const kn = t > d * 0.45 ? Math.max(0, Math.sin(t * 16)) * 16 : 0; F.U(t, [cx + 0.2 + sm(t, 0, d * 0.4) * 0.6 - 0.6, 1.0, 6.5], 180, cam, { kick: 0.3, len: 5, pose: { rFwd: 74 + kn, turn: -34, lean: 6 } }); face(F.A, t, [[0, 'determined'], [d * 0.45, 'nervous']]);
      Dv.U(cx, t, { tilt: Math.sin(t * 4) * 6, ...(t > d * 0.8 ? { turn: -40 } : {}) }); face(Dv.J, t, [[0, 'happy'], [d * 0.82, 'gasp']]); }; },
  // 44 — "Dad?! Why are you flying?"
  //   Blocking: Josie at the wheel, eyes like saucers, looking from the road to her father and back.
  //   Camera: close through the open driver's window, tracking with the car, lens 36.
  (S, cam) => { const E = RG(S, cam, { at: [-20, 2] }); const car = car43(S); const Dv = drive(S, car, 'gasp'); const F = airSid(S, { f: 'nervous', small: 8, from: 1, back: true }); E.key(-20, 6, 12, 0.9);
    return (t, d) => { const cx = -30 + t * 10; E.update(t); E.focus(cx, 2); E.key(cx + 4, 5, 9, 0.8); C(cam, t / d, [cx + 2.3, 4.4, 10.0], [cx + 2.1, 4.3, 9.2], [cx + 0.4, 4.05, 3.1], [cx + 0.4, 4.05, 3.1], 36);
      F.U(t, [cx - 3.4, 1.0, 6.6], 180, cam, { kick: 0.3 }); Dv.U(cx, t, ps(talk(t, 1.1), { turn: hn([[0, -50], [d * 0.45, -50], [d * 0.6, 0], [d * 0.8, -50]], t), rFwd: 8 })); face(Dv.J, t, [[0, 'gasp'], [d * 0.45, 'appalled'], [d * 0.8, 'bugeyes']]); }; },
  // 45 — "You forgot your coat."
  //   Blocking: Sid, bobbing along beside the car, holds a red coat out at arm's length with a hopeless little smile.
  //   Camera: 3/4 close-up from ahead, tracking, lens 36.
  (S, cam) => { const E = RG(S, cam, { at: [-10, 2] }); const car = car43(S); const Dv = drive(S, car, 'bugeyes'); const F = airSid(S, { f: 'fakesmile', small: 8, from: 1, back: true }); const Ct = coat43(S); E.key(-10, 6, 12, 0.9);
    return (t, d) => { const cx = -20 + t * 8; E.update(t); E.focus(cx, 2); E.key(cx + 6, 6, 10, 0.9); F.U(t, [cx - 0.6, 1.0, 7.0], 132, cam, { kick: 0.3, pose: ps(talk(t, 0.8), hit([[0, { rFwd: 30 }], [0.3, { rFwd: 84, rUp: 6 }]], t)) }); const h = pinky(F.A, 'R'); Ct.position.set(h.x, h.y + 0.3, h.z); Ct.rotation.y = 132 * D; Ct.rotation.z = Math.sin(t * 3) * 0.1;
      const hh = hd(F.A); C(cam, t / d, [hh[0] + 6.8, hh[1] + 0.3, hh[2] - 1.6], [hh[0] + 6.0, hh[1] + 0.3, hh[2] - 1.4], [hh[0], hh[1] - 0.5, hh[2]], [hh[0], hh[1] - 0.5, hh[2]], 36); Dv.U(cx, t, { turn: -50 }); face(F.A, t, [[0, 'fakesmile'], [d * 0.7, 'nervous']]); }; },
  // 46 — It grew again. Its shadow covered the road.
  //   Blocking: (a) the balloon doubles, and doubles again, the words stretching across the sky; (b) from high above: its shadow slides over the road, the verge and the little yellow car, which brakes.
  //   Camera: (a) low angle straight up the string, lens 18; (b) high wide looking down, lens 22 (the shadow tells it).
  (S, cam) => { const E = RG(S, cam, { at: [0, 2], area: 70 }); const car = car43(S); const Dv = drive(S, car, 'bugeyes'); const F = airSid(S, { f: 'worried', small: 8, from: 1, back: true }); const Sh = shade43(S, 10); E.key(0, 6, 12, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.45]); E.update(t); const g = sm(t, 0.1, d * 0.8), r = 11.8 + g * 15.2; F.B.set(r); const cx = CX - 24 + sm(t, 0, d) * 24; E.focus(cx, 2); Dv.U(cx, t, { turn: -50, nod: -20 }); F.U(t, [cx + 1, 2.2, 7.4], 150, cam, { kick: 0.3, len: 6, pose: { nod: -30 } });
      Sh.position.set(cx - 10 + g * 9, 0.07, 3); Sh.scale.set(r * 1.25, r * 0.95, 1); Sh.material.opacity = 0.3 + 0.22 * g; E.sun.intensity = 3.7 - 1.3 * g;
      if (k === 0) C(cam, q, [cx + 7, 1.4, 16], [cx + 6, 1.6, 15], [cx + 1, 26, 7], [cx + 1, 34, 7], 18); else C(cam, q, [cx - 30, 44, 36], [cx - 26, 40, 33], [cx - 2, 0, 3], [cx - 1, 0, 3], 22); }; },
  // 47 — She stopped, got out, and looked up.
  //   Blocking: (a) the car is stopped; Josie steps away from the open door, shading her eyes, looking up and up; (b) from behind her knees: one small daughter, one dangling father, and a balloon like a building.
  //   Camera: (a) medium, lens 28; (b) very low wide tilting up, lens 18 (scale).
  (S, cam) => { const E = RG(S, cam, { at: [CX, 4], area: 60 }); const car = car43(S); car.g.position.set(CX, 0, 2); const J = josie(S, 'stunned', J0, 80); const F = airSid(S, { f: 'nervous', small: 8, from: 1, back: true, r: 27 }); const Sh = shade43(S, 30); Sh.position.set(CX, 0.07, 4); Sh.scale.set(34, 26, 1); Sh.material.opacity = 0.5; E.sun.intensity = 2.4; E.key(CX + 2, 6, 14, 1.2);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const st = sm(t, 0, d * 0.4); place(J, lerp(CX + 0.4, J0[0], st), 0, lerp(5.6, J0[2], st), lerp(0, RY(J0, S0), st)); J.pose(ps(st < 0.98 ? walk(t, 0.9, 28) : idle(t), { nod: -30 * sm(t, d * 0.3, d * 0.6) }, hit([[d * 0.4, {}], [d * 0.6, { rFwd: 140, rUp: -10 }]], t))); face(J, t, [[0, 'stunned'], [d * 0.6, 'whoa']]);
      F.U(t, S0, RY(S0, J0), cam, { len: 6, base: HANG(t) }); if (k === 0) C(cam, q, [CX + 3.4, 3.4, 15.6], [CX + 2.8, 3.8, 14.6], [CX - 1.2, 4.4, 7.4], [CX - 1.2, 4.8, 7.4], 28); else C(cam, q, [CX - 40, 1.4, 44], [CX - 38, 1.6, 42], [CX + 2, 30, 8], [CX + 2, 36, 8], 18); }; },
  // 48 — "Dad. I can read. It's sixty feet tall."
  //   Blocking: (a) Josie, hands on hips, the fond, tired look of someone who has known for years; she jabs a thumb straight up; (b) the words, enormous, with Sid hanging under them, looking up at his own sentence as if for the first time.
  //   Camera: (a) close-up, lens 36; (b) low angle on the balloon, lens 20.
  (S, cam) => { const E = RG(S, cam, { at: [CX, 4], area: 60 }); const car = car43(S); car.g.position.set(CX, 0, 2); const J = josie(S, 'unimpressed', J0, RY(J0, S0)); const F = airSid(S, { f: 'nervous', small: 8, from: 1, back: true, r: 27 }); E.sun.intensity = 2.4; E.key(CX + 2, 6, 14, 1.2);
    return (t, d) => { const [k, q] = seg(t, d, [0.56]); E.update(t); J.pose(ps(idle(t), talk(t), { lFwd: 40, lUp: -36 }, hit([[d * 0.3, { rFwd: 40, rUp: -36 }], [d * 0.44, { rUp: 150 }], [d * 0.7, { rUp: 150 }], [d * 0.85, { rFwd: 40, rUp: -36 }]], t))); face(J, t, [[0, 'unimpressed'], [d * 0.4, 'eyebrow'], [d * 0.8, 'softsmile']]);
      F.U(t, S0, RY(S0, J0), cam, { len: 6, base: HANG(t), pose: k ? { nod: -36 } : {} }); face(F.A, t, [[0, 'nervous'], [d * 0.56, 'worried']]);
      F.A.root.visible = k === 1; if (k === 0) faceCam(cam, q, hd(J), RY(J0, S0), { lens: 36, side: -1.4, dist: 6.6 }); else C(cam, q, [CX + 26, 2.0, 52], [CX + 25, 2.4, 50], [CX + 5, 34, 8.4], [CX + 5, 38, 8.4], 18); }; },
  // 49 — "I've read every balloon you ever had."
  //   Blocking: (a) Josie says it gently, straight up at him; (b) Sid, hanging there, forgets to be embarrassed: stunned.
  //   Camera: (a) close-up, slow push, lens 38; (b) close-up on Sid, lens 38.
  (S, cam) => { const E = RG(S, cam, { at: [CX, 4], area: 60 }); const car = car43(S); car.g.position.set(CX, 0, 2); const J = josie(S, 'softsmile', J0, RY(J0, S0)); const F = airSid(S, { f: 'worried', small: 8, from: 1, back: true, r: 27 }); E.sun.intensity = 2.4; E.key(CX + 2, 6, 14, 1.2);
    return (t, d) => { const [k, q] = seg(t, d, [0.6]); E.update(t); J.pose(ps(idle(t), talk(t, 0.8), { nod: -12 })); F.U(t, S0, RY(S0, J0), cam, { len: 6, base: HANG(t), pose: { nod: 14 } }); face(F.A, t, [[0, 'worried'], [d * 0.6, 'stunned']]);
      F.A.root.visible = k === 1; J.root.visible = k === 0; if (k === 0) faceCam(cam, q, hd(J), RY(J0, S0), { lens: 38, side: -1.4, dist: 6.4, push: 1.0 }); else faceCam(cam, q, hd(F.A), RY(S0, J0), { lens: 38, side: -1.6, dist: 6.6, up: -0.4 }); E.key(S0[0] - 4, 7, S0[2] + 3, 1.0, 1); }; },
  // 50 — Her back seat was full of them. Old ones. Mine.
  //   Blocking: (a) Josie lifts the hatch: the back of the little car is packed with small, faded balloons, bobbing against the roof; three slip out and rise; (b) Sid stares down at twenty-two years of them.
  //   Camera: (a) 3/4 on the open hatch, push in, lens 30; (b) close-up on Sid, lens 38.
  (S, cam) => { const E = RG(S, cam, { at: [CX, 4], area: 60 }); const car = car43(S); car.g.position.set(CX, 0, 2); car.old.visible = true; const J = josie(S, 'softsmile', JH, 90); const F = airSid(S, { f: 'stunned', small: 8, from: 1, back: true, r: 27 }); E.sun.intensity = 2.4; E.key(CX - 6, 6, 10, 1.2); const SA = [CX + 1, 3.2, 9.5];
    const out = [0xe8a0a0, 0xa8c8e8, 0xe8d890].map((c, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.6, 14, 10), new THREE.MeshStandardMaterial({ color: c, roughness: 0.6 })); m.scale.y = 1.12; S.add(m); return m; });
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const o = hn([[0.1, 0], [0.7, 1]], t); car.hatch(o); car.bob(t); J.pose(ps(idle(t), hit([[0, { rFwd: 60, lFwd: 60 }], [0.6, { rFwd: 150, lFwd: 150, lean: -4 }], [1.2, { rFwd: 30, lFwd: 30 }]], t), anticipate(t, 0.3), t > 1.2 ? look(lookAt(J, SA), 0.5) : {})); face(J, t, [[0, 'softsmile'], [d * 0.5, 'tearful']]);
      out.forEach((m, i) => { const u = Math.max(0, t - 0.55 - i * 0.3); m.visible = u > 0; m.position.set(CX - 5.2 - u * 0.5 - i * 0.3, 3.4 + u * 1.5, 2 + (i - 1) * 1.1 + Math.sin(u * 2 + i) * 0.3); });
      F.U(t, SA, RY(SA, JH), cam, { len: 6, base: HANG(t), pose: { nod: 20 } }); face(F.A, t, [[0, 'stunned'], [d * 0.75, 'tearful']]);
      if (k === 0) C(cam, q, [CX - 10.5, 4.4, 9.6], [CX - 9.4, 4.2, 8.4], [CX - 3.6, 3.7, 2], [CX - 3.4, 3.7, 2], 30); else { faceCam(cam, q, hd(F.A), RY(SA, JH), { lens: 38, side: -1.0, dist: 6.4, up: -0.5 }); E.key(SA[0] - 4, 7, SA[2] - 1, 1.0, 1); } }; },
  // 51 — "Proud of you." "You were robbed." "Don't grow up."
  //   Blocking: three faded balloons drift up out of the hatch, one after another, each turning its old words to the light.
  //   Camera: three close shots, each rising with its balloon against the evening sky, lens 40.
  (S, cam) => { const E = RG(S, cam, { at: [CX, 4], area: 60 }); const car = car43(S); car.g.position.set(CX, 0, 2); car.old.visible = true; car.hatch(1); const J = josie(S, 'tearful', JH, 60); E.key(CX - 6, 6, 10, 1.2);
    const Bs = [[['PROUD', 'OF YOU'], 0xe89a9a], [['YOU WERE', 'ROBBED'], 0x8ab4e0], [["DON'T", 'GROW UP'], 0xe0c870]].map(([l, c]) => bal(S, l, c, 0.85, { string: true }));
    return (t, d) => { const [k, q] = seg(t, d, [0.33, 0.66]); E.update(t); car.bob(t); J.pose(ps(idle(t), { nod: -14, turn: 20 })); const p = [CX - 10.2 - k * 0.6, 4.6 + q * 1.3 + k * 0.4, 5.4 + (k - 1) * 1.6];
      C(cam, q, [p[0] - 1.6, p[1] - 0.9, p[2] + 5.6], [p[0] - 1.0, p[1] - 0.5, p[2] + 5.0], [p[0], p[1] - 0.25, p[2]], [p[0], p[1], p[2]], 40);
      Bs.forEach((B, i) => { const pp = [CX - 10.2 - i * 0.6, 4.6 + (i === k ? q * 1.3 : i < k ? 4 : -0.6) + i * 0.4, 5.4 + (i - 1) * 1.6]; B.g.visible = i <= k + 0; B.g.position.set(pp[0] + Math.sin(t * 1.3 + i) * 0.12, pp[1], pp[2]); B.g.rotation.y = Math.atan2(cam.position.x - pp[0], cam.position.z - pp[2]) + Math.sin(t * 0.9 + i) * 0.12; B.tie([pp[0] + 0.8, pp[1] - 3.6, pp[2] - 1.0]); }); }; },
  // 52 — "I kept them all. I just wanted to hear one."
  //   Blocking: Josie by the open hatch, an old balloon's string wound round her fingers; her eyes fill, and she smiles anyway.
  //   Camera: close-up, very slow push, lens 40.
  (S, cam) => { const E = RG(S, cam, { at: [CX, 4], area: 60 }); const car = car43(S); car.g.position.set(CX, 0, 2); car.old.visible = true; car.hatch(1); const SA = [CX + 1, 3.2, 9.5], JP = [CX - 7.8, 0, 7.2]; const J = josie(S, 'tearful', JP, RY(JP, SA)); const B = bal(S, ['PROUD', 'OF YOU'], 0xe89a9a, 0.8); E.key(CX - 4, 6, 12, 1.2);
    return (t, d) => { E.update(t); car.bob(t); J.pose(ps(idle(t), talk(t, 0.7), { rFwd: 62, rUp: 8, nod: -10 })); face(J, t, [[0, 'tearful'], [d * 0.45, 'weepy'], [d * 0.8, 'softsmile']]); faceCam(cam, t / d, hd(J), RY(JP, SA), { lens: 40, side: 1.0, dist: 6.2, push: 0.9 }); fly(B, J, t, cam, { side: 'R', len: 1.3, dx: -0.9 }); }; },
  // 53 — So I said it. "I'm going to miss you. So much."
  //   Blocking: (a) into the low sun: the car, Josie small beside it, Sid hanging in the air, and the balloon huge and backlit over all of it; (b) Sid's face: the words finally come out, and his eyes go with them.
  //   Camera: (a) low wide toward the sun, lens 20 (hero silhouette); (b) close-up, slow push, lens 40.
  (S, cam) => { const E = RG(S, cam, { at: [CX, 6], area: 60 }); const car = car43(S); car.g.position.set(CX, 0, 2); car.hatch(1); car.old.visible = true; const SH = [S1[0], 3.2, S1[2]]; const J = josie(S, 'softsmile', J1, RY(J1, SH)); const F = airSid(S, { f: 'worried', small: 8, from: 1, back: true, r: 27 }); E.sun.intensity = 2.6; E.key(CX - 2, 7, 15, 1.2);
    return (t, d) => { const [k, q] = seg(t, d, [0.3]); E.update(t); J.pose(ps(idle(t), { nod: -14 })); const sp = t > d * 0.42; F.U(t, SH, RY(SH, J1), cam, { len: 6, base: HANG(t), pose: ps(sp ? talk(t, 0.8) : {}, { nod: 12 }) }); face(F.A, t, [[0, 'worried'], [d * 0.36, 'teary'], [d * 0.7, 'tearful']]);
      if (k === 0) C(cam, q, [CX - 26, 1.6, 15], [CX - 24, 1.9, 14.6], [CX + 2, 20, 7], [CX + 2, 22, 7], 20); else { J.root.visible = false; faceCam(cam, q, hd(F.A), RY(SH, J1), { lens: 40, side: 1.4, dist: 6.4, push: 1.1, up: -0.3 }); E.key(SH[0] - 4, 7, SH[2] + 3, 1.0, 1); } }; },
  // 54 — It didn't pop. It let the air out, slowly.
  //   Blocking: the great balloon sighs, wrinkles and begins to sink; Sid comes down the last few feet like a man in a lift, and his shoes touch the road. Josie watches the whole way.
  //   Camera: low wide, tilting down with the balloon, lens 20.
  (S, cam) => { const E = RG(S, cam, { at: [CX, 6], area: 60 }); const car = car43(S); car.g.position.set(CX, 0, 2); car.hatch(1); car.old.visible = true; const J = josie(S, 'softsmile', J1, RY(J1, S1)); const F = airSid(S, { f: 'tearful', small: 8, from: 1, back: true, r: 27 }); const pf = puffs(S, 14); E.key(CX - 2, 7, 15, 1.2);
    return (t, d) => { E.update(t); const g = sm(t, 0, d), r = 27 - g * 15; F.B.set(r); F.B.sag(0.5 + g * 0.5, t); const y = 3.2 * (1 - sm(t, 0, d * 0.9)); C(cam, t / d, [CX - 12, 1.8, 64], [CX - 11, 2.2, 60], [CX - 2, 26, 8], [CX - 2, 15, 8], 20);
      F.U(t, [S1[0], y, S1[2]], RY(S1, J1), cam, { len: 6 - g * 2, base: ps(HANG(t), { nod: -20 }), bobK: 1 - g }); face(F.A, t, [[0, 'tearful'], [d * 0.6, 'whoa']]); J.pose(ps(idle(t), { nod: -22 + g * 12 })); face(J, t, [[0, 'softsmile'], [d * 0.5, 'eyebrow']]); const kn = F.B.knot(); pf(t, [kn.x, kn.y, kn.z], [0.3, -0.5, 0.4], 1, 9, 0.9, 0.7); E.sun.intensity = 2.6 + g * 0.8; }; },
  // 55 — It sounded like a sixty foot whoopee cushion.
  //   Blocking: father and daughter side by side, facing front, not looking at each other, while the balloon flaps and blats itself smaller above them. One sideways glance each. Josie's lips press together.
  //   Camera: flat-on two-shot, a slight shudder, lens 26.
  (S, cam) => { const E = RG(S, cam, { at: [CX, 6], area: 60 }); const car = car43(S); car.g.position.set(CX, 0, 2); car.hatch(1); car.old.visible = true; const J = josie(S, 'flat', J1, 14); const F = airSid(S, { f: 'flat', small: 8, from: 1, back: true, r: 8 }); const pf = puffs(S, 14); E.key(CX - 3, 7, 16, 1.2);
    return (t, d) => { E.update(t); const g = sm(t, 0, d), r = 8 - g * 6.6; F.B.set(r); F.B.sag(1, t); const mx = (J1[0] + S1[0]) / 2; C(cam, t / d, [mx, 4.6, 21.5], [mx, 4.7, 20.6], [mx, 5.2, 8], [mx, 5.0, 8], 26); cam.position.x += Math.sin(t * 38) * 0.03; cam.position.y += Math.sin(t * 31) * 0.03;
      F.U(t, S1, -12, cam, { len: 2.4 - g * 1.4, base: ps(idle(t), { lUp: 160 - g * 70 }), bobK: 0, pose: { turn: hn([[d * 0.3, 0], [d * 0.42, 36], [d * 0.6, 0]], t) } }); face(F.A, t, [[0, 'flat'], [d * 0.45, 'blank']]);
      J.pose(ps(idle(t, 1, 2), { turn: hn([[d * 0.55, 0], [d * 0.67, -36], [d * 0.85, 0]], t), bob: t > d * 0.7 ? Math.abs(Math.sin(t * 14)) * 0.04 : 0 })); face(J, t, [[0, 'flat'], [d * 0.6, 'eyebrow'], [d * 0.78, 'smirk']]); const kn = F.B.knot(); pf(t, [kn.x, kn.y, kn.z], [0.5, -0.4, 0.5], 1, 12, 0.7, 0.5); }; },
  // 56 — Then I saw the tiny balloon behind her back.
  //   Blocking: behind Josie: her left hand is hiding a balloon no bigger than an apple — I'M SCARED. Beyond her shoulder, Sid's eyebrows go up.
  //   Camera: from behind her, rack from the little balloon toward Sid, lens 40.
  (S, cam) => { const E = RG(S, cam, { at: [CX, 6], area: 60, time: 'dusk' }); const car = car43(S); car.g.position.set(CX, 0, 2); car.hatch(1); const J = josie(S, 'softsmile', J1, RY(J1, S1)); const A = sid(S, 'softsmile', S1, RY(S1, J1)); const B = bal(S, ["I'M", 'SCARED'], 0x4a8ad8, 0.5); E.key(CX - 2, 6, 14, 1.3);
    return (t, d) => { E.update(t); J.pose(ps(idle(t), { lFwd: -34, lUp: 6 })); const w = pinky(J, 'L'); C(cam, t / d, [J1[0] - 6.6, 3.9, J1[2] + 2.6], [J1[0] - 5.8, 4.1, J1[2] + 2.2], [w.x, w.y + 1.6, w.z], [w.x + 0.6, w.y + 1.9, w.z], 40); fly(B, J, t, cam, { len: 0.9, sway: 0.5 });
      A.pose(ps(idle(t), look(lookAt(A, [w.x, w.y + 1.5, w.z]), 0.7 * sm(t, d * 0.3, d * 0.6)), { rFwd: 10 })); face(A, t, [[0, 'softsmile'], [d * 0.45, 'eyebrow']]); }; },
  // 57 — "I'm scared," she said. Pop.
  //   Blocking: Josie brings the little balloon round in front of her, looks at it, says it — and it bursts in her hands. She laughs once, wet-eyed.
  //   Camera: close-up 3/4, lens 38.
  (S, cam) => { const E = RG(S, cam, { at: [CX, 6], area: 60, time: 'dusk' }); const car = car43(S); car.g.position.set(CX, 0, 2); car.hatch(1); const J = josie(S, 'weepy', J1, RY(J1, S1)); const B = bal(S, ["I'M", 'SCARED'], 0x4a8ad8, 0.5); E.key(CX - 2, 6, 14, 1.3);
    return (t, d) => { E.update(t); const T0 = d * 0.74; J.pose(ps(idle(t), talk(t, 0.8), hit([[0, { lFwd: -30 }], [0.5, { lFwd: 64, lUp: -14 }], [T0, { lFwd: 64, lUp: -14 }], [T0 + 0.12, { lFwd: 50, lUp: -14, nod: -8, bob: 0.08 }], [T0 + 0.4, { lFwd: 40, lUp: -10 }]], t))); face(J, t, [[0, 'weepy'], [d * 0.3, 'tearful'], [T0, 'gasp'], [T0 + 0.25, 'relieved']]);
      faceCam(cam, t / d, hd(J, -0.3), RY(J1, S1), { lens: 36, side: -1.6, dist: 7.0 }); fly(B, J, t, cam, { len: 0.7, sway: 0.5 }); popAt(B, t, T0); }; },
  // 58 — "Good," I said. "Go anyway. And take a coat."
  //   Blocking: (a) Sid — same word, "Good", and this time his whole face means it; (b) he hangs the red coat round her shoulders and she walks into him; this time both his arms go round her.
  //   Camera: (a) close-up, lens 38; (b) two-shot against the dusk, slow push, lens 30.
  (S, cam) => { const E = RG(S, cam, { at: [CX, 6], area: 60, time: 'dusk' }); const car = car43(S); car.g.position.set(CX, 0, 2); const J = josie(S, 'relieved', J1, RY(J1, S1)); const A = sid(S, 'softsmile', S1, RY(S1, J1)); const Ct = coat43(S); const rag = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 12), new THREE.MeshStandardMaterial({ color: 0xe8a818, roughness: 0.5 })); rag.scale.set(3.4, 0.22, 2.6); rag.position.set(CX + 6.5, 0.2, 11); S.add(rag); allow(S, ['sid', 'josie']); E.key(CX - 2, 6, 15, 1.4);
    return (t, d) => { const [k, q] = seg(t, d, [0.52]); E.update(t); const T2 = d * 0.52;
      if (k === 0) { A.pose(ps(idle(t), talk(t, 0.8), hit([[0, {}], [0.3, { nod: 8 }], [0.6, { nod: 0 }]], t), { rFwd: 40 })); const h = pinky(A, 'R'); Ct.position.set(h.x, h.y + 0.6, h.z); Ct.rotation.y = RY(S1, J1) * D; J.pose(ps(idle(t), { nod: -4 })); J.root.visible = false; faceCam(cam, q, hd(A), RY(S1, J1), { lens: 38, side: 1.3, dist: 6.6 }); }
      else { J.root.visible = true; const u = t - T2, m = sm(u, 0, 0.6); place(J, lerp(J1[0], S1[0] - 2.7, m), 0, lerp(J1[2], S1[2], m), 90); place(A, S1[0], 0, S1[2], -90); J.pose(ps(m < 0.98 ? walk(u, 0.9, 26) : {}, { rFwd: 85 * m, lFwd: 85 * m, rUp: -22 * m, lUp: -22 * m, nod: 14 * m })); A.pose(ps(HUG, { nod: 16 }, { bob: Math.sin(t * 2) * 0.02 })); Ct.position.set(J.root.position.x, 4.05, J.root.position.z); Ct.rotation.y = Math.PI / 2; Ct.scale.set(1.3, 1, 1.5);
        const mx = S1[0] - 1.4; C(cam, q, [mx - 7.4, 5.0, 15.6], [mx - 6.6, 4.9, 14.6], [mx, 4.3, 8.4], [mx, 4.4, 8.4], 30); }
      face(A, t, [[0, 'softsmile'], [T2, 'tearful'], [d * 0.85, 'beam']]); face(J, t, [[0, 'relieved'], [T2, 'tearful'], [d * 0.85, 'beam']]); }; },
  // 59 — She drove off. I walked home with a barber pole.
  //   Blocking: (a) the yellow car pulls away into the sunset, an arm out of the window waving; Sid, backlit, waves the barber pole after it; (b) one small barber walking the long road home along the ridge, pole on his shoulder, the town tiny in the valley below.
  //   Camera: (a) low behind Sid toward the sun, lens 30 (backlit hero shot); (b) high wide, slow crane, lens 20 (tiny figure, vast landscape).
  (S, cam) => { const E = RG(S, cam, { at: [CX, 4], area: 60, time: 'dusk' }); const car = car43(S); const Dv = drive(S, car, 'beam'); const A = sid(S, 'softsmile', [CX - 3, 0, 6], 90); const P = pole43(S); E.key(CX - 8, 6, 9, 1.2);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const T2 = d * 0.5;
      if (k === 0) { const cx = CX + 6 + t * t * 7 + t * 6; Dv.U(cx, t, { lUp: 0, rUp: 0 }); Dv.J.pose({ rLeg: 90, lLeg: 90, rFwd: 66, lUp: 120 + Math.sin(t * 10) * 16 }); place(A, CX - 3, 0, 8.6, 90); A.pose(ps(idle(t), { rUp: 150 + Math.sin(t * 7) * 12 })); const h = pinky(A, 'R'); P.g.position.set(h.x, h.y + 1.6, h.z); P.g.rotation.set(0, 0, Math.sin(t * 7) * 0.2); C(cam, q, [CX - 11, 3.2, 9.5], [CX - 10, 3.4, 9.3], [CX + 14, 4.2, 2.5], [CX + 18, 4.4, 2.5], 30); }
      else { const u = t - T2, x = CX - 16 - u * 2.6; car.g.visible = false; Dv.J.root.visible = false; place(A, x, 0, 3.5, -90); A.pose(ps(walk(u, 0.8, 30), { rFwd: 110, rUp: -10 })); const h = pinky(A, 'R'); P.g.position.set(h.x + 0.9, h.y + 0.5, h.z); P.g.rotation.set(0, 0, -1.2); E.focus(x, 3); E.key(x - 3, 6, 10, 1.0); C(cam, q, [CX - 34, 12, 34], [CX - 37, 15, 37], [CX - 22, 1, 2], [CX - 24, 1, 2], 20); }
      P.spin(t); face(A, t, [[0, 'softsmile'], [T2, 'chill']]); }; },
  // 60 — Now the whole town says everything out loud.
  //   Blocking: Barber Row next morning, not a balloon in sight: neighbours in pairs telling each other exactly what they think — pointing, laughing, hands on hips; the hat lady hears about the hat.
  //   Camera: tracking along the street, lens 24 (crowd).
  (S, cam) => { const E = H(S, cam, { ...DAY, at: [6, 6], pole: false }); const P = [...Array(10)].map((_, i) => { const pr = Math.floor(i / 2), a = i % 2; const x = -9 + pr * 6.6 + a * 2.9, z = pr % 2 ? 10.2 : 5.6; return { A: townie(S, i + (i > 7 ? 3 : 0), [x, 0, z], a ? -90 : 90, a ? 'haha' : 'scold'), a }; }); E.key(6, 7, 14, 1.0);
    return (t, d) => { E.update(t); const x = -2 + t / d * 7; C(cam, t / d, [x, 5.0, 17.6], [x + 1.5, 4.8, 17.4], [x + 3, 4.6, 7.5], [x + 4, 4.6, 7.5], 20);
      P.forEach(({ A, a }, i) => { const on = Math.sin(t * 2.4 + Math.floor(i / 2) * 1.3) > 0 ? a : 1 - a; A.pose(ps(idle(t, 1, i), on ? talk(t + i, 1.2) : {}, on ? { rFwd: 72 + Math.sin(t * 7 + i) * 16, lean: 8 } : (i % 4 < 2 ? { rFwd: 40, rUp: -36, lFwd: 40, lUp: -36 } : { rUp: 26, bob: Math.abs(Math.sin(t * 9)) * 0.06 }))); }); }; },
  // 61 — "Sid, this haircut is crooked." "I know. Sit down."
  //   Blocking: (a) Mr. Babbage in the doorway light, finger on his fringe, saying it to Sid's face at last; (b) Sid, no balloons anywhere, grins and sweeps an arm at the red chair.
  //   Camera: (a) close-up on Babbage, lens 36; (b) medium on Sid with the chair behind, lens 30.
  (S, cam) => { const E = BB(S, cam); const Bb = bab(S, 'stern', [2.6, 0, 1.6], -90); const A = sid(S, 'happy', [-2.4, 0, 1.6], 90); E.key(1, 5, 8, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const T2 = d * 0.5; Bb.pose(ps(idle(t), k === 0 ? talk(t) : {}, hit([[0, { rFwd: 60 }], [0.3, { rFwd: 134, rUp: -12 }]], t), look(lookAt(Bb, hd(A)), 0.4))); face(Bb, t, [[0, 'stern'], [T2, 'eyebrow'], [d * 0.85, 'happy']]);
      if (k) place(A, -2.4, 0, 1.6, 36); A.pose(ps(idle(t), k ? talk(t, 0.9) : {}, hit([[T2 + 0.2, {}], [T2 + 0.55, { rUp: 84, rFwd: -10 }]], t), anticipate(t, T2 + 0.45))); face(A, t, [[0, 'happy'], [T2, 'chill'], [d * 0.8, 'cheese']]);
      A.root.visible = k === 1; Bb.root.visible = k === 0; if (k === 0) faceCam(cam, q, hd(Bb), -90, { lens: 36, side: 1.4, dist: 6.6 }); else C(cam, q, [1.2, 4.7, 10.2], [0.6, 4.6, 9.2], [-2.8, 4.4, 0.6], [-3.0, 4.4, 0.4], 30); }; },
  // 62 — Josie calls every Sunday. I say all of it.
  //   Blocking: the shop at dusk, lamps on. Sid leans on the counter with the phone at his ear, talking and talking, laughing, waving his free hand; the barber pole is propped in the corner.
  //   Camera: slow arc around him, lens 32.
  (S, cam) => { const E = BB(S, cam, { time: 'dusk' }); const A = sid(S, 'haha', [-0.4, 0, -0.6], 20); const Hs = handset43(S); const P = pole43(S); P.g.position.set(7.9, 2.3, -6.6); P.g.rotation.z = 0.16; E.key(4, 5, 3, 1.1);
    return (t, d) => { E.update(t); P.spin(t); A.pose(ps(idle(t), talk(t, 1.0), { rFwd: 138, rUp: -34, tilt: -6 }, { lFwd: 50 + Math.sin(t * 3.4) * 26, lUp: 14 + Math.sin(t * 2.2) * 12 })); const h = pinky(A, 'R'); Hs.position.set(h.x - 0.15, h.y + 0.1, h.z - 0.2); Hs.rotation.set(0.2, 0.4, 0.25); Hs.scale.setScalar(0.8); face(A, t, [[0, 'haha'], [d * 0.4, 'cheerful'], [d * 0.75, 'softsmile']]);
      const hh = hd(A); C(cam, t / d, [hh[0] + 4.6, hh[1] + 0.3, hh[2] + 6.8], [hh[0] + 2.4, hh[1] + 0.3, hh[2] + 7.6], [hh[0], hh[1] - 0.3, hh[2]], [hh[0], hh[1] - 0.3, hh[2]], 32); }; },
  // 63 — Well. Almost all of it.
  //   Blocking: he hangs up, still smiling — and one tiny pink balloon swells quietly over his wrist: I KEPT YOUR ROOM. He looks at it, and lets it stay.
  //   Camera: from his face, drift up and in to the little balloon, lens 34 → 40.
  (S, cam) => { const E = BB(S, cam, { time: 'dusk' }); const A = sid(S, 'softsmile', [-0.4, 0, -0.6], 20); const Hs = handset43(S); const B = bal(S, ['I KEPT', 'YOUR ROOM'], 0xe86a9a, 0.62); const P = pole43(S); P.g.position.set(7.9, 2.3, -6.6); P.g.rotation.z = 0.16; E.key(4, 5, 3, 1.1);
    return (t, d) => { E.update(t); P.spin(t); A.pose(ps(idle(t), hit([[0, { rFwd: 138, rUp: -34 }], [0.5, { rFwd: 30, rUp: 0 }]], t), { lUp: 30 * sm(t, 0.3, 0.9) }, t > d * 0.4 ? { turn: 30, nod: -14 } : {})); const h = pinky(A, 'R'); Hs.position.set(h.x - 0.15, h.y + 0.1, h.z - 0.2); Hs.rotation.set(0.2, 0.4, 0.25); Hs.scale.setScalar(0.8);
      const hh = hd(A); C(cam, t / d, [hh[0] + 2.4, hh[1] + 0.4, hh[2] + 8.6], [hh[0] + 2.6, hh[1] + 0.9, hh[2] + 7.6], [hh[0] + 0.6, hh[1] - 0.1, hh[2]], [hh[0] + 1.5, hh[1] + 0.55, hh[2] + 0.2], 34, 36);
      inflate(B, hn([[d * 0.22, 0], [d * 0.5, 1.15], [d * 0.66, 1]], t)); fly(B, A, t, cam, { len: 1.5 * sm(t, d * 0.22, d * 0.6) + 0.2, sway: 0.6 }); face(A, t, [[0, 'softsmile'], [d * 0.45, 'eyebrow'], [d * 0.7, 'softsmile']]); }; },
];
