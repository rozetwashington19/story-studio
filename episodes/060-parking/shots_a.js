// Episode 060 — I Booted a Spaceship — lines 2–22: the rule, the landing, the conqueror, the tickets.
import * as THREE from 'three';
import { idle, walk, run, D, camPath as CP, seg, hit, talk, lookAt, anticipate, pinky, sitOn, SIT, aura44, car60, limo60, ambulance60, cart60, tank60, float60, lawnchair60, pole60, ticket60, beam60, label55 } from '../../engine/kit.js';
import { W, bern, zub, mom, mayor, statue, towns, mk, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hw, hn, sml, shake, look, face, hand, hold, allow, sparks, puff, slips, BOOK, WRITE, SOLDIER, EMT, BRIDE, GROOM, P60, U60, VIO60, YEL60, AMB60 } from './common.js';

export const C = (cam, p, ...a) => CP(cam, clamp01(p), ...a);
export const ZP = [2.6, 0, 12.5], BP = [-4.6, 0, 15];
const _up = new THREE.Vector3(0, 1, 0), _d = new THREE.Vector3();
// aim(obj, a, b): put obj at a with its +y axis pointing at b (poles, flags)
export const aim = (obj, a, b) => { obj.position.set(a[0], a[1], a[2]); _d.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(); obj.quaternion.setFromUnitVectors(_up, _d); };
// tix(U, n): n tickets plastered over the saucer's canopy glass (children of the saucer, so they lift off with it)
export const tix = (U, n) => [...Array(n)].map((_, i) => { const t = ticket60(0.82); const r = (k) => Math.abs((Math.sin((i + 1) * 12.9898 * k) * 43758.5453) % 1); t.position.set(i < 4 ? -2.4 + i * 1.6 : -4.2 + r(1) * 8.4, i < 4 ? 10.85 : 9.75 + r(2) * 2.1, 21.1 + i * 0.012); t.rotation.z = (r(3) - 0.5) * (i < 4 ? 0.3 : 0.9); U.add(t); return t; });
const flutter = (T, t) => T.forEach((m, i) => { m.rotation.x = Math.sin(t * 5 + i * 1.7) * 0.1; });
// the standard pair under the front of the saucer: Bernice (left) and Zub (right), looking at each other
const duo = (S, cam, o = {}, fb = 'flat', fz = 'zeye') => { const E = W(S, cam, { ufo: true, ...o }); E.focus(0, 12); const A = bern(S, fb, BP, 58), Z = zub(S, fz, ZP, -38); return { E, A, Z }; };
const eyes = (A, B, k = 0.5) => look(lookAt(A, hd(B)), k);
const night = (E, k = 1) => { E.key(-3, 7, 24, 2.4 * k, 0, 0xffe2c0, 46); };

export const SHOTS_A = [
  // 2 — Park badly in my town, and I will find you.
  //   Blocking: POV from the driver's seat of a car parked on the pavement, nose at City Hall. Frame 0: Bernice is already at the windshield, glaring in; she winds up and SLAPS a ticket onto the glass, right over the lens.
  //   Camera: inside the car (dashboard, wheel, mirror, pine tree), a small push toward her (lens 24).
  (S, cam) => { const E = W(S, cam); E.focus(-8, -16); const A = bern(S, 'stern', [-7.3, 0, -17.6], -6); const dk = new THREE.MeshStandardMaterial({ color: 0x1c1c22, roughness: 0.6 });
    const g = new THREE.Group(); g.position.set(-8, 0, -13.2); S.add(g); const bx = (w, h, d, x, y, z, rz = 0, m = dk) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.rotation.z = rz; g.add(o); return o; };
    bx(7, 1.1, 1.4, 0, 2.2, -0.9); bx(0.3, 3.4, 0.3, -2.7, 4.0, -1.3, 0.34); bx(0.3, 3.4, 0.3, 2.7, 4.0, -1.3, -0.34); bx(6, 0.4, 0.6, 0, 5.55, -0.9); bx(1.3, 0.42, 0.1, 0.2, 5.0, -0.5, 0, new THREE.MeshStandardMaterial({ color: 0x8a9aa8, metalness: 0.8, roughness: 0.2 }));
    const wh = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.11, 8, 24), dk); wh.position.set(-1.5, 2.75, -0.1); wh.rotation.x = -0.5; g.add(wh); const pine = bx(0.12, 0.2, 0.03, 0.2, 4.72, -0.5, 0, new THREE.MeshStandardMaterial({ color: 0x2a8a3a })); const wip = bx(2.6, 0.08, 0.08, 0.6, 2.95, -1.5, 0.12);
    const tk = ticket60(0.85); S.add(tk); const TS = 0.95;
    return (t, d) => { E.update(t); const k = hn([[TS - 0.16, 0], [TS, 1]], t, x => x * x); A.pose(ps(idle(t), anticipate(t, TS - 0.2, 1.4), hit([[0, { rFwd: 40, rUp: 60, lean: -4 }], [TS - 0.2, { rFwd: 20, rUp: 120, lean: -8 }], [TS, { rFwd: 96, rUp: -8, lean: 20, nod: 6 }], [TS + 0.5, { rFwd: 92, rUp: -8, lean: 16, nod: 4 }]], t), { lFwd: 52, lUp: -12 })); A.H(); face(A, t, [[0, 'stern'], [TS + 0.25, 'smug']]);
      const h = hand(A, 'R'); const tp = lerp3([h[0], h[1] + 0.4, h[2] + 0.3], [-8.5, 3.45, -14.72], k); tk.position.set(...tp); tk.rotation.set(0, 0, lerp(0.6, -0.12, k)); pine.rotation.z = Math.sin(t * 2.4) * 0.2 + (t > TS ? Math.sin((t - TS) * 22) * 0.4 * Math.exp(-(t - TS) * 4) : 0); wip.rotation.z = 0.12;
      C(cam, t / d, [-8.2, 3.9, -11.7], [-8.1, 3.9, -12.3], [-7.6, 4.3, -17], [-7.5, 4.3, -17], 24); shake(cam, t, TS, 0.5, 0.4); }; },
  // 3 — I've ticketed an ambulance. A parade float.
  //   Blocking: (a) outside the CLINIC: lights flashing, the ticket already under the wiper; Bernice walks off toward us writing the next one, the EMT behind her throws both arms up. (b) the Founders' Day float rolls by; Bernice walks beside it and plants a ticket on the giant gold star with her reach pole; the man waving on the float stops mid-wave.
  //   Camera: (a) medium, pulling back with her (lens 28); (b) low tracking 3/4, lots of sky (lens 24).
  (S, cam) => { const E = W(S, cam); const amb = ambulance60(); amb.position.set(82, 0, -8.4); S.add(amb); const tk = ticket60(0.8); tk.position.set(87.9, 3.3, -6.15); tk.rotation.set(0, 0.5, 0.2); S.add(tk);
    const A = bern(S, 'flat', [86, 0, -2], 12), M = mk(S, EMT, 'emt', 'appalled', [81.4, 0, -3.8], 40);
    const fl = float60('star', "FOUNDERS' DAY"); S.add(fl); const R = towns(S, 3, 'cheerful', [0, 2.8, 8], 0), P = pole60(5.6); S.add(P);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.47]); const a = k === 0; amb.visible = tk.visible = M.root.visible = a; fl.visible = R.root.visible = P.visible = !a;
      if (a) { E.focus(84, -4); amb.userData.flash(t); const w = walk(t, 1.1, 26); place(A, 86.6 + p * 0.5, 0, -1.6 + p * 2.4, 12); A.pose(ps(w, WRITE(t))); A.H(); M.pose(ps(idle(t), hit([[0, { rUp: 10, lUp: 10 }], [0.3, { rUp: 120, lUp: 120 }], [0.9, { rUp: 60, lUp: 60 }]], t), look(lookAt(M, [87.9, 3.3, -6]), 0.8))); face(M, t, [[0, 'appalled'], [0.8, 'yell']]);
        C(cam, p, [90.4, 3.3, 13], [91, 3.4, 15], [84, 3.9, -3], [84.2, 3.9, -2.6], 26); }
      else { const u = t - d * 0.47; const x = -40 + u * 2.2; E.focus(x, 10); fl.position.set(x, 0, 8); fl.userData.bob(t); place(R, x + 3.6, 2.8, 8, 20); const star = [x - 1.5, 7.6, 8.5]; place(A, x + 1.4, 0, 13.4, 90); const w = walk(t, 1.0, 24); const up = hn([[0.1, 0], [0.45, 1]], u);
        A.pose(ps(w, { rFwd: 150, rUp: 10, turn: -52, nod: -6, lean: 2 }, BOOK)); A.H(); face(A, u, [[0, 'determined'], [0.5, 'flat']]); const h = hand(A, 'R'); aim(P, h, lerp3([h[0] - 0.6, h[1] + 5.6, h[2] - 0.6], star, up)); P.scale.y = Math.hypot(star[0] - h[0], star[1] - h[1], star[2] - h[2]) / 6.35 * (0.8 + 0.2 * up);
        R.pose(ps(idle(t), u < 0.5 ? { rUp: 140 + Math.sin(t * 9) * 14 } : { rUp: 60 }, look(lookAt(R, star), u < 0.5 ? 0 : 0.9))); face(R, u, [[0, 'cheerful'], [0.55, 'appalled']]);
        C(cam, p, [x + 9.5, 1.9, 23], [x + 10.4, 2.0, 22], [x + 0.4, 5.4, 9.5], [x + 1.4, 5.4, 9.5], 24); } }; },
  // 4 — A wedding limo. During the kiss.
  //   Blocking: outside the CHAPEL: bride and groom lean in, eyes shut; Bernice rises between them from behind the limo and slides a ticket exactly between their faces. They open their eyes on it.
  //   Camera: (a) wide with the steeple and the JUST MARRIED limo (lens 26); (b) tight on the ticket between two faces, Bernice soft behind (lens 40).
  (S, cam) => { const E = W(S, cam); E.focus(64, -4); const lm = limo60(); lm.position.set(64, 0, -8.8); S.add(lm); const Br = mk(S, BRIDE, 'bride', 'blush', [62.3, 0, -2.4], 82), Gr = mk(S, GROOM, 'groom', 'blush', [65.7, 0, -2.4], -82), A = bern(S, 'flat', [64, 0, -5.4], 0, { book: false }); const tk = ticket60(0.95); S.add(tk); allow(S, ['bride', 'groom'], ['bernice', 'bride'], ['bernice', 'groom']);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.5]); const TK = d * 0.4; const ln = sm(t, 0.1, TK - 0.1); const open = t > TK + 0.25;
      Br.pose(ps(idle(t), { lean: 13 * ln, nod: -4, rFwd: 30 * ln, lFwd: 30 * ln }, open ? { lean: -6, turn: -30 } : {})); Gr.pose(ps(idle(t, 1, 2), { lean: 13 * ln, nod: -4, rFwd: 30 * ln, lFwd: 30 * ln }, open ? { lean: -6, turn: 30 } : {})); face(Br, t, [[0, 'blush'], [0.3, 'beam'], [TK + 0.25, 'bugeyes']]); face(Gr, t, [[0, 'blush'], [0.4, 'beam'], [TK + 0.32, 'stunned']]);
      A.pose(ps(idle(t, 0.5), hit([[TK - 0.3, { rFwd: 30 }], [TK, { rFwd: 96, rUp: -20, lean: 24 }]], t))); const h = hand(A, 'R'); tk.position.set(lerp(h[0], 64, sm(t, TK - 0.3, TK)), lerp(h[1] + 0.5, 4.5, sm(t, TK - 0.3, TK)), -2.3); tk.rotation.set(0, 0, 0); tk.visible = t > TK - 0.4;
      if (k === 0) C(cam, p, [65.6, 3.2, 13.5], [65.2, 3.4, 11.8], [64, 4.6, -3], [64, 4.5, -3], 26); else C(cam, p, [64.5, 4.5, 5.6], [64.3, 4.5, 4.9], [64, 4.5, -2.6], [64, 4.5, -2.6], 40); }; },
  // 5 — And my own mother. Twice.
  //   Blocking: outside MOM'S DINER, her pink car over the line. Mom stares at the ticket in her hand, then at her daughter. "Twice." — Bernice holds out the second one without blinking.
  //   Camera: (a) two-shot 3/4 (lens 24); (b) close on Mom past the second ticket (lens 34).
  (S, cam) => { const E = W(S, cam); E.focus(-64, -4); const car = car60(0xf07ab0); car.position.set(-64.6, 0, -8.2); car.rotation.y = 0.14; S.add(car); const M = mom(S, 'appalled', [-66.4, 0, -2.6], 34), A = bern(S, 'flat', [-61.2, 0, -2.4], -36); const t1 = ticket60(0.7), t2 = ticket60(0.7); S.add(t1, t2);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.52]); const T2 = d * 0.6;
      M.pose(ps(idle(t), { rFwd: 62, rUp: -10 }, hit([[0, { nod: 18 }], [0.5, { nod: -4, turn: 34 }]], t), t > T2 ? { lUp: 40, lean: -6 } : {})); hold(t1, M, 'R', 0.5, 0, 0.1); t1.rotation.y = 34 * D; face(M, t, [[0, 'appalled'], [0.55, 'furious'], [T2 + 0.15, 'gasp']]);
      A.pose(ps(idle(t, 1, 3), BOOK, hit([[T2 - 0.25, { rFwd: 10 }], [T2, { rFwd: 86, rUp: 12 }]], t), look(lookAt(A, hd(M)), 0.6))); A.H(); t2.visible = t > T2 - 0.25; hold(t2, A, 'R', 0.5, 0, 0.1); t2.rotation.y = -36 * D;
      if (k === 0) C(cam, p, [-62.6, 3.4, 15.6], [-63, 3.5, 14.2], [-63.8, 4.0, -2.5], [-63.8, 4.0, -2.5], 24); else faceCam(cam, p, hw(M), 34, { dist: 7.6, lens: 34, side: -0.6, up: 0.1 }); }; },
  // 6 — I'm Bernice. Parking enforcement. The most hated woman in Plainview.
  //   Blocking: (a) low hero angle, golden sky and the clock tower behind her: she taps her badge. (b) she walks the south pavement and three townsfolk see her coming, gasp and bolt. (c) close on her writing, not even looking up, while one of them shakes a fist from behind a tree.
  //   Camera: (a) low push (lens 28); (b) wide from the green (lens 24); (c) close 3/4 tracking (lens 34).
  (S, cam) => { const E = W(S, cam); const A = bern(S, 'stern', [0, 0, 14], 12); const P = [[8.6, 24.4], [12.9, 25.6], [17.2, 23.6]].map(([x, z], i) => towns(S, i + 1, 'happy', [x, 0, z], -90)); const F = towns(S, 6, 'grumpy', [-36.6, 0, 37.4], 60);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.36, 0.7]); P.forEach(B => { B.root.visible = k === 1; }); F.root.visible = k === 2;
      if (k === 0) { E.focus(0, 14); place(A, 0, 0, 14, 12); A.pose(ps(idle(t), BOOK, hit([[0.15, { rFwd: 0 }], [0.45, { rFwd: 104, rUp: -36 }], [0.7, { rFwd: 96, rUp: -36 }], [0.85, { rFwd: 104, rUp: -36 }]], t), talk(t, 0.7), { nod: -4 })); A.H(); face(A, t, [[0, 'stern'], [d * 0.24, 'smug']]); C(cam, p, [1.9, 1.7, 21.6], [1.6, 1.9, 20.6], [0, 5.3, 14], [0, 5.5, 14], 28); }
      else if (k === 1) { const u = t - d * 0.36; E.focus(6, 24); place(A, 1.2 + u * 3.0, 0, 24.6, 90); A.pose(ps(walk(t, 1.15, 28), WRITE(t), { nod: 6, turn: 30 })); A.H(); face(A, t, [[0, 'flat']]);
        P.forEach((B, i) => { const t0 = 0.25 + i * 0.16, r = ramp(u, t0, t0 + 0.25), go = Math.max(0, u - t0 - 0.2); B.root.rotation.y = lerp(-90, 90, sm(u, t0, t0 + 0.3)) * D; B.root.position.x = [8.6, 12.9, 17.2][i] + go * go * 9; B.pose(ps(go > 0 ? run(t + i, 1.9, 48) : idle(t, 1, i), r > 0 && go <= 0 ? { rUp: 60, lUp: 60, lean: -8 } : {})); face(B, u, [[0, 'happy'], [t0, i === 1 ? 'terror' : 'gasp']]); });
        C(cam, p, [8.4, 2.4, 10.6], [9.4, 2.6, 11.4], [6.4, 3.7, 24.6], [8, 3.7, 24.6], 22); }
      else { const u = t - d * 0.7; E.focus(-32, 30); place(A, -32 + u * 2.6, 0, 30, 68); A.pose(ps(walk(t, 1.0, 22), WRITE(t))); A.H(); face(A, t, [[0, 'unimpressed']]); F.pose(ps(idle(t), { rUp: 130 + Math.sin(t * 11) * 16, lean: 8 })); face(F, t, [[0, 'grumpy'], [d * 0.85, 'scold']]); faceCam(cam, p, hd(A), 68, { dist: 7.4, lens: 34, side: -1.3, up: 0, push: 0.3 }); } }; },
  // 7 — Tuesday at noon, the sky went dark.
  //   Blocking: Main Street from the road. A round shadow slides down the street and swallows it; the rim of something enormous crosses the sky over the clock tower. Bernice (foreground) and five neighbours look up one after another. Crowd on the pavement.
  //   Camera: low and wide, tilting up to the thing (lens 21). SCALE SHOT.
  (S, cam) => { const E = W(S, cam, { ufo: true, landed: false, crowd: 16 }); E.focus(0, 10); const U = E.ufo; const A = bern(S, 'flat', [1.0, 0, 18], 8); const P = [[6.2, 12.6], [9.8, 17], [-4.8, 11], [13.6, 11], [-8.4, 15]].map(([x, z], i) => towns(S, i + 2, 'happy', [x, 0, z], [-20, 30, 10, -30, 25][i]));
    E.crowdFn = (i, t, inf) => ({ x: -42 + i * 5.6 + Math.sin(i * 7) * 1.4, z: -15.4 - (i % 3) * 1.6, ry: 0, nod: -26 * sm(t, 0.5 + (i % 5) * 0.1, 1.1 + (i % 5) * 0.1), bob: Math.abs(Math.sin(t * 2 + inf.ph)) * 0.04 });
    return (t, d) => { const k = sm(t, 0.15, d * 0.8); U.position.set(0, 44, lerp(-190, -6, k)); U.rotation.y = t * 0.2; E.shade(k, 0, lerp(-150, 4, k), 30); E.update(t);
      [A, ...P].forEach((B, i) => { const t0 = 0.45 + i * 0.13, r = sm(t, t0, t0 + 0.3); B.pose(ps(idle(t, 1, i), i === 0 ? WRITE(t, 1 - r) : {}, { nod: -30 * r - (i === 0 ? 16 * r : 0), lean: -4 * r }, i > 0 && i % 2 ? { rFwd: 120 * r, rUp: -20 * r } : {})); face(B, t, [[0, i === 0 ? 'flat' : 'happy'], [t0 + 0.1, i === 0 ? 'suspicious' : i % 2 ? 'gasp' : 'worried']]); }); A.H();
      C(cam, t / d, [5.2, 1.5, 28.5], [4.6, 1.7, 27.4], [0.4, 6.2, 10], [0, 13, 4], 21); }; },
  // 8 — A spaceship the size of the mall landed on Main Street.
  //   Blocking: (a) from the town green: the saucer comes down on the street in front of City Hall, neighbours sprinting toward us; touchdown, dust. (b) ground level by a landing pad: it slams down an arm's length from a parking meter.
  //   Camera: (a) wide, low, shake on touchdown (lens 20) SCALE; (b) ground-level, pad fills the frame (lens 24).
  (S, cam) => { const E = W(S, cam, { ufo: true, landed: false }); E.focus(0, 6); const U = E.ufo; const P = [[-7, 24], [-1.5, 28], [4.5, 25], [10, 29], [-12, 30]].map(([x, z], i) => towns(S, i + 2, 'terror', [x, 0, z], 0)); const d1 = puff(S, 26), d2 = puff(S, 18), gv = sparks(S, 0xb8a888, 30);
    return (t, d) => { const [k, p] = seg(t, d, [0.58]); E.shade(1, 0, 0, 24); const TL = d * 0.4; let y;
      if (k === 0) { y = 46 * Math.pow(1 - ramp(t, -0.3, TL), 1.7) - 0.35 * Math.sin(ramp(t, TL, TL + 0.35) * Math.PI); U.position.set(0, Math.max(y, -0.2), 0); E.update(t, { power: 1 - ramp(t, TL - 0.2, TL + 0.3) }); P.forEach((B, i) => { B.root.visible = true; B.root.position.z = [24, 28, 25, 29, 30][i] + t * (7 + i); B.pose(ps(run(t + i * 0.3, 1.9, 50), { rUp: 30, lUp: 30 })); }); d1(t, [0, 0.3, 4], TL, 30, 1.4);
        C(cam, p, [-24, 2.2, 78], [-22, 2.6, 74], [0, 16, 0], [0, 9, 0], 20); shake(cam, t, TL, 2.2, 0.8); }
      else { const u = t - d * 0.58, TL2 = 0.34; y = 9 * Math.pow(1 - ramp(u, -0.1, TL2), 1.5) - 0.3 * Math.sin(ramp(u, TL2, TL2 + 0.3) * Math.PI); U.position.set(0, y, 0); E.update(t, { power: 1 - ramp(u, TL2 - 0.1, TL2 + 0.3) }); P.forEach(B => { B.root.visible = false; }); gv(u, [-11, 0.4, 9.5], TL2, 9, 0.7);
        C(cam, p, [-17.5, 0.9, 17.5], [-17, 1.1, 16.6], [-11, 2.4, 9.5], [-11, 3.4, 9.5], 24); shake(cam, u, TL2, 2.4, 0.7); } }; },
  // 9 — Across nine spaces. And a fire hydrant.
  //   Blocking: (a) under the saucer, looking along the parking lane: white stall lines running away under the belly, a pad sitting in two of them, the row of meters. (b) the hydrant, flattened under a pad and spraying; Bernice walks up on the pavement, looks at it, looks at the ship, opens her book.
  //   Camera: (a) low dolly along the stalls (lens 20); (b) ground-level on the hydrant, Bernice above it (lens 28).
  (S, cam) => { const E = W(S, cam, { ufo: true }); const A = bern(S, 'appalled', [16.4, 0, -16], -20);
    return (t, d) => { E.update(t); E.shade(0.5); const [k, p] = seg(t, d, [0.46]);
      if (k === 0) { E.focus(0, -8); E.key(-14, 5, -4, 3, 0, 0xffe2c0, 50); C(cam, p, [-27, 3.2, -4.6], [-23.6, 2.6, -5.4], [0, 1.5, -8.8], [0, 1.5, -8.8], 20); }
      else { const u = t - d * 0.46; E.focus(14, -12); E.key(17, 5, -6, 3, 0, 0xffe2c0, 40); A.pose(ps(idle(t), BOOK, { nod: 22 }, hit([[0.35, { nod: 0 }], [0.6, { nod: -42 }], [0.95, { nod: -10 }]], u), u > 0.95 ? WRITE(t) : {})); A.H(); face(A, u, [[0, 'appalled'], [0.6, 'suspicious'], [0.95, 'stern']]);
        C(cam, p, [18.6, 1.3, -3.4], [18.0, 1.5, -4.4], [14.4, 2.6, -12.6], [14.6, 3.3, -13.4], 28); } }; },
  // 10 — Everybody ran. I checked my watch.
  //   Blocking: (a) six neighbours sprint straight at the lens, the saucer filling the street behind them. (b) the road is empty except Bernice, who lifts her wrist and reads the time; one last runner whips past her.
  //   Camera: (a) low, pulling back (lens 24); (b) medium 3/4, push (lens 30).
  (S, cam) => { const E = W(S, cam, { ufo: true }); E.focus(0, 22); const P = [[-6.5, 24], [-2.2, 21], [2.2, 23.6], [6.6, 21.5], [-10.8, 21], [10.8, 24.6]].map(([x, z], i) => towns(S, i + 1, ['terror', 'yell', 'gasp'][i % 3], [x, 0, z], 0)); const A = bern(S, 'unimpressed', BP, 30); const L = towns(S, 8, 'terror', [-20, 0, 19], 90);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.44]); P.forEach(B => { B.root.visible = k === 0; }); A.root.visible = L.root.visible = k === 1; if (A.book) A.book.visible = k === 1;
      if (k === 0) { P.forEach((B, i) => { B.root.position.z = [24, 21, 23.6, 21.5, 21, 24.6][i] + t * (6.5 + (i % 3)); B.pose(ps(run(t + i * 0.37, 1.9, 50), { rUp: 40 + (i % 2) * 90, lUp: 40 + ((i + 1) % 2) * 90, lean: 6 })); }); C(cam, p, [0.6, 1.9, 38], [0.8, 2.1, 43], [0, 5.2, 18], [0, 5.6, 18], 24); }
      else { const u = t - d * 0.44; A.pose(ps(idle(t), BOOK, hit([[0.1, { rFwd: 0 }], [0.5, { rFwd: 98, rUp: -34, nod: 20, turn: -14 }]], u))); A.H(); face(A, u, [[0, 'unimpressed'], [1.2, 'eyebrow']]); L.root.position.x = -16 + u * 26; L.pose(run(t, 2, 52));
        faceCam(cam, p, hd(A), 30, { dist: 9.4, lens: 30, side: 1.0, up: -0.6, look: -0.5 }); } }; },
  // 11 — The door opened. Out came something green, with one giant eye.
  //   Blocking: (a) under the belly: the hatch irises open, violet light pours down and pools on the road. (b) a caped figure rides the beam down, arms folded. (c) the face: one enormous violet eye, half a lid, a smirk.
  //   Camera: (a) low, looking up into the hatch (lens 24); (b) medium-wide, low (lens 26); (c) close, low, push (lens 38).
  (S, cam) => { const E = W(S, cam, { ufo: true }); E.focus(0, 8); const U = E.ufo; const Z = zub(S, 'zeye', [0, 9, 6], 0); const au = aura44(S, 60, VIO60);
    return (t, d) => { E.update(t); E.shade(0.6); const [k, p] = seg(t, d, [0.3, 0.66]); const bk = sm(t, 0.15, 0.8); U.userData.beam(k === 2 ? 0.35 : k === 1 ? 0.5 : bk); U.userData.hatch.scale.setScalar(0.3 + 0.7 * bk); const T1 = d * 0.3, T2 = d * 0.66; const y = 8.6 * (1 - sm(t, T1 - 0.2, T2 - 0.1)); Z.root.visible = t > T1 - 0.2; place(Z, 0, y, 6, 0);
      Z.pose(ps(idle(t, 0.6), { rFwd: 46, lFwd: 46, rUp: -34, lUp: -34, nod: 4 })); au(t, [0, y, 6], bk * 0.9, 3.4, 8);
      if (k === 0) C(cam, p, [-3.4, 1.2, 21], [-2.6, 1.3, 18.6], [0, 6.6, 6], [0, 6.9, 6], 24);
      else if (k === 1) C(cam, p, [7.5, 1.8, 22], [6.4, 2.0, 20.6], [0, 5.6, 6], [0, 4.2, 6], 26);
      else { face(Z, t, [[0, 'zeyeflat'], [T2 + 0.45, 'zeye']]); faceCam(cam, p, hw(Z), 0, { dist: 7.6, lens: 38, side: 0.9, up: -0.9, look: -0.1, push: 1.2 }); } }; },
  // 12 — "People of Earth. Your planet is mine."
  //   Blocking: (a) Zub throws his arms wide under his ship, cape out, violet motes rising. (b) over his shoulder: the whole street is empty — except one small woman in a yellow vest, writing something down, against the sunset.
  //   Camera: (a) low hero angle (lens 26); (b) over the shoulder toward the sun (lens 26). BACKLIT SHOT.
  (S, cam) => { const E = W(S, cam, { ufo: true }); E.focus(0, 14); const Z = zub(S, 'zeyetalk', ZP, 0), A = bern(S, 'flat', [-1.6, 0, 26], 176); const au = aura44(S, 50, VIO60);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.56]); Z.pose(ps(idle(t), anticipate(t, 0.3), hit([[0.05, { rUp: 10, lUp: 10 }], [0.4, { rUp: 112, lUp: 112, nod: -12, lean: -6 }], [d * 0.5, { rUp: 100, lUp: 100, nod: -8, lean: -4 }]], t), talk(t))); au(t, ZP, 0.8, 3, 7);
      A.pose(ps(idle(t), WRITE(t))); A.H();
      if (k === 0) { face(Z, t, [[0, 'zeyetalk']]); C(cam, p, [4.8, 1.5, 23.6], [4.4, 1.7, 22.4], [2.6, 5.2, 12.5], [2.6, 5.4, 12.5], 26); }
      else { face(Z, t, [[0, 'zeye']]); C(cam, p, [0.7, 6.3, 4.4], [0.6, 6.1, 5.2], [-1.4, 3.6, 26], [-1.4, 3.7, 26], 22); } }; },
  // 13 — "Sir. This is a two hour zone."
  //   Blocking: Bernice, 3/4 to Zub, taps the 2 HOUR PARKING sign beside her with her pen arm. Deadpan.
  //   Camera: close 3/4, push; the sign over her shoulder (lens 34).
  (S, cam) => { const { E, A, Z } = duo(S, cam); const sg = new THREE.Group(); sg.position.set(-8.6, 0, 12.6); S.add(sg); const pm = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 7, 6), new THREE.MeshStandardMaterial({ color: 0x8a8e98, metalness: 0.6 })); pm.position.y = 3.5; sg.add(pm); const lb = label55([['2 HOUR', 1], ['PARKING', 1], ['NO EXCEPTIONS', 0.5]], { w: 2.5, h: 3.0, bg: '#f6f4ee', fg: '#1e7a3a', frame: '#1e7a3a' }); lb.position.set(0, 6.2, 0.1); sg.add(lb);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), BOOK, hit([[0.1, { rUp: 10 }], [0.4, { rUp: 82, rFwd: -6 }], [0.56, { rUp: 70, rFwd: -6 }], [0.7, { rUp: 82, rFwd: -6 }]], t), talk(t), eyes(A, Z, 0.4))); A.H(); Z.pose(idle(t)); face(A, t, [[0, 'flat'], [d * 0.7, 'eyebrow']]);
      faceCam(cam, t / d, hw(A), 58, { dist: 8.6, lens: 34, side: -1.5, up: 0.1, look: 0.1 }); }; },
  // 14 — He melted the mayor's statue. So I wrote the ticket.
  //   Blocking: (a) the gold statue of Mayor Dunn on the green, large in the foreground; Zub, small behind it under his ship, points one finger — a violet beam, a white flash, and the statue sags into a gold puddle. (b) Bernice, lit violet, has not moved: she is already writing. She tears the ticket off.
  //   Camera: (a) low past the statue toward the ship (lens 24); (b) close 3/4 (lens 34).
  (S, cam) => { const E = W(S, cam, { ufo: true }); const Z = zub(S, 'zeye', ZP, -48), A = bern(S, 'unimpressed', BP, 40), St = statue(S); const B = beam60(S, VIO60), sp = sparks(S, 0xffd84a, 50); const pd = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 0.14, 28), St.gold); pd.position.set(P60.statue[0], 3.66, P60.statue[2]); S.add(pd); const tk = ticket60(0.7); S.add(tk); const fl = new THREE.PointLight(VIO60, 0, 60, 1.4); fl.position.set(-2, 6, 18); S.add(fl);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.5]); const T0 = 0.35, T1 = 1.15; const on = t > T0 && t < T1; const m = sm(t, T0 + 0.1, T1 + 0.35); Z.pose(ps(idle(t), hit([[0.1, { rFwd: 0 }], [T0, { rFwd: 86, rUp: 8 }], [T1 + 0.2, { rFwd: 60, rUp: 20 }]], t))); face(Z, t, [[0, 'zeyemad'], [T1, 'zeye']]);
      const top = [P60.statue[0], 3.6 + 3.2 * (1 - m), P60.statue[2]]; B(hand(Z, 'R'), top, on ? 1 : 0, t); St.root.scale.set(1 + m * 0.5, Math.max(0.04, 1 - m), 1 + m * 0.5); St.root.visible = m < 0.97; pd.scale.set(0.2 + m * 2.0, 1, 0.2 + m * 2.0); sp(t, top, T0 + 0.05, 9, 0.8); fl.intensity = on ? 90 : 0;
      if (k === 0) { E.focus(-10, 22); A.root.visible = false; A.book.visible = false; tk.visible = false; C(cam, p, [-23.5, 2.2, 37.5], [-22.6, 2.4, 36.4], [-13, 5.4, 26], [-12.6, 4.6, 25.4], 24); shake(cam, t, T0, 0.8, 0.5); }
      else { const u = t - d * 0.5; E.focus(-4, 15); A.root.visible = A.book.visible = true; const rip = d * 0.5 * 0.62; A.pose(ps(idle(t), u < rip ? WRITE(t) : ps(BOOK, hit([[rip, { rFwd: 66, rUp: -24 }], [rip + 0.22, { rFwd: 104, rUp: 22 }]], u)))); A.H(); face(A, u, [[0, 'unimpressed'], [rip + 0.1, 'stern']]); tk.visible = u > rip; hold(tk, A, 'R', 0.55, 0, 0.1); tk.rotation.y = 40 * D;
        faceCam(cam, p, hw(A), 40, { dist: 7.8, lens: 34, side: 1.0, up: -0.1 }); } }; },
  // 15 — And stuck it on his windshield.
  //   Blocking: Bernice, on tiptoe in front of the ship, pushes the ticket up on her reach pole to the cockpit glass; the wiper snaps down on it.
  //   Camera: very low, looking up the pole to the canopy against the sky (lens 22).
  (S, cam) => { const E = W(S, cam, { ufo: true }); E.focus(0, 22); const U = E.ufo; const A = bern(S, 'determined', [2.6, 0, 26], 198); const P = pole60(5); S.add(P); const T = tix(U, 1); T[0].visible = false;
    return (t, d) => { E.update(t); const TS = d * 0.58; const up = hn([[0.1, 0], [TS, 1]], t); A.pose(ps(idle(t), BOOK, { rFwd: 150 + up * 14, rUp: 4, nod: -30, lean: -4, bob: up * 0.12 })); A.H(); face(A, t, [[0, 'determined'], [TS + 0.1, 'smug']]); const h = hand(A, 'R'); const G = [-2.4, 10.2, 21.3]; const tip = lerp3([h[0] - 0.4, h[1] + 3.6, h[2] - 0.6], G, up); aim(P, h, tip); P.scale.y = Math.hypot(tip[0] - h[0], tip[1] - h[1], tip[2] - h[2]) / 5.75; P.userData.ticket.visible = t < TS; T[0].visible = t >= TS; U.userData.wiper.rotation.z = t < TS ? -0.4 : -0.9 + 0.5 * Math.exp(-(t - TS) * 14) * Math.cos((t - TS) * 30);
      C(cam, t / d, [-9.4, 1.5, 30.5], [-8.8, 1.7, 29.8], [0.6, 6.4, 23.6], [0.4, 6.9, 23.4], 24); }; },
  // 16 — He laughed so hard his antennas shook.
  //   Blocking: (a) Zub, head thrown back, eye squeezed shut, shaking all over — the antennae whip about. (b) Bernice watches him laugh. Nothing on her face moves.
  //   Camera: (a) close, low (lens 36); (b) close on her (lens 36).
  (S, cam) => { const { E, A, Z } = duo(S, cam, {}, 'flat', 'zeyelaugh');
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.62]); const s = Math.sin(t * 26); Z.pose(ps(idle(t), { nod: -18 + s * 5, tilt: Math.sin(t * 31) * 9, bob: Math.abs(s) * 0.12, lean: -8, rFwd: 60, rUp: -30, lFwd: 60, lUp: -30, bodyTilt: Math.sin(t * 13) * 3 })); A.pose(ps(idle(t), BOOK, eyes(A, Z, 0.5))); A.H();
      if (k === 0) faceCam(cam, p, hw(Z), -38, { dist: 7.4, lens: 36, side: 0.8, up: -1.0, look: 0.1 }); else { face(A, t, [[0, 'flat'], [d * 0.86, 'unimpressed']]); faceCam(cam, p, hw(A), 58, { dist: 7.2, lens: 36, side: -0.8, up: 0 }); } }; },
  // 17 — The army came. He turned their tanks into lawn chairs.
  //   Blocking: (a) three tanks grind up Main Street toward the ship, a sergeant standing in the first turret, arm out. (b) three violet zaps, one after another: each tank pops into a striped lawn chair with a soldier sitting in it, still holding the controls.
  //   Camera: (a) low and wide, the tanks coming at us (lens 22); (b) medium on the first two chairs (lens 28).
  (S, cam) => { const E = W(S, cam, { ufo: true }); E.focus(46, 6); const TX = [36, 49, 62], TZ = [4.5, 8.5, 13]; const tk = TX.map((x, i) => { const g = tank60(); g.rotation.y = Math.PI; S.add(g); return g; }); const ch = TX.map((x, i) => { const c = lawnchair60([0x2a9ad8, 0xe8342a, 0x3aa85a][i]); c.position.set(x, 0, TZ[i]); c.rotation.y = -90 * D; S.add(c); return c; });
    const Sg = mk(S, SOLDIER(0), 'sarge', 'yell', [36, 4.5, 4.5], -90); const Ss = TX.map((x, i) => { const B = mk(S, SOLDIER(i), 'soldier' + i, 'stunned', [x - 0.1, 0, TZ[i]], -90); sitOn(B, 1.67); return B; }); const B3 = [0, 1, 2].map(() => beam60(S, VIO60)), sp = [0, 1, 2].map(() => sparks(S, VIO60, 40));
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.42]); const u = t - d * 0.42;
      TX.forEach((x, i) => { const TZp = 0.2 + i * 0.32; const zapped = k === 1 && u > TZp; const roll = k === 0 ? (1 - sm(t, 0, d * 0.42)) * 16 : 0; tk[i].visible = !zapped; tk[i].position.set(x + roll, Math.sin(t * 30 + i) * 0.03, TZ[i]); ch[i].visible = Ss[i].root.visible = zapped; const j = zapped ? hn([[TZp, 0.3], [TZp + 0.3, 1]], u) : 0; ch[i].scale.setScalar(j); Ss[i].pose(ps(idle(t, 0.5, i), SIT, { rFwd: 60, lFwd: 60, rUp: -10, lUp: -10 }, hit([[TZp + 0.5, { turn: 0 }], [TZp + 0.8, { turn: i % 2 ? 50 : -50, nod: 14 }]], u))); face(Ss[i], u, [[0, 'stunned'], [TZp + 0.7, i === 1 ? 'blank' : 'bugeyes']]);
        B3[i]([10, 5, 13], [x, 3, TZ[i]], k === 1 && u > TZp - 0.14 && u < TZp + 0.05 ? 1 : 0, t); sp[i](u, [x, 3, TZ[i]], k === 1 ? TZp : 99, 10, 0.7); });
      Sg.root.visible = k === 0 || u < 0.2; Sg.root.position.x = tk[0].position.x + 0.4; Sg.pose(ps(idle(t), { rFwd: 92, lean: 8 }, talk(t)));
      if (k === 0) C(cam, p, [26.6, 1.6, 15], [27.6, 1.8, 14.2], [39, 3.6, 5.6], [38, 3.6, 5.6], 22); else C(cam, p, [19.4, 3.2, 8.4], [21.4, 3.4, 8.4], [50, 2.6, 8.7], [50, 2.6, 8.7], 22); }; },
  // 18 — The mayor surrendered in four minutes. "Take the parking lady first!"
  //   Blocking: (a) Mayor Dunn, bent double in front of the conqueror, waving a white flag so hard it blurs. (b) he straightens up and points both the flag and a finger at Bernice, who rolls her eyes.
  //   Camera: (a) low 3/4 on the mayor, Zub smirking behind (lens 30); (b) two-shot mayor + Bernice (lens 24).
  (S, cam) => { const E = W(S, cam, { ufo: true }); E.focus(-8, 16); const Z = zub(S, 'zeye', ZP, -64), My = mayor(S, 'terror', [-3.6, 0, 17], 34), A = bern(S, 'unimpressed', [-10.6, 0, 19.2], 70); const fg = new THREE.Group(); S.add(fg); const fp = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 4.4, 6), new THREE.MeshStandardMaterial({ color: 0x8a6a3a })); fp.position.y = 2.2; fg.add(fp); const fc = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.5, 0.05), new THREE.MeshStandardMaterial({ color: 0xfaf8f2, side: THREE.DoubleSide })); fc.position.set(1.1, 3.6, 0); fg.add(fc);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.47]); const u = t - d * 0.47; Z.pose(ps(idle(t), { rUp: 28, lUp: 28 }, eyes(Z, My, 0.6)));
      if (k === 0) { place(My, -3.6, 0, 17, 34); My.pose(ps(idle(t), { lean: 34 + Math.sin(t * 9) * 5, nod: -26, rFwd: 150, rUp: Math.sin(t * 16) * 26, lFwd: 110, lUp: -20, bob: -0.1 })); face(My, t, [[0, 'terror']]); A.root.visible = false; A.book.visible = false; C(cam, p, [-7.6, 2.2, 27], [-7, 2.4, 26], [-3, 3.7, 17.4], [-2.9, 3.9, 17.4], 30); }
      else { A.root.visible = A.book.visible = true; place(My, -3.6, 0, 17, -26); My.pose(ps(idle(t), hit([[0, { rUp: 20, lFwd: 60 }], [0.3, { rUp: 86, rFwd: 10, lFwd: 150, lUp: 20, lean: 6, turn: -30 }]], u), talk(t, 1.2), { lUp: Math.sin(t * 14) * 10 })); face(My, u, [[0, 'scold'], [1.3, 'yell']]); A.pose(ps(idle(t), { rFwd: 46, lFwd: 46, rUp: -34, lUp: -34 }, hit([[0.5, { tilt: 0 }], [0.8, { tilt: 12, nod: -8 }]], u))); face(A, u, [[0, 'unimpressed'], [0.55, 'eyeroll']]); A.book.visible = false;
        C(cam, p, [1.6, 3.2, 36.6], [1.4, 3.4, 35.2], [-7.4, 4.2, 18], [-7.4, 4.2, 18], 22); }
      const hL = hand(My, k === 0 ? 'R' : 'L'); fg.position.set(hL[0], hL[1] - 1.2, hL[2]); fg.rotation.z = (k === 0 ? Math.sin(t * 16) * 0.5 : Math.sin(t * 14) * 0.25 - 0.2); fc.rotation.y = Math.sin(t * 20) * 0.4; }; },
  // 19 — Two hours later, I came back. He hadn't moved.
  //   Blocking: DUSK. (a) the little parking buggy rolls up the empty street, amber beacon turning, the saucer dark against the sunset. (b) Zub is in one of the lawn chairs under his ship, hands behind his head; Bernice steps in beside him and reads her watch.
  //   Camera: (a) low tracking, sky and clock tower (lens 24); (b) two-shot (lens 24).
  (S, cam) => { const E = W(S, cam, { ufo: true, time: 'dusk' }); const cart = cart60(); S.add(cart); const T = tix(E.ufo, 1); const chair = lawnchair60(0x2a9ad8); chair.position.set(ZP[0], 0, ZP[2] - 0.1); chair.rotation.y = -30 * D; S.add(chair); const Z = zub(S, 'zeye', [ZP[0] - 0.05, 0, ZP[2]], -30), A = bern(S, 'unimpressed', BP, 50); sitOn(Z, 1.67);
    return (t, d) => { E.update(t); cart.userData.beacon(t); const [k, p] = seg(t, d, [0.45]); A.root.visible = A.book.visible = k === 1; Z.pose(ps(idle(t, 0.6), SIT, { rUp: 150, lUp: 150, rFwd: 10, lFwd: 10, lean: -14, nod: -8, rLeg: 6 + Math.sin(t * 3) * 6 }));
      if (k === 0) { E.focus(-16, 14); const x = lerp(-58, -24, 1 - Math.pow(1 - clamp01(p), 2)); cart.position.set(x, 0, 15.4); E.key(x + 4, 4, 20, 2, 0, AMB60, 30); C(cam, p, [-9.5, 1.5, 25.6], [-11, 1.7, 24.6], [x + 4, 4.2, 14], [x + 3, 5, 13], 24); }
      else { const u = t - d * 0.45; E.focus(0, 13); cart.position.set(-24, 0, 15.4); E.key(-2, 6, 24, 2.2, 0, 0xffd8b0, 44); A.pose(ps(idle(t), BOOK, hit([[0.3, { rFwd: 0 }], [0.7, { rFwd: 98, rUp: -34, nod: 20, turn: -10 }]], u))); A.H(); face(A, u, [[0, 'unimpressed'], [1.0, 'stern']]); C(cam, p, [-1.6, 2.8, 33], [-1.2, 3.0, 31.4], [-1, 4.0, 13.6], [-1, 4.0, 13.6], 24); } }; },
  // 20 — Second ticket. Then a third. Then a fourth.
  //   Blocking: three fast beats. (a) the pole comes up into frame and a second ticket smacks the glass beside the first. (b) Zub in his chair: the eye snaps open, the smirk is gone. (c) the fourth goes on; Bernice, small below, is already writing the fifth.
  //   Camera: (a) low, straight up at the canopy (lens 30); (b) close on Zub (lens 36); (c) low side angle, dusk sky (lens 22).
  (S, cam) => { const E = W(S, cam, { ufo: true, time: 'dusk' }); const U = E.ufo; const T = tix(U, 4); const chair = lawnchair60(0x2a9ad8); chair.position.set(ZP[0], 0, ZP[2] - 0.1); chair.rotation.y = -30 * D; S.add(chair); const Z = zub(S, 'zeye', [ZP[0] - 0.05, 0, ZP[2]], -30); sitOn(Z, 1.67); const A = bern(S, 'flat', [2.6, 0, 26], 198); const P = pole60(5); S.add(P);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.33, 0.62]); const u = t - [0, d * 0.33, d * 0.62][k]; const n = k === 0 ? (u > 0.5 ? 2 : 1) : k === 1 ? 3 : (u > 0.5 ? 4 : 3); T.forEach((m, i) => { m.visible = i < n; }); flutter(T, t); const TS = 0.5; const idx = k === 2 ? 3 : 1; const G = [T[idx].position.x, 10.4, 21.3]; const up = hn([[0.05, 0], [TS, 1]], u);
      A.pose(ps(idle(t), BOOK, k === 2 && u > TS + 0.1 ? WRITE(t) : { rFwd: 150 + up * 14, rUp: 4, nod: -30, lean: -4 })); A.H(); const h = hand(A, 'R'); const tip = lerp3([h[0] - 0.4, h[1] + 3.2, h[2] - 0.6], G, up); P.visible = k !== 1 && !(k === 2 && u > TS + 0.1); aim(P, h, tip); P.scale.y = Math.hypot(tip[0] - h[0], tip[1] - h[1], tip[2] - h[2]) / 5.75; P.userData.ticket.visible = u < TS;
      Z.pose(ps(idle(t, 0.6), SIT, k === 1 ? hit([[0, { rUp: 150, lUp: 150, lean: -14 }], [0.25, { rUp: 30, lUp: 30, lean: 12, nod: -10 }]], u) : { rUp: 150, lUp: 150, lean: -14 })); face(Z, t, [[0, 'zeye'], [d * 0.33 + 0.12, 'zeyeshock'], [d * 0.33 + 0.6, 'zeyemad']]); E.key(-2, 6, 26, 2, 0, 0xffd8b0, 44);
      if (k === 0) C(cam, p, [0.4, 1.8, 27.4], [0.3, 2.0, 26.8], [-0.6, 10.4, 21.2], [-0.6, 10.5, 21.2], 30); else if (k === 1) faceCam(cam, p, hw(Z), -30, { dist: 7.6, lens: 36, side: 0.8, up: 0.2, push: 1.0 }); else C(cam, p, [-9.4, 1.5, 30.5], [-8.8, 1.7, 29.8], [0.6, 6.4, 23.6], [0.4, 6.9, 23.4], 24); }; },
  // 21 — By midnight, he owed nine thousand dollars.
  //   Blocking: NIGHT. (a) the canopy is papered over with tickets, fluttering; Bernice below adds one more. (b) Zub on his feet with a fistful of them, reading a glowing total that hangs over his wrist: $9,000.
  //   Camera: (a) crane up from the street to the canopy, clock tower and stars behind (lens 24); (b) medium close, low (lens 32).
  (S, cam) => { const E = W(S, cam, { ufo: true, time: 'night' }); const U = E.ufo; const T = tix(U, 22); const A = bern(S, 'flat', [2.6, 0, 26], 198), Z = zub(S, 'zeyeshock', ZP, -12); const hs = slips(S, 3, 0.7); const tot = label55([['TOTAL DUE', 0.5, '#ffd0ff'], ['$9,000', 1]], { w: 3.4, h: 1.9, bg: 'rgba(60,10,90,0.55)', fg: '#ffffff', frame: '#e08aff', glow: 1 }); tot.material.transparent = true; S.add(tot);
    return (t, d) => { E.update(t, { glow: 0.5 }); flutter(T, t); const [k, p] = seg(t, d, [0.5]); night(E); A.root.visible = A.book.visible = k === 0; Z.root.visible = k === 1; hs.forEach(m => { m.visible = k === 1; }); tot.visible = k === 1;
      if (k === 0) { E.focus(0, 22); A.pose(ps(idle(t), WRITE(t))); A.H(); C(cam, p, [-9.6, 1.6, 31], [-8.6, 4.4, 32.6], [0.6, 6.4, 23], [0, 10.4, 21], 24); }
      else { const u = t - d * 0.5; E.focus(2, 12); Z.pose(ps(idle(t), { lFwd: 70, lUp: -8, rFwd: 84, rUp: -20, nod: 14 }, hit([[0.5, { nod: 0 }], [0.75, { nod: -16, lean: -6 }]], u))); face(Z, u, [[0, 'zeyeflat'], [0.5, 'zeyeshock']]); const h = hand(Z, 'L'); hs.forEach((m, i) => { m.position.set(h[0] + (i - 1) * 0.35, h[1] + 0.45, h[2] + 0.1 + i * 0.03); m.rotation.set(0, -12 * D, (i - 1) * 0.3); }); const r = hand(Z, 'R'); tot.position.set(r[0] + 1.5, r[1] + 3.3 + Math.sin(t * 3) * 0.06, r[2] + 0.3); tot.rotation.y = -12 * D; tot.scale.setScalar(0.72 * hn([[0.1, 0.2], [0.4, 1]], u));
        faceCam(cam, p, hw(Z), -12, { dist: 10, lens: 30, side: -0.9, up: -0.8, look: 0.3 }); } }; },
  // 22 — "Stop that, Earth woman!" "Then move your vehicle."
  //   Blocking: (a) over Bernice's shoulder: Zub stamps toward her, finger out, eye blazing. (b) reverse: Bernice doesn't back up; she points her pen straight up at the ship.
  //   Camera: (a) over the shoulder (lens 30); (b) close 3/4, low (lens 34).
  (S, cam) => { const { E, A, Z } = duo(S, cam, { time: 'night' }, 'flat', 'zeyemad'); const T = tix(E.ufo, 22);
    return (t, d) => { E.update(t, { glow: 0.5 }); flutter(T, t); night(E); const [k, p] = seg(t, d, [0.5]); const u = t - d * 0.5;
      Z.pose(ps(idle(t), k === 0 ? ps(hit([[0.05, { rFwd: 20 }], [0.3, { rFwd: 92, rUp: 6, lean: 12 }]], t), talk(t, 1.3), { bob: Math.abs(Math.sin(t * 9)) * 0.1, lUp: 30 }) : { rUp: 30, lUp: 30, lean: 6 }, eyes(Z, A, 0.5))); face(Z, t, [[0, 'zeyemad']]);
      A.pose(ps(idle(t), BOOK, k === 1 ? ps(hit([[0.05, { rFwd: 0 }], [0.3, { rFwd: 158, rUp: 6 }]], u), talk(t)) : {}, eyes(A, Z, 0.5))); A.H(); face(A, t, [[0, 'flat'], [d * 0.5 + 0.9, 'eyebrow']]);
      if (k === 0) C(cam, p, [-8.6, 5.4, 20], [-8.2, 5.3, 19.4], [2.2, 5.0, 12.6], [2.2, 5.0, 12.6], 30); else faceCam(cam, p, hw(A), 58, { dist: 8, lens: 34, side: -0.9, up: -0.7, look: 0.2 }); }; },
];
