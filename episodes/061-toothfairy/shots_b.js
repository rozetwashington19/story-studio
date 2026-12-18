// Episode 061 — I'm the Tooth Fairy for Giants — lines 32–61: the fridge, the eye, the gold teeth, the sunrise, the chocolate.
import * as THREE from 'three';
import { idle, walk, D, seg, hit, talk, lookAt, anticipate, coin61, fridge61, tooth61, piano61, tub61, snowman61, cake61, rope61, zzz61, label57, puff58, flash58 } from '../../engine/kit.js';
import { RM, VL, midge, floss, humph, HP, mouthOf, fly, FLY, mk, towns, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hw, hn, sml, shake, look, face, hand, hold, allow, sparks, puff, trail, R61, V61 } from './common.js';
import { C, lieFridge, bed } from './shots_a.js';

const MP = [-32.4, 0, 5.4], MR = 80;            // Midge's mark beside the standing fridge, facing the giant
const HT = { turn: -52, nod: 4 };                // Humphrey's head rolled toward her
const standFridge = (S, open = 1) => { const f = fridge61(); f.rotation.order = 'YXZ'; f.rotation.set(0, Math.PI / 2, 0); f.position.set(-32.5, 3.32, 0.5); f.userData.open(open); S.add(f); return f; };
// the pink-dawn bedroom with the fridge standing open and Midge on her mark
const dawn = (S, cam, mf = 'flat', hf = 'oneeye', o = {}) => { const B = bed(S, cam, { time: 'pink', clock: [5, 57], ...o }, hf); B.E.flap(8); B.f = standFridge(S); B.A = midge(S, mf, MP, MR); B.A.flap(0, 0.1); B.E.key(-24, 7, 12, o.time === 'sunrise' ? 1.6 : 3.6, 0, 0xffe2d8, 44); return B; };
const hcam = (cam, p, H, lens = 32, o = [0, 0, 0]) => { const m = mouthOf(H, 9, 1.5); C(cam, p, [-29 + o[0], 21 + o[1], 13 + o[2]], [-27 + o[0], 20 + o[1], 11.5 + o[2]], [m.x + 1.5, m.y, m.z], [m.x + 1.5, m.y, m.z], lens); };
const book = (S) => { const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.22, 1.1), new THREE.MeshStandardMaterial({ color: 0xe8508a, roughness: 0.6 })); const pg = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.12, 1.0), new THREE.MeshStandardMaterial({ color: 0xfbf6e8, emissive: 0x555555 })); pg.position.y = 0.16; g.add(c, pg); S.add(g); return g; };

// 36 — That's when he opened one eye.   (also the HOOK, played with d = 2.9 from t = 0.3)
//   Blocking: (a) his sleeping face, turned toward her on the pillow, the fridge light spilling over the sheet — one eye snaps open and swivels down. (b) Midge, caught, still holding the fridge door.
//   Camera: (a) 3/4 on the giant face, push (lens 32); (b) close on Midge, the pink window behind (lens 34).
export const EYE = (S, cam) => { const { E, H, A, f } = dawn(S, cam, 'flat', 'sleeping'); const sp = sparks(S, 0xffffff, 16);
  return (t, d) => { E.update(t); const TE = d * 0.4, CUT = d * 0.62; H.pose(HP(t, { ...HT, tilt: t > TE ? Math.sin((t - TE) * 30) * 2 * Math.exp(-(t - TE) * 6) : 0 })); face(H, t, [[0, 'sleeping'], [TE, 'oneeye']]);
    place(A, -31.6, 0, 4.6, MR); A.pose(ps(idle(t), { lFwd: 70, lUp: 50, turn: -10 }, t > TE + 0.15 ? { nod: -18, lean: -8, rUp: 30 } : { nod: 10, turn: -60 })); face(A, t, [[0, 'flat'], [TE + 0.15, 'terror']]); f.userData.open(1);
    if (t < CUT) { hcam(cam, t / CUT, H, 32); shake(cam, t, TE, 0.6, 0.3); } else faceCam(cam, (t - CUT) / Math.max(0.4, d - CUT), hd(A), MR, { dist: 7.6, lens: 34, side: 1.0, up: 0.3, push: 1.2 }); }; };

export const SHOTS_B = [
  // 32 — I opened it. A little light came on.
  //   Blocking: Midge lifts the door like the lid of a chest. Warm light pours up over her face and wings.
  //   Camera: 3/4 from the giant's side, low, the pink window behind her (lens 30).
  (S, cam) => { const { E, H, snore } = bed(S, cam, { time: 'pink', clock: [5, 56] }); const f = lieFridge(S, -31, -1); E.flap(8); const A = midge(S, 'eyebrow', [-36.6, 0, -1], 90);
    return (t, d) => { E.update(t); H.pose(HP(t)); snore(t, 0.4); const k = hn([[d * 0.25, 0], [d * 0.62, 1]], t); f.userData.open(k * 0.9); A.flap(t, 0.1); A.pose(ps(idle(t), { lean: 16 - 14 * k, lFwd: 50 + 40 * k, lUp: 20 * k, rFwd: 30, turn: 20, nod: 16 })); face(A, t, [[0, 'eyebrow'], [d * 0.5, 'bugeyes']]); E.key(-26, 6, 10, 3, 0, 0xffe2d8, 44);
      C(cam, t / d, [-24, 2.4, 8], [-25.4, 2.6, 7], [-35, 4.0, -1], [-35.2, 4.2, -1], 30); }; },
  // 33 — Butter. Eggs. Half a lemon pie.
  //   Blocking: straight down into it: a shelf with a block of butter, a shelf of eggs, half a lemon pie. Midge's lit face hangs over the top edge, reading them like a menu.
  //   Camera: from above, tilting down the shelves in three steps (lens 30).
  (S, cam) => { const { E, H } = bed(S, cam, { time: 'pink', clock: [5, 56] }); const f = lieFridge(S, -31, -1); f.userData.open(0.9); E.flap(8); const A = midge(S, 'bugeyes', [-36.9, 0, -1], 90);
    return (t, d) => { E.update(t); H.pose(HP(t)); A.flap(t, 0.1); A.pose(ps(idle(t), { lean: 30, nod: 30, rFwd: 40, lFwd: 40 })); face(A, t, [[0, 'bugeyes'], [d * 0.4, 'confused'], [d * 0.75, 'flat']]); const [k, p] = seg(t, d, [0.3, 0.62]); const x = [-32.6, -30.6, -28.9][k];
      C(cam, p, [x + 7.2, 9.6, -1], [x + 6.2, 8.6, -1], [x - 0.4, 1.6, -1], [x + 0.1, 1.6, -1], 30); }; },
  // 34 — It wasn't a tooth. It was a refrigerator.
  //   Blocking: (a) she heaves it upright; the door swings open, the light blinks. (b) wide: a fridge, standing on a giant's bed, glowing. Midge beside it, arms hanging. Behind them the quilt goes up and down.
  //   Camera: (a) low 3/4 (lens 28); (b) wide, pulling back (lens 22).
  (S, cam) => { const { E, H, snore } = bed(S, cam, { time: 'pink', clock: [5, 57] }); const f = lieFridge(S, -31, -1); E.flap(8); const A = midge(S, 'furious', [-36.4, 0, -0.4], 90); const pf = puff(S, 12, 0xf4f0e6);
    return (t, d) => { E.update(t); H.pose(HP(t, { turn: -52 * sm(t, d * 0.5, d * 0.8) })); snore(t, 0.4); const [k, p] = seg(t, d, [0.46]); const T1 = d * 0.36; const up = hn([[0.1, 0], [T1, 1]], t); f.rotation.set(-Math.PI / 2 * (1 - up), Math.PI / 2, 0); f.position.set(lerp(-31, -32.5, up), lerp(1.52, 3.32, up) + Math.sin(up * Math.PI) * 0.8, lerp(-1, 0.5, up)); f.userData.open(0.9 - 0.5 * Math.sin(clamp01(up) * Math.PI) + 0.1 * up); pf(t, [-32, 0.4, 1], T1, 4, 0.7); A.flap(t, k ? 0.05 : 0.6);
      if (k === 0) { A.pose(ps(idle(t), { lean: 24 - 20 * up, rFwd: 60 + 50 * up, lFwd: 60 + 50 * up, turn: 30 })); face(A, t, [[0, 'furious']]); C(cam, p, [-24, 3.2, 10.5], [-24.6, 3.6, 9.4], [-33, 3.4, 0], [-33, 4.2, 0], 28); }
      else { place(A, ...MP, 20); A.pose(ps(idle(t), { rUp: 4, lUp: 4, nod: 4 })); face(A, t, [[0, 'flat'], [d * 0.8, 'unimpressed']]); C(cam, p, [-21.5, 4.4, 15.5], [-20, 5.2, 18.5], [-31, 4.2, 2], [-30, 4.4, 2], 22); } E.key(-24, 7, 14, 3.6, 0, 0xffe2d8, 44); }; },
  // 35 — He had painted it white.
  //   Blocking: the nightstand: a giant tin of WHITE PAINT, the lid off, a brush still wet, by the candle.
  //   Camera: insert, a short slide past the candle (lens 36).
  (S, cam) => { const { E, H } = bed(S, cam, { time: 'pink', clock: [5, 57] }, 'sleeping'); standFridge(S);
    return (t, d) => { E.update(t); H.pose(HP(t, { turn: -52 })); C(cam, t / d, [-30, 11, 6], [-33, 10, 3], [-43, 6.4, -11], [-43.5, 6.4, -11], 36); }; },
  // 36 — That's when he opened one eye.
  EYE,
  // 37 — "Is the coin under the pillow?"
  //   Blocking: the giant face, one eye open, the other still pretending. He talks out of the side of his mouth.
  //   Camera: 3/4 close, slow push (lens 34).
  (S, cam) => { const { E, H, A } = dawn(S, cam, 'terror', 'oneeyetalk');
    return (t, d) => { E.update(t); H.pose(ps(HP(t, HT), talk(t, 0.5))); face(H, t, [[0, 'oneeyetalk'], [d * 0.9, 'oneeye']]); A.pose(idle(t)); hcam(cam, t / d, H, 34); }; },
  // 38 — "This is a fridge!"
  //   Blocking: Midge, both arms flung at it.
  //   Camera: front 3/4 close, the fridge glowing behind her shoulder (lens 34).
  (S, cam) => { const { E, H, A } = dawn(S, cam, 'scold');
    return (t, d) => { E.update(t); H.pose(HP(t, HT)); A.pose(ps(idle(t), hit([[0, { lUp: 20 }], [0.25, { lUp: 86, lFwd: -10, rUp: 40, lean: 8 }]], t), talk(t, 1.2), { nod: -14 })); face(A, t, [[0, 'scold'], [d * 0.7, 'furious']]); faceCam(cam, t / d, hd(A), MR, { dist: 7.4, lens: 34, side: 1.3, up: 0.4 }); }; },
  // 39 — "It's white. It was under a pillow. Read the rules."
  //   Blocking: (a) two-shot across the sheet: tiny Midge and the fridge on the left, his enormous face on the right, perfectly calm. (b) Midge: mouth open, nothing comes out; her eyes go to the fridge, then back.
  //   Camera: (a) low wide (lens 22); (b) close (lens 34).
  (S, cam) => { const { E, H, A } = dawn(S, cam, 'appalled', 'oneeyetalk');
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.62]); H.pose(ps(HP(t, HT), talk(t, 0.5))); face(H, t, [[0, 'oneeyetalk'], [d * 0.93, 'oneeye']]); A.pose(ps(idle(t), { nod: -14 }, hit([[d * 0.66, { turn: 0 }], [d * 0.76, { turn: 52 }], [d * 0.9, { turn: 0 }]], t))); face(A, t, [[0, 'appalled'], [d * 0.7, 'stunned'], [d * 0.9, 'eyeroll']]);
      if (k === 0) C(cam, p, [-47, 8.6, 15], [-45.5, 9, 13.6], [-10, 11.5, 1], [-10, 12, 1], 22); else faceCam(cam, p, hd(A), MR, { dist: 7.0, lens: 34, side: 1.2, up: 0.4 }); }; },
  // 40 — I checked my logbook.
  //   Blocking: she whips a pink logbook off her belt and flips pages with one thumb, eyes narrowing.
  //   Camera: close 3/4, the book in the lower third (lens 34).
  (S, cam) => { const { E, H, A } = dawn(S, cam, 'suspicious'); const bk = book(S);
    return (t, d) => { E.update(t); H.pose(HP(t, HT)); A.pose(ps(idle(t), hit([[0, { rFwd: 10, lFwd: 10 }], [0.3, { rFwd: 66, lFwd: 66, rUp: -12, lUp: -12, nod: 20 }]], t), { rFwd: Math.sin(t * 16) * 4 })); face(A, t, [[0, 'suspicious'], [d * 0.7, 'confused']]); const a = hand(A, 'R'), b = hand(A, 'L'); bk.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.2, (a[2] + b[2]) / 2); bk.rotation.set(0.5, MR * D, 0);
      faceCam(cam, t / d, hd(A, -0.5), MR, { dist: 7.6, lens: 34, side: -1.0, up: 0.6 }); }; },
  // 41 — Three hundred years. Forty thousand teeth. From one mouth.
  //   Blocking: (a) the page: CUSTOMER: HUMPHREY · YEARS: 300 · TEETH PAID: 40,000 · MOUTHS: 1 (ringed). (b) Midge looks up from the book, very slowly, at him. (c) he is looking at the ceiling. Whistling, nearly.
  //   Camera: (a) page, push (lens 40); (b) close (34); (c) giant face (34).
  (S, cam) => { const { E, H, A } = dawn(S, cam, 'confused', 'smug'); const bk = book(S); const pg = label57([['CUSTOMER: HUMPHREY', 900, '#2a2018'], ['YEARS: 300', 900, '#2a2018'], ['TEETH PAID: 40,000', 900, '#c8281e'], ['MOUTHS: 1', 900, '#c8281e']], { w: 6.4, h: 5.2, bg: '#fbf6e8' }); pg.material.emissive = new THREE.Color(0x777777); pg.position.set(0, 300, 0); S.add(pg); const bg = new THREE.Mesh(new THREE.PlaneGeometry(40, 60), new THREE.MeshBasicMaterial({ color: 0xe8508a })); bg.position.set(0, 300, -0.5); S.add(bg);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.4, 0.74]); H.pose(HP(t, { turn: -52 + 52 * sm(t, d * 0.6, d * 0.76), tilt: Math.sin(t * 3) * 3 })); face(H, t, [[0, 'oneeye'], [d * 0.72, 'smug']]);
      A.pose(ps(idle(t), { rFwd: 66, lFwd: 66, rUp: -12, lUp: -12 }, hit([[d * 0.4, { nod: 22 }], [d * 0.62, { nod: -16 }]], t))); face(A, t, [[0, 'confused'], [d * 0.55, 'stunned']]); const a = hand(A, 'R'), b = hand(A, 'L'); bk.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.2, (a[2] + b[2]) / 2); bk.rotation.set(0.5, MR * D, 0);
      if (k === 0) C(cam, p, [0.5, 300.6, 21], [0.2, 300.0, 18.6], [0, 300.2, 0], [0, 299.8, 0], 40); else if (k === 1) faceCam(cam, p, hd(A), MR, { dist: 7.0, lens: 34, side: 1.0, up: 0.3 }); else hcam(cam, p, H, 30, [4, 6, 2]); }; },
  // 42 — Nobody ever did the math.
  //   Blocking: cutaway: Ms. Floss over the rooftops, eyes shut, beaming, tossing silver coins over her shoulder without looking.
  //   Camera: medium, drifting (lens 30).
  (S, cam) => { const E = VL(S, cam); E.focus(0, 22); const B = floss(S, 'beam', [0, 12, 22], 20); const cs = [...Array(6)].map(() => { const c = coin61('silver', 0.5); S.add(c); return c; });
    return (t, d) => { E.update(t); fly(B, t, [0, 12, 22], 20); B.pose(ps(FLY, { lean: 2, lFwd: 60, rUp: 110 + Math.sin(t * 9) * 40, rFwd: -20 })); cs.forEach((c, i) => { const u = (t * 1.3 + i / 6) % 1; c.position.set(-1.6 - u * 7, 15.6 + u * 5 - u * u * 12, 21.4 - u * 3); c.rotation.set(u * 9, u * 7, i); }); E.key(3, 14, 30, 4.2, 0, 0xffe2c0, 46);
      C(cam, t / d, [3.6, 12.6, 33.5], [3, 12.8, 32.4], [-1.2, 14.4, 22], [-1.4, 14.6, 22], 30); }; },
  // 43 — A bathtub. A snowman. Somebody's wedding cake.
  //   Blocking: three flashes of the same pillow on three other nights: a white bathtub under it; a snowman; a three-tier wedding cake, bride and groom still on top. A silver coin beside each. Humphrey "asleep" behind all three.
  //   Camera: the same low 3/4, a punch-in on each cut (lens 30).
  (S, cam) => { const { E, H, snore } = bed(S, cam, { clock: [2, 10] }); S.userData.comp = 1.5; const tb = tub61(), sn = snowman61(), ck = cake61(); [tb, sn, ck].forEach((o, i) => { o.scale.setScalar(1.25); o.position.set(-21, 0, [0, -3, -2][i]); S.add(o); }); tb.rotation.y = 0.5; const c = coin61('silver', 1.5); c.position.set(-27.5, 1.5, 4.6); c.rotation.y = 0.5; S.add(c); const pf = [0, 1, 2].map(() => puff(S, 10, 0xf4f0e6));
    return (t, d) => { E.update(t); H.pose(HP(t)); snore(t, 0.6); const [k, p] = seg(t, d, [0.28, 0.56]); [tb, sn, ck].forEach((o, i) => { o.visible = i === k; }); E.flap([15, 34, 26][k]); pf[k](t, [-21, 3, 1], [0, d * 0.28, d * 0.56][k], 6, 0.5); E.key(-30, 7, 16, 4, 0, 0xffe2c0, 44);
      C(cam, p, [-40, 5.4, 22], [-38.4, 5.2, 19.6], [-20, [4, 6.4, 5.4][k], -1], [-20, [4, 6.4, 5.4][k], -1], 30); }; },
  // 44 — "What does a giant even buy?"
  //   Blocking: Midge, palms up, to nobody.
  //   Camera: close, front 3/4 (lens 34).
  (S, cam) => { const { E, H, A } = dawn(S, cam, 'confused');
    return (t, d) => { E.update(t); H.pose(HP(t, HT)); A.pose(ps(idle(t), hit([[0, {}], [0.3, { rUp: 46, lUp: 46, rFwd: 40, lFwd: 40, nod: -12 }]], t), talk(t, 1))); face(A, t, [[0, 'confused'], [d * 0.6, 'scold']]); faceCam(cam, t / d, hd(A), MR, { dist: 7.6, lens: 34, side: -1.1, up: 0.3 }); }; },
  // 45 — He smiled. Every tooth in his head was solid gold.
  //   Blocking: (a) the giant face: the mouth splits into a grin — a full set of gold, flashing; sparkles ping off it. (b) Midge in the gold glare, one hand up against it.
  //   Camera: (a) close on the grin, push (lens 38); (b) close on her (lens 34).
  (S, cam) => { const { E, H, A } = dawn(S, cam, 'scold', 'oneeye'); const sp = [0, 1, 2].map(() => sparks(S, 0xffd040, 26)); const fl = flash58(S, 0xfff0b0);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.58]); const T1 = 0.45; H.pose(HP(t, { ...HT, nod: 4 - 6 * sm(t, T1, T1 + 0.3) })); face(H, t, [[0, 'oneeye'], [T1, 'goldgrin']]); const m = mouthOf(H, 9.6, 3.2); sp.forEach((s, i) => s(t, [m.x - 1 + i * 0.4, m.y + (i - 1) * 1.6, m.z + (i - 1) * 2.4], T1 + 0.1 + i * 0.5, 9, 0.7, 0.8)); const g = sm(t, T1, T1 + 0.3); E.giantL(0.6 + 0.3 * g, -44, 44, 44, g > 0.5 ? 0xffd870 : 0xc8d0ff); fl(cam, Math.max(0, 0.6 - Math.abs(t - T1 - 0.12) * 8));
      A.pose(ps(idle(t), hit([[T1, {}], [T1 + 0.4, { rFwd: 110, rUp: -30, lean: -10, nod: -8 }]], t))); face(A, t, [[0, 'scold'], [T1 + 0.2, 'stunned'], [d * 0.8, 'wince']]); E.key(-24, 7, 12, 3.0 + 0.6 * g, 0, g > 0.5 ? 0xffd880 : 0xffe2d8, 44);
      if (k === 0) hcam(cam, p, H, 38, [3, -2, -1]); else faceCam(cam, p, hd(A), MR, { dist: 7.2, lens: 34, side: 1.0, up: 0.3 }); }; },
  // 46 — Then the sun touched the window.
  //   Blocking: the big window: the rim of the sun clears the mountains and a blade of gold light drops through the glass onto the edge of the bed. Midge spins round.
  //   Camera: behind her, low and wide, the window filling the frame (lens 22).
  (S, cam) => { const { E, H, A } = dawn(S, cam, 'stunned', 'goldgrin', { time: 'sunrise', clock: [5, 59] }); place(A, -34, 0, 23.5, 60);
    return (t, d) => { E.update(t); H.pose(HP(t, HT)); const k = sm(t, d * 0.2, d); E.beam(k * 0.14); A.root.rotation.y = lerp(60, -76, sm(t, d * 0.3, d * 0.55)) * D; A.flap(t, 0.2); A.pose(ps(idle(t), hit([[d * 0.5, {}], [d * 0.7, { rUp: 40, lUp: 40, lean: -8 }]], t))); face(A, t, [[0, 'stunned'], [d * 0.5, 'gasp']]);
      C(cam, t / d, [-25.5, 5, 31], [-27, 5.4, 29], [-60, 14, 10], [-62, 16, 10], 22); }; },
  // 47 — Ten seconds. Coin in, or my wings were gone.
  //   Blocking: (a) sheet level: the edge of the sunlight creeps across the cotton toward her white boots; she backs away from it one step at a time. (b) close: she looks at a wingtip — it is starting to sparkle away.
  //   Camera: (a) on the sheet, the light edge coming at us (lens 28); (b) close from the wing side (lens 34).
  (S, cam) => { const { E, H, A } = dawn(S, cam, 'terror', 'goldgrin', { time: 'sunrise', clock: [5, 59] }); const au = trail(S, 0xffe0a0, 40);
    return (t, d) => { E.update(t); H.pose(HP(t, HT)); const [k, p] = seg(t, d, [0.5]); const kk = lerp(0.14, 0.3, t / d); E.beam(kk); const edge = -40 + 46 * kk; const ax = edge + 4.2 + Math.sin(t * 4) * 0.2; place(A, ax, 0, 8, -84); A.flap(t, k ? 0.3 + 0.7 * Math.abs(Math.sin(t * 8)) : 0.3);
      if (k === 0) { A.pose(ps(walk(-t, 0.6, 12), { lean: -10, rUp: 30, lUp: 30 })); face(A, t, [[0, 'terror']]); C(cam, p, [-25, 0.9, 23], [-24.6, 1.0, 24], [edge + 1.5, 2.2, 8.5], [edge + 2, 2.2, 8.5], 28); }
      else { A.pose(ps(idle(t), { turn: 62, nod: 4, rUp: 20, lUp: 20 })); face(A, t, [[0, 'worried'], [d * 0.7, 'terror']]); au(t, { root: { position: { x: ax + 0.3, y: 2.6, z: 6.6 } } }, 1); A.wingMat.opacity = 0.62 - 0.3 * Math.abs(Math.sin(t * 9)); faceCam(cam, p, hd(A), -84 + 62, { dist: 7.0, lens: 34, side: -1.8, up: 0.3 }); } }; },
  // 48 — So I paid him. With the chocolate.
  //   Blocking: Midge runs the gold-foil coin up to him over her head like a waiter with a tray, wearing the biggest, falsest smile of her career. His open eye follows it.
  //   Camera: low, behind her 3/4, his face over her (lens 24).
  (S, cam) => { const { E, H, A } = dawn(S, cam, 'cheese', 'oneeye', { time: 'sunrise', clock: [5, 59] }); const c = coin61('choc', 2.8); S.add(c); const tr = trail(S, 0xffd060, 30);
    return (t, d) => { E.update(t); E.beam(0.32); H.pose(HP(t, { ...HT, nod: 8 })); face(H, t, [[0, 'oneeye'], [d * 0.7, 'goldgrin']]); const x = lerp(-30, -19, sm(t, 0, d * 0.7)); place(A, x, 0, 9, 74); A.flap(t, 0.6); A.pose(ps(t < d * 0.7 ? walk(t, 1.5, 30) : idle(t), { rUp: 150, lUp: 150, turn: -40, nod: -8 })); face(A, t, [[0, 'cheese']]); c.position.set(x, 9.2 + Math.sin(t * 9) * 0.1, 9); c.rotation.set(0, -1.25, Math.sin(t * 5) * 0.1); tr(t, { root: { position: { x, y: 7, z: 9 } } }, 0.8); E.key(x - 4, 7, 18, 3.6, 0, 0xffe2c0, 44);
      C(cam, t / d, [-46, 13, 16], [-44, 13.4, 15], [-12, 9.5, 3], [-12, 10, 3], 24); }; },
  // 49 — He bit it, to check the gold.
  //   Blocking: the coin is between his front teeth, like a man testing a doubloon. Eyes down on it. He bites harder. Midge hovers at the edge of frame, fingers crossed behind her back.
  //   Camera: close on the mouth and the coin, slow push (lens 36).
  (S, cam) => { const { E, H, A } = dawn(S, cam, 'nervous', 'goldbite', { time: 'sunrise', clock: [5, 59] }); const c = coin61('choc', 2.8); S.add(c);
    return (t, d) => { E.update(t); E.beam(0.36); const b = Math.abs(Math.sin(t * 5)) * 2; H.pose(HP(t, { ...HT, nod: 2 + b })); const m = mouthOf(H, 10.6, 3.6); c.position.set(m.x, m.y, m.z); c.lookAt(m.x - 60, m.y + 70, m.z + 40); c.rotateX(Math.PI / 2); fly(A, t, [m.x - 7.5, m.y - 3, m.z + 6], 60, 0.5); A.pose(ps(FLY, { lean: 2, rFwd: -30, lFwd: -30, nod: -6 })); face(A, t, [[0, 'nervous'], [d * 0.6, 'wince']]); E.key(m.x - 10, m.y + 2, m.z + 14, 3.6, 0, 0xffe2c0, 44);
      hcam(cam, t / d, H, 34, [2, 0, 0]); }; },
  // 50 — Crack.
  //   Blocking: tight. The coin snaps — brown inside — and so does something else. White flash; one gold tooth spins out of frame.
  //   Camera: macro on the mouth, a hard shake (lens 44).
  (S, cam) => { const { E, H, A } = dawn(S, cam, 'wince', 'goldbite', { time: 'sunrise', clock: [5, 59] }); A.root.visible = false; const c = coin61('choc', 2.8); S.add(c); const th = tooth61(1); S.add(th); const sp = sparks(S, 0xffd040, 40), sp2 = sparks(S, 0x8a5a30, 30); const fl = flash58(S);
    return (t, d) => { E.update(t); E.beam(0.38); const T1 = Math.min(0.3, d * 0.35); H.pose(HP(t, { ...HT, nod: t > T1 ? -4 : 3, tilt: t > T1 ? Math.sin((t - T1) * 40) * 3 * Math.exp(-(t - T1) * 5) : 0 })); face(H, t, [[0, 'goldbite'], [T1, 'whoa']]); const m = mouthOf(H, 10.6, 3.6); c.position.set(m.x - (t > T1 ? (t - T1) * 5 : 0), m.y - (t > T1 ? (t - T1) * 9 : 0), m.z); c.lookAt(m.x - 60, m.y + 70, m.z + 40); c.rotateX(Math.PI / 2); c.userData.bite(t > T1);
      const u = Math.max(0, t - T1); th.visible = t > T1; th.position.set(m.x - u * 9, m.y + 1 + u * 12 - u * u * 26, m.z + 2 + u * 5); th.rotation.set(u * 14, u * 9, 0); sp(t, [m.x, m.y, m.z + 1], T1, 14, 0.6, 0.8); sp2(t, [m.x, m.y, m.z + 1], T1, 9, 0.6, 0.6); fl(cam, Math.max(0, 1 - Math.abs(t - T1 - 0.03) * 22));
      hcam(cam, t / d, H, 44, [3, -1, -1]); shake(cam, t, T1, 2, 0.5); }; },
  // 51 — Out fell a tooth. A real one.
  //   Blocking: a gold molar the size of a fridge drops out of the sky of his face, bounces once on the mattress and rocks to a stop in front of Midge. She stares at it. Then at us. Then her eyes turn to stars.
  //   Camera: (a) low wide, it lands toward us (lens 24); (b) close two-shot, her and the tooth (lens 32).
  (S, cam) => { const { E, H, A } = dawn(S, cam, 'stunned', 'whoa', { time: 'sunrise', clock: [5, 59] }); const th = tooth61(1.25); S.add(th); const pf = puff(S, 14, 0xf4f0e6); const sp = sparks(S, 0xffd040, 30);
    return (t, d) => { E.update(t); E.beam(0.42); H.pose(HP(t, HT)); face(H, t, [[0, 'whoa'], [d * 0.5, 'goldgap']]); const [k, p] = seg(t, d, [0.5]); const TL = Math.min(0.55, d * 0.3); const m = mouthOf(H, 10.6, 3.6); const land = [-21, 0, 8.5];
      if (t < TL) { const u = t / TL; th.position.set(lerp(m.x - 3, land[0], u), lerp(m.y, 0, u * u), lerp(m.z + 2, land[2], u)); th.rotation.set(u * 9, u * 5, 0); } else { const u = t - TL; th.position.set(land[0], Math.abs(Math.sin(u * 7)) * 2.2 * Math.exp(-u * 4), land[2]); th.rotation.set(0, 0.5, Math.sin(u * 9) * 0.25 * Math.exp(-u * 3)); } pf(t, [land[0], 0.5, land[2]], TL, 5, 0.8); sp(t, [land[0], 3, land[2]], d * 0.62, 7, 0.8, 0.6);
      place(A, -27.6, 0, 9.4, 78); A.flap(t, k ? 0.9 : 0.1); A.pose(ps(idle(t), hit([[TL - 0.1, {}], [TL + 0.1, { lean: -12, rUp: 50, lUp: 50, bob: 0.5 }], [TL + 0.5, { lean: 8, rUp: 0, lUp: 0, bob: 0 }], [d * 0.7, { lean: 14, rFwd: 60, lFwd: 60, rUp: 14, lUp: 14 }]], t))); face(A, t, [[0, 'stunned'], [TL + 0.2, 'bugeyes'], [d * 0.66, 'sparkle']]); E.key(-26, 6, 18, 3.6, 0, 0xffe2c0, 44);
      if (k === 0) { C(cam, p, [-39, 2.4, 25], [-38, 2.6, 24], [-20.5, 5.4, 8], [-21, 3.8, 8.4], 22); shake(cam, t, TL, 1.2, 0.4); } else C(cam, p, [-27.6, 3.8, 19.4], [-27.4, 3.7, 18], [-24.4, 3.6, 9], [-24.4, 3.6, 9], 32); }; },
  // 52 — "That one counts," I said.
  //   Blocking: Midge, one elbow on the gold tooth, points straight up at him. Behind her his grin now has a black gap in it.
  //   Camera: close on her, the gap-toothed giant soft in the background (lens 32).
  (S, cam) => { const { E, H, A } = dawn(S, cam, 'smug', 'goldgap', { time: 'sunrise', clock: [5, 59] }); const th = tooth61(1.25); th.position.set(-21, 0, 8.5); th.rotation.y = 0.5; S.add(th);
    return (t, d) => { E.update(t); E.beam(0.46); H.pose(HP(t, { ...HT, nod: 10 })); face(H, t, [[0, 'goldgap'], [d * 0.5, 'oneeye']]); place(A, -25.6, 0, 9.6, -10); A.flap(t, 0.4); A.pose(ps(idle(t), { lUp: 40, lFwd: 20 }, hit([[0.1, { rFwd: 30 }], [0.4, { rFwd: 132, rUp: -10 }]], t), talk(t, 0.9), { nod: -8 })); face(A, t, [[0, 'smug'], [d * 0.8, 'cocky']]); E.key(-20, 7, 18, 3.6, 0, 0xffe2c0, 44);
      faceCam(cam, t / d, hd(A), -10, { dist: 7.6, lens: 32, side: 0.4, up: 0.1, push: 0.6 }); }; },
  // 53 — I flew it out the window with one second left.
  //   Blocking: the sunlight sweeps the bed. Midge, the gold tooth swinging under her on the rope, climbs flat-out for the window, stays one wingbeat ahead of the light — and is gone into the glare. White.
  //   Camera: (a) wide from the giant's side, panning with her (lens 22); (b) from outside the sill, she comes straight at us (lens 26).
  (S, cam) => { const { E, H, A } = dawn(S, cam, 'determined', 'goldgap', { time: 'sunrise', clock: [5, 59] }); const th = tooth61(1.1); S.add(th); const rp = rope61(S); const tr = trail(S, 0x9af0e0, 50); const fl = flash58(S, 0xfff4d8);
    return (t, d) => { E.update(t); const p = t / d; const kk = lerp(0.46, 1.0, sm(t, 0, d * 0.8)); E.beam(kk); H.pose(HP(t, { turn: -52 + 52 * sm(t, 0, d * 0.5) })); const u = sm(t, 0, d * 0.86); const pos = lerp3([-18, 5, 10], [-70, 26, 13], u * u * 0.5 + u * 0.5); pos[1] += Math.sin(u * Math.PI) * 3; fly(A, t, pos, -90, 0.4); A.pose(ps(FLY, { lean: 40, rFwd: 30, lFwd: 30 })); face(A, t, [[0, 'determined'], [d * 0.6, 'yell']]); const sw = Math.sin(t * 5) * 1.4; th.position.set(pos[0] + 2.4 + sw, pos[1] - 6.4, pos[2]); th.rotation.z = -0.2 - sw * 0.1; rp([pos[0], pos[1] + 2, pos[2]], [th.position.x, th.position.y + 3.6, th.position.z]); tr(t, A, 1); E.key(pos[0] + 6, pos[1] + 3, pos[2] + 12, 4, 0, 0xffe2c0, 44);
      const [k, q] = seg(t, d, [0.56]); if (k === 0) C(cam, q, [-34, 10, 42], [-36, 11, 40], [-26, 9, 11], [-52, 18, 12], 22); else C(cam, q, [-18, 18, 17], [-20, 19, 16], [pos[0], pos[1] - 1.5, pos[2]], [pos[0], pos[1] - 1.5, pos[2]], 26); fl(cam, sm(t, d * 0.82, d * 0.98)); }; },
  // 54 — My boss cried. "The first real giant tooth in three hundred years!"
  //   Blocking: sunrise over the valley. Ms. Floss hugs the gold tooth like a baby and weeps down it; Midge hovers beside her, chin up, wings going. (b) close: Floss, glasses fogged, wailing the line.
  //   Camera: (a) two-shot, backlit by the low sun (lens 28); (b) close (lens 34).
  (S, cam) => { const E = VL(S, cam, { time: 'sunrise' }); E.focus(2, 22); E.clock.userData.set(6, 1); const B = floss(S, 'sob', [-2.9, 12, 22], 40), A = midge(S, 'proud', [5.1, 11.4, 22], -50); const th = tooth61(0.7); S.add(th); allow(S, ['floss', 'midge']);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.36]); fly(B, t, [-2.9, 12, 22], 40); fly(A, t + 1, [5.1, 11.4, 22], -50); B.pose(ps(FLY, { lean: 4, rFwd: 86, lFwd: 86, rUp: -26, lUp: -26, nod: 10 + Math.sin(t * 9) * 5 }, k ? talk(t, 1) : {})); face(B, t, [[0, 'sob'], [d * 0.36, 'tearful'], [d * 0.9, 'weepy']]); const h = hand(B, 'R'), h2 = hand(B, 'L'); th.position.set((h[0] + h2[0]) / 2, (h[1] + h2[1]) / 2 - 2.4, (h[2] + h2[2]) / 2 + 0.3); th.rotation.set(0, 0.6, Math.sin(t * 9) * 0.05);
      A.pose(ps(FLY, { lean: 0, rUp: 4, lUp: 4, nod: -8 }, look(lookAt(A, hd(B)), 0.5))); face(A, t, [[0, 'proud'], [d * 0.7, 'smug']]); E.key(2, 14, 32, 3, 0, 0xfff0e0, 46);
      if (k === 0) C(cam, p, [3.4, 13.2, 42.5], [2.8, 13.6, 40.5], [1.1, 15, 22], [1.1, 15.2, 22], 28); else faceCam(cam, p, hd(B), 40, { dist: 7.4, lens: 34, side: 1.2, up: 0.2 }); }; },
  // 55 — Humphrey got to keep his coin. He ate it.
  //   Blocking: full sun on the bed. Humphrey flat on his back, the bitten chocolate coin between his teeth: three chews and it's gone. A gold, gappy grin at the ceiling.
  //   Camera: high, looking down the bed at his face (lens 28).
  (S, cam) => { const { E, H } = bed(S, cam, { time: 'sunrise', clock: [6, 5] }, 'goldbite'); E.beam(1); E.flap(0); const c = coin61('choc', 2.8); c.userData.bite(true); S.add(c); const sp = sparks(S, 0x8a5a30, 24);
    return (t, d) => { E.update(t); const T1 = d * 0.55; const ch = t < T1 ? Math.abs(Math.sin(t * 9)) * 3 : 0; H.pose(HP(t, { nod: -4 + ch, rUp: 30, lUp: 30 })); face(H, t, [[0, 'goldbite'], [T1, 'goldgap']]); const m = mouthOf(H, 10.4, 3.6); const s = 1 - sm(t, d * 0.2, T1); c.scale.setScalar(Math.max(0.001, s)); c.position.set(m.x, m.y, m.z); c.lookAt(m.x, m.y + 80, m.z + 60); c.rotateX(Math.PI / 2); sp(t, [m.x, m.y, m.z], d * 0.3, 8, 0.6, 0.6); E.giantL(0.9, 0, 50, 40, 0xffe0b0);
      C(cam, t / d, [-6, 40, 44], [-3, 36, 38], [m.x, m.y - 3, m.z], [m.x, m.y - 3, m.z], 28); }; },
  // 56 — The town got its fridge back. And the bathtub.
  //   Blocking: the street at sunrise, by the MISSING board: the fridge stands there with a red bow on it and three neighbours cheering. "And the bathtub": it comes down on a rope from above, Midge lowering it — and drops the last metre.
  //   Camera: wide, low, the long shadows of the crowd across the cobbles (lens 24).
  (S, cam) => { const E = VL(S, cam, { time: 'sunrise' }); E.focus(-4, 8); E.sign.visible = false; const f = fridge61(); f.position.set(-13.6, 3.32, 7.4); f.rotation.y = 0.2; S.add(f); const bow = new THREE.Mesh(new THREE.TorusKnotGeometry(0.6, 0.18, 40, 8), new THREE.MeshStandardMaterial({ color: 0xd8342a, roughness: 0.5 })); bow.position.set(-13.6, 7.1, 7.4); S.add(bow);
    const P = [[-19.5, 9.6, 60], [-8.2, 11.4, -40], [-17.4, 13.6, 30]].map(([x, z, ry], i) => towns(S, i + 1, 'cheerful', [x, 0, z], ry)); const tb = tub61(); S.add(tb); const A = midge(S, 'determined', [-3, 14, 9], 0); const rp = rope61(S); const pf = puff(S, 14);
    return (t, d) => { E.update(t); const T1 = d * 0.72; const y = t < T1 - 0.2 ? lerp(13, 2.2, sm(t, d * 0.35, T1 - 0.2)) : Math.max(0, 2.2 - (t - T1 + 0.2) * (t - T1 + 0.2) * 60); tb.position.set(-2.4, y, 9); tb.rotation.y = 0.3 + Math.sin(t * 2) * 0.1 * (y > 0 ? 1 : 0); fly(A, t, [-2.4, Math.max(y + 8.6, 11.2), 9], 0, 0.4); A.pose(ps(FLY, { lean: 8, rFwd: 60, lFwd: 60, nod: 20 })); face(A, t, [[0, 'determined'], [T1, 'wince'], [T1 + 0.4, 'cheerful']]); const h = hand(A, 'R'); rp(h, [-2.4, y + 3.4, 9]).visible = t < T1 - 0.2; pf(t, [-2.4, 0.5, 9], T1, 5, 0.8);
      P.forEach((B, i) => { B.pose(ps(idle(t, 1, i), { rUp: 130 + Math.sin(t * 9 + i) * 20, lUp: i === 1 ? 20 : 130 + Math.cos(t * 9 + i) * 20, bob: Math.abs(Math.sin(t * 6 + i)) * 0.3 }, t > T1 ? look(lookAt(B, [-2.4, 2, 9]), 0.8) : {})); face(B, t, [[0, 'cheerful'], [T1, i === 1 ? 'gasp' : 'beam']]); });
      C(cam, t / d, [-9, 2.8, 31], [-8, 3.2, 29], [-8.5, 5, 8], [-8.5, 5.4, 8], 22); shake(cam, t, T1, 0.8, 0.4); }; },
  // 57 — I kept my wings.
  //   Blocking: Midge in the sunrise, looking back over her shoulder at her own wings: they catch the light; she gives them one proud flick.
  //   Camera: close from the wing side, the low sun behind (lens 34).
  (S, cam) => { const E = VL(S, cam, { time: 'sunrise' }); E.focus(0, 22); const A = midge(S, 'relieved', [0, 14, 22], -30); const tr = trail(S, 0x9af0e0, 40);
    return (t, d) => { E.update(t); place(A, 0, 14 + Math.sin(t * 3) * 0.2, 22, -30); A.flap(t, 0.4 + 0.6 * sm(t, d * 0.4, d * 0.6)); A.pose(ps(FLY, { lean: 2 }, hit([[0, { turn: 60, nod: 6 }], [d * 0.6, { turn: 60, nod: 6 }], [d * 0.85, { turn: -10, nod: -6 }]], t))); face(A, t, [[0, 'relieved'], [d * 0.6, 'proud']]); tr(t, A, 1); E.key(-4, 16, 30, 3.4, 0, 0xfff0e0, 40);
      faceCam(cam, t / d, hd(A), -30, { dist: 7.6, lens: 34, side: -2.2, up: 0.3 }); }; },
  // 58 — But tonight, there's something new under his pillow.
  //   Blocking: night again. The pillow corner is propped a lot higher than last time, on something long and white. Midge lands in front of it and puts her hands on her hips.
  //   Camera: low push across the sheet (lens 28).
  (S, cam) => { const { E, H, snore } = bed(S, cam, { clock: [4, 0] }); E.flap(30); const pn = piano61(); pn.position.set(-17.5, 0, -5); pn.scale.setScalar(1.1); S.add(pn); const A = midge(S, 'flat', [-29, 0, 7], 150);
    return (t, d) => { E.update(t); H.pose(HP(t)); snore(t); const dn = hn([[0, 7], [d * 0.4, 0]], t); place(A, -29, dn, 7, 150); A.flap(t, dn > 0.2 ? 1 : 0.1); A.pose(ps(idle(t), dn > 0.2 ? FLY : hit([[d * 0.45, {}], [d * 0.7, { rUp: 34, lUp: 34, rFwd: -10, lFwd: -10, nod: 6 }]], t))); E.key(-32, 7, 16, 4.2, 0, 0xffe2c0, 44);
      C(cam, t / d, [-45, 6.4, 31], [-40, 5.4, 23], [-19, 5, -3], [-18.5, 4.6, -4], 28); }; },
  // 59 — A piano.
  //   Blocking: the keys, close: an upright piano, painted white, still tacky. Midge's hand presses one key.
  //   Camera: close along the keyboard (lens 36).
  (S, cam) => { const { E, H } = bed(S, cam, { clock: [4, 0] }); E.flap(30); const pn = piano61(); pn.position.set(-17.5, 0, -5); pn.scale.setScalar(1.1); S.add(pn); const A = midge(S, 'unimpressed', [-21.6, 0, 0.4], 150);
    return (t, d) => { E.update(t); H.pose(HP(t)); A.flap(t, 0.1); A.pose(ps(idle(t), hit([[d * 0.3, { rFwd: 30 }], [d * 0.5, { rFwd: 74, rUp: -20, lean: 12 }]], t), { turn: -60 * sm(t, d * 0.55, d * 0.8) })); face(A, t, [[0, 'unimpressed'], [d * 0.7, 'flat']]); E.key(-24, 7, 10, 4.2, 0, 0xffe2c0, 44);
      C(cam, t / d, [-12.5, 5.6, 6.4], [-13.4, 5.4, 5.6], [-18.6, 3.9, -3], [-18.8, 3.9, -3], 34); }; },
  // 60 — "Eighty-eight teeth," he said.
  //   Blocking: the giant face on the pillow, one eye open, delighted with himself. On "teeth" the gappy gold grin comes out.
  //   Camera: 3/4 close, push (lens 34).
  (S, cam) => { const { E, H } = bed(S, cam, { clock: [4, 0] }, 'oneeyetalk'); E.flap(30); const pn = piano61(); pn.position.set(-17.5, 0, -5); pn.scale.setScalar(1.1); S.add(pn); const sp = sparks(S, 0xffd040, 24);
    return (t, d) => { E.update(t); const T1 = d * 0.62; H.pose(ps(HP(t, HT), t < T1 ? talk(t, 0.5) : {})); face(H, t, [[0, 'oneeyetalk'], [T1, 'goldgap']]); const m = mouthOf(H, 9.6, 3.2); sp(t, [m.x, m.y, m.z], T1 + 0.1, 9, 0.7, 0.8); E.giantL(0.8, -20, 14, 16, 0xdfe0ff); hcam(cam, t / d, H, 34); }; },
  // 61 — I brought a bigger chocolate.
  //   Blocking: Midge rolls a gold-foil coin twice the size of the last one into frame, parks it, leans on it and looks at us. A wink.
  //   Camera: close on her face, the coin a gold wall behind her (lens 32).
  (S, cam) => { const { E, H } = bed(S, cam, { clock: [4, 0] }); E.flap(30); const A = midge(S, 'smug', [-28, 0, 9], 5); const c = coin61('choc', 5); S.add(c);
    return (t, d) => { E.update(t); H.pose(HP(t)); const k = sm(t, 0, d * 0.5); const x = lerp(-41, -33.6, k); c.position.set(x, 5, 7.4); c.rotation.z = -x / 5; c.rotation.y = 0.35; A.flap(t, 0.2); A.pose(ps(idle(t), hit([[d * 0.45, { lUp: 10 }], [d * 0.62, { lUp: 70, lean: 0, bodyTilt: 8 }]], t), { turn: -8 })); face(A, t, [[0, 'smug'], [d * 0.7, 'wink']]); E.key(-22, 7, 18, 4.4, 0, 0xffd890, 44);
      faceCam(cam, t / d, hd(A), 5, { dist: 7.6, lens: 32, side: -0.7, up: 0.2, push: 1.0 }); }; },
];
