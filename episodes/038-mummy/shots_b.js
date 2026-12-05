// Episode 038 (I Covered a Mummy's Shift) — lines 24–45: day nine + the biggest bus, the roar that flops, the unrolling, the tour guide's scare, the stampede, the mummy comes home, the deal, the bathroom, and the Sphinx's turn.
import * as THREE from 'three';
import { POSES, SIT, idle, walk, run, D, camPath as C, seg, hit, track, talk, lookAt, anticipate, pinky, std, sitOn, sitGround, giza38, tomb38, beach38, sphinx38, bus38, board38, GIZA38, TOMB38, BEACH38, flag38, iceCream38, suitcase38, strip38 } from '../../engine/kit.js';
import { dennis, tut, tour, DENNIS, DENNIS_M, DENNIS_H, DENNIS_V, DENNIS_S, TUT, TUT_T, TUT_V, ps, ramp, sm, lerp, headOf, place, faceCam, hd, allow, hold, hn, lin, sml, shake, arc, look, face, clamp01, V, spots, mob } from './common.js';
import { G, mum, MUMMY, SF, SR, D0, DRY, stalk, spxCam, lowWide, povCam, tombPts, stand } from './shots_a.js';

const half = (S, f, pos, ry = 0) => dennis(S, f, pos, ry, DENNIS_H);
const vest = (S, f, pos, ry = 0) => dennis(S, f, pos, ry, DENNIS_V);
// an avatar lying along x in a holder that rolls about that axis (rx = −90° → face up)
const lying = (S, A) => { const h = new THREE.Group(); S.add(h); h.add(A.root); A.root.position.set(2.65, 0, 0); A.root.rotation.set(0, 0, Math.PI / 2); return h; };
const CLAP = (t, ph = 0) => ({ rFwd: 72, lFwd: 72, rUp: -16 + Math.sin(t * 16 + ph) * 12, lUp: -16 + Math.sin(t * 16 + ph) * 12 });
const clapQ = (to) => (i, t, p, ph) => ({ ...p, ry: Math.atan2(to[0] - p.x, to[1] - p.z), armR: 66 + Math.sin(t * 16 + ph) * 10, armL: 66 + Math.sin(t * 16 + ph) * 10, spread: -6 + Math.sin(t * 16 + ph) * 8, bob: Math.abs(Math.sin(t * 8 + ph)) * 0.08, nod: 14 });
const DAIS = [0, 1, -9.5];
// the fan of people running out of the gate: person i runs along its own bearing from the doorway
const fan = (i, n, t, ph, v = 9) => { const a = ((i + 0.5) / n - 0.5) * 2.5 + Math.sin(ph * 3) * 0.08, r = Math.max(0, (t - (ph / 6.28) * 0.9) * v * (0.8 + (ph % 1) * 0.35)); return { x: Math.sin(a) * r * 1.0, z: -17 + Math.cos(a) * r, ry: a, on: r > 0.5 }; };
const paper = (S) => { const g = new THREE.Group(); S.add(g); board38(g, ['TEST', '(4 HOURS)'], [1.5, 2], [0, 0, 0], 0, { bg: '#f8f6ee', fg: ['#c8281e', '#1a1a1e'], side: 0xf8f6ee, frame: false }); return g; };

export const SHOTS_B = [
  // 24 — "Day nine. The biggest tour bus I'd ever seen."
  //   Blocking: golden hour. (a) SCALE: from the sand, a coach as long as a train slides across the whole frame in front of the pyramid, dust behind it. (b) high and wide: it has stopped, and sixty people are pouring toward the gate.
  //   Camera: (a) lens 18, low, panning with the nose; (b) crane, lens 20.
  (S, cam) => { const E = G(S, cam, { at: [0, 8], bus: false, area: 70 }); const B = bus38(S, { len: 54 }); B.rotation.y = Math.PI; const Q = mob(S, spots(60, 9, { x0: -16, x1: 16, z0: -4, z1: 20 }), 6);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const x = k ? -4 : lerp(52, -6, sm(t, -0.4, d * 0.5 + 0.3)); B.position.set(x, 0, 26); B.position.y = Math.sin(t * 30) * 0.03 * (1 - k);
      Q.update(t, (i, tt, p, ph) => k ? ({ ...p, z: p.z - q * 4, ry: Math.atan2(-p.x, -18 - p.z), bob: Math.abs(Math.sin(tt * 6 + ph)) * 0.12, armR: Math.sin(tt * 6 + ph) * 30, armL: i % 6 === 0 ? 110 : -Math.sin(tt * 6 + ph) * 30 }) : null);
      if (k === 0) C(cam, q, [-6, 1.5, 36], [-7, 1.8, 35.4], [x - 27 + 14, 5, 26], [x - 27 + 14, 5.4, 26], 18); else C(cam, q, [30, 22, 62], [26, 25, 66], [0, 4, -2], [0, 5, -4], 20); }; },
  // 25 — "Sixty tourists. And the Sphinx, watching through the door."
  //   Blocking: the chamber, packed wall to wall, every face on the dais where Dennis stands very small. (b) the daylight doorway: one enormous eye behind reading glasses fills it, and the pupil slides down to find him.
  //   Camera: (a) high wide over the heads, lens 18; (b) from the middle of the crowd toward the door, lens 24.
  (S, cam) => { const E = tomb38(S, { lid: 1 }); const A = mum(S, 'nervous', DAIS, 0); const Q = mob(S, tombPts(60, 3), 11); const X = sphinx38(S, { s: 3 }); X.root.rotation.y = -90 * D; X.pose({ glasses: 1, brow: -0.6 }); const e = X.eye('L'); X.root.position.set(25.5 - e.x, 6.2 - e.y, 1.5 - e.z); E.key(19, 7, 1.5, 4, 0); E.key(0, 7, -4, 0.9, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.46]); E.update(t); Q.update(t, stand([0, -10])); A.pose(ps(idle(t, 1.6), { rFwd: 30 + Math.sin(t * 9) * 8, lFwd: 30 - Math.sin(t * 9) * 8, rUp: -14, lUp: -14 }, hit([[d * 0.46, {}], [d * 0.46 + 0.4, { turn: -50 }]], t))); face(A, t, [[0, 'nervous'], [d * 0.46 + 0.3, 'wince']]);
      const tb = t - d * 0.46; X.pose({ glasses: 1, brow: -0.7, eyeX: 0.9 - 1.5 * sm(tb, 0.3, 0.9), eyeY: -0.5 * sm(tb, 0.3, 0.9), blink: tb > 1.0 && tb < 1.14 ? 1 : 0 });
      if (k === 0) C(cam, q, [0, 10.5, 18.6], [0, 9.2, 16.6], [0, 4, -8], [0, 4.4, -9], 18); else C(cam, q, [-7.5, 7.2, 4.5], [-5.5, 6.8, 3.9], [16, 6, 1.5], [16, 6.2, 1.5], 24); }; },
  // 26 — "I roared, chased them, tripped, and unrolled myself across the floor."   (HOOK = this shot from frame 0)
  //   Blocking: (a) low under the dais: Dennis, arms over his head, roars with everything he has, torches behind him. (b) he charges off the dais at the crowd — nobody moves — and catches the rope post.
  //   (c) he barrel-rolls down the middle of the room straight at the lens, the bandage paying out behind him, and comes to rest in a vest and polka-dot… well, in a vest. Camera: (a) lens 24 low push; (b) side, lens 22; (c) floor level, lens 22.
  (S, cam) => { const E = tomb38(S, { lid: 1 }); const A = mum(S, 'yell', DAIS, 0), H2 = half(S, 'dizzy', [0, 0, 0], 0); H2.root.name = 'dennisH'; const hA = lying(S, A), hH = lying(S, H2); S.remove(hA); S.add(A.root); const Q = mob(S, tombPts(60, 3, [[-9, -2.4, 3.5], [0.5, 16.5, 5]], 3.7), 11); const sp = strip38(S, 15); sp.g.rotation.y = -Math.PI / 2; sp.g.position.set(0, 0, -5.4); E.key(0, 4, -4, 1.3); E.key(0, 3, 12, 0.9, 1); allow(S, ['dennis', 'dennis']);
    let lyingOn = false;
    return (t, d) => { const [k, q] = seg(t, d, [0.27, 0.5]); E.update(t); Q.update(t, stand([0, -8], k === 2 ? { turn: 0 } : {})); const tb = t - d * 0.27, tc = t - d * 0.5, lenC = d * 0.5;
      if (k < 2) { if (lyingOn) { S.add(A.root); lyingOn = false; } A.root.visible = true; hH.visible = false; A.root.rotation.set(0, 0, 0); sp.set(0);
        if (k === 0) { place(A, ...DAIS, 0); A.pose(ps(idle(t), anticipate(t, 0.25), hit([[0, { rUp: 60, lUp: 60 }], [0.3, { rUp: 152, lUp: 148, lean: -10, nod: -14 }], [0.9, { rUp: 146, lUp: 152, lean: 6, nod: -6 }]], t), { rUp: Math.sin(t * 24) * 4, lUp: Math.cos(t * 22) * 4 })); face(A, t, [[0, 'yell'], [0.25, 'bigmouth']]); }
        else { const u = clamp01(tb / (d * 0.23)), trip = sm(u, 0.72, 1); place(A, 0, lerp(1, 0, sm(u, 0.2, 0.45)) + Math.sin(trip * Math.PI) * 0.6, lerp(-9.5, -5.6, u), 0); A.root.rotation.x = trip * 78 * D; A.pose(ps(run(t, 1.7, 44), MUMMY, { lean: 14 })); face(A, t, [[0, 'yell'], [d * 0.27 + d * 0.23 * 0.72, 'whoa']]); } }
      else { if (!lyingOn) { hA.add(A.root); A.root.position.set(2.65, 0, 0); A.root.rotation.set(0, 0, Math.PI / 2); S.add(hA); lyingOn = true; } const u = sm(tc, 0, lenC * 0.74), z = lerp(-5, 9.5, u), spin = u * (Math.PI * 2 * 4 - Math.PI / 2), sw = u > 0.6; hA.visible = !sw; hH.visible = sw; hA.position.set(0, 0.62, z); hH.position.set(0, 0.62, z); hA.rotation.x = spin; hH.rotation.x = spin; sp.set(u);
        A.pose({ rUp: 4, lUp: 4 }); H2.pose(u < 1 ? { rUp: 30, lUp: 30 } : ps(POSES.sprawl, { rUp: 50 + Math.sin(t * 9) * 4 * Math.exp(-(tc - lenC * 0.74) * 3) })); face(H2, t, [[0, 'dizzy']]); }
      if (k === 0) C(cam, q, [2.2, 2.2, -2.6], [1.5, 2.6, -4.2], [0, 6.4, -9.5], [0, 6.6, -9.5], 24); else if (k === 1) C(cam, q, [-9.5, 4.2, -2.6], [-8.5, 4, -3], [0, 3.6, -7.5], [0, 2.6, -6], 22); else C(cam, q, [0.9, 2.6, 18], [0.6, 3.4, 17.2], [0, 1.2, lerp(-4, 8, sm(tc, 0, lenC * 0.74))], [0, 1, 9], 22); }; },
  // 27 — "They clapped. They thought it was a show."
  //   Blocking: from above: Dennis flat on his back in the middle of a ring of applauding tourists, bandage trailing away up the room. Three of them laugh. Camera: high angle, lens 22, slow descent.
  (S, cam) => { const E = tomb38(S, { lid: 1 }); const H2 = half(S, 'dizzy', [0, 0, 0], 0); const hH = lying(S, H2); hH.position.set(0, 0.62, 9.5); hH.rotation.x = -Math.PI / 2; const sp = strip38(S, 15); sp.g.rotation.y = -Math.PI / 2; sp.g.position.set(0, 0, -5.4); sp.set(0.93);
    const Q = mob(S, tombPts(60, 3, [[4.6, 7, 2.4], [-4.8, 9.4, 2.4], [4.2, 12.6, 2.4]]), 11); const Ts = [tour(S, 1, 'haha', [4.6, 0, 7], -70), tour(S, 5, 'gleeful', [-4.8, 0, 9.4], 85), tour(S, 3, 'beam', [4.2, 0, 12.6], -120)]; E.key(0, 8, 12, 1.2);
    return (t, d) => { E.update(t); Q.update(t, clapQ([0, 9.5])); Ts.forEach((P, i) => P.pose(ps(idle(t, 1, i), CLAP(t, i * 1.3), { nod: 14, bob: Math.abs(Math.sin(t * 8 + i)) * 0.06 }))); H2.pose(ps(POSES.sprawl, { rUp: 50 + Math.sin(t * 3) * 3 })); face(H2, t, [[0, 'dizzy'], [d * 0.55, 'stunned']]);
      C(cam, t / d, [0.6, 12.9, 16.6], [0.4, 12, 15.8], [0, 0.6, 9], [0, 0.6, 9.2], 20); }; },
  // 28 — "Then I remembered. I'm not a mummy. I'm a tour guide."
  //   Blocking: (a) straight down on his face: dizzy… thinking… and the penny drops. (b) he is on his feet in the middle of the crowd, raising the red tour pennant like a sword. Camera: (a) top-down close, lens 30, slow turn;
  //   (b) hero low angle, lens 24, push.
  (S, cam) => { const E = tomb38(S, { lid: 1 }); const L = half(S, 'dizzy', [0, 0, 0], 0); L.root.name = 'dennisL'; const hL = lying(S, L); hL.position.set(0, 0.62, 9.5); hL.rotation.x = -Math.PI / 2; const A = half(S, 'determined', [0, 0, 8.5], 0); allow(S, ['dennis', 'dennis']); const fl = flag38(S);
    const Q = mob(S, tombPts(60, 3), 11); E.key(-2, 7, 10, 1.3); E.key(2, 3, 14, 1.0, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.46]); E.update(t); Q.update(t, stand([0, 9])); hL.visible = k === 0; A.root.visible = fl.g.visible = k === 1; L.pose(ps(POSES.sprawl, hit([[d * 0.3, {}], [d * 0.4, { rFwd: 30, nod: -10 }]], t))); face(L, t, [[0, 'dizzy'], [d * 0.18, 'thinking'], [d * 0.36, 'gasp']]);
      A.pose(ps(idle(t), hit([[d * 0.46, { rUp: 20, lUp: 20 }], [d * 0.46 + 0.45, { rUp: 156, lUp: 30, lean: -6, nod: -8 }], [d * 0.46 + 1.0, { rUp: 150, lUp: 34 }]], t))); face(A, t, [[0, 'determined'], [d * 0.46 + 0.9, 'sly']]); hold(fl.g, A, 'R', [0, -1.2, 0.1]); fl.wave(t);
      if (k === 0) C(cam, q, [-2.4, 7.2, 10.6], [-2.2, 6.2, 10.3], [-2, 0.9, 9.5], [-2, 0.9, 9.5], 30); else C(cam, q, [1.8, 2.6, 16], [1.2, 2.9, 14.6], [0, 5.4, 8.5], [0, 5.9, 8.5], 24); }; },
  // 29 — "I know exactly what scares tourists."
  //   Blocking: Dennis up on the dais again — vest, wrapped legs, pennant tapping his palm — letting a very unpleasant smile arrive. The crowd, out of focus, waits. Camera: long push-in over the heads, lens 30.
  (S, cam) => { const E = tomb38(S, { lid: 1 }); const A = half(S, 'smug', DAIS, 0); const fl = flag38(S); const Q = mob(S, tombPts(60, 3), 11); E.key(0, 7, -4, 1.3);
    return (t, d) => { E.update(t); Q.update(t, stand([0, -9.5])); A.pose(ps(idle(t), { rFwd: 64, rUp: -10, lFwd: 58, lUp: -14 }, { rFwd: Math.abs(Math.sin(t * 5)) * 10 }, hit([[0.9, {}], [1.3, { tilt: 8, nod: 6 }]], t))); face(A, t, [[0, 'smug'], [1.0, 'sly'], [1.7, 'evil']]); hold(fl.g, A, 'R', [0, -0.6, 0.3]); fl.g.rotation.z = 0.5; fl.wave(t);
      C(cam, t / d, [0.8, 7.6, 5], [0.4, 6.6, -2.4], [0, 5.9, -9.5], [0, 5.9, -9.5], 30); }; },
  // 30 — "'Welcome! This tour is four hours long.'"
  //   Blocking: (a) arms flung wide, the full professional beam, he speaks. (b) raking along the front row: three smiles fall off three faces, one after another. Camera: (a) low medium, lens 28; (b) diagonal row shot, lens 26.
  (S, cam) => { const E = tomb38(S, { lid: 1 }); const A = half(S, 'cheese', DAIS, 0); const fl = flag38(S); const Q = mob(S, tombPts(60, 3, [[-4.9, -3, 2.6], [0, -3, 2.6], [4.9, -3, 2.6]]), 11); const Ts = [tour(S, 3, 'happy', [-4.9, 0, -3], 180), tour(S, 1, 'cheerful', [0, 0, -3], 180), tour(S, 2, 'happy', [4.9, 0, -3], 180)]; E.key(0, 7, -4, 1.3); E.key(-4, 5, -7, 0.9, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); Q.update(t, stand([0, -9.5])); A.pose(ps(idle(t), talk(t), hit([[0.05, { rUp: 10, lUp: 10 }], [0.4, { rUp: 74, lUp: 70, lean: -6, nod: -6 }], [1.0, { rUp: 60, lUp: 64 }]], t))); face(A, t, [[0, 'cheese']]); hold(fl.g, A, 'R', [0, -1.2, 0.1]); fl.wave(t);
      Ts.forEach((P, i) => { const t0 = d * 0.5 + 0.2 + i * 0.22; P.pose(ps(idle(t, 1, i), hit([[t0, {}], [t0 + 0.3, { lean: -7, rUp: 20, lUp: 20, nod: -6 }]], t))); face(P, t, [[0, ['happy', 'cheerful', 'happy'][i]], [t0, ['appalled', 'gasp', 'stunned'][i]]]); });
      if (k === 0) C(cam, q, [2.6, 4.7, -2.2], [2.1, 4.8, -3.4], [0, 5.5, -9.5], [0, 5.6, -9.5], 28); else C(cam, q, [-9.6, 5.3, -7.4], [-9, 5.2, -7.0], [1.5, 4.3, -2.6], [2.2, 4.3, -2.6], 26); }; },
  // 31 — "'No photos. No bathroom. And there's a test at the end.'"
  //   Blocking: (a) he wags one finger: no photos. (b) the row from the other side: a camera is lowered, knees come together, a lip wobbles. (c) he produces THE TEST; in front of us every arm in the room starts to go up.
  //   Camera: (a) low medium, lens 28; (b) raking, lens 26; (c) over the crowd, lens 26, push.
  (S, cam) => { const E = tomb38(S, { lid: 1 }); const A = half(S, 'stern', DAIS, 0); const pp = paper(S); const Q = mob(S, tombPts(60, 3, [[-4.9, -3, 2.6], [0, -3, 2.6], [4.9, -3, 2.6]]), 11); const Ts = [tour(S, 3, 'appalled', [-4.9, 0, -3], 180), tour(S, 1, 'gasp', [0, 0, -3], 180), tour(S, 2, 'stunned', [4.9, 0, -3], 180)]; E.key(0, 7, -4, 1.3); E.key(4, 5, -7, 0.9, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.3, 0.62]); E.update(t); const tc = t - d * 0.62; Q.update(t, (i, tt, p, ph) => { const up = sm(tc, 0.25 + (ph % 1) * 0.5, 0.6 + (ph % 1) * 0.5); return { ...p, ry: Math.atan2(-p.x, -9.5 - p.z), arms: 4 + 146 * up + Math.sin(tt * 12 + ph) * 10 * up, bob: Math.abs(Math.sin(tt * 9 + ph)) * 0.25 * up }; });
      A.pose(ps(idle(t), talk(t), k === 2 ? hit([[d * 0.62, {}], [d * 0.62 + 0.35, { lFwd: 100, lUp: 8, lean: 6 }]], t) : { rFwd: 96, rUp: 14 + Math.sin(t * 11) * 16 })); face(A, t, [[0, 'stern'], [d * 0.62 + 0.3, 'evil']]); const p = pinky(A, 'L'); pp.position.set(p.x, p.y + 0.9, p.z + 0.15); pp.visible = k === 2 && tc > 0.2;
      Ts.forEach((P, i) => { const t0 = d * 0.3 + 0.1 + i * 0.2; P.pose(ps(idle(t, 1.5, i), i === 1 ? { rLegOut: -9, lLegOut: -9, lean: 8, rFwd: 30, lFwd: 30, rUp: -16, lUp: -16, bob: Math.abs(Math.sin(t * 12)) * 0.08 } : hit([[t0, { rFwd: i ? 0 : 70 }], [t0 + 0.35, { rFwd: 10, rUp: 30, lUp: 30, lean: -8 }]], t))); face(P, t, [[0, ['appalled', 'gasp', 'stunned'][i]], [t0 + 0.2, ['whoa', 'wince', 'tearful'][i]], [d * 0.62 + 0.3, 'terror']]); });
      if (k === 0) C(cam, q, [-2.6, 4.7, -2.4], [-2.1, 4.8, -3.4], [0, 5.5, -9.5], [0, 5.6, -9.5], 28); else if (k === 1) C(cam, q, [9.6, 5.3, -7.4], [9, 5.2, -7.0], [-1.5, 4.3, -2.6], [-2.2, 4.3, -2.6], 26); else C(cam, q, [0.6, 8.2, 8], [0.3, 7.4, 5], [0, 5.6, -9.5], [0, 5.8, -9.5], 26); }; },
  // 32 — "Sixty people screamed, and ran into the desert."
  //   Blocking: golden hour. (a) knee-high on the path: the whole tour bursts out of the gate and fans past the lens, arms up; Dennis appears in the doorway, pennant aloft. (b) SCALE + SHADOWS: high crane — sixty tiny figures
  //   scattering over the sand in every direction, each dragging a long shadow, the pyramid over all of it. Camera: (a) lens 18 pulling back; (b) lens 18 crane up.
  (S, cam) => { const E = G(S, cam, { at: [0, 6], area: 86 }); const A = half(S, 'beam', [0, 0, -17.2], 0); const fl = flag38(S); const n = 60, Q = mob(S, [...Array(n)].map((_, i) => [0, 0, (i * 2.399) % 6.283]), 13); E.key(0, 5, -11, 1.2);
    return (t, d) => { const [k, q] = seg(t, d, [0.45]); E.update(t); Q.update(t, (i, tt, p, ph) => { const f = fan(i, n, tt + 0.5, ph, 8.4); if (!f.on) return null; return { x: f.x, z: f.z, ry: f.ry, arms: 150 + Math.sin(tt * 11 + ph) * 16, armL: 142 + Math.cos(tt * 12 + ph) * 16, bob: Math.abs(Math.sin(tt * 13 + ph)) * 0.3, lean: 12 }; });
      A.pose(ps(idle(t), hit([[0.5, { rUp: 30, lUp: 30 }], [0.9, { rUp: 156, lUp: 150, lean: -6 }]], t), { rUp: Math.sin(t * 8) * 5 })); face(A, t, [[0, 'beam'], [1.6, 'cocky']]); hold(fl.g, A, 'R', [0, -1.2, 0.1]); fl.wave(t);
      if (k === 0) C(cam, q, [3.2, 1.4, -2], [4.6, 1.7, 5], [0, 5, -15], [0, 5.4, -15], 18); else C(cam, q, [-34, 26, 58], [-30, 34, 66], [0, 0, -4], [0, 4, -8], 18); }; },
  // 33 — "The Sphinx said, 'Loudest scream in four thousand years.'"
  //   Blocking: golden hour. (a) Dennis on his mark, hands on hips, looking up; her great head swings from the last runners on the horizon round to him. (b) her face: eyebrows right up, a slow nod, she speaks.
  //   Camera: (a) low wide behind him, lens 18; (b) lens 27 push.
  (S, cam) => { const E = G(S, cam, { at: [34, -4], area: 70 }); const X = E.sphinx; const A = half(S, 'cocky', D0, DRY); E.key(D0[0] - 3, 5, D0[2] + 6, 0.8);
    return (t, d) => { const [k, q] = seg(t, d, [0.36]); E.update(t); const tb = t - d * 0.36; X.pose({ turn: lerp(-46, 0, sm(t, 0.2, 1.1)), nod: lerp(6, 30, sm(t, 0.4, 1.2)) + (tb > 1.4 ? Math.sin(clamp01((tb - 1.4) / 0.6) * Math.PI) * 8 : 0), brow: sm(t, 0.9, 1.4), eyeY: -0.6, mouth: stalk(t, tb > 0.25 ? 1 : 0) });
      A.pose(ps(idle(t), POSES.hips, look(lookAt(A, X.head()), 0.9))); face(A, t, [[0, 'cocky']]);
      if (k === 0) lowWide(cam, q, { side: 2.2, back: 12 }); else spxCam(cam, q, X, { dist: 54, push: 4, lk: -1 }); }; },
  // 34 — "Then the mummy came home. Sunburned. In my shirt."
  //   Blocking: dusk, looking west INTO THE SUN. (a) a lone figure walks out of the sunset over the sand: straw hat, suitcase, a shirt we know — a black silhouette on the orange disc. (b) front: Tut, lobster-red, sees us and waves.
  //   Camera: (a) low, lens 26, the sun behind his shoulders; (b) 3/4 medium, lens 30.
  (S, cam) => { const E = G(S, cam, { time: 'dusk', sun: [-70, 8, -4], at: [-28, 30], bus: false }); const T = tut(S, 'chill', [-36, 0, 30], 90, TUT_V); const sk = suitcase38(S); const kl = E.key(-20, 5, 8, 0, 0, 0xffd8b0);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const x = -37 + t * 2.3; place(T, x, 0, 30, 90); kl.position.set(x + 6, 5, 34); kl.intensity = k ? 26 : 0;
      T.pose(ps(walk(t, 0.78, 28), { lFwd: 4 }, k ? hit([[d * 0.5 + 0.3, {}], [d * 0.5 + 0.65, { rUp: 150, tilt: 8 }]], t) : {}, k && t > d * 0.5 + 0.6 ? { rUp: Math.sin(t * 9) * 12 } : {})); face(T, t, [[0, 'chill'], [d * 0.5 + 0.3, 'cheerful']]); const p = pinky(T, 'L'); sk.g.position.set(p.x, p.y - 1.5, p.z); sk.g.rotation.y = 90 * D;
      if (k === 0) C(cam, q, [-10, 1.6, 31.4], [-11, 1.8, 31.2], [-34, 5.2, 30], [-33, 5.4, 30], 26); else faceCam(cam, q, hd(T), 90, { dist: 8.4, lens: 30, side: -2.6, push: -1.6 }); }; },
  // 35 — "'An hour?' I said. He said, 'The ice cream line was long.'"
  //   Blocking: dusk in front of the gate, face to face. (a) Dennis — vest, wrapped legs, fists on hips — leans in: "An hour?" (b) Tut shrugs with a melting cone in his hand, perfectly reasonable.
  //   Camera: (a) over Tut's shoulder, lens 34; (b) over Dennis's, lens 34.
  (S, cam) => { const E = G(S, cam, { time: 'dusk', sun: [50, 11, 30], at: [0, -4] }); const A = half(S, 'furious', [-2.4, 0, -4], 90), T = tut(S, 'chill', [2.4, 0, -4], -90, TUT_V); const ic = iceCream38(S); E.key(0, 5.5, 4, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.4]); E.update(t); const tb = t - d * 0.4;
      A.pose(ps(idle(t), POSES.hips, k === 0 ? ps(talk(t, t < d * 0.3 ? 1 : 0), hit([[0.15, {}], [0.5, { lean: 14, nod: -6 }]], t)) : { lean: 8, tilt: Math.sin(t * 2) * 3 })); face(A, t, [[0, 'furious'], [d * 0.4 + 1.2, 'unimpressed']]);
      T.pose(ps(idle(t), { rFwd: 62, rUp: -8 }, tb > 0.2 ? ps(talk(t), hit([[d * 0.4 + 0.2, {}], [d * 0.4 + 0.6, { lUp: 34, lFwd: 20, tilt: 8, bob: 0.08 }], [d * 0.4 + 1.4, { lUp: 24, lFwd: 16, tilt: 4 }]], t)) : {})); face(T, t, [[0, 'chill'], [d * 0.4 + 0.2, 'eyebrow'], [d * 0.4 + 1.5, 'happy']]); const p = pinky(T, 'R'); ic.g.position.set(p.x, p.y - 0.1, p.z); ic.sc2.scale.setScalar(Math.max(0.3, 1 - t * 0.12)); ic.sc.scale.y = Math.max(0.5, 1 - t * 0.08);
      T.root.visible = ic.g.visible = k === 1; A.root.visible = k === 0; if (k === 0) faceCam(cam, q, hd(A), 90, { dist: 6.2, lens: 34, side: -1.2 }); else faceCam(cam, q, hd(T), -90, { dist: 6.6, lens: 34, side: 3.7 }); }; },
  // 36 — "'Nobody ran from me. A little girl waved.'"   (memory — the beach)
  //   Blocking: the beach, washed warm. Tut stands holding his cone; a little girl in front of him looks up — and waves. He stares; then, very carefully, he lifts a hand and waves back. Camera: two-shot, lens 22, slow push.
  (S, cam) => { const E = beach38(S); cam.far = 1600; S.userData.look = 'flash'; const T = tut(S, 'stunned', [0.2, 0, 3], 62, TUT_V), K = tour(S, 0, 'happy', [4.8, 0, 4.4], -106); const ic = iceCream38(S);
    return (t, d) => { E.update(t); K.pose(ps(idle(t, 1, 3), { rUp: 146 + Math.sin(t * 9) * 16, tilt: 6, nod: -12 })); face(K, t, [[0, 'happy'], [1.9, 'beam']]);
      T.pose(ps(idle(t), { lFwd: 60, lUp: -8, nod: 12 }, hit([[1.2, {}], [1.9, { rUp: 110, rFwd: 10 }]], t), t > 1.9 ? { rUp: Math.sin(t * 6) * 12 } : {})); face(T, t, [[0, 'stunned'], [1.5, 'softsmile']]); const p = pinky(T, 'L'); ic.g.position.set(p.x, p.y - 0.1, p.z);
      C(cam, t / d, [3.4, 3.8, 18], [3.0, 3.8, 15.6], [2.5, 3.6, 3.6], [2.5, 3.7, 3.6], 22); }; },
  // 37 — "'Four thousand years, and nobody ever said hello.'"
  //   Blocking: dusk. The two of them sit side by side on the sand in front of the gate, torches behind. Tut looks at his hands; his chin goes. Dennis turns his head, and his face softens. Camera: slow push, lens 26.
  (S, cam) => { const E = G(S, cam, { time: 'dusk', sun: [50, 11, 30], at: [0, 2] }); const T = tut(S, 'frown', [-2.25, 0, 2], 4, TUT_V), A = half(S, 'unimpressed', [2.25, 0, 2], -4); sitOn(T, 0.05); sitOn(A, 0.05); E.key(0, 4, 9, 1.1);
    return (t, d) => { E.update(t); T.pose(ps(idle(t, 0.6), SIT, talk(t, 0.6), { rFwd: 50, lFwd: 50, rUp: -12, lUp: -12, nod: 16 + sm(t, 1, 2) * 10 }, t > 1.4 ? { bob: Math.abs(Math.sin(t * 9)) * 0.03 } : {})); face(T, t, [[0, 'frown'], [1.2, 'tearful'], [2.0, 'weepy']]);
      A.pose(ps(idle(t, 0.6, 2), SIT, { rFwd: 30, lFwd: 30 }, hit([[0.9, {}], [1.5, { turn: 52, tilt: -6 }]], t))); face(A, t, [[0, 'unimpressed'], [1.3, 'worried'], [1.9, 'softsmile']]);
      C(cam, t / d, [1.0, 2.5, 18.5], [0.5, 2.7, 15.4], [0, 2.9, 2], [0, 3, 2], 26); }; },
  // 38 — "So we made a deal. He gives the tours now."
  //   Blocking: golden hour. (a) at the gate Dennis holds out the red pennant; Tut takes it in both hands like a crown. (b) Tut strides toward us at the head of sixteen happy tourists, pennant high, the pyramid behind him.
  //   Camera: (a) two-shot, lens 26; (b) low, tracking back, lens 24.
  (S, cam) => { const E = G(S, cam, { at: [0, 4] }); const A = vest(S, 'happy', [-2.4, 0, 2], 90), T = tut(S, 'ooh', [2.4, 0, 2], -90, TUT_V); const fl = flag38(S); const Q = mob(S, spots(16, 5, { x0: -7, x1: 7, z0: -16, z1: -4 }), 12); E.key(0, 5, 10, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.42]); E.update(t); const give = t > 0.75; fl.wave(t);
      if (k === 0) { place(A, -2.4, 0, 2, 90); place(T, 2.4, 0, 2, -90); A.pose(ps(idle(t), hit([[0.1, { rFwd: 30 }], [0.5, { rFwd: 86, lean: 6 }], [1.0, { rFwd: 30, lean: 0 }]], t))); face(A, t, [[0, 'happy'], [0.9, 'softsmile']]); T.pose(ps(idle(t), hit([[0.4, {}], [0.75, { rFwd: 84, lFwd: 60 }], [1.2, { rFwd: 96, lFwd: 40, rUp: 20 }]], t))); face(T, t, [[0, 'ooh'], [0.85, 'sparkle']]); hold(fl.g, give ? T : A, 'R', [0, -1.2, 0.1]); }
      else { A.root.visible = false; place(T, 0, 0, -2 + q * 4.6, 0); T.pose(ps(walk(t, 0.85, 30), { rUp: 152, lUp: 14 })); face(T, t, [[0, 'cheerful'], [d * 0.8, 'beam']]); hold(fl.g, T, 'R', [0, -1.2, 0.1]); }
      Q.update(t, (i, tt, p, ph) => k ? ({ ...p, z: p.z + q * 4.6, ry: 0, bob: Math.abs(Math.sin(tt * 6 + ph)) * 0.12, armR: Math.sin(tt * 6 + ph) * 30, armL: i % 4 === 0 ? 120 : -Math.sin(tt * 6 + ph) * 30 }) : null);
      if (k === 0) C(cam, q, [0.6, 4.4, 18.6], [0.2, 4.4, 17], [0, 4.3, 2], [0, 4.4, 2], 24); else C(cam, q, [2.6, 2.0, 9], [2.2, 2.2, 13.4], [0, 5.2, -2], [0, 5.4, 2.4], 24); }; },
  // 39 — "'On your left, my cousin. He still owes me money.'"
  //   Blocking: the chamber. (a) Tut the guide throws one arm at the gold coffin without looking at it, mouth going, deeply unimpressed with the occupant. (b) raking on his group: one by one they crack up.
  //   Camera: (a) medium with the coffin behind him, lens 26; (b) row shot, lens 26.
  (S, cam) => { const E = tomb38(S, { lid: 0 }); const T = tut(S, 'grumpy', [-3.6, 0, -5.4], 6, TUT_V); const fl = flag38(S); const Ts = [tour(S, 4, 'happy', [-5, 0, -1], 180), tour(S, 5, 'cheerful', [0, 0, -1], 180), tour(S, 3, 'happy', [5, 0, -1], 180)]; const Q = mob(S, spots(10, 5, { x0: -11, x1: 11, z0: 2.5, z1: 9 }), 4); E.key(-2, 6, 2, 1.2); E.key(-5, 5, -4, 0.8, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.52]); E.update(t); Q.update(t, stand([-3.6, -5.4])); T.pose(ps(idle(t), talk(t), { rUp: 150 }, hit([[0.1, {}], [0.45, { lUp: 84, lFwd: -20, tilt: -6 }], [1.3, { lUp: 70, lFwd: -10, tilt: 4 }]], t))); face(T, t, [[0, 'cheerful'], [0.6, 'grumpy'], [1.3, 'eyeroll']]); hold(fl.g, T, 'R', [0, -1.2, 0.1]); fl.wave(t);
      Ts.forEach((P, i) => { const t0 = d * 0.52 + 0.1 + i * 0.18; P.pose(ps(idle(t, 1, i), t > t0 ? { bob: Math.abs(Math.sin(t * 11 + i)) * 0.09, lean: -6, rUp: 14, lUp: 14 } : {})); face(P, t, [[0, ['happy', 'cheerful', 'happy'][i]], [t0, ['haha', 'gleeful', 'haha'][i]]]); });
      if (k === 0) C(cam, q, [-2.4, 5.3, 2.4], [-2.5, 5.3, 1.2], [-1.9, 5.2, -8.5], [-1.9, 5.2, -8.5], 24); else C(cam, q, [-9.6, 5.3, -5.4], [-9, 5.2, -5.0], [1.5, 4.3, -0.6], [2.2, 4.3, -0.6], 26); }; },
  // 40 — "And me? I finally used the bathroom."
  //   Blocking: the RESTROOM door swings open on white light and Dennis walks out a new man: shoulders drop, arms stretch to the ceiling, eyes shut in bliss. Camera: medium 3/4, lens 30, push.
  (S, cam) => { const E = tomb38(S, { lid: 0 }); const A = vest(S, 'relieved', [-15.6, 0, 5], 90); E.key(-8, 5.5, 8, 1.2); const kl = E.key(-17.6, 5, 5, 1.6, 1, 0xf4fbff);
    return (t, d) => { E.update(t); E.doorOpen(E.dRest, sm(t, 0, 0.4)); const w = sm(t, 0.25, 1.15); place(A, lerp(-15.6, -11.8, w), 0, 5, lerp(90, 62, sm(t, 0.9, 1.4)));
      A.pose(ps(w < 1 ? walk(t, 0.8, 24) : idle(t), hit([[1.05, {}], [1.5, { rUp: 156, lUp: 152, lean: -8, nod: -14 }], [d, { rUp: 140, lUp: 146, lean: -5, nod: -10 }]], t))); face(A, t, [[0, 'relieved'], [1.3, 'beam']]);
      C(cam, t / d, [-4.5, 5.0, 10.5], [-5.2, 4.9, 9.6], [-12.4, 4.5, 5], [-12, 4.9, 5], 30); }; },
  // 41 — "When I came out, a shadow fell over me."
  //   Blocking: dusk at the gate. SHADOW SHOT: Dennis strolls out into the last warm light, whistling — and a shadow the size of a building slides across the sand and swallows him. He stops. He does not want to look up.
  //   Camera: high angle from her point of view, lens 26, slow descent.
  (S, cam) => { const E = G(S, cam, { time: 'dusk', sun: [50, 11, 30], at: [0, -6], area: 60 }); const A = vest(S, 'happy', [0, 0, -15], 0); const kl = E.key(1, 5, 0, 1.0);
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(90, 70), new THREE.MeshBasicMaterial({ color: 0x0a0818, transparent: true, opacity: 0.62, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.position.y = 0.2; S.add(sh); const s0 = E.rig.sun.intensity, f0 = E.rig.front.intensity;
    return (t, d) => { E.update(t); const w = sm(t, 0, 1.3), cov = sm(t, 0.7, 1.5); place(A, 0, 0, lerp(-15, -8.6, w), 0); sh.position.x = lerp(96, 20, sm(t, 0.3, 1.6)); sh.position.z = -8; E.rig.sun.intensity = s0 * (1 - 0.9 * cov); E.rig.front.intensity = f0 * (1 - 0.6 * cov); kl.intensity = 13 * (1 - 0.65 * cov);
      A.pose(ps(w < 1 ? walk(t, 0.78, 26) : idle(t, 0.5), hit([[1.3, {}], [1.6, { lean: -6, rUp: 12, lUp: 12 }], [2.1, { turn: 40, nod: -6 }]], t))); face(A, t, [[0, 'happy'], [1.25, 'flat'], [1.8, 'nervous']]);
      C(cam, t / d, [9, 15, 4], [8, 13, 3], [0, 3, -9.5], [0, 3.4, -9], 26); }; },
  // 42 — "The Sphinx looked me up and down. 'You... are my size.'"
  //   Blocking: dusk. (a) from the sand at his heels: her face comes down out of the sky, and her eyes travel from his boots to his hair and back. (b) from above: Dennis looks down at himself, then up at nine stories of lion.
  //   (c) her face: one eyebrow up, a small pleased mouth: "You… are my size." Camera: (a) lens 18 low; (b) high angle, lens 30; (c) lens 27 push.
  (S, cam) => { const E = G(S, cam, { time: 'dusk', sun: [50, 11, 30], at: [34, -4], area: 70 }); const X = E.sphinx; const A = vest(S, 'nervous', D0, DRY); E.key(D0[0] + 4, 9, D0[2] - 4, 1.2);
    return (t, d) => { const [k, q] = seg(t, d, [0.33, 0.56]); E.update(t); const tc = t - d * 0.56; X.pose({ nod: lerp(18, 36, sm(t, 0, 0.9)), lean: 8 * sm(t, 0, 1), eyeY: k === 0 ? Math.sin(t * 4.2) * 0.9 : -0.7, brow: k === 2 ? 0.9 : 0.2, mouth: k === 2 ? stalk(t, tc > 0.25 && tc < 1.7 ? 1 : 0) + 0.1 : 0.05, tilt: k === 2 ? 5 : 0 });
      A.pose(ps(idle(t), k === 1 ? hit([[d * 0.33, { nod: -30 }], [d * 0.33 + 0.35, { nod: 30, rUp: 24, lUp: 24 }], [d * 0.33 + 0.75, { nod: -30, rUp: 6, lUp: 6 }]], t) : look(lookAt(A, X.head()), 0.9))); face(A, t, [[0, 'nervous'], [d * 0.33 + 0.3, 'eyebrow'], [d * 0.33 + 0.7, 'flat']]);
      if (k === 0) C(cam, q, [D0[0] + SF[0] * 7 - SR[0] * 3, 0.9, D0[2] + SF[1] * 7 - SR[1] * 3], [D0[0] + SF[0] * 6 - SR[0] * 3, 1.0, D0[2] + SF[1] * 6 - SR[1] * 3], [44, 26, -16], [45, 28, -17], 18); else if (k === 1) povCam(cam, q, A, {}); else spxCam(cam, q, X, { dist: 50, push: 5, lk: -1 }); }; },
  // 43 — "I am not her size."
  //   Blocking: SCALE: the widest shot in the film, side on. On the left, a man in a vest. On the right, the Sphinx. He turns his face to us. Camera: lens 20, locked wide, tiny creep.
  (S, cam) => { const E = G(S, cam, { time: 'dusk', sun: [50, 11, 30], at: [34, -4], area: 70 }); const X = E.sphinx; const A = vest(S, 'flat', D0, DRY); E.key(D0[0] - 5, 5, D0[2] + 6, 1.4);
    return (t, d) => { E.update(t); X.pose({ nod: 36, lean: 8, eyeY: -0.7, brow: 0.9, mouth: 0.15 }); A.root.rotation.y = lerp(DRY, 300, sm(t, 0.15, 0.6)) * D; A.pose(ps(idle(t, 0.5), { rUp: 8, lUp: 8 }, t > 0.7 ? { turn: Math.sin((t - 0.7) * 11) * 14 * Math.exp(-(t - 0.7) * 2) } : {})); face(A, t, [[0, 'flat']]);
      C(cam, t / d, [-4, 2.4, 44], [-3, 2.6, 42], [34, 17, -6], [34, 17, -6], 20); }; },
  // 44 — "It's been three weeks. Nobody's solved my riddle."
  //   Blocking: golden hour. The Sphinx's plinth — and on it, Dennis, in a striped headcloth, sitting bolt upright with both arms out along the stone like paws. Below, a crowd of tourists squints up at him, waiting.
  //   (b) close-up: three weeks of this on his face. Camera: (a) low from the crowd, lens 22, crane; (b) lens 34.
  (S, cam) => { const E = G(S, cam, { at: [38, -4], sphinx: 'plinth', area: 60 }); const px = 40.6, pz = -10.3, A = dennis(S, 'bored', [px, 0, pz], GIZA38.sphinxRy, DENNIS_S); sitOn(A, 7.9);
    const Q = mob(S, spots(26, 7, { x0: 20, x1: 40, z0: -4, z1: 14, avoid: [[26, 10, 6], [28.5, 6, 4], [44, -6, 12]] }), 3); const Ts = [tour(S, 1, 'confused', [33, 0, -2.2], 130), tour(S, 2, 'thinking', [38.4, 0, 2.6], 165)]; E.key(36, 11, -2, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.56]); E.update(t); Q.update(t, stand([px, pz], { nod: -16 })); A.pose(ps(idle(t, 0.5), SIT, { rFwd: 86, lFwd: 86 }, hit([[d * 0.56 + 0.2, {}], [d * 0.56 + 0.5, { nod: 6, tilt: 5 }]], t))); face(A, t, [[0, 'bored'], [d * 0.56 + 0.4, 'eyeroll']]);
      Ts[0].pose(ps(idle(t, 1, 1), { rFwd: 124, rUp: -20, nod: -18, tilt: 8 }, { rFwd: Math.sin(t * 9) * 5 })); Ts[1].pose(ps(idle(t, 1, 2), { lFwd: 118, lUp: -22, nod: -18 }));
      if (k === 0) C(cam, q, [25.2, 4.6, 11.6], [25, 5.6, 11], [px - 1, 9.4, pz], [px - 1, 9.8, pz], 22); else faceCam(cam, q, [px, 7.9 - 1.5 + 4.64, pz], GIZA38.sphinxRy, { dist: 6.4, lens: 34, side: 0.8, up: -0.3 }); }; },
  // 45 — "Mostly because I don't have one."
  //   Blocking: the postcard beach. Behind the striped umbrella lies the Sphinx, sunglasses on, a mountain of sandstone on holiday; she raises one paw with an ice-cream cone the size of a lamp post, and smiles.
  //   A small girl on the sand waves up at her. Camera: low wide, lens 20, slow push.
  (S, cam) => { const E = beach38(S); cam.far = 1600; const X = sphinx38(S, { s: 1.15 }); X.root.position.set(-9, 0, -22); X.root.rotation.y = 22 * D; const ic = iceCream38(S); ic.g.scale.setScalar(5.5); const K = tour(S, 0, 'beam', [7.5, 0, 6], -150);
    return (t, d) => { E.update(t); const up = sm(t, 0.3, 1.3); X.pose({ glasses: 1, paw: 24 * up, mouth: 0.25 + 0.15 * up, brow: 0.6, nod: 8 * up, turn: 10 }); X.update(t); const p = X.pawTip(); ic.g.position.set(p.x, p.y + 2.2, p.z);
      K.pose(ps(idle(t, 1, 3), { rUp: 148 + Math.sin(t * 9) * 16, nod: -22 }));
      C(cam, t / d, [8, 2.6, 30], [7, 3.2, 26], [-4, 12, -14], [-4, 13, -14], 20); }; },
];
