// Episode 033 (Time Out) — lines 32–61: the knock, eight hundred hands, the chase (fence, tree, pole, Mabel), the pool, the high dive, TIME OUT, the town stops, the picnic, "time in, dear".
import * as THREE from 'three';
import { POSES, SIT, idle, walk, run, D, camPath as C, seg, hit, track, talk, lookAt, anticipate, pinky, std, sitOn, sitGround, sob, mug, tagStreet33, poolPark33, TAG33, POOL33, itArrow33, balloon33, bus33, pole33, donut33, tray33, pie33, blanket33, burst25, briefcase } from '../../engine/kit.js';
import { arlo, mabel, quill, bo, mail, yoga, comm, town, ps, ramp, sm, lerp, headOf, place, faceCam, hd, allow, hold, hn, lin, sml, shake, arc, look, face, two, clamp01, V, POCKETS, REACH, HANDSUP, TPOSE, dash, pop, spots, mob } from './common.js';
import { ST, cm, mid } from './shots_a.js';

const RUNV = 9.5, P = POOL33;
const hop = (x, a, b, h) => x > a && x < b ? Math.sin((x - a) / (b - a) * Math.PI) * h : 0;
const PP = (S, o = {}) => poolPark33(S, { time: 'golden', ...o });
// instanced runners: everyone moves +x at v (optionally from t0), arms pumping or reaching
const runMob = (Mb, t, v, { reach = false, t0 = 0, dz = 0 } = {}) => Mb.update(t, { fn: (i, tt, o, ph) => ({ x: Mb.pts[i][0] + v * Math.max(0, tt - t0), z: Mb.pts[i][1] + dz, ry: Math.PI / 2, armR: reach ? 85 + Math.sin(tt * 9 + ph) * 14 : Math.sin(tt * 13 + ph) * 55, armL: reach ? 78 + Math.cos(tt * 8 + ph) * 14 : -Math.sin(tt * 13 + ph) * 55, bob: Math.abs(Math.sin(tt * 13 + ph)) * 0.3, lean: 12, spread: 6 }) });
// the crowd round the pool: deck in front of the water + the lawn behind it, with a clear lane from the low camera to the board
const poolPts = (n = 230, seed = 11, o = {}) => spots(n, seed, { x0: -21, x1: 21, z0: 1.6, z1: 34, ...o });
// the town's picnic (dusk): blankets, six seated leads, a seated instanced crowd
function picnic(S) { const E = ST(S, 'dusk'); const it = itArrow33(S); [[-1.5, 1.2, 0xc8281e], [-9.5, 0.4, 0x2a6ad8], [8.5, 0.2, 0x2a9a8a], [1.5, -3.6, 0xf2c21e], [-20, 2, 0xe86a8a], [19, 3, 0xc8281e], [-30, 0, 0x2a9a8a], [30, 1, 0x2a6ad8]].forEach(([x, z, c]) => blanket33(S, [x, z + 1.6], c));
  const A = arlo(S, 'happy', [-3.6, 0, 1.4], 24), M = mabel(S, 'cheerful', [1.4, 0, 1.0], -28), B = bo(S, 'haha', [-10.2, 0, -0.8], 38), Q = quill(S, 'happy', [8.8, 0, -1.0], -36), Ml = mail(S, 'beam', [1.6, 0, -4.8], 4), Y = yoga(S, 0, 'chill', [-15.6, 0, 3.2], 46); [A, M, B, Q, Ml, Y].forEach(sitGround);
  const pts = spots(150, 9, { x0: -64, x1: 64, z0: -4, z1: 7.4, avoid: [[0, 0, 13], [-10, 0, 9], [9, 0, 8]] }); const Mb = mob(S, pts, 14); const dn = donut33(); dn.scale.setScalar(1.15); S.add(dn); const pie = pie33(S); const bl = balloon33(S); bl.root.position.set(...TAG33.balloon); bl.flame(0.25); E.key(-1, 4.6, 9, 1.3); E.key(8, 4, 5, 0.7, 1);
  return { E, it, A, M, B, Q, Ml, Y, Mb, dn, pie, update(t, { arrow = 1 } = {}) { E.update(t); bl.update(t); Mb.update(t, { fn: (i, tt, o, ph) => ({ x: pts[i][0], z: pts[i][1], y: -1.9, ry: ph, armR: 60 + Math.max(0, Math.sin(tt * 2 + ph)) * 60, armL: 20, nod: 6, bob: Math.sin(tt * 2 + ph) * 0.03, spread: 10 }) });
      B.pose(ps(idle(t, 1, 2), SIT, { rUp: 40 + Math.abs(Math.sin(t * 8)) * 10, lUp: 30, bob: Math.abs(Math.sin(t * 8)) * 0.05, nod: -8 })); Q.pose(ps(idle(t, 1, 4), SIT, { rFwd: 70 + Math.sin(t * 3) * 20, turn: 20 })); Ml.pose(ps(idle(t, 1, 5), SIT, { rUp: 150 + Math.sin(t * 6) * 14, lFwd: 30 })); Y.pose(ps(idle(t, 1, 6), SIT, { rFwd: 30, lFwd: 30, nod: 4 })); if (arrow) it.follow(A, t, { k: arrow }); else it.at(0, -50, 0, 0, 0); } }; }

export const SHOTS_B = [
  // 32 — "Next morning, somebody knocked on my door."
  //   Blocking: Arlo's red front door from the porch: three knocks rattle it on its hinges; it swings open (overshoot) on Arlo in the hall, half asleep, mug in hand, mid-yawn.
  //   Camera: slow push toward the door, lens 28.
  (S, cam) => { const E = ST(S, 'morning'); const A = arlo(S, 'drowsy', [-34, 0.25, -13.2], 0); const mg = mug(S, 0xf4ecd8); mg.scale.setScalar(0.8); E.key(-33, 5, -8.5, 1.6);
    return (t, d) => { E.update(t); const op = d * 0.52, kn = t < op ? Math.max(0, Math.sin(t / op * Math.PI * 3)) ** 2 * (Math.sin(t * 60) * 0.012) : 0; E.door.open(hn([[0, 0], [op, 0], [op + 0.45, 0.92]], t) + kn);
      A.pose(ps(idle(t), { rFwd: hn([[0, 0], [op + 0.3, 0], [op + 0.6, 52]], t), rUp: -6, lUp: hn([[0, 0], [op + 0.3, 0], [op + 0.7, 150], [d, 60]], t), nod: hn([[0, 8], [op + 0.3, 8], [op + 0.7, -16], [d, 4]], t), tilt: 6 })); face(A, t, [[0, 'drowsy'], [op + 0.35, 'sleepy'], [d - 0.3, 'drowsy']]); hold(mg, A, 'R', [0, 0.0, 0.25]);
      C(cam, t / d, [-32.4, 4.5, -0.8], [-33.2, 4.6, -3.4], [-34, 4.0, -12.4], [-34, 4.2, -12.6], 26); }; },
  // 33 — "Eight hundred people. All holding out their hands."
  //   Blocking: (a) Arlo's view from the porch: the whole street packed from kerb to kerb — the baker, the mailman, the mayor and two more in the front row, hundreds behind — every one of them smiling, hands held out, bouncing.
  //   (b) Arlo in the doorway: sleepy → stunned → terror; the mug slips out of his hand. Camera: (a) high and wide over the crowd, slow rise, lens 20; (b) close-up, lens 34.
  (S, cam) => { const E = ST(S, 'morning'); E.door.open(0.92); const A = arlo(S, 'drowsy', [-34, 0.25, -13.0], 0); const mg = mug(S, 0xf4ecd8); mg.scale.setScalar(0.8); const it = itArrow33(S);
    const F = [bo(S, 'cheese', [-39.4, 0, -4.2], 172), mail(S, 'eager', [-34.9, 0, -3.4], 180), quill(S, 'gleeful', [-29.6, 0, -4.4], -172), town(S, 0, 'beam', [-44, 0, -4.6], 165), yoga(S, 1, 'eager', [-24.2, 0, -4.4], -165)];
    const pts = spots(210, 7, { x0: -66, x1: -4, z0: -0.5, z1: 11.5 }); const Mb = mob(S, pts, 3); E.key(-34, 6.5, -9.5, 2.2); E.key(-33, 5, -10, 1.3, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); Mb.update(t, { to: [-34, -12], arms: 84, hop: 0.2 }); F.forEach((P_, i) => P_.pose(ps(idle(t, 1, i), REACH(t, 1, i * 2), { bob: Math.abs(Math.sin(t * 6 + i)) * 0.12, nod: -10 })));
      const tb = d * 0.5, dr = tb + 0.55, fall = clamp01((t - dr) / 0.4); A.pose(ps(idle(t), { rFwd: fall > 0 ? 20 : 52, rUp: -6, lean: hn([[0, 0], [tb + 0.3, 0], [tb + 0.5, -8]], t), nod: -2 })); face(A, t, [[0, 'drowsy'], [tb + 0.25, 'stunned'], [tb + 0.7, 'terror']]);
      if (fall > 0) { const pr = pinky(A, 'R'); mg.position.set(pr.x, Math.max(0.5, pr.y - fall * fall * 3.6), pr.z + 0.3); mg.rotation.z = fall * 2; } else hold(mg, A, 'R', [0, 0, 0.25]); it.at(-34, -30, 0, 0, 0);
      if (k === 0) C(cam, q, [-34, 10.4, -11.6], [-34, 12.2, -11.4], [-34, 1.0, 3.5], [-34, 0.6, 3], 18); else C(cam, q, [-32.8, 5.1, -6.6], [-33.0, 5.1, -7.6], [-34, 4.7, -13], [-34, 4.7, -13], 30); }; },
  // 34 — "Tag me!" "No, me!" "I'll pay you!"
  //   Blocking: three fast close-ups along the front row, each speaker bouncing with both hands out: Bo ("Tag me!"), the mailman shoving in ("No, me!"), Mayor Quill waving a banknote over his head ("I'll pay you!").
  //   The crowd heaves behind them. Camera: 3/4 close-ups from Arlo's side, lens 34, each from a different side.
  (S, cam) => { const E = ST(S, 'morning'); const F = [bo(S, 'cheese', [-39.4, 0, -4.2], 176), mail(S, 'eager', [-34, 0, -3.6], 180), quill(S, 'gleeful', [-28.6, 0, -4.2], -176)]; const pts = spots(150, 7, { x0: -62, x1: -6, z0: 0.2, z1: 11.5 }); const Mb = mob(S, pts, 3);
    const note = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.5), new THREE.MeshBasicMaterial({ color: 0x4aa85a, side: THREE.DoubleSide })); S.add(note); E.key(-39, 5, -9, 2); E.key(-34, 5, -9, 2, 1); E.key(-29, 5, -9, 2, 2);
    return (t, d) => { const [k, q] = seg(t, d, [0.3, 0.6]); E.update(t); Mb.update(t, { to: [-34, -12], arms: 84, hop: 0.25 });
      F.forEach((P_, i) => P_.pose(ps(idle(t, 1, i), i === 2 ? { rUp: 150 + Math.sin(t * 12) * 16, lFwd: 80 } : REACH(t, 1, i * 2), { bob: Math.abs(Math.sin(t * 7 + i)) * (i === k ? 0.22 : 0.1), nod: -8 }, i === k ? talk(t, 1.3) : {}))); face(F[1], t, [[0, 'eager'], [d * 0.3, 'yell']]); face(F[2], t, [[0, 'gleeful'], [d * 0.6, 'cheese']]);
      const pr = pinky(F[2], 'R'); note.position.set(pr.x, pr.y + 0.35, pr.z); note.rotation.set(0, 0, Math.sin(t * 12) * 0.5);
      faceCam(cam, q, hd(F[k]), 180, { dist: 6.4, lens: 34, side: [0.9, -0.8, 0.9][k], up: 0.25, push: 0.5, look: [-0.3, -0.3, 0.2][k] }); }; },
  // 35 — "For a hundred years, this town ran away."
  //   Blocking: Arlo bolts down the track, left → right, arrow overhead, looking back over his shoulder; Bo, the mailman and the mayor lead the pack a few strides behind, arms out; the rest of the town floods the road behind them.
  //   Camera: low front 3/4, leading him, lens 26.
  (S, cam) => { const E = ST(S, 'morning'); const A = arlo(S, 'terror', [-30, 0, 1], 90); const it = itArrow33(S); const F = [bo(S, 'cheese', [0, 0, -3.4], 90), mail(S, 'eager', [0, 0, 4.8], 90), quill(S, 'gleeful', [0, 0, 0.6], 90)]; const pts = spots(110, 5, { x0: -74, x1: -50, z0: -8, z1: 9 }); const Mb = mob(S, pts, 4);
    return (t, d) => { E.update(t); const x = -30 + RUNV * t; A.root.position.x = x; A.pose(ps(run(t, 1.75, 46), { turn: hn([[0, 0], [d * 0.3, 0], [d * 0.45, 58], [d * 0.8, 58], [d * 0.95, 0]], t) })); face(A, t, [[0, 'terror'], [d * 0.5, 'gasp']]); it.follow(A, t);
      F.forEach((P_, i) => { P_.root.position.x = x - [8, 9.6, 12.6][i] + t * 0.5; P_.pose(ps(run(t + i * 0.37, 1.7, 46), REACH(t, 0.6, i))); }); runMob(Mb, t, RUNV, { reach: true }); E.key(x + 4, 4.4, 8, 1.3);
      cm(cam, [x + 9.4 - t * 0.5, 2.5, 9.4], [x - 2.4, 3.8, 0.6], 26); }; },
  // 36 — "Now it ran at me. All of it."
  //   Blocking: scale shot from high above the street: one tiny figure with a red arrow sprinting down the track, and behind him a river of people filling the road and both pavements from house to hedge.
  //   Camera: high crane, rising and travelling with him, lens 20.
  (S, cam) => { const E = ST(S, 'morning'); const A = arlo(S, 'terror', [-10, 0, 1], 90); const it = itArrow33(S); const pts = spots(250, 12, { x0: -86, x1: -22, z0: -10.5, z1: 11.5 }); const Mb = mob(S, pts, 6); const dust = burst25(S, 80, { col: 0xe8c8a8, size: 0.6, opacity: 0.5, seed: 5 });
    return (t, d) => { E.update(t); const x = -10 + RUNV * t; A.root.position.x = x; A.pose(run(t, 1.75, 46)); it.follow(A, t, { k: 1.5 }); runMob(Mb, t, RUNV * 1.04, { reach: true }); dust(t, 0, [x - 16, 0.4, 0], { spread: 9, up: 2.5, life: 0.5, grav: 2, loop: 0.3 });
      cm(cam, [x + 15 - t, 12.5 + t * 1.6, 21.5], [x - 9, 0.5, 0], 20); }; },
  // 37 — "I ran with my hands in my pockets."
  //   Blocking: tight on Arlo at full sprint with both hands jammed in his jacket pockets, shoulders up, elbows pinned; two townsfolk right behind him grab at his elbows and miss, 0.2 s apart.
  //   Camera: front 3/4 tracking, lens 28; the grabbing hands in soft focus behind him.
  (S, cam) => { const E = ST(S, 'morning'); const A = arlo(S, 'wince', [0, 0, 1], 90); const it = itArrow33(S); const T = [town(S, 0, 'eager', [0, 0, -2.6], 90), town(S, 2, 'cheese', [0, 0, 4.4], 90)];
    return (t, d) => { E.update(t); const x = RUNV * t; A.root.position.x = x; A.pose(ps(POCKETS(t), { turn: -24 })); face(A, t, [[0, 'wince'], [d * 0.55, 'determined']]); it.follow(A, t, { k: 0.8 });
      T.forEach((P_, i) => { const gr = Math.max(0, Math.sin(t * 3.2 + i * 1.6)); P_.root.position.x = x - 4.9 + gr * 0.9; P_.pose(ps(run(t + i * 0.4, 1.7, 46), { rFwd: 60 + gr * 34, lFwd: 54 + gr * 30, lean: 6 + gr * 8 })); }); E.key(x + 4, 4.4, 7, 1.5);
      cm(cam, [x + 9.4 - t * 0.3, 3.6, 7.8], [x - 0.8, 3.8, 1], 26); }; },
  // 38 — "The mailman jumped the fence again. Toward me."
  //   Blocking: Arlo runs along the garden fence. The mailman charges out of the garden, hurdles the fence straight at him with both arms out — Arlo sidesteps toward the lens without taking his hands out of his pockets —
  //   and the mailman lands flat on the track in a cloud of letters. Camera: wide from the road, panning right with Arlo, lens 22.
  (S, cam) => { const E = ST(S, 'morning'); const A = arlo(S, 'determined', [30, 0, -0.6], 90); const it = itArrow33(S); const Pm = mail(S, 'gleeful', [41.5, 0, -12], 0); const lt = burst25(S, 30, { col: 0xffffff, size: 0.42, seed: 6 }); E.key(40, 5, 9, 1.4);
    return (t, d) => { E.update(t); const x = 30 + RUNV * t, dg = sm(t, 0.75, 1.05) - sm(t, 1.5, 1.9); A.root.position.set(x, 0, -0.6 + dg * 3.6); A.pose(ps(POCKETS(t), { bodyTilt: -dg * 10 })); face(A, t, [[0, 'determined'], [0.8, 'gasp'], [1.5, 'smug']]); it.follow(A, t);
      const mt = Math.max(0, t - 0.25), z = Math.min(-12 + 9.2 * mt, -0.2), jy = hop(z, -8.0, -1.6, 3.2), dn = z >= -1.6 ? 1 : 0, sl = dn ? 1 - Math.exp(-(mt - 1.13) * 4) : 0; Pm.root.position.set(41.5, dn ? 0.5 : jy, z + sl * 2.2); Pm.root.rotation.set(0, 0, 0); if (dn) Pm.root.rotateX(86 * D); else if (jy > 0.3) Pm.root.rotateX(Math.min(1, jy / 2) * 34 * D);
      Pm.pose(jy > 0.3 || dn ? { rUp: 160, lUp: 160, rLeg: -10, lLeg: 14, nod: -30 } : ps(run(t, 1.8, 46), REACH(t, 0.5))); face(Pm, t, [[0, 'gleeful'], [1.3, 'dizzy']]); lt(t, 0.25 + 1.14, [41.5, 1, 0.5], { spread: 4, up: 4, life: 1.1, grav: 6 }); shake(cam, t, 0.25 + 1.14, 0.5);
      C(cam, t / d, [38.5, 2.8, 15.5], [45, 2.6, 14.5], [38.5, 3.1, -3], [48, 3.0, -1], 22); }; },
  // 39 — "The yoga class dropped out of the tree."
  //   Blocking: Arlo sprints past the big oak. One after another (0.35 s apart) the three yoga students step off their branches and drop behind him, landing in deep crouches with their arms already out; the last one rolls.
  //   Camera: low on the track looking up at the branches, small pan with Arlo, lens 22.
  (S, cam) => { const E = ST(S, 'morning'); const A = arlo(S, 'determined', [-31, 0, 1.4], 90); const it = itArrow33(S); const Y = TAG33.perch.map(([x, y, z], i) => yoga(S, i, 'sly', [x, y, z + 0.2], 10)); const t0 = [0.38, 0.74, 1.12]; const dust = [0, 1, 2].map(i => burst25(S, 24, { col: 0xd8e8b8, size: 0.3, opacity: 0.6, seed: i + 2 })); E.key(-22, 5, 6, 1.4);
    return (t, d) => { E.update(t); const x = -31 + RUNV * t; A.root.position.x = x; A.pose(ps(POCKETS(t), { nod: -4, turn: hn([[0, 0], [0.5, -40], [1.2, -40], [1.6, 0]], t) })); face(A, t, [[0, 'determined'], [0.5, 'gasp']]); it.follow(A, t);
      Y.forEach((P_, i) => { const [px, py, pz] = TAG33.perch[i], u = clamp01((t - t0[i]) / 0.42), ld = t0[i] + 0.42, cr = t > ld ? Math.exp(-(t - ld) * 5) : 0, ch = sm(t, ld + 0.15, ld + 0.5); P_.root.position.set(px + [-1.1, 0, 1.1][i] + u * [-0.4, 0.2, 0.6][i], py * (1 - u * u), pz + 0.2 + u * 3.4); P_.root.rotation.y = lerp(10, 42, sm(t, ld, ld + 0.3)) * D;
        P_.pose(u <= 0 ? ps(idle(t, 1, i), { rUp: 174, lUp: 174, rLeg: 24 }, anticipate(t, t0[i])) : u < 1 ? { rUp: 174, lUp: 174, rLeg: 30, lLeg: 30, nod: 10 } : ps(REACH(t, 0.7, i), { bob: -cr * 0.7, lean: 8 + cr * 26 + ch * 10, rLeg: cr * 40, lLeg: cr * 40 })); face(P_, t, [[0, 'sly'], [ld, 'eager']]); dust[i](t, ld, [px + 1.2, 0.3, pz + 3.6], { spread: 2.4, up: 2, life: 0.5, grav: 3 }); });
      C(cam, t / d, [-22.5, 1.8, 13.5], [-17.5, 2.0, 13], [-21.5, 4.6, -4], [-17.5, 4.2, -4], 22); }; },
  // 40 — "The baker swung his pole. I ducked."
  //   Blocking: Bo plants his feet at the kerb and swings the bread pole flat across the track like a scythe (anticipate, big follow-through that spins him half round); Arlo folds forward at full sprint and goes under it; the paddle whips past the lens.
  //   Camera: low front 3/4 on the swing, lens 24.
  (S, cam) => { const E = ST(S, 'morning'); const A = arlo(S, 'determined', [-17, 0, 0.6], 90); const it = itArrow33(S); const B = bo(S, 'furious', [-6.8, 0, -4.6], 20); const Pl = pole33(S, 8.0); Pl.loaf.visible = false; E.key(-3, 4.6, 8, 1.5);
    return (t, d) => { E.update(t); const x = -17 + RUNV * t, ts = 0.82, th = hn([[0, -150], [ts - 0.22, -162], [ts + 0.4, -18], [ts + 0.9, -4]], t, u => u * u * (3 - 2 * u)), dk = sm(t, ts - 0.12, ts + 0.08) - sm(t, ts + 0.42, ts + 0.7);
      B.root.rotation.y = (20 + (th + 150) * 0.42) * D; B.pose(ps(idle(t), anticipate(t, ts - 0.2, 1.6), { rFwd: 80, lFwd: 74, rUp: -8, lUp: -8, lean: 6 })); face(B, t, [[0, 'furious'], [ts + 0.5, 'dizzy']]); const h = mid(B); Pl.g.position.set(h[0], 4.75, h[2]); Pl.g.rotation.set(0, th * D, 0.02);
      A.root.position.x = x; A.pose(ps(POCKETS(t), { lean: dk * 52, nod: -dk * 34, bob: -dk * 0.35 })); face(A, t, [[0, 'determined'], [ts - 0.25, 'gasp'], [ts + 0.5, 'smug']]); const hh = headOf(A); it.at(hh.x, hh.y + 2.0 - dk * 0.2 + (dk > 0.5 ? 1.1 : 0) * 0, hh.z, t, 1 - dk * 0.75);
      C(cam, t / d, [3.2, 2.6, 10.4], [5.6, 2.8, 9.8], [-6.5, 3.8, -1.2], [-1.2, 3.6, -0.4], 24); }; },
  // 41 — "And out in front of them all, Mabel."
  //   Blocking: the head of the pack from the front: Bo and the mailman abreast, the crowd behind — then a small pink shape knifes up the middle between them, elbows going like pistons, and takes the lead.
  //   Camera: low, leading the pack, racking in on Mabel as she arrives, lens 28.
  (S, cam) => { const E = ST(S, 'morning'); const B = bo(S, 'furious', [0, 0, -3.8], 90), Ml = mail(S, 'eager', [0, 0, 5.0], 90), M = mabel(S, 'determined', [0, 0, 0.6], 90); const pts = spots(90, 8, { x0: -36, x1: -12, z0: -8, z1: 9 }); const Mb = mob(S, pts, 9);
    return (t, d) => { E.update(t); const bxp = RUNV * t, u = sm(t, 0.1, d * 0.75), mx = bxp + lerp(-11, 4.2, u); B.root.position.x = bxp - 1; Ml.root.position.x = bxp + 0.4; B.pose(ps(run(t, 1.6, 44), REACH(t, 0.5))); Ml.pose(ps(run(t + 0.4, 1.7, 46), REACH(t, 0.5, 2)));
      face(B, t, [[0, 'furious'], [d * 0.6, 'stunned']]); face(Ml, t, [[0, 'eager'], [d * 0.7, 'gasp']]); M.root.position.x = mx; M.pose(ps(run(t, 2.4, 48), { lean: 8 })); face(M, t, [[0, 'determined'], [d * 0.7, 'maniac']]); runMob(Mb, t, RUNV, { reach: true }); E.key(mx + 5, 4, 7, 1.6);
      cm(cam, [bxp + 12.5 - u * 1.5, 2.3, 4.2 - u * 1.2], [lerp(bxp, mx, u), 3.5, 0.6], 28); }; },
  // 42 — "I want my arrow back, dear!"
  //   Blocking: close on Mabel at full sprint, grinning, one hand stretched out in front of her, shouting it; the pack bobbing behind her.
  //   Camera: tight front 3/4 tracking, lens 36.
  (S, cam) => { const E = ST(S, 'morning'); const M = mabel(S, 'maniac', [0, 0, 0.6], 90); const pts = spots(70, 8, { x0: -30, x1: -8, z0: -8, z1: 9 }); const Mb = mob(S, pts, 9); const B = bo(S, 'furious', [0, 0, -4.4], 90);
    return (t, d) => { E.update(t); const x = RUNV * t; M.root.position.x = x; M.pose(ps(run(t, 2.4, 48), talk(t, 1.2), { rFwd: 58 + Math.sin(t * 9) * 6, rUp: -4, lean: 8, turn: -26 })); face(M, t, [[0, 'maniac'], [d * 0.6, 'gleeful']]); B.root.position.x = x - 6.4; B.pose(ps(run(t, 1.6, 44), REACH(t, 0.5))); runMob(Mb, t, RUNV, { reach: true }); E.key(x + 4, 4, 6, 1.7);
      cm(cam, [x + 5.9 - t * 0.25, 3.9, 4.4], [x + 0.2, 3.72, 0.6], 36); }; },
  // 43 — "I ran through the park, and up the ladder."
  //   Blocking: golden hour at the public pool. (a) Arlo tears in under the TAGALONG POOL arch and down the left side of the deck toward the high dive, the pack pouring through the arch behind him.
  //   (b) he climbs the tower's side ladder hand over hand, looking back down over his shoulder as the first hands arrive at the bottom rung. Camera: (a) high wide from across the pool, lens 20; (b) low angle up the ladder, lens 24.
  (S, cam) => { const E = PP(S); const A = arlo(S, 'terror', [-22, 0, 5], 90); const it = itArrow33(S); const pts = spots(70, 4, { x0: -52, x1: -29, z0: 3.4, z1: 8.6 }); const Mb = mob(S, pts, 7); const M = mabel(S, 'maniac', [-30, 0, 6], 90);
    const p2 = spots(26, 6, { x0: -16, x1: -5.4, z0: -26, z1: -14.6, avoid: [[-4.2, -19, 2.6], [-8.4, -10.8, 4.6]], lanes: [[-8.4, -10.8, -4.2, -19, 2.4]] }); const Mb2 = mob(S, p2, 8);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const tb = d * 0.5;
      if (k === 0) { const s = RUNV * t, a = [-22, 5], b = [-12.2, 2.4], c = [-11.8, -14], l1 = Math.hypot(b[0] - a[0], b[1] - a[1]); const pos = s < l1 ? [lerp(a[0], b[0], s / l1), lerp(a[1], b[1], s / l1), Math.atan2(b[0] - a[0], b[1] - a[1])] : [lerp(b[0], c[0], (s - l1) / 15.6), lerp(b[1], c[1], (s - l1) / 15.6), Math.atan2(c[0] - b[0], c[1] - b[1])];
        A.root.position.set(pos[0], 0, pos[1]); A.root.rotation.y = pos[2]; A.pose(POCKETS(t)); M.root.position.set(-31 + RUNV * t, 0, 6); M.pose(ps(run(t, 2.3, 48), { rFwd: 70 })); runMob(Mb, t, RUNV); Mb2.update(t, { fn: () => null }); E.key(-12, 6, 8, 1.6);
        cm(cam, [pos[0] + 6.5, 4.6, pos[1] + 10.5], [pos[0] - 0.6, 3.7, pos[1]], 24); }
      else { const y = 1.6 + (t - tb) * 3.4, cl = Math.sin(t * 9); A.root.position.set(P.ladder[0] - 1.05, y, P.ladder[1]); A.root.rotation.y = 90 * D; A.pose({ rFwd: 130 + cl * 30, lFwd: 130 - cl * 30, rLeg: 30 + cl * 30, lLeg: 30 - cl * 30, turn: -64, nod: 22 }); face(A, t, [[0, 'terror'], [tb + 0.6, 'gasp']]);
        M.root.position.set(-30, 0, 30); Mb.update(t, { fn: () => null }); Mb2.update(t, { to: [P.ladder[0], P.ladder[1]], arms: 150, hop: 0.3 }); E.key(-7, y + 4, -14, 2.2);
        C(cam, q, [-8.6, 2.0, -10.6], [-8.0, 2.4, -11.2], [-4.2, y + 3.4, -19], [-4.2, y + 4.6, -19], 24); }
      it.follow(A, t); }; },
  // 44 — "Out to the very end of the high dive."
  //   Blocking: side-on, backlit by the low sun: Arlo edges out along the diving board, arms out for balance, wobbling, one careful step at a time; he reaches the tip and looks down. The arrow hangs over him against the sky.
  //   Camera: level with the board from the side, slow track with him, lens 24 (silhouette, clouds, flags).
  (S, cam) => { const E = PP(S); const A = arlo(S, 'worried', [0, P.boardY, -16.4], 0); const it = itArrow33(S); it.ry = -Math.PI / 2; E.key(-7, 14.5, -9, 2.0);
    return (t, d) => { E.update(t); const u = sm(t, 0, d * 0.8), z = lerp(-16.4, -9.7, u), mv = Math.sin(ramp(t, 0, d * 0.8) * Math.PI), wb = Math.sin(t * 5.5) * 8; A.root.position.z = z; A.root.position.y = P.boardY + Math.sin(t * 6) * 0.03 * u;
      A.pose(ps(mv > 0.05 ? walk(t, 0.8, 16 * mv) : idle(t), { rUp: 72 + wb, lUp: 72 - wb, rFwd: 0, lFwd: 0, bodyTilt: wb * 0.4, nod: hn([[0, 8], [d * 0.8, 8], [d * 0.92, 30]], t), turn: -30 })); face(A, t, [[0, 'worried'], [d * 0.85, 'terror']]); it.follow(A, t);
      C(cam, t / d, [-17, 12.2, -8.5], [-15.5, 12.8, -6.5], [0, 14.2, -13.5], [0, 14.4, -11], 24); }; },
  // 45 — "Below me, eight hundred hands. Behind me, Mabel, climbing."   (the hook is the first half of this shot)
  //   Blocking: (a) from down in the crowd: a forest of raised hands in the foreground, and far above them Arlo on the very tip of the board, arms out, the red arrow over his head, the sun flaring behind the tower.
  //   (b) from the platform, looking straight down the ladder: Mabel climbing hand over hand, grinning up at us, the whole town packed round the foot of the tower. Camera: (a) low angle, slow push, lens 20; (b) high angle, lens 28.
  (S, cam) => { const E = PP(S); const A = arlo(S, 'terror', [0, P.boardY, -9.7], 0); const it = itArrow33(S); const M = mabel(S, 'determined', [P.ladder[0] - 0.95, 3, P.ladder[1]], 90);
    const pts = poolPts(210, 11, { lanes: [[2.5, 11, 0.9, 1.4, 1.5]], avoid: [[2.5, 10.6, 8.4]] }); const Mb = mob(S, pts, 5); const T = [town(S, 0, 'eager', [-3.6, 0, 4.2], 176), town(S, 2, 'cheese', [7.4, 0, 3.6], -170)];
    const p2 = spots(60, 6, { x0: -18, x1: -5.6, z0: -27, z1: -10, avoid: [[-4.2, -19, 2.4]] }); const Mb2 = mob(S, p2, 8);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const wb = Math.sin(t * 6) * 9; A.pose(ps(idle(t), { rUp: 70 + wb, lUp: 70 - wb, bodyTilt: wb * 0.5, nod: 28, rLeg: wb > 6 ? 14 : 0 })); it.follow(A, t);
      Mb.update(t, { to: [0, -9.7], arms: 152, hop: 0.3 }); Mb2.update(t, { to: [P.ladder[0], P.ladder[1]], arms: 150, hop: 0.3 }); T.forEach((P_, i) => P_.pose(ps(HANDSUP(t, 1, i * 2), { bob: Math.abs(Math.sin(t * 5 + i)) * 0.3 })));
      const y = 2.6 + (t - d * 0.5) * 2.2, cl = Math.sin(t * 9); M.root.position.y = Math.max(2.2, y); M.pose({ rFwd: 132 + cl * 28, lFwd: 132 - cl * 28, rLeg: 30 + cl * 28, lLeg: 30 - cl * 28, nod: -6, turn: -72 }); face(M, t, [[0, 'determined'], [d * 0.72, 'maniac']]);
      if (k === 0) { E.key(1, 15.5, -3.5, 2.6); E.key(3, 7.5, 14, 5, 1); C(cam, q, [2.6, 2.7, 11.4], [2.3, 3.0, 9.8], [0.2, 11.4, -9.7], [0.2, 12.0, -9.7], 23); }
      else { E.key(-8, M.root.position.y + 4, -14.5, 2.6); C(cam, q, [-9.2, 5.6, -13.0], [-8.8, 6.2, -13.4], [-4.2, M.root.position.y + 3.2, -19], [-4.2, M.root.position.y + 3.6, -19], 28); } }; },
  // 46 — "And then I remembered nineteen twelve."
  //   Blocking: close on Arlo at the tip of the board, wind in his jacket: he looks down left, down right (terror) … then stops, eyes going up and away as the thought lands (thinking → a slow, dawning grin).
  //   Camera: front close-up hanging over the water, slow push, lens 34; sky and tinted clouds behind him.
  (S, cam) => { const E = PP(S); const A = arlo(S, 'terror', [0, P.boardY, -9.7], 0); const it = itArrow33(S); E.key(1.5, 18, -4, 2.6);
    return (t, d) => { E.update(t); A.pose(ps(idle(t, 1.5), { rUp: 40 + Math.sin(t * 5) * 6, lUp: 40 - Math.sin(t * 5) * 6, turn: hn([[0, -34], [d * 0.22, 36], [d * 0.48, 0]], t), nod: hn([[0, 26], [d * 0.44, 26], [d * 0.6, -12]], t), tilt: hn([[0, 0], [d * 0.5, 0], [d * 0.64, 8]], t) })); face(A, t, [[0, 'terror'], [d * 0.5, 'thinking'], [d * 0.84, 'sly']]); it.follow(A, t, { k: 0.7 });
      faceCam(cam, t / d, hd(A), 0, { dist: 7.8, lens: 34, side: 1.0, up: 0.2, push: 1.3, look: 0.1 }); }; },
  // 47 — "The one thing nobody in this town ever did."
  //   Blocking: from behind and above Arlo: his back and the arrow in the foreground, the board pointing out over the water, and beyond it the whole town — hundreds of raised, grabbing hands from the pool's edge to the trees. He lowers his arms and straightens up.
  //   Camera: high, behind him, slow rise, lens 20 (scale shot: crowd of hundreds).
  (S, cam) => { const E = PP(S); const A = arlo(S, 'determined', [0, P.boardY, -9.7], 0); const it = itArrow33(S); const pts = poolPts(260, 11, { z1: 40 }); const Mb = mob(S, pts, 5); const ps2 = spots(50, 3, { x0: -21, x1: 21, z0: -15, z1: -1, avoid: [[0, -8, 9.6]] }).filter(p => Math.abs(p[0]) > 10.2); const Mb2 = mob(S, ps2, 2);
    return (t, d) => { E.update(t); const u = sm(t, d * 0.2, d * 0.7); A.pose(ps(idle(t), { rUp: lerp(66, 0, u), lUp: lerp(66, 0, u), nod: lerp(24, -4, u), lean: lerp(6, -3, u) })); it.follow(A, t); Mb.update(t, { to: [0, -9.7], arms: 152, hop: 0.3 }); Mb2.update(t, { to: [0, -9.7], arms: 150, hop: 0.3 });
      C(cam, t / d, [2.4, 18.6, -20.2], [2.0, 20.2, -21.2], [0, 9.5, 2], [0, 9.0, 3], 18); }; },
  // 48 — "So I spread my arms, and made a giant T."
  //   Blocking: hero low angle from the crowd, the sun behind him: Arlo dips (anticipate) and snaps both arms straight out — a perfect T against the sky. In the foreground the raised hands hesitate and begin to sink, a few at a time.
  //   Camera: low angle, push and tilt up to him, lens 22.
  (S, cam) => { const E = PP(S); const A = arlo(S, 'determined', [0, P.boardY, -9.7], 0); const it = itArrow33(S); const pts = poolPts(190, 11, { lanes: [[2.2, 11, 0.9, 1.4, 1.5]], avoid: [[2.1, 9.8, 8.4]] }); const Mb = mob(S, pts, 5); E.key(1, 15.5, -3.5, 2.8); E.key(3, 7.5, 14, 5, 1);
    return (t, d) => { E.update(t); const ts = d * 0.42; A.pose(ps(idle(t, 0.5), anticipate(t, ts, 1.8), hit([[0, { rUp: 0, lUp: 0 }], [ts, { rUp: 0, lUp: 0 }], [ts + 0.3, TPOSE]], t))); face(A, t, [[0, 'determined'], [ts + 0.2, 'stern']]); it.follow(A, t);
      Mb.update(t, { to: [0, -9.7], fn: (i, tt, o, ph) => { const dr = sm(tt, ts + 0.3 + ph * 0.12, ts + 0.8 + ph * 0.12); return { ...o, arms: lerp(o.arms, 70, dr), armL: lerp(o.armL, 60, dr), bob: o.bob * (1 - dr) }; } });
      C(cam, t / d, [2.2, 2.8, 10.8], [1.9, 3.3, 8.8], [0.1, 11.6, -9.7], [0.1, 12.8, -9.7], 22); }; },
  // 49 — "Time out!"
  //   Blocking: extreme close-up: Arlo bellows it with his whole body, arms still out in the T; the frame shakes with the shout.
  //   Camera: tight front close-up, small punch-in, lens 40.
  (S, cam) => { const E = PP(S); const A = arlo(S, 'yell', [0, P.boardY, -9.7], 0); const it = itArrow33(S); E.key(1.2, 18, -4.5, 2.8);
    return (t, d) => { E.update(t); A.pose(ps(TPOSE, talk(t, 1.6), { lean: 8, nod: -10, bob: Math.sin(t * 22) * 0.03 })); it.follow(A, t); faceCam(cam, t / d, hd(A), 0, { dist: 6.4, lens: 40, side: 0.5, up: -0.1, push: 0.9, look: 0.0 }); shake(cam, t, 0.05, 0.9, 0.9); }; },
  // 50 — "Everybody froze."
  //   Blocking: the front row at the pool's edge, frozen mid-grab like statues: Bo on one leg with the pole over his head (he wobbles), the mailman mid-lunge, the mayor with his banknote in the air; the crowd behind them stock-still, arms at every angle.
  //   Only eyes move. Camera: slow sideways glide along their faces from over the water, lens 26.
  (S, cam) => { const E = PP(S); const B = bo(S, 'stunned', [-6.4, 0, 3.4], 172), Ml = mail(S, 'blank', [-1.2, 0, 4.2], 184), Q = quill(S, 'stunned', [4.2, 0, 3.4], 190); const Pl = pole33(S, 7); Pl.loaf.visible = false; const pts = poolPts(170, 11, { z0: 6.4 }); const Mb = mob(S, pts, 5); E.key(-1, 5, -3, 1.2);
    return (t, d) => { E.update(t); B.pose({ rUp: 150, lUp: 150, rLeg: 62, bodyTilt: Math.sin(t * 2.4) * 2.5, tilt: Math.sin(t * 2.4) * 2, turn: Math.sin(t * 0.9) * 14 }); const h = mid(B); Pl.g.position.set(h[0] - 3, h[1] + 0.2, h[2]); Pl.g.rotation.set(0, 0.2, 0.05 + Math.sin(t * 2.4) * 0.03);
      Ml.pose({ rFwd: 86, lFwd: 74, lean: 22, rLeg: -30, lLeg: 44, turn: hn([[0, 0], [d * 0.5, 0], [d * 0.7, -30]], t) }); Q.pose({ rUp: 152, lFwd: 70, lLeg: 30, turn: hn([[0, 0], [d * 0.3, 0], [d * 0.5, 28]], t) });
      Mb.update(0, { to: [0, -9.7], arms: 130, hop: 0.0, k: 1, fn: (i, tt, o, ph) => ({ ...o, arms: 60 + (ph * 37 % 100), armL: 40 + (ph * 53 % 110), bob: 0 }) });
      C(cam, t / d, [-6.6, 3.9, -5.4], [2.6, 3.9, -5.8], [-5.2, 4.2, 3.6], [3.0, 4.2, 3.6], 26); }; },
  // 51 — "The baker put down his pole."
  //   Blocking: Bo lets the long pole tip down out of his hands and clatter flat on the tiles (it bounces once); his shoulders drop, he breathes out and wipes his brow with the back of his hand.
  //   Camera: medium from over the water, slow push, lens 28.
  (S, cam) => { const E = PP(S); const B = bo(S, 'stunned', [-4, 0, 3.6], 168); const Pl = pole33(S, 7); Pl.loaf.visible = false; const pts = poolPts(120, 11, { z0: 7.5 }); const Mb = mob(S, pts, 5); E.key(-3, 5, -3, 1.3);
    return (t, d) => { E.update(t); const dr = clamp01((t - d * 0.2) / 0.5), y = lerp(5.6, 0.2, dr * dr) + hop(t, d * 0.2 + 0.5, d * 0.2 + 0.8, 0.5); Pl.g.position.set(-7.6, y, 2.2); Pl.g.rotation.set(0, 0.25, lerp(0.5, 0, dr));
      B.pose(ps(idle(t), { rUp: hn([[0, 140], [d * 0.2, 140], [d * 0.45, 4]], t), lUp: hn([[0, 140], [d * 0.2, 140], [d * 0.45, 4], [d * 0.62, 4], [d * 0.78, 0]], t), lFwd: hn([[0, 0], [d * 0.62, 0], [d * 0.8, 128]], t), bob: -sm(t, d * 0.4, d * 0.6) * 0.1, nod: hn([[0, -10], [d * 0.45, 10]], t) })); face(B, t, [[0, 'stunned'], [d * 0.5, 'relieved']]);
      Mb.update(t, { to: [0, -9.7], arms: 20, hop: 0.02 }); C(cam, t / d, [-2.0, 4.3, -6.8], [-2.6, 4.3, -5.6], [-4.6, 3.9, 3.6], [-4.4, 4.0, 3.6], 28); }; },
  // 52 — "The mailman shook somebody's hand. First time ever."
  //   Blocking: (a) the mailman and a neighbour face each other a careful arm's length apart; hands come up slowly, stop, then clasp (hit) and pump up and down. (b) close on the mailman: his lip wobbles, then the biggest grin of his life.
  //   Camera: (a) two-shot from over the water, lens 24; (b) close-up, lens 38, slow push.
  (S, cam) => { const E = PP(S); allow(S, ['mail', 'town1']); const Ml = mail(S, 'nervous', [-2.45, 0, 3.6], 122), T1 = town(S, 1, 'nervous', [2.45, 0, 3.6], -122); const pts = poolPts(110, 11, { z0: 7.8 }); const Mb = mob(S, pts, 5); E.key(0, 5, -3, 1.3);
    return (t, d) => { const [k, q] = seg(t, d, [0.52]); E.update(t); const cl = d * 0.3, up = hn([[0, 10], [d * 0.14, 46], [cl - 0.1, 50], [cl + 0.12, 82]], t), sh = t > cl + 0.12 ? Math.sin((t - cl) * 13) * 9 : 0;
      Ml.pose(ps(idle(t), { rFwd: up + sh, rUp: -14, nod: k ? -4 : 10 })); T1.pose(ps(idle(t, 1, 3), { rFwd: up + sh, rUp: -14, nod: 6 })); face(Ml, t, [[0, 'nervous'], [cl + 0.2, 'tearful'], [d * 0.75, 'beam']]); face(T1, t, [[0, 'nervous'], [cl + 0.3, 'happy']]);
      Mb.update(t, { to: [0, -9.7], arms: 20, hop: 0.02 }); if (k === 0) C(cam, q, [0.6, 4.3, -7.8], [0.3, 4.2, -6.6], [0, 3.8, 3.6], [0, 3.8, 3.6], 24); else C(cam, q, [0.3, 4.7, -3.4], [0.0, 4.7, -2.6], [-2.45, 4.5, 3.6], [-2.45, 4.5, 3.6], 38); }; },
  // 53 — "The bus stopped. People actually got on."
  //   Blocking: golden Main Street: the mint bus glides in and — for the first time in its life — brakes to a full stop (it rocks forward and settles). Three people waiting in a neat line look at each other; the commuter steps up into the doorway, briefcase in hand, beaming.
  //   Camera: 3/4 along the side of the bus toward the queue, small push, lens 24.
  (S, cam) => { const E = ST(S); const B = bus33(S); const Cm = comm(S, 'stunned', [6.6, 0, 4.8], -90); const bc = briefcase(S); const T = [town(S, 4, 'ooh', [11.2, 0, 5.0], -90), town(S, 6, 'happy', [15.8, 0, 4.7], -90)]; E.key(4, 5, 12, 1.3);
    return (t, d) => { E.update(t); const st = d * 0.42, u = clamp01(t / st), ex = 1 - (1 - u) * (1 - u), bxp = lerp(-18, -2, ex), door = bxp + B.doorX; B.root.position.set(bxp, 0, 0.8); B.roll(16 * ex / 1); B.root.rotation.z = t > st ? -0.03 * Math.exp(-(t - st) * 5) * Math.cos((t - st) * 14) : -0.012 * u;
      const go = sm(t, st + 0.5, d - 0.15), mv = Math.sin(ramp(t, st + 0.5, d - 0.15) * Math.PI); Cm.root.position.set(lerp(6.6, door + 0.1, go), go > 0.8 ? (go - 0.8) / 0.2 * 0.95 : 0, lerp(4.8, 3.7, sm(t, d * 0.75, d))); Cm.root.rotation.y = lerp(-90, -150, sm(t, d * 0.75, d)) * D;
      Cm.pose(ps(mv > 0.05 ? walk(t, 1.1, 30 * mv) : idle(t), { turn: mv > 0.05 ? 20 : 40 })); face(Cm, t, [[0, 'stunned'], [st + 0.3, 'tearful'], [d * 0.8, 'beam']]); hold(bc, Cm, 'L', [0, 0, 0]);
      T.forEach((P_, i) => { P_.root.position.x = [11.2, 15.8][i] - go * 3.6; P_.pose(ps(mv > 0.05 ? walk(t + i, 1.1, 26 * mv) : idle(t, 1, i * 2), { turn: 34 }, t > st && t < st + 0.6 ? look(lookAt(P_, hd(T[1 - i])), 0.6) : {})); }); face(T[1], t, [[0, 'happy'], [st + 0.2, 'gasp'], [st + 0.8, 'cheerful']]);
      C(cam, t / d, [-3, 4.4, 21], [-2, 4.2, 19.5], [2.6, 3.6, 2.5], [3.0, 3.6, 2.8], 22); }; },
  // 54 — The mayor cried a little. "Is it over? Who won?"
  //   Blocking: outside the Town Hall. (a) close on Mayor Quill: chin wobbling, he dabs one eye with his knuckle. (b) two-shot: he turns to Arlo, palms up — "Is it over? Who won?" — and Arlo answers with a slow shrug.
  //   Camera: (a) close-up, lens 36; (b) two-shot, lens 24, the NO TIME OUTS banner over their heads.
  (S, cam) => { const E = ST(S); const Q = quill(S, 'weepy', [9.4, 0, -4], -18), A = arlo(S, 'happy', [3.4, 0, -4], 34); const it = itArrow33(S); E.key(7, 5, 5, 1.4);
    return (t, d) => { const [k, q] = seg(t, d, [0.4]); E.update(t); const tb = d * 0.4; Q.root.rotation.y = lerp(-18, -44, sm(t, tb - 0.1, tb + 0.3)) * D;
      Q.pose(k === 0 ? ps(idle(t), sob(t, 0.8), { rFwd: hn([[0, 40], [d * 0.12, 124]], t), rUp: -12, nod: 8 }) : ps(idle(t), talk(t), hit([[0, { rFwd: 40 }], [tb + 0.25, { rUp: 46, lUp: 46, rFwd: 34, lFwd: 34 }]], t), look(lookAt(Q, hd(A)), 0.5))); face(Q, t, [[0, 'weepy'], [tb, 'confused']]);
      A.pose(ps(idle(t), look(lookAt(A, hd(Q)), 0.5), hit([[0, {}], [d * 0.78, {}], [d * 0.9, { rUp: 40, lUp: 40, rFwd: 26, lFwd: 26, bob: 0.08, tilt: 8 }]], t))); face(A, t, [[0, 'happy'], [d * 0.8, 'confused']]); it.follow(A, t);
      if (k === 0) faceCam(cam, q, hd(Q), -18, { dist: 6.8, lens: 36, side: 0.6, up: 0.1, push: 0.7 }); else two(cam, q, 6.4, 4.4, -4, { dist: 15, lens: 24, push: 1.2, up: 0.6 }); }; },
  // 55 — "Nobody knew. Nobody was keeping score."
  //   Blocking: a slow pan along three townspeople in a row outside the bakery — Bo, the mailman, Mabel — each shrugging in turn as the camera reaches them (0.4 s apart) and looking to the next one for the answer. Mabel, last, shrugs with a tiny sly smile.
  //   Camera: lateral pan left → right, lens 28.
  (S, cam) => { const E = ST(S); const B = bo(S, 'confused', [-9.8, 0, -4], 14), Ml = mail(S, 'confused', [-3.6, 0, -4], 0), M = mabel(S, 'happy', [2.0, 0, -4], -14); E.key(-4, 5, 6, 1.4);
    return (t, d) => { E.update(t); [[B, 0.15, Ml], [Ml, 0.4, M], [M, 0.68, Ml]].forEach(([P_, f, nx], i) => { const ts = d * f; P_.pose(ps(idle(t, 1, i * 2), anticipate(t, ts), hit([[0, {}], [ts, {}], [ts + 0.25, { rUp: 44, lUp: 44, rFwd: 30, lFwd: 30, bob: 0.1, tilt: i % 2 ? -8 : 8 }], [ts + 0.9, { rUp: 10, lUp: 10 }]], t), t > ts + 0.3 ? look(lookAt(P_, hd(nx)), 0.7) : {})); }); face(M, t, [[0, 'happy'], [d * 0.8, 'sly']]); face(B, t, [[0, 'confused'], [d * 0.4, 'thinking']]);
      C(cam, t / d, [-9.6, 4.3, 8.6], [1.6, 4.2, 8.0], [-9.4, 4.1, -4], [1.6, 3.9, -4], 28); }; },
  // 56 — "So we had a picnic. The whole town, sitting down."
  //   Blocking: dusk, lamps lit: checked blankets all down the running track, the whole town sitting on them. Front blanket: Mabel hands Arlo a slice of pie (he takes it, grinning); Bo laughs with his whole body; the mayor gestures through a story; the mailman waves at everyone.
  //   Camera: low and wide at blanket height, slow push, lens 22.
  (S, cam) => { const Pc = picnic(S);
    return (t, d) => { Pc.update(t); const { A, M, pie } = Pc; M.pose(ps(idle(t, 1, 3), SIT, hit([[0, { rFwd: 30, lFwd: 30 }], [d * 0.35, { rFwd: 74, lFwd: 74 }]], t), { turn: 34 })); A.pose(ps(idle(t), SIT, hit([[0, {}], [d * 0.5, { rFwd: 66, lFwd: 66 }]], t), { turn: -30, nod: 4 })); face(A, t, [[0, 'happy'], [d * 0.55, 'beam']]);
      const hm = mid(M), ha = mid(A), u = sm(t, d * 0.45, d * 0.62); pie.position.set(lerp(hm[0], ha[0], u), lerp(hm[1], ha[1], u) + 0.05, lerp(hm[2], ha[2], u)); pie.scale.setScalar(0.8); Pc.dn.position.set(0, -20, 0);
      C(cam, t / d, [-0.2, 3.3, 16.5], [-0.8, 3.0, 14.5], [-1.2, 2.6, 0], [-1.2, 2.6, 0], 22); }; },
  // 57 — "A hundred years of tag. Over, on a Thursday."
  //   Blocking: the camera lifts off the front blanket and cranes up over the street: blankets and seated townsfolk as far as the lamps reach, the Town Hall's NO TIME OUTS banner above them, the mayor's balloon moored over the roof against the last of the sunset.
  //   Camera: slow crane up and back, lens 20 (scale shot).
  (S, cam) => { const Pc = picnic(S); S.userData.creep = -1;
    return (t, d) => { Pc.update(t); const { A, M, pie, dn } = Pc; M.pose(ps(idle(t, 1, 3), SIT, { rFwd: 30, lFwd: 30, turn: 30 })); const bite = Math.max(0, Math.sin(t * 2.2)); A.pose(ps(idle(t), SIT, { rFwd: 60 + bite * 60, turn: -20 })); const pr = pinky(A, 'R'); dn.position.set(pr.x, pr.y + 0.15, pr.z + 0.1); dn.rotation.x = 1.2; pie.position.set(-1.2, 0.2, 3.4); pie.scale.setScalar(0.8);
      C(cam, t / d, [1, 4.4, 15], [3, 13.5, 22.5], [0, 2.6, -1], [3, 4.6, -8], 20); }; },
  // 58 — "Then I felt a tap on my shoulder."
  //   Blocking: close on Arlo on the blanket, cheeks full of donut, perfectly happy. A small hand in a pink sleeve comes down from behind and taps his shoulder twice (anticipate + hit). He stops chewing. His eyes go wide; he does not turn round.
  //   Camera: front close-up, very slow push, lens 34; Mabel soft behind him.
  (S, cam) => { const E = ST(S, 'dusk'); allow(S, ['mabel', 'arlo']); blanket33(S, [-1.5, 2.8], 0xc8281e); const A = arlo(S, 'happy', [-3.6, 0, 1.4], 14); sitGround(A); const M = mabel(S, 'sly', [-0.9, 0, -0.9], -40); const dn = donut33(); dn.scale.setScalar(1.15); S.add(dn); E.key(-2.5, 4.2, 8, 1.4); E.key(2, 4.5, 2, 0.8, 1);
    return (t, d) => { E.update(t); const tp = d * 0.45, tap = t > tp && t < tp + 0.5 ? Math.abs(Math.sin((t - tp) * 12.6)) : 0, fr = t > tp ? 1 : 0; A.pose(ps(idle(t, fr ? 0.2 : 1), SIT, { rFwd: fr ? 96 : 96 + Math.max(0, Math.sin(t * 6)) * 26, bob: fr ? 0 : Math.abs(Math.sin(t * 10)) * 0.03, nod: fr ? -2 : 4 })); face(A, t, [[0, 'happy'], [tp + 0.12, 'blank'], [d * 0.85, 'stunned']]);
      const pr = pinky(A, 'R'); dn.position.set(pr.x, pr.y + 0.15, pr.z + 0.1); dn.rotation.x = 1.2; M.pose(ps(idle(t, 1, 2), anticipate(t, tp), { lFwd: hn([[0, 0], [tp - 0.2, 0], [tp, 58]], t) + tap * 10, lUp: -24, lean: 16, nod: 16 }));
      faceCam(cam, t / d, [-3.6, 3.2, 1.4], 14, { dist: 7.4, lens: 34, side: -0.9, up: 0.5, push: 0.8, look: 0.25 }); }; },
  // 59 — "Time in, dear."
  //   Blocking: close on Mabel bending over his shoulder in the lamplight: the sweetest smile in Tagalong, the words, and a wink. A red glow blooms on her face from below-left as the arrow pops back over Arlo.
  //   Camera: 3/4 close-up, slow push, lens 38.
  (S, cam) => { const E = ST(S, 'dusk'); const M = mabel(S, 'classic', [-0.9, 0, -0.9], -30); E.key(-2, 4.4, 6, 1.5); const red = E.key(-4.2, 3.6, 2.2, 0, 1, 0xff4030);
    return (t, d) => { E.update(t); M.pose(ps(idle(t, 1, 2), talk(t), { lean: 14, nod: 8, tilt: hn([[0, 0], [d * 0.6, 0], [d * 0.75, 9]], t) })); face(M, t, [[0, 'classic'], [d * 0.25, 'sly'], [d * 0.7, 'wink']]); red.intensity = pop(t, d * 0.55) * 9;
      faceCam(cam, t / d, hd(M, -0.2), -30, { dist: 6.6, lens: 38, side: -0.5, up: 0.0, push: 0.8, look: -0.1 }); }; },
  // 60 — "I've lived here three years now."
  //   Blocking: the opening image again, golden hour, but reversed: the town sprints left → right down the track, laughing this time — and the one chasing them, arrow bouncing over his head, is Arlo. Mabel is, of course, at the very front.
  //   Camera: low and wide, tracking, lens 22 (callback to line 2).
  (S, cam) => { const E = ST(S); const it = itArrow33(S); const A = arlo(S, 'determined', [2, 0, 1], 90), M = mabel(S, 'gleeful', [0, 0, 3.4], 90); const zs = [-3, 0.4, -2.2, 4.8], fs = ['haha', 'cheerful', 'gleeful', 'beam']; const Rn = [0, 1, 2, 6].map((i, k) => town(S, i, fs[k], [0, 0, zs[k]], 90)); const pts = spots(40, 3, { x0: 38, x1: 80, z0: -4, z1: 7 }); const Mb = mob(S, pts, 2);
    return (t, d) => { E.update(t); const cx = 10 + 8.6 * t; E.key(cx, 5, 12, 1.1); Rn.forEach((P_, k) => { P_.root.position.x = 8 + k * 4.2 + RUNV * t; P_.pose(ps(run(t + k * 0.31, 1.7, 46), k % 2 ? { rUp: 120 + Math.sin(t * 15 + k) * 25, lUp: 120 + Math.cos(t * 14 + k) * 25 } : {}, { turn: k === 1 ? -40 : 0 })); });
      M.root.position.x = 25.5 + (RUNV + 0.6) * t; M.pose(ps(run(t, 2.3, 48), { turn: -50 })); A.root.position.x = 1 + (RUNV + 1.2) * t; A.pose(ps(run(t, 1.75, 46), { rFwd: 62, lean: 6 })); it.follow(A, t); runMob(Mb, t, RUNV);
      cm(cam, [cx - 1, 2.2 + t * 0.15, 18.5 - t * 0.5], [cx + 1.5, 4.3, 0], 22); }; },
  // 61 — "I still can't catch her."
  //   Blocking: from in front, into the low sun: Mabel fills the right of the frame at full tilt, glancing back with a huge grin; two strides behind her Arlo reaches, fingertips an inch from her shoulder, misses — and laughs.
  //   Camera: low front 3/4 tracking, slow pull ahead of them, lens 28.
  (S, cam) => { const E = ST(S, 'golden', { sunPos: [-9, 14, 4] }); const it = itArrow33(S); const A = arlo(S, 'determined', [0, 0, -2.5], 90), M = mabel(S, 'gleeful', [0, 0, 1.9], 90);
    return (t, d) => { E.update(t); const x = RUNV * t, rc = sm(t, d * 0.3, d * 0.55) - sm(t, d * 0.62, d * 0.8); M.root.position.x = x + 3.8 + t * 0.3; M.pose(ps(run(t, 2.3, 48), { turn: hn([[0, 10], [d * 0.4, 10], [d * 0.55, 70], [d * 0.85, 20]], t), lean: 6 })); face(M, t, [[0, 'gleeful'], [d * 0.6, 'haha']]);
      A.root.position.x = x - 1.3 + rc * 0.9; A.pose(ps(run(t, 1.75, 46), { rFwd: 40 + rc * 46, lean: 6 + rc * 8, turn: 8 })); face(A, t, [[0, 'determined'], [d * 0.66, 'haha']]); it.follow(A, t); E.key(x + 6, 4.2, 7, 1.6);
      cm(cam, [x + 15.5 + t * 0.4, 2.5, 0.4], [x + 1.2, 3.7, -0.2], 23); }; },
];
