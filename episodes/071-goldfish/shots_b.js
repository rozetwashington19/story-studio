// Episode 071 — My Goldfish Kept Me as a Pet — lines 17–37: Kevin the owner (tapping, tricks, friends, cereal, Mom), the green air, the escape, the reef town, the net, the cup.
import * as THREE from 'three';
import { idle, walk, run, D, hit, talk, lookAt, anticipate, flakes71, crab71, octo71, net71, cup71, leash71, std } from '../../engine/kit.js';
import { ROOM, REEF, C, mk, theo, kevin, mom, friends, swim, inBubble, sparks, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hw, hn, sml, shake, look, face, hand, hold, flash, SITG, WAVE, FISHER, OFFICE, crowdP, F71, R71, TS } from './common.js';

const EARS = { rFwd: 30, lFwd: 30, rUp: 118, lUp: 118 };
const taps = (t, t0 = 0.2, per = 0.42) => { const u = ((t - t0) % per + per) % per / per; return t < t0 ? 0 : u < 0.35 ? Math.sin(u / 0.35 * Math.PI / 2) : Math.max(0, 1 - (u - 0.35) / 0.4); };
const lastTap = (t, t0 = 0.2, per = 0.42) => t0 + Math.floor(Math.max(0, t - t0 - per * 0.35) / per) * per + per * 0.35;

// 18 — He tapped on the glass. Over and over. For an hour.   (also the HOOK, from 0.15 s)
//   Blocking: (a) Kevin's face fills the glass; his fin swings forward and slaps it, again and again (every 0.42 s); the bowl rings, gravel jumps, Theo (right foreground) clamps his hands over his ears. (b) Theo's face, flinching on every hit.
//   Camera: (a) low inside the bowl, wide, shake on each slap (lens 24); (b) front close-up (lens 34).
export const TAP = (S, cam) => { const E = ROOM(S, cam, {}); const T = theo(S, 'wince', [3.7, 0, -1.0], -14); const K = kevin(S); E.key(4, 4, 5, 1.8); const sp = sparks(S, 0xdff8ff, 26);
  return (t, d) => { E.update(t); const cut = d * 0.56; const k = taps(t), lt = lastTap(t); swim(K, t, [-1, 5.5, -17], 0, 0.3); K.userData.anim(t, { wag: 1.6, tapR: 0.45 + 0.55 * k, look: [0.5, -0.3], squint: 0.25 }); const tip = K.userData.finTip('R'); sp(t, [tip.x, tip.y, -8.2], lt, 7, 0.4, 0.5);
    const j = t > lt ? Math.exp(-(t - lt) * 9) : 0; T.pose(ps(idle(t, 1, 1), EARS, { bob: -0.1 - j * 0.12, nod: 10 + j * 8, lean: 4 })); face(T, t, [[0, 'wince'], [cut, 'furious'], [cut + 0.7, 'exhausted']]);
    if (t < cut) { C(cam, t / cut, [5.2, 2.6, 7.4], [4.8, 2.8, 6.9], [-1.5, 4.7, -6], [-1.5, 4.9, -6], 22); } else faceCam(cam, (t - cut) / (d - cut), hd(T), -4, { dist: 5.4, lens: 34, side: -0.5, up: -0.35, look: -0.1 });
    shake(cam, t, lt, 0.7, 0.3); }; };

export const SHOTS_B = [
  // 17 — He looked so happy to see me.
  //   Blocking: Kevin wriggles all over, tail thrashing, both fins flapping, eyes squeezed into happy crescents; a burst of bubbles. Theo (back to us, left) lifts one limp hand.
  //   Camera: wide inside the bowl, slow push toward the glass (lens 22).
  (S, cam) => { const E = ROOM(S, cam, {}); const T = theo(S, 'unimpressed', [-2.6, 0, 2.0], 168); const K = kevin(S); const sp = sparks(S, 0xdff8ff, 40);
    return (t, d) => { E.update(t); swim(K, t, [2 + Math.sin(t * 7) * 0.7, 5.6 + Math.abs(Math.sin(t * 6)) * 1.0, -19.6], Math.sin(t * 7) * 8, 0.4); K.rotation.z = Math.sin(t * 7) * 0.16; K.userData.anim(t, { wag: 3, tapR: 0.4 + Math.sin(t * 12) * 0.3, tapL: 0.4 - Math.sin(t * 12) * 0.3, squint: 0.9, open: 0.5, look: [-0.3, -0.3] }); const m = K.userData.mouth(); sp(t, [m.x, m.y, m.z + 0.5], 0.3, 6, 1.2, 0.8);
      T.pose(ps(idle(t, 1, 1), hit([[0, {}], [d * 0.5, {}], [d * 0.72, { rUp: 60, rFwd: 10 }]], t))); C(cam, t / d, [1.6, 2.8, 7.6], [1.2, 3.0, 6.6], [0.6, 5.0, -6], [0.8, 5.2, -6], 22); }; },
  TAP,
  // 19 — "Do a trick!"
  //   Blocking: Kevin's face right against the glass, mouth going, eyes enormous, one fin pointing in at Theo.
  //   Camera: from inside, close on the huge face (lens 28), small push.
  (S, cam) => { const E = ROOM(S, cam, {}); const K = kevin(S); E.key(2, 8, -8, 6, 0, 0xfff0d8, 40);
    return (t, d) => { E.update(t); swim(K, t, [2, 5.4, -25], 0, 0.4); K.userData.anim(t, { wag: 1.8, talk: 1, tapL: hn([[0, 0], [0.25, 0.95], [d, 0.85]], t), look: [-0.4, -0.4] }); C(cam, t / d, [-1.4, 4.8, -3.6], [-1.1, 5.0, -4.6], [1.7, 5.5, -17.5], [1.8, 5.6, -17.5], 28); }; },
  // 20 — I waved. He lost his mind.
  //   Blocking: (a) Theo, dead-eyed, lifts one hand and waves it twice. (b) Kevin explodes with joy: a full barrel roll, a lap of the room, fins clapping, bubbles everywhere.
  //   Camera: (a) close on Theo (lens 34); (b) wide inside, whip-following the fish, shake (lens 22).
  (S, cam) => { const E = ROOM(S, cam, {}); const T = theo(S, 'unimpressed', [3.2, 0, 1.0], 6); const K = kevin(S); const sp = sparks(S, 0xdff8ff, 50); E.key(4, 4, 6, 1.5);
    return (t, d) => { E.update(t); const cut = d * 0.42; T.pose(ps(idle(t, 1, 1), t < cut ? hit([[0, {}], [0.25, { rUp: 100, rFwd: 10 }]], t) : { rUp: 100, rFwd: 10 }, t > 0.25 && t < cut ? { rUp: Math.sin(t * 11) * 14 } : {})); face(T, t, [[0, 'unimpressed'], [cut + 0.4, 'eyebrow']]);
      const u = clamp01((t - cut) / (d - cut)); const a = u * 6.283; swim(K, t, [5 + Math.sin(a) * 9, 6 + Math.sin(a * 2) * 3, -21 - (1 - Math.cos(a)) * 3], Math.cos(a) * 40, 0.2); K.rotation.z = a * 2; K.userData.anim(t, { wag: 3.4, tapR: 0.5 + Math.sin(t * 16) * 0.45, tapL: 0.5 + Math.sin(t * 16) * 0.45, squint: 0.8, open: 0.8 }); sp(t, [K.position.x, K.position.y, K.position.z + 6], cut + 0.2, 10, 1.3, 0.9);
      if (t < cut) faceCam(cam, t / cut, hd(T), 6, { dist: 5.4, lens: 34, side: 0.6, up: -0.35, look: -0.1 }); else { C(cam, u, [1.2, 2.6, 7.6], [1.0, 2.8, 7.2], [K.position.x * 0.3 + 0.5, 5.6, -6], [K.position.x * 0.3 + 0.5, 5.6, -6], 22); shake(cam, t, cut + 0.1, 0.6, 0.5); } }; },
  // 21 — He called his friends over. "Look! He does nothing! I love him."
  //   Blocking: (a) three more giant faces slide up to the glass round Kevin's: a blue tang, a puffer, a tall purple angelfish. Theo stands in the middle of the gravel with all eight eyes on him. (b) Kevin, talking, jabs a fin at Theo; the others lean in. (c) Theo: does nothing. Blinks.
  //   Camera: (a) low and wide from behind the plant (lens 20); (b) close on Kevin + the tang (lens 28); (c) front on Theo, four huge blurred faces behind (lens 34).
  (S, cam) => { const E = ROOM(S, cam, {}); const T = theo(S, 'unimpressed', [3.0, 0, 0.8], 0); const K = kevin(S); const F = friends(S); E.key(4, 4, 6, 1.5); E.key(0, 9, -8, 6, 1, 0xfff0d8, 44);
    const home = [[-9.5, 6.5, -18.5, 22], [12.5, 3.6, -17.5, -30], [-3.5, 13.5, -20.5, 6]], from = [[-44, 10, -24], [46, 4, -22], [-8, 40, -26]];
    return (t, d) => { E.update(t); const c1 = d * 0.34, c2 = d * 0.72; F.forEach((f, i) => { const k = sm(t, 0.05 + i * 0.22, c1 * 0.8 + i * 0.22); swim(f, t, lerp3(from[i], home[i], k), home[i][3], 0.6, i * 2); f.userData.anim(t, { wag: 1.6 - k, look: [-home[i][0] * 0.05, -0.4], open: t > c1 && t < c2 ? 0.35 : 0 }); });
      const talking = t > c1 * 0.9; swim(K, t, [2, 5.4, -19.4], 0, 0.4); K.userData.anim(t, { wag: 1.8, talk: talking ? 1 : 0, tapL: talking ? 0.8 + Math.sin(t * 6) * 0.15 : 0, look: [-0.3, -0.4], squint: t > c2 + 0.5 ? 0.9 : 0.2 });
      T.pose(ps(idle(t, 0.5, 1), { rUp: 4, lUp: 4 })); face(T, t, [[0, 'nervous'], [c1, 'unimpressed'], [c2, 'blank']]);
      if (t < c1) C(cam, t / c1, [-1.6, 1.6, 7.8], [-1.2, 1.8, 7.5], [0.2, 6.4, -6], [0.2, 6.8, -6], 20); else if (t < c2) C(cam, (t - c1) / (c2 - c1), [-1.2, 2.6, 5.4], [-1.0, 2.8, 4.6], [0.2, 6.0, -8], [0.6, 6.1, -8], 28);
      else faceCam(cam, (t - c2) / (d - c2), hd(T), 0, { dist: 5.6, lens: 34, side: 0.3, up: -0.35, look: -0.1 }); }; },
  // 22 — Then, breakfast. It rained cereal.
  //   Blocking: the HUMAN FLAKES can tips over the open top of the bowl (0.3 s) and cereal hoops the size of bicycle wheels pour down round Theo, who throws his arms over his head.
  //   Camera: low inside the bowl looking up the fall, the can and Kevin's grin above (lens 20).
  (S, cam) => { const E = ROOM(S, cam, { lid: 1.6 }); const T = theo(S, 'ooh', [-0.6, 0, 1.6], 8); const K = kevin(S); const FL = flakes71(S, 80, 3); E.key(2, 3, 6, 1.4);
    return (t, d) => { E.update(t); swim(K, t, [3, 10.5, -20.5], 0, 0.4); K.rotation.x = 0.35; K.userData.anim(t, { wag: 1.6, look: [-0.2, -0.8], squint: 0.5, open: 0.3 });
      const k = hn([[0, 0], [0.45, 1]], t); E.can.position.set(lerp(F71.can[0], -1.5, k), lerp(F71.table, 17, k), lerp(F71.can[2], -3.5, k)); E.can.rotation.set(k * 2.25 + Math.sin(t * 18) * 0.06 * k, 0, 0); FL.update(t - 0.42, 1.7, [0, 13.2, -0.4], 0, 4.6, 0.85);
      T.pose(ps(idle(t, 1, 1), hit([[0, { nod: -26 }], [0.7, { nod: -26 }], [0.95, { rUp: 140, lUp: 140, rFwd: 30, lFwd: 30, nod: 16, bob: -0.2 }]], t))); face(T, t, [[0, 'ooh'], [0.85, 'wince']]);
      C(cam, t / d, [4.8, 1.3, 6.4], [4.4, 1.5, 6.0], [0, 7.4, -1.2], [0, 7.0, -1.0], 20); }; },
  // 23 — Then he forgot, and fed me again.
  //   Blocking: Theo stands knee-deep in cereal, a hoop round his neck, another on his head, staring at us. Behind him the second helping starts to fall (0.5 s). He doesn't even look up.
  //   Camera: front medium, slow push (lens 30).
  (S, cam) => { const E = ROOM(S, cam, { lid: 1.6 }); const T = theo(S, 'unimpressed', [-0.4, 0, 2.6], 4); const K = kevin(S); const A = flakes71(S, 110, 3), B = flakes71(S, 80, 8); const hm = std({ color: 0xffb84a, roughness: 0.6 }); const h1 = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.2, 6, 14), hm), h2 = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.2, 6, 14), std({ color: 0xff6a6a, roughness: 0.6 })); S.add(h1, h2); E.key(1.5, 4, 7.5, 1.5);
    return (t, d) => { E.update(t); swim(K, t, [3, 10.5, -20.5], 0, 0.4); K.rotation.x = 0.35; K.userData.anim(t, { wag: 1.6, look: [-0.2, -0.8], squint: 0.5 }); E.can.position.set(-1.5, 17, -3.5); E.can.rotation.set(2.25 + Math.sin(t * 18) * 0.06, 0, 0);
      A.update(99, 1, [0, 13, 1.2], 0, 4.4, 1); B.update(t - 0.5, 1.6, [0, 13.2, 0.4], 0.6, 4.6, 0.85); const h = hw(T); h1.position.set(h[0], h[1] + 0.62, h[2]); h1.rotation.set(Math.PI / 2 - 0.25, 0, 0.1); h2.position.set(h[0], h[1] - 0.72, h[2] + 0.1); h2.rotation.set(Math.PI / 2 + 0.2, 0, 0);
      T.pose(ps(idle(t, 0.6, 1), { rUp: 6, lUp: 6 }, t > d * 0.62 ? { bob: -Math.exp(-(t - d * 0.62) * 8) * 0.12 } : {})); face(T, t, [[0, 'unimpressed'], [d * 0.62, 'blank']]);
      C(cam, t / d, [1.4, 3.6, 7.9], [1.0, 3.6, 7.2], [-0.3, 3.5, 2.6], [-0.3, 3.55, 2.6], 30); }; },
  // 24 — His mom swam in. "Kevin. That bowl is disgusting."
  //   Blocking: a much bigger fish with eyelashes and a string of pearls sweeps in from the right and stops over Kevin (0.9 s); Kevin shrinks sideways. (b) Mom's face at the glass, looking the bowl up and down, talking.
  //   Camera: (a) wide inside (lens 20), pan right to meet her; (b) low angle close on Mom (lens 28).
  (S, cam) => { const E = ROOM(S, cam, { lid: 1.6, green: 0.35 }); const T = theo(S, 'unimpressed', [-2.4, 0, 2.2], 170); const K = kevin(S); const M = mom(S, [50, 9, -22]); const A = flakes71(S, 110, 3); E.key(8, 10, -8, 7, 1, 0xfff0d8, 46);
    return (t, d) => { E.update(t); A.update(99, 1, [0, 13, 1.2], 0, 4.4, 1); const cut = d * 0.45; const k = sm(t, 0, 0.95); swim(M, t, [lerp(52, 9, k), 8.5, t < cut ? -22.5 : -30], lerp(-80, -8, k), 0.5, 3); M.userData.anim(t, { wag: 1.6 - k, talk: t > cut * 0.8 ? 1 : 0, look: [-0.3, -0.5], squint: 0.45 });
      swim(K, t, [lerp(2, -7.5, sm(t, 0.5, 1.2)), lerp(5.4, 3.6, sm(t, 0.5, 1.2)), -19.6], lerp(0, 34, sm(t, 0.5, 1.2)), 0.4); K.userData.anim(t, { wag: 0.5, look: [0.8, 0.5], squint: 0 });
      T.pose(ps(idle(t, 1, 1), look(lookAt(T, [M.position.x, 8, -14]), 0.6)));
      if (t < cut) C(cam, t / cut, [-1.0, 2.4, 7.6], [-1.4, 2.6, 7.2], [2, 6.0, -6], [4.5, 6.6, -6], 20); else C(cam, (t - cut) / (d - cut), [1.0, 3.2, -2.6], [1.4, 3.4, -3.4], [7.6, 8.2, -20], [7.8, 8.4, -20], 28); }; },
  // 25 — "I'll clean it later," he said.
  //   Blocking: Kevin, slumped, rolls his eyes right round and mutters it at the ceiling. Mom's fin and pearls loom at the edge of frame.
  //   Camera: close on Kevin from inside (lens 30).
  (S, cam) => { const E = ROOM(S, cam, { lid: 1.6, green: 0.35 }); const K = kevin(S); const M = mom(S, [12, 9.5, -23], -14); E.key(-4, 7, -8, 6, 0, 0xfff0d8, 40);
    return (t, d) => { E.update(t); swim(K, t, [-6.5, 4.2, -25], 16, 0.3); K.rotation.z = -0.14; const a = sm(t, 0.1, d * 0.7) * 5.2 - 0.6; K.userData.anim(t, { wag: 0.4, talk: 1, look: [Math.cos(a) * 0.9, Math.sin(a) * 0.9], squint: 0.35 }); swim(M, t, [13, 10, -30], -14, 0.4, 3); M.userData.anim(t, { squint: 0.5, look: [-0.8, -0.4] });
      C(cam, t / d, [0.4, 4.2, -3.0], [0.0, 4.3, -3.8], [-4.4, 4.7, -18], [-4.6, 4.8, -18], 30); }; },
  // 26 — Hey. That's my line.
  //   Blocking: Theo, appalled, jabs a thumb at his own chest; then one eyebrow goes up as he hears himself.
  //   Camera: front close-up, push (lens 36).
  (S, cam) => { const E = ROOM(S, cam, { lid: 1.6, green: 0.15 }); const T = theo(S, 'appalled', [0.8, 0, 2.4], 8); const A = flakes71(S, 110, 3); E.key(2.5, 4, 7, 1.5);
    return (t, d) => { E.update(t); A.update(99, 1, [0, 13, 1.2], 0, 4.4, 1); T.pose(ps(idle(t, 1, 1), hit([[0, { rFwd: 40, rUp: 30 }], [0.28, { rFwd: 118, rUp: -8, lean: -4 }], [d * 0.62, { rFwd: 112, rUp: -8 }], [d * 0.9, { rFwd: 60, tilt: 8 }]], t))); face(T, t, [[0, 'appalled'], [d * 0.6, 'eyebrow']]);
      faceCam(cam, t / d, hd(T), 8, { dist: 5.6, lens: 36, side: 0.5, up: -0.35, look: -0.15 }); }; },
  // 27 — Then he left. For hours.
  //   Blocking: the whole room from above the door: Kevin swims off past us and out; the jellyfish lamp dims; one small boy sits on the wall of a plastic castle in a bowl in the middle of an enormous empty table.
  //   Camera: high wide, slowly craning up and away (lens 22). Scale shot: tiny figure, vast room.
  (S, cam) => { const E = ROOM(S, cam, { lid: 1.6, green: 0.5 }); const T = theo(S, 'bored', [-0.8, 3.4 - 1.5 * TS, 0.3], 20); const K = kevin(S); const A = flakes71(S, 110, 3);
    return (t, d) => { E.update(t); A.update(99, 1, [0, 13, 1.2], 0, 4.4, 1); const k = sm(t, 0, d * 0.8); const p = lerp3([6, 8, -18], [-34, 20, 40], k); swim(K, t, p, lerp(-40, -30, k), 0.3); K.userData.anim(t, { wag: 2 }); E.lampL.intensity = lerp(420, 150, sm(t, d * 0.3, d)); E.bowl.userData.green(lerp(0.5, 0.75, t / d));
      T.pose(ps(idle(t, 0.6, 1), SITG, { rFwd: 30, lFwd: 30, nod: 14, lean: 6 })); C(cam, t / d, [20, 15, 31], [24, 20, 37], [0, 4, -4], [0, 4, -5], 22); }; },
  // 28 — And my air went sort of... green.
  //   Blocking: the bowl fogs pea-green from the bottom up. Theo, sitting against the castle, sniffs, recoils and fans a hand in front of his nose.
  //   Camera: front close-up through the haze, slow push (lens 32).
  (S, cam) => { const E = ROOM(S, cam, { lid: 1.6, green: 0.6 }); const T = theo(S, 'bored', [0.8, -1.45 * TS, 4.0], 10); const A = flakes71(S, 110, 3); const gk = E.key(1.5, 3.4, 8, 2.6, 0, 0xd8ffb8, 22); E.lampL.intensity = 150;
    return (t, d) => { E.update(t); A.update(99, 1, [-0.5, 13, -2.0], 0, 3.6, 1); E.bowl.userData.green(lerp(0.5, 1, sm(t, 0, d * 0.7))); const T0 = d * 0.42; T.pose(ps(idle(t, 1, 1), SITG, hit([[0, { nod: 6 }], [T0 - 0.3, { nod: -10 }], [T0, { nod: -4, lean: -10, rFwd: 96, rUp: -20 }]], t), t > T0 ? { rFwd: Math.sin(t * 14) * 12 } : {})); face(T, t, [[0, 'bored'], [T0 - 0.3, 'suspicious'], [T0, 'disgusted']]);
      faceCam(cam, t / d, hd(T), 10, { dist: 5.6, lens: 32, side: -0.5, up: -0.2, look: 0 }); }; },
  // 29 — I climbed the castle, and I pushed the lid.
  //   Blocking: (a) Theo hauls himself up the last of the tower, hand over hand. (b) on top: he crouches (anticipation), then drives both hands up into the lid (≈ 50 % of b); it lifts, tilts and slides off the rim; green air pours out as bubbles.
  //   Camera: (a) low, tilting up with him (lens 24); (b) from below on the far side, looking up at boy + lid against the light (lens 22).
  (S, cam) => { const E = ROOM(S, cam, { green: 1 }); const T = theo(S, 'determined', [-2.7, 0, -1.0], -90); const A = flakes71(S, 110, 3); const sp = sparks(S, 0xc8ff9a, 50); E.key(4, 9, 3, 2, 0, 0xfff0d8, 26); E.lampL.intensity = 200;
    return (t, d) => { E.update(t); A.update(99, 1, [0, 13, 2.2], 0, 4.4, 1); const cut = d * 0.42;
      if (t < cut) { const u = t / cut; place(T, -2.72, lerp(1.2, 6.0, u), -1.0, -90); T.pose({ rUp: 150 + Math.sin(t * 9) * 16, lUp: 150 - Math.sin(t * 9) * 16, rLeg: 30 + Math.sin(t * 9) * 30, lLeg: 30 - Math.sin(t * 9) * 30, nod: -20 }); C(cam, u, [2.2, 2.2, 3.6], [1.8, 4.4, 4.0], [-3.2, 4.4, -1], [-3.2, 8.4, -1], 24); }
      else { const u = (t - cut) / (d - cut), T0 = cut + (d - cut) * 0.48; place(T, -4.6, F71.towerTop, -1.0, 50); T.pose(ps(hit([[cut, { rUp: 60, lUp: 60, bob: -0.3, lean: 10 }], [T0 - 0.15, { rUp: 40, lUp: 40, bob: -0.5, lean: 14 }], [T0, { rUp: 172, lUp: 172, bob: 0.25, nod: -30 }], [d, { rUp: 160, lUp: 160, nod: -26 }]], t))); face(T, t, [[0, 'determined'], [T0, 'yell'], [T0 + 0.5, 'gleeful']]);
        const lk = hn([[T0 - 0.02, 0], [T0 + 0.5, 1.5]], t); E.bowl.userData.lid(lk); E.bowl.userData.green(1 - 0.5 * sm(t, T0, d)); sp(t, [-4.6, 13, -1.0], T0, 7, 1.0, 0.8); C(cam, u, [1.6, 4.2, 4.8], [1.2, 4.6, 4.4], [-4.0, 10.4, -1.0], [-3.8, 10.9, -1.0], 22); shake(cam, t, T0, 0.5, 0.4); } }; },
  // 30 — I floated out in one big bubble.
  //   Blocking: seen from the table: one fat bubble squeezes up out of the open bowl with Theo inside it, arms out for balance, and rises past the jellyfish lamp.
  //   Camera: outside the bowl, craning up with the bubble (lens 24).
  (S, cam) => { const E = ROOM(S, cam, { lid: 1.6, green: 0.3 }); const T = theo(S, 'whoa', [0, 0, 0], 20); const B = inBubble(S, T); const A = flakes71(S, 110, 3); E.key(-6, 16, 12, 5, 0, 0xfff0d8, 40);
    return (t, d) => { E.update(t); A.update(99, 1, [0, 13, 1.2], 0, 4.4, 1); const u = t / d, y = lerp(11.5, 25, u * (0.6 + 0.4 * u)); B.U(Math.sin(t * 1.6) * 0.7, y, Math.cos(t * 1.3) * 0.4, t, cam); T.root.rotation.y = (20 + Math.sin(t * 1.4) * 14) * D; T.pose(ps(idle(t, 1, 1), { rUp: 70 + Math.sin(t * 5) * 14, lUp: 70 - Math.sin(t * 5) * 14, rLeg: Math.sin(t * 4) * 14, lLeg: -Math.sin(t * 4) * 14 })); face(T, t, [[0, 'whoa'], [d * 0.5, 'gleeful']]);
      C(cam, u, [-12, 8, 22], [-13, 17, 24], [0, 11.5, 0], [0, 23, 0], 24); }; },
  // 31 — Up over the reef, I saw the whole town.
  //   Blocking: over Theo's shoulder: the bubble drifts out over a town of coral domes, every round window glowing, anemone street lamps, kelp towers, light shafts, a school of yellow fish wheeling below.
  //   Camera: behind and above the bubble, gliding forward (lens 20). Scale shot.
  (S, cam) => { const E = REEF(S, cam, [0, -40]); const T = theo(S, 'awe', [0, 0, 0], 180); const B = inBubble(S, T);
    return (t, d) => { const u = t / d; E.update(t); B.U(-4 + Math.sin(t * 1.2) * 0.5, 86 + Math.sin(t * 1.6) * 0.6, lerp(150, 138, u), t, cam); T.pose(ps(idle(t, 1, 1), { rUp: 60, lUp: 60, nod: 14 }));
      C(cam, u, [3, 91, 166], [2, 92, 156], [-2, 60, 40], [-2, 56, 30], 20); }; },
  // 32 — A bowl in every window. A person in every bowl.
  //   Blocking: (a) two dome houses across the street: in each lit window, a fishbowl with someone standing in it. (b) one of them close: a man in a shirt and tie in his bowl, reading the paper; he looks up, sees us, lifts one hand.
  //   Camera: (a) wide tracking right (lens 20); (b) push-in on the window (lens 34).
  (S, cam) => { const E = REEF(S, cam, [8, -50]); const Hh = E.houses[2]; Hh.fig.visible = false; const sc = Hh.br / 9 * TS / 0.8 * 0.8; const O = mk(S, OFFICE, 'office', 'bored', [Hh.floor[0], Hh.floor[1], Hh.floor[2]], 10, sc); const pp = new THREE.Mesh(new THREE.BoxGeometry(2.4 * sc, 1.7 * sc, 0.05), std({ color: 0xf2efe4 })); S.add(pp); E.key(Hh.floor[0] + 4, Hh.floor[1] + 5, Hh.floor[2] + 10, 5, 0, 0xfff0d8, 40);
    return (t, d) => { E.update(t); const cut = d * 0.45; const T0 = cut + (d - cut) * 0.45; O.pose(ps(idle(t, 1, 1), hit([[0, { rFwd: 60, lFwd: 60, rUp: -14, lUp: -14, nod: 22 }], [T0, { rFwd: 60, lFwd: 60, rUp: -14, lUp: -14, nod: 22 }], [T0 + 0.25, { rFwd: 60, lFwd: 10, lUp: 138, rUp: -14, nod: 0 }]], t), t > T0 + 0.25 ? { lUp: Math.sin(t * 10) * 12 } : {})); face(O, t, [[0, 'bored'], [T0, 'flat']]); const h = hand(O, 'R'); pp.position.set(h[0] + 0.7 * sc, h[1] + 0.5 * sc, h[2] + 0.2); pp.rotation.set(-0.5, 0.17, 0);
      if (t < cut) C(cam, t / cut, [30, 20, 52], [44, 20, 50], [34, 13, -60], [48, 13, -60], 20); else C(cam, (t - cut) / (d - cut), [Hh.floor[0] + 7, Hh.floor[1] + 5.4, Hh.floor[2] + 17], [Hh.floor[0] + 5, Hh.floor[1] + 4.6, Hh.floor[2] + 12.5], [Hh.floor[0], Hh.floor[1] + 3.0, Hh.floor[2]], [Hh.floor[0], Hh.floor[1] + 3.0, Hh.floor[2]], 34); }; },
  // 33 — A crab was walking a fisherman on a leash.
  //   Blocking: on the shell street: a red crab the size of a van scuttles along sideways, one claw up, holding a leash; at the other end, bobbing in a bubble, an old fisherman in a yellow raincoat with his arms folded.
  //   Camera: low on the street, tracking with them, domes and lamps behind (lens 28).
  (S, cam) => { const E = REEF(S, cam, [-30, 20]); const cr = crab71(4.2); S.add(cr); const Fm = mk(S, FISHER, 'fisher', 'grumpy', [0, 0, 0], 20); const B = inBubble(S, Fm, 3.6); const L = leash71(S, 0xe8342a); E.key(-20, 12, 44, 8, 0, 0xfff0d8, 60);
    return (t, d) => { E.update(t); const x = -44 + t * 6; cr.position.set(x, 0, 20); cr.rotation.y = 14 * D; cr.userData.anim(t, { walk: 1 }); B.U(x + 15, 9.5 + Math.sin(t * 2.4) * 0.6, 23, t, cam); Fm.pose(ps(idle(t, 1, 1), { rFwd: 50, lFwd: 50, rUp: -34, lUp: -34, nod: 6 })); face(Fm, t, [[0, 'grumpy'], [d * 0.6, 'unimpressed']]); L.set(cr.userData.claw('L'), [x + 15 - 3.2, 8.6 + Math.sin(t * 2.4) * 0.6, 23], 1.2, 0.16);
      C(cam, t / d, [x + 20, 3.4, 50], [x + 22, 4.0, 48], [x + 7, 7.6, 21], [x + 8, 7.8, 21], 28); }; },
  // 34 — An octopus was walking eight.
  //   Blocking: a purple octopus strolls down the street with eight leashes, one per arm, and eight people bobbing over it in bubbles like a bunch of balloons. One of them waves.
  //   Camera: low and wide, pulling back to fit them all in (lens 20).
  (S, cam) => { const E = REEF(S, cam, [60, 22]); const oc = octo71(5.5); S.add(oc); const P = [...Array(8)].map((_, i) => { const A = mk(S, crowdP(i + 1), 'walk' + i, ['flat', 'grumpy', 'happy', 'bored', 'unimpressed', 'cheerful', 'flat', 'frown'][i], [0, 0, 0], 0, 0.8); return { A, B: inBubble(S, A, 3.3), L: leash71(S, [0xe8342a, 0xffd24a, 0x3ac0d8, 0x8ae06a][i & 3]) }; }); E.key(62, 16, 48, 12, 0, 0xfff0d8, 80);
    return (t, d) => { E.update(t); const x = 48 + t * 4; oc.position.set(x, 0, 22); oc.userData.anim(t); P.forEach(({ A, B, L }, i) => { const a = (i - 3.5) * 0.36, r = 14 + (i % 2) * 5; const bx = x + Math.sin(a) * r, by = 13 + Math.cos(a) * r * 0.62 + Math.sin(t * 2 + i) * 0.8, bz = 22 + (i % 2 ? -3 : 3); B.U(bx, by, bz, t + i, cam); A.pose(ps(idle(t + i, 1, i), i === 2 ? WAVE(t) : { rUp: 10, lUp: 10 })); L.set(oc.userData.tip(i), [bx, by - 3.3, bz], 2, 0.13); });
      C(cam, t / d, [x + 3, 4, 50], [x + 4, 4.6, 53], [x, 13.5, 22], [x + 1, 14, 22], 20); }; },
  // 35 — Then my bubble popped.
  //   Blocking: Theo in his bubble, delighted, pointing down at the town — pop (≈ 40 %): the bubble bursts into a ring of little ones, his cheeks balloon, his arms windmill and he starts to sink.
  //   Camera: front close-up, drops with him (lens 32); white flash + shake on the pop.
  (S, cam) => { const E = REEF(S, cam, [0, 60]); const T = theo(S, 'gleeful', [0, 0, 0], 10); const B = inBubble(S, T); const sp = sparks(S, 0xdff8ff, 60); const fl = flash(S, cam); E.key(3, 88, 136, 4, 0, 0xfff0d8, 30);
    return (t, d) => { E.update(t); const T0 = d * 0.4; const fall = t > T0 ? (t - T0) * (t - T0) * 3.5 : 0; E.key(3, 88 - fall, 132, 5, 0, 0xfff0d8, 30); const y = 84 + Math.sin(t * 1.6) * 0.3 - fall; B.U(0, y, 124, t, cam); B.b.visible = t < T0; B.b.scale.setScalar(1 + sm(t, T0 - 0.2, T0) * 0.12); sp(t, [0, 84, 124], T0, 12, 0.8, 0.9); fl(t, T0, 0.04);
      T.pose(t < T0 ? ps(idle(t, 1, 1), { rFwd: 60, rUp: 20, nod: 14 }) : { rUp: 100 + Math.sin(t * 22) * 50, lUp: 100 - Math.sin(t * 22) * 50, rLeg: Math.sin(t * 18) * 30, lLeg: -Math.sin(t * 18) * 30, nod: -10 }); face(T, t, [[0, 'gleeful'], [T0, 'bugeyes']]);
      const h = [0, y + 2.25 * TS - 4.24 + 4.64 * TS, 124]; faceCam(cam, t / d, [0, y - 2.25 * TS + 4.64 * TS, 124], 10, { dist: 7.4, lens: 32, side: 0.6, up: -0.35, look: -0.2 }); shake(cam, t, T0, 0.8, 0.4); }; },
  // 36 — A little green net. Kevin.
  //   Blocking: a green dip net sweeps up from below and scoops Theo out of his fall (0.35 s); he lands sitting in the mesh. Behind the net, holding the handle in his mouth, eyes huge with worry: Kevin.
  //   Camera: in front of the net, rising with it; Kevin's face fills the background (lens 26).
  (S, cam) => { const E = REEF(S, cam, [0, 60]); const T = theo(S, 'bugeyes', [0, 0, 0], 16); const N = net71(); S.add(N); const K = kevin(S, [0, 0, 0], 0, 6); E.key(4, 82, 138, 6, 0, 0xfff0d8, 40); E.key(0, 84, 108, 8, 1, 0xfff0d8, 50);
    return (t, d) => { E.update(t); const T0 = 0.35; const ny = hn([[0, 58], [T0, 75.5], [d, 77]], t); N.position.set(0, ny, 124); N.rotation.x = 0.08 + Math.sin(t * 3) * 0.03; const ty = t < T0 ? lerp(82, 75.5 - 2.6, (t / T0) ** 2) : ny - 4.4 + 1.3; T.root.position.set(0, ty - (t < T0 ? 0 : 1.45 * TS - 1.0), 124); T.pose(t < T0 ? { rUp: 120, lUp: 120, rLeg: 20, lLeg: -20 } : ps(idle(t, 1, 1), SITG, { rFwd: 30, lFwd: 30, bob: -Math.exp(-(t - T0) * 7) * 0.3 })); face(T, t, [[0, 'bugeyes'], [T0 + 0.1, 'frazzled'], [d * 0.7, 'exhausted']]);
      swim(K, t, [0, ny + 2.5, 124 - 33.6], 0, 0.15); K.userData.anim(t, { wag: 1.4, look: [0, -0.5], open: 0.2 });
      C(cam, t / d, [5, ny + 1.5, 142], [4, ny + 2, 139], [0, ny - 0.5, 124], [0, ny, 124], 26); }; },
  // 37 — He put me in a cup. I sat in a cup.
  //   Blocking: back on the table: an upturned glass with Theo sitting inside it, arms folded, steam practically coming off him. (b) his face through the glass: grumpy → flat.
  //   Camera: (a) table-level wide, the empty bowl behind (lens 26); (b) close through the glass (lens 34).
  (S, cam) => { const E = ROOM(S, cam, { lid: 1.6, green: 0.8 }); const [cx, cy, cz] = F71.cup; const cup = cup71(); cup.position.set(cx, cy, cz); S.add(cup); const T = theo(S, 'grumpy', [cx, cy - 1.45 * TS, cz - 0.4], 24); const A = flakes71(S, 110, 3); E.key(cx + 5, cy + 6, cz + 9, 3, 0, 0xfff0d8, 26);
    return (t, d) => { E.update(t); A.update(99, 1, [0, 13, 1.2], 0, 4.4, 1); const cut = d * 0.5; T.pose(ps(idle(t, 1, 1), SITG, { rFwd: 52, lFwd: 52, rUp: -36, lUp: -36, nod: 8, tilt: t > cut ? 6 : 0 })); face(T, t, [[0, 'grumpy'], [cut + (d - cut) * 0.5, 'unimpressed']]);
      if (t < cut) C(cam, t / cut, [cx + 9, cy + 2.6, cz + 15], [cx + 8, cy + 2.8, cz + 13.5], [cx + 1, cy + 3.4, cz], [cx + 1, cy + 3.6, cz], 26); else faceCam(cam, (t - cut) / (d - cut), [cx, cy - 1.45 * TS + 4.64 * TS, cz - 0.4], 24, { dist: 6.2, lens: 34, side: 0.4, up: -0.35, look: -0.1 }); }; },
];
