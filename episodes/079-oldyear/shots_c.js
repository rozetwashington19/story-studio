// Episode 079 — lines 33–51: the swap, the one door, the nursery of old years, the new guy's first night, the note.
import * as THREE from 'three';
import { idle, walk, D, talk, lookAt, anticipate, note79, fireworks57 } from '../../engine/kit.js';
import { DECK, SQ, NUR, C, CT, mk, six, seven, sevenMan, sixBaby, baby, guest, sparks, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hn, sml, shake, look, face, hand, hold, hold2, allow, prone, supine, runTo, scene, flash, sitAt, SIT, carry, partyPts, partyFn, CHEER, bandage, FIVE, Y79, Q79, N79, BS } from './common.js';

const FW = (t0) => [[t0, -26, 96, -70, 0xffd23a, 17], [t0 + 0.25, 24, 112, -74, 0xff5a7a, 19], [t0 + 0.55, -6, 132, -80, 0x6ad8ff, 21], [t0 + 0.9, 34, 90, -66, 0x8aff8a, 16], [t0 + 1.2, -34, 120, -78, 0xff9a3a, 19], [t0 + 1.5, 6, 104, -70, 0xd88aff, 17]];
// a sleeping baby in crib (side, row): feet toward the door, face up
const lay = (B, side, row, dy = 0) => { const [x, , z] = N79.crib(side, row); supine(B, 1); place(B, x, 2.2 + dy, z + 1.7, 0); };
const blanket = (S, side, row, col = 0xbfe0d0) => { const [x, , z] = N79.crib(side, row); const m = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.5, 1.7), new THREE.MeshStandardMaterial({ color: col, roughness: 1 })); m.position.set(x, 2.25, z + 1.75); m.castShadow = true; S.add(m); return m; };
const SLEEP = (t, s = 0) => ({ rFwd: 20, lFwd: 20, rUp: 10, lUp: 10, bob: Math.sin(t * 1.6 + s) * 0.03 });

export const SHOTS_C = [
  // 33 — My beard zipped right up into my chin.
  //   Blocking: on the deck, gold sparks still falling. Six stares down cross-eyed as his own beard runs up into his chin like a zip; then his knees start to shrink under him.
  //   Camera: close front, slow push, tilting down with him (lens 34).
  (S, cam) => { const E = DECK(S, cam, { clock: [12, 0] }); const A = six(S, 'stunned', [-2.5, 0, 3.5], 8); const sp = sparks(S, 0xffd060, 40);
    return (t, d) => { E.update(t); const z = 1 - hn([[d * 0.15, 0], [d * 0.6, 1]], t), sh = sm(t, d * 0.62, d); A.beard2.userData.set(z); A.root.scale.setScalar(1 - 0.24 * sh); A.s = 1 - 0.24 * sh; A.pose(ps(idle(t, 1, 1), { nod: 26 * (1 - sh), rUp: 26, lUp: 26, bob: Math.sin(t * 20) * 0.03 * sh })); face(A, t, [[0, 'stunned'], [d * 0.6, 'gasp']]); sp(t, [-2.5, 7.5, 3.5], 0.02, 5, 1.4, 0.35); E.gold(0.35 * (1 - sm(t, 0, d * 0.7))); E.key(-1, 5, 11, 0.8, 0, 0xffe6c8, 22);
      const h = hd(A); C(cam, t / d, [-1.6, h[1] - 0.2, 11.4], [-1.9, h[1] - 0.4, 10.2], [-2.5, h[1] - 0.8, 3.5], [-2.5, h[1] - 0.8, 3.5], 34); }; },
  // 34 — His legs shot out. His pajamas turned into a suit.
  //   Blocking: the baby, standing, looks at his feet — and shoots up like a telescope: legs first, wobbling, then a pop of coral sparks and he is thirty, in a coral suit and a yellow tie, the little party hat still on. He pats his own chest in horror.
  //   Camera: front, low, tilting up with the growth (lens 26).
  (S, cam) => { const E = DECK(S, cam, { clock: [12, 0] }); const B = seven(S, 'whoa', [3, 0, 3.5], -6); const M = sevenMan(S, 'stunned', [3, 0, 3.5], -6); const sp = sparks(S, 0xff8a5a, 50);
    return (t, d) => { E.update(t); const T = d * 0.42; const g = hn([[d * 0.1, 0], [T, 1]], t); B.root.visible = t < T; M.root.visible = t >= T; B.root.scale.set(BS * (1 + 0.3 * g), BS * (1 + 1.1 * g), BS * (1 + 0.3 * g)); B.pose(ps(idle(t, 1, 2), { nod: 30, rUp: 30, lUp: 30, bodyTilt: Math.sin(t * 22) * 5 * g })); const pop = hn([[T, 0.8], [T + 0.22, 1]], t); M.root.scale.setScalar(pop);
      const pat = sm(t, d * 0.62, d * 0.78); M.pose(ps(idle(t, 1, 1), { rFwd: 30 + 40 * pat + Math.sin(t * 16) * 8 * pat, lFwd: 30 + 40 * pat - Math.sin(t * 16) * 8 * pat, rUp: -20 * pat, lUp: -20 * pat, nod: 22 * (1 - sm(t, d * 0.82, d)), bob: 0 })); face(M, t, [[0, 'stunned'], [d * 0.62, 'terror']]); sp(t, [3, 3, 3.5], T, 9, 0.8, 0.45); E.key(4, 5, 11, 0.8, 0, 0xffe6c8, 22);
      const c2 = d * 0.6; if (t < c2) C(cam, t / c2, [4.4, 1.6, 13.5], [4.0, 2.2, 12.5], [3, 1.6, 3.5], [3, 3.9, 3.5], 26); else C(cam, (t - c2) / (d - c2), [1.6, 4.9, 11.0], [1.9, 4.9, 10.0], [3, 4.5, 3.5], [3, 4.5, 3.5], 36); }; },
  // 35 — Now I was two feet tall. He was thirty, and terrified.
  //   Blocking: (a) from the floor behind a very small Six (white tuft, tiny glasses, the same sash): the new man towers over him, staring at his own enormous hands. (b) from the man's height: little Six looks up, looks at his own small hands, and blinks.
  //   Camera: (a) very low over the baby's shoulder, looking up (lens 24); (b) high angle down on the baby (lens 32).
  (S, cam) => { const E = DECK(S, cam, { clock: [12, 0] }); const A = sixBaby(S, 'blank', [-2.7, 0, 5.6], 146); const M = sevenMan(S, 'terror', [1.4, 0, -0.5], -36);
    return (t, d) => { E.update(t); const cut = d * 0.5; M.pose(ps(idle(t, 1.4, 1), { rFwd: 70, lFwd: 70, rUp: 10, lUp: 10, nod: 24, bob: Math.sin(t * 24) * 0.02 })); E.key(0, 5, 9, 0.8, 0, 0xffe6c8, 24);
      if (t < cut) { A.pose(ps(idle(t, 1, 2), { nod: -34 })); C(cam, t / cut, [-3.2, 1.0, 11.2], [-3.0, 1.3, 10.2], [0.6, 3.6, 0.4], [0.8, 4.0, 0.0], 24); }
      else { const u = (t - cut) / (d - cut); const lk = sm(u, 0.35, 0.6); A.pose(ps(idle(t, 1, 2), { nod: -34 * (1 - lk) - 8 * lk, rFwd: 84 * lk, lFwd: 84 * lk, rUp: 14 * lk, lUp: 14 * lk })); face(A, t, [[0, 'blank'], [cut + (d - cut) * 0.7, 'stunned']]); E.key(-1, 4, 1, 0.5, 1, 0xffe6c8, 14); C(cam, u, [0.4, 6.0, -0.6], [0.0, 5.4, 0.2], [-2.7, 1.9, 5.6], [-2.7, 1.9, 5.6], 32); } }; },
  // 36 — "Wait, wait! Which one is the sunrise?"
  //   Blocking: the new man behind the lever desk, both hands hovering over one knob, then the next, then the first again, head whipping left and right; he looks straight down at us for help.
  //   Camera: low front from a baby's height, slow push (lens 26).
  (S, cam) => { const E = DECK(S, cam, { clock: [12, 0] }); const M = sevenMan(S, 'frazzled', [10, 0, -7.4], 0); allow(S, ['seven', '*']);
    return (t, d) => { E.update(t); const s = Math.sin(t * 5.5), help = sm(t, d * 0.7, d * 0.85); M.pose(ps(idle(t, 1.5, 1), talk(t), { rFwd: 86 + s * 8, lFwd: 86 - s * 8, rUp: 16 * s * (1 - help), lUp: -16 * s * (1 - help), turn: s * 34 * (1 - help), nod: 10 + 14 * help, lean: 10, bodyTurn: s * 12 * (1 - help) })); face(M, t, [[0, 'frazzled'], [d * 0.72, 'puppyeyes']]); E.key(9, 4.6, 0, 1.3, 0, 0xffe6c8, 22);
      C(cam, t / d, [9.7, 1.6, 6.8], [10, 1.9, 5.0], [10, 4.0, -6.6], [10, 4.2, -6.6], 26); }; },
  // 37 — I tried to tell him. It came out as, "Goo."
  //   Blocking: little Six, feet planted, points one whole arm at the gold lever, takes a big breath, opens his mouth like a professor… "Goo." His own eyes go wide.
  //   Camera: close front at his height, slow push (lens 36).
  (S, cam) => { const E = DECK(S, cam, { clock: [12, 0] }); const A = sixBaby(S, 'determined', [3.6, 0, 2.6], 0);
    return (t, d) => { E.update(t); const T = d * 0.62; A.pose(ps(idle(t, 1.2, 2), anticipate(t, T, 1.4), talk(t, t > T && t < T + 0.5 ? 1 : 0), { lUp: 84, lFwd: 20, nod: -6, tilt: t > T + 0.5 ? 8 : 0 })); face(A, t, [[0, 'determined'], [T + 0.5, 'stunned']]); E.key(5, 3, 9, 0.9, 0, 0xffe6c8, 18);
      C(cam, t / d, [4.2, 2.4, 9.6], [4.0, 2.4, 8.4], [3.7, 2.35, 2.6], [3.7, 2.35, 2.6], 36); }; },
  // 38 — So he picked me up, and opened the one door.
  //   Blocking: (a) the man scoops Six onto his hip and walks to the RETIRED door. (b) he pushes it; it swings out, and warm gold light pours over the two of them — two dark shapes in a bright doorway.
  //   Camera: (a) tracking from the front (lens 28); (b) behind them, low, the door opening toward us (lens 24) — light shot.
  (S, cam) => { const E = DECK(S, cam, { clock: [12, 1] }); const M = sevenMan(S, 'worried', [-4, 0, -1], -130); const A = sixBaby(S, 'classic', [0, 0, 0], 0); allow(S, ['seven', 'six']);
    return (t, d) => { E.update(t); const cut = d * 0.45; if (t < cut) { const k = t / cut, x = lerp(-3, -8.6, k), z = lerp(0, -4.4, k); place(M, x, 0, z, -128); M.pose(ps(walk(t, 1.3, 28), { rFwd: 50, rUp: -20 })); carry(A, M, -1, 1.9, 0.5, 50); A.pose(ps(SIT, { rUp: 30, lUp: 30, turn: -30 })); E.key(x - 3, 5, z + 6, 0.8, 0, 0xffe6c8, 22); C(cam, k, [x - 6.4, 3.8, z + 4.6], [x - 6.4, 3.8, z + 4.6], [x, 3.8, z], [x, 3.8, z], 28); }
      else { const u = (t - cut) / (d - cut), o = hn([[0.15, 0], [0.7, 1]], u); E.door(o); place(M, -11.6, 0, -7.4, 196); M.pose(ps(idle(t, 1, 1), { lFwd: 80 * (1 - sm(u, 0.4, 0.7)), rFwd: 50, rUp: -20 })); carry(A, M, -1, 1.9, 0.5, 20); A.pose(ps(SIT, { nod: -10 })); E.key(-13, 5, -10.4, 2.2 * o, 0, 0xffd080, 18); E.lamp(1 - 0.6 * o);
        C(cam, u, [-4.6, 7.2, 2.4], [-5.4, 6.8, 0.8], [-12.4, 4.2, -11], [-12.4, 4.4, -11], 24); } }; },
  // 39 — Cribs. Hundreds of cribs, all the way back.
  //   Blocking: the two of them in the doorway, small and dark at the bottom of the frame; in front of them a hall with no end: two rows of white cribs, a brass year on every one, star mobiles turning, moon night-lights fading into blue.
  //   Camera: starts behind their heads and cranes up and forward over them down the hall (lens 20) — the reveal; scale shot.
  (S, cam) => { const E = NUR(S, cam); const M = sevenMan(S, 'whoa', [1.4, 0, 5.2], 180); const A = sixBaby(S, 'whoa', [0, 0, 0], 0); allow(S, ['seven', 'six']);
    return (t, d) => { E.update(t); M.pose(ps(idle(t, 1, 1), { rFwd: 50, rUp: -20, turn: Math.sin(t * 0.9) * 20 })); carry(A, M, -1, 1.9, 0.5, 0); A.pose(ps(SIT, { turn: -Math.sin(t * 0.9) * 24 }));
      C(cam, t / d, [-0.6, 5.8, 11.4], [-0.2, 8.8, 5.0], [0, 4.6, -20], [0, 2.2, -70], 20); }; },
  // 40 — Twenty Twenty-Five was in the first one, sucking his thumb.
  //   Blocking: the first crib on the right, brass plate 2025: a baby in a purple onesie, fast asleep on his back, thumb in his mouth, one foot twitching.
  //   Camera: 3/4 high from the aisle, slow push past the plate onto his face (lens 32).
  (S, cam) => { const E = NUR(S, cam); const F = baby(S, FIVE, 'five', 'sleeping', [0, 0, 0], 0); lay(F, 1, 0); blanket(S, 1, 0, 0xf2d0d8); const [x, , z] = N79.crib(1, 0); allow(S, ['five', '*']);
    return (t, d) => { E.update(t); F.pose(ps(SLEEP(t), { rFwd: 132, rUp: -34, lLeg: Math.max(0, Math.sin(t * 7)) * 14 * (t > d * 0.5 ? 1 : 0), nod: Math.sin(t * 6) * 2 })); E.key(x - 1, 6.8, z + 1, 1.6, 0, 0xffe0b0, 16);
      const c2 = d * 0.5; if (t < c2) C(cam, t / c2, [x - 3.4, 6.6, z + 8.6], [x - 2.8, 6.8, z + 7.4], [x, 2.9, z + 1.6], [x, 2.9, z + 1.2], 30); else C(cam, (t - c2) / (d - c2), [x - 1.2, 8.2, z + 3.4], [x - 1.0, 7.6, z + 2.8], [x, 2.7, z - 0.5], [x, 2.7, z - 0.6], 36); }; },
  // 41 — Old years don't end. We just get little again.
  //   Blocking: gliding down the hall past crib after crib — 2023, 2021, 2019… — a small sleeping shape under a blanket in every one, mobiles turning overhead.
  //   Camera: dolly along the aisle looking across the right-hand row, then turning to look down the endless hall (lens 26).
  (S, cam) => { const E = NUR(S, cam, { skip: [[-1, 0]] });
    return (t, d) => { E.update(t); const k = sm(t, 0, d), z = lerp(-1, -24, k), tn = sm(t, d * 0.55, d); E.key(2, 6.5, z - 4, 0.9, 0, 0xffe0b0, 18); CT(cam, [-1.2, 4.6 + tn * 0.8, z], [lerp(6.4, 0.5, tn), lerp(2.8, 3.2, tn), z - lerp(7, 60, tn)], 26); }; },
  // 42 — Every one of us held that clock, and got bitten.
  //   Blocking: (a) Twenty Twenty-Five's fist comes up in his sleep: one finger in a tiny white bandage. (b) little Six, on the man's hip, looks at it, looks at his own finger, and then slowly up at the man.
  //   Camera: (a) close on the raised fist (lens 38); (b) close on Six (lens 36).
  (S, cam) => { const E = NUR(S, cam); const F = baby(S, FIVE, 'five', 'sleeping', [0, 0, 0], 0); lay(F, 1, 0); blanket(S, 1, 0, 0xf2d0d8); const bd = bandage(S); const [x, , z] = N79.crib(1, 0); const M = sevenMan(S, 'worried', [1.2, 0, 1.4], 24); const A = sixBaby(S, 'eyebrow', [0, 0, 0], 0); allow(S, ['five', '*'], ['seven', 'six']);
    return (t, d) => { E.update(t); const cut = d * 0.48, up = hn([[0.1, 0], [cut * 0.6, 1]], t); F.pose(ps(SLEEP(t), { rFwd: 30 + 60 * up, rUp: 16 })); const p = hand(F, 'R'); bd.position.set(p[0], p[1] + 0.05, p[2]); bd.scale.setScalar(0.8); M.pose(ps(idle(t, 1, 1), { rFwd: 50, rUp: -20 })); carry(A, M, -1, 1.9, 0.6, 10); M.root.visible = A.root.visible = t >= cut;
      if (t < cut) { E.key(x - 1, 6.8, z + 1, 1.6, 0, 0xffe0b0, 16); C(cam, t / cut, [x - 1.4, 7.6, z + 4.4], [x - 1.0, 7.0, z + 3.6], [p[0], p[1] - 0.3, p[2] - 0.6], [p[0], p[1] - 0.3, p[2] - 0.6], 38); }
      else { const u = (t - cut) / (d - cut); const l2 = sm(u, 0.3, 0.5), l3 = sm(u, 0.62, 0.82); A.pose(ps(SIT, { rFwd: 96 * l2, rUp: -10, nod: 22 * l2 * (1 - l3) - 24 * l3, turn: -30 * (1 - l2) + 40 * l3 })); face(A, t, [[0, 'eyebrow'], [cut + (d - cut) * 0.7, 'unimpressed']]); const h = hd(A); E.key(h[0] + 1, h[1] + 1.5, h[2] + 5, 0.6, 0, 0xffe0b0, 14); C(cam, u, [h[0] + 0.4, h[1] + 0.5, h[2] + 7.6], [h[0] + 0.3, h[1] + 0.4, h[2] + 6.6], [h[0] + 0.4, h[1] - 0.2, h[2]], [h[0] + 0.4, h[1] - 0.2, h[2]], 36); } }; },
  // 43 — He tucked me in. His hands were shaking.
  //   Blocking: the crib marked 2026. The man lowers little Six onto the mattress and pulls a blanket up to his chin, far too carefully; both his hands shake the whole time.
  //   Camera: from the foot of the crib, 3/4 on the man's face over the rail (lens 28).
  (S, cam) => { const E = NUR(S, cam); const [x, , z] = N79.crib(-1, 0); const A = sixBaby(S, 'classic', [0, 0, 0], 0); const bl = blanket(S, -1, 0); const M = sevenMan(S, 'nervous', [x + 4.0, 0, z + 0.4], -80); allow(S, ['six', '*'], ['seven', '*']);
    return (t, d) => { E.update(t); const dn = sm(t, 0.05, d * 0.4), tk = sm(t, d * 0.45, d * 0.85), sh = Math.sin(t * 34) * 2.4; lay(A, -1, 0, 1.6 * (1 - dn)); A.pose(ps(SLEEP(t), { nod: -6 })); bl.scale.z = 0.2 + 0.8 * tk; bl.position.z = z + 2.3 - 1.0 * tk; bl.position.y = 2.25 + 1.6 * (1 - dn);
      M.pose(ps(idle(t, 1, 1), { rFwd: 72 + sh, lFwd: 72 - sh, rUp: -6, lUp: -6, lean: 20, nod: 14 })); face(M, t, [[0, 'nervous'], [d * 0.6, 'worried']]); E.key(x - 1, 6.6, z + 2, 1.4, 0, 0xffe0b0, 16);
      C(cam, t / d, [x - 3.4, 6.0, z + 4.2], [x - 3.2, 5.6, z + 3.4], [x + 2.4, 3.9, z + 0.4], [x + 2.6, 3.9, z + 0.4], 28); }; },
  // 44 — I wanted to say, nobody's ready. I wasn't either.
  //   Blocking: from above the crib: little Six on his back, blanket to his chin, glasses crooked, looking straight up at the man, one small hand reaching.
  //   Camera: top-down from over the foot of the crib, very slow push (lens 34).
  (S, cam) => { const E = NUR(S, cam); const [x, , z] = N79.crib(-1, 0); const A = sixBaby(S, 'softsmile', [0, 0, 0], 0); lay(A, -1, 0); blanket(S, -1, 0); allow(S, ['six', '*']);
    return (t, d) => { E.update(t); const r = sm(t, d * 0.35, d * 0.7); A.pose(ps(SLEEP(t), { rFwd: 20 + 70 * r, rUp: 6, turn: 10 })); face(A, t, [[0, 'softsmile'], [d * 0.5, 'worried'], [d * 0.8, 'softsmile']]); E.key(x + 2, 7, z + 2, 0.9, 0, 0xffe0b0, 16);
      C(cam, t / d, [x + 0.8, 8.8, z + 3.2], [x + 0.6, 8.0, z + 2.4], [x, 2.6, z - 0.7], [x, 2.6, z - 0.9], 34); }; },
  // 45 — I said, "Goo." He nodded like he understood.
  //   Blocking: (a) little Six says it, very seriously. (b) the man, bent over the rail: his chin wobbles; he nods, twice, hard, and squares his shoulders.
  //   Camera: (a) the same top-down, closer (lens 38); (b) close 3/4 on the man from inside the crib side (lens 36).
  (S, cam) => { const E = NUR(S, cam); const [x, , z] = N79.crib(-1, 0); const A = sixBaby(S, 'softsmile', [0, 0, 0], 0); lay(A, -1, 0); blanket(S, -1, 0); const M = sevenMan(S, 'tearful', [x + 4.0, 0, z + 0.4], -72); allow(S, ['six', '*'], ['seven', '*']);
    return (t, d) => { E.update(t); const cut = d * 0.4; A.pose(ps(SLEEP(t), talk(t, t > cut * 0.3 && t < cut * 0.8 ? 1 : 0), { rFwd: 90, rUp: 6, turn: 10 })); const u = (t - cut) / (d - cut); const nd = t > cut ? Math.max(0, Math.sin(u * 14)) * (u > 0.25 && u < 0.72 ? 1 : 0) : 0; M.pose(ps(idle(t, 1, 1), { rFwd: 60, lFwd: 60, lean: 16 - 12 * sm(u, 0.75, 0.95), nod: 12 + 16 * nd })); face(M, t, [[0, 'tearful'], [cut + (d - cut) * 0.75, 'determined']]);
      if (t < cut) { E.key(x + 2, 7, z + 2, 0.9, 0, 0xffe0b0, 16); C(cam, t / cut, [x + 0.6, 7.4, z + 2.2], [x + 0.5, 7.0, z + 1.9], [x, 2.6, z - 0.9], [x, 2.6, z - 0.9], 38); }
      else { const h = hd(M); E.key(h[0] - 4, h[1] + 1, h[2] + 2, 1.2, 0, 0xffe0b0, 14); C(cam, u, [h[0] - 6.4, h[1] + 0.2, h[2] + 2.6], [h[0] - 5.6, h[1] + 0.2, h[2] + 2.2], [h[0], h[1] - 0.2, h[2]], [h[0], h[1] - 0.1, h[2]], 36); } }; },
  // 46 — Then he ran back to the levers, and pulled one.
  //   Blocking: the man bursts out of the gold doorway and sprints the whole length of the wall, tie over his shoulder; he skids in behind the lever desk, screws his eyes shut and hauls on the red one with both hands.
  //   Camera: wide from the front of the deck, panning with the run (lens 24), ending on the lever.
  (S, cam) => { const E = DECK(S, cam, { clock: [12, 2] }); E.door(1); const M = sevenMan(S, 'determined', [-12, 0, -8.6], 90); allow(S, ['seven', '*']);
    return (t, d) => { E.update(t); const T1 = d * 0.55, T = d * 0.78; const mv = runTo(M, t, [-11.5, 0, -8.6], [12.4, 0, -7.5], 0, T1, { amp: 48, e: 0.3 }); const k = hn([[T - 0.1, 0], [T + 0.14, 1]], t); E.lever(3, k); if (!mv) { place(M, 12.4, 0, -7.5, lerp(90, 0, sm(t, T1, T1 + 0.15))); M.pose(ps(idle(t, 1, 1), anticipate(t, T - 0.1), { lFwd: 92 - 28 * k, lUp: 22, rFwd: 30, lean: 14 - 22 * k, nod: 10 })); } face(M, t, [[0, 'determined'], [T1, 'wince']]);
      const x = M.root.position.x; E.key(x + 1, 5, 2, 0.9, 0, 0xffe6c8, 24); C(cam, t / d, [0, 3.0, 11.8], [12.2, 3.3, 6.5], [x * 0.9, 3.8, -8], [12.4, 3.9, -7], 24); }; },
  // 47 — Fireworks, right on time. The whole town cheered.
  //   Blocking: (a) the square from behind the party: six fireworks burst round the clock tower, the hands on twelve, a hundred arms in the air, everybody jumping. (b) three guests, faces lit red and gold, howling with joy.
  //   Camera: (a) low behind the crowd, tilted up (lens 20) — crowd + sky; (b) front three-shot (lens 24).
  (S, cam) => { const pts = partyPts(120, 4, { z0: -7, z1: 20, avoid: [[6, 27, 11]], lanes: [[6, 27, 0, -7, 4.5]] }); const E = SQ(S, cam, { crowd: pts.length }); E.count(null); E.clock(12, 0); const fw = fireworks57(S, 6); const W = [0, 1, 2].map(i => guest(S, i + 9, 'beam', [-4.8 + i * 4.8, 0, -12 - (i === 1 ? 1 : 0)], 180 + (1 - i) * 10)); E.crowdFn = partyFn(pts, { arms: 150, hop: 0.5, nod: -28 });
    return (t, d) => { E.update(t); fw(t, FW(0.05)); const cut = d * 0.56; W.forEach((B, i) => { const w = Math.sin(t * 9 + i * 2) * 16; B.pose(ps(idle(t, 1, i), { rFwd: 152 + w, lFwd: 152 - w, rUp: 8, lUp: 8, nod: -14, bob: Math.abs(Math.sin(t * 8 + i * 2)) * 0.2 })); face(B, t, [[0, ['beam', 'haha', 'gleeful'][i]]]); });
      if (t < cut) C(cam, t / cut, [6.4, 2.2, 28], [6.0, 2.6, 25], [0, 34, -60], [0, 40, -60], 20); else { E.key(0, 7, -22, 4.5, 0, 0xffe6c8, 40); C(cam, (t - cut) / (d - cut), [0.6, 4.6, -28.5], [0.3, 4.6, -27], [0, 4.4, -12], [0, 4.5, -12], 24); } }; },
  // 48 — He pulled another. It snowed on the fireworks. Close enough.
  //   Blocking: (a) the man, one eye open, pulls the white lever. (b) the square: thick snow drifting down through the fireworks; the guests look up, look at each other, shrug, and go on cheering. (c) the man peeks over the desk, sees nothing on fire, and gives us a huge relieved grin and two thumbs.
  //   Camera: (a) front on the desk (lens 28); (b) low behind the crowd, tilted up (lens 20); (c) close on the man (lens 34).
  (S, cam) => { const A1 = scene(S, () => { const E = DECK(S, cam, { clock: [12, 3] }); E.lever(3, 1); const M = sevenMan(S, 'wince', [11.9, 0, -7.4], 0); return { E, M }; });
    const pts = partyPts(130, 4, { avoid: [[6, 27, 11]], lanes: [[6, 27, 0, -20, 4.5]] }); const A2 = scene(S, () => { const E = SQ(S, cam, { crowd: pts.length }); E.count(null); E.clock(12, 3); const fw = fireworks57(S, 6); E.snow(1); return { E, fw }; }); allow(S, ['seven', '*']);
    return (t, d) => { const c1 = d * 0.3, c2 = d * 0.66, a = t < c1 || t >= c2; A1.on(a); A2.on(!a); if (a) { const { E, M } = A1.E; E.update(t); if (t < c1) { const k = hn([[c1 * 0.4, 0], [c1 * 0.62, 1]], t); E.lever(2, k); M.pose(ps(idle(t, 1, 1), anticipate(t, c1 * 0.4), { rFwd: 92 - 28 * k, lFwd: 30, rUp: -8, lean: 12 - 16 * k, nod: 8 })); E.key(10, 4.5, 3, 0.8, 0, 0xffe6c8, 22); C(cam, t / c1, [9.4, 3.2, 6.0], [10, 3.2, 4.6], [11.6, 3.9, -6.6], [11.6, 3.9, -6.6], 28); }
        else { const u = (t - c2) / (d - c2); E.lever(2, 1); const th = hn([[0.3, 0], [0.55, 1]], u); M.pose(ps(idle(t, 1, 1), { rFwd: 80 * th, lFwd: 80 * th, rUp: 24 * th, lUp: 24 * th, bob: -0.5 * (1 - sm(u, 0.05, 0.3)), nod: -4 })); face(M, t, [[0, 'nervous'], [c2 + (d - c2) * 0.35, 'cheese']]); const h = hd(M); E.key(h[0] + 1, h[1] + 1, h[2] + 8, 0.8, 0, 0xffe6c8, 20); C(cam, u, [h[0] + 1.2, h[1] - 0.2, h[2] + 10.2], [h[0] + 0.9, h[1] - 0.1, h[2] + 9.2], [h[0], h[1] - 0.3, h[2]], [h[0], h[1] - 0.3, h[2]], 34); } }
      else { const { E, fw } = A2.E; const u = t - c1; E.crowdFn = partyFn(pts, { arms: 150 - 110 * sm(u, 0.2, 0.5) + 110 * sm(u, 0.8, 1.1), hop: 0.4 * sm(u, 0.8, 1.1), nod: -28 }); E.update(t); fw(t, FW(c1 - 0.5)); C(cam, u / (c2 - c1), [6.4, 2.2, 28], [6.0, 2.6, 25.5], [0, 34, -60], [0, 38, -60], 20); } }; },
  // 49 — This morning, there was a note on my crib.
  //   Blocking: morning light down the hall. Little Six sits up in the 2026 crib, glasses crooked, rubs one eye with a fist — and sees a yellow note pinned to the rail by his plate.
  //   Camera: 3/4 from the aisle at rail height, slow push toward the note (lens 30).
  (S, cam) => { const E = NUR(S, cam, { time: 'morning' }); const [x, , z] = N79.crib(-1, 0); const A = sixBaby(S, 'drowsy', [0, 0, 0], 0); sitAt(A, x, N79.top, z + 0.4, 12); blanket(S, -1, 0); const nt = note79(['SORRY ABOUT', 'YOUR FINGER.', ["— '27", 0.7]], 1.7, 1.25); nt.position.set(x + 1.35, 3.95, z + 2.9); nt.rotation.z = 0.08; S.add(nt); allow(S, ['six', '*']);
    return (t, d) => { E.update(t); const rub = hn([[0.1, 0], [d * 0.25, 1], [d * 0.5, 1], [d * 0.62, 0]], t), see = sm(t, d * 0.6, d * 0.78); A.pose(ps(idle(t, 1.1, 2), SIT, { rFwd: 122 * rub, rUp: -26 * rub + Math.sin(t * 14) * 5 * rub, nod: 10 * rub + 18 * see, turn: -22 * see, tilt: 8 * rub })); face(A, t, [[0, 'drowsy'], [d * 0.66, 'eyebrow']]); E.key(x, 6, z + 6, 1.2, 0, 0xffe6c0, 16);
      C(cam, t / d, [x - 1.6, 5.0, z + 9.6], [x - 1.0, 4.8, z + 8.2], [x + 0.3, 3.7, z + 1.0], [x + 0.6, 3.8, z + 2.0], 30); }; },
  // 50 — "Sorry about your finger."
  //   Blocking: the note, in new, wobbly capitals: SORRY ABOUT YOUR FINGER. — '27. A small bandaged finger comes up into frame beside it.
  //   Camera: insert, slow push (lens 40).
  (S, cam) => { const E = NUR(S, cam, { time: 'morning' }); const [x, , z] = N79.crib(-1, 0); const A = sixBaby(S, 'eyebrow', [0, 0, 0], 0); sitAt(A, x - 0.2, N79.top, z + 1.6, 30); const nt = note79(['SORRY ABOUT', 'YOUR FINGER.', ["— '27", 0.7]], 1.7, 1.25); nt.position.set(x + 1.35, 3.95, z + 2.9); nt.rotation.z = 0.08; S.add(nt); const bd = bandage(S); allow(S, ['six', '*']);
    return (t, d) => { E.update(t); const up = hn([[d * 0.25, 0], [d * 0.6, 1]], t); A.pose(ps(SIT, { lUp: 60 + 76 * up, lFwd: 20, nod: 6, turn: 24 })); const p = hand(A, 'L'); bd.position.set(p[0], p[1], p[2]); bd.scale.setScalar(0.7); E.key(x + 2, 5, z + 7, 0.6, 0, 0xffe6c0, 14);
      C(cam, t / d, [x + 1.7, 4.1, z + 8.2], [x + 1.6, 4.05, z + 7.4], [x + 1.25, 3.95, z + 2.9], [x + 1.25, 3.95, z + 2.9], 40); }; },
  // 51 — Go easy on him. He's new.
  //   Blocking: first light of the year, warm on the wall. The man stands at the lever desk, one hand on the gold lever, watching his first sunrise come up right on time; he lets out a breath, turns to us, and tries a small smile and a tiny wave.
  //   Camera: close 3/4, slow push to his face (lens 36). Ends on the face.
  (S, cam) => { const E = DECK(S, cam, { time: 'dawn', month: 'JANUARY', day: '1', clock: [7, 0] }); E.lever(0, 1); const M = sevenMan(S, 'nervous', [7.6, 0, -7.4], 0); allow(S, ['seven', '*']);
    return (t, d) => { E.update(t); const tn = sm(t, d * 0.3, d * 0.55), wv = sm(t, d * 0.6, d * 0.8); M.pose(ps(idle(t, 1, 1), { rFwd: 70, rUp: 8, turn: -30 * (1 - tn) + 10 * tn, nod: -8 * (1 - tn), lUp: 96 * wv, lFwd: 30 * wv + Math.sin(t * 9) * 8 * wv, bob: -0.05 * sm(t, d * 0.15, d * 0.3) })); face(M, t, [[0, 'nervous'], [d * 0.32, 'relieved'], [d * 0.62, 'happy']]); E.gold(0.5);
      const h = hd(M); C(cam, t / d, [h[0] - 3.0, h[1] - 0.6, h[2] + 12], [h[0] - 2.2, h[1] - 0.3, h[2] + 9.6], [h[0], h[1] - 0.2, h[2]], [h[0], h[1] - 0.1, h[2]], 36); }; },
];
