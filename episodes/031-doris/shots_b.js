// Episode 031 (Everybody Gets a Dragon. I Got Doris.) — lines 32–60: the cluck, lunch, the chase, the knot, the hole, pecking lessons, the hatchery at night, four hundred chickens, the one dragon.
import * as THREE from 'three';
import { POSES, idle, walk, D, camPath as C, seg, hit, track, talk, lookAt, anticipate, pinky, sitOn, SIT, worm31, path31, EMBER31, HATCH31, hatchery31, hen31, chick31, dragon31, egg31, nest31, std, snoreZ } from '../../engine/kit.js';
import { maggie, brock, baker, mailman, townA, townB, townKid, drg, crusher, doris, setp, ps, ramp, sm, lerp, headOf, place, faceCam, hd, hold, hn, lin, shake, arc, look, go, two, lie, burst, HOLE, sqr, upPath, clamp01 } from './common.js';
import { outF, yard, mid } from './shots_a.js';

const seg3 = (t, dur, c) => { const [k, lt] = seg(t, dur, [c]); return [k, lt, k === 0 ? t : t - dur * c]; };
const byDist = (W, c, s, t = 0, wig = 0) => W.place(c, s / c.getLength(), null, wig, t);
const onCurve = (o, W, c, s, y = 0) => { const L = c.getLength(), u = Math.max(0.001, Math.min(0.995, s / L)); const p = c.getPointAt(u), q = c.getPointAt(Math.min(1, u + 0.004)); o.root.position.set(p.x, y, p.z); o.root.rotation.y = Math.atan2(q.x - p.x, q.z - p.z); };
const FENCE = [-15.3, 2.55, 9];
const SQ2 = { parade: true, sign: false, fountain: false, statue: false };
const pieHat = (S) => { const h = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.6, 0.34, 14), std({ color: 0xd8a868 })); S.add(h); return h; };
const inCart = (M, t, hat) => { const [cx, cz] = EMBER31.cart; place(M, cx + 0.1, 0, cz + 0.2, 20); sitOn(M, 2.55); const h = [cx + 0.1, 2.55 - 1.5 + 4.64, cz + 0.2]; return h; };
const cN = upPath([[3, 10, 2], [2, 14.5, 5], [0, 12.5, 9], [-2.6, 4.6, 12]]);
const cTower = upPath([[3, 14, 2], [7, 22, -3], [12, 25.5, -10], [16, 24, -15.5]]);
const nestPos = (tier, i) => { const n = 13 + tier, a = Math.PI * 0.86 + i / (n - 1) * Math.PI * 1.28; return [Math.cos(a) * 11.6, [2.6, 6.6, 10.6][tier], Math.sin(a) * 11.6]; };
const onNest = (H, tier, i, dy = 0) => { const [x, y, z] = nestPos(tier, i); H.root.position.set(x, y + 0.72 + dy, z); H.root.rotation.y = Math.atan2(-x, -z + 0.001); return [x, y, z]; };
const knot = (() => { const pts = [], sc = 2.9; for (let i = 0; i <= 46; i++) { const a = i / 46 * Math.PI * 2 * 0.94 + 0.5; pts.push([14 + (Math.sin(a) + 2 * Math.sin(2 * a)) * sc, 11.2 + (Math.cos(a) - 2 * Math.cos(2 * a)) * sc, -19 - Math.sin(3 * a) * 2.3]); } return path31(pts); })();
const chase = path31([[48, 2, 18], [34, 2, 16.5], [22, 2, 15], [10, 2, 14], [1, 2, 11], [-5, 2, 4], [-5, 2, -5], [0, 2, -12], [8, 2, -15], [16, 2, -13], [22, 2, -8], [30, 2, -6], [50, 2, -6]]);
const cutlery = (S) => { const gold = std({ color: 0xe8c040, metalness: 0.7, roughness: 0.3 }); const mk = () => { const g = new THREE.Group(); S.add(g); return g; }; const bx = (g, w, h, d, x, y) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), gold); m.position.set(x, y, 0); g.add(m); };
  const f = mk(); bx(f, 0.7, 8, 0.3, 0, 4); bx(f, 2.6, 0.6, 0.3, 0, 8.3); [-1, -0.33, 0.33, 1].forEach(x => bx(f, 0.36, 3.2, 0.3, x, 10.1)); const k = mk(); bx(k, 0.7, 6, 0.3, 0, 3); bx(k, 1.3, 6.4, 0.2, 0.3, 9.1); return [f, k]; };

export const SHOTS_B = [
  // 32 "Then I heard it. One small, angry cluck."
  //   Blocking: Maggie in the pie cart, dazed; the pie slides off her head; her head snaps round toward the fence (frame left).
  //   Camera: push in on her face.
  (S, cam) => { const E = sqr(S, SQ2); E.hole(1); const M = maggie(S, 'dizzy', [0, 0, 0], 20); const hat = pieHat(S);
    return (t, dur) => { E.update(t); const h = inCart(M, t); const th = dur * 0.45; M.setFace(t < th ? 'dizzy' : 'whoa'); M.pose(ps(SIT, { rLeg: 78, lLeg: 100, rUp: 40, lUp: 50, lean: -6 }, t < th ? { tilt: Math.sin(t * 3) * 7, nod: Math.sin(t * 2.2) * 5 } : hit([[th, {}], [th + 0.16, { turn: -52, nod: -6 }]], t)));
      const sl = sm(t, 0.3, th + 0.2); hat.position.set(h[0] + sl * 1.3, h[1] + 0.86 - sl * sl * 2.4, h[2] + sl * 0.5); hat.rotation.z = 0.22 - sl * 1.8; C(cam, sm(t, 0, dur), [h[0] + 1.6, h[1] + 0.2, h[2] + 8.6], [h[0] + 1.0, h[1] + 0.1, h[2] + 6.6], [h[0], h[1] - 0.2, h[2]], [h[0], h[1] - 0.2, h[2]], 34); }; },
  // 33 "Doris was staring at the worm."
  //   Blocking: Doris on the fence, perfectly still; her brows come down; her feathers puff.
  //   Camera: long-lens close-up, slow push.
  (S, cam) => { const E = sqr(S, SQ2); E.hole(1); const H = doris(S, FENCE, 62, 1.1);
    return (t, dur) => { E.update(t); H.update(t, 'stare'); H.brow(lerp(-0.1, -1, sm(t, 0.2, dur * 0.7))); H.puff(sm(t, dur * 0.4, dur) * 0.9); H.pupil(lerp(1, 0.72, sm(t, 0.2, dur * 0.7)));
      C(cam, sm(t, 0, dur), [-10.8, 4.2, 14.2], [-11.4, 4.2, 13], [-15.0, 4.25, 9.2], [-15.0, 4.25, 9.2], 44); }; },
  // 34 "Doris didn't see a monster."
  //   Blocking: over Doris's shoulder (small, foreground left, on the fence) — across the square the worm towers over the roofs, swinging toward the egg tower.
  //   Camera: low wide behind Doris, slight rise.
  (S, cam) => { const E = sqr(S, SQ2); E.hole(1); const H = doris(S, FENCE, 70, 1.1); const W = worm31(S);
    return (t, dur) => { E.update(t); H.update(t, 'stare'); H.brow(-1); H.puff(0.9); outF(W, cTower, 0.9 + Math.sin(t * 1.2) * 0.04, t); W.mouth(1.2 + Math.sin(t * 5) * 0.3);
      C(cam, sm(t, 0, dur), [-21.5, 3.3, 14.2], [-21.2, 3.8, 13.8], [-2, 9.5, -1], [-2, 10, -1], 24); }; },
  // 35 "Doris saw lunch."
  //   Blocking: (a) extreme close-up: her eyes narrow, the beak opens a crack. (b) Doris-vision: the worm standing in the square between a giant golden fork and knife, sparkling.
  //   Camera: (a) 50 mm on the eyes, (b) wide push, dreamy grade.
  (S, cam) => { const E = sqr(S, SQ2); E.hole(1); const H = doris(S, FENCE, 62, 1.1); const W = worm31(S); const [fk, kn] = cutlery(S); const sp = burst(S, 20, 0xfff4c0, 0.2);
    return (t, dur) => { const [k, lt, st] = seg3(t, dur, 0.45); E.update(t); H.update(t, 'stare'); H.brow(-1); H.puff(0.9); H.pupil(0.72); H.beak(sm(st, 0.2, 0.4) * 0.6); H.head.rotation.z = sm(st, 0.15, 0.4) * 0.16;
      const cv = upPath([[3, 14, 2], [3, 22, 2], [3.6, 27, 2.4]]); outF(W, cv, 1, t); W.mouth(0.5); fk.visible = kn.visible = k === 1; const b = hn([[0, 0.2], [0.3, 1]], st); fk.position.set(-2.6, 3 + Math.sin(t * 3) * 0.3, 3); kn.position.set(8.4, 3 + Math.sin(t * 3 + 1) * 0.3, 3); fk.scale.setScalar(b); kn.scale.setScalar(b);
      if (k === 0) { S.userData.comp = 1; C(cam, lt, [-12.6, 4.35, 12.4], [-12.9, 4.35, 11.9], [-15.0, 4.3, 9.2], [-15.0, 4.3, 9.2], 50); } else { S.userData.comp = 1.5; sp(st % 0.7, 0, [3, 16, 4], { spread: 9, up: 0, life: 0.7, grav: 0 }); C(cam, lt, [3, 8, 33], [3, 9.5, 29], [3, 11.5, 2], [3, 11.5, 2], 24); } }; },
  // 36 "She charged. A pound and a half of pure rage."
  //   Blocking: (a) Doris launches off the fence, hits the cobbles running, legs a blur, dust behind. (b) head-on: she runs straight at us, wings out, brows down.
  //   Camera: (a) ground-level side track, (b) ground-level, backing away in front of her.
  (S, cam) => { const E = sqr(S, SQ2); E.hole(1); const H = doris(S, FENCE, 90, 1.15); const du = burst(S, 10, 0xd8ccb8, 0.14);
    return (t, dur) => { const [k, lt, st] = seg3(t, dur, 0.45); E.update(t); H.brow(-1); H.puff(0.5);
      if (k === 0) { const u = clamp01(st / 0.38); const p = u < 1 ? arc(FENCE, [-12.2, 0, 10.4], 1.3, u) : [-12.2 + (st - 0.38) * 9, 0, 10.4]; setp(H, p[0], p[1], p[2], 90); H.update(t, 'run'); du(st % 0.3, 0, [p[0] - 1, 0.25, p[2]], { spread: 0.9, up: 0.6, life: 0.3, grav: 1 }); C(cam, lt, [p[0] + 2.6, 1.3, p[2] + 9], [p[0] + 2.6, 1.3, p[2] + 9], [p[0] + 1.2, 1.5, p[2]], [p[0] + 1.2, 1.5, p[2]], 28); }
      else { const x = -4 + st * 9; setp(H, x, 0, 9.4, 90); H.update(t, 'run'); du(st % 0.3, 0, [x - 1, 0.25, 9.4], { spread: 0.9, up: 0.6, life: 0.3, grav: 1 }); C(cam, lt, [x + 6.4, 1.25, 10.3], [x + 5.8, 1.25, 10.2], [x, 1.35, 9.4], [x, 1.35, 9.4], 40); } }; },
  // 37 "She pecked it once, right on the nose."
  //   Blocking: the worm's huge head comes down to look at the tiny thing running at it; Doris jumps and pecks it on the lip — a star of impact; the worm's eyes go wide, the head jerks back.
  //   Camera: side-on medium, low; small shake on the peck.
  (S, cam) => { const E = sqr(S, SQ2); E.hole(1); const W = worm31(S); const H = doris(S, [-14, 0, 12.6], 90, 1.15); const st_ = burst(S, 12, 0xffe680, 0.16);
    return (t, dur) => { E.update(t); const tp = dur * 0.45, u = clamp01((t - (tp - 0.3)) / 0.3), d = sm(t, tp + 0.02, tp + 0.4); outF(W, cN, t < tp ? 1 : lerp(1, 0.9, hn([[tp, 0], [tp + 0.25, 1]], t)), t); W.mouth(t < tp ? 0.5 : 0.9); W.scared(t < tp ? 0 : 1);
      const p = t < tp - 0.3 ? [lerp(-9.8, -8.6, t / (tp - 0.3)), 0, 12.6] : t < tp ? arc([-8.6, 0, 12.6], [-5.8, 4.2, 12.5], 1.2, u) : arc([-5.8, 4.2, 12.5], [-8.6, 0, 12.9], 1.5, d); setp(H, p[0], p[1], p[2], 90); H.update(t, t < tp - 0.3 ? 'run' : t < tp + 0.1 ? 'peck' : 'stare', 3); H.brow(-1); H.g.rotation.x = t > tp - 0.1 && t < tp + 0.06 ? 0.5 : 0;
      st_(t, tp, [-5.1, 4.4, 12.7], { spread: 2.2, up: 0.6, life: 0.45, grav: 0 }); C(cam, sm(t, 0, dur), [-7.6, 2.4, 27], [-7.1, 2.8, 25.2], [-5.7, 4.0, 12.4], [-5.7, 4.0, 12.4], 26); shake(cam, t, tp, 1); }; },
  // 38 "The worm screamed like a kettle."
  //   Blocking: the worm shoots bolt upright, eyes tiny, mouth a perfect O; a jet of white steam whistles out of it; the whole column quivers.
  //   Camera: low angle, tilting up with it; shake.
  (S, cam) => { const E = sqr(S, SQ2); E.hole(1); const W = worm31(S); const cv = upPath([[3, 14, 2], [3, 26, 2], [3.3, 33, 2.4]]); const stm = [...Array(12)].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 })); S.add(m); return m; }); const H = doris(S, [-6, 0, 8], 80, 1.15);
    return (t, dur) => { E.update(t); const f = lerp(0.55, 1, hn([[0, 0], [0.3, 1]], t)); outF(W, cv, f, t, 0.5); W.mouth(2.0); W.scared(1); const hp = W.head.position; stm.forEach((m, i) => { const u = (t * 1.8 + i / 12) % 1; m.visible = t > 0.25; m.position.set(hp.x + Math.sin(i * 2.1) * u * 2.5, hp.y + 2 + u * 13, hp.z + Math.cos(i * 1.7) * u * 2.5 + 1); m.scale.setScalar(0.7 + u * 2.4); m.material.opacity = 0.85 * (1 - u); });
      H.update(t, 'stare'); H.brow(-1); H.neck.rotation.x = -0.5; C(cam, sm(t, 0, dur * 0.5), [-6, 1.5, 20], [-6.6, 1.4, 21], [2, 9, 2.6], [2.6, 20, 2.4], 22); shake(cam, t, 0.25, 0.9, dur); }; },
  // 39 "Sixty feet of worm ran from one inch of beak."   (also the HOOK, so it runs on absolute time)
  //   Blocking: the worm flees in a huge C: its tail crosses the foreground right to left with Doris sprinting right behind it, beak snapping; the body curves away round the square and the terrified head races off across the background, looking back.
  //   Camera: low wide from the south side, drifting left with Doris.
  (S, cam) => { const E = sqr(S, SQ2); E.hole(1); const W = worm31(S); const H = doris(S, [0, 0, 0], 0, 1.5); const du = burst(S, 12, 0xd8ccb8, 0.2), du2 = burst(S, 12, 0xd8ccb8, 0.3); const L = chase.getLength(), wl = 26 * 2.1;
    return (t, dur) => { E.update(t); const s = 84 + t * 7.5; byDist(W, chase, s, t, 0.8); W.mouth(1.3 + Math.sin(t * 20) * 0.3); W.scared(1); W.head.rotateY(0.9); const sd = s - wl - 2.6 + Math.sin(t * 6) * 0.5; onCurve(H, W, chase, sd); H.update(t, 'run'); H.brow(-1); H.beak(Math.abs(Math.sin(t * 14))); const hp = H.root.position;
      du(t % 0.3, 0, [hp.x + 1, 0.3, hp.z], { spread: 1.2, up: 0.8, life: 0.3, grav: 1 }); const tp = W.segs[W.segs.length - 1].position; du2(t % 0.4, 0, [tp.x, 0.5, tp.z], { spread: 2.5, up: 1.2, life: 0.4, grav: 1 });
      C(cam, clamp01(t / 3), [hp.x + 3.2, 2.6, 28.5], [hp.x + 2.4, 2.8, 27.5], [hp.x - 1.2, 3.4, 4], [hp.x - 1.2, 3.4, 4], 22); }; },
  // 40 "Around the bakery. Through the laundry."
  //   Blocking: (a) from above: the worm tears round and round the bakery like a dog round a tree, Doris a white dot behind its tail. (b) it bursts through the washing line toward us wearing a sheet and a pair of bloomers.
  //   Camera: (a) high wide, (b) low, the head rushing past.
  (S, cam) => { const E = sqr(S, SQ2); E.hole(1); const W = worm31(S); const H = doris(S, [0, 0, 0], 0, 1.6); const ring = path31([...Array(40)].map((_, i) => { const a = -i / 39 * Math.PI * 2 * 1.5 + 0.6; return [-23 + Math.cos(a) * 13.5, 2, -26 + Math.sin(a) * 12.5]; })); const wash = path31([[-40, 2, -64], [-40, 2, -40], [-40, 2, -22], [-40, 2.4, -9], [-39, 2, 4], [-35, 2, 20], [-30, 2, 36]]);
    const sheet = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.12, 3.2), std({ color: 0xffffff })), bl = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.5, 0.12), std({ color: 0xe85a8a })); sheet.position.set(0, 2.15, 0.2); bl.position.set(0.8, 1.2, 1.9); bl.rotation.x = -0.5; W.head.add(sheet, bl); const fl = burst(S, 14, 0xffffff, 0.3), fl2 = burst(S, 10, 0x3a7ad8, 0.3);
    return (t, dur) => { const [k, lt, st] = seg3(t, dur, 0.5); E.update(t); W.scared(1); W.mouth(1.2); sheet.visible = bl.visible = k === 1;
      if (k === 0) { const s = 62 + st * 16; byDist(W, ring, s, t, 0.5); onCurve(H, W, ring, s - 26 * 2.1 - 3); H.update(t, 'run'); C(cam, lt, [-10, 27, 10], [-11, 25, 8], [-22.5, 3, -25], [-22.5, 3, -25], 22); }
      else { const s = 62 + st * 14; byDist(W, wash, s, t, 0.5); onCurve(H, W, wash, s - 26 * 2.1 - 3); H.update(t, 'run'); fl(st, 0.02, [-40, 6, -9], { spread: 6, up: 5, life: 0.9, grav: 7 }); fl2(st, 0.05, [-40, 6, -9], { spread: 5, up: 6, life: 1.0, grav: 7 }); C(cam, lt, [-32.5, 2.2, 15], [-32, 2.4, 16], [-39.6, 3.6, -6], [-39, 3.8, -2], 24); shake(cam, st, 0, 0.8); } }; },
  // 41 "It tied itself in a knot, trying to hide."
  //   Blocking: behind one skinny lamp post the worm has wound itself into a giant pretzel above the square, head poking out of the middle, eyes darting, trembling. Doris stands underneath, looking up, unimpressed.
  //   Camera: low wide, slow push; the lamp post dead centre "hiding" it.
  (S, cam) => { const E = sqr(S, SQ2); E.hole(1); const W = worm31(S); const H = doris(S, [12.2, 0, -8.5], 20, 1.3);
    return (t, dur) => { E.update(t); W.place(knot, 0.985 + Math.sin(t * 2) * 0.008, null, 0.12, t * 4); W.scared(1); W.mouth(0.3); W.head.rotateY(Math.sin(t * 6) * 0.3); H.update(t, 'stare'); H.brow(-0.8); H.neck.rotation.x = -0.6; H.legs[0].rotation.x = Math.max(0, Math.sin(t * 9)) * 0.5;
      C(cam, sm(t, 0, dur), [11, 2.2, 14], [11.6, 2.6, 11.5], [13.6, 9.6, -18], [13.6, 10, -18], 22); }; },
  // 42 "Doris pecked the knot loose, and chased it some more."
  //   Blocking: (a) Doris flaps up and pecks the lowest loop — a star, and the knot springs apart. (b) the worm is off again down the square with Doris clamped to the tip of its tail, streaming behind like a flag.
  //   Camera: (a) low wide with a shake, (b) tracking the tail close.
  (S, cam) => { const E = sqr(S, SQ2); E.hole(1); const W = worm31(S); const H = doris(S, [12.2, 0, -8.5], 20, 1.3); const st_ = burst(S, 14, 0xffe680, 0.3); const run = path31([[70, 2, -16], [40, 2, -15], [14, 2, -14], [0, 2, -6], [-14, 2, 4], [-30, 2, 8], [-50, 2, 6], [-90, 2, 4]]);
    return (t, dur) => { const [k, lt, st] = seg3(t, dur, 0.45); E.update(t); W.scared(1);
      if (k === 0) { const tp = 0.42, u = clamp01((st - 0.1) / (tp - 0.1)); if (st < tp + 0.06) { W.place(knot, 0.985, null, 0.12, t * 4); const p = arc([12.2, 0, -8.5], [12.6, 5.2, -15.5], 2, u); setp(H, p[0], p[1], p[2], 0); H.root.rotation.y = Math.PI; H.update(t, 'run'); } else { byDist(W, run, 70 + (st - tp) * 30, t, 1.5); setp(H, 12.6, Math.max(0, 5.2 - (st - tp) * (st - tp) * 30), -15.5 + (st - tp) * 4, 0); H.update(t, 'idle'); }
        W.mouth(st < tp ? 0.3 : 1.6); st_(st, tp, [12.8, 6, -15], { spread: 5, up: 1, life: 0.5, grav: 0 }); C(cam, lt, [11.6, 2.6, 11.5], [11.2, 2.8, 12.5], [13.4, 8.4, -18], [13.4, 7.6, -18], 22); shake(cam, st, tp, 1.4); }
      else { const s = 100 + st * 16; byDist(W, run, s, t, 0.9); W.mouth(1.4); const tp = W.segs[W.segs.length - 1].position, tq = W.segs[W.segs.length - 3].position; const a = Math.atan2(tq.x - tp.x, tq.z - tp.z); H.root.position.set(tp.x - Math.sin(a) * 1.3, tp.y + 0.2 + Math.sin(t * 16) * 0.3, tp.z - Math.cos(a) * 1.3); H.root.rotation.y = a; H.update(t, 'run'); H.g.rotation.x = -0.9 + Math.sin(t * 16) * 0.25; H.brow(-1);
        C(cam, lt, [tp.x + 1.5, 2.6, tp.z + 11], [tp.x + 1.5, 2.6, tp.z + 11], [tp.x + 0.6, 2.4, tp.z], [tp.x + 0.6, 2.4, tp.z], 26); } }; },
  // 43 "It dove back down its hole, and pulled the cobbles shut."
  //   Blocking: the worm arcs up and dives head first down its own hole, sixty feet of it pouring in after; Doris skids to a stop at the edge; the cobbles rise back into place with a clunk.
  //   Camera: high 3/4 on the hole, push; shake on the lid.
  (S, cam) => { const E = sqr(S, SQ2); E.hole(1); const W = worm31(S); const H = doris(S, [0, 0, 0], 0, 1.3); const dive = path31([[100, 2, 10], [60, 2, 9], [30, 2, 7], [17, 2, 5], [10, 3.5, 3.6], [6.4, 8, 2.8], [3.6, 9, 2.1], [3, 2, 2], [3, -30, 2], [3, -90, 2]]); const Ld = dive.getLength(); const du = burst(S, 14, 0xd8ccb8, 0.3);
    return (t, dur) => { E.update(t); const td = dur * 0.62; const s = lerp(Ld - 128, Ld - 2, clamp01(t / td)); byDist(W, dive, s, t, 0.4); W.scared(1); W.mouth(0.8); const hs = Math.min(s - 26 * 2.1 - 3, Ld - 105); onCurve(H, W, dive, hs); H.update(t, s - 26 * 2.1 - 3 < Ld - 105 ? 'run' : 'stare'); H.brow(-1);
      const lk = hn([[td + 0.1, 0], [td + 0.4, 1]], t); E.lid(lk); du(t, td + 0.32, [HOLE[0], 0.4, HOLE[1]], { spread: 5, up: 1, life: 0.7, grav: 0 }); C(cam, sm(t, 0, dur), [-7, 10, 19], [-5, 8, 16], [4, 2.5, 2], [3.6, 1, 2], 24); shake(cam, t, td + 0.32, 1); }; },
  // 44 "Doris sat on the hole, like an egg. Just in case."
  //   Blocking: Doris struts onto the patch of cobbles, turns round twice like a hen on a nest, sits, fluffs. Behind, out of focus: Maggie and two dragons peering over a crate, stunned.
  //   Camera: ground-level close, slow push.
  (S, cam) => { const E = sqr(S, SQ2); E.hole(1); E.lid(1); const H = doris(S, [6.5, 0, 4], -60, 1.3); const M = maggie(S, 'stunned', [-2.6, 0, -5.5], 20); const d1 = drg(S, 1, [8.6, 0, -6], -20, 0.85), d2 = drg(S, 2, [-8.4, 0, -4], 25, 0.8);
    return (t, dur) => { E.update(t); const ta = dur * 0.3, ts = dur * 0.55; const u = sm(t, 0, ta); setp(H, lerp(6.4, HOLE[0], u), u * 0.26, lerp(3.6, HOLE[1], u), t < ta ? -62 : lerp(-62, 380, sm(t, ta, ts))); H.update(t, t < ta ? 'strut' : t < ts ? 'idle' : 'sit'); H.puff(t > ts ? Math.max(0, Math.sin((t - ts) * 9)) * Math.exp(-(t - ts) * 2.5) * 1.5 : 0); H.brow(-0.4);
      M.pose(ps(idle(t), { nod: 6 })); d1.update(t, 'idle'); d2.update(t + 1, 'idle'); d1.pupil(0.6); d2.pupil(0.6); d1.jaw(0.5); C(cam, sm(t, 0, dur), [4.8, 1.3, 13], [4.2, 1.25, 11.4], [3, 1.3, 2], [3, 1.3, 2], 34); }; },
  // 45 "Maggie," said the mayor. "Where does one get a chicken?"
  //   Blocking: (a) the mayor, dusty and hatless, wrings his hands and asks, very politely; Crusher peers over his shoulder, nodding along. (b) Maggie, pie crumbs and all, folds her arms and grins.
  //   Camera: (a) medium, slight high angle (he's small now); (b) 3/4 close-up, low (she isn't).
  (S, cam) => { const E = sqr(S, SQ2); E.hole(1); E.lid(1); const Bk = brock(S, 'nervous', [-1.2, 0, 8], 8); const Cr = crusher(S, [3.0, 0, 3.4], -22, 1.7); const M = maggie(S, 'smug', [-14, 0, 14], 32); const H = doris(S, [HOLE[0], 0.26, HOLE[1]], 20, 1.3);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.62]); E.update(t); H.update(t, 'sit'); Cr.update(t, 'idle'); Cr.neck.rotation.x = 0.15 + Math.max(0, Math.sin(t * 5)) * 0.2; Cr.pupil(0.8);
      Bk.setFace(t > dur * 0.3 ? 'puppyeyes' : 'nervous'); Bk.pose(ps(idle(t), { rFwd: 74, lFwd: 74, rUp: -26, lUp: -26, lean: 8, nod: 4 }, { rFwd: Math.sin(t * 6) * 5 }, k === 0 ? talk(t) : {}));
      M.setFace('smug'); M.pose(ps(idle(t), hit([[dur * 0.62, {}], [dur * 0.62 + 0.3, { rFwd: 58, lFwd: 58, rUp: -34, lUp: -34, tilt: 6 }]], t)));
      if (k === 0) C(cam, lt, [0.6, 5.2, 19.5], [0.2, 5.3, 18], [0, 4.4, 7.4], [0, 4.4, 7.4], 28); else faceCam(cam, lt, hd(M), 32, { dist: 7.6, lens: 34, up: -0.5 }); }; },
  // 46 "By Friday, dragons were lining up at my fence."
  //   Blocking: Maggie's yard: a queue of dragons along the outside of the picket fence, big purple Crusher first; each one fidgets, one peeks round the one in front. Maggie at the gate waves the first one in; Doris on the gatepost inspects them.
  //   Camera: wide down the line from the gate end, slow push.
  (S, cam) => { const Y = yard(S, 'day'); const M = maggie(S, 'cheerful', [-0.6, 0, 7.4], 62); const H = doris(S, [2.4, 3.55, 5.5], 80, 1.2); const Cr = crusher(S, [7.2, 0, 9.4], -90, 1.5); const q = [...Array(7)].map((_, i) => drg(S, i, [13 + i * 4.3, 0, 9.4 + (i % 2) * 0.8], -90, 0.8 + (i % 3) * 0.08));
    return (t, dur) => { Y.update(t); H.update(t, 'stare'); H.brow(-0.5); H.head.rotation.y = Math.sin(t * 1.2) * 0.3; Cr.update(t, 'idle'); Cr.neck.rotation.x = 0.2; q.forEach((d, i) => { d.update(t + i * 0.7, 'idle'); d.head.rotation.y = i % 2 ? Math.sin(t * 1.5 + i) * 0.7 : 0; d.bodyG.position.y += Math.abs(Math.sin(t * 3 + i * 2)) * 0.1 * (i % 3 === 0 ? 1 : 0); });
      M.pose(ps(idle(t), hit([[0.2, {}], [0.5, { rUp: 120, tilt: -5 }]], t), { rFwd: Math.sin(t * 7) * 20 })); C(cam, sm(t, 0, dur), [-8.5, 4.4, 17.5], [-7.4, 4.8, 16], [8, 2.8, 8.6], [8, 2.8, 8.6], 22); }; },
  // 47 "For pecking lessons."
  //   Blocking: profile: Doris on a hay bale (left) pecks, sharp and exact; three dragons facing her copy a beat later, heads thumping the grass — the last one overdoes it and tips onto his face.
  //   Camera: wide profile, locked low.
  (S, cam) => { const Y = yard(S, 'day'); const bale = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.5, 1.8), std({ color: 0xd8b04a })); bale.position.set(-4.0, 0.75, 13); bale.castShadow = true; S.add(bale); const H = doris(S, [-4.0, 1.5, 13], 90, 1.3); const ds = [0, 1, 2].map(i => drg(S, [1, 2, 4][i], [-0.2 + i * 3.0, 0, 13 + [0.4, -0.9, 0.6][i]], -90, [0.9, 0.8, 0.95][i]));
    return (t, dur) => { Y.update(t); H.update(t, 'peck', 0.7); H.brow(-0.3); ds.forEach((d, i) => { d.update(t - 0.25 - i * 0.08, 'peck', 1); if (i === 2) { const f = sm(t, dur * 0.55, dur * 0.7); d.root.rotation.z = 0; d.bodyG.rotation.x = f * 0.9; d.neck.rotation.x = f * 0.9; d.legs[2].rotation.x = d.legs[3].rotation.x = -f * 0.8; } });
      C(cam, sm(t, 0, dur), [1.2, 2.2, 31.5], [1.0, 2.2, 30.4], [0.9, 2.3, 13], [0.9, 2.3, 13], 22); }; },
  // 48 "Still. Why did my egg hatch a chicken?"
  //   Blocking: dusk. Maggie sits on a hay bale turning half an eggshell over in her hands, puzzled. Behind her, unnoticed, Doris tiptoes along the fence and out of the gate.
  //   Camera: slow push in on Maggie; Doris crosses the background.
  (S, cam) => { const Y = yard(S, 'dusk'); const bale = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.6, 2), std({ color: 0xd8b04a })); bale.position.set(-4, 0.8, 9.4); bale.castShadow = true; S.add(bale); const M = maggie(S, 'thinking', [-4, 0, 10.2], 6); sitOn(M, 1.6); const H = doris(S, [6, 0, 2.8], -90, 1.2);
    const sh = new THREE.Mesh(new THREE.SphereGeometry(0.55, 14, 10, 0, 6.283, Math.PI * 0.5, Math.PI * 0.5), egg31(0.5).material.clone()); sh.material.side = THREE.DoubleSide; S.add(sh);
    return (t, dur) => { Y.update(t); Y.keyAt(-2, 4.5, 15, 0, 0xffd0a0, 1.2); M.setFace(t > dur * 0.5 ? 'confused' : 'thinking'); M.pose(ps(idle(t), SIT, { rFwd: 62, lFwd: 62, rUp: -18, lUp: -18, nod: 16, tilt: t > dur * 0.5 ? 9 : 0 })); const m = mid(M); sh.position.set(m[0], m[1] + 0.35, m[2] + 0.1); sh.rotation.set(0.3, t * 1.2, 0.2);
      setp(H, lerp(7, -3, t / dur), 0, 2.6, -90); H.update(t * 0.7, 'strut'); H.head.rotation.y = Math.sin(t * 3) > 0.6 ? -1.2 : 0; C(cam, sm(t, 0, dur), [-2.4, 4.6, 21], [-3.0, 4.4, 18.4], [-3.9, 3.0, 10], [-3.9, 3.1, 10], 32); }; },
  // 49 "So that night, I followed Doris."
  //   Blocking: the square at night, flame bowls lit, the egg tower glowing. Doris struts across the cobbles toward it; Maggie tiptoes after her, freezing behind a lamp post when Doris looks back.
  //   Camera: side track at walking pace, low.
  (S, cam) => { const E = sqr(S, { time: 'night', sign: false, fountain: false, statue: false }); E.hole(1); E.lid(1); const H = doris(S, [14, 0, -6], 90, 1.3); const M = maggie(S, 'suspicious', [6, 0, -7], 90);
    return (t, dur) => { E.update(t); const tl = dur * 0.55, lookB = t > tl && t < tl + 0.6; const hx = lerp(10.5, 16.5, lookB ? tl / dur : t < tl ? t / dur : (t - 0.6) / dur); setp(H, hx, 0, -6.5, 90); H.update(t, lookB ? 'stare' : 'strut'); H.head.rotation.y = lookB ? -2.6 : 0;
      const mx = lerp(5, 10.5, sm(t, 0, tl + 0.1)); place(M, mx, 0, -7.6, lookB ? 20 : 90); M.setFace(lookB ? 'nervous' : 'suspicious'); M.pose(lookB ? ps({ rUp: 6, lUp: 6, nod: -8 }) : ps(walk(t, 0.8, 22), { lean: 12, rFwd: 30, lFwd: 30, bob: -0.12 })); E.keyAt(mx + 2, 4.5, -2, 0, 0xffe2c0, 0.9); E.keyAt(hx + 1, 2.5, -2.5, 1, 0xffe2c0, 0.6);
      C(cam, t / dur, [mx + 3.2, 2.4, 10], [mx + 3.8, 2.4, 10], [mx + 3.0, 3.0, -7], [mx + 3.6, 3.0, -7], 22); }; },
  // 50 "She snuck into the hatchery, and sat on an egg."
  //   Blocking: inside the egg tower, moonlight down the middle, shelves of eggs in nests. Doris hops up onto the nearest nest, shuffles, and settles on the egg. Maggie's head in the foreground right, watching from the door.
  //   Camera: over Maggie's shoulder, push toward the nest.
  (S, cam) => { const E = hatchery31(S, { time: 'night' }); const H = doris(S, [1, 0, -7], 180, 1.1); const M = maggie(S, 'suspicious', [5.6, 0, -0.5], 200); const L = new THREE.PointLight(0xffe2c0, 30, 16, 1.5); L.position.set(0.5, 5, -7.5); S.add(L);
    return (t, dur) => { E.update(t); const [nx, ny, nz] = nestPos(0, 6); const tj = dur * 0.22, u = clamp01((t - tj) / 0.4); const p = t < tj ? [lerp(2.4, 1, t / tj), 0, lerp(-5.5, -8, t / tj)] : arc([1, 0, -8], [nx, ny + 0.72, nz], 1.6, u); setp(H, p[0], p[1], p[2], 180); if (u >= 1) H.root.rotation.y = lerp(Math.PI, 0, sm(t, tj + 0.4, tj + 0.9)); H.update(t, t < tj ? 'strut' : u < 1 ? 'run' : 'sit'); H.puff(u >= 1 ? Math.max(0, Math.sin((t - tj - 0.9) * 9)) * Math.exp(-(t - tj - 0.9) * 3) * 1.5 * (t > tj + 0.9 ? 1 : 0) : 0);
      M.pose(ps(idle(t), { lean: 8 }, look(lookAt(M, [nx, ny + 1, nz]), 0.8))); C(cam, sm(t, 0, dur), [1.6, 5.8, 8.5], [1.2, 5.4, 5], [0.6, 3.3, -11], [0.3, 3.4, -11.6], 28); }; },
  // 51 "Then the next one. Then the next."
  //   Blocking: three jump cuts: Doris plops onto a different nest each time — left shelf, right shelf, second tier — fluffs, settles, eyes half shut.
  //   Camera: a new angle and lens on each cut.
  (S, cam) => { const E = hatchery31(S, { time: 'night' }); const H = doris(S, [0, 0, 0], 0, 1.1); const L = new THREE.PointLight(0xffe2c0, 26, 16, 1.5); S.add(L); const spots = [[0, 3], [0, 9], [1, 7]];
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.36, 0.7]); E.update(t); const st = t - [0, 0.36, 0.7][k] * dur; const [x, y, z] = onNest(H, ...spots[k], Math.max(0, 0.9 - st * 6) + Math.max(0, Math.sin(st * 14)) * Math.exp(-st * 5) * 0.3); H.update(t, 'sit'); H.brow(0.3); H.puff(Math.max(0, Math.sin(st * 10)) * Math.exp(-st * 3)); L.position.set(x * 0.6, y + 2.5, z * 0.6);
      const sgn = k === 1 ? -1 : 1, d = [7.5, 8.5, 6.5][k]; C(cam, lt, [x * 0.3 + sgn * 1.4, y + 1.6, z * 0.3 + 1.2], [x * 0.36 + sgn * 1.0, y + 1.5, z * 0.36 + 0.6], [x, y + 1.2, z], [x, y + 1.2, z], [30, 26, 34][k]); }; },
  // 52 "An egg becomes whatever keeps it warm."
  //   Blocking: (a) close on Doris on her nest; a warm glow breathes out from under her and the egg beneath lights from inside. (b) Maggie in the moon shaft: the penny drops (gasp → awe).
  //   Camera: (a) slow push, (b) 3/4 close-up push.
  (S, cam) => { const E = hatchery31(S, { time: 'night' }); const H = doris(S, [0, 0, 0], 0, 1.1); const M = maggie(S, 'gasp', [1.6, 0, -3.4], 172); const L = new THREE.PointLight(0xffb060, 0, 9, 1.4); S.add(L); const K = new THREE.PointLight(0xdfe8ff, 22, 14, 1.5); S.add(K); const [x, y, z] = nestPos(0, 6); const gl = new THREE.Mesh(new THREE.SphereGeometry(0.75, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffc060, transparent: true, opacity: 0.5 })); gl.position.set(x, y + 0.9, z); gl.scale.set(1.3, 0.6, 1.3); S.add(gl);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.55]); E.update(t); onNest(H, 0, 6, 0.1); H.update(t, 'sit'); H.brow(0.4); const g = 0.6 + Math.sin(t * 2.4) * 0.4; L.position.set(x, y + 1.0, z + 1.2); L.intensity = 7 * g * sm(t, 0, 0.6); gl.material.opacity = 0.12 + g * 0.22; K.position.set(1.2, 6, -6.4); K.intensity = k ? 22 : 0;
      M.setFace(lt > 0.45 && k ? 'awe' : 'gasp'); M.pose(ps(idle(t), { rFwd: 20, rUp: -8 }, look(lookAt(M, [x, y + 1, z]), 0.5)));
      if (k === 0) C(cam, lt, [1.4, 4.3, -5.6], [1.0, 4.1, -7], [x, y + 1.25, z], [x, y + 1.25, z], 34); else faceCam(cam, lt, hd(M), 172, { dist: 6.8, lens: 36, side: -1.2 }); }; },
  // 53 "Some old hen must have sat on mine."
  //   Blocking: flashback grade: years ago, by day — Maggie's egg alone on the golden pedestal, and a scruffy old brown hen fast asleep on top of it, snoring.
  //   Camera: slow push, warm and hazy.
  (S, cam) => { const E = hatchery31(S, { time: 'day' }); S.userData.look = 'flash'; E.braziers.forEach(b => { b.visible = false; }); const e = egg31(0.8); e.position.set(0, HATCH31.top + 0.75, -2); S.add(e); const H = hen31(S, { s: 1.35, name: 'oldhen', col: 0xb8783a }); H.root.position.set(0, HATCH31.top + 1.0, -2); H.root.rotation.y = 0.3; const z = snoreZ(S);
    return (t, dur) => { E.update(t); H.update(t * 0.6, 'sit'); H.neck.rotation.x = 0.55 + Math.sin(t * 1.8) * 0.06; H.head.rotation.y = 0.3; H.brow(0.5); H.pupil(0.01); z.update(t, [1.0, HATCH31.top + 2.9, -1.6], 1.3); C(cam, sm(t, 0, dur), [3.2, 4.6, 8], [2.2, 4.4, 5.6], [0, 4.1, -2], [0, 4.1, -2], 30); }; },
  // 54 "And Doris had been busy all winter."
  //   Blocking: wide: snow sifts down the moon shaft; Doris hops along the shelf from nest to nest to nest; Maggie in the foreground turns slowly to us, deadpan.
  //   Camera: wide, slow push.
  (S, cam) => { const E = hatchery31(S, { time: 'night' }); const H = doris(S, [0, 0, 0], 0, 1.1); const M = maggie(S, 'stunned', [-3.6, 0, -1.6], 160); const sn = [...Array(40)].map((_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.06, 5, 4), new THREE.MeshBasicMaterial({ color: 0xffffff })); S.add(m); return m; }); const K = new THREE.PointLight(0xdfe8ff, 26, 16, 1.5); K.position.set(-2, 5.5, 5); S.add(K); const L = new THREE.PointLight(0xffe2c0, 24, 14, 1.5); S.add(L);
    return (t, dur) => { E.update(t); const f = 4.6 + t / dur * 3, i = Math.floor(f), u = f - i; const a = nestPos(0, i), b = nestPos(0, Math.min(12, i + 1)); const hop = u > 0.55 ? (u - 0.55) / 0.45 : 0; const p = arc([a[0], a[1] + 0.72, a[2]], [b[0], b[1] + 0.72, b[2]], 1.0, hop); H.root.position.set(...p); H.root.rotation.y = Math.atan2(-p[0], -p[2]); H.update(t, hop > 0 ? 'run' : 'sit'); L.position.set(p[0] * 0.7, p[1] + 2, p[2] * 0.7);
      sn.forEach((m, j) => { const v = (t * 0.22 + j / 40) % 1; m.position.set(Math.sin(j * 2.4) * 2.2 + Math.sin(t + j) * 0.3, 17 - v * 17, -1 + Math.cos(j * 1.7) * 2.2); }); const tt = dur * 0.55; M.root.rotation.y = lerp(160, 22, sm(t, tt, tt + 0.4)) * D; M.setFace(t > tt + 0.2 ? 'flat' : 'stunned'); M.pose(ps(idle(t), { rUp: 4, lUp: 4 }));
      C(cam, sm(t, 0, dur), [0.6, 7.6, 8], [0.2, 7.2, 6.5], [-0.4, 3.2, -10], [-0.4, 3.2, -10], 20); }; },
  // 55 "Next egg day, four hundred eggs cracked at once."
  //   Blocking: (a) daylight, EGG DAY banner: track along the shelves, every egg rattling in its nest. (b) wide: they all burst at once — shell everywhere.
  //   Camera: (a) lateral track along the shelf, (b) wide with a shake.
  (S, cam) => { const E = hatchery31(S, { time: 'day', chickens: true }); const sh = [0, 1, 2, 3].map(i => burst(S, 22, 0xf2e6cc, 0.16));
    return (t, dur) => { const [k, lt, st] = seg3(t, dur, 0.55); E.update(t); if (k === 0) { E.hatch(0); E.shake(t, 1 + lt * 2.5); C(cam, lt, [-4.5, 4.6, 0], [4.5, 4.6, 0], [-5, 4.2, -11], [5, 4.2, -11], 26); }
      else { E.hatch(1); sh.forEach((b, i) => b(st, 0, [[-8, 4, -8], [8, 4, -8], [0, 8, -11], [0, 4, -11]][i], { spread: 6, up: 3, life: 0.9, grav: 7 })); C(cam, lt, [0, 5.6, 10.5], [0, 5.4, 9.5], [0, 5.6, -8], [0, 5.6, -8], 20); shake(cam, st, 0, 1.4); } }; },
  // 56 "Four hundred chickens."
  //   Blocking: reverse: the mayor (a chick lands on his bald head), Maggie beside him beaming with Doris in her arms, Crusher behind — all staring; chickens line the shelves either side. Nobody moves. One cluck.
  //   Camera: flat medium from the shelf side, slow push.
  (S, cam) => { const E = hatchery31(S, { time: 'day', chickens: true }); E.hatch(1); E.banner.visible = false; const Bk = brock(S, 'stunned', [-2.25, 0, 3.6], 174); const M = maggie(S, 'cheese', [2.25, 0, 3.6], 186); const Cr = crusher(S, [0.2, 0, 9.4], 180, 1.7); const H = doris(S, [0, 0, 0], 180, 1.0); const ck = chick31(S, 0xfbf7ee, 0.8);
    return (t, dur) => { E.update(t); Cr.update(t, 'idle'); Cr.jaw(0.8); Cr.pupil(0.6); Bk.pose(ps(idle(t, 0.5), { rUp: 6, lUp: 6 })); M.pose(ps(idle(t), { rFwd: 64, lFwd: 64, rUp: -24, lUp: -24 })); const m = mid(M); setp(H, m[0], m[1] - 0.7, m[2] + 0.25, 180); H.update(t, 'sit'); H.brow(0.2);
      const h = hd(Bk); const dy = Math.max(0, 3 - t * 8); ck.position.set(h[0], h[1] + 0.52 + dy, h[2]); ck.rotation.y = Math.PI; ck.userData.update(t, 1); Bk.setFace(dy <= 0 && t > 0.6 ? 'blank' : 'stunned'); C(cam, sm(t, 0, dur), [0.3, 6.9, -5.4], [0.2, 6.7, -4.8], [0, 4.9, 3.6], [0, 4.9, 3.6], 19); }; },
  // 57 "The mayor fainted. His dragon caught him."
  //   Blocking: the mayor goes stiff as a plank and tips over backwards; Crusher shoves his head under him just in time and looks rather pleased with himself. The chick stays on.
  //   Camera: side 3/4, small drift.
  (S, cam) => { const E = hatchery31(S, { time: 'day', chickens: true }); E.hatch(1); const Bk = brock(S, 'ko', [0, 0, 2], 90); const Cr = crusher(S, [-8.0, 0, 2], 90, 1.7); const ck = chick31(S, 0xfbf7ee, 0.8);
    return (t, dur) => { E.update(t); const tf = dur * 0.2, k = hn([[tf, 0], [tf + 0.55, 1]], t), pitch = -52 * k; lie(Bk, 0, 0, 2, 90, pitch); Bk.setFace(t < tf ? 'stunned' : 'ko'); Bk.pose(ps({ rUp: 4, lUp: 4 })); Cr.update(t, 'idle'); Cr.neck.rotation.x = 0.75 * sm(t, tf, tf + 0.4); Cr.head.rotation.x = -0.5 * sm(t, tf, tf + 0.4); Cr.pupil(1); Cr.head.rotation.y = sm(t, tf + 0.8, tf + 1.1) * 0.9;
      Bk.root.updateMatrixWorld(true); const h = Bk.headMesh.localToWorld(new THREE.Vector3(0, 0.62, 0)); ck.position.copy(h); ck.rotation.set(0, 0, 0); ck.userData.update(t, 1); C(cam, sm(t, 0, dur), [-4.6, 3.6, 12.4], [-4.2, 3.4, 11.6], [-4.4, 2.9, 2], [-4.2, 2.7, 2], 20); }; },
  // 58 "Doris missed one egg. The mayor's dragon had kept it warm."
  //   Blocking: on the hatchery floor Crusher lies curled round one lilac-speckled egg, tail tucked in; he glances left and right, then down at it, and nudges it closer.
  //   Camera: low push-in on the egg between his paws.
  (S, cam) => { const E = hatchery31(S, { time: 'day', chickens: true }); E.hatch(1); const Cr = crusher(S, [6.0, 0, -1.0], -24, 1.7); const e = egg31(0.62, 0xe6d8f0, 0x7a5ab0); S.add(e); const L = new THREE.PointLight(0xffc080, 18, 8, 1.5); S.add(L);
    return (t, dur) => { E.update(t); Cr.update(t, 'idle'); Cr.bodyG.position.y -= 0.5; Cr.legs.forEach((l, i) => { l.rotation.x = i < 2 ? 1.2 : -1.2; l.position.y = 0.75 - 0.3; }); const tl = dur * 0.55; Cr.head.rotation.y = t < tl ? Math.sin(t * 3.4) * 0.8 : 0; Cr.neck.rotation.x = t < tl ? 0.2 : 0.2 + sm(t, tl, tl + 0.4) * 0.75; Cr.pupil(t < tl ? 0.6 : 1);
      const ex = 4.6 + sm(t, tl + 0.3, tl + 0.7) * 0.25, ez = 2.0 - sm(t, tl + 0.3, tl + 0.7) * 0.3; e.position.set(ex, 0.66, ez); e.rotation.z = Math.sin(t * 2) * 0.05; L.position.set(ex, 1.6, ez + 1); L.intensity = 5 + Math.sin(t * 2.6) * 2; C(cam, sm(t, 0, dur), [2.8, 2.6, 11.4], [3.4, 2.1, 9], [5.0, 2.0, 1.0], [4.8, 1.5, 1.4], 28); }; },
  // 59 "It hatched a dragon. Doris adopted him anyway."
  //   Blocking: Maggie's yard: Doris struts left to right with her brood in a line behind her — chick, chick, and one tiny purple dragon trying to walk like a chicken. Maggie leans on the fence behind, smiling.
  //   Camera: low lateral track with the line.
  (S, cam) => { const Y = yard(S, 'day'); const H = doris(S, [0, 0, 11], 90, 1.3); const cs = [0, 1].map(() => chick31(S, 0xfff0a0, 0.5)); const bd = dragon31(S, { s: 0.42, col: 0x9a5ad8, belly: 0xf2d8f4, name: 'baby', horn: 0xf2c430 }); const M = maggie(S, 'softsmile', [-1.5, 0, 3.6], 10);
    return (t, dur) => { Y.update(t); const x = lerp(-5, 2.5, t / dur); setp(H, x, 0, 11, 90); H.update(t, 'strut'); cs.forEach((c, i) => { c.position.set(x - 2.0 - i * 1.5, Math.abs(Math.sin(t * 9 + i * 2)) * 0.18, 11 + Math.sin(t * 3 + i) * 0.15); c.rotation.y = Math.PI / 2; c.userData.update(t, i); });
      setp(bd, x - 5.3, 0, 11.1, 90); bd.update(t, 'walk'); bd.neck.rotation.x = Math.max(0, Math.sin(t * 9)) * 0.5; bd.wings.forEach((w, j) => { w.rotation.z = (j ? 1 : -1) * (0.3 + Math.abs(Math.sin(t * 9)) * 0.5); });
      M.pose(ps(idle(t), { rFwd: 70, lFwd: 70, rUp: -18, lUp: -18, lean: 9 }, look(lookAt(M, [x - 3, 1, 11]), 0.7))); M.root.position.z = 3.6; C(cam, t / dur, [x - 1.6, 1.5, 22], [x - 2.2, 1.5, 22], [x - 2.4, 1.6, 11], [x - 3.0, 1.6, 11], 26); }; },
  // 60 "He clucks."
  //   Blocking: close on the baby dragon: he stops, looks at us, opens his mouth — "Bawk." — and goes back to pecking the grass. Doris behind him, out of focus, nods.
  //   Camera: ground-level close-up, tiny push.
  (S, cam) => { const Y = yard(S, 'day'); const bd = dragon31(S, { s: 0.55, col: 0x9a5ad8, belly: 0xf2d8f4, name: 'baby', horn: 0xf2c430 }); setp(bd, 0, 0, 13, 14); const H = doris(S, [2.6, 0, 9.5], -20, 1.3);
    return (t, dur) => { Y.update(t); const tb = 0.25, te = Math.min(dur - 1.9, 1.3); const pk = t > te; bd.update(t, pk ? 'peck' : 'idle', 1); bd.jaw(t > tb && t < te ? 0.5 + Math.sin(t * 16) * 0.4 : 0); if (!pk) { bd.neck.rotation.x = -0.15; bd.head.rotation.y = -0.2; } H.update(t, 'idle'); H.brow(0.2); H.neck.rotation.x = Math.max(0, Math.sin((t - te) * 5)) * 0.4 * (pk ? 1 : 0);
      C(cam, sm(t, 0, dur), [1.3, 1.1, 18.4], [1.0, 1.05, 17.4], [0.1, 1.15, 13], [0.1, 1.15, 13], 40); }; },
];
