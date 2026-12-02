// Episode 033 (Time Out) — lines 2–31: the rule, the pole, the bus, Arlo, Mabel's pie, "you're it", the arrow, nobody can be tagged, the box, giving up, the donuts, the perks, the mayor's balloon.
import * as THREE from 'three';
import { POSES, SIT, idle, walk, run, D, camPath as C, seg, hit, track, talk, lookAt, anticipate, pinky, std, sitOn, tagStreet33, poolPark33, cinema33, bath33, TAG33, POOL33, CINE33, BATH33, itArrow33, balloon33, bus33, pole33, donut33, tray33, pie33, pieBox33, burst25, briefcase } from '../../engine/kit.js';
import { arlo, mabel, quill, bo, mail, yoga, comm, town, ps, ramp, sm, lerp, headOf, place, faceCam, hd, allow, hold, hn, lin, sml, shake, arc, look, face, two, clamp01, V, POCKETS, REACH, HANDSUP, TPOSE, dash, pop, spots, mob } from './common.js';

export const ST = (S, time = 'golden', o = {}) => tagStreet33(S, { time, ...o });
export const cm = (cam, pos, at, lens) => C(cam, 0, pos, pos, at, at, lens);
export const mid = (A) => { const a = pinky(A, 'R'), b = pinky(A, 'L'); return [(a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2]; };
const RUNV = 9.5;
const hurdle = (S, x, z) => { const g = new THREE.Group(); g.position.set(x, 0, z); S.add(g); const w = std({ color: 0xf4f0e6 }), r = std({ color: 0xc8281e }); [-1.15, 1.15].forEach(dz => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.2, 0.14), w); p.position.set(0, 1.1, dz); p.castShadow = true; g.add(p); const f = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.12, 0.14), w); f.position.set(0.4, 0.06, dz); g.add(f); }); const bar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.5, 2.6), r); bar.position.set(0, 2.2, 0); bar.castShadow = true; g.add(bar); return { g, bar }; };
// jump arc: 0 outside [a, b], sin bump inside
const hop = (x, a, b, h) => x > a && x < b ? Math.sin((x - a) / (b - a) * Math.PI) * h : 0;

export const SHOTS_A = [
  // 2 — "In this town, the game of tag never ended."
  //   Blocking: golden Main Street, motion from frame 0: five townsfolk sprint left → right down the running-track road, arms flailing, looking back; Mabel (pink tracksuit, the red IT arrow over her head) tears in behind them and gains.
  //   A distant crowd runs ahead of them. Camera: low and wide, tracking a little slower than the runners so Mabel enters and closes in.
  (S, cam) => { const E = ST(S); const it = itArrow33(S); const M = mabel(S, 'gleeful', [2, 0, 1], 90); const zs = [-3, 3.6, 0.4, -2.2, 4.8], fs = ['terror', 'scared', 'yell', 'gasp', 'terror'];
    const Rn = [0, 1, 2, 4, 6].map((i, k) => town(S, i, fs[k], [0, 0, zs[k]], 90)); const pts = spots(36, 3, { x0: 34, x1: 74, z0: -4, z1: 7 }); const Mb = mob(S, pts, 2);
    return (t, d) => { E.update(t); const cx = 9 + 8 * t; E.key(cx, 5, 12, 1.1);
      Rn.forEach((A, k) => { A.root.position.x = 6 + k * 4.1 + RUNV * t; A.pose(ps(run(t + k * 0.31, 1.7, 46), k % 2 ? { rUp: 120 + Math.sin(t * 15 + k) * 25, lUp: 120 + Math.cos(t * 14 + k) * 25 } : {}, { turn: k === 2 ? -40 : 0 })); });
      M.root.position.x = 2 + (RUNV + 2.6) * t; M.pose(ps(run(t, 2.1, 46), { rFwd: 60, lean: 6 })); it.follow(M, t);
      Mb.update(t, { fn: (i, tt, o, ph) => ({ x: pts[i][0] + RUNV * tt, z: pts[i][1], ry: Math.PI / 2, armR: Math.sin(tt * 13 + ph) * 55, armL: -Math.sin(tt * 13 + ph) * 55, bob: Math.abs(Math.sin(tt * 13 + ph)) * 0.3, lean: 12, spread: 6 }) });
      cm(cam, [cx - 1, 2.2 + t * 0.15, 18.5 - t * 0.5], [cx + 1.5, 4.3, 0], 22); }; },
  // 3 — "It started in nineteen twelve. Nobody ever called time out."
  //   Blocking: (a) the gold founder statue (mid-sprint, plaque FOUNDER "NOT IT") from a low angle against the sky; a runner and Mabel circle its plinth. (b) the Town Hall front: tilt up from the door to the flapping
  //   banner NO TIME OUTS SINCE 1912 and the clock, while the same two dash across the bottom of the frame. Camera: (a) low push-in, lens 24; (b) tilt up, lens 30.
  (S, cam) => { const E = ST(S); const it = itArrow33(S); const [sx, sz] = TAG33.statue; const M = mabel(S, 'gleeful', [0, 0, 0], 0), R1 = town(S, 1, 'terror', [0, 0, 0], 0); E.key(sx - 2, 5, 4, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t);
      if (k === 0) { [[R1, 0], [M, -1.9]].forEach(([A, off]) => { const a = t * 2.5 + off; A.root.position.set(sx + Math.sin(a) * 3.6, 0, sz + Math.cos(a) * 3.6); A.root.rotation.y = a + Math.PI / 2; A.pose(ps(run(t, 1.7, 44), { bodyTilt: -10 }, A === M ? { rFwd: 70 } : { rUp: 110, lUp: 110 })); });
        C(cam, q, [sx - 8, 1.4, 12.8], [sx - 6.6, 1.6, 10.8], [sx, 5.3, sz], [sx, 5.7, sz], 22); }
      else { const x0 = 3 + (t - d * 0.5) * RUNV; R1.root.position.set(x0 + 5.4, 0, -7.6); R1.root.rotation.y = 90 * D; M.root.position.set(x0, 0, -7.6); M.root.rotation.y = 90 * D; R1.pose(ps(run(t, 1.7, 46), { rUp: 120, lUp: 120 })); M.pose(ps(run(t, 2.1, 46), { rFwd: 70 }));
        C(cam, q, [TAG33.hall + 1.5, 4.2, 9.5], [TAG33.hall + 0.5, 5.2, 8], [TAG33.hall, 6.2, -12], [TAG33.hall, 9.4, -12], 28); }
      it.follow(M, t); }; },
  // 4 — "The baker serves bread on a ten foot pole."
  //   Blocking: Bo (left, turned 60° to the lens) outside his bakery thrusts a loaf across the pavement on a very long pole (anticipate + hit); the customer (right, turned −60°) leans in from as far away as she can, snatches the loaf
  //   and backs off. Eyelines: Bo watches her hands, she watches Bo. Camera: wide two-shot down the length of the pole, slow push, lens 22.
  (S, cam) => { const E = ST(S, 'day'); const B = bo(S, 'stern', [-6.2, 0, -4.2], 62), Cu = town(S, 2, 'nervous', [4.9, 0, -1.2], -62); const P = pole33(S, 8.0); const lf = P.loaf.clone(); S.add(lf); lf.visible = false; E.key(0, 5, 10, 1);
    return (t, d) => { E.update(t); const g = t > d * 0.55, th = hn([[0, -1.6], [d * 0.22, -1.9], [d * 0.42, 0]], t);
      B.pose(ps(idle(t), anticipate(t, d * 0.26), { rFwd: 78, lFwd: 70, rUp: -8, lUp: -8, lean: th < -0.2 ? -6 : 8 }, look(lookAt(B, hd(Cu, -1.2))))); face(B, t, [[0, 'stern'], [d * 0.6, 'suspicious']]);
      const h = mid(B), tg = [3.2, 3.5, -1.55], dx = tg[0] - h[0], dz = tg[2] - h[2], L = Math.hypot(dx, dz); P.g.position.set(h[0] + dx / L * th, h[1] + 0.1, h[2] + dz / L * th); P.g.rotation.set(0, -Math.atan2(dz, dx), Math.sin(t * 7) * 0.012); P.loaf.visible = !g;
      const back = sm(t, d * 0.62, d); Cu.root.position.set(4.9 + back * 1.6, 0, -1.2 + back * 0.5); Cu.pose(ps(idle(t, 1, 3), hit([[0, { rFwd: 30, lFwd: 30 }], [d * 0.4, { rFwd: 86, lFwd: 86, lean: 14 }], [d * 0.6, { rFwd: 60, lFwd: 60, lean: -4 }]], t), look(lookAt(Cu, hd(B))))); face(Cu, t, [[0, 'nervous'], [d * 0.4, 'wince'], [d * 0.62, 'relieved']]);
      lf.visible = g; if (g) lf.position.set(...mid(Cu)).y += 0.3;
      C(cam, t / d, [0.4, 5.0, 21.5], [-0.3, 4.7, 19.5], [-0.6, 3.7, -2.6], [-0.6, 3.7, -2.6], 24); }; },
  // 5 — "The bus never stops. It just slows down."
  //   Blocking: the mint town bus (destination: EVENTUALLY) rolls left → right at a crawl; a commuter in a blazer sprints alongside with his briefcase, reaching for the door, and at the last moment jumps onto the step and hangs on.
  //   Camera: tracks with the door, lens 24, the commuter in the foreground.
  (S, cam) => { const E = ST(S, 'day'); const B = bus33(S); const A = comm(S, 'worried', [-13, 0, 4.6], 90); const bc = briefcase(S);
    return (t, d) => { E.update(t); const bxp = -11 + 5.2 * t; B.root.position.set(bxp, 0, 0.8); B.roll(5.2 * t); const door = bxp + B.doorX, on = sm(t, d * 0.72, d * 0.86);
      const rx = Math.min(-13.5 + 7.6 * t, door); A.root.position.set(lerp(rx, door, on), hop(t, d * 0.72, d * 0.86, 1.6) + on * 0.9, lerp(4.6, 3.75, on)); A.root.rotation.y = lerp(90, 20, on) * D;
      A.pose(on > 0.95 ? ps(idle(t), { rUp: 150, lFwd: 20, rLeg: 12, lLeg: -14 + Math.sin(t * 6) * 8, turn: 20 }) : ps(run(t, 1.6, 44), { rFwd: 50 + sm(t, d * 0.4, d * 0.7) * 30, turn: -38 })); face(A, t, [[0, 'worried'], [d * 0.5, 'determined'], [d * 0.86, 'relieved']]);
      hold(bc, A, 'L', [0, 0, 0]); E.key(door, 5, 12, 1); cm(cam, [door - 2.2 + t * 0.4, 4.2, 21.5 - t * 0.5], [door - 2.6, 3.6, 2], 22); }; },
  // 6 — "I'm Arlo. I moved here on a Monday."
  //   Blocking: Arlo walks two steps out from his new blue cottage (SOLD sign, moving boxes) carrying a cardboard box, stops, shifts it onto his hip and grins at us; a little bounce on "Monday".
  //   Camera: starts wide on the cottage, pushes in to a medium on his face, lens 24 → 28.
  (S, cam) => { const E = ST(S); E.door.open(0.9); const A = arlo(S, 'happy', [-33.6, 0, -9.6], 14); const bx = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.05, 1.2), std({ color: 0xc09a64, roughness: 0.9 })); bx.castShadow = true; S.add(bx); E.key(-30, 5, 2, 1.2);
    return (t, d) => { E.update(t); const u = sm(t, 0, d * 0.45); A.root.position.set(-33.6 + u * 1.2, 0, -9.6 + u * 3.2); const mv = Math.sin(ramp(t, 0, d * 0.45) * Math.PI);
      A.pose(ps(mv > 0.05 ? walk(t, 1.1, 30 * mv) : idle(t), { rFwd: 56, lFwd: 56, rUp: -4, lUp: -4, bob: hop(t, d * 0.62, d * 0.8, 0.22), nod: hn([[0, 0], [d * 0.5, 0], [d * 0.62, 8], [d * 0.75, -4]], t) })); face(A, t, [[0, 'happy'], [d * 0.55, 'cheerful']]);
      const h = mid(A); bx.position.set(h[0], h[1] - 0.15, h[2] + 0.1); bx.rotation.y = A.root.rotation.y;
      C(cam, t / d, [-29.5, 4.8, 10], [-30.6, 4.5, 5.6], [-33, 4.2, -9], [-32.5, 4.2, -6.6], 24, 28); }; },
  // 7 — "A sweet old lady brought me a welcome pie."
  //   Blocking: two-shot on the pavement in front of the cottage. Mabel (tiny, pink tracksuit) trots in from the right holding a pie out in both hands; Arlo (left) lights up and reaches for it. She beams up at him; he looks at the pie.
  //   Camera: lens 25 two-shot, slow push; Arlo on the left third, Mabel on the right.
  (S, cam) => { const E = ST(S); const A = arlo(S, 'happy', [-35.8, 0, -7.6], 55), M = mabel(S, 'classic', [-27, 0, -7.6], -70); const pie = pie33(S); E.key(-33.5, 5, 3, 1.2);
    return (t, d) => { E.update(t); const u = sm(t, 0, d * 0.5); M.root.position.x = lerp(-27.4, -31.0, u); const mv = Math.sin(ramp(t, 0, d * 0.5) * Math.PI); M.root.rotation.y = lerp(-80, -55, u) * D;
      M.pose(ps(mv > 0.05 ? walk(t, 1.5, 26 * mv) : idle(t, 1, 2), { rFwd: 62, lFwd: 62, rUp: -6, lUp: -6, nod: -12 })); face(M, t, [[0, 'classic'], [d * 0.6, 'cheerful']]); const h = mid(M); pie.position.set(h[0], h[1] + 0.05, h[2]);
      A.pose(ps(idle(t), hit([[0, {}], [d * 0.45, { rFwd: 20, lFwd: 20 }], [d * 0.8, { rFwd: 58, lFwd: 58, lean: 6 }]], t), look(lookAt(A, h), 0.6))); face(A, t, [[0, 'happy'], [d * 0.4, 'ooh'], [d * 0.78, 'beam']]);
      two(cam, t / d, -33.6, 3.9, -7.6, { dist: 15.8, lens: 25, push: 1.4 }); }; },
  // 8 — Then she tapped my shoulder. "You're it, dear."
  //   Blocking: (a) Arlo now holds the pie and admires it; Mabel steps in close, reaches up (anticipate) and taps his shoulder twice — he looks from the pie to her hand, puzzled. (b) close-up on Mabel: the sweet smile turns sly as she says it.
  //   Camera: (a) tighter two-shot, lens 28; (b) 3/4 close-up from her right so Arlo stays out of the lens, lens 36, slow push.
  (S, cam) => { const E = ST(S); allow(S, ['mabel', 'arlo']); const A = arlo(S, 'beam', [-35.8, 0, -7.6], 55), M = mabel(S, 'cheerful', [-31, 0, -7.6], -55); const pie = pie33(S); E.key(-33.5, 5, 3, 1.2); E.key(-35.5, 4.5, -1.5, 0.8, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const u = sm(t, 0, d * 0.2); M.root.position.x = lerp(-31, -32.5, u); M.root.rotation.y = (k ? -50 : lerp(-55, -78, u)) * D; const tp = d * 0.26, tap = t > tp && t < d * 0.5 ? Math.abs(Math.sin((t - tp) * 13)) : 0;
      M.pose(ps(idle(t, 1, 2), anticipate(t, tp), k ? { rFwd: 30, nod: -14 } : { rFwd: hn([[0, 0], [tp, 96]], t) + tap * 12, rUp: 6, nod: -18 }, k ? talk(t) : {})); face(M, t, [[0, 'cheerful'], [d * 0.5, 'sly']]);
      A.pose(ps(idle(t), { rFwd: 58, lFwd: 58 }, k ? { turn: 30, nod: 8 } : { nod: hn([[0, 16], [tp + 0.15, 16], [tp + 0.4, 4]], t), turn: hn([[0, 0], [tp + 0.15, 0], [tp + 0.4, 34]], t) })); face(A, t, [[0, 'beam'], [tp + 0.3, 'confused']]); const h = mid(A); pie.position.set(h[0], h[1] + 0.05, h[2]);
      if (k === 0) C(cam, q, [-33.6, 4.3, 3.6], [-33.9, 4.2, 2.6], [-34.1, 3.9, -7.6], [-34.1, 3.9, -7.6], 28); else faceCam(cam, q, hd(M), -50, { side: 1.7, dist: 6.4, lens: 36, push: 0.7, up: 0.1 }); }; },
  // 9 — "And she ran. Mabel is eighty four. Mabel is fast."
  //   Blocking: (a) Mabel sprints down the track straight at us and past — elbows pumping, a huge grin, dust kicking up behind her. (b) Arlo, stunned, still holding the pie: a pink blur whips across the foreground (her second lap)
  //   and his head snaps left → right after it, 0.2 s late; his hair and body rock back in her wind. Camera: (a) low, leading her, lens 28; (b) medium on Arlo, lens 30.
  (S, cam) => { const E = ST(S); const A = arlo(S, 'stunned', [-34.6, 0, -7.4], 10), M = mabel(S, 'gleeful', [-30, 0, 0.6], 90); const pie = pie33(S); const dust = burst25(S, 50, { col: 0xe8c8a8, size: 0.4, opacity: 0.55, seed: 4 });
    return (t, d) => { const [k, q] = seg(t, d, [0.45]); E.update(t);
      if (k === 0) { const x = -30 + 14 * t; M.root.position.set(x, 0, 0.6); M.pose(ps(run(t, 2.4, 48), { lean: 6, turn: -30 })); dust(t, 0, [x - 1.6, 0.3, 0.6], { spread: 2.4, up: 2, life: 0.4, grav: 2, loop: 0.22 }); E.key(x + 3, 4, 7, 1.3); A.pose(ps(idle(t), { rFwd: 58, lFwd: 58, turn: 50 }));
        cm(cam, [x + 8.5 - t * 0.6, 2.3, 6.6], [x + 0.4, 3.5, 0.6], 28); }
      else { const tb = d * 0.45, u = ramp(t, tb + 0.25, tb + 0.6), x = lerp(-48, -20, u); M.root.position.set(x, 0, -2.2); M.pose(run(t, 2.4, 48)); dust(t, tb + 0.3, [x - 1, 0.3, -2.2], { spread: 3, up: 2.5, life: 0.7, grav: 2 }); const tn = hn([[0, -55], [tb + 0.42, -55], [tb + 0.72, 58]], t); E.key(-33.5, 5, 2, 1.2);
        A.pose(ps(idle(t), { rFwd: 58, lFwd: 58, turn: tn, lean: hn([[0, 0], [tb + 0.45, 0], [tb + 0.6, -12], [tb + 1.0, 0]], t), nod: -2 })); face(A, t, [[0, 'stunned'], [tb + 0.75, 'whoa']]);
        C(cam, q, [-33.2, 4.5, 6.2], [-33.6, 4.5, 5.0], [-34.5, 4.0, -7.4], [-34.5, 4.0, -7.4], 30); }
      const h = mid(A); pie.position.set(h[0], h[1] + 0.05, h[2]); pie.rotation.z = k ? hn([[0, 0], [d * 0.45 + 0.5, 0], [d * 0.45 + 0.8, 0.35]], t) : 0; }; },
  // 10 — "A red arrow popped up over my head."
  //   Blocking: Arlo alone on the pavement, looking the way she went. POP — the red IT arrow appears over his head with a sparkle (overshoot); he looks up, appalled, swats at it (it bobs out of reach), sidesteps — it follows.
  //   Camera: low angle looking up past him to the arrow, slow push, lens 26.
  (S, cam) => { const E = ST(S); const A = arlo(S, 'confused', [-33, 0, -6], 0); const it = itArrow33(S); const sp = burst25(S, 40, { col: 0xffe060, size: 0.22, seed: 9 }); E.key(-32, 5, 4, 1.3);
    return (t, d) => { E.update(t); const t0 = 0.45, sw = d * 0.55, side = sm(t, d * 0.78, d) * 2.2; A.root.position.x = -33 + side;
      A.pose(ps(idle(t), anticipate(t, sw), { turn: hn([[0, 40], [t0, 40], [t0 + 0.25, 0]], t), nod: hn([[0, 0], [t0 + 0.05, 0], [t0 + 0.3, -32]], t), rUp: t > sw && t < d * 0.8 ? 150 + Math.sin((t - sw) * 16) * 22 : 0, bob: hop(t, sw, sw + 0.3, 0.5) }, side > 0.02 && side < 2.15 ? walk(t, 1.2, 22) : {})); face(A, t, [[0, 'confused'], [t0 + 0.3, 'appalled'], [sw, 'grumpy']]);
      const h = headOf(A); it.at(lerp(-33, h.x, sm(t, d * 0.84, d)), h.y + 2.0 + hop(t, sw, sw + 0.5, 0.7), h.z, t, pop(t, t0)); sp(t, t0, [-33, h.y + 2, -6], { spread: 3, up: 3, life: 0.6, grav: 4 });
      C(cam, t / d, [-31.4, 2.3, 6.2], [-31.8, 2.0, 4.8], [-32.6, 5.4, -6], [-32.4, 5.7, -6], 26); }; },
  // 11 — "It follows me everywhere. Even into the bath."
  //   Blocking: Arlo's half-unpacked bathroom. (a) he soaks in a tub of foam, eyes shut, scrubbing his hair — the arrow hangs in the steam above him. (b) close-up: he opens his eyes, glares up at it, flicks foam at it (it dodges), rolls his eyes and sinks.
  //   Camera: (a) wide from the bath mat, slow push, lens 24; (b) front close-up framed to keep the arrow in the top of the frame, lens 32.
  (S, cam) => { const E = bath33(S); S.userData.creep = 0; const [tx, tz] = BATH33.tub; const A = arlo(S, 'happy', [tx, BATH33.sitY, tz - 0.5], 0); const it = itArrow33(S);
    return (t, d) => { const [k, q] = seg(t, d, [0.48]); E.update(t); const fl = d * 0.68, sink = sm(t, d * 0.86, d) * 0.5; A.root.position.y = BATH33.sitY - sink;
      A.pose(ps(idle(t), SIT, k === 0 ? { rUp: 152 + Math.sin(t * 17) * 7, rFwd: 12, lUp: 58, nod: 6 } : ps(anticipate(t, fl), { rUp: hn([[0, 60], [fl, 60], [fl + 0.15, 150], [fl + 0.5, 62]], t), lUp: 58, nod: hn([[0, -26], [d * 0.84, -26], [d, 4]], t) }))); face(A, t, [[0, 'happy'], [d * 0.48, 'unimpressed'], [fl + 0.35, 'eyeroll']]);
      const h = headOf(A); it.at(h.x + hn([[0, 0], [fl + 0.1, 0], [fl + 0.3, 1.3], [fl + 0.9, 0]], t), h.y + 2.4 + sink, h.z - 0.4, t, 0.85);
      if (k === 0) C(cam, q, [3.0, 5.6, 9.5], [2.0, 5.2, 7.6], [0, 4.4, tz], [0, 4.6, tz], 24); else faceCam(cam, q, [tx, 4.25, tz - 0.5], 0, { dist: 10.5, lens: 32, side: 1.0, up: 0.6, push: 0.8, look: 1.0 }); }; },
  // 12 — "So I tried to tag someone. Anyone."
  //   Blocking: three townsfolk chat in the road. Arlo charges in from the left, arms out, arrow overhead; they see him 0.3 s apart and scatter — one bolts right, one dives away toward the shops, one runs straight at the lens and out of frame.
  //   Camera: wide, head height, slow push and pan right with Arlo, lens 22.
  (S, cam) => { const E = ST(S); const A = arlo(S, 'eager', [-9, 0, 0.5], 90); const it = itArrow33(S); const T = [town(S, 0, 'happy', [2.4, 0, -2.2], 40), town(S, 3, 'cheerful', [7, 0, 0.6], -60), town(S, 5, 'happy', [3.6, 0, 3.6], -20)]; E.key(2, 5, 12, 1.1);
    const to = [[13, -8], [22, 1.5], [17, 10]], st = [[2.4, -2.2], [7, 0.6], [3.6, 3.6]];
    return (t, d) => { E.update(t); const x = -9 + RUNV * 0.9 * t; A.root.position.x = Math.min(x, 3.2); A.pose(ps(x < 3.2 ? run(t, 1.6, 44) : idle(t), REACH(t))); face(A, t, [[0, 'eager'], [d * 0.7, 'frown']]); it.follow(A, t);
      T.forEach((P, i) => { const t0 = 0.45 + i * 0.22; if (t < t0) { P.pose(ps(idle(t, 1, i), { rFwd: i === 1 ? 40 : 0 }, t > t0 - 0.3 ? look(lookAt(P, hd(A)), 1) : {})); return; } face(P, t, [[0, 'happy'], [t0 - 0.2, 'gasp'], [t0 + 0.1, 'terror']]); const u = Math.min(1, (t - t0) * RUNV / Math.hypot(to[i][0] - st[i][0], to[i][1] - st[i][1])); P.root.position.set(lerp(st[i][0], to[i][0], u), 0, lerp(st[i][1], to[i][1], u)); P.root.rotation.y = Math.atan2(to[i][0] - st[i][0], to[i][1] - st[i][1]); P.pose(ps(run(t, 1.8, 46), { rUp: 110, lUp: 110 })); });
      C(cam, t / d, [-3, 3.6, 19.5], [1, 3.4, 18], [-3, 3.8, 0], [3, 3.8, 0], 22); }; },
  // 13 — "The mailman jumped a fence."
  //   Blocking: seen from the garden: the mailman runs at us and hurdles the white picket fence (legs split, satchel flying, letters spilling); Arlo reaches the fence a beat later and grabs at thin air over it.
  //   Camera: low in the garden, 3/4 on the jump, small pan with him, lens 22.
  (S, cam) => { const E = ST(S); const P = mail(S, 'terror', [40.5, 0, 4], 180), A = arlo(S, 'determined', [41.5, 0, 12], 180); const it = itArrow33(S); const lt = burst25(S, 26, { col: 0xffffff, size: 0.42, seed: 6 }); E.key(37, 5, 5, 1.5);
    return (t, d) => { E.update(t); const z = -0.4 - 10.5 * t, jy = hop(z, -8.2, -2.4, 3.3); P.root.position.set(40.5 - sm(t, d * 0.5, d) * 1.5, jy, Math.max(z, -10.2)); P.pose(jy > 0.3 ? { rLeg: 78, lLeg: -55, rUp: 120, lUp: 100, lean: 14, nod: -8, turn: 72 } : ps(run(t, 1.8, 46), { rUp: 60, turn: 40 })); face(P, t, [[0, 'terror'], [d * 0.75, 'smug']]); lt(t, 0.44, [40.5, 4.6, -5.2], { spread: 3, up: 3.5, life: 1.2, grav: 5 });
      const az = Math.max(-1.9, 6.5 - 10 * t); A.root.position.z = az; A.pose(az > -1.85 ? run(t, 1.7, 46) : ps(idle(t), REACH(t), { lean: 16 })); face(A, t, [[0, 'determined'], [d * 0.8, 'frown']]); it.follow(A, t);
      C(cam, t / d, [34.2, 3.2, 9], [35.2, 3.0, 8], [41, 3.3, -4.6], [41, 3.4, -5.2], 24); }; },
  // 14 — "The yoga class climbed a tree."
  //   Blocking: the three yoga students stand on the oak's branches in tree pose (hands overhead, one knee out), perfectly calm, wobbling slightly; below, Arlo jumps and swipes at their ankles, arrow bouncing over him.
  //   Camera: low on the lawn looking up into the tree, slow push, lens 21.
  (S, cam) => { const E = ST(S); const Y = TAG33.perch.map(([x, y, z], i) => yoga(S, i, ['chill', 'flat', 'smug'][i], [x, y, z + 0.2], [18, 8, -14][i])); const A = arlo(S, 'furious', [-18.6, 0, -4.4], -150); const it = itArrow33(S); E.key(-24, 6, 2, 1.4); E.key(-18, 9, 0, 0.9, 1);
    return (t, d) => { E.update(t); Y.forEach((P, i) => { P.pose(ps(idle(t, 1, i * 2), { rUp: 163, lUp: 163, rLegOut: 34, rLeg: 12, tilt: Math.sin(t * 2.2 + i * 2) * 5, bodyTilt: Math.sin(t * 2.2 + i * 2) * 3, nod: i === 2 ? 14 : -4 })); }); face(Y[2], t, [[0, 'smug'], [d * 0.6, 'sly']]);
      const j = Math.abs(Math.sin(t * 6.2)); A.root.position.y = j * 1.5; A.pose(ps({ rUp: 150 + j * 20, lUp: 140 + j * 20, nod: -34, rLeg: (1 - j) * 20, lLeg: (1 - j) * -16 })); it.follow(A, t);
      C(cam, t / d, [-28.4, 1.7, 3.4], [-27.4, 1.9, 2.2], [-19.6, 6.0, -7.4], [-19.6, 6.4, -7.4], 21); }; },
  // 15 — "The mayor left by hot air balloon."
  //   Blocking: outside the Town Hall the striped balloon lifts off, slow then fast, Mayor Quill in the basket waving down smugly; Arlo sprints in, leaps for the basket (anticipate + jump), misses by an arm's length and lands in a crouch.
  //   Camera: low and wide, tilting up with the balloon so the sky takes over the frame, lens 20.
  (S, cam) => { const E = ST(S); const B = balloon33(S); const Q = quill(S, 'smug', [10, 0, -4.6], -12); const A = arlo(S, 'determined', [0, 0, -3.4], 90); const it = itArrow33(S); E.key(6, 5, 8, 1.2);
    return (t, d) => { E.update(t); const u = t / d, by = 0.3 + 13 * u * u * (1.4 - 0.4 * u); B.root.position.set(10, by, -4.6); B.flame(0.8 + Math.sin(t * 9) * 0.2); B.update(t); Q.root.position.y = by + 0.12; Q.root.rotation.z = B.root.rotation.z;
      Q.pose(ps(idle(t), { rUp: 150 + Math.sin(t * 7) * 16, nod: 22, lean: 8, turn: -20 })); face(Q, t, [[0, 'smug'], [d * 0.6, 'haha']]);
      const jt = d * 0.5, ax = Math.min(-0.5 + RUNV * t, 6.6), jy = hop(t, jt, jt + 0.62, 2.7); A.root.position.set(ax, jy, -3.4); A.pose(ax < 6.6 ? run(t, 1.7, 46) : jy > 0.05 ? { rUp: 165, lUp: 150, rLeg: 20, lLeg: -30, nod: -30 } : ps(idle(t), anticipate(t, jt), t > jt ? { rUp: 30, lUp: 30, lean: 24, nod: -30, rLeg: 30, lLeg: 30, bob: -0.5 } : { nod: -30 })); face(A, t, [[0, 'determined'], [jt, 'yell'], [jt + 0.62, 'frown']]); it.follow(A, t);
      C(cam, u, [5.6, 1.8, 13.5], [5.0, 1.6, 12.2], [8.6, 4.4, -4.6], [9.4, 9.6, -4.6], 20); }; },
  // 16 — "They've had a hundred years of practice."
  //   Blocking: three townsfolk clear three hurdles in perfect staggered form (legs split, arms like sprinters), not even looking back. Arlo arrives last, clips his hurdle (the bar flies), and face-plants on the track; the arrow lands on him.
  //   Camera: low, side-on to the hurdles, slight pan with the fall, lens 24.
  (S, cam) => { const E = ST(S); const zs = [-3.8, 0.9, 5.6]; const H = zs.map(z => hurdle(S, 6, z)); const T = [town(S, 0, 'smug', [0, 0, zs[0]], 90), town(S, 2, 'chill', [0, 0, zs[2]], 90), town(S, 6, 'cheerful', [0, 0, zs[1]], 90)]; const A = arlo(S, 'determined', [-9, 0, zs[1]], 90); const it = itArrow33(S); E.key(6, 5, 12, 1.1);
    return (t, d) => { E.update(t); [[T[0], 1.5, zs[0]], [T[1], -0.2, zs[2]], [T[2], 3.2, zs[1]]].forEach(([P, off], i) => { const x = -1 + off + RUNV * t, jy = hop(x, 3.6, 8.6, 2.4); P.root.position.x = x; P.root.position.y = jy; P.pose(jy > 0.2 ? { rLeg: 82, lLeg: -62, rFwd: -40, lFwd: 70, lean: 16 } : run(t + i * 0.3, 1.7, 46)); });
      const th = (5.1 + 9) / RUNV, f = sm(t, th, th + 0.32), ax = t < th ? -9 + RUNV * t : 5.1 + (1 - Math.exp(-(t - th) * 3.5)) * 4.2; A.root.position.set(ax, f * 0.52, zs[1]); A.root.rotation.set(0, 90 * D, 0); A.root.rotateX(f * 86 * D);
      A.pose(f > 0.02 ? { rUp: 150, lUp: 150, rLeg: -12, lLeg: 22, nod: -20 } : run(t, 1.7, 46)); face(A, t, [[0, 'determined'], [th - 0.1, 'gasp'], [th + 0.3, 'dizzy']]);
      const b = H[1].bar, fu = clamp01((t - th) * 1.6); b.position.set(fu * 3.2, 2.2 + Math.sin(fu * Math.PI) * 2.6 - fu * 1.9, fu * 1.4); b.rotation.set(fu * 5, fu * 2, fu * 7);
      it.at(ax + f * 2.4, lerp(6.7, 2.4, f) + hop(t, th + 0.4, th + 0.8, 0.5), zs[1], t, 1); shake(cam, t, th + 0.3, 0.6);
      C(cam, t / d, [5.5, 2.1, 16.5], [9.4, 1.8, 15], [4.5, 2.8, 0.9], [9.4, 2.0, 0.9], 24); }; },
  // 17 — "I chased that town for a whole week."
  //   Blocking: dusk, lamps on. Arlo trudges left → right, shoulders down, arrow drooping. Right behind his back three townsfolk tiptoe the other way in a conga line; when he glances over his shoulder they freeze like statues.
  //   Camera: front 3/4, tracking back with him, lens 26.
  (S, cam) => { const E = ST(S, 'dusk'); const A = arlo(S, 'exhausted', [-8, 0, 1.4], 90); const it = itArrow33(S); const T = [town(S, 1, 'sly', [0, 0, -3.2], -90), town(S, 4, 'mischief', [0, 0, -3.2], -90), town(S, 7, 'sly', [0, 0, -3.2], -90)];
    return (t, d) => { E.update(t); const x = -8 + 2.7 * t, gl = sm(t, d * 0.55, d * 0.7) - sm(t, d * 0.88, d); A.root.position.x = x; A.pose(ps(walk(t, 0.85, 24), { lean: 12, nod: 16 - gl * 12, rUp: 2, lUp: 2, turn: -gl * 62 })); face(A, t, [[0, 'exhausted'], [d * 0.58, 'suspicious'], [d * 0.9, 'exhausted']]); it.follow(A, t, { dy: 1.95, k: 0.9 }); E.key(x + 2, 4.6, 9, 1);
      const fr = gl > 0.3; T.forEach((P, i) => { const tt = Math.min(t, d * 0.6); P.root.position.x = 5.2 + i * 4.5 - 3.0 * tt; P.pose(fr ? [{ rUp: 150, lUp: 20, rLeg: 40, tilt: 10 }, { rUp: 90, lUp: 90, nod: -20 }, { rFwd: 90, lFwd: -30, lLeg: 30, turn: 50 }][i] : ps(walk(t + i * 0.2, 0.9, 30), { rUp: 26, lUp: 26, rFwd: 40, lFwd: 40, bob: 0.1, turn: 30 })); face(P, t, [[0, i === 1 ? 'mischief' : 'sly'], [d * 0.62, 'blank'], [d * 0.9, 'sly']]); });
      cm(cam, [x + 6.6, 3.7, 14.5 - t * 0.3], [x + 1.6, 3.7, -1], 24); }; },
  // 18 — I even hid in a box marked "free pie."
  //   Blocking: a big cardboard box in the middle of the track, FREE PIE (NOT A TRAP) painted on it, a bait pie on the ground in front — and the red arrow floating right above it. Arlo's eyes rise over the rim, dart left, right, narrow, and sink again.
  //   Camera: slow push-in on the box from a low 3/4, lens 28.
  (S, cam) => { const E = ST(S); const Bx = pieBox33(S); Bx.g.position.set(0, 0, 1.2); Bx.g.scale.setScalar(1.3); const A = arlo(S, 'suspicious', [0, -1.4, 1.0], 0); const it = itArrow33(S); const pie = pie33(S); pie.position.set(0.4, 0.05, 5.0); E.key(1, 5, 10, 1.2);
    return (t, d) => { E.update(t); const y = hn([[0, -1.4], [d * 0.14, -1.4], [d * 0.3, 0.85], [d * 0.9, 0.85], [d, -0.6]], t); A.root.position.y = y; A.pose({ rUp: -6, lUp: -6, rFwd: 10, lFwd: 10, turn: hn([[0, 0], [d * 0.36, 0], [d * 0.48, -42], [d * 0.62, 44], [d * 0.78, 0]], t), nod: 4 }); face(A, t, [[0, 'suspicious'], [d * 0.72, 'sly']]);
      it.at(0, Math.max(6.9, y + 4.64 + 2.0), 1.0, t, 1); C(cam, t / d, [3.4, 5.6, 16.5], [2.2, 6.0, 14], [0, 4.3, 1.2], [0, 4.6, 1.2], 28); }; },
  // 19 — "Nobody came. They've all seen that one."
  //   Blocking: dusk. The box sits alone on the empty track, arrow still glowing over it. On the far pavement three townsfolk stroll by: one points and laughs, one rolls her eyes, one waves at the box. Arlo's eyes sink below the rim.
  //   Camera: high and wide, pulling back slowly (the loneliest box in town), lens 22.
  (S, cam) => { const E = ST(S, 'dusk'); S.userData.creep = -1; const Bx = pieBox33(S); Bx.g.position.set(0, 0, 1.2); Bx.g.scale.setScalar(1.3); const A = arlo(S, 'frown', [0, 0.42, 1.0], 0); const it = itArrow33(S); const T = [town(S, 1, 'haha', [9, 0, -8], -90), town(S, 4, 'eyeroll', [14, 0, -8.3], -90), town(S, 6, 'cheerful', [19, 0, -7.8], -90)]; E.key(1, 5, 9, 0.8); E.key(4, 5, -3, 1, 1);
    return (t, d) => { E.update(t); A.root.position.y = lerp(0.42, -1.4, sm(t, d * 0.45, d * 0.8)); A.pose({ rUp: -6, lUp: -6, rFwd: 10, lFwd: 10, turn: -20, nod: 6 }); it.at(0, Math.max(6.9, A.root.position.y + 6.64), 1.0, t, 1);
      T.forEach((P, i) => { P.root.position.x = [9, 14, 19][i] - 3.6 * t; P.pose(ps(walk(t + i * 0.3, 1.1, 34), i === 0 ? { rUp: 0, lUp: 84, lFwd: 0, turn: 55, bob: Math.abs(Math.sin(t * 9)) * 0.08 } : i === 2 ? { lUp: 150 + Math.sin(t * 8) * 14, lFwd: 0, turn: 50 } : { turn: 40 })); });
      C(cam, t / d, [-3, 5.2, 14], [-4.6, 6.6, 18.5], [1.6, 2.8, -2], [1.6, 2.8, -2], 22); }; },
  // 20 — "I caught nobody. So I gave up."
  //   Blocking: dusk, the bench under the Town Hall's lit window. Arlo sits slumped, elbows forward, and lets out a long breath; the arrow droops low over him. He looks up at it, then down.
  //   Camera: front close-up, slow push on his face, lens 34; the warm window behind him.
  (S, cam) => { const E = ST(S, 'dusk'); const A = arlo(S, 'frown', [14.6, 0, -10.0], 0); sitOn(A, 1.58); const it = itArrow33(S); E.key(13, 5.2, -4.5, 1.1);
    return (t, d) => { E.update(t); const br = sm(t, d * 0.25, d * 0.5) - sm(t, d * 0.5, d * 0.8); A.pose(ps(idle(t), SIT, { rFwd: 24, lFwd: 24, lean: 12 + br * 4, bob: br * 0.06, nod: hn([[0, 10], [d * 0.45, 10], [d * 0.6, -16], [d * 0.85, 12]], t) })); face(A, t, [[0, 'frown'], [d * 0.58, 'unimpressed'], [d * 0.85, 'sad']]);
      it.follow(A, t * 0.6, { dy: 1.9, k: 0.7 }); faceCam(cam, t / d, [14.6, 4.6, -10], 0, { dist: 10.8, lens: 32, side: 0.9, up: -0.3, push: 1.5, look: 0.7 }); }; },
  // 21 — "Then I went to buy a donut."
  //   Blocking: morning. Bo arranges a tray of donuts on a stand outside the bakery, humming. Arlo strolls in from the right, waving hello, arrow overhead. Bo looks up — and his face drops.
  //   Camera: over the stand toward both, small push, lens 26.
  (S, cam) => { const E = ST(S, 'morning'); const st = new THREE.Mesh(new THREE.BoxGeometry(3.6, 2.6, 2.4), std({ color: 0xf4ecd8, roughness: 0.8 })); st.position.set(-8.2, 1.3, -7.6); st.castShadow = true; S.add(st); const Tr = tray33(S); Tr.g.position.set(-8.2, 2.68, -7.6);
    const B = bo(S, 'happy', [-10.6, 0, -9.6], 50), A = arlo(S, 'happy', [1.5, 0, -7.4], -90); const it = itArrow33(S); E.key(-6, 5, 2, 1.2);
    return (t, d) => { E.update(t); const x = Math.max(-3.4, 1.5 - 4.2 * t); A.root.position.x = x; A.pose(ps(x > -3.39 ? walk(t, 1.15, 34) : idle(t), { turn: 30, lUp: 140 + Math.sin(t * 8) * 14, lFwd: 0 })); it.follow(A, t);
      const see = d * 0.55; B.pose(ps(idle(t, 1, 2), t < see ? { rFwd: 60 + Math.sin(t * 5) * 8, lFwd: 54 - Math.sin(t * 5) * 8, nod: 16 } : { rUp: 60, lUp: 60, lean: -10, bob: hop(t, see, see + 0.3, 0.5) }, t > see - 0.2 ? look(lookAt(B, hd(A)), 0.8) : {})); face(B, t, [[0, 'happy'], [see - 0.15, 'gasp'], [see + 0.1, 'terror']]);
      C(cam, t / d, [-2.6, 4.7, 9.8], [-3.4, 4.5, 8.6], [-5, 3.9, -8.2], [-5.2, 3.9, -8.2], 22); }; },
  // 22 — "The baker screamed, and threw me the whole tray."
  //   Blocking: (a) close on Bo: a full scream, both arms whipping the tray up over his head (anticipate). (b) wide: the tray sails across in an arc, donuts lifting off it and landing back as Arlo catches it against his chest (recoil);
  //   Bo is already backing away behind his stand. Camera: (a) 3/4 close-up, lens 34; (b) wide two-shot, lens 22.
  (S, cam) => { const E = ST(S, 'morning'); const st = new THREE.Mesh(new THREE.BoxGeometry(3.6, 2.6, 2.4), std({ color: 0xf4ecd8, roughness: 0.8 })); st.position.set(-11.6, 1.3, -6.4); st.castShadow = true; S.add(st); const Tr = tray33(S);
    const B = bo(S, 'terror', [-9.4, 0, -8.6], 48), A = arlo(S, 'happy', [-1.6, 0, -8], -55); const it = itArrow33(S); E.key(-6, 5, 3, 1.2);
    return (t, d) => { const [k, q] = seg(t, d, [0.4]); E.update(t); const tb = d * 0.4, th = tb + 0.12, fl = clamp01((t - th) / 0.62);
      const back = sm(t, th + 0.2, d) * 2.2; B.root.position.set(-9.4 - back * 0.7, 0, -8.6 - back * 0.6); B.pose(ps(idle(t), anticipate(t, d * 0.2, 1.5), t < th ? { rUp: hn([[0, 20], [d * 0.2, 20], [d * 0.34, 156]], t), lUp: hn([[0, 20], [d * 0.2, 20], [d * 0.34, 156]], t), nod: -10 } : { rFwd: 90 - back * 30, lFwd: 90 - back * 30, lean: 14 - back * 12 })); face(B, t, [[0, 'terror'], [d * 0.18, 'bigmouth'], [th + 0.4, 'terror']]);
      B.root.updateMatrixWorld(true); const hb = mid(B), ha = [-2.5, 3.5, -7.2]; const p = fl <= 0 ? [hb[0], hb[1] + 0.3, hb[2]] : arc([-8.6, 7.2, -8], ha, 2.2, fl); Tr.g.position.set(...p); Tr.g.rotation.set(Math.sin(fl * 6) * 0.3 * (1 - fl), fl * Math.PI * 2, fl <= 0 ? 0 : Math.sin(fl * 9) * 0.25 * (1 - fl));
      Tr.donuts.forEach((dn, i) => { const h0 = dn.userData.home; dn.position.set(h0.x, h0.y + Math.sin(fl * Math.PI) * (0.8 + (i % 4) * 0.5), h0.z); dn.rotation.x = fl * (3 + i); });
      A.pose(ps(idle(t), hit([[0, { lUp: 60 }], [th, { rFwd: 10, lFwd: 10 }], [th + 0.5, { rFwd: 62, lFwd: 62 }]], t), { lean: hn([[0, 0], [th + 0.62, 0], [th + 0.72, -10], [th + 1.1, 0]], t) }, look(lookAt(A, V(...p)), 0.7))); face(A, t, [[0, 'happy'], [th - 0.2, 'gasp'], [th + 0.7, 'stunned']]); it.follow(A, t);
      if (k === 0) faceCam(cam, q, hd(B), 48, { dist: 7.6, lens: 34, side: -0.6, up: 0.3, push: 1.2, look: 0.3 }); else C(cam, q, [-5.2, 4.5, 11.4], [-5.4, 4.3, 10.2], [-5.6, 4.0, -8], [-5.6, 4.0, -8], 22); }; },
  // 23 — "Take them! Just stay over there!"
  //   Blocking: Bo crouches behind his donut stand, only his head and one arm above it, jabbing a finger "over there" (hit, twice) while he shouts; he flinches every time the arrow's red glow moves on his face.
  //   Camera: 3/4 close-up over the stand, slow push, lens 34.
  (S, cam) => { const E = ST(S, 'morning'); const st = new THREE.Mesh(new THREE.BoxGeometry(3.6, 2.6, 2.4), std({ color: 0xf4ecd8, roughness: 0.8 })); st.position.set(-10.6, 1.3, -7.4); st.castShadow = true; S.add(st); const B = bo(S, 'scold', [-10.9, -1.0, -9.8], 28); allow(S, ['bo', '*']); E.key(-8, 4.6, -3, 1.3); const gl = E.key(-5, 4, -6, 0.5, 1, 0xff5040);
    return (t, d) => { E.update(t); const jab = Math.max(0, Math.sin(t * 7.5)) ** 2; B.pose(ps(idle(t), talk(t, 1.2), { lUp: 78 + jab * 14, lFwd: 20, rFwd: 40, nod: -4, bob: Math.sin(t * 15) * 0.02 })); face(B, t, [[0, 'scold'], [d * 0.45, 'terror'], [d * 0.6, 'scold']]); gl.intensity = 3 + Math.sin(t * 3.2) * 2;
      faceCam(cam, t / d, [-10.9, 4.1, -9.8], 28, { dist: 8.4, lens: 34, side: -0.4, up: 0.5, push: 1.0, look: -0.1 }); }; },
  // 24 — "Free donuts. For life. Wait a minute."
  //   Blocking: (a) Arlo holds the tray on one arm and takes a big bite of a pink donut, chewing happily. (b) close-up: the chewing slows; he looks at the donut, then up at the arrow, and a slow sly grin spreads.
  //   Camera: (a) medium, lens 28; (b) close-up push-in, lens 36, arrow just in the top of frame.
  (S, cam) => { const E = ST(S, 'morning'); const A = arlo(S, 'happy', [-1.6, 0, -7.6], -16); const it = itArrow33(S); const Tr = tray33(S, 8); const dn = donut33(); dn.scale.setScalar(1.25); S.add(dn); E.key(0, 5, 2, 1.3);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const bite = k === 0 ? hn([[0, 60], [d * 0.12, 122], [d * 0.3, 122], [d * 0.42, 80]], t) : hn([[0, 80], [d * 0.62, 80], [d * 0.72, 64]], t), chew = k === 0 && t > d * 0.2 ? Math.abs(Math.sin(t * 11)) * 0.035 : 0;
      A.pose(ps(idle(t), { lFwd: 62, lUp: -4, rFwd: bite, rUp: -8, bob: chew, nod: k ? hn([[0, 10], [d * 0.62, 10], [d * 0.74, -22]], t) : -2 })); face(A, t, [[0, 'happy'], [d * 0.5, 'thinking'], [d * 0.78, 'sly']]);
      const pl = pinky(A, 'L'); Tr.g.position.set(pl.x - 0.5, pl.y + 0.1, pl.z + 0.2); Tr.g.rotation.y = -16 * D; const pr = pinky(A, 'R'); dn.position.set(pr.x, pr.y + 0.12, pr.z + 0.1); dn.rotation.set(1.2, 0, 0); it.follow(A, t, { k: (k ? 0.62 : 1) * (1 + (t > d * 0.76 ? Math.sin((t - d * 0.76) * 9) * 0.12 : 0)), dy: 1.9 });
      if (k === 0) C(cam, q, [0.4, 4.5, 3.6], [0, 4.4, 2.6], [-1.6, 4.0, -7.6], [-1.6, 4.0, -7.6], 28); else faceCam(cam, q, hd(A), -16, { dist: 7.6, lens: 35, side: 0.8, up: 0.4, push: 1.3, look: 0.55 }); }; },
  // 25 — "At the movies, I got every seat."
  //   Blocking: the Tagalong Picture House seen from the screen: sixty-three red seats, one occupant. Arlo lounges dead centre with both arms along the neighbouring seats, popcorn beside him, the arrow glowing red over his head; he laughs at the film (shoulders bounce).
  //   Camera: very wide, slow push down the middle, lens 15 → 19; the screen light flickers on him.
  (S, cam) => { const E = cinema33(S); S.userData.creep = 0; const [x, y, z] = CINE33.seat(2, 4); const A = arlo(S, 'happy', [x, 0, z + 0.1], 0); sitOn(A, y); const it = itArrow33(S); const [px, py, pz] = CINE33.seat(2, 5); const pc = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.55, 1.5, 12), std({ color: 0xc8281e, roughness: 0.7 })); pc.position.set(px, py + 0.75, pz); S.add(pc); const pt = new THREE.Mesh(new THREE.SphereGeometry(0.72, 10, 8), std({ color: 0xfff0c0, roughness: 1 })); pt.position.set(px, py + 1.5, pz); pt.scale.y = 0.5; S.add(pt); const Tr = tray33(S, 6); const [qx, qy, qz] = CINE33.seat(2, 3); Tr.g.position.set(qx, qy + 0.1, qz);
    return (t, d) => { E.update(t); const lf = t > d * 0.5 ? Math.abs(Math.sin(t * 10)) * 0.07 : 0; A.pose(ps(idle(t), SIT, { rUp: 72, lUp: 72, rFwd: 10, lFwd: 10, bob: lf, nod: -4 - lf * 60, lean: -6 })); face(A, t, [[0, 'happy'], [d * 0.5, 'haha']]); it.follow(A, t);
      C(cam, t / d, [2.6, 6.8, 15.5], [1.2, 6.2, 11.5], [0, 6.4, -9], [0, 6.0, -9], 15, 19); }; },
  // 26 — "At the pool, I got every lane."
  //   Blocking: a hot day at the public pool. Arlo floats in a ring in the middle of the empty water, arms behind his head, kicking lazily, drifting; three townsfolk in the corner of the deck clutch their floaties and glare at him.
  //   Camera: high from the deck, slow drift, lens 20; the high dive in the background (first look at it).
  (S, cam) => { const E = poolPark33(S, { time: 'day' }); const A = arlo(S, 'chill', [-0.5, POOL33.water - 0.95, -8], 30); const it = itArrow33(S); const ring = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.6, 10, 22), std({ color: 0xf2c21e, roughness: 0.4 })); ring.rotation.x = Math.PI / 2; S.add(ring);
    const T = [town(S, 0, 'grumpy', [-11.8, 0, -11.4], 70), town(S, 3, 'unimpressed', [-13.4, 0, -6.6], 80), town(S, 5, 'frown', [-11.6, 0, -1.8], 95)]; E.key(-2, 6, 2, 1.2);
    return (t, d) => { E.update(t); const x = -0.5 + Math.sin(t * 0.6) * 1.2, ry = 30 + Math.sin(t * 0.8) * 16; A.root.position.set(x, POOL33.water - 0.95 + Math.sin(t * 1.8) * 0.06, -8); A.root.rotation.y = ry * D; A.pose(ps(SIT, { rUp: 136, lUp: 136, lean: -22, nod: -8, rLeg: 84 + Math.sin(t * 5) * 10, lLeg: 84 - Math.sin(t * 5) * 10 })); face(A, t, [[0, 'chill'], [d * 0.6, 'smug']]); ring.position.set(x, POOL33.water + 0.3, -8.15); it.follow(A, t);
      T.forEach((P, i) => P.pose(ps(idle(t, 1, i * 2), { rFwd: 40, lFwd: 40, rUp: -16, lUp: -16, bob: i === 1 ? Math.abs(Math.sin(t * 8)) * 0.04 : 0 }, look(lookAt(P, hd(A)), 0.8))));
      C(cam, t / d, [8.5, 8.0, 9.5], [7.2, 7.4, 8], [-5, 1.6, -7.5], [-5, 1.8, -7.5], 20); }; },
  // 27 — "On the bus, I got a whole bus."
  //   Blocking: the town bus crawls left → right; Arlo rides in its open doorway like royalty, waving a donut; three ex-passengers sprint away the other way through the foreground, looking back in horror.
  //   Camera: tracks with the bus door, lens 24.
  (S, cam) => { const E = ST(S, 'day'); const B = bus33(S); const A = arlo(S, 'smug', [0, 1.0, 3.6], 25); const it = itArrow33(S); const dn = donut33(0xf4ecd8); dn.scale.setScalar(1.2); S.add(dn); const T = [town(S, 1, 'terror', [0, 0, 4.4], 90), town(S, 4, 'scared', [0, 0, -1.2], 90), town(S, 6, 'yell', [0, 0, 6.2], 90)];
    return (t, d) => { E.update(t); const bxp = -9 + 5 * t, door = bxp + B.doorX; B.root.position.set(bxp, 0, 0.8); B.roll(5 * t); A.root.position.set(door, 0.95 + B.root.position.y, 3.55); A.pose(ps(idle(t), { rUp: 146 + Math.sin(t * 4) * 12, lFwd: 20, nod: -4, turn: Math.sin(t * 1.4) * 14 })); face(A, t, [[0, 'smug'], [d * 0.5, 'cocky']]); const pr = pinky(A, 'R'); dn.position.set(pr.x, pr.y + 0.2, pr.z); dn.rotation.x = Math.PI / 2; it.follow(A, t);
      T.forEach((P, i) => { P.root.position.x = door + 6.4 + i * 3.6 + t * 3.6; P.pose(ps(run(t + i * 0.3, 1.8, 46), { turn: i === 1 ? 70 : -60, rUp: i === 2 ? 120 : 8, lUp: i === 2 ? 120 : 8 })); }); E.key(door, 5, 12, 1.1);
      cm(cam, [door + 3.4, 3.8, 18.6 - t * 0.5], [door + 3.0, 4.0, 2], 23); }; },
  // 28 — "Being it was the best thing ever."
  //   Blocking: golden hour, the sun low behind him. Arlo struts down the middle of the track straight at us, chest out, tossing a donut and catching it; townsfolk on both sides press back out of his way. The arrow gleams like a crown.
  //   Camera: very low, dollying back in front of him (hero angle), lens 24; backlit rim, long shadow toward the lens.
  (S, cam) => { const E = ST(S, 'golden', { sunPos: [-3, 14, -10] }); const A = arlo(S, 'smug', [0, 0, -6], 0); const it = itArrow33(S); const dn = donut33(); dn.scale.setScalar(1.2); S.add(dn);
    const T = [town(S, 0, 'scared', [-5, 0, -10.4], 40), town(S, 2, 'nervous', [5, 0, -9.4], -40), town(S, 5, 'gasp', [-5.2, 0, -3.4], 50), town(S, 7, 'scared', [5.2, 0, -2.4], -50)];
    return (t, d) => { E.update(t); const z = -6 + 3.7 * t; A.root.position.z = z; const tu = (t * 1.3) % 1, toss = Math.sin(tu * Math.PI); A.pose(ps(walk(t, 1.05, 36), { lean: -7, nod: -6, rFwd: 40 + toss * 20, rUp: 6, bodyTurn: Math.sin(t * 4.2) * 8 })); face(A, t, [[0, 'smug'], [d * 0.55, 'cocky']]);
      const pr = pinky(A, 'R'); dn.position.set(pr.x, pr.y + 0.2 + toss * 1.5, pr.z + 0.1); dn.rotation.x = tu * 6.28; it.follow(A, t); E.key(0.5, 4.6, z + 7, 1.7);
      T.forEach((P, i) => { const near = clamp01(1 - Math.abs(P.root.position.z - z) / 6); P.pose(ps(idle(t, 1, i), { bodyTilt: (i % 2 ? -1 : 1) * near * 12, rUp: near * 40, lUp: near * 40, lean: -near * 8 }, look(lookAt(P, hd(A)), 0.9))); });
      cm(cam, [0.9, 1.5, z + 11.5], [0, 5.1, z], 24); }; },
  // 29 — "Then the mayor saw my ninth free donut."
  //   Blocking: high over the town, Mayor Quill in his balloon basket leans over the rim with a brass spyglass to his eye, scanning; he stops, lowers it (hit), and gapes.
  //   Camera: level with the basket against the golden sky and clouds, slow push, lens 30.
  (S, cam) => { const E = ST(S); const B = balloon33(S); B.root.position.set(4, 20, 0); const Q = quill(S, 'suspicious', [4, 20.12, 0.3], -24); const gl = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 1.7, 10), std({ color: 0xd8a830, metalness: 0.7, roughness: 0.35 })); S.add(gl); E.key(7, 24, 9, 1.6);
    return (t, d) => { E.update(t); B.flame(0.5 + Math.sin(t * 9) * 0.2); B.update(t); B.root.position.y = 20 + Math.sin(t * 1.1) * 0.25; Q.root.position.y = B.root.position.y + 0.12; const low = d * 0.6, up = hn([[0, 118], [low, 118], [low + 0.25, 50]], t);
      Q.pose(ps(idle(t), { rFwd: up, rUp: 10, lFwd: 0, lean: 6, nod: 8, turn: hn([[0, 6], [d * 0.3, 34], [low, 20]], t) })); face(Q, t, [[0, 'suspicious'], [low + 0.1, 'gasp']]); const pr = pinky(Q, 'R'); gl.position.set(pr.x + 0.05, pr.y + 0.2, pr.z + 0.5); gl.rotation.set(Math.PI / 2 + 0.3, 0, 0.3); gl.visible = true;
      C(cam, t / d, [7.8, 24.0, 13.2], [7.2, 24.0, 11.4], [4.1, 23.7, 0.3], [4.1, 23.9, 0.3], 30); }; },
  // 30 — "Hold on," he said. "He gets free donuts?"
  //   Blocking: (a) close on the mayor in the basket, talking to himself, doubt turning to outrage. (b) his view straight down: far below, tiny Arlo (red arrow over him) stands by the bakery while tiny Bo lobs donut after donut to him from behind the stand.
  //   Camera: (a) 3/4 close-up, lens 36; (b) top-down from the balloon, slow drift, lens 34 (tiny figures, long shadows).
  (S, cam) => { const E = ST(S); const B = balloon33(S); B.root.position.set(4, 24, 3); const Q = quill(S, 'confused', [4, 24.12, 3.3], -24); const A = arlo(S, 'beam', [-1.6, 0, -6.6], -60), Bk = bo(S, 'terror', [-9.4, 0, -8.2], 60); const it = itArrow33(S); const dn = [0, 1, 2].map(i => { const m = donut33([0xe86a9a, 0xf4ecd8, 0x6a3a22][i]); m.scale.setScalar(1.3); S.add(m); return m; }); E.key(7, 28, 12, 1.6);
    return (t, d) => { const [k, q] = seg(t, d, [0.52]); E.update(t); B.flame(0.5); B.update(t);
      Q.pose(ps(idle(t), talk(t), { lFwd: 50, rFwd: hn([[0, 30], [d * 0.3, 30], [d * 0.42, 88]], t), lean: 8, nod: 10 })); face(Q, t, [[0, 'confused'], [d * 0.3, 'appalled']]);
      dn.forEach((m, i) => { const u = ((t * 0.9 + i / 3) % 1); m.position.set(...arc([-8.6, 5, -8], [-2.2, 4, -6.8], 3.2, u)); m.rotation.x = u * 9; }); A.pose(ps(idle(t), { rFwd: 70 + Math.sin(t * 5.6) * 14, lFwd: 70 - Math.sin(t * 5.6) * 14 })); Bk.pose(ps(idle(t), { rUp: 100 + Math.sin(t * 5.6) * 50, lean: -6 })); it.follow(A, t);
      if (k === 0) faceCam(cam, q, hd(Q), -24, { dist: 6.6, lens: 36, side: 0.5, up: 0.2, push: 0.8 }); else C(cam, q, [-2.2, 22.5, 0.8], [-2.8, 21.5, 0.2], [-5.4, 0, -7.2], [-5.4, 0, -7.5], 30); }; },
  // 31 — "His balloon came down. Very fast."
  //   Blocking: the balloon drops out of the sky like a stone and slams down in the road (squash, bounce, dust, camera shake); the mayor pops up over the basket rim, hat askew, pointing. Arlo, mid-bite on the left, looks up, then hops back;
  //   two townsfolk on the right flinch 0.2 s apart. Camera: low and wide, tilting down with the fall, lens 20.
  (S, cam) => { const E = ST(S); const B = balloon33(S); const Q = quill(S, 'terror', [6, 0, 0.6], -30); const A = arlo(S, 'happy', [-0.8, 0, 3], 40); const it = itArrow33(S); const T = [town(S, 2, 'happy', [12.2, 0, 3.2], -40), town(S, 6, 'happy', [13.4, 0, -4.4], -30)]; const dust = burst25(S, 70, { col: 0xe8c8a8, size: 0.5, opacity: 0.6, seed: 2 }); E.key(1, 5, 11, 1.3);
    return (t, d) => { E.update(t); const ti = d * 0.5, u = ramp(t, 0, ti), by = t < ti ? 32 * (1 - u * u) : Math.abs(Math.sin((t - ti) * 7)) * 1.4 * Math.exp(-(t - ti) * 4), sq = t > ti ? 1 - 0.22 * Math.exp(-(t - ti) * 7) * Math.cos((t - ti) * 16) : 1;
      B.root.position.set(6, by + 0.25, 0.6); B.root.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq)); B.flame(0); B.update(t); const up = hn([[0, -1.6], [ti + 0.3, -1.6], [ti + 0.6, 0.12]], t); Q.root.position.y = by + 0.25 + up; Q.pose(ps(idle(t), t > ti + 0.55 ? { rFwd: 86, rUp: 6, turn: -20, tilt: 8 } : { rUp: 150, lUp: 150 })); face(Q, t, [[0, 'terror'], [ti + 0.5, 'furious']]);
      dust(t, ti, [6, 0.3, 1.6], { spread: 9, up: 3, life: 0.9, grav: 3 }); shake(cam, t, ti, 1.6);
      const bk = sm(t, ti, ti + 0.4); A.root.position.set(-0.8 - bk * 1.4, hop(t, ti, ti + 0.4, 0.8), 3); A.pose(ps(idle(t), { rFwd: t < d * 0.25 ? 120 : 60, nod: hn([[0, 0], [d * 0.2, 0], [d * 0.32, -30], [ti + 0.1, -4]], t), turn: hn([[0, 0], [ti, 0], [ti + 0.2, 34]], t), lUp: bk * 40 })); face(A, t, [[0, 'happy'], [d * 0.25, 'whoa'], [ti + 0.1, 'gasp']]); it.follow(A, t);
      T.forEach((P, i) => { const tf = ti + 0.2 + i * 0.2; P.pose(ps(idle(t, 1, i * 3), t > tf ? { rUp: 60, lUp: 60, lean: -10, bob: hop(t, tf, tf + 0.3, 0.5) } : {}, look(lookAt(P, [6, 3 + by, 0.6]), 0.9))); face(P, t, [[0, 'happy'], [tf, 'gasp']]); });
      C(cam, t / d, [3.4, 2.2, 20.5], [3.8, 2.6, 19], [5, 11, 0], [4.6, 4.2, 0], 20); }; },
];
