// Episode 064 (quiz: What Elf Would You Be?) — the loop shot (lines 1 + 44) and lines 2–14: hook, setup, the four option cards, PICK ONE.
import * as THREE from 'three';
import { idle, walk, run, D, seg, hit, track, pinky, SIT, orb44, burst44, dust44, glow44, aura44, puff58, toss62, broom64, gift64, NP64 } from '../../engine/kit.js';
import { you, elf, yeti, YP, YS, stomp, ps, ramp, sm, lerp, lv, lp, place, faceCam, hd, hp, sp, shake, rumble, face, clamp01, C, V, allow, world, FRONT, BACK, SIDE, HERO, Y0, SLP, SKP, BELT, BOX, OC, GOLD, trem, flee, inHand, ykey, headPt, clap } from './common.js';

// four option orbs circling a point
export const orbs = (S) => { const O = OC.map(c => orb44(S, c, 0.3)); return (t, c, r = 2.1, k = 1, sp_ = 2.2) => O.forEach((o, i) => { const a = t * sp_ + i * Math.PI / 2; o.g.position.set(c[0] + Math.cos(a) * r, c[1] + Math.sin(a * 0.5 + i) * 0.5, c[2] + Math.sin(a) * r * 0.55); o.g.scale.setScalar(k); }); };
// the glitter broom in YOUR right hand (held upright like a staff): carryBr(Br, Y)
export const broom = (S) => broom64(S);
export const carryBr = (Br, Y, tilt = 0.12) => { const p = pinky(Y, 'R'); Br.position.set(p.x, p.y + 1.25, p.z); Br.rotation.set(0, Y.root.rotation.y, tilt); };
export const HOLD = { rFwd: 34, rUp: 8 };   // right arm holding the broom
// a parcel carried in both arms by a walking elf
export const parcel = (S, i) => { const cols = [[0xe8303a, 0xffe070], [0x2a6ad8, 0xffffff], [0xffd23a, 0xe8303a], [0x2fb85a, 0xffffff], [0xb04ad0, 0xffe070]][i % 5]; const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.3, 1.3), new THREE.MeshStandardMaterial({ color: cols[0], roughness: 0.5 })); b.castShadow = true; g.add(b); const r1 = new THREE.Mesh(new THREE.BoxGeometry(1.54, 1.34, 0.26), new THREE.MeshStandardMaterial({ color: cols[1], roughness: 0.4 })), r2 = new THREE.Mesh(new THREE.BoxGeometry(0.26, 1.34, 1.34), r1.material); g.add(r1); g.add(r2); S.add(g); return g; };
export const CARRY = { rFwd: 66, lFwd: 66, rUp: -10, lUp: -10 };
export const carryP = (P, A) => { const a = pinky(A, 'R'), b = pinky(A, 'L'); P.position.set((a.x + b.x) / 2, (a.y + b.y) / 2 + 0.5 * (A.s || 1), (a.z + b.z) / 2); P.rotation.y = A.root.rotation.y; P.scale.setScalar(A.s || 1); };

// LOOP — the opening frame and the frame the video ends on. u = seconds relative to the cut (line 1 plays u 0 → +2.9, line 44 plays u −d → 0).
//   Blocking: backlit square at polar dusk, aurora overhead. The yeti (x 0, z −30) glares down at YOU (foreground, 3/4 back, broom in hand, trembling); he throws his arms wide and roars;
//   you look up at him, then turn your head toward us. Santa snores in the sleigh on the left. Camera: low slow crane-in from behind your shoulder, lens 20 — a scale shot against the sunset.
export const LOOP = (u0) => (S, cam) => { const E = world(S, cam, BACK); const O = yeti(S, 'rage'); const Y = you(S, 'terror', [2.5, 0, 7.5], 168); const Br = broom(S); E.key(8, 5, 15, 1.1);
  return (t, d) => { const u = u0 === 0 ? t : t - d; E.U(u + 10); O.U(u + 10, sp([[-3, YP.loom], [-0.3, YP.loom], [0.9, YP.roar]], u)); face(O, u, [[-9, 'rage'], [0.5, 'yell']]); ykey(E, O, 3);
    const turn = sm(u, -1.6, -0.6); Y.pose(ps(idle(u + 10), HOLD, { nod: -24, turn: lerp(0, 50, turn), lUp: 14, lean: -6 }, trem(u, 1))); face(Y, u, [[-9, 'gasp'], [-1.0, 'terror']]); carryBr(Br, Y);
    const p = sm(u, -3.2, 3.0); C(cam, p, [9.5, 1.3, 20.5], [8.6, 1.2, 17.8], [1.6, 7.7, -4], [1.2, 8.9, -10], 20); if (u > 0.8) rumble(cam, u, 0.6); }; };

export const SHOTS_A = [
  // 2 — Your choice decides the power you unlock.
  //   Blocking: YOU alone on the peppermint mosaic (workshop glow + tree lights behind), broom tucked under one arm, palm up; four orbs — red, blue, yellow, green — circle you; you follow them, amazed. Camera: front medium, push-in, lens 30.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'ooh', HERO, -8); const O = orbs(S); const Br = broom(S); E.key(2, 6, 16, 0.8);
    return (t, d) => { E.U(t); Y.pose(ps(idle(t), HOLD, hit([[0, { lFwd: 30 }], [0.35, { lFwd: 72, lUp: 22 }]], t), { turn: Math.sin(t * 2.2) * 26, nod: -6 })); face(Y, t, [[0, 'ooh'], [d * 0.5, 'whoa']]); carryBr(Br, Y);
      O(t + 1, [HERO[0], 6.0, HERO[2]], 2.6, sm(t, 0, 0.3) * 0.75); C(cam, t / d, [1.6, 4.9, 24], [2.0, 4.8, 22], [3, 4.2, 8], [3, 4.4, 8], 30); }; },
  // 3 — You work at the North Pole.
  //   Blocking: scale shot — the whole North Pole at polar dusk: SANTA'S WORKSHOP glowing on the left, the giant tree on the right, the sleigh and reindeer in the middle, string lights, aurora over the mountains. Elves hurry across with parcels, YOU sweep the mosaic.
  //   Camera: high crane rising from the south, lens 20.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'happy', HERO, 20); const Br = broom(S); const W = [[-20, 6, 80, 1], [10, 22, -90, 2], [-30, 16, 60, 3], [24, 12, -100, 4], [14, -22, 250, 5], [-6, 34, 0, 6], [36, 14, 200, 7], [-14, -18, 110, 0]].map(([x, z, ry, i]) => elf(S, i, 'happy', [x, 0, z], ry)); const Ps = W.map((w, i) => parcel(S, i));
    return (t, d) => { E.U(t); W.forEach((w, i) => { const a = w.root.rotation.y; w.root.position.x += Math.sin(a) * 0.03; w.root.position.z += Math.cos(a) * 0.03; w.pose(ps(walk(t + i, 0.9, 22), CARRY)); carryP(Ps[i], w); });
      Y.pose(ps(idle(t), { rFwd: 40 + Math.sin(t * 6) * 16, lFwd: 50 - Math.sin(t * 6) * 10, lUp: -14, rUp: -6, lean: 10, nod: 10, bodyTurn: Math.sin(t * 6) * 10 })); carryBr(Br, Y, 0.3); C(cam, t / d, [12, 15, 68], [6, 24, 60], [0, 8, -20], [0, 9, -24], 20); }; },
  // 4 — You're no hero. You just sweep glitter.
  //   Blocking: (a) YOU sweep a drift of gold glitter across the mosaic; two elves stride past with big parcels and don't even look; (b) close: you lean on the broom and shrug at us — no magic, just a broom.
  //   Camera: (a) 3/4 front low, lens 26; (b) front close-up, lens 34.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'chill', HERO, 10); const Br = broom(S); const gl = aura44(S, 50, GOLD), bu = burst44(S, 30, GOLD); const A1 = elf(S, 1, 'stern', [-3, 0, 3.4], 90), A2 = elf(S, 4, 'happy', [-7.6, 0, 3.0], 90); const P1 = parcel(S, 0), P2 = parcel(S, 3); E.key(4, 4, 16, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.52]); E.U(t); const sw = Math.sin(t * 7);
      Y.pose(ps(idle(t), k === 0 ? { rFwd: 44 + sw * 18, lFwd: 54 - sw * 10, lUp: -16, rUp: -6, lean: 12, nod: 12, bodyTurn: sw * 12 } : hp([[d * 0.52, HOLD], [d * 0.66, { ...HOLD, lUp: 40, lFwd: 40, tilt: 9 }]], t))); face(Y, t, [[0, 'chill'], [d * 0.52, 'flat'], [d * 0.84, 'happy']]); carryBr(Br, Y, k === 0 ? 0.34 + sw * 0.1 : 0.12);
      [A1, A2].forEach((a, i) => { a.root.position.x = (i ? -7.6 : -3) + t * 4.2; a.pose(ps(walk(t + i, 1.1, 26), CARRY)); carryP(i ? P2 : P1, a); }); gl(t, [HERO[0] + 1.6, 0.1, HERO[2] + 2.2], 1, 1.6, 1.6, 0.3); bu(t, [HERO[0] + 1.6, 0.3, HERO[2] + 2.4], 0.45, { speed: 3, size: 0.35, life: 0.7, up: 1 });
      if (k === 0) C(cam, q, [9.5, 2.6, 17.6], [8.8, 2.8, 16.6], [2.6, 3.2, 8], [2.8, 3.4, 8], 26); else faceCam(cam, q, hd(Y), 10, { dist: 8.8, lens: 34, side: 0.5, push: 0.7, look: 0.1, up: -0.3 }); }; },
  // 5 — Then, on Christmas Eve, the mountain starts to shake,
  //   Blocking: (a) the pass between the peaks: a dark storm boils up, snow slides off the pines, the string lights swing; (b) on the mosaic YOU stop sweeping and turn toward the mountains, puzzled, then alarmed; behind you Santa snores on.
  //   Camera: (a) long push toward the pass, rumble; (b) close-up from the mountain side, lens 32.
  (S, cam) => { const E = world(S, cam, { ...FRONT, storm: 0.2 }); const Y = you(S, 'happy', HERO, -160); const Br = broom(S); const pf = [0, 1, 2, 3].map(() => puff58(S, 0xe8eeff, 18)); E.key(1, 5, 2, 1.1);
    return (t, d) => { const [k, q] = seg(t, d, [0.54]); E.U(t); E.storm(0.2 + sm(t, 0, d * 0.6) * 0.8); E.g.position.y = Math.sin(t * 47) * 0.05 * sm(t, 0.2, 1.2); pf.forEach((p, i) => p(t, [[-60, 14, -44], [56, 13, -50], [-20, 13, -56], [34, 15, -62]][i], 0.4 + i * 0.35, 7, 1.0));
      Y.pose(ps(idle(t), HOLD, hp([[d * 0.54, { nod: 10 }], [d * 0.7, { nod: -10, lean: -6, lUp: 20 }]], t), trem(t, k * 0.7))); face(Y, t, [[0, 'happy'], [d * 0.62, 'suspicious'], [d * 0.86, 'gasp']]); carryBr(Br, Y);
      if (k === 0) { C(cam, q, [2, 6, 6], [1.5, 9, -8], [0, 26, -200], [0, 30, -200], 34); rumble(cam, t, 0.4 + q * 1.2); } else { C(cam, q, [-0.6, 4.4, 1.2], [-0.2, 4.5, 2.0], [3, 4.6, 8], [3, 4.7, 8], 32); rumble(cam, t, 0.5); } }; },
  // 6 — and a giant yeti stomps out of the storm.
  //   Blocking: beyond the square the yeti strides out of the storm cloud between the pines — horns first, then the furious blue face, arms swinging — snow exploding at each footfall. YOU (foreground, back to us, small) stagger backward; an elf sprints across with a parcel.
  //   Camera: low on the mosaic looking up past the reindeer, lens 24, rumble + a shake on each stride.
  (S, cam) => { const E = world(S, cam, { ...BACK, storm: 1 }); const O = yeti(S, 'rage', [0, 0, -84]); const Y = you(S, 'terror', [6.6, 0, 13], 180); const Br = broom(S); const N = elf(S, 2, 'terror', [-14, 0, 2], 90); const d1 = dust44(S, 24, 0xf4f8ff), d2 = dust44(S, 24, 0xf4f8ff), d3 = dust44(S, 24, 0xf4f8ff);
    return (t, d) => { E.U(t); const z = lerp(-84, -44, sm(t, -0.3, d + 0.3)); place(O, 0, 0, z); O.U(t, YP.loom, stomp(t)); face(O, t, [[0, 'rage'], [d * 0.6, 'yell']]); ykey(E, O, 3.4);
      d1(t, [-2.5, 0.5, -66], 0.72, 12, 1.0); d2(t, [2.5, 0.5, -56], 1.43, 12, 1.0); d3(t, [-2.5, 0.5, -48], 2.14, 12, 1.0);
      place(Y, 6.6, 0, lerp(13, 15.2, sm(t, 0.3, d))); Y.pose(ps(idle(t), HOLD, { lean: -12, nod: -26, lUp: 50 }, trem(t, 1.2), { rLeg: Math.sin(t * 9) * 16, lLeg: -Math.sin(t * 9) * 16 })); face(Y, t, [[0, 'gasp'], [0.4, 'terror']]); carryBr(Br, Y);
      place(N, -14 + t * 11, 0, 2, 90); N.pose(flee(t, 1.5)); C(cam, t / d, [5.5, 2.3, 28], [5.2, 2.1, 26], [0.6, 9, -40], [0.6, 12, -44], 24); rumble(cam, t, 0.5); shake(cam, t, 0.72, 1.4, 0.5); shake(cam, t, 1.43, 1.4, 0.5); shake(cam, t, 2.14, 1.6, 0.5); }; },
  // 7 — One stomp, and Christmas is over.
  //   Blocking: (a) ground level: a neat stack of presents in the snow — his huge foot comes down on it: flat boxes, flying ribbons, a ring of snow; (b) low hero angle on his face: an evil grin as he points a claw at the sleigh.
  //   Camera: (a) ground-level, lens 24, hard shake; (b) worm's-eye push on the face, lens 30.
  (S, cam) => { const E = world(S, cam, SIDE); const O = yeti(S, 'evil', [2.5, 0, -30]); const G_ = [[-1.4, 0, 2.2], [1.3, 0, 2.6], [0, 0, 1.6]].map(([x, y, s], i) => { const g = gift64(S, { w: s, h: s * 0.9, d: s, paper: undefined }); g.userData.set({ lid: 1, paper: 1, ribbon: 1, bow: 1 }); g.position.set(x, 0, -27.2 - i * 1.4); return g; }); G_[2].position.set(0, 2.3, -28); const bits = toss62(S, 16, [0xe8303a, 0xffe070, 0x3ad26a], 0.3), du = dust44(S, 30, 0xf4f8ff);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.U(t); const tH = 0.62; const up = 1 - sm(t, tH - 0.3, tH); O.U(t, k === 0 ? ps(YP.stand, { rLeg: 58 * up, lean: -4 * up }) : ps(sp([[d * 0.5, YP.stand], [d * 0.72, { rFwd: 78, rUp: -34, lUp: 30, lean: 8, nod: 20 }]], t))); face(O, t, [[0, 'rage'], [d * 0.5, 'evil']]); ykey(E, O, 2.8);
      const sq = t >= tH ? 0.06 : 1; G_.forEach(g => { g.scale.set(1 + (1 - sq) * 0.5, sq, 1 + (1 - sq) * 0.5); if (sq < 1) g.position.y = 0; }); bits(t, [0, 0.5, -28], [0, 5, -18], tH, { arc: 6, spread: 9, life: 0.8, bounce: 0.6 }); du(t, [0, 0.4, -28], tH, 10, 0.9);
      if (k === 0) { C(cam, q, [7.5, 1.2, -17.5], [7.0, 1.3, -18.5], [0, 2.4, -28], [0, 2.0, -28], 24); shake(cam, t, tH, 2.2, 0.6); } else { const h = hd(O); C(cam, q, [h[0] + 5, h[1] - 12, h[2] + 24], [h[0] + 4, h[1] - 10, h[2] + 21], [h[0], h[1] - 0.5, h[2] + 2], [h[0], h[1], h[2] + 2], 30); } }; },
  // 8 — And Santa is fast asleep in the sleigh.
  //   Blocking: (a) the loaded sleigh: Santa slumped in the seat, snoring, Zs floating up; the three reindeer stare up at something huge, ears back — and the yeti's shadow slides over them; (b) close: Santa's sleeping face, a happy little smile.
  //   Camera: (a) 3/4 front past the lead reindeer, lens 26, slow push; (b) high 3/4 close-up over the sleigh's side, lens 36.
  (S, cam) => { const E = world(S, cam, { ...BACK, sun: [20, 66, -220] }); const O = yeti(S, 'evil', [-6, 0, -40]); E.key(-4, 6, -1, 1.3);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); const st = sm(t, 0.4, 1.3); place(O, -6, Math.sin(st * Math.PI) * 1.0, lerp(-40, -30, st)); O.U(t, YP.loom, { rLeg: Math.sin(st * Math.PI) * 40 }); E.sleigh.userData.deer.forEach((dr, i) => { dr.userData.busy = true; dr.userData.pose({ nod: -26 - sm(t, 0.5, 1.2) * 10, turn: 62 + i * 8, legs: [0, 0, 0, 0].map((_, j) => Math.sin(t * 22 + j * 2 + i) * 5 * sm(t, 0.8, 1.4)) }); }); E.U(t);
      if (k === 0) { C(cam, q, [5.5, 3.2, 3.6], [4.6, 3.4, 2.6], [-8, 3.4, -7], [-8.6, 3.8, -7], 26); shake(cam, t, 1.3, 1.5, 0.6); } else { const h = hd(E.santa); C(cam, q, [h[0] + 5.6, h[1] - 0.5, h[2] + 3.0], [h[0] + 5.0, h[1] - 0.4, h[2] + 2.6], [h[0], h[1] - 0.2, h[2]], [h[0], h[1] - 0.1, h[2]], 36); } }; },
  // 9 — So, what do you do?
  //   Blocking: close-up of YOU: you look toward the sleigh, then up at the yeti, and set your jaw. Camera: front close-up push, lens 36.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'gasp', HERO, -20); const Br = broom(S); E.key(2, 6, 16, 0.9);
    return (t, d) => { E.U(t); Y.pose(ps(idle(t), HOLD, trem(t, 0.6), hp([[0, { turn: -44, nod: 4 }], [0.22, { turn: 20, nod: -22, lean: -6 }], [d * 0.7, { turn: 0, nod: -4 }]], t))); face(Y, t, [[0, 'gasp'], [d * 0.6, 'determined']]); carryBr(Br, Y);
      faceCam(cam, sm(t, 0, d), hd(Y), -20, { dist: 7.6, lens: 36, side: 0.6, push: 1.0, look: 0.5 }); }; },
  // 10 — Option A: throw a snowball at him.  (card + dots own the top 30 %: action in the lower two thirds)
  //   Blocking: YOU drop the broom, scoop up a double handful of snow, pack it, wind up like a pitcher and let fly — the snowball streaks up and out of frame toward the two giant furry legs behind you. Camera: low front 3/4, lens 24.
  (S, cam) => { const E = world(S, cam, SIDE); const O = yeti(S, 'rage'); const Y = you(S, 'determined', HERO, 28); const ball = new THREE.Mesh(new THREE.SphereGeometry(0.45, 12, 10), new THREE.MeshStandardMaterial({ color: 0xf4f8ff, roughness: 1 })); S.add(ball); E.key(8, 4, 14, 0.9);
    return (t, d) => { E.U(t); O.U(t, YP.loom); ykey(E, O); Y.pose(ps(idle(t), hp([[0, { rFwd: 40, lFwd: 40, lean: 40, nod: 20, bob: -0.5 }], [0.55, { rFwd: 70, lFwd: 70, rUp: -24, lUp: -24, lean: 6 }], [1.0, { rFwd: -60, rUp: 20, lean: -12, bodyTurn: -24, nod: -10, lFwd: 60 }], [1.35, { rFwd: 150, rUp: 6, lean: 14, bodyTurn: 20, rLeg: -18, lLeg: 22 }], [2.2, { rFwd: 110, lean: 8, bodyTurn: 10 }]], t))); face(Y, t, [[0, 'determined'], [1.0, 'furious'], [1.4, 'yell']]);
      const p = pinky(Y, 'R'); const fl = ramp(t, 1.3, 2.0); ball.visible = t > 0.4 && fl < 1; ball.position.set(lerp(p.x, -2, fl), lerp(p.y + 0.3, 26, fl) + Math.sin(fl * Math.PI) * 2, lerp(p.z, -16, fl)); C(cam, t / d, [11, 1.8, 17.5], [10.4, 2.0, 16.4], [2.8, 6.8, 6], [2.8, 7.2, 6], 24); }; },
  // 11 — Option B: stand in front of the sleigh.
  //   Blocking: seen from where the yeti is coming from: YOU sprint in from the square, skid to a stop between us and the sleigh, spin to face us and throw your arms wide; behind you Santa snores and the reindeer gape. Camera: low, pulling back a touch, lens 30.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'determined', HERO, -160); E.key(-8, 5, -22, 1.6);
    return (t, d) => { E.U(t); const w = sm(t, 0, 1.3); const x = lerp(1, -7, w), z = lerp(-1.5, -14, w); place(Y, x, 0, z, lerp(-160, -180, sm(t, 1.0, 1.4))); Y.pose(ps(w < 0.98 ? run(t, 1.6, 46) : idle(t), hp([[1.25, {}], [1.6, { rUp: 86, lUp: 86, lean: -4, rLegOut: 12, lLegOut: 12 }]], t))); face(Y, t, [[0, 'determined'], [1.4, 'furious']]);
      C(cam, t / d, [-9, 2.4, -24.5], [-9.4, 2.6, -25.5], [-7, 3.8, -12], [-7, 4.2, -12], 30); }; },
  // 12 — Option C: grab Santa's magic sack.
  //   Blocking: YOU skid up to the little dock where SANTA'S SACK sits, grab its fur collar with both hands and peer in — gold light blooms out of it onto your face. Camera: front medium, lens 30.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'eager', [-2, 0, 7], -90); E.key(-6, 5, 16, 1.0);
    return (t, d) => { E.U(t); const w = sm(t, 0, 0.8); place(Y, lerp(-2, -6.9, w), 0, lerp(7, 5.2, w), lerp(-90, -62, sm(t, 0.7, 1.2)));
      Y.pose(ps(t < 0.8 ? run(t, 1.5, 40) : idle(t), hp([[0.6, { rFwd: 30 }], [0.95, { rFwd: 100, lFwd: 100, rUp: -10, lUp: -10, lean: 16 }], [1.5, { rFwd: 104, lFwd: 104, rUp: -8, lUp: -8, lean: 24, nod: 16 }]], t))); face(Y, t, [[0, 'eager'], [1.3, 'sparkle']]);
      const gk = sm(t, 1.1, 1.8); E.sack.userData.glow(gk); E.key(-10, 6.4, 5.6, 1.6 * gk, 2, GOLD, 16); C(cam, t / d, [-5.0, 3.4, 19.6], [-5.4, 3.5, 18.2], [-8.2, 4.6, 5], [-8.2, 4.9, 5], 30); }; },
  // 13 — Option D: hide in a gift box.
  //   Blocking: at the WRAP-O-MATIC YOU sprint along the belt, arms flailing, and jump feet-first into the big open box waiting on it — only the tip of your hat sticks out, shaking. Camera: low from the square looking up at the belt, lens 26.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'terror', [43.4, 0, 8], 60); const Bx = gift64(S); Bx.position.set(...BOX); Bx.userData.set({ lid: 0 }); E.key(40, 6, 10, 1.2);
    return (t, d) => { E.U(t); const w = ramp(t, 0, 1.2), j = sm(t, 1.2, 1.9); const x = w < 1 ? lerp(43.4, 46.8, w) : lerp(46.8, BOX[0], j), z = w < 1 ? lerp(8, 3.4, w) : lerp(3.4, BOX[2], j); const y = j > 0 ? lerp(0, BOX[1] - 1.4, j) + Math.sin(j * Math.PI) * 6.4 : Math.abs(Math.sin(t * 11)) * 0.15; place(Y, x, y, z, w < 1 ? 62 : lerp(62, 0, j));
      Y.pose(j <= 0 ? flee(t, 1.3) : j < 1 ? { rUp: 150, lUp: 150, rLeg: 60, lLeg: 60 } : ps(SIT, { nod: 34, lean: 8, rFwd: 60, lFwd: 60 }, trem(t, 2))); face(Y, t, [[0, 'terror'], [1.2, 'bigmouth'], [1.9, 'scared']]);
      C(cam, t / d, [50.4, 6.8, 14.4], [49.6, 6.4, 12.8], [45.0, 4.2, -1], [45.2, 4.6, -2], 26); }; },
  // 14 — Pick one! You have five seconds.  (+5.3 s countdown: grid 0.19–0.43 and ring 0.48–0.62 over the frame, so YOU stay in the bottom third)
  //   Blocking: YOU stand on the mosaic facing us, broom in hand, looking toward the snow / the sleigh / the sack / the gift boxes, deciding; behind you the yeti looms, breathing hard, flexing his claws; Santa snores on the left.
  //   Camera: very slow orbit + push from a high-ish angle so you sit low in frame, lens 26.
  (S, cam) => { const E = world(S, cam, SIDE); const O = yeti(S, 'rage'); const Y = you(S, 'thinking', [3, 0, 10], 0); const Br = broom(S); E.key(3, 7, 18, 1.1);
    return (t, d) => { E.U(t); O.U(t, YP.loom, { rFwd: 8 + Math.max(0, Math.sin(t * 2.4)) * 10, turn: Math.sin(t * 0.5) * 6 }); face(O, t, [[0, 'rage'], [d * 0.5, 'eyebrow'], [d * 0.8, 'evil']]); ykey(E, O);
      Y.pose(ps(idle(t), HOLD, { turn: Math.sin(t * 1.3) * 36, nod: -4 + (Math.sin(t * 0.65) > 0.8 ? 14 : 0) }, t > d * 0.75 ? { lFwd: 20, lUp: 20 } : {})); face(Y, t, [[0, 'thinking'], [d * 0.35, 'suspicious'], [d * 0.7, 'determined']]); carryBr(Br, Y);
      C(cam, t / d, [6.5, 10.5, 27], [5, 9.8, 25], [3, 9.0, -2], [3, 9.4, -4], 26); }; },
];
