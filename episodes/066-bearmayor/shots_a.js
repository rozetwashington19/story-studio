// Episode 066 — Our Mayor Is a Bear — lines 2–15: the rule, the proof, Clyde, the honey trap.
import * as THREE from 'three';
import { idle, walk, D, camPath as CP, seg, hit, talk, lookAt, anticipate, sitGround, SIT, HUDDLE, POSES, jar66, ribbon66, photo66, label55, T, repeatMat } from '../../engine/kit.js';
import { W, HALL, clyde, bear, peg, sher, gary, towns, mk, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hw, hn, sml, shake, look, face, hand, hold, allow, sparks, puff, FOUR, P66, H66, HONEY66 } from './common.js';

export const C = (cam, p, ...a) => CP(cam, clamp01(p), ...a);
export const eyes = (A, B, k = 0.5) => look(lookAt(A, Array.isArray(B) ? B : hd(B)), k);
export const CLAP = (t, k = 1) => ({ rFwd: 72, lFwd: 72, rUp: -16 - Math.abs(Math.sin(t * 13)) * 16 * k, lUp: -16 - Math.abs(Math.sin(t * 13)) * 16 * k, bob: Math.abs(Math.sin(t * 6.5)) * 0.05 * k });
export const THUMBS = { rFwd: 24, lFwd: 24, rUp: -16, lUp: -16 };
export const sit = (A, y, s = A.s || 1) => { A.root.position.y = y - 1.5 * s; };
const box = (S, w, h, d, pos, mat) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(...pos); m.castShadow = true; m.receiveShadow = true; S.add(m); return m; };
const wood = (c = 0x8a5a2e) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.8 });
// a small camera for Clyde's hand
export const camera = (S) => { const g = new THREE.Group(); const dk = new THREE.MeshStandardMaterial({ color: 0x24242a, roughness: 0.5 }); const b = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.52, 0.4), dk); g.add(b); const l = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.3, 14), new THREE.MeshStandardMaterial({ color: 0x8a9aa8, metalness: 0.8, roughness: 0.2 })); l.rotation.x = Math.PI / 2; l.position.z = 0.32; g.add(l); const f = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.2), new THREE.MeshStandardMaterial({ color: 0xf6f0e0, emissive: 0xffffff, emissiveIntensity: 0 })); f.position.set(0.24, 0.32, 0); g.add(f); g.userData.flash = f; S.add(g); return g; };

export const SHOTS_A = [
  // 2 — In this town, the mayor is a bear.
  //   Blocking: Barnaby in front of the Town Hall steps, sash and tie, already mid-wave on frame 0; two townsfolk in the foreground (backs to us) cheer, a crowd behind them.
  //   Camera: low hero angle from beside the fountain, pushing in; the beehive dome and clouds above him (lens 21).
  (S, cam) => { const E = W(S, cam, { crowd: 16 }); E.focus(0, -12); const B = bear(S, 'bearhappy', [0, 0, -16.5], 8); const A1 = towns(S, 2, 'cheerful', [-3.4, 0, -9.4], 180 - 14), A2 = towns(S, 5, 'cheerful', [13.4, 0, -10.6], 180 + 34);
    E.crowdFn = (i, t, inf) => ({ x: i < 10 ? -9 - (i % 5) * 3.6 - (i > 4 ? 1.6 : 0) : 17.5 + (i % 3) * 3.6, z: -9.5 + (i < 10 ? (i > 4 ? 3.6 : 0) : (i > 12 ? 3.6 : 0)) + Math.sin(i * 5) * 0.6, ry: Math.PI, bob: Math.abs(Math.sin(t * 5 + inf.ph)) * 0.25 });
    return (t, d) => { E.update(t); B.pose(ps(idle(t, 1.2), { rUp: 138 + Math.sin(t * 8) * 16, lUp: 12, lFwd: 10, tilt: Math.sin(t * 4) * 4, bodyTilt: Math.sin(t * 4) * 2 })); face(B, t, [[0, 'bearhappy'], [1.3, 'bear']]);
      A1.pose(ps(idle(t), { rUp: 150 + Math.sin(t * 11) * 12, lUp: 150 + Math.sin(t * 11 + 1) * 12, bob: Math.abs(Math.sin(t * 7)) * 0.2 })); A2.pose(ps(idle(t, 1, 2), CLAP(t)));
      C(cam, t / d, [8.4, 1.5, -1.5], [7.4, 1.7, -3.4], [1.0, 8.6, -17], [0.6, 9.0, -17], 21); }; },
  // 3 — He cuts ribbons with his teeth.
  //   Blocking: a red ribbon between two posts in front of the hall; Barnaby (behind it) leans in and CHOMPS it at 0.85 s, the halves drop; Peg (left) and the Sheriff (right) clap, 0.3 s late.
  //   Camera: medium 3/4 from the right, low, small push (lens 28).
  (S, cam) => { const E = W(S, cam); E.focus(0, -14); const rb = ribbon66(); rb.position.set(0, 0, -13.6); rb.scale.y = 1.6; S.add(rb); const B = bear(S, 'bear', [0, 0, -17.2], 0), P = peg(S, 'cheerful', [-8.6, 0, -11.6], 50), Sh = sher(S, 'stern', [8.6, 0, -11.2], -50); const TB = 0.85; const sp = sparks(S, 0xe8342a, 24);
    return (t, d) => { E.update(t); B.pose(ps(idle(t), anticipate(t, TB - 0.1, 1.5), hit([[0, { lean: 8, nod: 0 }], [TB - 0.3, { lean: -6, nod: -12 }], [TB, { lean: 52, nod: 8 }], [TB + 0.55, { lean: 18, nod: -4 }], [TB + 1.0, { lean: 4, nod: -6 }]], t), { rUp: 10, lUp: 10 })); face(B, t, [[0, 'bear'], [TB - 0.28, 'bearroar'], [TB + 0.08, 'bearflat'], [TB + 0.6, 'bearhappy']]);
      rb.userData.cut(hn([[TB, 0], [TB + 0.5, 1]], t)); sp(t, [0, 4.9, -13.6], TB, 6, 0.5);
      P.pose(ps(idle(t, 1, 1), t > TB + 0.3 ? CLAP(t) : { rFwd: 40, lFwd: 40 }, eyes(P, [0, 5, -14]))); face(P, t, [[0, 'cheerful'], [TB + 0.3, 'beam']]); Sh.pose(ps(idle(t, 1, 2), t > TB + 0.45 ? CLAP(t, 0.7) : THUMBS, eyes(Sh, [0, 5, -14]))); face(Sh, t, [[0, 'stern'], [TB + 0.5, 'happy']]);
      C(cam, t / d, [8.6, 3.0, 2.4], [7.4, 3.3, 0.2], [0, 5.0, -15], [0, 5.2, -15.4], 25); shake(cam, t, TB, 0.4, 0.3); }; },
  // 4 — He signs every law with a paw.
  //   Blocking: the meeting hall; a desk in front of the stage with a LAW sheet. Barnaby (behind it) raises his right paw and slams it down at 0.9 s — a paw print appears; the Sheriff beside the desk nods.
  //   Camera: high angle over the desk, pushing toward the paper, then the print (lens 30).
  (S, cam) => { const E = HALL(S, cam); const B = bear(S, 'bearflat', [0, 0, -6.7], 0), Sh = sher(S, 'stern', [7.4, 0, -4.4], -70); box(S, 7, 0.3, 2.6, [0, 3.5, -4.3], wood(0x7a4a22)); for (const x of [-3.2, 3.2]) box(S, 0.4, 3.4, 2.2, [x, 1.7, -4.3], wood(0x5a3216));
    const paper = label55([['LAW No. 412', 0.7, '#7a1a10'], ['MORE HONEY', 1], ['signed:', 0.5, '#6a5a3a'], [' ', 1.3]], { w: 2.6, h: 2.0, bg: '#f6ecd0', fg: '#2a1c0e', frame: '#8a6a2a', px: 512 }); paper.rotation.x = -Math.PI / 2; paper.position.set(0.3, 3.67, -4.2); S.add(paper);
    const pc = document.createElement('canvas'); pc.width = pc.height = 128; const c = pc.getContext('2d'); c.fillStyle = '#5a2e12'; c.beginPath(); c.ellipse(64, 80, 30, 26, 0, 0, 7); c.fill(); for (const [x, y] of [[30, 44], [52, 28], [78, 28], [100, 44]]) { c.beginPath(); c.ellipse(x, y, 11, 13, 0, 0, 7); c.fill(); } const pt = new THREE.CanvasTexture(pc); pt.colorSpace = THREE.SRGBColorSpace; const paw = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), new THREE.MeshBasicMaterial({ map: pt, transparent: true })); paw.rotation.x = -Math.PI / 2; paw.position.set(0.5, 3.69, -3.75); S.add(paw);
    const TS = 0.9; const du = puff(S, 10, 0xf6ecd0);
    return (t, d) => { E.update(t); E.key(0, 8, 2, 1.4); B.pose(ps(idle(t), anticipate(t, TS - 0.12, 1.5), hit([[0, { rFwd: 60, rUp: 30 }], [TS - 0.32, { rFwd: 150, rUp: 16, lean: -6, nod: -8 }], [TS, { rFwd: 50, rUp: -6, lean: 14, nod: 20 }], [TS + 0.5, { rFwd: 50, rUp: -6, lean: 12, nod: 18 }], [TS + 0.9, { rFwd: 74, rUp: 4, lean: 4, nod: 10 }]], t))); face(B, t, [[0, 'bearflat'], [TS + 0.7, 'bearhappy']]); paw.visible = t > TS + 0.52; du(t, [0.5, 3.8, -3.8], TS, 2, 0.6);
      Sh.pose(ps(idle(t, 1, 3), THUMBS, eyes(Sh, [0, 4, -4.3], 0.7), t > TS + 0.4 ? { nod: Math.sin((t - TS) * 9) * 7 + 6 } : {})); C(cam, t / d, [2.6, 9.6, 3.6], [1.4, 8.4, 1.2], [0.2, 4.4, -5], [0.4, 3.9, -4.4], 30); shake(cam, t, TS, 0.7, 0.35); }; },
  // 5 — And all winter, the whole town waits for him to wake up.
  //   Blocking: (a) the hall in winter: Barnaby asleep in the mayor's chair, head lolling, a HIBERNATING sign on an easel. (b) reverse: the whole town on the benches in scarves, staring at him in silence; one checks his watch, one knits.
  //   Camera: (a) slow push on the sleeping bear (lens 28); (b) a slow lateral drift along the staring faces from the stage (lens 24).
  (S, cam) => { const E = HALL(S, cam); const B = bear(S, 'bearsleep', [0, 0, -10.6], 0, { s: 1.4 }); B.root.position.y = H66.stage + 2.65 - 1.5 * 1.4;
    const sg = label55([['DO NOT WAKE', 0.9, '#c8281e'], ['THE MAYOR', 1], ['DAY 94', 0.8, '#6a5a3a']], { w: 3.4, h: 2.6, bg: '#f6ecd0', fg: '#2a1c0e', frame: '#5a3a1e', px: 512 }); sg.position.set(6.4, H66.stage + 3.4, -8.9); sg.rotation.y = -0.3; S.add(sg); box(S, 0.2, 2.2, 0.2, [6.4, H66.stage + 1.1, -9], wood(0x5a3216));
    const N = [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [1, 1], [2, 1], [3, 1], [4, 1]].map(([c, r], i) => { const A = towns(S, i + 3, 'flat', [H66.cols[c], 0, H66.rows[r] - 0.2], 180); sit(A, H66.seat); return A; });
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.47]); E.key(0, 7, k ? -4 : -2, 1.2);
      B.pose(ps(SIT, { nod: 26 + Math.sin(t * 1.6) * 7, tilt: 12, bob: Math.sin(t * 1.6) * 0.05, rFwd: 28, lFwd: 28, rUp: 14, lUp: 14 }));
      N.forEach((A, i) => { const u = t - d * 0.47; A.pose(ps(SIT, idle(t, 0.5, i), { rFwd: 30, lFwd: 30, rUp: -10, lUp: -10 }, i === 2 ? { rFwd: 86, rUp: -30, nod: u > 0.5 && u < 1.3 ? 26 : 0 } : {}, i === 4 ? { rFwd: 60 + Math.sin(t * 9) * 8, lFwd: 60 - Math.sin(t * 9) * 8, rUp: -24, lUp: -24, nod: 8 } : {})); });
      if (k === 0) C(cam, p, [3.2, 6.0, 1.0], [2.4, 6.4, -1.4], [0.2, 6.6, -10.6], [0.2, 6.7, -10.6], 28); else C(cam, p, [-14.5, 5.4, -9.6], [-12.5, 5.2, -9.2], [3, 3.6, 2.6], [4, 3.6, 2.6], 22); }; },
  // 6 — I'm Clyde. I moved to Honeybrook on Monday.
  //   Blocking: Clyde walks in along the east road with a suitcase, beaming at the town — past the old WELCOME sign, its lower half under ivy (PLANT 1).
  //   Camera: head-on to the sign, tracking back with him; golden light, the pines behind (lens 26).
  (S, cam) => { const E = W(S, cam); E.focus(44, 2); const A = clyde(S, 'cheerful', [47.6, 0, 6.4], -78); const sc = box(S, 1.5, 1.1, 0.5, [0, 0, 0], wood(0x8a4a2a)); box(sc, 0.5, 0.2, 0.1, [0, 0.62, 0], wood(0x2a1c0e));
    return (t, d) => { E.update(t); const x = 47.6 - t * 1.75; place(A, x, 0, 6.4 + t * 0.3, -78); A.pose(ps(walk(t, 1.05, 26), { rFwd: 4, rUp: 2, turn: 24 + Math.sin(t * 1.4) * 18, nod: -8 })); face(A, t, [[0, 'cheerful'], [1.5, 'happy']]); const h = hand(A, 'R'); sc.position.set(h[0], h[1] - 0.6, h[2]); sc.rotation.y = -78 * D + Math.PI / 2;
      C(cam, t / d, [37.6, 3.3, 15.5], [36.2, 3.5, 17.5], [46.0, 4.9, 0], [44.6, 4.9, 0], 24); }; },
  // 7 — And I'm the only one who thinks this is weird.
  //   Blocking: (a) Clyde in the square: the smile falls off his face, the suitcase drops. (b) over his shoulder: the mayor strolls across the square, two locals wave "Morning, Mayor", he waves back.
  //   Camera: (a) close 3/4 push (lens 36); (b) over-the-shoulder, drifting (lens 28).
  (S, cam) => { const E = W(S, cam); E.focus(0, 8); const A = clyde(S, 'happy', [9, 0, 17], 205), B = bear(S, 'bear', [-12, 0, 3.4], 90), L1 = towns(S, 1, 'cheerful', [-1.6, 0, 9.4], 215), L2 = towns(S, 6, 'happy', [3.4, 0, 8.2], 240); const sc = box(S, 1.5, 1.1, 0.5, [10.9, 0.55, 16.2], wood(0x8a4a2a)); sc.rotation.y = 0.5;
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.42]); const TD = 0.55; A.pose(ps(idle(t), hit([[0, { rFwd: 6 }], [TD, { rFwd: 0, lean: -5, nod: -4 }], [TD + 0.4, { rFwd: 0, lean: -3 }]], t), eyes(A, B, 0.6))); face(A, t, [[0, 'happy'], [0.4, 'stunned']]);
      sc.position.y = t < TD ? 1.5 : Math.max(0.55, 1.5 - (t - TD) * (t - TD) * 30); sc.rotation.z = t < TD ? 0 : Math.min(1.57, (t - TD) * 9);
      const bx = -12 + t * 2.4; place(B, bx, 0, 3.4, 90); B.pose(ps(walk(t, 0.9, 24), { lUp: 120 + Math.sin(t * 7) * 14, turn: -40, nod: -4 })); L1.pose(ps(idle(t, 1, 1), { rUp: 140 + Math.sin(t * 9) * 14 }, eyes(L1, B, 0.8))); L2.pose(ps(idle(t, 1, 2), { lUp: 140 + Math.sin(t * 9 + 1) * 14 }, eyes(L2, B, 0.8)));
      if (k === 0) faceCam(cam, p, hd(A), 205, { dist: 6.2, lens: 36, side: 1.0, push: 1.0 }); else C(cam, p, [15.8, 6.6, 27.4], [15.2, 6.6, 26.4], [-4, 4.8, 4], [-2.5, 4.8, 4], 28); }; },
  // 8 — I asked the baker. "That's Mayor Barnaby. Lovely man."
  //   Blocking: outside PEG'S BAKERY: Clyde (right) shrugs both arms at Peg (left, a tray of buns); she answers without a flicker. (b) close on Peg talking, beaming.
  //   Camera: (a) two-shot, slight push (lens 24); (b) close 3/4 on Peg (lens 34).
  (S, cam) => { const E = W(S, cam); E.focus(-24, -16); const P = peg(S, 'cheerful', [-25.6, 0, -18.4], 28), A = clyde(S, 'eyebrow', [-20.2, 0, -17.2], -62); const tray = box(S, 1.7, 0.1, 1.1, [0, 0, 0], new THREE.MeshStandardMaterial({ color: 0xb8bcc4, metalness: 0.6, roughness: 0.4 })); for (let i = 0; i < 6; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), wood(0xd89a4a)); b.position.set(-0.55 + (i % 3) * 0.55, 0.2, -0.25 + (i > 2 ? 0.5 : 0)); b.scale.y = 0.7; tray.add(b); }
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.36]); const u = t - d * 0.36; A.pose(ps(idle(t), hit([[0, { rUp: 8, lUp: 8 }], [0.35, { rUp: 46, lUp: 46, rFwd: 34, lFwd: 34, nod: -6 }], [1.1, { rUp: 30, lUp: 30, rFwd: 26, lFwd: 26 }]], t), eyes(A, P, 0.7))); face(A, t, [[0, 'eyebrow'], [d * 0.36 + 0.9, 'appalled']]);
      P.pose(ps(idle(t, 1, 1), { rFwd: 62, lFwd: 62, rUp: -14, lUp: -14 }, eyes(P, A, 0.6), u > 0.1 ? talk(t) : {})); face(P, t, [[0, 'cheerful'], [d * 0.36 + 1.4, 'beam']]); const h = hand(P, 'R'), h2 = hand(P, 'L'); tray.position.set((h[0] + h2[0]) / 2, h[1] + 0.12, (h[2] + h2[2]) / 2 + 0.2); tray.rotation.y = 28 * D;
      if (k === 0) C(cam, p, [-22.2, 4.3, -5.4], [-22.6, 4.3, -6.6], [-22.9, 4.2, -18], [-22.9, 4.2, -18], 21); else faceCam(cam, p, hd(P), 28, { dist: 6.0, lens: 34, side: 0.6, push: 0.7 }); }; },
  // 9 — I asked the sheriff. "He's not a bear. He's big boned."
  //   Blocking: the Sheriff's porch: he leans back, thumbs in his belt, and says it without blinking; Clyde (left) stares. (b) close on the Sheriff — behind him, out of focus, the mayor's back end sticks out of the trash cans.
  //   Camera: (a) two-shot (lens 24); (b) close 3/4 on the Sheriff (lens 34).
  (S, cam) => { const E = W(S, cam); E.focus(28, -14); const Sh = sher(S, 'stern', [29.6, 0, -17.6], -32), A = clyde(S, 'suspicious', [24.4, 0, -16.6], 58), B = bear(S, 'bearflat', [36.2, 0, -15.2], 150);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.34]); const u = t - d * 0.34; Sh.pose(ps(idle(t), THUMBS, { lean: -5 }, eyes(Sh, A, 0.5), u > 0.1 ? talk(t, 0.8) : {})); face(Sh, t, [[0, 'stern'], [d * 0.34 + 1.5, 'smug']]);
      A.pose(ps(idle(t, 1, 1), eyes(A, Sh, 0.7), { rFwd: 30, rUp: 20 })); face(A, t, [[0, 'suspicious'], [d * 0.34 + 1.2, 'unimpressed']]); B.pose(ps({ lean: 58, nod: 20, rFwd: 70 + Math.sin(t * 8) * 16, lFwd: 70 - Math.sin(t * 8) * 16, bob: Math.sin(t * 8) * 0.04 }));
      if (k === 0) C(cam, p, [26.6, 4.3, -4.6], [26.9, 4.3, -5.8], [27, 4.3, -17], [27, 4.3, -17], 24); else faceCam(cam, p, hd(Sh), -32, { dist: 6.2, lens: 34, side: -0.9, push: 0.7 }); }; },
  // 10 — He was eating out of a trash can.
  //   Blocking: by the cans: Barnaby, bent over a can, rummaging; at 0.55 s he straightens and looks at us, a can lid on his head like a hat, deadpan.
  //   Camera: quick push from the square side (lens 30).
  (S, cam) => { const E = W(S, cam); E.focus(37, -16); const B = bear(S, 'bearflat', [34.4, 0, -18.4], 90); const lid = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 0.16, 16), new THREE.MeshStandardMaterial({ color: 0xa8b0b8, metalness: 0.7, roughness: 0.35 })); S.add(lid); E.cans[0].lid.visible = false; const TU = 0.55;
    return (t, d) => { E.update(t); B.pose(ps(hit([[0, { lean: 56, nod: 24, rFwd: 64, lFwd: 50 }], [TU, { lean: 56, nod: 24, rFwd: 64, lFwd: 50 }], [TU + 0.35, { lean: 6, nod: -2, rFwd: 20, lFwd: 10, turn: -70 }]], t), t < TU ? { rFwd: Math.sin(t * 16) * 14, bob: Math.sin(t * 16) * 0.03 } : idle(t))); face(B, t, [[0, 'beareat'], [TU + 0.2, 'bearflat']]);
      const h = hw(B, 1.02); lid.position.set(h[0], h[1], h[2]); lid.rotation.set(0.12, 0, 0.1 + (t < TU ? 0.9 : 0));
      C(cam, t / d, [33.0, 3.8, -4.6], [33.6, 4.4, -6.6], [36.2, 5.2, -18.4], [36.0, 6.2, -18.4], 30); }; },
  // 11 — So I decided to prove it.
  //   Blocking: Clyde, close: the stare hardens; he raises a little camera into frame.
  //   Camera: 3/4 push-in, low sun behind him (lens 36).
  (S, cam) => { const E = W(S, cam); E.focus(24, -8); const A = clyde(S, 'unimpressed', [24, 0, -8], 24); const cm = camera(S);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), hit([[0.3, { rFwd: 10, rUp: 4 }], [0.95, { rFwd: 128, rUp: -10, nod: 4 }], [1.5, { rFwd: 122, rUp: -8 }]], t), { turn: sml([[0, 18], [0.8, 0]], t) })); face(A, t, [[0, 'unimpressed'], [0.75, 'determined']]); const cy = hn([[0.45, 2.2], [0.95, 3.95]], t); cm.position.set(24 + 0.41 * 1.0 - 0.95, cy, -8 + 0.91 * 1.0 + 0.4); cm.rotation.y = 24 * D;
      faceCam(cam, t / d, hd(A), 24, { dist: 6.6, lens: 36, side: 1.1, push: 1.3, up: -0.3 }); }; },
  // 12 — I left a jar of honey in the square.
  //   Blocking: the crate in the square: Clyde bends and sets the glowing jar down with both hands (0.8 s), then backs away on tiptoe, looking left and right.
  //   Camera: low and close on the jar, the beehive dome behind it; push in (lens 30).
  (S, cam) => { const E = W(S, cam); E.focus(7, 9); const A = clyde(S, 'sly', [9.5, 0, 9], -90); const j = jar66(); S.add(j); const TP = 0.8;
    return (t, d) => { E.update(t); const back = sm(t, TP + 0.25, d); place(A, 9.5 + back * 2.6, 0, 9, -90); A.pose(ps(t < TP + 0.25 ? idle(t) : walk(t, 1.2, 14), hit([[0, { lean: 20, rFwd: 70, lFwd: 70, rUp: -14, lUp: -14, nod: 16 }], [TP, { lean: 34, rFwd: 58, lFwd: 58, rUp: -14, lUp: -14, nod: 22 }], [TP + 0.5, { lean: 4, rFwd: 30, lFwd: 30, rUp: 20, lUp: 20, nod: 0 }]], t), t > TP + 0.4 ? { turn: Math.sin((t - TP) * 7) * 50 } : {})); face(A, t, [[0, 'sly'], [TP + 0.4, 'suspicious']]);
      const h = hand(A, 'R'), h2 = hand(A, 'L'); const k = sm(t, TP - 0.3, TP); j.position.set(...lerp3([(h[0] + h2[0]) / 2 - 0.2, h[1] - 0.3, (h[2] + h2[2]) / 2], P66.jar, k)); j.userData.glow.material.opacity = 0.5 + Math.sin(t * 5) * 0.12;
      C(cam, t / d, [4.6, 1.5, 15.4], [5.4, 1.7, 13.6], [7.4, 2.4, 9], [7.2, 2.1, 9], 30); }; },
  // 13 — All day, he walked right past it. In a tie.
  //   Blocking: (a) wide: Barnaby strolls past the crate, nose in the air, looking pointedly AWAY from the jar; Clyde peeks over the fountain rim. (b) close, tracking: his eyes slide back to the jar… and away again.
  //   Camera: (a) wide low, lots of sky (lens 24); (b) tracking close-up from the front (lens 36).
  (S, cam) => { const E = W(S, cam); E.focus(8, 10); const B = bear(S, 'bearhappy', [13.5, 0, 12.6], -90), A = clyde(S, 'suspicious', [1.2, 0, 6.6], 60); sitGround(A); const j = jar66(); j.position.set(...P66.jar); S.add(j);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.5]); const u = t - d * 0.5; const x = 13.5 - t * 2.5; place(B, x, 0, 12.6, -90); const tn = k === 0 ? 50 : sml([[0.1, 44], [0.5, -40], [1.0, -40], [1.25, 44]], u); B.pose(ps(walk(t, 0.9, 24), { turn: tn, nod: k === 0 ? -14 : -4, rUp: 6, lUp: 6 })); face(B, t, [[0, 'bearhappy'], [d * 0.5 + 0.3, 'bearooh'], [d * 0.5 + 1.15, 'bearflat']]);
      A.pose(ps(HUDDLE, { nod: -6, rFwd: 120, lFwd: 120, rUp: -30, lUp: -30 }, eyes(A, B, 0.8))); j.userData.glow.material.opacity = 0.5 + Math.sin(t * 5) * 0.15;
      if (k === 0) C(cam, p, [9.5, 1.8, 28], [8.5, 1.9, 26.5], [9, 5.4, 10], [8, 5.4, 10], 24); else C(cam, p, [x - 8.6, 6.2, 14.4], [x - 8.1, 6.2, 14.2], [x, 6.8, 12.6], [x, 6.8, 12.6], 34); }; },
  // 14 — At midnight, he came back for it. On four legs.
  //   Blocking: night, the hive lamps on. (a) a big shape pads in on all fours along the lamps toward the crate. (b) close: he noses the jar, licks it — FLASH (0.95 s) — and freezes, eyes wide, straight at the lens.
  //   Camera: (a) high wide, drifting (lens 24); (b) low close-up with the flash (lens 32).
  (S, cam) => { const E = W(S, cam, { time: 'night' }); E.focus(10, 10); const B = bear(S, 'bear', [24, 0, 9.4], -90); const j = jar66(); j.position.set(...P66.jar); S.add(j); const TF = 0.95;
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.5]); const u = t - d * 0.5; const x = k === 0 ? 26 - t * 4.2 : 14.8; place(B, x, 0, 9.4, -90); B.four(1); B.pose(ps(FOUR(t, k === 0 ? 1 : 0.1), k ? { nod: sml([[0, -40], [0.5, -22]], u), tilt: Math.sin(u * 14) * (u < TF ? 5 : 0) } : {})); face(B, t, [[0, 'bear'], [d * 0.5 + 0.3, 'beareat'], [d * 0.5 + TF, 'bearooh']]);
      const fl = k && u > TF && u < TF + 0.09 ? 1 : 0; E.key(6, 4, 14, k ? 0.5 + fl * 30 : 0.6, 0, fl ? 0xffffff : 0xffd8a0, 70); j.userData.glow.material.opacity = 0.6 + Math.sin(t * 5) * 0.15;
      if (k === 0) C(cam, p, [10, 5.6, 25.5], [10, 5.2, 23.5], [18, 2.6, 9.6], [14, 2.6, 9.6], 27); else { C(cam, p, [4.6, 2.3, 15.2], [5.2, 2.3, 14.2], [8.4, 3.0, 9.4], [8.4, 3.0, 9.4], 32); shake(cam, u, TF, 0.4, 0.3); } }; },
  // 15 — I got the photo.
  //   Blocking: night, behind a flower tub: Clyde thrusts the photo up, giddy — a bear on four legs at 12:00 AM.
  //   Camera: push in on the photo and his grin (lens 34).
  (S, cam) => { const E = W(S, cam, { time: 'night' }); E.focus(20, 23); const A = clyde(S, 'gleeful', [20, 0, 24], -18); const ph = photo66(); S.add(ph);
    return (t, d) => { E.update(t); E.key(17.5, 6.5, 30, 1.5, 0, 0xffe2c0, 40); A.pose(ps(idle(t), hit([[0, { rFwd: 40, rUp: 0 }], [0.4, { rFwd: 118, rUp: 26, lean: -4 }], [0.9, { rFwd: 110, rUp: 24 }]], t), { lUp: 30, lFwd: 40, bob: Math.abs(Math.sin(t * 8)) * 0.1 })); face(A, t, [[0, 'gleeful'], [1.2, 'smug']]); const h = hand(A, 'R'); ph.position.set(h[0] + 0.2, h[1] + 0.8, h[2] + 0.2); ph.rotation.set(0, -0.2, Math.sin(t * 8) * 0.06);
      C(cam, t / d, [18.6, 4.6, 33], [19.4, 5.0, 30.6], [20.5, 5.2, 24], [20.7, 5.5, 24.2], 30); }; },
];
