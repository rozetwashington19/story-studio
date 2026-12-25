// Episode 071 — My Goldfish Kept Me as a Pet — lines 2–16: the rule, two proofs, Theo the bad owner, midnight, the bowl, the eye.
import * as THREE from 'three';
import { idle, walk, run, D, hit, talk, lookAt, anticipate, dog71, cat71, hamster71, wheel71, leash71 } from '../../engine/kit.js';
import { MAPLE, BED, ROOM, C, mk, theo, kevin, swim, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hw, hn, sml, shake, look, face, hand, hold, supine, SITG, WAVE, HOBBS, LIN, WALKED, WHEELKID, M71, B71, F71, TS } from './common.js';
import { std } from '../../engine/kit.js';

const stickOf = (S) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 2.4, 6), std({ color: 0x8a5a30 })); m.castShadow = true; S.add(m); return m; };
// the bowl on Theo's dresser: world centre of the water
export const BW = [B71.bowl[0], B71.bowl[1] + B71.bowlR * 0.39 + B71.bowlR * 0.55, B71.bowl[2]];
// little Kevin in his bowl: x/z offsets inside the bowl, ry in degrees
export const CAM9 = [[0.5, 3.9, -3.5], [0.9, 3.85, -3.7], [6.95, 3.65, -5.95], [6.95, 3.65, -5.95]];
export const TH9 = [[7.6, 0, -4.6], 225];
export const lil = (E, t, { x = 0, z = 0, y = 0, ry = 0, k = 1, ...o } = {}) => { E.fish.position.set(x + Math.sin(t * 0.8) * 0.06 * k, B71.bowlR * 0.55 + y + Math.sin(t * 1.5) * 0.05 * k, z); E.fish.rotation.y = ry * D; E.fish.userData.anim(t, o); };

export const SHOTS_A = [
  // 2 — In this world, one night a year, your pet owns you.
  //   Blocking: Maple Court at night under the SWAP NIGHT banner. A big dog trots along the pavement with a leash in its mouth; on the other end, walking ahead of it, a grinning man. Motion from frame 0.
  //   Camera: low on the road, tracking with them, the banner + the moon above (lens 24). Sky ≥ 40 %.
  (S, cam) => { const E = MAPLE(S, cam, [-6, 10]); const man = mk(S, WALKED, 'walked', 'cheerful', [0, 0.24, 9.6], 90); const dog = dog71(); dog.scale.setScalar(1.35); dog.rotation.y = 90 * D; S.add(dog); const L = leash71(S, 0xe8342a); E.key(-4, 5, 16, 2.2, 0, 0xffe2c0, 34);
    return (t, d) => { E.update(t); const x = -11 + t * 3.3; place(man, x, 0.24, 9.6, 90); man.pose(ps(walk(t, 1.05, 30), { nod: -6 }, look(lookAt(man, [x + 4, 6, 20]), 0.4))); face(man, t, [[0, 'cheerful'], [d * 0.6, 'beam']]);
      dog.position.set(x - 6.2, 0.24, 9.6); dog.userData.anim(t, { walk: 1, wag: 1 }); const n = hw(man, -0.95); L.set(dog.userData.mouth(), [n[0] - 0.5, n[1], n[2]], 0.5, 0.07);
      C(cam, t / d, [x + 3.5, 1.3, 23], [x + 5.2, 1.6, 21.5], [x - 2.4, 5.6, 9.6], [x - 2.2, 5.4, 9.6], 24); }; },
  // 3 — Midnight to sunrise. We call it Swap Night.
  //   Blocking: (a) the clock post strikes twelve against the moonlit sky; (b) a front lawn: a girl runs flat out inside a giant hamster wheel while her hamster watches from a stool.
  //   Camera: (a) low angle up the clock post (lens 30); (b) over the picket fence, slow push (lens 26).
  (S, cam) => { const E = MAPLE(S, cam, [30, 2]); const [wx, , wz] = M71.wheel; const W = wheel71(4.2); W.position.set(wx, 0, wz); W.rotation.y = 28 * D; S.add(W); const kid = mk(S, WHEELKID, 'wheelkid', 'determined', [wx, W.userData.floor, wz], 28, 0.74); const st = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.2, 2.2, 14), std({ color: 0xc85a4a })); st.position.set(wx - 7.6, 1.1, wz + 3.4); st.castShadow = true; S.add(st); const ham = hamster71(); ham.scale.setScalar(1.25); ham.position.set(wx - 7.6, 2.2, wz + 3.4); ham.rotation.y = 70 * D; S.add(ham); E.key(wx + 3, 6, wz + 9, 2.4, 0, 0xffe2c0, 34);
    return (t, d) => { E.update(t); const cut = d * 0.42; E.clock(t < cut ? 11.9 + 0.1 * ramp(t, 0.1, cut * 0.75) : 0); W.userData.spin(-t * 3.4); kid.pose(ps(run(t, 1.5, 48), { lean: 8 })); face(kid, t, [[0, 'determined'], [cut + 0.9, 'frazzled']]); ham.userData.anim(t);
      if (t < cut) C(cam, t / cut, [M71.clock[0] + 3.4, 2.0, M71.clock[2] + 10], [M71.clock[0] + 2.6, 2.4, M71.clock[2] + 8.6], [M71.clock[0], 13.4, M71.clock[2]], [M71.clock[0], 14.2, M71.clock[2]], 30);
      else C(cam, (t - cut) / (d - cut), [wx + 7.5, 4.4, wz + 17], [wx + 5.5, 4.6, wz + 14.5], [wx - 1.6, 4.6, wz], [wx - 1.6, 4.8, wz], 26); }; },
  // 4 — Mr. Hobbs fetches the stick. His dog throws it.
  //   Blocking: the park corner. The dog sits (right), flicks its head (0.45 s) and the stick sails off left; Mr. Hobbs (crouched, eager) spins and sprints after it. (b) Hobbs trots back with the stick held high, beaming.
  //   Camera: (a) two-shot from the pavement, pan left with the stick (lens 28); (b) in front of Hobbs, tracking back (lens 34).
  (S, cam) => { const E = MAPLE(S, cam, [-44, 2]); const H = mk(S, HOBBS, 'hobbs', 'eager', [-42.5, 0, 2.2], 90); const dog = dog71(); dog.scale.setScalar(1.35); dog.position.set(-36.4, 0, 2.2); dog.rotation.y = -90 * D; S.add(dog); const st = stickOf(S); E.key(-42, 6, 12, 2.6, 0, 0xffe2c0, 36);
    return (t, d) => { E.update(t); const cut = d * 0.56, T0 = 0.45; const fl = hn([[0, 0.5], [T0 - 0.12, 0.75], [T0 + 0.08, -0.7], [T0 + 0.5, 0]], t); dog.userData.anim(t, { sit: 1, wag: 1, nod: fl });
      if (t < cut) { const u = ramp(t, T0, T0 + 1.25); if (t < T0) { const m = dog.userData.mouth(); st.position.set(m.x, m.y, m.z); st.rotation.set(Math.PI / 2, 0, 0); } else { st.position.set(lerp(-38, -62, u), 3.0 + Math.sin(u * Math.PI) * 6.5, 2.2); st.rotation.set(Math.PI / 2, 0, t * 14); }
        const go = ramp(t, T0 + 0.22, cut + 0.3), x = lerp(-42.5, -56, go * go); place(H, x, 0, 2.2, t < T0 + 0.22 ? 90 : -90); H.pose(t < T0 + 0.22 ? ps(idle(t, 1, 1), { lean: 16, rFwd: 40, lFwd: 40, bob: -0.25 + Math.abs(Math.sin(t * 12)) * 0.12 }, look(lookAt(H, [-36.4, 3.6, 2.2]), 0.6)) : ps(run(t, 1.6, 48), { lean: 12 })); face(H, t, [[0, 'eager'], [T0 + 0.2, 'gleeful']]);
        C(cam, t / cut, [-39.5, 2.3, 15.5], [-43.5, 2.6, 15], [-39.6, 3.4, 2.2], [-45, 4.4, 2.2], 28); }
      else { const u = (t - cut) / (d - cut), x = lerp(-56, -49, u); place(H, x, 0, 2.2, 90); H.pose(ps(walk(t, 1.5, 36), { rUp: 150, rFwd: 10, lean: 4 })); face(H, t, [[0, 'beam']]); hold(st, H, 'R', 0.2); st.rotation.set(0, 0, Math.PI / 2 + Math.sin(t * 9) * 0.2);
        C(cam, u, [x + 8.5, 4.4, 4.6], [x + 9.5, 4.5, 4.4], [x, 5.3, 2.2], [x + 1, 5.4, 2.2], 34); } }; },
  // 5 — Mrs. Lin meows at the door. Her cat lets her in. Then out. Then in.
  //   Blocking: Mrs. Lin's porch. (a) she stands at her own front door with her hands up like paws, meowing; (b) the door swings in: the cat on the mat, one paw out, deeply bored; (c) from the lawn: in she goes — door shuts — out she comes — and in again.
  //   Camera: (a) 3/4 on her face from beside the door (lens 30); (b) low on the cat (lens 40); (c) wide from the path, slow push (lens 26).
  (S, cam) => { const E = MAPLE(S, cam, [0, -2]); const Lz = -3.7; const Ln = mk(S, LIN, 'lin', 'puppyeyes', [-1.3, 0.6, Lz], 180); const cat = cat71(); cat.scale.setScalar(1.3); cat.position.set(1.5, 0.6, -6.9); S.add(cat); E.key(3.5, 5.4, -6.4, 1.6, 0, 0xffe2c0, 16);
    return (t, d) => { E.update(t); const c1 = d * 0.34, c2 = d * 0.52;
      if (t < c1) { E.door(0); cat.visible = false; Ln.pose(ps(idle(t, 1, 2), talk(t, 1.2), { rFwd: 96 + Math.sin(t * 7) * 8, lFwd: 96 - Math.sin(t * 7) * 8, rUp: -6, lUp: -6, nod: -8, tilt: Math.sin(t * 3.5) * 8 })); face(Ln, t, [[0, 'puppyeyes'], [c1 * 0.55, 'weepy']]); C(cam, t / c1, [0.9, 5.3, -7.5], [0.6, 5.4, -7.4], [-1.25, 5.3, Lz], [-1.25, 5.4, Lz], 30); }
      else if (t < c2) { const u = (t - c1) / (c2 - c1); cat.visible = true; E.door(sm(u, 0, 0.5)); cat.userData.anim(t, { paw: sm(u, 0, 0.4), bored: 1 }); Ln.root.visible = false; C(cam, u, [3.4, 1.9, -3.0], [3.0, 2.0, -3.6], [1.5, 2.7, -6.9], [1.5, 2.8, -6.9], 40); }
      else { const u = (t - c2) / (d - c2); Ln.root.visible = true; cat.visible = true; const zk = sml([[0, 0], [0.2, 1], [0.42, 1], [0.6, 0], [0.74, 0], [0.92, 1], [1, 1]], u), dk = sml([[0, 1], [0.22, 1], [0.3, 0], [0.4, 0], [0.47, 1], [0.92, 1], [1, 0.1]], u); const z = lerp(Lz, -7.6, zk); const out = u > 0.42 && u < 0.74; place(Ln, -0.2, 0.6, z, out ? 0 : 180); Ln.root.visible = !(zk > 0.97 && dk < 0.5); E.door(dk); cat.userData.anim(t, { paw: dk, turn: -0.5, bored: 1 });
        const mv = Math.abs(zk - 0.5) < 0.49 && (u < 0.2 || (u > 0.42 && u < 0.6) || (u > 0.74 && u < 0.92)); Ln.pose(mv ? ps(walk(t, 1.6, 30)) : ps(idle(t, 1, 2), out ? { rUp: 30, lUp: 30, nod: 6 } : {})); face(Ln, t, [[0, 'cheerful'], [c2 + (d - c2) * 0.45, 'flat'], [c2 + (d - c2) * 0.75, 'cheerful']]);
        C(cam, u, [6.5, 3.0, 9.5], [5.4, 3.2, 7.2], [0.3, 4.2, -6], [0.3, 4.3, -6], 26); } }; },
  // 6 — Be a good owner, and it's a fun night.
  //   Blocking: the park. Mr. Hobbs sits on the grass with the stick across his knees; the dog trots up and drops a biscuit into his hands, tail going; Hobbs lights up.
  //   Camera: 3/4 two-shot, push in on Hobbs's face (lens 32).
  (S, cam) => { const E = MAPLE(S, cam, [-44, 2]); const H = mk(S, HOBBS, 'hobbs', 'happy', [-44, -1.45, 2.4], 18); const dog = dog71(); dog.scale.setScalar(1.35); dog.rotation.y = -136 * D; S.add(dog); const bone = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.7, 4, 8), std({ color: 0xf4e8c8 })); bone.rotation.z = Math.PI / 2; S.add(bone); const st = stickOf(S); st.position.set(-43.2, 0.16, 5.2); st.rotation.set(0, 0.6, Math.PI / 2); E.key(-40, 5, 10, 2.6, 0, 0xffe2c0, 30);
    return (t, d) => { E.update(t); const u = sm(t, 0, d * 0.45); dog.position.set(lerp(-34.5, -40.2, u), 0, lerp(11, 6.2, u)); const T0 = d * 0.52; const nd = hn([[0, 0], [T0 - 0.1, 0], [T0 + 0.12, 0.6], [T0 + 0.6, 0.1]], t); dog.userData.anim(t, { walk: u < 1 ? 1 : 0, wag: 1, nod: nd });
      const hp = hand(H, 'R'), hl = hand(H, 'L'); const mth = dog.userData.mouth(); const f = ramp(t, T0, T0 + 0.28); bone.position.set(lerp(mth.x, (hp[0] + hl[0]) / 2, f), lerp(mth.y, (hp[1] + hl[1]) / 2 + 0.25, f * f), lerp(mth.z, (hp[2] + hl[2]) / 2, f));
      H.pose(ps(idle(t, 1, 1), SITG, hit([[0, { rFwd: 20, lFwd: 20 }], [T0 - 0.2, { rFwd: 62, lFwd: 62, rUp: -10, lUp: -10 }], [T0 + 0.5, { rFwd: 70, lFwd: 70, rUp: -12, lUp: -12, bob: 0.06 }]], t), look(lookAt(H, [dog.position.x, 3.4, dog.position.z]), 0.7))); face(H, t, [[0, 'happy'], [T0 + 0.25, 'gleeful']]);
      C(cam, t / d, [-47.5, 3.4, 14.5], [-47, 3.3, 12.5], [-42.6, 2.9, 3.4], [-43.0, 3.0, 3.2], 32); }; },
  // 7 — I'm Theo. I'm ten. I have a goldfish named Kevin.
  //   Blocking: Theo's attic bedroom, golden afternoon. Theo waves at us, then jerks a thumb over his shoulder at the bowl on the dresser. (b) the bowl: murky green water, and little Kevin swimming up to the glass, hopeful.
  //   Camera: (a) medium push-in, the bowl soft behind him (lens 30); (b) close on the bowl (lens 46).
  (S, cam) => { const E = BED(S, cam, { time: 'day', green: 0.75 }); const T = theo(S, 'cheerful', [2.4, 0, -2.6], 0, true); E.key(1, 4.6, 3, 1.6);
    return (t, d) => { E.update(t); const cut = d * 0.62; T.pose(ps(idle(t, 1, 1), hit([[0, WAVE(t)], [cut * 0.55, WAVE(t)], [cut * 0.75, { lUp: 60, lFwd: -30, turn: 24 }], [d, { lUp: 54, lFwd: -30, turn: 20 }]], t))); face(T, t, [[0, 'cheerful'], [cut * 0.6, 'happy']]);
      lil(E, t, { x: -0.2 + 0.3 * sm(t, cut, d), z: 0.55 * sm(t, cut - 0.3, d), ry: -20, wag: 1.4, look: [-0.3, 0.1] });
      if (t < cut) C(cam, t / cut, [0.6, 3.7, 4.6], [1.0, 3.7, 3.4], [2.6, 3.5, -2.6], [2.7, 3.55, -2.6], 30); else C(cam, (t - cut) / (d - cut), [3.6, 3.9, -2.2], [4.0, 3.8, -2.9], [BW[0], BW[1] - 0.1, BW[2]], [BW[0], BW[1], BW[2]], 46); }; },
  // 8 — I forget to feed him. A lot.
  //   Blocking: from behind the bowl: Kevin (foreground) stares at the FISH FOOD can, then across the room at Theo, who sits on the rug glued to a game, back half turned.
  //   Camera: over the bowl from the dresser corner, slow drift; focus on Kevin (lens 30).
  (S, cam) => { const E = BED(S, cam, { time: 'day', green: 0.75 }); const T = theo(S, 'happy', [-1.6, -1.45 * TS, 0.4], -40, true); const gm = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.7, 0.12), std({ color: 0x2a2a34, emissive: 0x5ad0ff, emissiveIntensity: 0.7 })); S.add(gm); E.can.position.set(B71.bowl[0] - 2.3, B71.bowl[1], B71.bowl[2] + 1.2);
    return (t, d) => { E.update(t); T.pose(ps(idle(t, 1, 3), SITG, { rFwd: 62, lFwd: 62, rUp: -14, lUp: -14, nod: 22, tilt: Math.sin(t * 5) * 3 })); const a = hand(T, 'R'), b = hand(T, 'L'); gm.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.15, (a[2] + b[2]) / 2); gm.rotation.set(-0.6, -40 * D, 0); face(T, t, [[0, 'happy'], [d * 0.5, 'gleeful']]);
      const k = sm(t, d * 0.45, d * 0.7); lil(E, t, { x: -0.3, z: 0.2, ry: lerp(-150, -60, k), wag: 0.5, look: [0, -0.2] });
      C(cam, t / d, [9.5, 6.5, -8.5], [9.4, 6.3, -8.3], [3.6, 3.2, -5.2], [3.3, 3.1, -5.0], 30); }; },
  // 9 — I tap on his bowl. Also a lot.
  //   Blocking: Theo right at the dresser, jabbing a finger at the glass (taps at 0.25, 0.6, 0.95, 1.3 s); in the bowl Kevin jolts back with every tap.
  //   Camera: 3/4 from beside the wall, Theo's grin over the bowl (lens 34).
  (S, cam) => { const E = BED(S, cam, { time: 'day', green: 0.75 }); const T = theo(S, 'cheerful', TH9[0], TH9[1], true); E.key(2.5, 4.5, -3.5, 1.3, 0, 0xfff0d8, 14);
    return (t, d) => { E.update(t); const tp = Math.max(...[0.25, 0.6, 0.95, 1.3, 1.65].map(t0 => { const u = (t - t0) / 0.16; return u > 0 && u < 1 ? Math.sin(u * Math.PI) : 0; })); T.pose(ps(idle(t, 1, 1), { rFwd: 78 + tp * 14, lean: 10, nod: 6, bob: -0.05 })); face(T, t, [[0, 'cheerful'], [0.9, 'gleeful']]);
      lil(E, t, { x: 0.35 - tp * 0.3, z: 0.35 - tp * 0.3, ry: 45, wag: 0.3 + tp * 2, blink: tp > 0.3 ? 1 : 0, y: tp * 0.1, k: 0.4 }); E.bowl.rotation.z = tp * 0.02;
      C(cam, t / d, ...CAM9, 26); }; },
  // 10 — And his water is sort of... green.
  //   Blocking: the bowl fills the frame: pea-green murk, a toppled toy castle, and Kevin dead centre, staring straight out. One slow blink.
  //   Camera: slow push into the glass (lens 44).
  (S, cam) => { const E = BED(S, cam, { time: 'day', green: 1 }); E.key(4.6, 4.6, -3.4, 1.0, 0, 0xfff0d8, 10);
    return (t, d) => { E.update(t); lil(E, t, { z: 0.35, ry: -8, wag: 0.25, blink: t > d * 0.55 && t < d * 0.55 + 0.25 ? 1 : 0, squint: 0.4, k: 0.5 });
      C(cam, t / d, [4.9, 3.9, -1.9], [5.2, 3.8, -2.9], [BW[0], BW[1] - 0.1, BW[2]], [BW[0], BW[1] - 0.05, BW[2]], 44); }; },
  // 11 — But he's a fish. What's he going to do?
  //   Blocking: Theo shrugs at us, smug, and turns his back on the bowl. Over his shoulder, Kevin's eyes narrow.
  //   Camera: medium on Theo, the bowl in focus-pull distance behind (lens 34).
  (S, cam) => { const E = BED(S, cam, { time: 'day', green: 1 }); const T = theo(S, 'smug', [2.8, 0, -3.2], 14, true); E.key(0.6, 4.4, 1.6, 1.6);
    return (t, d) => { E.update(t); T.pose(ps(idle(t, 1, 1), hit([[0, {}], [0.3, { rUp: 44, lUp: 44, rFwd: 24, lFwd: 24, tilt: 8, bob: 0.08 }], [d * 0.6, { rUp: 40, lUp: 40, rFwd: 24, lFwd: 24, tilt: 8 }], [d * 0.85, { rUp: 8, lUp: 8, turn: -14 }]], t))); face(T, t, [[0, 'smug'], [d * 0.55, 'cocky']]);
      lil(E, t, { x: -0.35, z: 0.45, ry: -42, wag: 0.3, squint: sm(t, d * 0.5, d * 0.72), look: [-0.4, 0], k: 0.4 });
      C(cam, t / d, [0.2, 3.6, 2.4], [0.7, 3.6, 1.6], [3.3, 3.55, -3.4], [3.5, 3.6, -3.6], 34); }; },
  // 12 — Midnight. My room filled up with bubbles.
  //   Blocking: night. (a) the wall clock's hand snaps to twelve. (b) the whole room: Theo asleep in bed, the bowl starts to glow orange, and bubbles pour up from the floorboards until the room is full of them.
  //   Camera: (a) close on the clock (lens 44); (b) high wide from the far corner, sinking (lens 22).
  (S, cam) => { const E = BED(S, cam, { time: 'night', green: 1 }); const T = theo(S, 'sleeping', [B71.bed[0], B71.bed[1] + 0.42, -3.2], 0); supine(T, 1); const glow = E.key(BW[0], BW[1], BW[2] + 0.6, 0, 1, 0xff9a3a, 22);
    return (t, d) => { E.update(t); const cut = d * 0.3; E.clock(11.9 + 0.1 * ramp(t, 0.05, cut * 0.7)); T.pose({ rUp: 12, lUp: 12, tilt: Math.sin(t * 1.2) * 2 }); const k = sm(t, cut, d * 0.95); E.bubbles(t, k); glow.intensity = 40 * k; lil(E, t, { z: 0.4, ry: -30, wag: 1.2, squint: 0.6 });
      if (t < cut) C(cam, t / cut, [1.4, 7.0, -4.4], [1.2, 7.2, -5.2], B71.clock, B71.clock, 44); else C(cam, (t - cut) / (d - cut), [6.4, 7.6, 8.2], [5.6, 5.6, 7.6], [-1.5, 3.0, -4], [-1.5, 3.2, -4], 22); }; },
  // 13 — I woke up in a bowl of air, at the bottom of the sea.
  //   Blocking: (a) Theo sits on blue gravel, blinks awake, looks left, right — glass everywhere. (b) from across Kevin's room: a fishbowl on a stone table as big as a town square, a tiny boy standing up inside it, kelp, a jellyfish lamp, the sea beyond the round window.
  //   Camera: (a) front close-up, push (lens 34); (b) wide, pulling back and up (lens 22). Scale shot.
  (S, cam) => { const E = ROOM(S, cam, {}); const T = theo(S, 'drowsy', [1.0, -1.45 * TS, 2.8], 10); E.key(2.5, 4, 6.5, 1.4);
    return (t, d) => { E.update(t); const cut = d * 0.48;
      if (t < cut) { T.root.position.set(1.0, -1.45 * TS, 2.8); T.pose(ps(idle(t, 1, 1), SITG, sml([[0, { turn: 0, nod: 12 }], [cut * 0.35, { turn: -44, nod: -6 }], [cut * 0.7, { turn: 46, nod: -10 }], [cut, { turn: 10, nod: -16 }]], t), { rFwd: 16, lFwd: 16 })); face(T, t, [[0, 'drowsy'], [cut * 0.3, 'confused'], [cut * 0.72, 'gasp']]); faceCam(cam, t / cut, hd(T), 14, { dist: 5.6, lens: 34, side: 0.5, up: -0.2, look: 0 }); }
      else { const u = (t - cut) / (d - cut); T.root.position.set(1.0, 0, 2.8); T.root.rotation.y = lerp(10, 200, sm(u, 0.2, 0.8)) * D; T.pose(ps(idle(t, 1, 1), { rUp: 30, lUp: 30 })); face(T, t, [[0, 'gasp']]); C(cam, u, [-17, 8.5, 27], [-27, 14, 38], [1, 5, -3], [2, 6.5, -5], 22); } }; },
  // 14 — A tiny plastic castle. One fake plant.
  //   Blocking: (a) Theo stands under the pink plastic castle, looking up at it, hands on hips. (b) he flicks a leaf of the fake plant; it wobbles like rubber. Deeply unimpressed.
  //   Camera: (a) low angle up the tower (lens 22); (b) 3/4 on his face past the leaves (lens 32).
  (S, cam) => { const E = ROOM(S, cam, {}); const T = theo(S, 'unimpressed', [-2.2, 0, 1.2], -150); E.key(-3, 4, 5.5, 1.3);
    return (t, d) => { E.update(t); const cut = d * 0.5;
      if (t < cut) { place(T, -2.0, 0, -3.6, -45); T.pose(ps(idle(t, 1, 1), { rUp: 24, lUp: 24, rFwd: -10, lFwd: -10, nod: -22 })); C(cam, t / cut, [3.8, 1.1, 4.8], [3.4, 1.3, 5.0], [-3.4, 4.6, -0.6], [-3.8, 6.2, -0.8], 22); }
      else { const u = (t - cut) / (d - cut), T0 = cut + 0.35; place(T, 2.6, 0, -0.2, 126); T.pose(ps(idle(t, 1, 1), hit([[cut, {}], [T0, { rFwd: 70, rUp: 4 }], [T0 + 0.18, { rFwd: 84, rUp: 16 }], [T0 + 0.6, { rFwd: 20 }]], t), { nod: 8 })); const w = t > T0 ? Math.exp(-(t - T0) * 3) * Math.sin((t - T0) * 22) : 0; E.plant.rotation.z = w * 0.22; face(T, t, [[0, 'unimpressed'], [T0 + 0.4, 'eyeroll']]);
        C(cam, u, [7.5, 3.6, -1.0], [7.2, 3.6, -1.0], [2.7, 3.5, -0.3], [2.7, 3.55, -0.3], 32); } }; },
  // 15 — And outside the glass, one giant orange eye.
  //   Blocking: Theo (foreground left) dusts off his hands. Behind him something enormous and orange slides across the glass and stops: an eye the size of a door. It blinks (≈ 62 %). Theo feels it, turns, freezes.
  //   Camera: long lens from inside the bowl, compressing the eye onto Theo's shoulder; slow push (lens 56).
  (S, cam) => { const E = ROOM(S, cam, {}); const T = theo(S, 'unimpressed', [-0.7, 0, -0.6], 10); const K = kevin(S, [20, 3.3, -19.4]); E.key(-0.5, 4, 5, 1.4);
    return (t, d) => { E.update(t); const k = sm(t, 0.1, d * 0.5); swim(K, t, [lerp(22, 5.5, k), 3.3, -19.4], 0, 0.5); K.userData.anim(t, { wag: 1.2 - k * 0.8, look: [-0.7, -0.2], blink: t > d * 0.62 && t < d * 0.62 + 0.14 ? 1 : 0 });
      const tr = sm(t, d * 0.66, d * 0.82); T.root.rotation.y = lerp(10, 168, tr) * D; T.pose(ps(idle(t, 1, 1), hit([[0, { rFwd: 30, lFwd: 30 }], [d * 0.6, { rFwd: 26, lFwd: 26 }], [d * 0.86, { rUp: 40, lUp: 40, lean: -8, bob: 0.1 }]], t))); face(T, t, [[0, 'unimpressed'], [d * 0.6, 'suspicious'], [d * 0.8, 'terror']]);
      C(cam, t / d, [0, 3.3, 7.7], [0, 3.4, 7.2], [0, 4.3, -2.8], [0.1, 4.4, -2.8], 34); }; },
  // 16 — Kevin.
  //   Blocking: Theo's view: Kevin's whole face against the glass, grinning from fin to fin, one fin waving hello.
  //   Camera: low inside the bowl, quick push (lens 26). Low angle on something huge.
  (S, cam) => { const E = ROOM(S, cam, {}); const K = kevin(S); E.key(2, 8, -8, 6, 0, 0xfff0d8, 40);
    return (t, d) => { E.update(t); swim(K, t, [2, 5.6, -25], 0, 0.6); K.userData.anim(t, { wag: 2, tapL: 0.5 + Math.sin(t * 10) * 0.3, look: [-0.3, -0.3], squint: 0.3 });
      C(cam, t / d, [-1.6, 4.6, -3.2], [-1.2, 5.0, -4.6], [1.8, 5.8, -17.5], [1.9, 5.9, -17.5], 26); }; },
];
