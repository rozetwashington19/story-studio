// Episode 069 — I Chased a Present All Night — lines 40–60: sunrise, the little green box, what presents really do, home, socks, next Christmas Eve.
import * as THREE from 'three';
import { idle, walk, run, D, hit, talk, lookAt, anticipate, POSES, HUG, herd69, gift69, bike69, rocker69, chair69, mug69, sock69 } from '../../engine/kit.js';
import { TW, W69, hillY69, C, mk, russ, doug, bell, wendy, parent, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hw, hn, sml, shake, look, face, hand, hold, hold2, allow, rel, camAt, go, runTo, giftTo, setG, goldBox, greenBox, box,
  sparks, puff, motes, flash, SITP, CHEER, GRAB, prone, supine, russSocks } from './common.js';

const N = (S, cam, O, o = {}) => TW(S, cam, O, { time: 'night', ...o });
const SR = (S, cam, O, o = {}) => TW(S, cam, O, { time: 'sunrise', ...o });
const mesh = (g, m) => { const o = new THREE.Mesh(g, m); o.castShadow = true; return o; };
const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.7, ...o });
const Rf = rel(W69.roofs), P = rel(W69.pond), RY = W69.ridge;
const soot = (A, k = 1) => { A.faceMat.color.setRGB(1 - 0.42 * k, 1 - 0.46 * k, 1 - 0.46 * k); };
// Russ on the creek bank at sunrise
const SIT = [234, -1.45, 240], SRY = -34, FOOT = [232.4, 0, 242.4];
const sitRuss = (S, f) => russ(S, f, SIT, SRY);
// striped socks pulled on over the feet
const socksOn = (A, col = '#d8281e') => { for (const leg of [A.legR, A.legL]) { const s = sock69(col, 1); s.scale.set(1.8, 1.0, 1.2); s.position.set(0, -2.06, 0); leg.add(s); } };
const carry = (g, A, dy = -0.5, dz = 0.5) => { const a = hand(A, 'R'), b = hand(A, 'L'); const ry = A.root.rotation.y; g.position.set((a[0] + b[0]) / 2 + Math.sin(ry) * dz, (a[1] + b[1]) / 2 + dy, (a[2] + b[2]) / 2 + Math.cos(ry) * dz); g.rotation.y = ry; };
// the lawn of number six, next Christmas Eve: Russ in a lawn chair, Mrs. Bell in her rocker, Wendy on a little crate, cocoa all round
const lawn = (S, f = 'chill') => { const ch = chair69(); S.add(ch); ch.position.set(-2.6, 0, 1.5); const rk = rocker69(); S.add(rk); rk.position.set(2.6, 0, 1.5); const cr = mesh(new THREE.BoxGeometry(2, 1.1, 2), mat(0x8a5a2a)); cr.position.set(7.4, 0.55, 1.7); S.add(cr);
  const R = russSocks(S, f, [-2.6, 0, 1.6], 4); socksOn(R); const B = bell(S, f, [2.6, 0.38, 1.6], -4); const W = wendy(S, 'happy', [7.4, 1.1 - 1.5 * 0.72, 1.8], -10); socksOn(W, '#2f8a4a'); const mugs = [mug69(0xd8281e), mug69(0x8a5ad0), mug69(0xffd23a)]; mugs.forEach(m => S.add(m)); allow(S, ['russ', '*'], ['bell', '*'], ['wendy', '*']);
  return { R, B, W, rk, mugs, pose(t, sipR = 0, sipB = 0, sipW = 0, extraR = {}) { rk.userData.rock(Math.sin(t * 1.7) * 0.05); R.pose(ps(idle(t, 1, 1), SITP, { rFwd: 62 + 52 * sipR, rUp: -8, nod: -12 * sipR, lFwd: 18 }, extraR)); B.pose(ps(idle(t, 1, 2), SITP, { rFwd: 62 + 52 * sipB, rUp: -8, nod: -12 * sipB, lFwd: 18 })); W.pose(ps(idle(t, 1, 3), SITP, { rFwd: 62 + 52 * sipW, rUp: -8, nod: -12 * sipW, lFwd: 18, rLeg: Math.sin(t * 5) * 10, lLeg: -Math.sin(t * 5) * 10 }));
      [R, B, W].forEach((A, i) => { const h = hand(A, 'R'); mugs[i].position.set(h[0], h[1] - 0.2, h[2] + 0.1); }); } }; };

export const SHOTS_C = [
  // 40 — I sat down in the snow. Next year, I guess.
  //   Blocking: SUNRISE (the grade flips from pink to gold). Russ takes two tired steps up the snowy bank of the creek and drops to sitting, shoulders down; his shadow runs long across the snow. The bridge behind him is empty now.
  //   Camera: wide from the ice, slow push; low sun raking from the right (lens 24) — SHADOW shot.
  (S, cam) => { const E = SR(S, cam, [232, 0, 240]); const A = russ(S, 'sad', [231, 0, 241.5], 60); E.key(229, 4, 252, 2.4);
    return (t, d) => { E.U(t); const T = 0.7; if (t < T) { runTo(A, t, [230.2, 0, 242.4], [SIT[0], 0, SIT[2]], 0, T, { amp: 22, extra: { lean: 14, nod: 14 } }); } else { const k = hn([[T, 0], [T + 0.4, 1]], t); place(A, SIT[0], -1.45 * k, SIT[2], lerp(60, SRY, sm(t, T, T + 0.3))); A.pose(ps(idle(t, 0.6), { rLeg: 88 * k, lLeg: 88 * k, lean: 16 * k, nod: 24 * k, rFwd: 30 * k, lFwd: 30 * k })); }
      face(A, t, [[0, 'exhausted'], [T + 0.3, 'sad']]); C(cam, t / d, [227.4, 2.7, 256.5], [228.6, 2.9, 254], [233, 2.6, 240], [233.4, 2.4, 240], 24); }; },
  // 41 — Then something bumped my boot.
  //   Blocking: ground level at his orange shoes. A tiny green box trots in from the left and walks straight into his toe — bump. It backs up a step, and bumps it again.
  //   Camera: low close-up at the shoes, tiny push (lens 36).
  (S, cam) => { const E = SR(S, cam, [232, 0, 240]); const A = sitRuss(S, 'sad'); const g = greenBox(S); const sp = sparks(S, 0xbfffc0, 14), sp2 = sparks(S, 0xbfffc0, 14); E.key(231, 2.5, 249, 2.6);
    return (t, d) => { E.U(t); const b1 = d * 0.36, b2 = d * 0.7; const x = t < b1 ? lerp(228.4, 231.5, sm(t, 0, b1)) : t < b2 ? 231.5 - Math.sin((t - b1) / (b2 - b1) * Math.PI) * 0.9 : 231.5 - Math.sin(clamp01((t - b2) / 0.5) * Math.PI) * 0.4; setG(g, x, 0, 242.9, 96); g.userData.anim(t, { run: t < b1 || (t > b1 + 0.12 && t < b2) ? 20 : 0, eye: 1, lookY: 0.6, tagK: 1, pant: 0.6 });
      const j = (T) => { const u = (t - T) / 0.3; return u > 0 && u < 1 ? Math.sin(u * Math.PI) : 0; }; A.pose(ps(idle(t, 0.6), { rLeg: 88, lLeg: 88 + j(b1) * 8 + j(b2) * 8, lean: 16, nod: 24, rFwd: 30, lFwd: 30 })); sp(t, [232.1, 0.6, 242.8], b1, 3, 0.4, 0.3); sp2(t, [232.1, 0.6, 242.8], b2, 3, 0.4, 0.3);
      C(cam, t / d, [230.8, 0.9, 248.6], [231.1, 1.0, 247.6], [231.6, 0.75, 242.8], [231.7, 0.8, 242.8], 36); }; },
  // 42 — A little green box. One squashed corner. Number six.
  //   Blocking: (a) the green box looks straight up at him, panting, one corner caved in and patched with tape. (b) Macro: its tag, the right way up — 6.
  //   Camera: (a) low 3/4 close-up, push (lens 40); (b) macro on the tag (lens 50). COLOUR: green = the little box (green sparks all episode).
  (S, cam) => { const E = SR(S, cam, [232, 0, 240]); const A = sitRuss(S, 'whoa'); const g = greenBox(S); E.key(234, 2.5, 248, 2.8);
    return (t, d) => { E.U(t); const cut = d * 0.56; setG(g, 231.3, 0, 242.9, 62); g.userData.anim(t, { eye: 1.3, lookY: 1, lookX: 0.4, tagK: 1, pant: 1 }); A.pose(ps(idle(t, 0.6), SITP, { lean: 14, nod: 20 }, look(lookAt(A, [231.3, 1, 242.9]), 0.8))); g.updateMatrixWorld(true); const p = g.userData.tag.getWorldPosition(new THREE.Vector3());
      if (t < cut) C(cam, t / cut, [233.6, 1.5, 247.2], [233.2, 1.4, 246.2], [231.4, 0.95, 242.9], [231.4, 1.0, 242.9], 40); else C(cam, (t - cut) / (d - cut), [p.x + 1.3, p.y - 0.25, p.z + 2.5], [p.x + 1.1, p.y - 0.3, p.z + 2.1], [p.x, p.y - 0.6, p.z], [p.x, p.y - 0.6, p.z], 50); }; },
  // 43 — It was out of breath.
  //   Blocking: the box heaves twice and topples over backward, legs in the air, one foot twitching. Russ leans over it.
  //   Camera: medium low, Russ's knees and face above the box (lens 30).
  (S, cam) => { const E = SR(S, cam, [232, 0, 240]); const A = sitRuss(S, 'whoa'); const g = greenBox(S); const pf = puff(S, 8); E.key(232, 3.5, 250, 2.8);
    return (t, d) => { E.U(t); const T = d * 0.42, k = sm(t, T, T + 0.22); g.rotation.order = 'YXZ'; setG(g, 231.3 - k * 0.7, 0.6 * k, 242.9, 62); g.rotation.x = -Math.PI / 2 * k; g.userData.anim(t, { eye: 1.3 - k * 1.1, pant: 1, tagK: 1 }); g.userData.legR.rotation.x = k * Math.sin(t * 22) * 0.4; 
      A.pose(ps(idle(t, 0.6), SITP, { lean: 14 + 10 * k, nod: 20 }, look(lookAt(A, [231.3, 1, 242.9]), 0.8))); face(A, t, [[0, 'whoa'], [T + 0.2, 'worried']]); C(cam, t / d, [231.2, 2.0, 250.6], [231.4, 2.2, 249.4], [232.4, 1.9, 241.8], [232.4, 2.0, 241.8], 30); }; },
  // 44 — It had followed me all night. The pond. The rooftops. The chimney.
  //   Blocking: NIGHT again, four quick memories from the little box's side. (a) Pine Street: low behind the green box, plodding after Russ's back far ahead. (b) The pond: it skids in circles on the ice while Russ slides away on his stomach.
  //   (c) The rooftops: it wobbles along the ridge, tiny against the moon. (d) The chimney: it stands right beside Russ, who is stuck up to the armpits and looking the other way; it pats his arm. Camera: one angle each, 0.8 s (lens 28 / 26 / 22 / 28).
  (S, cam) => { const E = N(S, cam, W69.pine, { area: 80 }); const A = russ(S, 'exhausted', [0, 0, 15], 90); const g = greenBox(S); const ic = sparks(S, 0xbfffc0, 20); E.key(0, 5, 26, 2); allow(S, ['russ', '*']);
    return (t, d) => { E.U(t); const c1 = d * 0.3, c2 = d * 0.52, c3 = d * 0.74; g.rotation.order = 'YXZ'; g.rotation.x = 0; A.root.rotation.x = 0;
      if (t < c1) { E.focus(0, 15); const ax = 2 + t * 1.5; place(A, ax, 0, 15, 90); soot(A, 0.5); A.pose(ps(walk(t, 0.55, 20), { lean: 16, nod: 16, bodyTilt: Math.sin(t * 4.4) * 7 })); setG(g, ax - 8.6, 0, 14.6, 90); g.userData.anim(t, { run: 18, eye: 0.9, tagK: 1, pant: 0.5 }); E.key(ax - 10, 3, 19, 2.2); C(cam, t / c1, [ax - 12.2, 1.1, 16.2], [ax - 11.6, 1.3, 16], [ax - 3, 2.2, 14.8], [ax - 3, 2.4, 14.8], 28); }
      else if (t < c2) { const u = t - c1; E.focus(W69.pond[0], 10); soot(A, 0); place(A, ...P(8 - u * 9, 0.6, -2), u * 140); prone(A, 1); A.pose({ rUp: 150, lUp: 150, nod: -50 }); face(A, t, [[0, 'terror']]); setG(g, ...P(-1 + Math.sin(u * 5) * 1.6, 0, 12 + Math.cos(u * 5) * 1.2), u * 420); g.userData.anim(t, { eye: 1.6, tagK: 1 }); g.userData.legR.rotation.z = 0.8; g.userData.legL.rotation.z = -0.8; ic(t, P(-1, 0.3, 12), c1 + 0.1, 4, 0.5, 0.35); E.key(...P(1, 4, 20), 2.6); C(cam, u / (c2 - c1), P(1.5, 1.3, 18.6), P(1, 1.5, 17.6), P(-0.6, 0.9, 11.6), P(-0.6, 1, 11.6), 26); }
      else if (t < c3) { const u = (t - c2) / (c3 - c2); E.focus(0, 220); A.root.rotation.x = 0; g.userData.legR.rotation.z = 0; g.userData.legL.rotation.z = 0; place(A, ...Rf(6 + u * 9, RY, 0), 90); A.pose(ps(walk(t, 1.9, 46), { lean: 12 })); setG(g, ...Rf(-9 + u * 2.4, RY, 0), 90); g.userData.anim(t, { run: 22, eye: 1.2, tagK: 1, roll: Math.sin(t * 9) * 0.3 }); E.key(...Rf(-8, RY + 4, 12), 1.6); C(cam, u, Rf(-7.6, 9.5, 23), Rf(-7.8, 10, 21.6), Rf(-8.4, RY + 1.6, 0), Rf(-8.2, RY + 1.8, 0), 22); }
      else { const u = t - c3, n = d - c3; E.focus(40, 220); place(A, ...Rf(40, RY - 0.65, 0), 6); soot(A, 1); A.pose(ps(idle(t, 0.6, 1), { rUp: 84, lUp: 84, rFwd: 8, lFwd: 8, turn: 40 })); face(A, t, [[0, 'grumpy']]); const pat = Math.abs(Math.sin(u * 9)) * 0.35; setG(g, ...Rf(36.4, RY + pat, 0.4), 80); g.userData.anim(t, { eye: 1.2, lookY: 1, lookX: 0.5, tagK: 1 }); E.key(...Rf(38, RY + 6, 12), 3.2); C(cam, u / n, Rf(37.4, RY + 2.6, 11), Rf(37.6, RY + 2.8, 10), Rf(38.4, RY + 2.3, 0), Rf(38.4, RY + 2.4, 0), 28); } }; },
  // 45 — It just couldn't keep up. It had very short legs.
  //   Blocking: (a) macro on the box's two tiny legs: it runs flat out on the spot and gets nowhere. (b) Russ's face, looking down at it: the long night drains out of it and a small smile arrives.
  //   Camera: (a) ground-level macro side-on (lens 44); (b) 3/4 close-up, slow push, sun on his cheek (lens 38).
  (S, cam) => { const E = SR(S, cam, [232, 0, 240]); const A = sitRuss(S, 'worried'); const g = greenBox(S); const pf = puff(S, 8); E.key(234, 3.5, 248, 2.8);
    return (t, d) => { E.U(t); const cut = d * 0.5; setG(g, 231.2 + Math.sin(t * 3) * 0.12, 0, 243.2, 90); g.userData.anim(t, { run: 34, eye: 1.2, tagK: 1 });  A.pose(ps(idle(t, 0.6), SITP, { lean: 10, nod: 4 }, look(lookAt(A, [231.2, 1, 243.2]), 0.45))); face(A, t, [[0, 'worried'], [cut + 0.35, 'softsmile']]);
      if (t < cut) C(cam, t / cut, [231.6, 0.5, 247.4], [231.5, 0.55, 246.8], [231.2, 0.5, 243.2], [231.2, 0.5, 243.2], 44); else faceCam(cam, (t - cut) / (d - cut), hw(A), SRY - 10, { dist: 6.8, lens: 38, side: -1.0, up: -1.3, push: 0.9 }); }; },
  // 46 — And that's when I got it.
  //   Blocking: Russ's head snaps up from the box toward the hill; his eyes go wide in the gold light.
  //   Camera: tight close-up, fast push-in (lens 40).
  (S, cam) => { const E = SR(S, cam, [232, 0, 240]); const A = sitRuss(S, 'happy'); const sp = sparks(S, 0xffe070, 24); E.key(232, 3.5, 248, 3);
    return (t, d) => { E.U(t); const k = hn([[0.1, 0], [0.4, 1]], t); A.pose(ps(idle(t, 0.6), SITP, { lean: 12 - 12 * k, nod: 18 - 30 * k, turn: 10 * k })); face(A, t, [[0, 'happy'], [0.2, 'ooh'], [0.62, 'eager']]); const h = hw(A); sp(t, [h[0], h[1] + 1.6, h[2]], 0.3, 4, 0.5, 0.35);
      faceCam(cam, t / d, h, SRY + 14, { dist: 7.4, lens: 40, side: 0.6, up: 0.1, push: 2.0 }); }; },
  // 47 — Presents don't run away from you. They run to you.
  //   Blocking: Russ holds both hands out, low. The green box looks at them, then at him, runs three steps and hops into his arms; he lifts it up in front of his face, beaming, green sparkles round them.
  //   Camera: medium from the ice, push in as it lands (lens 28).
  (S, cam) => { const E = SR(S, cam, [232, 0, 240]); const A = sitRuss(S, 'happy'); const g = greenBox(S); const mo = motes(S, 0x9aff9a, 30); E.key(231, 3.5, 250, 2.8); allow(S, ['russ', '*']);
    return (t, d) => { E.U(t); const T0 = d * 0.3, T1 = d * 0.5, T2 = d * 0.64; const op = sm(t, 0.1, 0.5), up = sm(t, T2 + 0.1, T2 + 0.5); A.pose(ps(idle(t, 0.6), SITP, { rFwd: 66 * op + 30 * up, lFwd: 66 * op + 30 * up, rUp: -6, lUp: -6, lean: 14 * op * (1 - up), nod: 16 * (1 - up) })); face(A, t, [[0, 'happy'], [T2, 'beam']]);
      if (t < T0) { setG(g, 229.4, 0, 245.6, 60); g.userData.anim(t, { eye: 1.2, lookY: 0.8, lookX: sml([[0, -0.8], [T0 * 0.6, 0.6]], t), tagK: 1 }); } else if (t < T1) giftTo(g, t, [229.4, 0, 245.6], [231.6, 0, 243.6], T0, T1, { eye: 1.4, tagK: 1 });
      else if (t < T2) { const u = (t - T1) / (T2 - T1); setG(g, lerp(231.6, 232.9, u), Math.sin(u * Math.PI) * 1.4 + u * 1.5, lerp(243.6, 242.0, u), 40); g.userData.anim(t, { eye: 1.5, tagK: 1 }); } else { carry(g, A, -0.4, 0.3); g.rotation.y = (SRY + 180) * D; g.userData.anim(t, { eye: 0.9, tagK: 1, roll: Math.sin(t * 10) * 0.1 }); }
      const h = hw(A); mo(t, [h[0] - 0.8, h[1] - 2.4, h[2] + 1.6], t > T2 ? 1 : 0, 1.6, 3, 0.26); C(cam, t / d, [229, 2.6, 252.5], [230.4, 2.8, 250], [232.6, 2.3, 241.6], [233, 2.8, 241.2], 28); }; },
  // 48 — We scare them. A whole town, screaming, in pajamas. No wonder they run.
  //   Blocking: NIGHT, the foot of the hill, seen from a present's height. (a) Eleven grown-ups in pyjamas charge straight at the lens in a wedge, arms out, mouths open. (b) Reverse: five presents in a row, eyes like saucers, trembling —
  //   then they spin round and bolt. Camera: (a) very low and wide, backing away from the stampede (lens 20) — CROWD shot; (b) low front on the boxes (lens 30).
  (S, cam) => { const E = N(S, cam, [0, 0, -140], { gate: 1, area: 80 }); const pos = [[0, 0], [-4.6, -3], [4.6, -3], [-9.2, -6], [0, -6.5], [9.2, -6], [-13.8, -9], [-4.6, -10], [4.6, -10], [13.8, -9], [0, -13.5]]; const FC = ['yell', 'maniac', 'rage', 'bigmouth', 'yell', 'furious', 'maniac', 'yell', 'rage', 'bigmouth', 'yell'];
    const Pp = pos.map((p, i) => parent(S, i + 1, FC[i], [p[0], 0, -128 + p[1]], 0)); const bx = [-6, -3, 0, 3, 6].map((x, i) => { const b = box(S, i); return b; }); const pf = puff(S, 20);
    return (t, d) => { E.U(t); const cut = d * 0.58;
      if (t < cut) { bx.forEach(b => { b.visible = false; }); Pp.forEach((A, i) => { A.root.visible = true; const z = -128 + pos[i][1] + t * 8.5; place(A, pos[i][0] * 1.0, 0, z, 0); A.pose(ps(walk(t + i * 0.37, 1.25, 46), { lean: 14, rFwd: 70, lFwd: 70, rUp: 20 + Math.sin(t * 9 + i) * 14, lUp: 20 - Math.sin(t * 9 + i) * 14 })); }); E.key(0, 4, -112 + t * 8.5, 3.6, 0, 0xffe6d0, 50); C(cam, 0, [0.8, 1.4, -119 + t * 8.1], [0, 0, 0], [0, 4.0, -128 + t * 8.5], [0, 0, 0], 20); shake(cam, t, 0.1, 0.3, cut); }
      else { const u = t - cut, n = d - cut, T = n * 0.5; Pp.forEach(A => { A.root.visible = false; }); E.key(0, 3, -92, 2.4, 0, 0xffe6d0, 40); bx.forEach((b, i) => { b.visible = true; const x = [-6.2, -3.1, 0, 3.1, 6.2][i]; if (u < T + i * 0.04) { setG(b, x + Math.sin(t * 40 + i) * 0.05, 0, -100, 180); b.userData.anim(t, { eye: 1.7, pant: 1 }); } else giftTo(b, u, [x, 0, -100], [x * 1.6, 0, -76], T + i * 0.04, T + 1.6, { eye: 1.7 }); }); 
        C(cam, u / n, [0.5, 1.2, -108.5], [0.3, 1.3, -107.5], [0, 1.5, -100], [0, 1.6, -100], 30); } }; },
  // 49 — Mrs. Bell wasn't lucky. She was sitting still.
  //   Blocking: Mrs. Bell in her rocker, the purple present asleep against her slippers. She rocks, sips, looks straight down the lens — and winks. PAYOFF of the chair.
  //   Camera: front medium, slow push to a close-up (lens 30 → 36).
  (S, cam) => { const E = N(S, cam, W69.bell); const rk = rocker69(); S.add(rk); rk.position.set(...W69.chair); const A = bell(S, 'chill', [W69.chair[0], W69.porch + 1.5 - 1.5 * 0.94 + 0.2, W69.chair[2]], 4); const mg = mug69(); S.add(mg); const b = box(S, 2, { paper: '#9a4ad0', alt: '#e8c8ff', rib: 0xf2c030 }); E.key(-30, 6, 7, 2.6); allow(S, ['bell', '*']);
    return (t, d) => { E.U(t); rk.userData.rock(Math.sin(t * 1.7) * 0.05); const sip = sm(t, 0.1, 0.4) * (1 - sm(t, 0.8, 1.1)); A.pose(ps(idle(t, 1, 2), SITP, { rFwd: 62 + 52 * sip, rUp: -8, nod: -12 * sip, lFwd: 20 })); face(A, t, [[0, 'chill'], [d * 0.55, 'smug'], [d * 0.72, 'wink']]); const hr = hand(A, 'R'); mg.position.set(hr[0], hr[1] - 0.2, hr[2] + 0.1);
      setG(b, -28.2, 1, -1.4, -50); b.userData.anim(t, { eye: 0.1, pant: 0.4 }); const k = sm(t, 0, d); C(cam, 0, [-29.4 - k * 0.6, 4.8, 12.5 - k * 4], [0, 0, 0], [-31, 4.6 + k * 0.4, -2.6], [0, 0, 0], 30 + k * 6); }; },
  // 50 — I carried it home. It fell asleep on the way.
  //   Blocking: SUNRISE on Pine Street. Russ walks up the middle of the road toward us with the green box asleep in his arms, the low sun behind him and his shadow reaching all the way to the lens. The street is quiet; smoke rises from the chimneys.
  //   Camera: front medium, backing away with him, toward the sun (lens 30) — backlit hero shot.
  (S, cam) => { const E = SR(S, cam, [20, 0, 15], { sun: [230, 50, 24], area: 60 }); const A = russ(S, 'happy', [24, 0, 15], -90); const g = greenBox(S); allow(S, ['russ', '*']);
    return (t, d) => { E.U(t); const x = 26 - t * 2.6; place(A, x, 0, 15, -90); A.pose(ps(walk(t, 0.7, 26), { rFwd: 62, lFwd: 62, rUp: -14, lUp: -14 }, { rFwd: -walk(t, 0.7, 26).rFwd, lFwd: -walk(t, 0.7, 26).lFwd, nod: 14 })); carry(g, A, -0.3, 0.2); g.userData.anim(t, { eye: 0.08, tagK: 1, pant: 0.35 }); face(A, t, [[0, 'happy'], [d * 0.6, 'softsmile']]); E.key(x - 7, 4, 19, 5.5); E.focus(x, 15);
      C(cam, 0, [x - 10.5, 3.1, 17.4], [0, 0, 0], [x, 3.6, 15], [0, 0, 0], 30); }; },
  // 51 — "Did you get it, Dad?"
  //   Blocking: Wendy on the step in front of the door, hands clasped, already braced for "next year".
  //   Camera: close-up at her height, slow push (lens 36). Same door as line 10, now in gold light.
  (S, cam) => { const E = SR(S, cam, W69.pine); const W = wendy(S, 'worried', [0, 0.5, -4.5], 22); E.key(3, 4, 4, 2.4);
    return (t, d) => { E.U(t); W.pose(ps(idle(t, 1, 3), talk(t), { rFwd: 60, lFwd: 60, rUp: -24, lUp: -24, nod: -10 })); face(W, t, [[0, 'worried']]); faceCam(cam, t / d, hw(W), 22, { dist: 6.4, lens: 36, side: 0.9, up: 0.3, push: 0.7 }); }; },
  // 52 — I held it up.
  //   Blocking: low angle: Russ lifts the little box over his head in both hands like a trophy, the sun flaring behind it; the box blinks awake.
  //   Camera: low hero angle, quick push (lens 24).
  (S, cam) => { const E = SR(S, cam, W69.pine, { sun: [200, 70, 120] }); const A = russ(S, 'beam', [3.4, 0, 1], -30); const g = greenBox(S); const mo = motes(S, 0x9aff9a, 30); E.key(1, 3, 9, 3); allow(S, ['russ', '*']);
    return (t, d) => { E.U(t); const k = hn([[0, 0.2], [0.3, 1]], t); A.pose(ps(idle(t), { rUp: 150 * k, lUp: 150 * k, rFwd: 14, lFwd: 14, nod: -14 * k })); const a = hand(A, 'R'), b = hand(A, 'L'); g.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.1, (a[2] + b[2]) / 2); g.rotation.y = -30 * D; g.userData.anim(t, { eye: 0.2 + sm(t, 0.2, 0.45) * 1.0, tagK: 1 }); mo(t, [g.position.x, g.position.y - 0.4, g.position.z], 1, 1.4, 2.6, 0.26);
      C(cam, t / d, [0.6, 1.6, 8.4], [0.9, 1.8, 7.4], [3.2, 5.6, 1], [3.2, 5.9, 1], 24); }; },
  // 53 — She opened it. Socks. Two pairs. One big, one small.
  //   Blocking: (a) the stoop: the green box on the step, Wendy bent over it, Russ behind her. The top pops: green sparkles and four striped socks jump out. (b) Wendy holds up the small pair, thrilled; Russ holds the big pair at arm's length and stares at them.
  //   Camera: (a) medium on the step, push (lens 28); (b) two-shot, push toward Russ (lens 30).
  (S, cam) => { const E = SR(S, cam, W69.pine); const W = wendy(S, 'eager', [-1.9, 0.5, -4.2], 62); const A = russ(S, 'happy', [4.0, 0, -2.6], -64); const g = greenBox(S); const sk = [sock69('#d8281e', 1.05), sock69('#d8281e', 1.05), sock69('#2f8a4a', 0.7), sock69('#2f8a4a', 0.7)]; sk.forEach(s => S.add(s)); const sp = sparks(S, 0x9aff9a, 50), mo = motes(S, 0x9aff9a, 30); E.key(2, 4, 6, 2.6); allow(S, ['russ', '*'], ['wendy', '*']);
    return (t, d) => { E.U(t); const cut = d * 0.42, T = cut * 0.5; setG(g, 0.4, 0.5, -3.9, 10); g.userData.anim(t, { eye: t < T ? 1 : 0.15, tagK: 1, hop: Math.sin(clamp01((t - T) / 0.25) * Math.PI) * 0.3 }); sp(t, [0.4, 2.2, -3.9], T, 7, 0.7, 0.45); mo(t, [0.4, 1.6, -3.9], t > T && t < cut ? 1 : 0, 1.2, 3, 0.26);
      if (t < cut) { const bend = sm(t, 0, 0.3); W.pose(ps(idle(t, 1, 3), { lean: 30 * bend, rFwd: 70 * bend, lFwd: 70 * bend, nod: 14 })); face(W, t, [[0, 'eager'], [T, 'gasp']]); A.pose(ps(idle(t, 1, 1), look(lookAt(A, [0.4, 1.4, -3.9]), 0.6), { lean: 10 })); face(A, t, [[0, 'happy'], [T + 0.1, 'ooh']]);
        sk.forEach((s, i) => { const u = t - T - i * 0.04; s.visible = u > 0; const k = clamp01(u / 0.5); s.position.set(0.4 + (i - 1.5) * 0.7 * k, 1.6 + Math.sin(k * Math.PI * 0.75) * 2.6, -3.9 + k * 0.6); s.rotation.set(0, i, Math.sin(u * 9) * 0.5); }); C(cam, t / cut, [1.2, 2.6, 8.5], [0.9, 2.5, 6.4], [0.3, 2.3, -3.9], [0.3, 2.5, -3.9], 28); }
      else { const u = t - cut; W.pose(ps(idle(t, 1, 3), { rUp: 120 + Math.sin(t * 8) * 10, lUp: 120 - Math.sin(t * 8) * 10, bob: Math.abs(Math.sin(t * 7)) * 0.14 }, look(lookAt(W, hd(A)), 0.5))); face(W, u, [[0, 'gleeful']]); A.pose(ps(idle(t, 1, 1), { rFwd: 84, lFwd: 84, rUp: 6, lUp: 6, nod: 10 })); face(A, u, [[0, 'blank'], [0.7, 'flat']]);
        const wr = hand(W, 'R'), wl = hand(W, 'L'), ar = hand(A, 'R'), al = hand(A, 'L'); [[sk[2], wr], [sk[3], wl], [sk[0], ar], [sk[1], al]].forEach(([s, h], i) => { s.visible = true; s.position.set(h[0], h[1] - (i < 2 ? 0.3 : 1.5), h[2] + 0.25); s.rotation.set(0, i < 2 ? 0.4 : -1.2, Math.sin(t * 5 + i) * 0.15); });
        C(cam, u / (d - cut), [0.4, 3.5, 10.4], [1.4, 3.9, 8.6], [1.0, 3.4, -3], [1.9, 3.8, -2.8], 30); } }; },
  // 54 — Of course it was slow.
  //   Blocking: Russ turns his deadpan from the socks to the lens. Beat. One corner of his mouth gives up.
  //   Camera: close-up, locked, tiny push (lens 40).
  (S, cam) => { const E = SR(S, cam, W69.pine); const A = russ(S, 'flat', [4.0, 0, -2.6], -64); E.key(2, 4, 6, 2.6);
    return (t, d) => { E.U(t); A.pose(ps(idle(t, 0.5, 1), { turn: sml([[0, 0], [0.3, 34]], t), rFwd: 60, lFwd: 60 })); face(A, t, [[0, 'flat'], [0.35, 'unimpressed'], [d * 0.75, 'smirk']]); faceCam(cam, t / d, hw(A), -30, { dist: 6.4, lens: 40, side: 0.4, up: 0.1, push: 0.5 }); }; },
  // 55 — We put them on right there, on the porch.
  //   Blocking: the two of them sitting side by side on the edge of the step, feet stuck out toward us in striped socks — big red, small green — toes wiggling; the empty green box sits between them, awake, watching the toes.
  //   Camera: low front, feet large in the foreground, faces above, slow rise (lens 28). The warm beat.
  (S, cam) => { const E = SR(S, cam, W69.pine); const A = russSocks(S, 'beam', [2.5, -1.0, -3.6], 0); const W = wendy(S, 'beam', [-2.3, 0.5 - 1.5 * 0.72, -3.6], 0); socksOn(A); socksOn(W, '#2f8a4a'); const g = greenBox(S); E.key(0.5, 3, 7, 2.8); allow(S, ['russ', '*'], ['wendy', '*']);
    return (t, d) => { E.U(t); A.pose(ps(idle(t, 1, 1), { rLeg: 88 + Math.sin(t * 7) * 8, lLeg: 88 - Math.sin(t * 7) * 8, rFwd: 20, lFwd: 20 }, look(lookAt(A, hd(W)), 0.5 * sm(t, d * 0.5, d * 0.8)))); W.pose(ps(idle(t, 1, 3), { rLeg: 88 - Math.sin(t * 9) * 12, lLeg: 88 + Math.sin(t * 9) * 12, rUp: 30, lUp: 30 }, look(lookAt(W, hd(A)), 0.6 * sm(t, d * 0.4, d * 0.7)))); face(W, t, [[0, 'gleeful'], [d * 0.5, 'beam']]); face(A, t, [[0, 'happy'], [d * 0.6, 'beam']]);
      setG(g, 0.1, 0.5, -4.6, 0); g.userData.anim(t, { eye: 1, lookY: -0.6, lookX: Math.sin(t * 3) * 0.8, tagK: 1 }); C(cam, t / d, [0.4, 2.8, 8.4], [0.5, 3.4, 7], [0.2, 2.3, -3], [0.2, 2.6, -3], 28); }; },
  // 56 — Next Christmas Eve, Doug ran past my house at midnight.
  //   Blocking: NIGHT again, one year on. Doug pounds up Pine Street after a silver box, five parents strung out behind him; number six slides by in the background with three still figures on its lawn.
  //   Camera: trucking with Doug from the far pavement (lens 24) — the cool blue is back.
  (S, cam) => { const E = N(S, cam, W69.pine, { area: 80 }); const Dg = doug(S, 'determined', [-20, 0, 13], 90); const sb = box(S, 3); const Pp = [0, 1, 2, 3, 4].map(i => parent(S, i + 4, i % 2 ? 'yell' : 'determined', [-30 - i * 5, 0, 12 + (i % 3) * 1.6], 90)); const L = lawn(S); const bs = [box(S, 0), box(S, 4), box(S, 5)]; E.key(-4, 6, 26, 2.4);
    return (t, d) => { E.U(t); const x = -18 + t * 9.5; runTo(Dg, t, [-18, 0, 13.4], [-18 + (d + 1) * 9.5, 0, 13.4], 0, d + 1, { extra: { rFwd: 30, lFwd: 30 } }); giftTo(sb, t, [-9, 0, 14], [-9 + (d + 1) * 9.8, 0, 14], 0, d + 1, { eye: 1.3 }); Pp.forEach((A, i) => runTo(A, t, [-27 - i * 4.6, 0, 12 + (i % 3) * 1.6], [-27 - i * 4.6 + (d + 1) * (8.6 - i * 0.3), 0, 12 + (i % 3) * 1.6], 0, d + 1, { extra: { rFwd: 50, lFwd: 50 } })); bs.forEach((b, i) => giftTo(b, t, [-2 + i * 5, 0, 16.5 + i], [-2 + i * 5 + (d + 1) * 10, 0, 16.5 + i], 0, d + 1));
      L.pose(t, 0, 0, 0); C(cam, 0, [x + 5, 3.2, 31], [0, 0, 0], [x + 2.4, 2.8, 12], [0, 0, 0], 24); }; },
  // 57 — "Russ! You're not even trying!"
  //   Blocking: Doug jogs on the spot in the road, turned toward the lawn, one arm flung out at it, scandalised.
  //   Camera: from the lawn, 3/4 medium close-up, the lit houses across the street behind him (lens 32).
  (S, cam) => { const E = N(S, cam, W69.pine); const Dg = doug(S, 'scold', [3, 0, 12.6], 190); E.key(1, 5, 5, 2.8);
    return (t, d) => { E.U(t); Dg.pose(ps(walk(t, 1.4, 34), talk(t, 1), { rUp: hn([[0.1, 0], [0.4, 60]], t), rFwd: hn([[0.1, 0], [0.4, 70]], t) })); face(Dg, t, [[0, 'scold'], [d * 0.7, 'appalled']]); faceCam(cam, t / d, hd(Dg), 190, { dist: 8.2, lens: 32, side: 1.6, up: 0, push: 0.8, look: -0.6 }); }; },
  // 58 — I had cocoa. I had a chair. I had Mrs. Bell.
  //   Blocking: the lawn of number six. Russ in a striped lawn chair, Mrs. Bell beside him in her rocker, Wendy on a crate, all three with mugs and striped socks, perfectly still while a dad and a present tear across the foreground.
  //   Russ sips on "cocoa", pats the chair arm on "chair", and he and Mrs. Bell clink mugs on her name. Camera: wide from the road, slow push (lens 22).
  (S, cam) => { const E = N(S, cam, W69.pine); const L = lawn(S); const F = parent(S, 6, 'yell', [-30, 0, 12], 90), fb = box(S, 4); E.key(2, 6, 11, 3); E.key(-6, 4, 8, 1.6, 1);
    return (t, d) => { E.U(t); const s1 = sm(t, 0.1, 0.35) * (1 - sm(t, 0.7, 0.95)), cl = sm(t, d * 0.66, d * 0.8) * (1 - sm(t, d * 0.86, d * 0.98)); L.pose(t, s1, 0, sm(t, 1.2, 1.5) * (1 - sm(t, 1.9, 2.2)), { lFwd: 24 * sm(t, 1.0, 1.2) * (1 - sm(t, 1.5, 1.7)), turn: 26 * cl, rUp: -8 - 30 * cl }); L.B.pose(ps(idle(t, 1, 2), SITP, { rFwd: 62, rUp: -8 + 34 * cl, lFwd: 18, turn: -26 * cl })); const hb = hand(L.B, 'R'); L.mugs[1].position.set(hb[0], hb[1] - 0.2, hb[2] + 0.1);
      face(L.R, t, [[0, 'chill'], [d * 0.66, 'happy']]); face(L.B, t, [[0, 'chill'], [d * 0.7, 'smug']]); giftTo(fb, t, [-16, 0, 11.6], [30, 0, 12.4], 0.2, 2.4, { eye: 1.3 }); runTo(F, t, [-26, 0, 11.8], [20, 0, 12.2], 0.2, 2.9, { extra: { rFwd: 60, lFwd: 60 } });
      C(cam, t / d, [1.6, 3.0, 17.6], [2.0, 3.2, 15], [2.4, 3.2, 1.6], [2.4, 3.3, 1.6], 22); }; },
  // 59 — At half past twelve, something bumped my boot.
  //   Blocking: ground level at Russ's striped-sock feet in front of the lawn chair. A fat wrapped wheel rolls in from the right and nudges his toe. Rolls back. Nudges it again.
  //   Camera: low close-up at the feet, same framing as line 41 (lens 36). The callback.
  (S, cam) => { const E = N(S, cam, W69.pine); const L = lawn(S); const bk = bike69(); S.add(bk); bk.rotation.y = Math.PI / 2; const sp = sparks(S, 0xffd23a, 14), sp2 = sparks(S, 0xffd23a, 14); E.key(-7, 2.5, 8, 2.8);
    return (t, d) => { E.U(t); const b1 = d * 0.42, b2 = d * 0.72; const x0 = 8.15; const x = t < b1 ? lerp(17, x0, sm(t, 0.2, b1)) : t < b2 ? x0 + Math.sin((t - b1) / (b2 - b1) * Math.PI) * 1.1 : x0 + Math.sin(clamp01((t - b2) / 0.6) * Math.PI) * 0.5; bk.position.set(-2.6, 0, x); bk.userData.roll(-x);
      const j = (T) => { const u = (t - T) / 0.3; return u > 0 && u < 1 ? Math.sin(u * Math.PI) : 0; }; L.pose(t, 0, 0, 0, { rLeg: (j(b1) + j(b2)) * 8 }); sp(t, [-2.6, 1.5, 5.0], b1, 3, 0.4, 0.3); sp2(t, [-2.6, 1.5, 5.0], b2, 3, 0.4, 0.3);
      C(cam, t / d, [-9.6, 1.3, 6.6], [-8.8, 1.4, 6.3], [-2.6, 1.5, 5.3], [-2.6, 1.5, 5.3], 36); }; },
  // 60 — A bicycle. It rang its bell.
  //   Blocking: (a) pull back: a whole wrapped bicycle stands at his feet, a bow on the handlebars; its gold bell flashes twice — ding, ding. (b) Russ's face over the rim of his mug: eyes huge. Then the grin of a man who has finally caught one. Hold.
  //   Camera: (a) low wide, craning up (lens 26); (b) close-up, slow push, ends on the face (lens 38).
  (S, cam) => { const E = N(S, cam, W69.pine); const L = lawn(S); const bk = bike69(); S.add(bk); bk.rotation.y = Math.PI / 2; const sp = sparks(S, 0xffd23a, 30), sp2 = sparks(S, 0xffd23a, 30); E.key(1, 4, 12, 3);
    return (t, d) => { E.U(t); const cut = Math.min(1.5, d * 0.45); bk.position.set(-2.6, 0, 8.15); const r1 = 0.55, r2 = 0.95; const rg = (T) => { const u = (t - T) / 0.25; return u > 0 && u < 1 ? Math.sin(u * Math.PI) : 0; }; bk.userData.ring(rg(r1) + rg(r2)); sp(t, [-1.9, 4.1, 7.2], r1, 4, 0.5, 0.35); sp2(t, [-1.9, 4.1, 7.2], r2, 4, 0.5, 0.35);
      L.pose(t, 0, 0, 0, { nod: 8, lean: 6 }); face(L.R, t, [[0, 'chill'], [0.3, 'whoa'], [cut + 0.5, 'stunned'], [cut + 1.15, 'beam']]); face(L.W, t, [[0, 'happy'], [0.5, 'gasp'], [cut, 'sparkle']]); face(L.B, t, [[0, 'chill'], [0.8, 'smug']]);
      if (t < cut) C(cam, t / cut, [4.6, 1.6, 15.5], [6, 3.0, 17], [-1.6, 2.4, 6], [-1.6, 2.9, 5.4], 26); else faceCam(cam, (t - cut) / (d - cut), hw(L.R), 4, { dist: 6.2, lens: 38, side: 2.4, up: 0.2, push: 0.9 }); }; },
];
