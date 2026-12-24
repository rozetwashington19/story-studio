// Episode 069 — I Chased a Present All Night — lines 2–20: the rule, the proofs, Russ, midnight on Gift Hill, the gold box, Main Street.
import * as THREE from 'three';
import { idle, walk, run, D, hit, talk, lookAt, anticipate, POSES, herd69, bike69, gift69, rocker69, mug69 } from '../../engine/kit.js';
import { TW, W69, hillY69, C, mk, russ, doug, bell, wendy, parent, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hw, hn, sml, shake, look, face, hand, hold, hold2, allow, rel, camAt, go, runTo, giftTo, setG, goldBox, greenBox, box,
  sparks, puff, motes, SITP, CHEER, GRAB, prone, supine, CHOIR } from './common.js';

const N = (S, cam, O, o = {}) => TW(S, cam, O, { time: 'night', ...o });
const mesh = (g, m) => { const o = new THREE.Mesh(g, m); o.castShadow = true; return o; };
const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.7, ...o });
const book = (S) => { const b = mesh(new THREE.BoxGeometry(0.9, 0.12, 0.7), mat(0xc8281e)); S.add(b); return b; };

// the gold box turns and bolts: shared by lines 17–18
const SAW = [-14, hillY69(-172), -172];

export const SHOTS_A = [
  // 2 — In this world, Christmas presents run away.
  //   Blocking: Main Street at night. A mum bends to pick a red present off the snow: in the first 10 frames it jumps up on two legs, eyes wide, and bolts right; she grabs air and runs after it.
  //   Two more presents and a shouting dad cross behind. Camera: medium from the street, trucking right with the box (lens 26).
  (S, cam) => { const E = N(S, cam, W69.main); const M = rel(W69.main), K = camAt(cam, W69.main); const A = parent(S, 1, 'happy', M(-6, 0, 10), 90); const b = box(S, 0), b2 = box(S, 1), b3 = box(S, 2); const B = parent(S, 4, 'yell', M(-24, 0, 15), 90); const pf = puff(S); E.key(...M(2, 6, 22), 1.6);
    return (t, d) => { E.U(t); const T = 0.28;
      if (t < T) { setG(b, ...M(-2.6, 0, 10), 60); b.userData.anim(t, { eye: t > 0.1 ? 1.4 : 0.1, hop: hn([[0.08, 0], [0.2, 0.6], [T, 0]], t) }); A.pose(ps(idle(t), GRAB(sm(t, 0, 0.22)))); }
      else { giftTo(b, t, M(-2.6, 0, 10), M(27, 0, 12.5), T, d + 0.5, { eye: 1.4 }); if (t < T + 0.3) A.pose(ps(GRAB(1), { lean: 8, nod: -14 })); else runTo(A, t, M(-6, 0, 10), M(13, 0, 11.6), T + 0.3, d + 0.7, { extra: { rFwd: 44, lFwd: 44 } }); }
      face(A, t, [[0, 'happy'], [T - 0.1, 'gasp'], [T + 0.45, 'yell']]); pf(t, M(-2.6, 0.2, 10), T, 3.4, 0.8);
      giftTo(b2, t, M(-22, 0, 15.5), M(32, 0, 16), -0.3, d + 0.3); giftTo(b3, t, M(-32, 0, 13.6), M(16, 0, 14.2), 0, d + 0.5); runTo(B, t, M(-40, 0, 15), M(6, 0, 15), -0.2, d + 0.6, { extra: { rFwd: 50, lFwd: 50 } });
      const k = sm(t, T, d); K(0, [1 + k * 7, 3.3, 25 - k * 2], [0, 0, 0], [-2 + k * 8.5, 2.5, 10], [0, 0, 0], 26); }; },
  // 3 — Every Christmas Eve, at midnight, they come down the hill.
  //   Blocking: the foot of Gift Hill. THE GATE stands open on the top, pouring gold light; a river of presents bounces down the slope toward us. Six parents with their backs to us wait at the rope, pointing and hopping.
  //   Camera: low and wide behind the parents, tilting up the hill (lens 21) — SCALE shot.
  (S, cam) => { const E = N(S, cam, [0, 0, -150], { gate: 1, area: 90 }); const K = camAt(cam, W69.start); const H = herd69(S, 150, 3); const P = [-11, -6.6, -2.2, 2.2, 6.6, 11].map((x, i) => parent(S, i + 2, 'happy', [x, 0, -128 + (i % 2) * 1.2], 180));
    return (t, d) => { E.U(t); for (let i = 0; i < H.n; i++) { const q = H.r[i]; const z = -346 + ((q[4] / 6.283 * 200 + t * 36 + i * 1.3) % 200); const x = ((i * 37) % 61 - 30) * 1.0 + Math.sin(z * 0.06 + i) * 3; H.put(i, x, hillY69(z), z, Math.sin(z * 0.1 + i) * 14, t * 15 + i * 1.7, 1.15); } H.done();
      P.forEach((A, i) => A.pose(ps(idle(t, 1, i), i % 2 ? CHEER(t, 0.8, i) : { rFwd: 60 + Math.sin(t * 5 + i) * 6, rUp: 40, bob: Math.abs(Math.sin(t * 7 + i)) * 0.12 })));
      K(t / d, [5, 5.5, 31], [3, 6.5, 27], [0, 26, -90], [0, 30, -90], 21); }; },
  // 4 — Catch yours by sunrise, or you wait till next year.
  //   Blocking: Pine Street. (a) A dad sprints after a blue present and dives; it hops clear and he ploughs face-first into the snow. (b) Low close-up: he lifts his snowy face; behind him the box strolls off.
  //   Camera: (a) low medium, trucking (lens 26); (b) ground-level close-up on his face (lens 34).
  (S, cam) => { const E = N(S, cam, W69.pine); const A = parent(S, 7, 'determined', [-14, 0, 13], 90); const b = box(S, 1); const pf = puff(S, 20); const sn = mesh(new THREE.SphereGeometry(0.34, 10, 8), mat(0xf6faff, { roughness: 1 })); A.headMesh.add(sn); sn.position.set(0, 0.5, 0.25); sn.scale.set(1.5, 0.5, 1.2); E.key(6, 5, 24, 1.6);
    return (t, d) => { E.U(t); const cut = d * 0.56, T = cut * 0.52;
      if (t < cut) { const x = lerp(-14, -3.5, sm(t, 0, T + 0.25)); const k = sm(t, T, T + 0.22); place(A, x, 0.6 * k, 13, 90); prone(A, k); A.pose(k > 0.02 ? ps({ rUp: 150, lUp: 150, nod: -30 }) : ps(walk(t, 1.7, 46), { lean: 12, rFwd: 40, lFwd: 40 })); face(A, t, [[0, 'determined'], [T - 0.1, 'yell'], [T + 0.25, 'ko']]); sn.visible = false;
        const bx0 = lerp(-6, 2.5, sm(t, 0, T)), hop = t > T - 0.1 ? Math.sin(clamp01((t - T + 0.1) / 0.5) * Math.PI) * 3 : 0; setG(b, t > T - 0.1 ? 2.5 + (t - T + 0.1) * 5 : bx0, hop, 13, 90); b.userData.anim(t, { run: t < T - 0.1 || hop === 0 ? 22 : 0, eye: 1.3 }); pf(t, [1, 0.2, 13], T + 0.2, 5, 1); shake(cam, t, T + 0.2, 0.6, 0.4);
        C(cam, t / cut, [-2, 2.2, 27], [2, 2.0, 25], [-5, 1.8, 13], [0, 1.4, 13], 26); }
      else { const u = t - cut; place(A, -3.5, 0.6, 13, 90); prone(A, 1); const up = sm(u, 0.1, 0.5); A.pose({ rUp: 150 - up * 60, lUp: 150 - up * 60, nod: -66 * up }); face(A, u, [[0, 'ko'], [0.3, 'frazzled']]); sn.visible = true;
        giftTo(b, u, [8, 0, 14], [20, 0, 17], 0, 4); b.userData.anim(u, { run: 9, eye: 1 }); C(cam, u / (d - cut), [6.6, 1.3, 15.2], [5.8, 1.5, 14.6], [1.5, 1.2, 13], [1.5, 1.4, 13], 34); } }; },
  // 5 — Bicycles are the worst. They've got wheels.
  //   Blocking: Main Street. (a) A bicycle-shaped present whips left to right along the road; a man sprints after it and loses ground with every step. (b) From behind: it pops a wheelie as it rolls away; he drops to his knees.
  //   Camera: (a) pan with the bike from the pavement (lens 24); (b) low behind the man, the bike shrinking down the street (lens 28).
  (S, cam) => { const E = N(S, cam, W69.main); const M = rel(W69.main), K = camAt(cam, W69.main); const bk = bike69(); S.add(bk); const A = parent(S, 2, 'yell', M(-30, 0, 13), 90); E.key(...M(0, 6, 26), 1.5);
    return (t, d) => { E.U(t); const cut = d * 0.6;
      if (t < cut) { const x = -26 + t * 27; bk.position.set(...M(x, 0, 13)); bk.rotation.set(0, 0, 0); bk.userData.roll(x); runTo(A, t, M(-34, 0, 13.5), M(-34 + cut * 10, 0, 13.5), 0, cut + 0.01, { extra: { rFwd: 60, lFwd: 60 } }); K(t / cut, [-4, 2.6, 27], [4, 2.6, 26], [x * 0.8 - 2, 2.2, 13], [x * 0.8 - 2, 2.2, 13], 24); }
      else { const u = t - cut; const x = 14 + u * 24; bk.position.set(...M(x, 0, 13)); bk.rotation.set(0, 0, sm(u, 0.1, 0.4) * 0.6); bk.userData.roll(x); const k = sm(u, 0.15, 0.5); place(A, ...M(-2, -1.9 * k, 13.5), 90); A.pose(ps(idle(t), { rLeg: -80 * k, lLeg: -80 * k, lean: 4 * k, rUp: 20, lUp: 20, nod: -12 * k, turn: -30 * k })); E.key(...M(5, 3, 17), 3); face(A, u, [[0, 'yell'], [0.3, 'exhausted']]);
        K(u / (d - cut), [6.5, 2.2, 18.5], [5.6, 2.4, 17.6], [-1.6, 2.4, 13.5], [-1.6, 2.2, 13.5], 28); } }; },
  // 6 — Socks are slow. Everybody catches socks.
  //   Blocking: Main Street pavement. A small flat parcel shuffles along on tiny legs. A woman already carrying two parcels walks up behind it at strolling speed, bends and simply picks it up, bored.
  //   Camera: low medium from the road, slow push (lens 30).
  (S, cam) => { const E = N(S, cam, W69.main); const M = rel(W69.main), K = camAt(cam, W69.main); const A = parent(S, 5, 'flat', M(-8, 0, 12), 90); const sk = () => gift69({ w: 1.5, h: 0.55, d: 1.1, paper: '#fbf6ee', alt: '#d8281e', pat: 'dot', rib: 0x2f8a4a, legs: 0.3, tag: false }); const b = sk(); S.add(b); const c1 = sk(), c2 = sk(); S.add(c1, c2); E.key(...M(3, 5, 21), 1.6);
    return (t, d) => { E.U(t); const T = d * 0.55; const ax = lerp(-8, -2.2, sm(t, 0, T)); place(A, ...M(ax, 0, 12), 90); const bend = sm(t, T - 0.1, T + 0.25) * (1 - sm(t, T + 0.45, T + 0.8));
      A.pose(ps(t < T ? walk(t, 0.75, 26) : idle(t), { lFwd: 50, lUp: -10 }, { lean: 46 * bend, rFwd: 70 * bend + (t > T + 0.45 ? 40 : 0), nod: 10 * bend })); face(A, t, [[0, 'flat'], [T + 0.5, 'unimpressed']]);
      const hl = hand(A, 'L'); c1.position.set(hl[0], hl[1] - 0.1, hl[2] - 0.2); c2.position.set(hl[0], hl[1] + 0.75, hl[2] - 0.2); c1.rotation.y = c2.rotation.y = 1.4; c1.userData.anim(t, { eye: 0.4 }); c2.userData.anim(t, { eye: 0.4 });
      if (t < T + 0.3) { setG(b, ...M(-0.6 + t * 0.5, 0, 12), 90); b.userData.anim(t, { run: 7, eye: 0.9 }); } else { const hr = hand(A, 'R'); b.position.set(hr[0], hr[1] - 0.5, hr[2]); b.userData.anim(t, { run: 5, eye: 0.5 }); }
      K(t / d, [4.5, 1.9, 22], [3.6, 2.3, 19.5], [-1.6, 2.0, 12], [-1.4, 2.4, 12], 30); }; },
  // 7 — Old Mrs. Bell never runs at all. She sits on her porch, and hers just shows up.
  //   Blocking: Mrs. Bell's porch. (a) She rocks in her chair with a mug of cocoa while a dad chases a box across the foreground. (b) A purple present walks up the step by itself, stops at her slippers and looks up; she pats it.
  //   Camera: (a) wide on the porch from the lawn (lens 26); (b) medium on the step, push in (lens 30). PLANT: her chair.
  (S, cam) => { const E = N(S, cam, W69.bell); const rk = rocker69(); S.add(rk); rk.position.set(...W69.chair); const A = bell(S, 'chill', [W69.chair[0], W69.porch + 1.5 - 1.5 * 0.94 + 0.2, W69.chair[2]], 8); const mg = mug69(); S.add(mg); const b = box(S, 2, { paper: '#9a4ad0', alt: '#e8c8ff', rib: 0xf2c030 }); const fb = box(S, 0), F = parent(S, 9, 'yell', [-50, 0, 8], 90); E.key(-28, 6, 9, 2.2); allow(S, ['bell', '*']);
    return (t, d) => { E.U(t); const cut = d * 0.5; const rock = Math.sin(t * 1.7) * 0.06; rk.userData.rock(rock);
      if (t < cut) { A.pose(ps(idle(t, 1, 2), SITP, { rFwd: 62, rUp: -8, lFwd: 20 }, sm(t, 0.5, 0.9) * (1 - sm(t, 1.4, 1.8)) > 0 ? { rFwd: 50 * sm(t, 0.5, 0.9) * (1 - sm(t, 1.4, 1.8)), nod: -10 * sm(t, 0.5, 0.9) * (1 - sm(t, 1.4, 1.8)) } : {})); face(A, t, [[0, 'chill'], [1.5, 'happy']]); setG(b, -26, -40, 8);
        giftTo(fb, t, [-44, 0, 7], [-10, 0, 8], 0.1, cut + 0.3, { eye: 1.3 }); runTo(F, t, [-52, 0, 7.4], [-20, 0, 8], 0.1, cut + 0.4, { extra: { rFwd: 50, lFwd: 50 } }); C(cam, t / cut, [-23, 4.6, 19], [-25, 4.7, 16], [-30.5, 4.7, -2.6], [-30.5, 4.8, -2.6], 26); }
      else { const u = t - cut, n = d - cut; setG(fb, 0, -40, 0); F.root.visible = false; const pts = [[-25.6, 0, 9], [-26, 0, 2.4], [-26, 0.5, 1], [-26.4, 1, -1.2], [-27.6, 1, -2.4]]; const ks = [0, 0.3, 0.42, 0.58, 0.72].map(x => x * n); let p = pts[4], ry = -50, mv = 0; for (let i = 0; i < 4; i++) if (u >= ks[i] && u < ks[i + 1]) { const r = go(u, pts[i], pts[i + 1], ks[i], ks[i + 1]); p = r; ry = r[3]; mv = 1; } setG(b, p[0], p[1], p[2], mv ? ry : -62); b.userData.anim(u, { run: mv ? 11 : 0, eye: 1, lookX: mv ? 0 : -0.6, lookY: mv ? 0 : 1 });
        const lk = look(lookAt(A, [b.position.x, b.position.y + 1.5, b.position.z]), 0.9), pat = sm(u, n * 0.76, n * 0.9); A.pose(ps(idle(t, 1, 2), SITP, { rFwd: 62, rUp: -8 }, lk, { lFwd: 46 * pat, lUp: 26 * pat })); face(A, u, [[0, 'happy'], [n * 0.74, 'cheerful']]);
        C(cam, u / n, [-26, 3.6, 11.5], [-27, 3.8, 9], [-29.4, 3.4, -2.2], [-29.8, 3.5, -2.4], 30); }
      const hr = hand(A, 'R'); mg.position.set(hr[0], hr[1] - 0.2, hr[2] + 0.1); }; },
  // 8 — We all figured she was lucky.
  //   Blocking: close on Mrs. Bell in the chair: a sip of cocoa, then a small smug smile toward us. The purple box dozes against the chair leg.
  //   Camera: 3/4 close-up, slow push (lens 36).
  (S, cam) => { const E = N(S, cam, W69.bell); const rk = rocker69(); S.add(rk); rk.position.set(...W69.chair); const A = bell(S, 'chill', [W69.chair[0], W69.porch + 1.5 - 1.5 * 0.94 + 0.2, W69.chair[2]], 8); const mg = mug69(); S.add(mg); const b = box(S, 2, { paper: '#9a4ad0', alt: '#e8c8ff', rib: 0xf2c030 }); E.key(-29, 6, 6, 2.4); allow(S, ['bell', '*']);
    return (t, d) => { E.U(t); rk.userData.rock(Math.sin(t * 1.7) * 0.05); const sip = sm(t, 0.05, 0.3) * (1 - sm(t, 0.55, 0.8)); A.pose(ps(idle(t, 1, 2), SITP, { rFwd: 62 + 52 * sip, rUp: -8 - 8 * sip, nod: -12 * sip, lFwd: 20 }, { turn: 10 * sm(t, 0.7, 1.0) })); face(A, t, [[0, 'chill'], [0.75, 'smug']]);
      const hr = hand(A, 'R'); mg.position.set(hr[0], hr[1] - 0.2, hr[2] + 0.1); mg.rotation.x = -sip * 0.7; setG(b, -27.8, 1, -2.2, -60); b.userData.anim(t, { eye: 0.1, pant: 0.4 });
      faceCam(cam, t / d, hw(A), 14, { dist: 7.6, lens: 36, side: 1.4, up: 0.3, push: 1.0 }); }; },
  // 9 — I'm Russ. Number six, Pine Street. I have never caught one.
  //   Blocking: (a) Russ in pyjamas, scarf and orange shoes outside his front door, the brass 6 beside it; he gives an awkward little wave. (b) In the street: he dives at a blue box, it hops, he lands flat and it lands on his back.
  //   Camera: (a) medium push-in, the 6 over his shoulder (lens 28); (b) low wide (lens 26). PLANT: the 6.
  (S, cam) => { const E = N(S, cam, W69.pine); const A = russ(S, 'cheerful', [-1.3, 0, -0.6], 8); const b = box(S, 1); const pf = puff(S, 18); E.key(3, 6, 9, 2.4); allow(S, ['russ', '*']);
    return (t, d) => { E.U(t); const cut = d * 0.56;
      if (t < cut) { place(A, -1.3, 0, -0.6, 8); prone(A, 0); const w = sm(t, 0.1, 0.3) * (1 - sm(t, 1.0, 1.3)); A.pose(ps(idle(t), { rUp: 120 * w, rFwd: 20 * w, tilt: -5 * w + Math.sin(t * 9) * 4 * w }, t > 0.3 ? talk(t, 0.6) : {})); face(A, t, [[0, 'cheerful'], [1.1, 'fakesmile']]); setG(b, 0, -40, 0);
        C(cam, t / cut, [1.8, 4.3, 11.5], [1.4, 4.5, 8.8], [0.5, 4.3, -1], [0.6, 4.5, -1], 28); }
      else { const u = t - cut, T = 0.42; const x = lerp(-9, -1, sm(u, 0, T + 0.2)); const k = sm(u, T, T + 0.2); place(A, x, 0.6 * k, 14, 90); prone(A, k); A.pose(k > 0.02 ? { rUp: 150, lUp: 150, nod: -30 + 30 * sm(u, T + 0.5, T + 0.8) } : ps(walk(u, 1.6, 46), { lean: 12, rFwd: 50, lFwd: 50 })); face(A, u, [[0, 'determined'], [T - 0.1, 'yell'], [T + 0.3, 'ko']]);
        const hop = Math.sin(clamp01((u - T + 0.12) / 0.62) * Math.PI) * 3.4; const land = u > T + 0.5; setG(b, land ? 1.6 : 2.6 - sm(u, T - 0.1, T + 0.5) * 1.0, land ? 1.12 : Math.max(0, hop), 14, land ? -30 : 90); b.userData.anim(u, { run: u < T - 0.12 ? 22 : 0, eye: land ? 0.6 : 1.3, lookY: land ? -1 : 0 }); pf(u, [3, 0.2, 14], T + 0.2, 5, 1); shake(cam, u, T + 0.2, 0.6, 0.4);
        C(cam, u / (d - cut), [7, 1.8, 26], [5, 2, 24.4], [0, 1.8, 14], [1, 1.6, 14], 26); } }; },
  // 10 — Every year, my daughter asks. "Did you get it, Dad?"
  //   Blocking: the stoop of number six. Wendy (yellow pyjamas) stands on the step in front of the door, bouncing on her toes, looking up at Russ, who stands in the snow with empty hands (3/4 back to us, right of frame).
  //   Camera: over Russ's shoulder onto Wendy, slow push (lens 34).
  (S, cam) => { const E = N(S, cam, W69.pine); const W = wendy(S, 'eager', [0, 0.5, -4.5], 22); const A = russ(S, 'worried', [5.8, 0, 0.3], 205); E.key(3, 5, 4, 2.2);
    return (t, d) => { E.U(t); const q = t > d * 0.5; W.pose(ps(idle(t, 1, 3), look(lookAt(W, hd(A)), 0.9), { bob: Math.abs(Math.sin(t * 7)) * 0.1 * (1 - sm(t, d * 0.85, d)), rFwd: 30, lFwd: 30 }, q ? talk(t) : {})); face(W, t, [[0, 'eager'], [d * 0.5, 'happy'], [d * 0.9, 'worried']]);
      A.pose(ps(idle(t, 1, 1), look(lookAt(A, hd(W)), 0.8), { rUp: 24 * sm(t, d * 0.6, d * 0.9), lUp: 24 * sm(t, d * 0.6, d * 0.9), rFwd: 20 * sm(t, d * 0.6, d * 0.9), lFwd: 20 * sm(t, d * 0.6, d * 0.9) }));
      C(cam, t / d, [7.2, 4.8, 11.2], [6.5, 4.5, 9.4], [0.4, 3.7, -4.4], [0.3, 3.7, -4.4], 34); }; },
  // 11 — Every year, I say, next year.
  //   Blocking: two-shot from the lawn. Russ looks down at Wendy with a brave fake smile that slips; she looks up, then down at her slippers.
  //   Camera: medium two-shot, push toward Russ's face (lens 30).
  (S, cam) => { const E = N(S, cam, W69.pine); const W = wendy(S, 'worried', [-1.8, 0, 1.0], 40); const A = russ(S, 'fakesmile', [2.0, 0, 0.4], -28); E.key(1, 5.4, 9, 2.4);
    return (t, d) => { E.U(t); A.pose(ps(idle(t, 1, 1), look(lookAt(A, hd(W)), 0.75), talk(t, 0.7), { rFwd: 30 * sm(t, 0.2, 0.6), rUp: 10 })); face(A, t, [[0, 'fakesmile'], [d * 0.66, 'sad']]);
      const dn = sm(t, d * 0.6, d * 0.9); W.pose(ps(idle(t, 1, 3), look(lookAt(W, hd(A)), 0.9 * (1 - dn)), { nod: 22 * dn })); face(W, t, [[0, 'worried'], [d * 0.6, 'frown']]);
      C(cam, t / d, [-0.4, 3.9, 14.6], [0.3, 4.1, 12.6], [0.0, 3.6, 0.7], [0.4, 3.8, 0.6], 30); }; },
  // 12 — My neighbor Doug, at number nine, trains for it all summer.
  //   Blocking: outside number nine (the brass 9 by the door, four gold trophies in the snow). (a) Doug in a red tracksuit and headband does high knees, fists pumping. (b) He stops, hands on hips, and gives us a huge smug grin.
  //   Camera: (a) medium, the 9 over his shoulder (lens 26); (b) 3/4 close-up, push (lens 36). PLANT: the 9.
  (S, cam) => { const E = N(S, cam, W69.doug); const A = doug(S, 'determined', [30, 0, 0.5], 4); E.key(33, 6, 10, 2.4);
    return (t, d) => { E.U(t); const cut = d * 0.58;
      if (t < cut) { A.pose(ps(walk(t, 1.5, 58), { rFwd: 30, lFwd: 30, bob: Math.abs(Math.sin(t * 12)) * 0.2 })); face(A, t, [[0, 'determined']]); C(cam, t / cut, [33.4, 3.6, 15.5], [32.8, 3.9, 12.6], [31.4, 3.8, 0], [31.4, 4.0, 0], 26); }
      else { const u = t - cut; A.pose(ps(idle(t, 1.4, 1), hit([[0, {}], [0.3, POSES.hips]], u), { tilt: 5 * sm(u, 0.3, 0.6) })); face(A, u, [[0, 'determined'], [0.25, 'smug'], [0.9, 'cocky']]); faceCam(cam, u / (d - cut), hd(A), 4, { dist: 7.2, lens: 36, side: -1.5, up: 0.1, push: 1.0 }); } }; },
  // 13 — So this year, I bought running shoes.
  //   Blocking: ground-level close-up of two brand-new orange shoes in the snow, bouncing on their toes; tilt up the pyjamas to Russ's determined face.
  //   Camera: low at the shoes, then a crane up to the face (lens 34 → 30).
  (S, cam) => { const E = N(S, cam, W69.pine); const A = russ(S, 'determined', [0, 0, 3], -12); const sp = sparks(S, 0xffb060, 26); E.key(2.5, 3, 10, 2.6);
    return (t, d) => { E.U(t); const b = Math.abs(Math.sin(t * 8)); A.pose(ps(idle(t), { bob: b * 0.22, rLeg: Math.sin(t * 8) * 14, lLeg: -Math.sin(t * 8) * 14, rFwd: 24 + Math.sin(t * 8) * 16, lFwd: 24 - Math.sin(t * 8) * 16 })); face(A, t, [[0, 'determined'], [d * 0.75, 'cocky']]); sp(t, [0, 0.5, 3.6], 0.12, 4, 0.5, 0.4);
      const k = sm(t, d * 0.4, d * 0.92); C(cam, 0, [2.2 - k * 0.8, 0.8 + k * 3.6, 8.6 + k * 2.6], [0, 0, 0], [0, 0.6 + k * 3.8, 3], [0, 0, 0], 34 - k * 4); }; },
  // 14 — Midnight. The gate opened.
  //   Blocking: the top of Gift Hill. The two great red doors of THE GATE swing toward us; gold light floods out and the first presents sprint out between them.
  //   Camera: very low and wide on the plateau, creeping in (lens 20) — SCALE shot, hero angle.
  (S, cam) => { const E = N(S, cam, [0, 54, -330], { area: 80 }); const H = herd69(S, 60, 5); const pf = puff(S, 26);
    return (t, d) => { E.U(t); const k = hn([[0.1, 0], [1.25, 1]], t); E.gate(k);
      for (let i = 0; i < H.n; i++) { const u = t - 0.75 - i * 0.022; if (u < 0) { H.hide(i); continue; } const z = -352 + u * 30; const x = ((i * 37) % 27 - 13) * (1 + u * 0.3); H.put(i, x, hillY69(z), z, 0, t * 15 + i * 1.7, 1.2); } H.done(); pf(t, [0, 54.3, -344], 0.8, 16, 1.4); shake(cam, t, 0.12, 0.5, 0.5);
      C(cam, t / d, [9, 55.6, -296], [7, 56.2, -302], [0, 72, -348], [0, 74, -348], 20); }; },
  // 15 — Three hundred presents. One hill. Every parent in town.
  //   Blocking: (a) on the slope: the whole herd bounds down past the lens, the lit gate above. (b) The start rope: fifteen parents in pyjamas in a line, crouched to sprint; Doug stretches, Russ swallows. On "town" they all charge.
  //   Camera: (a) low on the slope looking up (lens 22); (b) an oblique along the line of faces, pulling back as they break (lens 24) — CROWD shot.
  (S, cam) => { const E = N(S, cam, [0, 0, -150], { gate: 1, area: 90 }); const H = herd69(S, 170, 7); const xs = [-27.6, -23, -18.4, -13.8, -9.2, -4.6, 0, 4.6, 9.2, 13.8, 18.4, 23, 27.6]; const P = xs.map((x, i) => i === 6 ? russ(S, 'nervous', [x, 0, -134], 180) : i === 5 ? doug(S, 'smug', [x, 0, -134], 180) : parent(S, i, 'determined', [x, 0, -134 + (i % 2) * 0.8], 180)); E.key(-12, 6, -150, 2.6); E.key(8, 7, -152, 1.6, 1);
    return (t, d) => { E.U(t); const cut = d * 0.42; for (let i = 0; i < H.n; i++) { const q = H.r[i]; const z = -346 + ((q[4] / 6.283 * 200 + t * 36 + i * 1.3) % 190); const x = ((i * 37) % 61 - 30) + Math.sin(z * 0.06 + i) * 3; H.put(i, x, hillY69(z), z, Math.sin(z * 0.1 + i) * 14, t * 15 + i * 1.7, 1.15); } H.done();
      if (t < cut) { P.forEach(A => { A.root.visible = false; }); C(cam, t / cut, [38, hillY69(-204) + 2.4, -204], [36, hillY69(-201) + 2.8, -201], [-4, 37, -262], [-3, 35, -258], 22); }
      else { const u = t - cut, n = d - cut, T = n * 0.7; P.forEach((A, i) => { A.root.visible = true; const x = xs[i], go2 = Math.max(0, u - T - (i % 3) * 0.05); place(A, x, 0, -134 + (i % 2) * 0.8 - go2 * 9, 180); const cr = 1 - sm(u, T - 0.1, T + 0.1);
          if (i === 5) A.pose(go2 ? ps(walk(u, 1.7, 46), { lean: 12 }) : ps(idle(t, 1, i), { rUp: 150, lUp: 20, bodyTilt: 12 * Math.sin(t * 3) })); else A.pose(go2 ? ps(walk(u + i, 1.6, 46), { lean: 12, rFwd: 30, lFwd: 30 }) : ps(idle(t, 1.5, i), { lean: 16 * cr, rLeg: 24 * cr, lLeg: -18 * cr, rFwd: 30 * cr, lFwd: -20 * cr }));
          if (i === 6) face(A, u, [[0, 'nervous'], [T - 0.2, 'determined'], [T + 0.1, 'yell']]); else if (i !== 5) face(A, u, [[0, 'determined'], [T + 0.05 + (i % 3) * 0.05, i % 2 ? 'yell' : 'maniac']]); });
        C(cam, u / n, [-9, 4.2, -144.5], [-11, 4.5, -148.5], [1.5, 4, -134.5], [0.5, 4, -137], 24); } }; },
  // 16 — Then I saw it. Gold paper. Red bow. And a great big six on the tag.
  //   Blocking: (a) Russ runs up the foot of the hill through the stream of boxes, slows, his head turns, his jaw drops. (b) The gold box alone on a hump of snow, moon and gate behind it, gold sparkles drifting off its bow; it looks left and right.
  //   (c) Macro on the tag swinging from the bow: a big "6" (with the string hole at the BOTTOM of the card). Camera: (a) front medium, push (lens 30); (b) low hero angle (lens 30); (c) macro (lens 50). COLOUR: gold sparkles = the gold box.
  (S, cam) => { const E = N(S, cam, [0, 0, -160], { gate: 1 }); const A = russ(S, 'determined', [3, 0, -146], 196); const g = goldBox(S); const H = herd69(S, 40, 9); const mo = motes(S, 0xffd040, 40); E.key(1, 6, -157, 2.4); E.key(-11, 5, -160, 1.4, 1, 0xffe6b0);
    return (t, d) => { E.U(t); const c1 = d * 0.27, c2 = d * 0.6; setG(g, SAW[0], SAW[1], SAW[2], 20); g.userData.anim(t, { eye: 1, lookX: Math.sin(t * 2.4) * 0.9, hop: Math.abs(Math.sin(t * 3)) * 0.06 }); mo(t, [SAW[0], SAW[1] + 2.4, SAW[2]], 1, 1.8, 3.4, 0.3);
      for (let i = 0; i < H.n; i++) { const q = H.r[i]; const z = -230 + ((q[4] / 6.283 * 120 + t * 30 + i * 3) % 120); const x = ((i * 37) % 41 - 20) * 1.5; if (Math.abs(x - 3) < 4 || Math.abs(x + 14) < 5) { H.hide(i); continue; } H.put(i, x, hillY69(z), z, 0, t * 15 + i * 1.7, 1.1); } H.done();
      if (t < c1) { const k = sm(t, 0, c1 * 0.5); place(A, 3, hillY69(-144 - k * 4), -144 - k * 4, 196); const tn = sm(t, c1 * 0.45, c1 * 0.75); A.pose(ps(k < 0.98 ? walk(t, 1.2, 40) : idle(t), { turn: 46 * tn, nod: -6 * tn })); face(A, t, [[0, 'determined'], [c1 * 0.6, 'ooh']]); C(cam, t / c1, [0.5, 4.6, -158], [1, 4.8, -156.4], [3, 4.6, -148], [3, 4.7, -148], 30); }
      else if (t < c2) { A.root.visible = false; C(cam, (t - c1) / (c2 - c1), [-9.5, 1.6, -161], [-10.6, 1.9, -163], [SAW[0], SAW[1] + 2.5, SAW[2]], [SAW[0], SAW[1] + 2.7, SAW[2]], 30); }
      else { A.root.visible = false; g.userData.anim(t, { eye: 1, lookX: 0 }); g.userData.tag.rotation.z = Math.sin(t * 5) * 0.12; g.updateMatrixWorld(true); const p = g.userData.tag.getWorldPosition(new THREE.Vector3()); C(cam, (t - c2) / (d - c2), [p.x + 1.1, p.y - 0.6, p.z + 4.6], [p.x + 0.8, p.y - 0.7, p.z + 3.7], [p.x, p.y - 0.95, p.z], [p.x, p.y - 0.95, p.z], 50); } }; },
  // 17 — It saw me too.
  //   Blocking: close on the gold box. Its eyes slide across to the lens and go huge; a tiny startled hop.
  //   Camera: close-up at eye height, quick push (lens 40).
  (S, cam) => { const E = N(S, cam, [0, 0, -160], { gate: 1 }); const g = goldBox(S); E.key(-11, 5, -160, 1.6, 0, 0xffe6b0);
    return (t, d) => { E.U(t); const k = sm(t, 0.15, 0.4); setG(g, SAW[0], SAW[1], SAW[2], 20); g.userData.anim(t, { eye: 1 + k * 0.6, lookX: -0.9 + k * 0.9 + 0.4 * k, hop: Math.sin(clamp01((t - 0.4) / 0.3) * Math.PI) * 0.5 });
      C(cam, t / d, [-10.4, SAW[1] + 2.6, -164.6], [-11, SAW[1] + 2.6, -165.6], [SAW[0], SAW[1] + 2.3, SAW[2]], [SAW[0], SAW[1] + 2.4, SAW[2]], 40); }; },
  // 18 — It ran.
  //   Blocking: the box spins on the spot and bolts left along the foot of the hill in a puff of snow; Russ lunges into frame after it, arms out.
  //   Camera: medium, whip pan left with the box (lens 26).
  (S, cam) => { const E = N(S, cam, [0, 0, -160], { gate: 1 }); const g = goldBox(S); const A = russ(S, 'yell', [0, 0, -160], -90); const pf = puff(S, 20); E.key(-14, 6, -152, 2);
    return (t, d) => { E.U(t); const T = 0.16; if (t < T) { setG(g, SAW[0], SAW[1], SAW[2], 20 - sm(t, 0, T) * 110); g.userData.anim(t, { eye: 1.6 }); } else giftTo(g, t, SAW, [-60, hillY69(-166), -166], T, T + 1.5, { eye: 1.5 });
      runTo(A, t, [-6, hillY69(-165), -165], [-40, hillY69(-167), -167], 0.05, 2.4, { extra: { rFwd: 60, lFwd: 60 } }); pf(t, [SAW[0], SAW[1] + 0.2, SAW[2]], T, 5, 0.9);
      const k = sm(t, T, d); C(cam, 0, [-10 - k * 5, 2.8, -156], [0, 0, 0], [-13 - k * 9, SAW[1] + 2.4, -170], [0, 0, 0], 26); }; },
  // 19 — Down Main Street. Straight through the choir.
  //   Blocking: (a) the gold box tears along Main Street under the string lights, Russ six strides behind. (b) Four carollers singing on their riser: the box shoots between the middle two, Russ barrels through after it — the middle two leap apart, songbooks fly.
  //   Camera: (a) trucking side-on with the runners (lens 26); (b) front medium on the choir, a jolt as Russ hits (lens 24).
  (S, cam) => { const E = N(S, cam, W69.main); const M = rel(W69.main), K = camAt(cam, W69.main); const g = goldBox(S); const A = russ(S, 'yell', M(-30, 0, 11), 90); const cx = [-7.5, -3.2, 3.2, 7.5]; const Ch = cx.map((x, i) => mk(S, CHOIR[i], 'singer' + i, 'happy', M(x, 0.7, -4.6), 0)); const bk = Ch.map(() => book(S)); const pf = puff(S, 18); E.key(...M(0, 6, 10), 2.6); allow(S, ['russ', '*']);
    return (t, d) => { E.U(t); const cut = d * 0.42;
      if (t < cut) { giftTo(g, t, M(-34, 0, 11), M(-34 + cut * 15, 0, 11), 0, cut + 0.01, { eye: 1.3 }); runTo(A, t, M(-39.5, 0, 11.4), M(-39.5 + cut * 14.6, 0, 11.4), 0, cut + 0.01, { extra: { rFwd: 50, lFwd: 50 } }); Ch.forEach((c, i) => { c.pose(ps(idle(t, 1, i), talk(t, 1), { rFwd: 70, lFwd: 70, rUp: -14, lUp: -14 })); const h = hand(c, 'R'); bk[i].position.set(h[0] - 0.5, h[1] + 0.1, h[2] + 0.2); bk[i].rotation.set(0.9, 0, 0); });
        const x = -34 + t * 15; K(0, [x + 2, 3.2, 28], [0, 0, 0], [x - 2.6, 2.6, 11], [0, 0, 0], 26); }
      else { const u = t - cut, n = d - cut, T1 = n * 0.3, T2 = n * 0.58; const pts = [M(-9, 0, 9), M(0, 0.7, -4.4), M(11, 0, -8.6)];
        if (u < T1) giftTo(g, u, pts[0], pts[1], 0, T1, { eye: 1.4 }); else giftTo(g, u, pts[1], pts[2], T1, T1 + 0.5, { eye: 1.4 }); if (u < T2) runTo(A, u, M(-15, 0, 12), pts[1], T2 - 0.75, T2, { extra: { rFwd: 60, lFwd: 60 } }); else runTo(A, u, pts[1], M(12, 0, -8.6), T2, T2 + 0.6, { extra: { rFwd: 60, lFwd: 60 } }); face(A, u, [[0, 'yell'], [T2, 'wince']]);
        Ch.forEach((c, i) => { const mid = i === 1 || i === 2, s = i < 2 ? -1 : 1; const j = sm(u, T1 - 0.12, T1 + 0.12), j2 = sm(u, T2 - 0.1, T2 + 0.15); const hop = mid ? Math.sin(clamp01((u - T2 + 0.1) / 0.6) * Math.PI) * 1.2 : 0; place(c, ...M(cx[i] + (mid ? s * 1.0 * j2 : s * 3.4 * j2), 0.7 + hop, -4.6 - (mid ? 0.6 * j2 : 0)), s * -12 * j);
          c.pose(ps(idle(t, 1, i), u < T1 - 0.1 ? talk(t, 1) : {}, { rFwd: 70 - 40 * j, lFwd: 70 - 40 * j, rUp: -14 + (mid ? 160 : 24) * j2, lUp: -14 + (mid ? 160 : 24) * j2, bodyTilt: mid ? -s * 14 * j2 : 0, turn: -s * 30 * j * (mid ? 0 : 1) })); face(c, u, [[0, 'happy'], [T1 - 0.05 + i * 0.03, 'gasp'], [T2, mid ? 'terror' : 'appalled']]);
          const fl = Math.max(0, u - T2); if (!fl || !mid) { const h = hand(c, 'R'); bk[i].position.set(h[0] - 0.5, h[1] + 0.1, h[2] + 0.2); bk[i].rotation.set(0.9, 0, 0); S.userData['b' + i] = [h[0] - 0.5, h[1] + 0.1, h[2] + 0.2]; } else { const b0 = S.userData['b' + i] || M(cx[i], 4, -4); bk[i].position.set(b0[0] + s * fl * 3, b0[1] + fl * 9 - fl * fl * 11, b0[2] + fl * 2.4); bk[i].rotation.set(fl * 9, fl * 7, 0); } });
         shake(cam, u, T2, 0.8, 0.4); K(u / n, [1.5, 3.7, 15.5], [0.6, 4.1, 13], [0, 3.9, -4.4], [0, 4.2, -4.4], 24); } }; },
  // 20 — "Sorry!"
  //   Blocking: Russ, still running, twists round to shout back over his shoulder with a wince and a raised hand; behind him two carollers sit in the snow.
  //   Camera: tracking in front of him, 3/4 (lens 30).
  (S, cam) => { const E = N(S, cam, W69.main); const M = rel(W69.main); const A = russ(S, 'wince', M(14, 0, 4), 70); const c1 = mk(S, CHOIR[1], 'singer1', 'ko', M(-4, -1.45, -1.6), 30), c2 = mk(S, CHOIR[2], 'singer2', 'appalled', M(3.4, -1.45, -2.6), -20); E.key(...M(24, 5, 12), 2.4);
    return (t, d) => { E.U(t); const x = 14 + t * 9; place(A, ...M(x, 0, 4 + t * 2), 70); A.pose(ps(walk(t, 1.3, 44), { bodyTurn: -40, turn: -30, rUp: 110, rFwd: -30, lean: 6 }, talk(t, 1))); c1.pose(ps(idle(t, 1, 1), SITP, { rUp: 30, lUp: 30 })); c2.pose(ps(idle(t, 1, 2), SITP, { rUp: 60, rFwd: 40 }));
      C(cam, 0, M(x + 6.4, 4.2, 12.5 + t * 2), [0, 0, 0], M(x + 0.3, 4.4, 4 + t * 2), [0, 0, 0], 30); }; },
];
