// Episode 069 — I Chased a Present All Night — lines 21–39: the pond, the rooftops, the trap, dawn, the tackle (= the hook), the tag, Doug.
import * as THREE from 'three';
import { idle, walk, run, D, hit, talk, lookAt, anticipate, POSES, HUG, herd69, gift69, basket69, cookie69, mug69 } from '../../engine/kit.js';
import { TW, W69, hillY69, C, mk, russ, doug, bell, wendy, parent, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hw, hn, sml, shake, look, face, hand, hold, hold2, allow, rel, camAt, go, runTo, giftTo, setG, goldBox, greenBox, box,
  sparks, puff, motes, flash, SITP, CHEER, GRAB, prone, supine } from './common.js';

const N = (S, cam, O, o = {}) => TW(S, cam, O, { time: 'night', ...o });
const DW = (S, cam, O, o = {}) => TW(S, cam, O, { time: 'dawn', ...o });
const mesh = (g, m) => { const o = new THREE.Mesh(g, m); o.castShadow = true; return o; };
const mat = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.7, ...o });
const P = rel(W69.pond), Rf = rel(W69.roofs), RY = W69.ridge;
const soot = (A, k = 1) => { A.faceMat.color.setRGB(1 - 0.42 * k, 1 - 0.46 * k, 1 - 0.46 * k); };
const TR = rel(W69.trap), MOUND = [5.6, 0, -1.2];
// the trap: an upturned laundry basket hinged on its back rim, a stick, a cookie, a string to the snow mound
const trap = (S) => { const pv = new THREE.Group(); pv.position.set(...TR(0, 0, -1.9)); S.add(pv); const bk = basket69(); bk.rotation.x = Math.PI; bk.position.set(0, 2.2, 1.9); pv.add(bk); const stick = mesh(new THREE.BoxGeometry(0.14, 2.3, 0.14), mat(0x8a5a2a)); S.add(stick); const ck = cookie69(1.5); S.add(ck);
  const a = new THREE.Vector3(...TR(0.2, 0.3, 1.8)), b = new THREE.Vector3(...TR(MOUND[0] - 0.4, 1.5, MOUND[2] + 0.6)); const st = mesh(new THREE.CylinderGeometry(0.035, 0.035, 1, 5), mat(0xfbf6ee)); st.position.copy(a).add(b).multiplyScalar(0.5); st.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); S.add(st); const len = a.distanceTo(b);
  const md = mesh(new THREE.SphereGeometry(3, 18, 12), mat(0xf2f6ff, { roughness: 1 })); md.position.set(...TR(MOUND[0], -0.9, MOUND[2])); md.scale.set(1.3, 0.75, 0.9); md.receiveShadow = true; S.add(md);
  return { pv, bk, stick, ck, st, set(open, sk = 1, strK = 1, ckK = 1) { pv.rotation.x = -0.62 * open; pv.visible = open > -0.5; stick.visible = sk > 0.02; stick.position.set(...TR(0.2, 1.15 * sk, 1.75)); stick.scale.y = Math.max(0.02, sk); st.scale.y = Math.max(0.001, len * strK); st.visible = strK > 0.02; ck.visible = ckK > 0; ck.position.set(...TR(0, 0.02, 0)); } }; };

// 34 — I tackled a Christmas present. In front of everyone.   (also line 1, the HOOK: from 0.1 s, Russ already in the air above the box)
//   Blocking: dawn on the frozen creek below the old bridge. (a) The gold box lies on its back on the ice, legs kicking. Russ comes down out of the pink sky on top of it: a burst of snow and ice, a white flash, and the two of them
//   slide and slowly spin across the ice, Russ hugging the box. (b) Reverse: seven parents line the bridge parapet above, mouths open; Doug, in the middle, sips cocoa. One slow clap.
//   Camera: (a) low side-on from the ice, the bridge and the sun behind, tracking the slide with a shake on the hit (lens 24); (b) low oblique up at the bridge (lens 20). COLOUR: the gold box = gold sparks.
export const TACKLE = (S, cam) => { const E = DW(S, cam, W69.slip); const g = goldBox(S); const A = russ(S, 'yell', [216, 4, 237.8], 90); const pf = puff(S, 28), sp = sparks(S, 0xffd040, 50), ic = sparks(S, 0xe8f6ff, 60), fl = flash(S, cam);
  const xs = [207, 211.4, 215.8, 220.2, 224.6, 229, 233.4]; const Cr = xs.map((x, i) => i === 3 ? doug(S, 'smug', [x, W69.deck + 0.25, 213.6], 0) : parent(S, i + 3, 'stunned', [x, W69.deck + 0.25, 213.6], 0)); const mg = mug69(0xfafafa); S.add(mg); E.key(226, 5, 250, 3.2); E.key(217, 12, 223, 4.5, 1); allow(S, ['russ', '*']);
  return (t, d) => { E.U(t); const cut = d * 0.5, T = 0.38;
    Cr.forEach((c, i) => { if (i === 3) { const sip = t > cut ? sm(t, cut + 0.5, cut + 0.9) : 0; c.pose(ps(idle(t, 1, i), { rFwd: 62 + 50 * sip, rUp: -8, nod: -10 * sip })); const h = hand(c, 'R'); mg.position.set(h[0], h[1] - 0.2, h[2] + 0.1); } else { const clap = i === 5 && t > cut + 0.6 ? Math.abs(Math.sin((t - cut) * 5)) : 0; c.pose(ps(idle(t, 1, i), { lean: 10, nod: 12, turn: (220 - xs[i]) * 1.2 }, i === 5 ? { rFwd: 60, lFwd: 60, rUp: -20 + clap * 14, lUp: -20 + clap * 14 } : i % 2 ? { rFwd: 110, rUp: 10 } : {})); face(c, t, [[0, i % 2 ? 'whoa' : 'gasp'], [T + 0.1 + i * 0.05, 'stunned']]); } });
    const sl = t < T ? 0 : 7.5 * (1 - Math.exp(-(t - T) * 2.2)); const bx = W69.slip[0] + sl; const ry = 90 + sl * 34, dx = Math.sin(ry * D), dz = Math.cos(ry * D); setG(g, bx + 2.1 * dx, 1.2, 238 + 2.1 * dz, ry); g.rotation.order = 'YXZ'; g.rotation.x = -Math.PI / 2; g.userData.anim(t, { run: t < T ? 26 : 8, eye: t < T ? 1.6 : 0.5 });
    if (t < T) { const u = t / T; place(A, lerp(214.4, bx - 3, u), lerp(6.4, 3.0, u * u), 238, 90); prone(A, 0.92); A.pose({ rUp: 60, lUp: 60, rFwd: 70, lFwd: 70, nod: -40, rLeg: -14, lLeg: 10 }); }
    else { place(A, bx - 3 * dx, 3.0, 238 - 3 * dz, ry); prone(A, 1); A.pose(ps(HUG, { nod: -46, rLeg: Math.sin(t * 9) * 8, lLeg: -Math.sin(t * 9) * 8 })); }
    face(A, t, [[0, 'yell'], [T + 0.12, 'wince'], [T + 0.7, 'gleeful']]);  sp(t, [W69.slip[0], 1.6, 238], T, 11, 0.8, 0.6); ic(t, [W69.slip[0], 0.6, 238], T, 9, 0.9, 0.45); fl(t, T);
    if (t < cut || S.userData.hook) { C(cam, 0, [bx + 1.6, 1.6, 250.6], [0, 0, 0], [bx - 0.9, 2.7, 238], [0, 0, 0], 24); shake(cam, t, T, 1.4, 0.6); }
    else { const u = (t - cut) / (d - cut); C(cam, u, [209, 9.6, 233], [210, 10, 231], [220.6, 10.6, 214], [220.4, 10.8, 214], 34); } }; };

export const SHOTS_B = [
  // 21 — Across the frozen pond. I can't skate.
  //   Blocking: the pond. The gold box glides out across the ice, upright and smug. Russ runs onto the ice after it; at 1.0 s both feet go, his arms windmill and he lands flat on his back and slides.
  //   PLANT: a tiny green box trots into the bottom of the frame behind him. Camera: high-ish wide from the bank, pushing after him (lens 24).
  (S, cam) => { const E = N(S, cam, W69.pond); const K = camAt(cam, W69.pond); const g = goldBox(S), gr = greenBox(S); const A = russ(S, 'yell', P(8, 0, 42), 190); const ic = sparks(S, 0xe8f6ff, 40); E.key(...P(10, 7, 40), 2.6);
    return (t, d) => { E.U(t); const T = 0.95; const gp = go(t, P(4.5, 0, 29), P(-7, 0, 4), -0.3, d + 0.6); setG(g, gp[0], 0, gp[2], gp[3] + Math.sin(t * 2) * 14); g.userData.anim(t, { eye: 0.3, lean: -0.12 });
      if (t < T) { runTo(A, t, P(8.5, 0, 43), P(5.4, 0, 29), 0, T, { extra: { rFwd: 50, lFwd: 50 } }); supine(A, 0); } else { const u = t - T, k = sm(u, 0, 0.3); place(A, ...P(5.4 - u * 1.2, 0.6 * k, 29 - (1 - Math.exp(-u * 1.6)) * 8), 190 + u * 30); supine(A, k); A.pose(k < 0.95 ? { rUp: 90 + Math.sin(u * 30) * 60, lUp: 90 - Math.sin(u * 30) * 60, rLeg: 60 * k, lLeg: 30 * k } : { rUp: 70, lUp: 70, rLeg: 40 + Math.sin(u * 8) * 10, lLeg: 20 }); }
      face(A, t, [[0, 'yell'], [T, 'terror'], [T + 0.5, 'ko']]); ic(t, P(5.2, 0.3, 27), T + 0.3, 6, 0.7, 0.4); shake(cam, t, T + 0.3, 0.5, 0.4);
      const m = giftTo(gr, t, P(11.4, 0, 46), P(9.4, 0, 38.5), 0.9, d + 0.2, { tagK: 1 }); gr.userData.anim(t, { run: m ? 20 : 0, eye: 1, tagK: 1 }); gr.visible = t > 0.9;
      K(t / d, [14.5, 4.6, 48], [12.5, 4.2, 44], [3, 1.8, 26], [1, 1.6, 20], 24); }; },
  // 22 — It could. It did a little spin.
  //   Blocking: the gold box in the middle of the ice does a slow, perfect pirouette on one leg, eyes closed, a spray of ice off its toe. Behind it Russ slides past on his stomach, spinning, completely out of control.
  //   Camera: low medium on the box, slow orbit (lens 30). COLOUR: ice-blue spray = the pond.
  (S, cam) => { const E = N(S, cam, W69.pond); const K = camAt(cam, W69.pond); const g = goldBox(S); const A = russ(S, 'terror', P(14, 0.6, -3), 0); const ic = sparks(S, 0xe8f6ff, 30), mo = motes(S, 0xcfeaff, 24); E.key(...P(-1, 5, 14), 2.6);
    return (t, d) => { E.U(t); const sp = sm(t, 0.4, d - 0.2); setG(g, ...P(-4, 0, 5), 20 + sp * 720); g.userData.anim(t, { eye: 0.15, hop: Math.sin(clamp01((t - d + 0.5) / 0.4) * Math.PI) * 0.6 }); g.userData.legL.rotation.z = -0.9 * sm(t, 0.3, 0.6); mo(t, P(-4, 0.2, 5), sp > 0 && sp < 1 ? 1 : 0, 2.2, 1.6, 0.26); ic(t, P(-4, 0.3, 5), d - 0.12, 5, 0.5, 0.4);
      place(A, ...P(15 - t * 11, 0.6, -4 - t * 0.6), t * 140); prone(A, 1); A.pose({ rUp: 150, lUp: 150, nod: -50, rLeg: Math.sin(t * 12) * 20, lLeg: -Math.sin(t * 12) * 20 }); face(A, t, [[0, 'terror']]);
      K(t / d, [0, 2.3, 16.5], [-2.2, 2.6, 14.6], [-3.6, 2.0, 5], [-3.8, 2.1, 5], 30); }; },
  // 23 — Doug slid past me. Backwards. Waving.
  //   Blocking: Russ lies on his stomach on the ice in the foreground, chin up, unimpressed. Doug glides past behind him BACKWARDS — facing us, one leg lifted, waving, grinning — and away across the pond.
  //   Camera: low from the ice past Russ's head to Doug, panning with him (lens 28).
  (S, cam) => { const E = N(S, cam, W69.pond); const K = camAt(cam, W69.pond); const A = russ(S, 'unimpressed', P(-3.4, 0.6, 13), 90); const Dg = doug(S, 'smug', P(-10, 0, 8), -30); E.key(...P(2, 5, 20), 2.8);
    return (t, d) => { E.U(t); prone(A, 1); const dp = lerp3(P(-10, 0, 8.4), P(13, 0, -4.5), sm(t, -0.3, d + 0.5)); place(Dg, dp[0], dp[1], dp[2], -32 + Math.sin(t * 2) * 5); Dg.pose(ps(idle(t), { rUp: 138 + Math.sin(t * 10) * 16, tilt: -6, lLeg: -34, lean: -4, lUp: 30 })); face(Dg, t, [[0, 'smug'], [d * 0.5, 'cheese']]);
      A.pose(ps({ rUp: 120, lUp: 120, nod: -62 }, { turn: -lerp(40, -10, sm(t, 0, d)) })); face(A, t, [[0, 'unimpressed'], [d * 0.7, 'grumpy']]);
      const k = sm(t, 0, d); K(0, [3 + k * 1.5, 1.9, 24.5], [0, 0, 0], [-0.6 + k * 3.6, 2.5, 8], [0, 0, 0], 28); }; },
  // 24 — Up a ladder. Over the rooftops.
  //   Blocking: (a) the ladder at the end of the row: the box hops up it rung by rung, Russ climbs three rungs below. PLANT: the little green box at the foot of the ladder, hopping at the first rung.
  //   (b) Wide from the street: two small silhouettes sprint along the snowy ridge line in front of the huge moon — box first, Russ after. Camera: (a) low, tilting up the ladder (lens 24); (b) low wide, lots of sky (lens 22) — SCALE + SKY shot.
  (S, cam) => { const E = N(S, cam, W69.roofs, { area: 80 }); const K = camAt(cam, W69.roofs); const g = goldBox(S), gr = greenBox(S); const A = russ(S, 'determined', Rf(-51, 0, 0.6), 90); E.key(...Rf(-58, 9, 14), 3); allow(S, ['russ', '*']);
    return (t, d) => { E.U(t); const cut = d * 0.46;
      if (t < cut) { const u = t / cut; const gy = 8 + u * 9, ay = 1 + u * 7.5; const lx = y => -51 + y * 0.13; setG(g, ...Rf(lx(gy) - 0.4, gy + Math.abs(Math.sin(t * 12)) * 0.5, 0.6), 90); g.userData.anim(t, { run: 14, eye: 1.2, lean: -0.5 }); place(A, ...Rf(lx(ay) - 1.0, ay, 0.6), 90); A.pose({ rUp: 0, lUp: 0, rFwd: 120 + Math.sin(t * 10) * 34, lFwd: 120 - Math.sin(t * 10) * 34, rLeg: 30 + Math.sin(t * 10) * 30, lLeg: 30 - Math.sin(t * 10) * 30, nod: -30 }); face(A, t, [[0, 'determined']]);
        setG(gr, ...Rf(-53.6, Math.abs(Math.sin(t * 7)) * 0.7, 2.2), 70); gr.userData.anim(t, { eye: 1.2, lookY: 1, tagK: 1 }); K(u, [-54.6, 3.4, 12.4], [-54, 7, 11.8], [-51.5, 6, 0.6], [-50.6, 11.5, 0.6], 24); }
      else { const u = (t - cut) / (d - cut); gr.visible = false; const gx = -7 + u * 15, ax = -19 + u * 14; const gapHop = x => { const m = ((x + 10) % 20 + 20) % 20; return m < 2.2 || m > 17.8 ? 1.0 * Math.cos((m < 2.2 ? m : m - 20) / 2.2 * Math.PI / 2) : 0; };
        setG(g, ...Rf(gx, RY + gapHop(gx), 0), 90); g.userData.anim(t, { run: 24, eye: 1.2 }); place(A, ...Rf(ax, RY + gapHop(ax), 0), 90); A.pose(ps(walk(t, 2.0, 46), { lean: 12, rFwd: 40, lFwd: 40 })); K(u, [-8, 6.5, 35], [-4, 7.5, 32.5], [-7, 19, 0], [-3.4, 19.8, 0], 26); } }; },
  // 25 — It jumped a chimney. I found one, too. From the inside.
  //   Blocking: (a) roof level: the box sprints the ridge and sails over a brick chimney in one clean arc. (b) The next chimney, the wide one: Russ is wedged in it up to the armpits, sooty, arms out on the rim, staring at nothing;
  //   a soot cloud drifts up. The gold box waits on the ridge beside him. PLANT: the green box hauls itself onto the ridge behind him. Camera: (a) side-on at ridge height, trucking (lens 26); (b) front medium, slow push (lens 24).
  (S, cam) => { const E = N(S, cam, W69.roofs, { area: 80 }); const K = camAt(cam, W69.roofs); const g = goldBox(S), gr = greenBox(S); const A = russ(S, 'yell', Rf(6, RY, 0), 90); const sootP = puff(S, 22, 0x2a2a30); E.key(...Rf(30, 24, 16), 3.4); allow(S, ['russ', '*']);
    return (t, d) => { E.U(t); const cut = d * 0.4;
      if (t < cut) { const u = t / cut; const gx = 14 + u * 17; const j = clamp01((gx - 18.4) / 7.6); setG(g, ...Rf(gx, RY + (j > 0 && j < 1 ? Math.sin(j * Math.PI) * 5 : 0), 0), 90); g.userData.anim(t, { run: j > 0 && j < 1 ? 0 : 24, eye: 1.3, lean: j > 0 && j < 1 ? -0.3 : 0 }); if (j > 0 && j < 1) { g.userData.legR.rotation.x = 1.0; g.userData.legL.rotation.x = -1.0; }
        place(A, ...Rf(1 + u * 14, RY, 0), 90); A.pose(ps(walk(t, 1.9, 46), { lean: 12, rFwd: 50, lFwd: 50 })); soot(A, 0); gr.visible = false; K(u, [19, RY + 2.6, 27], [23, RY + 3, 24.5], [18, RY + 2.6, 0], [23.5, RY + 3, 0], 26); }
      else { const u = t - cut, n = d - cut; place(A, ...Rf(40, RY - 0.65, 0), 6); soot(A, 1); A.pose(ps(idle(t, 0.6, 1), { rUp: 84, lUp: 84, rFwd: 8, lFwd: 8 }, { turn: sml([[n * 0.45, 0], [n * 0.62, 34]], u) })); face(A, u, [[0, 'blank'], [n * 0.5, 'flat'], [n * 0.8, 'grumpy']]); sootP(u, Rf(40, RY + 3.4, 0), 0.02, 4, 1.6);
        setG(g, ...Rf(44.4, RY, 0.3), -60); g.userData.anim(t, { eye: 0.9, lookX: 0.6, hop: Math.abs(Math.sin(t * 5)) * 0.12 }); gr.visible = true; const gy = sm(u, n * 0.25, n * 0.6); setG(gr, ...Rf(35.3, RY - 1.6 + gy * 1.6, 0.6 - (1 - gy) * 1.2), 50); gr.userData.anim(t, { run: gy < 1 ? 16 : 0, eye: 1, pant: gy >= 1 ? 1 : 0, tagK: 1 });
        K(u / n, [40.6, RY + 3.6, 15], [40.4, RY + 3.9, 13], [40, RY + 3.3, 0], [40, RY + 3.5, 0], 24); } }; },
  // 26 — Two o'clock. I needed a plan.
  //   Blocking: Main Street, empty. Russ, still sooty, sits on a snowy bench, elbows on knees, chin on his fist. On "plan" his head comes up and one finger with it.
  //   Camera: front medium from the road, push in on the idea (lens 32). Cool street, one warm lamp.
  (S, cam) => { const E = N(S, cam, W69.main); const A = russ(S, 'grumpy', [242, 0.35, 22], 180); soot(A, 0.8); const sp = sparks(S, 0xffe070, 18); E.key(241, 5, 13, 2.6);
    return (t, d) => { E.U(t); const k = hn([[d * 0.55, 0], [d * 0.78, 1]], t); A.pose(ps(idle(t, 1, 1), SITP, { rFwd: 96 - 30 * k, rUp: -18 + 150 * k, lFwd: 40, nod: 18 - 26 * k, lean: 16 - 14 * k })); face(A, t, [[0, 'grumpy'], [d * 0.35, 'thinking'], [d * 0.62, 'eager']]); sp(t, [242.6, 6.8, 21.4], d * 0.66, 4, 0.5, 0.4);
      C(cam, t / d, [236, 4.0, 13.2], [237.2, 4.3, 14.8], [242, 3.7, 22], [242, 4.0, 22], 32); }; },
  // 27 — A cookie. A string. A laundry basket.
  //   Blocking: under the giant tree. Three beats, one per word: a cookie drops onto the snow and bounces; a stick stands up and a string unrolls to a snow mound; a laundry basket tips down onto the stick. Russ's eyes rise over the mound.
  //   Camera: ground-level close-up of the trap, the tree lights behind, small push (lens 30).
  (S, cam) => { const E = N(S, cam, W69.trap); const T = trap(S); const A = russ(S, 'sly', TR(MOUND[0] + 0.6, -3.4, MOUND[2] - 1.6), -20); soot(A, 0.6); const pf = puff(S, 10); E.key(...TR(-2, 3, 9), 2.4);
    return (t, d) => { E.U(t); const b1 = d * 0.1, b2 = d * 0.4, b3 = d * 0.72; T.set(t > b3 ? hn([[b3, 2.2], [b3 + 0.28, 1]], t) : -1, sm(t, b2, b2 + 0.15), sm(t, b2 + 0.1, b2 + 0.5), t > b1 - 0.2 ? 1 : 0); T.ck.position.y = Math.max(0.02, t < b1 ? (b1 - t) * 18 : Math.abs(Math.sin((t - b1) * 14)) * Math.exp(-(t - b1) * 6) * 0.7); pf(t, TR(0, 0.1, 0), b1, 2, 0.6);
      place(A, ...TR(MOUND[0] + 0.6, -3.5 + sm(t, b2 + 0.3, b3) * 1.5, MOUND[2] - 1.6), -24); A.pose(idle(t)); face(A, t, [[0, 'sly']]);
      C(cam, t / d, TR(-1.6, 1.3, 9.6), TR(-1, 1.5, 8.2), TR(1.4, 1.3, 0), TR(1.6, 1.4, 0), 30); }; },
  // 28 — I caught Doug.
  //   Blocking: Doug squats at the trap eating the cookie. The stick flies, the basket drops over his head and shoulders like a lampshade. Russ springs up from the mound, arms high — and sees who it is.
  //   Camera: medium two-shot, jolt on the drop (lens 24).
  (S, cam) => { const E = N(S, cam, W69.trap); const T = trap(S); const Dg = doug(S, 'happy', TR(0, -1.5, 0.2), 14); const A = russ(S, 'sly', TR(MOUND[0] + 0.6, -2, MOUND[2] - 1.6), -24); soot(A, 0.6); const pf = puff(S, 14); E.key(...TR(1, 4, 10), 2.6); allow(S, ['doug', '*'], ['russ', '*']);
    return (t, d) => { E.U(t); const T0 = 0.22, k = sm(t, T0, T0 + 0.14); T.set(1, 1, 1, 0); T.stick.position.set(...TR(0.2 - k * 5, 1.15 + k * 3 - k * k * 2, 1.75 + k * 3)); T.stick.rotation.z = k * 5; T.stick.visible = k < 0.98; T.pv.rotation.x = -0.85 * (1 - k); T.pv.position.set(...TR(0, 1.05 + (1 - k) * 1.0, -1.9));
      Dg.pose(ps(idle(t, 1, 2), { rLeg: 96, lLeg: 96, rFwd: 118, rUp: -14, lean: 8 }, t > T0 + 0.5 ? { nod: Math.sin(t * 11) * 3 } : {})); pf(t, TR(0, 0.2, -1), T0 + 0.12, 1.6, 0.5); shake(cam, t, T0 + 0.12, 0.5, 0.3);
      const up = hn([[T0 + 0.2, 0], [T0 + 0.5, 1]], t); place(A, ...TR(MOUND[0] + 0.6, -2 + up * 2, MOUND[2] - 1.6), -24); A.pose(ps(idle(t), { rUp: 150 * up * (1 - sm(t, d * 0.78, d * 0.95)), lUp: 150 * up * (1 - sm(t, d * 0.78, d * 0.95)) }, look(lookAt(A, TR(0, 3, 0)), 0.5))); face(A, t, [[0, 'sly'], [T0 + 0.2, 'gleeful'], [d * 0.8, 'flat']]);
      C(cam, t / d, TR(1.6, 3.2, 15), TR(2, 3.4, 13.4), TR(2.9, 2.6, 0), TR(2.9, 2.8, 0), 24); }; },
  // 29 — "Nice trap, Russ."
  //   Blocking: Doug tips the basket back off his face with one finger, still chewing the cookie, entirely pleased with himself.
  //   Camera: 3/4 close-up, slow push (lens 36).
  (S, cam) => { const E = N(S, cam, W69.trap); const T = trap(S); const Dg = doug(S, 'smug', TR(0, -1.5, 0.2), 14); const ck = cookie69(1.3); S.add(ck); E.key(...TR(1.5, 4, 8), 2.8); allow(S, ['doug', '*']);
    return (t, d) => { E.U(t); const k = sm(t, 0.05, 0.4); T.set(0, 0, 1, 0); T.pv.position.set(...TR(0, 1.05 + k * 0.5, -1.9 - k * 0.2)); T.pv.rotation.x = -0.75 * k; Dg.pose(ps(idle(t, 1, 2), { rLeg: 96, lLeg: 96, lFwd: 130 * k, lUp: 10, rFwd: 112, rUp: -12, lean: 6 }, talk(t, 1))); face(Dg, t, [[0, 'smug'], [d * 0.6, 'cocky']]); const h = hand(Dg, 'R'); ck.position.set(h[0], h[1] + 0.1, h[2] + 0.25); ck.rotation.x = 1.2;
      faceCam(cam, t / d, hw(Dg), 14, { dist: 7.4, lens: 36, side: 1.6, up: 0.1, push: 0.9 }); }; },
  // 30 — Four o'clock. Five o'clock. My legs were done. So were the shoes.
  //   Blocking: (a) wide on Pine Street, empty and blue: Russ shuffles after the gold box, which strolls ahead and stops to look back at him. PLANT: the green box plods along a few steps behind him. (b) Front: his knees wobble, his arms hang.
  //   (c) Ground level: the orange shoes drag through the snow, steaming, one sole flapping. Camera: (a) wide side-on (lens 22); (b) front medium, backing away (lens 30); (c) low close-up, the callback to line 13 (lens 34).
  (S, cam) => { const E = N(S, cam, W69.pine, { area: 80 }); const A = russ(S, 'exhausted', [-6, 0, 15], 90); const g = goldBox(S), gr = greenBox(S); const sole = mesh(new THREE.BoxGeometry(1.0, 0.1, 1.1), mat(0x2a2a30)); A.legR.add(sole); sole.geometry.translate(0, 0, 0.55); sole.position.set(0, -2.02, -0.5); const st = puff(S, 10, 0xdfe8ff), st2 = puff(S, 10, 0xdfe8ff); E.key(2, 5, 26, 2.2);
    return (t, d) => { E.U(t); const c1 = d * 0.36, c2 = d * 0.68; const ax = -7 + t * 1.5; place(A, ax, 0, 15, 90); const wob = t > c1 ? 1 : 0.4; A.pose(ps(walk(t, 0.55, 20), { lean: 16, nod: 16, rUp: 4, lUp: 4, bodyTilt: Math.sin(t * 4.4) * 7 * wob, bob: -0.12 * wob - Math.abs(Math.sin(t * 4.4)) * 0.1 * wob })); face(A, t, [[0, 'exhausted'], [c1 + 0.6, 'drowsy'], [c2, 'exhausted']]); sole.rotation.x = 0.25 + Math.abs(Math.sin(t * 4.4)) * 0.7;
      const stop = sm(t, c1 * 0.4, c1 * 0.6); const gx = ax + 6.4 + (1 - stop) * (t - c1 * 0.5) * 0.4; setG(g, gx, 0, 15.3, 90 - stop * 150); g.userData.anim(t, { run: stop < 0.5 ? 9 : 0, eye: 0.8, lookY: 0.2, hop: stop > 0.9 ? Math.abs(Math.sin(t * 6)) * 0.14 : 0 }); setG(gr, ax - 4.8, 0, 14.6, 90); gr.userData.anim(t, { run: 17, eye: 0.8, tagK: 1, pant: 0.5 });
      if (t < c1) C(cam, t / c1, [-4, 3.2, 33.6], [-2.4, 3.1, 32.6], [ax + 0.8, 2.6, 15], [ax + 0.8, 2.6, 15], 20);
      else if (t < c2) { const u = (t - c1) / (c2 - c1); C(cam, u, [ax + 9, 3.2, 17], [ax + 9.6, 3.5, 16.8], [ax, 3.7, 15], [ax, 3.9, 15], 30); g.visible = false; }
      else { const u = (t - c2) / (d - c2); g.visible = false; st(t, [ax - 0.4, 0.3, 14.4], c2 + 0.1, 1.0, 1.0); st2(t, [ax - 0.2, 0.3, 14.2], c2 + 0.6, 1.0, 1.0); C(cam, u, [ax + 4.4, 0.8, 19.6], [ax + 4.6, 0.9, 19], [ax + 0.6, 0.7, 15], [ax + 0.8, 0.7, 15], 34); } }; },
  // 31 — The sky was going pink. Sunrise.
  //   Blocking: DAWN. The road by the frozen creek, the old stone bridge black against a pink sky and a low sun. Russ, tiny, limps along the road after the tiny gold box; two parents walk home the other way hugging their presents. Long shadows.
  //   Camera: high wide, slow crane down (lens 20) — SCALE + SKY shot, toward the sun. The colour temperature flips from blue to pink here.
  (S, cam) => { const E = DW(S, cam, [190, 0, 232], { area: 70 }); const A = russ(S, 'exhausted', [186, 0, 232], 90); const g = goldBox(S); const P1 = parent(S, 3, 'happy', [190, 0, 236], -90), P2 = parent(S, 8, 'beam', [198, 0, 228.5], -90); const b1 = box(S, 1), b2 = box(S, 3);
    return (t, d) => { E.U(t); place(A, 190 + t * 1.8, 0, 231, 90); A.pose(ps(walk(t, 0.6, 22), { lean: 16, nod: 12, bodyTilt: Math.sin(t * 4.8) * 7 })); setG(g, 199 + t * 2.4, 0, 229.6, 90); g.userData.anim(t, { run: 12, eye: 0.9 });
      [[P1, b1, 203 - t * 3.0, 225], [P2, b2, 211 - t * 3.0, 228.4]].forEach(([p, b, x, z], i) => { place(p, x, 0, z, -90); p.pose(ps(walk(t + i, 0.9, 26), HUG, { rFwd: -20, lFwd: -20 })); const h = hand(p, 'R'), h2 = hand(p, 'L'); b.position.set((h[0] + h2[0]) / 2 - 0.2, (h[1] + h2[1]) / 2 - 0.9, (h[2] + h2[2]) / 2); b.rotation.y = -Math.PI / 2; b.userData.anim(t, { eye: 0.15 }); });
      C(cam, t / d, [175, 3.4, 241.5], [176.4, 3.0, 240.6], [198, 6.5, 217], [198.6, 6, 217], 22); }; },
  // 32 — Then, by the old bridge, it slipped.
  //   Blocking: the gold box runs out onto the creek ice below the bridge; its feet shoot out, it whirls twice and goes over onto its back, legs pedalling the air.
  //   Camera: low on the ice, the bridge arch and sun behind, push in (lens 26).
  (S, cam) => { const E = DW(S, cam, W69.slip); const g = goldBox(S); const ic = sparks(S, 0xe8f6ff, 40); E.key(226, 4, 250, 2.6);
    return (t, d) => { E.U(t); const T = d * 0.4, T2 = d * 0.72; g.rotation.order = 'YXZ';
      if (t < T) { giftTo(g, t, [205, 0, 236], [217, 0, 237.6], 0, T, { eye: 1.2 }); g.rotation.x = 0; } else { const u = clamp01((t - T) / (T2 - T)); const over = sm(t, T2 - 0.1, T2 + 0.15); setG(g, lerp(217, 222, 1 - (1 - u) * (1 - u)), 1.2 * over, lerp(237.6, 238, u), 90 + u * 700); g.rotation.x = -Math.PI / 2 * over; g.userData.anim(t, { run: over > 0.5 ? 26 : 0, eye: 1.7 }); if (over < 0.5) { g.userData.legR.rotation.x = 1.2; g.userData.legL.rotation.x = -0.9; } }
      ic(t, [217.5, 0.3, 237.6], T, 7, 0.7, 0.45); shake(cam, t, T2 + 0.1, 0.5, 0.3); C(cam, t / d, [227, 1.5, 252.5], [225.6, 1.8, 249.5], [216, 1.8, 238], [221.4, 1.6, 238], 26); }; },
  // 33 — I jumped.
  //   Blocking: from the ice, looking up: Russ in mid-air, flat out, arms reaching, scarf streaming, mouth wide open, the pink sky and the sun behind him.
  //   Camera: very low hero angle, slow-motion drift (lens 22) — toward the sun.
  (S, cam) => { const E = DW(S, cam, W69.slip); const A = russ(S, 'yell', [212, 4, 237.6], 90); E.key(220, 2, 246, 3.4); E.key(214, 3, 244, 2, 1);
    return (t, d) => { E.U(t); const u = t / d; place(A, 211 + u * 3.2, 4.2 + Math.sin(u * 2.2) * 1.6, 237.6, 90); prone(A, 0.5 + u * 0.4); A.pose({ rUp: 40, lUp: 40, rFwd: 100, lFwd: 100, nod: -40, rLeg: -24 + u * 10, lLeg: 16 });
      C(cam, u, [219.5, 0.9, 244.6], [219, 1.1, 244], [213, 5.6, 237.6], [214.4, 6, 237.6], 22); }; },
  TACKLE,
  // 35 — I turned the tag around.
  //   Blocking: the two of them sitting on the ice. Russ's hand comes in and turns the tag the right way up: the string hole swings from the bottom of the card to the top.
  //   Camera: macro on the tag, his fingers in frame (lens 46).
  (S, cam) => { const E = DW(S, cam, [228, 0, 238]); const g = goldBox(S); const A = russ(S, 'happy', [225.3, -1.45, 240.4], 62); E.key(229, 3, 246, 2.6); allow(S, ['russ', '*']);
    return (t, d) => { E.U(t); const k = sm(t, d * 0.3, d * 0.75); setG(g, 228.6, 0, 238, 8); g.userData.anim(t, { eye: 0.5, pant: 1, tagK: k }); g.updateMatrixWorld(true); const p = g.userData.tag.getWorldPosition(new THREE.Vector3());
      A.pose(ps(idle(t), SITP, { rFwd: 74 + Math.sin(k * Math.PI) * 6, rUp: -30 + k * 8, lean: 8 })); face(A, t, [[0, 'happy']]);
      C(cam, t / d, [p.x + 0.9, p.y - 0.5, p.z + 4.8], [p.x + 0.7, p.y - 0.6, p.z + 4.0], [p.x - 0.1, p.y - 0.95, p.z], [p.x - 0.1, p.y - 0.95, p.z], 46); }; },
  // 36 — It wasn't a six. It was a nine.
  //   Blocking: (a) the tag fills the frame, the right way up now: 9. (b) Russ's face: the smile is still there, but nobody is behind it.
  //   Camera: (a) macro, a tiny push (lens 50); (b) close-up, slow push (lens 38).
  (S, cam) => { const E = DW(S, cam, [228, 0, 238]); const g = goldBox(S); const A = russ(S, 'happy', [225.3, -1.45, 240.4], 30); E.key(227, 3, 247, 3); allow(S, ['russ', '*']);
    return (t, d) => { E.U(t); const cut = d * 0.5; setG(g, 228.6, 0, 238, 8); g.userData.anim(t, { eye: 0.5, pant: 1, tagK: 1 }); g.userData.tag.rotation.z = Math.sin(t * 4) * 0.08; g.updateMatrixWorld(true); const p = g.userData.tag.getWorldPosition(new THREE.Vector3()); A.pose(ps(idle(t, 0.5), SITP, { rFwd: 30 })); face(A, t, [[0, 'happy'], [cut + 0.25, 'blank'], [d - 0.5, 'stunned']]);
      if (t < cut) C(cam, t / cut, [p.x + 0.5, p.y - 0.8, p.z + 3.6], [p.x + 0.4, p.y - 0.85, p.z + 3.1], [p.x, p.y - 0.95, p.z], [p.x, p.y - 0.95, p.z], 50);
      else faceCam(cam, (t - cut) / (d - cut), hw(A), 30, { dist: 6.6, lens: 38, side: -0.8, up: 0.2, push: 1.0 }); }; },
  // 37 — Doug lives at nine.
  //   Blocking: Doug jogs in from the bank, not even out of breath, and stops over Russ, who is still sitting on the ice and has to look up.
  //   Camera: medium two-shot from the ice, Doug entering left (lens 26).
  (S, cam) => { const E = DW(S, cam, [224, 0, 240]); const A = russ(S, 'stunned', [225.6, -1.45, 240], 10); const Dg = doug(S, 'happy', [212, 0, 241], 90); E.key(223, 4, 251, 3);
    return (t, d) => { E.U(t); const mv = runTo(Dg, t, [217, 0, 241], [220.8, 0, 240.6], 0, d * 0.62, { amp: 34 }); if (!mv && t > 0.2) { place(Dg, 220.8, 0, 240.6, 62); Dg.pose(ps(idle(t, 1, 2), hit([[d * 0.62, {}], [d * 0.62 + 0.3, POSES.hips]], t), look(lookAt(Dg, hd(A, -1.4)), 0.8))); } face(Dg, t, [[0, 'happy'], [d * 0.6, 'smug']]);
      A.pose(ps(idle(t), SITP, { rUp: 20, lUp: 20 }, look(lookAt(A, hd(Dg)), 0.9 * sm(t, 0.15, 0.5)))); face(A, t, [[0, 'stunned'], [d * 0.5, 'unimpressed']]);
      C(cam, t / d, [223.6, 2.8, 252.6], [223.2, 3, 251], [223, 3.0, 240.3], [223, 3.2, 240.3], 26); }; },
  // 38 — "Thanks for tiring it out, buddy."
  //   Blocking: Russ's point of view from the ice: Doug looms against the pink sky, hands on hips, and winks.
  //   Camera: low hero close-up, push (lens 36).
  (S, cam) => { const E = DW(S, cam, [221, 0, 240]); const Dg = doug(S, 'smug', [220.8, 0, 240.6], 62); E.key(226, 3, 244, 3.2);
    return (t, d) => { E.U(t); Dg.pose(ps(idle(t, 1, 2), POSES.hips, talk(t, 1), { nod: 14, rUp: hn([[d * 0.6, 0], [d * 0.75, 70]], t), rFwd: hn([[d * 0.6, 0], [d * 0.75, 50]], t) })); face(Dg, t, [[0, 'smug'], [d * 0.72, 'wink']]);
      faceCam(cam, t / d, hd(Dg), 62, { dist: 7.2, lens: 36, side: 0.6, up: -2.4, push: 0.9, look: -0.2 }); }; },
  // 39 — It jumped into his arms. Like a puppy.
  //   Blocking: the gold box sits up, sees Doug, and its eyes go round; it scrabbles across the ice and springs into his arms, wriggling. Russ, sitting between them, watches it sail past his nose.
  //   Camera: wide three-shot from the ice, following the jump (lens 22).
  (S, cam) => { const E = DW(S, cam, [224, 0, 240]); const A = russ(S, 'unimpressed', [225.2, -1.45, 237.4], 0); const Dg = doug(S, 'happy', [220.2, 0, 241.6], 78); const g = goldBox(S); const mo = motes(S, 0xffd040, 30); E.key(224, 4, 252, 3); allow(S, ['doug', '*']);
    return (t, d) => { E.U(t); const T0 = d * 0.2, T1 = d * 0.42, T2 = d * 0.6; g.rotation.order = 'YXZ'; g.rotation.x = 0;
      if (t < T0) { setG(g, 229.6, 0, 240.4, -70); g.userData.anim(t, { eye: 0.6 + sm(t, T0 * 0.4, T0) * 1.0, hop: Math.abs(Math.sin(t * 9)) * 0.2 }); } else if (t < T1) giftTo(g, t, [229.6, 0, 240.4], [225.4, 0, 241.4], T0, T1, { eye: 1.6 });
      else { const u = clamp01((t - T1) / (T2 - T1)); setG(g, lerp(225.4, 222.3, u), Math.sin(u * Math.PI) * 2.6 + u * 1.5, lerp(241.4, 241.9, u), -78); g.userData.anim(t, { run: u < 1 ? 0 : 14, eye: u < 1 ? 1.6 : 0.2, roll: u >= 1 ? Math.sin(t * 14) * 0.14 : 0 }); }
      const hg = sm(t, T1, T2); Dg.pose(ps(idle(t, 1, 2), { rFwd: 85 * hg, lFwd: 85 * hg, rUp: -16 * hg, lUp: -16 * hg, lean: 14 * (1 - hg) * sm(t, T0, T1) })); face(Dg, t, [[0, 'happy'], [T2, 'beam']]); mo(t, [222.3, 3, 241.9], t > T2 ? 1 : 0, 1.6, 3, 0.28);
      A.pose(ps(idle(t), SITP, { rUp: 18, lUp: 18 }, { turn: sml([[0, -50], [T1, -20], [T2, 46]], t), nod: -10 })); face(A, t, [[0, 'unimpressed'], [T2 + 0.2, 'flat']]);
      C(cam, t / d, [225.4, 3, 258], [224.2, 3.2, 256], [225, 2.6, 240.6], [223.6, 2.9, 240.8], 22); }; },
];
