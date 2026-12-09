// Episode 046 (Gull Rock) — lines 2–27: the rule, the Okafors, Cleo + Grandma's story, the swap morning, being old on the promenade, the search begins.
import * as THREE from 'three';
import { idle, walk, D, camPath as C, seg, hit, talk, lookAt, anticipate, pinky, sitOn, SIT, B46, K46, hy46, skateboard46, pigeon46, coffee46, phone46, cone46, photo46 } from '../../engine/kit.js';
import { cleo, win, mk, townie, ps, ramp, sm, lerp, place, faceCam, hd, hw, hn, sml, lin, shake, look, face, V, hold, allow, W, PROM, COVE, KIT, PX, PY, STOOP, SHUFFLE, swapFx,
  OKA, OKA_YOUNG, GSON, GSON_OLD, PRIYA, JADE, TEDDY, BIG, LADY } from './common.js';

const BZ = B46.bench;                     // bench centres (seat top PY + 1.64, facing +z)
const SEAT = PY + 1.64;
const KX = B46.kiosk[0], KZ = B46.kiosk[1];
const pigeons = (S, n, x0, z0, seed = 0) => [...Array(n)].map((_, i) => { const p = pigeon46(S, [0x8a8c98, 0x9a9aa8, 0x6a6c78][i % 3]); p.g.position.set(x0 + (i % 3) * 1.3 - 1.3 + (seed % 2) * 0.4, PY, z0 + Math.floor(i / 3) * 1.2); p.g.rotation.y = (i * 1.9 + seed) % 6.28; return p; });
const okafors = (S, x, z) => { const O = mk(S, OKA, 'okafor', 'happy', [x - 2.3, PY, z], 12); const G = mk(S, GSON, 'grandson', 'cheerful', [x + 2.3, PY, z], -12, 0.86); const Oy = mk(S, OKA_YOUNG, 'okafor13', 'cheese', [x - 2.3, PY, z], 12, 0.86); const Go = mk(S, GSON_OLD, 'grandson80', 'stunned', [x + 2.3, PY, z], -12); Oy.root.visible = false; Go.root.visible = false; allow(S, ['okafor', 'okafor13'], ['grandson', 'grandson80']); return { O, G, Oy, Go }; };

export const SHOTS_A = [
  // 2 — Turn thirteen, and you swap ages with your grandparent.
  //   Blocking: sunrise on the promenade rail: old Mr. Okafor and his 13-year-old grandson stand side by side, the bay glowing behind them. A gold flash —
  //   now the kid is a little old man (stoops, stunned) and Grandpa is a kid in his cardigan (bounces, cheese grin).
  //   Camera: low medium from the promenade, slow push-in (lens 26); the flash at 1.25 s.
  (S, cam) => { const E = PROM(S, cam, { time: 'golden' }); const { O, G, Oy, Go } = okafors(S, PX + 2, 2.2); const fx = swapFx(S); const fx2 = swapFx(S);
    return (t, d) => { E.update(t, cam); const t0 = 1.25; fx(t, t0, [PX - 0.3, PY, 2.2], O, Oy); fx2(t, t0 + 0.06, [PX + 4.3, PY, 2.2], G, Go);
      O.pose(ps(idle(t), { rUp: 12, lUp: 6 })); G.pose(ps(idle(t + 1), { rUp: 6 })); Oy.pose(ps(idle(t), hit([[t0, { bob: -0.3 }], [t0 + 0.35, { rUp: 150, lUp: 150, bob: 0.4 }], [t0 + 0.7, { rUp: 130, lUp: 140, bob: 0 }]], t))); Go.pose(ps(idle(t), STOOP(t, sm(t, t0, t0 + 0.5)), { turn: -20 }));
      face(Go, t, [[0, 'stunned'], [t0 + 0.5, 'appalled']]); C(cam, t / d, [PX + 2.4, PY + 3.2, 14], [PX + 2.2, PY + 3.4, 12.4], [PX + 2, PY + 3.8, 1], [PX + 2, PY + 3.8, 1], 26); }; },
  // 3 — Sunrise to sunset. Then you swap back.
  //   Blocking: the whole bay at golden hour — the town, the cove, Gull Rock far out with the sun behind it; gulls cross. (scale shot)
  //   Camera: high crane drifting down toward the bay, lens 20.
  (S, cam) => { const E = PROM(S, cam, { time: 'golden' }); E.focus(60, -20);
    return (t, d) => { E.update(t, cam); C(cam, t / d, [52, 46, 70], [44, 36, 58], [6, 2, -90], [2, 0, -96], 20); }; },
  // 4 — Mr. Okafor spent his swap day doing kickflips.
  //   Blocking: thirteen-year-old Mr. Okafor (cap, cardigan, bow tie) rolls down the funbox ramp, pops a kickflip over the box and lands it; two skater kids cheer behind.
  //   Camera: low side track along the funbox, lens 24, tilting up with the jump.
  (S, cam) => { const E = PROM(S, cam, { time: 'golden', at: [124, 6] }); const A = mk(S, OKA_YOUNG, 'okafor13', 'cheese', [112, PY, 5], 90, 0.86); const B = skateboard46(S); B.g.scale.setScalar(0.86);
    const k1 = townie(S, 3, [124, PY, -0.4], 20, 'eager'), k2 = townie(S, 4, [129, PY, -0.6], -20, 'cheerful'); k2.root.scale.setScalar(0.86); k2.s = 0.86;
    return (t, d) => { E.update(t, cam); const x = lerp(111, 133, sm(t, 0, d)); const jt = (t - 1.0) / 1.0, jy = jt > 0 && jt < 1 ? Math.sin(jt * Math.PI) * 2.6 : 0; const rampY = x > 115 && x < 120 ? 0 : 0; const top = x > 121.6 && x < 126.4 ? 1.2 : 0;
      const y = PY + Math.max(jy, top); B.g.position.set(x, y, 5); B.g.rotation.set(jt > 0.1 && jt < 0.8 ? (jt - 0.1) / 0.7 * Math.PI * 2 : 0, Math.PI / 2, 0); place(A, x, y + 0.28, 5, 90);
      A.pose(ps(idle(t), { rUp: 60 + Math.sin(t * 3) * 10, lUp: 55, rLeg: 10, lLeg: -14, lean: 8, bob: jt > 0 && jt < 1 ? -0.3 * Math.sin(jt * 3.14) : -0.1, turn: -40 }));
      k1.pose(ps(idle(t), hit([[1.4, { rUp: 0 }], [1.7, { rUp: 160, lUp: 150, bob: 0.3 }]], t))); k2.pose(ps(idle(t + 2), hit([[1.5, { rUp: 0 }], [1.8, { rUp: 150, bob: 0.2 }]], t))); face(k1, t, [[0, 'eager'], [1.6, 'starstruck']]);
      C(cam, t / d, [x - 2, PY + 1.6, 16], [x + 1, PY + 2.4, 15], [x, PY + 2.6 + jy * 0.4, 5], [x, PY + 2.6, 5], 24); }; },
  // 5 — His grandson spent it yelling at pigeons.
  //   Blocking: the grandson, now eighty (grey stubble, red tee), on a bench shaking his fist at six pigeons pecking at his feet; they ignore him.
  //   Camera: low 3/4 from the pigeons' side, slow push (lens 30).
  (S, cam) => { const E = PROM(S, cam); const [bx, bz] = BZ[0]; const A = mk(S, GSON_OLD, 'grandson80', 'scold', [bx - 0.4, 0, bz], 0); sitOn(A, SEAT); const P = pigeons(S, 6, bx, bz + 3.4, 1);
    return (t, d) => { E.update(t, cam); A.pose(ps(idle(t), SIT, talk(t, 1.2), { rFwd: 70 + Math.sin(t * 14) * 18, rUp: 20, lean: 12, nod: 14 })); face(A, t, [[0, 'scold'], [d * 0.55, 'furious']]); P.forEach((p, i) => p.peck(t, 1, i * 0.37));
      C(cam, t / d, [bx + 4.4, PY + 1.6, bz + 9.2], [bx + 3.6, PY + 1.8, bz + 8.2], [bx - 0.4, PY + 2.8, bz + 1], [bx - 0.4, PY + 2.9, bz + 1], 28); }; },
  // 6 — I'm Cleo. Yesterday, I turned thirteen.
  //   Blocking: Grandma's kitchen, afternoon. Cleo (13) at the table blows out the 1 and the 3; Grandma Winnie claps across from her. Cut: Cleo's face, a tiny polite smile.
  //   Camera: two-shot from the front (lens 22) → close 3/4 on Cleo (lens 34).
  (S, cam) => { const E = KIT(S, cam, { time: 'day' }); const A = cleo(S, 'happy', [-3.4, 0, -0.5], 90); sitOn(A, K46.seat); const Wn = win(S, 'cheerful', [3.4, 0, -0.5], -90); sitOn(Wn, K46.seat);
    return (t, d) => { const [i, p] = seg(t, d, [0.48]); E.update(t); const blow = sm(t, 0.3, 0.8) * (1 - sm(t, 1.0, 1.3)); E.cake.userData.flames.forEach(f => f.visible = t < 0.9);
      A.pose(ps(idle(t), SIT, { lean: 16 * blow, nod: 6 * blow, rFwd: 40, lFwd: 40 })); Wn.pose(ps(idle(t + 1), SIT, t > 0.9 ? { rFwd: 70 + Math.sin(t * 16) * 10, lFwd: 70 - Math.sin(t * 16) * 10, rUp: -14, lUp: -14 } : { rFwd: 30, lFwd: 30 }));
      face(A, t, [[0, 'pout'], [1.0, 'tinysmile' === '' ? 'happy' : 'softsmile']]); face(Wn, t, [[0, 'cheerful'], [0.9, 'beam']]);
      if (!i) C(cam, p, [0.4, 5.4, 9.6], [0.2, 5.2, 8.6], [0, 3.6, -0.5], [0, 3.6, -0.5], 22); else faceCam(cam, p, hd(A), 90, { dist: 6.4, lens: 34, side: 0.9 }); Wn.root.visible = !i; }; },
  // 7 — I'd been avoiding my grandma for months.
  //   Blocking: Cleo slumps over her phone; across the table Grandma leans in, talking, hopeful; Cleo doesn't look up, thumbs scrolling. Grandma's smile fades.
  //   Camera: over Grandma's shoulder onto Cleo (lens 30), slow push.
  (S, cam) => { const E = KIT(S, cam, { time: 'day' }); const A = cleo(S, 'flat', [-3.4, 0, -0.5], 90); sitOn(A, K46.seat); const Wn = win(S, 'cheerful', [3.4, 0, -0.5], -90); sitOn(Wn, K46.seat); const Ph = phone46(S);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), SIT, { rFwd: 62, lFwd: 58, rUp: -18, lUp: -20, nod: 22, lean: 6 })); hold(Ph, A, 'R', -0.3, 0.4, 0.1); Ph.rotation.set(-0.9, Math.PI / 2, 0);
      Wn.pose(ps(idle(t + 1), SIT, t < d * 0.6 ? talk(t) : {}, { lean: 10 * (1 - sm(t, d * 0.6, d)), rFwd: 40 })); face(Wn, t, [[0, 'cheerful'], [d * 0.62, 'frown']]); face(A, t, [[0, 'flat'], [d * 0.5, 'unimpressed']]);
      C(cam, t / d, [6.6, 5.6, 2.4], [5.8, 5.4, 1.6], [-3.4, 3.4, -0.6], [-3.4, 3.4, -0.6], 30); }; },
  // 8 — Grandma Winnie tells the same story every visit.
  //   Blocking: Grandma at the photo wall, tapping the old frame and talking with both hands; in front, Cleo sinks lower in her chair, chin on her fist. (planted visual: the old photo)
  //   Camera: medium from the table side, both in frame, the photo sharp (lens 26), slow drift left.
  (S, cam) => { const E = KIT(S, cam, { time: 'day' }); const Wn = win(S, 'eager', [-5.9, 0, -0.6], 24); const A = cleo(S, 'flat', [3.4, 0, -0.5], -90); sitOn(A, K46.seat);
    return (t, d) => { E.update(t); Wn.pose(ps(idle(t), talk(t), hit([[0, { rUp: 10 }], [0.4, { rUp: 110, rFwd: -24 }], [1.2, { rUp: 100, rFwd: -18, lFwd: 60, lUp: 20 }], [2.0, { rUp: 112, rFwd: -26, lFwd: 40 }]], t), { turn: 30 * sm(t, 0.2, 0.6) - 10 }));
      A.pose(ps(idle(t), SIT, { lean: 6 + 10 * sm(t, 0, d), rFwd: 70, lFwd: 70, rUp: -20, lUp: -20, nod: 14, bob: -0.25 * sm(t, 0, d) })); face(Wn, t, [[0, 'eager'], [1.4, 'happy']]); face(A, t, [[0, 'flat'], [d * 0.5, 'drowsy']]);
      C(cam, t / d, [6.8, 5.8, 9.4], [6.0, 5.6, 8.8], [-3.0, 4.2, -1.2], [-3.4, 4.3, -1.4], 24); }; },
  // 9 — "The summer I swam to Gull Rock."
  //   Blocking: the old sepia photo fills the frame: a girl on the shingle pointing out at the rock. Grandma's finger taps it.
  //   Camera: insert, slow push-in (lens 40) — the photo is the plant.
  (S, cam) => { const E = KIT(S, cam, { time: 'day' }); const Wn = win(S, 'eager', [-5.9, 0, 0.9], 24); S.userData.creep = 0;
    return (t, d) => { E.update(t); Wn.pose(ps(idle(t), talk(t), { rUp: 110 + Math.sin(t * 6) * 4, rFwd: -24 })); const [x, y, z] = K46.photo;
      C(cam, t / d, [x + 5.2, y + 0.3, z - 0.6], [x + 4.2, y + 0.2, z - 0.4], [x, y, z], [x, y - 0.05, z], 34); }; },
  // 10 — I've heard it forty times.
  //   Blocking: Cleo's face, mouthing along word for word, then a big eye-roll.
  //   Camera: close 3/4, push (lens 36).
  (S, cam) => { const E = KIT(S, cam, { time: 'day' }); const A = cleo(S, 'flat', [-0.6, 0, 3.2], -150); sitOn(A, 1.7);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), SIT, t < d * 0.55 ? talk(t, 0.6) : {}, { rFwd: 40, lFwd: 40, nod: 6, lean: 6 })); face(A, t, [[0, 'flat'], [d * 0.55, 'eyeroll']]); faceCam(cam, t / d, hd(A, 0), -150, { dist: 6.2, lens: 36, side: -0.9, look: -0.25 }); }; },
  // 11 — At sunrise, I was seventy-nine.
  //   Blocking: next morning, sunrise in the window. Cleo, now seventy-nine (silver buns, wrinkles, glasses, same hoodie), lifts her hands in front of her face and stares at them.
  //   Camera: low front push-in against the bright window (lens 30 → 34).
  (S, cam) => { const E = KIT(S, cam, { time: 'morning' }); E.cake.visible = false; const A = cleo(S, 'blank', [-1.8, 0, -4.4], 8, true);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), hit([[0.2, { rFwd: 10, lFwd: 10 }], [0.8, { rFwd: 74, lFwd: 70, rUp: -24, lUp: -22, nod: 18 }]], t), { bob: -0.1 })); face(A, t, [[0, 'blank'], [0.9, 'bugeyes'], [d * 0.75, 'terror']]);
      C(cam, t / d, [-0.6, 5.6, 4.4], [-0.9, 5.5, 3.2], [-1.8, 4.3, -4.4], [-1.8, 4.4, -4.4], 30); }; },
  // 12 — Creaky knees. Same hoodie.
  //   Blocking: she tries a little squat — the knees lock halfway, she winces and grabs them; cut: she straightens up slowly and plucks at the mint hoodie, unimpressed.
  //   Camera: full-body side (lens 26) → medium front (lens 30).
  (S, cam) => { const E = KIT(S, cam, { time: 'morning' }); E.cake.visible = false; const A = cleo(S, 'wince', [-1.8, 0, -4.0], 20, true);
    return (t, d) => { const [i, p] = seg(t, d, [0.5]); E.update(t); if (!i) { const k = sml([[0, 0], [0.5, 1], [0.7, 0.85], [1, 0.9]], p); A.pose(ps(idle(t), { rLeg: 30 * k, lLeg: 30 * k, bob: -0.6 * k, lean: 24 * k, rFwd: 40 + 30 * k, lFwd: 40 + 30 * k, rUp: -20, lUp: -20 })); face(A, t, [[0, 'determined'], [d * 0.22, 'wince']]);
        C(cam, p, [5.2, 3.6, 2.4], [4.6, 3.6, 1.8], [-1.8, 2.6, -4], [-1.8, 2.5, -4], 26); }
      else { A.pose(ps(idle(t), STOOP(t, 0.6), { rFwd: 40, rUp: -10, lFwd: 40, lUp: -12, nod: 22 * sm(p, 0.2, 0.6) })); face(A, t, [[0, 'unimpressed']]); faceCam(cam, p, hd(A), 20, { dist: 7.8, lens: 30, side: 0.6, look: -0.8 }); } }; },
  // 13 — Grandma was thirteen, in pearls.
  //   Blocking: Grandma Winnie, now thirteen (auburn ringlets, the same cardigan and pearls), twirls into the kitchen, arms out; old Cleo in the foreground gapes.
  //   Camera: two-shot from the front wall, Winnie centre-frame, Cleo at frame left (lens 24).
  (S, cam) => { const E = KIT(S, cam, { time: 'morning' }); E.cake.visible = false; const Wn = win(S, 'beam', [1.8, 0, 3.4], 0, true); Wn.root.scale.setScalar(0.88); Wn.s = 0.88; const A = cleo(S, 'stunned', [-3.0, 0, 5.8], 60, true);
    return (t, d) => { E.update(t); Wn.root.rotation.y = (lerp(-200, 10, sm(t, 0, d * 0.75))) * D; Wn.root.position.x = lerp(3.6, 1.8, sm(t, 0, d * 0.6)); Wn.pose(ps(idle(t), { rUp: 110, lUp: 100, bob: Math.abs(Math.sin(t * 8)) * 0.15 }));
      A.pose(ps(idle(t), STOOP(t, 0.5), hit([[0.3, {}], [0.6, { lean: -10, rFwd: 30, lFwd: 30 }]], t), look(lookAt(A, [1.4, 4.2, 3.4]), 0.6))); face(A, t, [[0, 'stunned'], [d * 0.5, 'gasp']]); face(Wn, t, [[0, 'beam'], [d * 0.6, 'cheese']]);
      C(cam, t / d, [-0.6, 4.6, 13.6], [-0.4, 4.4, 12.8], [-0.4, 3.6, 4.0], [-0.2, 3.6, 4.0], 22); }; },
  // 14 — "Bye, sweetheart!"
  //   Blocking: young Winnie on the sill of the open side window, blows a kiss over her shoulder and hops out into the sunshine.
  //   Camera: medium from inside, the window bright (lens 28).
  (S, cam) => { const E = KIT(S, cam, { time: 'morning' }); E.cake.visible = false; E.sash(1); const Wn = win(S, 'cheese', [7.3, 2.5, 2.4], -100, true); Wn.root.scale.setScalar(0.88); Wn.s = 0.88;
    return (t, d) => { E.update(t); const k = sm(t, d * 0.5, d * 1.1); Wn.root.position.set(lerp(7.3, 8.6, k), 2.5 + Math.sin(k * Math.PI) * 0.6 - k * 1.2, 2.4); Wn.root.rotation.y = -100 * D;
      Wn.pose(ps(idle(t), { rUp: 150 + Math.sin(t * 14) * 14, lUp: 40, lean: -14 * k, rLeg: 40, lLeg: 20 })); C(cam, t / d, [1.6, 5.6, 6.2], [2.2, 5.6, 5.8], [7.2, 5.6, 2.4], [7.4, 5.6, 2.4], 28); }; },
  // 15 — At first, being old was great.
  //   Blocking: the promenade at midday; old Cleo strolls along the rail, sunlit, swinging her arms, grinning; a gull hops off the rail as she passes.
  //   Camera: dolly alongside her (lens 28).
  (S, cam) => { const E = PROM(S, cam); const A = cleo(S, 'beam', [140, PY, 4.2], 90, true);
    return (t, d) => { E.update(t, cam); const x = lerp(139, 143.5, t / d); place(A, x, PY, 4.2, 90); A.pose(ps(walk(t, 0.9, 26), { lean: 4, turn: -26 })); face(A, t, [[0, 'beam']]);
      C(cam, t / d, [x + 6.4, PY + 4.4, 11.4], [x + 6.6, PY + 4.4, 10.8], [x + 0.5, PY + 3.8, 4.2], [x + 0.8, PY + 3.8, 4.2], 28); }; },
  // 16 — Strangers gave me their seats.
  //   Blocking: at the bus stop two strangers on the bench spring up at once, offering their seats with both hands; Cleo lowers herself into the middle, delighted.
  //   Camera: from the kerb, medium wide (lens 24), slow push.
  (S, cam) => { const E = PROM(S, cam); E.bus(420); const [sx, sz] = B46.stop; const bz = sz - 4.6; const a1 = townie(S, 0, [sx - 2.4, 0, bz], 0, 'happy'), a2 = townie(S, 1, [sx + 2.4, 0, bz], 0, 'cheerful'); const A = cleo(S, 'eager', [sx + 0.2, PY, bz + 3.6], 180, true);
    return (t, d) => { E.update(t, cam); const up = sm(t, 0.15, 0.5); for (const [B, x, s] of [[a1, sx - 2.4 - up * 1.4, -1], [a2, sx + 2.4 + up * 1.4, 1]]) { place(B, x, lerp(SEAT - 1.5 + 0.0, PY, up), bz + up * 1.0, 0); B.pose(ps(idle(t), up < 0.99 ? { rLeg: 90 * (1 - up), lLeg: 90 * (1 - up) } : {}, { rFwd: 70 * up, lFwd: 70 * up, rUp: -s * 20 * up, lUp: s * 20 * up, lean: 10 * up })); }
      const sit = sm(t, 0.7, 1.3); place(A, PX * 0 + sx, lerp(PY, SEAT - 1.5, sit), lerp(bz + 2.6, bz + 0.1, sm(t, 0.2, 0.9)), lerp(160, 0, sm(t, 0.3, 0.9))); A.pose(ps(idle(t), { rLeg: 90 * sit, lLeg: 90 * sit, lean: 10 * (1 - sit) })); face(A, t, [[0, 'eager'], [1.1, 'beam']]); face(a1, t, [[0, 'happy'], [0.3, 'eager']]);
      allow(S, ['cleo79', 'town0'], ['cleo79', 'town1']); C(cam, t / d, [sx + 7.6, PY + 4.4, bz + 9.6], [sx + 6.8, PY + 4.3, bz + 8.6], [sx, PY + 2.8, bz + 0.8], [sx, PY + 2.8, bz + 0.8], 24); }; },
  // 17 — Free coffee!
  //   Blocking: at the kiosk the boy slides a coffee across the counter with a wink and waves away her coins; Cleo clutches it like a trophy.
  //   Camera: close two-shot from the side of the counter (lens 30).
  (S, cam) => { const E = PROM(S, cam); const T2 = mk(S, TEDDY, 'teddy', 'happy', [KX - 0.4, PY, KZ + 0.6], 0); const A = cleo(S, 'eager', [KX - 0.6, PY, KZ + 3.9], 180, true); const Cf = coffee46(S);
    return (t, d) => { E.update(t, cam); const k = sm(t, 0, 0.4); T2.pose(ps(idle(t), { rFwd: 80 * (1 - sm(t, 0.4, 0.8)), lUp: 30 * sm(t, 0.3, 0.6) })); A.pose(ps(idle(t), STOOP(t, 0.4), { rFwd: 70, lFwd: 66, rUp: -20, lUp: -20 })); const hpos = pinky(A, 'R');
      Cf.position.set(lerp(KX, hpos.x, sm(t, 0.35, 0.6)), lerp(PY + 3.25, hpos.y - 0.7, sm(t, 0.35, 0.6)), lerp(KZ + 1.6, hpos.z, sm(t, 0.35, 0.6))); face(A, t, [[0, 'eager'], [0.4, 'sparkle']]); face(T2, t, [[0, 'happy'], [0.3, 'wink']]);
      C(cam, t / d, [KX + 5.2, PY + 4.8, KZ + 8.4], [KX + 4.6, PY + 4.6, KZ + 7.8], [KX - 0.4, PY + 4.0, KZ + 2.2], [KX - 0.4, PY + 4.0, KZ + 2.2], 26); }; },
  // 18 — I called a man "young man." He said, "Yes, ma'am."
  //   Blocking: a huge bearded man in a blazer; tiny old Cleo pats his elbow and wags a finger up at him; he shrinks, nods, hands behind his back like a schoolboy.
  //   Camera: low over Cleo's shoulder up at him (lens 26) → his face, sheepish (lens 34).
  (S, cam) => { const E = PROM(S, cam); const Bg = mk(S, BIG, 'bigman', 'stern', [158, PY, 6.4], -90, 1.15); const A = cleo(S, 'stern', [153.6, PY, 6.4], 90, true); allow(S, ['cleo79', 'bigman']);
    return (t, d) => { const [i, p] = seg(t, d, [0.5]); E.update(t, cam); A.pose(ps(idle(t), STOOP(t, 0.4), t < d * 0.5 ? talk(t) : {}, { rFwd: 90, rUp: 10 + Math.sin(t * 9) * 8, lFwd: 20 }, look(lookAt(A, hd(Bg)), 0.8)));
      Bg.pose(ps(idle(t), t > d * 0.5 ? talk(t, 0.7) : {}, { nod: 10 + 16 * sm(t, d * 0.45, d * 0.6), rFwd: -20 * sm(t, d * 0.5, d * 0.7), lFwd: -20 * sm(t, d * 0.5, d * 0.7), lean: 4 * sm(t, d * 0.5, d * 0.7) })); face(Bg, t, [[0, 'stern'], [d * 0.4, 'nervous'], [d * 0.62, 'tinysmile' && 'puppyeyes']]); face(A, t, [[0, 'stern'], [d * 0.55, 'smug']]);
      A.root.visible = !i; if (!i) C(cam, p, [150.2, PY + 3.6, 12.2], [150.6, PY + 3.4, 11.6], [156.6, PY + 5.0, 6.4], [156.6, PY + 5.2, 6.4], 24); else faceCam(cam, p, hd(Bg), -90, { dist: 7.2, lens: 34, side: -1.6, look: -0.3 }); }; },
  // 19 — Then the bus left without me.
  //   Blocking: the teal GULL ROCK COVE bus pulls away from the stop; old Cleo shuffles after it waving her coffee, much too slow.
  //   Camera: wide from the far pavement, panning with the bus (lens 22).
  (S, cam) => { const E = PROM(S, cam); const [sx, sz] = B46.stop; const A = cleo(S, 'gasp', [sx - 6, PY, sz - 2.6], 90, true); const Cf = coffee46(S);
    return (t, d) => { E.update(t, cam); const bx = lerp(sx - 2, sx + 22, sm(t, 0, d * 1.3)); E.bus(bx); place(A, lerp(sx - 6, sx - 4, t / d), PY, sz - 2.6, 90); A.pose(ps(SHUFFLE(t), STOOP(t, 0.6), { rUp: 140 + Math.sin(t * 10) * 14, rFwd: 10 })); hold(Cf, A, 'R', -0.3);
      face(A, t, [[0, 'gasp'], [d * 0.5, 'frazzled']]); C(cam, t / d, [sx + 16, PY + 4.2, 9.4], [sx + 15, PY + 4.2, 9.0], [sx - 3, PY + 3, 14.6], [sx + 1, PY + 3, 15], 24); }; },
  // 20 — The cashier talked to me like a baby.
  //   Blocking: the kiosk boy leans right over the counter, talking slow and loud with huge hand gestures; Cleo, coffee in hand, stares back flat.
  //   Camera: profile two-shot across the counter (lens 28) → Cleo's flat face (lens 36).
  (S, cam) => { const E = PROM(S, cam); const T2 = mk(S, TEDDY, 'teddy', 'cheese', [KX - 0.4, PY, KZ + 0.6], 0); const A = cleo(S, 'flat', [KX - 0.4, PY, KZ + 4.8], 180, true); const Cf = coffee46(S);
    return (t, d) => { const [i, p] = seg(t, d, [0.55]); E.update(t, cam); T2.pose(ps(idle(t), talk(t, 1.4), { lean: 10, rFwd: 60 + Math.sin(t * 3) * 24, rUp: 40 + Math.sin(t * 3) * 20, lFwd: 40 - Math.sin(t * 3) * 16, lUp: 20, nod: 6 })); A.pose(ps(idle(t), STOOP(t, 0.4), { rFwd: 60, rUp: -20 })); hold(Cf, A, 'R', -0.5);
      face(T2, t, [[0, 'cheese'], [d * 0.5, 'bigmouth' === '' ? 'yell' : 'goofy']]); face(A, t, [[0, 'flat'], [d * 0.7, 'unimpressed']]);
      T2.root.visible = !i; if (!i) C(cam, p, [KX + 8.4, PY + 4.6, KZ + 3.0], [KX + 7.8, PY + 4.5, KZ + 3.0], [KX - 0.4, PY + 4.0, KZ + 2.3], [KX - 0.4, PY + 4.0, KZ + 2.3], 26); else faceCam(cam, p, hd(A), 180, { dist: 6.4, lens: 36, side: 0.9 }); }; },
  // 21 — My best friends walked right past me.
  //   Blocking: Priya and Jade stroll by on their phones, laughing; old Cleo waves both arms right in front of them — they walk straight past without a glance.
  //   Camera: medium wide from the road side (lens 26), slight pan with the girls.
  (S, cam) => { const E = PROM(S, cam); const A = cleo(S, 'eager', [148.6, PY, 6.2], 70, true); const Pr = mk(S, PRIYA, 'priya', 'haha', [158, PY, 8.6], -90), Jd = mk(S, JADE, 'jade', 'happy', [161, PY, 8.6], -90); const p1 = phone46(S), p2 = phone46(S);
    return (t, d) => { E.update(t, cam); const x = lerp(161, 153.2, t / d); place(Pr, x, PY, 8.6, -90); place(Jd, x + 4.6, PY, 8.6, -90); Pr.pose(ps(walk(t, 1.0, 26), { rFwd: 64, rUp: -14, nod: 18 })); Jd.pose(ps(walk(t + 0.4, 1.0, 26), { lFwd: 64, lUp: -14, nod: 18, ...talk(t, 0.6) }));
      hold(p1, Pr, 'R', -0.3); hold(p2, Jd, 'L', -0.3); A.pose(ps(idle(t), { rUp: 150 + Math.sin(t * 12) * 20, lUp: 140 - Math.sin(t * 12) * 20 }, look(lookAt(A, hd(Pr)), 0.6))); face(A, t, [[0, 'eager'], [d * 0.7, 'frown']]);
      C(cam, t / d, [153, PY + 4.6, 22.5], [152.4, PY + 4.6, 22.0], [153, PY + 3.4, 7], [152, PY + 3.4, 7], 22); }; },
  // 22 — Like I was a lamppost.
  //   Blocking: Cleo stands stock-still beside a teal lamp post in the same stiff pose; a pigeon flutters down onto her head; she doesn't move.
  //   Camera: symmetrical medium, lamp and Cleo side by side, slow push (lens 26).
  (S, cam) => { const E = PROM(S, cam); const A = cleo(S, 'flat', [152.4, PY, 0.2], 0, true); const P = pigeon46(S);
    return (t, d) => { E.update(t, cam); A.pose(ps(idle(t, 0.3), { rUp: 2, lUp: 2 })); const h = hd(A); const k = sm(t, 0.2, 0.75); P.g.position.set(lerp(h[0] + 4, h[0], k), lerp(h[1] + 3, h[1] + 0.62, k) + Math.sin(k * Math.PI) * 0.8, lerp(h[2] + 1, h[2], k)); P.g.rotation.y = -1.2; P.peck(t, k > 0.99 ? 1 : 0);
      face(A, t, [[0, 'flat'], [d * 0.6, 'blank']]); C(cam, t / d, [151.2, PY + 4.6, 10.6], [151.2, PY + 4.6, 9.6], [151.2, PY + 4.2, 0], [151.2, PY + 4.3, 0], 26); }; },
  // 23 — I told a lady the same story twice.
  //   Blocking: on a bench, Cleo chatters happily at the lady beside her; the lady slowly lowers her sunglasses, holds up two fingers and sighs.
  //   Camera: front two-shot on the bench (lens 26) → push in on the lady (lens 32).
  (S, cam) => { const E = PROM(S, cam); const [bx, bz] = BZ[1]; const A = cleo(S, 'cheerful', [bx - 1.25, 0, bz], 14, true); sitOn(A, SEAT); const L = mk(S, LADY, 'lady', 'flat', [bx + 1.25, 0, bz], -10); sitOn(L, SEAT); allow(S, ['cleo79', 'lady']);
    return (t, d) => { const [i, p] = seg(t, d, [0.5]); E.update(t, cam); A.pose(ps(idle(t), SIT, talk(t), { rFwd: 50 + Math.sin(t * 5) * 20, rUp: 10 }, look(lookAt(A, hd(L)), 0.6))); L.pose(ps(idle(t), SIT, hit([[d * 0.35, {}], [d * 0.6, { rFwd: 120, rUp: -6, nod: -6 }]], t)));
      face(L, t, [[0, 'flat'], [d * 0.55, 'eyeroll']]); face(A, t, [[0, 'cheerful']]);
      if (!i) C(cam, p, [bx, PY + 3.6, bz + 10.4], [bx, PY + 3.6, bz + 9.6], [bx, PY + 3.4, bz], [bx, PY + 3.4, bz], 26); else faceCam(cam, p, hd(L), -10, { dist: 6.6, lens: 32, side: -0.8 }); }; },
  // 24 — Then I remembered the other rule.
  //   Blocking: late afternoon, golden light: mid-step on the promenade Cleo stops dead, her smile drops; she turns her head slowly toward the sinking sun.
  //   Camera: close front push-in (lens 34), warm side light.
  (S, cam) => { const E = PROM(S, cam, { time: 'golden' }); const A = cleo(S, 'happy', [146, PY, 5.2], 10, true);
    return (t, d) => { E.update(t, cam); A.pose(ps(idle(t), { turn: -50 * sm(t, d * 0.45, d * 0.85), nod: -6 * sm(t, d * 0.45, d) })); face(A, t, [[0, 'happy'], [d * 0.3, 'stunned'], [d * 0.7, 'terror' === '' ? 'gasp' : 'worried']]); faceCam(cam, t / d, hd(A), 10, { dist: 7.0, lens: 34, side: -0.6, push: 1.4 }); }; },
  // 25 — Miss holding hands at sunset, and the swap lasts a year.
  //   Blocking: over her shoulder: the whole bay, Gull Rock and the sun already low over the sea; cut: her face in the warm light, worried, hand at her mouth.
  //   Camera: high over-the-shoulder at the rail, slow push toward the sun (lens 22) → close (lens 34).
  (S, cam) => { const E = PROM(S, cam, { time: 'golden' }); const A = cleo(S, 'worried', [134, PY, 0.6], 210, true);
    return (t, d) => { const [i, p] = seg(t, d, [0.58]); E.update(t, cam); A.pose(ps(idle(t), STOOP(t, 0.3), i ? { rFwd: 128, rUp: -10, nod: 10 } : { rFwd: 40, lFwd: 40, rUp: -10, lUp: -10 })); face(A, t, [[0, 'worried'], [d * 0.6, 'nervous']]);
      if (!i) C(cam, p, [137.5, PY + 7.6, 6.6], [136.8, PY + 7.2, 5.6], [20, 4, -96], [14, 4, -96], 22); else { A.root.rotation.y = 150 * D; faceCam(cam, p, hd(A), 150, { dist: 6.6, lens: 34, side: 0.7 }); } }; },
  // 26 — Skate park: she'd won a contest and left.
  //   Blocking: at the funbox a skater kid holds up a big gold ribbon and points off down the promenade; old Cleo, puffing, looks where he points.
  //   Camera: medium two-shot (lens 26), slight crane.
  (S, cam) => { const E = PROM(S, cam, { time: 'golden', at: [124, 6] }); const K = townie(S, 3, [126.6, PY, 8.6], -60, 'eager'); const A = cleo(S, 'frazzled', [121.4, PY, 9.4], 80, true); const rib = new THREE.Group(); S.add(rib);
    const rm = new THREE.MeshStandardMaterial({ color: 0xf2c030, metalness: 0.5, roughness: 0.3 }); const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.08, 20), rm); disc.rotation.x = Math.PI / 2; rib.add(disc); for (const s of [-1, 1]) { const tl = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.8, 0.04), new THREE.MeshStandardMaterial({ color: 0x2a6ad8 })); tl.position.set(s * 0.18, -0.7, 0); tl.rotation.z = s * 0.2; rib.add(tl); }
    return (t, d) => { E.update(t, cam); K.pose(ps(idle(t), talk(t), { lUp: 140, lFwd: 20, rFwd: 96 * sm(t, d * 0.35, d * 0.55), rUp: 10 })); hold(rib, K, 'L', 0.2); A.pose(ps(idle(t), STOOP(t, 0.6), { lean: 16 + Math.sin(t * 6) * 3, rFwd: 40, lFwd: 40 }, look(lookAt(A, t > d * 0.5 ? [100, PY + 4, 8] : hd(K)), 0.6)));
      face(A, t, [[0, 'frazzled'], [d * 0.55, 'worried']]); C(cam, t / d, [124, PY + 4.0, 20], [124, PY + 4.8, 19], [124, PY + 3.6, 9], [124, PY + 3.6, 9], 26); }; },
  // 27 — I ran. Well. I walked very fast.
  //   Blocking: old Cleo power-walks straight at the camera, elbows pumping, face scrunched; a pigeon waddles past her the other way — and it's faster.
  //   Camera: tracks backward in front of her, low (lens 28).
  (S, cam) => { const E = PROM(S, cam, { time: 'golden' }); const A = cleo(S, 'determined', [150, PY, 3], 270, true); const P = pigeon46(S);
    return (t, d) => { E.update(t, cam); const x = lerp(150, 146.6, t / d); place(A, x, PY, 4.6, 270); A.pose(ps(walk(t, 1.6, 22), { rFwd: 60 + Math.sin(t * 10) * 40, lFwd: 60 - Math.sin(t * 10) * 40, rUp: -20, lUp: -20, lean: 12 })); face(A, t, [[0, 'determined'], [d * 0.5, 'frazzled']]);
      P.g.position.set(lerp(143, 151, t / d), PY, 6.6); P.g.rotation.y = Math.PI / 2; P.head.rotation.x = Math.sin(t * 14) * 0.4;
      C(cam, t / d, [x - 7.4, PY + 3.2, 6.6], [x - 6.6, PY + 3.0, 6.6], [x, PY + 3.4, 4.8], [x, PY + 3.4, 4.8], 28); }; },
];
