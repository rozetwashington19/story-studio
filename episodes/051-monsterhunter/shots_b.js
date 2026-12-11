// Episode 051 (My Mom Caught 99 Monsters) — lines 37–71: slippers, The Look, the bridge, the bow, the truth, the medal, the last bow.
import * as THREE from 'three';
import { idle, walk, run, D, camPath as C, seg, hit, talk, lookAt, anticipate, POSES, monster, dust44, burst44, trap51, cupcake51, bow51, barrel51, bush51, teacup51, spool51, bridge51, goat51, frog51, mirror51, medal51 } from '../../engine/kit.js';
import { monty, mom, mk, ps, ramp, sm, lerp, lerp3, place, faceCam, hd, hw, hn, sml, shake, look, face, V, V3, hold, FLAIL, TEA, YARD, SWAMP, KIT, bog, caught, fluffy, swampMom, tiedUp, cont, MAYOR, KID, MOM30, crowdP, B51, K51, KT51 } from './common.js';
import { MON2, HANG, MOMP, MONP, hang } from './shots_a.js';

const TR = B51.trap, PINK = 0xff5aa8, HOLD2 = [9, 23, -2];
const MRY = 200;                                                   // Mom faces the monster (and a little toward the lens on its side)
// the stand-off: swamp + monster at MON2 holding Monty out to the side + Mom on her mark with her tea
const standoff = (S, cam, { held = true, mf = 'stern', nf = 'terror' } = {}) => { const E = SWAMP(S, cam); const m = bog(S, MON2); const Mo = swampMom(S, mf, MOMP, MRY); const cup = teacup51(S, 0.85); const A = monty(S, nf, MONP, 190); S.userData.creep = 0;
  const hold_ = (t, p = HOLD2) => { m.reach('L', V(...p), 1); m.grip('L', 1); const h = m.hand('L'); hang(A, [h.x, h.y + 0.4, h.z + 1.2], 190, Math.sin(t * 2.4) * 0.06); A.pose({ rUp: 150, lUp: 150, lLeg: 24 + Math.sin(t * 3) * 6 }); };
  const tea = (t, extra = {}) => { Mo.pose(ps(idle(t), TEA, extra)); hold(cup, Mo, 'R', -0.3, 0, 0.2); }; return { E, m, Mo, cup, A, hold_, tea }; };
const pinkKey = (S, at, k = 0) => { const L = new THREE.PointLight(0xff9ac8, k * 0.3, 22, 1.5); L.position.set(at[0] - 2.5, at[1] + 2, at[2] + 6); S.add(L); const W = new THREE.PointLight(0xe8eeff, 9, 16, 1.5); W.position.set(at[0] + 0.6, at[1], at[2] - 1); S.add(W); L.userData.k = 0.3; return L; };
// 49–50 as one action: the monster sits (boom), then flinches on "Two."
const sitShot = (S, cam) => { const X = standoff(S, cam, { held: false, nf: 'stunned' }); const du = dust44(S, 30, 0x8a8a70); place(X.Mo, MOMP[0], 0, MOMP[2], 180);
  return (t, d) => { X.E.update(t, cam); const s = hn([[0, 0.25], [0.32, 1]], t, x => x * x); const fl = t > 0.68 ? Math.exp(-(t - 0.68) * 8) : 0; X.m.set({ sit: s, brow: -1, lids: 0, jaw: 0.1, squash: (t > 0.32 ? Math.exp(-(t - 0.32) * 7) * 1.4 : 0) + fl * 0.8, lean: 0.05 - fl * 0.08 }); X.m.rest('R', t); X.m.rest('L', t); if (s > 0.6) { X.m.reach('R', V(-9, 5.4, -0.5)); X.m.reach('L', V(9, 5.4, -0.5)); } X.m.look(V(-7, 4, 10)); du(t, [0, 0.6, -6], 0.32, 16, 4);
    X.Mo.pose(ps(idle(t), TEA, { lUp: 150, lFwd: 10 }, t > 0.68 ? { bob: fl * 0.1, lUp: 10 * fl } : {})); hold(X.cup, X.Mo, 'R', -0.3, 0, 0.2); X.A.pose(ps(idle(t), { nod: -22 }, t > 0.32 ? { bob: Math.exp(-(t - 0.32) * 6) * 0.3 } : {}));
    C(cam, t / d, [-13, 2.6, 26], [-12.4, 2.8, 25], [-1, 8.5, -6], [-1, 8.2, -6], 20); shake(cam, t, 0.32, 2.2, 0.5); }; };

export const SHOTS_B = [
  // 37 — And then I heard slippers.
  //   Blocking: Monty, upside down, mid-count, stops. His head turns toward a sound off to his right; the monster's pupils slide the same way a beat later.
  //   Camera: close on his upside-down face, the teeth soft behind him; tiny push (lens 36).
  (S, cam) => { const X = standoff(S, cam); X.Mo.root.visible = false; X.cup.visible = false; S.userData.dofScale = 0.4;
    return (t, d) => { X.E.update(t, cam); X.m.set({ lean: 0.14, jaw: 0.8 - sm(t, d * 0.3, d * 0.7) * 0.3, brow: 0.1 }); X.m.rest('R', t); X.hold_(t, HANG); X.m.look(t > d * 0.5 ? V(-12, 6, 14) : V(2, 20, 2)); X.A.pose({ rUp: 150, lUp: 150, lLeg: 24, turn: hn([[d * 0.25, 0], [d * 0.55, 34]], t), tilt: hn([[d * 0.25, 0], [d * 0.55, 8]], t) }); face(X.A, t, [[0, 'nervous'], [d * 0.3, 'confused']]);
      const hp = hw(X.A); C(cam, t / d, [hp[0] + 1.4, hp[1] + 0.3, hp[2] + 6.6], [hp[0] + 1.1, hp[1] + 0.2, hp[2] + 6.0], [hp[0], hp[1] + 0.4, hp[2]], [hp[0], hp[1] + 0.4, hp[2]], 36); }; },
  // 38 — Squelch. Squelch. Squelch.
  //   Blocking: mud level. Two fluffy pink slippers, already caked, march through the swamp toward us: three unhurried steps, a splat of mud on each.
  //   Camera: on the ground in front of the feet, backing away a little (lens 36). Legs only.
  (S, cam) => { const E = SWAMP(S, cam, { bridge: false }); const Mo = swampMom(S, 'flat', [-8, 0, 19], 180); const du = [0, 1, 2].map(() => dust44(S, 10, 0x5a4a30)); const L = new THREE.PointLight(0xffd0e8, 26, 16, 1.5); S.add(L); S.userData.creep = 0;
    return (t, d) => { E.update(t, cam); const z = 19.5 - t / d * 4.2; place(Mo, -8, 0, z, 180); Mo.pose(walk(t, 1.15, 22)); [0.12, 0.45, 0.78].forEach((f, i) => du[i](t, [-8 + (i % 2 ? 0.5 : -0.5), 0.2, 19.3 - f * 4.2], d * f, 1.6, 1.0)); L.position.set(-7, 2, z - 3);
      C(cam, t / d, [-6.6, 0.6, 8.6], [-6.8, 0.65, 7.8], [-8, 1.0, z], [-8, 1.0, z], 32); [0.12, 0.45, 0.78].forEach(f => shake(cam, t, d * f, 0.25, 0.15)); }; },
  // 39 — It was my mom. In her robe. With her tea.
  //   Blocking: tilt up from the slippers: pink robe, belt, a teacup held level, and Mom's face — glasses, perm, completely unbothered. She takes a sip while a foot the size of a shed stands behind her out of focus… no: behind her is only mist; the monster is in front of her.
  //   Camera: slow tilt from mud to face from the monster's side, ending in a medium close-up (lens 32).
  (S, cam) => { const E = SWAMP(S, cam, { bridge: false }); const Mo = swampMom(S, 'flat', MOMP, MRY); const cup = teacup51(S, 0.85); const L = pinkKey(S, [-5.5, 4.5, 6], 16); S.userData.creep = 0;
    return (t, d) => { E.update(t, cam); const sip = hn([[d * 0.7, 0], [d * 0.88, 1]], t); Mo.pose(ps(idle(t), TEA, { rFwd: 62 + sip * 38, nod: sip * 8 })); hold(cup, Mo, 'R', -0.3, 0, 0.2);
      const u = sm(t, 0, d * 0.72); C(cam, 0, lerp3([-8.0, 0.9, 4.4], [-8.6, 3.7, 4.0], u), [0, 0, 0], lerp3([-7, 0.5, 10], [-7, 3.9, 10], u), [0, 0, 0], 32); }; },
  // 40 — "Mom, run!"
  //   Blocking: Monty, upside down, yelling, arms windmilling.
  //   Camera: close, shaky (lens 34).
  (S, cam) => { const X = standoff(S, cam); X.Mo.root.visible = false; X.cup.visible = false; S.userData.dofScale = 0.4;
    return (t, d) => { X.E.update(t, cam); X.m.set({ lean: 0.14, jaw: 0.4, brow: 0.1 }); X.m.rest('R', t); X.hold_(t, HANG); X.A.pose(ps(FLAIL(t, 1.4), talk(t, 1.5))); face(X.A, t, [[0, 'yell']]);
      const hp = hw(X.A); C(cam, t / d, [hp[0] - 1.6, hp[1] + 0.6, hp[2] + 7.0], [hp[0] - 1.4, hp[1] + 0.5, hp[2] + 6.4], [hp[0], hp[1] + 0.6, hp[2]], [hp[0], hp[1] + 0.6, hp[2]], 34); shake(cam, t, 0, 0.6, 0.5); }; },
  // 41 — She didn't run. She gave it The Look.
  //   Blocking: (a) Mom lowers her teacup, slowly, and lifts her chin. (b) THE LOOK: her face fills the frame, one eyebrow down, glasses glinting; the mist around her turns pink and the fireflies scatter.
  //   Camera: (a) low medium from the monster's side (lens 30); (b) crash zoom to an extreme close-up, lens 36 → 50.
  (S, cam) => { const E = SWAMP(S, cam, { bridge: false }); const Mo = swampMom(S, 'flat', MOMP, MRY); const cup = teacup51(S, 0.85); const L = pinkKey(S, [-5.6, 4.6, 6.4], 0); const bs = burst44(S, 40, PINK); S.userData.creep = 0;
    return (t, d) => { E.update(t, cam); const [k, p] = seg(t, d, [0.46]); const c0 = d * 0.46; Mo.pose(ps(idle(t, 0.5), { rFwd: 62 - sm(t, 0.1, c0) * 44, rUp: -8, nod: -sm(t, 0.2, c0) * 10 - (k ? 4 : 0), tilt: k ? -5 : 0 })); hold(cup, Mo, 'R', -0.3, 0, 0.2); face(Mo, t, [[0, 'flat'], [c0, 'stern']]);
      L.intensity = k ? 4 + sm(t, c0, c0 + 0.3) * 16 : sm(t, 0, c0) * 3; bs(t, [-7, 4.2, 9.4], c0 + 0.05, { speed: 12, size: 0.5, life: 0.8, grav: 0 });
      const h = hd(Mo); if (k === 0) C(cam, p, [-8.6, 1.8, 3.0], [-8.4, 2.0, 3.8], [-7, 3.5, 10], [-7, 3.7, 10], 30); else { const z = hn([[0, 0], [0.28, 1]], p, x => 1 - Math.pow(1 - x, 3)); C(cam, 0, lerp3([-5.2, 3.9, 3.4], [-6.1, 4.05, 6.1], z), [0, 0, 0], [h[0], h[1] - 0.05, h[2]], [0, 0, 0], lerp(36, 50, z)); shake(cam, t, c0 + 0.25, 0.5, 0.4); } }; },
  // 42 — The monster stopped chewing.
  //   Blocking: the huge face: chewing, cheeks full — and it stops dead. Pupils shrink to dots and slide down to the tiny pink figure; the brows tip up; one slow swallow.
  //   Camera: close on the face from below-right, pushing in (lens 28). Monty dangles at the edge of frame.
  (S, cam) => { const X = standoff(S, cam);
    return (t, d) => { X.E.update(t, cam); const f = d * 0.36, fr = t > f; X.m.set({ lean: 0.14, jaw: fr ? 0.12 : 0.12 + Math.abs(Math.sin(t * 13)) * 0.3, cheeks: 0.8, brow: fr ? -1 : 0.3, squash: fr ? hn([[d * 0.7, 0], [d * 0.8, 1], [d * 0.95, 0]], t) : 0 }); X.m.rest('R', t); X.hold_(t); X.m.look(fr ? V(-7, 4, 10) : V(9, 18, 2)); X.m.eyes.forEach(e => e.pu.scale.set(fr ? 0.5 : 1, fr ? 0.5 : 1, 0.4)); X.tea(t);
      C(cam, t / d, [-6, 11, 25], [-5.4, 12, 22.5], [0.5, 20, -4], [0.5, 20.3, -4], 26); if (fr) shake(cam, t, f, 0.5, 0.25); }; },
  // 43 — "Put. Him. Down."
  //   Blocking: Mom from below: three words, three small downward jabs of her free hand, cup perfectly level in the other.
  //   Camera: low hero angle, 3/4, slight push (lens 32); pink rim on her perm.
  (S, cam) => { const E = SWAMP(S, cam, { bridge: false }); const Mo = swampMom(S, 'stern', MOMP, MRY); const cup = teacup51(S, 0.85); pinkKey(S, [-5.6, 4.6, 6.4], 26); S.userData.creep = 0;
    return (t, d) => { E.update(t, cam); const j = [0.08, 0.4, 0.72].reduce((a, f) => a + (t > d * f && t < d * f + 0.22 ? Math.sin((t - d * f) / 0.22 * Math.PI) : 0), 0); Mo.pose(ps(idle(t, 0.5), TEA, { lFwd: 70 - j * 40, lUp: 14, bob: -j * 0.05, nod: 4 + j * 5 }, talk(t, 0.8))); hold(cup, Mo, 'R', -0.3, 0, 0.2);
      C(cam, t / d, [-8.8, 1.7, 5.0], [-8.6, 1.9, 5.5], [-7, 3.7, 10], [-7, 3.8, 10], 32); }; },
  // 44 — It put me down. It even dusted me off.
  //   Blocking: the hand lowers Monty, turns him the right way up and stands him on the mud; then one finger the size of a canoe brushes his shoulder, twice. He wobbles each time, hat askew.
  //   Camera: medium from the right at Monty's height, the hand coming down into frame (lens 26).
  (S, cam) => { const X = standoff(S, cam, { nf: 'dizzy' }); X.Mo.root.visible = false; X.cup.visible = false;
    return (t, d) => { X.E.update(t, cam); const k = sm(t, 0, d * 0.42), P = V(...HOLD2).lerp(V(MONP[0], 6.2, MONP[2] - 0.6), k); const b = [0.6, 0.8].reduce((a, f) => a + (t > d * f && t < d * f + 0.25 ? Math.sin((t - d * f) / 0.25 * Math.PI) : 0), 0); if (t > d * 0.5) P.set(MONP[0] + 2.4 - b * 2.0, 7.4, MONP[2] - 0.8);
      X.m.set({ lean: lerp(0.14, 0.86, sm(t, 0, d * 0.4)), brow: -0.9, jaw: 0.05 }); X.m.rest('R', t); X.m.reach('L', P, 1); X.m.grip('L', t < d * 0.45 ? 1 : 0.2); X.m.look(V(-7, 4, 10)); const h = X.m.hand('L');
      X.A.root.rotation.order = 'YXZ'; if (t < d * 0.45) { X.A.root.position.set(h.x, lerp(h.y + 0.4, 0, k * k), h.z + 1.2); X.A.root.rotation.set(Math.PI * (1 + k), 20 * D, 0); X.A.pose({ rUp: 150 - k * 130, lUp: 150 - k * 130 }); } else { X.A.root.position.set(MONP[0], 0, MONP[2]); X.A.root.rotation.set(0, 20 * D, 0); X.A.pose(ps(idle(t), { bodyTilt: -b * 12, tilt: -b * 8, rUp: 20, lUp: 20, bob: -b * 0.06 })); if (X.A.blob) X.A.blob.visible = true; }
      face(X.A, t, [[0, 'dizzy'], [d * 0.55, 'stunned']]); C(cam, t / d, [11, 3.2, 15], [10, 3.6, 14], [3.4, 5.5, 4], [3.2, 4.6, 4.5], 26); }; },
  // 45 — "And the bridge."
  //   Blocking: Mom, close: one eyebrow, head tipped toward the missing bridge, a small sideways point.
  //   Camera: 3/4 close-up (lens 38).
  (S, cam) => { const E = SWAMP(S, cam, { bridge: false }); const Mo = swampMom(S, 'eyebrow', MOMP, MRY); const cup = teacup51(S, 0.85); pinkKey(S, [-5.6, 4.6, 6.4], 22); S.userData.creep = 0;
    return (t, d) => { E.update(t, cam); Mo.pose(ps(idle(t, 0.5), TEA, hit([[0, {}], [0.25, { lUp: 80, tilt: -8 }]], t), talk(t, 0.8))); hold(cup, Mo, 'R', -0.3, 0, 0.2); faceCam(cam, t / d, hd(Mo), MRY, { dist: 5.6, lens: 38, side: -0.9, up: 0.1 }); }; },
  // 46 — It coughed up the bridge.
  //   Blocking: wide. The monster turns toward the gap, heaves once (cheeks like wrecking balls) and coughs: the whole missing span shoots out of its mouth, tumbles end over end and slams down exactly between the two stubs. Mom doesn't look round.
  //   Camera: far wide from the front right, monster left, bridge right; shake on the landing (lens 20).
  (S, cam) => { const X = standoff(S, cam, { held: false, nf: 'stunned', mf: 'stern' }); const sp = X.E.bridge; const du = dust44(S, 24, 0xbfd8e8); const [bx, , bz] = K51.bridge; place(X.A, MONP[0], 0, MONP[2], 120);
    return (t, d) => { X.E.update(t, cam); const c0 = d * 0.34, c1 = d * 0.72; const hv = Math.sin(ramp(t, 0, c0) * Math.PI); X.m.set({ turn: 0.85, lean: 0.25 - hv * 0.3 + (t > c0 ? Math.exp(-(t - c0) * 5) * 0.4 : 0), cheeks: t < c0 ? 0.3 + hv * 1.1 : 0.01, jaw: t > c0 ? Math.max(0.1, 1 - (t - c0) * 1.2) : 0, brow: -0.6 }); X.m.rest('R', t); X.m.rest('L', t); X.m.look(V(bx, 2, bz));
      sp.visible = t > c0; if (t > c0) { const u = ramp(t, c0, c1), mo = X.m.mouth(); sp.position.set(lerp(mo.x + 2, bx, u), lerp(mo.y, 1.25, u) + Math.sin(u * Math.PI) * 9, lerp(mo.z, bz, u)); sp.rotation.set(0, (1 - u) * 1.2, (1 - u) * 5); const s = 0.3 + 0.7 * sm(u, 0, 0.5); sp.scale.setScalar(s); } du(t, [bx, 1, bz + 2], c1, 8, 3);
      X.tea(t); X.A.pose(ps(idle(t), look(lookAt(X.A, [bx, 4, bz]), 0.8))); C(cam, t / d, [17, 5, 47], [16.4, 5.4, 45], [13, 8.5, -6], [13, 8, -6], 20); shake(cam, t, c1, 1.8, 0.45); }; },
  // 47 — And one very confused goat.
  //   Blocking: the mended bridge. A white goat drops onto the planks a beat after it, legs stiff, looks left, looks right, shakes itself and walks off with what dignity it has.
  //   Camera: close and low on the span, the goat centre, small push (lens 30).
  (S, cam) => { const E = SWAMP(S, cam); const [bx, , bz] = K51.bridge; E.bridge.visible = true; const Gt = goat51(S, 1.25); E.key(bx - 2, 6, bz + 9, 5, 1, 0xdfe8ff);
    return (t, d) => { E.update(t, cam); const ld = d * 0.16, w0 = d * 0.66; const y = t < ld ? 1.42 + (1 - t / ld) * 7 : 1.42 + Math.abs(Math.sin((t - ld) * 12)) * Math.exp(-(t - ld) * 6) * 0.7; const wx = t > w0 ? (t - w0) * 3.4 : 0; Gt.g.position.set(bx - 1 + wx, y, bz); Gt.g.rotation.y = (t > w0 ? 90 : 35) * D; Gt.walk(t, t > w0 ? 1 : 0);
      Gt.head.rotation.y = t > ld && t < w0 ? hn([[ld + 0.1, 0], [d * 0.34, 0.9], [d * 0.5, -0.9], [d * 0.62, 0]], t) : 0; Gt.g.rotation.z = t > d * 0.5 && t < w0 ? Math.sin(t * 50) * 0.05 : 0;
      C(cam, t / d, [bx + 2.4, 3.2, bz + 9.5], [bx + 2.0, 3.3, bz + 8.6], [bx - 0.4, 2.9, bz], [bx + 0.2, 2.9, bz], 30); shake(cam, t, ld, 0.4, 0.2); }; },
  // 48 — Then she started counting. "One."
  //   Blocking: over Mom's shoulder, looking up: she raises one arm, finger to the sky. Forty feet above her the monster's eyes go round; its knees start to bend.
  //   Camera: low over-the-shoulder hero shot of the monster with Mom small in the bottom corner (lens 22).
  (S, cam) => { const X = standoff(S, cam, { held: false, nf: 'stunned' }); place(X.Mo, MOMP[0], 0, MOMP[2], 180);
    return (t, d) => { X.E.update(t, cam); const u0 = d * 0.5; X.m.set({ sit: sm(t, d * 0.75, d) * 0.25, brow: -1, lids: 0, jaw: 0.1 + sm(t, u0, u0 + 0.2) * 0.25, lean: 0.1, bob: Math.sin(t * 30) * 0.06 }); X.m.rest('R', t); X.m.rest('L', t); X.m.look(V(-7, 5, 10)); X.m.eyes.forEach(e => e.pu.scale.set(0.6, 0.6, 0.4));
      X.Mo.pose(ps(idle(t, 0.5), TEA, hit([[u0 - 0.2, {}], [u0, { lUp: 150, lFwd: 10 }]], t))); hold(X.cup, X.Mo, 'R', -0.3, 0, 0.2); X.A.pose(ps(idle(t), { nod: -22 }));
      C(cam, t / d, [-11.5, 2.2, 19], [-11, 2.4, 18], [-2, 13, -6], [-2, 12.6, -6], 22); }; },
  // 49 — It sat down.   50 — "Two."   (one continuous shot: see sitShot)
  cont(sitShot, 0, 0.92),
  cont(sitShot, 0.68, 0.92),
  // 51 — It tied itself up. With a pink bow from her pocket.
  //   Blocking: (a) Mom pulls a spool of pink ribbon out of her robe pocket and lobs it straight up without looking. (b) the sitting monster catches it; three rope rings snap round its middle one after another; both hands go up to its head, fumble, and come away from a perfect pink bow. It folds its hands on its knees and tries a smile.
  //   Camera: (a) medium on Mom, tilting up after the spool (lens 30); (b) wide low front of the monster, slow push; Monty in the corner (lens 22).
  (S, cam) => { const X = standoff(S, cam, { held: false, nf: 'stunned' }); const sp = spool51(S, 1.6); const bs = burst44(S, 50, PINK); pinkKey(S, [-5.6, 4.6, 6.4], 22);
    return (t, d) => { X.E.update(t, cam); const [k, p] = seg(t, d, [0.27]); const c = d * 0.27, th = c * 0.55; const pu = p; const K = k ? ramp(p, 0.08, 0.5) : 0; const tie = k ? sm(p, 0.45, 0.6) - sm(p, 0.72, 0.86) : 0; const bw = k && p > 0.66;
      X.m.set({ sit: 1, brow: -0.8, lids: 0, jaw: bw ? 0.12 : 0.05, lean: 0.06, bob: Math.sin(t * 1.8) * 0.08, tilt: tie * Math.sin(t * 14) * 0.02 }); const [mx, , mz] = MON2; X.m.reach('R', V(mx - 9, 5.4, mz + 11.5).lerp(V(mx - 2.5, 27, mz + 5), tie), 1); X.m.reach('L', V(mx + 9, 5.4, mz + 11.5).lerp(V(mx + 2.5, 27, mz + 5), tie), 1);
      X.m.ropes.visible = K > 0; X.m.ropes.userData.set(K); X.m.bow.visible = bw; if (bw) X.m.bow.scale.setScalar(6.5 * hn([[0.66, 0.2], [0.76, 1]], p)); X.m.look(k ? V(-7, 4, 10) : V(-7, 14, 10)); bs(t, [0, 26, -6], c + (d - c) * 0.66, { speed: 16, size: 0.9, life: 0.8, grav: 4 });
      X.Mo.pose(ps(idle(t, 0.5), TEA, hit([[0.05, { lFwd: 10 }], [th - 0.12, { lFwd: 40, lUp: -10 }], [th + 0.1, { lUp: 150, lFwd: 20 }], [c, { lUp: 20 }]], t))); hold(X.cup, X.Mo, 'R', -0.3, 0, 0.2); const u = ramp(t, th, c + 0.3); sp.visible = t > 0.1 && u < 1; if (t <= th) hold(sp, X.Mo, 'L', -0.3, 0, 0.3); else sp.position.set(lerp(-7, -4, u), 4 + u * 22, lerp(9.6, 2, u)); sp.rotation.x = t * 9;
      X.A.pose(ps(idle(t), { nod: -24 })); if (k === 0) C(cam, p, [-3.4, 2.2, 0.6], [-3.6, 2.6, 1.2], [-7, 3.8, 10], [-7, 7.5, 10], 28); else C(cam, p, [9, 5, 31], [7.5, 6, 27], [0, 11.5, -10], [0, 12.5, -10], 22); }; },
  // 52 — I looked at the bow. I looked at her slippers.
  //   Blocking: (a) Monty, close, head tipped back at the bow up there. (b) his eyeline drops: Mom's muddy slippers in the muck, one of them tapping. (c) back to Monty: the penny drops — whoa → gasp.
  //   Camera: (a) 3/4 close-up from the monster's side (lens 36); (b) ground-level insert (lens 40); (c) push-in (lens 38).
  (S, cam) => { const X = standoff(S, cam, { held: false, nf: 'confused' }); pinkKey(S, [-6.4, 1.6, 7.6], 14);
    return (t, d) => { X.E.update(t, cam); const [k, p] = seg(t, d, [0.36, 0.66]); tiedUp(X.m, t); X.m.look(V(-7, 4, 10)); X.tea(t, { lLeg: 0 }); X.Mo.legL.rotation.x = -Math.max(0, Math.sin(t * 9)) * 0.22;
      X.A.pose(ps(idle(t), { nod: k === 0 ? -30 : k === 2 ? hn([[d * 0.66, 20], [d * 0.66 + 0.3, -4]], t) : 20, turn: k === 0 ? 0 : -30 * (k === 2 ? 1 - ramp(p, 0, 0.3) : 1) }, k === 2 ? hit([[d * 0.72, {}], [d * 0.84, { rUp: 40, lUp: 40, lean: -6 }]], t) : {})); face(X.A, t, [[0, 'confused'], [d * 0.66, 'whoa'], [d * 0.82, 'gasp']]);
      const h = hd(X.A); if (k === 0) faceCam(cam, p, h, 190, { dist: 6.4, lens: 36, side: 1.0, up: -0.5, look: 0 }); else if (k === 1) C(cam, p, [-5.6, 0.6, 6.4], [-5.9, 0.6, 7.0], [-7, 0.55, 9.8], [-7, 0.55, 9.8], 40); else faceCam(cam, p, h, 190, { dist: 6.0, lens: 38, side: 0.6, up: 0.1, push: 1.2 }); }; },
  // 53 — "Ninety-nine monsters. That was you?"
  //   Blocking: two-shot in front of the tied-up monster (its bow and ropes fill the background). Monty points at the monster, at the bow, at her; Mom sips.
  //   Camera: front medium two-shot, slow push (lens 30).
  (S, cam) => { const X = standoff(S, cam, { held: false, nf: 'stunned', mf: 'classic' }); place(X.A, 2.5, 0, 8, -62); place(X.Mo, -2.2, 0, 8.6, 66);
    return (t, d) => { X.E.update(t, cam); tiedUp(X.m, t); X.m.look(V(0, 4, 9)); X.A.pose(ps(idle(t), hit([[0, { lUp: 20 }], [0.25, { lUp: 120, lFwd: -30 }], [d * 0.5, { lUp: 120, lFwd: -30 }], [d * 0.62, { rFwd: 92, rUp: -14 }]], t), talk(t, 1), look(lookAt(X.A, hd(X.Mo)), 0.7))); face(X.A, t, [[0, 'stunned'], [d * 0.5, 'appalled']]);
      const sip = Math.sin(ramp(t, d * 0.45, d * 0.95) * Math.PI); X.Mo.pose(ps(idle(t, 0.5), TEA, { rFwd: 62 + sip * 36, nod: sip * 6 }, look(lookAt(X.Mo, hd(X.A)), 0.5))); hold(X.cup, X.Mo, 'R', -0.3, 0, 0.2); X.E.key(0.4, 5, 15, 1.4, 1, 0xdfe8ff);
      C(cam, t / d, [0.6, 3.4, 27], [0.4, 3.6, 25.4], [0.2, 4.2, 8], [0.2, 4.3, 8], 30); }; },
  // 54 — "You were six, dear. You were so proud of that box."
  //   Blocking: flashback, a golden morning thirty years ago. (a) six-year-old Monty in a hat three sizes too big stands guard over a tiny propped box, fists on hips; in the doorway behind him young Mom, apron on, hand to her heart. (b) close on the kid: he peeks under the box (empty), and beams anyway.
  //   Camera: (a) wide from the deck, drifting in (lens 26); (b) low close-up (lens 36). Warm flashback grade.
  (S, cam) => { const E = YARD(S, cam, 'morning'); S.userData.look = 'flash'; S.userData.comp = 1.5; const T = trap51(S, 0.7); T.g.position.set(3.4, 0, 3.4); const K = mk(S, KID, 'kid', 'beam', [0.4, 0, 3.6], 30, 0.62); const Mo = fluffy(mk(S, MOM30, 'mom30', 'softsmile', [-4, 0.3, -6.2], 14, 0.92));
    return (t, d) => { E.update(t, cam); const [k, p] = seg(t, d, [0.5]); K.pose(ps(idle(t, 1.4), k === 0 ? hit([[0, { rUp: 30, lUp: 30 }], [0.3, POSES.hips]], t) : hit([[d * 0.5, { lean: 26, nod: 20, rFwd: 40 }], [d * 0.78, { lean: 26, nod: 20, rFwd: 40 }], [d * 0.9, POSES.hips]], t), { bob: Math.abs(Math.sin(t * 5)) * 0.06 })); face(K, t, [[0, 'beam'], [d * 0.5, 'eager'], [d * 0.84, 'cheese']]);
      Mo.pose(ps(idle(t), { rFwd: 96, rUp: -34, tilt: 8 }, look(lookAt(Mo, hd(K)), 0.6)));
      if (k === 0) C(cam, p, [6.5, 2.6, 13], [5.6, 2.6, 11.6], [-0.6, 2.8, 0], [-0.4, 2.8, 0.4], 26); else C(cam, p, [4.4, 2.2, 11.6], [4.0, 2.4, 10.6], [1.6, 2.3, 3.5], [1.6, 2.4, 3.5], 34); }; },
  // 55 — "I couldn't leave it empty."
  //   Blocking: the same yard that night. Young Mom, in slippers, tiptoes across the deck holding a very small, very cross monster at arm's length — rope round its middle, tiny pink bow — and lowers it beside the little box. A finger to her lips at the dark bedroom window.
  //   Camera: medium tracking her tiptoe, right to left (lens 28).
  (S, cam) => { const E = YARD(S, cam, 'night'); S.userData.comp = 1.5; const T = trap51(S, 0.7); T.g.position.set(3.4, 0, 3.4); const Mo = fluffy(mk(S, MOM30, 'mom30', 'mischief', [0, 0, 0], -80, 0.92), true); const m = caught(S, { name: 'mini', col: 0xf0a040, belly: 0xffe8c0, size: 0.5, seed: 9 }, [0, 0, 0], -30);
    return (t, d) => { E.update(t, cam); const u = sm(t, 0, d * 0.7); const x = lerp(-3.5, 0.2, u); place(Mo, x, 0, 4.2, 82); Mo.pose(ps(t < d * 0.7 ? walk(t, 1.3, 16) : idle(t), { rFwd: 86, lFwd: 86, rUp: -10, lUp: -10, bob: t < d * 0.7 ? Math.abs(Math.sin(t * 10)) * 0.12 : 0, lean: 6 })); face(Mo, t, [[0, 'mischief'], [d * 0.75, 'softsmile']]);
      m.root.position.set(x + 2.3, 1.75 - sm(t, d * 0.7, d * 0.95) * 1.75, 4.2); m.tied(t); m.look(V(x, 4, 4)); E.key(x + 1, 4.5, 8.5, 1.5, 1, 0xffe0c8);
      C(cam, t / d, [x + 2.6, 2.8, 13.6], [x + 2.2, 2.8, 12.8], [x + 1.2, 2.9, 4.2], [x + 1.2, 2.9, 4.2], 28); }; },
  // 56 — Thirty years. Every single night. In slippers.
  //   Blocking: three flashes of the same scene: Mom in the swamp with her tea and The Look, and a different monster each time (purple and tall, orange and square, blue with three eyes) throwing its arms up. Same pose, same cup.
  //   Camera: the same low angle three times, punching in a little more each cut (lens 26 → 30).
  (S, cam) => { const E = SWAMP(S, cam, { bridge: false }); const Mo = swampMom(S, 'stern', [-3.5, 0, 8], 150); const cup = teacup51(S, 0.85); pinkKey(S, [-2.4, 4.6, 5], 22); const ms = [monster(S, { name: 'm1', col: 0x8a5ad8, belly: 0xd8c0ff, shape: 'tall', size: 2.6, seed: 2 }), monster(S, { name: 'm2', col: 0xf08a30, belly: 0xffe0b0, shape: 'box', size: 2.8, eyes: 1, seed: 3 }), monster(S, { name: 'm3', col: 0x3a7ae8, belly: 0xc8e0ff, size: 3.1, eyes: 3, spots: true, seed: 4 })]; ms.forEach(m => { m.root.position.set(5.5, 0, -2); m.root.rotation.y = -28 * D; }); S.userData.creep = 0;
    return (t, d) => { E.update(t, cam); const [k, p] = seg(t, d, [0.34, 0.67]); ms.forEach((m, i) => { m.root.visible = i === k; if (i === k) { m.animate(t, 'scared'); m.look(V(-3.5, 4, 8)); m.root.position.x = 5.5 + Math.sin(t * 46) * 0.06; } });
      Mo.pose(ps(idle(t, 0.5), TEA, { nod: -6 })); hold(cup, Mo, 'R', -0.3, 0, 0.2); const z = k * 1.6; C(cam, p, [-8.5 + z * 0.3, 2.2, 21 - z], [-8.3 + z * 0.3, 2.4, 20.2 - z], [1.4, 5.6, 2], [1.4, 5.8, 2], 26 + k * 2); if (p < 0.2) shake(cam, p, 0, 0.5, 0.2); }; },
  // 57 — Monsters took Sundays off too. Out of respect.
  //   Blocking: a golden Sunday on the deck. Mom knits in the sun, feet up on a crate. Behind her, three monsters tiptoe in single file along the boardwalk, very quietly; the last one stops, waves at her back, and hurries on.
  //   Camera: medium on Mom with the parade crossing behind her; slow drift left (lens 28).
  (S, cam) => { const E = YARD(S, cam, 'golden'); const Mo = fluffy(mom(S, 'chill', [-3.5, 0.75, 5.6], 22)); const sp = spool51(S, 0.8); const ms = [monster(S, { name: 's1', col: 0x8a5ad8, belly: 0xd8c0ff, shape: 'tall', size: 1.5, seed: 2 }), monster(S, { name: 's2', col: 0xf08a30, belly: 0xffe0b0, shape: 'box', size: 1.3, eyes: 1, seed: 3 }), monster(S, { name: 's3', col: 0x3a7ae8, belly: 0xc8e0ff, size: 1.15, eyes: 3, seed: 4 })];
    const cr = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.1, 2.6), new THREE.MeshStandardMaterial({ color: 0x9a7848 })); cr.position.set(-3.6, 1.05, 4.6); cr.castShadow = true; S.add(cr); const st = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.3, 1.6), cr.material); st.position.set(-2.6, 0.65, 8.0); S.add(st);
    return (t, d) => { E.update(t, cam); Mo.pose(ps(idle(t, 0.6), { rLeg: 78, lLeg: 78, rFwd: 55 + Math.sin(t * 9) * 8, lFwd: 55 - Math.sin(t * 9) * 8, rUp: -14, lUp: -14, nod: 10 })); hold(sp, Mo, 'L', -0.4, 0, 0.2);
      ms.forEach((m, i) => { const x = 15 - t / d * 13 - i * 5.2; m.root.position.set(x, 0, -2.4); m.root.rotation.y = -90 * D; const wv = i === 2 && t > d * 0.5 && t < d * 0.85; m.animate(t + i, wv ? 'wave' : 'bounce'); if (wv) m.root.rotation.y = -20 * D; m.look(V(-3.5, 4, 5.6)); });
      C(cam, t / d, [0.2, 3.6, 14.7], [-0.6, 3.6, 14.2], [-0.6, 3.7, 2], [-1.0, 3.7, 2], 22); }; },
  // 58 — "Have you ever gotten to three?"
  //   Blocking: Monty, close, leaning in, almost whispering; a glance over his shoulder at the monster and back.
  //   Camera: 3/4 close-up, the tied monster's ropes soft behind him (lens 36).
  (S, cam) => { const X = standoff(S, cam, { held: false, nf: 'nervous', mf: 'classic' }); place(X.A, 3.2, 0, 8, -62); place(X.Mo, -2.6, 0, 8.6, 66);
    return (t, d) => { X.E.update(t, cam); tiedUp(X.m, t); X.A.pose(ps(idle(t), { lean: 8, turn: hn([[d * 0.5, 0], [d * 0.62, 60], [d * 0.8, 0]], t) + 20 }, talk(t, 0.7))); face(X.A, t, [[0, 'nervous'], [d * 0.8, 'eyebrow']]); X.tea(t); X.E.key(2, 5, 14, 1.2, 1, 0xdfe8ff);
      faceCam(cam, t / d, hd(X.A), -30, { dist: 6.2, lens: 36, side: 0.4, up: 0.1 }); }; },
  // 59 — "Once. We don't talk about it."
  //   Blocking: Mom, close. "Once." A long sip. Her eyes go somewhere far away over the rim of the cup.
  //   Camera: close-up, slow push (lens 40).
  (S, cam) => { const E = SWAMP(S, cam, { bridge: false }); const Mo = swampMom(S, 'flat', [-2.6, 0, 8.6], 40); const cup = teacup51(S, 0.85); pinkKey(S, [-1.6, 4.6, 12], 14); S.userData.creep = 0;
    return (t, d) => { E.update(t, cam); const sip = sm(t, d * 0.4, d * 0.6); Mo.pose(ps(idle(t, 0.5), TEA, { rFwd: 62 + sip * 38, nod: sip * 6, turn: -sip * 16 }, t < d * 0.35 || t > d * 0.62 ? talk(t, 0.6) : {})); face(Mo, t, [[0, 'flat'], [d * 0.6, 'unimpressed']]); hold(cup, Mo, 'R', -0.3, 0, 0.2);
      faceCam(cam, t / d, hd(Mo), 40, { dist: 5.6, lens: 40, side: -0.7, up: 0.1 }); }; },
  // 60 — Behind her, the monster shivered.
  //   Blocking: the tied-up giant behind Mom's perm: a shiver runs through it from the bow down — ropes creak, moss rattles, mushrooms on its head wobble — and it looks anywhere but at her.
  //   Camera: low from behind Mom's shoulder up at the monster; slow push (lens 24).
  (S, cam) => { const X = standoff(S, cam, { held: false, nf: 'stunned', mf: 'flat' }); place(X.Mo, -5, 0, 12, 20); place(X.A, 6, 0, 9, -150);
    return (t, d) => { X.E.update(t, cam); const sh = Math.sin(ramp(t, d * 0.15, d * 0.8) * Math.PI); tiedUp(X.m, t, 1, { tilt: Math.sin(t * 38) * 0.02 * sh, squash: Math.sin(t * 38) * 0.3 * sh, brow: -1 }); X.m.g.position.x = Math.sin(t * 41) * 0.12 * sh; X.m.look(V(14 + Math.sin(t * 5) * 8, 30, 20)); X.m.bow.rotation.z = Math.sin(t * 38) * 0.06 * sh;
      X.tea(t); X.A.pose(ps(idle(t), { nod: -20 })); C(cam, t / d, [-6.6, 3.0, 21], [-6.2, 3.2, 19.6], [-1, 10.5, -6], [-1, 11, -6], 24); }; },
  // 61 — The town gave me a medal. I gave it to Mom.
  //   Blocking: golden hour on the deck, the whole town there (sixteen neighbours cheering, hats in the air; the board now says 100). (a) the mayor hangs a gold medal on Monty, who holds it up. (b) Monty turns, bends, and hangs it round Mom's neck instead; she pats his cheek.
  //   Camera: (a) wide with the crowd, crane down (lens 22); (b) medium two-shot, push (lens 30).
  (S, cam) => { const E = YARD(S, cam, 'golden'); E.tally('100'); const A = monty(S, 'proud', [2.3, 0, 5.2], -30); const Mo = fluffy(mom(S, 'happy', [-2.3, 0, 5.6], 40)); const My = mk(S, MAYOR, 'mayor', 'cheerful', [6.4, 0, 5], -60); const md = medal51(S); md.scale.setScalar(1.5);
    const X = [...Array(16)].map((_, i) => mk(S, crowdP(i), 'cr' + i, ['cheerful', 'haha', 'happy', 'beam', 'gleeful', 'cheese'][i % 6], [-16.5 + (i % 8) * 4.7, 0, i < 8 ? -1.2 : -5.2], (i % 8 - 3.5) * -6, 0.9 + (i % 3) * 0.06));
    return (t, d) => { E.update(t, cam); const [k, p] = seg(t, d, [0.48]); X.forEach((x, i) => x.pose(ps(idle(t, 1, i), { rFwd: 140 + Math.sin(t * 9 + i) * 22, rUp: 4, lFwd: i % 2 ? 140 + Math.sin(t * 9 + i + 1) * 22 : 10, lUp: 4, bob: Math.abs(Math.sin(t * 7 + i * 1.3)) * 0.3 })));
      My.pose(ps(idle(t), { rFwd: 70 + Math.sin(t * 14) * 16, lFwd: 70 - Math.sin(t * 14) * 16, rUp: -20, lUp: -20 })); const gv = sm(t, d * 0.55, d * 0.8);
      A.pose(ps(idle(t), k === 0 ? hit([[0, { rFwd: 60 }], [0.3, { rUp: 150, rFwd: 10 }]], t) : { rFwd: 84, rUp: -10 - gv * 20, lean: gv * 12, nod: gv * 10 }, k ? look(lookAt(A, hd(Mo)), 0.35) : {})); if (k) A.root.rotation.y = lerp(-30, -44, sm(t, d * 0.48, d * 0.6)) * D; face(A, t, [[0, 'proud'], [d * 0.5, 'softsmile']]);
      Mo.pose(ps(idle(t), look(lookAt(Mo, hd(A)), 0.6), k && gv > 0.9 ? { rFwd: 100, rUp: -10 } : { rFwd: 20 })); face(Mo, t, [[0, 'happy'], [d * 0.78, 'beam']]); if (gv < 0.99) hold(md, A, 'R', -1.0, 0, 0.1); else md.position.set(-1.85, 2.75, 6.25);
      if (k === 0) C(cam, p, [3, 7.5, 20], [2.4, 5, 17.5], [0, 3.6, 2], [0, 4.2, 2], 22); else C(cam, p, [0.4, 3.6, 14.7], [0.2, 3.7, 14.0], [0, 3.8, 5.4], [-0.1, 3.8, 5.4], 24); }; },
  // 62 — She uses it as a coaster.
  //   Blocking: the kitchen table, close: the gold medal lies flat on the gingham, ribbon folded; Mom's teacup comes down and lands on it with a clink. A drop of tea runs onto the gold.
  //   Camera: table-level close-up, push in on the landing (lens 38).
  (S, cam) => { const E = KIT(S, cam); const md = medal51(S); md.scale.setScalar(1.5); md.rotation.x = -Math.PI / 2; md.position.set(0.3, KT51.top + 0.09, -0.6); const cup = teacup51(S, 0.95); const Mo = mom(S, 'happy', [0.3, 0, -6.6], 0);
    return (t, d) => { E.update(t); const ld = d * 0.4; const y = t < ld ? lerp(2.2, 0, Math.pow(t / ld, 2)) : Math.abs(Math.sin((t - ld) * 20)) * Math.exp(-(t - ld) * 12) * 0.12; cup.position.set(0.3, KT51.top + 0.14 + y, -0.6); cup.rotation.y = 0.6; Mo.pose(ps(idle(t), { rFwd: 30 }));
      C(cam, t / d, [2.2, 3.8, 3.6], [1.8, 3.6, 2.8], [0.3, 3.1, -0.6], [0.3, 3.05, -0.6], 38); shake(cam, t, ld, 0.25, 0.15); }; },
  // 63 — "My knees are done, dear. Your turn."
  //   Blocking: Mom deep in her armchair, knitting, slippers up; she pats one knee and then points a needle at Monty. He stands in front of her holding his hat brim with both hands and swallows.
  //   Camera: medium over Monty's side toward Mom, slow push (lens 30).
  (S, cam) => { const E = KIT(S, cam); const [cx, cz] = KT51.chair; const Mo = fluffy(mom(S, 'chill', [cx + 0.2, 0.36, cz - 0.25], -38)); const A = monty(S, 'nervous', [1.6, 0, 2.2], 68); const sp = spool51(S, 0.8);
    return (t, d) => { E.update(t); Mo.pose(ps(idle(t, 0.5), { rLeg: 86, lLeg: 86, rUp: -12, lUp: -12 }, hit([[0, { rFwd: 55, lFwd: 55 }], [d * 0.25, { rFwd: 30, lFwd: 55 }], [d * 0.5, { rFwd: 30, lFwd: 55 }], [d * 0.66, { rFwd: 92, lFwd: 55 }]], t), talk(t, 0.8), look(lookAt(Mo, hd(A)), 0.6))); face(Mo, t, [[0, 'chill'], [d * 0.6, 'smug']]); hold(sp, Mo, 'L', -0.4, 0, 0.2);
      A.pose(ps(idle(t), { rFwd: 40, lFwd: 40, rUp: -20, lUp: -20, lean: -4 + hn([[d * 0.66, 0], [d * 0.8, -6]], t) }, look(lookAt(A, hd(Mo)), 0.7))); face(A, t, [[0, 'nervous'], [d * 0.66, 'whoa']]);
      C(cam, t / d, [-1.6, 3.8, 11.5], [-1.0, 3.7, 10.6], [3.9, 3.2, 1.6], [4.1, 3.2, 1.6], 28); }; },
  // 64 — So now I'm learning The Look.
  //   Blocking: morning on the deck, lesson one. Mom and Monty face each other; she does The Look (the air goes pink); he copies it — and gets "derp".
  //   Camera: front two-shot, a little low (lens 30).
  (S, cam) => { const E = YARD(S, cam, 'morning'); const Mo = fluffy(mom(S, 'stern', [-2.6, 0, 4], 62)); const A = monty(S, 'determined', [2.8, 0, 4], -62); const cup = teacup51(S, 0.85); const L = pinkKey(S, [-1.6, 4.4, 7], 0);
    return (t, d) => { E.update(t, cam); Mo.pose(ps(idle(t, 0.5), TEA, { nod: -6 }, look(lookAt(Mo, hd(A)), 0.5))); hold(cup, Mo, 'R', -0.3, 0, 0.2); L.intensity = 4 + Math.sin(t * 3) * 1; const tr = d * 0.45;
      A.pose(ps(idle(t), look(lookAt(A, hd(Mo)), 0.5), hit([[tr - 0.2, {}], [tr, { lean: 10, nod: -8, rUp: 24, lUp: 24 }]], t), anticipate(t, tr))); face(A, t, [[0, 'determined'], [tr, 'derp']]);
      C(cam, t / d, [0.4, 3.2, 14.7], [0.2, 3.4, 13.9], [0.1, 3.9, 4], [0.1, 4.0, 4], 23); }; },
  // 65 — Mom says it starts in the eyebrows.
  //   Blocking: close on Monty trying eyebrows one at a time: eyebrow up → confused → eye-roll; Mom's hand comes into frame and pushes his hat brim down over the lot.
  //   Camera: 3/4 close-up on Monty, Mom's arm entering from the left (lens 38).
  (S, cam) => { const E = YARD(S, cam, 'morning'); const Mo = fluffy(mom(S, 'unimpressed', [-1.3, 0, 4.6], 76)); const A = monty(S, 'eyebrow', [2.8, 0, 4], -40);
    return (t, d) => { E.update(t, cam); const ps_ = d * 0.72; Mo.pose(ps(idle(t, 0.5), hit([[d * 0.5, { lFwd: 30 }], [ps_, { lFwd: 118, lUp: -8 }]], t), look(lookAt(Mo, hd(A)), 0.6)));
      A.pose(ps(idle(t), { tilt: Math.sin(t * 5) * 4, nod: hn([[ps_, 0], [ps_ + 0.15, 14], [d, 8]], t), bob: hn([[ps_, 0], [ps_ + 0.1, -0.08], [d, 0]], t) })); face(A, t, [[0, 'eyebrow'], [d * 0.28, 'confused'], [d * 0.52, 'eyeroll'], [ps_ + 0.05, 'wince']]);
      faceCam(cam, t / d, hd(A), -40, { dist: 6.2, lens: 38, side: 1.3, up: 0.05 }); }; },
  // 66 — So far, I've scared one frog. And myself, in a mirror.
  //   Blocking: (a) a fat green frog on the barrel lid; Monty bends down nose to nose and does The Look; the frog blinks, then leaps clean out of frame. He nods, satisfied. (b) Monty raises a hand mirror, does The Look into it — and screams, throwing it over his shoulder.
  //   Camera: (a) medium close past the frog to Monty (lens 32); (b) 3/4 close-up, jolt on the scream (lens 36).
  (S, cam) => { const E = YARD(S, cam, 'morning'); const F = frog51(S, 1.5); const A = monty(S, 'stern', [4.6, 0, 8.8], 100); const mr = mirror51(S); const fc = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.6, 2.2), new THREE.MeshStandardMaterial({ color: 0x9a7848 })); fc.position.set(8.4, 1.3, 8.2); fc.castShadow = true; S.add(fc);
    return (t, d) => { E.update(t, cam); const [k, p] = seg(t, d, [0.47]); const c = d * 0.47, hop = c * 0.62; const u = ramp(t, hop, hop + 0.45); F.position.set(8.4 + u * 9, 2.6 + Math.sin(u * Math.PI) * 4.5 - u * 2, 8.2 + u * 3); F.rotation.set(-u * 1.2, -80 * D, 0); fc.visible = k === 0; F.scale.setScalar(1.5 * (1 + (t > hop - 0.2 && t < hop ? -0.15 : 0))); F.visible = k === 0;
      if (k === 0) { place(A, 4.6, 0, 8.8, 100); A.pose(ps(idle(t), { lean: 26, nod: 4 }, t > hop + 0.3 ? hit([[hop + 0.3, {}], [hop + 0.55, { lean: -22, ...POSES.hips }]], t) : {})); face(A, t, [[0, 'stern'], [hop + 0.3, 'proud']]); mr.visible = false; C(cam, p, [8.2, 3.2, 18.5], [7.8, 3.2, 17.6], [6.6, 3.2, 8.4], [6.6, 3.3, 8.4], 32); }
      else { const sc = c + (d - c) * 0.5; place(A, 2, 0, 4, 16); const j = t > sc ? Math.exp(-(t - sc) * 4) : 0; A.root.position.y = Math.sin(Math.min(1, (t - sc) * 3) * Math.PI) * 0.8 * (t > sc ? 1 : 0); A.pose(ps(idle(t), t < sc ? { rFwd: 100, rUp: -14, nod: 6 } : { rUp: 150, lUp: 150, lean: -14 })); face(A, t, [[0, 'stern'], [sc, 'terror']]);
        mr.visible = true; if (t < sc) { hold(mr, A, 'R', 1.2, 0, 0.3); mr.rotation.set(0, Math.PI + 0.3, 0); } else { const v = t - sc; mr.position.set(1.2 - v * 3, 5.6 + v * 9 - v * v * 14, 5.4 - v * 6); mr.rotation.x = v * 12; }
        faceCam(cam, p, [2, 4.64, 4], 16, { dist: 7.0, lens: 34, side: -0.9, up: 0.2 }); shake(cam, t, sc, 0.8, 0.35); } }; },
  // 67 — Last night I set the trap alone. Mom slept in.
  //   Blocking: night. (a) Monty props the box himself, sets the cupcake, dusts his hands and salutes it. (b) from behind the trap: he tiptoes to the door; the lanterns dim one after the other; the cottage is asleep.
  //   Camera: (a) low medium by the trap (lens 28); (b) wide over the trap toward the cottage, slow pull back (lens 24).
  (S, cam) => { const E = YARD(S, cam, 'night'); const T = trap51(S); T.g.position.set(...TR); const K = cupcake51(S, 0.9); K.position.set(TR[0], 0.08, TR[2]); const A = monty(S, 'determined', [TR[0] - 3.8, 0, TR[2] + 1], 60);
    return (t, d) => { E.update(t, cam); const [k, p] = seg(t, d, [0.5]); if (k === 0) { place(A, TR[0] - 3.8, 0, TR[2] + 1, 60); A.pose(ps(idle(t), hit([[0, { rFwd: 80, lFwd: 80, lean: 14 }], [d * 0.2, { rFwd: 40, lFwd: 40 }], [d * 0.3, { rUp: 132, rFwd: 30, bodyTurn: -10 }], [d * 0.5, { rUp: 132, rFwd: 30 }]], t))); face(A, t, [[0, 'determined'], [d * 0.28, 'proud']]); E.key(TR[0] - 1, 4, TR[2] + 6, 1.6, 1, 0xffe0c8); C(cam, p, [TR[0] + 2.5, 2.2, TR[2] + 9.5], [TR[0] + 1.8, 2.4, TR[2] + 8.6], [TR[0] - 2, 3.0, TR[2]], [TR[0] - 2, 3.2, TR[2]], 28); }
      else { S.userData.creep = -1; const u = sm(p, 0, 0.8); place(A, lerp(0, -3.6, u), 0, lerp(1, -4.6, u), -150); A.pose(ps(walk(t, 1.3, 16), { bob: Math.abs(Math.sin(t * 10)) * 0.1, rUp: 30, lUp: 30 })); E.lamps(1 - sm(p, 0.3, 0.9) * 0.8); C(cam, p, [TR[0] + 5, 1.8, TR[2] + 8], [TR[0] + 5.6, 2.0, TR[2] + 9], [0, 4.4, -4], [0, 4.6, -4], 24); } }; },
  // 68 — This morning, there was a monster in it.
  //   Blocking: misty morning. Next to the dropped box sits the biggest one yet — red, three eyes, twice Monty's height — roped up like a parcel. Monty comes out in his hat and his surprise, and stops dead.
  //   Camera: low wide from the left, the monster towering in the foreground, Monty small by the door (lens 24).
  (S, cam) => { const E = YARD(S, cam, 'morning'); const T = trap51(S); T.g.position.set(TR[0] + 5.4, 0, TR[2] - 2); T.set(0); const m = caught(S, { name: 'red', col: 0xd8483a, belly: 0xffd8c8, size: 2.3, eyes: 3, seed: 8 }, [TR[0], 0, TR[2]], -24); const A = monty(S, 'happy', [-4, 0.3, -6], 30);
    return (t, d) => { E.update(t, cam); const u = sm(t, 0, d * 0.45); place(A, lerp(-4, -5.6, u), lerp(0.3, 0, u), lerp(-6, 0.6, u), 62); const st = d * 0.45; A.pose(ps(t < st ? walk(t, 1.5, 30) : idle(t), hit([[st, {}], [st + 0.2, { rUp: 40, lUp: 40, lean: -10 }]], t))); face(A, t, [[0, 'happy'], [st - 0.1, 'shock']]); m.tied(t); m.look(V(-5, 4, 1));
      C(cam, t / d, [-2.6, 2.0, 22.5], [-2.2, 2.2, 21.2], [0.2, 4.4, 1], [0.4, 4.6, 1], 24); }; },
  // 69 — Pink bow and all.
  //   Blocking: the bow on the red monster's head, close, perfectly tied, catching the sun; its three eyes roll up to look at it.
  //   Camera: tight on the bow, small tilt down to the eyes (lens 38).
  (S, cam) => { const E = YARD(S, cam, 'morning'); const m = caught(S, { name: 'red', col: 0xd8483a, belly: 0xffd8c8, size: 2.3, eyes: 3, seed: 8 }, [TR[0], 0, TR[2]], -10);
    return (t, d) => { E.update(t, cam); m.tied(t); m.look(V(TR[0], 20, TR[2] + 2)); m.bow.rotation.z = Math.sin(t * 6) * 0.05; C(cam, t / d, [TR[0] + 2.0, 8.4, TR[2] + 14.5], [TR[0] + 1.6, 8.0, TR[2] + 13.4], [TR[0], 8.4, TR[2]], [TR[0], 7.4, TR[2]], 38); }; },
  // 70 — "Wasn't me, dear."
  //   Blocking: Mom in the doorway in her robe, hair flat on one side, slippers spotless, tea in hand, mid-yawn. She shakes her head.
  //   Camera: medium close-up from the deck, slight push (lens 36).
  (S, cam) => { const E = YARD(S, cam, 'morning'); const Mo = fluffy(mom(S, 'drowsy', [-4, 0.3, -5.6], 14)); const cup = teacup51(S, 0.85);
    return (t, d) => { E.update(t, cam); Mo.pose(ps(idle(t, 0.6), TEA, { turn: Math.sin(ramp(t, d * 0.2, d * 0.75) * Math.PI * 3) * 14 }, talk(t, 0.7))); face(Mo, t, [[0, 'drowsy'], [d * 0.7, 'softsmile']]); hold(cup, Mo, 'R', -0.3, 0, 0.2);
      faceCam(cam, t / d, hd(Mo), 14, { dist: 6.6, lens: 36, side: 1.0, up: 0.0 }); }; },
  // 71 — Then who tied the bow?
  //   Blocking: Monty, close, turning it over: confused → suspicious. Behind him, over the cottage roof, the hundredth monster rises out of the swamp as quietly as a hill, a spool of pink ribbon pinched in its fingers. It gives a tiny wave. Monty's eyes slide sideways.
  //   Camera: low push on Monty's face with the roofline and the monster above him (lens 26) — ends on his face.
  (S, cam) => { const E = YARD(S, cam, 'morning'); const A = monty(S, 'confused', [-0.6, 0, 8], 6); const m = bog(S, [-3, -34, -31], 0, 0.12); const sp = spool51(S, 4.5); S.userData.creep = 0;
    return (t, d) => { E.update(t, cam); const r = sm(t, d * 0.15, d * 0.7); m.g.position.y = -34 + r * 38; m.set({ brow: -0.5, lids: 0.12, jaw: 0.03 }); m.rest('L', t); m.reach('R', V(-17, 34 + Math.sin(t * 9) * 0.8 * (r > 0.95 ? 1 : 0), -27).lerp(V(-14, m.g.position.y + 30, -27), 1 - r), 1); m.grip('R', 1); const h = m.hand('R'); sp.position.set(h.x, h.y + 0.6, h.z + 2); sp.rotation.z = 0.3; m.look(V(-0.6, 5, 8));
      A.pose(ps(idle(t), { tilt: 6, rUp: hn([[0.1, 0], [0.4, 150]], t), rFwd: 20, turn: hn([[d * 0.8, 0], [d * 0.95, -22]], t) })); face(A, t, [[0, 'confused'], [d * 0.45, 'suspicious'], [d * 0.85, 'nervous']]);
      C(cam, t / d, [1.6, 2.6, 16.5], [1.2, 3.0, 15], [-1, 8.6, 0], [-1, 8.2, 0], 26); }; },
];
