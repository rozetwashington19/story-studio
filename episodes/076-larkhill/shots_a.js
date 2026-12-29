// Episode 076 — Who Keeps Stopping My Train? — lines 2–17: the rule, three proofs, Faye and the Number Nine, the empty platform at Larkhill, the fight, the tickets, the goose, the driver.
import * as THREE from 'three';
import { idle, walk, run, D, talk, lookAt, anticipate, sitOn, SIT, HUG, burst44, dog71, car76, cab76, goose76, horn76, drum76, case76, ticket76, lantern76, label55 } from '../../engine/kit.js';
import { W, C, CT, mk, faye, dad, pax, train, seat, brakeTo, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hn, sml, shake, look, face, hand, hold, hold2, allow, FAYE23, DAD_THEN, HUW, BANKS, COLIN, MARGE, bandP, kidP, paxP, M76, C76, CAB76, far } from './common.js';

const GY = M76.gy;
const sparks = (S, col, n = 30) => { const b = burst44(S, n, col); return (t, o, t0, speed = 8, life = 0.6, size = 0.4) => b(t, o, t0, { speed, size, life, up: 2, grav: 9 }); };
// a seated passenger
export const sit = (S, i, f, row, side = 'N') => { const A = pax(S, i, f, [0, 0, 0], 90); seat(A, row, side); sitOn(A, C76.seatY); return A; };
// inside the moving carriage: ride(S, cam, { time, station, cut, lit, cottageAt }) → { E, Car }
export const ride = (S, cam, o = {}) => { const E = W(S, cam, { time: o.time || 'dusk', station: o.station === undefined ? null : o.station, cottageAt: o.cottageAt || null, area: 46 }, [0, 6]); const Car = car76(S, { lit: o.lit ?? 1, cut: o.cut || null }); S.userData.creep = 0; return { E, Car }; };
export const LARK = { name: 'LARKHILL', trim: 0x2f5a44, lit: 1, sil: true };

export const SHOTS_A = [
  // 2 — A train only stops where somebody's waiting for you.
  //   Blocking: MOORSIDE halt, golden hour. (a) the Number Nine steams in fast from the west (motion from frame 0) and brakes beside a small girl bouncing on the platform; (b) the door slides open, a man with a case steps down and she crashes into his knees.
  //   Camera: (a) low on the platform past the girl toward the oncoming engine (lens 22); (b) from the building side on the hug (lens 30).
  (S, cam) => { const E = W(S, cam, { time: 'golden', station: { name: 'MOORSIDE', trim: 0x2a4a7a, lit: 0.5 } }, [6, 0]); const Tr = train(S, { real: true, lamp: 0.4 }); const K = mk(S, kidP(0), 'kid', 'eager', [6, 0, -1.2], -60, 0.7); const P = pax(S, 2, 'happy', [10, 0, 4], 180); const cs = case76(0x8a5a2a, 1.2, 0.9, 0.5); S.add(cs); allow(S, ['kid', 'pax2']);
    return (t, d) => { E.update(t); const cut = d * 0.56; if (t < cut) { const u = t / cut; Tr.X(brakeTo(t, -125, 0, cut)); Tr.U(t, 60 * (1 - u) + 2); Tr.car.doorN(0); place(K, 6, Math.abs(Math.sin(t * 9)) * 0.35, -1.2, -60 + 30 * u); K.pose(ps(idle(t, 1, 1), { rUp: 140 + Math.sin(t * 12) * 16, lUp: 120 - Math.sin(t * 12) * 16 })); face(K, t, [[0, 'eager'], [cut * 0.6, 'gleeful']]); P.root.visible = false; cs.visible = false;
        C(cam, u, [18.5, 2.3, -4.8], [17, 2.7, -4.4], [-12, 4.2, 4.5], [3, 4, 3.5], 22); shake(cam, t, cut * 0.75, 0.5, 0.5); }
      else { const u = t - cut, L = d - cut; Tr.X(0); Tr.U(t, 0); Tr.car.doorN(sm(u, 0, 0.3)); P.root.visible = true; cs.visible = true; const st = sm(u, 0.2, 0.75); place(P, 10, 0, lerp(4.2, 0.3, st), 180); const hg = sm(u, 0.7, 1.0); P.pose(ps(st < 1 ? walk(t, 1.3, 26) : idle(t, 1, 2), { lean: 16 * hg, bob: -0.45 * hg, rFwd: 50 * hg, lFwd: 30 + 30 * hg, rUp: -16 * hg, lUp: -16 * hg })); face(P, t, [[0, 'happy'], [cut + 0.6, 'beam']]); hold(cs, P, 'L', -0.9, 0, 0); cs.visible = hg < 0.3;
        const rn = sm(u, 0.3, 0.85); place(K, lerp(6, 9.4, rn), Math.abs(Math.sin(t * 12)) * 0.2 * (1 - hg), lerp(-1.2, -1.6, rn), lerp(-30, 20, rn)); K.pose(ps(rn < 1 ? run(t, 1.8, 44) : idle(t, 1, 1), { rUp: 100 * (1 - hg) + 20, lUp: 100 * (1 - hg) + 20, rFwd: 60 * hg, lFwd: 60 * hg })); face(K, t, [[0, 'gleeful']]);
        C(cam, u / L, [17.5, 3.6, -8.6], [16.4, 3.6, -7.6], [9.7, 2.9, -0.4], [9.7, 3.0, -0.6], 30); } }; },
  // 3 — Mister Banks gets a brass band, every Friday.
  //   Blocking: ASHBY, bunting everywhere. Mr Banks stands in the carriage door with his case; on the platform a four-piece band in red blows at him, two grandchildren jump under a WELCOME HOME GRANDPA banner. (b) his face: he has had this every Friday for years.
  //   Camera: (a) over his shoulder from inside the carriage (lens 22); (b) from the platform, close on his deadpan (lens 32).
  (S, cam) => { const E = W(S, cam, { time: 'golden', station: { name: 'ASHBY', trim: 0xa8342e, lit: 0.4, bunting: true } }, [10, 0]); const Car = car76(S, { lit: 0.6 }); Car.doorN(1); S.userData.creep = 0; const B = mk(S, BANKS, 'banks', 'flat', [9.4, 0, 2.9], 180); const cs = case76(0x6a4a2a, 1.2, 0.9, 0.5); S.add(cs);
    const band = [3.2, 7.7, 12.3, 16.8].map((x, i) => mk(S, bandP(i), 'band' + i, 'cheerful', [x, 0, -5.2], 0)); const horns = [0, 1, 3].map(() => { const h = horn76(); S.add(h); return h; }); const dr = drum76(); S.add(dr); const kids = [5.6, 14.4].map((x, i) => mk(S, kidP(i + 1), 'gk' + i, 'gleeful', [x, 0, -2.0], 0, 0.7));
    const bn = label55([['WELCOME HOME', 1], ['GRANDPA', 1]], { w: 8.6, h: 1.9, bg: '#fbf6ea', fg: '#c8281e', frame: '#f2c84a', px: 1024 }); bn.position.set(10, 6.0, -6.3); S.add(bn);
    return (t, d) => { E.update(t); const cut = d * 0.56; band.forEach((A, i) => { const b = Math.abs(Math.sin(t * 7 + i)) * 0.16; A.pose(ps(idle(t, 1, i), i === 2 ? { rFwd: 50 + Math.sin(t * 14) * 30, lFwd: 50 - Math.sin(t * 14) * 30, bob: b } : { rFwd: 96, lFwd: 80, rUp: -12, lUp: -14, nod: -8, bob: b, lean: -4 + Math.sin(t * 7 + i) * 4 })); });
      [0, 1, 3].forEach((bi, k) => { const A = band[bi], h = horns[k]; h.position.set(A.root.position.x, 4.1 + A.root.position.y + Math.abs(Math.sin(t * 7 + bi)) * 0.16, -5.2 + 0.75); h.rotation.x = -0.25 + Math.sin(t * 7 + bi) * 0.08; }); dr.position.set(12.3, 2.5, -4.2);
      kids.forEach((A, i) => { place(A, A.root.position.x, Math.abs(Math.sin(t * 10 + i * 1.7)) * 0.7, -2.0, 0); A.pose(ps(idle(t, 1, i), { rUp: 140 + Math.sin(t * 10 + i) * 14, lUp: 140 - Math.sin(t * 10 + i) * 14 })); });
      B.pose(ps(idle(t, 1, 3), { lFwd: 16, nod: t > cut ? 6 * sm(t, cut + 0.3, cut + 0.7) : 0, bob: t > cut ? -0.05 * Math.sin(clamp01((t - cut - 0.3) / 0.6) * Math.PI) : 0 })); hold(cs, B, 'L', -0.9, 0, 0); face(B, t, [[0, 'flat'], [cut + 0.55, 'eyeroll']]);
      if (t < cut) C(cam, t / cut, [12.4, 6.2, 7.6], [12.0, 6.0, 6.6], [9.2, 3.6, -4], [9.4, 3.7, -4], 20); else C(cam, (t - cut) / (d - cut), [8.4, 4.4, -1.5], [8.7, 4.5, -0.9], [9.4, 4.5, 2.9], [9.4, 4.55, 2.9], 32); }; },
  // 4 — Colin's wife is still mad, so Colin just waves.
  //   Blocking: inside the carriage, golden. Colin sits at the window; his own cottage slides past outside with Marge on the step, arms crossed. He waves, small and hopeful. (b) Marge: one glance at the train, then her nose goes up and she turns her head away.
  //   Camera: (a) across the carriage from the cut side, the cottage passing in the window (lens 28); (b) on Marge, the world sliding (lens 34).
  (S, cam) => { const { E, Car } = ride(S, cam, { time: 'golden', cut: 'S', cottageAt: [0, -15] }); const A = mk(S, COLIN, 'colin', 'puppyeyes', [0, 0, 0], 90); seat(A, 3, 'N'); sitOn(A, C76.seatY); const Mg = mk(E.g, MARGE, 'marge', 'stern', [0.3, GY + 0.5, -8.4], 18);
    return (t, d) => { E.update(t); const X = -26 + t * 22; E.scroll(X); Car.spin(t * 40); const cut = d * 0.55; A.pose(ps(idle(t, 1, 1), SIT, { turn: 62, lUp: 96 + Math.sin(t * 11) * 14, lFwd: 20, lean: -4 })); face(A, t, [[0, 'puppyeyes'], [cut * 0.8, 'weepy']]);
      const hm = sm(t, cut + 0.35, cut + 0.7); Mg.pose(ps(idle(t, 1, 2), { rUp: 34, lUp: 34, rFwd: -8, lFwd: -8, turn: -22 * (1 - hm) + 44 * hm, nod: -12 * hm })); face(Mg, t, [[0, 'stern'], [cut + 0.5, 'unimpressed']]);
      if (t < cut) C(cam, t / cut, [4.4, 4.3, -2.6], [3.9, 4.2, -2.0], [1.7, 3.9, 3.5], [1.7, 3.9, 3.5], 30); else { const u = (t - cut) / (d - cut); C(cam, u, [5.6 - X, GY + 4.6, -1.2], [5.0 - X, GY + 4.7, -1.8], [0.3 - X, GY + 4.9, -8.4], [0.3 - X, GY + 4.95, -8.4], 34); } }; },
  // 5 — One dog stops the five o'clock express.
  //   Blocking: OLD OAK, a bare platform. One small dog sits waiting; the whole express screams in and stops dead beside him in a shower of sparks. His tail goes mad.
  //   Camera: on the paving behind the dog, low, looking up at the engine as it arrives (lens 22). Scale shot.
  (S, cam) => { const E = W(S, cam, { time: 'golden', station: { name: 'OLD OAK', trim: 0xb8862a, plain: true } }, [8, 0]); const Tr = train(S, { coaches: 2, lamp: 0.4 }); const dg = dog71(0xd8a05a, 0x7a4a22); dg.scale.setScalar(0.72); S.add(dg); dg.position.set(9.5, 0, -1.4); const sp = sparks(S, 0xffc050, 40);
    return (t, d) => { E.update(t); const T = d * 0.62; const u = clamp01(t / T); Tr.X(brakeTo(t, -100, -15, T)); Tr.U(t, 70 * (1 - u)); sp(t, [14, -0.9, 4.3], T * 0.55, 10, 0.6, 0.45); sp(t, [9.5, -0.9, 4.3], T * 0.7, 10, 0.6, 0.45); sp(t, [4, -0.9, 4.3], T * 0.85, 9, 0.6, 0.45);
      const up = sm(t, T, T + 0.25); dg.userData.anim(t, { sit: 1 - up, wag: 1 + up, walk: up * 0.6, nod: -0.35 }); dg.position.y = Math.abs(Math.sin((t - T) * 9)) * 0.5 * up;
      C(cam, t / d, [14.2, 1.0, -6.0], [13.4, 1.25, -5.4], [4, 4.6, 5], [7, 4.4, 5], 22); shake(cam, t, T * 0.8, 0.8, 0.6); }; },
  // 6 — I'm Faye. I'm the conductor on the Number Nine.
  //   Blocking: the carriage at dusk, moving. Faye comes up the aisle toward us, clips the ticket of a passenger on her left without breaking stride; (b) her face: two fingers to the brim of her cap.
  //   Camera: (a) in the aisle ahead of her, backing off (lens 28); (b) close-up, 3/4 (lens 36).
  (S, cam) => { const { E, Car } = ride(S, cam, {}); const A = faye(S, 'happy', [-6, 0, 6], 90); const p0 = sit(S, 0, 'happy', 2, 'N'), p1 = sit(S, 1, 'flat', 0, 'S'), p3 = sit(S, 3, 'chill', 4, 'N'); const tk = ticket76('ASHBY'); tk.scale.setScalar(0.8); S.add(tk);
    return (t, d) => { E.update(t); E.scroll(300 + t * 26); Car.spin(t * 50); const cut = d * 0.5; const wk = sm(t, 0, cut * 0.85); const x = lerp(-6.4, -3.3, wk); place(A, x, 0, 6.7, 90);
      [p0, p1, p3].forEach((P, i) => P.pose(ps(idle(t, 1, i + 2), SIT, i === 0 ? { lFwd: 74, lUp: 10, turn: -30 } : { nod: 12 }))); hold(tk, p0, 'L', 0.25, 0, 0); tk.rotation.y = Math.PI / 2;
      if (t < cut) { const cl = sm(t, cut * 0.55, cut * 0.8) * (1 - sm(t, cut * 0.85, cut)); A.pose(ps(wk < 1 ? walk(t, 1.0, 24) : idle(t, 1, 1), { turn: 34 * cl, lFwd: 50 * cl, lUp: 10 * cl })); face(A, t, [[0, 'happy']]); C(cam, t / cut, [5.6, 4.6, 6.2], [6.6, 4.5, 6.1], [-3, 4.2, 6.3], [-2.6, 4.2, 6.3], 28); }
      else { const u = t - cut; const sl = hn([[0.15, 0], [0.4, 1], [0.95, 1], [1.2, 0]], u); A.pose(ps(idle(t, 1, 1), talk(t, 0.6), { rFwd: 118 * sl, rUp: 34 * sl, tilt: 4 * sl })); face(A, t, [[0, 'cheerful'], [cut + 0.5, 'happy']]); faceCam(cam, u / (d - cut), hd(A), 90, { dist: 6.6, lens: 36, side: 0.5, up: 0.1 }); } }; },
  // 7 — And every evening, at six twelve, we stop at Larkhill.
  //   Blocking: the whole moor at dusk: one tiny station with one glowing window, the village lights on the hill behind, and the Number Nine drawing in and stopping. (b) the station clock under the canopy: 6:12, the lit window beyond it.
  //   Camera: (a) high and far to the south-east, drifting down (lens 20) — scale shot, half the frame is sky; (b) close on the clock from the platform edge (lens 38).
  (S, cam) => { const E = W(S, cam, { time: 'dusk', station: LARK, area: 80 }, [0, 0]); const Tr = train(S, { coaches: 2 });
    return (t, d) => { E.update(t); const cut = d * 0.6; Tr.X(brakeTo(t, -150, -6, cut * 1.02)); Tr.U(t, t < cut ? 50 * (1 - t / cut) : 0);
      if (t < cut) C(cam, t / cut, [56, 16, 78], [50, 13.5, 70], [-4, 7, -4], [0, 6, -4], 20); else C(cam, (t - cut) / (d - cut), [-2.6, 4.5, 0.9], [-1.9, 4.7, 0.5], [0.8, 5.4, -3.2], [1.0, 5.3, -3.4], 38); }; },
  // 8 — Nobody gets on, nobody gets off.
  //   Blocking: from inside the carriage. The door is open; Faye stands in it with her back to us and looks up the platform, then down it. Lamp, bench, the lit window — and nobody. One dry leaf skitters past.
  //   Camera: over her shoulder from the aisle, slow push (lens 22).
  (S, cam) => { const E = W(S, cam, { time: 'dusk', station: LARK }, [8, 0]); const Car = car76(S, { lit: 1 }); Car.doorN(1); S.userData.creep = 0; const A = faye(S, 'flat', [10.7, 0, 3.6], 180); const leaf = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.34), new THREE.MeshStandardMaterial({ color: 0xc8782a, side: THREE.DoubleSide })); S.add(leaf);
    return (t, d) => { E.update(t); const tn = sml([[0, -44], [d * 0.45, -44], [d * 0.7, 46], [d, 40]], t); A.pose(ps(idle(t, 1, 1), { turn: tn, lFwd: 20, rUp: 8 })); leaf.position.set(14 - t * 5, 0.25 + Math.abs(Math.sin(t * 7)) * 0.5, -1.6 - t * 0.5); leaf.rotation.set(t * 9, t * 6, 0);
      C(cam, t / d, [11.3, 5.2, 8.9], [11.1, 5.1, 8.0], [6.4, 3.6, -7], [6.6, 3.7, -7], 22); }; },
  // 9 — Sixty seconds, then we roll. I've never stepped off.
  //   Blocking: (a) her boot comes out over the gap, hangs above the platform edge, and goes back in. (b) her face in the doorway looking at the lit window; she steps back and the door slides shut across her.
  //   Camera: (a) on the paving at the edge, close on the boot (lens 36); (b) from the platform, close on her face (lens 36).
  (S, cam) => { const E = W(S, cam, { time: 'dusk', station: LARK }, [8, 0]); const Car = car76(S, { lit: 1 }); S.userData.creep = 0; const A = faye(S, 'worried', [10, 0, 3.35], 180); const K = E.key(7.6, 1.6, 0.6, 0, 0, 0xffe2c0, 10);
    return (t, d) => { E.update(t); const cut = d * 0.42; K.intensity = t < cut ? 9 : 0; if (t < cut) { Car.doorN(1); const k = hn([[0.1, 0], [cut * 0.5, 1], [cut * 0.72, 1], [cut, 0]], t, x => x * x * (3 - 2 * x)); A.pose(ps(idle(t, 0.6, 1), { rLeg: 40 * k, lean: 4 * k })); C(cam, t / cut, [5.0, 0.7, -1.6], [5.6, 0.7, -1.2], [10, 0.8, 1.9], [10, 0.8, 1.9], 44); }
      else { const u = t - cut, L = d - cut; const bk = sm(u, L * 0.35, L * 0.6); place(A, 10, 0, 3.35 + bk * 0.9, 180); Car.doorN(1 - sm(u, L * 0.55, L * 0.9)); A.pose(ps(idle(t, 1, 1), look(lookAt(A, [4, 4.3, -7]), 0.8 * (1 - bk)), { nod: 10 * bk })); face(A, t, [[0, 'worried'], [cut + L * 0.4, 'frown']]); C(cam, u / L, [8.0, 4.6, -2.6], [8.4, 4.6, -1.7], [10, 4.55, 3.4], [10, 4.55, 3.6], 36); } }; },
  // 10 — Larkhill is where I grew up.
  //   Blocking: the running-in board, LARKHILL, big in the frame; beyond it the station, the lit window, the village on its hill — and the Number Nine pulling out to the east.
  //   Camera: on the platform west of the board, 3/4 on it, slow push (lens 28).
  (S, cam) => { const E = W(S, cam, { time: 'dusk', station: LARK, area: 70 }, [-10, 0]); const Tr = train(S, { coaches: 1 });
    return (t, d) => { E.update(t); Tr.X(26 + t * t * 7); Tr.U(t, 14 * t); C(cam, t / d, [-31, 3.3, 0.9], [-30, 3.6, 0.5], [-19.5, 5.0, -4], [-19, 5.1, -4], 28); }; },
  // 11 — I left at twenty-three, after a fight with my dad.
  //   Blocking: flashback, the same platform in daylight, nineteen years ago. Dad — the stationmaster, brown moustache, green uniform — and Faye at twenty-three with a suitcase, face to face, both talking at once. (b) her face: furious, then her eyes fill.
  //   Camera: (a) two-shot from across the track (lens 32); (b) close on her (lens 36).
  (S, cam) => { const E = W(S, cam, { time: 'day', station: { name: 'LARKHILL', trim: 0x2f5a44, lit: 0 } }, [0, 0]); S.userData.look = 'flash'; S.userData.comp = 1.4; const F = faye(S, 'angry', [-19.4, 0, -0.6], 90, FAYE23), Dd = dad(S, 'stern', [-14.0, 0, -0.6], -90, DAD_THEN); const cs = case76(0x3a7a9a, 1.5, 1.2, 0.6); cs.position.set(-21.2, 0, 0.4); S.add(cs); allow(S, ['faye', 'dad']);
    return (t, d) => { E.update(t); const cut = d * 0.55; F.pose(ps(idle(t, 1, 1), talk(t), { rFwd: 50 + Math.sin(t * 9) * 16, rUp: 20, lUp: 14 + Math.sin(t * 7) * 8, lean: 8 })); Dd.pose(ps(idle(t, 1, 2), talk(t + 0.4), { rFwd: 30 + Math.sin(t * 8 + 1) * 14, lUp: 26, rUp: 10, lean: 6 })); face(F, t, [[0, 'angry'], [cut, 'furious'], [cut + (d - cut) * 0.55, 'tearful']]);
      if (t < cut) C(cam, t / cut, [-15.6, 4.4, 15], [-16.2, 4.3, 13], [-16.7, 3.9, -0.6], [-16.7, 3.9, -0.6], 34); else faceCam(cam, (t - cut) / (d - cut), hd(F), 90, { dist: 6.4, lens: 36, side: 2.4, up: 0.1 }); }; },
  // 12 — "Go, then," he said. So I went.
  //   Blocking: (a) Dad: jaw set, one arm out toward the train. "Go, then." (b) the train leaving east; he stands alone on the long platform with the green flag hanging from his hand, getting smaller.
  //   Camera: (a) close on him (lens 36); (b) high and wide from the south-west, craning up (lens 22).
  (S, cam) => { const E = W(S, cam, { time: 'day', station: { name: 'LARKHILL', trim: 0x2f5a44, lit: 0 }, area: 70 }, [0, 0]); S.userData.look = 'flash'; S.userData.comp = 1.4; const Dd = dad(S, 'stern', [-14.0, 0, -0.6], -90, DAD_THEN); const Tr = train(S, { coaches: 1, lamp: 0.3, lit: 0.3 }); const fl = new THREE.Group(); const st = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2, 6), new THREE.MeshStandardMaterial({ color: 0x8a6a3a })); st.position.y = -1; const fg = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.8, 0.04), new THREE.MeshStandardMaterial({ color: 0x2fa85a })); fg.position.set(0.55, -1.6, 0); fl.add(st, fg); S.add(fl);
    return (t, d) => { E.update(t); const cut = d * 0.5; if (t < cut) { Tr.g.visible = false; const pt = hn([[0.1, 0], [0.4, 1]], t); Dd.pose(ps(idle(t, 1, 2), talk(t), { lUp: 84 * pt, lFwd: 10, nod: 4 })); place(Dd, -14.0, 0, -0.6, -90); face(Dd, t, [[0, 'stern']]); fl.visible = false; faceCam(cam, t / cut, hd(Dd), -90, { dist: 6.6, lens: 36, side: -1.6, up: 0.1 }); }
      else { const u = t - cut, L = d - cut; Tr.g.visible = true; Tr.X(48 + u * u * 16 + u * 10); Tr.U(t, 20); place(Dd, -3, 0, -0.6, 90); Dd.pose(ps(idle(t, 1, 2), { rFwd: 8, lUp: 6, nod: 8 * sm(u, L * 0.4, L) })); face(Dd, t, [[0, 'frown']]); fl.visible = true; hold(fl, Dd, 'R', 0.2, 0, 0); C(cam, u / L, [-30, 9, 24], [-36, 13, 31], [4, 3, 0], [6, 3, 0], 22); } }; },
  // 13 — So that stop wasn't for me.
  //   Blocking: the carriage at dusk, pulling out. Faye turns her back on the door window — the lit station sliding away behind her — tugs her cap down and walks up the aisle toward us.
  //   Camera: in the aisle, low-ish, backing away from her (lens 30).
  (S, cam) => { const { E, Car } = ride(S, cam, { station: LARK }); const A = faye(S, 'frown', [10, 0, 3.6], 180);
    return (t, d) => { E.update(t); E.scroll(4 + t * t * 5 + t * 3); Car.spin(t * t * 9); const tr = sm(t, d * 0.12, d * 0.42), wk = sm(t, d * 0.42, d); const ry = lerp(180, 270, tr); place(A, lerp(10, 6.6, wk), 0, lerp(3.6, 5.9, sm(t, d * 0.3, d * 0.7)), ry); const cp = Math.sin(clamp01((t - d * 0.3) / (d * 0.4)) * Math.PI); A.pose(ps(wk > 0 && wk < 1 ? walk(t, 0.9, 22) : idle(t, 1, 1), { rFwd: 118 * cp, rUp: 30 * cp, nod: 10 * tr })); face(A, t, [[0, 'frown'], [d * 0.5, 'flat']]);
      C(cam, t / d, [3.4, 4.3, 6.7], [2.4, 4.4, 6.5], [9.4, 4.4, 4.3], [7.6, 4.4, 5.6], 30); }; },
  // 14 — I checked every ticket. Nobody for Larkhill.
  //   Blocking: (a) Faye works her way up the aisle; one after another four passengers hold their tickets up. (b) she fans two tickets in front of her nose — ASHBY, MOORSIDE — and narrows her eyes.
  //   Camera: (a) from outside the cut wall, tracking with her (lens 26); (b) close on her face over the tickets (lens 36).
  (S, cam) => { const { E, Car } = ride(S, cam, { cut: 'S' }); const A = faye(S, 'suspicious', [-10, 0, 6], 90); const P = [0, 1, 2, 3].map(i => sit(S, i + 4, 'happy', i, 'N')); const tks = ['ASHBY', 'MOORSIDE', 'OLD OAK', 'ASHBY'].map(n => { const k = ticket76(n); k.scale.setScalar(0.8); S.add(k); return k; }); const t1 = ticket76('ASHBY'), t2 = ticket76('MOORSIDE'); S.add(t1, t2);
    return (t, d) => { E.update(t); E.scroll(600 + t * 26); Car.spin(t * 50); const cut = d * 0.52; const x = lerp(-10.5, 1.5, clamp01(t / cut)); P.forEach((p, i) => { const up = sm(t, cut * (0.1 + i * 0.2), cut * (0.25 + i * 0.2)); p.pose(ps(idle(t, 1, i), SIT, { lFwd: 100 * up, lUp: 8 * up, turn: -20 * up })); hold(tks[i], p, 'L', 0.3, 0, 0); tks[i].rotation.y = 0; tks[i].visible = up > 0.2 && t < cut; });
      t1.visible = t2.visible = t >= cut;
      if (t < cut) { place(A, x, 0, 7.6, 90); A.pose(ps(walk(t, 1.5, 28), { turn: 40, nod: 8 })); C(cam, t / cut, [x + 1.5, 4.7, 17], [x + 2.5, 4.6, 15.5], [x + 1, 3.6, 4], [x + 1, 3.6, 4], 26); }
      else { const u = t - cut, L = d - cut; place(A, 1.5, 0, 7.7, 90); A.pose(ps(idle(t, 1, 1), { rFwd: 96, lFwd: 96, rUp: -8, lUp: -8, nod: 8 - 14 * sm(u, L * 0.5, L * 0.75) })); face(A, t, [[0, 'suspicious'], [cut + L * 0.6, 'eyebrow']]); const h = hd(A); t1.position.set(h[0] + 1.75, h[1] - 0.95, h[2] - 0.55); t2.position.set(h[0] + 1.75, h[1] - 0.95, h[2] + 0.55); t1.rotation.y = t2.rotation.y = Math.PI / 2; t1.rotation.z = 0.16; t2.rotation.z = -0.16; faceCam(cam, u / L, h, 90, { dist: 6.4, lens: 36, side: -0.6, up: -0.1 }); } }; },
  // 15 — I asked every passenger. One was a goose.
  //   Blocking: (a) Faye bends to a man on the south side; he shrugs up to his ears. (b) she turns to the seat across the aisle: a goose, sitting up very straight, ticket in its beak. It honks. Her face does not move.
  //   Camera: in the aisle ahead of them looking back; (a) favouring the man (lens 30), (b) low on the goose with Faye behind it (lens 30).
  (S, cam) => { const { E, Car } = ride(S, cam, {}); const A = faye(S, 'eyebrow', [3.2, 0, 6.1], 90); const P = sit(S, 9, 'confused', 4, 'S'); const Gs = goose76(1.0); S.add(Gs); Gs.position.set(5.5, 1.7, 3.55); Gs.rotation.y = 90 * D;
    return (t, d) => { E.update(t); E.scroll(900 + t * 26); Car.spin(t * 50); const cut = d * 0.42; const sh = sm(t, cut * 0.3, cut * 0.6); P.pose(ps(idle(t, 1, 3), SIT, { rUp: 50 * sh, lUp: 50 * sh, rFwd: 30, lFwd: 30, bob: 0.1 * sh, turn: 40 })); face(P, t, [[0, 'confused']]);
      const hk = t > cut ? Math.max(0, Math.sin((t - cut - (d - cut) * 0.42) * 14)) * (t - cut > (d - cut) * 0.42 && t - cut < (d - cut) * 0.42 + 0.45 ? 1 : 0) : 0; Gs.userData.anim(t, { honk: hk, look: t > cut ? -0.5 * sm(t, cut, cut + 0.3) : 0.2 });
      if (t < cut) { A.pose(ps(idle(t, 1, 1), talk(t), { lean: 14, turn: -34, rFwd: 30 })); face(A, t, [[0, 'eyebrow']]); C(cam, t / cut, [10.6, 4.3, 5.8], [10.0, 4.2, 5.9], [4.6, 3.6, 7.4], [4.6, 3.6, 7.4], 30); }
      else { const u = t - cut; const tn = sm(u, 0, 0.3); A.pose(ps(idle(t, 0.5, 1), { turn: 40 * tn, nod: 10 * tn, lean: 4 })); face(A, t, [[0, 'eyebrow'], [cut + 0.25, 'flat']]); C(cam, u / (d - cut), [11.0, 3.7, 5.6], [10.4, 3.6, 5.4], [5.0, 3.5, 4.5], [5.0, 3.55, 4.5], 28); } }; },
  // 16 — I told the driver, "Skip Larkhill tonight."
  //   Blocking: the footplate at dusk, firebox glowing. Huw at the regulator; Faye leans in behind his shoulder and points up the line. He turns his head and raises one eyebrow.
  //   Camera: from outside the open south side, 3/4 front on both, slow push (lens 30).
  (S, cam) => { const E = W(S, cam, { time: 'dusk', station: null, area: 40 }, [0, 6]); const Cb = cab76(S, {}); S.userData.creep = 0; const H = mk(S, HUW, 'huw', 'chill', CAB76.driver, 90), A = faye(S, 'determined', [-2.7, 0, 4.4], 78); E.key(5, 6.5, 13, 2.4, 0, 0xffd8b0, 30);
    return (t, d) => { E.update(t); E.scroll(1200 + t * 26); Cb.fire(t); Cb.lever(0); const tn = sm(t, d * 0.35, d * 0.6); H.pose(ps(idle(t, 1, 2), { lFwd: 62, rFwd: 20, turn: -30 + 100 * tn, bodyTurn: 16 * tn, bob: Math.sin(t * 13) * 0.03 })); face(H, t, [[0, 'chill'], [d * 0.55, 'eyebrow']]);
      const pt = hn([[0.15, 0], [0.5, 1]], t); A.pose(ps(idle(t, 1, 1), t < d * 0.8 ? talk(t) : {}, { rFwd: 84 * pt, rUp: 6, lean: 10, turn: -28, bob: Math.sin(t * 13 + 1) * 0.03 })); face(A, t, [[0, 'determined']]);
      C(cam, t / d, [1.9, 5.0, 16.4], [1.5, 4.9, 15], [-0.7, 4.3, 6], [-0.7, 4.3, 6], 30); }; },
  // 17 — He never touched the brake. The train stopped anyway.
  //   Blocking: Huw lifts both hands off everything. Beside him the big red brake lever glows gold and hauls itself over; they both lurch; Larkhill's lit window slides into the open side of the cab behind them and stops. (b) they look at each other. He shrugs.
  //   Camera: same side, a little lower, shaking with the stop (lens 28), then a tighter two-shot (lens 38).
  (S, cam) => { const E = W(S, cam, { time: 'dusk', station: LARK, area: 46 }, [0, 0]); const Cb = cab76(S, {}); S.userData.creep = 0; const H = mk(S, HUW, 'huw', 'eyebrow', CAB76.driver, 90), A = faye(S, 'determined', [-2.7, 0, 4.4], 78); E.key(5, 6.5, 13, 2.4, 0, 0xffd8b0, 30); const sp = sparks(S, 0xffd060, 30);
    return (t, d) => { E.update(t); const T0 = d * 0.2, T1 = d * 0.52; const X = t < T0 ? -52 + t * 30 : brakeTo(t - T0, -52 + T0 * 30, 10, T1 - T0); E.scroll(X); Cb.fire(t); const lk = sm(t, T0, T0 + 0.3); Cb.lever(lk); sp(t, [CAB76.lever[0], 4.3, CAB76.lever[2]], T0 + 0.05, 5, 0.6, 0.3);
      const up = sm(t, d * 0.05, T0), lu = Math.sin(clamp01((t - T1 + 0.25) / 0.5) * Math.PI); const cut = d * 0.64; const sh = sm(t, cut + 0.25, cut + 0.6);
      H.pose(ps(idle(t, 1, 2), { rUp: 128 * up * (1 - sh) + 46 * sh, lUp: 128 * up * (1 - sh) + 46 * sh, lean: 14 * lu, turn: -30 + 100 * sm(t, cut, cut + 0.25), bob: 0.08 * sh })); face(H, t, [[0, 'eyebrow'], [T0, 'whoa'], [cut + 0.2, 'eyebrow']]);
      A.pose(ps(idle(t, 1, 1), { lean: 6 + 16 * lu, rFwd: 40 * lu, lFwd: 40 * lu, turn: -28 - 30 * sm(t, cut, cut + 0.25) })); face(A, t, [[0, 'determined'], [T0 + 0.15, 'stunned'], [cut + 0.3, 'flat']]);
      if (t < cut) { C(cam, t / cut, [2.2, 4.8, 16], [1.8, 4.8, 15], [-0.2, 4.0, 6], [-0.2, 4.0, 6], 28); shake(cam, t, T1 - 0.3, 0.9, 0.7); } else C(cam, (t - cut) / (d - cut), [0.9, 4.9, 14.6], [0.7, 4.9, 13.9], [-0.7, 4.5, 6.0], [-0.7, 4.5, 6.0], 34); }; },
];
