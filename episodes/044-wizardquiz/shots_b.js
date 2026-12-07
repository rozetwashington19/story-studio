// Episode 044 (quiz: What Wizard Would You Be?) — lines 15–43: the four paths (A Titan, B Frostbite, C the Stone Whisperer, D Skyrider) and the recap.
import * as THREE from 'three';
import { POSES, SIT, HUDDLE, idle, walk, run, D, seg, hit, track, talk, lookAt, anticipate, pinky, sitOn, wand44, teacup44, broom44, books44, orb44, burst44, aura44, gravel44, dust44, iceSpikes44, glow44, SP44 } from '../../engine/kit.js';
import { you, pip, quill, student, crowd, ps, ramp, sm, lerp, place, faceCam, hd, hold, hn, lin, sml, shake, rumble, look, face, clamp01, C, V, allow, yard, cup, FRONT, BACK, SIDE, GZ, PIPAT, YOUAT, YA, SITY, gol, GP, gadd, gmix, gtrack, gidle, glook, flee, wandIn, aimFist, RIDE, mount } from './common.js';
import { orbs } from './shots_a.js';

const RED = 0xff4a4a, BLUE = 0x6ac0ff, YEL = 0xffd23a, GRN = 0x3ad26a;
const trem = (t, k = 1) => ({ tilt: Math.sin(t * 31) * 1.6 * k, bob: Math.sin(t * 37) * 0.02 * k });
const cheer = (t, ph = 0) => ({ rUp: 150 + Math.sin(t * 9 + ph) * 12, lUp: 150 + Math.cos(t * 9 + ph) * 12, bob: Math.abs(Math.sin(t * 6 + ph)) * 0.5, nod: -18 });
const grow = (A, s) => { A.root.scale.setScalar(s); A.s = s; };
const BIG = 6.4;
const HIPS = { rUp: 38, lUp: 38, rFwd: -8, lFwd: -8 };
// path B staging: Pip, you in front of her, and the Guardian placed so its smashing fist stops right above you
const PB = [1.5, 0, 7.6], YB = [1.5, 0, 3.2];
const golB = (S, p = GP.smash) => { const G = gol(S, [8, 0, -9]); const f = aimFist(G, GP.smash, [YB[0], YB[2] + 0.4]); G.pose(p); return [G, f]; };
// path C staging: the Guardian further back, you between its feet
const GC = [0, 0, -14], YC = [0, 0, -5.5];
const sitG = (G, k) => { G.root.position.y = SITY * k; };
// broom flight helpers: quadratic path + heading
const bez = (a, b, c, q) => [0, 1, 2].map(i => (1 - q) * (1 - q) * a[i] + 2 * q * (1 - q) * b[i] + q * q * c[i]);
const fly = (A, B, p, p2, bank = 0) => { A.root.position.set(p[0], p[1], p[2]); A.root.rotation.set(0, 0, 0); A.root.rotation.order = 'YXZ'; A.root.rotation.y = Math.atan2(p2[0] - p[0], p2[2] - p[2]); A.root.rotation.x = -Math.atan2(p2[1] - p[1], Math.hypot(p2[0] - p[0], p2[2] - p[2])) * 0.6; A.root.rotation.z = bank; B.g.position.copy(A.root.localToWorld(V(0, 1.72, 0))); B.g.rotation.order = 'YXZ'; B.g.rotation.copy(A.root.rotation); };
const behind = (P, A, d = 2.5) => { P.root.rotation.order = 'YXZ'; P.root.rotation.copy(A.root.rotation); P.root.position.copy(A.root.localToWorld(V(0, 0.45, -d))); };

export const SHOTS_B = [
  // ================= A — FIGHT IT → TITAN =================
  // 15 — If you picked A, you grab the professor's wand.
  //   Blocking: (a) the wand glints on the cobbles in the foreground; YOU sprint in and stoop for it. (b) you square up to the Guardian, wand out, tip sputtering red. Camera: (a) ground level, lens 26; (b) front medium, push, lens 30.
  (S, cam) => { const E = yard(S, cam, { ...SIDE, rubble: true }); const Y = you(S, 'determined', [-8, 0, 19], 128); const Wd = wand44(S); E.key(-1, 4, 9, 14);
    return (t, d) => { const [k, q] = seg(t, d, [0.46]); E.update(t); const g = d * 0.46;
      if (k === 0) { const w = sm(t, 0, g * 0.8); place(Y, lerp(-8, -3.4, w), 0, lerp(19, 15.3, w), 128); Y.pose(ps(w < 1 ? run(t, 1.0) : idle(t), { lean: sm(t, g * 0.55, g * 0.9) * 46, rFwd: sm(t, g * 0.55, g * 0.9) * 46, nod: sm(t, g * 0.55, g * 0.9) * 18 }));
        Wd.g.position.set(-2.5, 0.12, 14.3); Wd.g.rotation.set(0, 0.6, 0); Wd.glow(0.35 + 0.15 * Math.sin(t * 12), 0xffd080); C(cam, q, [0.6, 0.55, 10.6], [0.2, 0.7, 11.2], [-2.8, 1.5, 14.8], [-3.0, 2.2, 15], 26); }
      else { const u = t - g; place(Y, ...YA, 180); Y.pose(ps(idle(t), hit([[0, { rFwd: 40, lean: 20 }], [0.3, { rFwd: 112, rUp: -6, lean: 4, lLeg: -14, rLeg: 12 }]], u))); wandIn(Wd, Y, 180, lerp(-30, 24, sm(u, 0, 0.3))); Wd.glow(0.6 + 0.4 * Math.sin(t * 26), RED);
        faceCam(cam, q, hd(Y, -0.2), 180, { dist: 8.2, lens: 30, side: 1.6, push: 1.0 }); } }; },
  // 16 — You shout the only spell you know.
  //   Blocking: YOU rear back and thrust the wand at it, yelling; the tip coughs out two weak puffs of red sparks. Camera: 3/4 from your wand side, lens 32, small push.
  (S, cam) => { const E = yard(S, cam, { ...SIDE, rubble: true }); const Y = you(S, 'determined', YA, 180); const Wd = wand44(S); const b1 = burst44(S, 26, RED), b2 = burst44(S, 26, RED); E.key(1, 5, 9, 14);
    return (t, d) => { E.update(t); Y.pose(ps(idle(t), anticipate(t, 0.42, 1.5), hit([[0, { rFwd: 100, rUp: -6 }], [0.3, { rFwd: 70, rUp: 10, lean: -10 }], [0.5, { rFwd: 128, rUp: -4, lean: 14, lUp: 40 }], [d, { rFwd: 122, rUp: -4, lean: 10, lUp: 34 }]], t), t > 0.4 ? talk(t, 1.2) : {})); face(Y, t, [[0, 'determined'], [0.4, 'yell']]);
      const f = hn([[0, 12], [0.3, -14], [0.5, 36], [d, 32]], t); wandIn(Wd, Y, 180, f); Wd.glow(0.5 + 0.5 * Math.abs(Math.sin(t * 17)), RED); const tp = Wd.tip(); b1(t, [tp.x, tp.y, tp.z], 0.52, { speed: 3.5, size: 0.45, life: 0.5 }); b2(t, [tp.x, tp.y, tp.z], 1.1, { speed: 2.5, size: 0.4, life: 0.5 });
      C(cam, t / d, [-9.6, 4.4, 8.6], [-8.8, 4.5, 9.2], [-3, 4.7, 15], [-3, 4.8, 15], 32); }; },
  // 17 — The wand backfires. Right at you.
  //   Blocking: close on YOU — the wand tip droops, curls back and points at your own nose; one eyebrow goes up; then a red flash swallows your face. Camera: front close-up, lens 34, shake on the flash.
  (S, cam) => { const E = yard(S, cam, { ...SIDE, rubble: true }); const Y = you(S, 'determined', YA, 180); const Wd = wand44(S); const b = burst44(S, 70, RED); const fl = E.key(-3, 5, 12, 0, RED, 30); const au = aura44(S, 60, RED); const T0 = 1.0;
    return (t, d) => { E.update(t); const bend = sm(t, 0.25, 0.7); Y.pose(ps(idle(t), { rFwd: 112 - bend * 14, rUp: -6, turn: bend * -6, nod: bend * 4 }, t > T0 ? { lean: -12, nod: -10, rUp: 20, lUp: 30 } : {}, t > T0 ? trem(t, 2) : {})); face(Y, t, [[0, 'determined'], [0.5, 'eyebrow'], [T0, 'stunned']]);
      wandIn(Wd, Y, 180, lerp(26, 152, bend)); Wd.glow(0.5 + bend * 0.5 + 0.3 * Math.sin(t * 40), RED); const h = hd(Y, 0); b(t, [h[0], h[1], h[2] - 0.8], T0, { speed: 9, size: 0.9 }); fl.intensity = 260 * Math.exp(-Math.max(0, t - T0) * 5) * (t > T0 ? 1 : 0); au(t, [YA[0], 0, YA[2]], sm(t, T0, T0 + 0.3), 2.2, 6);
      { const h = hd(Y, -0.1); C(cam, t / d, [h[0] + 1.0, h[1] + 0.2, h[2] - 9.4], [h[0] + 1.0, h[1] + 0.2, h[2] - 8.7], [h[0] + 1.0, h[1] - 0.2, h[2]], [h[0] + 1.0, h[1] - 0.2, h[2]], 32); } shake(cam, t, T0, 1.2); }; },
  // 18 — You start growing. And you don't stop.
  //   Blocking: (a) YOU swell — the camera has to back off and tilt up to keep your face. (b) from across the yard: you shoot up past the Guardian's shoulder, past its head; Pip, tiny, stares straight up.
  //   Camera: (a) low pull-back, lens 24; (b) low wide scale shot, lens 20, crane up.
  (S, cam) => { const E = yard(S, cam, { ...SIDE, rubble: true }); const G = gol(S); const Y = you(S, 'whoa', YA, 180); const P = pip(S, 'awe', PIPAT, 150); const au = aura44(S, 80, RED);
    return (t, d) => { const [k, q] = seg(t, d, [0.4]); E.update(t); const g = d * 0.4; const s = k === 0 ? lerp(1, 2.6, sm(t, 0, g)) : lerp(2.6, BIG, sm(t, g, d * 0.95)); grow(Y, s);
      Y.pose(ps(idle(t), { rUp: 36, lUp: 36, nod: 12, lean: -4 }, trem(t, 1.2))); face(Y, t, [[0, 'whoa'], [g, 'stunned'], [d * 0.75, 'gleeful']]); au(t, [YA[0], 0, YA[2]], 1, 2.4 * s, 6 * s, 0.4 + s * 0.12);
      G.pose(gadd(gmix(GP.roar, GP.gulp, sm(t, g, d)), gidle(t), glook(G, [YA[0], 5 * s, YA[2]]))); G.mood(1 - 1.6 * sm(t, g, d)); P.pose(ps(idle(t), { nod: -36 })); rumble(cam, t, 0.5);
      if (k === 0) C(cam, q, [-8.5, 3.4, 7], [-10, 2.6, 3], [-3, 4.4, 15], [-3, 11, 15], 24); else C(cam, q, [-60, 13, -30], [-62, 15, -31], [-2, 10, 4], [-2, 19, 4], 18); }; },
  // 19 — Now the guardian has to look up. It gulps.
  //   Blocking: (a) from up at your eye level: the Guardian, suddenly small, tips its head back, brows gone worried, hands creeping up to its chin — and gulps. (b) from its feet: YOU, enormous against the clouds, hands on hips, smug.
  //   Camera: (a) high angle down, lens 34; (b) worm's-eye up at the giant, lens 20.
  (S, cam) => { const E = yard(S, cam, { ...SIDE, rubble: true }); const G = gol(S); const Y = you(S, 'smug', YA, 180, BIG);
    return (t, d) => { const [k, q] = seg(t, d, [0.56]); E.update(t); const gt = d * 0.4, gu = Math.max(0, 1 - Math.abs(t - gt) / 0.22);
      G.pose(gadd(gmix(GP.stand, GP.gulp, sm(t, 0, 0.45)), gidle(t, 0.6), { jaw: gu * 0.7, bob: -gu * 0.5, nod: gu * 6 })); G.mood(-1); G.eyes(0.75, 0xffb040);
      Y.pose(ps(idle(t, 0.6), HIPS, { nod: 22, lean: 6 })); face(Y, t, [[0, 'smug'], [d * 0.8, 'cocky']]);
      if (k === 0) C(cam, q, [6, 27, 9], [5, 26.5, 7.5], [0, 19.6, -7.6], [0, 19.4, -7.6], 34); else C(cam, q, [3.5, 2.2, -1], [2.8, 2.6, -1.8], [-3, 22, 15], [-3, 25, 15], 20); }; },
  // 20 — You put it back on its stand.
  //   Blocking: giant YOU, standing behind the plinth and facing us, lower the stiff Guardian onto it (thud, dust), then pat it on the head, twice. Camera: low front wide, lens 20, shake on the thud.
  (S, cam) => { const E = yard(S, cam, FRONT); const G = gol(S, [0, 12, -20]); const Y = you(S, 'cocky', [0, 0, -34.5], 0, BIG); const dr = dust44(S); const T0 = 0.42;
    return (t, d) => { E.update(t); const f = Math.min(1, t / T0); G.root.position.y = lerp(11, SP44.plinthTop, f * f); G.pose(gadd(GP.statue, { nod: -20 }, t > T0 ? { bob: -0.4 * Math.exp(-(t - T0) * 9) } : {})); G.mood(-1); G.eyes(0.7, 0xffb040);
      const pat = t > T0 + 0.15 ? Math.abs(Math.sin((t - T0 - 0.15) * 11)) * 9 : 0; Y.pose(ps(idle(t, 0.5), { rFwd: lerp(96, 80, f) + pat, lFwd: t < T0 ? lerp(96, 80, f) : lerp(80, 10, sm(t, T0, T0 + 0.25)), rUp: -6, lUp: -6, nod: 24, lean: 10 })); face(Y, t, [[0, 'cocky'], [T0, 'happy']]);
      dr(t, [0, SP44.plinthTop, -20], T0, 10); shake(cam, t, T0, 1.6); C(cam, t / d, [7, 4, 16], [6, 4.6, 14], [0, 19, -24], [0, 20, -24], 18); }; },
  // 21 — You are Titan. Giant magic, unlocked!
  //   Blocking: hero shot — giant YOU in front of the castle, one fist punched at the sky, red motes streaming up; the Guardian back on its plinth, small; Pip and a crowd of students bounce and cheer at your boots.
  //   Camera: from the ground at the back of the crowd, lens 18, slow crane (scale shot + crowd; the title card sits over your chest).
  (S, cam) => { const E = yard(S, cam, FRONT); const G = gol(S, [0, SP44.plinthTop, -20]); G.pose(GP.statue); G.mood(-1); G.eyes(0.5, 0xffb040); const Y = you(S, 'cocky', [-3, 0, 2], 14, BIG); const P = pip(S, 'beam', [8, 0, 29], 195);
    const cr = [...crowd(S, 6, [-30, -6, 22, 34], { seed: 4, face: 'gleeful', ry: 170 }), ...crowd(S, 5, [13, 30, 22, 34], { seed: 6, face: 'cheerful', ry: 195, i0: 6 })]; const au = aura44(S, 110, RED);
    return (t, d) => { E.update(t); Y.pose(ps(idle(t, 0.5), anticipate(t, 0.45, 1.4), hit([[0, HIPS], [0.3, HIPS], [0.6, { rUp: 162, lUp: 40, lFwd: -8, lean: -6, nod: -6 }]], t))); face(Y, t, [[0, 'cocky'], [0.55, 'beam']]);
      au(t, [-3, 0, 2], 1, 15, 40, 1.5); P.pose(cheer(t)); cr.forEach(o => o.A.pose(cheer(t * o.k, o.ph)));
      C(cam, t / d, [-7, 1.8, 43.5], [-8, 2.6, 41.5], [-2, 29, 6], [-2, 32, 5], 18); }; },

  // ================= B — SHIELD PIP → FROSTBITE =================
  // 22 — If you picked B, you dive in front of Pip.
  //   Blocking: (a) YOU sprint across the cobbles straight at us. (b) you skid in between Pip and the Guardian and throw your arms wide; she peeks round your side. Camera: (a) low, in front of the run, lens 26; (b) front medium from its side, lens 28.
  (S, cam) => { const E = yard(S, cam, { ...SIDE, rubble: true }); const P = pip(S, 'terror', PB, 180); const Y = you(S, 'determined', [-6, 0, 14], 150); const dr = dust44(S, 14); E.key(4, 4, -3, 14);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const g = d * 0.5; const w = sm(t, 0, g + 0.15);
      place(Y, lerp(-6, YB[0], w) - Math.sin(w * Math.PI) * 2.6, 0, lerp(14, YB[2], w), lerp(150, 180, w)); const st = t > g + 0.15;
      Y.pose(st ? ps(idle(t), hit([[g + 0.15, { lean: -14 }], [g + 0.42, { rUp: 84, lUp: 84, lean: 4, nod: -18 }]], t)) : run(t, 1.25)); face(Y, t, [[0, 'determined'], [g + 0.2, 'stern']]); dr(t, [YB[0], 0, YB[2] + 1], g + 0.1, 3.5, 0.7);
      P.pose(ps(idle(t), { nod: -30 }, trem(t, 1.6), st ? { nod: 14, bodyTilt: 10, turn: -8 } : {})); face(P, t, [[0, 'terror'], [g + 0.4, 'puppyeyes']]);
      if (k === 0) C(cam, q, [5.5, 1.6, -1.5], [5.0, 1.9, -2.5], [Y.root.position.x, 4.2, Y.root.position.z], [Y.root.position.x, 4.4, Y.root.position.z], 26); else C(cam, q, [5.2, 3.0, -4.8], [4.4, 3.3, -4.2], [1.6, 4.3, 4.6], [1.6, 4.4, 4.6], 28); }; },
  // 23 — The stone fist comes down like a falling house.
  //   Blocking: (a) from behind you both: the Guardian hauls its right fist all the way up into the sky. (b) profile: the fist drops — a block of rock bigger than the two of you — and its shadow closes over you.
  //   Camera: (a) low wide looking up past your shoulders, lens 18; (b) side wide, lens 22, the fall accelerates into the cut.
  (S, cam) => { const E = yard(S, cam, { ...SIDE, rubble: true }); const [G] = golB(S, GP.fistUp); const P = pip(S, 'terror', PB, 180); const Y = you(S, 'terror', YB, 180);
    return (t, d) => { const [k, q] = seg(t, d, [0.46]); E.update(t); const g = d * 0.46; const dn = k ? Math.pow(clamp01((t - g) / (d - g)), 2.2) : 0;
      G.pose(gadd(gmix(gmix(GP.stand, GP.fistUp, sm(t, 0, g * 0.8)), GP.smash, dn), gidle(t, 0.5), { jaw: 0.8 })); G.eyes(0.85 + 0.15 * Math.sin(t * 22));
      Y.pose(ps(idle(t), { rUp: 84 + dn * 50, lUp: 84 + dn * 50, nod: -30, lean: -6 }, trem(t, 1))); P.pose(ps(idle(t), HUDDLE, { nod: 20 }, trem(t, 2))); face(Y, t, [[0, 'stern'], [g, 'terror']]);
      if (k === 0) { C(cam, q, [5.5, 1.3, 14.5], [5.0, 1.5, 13.6], [4, 13, -6], [4.5, 17, -7], 18); rumble(cam, t, 0.6); } else { C(cam, q, [-13, 2.6, 17], [-12, 3.0, 16], [4, 10, -2], [4, 8, -1], 20); rumble(cam, t, 0.5 + dn * 1.5); } }; },
  // 24 — You shut your eyes and scream, "Stop!"
  //   Blocking: close on YOU, arms thrown over your head, eyes screwed shut — then the scream; on "Stop!" everything goes white-blue. Camera: front close-up, lens 36, push; flash + shake on the word.
  (S, cam) => { const E = yard(S, cam, { ...SIDE, rubble: true }); const [G] = golB(S, GP.smash); const P = pip(S, 'terror', PB, 180); const Y = you(S, 'terror', YB, 180); const b = burst44(S, 90, 0xbfe8ff); const fl = E.key(1.5, 7, 1, 0, 0xcfeeff, 40); E.key(-1, 5.6, 1.2, 12, 0xffd8b0, 12); const T0 = 1.75;
    return (t, d) => { E.update(t); const z = sm(t, T0, T0 + 0.35); G.ice(z); E.frost(z); G.eyes(1 - 0.5 * z, z > 0.5 ? 0x8ad0ff : 0xff5a20);
      Y.pose(ps(idle(t), { rUp: 138, lUp: 138, rFwd: 22, lFwd: 22, nod: 14, lean: 8 }, trem(t, 2.2), t > T0 - 0.25 && t < T0 + 0.6 ? talk(t, 1.6) : {})); face(Y, t, [[0, 'terror'], [0.45, 'wince'], [T0 - 0.2, 'yell'], [T0 + 0.75, 'wince']]);
      P.pose(ps(idle(t), HUDDLE, trem(t, 2))); b(t, [1.5, 6.5, 2.6], T0, { speed: 12, size: 1.0, life: 1.0, grav: 0 }); fl.intensity = 320 * Math.exp(-Math.max(0, t - T0) * 3.5) * (t > T0 ? 1 : 0);
      { const h = hd(Y, -0.1); C(cam, t / d, [-4.6, 4.2, -2.0], [-3.8, 4.3, -1.3], h, h, 36); } shake(cam, t, T0, 1.4); }; },
  // 25 — Nothing hits you. It just gets cold.
  //   Blocking: YOU still braced, eyes shut; Pip crouched behind; frost creeps over the cobbles, snow motes drift up, your breath shows; the fist hangs over you, not moving. Camera: 3/4 front, slow push, lens 32.
  (S, cam) => { const E = yard(S, cam, { ...SIDE, rubble: true }); const [G] = golB(S, GP.smash); G.ice(1); G.eyes(0.5, 0x8ad0ff); E.frost(1); E.freeze(1); const P = pip(S, 'scared', PB, 180); const Y = you(S, 'wince', YB, 180); const sn = aura44(S, 90, 0xe8f6ff), br = burst44(S, 14, 0xffffff), br2 = burst44(S, 14, 0xffffff);
    return (t, d) => { E.update(t); Y.pose(ps(idle(t, 0.5), { rUp: 138, lUp: 138, rFwd: 22, lFwd: 22, nod: 14, lean: 8 }, trem(t, 1.2 + t * 0.5))); P.pose(ps(idle(t), HUDDLE, trem(t, 2.5))); face(P, t, [[0, 'scared'], [d * 0.6, 'confused']]);
      sn(t * 0.5, [1.5, 0, 5], 1, 9, 9, 0.3); const m = hd(Y, -0.5); br(t, [m[0], m[1] - 0.5, m[2] - 0.9], 0.5, { speed: 0.9, size: 0.5, life: 0.8, grav: -1 }); br2(t, [m[0], m[1] - 0.5, m[2] - 0.9], 1.5, { speed: 0.9, size: 0.5, life: 0.8, grav: -1 });
      C(cam, t / d, [-5.8, 4.2, -2.6], [-5.0, 4.3, -2.0], [1.4, 4.4, 4.6], [1.4, 4.5, 4.6], 32); }; },
  // 26 — You open one eye. The fist is solid ice.
  //   Blocking: (a) your face fills the frame: screwed shut… one eye opens. (b) from the frosted ground: the fist, an arm's length over your heads, frozen blue with icicles; you and Pip both stare up at it.
  //   Camera: (a) extreme close-up, lens 44; (b) low reveal tilting up, lens 20.
  (S, cam) => { const E = yard(S, cam, { ...SIDE, rubble: true }); const [G] = golB(S, GP.smash); G.ice(1); G.eyes(0.5, 0x8ad0ff); E.frost(1); E.freeze(1); const P = pip(S, 'scared', PB, 180); const Y = you(S, 'wince', YB, 180); const sp = burst44(S, 40, 0xdff4ff);
    return (t, d) => { const [k, q] = seg(t, d, [0.42]); E.update(t); const g = d * 0.42;
      Y.pose(ps(idle(t, 0.5), k ? { rUp: 30, lUp: 30, nod: -38, lean: -8 } : { rUp: 138, lUp: 138, rFwd: 22, lFwd: 22, nod: 14 - sm(t, g * 0.5, g) * 10 })); face(Y, t, [[0, 'wince'], [g * 0.55, 'wink'], [g, 'stunned']]);
      P.pose(ps(idle(t), k ? { nod: -38, rFwd: 30, lFwd: 30 } : HUDDLE)); face(P, t, [[0, 'scared'], [g, 'awe']]); sp(t, [1.5, 7.5, 3.6], g + 0.2, { speed: 5, size: 0.5, life: 1.4, grav: 2 });
      if (k === 0) { const h = hd(Y, -0.15); C(cam, q, [-2.6, 4.5, -0.6], [-2.3, 4.5, -0.3], h, h, 44); } else C(cam, q, [-4.2, 1.1, 9.8], [-4.8, 1.3, 10.6], [1.5, 5.2, 4.4], [1.6, 7.4, 3.6], 20); }; },
  // 27 — So is the guardian. So is the professor's tea.
  //   Blocking: (a) crane back: the whole Guardian, bent over two tiny figures, frozen glittering blue from fist to feet; ice spikes round its boots, the fountain a white lump. (b) Professor Quill tips his cup upside down — the tea stays put, a little iceberg; he taps it, unimpressed.
  //   Camera: (a) rising pull-back, lens 20 (scale shot); (b) front medium on Quill, lens 32.
  (S, cam) => { const E = yard(S, cam, { ...SIDE, rubble: true }); const [G] = golB(S, GP.smash); G.ice(1); G.eyes(0.5, 0x8ad0ff); E.frost(1); E.freeze(1); const P = pip(S, 'awe', PB, 180); const Y = you(S, 'stunned', YB, 180);
    const ic = iceSpikes44(S, [G.root.position.x, G.root.position.z], 16, 2.4, 3); ic.set(1); const Q = quill(S, 'unimpressed', [-14, 0, 26], 24); const cp = teacup44(S); cp.ice(1); E.key(-12, 5, 33, 12);
    return (t, d) => { const [k, q] = seg(t, d, [0.52]); E.update(t); Y.pose(ps(idle(t), { nod: -38, rUp: 30, lUp: 30 })); P.pose(ps(idle(t), { nod: -38 }));
      Q.pose(ps(idle(t), { rFwd: 96, rUp: -10, nod: 4, turn: -12, lFwd: 84 + Math.max(0, Math.sin(t * 9)) * 14, lUp: -30 })); face(Q, t, [[0, 'unimpressed'], [d * 0.85, 'eyeroll']]); hold(cp.g, Q, 'R', [0, 0.5, 0.15]); cp.g.rotation.set(0, 0, Math.PI);
      if (k === 0) C(cam, q, [-10, 2.6, 20], [-17, 11, 31], [4, 9, -3], [4, 8.5, -3], 20); else faceCam(cam, q, hd(Q, -0.4), 24, { dist: 7.4, lens: 32, side: -0.9, push: 0.6 }); }; },
  // 28 — You are Frostbite. Ice magic, unlocked!
  //   Blocking: hero shot — YOU face us, blow the frost off one fingertip, then fold your arms; a crown of ice spikes punches up around your boots; Pip bounces beside you; the frozen Guardian glitters over both of you.
  //   Camera: low, slow crane, lens 20 (the title card sits over the frozen Guardian's chest).
  (S, cam) => { const E = yard(S, cam, { ...SIDE, rubble: true }); const [G] = golB(S, GP.smash); G.ice(1); G.eyes(0.5, 0x8ad0ff); E.frost(1); E.freeze(1); const Y = you(S, 'smug', [-1.5, 0, 14], 6); const P = pip(S, 'beam', [3.6, 0, 15], -14);
    const ic = iceSpikes44(S, [-1.5, 14], 11, 0.72, 7), ig = iceSpikes44(S, [G.root.position.x, G.root.position.z], 16, 2.4, 3); ig.set(1); const au = aura44(S, 90, BLUE); E.key(-3, 4, 22, 16, 0xdff0ff);
    return (t, d) => { E.update(t); Y.pose(ps(idle(t), hit([[0, { rFwd: 60 }], [0.35, { rFwd: 122, rUp: -16, nod: 6 }], [d * 0.45, { rFwd: 122, rUp: -16, nod: 6 }], [d * 0.6, { rFwd: 52, lFwd: 52, rUp: -30, lUp: -30, nod: -4 }]], t))); face(Y, t, [[0, 'smug'], [d * 0.55, 'cocky']]);
      ic.set(sm(t, d * 0.42, d * 0.7)); au(t, [-1.5, 0, 14], 1, 3.2, 8, 0.5); P.pose(cheer(t)); C(cam, t / d, [-4.2, 1.5, 27], [-3.4, 2.0, 25.5], [1.2, 7.6, 6], [1.2, 8.4, 5], 20); }; },

  // ================= C — TALK TO IT → THE STONE WHISPERER =================
  // 29 — If you picked C, you walk right up to its foot.
  //   Blocking: (a) wide: the Guardian roars over the yard; YOU march straight at it, past Pip, who watches you go like you've lost your mind. (b) you stop between its boots, hands on hips, and look all the way up.
  //   Camera: (a) low wide from the side, lens 20 (tiny figure, huge thing); (b) low 3/4 beside its boot, lens 22.
  (S, cam) => { const E = yard(S, cam, { ...SIDE, rubble: true }); const G = gol(S, GC); const Y = you(S, 'stern', [-3, 0, 17], 180); const P = pip(S, 'bugeyes', PIPAT, 180); E.key(-6, 4, -1, 14);
    return (t, d) => { const [k, q] = seg(t, d, [0.47]); E.update(t); const g = d * 0.47; G.pose(gadd(GP.roar, gidle(t * 2), glook(G, [Y.root.position.x, 4, Y.root.position.z]))); G.eyes(0.85 + 0.15 * Math.sin(t * 20));
      if (k === 0) { place(Y, -3, 0, 17 - t * 5.0); Y.pose(ps(walk(t, 0.78), { lean: 4 })); P.pose(ps(idle(t), look(lookAt(P, [-3, 4, Y.root.position.z]), 1.3))); C(cam, q, [13, 1.2, 15], [12, 1.5, 14], [0, 6.5, -4], [0, 7, -5], 20); }
      else { const u = t - g, dd = d - g; const w = sm(u, 0, dd * 0.72); place(Y, lerp(-1.4, 0, w), 0, lerp(0.5, YC[2], w)); Y.pose(ps(w < 1 ? walk(t, 0.66) : idle(t), hit([[dd * 0.72, {}], [dd * 0.95, { ...HIPS, nod: -36, lean: -8 }]], u))); face(Y, t, [[0, 'stern'], [g + dd * 0.8, 'eyebrow']]);
        C(cam, q, [-9.5, 1.3, -0.5], [-8.6, 1.6, -1], [0.5, 6.4, -8], [0.5, 7.4, -8.5], 22); } }; },
  // 30 — "Hey! What is wrong with you?"
  //   Blocking: (a) from its chin looking down: YOU, tiny between the boots, jab a finger up at it and tell it off. (b) from behind you: the roar dies; the Guardian folds forward, head cocked, brows up — nobody has ever done that.
  //   Camera: (a) high angle, lens 34; (b) low wide up at it, lens 18.
  (S, cam) => { const E = yard(S, cam, { ...SIDE, rubble: true }); const G = gol(S, GC); const Y = you(S, 'scold', YC, 180); E.key(1, 8, -9, 16);
    return (t, d) => { const [k, q] = seg(t, d, [0.56]); E.update(t); const g = d * 0.56; const w = sm(t, g * 0.8, g + 0.45);
      G.pose(gadd(gmix(GP.roar, GP.peer, w), gidle(t), { roll: 13 * w, jaw: 0.3 * (1 - w) })); G.mood(1 - 1.25 * w); G.eyes(0.9);
      Y.pose(ps(idle(t), anticipate(t, 0.22), hit([[0, HIPS], [0.22, { rFwd: 150, rUp: -4, lUp: 38, nod: -40, lean: -10 }]], t), { rFwd: Math.sin(t * 13) * 5 }, t < g + 0.2 ? talk(t, 1.3) : {})); face(Y, t, [[0, 'scold'], [g + 0.3, 'stern']]);
      if (k === 0) C(cam, q, [2.2, 11.5, -10.2], [1.8, 11, -10], [0, 4.3, -5.6], [0, 4.4, -5.6], 34); else C(cam, q, [-3.5, 1.3, 2.5], [-3, 1.6, 1.6], [0, 12, -12], [0, 13, -12], 18); }; },
  // 31 — It stops. It sits down. The whole school shakes.
  //   Blocking: (a) profile: the Guardian folds its legs out either side of you and drops onto the cobbles. (b) ground level: the landing throws you a stud into the air, dust rolls out past you. (c) the whole academy from the gate: towers, flags, lanterns all jolt; students stagger.
  //   Camera: (a) side wide, lens 22; (b) low, lens 22, hard shake; (c) high wide, lens 22, shake dying away.
  (S, cam) => { const E = yard(S, cam, { ...SIDE, rubble: true }); const G = gol(S, GC); const Y = you(S, 'eyebrow', YC, 180); const dr = dust44(S, 34), dr2 = dust44(S, 20); const cr = crowd(S, 6, [-26, 26, 14, 34], { seed: 7, face: 'gasp', ry: 180 }); const T0 = 1.35;
    return (t, d) => { const [k, q] = seg(t, d, [0.36, 0.68]); E.update(t); const s = Math.min(1, Math.pow(clamp01((t - 0.25) / (T0 - 0.25)), 1.7)); G.pose(gadd(gmix(GP.peer, GP.sit, s), gidle(t, 0.5), t > T0 ? { bob: -0.5 * Math.exp(-(t - T0) * 7) * Math.cos((t - T0) * 18), lean: 5 * Math.exp(-(t - T0) * 4) } : {})); sitG(G, s); G.mood(-0.3 - 0.5 * s); G.eyes(0.8, 0xff8a30);
      const hop = t > T0 ? Math.max(0, Math.sin((t - T0) * 5.2)) * 1.5 * Math.exp(-(t - T0) * 1.2) : 0; Y.root.position.y = hop; Y.pose(ps(idle(t), { nod: -30 }, hop > 0.05 ? { rUp: 70, lUp: 70, rLeg: 24, lLeg: -18 } : HIPS)); face(Y, t, [[0, 'eyebrow'], [T0 - 0.3, 'gasp'], [T0, 'bugeyes'], [T0 + 1.3, 'frazzled']]);
      dr(t, [0, 0, -14], T0, 22, 2.0); dr2(t, [0, 0, -6], T0 + 0.1, 12, 1.5); cr.forEach((o, i) => o.A.pose(ps(idle(t, 1, i), t > T0 ? { bob: Math.abs(Math.sin((t - T0) * 7 + i)) * 0.5 * Math.exp(-(t - T0) * 1.4), bodyTilt: Math.sin((t - T0) * 9 + i) * 12 * Math.exp(-(t - T0) * 1.4), rUp: 50, lUp: 50 } : { nod: -20 })));
      const jolt = t > T0 ? Math.exp(-(t - T0) * 1.3) : 0; E.g.rotation.z = Math.sin(t * 41) * 0.006 * jolt; E.g.position.y = Math.sin(t * 33) * 0.12 * jolt;
      if (k === 0) C(cam, q, [31, 4.5, -4], [29, 5, -5], [0, 8, -10], [0, 6, -10], 22); else if (k === 1) C(cam, q, [-13, 1.5, 5], [-12, 1.8, 4], [0, 4.6, -7], [0, 5, -7], 22); else C(cam, q, [2, 8, 41], [2, 9, 43.5], [0, 18, -30], [0, 19, -30], 20);
      if (t > T0) { shake(cam, t, T0, 3.2, 1.2); rumble(cam, t, 1.6 * jolt); } }; },
  // 32 — Then it starts crying. Gravel. Actual gravel.
  //   Blocking: (a) close on its face, brows tipped up, shoulders heaving: pebbles pour out of both eyes. (b) down below, YOU shelter under your arms as gravel bounces round you — one bonks you on the head.
  //   Camera: (a) lens 36 on its face; (b) medium on you, lens 30.
  (S, cam) => { const E = yard(S, cam, { ...SIDE, rubble: true }); const G = gol(S, GC); G.pose(GP.sit); sitG(G, 1); G.mood(-1); G.eyes(0.6, 0xffa040); const Y = you(S, 'wince', YC, 180); const gv = gravel44(S, 44), gv2 = gravel44(S, 30); E.key(4, 5, -1, 14);
    return (t, d) => { const [k, q] = seg(t, d, [0.46]); E.update(t); const sob = Math.sin(t * 9); G.pose(gadd(GP.sit, { nod: 3 * sob, bob: 0.18 * sob, aR: [0, 3 * sob, 0], aL: [0, 3 * sob, 0], jaw: 0.5 + 0.3 * sob })); G.root.updateMatrixWorld(true);
      const e1 = G.head.localToWorld(V(-1.3, 2.6, 2.8)), e2 = G.head.localToWorld(V(1.3, 2.6, 2.8)); gv(t, [[e1.x, e1.y, e1.z], [e2.x, e2.y, e2.z]], sm(t, 0.15, 0.7), { spread: 0.7, fall: 13 });
      gv2(t + 0.3, [[-1.6, 11, -7.2], [1.8, 11, -6.6], [0.2, 11, -4.6]], k ? 1 : 0, { spread: 1.6, fall: 11 }); const T1 = d * 0.74, bk = Math.max(0, 1 - Math.abs(t - T1) / 0.12);
      Y.pose(ps(idle(t), { rUp: 132, lUp: 132, rFwd: 20, lFwd: 20, nod: 8 + bk * 16, lean: 6, bob: -bk * 0.15 }, trem(t, 1))); face(Y, t, [[0, 'wince'], [T1, 'dizzy'], [T1 + 0.45, 'eyeroll']]);
      if (k === 0) { const h = G.head.localToWorld(V(0, 2.6, 0)); C(cam, q, [h.x + 3.0, h.y - 6.2, h.z + 11], [h.x + 2.4, h.y - 5.6, h.z + 9.8], [h.x, h.y - 0.8, h.z + 0.8], [h.x, h.y - 0.8, h.z + 0.8], 36); } else C(cam, q, [1.6, 3.0, -10.6], [1.3, 3.2, -10.2], [0, 4.2, -5.5], [0, 4.3, -5.5], 28); }; },
  // 33 — Four hundred years, and nobody ever said hello.
  //   Blocking: (a) over your shoulder: YOU lift a hand and wave up at it; the Guardian sniffs, brows easing, three pigeons asleep on its head, and lifts two stone fingers back. (b) your face: a small real smile.
  //   Camera: (a) over-shoulder up at it, lens 24; (b) close-up, lens 36, push.
  (S, cam) => { const E = yard(S, cam, { ...SIDE, rubble: true }); const G = gol(S, GC); sitG(G, 1); G.pigeons.visible = true; const Y = you(S, 'softsmile', YC, 180); E.key(-1, 5, -10, 14);
    return (t, d) => { const [k, q] = seg(t, d, [0.52]); E.update(t); const w = sm(t, 0.3, 1.2); G.pose(gadd(GP.sit, gidle(t, 0.7), { aL: [w * 46, w * 14, w * 50 + Math.sin(t * 6) * 8 * w], nod: 4, roll: 6 * w })); G.mood(-1 + 0.9 * w); G.eyes(0.75, 0xffb850);
      Y.pose(ps(idle(t), { nod: -34, lean: -6 }, hit([[0, {}], [0.3, { rUp: 146 }]], t), { rUp: Math.sin(t * 9) * 10 })); face(Y, t, [[0, 'softsmile'], [d * 0.75, 'happy']]);
      if (k === 0) C(cam, q, [4.6, 4.4, 3.4], [4.0, 4.6, 2.6], [0, 9.5, -12], [0, 10.5, -12], 24); else faceCam(cam, q, hd(Y, 0), 180, { dist: 6.4, lens: 36, side: 1.0, push: 0.7, up: 1.6, look: -0.1 }); }; },
  // 34 — Now it carries your books.
  //   Blocking: YOU stroll toward us, hands swinging, very pleased; the Guardian plods two strides behind, your little stack of books balanced on one flat stone palm; two students gawp. Camera: low, backing away, lens 20.
  (S, cam) => { const E = yard(S, cam, { ...SIDE, rubble: true }); const G = gol(S, [4, 0, -6]); G.pigeons.visible = true; G.mood(-0.4); G.eyes(0.8, 0xffc850); const Y = you(S, 'smug', [-4, 0, 14], 0); const bk = books44(S, 4, 9); bk.scale.setScalar(2.4);
    const s1 = student(S, 1, 'gasp', [-13, 0, 20], 60), s2 = student(S, 3, 'whoa', [13.5, 0, 22], -70); E.key(-5, 5, 26, 12);
    return (t, d) => { E.update(t); place(Y, -4, 0, 14 + t * 3.6); Y.pose(ps(walk(t, 0.56), { nod: -4, bodyTurn: 4 })); G.root.position.z = -6 + t * 3.2; const wk = G.walk(t, 0.75, 18); G.pose({ ...wk, aL: [62, 4, 58], nod: 16, turn: -8 }); G.root.updateMatrixWorld(true);
      const p = G.palmL.getWorldPosition(V(0, 0, 0)); bk.position.set(p.x, p.y + 1.6, p.z + 0.4); [s1, s2].forEach((s, i) => s.pose(ps(idle(t, 1, i), look(lookAt(s, [4, 14, G.root.position.z]), 1), { rUp: 20, lUp: 20 })));
      C(cam, t / d, [-9.5, 1.8, 33], [-9.8, 2.0, 35], [0, 8.5, 6], [0, 8.8, 8], 20); if (Math.sin(t * 2.9 * 0.75) ** 2 > 0.96) rumble(cam, t, 1.2); }; },
  // 35 — You are the Stone Whisperer. Golem command, unlocked!
  //   Blocking: hero shot — the Guardian strides down the yard with YOU riding its shoulder, one arm pointing the way; golden motes rise round it, pigeons on its head; Pip and the students run alongside cheering.
  //   Camera: low in front of its path, lens 20, slow crane (scale shot; the title card sits over its chest).
  (S, cam) => { const E = yard(S, cam, { ...SIDE, rubble: true }); const G = gol(S, [0, 0, -12]); G.pigeons.visible = true; G.mood(-0.5); G.eyes(1, 0xffd040); const Y = you(S, 'cocky', [0, 0, 0], 0); const P = pip(S, 'gleeful', [-9, 0, 12], 160);
    const cr = [...crowd(S, 3, [-22, -13, 8, 22], { seed: 2, face: 'gleeful', ry: 150 }), ...crowd(S, 3, [11, 22, 8, 22], { seed: 8, face: 'cheerful', ry: 205, i0: 3 })]; const au = aura44(S, 110, YEL); E.key(8, 20, 4, 30, 0xffe2c0, 30);
    return (t, d) => { E.update(t); G.root.position.z = -12 + t * 1.5; G.pose(gadd(G.walk(t, 0.55, 14), { nod: 6, aR: [0, 10, 20] })); G.root.updateMatrixWorld(true); const sh = G.torso.localToWorld(V(6.9, 9.25, 0.4)); Y.root.position.set(sh.x, sh.y - 1.5, sh.z);
      Y.pose(ps(SIT, idle(t, 0.6), anticipate(t, 0.5), hit([[0, { rFwd: 30 }], [0.5, { rFwd: 96, rUp: -6, lean: 6 }], [d * 0.55, { rFwd: 96, rUp: -6, lean: 6 }], [d * 0.7, { rUp: 158, rFwd: 0, lean: -4 }]], t))); face(Y, t, [[0, 'cocky'], [d * 0.62, 'beam']]);
      au(t, [0, 0, G.root.position.z], 1, 9, 28, 1.2); P.pose(cheer(t)); cr.forEach(o => o.A.pose(cheer(t * o.k, o.ph)));
      C(cam, t / d, [-8, 2.0, 30], [-7, 2.8, 28], [2.6, 13, -8], [2.8, 14, -6], 20); }; },

  // ================= D — RUN AND HIDE → SKYRIDER =================
  // 36 — If you picked D, you run.
  //   Blocking: YOU bolt for the BROOMS shed, arms windmilling over your head; Pip, still stuck in the Guardian's path, turns her whole head to watch you leave. Camera: tracking beside the sprint, lens 28.
  (S, cam) => { const E = yard(S, cam, { ...SIDE, rubble: true }); const G = gol(S); const Y = you(S, 'terror', YOUAT, 104); const P = pip(S, 'terror', PIPAT, 180);
    return (t, d) => { E.update(t); G.pose(gadd(GP.roar, gidle(t * 2))); const x = -8 + t * 11.5; place(Y, x, 0, 18, 72); Y.pose(flee(t, 1.55)); face(Y, t, [[0, 'terror'], [d * 0.6, 'yell']]);
      P.pose(ps(idle(t), look(lookAt(P, [x, 4, 16]), 1.4), trem(t, 0.5))); face(P, t, [[0, 'terror'], [d * 0.45, 'unimpressed']]);
      C(cam, t / d, [x + 2, 2.3, 33], [x + 4.5, 2.5, 31.5], [x + 1.5, 4.5, 16], [x + 2, 4.6, 16], 28); }; },
  // 37 — You hide in the broom cupboard, like a coward.
  //   Blocking: (a) inside: YOU flat against the door, chest heaving; a stomp outside shakes dust off the beams and swings the lantern. (b) you slide down the door and hug your knees.
  //   Camera: (a) wide of the cupboard, lens 24; (b) lower and closer, lens 32.
  (S, cam) => { const E = cup(S, cam); const Y = you(S, 'terror', [3, 0, -4.9], 0); const db = burst44(S, 40, 0xb8a888);
    return (t, d) => { const [k, q] = seg(t, d, [0.47]); E.update(t); const g = d * 0.47; const sl = sm(t, g - 0.15, g + 0.35); Y.root.position.y = -1.5 * sl;
      Y.pose(ps(idle(t, 1.6), k ? { ...HUDDLE, nod: 16 } : { rUp: 34, lUp: 34, lean: -5, nod: -8, bob: Math.sin(t * 11) * 0.05 }, trem(t, 1.6))); face(Y, t, [[0, 'terror'], [g, 'scared']]); db(t, [1, 10.5, -1], 0.55, { speed: 3, size: 0.4, life: 1.6, grav: 9 }); shake(cam, t, 0.55, 1.0); shake(cam, t, g + 0.75, 0.6);
      if (k === 0) C(cam, q, [-2.6, 4.6, 7.6], [-2.2, 4.4, 6.8], [1.6, 4.4, -4.5], [1.8, 4.3, -4.5], 24); else C(cam, q, [-0.6, 2.9, 3.4], [-0.2, 2.8, 2.8], [3, 3.0, -4.8], [3, 2.9, -4.8], 32); }; },
  // 38 — But one old broom has waited a hundred years for a rider.
  //   Blocking: (a) the corner: an old broom under a cobweb starts to glow gold, shudders the dust off and lifts off the wall. (b) YOU, huddled, turn your head — suspicion, then wonder — as it noses into frame, lighting your face gold.
  //   Camera: (a) push in on the broom, lens 30; (b) close 3/4 on you, lens 32.
  (S, cam) => { const E = cup(S, cam); const Y = you(S, 'scared', [3, -1.5, -4.9], 0); const B = broom44(S, { old: true }); const db = burst44(S, 40, 0xd8c8a0);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const g = d * 0.5; const gl = sm(t, 0.3, 1.0), up = sm(t, 1.05, g + 0.5), fl = sm(t, g, d);
      B.g.rotation.order = 'YXZ'; B.g.position.set(lerp(lerp(-4.7, -3.2, up), -0.6, fl), lerp(2.5, 3.3, up) + Math.sin(t * 3) * 0.12 * up, lerp(-5.0, -3.9, up)); B.g.rotation.set(lerp(-82, 0, up) * D, lerp(8, 90, up) * D, Math.sin(t * 46) * 0.05 * gl * (1 - up)); B.glow(gl); E.gold(gl); db(t, [-4.6, 4.2, -4.8], 1.0, { speed: 3.5, size: 0.45, life: 0.9, grav: 5 });
      Y.pose(ps(idle(t), HUDDLE, k ? { nod: -14, turn: -62 * sm(t, g, g + 0.3) } : {}, trem(t, 1 - fl))); face(Y, t, [[0, 'scared'], [g + 0.1, 'suspicious'], [g + d * 0.26, 'ooh']]);
      if (k === 0) C(cam, q, [0.8, 2.6, 3.6], [-0.4, 2.9, 1.6], [-4.4, 3.0, -4.6], [-4.0, 3.3, -4.4], 30); else C(cam, q, [-1.6, 2.6, 2.4], [-1.2, 2.7, 1.8], [2.4, 3.0, -4.7], [2.5, 3.0, -4.7], 32); }; },
  // 39 — It picks you.
  //   Blocking: the broom shoots across the cupboard, scoops YOU up mid-stand and you are suddenly riding it, eyes like plates. Camera: wide, lens 26 (one fast beat).
  (S, cam) => { const E = cup(S, cam); const Y = you(S, 'gasp', [2.2, 0, -2.6], 90); const B = broom44(S, { old: true }); B.glow(1); E.gold(1);
    return (t, d) => { E.update(t); const T0 = d * 0.4; const on = t >= T0; const u = sm(t, T0, d); if (on) { place(Y, 2.2 + u * 1.6, u * 1.7, -2.6, 90); Y.pose(ps(RIDE, { nod: -20 }, trem(t, 2))); mount(B, Y); } else { Y.pose(ps(idle(t), { rUp: 40, lUp: 40, lean: -10, turn: -50 })); B.g.rotation.set(0, 90 * D, 0); B.g.position.set(lerp(-5, 2.2, sm(t, 0, T0)), 1.72, -2.6); }
      face(Y, t, [[0, 'gasp'], [T0, 'bugeyes']]); C(cam, t / d, [1.2, 3.4, 7.4], [1.8, 3.6, 7.0], [2.8, 3.8, -2.8], [3.2, 4.4, -2.8], 26); }; },
  // 40 — It blasts through the roof, with you on it!
  //   Blocking: (a) outside: the BROOMS shed's roof bursts into four pieces and YOU rocket straight up out of it on the broom in a column of gold sparks. (b) high over the academy, level with the spires: you whoop.
  //   Camera: (a) low whip-tilt up the launch, lens 22; (b) in front of you in the sky, lens 28 (clouds + sun).
  (S, cam) => { const E = yard(S, cam, { ...SIDE, sunPos: [5, 14, -12], rubble: true }); const Y = you(S, 'yell', [25, 4, 9], 200); const B = broom44(S, { old: true }); B.glow(1); const b = burst44(S, 90, 0xffd060), dr = dust44(S, 24); const tr = aura44(S, 60, GRN); const [SX, SZ] = SP44.shed;
    return (t, d) => { const [k, q] = seg(t, d, [0.42]); E.update(t); const g = d * 0.42, T0 = 0.14;
      if (k === 0) { const u = Math.max(0, t - T0); const y = 3.5 + 62 * u * u; Y.root.rotation.order = 'YXZ'; place(Y, SX, y, SZ, 200); Y.root.rotation.x = -62 * D; Y.pose(ps(RIDE, trem(t, 2))); B.g.rotation.order = 'YXZ'; B.g.position.copy(Y.root.localToWorld(V(0, 1.72, 0))); B.g.rotation.copy(Y.root.rotation); Y.root.visible = B.g.visible = t > T0 - 0.02;
        E.roof(clamp01((t - T0 + 0.03) / 0.75)); b(t, [SX, 9, SZ], T0, { speed: 15, size: 1.2, life: 1.0, up: 6 }); dr(t, [SX, 0, SZ], T0, 11, 1.2); shake(cam, t, T0, 1.6); const ty = Math.min(y, 30); C(cam, q, [9, 2.4, 27], [8, 2.8, 28], [SX - 1, 8, SZ], [SX - 2, 8 + ty * 0.72, SZ], 22); }
      else { const u = q; Y.root.visible = B.g.visible = true; const p = [8 - u * 2, 52 + Math.sin(u * 3) * 0.8, -10 + u * 12]; fly(Y, B, p, [p[0] - 2, p[1] + 0.2, p[2] + 12], Math.sin(t * 2.6) * 0.14); Y.pose(ps(RIDE, { rUp: 150 * sm(u, 0.35, 0.6), rFwd: -58 * sm(u, 0.35, 0.6), nod: -8 })); const tl = B.g.localToWorld(V(0, 0, -3)); tr(t, [tl.x, tl.y - 2, tl.z], 1, 1.4, 3, 0.5);
        C(cam, q, [3.5, 51, 6], [2.5, 51.4, 15], [p[0], p[1] + 2.9, p[2]], [p[0], p[1] + 3.0, p[2]], 28); } face(Y, t, [[0, 'yell'], [g + (d - g) * 0.3, 'gleeful']]); }; },
  // 41 — You grab Pip, and the guardian trips over its own feet.
  //   Blocking: (a) YOU dive, skim the cobbles and scoop Pip off them — she lands on the broom behind you. (b) the Guardian swipes at you, turns to follow, its legs cross, and it goes over like a tree: dust, the yard jumps; you two circle above it.
  //   Camera: (a) low pan with the swoop, lens 24; (b) side wide, lens 20, hard shake on the fall.
  (S, cam) => { const E = yard(S, cam, { ...SIDE, rubble: true }); const G = gol(S); const Y = you(S, 'determined', [-16, 9, 22], 120); const P = pip(S, 'gasp', PIPAT, 180); const B = broom44(S, { old: true }); B.glow(1); const dr = dust44(S, 36); const tr = aura44(S, 60, GRN); allow(S, ['you', 'pip']);
    return (t, d) => { const [k, q] = seg(t, d, [0.42]); E.update(t); const g = d * 0.42; const T1 = g + (d - g) * 0.62;
      if (k === 0) { const a = [-17, 10, 21], b = [1.5, -1.2, 10.4], c = [19, 10, -1]; const p = bez(a, b, c, q), p2 = bez(a, b, c, q + 0.03); fly(Y, B, p, p2, -0.25 * Math.sin(q * Math.PI)); Y.pose(ps(RIDE, q > 0.3 && q < 0.62 ? { lFwd: -10, lUp: 70, lean: 10 } : {})); const got = q > 0.5;
        if (got) { behind(P, Y); P.pose(ps(RIDE, { rFwd: 80, lFwd: 80, nod: -10 })); } else P.pose(ps(idle(t), { rUp: 150 * sm(q, 0.25, 0.45), lUp: 150 * sm(q, 0.25, 0.45), nod: -24 })); face(P, t, [[0, 'gasp'], [g * 0.5, 'whoa']]); G.pose(gadd(GP.stand, gidle(t), glook(G, p)));
        C(cam, q, [9.5, 1.8, 19], [10.5, 2.2, 18], [lerp(p[0], 1.5, 0.4), lerp(p[1], 3.5, 0.5) + 0.6, lerp(p[2], 8, 0.4)], [lerp(p[0], 1.5, 0.4), lerp(p[1], 3.5, 0.5) + 0.6, lerp(p[2], 8, 0.4)], 24); }
      else { const u = t - g, dd = d - g; const a = 0.9 + u * 2.0; const p = [Math.cos(a) * 11, 15 + Math.sin(u * 2) * 1.2, 4 + Math.sin(a) * 9], p2 = [Math.cos(a + 0.1) * 11, 15 + Math.sin(u * 2 + 0.1) * 1.2, 4 + Math.sin(a + 0.1) * 9]; fly(Y, B, p, p2, 0.3); Y.pose(RIDE); behind(P, Y); P.pose(ps(RIDE, { rFwd: 80, lFwd: 80 })); face(P, t, [[0, 'whoa'], [T1, 'gleeful']]);
        const fa = Math.pow(clamp01((t - (T1 - 0.45)) / 0.45), 2.2); G.root.rotation.x = fa * 88 * D; const cx = sm(u, 0.1, dd * 0.5); G.pose(gadd(gmix(GP.stand, { aL: [150, 30, 20], aR: [-30, 30, 30], twist: 38, lR: [26, 10, -26], lL: [-22, 20, -24], lean: 14, nod: -20 }, cx), fa > 0 ? { aR: [140 * fa, 20, 0], aL: [0, 0, 0] } : gidle(t * 2), glook(G, p))); G.mood(1 - 2 * fa); G.eyes(fa > 0.99 ? 0.35 + 0.3 * Math.sin(t * 30) : 0.9);
        dr(t, [0, 0, 4], T1, 20, 1.6); shake(cam, t, T1, 3.0, 1.0); C(cam, q, [-27, 2.4, 16], [-25, 3.0, 15], [0, 8, 1], [0, 6, 3], 20); }
      face(Y, t, [[0, 'determined'], [g, 'cheerful'], [T1, 'haha']]); const tl = B.g.localToWorld(V(0, 0, -3)); tr(t, [tl.x, tl.y - 1.5, tl.z], 1, 1.2, 2.5, 0.5); }; },
  // 42 — You are Skyrider. Flight, unlocked!
  //   Blocking: hero shot — YOU and Pip on the broom, climbing past the clock spire into the sunset, your fist in the air, Pip's arms thrown wide, a ribbon of green sparks behind.
  //   Camera: flying alongside and a little below, 3/4 front, lens 26, toward the sun (backlit clouds; the title card sits in the sky above you).
  (S, cam) => { const E = yard(S, cam, { ...SIDE, sunPos: [6, 14, -12] }); const Y = you(S, 'gleeful', [0, 44, 0], 0); const P = pip(S, 'gleeful', [0, 44, -3], 0); const B = broom44(S, { old: true }); B.glow(1); const tr = aura44(S, 110, GRN), au = aura44(S, 50, GRN); allow(S, ['you', 'pip']); const kl = E.key(-4, 46, 12, 22, 0xffe8d0, 30);
    return (t, d) => { E.update(t); const p = [3 - t * 1.2, 44 + t * 1.5 + Math.sin(t * 2.2) * 0.4, -4 + t * 3.2]; fly(Y, B, p, [p[0] - 1.2, p[1] + 1.6, p[2] + 3.2], Math.sin(t * 1.8) * 0.1); behind(P, Y);
      Y.pose(ps(RIDE, anticipate(t, 0.5), hit([[0, {}], [0.3, {}], [0.6, { rUp: 160, rFwd: -58, nod: -6, lean: -8 }]], t))); face(Y, t, [[0, 'gleeful'], [0.5, 'beam']]); P.pose(ps(RIDE, { rFwd: -58, lFwd: -58, rUp: 140 + Math.sin(t * 8) * 10, lUp: 140 + Math.cos(t * 8) * 10, nod: -12 }));
      const tl = B.g.localToWorld(V(0, 0, -3.4)); tr(t, [tl.x, tl.y - 4, tl.z - 1], 1, 1.6, 5, 0.6); au(t, [p[0], p[1] - 1, p[2]], 0.8, 3.4, 5, 0.4); kl.position.set(p[0] - 5, p[1] + 2, p[2] + 9);
      C(cam, t / d, [p[0] - 11.5, p[1] - 0.4, p[2] + 6.5], [p[0] - 10.5, p[1], p[2] + 6], [p[0], p[1] + 4.6, p[2] - 1.0], [p[0], p[1] + 4.8, p[2] - 1.0], 26); }; },

  // 43 — So, which wizard did you get?
  //   Blocking: back in the calm yard, YOU shrug at us while the four option orbs circle you (the recap list covers the top of the frame). Camera: front medium, lens 30.
  (S, cam) => { const E = yard(S, cam); const G = gol(S, [0, SP44.plinthTop, -20]); G.pose(GP.statue); G.eyes(0); G.mood(0); const Y = you(S, 'thinking', [0, 0, 24], 0); const O = orbs(S); E.key(3, 6, 31, 10);
    return (t, d) => { E.update(t + 3); Y.pose(ps(idle(t), hit([[0, {}], [0.4, POSES.shrug]], t))); face(Y, t, [[0, 'thinking'], [0.5, 'happy']]); O(t + 1, [0, 3.2, 24], 3.0, 1, 3.2); C(cam, t / d, [0.8, 5.6, 36], [0.4, 5.7, 35], [0, 6.6, 24], [0, 6.6, 24], 30); }; },
];
