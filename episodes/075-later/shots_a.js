// Episode 075 — Everything I Put Off Is Chasing Me — lines 2–20: the rule, three proofs, Walt, the road shakes, the stampede, the chase.
import * as THREE from 'three';
import { idle, walk, run, D, talk, lookAt, anticipate, sitOn, SIT, chair69, bottle75, burst44, sitGround } from '../../engine/kit.js';
import { W, C, mk, walt, ch, setC, choreTo, stampede, heroes, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hn, sml, shake, look, face, hand, hold, hold2, allow, supine, HAL, BOSS, SIS, COLL, SD75, N75, hillY75, far } from './common.js';
import { nook75, horde75, plates75, letters75 } from '../../engine/kit.js';

export const CT = (cam, pos, lk, lens) => C(cam, 0, pos, pos, lk, lk, lens);
const sparks = (S, col, n = 30) => { const b = burst44(S, n, col); return (t, o, t0, speed = 8, life = 0.6, size = 0.4) => b(t, o, t0, { speed, size, life, up: 2, grav: 9 }); };
// Walt's lawn chair + Walt sitting in it; returns { A, chair, bt (bottle) }
export const lounger = (S, f = 'chill', ry = 14) => { const [cx, , cz] = SD75.chair; const c = chair69('#e8683a'); c.position.set(cx, 0, cz); c.rotation.y = ry * D; S.add(c); const A = walt(S, f, [cx, 0, cz + 0.1], ry); sitOn(A, 1.5); const bt = bottle75(); bt.scale.setScalar(1.25); S.add(bt); allow(S, ['walt', '*']); return { A, c, bt }; };
const SITL = { ...SIT, lean: -10 };

export const SHOTS_A = [
  // 2 — In this world, whatever you put off comes looking for you.
  //   Blocking: Later Lane, the pavement. A man in a green sweater sprints toward us (motion from frame 0); right behind him run a stack of dirty dishes, a ringing red phone and a block of TAXES, all on little legs.
  //   Camera: low on the pavement ahead of him, tracking back; houses left, big sky (lens 22).
  (S, cam) => { const E = W(S, cam, [20, 2], { time: 'day' }); const A = mk(S, COLL[1], 'runner', 'terror', [0, 0, 0], 90); const d1 = ch(S, 'dishes'), d2 = ch(S, 'phone', [0, 0, 0], 0, { s: 1.5 }), d3 = ch(S, 'taxes');
    return (t, d) => { E.update(t); const x = 6 + t * 12; place(A, x, 0.06, 2.2, 90); A.pose(ps(run(t, 1.8, 48), { lean: 12 }, t > d * 0.55 ? { turn: 60 * sm(t, d * 0.55, d * 0.7) } : {})); face(A, t, [[0, 'terror'], [d * 0.6, 'yell']]);
      setC(d1, x - 6.5, 0.06, 2.8, 90); d1.userData.anim(t, { run: 17, brow: 0.9, look: [0.4, 0.3] }); setC(d2, x - 9.5, 0.06, 0.9, 90); d2.userData.anim(t, { run: 22, ring: 1, brow: 0.6 }); setC(d3, x - 13, 0.06, 2.4, 90); d3.userData.anim(t, { run: 15, brow: 1 });
      CT(cam, [x + 10.5 - t * 0.5, 1.5, 10.5], [x - 4.5, 3.2, 2.2], 24); }; },
  // 3 — My neighbor never mowed his lawn. The mower came for him.
  //   Blocking: (a) Hal dozes in his hammock in grass up to the knees; behind him two eyes rise out of the grass — the lawn mower. He opens one eye. (b) Hal sprints along the pavement holding his hat, the mower snapping at his heels, grass flying.
  //   Camera: (a) low through the grass, slow push (lens 28); (b) side-on tracking from the road (lens 26).
  (S, cam) => { const E = W(S, cam, [-24, 0], { time: 'day' }); const [hx, , hz] = SD75.hammock; const A = mk(S, HAL, 'hal', 'sleeping', [hx + 2.6, 2.5, hz], 90); const Mw = ch(S, 'mower', [hx, 0, hz - 6], 0, { s: 1.3 }); const sp = sparks(S, 0x8ac04a, 40);
    return (t, d) => { E.update(t); const cut = d * 0.5; if (t < cut) { supine(A, 1); place(A, hx + 2.6, 2.6 + Math.sin(t * 2) * 0.06, hz, 90); const wk = sm(t, cut * 0.62, cut * 0.8); A.pose(ps(idle(t, 1, 1), { rFwd: 30, lFwd: 30, nod: -20 * wk })); face(A, t, [[0, 'sleeping'], [cut * 0.66, 'bugeyes']]);
        const r = sm(t, 0.1, cut * 0.7); setC(Mw, hx - 0.5, -2.6 + r * 2.6, hz - 4.6 + r * 1.4, 10); Mw.userData.anim(t, { run: 3 + r * 10, brow: 1, look: [0.3, 0.2] }); C(cam, t / cut, [hx + 3, 1.7, hz + 12.5], [hx + 2.4, 2.2, hz + 10.5], [hx - 0.4, 3.0, hz - 1], [hx - 0.4, 3.2, hz - 1], 28); }
      else { const u = t - cut; supine(A, 0); const x = -30 + u * 13; place(A, x, 0.06, 2.2, 90); A.pose(ps(run(t, 1.9, 50), { lean: 14, lUp: 150, lFwd: 20 })); face(A, t, [[0, 'yell']]); setC(Mw, x - 6, 0.06, 2.3, 90); Mw.userData.anim(t, { run: 20, brow: 1, bounce: 1.6 }); sp(t, [x - 4.4, 0.6, 2.3], cut + 0.05, 9, 0.9, 0.5); sp(t, [x - 4.4 + 6, 0.6, 2.3], cut + 0.5, 9, 0.9, 0.5);
        CT(cam, [x - 1.5, 2.2, 19.5], [x - 2.4, 3.2, 2.2], 26); } }; },
  // 4 — My boss skipped the dentist. The chair found him mid-meeting.
  //   Blocking: a meeting room. The boss points at a chart (Q3 TEETH, falling); two colleagues sit behind the table. At 35 % the door slams open, a dentist chair on legs gallops in, scoops him up and its lamp swings over his face. The colleagues react one after the other.
  //   Camera: (a) wide from the open side, push (lens 20); (b) close on the boss in the chair, mouth open (lens 34).
  (S, cam) => { const E = nook75(S, 'office'); S.userData.creep = 0; const B = mk(S, BOSS, 'boss', 'stern', [-7.4, 0, 0.4], 28); const c1 = mk(S, COLL[0], 'c1', 'flat', [N75.seats[0][0], 0, N75.seats[0][2]], 0), c2 = mk(S, COLL[1], 'c2', 'happy', [N75.seats[1][0], 0, N75.seats[1][2]], 0); sitOn(c1, 1.7); sitOn(c2, 1.7); const Ch = ch(S, 'chair', [14, 0, 2.4], -90); allow(S, ['boss', '*'], ['c1', '*'], ['c2', '*']);
    return (t, d) => { E.update(t); const T = d * 0.34, T2 = T + 0.55, cut = Math.min(d - 0.9, T2 + 0.5); E.door(sm(t, T - 0.12, T + 0.05)); const mv = choreTo(Ch, t, [14, 0, 2.4], [-3.6, 0, 2.6], T, T2, { sp: 20, brow: 0.6 }); const spin = sm(t, T2, T2 + 0.35); if (t >= T2) { Ch.rotation.y = (-90 + 90 * spin) * D; Ch.userData.anim(t, { talk: 0, mouth: 0.6, brow: 0.5 }); }
      const inC = t >= T2 - 0.08; if (!inC) { B.pose(ps(idle(t, 1, 1), talk(t), { rUp: 60, rFwd: 40, turn: t > T ? -60 * sm(t, T, T + 0.2) : 10 })); face(B, t, [[0, 'stern'], [T + 0.1, 'gasp']]); place(B, -7.4, 0, 0.4, 28); } else { const ry = (-90 + 90 * spin); place(B, -3.6 + Math.sin(ry * D) * 0.2, 1.35 + Math.sin(clamp01((t - T2) / 0.3) * Math.PI) * 0.5, 2.6 + Math.cos(ry * D) * 0.2, ry); B.pose(ps(SIT, { lean: -24, nod: -22, rUp: 50 + Math.sin(t * 20) * 12, lUp: 50 - Math.sin(t * 20) * 12 })); face(B, t, [[0, 'yell']]); }
      for (const [A, dl, f, f2] of [[c1, 0.25, 'flat', 'stunned'], [c2, 0.42, 'happy', 'gasp']]) { const k = sm(t, T + dl, T + dl + 0.18); A.pose(ps(idle(t, 1, dl * 9), SIT, { rFwd: 30, lFwd: 30, lean: -8 * k, turn: 40 * (1 - spin) * k * (A === c1 ? 1 : 0.6) }, look(lookAt(A, [-3.6, 4.6, 2.6]), 0.4 * spin))); face(A, t, [[0, f], [T + dl, f2]]); }
      if (t < cut) C(cam, t / cut, [1.5, 5.6, 16], [0.6, 4.9, 13.6], [-0.5, 3.8, -2], [-1.6, 3.8, -1], 20); else { const u = (t - cut) / (d - cut); c1.root.visible = c2.root.visible = true; C(cam, u, [-1.6, 5.6, 10.6], [-2.2, 5.4, 9.6], [-3.6, 4.9, 2.6], [-3.6, 4.9, 2.6], 34); } }; },
  // 5 — My sister never called Grandma. The phone followed her into the shower.
  //   Blocking: a teal bathroom. The sister hums under the shower behind a frosted screen, shower cap on. A red phone scuttles in across the floor (frame 0), and at the cut it is perched on top of the screen right beside her face, ringing its head off. She stares at it, appalled.
  //   Camera: (a) wide, slightly high (lens 22); (b) close two-shot over the screen (lens 32).
  (S, cam) => { const E = nook75(S, 'shower'); S.userData.creep = 0; const A = mk(S, SIS, 'sis', 'beam', [N75.tub[0], N75.tub[1], N75.tub[2]], 8); const P = ch(S, 'phone', [6, 0, 3], -90, { s: 0.62 }); allow(S, ['sis', '*']);
    return (t, d) => { E.update(t); const cut = d * 0.56; if (t < cut) { const hop = sm(t, cut * 0.55, cut * 0.9); A.pose(ps(idle(t, 1, 1), { rUp: 120 + Math.sin(t * 8) * 14, rFwd: 40, lFwd: 50 + Math.sin(t * 8) * 10, tilt: Math.sin(t * 4) * 6 })); face(A, t, [[0, 'beam']]); choreTo(P, t, [6.5, 0, 3.4], [1.2, 0, 0.6], 0, cut * 0.55, { sp: 26, look: [-0.4, 0.5] }); if (hop > 0) { setC(P, lerp(1.2, 0.1, hop), Math.sin(hop * Math.PI) * 3 + hop * 4.62, lerp(0.6, -2.95, hop), -40); P.userData.anim(t, { run: 0, look: [-0.5, 0.2] }); }
        C(cam, t / cut, [2.6, 6.2, 12.5], [2.0, 5.8, 11], [-0.6, 3.6, -3], [-1, 3.8, -3.4], 22); }
      else { const u = t - cut; setC(P, 0.1, 4.62, -2.95, -62); P.userData.anim(t, { ring: 1, brow: 0.8, look: [-0.6, 0.2], lean: 0.2 }); A.pose(ps(idle(t, 1, 1), { rFwd: 60, lFwd: 60, rUp: -20, lUp: -20, turn: 34 * sm(u, 0.1, 0.3), lean: -6 * sm(u, 0.1, 0.3), bob: -0.1 * sm(u, 0.1, 0.3) })); face(A, t, [[0, 'gasp'], [cut + 0.5, 'appalled']]); C(cam, u / (d - cut), [0.6, 5.6, 5.4], [0.3, 5.5, 4.6], [-1.0, 5.2, -3.6], [-1.0, 5.2, -3.6], 32); } }; },
  // 6 — Leave it long enough, and it brings friends.
  //   Blocking: the man from line 2 sits on the pavement, beaten, in a tight ring of chores that all stare at him: the dishes, the taxes, the phone (ringing on his knee), a dozen small ones shuffling closer. He sighs and picks the phone up.
  //   Camera: top-down, descending and turning slowly (lens 24) — the ring closes.
  (S, cam) => { const E = W(S, cam, [40, 2], { time: 'day' }); const A = mk(S, COLL[1], 'runner', 'exhausted', [40, 0, 2], 0); sitGround(A); const H = horde75(S, 16, 8); const big = [ch(S, 'dishes'), ch(S, 'taxes'), ch(S, 'tree', [0, 0, 0], 0, { s: 0.7 })]; const P = ch(S, 'phone', [0, 0, 0], 0, { s: 0.9 }); allow(S, ['runner', '*']);
    return (t, d) => { E.update(t); const k = sm(t, 0, d * 0.8); A.pose(ps(idle(t, 1, 1), SIT, { rFwd: 20 + 60 * sm(t, d * 0.6, d * 0.85), lFwd: 20, nod: 14, lean: 8 })); face(A, t, [[0, 'exhausted'], [d * 0.65, 'eyeroll']]);
      H.update(t, (i, _, f) => { const a = i / 16 * 6.283 + 0.2, r = 9.5 - k * 3.6 + (i % 3) * 1.2; return { x: 40 + Math.cos(a) * r, y: 0.06, z: 2.6 + Math.sin(a) * r * 0.85, ry: Math.atan2(-Math.cos(a), -Math.sin(a)), run: 7 * (1 - k * 0.6), s: 0.8 + (i % 4) * 0.12 }; });
      big.forEach((g, i) => { const a = [0.9, 2.3, 4.2][i], r = 8.4 - k * 3.2; setC(g, 40 + Math.cos(a) * r, 0.06, 2.6 + Math.sin(a) * r, 0); g.rotation.y = Math.atan2(-Math.cos(a), -Math.sin(a)); g.userData.anim(t, { run: 6 * (1 - k), brow: 0.8 }); }); setC(P, 41.3, 0.06 + Math.abs(Math.sin(t * 9)) * 0.3, 4.4, 200); P.userData.anim(t, { ring: 1, brow: 0.5 });
      C(cam, t / d, [40.5, 30, 9.5], [40.2, 21, 8.2], [40, 0, 2.6], [40, 1.5, 2.6], 24); cam.rotation.z += 0.25 * (t / d); }; },
  // 7 — I'm Walt. I'm forty-five.
  //   Blocking: Walt in a lawn chair in his knee-high lawn, water bottle in hand; he lifts two lazy fingers at us and settles deeper.
  //   Camera: 3/4 close-up, slow push (lens 36).
  (S, cam) => { const E = W(S, cam, [-3, -4], { time: 'day' }); const { A, bt } = lounger(S, 'chill');
    return (t, d) => { E.update(t); const w = sm(t, 0.15, 0.5) * (1 - sm(t, d * 0.6, d * 0.85)); A.pose(ps(idle(t, 1, 1), SITL, { lFwd: 48, lUp: -6, rFwd: 30 + w * 60, rUp: w * 40, tilt: 5 * w, nod: -4 })); face(A, t, [[0, 'chill'], [d * 0.45, 'smug']]); hold(bt, A, 'L', -0.1, 0, 0.2); faceCam(cam, t / d, hd(A, -0.1), 14, { dist: 7.6, lens: 36, side: 1.6, up: 0.5 }); }; },
  // 8 — And I've put off everything since nineteen ninety-eight.
  //   Blocking: his whole front yard: grass like a jungle, Christmas lights still up, pizza boxes, the mailbox bursting, a brown Christmas tree by the porch. Walt is a small orange dot in a lawn chair.
  //   Camera: crane up and back from the mailbox to the whole house against the sky (lens 22).
  (S, cam) => { const E = W(S, cam, [0, -4], { time: 'day' }); const { A, bt } = lounger(S, 'chill'); const tr = ch(S, 'tree', SD75.tree, 20);
    return (t, d) => { E.update(t); A.pose(ps(idle(t, 1, 1), SITL, { lFwd: 48, lUp: -6, rFwd: 20 })); hold(bt, A, 'L', -0.1, 0, 0.2); tr.userData.anim(t, { blink: 1 }); C(cam, t / d, [9.5, 2.2, 6.5], [12, 6.5, 21], [4, 4, -6], [0, 7.5, -12], 22); }; },
  // 9 — My lawn. My mail. My Christmas tree, from six years ago.
  //   Blocking: three quick looks. (a) Walt parts the grass with one hand, it springs back. (b) the mailbox: one more letter slides out and flutters down. (c) the dead tree: a bauble drops off — and for one frame its eyes open.
  //   Camera: (a) low in the grass (lens 28); (b) close on the mailbox, tilt down (lens 34); (c) low push on the tree (lens 30).
  (S, cam) => { const E = W(S, cam, [0, -4], { time: 'day' }); const { A, bt } = lounger(S, 'flat'); const tr = ch(S, 'tree', SD75.tree, 20); const lt = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.04, 0.6), new THREE.MeshStandardMaterial({ color: 0xfbf6ee })); S.add(lt); const bb = new THREE.Mesh(new THREE.SphereGeometry(0.26, 10, 8), new THREE.MeshStandardMaterial({ color: 0xe8342a, emissive: 0xe8342a, emissiveIntensity: 0.6 })); S.add(bb);
    return (t, d) => { E.update(t); const c1 = d * 0.24, c2 = d * 0.5; const [mx, , mz] = SD75.mailbox, [tx, , tz] = SD75.tree; hold(bt, A, 'L', -0.1, 0, 0.2); lt.visible = t >= c1 && t < c2; bb.visible = t >= c2;
      if (t < c1) { const s = Math.sin(clamp01(t / c1) * Math.PI); A.pose(ps(idle(t, 1, 1), SITL, { lFwd: 48, lUp: -6, rFwd: 60 * s, rUp: 30 * s, turn: -20 * s })); tr.userData.anim(t, { blink: 1 }); C(cam, t / c1, [0.5, 1.5, 3.6], [0.1, 1.9, 2.6], [-3.4, 3.5, -4], [-3.4, 3.7, -4], 28); }
      else if (t < c2) { const u = (t - c1) / (c2 - c1); lt.position.set(mx + Math.sin(u * 9) * 0.5, 3.9 - u * u * 3.7, mz + 1.4 + u * 0.8); lt.rotation.set(u * 5, u * 3, Math.sin(u * 8)); C(cam, u, [mx + 4.6, 4.6, mz + 6.5], [mx + 4.2, 3.6, mz + 6], [mx, 3.7, mz + 0.5], [mx, 2.6, mz + 0.8], 34); }
      else { const u = t - c2, len = d - c2; const peek = u > len * 0.45 && u < len * 0.8; tr.userData.anim(t, { blink: peek ? 0 : 1, look: [0.6, -0.2] }); bb.position.set(tx + 1.9, Math.max(0.3, 4.6 - u * u * 14), tz + 1.6); C(cam, u / len, [tx - 3.5, 1.6, tz + 11], [tx - 3, 2.0, tz + 9.6], [tx, 4.6, tz], [tx, 5.0, tz], 30); } }; },
  // 10 — I always said the same thing. "Later."
  //   Blocking: Walt glances at the mailbox, then flicks his hand at it and leans back with his eyes shut. Behind him, on the horizon at the end of the road, the SOMEDAY billboard.
  //   Camera: medium from the road side, slow push; he sits left of centre, the street runs away behind him (lens 30).
  (S, cam) => { const E = W(S, cam, [-3, -4], { time: 'day' }); const { A, bt } = lounger(S, 'eyebrow', -30);
    return (t, d) => { E.update(t); const T = d * 0.55, fl = hn([[T - 0.25, 0], [T, 1], [T + 0.5, 0.35]], t), lb = sm(t, T + 0.1, T + 0.6); A.pose(ps(idle(t, 1, 1), SITL, { lFwd: 48, lUp: -6, rFwd: 30 + fl * 62, rUp: fl * 26, turn: t < T ? 34 * sm(t, 0.1, 0.4) : 34 * (1 - lb), lean: -8 * lb, nod: -8 * lb }, t > T - 0.1 && t < T + 0.7 ? talk(t) : {}, anticipate(t, T))); face(A, t, [[0, 'eyebrow'], [T - 0.05, 'smug'], [T + 0.75, 'sleeping']]); hold(bt, A, 'L', -0.1, 0, 0.2);
      C(cam, t / d, [5.2, 3.4, 4.6], [4.4, 3.5, 3.6], [-3.3, 3.4, -4], [-3.3, 3.5, -4], 30); }; },
  // 11 — Then one Tuesday, the road started to shake.
  //   Blocking: (a) the bottle in Walt's hand: the water jumps, the bottle rattles. (b) Walt sits up and turns west; the LATER LN sign shivers behind him, pebbles hop on the pavement.
  //   Camera: (a) macro on the bottle, shaking (lens 40); (b) from the west, low, looking back at his face (lens 30).
  (S, cam) => { const E = W(S, cam, [-3, -4], { time: 'day' }); const { A, bt } = lounger(S, 'sleeping', -30);
    return (t, d) => { E.update(t); const cut = d * 0.42; const q = sm(t, 0, d * 0.6); const jx = Math.sin(t * 61) * 0.05 * q, jy = Math.sin(t * 47) * 0.07 * q; const up = sm(t, cut, cut + 0.45); A.pose(ps(idle(t, 1, 1), SITL, { lFwd: 48, lUp: -6, rFwd: 20, lean: 16 * up, turn: 0, nod: -6 * up }, look(lookAt(A, [-300, 10, 9]), 0.75 * up))); face(A, t, [[0, 'sleeping'], [cut * 0.7, 'eyebrow'], [cut + 0.5, 'worried']]); hold(bt, A, 'L', -0.1 + jy, jx, 0.2); bt.rotation.z = Math.sin(t * 53) * 0.12 * q;
      if (t < cut) { const b = bt.position; CT(cam, [b.x + 2.2 + jx, b.y + 0.7 + jy, b.z + 3.4], [b.x, b.y + 0.5, b.z], 44); } else { C(cam, (t - cut) / (d - cut), [-13, 2.2, -1.2], [-12, 2.6, -1.6], [-3.4, 3.9, -4], [-3.4, 4.0, -4], 30); cam.position.x += jx; cam.position.y += jy; } }; },
  // 12 — Something was coming over the hill. A lot of something.
  //   Blocking: Walt, small, stands in the middle of the road with his back to us. A mile west the road climbs the hill — and the whole crest is boiling over with shapes: a wall of things on legs, plates rolling, a cloud of letters above. The SOMEDAY billboard stands on the right.
  //   Camera: (a) long lens down the road over his shoulder (lens 46); (b) the crest itself: the laundry mountain, the tree, the treadmill coming over the top (lens 60).
  (S, cam) => { const E = W(S, cam, [-200, 9], { time: 'day', area: 110, k: 0.85 }); const A = walt(S, 'worried', [-40, 0.1, 9.4], -90); const St = stampede(S, { n: 120, plates: 40, letters: 120, depth: 90, wide: 50 }); const Hr = heroes(S); const tiny = ch(S, 'env', [0, 0, 0], 90, { s: 1.6 });
    return (t, d) => { E.update(t); const cut = d * 0.52; const fx = -372 + t * 17; St.U(t, fx, { run: 15 }); Hr.U(t, fx, { run: 13 }); const ex = fx - 44; setC(tiny, ex, hillY75(ex), 10, 90); tiny.userData.anim(t, { run: 22 }); A.pose(ps(idle(t, 1, 1), { rUp: 12, lUp: 12 }, t > d * 0.3 ? { lean: -6, bob: -0.06 } : {})); A.root.visible = t < cut;
      if (t < cut) { C(cam, t / cut, [6, 5.6, 12.5], [2, 5.2, 12], [-300, 17, 9], [-300, 16, 9], 46); shake(cam, t, 0.1, 0.4, cut); } else { const u = (t - cut) / (d - cut); CT(cam, [-268 + u * 5, 9.5, 20], [fx - 10, hillY75(fx - 10) + 6, 9], 60); shake(cam, t, cut, 0.5, d - cut); } }; },
  // 13 — Later was here.
  //   Blocking: Walt's face as it lands on him; the bottle slips out of his hand.
  //   Camera: fast push-in from the west (lens 36).
  (S, cam) => { const E = W(S, cam, [-40, 9], { time: 'day' }); const A = walt(S, 'stunned', [-40, 0.1, 9.4], -90); const bt = bottle75(); bt.scale.setScalar(1.25); S.add(bt);
    return (t, d) => { E.update(t); A.pose(ps(idle(t, 1, 1), { rUp: 14 + 20 * sm(t, 0.2, 0.4), lUp: 14 + 20 * sm(t, 0.2, 0.4), lFwd: 30, lean: -8 * sm(t, 0.1, 0.4) })); face(A, t, [[0, 'stunned'], [d * 0.4, 'terror']]); const dr = Math.max(0, t - d * 0.4); const h = hand(A, 'L'); bt.position.set(h[0], Math.max(0.2, h[1] - 0.2 - dr * dr * 16), h[2]); bt.rotation.z = dr * 6;
      faceCam(cam, t / d, hd(A, -0.1), -90, { dist: 9.5, lens: 36, side: -0.9, up: 0.1, push: 3.2 }); }; },
  // 14 — Twenty-six years of dishes, rolling like wheels.
  //   Blocking: plates on their edges bowl down the road straight at us, by the dozen, hopping the cracks; in the middle a stack of dishes with legs and furious eyebrows leads them.
  //   Camera: on the tarmac, low, they split and pass either side of the lens (lens 22).
  (S, cam) => { const E = W(S, cam, [-110, 9], { time: 'day' }); const P = plates75(S, 60, 5); const lead = ch(S, 'dishes', [0, 0, 0], 90, { s: 1.5, n: 12 });
    return (t, d) => { E.update(t); const fx = -128 + t * 15; P.update(t, (i, _, f) => { const x = fx - f.r * 46, sd = i & 1 ? 1 : -1, z = 9 + sd * (2.4 + f.r2 * 7) + Math.sin(t * 2 + f.ph) * 0.5; const r = 0.8 + f.r2 * 0.8; return { x, y: Math.abs(Math.sin(t * 6 + f.ph)) * 0.5, z, ry: Math.PI / 2, roll: x / r, s: r, tilt: Math.sin(t * 4 + f.ph) * 0.18 }; }); setC(lead, fx - 9, 0.1, 9, 90); lead.userData.anim(t, { run: 16, brow: 1, look: [0, 0.2] });
      C(cam, t / d, [-99, 1.2, 21], [-100, 1.5, 20], [-116, 2.4, 9], [-114, 2.6, 9], 22); shake(cam, t, 0, 0.3, d); }; },
  // 15 — A mountain of laundry, with legs.
  //   Blocking: the laundry mountain strides past the SOMEDAY billboard — it is as tall as the billboard. Each step lands heavy; socks fall off it; its shadow slides over the road.
  //   Camera: from the ground, looking up; a slow tilt as it comes (lens 20). Shake on each footfall.
  (S, cam) => { const E = W(S, cam, [-66, 6], { time: 'day', area: 60 }); const L = ch(S, 'laundry', [0, 0, 0], 90, { s: 1.7 }); const H = horde75(S, 22, 4); const sk = sparks(S, 0xf4f0e8, 16);
    return (t, d) => { E.update(t); const x = -92 + t * 7.5; setC(L, x, 0.1, 8, 76); L.userData.anim(t, { run: 5.2, brow: 0.7, look: [0.5, -0.5], bounce: 2.2 }); H.update(t, (i, _, f) => ({ x: x - 9 - (i % 6) * 3.4 + f.ph, y: 0.1, z: 3 + ((i / 6) | 0) * 3.6 + (i % 2), ry: Math.PI / 2, run: 15, s: 1 + (i % 3) * 0.25 }));
      const step = Math.floor((t * 5.2 + L.id * 0.7) / Math.PI); sk(t, [x + 1, 6, 10], 0.5, 6, 1.0, 0.5); C(cam, t / d, [-55, 1.1, 17.5], [-56, 1.4, 18.5], [x + 3, 8.5, 8], [x + 3, 9.5, 8], 20); const ph = ((t * 5.2 + L.id * 0.7) % Math.PI) / 5.2; shake(cam, ph, 0, 0.7, 0.3); }; },
  // 16 — Four thousand letters, flying like angry birds.
  //   Blocking: the sky over Later Lane fills with flapping envelopes; they wheel over the roofs and dive. Hal crouches on the pavement with his hat pulled down as they whip past his ears.
  //   Camera: low beside Hal, looking up — mostly sky (lens 22).
  (S, cam) => { const E = W(S, cam, [-24, 2], { time: 'day' }); const A = mk(S, HAL, 'hal', 'wince', [-22, 0.06, 3], 20); const Lt = letters75(S, 240, 9);
    return (t, d) => { E.update(t); A.pose(ps(idle(t, 2, 1), { lean: 26, rUp: 150, lUp: 150, rFwd: 30, lFwd: 30, nod: 20, bob: -0.5, rLeg: 30, lLeg: 30 })); face(A, t, [[0, 'wince'], [d * 0.5, 'terror']]);
      Lt.update(t, (i, _, f) => { const u = (t * 0.42 + f.r * 1.2) % 1.4; const x = -90 + u * 110 + f.r2 * 8, dive = Math.exp(-Math.pow((x + 22) / 16, 2)); return { x, y: 22 + f.r3 * 16 - dive * (13 + f.r3 * 9) * (f.r > 0.35 ? 1 : 0.2) + Math.sin(t * 3 + f.ph), z: -2 + (f.r2 - 0.5) * 34 * (1 - dive * 0.6), ry: Math.PI / 2 + Math.sin(t * 2 + f.ph) * 0.4, s: 0.7 + f.r3 * 0.5, pitch: -dive * 0.5 }; });
      C(cam, t / d, [-15.5, 1.2, 8.5], [-16, 1.5, 9], [-25, 7.5, 2], [-27, 9, 1], 22); }; },
  // 17 — And a treadmill. Running, obviously.
  //   Blocking: a treadmill jogs down the road on two little legs, belt whirring, perfectly calm. Halfway through it glances at us.
  //   Camera: side-on from the verge, tracking with it (lens 28).
  (S, cam) => { const E = W(S, cam, [-10, 9], { time: 'day' }); const Tm = ch(S, 'treadmill', [0, 0, 0], 90, { s: 1.15 });
    return (t, d) => { E.update(t); const x = -24 + t * 10; setC(Tm, x, 0.1, 9, 90); const lk = sm(t, d * 0.45, d * 0.6) * (1 - sm(t, d * 0.85, d)); Tm.userData.anim(t, { run: 15, belt: 4, look: [-0.9 * lk, 0], brow: -0.3 * lk, lean: -0.12 }); Tm.rotation.y = (90 - 22 * lk) * D; CT(cam, [x + 4.5, 2.4, 25], [x + 0.6, 3.0, 9], 24); }; },
  // 18 — So I ran too. First time since high school.
  //   Blocking: Walt pelts east down the middle of the road, arms everywhere; the whole stampede fills the road behind him. Halfway he gets a stitch and clutches his side but keeps going.
  //   Camera: ahead of him, low, tracking back; the wall of chores behind (lens 26).
  (S, cam) => { const E = W(S, cam, [20, 9], { time: 'day', area: 80 }); const A = walt(S, 'terror', [0, 0, 0], 90); const St = stampede(S, { n: 70, plates: 24, letters: 60, depth: 46, wide: 22 }); const Hr = heroes(S, ['laundry', 'treadmill', 'chair', 'tree', 'dishes']);
    return (t, d) => { E.update(t); const x = 6 + t * 11.5; const st = sm(t, d * 0.5, d * 0.65); place(A, x, 0.1, 9.2, 90); A.pose(ps(run(t, 1.7 - st * 0.3, 48), { lean: 12 + st * 8 }, st > 0 ? { lFwd: 46 * st, lUp: -26 * st } : {})); face(A, t, [[0, 'terror'], [d * 0.52, 'exhausted']]); const fx = x - 22 + st * 4; St.U(t, fx, { run: 16 }); Hr.U(t, fx + 4, { run: 14, extra: { laundry: { brow: 0.6 } } }); E.focus(x, 9);
      CT(cam, [x + 12.5 - st, 1.6, 11.6], [x - 1, 4.0, 9.2], 26); shake(cam, t, 0, 0.25, d); }; },
  // 19 — The dentist chair cut me off at the corner. "Open wide!"
  //   Blocking: the end of the street. Walt (left) skids to a stop as the dentist chair slides in from behind the last house and plants itself across the road (right), lamp swinging over him. (b) the chair's face: eyes on the headrest, a mouth that says it.
  //   Camera: (a) long two-shot from the field side (lens 22, 26 studs back); (b) close on the chair from Walt's side (lens 34).
  (S, cam) => { const E = W(S, cam, [66, 9], { time: 'day' }); const A = walt(S, 'exhausted', [0, 0, 0], 90); const Ch = ch(S, 'chair', [0, 0, 0], -90, { s: 1.15 });
    return (t, d) => { E.update(t); const cut = d * 0.5, T = cut * 0.5; const wx = lerp(48, 61.5, sm(t, 0, T + 0.2)); const stop = sm(t, T, T + 0.3); place(A, wx, 0.1, 9.2, 90); A.pose(stop < 0.5 ? ps(run(t, 1.6, 46), { lean: 12 }) : ps(idle(t, 1, 1), { lean: -14 * stop, rUp: 60, lUp: 60, rFwd: 40, lFwd: 40 })); face(A, t, [[0, 'exhausted'], [T, 'yell']]);
      const k = sm(t, T - 0.35, T + 0.1); setC(Ch, 69, 0.1, lerp(-14, 9, k), t < T + 0.1 ? 0 : -90 + 90 * (1 - sm(t, T + 0.1, T + 0.35))); Ch.userData.anim(t, { run: k < 1 ? 20 : 0, talk: t > cut + 0.1, brow: 0.5, look: [0, 0] });
      if (t < cut) { C(cam, t / cut, [61, 3.0, 38], [62, 3.2, 36.5], [61.6, 3.6, 9], [63.2, 3.8, 9], 20); shake(cam, t, T + 0.1, 0.5, 0.4); } else C(cam, (t - cut) / (d - cut), [61, 4.3, 12.6], [61.8, 4.5, 12.2], [69, 5.2, 9], [69, 5.3, 9], 32); if (t >= cut) A.root.visible = false; else A.root.visible = true; }; },
  // 20 — I cut across the wheat field. The lawn mower made a shortcut.
  //   Blocking: (a) Walt wades through chest-high wheat, looking back over his shoulder. (b) from high above: a ruler-straight lane opens through the gold behind him — the mower, eating its way across, straight at the little orange dot.
  //   Camera: (a) above the wheat ahead of him, tracking (lens 28); (b) high and wide, looking down the lane (lens 24).
  (S, cam) => { const E = W(S, cam, [176, 46], { time: 'day', area: 80 }); const A = walt(S, 'worried', [0, 0, 0], 41); const Mw = ch(S, 'mower', [0, 0, 0], 41, { s: 1.5 }); const sp = sparks(S, 0xf2d060, 40); const { a, b } = E.lane; const dx = (b[0] - a[0]), dz = (b[1] - a[1]), ll = Math.hypot(dx, dz), ux = dx / ll, uz = dz / ll;
    return (t, d) => { E.update(t); const cut = d * 0.45; const k = t < cut ? 0 : sm(t, cut - 0.2, d + 0.5) * 0.9; E.mow(k); const mk_ = k * ll; setC(Mw, a[0] + ux * mk_, 0.1, a[1] + uz * mk_, 41); Mw.userData.anim(t, { run: 20, brow: 1, bounce: 1.4 }); Mw.visible = t >= cut; const w = 30 + t * 9; const wx = a[0] + ux * w, wz = a[1] + uz * w; place(A, wx, 0.1, wz, 41); A.pose(ps(run(t, 1.5, 44), { lean: 10, rUp: 30, lUp: 30 }, t < cut ? { turn: -70 * sm(t, cut * 0.4, cut * 0.7) } : {})); face(A, t, [[0, 'worried'], [cut * 0.55, 'terror']]); sp(t, [Mw.position.x, 2, Mw.position.z], cut + 0.2, 10, 1.2, 0.6); sp(t, [a[0] + ux * ll * 0.5, 2, a[1] + uz * ll * 0.5], cut + (d - cut) * 0.55, 10, 1.2, 0.6);
      if (t < cut) CT(cam, [wx + ux * 11 + 2.5, 6.4, wz + uz * 11], [wx, 4.3, wz], 28); else C(cam, (t - cut) / (d - cut), [a[0] - ux * 16 + 14, 30, a[1] - uz * 16 - 6], [a[0] - ux * 10 + 12, 26, a[1] - uz * 10 - 5], [a[0] + ux * 30, 0, a[1] + uz * 30], [a[0] + ux * 36, 0, a[1] + uz * 36], 24); }; },
];
