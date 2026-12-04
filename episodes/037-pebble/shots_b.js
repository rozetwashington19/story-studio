// Episode 037 (Somebody Is Fixing My Trash) — lines 32–62: the throw, the orbit, the couch, the far side, Hugo, forty steps, the kitchen, the pie that came back.
import * as THREE from 'three';
import { POSES, SIT, idle, walk, run, D, camPath as C, seg, hit, track, talk, lookAt, anticipate, pinky, std, sitOn, outfit, PEB37, trashCan37, pie37, clock37, tag37, trombone37, couch37, tub37 } from '../../engine/kit.js';
import { gwen, hugo, moe, peel, town, stand, SLING, ps, ramp, sm, lerp, headOf, place, faceCam, hd, allow, hold, hn, lin, sml, shake, arc, look, face, V, hop, mid, clamp01 } from './common.js';
import { G, DN, CEN, space, spaceLight, setp, DSTEP, fly, bounce, canRig, INCAN, sparkle } from './shots_a.js';

const FAR = (S, cam) => G(S, cam, { at: 'far' });
const two = (cam, p, cx, y, z, { dist = 19, lens = 23, push = 1, dx = 0.7, up = 0.5 } = {}) => C(cam, p, [cx + dx, y + up, z + dist], [cx, y + up * 0.7, z + dist - push], [cx, y, z], [cx, y, z], lens);
const TUB = [-2.4, -2.6];
const TY = 50, TAX = [Math.sin(TY * D), Math.cos(TY * D)];
const tubSet = (S) => { const tub = tub37(S); setp(tub, [TUB[0], 0, TUB[1]]); tub.rotation.y = TY * D; return tub; };
// Hugo in the bathtub: k = 0 sitting, 1 standing
const inTub = (H, k = 0) => { const o = -0.7 + k * 0.5; H.root.position.set(TUB[0] + TAX[0] * o, lerp(-0.2, 0.62, k), TUB[1] + TAX[1] * o); H.root.rotation.y = TY * D; return { rLeg: 90 * (1 - k), lLeg: 90 * (1 - k) }; };
const FLY = (t) => ({ rUp: 166, rFwd: 8, lUp: 70 + Math.sin(t * 13) * 22, bodyTilt: Math.sin(t * 7) * 4 });
const lidOf = (S) => { const c = trashCan37(S); S.add(c.lid); c.g.visible = false; return c.lid; };
const pieHat = (S, A) => { const p = pie37(S, { burnt: true }); return { p, set(t) { const h = headOf(A); p.g.position.set(h.x, h.y + 0.5, h.z - 0.25); p.g.rotation.set(-0.5, 0, 0.1); p.smoke(0.8, t); } }; };
const mugOf = (S, col = 0xf2ead8) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.26, 0.6, 12), std({ color: col, roughness: 0.4 })); m.castShadow = true; S.add(m); return m; };
const streaks = (S, n = 10) => { const ms = [...Array(n)].map((_, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 5), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.4 })); S.add(m); return m; }); return (t, c, sp = 60) => ms.forEach((m, i) => { const u = ((t * sp / 40 + i / n) % 1); m.position.set(c[0] + Math.sin(i * 2.4) * 6, c[1] + Math.cos(i * 1.7) * 5, c[2] + 18 - u * 40); }); };

export const SHOTS_B = [
  // 32 — "He spun me around three times, and let go."
  //   Blocking: the plaza. Big Moe grips the can's handles and spins like a hammer thrower — one, two, three turns, faster each time, the can swinging out flat with Gwen's lid-helmet toward us — and lets go: the can
  //   shrinks into the sky over the diner. Moe staggers, dizzy. Camera: wide, a little high, tilts up after the release, lens 21; shake on the release.
  (S, cam) => { const E = G(S, cam); const M = moe(S, 'determined', [0, 0, 1.2], 0); const R = canRig(S, 'determined'); allow(S, ['gwen', 'moe']); E.key(0, 5, 10, 1.2);
    return (t, d) => { E.update(t); const tr = d * 0.7, u = clamp01(t / tr), ang = 6.2832 * 3 * u * u + 0.6; const dx = Math.sin(ang), dz = Math.cos(ang);
      if (t < tr) { M.root.rotation.y = ang; setp(R.rig, [dx * 3.5, 0.5 + u * 1.2, 1.2 + dz * 3.5]); R.rig.rotation.set(0, ang, 0); R.rig.rotateX(0.35 + u * 0.75); M.pose(ps({ rFwd: 84, lFwd: 84, rUp: -8, lUp: -8, lean: -10 - u * 8, rLeg: Math.sin(ang * 2) * 26, lLeg: -Math.sin(ang * 2) * 26, bob: Math.abs(Math.sin(ang * 2)) * 0.08 })); }
      else { const v = t - tr, a1 = 6.2832 * 3 + 0.6; const p0 = [Math.sin(a1) * 3.5, 1.7, 1.2 + Math.cos(a1) * 3.5]; const k = clamp01(v / 0.9); setp(R.rig, arc(p0, [-3, 26, -46], 9, 1 - (1 - k) * (1 - k))); R.rig.rotation.set(v * 7, a1 + v * 3, 0); R.rig.scale.setScalar(1); M.root.rotation.y = a1 + (1 - Math.exp(-v * 3)) * 1.6; M.pose(ps(idle(t), hit([[tr, { rFwd: 84, lFwd: 84 }], [tr + 0.2, { rFwd: 30, lFwd: 120, lean: 12 }], [tr + 0.6, { rUp: 30, lUp: 24, lean: 0 }]], t), { bodyTilt: Math.sin(v * 7) * 7 * Math.exp(-v), tilt: Math.sin(v * 5) * 8 })); }
      R.Gw.pose(ps({ rUp: 60, lUp: 60 }, t > tr ? FLY(t) : { nod: -8 })); face(R.Gw, t, [[0, 'determined'], [tr * 0.5, 'whoa'], [tr, 'yell']]); face(M, t, [[0, 'determined'], [tr * 0.6, 'furious'], [tr + 0.15, 'dizzy']]);
      const k2 = sm(t, tr, tr + 0.6); C(cam, t / d, [2.6, 7.4, 16], [1.8, 5.4, 13.6], [0, 3.2 + k2 * 6.5, 1 - k2 * 6], [0, 3.2 + k2 * 6.5, 1 - k2 * 6], 21); shake(cam, t, tr, 1.4); }; },
  // 33 — "I went over the bakery, the church, and one very surprised duck."
  //   Blocking: three fast cuts. (a) Low by the pink BAKERY: the can streaks over its roof, the baker's head whipping round to follow. (b) The church: the can skims the steeple.
  //   (c) Close on the duck sitting on the cross: a silver blur passes behind it, the duck spins a full turn, feathers puff. Camera: (a)(b) low wide lens 21, panning with the can; (c) close lens 38.
  (S, cam) => { const E = G(S, cam); const R = canRig(S, 'gleeful'); const B = town(S, 4, 'happy', [0, 0, 0], 0); stand(B, -19.2, -6.4, 62); E.key(-13, 4, 4, 1.2); const fe = [...Array(6)].map(() => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.05, 0.14), std({ color: 0xffffff })); S.add(m); return m; }); const dp = new THREE.Vector3();
    return (t, d) => { const [k, q] = seg(t, d, [0.36, 0.68]); E.update(t); E.duck.updateWorldMatrix(true, false); E.duck.getWorldPosition(dp); R.Gw.pose(FLY(t)); face(R.Gw, t, [[0, 'gleeful'], [d * 0.36, 'whoa']]); R.rig.rotation.set(0.5, t * 3, 0.3); fe.forEach(m => { m.visible = k === 2; });
      if (k === 0) { const p = arc([-40, 8, -24], [-10, 13, 8], 4, q); setp(R.rig, p); B.pose(ps(idle(t), { rUp: 120 * sm(q, 0.3, 0.5), rFwd: 20 }, look(lookAt(B, p), 1))); face(B, t, [[0, 'happy'], [d * 0.1, 'whoa']]); C(cam, q, [-12.2, 1.2, -4.2], [-12.8, 1.4, -4.6], [-23, 4.2, -9.5], [-21.5 + q * 3, 6 + q * 3, -9 + q * 3], 21); }
      else if (k === 1) { const p = [dp.x - 20 + q * 36, dp.y + 2.4 - q * 1.2, dp.z - 5 + q * 6]; setp(R.rig, p); C(cam, q, [dp.x - 12, 1.6, dp.z + 14], [dp.x - 11, 1.8, dp.z + 13], [dp.x - 1.5, dp.y - 3.5, dp.z], [dp.x - 0.5, dp.y - 2.2, dp.z], 21); }
      else { const p = [dp.x - 16 + q * 34, dp.y + 0.6, dp.z - 4.5]; setp(R.rig, p); const hitT = 0.38, v = q - hitT; E.duck.rotation.y = -Math.PI / 2 + (v > 0 ? Math.min(1, v / 0.4) * 6.2832 * 2 : 0); E.duck.position.y = 18.85 + (v > 0 ? bounce(v * 1.2, 1.2) : 0); fe.forEach((m, i) => { const w = Math.max(0, v); m.visible = v > 0; m.position.set(dp.x + Math.cos(i * 1.05) * w * 4, dp.y + 0.5 + Math.sin(i * 1.05) * w * 3 - w * w * 3, dp.z + 0.5 + Math.sin(i * 2) * w * 2); m.rotation.set(w * 9 + i, w * 7, i); });
        C(cam, q, [dp.x - 2.4, dp.y + 0.2, dp.z + 14], [dp.x - 2.0, dp.y + 0.2, dp.z + 12.6], [dp.x, dp.y - 0.4, dp.z], [dp.x, dp.y - 0.4, dp.z], 32); if (v > 0) shake(cam, q, hitT, 0.6, 0.3); } }; },
  // 34 — "Then I went over my diner again."
  //   Blocking: seen from the diner roof looking down at the plaza: Moe and three customers stare up at us; the can flashes across the foreground left to right, their heads whip after it; a beat — it flashes past again, the
  //   same way. Moe waves the second time. Camera: high, looking down, slow push, lens 22.
  (S, cam) => { const E = G(S, cam); const R = canRig(S, 'whoa'); const Cs = [moe(S, 'whoa', [-2.4, 0, 2.0], 180), town(S, 0, 'whoa', [2.4, 0, 2.6], 180), town(S, 2, 'haha', [0.2, 0, 6.2], 180), town(S, 1, 'whoa', [-5.2, 0, 6.0], 180)]; E.key(0, 7, -5, 1.6); E.key(0, 3, -6, 1, 1);
    return (t, d) => { E.update(t); const pass = (t0) => { const u = (t - t0) / 0.42; return u > 0 && u < 1 ? u : -1; }; const u1 = pass(d * 0.12), u2 = pass(d * 0.6); const u = u1 >= 0 ? u1 : u2; const rp = u >= 0 ? [-13 + u * 26, 7.2 + Math.sin(u * 3.14) * 0.8, -3.6] : [40, 9, -5]; setp(R.rig, rp); R.rig.rotation.set(0.3, t * 4, -0.5); R.Gw.pose(FLY(t)); face(R.Gw, t, [[0, 'whoa'], [d * 0.5, 'flat']]);
      const lk = t < d * 0.12 ? [-13, 9, -5] : t < d * 0.12 + 0.42 ? rp : t < d * 0.6 ? [16, 9, -5 + 0 * t] : t < d * 0.6 + 0.42 ? rp : [16, 9, -5]; const back = sm(t, d * 0.36, d * 0.5) * (1 - sm(t, d * 0.56, d * 0.6));
      Cs.forEach((A, i) => { const l = lookAt(A, lk), l0 = lookAt(A, [-13, 9, -5]); A.pose(ps(idle(t, 1, i), { turn: lerp(l.turn, l0.turn, back), nod: lerp(l.nod, l0.nod, back) }, i === 0 && t > d * 0.6 ? { rUp: 150 + Math.sin(t * 12) * 18 } : {}, i === 2 ? { bob: Math.abs(Math.sin(t * 8)) * 0.2, rUp: 150, lUp: 150 } : {})); });
      face(Cs[0], t, [[0, 'whoa'], [d * 0.4, 'confused'], [d * 0.66, 'haha']]); face(Cs[1], t, [[0, 'whoa'], [d * 0.45, 'eyebrow'], [d * 0.7, 'unimpressed']]);
      C(cam, t / d, [0.6, 8.4, -10.2], [0.4, 8.0, -9.2], [0, 4.2, 2.6], [0, 4.2, 2.6], 22); if (u >= 0.4 && u < 0.6) shake(cam, t, t - 0.05, 0.5); }; },
  // 35 — "Brakes had not been part of the plan." (also the hook)
  //   Blocking: hero shot in orbit. Gwen in the trash can, lid clamped on her head with one hand, apron flapping, the tiny planet rolling away beneath her — houses, the church, clouds — the ringed giant behind.
  //   She screams, then goes completely deadpan and looks at us. Camera: above and in front of her, flying backward, pushing in, lens 26.
  (S, cam) => { const E = G(S, cam); const R = canRig(S, 'yell'); const st = streaks(S); E.key(2, 21, 9, 2.2); E.key(-4, 16, 5, 1.2, 1, 0xffc0a0);
    return (t, d) => { E.update(t); E.spin(-0.25 - t * 0.42, 0.12); setp(R.rig, [0, 14 + Math.sin(t * 2.2) * 0.5, 0]); R.rig.rotation.set(-0.42 + Math.sin(t * 3) * 0.06, Math.sin(t * 1.4) * 0.25, Math.sin(t * 2.6) * 0.1);
      R.Gw.pose(ps(FLY(t), { nod: -6, turn: sml([[0, 0], [d * 0.4, 0], [d * 0.55, 12]], t) })); face(R.Gw, t, [[0, 'yell'], [d * 0.36, 'flat']]); st(t, [0, 17, 0]);
      C(cam, t / d, [3.4, 23.5, 15], [2.2, 21.6, 10.5], [0, 18.6, 0], [0, 19.2, 0], 26); }; },
  // 36 — "Third time around, I hit something soft."
  //   Blocking: the far side, night. A plum couch sits alone in the lamplight; the can drops out of the stars and ploughs into it — cushions and dust fly, the lid spins off, the can ends up wedged at an angle with
  //   Gwen's head lolling. Camera: wide, low, lens 22; big shake on impact.
  (S, cam) => { const E = FAR(S, cam); const co = couch37(S, 0x9a5ac8); const R = canRig(S, 'terror'); const lid = R.can.lid; const cu = [0, 1].map(i => { const m = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.5, 1.8), std({ color: 0xb87ae0 })); S.add(m); return m; }); const du = sparkle(S, 9, 0xd8d0e8); allow(S, ['gwen', 'couch']); E.key(2, 5, 9, 1.3);
    return (t, d) => { E.update(t); const t0 = Math.min(d * 0.45, 0.8); const u = clamp01(t / t0), v = t - t0; if (v < 0) { setp(R.rig, [lerp(-12, 0, u), lerp(24, 1.3, u * u), lerp(-24, 0.3, u)]); R.rig.rotation.set(0.6, t * 5, 0.3); lid.position.set(0, 6.35, 0); cu.forEach(m => { m.visible = false; }); }
      else { setp(R.rig, [0.2, 1.3 + bounce(v, 0.7), 0.3]); R.rig.rotation.set(0, 0.5, -0.38 + Math.sin(v * 10) * 0.1 * Math.exp(-v * 3)); const lu = clamp01(v / 0.9); setp(lid, arc([0, 6.3, 0], [7, -0.8, 5], 6, lu)); lid.rotation.set(lu * 11, 0, lu * 4); cu.forEach((m, i) => { m.visible = true; setp(m, arc([i ? 1.6 : -1.6, 1.8, 0.4], [i ? 6.5 : -6, 0.3, i ? 3 : 4.5], 5, clamp01(v / 0.8))); m.rotation.set(v * 6, v * 3 * (i ? 1 : -1), 0); }); co.scale.set(1 + Math.max(0, 0.25 - v) * 0.5, 1 - Math.max(0, 0.25 - v) * 1.0, 1); }
      du.set([0, 2.6, 0.6], v > 0 ? Math.max(0, 1.6 - v * 1.6) : 0, t, 2 + Math.max(0, v) * 3);
      R.Gw.pose(ps(v < 0 ? FLY(t) : { rUp: 56, lUp: 40, tilt: 16 + Math.sin(v * 5) * 8 * Math.exp(-v), nod: 12 })); face(R.Gw, t, [[0, 'terror'], [t0, 'ko'], [t0 + 0.7, 'dizzy']]);
      C(cam, t / d, [3.4, 2.4, 14.6], [2.6, 2.6, 12.8], [0, 5.2 - sm(t, 0, t0) * 2.2, 0], [0, 3.0, 0], 22); shake(cam, t, t0, 2.2, 0.9); }; },
  // 37 — "It was my couch."
  //   Blocking: close. Gwen, wedged in the can on the couch, shakes the stars out of her head, looks down, pats the cushion — and recognises it. A PLEASE STOP tag dangles from the armrest. Camera: 3/4 close, slow push, lens 32.
  (S, cam) => { const E = FAR(S, cam); const co = couch37(S, 0x9a5ac8); const R = canRig(S, 'dizzy', false); R.can.lid.visible = false; setp(R.rig, [0.2, 1.3, 0.3]); R.rig.rotation.set(0, 0.5, -0.38); const tg = tag37(S, ['PLEASE', 'STOP.'], 1.7); setp(tg, [3.6, 2.5, 1.7]); allow(S, ['gwen', 'couch']); E.key(2, 5.5, 8, 1.5);
    return (t, d) => { E.update(t); R.Gw.pose(ps(idle(t), hit([[0, { rUp: 56, lUp: 40, tilt: 14 }], [d * 0.25, { rUp: 56, lUp: 40, tilt: 0, nod: 0 }], [d * 0.45, { rUp: 40, lUp: 44, nod: 26, turn: 20 }], [d * 0.8, { rUp: 44, lUp: 44, nod: 4, turn: 0 }]], t), t < d * 0.25 ? { turn: Math.sin(t * 22) * 9 } : {}, t > d * 0.45 && t < d * 0.7 ? { lUp: Math.abs(Math.sin(t * 12)) * 12 } : {})); face(R.Gw, t, [[0, 'dizzy'], [d * 0.25, 'confused'], [d * 0.62, 'gasp']]); tg.rotation.z = Math.sin(t * 2.4) * 0.14;
      const h = hd(R.Gw); C(cam, t / d, [h[0] + 3.2, h[1] - 0.2, h[2] + 9.4], [h[0] + 2.6, h[1] - 0.4, h[2] + 8.2], [h[0] + 0.4, h[1] - 1.4, h[2]], [h[0] + 0.4, h[1] - 1.4, h[2]], 31); }; },
  // 38 — "One crooked workshop. One lamp."
  //   Blocking: the far side, wide: the crooked shack with its lit round window and patched roof, smoke from the stovepipe, the lantern string, then the workbench under its green lamp; the ringed giant fills the sky.
  //   Gwen, small, climbs out of the wreck in the foreground and walks in, back to us. Camera: slow pan from the shack to the bench, lens 21 (scale shot).
  (S, cam) => { const E = FAR(S, cam); const co = couch37(S, 0x9a5ac8); setp(co, [-5.4, 0, 6.2]); co.rotation.y = 0.5; const Gw = gwen(S, 'awe', [0, 0, 5], 180); E.key(0, 5, 2, 0.8);
    return (t, d) => { E.update(t); const z = -0.6 - t * 1.5; Gw.root.position.set(-1.6, 0, z); Gw.pose(ps(walk(t, 0.55, 22), { turn: sml([[0, 40], [d * 0.5, 40], [d * 0.8, -42]], t), nod: -8 })); C(cam, t / d, [2.6, 3.0, 15.5], [3.4, 3.4, 14.2], [-7.4, 5.2, -13], [4.4, 3.6, -11], 21); }; },
  // 39 — "And shelves with my name on them."
  //   Blocking: the shelves — three boards of mended odds and ends, every one labelled GWEN, a big GWEN plate on top, lit by one bulb. Gwen (foreground, back 3/4) walks up and lifts a hand to a label.
  //   Camera: push in and tilt up to the top plate, lens 26.
  (S, cam) => { const E = FAR(S, cam); const Gw = gwen(S, 'stunned', [0, 0, 0], 0); E.key(11, 5, -2, 1.0);
    return (t, d) => { E.update(t); const k = sm(t, 0, d * 0.6); stand(Gw, lerp(13.0, 13.7, k), lerp(-1.6, -4.4, k), 190); Gw.pose(ps(t < d * 0.6 ? walk(t, 0.7, 24) : idle(t), { nod: -20, rFwd: 100 * sm(t, d * 0.6, d * 0.85), rUp: 10 }));
      C(cam, t / d, [7.6, 4.0, 4.6], [8.6, 4.6, 1.6], [13.8, 3.4, -9], [14.6, 6.4, -9.6], 26); }; },
  // 40 — "An old man sat in my bathtub, arm in a sling."
  //   Blocking: reveal. Over Gwen's shoulder (she stands left foreground, back to us): her claw-foot bathtub in the lamplight, and in it, like an armchair, an old man in overalls with his left arm in a sling, a mug in his
  //   good hand. He lowers the mug and looks at her over his goggles. Camera: dolly sideways past Gwen's shoulder, lens 27.
  (S, cam) => { const E = FAR(S, cam); tubSet(S); const H = hugo(S, 'grumpy', [0, 0, 0], 50); const Gw = gwen(S, 'stunned', [4.8, 0, 4.2], 214); const mug = mugOf(S); allow(S, ['hugo', 'tub']); E.key(-1, 5, 3, 1.6, 0, 0xffd8a8);
    return (t, d) => { E.update(t); const sit = inTub(H, 0); H.pose(ps(sit, idle(t, 0.6), SLING, hit([[0, { rFwd: 118, rUp: -12 }], [d * 0.45, { rFwd: 118, rUp: -12 }], [d * 0.7, { rFwd: 62, rUp: 4 }]], t), { turn: sml([[0, -20], [d * 0.5, -20], [d * 0.75, 26]], t), nod: sml([[0, 10], [d * 0.5, 10], [d * 0.75, 4]], t) })); face(H, t, [[0, 'grumpy'], [d * 0.72, 'stern']]); const p = pinky(H, 'R'); setp(mug, [p.x, p.y + 0.1, p.z + 0.15]);
      Gw.pose(ps(idle(t), { rUp: 14, lUp: 14 }, look(lookAt(Gw, hd(H))))); C(cam, t / d, [5.4, 5.0, 12.4], [0.8, 4.4, 10.2], [-2.4, 3.5, -3], [-2.6, 3.6, -3], 27); }; },
  // 41 — "You," he said.
  //   Blocking: (a) close on Hugo in the tub: he puts the mug down on the rim without looking, narrows his eyes and levels one finger at her. (b) Gwen points at herself, glancing behind her in case he means someone else.
  //   Camera: (a) close-up lens 36 slow push; (b) close-up lens 34.
  (S, cam) => { const E = FAR(S, cam); tubSet(S); const H = hugo(S, 'stern', [0, 0, 0], 50); const Gw = gwen(S, 'nervous', [3.2, 0, 1.2], -62); allow(S, ['hugo', 'tub']); E.key(-1, 5, 4, 1.6, 0, 0xffd8a8); E.key(4, 5, 6, 1.2, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.6]); E.update(t); const sit = inTub(H, 0); H.pose(ps(sit, idle(t, 0.5), SLING, hit([[0, { rFwd: 40 }], [d * 0.22, { rFwd: 88, rUp: -6, lean: 8 }]], t), t > d * 0.15 && t < d * 0.5 ? talk(t) : {})); face(H, t, [[0, 'stern'], [d * 0.2, 'suspicious']]);
      const b = d * 0.6; Gw.pose(ps(idle(t), hit([[b, {}], [b + 0.2, { rFwd: 110, rUp: -30 }]], t), { turn: sml([[b + 0.3, 0], [b + 0.5, -56], [b + 0.8, -56], [b + 1.0, 0]], t) })); face(Gw, t, [[0, 'nervous'], [b + 0.95, 'worried']]);
      if (k === 0) faceCam(cam, q, hd(H), 18, { dist: 7.6, lens: 36, side: 0.2, up: 0.3, push: 1.1, look: -0.4 }); else faceCam(cam, q, hd(Gw), -62, { dist: 7.2, lens: 34, side: -0.7, up: 0.1, push: 0.6, look: -0.4 }); }; },
  // 42 — "Thirty years I've been throwing your junk back!"
  //   Blocking: Hugo surges to his feet in the tub (water-less slosh: the tub rocks), jabbing his good arm at the sky, then at her, moustache bristling. Camera: low angle looking up at him against the ringed giant, lens 24, push.
  (S, cam) => { const E = FAR(S, cam); const tub = tubSet(S); const H = hugo(S, 'scold', [0, 0, 0], 50); allow(S, ['hugo', 'tub']); E.key(0, 3.5, 4, 1.6, 0, 0xffd8a8);
    return (t, d) => { E.update(t); const k = hn([[0, 0], [0.12, 0], [0.45, 1]], t); const sit = inTub(H, k); H.pose(ps(sit, idle(t, 0.6), SLING, talk(t, 1.3), hit([[0.1, { rFwd: 40 }], [0.45, { rUp: 168, rFwd: 10 }], [d * 0.55, { rUp: 160, rFwd: 20 }], [d * 0.7, { rUp: 0, rFwd: 92, lean: 10 }]], t), { bob: Math.abs(Math.sin(t * 9)) * 0.05 })); face(H, t, [[0, 'scold'], [d * 0.6, 'furious']]); tub.rotation.z = Math.sin(t * 9) * 0.03 * Math.exp(-t * 1.2);
      const h = hd(H); C(cam, t / d, [0.6, 1.3, 5.6], [0.2, 1.5, 4.6], [h[0], h[1] - 1.2, h[2]], [h[0], h[1] - 0.9, h[2]], 24); }; },
  // 43 — "Everybody else's trash goes around. Yours lands on my roof."
  //   Blocking: (a) Hugo, standing in the tub, draws one big slow circle in the air with his good arm. (b) His roof: a patchwork of mended holes — and a burnt pie drops out of the sky, clangs on the tin and slides off the edge.
  //   Camera: (a) medium lens 28; (b) low angle on the roof lens 27, shake on the clang.
  (S, cam) => { const E = FAR(S, cam); tubSet(S); const H = hugo(S, 'unimpressed', [0, 0, 0], 50); const pie = pie37(S, { burnt: true }); pie.g.scale.setScalar(1.5); allow(S, ['hugo', 'tub']); E.key(0, 4.5, 5, 1.6, 0, 0xffd8a8); E.key(-7, 11, -9, 2.4, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const b = d * 0.5; const sit = inTub(H, 1); const a = clamp01(t / (b * 0.9)) * 6.2832; H.pose(ps(sit, idle(t, 0.6), SLING, talk(t), { rUp: 90 - Math.cos(a) * 62, rFwd: Math.sin(a) * 50 })); face(H, t, [[0, 'unimpressed'], [b * 0.7, 'eyebrow']]);
      const rp = [-8.9, 6.1, -14.2]; const v = t - b - 0.25; const u = fly(pie.g, t, b + 0.02, 0.23, [-10, 22, -22], rp, -1, 6); if (u >= 1) { const s = clamp01((v - 0.15) / 0.7); setp(pie.g, [rp[0] + s * 1.4, rp[1] + bounce(v, 0.9) - s * s * 4.5, rp[2] + s * 5.4]); pie.g.rotation.set(s * 3, 0, 0.16); } pie.smoke(1, t);
      if (k === 0) { const h = hd(H); C(cam, q, [1.6, 4.6, 7.2], [1.2, 4.7, 6.2], [h[0] - 0.3, h[1] - 0.4, h[2]], [h[0] - 0.3, h[1] - 0.4, h[2]], 28); } else { C(cam, q, [-4.6, 11.5, -3.5], [-5.0, 11.0, -4.5], [-8.6, 5.8, -13.6], [-8.4, 5.4, -13.0], 27); if (v > 0) shake(cam, t, b + 0.25, 0.9); } }; },
  // 44 — "You throw like a wet noodle, lady."
  //   Blocking: two-shot. Hugo (left, standing in the tub) mimes her throw: arm up, then it flops over like cooked spaghetti, twice. Gwen (right) plants her hands on her hips, mouth open. Eyelines: at each other.
  //   Camera: wide two-shot, lens 21, slow push.
  (S, cam) => { const E = FAR(S, cam); tubSet(S); const H = hugo(S, 'unimpressed', [0, 0, 0], 50); const Gw = gwen(S, 'appalled', [3.2, 0, -1.6], -70); allow(S, ['hugo', 'tub']); E.key(0, 5, 6, 1.6, 0, 0xffd8a8);
    return (t, d) => { E.update(t); const sit = inTub(H, 1); const fl = (Math.sin(t * 7) + 1) / 2; H.pose(ps(sit, idle(t, 0.6), SLING, talk(t), { rUp: 30, rFwd: 150 - fl * 110, tilt: -8 + fl * 10, bob: -fl * 0.05 }, look(lookAt(H, hd(Gw))))); face(H, t, [[0, 'unimpressed'], [d * 0.6, 'smug']]);
      Gw.pose(ps(idle(t), hit([[0, {}], [d * 0.3, { rUp: 34, lUp: 34, lean: -5 }]], t), look(lookAt(Gw, hd(H))))); face(Gw, t, [[0, 'appalled'], [d * 0.7, 'pout']]); two(cam, t / d, 0.3, 3.9, -2, { dist: 18, lens: 21, push: 1.6 }); }; },
  // 45 — "But you fixed it," I said.
  //   Blocking: close on Gwen: she spreads both hands toward the shelves, earnest, then points back at him. Camera: 3/4 close-up, lens 35, push.
  (S, cam) => { const E = FAR(S, cam); const Gw = gwen(S, 'confused', [3.2, 0, -1.6], -70); E.key(1, 5, 4, 1.5);
    return (t, d) => { E.update(t); Gw.pose(ps(idle(t), talk(t), hit([[0, { rUp: 20, lUp: 20 }], [d * 0.3, { rUp: 60, lUp: 60, rFwd: 30, lFwd: 30 }], [d * 0.65, { rFwd: 88, rUp: -4, lUp: 10 }]], t))); face(Gw, t, [[0, 'confused'], [d * 0.55, 'puppyeyes']]);
      faceCam(cam, t / d, hd(Gw), -70, { dist: 7.4, lens: 35, side: -1.0, up: 0.1, push: 0.9, look: -0.5 }); }; },
  // 46 — "I'm a repairman! I can't look at a broken thing."
  //   Blocking: Hugo throws his good arm up, exasperated — then his eye falls on her dented trash-can lid by the tub. He can't help it: he snatches it up, thumps it once on the tub rim, and it pops back perfectly round.
  //   He blows on it, pleased with himself, then scowls again. Camera: medium, slow push, lens 28.
  (S, cam) => { const E = FAR(S, cam); tubSet(S); const H = hugo(S, 'frazzled', [0, 0, 0], 50); const lid = lidOf(S); const sp = sparkle(S, 6); allow(S, ['hugo', 'tub']); E.key(0, 4.5, 5, 1.6, 0, 0xffd8a8);
    return (t, d) => { E.update(t); const sit = inTub(H, 1); const tg = d * 0.45, tb = d * 0.62; H.pose(ps(sit, idle(t, 0.6), SLING, t < tg ? talk(t, 1.2) : {}, hit([[0, { rUp: 150, rFwd: 20 }], [d * 0.3, { rUp: 130, rFwd: 30 }], [tg, { rUp: 0, rFwd: 40, lean: 22, nod: 20 }], [tb - 0.12, { rFwd: 110, rUp: -10, lean: 0, nod: 6 }], [tb, { rFwd: 44, lean: 12 }], [tb + 0.3, { rFwd: 96, rUp: -14, nod: 6 }]], t))); face(H, t, [[0, 'frazzled'], [tg, 'suspicious'], [tb + 0.1, 'smug'], [d * 0.92, 'grumpy']]);
      const p = pinky(H, 'R'); if (t < tg) { setp(lid, [0.6, 0.3, -0.4]); lid.rotation.set(0.2, 0, 0.1); lid.scale.set(0.7, 0.2, 0.56); } else { setp(lid, [p.x - 0.5, p.y - 0.5, p.z + 0.4]); lid.rotation.set(0.9, 0.5, 0); const k = hn([[tb, 0], [tb + 0.18, 1]], t); lid.scale.set(0.7, 0.2 + 0.5 * k, 0.56 + 0.14 * k); } sp.set([p.x, p.y + 0.3, p.z + 0.6], t > tb ? Math.max(0, 1 - (t - tb) * 1.4) : 0, t, 1.1);
      const h = hd(H); C(cam, t / d, [1.8, 4.4, 7.4], [1.3, 4.3, 6.2], [h[0] - 0.2, h[1] - 1.1, h[2]], [h[0] - 0.2, h[1] - 1.1, h[2]], 28); if (t > tb) shake(cam, t, tb, 0.5, 0.3); }; },
  // 47 — "Then your bathtub wrecked my shoulder."
  //   Blocking: (a) Hugo lifts the slung arm an inch, winces, and stamps a foot in the tub he's standing in. (b) Gwen bites her knuckle, then offers the world's most guilty grin. Camera: (a) medium lens 28; (b) close-up lens 35.
  (S, cam) => { const E = FAR(S, cam); const tub = tubSet(S); const H = hugo(S, 'grumpy', [0, 0, 0], 50); const Gw = gwen(S, 'nervous', [3.2, 0, 1.2], -62); allow(S, ['hugo', 'tub']); E.key(0, 4.5, 5, 1.6, 0, 0xffd8a8); E.key(4, 5, 6, 1.2, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.56]); E.update(t); const sit = inTub(H, 1); const st = d * 0.34; H.pose(ps(sit, idle(t, 0.6), talk(t), { lFwd: SLING.lFwd + hn([[d * 0.1, 0], [d * 0.2, 16], [d * 0.3, 0]], t), lUp: SLING.lUp }, hit([[0, { rFwd: 30 }], [d * 0.2, { rFwd: 70, rUp: -30 }], [st, { rFwd: 20, bob: -0.14 }], [st + 0.2, { rFwd: 30, bob: 0 }]], t))); face(H, t, [[0, 'grumpy'], [d * 0.16, 'wince'], [d * 0.32, 'grumpy']]); tub.rotation.z = Math.sin((t - st) * 20) * 0.03 * (t > st ? Math.exp(-(t - st) * 4) : 0);
      const b = d * 0.56; Gw.pose(ps(idle(t), hit([[b, { rFwd: 124, rUp: -14 }], [b + 0.5, { rFwd: 124, rUp: -14 }], [b + 0.75, { rUp: 30, lUp: 30 }]], t))); face(Gw, t, [[0, 'nervous'], [b + 0.6, 'cheese']]);
      if (k === 0) { const h = hd(H); C(cam, q, [1.4, 4.2, 7.8], [1.0, 4.1, 6.9], [h[0], h[1] - 1.3, h[2]], [h[0], h[1] - 1.3, h[2]], 28); } else faceCam(cam, q, hd(Gw), -62, { dist: 7.2, lens: 35, side: -0.7, up: 0.1, push: 0.7, look: -0.4 }); }; },
  // 48 — "He knew my whole life from my garbage."
  //   Blocking: at the shelves. Hugo (right) walks along them, tapping label after label with his good hand; Gwen (left) follows a step behind, her eyes travelling up the shelves, hand on her chest.
  //   Camera: dolly along with them, lens 24.
  (S, cam) => { const E = FAR(S, cam); const H = hugo(S, 'chill', [0, 0, 0], 0), Gw = gwen(S, 'awe', [0, 0, 0], 0); E.key(9, 5, 3, 1.5);
    return (t, d) => { E.update(t); const k = t / d; stand(H, lerp(9.8, 12.2, k), lerp(-3.2, -5.0, k), 92); stand(Gw, lerp(5.2, 7.4, k), lerp(-1.6, -3.0, k), 96); H.pose(ps(walk(t, 0.5, 18), SLING, { rFwd: 0, rUp: 96 + Math.abs(Math.sin(t * 5)) * 16, turn: -60 })); Gw.pose(ps(walk(t, 0.5, 18), { lFwd: 112, lUp: -26, rFwd: 0, turn: -64, nod: -14 + Math.sin(t * 1.3) * 6 })); face(Gw, t, [[0, 'awe'], [d * 0.6, 'softsmile']]);
      C(cam, k, [6.6, 4.3, 11.4], [8.4, 4.3, 10.4], [8.2, 3.7, -3.4], [10.2, 3.9, -4.4], 24); }; },
  // 49 — "You quit the trombone. Good call."
  //   Blocking: (a) Hugo holds up her old trombone — now gleaming — gives it one look, gives her one look. (b) Gwen: offended pout that cracks into a laugh. Camera: (a) close on Hugo and the trombone lens 32; (b) close-up lens 35.
  (S, cam) => { const E = FAR(S, cam); const H = hugo(S, 'eyebrow', [0, 0, 0], 0), Gw = gwen(S, 'pout', [0, 0, 0], 0); stand(H, 11.6, -4.4, -40); stand(Gw, 7.2, -2.6, 62); const tb = trombone37(S); tb.scale.setScalar(0.9); E.key(9.5, 5, 4, 1.6);
    return (t, d) => { const [k, q] = seg(t, d, [0.6]); E.update(t); H.pose(ps(idle(t), SLING, talk(t), hit([[0, { rFwd: 60 }], [d * 0.15, { rFwd: 104, rUp: 8 }]], t), { turn: sml([[0, -30], [d * 0.3, -30], [d * 0.45, 20]], t) })); face(H, t, [[0, 'eyebrow'], [d * 0.42, 'smug']]); const p = pinky(H, 'R'); setp(tb, [p.x - 0.3, p.y + 0.9, p.z + 0.3]); tb.rotation.set(0, 0.6, 1.25);
      Gw.pose(ps(idle(t), hit([[0, { rUp: 34, lUp: 34 }], [d * 0.78, { rUp: 34, lUp: 34 }], [d * 0.9, { rUp: 10, lUp: 10, bob: 0.06 }]], t), t > d * 0.8 ? { bob: Math.abs(Math.sin(t * 12)) * 0.05 } : {})); face(Gw, t, [[0, 'pout'], [d * 0.8, 'haha']]);
      if (k === 0) faceCam(cam, q, hd(H), -40, { dist: 8, lens: 32, side: 0.3, up: 0.2, push: 0.8, look: -0.4 }); else faceCam(cam, q, hd(Gw), 62, { dist: 7.2, lens: 35, side: -0.5, up: 0.1, push: 0.6, look: -0.4 }); }; },
  // 50 — And I didn't even know his name. "Hugo."
  //   Blocking: (a) two-shot by the bench lamp: Gwen (left) sticks out a hand; Hugo (right) eyes it, wipes his glove on his overalls and shakes — once, firmly. (b) Close on Hugo: "Hugo." — the first not-quite-a-scowl.
  //   Camera: (a) two-shot lens 23; (b) close-up lens 36.
  (S, cam) => { const E = FAR(S, cam); const Gw = gwen(S, 'softsmile', [-2.3, 0, 1.6], 84), H = hugo(S, 'grumpy', [2.3, 0, 1.6], -84); allow(S, ['gwen', 'hugo']); E.key(0, 5, 8, 1.6);
    return (t, d) => { const [k, q] = seg(t, d, [0.6]); E.update(t); const ts = d * 0.4; Gw.pose(ps(idle(t), hit([[0, {}], [d * 0.14, { rFwd: 78, lean: 4 }]], t), t > ts && t < ts + 0.5 ? { rFwd: Math.sin((t - ts) * 16) * 7 } : {})); face(Gw, t, [[0, 'softsmile'], [ts + 0.3, 'cheerful']]);
      H.pose(ps(idle(t, 1, 2), SLING, hit([[d * 0.16, { nod: 16 }], [d * 0.26, { rFwd: 24, rUp: -24, nod: 14 }], [ts - 0.05, { rFwd: 30, rUp: -20 }], [ts + 0.1, { rFwd: 78, lean: 4, nod: 0 }]], t), t > ts && t < ts + 0.5 ? { rFwd: Math.sin((t - ts) * 16) * 7 } : {}, k ? ps(talk(t), { turn: 50 * sm(t, d * 0.6, d * 0.7) }) : {}, t > d * 0.2 && t < ts - 0.05 ? { rFwd: Math.sin(t * 22) * 9 } : {})); face(H, t, [[0, 'grumpy'], [d * 0.62, 'eyebrow'], [d * 0.8, 'smirk']]);
      if (k === 0) two(cam, q, 0, 3.9, 1.6, { dist: 16, lens: 23, push: 1.2, dx: 0.3 }); else { const h = hd(H); C(cam, q, [h[0] - 1.2, h[1] + 0.2, h[2] + 8.6], [h[0] - 0.9, h[1] + 0.2, h[2] + 7.8], [h[0] - 0.3, h[1] - 0.3, h[2]], [h[0] - 0.3, h[1] - 0.3, h[2]], 36); } }; },
  // 51 — "Hugo, why didn't you just walk it over?"
  //   Blocking: close on Gwen: she tilts her head, one eyebrow up, and jerks a thumb back over her shoulder toward the horizon. Camera: 3/4 close-up, lens 35.
  (S, cam) => { const E = FAR(S, cam); const Gw = gwen(S, 'eyebrow', [-2.3, 0, 1.6], 60); E.key(-0.5, 5, 7, 1.5);
    return (t, d) => { E.update(t); Gw.pose(ps(idle(t), talk(t), hit([[0, {}], [d * 0.4, { lUp: 100, lFwd: -30, tilt: 10 }], [d * 0.85, { lUp: 96, lFwd: -36, tilt: 8 }]], t))); face(Gw, t, [[0, 'eyebrow'], [d * 0.7, 'confused']]); faceCam(cam, t / d, hd(Gw), 60, { dist: 7.4, lens: 35, side: -0.8, up: 0.1, push: 0.8, look: -0.5 }); }; },
  // 52 — "Walk? It's the far side of the planet!"
  //   Blocking: Hugo, outraged, flings his good arm out at the horizon, the ringed giant enormous behind him; his moustache quivers. Camera: low angle, scale shot against the sky, lens 22, slow push.
  (S, cam) => { const E = FAR(S, cam); const H = hugo(S, 'appalled', [-0.6, 0, 1.8], 16); E.key(1, 3.5, 7, 1.6);
    return (t, d) => { E.update(t); H.pose(ps(idle(t), SLING, talk(t, 1.3), hit([[0, { rUp: 20 }], [d * 0.18, { rUp: 60, rFwd: 40, bob: 0.1 }], [d * 0.4, { rUp: 20 }], [d * 0.58, { rUp: 124, rFwd: -10, lean: -6 }], [d * 0.9, { rUp: 116, rFwd: -6 }]], t))); face(H, t, [[0, 'appalled'], [d * 0.5, 'scold']]);
      C(cam, t / d, [1.8, 1.4, 8.4], [1.4, 1.6, 7.2], [-0.4, 4.6, 1.8], [-0.4, 4.9, 1.8], 22); }; },
  // 53 — "I pointed. My diner sign was right there."
  //   Blocking: (a) over their shoulders: Gwen (right) raises an arm and points past the shack; the camera pushes along her arm to the horizon — the top of the GWEN'S DINER sign, bulbs twinkling, peeking over the curve.
  //   (b) Reverse on their faces: Gwen still pointing, smug; Hugo's head turns very slowly to look, and his face goes blank. Camera: (a) push + zoom lens 26 → 40; (b) two-shot from the front lens 21.
  (S, cam) => { const E = FAR(S, cam); const Gw = gwen(S, 'smug', [2.7, 0, 2.2], 176), H = hugo(S, 'grumpy', [-2.3, 0, 1.8], 196); E.key(0, 4.5, -5, 1.8); E.key(0, 5, 8, 0.7, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.56]); E.update(t); const b = d * 0.56; Gw.pose(ps(idle(t), hit([[0, {}], [0.3, { rFwd: 92, rUp: 2 }]], t))); H.pose(ps(idle(t, 1, 2), SLING, { turn: sml([[b, 34], [b + 0.2, 34], [d * 0.9, -4]], t) })); face(H, t, [[0, 'grumpy'], [d * 0.84, 'blank']]);
      if (k === 0) C(cam, q, [-1.4, 6.4, 13], [-0.9, 4.6, 6], [0.6, 3.8, -2], [3.3, 1.9, -24], 24, 40); else C(cam, q, [0.2, 4.6, -11.4], [0.2, 4.5, -10.6], [0.1, 4.3, 2], [0.1, 4.3, 2], 20); }; },
  // 54 — "We counted. It was forty steps."
  //   Blocking: from behind: the two of them walk off together over the curve of the little planet toward the glowing sign, Gwen counting on her fingers, Hugo trudging; their figures tip forward as the ground falls away.
  //   Camera: low behind them, rising slowly, lens 24 (tiny figures, big sky).
  (S, cam) => { const E = FAR(S, cam); const Gw = gwen(S, 'cheerful', [0, 0, 0], 0), H = hugo(S, 'blank', [0, 0, 0], 0); E.key(1.5, 6, -3, 2.2);
    return (t, d) => { E.update(t); const z = -7 - t * 3.3; stand(Gw, 3.6, z, 178); stand(H, -0.9, z + 0.8, 178); Gw.pose(ps(walk(t, 1.05, 30), { rFwd: 0, rUp: 150 + Math.sin(t * 8.4) * 14 })); H.pose(ps(walk(t, 1.05, 26), SLING, { lFwd: 0, nod: 14 }));
      C(cam, t / d, [1.4, 2.4, 6.5], [1.5, 4.0, 3.5], [1.8, 2.6, -12], [2.4, 1.6, -20], 24); }; },
  // 55 — "Thirty years. Forty steps."
  //   Blocking: the town side, golden hour. Hugo (left) stands in front of GWEN'S DINER staring up at the sign, then slowly turns his head to Gwen (right), then puts his good hand over his face. Gwen shrugs, all teeth.
  //   Camera: two-shot, slow push, lens 23; the sign above them.
  (S, cam) => { const E = G(S, cam); const H = hugo(S, 'blank', [-2.3, 0, -2.6], 4), Gw = gwen(S, 'cheese', [2.3, 0, -2.6], -30); E.key(0, 5, 6, 1.3);
    return (t, d) => { E.update(t); H.pose(ps(idle(t, 0.5), SLING, { nod: sml([[0, -26], [d * 0.3, -26], [d * 0.5, 0], [d * 0.72, 0], [d * 0.85, 24]], t), turn: sml([[d * 0.3, 0], [d * 0.5, 58], [d * 0.72, 58], [d * 0.85, 0]], t) }, hit([[d * 0.72, {}], [d * 0.88, { rFwd: 128, rUp: -22 }]], t))); face(H, t, [[0, 'blank'], [d * 0.5, 'unimpressed'], [d * 0.86, 'exhausted']]);
      Gw.pose(ps(idle(t), hit([[d * 0.5, {}], [d * 0.62, { rUp: 44, lUp: 44, bob: 0.08, tilt: 8 }], [d * 0.9, { rUp: 30, lUp: 30 }]], t), look(lookAt(Gw, hd(H))))); two(cam, t / d, 0, 4.2, -2.6, { dist: 18.5, lens: 23, push: 1.4, up: 0.2 }); }; },
  // 56 — "Hugo works in my kitchen now."
  //   Blocking: the diner, busy. Hugo behind the counter in a chef's hat, sling and all, slides a perfect golden pie down the counter with one finger; two customers on the stools throw their arms up.
  //   Camera: crane down over the counter to him, lens 25.
  (S, cam) => { const E = DN(S, cam); const H = hugo(S, 'chill', [-3.6, 0, -7.3], 0); outfit(H, ['chefhat']); const A = town(S, 0, 'cheerful', [0, 0, 0]), B = moe(S, 'cheerful', [0, 0, 0]); A.root.position.set(2.2, 0, -2.0); sitOn(A, 2.0); A.root.rotation.y = Math.PI; B.root.position.set(7.0, 0, -1.2); B.root.rotation.y = 200 * D; const pie = pie37(S); E.key(-3, 5.6, 0, 1.2);
    return (t, d) => { E.update(t); const k = sm(t, d * 0.3, d * 0.7); setp(pie.g, [lerp(-3.4, 2.0, k), 3.05, -5.1]); pie.smoke(1, t); H.pose(ps(idle(t), SLING, hit([[0, { rFwd: 70 }], [d * 0.3, { rFwd: 74, rUp: -10 }], [d * 0.5, { rFwd: 84, rUp: 40 }], [d * 0.8, { rFwd: 20, rUp: 10 }]], t), { turn: -30 * k })); face(H, t, [[0, 'chill'], [d * 0.75, 'smug']]);
      [A, B].forEach((P, i) => P.pose(ps(i ? {} : SIT, idle(t, 1, i), { rFwd: 150 * sm(t, d * 0.5 + i * 0.2, d * 0.7 + i * 0.2), lFwd: 150 * sm(t, d * 0.55 + i * 0.2, d * 0.75 + i * 0.2), bob: Math.abs(Math.sin(t * 8 + i)) * 0.06 * k })));
      C(cam, t / d, [0.4, 8.4, 11.5], [0.0, 6.6, 9.0], [-0.9, 3.9, -6.2], [-0.7, 3.9, -6.2], 22); }; },
  // 57 — "I cook. He fixes it before anybody sees."
  //   Blocking: behind the counter. (0) Gwen (left) turns from the smoking oven with a black pie and passes it sideways without looking; (1) close: Hugo takes it, gives it one sharp rap with his knuckles — it turns golden —
  //   and winks; (2) wide: he sets it on the counter in front of Moe, whose face lights up. Camera: wide lens 21 / close lens 34.
  (S, cam) => { const E = DN(S, cam); const Gw = gwen(S, 'cheese', [-7.5, 0, -7.4], 0), H = hugo(S, 'chill', [-2.9, 0, -7.3], 0); outfit(H, ['chefhat']); const M = moe(S, 'eager', [0, 0, 0]); M.root.position.set(2.2, 0, -2.0); sitOn(M, 2.0); M.root.rotation.y = Math.PI; const bp = pie37(S, { burnt: true }), gp = pie37(S); const sp = sparkle(S, 7); allow(S, ['gwen', 'hugo']); E.key(-4, 5.6, 1, 1.2); E.smoke(0.5);
    return (t, d) => { const [k, q] = seg(t, d, [0.36, 0.62]); E.update(t); const th = d * 0.24, tf = d * 0.48, tsd = d * 0.66; const hg = pinky(Gw, 'L'), hh = pinky(H, 'R'); const fixed = t > tf;
      Gw.pose(ps(idle(t), hit([[0, { lFwd: 60, rFwd: 60 }], [th - 0.2, { lUp: 84, lFwd: 10, rFwd: 20 }], [th + 0.4, { lUp: 10, lFwd: 0, rFwd: 0 }]], t), { turn: -24 })); face(Gw, t, [[0, 'cheese'], [th + 0.3, 'chill']]);
      H.pose(ps(idle(t, 1, 2), SLING, hit([[0, { rUp: 10 }], [th - 0.1, { rUp: 80, rFwd: 10 }], [th + 0.3, { rUp: 0, rFwd: 72 }], [tf - 0.12, { rFwd: 96 }], [tf, { rFwd: 60, bob: -0.06 }], [tf + 0.25, { rFwd: 72 }], [tsd, { rFwd: 80, lean: 10 }], [tsd + 0.4, { rFwd: 30, lean: 0 }]], t))); face(H, t, [[0, 'chill'], [th, 'unimpressed'], [tf + 0.1, 'wink'], [tsd, 'chill']]);
      const pos = t < th ? [hg.x, hg.y, hg.z + 0.3] : t < tsd ? [hh.x, hh.y + 0.05, hh.z + 0.5] : [lerp(hh.x, 2.0, sm(t, tsd, tsd + 0.5)), lerp(hh.y, 3.05, sm(t, tsd, tsd + 0.2)), lerp(hh.z + 0.5, -5.1, sm(t, tsd, tsd + 0.2))]; setp(bp.g, pos); setp(gp.g, pos); bp.g.visible = !fixed; gp.g.visible = fixed; bp.smoke(1, t); gp.smoke(1, t); gp.g.scale.setScalar(1 + Math.max(0, 0.3 - (t - tf)) * (fixed ? 1.2 : 0)); sp.set([pos[0], pos[1] + 0.5, pos[2]], fixed ? Math.max(0, 1.3 - (t - tf) * 1.5) : 0, t, 1.2);
      M.pose(ps(SIT, idle(t, 1, 3), { rFwd: 48, lFwd: 48 }, hit([[tsd + 0.3, {}], [tsd + 0.6, { rUp: 140, lUp: 140, rFwd: -48, lFwd: -48 }]], t)));
      if (k === 1) faceCam(cam, q, hd(H), 0, { dist: 7.8, lens: 34, side: 0.5, up: 0.3, push: 0.7, look: -1.0 }); else C(cam, q, [-2.2, 7.0, 13.6], [-2.4, 6.6, 12.4], [-2.6, 3.9, -6], [-2.6, 3.9, -6], 21); }; },
  // 58 — "Yesterday I burned a pie. Old habits."
  //   Blocking: outside the diner, golden hour. Gwen (right) holds a smoking black pie at arm's length and grins like a kid caught out; Hugo (left) looks at it, looks at her, rolls his eyes — then nods at the sky: go on.
  //   Camera: two-shot, lens 23, slow push.
  (S, cam) => { const E = G(S, cam); const H = hugo(S, 'unimpressed', [-2.4, 0, -1.6], 30), Gw = gwen(S, 'cheese', [2.3, 0, -1.6], -24); const pie = pie37(S, { burnt: true }); E.key(0, 5, 7, 1.3);
    return (t, d) => { E.update(t); Gw.pose(ps(idle(t), { rFwd: 80, lFwd: 80, rUp: -12, lUp: -12 }, hit([[d * 0.5, {}], [d * 0.62, { bob: 0.08, tilt: 8 }]], t))); face(Gw, t, [[0, 'cheese'], [d * 0.7, 'eager']]); const m = mid(Gw); setp(pie.g, [m[0], m[1] + 0.1, m[2] + 0.4]); pie.smoke(1, t);
      H.pose(ps(idle(t, 1, 2), SLING, look(lookAt(H, m), 1 - sm(t, d * 0.3, d * 0.45)), look(lookAt(H, hd(Gw)), sm(t, d * 0.3, d * 0.45) * (1 - sm(t, d * 0.7, d * 0.85))), hit([[d * 0.7, {}], [d * 0.85, { nod: -22, rUp: 30, rFwd: 60 }]], t))); face(H, t, [[0, 'unimpressed'], [d * 0.4, 'eyeroll'], [d * 0.75, 'smirk']]);
      two(cam, t / d, 0, 4.0, -1.6, { dist: 18.5, lens: 23, push: 1.4 }); }; },
  // 59 — "I threw it as hard as I could."
  //   Blocking: Gwen winds up like a pitcher — knee up, arm right back, tongue out — and lets fly straight over the camera; the pie fills the lens for a frame. Hugo, behind her, follows it with his eyes, eyebrows climbing.
  //   Camera: low, close to the ground in front of her, lens 22; shake as the pie passes.
  (S, cam) => { const E = G(S, cam); const Gw = gwen(S, 'determined', [0.4, 0, 1.2], 0), H = hugo(S, 'stern', [-3.6, 0, -4.4], 20); const pie = pie37(S, { burnt: true }); E.key(1, 4, 9, 1.3);
    return (t, d) => { E.update(t); const t0 = Math.min(d * 0.55, d - 0.7); const h = pinky(Gw, 'R'); Gw.pose(ps(idle(t), hit([[0, { rFwd: 60 }], [t0 - 0.5, { rFwd: -30, rUp: 30, lLeg: 60, lean: -14, bodyTurn: -30 }], [t0 - 0.12, { rFwd: -60, rUp: 40, lLeg: 70, lean: -18, bodyTurn: -36 }], [t0 + 0.08, { rFwd: 150, rUp: 10, lLeg: -10, lean: 20, bodyTurn: 20 }], [t0 + 0.3, { rFwd: 40, lean: 26, bodyTurn: 30, rLeg: 30 }], [t0 + 0.7, { rFwd: 20, lean: 6 }]], t))); face(Gw, t, [[0, 'determined'], [t0 - 0.45, 'silly'], [t0, 'yell'], [t0 + 0.5, 'proud']]);
      const u = fly(pie.g, t, t0 + 0.02, 0.4, [h.x, h.y, h.z], [1.4, 9, 20], 2.5, 3); if (u < 0) { setp(pie.g, [h.x, h.y + 0.1, h.z]); pie.g.rotation.set(1.2, 0, 0); } pie.smoke(1, t);
      const ly = t > t0 ? [1.4, 12, 18] : hd(Gw); H.pose(ps(idle(t, 1, 2), SLING, look(lookAt(H, ly), 1))); face(H, t, [[0, 'stern'], [t0 + 0.2, 'eyebrow'], [t0 + 0.6, 'whoa']]);
      C(cam, t / d, [1.6, 1.4, 10.4], [1.4, 1.5, 9.6], [0.4, 4.2, 1.2], [0.4, 4.4, 1.2], 22); shake(cam, t, t0 + 0.2, 1.0); }; },
  // 60 — "Ninety minutes later…"
  //   Blocking: night on the plaza. Gwen and Hugo sit side by side on her plum couch under the stars with a mug each, the diner glowing behind them. Hugo is mid-story; Gwen laughs. Far behind, above the diner sign,
  //   a small dark dot climbs over the horizon and grows. Camera: slow push in, lens 24.
  (S, cam) => { const E = G(S, cam, { time: 'night' }); const co = couch37(S, 0x9a5ac8); setp(co, [0, 0, 0.2]); const Gw = gwen(S, 'haha', [-2.15, 0.35, 0.55], 8), H = hugo(S, 'chill', [2.15, 0.5, 0.55], -8); const m1 = mugOf(S, 0xd8362e), m2 = mugOf(S); const pie = pie37(S, { burnt: true }); allow(S, ['gwen', 'couch'], ['hugo', 'couch'], ['gwen', 'hugo']); E.key(0, 4.5, 8, 1.4, 0, 0xffd8a8);
    return (t, d) => { E.update(t); Gw.pose(ps(SIT, idle(t), { rFwd: 60, rUp: -8, bob: Math.abs(Math.sin(t * 9)) * 0.04 }, look(lookAt(Gw, hd(H)), 0.7))); H.pose(ps(SIT, idle(t, 1, 2), SLING, talk(t), { rFwd: 66 + Math.sin(t * 3) * 10, rUp: 10 }, look(lookAt(H, hd(Gw)), 0.5)));
      let p = pinky(Gw, 'R'); setp(m1, [p.x, p.y + 0.1, p.z + 0.2]); p = pinky(H, 'R'); setp(m2, [p.x, p.y + 0.1, p.z + 0.2]); const k = t / d; setp(pie.g, [1.5 - k * 1.2, lerp(6.5, 12.5, k), lerp(-60, -24, k * k)]); pie.g.scale.setScalar(2.2); pie.g.rotation.set(t * 5, 0, 0);
      C(cam, t / d, [0.9, 3.4, 19], [0.5, 3.6, 17], [0, 4.6, 0], [0, 4.6, 0], 23); }; },
  // 61 — "…it hit me in the back of the head."
  //   Blocking: (a) same couch: the pie arrives over the diner and smacks into the back of Gwen's head — she pitches forward, her mug flies; Hugo, without looking, takes a sip. (b) Close on Gwen: pie for a hat, smoke
  //   rising, perfectly blank. Camera: (a) front, lens 24, shake; (b) close-up lens 36.
  (S, cam) => { const E = G(S, cam, { time: 'night' }); const co = couch37(S, 0x9a5ac8); setp(co, [0, 0, 0.2]); const Gw = gwen(S, 'haha', [-2.15, 0.35, 0.55], 8), H = hugo(S, 'chill', [2.15, 0.5, 0.55], -8); const m1 = mugOf(S, 0xd8362e), m2 = mugOf(S); const ph = pieHat(S, Gw); ph.p.g.scale.setScalar(1.25); allow(S, ['gwen', 'couch'], ['hugo', 'couch'], ['gwen', 'hugo']); E.key(0, 4.5, 8, 1.4, 0, 0xffd8a8);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const th = 0.16; Gw.pose(ps(SIT, idle(t, 0.5), hit([[0, { rFwd: 60, rUp: -8 }], [th, { rFwd: 60, rUp: -8 }], [th + 0.1, { lean: 34, nod: 28, rFwd: 110, lFwd: 60, bob: -0.1 }], [th + 0.7, { lean: 2, nod: 0, rFwd: 30, lFwd: 30 }]], t))); face(Gw, t, [[0, 'haha'], [th, 'stunned'], [th + 0.6, 'blank']]);
      H.pose(ps(SIT, idle(t, 1, 2), SLING, hit([[th + 0.2, { rFwd: 66, rUp: 10 }], [th + 0.6, { rFwd: 122, rUp: -14, nod: -6 }], [th + 1.3, { rFwd: 122, rUp: -14, nod: -6 }], [th + 1.6, { rFwd: 66, rUp: 10 }]], t))); let p = pinky(H, 'R'); setp(m2, [p.x, p.y + 0.1, p.z + 0.2]);
      if (t < th) { const hh = headOf(Gw); setp(ph.p.g, arc([0.3, 12.5, -24], [hh.x, hh.y + 0.3, hh.z - 0.6], 0, t / th)); ph.p.g.rotation.set(t * 30, 0, 0); p = pinky(Gw, 'R'); setp(m1, [p.x, p.y + 0.1, p.z + 0.2]); } else { ph.set(t); const v = t - th; setp(m1, arc([-2.6, 3.6, 2.4], [-4.5, 0.2, 7], 3.5, clamp01(v / 0.7))); m1.rotation.set(v * 8, 0, v * 5); }
      if (k === 0) { C(cam, q, [0.5, 3.6, 17], [0.4, 3.6, 16.2], [0, 4.6, 0], [0, 4.4, 0], 23); shake(cam, t, th, 1.6); } else faceCam(cam, q, hd(Gw), 8, { dist: 7.4, lens: 36, side: 0.5, up: 0.3, push: 0.7, look: 0.1 }); }; },
  // 62 — "Hugo says I'm improving."
  //   Blocking: (a) two-shot on the couch: Hugo, still not looking, holds up a little scorecard: 7. Gwen, pie on her head, turns to it and beams. (b) Pull back and up into space: the tiny planet, its lights, one more
  //   piece of trash sailing round it. Camera: (a) front lens 24; (b) space pull-back lens 28.
  (S, cam) => { const E = G(S, cam, { time: 'night' }); spaceLight(S, 20, 30, 0.9); const co = couch37(S, 0x9a5ac8); setp(co, [0, 0, 0.2]); const Gw = gwen(S, 'blank', [-2.15, 0.35, 0.55], 8), H = hugo(S, 'chill', [2.15, 0.5, 0.55], -8); const ph = pieHat(S, Gw); ph.p.g.scale.setScalar(1.25); const sc = tag37(S, ['7'], 2.4); allow(S, ['gwen', 'couch'], ['hugo', 'couch'], ['gwen', 'hugo']); E.key(0, 4.5, 8, 1.4, 0, 0xffd8a8);
    const tr = new THREE.Mesh(new THREE.SphereGeometry(1.2, 10, 8), new THREE.MeshStandardMaterial({ color: 0xffd060, emissive: 0xffb040, emissiveIntensity: 1.2 })); S.add(tr);
    return (t, d) => { const [k, q] = seg(t, d, [0.6]); E.update(t); ph.set(t); H.pose(ps(SIT, idle(t, 1, 2), SLING, hit([[0, { rFwd: 60 }], [d * 0.14, { rUp: 172, rFwd: 6 }]], t), { nod: -4 })); face(H, t, [[0, 'chill'], [d * 0.3, 'smirk']]); const p = pinky(H, 'R'); setp(sc, [p.x, p.y + 1.7, p.z + 0.1]); sc.rotation.z = Math.sin(t * 3) * 0.05;
      Gw.pose(ps(SIT, idle(t), { rFwd: 30, lFwd: 30 }, { turn: sml([[d * 0.12, 0], [d * 0.3, 44], [d * 0.48, 10]], t), bob: t > d * 0.3 ? Math.abs(Math.sin(t * 9)) * 0.05 : 0 })); face(Gw, t, [[0, 'blank'], [d * 0.32, 'beam']]); tr.position.copy(E.orbit(0.1 + t * 0.12, 10, 30, 40));
      if (k === 0) C(cam, q, [0.6, 3.8, 17], [0.4, 3.8, 15.6], [0, 4.8, 0], [0, 4.8, 0], 23); else { S.userData.creep = 0; space(cam, q, [6, 26, 60], [14, 30, 215], 28, [0, -30, 0]); } }; },
];
