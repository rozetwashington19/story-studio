// Episode 075 — lines 40–56: the last one (a pink envelope from 1998), Carol's door, the blue envelope, the proposal, "later" — and the wedding cake.
import * as THREE from 'three';
import { idle, walk, run, D, talk, lookAt, anticipate, sitOn, SIT, chair69, card75, dog71, burst44, letters75, horde75, HUG } from '../../engine/kit.js';
import { W, C, mk, walt, carol, ch, setC, choreTo, popper, shade, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hn, sml, shake, look, face, hand, hold, hold2, allow, SD75, hillY75, KNEES, WALT, CAROL, HAL, CHEER } from './common.js';
import { CT } from './shots_a.js';

const sparks = (S, col, n = 30) => { const b = burst44(S, n, col); return (t, o, t0, speed = 8, life = 0.6, size = 0.4) => b(t, o, t0, { speed, size, life, up: 2, grav: 9 }); };
const PINK = 0xff8ab8, BLUE = 0x5ab8ff;
const pinkE = (S, pos, ry, s = 1.5) => ch(S, 'env', pos, ry, { s, col: PINK, name: 'CAROL' });
const blueE = (S, pos, ry, s = 1.5) => ch(S, 'env', pos, ry, { s, col: BLUE, name: 'WALT' });
const [DX, DY, DZ] = SD75.carolDoor, MAT = SD75.mat;
// Walt + Carol at her door: Walt on the step left of the door, Carol in the doorway
const atDoor = (S, cam, fw, fc, time = 'sunset') => { const E = W(S, cam, [DX, -8], { time, mess: 0 }); E.door(1); const A = walt(S, fw, [24.9, 0.5, -11.3], 80); const Cr = carol(S, fc, [28.5, 0.5, -14.4], 22); E.key(30.5, 5.5, -9, 0.9, 0, 0xffe2c8, 16); return { E, A, Cr }; };
const WEST = [-300, 8, 9];

export const SHOTS_C = [
  // 40 — Almost. One thing was still there.
  //   Blocking: (a) Walt stops dead, squinting ahead. (b) from the tarmac: a tiny pink envelope stands on the centre line with its back to us (red heart seal), its long shadow pointing at the man far down the road.
  //   Camera: (a) close on Walt, golden, push (lens 36); (b) ground level behind the envelope, Walt soft in the distance (lens 38).
  (S, cam) => { const E = W(S, cam, [206, 9], { time: 'sunset' }); const A = walt(S, 'exhausted', [214, 0.1, 9.2], -90); const Ev = pinkE(S, [200, 0.1, 9.3], 90); const sh = shade(S, 1, 0.4);
    return (t, d) => { E.update(t); const cut = d * 0.42; A.pose(ps(idle(t, 1, 1), { lean: 6 * (1 - sm(t, 0.1, 0.4)), nod: 6 })); face(A, t, [[0, 'exhausted'], [cut * 0.45, 'eyebrow']]); Ev.userData.anim(t, { look: [0, 0.4], bob: Math.sin(t * 3) * 0.04 }); sh.position.set(204.5, 0.14, 8.4); sh.scale.set(4.6, 0.5, 1); sh.rotation.z = -0.19;
      if (t < cut) { Ev.visible = false; faceCam(cam, t / cut, hd(A, -0.1), -90, { dist: 7.4, lens: 36, side: -1.0, up: 0.1 }); } else { Ev.visible = true; C(cam, (t - cut) / (d - cut), [193.6, 0.9, 10.9], [194.4, 1.0, 10.7], [203, 2.0, 9.2], [203, 2.2, 9.2], 32); } }; },
  // 41 — A tiny pink envelope. It had been at the back all along.
  //   Blocking: the envelope from the front: two shy eyes, CAROL in faded ink. It scuffs one foot, looks down, hides behind its own flap, peeks out again.
  //   Camera: at its eye level, slow quarter orbit (lens 40).
  (S, cam) => { const E = W(S, cam, [202, 9], { time: 'sunset' }); const Ev = pinkE(S, [200, 0.1, 9.3], 76, 1.7); E.key(204, 2, 12, 0.5, 0, 0xffd8c0, 10);
    return (t, d) => { E.update(t); const hide = sm(t, d * 0.35, d * 0.5) * (1 - sm(t, d * 0.68, d * 0.8)); Ev.userData.anim(t, { look: [0.2, hide > 0.3 ? -0.8 : 0.5], tilt: Math.sin(t * 2.4) * 0.12, lean: hide * 0.4, bob: -hide * 0.1, blink: hide > 0.6 ? 1 : 0 });
      C(cam, t / d, [206.2, 1.3, 13.6], [207, 1.4, 11.6], [200, 1.2, 9.3], [200, 1.25, 9.3], 40); }; },
  // 42 — Nineteen ninety-eight. The oldest one.
  //   Blocking: Walt down on one knee, the envelope hopping onto his open palm. He lifts it level with his eyes; recognition, then something softer.
  //   Camera: low 3/4 two-shot, push to his face (lens 32).
  (S, cam) => { const E = W(S, cam, [202, 9], { time: 'sunset' }); const A = walt(S, 'eyebrow', [203, -1.0, 9.2], -90); const Ev = pinkE(S, [200, 0.1, 9.3], 90, 1.5); allow(S, ['walt', '*']);
    return (t, d) => { E.update(t); const T = d * 0.3; const lift = sm(t, T + 0.1, d * 0.7); A.pose(ps(idle(t, 1, 1), { rLeg: 88, lLeg: -6, lean: 14 - 8 * lift, rFwd: 54 + 30 * lift, rUp: -6, nod: 12 - 10 * lift })); face(A, t, [[0, 'eyebrow'], [d * 0.5, 'stunned'], [d * 0.78, 'softsmile']]); const h = hand(A, 'R'); const hop = sm(t, T - 0.25, T); setC(Ev, lerp(200.6, h[0], hop), t < T ? 0.1 + Math.sin(hop * Math.PI) * 1.6 + hop * (h[1] - 0.1) : h[1] + 0.05, lerp(9.3, h[2], hop), 90); Ev.userData.anim(t, { run: t < T - 0.25 ? 14 : 0, look: [0, 0.4] });
      C(cam, t / d, [197.2, 2.2, 13.6], [198.4, 2.9, 12.6], [201.6, 2.4, 9.2], [202.6, 3.4, 9.2], 32); }; },
  // 43 — A valentine, for Carol next door. I never sent it.
  //   Blocking: (a) the envelope lifts its flap and a card slides up out of it: white, one red heart. (b) Later Lane, a blue-and-white house: Carol waters her window boxes with her back half turned, humming, no idea.
  //   Camera: (a) macro, sunset behind the card (lens 44); (b) long lens across her garden (lens 40).
  (S, cam) => { const E = W(S, cam, [24, -8], { time: 'sunset', mess: 0 }); const Ev = pinkE(S, [200, 0.1, 9.3], 60, 2); const cd = card75(); cd.scale.setScalar(1.7); S.add(cd); const Cr = carol(S, 'cheerful', [20.4, 0.08, -10.6], 150);
    return (t, d) => { E.update(t); const cut = d * 0.5; if (t < cut) { E.focus(200, 9); const k = sm(t, 0.1, cut * 0.75); Ev.userData.anim(t, { open: k, look: [0, 0.8] }); cd.visible = true; cd.position.set(200 - 0.15, 1.2 + k * 2.3, 9.3 - 0.1); cd.rotation.set(0, (30 + 180) * D, 0); C(cam, t / cut, [203.6, 1.8, 15.4], [203.4, 2.4, 14.8], [200, 1.8, 9.3], [200, 2.4, 9.3], 40); }
      else { E.focus(24, -8); cd.visible = false; const u = t - cut; Cr.pose(ps(idle(t, 1, 1), { rFwd: 76, rUp: -6, lFwd: 20, tilt: Math.sin(t * 3) * 5, bob: Math.abs(Math.sin(t * 3)) * 0.05 }, u > (d - cut) * 0.5 ? { turn: -50 * sm(u, (d - cut) * 0.5, (d - cut) * 0.8) } : {})); face(Cr, t, [[0, 'cheerful'], [cut + (d - cut) * 0.6, 'happy']]); C(cam, u / (d - cut), [33, 3.6, 6], [31, 3.8, 4], [21, 4.4, -11], [21, 4.6, -11], 40); } }; },
  // 44 — It didn't chase me. It just walked me home.
  //   Blocking: (a) Walt and the envelope walk down the middle of the road into the low sun, side by side, two long shadows behind them. (b) from the front: he glances down at it; it looks up, takes two quick steps to keep level.
  //   Camera: (a) behind them, low, the sun ahead (lens 30); (b) tracking back in front of them (lens 30).
  (S, cam) => { const E = W(S, cam, [120, 9], { time: 'sunset', area: 60 }); const A = walt(S, 'softsmile', [0, 0, 0], -90); const Ev = pinkE(S, [0, 0, 0], -90, 1.6); const s1 = shade(S, 1, 0.4), s2 = shade(S, 1, 0.4);
    return (t, d) => { E.update(t); const cut = d * 0.5; const x = 126 - t * 4.2; place(A, x, 0.1, 9.6, -90); const lk = t > cut ? sm(t, cut + 0.3, cut + 0.7) : 0; A.pose(ps(walk(t, 0.75, 30), { nod: 16 * lk, turn: 26 * lk })); setC(Ev, x - 0.4, 0.1, 7.2, -90); Ev.userData.anim(t, { run: 19, look: [0.5 * lk, 0.6 * lk + 0.2], bounce: 0.6 }); s1.position.set(x + 13, 0.14, 9.6 - 2.6); s1.scale.set(13, 1.0, 1); s1.rotation.z = -0.19; s2.position.set(x + 3.6, 0.14, 7.2 - 0.9); s2.scale.set(4, 0.4, 1); s2.rotation.z = -0.19; E.focus(x, 9);
      if (t < cut) CT(cam, [x + 13 + t, 2.4, 10.6], [x - 30, 4.6, 8.6], 30); else CT(cam, [x - 9.5, 2.0, 5.4], [x, 3.1, 8.6], 30); }; },
  // 45 — I knocked on Carol's door. My knees did the treadmill thing.
  //   Blocking: (a) Carol's blue front door, Walt 3/4 from behind on the step, the envelope at his heel: three knocks. (b) from along the front of the house: Walt in profile, knees going like pistons; he looks back at the envelope for courage.
  //   Camera: (a) from the garden path, low (lens 28); (b) low along the wall, his face turning to us (lens 32).
  (S, cam) => { const E = W(S, cam, [DX, -8], { time: 'sunset', mess: 0 }); const A = walt(S, 'nervous', [DX, DY, DZ], 180); const Ev = pinkE(S, [DX - 2.0, DY + 0.02, DZ + 0.6], 160, 1.5);
    return (t, d) => { E.update(t); E.door(0); const cut = d * 0.45; const kn = t < cut ? Math.max(0, Math.sin(t * 16)) * (t > 0.3 && t < 1.2 ? 1 : 0) : 0; const lk = t > cut ? sm(t, cut + 0.2, cut + 0.5) : 0; A.pose(ps(idle(t, 1.4, 1), { rFwd: 70 + kn * 22, rUp: -8, turn: -78 * lk, nod: 10 * lk }, KNEES(t, t > cut ? 1.6 : 0.5))); face(A, t, [[0, 'nervous'], [cut + 0.4, 'worried']]); Ev.userData.anim(t, { look: [0.5, 0.8], bob: Math.abs(Math.sin(t * 5)) * 0.1 }); E.key(31, 4.5, -10, 0.9, 0, 0xffe2c8, 14);
      if (t < cut) C(cam, t / cut, [31.6, 2.2, -2.5], [30.8, 2.6, -4], [28, 4.2, -13], [28, 4.4, -13], 28); else C(cam, (t - cut) / (d - cut), [38.5, 2.2, -9.6], [37.5, 2.6, -9.8], [28, 3.4, -12.4], [28, 3.6, -12.4], 26); }; },
  // 46 — She read it right there.
  //   Blocking: the door open, warm hall light. Carol in the doorway reads the card, lips moving; her eyebrows go up; she looks at him over her glasses. Walt, left, studies his shoes.
  //   Camera: from the garden, 3/4 on Carol, Walt at frame left (lens 30).
  (S, cam) => { const { E, A, Cr } = atDoor(S, cam, 'nervous', 'flat'); const cd = card75(); S.add(cd);
    return (t, d) => { E.update(t); const up = sm(t, d * 0.6, d * 0.8); Cr.pose(ps(idle(t, 1, 2), { rFwd: 74, lFwd: 74, rUp: -16, lUp: -16, nod: 16 - 16 * up, turn: 30 * up }, t < d * 0.55 ? { tilt: Math.sin(t * 5) * 2 } : {})); face(Cr, t, [[0, 'flat'], [d * 0.4, 'ooh'], [d * 0.72, 'softsmile']]); hold2(cd, Cr, 0.15, 0.25); cd.rotation.set(-0.4, (22 + 180) * D, 0); A.pose(ps(idle(t, 1.6, 1), { nod: 24 - 20 * up, turn: 18, rFwd: 16, lFwd: 16, rUp: -14, lUp: -14 }, KNEES(t, 0.4))); face(A, t, [[0, 'nervous'], [d * 0.75, 'worried']]);
      C(cam, t / d, [32.6, 4.4, -4.4], [31.8, 4.6, -5.6], [27.2, 4.7, -13.4], [27.3, 4.8, -13.4], 30); }; },
  // 47 — Then she laughed, and pointed at her doormat.
  //   Blocking: Carol throws her head back and laughs, then points straight down in front of her with one finger. Walt follows the finger.
  //   Camera: close 3/4 on Carol, slight push; then a quick tilt down along her arm (lens 34).
  (S, cam) => { const { E, A, Cr } = atDoor(S, cam, 'worried', 'haha');
    return (t, d) => { E.update(t); const T = d * 0.5; const p = sm(t, T - 0.1, T + 0.2); Cr.pose(ps(idle(t, 1, 2), t < T ? { nod: -16, bob: Math.abs(Math.sin(t * 12)) * 0.12, rUp: 20, lUp: 20, tilt: Math.sin(t * 6) * 4 } : { rFwd: 34 * p, rUp: 4, nod: 22 * p, turn: 14 }, anticipate(t, T))); face(Cr, t, [[0, 'haha'], [T, 'smug']]); A.pose(ps(idle(t, 1, 1), { turn: 18 - 10 * p, nod: 4 + 22 * sm(t, T + 0.2, T + 0.5) })); face(A, t, [[0, 'worried'], [T + 0.3, 'confused']]);
      C(cam, t / d, [31.2, 4.9, -7.2], [30.8, 4.4, -7.8], [27.9, 5.0, -14.2], [27.9, 5.0 - 1.0 * sm(t, T + 0.3, d), -13.6], 34); }; },
  // 48 — A little blue envelope sat there. With my name on it.
  //   Blocking: the WELCOME mat. A little sky-blue envelope sits on it, WALT in faded ink, eyes on the door. The pink one trots up beside it; they look at each other.
  //   Camera: on the step, at envelope height, slow push (lens 40).
  (S, cam) => { const E = W(S, cam, [DX, -8], { time: 'sunset', mess: 0 }); E.door(1); const Bl = blueE(S, [MAT[0] - 0.5, MAT[1] + 0.06, MAT[2] - 0.1], 24, 1.5); const Pk = pinkE(S, [0, 0, 0], -30, 1.5); const Cr = carol(S, 'softsmile', [27.9, 0.5, -15.6], 10); E.key(30, 2.4, -9.6, 0.8, 0, 0xffe2c8, 12);
    return (t, d) => { E.update(t); const T = d * 0.55; const k = sm(t, d * 0.2, T); setC(Pk, lerp(31.4, MAT[0] + 1.0, k), MAT[1] + 0.06, lerp(-10.6, MAT[2] + 0.1, k), lerp(-90, -32, k)); Pk.userData.anim(t, { run: k > 0 && k < 1 ? 18 : 0, look: [-0.7 * sm(t, T, T + 0.3), 0.1] }); Bl.userData.anim(t, { look: [0.7 * sm(t, T + 0.1, T + 0.4), t < T ? 0.7 : 0.1], bob: t > T ? Math.abs(Math.sin(t * 8)) * 0.1 : 0 }); Cr.pose(idle(t, 1, 1));
      C(cam, t / d, [30.8, 1.6, -6.6], [30.3, 1.7, -7.4], [28.1, 1.5, -12.7], [28.1, 1.55, -12.7], 36); }; },
  // 49 — "Nineteen ninety-eight," she said. "It scratches the door every night."
  //   Blocking: (a) Carol, close, saying it — a small shrug, a smile she can't stop. (b) Walt hearing it: stunned, then the slowest grin of his life.
  //   Camera: (a) 3/4 close-up on Carol, push (lens 36); (b) 3/4 close-up on Walt (lens 36).
  (S, cam) => { const { E, A, Cr } = atDoor(S, cam, 'stunned', 'softsmile');
    return (t, d) => { E.update(t); const cut = d * 0.66; Cr.pose(ps(idle(t, 1, 2), t < cut ? talk(t) : {}, { turn: 22, rUp: 14 + 14 * sm(t, cut * 0.5, cut * 0.7), lUp: 14 + 14 * sm(t, cut * 0.5, cut * 0.7), tilt: 5 })); face(Cr, t, [[0, 'softsmile'], [cut * 0.45, 'happy'], [cut * 0.8, 'blush']]); A.pose(ps(idle(t, 1, 1), { turn: 30, nod: -2 })); face(A, t, [[0, 'stunned'], [cut + (d - cut) * 0.45, 'softsmile']]);
      if (t < cut) { A.root.visible = false; faceCam(cam, t / cut, hd(Cr, -0.1), 22, { dist: 6.8, lens: 36, side: 1.3, up: 0.1 }); } else { A.root.visible = true; Cr.root.visible = false; faceCam(cam, (t - cut) / (d - cut), hd(A, -0.1), 80, { dist: 6.8, lens: 36, side: 1.6, up: 0.1 }); } }; },
  // 50 — Both envelopes popped at the same time.
  //   Blocking: (a) on the mat the pink and the blue envelope lean together until they touch — and pop, a pink ring and a blue ring, in the same frame. (b) Walt and Carol look up from the empty mat at each other.
  //   Camera: (a) macro on the mat (lens 40); (b) two-shot from the garden, golden rim on both (lens 28).
  (S, cam) => { const { E, A, Cr } = atDoor(S, cam, 'ooh', 'ooh'); const Bl = blueE(S, [MAT[0] - 0.5, MAT[1] + 0.06, MAT[2] - 0.1], 24, 1.5); const Pk = pinkE(S, [MAT[0] + 1.0, MAT[1] + 0.06, MAT[2] + 0.1], -32, 1.5); const p1 = popper(S, cam, PINK), p2 = popper(S, cam, BLUE);
    return (t, d) => { E.update(t); const cut = d * 0.55, T = cut * 0.7; const k = sm(t, 0.1, T - 0.1); Pk.position.x = MAT[0] + 1.0 - k * 0.45; Bl.position.x = MAT[0] - 0.5 + k * 0.45; Pk.userData.anim(t, { tilt: k * 0.3, look: [-0.7, 0], blink: k > 0.9 ? 1 : 0 }); Bl.userData.anim(t, { tilt: -k * 0.3, look: [0.7, 0], blink: k > 0.9 ? 1 : 0 }); p1(t, Pk, T, 1.1, 0.8); p2(t, Bl, T, 1.1, 0.8);
      const lk = sm(t, cut + 0.1, cut + 0.5); A.pose(ps(idle(t, 1, 1), { nod: 24 * (1 - lk), turn: 12 + 22 * lk })); Cr.pose(ps(idle(t, 1, 2), { nod: 22 * (1 - lk), turn: 10 + 14 * lk })); face(A, t, [[0, 'ooh'], [cut + 0.5, 'softsmile']]); face(Cr, t, [[0, 'ooh'], [cut + 0.6, 'blush']]);
      if (t < cut) { A.root.visible = Cr.root.visible = false; C(cam, t / cut, [30.6, 1.6, -6.8], [30.2, 1.7, -7.5], [28.1, 1.5, -12.7], [28.1, 1.55, -12.7], 36); } else { A.root.visible = Cr.root.visible = true; C(cam, (t - cut) / (d - cut), [31.8, 4.2, -2.6], [31.2, 4.5, -4], [26.7, 4.7, -13], [26.7, 4.8, -13], 28); } }; },
  // 51 — We got coffee. Then dinner. Then a dog.
  //   Blocking: three quick pictures on Walt's (mown!) front lawn, two lawn chairs and a little table. (a) two mugs clink. (b) plates, a candle, both chewing. (c) a brown dog sits between them, tail going; both beam at it.
  //   Camera: the same front two-shot each time, a step closer on every cut (lens 26 → 30).
  (S, cam) => { const E = W(S, cam, [0, -5], { time: 'day', mess: 0 }); const cs = [-2.9, 2.9].map((x, i) => { const c = chair69(i ? '#3a8ae8' : '#e8683a'); c.position.set(x, 0, -5.4); c.rotation.y = -x * 5 * D; S.add(c); return c; }); const A = walt(S, 'happy', [-2.9, 0, -5.3], 14), Cr = carol(S, 'happy', [2.9, 0, -5.3], -14); sitOn(A, 1.5); sitOn(Cr, 1.5); allow(S, ['walt', '*'], ['carol', '*']);
    const M_ = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6, ...o }); const tb = new THREE.Group(); tb.position.set(0, 0, -3.6); S.add(tb); const top = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 0.14, 20), M_(0xfbf6ee)); top.position.y = 2.2; tb.add(top); const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.3, 2.2, 8), M_(0x8a8e96)); leg.position.y = 1.1; tb.add(leg);
    const mugs = [0xe8342a, 0x3a8ae8].map(c => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.2, 0.44, 12), M_(c)); S.add(m); return m; }); const dinner = new THREE.Group(); tb.add(dinner); for (const sx of [-0.6, 0.6]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.3, 0.08, 16), M_(0xf8f6f0)); p.position.set(sx, 2.32, 0.1); dinner.add(p); const f = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 6), M_(sx < 0 ? 0xc85a2a : 0x4aa63a)); f.position.set(sx, 2.44, 0.1); f.scale.y = 0.5; dinner.add(f); } const cn = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.7, 8), M_(0xfff4e0)); cn.position.set(0, 2.62, -0.3); dinner.add(cn); const fl = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), new THREE.MeshStandardMaterial({ color: 0xffc040, emissive: 0xffa020, emissiveIntensity: 3 })); fl.position.set(0, 3.08, -0.3); fl.scale.y = 1.6; dinner.add(fl);
    const dog = dog71(0xc8843a, 0x6a3a1a); dog.scale.setScalar(1.2); dog.position.set(0, 0, -4.4); S.add(dog);
    return (t, d) => { E.update(t); const c1 = d * 0.3, c2 = d * 0.62; const ph = t < c1 ? 0 : t < c2 ? 1 : 2; tb.visible = ph < 2; dinner.visible = ph === 1; mugs.forEach(m => { m.visible = ph === 0; }); dog.visible = ph === 2; const u = ph === 0 ? t : ph === 1 ? t - c1 : t - c2;
      if (ph === 0) { const k = hn([[0.1, 0], [0.4, 1.05], [0.55, 1]], u); A.pose(ps(idle(t, 1, 1), SIT, { rFwd: 40 + 40 * k, rUp: -24 * k, turn: 14 })); Cr.pose(ps(idle(t, 1, 2), SIT, { lFwd: 40 + 40 * k, lUp: -24 * k, turn: -14 })); hold(mugs[0], A, 'R', 0.2); hold(mugs[1], Cr, 'L', 0.2); face(A, t, [[0, 'happy']]); face(Cr, t, [[0, 'happy']]); }
      else if (ph === 1) { const ch_ = Math.abs(Math.sin(u * 9)); A.pose(ps(idle(t, 1, 1), SIT, { rFwd: 100 + ch_ * 20, rUp: -18, turn: 12, bob: ch_ * 0.03 })); Cr.pose(ps(idle(t, 1, 2), SIT, { lFwd: 100 + (1 - ch_) * 20, lUp: -18, turn: -12 })); face(A, t, [[0, 'cheese']]); face(Cr, t, [[0, 'cheerful']]); fl.scale.y = 1.6 + Math.sin(t * 30) * 0.2; }
      else { dog.userData.anim(t, { sit: 1, wag: 1, nod: Math.sin(t * 5) * 0.2 }); A.pose(ps(idle(t, 1, 1), SIT, { rFwd: 50, lFwd: 50, lean: 16 }, look(lookAt(A, [0, 2.6, -4.4]), 0.4))); Cr.pose(ps(idle(t, 1, 2), SIT, { rFwd: 50, lFwd: 50, lean: 16 }, look(lookAt(Cr, [0, 2.6, -4.4]), 0.4))); face(A, t, [[0, 'gleeful']]); face(Cr, t, [[0, 'beam']]); }
      const z = [10.5, 9.6, 8.8][ph]; C(cam, u / (d * 0.36), [0.5, 3.4, z], [0.4, 3.5, z - 0.6], [0, 3.1, -4.8], [0, 3.1, -4.8], 26 + ph * 2); }; },
  // 52 — Last week, I asked her to marry me.
  //   Blocking: golden evening on the lawn. Walt on one knee holds up a ring that catches the sun; Carol's hands fly to her face.
  //   Camera: low two-shot, both turned to the lens, the low sun between them (lens 26); push in.
  (S, cam) => { const E = W(S, cam, [0, -5], { time: 'golden', mess: 0 }); const A = walt(S, 'nervous', [-2.5, -1.0, -4.4], 62), Cr = carol(S, 'ooh', [2.5, 0.06, -4.8], -58); const rg = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.05, 8, 16), new THREE.MeshStandardMaterial({ color: 0xf2c030, emissive: 0xf2c030, emissiveIntensity: 1.6, metalness: 0.6, roughness: 0.3 })); S.add(rg); const sp = sparks(S, 0xfff2a0, 12); allow(S, ['walt', '*']);
    return (t, d) => { E.update(t); const k = hn([[0.1, 0], [0.5, 1.06], [0.65, 1]], t); A.pose(ps(idle(t, 1, 1), { rLeg: 88, lLeg: -6, rFwd: 40 + 50 * k, rUp: -4, nod: -10 * k, lean: 6 })); face(A, t, [[0, 'nervous'], [d * 0.6, 'eager']]); const h = hand(A, 'R'); rg.position.set(h[0], h[1] + 0.3, h[2]); rg.rotation.y = t * 3; sp(t, [h[0], h[1] + 0.3, h[2]], 0.55, 3, 0.6, 0.25);
      const g = sm(t, 0.45, 0.75); Cr.pose(ps(idle(t, 1, 2), { rFwd: 118 * g, lFwd: 118 * g, rUp: -26 * g, lUp: -26 * g, lean: -6 * g, nod: 8 })); face(Cr, t, [[0, 'ooh'], [0.5, 'gasp'], [d * 0.7, 'beam']]); E.key(0.6, 4.4, 4, 0.7, 0, 0xffe8d0, 18);
      C(cam, t / d, [0.6, 2.2, 8.4], [0.4, 2.6, 6.8], [0, 3.2, -4.6], [0, 3.4, -4.6], 26); }; },
  // 53 — She said yes. Then we both said, "We'll plan the wedding later."
  //   Blocking: both on their feet, a happy bounce — then, in perfect unison, the lazy back-handed flick from line 10 and the word. One beat later their smiles freeze.
  //   Camera: front two-shot, slow push (lens 26).
  (S, cam) => { const E = W(S, cam, [0, -5], { time: 'golden', mess: 0 }); const A = walt(S, 'gleeful', [-3.3, 0.06, -4.6], 20), Cr = carol(S, 'beam', [3.3, 0.06, -4.6], -20); E.key(0.6, 4.4, 4, 0.7, 0, 0xffe8d0, 18);
    return (t, d) => { E.update(t); const T = d * 0.52, T2 = d * 0.86; const fl = hn([[T - 0.25, 0], [T, 1], [T + 0.6, 0.3]], t); const tk = t > T - 0.2 && t < T2 - 0.1; for (const [P, sd, sdx] of [[A, 1, 0], [Cr, -1, 0.3]]) { P.pose(ps(idle(t, 1, sd + 1), t < T - 0.3 ? { bob: Math.abs(Math.sin(t * 9 + sdx)) * 0.3, rFwd: 150, lFwd: 150 } : sd > 0 ? { rFwd: 30 + fl * 60, rUp: fl * 26, tilt: 4 * fl } : { lFwd: 30 + fl * 60, lUp: fl * 26, tilt: -4 * fl }, tk ? talk(t + sdx) : {}, { turn: sd * 16 * (1 - sm(t, T2, T2 + 0.2)) }, anticipate(t, T))); }
      face(A, t, [[0, 'gleeful'], [T - 0.1, 'smug'], [T2, 'blank']]); face(Cr, t, [[0, 'beam'], [T - 0.1, 'smug'], [T2 + 0.08, 'blank']]); C(cam, t / d, [0.5, 4.0, 10.4], [0.3, 4.3, 8.6], [0, 4.2, -4.6], [0, 4.4, -4.6], 26); }; },
  // 54 — The road started to shake.
  //   Blocking: the ring on her finger buzzes; pebbles hop. Both heads turn west, very slowly, Walt first, Carol 0.3 s after.
  //   Camera: from the west, low, both faces in depth; handheld shake building (lens 30).
  (S, cam) => { const E = W(S, cam, [0, -5], { time: 'golden', mess: 0 }); const A = walt(S, 'blank', [-2.6, 0.06, -3.4], -20), Cr = carol(S, 'blank', [1.6, 0.06, -7.2], -30); E.key(-9, 4, -2, 0.5, 0, 0xffd8b0, 20);
    return (t, d) => { E.update(t); const q = sm(t, 0, d * 0.7); const a = sm(t, d * 0.25, d * 0.55), b = sm(t, d * 0.4, d * 0.7); A.pose(ps(idle(t, 1, 1), { turn: -56 * a, lean: -4 * a })); Cr.pose(ps(idle(t, 1, 2), { turn: -48 * b, rFwd: 40 * b, rUp: 10 })); face(A, t, [[0, 'blank'], [d * 0.6, 'worried']]); face(Cr, t, [[0, 'blank'], [d * 0.75, 'nervous']]);
      C(cam, t / d, [-13.5, 2.6, -1.4], [-12.6, 3.0, -1.8], [-0.8, 4.4, -5], [-0.8, 4.5, -5], 30); cam.position.x += Math.sin(t * 61) * 0.06 * q; cam.position.y += Math.sin(t * 47) * 0.08 * q; }; },
  // 55 — A wedding cake. Five tiers. Very fast.
  //   Blocking: (a) the hill, the low sun behind it: one tall white shape comes over the crest at a sprint, a tail of gift boxes behind it. (b) on the road: five tiers of wedding cake on two legs pounding straight at us, its long shadow arriving first, the little bride and groom hanging on at the top.
  //   Camera: (a) long lens down the road (lens 60); (b) on the tarmac, it runs into a close-up of its eyes (lens 22).
  (S, cam) => { const E = W(S, cam, [-60, 9], { time: 'golden', area: 80 }); const Ck = ch(S, 'cake', [0, 0, 0], 90, { s: 1.5 }); const H = horde75(S, 26, 11); const sh = shade(S, 1, 0.45);
    return (t, d) => { E.update(t); const cut = d * 0.4; const x = t < cut ? -372 + t * 34 : lerp(-150, -25.5, clamp01((t - cut) / (d - cut))); setC(Ck, x, hillY75(x) + 0.1, 9, 90); Ck.userData.anim(t, { run: 17, brow: 0.5, look: [0, 0.1], bounce: 1.6 }); H.update(t, (i, _, f) => { const xx = x - 14 - (i % 9) * 5 - f.ph, z = 9 + ((i % 5) - 2) * 3.6; return { x: xx, y: hillY75(xx) + 0.1, z, ry: Math.PI / 2, run: 18, s: 0.9 + (i % 3) * 0.2 }; }); sh.position.set(x + 24, 0.16, 9 - 4.6); sh.scale.set(24, 3.4, 1); sh.rotation.z = -0.19; sh.visible = t >= cut; E.focus(x + 10, 9);
      if (t < cut) { C(cam, t / cut, [-180, 6, 13], [-182, 6, 13], [-350, 20, 9], [-346, 19, 9], 60); shake(cam, t, 0, 0.4, cut); } else { C(cam, (t - cut) / (d - cut), [-18, 1.3, 10.4], [-18.6, 1.9, 10.2], [-60, 6, 9], [-40, 5.6, 9], 22); shake(cam, t, cut, 0.8, d - cut); } }; },
  // 56 — We were married by lunch.
  //   Blocking: Walt's mown lawn at noon. Walt in a bow tie, Carol in a veil, the wedding cake standing behind them like a proud best man; letters drift down like confetti; Hal claps at the edge. They look at each other, then at us; the cake shuts its eyes, content.
  //   Camera: front two-shot, the cake's eyes above and between their heads; slow push onto the faces (lens 26 → 30).
  (S, cam) => { const E = W(S, cam, [0, -5], { time: 'day', mess: 0, k: 0.78 }); const A = walt(S, 'beam', [-2.5, 0.06, -3.4], 14, { ...WALT, outfit: [...WALT.outfit, ['bowtie', { col: 0x22242c }]] }), Cr = carol(S, 'beam', [2.5, 0.06, -3.4], -14, { ...CAROL, outfit: [...CAROL.outfit, ['veil', {}]] }); const Ck = ch(S, 'cake', [0, 0.06, -9.2], 0, { s: 1.0 }); const Hl = mk(S, HAL, 'hal', 'cheerful', [-9.5, 0.06, -8], 30); const Lt = letters75(S, 70, 2);
    return (t, d) => { E.update(t); const lk = sm(t, 0.2, 0.6) * (1 - sm(t, d * 0.5, d * 0.7)); A.pose(ps(idle(t, 1, 1), { turn: 40 * lk, lUp: 24, tilt: 3 })); Cr.pose(ps(idle(t, 1, 2), { turn: -40 * lk, rUp: 24, tilt: -3 })); face(A, t, [[0, 'softsmile'], [d * 0.55, 'beam']]); face(Cr, t, [[0, 'blush'], [d * 0.6, 'cheerful']]); Ck.userData.anim(t, { blink: t > d * 0.7 ? 1 : 0, brow: -0.6, look: [0, -0.4], bob: Math.sin(t * 3) * 0.06 }); Hl.pose(ps(idle(t, 1, 3), { rFwd: 70 + Math.sin(t * 16) * 14, lFwd: 70 + Math.sin(t * 16) * 14, rUp: -16 - Math.sin(t * 16) * 10, lUp: -16 - Math.sin(t * 16) * 10 }));
      Lt.update(t, (i, _, f) => { const u = (t * 0.22 + f.r) % 1; return { x: -12 + f.r2 * 24 + Math.sin(t * 1.5 + f.ph) * 1.2, y: 15 - u * 15.5, z: -11 + f.r3 * 12, ry: t + f.ph, flap: Math.sin(t * 6 + f.ph) * 0.6, s: 0.8, pitch: Math.sin(t * 2 + f.ph) }; });
      C(cam, t / d, [0.4, 4.0, 10.6], [0.3, 4.2, 8.8], [0, 4.2, -4], [0, 4.0, -4], 26, 29); }; },
];
