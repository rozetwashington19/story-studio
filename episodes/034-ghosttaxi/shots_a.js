// Episode 034 (I Drive a Taxi for Ghosts) — lines 2–24: the rule, Gerald's knees, Pam and her cab, Mrs. Finch, the bakery, the boo, the skeleton band, the pond monster, the pink sky, the feet.
import * as THREE from 'three';
import { POSES, idle, walk, run, D, camPath as C, seg, hit, track, talk, lookAt, anticipate, pinky, std, add, hollow34, taxi34, card34, roll34, cup34, SPOT34, STREET34, POND34, GATE34, snoreZ } from '../../engine/kit.js';
import { pam, pamAlive, finch, stanley, nephew, gerald, spook, skel, ghost, ps, ramp, sm, lerp, headOf, hw, face, allow, hold, hn, sml, shake, arc, look, SIT, DRIVE, FLOAT, go, cab, L, CL, HP, HF, drive, V, instrument, pondy, clamp01 } from './common.js';

const B = STREET34, G = GATE34;
// a cab rolling along the open road: world centred at x0, the cab passes x0 at mid-shot (v studs/s)
const ride = (S, { time = 'night', x0 = 60, v = 22, clock = '5:40', ...o } = {}) => { const E = hollow34(S, { time, x0, clock: [5, +clock.split(':')[1]] }); const c = cab(S, { x: x0, clock, ...o }); return { E, ...c, step(t, d) { E.update(t); drive(c.T, t, x0 + v * (t - d / 2)); } }; };
// Pam at the wheel + Mrs. Finch behind her, default acting (override by posing afterwards)
const sitP = (P, t, extra = {}) => P.pose(ps(DRIVE(t), idle(t, 0.5, 1), extra));
const sitF = (F, t, extra = {}) => F.pose(ps(SIT, idle(t, 0.6, 3), { rFwd: 30, lFwd: 30, rUp: -8, lUp: -8 }, extra));
// the cold-open cemetery at sunrise with Gerald in his pyjamas
const geraldScene = (S, k0 = 1) => { const E = hollow34(S, { time: 'sunrise', spot: 'gate', clock: [6, 0] }); E.doorK = 0; const A = add(S, gerald('worried'), [303, 0, -19], 62); if (k0 < 1) ghost(A, k0); E.key(308, 5, -15, 0.7); return { E, A }; };
const band = (S, x, z0, n = 16) => { const kinds = ['drum', 'trumpet', 'trumpet', 'tuba']; const Bd = []; for (let i = 0; i < n; i++) { const c = i % 4, r = Math.floor(i / 4); const A = add(S, skel(i), [x + (c - 1.5) * 4.6, 0, z0 - r * 4.8], 0); A.kind = i === 5 ? 'tuba' : c === 0 ? 'drum' : 'trumpet'; instrument(A, A.kind); A.z0 = z0 - r * 4.8; Bd.push(A); } return Bd; };
const march = (A, t, ph = 0) => A.kind === 'drum' ? ps(walk(t + ph, 0.7, 26), { rFwd: 50 + Math.sin(t * 8) * 22, lFwd: 50 - Math.sin(t * 8) * 22, rUp: -10, lUp: -10 }) : A.kind === 'tuba' ? ps(walk(t + ph, 0.7, 26), { rFwd: 60, lFwd: 40, rUp: -16, lUp: -16, nod: -6 }) : ps(walk(t + ph, 0.7, 26), { rFwd: 96, lFwd: 86, rUp: -24, lUp: -24, nod: -4 });

export const SHOTS_A = [
  // 2 — "Every ghost has to be home by sunrise."
  //   Blocking: the cemetery before dawn. Six ghosts (knight, pirate, chef, cowgirl, wizard, a commuter) race in from the left and dive feet-first into their graves, one after another, as the east turns violet.
  //   Camera: low and wide inside the gate, drifting right with them (motion from frame 0); the dead tree and the far tower against the sky.
  (S, cam) => { const E = hollow34(S, { time: 'predawn', spot: 'gate', clock: [5, 58] }); const spots = [[306, -18], [313, -27], [300, -29], [321, -19], [293, -22], [317, -35]]; const Gs = spots.map(([x, z], i) => { const A = add(S, spook([0, 1, 2, 4, 5, 7][i], ['worried', 'gasp', 'nervous', 'scared', 'worried', 'gasp'][i]), [x - 12, 1, z - 12], 40); ghost(A, 0.5); return A; });
    E.key(304, 5, -12, 1.0, 0, 0xc8e8ff);
    return (t, d) => { const p = t / d; E.update(t); Gs.forEach((A, i) => { const [x, z] = spots[i]; const u = sm(t, -0.5 + i * 0.12, d * 0.62 + i * 0.12), dv = sm(t, d * 0.5 + i * 0.13, d * 0.9 + i * 0.13); A.root.position.set(lerp(x - 12, x, u), 1 + Math.sin(t * 5 + i) * 0.25 - dv * 6.5, lerp(z - 12, z, u)); A.root.rotation.y = lerp(40, 10, u) * D;
        A.pose(ps(FLOAT(t * 3, i), { lean: 16 * (1 - dv), rUp: 40 + dv * 100, lUp: 40 + dv * 100, nod: -10 })); });
      C(cam, p, [297.5, 1.9, -10.6], [299.5, 2.5, -11.2], [309, 4.6, -24], [311, 3.8, -25], 20); }; },
  // 3 — "Miss it, and you come back to life."
  //   Blocking: Gerald (pyjamas, nightcap) hovers by his grave as the first sunbeam hits: colour floods up him from the feet, he drops the last inch onto the grass (thud), stares at his solid hands.
  //   Camera: medium front 3/4 with the sun behind the lens, slow push; hands on the upper third.
  (S, cam) => { const { E, A } = geraldScene(S, 0.45);
    return (t, d) => { const p = t / d; E.update(t); const k = sm(t, 0.15, d * 0.6); ghost(A, lerp(0.45, 1, k), lerp(0.45, 1, sm(t, 0.05, d * 0.4)), 1 - k); A.root.position.y = lerp(0.9, 0, hn([[d * 0.45, 0], [d * 0.62, 1]], t));
      A.pose(ps(idle(t), k < 0.75 ? FLOAT(t) : {}, hit([[0, { rFwd: 20, lFwd: 20 }], [d * 0.6, { rFwd: 78, lFwd: 78, rUp: -14, lUp: -14, nod: 22 }]], t))); face(A, t, [[0, 'worried'], [d * 0.6, 'gasp']]);
      C(cam, p, [313.5, 3.6, -12.4], [312.4, 3.8, -13.1], [303.2, 3.3, -19], [303.2, 3.5, -19], 28); }; },
  // 4 — "Sounds nice. Ghosts hate it."
  //   Blocking: Gerald recoils from his own hands (appalled); behind him two ghosts pop up from behind their headstones, see him, gasp and duck again (staggered).
  //   Camera: closer, lens 34, a small pull-back as the ghosts rise.
  (S, cam) => { const { E, A } = geraldScene(S, 1); const G1 = add(S, spook(1, 'gasp'), [296.5, -4, -24.5], 70), G2 = add(S, spook(5, 'appalled'), [301, -4, -28.5], 60); ghost(G1, 0.5); ghost(G2, 0.5);
    return (t, d) => { const p = t / d; E.update(t); A.pose(ps(idle(t), anticipate(t, 0.3), hit([[0, { rFwd: 78, lFwd: 78, rUp: -14, lUp: -14, nod: 22 }], [0.5, { rFwd: 60, lFwd: 60, rUp: 40, lUp: 40, nod: -6, lean: -8 }]], t), { tilt: Math.sin(t * 22) * 2 * sm(t, 0.4, 0.8) })); face(A, t, [[0, 'gasp'], [0.45, 'appalled'], [d * 0.7, 'terror']]);
      G1.root.position.y = -4 + 4.2 * hn([[0.35, 0], [0.7, 1], [d - 0.5, 1], [d - 0.2, 0]], t); G2.root.position.y = -4 + 4.0 * hn([[0.6, 0], [0.95, 1], [d - 0.35, 1], [d - 0.05, 0]], t); G1.pose(ps(idle(t, 1, 2), { rFwd: 120, lFwd: 120, rUp: -10, lUp: -10 }, look(lookAt(G1, hw(A))))); G2.pose(ps(idle(t, 1, 4), { rUp: 60, lUp: 60 }, look(lookAt(G2, hw(A)))));
      C(cam, p, [312.0, 4.3, -13.2], [312.9, 4.4, -12.6], [302.2, 3.9, -20.4], [302, 3.9, -20.6], 30); }; },
  // 5 — "Knees. Taxes. Mondays."
  //   Blocking: three hard cuts on the three words. (a) low: he bends, grabs his knee, winces. (b) an envelope stamped TAXES drops out of the sky into his hands — appalled. (c) a MONDAY calendar page slaps down beside an alarm bell — he howls at the sky.
  //   Camera: a new angle and lens on each word (low wide → medium → close).
  (S, cam) => { const { E, A } = geraldScene(S, 1); const tax = card34([['TAXES', 70], ['53 YEARS OVERDUE', 26]], [2.2, 1.3], { bg: '#f4ecd8', fg: '#b8281e', border: '#b8281e' }); S.add(tax); tax.rotation.y = 62 * D; const mon = card34([['MONDAY', 78]], [3.6, 1.5], { bg: '#f4f0e6', fg: '#16141a', border: '#b8281e' }); S.add(mon); mon.rotation.y = 62 * D;
    return (t, d) => { const [k, q] = seg(t, d, [0.3, 0.63]); E.update(t); const t1 = t - d * 0.3, t2 = t - d * 0.63; tax.visible = k === 1; mon.visible = k === 2;
      if (k === 0) { A.pose(ps(idle(t), hit([[0, { lean: 0 }], [0.3, { lean: 34, rFwd: 40, lFwd: 20, rLeg: 28, nod: 10 }]], t))); face(A, t, [[0, 'gasp'], [0.25, 'wince']]); C(cam, q, [311.4, 1.3, -13.2], [310.6, 1.5, -13.8], [303.4, 2.9, -19], [303.4, 3.0, -19], 25); }
      else if (k === 1) { const f = hn([[0, 0], [0.32, 1]], t1, x => x * x); const h = pinky(A, 'R'); tax.position.set(303.9, lerp(9, 3.6, f), -18.5); void h; A.pose(ps(idle(t), { rFwd: 74, lFwd: 74, rUp: -14, lUp: -14, nod: 18, bob: f >= 1 ? -Math.exp(-(t1 - 0.32) * 9) * 0.12 : 0 })); face(A, t1, [[0, 'worried'], [0.34, 'appalled']]); C(cam, q, [312.2, 4.6, -14.0], [311.6, 4.6, -14.4], [303.4, 4.1, -19], [303.4, 4.1, -19], 32); }
      else { const f = hn([[0, 0], [0.28, 1]], t2); mon.position.set(305.6, lerp(10, 5.6, f), -21); mon.rotation.z = Math.sin(t2 * 9) * 0.12 * Math.exp(-t2 * 3); A.pose(ps(idle(t), hit([[0, { rUp: 20, lUp: 20 }], [0.35, { rUp: 140, lUp: 140, nod: -26, lean: -8 }]], t2), { tilt: Math.sin(t * 20) * 3 })); face(A, t2, [[0, 'appalled'], [0.3, 'sob']]); C(cam, q, [313.4, 3.0, -13.2], [314, 2.7, -12.8], [304.4, 4.8, -19.8], [304.4, 5.1, -20], 26); } }; },
  // 6 — "I'm Pam. I drive the only night taxi in Hollow Gate."
  //   Blocking: night on the crooked main street. (a) the yellow cab rolls in from the left and brakes at the TAXI stand under the glowing sign, nose dipping, BAKERY lit behind it. (b) Pam at the wheel tips her cap to us — deadpan → the smallest smile.
  //   Camera: (a) low wide tracking with the cab, lens 22; (b) front close-up through the open windscreen, lens 36.
  (S, cam) => { const E = hollow34(S, { time: 'night', spot: 'street' }); const { T, P } = cab(S, { x: -40, fin: false });
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const u = sm(t, 0, d * 0.46); const x = lerp(-50, -21, 1 - (1 - u) * (1 - u)); drive(T, t, x, 1 - u * 0.7); T.body.rotation.z = -hn([[d * 0.3, 0], [d * 0.42, 0.045], [d * 0.6, 0]], t);
      if (k === 0) { sitP(P, t); C(cam, q, [-30, 1.5, 15], [-22, 2.0, 13.5], [x + 4, 3.6, 0], [-19, 4.2, -1], 22); }
      else { const tc = t - d * 0.5; sitP(P, t, hit([[0.1, {}], [0.4, { lFwd: 56, lUp: -40, nod: 6 }], [0.95, {}]], tc)); face(P, tc, [[0, 'flat'], [0.9, 'smirk']]); CL(cam, T, q, [8.0, 4.7, -2.9], [7.3, 4.65, -2.7], [HP[0], HP[1] - 0.25, HP[2]], [HP[0], HP[1] - 0.25, HP[2]], 34); } }; },
  // 7 — "My passengers are all dead. And they're always late."
  //   Blocking: (a) three ghosts (knight, pirate with his hat flying, cowgirl) sprint-float down the middle of the road after the idling cab, waving. (b) Pam in the cab checks her wrist, rolls her eyes, drums the wheel.
  //   Camera: (a) from beside the cab's tail looking back at the runners, lens 24, pulling away with them; (b) 3/4 close-up, lens 34.
  (S, cam) => { const E = hollow34(S, { time: 'night', spot: 'street' }); const { T, P } = cab(S, { x: 14, fin: false }); const Gs = [0, 1, 4].map((gi, i) => { const A = add(S, spook(gi, ['yell', 'gasp', 'worried'][i]), [-30 - i * 6, 0.7, [-0.4, 3.6, -3.8][i]], 90); ghost(A, 0.5); return A; });
    return (t, d) => { const [k, q] = seg(t, d, [0.52]); E.update(t); drive(T, t, 14 + t * 1.5, 0.6);
      Gs.forEach((A, i) => { A.root.position.x = -28 - i * 6.5 + t * 9; A.root.position.y = 0.7 + Math.abs(Math.sin(t * 7 + i)) * 0.35; A.pose(ps(run(t + i * 0.3, 1.7, 44), { rUp: 130 + Math.sin(t * 13 + i) * 22, lean: 14 })); });
      if (k === 0) { sitP(P, t); C(cam, q, [5, 2.6, 5.5], [8, 2.9, 6.2], [-14, 3.8, 0], [-9, 3.8, 0], 24); }
      else { const tc = t - d * 0.52; P.pose(ps(SIT, idle(t, 0.5, 1), hit([[0, { rFwd: 62, lFwd: 62 }], [0.35, { rFwd: 62, lFwd: 96, lUp: -34, nod: 22, turn: 14 }], [1.1, { rFwd: 62 + Math.sin(t * 16) * 9, lFwd: 62, nod: 0 }]], tc))); face(P, tc, [[0, 'flat'], [0.5, 'unimpressed'], [1.1, 'eyeroll']]); CL(cam, T, q, [7.8, 4.7, -3.2], [7.2, 4.65, -2.8], [HP[0], HP[1] - 0.3, HP[2]], [HP[0], HP[1] - 0.3, HP[2]], 32); } }; },
  // 8 — "I haven't had a day off since ninety-eight."
  //   Blocking: driving. Pam straight ahead, both hands on the wheel, dead tired; a yawn she swallows; the ghost-lamps streak past and the dice swing.
  //   Camera: riding on the bonnet, front close-up, slow push, lens 38.
  (S, cam) => { const R = ride(S, { time: 'night', x0: 60, fin: false });
    return (t, d) => { const p = t / d; R.step(t, d); sitP(R.P, t, { nod: hn([[d * 0.45, 0], [d * 0.7, 8], [d * 0.95, 0]], t), tilt: 3 }); face(R.P, t, [[0, 'flat'], [d * 0.45, 'exhausted'], [d * 0.9, 'flat']]);
      CL(cam, R.T, p, [8.6, 4.6, -2.8], [7.4, 4.6, -2.3], [HP[0], HP[1] - 0.3, HP[2]], [HP[0], HP[1] - 0.3, HP[2]], 34); }; },
  // 9 — "Last night, my final fare was Mrs. Finch."
  //   Blocking: Mrs. Finch hovers a hand's width above the kerb by the bakery, see-through, handbag on her arm, and waves a dainty hand; the cab's headlights swing in from the far end of the street and it pulls up beside her.
  //   Camera: on the road ahead of the cab looking back down the street, Finch on the right third, the lights flaring toward us; slow rise.
  (S, cam) => { const E = hollow34(S, { time: 'night', spot: 'street' }); const { T, P } = cab(S, { x: -60, fin: false }); const F = add(S, finch('happy'), [-9, 0.5, -6.4], 100); ghost(F, 0.5); E.key(-2, 5, -3, 0.5, 0, 0xc8f0ff);
    return (t, d) => { const p = t / d; E.update(t); const u = sm(t, 0, d * 0.85); const x = lerp(-70, -15, 1 - (1 - u) * (1 - u)); drive(T, t, x, 1 - u * 0.6); sitP(P, t);
      F.root.position.y = 0.5 + Math.sin(t * 2.2) * 0.12; F.pose(ps(idle(t, 1, 2), FLOAT(t), { rUp: 118 + Math.sin(t * 9) * 14, rFwd: 10 }, look(lookAt(F, [x + 6, 4, 0])))); face(F, t, [[0, 'happy'], [d * 0.6, 'cheerful']]);
      C(cam, p, [6.5, 2.4, -1.2], [5.0, 3.2, -1.8], [-10, 3.7, -4.7], [-10.5, 3.9, -4.9], 24); }; },
  // 10 — "Died in nineteen seventy. Tips in buttons."
  //   Blocking: inside the moving cab. (a) Mrs. Finch leans forward from the back seat and tips three bright buttons out of her hand; they arc over the seat into a TIPS jar on the dash. (b) close on the jar: buttons plink in on top of a hundred others; Pam's eyes slide to it, unimpressed.
  //   Camera: (a) two-shot through the windscreen, lens 28; (b) tight on the jar with Pam soft behind it, lens 40.
  (S, cam) => { const R = ride(S, { time: 'night', x0: 60, v: 16 }); const { T, P, F } = R; const jar = new THREE.Group(); jar.position.set(2.95, 3.03, 0.62); T.body.add(jar); const gl = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.8, 16), std({ color: 0xcfe8f0, transparent: true, opacity: 0.35, roughness: 0.1 })); gl.position.y = 0.4; jar.add(gl); const lb = card34(['TIPS'], [0.5, 0.26], { bg: '#f4ecd8', fg: '#16141a' }); lb.position.set(-0.36, 0.42, 0); lb.rotation.y = -Math.PI / 2; jar.add(lb);
    const cols = [0xe84a5a, 0x3a8ae8, 0xf2c21e, 0x3aa86a, 0xf4f0e6, 0x8a5ad0]; for (let i = 0; i < 16; i++) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.04, 10), std({ color: cols[i % 6] })); b.position.set(Math.sin(i * 2.4) * 0.2, 0.06 + (i % 5) * 0.06, Math.cos(i * 2.4) * 0.2); b.rotation.set(i, i * 2, 0); jar.add(b); }
    const fly = [0, 1, 2].map(i => { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.05, 12), std({ color: cols[i] })); T.body.add(b); return b; });
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); R.step(t, d); sitP(P, t, { turn: -hn([[d * 0.5, 0], [d * 0.66, 30]], t), nod: hn([[d * 0.5, 0], [d * 0.66, 8]], t) }); face(P, t, [[0, 'flat'], [d * 0.62, 'unimpressed']]);
      sitF(F, t, ps(anticipate(t, 0.35), hit([[0.1, {}], [0.5, { rFwd: 60, rUp: 8, lean: 16, nod: -4 }]], t))); face(F, t, [[0, 'happy'], [0.5, 'cheerful']]);
      fly.forEach((b, i) => { const u = ramp(t, 0.55 + i * 0.22, 1.25 + i * 0.22); const a = arc([-1.2, 3.9, 1.0], [2.95, 3.75, 0.62], 1.3, u); b.position.set(...a); b.rotation.set(u * 9, u * 5, 0); b.visible = u > 0 && u < 1; });
      if (k === 0) CL(cam, T, q, [10.2, 4.7, 0.9], [9.6, 4.6, 0.7], [-0.6, 4.2, 0.1], [-0.6, 4.2, 0.1], 28); else CL(cam, T, q, [-0.6, 4.3, 1.9], [0.0, 4.2, 1.7], [2.95, 3.5, 0.5], [2.95, 3.5, 0.4], 40); }; },
  // 11 — "The cemetery, dear," she said. "No rush."
  //   Blocking: Mrs. Finch settles back, folds her hands over her handbag and says it to the ceiling, serene; Pam's eyes go to the mirror, one eyebrow up.
  //   Camera: from the front passenger seat on Finch (3/4, lens 34) with a slow push; the street lamps slide past behind her.
  (S, cam) => { const R = ride(S, { time: 'night', x0: 70, v: 15 }); const { T, P, F } = R;
    return (t, d) => { const p = t / d; R.step(t, d); sitP(P, t); sitF(F, t, ps(talk(t), { rFwd: 44, lFwd: 44, rUp: -22, lUp: -22, nod: -4, tilt: 4 })); face(F, t, [[0, 'happy'], [d * 0.55, 'smug']]);
      CL(cam, T, p, [2.6, 4.8, 0.5], [2.0, 4.7, 0.8], HF, HF, 32); }; },
  // 12 — "It was five forty. Sunrise was at six."
  //   Blocking: (a) insert from the back seat: the green dash clock reads 5:40, Pam's gloved hands on the wheel, the dark road and the first violet in the windscreen. (b) Pam does the sum — eyes to the clock, to the mirror, a worried swallow.
  //   Camera: (a) push in on the clock, lens 34; (b) front close-up, lens 38.
  (S, cam) => { const R = ride(S, { time: 'night', x0: 70, v: 15, clock: '5:40' }); const { T, P, F } = R; F.root.visible = false;
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); R.step(t, d); F.root.visible = false; sitP(P, t, k === 1 ? { turn: hn([[d * 0.5, -18], [d * 0.72, 10], [d * 0.9, 0]], t) } : {}); face(P, t, [[0, 'flat'], [d * 0.55, 'suspicious'], [d * 0.8, 'worried']]);
      if (k === 0) CL(cam, T, q, [-2.6, 5.25, 0.1], [-1.5, 5.1, 0.3], [2.75, 3.7, 0.9], [2.75, 3.7, 0.95], 26); else CL(cam, T, q, [7.8, 4.7, -2.6], [7.2, 4.65, -2.4], [HP[0], HP[1] - 0.25, HP[2]], [HP[0], HP[1] - 0.25, HP[2]], 34); }; },
  // 13 — Then she said, "Oh! Stop at the bakery."
  //   Blocking: (a) Finch jolts upright, delighted, and points out of her window (anticipate + point). (b) outside: the cab stamps on the brakes in front of the glowing BAKERY — nose down, tail up, a little skid.
  //   Camera: (a) close on Finch, lens 34; (b) low three-quarter front from the kerb, the bakery sign over the roof, lens 24.
  (S, cam) => { const E = hollow34(S, { time: 'night', spot: 'street' }); const { T, P, F } = cab(S, { x: -40 });
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.update(t); const u = sm(t, d * 0.5, d * 0.95); const x = lerp(-44 + t * 12, -11, u); drive(T, t, x, 1 - u * 0.8); T.body.rotation.z = -hn([[d * 0.55, 0], [d * 0.7, 0.07], [d * 0.98, 0]], t); sitP(P, t, { lean: hn([[d * 0.55, 0], [d * 0.7, 14], [d * 0.95, 0]], t) }); face(P, t, [[0, 'flat'], [d * 0.56, 'gasp']]);
      sitF(F, t, ps(talk(t), anticipate(t, 0.3), hit([[0.1, {}], [0.45, { lUp: 86, lFwd: 20, turn: 30, bob: 0.1 }]], t))); face(F, t, [[0, 'happy'], [0.25, 'gleeful']]);
      if (k === 0) CL(cam, T, q, [2.6, 4.8, 0.4], [2.1, 4.7, 0.7], HF, HF, 32); else C(cam, q, [2, 1.6, 9.5], [1.2, 2.1, 9], [x + 2, 3.6, -1], [-10, 4.4, -2], 24); }; },
  // 14 — "Ghosts can't eat. She sniffed one cinnamon roll for four minutes."
  //   Blocking: (a) Mrs. Finch floats at the bakery's window shelf, bent over one cinnamon roll, eyes shut, breathing it in; a ribbon of steam curls from the roll into her nose; she rises an inch with every sniff. (b) through the cab: Pam, chin on her fist, drums the wheel, looks at Finch, looks at us.
  //   Camera: (a) warm medium close on Finch and the roll in the window light, lens 34, slow push; (b) from the near kerb through the cab's open windows, Pam sharp, Finch small in the bakery glow behind, lens 30.
  (S, cam) => { const E = hollow34(S, { time: 'night', spot: 'street' }); const { T, P } = cab(S, { x: -4, fin: false }); const [rx, ry, rz] = B.rolls; const F = add(S, finch('beam'), [rx + 2.3, 0.5, rz + 0.5], -78); ghost(F, 0.55);
    const st = [...Array(7)].map((_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), new THREE.MeshBasicMaterial({ color: 0xfff0d8, transparent: true, opacity: 0.5, depthWrite: false })); S.add(m); return m; });
    return (t, d) => { const [k, q] = seg(t, d, [0.56]); E.update(t); T.update(t, 0.5); const sn = Math.max(0, Math.sin(t * 4.2)); F.root.position.y = 0.5 + sn * 0.22; F.pose(ps(idle(t, 0.6, 2), FLOAT(t), { lean: 26 + sn * 5, nod: 14 - sn * 8, rFwd: 20, lFwd: 20, rUp: -14, lUp: -14 })); face(F, t, [[0, 'beam'], [d * 0.4, 'love']]);
      const h = hw(F, -0.4); st.forEach((m, i) => { const u = (t * 0.7 + i / 7) % 1; m.position.set(lerp(rx, h[0] - 0.5, u), lerp(ry + 0.4, h[1], u) + Math.sin(u * Math.PI) * 0.7, lerp(rz, h[2], u) + Math.sin(u * 9 + i) * 0.1); m.material.opacity = Math.sin(u * Math.PI) * 0.55; m.scale.setScalar(0.7 + u); });
      P.pose(ps(SIT, idle(t, 0.5, 1), { rFwd: 62 + Math.max(0, Math.sin(t * 15)) * 12, lFwd: 118, lUp: -26, nod: 6, tilt: -8, turn: hn([[d * 0.6, 50], [d * 0.84, -30]], t, x => x * x * (3 - 2 * x)) })); face(P, t, [[0, 'unimpressed'], [d * 0.84, 'flat']]);
      if (k === 0) C(cam, q, [rx - 4.4, 4.2, rz + 5.2], [rx - 3.8, 4.2, rz + 4.6], [rx + 1.3, 3.9, rz + 0.4], [rx + 1.3, 4.0, rz + 0.4], 32); else C(cam, q, [4.9, 4.6, 3.3], [4.3, 4.6, 3.0], [-3.55, 4.4, -1.25], [-3.55, 4.4, -1.25], 32); }; },
  // 15 — "Now my nephew's house. I owe him a boo."
  //   Blocking: back in the cab. Finch leans between the seats, finger up like a schoolteacher, wicked grin; Pam turns to stare at her, appalled, then at the clock.
  //   Camera: two-shot through the windscreen, drifting right to favour Finch, lens 30.
  (S, cam) => { const R = ride(S, { time: 'night', x0: 30, v: 12, clock: '5:44' }); const { T, P, F } = R; F.root.position.x += 0.9;
    return (t, d) => { const p = t / d; R.step(t, d); sitP(P, t, { turn: hn([[0.3, 0], [0.7, -46], [d * 0.7, -46], [d * 0.9, 20]], t), nod: 4 }); face(P, t, [[0, 'flat'], [0.6, 'appalled'], [d * 0.8, 'worried']]);
      sitF(F, t, ps(talk(t), hit([[0.1, {}], [0.45, { rFwd: 96, rUp: -6, lean: 20, nod: -8 }]], t), { rFwd: Math.sin(t * 9) * 5 })); face(F, t, [[0, 'happy'], [0.4, 'mischief']]);
      CL(cam, T, p, [9.8, 4.6, 0.2], [9.2, 4.6, 1.3], [-0.9, 4.25, 0.3], [-1.1, 4.25, 0.5], 30); }; },
  // 16 — "She said boo. He slept right through it."
  //   Blocking: the nephew's porch. Big Finch Jr. asleep in the rocking chair, rocking, Z's rising. Mrs. Finch shoots up through the porch boards beside him, arms high, mouth wide — BOO. He rocks on. She deflates, hands on hips, and glares at him.
  //   Camera: medium from the street, lens 28, small jolt on the boo then a slow push on her face falling.
  (S, cam) => { const E = hollow34(S, { time: 'night', spot: 'street' }); const [cx, cz] = B.rocker; const N = add(S, nephew('sleeping'), [cx, B.porchY, cz + 0.1], 0); const F = add(S, finch('yell'), [cx - 5.2, -5, cz + 0.9], 62); ghost(F, 0.55); const Z = snoreZ(S); E.key(cx - 2, 5, cz + 7, 0.5);
    const boo = card34([['BOO!', 150]], [3.4, 1.7], { bg: 'rgba(0,0,0,0)', fg: '#c8fff0', glow: 1.4 }); boo.material.transparent = true; boo.material.alphaTest = 0.3; S.add(boo); boo.position.set(cx - 3.4, 7.7, cz + 1); boo.visible = false;
    return (t, d) => { const p = t / d; E.update(t); const rk = Math.sin(t * 2.1) * 0.09; E.rocker.rotation.x = rk; N.root.rotation.x = rk; N.pose(ps(SIT, { rFwd: 30, lFwd: 30, rUp: -20, lUp: -20, nod: 22 + Math.sin(t * 2.1) * 4, tilt: 8, bob: Math.sin(t * 2.1) * 0.03 })); Z.update(t, [cx + 0.9, B.porchY + 5.4, cz + 0.6], 1.3);
      const up = hn([[0.25, 0], [0.5, 1]], t); F.root.position.y = -5 + up * 5.9 + Math.sin(t * 3) * 0.08; const fall = sm(t, d * 0.55, d * 0.75); F.pose(ps(idle(t, 1, 2), FLOAT(t), { rUp: lerp(150, 30, fall), lUp: lerp(150, 30, fall), rFwd: fall * 10, lean: lerp(14, 0, fall), nod: fall * 8 }, fall > 0.9 ? POSES.hips : {})); face(F, t, [[0, 'yell'], [d * 0.6, 'stunned'], [d * 0.8, 'grumpy']]);
      boo.visible = t > 0.42 && t < d * 0.55; boo.scale.setScalar(hn([[0.42, 0.3], [0.62, 1]], t)); boo.rotation.z = Math.sin(t * 30) * 0.04;
      C(cam, p, [cx - 4.6, 4.4, cz + 16], [cx - 4.2, 4.5, cz + 14.2], [cx - 3.0, 4.6, cz], [cx - 3.2, 4.8, cz], 26); shake(cam, t, 0.45, 0.8); }; },
  // 17 — "Five fifty. I drove like the meter was on fire."
  //   Blocking: (a) insert: the dash clock snaps to 5:50, the red meter beside it bursts into little flames, Pam's hands wrench the wheel. (b) scale shot: the tiny yellow cab tears along the empty road under a huge violet sky, dead trees whipping past, headlights raking the graves.
  //   Camera: (a) from the back seat, lens 30; (b) far, low and wide (lens 20, horizon low), tracking slower than the cab so it crosses the frame.
  (S, cam) => { const R = ride(S, { time: 'predawn', x0: 80, v: 34, clock: '5:50', fin: false }); const { T, P } = R;
    return (t, d) => { const [k, q] = seg(t, d, [0.42]); R.step(t, d); T.flame(sm(t, 0.25, 0.6), t); sitP(P, t, { rFwd: 62 + Math.sin(t * 9) * 16, lFwd: 62 - Math.sin(t * 9) * 16, lean: 10 }); face(P, t, [[0, 'determined']]);
      if (k === 0) CL(cam, T, q, [-2.6, 5.25, 0.1], [-1.5, 5.1, 0.3], [2.75, 3.7, 0.8], [2.75, 3.7, 0.85], 26); else { const x = T.g.position.x; C(cam, q, [x + 12, 1.3, 40], [x + 3, 1.5, 38], [x + 4, 7.5, 0], [x + 1, 7.5, 0], 20); } }; },
  // 18 — "Then a skeleton marching band crossed the road. Slowly."
  //   Blocking: the cab skids to a stop (left). Sixteen skeletons in red shakos — drums, trumpets, one tuba — march across the road in four files, toward us, in perfect slow step.
  //   Camera: (a) high wide over the cab's roof, the whole band crossing (crowd scale shot), lens 22; (b) low in front of the front rank, bony feet and grins filling the frame, lens 28, tilting up.
  (S, cam) => { const E = hollow34(S, { time: 'predawn', x0: 104, clock: [5, 51] }); const { T, P } = cab(S, { x: 60, clock: '5:51', fin: false }); const Bd = band(S, 106, 2); E.key(106, 6, 14, 0.8, 0, 0xd8e0ff);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const u = sm(t, 0, d * 0.4); const x = lerp(62, 86, 1 - (1 - u) * (1 - u)); drive(T, t, x, 1 - u * 0.8); T.body.rotation.z = -hn([[0, 0.06], [d * 0.45, 0]], t); sitP(P, t, { lean: 8 * (1 - u) }); face(P, t, [[0, 'gasp'], [d * 0.45, 'stunned']]);
      Bd.forEach((A, i) => { A.root.position.z = A.z0 + t * 1.5; A.pose(march(A, t, (i % 2) * 0.0)); });
      if (k === 0) C(cam, q, [88, 10.5, 22], [90, 9.6, 20], [103, 2.5, 0], [104, 2.5, 0.5], 22); else C(cam, q, [106.5, 1.3, 16], [106.2, 1.6, 15.2], [106, 3.2, 5], [106, 3.8, 5.5], 24); }; },
  // 19 — "I honked. They waved."
  //   Blocking: (a) Pam leans on the horn with both hands, furious. (b) every skull in the band turns to the cab at once and waves a cheerful bony hand; nobody speeds up.
  //   Camera: (a) front close-up, lens 36, a jolt on the honk; (b) along the front rank from the cab's side, lens 26.
  (S, cam) => { const E = hollow34(S, { time: 'predawn', x0: 104, clock: [5, 52] }); const { T, P } = cab(S, { x: 86, clock: '5:52', fin: false }); const Bd = band(S, 106, 10.5); E.key(100, 6, 14, 0.8, 0, 0xd8e0ff);
    return (t, d) => { const [k, q] = seg(t, d, [0.42]); E.update(t); T.update(t, 0.5); P.pose(ps(SIT, idle(t, 0.5, 1), anticipate(t, 0.2), hit([[0.05, { rFwd: 62, lFwd: 62 }], [0.25, { rFwd: 84, lFwd: 84, rUp: -18, lUp: -18, lean: 16 }]], t))); face(P, t, [[0, 'stern'], [0.2, 'furious']]);
      Bd.forEach((A, i) => { A.root.position.z = A.z0 + t * 1.5; const w = sm(t, d * 0.45 + (i % 4) * 0.05, d * 0.62 + (i % 4) * 0.05); const mp = march(A, t); mp.rFwd = lerp(mp.rFwd || 0, 152 + Math.sin(t * 12 + i) * 14, w); mp.rUp = lerp(mp.rUp || 0, 6, w); mp.turn = (mp.turn || 0) - 62 * w; A.pose(mp); });
      if (k === 0) { CL(cam, T, q, [7.6, 4.6, -1.8], [7.2, 4.6, -1.7], [HP[0], HP[1] - 0.3, HP[2]], [HP[0], HP[1] - 0.3, HP[2]], 34); shake(cam, t, 0.25, 0.6); } else C(cam, q, [90, 7.5, 19.5], [91, 7.0, 18.8], [106, 3.6, 11], [106, 3.6, 11.6], 26); }; },
  // 20 — "The tuba stopped to tie his shoe. Skeletons don't wear shoes."
  //   Blocking: (a) the band has gone; the tuba player alone in the headlights, bent double in the middle of the road, tying. (b) low close: two bare bone feet and two hands carefully knotting nothing. (c) Pam's forehead hits the wheel (thunk) — the horn gives one sad beep.
  //   Camera: (a) side-on wide with the cab's bumper at the left edge, lens 26; (b) ground level, lens 36; (c) front close-up, lens 36.
  (S, cam) => { const E = hollow34(S, { time: 'predawn', x0: 104, clock: [5, 53] }); const { T, P } = cab(S, { x: 86, clock: '5:53', fin: false }); const A = add(S, skel(5), [99, 0, 0.6], -70); instrument(A, 'tuba'); E.key(100, 4, 9, 0.9, 0, 0xfff0d8);
    return (t, d) => { const [k, q] = seg(t, d, [0.36, 0.68]); E.update(t); T.update(t, 0.5); const ty = Math.sin(t * 10) * 6; A.pose(ps(idle(t, 0.5, 2), { lean: 62, nod: 20, rFwd: 34 + ty, lFwd: 34 - ty, rUp: -12, lUp: -12, rLeg: 24 }));
      const th = hn([[d * 0.72, 0], [d * 0.8, 1]], t, x => x * x); P.pose(ps(SIT, idle(t, 0.5, 1), { rFwd: 62, lFwd: 62, lean: th * 20, nod: th * 34 })); face(P, t, [[0, 'unimpressed'], [d * 0.7, 'exhausted']]);
      if (k === 0) C(cam, q, [96, 3.0, 15.5], [96.8, 3.0, 14.4], [97, 3.0, 0.4], [97.4, 3.0, 0.4], 26); else if (k === 1) C(cam, q, [101.6, 0.7, 5.2], [101.2, 0.8, 4.6], [99.6, 1.1, 0.8], [99.6, 1.3, 0.8], 36); else CL(cam, T, q, [8.0, 3.9, -1.6], [7.5, 3.8, -1.5], [HP[0] + 0.9, 4.0, HP[2]], [HP[0] + 0.9, 3.9, HP[2]], 34); }; },
  // 21 — "Now the pond," she said. "My monster gets lonely."
  //   Blocking: (a) Finch, bright as a button, taps Pam's seat and points ahead-right. (b) Pam: a slow turn of the whole head toward her — stunned — then back to the road, jaw set.
  //   Camera: (a) close on Finch, lens 34; (b) front close-up on Pam, lens 38.
  (S, cam) => { const R = ride(S, { time: 'predawn', x0: 126, v: 18, clock: '5:53' }); const { T, P, F } = R;
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); R.step(t, d); sitF(F, t, ps(talk(t), hit([[0.1, {}], [0.5, { rFwd: 86, rUp: 20, lean: 10 }]], t))); face(F, t, [[0, 'cheerful'], [d * 0.3, 'happy']]);
      sitP(P, t, { turn: sml([[d * 0.55, 0], [d * 0.75, -58], [d * 0.9, -58], [d, 0]], t) }); face(P, t, [[0, 'flat'], [d * 0.6, 'stunned'], [d * 0.92, 'stern']]);
      if (k === 0) CL(cam, T, q, [2.6, 4.8, 0.4], [2.1, 4.7, 0.7], HF, HF, 32); else CL(cam, T, q, [8.0, 4.7, -2.0], [7.2, 4.65, -1.8], [HP[0], HP[1] - 0.25, HP[2]], [HP[0], HP[1] - 0.25, HP[2]], 34); }; },
  // 22 — "It ate my hubcap. She called that a hug."
  //   Blocking: the pond. (a) scale shot from the road: the parked cab small at the bottom, and behind it something the size of a church rises out of the black water — one eye, tentacles, dripping. Finch on the dock waves up at it like a grandmother at a school gate. The near front hubcap pops off, sails up, and the monster swallows it.
  //   (b) Finch beams and blows it a kiss; Pam in the cab slides down in her seat, terror.
  //   Camera: (a) ground level, lens 19, tilting up with the monster and rumbling; (b) medium on Finch with the monster's belly filling the background, then Pam through the cab window.
  (S, cam) => { const E = hollow34(S, { time: 'predawn', spot: 'pond', clock: [5, 54] }); const { T, P } = cab(S, { x: 162, clock: '5:54', fin: false }); const [px, pz] = POND34.c; const Mo = pondy(S); Mo.root.position.set(px + 1, -19, pz + 3); const [dx, dz] = POND34.dock; const F = add(S, finch('beam'), [dx, 1.15, dz - 4.2], 172); ghost(F, 0.55); E.key(dx + 2, 5, dz + 2, 0.8, 0, 0xd8f0ff); const hub = T.hub; S.attach(hub); const h0 = hub.position.clone();
    return (t, d) => { const [k, q] = seg(t, d, [0.6]); E.update(t); T.update(t, 0.4); const up = sm(t, -0.6, d * 0.42); Mo.root.position.y = lerp(-19, -4.5, up) + Math.sin(t * 1.6) * 0.3; Mo.animate(t, t > d * 0.55 ? 'wave' : 'idle'); Mo.look(V(162, 3, 0));
      const u = ramp(t, d * 0.2, d * 0.52); const a = arc([h0.x, h0.y, h0.z], [px + 1, 9.5, pz + 9], 7, u); hub.position.set(...a); hub.rotation.set(u * 14, u * 9, 0); hub.visible = u < 1;
      F.root.position.y = 1.15 + Math.sin(t * 2.4) * 0.1; F.pose(ps(idle(t, 1, 2), FLOAT(t), { rUp: 136 + Math.sin(t * 10) * 16, nod: -24 }, t > d * 0.62 ? { lFwd: 118, lUp: -10 } : {})); face(F, t, [[0, 'beam'], [d * 0.62, 'love']]);
      P.pose(ps(SIT, idle(t, 0.5, 1), { rFwd: 62, lFwd: 62, bob: -sm(t, d * 0.55, d * 0.8) * 0.5, nod: -8, turn: -50, tilt: Math.sin(t * 26) * 2 })); face(P, t, [[0, 'gasp'], [d * 0.4, 'terror']]);
      if (k === 0) { C(cam, q, [151, 1.0, 14], [151.5, 1.2, 13], [152.5, 5, -6], [152, 9.5, -12], 19); cam.position.y += Math.sin(t * 38) * 0.03 * (1 - up); } else C(cam, q, [dx + 3.6, 2.6, dz + 3.6], [dx + 3.2, 2.9, dz + 3.0], [px - 2.5, 7.5, pz + 8], [px - 2.5, 8.5, pz + 8], 21); }; },
  // 23 — "Five fifty-five. The sky was turning pink."
  //   Blocking: (a) insert from the back seat: the clock flips to 5:55 and beyond the bonnet the whole horizon has gone rose. (b) from behind and above: the cab charging down the road straight at the pink east, long violet shadows, the crooked tower black against it.
  //   Camera: (a) lens 30, slight push; (b) high chase shot rising, lens 22 — sky fills two thirds.
  (S, cam) => { const R = ride(S, { time: 'pink', x0: 235, v: 34, clock: '5:55', fin: false }); const { T, P } = R;
    return (t, d) => { const [k, q] = seg(t, d, [0.45]); R.step(t, d); sitP(P, t, { lean: 8 }); face(P, t, [[0, 'worried']]);
      if (k === 0) CL(cam, T, q, [-2.6, 5.25, 0.1], [-1.5, 5.1, 0.3], [2.75, 3.7, 0.9], [2.75, 3.7, 0.95], 26); else CL(cam, T, q, [-13, 5.5, 1.5], [-17, 8.5, 2.5], [8, 5.5, 0], [10, 7, 0], 22); }; },
  // 24 — "And in my mirror, Mrs. Finch's feet were coming back."
  //   Blocking: (a) Pam's eyes flick up to the mirror: suspicious → gasp. (b) the back seat: Mrs. Finch's ghost-blue shoes and trouser legs fill with colour from the toes up — solid plum, solid shadow — while the rest of her is still glass. She wiggles her feet, delighted.
  //   Camera: (a) front close-up, lens 40; (b) from the front passenger seat looking down at her legs, tilting up to her smile, lens 30.
  (S, cam) => { const R = ride(S, { time: 'pink', x0: 255, v: 30, clock: '5:55', fk: 0.5 }); const { T, P, F } = R;
    return (t, d) => { const [k, q] = seg(t, d, [0.36]); R.step(t, d); T.frontSeat.forEach(m => { m.visible = k === 0; }); sitP(P, t, { nod: -hn([[0.2, 0], [0.45, 9]], t), turn: hn([[0.2, 0], [0.45, 12]], t) }); face(P, t, [[0, 'flat'], [0.35, 'suspicious'], [d * 0.3, 'gasp']]);
      const lk = sm(t, d * 0.36, d * 0.8); ghost(F, 0.5, lerp(0.4, 1, lk), 1); const wg = Math.sin(t * 11) * 9 * sm(t, d * 0.7, d * 0.85); F.pose(ps(idle(t, 0.6, 3), { rLeg: 90 + wg, lLeg: 90 - wg, rFwd: 30, lFwd: 30, rUp: -8, lUp: -8, nod: 22 })); face(F, t, [[0, 'happy'], [d * 0.7, 'gleeful']]);
      if (k === 0) CL(cam, T, q, [7.8, 4.7, -2.5], [7.2, 4.65, -2.3], [HP[0], HP[1] - 0.2, HP[2]], [HP[0], HP[1] - 0.2, HP[2]], 36); else CL(cam, T, q, [1.5, 5.2, 1.7], [1.3, 5.2, 1.6], [-1.8, 2.1, 1.25], [-2.7, 3.6, 1.25], 26); }; },
];
