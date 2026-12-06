// Episode 041 (Never Complain in My Town) — lines 34–65: FIXED on the door, the quiet, the mailbox, the hill, the desk, "too quiet", the marching bands, "it works too well", take a number, a normal town, the dog's complaint.
import * as THREE from 'three';
import { POSES, SIT, idle, walk, run, D, camPath as C, seg, hit, track, talk, lookAt, anticipate, pinky, sitOn, Q41, H41, C41, hill41, stairY41, complaints41, house41, sub41, car41, form41, ticket41, dog41, stamp41, band41, tumble41, mic41, board41 } from '../../engine/kit.js';
import { norm, quill, mk, QS, NORM, OLDMAN, NEIGH, ps, ramp, sm, lerp, place, faceCam, hd, hw, allow, hold, hn, lin, sml, shake, rumble, look, face, clamp01, V, far, Q, stamper, burst, puffs } from './common.js';
import { GONE } from './shots_a.js';

const EARS = { rFwd: 150, lFwd: 150, rUp: -24, lUp: -24 };
// a garden chair on Norm's lawn (seat top 1.6) at (x, z), facing ry
function chair(S, x, z, ry = 0) { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry * D; S.add(g); const m = new THREE.MeshStandardMaterial({ color: 0xf4f0e6, roughness: 0.7 }), c = new THREE.MeshStandardMaterial({ color: 0x3a8ab8, roughness: 0.9 }); const b = (w, h, d, px, py, pz, mm = m, rx = 0) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mm); o.position.set(px, py, pz); o.rotation.x = rx; o.castShadow = true; g.add(o); }; b(2.6, 0.25, 2.0, 0, 1.48, 0, c); b(2.6, 2.6, 0.25, 0, 2.7, -1.15, c, -0.2); for (const sx of [-1.2, 1.2]) { b(0.2, 1.4, 0.2, sx, 0.7, 0.8); b(0.2, 1.4, 0.2, sx, 0.7, -0.8); b(0.3, 0.2, 2.2, sx * 1.12, 2.3, 0); } return g; }
// the hall with the clerk on the desk (stamp in hand) and Norm on the carpet
function hall(S, cam, { kf = 'flat', nf = 'grumpy', pj = true, nz = 4 } = {}) { const E = complaints41(S); far(cam, 400); const K = quill(S, kf, C41.clerk, 0); const st = stamper(S, K, 1.2); const A = norm(S, nf, [0, 0, nz], 180, pj); allow(S, ['quill', '*']); return { E, K, st, A }; }
const KH = [0, 15 + 4.64 * QS, -9.7];   // the clerk's head
const kcam = (cam, q, o = {}) => faceCam(cam, q, KH, o.ry ?? 14, { dist: 5.2, lens: 38, side: 0.5, up: 0.15, push: 0.6, look: -0.15, ...o });
// papers fluttering down from the cabinets
function papers(S, n = 22) { const m = new THREE.MeshStandardMaterial({ color: 0xefe6cc, side: THREE.DoubleSide, roughness: 0.9 }); const P = [...Array(n)].map((_, i) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.2), m); o.visible = false; S.add(o); return o; });
  return (t, t0) => P.forEach((o, i) => { const u = t - t0 - (i % 5) * 0.08; o.visible = u > 0; if (!o.visible) return; const sx = i % 2 ? 1 : -1, x0 = sx * (20 - (i * 3.7 % 9)), z0 = -20 + (i * 7.3 % 34); o.position.set(x0 - sx * u * 2 + Math.sin(u * 3 + i) * 1.4, 26 + (i * 1.9 % 12) - u * 7, z0 + Math.cos(u * 2.2 + i) * 1.2); o.rotation.set(u * 2.4 + i, u * 1.7, Math.sin(u * 3 + i)); }); }

export const SHOTS_B = [
  // 34 — One stamp on my door. "Fixed."
  //   Blocking: Norm, on the path, turns back to his own front door. FIXED lands on it in red, slightly crooked. He looks at it; he looks at us.
  //   Camera: over his shoulder to the door, push-in, lens 30.
  (S, cam) => { const E = Q(S, cam, GONE); const A = norm(S, 'stunned', [7.2, 0, -8.6], -40, true); E.key(6, 5, -4, 0.9);
    return (t, d) => { E.update(t); E.stampDoor(hn([[0.28, 0], [0.42, 1.25], [0.55, 1]], t)); A.pose(ps(idle(t), hit([[0, { turn: -50 }], [d * 0.6, { turn: -50, nod: 4 }], [d * 0.8, { turn: 30, nod: 0 }]], t), { rUp: 24, lUp: 24 })); face(A, t, [[0, 'stunned'], [d * 0.45, 'eyebrow'], [d * 0.78, 'unimpressed']]);
      C(cam, t / d, [6.2, 4.4, -2.4], [5.9, 4.5, -3.6], [4.6, 4.0, -13.6], [4.6, 4.1, -13.6], 30); shake(cam, t, 0.34, 0.5, 0.4); }; },
  // 35 — The quiet was perfect. For about an hour.
  //   Blocking: (a) a garden chair on the one square of lawn left in the world; Norm in it, hands behind his head, one small house, nothing else to the horizon. (b) the same chair later: he is slumped, drumming his fingers; a tumbleweed rolls through.
  //   Camera: (a) high and very wide, lens 18; (b) medium, lens 30.
  (S, cam) => { const E = Q(S, cam, GONE); chair(S, 6.2, -5.2, 30); const A = norm(S, 'beam', [6.2, 0, -5.2], 30, true); sitOn(A, 1.6); const tw = tumble41(S); S.userData.dof = false; E.key(9, 5, 0, 0.8); allow(S, ['norm', '*']);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t);
      if (k === 0) { A.pose(ps(SIT, idle(t), { rUp: 128, lUp: 128, nod: -10, lean: -10 }, { rLeg: Math.sin(t * 3) * 6 })); face(A, t, [[0, 'beam']]); tw.visible = false; S.userData.creep = 0; C(cam, q, [34, 13, 34], [38, 16, 38], [4, 3, -8], [4, 3, -8], 18); }
      else { A.pose(ps(SIT, idle(t), { lean: 10, nod: 14, rFwd: 40, lFwd: 40, tilt: 6 }, { rFwd: Math.abs(Math.sin(t * 9)) * 6 }, look(lookAt(A, [tw.position.x, 1, tw.position.z]), 0.6))); face(A, t, [[0, 'flat'], [d * 0.8, 'bored']]); tw.visible = true; const x = lerp(22, -6, q); tw.position.set(x, 1.1 + Math.abs(Math.sin(x * 0.6)) * 0.7, 1.5); tw.rotation.z = x * 0.9; C(cam, q, [10.2, 4.3, 5.0], [9.6, 4.3, 4.0], [6.2, 4.1, -5.2], [6.2, 4.2, -5.2], 30); } }; },
  // 36 — Then I started talking to my mailbox.
  //   Blocking: Norm leans on his mailbox, mid-anecdote, gesturing with both hands, laughing at his own joke; the mailbox's little red flag goes up and down like it is answering.
  //   Camera: two-shot (man + mailbox), slow push, lens 28.
  (S, cam) => { const E = Q(S, cam, GONE); const A = norm(S, 'goofy', [5.6, 0, -0.4], 64, true); E.key(8, 5, 6, 0.9);
    return (t, d) => { E.update(t); E.flag(clamp01(Math.sin(t * 5.5) * 2)); A.pose(ps(idle(t), talk(t, 1.2), { lean: 6, rFwd: 50 + Math.sin(t * 4) * 20, rUp: 20 + Math.sin(t * 3.1) * 16, lFwd: 40 + Math.cos(t * 3.6) * 22, lUp: 10 }, hit([[d * 0.6, {}], [d * 0.75, { lean: -12, nod: -14 }]], t))); face(A, t, [[0, 'goofy'], [d * 0.6, 'haha']]);
      C(cam, t / d, [7.0, 4.3, 10.6], [6.7, 4.3, 9.4], [6.5, 4.0, -0.9], [6.5, 4.0, -0.9], 26); }; },
  // 37 — Only one building was left. The Complaints Office.
  //   Blocking: (a) Norm stops mid-laugh and slowly turns his head. (b) across the empty plain: the hill, the stair, the grey tower with FIXED on its face and a red flag on top, dark against the morning sky.
  //   Camera: (a) close-up, lens 36; (b) long-lens push-in on the tower, lens 44.
  (S, cam) => { const E = Q(S, cam, GONE); const A = norm(S, 'haha', [5.6, 0, -0.4], 20, true); E.key(7, 5, 6, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.4]); E.update(t); A.pose(ps(idle(t), hit([[0.15, {}], [0.7, { turn: 34, nod: -8 }]], t))); face(A, t, [[0, 'haha'], [0.3, 'flat'], [0.8, 'suspicious']]);
      if (k === 0) faceCam(cam, q, hd(A), 20, { dist: 6.4, lens: 36, side: 1.6 }); else { S.userData.dof = false; C(cam, q, [0, 5, 30], [4, 8, 10], [40, 70, -260], [40, 86, -260], 44); } }; },
  // 38 — Of course it was.
  //   Blocking: Norm, flat as a board, the tower rising behind his head. One slow blink of a head-shake.
  //   Camera: low close-up with the tower over his shoulder, lens 34.
  (S, cam) => { const E = Q(S, cam, GONE); const A = norm(S, 'unimpressed', [3.0, 0, 4.0], -6, true); E.key(2, 5, 9, 1.0); S.userData.dofScale = 0.5;
    return (t, d) => { E.update(t); A.pose(ps(idle(t), { turn: Math.sin(t * 3.4) * 9, nod: 4 })); C(cam, t / d, [2.3, 3.0, 10.4], [2.3, 3.1, 9.6], [3.0, 5.3, 4.0], [3.0, 5.4, 4.0], 34); }; },
  // 39 — I ran all the way up the hill.
  //   Blocking: (a) the whole hill: sixty stone steps, a speck in pyjamas pelting up them, the tower going up out of frame. (b) on the stair: Norm sprinting at us, arms pumping, slippers flapping, the bare plain far below.
  //   Camera: (a) low and very wide, lens 20; (b) backing up the stair ahead of him, lens 30.
  (S, cam) => { const E = hill41(S, { time: 'morning', gone: true, sun: [-60, 26, 50] }); far(cam); const A = norm(S, 'determined', [0, 0, 90], 180, true); allow(S, ['norm', '*']);
    return (t, d) => { const [k, q] = seg(t, d, [0.48]); E.update(t); const z = k === 0 ? lerp(96, 80, q) : lerp(52, 41, q); place(A, 0, stairY41(z), z, 180); A.pose(ps(run(t, 1.9, 46), { lean: 8 })); face(A, t, [[0, 'determined'], [d * 0.6, 'furious']]); E.focus(0, z);
      if (k === 0) { S.userData.dof = false; C(cam, q, [46, 3, 150], [42, 4, 144], [0, 44, 30], [0, 50, 30], 20); } else { const y = stairY41(z); E.key(2, y + 6, z - 6, 1.0); C(cam, q, [2.4, y + 7.4, z - 8.6], [2.4, y + 7.4, z - 8.6], [0, y + 4.5, z], [0, y + 4.5, z], 30); } }; },
  // 40 — Inside, a desk as tall as a house. And her.
  //   Blocking: (a) from the carpet behind Norm: the desk goes up like a cliff, the brass COMPLAINTS plate, the light shaft from the round window. (b) on top: Mrs. Quill, three feet tall, looks down over her glasses, one hand on a stamp as big as her head.
  //   Camera: (a) worm's-eye tilt up, lens 18; (b) close-up, lens 38.
  (S, cam) => { const { E, K, st, A } = hall(S, cam, { kf: 'flat', nz: 6 }); E.key(1, 18, -5, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.56]); E.update(t); A.pose(ps(idle(t), { nod: -36, lean: -8, rUp: 22, lUp: 22 })); K.pose(ps(idle(t), st.pose(0.12), { nod: 22, lean: 8 })); st.upd(); face(K, t, [[0, 'flat'], [d * 0.8, 'eyebrow']]);
      if (k === 0) { S.userData.dof = false; C(cam, q, [3.4, 0.9, 15.5], [3.0, 1.1, 14.2], [0, 7, -8], [0, 13.5, -8], 18); } else kcam(cam, q, { up: -0.5 }); }; },
  // 41 — "I want my town back," I said.
  //   Blocking: from the desk top looking down: Norm, small on the red carpet in his pyjamas, both arms out, shouting up.
  //   Camera: high angle over the desk edge, push-in, lens 30.
  (S, cam) => { const { E, K, st, A } = hall(S, cam, { nf: 'furious' }); K.root.visible = false; st.st.visible = false; E.key(1, 7, 0, 1.1);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), talk(t, 1.2), { nod: -32, lean: -6 }, hit([[0, { rUp: 20, lUp: 20 }], [0.3, { rUp: 86, lUp: 86 }], [0.9, { rUp: 70, lUp: 74 }]], t))); face(A, t, [[0, 'furious'], [d * 0.7, 'scold']]);
      C(cam, t / d, [2.6, 15.6, -6.4], [2.2, 14.6, -5.6], [0, 3.6, 4], [0, 3.8, 4], 30); }; },
  // 42 — "That is a request. This is Complaints."
  //   Blocking: Mrs. Quill, unmoved; on "request" one small finger goes up, on "Complaints" it comes down on the little brass sign in front of her.
  //   Camera: close 3/4, slow push, lens 38; then the REQUESTS: NO. plate on the desk front.
  (S, cam) => { const { E, K, st, A } = hall(S, cam); E.key(1, 18, -5, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.72]); E.update(t); K.pose(ps(idle(t), talk(t), st.pose(0.1), { nod: 18, lean: 6 }, hit([[0.1, {}], [0.4, { lUp: 60, lFwd: 60 }], [1.0, { lUp: 50, lFwd: 60 }], [1.25, { lUp: 0, lFwd: 70, nod: 8 }]], t))); st.upd(); face(K, t, [[0, 'flat'], [d * 0.5, 'stern']]); A.pose(ps(idle(t), { nod: -32 }));
      if (k === 0) kcam(cam, q, { ry: -16, side: -0.4, up: -0.3 }); else { S.userData.dof = false; C(cam, q, [1.2, 9.8, 12.5], [1.0, 10.0, 10.5], [0, 10.9, -7.9], [0, 10.8, -7.9], 30); } }; },
  // 43 — "Fine! It's too quiet!"
  //   Blocking: Norm stamps one slipper on the marble and yells it at the ceiling, fists at his sides.
  //   Camera: high close-up, a jolt on the stamp, lens 34.
  (S, cam) => { const { E, K, st, A } = hall(S, cam, { nf: 'rage' }); K.root.visible = false; st.st.visible = false; E.key(1, 7, 0, 1.1);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), talk(t, 1.3), { nod: -30 }, anticipate(t, 0.3), hit([[0.1, { rLeg: 50 }], [0.3, { rLeg: 0, bob: -0.1, rUp: 34, lUp: 34 }], [0.6, { bob: 0, rUp: 44, lUp: 44, lean: -8 }]], t))); face(A, t, [[0, 'rage'], [d * 0.6, 'yell']]);
      C(cam, t / d, [1.8, 9.2, -1.8], [1.6, 8.8, -1.4], [0, 4.4, 4], [0, 4.5, 4], 34); shake(cam, t, 0.3, 0.6, 0.4); }; },
  // 44 — She raised her stamp. "Noted."
  //   Blocking: Mrs. Quill heaves the stamp over her head with both hands, hangs there a beat, and brings it down on the form: the lamp jumps, dust leaps off the desk, drawers rattle along both walls.
  //   Camera: low on the desk top, shake on the hit, lens 30.
  (S, cam) => { const { E, K, st, A } = hall(S, cam); A.root.visible = false; const B = burst(S, 14, 0xe8dcc0, 0.14); const fm = form41(S, ['COMPLAINT', 'TOO QUIET']); fm.position.set(1.5, 15.03, -8.9); E.key(2, 18, -5, 1.0);
    return (t, d) => { E.update(t); const T0 = d * 0.52; B.fire([1.4, 15.2, -8.8], T0); B.update(t); const k = hn([[0, 0.1], [0.45, 1.06], [T0 - 0.06, 1], [T0 + 0.05, -0.12], [T0 + 0.3, 0]], t, x => x * x * (3 - 2 * x)); K.pose(ps(idle(t), st.pose(clamp01(k)), anticipate(t, 0.2), { lUp: 110 * clamp01(k), lFwd: 30, lean: k < 0 ? 16 : 0, nod: 12 }, t > T0 + 0.1 ? talk(t) : {})); st.upd(); face(K, t, [[0, 'determined'], [T0 + 0.1, 'stern']]);
      E.shake(Math.max(0, 1 - Math.abs(t - T0 - 0.15) * 3)); E.lamp.intensity = 16 + (t > T0 ? 20 * Math.exp(-(t - T0) * 8) : 0); C(cam, t / d, [2.6, 16.2, -3.2], [2.3, 16.4, -4.0], [-0.5, 17.6, -9.6], [-0.5, 17.5, -9.6], 26); shake(cam, t, T0, 1.2); }; },
  // 45 — By morning, the town was back.
  //   Blocking: crane down over Fuss Lane in the morning sun: every house back on its footprint, trees, lamp posts, the office still on his lawn; Norm in his doorway (dressed again) spreads his arms at it.
  //   Camera: descending wide, lens 20.
  (S, cam) => { const E = Q(S, cam, { office: true, time: 'morning' }); const A = norm(S, 'relieved', [3.4, 0.5, -13.0], 10); E.door(1); S.userData.dof = false; S.userData.creep = 0;
    return (t, d) => { E.update(t); A.pose(ps(idle(t), hit([[0.2, {}], [0.6, { rUp: 80, lUp: 80, nod: -8 }]], t))); face(A, t, [[0, 'relieved'], [d * 0.6, 'beam']]); C(cam, t / d, [24, 15, 30], [19, 8, 22], [2, 5, -10], [2, 4.5, -11], 20); }; },
  // 46 — And every house had its own marching band.
  //   Blocking: (a) wide: a red band wheeling on Norm's lawn, a blue one next door, a green one coming down the road, tubas flashing. (b) Norm in the middle of his, hands clamped over his ears, a tuba bell bobbing behind each shoulder.
  //   Camera: (a) high wide, lens 18; (b) medium push-in, lens 30.
  (S, cam) => { const E = Q(S, cam, { office: true, time: 'morning' }); const A = norm(S, 'wince', [4.4, 0, -6.4], 10); const Bn = []; const mkBand = (cx, cz, col, n, ry) => { for (let i = 0; i < n; i++) { const b = band41(S, { kind: i % 4, col, seed: Bn.length + 2 }); b.userData.c = [cx, cz, i, n, ry]; Bn.push(b); } }; mkBand(4.4, -6.4, 0xc8281e, 6, 0); mkBand(34, -6, 0x2a5ab8, 6, 0); mkBand(-34, -6, 0x3a9a5a, 6, 0); mkBand(0, 7, 0xe8a020, 8, 1); mkBand(68, -6, 0x8a3ab8, 5, 0); E.key(6, 5, 0, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); Bn.forEach(b => { const [cx, cz, i, n, road] = b.userData.c; b.userData.update(t + i * 0.2); if (road) { b.position.set(cx + 20 - t * 4 - (i >> 1) * 4.6, 0, cz + (i % 2 ? 2.2 : -2.2)); b.rotation.y = -Math.PI / 2; } else { const a = t * 0.7 + i / n * 6.283; b.position.set(cx + Math.cos(a) * 5.0, 0, cz + Math.sin(a) * 3.6); b.rotation.y = -a; } });
      A.pose(ps(idle(t), EARS, { nod: 10, lean: 6, bob: Math.abs(Math.sin(t * 7.5)) * 0.05, turn: Math.sin(t * 2.5) * 14 })); face(A, t, [[0, 'wince'], [d * 0.7, 'yell']]);
      if (k === 0) { S.userData.dof = false; C(cam, q, [30, 13, 28], [27, 12, 25], [6, 2, -5], [6, 2, -5], 18); } else C(cam, q, [6.6, 4.2, 5.6], [6.2, 4.3, 4.4], [4.4, 4.2, -6.4], [4.4, 4.3, -6.4], 30); rumble(cam, t, 0.35); }; },
  // 47 — The dog got a microphone.
  //   Blocking: Chester on his hind legs at a microphone stand on the neighbour's lawn, between two speaker stacks, giving a speech with one paw; a drummer keeps time behind him.
  //   Camera: low medium push-in, lens 30.
  (S, cam) => { const E = Q(S, cam, { office: true, time: 'morning' }); const Dg = dog41(S); place(Dg, 22.5, 0, -3.4, -18); mic41(S, 1.05).position.set(22.0, 0, -1.6); const spk = new THREE.MeshStandardMaterial({ color: 0x1e1e22, roughness: 0.6 }), cone = new THREE.MeshStandardMaterial({ color: 0x4a4a52, roughness: 0.4 }); const cones = []; for (const sx of [-1, 1]) for (let j = 0; j < 2; j++) { const b = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.6, 2.0), spk); b.position.set(22.3 + sx * 4.4, 1.3 + j * 2.6, -5.0); b.castShadow = true; S.add(b); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.1, 18), cone); c.rotation.x = Math.PI / 2; c.position.set(22.3 + sx * 4.4, 1.3 + j * 2.6, -3.96); S.add(c); cones.push(c); } const dr = band41(S, { kind: 1, col: 0x2a5ab8, seed: 9 }); dr.position.set(29, 0, -7); dr.rotation.y = -0.5; E.focus(22, -4); E.key(21, 4, 3, 0.9);
    return (t, d) => { E.update(t); Dg.update(t, { up: 0.95, talk: 1, wave: 0.6 + 0.3 * Math.sin(t * 3), wag: 1, yaw: Math.sin(t * 2.2) * 16, tilt: Math.sin(t * 3.1) * 6 }); cones.forEach((c, i) => c.scale.setScalar(1 + Math.abs(Math.sin(t * 11 + i)) * 0.14)); dr.userData.update(t);
      C(cam, t / d, [19.4, 2.2, 6.4], [19.8, 2.4, 5.2], [22.3, 3.6, -3.4], [22.3, 3.8, -3.4], 30); rumble(cam, t, 0.3); }; },
  // 48 — I climbed the hill again, ears ringing.
  //   Blocking: dusk on the stair. Norm trudges up toward us one step at a time, a finger in each ear, the town and the low sun behind and far below him, a long shadow up the steps.
  //   Camera: looking down the stair at him into the sunset, backing up, lens 28.
  (S, cam) => { const E = hill41(S, { time: 'golden', sun: [26, 12, 80] }); far(cam); const A = norm(S, 'exhausted', [0, 0, 60], 180); allow(S, ['norm', '*']); S.userData.dofScale = 0.5;
    return (t, d) => { E.update(t); const z = lerp(60.4, 56.6, t / d); const y = stairY41(z); place(A, 0, y, z, 180); A.pose(ps(walk(t, 0.75, 22), EARS, { lean: 14, nod: 8 })); face(A, t, [[0, 'exhausted'], [d * 0.6, 'grumpy']]); E.focus(0, z); E.key(-2, y + 6, z - 6, 1.5);
      C(cam, t / d, [-2.6, y + 6.0, z - 9.6], [-2.4, y + 6.2, z - 9.0], [0, y + 4.3, z], [0, y + 4.3, z], 28); }; },
  // 49 — Then I saw it. They fix everything. Way too much.
  //   Blocking: (a) Norm at the foot of the desk, eyes sliding to the wall of stamped forms. (b) along the forms: POTHOLE — FIXED. COLD TEA — FIXED. BARKING DOG — FIXED. (c) his face: the thought arrives; thinking → the slow, sly grin.
  //   Camera: (a) close 3/4, lens 34; (b) lateral slide, lens 40; (c) push-in, lens 38.
  (S, cam) => { const { E, K, st, A } = hall(S, cam, { nf: 'grumpy', pj: false, nz: -2.6 }); place(A, -1.6, 0, -2.6, 205); E.key(-3, 6, -6, 1.2);
    return (t, d) => { const [k, q] = seg(t, d, [0.3, 0.66]); E.update(t); K.pose(ps(idle(t), st.pose(0.1))); st.upd(); A.pose(ps(idle(t), hit([[0, { turn: -20 }], [0.5, { turn: 30, nod: -6 }], [d * 0.66, { turn: 26, nod: -4 }], [d * 0.8, { turn: 4, nod: 0, tilt: 6 }]], t), k === 2 ? { rFwd: 110 * sm(q, 0.2, 0.5), rUp: -14 } : {})); face(A, t, [[0, 'grumpy'], [0.5, 'suspicious'], [d * 0.66, 'thinking'], [d * 0.84, 'sly']]);
      if (k === 0) C(cam, q, [-3.6, 4.8, -7.2], [-3.4, 4.8, -6.8], [-1.6, 4.5, -2.6], [-1.6, 4.5, -2.6], 30); else if (k === 1) { S.userData.dof = false; C(cam, q, [-7.6, 4.4, -2.6], [-3.6, 6.0, -2.6], [-7.8, 4.2, -7.7], [-3.8, 6.2, -7.7], 40); } else C(cam, q, [-3.2, 4.8, -7.2], [-2.9, 4.7, -6.5], [-1.6, 4.5, -2.6], [-1.6, 4.5, -2.6], 34); }; },
  // 50 — So I filed one more.
  //   Blocking: Norm at the public lectern, tongue-out concentration, writing fast with the pen on its chain; he signs with a flourish.
  //   Camera: medium push-in, lens 32.
  (S, cam) => { const { E, K, st, A } = hall(S, cam, { nf: 'determined', pj: false }); place(A, -6.6, 0, 1.2, 14); K.root.visible = false; st.st.visible = false; const fm = form41(S, ['COMPLAINT', 'FORM 7-B']); fm.position.set(-6.0, 3.3, 3.0); fm.rotation.set(0.35, 20 * D, 0); E.key(-4, 6, 8, 1.2);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), { lean: 16, nod: 22, rFwd: 58 + Math.sin(t * 22) * 5, rUp: -10 + Math.sin(t * 17) * 4, lFwd: 40 }, hit([[d * 0.72, {}], [d * 0.88, { rUp: 40, lean: -8, nod: -14 }]], t))); face(A, t, [[0, 'determined'], [d * 0.75, 'cheese']]);
      C(cam, t / d, [-3.4, 4.6, 9.6], [-3.9, 4.5, 8.4], [-6.4, 3.9, 1.6], [-6.4, 4.0, 1.6], 32); }; },
  // 51 — "I'd like to complain about this office."
  //   Blocking: (a) worm's-eye: Norm holds the form straight up at arm's length toward the top of the desk; her small face appears over the edge. (b) from the desk top: Norm looking up, pleasant as a postcard.
  //   Camera: (a) low wide, lens 20; (b) high close-up, lens 32.
  (S, cam) => { const { E, K, st, A } = hall(S, cam, { nf: 'smug', pj: false, nz: 3 }); const fm = form41(S, ['COMPLAINT', 'FORM 7-B', 'this office'], { stand: true, w: 1.2, h: 1.6 }); E.key(1, 7, 0, 1.1);
    return (t, d) => { const [k, q] = seg(t, d, [0.46]); E.update(t); A.pose(ps(idle(t), talk(t), { nod: -30, rUp: 150 * hn([[0, 0.3], [0.35, 1]], t), lUp: 16 })); const p = pinky(A, 'R'); fm.position.set(p.x, p.y + 0.7, p.z); fm.rotation.y = Math.PI; face(A, t, [[0, 'smug'], [d * 0.6, 'cheerful']]);
      K.pose(ps(idle(t), st.pose(0.1), { nod: 30, lean: 16 })); st.upd(); face(K, t, [[0, 'flat'], [d * 0.5, 'eyebrow']]);
      if (k === 0) { S.userData.dof = false; C(cam, q, [-2.8, 1.2, 12.6], [-2.6, 1.4, 11.6], [0, 8, -6], [0, 9.5, -6], 20); } else C(cam, q, [2.2, 12.2, -3.8], [2.0, 11.4, -3.2], [0, 4.6, 3], [0, 4.7, 3], 32); }; },
  // 52 — "It works too well." [pause]
  //   Blocking: Norm, close, eyebrows up, almost apologetic. A tiny shrug.
  //   Camera: high close-up push-in, lens 38.
  (S, cam) => { const { E, K, st, A } = hall(S, cam, { nf: 'smug', pj: false, nz: 3 }); K.root.visible = false; st.st.visible = false; E.key(1, 7, 0, 1.1);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), talk(t, 0.8), { nod: -28 }, hit([[0.5, {}], [0.8, { rUp: 34, lUp: 34, tilt: 8 }], [1.3, { rUp: 22, lUp: 22, tilt: 4 }]], t))); face(A, t, [[0, 'eyebrow'], [d * 0.6, 'smug']]); C(cam, t / d, [1.5, 8.6, -1.6], [1.2, 8.0, -1.0], [0, 4.5, 3], [0, 4.6, 3], 38); }; },
  // 53 — Her stamp stopped in the air.
  //   Blocking: Mrs. Quill frozen with the stamp over her head, an inch from "Noted"; it trembles. Dust hangs in the light. Her eyes go round behind the glasses.
  //   Camera: slow push-in from below the desk edge, lens 34.
  (S, cam) => { const { E, K, st, A } = hall(S, cam, { pj: false }); A.root.visible = false; E.key(2, 18, -5, 1.0);
    return (t, d) => { E.update(t); const k = hn([[0, 0.3], [0.4, 1.05], [0.55, 1]], t); K.pose(ps(idle(t, 0.3), st.pose(k), { lUp: 110 * clamp01(k), lFwd: 30, rUp: Math.sin(t * 38) * 1.6 * sm(t, 0.5, 0.8), nod: 6 })); st.upd(); face(K, t, [[0, 'stern'], [0.5, 'stunned'], [d * 0.8, 'bugeyes']]);
      C(cam, t / d, [2.6, 15.4, -3.0], [2.0, 15.9, -4.2], [-0.4, 18.2, -9.6], [-0.4, 18.3, -9.6], 30); }; },
  // 54 — "Nobody has ever complained about us."
  //   Blocking: the stamp comes down slowly to her side. She takes her glasses' worth of a breath. Small, shaken voice.
  //   Camera: close-up, lens 40.
  (S, cam) => { const { E, K, st, A } = hall(S, cam, { pj: false }); A.root.visible = false; E.key(1, 18, -5, 1.0);
    return (t, d) => { E.update(t); K.pose(ps(idle(t), talk(t, 0.8), st.pose(1 - sm(t, 0, 0.7)), { nod: 10, tilt: Math.sin(t * 1.3) * 4, lUp: 40 * sm(t, 0.6, 1.0), lFwd: 70 * sm(t, 0.6, 1.0) })); st.upd(); face(K, t, [[0, 'appalled'], [d * 0.5, 'worried']]); kcam(cam, t / d, { lens: 40, ry: 10 }); }; },
  // 55 — She read the form twice. Then she stamped it.
  //   Blocking: (a) she holds the form at arm's length: down the page, back to the top, down again. Lips moving. (b) the stamp: the whole hall jumps — drawers shoot out along both walls, lamps swing, paper snows from the ceiling, Norm ducks.
  //   Camera: (a) medium on the desk top, lens 32; (b) worm's-eye wide with a big shake, lens 18.
  (S, cam) => { const { E, K, st, A } = hall(S, cam, { nf: 'eager', pj: false, nz: 5 }); const fm = form41(S, ['COMPLAINT', 'FORM 7-B', 'this office', 'works too well'], { stand: true, w: 0.8, h: 1.1 }); const Pp = papers(S); E.key(2, 18, -5, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.6]); E.update(t); const T0 = d * 0.6 + 0.12; const rd = t < T0 - 0.2;
      K.pose(ps(idle(t), rd ? { lFwd: 52, lUp: -4, nod: sml([[0, 4], [0.45, 22], [0.6, 4], [1.0, 22], [1.2, 10]], t) } : { lUp: 100 * (1 - sm(t, T0 - 0.2, T0)), lFwd: 30 }, st.pose(rd ? 0.1 : hn([[T0 - 0.2, 0.1], [T0 - 0.08, 1], [T0 + 0.04, -0.1], [T0 + 0.3, 0]], t, x => x)))); st.upd(); const p = pinky(K, 'L'); if (rd) { fm.position.set(p.x, p.y + 0.15, p.z + 0.1); fm.rotation.set(-0.5, 0, 0); fm.scale.setScalar(1); } else { fm.position.set(1.5, 15.03, -8.9); fm.rotation.set(-Math.PI / 2, 0, 0); } face(K, t, [[0, 'suspicious'], [0.6, 'worried'], [T0 - 0.2, 'determined']]);
      E.shake(t > T0 ? Math.max(0, 1 - (t - T0) * 1.2) * 1.6 : 0); Pp(t, T0); A.pose(ps(idle(t), { nod: -30 }, hit([[T0, {}], [T0 + 0.2, { nod: 20, lean: 20, rFwd: 120, lFwd: 120, bob: -0.3 }]], t))); face(A, t, [[0, 'eager'], [T0, 'terror']]);
      if (k === 0) C(cam, q, [3.2, 16.6, -4.6], [2.8, 16.7, -5.2], [0.2, 17.5, -9.6], [0.2, 17.5, -9.6], 32); else { S.userData.dof = false; C(cam, q, [-6, 1.4, 16], [-6.4, 1.6, 17.4], [0, 13, -8], [0, 15, -8], 18); shake(cam, t, T0, 2.2, 1.0); } }; },
  // 56 — A little machine popped out of the wall. "Take a number."
  //   Blocking: a hatch in the desk front bangs open and a red ticket machine slides out at chest height, light blinking; Norm jumps, peers, and takes the ticket it sticks out at him.
  //   Camera: medium over the machine onto Norm, push-in, lens 30.
  (S, cam) => { const { E, K, st, A } = hall(S, cam, { nf: 'confused', pj: false }); K.root.visible = false; st.st.visible = false; place(A, 3.0, 0, -3.2, 122); const tk = ticket41(S, '4,000,006', 0.7); E.key(7, 6, -4, 1.2);
    return (t, d) => { E.update(t); E.machine(hn([[0.15, 0], [0.4, 1]], t)); A.pose(ps(idle(t), hit([[0.15, {}], [0.36, { bob: 0.4, lean: -12, rUp: 50, lUp: 50 }], [0.8, { bob: 0, lean: 8, rUp: 20, lUp: 20, nod: 12 }], [d * 0.6, { lean: 10, rFwd: 70, nod: 14 }], [d * 0.8, { lean: 0, rFwd: 96, nod: 8 }]], t))); face(A, t, [[0, 'confused'], [0.2, 'gasp'], [0.9, 'suspicious'], [d * 0.8, 'eyebrow']]);
      const got = t > d * 0.62; tk.visible = got; if (got) { hold(tk, A, 'R', [0, 0.3, 0.1]); tk.rotation.y = 111 * D; } C(cam, t / d, [9.9, 4.6, -2.4], [9.4, 4.5, -2.7], [4.2, 3.8, -5.0], [4.2, 3.9, -5.0], 20); shake(cam, t, 0.2, 0.4, 0.3); }; },
  // 57 — My number was four million and six.
  //   Blocking: (a) the ticket in his fingers: YOUR NUMBER 4,000,006. (b) tilt up to the board that has just lit over the desk: NOW SERVING 3.
  //   Camera: (a) macro, lens 46; (b) low tilt, lens 34.
  (S, cam) => { const { E, K, st, A } = hall(S, cam, { nf: 'stunned', pj: false }); place(A, 2.2, 0, -3.6, 20); const tk = ticket41(S, '4,000,006', 1.0); E.serving('3'); E.machine(1); E.key(3, 6, 2, 1.2); S.userData.dof = false;
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.update(t); K.pose(ps(idle(t), st.pose(0.1))); st.upd(); A.pose(ps(idle(t), { rFwd: 100, rUp: -16, nod: 12 }, hit([[d * 0.55, {}], [d * 0.7, { nod: -34 }]], t))); face(A, t, [[0, 'stunned'], [d * 0.6, 'appalled']]); const p = pinky(A, 'R'); tk.position.set(p.x, p.y + 0.45, p.z + 0.1); tk.rotation.y = 20 * D;
      if (k === 0) C(cam, q, [p.x + 2.6, p.y + 0.7, p.z + 6.8], [p.x + 2.2, p.y + 0.65, p.z + 5.8], [p.x, p.y + 0.45, p.z], [p.x, p.y + 0.45, p.z], 46); else C(cam, q, [8.4, 5, 8.6], [8.8, 5.4, 7.4], [12.2, 20.5, -7.1], [12.4, 21.8, -7.1], 34); }; },
  // 58 — "Your complaint will be fixed in nine hundred years."
  //   Blocking: Mrs. Quill sitting on the edge of her desk for the first time in her life, legs swinging, a cup of tea in one hand, the stamp lying on its side next to her. She has never looked so relaxed.
  //   Camera: close 3/4 push-in, lens 36.
  (S, cam) => { const { E, K, st, A } = hall(S, cam, { kf: 'chill', pj: false }); A.root.visible = false; st.st.position.set(2.6, 15.3, -9.4); st.st.rotation.z = Math.PI / 2; place(K, 0, 15 - 1.5 * QS, -8.75, 8); const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.2, 0.4, 12), new THREE.MeshStandardMaterial({ color: 0xf4f0e6, roughness: 0.4 })); S.add(cup); E.serving('3'); E.key(2, 17.5, -4.5, 1.0); allow(S, ['quill', '*']);
    return (t, d) => { E.update(t); K.pose(ps(SIT, idle(t), talk(t), { rLeg: 90 + Math.sin(t * 4) * 16, lLeg: 90 - Math.sin(t * 4) * 16, lean: -8, rFwd: 70 + 30 * sm(t, d * 0.7, d * 0.9), rUp: -14, tilt: 6 })); hold(cup, K, 'R', [0, 0.1, 0.1]); face(K, t, [[0, 'chill'], [d * 0.6, 'smug'], [d * 0.85, 'happy']]);
      faceCam(cam, t / d, [0, 15 - 1.5 * QS + 4.64 * QS, -8.75], 8, { dist: 5.4, lens: 36, side: 0.9, up: 0.1, push: 0.7, look: -0.3 }); }; },
  // 59 — Now this town is like every other town.
  //   Blocking: golden hour on Fuss Lane, the office gone from the lawn: a neighbour waters her flowers, another walks past with a wave, Chester trots across the road, Norm strolls down his path with his hands in his pockets.
  //   Camera: wide crane toward the low sun, lens 20.
  (S, cam) => { const E = Q(S, cam, { time: 'golden', sun: [-60, 13, 10] }); const A = norm(S, 'chill', [3.4, 0, -8], 0); const N1 = mk(S, NEIGH[0], 'n1', 'happy', [22, 0, -11], -20), N2 = mk(S, NEIGH[2], 'n2', 'cheerful', [-14, 0, 0.5], 90); const Dg = dog41(S); S.userData.dof = false; S.userData.creep = 0;
    return (t, d) => { E.update(t); place(A, 3.4, 0, -8 + t * 2.4, 0); A.pose(ps(walk(t, 0.6, 20), { rUp: -6, lUp: -6, rFwd: 12, lFwd: 12 })); N1.pose(ps(idle(t), { rFwd: 60, nod: 14 })); place(N2, -14 + t * 3.4, 0, 0.5, 90); N2.pose(ps(walk(t, 0.85, 24), hit([[0.6, {}], [0.9, { lUp: 140, turn: -40 }]], t))); place(Dg, 24 - t * 5, 0, 6 + t * 0.6, -84); Dg.update(t, { walk: 1, wag: 1 });
      C(cam, t / d, [26, 9, 20], [22, 6.5, 17], [-4, 4, -6], [-6, 4, -7], 20); }; },
  // 60 — The pothole is back. So is the street.
  //   Blocking: the old man back at his kerb, wagging a finger at his pothole — and a little red car drives straight through it, bounces, and drives on. He throws up his arms, delighted.
  //   Camera: low over the pothole, lens 24.
  (S, cam) => { const E = Q(S, cam, { time: 'golden', street: 'pothole', sun: [-50, 15, 26] }); const O = mk(S, OLDMAN, 'oldman', 'scold', [10.2, 0, 3.4], 62); const car = car41(S, { col: 0xc8362a }); car.g.scale.setScalar(0.9); E.key(13, 5, 10, 0.9);
    return (t, d) => { E.update(t); const x = lerp(-22, 44, t / d); const hop = Math.max(0, 1 - Math.abs(x - 14) / 3.5); car.g.position.set(x, hop * 0.9, 6.2); car.g.rotation.z = (x < 14 ? -1 : 1) * hop * 0.12; car.spin(x);
      O.pose(ps(idle(t), talk(t), hit([[0, { rFwd: 60, lean: 8 }], [d * 0.5, { rFwd: 64, lean: 8 }], [d * 0.62, { rUp: 140, lUp: 140, lean: -8, bob: 0.25 }], [d * 0.85, { rUp: 120, lUp: 124, bob: 0 }]], t), { rFwd: t < d * 0.5 ? Math.sin(t * 14) * 5 : 0 })); face(O, t, [[0, 'scold'], [d * 0.6, 'haha']]);
      C(cam, t / d, [19.6, 1.5, 13.6], [18.6, 1.9, 12.6], [12.2, 3.2, 4.4], [12.0, 3.5, 4.2], 24); shake(cam, t, d * 0.54, 0.4, 0.3); }; },
  // 61 — My office is far away. My sandwich is small.
  //   Blocking: (a) the bare rectangle on Norm's lawn where nine storeys stood, a little flag in it; Norm salutes it, lunchbox in hand, and heads for the bus. (b) the bench at Sal's: the tiny sandwich, and this time he toasts us with it and eats it in one bite.
  //   Camera: (a) medium wide, lens 24; (b) close 3/4, lens 36.
  (S, cam) => { const E = Q(S, cam, { time: 'golden', sun: [-50, 15, 26] }); const A = norm(S, 'happy', [-8.4, 0, 1.6], -24); const patch = new THREE.Mesh(new THREE.PlaneGeometry(14, 11), new THREE.MeshStandardMaterial({ color: 0x7a6248, roughness: 1 })); patch.rotation.x = -Math.PI / 2; patch.position.set(-17, 0.04, -7.5); patch.receiveShadow = true; S.add(patch); const sg = new THREE.Group(); S.add(sg); sg.position.set(-15, 0, -4); board41(sg, ['OFFICE', 'WAS HERE'], [3, 1.6], [0, 2.6, 0], 12, { bg: '#fff6dc', fg: '#2a2a30', frame: '#c8201a' }); const post = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.2, 0.2), new THREE.MeshStandardMaterial({ color: 0x7a5232 })); post.position.set(0, 1.1, -0.1); sg.add(post);
    const sb = new THREE.Group(); S.add(sb); sub41(sb, 16).scale.setScalar(0.045); E.key(-7, 5, 5, 0.9); allow(S, ['norm', '*']);
    return (t, d) => { const [k, q] = seg(t, d, [0.48]); E.update(t);
      if (k === 0) { A.pose(ps(idle(t), hit([[0.1, {}], [0.4, { rUp: 60, rFwd: 110 }], [0.9, { rUp: 20, rFwd: 0 }]], t), { turn: -20 })); face(A, t, [[0, 'happy'], [0.5, 'chill']]); sb.visible = false; C(cam, q, [-6.6, 4.6, 12.4], [-7.0, 4.6, 11.2], [-12.4, 3.4, -3.4], [-12.6, 3.4, -3.4], 24); }
      else { if (!A.sat) { place(A, 64, 0, -4.8, 10); sitOn(A, 1.6); A.sat = 1; E.focus(64, -5); E.key(65.5, 5, 1, 0.9); } const u = q; const bite = sm(u, 0.55, 0.75); A.pose(ps(SIT, idle(t), { rFwd: 96 + 30 * bite, rUp: -14 - 10 * bite, nod: 4 * bite }, hit([[d * 0.5, {}], [d * 0.62, { rFwd: 16 }]], t))); face(A, t, [[0, 'happy'], [d * 0.5 + 0.5, 'cheerful'], [d * 0.9, 'beam']]); const p = pinky(A, 'R'); sb.visible = bite < 0.9; sb.position.set(p.x, p.y + 0.05, p.z + 0.2); C(cam, q, [66.4, 3.9, 1.8], [66.0, 3.9, 1.0], [64.2, 3.9, -4.4], [64.2, 3.9, -4.4], 36); } }; },
  // 62 — And I have never been happier.
  //   Blocking: Norm in the garden chair on his lawn, hands behind his head, the sun going down behind him and the whole noisy street; he closes his eyes.
  //   Camera: backlit hero push-in toward the sun, lens 32.
  (S, cam) => { const E = Q(S, cam, { time: 'golden', sun: [-60, 12, -8] }); chair(S, 6.2, -5.2, 62); const A = norm(S, 'happy', [6.2, 0, -5.2], 62); sitOn(A, 1.6); E.key(11, 4.6, -1.6, 1.6); allow(S, ['norm', '*']);
    return (t, d) => { E.update(t); A.pose(ps(SIT, idle(t), { rUp: 128, lUp: 128, nod: -8, lean: -10 })); face(A, t, [[0, 'happy'], [d * 0.5, 'beam']]); C(cam, t / d, [14.2, 3.0, -1.4], [13.0, 3.1, -1.9], [6.2, 3.4, -5.2], [6.2, 3.5, -5.2], 32); }; },
  // 63 — The dog still talks, though.
  //   Blocking: two paws and a head come over the picket fence: Chester, mid-sentence. In the chair Norm opens one eye, rolls it — and smiles anyway.
  //   Camera: from Norm's lawn onto the fence, lens 30.
  (S, cam) => { const E = Q(S, cam, { time: 'golden', sun: [-60, 12, -8] }); const Dg = dog41(S); place(Dg, 18.3, 0, -5.4, -58); chair(S, 14.2, -8.2, -25); const A = norm(S, 'beam', [14.2, 0, -8.2], -25); sitOn(A, 1.6); E.key(13, 5, -3, 0.9); allow(S, ['norm', '*']);
    return (t, d) => { E.update(t); Dg.update(t, { up: hn([[0, 0.3], [0.3, 1]], t), talk: t > 0.3 ? 1 : 0, wag: 1, yaw: 6, tilt: Math.sin(t * 2.4) * 8 }); A.pose(ps(SIT, idle(t), { rUp: 128, lUp: 128, lean: -10, turn: 40 * sm(t, 0.4, 0.8) })); face(A, t, [[0, 'beam'], [0.5, 'eyeroll'], [d * 0.75, 'softsmile']]);
      C(cam, t / d, [10.0, 3.6, 0.4], [10.5, 3.6, -0.2], [16.4, 3.7, -6.6], [16.4, 3.8, -6.6], 26); }; },
  // 64 — He is number four million and seven. [pause]
  //   Blocking: the plateau outside the giant door, golden hour: a queue behind the brass posts — the pothole man, a neighbour — and at the end of it Chester, sitting very upright with a ticket in his mouth: 4,000,007.
  //   Camera: along the queue to the dog, push-in on the ticket, lens 30 → 36.
  (S, cam) => { const E = hill41(S, { time: 'golden', sun: [40, 16, 60] }); far(cam); const O = mk(S, OLDMAN, 'oldman', 'grumpy', [-0.6, 40, 11.2], 170), N1 = mk(S, NEIGH[3], 'n1', 'bored', [-0.4, 40, 14.4], 176); const Dg = dog41(S, { s: 1.1 }); place(Dg, 0.2, 40, 18.6, 40); const tk = ticket41(Dg.head, '4,000,007', 0.85); tk.position.set(0, -0.62, 1.5); tk.rotation.x = -0.1; E.focus(0, 14); E.key(4, 44.5, 23, 1.2);
    return (t, d) => { E.update(t); O.pose(ps(idle(t), { rUp: 20, lUp: 20, nod: 4 })); N1.pose(ps(idle(t, 1, 2), { nod: 10 }, hit([[0.8, {}], [1.2, { turn: 60 }]], t))); Dg.update(t, { up: 0.55, wag: 1, yaw: 14, tilt: hn([[d * 0.5, 0], [d * 0.7, 12]], t) });
      const h = Dg.headPos(); C(cam, t / d, [h.x + 6.0, h.y + 0.9, h.z + 8.6], [h.x + 4.0, h.y + 0.4, h.z + 6.2], [h.x - 1.2, h.y + 0.1, h.z - 1.0], [h.x, h.y - 0.3, h.z + 0.4], 30, 34); }; },
  // 65 — He is complaining about me.
  //   Blocking: from the desk top looking down: Chester on his hind legs on the red carpet, one paw pointing straight back over his shoulder — at Norm, three steps behind, who looks at the paw, then up at us. Deadpan.
  //   Camera: high angle, slow push-in on Norm's face, lens 28 → 34.
  (S, cam) => { const { E, K, st, A } = hall(S, cam, { nf: 'eyebrow', pj: false, nz: 9 }); K.root.visible = false; st.st.visible = false; place(A, 2.2, 0, 8.0, 180); const Dg = dog41(S, { s: 1.1 }); place(Dg, -1.0, 0, 3.0, 180); E.serving('4,000,007'); E.key(1, 8, 3, 1.2);
    return (t, d) => { E.update(t); Dg.update(t, { up: 1, talk: 1, wave: 0.75, wag: 1, nod: -30, yaw: Math.sin(t * 2) * 8 }); A.pose(ps(idle(t), hit([[0, { turn: 24, nod: 6 }], [d * 0.45, { turn: 24, nod: 6 }], [d * 0.62, { turn: 0, nod: -30 }]], t), { rUp: 22, lUp: 22 })); face(A, t, [[0, 'eyebrow'], [d * 0.4, 'appalled'], [d * 0.66, 'flat']]);
      C(cam, t / d, [0.4, 14.6, -6.4], [0.6, 13.6, -5.0], [0.3, 2.2, 5.0], [0.5, 2.6, 5.4], 26); }; },
];
