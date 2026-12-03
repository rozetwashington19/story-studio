// Episode 034 (I Drive a Taxi for Ghosts) — lines 25–47: the knees, the hedge, plot forty, Stanley, the shadow, the cold wheel, Pam's own sunrise, Monday, the coffee, the dance, next year.
import * as THREE from 'three';
import { POSES, idle, walk, run, D, camPath as C, seg, hit, track, talk, lookAt, anticipate, pinky, std, add, hollow34, taxi34, card34, roll34, cup34, leafBurst34, SPOT34, GATE34, HUG } from '../../engine/kit.js';
import { mk, FINCH, pam, pamAlive, finch, stanley, ghost, ps, ramp, sm, lerp, headOf, hw, face, allow, hold, hn, sml, shake, arc, look, SIT, DRIVE, FLOAT, go, cab, L, CL, HP, HF, drive, V, clamp01 } from './common.js';

const G = GATE34, PARK = { x: 317, z: -27, ry: 90 };           // where the cab ends up inside the cemetery (facing −Z, driver on the −X side)
const BX = G.bench[0], BZ = G.bench[1];
const FST = [308, -17.5], FRY = -74;                          // where Mrs. Finch stands by her grave, facing the bench
const sitP = (P, t, extra = {}) => P.pose(ps(DRIVE(t), idle(t, 0.5, 1), extra));
const sitF = (F, t, extra = {}) => F.pose(ps(SIT, idle(t, 0.6, 3), { rFwd: 30, lFwd: 30, rUp: -8, lUp: -8 }, extra));
const ride = (S, { time = 'pink', x0 = 270, v = 30, clock = '5:56', ...o } = {}) => { const E = hollow34(S, { time, x0, clock: [5, +clock.split(':')[1]] }); const c = cab(S, { x: x0, clock, ...o }); return { E, ...c, step(t, d) { E.update(t); drive(c.T, t, x0 + v * (t - d / 2)); } }; };
// the cemetery with the cab parked by plot 40
const parked = (S, { time = 'pink', clock = '5:59', hole = 1, ...o } = {}) => { const E = hollow34(S, { time, spot: 'gate', clock: [5, 59], hole }); const c = cab(S, { x: PARK.x, z: PARK.z, ry: PARK.ry, clock, ...o }); return { E, ...c }; };
// Stanley on the bench by the gate with two coffees and a cinnamon roll
const benchSet = (S, { st = true, cups = 2, roll = true } = {}) => { const A = st ? add(S, stanley('happy'), [BX - 2.2, 0.1, BZ + 0.2], 180) : null; const Cs = []; for (let i = 0; i < cups; i++) { const c = cup34(); c.position.set(BX + 1.3 + i * 0.75, 1.6, BZ - 0.1); c.scale.setScalar(1.25); S.add(c); Cs.push(c); } let r = null; if (roll) { r = roll34(1.0); r.position.set(BX + 3.0, 1.62, BZ - 0.1); S.add(r); }
  const steam = Cs.map((c, i) => [0, 1, 2].map(k => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.4, depthWrite: false })); S.add(m); return m; }));
  return { A, Cs, r, update(t) { steam.forEach((ms, i) => ms.forEach((m, k) => { const u = (t * 0.5 + k / 3 + i * 0.2) % 1; m.visible = Cs[i].visible; m.position.set(Cs[i].position.x + Math.sin(u * 7 + k) * 0.12, Cs[i].position.y + 0.8 + u * 1.3, Cs[i].position.z); m.material.opacity = Math.sin(u * Math.PI) * 0.4; m.scale.setScalar(0.8 + u * 1.2); })); } }; };
const STSIT = (t) => ps(SIT, idle(t, 0.6, 5), { rFwd: 38, lFwd: 38, rUp: -10, lUp: -10 });

export const SHOTS_B = [
  // 25 — "Ma'am! You're getting knees!"
  //   Blocking: Pam twists right round in her seat, one hand still on the wheel, the other jabbing at Finch's legs, yelling. The cab swerves.
  //   Camera: from the back seat (Finch's eyeline), Pam turned toward us, pink sky in the windscreen behind her; fast push, lens 30.
  (S, cam) => { const R = ride(S, { clock: '5:56' }); const { T, P, F } = R; F.root.visible = false;
    return (t, d) => { const p = t / d; R.step(t, d); T.g.position.z = Math.sin(t * 4) * 0.9; T.g.rotation.y = -Math.cos(t * 4) * 0.05; F.root.visible = false; R.E.key(...L(T, [-2.2, 4.9, 1.4]), 0.9);
      P.pose(ps(SIT, idle(t, 0.5, 1), talk(t, 1.3), hit([[0, { rFwd: 62, lFwd: 62 }], [0.3, { lFwd: 62, rFwd: 20, rUp: 96, bodyTurn: -46, turn: -62, nod: 10 }]], t), { rUp: Math.sin(t * 14) * 8 })); face(P, t, [[0, 'gasp'], [0.25, 'yell']]);
      CL(cam, T, p, [-3.6, 4.7, 1.9], [-2.9, 4.7, 1.7], [HP[0], HP[1] - 0.1, HP[2] + 0.2], [HP[0], HP[1] - 0.1, HP[2] + 0.2], 30); }; },
  // 26 — "Oh dear," she said. She did not sound upset.
  //   Blocking: Mrs. Finch looks down at her brand-new solid legs, lifts one, then the other, pats her knees — and smiles a small, private, delighted smile.
  //   Camera: from the front passenger seat, 3/4 on her, slow push to the smile, lens 32.
  (S, cam) => { const R = ride(S, { clock: '5:57', x0: 290, v: 24, legs: 1 }); const { T, P, F } = R;
    return (t, d) => { const p = t / d; R.step(t, d); sitP(P, t, { lean: 8 }); const pt = Math.max(0, Math.sin(t * 8)) * sm(t, d * 0.45, d * 0.6);
      F.pose(ps(idle(t, 0.6, 3), t < d * 0.4 ? talk(t) : {}, { rLeg: 90 + hn([[0.3, 0], [0.6, 16], [0.9, 0]], t), lLeg: 90 + hn([[0.8, 0], [1.1, 16], [1.4, 0]], t), rFwd: 40 + pt * 10, lFwd: 40 + pt * 10, rUp: -10, lUp: -10, nod: hn([[0, 22], [d * 0.6, 22], [d * 0.8, 0]], t) })); face(F, t, [[0, 'ooh'], [d * 0.45, 'happy'], [d * 0.78, 'cheerful']]);
      CL(cam, T, p, [2.8, 4.8, 0.2], [2.0, 4.6, 0.7], [HF[0], HF[1] - 0.5, HF[2]], [HF[0], HF[1] - 0.1, HF[2]], 32); }; },
  // 27 — "The cemetery gates were locked. So I used the hedge."   (segment b is the HOOK)
  //   Blocking: (a) from inside the cemetery, through the iron bars and the padlocked chain: the cab screeches up broadside outside the gate. (b) the hedge explodes: the cab bursts through it in a cloud of leaves, all four wheels off the ground, nose up against the pink east, lands, slews on between the graves.
  //   Camera: (a) low behind the bars (soft foreground), lens 28; (b) low among the headstones looking along the hedge toward the sunrise, the cab leaping right → left through frame, lens 22, shake on the landing.
  (S, cam) => { const E = hollow34(S, { time: 'pink', spot: 'gate', clock: [5, 58] }); const { T, P, F } = cab(S, { x: 270, clock: '5:58', legs: 1 }); const LB = leafBurst34(S, 80); let fired = false;
    return (t, d) => { const [k, q] = seg(t, d, [0.4]); E.update(t); LB.update(t); const tb = t - d * 0.4; if (!fired) { LB.fire([G.burst, 2.6, G.hedgeZ], d * 0.4 + 0.5, [0, 1, -7]); fired = true; }
      sitP(P, t, { lean: 10 }); face(P, t, [[0, 'gasp'], [d * 0.3, 'determined'], [d * 0.4 + 0.45, 'yell']]); sitF(F, t, { rUp: tb > 0.4 ? 120 : -8, lUp: tb > 0.4 ? 120 : -8 }); face(F, t, [[0, 'happy'], [d * 0.4 + 0.4, 'gleeful']]);
      if (k === 0) { const u = sm(t, 0, d * 0.36); const x = lerp(272, 297, 1 - (1 - u) * (1 - u)); T.g.rotation.y = 0; T.g.position.set(x, 0, 0); T.spin(x / 1.05); T.update(t, 1 - u * 0.7); T.body.rotation.z = -hn([[d * 0.18, 0], [d * 0.3, 0.06], [d * 0.4, 0]], t); E.hole(0);
        C(cam, q, [301.2, 2.3, -13.5], [300.6, 2.5, -12.6], [299, 3.3, -2], [298.6, 3.4, -1], 28); }
      else { const z = tb < 1.2 ? 3 - 22 * tb : -23.4 - 3.6 * (1 - Math.exp(-(tb - 1.2) * 3)); const air = clamp01((tb - 0.5) / 0.55); const y = tb > 0.5 && tb < 1.05 ? Math.sin(air * Math.PI) * 2.6 : 0; T.g.position.set(G.burst - sm(tb, 0.9, 2.2) * 3, y, z); T.g.rotation.y = 90 * D; T.spin(-z / 1.05 * 3); T.update(t, 1); T.body.rotation.z = tb < 0.5 ? 0 : tb < 1.05 ? lerp(0.2, -0.12, air) : -0.12 * Math.exp(-(tb - 1.05) * 6) * Math.cos((tb - 1.05) * 14); E.hole(tb > 0.5 ? 1 : 0);
        const lz = Math.max(-21.5, Math.min(-9, z)) ; C(cam, q, [304.5, 1.7, -19], [303.6, 2.1, -20], [318.5, 3.4 + y * 0.5, lz], [318.5, 3.4 + y * 0.5, lz], 22); shake(cam, tb, 0.5, 0.7, 0.5); shake(cam, tb, 1.05, 1.3, 0.6); } }; },
  // 28 — Plot forty. Thirty seconds. "Go, go, go!"
  //   Blocking: (a) the headstone PLOT 40 · A. FINCH with its glowing way-home door on the grass; the cab slides to a stop right behind it, headlights across the stone. (b) Pam, turned round in her seat, shoos Finch out with both arms — GO, GO, GO.
  //   Camera: (a) low past the stone to the arriving cab, lens 24; (b) from the back seat on Pam, lens 30, handheld.
  (S, cam) => { const { E, T, P, F } = parked(S, { legs: 1 }); const [qx, qz] = G.plot;
    return (t, d) => { const [k, q] = seg(t, d, [0.42]); E.update(t); const u = sm(t, 0, d * 0.36); T.g.position.z = lerp(-12, PARK.z, 1 - (1 - u) * (1 - u)); T.spin(T.g.position.z * 2); T.update(t, 1 - u * 0.6); T.body.rotation.z = hn([[d * 0.2, 0], [d * 0.32, -0.06], [d * 0.45, 0]], t);
      if (k === 0) { sitP(P, t); sitF(F, t); C(cam, q, [305.2, 1.6, -19.4], [305.8, 2.0, -19.9], [312.2, 2.8, -25], [312.6, 3.0, -25.4], 24); }
      else { F.root.visible = false; P.pose(ps(SIT, idle(t, 0.5, 1), talk(t, 1.4), { bodyTurn: -46, turn: -58, rFwd: 30, rUp: 70 + Math.sin(t * 15) * 26, lFwd: 62, lUp: -6, nod: 4 })); face(P, t, [[0, 'yell']]); CL(cam, T, q, [-3.5, 4.7, 1.9], [-3.0, 4.7, 1.8], [HP[0], HP[1] - 0.1, HP[2] + 0.2], [HP[0], HP[1] - 0.1, HP[2] + 0.2], 30); } }; },
  // 29 — "She didn't move."
  //   Blocking: Mrs. Finch sits perfectly still on the back seat, hands folded on her handbag, looking out at the gate; behind her Pam freezes mid-flap and stares.
  //   Camera: outside her open window, front 3/4, a slow push, lens 36.
  (S, cam) => { const { E, T, P, F } = parked(S, { legs: 1 });
    return (t, d) => { const p = t / d; E.update(t); T.update(t, 0.3); F.pose(ps(SIT, idle(t, 0.4, 3), { rFwd: 44, lFwd: 44, rUp: -22, lUp: -22, turn: -22, nod: -2 })); face(F, t, [[0, 'happy']]);
      P.pose(ps(SIT, idle(t, 0.5, 1), { bodyTurn: -46, turn: -58, rFwd: 30, rUp: 70, lFwd: 62 })); face(P, t, [[0, 'yell'], [0.35, 'stunned']]);
      CL(cam, T, p, [2.8, 4.6, 6.6], [2.6, 4.6, 6.0], [HF[0], HF[1] + 0.15, HF[2]], [HF[0], HF[1] + 0.15, HF[2]], 34); }; },
  // 30 — "Pam, dear. I'm not late. I'm early."
  //   Blocking: she turns from the window to Pam, and then — the smallest smile — back to the gate. Talks.
  //   Camera: tighter on her from the same side, lens 40, drifting round to her eyeline.
  (S, cam) => { const { E, T, P, F } = parked(S, { legs: 1 }); P.root.visible = false;
    return (t, d) => { const p = t / d; E.update(t); T.update(t, 0.3); F.pose(ps(SIT, idle(t, 0.4, 3), talk(t, 0.8), { rFwd: 44, lFwd: 44, rUp: -22, lUp: -22, turn: sml([[0, -22], [0.5, 6], [d * 0.62, 6], [d * 0.85, -36]], t) })); face(F, t, [[0, 'happy'], [d * 0.66, 'cheerful']]);
      CL(cam, T, p, [2.3, 4.6, 5.5], [1.9, 4.6, 5.2], [HF[0], HF[1] + 0.2, HF[2]], [HF[0], HF[1] + 0.2, HF[2]], 38); }; },
  // 31 — "She pointed at a bench by the gate."
  //   Blocking: (a) her arm comes up past the window frame, one finger out toward the gate. (b) what she is pointing at: far off by the gate, a small old man on a bench, his back to the road, facing the graves.
  //   Camera: (a) over her shoulder from inside the cab, lens 30; (b) long lens (50) from the grave across the headstones, slow push.
  (S, cam) => { const { E, T, P, F } = parked(S, { legs: 1 }); const Bn = benchSet(S); E.key(BX + 3, 4.6, BZ - 6, 1.6, 1, 0xffe0d0);
    return (t, d) => { const [k, q] = seg(t, d, [0.42]); E.update(t); Bn.update(t); T.update(t, 0.3); F.pose(ps(SIT, idle(t, 0.4, 3), anticipate(t, 0.2), hit([[0.05, { rFwd: 44, lFwd: 44 }], [0.35, { lFwd: 30, lUp: 82, turn: 44, rFwd: 44 }]], t))); face(F, t, [[0, 'happy']]);
      Bn.A.pose(STSIT(t)); face(Bn.A, t, [[0, 'happy']]); P.pose(ps(SIT, idle(t, 0.5, 1), { rFwd: 30, lFwd: 30, turn: sml([[0.3, -40], [0.7, 50]], t) })); face(P, t, [[0, 'stunned']]);
      if (k === 0) CL(cam, T, q, [9.4, 4.7, -3.6], [8.8, 4.7, -3.3], [-2.2, 4.4, 0.4], [-2.2, 4.4, 0.4], 30); else C(cam, q, [312, 3.4, -24], [310.5, 3.5, -23.2], [BX - 1, 3.4, BZ], [BX - 1.4, 3.5, BZ], 50); }; },
  // 32 — "An old man sat there, with two coffees, and one cinnamon roll."
  //   Blocking: Stanley, ninety-six, flat cap, red scarf, sits very straight with his hands on his knees and his eyes on plot forty. (b) beside him on the bench: two paper cups, both steaming, and one cinnamon roll on a napkin; he squares the roll up, carefully.
  //   Camera: (a) medium front, lens 30, slow push; (b) close on the cups and the roll, his hand coming in, lens 40.
  (S, cam) => { const E = hollow34(S, { time: 'pink', spot: 'gate', clock: [5, 59], hole: 1 }); const Bn = benchSet(S); const A = Bn.A; E.key(BX - 1, 4.6, BZ - 6, 2.2, 0, 0xffe0d0);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); Bn.update(t); A.pose(ps(STSIT(t), k === 1 ? hit([[d * 0.5, {}], [d * 0.72, { lFwd: 22, lUp: 44, turn: 30, nod: 14, bodyTurn: 12 }]], t) : { nod: -2 })); face(A, t, [[0, 'happy'], [d * 0.5, 'softsmile']]);
      if (k === 0) C(cam, q, [BX - 0.2, 3.9, BZ - 11.5], [BX - 0.8, 3.9, BZ - 10], [BX - 1.2, 3.7, BZ], [BX - 1.6, 3.8, BZ], 30); else C(cam, q, [BX + 3.6, 3.1, BZ - 6.2], [BX + 3.2, 3.0, BZ - 5.6], [BX + 2.3, 2.0, BZ], [BX + 2.1, 2.1, BZ], 36); }; },
  // 33 — "That's my Stanley. He's ninety-six."
  //   Blocking: Mrs. Finch has stepped out and stands on the grass by her own headstone — legs solid, the rest of her still glass — both hands at her chest, looking across at him. Pam hangs out of the cab window behind, stunned, then melting.
  //   Camera: front 3/4 on Finch with the east glowing behind her, lens 32, slow arc.
  (S, cam) => { const { E, T, P } = parked(S, { fin: false }); const F = add(S, finch('softsmile'), [FST[0], 0, FST[1]], FRY); ghost(F, 0.5, 1); E.key(303, 4.5, -14.5, 0.8, 0, 0xffd8d0);
    return (t, d) => { const p = t / d; E.update(t); T.update(t, 0.3); F.pose(ps(idle(t, 0.8, 3), talk(t, 0.8), { rFwd: 96, lFwd: 96, rUp: -30, lUp: -30, nod: -2, tilt: 5 })); face(F, t, [[0, 'softsmile'], [d * 0.5, 'happy']]);
      P.pose(ps(SIT, idle(t, 0.5, 1), { rFwd: 30, lFwd: 62, turn: -64, bodyTurn: -20 })); face(P, t, [[0, 'stunned'], [d * 0.6, 'softsmile']]);
      C(cam, p, [302.2, 4.2, -13.6], [301.4, 4.3, -15.0], [FST[0], 4.3, FST[1]], [FST[0], 4.3, FST[1]], 32); }; },
  // 34 — "Once a year, I miss my sunrise on purpose."
  //   Blocking: close on her: a conspirator's smile, a little shrug of the shoulders; behind her the glowing door on the grass by her stone flickers and goes out, unused.
  //   Camera: close-up, lens 40, slow push; the rim of the coming sun on her hair.
  (S, cam) => { const { E, T } = parked(S, { fin: false, pam: null }); const F = add(S, finch('happy'), [FST[0], 0, FST[1]], FRY); ghost(F, 0.5, 1); E.key(303, 4.5, -14.5, 0.9, 0, 0xffd8d0);
    return (t, d) => { const p = t / d; E.update(t); E.doorK = 1 - sm(t, d * 0.4, d * 0.9); F.pose(ps(idle(t, 0.8, 3), talk(t, 0.9), hit([[d * 0.55, { rFwd: 96, lFwd: 96, rUp: -30, lUp: -30 }], [d * 0.75, { rFwd: 60, lFwd: 60, rUp: 24, lUp: 24, bob: 0.1, tilt: 6 }]], t))); face(F, t, [[0, 'happy'], [d * 0.55, 'wink']]);
      C(cam, p, [303.0, 4.5, -15.6], [303.5, 4.5, -15.9], [FST[0], 4.45, FST[1]], [FST[0], 4.45, FST[1]], 40); }; },
  // 35 — "The sun came up. And for the first time in a year, she had a shadow."
  //   Blocking: (a) low from the bench side looking east: the sun clears the horizon behind the dead tree; light pours across the graves; Mrs. Finch, a glass figure against it, fills with colour from the knees to the bow in her hair. She breathes in.
  //   (b) from high above: a long, long shadow slides out from her feet across the grass, between the stones, all the way toward the gate. She looks down at it and lifts one hand; the shadow lifts one too.
  //   Camera: (a) low, lens 24, pushing in toward the sun; (b) crane down from 15 studs, lens 26. The shadow does the storytelling.
  (S, cam) => { const { E, T } = parked(S, { time: 'sunrise', fin: false, pam: null }); E.doorK = 0; const Bn = benchSet(S); const F = add(S, mk({ ...FINCH, cast: true }, 'finch', 'softsmile', 0.94), [FST[0], 0, FST[1]], FRY); ghost(F, 0.5, 1); const I0 = E.sun.intensity;
    // the low sun barely lights the ground, so her shadow is drawn: a long soft shape from her feet toward the bench, plus a higher warm fill that lifts the grass in the crane shot
    const sh = new THREE.Group(); sh.position.set(FST[0], 0.07, FST[1]); sh.rotation.y = -68.8 * D; S.add(sh); const shM = new THREE.MeshBasicMaterial({ color: 0x0c0610, transparent: true, opacity: 0, depthWrite: false, fog: false }); const sb = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.02, 1), shM); sh.add(sb); const shd = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 0.02, 20), shM); sh.add(shd); const sarm = new THREE.Mesh(new THREE.BoxGeometry(1, 0.02, 0.9), shM); sh.add(sarm);
    const lift = new THREE.DirectionalLight(0xffc890, 0); lift.position.set(FST[0] + 14, 12, FST[1] - 5); lift.target.position.set(FST[0] - 8, 0, FST[1] + 3); S.add(lift, lift.target);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const s = sm(t, 0, d * 0.42); E.sun.intensity = I0 * lerp(0.12, 1, s); lift.intensity = k === 1 ? 1.5 : 0; Bn.update(t); Bn.A.pose(ps(STSIT(t), { nod: -4 }));
      { const Ls = 3 + 15 * sm(t, d * 0.3, d * 0.72); shM.opacity = 0.7 * sm(t, d * 0.28, d * 0.5); sb.scale.z = Ls; sb.position.z = Ls / 2; shd.position.z = Ls + 0.9; const ar = sm(t, d * 0.76, d * 0.9); sarm.scale.x = 0.01 + ar * 3.4; sarm.position.set(-0.95 - ar * 1.7, 0, Ls * 0.72); } const kk = sm(t, d * 0.12, d * 0.46); ghost(F, lerp(0.5, 1, kk), 1, 1 - kk); F.root.traverse(m => { if (m.isMesh && m !== F.blob) m.castShadow = true; });
      F.pose(ps(idle(t, 1, 3), k === 0 ? { rUp: 16 + kk * 14, lUp: 16 + kk * 14, nod: -8 * kk, bob: kk * 0.06 } : hit([[d * 0.5, { nod: 26 }], [d * 0.74, { nod: 26, rUp: 96 }]], t))); face(F, t, [[0, 'softsmile'], [d * 0.3, 'awe'], [d * 0.8, 'happy']]);
      if (k === 0) C(cam, q, [297.5, 1.6, -13.4], [299.5, 1.9, -14], [309.5, 4.4, -18], [309.5, 4.4, -18], 24); else C(cam, q, [313.5, 12.5, -27], [312.5, 11, -26], [300.5, 0.5, -15.2], [299.8, 0.5, -15], 22); }; },
  // 36 — "Ooh. Knees," she said. And she ran to him anyway.
  //   Blocking: (a) first step: she stops, bends, a hand on one knee, a wince — then laughs. (b) wide: she runs, stiff and lopsided and fast, between the stones to the bench; Stanley is already up with his arms open; she lands in them and he rocks back a step.
  //   Camera: (a) medium front, lens 32; (b) wide side-on from among the graves, tracking her, lens 26; the two long shadows meet first.
  (S, cam) => { const E = hollow34(S, { time: 'sunrise', spot: 'gate', clock: [6, 0], hole: 1 }); E.doorK = 0; const F = add(S, mk({ ...FINCH, cast: true }, 'finch', 'wince', 0.94), [FST[0], 0, FST[1]], FRY); const Bn = benchSet(S); const A = Bn.A; A.root.position.set(BX - 0.5, 0, BZ - 3.2); A.root.rotation.y = 112 * D; allow(S, ['finch', 'stanley']);
    const a = [FST[0] - 2.4, FST[1] + 1.1], b = [BX + 2.3, BZ - 4.3]; E.key(301.5, 4.5, -14, 3, 0, 0xfff0e0);
    return (t, d) => { const [k, q] = seg(t, d, [0.4]); E.update(t); Bn.update(t); const tb = t - d * 0.4;
      if (k === 0) { const st = hn([[0.1, 0], [0.4, 1]], t); F.root.position.set(lerp(FST[0], a[0], st), 0, lerp(FST[1], a[1], st)); F.pose(ps(idle(t, 1, 3), t < d * 0.3 ? talk(t) : {}, hit([[0.35, {}], [0.6, { lean: 30, rFwd: 44, rLeg: 22, nod: 10 }], [d * 0.34, { lean: 6, rFwd: 10 }]], t))); face(F, t, [[0, 'happy'], [0.4, 'wince'], [d * 0.3, 'haha']]); A.pose(ps(idle(t, 1, 5), { rUp: 30, lUp: 30 }));
        C(cam, q, [300.8, 3.6, -13.4], [300.2, 3.7, -13.9], [a[0] + 1, 3.7, a[1] - 0.4], [a[0] + 0.6, 3.8, a[1] - 0.3], 32); }
      else { const pz = go(F, tb, 0, d * 0.6 - 0.25, a, b, { speed: 1.7, amp: 1.15, fn: run }); F.pose(ps(pz, tb > d * 0.6 - 0.3 ? HUG : { rUp: 26, lUp: 26, tilt: Math.sin(tb * 12) * 6, bob: Math.abs(Math.sin(tb * 12)) * 0.08 })); face(F, tb, [[0, 'haha'], [d * 0.6 - 0.3, 'beam']]);
        const hugK = sm(tb, d * 0.6 - 0.45, d * 0.6 - 0.2); A.pose(ps(idle(t, 1, 5), { rFwd: 70 * 1, lFwd: 70, rUp: lerp(50, -20, hugK), lUp: lerp(50, -20, hugK), lean: -hugK * 5, nod: hugK * 8 })); A.root.position.x = BX - 0.5 - hugK * 0.35; face(A, tb, [[0, 'gleeful'], [d * 0.6 - 0.3, 'beam']]);
        const fx = F.root.position.x; C(cam, q, [fx - 1, 2.8, -29.2], [BX + 3, 3.0, -28.4], [fx - 2, 3.4, -19], [BX + 1, 3.6, BZ - 3.6], 26); } }; },
  // 37 — "I wiped my eyes, and grabbed the wheel."
  //   Blocking: Pam in the cab, sun streaming in behind her: she drags a sleeve across her eyes, sniffs, squares her cap and reaches both hands for the wheel.
  //   Camera: front close-up over the bonnet, lens 34, slow push.
  (S, cam) => { const { E, T, P } = parked(S, { time: 'sunrise', fin: false, clock: '6:00' }); E.doorK = 0;
    return (t, d) => { const p = t / d; E.update(t); T.update(t, 0.3); P.pose(ps(SIT, idle(t, 0.6, 1), hit([[0, { rFwd: 30, lFwd: 30 }], [0.4, { rFwd: 126, rUp: -30, lFwd: 30, nod: 10, tilt: -6 }], [d * 0.55, { rFwd: 126 + Math.sin(t * 9) * 4, rUp: -30, lFwd: 30, nod: 10 }], [d * 0.85, { rFwd: 62, lFwd: 62, rUp: -6, lUp: -6 }]], t))); face(P, t, [[0, 'tearful'], [d * 0.6, 'softsmile']]);
      CL(cam, T, p, [8.0, 4.7, -2.6], [7.3, 4.65, -2.3], [HP[0], HP[1] - 0.25, HP[2]], [HP[0], HP[1] - 0.25, HP[2]], 34); }; },
  // 38 — "It was cold. I hadn't felt cold since ninety-eight."
  //   Blocking: (a) insert: her hands close on the wheel — and jerk off it as if it bit her. (b) Pam stares at her palm; her breath comes out as a little white cloud; she watches it go. Stunned.
  //   Camera: (a) from the back seat on the wheel and her hands, lens 32; (b) front close-up, lens 38.
  (S, cam) => { const { E, T, P } = parked(S, { time: 'sunrise', fin: false, clock: '6:00' }); E.doorK = 0; const puff = [0, 1, 2, 3].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false })); T.body.add(m); return m; });
    return (t, d) => { const [k, q] = seg(t, d, [0.36]); E.update(t); T.update(t, 0.3); const j = hn([[0.3, 0], [0.42, 1]], t);
      P.pose(ps(SIT, idle(t, 0.6, 1), k === 0 ? { rFwd: lerp(62, 40, j), lFwd: lerp(62, 40, j), rUp: lerp(-6, 40, j), lUp: lerp(-6, 40, j), lean: -6 * j } : { rFwd: 96, rUp: -16, lFwd: 30, nod: 16, tilt: 4 })); face(P, t, [[0, 'softsmile'], [0.32, 'gasp'], [d * 0.36, 'stunned']]);
      puff.forEach((m, i) => { const u = ramp(t, d * 0.55 + i * 0.12, d * 0.55 + 1.3 + i * 0.12); m.position.set(HP[0] + 1.0 + u * 1.0, HP[1] - 0.9 + u * 0.5 + i * 0.05, HP[2] + 0.5 + u * 0.9 + Math.sin(u * 5 + i) * 0.1); m.scale.setScalar(0.5 + u * 1.1); m.material.opacity = Math.sin(u * Math.PI) * 0.45; });
      if (k === 0) CL(cam, T, q, [0.4, 4.7, 1.9], [0.7, 4.6, 1.6], [2.4, 3.5, -1.25], [2.4, 3.5, -1.25], 30); else CL(cam, T, q, [7.8, 4.7, -2.9], [7.2, 4.65, -2.6], [HP[0] + 0.4, HP[1] - 0.3, HP[2]], [HP[0] + 0.4, HP[1] - 0.3, HP[2]], 36); }; },
  // 39 — "Did I mention how I got the night shift?"
  //   Blocking: Pam turns her head and looks straight down the lens. Deadpan. For a second the low sun shines right through her: she has been see-through all along.
  //   Camera: locked front close-up, lens 38, the tiniest push; the dice swing.
  (S, cam) => { const { E, T, P } = parked(S, { time: 'sunrise', fin: false, clock: '6:00' }); E.doorK = 0;
    return (t, d) => { const p = t / d; E.update(t); T.update(t, 0.4); const g = hn([[d * 0.3, 0], [d * 0.55, 1]], t, x => x * x * (3 - 2 * x)); ghost(P, lerp(1, 0.42, g), null, g);
      P.pose(ps(SIT, idle(t, 0.5, 1), { rFwd: 30, lFwd: 30, turn: sml([[0, -20], [d * 0.3, 16]], t), nod: 2 })); face(P, t, [[0, 'stunned'], [d * 0.28, 'flat'], [d * 0.8, 'eyebrow']]);
      CL(cam, T, p, [7.4, 4.7, -2.9], [7.1, 4.68, -2.8], [HP[0], HP[1] - 0.25, HP[2]], [HP[0], HP[1] - 0.25, HP[2]], 38); }; },
  // 40 — "I was parked in the sunshine."
  //   Blocking: (a) crane shot: the yellow cab alone among the graves in a flood of gold, its shadow a mile long, the hole in the hedge behind it, the pair on the bench by the gate. (b) Pam: colour rushes into her face from the chin up — freckles, pink cheeks — and she stares at her own two warm hands in horror.
  //   Camera: (a) high and wide, craning up and back (scale shot), lens 22; (b) front close-up, lens 36.
  (S, cam) => { const { E, T, P, PA } = parked(S, { time: 'sunrise', fin: false, clock: '6:01', pam: 'both' }); E.doorK = 0; const Bn = benchSet(S); const F = add(S, finch('beam'), [BX + 2.1, 0.1, BZ + 0.2], 180); ghost(P, 0.42, null, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.45]); E.update(t); Bn.update(t); T.update(t, 0.3); Bn.A.pose(ps(STSIT(t), { turn: -30 })); F.pose(ps(SIT, idle(t, 0.6, 3), { rFwd: 38, lFwd: 38, turn: 30 })); Bn.Cs.forEach(c => { c.visible = false; }); Bn.r.visible = false;
      const sw = t > d * 0.62; P.root.visible = !sw; PA.root.visible = sw; const pose = ps(SIT, idle(t, 0.5, 1), hit([[d * 0.5, { rFwd: 30, lFwd: 30 }], [d * 0.7, { rFwd: 88, lFwd: 88, rUp: -14, lUp: -14, nod: 20 }]], t), { tilt: Math.sin(t * 24) * 2 * (sw ? 1 : 0) }); P.pose(pose); PA.pose(pose); face(P, t, [[0, 'eyebrow'], [d * 0.5, 'gasp']]); face(PA, t, [[0, 'gasp'], [d * 0.72, 'terror']]);
      if (k === 0) C(cam, q, [327, 10, -13.5], [329.5, 14, -12.5], [315.5, 2.5, -25.5], [314.5, 2.5, -25], 22); else CL(cam, T, q, [7.8, 4.7, -2.9], [7.2, 4.65, -2.6], [HP[0] + 0.3, HP[1] - 0.4, HP[2]], [HP[0] + 0.3, HP[1] - 0.4, HP[2]], 36); }; },
  // 41 — "So now I have knees. And taxes."
  //   Blocking: bright Monday morning. Pam — pink-cheeked, solid — stands beside the cab: (a) she bends one leg and her knee makes her wince. (b) the same TAXES envelope drops out of the sky into her hands. Appalled.
  //   Camera: (a) low medium, lens 28; (b) closer, lens 34.
  (S, cam) => { const { E, T } = parked(S, { time: 'day', fin: false, pam: null, clock: '6:01' }); E.doorK = 0; const A = add(S, pamAlive('wince'), [309.5, 0, -32], -15); const tax = card34([['TAXES', 70], ['28 YEARS OVERDUE', 26]], [2.2, 1.3], { bg: '#f4ecd8', fg: '#b8281e', border: '#b8281e' }); S.add(tax); tax.rotation.y = -15 * D;
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const t1 = t - d * 0.5; tax.visible = k === 1;
      if (k === 0) { A.pose(ps(idle(t), hit([[0, {}], [0.3, { lean: 30, rFwd: 40, rLeg: 30, nod: 8 }]], t))); face(A, t, [[0, 'gasp'], [0.25, 'wince']]); C(cam, q, [305.6, 2.0, -23.6], [305.9, 2.2, -24.4], [309.6, 3.0, -32], [309.6, 3.1, -32], 24); }
      else { const f = hn([[0, 0], [0.3, 1]], t1, x => x * x); tax.position.set(309.2, lerp(9.5, 3.2, f), -30.9); A.pose(ps(idle(t), { rFwd: 74, lFwd: 74, rUp: -14, lUp: -14, nod: 18 })); face(A, t1, [[0, 'worried'], [0.32, 'appalled']]); C(cam, q, [307.4, 4.5, -24.6], [307.5, 4.5, -25.2], [309.5, 4.0, -32], [309.5, 4.0, -32], 32); } }; },
  // 42 — "And it was a Monday."
  //   Blocking: the MONDAY calendar page swings down on its string beside her; she doesn't even look at it — she looks at us. Exhausted.
  //   Camera: medium close, lens 32, a slow tired push.
  (S, cam) => { const { E, T } = parked(S, { time: 'day', fin: false, pam: null, clock: '6:02' }); E.doorK = 0; const A = add(S, pamAlive('appalled'), [309.5, 0, -32], -15); const mon = card34([['MONDAY', 78]], [3.4, 1.4], { bg: '#f4f0e6', fg: '#16141a', border: '#b8281e' }); S.add(mon); mon.rotation.y = -15 * D;
    return (t, d) => { const p = t / d; E.update(t); const f = hn([[0, 0], [0.3, 1]], t); mon.position.set(310.5, lerp(11.5, 6.9, f), -33.6); mon.scale.setScalar(0.8); mon.rotation.z = Math.sin(t * 8) * 0.14 * Math.exp(-t * 2.5); A.pose(ps(idle(t), { rUp: 8, lUp: 8, nod: 4, lean: 4, tilt: -4 })); face(A, t, [[0, 'appalled'], [0.4, 'exhausted']]);
      C(cam, p, [307.2, 4.4, -24.2], [307.4, 4.5, -25.0], [309.9, 5.3, -32.3], [309.9, 5.3, -32.3], 28); }; },
  // 43 — "Stanley bought me a coffee. I could taste it."
  //   Blocking: the bench by the gate, morning. Stanley and Mrs. Finch (all colour now) sit side by side sharing the cinnamon roll; Pam stands at the end of the bench with a paper cup. She sips — stops — her eyes go enormous. Stanley chuckles; Finch pats the bench.
  //   Camera: (a) three-shot from the graves side, lens 24; (b) close on Pam and the cup, lens 36.
  (S, cam) => { const E = hollow34(S, { time: 'day', spot: 'gate', clock: [6, 30], hole: 1 }); E.doorK = 0; const Bn = benchSet(S, { cups: 0, roll: false }); const A = Bn.A; const F = add(S, finch('happy'), [BX + 2.1, 0.1, BZ + 0.2], 180); const P = add(S, pamAlive('flat'), [BX + 6.7, 0, BZ - 1.0], 200); E.key(BX + 3, 4.8, BZ - 7, 3, 0, 0xfff4e6); const cup = cup34(); cup.scale.setScalar(1.25); S.add(cup); const r = roll34(0.9); S.add(r);
    return (t, d) => { const [k, q] = seg(t, d, [0.45]); E.update(t); const sip = hn([[0.25, 0], [0.6, 1], [d * 0.5, 1], [d * 0.62, 0.55]], t, x => x * x * (3 - 2 * x)); P.pose(ps(idle(t, 1, 1), { rFwd: lerp(70, 124, sip), rUp: lerp(0, -22, sip), nod: sip * -6 })); hold(cup, P, 'R', [0, -0.1, 0.1]); face(P, t, [[0, 'flat'], [d * 0.5, 'stunned'], [d * 0.7, 'starstruck']]);
      A.pose(ps(STSIT(t), { turn: -40, bob: t > d * 0.6 ? Math.abs(Math.sin(t * 9)) * 0.05 : 0 })); face(A, t, [[0, 'happy'], [d * 0.6, 'haha']]); F.pose(ps(SIT, idle(t, 0.6, 3), { rFwd: 70, rUp: -10, lFwd: 38, turn: -34 })); hold(r, F, 'R', [0, 0.05, 0.1]); face(F, t, [[0, 'happy'], [d * 0.6, 'cheerful']]);
      if (k === 0) C(cam, q, [BX + 3.0, 3.5, BZ - 15.6], [BX + 2.8, 3.6, BZ - 14.8], [BX + 2.7, 3.5, BZ], [BX + 2.7, 3.6, BZ], 20); else C(cam, q, [BX + 5.2, 4.6, BZ - 7.4], [BX + 5.5, 4.6, BZ - 6.8], [BX + 6.7, 4.5, BZ - 1.0], [BX + 6.7, 4.5, BZ - 1.0], 36); }; },
  // 44 — "Mrs. Finch danced till sunset. Then she faded, right on time."
  //   Blocking: (a) dusk, long shadows: Stanley and Mrs. Finch slow-dance on the grass between the stones, hands joined, turning; Pam leans on the cab and claps the beat. (b) the light goes violet: her colours thin to glass again, her feet leave the grass, their hands slip apart; she blows him a kiss and he lifts his cap.
  //   Camera: (a) slow orbit, wide, toward the low sun (backlit pair, big clouds), lens 26; (b) medium two-shot, lens 30.
  (S, cam) => { const E = hollow34(S, { time: 'dusk', spot: 'gate', clock: [5, 5], hole: 1, sunPos: [-10, 14, -6] }); const F = add(S, finch('beam'), [0, 0, 0], 0), A = add(S, stanley('beam'), [0, 0, 0], 0); allow(S, ['finch', 'stanley']); const c = [303, -21]; E.key(308, 4.4, -16, 1.6);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const g = sm(t, d * 0.52, d * 0.8); const a = k === 0 ? -1.15 + t * 0.5 : 1.57 + Math.sin(t) * 0.08, r = 1.45 + g * 0.7; F.root.position.set(c[0] + Math.sin(a) * r, g * 0.5 + Math.sin(t * 2.2) * 0.1 * g, c[1] + Math.cos(a) * r); F.root.rotation.y = a + Math.PI; A.root.position.set(c[0] - Math.sin(a) * r, 0, c[1] - Math.cos(a) * r); A.root.rotation.y = a;
      ghost(F, lerp(1, 0.5, g), null, g); const sw = Math.sin(t * 3) * 6; F.pose(ps(idle(t, 0.6, 3), k === 1 ? { turn: 36 } : {}, g < 0.5 ? { rFwd: 78, lFwd: 78, rUp: 16, lUp: 16, tilt: sw, bob: Math.abs(Math.sin(t * 3)) * 0.06 } : ps(FLOAT(t), hit([[d * 0.72, { rFwd: 40 }], [d * 0.86, { rFwd: 122, rUp: -8 }], [d * 0.96, { rFwd: 80, rUp: 30 }]], t)))); face(F, t, [[0, 'beam'], [d * 0.6, 'softsmile'], [d * 0.86, 'love']]);
      A.pose(ps(idle(t, 0.6, 5), k === 1 ? { turn: -36 } : {}, g < 0.5 ? { rFwd: 78, lFwd: 78, rUp: 16, lUp: 16, tilt: -sw, bob: Math.abs(Math.sin(t * 3 + 0.4)) * 0.06 } : hit([[d * 0.7, { rFwd: 60, lFwd: 20 }], [d * 0.88, { rFwd: 20, rUp: 120, lFwd: 10 }]], t))); face(A, t, [[0, 'beam'], [d * 0.6, 'softsmile'], [d * 0.9, 'happy']]);
      if (k === 0) C(cam, q, [315, 2.3, -11.5], [316.5, 2.8, -13.5], [303, 3.6, -21], [303, 3.8, -21], 26); else C(cam, q, [303.5, 4.0, -9.7], [303.2, 4.1, -10.3], [303, 4.2, -21], [303, 4.3, -21], 22); }; },
  // 45 — "Same time next year, Pam?"
  //   Blocking: night again, the cab outside the gate. Mrs. Finch — glass and glow — floats at Pam's window, handbag on her arm, and asks it sweetly.
  //   Camera: over Pam's shoulder from inside the cab on Finch, lens 32, slow push.
  (S, cam) => { const E = hollow34(S, { time: 'night', spot: 'gate', clock: [5, 15], hole: 1 }); const { T, PA } = cab(S, { x: 297, pam: 'alive', fin: false, clock: '5:15' }); const F = add(S, finch('happy'), [297 + 1.2, 0.6, -5.2], -6); ghost(F, 0.5); E.key(299, 5, -3.5, 0.2, 0, 0xfff0e0);
    return (t, d) => { const p = t / d; E.update(t); T.update(t, 0.4); F.root.position.y = 0.6 + Math.sin(t * 2.3) * 0.12; F.pose(ps(idle(t, 0.8, 3), FLOAT(t), talk(t, 0.9), { rFwd: 44, lFwd: 44, rUp: -22, lUp: -22, tilt: 6 })); face(F, t, [[0, 'happy'], [d * 0.6, 'cheerful']]);
      PA.pose(ps(SIT, idle(t, 0.5, 1), { rFwd: 62, lFwd: 30, turn: 70 }));
      CL(cam, T, p, [2.2, 4.8, 1.5], [2.0, 4.8, 1.1], [1.2, 5.0, -5.2], [1.2, 5.0, -5.2], 32); }; },
  // 46 — "I looked at my brand new knees."
  //   Blocking: Pam looks down past the wheel at her own knees, gives one of them a rub; one eyebrow goes up; then the smile she has not used since '98.
  //   Camera: front close-up from slightly above, lens 34, tilting up from her hands to her face.
  (S, cam) => { const E = hollow34(S, { time: 'night', spot: 'gate', clock: [5, 15], hole: 1 }); const { T, PA } = cab(S, { x: 297, pam: 'alive', fin: false, clock: '5:15' });
    return (t, d) => { const p = t / d; E.update(t); T.update(t, 0.4); PA.pose(ps(SIT, idle(t, 0.5, 1), { rFwd: 42 + Math.sin(t * 9) * 5, lFwd: 62, rUp: -8, nod: sml([[0, 26], [d * 0.55, 26], [d * 0.85, 0]], t) })); face(PA, t, [[0, 'eyebrow'], [d * 0.6, 'smirk']]);
      CL(cam, T, p, [7.4, 5.2, -2.6], [7.0, 4.9, -2.4], [HP[0] + 0.4, HP[1] - 0.9, HP[2]], [HP[0], HP[1] - 0.25, HP[2]], 34); }; },
  // 47 — "I'll keep the meter running."
  //   Blocking: (a) Pam, warm in the dome light, says it to Finch and flicks the meter flag with one finger; Finch's glow at the window. (b) wide: under the first stars the little yellow cab pulls away from the cemetery gate; Mrs. Finch floats at the kerb waving; the roof sign goes small down the long road.
  //   Camera: (a) front close-up, lens 36; (b) low wide from the kerb, craning up as the cab leaves, lens 22. Final image: tail lights, stars, one small ghost.
  (S, cam) => { const E = hollow34(S, { time: 'night', spot: 'gate', clock: [5, 16], hole: 1 }); const { T, PA } = cab(S, { x: 297, pam: 'alive', fin: false, clock: '5:16' }); const F = add(S, finch('cheerful'), [297 + 1.2, 0.6, -5.2], -6); ghost(F, 0.5); E.key(299, 5, -3.5, 0.2, 0, 0xfff0e0);
    return (t, d) => { const [k, q] = seg(t, d, [0.36]); E.update(t); const u = sm(t, d * 0.4, d); const x = 297 + u * u * 30; drive(T, t, x, 0.4 + u * 0.6);
      F.root.position.y = 0.6 + Math.sin(t * 2.3) * 0.12; F.pose(ps(idle(t, 0.8, 3), FLOAT(t), { rUp: k ? 124 + Math.sin(t * 8) * 16 : 14 }, look(lookAt(F, [x, 4, 0])))); F.root.rotation.y = lerp(-6, 60, u) * D;
      PA.pose(ps(SIT, idle(t, 0.5, 1), k === 0 ? ps(talk(t, 0.9), hit([[0.3, { rFwd: 62, lFwd: 62 }], [0.6, { lFwd: 62, rFwd: 84, rUp: 26, turn: 20 }], [d * 0.34, { rFwd: 62 }]], t)) : DRIVE(t))); face(PA, t, [[0, 'softsmile'], [d * 0.3, 'happy']]);
      if (k === 0) CL(cam, T, q, [7.8, 4.7, -2.7], [7.2, 4.65, -2.5], [HP[0], HP[1] - 0.25, HP[2]], [HP[0], HP[1] - 0.25, HP[2]], 36); else C(cam, q, [291, 1.6, 12], [289, 4.2, 15], [301, 3.6, -2.5], [305.5, 4.8, -3], 22); }; },
];
