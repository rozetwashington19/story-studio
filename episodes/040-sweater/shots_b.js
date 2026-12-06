// Episode 040 (My Whole Town Got a Sweater) — lines 24–46: Nana the yeti, "Kevin!", the lost glasses, the rinks, the push up the mountain, "You're buildings", the unravelling, and Kevin.
import * as THREE from 'three';
import { POSES, SIT, idle, walk, run, D, camPath as C, seg, hit, track, talk, lookAt, anticipate, pinky, std, purl40, PURL40, cave40, CAVE40, shop40, SHOP40, slope40, SLOPE40, yarn40, needle40, sheep40, mag40, board40, specs40, truck40, yeti40 } from '../../engine/kit.js';
import { greta, shep, town, ps, ramp, sm, lerp, headOf, place, faceCam, hd, allow, hold, hn, lin, sml, shake, look, face, clamp01, V, v3, spots, mob, yIdle, yak, yp } from './common.js';
import { W, CV, KNIT, nCam } from './shots_a.js';

const PALM = V(7, 58, 6);
// put Greta on Nana's left palm: pose the body, solve the arm, pose again, stand her on it
const onPalm = (N, A, base, tgt = PALM, ry = 180) => { N.pose(base); const r = N.reach('L', tgt); N.pose({ ...base, lFwd: r.fwd, lUp: r.up, lEl: r.el, lWr: r.wr }); const p = N.palm('L'); place(A, p.x, p.y + 0.1, p.z, ry); return { ...base, lFwd: r.fwd, lUp: r.up, lEl: r.el, lWr: r.wr }; };
const armTo = (N, base, sd, tgt) => { N.pose(base); const r = N.reach(sd, tgt, { flat: false }); const o = sd === 'R' ? { rFwd: r.fwd, rUp: r.up, rEl: r.el } : { lFwd: r.fwd, lUp: r.up, lEl: r.el }; N.pose({ ...base, ...o }); return { ...base, ...o }; };
const mid = (A) => { const a = pinky(A, 'R'), b = pinky(A, 'L'); return [(a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2]; };
const KX = -36, KZ = -82, KS = 3.4;                               // Kevin's mark behind the shop row
const kev = (S) => { const K = yeti40(S, { s: KS, kind: 'kevin', sit: false }); K.root.position.set(KX, 0, KZ); return K; };
const kCam = (cam, p, K, { dist = 104, lens = 26, up = -8, side = 6, push = 6, lk = 0 } = {}) => { const h = K.face(); C(cam, p, [h.x + side, h.y + up, h.z + dist], [h.x + side, h.y + up, h.z + dist - push], [h.x, h.y + lk, h.z], [h.x, h.y + lk, h.z], lens); };
const KFLAT = (t) => ({ ...yIdle(t, 2), squint: 0.42, brow: 0.1, smile: -0.5 });   // a teenager in a sweater his nana made

export const SHOTS_B = [
  // 24 — "And there she was. A yeti. Ninety feet tall, in a rocking chair."
  //   Blocking: (a) Greta skids to a stop, the cave mouth and the night behind her; her eyes travel up… and up. (b) SCALE: from the floor behind her — two furry feet, knees like hills, a pair of clicking
  //   needles, and far above them a face, squinting at its knitting; the chair rocks. (c) the face: white fur, a grey bun with two needles through it, a purple shawl. Camera: (a) lens 34; (b) lens 16 tilt-up; (c) lens 26.
  (S, cam) => { const E = CV(S, cam); const N = E.nana; const A = greta(S, 'frazzled', [-30, 0, 32], 90); E.key(-26, 6, 36, 1.1);
    return (t, d) => { const [k, q] = seg(t, d, [0.28, 0.62]); E.update(t); E.rock(Math.sin(t * 1.6) * 2.4); N.pose(yp(KNIT(t), { tilt: Math.sin(t * 0.8) * 3 }));
      place(A, -30, 0, 32, k === 0 ? 90 : 150); A.pose(ps(idle(t), k === 0 ? hit([[0, { lean: -14, rFwd: 40, lFwd: 40 }], [0.4, { lean: 0, rFwd: 10, lFwd: 10, nod: -6 }], [0.9, { nod: -30, lean: -5 }]], t) : { nod: -30, rUp: 18, lUp: 18 })); face(A, t, [[0, 'frazzled'], [0.75, 'gasp'], [d * 0.28, 'stunned']]);
      if (k === 0) faceCam(cam, q, hd(A), 90, { dist: 6.4, lens: 34, side: -0.8, up: -0.4 }); else if (k === 1) C(cam, q, [-46, 2.2, 50], [-44, 3, 47], [-6, 8, 8], [0, 76, -16], 16); else nCam(cam, q, N, { dist: 98, lens: 26, lk: -3 }); }; },
  // 25 — "She squinted at me. 'Kevin! You've lost weight.'"
  //   Blocking: she feels the tug, reels the strand in hand over hand and lifts it to her nose — Greta comes up on the end of it like a tea bag. (a) wide from below: tiny Greta rising toward the huge face.
  //   (b) the face: the hardest squint in the world… then delight. She talks. Camera: (a) lens 18 from under the hand; (b) lens 26.
  (S, cam) => { const E = CV(S, cam); const N = E.nana; N.needles(false); const A = greta(S, 'terror', [0, 0, 0], 180); const Y = yarn40(S, { r: 0.45, seg: 24 }); const kl = E.key(0, 60, 16, 1.1);
    return (t, d) => { const [k, q] = seg(t, d, [0.45]); E.update(t); const c = d * 0.45; const up = sm(t, 0, 1.15); E.rock(-3 * up);
      const base = { ...yIdle(t), lean: 12 * up, nod: 5, squint: lerp(0.95, 0.3, sm(t, c + 0.1, c + 0.5)), smile: sm(t, c + 0.2, c + 0.6), mouth: t > c + 0.5 ? yak(t) : 0, browUp: sm(t, c + 0.1, c + 0.5), lFwd: 14, lEl: 44, eyeX: -0.55, eyeY: -0.5, turn: -8 * up, nod: 8 };
      armTo(N, base, 'R', V(-21, lerp(40, 76, up), 7)); const hp = N.palm('R'); const sw = Math.sin(t * 3.2) * 1.4 * (1 - 0.5 * up); const gy = hp.y - 13; place(A, hp.x + sw, gy - 6.2, hp.z + 1.5, 180); A.root.rotation.z = sw * 0.06;
      A.pose({ rUp: 172, lUp: 172, rLeg: Math.sin(t * 9) * 16, lLeg: -Math.sin(t * 9) * 16, nod: -20 }); face(A, t, [[0, 'terror'], [1.0, 'frazzled'], [c + 0.6, 'stunned']]); const h = mid(A);
      Y.set([[hp.x, hp.y - 1, hp.z + 0.5], h, [A.root.position.x + 0.3, gy - 9, hp.z + 2.2]]); kl.position.set(hp.x + 2, gy, hp.z + 9);
      if (k === 0) C(cam, q, [14, 40, 78], [10, 46, 68], [-8, 60, -8], [-8, 68, -10], 18); else nCam(cam, q, N, { dist: 96, lens: 26, lk: -5, side: -5 }); }; },
  // 26 — "I am not Kevin. I am a forty-four-year-old woman."
  //   Blocking: Greta, dangling from the yarn by one hand in front of an eye the size of a garage door, points at her own chest with the other and says it very slowly. Camera: close-up from Nana's side, lens 34.
  (S, cam) => { const E = CV(S, cam); const N = E.nana; N.needles(false); const A = greta(S, 'flat', [0, 0, 0], 180); const Y = yarn40(S, { r: 0.45, seg: 24 }); const kl = E.key(0, 60, 0, 1.2);
    return (t, d) => { E.update(t); E.rock(-3); const base = { ...yIdle(t), lean: 12, nod: 5, squint: 0.3, smile: 1, lFwd: 14, lEl: 44 }; armTo(N, base, 'R', V(-21, 76, 7)); const hp = N.palm('R'); const sw = Math.sin(t * 2.2) * 0.5; const gy = hp.y - 13; place(A, hp.x + sw, gy - 6.2, hp.z + 1.5, 180); A.root.rotation.z = sw * 0.05;
      A.pose(ps({ rUp: 172, nod: -8, rLeg: 6, lLeg: -4 }, hit([[0.2, { lFwd: 10 }], [0.6, { lFwd: 96, lUp: -38 }], [1.3, { lFwd: 96, lUp: -38 }], [1.6, { lFwd: 60, lUp: 30 }]], t))); face(A, t, [[0, 'flat'], [1.3, 'unimpressed']]); const p = pinky(A, 'R');
      Y.set([[hp.x, hp.y - 1, hp.z + 0.5], [p.x, p.y, p.z], [A.root.position.x + 0.3, gy - 9, hp.z + 2.2]]); const h = hd(A); kl.position.set(h[0] + 1.5, h[1] + 1, h[2] - 6);
      faceCam(cam, t / d, h, 180, { dist: 6.4, lens: 34, side: 0.8, push: 0.7 }); }; },
  // 27 — "'And your tall brother? The pointy one. Is he warm?'"
  //   Blocking: (a) Greta now stands in the palm of Nana's left hand; Nana, worried, tips her head toward the rock wall behind her chair, where three framed pictures hang. (b) the pictures: KEVIN in a pink
  //   sweater — and next to him THE POINTY ONE, a church in a blue one. Camera: (a) wide two-shot, lens 18; (b) pan from KEVIN to THE POINTY ONE, lens 30.
  (S, cam) => { const E = CV(S, cam); const N = E.nana; N.needles(false); const A = greta(S, 'confused', [0, 0, 0], 180); const kl = E.key(8, 66, 14, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.52]); E.update(t); E.rock(-1.5 + Math.sin(t * 1.2) * 0.8); const base = { ...yIdle(t), lean: 6, nod: 12, squint: 0.55, brow: -0.6, browUp: 0.4, mouth: yak(t), tilt: hn([[0.5, 0], [0.9, -9]], t), turn: hn([[0.5, 0], [0.9, 12]], t), eyeY: -0.3, rUp: hn([[0.4, 8], [0.85, 62]], t), rEl: 30, rFwd: -6 };
      onPalm(N, A, base); A.pose(ps(idle(t), { nod: -28, rUp: 16, lUp: 16 })); face(A, t, [[0, 'confused']]);
      if (k === 0) C(cam, q, [-50, 46, 124], [-44, 48, 114], [16, 56, -40], [18, 58, -40], 18);
      else { const n = [-0.407, 0, 0.914]; const P1 = E.wall.localToWorld(V(-40, 50, 6)), P2 = E.wall.localToWorld(V(0, 52, 6)); C(cam, q, [P1.x + n[0] * 74, 50, P1.z + n[2] * 74], [P2.x + n[0] * 66, 52, P2.z + n[2] * 66], v3(P1), v3(P2), 30); } }; },
  // 28 — "She meant the church."
  //   Blocking: the church at night in its blue sweater — the steeple is pointy; the third sleeve waves. Camera: low angle, lens 20, quick push.
  (S, cam) => { const E = W(S, cam, { time: 'night', at: [40, -20], area: 64 }); return (t, d) => { E.update(t); C(cam, t / d, [60, 3.4, 12], [58.5, 4.2, 9], [43, 14, -30], [43, 19, -30], 24); }; },
  // 29 — "She thought our town was her grandchildren."
  //   Blocking: SCALE — Nana's view from the cave mouth: the whole town far below in the dark, lit windows, every house in the sweater she made it, the strand of yarn running down the mountain.
  //   Camera: long lens from the cave, slow push.
  (S, cam) => { const E = W(S, cam, { time: 'night', at: [0, -14], area: 90, snow: 0 }); E.sock(1); return (t, d) => { E.update(t); C(cam, t / d, [-6, 158, -332], [-5, 154, -318], [2, 0, -14], [2, 2, -14], 44, 50); }; },
  // 30 — "'You all looked so cold. So tiny. So blurry.'"
  //   Blocking: (a) Nana's face, soft now, squinting down at the little shape in her palm; she talks. (b) her point of view: the palm, and on it a smear of teal waving two smaller smears — completely out of
  //   focus. Camera: (a) lens 26, slow push; (b) from her eyes, lens 40, focus set far behind Greta.
  (S, cam) => { const E = CV(S, cam); const N = E.nana; N.needles(false); const A = greta(S, 'eyebrow', [0, 0, 0], 180); const kl = E.key(8, 66, 0, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.56]); E.update(t); E.rock(-1.5 + Math.sin(t * 1.2) * 0.8); const base = { ...yIdle(t), lean: 8, nod: 14, squint: 0.85, brow: -0.8, browUp: 0.3, mouth: yak(t), smile: 0.4, tilt: Math.sin(t * 1.1) * 4, eyeY: -0.5 };
      onPalm(N, A, base); A.pose(ps(idle(t), { nod: -28 }, k === 1 ? { rUp: 130 + Math.sin(t * 10) * 24, lUp: 130 - Math.sin(t * 10) * 24 } : {})); face(A, t, [[0, 'eyebrow']]); S.userData.dofScale = k === 1 ? 3 : 1; const h = hd(A); kl.position.set(h[0], h[1] + 3, h[2] - 7);
      if (k === 0) nCam(cam, q, N, { dist: 96, lens: 26, lk: -2, up: -6 }); else { const e = N.face(); const cp = [e.x + 1, e.y - 1, e.z + 3], dir = [h[0] - cp[0], h[1] - 1.2 - cp[1], h[2] - cp[2]]; const f = [cp[0] + dir[0] * 6, cp[1] + dir[1] * 6, cp[2] + dir[2] * 6]; C(cam, q, cp, [cp[0], cp[1] - 0.4, cp[2] + 0.4], f, f, 40); } }; },
  // 31 — "'I dropped my glasses off the mountain, forty winters ago.'"
  //   Blocking: (a) Nana lifts her free hand and taps the side of her eye; her brows go up in the middle; she talks. (b) Greta in the palm: one eyebrow up… then the hand goes to her chin.
  //   Camera: (a) lens 26; (b) close-up, lens 34 push.
  (S, cam) => { const E = CV(S, cam); const N = E.nana; N.needles(false); const A = greta(S, 'eyebrow', [0, 0, 0], 180); const kl = E.key(8, 66, 0, 1.2);
    return (t, d) => { const [k, q] = seg(t, d, [0.52]); E.update(t); E.rock(-1.5 + Math.sin(t * 1.2) * 0.8); const c = d * 0.52; const tap = sm(t, 0.15, 0.6);
      let base = { ...yIdle(t), lean: 6, nod: 10, squint: 0.7, brow: -1, browUp: 0.5, mouth: yak(t), smile: -0.6, tilt: -5 * tap, eyeY: -0.3 }; base = onPalm(N, A, base); const e = N.eye('R'); armTo(N, base, 'R', V(lerp(-30, e.x - 9, tap), lerp(40, e.y - 1 + Math.sin(t * 9) * 1.2 * tap, tap), lerp(-10, e.z + 5, tap)));
      A.pose(ps(idle(t), { nod: -26 }, k === 1 ? hit([[c + 0.5, {}], [c + 0.9, { rFwd: 118, rUp: -20, tilt: 6, nod: 12 }]], t) : {})); face(A, t, [[0, 'eyebrow'], [c + 0.75, 'thinking']]); const h = hd(A); kl.position.set(h[0] + 1.5, h[1] + 1, h[2] - 6);
      if (k === 0) nCam(cam, q, N, { dist: 96, lens: 26, lk: -1 }); else faceCam(cam, q, h, 180, { dist: 6.2, lens: 34, side: -0.8, push: 0.9 }); }; },
  // 32 — "Two round lenses, with a little bridge in between."
  //   Blocking: the rinks from straight above, by moonlight — the same picture as before, and now it is obviously a pair of glasses lying in the snow. The camera starts on the little bridge and rises
  //   until both gold rims fill the frame. Camera: lens 20, rising and turning a few degrees.
  (S, cam) => { const E = W(S, cam, { time: 'night', at: [150, 0], area: 50, snow: 0.4, rimSnow: false }); E.key(150, 9, 6, 0.8, 0, 0xcfe0ff);
    return (t, d) => { E.update(t); C(cam, t / d, [150.6, 19, 4], [150, 62, 7], [150, 0, 0], [150, 0, -0.5], 20); }; },
  // 33 — "We had been skating on her glasses for forty years."
  //   Blocking: a warm memory, golden hour: both rinks full of skaters going round and round; the camera cranes from skate height up into the sky until the crowd is circling on two lenses.
  //   Camera: lens 20 crane (flashback grade).
  (S, cam) => { const E = W(S, cam, { at: [150, 0], area: 56, snow: 0.3, rimSnow: false }); S.userData.look = 'flash'; const cx = PURL40.R * 1.28; const Q = mob(S, [...Array(18)].map((_, i) => [i % 2 ? 1 : -1, 2.2 + (i % 5) * 1.05, i * 0.9]), 11);
    return (t, d) => { E.update(t); Q.update(t, (i, tt, p, ph) => { const sg = p.x, r = p.z, w = (0.9 + (i % 3) * 0.25) * (i % 4 ? 1 : -1); const a = ph + tt * w; return { x: 150 + sg * cx + Math.cos(a) * r, y: 0.52, z: Math.sin(a) * r, ry: -a + (w > 0 ? 0 : Math.PI), lean: 12, arms: 0, spread: 50, bob: Math.sin(tt * 4 + ph) * 0.05 }; });
      C(cam, t / d, [150, 3, 24], [150, 46, 40], [150, 2, 0], [150, 0, -1], 20); }; },
  // 34 — "It took the whole town to push them back up."
  //   Blocking: SCALE — dawn on the mountainside. The glasses lie flat on the snow like a sledge; two dozen townsfolk lean into the lower rims, Greta and the shepherd at the bridge in the middle, all of it
  //   sliding uphill a step at a time. Camera: (a) side-on and wide so the slope reads, lens 22; (b) from just uphill of the bridge, on Greta's and the shepherd's faces, lens 26.
  (S, cam) => { const E = slope40(S); cam.far = 2600; const G = E.g; const sp = specs40(G, { r: PURL40.R, ice: true }); sp.rotation.set(-Math.PI / 2, 0, Math.PI / 2); const pts = spots(26, 4, { x0: -24, x1: -9.6, z0: -19, z1: 19, avoid: [[-11, 0, 3.6]] }); const Q = mob(G, pts, 13);
    const A = greta(G, 'determined', [-3.2, 0, 2.3], 90), F = shep(G, 'wince', [-3.2, 0, -2.3], 90); const kl = E.key(0, 0, 0, 0.9);
    return (t, d) => { E.update(t); const x0 = t * 3.2; sp.position.set(x0, 0.6, 0); Q.update(t, (i, tt, p, ph) => ({ x: p.x + x0 + Math.sin(tt * 6 + ph) * 0.15, z: p.z, ry: Math.PI / 2, lean: 26, arms: 84, bob: Math.abs(Math.sin(tt * 6 + ph)) * 0.12 }));
      [A, F].forEach((P, i) => { place(P, -3.2 + x0, 0, i ? -2.3 : 2.3, 90); P.pose(ps(walk(t + i * 0.4, 0.9, 16), { rFwd: 80, lFwd: 80, lean: 24, rUp: 4, lUp: 4 })); }); face(A, t, [[0, 'determined'], [d * 0.6, 'wince']]);
      const [k, q] = seg(t, d, [0.55]); kl.position.set(...E.w(x0 + 2, 5, 5));
      if (k === 0) { const lk = E.w(x0 - 8, 3, 0); C(cam, q, E.w(x0 + 4, 9, 50), E.w(x0 + 6, 8, 44), lk, lk, 22); } else { const lk = E.w(x0 - 3.2, 4.4, 0); C(cam, q, E.w(x0 + 7.5, 4.6, 0.6), E.w(x0 + 8.3, 4.8, 0.8), lk, lk, 26); } }; },
  // 35 — "The fire truck pulled. In its cardigan."
  //   Blocking: (a) SCALE: side-on and wide — the fire truck grinding up the slope on a rope of pink yarn, wheels spinning, the glasses and the whole town strung out behind it against the dawn. (b) the truck
  //   coming at us, cardigan sleeves flapping, three brown buttons. Camera: (a) lens 18; (b) low 3/4, lens 24.
  (S, cam) => { const E = slope40(S); cam.far = 2600; const G = E.g; const sp = specs40(G, { r: PURL40.R, ice: true }); sp.rotation.set(-Math.PI / 2, 0, Math.PI / 2); const pts = spots(26, 4, { x0: -24, x1: -9.6, z0: -19, z1: 19 }); const Q = mob(G, pts, 13); const T = truck40(G, { cardigan: true }); const Y = yarn40(G, { r: 0.4, seg: 20 }); const kl = E.key(0, 0, 0, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const x0 = 6 + t * 3.2; sp.position.set(x0, 0.6, 0); Q.update(t, (i, tt, p, ph) => ({ x: p.x + x0 + Math.sin(tt * 6 + ph) * 0.15, z: p.z, ry: Math.PI / 2, lean: 26, arms: 84, bob: Math.abs(Math.sin(tt * 6 + ph)) * 0.12 }));
      T.g.position.set(x0 + 44 + Math.sin(t * 21) * 0.06, 0, 0); T.spin(t * 9); Y.set([[x0 + 2.6, 2.4, 0], [x0 + 20, 1.9 + Math.sin(t * 16) * 0.12, 0], [x0 + 35.6, 2.2, 0]]);
      if (k === 0) { const cp = E.w(x0 + 16, 10, 78), lk = E.w(x0 + 14, 6, 0); C(cam, q, cp, E.w(x0 + 18, 11, 72), lk, lk, 18); } else { const cp = E.w(x0 + 64, 2.6, 13), lk = E.w(x0 + 45, 4, 0); kl.position.set(...E.w(x0 + 56, 5, 8)); C(cam, q, cp, E.w(x0 + 66, 3, 14), lk, lk, 24); } }; },
  // 36 — "She put them on, and looked down at our town."
  //   Blocking: dawn light through the cave mouth. (a) Nana lifts the glasses in both hands, a strap of pink yarn tied to them, and settles them on her nose; Greta watches from her knee. (b) close: two
  //   enormous eyes blink behind the lenses; her head turns toward the mouth of the cave. Camera: (a) lens 20 from below-left; (b) lens 26.
  (S, cam) => { const E = CV(S, cam, { time: 'dawn' }); const N = E.nana; N.needles(false); const sp = specs40(S, { r: PURL40.R }); const A = greta(S, 'eager', [11.2, 34.6, -4], 180); const kl = E.key(12, 40, 2, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.52]); E.update(t); E.rock(-1); const c = d * 0.52; const on = sm(t, 0.15, c - 0.05); const worn = on >= 0.999;
      let base = { ...yIdle(t), lean: 4, nod: lerp(10, 0, on), squint: worn ? 0 : 0.8, glasses: worn ? 1 : 0, browUp: worn ? 1 : 0, mouth: worn ? 0.35 * sm(t, c, c + 0.3) : 0, turn: -34 * sm(t, c + 0.55, c + 1.05), blink: worn && ((t - c) % 0.5 < 0.09) && t - c < 0.9 ? 1 : 0 }; N.pose(base); const f = N.neck.localToWorld(V(0, 4.9, 5.1));
      const gp = V(lerp(0, f.x, on), lerp(40, f.y, on), lerp(4, f.z, on)); sp.position.copy(gp); sp.visible = !worn; const dn = sm(t, c + 0.1, c + 0.6); base = armTo(N, base, 'R', V(lerp(gp.x - 15, -30, dn), lerp(gp.y - 5, 30, dn), lerp(gp.z - 2, -8, dn))); armTo(N, base, 'L', V(lerp(gp.x + 15, 30, dn), lerp(gp.y - 5, 30, dn), lerp(gp.z - 2, -8, dn)));
      A.pose(ps(idle(t), { nod: -34, rUp: 24, lUp: 24 })); face(A, t, [[0, 'eager'], [c, 'ooh']]);
      if (k === 0) C(cam, q, [-44, 40, 96], [-38, 46, 88], [0, 56, -10], [0, 70, -14], 20); else nCam(cam, q, N, { dist: 94, lens: 26, lk: 0 }); }; },
  // 37 — "'Oh,' she said. 'You're buildings.'"
  //   Blocking: her point of view through the lenses — two gold rims round the edge of the frame, and for the first time in forty winters the town is sharp: roofs, windows, chimneys, a church. In sweaters.
  //   Camera: long lens from the cave at dawn, a slow push between the rims.
  (S, cam) => { const E = W(S, cam, { time: 'dawn', shop: 'pink', at: [0, -14], area: 90, snow: 0, sun: [70, 14, 20] }); E.sock(1); const sp = specs40(S, { r: 2.2 }); const cp = [-6, 158, -332], tg = [2, 4, -14];
    return (t, d) => { E.update(t); const u = t / d; C(cam, u, cp, [cp[0], cp[1] - 1.2, cp[2] + 3], tg, tg, 34, 38); const dir = new THREE.Vector3(tg[0] - cam.position.x, tg[1] - cam.position.y, tg[2] - cam.position.z).normalize(); sp.position.copy(cam.position).addScaledVector(dir, 14.5 - u * 1.2); sp.lookAt(cam.position); sp.rotateZ(Math.sin(t * 1.3) * 0.02); sp.translateX(2.2 * 1.28); }; },
  // 38 — "Then she saw my shop. 'Who knitted that? It's hideous.'"
  //   Blocking: (a) Nana, glasses on, leans toward the cave mouth and points a furry arm down the mountain; Greta, in her palm, folds her arms. (b) the face: brows right up over the rims, mouth open in honest
  //   horror; she talks. Camera: (a) wide, lens 18; (b) lens 26.
  (S, cam) => { const E = CV(S, cam, { time: 'dawn' }); const N = E.nana; N.needles(false); const A = greta(S, 'smug', [0, 0, 0], 180); const kl = E.key(8, 66, 0, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); E.rock(-2.5); const c = d * 0.5; let base = { ...yIdle(t), glasses: 1, lean: 10, turn: k === 0 ? -28 : -8, nod: 6, browUp: 1.4, brow: -0.3, mouth: t > 1.0 ? yak(t) + 0.2 : 0.5 * sm(t, 0.2, 0.5), smile: -0.8, eyeX: k === 0 ? -0.6 : -0.3, eyeY: -0.5 };
      base = onPalm(N, A, base); armTo(N, base, 'R', V(-52 + Math.sin(t * 7) * 2, 46, 26)); A.pose(ps(idle(t), { nod: -26, rFwd: 44, lFwd: 44, rUp: -26, lUp: -26 })); face(A, t, [[0, 'smug']]); const h = hd(A); kl.position.set(h[0] + 2, h[1] + 2, h[2] + 7);
      if (k === 0) C(cam, q, [52, 44, 120], [46, 46, 110], [-6, 58, -20], [-6, 60, -20], 18); else nCam(cam, q, N, { dist: 94, lens: 26, lk: 0, side: -8 }); }; },
  // 39 — "'You did.'"
  //   Blocking: Greta in the palm, arms folded, looks straight up at her. Two words. Camera: close-up, lens 34.
  (S, cam) => { const E = CV(S, cam, { time: 'dawn' }); const N = E.nana; N.needles(false); const A = greta(S, 'flat', [0, 0, 0], 180); const kl = E.key(8, 66, 0, 1.2);
    return (t, d) => { E.update(t); E.rock(-2.5); onPalm(N, A, { ...yIdle(t), glasses: 1, lean: 10, nod: 12, browUp: 1.2 }); A.pose(ps(idle(t), talk(t), { nod: -22, rFwd: 44, lFwd: 44, rUp: -26, lUp: -26 })); face(A, t, [[0, 'flat'], [0.7, 'smug']]); const h = hd(A); kl.position.set(h[0] + 1.5, h[1] + 1, h[2] - 6);
      faceCam(cam, t / d, h, 180, { dist: 6.0, lens: 34, side: 0.7, push: 0.5 }); }; },
  // 40 — "She unraveled the whole town by sunrise."
  //   Blocking: SCALE — sunrise in the square. Every sweater in town comes undone at once: strands of red, teal, blue and pink whip up over the roofs toward the mountain, the knitting sinks off the walls,
  //   the sock slides off the clock tower — and GRETA'S KNITS has a door again. The town watches; Greta throws both arms up. Camera: lens 20 crane up and back.
  (S, cam) => { const E = W(S, cam, { time: 'morning', shop: 'pink', at: [-2, -6], area: 74 }); E.sock(1); const A = greta(S, 'eager', [-12, 0, -4], 180); const Q = mob(S, spots(16, 6, { x0: -26, x1: 24, z0: -2, z1: 12, avoid: [[-12, -4, 4], [8, -5, 4]] }), 9);
    const YS = [[0xf277b0, [-15, 15, -22]], [0x2a9a8a, [-37, 12, -22]], [0xe07a28, [21, 12, -22]], [0x3a6ad8, [42, 16, -30]], [0xd8404a, [4, 50, -48]]].map(([col, from], i) => ({ y: yarn40(S, { col, r: 0.5, seg: 30 }), from, i }));
    return (t, d) => { E.update(t); const u = t / d; const k = sm(t, 0.1, d * 0.8); E.unravel(k); E.sock(1 - sm(t, 0.1, d * 0.6));
      YS.forEach(({ y, from, i }) => { const w = Math.sin(t * 7 + i * 2) * 5; y.mesh.visible = k < 0.97; y.set([[from[0], from[1] * (1 - k) + 1, from[2]], [from[0] * 0.8 + w, from[1] + 40, from[2] - 60], [from[0] * 0.4 - w, 130, -220], [0, 146, -346]]); });
      Q.update(t, (i, tt, p, ph) => ({ ...p, ry: Math.PI, nod: -14, arms: i % 3 === 0 ? 150 + Math.sin(tt * 9 + ph) * 10 : 6, bob: Math.abs(Math.sin(tt * 3 + ph)) * 0.06 }));
      A.pose(ps(idle(t), hit([[d * 0.55, { nod: -10 }], [d * 0.72, { rUp: 150, lUp: 150, bob: 0.3 }], [d * 0.9, { rUp: 140, lUp: 146 }]], t)));
      C(cam, u, [6, 7, 30], [3, 13, 38], [-4, 10, -22], [-4, 13, -24], 20); }; },
  // 41 — "Now she knits for my shop. With her glasses on. Everything fits."
  //   Blocking: GRETA'S KNITS, busy for once. (a) Greta hands a folded sweater across the counter to the shepherd; next to him stands a sheep in a striped sweater that fits like a glove; the till drawer
  //   shoots open. (b) the back window: a huge pale-blue eye behind a gold rim is watching through the glass. It winks. Camera: (a) 3/4 wide, lens 22; (b) push-in on the window, lens 34.
  (S, cam) => { const E = shop40(S, { eye: true }); S.userData.creep = 0; const A = greta(S, 'cheerful', [4, 0, -5.1], 0), F = shep(S, 'happy', [6.2, 0, 0.9], 205), B = town(S, 4, 'cheerful', [-4.4, 0, 5], 150); const sh = sheep40(S, { sweater: 0xd8404a, seed: 3 }); sh.g.position.set(10.4, 0, 2.8); sh.g.rotation.y = -1.7;
    const sw = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.45, 1.3), std({ color: 0x2a9a8a, roughness: 1 })); S.add(sw); E.key(3, 5.6, 2, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.update(t); const c = d * 0.55, tb = t - c; const give = sm(t, 0.3, 0.8);
      A.pose(ps(idle(t), { rFwd: 30 + 56 * give, lFwd: 30 + 56 * give, rUp: -8, lUp: -8, lean: 8 * give }, t > 1.2 ? hit([[1.2, {}], [1.5, { rFwd: -60, lFwd: -70, lUp: 20, rUp: 20 }]], t) : {})); face(A, t, [[0, 'cheerful'], [1.3, 'beam']]); const m = mid(A);
      const tk = sm(t, 0.8, 1.15); const fp = mid(F); sw.position.set(lerp(m[0], fp[0], tk), lerp(m[1], fp[1], tk) + 0.25, lerp(m[2] + 0.3, fp[2], tk)); sw.rotation.y = 0.3;
      F.pose(ps(idle(t, 1, 2), { rFwd: 70 * sm(t, 0.5, 0.9), lFwd: 70 * sm(t, 0.5, 0.9), rUp: -6, lUp: -6 })); face(F, t, [[0, 'happy'], [1.2, 'sparkle']]); B.pose(ps(idle(t, 1, 5), { rUp: 20 })); sh.pose({ t, nod: Math.sin(t * 2) * 5 - 6, turn: 20 }); E.drawer.position.z = 0.2 + 0.7 * hn([[1.25, 0], [1.45, 1]], t);
      E.eye.look(k === 0 ? 0.5 : Math.sin(tb * 2) * 0.4, -0.2); E.eye.blink(k === 1 && tb > 0.7 && tb < 0.95 ? 1 : 0);
      if (k === 0) C(cam, q, [-5.5, 5.4, 13.5], [-4.6, 5.2, 11.6], [3, 4.2, -3], [3, 4.2, -3], 22); else C(cam, q, [-4.6, 5.3, 9], [-6.6, 5.4, 2.4], [-8.6, 5.4, -9], [-8.6, 5.4, -9], 34); }; },
  // 42 — "We do miss the ice rinks."
  //   Blocking: where the rinks were: two round holes in the snow, a sign — RINKS CLOSED (THEY WERE GLASSES) — and one kid on skates standing in the mud, looking down. Camera: high and wide, lens 20.
  (S, cam) => { const E = W(S, cam, { at: [150, 0], rinks: false, area: 50, knit: 0 }); const K = town(S, 6, 'frown', [145.4, 0.1, 2.4], 16); E.key(141, 5, 7, 0.6);
    return (t, d) => { E.update(t); K.pose(ps(idle(t), { nod: 24, rUp: 10, lUp: 10 })); C(cam, t / d, [152, 12, 30], [151.4, 11, 27.5], [149, 1.5, 0], [149, 1.5, 0], 20); }; },
  // 43 — "And Kevin? Kevin is real."
  //   Blocking: golden hour in the square, no sweaters anywhere. Greta says it to us, one eyebrow up — the ground thumps, thumps again, and a shadow as wide as the street slides across the snow, over the
  //   statue and over her; she turns her eyes up, past the camera. Camera: close-up, lens 34, shaking on each step.
  (S, cam) => { const E = W(S, cam, { at: [0, 4], area: 120, knit: 0 }); const A = greta(S, 'eyebrow', [0, 0, 4], 0); const K = yeti40(S, { s: KS, kind: 'kevin', sit: false }); E.key(1.5, 5, 10, 0.9);
    return (t, d) => { E.update(t); const s = lerp(-95, 4, sm(t, 0.5, 1.7)); K.root.position.set(-74.4 + s * 0.56, 0, 54.7 + s * 0.83); K.root.rotation.y = 150 * D; K.pose({ ...KFLAT(t), stride: Math.sin(t * 5) * 22, rFwd: Math.sin(t * 5) * 20, lFwd: -Math.sin(t * 5) * 20 });
      A.pose(ps(idle(t), t < 1.0 ? talk(t) : {}, hit([[1.25, {}], [1.6, { nod: -22, turn: -24, lean: -5, rUp: 18, lUp: 18 }]], t))); face(A, t, [[0, 'eyebrow'], [1.3, 'gasp'], [1.9, 'stunned']]);
      faceCam(cam, t / d, hd(A), 0, { dist: 6.6, lens: 34, side: 0.7, up: 0, push: 0.5 }); [0.6, 1.1, 1.6, 2.1].forEach(t0 => shake(cam, t, t0, 0.7, 0.4)); }; },
  // 44 — "He visited last week. He is a hundred feet tall."
  //   Blocking: (a) SCALE: from the snow behind Greta and half the town — Kevin stands behind the row of shops, the roofs no higher than his knees, and gives one small, awkward wave. (b) his face: a
  //   teenager's flat stare. Camera: (a) lens 16 low angle, tilting up; (b) lens 26.
  (S, cam) => { const E = W(S, cam, { at: [-6, 4], area: 110, knit: 0, sun: [-50, 20, 40] }); const K = kev(S); const A = greta(S, 'stunned', [-4, 0, 8], 190); const Q = mob(S, spots(17, 3, { x0: -24, x1: 16, z0: -4, z1: 6, avoid: [[8, -5, 4]] }), 4);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.update(t); K.pose({ ...KFLAT(t), nod: 16, lUp: hn([[0.5, 8], [0.9, 96]], t), lEl: 50 + Math.sin(t * 9) * 26 * sm(t, 0.9, 1.1), lFwd: 10, eyeY: -0.5 });
      A.pose(ps(idle(t), { nod: -34, rUp: 14, lUp: 14 })); Q.update(t, (i, tt, p, ph) => ({ ...p, ry: Math.PI + (p.x + 30) * -0.01, nod: -30, arms: i % 4 === 0 ? 150 : 6, bob: Math.abs(Math.sin(tt * 3 + ph)) * 0.05 }));
      if (k === 0) C(cam, q, [8, 1.7, 22], [6.5, 2.2, 18.5], [-22, 40, -70], [-26, 56, -80], 16); else kCam(cam, q, K, { dist: 110, lens: 26, up: -30, side: 10, lk: 0 }); }; },
  // 45 — "He was wearing a turtleneck. Pink. With a reindeer on it."
  //   Blocking: (a) from his face, down: he hooks one enormous finger in the ribbed collar and pulls it away from his neck. (b) push in on his chest: the same reindeer, the same red nose, five storeys high.
  //   (c) Greta, looking up, winces in sympathy. Camera: (a) lens 26 tilt-down; (b) lens 30 push; (c) close-up, lens 34.
  (S, cam) => { const E = W(S, cam, { at: [-6, 4], area: 110, knit: 0, sun: [-50, 20, 40] }); const K = kev(S); const A = greta(S, 'flat', [-4, 0, 8], 0); E.key(-3, 5, 14, 0.8);
    return (t, d) => { const [k, q] = seg(t, d, [0.3, 0.62]); E.update(t); const tug = sm(t, 0.2, 0.7); K.pose({ ...KFLAT(t), nod: 14, rFwd: 36 * tug, rUp: -30 * tug, rEl: 12 + 124 * tug + Math.sin(t * 8) * 5 * tug, tilt: 6 * tug, eyeY: -0.4 });
      A.pose(ps(idle(t), { nod: -26 })); face(A, t, [[0, 'flat'], [d * 0.62 + 0.4, 'wince'], [d * 0.62 + 1.0, 'unimpressed']]); const h = K.face();
      if (k === 0) C(cam, q, [h.x + 8, h.y - 26, h.z + 108], [h.x + 8, h.y - 28, h.z + 104], [h.x, h.y, h.z], [h.x, h.y - 26, h.z], 26); else if (k === 1) C(cam, q, [KX, 50, 30], [KX, 50, 10], [KX, 50.3, KZ + 15.5], [KX, 50.3, KZ + 15.5], 30); else faceCam(cam, q, hd(A), 0, { dist: 6.4, lens: 34, side: -0.7, up: -0.5, push: 0.6 }); }; },
  // 46 — "He hates it too."
  //   Blocking: (a) SCALE: Greta small in the square with her back to us, Kevin towering over the roofs; he looks down at her and lifts his shoulders in the slowest shrug on earth. (b) Greta turns to us —
  //   deadpan — and then, just at the corner of her mouth, a smile. Camera: (a) lens 16 low; (b) close-up, lens 34.
  (S, cam) => { const E = W(S, cam, { at: [-6, 4], area: 110, knit: 0, sun: [-50, 20, 40] }); const K = kev(S); const A = greta(S, 'flat', [-4, 0, 8], 190); E.key(-3, 5, 14, 0.8);
    return (t, d) => { const [k, q] = seg(t, d, [0.45]); E.update(t); const c = d * 0.45; const sh = hn([[0.15, 0], [0.5, 1], [0.8, 0.2]], t); K.pose({ ...KFLAT(t), nod: 18, eyeY: -0.6, rUp: 8 + 26 * sh, lUp: 8 + 26 * sh, rEl: 12 + 30 * sh, lEl: 12 + 30 * sh, bob: sh * 0.5, tilt: 5 * sh });
      if (k === 0) { place(A, -4, 0, 8, 190); A.pose(ps(idle(t), { nod: -34 }, hit([[0.4, {}], [0.7, { rUp: 40, lUp: 40, rFwd: 14, lFwd: 14 }]], t))); C(cam, q, [5, 1.7, 22], [4.4, 2.0, 20.5], [-24, 46, -74], [-25, 50, -76], 16); }
      else { place(A, -4, 0, 8, lerp(150, 4, sm(t, c, c + 0.35))); A.pose(ps(idle(t), { rFwd: 44, lFwd: 44, rUp: -26, lUp: -26 })); face(A, t, [[0, 'flat'], [c + 0.6, 'happy']]); faceCam(cam, q, hd(A), 4, { dist: 6.2, lens: 34, side: 0.7, push: 0.8 }); } }; },
];
