// Episode 055 (I Made the Moon Disappear) — lines 35–67: inside the hat, Clive, the twist, carrying the moon, the roof, the new poster, the sun.
import * as THREE from 'three';
import { idle, walk, D, camPath as C, seg, hit, talk, lookAt, anticipate, POSES, SIT, pinky, burst44, aura44, dust44, gravel44, trophy, bus53, hat55, moon55, card55, tub37, F55, D55, H55, B55 } from '../../engine/kit.js';
import { marvin, stone, clive, mk, crowdP, ASTRO, GLORIA, MARVIN2, CS, ps, ramp, sm, lerp, lerp3, place, cu, hw, hn, sml, shake, look, face, hold, inHand, wand, half, flasher, gloria, stage, street, dress, inHat, space, hatOn, allow, useEnv, MARVIN, PINK } from './common.js';
import { zap, wideCam, HATP, HTOP, jcam, neighborInTub } from './shots_a.js';

const CH = H55.chair, CZ = CH[2];
const SEAT = [0, H55.seat - 1.5 * CS, CZ + 0.25];                    // Clive's root when he sits in the armchair
const MP = [-0.6, 0, CZ + 3.8];                                      // Marvin's mark in front of the chair (he faces -z: ry 180)
const CSIT = { ...SIT, rFwd: 30, lFwd: 30 };
const glook = (A, p, k = 0.5) => look(lookAt(A, p), k);
// camera on Clive's face in the chair (he faces +z)
const ccu = (cam, p, A, o = {}) => cu(cam, p, A, { dist: 4.0, lens: 40, side: -0.7, up: 0.15, push: 0.4, look: 0.12, ...o });
// two-shot from the side of the aisle: Marvin on the left, Clive in the chair on the right
const twoShot = (cam, p, { lens = 20, x = 8.8, y = 3.4, push = 0.5 } = {}) => C(cam, p, [x, y, CZ + 2.0], [x - push, y + 0.1, CZ + 2.0], [0, 3.5, CZ + 2.0], [0, 3.6, CZ + 2.0], lens);
const sitClive = (S, f) => { const A = clive(S, f, SEAT, 0); return A; };
const book = (S) => { const g = new THREE.Group(); S.add(g); const b = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.9, 0.12), new THREE.MeshStandardMaterial({ color: 0xb01c2c, roughness: 0.6 })); const pg = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.82, 0.14), new THREE.MeshStandardMaterial({ color: 0xf6f0dc })); pg.position.z = 0.01; g.add(b, pg); return g; };
// the moon's way home: u 0 = just above the theatre roof, 1 = its place in the sky (overshoots a little)
const moonHome = (u) => { const a = [0, 34, -21], b = F55.moon; const e = u; return [lerp(a[0], b[0], e), lerp(a[1], b[1], e), lerp(a[2], b[2], e), lerp(0.46, 1, e)]; };

export const SHOTS_B = [
  // 35 — It was bigger inside.
  //   Blocking: SCALE. Inside the hat: a violet void, a glossy checker floor, and shelves running off to the vanishing point. Marvin drops in from the top of frame, lands in a crouch (0.5 s, dust ring), cape settling, and slowly looks up.
  //   Camera: low and wide down the aisle, the far glow of something big at the end (lens 20).
  (S, cam) => { const E = inHat(S, cam); const A = marvin(S, 'whoa', [0, 14, 2], 0); const dust = dust44(S, 18, 0xffb0e8); E.key(2, 5, 9, 3);
    return (t, d) => { E.update(t); const L = 0.5; A.root.position.y = t < L ? 14 * (1 - (t / L) ** 2) : 0; A.pose(ps(t < L ? { rUp: 140, lUp: 140, rLeg: 20, lLeg: -10 } : ps(idle(t), hit([[L, { lean: 30, nod: 20, rFwd: 40, lFwd: 40, bob: -0.5 }], [L + 0.5, { lean: 0, nod: -22, bob: 0 }]], t)))); face(A, t, [[0, 'whoa'], [L + 0.3, 'ooh']]); dust(t, [0, 0.1, 2], L, 6, 1);
      C(cam, t / d, [5, 1.3, 14], [4.4, 1.5, 13], [0, 6, -20], [0, 7, -20], 20); shake(cam, t, L, 0.6, 0.3); }; },
  // 36 — Shelves, for miles. Everything I ever vanished.
  //   Blocking: (a) from high up: the aisle between the shelves, Marvin a purple dot walking down it. (b) alongside him: he walks, turning his head from one side to the other, mouth open; playing cards drift past.
  //   Camera: (a) high crane looking down the aisle (lens 20); (b) tracking beside him at head height (lens 28).
  (S, cam) => { const E = inHat(S, cam); const A = marvin(S, 'ooh', [0, 0, 0], 180); E.key(4, 5, 0, 3);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.48]); const z = -2 - t * 3.0; place(A, k ? -1.5 : 0, 0, z, 180); A.pose(ps(walk(t, 1.5, 30), { turn: Math.sin(t * 2.4) * 44, nod: -12 })); face(A, t, [[0, 'ooh'], [d * 0.6, 'whoa']]); E.key(4, 5, z - 2, 3);
      if (k === 0) C(cam, p, [1.5, 17, 8], [1.0, 20, 4], [0, 2, -50], [0, 2, -56], 20); else C(cam, p, [4.6, 4.0, z - 6.4], [4.2, 4.1, z - 7.6], [-1.0, 4.2, z - 1.2], [-1.0, 4.2, z - 2.2], 28); }; },
  // 37 — My spoon. My car keys. My neighbor's bathtub.
  //   Blocking: three finds, three cuts: (a) one soup spoon on a shelf with a little tag; (b) car keys swinging on a hook; (c) the bathtub parked in the aisle — the neighbour still in it, still scrubbing; he gives Marvin a long, flat look.
  //   Camera: (a)(b) close on the shelf edge, drifting (lens 40); (c) medium on the tub, low (lens 28).
  (S, cam) => { const E = inHat(S, cam); const sv = new THREE.MeshStandardMaterial({ color: 0xd8dce4, metalness: 0.9, roughness: 0.2 }); const sp = new THREE.Group(); S.add(sp); const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.34, 14, 10), sv); bowl.scale.set(1, 0.35, 1.3); const hd = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.06, 1.3), sv); hd.position.z = -0.9; sp.add(bowl, hd); sp.position.set(-9.9, 4.05, -6); sp.rotation.set(0.9, 1.2, 0);
    const ky = new THREE.Group(); S.add(ky); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.03, 6, 16), sv); ky.add(ring); [[-0.12, 0xd8b050], [0.1, 0xc8ccd4]].forEach(([x, c], i) => { const k1 = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.62, 0.04), new THREE.MeshStandardMaterial({ color: c, metalness: 0.8, roughness: 0.3 })); k1.position.set(x, -0.5, 0); k1.rotation.z = x; ky.add(k1); }); const fob = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.42, 0.1), new THREE.MeshStandardMaterial({ color: 0xd8281c })); fob.position.set(0, -0.55, 0.08); ky.add(fob); ky.position.set(-9.3, 6.9, -14); ky.rotation.y = Math.PI / 2;
    const N = neighborInTub(S); N.tub.position.set(4.6, 0, -24); N.tub.rotation.y = -0.5; const A = marvin(S, 'wince', [-2.6, 0, -19], 150); E.key(-6, 6, -4, 3); E.key(-6, 8, -12, 3, 1); E.key(3, 6, -18, 3, 2);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.27, 0.58]); sp.rotation.z = Math.sin(t * 2) * 0.05; ky.rotation.z = Math.sin(t * 5) * 0.3;
      N.A.pose(ps(SIT, { rFwd: 122, rUp: 26 + Math.sin(t * 11) * 10, lFwd: 30, turn: 46 })); face(N.A, t, [[0, 'unimpressed'], [d * 0.85, 'flat']]); A.pose(ps(idle(t), hit([[d * 0.6, {}], [d * 0.6 + 0.3, { rUp: 100, rFwd: 20 }]], t), { rUp: Math.sin(t * 10) * 8 })); face(A, t, [[0, 'wince'], [d * 0.8, 'fakesmile']]);
      if (k === 0) C(cam, p, [-6.6, 4.7, -4.6], [-6.9, 4.6, -5.0], [-9.9, 4.1, -6], [-9.9, 4.1, -6], 40); else if (k === 1) C(cam, p, [-5.6, 6.8, -12.6], [-5.9, 6.7, -13], [-9.3, 6.5, -14], [-9.3, 6.5, -14], 40); else C(cam, p, [-1.4, 2.2, -13.4], [-0.8, 2.4, -14.4], [3.2, 3.0, -23], [3.4, 3.0, -23], 28); }; },
  // 38 — And on the top shelf, the moon.
  //   Blocking: SCALE. Marvin, tiny at the bottom of frame, his back to us, head going back… and back… the whole moon sitting on the top shelf above him like a bowling ball on a wardrobe, lighting everything silver.
  //   Camera: low behind Marvin, tilting up the shelf to the moon (lens 22).
  (S, cam) => { const E = inHat(S, cam); const A = marvin(S, 'ooh', [0.6, 0, -34], 170);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), { nod: -sm(t, 0, d * 0.7) * 34, lean: -sm(t, 0, d * 0.7) * 8, rUp: sm(t, d * 0.4, d * 0.8) * 20, lUp: sm(t, d * 0.4, d * 0.8) * 20 })); E.moon.rotation.y = t * 0.03;
      C(cam, t / d, [3.4, 1.3, -20], [3.0, 1.2, -21.5], [0.4, 5, -34], [0, 27, H55.moonZ], 22); }; },
  // 39 — Under it sat my rabbit, in reading glasses.
  //   Blocking: (a) under the moon shelf: a teal wing chair, a candle on a stack of books, and a small white rabbit in a plum waistcoat reading. (b) close: he finishes his line, lowers the book, and looks at us over his glasses. One ear flicks.
  //   Camera: (a) slow push down the aisle to the chair (lens 30); (b) close on Clive (lens 40).
  (S, cam) => { const E = inHat(S, cam); const Cl = sitClive(S, 'flat'); const bk = book(S); E.key(2.4, 5.4, CZ + 4.6, 1.5);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.5]); const lo = d * 0.66; Cl.pose(ps(CSIT, idle(t, 0.5), { rFwd: lerp(96, 50, sm(t, lo, lo + 0.3)), lFwd: lerp(96, 50, sm(t, lo, lo + 0.3)), rUp: -16, lUp: -16, nod: lerp(20, 4, sm(t, lo, lo + 0.3)) })); Cl.W(t, 0, 1); face(Cl, t, [[0, 'flat'], [lo + 0.25, 'unimpressed']]); const a = pinky(Cl, 'R'), b = pinky(Cl, 'L'); bk.position.set((a.x + b.x) / 2, (a.y + b.y) / 2 + 0.2, (a.z + b.z) / 2 + 0.1); bk.rotation.set(-0.5, Math.PI, 0); bk.scale.setScalar(0.8);
      if (k === 0) C(cam, p, [-1.6, 3.2, CZ + 17], [-1.0, 3.6, CZ + 11.5], [0, 4.2, CZ], [0, 4.2, CZ], 30); else ccu(cam, p, Cl, { look: 0.0 }); }; },
  // 40 — He had a wand. Well. A carrot.
  //   Blocking: (a) Clive raises his wand with a flourish: the tip glows pink and sheds sparks — it is a carrot. (b) he takes a bite out of it and chews, never breaking eye contact.
  //   Camera: (a) low 3/4 on Clive and the raised carrot (lens 34); (b) close (lens 42).
  (S, cam) => { const E = inHat(S, cam); const Cl = sitClive(S, 'smug'); const au = aura44(S, 30, PINK); E.key(2.4, 5.4, CZ + 4.6, 1.5);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.46]); const c = d * 0.46; Cl.pose(ps(CSIT, idle(t, 0.5), k === 0 ? hit([[0, { rFwd: 30 }], [0.3, { rFwd: 60, rUp: 96 }]], t) : hit([[c, { rFwd: 60, rUp: 96 }], [c + 0.3, { rFwd: 128, rUp: -24, nod: 8 }], [c + 0.6, { rFwd: 122, rUp: -24, nod: 0 }]], t), k ? { bob: Math.abs(Math.sin(t * 11)) * 0.03 * (t > c + 0.4 ? 1 : 0), mouth: t > c + 0.4 ? 1 : 0 } : {})); Cl.W(t, k ? 0.3 : 1, 1); face(Cl, t, [[0, 'smug'], [c + 0.35, 'happy']]);
      const tp = pinky(Cl, 'R'); au(t, [tp.x, tp.y + 0.6, tp.z], k ? 0 : 1, 0.4, 2.4, 0.3);
      if (k === 0) C(cam, p, [2.6, 3.4, CZ + 5.6], [2.2, 3.6, CZ + 5.0], [-0.2, 4.6, CZ + 0.2], [-0.2, 4.7, CZ + 0.2], 34); else ccu(cam, p, Cl, { lens: 42, side: -0.4 }); }; },
  // 41 — "You're late," said Clive.
  //   Blocking: Clive, flat as a pancake, tapping the arm of the chair with one paw.
  //   Camera: close on Clive, small push (lens 40).
  (S, cam) => { const E = inHat(S, cam); const Cl = sitClive(S, 'unimpressed'); E.key(2.4, 5.4, CZ + 4.6, 1.5);
    return (t, d) => { E.update(t); Cl.pose(ps(CSIT, idle(t, 0.5), talk(t, 0.9), { lFwd: 30 + Math.max(0, Math.sin(t * 10)) * 10, tilt: -5 })); Cl.W(t, 0.2, 1.6); ccu(cam, t / d, Cl, { side: 0.7 }); }; },
  // 42 — "Wait. You can talk?"
  //   Blocking: Marvin recoils a step, points with a shaking glove.
  //   Camera: close on Marvin from Clive's side (lens 36).
  (S, cam) => { const E = inHat(S, cam); const A = marvin(S, 'gasp', MP, 180); E.key(1.5, 5.6, CZ + 1.0, 1.8); E.chair.visible = false;
    return (t, d) => { E.update(t); A.pose(ps(idle(t), talk(t, 1), anticipate(t, 0.25), hit([[0, { lean: 4 }], [0.25, { lean: -10, rFwd: 92, rUp: 6 }]], t), { rUp: Math.sin(t * 30) * 2 })); face(A, t, [[0, 'gasp'], [d * 0.6, 'bugeyes']]); cu(cam, t / d, A, { lens: 36, side: -1.0, dist: 7.4 }); }; },
  // 43 — "You can't do magic. We all have problems."
  //   Blocking: (a) Clive, dry, with a small shrug of both paws. (b) the two of them: Marvin's pointing arm wilts and his shoulders drop; Clive goes back to his book.
  //   Camera: (a) close on Clive (lens 40); (b) side two-shot, Marvin left, chair right (lens 26).
  (S, cam) => { const E = inHat(S, cam); const Cl = sitClive(S, 'smug'); const A = marvin(S, 'bugeyes', MP, 180); E.key(2.4, 5.4, CZ + 4.6, 1.5); E.key(4, 5.4, CZ + 6, 2.4, 1);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.5]); const c = d * 0.5; Cl.pose(ps(CSIT, idle(t, 0.5), talk(t, 0.9), hit([[0.2, {}], [0.5, { rUp: 30, lUp: 30, rFwd: 50, lFwd: 50, tilt: 8 }], [c, { rUp: 0, lUp: 0 }]], t))); Cl.W(t, 0.2, 1); face(Cl, t, [[0, 'smug'], [d * 0.7, 'chill']]);
      A.pose(ps(idle(t), hit([[c, { rFwd: 92, lean: -8 }], [c + 0.5, { ...POSES.slump, rFwd: 0 }]], t))); face(A, t, [[0, 'bugeyes'], [c + 0.3, 'frown']]);
      if (k === 0) ccu(cam, p, Cl, { side: -0.8 }); else twoShot(cam, p); }; },
  // 44 — He had done every trick. All month.
  //   Blocking: MEMORY (warm, faded). (a) Marvin soaks up applause, arms wide — and behind him two white ears rise out of the hat on the table. (b) tight on the hat: Clive's eyes over the brim, carrot up, a pink zap; he sinks back out of sight.
  //   Camera: (a) from the house, Marvin big, the hat over his shoulder (lens 28); (b) tight on the hat (lens 40).
  (S, cam) => { const E = stage(S, cam, { house: 80 }); S.userData.look = 'flash'; const A = marvin(S, 'beam', [-1.2, 0, 1.6], 0); const h = hatOn(S, HATP); const Cl = clive(S, 'sly', [HATP[0], 0.6, HATP[2]], 0); const z = zap(S, 50); E.cheer(0.8); if (Cl.blob) Cl.blob.visible = false;
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.5]); const c = d * 0.5; const up = k === 0 ? sm(t, 0.15, 0.6) * 0.75 : sm(t, c, c + 0.2) * (1 - sm(t, d - 0.35, d - 0.1)); Cl.root.position.y = lerp(0.2, 1.95, up); Cl.pose({ rUp: 150, lUp: 150, rFwd: 10, lFwd: 10 }); Cl.W(t, k ? 1 : 0.4, 2); Cl.carrot.visible = k === 1;
      A.pose(ps(idle(t), { rUp: 138, lUp: 138, nod: -8, bob: Math.abs(Math.sin(t * 5)) * 0.05 })); z(t, [HATP[0] - 0.6, 5.4, HATP[2]], c + 0.45, 1.1);
      if (k === 0) C(cam, p, [-3.2, 3.6, 11.5], [-2.8, 3.7, 10.5], [1.6, 4.0, -0.5], [1.8, 4.0, -0.5], 28); else C(cam, p, [5.4, 4.6, 4.6], [5.2, 4.6, 4.0], [HATP[0], 4.5, HATP[2]], [HATP[0], 4.6, HATP[2]], 40); }; },
  // 45 — "Why are you helping me?"
  //   Blocking: Marvin, both palms up, almost touched.
  //   Camera: close on Marvin, push (lens 36).
  (S, cam) => { const E = inHat(S, cam); const A = marvin(S, 'confused', MP, 180); E.key(1.5, 5.6, CZ + 1.0, 1.8); E.chair.visible = false;
    return (t, d) => { E.update(t); A.pose(ps(idle(t), talk(t, 0.9), hit([[0, {}], [0.3, { rFwd: 50, lFwd: 50, rUp: 24, lUp: 24, tilt: 6 }]], t))); face(A, t, [[0, 'confused'], [d * 0.6, 'softsmile']]); cu(cam, t / d, A, { lens: 36, side: -1.0, dist: 7.4 }); }; },
  // 46 — "Helping? I've been a wizard for three hundred years."
  //   Blocking: (a) Clive rolls his eyes — "Helping?" (b) he stands up on the seat of the chair: pink motes swirl up round him, ears straight, carrot out, the moon huge on the shelf above his head.
  //   Camera: (a) close (lens 40); (b) low hero angle from the floor, Clive below, the moon above (lens 22).
  (S, cam) => { const E = inHat(S, cam); const Cl = sitClive(S, 'eyeroll'); const au = aura44(S, 80, PINK); const pl = new THREE.PointLight(PINK, 0, 24, 1.5); pl.position.set(0, 5, CZ + 2); S.add(pl); E.key(2.4, 5.4, CZ + 4.6, 1.5);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.26]); const c = d * 0.26; const st = sm(t, c - 0.05, c + 0.2); place(Cl, 0, lerp(SEAT[1], H55.seat, st), CZ + 0.25, 0);
      Cl.pose(ps(idle(t, 0.5), talk(t, 0.9), k === 0 ? CSIT : hit([[c, {}], [c + 0.35, { rUp: 60, rFwd: 70, lUp: 40, nod: -8, lean: -6 }]], t))); Cl.W(t, k ? 1 : 0.2, k ? 0.3 : 1.5); face(Cl, t, [[0, 'eyeroll'], [c, 'cocky']]); au(t, [0, H55.seat, CZ + 0.25], k ? sm(t, c, c + 0.4) : 0, 1.6, 5.5, 0.45); pl.intensity = k ? 60 : 0;
      if (k === 0) ccu(cam, p, Cl, { side: 0.6 }); else C(cam, p, [1.8, 2.2, CZ + 6.6], [1.5, 2.0, CZ + 6.0], [0, 5.4, CZ - 4], [0, 5.8, CZ - 4], 22); }; },
  // 47 — "You're not the magician, Marvin. You're the assistant."
  //   Blocking: (a) Clive levels the carrot at Marvin, kindly, like a doctor with bad news. (b) Marvin: the news arrives. His mouth opens, nothing comes out; pink light on his face. Hold.
  //   Camera: (a) over the carrot onto Clive's face (lens 38); (b) slow push on Marvin (lens 38).
  (S, cam) => { const E = inHat(S, cam); const Cl = clive(S, 'smug', [0, H55.seat, CZ + 0.25], 0); const A = marvin(S, 'confused', MP, 180); const pl = new THREE.PointLight(PINK, 9, 24, 1.5); pl.position.set(0, 5, CZ + 4); S.add(pl); E.key(2.6, 5.6, CZ + 5.2, 1.4); E.key(1.5, 5.6, CZ - 1.0, 1.6, 1);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.52]); const c = d * 0.52; E.chair.visible = k === 0; Cl.root.visible = k === 0; Cl.carrot.visible = k === 0; Cl.pose(ps(idle(t, 0.5), talk(t, 0.9), anticipate(t, 0.3), hit([[0, { rFwd: 40 }], [0.3, { rFwd: 92, rUp: 4, lean: 6 }]], t))); Cl.W(t, 0.8, 0.4); face(Cl, t, [[0, 'smug'], [d * 0.4, 'softsmile']]);
      A.pose(ps(idle(t), hit([[c, {}], [c + 0.3, { lean: -6, rFwd: 30, lFwd: 30, rUp: 14, lUp: 14 }], [d, { lean: -2, rFwd: 10, lFwd: 10 }]], t))); face(A, t, [[0, 'confused'], [c + 0.12, 'stunned'], [d + 0.25, 'blank']]);
      if (k === 0) C(cam, p, [1.6, 5.0, CZ + 5.4], [1.4, 5.0, CZ + 4.8], [0, 4.5, CZ + 0.25], [0, 4.5, CZ + 0.25], 38); else cu(cam, p, A, { lens: 38, side: -1.0, dist: 7.6, push: 1.2 }); }; },
  // 48 — I thought about it. It explained a lot.
  //   Blocking: (a) Marvin, glove on chin, eyes going up and to the side. (b) MEMORY: on stage, the hat doing all the work — sparks, a pigeon bursting out — while Marvin stands beside it, both arms presenting it: ta-daa. An assistant's pose. He had been doing it for a month.
  //   Camera: (a) close (lens 36); (b) medium from the house on the pose, push (lens 28).
  (S, cam) => { const T1 = new THREE.Group(), T2 = new THREE.Group(); S.add(T1, T2); T2.position.x = 700; const E = inHat(T1, cam); const A = marvin(T1, 'thinking', MP, 180); E.key(1.5, 5.6, CZ + 1.0, 1.8); const E2 = stage(T2, cam, { house: 80 }); const A2 = mk(T2, MARVIN, 'marvinb', 'cheese', [1.4, 0, -0.6], 20); const h = hatOn(T2, HATP); const z = zap(S, 60); E2.cheer(0.7);
    return (t, d) => { const [k, p] = seg(t, d, [0.42]); const c = d * 0.42; T1.visible = k === 0; T2.visible = k === 1; E.chair.visible = false; useEnv(S, k ? T2 : T1); S.userData.comp = k ? 1 : 1.5; E.update(t); E2.update(t);
      A.pose(ps(idle(t), hit([[0, {}], [0.3, { rFwd: 104, rUp: -34, tilt: 8, nod: -6 }]], t))); face(A, t, [[0, 'thinking']]);
      A2.pose(ps(idle(t), hit([[c, {}], [c + 0.25, { lUp: 84, lFwd: 30, rFwd: 70, rUp: -30, bodyTurn: 16, lLegOut: 14, tilt: 6 }]], t))); h.userData.twitch(t, 1); h.userData.glow(0.9); z(t, [700 + HTOP[0], HTOP[1], HTOP[2]], c + 0.3, 1.3);
      if (k === 0) cu(cam, p, A, { lens: 36, side: -1.0, dist: 7.4 }); else C(cam, p, [700 + 1.2, 3.4, 12.5], [700 + 1.6, 3.5, 11.2], [700 + 2.8, 3.6, -1], [700 + 2.9, 3.7, -1], 28); }; },
  // 49 — "Can you put the moon back?"
  //   Blocking: Marvin jabs a thumb straight up at the moon on the shelf, hopeful. Clive's ears in the foreground.
  //   Camera: over Clive's ears onto Marvin, low (lens 30).
  (S, cam) => { const E = inHat(S, cam); const Cl = clive(S, 'smug', [0, H55.seat, CZ + 0.25], 0); const A = marvin(S, 'worried', MP, 180); E.key(1.5, 5.6, CZ + 1.0, 1.8); E.chair.visible = false; Cl.root.visible = false; Cl.carrot.visible = false;
    return (t, d) => { E.update(t); A.pose(ps(idle(t), talk(t, 0.9), anticipate(t, 0.25), hit([[0, {}], [0.25, { rUp: 160, rFwd: 10, nod: -8 }]], t))); face(A, t, [[0, 'worried'], [d * 0.6, 'puppyeyes']]); Cl.pose(ps(idle(t, 0.5), { rFwd: 30 })); Cl.W(t, 0.3, 1.2);
      cu(cam, t / d, A, { lens: 32, side: -1.0, dist: 7.6, up: -1.2, look: 0.5 }); }; },
  // 50 — "Obviously. But you're carrying it."
  //   Blocking: Clive hops down off the chair (0.5 s), tucks the carrot under his arm and walks straight past Marvin without looking up. Marvin's eyes follow him, then go slowly up to the moon.
  //   Camera: side two-shot, Clive crossing left under Marvin (lens 26).
  (S, cam) => { const E = inHat(S, cam); const Cl = clive(S, 'smug', [0, H55.seat, CZ + 0.25], 0); const A = marvin(S, 'puppyeyes', [-2.4, 0, CZ + 3.8], 180); E.key(3, 5.4, CZ + 9, 3);
    return (t, d) => { E.update(t); const j = 0.5; const u = ramp(t, 0.15, j); const z = t < j ? CZ + 0.25 + u * 2.2 : CZ + 2.45 + (t - j) * 3.4; const y = t < j ? H55.seat * (1 - u) + Math.sin(u * Math.PI) * 1.2 : 0; place(Cl, 2.0 * sm(t, 0.15, 0.75), y, z, t < j ? 14 : 20);
      Cl.pose(ps(talk(t, 0.9), t < j ? { rUp: 40, lUp: 40 } : walk(t, 2.6, 30))); Cl.W(t, 0.2, 1); A.pose(ps(idle(t), glook(A, [Cl.root.position.x, 2, Cl.root.position.z], sm(t, 0, d * 0.6) * (1 - sm(t, d * 0.7, d)) * 0.9), { nod: -sm(t, d * 0.72, d) * 30 })); face(A, t, [[0, 'puppyeyes'], [d * 0.72, 'appalled']]);
      C(cam, t / d, [4.6, 2.8, CZ + 13], [4.2, 2.9, CZ + 12.2], [-0.2, 2.7, CZ + 4], [-0.2, 2.8, CZ + 4], 26); }; },
  // 51 — The moon is heavier than it looks.
  //   Blocking: SCALE. Marvin staggers up the aisle with the whole moon on his back, knees bending, arms spread under it like a waiter with a very large tray. Clive strolls in front twirling the carrot.
  //   Camera: low in front of them, backing away, the moon filling the top of frame (lens 20).
  (S, cam) => { const E = inHat(S, cam); const A = marvin(S, 'exhausted', [0, 0, -40], 0); const Cl = clive(S, 'chill', [3.4, 0, -33], 0); E.moonLight.intensity = 500; E.moon.userData.lit(0.42);
    return (t, d) => { E.update(t); const z = -40 + t * 1.5; const wob = Math.sin(t * 5.2); place(A, wob * 0.25, 0, z, 0); A.pose(ps(walk(t, 0.9, 22), { rUp: 128, lUp: 128, lean: 22, nod: 6, bob: -0.25 + wob * 0.06, bodyTilt: wob * 3 })); face(A, t, [[0, 'exhausted'], [d * 0.6, 'frazzled']]);
      E.moon.position.set(wob * 0.5, 16.0 + Math.abs(wob) * 0.25, z - 3.4); E.moon.rotation.z = wob * 0.03; E.moonLight.position.set(0, 14, z + 10); place(Cl, 3.4, 0, z + 7.5, 0); Cl.pose(ps(walk(t, 2.4, 30), { rUp: 30, rFwd: 60 })); Cl.W(t, 0.5, 1); E.key(-2, 4, z + 6, 3);
      C(cam, t / d, [-3.6, 1.2, z + 21], [-3.2, 1.3, z + 21.5], [0, 9, z], [0, 9.6, z], 20); }; },
  // 52 — At one minute to midnight, we walked on stage.
  //   Blocking: (a) the Grand Finals, a silent house. From the wings: Clive first, strutting, carrot like a cane — then Marvin behind him, carrying the hat in both hands like a butler with a tray. (b) Madame Stone looks at her watch, then over her glasses at the rabbit.
  //   Camera: (a) wide from the house aisle (lens 24); (b) from the stage on the judge (lens 38).
  (S, cam) => { const E = stage(S, cam, { mode: 'finals', moon: false }); const A = marvin(S, 'nervous', [9, 0, 0.6], -90); const Cl = clive(S, 'cocky', [6, 0, 0.9], -90); const h = hat55(S, 1); const J = stone(S, 'stern');
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.58]); const x = 8.6 - t * 3.0; place(A, x + 0.4, 0, 0.5, -90); A.pose(ps(walk(t, 1.5, 26), { rFwd: 62, lFwd: 62, rUp: -10, lUp: -10, turn: 40 })); const a = pinky(A, 'R'), b = pinky(A, 'L'); h.position.set((a.x + b.x) / 2 - 0.5, a.y - 0.2, (a.z + b.z) / 2); h.userData.glow(0.5);
      place(Cl, x - 3.4, 0, 0.9, -90); Cl.pose(ps(walk(t, 3.0, 34), { rFwd: 40, turn: 50 })); Cl.W(t, 0.5, 1);
      J.pose(ps({ ...SIT, lFwd: 38 }, idle(t, 0.3), hit([[0, { rFwd: 112, rUp: -20, nod: 20 }], [d * 0.8, { rFwd: 112, rUp: -20, nod: 20 }], [d * 0.8 + 0.25, { rFwd: 40, nod: -4 }]], t))); face(J, t, [[0, 'stern'], [d * 0.84, 'eyebrow']]);
      if (k === 0) wideCam(cam, p, { x: 5.2, z: 20, y: 3.8, ty: 3.4, tx: 2.5, lens: 24, push: 1.2 }); else jcam(cam, p, { lens: 38, x: -1.4, y: 3.2, z: 7.2, push: 0.5 }); }; },
  // 53 — Clive tapped the hat. I held on tight.
  //   Blocking: the hat on the boards, centre stage. Marvin crouches behind it gripping the brim with both gloves, eyes screwed shut. Clive, beside it, winds up and taps the brim with the carrot (40 %): a pink ring, the hat starts to shake, light pours out of it.
  //   Camera: low from the footlights, the hat big in the foreground, push (lens 28).
  (S, cam) => { const E = stage(S, cam, { mode: 'finals', moon: false }); const A = marvin(S, 'nervous', [0, 0, -1.3], 0); const Cl = clive(S, 'determined', [2.9, 0, 1.0], -72); const h = hat55(S, 1.6); h.position.set(0, 0, 1.0); const z = zap(S, 70); const au = aura44(S, 60, PINK); const pl = new THREE.PointLight(0xffd8f0, 0, 30, 1.5); pl.position.set(0, 3.4, 1.6); S.add(pl);
    return (t, d) => { E.update(t); const tp = d * 0.4; A.pose(ps(idle(t), { rFwd: 58, lFwd: 58, rUp: -6, lUp: -6, lean: 34, nod: -16, bob: -0.5 + Math.sin(t * 30) * 0.02 * sm(t, tp, tp + 0.2) })); face(A, t, [[0, 'nervous'], [tp + 0.1, 'wince']]);
      Cl.pose(ps(idle(t, 0.5), anticipate(t, tp - 0.08, 1.4), hit([[0, { rFwd: 60 }], [tp - 0.14, { rFwd: 60, rUp: 110 }], [tp, { rFwd: 84, rUp: 0, lean: 10 }], [tp + 0.3, { rFwd: 70, lean: 0 }]], t))); Cl.W(t, 1, 0.6); const k = sm(t, tp, tp + 0.15); h.userData.twitch(t, k * 1.2); h.userData.glow(k); z(t, [0, 2.6, 1.0], tp, 1.5); au(t * 1.6, [0, 2.4, 1.0], k, 1.3, 9, 0.6); pl.intensity = k * (120 + Math.sin(t * 20) * 30);
      C(cam, t / d, [0.2, 1.3, 10.2], [0.5, 1.5, 9.2], [1.1, 2.5, 0.6], [1.1, 2.9, 0.6], 26); shake(cam, t, tp, 0.5, 0.3); }; },
  // 54 — And the moon came out of my hat.
  //   Blocking: a white-pink flash (0.2 s) and the moon squeezes out of the hat like a balloon — small, then enormous — and lifts off. Marvin is thrown back on his heels, arms up; Clive just holds his carrot high, conducting it.
  //   Camera: low from the orchestra pit, tilting up with the moon (lens 20); shake.
  (S, cam) => { const E = stage(S, cam, { mode: 'finals', moon: false }); const A = marvin(S, 'terror', [0, 0, -1.3], 0); const Cl = clive(S, 'cocky', [3.4, 0, 1.4], -60); const h = hat55(S, 1.6); h.position.set(0, 0, 1.0); const mo = moon55(8, { halo: 2.6 }); mo.userData.lit(0.6); S.add(mo); const z = zap(S, 90); const pl = new THREE.PointLight(0xdce6ff, 0, 80, 1.3); S.add(pl); const fz = flasher(S);
    return (t, d) => { E.update(t); const g0 = 0.2; const s = lerp(0.05, 1, sm(t, g0, d * 0.85)); const y = 2.6 + 8 * s * 0.92 + sm(t, d * 0.4, d) * 3.5; mo.scale.setScalar(s); mo.position.set(0, y, 1.0); mo.rotation.y = t * 0.3; mo.visible = t > g0 - 0.02; pl.position.set(0, y - 2, 6); pl.intensity = 500 * s; fz(cam, Math.max(0, 1 - Math.abs(t - g0) / 0.07) * 0.9); z(t, [0, 2.6, 1.0], g0, 2);
      const b = sm(t, g0, g0 + 0.25); place(A, -3.2 * b, 0, -1.3 - 0.6 * b, 30 * b); A.pose(ps(idle(t), hit([[0, { rFwd: 58, lFwd: 58, lean: 34, bob: -0.5 }], [g0 + 0.25, { rUp: 120, lUp: 120, lean: -18, nod: -30, bob: 0 }]], t))); face(A, t, [[0, 'wince'], [g0 + 0.1, 'terror'], [d * 0.7, 'whoa']]);
      Cl.pose(ps(idle(t, 0.5), { rUp: 150, rFwd: 10, nod: -24 })); Cl.W(t, 1, 0.5); h.userData.glow(1); h.userData.twitch(t, 1 - sm(t, d * 0.6, d));
      C(cam, t / d, [1.6, 0.5, 10.6], [1.2, 0.5, 11.4], [0, 4.2, 0.6], [0, 8.6, 0.6], 20); shake(cam, t, g0, 1.4, 0.8); }; },
  // 55 — All of it. It took the roof with it.
  //   Blocking: (a) looking straight up from the pit: the moon fills the ceiling, hits it (0.3 s) — white flash — the ceiling is gone, plaster and gold rain down, stars. (b) SCALE, outside: the roof of The Bijou flips off like a lid and the moon climbs out of the building into the night; the whole street looks up.
  //   Camera: (a) low, steep up-angle, heavy shake (lens 20); (b) low and wide from across the street (lens 20).
  (S, cam) => { const T1 = new THREE.Group(), T2 = new THREE.Group(); S.add(T1, T2); T1.position.x = 600; const E = stage(T1, cam, { mode: 'finals', moon: false }); const mo = moon55(8, { halo: 2.6 }); mo.userData.lit(0.6); T1.add(mo); const gr = gravel44(S, 46); const dust = dust44(S, 20, 0xe8d8c0); const pl = new THREE.PointLight(0xdce6ff, 500, 90, 1.3); T1.add(pl); const fz = flasher(S);
    const E2 = street(T2, cam, { crowd: 40, moon: true }); S.userData.look = 'night'; const d2 = dust44(S, 26, 0xd8c8b8); const gr2 = burst44(S, 70, 0xe8d0a0);
    return (t, d) => { const [k, p] = seg(t, d, [0.42]); const c = d * 0.42; T1.visible = k === 0; T2.visible = k === 1; useEnv(S, k ? T2 : T1); E.update(t); E2.update(t); const hitT = 0.3;
      if (k === 0) { const y = 14 + t * 22; mo.position.set(0, y, 0.5); mo.rotation.y = t * 0.3; pl.position.set(0, y - 6, 6); E.roof.visible = t < hitT; fz(cam, Math.max(0, 1 - Math.abs(t - hitT) / 0.06)); gr(t * 0.9, [[600 - 4, 19, 1], [600 + 4, 19, 0], [600, 19, 4], [600 - 2, 19, -3]], t > hitT ? 1 : 0, { spread: 5, fall: 22, floor: 0 }); dust(t, [600, 17, 1], hitT, 9, 1);
        C(cam, p, [600 + 0.8, 0.5, 9.8], [600 + 0.6, 0.5, 9.4], [600, 12, 0.5], [600, 14, 0.5], 20); shake(cam, t, hitT, 2.2, 0.8); E2.moon.visible = false; }
      else { fz(cam, 0); gr(t, [[0, -50, 0]], 0); const u = t - c; const lid = sm(t, c, c + 0.5); E2.roof.position.set(lid * 16, lid * 14 - lid * lid * 4, -lid * 6); E2.roof.rotation.z = -lid * 1.1; E2.roof.rotation.x = lid * 0.3; const m = moonHome(sm(t, c - 0.05, d + 1.2) * 0.9); E2.moon.visible = true; E2.moon.position.set(m[0], m[1] - 12 * (1 - sm(t, c - 0.05, c + 0.3)), m[2]); E2.moon.scale.setScalar(m[3]); E2.moon.userData.lit(1); E2.look(1); d2(t, [0, 26, -18], c, 22, 1.4); gr2(t, [0, 27, -16], c, { speed: 26, size: 2.2, life: 1.2, up: 6, grav: 14 });
        C(cam, p, [7, 1.4, 36], [6.6, 1.5, 34.6], [-2, 22, -20], [-3, 27, -26], 20); shake(cam, t, c, 1.6, 0.7); } }; },
  // 56 — It floated up, and clicked back into place.
  //   Blocking: SCALE. The moon drifts up over the rooftops, slows, slides past its spot, backs up — click (70 %): a ring of silver, a tiny shake. The pavement erupts.
  //   Camera: low and wide, tilting up after it (lens 20).
  (S, cam) => { const E2 = street(S, cam, { crowd: 40, moon: true, roof: false }); const ring = burst44(S, 80, 0xdce6ff);
    return (t, d) => { E2.update(t); const ck = d * 0.7; const u = t < ck ? lerp(0.42, 1.045, sm(t, -0.4, ck - 0.12)) : lerp(1.045, 1, sm(t, ck - 0.12, ck)); const m = moonHome(Math.min(1.05, u)); E2.moon.position.set(m[0], m[1], m[2]); E2.moon.scale.setScalar(Math.min(1, m[3])); E2.moon.rotation.y = 0; ring(t, F55.moon, ck, { speed: 80, size: 14, life: 0.9, grav: 0 }); E2.look(1 - sm(t, ck + 0.1, ck + 0.4) * 0.5); E2.cheer(sm(t, ck + 0.05, ck + 0.3));
      C(cam, t / d, [6.6, 1.5, 34.6], [6, 1.6, 33], [-4, 30, -30], [-7, 40, -44], 20); shake(cam, t, ck, 0.6, 0.3); }; },
  // 57 — Two astronauts waved.
  //   Blocking: the surface of the moon, the Earth hanging in the black-blue sky, a yellow flag. Two astronauts, boots back on the ground, wave at us with both arms — one hops.
  //   Camera: low from the dust, slight push (lens 24).
  (S, cam) => { const E = space(S, cam, { ground: true }); const P = [0, 1].map(i => mk(S, ASTRO(i), 'astro' + i, i ? 'beam' : 'cheerful', [i ? 1.2 : -3.4, 0, -2], i ? -8 : 10));
    return (t, d) => { E.update(t); P[0].pose(ps(idle(t), { rUp: 140 + Math.sin(t * 9) * 22, lUp: 30 })); P[1].pose(ps(idle(t, 1, 2), { rUp: 140 + Math.sin(t * 8 + 1) * 20, lUp: 140 - Math.sin(t * 8 + 1) * 20 })); P[1].root.position.y = Math.max(0, Math.sin(t * 3.2)) * 1.4;
      C(cam, t / d, [-2.4, 1.6, 12.5], [-2.0, 1.8, 11.2], [-0.2, 4.4, -2], [-0.2, 4.6, -2], 24); }; },
  // 58 — Madame Stone cried. With both eyebrows.
  //   Blocking: (a) Madame Stone under the open sky where the roof was, moonlight on her face: the stone cracks — her chin goes. (b) full tears, glasses pushed up, dabbing with her scarf.
  //   Camera: (a) close from the stage, push (lens 42); (b) a little wider, the moon over her shoulder (lens 30).
  (S, cam) => { const E = stage(S, cam, { mode: 'finals', roof: false, moonPos: [34, 70, 190], moonR: 26 }); const J = stone(S, 'stern'); E.cheer(0.5);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.45]); const c = d * 0.45; J.pose(ps(JS, idle(t, 0.3), k === 0 ? { nod: -10, bob: Math.sin(t * 22) * 0.012 * sm(t, 0.3, c) } : ps({ rFwd: 124, rUp: -22, nod: 10 }, { bob: Math.abs(Math.sin(t * 9)) * 0.06, nod: Math.sin(t * 9) * 4, tilt: Math.sin(t * 4.5) * 3 }))); face(J, t, [[0, 'stern'], [c * 0.5, 'tearful'], [c + 0.1, 'sob']]);
      if (k === 0) jcam(cam, p, { lens: 42, x: 1.0, y: 3.3, z: 7.6, push: 0.7 }); else jcam(cam, p, { lens: 30, x: -2.6, y: 2.2, z: 7.8, push: 0.6, ly: 3.9 }); }; },
  // 59 — We won. Well. He won.
  //   Blocking: Marvin hoists the gold cup over his head, beaming (0–40 %). A small cough. He looks down: Clive, paw out. Marvin lowers the cup into the paws; Clive lifts it over his own head — it is nearly as big as he is.
  //   Camera: medium from the house, both in frame, push (lens 27).
  (S, cam) => { const E = stage(S, cam, { mode: 'finals', roof: false, moonPos: [-30, 130, -110], moonR: 24 }); const A = marvin(S, 'beam', [-1.4, 0, 0.8], 14); const Cl = clive(S, 'unimpressed', [2.2, 0, 1.2], -40, { wand: false }); const tr = trophy(S, [0, 0, 0]); tr.scale.setScalar(1.7); E.cheer(0.8);
    return (t, d) => { E.update(t); const g1 = d * 0.42, g2 = d * 0.7; A.pose(ps(idle(t), hit([[0, { rUp: 150, lUp: 150, nod: -10 }], [g1, { rUp: 150, lUp: 150, nod: -10 }], [g1 + 0.3, { rUp: 150, lUp: 150, nod: 18, turn: 30 }], [g2, { rFwd: 60, lFwd: 60, rUp: -16, lUp: -16, lean: 14, nod: 16, turn: 30 }], [g2 + 0.3, { rFwd: 20, lFwd: 20, lean: 0, nod: 12, turn: 30 }]], t))); face(A, t, [[0, 'beam'], [g1 + 0.15, 'flat'], [g2 + 0.2, 'fakesmile']]);
      Cl.pose(ps(idle(t, 0.5), hit([[0, { rFwd: 0 }], [g1, { rFwd: 70, nod: -20 }], [g2, { rFwd: 80, lFwd: 80, nod: -16 }], [g2 + 0.3, { rUp: 150, lUp: 150, nod: -8 }]], t))); Cl.W(t, 0, 1.4); face(Cl, t, [[0, 'unimpressed'], [g2 + 0.25, 'cocky']]);
      const a = pinky(A, 'R'), b = pinky(A, 'L'), c1 = pinky(Cl, 'R'), c2 = pinky(Cl, 'L'); const pa = [(a.x + b.x) / 2, (a.y + b.y) / 2 + 0.1, (a.z + b.z) / 2], pb = [(c1.x + c2.x) / 2, Math.max(c1.y, c2.y) + 0.05, (c1.z + c2.z) / 2]; const q = t < g2 ? pa : lerp3(pa, pb, sm(t, g2, g2 + 0.12)); tr.position.set(q[0], q[1], q[2]);
      C(cam, t / d, [-1.2, 2.5, 11.6], [-0.6, 2.7, 10.4], [0.4, 3.4, 0.8], [0.6, 3.2, 0.8], 27); }; },
  // 60 — The poster is different now.
  //   Blocking: golden hour outside The Bijou — the same spot as line 6. Marvin stands by the poster case again; the same arm comes up to present it… and stops halfway.
  //   Camera: the line-6 two-shot again (callback), low, push (lens 28).
  (S, cam) => { const E = street(S, cam, { time: 'golden', poster: 'clive' }); const A = marvin(S, 'flat', [5.4, 0, -2.6], 8, MARVIN2);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), hit([[0, {}], [0.4, { lUp: 60, lFwd: 10, turn: 24 }], [d * 0.6, { lUp: 60, turn: 24 }], [d * 0.6 + 0.4, { lUp: 20, turn: 30, nod: 6 }]], t))); face(A, t, [[0, 'flat'], [d * 0.55, 'unimpressed']]);
      C(cam, t / d, [5.6, 3.0, 8.4], [6.4, 3.4, 6.8], [7.6, 4.5, -4.5], [8.0, 4.8, -4.5], 28); }; },
  // 61 — Clive the Magnificent. And Marvin.
  //   Blocking: (a) the poster, close: CLIVE in letters a foot high over a rabbit in a hat… the camera slides down… down… to two tiny words in the corner: "and marvin". (b) Marvin, beside it, looks at us.
  //   Camera: (a) close on the poster, tilting down to the small print with a push (lens 40 → 50); (b) close on Marvin (lens 36).
  (S, cam) => { const E = street(S, cam, { time: 'golden', poster: 'clive' }); const A = marvin(S, 'flat', [5.4, 0, -2.6], 8, MARVIN2);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), { turn: 24 })); const e = sm(t / d, 0.45, 0.8); C(cam, e, [9.5, 5.6, 5.0], [9.5, 2.5, 1.2], [9.5, 5.6, -5.8], [9.5, 2.05, -5.8], 36, 48); }; },
  // 62 — I wear the sparkly vest. He pulls me out of a hat.
  //   Blocking: (a) Marvin in a gold waistcoat and a pink bow tie strikes the assistant's pose — one arm up, one leg out, teeth. (b) a top hat the size of a hot tub, centre stage: Clive, standing on the table, flicks the carrot upward and Marvin rises out of the hat (arms out, face blank) in a fountain of pink sparks. The house roars.
  //   Camera: (a) medium, low (lens 30); (b) wide from the house aisle (lens 23).
  (S, cam) => { const E = stage(S, cam, { mode: 'clive', house: 90 }); const A = marvin(S, 'fakesmile', [0, 0, 0.8], 0, MARVIN2); const Cl = clive(S, 'cocky', [B55.table[0], 2.6, B55.table[2]], -30); const h = hat55(S, 3); h.position.set(-1, 0, 0.4); h.visible = false; const z = zap(S, 90); const au = aura44(S, 70, PINK);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.42]); const c = d * 0.42; E.cheer(k ? 1 : 0.4); h.visible = k === 1; Cl.W(t, 1, 0.8);
      if (k === 0) { A.pose(ps(idle(t), anticipate(t, 0.25), hit([[0, {}], [0.25, { rUp: 150, lUp: 60, lFwd: 30, rLegOut: 22, tilt: 8, bodyTilt: -4 }]], t))); face(A, t, [[0, 'fakesmile'], [c * 0.7, 'cheese']]); Cl.pose(ps(idle(t, 0.5), { rFwd: 40 })); C(cam, p, [-1.6, 2.2, 11.4], [-1.2, 2.4, 10.4], [0.2, 3.5, 0.8], [0.2, 3.6, 0.8], 30); }
      else { const r = c + 0.35; const y = lerp(-4.6, 2.4, hn([[r, 0], [r + 0.5, 1]], t)); place(A, -1, y, 0.4, 0); A.pose(ps({ rUp: 80, lUp: 80, bob: 0 }, t > r + 0.5 ? idle(t) : {})); face(A, t, [[0, 'flat'], [r + 0.55, 'tinysmile']]); Cl.pose(ps(idle(t, 0.5), anticipate(t, r - 0.05, 1.4), hit([[c, { rFwd: 60 }], [r - 0.1, { rFwd: 30, rUp: -10, lean: 8 }], [r + 0.1, { rUp: 150, rFwd: 10, lean: -6, nod: -12 }]], t))); face(Cl, t, [[0, 'cocky'], [r + 0.3, 'beam']]); z(t, [-1, 4.8, 0.4], r, 2); au(t * 1.5, [-1, 4.6, 0.4], sm(t, r, r + 0.2), 2.6, 9, 0.6); h.userData.glow(0.8); h.userData.twitch(t, sm(t, r - 0.2, r) * (1 - sm(t, r + 0.3, r + 0.5)) * 0.3);
        wideCam(cam, p, { z: 21, y: 2.8, ty: 4.4, tx: 0.8, lens: 23, push: 1.4 }); shake(cam, t, r, 0.5, 0.3); } }; },
  // 63 — Gloria's legs still take the bus.
  //   Blocking: golden hour at the bus stop. The town bus rolls past with a pair of emerald legs riding the roof; on the pavement her top half, parked by the BUS sign, waves them off with a hanky.
  //   Camera: low from the pavement past Gloria to the passing bus, panning with it (lens 26).
  (S, cam) => { const E = street(S, cam, { time: 'golden', poster: 'clive' }); const B = bus53(S); const GL = half(mk(B.g, GLORIA, 'glegs', 'happy', [1.2, 5.58, 0], -90), 'legs'); if (GL.blob) GL.blob.visible = false; const GT = half(gloria(S, 'cheerful', [12.6, -2, 4.4], 150, 'gtop'), 'top'); const hk = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.7), new THREE.MeshStandardMaterial({ color: 0xffffff, side: THREE.DoubleSide })); S.add(hk);
    return (t, d) => { E.update(t); const x = 30 - t * 11; B.g.position.set(x, 0, 12); B.spin(x); GL.pose({ rLeg: Math.max(0, Math.sin(t * 8)) * 26, bob: Math.abs(Math.sin(t * 8)) * 0.08 }); GT.pose(ps(idle(t), { rUp: 138 + Math.sin(t * 11) * 18, rFwd: 10 }, glook(GT, [x, 6, 12], 0.7))); const hp = pinky(GT, 'R'); hk.position.set(hp.x, hp.y + 0.4, hp.z); hk.rotation.z = Math.sin(t * 11) * 0.5;
      C(cam, t / d, [7.4, 1.6, -1.6], [7.8, 1.7, -1.2], [lerp(17, 12, t / d), 3.4, 9], [lerp(16, 11, t / d), 3.5, 9], 24); }; },
  // 64 — And I can finally find your card. First try.
  //   Blocking: the volunteer from twenty years of flashbacks, arms folded. Marvin (gold waistcoat) plucks ONE card from the deck and turns it round (35 %). The volunteer's arms unfold. Jaw drops. Marvin, for once, is really proud. (b) close on his face.
  //   Camera: (a) two-shot from the house, mirror of line 8 (lens 26); (b) close on Marvin (lens 36).
  (S, cam) => { const E = stage(S, cam, { mode: 'clive', house: 70 }); const A = marvin(S, 'determined', [2.3, 0, 0.6], -50, MARVIN2); const Vl = mk(S, crowdP(2), 'vol', 'unimpressed', [-2.6, 0, 0.6], 50); const c = card55(S, 0xd8281c, 1.7);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.62]); const r = d * 0.3; E.cheer(sm(t, r + 0.5, r + 0.9) * 0.9); A.pose(ps(idle(t), anticipate(t, r - 0.05), hit([[0, { rFwd: 50, lFwd: 50, lUp: -8 }], [r, { rFwd: 112, rUp: 6, lFwd: 50, lean: 5 }]], t))); face(A, t, [[0, 'determined'], [r + 0.5, 'proud'], [d * 0.8, 'beam']]); hold(c, A, 'R', 0.4); c.rotation.set(0, -0.6, 0);
      Vl.pose(ps(idle(t, 1, 3), hit([[0, { rFwd: 60, lFwd: 60, rUp: -38, lUp: -38 }], [r + 0.25, { rFwd: 60, lFwd: 60, rUp: -38, lUp: -38 }], [r + 0.5, { rUp: 40, lUp: 40, lean: -8 }]], t))); face(Vl, t, [[0, 'unimpressed'], [r + 0.3, 'gasp'], [d * 0.7, 'starstruck']]);
      if (k === 0) C(cam, p, [-0.8, 3.4, 13.6], [-0.4, 3.5, 12.4], [0, 3.4, 0.6], [0.2, 3.4, 0.6], 26); else cu(cam, p, A, { lens: 36, side: -1.6, dist: 7.4 }); }; },
  // 65 — One problem. Clive wants a bigger finale.
  //   Blocking: the dressing room. (a) Marvin, close, glancing over his shoulder. (b) Clive stands on the little star table in front of the window, back half-turned, carrot tapping his chin, ears up; pink motes drift off him. He is looking out of the window. He is thinking.
  //   Camera: (a) close (lens 38); (b) medium on Clive on the table, Marvin soft behind (lens 32).
  (S, cam) => { const E = dress(S, cam); const A = marvin(S, 'nervous', [-2.4, 0, -3.6], 40, MARVIN2); const Cl = clive(S, 'thinking', [D55.hat[0], 2.6, D55.hat[2]], -50); const au = aura44(S, 30, PINK);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.4]); A.pose(ps(idle(t), { turn: k ? 20 : hn([[0, 0], [0.4, 34]], t), rFwd: 20, lFwd: 20, rUp: -10, lUp: -10 })); face(A, t, [[0, 'nervous'], [d * 0.5, 'worried']]);
      Cl.pose(ps(idle(t, 0.5), { rFwd: 124, rUp: -22, tilt: 8, nod: -6 })); Cl.W(t, 0.8, 0.5); face(Cl, t, [[0, 'thinking'], [d * 0.75, 'sly']]); au(t, [D55.hat[0], 2.7, D55.hat[2]], k, 0.9, 3.4, 0.35);
      if (k === 0) cu(cam, p, A, { lens: 38, side: 1.0, dist: 7 }); else C(cam, p, [-0.6, 4.0, 3.4], [-0.2, 4.0, 2.6], [1.8, 4.3, -2.6], [2.0, 4.4, -2.5], 32); }; },
  // 66 — He keeps looking at the sun.
  //   Blocking: SHADOW + SKY. The street at sunset, the low sun at the far end of it. Clive stands on the kerb, a tiny silhouette with two long ears, carrot held up at arm's length, measuring the sun between paw and tip; his shadow runs the whole length of the pavement toward us. (b) his face in the gold light: the slyest grin of the episode; the carrot tip starts to glow pink.
  //   Camera: (a) low behind him, looking down the street into the sun (lens 24); (b) close on his face from the sun side (lens 40).
  (S, cam) => { const E = street(S, cam, { time: 'golden', poster: 'clive', sun: [-17.6, 14, -1.2] }); const Cl = clive(S, 'sly', [-10, 0, 4.2], -90); Cl.root.traverse(o => { if (o.isMesh) o.castShadow = true; });
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.52]); Cl.pose(ps(idle(t, 0.5), hit([[0, { rFwd: 60 }], [0.35, { rFwd: 96, rUp: 6, tilt: 6 }]], t))); Cl.W(t, k ? sm(t, d * 0.6, d * 0.9) : 0.15, 0.5); face(Cl, t, [[0, 'thinking'], [d * 0.6, 'sly']]);
      if (k === 0) C(cam, p, [-4.4, 1.2, 5.0], [-4.9, 1.3, 4.95], [-40, 4.4, 3.2], [-40, 4.6, 3.2], 24); else cu(cam, p, Cl, { dist: 3.9, lens: 40, side: 1.0, up: 0.1, push: 0.6, look: 0.1 }); }; },
  // 67 — I've hidden the hat.
  //   Blocking: the dressing room. Marvin sits on his prop trunk with a huge innocent smile. The trunk thumps under him (35 %) — he bounces an inch; pink light leaks from under the lid. His eyes slide down, then back to us. The smile gets bigger.
  //   Camera: close, slow push, landing on his face (lens 36).
  (S, cam) => { const E = dress(S, cam); const A = marvin(S, 'fakesmile', [7.2, 0.45, -6.0], -20, MARVIN2); const pl = new THREE.PointLight(PINK, 0, 12, 1.5); pl.position.set(7.2, 1.2, -4.6); S.add(pl); const z = zap(S, 30); E.key(5, 5, -1, 1.2);
    return (t, d) => { E.update(t); const b1 = d * 0.35, b2 = d * 0.62; const bump = (t0) => { const u = t - t0; return u < 0 || u > 0.3 ? 0 : Math.sin(u / 0.3 * Math.PI); }; const bb = bump(b1) + bump(b2) * 0.7; A.pose(ps({ ...SIT, rFwd: 30, lFwd: 30, rUp: -8, lUp: -8 }, idle(t, 0.4), { bob: bb * 0.28, nod: sm(t, b1 + 0.1, b1 + 0.3) * (1 - sm(t, b2 + 0.25, b2 + 0.45)) * 16 })); face(A, t, [[0, 'fakesmile'], [b1 + 0.1, 'nervous'], [b2 + 0.3, 'cheese']]); pl.intensity = 40 * Math.max(bump(b1), bump(b2)) + 6 * sm(t, b1, d); z(t, [7.2, 1.9, -5.2], b1, 0.6);
      C(cam, t / d, [4.6, 4.2, 1.6], [5.0, 4.2, 0.4], [7.2, 4.2, -6.0], [7.2, 4.3, -6.0], 36); shake(cam, t, b1, 0.25, 0.2); shake(cam, t, b2, 0.2, 0.2); }; },
];
const JS = { ...SIT, rFwd: 38, lFwd: 38, rUp: -6, lUp: -6 };
