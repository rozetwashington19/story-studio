// Episode 047 (I Wished for a Bigger Place) — lines 2–33: the rule, the pumpkin, Rudy + Pickles, the wish, the castle, the dragon, the mayor, the armor, the climb.
import * as THREE from 'three';
import { idle, walk, run, D, camPath as C, seg, hit, talk, lookAt, anticipate, sitOn, SIT, O47, H47, ST47, burst44, aura44, pumpkin47, mouse47, mug47, bday47, letters47, sword47, box47 } from '../../engine/kit.js';
import { rudy, gm, hattie, mk, townie, crowd, pickles, kitty, ps, ramp, sm, lerp, lerp3, place, faceCam, hd, hw, hn, sml, shake, look, face, V, hold, allow, lie, CLANK,
  TOWNW, STU, HALL, TT, TX, TZ, BX, BZ, KIKI, MAIL, BAKER } from './common.js';

const PINK = 0xff9ae0, GOLD = 0xffd870;                       // the godmother's magic: pink + gold sparkles, every time
const GMZ = BZ - 0.2, CUZ = BZ + 5.0;                         // godmother behind the counter / customer in front of it
const magic = (S) => { const a = burst44(S, 70, PINK), b = burst44(S, 50, GOLD), c = aura44(S, 40, GOLD); return (t, p, t0, k = 1) => { a(t, p, t0, { speed: 8 * k, size: 0.6 * k, life: 1.1 }); b(t, [p[0], p[1] + 0.3, p[2]], t0 + 0.05, { speed: 5 * k, size: 0.5 * k, life: 0.9 }); c(t, [p[0], p[1] - 2.4, p[2]], Math.max(0, 1 - Math.abs(t - t0 - 0.2) / 0.8) * k, 2.2, 5, 0.45); }; };
const WAND = (A, t, up = 0) => { hold(A.wand.g, A, 'R', -0.55, 0, 0.2); A.wand.g.rotation.set(-0.5 - up * 0.9, 0, -0.2); A.wand.star.rotation.y = t * 3; };
const carriage = (S, x, z, ry = 0) => { const P = pumpkin47(S); P.g.position.set(x, 0, z); P.g.rotation.y = ry * D; const M1 = mouse47(S, { s: 1.15 }), M2 = mouse47(S, { s: 1.15 }); return { P, M1, M2,
  set(x2, z2, r, t, d) { P.g.position.set(x2, 0, z2); P.g.rotation.y = r * D; const fx = Math.sin(r * D), fz = Math.cos(r * D), rx = fz, rz = -fx; [M1, M2].forEach((m, i) => { const s = i ? 1.7 : -1.7; m.g.position.set(x2 + fx * 9.5 + rx * s, 0, z2 + fz * 9.5 + rz * s); m.g.rotation.y = r * D; m.run(t + i * 0.3, 1); }); P.roll(d); } }; };

export const SHOTS_A = [
  // 2 — In this town, the fairy godmother still grants wishes.
  //   Blocking: the square, sunny morning. The godmother at her WISHES booth swings her wand at a birthday kid at the counter (paper crown) — pink-gold sparkles
  //   burst over the kid, who jumps with joy holding a brand-new pony-sized teddy. The clock tower + bunting behind. Motion from frame 0 (the wand is mid-swing).
  //   Camera: low wide from the square, booth on the right third, tower left; slow push-in (lens 24).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'morning', at: [10, -10] }); const G0 = gm(S, 'cheerful', [BX, 0, GMZ], 0); const K = townie(S, 3, [BX + 1.6, 0, CUZ], 180, 'eager'); K.root.scale.setScalar(0.8); K.s = 0.8; bday47(K, 0xf4c030);
    const fx = magic(S); const q = [townie(S, 0, [BX - 6, 0, CUZ + 1], 150, 'happy'), townie(S, 1, [BX + 7, 0, CUZ + 1.5], 210, 'cheerful')]; bday47(q[1], 0x5ab0f4);
    return (t, d) => { E.update(t, cam); const t0 = 0.35; G0.pose(ps(idle(t), hit([[0, { rUp: 40, rFwd: 70 }], [t0, { rUp: 10, rFwd: 110 }], [t0 + 0.5, { rUp: 20, rFwd: 80 }]], t), talk(t, 0.6))); WAND(G0, t, sm(t, 0, t0));
      fx(t, hd(K, 0.4), t0 + 0.05); K.root.rotation.y = (180 - 180 * sm(t, t0 + 0.3, t0 + 0.8)) * D; K.pose(ps(idle(t), hit([[t0 + 0.2, { bob: 0, rUp: 0 }], [t0 + 0.55, { bob: 0.9, rUp: 160, lUp: 160 }], [t0 + 0.95, { bob: 0, rUp: 140, lUp: 150 }]], t))); face(K, t, [[0, 'eager'], [t0 + 0.4, 'sparkle']]);
      q.forEach((A, i) => A.pose(ps(idle(t + i), hit([[t0 + 0.3 + i * 0.2, { rUp: 0 }], [t0 + 0.7 + i * 0.2, { rUp: 120 + i * 20 }]], t)))); face(q[0], t, [[0, 'happy'], [t0 + 0.5, 'beam']]);
      C(cam, t / d, [BX - 3, 4.2, CUZ + 12], [BX - 2.6, 4.4, CUZ + 10.6], [BX, 4.6, BZ + 1.5], [BX, 4.7, BZ + 1.5], 24); }; },
  // 3 — She's nine hundred and two. She never updated.
  //   Blocking: close on the godmother at her counter: she squints through her big glasses, taps the wand on her palm (it fizzles one gold spark), then beams.
  //   Camera: 3/4 close-up from her left, slow push (lens 36).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'morning', at: [BX, BZ] }); const G0 = gm(S, 'eyebrow', [BX, 0, GMZ], 0); const fx = burst44(S, 14, GOLD);
    return (t, d) => { E.update(t, cam); G0.pose(ps(idle(t), { lean: 6 + Math.sin(t * 2) * 2, nod: -4 }, hit([[0, { rFwd: 60, rUp: 0, lFwd: 50 }], [d * 0.45, { rFwd: 70, lFwd: 55 }], [d * 0.55, { rFwd: 50, lFwd: 55 }]], t))); WAND(G0, t, 0.2);
      fx(t, G0.wand.tip(), d * 0.55, { speed: 2, size: 0.3, life: 0.6 }); face(G0, t, [[0, 'eyebrow'], [d * 0.6, 'cheerful']]); faceCam(cam, t / d, hd(G0), 0, { dist: 6.4, lens: 36, side: -1.1, look: -0.25 }); }; },
  // 4 — Ask her for a car, you get a pumpkin.
  //   Blocking: Kiki in her teal prom gown at the counter holding car keys; POOF — sparkles, and a carriage-sized pumpkin swells up beside her. She turns: appalled.
  //   Camera: medium-wide from the square, Kiki left, pumpkin growing right (lens 26), small push.
  (S, cam) => { const E = TOWNW(S, cam, { time: 'morning', at: [BX, BZ + 4] }); const G0 = gm(S, 'cheerful', [BX, 0, GMZ], 0); const K = mk(S, KIKI, 'kiki', 'eager', [BX - 1.4, 0, CUZ], 195); const P = pumpkin47(S); P.g.position.set(BX - 9, 0, CUZ + 3.5); P.g.rotation.y = 70 * D; const fx = magic(S);
    return (t, d) => { E.update(t, cam); const t0 = d * 0.3, gk = hn([[t0, 0.01], [t0 + 0.45, 1]], t); P.g.scale.setScalar(gk); P.g.visible = t > t0; fx(t, [BX - 9, 4, CUZ + 3.5], t0, 1.4);
      G0.pose(ps(idle(t), hit([[0, { rUp: 20, rFwd: 80 }], [t0, { rUp: 60, rFwd: 120 }], [t0 + 0.4, { rUp: 30, rFwd: 70 }]], t))); WAND(G0, t, 0.6); K.pose(ps(idle(t), hit([[t0 + 0.2, { turn: 0, rFwd: 40 }], [t0 + 0.55, { turn: -20, rFwd: 20, lean: -6 }]], t))); K.root.rotation.y = (195 + 105 * sm(t, t0 + 0.2, t0 + 0.6)) * D;
      face(K, t, [[0, 'eager'], [t0 + 0.4, 'appalled']]); C(cam, t / d, [BX - 6, 4.4, CUZ + 14], [BX - 5.6, 4.5, CUZ + 12.6], [BX - 5, 4, CUZ + 1], [BX - 5, 4.1, CUZ + 1], 24); }; },
  // 5 — Pulled by mice.
  //   Blocking: the pumpkin carriage rolls down Main Street toward camera, two pony-sized mice in gold harness trotting in front; Kiki on the driver's bench, flat-faced, holding the reins.
  //   Camera: low, tracking backward ahead of the mice (lens 24).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'morning', at: [0, 40] }); const R = carriage(S, 0, 30, 0); const K = mk(S, KIKI, 'kiki', 'flat', [0, 0, 0], 0); sitOn(K, 4.6);
    return (t, d) => { E.update(t, cam); const z = lerp(22, 34, t / d); R.set(-2, z, 0, t, z); place(K, -2, 3.1, z + 3.6, 0); K.pose(ps(idle(t), SIT, { rFwd: 60, lFwd: 60, rUp: -12, lUp: -12, bob: Math.abs(Math.sin(t * 10)) * 0.1 })); face(K, t, [[0, 'flat'], [d * 0.6, 'unimpressed']]);
      C(cam, t / d, [3, 2.2, z + 21], [2.4, 2.4, z + 19.5], [-2, 3.2, z + 7], [-2, 3.4, z + 8], 24); }; },
  // 6 — I'm Rudy. I live above the laundromat.
  //   Blocking: the narrow SUDS LAUNDROMAT building on Main Street; Rudy leans out of his tiny top window, waving, coffee in the other hand.
  //   Camera: starts on the glowing SUDS sign and cranes up the facade to the tiny window (lens 28 → 32).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'morning', at: [10, 46] }); const A = rudy(S, 'happy', [15.7, 8.6, 47.6], -90); const mg = mug47(S, 0xd84a3a);
    return (t, d) => { E.update(t, cam); A.pose(ps(idle(t), { lean: 20, nod: -15, rUp: 20 + Math.sin(t * 9) * 12, rFwd: 150, lFwd: 40 })); hold(mg, A, 'L', -0.4); face(A, t, [[0, 'happy'], [d * 0.5, 'cheerful']]);
      const p = sm(t, 0, d); C(cam, p, [-2, 6, 54], [1.5, 12.8, 55], [14, 5.6, 47], [13.6, 13.2, 47.6], 28, 32); }; },
  // 7 — It's so small, my cat sleeps on my face.
  //   Blocking: the studio at dawn. Rudy asleep on his back in the narrow bed; little orange Pickles loafed on his face, tail flicking; Rudy's arm flops off the bed, a muffled snore.
  //   Camera: high top-down angle over the bed, slow push (lens 30) — the room's crampedness in frame.
  (S, cam) => { const E = STU(S, cam, { time: 'morning', ceiling: false }); const A = rudy(S, 'sleeping', [0, 0, 0], 0); lie(A, -4.6, 2.05, 0.1, 0); const P = kitty(S); P.root.position.set(-4.6, 2.75, -4.55); P.root.rotation.y = 90 * D;
    return (t, d) => { E.update(t); A.pose(ps({ rUp: 30 + hn([[0.3, 0], [0.8, 45]], t), lUp: 12, rFwd: -10, bob: Math.sin(t * 1.6) * 0.05 })); P.update(t, 'loaf', { lid: 0.85, tail: 0.5, look: [0.4, 0.3] });
      C(cam, t / d, [-1.6, 10.4, 2.2], [-2.4, 9.8, 1.2], [-4.4, 1.8, -2.6], [-4.5, 1.8, -2.9], 30); }; },
  // 8 — That's Pickles. You always hear her coming.
  //   Blocking: Pickles trots along the shelf, bell jingling, stops at Rudy's mug, stares at the camera… and pushes it off. Rudy (below) lunges and catches it.
  //   Camera: medium on the shelf from the front, tilting down with the mug (lens 30).
  (S, cam) => { const E = STU(S, cam, { time: 'morning' }); const P = kitty(S); const mg = mug47(S, 0xf4c040); const A = rudy(S, 'neutral', [2.6, 0, -2.2], 140);
    return (t, d) => { E.update(t); const x = lerp(6.0, 4.95, sm(t, 0, d * 0.4)); P.root.position.set(x, 4.7, -4.75); P.root.rotation.y = -90 * D; const pk = sm(t, d * 0.5, d * 0.62); const walking = t < d * 0.4;
      P.update(t, walking ? 'walk' : 'stand', { look: [walking ? 0 : -0.9 + pk * 0.3, 0.2], tail: 0.6, paw: walking ? null : [0, sml([[d * 0.45, 0], [d * 0.55, 0.7], [d * 0.65, 0.2]], t)], bellSwing: walking ? 1 : 0.3 });
      const fall = ramp(t, d * 0.6, d * 0.8); mg.position.set(4.25 - fall * 0.2, 4.8 - fall * fall * 2.0, -4.6 + fall * 1.6); mg.rotation.z = fall * 3; if (t > d * 0.8) hold(mg, A, 'R', -0.3, 0, 0.3);
      A.pose(ps(idle(t), hit([[d * 0.55, { rFwd: 20, rUp: 0, lean: 0 }], [d * 0.78, { rFwd: 100, rUp: 30, lean: 16, bob: -0.3 }], [d * 0.95, { rFwd: 80, rUp: 20, lean: 6 }]], t), { turn: 10, nod: -20 }));
      face(A, t, [[0, 'neutral'], [d * 0.55, 'gasp'], [d * 0.85, 'relieved']]); C(cam, t / d, [6.0, 4.6, 5.0], [6.0, 4.3, 4.4], [4.4, 4.5, -4.6], [3.8, 3.8, -3.8], 30); }; },
  // 9 — So on my birthday, I wished for a bigger place.
  //   Blocking: Rudy at the booth in a gold paper crown, arms spread wide ("this big"); the godmother leans over the counter, hand cupped to her ear.
  //   Camera: over the godmother's shoulder onto Rudy (lens 30), slow push.
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden', at: [BX, BZ] }); const G0 = gm(S, 'eyebrow', [BX + 0.6, 0, GMZ], 0); const A = rudy(S, 'eager', [BX - 1.4, 0, CUZ], 135); bday47(A);
    return (t, d) => { E.update(t, cam); A.pose(ps(idle(t), talk(t, 0.8), hit([[0.2, { rUp: 20, lUp: 20 }], [0.7, { rUp: 95, lUp: 95, rFwd: 30, lFwd: 30 }], [d * 0.7, { rUp: 110, lUp: 110, rFwd: 20, lFwd: 20, bob: 0.1 }]], t)));
      G0.pose(ps(idle(t), { lean: 12, lUp: 70, lFwd: 70, turn: 10 })); WAND(G0, t, 0); face(A, t, [[0, 'eager'], [d * 0.6, 'cheese']]); face(G0, t, [[0, 'eyebrow'], [d * 0.7, 'happy']]);
      C(cam, t / d, [BX + 7.6, 5.8, BZ + 2.6], [BX + 6.9, 5.6, BZ + 2.8], [BX - 0.4, 4.4, CUZ - 1], [BX - 0.4, 4.4, CUZ - 1], 28); }; },
  // 10 — "A bigger place? Leave it to me!"
  //   Blocking: the godmother draws herself up, wand high (anticipation), and swishes — a huge pink-gold burst engulfs Rudy; his crown spins.
  //   Camera: low angle on the godmother (lens 30) → cut to Rudy in the sparkle cloud (lens 34).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden', at: [BX, BZ] }); const G0 = gm(S, 'cheerful', [BX, 0, GMZ], 0); const A = rudy(S, 'cheese', [BX - 1.4, 0, CUZ], 135); const cr = bday47(A); const fx = magic(S);
    return (t, d) => { E.update(t, cam); const [i, p] = seg(t, d, [0.55]); const t0 = d * 0.5; G0.pose(ps(idle(t), talk(t), anticipate(t, t0), hit([[0, { rUp: 30, rFwd: 60 }], [t0 - 0.25, { rUp: 160, rFwd: 10 }], [t0 + 0.15, { rUp: 40, rFwd: 120 }], [t0 + 0.5, { rUp: 50, rFwd: 100 }]], t)));
      WAND(G0, t, t < t0 ? 1 : 0.2); fx(t, hd(A, 0.2), t0 + 0.1, 1.5); A.pose(ps(idle(t), hit([[t0, { bob: 0 }], [t0 + 0.3, { bob: 0.4, rUp: 60, lUp: 60 }]], t))); cr.rotation.y = t > t0 ? (t - t0) * 9 : 0;
      face(G0, t, [[0, 'cheerful'], [t0 - 0.2, 'gleeful']]); face(A, t, [[0, 'cheese'], [t0 + 0.2, 'stunned']]);
      if (!i) C(cam, p, [BX + 2.6, 4.4, BZ + 9.5], [BX + 2.2, 4.6, BZ + 8.6], [BX, 5.2, GMZ], [BX, 5.4, GMZ], 30); else C(cam, p, [BX + 6.8, 5.4, BZ + 2.6], [BX + 6.2, 5.3, BZ + 2.8], [BX, 4.6, CUZ], [BX, 4.6, CUZ], 32); }; },
  // 11 — Next morning, I woke up in a castle.
  //   Blocking: Rudy's own little bed now stands alone in the middle of a vast great hall; he sits up, rubs his eyes, looks left, right — stunned. Sunbeams, chandeliers.
  //   Camera: starts close on Rudy, pulls up and back to a high wide of the hall (reveal; lens 34 → 22).
  (S, cam) => { const E = HALL(S, cam, { bed: true, box: false }); S.userData.creep = -1; const A = rudy(S, 'drowsy', [0, 0, -13.2], 0); sitOn(A, 1.9);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), SIT, hit([[0, { rFwd: 125, lFwd: 20, nod: 10 }], [0.6, { rFwd: 30, lFwd: 20, nod: 0 }], [d * 0.55, { turn: -40, rFwd: 30 }], [d * 0.8, { turn: 40, rFwd: 30, lFwd: 30 }]], t)));
      face(A, t, [[0, 'drowsy'], [0.7, 'blank'], [d * 0.6, 'stunned']]); const p = sm(t, 0.3, d); C(cam, p, [1.4, 5.2, -5.8], [5, 19, 10.5], [0, 4.2, -13.2], [0, 5, -20], 34, 22); }; },
  // 12 — Forty bedrooms. A throne. A bathtub with stairs.
  //   Blocking: (a) the castle from outside, golden morning, rows of windows, flags; (b) Rudy flops onto the throne and bounces (cheese grin); (c) Rudy climbs the stairs of the
  //   gold bathtub with a rubber duck, peeks over the rim.
  //   Camera: (a) low wide, drifting (lens 22); (b) front medium push (lens 28); (c) low side angle up the tub stairs (lens 26).
  (S, cam) => { const A = rudy(S, 'cheese', [0, 0, 0], 0); const E = TOWNW(S, cam, { time: 'morning', castle: true, at: [40, 48] }); const Y = -600; const hallG = new THREE.Group(); hallG.position.y = Y; S.add(hallG);
    const fake = { add: o => hallG.add(o), userData: S.userData }; const E2 = HALL(fake, cam, { box: false }); cam.far = 2400; cam.updateProjectionMatrix(); S.userData.creep = 0.5; const [tx, tz] = H47.tub; const th = H47.throne;
    return (t, d) => { const [i, p] = seg(t, d, [0.34, 0.68]); E.update(t, cam); E2.update(t); A.root.visible = i > 0;
      if (i === 0) C(cam, p, [-6, 4, 6], [-6, 5, 8], [45, 22, 50], [47, 24, 52], 22);
      else if (i === 1) { place(A, th[0], Y + th[1] + 2.4 - 1.5, th[2] + 0.9, 0); A.pose(ps(idle(t), SIT, hit([[d * 0.34, { bob: 0.6, rUp: 60, lUp: 60 }], [d * 0.44, { bob: 0, rUp: 20, lUp: 20 }], [d * 0.52, { bob: 0.25, rUp: 40, lUp: 40 }], [d * 0.6, { bob: 0, rUp: 25, lUp: 25 }]], t))); face(A, t, [[0, 'cheese']]);
        C(cam, p, [1.5, Y + 5.6, th[2] + 13], [1.2, Y + 5.4, th[2] + 11], [0, Y + 4.4, th[2] + 0.6], [0, Y + 4.4, th[2] + 0.6], 28); }
      else { const st = sm(p, 0, 0.7); place(A, tx - 1, Y + Math.min(4.6, st * 4.8), tz + 8.2 - st * 5, 180); A.pose(ps(idle(t), walk(t, 1.2, 26 * (1 - sm(p, 0.7, 0.8))), { lean: 10, rFwd: 40 + sm(p, 0.7, 0.9) * 40, lFwd: 30 })); face(A, t, [[0, 'eager'], [d * 0.9, 'starstruck']]);
        C(cam, p, [tx + 9, Y + 2.4, tz + 12], [tx + 8, Y + 3, tz + 10.5], [tx - 0.5, Y + 4.4, tz + 2], [tx - 0.5, Y + 4.8, tz + 1], 26); } }; },
  // 13 — I slid down the banister in my socks.
  //   Blocking: Rudy rides the long banister of the grand stair side-saddle, arms flung up, from the balcony to the bottom, sliding off onto the carpet with a hop.
  //   Camera: tracks alongside at his height, from the hall side (lens 26).
  (S, cam) => { const E = HALL(S, cam, { box: false }); const A = rudy(S, 'gleeful', [0, 0, 0], 180); const [top, bot] = H47.rail;
    return (t, d) => { E.update(t); const u = sm(t, 0.05, d * 0.88); const p = lerp3(top, bot, u); place(A, p[0] + 0.2, p[1] - 1.45, p[2], 180 - 90 * 0);
      A.pose(ps(SIT, { rUp: 150 + Math.sin(t * 7) * 10, lUp: 140, lean: -14, bodyTilt: 8, turn: -30 })); A.root.rotation.set(0, 90 * D, -0.38); face(A, t, [[0, 'gleeful'], [d * 0.6, 'haha']]);
      C(cam, t / d, [p[0] + 13, p[1] + 1.6, p[2] + 6], [p[0] + 12.5, p[1] + 1.4, p[2] + 5.4], [p[0], p[1] + 2.4, p[2]], [p[0], p[1] + 2.4, p[2]], 26); }; },
  // 14 — Then the castle started acting like a castle.
  //   Blocking: the castle gate from Main Street: the drawbridge creaks UP on its chains by itself, the red flags snap out, a crow flaps off a tower. Rudy, in work clothes with a lunchbox,
  //   runs out onto the rising bridge and stops dead.
  //   Camera: low angle from across the moat, tilting up the gate tower (lens 24).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'morning', castle: true, at: [24, 48] }); const A = rudy(S, 'happy', [32, 0, 48], -90);
    return (t, d) => { E.update(t, cam); const k = sm(t, d * 0.25, d * 0.95) * 0.85; E.bridge(k); const ang = k * Math.PI / 2 * 0.98; const ax = 29.6 - 3.2 * Math.cos(ang), ay = 0.7 + 3.2 * Math.sin(ang);
      place(A, t < d * 0.3 ? lerp(32, ax, sm(t, 0, d * 0.3)) : ax, t < d * 0.3 ? 0.7 : ay + 0.3, 47, -90); A.pose(ps(idle(t), t < d * 0.3 ? walk(t, 1.6, 30) : hit([[d * 0.3, { lean: 0 }], [d * 0.45, { lean: -16, rUp: 40, lUp: 40 }]], t))); A.root.rotation.z = -ang * 0.4;
      face(A, t, [[0, 'happy'], [d * 0.35, 'gasp']]); C(cam, t / d, [6, 2.4, 60], [7, 2.0, 58], [28, 7, 48], [29, 10, 48], 24); }; },
  // 15 — The drawbridge jammed. I was late for work.
  //   Blocking: the bridge is stuck half up; Rudy hangs off its tilted end, kicking, lunchbox swinging, looking at his watch.
  //   Camera: medium from the street side (lens 30), push in.
  (S, cam) => { const E = TOWNW(S, cam, { time: 'morning', castle: true, at: [24, 48] }); const A = rudy(S, 'frazzled', [0, 0, 0], -90); allow(S, ['rudy', 'drawbridge']);
    return (t, d) => { E.update(t, cam); const k = 0.5 + Math.sin(t * 18) * 0.008 * (t % 1 < 0.4 ? 1 : 0); E.bridge(k); const ang = k * Math.PI / 2 * 0.98; const tip = [29.6 - 9.4 * Math.cos(ang), 0.7 + 9.4 * Math.sin(ang)];
      place(A, tip[0] - 0.6, tip[1] - 5.6, 46.6, -90); A.pose(ps({ rUp: 165, lUp: 165 - sml([[d * 0.4, 0], [d * 0.55, 80], [d * 0.85, 80], [d, 0]], t), lFwd: sml([[d * 0.4, 0], [d * 0.55, 90]], t), rLeg: Math.sin(t * 9) * 30, lLeg: -Math.sin(t * 9) * 30, nod: t > d * 0.5 ? 20 : -10 }));
      face(A, t, [[0, 'frazzled'], [d * 0.5, 'worried']]); C(cam, t / d, [10, 3.8, 58], [11.5, 4.0, 56], [tip[0], tip[1] - 2.5, 47], [tip[0], tip[1] - 2.5, 47], 28); }; },
  // 16 — The mailman had to swim the moat.
  //   Blocking: the mailman breaststrokes along the moat, cap on, satchel letters held high and dry in one hand, deadpan.
  //   Camera: at water level, tracking with him (lens 30).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'morning', castle: true, at: [25, 40] }); const A = mk(S, MAIL, 'mailman', 'unimpressed', [25, -3.1, 30], 0); const L = letters47(S);
    return (t, d) => { E.update(t, cam); const z = lerp(22, 28, t / d); place(A, 25, -3.05 + Math.sin(t * 3) * 0.12, z, 0); const s = Math.sin(t * 3.2);
      A.pose({ rUp: 150, rFwd: 10, lFwd: 95 + s * 20, lUp: 20 + Math.cos(t * 3.2) * 30, nod: -8, rLeg: s * 20, lLeg: -s * 20 }); hold(L, A, 'R', 0.1); face(A, t, [[0, 'unimpressed'], [d * 0.6, 'flat']]);
      C(cam, t / d, [22.6, 1.0, z + 8.5], [22.8, 1.1, z + 7.8], [25, 3.6, z], [25, 3.7, z], 30); }; },
  // 17 — My whole street woke up in my shadow.
  //   Blocking: Main Street at sunrise: the castle's huge shadow lies across the whole street and the houses opposite; neighbours step out into the gloom — one in a bathrobe with coffee
  //   glares up, one holds a drooping sunflower pot. The castle stands black against the low sun.
  //   Camera: low wide from the shaded side looking up toward the castle and the sun (lens 22).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'morning', castle: true, at: [0, 48], area: 70 }); const N1 = townie(S, 0, [-12.2, 0, 42], 70, 'frown'), N2 = townie(S, 4, [-12.4, 0, 54], 100, 'frown'), N3 = townie(S, 6, [-6, 0, 63], 120, 'unimpressed');
    return (t, d) => { E.update(t, cam); N1.pose(ps(idle(t), { rFwd: 70, rUp: -10, nod: -22, turn: -10 })); N2.pose(ps(idle(t + 1), { lFwd: 60, rFwd: 60, nod: -16 + Math.sin(t) * 3 })); N3.pose(ps(idle(t + 2), walk(t, 1.0, 20 * (1 - sm(t, 0, d))), { nod: -24 }));
      face(N2, t, [[0, 'frown'], [d * 0.5, 'weepy']]); C(cam, t / d, [30, 31, 34], [30, 30, 37], [-8, 2, 50], [-9, 2, 52], 22); }; },
  // 18 — And at noon, the dragon showed up.
  //   Blocking: noon over Main Street: an enormous orange winged shape sweeps in over the rooftops toward the square, its shadow racing across the cobbles; townsfolk turn and look up, one by one.
  //   Camera: low on the street looking up the road at the incoming dragon (lens 22), slight tilt up as it passes over.
  (S, cam) => { const E = TOWNW(S, cam, { time: 'day', castle: true, at: [0, 20], area: 70 }); const P = pickles(S); const T0 = [townie(S, 1, [-6, 0, 12], 180, 'happy'), townie(S, 2, [4, 0, 16], 160, 'happy'), townie(S, 5, [-2, 0, 20], 200, 'happy'), townie(S, 7, [7, 0, 8], 180, 'happy')];
    return (t, d) => { E.update(t, cam); const u = t / d; P.root.position.set(lerp(10, -4, u), lerp(34, 24, u), lerp(120, 4, u)); P.root.rotation.set(-0.15, Math.PI, 0); P.update(t, 'fly', { look: [0, 0.2], tail: 0.4 });
      T0.forEach((A, i) => { const tt = d * 0.25 + i * 0.15; A.pose(ps(idle(t + i), hit([[tt, { turn: 0, nod: 0 }], [tt + 0.4, { turn: 0, nod: -35, lUp: 30 }]], t))); A.root.rotation.y = (180 + (i - 1.5) * 12) * D; face(A, t, [[0, 'happy'], [tt + 0.3, i % 2 ? 'gasp' : 'terror']]); });
      C(cam, u, [3, 2.6, -6], [2.6, 2.4, -6.6], [0, 10, 40], [0, 18, 20], 22); }; },
  // 19 — It moved into the clock tower.
  //   Blocking: the dragon lands on top of the clock tower, wings beating then folding; settles into a sit, tail curling over the clock face. Pigeons scatter. Crowd in the square below gasps.
  //   Camera: low wide from the square, tower against blue sky + clouds (lens 22), slow push.
  (S, cam) => { const E = TOWNW(S, cam, { time: 'day', castle: true, at: [0, -30], area: 70 }); const P = pickles(S); const Cr = crowd(S, 6, 0, -10, { ry: 180, rows: 2, gap: 7, seed: 2 });
    return (t, d) => { E.update(t, cam); const land = sm(t, 0, d * 0.55); P.root.position.set(0, TT + 0.2 + (1 - land) * 14, -40.5 + (1 - land) * 10); P.root.rotation.set(0, 0, 0); P.update(t, land < 0.98 ? 'fly' : 'sit', { look: [0.2, 0.35], tail: 0.5, wing: 1 - sm(t, d * 0.55, d * 0.85) });
      Cr.forEach((A, i) => { A.pose(ps(idle(t + i), { nod: -30, turn: (i % 3 - 1) * 8 }, hit([[d * 0.5 + i * 0.07, { lUp: 0 }], [d * 0.7 + i * 0.07, { lUp: 40, rUp: 30, lean: -8 }]], t))); face(A, t, [[0, 'whoa'], [d * 0.6, i % 2 ? 'gasp' : 'stunned']]); });
      shake(cam, t, d * 0.55, 1.3); C(cam, t / d, [5, 3.4, 2], [4, 4.0, -2], [0, 34, -38], [0, 37, -39], 22); }; },
  // 20 — It knocked the weathervane off. On purpose. Looking at me.
  //   Blocking: (a) on the tower top the dragon stretches one paw to the cupola's gold rooster, eyes locked on the camera, and slowly… pushes it off; (b) Rudy below in the square,
  //   appalled, as the vane clangs onto the cobbles beside him.
  //   Camera: (a) close side angle on paw + vane + the dragon's stare (lens 30); (b) Rudy close 3/4 (lens 34), the vane lands in the foreground.
  (S, cam) => { const E = TOWNW(S, cam, { time: 'day', castle: true, at: [0, -30], area: 70 }); const P = pickles(S); P.root.position.set(0, TT + 0.2, -38.5); P.root.rotation.y = -20 * D; const A = rudy(S, 'eyebrow', [-4, 0, -14], 180 + 10);
    const vane0 = E.vane.position.clone();
    return (t, d) => { E.update(t, cam); const [i, p] = seg(t, d, [0.6]); const push = sml([[d * 0.15, 0], [d * 0.42, 1]], t); P.update(t, 'sit', { look: [-0.6, 0.25], paw: [-0.6, 0.9 * push], pupil: 0.1, tail: 0.6 });
      const fall = ramp(t, d * 0.42, d * 0.62); E.vane.position.set(vane0.x - fall * 4, vane0.y - fall * fall * (vane0.y - 0.3) * (i ? 1 : 0.15), vane0.z + fall * 3 * (i ? 9 : 1)); E.vane.rotation.set(fall * 4, 0, fall * 2);
      if (i) { E.vane.position.set(-1.6, Math.max(0.2, 14 - (p) * 30), -12.4); E.vane.rotation.set(0, 0, p > 0.45 ? 1.2 : p * 6); }
      A.pose(ps(idle(t), { nod: -30 + (i ? sm(p, 0.4, 0.6) * 30 : 0) }, i ? hit([[d * 0.75, { lean: 0 }], [d * 0.82, { lean: -14, bob: 0.2, rUp: 40, lUp: 40 }]], t) : {})); face(A, t, [[0, 'eyebrow'], [d * 0.78, 'appalled']]); shake(cam, t, d * 0.8, 0.8);
      if (!i) C(cam, p, [-17, TT + 12, -23], [-16, TT + 12.2, -24], [-3, TT + 9, -39], [-3, TT + 9, -39], 26); else faceCam(cam, p, hd(A), 190, { dist: 6.6, lens: 34, side: -0.9 }); }; },
  // 21 — It chased the pumpkin carriage down Main Street.
  //   Blocking: the carriage and its mice race toward camera down Main Street, Kiki clinging to the bench screaming; the dragon bounds after it, pupils huge, ears forward, delighted.
  //   Camera: low, rushing backward ahead of the carriage (lens 22).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'day', castle: true, at: [0, 70], area: 70 }); const R = carriage(S, 0, 60, 180); const K = mk(S, KIKI, 'kiki', 'terror', [0, 0, 0], 180); const P = pickles(S);
    return (t, d) => { E.update(t, cam); const z = lerp(110, 70, t / d); R.set(-1, z, 180, t * 1.6, -z); place(K, -1, 3.1, z - 3.6, 180); sitOn(K, 4.6); K.root.position.z = z - 3.6; K.pose(ps(SIT, { rUp: 150, lUp: 140, lean: -10, bob: Math.abs(Math.sin(t * 14)) * 0.12 }));
      P.root.position.set(2 + Math.sin(t * 2) * 1.5, Math.abs(Math.sin(t * 4.5)) * 2.2, z + 24); P.root.rotation.y = Math.PI + Math.sin(t * 2) * 0.1; P.update(t, 'run', { pupil: 1, look: [0, 0.15], tail: 0.8, wing: 0.25 });
      C(cam, t / d, [3, 2.8, z - 22], [2.6, 3.0, z - 21], [0, 5, z + 4], [0, 6, z + 6], 22); }; },
  // 22 — Then it napped on the bakery for six hours.
  //   Blocking: the dragon asleep, draped over the bakery roof like a cat on a radiator, tail hanging down past the door; the baker opens the door, bread in hand, and finds the tail in his face.
  //   Clock hands spin on the tower behind (six hours). Chimney smoke.
  //   Camera: medium-wide from the square looking at the bakery front (lens 24), slow push.
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden', castle: true, at: [-30, -6], area: 60 }); const P = pickles(S); P.root.position.set(-30, 12.4, -6.2); P.root.rotation.y = 90 * D; const B = mk(S, BAKER, 'baker', 'flat', [-21.8, 0, -3.2], 90);
    return (t, d) => { E.update(t, cam); P.update(t, 'sleep', { tail: 0.1, purr: 0.4, look: [0.3, 0.2] });
      B.pose(ps(idle(t), { rFwd: 60, rUp: -10, nod: -20 + sm(t, d * 0.4, d * 0.7) * 30, turn: 20 })); face(B, t, [[0, 'flat'], [d * 0.55, 'unimpressed']]);
      C(cam, t / d, [4, 7, 20], [2, 7.4, 17], [-26, 11, -5], [-27, 11.5, -5.4], 26); }; },
  // 23 — Mayor Hattie was not a fan.
  //   Blocking: Mayor Hattie in the square, arms folded, foot tapping, glaring up at the sleeping dragon; her hamster on her shoulder chews and glares too.
  //   Camera: low medium push-in (lens 30), the bakery + dragon soft behind her.
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden', castle: true, at: [-10, 0] }); const H = hattie(S, 'stern', [-6, 0, 2], -60); const P = pickles(S); P.root.position.set(-30, 12.4, -6.2); P.root.rotation.y = 90 * D;
    return (t, d) => { E.update(t, cam); P.update(t, 'sleep', { purr: 0.3 }); H.pose(ps(idle(t), { rFwd: 70, lFwd: 70, rUp: -40, lUp: -40, nod: -12, rLeg: Math.max(0, Math.sin(t * 8)) * 8 })); H.ham.chew(t); face(H, t, [[0, 'stern'], [d * 0.55, 'unimpressed']]);
      C(cam, t / d, [-14, 3.4, 10], [-13, 3.6, 9], [-6, 4.6, 2], [-6.2, 4.7, 2], 30); }; },
  // 24 — "Get rid of that dragon by sunset, Rudy."
  //   Blocking: the mayor jabs a finger at Rudy (talking); Rudy shrinks back, hands up, glancing toward the bakery.
  //   Camera: over Rudy's shoulder onto the mayor (lens 32).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden', castle: true, at: [0, 2] }); const H = hattie(S, 'scold', [-2.6, 0, 0], 70); const A = rudy(S, 'nervous', [2.6, 0, 1], -110);
    return (t, d) => { E.update(t, cam); H.pose(ps(idle(t), talk(t), hit([[0, { rFwd: 40 }], [0.3, { rFwd: 95, rUp: 8 }], [d * 0.6, { rFwd: 88, rUp: 4 }], [d * 0.7, { rFwd: 96 }]], t))); H.ham.chew(t); A.pose(ps(idle(t), { rFwd: 60, lFwd: 60, rUp: 20, lUp: 20, lean: -8, turn: -10 }));
      face(H, t, [[0, 'scold'], [d * 0.6, 'stern']]); face(A, t, [[0, 'nervous'], [d * 0.6, 'wince']]); C(cam, t / d, [7.6, 6.2, 8.2], [6.8, 6.0, 7.4], [-2.6, 4.6, 0], [-2.6, 4.6, 0], 30); }; },
  // 25 — "Or you're leaving Once Upon with it."
  //   Blocking: (a) the mayor points off down Main Street toward the town sign (talking); (b) Rudy gulps.
  //   Camera: (a) low on the mayor with Main Street behind (lens 28); (b) Rudy close-up (lens 36).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden', castle: true, at: [0, 6] }); const H = hattie(S, 'stern', [-2.6, 0, 0], 70); const A = rudy(S, 'nervous', [2.6, 0, 1], -110);
    return (t, d) => { E.update(t, cam); const [i, p] = seg(t, d, [0.55]); H.pose(ps(idle(t), talk(t), hit([[0, { lUp: 0 }], [0.35, { rUp: 80, rFwd: 40, turn: -40, bodyTurn: -10 }]], t))); H.ham.chew(t); A.root.rotation.y = (i ? -60 : -110) * D; A.pose(ps(idle(t), { nod: 6 + (i ? sm(p, 0.3, 0.5) * 8 : 0), bob: i ? -0.06 * sm(p, 0.3, 0.5) : 0 }));
      face(H, t, [[0, 'stern'], [0.4, 'smug']]); face(A, t, [[0, 'nervous'], [d * 0.62, 'wince']]);
      if (!i) C(cam, p, [-0.6, 2.4, 9.6], [-1.2, 2.6, 8.8], [-2.6, 4.8, 0], [-3, 4.8, 0], 28); else faceCam(cam, p, hd(A), -60, { dist: 5.8, lens: 34, side: 0.7 }); }; },
  // 26 — I ran to the fairy godmother.
  //   Blocking: Rudy sprints across the square to the booth, the sleeping dragon on the bakery in the background; townsfolk step aside.
  //   Camera: tracks alongside, low (lens 24).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden', castle: true, at: [8, 0] }); const A = rudy(S, 'frazzled', [0, 0, 6], 90); const G0 = gm(S, 'happy', [BX, 0, GMZ], 0); const T1 = townie(S, 1, [6, 0, 9], 180, 'happy');
    return (t, d) => { E.update(t, cam); const x = lerp(-6, 13, sm(t, 0, d)); place(A, x, 0, lerp(6, CUZ, sm(t, d * 0.5, d)), 90 - sm(t, d * 0.55, d) * 60); A.pose(ps(run(t, 1.7, 46))); face(A, t, [[0, 'frazzled']]);
      G0.pose(ps(idle(t))); WAND(G0, t, 0); T1.pose(ps(idle(t), hit([[d * 0.3, { lean: 0 }], [d * 0.45, { lean: -12, bodyTurn: -20, rUp: 30 }]], t))); C(cam, t / d, [x - 2, 3.0, 18], [x + 1, 3.2, 17], [x, 3.8, 6], [x + 1, 3.8, 5], 24); }; },
  // 27 — "Take it back! Please!"
  //   Blocking: Rudy at the counter, hands clasped, begging (talking); behind him the bakery roof with the snoozing dragon.
  //   Camera: from behind the godmother's shoulder, close on Rudy (lens 34).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden', castle: true, at: [BX, BZ] }); const G0 = gm(S, 'happy', [BX + 0.6, 0, GMZ], 0); const A = rudy(S, 'puppyeyes', [BX - 1.4, 0, CUZ], 135);
    return (t, d) => { E.update(t, cam); A.pose(ps(idle(t), talk(t), { rFwd: 95 + Math.sin(t * 8) * 6, lFwd: 95 + Math.sin(t * 8) * 6, rUp: -28, lUp: -28, lean: 10, bob: Math.sin(t * 8) * 0.04 })); G0.pose(ps(idle(t), { lean: 4 })); WAND(G0, t, 0);
      face(A, t, [[0, 'puppyeyes'], [d * 0.5, 'weepy']]); C(cam, t / d, [BX + 6.8, 5.4, BZ + 2.6], [BX + 6.2, 5.3, BZ + 2.8], [BX - 0.4, 4.6, CUZ], [BX - 0.4, 4.6, CUZ], 32); }; },
  // 28 — "No returns, dear. Next wish, next birthday."
  //   Blocking: the godmother taps her wand on the NO RETURNS sign above her (talking, cheerful, unbothered); Rudy's head sinks onto the counter.
  //   Camera: low over Rudy's shoulder onto the godmother + sign (lens 30).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden', castle: true, at: [BX, BZ] }); const G0 = gm(S, 'cheerful', [BX, 0, GMZ], 0); const A = rudy(S, 'weepy', [BX + 0.6, 0, CUZ - 0.3], 180); const fx = burst44(S, 16, GOLD);
    return (t, d) => { E.update(t, cam); G0.pose(ps(idle(t), talk(t), hit([[0, { rUp: 30, rFwd: 40 }], [0.45, { rUp: 150, rFwd: 20 }], [0.7, { rUp: 140, rFwd: 25 }], [0.95, { rUp: 150, rFwd: 20 }], [d * 0.6, { rUp: 40, rFwd: 60 }]], t))); WAND(G0, t, 1);
      fx(t, G0.wand.tip(), 0.7, { speed: 2, size: 0.3, life: 0.5 }); A.pose(ps(idle(t), { lean: 22 * sm(t, d * 0.4, d * 0.8), nod: 30 * sm(t, d * 0.4, d * 0.8), rFwd: 60, lFwd: 60, rUp: -20, lUp: -20 }));
      face(G0, t, [[0, 'cheerful'], [d * 0.6, 'smug']]); C(cam, t / d, [BX - 4.2, 4.4, CUZ + 6], [BX - 3.8, 4.6, CUZ + 5.2], [BX + 0.3, 5.6, GMZ], [BX + 0.3, 5.7, GMZ], 30); }; },
  // 29 — So I did the castle thing. I put on armor.
  //   Blocking: the great hall: Rudy in full plate armor and a red-plumed helm strikes a hero pose between two suits of armor — sword raised — then the sword's weight tips him sideways.
  //   Camera: low hero angle, slow push (lens 26).
  (S, cam) => { const E = HALL(S, cam, { box: false }); const A = rudy(S, 'determined', [0, 0, -18], 0, true); const sw = sword47(S);
    return (t, d) => { E.update(t); const tip = sml([[d * 0.55, 0], [d * 0.85, 1]], t); A.pose(ps(idle(t), hit([[0, { rUp: 40 }], [0.4, { rUp: 160, rFwd: 0 }]], t), { bodyTilt: -tip * 14, lUp: 30 + tip * 40, rLeg: -tip * 10 })); hold(sw, A, 'R', 0.2); sw.rotation.set(0, 0, -tip * 0.9);
      face(A, t, [[0, 'determined'], [d * 0.6, 'wince']]); C(cam, t / d, [1.6, 1.4, -8.5], [1.2, 1.6, -10], [0, 5.4, -18], [0, 5.6, -18], 26); }; },
  // 30 — It took an hour. I couldn't find the left leg.
  //   Blocking: Rudy, in armor everywhere except his left leg (bare olive jeans), hops on one foot holding up a greave, looking around; armor bits scattered on the carpet.
  //   Camera: (a) wide (lens 26); (b) close on his frazzled face (lens 36).
  (S, cam) => { const E = HALL(S, cam, { box: false }); const A = rudy(S, 'confused', [0, 0, -16], 20, true); const greave = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.36, 1.8, 10), new THREE.MeshStandardMaterial({ color: 0xc8ccd8, metalness: 0.85, roughness: 0.3 })); S.add(greave);
    const bits = [[-3, -13, 0.6], [3.4, -18, 1.4], [-2, -20, 2.2]].map(([x, z, r]) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.6, 12, 8, 0, 6.28, 0, 1.6), new THREE.MeshStandardMaterial({ color: 0xc8ccd8, metalness: 0.85, roughness: 0.3 })); m.position.set(x, 0.1, z); m.rotation.y = r; S.add(m); return m; });
    return (t, d) => { E.update(t); const [i, p] = seg(t, d, [0.55]); const hop = Math.abs(Math.sin(t * 7)); A.root.position.y = hop * 0.5; A.root.position.x = Math.sin(t * 1.5) * 1.2; A.root.rotation.y = (20 + Math.sin(t * 1.1) * 40) * D;
      A.pose(ps({ lLeg: 50, rLeg: -6, rUp: 70, rFwd: 60, lUp: 30, bob: 0, turn: Math.sin(t * 2.2) * 30, lean: 4 })); hold(greave, A, 'R', -0.3); greave.rotation.z = 1.2;
      face(A, t, [[0, 'confused'], [d * 0.55, 'frazzled']]); if (!i) C(cam, p, [6, 4.6, -4], [5, 4.4, -5], [0, 3.2, -16], [0, 3.4, -16], 26); else faceCam(cam, p, hw(A), A.root.rotation.y / D, { dist: 6.4, lens: 36, side: 0.6 }); }; },
  // 31 — At sunset, I clanked up the clock tower.
  //   Blocking: sunset in the square. Rudy in armor clanks toward the tower door (stiff legs, arms out); the crowd parts on both sides; high on the tower, the dragon sits silhouetted
  //   against the orange sky, tail hanging.
  //   Camera: low behind Rudy, looking up at the backlit tower (lens 24), slow follow.
  (S, cam) => { const E = TOWNW(S, cam, { time: 'sunset', castle: true, at: [0, -16], area: 60 }); const A = rudy(S, 'determined', [0, 0, -8], 180, true); const P = pickles(S); P.root.position.set(0, TT + 0.2, -40.5);
    const L = crowd(S, 4, -11, -12, { ry: 90, rows: 2, gap: 4.6, seed: 0 }), Rr = crowd(S, 4, 11, -12, { ry: -90, rows: 2, gap: 4.6, seed: 4 }); const sw = sword47(S);
    return (t, d) => { E.update(t, cam); const z = lerp(-6, -16, t / d); place(A, 0, 0, z, 180); A.pose(ps(CLANK(t))); hold(sw, A, 'R', -0.2); sw.rotation.set(0.3, 0, 0.2); P.update(t, 'sit', { look: [0, 0.5], tail: 0.4 });
      [...L, ...Rr].forEach((B, i) => { B.root.position.z = -12 + (i % 2) * 4.4 - 2; B.root.rotation.y = (i < 4 ? 70 : -70) * D; B.pose(ps(idle(t + i), { nod: -8 })); face(B, t, [[0, i % 2 ? 'worried' : 'nervous']]); });
      C(cam, t / d, [3, 1.6, z + 12], [2.4, 1.5, z + 11], [0, 30, -36], [0, 33, -37], 20); }; },
  // 32 — The whole town came out to watch.
  //   Blocking: the square at sunset packed with townsfolk (18), all looking up, some holding up phones; long shadows stretch toward camera.
  //   Camera: high angle from the tower top looking down over the parapet at the crowd (lens 24), slow drift.
  (S, cam) => { const E = TOWNW(S, cam, { time: 'sunset', castle: true, at: [0, -8], area: 50 }); const Cr = crowd(S, 18, 0, -6, { ry: 180, rows: 3, gap: 6.8, seed: 1 }); 
    return (t, d) => { E.update(t, cam); Cr.forEach((A, i) => { A.pose(ps(idle(t + i * 0.3), { nod: -38, rUp: i % 4 === 0 ? 120 : 0, rFwd: i % 4 === 0 ? 60 : 0 })); if (!A._ff) { A.setFace(['nervous', 'worried', 'gasp', 'whoa', 'stunned', 'frazzled'][i % 6]); A._ff = 1; } });
      C(cam, t / d, [-3, TT + 3, -27], [-1, TT + 2.6, -26], [0, 0, -9], [0, 0, -8], 32); }; },
  // 33 — It looked down at me. Its pupils went huge.
  //   Blocking: on the tower top, Rudy (armor) climbs out of the trapdoor; the dragon above turns its head down to him — (b) extreme close-up: its green eyes, slit pupils swelling round.
  //   Camera: (a) low from behind Rudy up at the dragon's face (lens 26); (b) close on the eyes (lens 40).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'sunset', castle: true, at: [0, -36], area: 40 }); const P = pickles(S); P.root.position.set(0, TT + 0.2, -40.5); const A = rudy(S, 'determined', [0.5, TT + 0.2, -30.5], 180, true);
    return (t, d) => { E.update(t, cam); const [i, p] = seg(t, d, [0.45]); const pu = sm(t, d * 0.5, d * 0.9); P.update(t, 'sit', { look: [0.04, 0.55 + sm(t, 0, d * 0.4) * 0.2], pupil: pu, tail: 0.3 + pu * 0.4 });
      A.pose(ps(idle(t), { nod: -30, rUp: 30, lUp: 20 })); face(A, t, [[0, 'determined'], [d * 0.3, 'nervous']]);
      if (!i) C(cam, p, [4.4, TT + 2.6, -19], [3.8, TT + 2.8, -20.5], [0, TT + 10, -37], [0, TT + 11, -37.5], 24); else { const h = P.headPos(); C(cam, p, [h.x + 0.6, h.y - 0.6, h.z + 9], [h.x + 0.5, h.y - 0.5, h.z + 7.6], [h.x, h.y - 0.4, h.z], [h.x, h.y - 0.4, h.z], 36); } }; },
];
