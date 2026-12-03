// Episode 035 (I Complimented the Sun) — lines 2–33: the rule, Carl's haircut, Vince, the wedding, the bouquet, the cake, Granny Olive, the baby, the steeple, the sunset.
import * as THREE from 'three';
import { POSES, SIT, idle, walk, run, D, camPath as C, seg, hit, track, talk, lookAt, anticipate, pinky, std, humble35, studio35, HUM35, cake35, bouquet35, camera35, pram35, pie33, burst25 } from '../../engine/kit.js';
import { vince, olive, bea, norm, carl, pat, baby, mum, town, ps, ramp, sm, lerp, headOf, place, faceCam, hd, allow, hold, hn, lin, sml, shake, arc, look, face, two, clamp01, V, spots, mob } from './common.js';

export const G = (S, time = 'day', heat = 0) => humble35(S, { time, heat });
export const cm = (cam, pos, at, lens) => C(cam, 0, pos, pos, at, at, lens);
export const mid = (A) => { const a = pinky(A, 'R'), b = pinky(A, 'L'); return [(a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2]; };
export const hop = (x, a, b, h) => x > a && x < b ? Math.sin((x - a) / (b - a) * Math.PI) * h : 0;
// Vince's camera in his right hand
export const cam35 = (S) => { const c = camera35(S); c.g.scale.setScalar(0.85); return c; };
export const holdCam = (c, A, up = 0) => { const p = pinky(A, 'R'); c.g.position.set(p.x, p.y + 0.1 + up, p.z); c.g.rotation.y = A.root.rotation.y; };
// wedding guests: two blocks either side of the aisle, facing a point
export const guests = (S, n = 60, seed = 3, o = {}) => { const pts = [...spots(n / 2, seed, { x0: -19, x1: -6.5, z0: -5, z1: 8, ...o }), ...spots(n / 2, seed + 1, { x0: 6.5, x1: 19, z0: -5, z1: 8, ...o })]; return mob(S, pts, seed); };
// the town standing behind Vince, facing the sun (−z)
export const townBack = (S, n = 90, seed = 5, o = {}) => mob(S, spots(n, seed, { x0: -22, x1: 22, z0: 8, z1: 21, ...o }), seed);
// the same town seen from behind (camera at z ≈ 27 looking at the sun): a clear lane up the middle for the lens and for Vince
export const townFront = (S, n = 80, seed = 5, cx = 6) => mob(S, spots(n, seed, { x0: -24, x1: 30, z0: 4, z1: 17, lanes: [[cx, 2, cx - 1, 30, 5.2]] }), seed);
export const still = (i, tt, o, ph) => ({ ...o, arms: 0, armL: 0, armR: 0, bob: Math.sin(tt * 1.6 + ph) * 0.03, nod: 0 });
// the big cake: scale k = 1 on the table; grown = on the ground beside it
export const CAKE = [21, -17];
export const bigCake = (ck, k, ky = k * 1.6) => { ck.g.position.set(CAKE[0], 0, CAKE[1]); ck.g.scale.set(k, ky, k); };
export const BABYP = [-7, -22];
// the stolen spire in the giant baby's right hand
export const gripSpire = (E, B, tilt = 0, t = 0) => { const p = pinky(B, 'R'); E.spire.position.set(p.x, p.y - 1.5, p.z); E.spire.rotation.set(Math.sin(t * 16) * tilt, 0, Math.cos(t * 13) * tilt); };

export const SHOTS_A = [
  // 2 — "In this town, compliments make things grow."
  //   Blocking: Carl's lane, day. Pat (left) holds a small potted flower; the townsman beside her (right) points at it and says something nice — the flower rockets up past the rooftops (motion from frame 6), lifting the pot out of her hands.
  //   She follows it up with her head, he claps a hand over his mouth. Camera: low, tilting up with the flower, lens 22.
  (S, cam) => { const E = G(S); const P = pat(S, 'happy', [-52.4, 0, -3], 30), M = town(S, 4, 'cheerful', [-46.8, 0, -2.6], -40); const st = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 1, 8), std({ color: 0x3a8a3a })); st.geometry.translate(0, 0.5, 0); st.castShadow = true; S.add(st);
    const hdG = new THREE.Group(); S.add(hdG); const core = new THREE.Mesh(new THREE.SphereGeometry(0.5, 12, 10), std({ color: 0x6a4020 })); hdG.add(core); for (let i = 0; i < 10; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.34, 8, 6), std({ color: 0xffd040 })); p.position.set(Math.cos(i * 0.628) * 0.7, Math.sin(i * 0.628) * 0.7, 0); p.scale.z = 0.4; hdG.add(p); }
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.36, 0.7, 10), std({ color: 0xc8643a })); S.add(pot); E.key(-49, 5, 8, 1.2);
    return (t, d) => { E.update(t); const t0 = 0.12, k = hn([[0, 0.05], [t0, 0.05], [t0 + 0.75, 1.06], [t0 + 1.0, 1]], t), hgt = 0.8 + k * 21; const h0 = mid(P), bx = -49.6, bz = -1.4;
      pot.position.set(bx, k > 0.08 ? 0.35 : h0[1] + 0.1, bz); st.position.set(bx, pot.position.y + 0.3, bz); st.scale.set(1 + k * 3.5, hgt, 1 + k * 3.5); hdG.position.set(bx, pot.position.y + 0.3 + hgt, bz + 0.2); hdG.scale.setScalar(0.7 + k * 5.5); hdG.rotation.z = Math.sin(t * 2) * 0.1;
      P.pose(ps(idle(t), { rFwd: 58 - k * 30, lFwd: 58 - k * 30, nod: hn([[0, 6], [t0, 6], [t0 + 0.6, -38]], t), lean: -k * 8 })); face(P, t, [[0, 'happy'], [t0 + 0.15, 'gasp'], [t0 + 1.0, 'unimpressed']]);
      M.pose(ps(idle(t, 1, 2), t < t0 + 0.5 ? { rFwd: 84, turn: -10 } : hit([[t0 + 0.5, { rFwd: 84 }], [t0 + 0.85, { rFwd: 128, lFwd: 122, nod: -20 }]], t), t < t0 ? talk(t) : {}, { nod: hn([[0, 0], [t0 + 0.2, 0], [t0 + 0.8, -30]], t) })); face(M, t, [[0, 'cheerful'], [t0 + 0.3, 'stunned'], [t0 + 0.8, 'wince']]);
      C(cam, t / d, [-48, 1.8, 13.5], [-48.6, 1.5, 12.4], [-49.6, 3.6, -2], [-49.6, 3.6 + 8.5 * sm(t, t0, t0 + 0.9), -2], 21); }; },
  // 3 — So in Humble, neighbours say, "Morning, Carl. Awful haircut."
  //   Blocking: the picket fence between two gardens. Pat (left of the fence, pie in her hands) waves cheerfully and says it; Carl (right, auburn mohawk, watering can hand) turns from his flowers to her. Eyelines: at each other.
  //   Camera: (a) wide two-shot with the WELCOME sign's PLEASE DON'T BE NICE visible, lens 24; (b) 3/4 close-up of Pat as she delivers "awful haircut" with a huge smile.
  (S, cam) => { const E = G(S); const P = pat(S, 'cheerful', [-49.6, 0, -1.5], 58), Ca = carl(S, 'happy', [-42.6, 0, -1.7], -20); const pie = pie33(S); E.key(-46, 5, 6, 1.2);
    return (t, d) => { const [k, q] = seg(t, d, [0.52]); E.update(t); P.pose(ps(idle(t), talk(t), { lFwd: 56, lUp: -4, rUp: t < d * 0.45 ? 140 + Math.sin(t * 9) * 16 : 30, nod: -4 }, look(lookAt(P, hd(Ca))))); face(P, t, [[0, 'cheerful'], [d * 0.6, 'beam']]); const pl = pinky(P, 'L'); pie.position.set(pl.x, pl.y, pl.z + 0.3);
      const tn = sm(t, d * 0.15, d * 0.4); Ca.root.rotation.y = lerp(-20, -62, tn) * D; Ca.pose(ps(idle(t, 1, 2), { rFwd: 40 - tn * 30, nod: 10 - tn * 10 }, look(lookAt(Ca, hd(P)), tn))); face(Ca, t, [[0, 'happy'], [d * 0.75, 'cheerful']]);
      if (k === 0) C(cam, q, [-45.4, 4.6, 19], [-45.9, 4.3, 17], [-46.1, 3.9, -1.6], [-46.1, 3.9, -1.6], 23); else faceCam(cam, q, hd(P), 58, { dist: 7, lens: 35, side: -0.6, up: 0.2, push: 0.8 }); }; },
  // 4 — "Thanks! Your pie tastes like socks."
  //   Blocking: (a) close on Carl: he pats his mohawk proudly, beams and answers, pointing at her pie. (b) Pat hugs the pie, touched, a hand on her heart. Camera: 3/4 close-ups, lens 35, small pushes.
  (S, cam) => { const E = G(S); const P = pat(S, 'beam', [-49.6, 0, -1.5], 58), Ca = carl(S, 'cheerful', [-42.6, 0, -1.7], -50); const pie = pie33(S); E.key(-46, 5, 6, 1.2);
    return (t, d) => { const [k, q] = seg(t, d, [0.62]); E.update(t); Ca.pose(ps(idle(t, 1, 2), talk(t), hit([[0, { lUp: 150, lFwd: 20 }], [d * 0.3, { lUp: 20 }], [d * 0.45, { rFwd: 84 }]], t))); face(Ca, t, [[0, 'cheerful'], [d * 0.3, 'beam']]);
      P.pose(ps(idle(t), { lFwd: 60, rFwd: k ? hn([[0, 60], [d * 0.7, 60], [d * 0.85, 118]], t) : 60, rUp: -14, lUp: -6, tilt: k ? 8 : 0 }, look(lookAt(P, hd(Ca))))); face(P, t, [[0, 'beam'], [d * 0.7, 'love']]); const pl = mid(P); pie.position.set(pl[0], pl[1] + 0.05, pl[2] + 0.2);
      if (k === 0) faceCam(cam, q, hd(Ca), -50, { dist: 7.2, lens: 35, side: 0.3, up: 0.2, push: 0.9 }); else faceCam(cam, q, hd(P), 58, { dist: 7.4, lens: 34, side: -0.5, up: 0.1, push: 0.7, look: -0.6 }); }; },
  // 5 — "I'm Vince. I photograph weddings."
  //   Blocking: Vince's studio. He stands by his softbox, camera in hand, turns from the backdrop (where a stiff couple poses) to us with an easy grin and lifts the camera in greeting. The couple hold a rigid pose behind him.
  //   Camera: medium on Vince, slow push, lens 28; softbox practical in frame.
  (S, cam) => { const E = studio35(S); S.userData.creep = 0; const Vn = vince(S, 'happy', [2.6, 0, 2.2], 20); const cp = cam35(S); const A = town(S, 3, 'flat', [-2.4, 0, -4.6], 8), B = town(S, 2, 'flat', [2.2, 0, -4.8], -8); E.key(3, 5.5, 8, 1);
    return (t, d) => { E.update(t); Vn.pose(ps(idle(t), hit([[0, { rFwd: 40, turn: -50 }], [d * 0.3, { rFwd: 40, turn: 0 }], [d * 0.55, { rFwd: 96, rUp: 10 }]], t), { bob: hop(t, d * 0.5, d * 0.7, 0.14) })); face(Vn, t, [[0, 'happy'], [d * 0.5, 'cheerful']]); holdCam(cp, Vn);
      A.pose(ps(idle(t, 0.4, 1), { rUp: -6 })); B.pose(ps(idle(t, 0.4, 3), { lUp: -6 })); C(cam, t / d, [5.0, 4.6, 11.6], [4.4, 4.5, 10.6], [2.0, 3.9, 2.2], [2.2, 3.9, 2.2], 24); }; },
  // 6 — "Saying nice things is my whole job."
  //   Blocking: wide on the backdrop. Vince crouches behind his camera, blowing chef's kisses and waving the couple closer; with each gush their stiff faces melt (flat → happy → beam) and they lean together; the flash pops twice.
  //   Camera: from behind Vince's shoulder side, wide two-thirds on the couple, lens 24, slow arc.
  (S, cam) => { const E = studio35(S); S.userData.creep = 0; const Vn = vince(S, 'gleeful', [4.2, 0, 0.6], 215); const cp = cam35(S); const A = town(S, 3, 'flat', [-2.3, 0, -4.4], 8), B = town(S, 2, 'flat', [2.3, 0, -4.6], -8); E.key(0, 5, 3, 0.9);
    return (t, d) => { E.update(t); const f1 = d * 0.42, f2 = d * 0.86, fl = Math.max(0, 1 - Math.abs(t - f1) * 14, 1 - Math.abs(t - f2) * 14); cp.flash(fl);
      Vn.pose(ps(idle(t), talk(t), { rFwd: 100, rUp: 14, lean: 8, lFwd: hn([[0, 20], [d * 0.15, 125], [d * 0.3, 60], [d * 0.6, 125], [d * 0.75, 70]], t), lUp: 30, bob: Math.abs(Math.sin(t * 6)) * 0.06 })); holdCam(cp, Vn, 0.2);
      const m = sm(t, d * 0.2, d * 0.7); A.root.position.x = -2.3 + m * 0.15; B.root.position.x = 2.3 - m * 0.15; A.pose(ps(idle(t, 0.6, 1), { tilt: m * 10, rUp: m * 40, lean: 0 })); B.pose(ps(idle(t, 0.6, 3), { tilt: -m * 10, lUp: m * 40 })); face(A, t, [[0, 'flat'], [d * 0.3, 'happy'], [d * 0.62, 'beam']]); face(B, t, [[0, 'flat'], [d * 0.4, 'tinysmile'], [d * 0.7, 'cheese']]);
      C(cam, t / d, [-1.6, 5.4, 11.4], [-0.4, 5.2, 11.2], [1.4, 3.7, -3], [1.6, 3.7, -3], 20); }; },
  // 7 — "And nobody told me the rule."
  //   Blocking: the lane into Humble. The WELCOME TO HUMBLE / PLEASE DON'T BE NICE sign fills the left of the frame; Vince strolls right past it, eyes on the back of his camera, whistling — never looks up.
  //   Camera: low by the sign, panning with him as he passes, lens 24.
  (S, cam) => { const E = G(S); const Vn = vince(S, 'happy', [-52, 0, 0.6], 90); const cp = cam35(S); E.key(-44, 5, 10, 1.1);
    return (t, d) => { E.update(t); const x = -48.6 + 3.4 * t; Vn.root.position.x = x; Vn.pose(ps(walk(t, 1.1, 32), { rFwd: 74, lFwd: 60, rUp: -10, lUp: -10, nod: 22, turn: -28 })); holdCam(cp, Vn); cp.g.rotation.y = 0.4;
      C(cam, t / d, [-41.2, 2.4, 12.4], [-40.6, 2.3, 11.6], [-45.4, 4.2, -2], [-44.2 + t * 0.8, 4.0, -1], 23); }; },
  // 8 — "Bea and Norm were getting married on the green."
  //   Blocking: the whole village green: flower arch, Bea + Norm facing each other under it with Granny Olive between them, sixty guests in two blocks, the white chapel, banner, cottages and windmill. Petals drift.
  //   Camera: scale shot — high and wide, craning down toward the aisle, lens 20.
  (S, cam) => { const E = G(S); const B = bea(S, 'happy', [-3.5, 0, -5.4], 62), N = norm(S, 'happy', [3.5, 0, -5.4], -62), O = olive(S, 'stern', [0, 0, -8.4], 0); const Gs = guests(S, 64, 3); const bq = bouquet35(S); E.key(0, 6, 4, 1.2);
    return (t, d) => { E.update(t); B.pose(ps(idle(t), { rFwd: 50, lFwd: 50, rUp: -8, lUp: -8 }, look(lookAt(B, hd(N))))); N.pose(ps(idle(t, 1, 2), { bob: Math.sin(t * 3) * 0.03 }, look(lookAt(N, hd(B))))); O.pose(ps(idle(t, 1, 4), { rFwd: 62, lFwd: 62, nod: 12 })); const h = mid(B); bq.g.position.set(h[0], h[1] - 0.3, h[2] + 0.2);
      Gs.update(t, { to: [0, -7], fn: still }); C(cam, t / d, [5, 15, 31], [2.4, 8.5, 24.5], [0, 4.5, -8], [0, 4.2, -8], 20); }; },
  // 9 — "Do you take this man?" "I've seen worse."
  //   Blocking: (a) Olive reads it out flatly, peering over her glasses at Bea. (b) Bea looks Norm up and down (head down, then up), shrugs and says it; Norm clutches his chest with both hands, eyes shining.
  //   Camera: (a) close on Olive, lens 36; (b) two-shot favouring Bea, lens 28, small push.
  (S, cam) => { const E = G(S); const B = bea(S, 'eyebrow', [-3.9, 0, -5.2], 62), N = norm(S, 'nervous', [3.9, 0, -5.2], -62), O = olive(S, 'stern', [0, 0, -8.4], -14); const bq = bouquet35(S); E.key(0, 5.5, 2, 1.2);
    return (t, d) => { const [k, q] = seg(t, d, [0.46]); E.update(t); const tb = d * 0.46; O.pose(ps(idle(t, 1, 4), { rFwd: 60, lFwd: 60, nod: 10 }, k === 0 ? talk(t) : {}));
      B.pose(ps(idle(t), { rFwd: 46, lFwd: 46, rUp: -8, lUp: -8 }, k ? ps({ nod: hn([[0, 0], [tb, 16], [tb + 0.35, -8], [tb + 0.55, 0]], t), rUp: hn([[0, -8], [tb + 0.5, -8], [tb + 0.75, 26]], t), lUp: hn([[0, -8], [tb + 0.5, -8], [tb + 0.75, 26]], t) }, t > tb + 0.45 ? talk(t) : {}) : {}, look(lookAt(B, hd(N)), 0.5))); face(B, t, [[0, 'eyebrow'], [tb + 0.5, 'smug']]);
      N.pose(ps(idle(t, 1, 2), t > tb + 1.0 ? hit([[tb + 1.0, {}], [tb + 1.3, { rFwd: 112, lFwd: 112, rUp: -22, lUp: -22, lean: -6 }]], t) : {}, look(lookAt(N, hd(B)), 0.5))); face(N, t, [[0, 'nervous'], [tb + 1.05, 'love']]); const hb = mid(B); bq.g.position.set(hb[0], hb[1] - 0.3, hb[2] + 0.2);
      if (k === 0) faceCam(cam, q, hd(O), -14, { dist: 6.6, lens: 36, side: 0.5, up: 0.1, push: 0.7 }); else C(cam, q, [-0.6, 4.5, 13.6], [-0.4, 4.4, 12.2], [0, 4.0, -5.4], [0, 4.0, -5.4], 24); }; },
  // 10 — "Everybody cried. Apparently, that's romantic here."
  //   Blocking: (a) the front row of guests: four townsfolk sobbing happily, staggered — one blows her nose, one fans his face, the instanced crowd behind dabbing. (b) Vince among them, camera hanging, looking left and right, baffled.
  //   Camera: (a) dolly along the row, lens 28; (b) medium on Vince, push, lens 30.
  (S, cam) => { const E = G(S); const T = [0, 1, 2, 4].map((i, k) => town(S, i, ['weepy', 'tearful', 'sob', 'weepy'][k], [7.4 + k * 4.5, 0, 2 - (k % 2) * 0.8], -40)); const Vn = vince(S, 'confused', [-8, 0, 3], 24); const cp = cam35(S); const Gs = guests(S, 50, 6, { z0: -9, z1: -2 }); E.key(12, 5, 9, 1.2); E.key(-7, 5, 9, 1.2, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); T.forEach((A, i) => A.pose(ps(idle(t, 1, i), i === 1 ? { rFwd: 122, lFwd: 118, nod: 14 + Math.sin(t * 14) * 3 } : i === 3 ? { rUp: 60 + Math.sin(t * 11) * 14, rFwd: 70 } : { rFwd: 118, nod: 8 }, { bob: Math.abs(Math.sin(t * 7 + i * 1.3)) * 0.07 })));
      Vn.pose(ps(idle(t), { rFwd: 30, turn: hn([[0, -40], [d * 0.6, -40], [d * 0.72, 42], [d * 0.9, 0]], t), rUp: 0, lUp: hn([[0, 0], [d * 0.85, 0], [d * 0.95, 30]], t) })); face(Vn, t, [[0, 'confused'], [d * 0.9, 'eyebrow']]); holdCam(cp, Vn);
      Gs.update(t, { to: [0, -7], fn: (i, tt, o, ph) => ({ ...o, arms: 86, armL: 80, bob: Math.abs(Math.sin(tt * 7 + ph)) * 0.08, nod: 12 }) });
      if (k === 0) C(cam, q, [9.5, 4.4, 15.5], [13.5, 4.3, 15], [10.5, 3.9, 1.6], [15, 3.9, 1.6], 26); else C(cam, q, [-6.6, 4.5, 14.4], [-7, 4.4, 12.4], [-8, 3.9, 3], [-8, 3.9, 3], 28); }; },
  // 11 — "Gorgeous bouquet!" I said.
  //   Blocking: Vince (right, 3/4 back) lowers the camera and calls it out with a thumbs-up toward Bea (left, facing us under the arch), who smiles and lifts her little bouquet. Norm beams beside her.
  //   Camera: over Vince's shoulder toward Bea, then drifting round to catch his profile, lens 28.
  (S, cam) => { const E = G(S); const B = bea(S, 'happy', [-2.4, 0, -5.4], 14), N = norm(S, 'happy', [2.6, 0, -6.0], -12), Vn = vince(S, 'cheerful', [3.4, 0, 3.6], 196); const cp = cam35(S); const bq = bouquet35(S); E.key(0, 5.5, 0, 1.2); E.key(5.5, 5, 1, 0.8, 1);
    return (t, d) => { E.update(t); Vn.pose(ps(idle(t), talk(t), { rFwd: 56, lUp: hn([[0, 0], [d * 0.25, 96]], t), lFwd: 30 }, look(lookAt(Vn, hd(B)), 0.6))); holdCam(cp, Vn); cp.g.rotation.y = Math.PI;
      B.pose(ps(idle(t), { rFwd: hn([[0, 50], [d * 0.5, 50], [d * 0.75, 84]], t), lFwd: hn([[0, 50], [d * 0.5, 50], [d * 0.75, 84]], t), rUp: -8, lUp: -8 })); face(B, t, [[0, 'happy'], [d * 0.55, 'cheerful']]); N.pose(idle(t, 1, 2)); const hb = mid(B); bq.g.position.set(hb[0], hb[1] - 0.3, hb[2] + 0.2);
      C(cam, t / d, [9.6, 5.6, 10.6], [10.6, 5.4, 8.6], [0.2, 4.0, -2.4], [0.6, 4.0, -2], 26); }; },
  // 12 — "It puffed up to the size of a hedge."
  //   Blocking: front on Bea: the bouquet in her hands inflates in three pulses (overshoot each) until it is taller than she is; she leans back under it, eyes huge; Norm (right) jumps sideways.
  //   Camera: medium-wide, pulling back as it grows, lens 26.
  (S, cam) => { const E = G(S); S.userData.creep = -1; const B = bea(S, 'cheerful', [-2.4, 0, -5.4], 8), N = norm(S, 'happy', [3.4, 0, -6.0], -12); const bq = bouquet35(S); allow(S, ['bea', '*']); E.key(0, 5.5, 2, 1.2);
    return (t0, d) => { E.update(t0); const t = t0 / d * 1.75; const k = hn([[0, 1], [0.15, 1], [0.4, 2.3], [0.55, 2.1], [0.85, 4.0], [1.0, 3.7], [1.35, 6.2], [1.6, 5.8]], t); const hb = mid(B); bq.g.position.set(hb[0], hb[1] - 0.3 - (k - 1) * 0.35, hb[2] + 0.2 + (k - 1) * 0.5); bq.g.scale.setScalar(k); bq.g.rotation.z = Math.sin(t * 5) * 0.03;
      B.pose(ps(idle(t), { rFwd: 84, lFwd: 84, rUp: -8 + k * 3, lUp: -8 + k * 3, lean: -(k - 1) * 3, nod: -(k - 1) * 4 })); face(B, t, [[0, 'cheerful'], [0.3, 'gasp'], [1.2, 'terror']]);
      N.root.position.x = 3.4 + sm(t, 0.9, 1.3) * 2.6; N.root.position.y = hop(t, 0.9, 1.3, 0.9); N.pose(ps(idle(t, 1, 2), t > 0.9 ? { rUp: 70, lUp: 70, lean: -8 } : {}, look(lookAt(N, V(hb[0], 5, hb[2])), 0.8))); face(N, t, [[0, 'happy'], [0.5, 'whoa'], [0.95, 'terror']]);
      C(cam, t / d, [1.4, 4.4, 6.8], [2.4, 5.2, 13], [-1.4, 4.2, -5], [-0.6, 5.4, -5], 26); }; },
  // 13 — "The bride disappeared behind it."
  //   Blocking: wide. A hedge-sized bouquet stands where the bride was — only her white shoes and two hands show round it, patting about; Norm circles it calling for her; the guests lean in. Vince (foreground right, back 3/4) lowers his camera slowly.
  //   Camera: wide, slight crane up, lens 22.
  (S, cam) => { const E = G(S); const B = bea(S, 'terror', [-2.4, 0, -6.2], 0), N = norm(S, 'worried', [4.6, 0, -4.8], -70), Vn = vince(S, 'wince', [5.4, 0, 5.6], 200); const cp = cam35(S); const bq = bouquet35(S); allow(S, ['bea', '*']); const Gs = guests(S, 60, 3); E.key(0, 5.5, 4, 1.2);
    return (t, d) => { E.update(t); bq.g.position.set(-2.4, 0.2, -4.6); bq.g.scale.setScalar(6.2); bq.g.rotation.z = Math.sin(t * 3) * 0.035; B.pose({ rUp: 80 + Math.sin(t * 7) * 14, lUp: 80 + Math.cos(t * 6) * 14, rFwd: 30, lFwd: 30 });
      const a = sm(t, 0, d) * 1.1; N.root.position.set(-2.4 + Math.cos(a - 0.2) * 7.2, 0, -4.6 + Math.sin(a - 0.2) * 3.2); N.pose(ps(walk(t, 1.2, 26), { rFwd: 122, lFwd: 118, turn: 30 }, talk(t))); face(N, t, [[0, 'worried'], [d * 0.5, 'scared']]);
      Vn.pose(ps(idle(t), { rFwd: hn([[0, 110], [d * 0.3, 110], [d * 0.7, 30]], t), nod: 4, lean: -3 })); holdCam(cp, Vn); cp.g.rotation.y = Math.PI;
      Gs.update(t, { to: [-2.4, -5], fn: (i, tt, o, ph) => ({ ...o, arms: 0, armL: 0, armR: 0, lean: 8, bob: 0, nod: -6 }) }); C(cam, t / d, [3.4, 4.2, 17], [2.6, 5.6, 16], [-0.6, 4.6, -4.6], [-0.6, 5.0, -4.6], 22); }; },
  // 14 — "Sorry! Lovely cake, though!"
  //   Blocking: Vince, facing us, hands up in apology (wince), glances off to his left — sees the cake table — and can't stop himself: brightens, points at it with the camera hand. On the last beat he hears himself and freezes.
  //   Camera: front medium, slight push, lens 30; guests behind him.
  (S, cam) => { const E = G(S); const Vn = vince(S, 'wince', [4, 0, 2], 176); const cp = cam35(S); const Gs = guests(S, 40, 6, { z0: 6, z1: 14 });
    return (t, d) => { E.update(t); const pt = d * 0.42; Vn.pose(ps(idle(t), talk(t), anticipate(t, pt), t < pt ? { rUp: 64, lUp: 64, rFwd: 40, lFwd: 40, lean: -4 } : hit([[pt, { rUp: 64, lUp: 64 }], [pt + 0.3, { lUp: 84, rUp: 10, rFwd: 30, turn: 34 }]], t))); face(Vn, t, [[0, 'wince'], [pt - 0.1, 'ooh'], [pt + 0.2, 'cheerful'], [d * 0.9, 'blank']]); holdCam(cp, Vn); cp.g.rotation.y = Math.PI;
      Gs.update(t, { to: [0, -7], fn: still }); faceCam(cam, t / d, hd(Vn), 176, { dist: 9.4, lens: 30, side: 0.6, up: 0.0, push: 1.2 }); }; },
  // 15 — "The cake shot up three floors."
  //   Blocking: the cake table: the three-tier cake swells off its table and rockets upward (overshoot + wobble), tiers stretching past the cottage roofs; two guests by the table stagger back, arms up; crumbs rain.
  //   Camera: low angle from the grass, tilting up with it, lens 20 (scale shot).
  (S, cam) => { const E = G(S); const ck = cake35(S); const T = [town(S, 0, 'happy', [11.5, 0, -8.5], 60), town(S, 5, 'cheerful', [15.6, 0, -6.6], 20)]; const cr = burst25(S, 60, { col: 0xfff4ea, size: 0.3, seed: 4 }); E.key(13, 5, 2, 1.2);
    return (t, d) => { E.update(t); const k = hn([[0, 0], [0.18, 0], [0.9, 1.08], [1.2, 1]], t); const [kx, kz] = HUM35.cake; ck.g.position.set(lerp(kx, CAKE[0], sm(t, 0.18, 0.7)), lerp(2.58, 0, sm(t, 0.18, 0.5)), lerp(kz, CAKE[1], sm(t, 0.18, 0.7))); ck.g.scale.set(1 + k * 3, 1 + k * 5.4, 1 + k * 3); ck.g.rotation.z = Math.sin(t * 9) * 0.02 * (1 - k * 0.5);
      T.forEach((A, i) => { const b = sm(t, 0.3 + i * 0.2, 0.9 + i * 0.2); A.root.position.x = [11.5, 15.6][i] - b * 2.4; A.root.position.z = [-8.5, -6.6][i] + b * 2.6; A.pose(ps(idle(t, 1, i), b > 0.02 ? { rUp: 110, lUp: 110, lean: -10, nod: -30 } : { rFwd: i ? 0 : 60 })); face(A, t, [[0, i ? 'cheerful' : 'happy'], [0.3 + i * 0.2, 'gasp'], [0.9, 'terror']]); });
      cr(t, 0.5, [CAKE[0], 8, CAKE[1] + 4], { spread: 7, up: 5, life: 1.4, grav: 6 }); shake(cam, t, 0.9, 0.5);
      C(cam, t / d, [10.6, 1.4, 6.2], [9.8, 1.2, 5.4], [17, 3.2, -11], [19.6, 3.2 + 9.5 * sm(t, 0.2, 1.1), -15], 20); }; },
  // 16 — "The little plastic couple on top could see the next town."
  //   Blocking: on top of the cake, high above Humble: the plastic bride and groom (now person-sized, stiff, wobbling slightly) with the whole green, the cottages, the windmill and the far hills spread out below them.
  //   Camera: at their level, slow orbit, lens 20 — a tiny figure in a vast landscape.
  (S, cam) => { const E = G(S); S.userData.dof = false; const ck = cake35(S); const Gs = guests(S, 60, 3);
    return (t, d) => { E.update(t); bigCake(ck, 4, 6.4); ck.top.rotation.z = Math.sin(t * 2.4) * 0.05; const y = 3.4 * 6.4; Gs.update(t, { to: CAKE, fn: (i, tt, o) => ({ ...o, arms: 0, armL: 0, armR: 0, nod: -30, bob: 0 }) });
      C(cam, t / d, [CAKE[0] + 5.5, y + 7.5, CAKE[1] - 10], [CAKE[0] + 8.5, y + 7.0, CAKE[1] - 7.5], [CAKE[0] - 0.6, y + 0.6, CAKE[1] + 0.6], [CAKE[0] - 0.6, y + 0.6, CAKE[1] + 0.6], 20); }; },
  // 17 — "Granny Olive grabbed me by the collar."
  //   Blocking: Vince (right) stares up at the cake, mouth open. Granny Olive (tiny) marches in from the left, reaches up (anticipate), grabs his collar and yanks him down to her eye level (hit: his body folds); his feet stay put.
  //   Camera: two-shot from the front, lens 26, small push on the yank.
  (S, cam) => { const E = G(S); allow(S, ['olive', 'vince']); const Vn = vince(S, 'stunned', [2.2, 0, 1], -14), O = olive(S, 'furious', [-6, 0, 1.2], 90); const cp = cam35(S); const Gs = guests(S, 40, 6, { z0: 6, z1: 14 }); E.key(0, 5, 9, 1.2);
    return (t, d) => { E.update(t); const g = d * 0.5, u = sm(t, 0, g - 0.1), y = sm(t, g, g + 0.22); O.root.position.x = lerp(-6, -0.9, u); O.root.rotation.y = lerp(90, 70, u) * D; O.pose(ps(u < 0.98 ? walk(t, 1.6, 30) : idle(t, 1, 4), anticipate(t, g), { rFwd: hn([[0, 0], [g - 0.2, 0], [g, 128], [g + 0.25, 96]], t), rUp: -6, lean: 4 }));
      Vn.pose(ps(idle(t), { nod: lerp(-30, 12, y), lean: y * 34, turn: lerp(20, -40, y), rFwd: 30, lUp: y * 40, bob: -y * 0.25 })); face(Vn, t, [[0, 'stunned'], [g + 0.1, 'gasp'], [g + 0.5, 'scared']]); holdCam(cp, Vn); Gs.update(t, { to: CAKE, fn: still });
      C(cam, t / d, [1.6, 4.3, 13], [1.0, 3.9, 11.2], [0.4, 3.8, 1], [0.4, 3.5, 1], 26); }; },
  // 18 — "Stop being nice, you fool!"
  //   Blocking: close on Granny Olive, glaring up over her glasses, jabbing a finger upward with each word. Camera: 3/4 close-up from her front, slight low angle on a tiny furious woman, lens 36.
  (S, cam) => { const E = G(S); const O = olive(S, 'scold', [-0.9, 0, 1.2], 62); E.key(1.5, 4.5, 5, 1.2);
    return (t, d) => { E.update(t); const jab = Math.max(0, Math.sin(t * 9)) ** 2; O.pose(ps(idle(t, 1, 4), talk(t, 1.2), { rFwd: 96 + jab * 22, rUp: 4, nod: -16, lean: 6 })); face(O, t, [[0, 'scold'], [d * 0.6, 'furious']]);
      faceCam(cam, t / d, hd(O), 62, { dist: 6.4, lens: 36, side: -0.9, up: -0.3, push: 0.8 }); }; },
  // 19 — "Insults shrink things. Say something rude to it!"
  //   Blocking: (a) two-shot: Olive lets go, points both arms up at the cake behind them; Vince straightens his bow tie, follows her point. (b) close on Vince: gulp, eyes travelling up and up.
  //   Camera: (a) lens 26 from the front-left so the cake rises behind them; (b) front close-up, lens 36.
  (S, cam) => { const E = G(S); const Vn = vince(S, 'scared', [2.2, 0, 1], -20), O = olive(S, 'scold', [-2.6, 0, 1.2], 40); const cp = cam35(S); const ck = cake35(S); E.key(0, 5, 9, 1.2);
    return (t, d) => { const [k, q] = seg(t, d, [0.6]); E.update(t); bigCake(ck, 4, 6.4); O.pose(ps(idle(t, 1, 4), talk(t), hit([[0, { rFwd: 60 }], [d * 0.2, { rUp: 128, lUp: 30, turn: 40 }]], t))); face(O, t, [[0, 'scold'], [d * 0.5, 'stern']]);
      Vn.pose(ps(idle(t), { lFwd: k ? 30 : 110, lUp: -20, rFwd: 30, turn: k ? 0 : hn([[0, -30], [d * 0.3, 40]], t), nod: k ? hn([[0, 10], [d * 0.7, 10], [d, -26]], t) : -8, bob: k ? -hop(t, d * 0.68, d * 0.8, 0.08) : 0 })); face(Vn, t, [[0, 'scared'], [d * 0.6, 'nervous'], [d * 0.85, 'worried']]); holdCam(cp, Vn);
      if (k === 0) C(cam, q, [-5.6, 3.4, 12.4], [-5.0, 3.2, 11.4], [1, 4.4, 0], [1.4, 5.0, 0], 24); else faceCam(cam, q, hd(Vn), -20, { dist: 7.2, lens: 36, side: -0.5, up: -0.1, push: 1.0 }); }; },
  // 20 — "I looked up at the cake, and I really tried."
  //   Blocking: (a) from the ground behind Vince's heels: he is a small figure at the foot of a cake as tall as a tower, head tipped right back. (b) his face from the cake's side: he squares his shoulders, breathes in, opens his mouth…
  //   Camera: (a) very low, lens 18 (scale shot); (b) high 3/4 looking down at his upturned face, lens 34.
  (S, cam) => { const E = G(S); const Vn = vince(S, 'worried', [CAKE[0] - 4, 0, CAKE[1] + 12.5], 196); const cp = cam35(S); const ck = cake35(S); E.key(CAKE[0] - 2, 6, CAKE[1] + 9, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); bigCake(ck, 4, 6.4); Vn.pose(ps(idle(t), { nod: -34, rFwd: 30, bob: k ? hop(t, d * 0.6, d * 0.9, 0.12) : 0, lean: k ? -4 : -6, rUp: k ? sm(t, d * 0.6, d * 0.8) * 16 : 0, lUp: k ? sm(t, d * 0.6, d * 0.8) * 16 : 0 })); face(Vn, t, [[0, 'worried'], [d * 0.55, 'thinking'], [d * 0.8, 'determined']]); holdCam(cp, Vn); cp.g.rotation.y = Math.PI;
      if (k === 0) C(cam, q, [CAKE[0] - 6.4, 0.9, CAKE[1] + 20.5], [CAKE[0] - 6.0, 0.8, CAKE[1] + 19.6], [CAKE[0] - 2, 9, CAKE[1]], [CAKE[0] - 2, 10.5, CAKE[1]], 18); else C(cam, q, [CAKE[0] - 5.4, 9.2, CAKE[1] + 6.6], [CAKE[0] - 5.0, 8.4, CAKE[1] + 7.2], [CAKE[0] - 4, 4.5, CAKE[1] + 12.5], [CAKE[0] - 4, 4.5, CAKE[1] + 12.5], 34); }; },
  // 21 — "You're… almost too delicious?"
  //   Blocking: front close-up of Vince (lit by the sun, the guests behind him): he starts stern, wavers on "almost", and it comes out as a compliment with a helpless shrug; then a wince as he hears it.
  //   Camera: reverse close-up, lens 36, slow push.
  (S, cam) => { const E = G(S); const Vn = vince(S, 'determined', [CAKE[0] - 4, 0, CAKE[1] + 12.5], 192); const cp = cam35(S); const Gs = guests(S, 50, 6, { z0: 4, z1: 14 });
    return (t, d) => { E.update(t); Vn.pose(ps(idle(t), talk(t), { nod: -14, rFwd: 30, rUp: hn([[0, 0], [d * 0.55, 0], [d * 0.75, 34]], t), lUp: hn([[0, 0], [d * 0.55, 0], [d * 0.75, 34]], t), tilt: hn([[0, 0], [d * 0.5, 0], [d * 0.7, 10]], t) })); face(Vn, t, [[0, 'determined'], [d * 0.3, 'nervous'], [d * 0.62, 'fakesmile'], [d * 0.92, 'wince']]); holdCam(cp, Vn); cp.g.rotation.y = Math.PI;
      Gs.update(t, { to: CAKE, fn: still }); faceCam(cam, t / d, hd(Vn), 192, { dist: 7.6, lens: 36, side: -0.6, up: 0.5, push: 1.1, look: 0 }); }; },
  // 22 — "Four floors."
  //   Blocking: Granny Olive in the foreground, facing us; behind her the cake lurches up one more storey with a thud (overshoot). She doesn't turn round — just closes her eyes and drops her face into her hand.
  //   Camera: low medium on Olive with the cake filling the sky behind, lens 24, shake on the thud.
  (S, cam) => { const E = G(S); const O = olive(S, 'unimpressed', [CAKE[0] - 6, 0, CAKE[1] + 16], 6); const ck = cake35(S); E.key(CAKE[0] - 5, 4.5, CAKE[1] + 21, 1.2);
    return (t0, d) => { E.update(t0); const t = t0 / d * 0.95; const ky = hn([[0, 6.4], [0.12, 6.4], [0.45, 9.0], [0.7, 8.5]], t); bigCake(ck, 4, ky); O.pose(ps(idle(t, 1, 4), { rFwd: hn([[0, 0], [0.5, 0], [0.85, 124]], t), rUp: -24, nod: hn([[0, 0], [0.5, 0], [0.85, 18]], t), bob: -hop(t, 0.42, 0.6, 0.1) })); face(O, t, [[0, 'unimpressed'], [0.5, 'eyeroll'], [0.85, 'exhausted']]); shake(cam, t, 0.42, 0.7);
      C(cam, t / d, [CAKE[0] - 7.4, 2.2, CAKE[1] + 24.4], [CAKE[0] - 7.2, 2.1, CAKE[1] + 23.6], [CAKE[0] - 5, 5.6, CAKE[1] + 10], [CAKE[0] - 5, 6.2, CAKE[1] + 10], 24); }; },
  // 23 — "Then somebody handed me their baby."
  //   Blocking: a mum (orange hoodie) bustles in from the left and plonks her baby into Vince's arms (anticipate + hit — he sags under it), already walking off and waving thanks. Vince: stunned, arms full. The baby looks up at him.
  //   Camera: two-shot from the front, lens 26.
  (S, cam) => { const E = G(S); allow(S, ['baby', '*'], ['mum', 'vince']); const Vn = vince(S, 'worried', [2, 0, 2], -10), Mu = mum(S, 'cheerful', [-6, 0, 2.4], 80), Bb = baby(S, 'classic', [0, 0, 0], 0); E.key(0, 5, 10, 1.2);
    return (t, d) => { E.update(t); const g = d * 0.42, u = sm(t, 0, g), o = sm(t, g + 0.15, d); Mu.root.position.x = lerp(-6.4, -1.9, u) - o * 5; Mu.root.rotation.y = (o > 0.05 ? lerp(80, -90, sm(t, g + 0.15, g + 0.4)) : 80) * D; Mu.pose(ps(u < 0.99 || o > 0.02 ? walk(t, 1.5, 30) : idle(t), o > 0.05 ? { lUp: 150 + Math.sin(t * 9) * 14, turn: -50 } : { rFwd: 70, lFwd: 70 }));
      const got = t > g; Vn.pose(ps(idle(t), got ? hit([[g, { rFwd: 30, lFwd: 30 }], [g + 0.2, { rFwd: 66, lFwd: 66, lean: 5, bob: -0.14 }], [g + 0.45, { rFwd: 60, lFwd: 60, bob: 0 }]], t) : { rFwd: hn([[0, 10], [g - 0.3, 10], [g, 40]], t), lFwd: hn([[0, 10], [g - 0.3, 10], [g, 40]], t) }, { nod: got ? 14 : 0, turn: got ? 0 : 24 })); face(Vn, t, [[0, 'worried'], [g, 'stunned']]);
      const h = got ? mid(Vn) : mid(Mu); Bb.root.position.set(h[0], h[1] - 0.9, h[2] + 0.35); Bb.root.rotation.y = got ? -0.2 : 1.2; Bb.pose({ rUp: 40 + Math.sin(t * 5) * 14, lUp: 40 + Math.cos(t * 4) * 14, rLeg: 40, lLeg: 40, nod: got ? -24 : 0, turn: got ? 20 : 0 });
      C(cam, t / d, [-1.8, 4.3, 18.6], [-1.0, 4.1, 16.6], [-1.6, 3.7, 2], [-0.6, 3.7, 2], 24); }; },
  // 24 — "Don't say it, Vince. Do not say it."
  //   Blocking: tight on Vince holding the baby: he presses his lips shut, looks away, looks back down — the baby gazes up with enormous eyes and reaches for his bow tie. He trembles with the effort.
  //   Camera: slow push-in close-up, baby in the bottom of the frame, lens 36.
  (S, cam) => { const E = G(S); allow(S, ['baby', '*']); const Vn = vince(S, 'nervous', [2, 0, 2], -6), Bb = baby(S, 'puppyeyes', [0, 0, 0], 0); E.key(1, 4.6, 8, 1.2);
    return (t, d) => { E.update(t); const tr = Math.sin(t * 38) * 0.012 * sm(t, d * 0.4, d); Vn.pose(ps(idle(t), { rFwd: 60, lFwd: 60, nod: hn([[0, 14], [d * 0.25, -6], [d * 0.5, -6], [d * 0.68, 16]], t), turn: hn([[0, 0], [d * 0.25, 44], [d * 0.5, 44], [d * 0.68, 0]], t), bob: tr })); face(Vn, t, [[0, 'nervous'], [d * 0.25, 'wince'], [d * 0.68, 'worried'], [d * 0.88, 'nervous']]);
      const h = mid(Vn); Bb.root.position.set(h[0], h[1] - 0.9, h[2] + 0.35); Bb.root.rotation.y = -0.2; Bb.pose({ rUp: 60 + Math.sin(t * 4) * 20, lUp: 130 + Math.sin(t * 3) * 10, rLeg: 40, lLeg: 40, nod: -26, turn: 20 });
      faceCam(cam, t / d, hd(Vn), -6, { dist: 7.4, lens: 36, side: 0.5, up: -0.4, push: 1.6, look: -0.75 }); }; },
  // 25 — "What a cute baby!"
  //   Blocking: same framing, wider: it bursts out of him (beam, bounce) — and within half a second his face drops to terror as the baby in his arms starts to swell, his arms forced apart.
  //   Camera: medium, a small snap back as the baby grows, lens 30.
  (S, cam) => { const E = G(S); allow(S, ['baby', '*']); const Vn = vince(S, 'beam', [2, 0, 2], -6), Bb = baby(S, 'gleeful', [0, 0, 0], 0); const Gs = guests(S, 40, 6, { z0: -6, z1: 0 }); E.key(1, 4.6, 9, 1.2);
    return (t, d) => { E.update(t); const g = d * 0.6, k = hn([[0, 0.4], [g, 0.4], [d, 1.15]], t, x => x * x); Vn.pose(ps(idle(t), t < g ? talk(t, 1.3) : {}, { rFwd: 60 + (k - 0.4) * 30, lFwd: 60 + (k - 0.4) * 30, rUp: (k - 0.4) * 60, lUp: (k - 0.4) * 60, nod: 10, bob: hop(t, 0.1, 0.4, 0.2), lean: -(k - 0.4) * 14 })); face(Vn, t, [[0, 'beam'], [g - 0.1, 'blank'], [g + 0.15, 'terror']]);
      const h = mid(Vn); Bb.root.scale.setScalar(k); Bb.root.position.set(1.8, Math.max(0, h[1] - 0.9 - (k - 0.4) * 3.6), h[2] + 0.35 + (k - 0.4) * 1.6); Bb.root.rotation.y = -0.2; Bb.pose({ rUp: 80 + Math.sin(t * 6) * 20, lUp: 80 + Math.cos(t * 5) * 20, rLeg: 40, lLeg: 40, nod: -20 });
      Gs.update(t, { to: [2, 2], fn: still }); C(cam, t / d, [2.8, 4.2, 11], [3.2, 4.2, lerp(10.2, 12.4, sm(t, g, d))], [1.8, 3.9, 2], [1.8, 3.9, 2], 30); }; },
  // 26 — "The baby stood up, taller than the church."
  //   Blocking: scale shot. The baby rises behind the wedding arch (overshoot), wobbles onto his feet next to the chapel — his head clears the spire; his shadow slides across the green and over Vince (foreground, back to us, tiny) and the guests, who tilt their heads back together.
  //   Camera: very low behind Vince, tilting up, lens 18.
  (S, cam) => { const E = G(S); allow(S, ['baby', '*']); const Bb = baby(S, 'gleeful', [BABYP[0], 0, BABYP[1]], 8, 1.2); const Vn = vince(S, 'terror', [5.8, 0, 11], 188); const Gs = guests(S, 64, 3);
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(26, 60), new THREE.MeshBasicMaterial({ color: 0x1a2038, transparent: true, opacity: 0.0, depthWrite: false })); sh.rotation.x = -Math.PI / 2; S.add(sh);
    return (t, d) => { E.update(t); const k = hn([[0, 1.2], [0.1, 1.2], [0.95, 5.9], [1.25, 5.6]], t); Bb.root.scale.setScalar(k); Bb.s = k; Bb.pose(ps({ rUp: 50 + Math.sin(t * 3) * 14, lUp: 50 + Math.cos(t * 2.6) * 14, bodyTilt: Math.sin(t * 2.2) * 4, nod: 14, rLeg: Math.sin(t * 2.2) * 6, lLeg: -Math.sin(t * 2.2) * 6 })); face(Bb, t, [[0, 'gleeful'], [1.2, 'classic']]);
      sh.material.opacity = 0.34 * sm(t, 0.2, 0.9); sh.position.set(BABYP[0] + 3, 0.09, BABYP[1] + 6 + k * 5.2); sh.scale.set(k / 5.6, k / 5.6, 1);
      Vn.pose(ps(idle(t), { nod: -10 - 26 * sm(t, 0.2, 0.9), rUp: 30, lUp: 30, lean: -8 * sm(t, 0.2, 0.9) })); Gs.update(t, { to: BABYP, fn: (i, tt, o, ph) => ({ ...o, arms: 0, armL: 0, armR: 0, bob: 0, nod: -34 * sm(tt, 0.3 + ph * 0.06, 1.0 + ph * 0.06), lean: -6 }) }); shake(cam, t, 0.95, 0.5);
      C(cam, t / d, [5.0, 1.3, 19.5], [4.6, 1.1, 18.6], [-1, 5, -10], [-2.4, 5 + 9 * sm(t, 0.1, 1.0), -14], 18); }; },
  // 27 — "He picked up the steeple and shook it like a rattle."
  //   Blocking: the giant baby turns to the chapel, reaches down with his right hand (anticipate), plucks the spire off the tower, lifts it to his ear and shakes it — the bell inside clangs; he squeals.
  //   Camera: wide from the green, lens 22, following the spire up; shake with the rattle.
  (S, cam) => { const E = G(S); allow(S, ['baby', '*']); const Bb = baby(S, 'ooh', [BABYP[0], 0, BABYP[1]], 14, 5.6);
    return (t, d) => { E.update(t); const g = d * 0.3, up = sm(t, g + 0.1, g + 0.6), rat = t > g + 0.6 ? Math.sin((t - g - 0.6) * 15) : 0; Bb.pose(ps(idle(t, 0.5), { rUp: lerp(hn([[0, 20], [g, 60]], t), 152, up) + rat * 12, rFwd: up * 24, lUp: 30, turn: lerp(-46, -20, up), nod: lerp(18, -4, up), bodyTilt: lerp(-7, 0, up) })); face(Bb, t, [[0, 'ooh'], [g + 0.6, 'gleeful'], [d * 0.8, 'haha']]);
      if (t > g) gripSpire(E, Bb, up > 0.9 ? 0.22 : 0.03, t); if (t > g + 0.6) shake(cam, t, g + 0.6, 0.35, d);
      const [k, q] = seg(t, d, [0.58]); if (k === 0) C(cam, q, [6, 2.6, 24], [5.4, 2.4, 22.6], [-14, 13, -18], [-12, 16 + up * 7, -18], 19); else C(cam, q, [1, 2.2, 9], [0.4, 2.0, 8], [-13, 22, -21], [-13, 23.5, -21], 22); }; },
  // 28 — His mum yelled, "You look like a potato!"
  //   Blocking: his mum in the foreground, feet planted, hands cupped round her mouth, bellowing straight up at him (lean back, bounce on "potato"). Behind and far above her: the baby's giant feet and yellow onesie.
  //   Camera: low 3/4 close-up of mum from the front, lens 30, the baby soft behind.
  (S, cam) => { const E = G(S); allow(S, ['baby', '*']); const Bb = baby(S, 'haha', [BABYP[0], 0, BABYP[1]], 14, 5.6), Mu = mum(S, 'scold', [-3, 0, 3], 160); E.key(-4, 4.5, -2, 1.3);
    return (t, d) => { E.update(t); Bb.pose(ps(idle(t, 0.5), { rUp: 152 + Math.sin(t * 15) * 12, rFwd: 24, lUp: 30, turn: -20 })); gripSpire(E, Bb, 0.2, t);
      Mu.pose(ps(idle(t), talk(t, 1.4), { rFwd: 122, lFwd: 122, rUp: 10, lUp: 10, nod: -30, lean: -8, bob: hop(t, d * 0.6, d * 0.8, 0.3) })); face(Mu, t, [[0, 'scold'], [d * 0.55, 'yell']]);
      faceCam(cam, t / d, hd(Mu), 160, { dist: 7.4, lens: 30, side: 1.6, up: -1.0, push: 0.9, look: 0.2 }); }; },
  // 29 — "He shrank a little, and giggled."
  //   Blocking: the baby's face, high above the roofs: surprise, then he drops a storey (squash + settle), blinks, and giggles, shoulders bouncing, the spire still in his fist.
  //   Camera: from the green looking up at his face, long lens 34, tilting down with the shrink.
  (S, cam) => { const E = G(S); allow(S, ['baby', '*']); const Bb = baby(S, 'ooh', [BABYP[0], 0, BABYP[1]], 10, 5.6);
    return (t0, d) => { E.update(t0); const t = t0 / d * 1.6; const k = hn([[0, 5.6], [0.25, 5.6], [0.6, 4.3], [0.85, 4.6]], t); Bb.root.scale.set(k * (1 + hop(t, 0.3, 0.7, 0.06)), k, k); Bb.s = k; const gig = t > 0.9 ? Math.abs(Math.sin(t * 12)) * 0.1 : 0; Bb.pose(ps(idle(t, 0.5), { rUp: 140, rFwd: 24, lUp: 30 + gig * 80, bob: gig, nod: 10 })); face(Bb, t, [[0, 'ooh'], [0.3, 'whoa'], [0.9, 'haha']]); gripSpire(E, Bb, 0.05, t);
      const hy = 4.64 * k; C(cam, t / d, [-1, 9, 14], [-1.4, 9, 12.6], [BABYP[0], hy - 1, BABYP[1]], [BABYP[0], hy - 1, BABYP[1]], 34); }; },
  // 30 — "See?" said Granny Olive. "Easy. Now fix the rest."
  //   Blocking: Olive (left) dusts her hands, smug, then sweeps an arm at everything — the hedge of a bouquet, the cake; Vince (right) nods quickly, clutching his camera to his chest.
  //   Camera: two-shot from the front, lens 26, slow push.
  (S, cam) => { const E = G(S); const Vn = vince(S, 'nervous', [2.4, 0, 2], -24), O = olive(S, 'smug', [-2.4, 0, 2.2], 34); const cp = cam35(S); const ck = cake35(S); E.key(0, 5, 10, 1.2);
    return (t, d) => { E.update(t); bigCake(ck, 4, 8.5); O.pose(ps(idle(t, 1, 4), talk(t), hit([[0, { rFwd: 50, lFwd: 50 }], [d * 0.25, { rUp: 34, lUp: 34 }], [d * 0.55, { lUp: 110, rUp: 20, turn: -30 }]], t), look(lookAt(O, hd(Vn)), 0.5))); face(O, t, [[0, 'smug'], [d * 0.55, 'stern']]);
      Vn.pose(ps(idle(t), { rFwd: 96, lFwd: 90, rUp: -20, lUp: -20, nod: 6 + Math.max(0, Math.sin((t - d * 0.6) * 12)) * 8 * (t > d * 0.6 ? 1 : 0) }, look(lookAt(Vn, hd(O)), 0.5))); face(Vn, t, [[0, 'nervous'], [d * 0.7, 'worried']]); holdCam(cp, Vn);
      const [k, q] = seg(t, d, [0.5]); if (k === 0) two(cam, q, 0, 3.8, 2, { dist: 15.5, lens: 24, push: 1.2 }); else faceCam(cam, q, hd(O), 34, { dist: 7.2, lens: 34, side: -0.8, up: 0, push: 0.8 }); }; },
  // 31 — "But the light was turning gold."
  //   Blocking: golden hour. Hero shot toward the low sun: the green in long shadows, the arch and the crowd rim-lit, the sun's calm face glowing between the cottage roofs; Vince's silhouette in the foreground slowly turns toward it.
  //   Camera: low, wide, slow crane up into the light, lens 20 (backlit silhouettes).
  (S, cam) => { const E = G(S, 'golden'); const Vn = vince(S, 'awe', [3.6, 0, 11], 150); const cp = cam35(S); const Gs = guests(S, 60, 3);
    return (t, d) => { E.update(t); E.sun.face('calm'); const tn = sm(t, 0, d * 0.7); Vn.root.rotation.y = lerp(120, 172, tn) * D; Vn.pose(ps(idle(t), { rFwd: 30, nod: -8 * tn })); holdCam(cp, Vn); Gs.update(t, { to: [0, -7], fn: still });
      C(cam, t / d, [0.4, 1.8, 22], [1.0, 3.0, 20.4], [11, 8, -30], [11.6, 9.5, -30], 20); }; },
  // 32 — "And I'm a photographer. I can't help it."
  //   Blocking: reverse close-up, Vince's face washed in gold: awe, a helpless little head-shake, then the camera drifts up toward his eye as if by itself. Camera: slow push, lens 38.
  (S, cam) => { const E = G(S, 'golden'); const Vn = vince(S, 'awe', [10, 0, 5], 172); const cp = cam35(S); const Gs = townBack(S, 50, 5, { z0: 12, z1: 22 });
    return (t, d) => { E.update(t); Vn.pose(ps(idle(t), { rFwd: hn([[0, 30], [d * 0.45, 30], [d * 0.95, 112]], t, x => x * x * (3 - 2 * x)), rUp: -12, turn: hn([[0, 0], [d * 0.2, 12], [d * 0.34, -12], [d * 0.46, 0]], t), nod: -6 })); face(Vn, t, [[0, 'awe'], [d * 0.2, 'wince'], [d * 0.5, 'starstruck']]); holdCam(cp, Vn); cp.g.rotation.y = Math.PI;
      Gs.update(t, { to: [18, -135], fn: still }); faceCam(cam, t / d, hd(Vn), 172, { dist: 7.6, lens: 38, side: 0.9, up: 0.1, push: 1.5 }); }; },
  // 33 — "Wow. What a beautiful sunset."
  //   Blocking: (a) from behind Vince's shoulder: the sun low over the roofs; he lifts the camera. (b) his face: he says it, dreamy, and the shutter clicks (flash).
  //   Camera: (a) over-the-shoulder toward the sun, lens 30; (b) reverse close-up, lens 36.
  (S, cam) => { const E = G(S, 'golden'); const Vn = vince(S, 'starstruck', [10, 0, 5], 174); const cp = cam35(S); const Gs = townBack(S, 50, 5, { z0: 12, z1: 22 });
    return (t, d) => { const [k, q] = seg(t, d, [0.4]); E.update(t); Vn.pose(ps(idle(t), talk(t), { rFwd: 112, rUp: -12, lFwd: 96, lUp: -18, nod: -6 })); face(Vn, t, [[0, 'starstruck'], [d * 0.5, 'love']]); holdCam(cp, Vn); cp.g.rotation.y = Math.PI; cp.flash(Math.max(0, 1 - Math.abs(t - d * 0.9) * 12));
      Gs.update(t, { to: [18, -135], fn: still }); if (k === 0) C(cam, q, [7.2, 5.4, 12.6], [7.6, 5.5, 11.6], [13, 8.4, -20], [13.4, 8.8, -20], 30); else faceCam(cam, q, hd(Vn), 174, { dist: 7.2, lens: 36, side: -0.8, up: 0.2, push: 0.9 }); }; },
];
