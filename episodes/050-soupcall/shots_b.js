// Episode 050 (Don't Eat the Soup) — lines 28–54: the rope, the flood, the bread bowl, the second call, the sip, the wedding, "Duck."
import * as THREE from 'three';
import { idle, walk, run, D, camPath as C, seg, hit, talk, lookAt, anticipate, sitOn, SIT, POSES, HUG, C50, hold50, bowl50, spoon50, cup50, tophat50, list50, breadBoat50 } from '../../engine/kit.js';
import { gil, marge, mk, townie, ps, ramp, sm, lerp, lerp3, place, faceCam, hd, hw, hn, sml, shake, rumble, look, face, V, CROUCH,
  TOWNW, POTZ, GIL, GIL19, GIL_HELM, GIL_WED, MARGE_HELM, MARGE_WED, MAYOR, MAYOR_BARE, DALE, SAM, SAM_HELM } from './common.js';
import { drops, flashFx, steamFx, crowd, paddle } from './fx.js';
import { HS, PH } from './shots_a.js';

const CX = C50.caller[0], CZ = C50.caller[2];
const REV = [-140, 210, -210];                                // daytime sun from the square side: lights faces that look down Main Street toward -z
const SOUP = 0xe2531c;                                        // the soup: tomato orange, every time
const mesh = (g, m) => { const o = new THREE.Mesh(g, m); o.castShadow = true; o.receiveShadow = true; return o; };
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.7, ...o });
const LV = 3.2;                                               // flood depth on Main Street
const inBoat = (B, A, dx, dz, ry = 180) => place(A, B.position.x + dx, B.position.y + 0.3, B.position.z + dz, ry);
const SQ = 1.8;                                               // soup depth left in the square

export const SHOTS_B = [
  // 28 — I ran in to stop the first bite.
  //   Blocking: Gil sprints up the right edge of the crowd toward the pot, arm out, yelling; heads turn as he passes (staggered). Main Street behind him.
  //   Camera: tracking backward in front of him, low (lens 24).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'day' }); const cr = crowd(S, 12, -5, 152, { ry: 0, rows: 3, gap: 4.7, dz: 4.6, f: 'eager', spoons: true }); const A = gil(S, 'yell', [15, 0, 150], -24);
    return (t, d) => { E.update(t, cam); const k = t / d; const x = lerp(15.5, 7.5, k), z = lerp(146, 170, k); place(A, x, 0, z); E.focus(x, z); A.pose(ps(run(t, 1.8, 48), { lFwd: 96, lUp: 10 }));
      cr.forEach((c, i) => { const near = sm(z - c.z0, -6, 3); c.pose(ps(idle(t + i), { rFwd: 132, rUp: 6, nod: -10 * (1 - near) }, look(lookAt(c, [x, 4.6, z]), near))); face(c, t, [[0, 'eager'], [d * (0.2 + (i % 3) * 0.2), 'stunned']]); });
      C(cam, k, [x - 2.6, 2.6, z + 12], [x - 2.2, 2.8, z + 11], [x, 4.4, z], [x, 4.5, z], 24); }; },
  // 29 — I tripped over the one rope holding the pot.
  //   Blocking: (a) ground-level on the rope between the strut's foot and its peg: Gil's boot hooks it (0.6) — the rope goes slack. (b) Gil airborne, flat out, bug-eyed;
  //   behind him the strut kicks out and the pot starts to lean. Camera: (a) low close (lens 30); (b) low wide from the side, pot towering (lens 20).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'day', sun: [-180, 200, -160] }); E.focus(0, 182, 0, true); const A = gil(S, 'yell', [3.6, 0, 178], -8);
    return (t, d) => { E.update(t, cam); const [i, p] = seg(t, d, [0.45]); const t0 = d * 0.27; const u = Math.max(0, t - t0); E.pot.strut(sm(u, 0, 0.55)); E.pot.tip(sm(u, 0.35, 1.6) * 0.16);
      if (i === 0) { const z = lerp(177, 183.6, t / (d * 0.45)); place(A, 3.6, 0, z, -8); A.root.rotation.x = 0; A.pose(run(t, 1.8, 48)); C(cam, p, [9.4, 0.9, 176], [8.9, 1, 177], [3.2, 1.5, 182.6], [3.2, 1.6, 183], 26); }
      else { const v = t - d * 0.45; place(A, 3.6, 1.8 + 4 * v - 4.4 * v * v, 184.4 + v * 2.6, -8); A.root.rotation.y = 70 * D; A.root.rotation.x = v * 5.6; A.pose({ rFwd: 150, lFwd: 130, rLeg: -30, lLeg: 24, rUp: 20, lUp: 20 }); face(A, t, [[0, 'bugeyes']]); C(cam, p, [11, 1.3, 177.5], [10.2, 1.6, 178.4], [2.6, 5, 187], [2.4, 5.6, 187.4], 20); } }; },
  // 30 — It tipped.
  //   Blocking: straight on from the plaza: the pot swings over toward us, the soup lips over the rim and drops. Camera: low, backing off fast, shake (lens 20).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'day', sun: [-180, 200, -160] }); E.focus(0, 182, 0, true); E.pot.strut(1);
    return (t, d) => { E.update(t, cam); const k = sm(t, -0.2, d * 1.1); E.pot.tip(0.16 + 0.8 * k); E.flood(lerp(192, 176, sm(t, d * 0.35, d)), 2.4, t, { h: 9 * sm(t, d * 0.3, d * 0.9), w: 40 });
      C(cam, t / d, [1.2, 2, 160], [1.6, 2.8, 150], [0, 13, 196], [0, 10, 194], 20); rumble(cam, t, 2 * k); }; },
  // 31 — Forty tons of soup came down Main Street.
  //   Blocking: from high over the street: the orange wave fills Main Street wall to wall and rolls toward us, taller than the awnings; seven townspeople and Gil
  //   sprint ahead of it; the tipped pot in the distance. Camera: crane down and back (lens 22) (scale shot).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'day', sun: REV }); E.pot.strut(1); E.pot.tip(1); const rs = crowd(S, 7, 0, 100, { ry: 180, rows: 3, gap: 5.4, dz: 7, f: 'terror', seed: 2, jit: 10 }); const A = gil(S, 'terror', [0, 0, 96], 180);
    return (t, d) => { E.update(t, cam); const zf = 150 - 15 * t; E.flood(zf, 4.6, t, { h: 12 }); E.focus(0, 100, 0, true); rs.forEach((c, i) => { place(c, c.x0, 0, c.z0 + 14 - 12.5 * t); c.pose(run(t + i * 0.3, 1.75, 46)); }); place(A, 2.7, 0, 106.5 - 12.5 * t); A.pose(run(t, 1.8, 48));
      C(cam, t / d, [2, 19, 58], [1.4, 11, 52], [0, 7, 120], [0, 6, 104], 22); rumble(cam, t, 0.8); }; },
  // 32 — I ran. The soup ran faster.  (also the HOOK: from 0.15 s of an assumed 3.25 s)
  //   Blocking: Gil sprints straight at us down Main Street, terror; the wave — twice his height, foam and croutons on its lip — gains on him the whole shot.
  //   Two townspeople peel off left and right. Camera: low, tracking backward ahead of him, wave towering over his head (lens 22), rumble.
  (S, cam) => { const E = TOWNW(S, cam, { time: 'day', sun: REV }); E.pot.strut(1); E.pot.tip(1); const A = gil(S, 'terror', [0, 0, 92], 180); const T1 = townie(S, 3, [-7, 0, 96], 180, 'terror'), T2 = townie(S, 5, [7.5, 0, 99], 180, 'yell');
    return (t, d) => { E.update(t, cam); const gz = 96 - 13 * t; const zf = gz + 12.5 - 1.9 * t; E.flood(zf, 4.8, t, { h: 12.5 }); E.focus(0, gz, 0, true); place(A, 0, 0, gz); A.pose(ps(run(t, 1.9, 50), { nod: -4 })); face(A, t, [[0, 'terror'], [1.2, 'yell'], [2.2, 'terror']]);
      place(T1, -7 - t * 1.2, 0, gz + 4 - t * 0.4); T1.pose(run(t + 0.4, 1.8, 46)); place(T2, 7.5 + t * 1.1, 0, gz + 6.5 - t * 0.5); T2.pose(run(t + 0.9, 1.8, 46));
      C(cam, t / d, [1.4, 1.8, gz - 12.5], [1.0, 2.1, gz - 11.2], [0, 5.6, gz + 2], [0, 5.8, gz + 2], 22); rumble(cam, t, 1.2); }; },
  // 33 — It took the bandstand. It took the mayor's hat.
  //   Blocking: (a) the wave lifts the white bandstand off its park and carries it away, spinning slowly, drum bobbing. (b) the mayor runs toward us, bare-headed,
  //   looking up in outrage: his top hat rides the crest of the wave right behind him. Camera: (a) medium wide pan with the bandstand (lens 24); (b) low tracking (lens 26).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'day', sun: REV }); E.pot.strut(1); E.pot.tip(1); const Mr = mk(S, MAYOR_BARE, 'mayor', 'appalled', [5, 0, 70], 180); const hat = tophat50(S);
    return (t, d) => { E.update(t, cam); const [i, p] = seg(t, d, [0.5]);
      if (i === 0) { const zf = 104 - 15 * t; E.flood(zf, 4.6, t, { h: 11 }); E.focus(-10, 88, 0, true); const k = sm(zf, 98, 86); const bz = Math.min(92, zf + 4); E.band.position.set(C50.band[0] + (92 - bz) * 0.5, 4.2 * k + Math.sin(t * 5) * 0.3 * k, bz); E.band.rotation.set(Math.sin(t * 3) * 0.1 * k, (92 - bz) * 0.09, 0.14 * k); E.band.visible = true; Mr.root.visible = false; hat.visible = false;
        C(cam, p, [5, 6, 68], [2, 5.4, 63], [-17, 7.5, 92], [-13, 8, 80], 28); rumble(cam, t, 0.6); }
      else { const u = t - d * 0.5; const mz = 74 - 12 * u; const zf = mz + 9 - u * 1.2; E.flood(zf, 4.6, t, { h: 10 }); E.focus(0, mz, 0, true); E.band.visible = false; Mr.root.visible = true; hat.visible = true; place(Mr, 5, 0, mz); Mr.pose(ps(run(t, 1.7, 44), { nod: -30, turn: 160 * 0, rUp: 110, rFwd: 40 })); face(Mr, t, [[0, 'appalled'], [d * 0.8, 'scold']]);
        hat.scale.setScalar(1.5); hat.position.set(5 + Math.sin(t * 4) * 0.5, 9.4 + Math.sin(t * 7) * 0.3, zf - 4.4); hat.rotation.set(0.2, t * 3, 0.15); C(cam, p, [3.4, 2.2, mz - 11.5], [3.6, 2.5, mz - 10.5], [5, 6.4, mz + 2], [5, 6.6, mz + 2], 24); rumble(cam, t, 0.8); } }; },
  // 34 — It took Coach Dale. He ducked. Didn't help.
  //   Blocking: (a) Coach Dale in the street glances back at the wave, gasps. (b) he nods to himself and DUCKS, hands on his cap, smug — the wave rears over him.
  //   (c) after: chest-deep in flowing soup, cap dripping, a crouton on top, he spits out a little arc of soup, unimpressed. Camera: (a) medium (lens 30); (b) low wide (lens 22); (c) medium (lens 30).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'day', sun: REV }); E.pot.strut(1); E.pot.tip(1); E.band.visible = false; const A = mk(S, DALE, 'dale', 'gasp', [-4, 0, 48], 180); const cr = mesh(new THREE.BoxGeometry(0.8, 0.6, 0.8), M(0xe0b060)); S.add(cr); const sp = drops(S, 7, SOUP, 0.1);
    return (t, d) => { E.update(t, cam); const [i, p] = seg(t, d, [0.3, 0.64]); E.focus(-4, 48, 0, true); cr.visible = i === 2;
      if (i === 0) { E.flood(82 - 14 * t, 4.6, t, { h: 11 }); place(A, -4, 0, 48); A.pose(ps(idle(t), hit([[0, { turn: 150, bodyTurn: 40 }], [d * 0.2, { turn: 0, bodyTurn: 0 }]], t))); face(A, t, [[0, 'gasp']]); C(cam, p, [-2.8, 3.8, 36.5], [-3, 3.9, 37.6], [-4, 4.7, 48], [-4, 4.7, 48], 30); }
      else if (i === 1) { const u = t - d * 0.3; E.flood(64 - 13 * u, 4.6, t, { h: 12 }); A.pose(ps(idle(t), hit([[0, { rFwd: 0 }], [0.25, { ...CROUCH, rUp: 40, lUp: 40, rFwd: 120, lFwd: 120 }]], u))); face(A, t, [[0, 'smug']]); C(cam, p, [-2.2, 1.3, 38], [-2.4, 1.5, 39], [-4, 4.4, 50], [-4, 5.2, 51], 22); rumble(cam, t, 1); }
      else { E.flood(-20, LV, t, { h: 5 }); place(A, -4, 0.35 + Math.sin(t * 3) * 0.12, 48); A.pose(ps(idle(t), { rUp: 50, lUp: 50, rFwd: 20, lFwd: 20 })); face(A, t, [[0, 'unimpressed']]); const h = hw(A); cr.position.set(h[0], h[1] + 1.12, h[2]); sp(t, [h[0], h[1] - 0.3, h[2] - 0.7], d * 0.64 + 0.25, { speed: 2.4, g: 9, life: 0.7 }); sp(t, [h[0], h[1] - 0.3, h[2] - 0.7], d * 0.64 + 0.25, { speed: 2.4, g: 9, life: 0.7 });
        C(cam, p, [-2.6, 5.2, 37.5], [-2.8, 5, 38.6], [-4, 4.9, 48], [-4, 4.9, 48], 30); } }; },
  // 35 — Then Marge floated past in a giant bread bowl.
  //   Blocking: Main Street under 3 studs of soup. Gil clings to a lamp post above the flow; from up the street Marge glides in standing in a bread bowl the size of a
  //   dinghy, paddling with a giant wooden spoon. He looks round: weepy → beam. Camera: medium wide from downstream, small push (lens 24).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'day', sun: REV }); E.pot.strut(1); E.pot.tip(1); E.band.visible = false; const A = gil(S, 'weepy', [10.9, 3.6, 81.2], 170); const B = breadBoat50(S); const Mg = marge(S, 'determined', [0, 0, 0], 180); paddle(Mg, 'R');
    return (t, d) => { E.update(t, cam); E.flood(-40, LV, t, { h: 4 }); E.focus(6, 84, 0, true); const k = sm(t, -0.3, d * 1.1); B.position.set(lerp(2, 5.4, k), LV - 0.5 + Math.sin(t * 2.4) * 0.15, lerp(102, 88.5, k)); B.rotation.set(Math.sin(t * 2.1) * 0.04, t * 0.1, Math.sin(t * 1.7) * 0.04); inBoat(B, Mg, 0.6, 0.4, 172);
      Mg.pose(ps(idle(t), { rFwd: 60 + Math.sin(t * 5) * 26, rUp: 18, lFwd: 40, lean: 6 })); face(Mg, t, [[0, 'determined'], [d * 0.6, 'cheerful']]);
      A.pose(ps({ rFwd: 84, lFwd: 84, rUp: -26, lUp: -26, rLeg: 40, lLeg: 30, bob: Math.sin(t * 6) * 0.05 }, hit([[d * 0.3, { turn: 0 }], [d * 0.5, { turn: -62 }]], t))); face(A, t, [[0, 'weepy'], [d * 0.55, 'beam']]);
      C(cam, t / d, [8.4, 6.8, 63], [8.8, 6.4, 65.4], [9, 6.2, 85], [9, 6.2, 85], 22); }; },
  // 36 — "Get in!"
  //   Blocking: close on Marge in the boat, one hand thrust out to him, shouting. Camera: snap close-up (lens 36).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'day', sun: REV }); E.pot.strut(1); E.pot.tip(1); E.band.visible = false; const B = breadBoat50(S); const Mg = marge(S, 'yell', [0, 0, 0], 180); paddle(Mg, 'R');
    return (t, d) => { E.update(t, cam); E.flood(-40, LV, t, { h: 4 }); E.focus(6, 84, 0, true); B.position.set(5, LV - 0.5, 88.5); inBoat(B, Mg, 0.6, 0.4, 172); Mg.pose(ps(idle(t), talk(t), { lFwd: 92, lUp: 14, rFwd: 40, rUp: 18, lean: 12 }));
      faceCam(cam, t / d, hd(Mg), 172, { dist: 6.2, lens: 34, side: -0.9, look: -0.2, push: 0.5 }); }; },
  // 37 — We surfed the soup through town, mouths shut.
  //   Blocking: the bread bowl rides the front of a second surge down Main Street: Gil at the bow, arms out like a surfer, lips clamped; Marge behind, steering with the
  //   spoon, lips clamped too. (b) from the side and above: houses, bunting and a floating top hat whip past. Camera: (a) low, tracking ahead (lens 24); (b) high side track (lens 26).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'day', sun: REV }); E.pot.strut(1); E.pot.tip(1); E.band.visible = false; const B = breadBoat50(S); const A = gil(S, 'stern', [0, 0, 0], 180), Mg = marge(S, 'stern', [0, 0, 0], 180); paddle(Mg, 'R'); const hat = tophat50(S); const sp = drops(S, 12, SOUP, 0.2);
    return (t, d) => { E.update(t, cam); const [i, p] = seg(t, d, [0.5]); const bz = 94 - 13 * t; E.flood(bz + 5.5, LV + 1, t, { h: 7.5 }); E.focus(0, bz, 0, true); B.position.set(Math.sin(t * 1.4) * 2.2, LV + 2.6 + Math.sin(t * 5) * 0.25, bz); B.rotation.set(-0.1 + Math.sin(t * 4) * 0.05, Math.sin(t * 1.4) * 0.2, Math.cos(t * 1.4) * 0.1);
      inBoat(B, A, -1.2, -1.7); inBoat(B, Mg, 1.3, 1.7); A.pose(ps({ rUp: 82 + Math.sin(t * 3) * 10, lUp: 82 - Math.sin(t * 3) * 10, bodyTilt: Math.cos(t * 1.4) * 8, lean: 8, rLeg: 12, lLeg: -8 })); Mg.pose(ps(idle(t), { rFwd: 50 + Math.sin(t * 4) * 16, rUp: 26, lFwd: 70, lUp: -10, lean: 8 }));
      face(A, t, [[0, 'stern'], [d * 0.7, 'determined']]); face(Mg, t, [[0, 'stern']]); hat.position.set(-8, LV + 1.1, bz + 2 + Math.sin(t * 2)); hat.rotation.y = t; sp(t, [B.position.x, B.position.y + 1, bz - 5], 0.2 + Math.floor(t / 0.8) * 0.8, { speed: 6, g: 14, life: 0.7 });
      if (i === 0) C(cam, p, [-2, 10.5, bz - 17], [-1.6, 10, bz - 15.4], [0, 8.6, bz], [0, 8.8, bz], 24); else C(cam, p, [-10.5, 13.5, bz - 11], [-10.2, 12.5, bz - 10], [0, 8, bz + 0.5], [0, 8, bz + 0.5], 26); rumble(cam, t, 0.5); }; },
  // 38 — It dropped us in the square, by the red phone.
  //   Blocking: golden hour. The whole square under a shallow orange lake; the bread bowl drifts in, turning slowly, and bumps to a stop beside the red booth.
  //   Gil and Marge sway with the bump. Town hall reflected warm behind. Camera: wide, slow push (lens 22).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden' }); const B = breadBoat50(S); const A = gil(S, 'exhausted', [0, 0, 0], 20), Mg = marge(S, 'relieved', [0, 0, 0], 20);
    return (t, d) => { E.update(t, cam); E.sea(SQ, t); const k = hn([[0, 0], [d * 0.75, 1]], t, x => 1 - (1 - x) * (1 - x)); B.position.set(lerp(-15, -9.8, k), SQ - 0.9 + Math.sin(t * 2) * 0.08, lerp(19, 3.4, k)); B.rotation.y = lerp(-0.6, 0.2, k); const bump = Math.exp(-Math.max(0, t - d * 0.75) * 5) * (t > d * 0.75 ? 1 : 0);
      inBoat(B, A, -1.8, 1.5, 14); inBoat(B, Mg, 1.8, -1.5, 14); A.pose(ps(idle(t), { lean: 10 * bump, rUp: 20 + 30 * bump, lUp: 20 + 30 * bump })); Mg.pose(ps(idle(t + 1), { lean: 12 * bump, rUp: 16 + 30 * bump, lUp: 16 })); face(A, t, [[0, 'exhausted'], [d * 0.8, 'whoa']]);
      C(cam, t / d, [-5, 7.5, 31], [-4.4, 6.4, 27.5], [-3, 5.4, 2], [-3, 5.2, 2], 22); }; },
  // 39 — And the phone was ringing.
  //   Blocking: (a) close on the booth: ring marks pulsing, the handset rattling on its cradle, soup lapping at the posts. (b) Gil and Marge in the boat turn their heads
  //   to it together: stunned / gasp. Camera: (a) low 3/4 push (lens 34); (b) close two-shot (lens 30).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden' }); const B = breadBoat50(S); const A = gil(S, 'whoa', [0, 0, 0], 20), Mg = marge(S, 'relieved', [0, 0, 0], 20);
    return (t, d) => { E.update(t, cam); E.sea(SQ, t); E.ring(t + 0.2, 1); const [i, p] = seg(t, d, [0.55]); B.position.set(-9.8, SQ - 0.9 + Math.sin(t * 2) * 0.08, 3.4); B.rotation.y = 0.2; inBoat(B, A, -1.8, 1.5, 14); inBoat(B, Mg, 1.8, -1.5, 14);
      A.pose(ps(idle(t), look(lookAt(A, [1.5, 5.3, -1]), 0.45))); Mg.pose(ps(idle(t + 1), look(lookAt(Mg, [1.5, 5.3, -1]), 0.45), { rFwd: 124, rUp: -8 })); face(A, t, [[0, 'stunned']]); face(Mg, t, [[0, 'gasp']]);
      if (i === 0) C(cam, p, [-2.6, 4.6, 9.4], [-2.2, 5, 8], [1.0, 6.4, -1], [1.1, 6.6, -1], 34); else C(cam, p, [-8.4, 6.4, 17], [-8.6, 6.4, 15.8], [-9.8, 6.2, 3.4], [-9.8, 6.2, 3.4], 26); }; },
  // 40 — See, it rings twice in your life.
  //   Blocking: Gil wades thigh-deep from the boat to the booth, slow, eyes locked on the phone; Marge watches from the bread bowl. Ring marks keep pulsing.
  //   Camera: tracking with him from the front-left, booth entering frame right (lens 28).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden' }); const B = breadBoat50(S); const A = gil(S, 'stunned', [0, 0, 0], 60), Mg = marge(S, 'worried', [0, 0, 0], 40);
    return (t, d) => { E.update(t, cam); E.sea(SQ, t); E.ring(t, 1); B.position.set(-9.8, SQ - 0.9 + Math.sin(t * 2) * 0.08, 3.4); B.rotation.y = 0.2; inBoat(B, Mg, 1.4, -1.2, 50); Mg.pose(ps(idle(t), look(lookAt(Mg, [0, 5, 0]), 0.8)));
      const k = sm(t, -0.2, d * 1.05); const x = lerp(-5.6, -1.6, k), z = lerp(5.4, 3.4, k); place(A, x, 0, z, lerp(62, 40, k)); A.pose(ps(walk(t, 0.55, 22), { rUp: 26, lUp: 26, nod: -4 })); face(A, t, [[0, 'stunned'], [d * 0.6, 'ooh']]);
      C(cam, t / d, [x + 1.5, 4.6, z + 12.5], [x + 2.2, 4.8, z + 10.8], [x + 0.6, 4.7, z], [x + 0.8, 4.7, z], 28); }; },
  // 41 — The second time, you're the future.
  //   Blocking: in the booth. His left hand hovers over the rattling handset … closes on it (0.62) and brings it to his ear. ooh → determined.
  //   Camera: close-up, slow push (lens 36).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden' }); const A = gil(S, 'ooh', [CX, 0, CZ], 0);
    return (t, d) => { E.update(t, cam); E.sea(SQ, t); const t0 = d * 0.62; const got = t > t0; E.ring(t, got ? 0 : 1); HS(E, A, got); A.pose(ps(idle(t), got ? hit([[t0, { lFwd: 100, lUp: 30, turn: 24 }], [t0 + 0.3, { ...PH, turn: 0 }]], t) : { lFwd: 84 + Math.sin(t * 9) * 4, lUp: 38, turn: 14, nod: 2, bodyTurn: 10 }));
      face(A, t, [[0, 'ooh'], [t0, 'determined']]); faceCam(cam, t / d, hd(A), 0, { dist: 6.4, lens: 36, side: 1.0, look: -0.2, push: 0.9 }); }; },
  // 42 — "Hello?" It was me. Nineteen.
  //   Blocking: (a) memory grade, twenty years ago, dry square: nineteen-year-old Gil in the same booth, handset up — "Hello?" (b) now: Gil, soup round his knees,
  //   hears his own voice: stunned → the softest smile. Camera: matched close-ups from mirrored sides (lens 36).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden' }); const Y = gil(S, 'eager', [CX, 0, CZ], 0, GIL19); const A = mk(S, GIL, 'gil2', 'stunned', [CX, 0, CZ], 0);
    return (t, d) => { E.update(t, cam); const [i, p] = seg(t, d, [0.42]); Y.root.visible = i === 0; A.root.visible = i === 1; S.userData.look = i === 0 ? 'flash' : undefined; if (i === 0) { E.flood(null); HS(E, Y, true); Y.pose(ps(idle(t), talk(t), PH, { tilt: 5 })); faceCam(cam, p, hd(Y), 0, { dist: 6.2, lens: 36, side: 1.2, look: -0.15 }); }
      else { E.sea(SQ, t); HS(E, A, true); A.pose(ps(idle(t), PH, { tilt: -4 })); face(A, t, [[0, 'stunned'], [d * 0.78, 'softsmile']]); faceCam(cam, p, hd(A), 0, { dist: 6.2, lens: 36, side: -1.2, look: -0.15 }); } }; },
  // 43 — Ten seconds. I had a whole list.
  //   Blocking: he whips out a paper list with his right hand; it unrolls … and unrolls … down into the soup. Big eager grin, handset clamped to his ear.
  //   Camera: medium, tilting down with the unrolling list then back up (lens 28).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden' }); const A = gil(S, 'eager', [CX, 0, CZ], 0); const ls = list50(S, 5.4);
    return (t, d) => { E.update(t, cam); E.sea(SQ, t); HS(E, A, true); const k = hn([[0.25, 0.06], [0.95, 1]], t); ls.scale.y = k; ls.visible = t > 0.2; A.pose(ps(idle(t), PH, hit([[0, { rFwd: 10 }], [0.25, { rFwd: 74, rUp: 6 }]], t), { nod: 10 * sm(t, 0.3, 0.9) - 8 * sm(t, d * 0.7, d) })); face(A, t, [[0, 'eager'], [d * 0.6, 'cheese']]); const hp = new THREE.Vector3(); A.armR.localToWorld(hp.set(0, -1.6, 0.1)); ls.position.set(hp.x, hp.y, hp.z + 0.2);
      C(cam, t / d, [-3.4, 4.6, 12], [-3, 4.2, 10.6], [-0.9, 4.4, 0.6], [-1.1, 3.4, 0.8], 28); }; },
  // 44 — Marge handed me a cup. "You earned it."
  //   Blocking: (a) Marge wades up beside the booth, dips a cup into the lake of soup and lifts it, steaming, pleased with herself. (b) two-shot: she holds it out;
  //   he takes it with his free hand without looking, list drifting away on the soup. Camera: (a) 3/4 medium on Marge (lens 30); (b) two-shot (lens 22).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden' }); const A = gil(S, 'cheese', [CX, 0, CZ], 0); const Mg = marge(S, 'happy', [-5.8, 0, 2.2], 40); const cp = cup50(S); const st = steamFx(S, 4); const ls = list50(S, 3);
    return (t, d) => { E.update(t, cam); E.sea(SQ, t); HS(E, A, true); const [i, p] = seg(t, d, [0.48]); const u = t - d * 0.48; const give = i === 1 ? sm(u, 0.35, 0.75) : 0; ls.visible = i === 1; ls.position.set(2.4 + t * 0.3, SQ + 0.06, 3.2); ls.rotation.set(-Math.PI / 2, 0, 0.5 + t * 0.1);
      const taken = i === 1 && u > 0.85; if (taken) { if (cp.parent !== A.armR) hold50(A, 'R', cp, [0, -1.6, 0.35], [Math.PI / 2, 0, 0]); } else if (cp.parent !== Mg.armL) hold50(Mg, 'L', cp, [0, -1.6, 0.35], [Math.PI / 2, 0, 0]);
      Mg.pose(ps(idle(t), i === 0 ? hit([[0, { lFwd: 30, lean: 16, nod: 4 }], [d * 0.14, { lFwd: 24, lean: 20, nod: 6 }], [d * 0.3, { lFwd: 84, lUp: -6, lean: 0, nod: 0 }]], t) : { lFwd: taken ? 30 : 84 + 10 * give, lUp: -6, lean: 6 * give }, i === 1 ? talk(t, 0.8) : {})); face(Mg, t, [[0, 'happy'], [d * 0.4, 'cheerful']]);
      A.pose(ps(idle(t), PH, { rFwd: taken ? 70 : 40 + 40 * give, rUp: taken ? 4 : 30 * give, turn: 8 })); face(A, t, [[0, 'cheese'], [d * 0.9, 'happy']]); const c = new THREE.Vector3(); cp.getWorldPosition(c); st(t, [c.x, c.y + 0.5, c.z], t > d * 0.3 ? 1 : 0, { rise: 1.3, size: 0.45 });
      if (i === 0) faceCam(cam, p, hd(Mg, -0.6), 40, { dist: 7.4, lens: 30, side: 0.6, look: -0.5 }); else C(cam, p, [-3.8, 4.6, 16.6], [-3.8, 4.6, 15.4], [-3.5, 4.2, 1.2], [-3.5, 4.2, 1.2], 22); }; },
  // 45 — The soup was over. I finally took a sip.
  //   Blocking: close on Gil. He looks at the cup, shrugs with a little smile — why not — and sips (0.62). Steam curls past his mustache.
  //   Camera: close-up, slow push (lens 38).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden' }); const A = gil(S, 'chill', [CX, 0, CZ], 0); const cp = cup50(S); hold50(A, 'R', cp, [0, -1.6, 0.35], [Math.PI / 2, 0, 0]); const st = steamFx(S, 4);
    return (t, d) => { E.update(t, cam); E.sea(SQ, t); HS(E, A, true); const t0 = d * 0.58; A.pose(ps(idle(t), PH, hit([[0, { rFwd: 74, rUp: 4, turn: -14, nod: 10 }], [d * 0.3, { rFwd: 78, rUp: 14, turn: -6, nod: 4, tilt: 6 }], [t0, { rFwd: 80, rUp: 6, turn: 0, nod: 0 }], [t0 + 0.3, { rFwd: 118, rUp: -16, nod: -6 }]], t)));
      face(A, t, [[0, 'chill'], [d * 0.3, 'happy'], [t0 + 0.2, 'softsmile']]); const c = new THREE.Vector3(); cp.getWorldPosition(c); st(t, [c.x, c.y + 0.5, c.z], 1, { rise: 1.4, size: 0.5 }); faceCam(cam, t / d, hd(A), 0, { dist: 6.2, lens: 38, side: -0.5, look: -0.3, push: 0.8 }); }; },
  // 46 — It was boiling.
  //   Blocking: extreme close-up. A beat of nothing … then his eyes bug, his face flushes red, steam jets out of both ears, he shakes.
  //   Camera: tight (lens 42), micro-shake growing.
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden' }); const A = gil(S, 'softsmile', [CX, 0, CZ], 0); const cp = cup50(S); hold50(A, 'R', cp, [0, -1.6, 0.35], [Math.PI / 2, 0, 0]); const s1 = steamFx(S, 4), s2 = steamFx(S, 4); const col0 = A.headMesh.material.color ? A.headMesh.material.color.clone() : null;
    return (t, d) => { E.update(t, cam); E.sea(SQ, t); HS(E, A, true); const t0 = d * 0.22; const k = sm(t, t0, t0 + 0.5); A.pose(ps(idle(t), PH, { rFwd: 118 - 30 * k, rUp: -16 + 20 * k, bob: Math.sin(t * 50) * 0.04 * k, tilt: Math.sin(t * 38) * 2.5 * k })); face(A, t, [[0, 'softsmile'], [t0, 'stunned'], [d * 0.62, 'terror']]);
      if (col0) A.headMesh.material.color.copy(col0).lerp(new THREE.Color(0xff8272), 0.32 * k); const h = hw(A); s1(t, [h[0] - 0.75, h[1], h[2]], k, { rise: 2.2, size: 0.6, sp: 1.6, dir: [-1, 0.5, 0] }); s2(t, [h[0] + 0.75, h[1], h[2]], k, { rise: 2.2, size: 0.6, sp: 1.6, dir: [1, 0.5, 0] });
      faceCam(cam, t / d, hd(A), 0, { dist: 5.8, lens: 42, side: 0.3, look: -0.1, push: 0.5 }); rumble(cam, t, 0.5 * k); }; },
  // 47 — "Don't eat the soup!"
  //   Blocking: he screams it into the handset held in front of his mouth, cup flying out of his other hand in a spray of soup. Camera: medium, hard shake (lens 30).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden' }); const A = gil(S, 'yell', [CX, 0, CZ], 0); const cp = cup50(S); const sp = drops(S, 12, SOUP, 0.14);
    return (t, d) => { E.update(t, cam); E.sea(SQ, t); HS(E, A, 'hand'); A.pose(ps(idle(t), talk(t, 1.4), { lFwd: 104, lUp: -30, rUp: 130, rFwd: 30, lean: 12, bob: Math.sin(t * 40) * 0.05 })); cp.position.set(-3.6 - t * 5, 7 + t * 6 - 9 * t * t, 1 + t * 2); cp.rotation.set(t * 14, 0, t * 9); sp(t, [-3.4, 7, 1], 0, { speed: 5, g: 10, life: 0.8 });
      C(cam, t / d, [1.6, 4.6, 10.4], [1.4, 4.6, 9.6], [-0.4, 4.9, 0.4], [-0.4, 4.9, 0.4], 30); shake(cam, t, 0, 1.4, 0.6); }; },
  // 48 — Click.
  //   Blocking: two-shot. Gil frozen, holding the dead handset out in front of him, blank. Marge beside the booth, hand over her mouth. The cup plops into the soup behind.
  //   Camera: two-shot, slow pull-back (lens 22).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden' }); S.userData.creep = -1; const A = gil(S, 'blank', [CX, 0, CZ], 0); const Mg = marge(S, 'gasp', [-5.8, 0, 2.2], 40); const sp = drops(S, 8, SOUP, 0.12);
    return (t, d) => { E.update(t, cam); E.sea(SQ, t); HS(E, A, 'hand'); A.pose(ps(idle(t, 0.4), { lFwd: 80, lUp: 8, nod: 12, turn: 14 })); Mg.pose(ps(idle(t), { lFwd: 126, lUp: -12 }, look(lookAt(Mg, hd(A)), 0.5))); sp(t, [-9, SQ, 6], 0.25, { speed: 2.6, g: 10, life: 0.6 });
      C(cam, t / d, [-3.8, 4.6, 15.2], [-3.8, 4.7, 16.8], [-3.5, 4.2, 1.2], [-3.5, 4.2, 1.2], 22); }; },
  // 49 — Twenty years. No soup. My own fault.
  //   Blocking: Gil sags against the booth, head down, arms limp; the handset swings on its cord beside him like a pendulum. exhausted → flat stare at the camera.
  //   Camera: medium, slow push (lens 30).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden' }); const A = gil(S, 'exhausted', [CX - 0.5, 0, CZ], 0); const cord = mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.5, 6), M(0x16161a)); E.booth.add(cord);
    return (t, d) => { E.update(t, cam); E.sea(SQ, t); HS(E, A, false); const a = Math.sin(t * 3.6) * 0.5 * Math.exp(-t * 0.25); E.handset.position.set(1.55 + Math.sin(a) * 1.7, 4.3 - Math.cos(a) * 1.7 + 0.2, -0.9); E.handset.rotation.set(0, 0, a); cord.position.set(1.55 + Math.sin(a) * 0.75, 4.4 - Math.cos(a) * 0.75 + 0.2, -0.95); cord.rotation.z = a;
      A.pose(ps(idle(t, 0.5), POSES.slump, hit([[d * 0.6, { nod: 0, tilt: 0 }], [d * 0.8, { nod: -24, tilt: 26 }]], t))); face(A, t, [[0, 'exhausted'], [d * 0.7, 'flat']]); C(cam, t / d, [-2.8, 4.3, 11.5], [-2.4, 4.2, 10], [0, 4.1, 0], [0, 4.1, 0], 30); }; },
  // 50 — Marge laughed so hard, she sat down in it.
  //   Blocking: Marge doubles over laughing, slaps her knee, and at 0.55 her legs go — she sits down in the soup up to her apron with a splash, still laughing.
  //   Gil in the booth watches, unimpressed … then the corner of his mouth goes. Camera: two-shot, tilting down with her (lens 22).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden' }); const A = gil(S, 'unimpressed', [CX, 0, CZ], 0); const Mg = marge(S, 'haha', [-6.2, 0, 2.6], 44); const sp = drops(S, 14, SOUP, 0.2);
    return (t, d) => { E.update(t, cam); E.sea(SQ, t); HS(E, A, false); const t0 = d * 0.5; const k = sm(t, t0, t0 + 0.28); place(Mg, -6.2, -1.9 * k, 2.6 + 0.6 * k); const sh = Math.abs(Math.sin(t * 13));
      Mg.pose(ps({ lean: 26 * (1 - k) + sh * 5, bob: sh * 0.1, nod: -10 * sh, rFwd: 40 - 20 * k, lFwd: 30, rUp: 14, lUp: 14, rLeg: 88 * k, lLeg: 84 * k, tilt: Math.sin(t * 6) * 5 })); sp(t, [-6.2, SQ, 3.4], t0 + 0.16, { speed: 5, g: 13, life: 0.8 });
      A.pose(ps(idle(t), { rUp: 24, lUp: 24, rFwd: -6, lFwd: -6 }, look(lookAt(A, hd(Mg)), 0.9))); face(A, t, [[0, 'unimpressed'], [d * 0.8, 'softsmile']]);
      C(cam, t / d, [-4.6, 4.6, 16.4], [-4.7, 4, 15.2], [-4.3, 4.1, 1.4], [-4.4, 3.5, 1.4], 22); }; },
  // 51 — I married her anyway.
  //   Blocking: a dry, sunny square, bunting. Gil in a black jacket and red bow tie, Marge in white with a ladle for a bouquet, side by side in front of the booth,
  //   beaming; six guests throw croutons like confetti. Gil lifts a bowl of soup in a toast. Camera: front medium-wide, push-in (lens 23).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'day' }); const A = gil(S, 'beam', [-2.2, 0, 6], 6, GIL_WED), Mg = marge(S, 'beam', [2.2, 0, 6], -6, MARGE_WED); const bw = bowl50(S); hold50(A, 'R', bw, [0, -1.75, 0.3], [Math.PI / 2, 0, 0]); hold50(Mg, 'L', spoon50(0xe8c050), [0, -1.5, 0.3], [Math.PI / 2, 0, 0]).scale.setScalar(1.8);
    const gs = [[-8.5, 9, 40], [8.5, 9, -40], [-11, 4, 60], [11, 4, -60], [-7, -3, 30], [7.4, -2.6, -30]].map(([x, z, ry], i) => townie(S, i + 2, [x, 0, z], ry, 'cheerful')); const R = (i) => ((Math.sin(i * 127.1) * 43758.5) % 1 + 1) % 1; const cf = Array.from({ length: 40 }, (_, i) => { const m = mesh(new THREE.BoxGeometry(0.28, 0.22, 0.28), M(i % 4 ? 0xe0b060 : 0xf6f2ea)); S.add(m); return m; });
    return (t, d) => { E.update(t, cam); A.pose(ps(idle(t), hit([[0.1, { rFwd: 70 }], [0.5, { rFwd: 96, rUp: 30, bob: 0.1 }]], t))); Mg.pose(ps(idle(t + 1), { lFwd: 70, lUp: -8, tilt: -6 }));
      gs.forEach((g, i) => g.pose(ps(idle(t + i), { rUp: 130 + Math.sin(t * 7 + i) * 20, lUp: 120 - Math.sin(t * 7 + i) * 20, bob: Math.abs(Math.sin(t * 7 + i)) * 0.2 })));
      cf.forEach((m, i) => { const u = (t * 0.5 + R(i)) % 1; m.position.set((R(i + 50) - 0.5) * 14, 11 - u * 11, 4 + (R(i + 99) - 0.5) * 7); m.rotation.set(u * 9 + i, u * 6, 0); }); C(cam, t / d, [0.6, 3.4, 20.5], [0.3, 3.9, 18], [0, 4.7, 5], [0, 4.7, 5], 23); }; },
  // 52 — Yesterday, the phone rang for our son.
  //   Blocking: golden hour. Nine-year-old Sam stands in the booth holding the handset with his left hand, bouncing; Gil (left) chews his nails, Marge (right) clasps her hands.
  //   Ring marks fade as he picks up. Camera: wide front, slow push (lens 20).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden' }); const K = mk(S, SAM, 'sam', 'eager', [CX, 0, CZ], 0, 0.72); const A = gil(S, 'nervous', [-5.2, 0, 4.4], 34), Mg = marge(S, 'happy', [5.0, 0, 4.4], -34);
    return (t, d) => { E.update(t, cam); E.key(-5, 5.6, 11, 1.1, 0); E.key(5, 5.6, 11, 1.1, 1); const t0 = 0.45; const got = t > t0; E.ring(t, got ? 0 : 1); HS(E, K, got); K.pose(ps(idle(t), got ? PH : { lFwd: 100, lUp: 30, turn: 24 }, { bob: Math.abs(Math.sin(t * 8)) * 0.12 })); face(K, t, [[0, 'eager']]);
      A.pose(ps(idle(t), { rFwd: 124, rUp: -10, lFwd: 30, lUp: -16 }, look(lookAt(A, hd(K)), 0.9))); Mg.pose(ps(idle(t + 1), { rFwd: 88, lFwd: 88, rUp: -24, lUp: -24 }, look(lookAt(Mg, hd(K)), 0.9))); face(A, t, [[0, 'nervous']]);
      C(cam, t / d, [0.7, 3.3, 25.5], [0.4, 3.5, 22.8], [0, 4.2, 1.5], [0, 4.1, 1.5], 20); }; },
  // 53 — His call just said, "Duck."
  //   Blocking: close on Sam: eager … confused; he lowers the handset, looks at it, then up at his parents left and right.
  //   Camera: close-up at his height, slow push (lens 36).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden' }); const K = mk(S, SAM, 'sam', 'eager', [CX, 0, CZ], 0, 0.72);
    return (t, d) => { E.update(t, cam); const t0 = d * 0.42; HS(E, K, t > t0 + 0.05 ? 'hand' : true); K.pose(ps(idle(t), hit([[0, PH], [t0, PH], [t0 + 0.3, { lFwd: 78, lUp: 10, nod: 10, turn: 16 }], [d * 0.8, { lFwd: 70, lUp: 10, nod: -14, turn: -40 }], [d * 0.95, { lFwd: 70, lUp: 10, nod: -14, turn: 40 }]], t))); face(K, t, [[0, 'eager'], [t0, 'confused']]);
      faceCam(cam, t / d, hd(K), 0, { dist: 5.6, lens: 36, side: -0.9, look: -0.15, push: 0.7 }); }; },
  // 54 — We're still ducking.
  //   Blocking: all three crouched low in the square in hard hats — Sam's far too big — eyes darting around; at 0.45 a huge shadow slides over them and the light
  //   drops: three faces tilt up, bug-eyed. End on the faces. Camera: low front, slow push (lens 22).
  (S, cam) => { const E = TOWNW(S, cam, { time: 'golden' }); const K = mk(S, SAM_HELM, 'sam', 'nervous', [0, 0, 10.2], 0, 0.72); const A = gil(S, 'nervous', [-2.7, 0, 6.6], 8, GIL_HELM), Mg = marge(S, 'worried', [2.7, 0, 6.6], -8, MARGE_HELM);
    const sh = new THREE.Mesh(new THREE.CircleGeometry(15, 40), new THREE.MeshBasicMaterial({ color: 0x1a1020, transparent: true, opacity: 0.5, depthWrite: false })); sh.rotation.x = -Math.PI / 2; sh.scale.set(1.5, 1, 1); S.add(sh); const s0 = E.sun.intensity;
    return (t, d) => { E.update(t, cam); const t0 = d * 0.42; const k = sm(t, t0 - 0.15, t0 + 0.2); sh.position.set(lerp(-46, 2, sm(t, 0, t0 + 0.25)), 0.06, 8); E.sun.intensity = s0 * (1 - 0.62 * k); const dart = Math.sin(t * 7) * 30 * (1 - k);
      [K, A, Mg].forEach((c, i) => { c.pose(ps(idle(t + i), CROUCH, { rFwd: 150, lFwd: 150, rUp: 8, lUp: 8, turn: dart * (i === 1 ? -1 : 1), nod: -24 * k, bob: Math.sin(t * 20 + i) * 0.03 })); });
      face(K, t, [[0, 'nervous'], [t0 + 0.12, 'gasp']]); face(A, t, [[0, 'nervous'], [t0 + 0.05, 'terror']]); face(Mg, t, [[0, 'worried'], [t0 + 0.2, 'gasp']]);
      C(cam, t / d, [0.4, 1.7, 23], [0.2, 2, 20.6], [0, 3, 8], [0, 3.3, 8], 22); }; },
];
