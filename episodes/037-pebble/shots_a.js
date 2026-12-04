// Episode 037 (Somebody Is Fixing My Trash) — lines 2–31: the rule, the banana peel, Gwen's diner, the pie that came back, the clock, the bike, the tags, everything, the queue, the bathtub, the empty sky, Moe cries, the trash can.
import * as THREE from 'three';
import { POSES, SIT, idle, walk, run, D, camPath as C, seg, hit, track, talk, lookAt, anticipate, pinky, std, sitOn, pebble37, diner37, PEB37, trashCan37, pie37, clock37, tag37, trombone37, couch37, tub37, banana37, tandem37, toaster } from '../../engine/kit.js';
import { gwen, hugo, moe, peel, town, stand, SLING, ps, ramp, sm, lerp, headOf, place, faceCam, hd, allow, hold, hn, lin, sml, shake, arc, look, face, V, hop, mid, clamp01 } from './common.js';

export const G = (S, cam, o = {}) => { cam.far = 2600; return pebble37(S, o); };
export const DN = (S, cam, o = {}) => { cam.far = 300; S.userData.creep = 0; return diner37(S, o); };
export const CEN = [0, -38, 0];
// camera on a sphere round the planet's centre: azimuth a (0 = +z), elevation e, distance r
export const space = (cam, p, [a0, e0, r0], [a1, e1, r1], lens, at = CEN) => { const k = sm(p, 0, 1), a = lerp(a0, a1, k) * D, e = lerp(e0, e1, k) * D, r = lerp(r0, r1, k); const pos = [Math.sin(a) * Math.cos(e) * r, -38 + Math.sin(e) * r, Math.cos(a) * Math.cos(e) * r]; C(cam, 0, pos, pos, at, at, lens); };
export const spaceLight = (S, a, e, k = 1.3) => { const l = new THREE.DirectionalLight(0xfff0e0, k); l.position.set(Math.sin(a * D) * Math.cos(e * D) * 100, Math.sin(e * D) * 100, Math.cos(a * D) * Math.cos(e * D) * 100); S.add(l); return l; };
export const setp = (o, p) => { o.position.set(p[0], p[1], p[2]); };
export const DSTEP = [0, 0.32, -10.55];
// a thing flying on an arc from a to b (peak h) over [t0, t0 + len]; returns progress 0..1 (or -1 before)
export const fly = (o, t, t0, len, a, b, h = 4, spin = 6) => { const u = (t - t0) / len; if (u < 0) return -1; const k = Math.min(1, u); setp(o, arc(a, b, h, k)); if (u <= 1) o.rotation.set(u * spin, u * spin * 0.6, u * spin * 0.3); return u; };
// squash-bounce landing (y offset + scaleY) for u seconds after a landing
export const bounce = (u, h = 0.8) => u < 0 ? 0 : Math.abs(Math.sin(u * 9)) * h * Math.exp(-u * 4.5);
// Gwen's over-the-shoulder throw (right arm), released at t0
export const overShoulder = (t, t0) => ps(anticipate(t, t0 - 0.05, 1.4), hit([[t0 - 0.28, { rFwd: 60, rUp: -8 }], [t0, { rFwd: 196, rUp: 6, lean: -9, nod: -10 }], [t0 + 0.4, { rFwd: 150, lean: -3 }], [t0 + 0.9, { rFwd: 20 }]], t));
// the trash can with Gwen standing in it (lid on her head like a helmet). rig = group to move/tilt; origin = bottom of the can
export const canRig = (S, f = 'determined', lid = true) => { const rig = new THREE.Group(); S.add(rig); const can = trashCan37(S); rig.add(can.g); const Gw = gwen(S, f, [0, 0.9, 0], 0); rig.add(Gw.root); if (lid) can.lid.position.set(0, 6.15, 0); return { rig, can, Gw }; };
export const INCAN = { rUp: 48, lUp: 48 };
export const sparkle = (S, n = 7, col = 0xfff2a0) => { const g = new THREE.Group(); S.add(g); const ms = [...Array(n)].map((_, i) => { const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), new THREE.MeshBasicMaterial({ color: col, transparent: true, toneMapped: false })); g.add(m); return m; });
  return { g, set(p, k, t, r = 1.3) { g.position.set(p[0], p[1], p[2]); ms.forEach((m, i) => { const a = i / n * 6.283 + t * 1.5; m.position.set(Math.cos(a) * r * (0.6 + 0.4 * Math.sin(t * 5 + i)), Math.sin(a) * r * 0.8 + 0.3, Math.sin(a * 2 + t) * 0.4); m.scale.setScalar(k * (0.6 + 0.6 * Math.abs(Math.sin(t * 7 + i * 2)))); m.rotation.y = t * 4 + i; m.material.opacity = Math.min(1, k); }); } }; };
const sitStool = (A, x) => { A.root.position.set(x, 0, -2.0); sitOn(A, 2.0); A.root.rotation.y = Math.PI; };
const STOOL = ps(SIT, { rFwd: 48, lFwd: 48, rUp: -6, lUp: -6 });
const drum = (t, ph = 0) => ({ rFwd: Math.abs(Math.sin(t * 11 + ph)) * 7, bob: 0 });

export const SHOTS_A = [
  // 2 — "In this town, everything you throw away comes back."
  //   Blocking: the plaza in front of GWEN'S DINER, golden hour. A kid (centre, facing us) lobs a red ball straight over the camera (motion from frame 4) and keeps looking at us; the ball comes back over the diner roof behind
  //   her and she catches it over her shoulder without looking. An old lady behind her throws a paper bag the same way. Camera: low and wide, tilting up a little with the ball, lens 22.
  (S, cam) => { const E = G(S, cam); const K = town(S, 2, 'chill', [0.4, 0, 2.2], 8), L = town(S, 0, 'happy', [-3.8, 0, -3.4], 24); const ball = new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 10), std({ color: 0xd8362e, roughness: 0.5 })); ball.castShadow = true; S.add(ball); const bag = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.9, 0.5), std({ color: 0xc8a06a })); S.add(bag); E.key(1, 4, 9, 1.1);
    return (t, d) => { E.update(t); const t0 = 0.1, t1 = Math.min(d - 0.55, 1.25); const h = pinky(K, 'R');
      if (t < t0) setp(ball, [h.x, h.y, h.z + 0.3]); else if (t < t1) fly(ball, t, t0, 0.5, [h.x, h.y, h.z], [1.5, 13, 22], 2); else { const u = clamp01((t - t1) / 0.42); const hl = pinky(K, 'L'); setp(ball, arc([-2, 16, -34], [hl.x, hl.y + 0.2, hl.z], 3, u)); }
      K.pose(ps(idle(t), anticipate(t, t0, 1.5), hit([[0, { rFwd: 30 }], [t0, { rFwd: 30 }], [t0 + 0.14, { rFwd: 150, lean: 6 }], [t0 + 0.5, { rFwd: 10 }]], t), hit([[t1 - 0.25, {}], [t1 + 0.1, { lUp: 152, lFwd: -20 }], [t1 + 0.42, { lUp: 150, lFwd: -34, bob: -0.08 }], [t1 + 0.6, { lUp: 150, lFwd: -24 }]], t))); face(K, t, [[0, 'chill'], [t1 + 0.42, 'smug']]);
      const tb = 0.7; const lb = pinky(L, 'R'); if (t < tb) setp(bag, [lb.x, lb.y, lb.z + 0.2]); else fly(bag, t, tb, 0.6, [lb.x, lb.y, lb.z], [-8, 15, 20], 2); L.pose(ps(idle(t, 1, 3), hit([[tb - 0.3, { rFwd: 40 }], [tb + 0.1, { rFwd: 150 }], [tb + 0.6, { rFwd: 10 }]], t)));
      C(cam, t / d, [1.8, 1.7, 13.2], [1.2, 1.9, 11.6], [0.2, 3.0, 1.5], [0.2, 3.5, 1.0], 22); }; },
  // 3 — "Our planet is so small, trash just goes around."
  //   Blocking: scale shot from space — the whole tiny planet, the town on top, clouds drifting round it; the red ball and the paper bag circle it like little moons. Camera: slow orbit + push, lens 28.
  (S, cam) => { const E = G(S, cam); spaceLight(S, 40, 25); const mk = (col, s) => { const m = new THREE.Mesh(new THREE.SphereGeometry(s, 12, 10), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.5 })); S.add(m); return m; }; const a = mk(0xd8362e, 1.5), b = mk(0xc8a06a, 1.3), c = mk(0xf2d83a, 1.1);
    const tr = [a, b, c].map(() => [...Array(10)].map((_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.55, 6, 5), new THREE.MeshBasicMaterial({ color: 0xfff2d0, transparent: true, opacity: 0.5 * (1 - i / 10) })); S.add(m); return m; }));
    return (t, d) => { E.update(t); [[a, 0.22, 9, 25, 0], [b, 0.17, 13, -50, 140], [c, 0.26, 7, 75, 250]].forEach(([o, sp, alt, tilt, ph], j) => { o.position.copy(E.orbit(0.08 + t * sp, alt, tilt, ph)); tr[j].forEach((m, i) => m.position.copy(E.orbit(0.08 + t * sp - (i + 1) * 0.008, alt, tilt, ph))); });
      space(cam, t / d, [38, 24, 205], [24, 20, 180], 28, [0, -34, 0]); }; },
  // 4 — "Toss a banana peel, and ninety minutes later…"
  //   Blocking: a gent in a top hat strolls across the plaza (left to right), takes the last bite of a banana and flicks the peel over his shoulder — at us, over the camera — without looking. Eyeline: ahead, pleased with himself.
  //   Camera: medium, tracking with him, lens 26.
  (S, cam) => { const E = G(S, cam); const P = peel(S, 'smug', [-2.4, 0, 1], 62); const bn = banana37(S); bn.scale.setScalar(1.5); E.key(0, 4.5, 9, 1.1);
    return (t, d) => { E.update(t); const x = -2.6 + 2.6 * t, t0 = d * 0.55; P.root.position.x = x; const h = pinky(P, 'R');
      P.pose(ps(walk(t, 0.9, 28), t < t0 - 0.3 ? { rFwd: 118 + Math.sin(t * 9) * 4, rUp: -14 } : hit([[t0 - 0.3, { rFwd: 118, rUp: -14 }], [t0 - 0.08, { rFwd: 60, rUp: 20 }], [t0 + 0.12, { rFwd: 170, rUp: 30 }], [t0 + 0.6, { rFwd: 10 }]], t), { turn: -30 })); face(P, t, [[0, 'smug'], [t0 + 0.2, 'chill']]);
      if (t < t0) { setp(bn, [h.x, h.y + 0.2, h.z + 0.1]); bn.rotation.set(0, 0, 0); } else fly(bn, t, t0, 0.55, [h.x, h.y, h.z], [x + 2, 10, 20], 3, 9);
      C(cam, t / d, [x + 1.6, 3.6, 14.6], [x + 1.8, 3.8, 13.4], [x + 0.2, 3.9, 1], [x + 0.2, 4.2, 1], 26); }; },
  // 5 — "…it hits you in the back of the head."
  //   Blocking: later. He stands reading his paper, back to the diner. (a) The peel streaks in over the diner roof behind him and splats on the back of his head: top hat pops off forwards, he lurches. (b) Close: the peel draped on
  //   his hair, deadpan stare into the lens. Camera: (a) 3/4 front, low, lens 24; (b) close-up, lens 36, small push.
  (S, cam) => { const E = G(S, cam); const P = peel(S, 'chill', [0.6, 0, 1.6], 14); const bn = banana37(S); bn.scale.setScalar(1.6); const pp = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.9, 0.05), std({ color: 0xf2ecd8 })); S.add(pp); E.key(1, 4.5, 9, 1.1);
    const hat = new THREE.Group(); S.add(hat); const hm = std({ color: 0x26365a }); const b1 = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.08, 24), hm), b2 = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.7, 1.25, 24), hm); b2.position.y = 0.64; hat.add(b1, b2); hat.visible = false;
    return (t, d) => { const [k, q] = seg(t, d, [0.52]); E.update(t); const th = Math.min(0.5, d * 0.3); const H = headOf(P); const u = fly(bn, t, 0, th, [-4, 15, -40], [H.x, H.y + 0.2, H.z - 0.7], 2, 14); const hitK = t > th;
      if (hitK) { bn.position.set(H.x, H.y + 0.66, H.z - 0.15); bn.rotation.set(0.3, 0, 0); } P.headMesh.children.forEach(c => { if (c.geometry && c.geometry.type === 'CylinderGeometry') c.visible = !hitK; });
      hat.visible = hitK; if (hitK) { const v = t - th; setp(hat, arc([H.x, H.y + 0.6, H.z], [H.x + 1.6, 0.5, H.z + 5.5], 2.6, clamp01(v / 0.7))); hat.rotation.set(v * 7 * (v < 0.7 ? 1 : 0), 0, v < 0.7 ? v * 2 : 0.2); }
      P.pose(ps(idle(t), { rFwd: 58, lFwd: 58, rUp: -10, lUp: -10 }, hitK ? hit([[th, { lean: 0, nod: 0 }], [th + 0.1, { lean: 20, nod: 26, bob: -0.12 }], [th + 0.5, { lean: 2, nod: 4 }]], t) : { nod: 14 })); face(P, t, [[0, 'chill'], [th, 'stunned'], [th + 0.55, 'unimpressed']]); const m = mid(P); setp(pp, [m[0], m[1] + 0.5, m[2] + 0.3]); pp.rotation.set(-0.5, 14 * D, 0);
      if (k === 0) { C(cam, q, [4.2, 2.6, 10.2], [3.6, 2.8, 9.2], [0.4, 4.6, 0], [0.4, 4.4, 0.6], 24); shake(cam, t, th, 1.2); } else faceCam(cam, q, hd(P), 14, { dist: 6.6, lens: 36, side: 0.4, up: 0.25, push: 0.7, look: -0.1 }); }; },
  // 6 — "I'm Gwen. I run the only diner in Pebble."
  //   Blocking: outside the diner. Gwen stands on the plaza in front of her door, wipes her hands on her apron, plants them on her hips and beams. Camera: starts on the GWEN'S DINER sign and cranes down to her, lens 26.
  (S, cam) => { const E = G(S, cam); const Gw = gwen(S, 'happy', [0.8, 0, -3.6], 0); E.key(1, 5, 5, 1.2);
    return (t, d) => { E.update(t); Gw.pose(ps(idle(t), hit([[0, { rFwd: 40, lFwd: 40, rUp: -12, lUp: -12 }], [d * 0.4, { rFwd: 36, lFwd: 36, rUp: -12, lUp: -12 }], [d * 0.6, { rUp: 34, lUp: 34, rFwd: 0, lFwd: 0 }]], t), { bob: hop(t, d * 0.55, d * 0.75, 0.12) })); face(Gw, t, [[0, 'happy'], [d * 0.58, 'cheerful']]);
      C(cam, t / d, [2.4, 3.4, 7.6], [1.6, 4.3, 5.2], [0.2, 8.6, -15], [0.8, 4.3, -3.6], 26); }; },
  // 7 — "And I burn everything I cook."
  //   Blocking: inside, behind the counter. Gwen yanks the oven open — black smoke rolls out — and lifts out a charcoal pie, coughing, then shows it to us with a sheepish grin. Moe on a stool leans away, fanning.
  //   Camera: (a) wide over the counter, lens 22; (b) close on Gwen and the smoking pie, lens 34.
  (S, cam) => { const E = DN(S, cam, { smoke: 0 }); const Gw = gwen(S, 'determined', [-7.3, 0, -7.4], -50); const pie = pie37(S, { burnt: true }); const M = moe(S, 'happy', [0, 0, 0], 0); sitStool(M, 2.2); E.key(-6, 5.5, 2, 1.1);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const o = sm(t, 0.1, 0.5); E.oven(o * (1 - sm(t, d * 0.5, d * 0.7))); E.smoke(sm(t, 0.2, 0.6)); const tn = sm(t, d * 0.3, d * 0.5); Gw.root.rotation.y = lerp(-50, 6, tn) * D;
      Gw.pose(ps(idle(t), { rFwd: 60, lFwd: 60, rUp: -10, lUp: -10, lean: 10 * (1 - tn) }, k ? { bob: Math.abs(Math.sin(t * 10)) * 0.05 * (1 - sm(t, d * 0.6, d * 0.8)), nod: 6 } : {})); face(Gw, t, [[0, 'determined'], [0.4, 'wince'], [d * 0.72, 'cheese']]); const m = mid(Gw); setp(pie.g, [m[0], m[1] + 0.1, m[2] + 0.5]); pie.g.visible = t > 0.45; pie.smoke(1, t);
      M.pose(ps(STOOL, idle(t, 1, 2), hit([[0.4, {}], [0.9, { lean: -14, rFwd: 70, rUp: 20 }]], t), { rFwd: t > 0.9 ? Math.sin(t * 12) * 14 : 0 })); face(M, t, [[0, 'happy'], [0.7, 'disgusted']]);
      if (k === 0) C(cam, q, [-3.2, 6.4, 13.5], [-3.8, 5.8, 11.4], [-4.4, 3.8, -6], [-4.8, 3.9, -6], 21); else faceCam(cam, q, hd(Gw), 6, { dist: 7.4, lens: 33, side: 0.5, up: 0.5, push: 0.8, look: -0.7 }); }; },
  // 8 — "One night, I threw a burnt pie over my shoulder."
  //   Blocking: the diner at night, empty. Gwen behind the counter looks at the black pie in her hand, shrugs, and tosses it over her shoulder; it sails out of the open back window into the stars and twinkles.
  //   Camera: medium on Gwen, then drifting to the window with the pie, lens 27.
  (S, cam) => { const E = DN(S, cam, { time: 'night' }); const Gw = gwen(S, 'unimpressed', [1.6, 0, -7.0], 10); const pie = pie37(S, { burnt: true }); const sp = sparkle(S, 5); E.key(5, 5.5, 2, 1.0);
    return (t, d) => { E.update(t); const t0 = d * 0.48; const h = pinky(Gw, 'R'); Gw.pose(ps(idle(t), t < t0 - 0.3 ? { rFwd: 62, rUp: -6, nod: 14 } : overShoulder(t, t0), hit([[t0 - 0.75, {}], [t0 - 0.5, { lUp: 22, tilt: 8 }], [t0 - 0.25, {}]], t))); face(Gw, t, [[0, 'unimpressed'], [t0 + 0.25, 'chill']]);
      const u = fly(pie.g, t, t0, 0.75, [h.x, h.y, h.z], [8, 6.2, -12], 2.6, 10); if (u < 0) { setp(pie.g, [h.x, h.y + 0.05, h.z + 0.2]); pie.g.rotation.set(0, 0, 0); } pie.smoke(u < 0 ? 1 : 0, t); if (u > 0.8) pie.g.scale.setScalar(Math.max(0.05, 1 - (u - 0.8) * 3)); sp.set([8, 6.3, -9.3], u > 1 ? Math.max(0, 1 - (u - 1) * 1.6) * 1.2 : 0, t, 0.8);
      C(cam, t / d, [0.4, 5.0, 5.2], [2.6, 5.4, 3.6], [1.8, 4.3, -7.0], [6.6, 5.3, -8.6], 27); }; },
  // 9 — "Next morning, it landed on my doorstep."
  //   Blocking: the doorstep, morning light. A golden pie drops out of the sky and lands on the step with a bounce, steaming. Gwen (right of the door) jumps, then bends to stare at it. Camera: low, close to the step, lens 26.
  (S, cam) => { const E = G(S, cam); const Gw = gwen(S, 'sleepy', [0, 0, 0], 0); stand(Gw, 2.9, -9.1, -40); const pie = pie37(S); const sp = sparkle(S, 6); E.key(1.5, 3.5, -3, 1.2);
    return (t, d) => { E.update(t); const t0 = 0.12, tl = t0 + 0.42; const u = fly(pie.g, t, t0, 0.42, [-3, 15, -16], DSTEP, -2, 0); if (u < 0) setp(pie.g, [-3, 20, -16]); if (u >= 1) { const v = t - tl; pie.g.position.y = DSTEP[1] + bounce(v, 0.7); pie.g.scale.set(1.15, 1.15 - Math.max(0, 0.3 - v) * 0.8, 1.15); } pie.g.rotation.set(-0.2, 0, 0); pie.smoke(u >= 1 ? 1 : 0, t); sp.set([DSTEP[0], DSTEP[1] + 0.8, DSTEP[2]], u >= 1 ? 0.8 * sm(t, tl, tl + 0.3) : 0, t, 1.2);
      Gw.pose(ps(idle(t), hit([[tl, {}], [tl + 0.12, { bob: 0.35, rUp: 40, lUp: 40 }], [tl + 0.4, { bob: 0, rUp: 10, lUp: 10 }], [tl + 0.9, { lean: 10, nod: 26, rFwd: 30, lFwd: 30 }]], t), look(lookAt(Gw, DSTEP), sm(t, tl, tl + 0.3)))); face(Gw, t, [[0, 'sleepy'], [tl, 'gasp'], [tl + 0.8, 'whoa']]);
      C(cam, t / d, [-0.4, 1.3, 1.6], [0.0, 1.6, 0.2], [1.1, 2.3, -10.4], [1.1, 2.2, -10.4], 27); if (u >= 1) shake(cam, t, tl, 0.5); }; },
  // 10 — "Golden. Warm. Perfect."
  //   Blocking: Gwen holds the pie up in both hands, sniffs it (eyes closed), then looks at it in love; steam curls, sparkles turn. A little paper tag hangs off the tin. Camera: close-up, pushing in on three beats, lens 36.
  (S, cam) => { const E = G(S, cam); const Gw = gwen(S, 'whoa', [0.6, 0, -4.8], 6); const pie = pie37(S); pie.g.scale.setScalar(1.2); const tg = tag37(S); const sp = sparkle(S, 7); E.key(1.5, 5, 1, 1.3);
    return (t, d) => { E.update(t); Gw.pose(ps(idle(t), { rFwd: 86, lFwd: 86, rUp: -12, lUp: -12 }, hit([[d * 0.3, {}], [d * 0.45, { nod: 14, lean: 4 }], [d * 0.7, { nod: 4, tilt: 7 }]], t))); face(Gw, t, [[0, 'whoa'], [d * 0.36, 'beam'], [d * 0.7, 'love']]); const m = mid(Gw); setp(pie.g, [m[0], m[1] + 0.1, m[2] + 0.35]); pie.g.rotation.x = 0.35; pie.smoke(1, t); setp(tg, [m[0] + 0.95, m[1] + 0.1, m[2] + 0.5]); tg.rotation.z = Math.sin(t * 3) * 0.15; sp.set([m[0], m[1] + 0.7, m[2] + 0.4], 0.9, t, 1.25);
      const s = Math.floor(clamp01(t / d) * 2.999); const hh = hd(Gw); C(cam, t / d, [1.6, 4.3, 3.2 - s * 0.9], [1.5, 4.3, 2.7 - s * 0.9], [hh[0], hh[1] - 0.75, hh[2]], [hh[0], hh[1] - 0.75, hh[2]], 34); }; },
  // 11 — "So I threw out my broken clock."
  //   Blocking: the plaza. Gwen holds a dead alarm clock at arm's length, grins, and flips it over her shoulder — a feeble, wobbly lob that only just clears the diner sign. She doesn't look back. Camera: 3/4 front, low, tilting up with the clock, lens 24.
  (S, cam) => { const E = G(S, cam); const Gw = gwen(S, 'eager', [0.4, 0, 0.8], 10); const ck = clock37(S); ck.g.scale.setScalar(1.25); E.key(1.5, 4.5, 8, 1.2);
    return (t, d) => { E.update(t); const t0 = d * 0.42; const h = pinky(Gw, 'R'); Gw.pose(ps(idle(t), t < t0 - 0.3 ? { rFwd: 84, rUp: -4 } : overShoulder(t, t0))); face(Gw, t, [[0, 'eager'], [t0 + 0.3, 'cheerful']]); ck.tick(t, false);
      const u = fly(ck.g, t, t0, 1.1, [h.x, h.y, h.z], [-1.5, 6.5, -22], 6.5, 7); if (u < 0) { setp(ck.g, [h.x, h.y - 0.3, h.z + 0.2]); ck.g.rotation.set(0, 0, 0); }
      C(cam, t / d, [3.4, 2.2, 10.4], [2.6, 2.4, 9.4], [0.3, 4.2, 0.8], [0, 5.6, -2], 23); }; },
  // 12 — "It came back ticking."
  //   Blocking: Gwen by her door, hands out; the clock drops into them (she dips with the catch), its bells shiver and the hands spin; a paper tag flutters from it. Shock → delight. Camera: close two-thirds, small push, lens 32.
  (S, cam) => { const E = G(S, cam); const Gw = gwen(S, 'happy', [0.5, 0, -4.4], 4); const ck = clock37(S); ck.g.scale.setScalar(1.3); const tg = tag37(S); E.key(1.5, 5, 2, 1.3);
    return (t, d) => { E.update(t); const tl = 0.42; const m = mid(Gw); const u = fly(ck.g, t, 0.05, tl - 0.05, [-2, 17, -14], [m[0], m[1] + 0.15, m[2] + 0.3], -1, 0); if (u >= 1) { ck.g.position.y += bounce(t - tl, 0.3); ck.g.rotation.set(0.1, 0, Math.sin(t * 40) * 0.05); } ck.tick(t, true); setp(tg, [ck.g.position.x + 0.95, ck.g.position.y + 1.1, ck.g.position.z + 0.2]); tg.rotation.z = Math.sin(t * 4) * 0.2;
      Gw.pose(ps(idle(t), { rFwd: 74, lFwd: 74, rUp: -12, lUp: -12 }, hit([[tl, {}], [tl + 0.1, { bob: -0.2, lean: 8, rFwd: -14, lFwd: -14 }], [tl + 0.4, {}]], t), { nod: -18 * (1 - sm(t, tl - 0.15, tl)) + 10 * sm(t, tl, tl + 0.3) })); face(Gw, t, [[0, 'happy'], [tl, 'gasp'], [tl + 0.6, 'cheerful']]);
      const hh = hd(Gw); C(cam, t / d, [2.2, 4.4, 4.2], [1.9, 4.3, 3.2], [hh[0], hh[1] - 0.9, hh[2]], [hh[0], hh[1] - 0.9, hh[2]], 31); }; },
  // 13 — "My rusty bike came back with a bell, and a second seat."
  //   Blocking: (a) a shiny tandem drops out of the sky onto the plaza and bounces twice, its bell dinging; (b) Gwen pedals it across the plaza, grinning and dinging the bell, the kid on the second seat with her arms in the air.
  //   Camera: (a) low wide, lens 22; (b) tracking with the bike, lens 25.
  (S, cam) => { const E = G(S, cam); const bk = tandem37(S); const Gw = gwen(S, 'gleeful', [0, 0, 0], 90), K = town(S, 2, 'haha', [0, 0, 0], 90); const sp = sparkle(S, 5); allow(S, ['gwen', 'town2']); E.key(0, 4.5, 9, 1.2);
    return (t, d) => { const [k, q] = seg(t, d, [0.42]); E.update(t); const tl = 0.4;
      if (k === 0) { Gw.root.visible = K.root.visible = false; const u = fly(bk.g, t, 0, tl, [-3, 16, -14], [0, 0, 1], -1, 0); bk.g.rotation.set(0, 0.3, 0); if (u >= 1) { const v = t - tl; bk.g.position.y = bounce(v, 1.4); bk.g.rotation.z = Math.sin(v * 9) * 0.12 * Math.exp(-v * 3); } bk.bell.scale.setScalar(1 + Math.abs(Math.sin(t * 18)) * 0.3 * (u >= 1 ? 1 : 0)); sp.set([1.8, bk.g.position.y + 2.6, 1.4], u >= 1 ? 0.8 : 0, t, 0.6);
        C(cam, q, [2.6, 1.6, 10.5], [2.2, 1.8, 9.2], [0, 2.4, 1], [0, 2.0, 1], 22); if (u >= 1) shake(cam, t, tl, 0.7); }
      else { Gw.root.visible = K.root.visible = true; const x = -4.6 + q * 8.4, z = 1.2; PEB37.stand(bk.g, x, z, 0); PEB37.stand(Gw, x + 0.25 * 1, z, 90, 0.62); PEB37.stand(K, x - 1.35, z, 90, 0.95); const pd = Math.sin(t * 9) * 26;
        Gw.pose(ps({ rLeg: 46 + pd, lLeg: 46 - pd, rFwd: 62, lFwd: 62 + Math.abs(Math.sin(t * 14)) * 8, lean: 10, turn: -70 + Math.sin(t * 2) * 8, bob: Math.abs(Math.sin(t * 9)) * 0.04 })); K.pose(ps({ rLeg: 40 - pd, lLeg: 40 + pd, rUp: 150 + Math.sin(t * 8) * 10, lUp: 150 - Math.sin(t * 8) * 10, turn: -60 })); bk.bell.scale.setScalar(1 + Math.abs(Math.sin(t * 18)) * 0.3); sp.set([x + 1.8, 2.7, z + 0.4], 0.5, t, 0.5);
        C(cam, q, [x + 1.2, 3.4, 13.2], [x + 1.6, 3.2, 12.4], [x - 0.3, 3.3, z], [x - 0.3, 3.3, z], 25); } }; },
  // 14 — Every one had a little tag. "Please stop."
  //   Blocking: macro. Gwen holds a paper tag up between us and her face; it reads PLEASE STOP. She squints at it, one eyebrow up. Camera: close on the tag, her face soft behind it, slow push, lens 38.
  (S, cam) => { const E = G(S, cam); const Gw = gwen(S, 'eyebrow', [0.3, 0, -3], 0); const tg = tag37(S, ['PLEASE', 'STOP.'], 1.7); E.key(1, 5, 4, 1.3); S.userData.dofScale = 0.4;
    return (t, d) => { E.update(t); Gw.pose(ps(idle(t), { rFwd: 96, rUp: -16, nod: 8, tilt: hn([[0, 0], [d * 0.5, 0], [d * 0.7, 9]], t) })); face(Gw, t, [[0, 'eyebrow'], [d * 0.62, 'suspicious']]); const h = pinky(Gw, 'R'); setp(tg, [h.x + 0.1, h.y + 0.9, h.z + 0.35]); tg.rotation.set(0, 0, Math.sin(t * 2.2) * 0.07);
      const p = [h.x + 0.5, h.y + 0.5, h.z]; C(cam, t / d, [p[0] + 0.6, p[1] + 1.0, p[2] + 7.4], [p[0] + 0.4, p[1] + 0.9, p[2] + 6.4], [p[0], p[1] + 0.75, p[2]], [p[0], p[1] + 0.75, p[2]], 38); }; },
  // 15 — "I figured somebody was being modest."
  //   Blocking: Gwen close-up: a big shrug, a smug little smile, and she flicks the tag away over her shoulder (it flutters off), then winks at us. Camera: 3/4 close-up, lens 35.
  (S, cam) => { const E = G(S, cam); const Gw = gwen(S, 'suspicious', [0.3, 0, -3], 0); const tg = tag37(S, ['PLEASE', 'STOP.'], 1.4); E.key(1, 5, 4, 1.3);
    return (t, d) => { E.update(t); const t0 = d * 0.5; Gw.pose(ps(idle(t), hit([[0, { rFwd: 90, rUp: -14 }], [d * 0.2, { rFwd: 60, rUp: 34, lUp: 34, bob: 0.1, tilt: 8 }], [t0 - 0.1, { rFwd: 60, rUp: 20, lUp: 6 }], [t0 + 0.12, { rFwd: 190, rUp: 10 }], [t0 + 0.6, { rUp: 30, lUp: 30 }]], t), talk(t, 0.5))); face(Gw, t, [[0, 'suspicious'], [d * 0.2, 'smug'], [d * 0.8, 'wink']]);
      const h = pinky(Gw, 'R'); if (t < t0) { setp(tg, [h.x, h.y + 0.6, h.z + 0.2]); tg.rotation.set(0, 0, 0); } else { const u = (t - t0); setp(tg, [h.x - u * 1.5 + Math.sin(u * 9) * 0.5, h.y + 1 + u * 2.4 - u * u * 2.2, h.z - u * 5]); tg.rotation.set(u * 6, u * 4, 0); }
      faceCam(cam, t / d, hd(Gw), 0, { dist: 7, lens: 35, side: 0.9, up: 0.2, push: 0.9, look: -0.5 }); }; },
  // 16 — "So I threw out everything. The toaster. The trombone. My couch."
  //   Blocking: four fast cuts. (0) front on Gwen (we look back at the town's far houses) hurling an armful of bits over her shoulder; (1) low behind her: the toaster tumbling over the diner sign; (2) front: she winds up with the
  //   trombone and lets fly; (3) low behind: she heaves the whole plum couch — it rolls over the roof and drops behind the diner. Camera: front medium lens 26 / low wide from behind lens 20.
  (S, cam) => { const E = G(S, cam); const Gw = gwen(S, 'gleeful', [0, 0, 2.6], 180); const tb = trombone37(S), co = couch37(S); const ts = toaster(S, [0, -50, 0]); const bits = [...Array(5)].map((_, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.5 + i * 0.1, 0.5, 0.4), std({ color: [0xd8a04a, 0x8a8a92, 0xb85a4a, 0x6a8ab8, 0xf2e27a][i] })); S.add(m); return m; }); E.key(0, 4.5, -5, 1.2); E.key(0, 5, 9, 0.9, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.3, 0.52, 0.74]); E.update(t); const b = [0, d * 0.3, d * 0.52, d * 0.74, d]; const lt = t - b[k]; const H = [0, 5.6, 2.6];
      [tb, co, ts].forEach(o => { (o.g || o).visible = false; }); bits.forEach(m => { m.visible = k === 0; });
      if (k === 0) { Gw.pose(ps(idle(t), { rFwd: 150 + Math.sin(t * 16) * 40, lFwd: 150 - Math.sin(t * 16) * 40, lean: -6, bob: Math.abs(Math.sin(t * 8)) * 0.08 })); bits.forEach((m, i) => { const u = ((lt * 2.2 + i * 0.2) % 1); setp(m, arc([0.6 * (i % 2 ? 1 : -1), 6, 2.4], [(i - 2) * 2.2, 9, 14], 3.5, u)); m.rotation.set(u * 9, u * 7, 0); }); }
      if (k === 1) { ts.visible = true; ts.scale.setScalar(1.5); fly(ts, lt, -0.15, 0.9, [0, 6, 2], [1.5, 7, -22], 7, 9); Gw.pose(ps(idle(t), { rFwd: 170, lFwd: 20, lean: -8 })); }
      if (k === 2) { tb.visible = true; const t0 = 0.3; const h = pinky(Gw, 'R'); Gw.pose(ps(idle(t), anticipate(lt, t0, 1.5), hit([[0, { rFwd: 70, rUp: 20 }], [t0 - 0.1, { rFwd: 30, rUp: 30, lean: 8 }], [t0 + 0.1, { rFwd: 185, lean: -10 }]], lt))); if (lt < t0) { setp(tb, [h.x, h.y + 0.4, h.z]); tb.rotation.set(0, 0.6, 1.2); } else fly(tb, lt, t0, 0.6, [h.x, h.y, h.z], [2, 10, 16], 3, 12); }
      if (k === 3) { co.visible = true; const t0 = 0.34; Gw.pose(ps(idle(t), anticipate(lt, t0, 2), hit([[0, { rUp: 168, lUp: 168, lean: 6, bob: -0.2 }], [t0 - 0.05, { rUp: 172, lUp: 172, lean: 10, bob: -0.3 }], [t0 + 0.15, { rUp: 150, lUp: 150, rFwd: 40, lFwd: 40, lean: -14, bob: 0.1 }], [t0 + 0.7, { rUp: 20, lUp: 20, lean: 0 }]], lt))); if (lt < t0) { setp(co, [0, 6.6 + Math.sin(lt * 30) * 0.05, 2.6]); co.rotation.set(0, 0, 0); } else { const u = (lt - t0) / 1.0; setp(co, arc([0, 6.6, 2.6], [-1, 2, -26], 9.5, Math.min(1, u))); co.rotation.set(-u * 5, 0, u * 0.6); } }
      face(Gw, t, [[0, 'gleeful'], [b[1], 'eager'], [b[2], 'cheese'], [b[3], 'furious'], [b[3] + 0.5, 'beam']]);
      if (k === 0 || k === 2) C(cam, q, [1.4, 4.4, -5.6], [1.0, 4.5, -4.8], [0, 4.6, 2.6], [0, 4.8, 2.6], 26); else C(cam, q, [3.0, 1.3, 15.6], [2.6, 1.5, 14.4], [0, 6, -4], [0, 8 + (k === 3 ? 1.5 : 0), -8], 20); }; },
  // 17 — "All of it came back better."
  //   Blocking: the plaza. The couch drops out of the sky behind Gwen — plumper, with gold tassels — she falls back into it as it lands; the toaster lands on the armrest and pops two slices; the trombone drops into her hands, gleaming.
  //   Camera: wide front, slight crane down, lens 23.
  (S, cam) => { const E = G(S, cam); const co = couch37(S, 0x9a5ac8); const Gw = gwen(S, 'happy', [0, 0, 1.3], 0); const tb = trombone37(S); const ts = toaster(S, [0, -50, 0]); ts.scale.setScalar(1.3); const sp = sparkle(S, 9); allow(S, ['gwen', 'couch']); E.key(0, 5, 10, 1.2);
    const toast = [-0.2, 0.2].map(x => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.4, 0.08), std({ color: 0xd8a050 })); S.add(m); return m; });
    return (t, d) => { E.update(t); const tl = 0.45; const u = fly(co, t, 0.05, tl - 0.05, [-2, 18, -14], [0, 0, 0.2], -1, 0); co.rotation.set(0, 0, 0); if (u >= 1) { const v = t - tl; co.position.y = bounce(v, 0.5); co.scale.set(1 + Math.max(0, 0.2 - v) * 0.6, 1 - Math.max(0, 0.2 - v) * 1.2, 1); }
      const sit = sm(t, tl, tl + 0.25); Gw.root.position.set(0, 0.25 * sit + (u >= 1 ? bounce(t - tl - 0.2, 0.3) : 0), 1.3 - sit * 0.75); Gw.pose(ps(idle(t), { rLeg: 90 * sit, lLeg: 90 * sit, lean: -10 * sit }, hit([[tl, {}], [tl + 0.2, { rUp: 60, lUp: 60 }], [tl + 0.6, { rFwd: 60, lFwd: 60, rUp: 0, lUp: 0 }]], t))); face(Gw, t, [[0, 'happy'], [tl, 'gasp'], [tl + 0.5, 'beam']]);
      const t2 = tl + 0.35; const a = [-3.5, 3.3, 0.2]; const u2 = fly(ts, t, t2 - 0.35, 0.35, [-5, 16, -10], a, -1, 4); if (u2 < 0) setp(ts, [0, -50, 0]); if (u2 >= 1) ts.rotation.set(0, 0.4, 0); toast.forEach((m, i) => { const v = t - t2 - 0.25; setp(m, [a[0] + (i ? 0.25 : -0.25), a[1] + 0.9 + (v > 0 ? bounce(v, 1.6) * 1.2 + 0.2 : -0.6), a[2]]); m.visible = u2 >= 1; });
      const t3 = tl + 0.75; const m = mid(Gw); const u3 = fly(tb, t, t3 - 0.3, 0.3, [3, 15, -8], [m[0], m[1] + 0.3, m[2] + 0.3], -1, 5); if (u3 < 0) setp(tb, [0, -50, 0]); if (u3 >= 1) tb.rotation.set(0, 0.3, 0.3); sp.set([0, 3.2, 1], u >= 1 ? 1 : 0, t, 3.4);
      C(cam, t / d, [1.6, 6.5, 15.5], [1.2, 4.6, 13.6], [0, 3.2, 0], [0, 2.9, 0], 23); if (u >= 1) shake(cam, t, tl, 1); }; },
  // 18 — "People lined up around the planet for my pie."
  //   Blocking: scale shot from space — a queue of people standing shoulder to shoulder right round the planet, hopping from foot to foot. Camera: wide orbit, lens 28.
  (S, cam) => { const E = G(S, cam, { queue: 90, queueScale: 1.8 }); spaceLight(S, 10, 20, 1.6);
    return (t, d) => { E.update(t); space(cam, t / d, [-16, 16, 200], [8, 22, 176], 28, [0, -36, 0]); }; },
  // 19 — "Which is not far. But still."
  //   Blocking: the plaza. Gwen (centre, facing right) hands a slice to Moe, first in the queue, which runs off to the right over the horizon — and comes back in from the left: the last lady in line stands right behind Gwen,
  //   peering over her shoulder. Gwen glances back at her, then at us. Camera: wide, slow push, lens 21.
  (S, cam) => { const E = G(S, cam, { queue: 60 }); const Gw = gwen(S, 'cheerful', [0, 0, 1.4], 72), M = moe(S, 'eager', [4.6, 0, 1.4], -90), L = town(S, 0, 'happy', [-4.5, 0, 1.4], 90), A = town(S, 1, 'bored', [0, 0, 0], 0), B = town(S, 3, 'happy', [0, 0, 0], 0); stand(A, 9.2, 1.4, -90); stand(B, -9.2, 1.4, 90); const pie = pie37(S); E.key(0, 5, 10, 1.2);
    return (t, d) => { E.update(t); const h = mid(Gw); setp(pie.g, [h[0], h[1] + 0.05, h[2]]); const tn = sm(t, d * 0.4, d * 0.55) - sm(t, d * 0.7, d * 0.85), tc = sm(t, d * 0.72, d * 0.88);
      Gw.pose(ps(idle(t), { rFwd: 66, lFwd: 66, rUp: -10, lUp: -10 }, { turn: -62 * tn - 52 * tc, bodyTurn: -30 * tn })); face(Gw, t, [[0, 'cheerful'], [d * 0.45, 'eyebrow'], [d * 0.78, 'flat']]);
      M.pose(ps(idle(t, 1, 1), { rFwd: 70, lFwd: 70, rUp: -10, lUp: -10, bob: Math.abs(Math.sin(t * 6)) * 0.08 })); L.pose(ps(idle(t, 1, 2), hit([[d * 0.3, {}], [d * 0.45, { lean: 14, nod: -8, rUp: 70, rFwd: 30 }]], t), { rUp: t > d * 0.45 ? Math.sin(t * 10) * 14 : 0 })); face(L, t, [[0, 'happy'], [d * 0.45, 'cheerful']]);
      A.pose(ps(idle(t, 1, 3), { rFwd: 30, lFwd: 30 })); B.pose(idle(t, 1, 4)); C(cam, t / d, [0.6, 5.4, 27.5], [0.3, 4.8, 24.5], [0, 3.4, 1.4], [0, 3.4, 1.4], 20); }; },
  // 20 — "Then I got greedy, and threw out the bathtub."
  //   Blocking: the plaza. Gwen has the whole claw-foot bathtub over her head, knees shaking; she staggers, heaves it back over her head — it clips the diner sign (bulbs flicker) and drops behind the roof. She dusts her hands.
  //   Camera: low 3/4 front, tilting up with the tub, lens 21.
  (S, cam) => { const E = G(S, cam); const Gw = gwen(S, 'furious', [0.3, 0, 1.2], 6); const tub = tub37(S); E.key(1, 4.5, 9, 1.2);
    return (t, d) => { E.update(t); const t0 = d * 0.5; Gw.pose(ps(idle(t), anticipate(t, t0, 2.2), hit([[0, { rUp: 170, lUp: 170, bob: -0.14 }], [t0 - 0.1, { rUp: 172, lUp: 172, bob: -0.3, lean: 8 }], [t0 + 0.12, { rUp: 176, lUp: 176, rFwd: -30, lFwd: -30, lean: -16, bob: 0.12 }], [t0 + 0.7, { rUp: 10, lUp: 10 }], [t0 + 1.0, { rFwd: 50, lFwd: 50, rUp: -12, lUp: -12 }]], t), t < t0 ? { bodyTilt: Math.sin(t * 13) * 2.5, rLeg: Math.sin(t * 26) * 3 } : { rFwd: t > t0 + 1 ? Math.sin(t * 16) * 12 : 0 })); face(Gw, t, [[0, 'furious'], [t0 + 0.2, 'exhausted'], [t0 + 0.95, 'smug']]);
      if (t < t0) { setp(tub, [0.3, 5.2 + Math.sin(t * 13) * 0.06, 1.2]); tub.rotation.set(0, 0, Math.sin(t * 13) * 0.04); } else { const u = (t - t0) / 1.25; setp(tub, arc([0.3, 5.2, 1.2], [0, 1, -25], 8.5, Math.min(1, u))); tub.rotation.set(-u * 4.2, 0, u * 0.4); }
      C(cam, t / d, [3.8, 1.8, 14.6], [3.2, 2.0, 13.4], [0.3, 4.3, 1], [0.1, 5.4 - sm(t, t0 + 0.8, d) * 1.0, -1], 21); if (t > t0 + 0.85) shake(cam, t, t0 + 0.85, 0.6); }; },
  // 21 — "It never came back."
  //   Blocking: night. Gwen sits on her doorstep under the glowing sign, chin on her fists, staring at the empty sky; she checks one way, then the other, and sags. Camera: slow push in from a low 3/4, lens 30; lamp + sign practicals.
  (S, cam) => { const E = G(S, cam, { time: 'night' }); const Gw = gwen(S, 'frown', [0, 0, 0], 0); allow(S, ['gwen', 'box']); E.key(3.5, 3.6, -2.5, 0.12, 0, 0xffd0a0);
    return (t, d) => { E.update(t); Gw.root.position.set(0.2, DSTEP[1] - 1.5 + 0.05, DSTEP[2] + 0.15); Gw.root.rotation.set(-0.12, 0, 0); Gw.pose(ps(SIT, idle(t, 0.6), { rFwd: 78, lFwd: 78, rUp: -16, lUp: -16, lean: 8 }, { turn: sml([[0, -24], [d * 0.3, -24], [d * 0.5, 26], [d * 0.75, 26], [d * 0.92, 0]], t), nod: sml([[0, -22], [d * 0.75, -22], [d * 0.95, 8]], t) })); face(Gw, t, [[0, 'frown'], [d * 0.8, 'droopy']]);
      C(cam, t / d, [3.6, 2.3, -0.2], [2.6, 2.6, -1.8], [0.2, 3.4, -10.3], [0.2, 3.3, -10.3], 28); }; },
  // 22 — "By Friday the diner was full, and the sky was empty."
  //   Blocking: inside, seen from behind the counter. Five customers on the stools face us, forks upright, drumming their fingers, all staring up past the camera at the back window. (b) Gwen at that window, hands on the sill,
  //   looking up at a sky with nothing in it. Camera: (a) dolly along the row of faces, lens 26; (b) 3/4 on Gwen at the window, lens 30.
  (S, cam) => { const E = DN(S, cam); const xs = [-7.4, -4.2, -1, 2.2, 5.4]; const Cs = [town(S, 3, 'bored', [0, 0, 0]), moe(S, 'unimpressed', [0, 0, 0]), town(S, 0, 'grumpy', [0, 0, 0]), town(S, 1, 'bored', [0, 0, 0]), town(S, 4, 'eyebrow', [0, 0, 0])]; Cs.forEach((A, i) => { if (i % 2 === 0) sitStool(A, xs[i]); else { A.root.position.set(xs[i], 0, 1.6); A.root.rotation.y = Math.PI; } }); const Gw = gwen(S, 'worried', [8.4, 0, -6.9], 180); E.key(-1, 5.5, -7.5, 1.0); E.key(9.5, 5.5, -2, 0.9, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.62]); E.update(t); Cs.forEach((A, i) => A.pose(ps(i % 2 === 0 ? ps(STOOL, drum(t, i * 1.3)) : { rUp: 34, lUp: 34, bob: Math.abs(Math.sin(t * 2.4 + i)) * 0.06 }, idle(t, 0.7, i), { nod: -16, turn: -14 - i * 3, tilt: Math.sin(t * 1.2 + i) * 3 })));
      Gw.pose(ps(idle(t), { rFwd: 52, lFwd: 52, nod: -24, lean: 8 })); if (k === 0) C(cam, q, [-7.6, 5.5, -8.5], [4.2, 5.5, -8.5], [-6.6, 5.3, -2], [4.8, 5.3, -2], 21); else { Gw.root.rotation.y = lerp(180, 24, sm(q, 0.35, 0.7)) * D; face(Gw, t, [[0, 'worried'], [d * 0.86, 'nervous']]); C(cam, q, [10.6, 5.0, 1.0], [10.2, 5.0, 0.0], [8.5, 4.7, -6.9], [8.5, 4.7, -6.9], 30); } }; },
  // 23 — "Gwen, where's the pie?" said Big Moe.
  //   Blocking: reverse from behind the counter: Big Moe on his stool, fork in his fist, leans over the counter toward us and asks; the old lady next to him nods along. Camera: medium close on Moe, slow push, lens 30.
  (S, cam) => { const E = DN(S, cam); const M = moe(S, 'unimpressed', [0, 0, 0]), L = town(S, 0, 'grumpy', [0, 0, 0]), P = town(S, 3, 'bored', [0, 0, 0]); sitStool(M, -1); sitStool(L, 3.8); sitStool(P, -6.4); E.key(-1, 5.6, -7.6, 1.2);
    return (t, d) => { E.update(t); M.pose(ps(STOOL, idle(t), talk(t), hit([[0, { lean: 0 }], [d * 0.25, { lean: 8, rFwd: 24, rUp: 14 }], [d * 0.6, { lean: 6, rFwd: 30, lUp: 30, lFwd: 10 }]], t))); face(M, t, [[0, 'unimpressed'], [d * 0.3, 'eyebrow'], [d * 0.8, 'stern']]);
      L.pose(ps(STOOL, idle(t, 1, 2), { nod: Math.max(0, Math.sin(t * 6)) * 10, turn: 22 })); P.pose(ps(STOOL, idle(t, 1, 3), { turn: -24 })); const h = hd(M); C(cam, t / d, [-0.2, 5.5, -8.6], [-0.6, 5.5, -8.2], [h[0], h[1] - 0.5, h[2]], [h[0], h[1] - 0.5, h[2]], 21); }; },
  // 24 — "So I baked one myself."
  //   Blocking: Gwen at the oven: rolls her sleeves (fists up), yanks the door, smoke; she turns to us holding a pie that is on fire a little, chin up, proud. Camera: over the counter, pushing in, lens 26.
  (S, cam) => { const E = DN(S, cam); const Gw = gwen(S, 'determined', [-7.3, 0, -7.4], -50); const pie = pie37(S, { burnt: true }); E.key(-6, 5.5, 1, 1.2); const fl = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.9, 7), new THREE.MeshBasicMaterial({ color: 0xff9a20, toneMapped: false })); S.add(fl);
    return (t, d) => { E.update(t); const tn = sm(t, d * 0.42, d * 0.62); E.oven(sm(t, d * 0.12, d * 0.3) * (1 - sm(t, d * 0.6, d * 0.8))); E.smoke(sm(t, d * 0.2, d * 0.5)); Gw.root.rotation.y = lerp(-50, 4, tn) * D;
      Gw.pose(ps(idle(t), hit([[0, { rFwd: 110, lFwd: 110, rUp: 20, lUp: 20 }], [d * 0.14, { rFwd: 70, lFwd: 70, lean: 12 }], [d * 0.5, { rFwd: 66, lFwd: 66, rUp: -10, lUp: -10, lean: 0 }], [d * 0.75, { rFwd: 80, lFwd: 80, rUp: -10, lUp: -10, nod: -8 }]], t))); face(Gw, t, [[0, 'determined'], [d * 0.7, 'proud']]);
      const m = mid(Gw); setp(pie.g, [m[0], m[1] + 0.1, m[2] + 0.4]); pie.g.visible = t > d * 0.36; pie.smoke(1, t); setp(fl, [m[0], m[1] + 1.0, m[2] + 0.4]); fl.visible = pie.g.visible; fl.scale.set(1 + Math.sin(t * 23) * 0.2, 0.8 + Math.abs(Math.sin(t * 17)) * 0.5, 1);
      C(cam, t / d, [-4.2, 5.6, 6.4], [-5.2, 5.2, 3.6], [-7.0, 4.2, -7], [-7.1, 4.3, -7], 26); }; },
  // 25 — "Moe took one bite, and cried. Not the good kind."
  //   Blocking: from behind the counter. (a) Moe forks a black lump into his mouth, chews once, twice — and stops. (b) Close: his face crumples and he bawls, tears flying. (c) Gwen, watching, winces and hides behind the pie tin.
  //   Camera: (a) medium lens 28; (b) close-up lens 36; (c) close on Gwen lens 34.
  (S, cam) => { const E = DN(S, cam); const M = moe(S, 'happy', [0, 0, 0]), L = town(S, 0, 'eyebrow', [0, 0, 0]); sitStool(M, -1); sitStool(L, 3.6); const Gw = gwen(S, 'eager', [-11, 0, 9], 100); const pie = pie37(S, { burnt: true }); setp(pie.g, [-1, 3.03, -4.7]); const tin = pie37(S, { burnt: true }); E.key(-1, 5.6, -7.6, 1.2); E.key(-8, 5.4, 7, 1, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.42, 0.78]); E.update(t); const tb = d * 0.14, ts = d * 0.36; M.pose(ps(STOOL, idle(t), hit([[0, { rFwd: 50 }], [tb, { rFwd: 128, rUp: -14, nod: 6 }], [tb + 0.3, { rFwd: 60 }]], t), t > tb && t < ts ? { bob: Math.abs(Math.sin((t - tb) * 9)) * 0.06, nod: Math.sin((t - tb) * 9) * 4 } : {}, t > d * 0.42 ? { bob: Math.abs(Math.sin(t * 10)) * 0.07, nod: 10 + Math.sin(t * 10) * 5, rFwd: 0, lean: 6 } : {})); face(M, t, [[0, 'happy'], [tb + 0.1, 'chill'], [ts, 'stunned'], [d * 0.42, 'sob']]);
      L.pose(ps(STOOL, idle(t, 1, 2), { turn: 30, lean: t > d * 0.42 ? -10 : 0 })); face(L, t, [[0, 'eyebrow'], [d * 0.45, 'appalled']]); pie.smoke(0.6, t); const m = mid(Gw); setp(tin.g, [m[0], m[1] + 0.9 * sm(t, d * 0.86, d * 0.95), m[2] + 0.2]); tin.g.rotation.set(sm(t, d * 0.86, d * 0.95) * 1.3, 100 * D, 0);
      Gw.pose(ps(idle(t), { rFwd: 60 + 50 * sm(t, d * 0.86, d * 0.95), lFwd: 60 + 50 * sm(t, d * 0.86, d * 0.95), rUp: -12, lUp: -12 })); face(Gw, t, [[0, 'eager'], [d * 0.8, 'wince']]); const h = hd(M);
      if (k === 0) C(cam, q, [0.6, 5.5, -8.6], [0.2, 5.4, -8.3], [h[0], h[1] - 0.9, h[2]], [h[0], h[1] - 0.8, h[2]], 20); else if (k === 1) C(cam, q, [-0.6, 5.6, -8.4], [-0.7, 5.6, -8.0], [h[0], h[1] - 0.2, h[2]], [h[0], h[1] - 0.2, h[2]], 27); else faceCam(cam, q, hd(Gw), 100, { dist: 7, lens: 34, side: 0.4, up: 0.2, push: 0.6, look: -0.5 }); }; },
  // 26 — "Somebody out there had been fixing my whole life."
  //   Blocking: golden hour outside. (a) Gwen stands with her back to us, a fistful of paper tags in her hand, small against the huge sky — the low sun, the ringed giant, the long shadows (silhouette shot toward the sun).
  //   (b) Front close-up: she looks up from the tags to the sky, worry turning to wonder. Camera: (a) low wide from behind, lens 20, slow rise; (b) close-up, lens 36.
  (S, cam) => { const E = G(S, cam); const Gw = gwen(S, 'worried', [-3.4, 0, 3.2], 208); const tg = [0, 1, 2].map(i => tag37(S, ['PLEASE', 'STOP.'], 1)); E.key(-4.5, 5, -3.5, 1.4);
    return (t, d) => { const [k, q] = seg(t, d, [0.52]); E.update(t); Gw.pose(ps(idle(t), { rFwd: 70, rUp: -8 }, { nod: sml([[0, 22], [d * 0.45, 22], [d * 0.7, -22]], t) })); face(Gw, t, [[0, 'worried'], [d * 0.72, 'awe']]); const h = pinky(Gw, 'R'); tg.forEach((g, i) => { setp(g, [h.x + (i - 1) * 0.3, h.y + 0.75 - i * 0.1, h.z - 0.1 * i]); g.rotation.set(0, 208 * D, (i - 1) * 0.3 + Math.sin(t * 2 + i) * 0.05); });
      if (k === 0) C(cam, q, [-0.6, 1.2, 12.6], [-0.9, 2.2, 11.4], [-5.2, 7.5, -8], [-5.2, 8.5, -8], 20); else faceCam(cam, q, hd(Gw), 208, { dist: 7, lens: 36, side: -0.6, up: -0.2, push: 0.8, look: -0.2 }); }; },
  // 27 — "And they had just quit."
  //   Blocking: the empty doorstep in flat evening light; a scrap of paper tumbles across it. Gwen's boots step up to it; the camera tilts up her apron to her face — jaw set, eyes on the sky. Camera: low tilt-up, lens 28.
  (S, cam) => { const E = G(S, cam); const Gw = gwen(S, 'frown', [0, 0, 0], 0); const sc = tag37(S, ['', ''], 1.2); E.key(2, 4, -4, 1.2);
    return (t, d) => { E.update(t); const x = lerp(4.6, 1.5, sm(t, 0, d * 0.45)); stand(Gw, x, -8.6, -70 + 60 * sm(t, d * 0.35, d * 0.55)); Gw.pose(ps(t < d * 0.45 ? walk(t, 0.9, 26) : idle(t), { nod: -18 * sm(t, d * 0.5, d * 0.8), rUp: 26 * sm(t, d * 0.6, d * 0.8), lUp: 26 * sm(t, d * 0.6, d * 0.8) })); face(Gw, t, [[0, 'frown'], [d * 0.66, 'determined']]);
      setp(sc, [-2.5 + t * 2.4, 0.9 + Math.abs(Math.sin(t * 5)) * 0.4, -9.6]); sc.rotation.set(t * 5, t * 3, 0); const k = sm(t, d * 0.4, d * 0.9); C(cam, 0, [lerp(-0.6, 0.4, k), lerp(1.0, 2.6, k), lerp(-4.4, -3.2, k)], [0, 0, 0], [lerp(0.2, 1.5, k), lerp(0.8, 4.5, k), -9.4], [0, 0, 0], 28); }; },
  // 28 — "Nobody had ever been to the far side of Pebble."
  //   Blocking: scale shot — the camera sinks from above the sunlit town, round the curve of the planet and down to its dark underside, where one tiny warm light glows. Camera: big orbit in elevation, lens 26.
  (S, cam) => { const E = G(S, cam, { farLit: true }); spaceLight(S, 60, 10, 0.5); spaceLight(S, 56, -55, 0.7);
    return (t, d) => { E.update(t); space(cam, t / d, [40, 32, 190], [56, -52, 150], 26, [0, -40, 0]); }; },
  // 29 — "Why walk, when you can throw?"
  //   Blocking: the plaza. The mail carrier (left) has a letter for the lady standing two metres to his right. He turns his back and throws it the other way; a beat later it whistles in from the right, round the planet,
  //   and she plucks it out of the air without looking. He tips his cap. Camera: wide, lens 22.
  (S, cam) => { const E = G(S, cam); const A = town(S, 1, 'happy', [-2.7, 0, 1.4], 60), L = town(S, 0, 'chill', [2.7, 0, 1.4], -40); const lt = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.6, 0.04), std({ color: 0xf8f4ea })); S.add(lt); E.key(0, 4.5, 9, 1.2);
    return (t, d) => { E.update(t); const t0 = d * 0.2, t1 = d * 0.58, ha = pinky(A, 'R'), hl = pinky(L, 'L');
      A.pose(ps(idle(t), anticipate(t, t0, 1.6), hit([[0, { rFwd: 80 }], [t0 - 0.12, { rFwd: 30, rUp: 20, bodyTurn: 30 }], [t0 + 0.1, { rUp: 110, rFwd: 20, bodyTurn: 50 }], [t0 + 0.6, { rUp: 10, bodyTurn: 0 }], [t1 + 0.3, { rUp: 10 }], [t1 + 0.55, { rUp: 150, rFwd: 40, nod: 8 }]], t), look(lookAt(A, hd(L)), sm(t, t0 + 0.3, t0 + 0.6)))); face(A, t, [[0, 'happy'], [t1 + 0.2, 'cheerful']]);
      L.pose(ps(idle(t, 1, 2), hit([[t1 - 0.3, {}], [t1 - 0.05, { lUp: 120, lFwd: 10 }], [t1 + 0.06, { lUp: 126, lFwd: 0, bodyTilt: -4 }], [t1 + 0.7, { lUp: 20, lFwd: 70 }]], t), look(lookAt(L, hd(A))))); face(L, t, [[0, 'chill'], [t1 + 0.2, 'smug']]);
      if (t < t0) setp(lt, [ha.x, ha.y, ha.z + 0.2]); else if (t < t1 - 0.3) fly(lt, t, t0, 0.5, [ha.x, ha.y, ha.z], [-24, 9, 2], 3, 12); else if (t < t1) setp(lt, arc([26, 9, 2], [hl.x, hl.y, hl.z], 2, clamp01((t - t1 + 0.3) / 0.3))); else { setp(lt, [hl.x, hl.y, hl.z + 0.1]); lt.rotation.set(0, 0, 0.2); }
      C(cam, t / d, [0.5, 4.2, 17.6], [0.2, 4.0, 16.2], [0, 3.7, 1.4], [0, 3.7, 1.4], 22); }; },
  // 30 — "So I climbed into the trash can."
  //   Blocking: the plaza. The diner's dented trash can stands centre; Gwen marches up, tosses the lid in the air, vaults in feet first (the can rocks), catches the lid and claps it on her head like a helmet. Moe, behind, stares.
  //   Camera: medium wide, slight low angle, lens 24.
  (S, cam) => { const E = G(S, cam); const can = trashCan37(S); setp(can.g, [0.6, 0, 1.2]); const Gw = gwen(S, 'determined', [-2.4, 0, 1.2], 70); const M = moe(S, 'confused', [4.4, 0, -3.4], -24); allow(S, ['gwen', 'moe']); E.key(0, 4.5, 9, 1.2);
    return (t, d) => { E.update(t); const tj = d * 0.3, tlnd = tj + 0.45; const u = clamp01((t - tj) / 0.45); const p = arc([-2.4, 0, 1.2], [0.6, 0.9, 1.2], 3.4, u); Gw.root.position.set(p[0], p[1] + (t > tlnd ? -bounce(t - tlnd, 0.25) : 0), p[2]); Gw.root.rotation.y = lerp(70, 8, sm(t, tj, tlnd)) * D;
      Gw.pose(ps(idle(t), anticipate(t, tj, 2.5), u > 0 && u < 1 ? { rLeg: 50, lLeg: 30, rUp: 80, lUp: 80 } : u >= 1 ? hit([[tlnd, { rUp: 80, lUp: 80 }], [tlnd + 0.25, { rUp: 48, lUp: 48 }], [tlnd + 0.5, { rUp: 168, lUp: 48 }], [tlnd + 0.85, { rUp: 48, lUp: 48 }]], t) : { rFwd: 30 })); face(Gw, t, [[0, 'determined'], [tlnd + 0.7, 'smug']]);
      can.g.rotation.z = t > tlnd ? Math.sin((t - tlnd) * 14) * 0.08 * Math.exp(-(t - tlnd) * 3) : 0; const lu = clamp01((t - tj + 0.2) / 1.0); const H = headOf(Gw); if (t < tj - 0.2) setp(can.lid, [0, 3.25, 0]); else if (lu < 1) { setp(can.lid, [0, 3.25 + Math.sin(lu * Math.PI) * 5.5 + lu * 3.1, 0]); can.lid.rotation.set(lu * 12, 0, 0); } else { can.lid.position.set(0, 6.15, 0); can.lid.rotation.set(0, 0, 0); }
      M.pose(ps(idle(t, 1, 3), hit([[tlnd, {}], [tlnd + 0.3, { rUp: 30, lUp: 30, lean: -6 }]], t), look(lookAt(M, hd(Gw))))); face(M, t, [[0, 'confused'], [tlnd, 'stunned']]);
      C(cam, t / d, [1.4, 2.6, 13.6], [1.0, 2.8, 12.2], [0.4, 3.9, 1.2], [0.6, 4.2, 1.2], 24); }; },
  // 31 — "Moe," I said. "Throw me away. Hard."
  //   Blocking: (a) close on Gwen in the can, lid on her head, jabbing a finger at the sky. (b) Moe: blank → looks at the can → at the sky → cracks his knuckles with a slow grin. Camera: two 3/4 close-ups, lens 34 / 32.
  (S, cam) => { const E = G(S, cam); const R = canRig(S, 'determined'); setp(R.rig, [-0.6, 0, 1.2]); const M = moe(S, 'blank', [4.6, 0, 2.0], -62); allow(S, ['gwen', 'moe']); E.key(0, 5.5, 9, 1.2);
    return (t, d) => { const [k, q] = seg(t, d, [0.58]); E.update(t); R.Gw.pose(ps(idle(t, 0.6), talk(t), { lUp: 48 }, hit([[0, { rUp: 48 }], [d * 0.22, { rUp: 168, rFwd: 10 }], [d * 0.5, { rUp: 160, rFwd: 18 }]], t), { turn: 30 })); face(R.Gw, t, [[0, 'determined'], [d * 0.4, 'stern']]);
      const b = d * 0.58; M.pose(ps(idle(t, 1, 2), { nod: sml([[b, 0], [b + 0.25, 14], [b + 0.55, -22], [b + 0.9, 0]], t) }, hit([[b + 0.8, {}], [b + 1.05, { rFwd: 74, lFwd: 74, rUp: -34, lUp: -34 }]], t), { rFwd: t > b + 1.05 ? Math.sin(t * 20) * 3 : 0 })); face(M, t, [[0, 'blank'], [b + 0.3, 'confused'], [b + 0.9, 'evil']]);
      if (k === 0) { const h = hd(R.Gw); C(cam, q, [h[0] + 2.2, h[1] - 0.4, h[2] + 8.6], [h[0] + 1.8, h[1] - 0.4, h[2] + 7.6], [h[0], h[1] - 0.6, h[2]], [h[0], h[1] - 0.6, h[2]], 33); } else faceCam(cam, q, hd(M), -62, { dist: 7.4, lens: 32, side: 0.9, up: 0.1, push: 0.8, look: -0.4 }); }; },
];
