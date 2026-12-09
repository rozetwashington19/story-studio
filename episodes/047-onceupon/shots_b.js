// Episode 047 (I Wished for a Bigger Place) — lines 34–66: the pounce, the bell, the twist, everything got bigger, the box, the new job, the mayor's birthday.
import * as THREE from 'three';
import { idle, walk, run, D, camPath as C, seg, hit, talk, anticipate, sitOn, SIT, O47, H47, burst44, aura44, box47, fish47, sword47, mug47, letters47, bday47, pumpkin47, mouse47 } from '../../engine/kit.js';
import { rudy, gm, hattie, mk, townie, crowd, pickles, ps, ramp, sm, lerp, lerp3, place, faceCam, hd, hw, hn, sml, shake, face, hold, allow, lie, CLANK,
  TOWNW, HALL, TT, TX, TZ, BX, BZ, KIKI, MAIL, BAKER } from './common.js';

const PINK = 0xff9ae0, GOLD = 0xffd870;
const DZ = -40.5, RZ = -30.5;                                    // dragon / Rudy on the tower top
const TOP = (S, cam, o = {}) => TOWNW(S, cam, { time: 'sunset', castle: true, at: [0, -34], area: 40, ...o });
const BOXP = [0, 0, 6], BOXS = [11, 10, 11];                     // the TV box in the square
const carriage = (S) => { const P = pumpkin47(S); const M1 = mouse47(S, { s: 1.15 }), M2 = mouse47(S, { s: 1.15 }); return { P,
  set(x2, z2, r, t, d) { P.g.position.set(x2, 0, z2); P.g.rotation.y = r * D; const fx = Math.sin(r * D), fz = Math.cos(r * D), rx = fz, rz = -fx; [M1, M2].forEach((m, i) => { const s = i ? 1.7 : -1.7; m.g.position.set(x2 + fx * 9.5 + rx * s, 0, z2 + fz * 9.5 + rz * s); m.g.rotation.y = r * D; m.run(t + i * 0.3, 1); }); P.roll(d); } }; };
const rudyDown = (S, f = 'terror') => { const A = rudy(S, f, [0, 0, 0], 0, true); lie(A, 0.5, TT + 0.65, -26.6, 0); return A; };   // lying on the platform, head toward the dragon (z ≈ -31.2)
const sheets = (S, x0, z0, z1, n = 6) => { const out = []; for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 2.8, 6, 6), new THREE.MeshStandardMaterial({ color: [0xf4f0e8, 0x7ab0e8, 0xf4c8d8, 0xf4e070, 0xa8d8a8, 0xffffff][i % 6], side: THREE.DoubleSide, roughness: 0.9 }));
  m.position.set(x0, 6.4, lerp(z0, z1, (i + 0.5) / n)); m.rotation.y = Math.PI / 2; m.castShadow = true; S.add(m); m.userData.p0 = m.geometry.attributes.position.array.slice(); out.push(m); }
  const line = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, Math.abs(z1 - z0), 4), new THREE.MeshStandardMaterial({ color: 0xdddddd })); line.rotation.x = Math.PI / 2; line.position.set(x0, 7.8, (z0 + z1) / 2); S.add(line);
  [z0, z1].forEach(z => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 8, 6), new THREE.MeshStandardMaterial({ color: 0x6a4a2a })); p.position.set(x0, 4, z); S.add(p); });
  return (t, k) => out.forEach((m, i) => { const a = m.geometry.attributes.position, p0 = m.userData.p0; for (let j = 0; j < a.count; j++) { const y = p0[j * 3 + 1], u = (1.4 - y) / 2.8; a.setXYZ(j, p0[j * 3] , y + u * k * 0.9, p0[j * 3 + 2] + u * (0.2 + k * 2.2) * (1 + 0.25 * Math.sin(t * 9 + i + j * 0.3))); } a.needsUpdate = true; m.geometry.computeVertexNormals(); }); };

export const SHOTS_B = [
  // 34 — Its tail started twitching.
  //   Blocking: the dragon drops into a hunting crouch on the tower top — rear end wiggling, tail lashing over the back edge against the sunset.
  //   Camera: side angle at tail height from the left, slow push (lens 28).
  (S, cam) => { const E = TOP(S, cam); const P = pickles(S); P.root.position.set(0, TT + 0.2, DZ + 1);
    return (t, d) => { E.update(t, cam); P.update(t, 'crouch', { pupil: 1, tail: 1, look: [0, 0.35] }); C(cam, t / d, [17, TT + 5, -35], [16, TT + 5.2, -36], [0, TT + 4.5, -43], [0, TT + 4.5, -43], 26); }; },
  // 35 — And it pounced!  (also the hook)
  //   Blocking: the dragon springs from its crouch straight at Rudy, wings half open, paws reaching; Rudy (armor) throws his arms up, terror.
  //   Camera: low from Rudy's right looking up at the incoming dragon against the orange sky (lens 22); shake on landing.
  (S, cam) => { const E = TOP(S, cam); const P = pickles(S); const A = rudy(S, 'determined', [0.5, TT + 0.2, RZ], 180, true); const sw = sword47(S);
    return (t, d) => { E.update(t, cam); const u = sm(t, 0.12, d * 0.85); P.root.position.set(0, TT + 0.2 + Math.sin(u * Math.PI) * 5, DZ + 1 + u * 3); P.root.rotation.x = -0.25 * Math.sin(u * Math.PI);
      P.update(t, u < 0.02 ? 'crouch' : 'pounce', { pupil: 1, tail: 0.8, jaw: 0.4 * u, wing: 0.6, look: [0, 0.4] }); A.pose(ps(idle(t), hit([[0.1, { rUp: 40 }], [0.4, { rUp: 160, lUp: 150, lean: -18, bob: -0.2 }]], t))); hold(sw, A, 'R', 0.1); sw.rotation.z = 0.6;
      face(A, t, [[0, 'determined'], [0.3, 'terror']]); shake(cam, t, d * 0.85, 1.4); C(cam, t / d, [10, TT + 2.4, -17], [9.4, TT + 2.2, -18], [0, TT + 8, -34], [0, TT + 8.5, -33], 22); }; },
  // 36 — It batted my sword clean across town.
  //   Blocking: (a) a giant orange paw swats the sword out of Rudy's hand — it spins away into the sky; (b) the sword whirls down and sticks quivering in the cobbles beside Mayor Hattie (and her hamster).
  //   Camera: (a) close side angle (lens 28); (b) low by the mayor (lens 30), the sword lands in the foreground.
  (S, cam) => { const E = TOP(S, cam, { at: [0, -16] }); const P = pickles(S); P.root.position.set(0, TT + 0.2, DZ + 4); const A = rudy(S, 'gasp', [0.5, TT + 0.2, RZ + 1], 180, true); const sw = sword47(S); const H = hattie(S, 'stern', [-4, 0, 6], 20);
    return (t, d) => { E.update(t, cam); const [i, p] = seg(t, d, [0.5]); const sw0 = d * 0.3; P.update(t, 'crouch', { pupil: 1, tail: 0.6, paw: [-0.3, sml([[0, 0.1], [sw0, 0.8], [sw0 + 0.2, 0.3]], t)], look: [0, 0.4] });
      A.pose(ps(idle(t), hit([[sw0, { rUp: 40, rFwd: 70 }], [sw0 + 0.15, { rUp: 120, rFwd: 10, lean: -10 }]], t))); face(A, t, [[0, 'gasp'], [sw0, 'appalled']]);
      if (t < sw0) { hold(sw, A, 'R', 0.1); sw.rotation.set(0.6, 0, 0.4); } else if (!i) { const u = t - sw0; sw.position.set(0.5 + u * 6, TT + 4 + u * 14, RZ + 1 + u * 14); sw.rotation.set(u * 18, 0, u * 9); }
      else { const u = sm(p, 0, 0.55); sw.position.set(lerp(-14, -1.8, u), lerp(30, 1.2, u), lerp(-10, 7.2, u)); sw.rotation.set(u < 1 ? u * 20 : 2.6, 0, u < 1 ? u * 6 : 0.2); if (u >= 1) sw.rotation.set(Math.PI + Math.sin(t * 40) * 0.06 * Math.exp(-(p - 0.55) * 8), 0, 0.15); }
      H.pose(ps(idle(t), i ? hit([[d * 0.75, { lean: 0 }], [d * 0.85, { lean: -14, rUp: 50, lUp: 50, bob: 0.2 }]], t) : {})); H.ham.chew(t); face(H, t, [[0, 'stern'], [d * 0.78, 'gasp']]); A.root.visible = P.root.visible = !i || true;
      if (!i) C(cam, p, [-14, TT + 6, -20], [-13.4, TT + 6.2, -20.6], [0, TT + 5, -31], [0, TT + 5.6, -31], 26); else C(cam, p, [2.6, 1.4, 16], [2.2, 1.6, 15], [-2.6, 3.4, 6], [-2.6, 3.0, 6], 30); }; },
  // 37 — Then it pinned me with one giant paw.
  //   Blocking: Rudy flat on his back on the tower top; the dragon looms over him, one huge paw planted on his breastplate; he kicks once, then lies still.
  //   Camera: high top-down angle from the front of the tower (lens 26), slow push.
  (S, cam) => { const E = TOP(S, cam); const P = pickles(S); P.root.position.set(0, TT + 0.2, -36.2); const A = rudyDown(S, 'terror'); allow(S, ['rudy', 'pickles']);
    return (t, d) => { E.update(t, cam); P.update(t, 'crouch', { pupil: 1, tail: 0.5, paw: [-0.05, 0.62], look: [0, 0.7] }); P.root.userData.wig = 0; A.pose(ps({ rUp: 40 + Math.sin(t * 10) * 10 * (1 - sm(t, 0, d * 0.6)), lUp: 40, rLeg: Math.sin(t * 9) * 25 * (1 - sm(t, 0, d * 0.5)), lLeg: 10 }));
      face(A, t, [[0, 'terror'], [d * 0.6, 'blank']]); C(cam, t / d, [14, TT + 4.6, -22], [13, TT + 4.4, -23], [0.5, TT + 3.2, -31], [0.5, TT + 3.4, -31.4], 24); }; },
  // 38 — And right above my face, something jingled.
  //   Blocking: profile of Rudy on his back; above him the dragon's chin and collar — a small gold bell swings and jingles over his nose. He opens one eye.
  //   Camera: low side view at platform level (lens 26), slow push.
  (S, cam) => { const E = TOP(S, cam); const P = pickles(S); P.root.position.set(0, TT + 0.2, -36.2); const A = rudyDown(S, 'blank'); allow(S, ['rudy', 'pickles']);
    return (t, d) => { E.update(t, cam); P.update(t, 'crouch', { pupil: 0.8, tail: 0.3, paw: [-0.05, 0.62], look: [0, 0.75], bellSwing: 1 }); P.root.userData.wig = 0; A.pose(ps({ rUp: 30, lUp: 30, nod: Math.sin(t * 2) * 3 }));
      face(A, t, [[0, 'blank'], [d * 0.55, 'confused']]); C(cam, t / d, [2.2, TT + 1.7, -19.5], [2.0, TT + 1.8, -20.5], [0.4, TT + 3.6, -31.4], [0.4, TT + 3.9, -31.6], 26); }; },
  // 39 — A tiny bell. On a giant collar.
  //   Blocking: (a) extreme close-up: the little gold bell and a round silver tag — PICKLES; (b) pull back: the red collar round an enormous furry neck.
  //   Camera: (a) close on the bell (lens 40); (b) wider from below (lens 24).
  (S, cam) => { const E = TOP(S, cam); const P = pickles(S); P.root.position.set(0, TT + 0.2, -36.2);
    return (t, d) => { E.update(t, cam); P.update(t, 'crouch', { pupil: 0.6, tail: 0.2, paw: [-0.05, 0.62], look: [0, 0.75], bellSwing: 0.5 }); P.root.userData.wig = 0; const b = P.bellPos(); const [i, p] = seg(t, d, [0.5]);
      if (!i) C(cam, p, [b.x + 3.4, b.y + 0.3, b.z + 5.6], [b.x + 3.0, b.y + 0.3, b.z + 5.0], [b.x + 0.3, b.y, b.z], [b.x + 0.3, b.y, b.z], 40); else C(cam, p, [b.x + 6, b.y - 3, b.z + 7], [b.x + 7, b.y - 3.4, b.z + 9], [b.x, b.y + 1.6, b.z - 1], [b.x, b.y + 2, b.z - 1.4], 24); }; },
  // 40 — "Pickles?"
  //   Blocking: Rudy's face from above, squinting up into the fur: the penny drops (talks).
  //   Camera: overhead close on his face (lens 32), tiny push.
  (S, cam) => { const E = TOP(S, cam); const P = pickles(S); P.root.position.set(0, TT + 0.2, -36.2); const A = rudyDown(S, 'confused'); allow(S, ['rudy', 'pickles']);
    return (t, d) => { E.update(t, cam); P.update(t, 'crouch', { pupil: 0.5, tail: 0.2, look: [0, 0.75] }); P.root.userData.wig = 0; A.pose(ps(talk(t, 0.8), { rUp: 30, lUp: 30 })); face(A, t, [[0, 'confused'], [d * 0.45, 'whoa']]);
      C(cam, t / d, [1.4, TT + 4.2, -24.2], [1.2, TT + 4.0, -25.0], [0.5, TT + 1.2, -31.2], [0.5, TT + 1.2, -31.2], 30); }; },
  // 41 — The dragon purred so hard the windows rattled.
  //   Blocking: (a) the dragon's face: eyes squeeze shut, head tilts, the whole body vibrates; (b) the square: the crowd staggers, bunting and windows shudder (camera shake).
  //   Camera: (a) close front 3/4 on the face (lens 30); (b) low wide of the crowd (lens 24) with a long shake.
  (S, cam) => { const E = TOP(S, cam, { at: [0, -16] }); const P = pickles(S); P.root.position.set(0, TT + 0.2, -36.2); const Cr = crowd(S, 8, 0, -8, { rows: 2, gap: 7, seed: 3 });
    return (t, d) => { E.update(t, cam); const [i, p] = seg(t, d, [0.5]); P.update(t, 'crouch', { lid: 0.9, purr: 1, tail: 0.15, paw: [-0.05, 0.62], look: [0.25, 0.55] }); P.root.userData.wig = 0;
      Cr.forEach((A, k) => { A.pose(ps(idle(t), { nod: -30, bodyTilt: Math.sin(t * 30 + k) * 3, rUp: 30 + Math.sin(t * 40 + k) * 6, lUp: 30 })); face(A, t, [[0, k % 2 ? 'whoa' : 'gasp']]); });
      if (!i) { const h = P.headPos(); C(cam, p, [h.x + 6, h.y + 1, h.z + 8], [h.x + 5.4, h.y + 0.9, h.z + 7.2], [h.x, h.y - 0.5, h.z], [h.x, h.y - 0.5, h.z], 30); cam.position.x += Math.sin(t * 70) * 0.04; }
      else { C(cam, p, [5, 3.2, -22], [4.4, 3.3, -21], [0, 4.4, -9], [0, 4.6, -9], 24); cam.position.x += Math.sin(t * 55) * 0.12; cam.position.y += Math.sin(t * 47) * 0.1; } }; },
  // 42 — My wish didn't just make my apartment bigger.
  //   Blocking: Rudy sits up under the dragon's chin (it nuzzles above him), working it out: thinking → gasp.
  //   Camera: close 3/4 from the front-right (lens 34), push.
  (S, cam) => { const E = TOP(S, cam); const P = pickles(S); P.root.position.set(0, TT + 0.2, -38.6); const A = rudy(S, 'thinking', [0.6, TT + 0.2, -29.2], 0, true); sitOn(A, TT + 0.2 + 0.2);
    return (t, d) => { E.update(t, cam); P.update(t, 'sit', { lid: 0.5, purr: 0.6, look: [0.1, 0.7] }); A.pose(ps(idle(t), SIT, { rFwd: 30, lFwd: 30, nod: -10 + sm(t, d * 0.5, d * 0.7) * 6, turn: -10 })); face(A, t, [[0, 'thinking'], [d * 0.6, 'gasp']]);
      C(cam, t / d, [3.0, TT + 3.4, -21.6], [2.6, TT + 3.3, -22.6], [0.6, TT + 3.0, -29.2], [0.6, TT + 3.0, -29.2], 32); }; },
  // 43 — It made everything in it bigger.
  //   Blocking: from the tower top, the whole town at sunset: Main Street running away to the castle — and beside it a cactus taller than everything, in a pot. Rudy and the dragon silhouetted in front.
  //   Camera: over the dragon's shoulder, wide, slow drift right (lens 22).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'sunset', castle: true, at: [10, 20], area: 80 }); const P = pickles(S); P.root.position.set(3.5, TT + 0.2, -38); P.root.rotation.y = 10 * D; const A = rudy(S, 'stunned', [-2.6, TT + 0.2, -30.5], 10, true);
    return (t, d) => { E.update(t, cam); P.update(t, 'sit', { look: [0.2, 0.2], tail: 0.3 }); A.pose(ps(idle(t), { rUp: 20, lUp: 20 })); C(cam, t / d, [-12, TT + 20, -46], [-10, TT + 20.4, -45], [18, 14, 70], [22, 16, 72], 22); }; },
  // 44 — My goldfish was living in the moat.
  //   Blocking: the moat at sunset: a goldfish the size of a car leaps out in a glittering arc and splashes back down; the mailman (still swimming) ducks.
  //   Camera: low on the bank (lens 26).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'sunset', castle: true, at: [25, 30] }); const F = fish47(S, { s: 3.2 }); const sp = burst44(S, 60, 0xbfe8ff), sp2 = burst44(S, 60, 0xbfe8ff); const A = mk(S, MAIL, 'mailman', 'flat', [25, -3.05, 22], 0); const L = letters47(S);
    return (t, d) => { E.update(t, cam); const u = ramp(t, 0.1, d * 0.85); F.g.position.set(25, 0.3 + Math.sin(u * Math.PI) * 9 - 2 * (u <= 0 || u >= 1 ? 1 : 0), lerp(36, 28, u)); F.g.rotation.set(-Math.cos(u * Math.PI) * 1.0, Math.PI, 0); F.swim(t); sp(t, [25, 0.6, 36], 0.12, { speed: 6, size: 0.6, life: 1.0, up: 4 }); sp2(t, [25, 0.6, 28], d * 0.85, { speed: 6, size: 0.6, life: 1.0, up: 4 });
      place(A, 25, -3.05 + Math.sin(t * 3) * 0.1 - sm(t, d * 0.3, d * 0.5) * 0.8, 22, 0); A.pose({ rUp: 150, lFwd: 90, nod: 10 }); hold(L, A, 'R', 0.1); face(A, t, [[0, 'flat'], [d * 0.35, 'bugeyes']]);
      C(cam, t / d, [12.5, 2.6, 18], [13, 2.4, 19.5], [25, 5.5, 31], [25, 5, 32], 26); }; },
  // 45 — My cactus was taller than the church.
  //   Blocking: the giant cactus in its terracotta pot towers over the castle, flower on top; far behind, the church tower looks like a toy.
  //   Camera: low from beyond the castle, tilting up the cactus (lens 22).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'sunset', castle: true, at: [40, 80], area: 80 });
    return (t, d) => { E.update(t, cam); C(cam, t / d, [72, 3, 172], [70, 4, 168], [36, 30, 70], [34, 40, 66], 22); }; },
  // 46 — And every castle needs a dragon. So… my cat.
  //   Blocking: on the tower top the dragon head-bumps Rudy like a cat — he topples over laughing, then pats its huge nose; it purrs, eyes shut.
  //   Camera: side two-shot (lens 26), slow push.
  (S, cam) => { const E = TOP(S, cam); const P = pickles(S); P.root.position.set(0, TT + 0.2, -39); const A = rudy(S, 'haha', [0.4, TT + 0.2, -28.8], 180, true); sitOn(A, TT + 0.4);
    return (t, d) => { E.update(t, cam); const bump = sml([[0.1, 0], [0.5, 1], [0.9, 0.3], [d, 0.4]], t); P.update(t, 'sit', { lid: 0.85, purr: 1, look: [0, 0.75 + bump * 0.2] }); P.root.position.z = -39 + bump * 1.4;
      A.pose(ps(SIT, hit([[0.45, { lean: 0 }], [0.75, { lean: -28, rUp: 60, lUp: 60 }], [d * 0.6, { lean: -10, rFwd: 120, rUp: 30, lUp: 20 }]], t))); face(A, t, [[0, 'haha'], [d * 0.55, 'beam']]);
      C(cam, t / d, [19, TT + 7, -25], [18, TT + 6.8, -25.6], [0, TT + 5.5, -32], [0, TT + 5.5, -32], 24); }; },
  // 47 — The sun was almost down.
  //   Blocking: Mayor Hattie in the square checks her watch, backlit; the sun's rim touching the hills behind the clock tower; the hamster checks the watch too.
  //   Camera: low, into the sun (lens 26).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'sunset', castle: true, at: [0, 0] }); const H = hattie(S, 'stern', [-1.5, 0, 2], 15);
    return (t, d) => { E.update(t, cam); H.pose(ps(idle(t), hit([[0, { lFwd: 20 }], [0.35, { lFwd: 95, lUp: -30, nod: 20, turn: 18 }]], t))); H.ham.chew(t); face(H, t, [[0, 'stern'], [d * 0.6, 'eyebrow']]); C(cam, t / d, [3.2, 2.6, 12], [2.8, 2.7, 10.8], [-1.5, 4.6, 0], [-1.6, 4.7, -0.5], 26); }; },
  // 48 — Then I remembered my closet.
  //   Blocking: Rudy (armor) on the tower top, lit gold by the last light: gasp → a slow determined grin.
  //   Camera: close 3/4 (lens 36), push.
  (S, cam) => { const E = TOP(S, cam); const A = rudy(S, 'gasp', [0.5, TT + 0.2, RZ], 0, true); const P = pickles(S); P.root.position.set(0, TT + 0.2, DZ);
    return (t, d) => { E.update(t, cam); P.update(t, 'sit', { lid: 0.6, purr: 0.5 }); A.pose(ps(idle(t), hit([[0.1, { rUp: 0 }], [0.4, { rUp: 60, rFwd: 70, nod: -8 }]], t))); face(A, t, [[0, 'gasp'], [d * 0.55, 'sly']]); faceCam(cam, t / d, hd(A), 0, { dist: 6.2, lens: 36, side: 1.0 }); }; },
  // 49 — The box my TV came in.
  //   Blocking: the great hall: Rudy hauls open the giant closet doors — light spills out across the floor onto a cardboard TV box as big as a house.
  //   Camera: low from behind Rudy's left (lens 24), doors opening.
  (S, cam) => { const E = HALL(S, cam, { closet: 0, box: true }); const A = rudy(S, 'determined', [16.5, 0, 8], 120, true);
    return (t, d) => { E.update(t); const k = sm(t, 0.15, d * 0.8); E.closet(k); A.pose(ps(idle(t), hit([[0, { rFwd: 80, lFwd: 80, lean: 8 }], [d * 0.5, { rFwd: 40, lFwd: 40, lean: -10, rUp: 40, lUp: 40 }]], t))); face(A, t, [[0, 'determined'], [d * 0.6, 'starstruck']]);
      C(cam, t / d, [4, 5, 14], [5, 4.8, 13], [27, 7, 1], [28, 7.5, 1], 22); }; },
  // 50 — It was the size of a barn now.
  //   Blocking: worm's-eye view up the side of the box — THIS SIDE UP — Rudy tiny at its foot, craning up.
  //   Camera: on the floor looking up (lens 22), slow tilt.
  (S, cam) => { const E = HALL(S, cam, { closet: 1, box: true }); const A = rudy(S, 'awe', [19, 0, 12], 60, true);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), { nod: -34, lean: -6 })); face(A, t, [[0, 'awe']]); C(cam, t / d, [16, 0.8, 9.5], [16.4, 0.8, 9.0], [28, 7, 2], [28, 10, 2], 22); }; },
  // 51 — Everyone pushed it into the square.
  //   Blocking: sunset on Main Street: the giant box slides toward the square, eight townsfolk shoving from behind, leaning into it, feet slipping; Rudy (armor) leads at the front corner.
  //   Camera: low side track (lens 24) — a crowd/scale shot.
  (S, cam) => { const E = TOWNW(S, cam, { time: 'sunset', castle: true, at: [0, 16] }); const B = box47(S, BOXS); const P = [...Array(8)].map((_, i) => townie(S, i, [0, 0, 0], 180, i % 2 ? 'determined' : 'frazzled')); const A = rudy(S, 'determined', [0, 0, 0], 180, true);
    return (t, d) => { E.update(t, cam); const z = lerp(26, 13, sm(t, 0, d)); B.g.position.set(0, 0, z); B.g.rotation.y = Math.sin(t * 3) * 0.01; B.flaps(1);
      P.forEach((A2, i) => { place(A2, -6.9 + (i % 4) * 4.6, 0, z + 7.6 + Math.floor(i / 4) * 3.4, 180); A2.pose(ps(walk(t + i * 0.2, 0.9, 30), { lean: 24, rFwd: 95, lFwd: 95, rUp: -12, lUp: -12, nod: -10 })); });
      place(A, -7.6, 0, z + 1, 160); A.pose(ps(CLANK(t), { rFwd: 80, rUp: 30, lean: 10 })); C(cam, t / d, [-16, 4, z - 24], [-15.5, 4.2, z - 23], [0, 4.6, z + 4], [0, 4.8, z + 3], 22); }; },
  // 52 — Because no cat in history can resist a box.
  //   Blocking: (a) the box sitting in the empty middle of the square, flaps open, crowd at the edges; (b) up on the tower the dragon's ears swing forward, pupils blow up round, its rear starts to wiggle.
  //   Camera: (a) high wide from the tower side (lens 26); (b) close on the dragon's face (lens 30).
  (S, cam) => { const E = TOP(S, cam, { at: [0, -10] }); const B = box47(S, BOXS); B.g.position.set(...BOXP); const P = pickles(S); P.root.position.set(0, TT + 0.2, DZ + 1); const Cr = crowd(S, 8, 0, 20, { ry: 180, rows: 2, gap: 5.6, seed: 2 });
    return (t, d) => { E.update(t, cam); const [i, p] = seg(t, d, [0.45]); const pu = sm(t, d * 0.5, d * 0.75); P.update(t, i ? (pu > 0.5 ? 'crouch' : 'sit') : 'sit', { pupil: pu, tail: 0.3 + pu * 0.7, look: [0, 0.7] });
      Cr.forEach((A, k) => { A.pose(ps(idle(t + k), { nod: -20 })); face(A, t, [[0, 'nervous']]); });
      if (!i) C(cam, p, [-18, 28, -24], [-17, 27, -23], [0, 2, 10], [0, 2, 11], 22); else { const h = P.headPos(); C(cam, p, [h.x - 4, h.y + 0.6, h.z + 11], [h.x - 3.6, h.y + 0.5, h.z + 9.8], [h.x, h.y - 0.4, h.z], [h.x, h.y - 0.4, h.z], 30); } }; },
  // 53 — Pickles leapt off the tower.
  //   Blocking: the dragon launches off the clock tower, wings flung wide against the sunset, sailing down over the square.
  //   Camera: low in the square looking up (lens 22), tilting with the leap.
  (S, cam) => { const E = TOP(S, cam, { at: [0, -14] }); const P = pickles(S); const B = box47(S, BOXS); B.g.position.set(...BOXP);
    return (t, d) => { E.update(t, cam); const u = sm(t, 0.05, d); P.root.position.set(0, lerp(TT + 0.2, 22, u) + Math.sin(u * Math.PI) * 8, lerp(DZ + 2, -12, u)); P.root.rotation.x = 0.35 * u; P.update(t, u < 0.08 ? 'crouch' : 'fly', { pupil: 1, wing: 1, tail: 0.5, look: [0, -0.2] });
      C(cam, t / d, [-14, 2.4, -4], [-13.4, 2.6, -5], [0, TT + 8, -34], [0, 26, -18], 22); }; },
  // 54 — Everybody ducked.
  //   Blocking: the crowd at the edge of the square ducks as one (staggered), arms over heads; the dragon's shadow sweeps over them.
  //   Camera: at crowd level (lens 24), with a shake.
  (S, cam) => { const E = TOP(S, cam, { at: [0, 10] }); const Cr = crowd(S, 9, 0, 16, { ry: 180, rows: 3, gap: 7, seed: 5 }); const P = pickles(S);
    return (t, d) => { E.update(t, cam); P.root.position.set(0, lerp(26, 18, t / d), lerp(-4, 6, t / d)); P.update(t, 'fly', { wing: 1, pupil: 1 });
      Cr.forEach((A, k) => { const tt = 0.04 + (k % 5) * 0.05; A.pose(ps(idle(t + k), hit([[tt, { bob: 0, nod: -20 }], [tt + 0.2, { bob: -1.3, lean: 30, rUp: 150, lUp: 150, rFwd: 40, lFwd: 40, nod: 20 }]], t))); face(A, t, [[0, 'gasp'], [tt + 0.1, k % 2 ? 'terror' : 'wince']]); });
      shake(cam, t, 0.1, 1.2); C(cam, t / d, [13, 3.2, 5], [12.4, 3.0, 5.6], [0, 3.4, 16], [0, 3.4, 16], 24); }; },
  // 55 — She landed in the box. Way too small.
  //   Blocking: (a) WHUMP — the dragon drops into the box, cardboard bulging, a dust burst, the crowd flinches; (b) closer: she's wedged in, wings and tail poking out over the sides, ears squashed.
  //   Camera: (a) wide low (lens 24) + shake; (b) medium (lens 28).
  (S, cam) => { const E = TOP(S, cam, { at: [0, 6] }); const B = box47(S, BOXS); B.g.position.set(...BOXP); const P = pickles(S); const dust = burst44(S, 80, 0xd8c0a0); const Cr = crowd(S, 6, 0, 24, { ry: 180, rows: 2, gap: 7.4, seed: 1 });
    return (t, d) => { E.update(t, cam); const [i, p] = seg(t, d, [0.5]); const land = sm(t, 0, 0.35); P.root.position.set(BOXP[0], lerp(16, 4.4, land), BOXP[2] - 1.5); P.g.scale.set(1, 1 - 0.12 * sm(t, 0.3, 0.6), 1);
      P.update(t, land < 1 ? 'fly' : 'loaf', { wing: land < 1 ? 1 : 0.45, pupil: 1, tail: 0.6, look: [0, 0.05] }); B.bulge(sml([[0.3, 0], [0.45, 1], [0.8, 0.6]], t)); dust(t, [BOXP[0], 1.5, BOXP[2]], 0.33, { speed: 10, size: 1.2, life: 1.2, up: 2 });
      Cr.forEach((A, k) => { A.pose(ps(idle(t), hit([[0.32 + k * 0.03, { lean: 0 }], [0.5 + k * 0.03, { lean: -14, rUp: 60, lUp: 60 }]], t))); face(A, t, [[0, 'gasp'], [0.6, 'stunned']]); });
      shake(cam, t, 0.35, 1.5); if (!i) C(cam, p, [-9, 9.5, 34], [-8.6, 9.4, 32.6], [0, 7, 6], [0, 7.4, 6], 26); else C(cam, p, [12, 11, 32], [11.4, 10.8, 30.6], [0, 9, 4], [0, 9, 4], 26); }; },
  // 56 — She squeezed in anyway, and purred.
  //   Blocking: close on her face resting on the box rim, eyes closing slowly, a deep purr; the bell glints.
  //   Camera: front close (lens 32), slow push.
  (S, cam) => { const E = TOP(S, cam, { at: [0, 6] }); const B = box47(S, BOXS); B.g.position.set(...BOXP); B.bulge(0.6); const P = pickles(S); P.root.position.set(BOXP[0], 4.4, BOXP[2] - 1.5); P.g.scale.set(1, 0.88, 1);
    return (t, d) => { E.update(t, cam); P.update(t, 'loaf', { wing: 0.45, lid: sm(t, 0.1, d * 0.8), purr: 1, look: [0.15, 0.25 + sm(t, 0, d) * 0.1] }); const h = P.headPos(); C(cam, t / d, [h.x + 3, h.y + 1, h.z + 13], [h.x + 2.6, h.y + 0.9, h.z + 11.6], [h.x, h.y - 0.6, h.z], [h.x, h.y - 0.6, h.z], 30); }; },
  // 57 — "…Can we keep her?"
  //   Blocking: Mayor Hattie, melting: stern → puppy eyes (talks); her hamster leans out to look at the cat too.
  //   Camera: close 3/4 (lens 36).
  (S, cam) => { const E = TOP(S, cam, { at: [0, 16] }); const H = hattie(S, 'stern', [-4, 0, 18], 200);
    return (t, d) => { E.update(t, cam); H.pose(ps(idle(t), talk(t), { lFwd: 40, rFwd: 40, rUp: -20, lUp: -20 })); H.ham.chew(t); H.ham.g.rotation.y = 0.5; face(H, t, [[0, 'puppyeyes']]); faceCam(cam, t / d, hd(H), 200, { dist: 6.4, lens: 36, side: 0.9 }); }; },
  // 58 — So now, Pickles works for Once Upon.
  //   Blocking: morning: the dragon perched on the clock tower like a cat on a fence post, tail hanging over the clock; townsfolk below wave up at her; she blinks down.
  //   Camera: crane down from high (lens 22).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'morning', castle: true, at: [0, -20], area: 60 }); const P = pickles(S); P.root.position.set(0, TT + 0.2, DZ); const Cr = crowd(S, 6, 2, -8, { ry: 180, rows: 2, gap: 5, seed: 4 });
    return (t, d) => { E.update(t, cam); P.update(t, 'sit', { look: [0.2, 0.6], tail: 0.3 }); Cr.forEach((A, k) => { A.pose(ps(idle(t + k), { nod: -30, rUp: 140 + Math.sin(t * 8 + k) * 20 })); face(A, t, [[0, k % 2 ? 'cheerful' : 'beam']]); });
      C(cam, t / d, [14, 30, 10], [12, 22, 8], [0, 26, -36], [0, 24, -34], 22); }; },
  // 59 — She dries the laundromat's laundry.
  //   Blocking: Main Street by the castle's SUDS LAUNDROMAT door: Pickles lies in the street and blows a long warm breath; a line of sheets snaps out flat; a neighbour holds her hat.
  //   Camera: medium wide (lens 24), slow push.
  (S, cam) => { const E = TOWNW(S, cam, { time: 'morning', castle: true, at: [0, 36] }); const P = pickles(S); P.root.position.set(10, 0, 36); P.root.rotation.y = -90 * D; const W = sheets(S, -6.5, 26, 44); const N = townie(S, 6, [-10.5, 0, 31], 60, 'beam'); const heat = aura44(S, 40, 0xffb060);
    return (t, d) => { E.update(t, cam); const k = sm(t, 0.1, 0.5); P.update(t, 'loaf', { jaw: 0.7 * k, lid: 0.3, look: [0, 0.1] }); W(t, k); const m = P.headPos(); heat(t, [m.x - 4, m.y - 1.2, m.z], k, 2.0, 2, 0.5); N.pose(ps(idle(t), { rUp: 160, lUp: 20 })); face(N, t, [[0, 'beam']]);
      C(cam, t / d, [-4, 6, 64], [-4.6, 6.2, 61], [1, 5.5, 36], [0.6, 5.5, 36], 24); }; },
  // 60 — She keeps the bakery ovens warm.
  //   Blocking: the dragon curled on the bakery roof with her chin by the chimney, sleepy; big puffs of smoke; the baker comes out with a tray of golden loaves, thumbs up.
  //   Camera: low from the square (lens 24).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'morning', castle: true, at: [-28, -4] }); const P = pickles(S); P.root.position.set(-30, 12.4, -6.2); P.root.rotation.y = 90 * D; const B = mk(S, BAKER, 'baker', 'beam', [-20.8, 0, -1.4], 70);
    return (t, d) => { E.update(t, cam); P.update(t, 'sleep', { purr: 0.6, look: [0.2, 0.2] }); B.pose(ps(idle(t), hit([[0.2, { rUp: 0 }], [0.6, { rUp: 150, rFwd: 20 }]], t), { lFwd: 80 })); face(B, t, [[0, 'beam']]);
      C(cam, t / d, [-4, 3.2, 14], [-5, 3.6, 12], [-24, 9, -4], [-25, 10, -4.4], 24); }; },
  // 61 — And she still chases that pumpkin.
  //   Blocking: the pumpkin carriage crosses the square at full gallop, Kiki on the bench rolling her eyes; the dragon bounds after it, delighted.
  //   Camera: side track at street level (lens 24).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'morning', castle: true, at: [0, 0] }); const R = carriage(S); const K = mk(S, KIKI, 'kiki', 'eyeroll', [0, 0, 0], 90); const P = pickles(S);
    return (t, d) => { E.update(t, cam); const x = lerp(-22, 10, t / d); R.set(x, 4, 90, t * 1.5, x); place(K, x + 3.6, 3.1, 4, 90); K.root.position.y = 3.1; K.pose(ps(SIT, { rFwd: 50, lFwd: 50, bob: Math.abs(Math.sin(t * 14)) * 0.1 })); face(K, t, [[0, 'eyeroll']]);
      P.root.position.set(x - 20, Math.abs(Math.sin(t * 4.5)) * 2, 3); P.root.rotation.y = 90 * D; P.update(t, 'run', { pupil: 1, tail: 0.8 }); C(cam, t / d, [Math.max(-14, x - 6), 3.4, 24], [Math.max(-14, x - 2), 3.6, 24], [x - 6, 5, 4], [x - 4, 5, 4], 24); }; },
  // 62 — I live in the castle now.
  //   Blocking: morning at the castle gate: the drawbridge is down; Rudy in his mustard hoodie with a coffee mug waves to the mailman, who walks across dry this time.
  //   Camera: low from the street (lens 26), slow push.
  (S, cam) => { const E = TOWNW(S, cam, { time: 'morning', castle: true, at: [24, 48] }); const A = rudy(S, 'happy', [28.4, 0.75, 48.6], -100); const M = mk(S, MAIL, 'mailman', 'happy', [24, 0.75, 46.4], 90); const mg = mug47(S); const L = letters47(S);
    return (t, d) => { E.update(t, cam); E.bridge(0); A.pose(ps(idle(t), { rUp: 130 + Math.sin(t * 9) * 15, lFwd: 50 })); hold(mg, A, 'L', -0.4); face(A, t, [[0, 'happy'], [d * 0.5, 'cheerful']]); M.root.position.x = lerp(22, 25, t / d); M.pose(ps(walk(t, 1, 26), { lFwd: 40 })); hold(L, M, 'L', -0.2);
      C(cam, t / d, [6, 3.4, 56], [8, 3.6, 54.5], [26, 4.4, 47.6], [26, 4.4, 47.6], 26); }; },
  // 63 — Pickles still sleeps on my face.
  //   Blocking: the great hall at night-light: Rudy in his little bed, the giant dragon curled beside it with her chin flopped right across his face; his arms flail, then give up.
  //   Camera: high angle (lens 26), slow push.
  (S, cam) => { const E = HALL(S, cam, { bed: true, box: false }); const A = rudy(S, 'sleeping', [0, 0, 0], 0); lie(A, 0, 2.05, -9.4, 0); const P = pickles(S); P.root.position.set(8.4, -1.2, -14.4); P.root.rotation.y = -90 * D; allow(S, ['rudy', 'pickles']);
    return (t, d) => { E.update(t); P.update(t, 'sleep', { purr: 0.8, look: [0.05, 0.35] }); A.pose(ps({ rUp: 60 + Math.sin(t * 9) * 25 * (1 - sm(t, 0, d * 0.7)), lUp: 60 + Math.cos(t * 9) * 25 * (1 - sm(t, 0, d * 0.7)), rFwd: 20 }));
      C(cam, t / d, [-5, 13, -1], [-4.4, 12.4, -2], [1, 2.4, -11.5], [1, 2.4, -11.8], 26); }; },
  // 64 — But tomorrow is Mayor Hattie's birthday.
  //   Blocking: the square, day: Mayor Hattie in a gold paper crown waits first in line at the WISHES booth, beaming; Rudy, passing with his coffee, stops dead.
  //   Camera: medium (lens 26), slow push.
  (S, cam) => { const E = TOWNW(S, cam, { time: 'day', castle: true, at: [BX, 0] }); const H = hattie(S, 'cheerful', [BX - 0.4, 0, BZ + 5.2], 190); bday47(H); const A = rudy(S, 'happy', [BX - 8, 0, BZ + 9], 110); const mg = mug47(S); const G0 = gm(S, 'happy', [BX, 0, BZ - 0.2], 0);
    return (t, d) => { E.update(t, cam); H.pose(ps(idle(t), { rFwd: 30, lFwd: 30, bob: Math.abs(Math.sin(t * 5)) * 0.05 })); H.ham.chew(t); const st = sm(t, 0, d * 0.5); A.root.position.x = BX - 8 + st * 2.2; A.pose(ps(idle(t), walk(t, 1.1, 26 * (1 - st)), { lFwd: 50, turn: st * 30 })); hold(mg, A, 'L', -0.4);
      hold(G0.wand.g, G0, 'R', -0.55); G0.pose(ps(idle(t))); face(A, t, [[0, 'happy'], [d * 0.5, 'nervous']]); face(H, t, [[0, 'cheerful'], [d * 0.4, 'eager']]);
      C(cam, t / d, [BX - 9, 4.4, BZ + 20], [BX - 8.4, 4.6, BZ + 18.6], [BX - 3, 4.4, BZ + 5], [BX - 3, 4.4, BZ + 5], 26); }; },
  // 65 — She's wishing for a bigger office.
  //   Blocking: the mayor at the counter spreads her arms wide ("bigger"), talking; the godmother lifts her wand, delighted; Rudy behind them freezes, mug halfway.
  //   Camera: from beside the booth (lens 28), push.
  (S, cam) => { const E = TOWNW(S, cam, { time: 'day', castle: true, at: [BX, 0] }); const H = hattie(S, 'eager', [BX - 0.4, 0, BZ + 5.2], 140); bday47(H); const G0 = gm(S, 'cheerful', [BX, 0, BZ - 0.2], 0); const A = rudy(S, 'nervous', [BX - 6, 0, BZ + 10], 150); const mg = mug47(S);
    return (t, d) => { E.update(t, cam); H.pose(ps(idle(t), talk(t), hit([[0.1, { rUp: 20, lUp: 20 }], [0.6, { rUp: 100, lUp: 100, rFwd: 20, lFwd: 20 }]], t))); H.ham.chew(t); G0.pose(ps(idle(t), hit([[0.4, { rUp: 30, rFwd: 60 }], [0.9, { rUp: 150, rFwd: 20 }]], t))); hold(G0.wand.g, G0, 'R', -0.55); G0.wand.g.rotation.set(-1.2, 0, -0.2);
      A.pose(ps(idle(t), { lFwd: 70, lUp: -10 })); hold(mg, A, 'L', -0.4); face(H, t, [[0, 'eager']]); face(G0, t, [[0, 'cheerful'], [0.9, 'gleeful']]); face(A, t, [[0, 'nervous'], [d * 0.6, 'worried']]);
      C(cam, t / d, [BX + 7.0, 5.4, BZ + 2.6], [BX + 6.4, 5.3, BZ + 2.8], [BX - 1.6, 4.4, BZ + 5.6], [BX - 1.6, 4.4, BZ + 5.6], 28); }; },
  // 66 — She has a hamster.
  //   Blocking: extreme close on the hamster on the mayor's shoulder, chewing, looking straight at us — rack to Rudy behind: pure horror.
  //   Camera: close on the hamster (lens 40) → re-aim at Rudy's face (lens 36).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'day', castle: true, at: [BX, 0] }); const H = hattie(S, 'cheerful', [BX - 0.4, 0, BZ + 5.2], 200); bday47(H); const A = rudy(S, 'nervous', [BX - 4.6, 0, BZ + 7.4], 100);
    return (t, d) => { E.update(t, cam); H.pose(ps(idle(t))); H.ham.chew(t); H.ham.g.rotation.y = -1.92; A.pose(ps(idle(t), { lFwd: 60, nod: -4 })); face(A, t, [[0, 'nervous'], [0.35, 'terror']]); H.root.updateMatrixWorld(true); const hp = H.ham.g.getWorldPosition(new THREE.Vector3());
      const r = hd(A); const k = sm(t, 0.3, 0.7); C(cam, k, [hp.x + 2.6, hp.y + 0.5, hp.z + 0.6], [hp.x + 3.4, hp.y + 0.6, hp.z + 1.8], [hp.x, hp.y + 0.3, hp.z], [r[0], r[1] - 0.1, r[2]], 40, 34); }; },
];
