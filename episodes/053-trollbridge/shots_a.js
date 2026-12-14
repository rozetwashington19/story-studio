// Episode 053 (The Troll Caught My Bus) — lines 2–35: the rule, the tolls, Trudy + her bus, the one hand, the mayor's new bridge, the shelves, the empty old bridge.
import * as THREE from 'three';
import { idle, walk, run, D, camPath as C, seg, hit, talk, lookAt, anticipate, POSES, SIT, pinky, goldCoin, sandwich28, car41, musicNotes, zzz49, crowd33, shoe53, label53, burst44, dust44 } from '../../engine/kit.js';
import { trudy, mayor, towns, mk, ps, ramp, sm, lerp, lerp3, place, faceCam, hd, hw, hn, sml, shake, look, face, V, hold, allow, W, gary, geye, busRig, DRIVE, DENTIST, G53, GX, GZ, GY, GS, GHEAD } from './common.js';

export const GATE = { rFwd: 72 };                                 // Gary's fist on the deck = the toll gate
export const STOP = -2;                                           // where the bus stops (its centre x)
export const fistTop = (A, dy = 2.6, dz = -1.3) => { const p = pinky(A, 'R'); return [p.x, p.y + dy, p.z + dz]; };
export const glook = (A, p, k = 0.5) => look(lookAt(A, p), k);
// camera on Gary's face from the front (sx = sideways offset), slow push
export const gcu = (cam, p, { sx = 2, y = 8.9, z = 14, push = 1.4, lens = 34, ly = 8.7 } = {}) => C(cam, p, [GX + sx, y, z], [GX + sx * 0.8, y, z - push], [GX, ly, GZ + 2.5], [GX, ly + 0.05, GZ + 2.5], lens);
// camera on Trudy at the wheel, from in front of the bus (R = bus rig)
export const tcu = (cam, p, R, { lens = 36, dx = -6.6, dz = 1.5, dy = 0.3, push = 0.7 } = {}) => { const h = R.head(); C(cam, p, [h[0] + dx, h[1] + dy, h[2] + dz], [h[0] + dx + push, h[1] + dy, h[2] + dz * 0.9], [h[0], h[1] - 0.15, h[2]], [h[0], h[1] - 0.1, h[2]], lens); };
// the bus + the face: the standard two-shot from the front parapet side
export const two = (cam, p, { x = -4.5, lens = 23, z = 15.5, y = 4.8 } = {}) => C(cam, p, [x + 1.5, y, z], [x + 0.9, y + 0.3, z - 1.6], [x - 1.2, 5.4, -3], [x - 1.2, 5.6, -3], lens);
const HOP = (t, ph = 0, k = 1) => ({ lLeg: 62, bob: Math.abs(Math.sin(t * 6.5 + ph)) * 0.55 * k, lean: 5, rUp: 30 + Math.sin(t * 6.5 + ph) * 12, lUp: 30 - Math.sin(t * 6.5 + ph) * 12 });
const lantern = (S) => { const g = new THREE.Group(); S.add(g); const b = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.6, 0.42), new THREE.MeshStandardMaterial({ color: 0xfff0b0, emissive: 0xffc050, emissiveIntensity: 3 })); g.add(b); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.1, 8), new THREE.MeshStandardMaterial({ color: 0x2a2a2e })); c.position.y = 0.36; g.add(c); const L = new THREE.PointLight(0xffc878, 30, 34, 1.5); g.add(L); g.userData.L = L; return g; };
const NAMES = ['CAROL', 'THE MAYOR', 'BOB'];

export const SHOTS_A = [
  // 2 — In this town, a troll owns the only bridge.
  //   Blocking: golden hour. A little car rolls onto the old bridge; Gary's giant fist is already coming down (frame 0) and slams onto the deck in front of it — the toll gate. He glowers over the parapet.
  //   Camera: low hero angle from the front parapet, pushing in under his face; shake on the slam (lens 22).
  (S, cam) => { const E = W(S, cam, 'golden'); const A = gary(S, 'stern'); const car = car41(S, { col: 0x4a8ad0 }); car.g.rotation.y = Math.PI; const dust = dust44(S, 18);
    return (t, d) => { E.update(t, cam); const slam = 0.38; A.U(t, { rFwd: hn([[0, 128], [slam, 70], [slam + 0.25, 72]], t), lean: hn([[0, 0], [slam, 7], [slam + 0.4, 3]], t), ...glook(A, [-6, 2, 4], 0.4) }); face(A, t, [[0, 'stern'], [d * 0.6, 'smug']]);
      const x = lerp(8, -7.4, sm(t, 0, slam + 0.1)); car.g.position.set(x, 0, 0.4); car.spin(x); car.body.rotation.z = -hn([[slam, 0], [slam + 0.12, 0.09], [slam + 0.5, 0]], t); dust(t, [-15, 0.2, 1], slam, 5, 1);
      C(cam, t / d, [3, 2.6, 15], [1.5, 3.2, 13.2], [-9, 5.6, -3], [-9, 6.0, -3], 22); shake(cam, t, slam, 1.4, 0.5); }; },
  // 3 — Every day, he picks a new toll.
  //   Blocking: the TOLL TODAY chalkboard. His fist swipes across it and the words change: ONE COIN → A SANDWICH → LEFT SHOE.
  //   Camera: medium on the board from the deck, his arm sweeping through frame; drift left (lens 30).
  (S, cam) => { const E = W(S, cam, 'golden'); const A = gary(S, 'smug'); let cur = 0; const TX = [['TOLL TODAY', 'ONE COIN'], ['TOLL TODAY', 'A SANDWICH'], ['TOLL TODAY', 'YOUR', 'LEFT SHOE']];
    return (t, d) => { E.update(t, cam); const k = t < d * 0.36 ? 0 : t < d * 0.7 ? 1 : 2; E.toll(TX[k]); const sw = (t0) => hn([[t0 - 0.22, 0], [t0, 1], [t0 + 0.25, 0]], t); const s = Math.max(sw(d * 0.36), sw(d * 0.7));
      A.U(t, { rFwd: 72 + s * 38, rUp: s * 40, ...glook(A, [-21, 5, -3], 0.5) }); E.board.rotation.z = s * 0.05;
      C(cam, t / d, [-19.4, 4.6, 10.4], [-20.2, 4.8, 9.2], [-20.4, 4.9, -4], [-20.6, 4.9, -4], 30); }; },
  // 4 — Monday, one coin. Tuesday, your sandwich.
  //   Blocking: (a) a woman at the gate flips a gold coin up onto the giant fist, annoyed. (b) a man holds up his sandwich with both hands, lip wobbling; the fist turns over to take it.
  //   Camera: (a) medium from the front, fist left, payer right (lens 26); (b) closer on the man + sandwich (lens 32).
  (S, cam) => { const E = W(S, cam, 'day'); const A = gary(S, 'stern'); const P1 = towns(S, 2, 'unimpressed', [-9.6, 0, 0.6], -70, true), P2 = towns(S, 5, 'frown', [-9.6, 0, 0.6], -62, true); const coin = goldCoin(S, 0.34), sw = sandwich28(S); sw.scale.setScalar(0.9);
    return (t, d) => { E.update(t, cam); const [k, p] = seg(t, d, [0.5]); P1.root.visible = k === 0; P2.root.visible = k === 1; coin.visible = k === 0; sw.visible = k === 1; E.toll(k ? ['TOLL TODAY', 'A SANDWICH'] : ['TOLL TODAY', 'ONE COIN']); A.U(t, { ...GATE, ...glook(A, [-9.6, 4, 0.6], 0.5) });
      if (k === 0) { const fl = d * 0.2; P1.pose(ps(idle(t), hit([[0, { rFwd: 40 }], [fl, { rFwd: 110, rUp: 10 }], [fl + 0.4, POSES.hips]], t))); const u = ramp(t, fl, fl + 0.5); const h = pinky(P1, 'R'), f = fistTop(A); coin.position.set(lerp(h.x, f[0] + 1, u), lerp(h.y, f[1], u) + Math.sin(u * Math.PI) * 2.6, lerp(h.z, f[2] + 1, u)); coin.rotation.x = t * 18 * (u < 1 ? 1 : 0);
        C(cam, p, [-10.5, 3.8, 15.6], [-11, 4.0, 14.4], [-11.8, 3.7, 0.4], [-11.8, 3.8, 0.4], 26); }
      else { const u = t - d * 0.5; P2.pose(ps(idle(t), { rFwd: 96, lFwd: 96, rUp: -14, lUp: -14, nod: 10 + Math.sin(t * 20) * 1.5 })); face(P2, t, [[0, 'frown'], [d * 0.78, 'weepy']]); const a = pinky(P2, 'R'), b = pinky(P2, 'L'); sw.position.set((a.x + b.x) / 2, a.y + 0.1, (a.z + b.z) / 2);
        C(cam, p, [-12.8, 4.3, 10.4], [-12.4, 4.4, 9.4], [-10.4, 4.0, 0.5], [-10.2, 4.1, 0.5], 32); } }; },
  // 5 — Wednesday, everybody's left shoe.
  //   Blocking: the fist, palm up, with a heap of left shoes on it; the mayor, hopping on one foot, slaps her shiny black shoe on top of the heap and glares up.
  //   Camera: low from the deck beside the mayor, the heap in the foreground, Gary's face above (lens 24).
  (S, cam) => { const E = W(S, cam, 'day', { toll: ['TOLL TODAY', 'YOUR', 'LEFT SHOE'] }); const A = gary(S, 'smug'); const M = mayor(S, 'furious', [-9.4, 0, 0.8], -34); const heap = new THREE.Group(); S.add(heap); const cols = [0x2a6ad8, 0x8a5a2a, 0xf2c21e, 0x3a9a5a, 0xe86a9a, 0xf4f0e6, 0x8a5ad0, 0xd8342a, 0x3a3a42];
    cols.forEach((c, i) => { const s = shoe53(heap, c, 0.9); s.position.set((i % 3 - 1) * 1.1 + (i > 5 ? 0.4 : 0), i > 5 ? 0.6 : 0, (Math.floor(i / 3) % 2) * 1.2 - 0.4); s.rotation.set(i > 5 ? 0.4 : 0, i * 1.3, 0); }); const mine = shoe53(S, 0x1e1e22, 0.9);
    return (t, d) => { E.update(t, cam); A.U(t, { ...GATE, ...glook(A, [-9.4, 4, 1], 0.5) }); const f = fistTop(A); heap.position.set(f[0], f[1], f[2]); const sl = d * 0.45; M.pose(ps({ lLeg: 62, bob: Math.abs(Math.sin(t * 6.5)) * 0.4 }, hit([[0, { rFwd: 60, rUp: 20 }], [sl - 0.15, { rFwd: 150, rUp: 10 }], [sl, { rFwd: 96, rUp: 4, lean: 10 }], [sl + 0.35, { rUp: 28, lUp: 28 }]], t))); face(M, t, [[0, 'furious'], [sl + 0.2, 'stern']]);
      if (t < sl) { const h = pinky(M, 'R'); mine.position.set(h.x, h.y, h.z); mine.rotation.set(0, -1.2, 0.3); } else { mine.position.set(f[0] + 1.2, f[1] + 1.0, f[2] + 0.9); mine.rotation.set(0, -1.2, 0); }
      C(cam, t / d, [-11.6, 3.0, 13], [-11.2, 3.4, 11.6], [-10.4, 4.6, -1], [-10.4, 4.9, -1], 24); shake(cam, t, sl, 0.4, 0.25); }; },
  // 6 — The whole town hopped home.
  //   Blocking: golden hour, the bridgehead plaza. Nine townsfolk hop through the gate on one shoe each (left foot in a sock, held up), wobbling, plus a hopping crowd behind them.
  //   Camera: low in the plaza looking back at the gate, tracking backwards as they hop at us (lens 24).
  (S, cam) => { const E = W(S, cam, 'golden', { toll: ['TOLL TODAY', 'YOUR', 'LEFT SHOE'] }); E.focus(48, 0); const P = [...Array(9)].map((_, i) => towns(S, i, ['grumpy', 'frown', 'exhausted', 'unimpressed', 'wince', 'flat', 'eyeroll', 'frazzled', 'stern'][i], [0, 0, 0], 90)); const cr = crowd33(S, 26, { seed: 3 });
    return (t, d) => { E.update(t, cam); P.forEach((A, i) => { const x = 37 + (i % 3) * 5.2 + Math.floor(i / 3) * 1.4 + t * 2.4, z = (Math.floor(i / 3) - 1) * 5.2 + (i % 3 - 1) * 1.2; place(A, x, 0, z, 90 + (i % 2 ? 8 : -8)); A.pose(HOP(t, i * 1.3)); });
      cr.update(t, (i) => ({ x: 12 + (i % 9) * 2.6 + t * 2.4 + (i > 17 ? -10 : 0), z: (Math.floor(i / 9) - 1) * 2.1 + Math.sin(i * 3) * 0.5, ry: Math.PI / 2, bob: Math.abs(Math.sin(t * 6.5 + i)) * 0.5, arms: 20 }));
      C(cam, t / d, [63, 2.6, 3.4], [67, 3.0, 4.4], [46, 3.6, 0], [50, 3.8, 0], 24); }; },
  // 7 — I'm Trudy. I drive the town bus.
  //   Blocking: (a) Trudy at the big wheel of the stubby red town bus, grinning, a little salute. (b) the bus at the BUS stop in the plaza, she pats the steering wheel; passengers behind her.
  //   Camera: (a) close through the windscreen (lens 36); (b) 3/4 front of the whole bus, low (lens 24).
  (S, cam) => { const E = W(S, cam, 'golden'); E.focus(48, 0); const R = busRig(S, 'happy', { pax: 3 }); R.at(47, -7.5);
    return (t, d) => { E.update(t, cam); const [k, p] = seg(t, d, [0.5]); R.A.pose(ps(DRIVE, idle(t, 0.5), k === 0 ? hit([[0, {}], [0.3, { rUp: 60, rFwd: 60 }], [d * 0.4, { rUp: 0, rFwd: 0 }]], t) : {}, talk(t, 0.6), { turn: -24 })); face(R.A, t, [[0, 'happy'], [d * 0.5, 'cheerful']]); R.P.forEach((a, i) => a.pose(ps(SIT, idle(t, 1, i))));
      if (k === 0) tcu(cam, p, R, { lens: 36 }); else C(cam, p, [35.5, 2.8, 2.5], [36.6, 3.1, 1.6], [46, 3.4, -7.4], [46, 3.5, -7.4], 24); }; },
  // 8 — I cross that bridge eight times a day.
  //   Blocking: the whole gorge. The little bus trundles out over the bridge toward the giant waiting behind it; his head follows it; it brakes at the fist.
  //   Camera: wide from far out in front, craning up, the bus tiny (scale shot, lens 22).
  (S, cam) => { const E = W(S, cam, 'golden'); const A = gary(S, 'stern'); const R = busRig(S, 'happy', { pax: 3 });
    return (t, d) => { E.update(t, cam); const x = lerp(24, STOP, sm(t, 0, d * 0.9)); R.at(x); R.A.pose(DRIVE); R.P.forEach(a => a.pose(SIT)); A.U(t, { ...GATE, ...glook(A, [x, 3, 0], 0.6) });
      C(cam, t / d, [6, 5, 60], [3, 11, 54], [-2, 0, 0], [-3, 2.5, 0], 22); }; },
  // 9 — That's eight sandwiches. I checked.
  //   Blocking: (a) the fist with a tower of eight sandwiches on it, wobbling. (b) Trudy at the wheel, deadpan, holding up a lunchbox that is empty.
  //   Camera: (a) tilt up the sandwich tower (lens 32); (b) close on Trudy (lens 36).
  (S, cam) => { const E = W(S, cam, 'day', { toll: ['TOLL TODAY', 'A SANDWICH'] }); const A = gary(S, 'smug'); const R = busRig(S, 'unimpressed', { both: true }); R.at(STOP); const st = new THREE.Group(); S.add(st); for (let i = 0; i < 8; i++) { const s = sandwich28(st); s.scale.setScalar(1.5); s.position.y = i * 0.62; s.rotation.y = i * 0.5; }
    return (t, d) => { E.update(t, cam); const [k, p] = seg(t, d, [0.5]); A.U(t, { ...GATE, ...glook(A, fistTop(A), 0.4) }); const f = fistTop(A); st.position.set(f[0], f[1], f[2]); st.rotation.z = Math.sin(t * 3) * 0.04; R.A.pose(ps(DRIVE, { turn: -28 + Math.sin(t * 1.2) * 3 }, talk(t, 0.5)));
      if (k === 0) C(cam, p, [-13, 3.2, 10], [-13.4, 5.6, 9.2], [-15, 4.2, 0], [-15, 7.2, 0], 32); else tcu(cam, p, R, { lens: 36 }); }; },
  // 10 — Thursday, the toll was a joke.
  //   Blocking: (a) the board: TOLL TODAY · ONE JOKE. (b) Gary's huge face over the parapet, arms... one arm folded on the deck, eyebrow up: go on, then.
  //   Camera: (a) push on the board (lens 36); (b) close on his face, slight low angle (lens 34).
  (S, cam) => { const E = W(S, cam, 'day', { toll: ['TOLL TODAY', 'ONE JOKE'] }); const A = gary(S, 'eyebrow');
    return (t, d) => { E.update(t, cam); const [k, p] = seg(t, d, [0.45]); A.U(t, { ...GATE, tilt: hn([[d * 0.5, 0], [d * 0.5 + 0.3, 7]], t), ...glook(A, [-3, 4, 4], 0.5) });
      if (k === 0) C(cam, p, [-20.4, 4.8, 9.4], [-20.8, 4.8, 8.0], [-21.3, 4.8, -4], [-21.4, 4.8, -4], 30); else gcu(cam, p, { sx: 3, y: 6.5, lens: 34 }); }; },
  // 11 — "Why did the chicken cross the bridge?"
  //   Blocking: Trudy leans toward the open window, one hand up like a stand-up comic, bright and hopeful.
  //   Camera: close through the windscreen, push (lens 38).
  (S, cam) => { const E = W(S, cam, 'day', { toll: ['TOLL TODAY', 'ONE JOKE'] }); const A = gary(S, 'eyebrow'); const R = busRig(S, 'cheerful'); R.at(STOP);
    return (t, d) => { E.update(t, cam); A.U(t, GATE); R.A.pose(ps(SIT, idle(t, 0.5), hit([[0, { rFwd: 62, lFwd: 62 }], [0.3, { rFwd: 110, rUp: 30, lFwd: 62 }]], t), talk(t, 1), { turn: -30, lean: 6 })); face(R.A, t, [[0, 'cheerful'], [d * 0.75, 'eager']]); tcu(cam, t / d, R, { lens: 38 }); }; },
  // 12 — "Heard it."
  //   Blocking: Gary, flat as a wall. One slow blink.
  //   Camera: close on his face, locked, tiny push (lens 36).
  (S, cam) => { const E = W(S, cam, 'day', { toll: ['TOLL TODAY', 'ONE JOKE'] }); const A = gary(S, 'flat');
    return (t, d) => { E.update(t, cam); A.U(t, { ...GATE, ...talk(t, 0.5), ...glook(A, [-3, 4, 4], 0.4) }); gcu(cam, t / d, { sx: 2.4, y: 7, lens: 36, push: 0.8 }); }; },
  // 13 — I told him eight jokes. He never laughed once.
  //   Blocking: the bus and the face. Trudy acts out joke after joke at the wheel — arms flapping, a drum-hit, jazz hands — Gary's eyes slowly roll; behind her a passenger checks his watch.
  //   Camera: two-shot from the front parapet, slow push; cut closer on Gary's eye-roll (lens 23 / 34).
  (S, cam) => { const E = W(S, cam, 'golden', { toll: ['TOLL TODAY', 'ONE JOKE'] }); const A = gary(S, 'unimpressed'); const R = busRig(S, 'goofy', { pax: 2 }); R.at(STOP);
    return (t, d) => { E.update(t, cam); const [k, p] = seg(t, d, [0.6]); A.U(t, { ...GATE, ...glook(A, R.head(), 0.5), tilt: -4 }); face(A, t, [[0, 'unimpressed'], [d * 0.62, 'eyeroll']]);
      R.A.pose(ps(SIT, { rFwd: 80 + Math.sin(t * 9) * 40, lFwd: 80 + Math.cos(t * 7) * 40, rUp: 30 + Math.sin(t * 5) * 30, lUp: 30 + Math.cos(t * 6) * 30, turn: -30, bob: Math.abs(Math.sin(t * 6)) * 0.1 }, talk(t, 1))); face(R.A, t, [[0, 'goofy'], [d * 0.3, 'cheese'], [d * 0.6, 'frazzled']]); R.P.forEach((a, i) => a.pose(ps(SIT, i ? { rFwd: 100, nod: 20 } : { tilt: 14, nod: 12 })));
      if (t < 0.45) { A.setFace('flat'); A._f = 'flat'; gcu(cam, 0.6 + t * 0.4, { sx: 2.4, y: 7, lens: 36, push: 0.8 }); } else if (k === 0) two(cam, p); else gcu(cam, p, { sx: 3, y: 7, lens: 34 }); }; },
  // 14 — Friday, a secret. Saturday, a song.
  //   Blocking: (a) the mayor, hand cupped, whispers up at the giant ear he has lowered to her; his eyes go wide. (b) a man in a scarf sings at him with both arms flung out, notes floating up.
  //   Camera: (a) medium two-shot, mayor right, the face leaning in (lens 24); (b) low on the singer, Gary above (lens 24).
  (S, cam) => { const E = W(S, cam, 'day'); const A = gary(S, 'eyebrow'); const M = mayor(S, 'sly', [-5.4, 0, 0.6], -30), P = towns(S, 1, 'yell', [-9.6, 0, 1.2], -40); const notes = musicNotes(S, 10);
    return (t, d) => { E.update(t, cam); const [k, p] = seg(t, d, [0.5]); M.root.visible = k === 0; P.root.visible = k === 1; E.toll(k ? ['TOLL TODAY', 'ONE SONG'] : ['TOLL TODAY', 'ONE SECRET']);
      if (k === 0) { A.U(t, { ...GATE, turn: hn([[0, 0], [0.4, 34]], t), nod: 16, lean: 8 }); face(A, t, [[0, 'eyebrow'], [d * 0.3, 'ooh']]); M.pose(ps(idle(t), { rFwd: 128, rUp: -12, nod: -16, turn: -34, tilt: 8 }, talk(t, 0.7))); notes.update(t, V(0, 0, 0), 0); C(cam, p, [-1.4, 3.6, 12.5], [-2, 4, 11.2], [-6, 5.6, -2], [-6, 5.9, -2], 24); }
      else { A.U(t, { ...GATE, ...glook(A, hd(P), 0.5) }); face(A, t, [[0, 'wince']]); P.pose(ps(idle(t), { rUp: 80 + Math.sin(t * 4) * 12, lUp: 80 - Math.sin(t * 4) * 12, nod: -14, bob: Math.abs(Math.sin(t * 4)) * 0.1 }, talk(t, 1.2))); notes.update(t, V(-9.6, 5.4, 1.2), 1, { up: 5, spread: 3, size: 0.9 }); C(cam, p, [-7.2, 2.2, 10.5], [-7.8, 2.6, 9.4], [-9.4, 5.2, -1], [-9.4, 5.5, -1], 24); } }; },
  // 15 — My whole bus had to sing. In harmony.
  //   Blocking: the bus rocks side to side: Trudy and four passengers sway and sing with their mouths wide, notes pouring out of the windows; Gary conducts with one slow finger of a fist.
  //   Camera: two-shot from the front, sliding right (lens 23).
  (S, cam) => { const E = W(S, cam, 'golden', { toll: ['TOLL TODAY', 'ONE SONG'] }); const A = gary(S, 'happy'); const R = busRig(S, 'yell', { pax: 4 }); R.at(STOP); const notes = musicNotes(S, 16); R.P.forEach(a => a.setFace('yell'));
    return (t, d) => { E.update(t, cam); A.U(t, { rFwd: 104 + Math.sin(t * 4) * 12, rUp: Math.cos(t * 4) * 14, ...glook(A, R.head(), 0.5), tilt: Math.sin(t * 2) * 5 }); R.B.g.rotation.z = Math.sin(t * 4) * 0.035; const sway = (i) => ({ bodyTilt: Math.sin(t * 4 + i) * 9, tilt: Math.sin(t * 4 + i) * 8, nod: -8 });
      R.A.pose(ps(DRIVE, sway(0), talk(t, 1.2), { turn: -20 })); R.P.forEach((a, i) => a.pose(ps(SIT, sway(i + 1), talk(t + i, 1.2)))); notes.update(t, V(STOP, 5.6, 0.6), 1, { up: 6, spread: 5, size: 1.0 }); two(cam, t / d, { x: -3.6 }); }; },
  // 16 — And he only ever used one hand.
  //   Blocking: the right fist on the deck, drumming a slow one-two on the cobbles; coins from the day's tolls in a row beside it.
  //   Camera: low on the deck, sliding in toward the fist (lens 26).
  (S, cam) => { const E = W(S, cam, 'golden'); const A = gary(S, 'flat'); const cs = [...Array(5)].map((_, i) => { const c = goldCoin(S, 0.34); c.position.set(-11.2 + i * 0.5, 0.1, 2.2 - i * 0.3); return c; });
    return (t, d) => { E.update(t, cam); const k = Math.abs(Math.sin(t * 5)); A.U(t, { rFwd: 74 + k * 7 }); C(cam, t / d, [-6.6, 1.6, 12.4], [-7.6, 1.9, 11], [-13.6, 3.2, 0.2], [-13.8, 3.5, 0.2], 26); }; },
  // 17 — Never the other one. I thought that was rude.
  //   Blocking: (a) Trudy squints past him, suspicious. (b) what she sees: his left shoulder, and an arm that goes down behind the bridge into the mist. Nothing else.
  //   Camera: (a) close on Trudy (lens 38); (b) from the deck looking over the back parapet at the shoulder, tilting down (lens 26).
  (S, cam) => { const E = W(S, cam, 'golden'); const A = gary(S, 'flat'); const R = busRig(S, 'suspicious'); R.at(STOP);
    return (t, d) => { E.update(t, cam); const [k, p] = seg(t, d, [0.48]); A.U(t, { ...GATE, ...glook(A, [-20, 3, 6], 0.4) }); R.A.pose(ps(DRIVE, { turn: hn([[0, -30], [0.4, 26]], t), tilt: 8, lean: 5 })); face(R.A, t, [[0, 'suspicious'], [d * 0.8, 'eyebrow']]);
      if (k === 0) tcu(cam, p, R, { lens: 38, dz: 2.4 }); else C(cam, p, [9.5, 4.6, 5.4], [9, 4.2, 5.0], [0.4, 3.6, -8], [0.4, 0.6, -7], 24); }; },
  // 18 — Then the mayor had enough.
  //   Blocking: the plaza, golden hour. The mayor hops up onto a crate (one shoe on, one sock), plants her fists on her hips, furious; townsfolk gather round, all on one shoe.
  //   Camera: low angle up at her against the sky and the gate towers; push (lens 24).
  (S, cam) => { const E = W(S, cam, 'golden'); E.focus(52, 0); const crate = new THREE.Mesh(new THREE.BoxGeometry(3, 1.6, 3), new THREE.MeshStandardMaterial({ color: 0x9a7040, roughness: 0.9 })); crate.position.set(50, 0.8, 0); crate.castShadow = true; S.add(crate); const M = mayor(S, 'furious', [50, 1.6, 0], 62); const P = [0, 1, 2, 3].map(i => towns(S, i + 2, ['frown', 'grumpy', 'stern', 'frazzled'][i], [44.6 - (i % 2) * 2.8, 0, -7 + i * 4.6], 70 + i * 12));
    return (t, d) => { E.update(t, cam); const ld = 0.4; M.root.position.y = hn([[0, 0], [ld * 0.6, 2.6], [ld, 1.6]], t, x => x); M.pose(ps(idle(t), hit([[0, { rUp: 80, lUp: 80 }], [ld + 0.2, POSES.hips]], t), { bob: -hn([[ld, 0], [ld + 0.1, 0.2], [ld + 0.35, 0]], t) })); P.forEach((a, i) => a.pose(ps(idle(t, 1, i), glook(a, hd(M), 0.8), { lLeg: 40 })));
      C(cam, t / d, [58, 1.8, 8], [57, 2.2, 7], [50.4, 5.4, 0], [50.4, 5.9, 0], 24); shake(cam, t, ld, 0.4, 0.25); }; },
  // 19 — "We're building our own bridge. No troll. No toll."
  //   Blocking: (a) the mayor, close, jabbing a finger at the ground on "own", then slicing the air twice: no troll, no toll. (b) the crowd throws its arms up and hops.
  //   Camera: (a) 3/4 close-up, low (lens 36); (b) over the crowd toward her on the crate (lens 22).
  (S, cam) => { const E = W(S, cam, 'golden'); E.focus(52, 0); const M = mayor(S, 'scold', [50, 1.6, 0], 62); const P = [...Array(7)].map((_, i) => towns(S, i, 'gleeful', [56 + (i % 3) * 4.8, 0, -7 + Math.floor(i / 3) * 6.2 + (i % 3) * 1.2], -105 + i * 7)); const cr = crowd33(S, 24, { seed: 8 });
    return (t, d) => { E.update(t, cam); const [k, p] = seg(t, d, [0.66]); const c1 = d * 0.38, c2 = d * 0.52; M.pose(ps(idle(t), hit([[0, { rFwd: 60 }], [0.3, { rFwd: 70, rUp: 10 }], [c1 - 0.1, { rFwd: 100, rUp: 50 }], [c1, { rFwd: 100, rUp: -30 }], [c2 - 0.1, { rFwd: 100, rUp: 50 }], [c2, { rFwd: 100, rUp: -30 }], [d * 0.7, { rUp: 150 }]], t), talk(t, 1.1))); face(M, t, [[0, 'scold'], [d * 0.66, 'gleeful']]);
      P.forEach((a, i) => { a.root.visible = k === 1; a.pose(ps({ lLeg: 50, bob: Math.abs(Math.sin(t * 7 + i)) * 0.5 }, { rUp: 150, lUp: 150 })); }); cr.update(t, (i) => k ? ({ x: 58 + (i % 6) * 2.8, z: 9 + Math.floor(i / 6) * 2.6, ry: -2.2, arms: 150, bob: Math.abs(Math.sin(t * 7 + i)) * 0.5 }) : null);
      if (k === 0) faceCam(cam, p, hd(M), 62, { dist: 6.6, lens: 36, side: -0.6, up: -0.5 }); else C(cam, p, [70, 7.5, 6.2], [69, 7.8, 5.8], [50, 4.6, 0], [50, 4.9, 0], 22); }; },
  // 20 — Her cousin built it in a week.
  //   Blocking: morning. The new bridge: a skinny rope-and-plank thing sagging across the gorge right beside the old stone one. The cousin stands at its end in a lab coat, arms wide: ta-da. A plank falls off behind him.
  //   Camera: from the plaza past him down the length of the rope bridge, the troll small in the background; push (lens 22).
  (S, cam) => { const E = W(S, cam, 'morning', { newBridge: true }); E.focus(20, 4); const A = gary(S, 'frown'); const Dn = mk(S, DENTIST, 'dentist', 'cheese', [35.5, 0, G53.nbZ + 0.4], 70); const pl = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.16, 3.2), new THREE.MeshStandardMaterial({ color: 0xc8a060 })); S.add(pl);
    return (t, d) => { E.update(t, cam); A.U(t, { ...GATE, ...glook(A, [20, 2, 8], 0.7) }); Dn.pose(ps(idle(t), hit([[0, { rUp: 20, lUp: 20 }], [0.35, { rUp: 110, lUp: 110, lean: -5 }]], t))); const u = Math.max(0, t - d * 0.55); pl.position.set(22, -0.6 - u * u * 16, G53.nbZ); pl.rotation.x = u * 5;
      C(cam, t / d, [44, 3.4, 15.4], [43, 3.7, 15], [30, 3.2, G53.nbZ], [29, 3.3, G53.nbZ], 22); }; },
  // 21 — He's a dentist.
  //   Blocking: the cousin, close: enormous proud grin, he holds up a giant toothbrush like a trophy.
  //   Camera: 3/4 close-up, small push (lens 38).
  (S, cam) => { const E = W(S, cam, 'morning', { newBridge: true }); E.focus(34, 6); const Dn = mk(S, DENTIST, 'dentist', 'cheese', [35.5, 0, G53.nbZ + 0.4], 60); const br = new THREE.Group(); S.add(br); const h = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.4, 0.16), new THREE.MeshStandardMaterial({ color: 0x3a9ad8 })); const b = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.6, 0.4), new THREE.MeshStandardMaterial({ color: 0xffffff })); b.position.set(0, 1.1, 0.2); br.add(h, b);
    return (t, d) => { E.update(t, cam); Dn.pose(ps(idle(t), hit([[0, { rFwd: 40 }], [0.3, { rFwd: 100, rUp: 24 }]], t))); const p = pinky(Dn, 'R'); br.position.set(p.x, p.y + 0.7, p.z); br.rotation.z = Math.sin(t * 6) * 0.1; faceCam(cam, t / d, hd(Dn), 60, { dist: 6.4, lens: 38, side: 0.9 }); }; },
  // 22 — That night, I snuck down to steal my shoe back.
  //   Blocking: night. The giant sleeps standing up, chin on his chest, Zs drifting off him. Trudy tiptoes along the deck with a lantern toward the ladder at the far end, one sock, shushing herself.
  //   Camera: wide from beyond the front parapet, Trudy small in her pool of lantern light, the sleeping head above (lens 22).
  (S, cam) => { const E = W(S, cam, 'night'); const A = gary(S, 'sleeping', { k: 30 }); const T = trudy(S, 'nervous', [-16, 0, 1.6], -90); const Ln = lantern(S); const zz = zzz49(S, 0xcfe0ff);
    return (t, d) => { E.update(t, cam); A.U(t, { rFwd: 20, nod: 24 + Math.sin(t * 1.5) * 3, tilt: 6 }); zz(t, [GX + 3, 13, GZ + 3], 1, 3); const x = lerp(-15, -21.5, t / d); place(T, x, 0, 1.6, -90); T.pose(ps(walk(t, 0.9, 16), { rFwd: 70, lean: 8, turn: 40, nod: 6 })); hold(Ln, T, 'R', -0.5);
      C(cam, t / d, [-12.5, 4.2, 15.5], [-14, 4.5, 14.4], [-13.5, 4.6, -2], [-14.5, 4.6, -2], 22); }; },
  // 23 — Under the bridge, there were shelves.
  //   Blocking: the rock ledge under the bridge. Trudy steps off the ladder and lifts her lantern: the light climbs a wall of shelves that runs off into the dark.
  //   Camera: from out over the gorge, wide, Trudy on the ledge at right, shelves receding; crane up (lens 22).
  (S, cam) => { const E = W(S, cam, 'night'); const T = trudy(S, 'nervous', [-26.4, G53.ledge, -11.5], -128); const Ln = lantern(S); Ln.userData.L.intensity = 34; Ln.userData.L.distance = 50;
    return (t, d) => { E.update(t, cam); T.pose(ps(idle(t), hit([[0, { rFwd: 60 }], [0.5, { rFwd: 118, rUp: 16 }]], t), { nod: -hn([[0.3, 0], [0.8, 14]], t), turn: -10 })); face(T, t, [[0, 'nervous'], [0.6, 'whoa']]); hold(Ln, T, 'R', -0.4); E.key(-23, -4, -16, 1.6, 1, 0xffc878);
      C(cam, t / d, [-19.4, -7.4, -4.6], [-19.8, -5.8, -5.4], [-28.4, -5.6, -13], [-28.6, -5.0, -14], 22); }; },
  // 24 — Four hundred left shoes. Polished. In rows.
  //   Blocking: the shelves: row on row of left shoes, toes out, each with a paper tag; the lantern light slides along them.
  //   Camera: close tracking shot along the shelf wall, deep into it (lens 28).
  (S, cam) => { const E = W(S, cam, 'night'); const Ln = lantern(S); Ln.userData.L.intensity = 16; Ln.userData.L.distance = 40;
    return (t, d) => { E.update(t, cam); const z = lerp(-7, -22, sm(t, 0, d)); Ln.position.set(-25.4, -4.2, z - 3); E.key(-24, -3, z - 12, 0.8, 1, 0xffc878); C(cam, 0, [-25.9, -4.6, z], [-25.9, -4.6, z], [-29.6, -4.9, z - 6.5], [-29.6, -4.9, z - 6.5], 28); }; },
  // 25 — Each one had a name tag.
  //   Blocking: three shoes on one shelf, their tags readable: CAROL. THE MAYOR. BOB. Then an empty gap with a tag that says TRUDY.
  //   Camera: tight slide along the tags, stopping on the gap (lens 40).
  (S, cam) => { const E = W(S, cam, 'night'); const Ln = lantern(S); Ln.userData.L.intensity = 12; const Z0 = -3.0, Y = -5.1 + 0.07; const sh = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.14, 5.6), new THREE.MeshStandardMaterial({ color: 0x7a5a34, roughness: 0.9 })); sh.position.set(-29.2, -5.1, Z0 + 0.6); S.add(sh);
    [...NAMES, 'TRUDY'].forEach((n, i) => { const z = Z0 - 1.2 + i * 1.35; if (i < 3) { const s = shoe53(S, [0x2a6ad8, 0x1e1e22, 0x8a5a2a][i], 0.85); s.position.set(-29.2, Y, z); s.rotation.y = Math.PI / 2; s.userData.tag.visible = false; } const l = label53(n, { w: 1.15, h: 0.46, size: 0.62 }); l.position.set(-28.5, Y - 0.42, z); l.rotation.set(0, Math.PI / 2, (i - 1.5) * 0.05); S.add(l); });
    return (t, d) => { E.update(t, cam); const z = lerp(Z0 - 1.4, Z0 + 2.4, sm(t, 0, d * 0.8)); Ln.position.set(-26.4, -3.6, z + 1); C(cam, 0, [-24.2, -4.9, z + 0.4], [-24.2, -4.9, z + 0.4], [-29, -5.2, z + 0.25], [-29, -5.2, z + 0.25], 32); }; },
  // 26 — And the troll was talking to mine.
  //   Blocking: (a) Trudy on the ledge looks straight up, mouth open. (b) above the bridge: Gary is awake, holding one tiny red sneaker on his fist right in front of his face, gently, by lamplight.
  //   Camera: (a) high angle down on Trudy's lit face (lens 34); (b) wide from beyond the parapet up at the fist + face (lens 26).
  (S, cam) => { const E = W(S, cam, 'night'); const A = gary(S, 'happy', { k: 34 }); const T = trudy(S, 'gasp', [-26.6, G53.ledge, -7.4], 138); const Ln = lantern(S); const sh = shoe53(S, 0xd8342a, 1.2);
    return (t, d) => { E.update(t, cam); const [k, p] = seg(t, d, [0.42]); A.U(t, { rFwd: 108, rUp: -24, nod: 16, turn: -8 }); const f = fistTop(A, 2.7, -2.2); sh.position.set(f[0], f[1], f[2]); sh.rotation.y = 0.5; T.pose(ps(idle(t), { rFwd: 70, nod: -30, turn: 10 })); hold(Ln, T, 'R', -0.4); if (k === 0) E.key(-23.4, -2.2, -11, 1.4, 1, 0xffd8a0);
      if (k === 0) C(cam, p, [-22.6, -1.4, -12.2], [-23, -1.8, -11.6], [-26.6, -4.5, -7.4], [-26.6, -4.4, -7.4], 34); else C(cam, p, [-17, 3.4, 12], [-16, 4, 11], [-10, 7.4, -2], [-10, 7.8, -2], 26); }; },
  // 27 — "Evening, Trudy's shoe. How was your day?"
  //   Blocking: Gary, close, soft-eyed, talking to the little shoe on his fist; a tiny nod to it, like a bow.
  //   Camera: close on his face, the shoe in the lower foreground; slow push (lens 34).
  (S, cam) => { const E = W(S, cam, 'night'); const A = gary(S, 'softsmile', { k: 34 }); const sh = shoe53(S, 0xd8342a, 1.2);
    return (t, d) => { E.update(t, cam); A.U(t, { rFwd: 108, rUp: -24, nod: 12 + hn([[0.2, 0], [0.5, 8], [0.9, 0]], t), turn: -8, ...talk(t, 0.7) }); face(A, t, [[0, 'softsmile'], [d * 0.55, 'happy']]); const f = fistTop(A, 2.7, -2.2); sh.position.set(f[0], f[1], f[2]); sh.rotation.y = 0.5;
      C(cam, t / d, [-11.2, 7.6, 12.5], [-10.8, 7.8, 11.3], [-8.6, 8.0, -3], [-8.6, 8.1, -3], 34); }; },
  // 28 — The shoe didn't answer. He waited anyway.
  //   Blocking: (a) the shoe on the fist. Silence. A moth circles it. (b) Gary turns one enormous ear toward it, hopeful, and holds very still.
  //   Camera: (a) tight on the shoe (lens 40); (b) close on the tilted head (lens 34).
  (S, cam) => { const E = W(S, cam, 'night'); const A = gary(S, 'happy', { k: 34 }); const sh = shoe53(S, 0xd8342a, 1.2); const moth = new THREE.Mesh(new THREE.SphereGeometry(0.12, 6, 4), new THREE.MeshBasicMaterial({ color: 0xfff0c0 })); S.add(moth);
    return (t, d) => { E.update(t, cam); const [k, p] = seg(t, d, [0.45]); A.U(t, { rFwd: 108, rUp: -24, nod: 14, turn: k ? hn([[d * 0.45, -8], [d * 0.45 + 0.5, 30]], t) : -8, tilt: k ? -8 : 0 }); face(A, t, [[0, 'happy'], [d * 0.5, 'eager'], [d * 0.85, 'softsmile']]); const f = fistTop(A, 2.7, -2.2); sh.position.set(f[0], f[1], f[2]); sh.rotation.y = 0.5; moth.position.set(f[0] + Math.sin(t * 5) * 1.2, f[1] + 1.2 + Math.sin(t * 7) * 0.4, f[2] + Math.cos(t * 5) * 1.2);
      if (k === 0) C(cam, p, [f[0] - 1.5, f[1] + 1.2, f[2] + 7.5], [f[0] - 1.2, f[1] + 1.1, f[2] + 6.6], [f[0], f[1] + 0.5, f[2]], [f[0], f[1] + 0.5, f[2]], 40); else C(cam, p, [-11.6, 8, 12.4], [-11.2, 8.1, 11.6], [-8.4, 8.2, -3], [-8.4, 8.2, -3], 34); }; },
  // 29 — I left it there.
  //   Blocking: Trudy at the top of the ladder, just her head and shoulders above the parapet, lantern-lit. Her face softens. She sinks back down out of sight.
  //   Camera: from the deck looking out at her, the starry gorge behind; slow push (lens 36).
  (S, cam) => { const E = W(S, cam, 'night'); const T = trudy(S, 'stunned', [-27.6, -3.3, 5.4], 180); const Ln = lantern(S); allow(S, ['trudy', '*']);
    return (t, d) => { E.update(t, cam); T.root.position.y = -3.3 - sm(t, d * 0.6, d) * 2.4; T.pose(ps(idle(t), { rFwd: 100, lFwd: 100, turn: 14, nod: -6 })); face(T, t, [[0, 'stunned'], [d * 0.3, 'softsmile']]); Ln.position.set(-25.4, 0.2, 4.4); Ln.scale.setScalar(0.6); Ln.userData.L.intensity = 8; E.key(-26.6, 2.6, 2.6, 1.2, 1, 0xffc878);
      C(cam, t / d, [-29.3, 2.4, -1.2], [-29.1, 2.3, -0.2], [-27.6, 1.3, 5.4], [-27.6, 1.0, 5.4], 36); }; },
  // 30 — Next morning, the new bridge opened.
  //   Blocking: morning at the new bridge's end. The mayor snips a red ribbon with a huge flourish (it parts and flutters down); her cousin applauds; the crowd behind hops with excitement.
  //   Camera: medium low from the plaza, the rope bridge stretching away behind them (lens 24).
  (S, cam) => { const E = W(S, cam, 'morning', { newBridge: true, toll: ['TOLL TODAY', 'ONE SONG'] }); E.focus(34, 6); const M = mayor(S, 'gleeful', [35.6, 0, G53.nbZ - 1.8], 56), Dn = mk(S, DENTIST, 'dentist', 'cheese', [36.6, 0, G53.nbZ + 3.8], 110); const rm = new THREE.MeshStandardMaterial({ color: 0xe02a2a, side: THREE.DoubleSide }); const r1 = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.4, 1.9), rm), r2 = r1.clone(); S.add(r1, r2); const P = [0, 1, 2, 3].map(i => towns(S, i + 4, 'gleeful', [40.4 + (i % 2) * 4.6, 0, -0.5 + Math.floor(i / 2) * 4.6], 60)); const sp = burst44(S, 40, 0xffe070);
    return (t, d) => { E.update(t, cam); const cut = d * 0.5; M.pose(ps(idle(t), hit([[0, { rUp: 150 }], [cut - 0.15, { rUp: 150 }], [cut, { rFwd: 80, rUp: -20, lean: 10 }], [cut + 0.4, { rUp: 150, lUp: 150 }]], t))); Dn.pose(ps(idle(t), { rFwd: 80 + Math.sin(t * 16) * 14, lFwd: 80 - Math.sin(t * 16) * 14, rUp: -20, lUp: -20 }));
      const u = Math.max(0, t - cut); r1.position.set(33.6, 2.6 - u * u * 6, G53.nbZ - 0.95 - u); r2.position.set(33.6, 2.6 - u * u * 6, G53.nbZ + 0.95 + u); r1.rotation.x = u * 3; r2.rotation.x = -u * 3; sp(t, [33.6, 2.6, G53.nbZ], cut, { speed: 6, size: 0.5 }); P.forEach((a, i) => a.pose(ps({ lLeg: 50, bob: Math.abs(Math.sin(t * 7 + i)) * 0.4 }, t > cut ? { rUp: 150, lUp: 150 } : { rUp: 20, lUp: 20 })));
      C(cam, t / d, [43.6, 2.8, 15.4], [42.6, 3.1, 15], [34.4, 3.4, G53.nbZ - 0.6], [34, 3.6, G53.nbZ - 0.6], 24); }; },
  // 31 — The whole town marched across. Nobody looked down.
  //   Blocking: the rope bridge, sagging under a single file of twenty townsfolk marching away with their chins up. Behind them, over the old bridge, Gary watches every one of them go by; his head turns to follow.
  //   Camera: wide from in front, the march in the foreground, the giant behind; drift with the march (lens 22).
  (S, cam) => { const E = W(S, cam, 'morning', { newBridge: true, toll: ['TOLL TODAY', 'ONE SONG'] }); const A = gary(S, 'frown'); const cr = crowd33(S, 20, { seed: 5 });
    return (t, d) => { E.update(t, cam); cr.update(t, (i) => { const x = 16 - i * 2.5 + (-t * 3.2) + 14; return x < -29 || x > 29 ? null : ({ x, y: E.nb.y(x) + 0.08, z: G53.nbZ, ry: -Math.PI / 2, arms: Math.sin(t * 7 + i) * 28, bob: Math.abs(Math.sin(t * 7 + i)) * 0.12, nod: -12 }); });
      A.U(t, { rFwd: 30, ...glook(A, [lerp(10, -12, t / d), 2, 8], 0.8) }); face(A, t, [[0, 'frown'], [d * 0.6, 'tearful']]); C(cam, t / d, [5, 7.6, 35], [2.5, 7.9, 33.5], [-5, 3.6, 4], [-6, 3.8, 4], 22); }; },
  // 32 — The troll changed his sign.
  //   Blocking: his fist comes up slowly to the chalkboard and wipes it, once. He looks at it. He looks at the other bridge.
  //   Camera: medium on the board and the arm, from the deck (lens 30).
  (S, cam) => { const E = W(S, cam, 'morning', { newBridge: true, toll: ['TOLL TODAY', 'ONE SONG'] }); const A = gary(S, 'frown');
    return (t, d) => { E.update(t, cam); const w = d * 0.5; E.toll(t < w ? ['TOLL TODAY', 'ONE SONG'] : ['TOLL TODAY', 'NOTHING']); const s = hn([[w - 0.35, 0], [w, 1], [w + 0.4, 0]], t, x => x * x * (3 - 2 * x)); A.U(t, { rFwd: 60 + s * 50, rUp: 10 + s * 28, ...glook(A, t < d * 0.8 ? [-21, 5, -3] : [0, 2, 20], 0.5) });
      C(cam, t / d, [-15.6, 4.6, 8.4], [-16.4, 4.8, 7.6], [-20.6, 4.7, -4], [-20.8, 4.7, -4], 30); }; },
  // 33 — Toll today, nothing.
  //   Blocking: (a) the board, close: TOLL TODAY · NOTHING. (b) Gary, hopeful, eyes flicking left and right along his empty bridge.
  //   Camera: (a) push on the board (lens 40); (b) close on his face (lens 34).
  (S, cam) => { const E = W(S, cam, 'morning', { newBridge: true, toll: ['TOLL TODAY', 'NOTHING'] }); const A = gary(S, 'eager');
    return (t, d) => { E.update(t, cam); const [k, p] = seg(t, d, [0.5]); A.U(t, { ...GATE, turn: Math.sin(t * 2.6) * 26 }); face(A, t, [[0, 'eager'], [d * 0.85, 'frown']]);
      if (k === 0) C(cam, p, [-20.4, 4.8, 9.4], [-20.8, 4.8, 8.0], [-21.3, 4.8, -4], [-21.4, 4.8, -4], 30); else gcu(cam, p, { sx: 2.5, y: 7.2, lens: 34 }); }; },
  // 34 — Still, nobody came.
  //   Blocking: the old bridge, empty end to end. One leaf skitters across the cobbles. The giant behind it, shoulders down, staring at the far bank.
  //   Camera: wide from the front, slowly pulling back and up so he gets smaller (lens 22).
  (S, cam) => { const E = W(S, cam, 'golden', { newBridge: true, toll: ['TOLL TODAY', 'NOTHING'] }); S.userData.creep = -1; const A = gary(S, 'frown'); const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.04, 0.3), new THREE.MeshStandardMaterial({ color: 0xd8822a })); S.add(leaf);
    return (t, d) => { E.update(t, cam); A.U(t, { rFwd: 24, nod: 14, lean: 4, turn: -14 }); leaf.position.set(6 - t * 4, 0.2 + Math.abs(Math.sin(t * 5)) * 0.4, 1 + Math.sin(t * 2)); leaf.rotation.set(t * 5, t * 3, 0); C(cam, t / d, [4, 12, 34], [7, 15, 40], [-5, 3, 0], [-5, 3.4, 0], 22); }; },
  // 35 — I drove the first bus across.
  //   Blocking: the bus creeps onto the rope bridge, exactly as wide as the planks, which bow under it; Trudy grips the wheel, eyes huge; the ropes creak tight.
  //   Camera: low from in front of the bus on the bridge line, tracking back as it comes (lens 24); the old bridge + the giant watching behind.
  (S, cam) => { const E = W(S, cam, 'golden', { newBridge: true, toll: ['TOLL TODAY', 'NOTHING'] }); const A = gary(S, 'worried'); const R = busRig(S, 'nervous', { pax: 3 }); E.focus(8, 8);
    return (t, d) => { E.update(t, cam); const x = lerp(25, 12, t / d); R.at(x, G53.nbZ, E.nb.y(x) + 0.1 + Math.sin(t * 9) * 0.05); R.B.g.rotation.z = Math.sin(t * 3) * 0.03; R.A.pose(ps(DRIVE, { bob: Math.sin(t * 22) * 0.02, turn: Math.sin(t * 2) * 10 })); R.P.forEach((a, i) => a.pose(ps(SIT, { rUp: 30, lUp: 30, turn: Math.sin(t * 3 + i) * 30 }))); A.U(t, { rFwd: 30, ...glook(A, [x, 2, 8], 0.8) });
      C(cam, t / d, [x - 13, 2.0, G53.nbZ + 8.4], [x - 13, 2.4, G53.nbZ + 7.6], [x - 3, 3.2, G53.nbZ - 1], [x - 3, 3.4, G53.nbZ - 1], 24); }; },
];
