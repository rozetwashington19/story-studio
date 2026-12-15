// Episode 055 (I Made the Moon Disappear) — lines 2–34: the tricks start working, Gloria in two halves, the giant pigeon, the Grand Finals, the moon goes out, the hat.
import * as THREE from 'three';
import { idle, walk, D, camPath as C, seg, hit, talk, lookAt, anticipate, POSES, SIT, pinky, burst44, aura44, dust44, pigeon, tub37, bus53, laundryItem, hat55, saw55, cabinet55, card55, scarves55, deskPhone55, F55, D55, B55 } from '../../engine/kit.js';
import { marvin, gloria, stone, mk, crowdP, NEIGHBOR, ASTRO, RIVAL, GLORIA, ps, ramp, sm, lerp, lerp3, place, cu, hw, hn, sml, shake, look, face, hold, inHand, wand, half, stage, street, dress, space, hatOn, allow, useEnv, PINK } from './common.js';

export const M0 = [0, 0, 0.5];
export const HATP = [B55.table[0], 2.6, B55.table[2]];                       // the hat on Marvin's stage table (opening at y 4.1)
export const HTOP = [B55.table[0], 4.25, B55.table[2]];
export const MOONQ = [-9, 165, -88];
// pink zap: a burst of sparks + a pink light pulse at o, starting at t0
export const zap = (S, n = 50, col = PINK) => { const b = burst44(S, n, col); const L = new THREE.PointLight(col, 0, 34, 1.6); S.add(L); return (t, o, t0, k = 1) => { b(t, o, t0, { speed: 7 * k, size: 0.6 * Math.max(1, k * 0.7), life: 0.9, up: 2, grav: 3 }); const u = t - t0; L.position.set(o[0], o[1] + 0.5, o[2] + 0.8); L.intensity = u >= 0 ? 110 * k * Math.exp(-u * 4) : 0; }; };
export const wideCam = (cam, p, { x = 0, y = 3.2, z = 25, ty = 5.2, lens = 24, push = 1.6, tx = 0 } = {}) => C(cam, p, [x, y, z], [x * 0.9, y + 0.2, z - push], [tx, ty, 0], [tx, ty + 0.2, 0], lens);
export const ML = [0, 0, 0.5];
// the skylight shot: from the centre aisle, Marvin small on the stage, the round skylight + the moon above him
export const lowCam = (cam, p, { lens = 26, k = 1 } = {}) => C(cam, p, [0.6, 4.2, 36], [0.6 - 0.2 * k, 4.3, 36 - 1.4 * k], [0, 5.9, 0], [0, 6.1, 0], lens);
const glook = (A, p, k = 0.5) => look(lookAt(A, p), k);
// the judge at her desk: seated pose
const JSIT = { ...SIT, rFwd: 38, lFwd: 38, rUp: -6, lUp: -6 };
// camera on the judge from the stage (front of her face)
export const jcam = (cam, p, { lens = 36, x = 1.6, y = 3.0, z = 6.6, push = 0.9, ly = 3.2 } = {}) => C(cam, p, [x, y, z], [x * 0.8, y + 0.1, z + push], [0, ly, 14.9], [0, ly + 0.03, 14.9], lens);
const neighborInTub = (S) => { const tub = tub37(S); const A = mk(tub, NEIGHBOR, 'neighbor', 'chill', [0, -0.4, 0.5], 180); if (A.blob) A.blob.visible = false; const cap = new THREE.Mesh(new THREE.SphereGeometry(0.78, 16, 10, 0, 6.3, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xff9ac8, roughness: 0.5 })); cap.position.y = 0.3; cap.scale.y = 0.75; A.headMesh.add(cap);
  for (let i = 0; i < 9; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.3 + (i % 3) * 0.12, 10, 8), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 })); b.position.set(Math.sin(i * 2.4) * 1.1, 2.3 + (i % 2) * 0.2, -2.2 + i * 0.5); tub.add(b); }
  const duck = new THREE.Group(); const y = new THREE.MeshStandardMaterial({ color: 0xf2d21e, roughness: 0.4 }); const b1 = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), y); const b2 = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), y); b2.position.set(0, 0.32, 0.16); const bk = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.2, 6), new THREE.MeshStandardMaterial({ color: 0xf2802a })); bk.position.set(0, 0.3, 0.4); bk.rotation.x = Math.PI / 2; duck.add(b1, b2, bk); duck.position.set(0.9, 2.55, 2.3); tub.add(duck); return { tub, A, duck }; };
export { neighborInTub };

export const SHOTS_A = [
  // 2 — I'm a magician. None of my tricks are real.
  //   Blocking: a small show. Marvin, centre stage, whips a bouquet out of his sleeve with a flourish (0.35 s) — and it droops and sheds (1.5 s). (b) close: his showman grin curdles.
  //   Camera: (a) medium from the house, push (lens 26); (b) 3/4 close-up (lens 36).
  (S, cam) => { const E = stage(S, cam, { house: 46 }); const A = marvin(S, 'cheese'); const h = hatOn(S, HATP); const bq = new THREE.Group(); S.add(bq); const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.3, 6), new THREE.MeshStandardMaterial({ color: 0x3f9a44 })); stem.position.y = 0.65; bq.add(stem); [0xe8342a, 0xf2c21e, 0xff6ab0, 0xf4f0e6, 0xb04ad8].forEach((c, i) => { const f = new THREE.Mesh(new THREE.SphereGeometry(0.26, 10, 8), new THREE.MeshStandardMaterial({ color: c, roughness: 0.6 })); f.position.set(Math.sin(i * 1.26) * 0.3, 1.4 + (i % 2) * 0.15, Math.cos(i * 1.26) * 0.3); bq.add(f); });
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.55]); const dr = d * 0.5; A.pose(ps(idle(t), anticipate(t, 0.3), hit([[0, { rFwd: 15, lean: 8 }], [0.34, { rFwd: 108, rUp: 22, lean: -4 }], [dr, { rFwd: 108, rUp: 22 }], [dr + 0.35, { rFwd: 84, rUp: 14, lUp: 18, nod: 10 }]], t))); face(A, t, [[0, 'cheese'], [dr + 0.1, 'nervous'], [d * 0.86, 'fakesmile']]);
      hold(bq, A, 'R', -0.1); bq.rotation.z = -sm(t, dr, dr + 0.4) * 2.0; bq.scale.setScalar(sm(t, 0.2, 0.36));
      if (k === 0) C(cam, p, [1.6, 3.2, 13.5], [1.2, 3.4, 12.4], [0, 3.4, 0.5], [0, 3.5, 0.5], 26); else cu(cam, p, A, { lens: 36, side: 1.4, dist: 7.2 }); }; },
  // 3 — Last month, they started working anyway.
  //   Blocking: Marvin turns to the hat on his table and taps it with his wand (0.8 s): a burst of PINK sparks, the hat hops, he jerks back, stunned.
  //   Camera: from stage left looking across the hat at his 3/4 face, small push (lens 28).
  (S, cam) => { const E = stage(S, cam, { house: 46 }); const A = marvin(S, 'grin', [1.5, 0, -0.9], 78); const h = hatOn(S, HATP); const w = wand(S); const z = zap(S);
    return (t, d) => { E.update(t); const tp = Math.min(0.8, d * 0.4); A.pose(ps(idle(t), anticipate(t, tp - 0.1), hit([[0, { rFwd: 50 }], [tp - 0.12, { rFwd: 112, rUp: 10 }], [tp, { rFwd: 76, lean: 6 }], [tp + 0.3, { rFwd: 40, lean: -12, lUp: 40, nod: -6 }]], t))); face(A, t, [[0, 'grin'], [tp + 0.08, 'stunned'], [d * 0.8, 'whoa']]); inHand(w, A, 'R', 1.3);
      z(t, HTOP, tp); h.userData.twitch(t, sm(t, tp, tp + 0.15) * (1 - sm(t, d * 0.8, d))); h.userData.glow(0.8 * sm(t, tp, tp + 0.1) * (1 - sm(t, tp + 0.5, d)));
      C(cam, t / d, [9.8, 4.0, 6.6], [9.2, 4.1, 5.8], [2.7, 3.8, -1.2], [2.6, 3.9, -1.2], 26); shake(cam, t, tp, 0.5, 0.3); }; },
  // 4 — I pulled a scarf out of my sleeve.
  //   Blocking: Marvin, to the house: left wrist forward, right hand draws a chain of knotted scarves out of the sleeve — and it keeps coming. Cocky, then puzzled.
  //   Camera: medium from the house, slight low angle, push (lens 30).
  (S, cam) => { const E = stage(S, cam, { house: 46 }); const A = marvin(S, 'cocky'); const h = hatOn(S, HATP); const sc = scarves55(S, 9);
    return (t, d) => { E.update(t); const k = sm(t, 0.1, d * 0.8); A.pose(ps(idle(t), { lFwd: 64, lUp: -10 }, hit([[0, { rFwd: 60, rUp: -14 }], [d * 0.45, { rFwd: 40, rUp: 70 }], [d * 0.85, { rFwd: 20, rUp: 118, bodyTilt: -4 }]], t))); face(A, t, [[0, 'cocky'], [d * 0.6, 'eyebrow']]);
      const a = pinky(A, 'L'), b = pinky(A, 'R'); sc.set([a.x, a.y, a.z], [b.x, b.y, b.z], 1, t, 0.5 + k * 0.6); h.userData.twitch(t, 0.5); h.userData.glow(0.5);
      C(cam, t / d, [-1.6, 3.0, 11.8], [-1.2, 3.2, 10.6], [-0.4, 3.9, 0.5], [-0.4, 4.0, 0.5], 30); }; },
  // 5 — Then a clothesline. Then my neighbor, in his bathtub.
  //   Blocking: (a) the scarves turn into a washing line that runs off into the wings — socks, a vest, long johns — Marvin hauling hand over hand. (b) the far end arrives: a bathtub slides out of the wings with his neighbour in it, mid-scrub, shower cap on. The neighbour stares at the house. Marvin stares at the neighbour.
  //   Camera: (a) wide from the house (lens 24); (b) closer on the tub, Marvin on the left edge (lens 28).
  (S, cam) => { const E = stage(S, cam, { house: 46 }); const A = marvin(S, 'whoa', [-3.2, 0, 0.6], 40); const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1, 6), new THREE.MeshStandardMaterial({ color: 0xe8e0c8 })); S.add(rope); const items = [[0, 0xe8342a], [1, 0xf4f0e6], [2, 0x2a9ad8], [0, 0xf2c21e], [1, 0xff6ab0], [2, 0x3fb86a], [0, 0xf4f0e6]].map(([k, c]) => { const g = laundryItem(S, k, c); g.scale.setScalar(1.5); return g; }); const N = neighborInTub(S); N.tub.rotation.y = Math.PI / 2;
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.42]); const pull = t * 3.2; A.pose(ps(idle(t), { rFwd: 70 + Math.sin(t * 9) * 26, lFwd: 70 - Math.sin(t * 9) * 26, lean: -6, turn: 30 })); face(A, t, [[0, 'whoa'], [d * 0.5, 'stunned'], [d * 0.8, 'appalled']]);
      const a = pinky(A, 'R'); const tx = k === 0 ? 30 : lerp(17, 5.6, sm(t, d * 0.42, d * 0.42 + 0.7)); const b = [tx - 2.6, 3.4, 0.6]; rope.position.set((a.x + b[0]) / 2, (a.y + b[1]) / 2, (a.z + b[2]) / 2); rope.scale.y = Math.hypot(b[0] - a.x, b[1] - a.y); rope.rotation.z = Math.atan2(b[1] - a.y, b[0] - a.x) - Math.PI / 2;
      items.forEach((g, i) => { const u = ((i * 2.3 - pull) % 16 + 16) % 16; const x = a.x + 1 + u; g.visible = x < b[0] - 0.4; g.position.set(x, a.y + (b[1] - a.y) * (x - a.x) / (b[0] - a.x) - 0.05, 0.6); g.rotation.z = Math.sin(t * 6 + i) * 0.12; });
      N.tub.position.set(tx, 0, 0.6); N.tub.rotation.z = k ? Math.sin(sm(t, d * 0.42, d * 0.42 + 0.8) * Math.PI) * 0.04 : 0; const sc = d * 0.42 + 0.8; N.A.pose(ps(SIT, t < sc + 0.2 ? { rFwd: 120, rUp: 30 + Math.sin(t * 12) * 12, lFwd: 30 } : { rFwd: 40, lFwd: 40, rUp: -30, lUp: -30 }, { turn: sm(t, sc, sc + 0.25) * -62 })); face(N.A, t, [[0, 'chill'], [sc + 0.15, 'bugeyes'], [d * 0.9, 'appalled']]);
      if (k === 0) C(cam, p, [-1, 3.4, 16], [-0.4, 3.5, 15], [1.5, 3.6, 0.5], [2, 3.6, 0.5], 24); else C(cam, p, [3.6, 3.4, 15.4], [4.0, 3.5, 14.2], [3.6, 3.3, 0.5], [4.0, 3.3, 0.5], 24); }; },
  // 6 — I'm Marvin. Marvin the Marvelous.
  //   Blocking: outside The Bijou at night, by the lit poster case (the PLANT: MARVIN THE MARVELOUS, a hat with two little ears). (a) he sweeps a bow to us; (b) presents his own poster with the whole arm, proud.
  //   Camera: (a) close 3/4 (lens 36); (b) two-shot with the poster, low, push (lens 28).
  (S, cam) => { const E = street(S, cam, {}); const A = marvin(S, 'cheese', [5.4, 0, -2.6], 8); E.key(4.5, 5.6, 3.5, 2.2);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.42]); A.pose(ps(idle(t), k === 0 ? hit([[0, {}], [0.25, { rUp: 60, lUp: 60, nod: -4 }], [d * 0.4, { rUp: 30, lUp: 30 }]], t) : hit([[d * 0.42, {}], [d * 0.42 + 0.3, { lUp: 96, lFwd: 10, turn: 24, bodyTurn: 8 }]], t))); face(A, t, [[0, 'cheese'], [d * 0.45, 'proud']]);
      if (k === 0) cu(cam, p, A, { lens: 36, side: -1.2, dist: 7 }); else C(cam, p, [4.6, 3.0, 9.4], [5.0, 3.3, 8.4], [7.3, 4.5, -4.5], [7.4, 4.6, -4.5], 25); }; },
  // 7 — For twenty years, I was Marvin the Okay.
  //   Blocking: FLASHBACK (warm, faded). A nearly empty house — six people. Marvin fans a deck of cards with a flourish… and the whole deck sprays out of his hands (45 %). One person claps. Once.
  //   Camera: wide from the back of the stalls over rows of empty red seats, slow push (lens 24).
  (S, cam) => { const E = stage(S, cam, { house: 6 }); S.userData.look = 'flash'; const A = marvin(S, 'grin'); const cards = [...Array(9)].map((_, i) => card55(S, i % 2 ? 0x1a1a22 : 0xd8281c, 1.5));
    return (t, d) => { E.update(t); const dr = d * 0.45; A.pose(ps(idle(t), hit([[0, { rFwd: 96, lFwd: 96, rUp: -14, lUp: -14 }], [dr, { rFwd: 96, lFwd: 96, rUp: -14, lUp: -14 }], [dr + 0.2, { rFwd: 120, lFwd: 120, rUp: 30, lUp: 30, lean: -8 }], [dr + 0.7, POSES.shrug]], t))); face(A, t, [[0, 'grin'], [dr + 0.05, 'wince'], [dr + 0.7, 'fakesmile']]);
      const hnd = pinky(A, 'R'); cards.forEach((c, i) => { const u = Math.max(0, t - dr); const a = (i - 4) * 0.2; if (u <= 0) { c.position.set(hnd.x + 0.9 + Math.sin(a) * 0.9, hnd.y + 0.3 + Math.cos(a) * 0.9, hnd.z + 0.3); c.rotation.set(0, 0, -a); } else { const vx = (i - 4) * 1.3, vy = 5 + (i % 3) * 1.6; c.position.set(hnd.x + 0.9 + vx * u, Math.max(0.05, 4.5 + vy * u - 9 * u * u), 0.8 + (i % 4) * 0.5 * u); c.rotation.set(u * (5 + i), u * 3, u * (i - 4)); if (c.position.y <= 0.06) c.rotation.set(-Math.PI / 2, 0, i); } });
      C(cam, t / d, [5, 4.6, 33], [4.2, 4.4, 30], [0, 3.6, 0], [0, 3.8, 0], 24); }; },
  // 8 — My best trick was finding your card. Eventually.
  //   Blocking: FLASHBACK. A volunteer on stage, arms folded. Marvin holds up a card ("this one?") — head shake — flips it over his shoulder, next card — head shake — a heap of rejects at his feet. (b) close on Marvin, sweating, holding up one more.
  //   Camera: (a) two-shot from the house (lens 26); (b) close on Marvin + the card (lens 36).
  (S, cam) => { const E = stage(S, cam, { house: 6 }); S.userData.look = 'flash'; const A = marvin(S, 'eager', [2.3, 0, 0.6], -50); const Vl = mk(S, crowdP(2), 'vol', 'unimpressed', [-2.6, 0, 0.6], 50); const c = card55(S, 0xd8281c, 1.6); const pile = [...Array(16)].map((_, i) => { const m = card55(S, i % 2 ? 0x1a1a22 : 0xd8281c, 1.4); m.position.set(1.2 + Math.sin(i * 2.4) * 1.6, 0.04 + i * 0.004, 1.6 + Math.cos(i * 1.7) * 1.2); m.rotation.set(-Math.PI / 2, 0, i * 1.1); return m; });
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.55]); const cyc = (t * 1.7) % 1; A.pose(ps(idle(t), { rFwd: 60 + Math.sin(Math.min(1, cyc * 2) * Math.PI / 2) * 55, rUp: cyc > 0.75 ? (cyc - 0.75) * 400 : 8, lFwd: 50, lUp: -8, lean: 5 })); face(A, t, [[0, 'eager'], [d * 0.4, 'nervous'], [d * 0.8, 'fakesmile']]); hold(c, A, 'R', 0.35); c.rotation.set(0, -0.6, 0); c.visible = cyc < 0.8;
      Vl.pose(ps(idle(t, 1, 3), { rFwd: 60, lFwd: 60, rUp: -38, lUp: -38, turn: Math.sin(t * 1.7 * 6.283 - 1.6) * 16 })); face(Vl, t, [[0, 'unimpressed'], [d * 0.6, 'eyeroll']]);
      if (k === 0) C(cam, p, [-0.8, 3.4, 15.4], [-0.4, 3.5, 14.4], [-0.2, 3.4, 0.6], [0, 3.4, 0.6], 22); else cu(cam, p, A, { lens: 36, side: -1.6, dist: 7.4 }); }; },
  // 9 — I sawed Gloria in half. She walked away.
  //   Blocking: (a) Gloria, bored and smiling, in the star cabinet (head out of the top); Marvin saws through the seam, sparks flying. (b) pink pop — the cabinet is gone; her top half sits on the boards looking pleasantly surprised, her legs are already strolling the other way; Marvin holds the saw and his breath.
  //   Camera: (a) medium from the house on the cabinet (lens 27); (b) wider, lower (lens 24).
  (S, cam) => { const E = stage(S, cam, { house: 60 }); const A = marvin(S, 'determined', [-4.6, 0, 1.0], 72); const cab = cabinet55(S); const G1 = gloria(S, 'cheerful', [0, 0.02, 0], 0); const GT = half(gloria(S, 'ooh', [200, -2, 0.4], -10, 'gtop'), 'top'), GL = half(gloria(S, 'happy', [-200, 0, 0.4], 90, 'glegs'), 'legs'); const sw = saw55(S); const sp = burst44(S, 30, 0xffd060), z = zap(S, 60);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.5]); const c = d * 0.5;
      if (k === 0) { const s = Math.sin(t * 15); A.pose(ps(idle(t), { rFwd: 44 + s * 16, lFwd: 40 + s * 14, lean: 10 + s * 4, rUp: -8, lUp: -8 })); sw.position.set(-3.2 + s * 0.6, 2.46, 1.5); sw.rotation.set(0, 0, 0); sw.visible = true; G1.pose(ps(idle(t), { turn: Math.sin(t * 1.4) * 14, tilt: 5 })); face(G1, t, [[0, 'cheerful'], [c * 0.7, 'whoa']]); sp(t % 0.4, [-1.5, 2.4, 1.4], 0, { speed: 5, size: 0.4, life: 0.4 });
        C(cam, p, [2.4, 3.5, 12.6], [1.8, 3.5, 11.2], [-0.8, 3.0, 0.4], [-0.8, 3.1, 0.4], 27); }
      else { cab.g.visible = false; place(G1, 200, 0, 30); sp(t, [0, 0, 0], 99); z(t, [0, 2.6, 0.6], c, 1.4); const u = t - c; place(A, -1.2, 0, -2.6, 0); A.pose(ps(idle(t), { rFwd: 30, lFwd: 20, lean: -6, turn: Math.sin(t * 5) * 26 })); face(A, t, [[0, 'appalled']]); hold(sw, A, 'R', -0.3); sw.rotation.set(0, 0, -1.4);
        place(GT, -1.3 - u * 1.6, -2 + Math.abs(Math.sin(u * 9)) * 0.25, 0.9, -40); GT.pose({ rFwd: Math.sin(u * 9) * 40, lFwd: -Math.sin(u * 9) * 40, turn: 30 }); place(GL, 1.3 + u * 2.4, 0, 0.9, 90); GL.pose(walk(u, 2.4, 34));
        C(cam, p, [0.6, 2.2, 13.5], [0.2, 2.4, 12.8], [0, 2.6, 0.4], [0, 2.7, 0.4], 24); shake(cam, t, c, 0.5, 0.3); } }; },
  // 10 — In two directions.
  //   Blocking: wide. Her top half bounces off stage left on its hands, waving; her legs stride off stage right. Marvin's head snaps left, right, left.
  //   Camera: wide from the house aisle, heads in the foreground, tiny push (lens 22).
  (S, cam) => { const E = stage(S, cam, { house: 60 }); const A = marvin(S, 'appalled', [-0.4, 0, -2.6], 0); const GT = half(gloria(S, 'cheerful', [-3, -2, 0.9], -60, 'gtop'), 'top'), GL = half(gloria(S, 'happy', [3, 0, 0.9], 90, 'glegs'), 'legs');
    return (t, d) => { E.update(t); place(GT, -2.6 - t * 2.2, -2 + Math.abs(Math.sin(t * 9)) * 0.3, 0.9, -50); GT.pose({ rFwd: Math.sin(t * 9) * 40, lUp: 130 + Math.sin(t * 12) * 20, turn: 40 }); place(GL, 2.6 + t * 2.6, 0, 0.9, 90); GL.pose(walk(t, 2.4, 36));
      A.pose(ps(idle(t), { rFwd: 30, lFwd: 30, rUp: 20, lUp: 20, turn: Math.sin(t * 7) * 48 })); wideCam(cam, t / d, { z: 17.5, y: 3.0, lens: 22, ty: 3.2, push: 1 }); }; },
  // 11 — "I'm fine," said her top half.
  //   Blocking: her top half, parked on the boards by the wings like a bust, gives us a bright little wave and a shrug.
  //   Camera: low close-up at her eye level, push (lens 34).
  (S, cam) => { const E = stage(S, cam, { house: 60 }); const GT = half(gloria(S, 'cheerful', [-5.2, -2, 1.6], 14, 'gtop'), 'top'); E.spot(-5, 1, 1.6);
    return (t, d) => { E.update(t); GT.pose(ps(idle(t), talk(t, 1), hit([[0, { rUp: 0 }], [0.3, { rUp: 128, rFwd: 10 }]], t), { rUp: Math.sin(t * 13) * 12, tilt: 6 })); face(GT, t, [[0, 'cheerful'], [d * 0.7, 'happy']]); cu(cam, t / d, GT, { lens: 34, dist: 6.4, side: 0.9, up: 0.4, look: 0.1 }); }; },
  // 12 — Her legs took the bus.
  //   Blocking: night, outside The Bijou. The town bus pulls away from the stop — and her legs are riding on the roof, knees bobbing, one foot tapping.
  //   Camera: from the pavement behind the bus, panning after it (lens 26).
  (S, cam) => { const E = street(S, cam, {}); const B = bus53(S); const GL = half(mk(B.g, GLORIA, 'glegs', 'happy', [1.2, 5.58, 0], -90), 'legs'); if (GL.blob) GL.blob.visible = false; E.key(8, 7, 12, 2.5);
    return (t, d) => { E.update(t); const x = 9 - sm(t, 0, d * 1.3) * 26; B.g.position.set(x, 0, 11.5); B.spin(x); B.g.rotation.z = Math.sin(t * 7) * 0.006; GL.pose({ rLeg: Math.max(0, Math.sin(t * 8)) * 26, bob: Math.abs(Math.sin(t * 8)) * 0.08 });
      C(cam, t / d, [17, 2.4, 5.5], [16.4, 2.6, 6.2], [x + 1, 4.4, 11.5], [x + 1, 4.6, 11.5], 26); }; },
  // 13 — I waved at a pigeon.
  //   Blocking: the pavement at night. A pigeon pecks by the hydrant. Marvin gives it a lazy little flick of the wand (55 %) — pink sparks — the hat under his arm twitches.
  //   Camera: low from the kerb, pigeon in the foreground, Marvin behind (lens 28).
  (S, cam) => { const E = street(S, cam, {}); const A = marvin(S, 'chill', [-2.6, 0, 1.6], -56); const pg = pigeon(S, { s: 1.8 }); pg.position.set(-6.4, 0, 3.6); pg.rotation.y = 1.2; const w = wand(S); const z = zap(S); const h = hat55(S, 0.8); E.key(-4, 5, 7, 2.4);
    return (t, d) => { E.update(t); const fl = d * 0.55; A.pose(ps(idle(t), { lFwd: 30, lUp: -16 }, anticipate(t, fl - 0.1), hit([[0, { rFwd: 30 }], [fl - 0.14, { rFwd: 70, rUp: 40 }], [fl, { rFwd: 96, rUp: 6 }], [fl + 0.3, { rFwd: 60 }]], t), glook(A, [-6.4, 1, 3.6], 0.6))); face(A, t, [[0, 'chill'], [fl + 0.12, 'ooh']]); inHand(w, A, 'R', 1.3);
      const hp = pinky(A, 'L'); h.position.set(hp.x, hp.y - 0.6, hp.z + 0.5); h.userData.twitch(t, sm(t, fl - 0.1, fl + 0.1)); h.userData.glow(sm(t, fl - 0.1, fl) * 0.8); pg.userData.update(t, t < fl ? 'peck' : 'walk'); z(t, [-6.4, 1.2, 3.6], fl);
      C(cam, t / d, [-3.4, 1.5, 12.8], [-3.3, 1.7, 11.8], [-4.2, 2.8, 2.6], [-4.1, 3.0, 2.6], 22); }; },
  // 14 — It became one enormous pigeon.
  //   Blocking: SCALE. The pigeon balloons (0–0.5 s, overshoot) to the height of the marquee and lands with a thud that shakes the street; it tilts its head and looks down at the tiny magician, whose cape is still flapping. Its shadow covers him.
  //   Camera: low from the road looking up, tilting up with the growth (lens 20).
  (S, cam) => { const E = street(S, cam, {}); const A = marvin(S, 'ooh', [-1.8, 0, 3.2], -62); const pg = pigeon(S, { s: 1 }); pg.rotation.y = 1.15; const dust = dust44(S, 22); E.key(-3, 5, 9, 2.4); E.key(-9, 16, 12, 9, 1, 0xbcd0ff);
    return (t, d) => { E.update(t); const g = 0.5; const s = hn([[0, 1.8], [g, 17.5], [g + 0.3, 16]], t); pg.scale.setScalar(s); pg.userData.update(t * 0.35, 'peck', 1.25); pg.position.set(-9.5, hn([[0, 0], [g * 0.6, 2.4], [g, 0]], t, x => x), 1.0); dust(t, [-9.5, 0.2, 1.5], g, 12, 1.2);
      A.pose(ps(idle(t), hit([[0, { rFwd: 60 }], [g, { rFwd: 30, lFwd: 30, rUp: 50, lUp: 50, lean: -16 }], [g + 0.4, { rUp: 24, lUp: 24, lean: -8 }]], t), { nod: -sm(t, 0.1, g) * 30, turn: -10 })); face(A, t, [[0, 'ooh'], [g * 0.7, 'terror']]); place(A, -1.8 + sm(t, g, g + 0.3) * 1.2, 0, 3.2, -62);
      C(cam, t / d, [6.5, 1.0, 21], [7.2, 1.1, 23], [-5, 3, 1.5], [-6.5, 10.5, 1], 20); shake(cam, t, g, 1.5, 0.6); }; },
  // 15 — I had no idea how. I was too famous to care.
  //   Blocking: (a) Marvin, to us, an enormous shrug; behind him on the table the hat gives a guilty little hop. (b) a packed house on its feet: he throws his arms wide and bathes in it; roses land on the stage.
  //   Camera: (a) close 3/4, hat soft in the background (lens 36); (b) from upstage over his shoulder at the roaring house (lens 22).
  (S, cam) => { const E = stage(S, cam, { house: 90 }); const A = marvin(S, 'confused'); const h = hatOn(S, HATP); const roses = [...Array(7)].map((_, i) => { const g = new THREE.Group(); const st = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 5), new THREE.MeshStandardMaterial({ color: 0x3f9a44 })); st.position.y = -0.45; const b = new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 6), new THREE.MeshStandardMaterial({ color: 0xd8203a, roughness: 0.5 })); g.add(st, b); S.add(g); return g; });
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.42]); const c = d * 0.42; E.cheer(k ? 1 : 0.15);
      if (k === 0) { A.pose(ps(idle(t), hit([[0, {}], [0.4, POSES.shrug], [c, POSES.shrug]], t), { tilt: 6 })); face(A, t, [[0, 'confused'], [c * 0.6, 'chill']]); h.userData.twitch(t, sm(t, 0.5, 0.6) * (1 - sm(t, 0.9, 1.0))); cu(cam, p, A, { lens: 36, side: -1.5, dist: 7.2 }); roses.forEach(r => { r.visible = false; }); }
      else { const u = t - c; A.pose(ps(idle(t), hit([[c, {}], [c + 0.35, { rUp: 142, lUp: 142, lean: -8, nod: -10 }]], t), { bob: Math.abs(Math.sin(t * 5)) * 0.06 })); face(A, t, [[0, 'beam']]); roses.forEach((r, i) => { r.visible = true; const v = Math.max(0, u - i * 0.12), T = 0.9; const f = Math.min(1, v / T); r.position.set((i - 3) * 1.4, Math.max(0.1, 1 + Math.sin(f * Math.PI) * 5 * (1 - f * 0.2) - (f >= 1 ? 1 : 0)), lerp(12, 3.5 - (i % 3), f)); r.rotation.set(v * 6 * (f < 1 ? 1 : 0), i, f < 1 ? v * 4 : 1.5); });
        C(cam, p, [-4.2, 4.8, -7.6], [-3.8, 5.0, -6.8], [1.0, 3.0, 12], [1.0, 3.2, 12], 22); } }; },
  // 16 — Then came the Grand Finals. Live, on television.
  //   Blocking: (a) night: the marquee — TONIGHT · GRAND MAGIC FINALS — a crowd on the pavement, bulbs blazing. (b) inside: a TV camera, red LIVE light on, swings toward the stage where Marvin waits, small, by his table.
  //   Camera: (a) crane down from the roof sign to the marquee (lens 24); (b) over the TV camera toward the stage, push (lens 30).
  (S, cam) => { let E, E2, A, T1 = new THREE.Group(), T2 = new THREE.Group(); S.add(T1, T2); T2.position.x = 600; E = street(T1, cam, { crowd: 36 }); E2 = stage(T2, cam, { mode: 'finals' }); A = marvin(T2, 'nervous'); const h = hatOn(T2, HATP); S.userData.look = 'night';
    return (t, d) => { const [k, p] = seg(t, d, [0.5]); T1.visible = k === 0; T2.visible = k === 1; useEnv(S, k ? T2 : T1); E.update(t); E2.update(t); E.cheer(0.7); A.pose(ps(idle(t), { rFwd: 20, lFwd: 20, turn: Math.sin(t * 3) * 10 }));
      if (k === 0) C(cam, p, [3, 2.6, 30], [1.5, 4.2, 25], [0, 15, -5], [0, 9.6, 0], 24); else C(cam, p, [600 - 7.6, 4.2, 17.5], [600 - 7.0, 4.2, 16.4], [600 - 1.6, 3.4, 2], [600 - 1.2, 3.5, 2], 30); }; },
  // 17 — The judge was Madame Stone.
  //   Blocking: Madame Stone behind the judge's desk, hands folded, perfectly still except for one finger tapping. She leans forward one inch.
  //   Camera: low hero angle from the stage edge, slow push (lens 36).
  (S, cam) => { const E = stage(S, cam, { mode: 'finals' }); const J = stone(S, 'stern');
    return (t, d) => { E.update(t); J.pose(ps(JSIT, idle(t, 0.4), { lean: sm(t, 0.3, d) * 7, rFwd: 38 + Math.max(0, Math.sin(t * 9)) * 5 })); face(J, t, [[0, 'stern'], [d * 0.7, 'unimpressed']]); jcam(cam, t / d, { y: 1.7, lens: 36, x: 2.0 }); }; },
  // 18 — She once made a magician cry, with one eyebrow.
  //   Blocking: (a) close: her face, stone — then ONE eyebrow goes up (0.5 s). (b) on stage a rival magician in a star-spangled jacket bursts into tears, hat sliding, wand on the floor.
  //   Camera: (a) close on the judge (lens 44); (b) medium on the sobbing rival from the house (lens 30).
  (S, cam) => { const E = stage(S, cam, { mode: 'finals' }); const J = stone(S, 'stern'); const Rv = mk(S, RIVAL, 'rival', 'nervous', [0, 0, 0.6], 0); const w = wand(S); w.position.set(1.6, 0.06, 2.2); w.rotation.z = Math.PI / 2;
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.5]); const c = d * 0.5; J.pose(ps(JSIT, idle(t, 0.3), { tilt: sm(t, 0.45, 0.6) * 4 })); face(J, t, [[0, 'stern'], [Math.min(0.55, c * 0.4), 'eyebrow']]);
      Rv.pose(ps(idle(t), t < c + 0.25 ? { rFwd: 30, lFwd: 30 } : ps({ rFwd: 122, lFwd: 122, rUp: -18, lUp: -18, lean: 14, nod: 16 }, { bob: Math.abs(Math.sin(t * 9)) * 0.07, nod: Math.sin(t * 9) * 4 }))); face(Rv, t, [[0, 'nervous'], [c + 0.1, 'tearful'], [c + 0.45, 'sob']]);
      if (k === 0) jcam(cam, p, { lens: 44, x: 1.0, y: 3.3, z: 7.4, push: 0.6 }); else C(cam, p, [1.8, 3.2, 12.4], [1.4, 3.4, 11.4], [0, 3.7, 0.6], [0, 3.8, 0.6], 30); }; },
  // 19 — "Impress me."
  //   Blocking: Madame Stone, chin up, two words.
  //   Camera: close, locked, tiny push (lens 40).
  (S, cam) => { const E = stage(S, cam, { mode: 'finals' }); const J = stone(S, 'unimpressed');
    return (t, d) => { E.update(t); J.pose(ps(JSIT, idle(t, 0.3), talk(t, 0.8), { nod: -6 })); jcam(cam, t / d, { lens: 40, x: -1.2, y: 3.3, z: 7.2, push: 0.5 }); }; },
  // 20 — I panicked. I pointed at the skylight.
  //   Blocking: (a) Marvin close: eyes left, eyes right, a swallow. (b) his arm shoots straight up (anticipation dip first) at the round skylight high above the stage — and the fat full moon hanging in it.
  //   Camera: (a) close (lens 38); (b) low from the orchestra pit, Marvin small at the bottom, skylight + moon at the top (lens 22).
  (S, cam) => { const E = stage(S, cam, { mode: 'finals' }); const A = marvin(S, 'nervous', ML); const h = hatOn(S, HATP);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.42]); const c = d * 0.42; A.pose(ps(idle(t), k === 0 ? { turn: Math.sin(t * 7) * 22, rFwd: 24, lFwd: 24, rUp: -10, lUp: -10, bob: Math.sin(t * 20) * 0.01 } : ps(anticipate(t, c + 0.2), hit([[c, {}], [c + 0.12, { lean: 6 }], [c + 0.34, { rUp: 166, rFwd: 8, lean: -5, nod: -24 }]], t)))); face(A, t, [[0, 'nervous'], [c + 0.3, 'eager']]);
      if (k === 0) cu(cam, p, A, { lens: 38, side: 0.9, dist: 7 }); else lowCam(cam, p); }; },
  // 21 — "For my next trick, the moon will disappear!"
  //   Blocking: arm still up, Marvin sells it to the back row: chest out, free hand sweeping, huge voice. (b) close: showman's grin, already regretting it.
  //   Camera: (a) low pit angle with the moon overhead, push (lens 22); (b) close 3/4 (lens 36).
  (S, cam) => { const E = stage(S, cam, { mode: 'finals' }); const A = marvin(S, 'cheese', ML); const h = hatOn(S, HATP);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.56]); A.pose(ps(idle(t), talk(t, 1), { rUp: 166, rFwd: 8, lean: -5, nod: k ? 0 : -8 }, hit([[0, { lUp: 0 }], [0.5, { lUp: 70, lFwd: 20 }], [d * 0.56, { lUp: 40 }]], t))); face(A, t, [[0, 'cheese'], [d * 0.8, 'fakesmile']]);
      if (k === 0) lowCam(cam, p, { k: 1.6 }); else cu(cam, p, A, { lens: 36, side: 1.3, dist: 7.6, up: 0.5 }); }; },
  // 22 — It was a joke. I tapped my hat anyway.
  //   Blocking: (a) a big stage laugh and a wink to the judge. (b) the wand comes down — tap — on the brim (0.25 s into b): the hat jumps, and a column of pink sparks goes straight up toward the skylight.
  //   Camera: (a) close (lens 36); (b) tight on the hat from the table's side, tilting up with the sparks (lens 32).
  (S, cam) => { const E = stage(S, cam, { mode: 'finals' }); const A = marvin(S, 'haha', [1.5, 0, -0.9], 30); const h = hatOn(S, HATP); const w = wand(S); const z = zap(S, 70); const au = aura44(S, 80, PINK);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.42]); const c = d * 0.42, tp = c + 0.25; if (k === 1) A.root.rotation.y = 78 * D; A.pose(ps(idle(t), k === 0 ? { rFwd: 40, lUp: 30, bob: Math.abs(Math.sin(t * 10)) * 0.05, tilt: 5 } : ps(anticipate(t, tp - 0.1), hit([[c, { rFwd: 60 }], [tp - 0.1, { rFwd: 114, rUp: 8 }], [tp, { rFwd: 76, lean: 6 }], [tp + 0.3, { rFwd: 60, lean: -6 }]], t)))); face(A, t, [[0, 'haha'], [c * 0.7, 'wink'], [tp + 0.1, 'stunned']]); inHand(w, A, 'R', 1.3);
      z(t, HTOP, tp, 1.5); h.userData.twitch(t, sm(t, tp, tp + 0.1)); h.userData.glow(sm(t, tp, tp + 0.1)); au(t * 2.4, [HTOP[0], HTOP[1], HTOP[2]], sm(t, tp, tp + 0.2), 0.8, 15, 0.7);
      if (k === 0) cu(cam, p, A, { lens: 36, side: 1.2, dist: 7 }); else { C(cam, p, [8.6, 3.6, 4.8], [8.2, 3.2, 4.4], [3.6, 3.9, -1.4], [3.4, 6.6, -1.5], 30); shake(cam, t, tp, 0.6, 0.3); } }; },
  // 23 — The moon went out, like a lamp.   (HOOK = part b)
  //   Blocking: (a) through the skylight: the moon flickers twice and goes dark; Marvin, arm sinking, stares up. (b) SCALE, outside: the huge moon over The Bijou stutters — on, off, on — and winks out in a ring of pink sparks. The crowd on the pavement looks up. Only stars.
  //   Camera: (a) low pit angle (lens 22); (b) low and wide from across the street, theatre below, moon above, slow push (lens 20).
  (S, cam) => { const T1 = new THREE.Group(), T2 = new THREE.Group(); S.add(T1, T2); T1.position.x = 600; const E = stage(T1, cam, { mode: 'finals' }); const A = marvin(T1, 'eager', ML); const h = hatOn(T1, HATP); const E2 = street(T2, cam, { crowd: 36 }); S.userData.look = 'night'; const ring = burst44(S, 90, PINK); const fl = new THREE.PointLight(PINK, 0, 500, 1.2); S.add(fl);
    return (t, d) => { const [k, p] = seg(t, d, [0.42]); const c = d * 0.42; T1.visible = k === 0; T2.visible = k === 1; useEnv(S, k ? T2 : T1); E.update(t); E2.update(t);
      const fk = (t0) => { const u = t - t0; return u < 0 ? 1 : u < 0.08 ? 0.15 : u < 0.2 ? 1 : u < 0.3 ? 0.1 : u < 0.42 ? 0.9 : u < 0.5 ? 0 : -1; };
      if (k === 0) { const f = fk(0.25); E.moon.userData.lit(Math.max(0, f)); E.moon.visible = f >= 0; A.pose(ps(idle(t), { rUp: lerp(166, 40, sm(t, 0.5, c)), nod: -26, lean: -5 })); face(A, t, [[0, 'eager'], [0.4, 'stunned']]); h.userData.glow(0.7); h.userData.twitch(t, 0.4); C(cam, p, [600 + 0.6, 4.2, 36], [600 + 0.5, 4.4, 34.8], [600, 6.0, 0], [600, 7.4, 0], 26); }
      else { const t0 = c + 0.35; const f = fk(t0); E2.moon.userData.lit(Math.max(0, f)); E2.moon.visible = f >= 0; E2.look(sm(t, c, c + 0.4)); ring(t, F55.moon, t0 + 0.5, { speed: 70, size: 16, life: 1.3, grav: 0 }); fl.position.set(F55.moon[0], F55.moon[1], F55.moon[2] + 30); fl.intensity = f < 0 ? 0 : 0;
        C(cam, p, [7, 1.4, 40], [6.2, 1.5, 37.5], [-5, 40, -30], [-6, 44, -40], 20); shake(cam, t, t0 + 0.5, 0.7, 0.4); } }; },
  // 24 — The crowd went wild. For about a minute.
  //   Blocking: from the stage: the whole house on its feet, arms up, roaring — Madame Stone alone sits still in the foreground. Then (55 %) the cheer dies: arms come down, every face tilts up at the empty skylight.
  //   Camera: from the stage over the footlights, drifting sideways (lens 22).
  (S, cam) => { const E = stage(S, cam, { mode: 'finals', moon: false }); const J = stone(S, 'unimpressed');
    return (t, d) => { E.update(t); const q = d * 0.55; E.cheer(1 - sm(t, q, q + 0.35)); E.lookUp(sm(t, q + 0.1, q + 0.6)); J.pose(ps(JSIT, idle(t, 0.3), { nod: -sm(t, q + 0.2, q + 0.7) * 22 })); face(J, t, [[0, 'unimpressed'], [q + 0.5, 'suspicious']]);
      C(cam, t / d, [3.4, 4.6, 3.2], [1.4, 4.8, 3.6], [0, 2.4, 24], [0, 2.6, 24], 22); }; },
  // 25 — Then the phone rang. It was two astronauts.
  //   Blocking: (a) the red phone on the judge's desk rattles in its cradle. (b) deep space, the Earth below: two astronauts adrift, one with a phone pressed to his helmet, the other pointing at the nothing under their boots.
  //   Camera: (a) tight on the phone (lens 40); (b) medium on the two, slow drift (lens 28).
  (S, cam) => { const T1 = new THREE.Group(), T2 = new THREE.Group(); S.add(T1, T2); T2.position.set(0, 900, 0); const E = stage(T1, cam, { mode: 'finals', moon: false, house: 30 }); const ph = deskPhone55(T1); ph.position.set(0.2, 1.22, 11.4); ph.rotation.y = Math.PI; const E2 = space(T2, cam); const P = [0, 1].map(i => mk(T2, ASTRO(i), 'astro' + i, i ? 'appalled' : 'nervous', [i ? 3.0 : -3.0, 0, 0], i ? -24 : 24)); P.forEach(a => { if (a.blob) a.blob.visible = false; }); const hp = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.6, 0.1), new THREE.MeshStandardMaterial({ color: 0x1c1c22 })); T2.add(hp); const akl = new THREE.PointLight(0xfff4e0, 90, 40, 1.4); akl.position.set(1, 3.5, 8); T2.add(akl); S.userData.look = 'night';
    return (t, d) => { const [k, p] = seg(t, d, [0.4]); T1.visible = k === 0; T2.visible = k === 1; useEnv(S, k ? T2 : T1); E.update(t); E2.update(t); ph.userData.handset.position.y = 0.5 + Math.abs(Math.sin(t * 38)) * 0.12; ph.userData.handset.rotation.z = Math.sin(t * 44) * 0.12; ph.position.x = 0.2 + Math.sin(t * 50) * 0.03;
      P.forEach((a, i) => { a.root.position.y = Math.sin(t * 0.9 + i * 2) * 0.35; a.root.rotation.z = Math.sin(t * 0.6 + i) * 0.12; }); P[0].pose(ps(idle(t), { rFwd: 128, rUp: 24, lUp: 30, rLeg: 12, lLeg: -10 })); P[1].pose(ps(idle(t, 1, 2), { rFwd: 60, rUp: -10, lUp: 60 + Math.sin(t * 7) * 20, nod: 22, rLeg: -14, lLeg: 16 }));
      const h = pinky(P[0], 'R'); T2.worldToLocal(h); hp.position.set(h.x + 0.1, h.y + 0.1, h.z + 0.2);
      if (k === 0) C(cam, p, [1.8, 3.0, 7.4], [1.5, 2.9, 7.9], [0.2, 1.6, 11.4], [0.2, 1.6, 11.4], 34); else C(cam, p, [1.2, 903.4, 13.5], [0.6, 903.6, 12.4], [0, 902.9, 0], [0, 903.0, 0], 28); }; },
  // 26 — They had been standing on it.
  //   Blocking: SCALE. Pull back: two tiny suits and one flag on a pole, hanging in an enormous starry gap, the blue Earth filling the bottom of the frame. They look down between their boots. One shrugs.
  //   Camera: wide pull-back (creep -1), slow roll of the figures (lens 20).
  (S, cam) => { const E2 = space(S, cam); S.userData.creep = -1; const P = [0, 1].map(i => mk(S, ASTRO(i), 'astro' + i, i ? 'appalled' : 'blank', [i ? 3.6 : -3.6, 0, 0], i ? -24 : 24)); P.forEach(a => { if (a.blob) a.blob.visible = false; }); const fp = new THREE.Group(); S.add(fp); const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 6, 6), new THREE.MeshStandardMaterial({ color: 0xd0d4da, metalness: 0.8 })); pole.position.y = 3; const fg = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.6, 0.05), new THREE.MeshStandardMaterial({ color: 0xf2c21e })); fg.position.set(1.35, 5.1, 0); fp.add(pole, fg); fp.position.set(7.2, -0.6, -2);
    return (t, d) => { E2.update(t); P.forEach((a, i) => { a.root.position.y = Math.sin(t * 0.9 + i * 2) * 0.35; a.root.rotation.z = Math.sin(t * 0.6 + i) * 0.14; }); fp.rotation.z = -0.2 + Math.sin(t * 0.5) * 0.05; P[0].pose(ps(idle(t), { nod: 34, rUp: 20, lUp: 20, rLeg: 10, lLeg: -8 })); P[1].pose(ps(idle(t, 1, 2), hit([[0, { nod: 30 }], [d * 0.5, { nod: 30 }], [d * 0.5 + 0.3, { ...POSES.shrug, nod: 0, turn: 30 }]], t), { rLeg: -12, lLeg: 14 }));
      C(cam, t / d, [3, 4, 22], [5, 6, 34], [1.5, 0, 0], [1.5, -3, 0], 20); }; },
  // 27 — "Bring it back by midnight."
  //   Blocking: Madame Stone, on her feet behind the desk now, one finger levelled at the stage.
  //   Camera: low from the stage, she towers; push (lens 34).
  (S, cam) => { const E = stage(S, cam, { mode: 'finals', moon: false }); const J = stone(S, 'stern', [0, -1.5, 13.3], 180);
    return (t, d) => { E.update(t); J.pose(ps(idle(t, 0.4), talk(t, 0.9), anticipate(t, 0.3), hit([[0, { rFwd: 20 }], [0.3, { rFwd: 92, rUp: 4, lean: 8 }]], t), { lUp: 16 })); face(J, t, [[0, 'stern'], [d * 0.6, 'scold']]);
      C(cam, t / d, [2.2, 1.2, 7.4], [1.8, 1.4, 8.2], [0, 2.9, 13.3], [0, 3.0, 13.3], 34); }; },
  // 28 — "Or I tell the world it was you."
  //   Blocking: (a) she leans over the desk on both fists, quietly. (b) Marvin, alone in the spotlight, the red LIVE light on his face; a gulp you can see.
  //   Camera: (a) close on the judge (lens 42); (b) close on Marvin, slight high angle (lens 38).
  (S, cam) => { const E = stage(S, cam, { mode: 'finals', moon: false }); const J = stone(S, 'stern', [0, -1.5, 13.3], 180); const A = marvin(S, 'worried'); const h = hatOn(S, HATP); const red = new THREE.PointLight(0xff2a1a, 0, 22, 1.5); red.position.set(-3, 4.2, 5); S.add(red);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.55]); J.pose(ps(idle(t, 0.3), talk(t, 0.7), { rFwd: 42, lFwd: 42, lean: 14, nod: -4 })); red.intensity = k ? 30 + Math.sin(t * 8) * 8 : 0;
      A.pose(ps(idle(t), { rFwd: 30, lFwd: 30, rUp: -12, lUp: -12, lean: -4 }, hit([[d * 0.75, { nod: 0 }], [d * 0.75 + 0.15, { nod: 9, bob: -0.05 }], [d * 0.75 + 0.4, { nod: 0 }]], t))); face(A, t, [[0, 'worried'], [d * 0.72, 'terror']]);
      if (k === 0) C(cam, p, [1.4, 2.6, 7.4], [1.1, 2.7, 8.0], [0, 2.9, 13.0], [0, 2.9, 13.0], 40); else cu(cam, p, A, { lens: 38, side: -1.0, dist: 7, up: 0.9 }); }; },
  // 29 — I tried every magic word I knew.
  //   Blocking: the dressing room, 11:40 on the clock. Marvin in front of the hat on its little table, wand going like a conductor's baton — a jab, a swirl, a two-handed plea — each one producing a sad grey puff.
  //   Camera: 3/4 across the hat at his face, the bulb mirror soft behind (lens 28).
  (S, cam) => { const E = dress(S, cam); const A = marvin(S, 'frazzled', [-0.9, 0, -2.4], 78); const h = hatOn(S, D55.hat); const w = wand(S); const pf = burst44(S, 16, 0xb8b0c8); const pgs = dressPigeons(S, 4);
    return (t, d) => { E.update(t); const b = d / 3; const i = Math.min(2, Math.floor(t / b)); A.pose(ps(idle(t), hit([[0, { rFwd: 60 }], [0.22, { rFwd: 104, rUp: 10, lean: 8 }], [b, { rFwd: 70, rUp: 60 }], [b + 0.22, { rFwd: 96, rUp: -20, lean: 10 }], [2 * b, { rFwd: 100, lFwd: 100, rUp: -10, lUp: -10, lean: 4 }], [2 * b + 0.22, { rFwd: 112, lFwd: 112, lean: 14, nod: 10 }]], t))); face(A, t, [[0, 'frazzled'], [b, 'furious'], [2 * b, 'puppyeyes']]); inHand(w, A, 'R', 1.3);
      pf(t - i * b, [D55.hat[0], 4.3, D55.hat[2]], 0.22, { speed: 2.4, size: 0.5, life: 0.5, up: 1.5, grav: 0 }); pgs.forEach((g, j) => g.userData.update(t, 'peck', j * 1.7));
      C(cam, t / d, [1.8, 4.2, 5.8], [1.4, 4.2, 5.0], [0.8, 3.7, -2.4], [0.8, 3.8, -2.4], 22); }; },
  // 30 — I got one more pigeon.
  //   Blocking: pop — a pigeon rises out of the hat and steps onto the brim (0.3 s), coos, and joins the four already perched round the room. Marvin doesn't even blink.
  //   Camera: closer on the hat and the pigeon, Marvin deadpan behind (lens 32).
  (S, cam) => { const E = dress(S, cam); const A = marvin(S, 'unimpressed', [-0.9, 0, -2.4], 78); const h = hatOn(S, D55.hat); const pg = pigeon(S, { s: 1.7 }); const z = zap(S, 30); const pgs = dressPigeons(S, 4);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), { rFwd: 30, lFwd: 10, tilt: -4 }, glook(A, [D55.hat[0], 4.6, D55.hat[2]], 0.5))); face(A, t, [[0, 'unimpressed'], [d * 0.7, 'flat']]); const u = sm(t, 0.05, 0.3); pg.scale.setScalar(1.7 * hn([[0.05, 0.1], [0.3, 1]], t)); pg.userData.update(t, t > 0.4 ? 'walk' : 'fly'); pg.position.set(D55.hat[0] + u * 0.9, 2.6 + 1.2 + Math.sin(u * Math.PI) * 0.9 + u * 0.3, D55.hat[2] + u * 0.6); pg.rotation.y = 0.5; z(t, [D55.hat[0], 4.3, D55.hat[2]], 0.05, 0.7); pgs.forEach((g, j) => g.userData.update(t, 'peck', j * 1.7));
      C(cam, t / d, [2.2, 4.4, 4.8], [2.0, 4.4, 4.0], [1.0, 4.1, -2.4], [0.9, 4.1, -2.4], 24); }; },
  // 31 — That's when I noticed my hat.
  //   Blocking: the hat gives one small hop on its own (30 %). Marvin's head turns slowly toward it; he leans in, eyes narrowing.
  //   Camera: push in past Marvin's shoulder onto the hat (lens 34).
  (S, cam) => { const E = dress(S, cam); const A = marvin(S, 'flat', [-0.9, 0, -2.4], 78); const h = hatOn(S, D55.hat); const pgs = dressPigeons(S, 5);
    return (t, d) => { E.update(t); const hp = d * 0.3; h.userData.twitch(t, sm(t, hp, hp + 0.06) * (1 - sm(t, hp + 0.3, hp + 0.4))); h.userData.glow(0.6 * sm(t, hp, hp + 0.06) * (1 - sm(t, hp + 0.3, hp + 0.6))); A.pose(ps(idle(t), { lean: sm(t, hp + 0.2, d) * 14, tilt: sm(t, hp + 0.2, d) * 6 }, look(lookAt(A, [D55.hat[0], 3.6, D55.hat[2]]), sm(t, hp + 0.1, hp + 0.5) * 0.8))); face(A, t, [[0, 'flat'], [hp + 0.2, 'eyebrow'], [d * 0.75, 'suspicious']]); pgs.forEach((g, j) => g.userData.update(t, 'peck', j * 1.7));
      C(cam, t / d, [1.4, 4.4, 5.4], [1.9, 4.0, 3.0], [1.0, 3.8, -2.4], [1.9, 3.6, -2.4], 28); }; },
  // 32 — Every trick, it twitched. Every trick, pink sparks.
  //   Blocking: (a) tight on the hat: it shivers, hops, shivers. (b) a puff of pink sparks from the mouth of the hat lights Marvin's face pink: suspicion → open-mouthed.
  //   Camera: (a) macro on the hat (lens 40); (b) close on Marvin over the hat's brim (lens 36).
  (S, cam) => { const E = dress(S, cam); const A = marvin(S, 'suspicious', [-0.9, 0, -2.4], 80); const h = hatOn(S, D55.hat); const z = zap(S, 60); const au = aura44(S, 50, PINK);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.5]); const c = d * 0.5; h.userData.twitch(t, k ? 0.5 : 0.4 + Math.max(0, Math.sin(t * 5)) * 0.9); h.userData.glow(k ? 0.9 : 0.3); z(t, [D55.hat[0], 4.3, D55.hat[2]], c + 0.1, 1.2); au(t, [D55.hat[0], 4.2, D55.hat[2]], k ? 1 : 0, 0.9, 4, 0.5);
      A.pose(ps(idle(t), { lean: 14, tilt: 5 }, hit([[c + 0.1, {}], [c + 0.3, { lean: -6, rUp: 20, lUp: 20 }]], t), look(lookAt(A, [D55.hat[0], 3.8, D55.hat[2]]), 0.8))); face(A, t, [[0, 'suspicious'], [c + 0.18, 'gasp']]);
      if (k === 0) C(cam, p, [3.0, 4.2, 3.4], [2.8, 4.0, 2.6], [2.4, 3.5, -2.4], [2.4, 3.5, -2.4], 36); else cu(cam, p, A, { lens: 36, dist: 7.6, side: -1.0, up: 0.5 }); }; },
  // 33 — And carrot crumbs. I don't eat carrots.
  //   Blocking: (a) top-down on the star cloth: orange crumbs all round the hat and one carrot end with small, neat bite marks. (b) Marvin holds the carrot end up to his nose, baffled — then looks, slowly, at the hat.
  //   Camera: (a) high angle, drifting (lens 40); (b) close 3/4 (lens 36).
  (S, cam) => { const E = dress(S, cam); const A = marvin(S, 'confused', [-0.9, 0, -2.4], 60); const h = hatOn(S, [D55.hat[0] + 0.3, 0, D55.hat[2] - 0.3]); const om = new THREE.MeshStandardMaterial({ color: 0xf2802a, roughness: 0.6 }); const cr = [...Array(22)].map((_, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.05, 0.07), om); m.position.set(D55.hat[0] - 0.9 + Math.sin(i * 2.4) * 0.5 + (i % 5) * 0.08, 2.63, D55.hat[2] + 0.7 + Math.cos(i * 1.3) * 0.45); m.rotation.y = i; S.add(m); return m; }); const stub = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.11, 0.5, 10), om); S.add(stub);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.45]); const c = d * 0.45;
      if (k === 0) { stub.position.set(D55.hat[0] - 0.8, 2.72, D55.hat[2] + 0.8); stub.rotation.set(0, 0, Math.PI / 2); A.pose(ps(idle(t), { lean: 10, nod: 16 })); C(cam, p, [1.9, 6.6, 0.4], [1.7, 6.2, 0.2], [1.7, 2.6, -1.9], [1.6, 2.6, -1.9], 40); }
      else { A.pose(ps(idle(t), { rFwd: 112, rUp: -22, nod: 6 }, look(lookAt(A, [D55.hat[0], 3.6, D55.hat[2]]), sm(t, d * 0.75, d * 0.9) * 0.8))); face(A, t, [[0, 'confused'], [d * 0.78, 'suspicious']]); const hp = pinky(A, 'R'); stub.position.set(hp.x, hp.y + 0.25, hp.z); stub.rotation.set(0, 0, 0); h.userData.twitch(t, sm(t, d * 0.8, d * 0.85) * 0.6); cu(cam, p, A, { lens: 36, side: 1.4, dist: 7.2 }); } }; },
  // 34 — So I climbed into my own hat.
  //   Blocking: the hat on the floor, glowing pink. Marvin swings a leg over the brim, hops in (40 %) — and drops straight down out of sight, far deeper than a hat, cape and one glove last. Pink flash.
  //   Camera: low and wide from the rug, slight push (lens 26).
  (S, cam) => { const E = dress(S, cam); const A = marvin(S, 'determined', [-2.6, 0, 0.2], 90); const h = hat55(S, 1.2); h.position.set(0.2, 0, 0.2); const z = zap(S, 80); const au = aura44(S, 40, PINK); allow(S, ['marvin', 'hat']);
    return (t, d) => { E.update(t); const j = d * 0.4, f = j + 0.3; const x = lerp(-2.6, 0.2, sm(t, j - 0.25, f)); const y = t < f ? Math.sin(ramp(t, j - 0.25, f) * Math.PI) * 3.0 + ramp(t, j - 0.25, f) * 2.2 : 2.2 - (t - f) * 14; const s = t < f ? 1 : Math.max(0.2, 1 - (t - f) * 2.4); A.root.scale.setScalar(s); place(A, x, Math.max(-4, y), 0.2, 90 - sm(t, j, f) * 90); A.root.visible = y > -3.5;
      A.pose(ps(anticipate(t, j - 0.2, 1.6), hit([[0, { rLeg: 0 }], [j - 0.3, { rLeg: 50, lean: 6 }], [j, { rLeg: 20, lLeg: 20, rUp: 30, lUp: 30 }], [f, { rUp: 150, lUp: 150 }]], t))); face(A, t, [[0, 'determined'], [f - 0.05, 'whoa']]);
      h.userData.glow(0.6 + sm(t, f, f + 0.2) * 0.4); h.userData.twitch(t, sm(t, f, f + 0.1) * (1 - sm(t, d * 0.9, d))); z(t, [0.2, 2.4, 0.2], f + 0.1, 1.5); au(t, [0.2, 2.2, 0.2], 1, 1.2, 5, 0.5);
      C(cam, t / d, [3.4, 1.6, 6.2], [3.0, 1.8, 5.8], [-0.8, 3.0, 0.2], [-0.4, 2.6, 0.2], 18); shake(cam, t, f + 0.1, 0.5, 0.3); }; },
];
// a few pigeons perched round the dressing room (they pile up)
function dressPigeons(S, n) { const spots = [[7.0, 1.98, -6.2, -0.6], [-1.0, 8.5, -7.7, 0.2], [-8.2, 5.72, -2.4, 1.3], [6.2, 1.98, -6.6, 0.4], [-3.4, 2.92, -6.6, 0.3]]; return spots.slice(0, n).map(([x, y, z, r]) => { const g = pigeon(S, { s: 1.5 }); g.position.set(x, y, z); g.rotation.y = r; const base = g.position.y; const up = g.userData.update; g.userData.update = (t, m, sd) => { up(t, m, sd); g.position.y = base; }; return g; }); }
