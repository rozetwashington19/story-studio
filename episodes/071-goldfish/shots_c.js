// Episode 071 — My Goldfish Kept Me as a Pet — lines 38–59: Kevin cleans the bowl, the watching, the hand on the glass, morning, Theo the good owner, next Swap Night, the leash.
import * as THREE from 'three';
import { idle, walk, run, D, hit, talk, lookAt, anticipate, cup71, leash71, crab71, dog71, bubbles71, std } from '../../engine/kit.js';
import { ROOM, REEF, BED, MAPLE, C, mk, theo, kevin, swim, inBubble, sparks, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hw, hn, sml, shake, look, face, hand, hold, supine, SITG, WAVE, THEO, FISHER, WALKED, F71, R71, B71, M71, TS } from './common.js';
import { BW, lil, CAM9, TH9 } from './shots_a.js';

const box3 = (S, w, col) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, w, w), std({ color: col })); m.castShadow = true; S.add(m); return m; };
const giftOf = (S, s = 2.2) => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(s, s, s), std({ color: 0xe8342a, roughness: 0.5 })); b.position.y = s / 2; b.castShadow = true; g.add(b); for (const r of [0, Math.PI / 2]) { const rb = new THREE.Mesh(new THREE.BoxGeometry(s * 1.02, s * 1.02, s * 0.18), std({ color: 0xffd24a })); rb.position.y = s / 2; rb.rotation.y = r; g.add(rb); } for (const sg of [-1, 1]) { const l = new THREE.Mesh(new THREE.TorusGeometry(s * 0.2, s * 0.06, 6, 12), std({ color: 0xffd24a })); l.position.set(sg * s * 0.2, s * 1.12, 0); l.rotation.z = sg * 0.5; g.add(l); } S.add(g); return g; };
const theoPack = (S, f, pos, ry) => mk(S, { ...THEO, outfit: [['backpack', { col: 0xe8683a }]] }, 'theo', f, pos, ry, TS);

export const SHOTS_C = [
  // 38 — But from the cup, I watched him.
  //   Blocking: over Theo's shoulder, through the glass of the cup: across the table Kevin hangs nose-down over the bowl, working at it. Theo's head turns to follow him.
  //   Camera: behind Theo inside the cup, slow push toward the bowl (lens 30).
  (S, cam) => { const E = ROOM(S, cam, { lid: 1.6, green: 0.8 }); S.userData.dof = false; E.castle.rotation.z = 0.2; const [cx, cy, cz] = F71.cup; const cup = cup71(); cup.position.set(cx, cy, cz); S.add(cup); const T = theo(S, 'grumpy', [cx, cy - 1.45 * TS, cz + 0.2], 118); const K = kevin(S); E.key(cx + 4, cy + 5, cz + 6, 2.4, 0, 0xfff0d8, 22);
    return (t, d) => { E.update(t); swim(K, t, [3 + Math.sin(t * 2.4) * 2.5, 15, -15], -20, 0.3); K.rotation.x = 0.6; K.userData.anim(t, { wag: 1.5, tapR: 0.6 + Math.sin(t * 9) * 0.35, tapL: 0.6 - Math.sin(t * 9) * 0.35, look: [0, -0.7], squint: 0.4 });
      T.pose(ps(idle(t, 1, 1), SITG, { rFwd: 52, lFwd: 52, rUp: -36, lUp: -36 }, sml([[0, { turn: 30 }], [d * 0.5, { turn: -6 }], [d, { turn: -14, nod: -6 }]], t))); face(T, t, [[0, 'grumpy'], [d * 0.5, 'eyebrow']]);
      C(cam, t / d, [cx - 6.5, cy + 5.6, cz + 6.4], [cx - 5.9, cy + 5.6, cz + 5.9], [cx + 6, cy + 7.5, cz - 4], [cx + 6, cy + 8, cz - 4], 28); }; },
  // 39 — He scrubbed my bowl, with his own fins.
  //   Blocking: from inside the empty bowl: Kevin's fin goes back and forth across the outside of the glass, fast, in a cloud of suds; his tongue would be out if he had one. The green thins with every pass.
  //   Camera: inside, low, drifting sideways with the fin (lens 26).
  (S, cam) => { const E = ROOM(S, cam, { lid: 1.6, green: 0.8 }); E.castle.rotation.z = 0.2; const K = kevin(S); const sp = sparks(S, 0xffffff, 24); E.key(-1, 7, 0, 5, 0, 0xfff0d8, 40);
    return (t, d) => { E.update(t); E.bowl.userData.green(lerp(0.8, 0.15, sm(t, 0, d))); const sw = Math.sin(t * 7); swim(K, t, [-1 + sw * 1.6, 5.6, -17.1], sw * 6, 0.2); K.userData.anim(t, { wag: 2.2, tapR: 0.72 + Math.sin(t * 13) * 0.26, tapL: 0.5 + Math.cos(t * 13) * 0.3, look: [0.5, -0.4], squint: 0.55 }); const tip = K.userData.finTip('R'); sp(t, [tip.x, tip.y, -8.6], Math.floor(t / 0.5) * 0.5, 5, 0.6, 0.22);
      C(cam, t / d, [1.6, 3.4, 4.2], [0.2, 3.7, 3.4], [-2.2, 5.0, -8], [-2.6, 5.2, -8], 26); }; },
  // 40 — He fixed the castle. He fluffed the fake plant.
  //   Blocking: Kevin hangs nose-down over the open bowl. The leaning castle is nudged upright (≈ 30 %, overshoots, settles); then the flattened plastic plant springs back up leaf by leaf (≈ 70 %).
  //   Camera: (a) outside, 3/4 on the bowl + the fish above it (lens 26); (b) inside beside the plant (lens 28).
  (S, cam) => { const E = ROOM(S, cam, { lid: 1.6, green: 0.12 }); const K = kevin(S); const sp = sparks(S, 0xffe07a, 40); E.key(-6, 8, 12, 4, 0, 0xfff0d8, 40);
    return (t, d) => { const cut = d * 0.5; const T1 = cut * 0.6, T2 = cut + (d - cut) * 0.4; E.update(t); swim(K, t, [0.5, 21.5 - hn([[0, 0], [T1, 1.2], [cut, 0]], t), -8.6], 0, 0.2); K.rotation.x = 1.05; K.userData.anim(t, { wag: 1.4, look: [0, -0.6], squint: 0.4 });
      E.castle.rotation.z = hn([[0, 0.2], [T1 - 0.05, 0.2], [T1 + 0.4, 0]], t); E.plant.userData.sway(t, 1, hn([[0, 1], [T2, 1], [T2 + 0.5, 0]], t)); sp(t, [4.8, 4, -1.8], T2 + 0.1, 5, 0.8, 0.5);
      if (t < cut) C(cam, t / cut, [-15, 6.5, 17], [-14, 7.5, 16], [0.4, 8.5, -2], [0.4, 9.5, -2], 26); else C(cam, (t - cut) / (d - cut), [1.6, 2.4, 3.6], [2.0, 2.6, 3.2], [4.6, 2.8, -1.6], [4.6, 3.1, -1.6], 28); }; },
  // 41 — Fresh air, all the way to the top.
  //   Blocking: inside the bowl, looking up: the last green drains away, a column of fresh silver bubbles climbs to the rim, and the lid slides back on over the light. Kevin's proud face beyond the glass.
  //   Camera: low, tilting up with the bubbles (lens 20).
  (S, cam) => { const E = ROOM(S, cam, { lid: 1.6, green: 0.12 }); const K = kevin(S); const bub = bubbles71(S, 80, [-4, 4, 0, 13, -4, 4], { size: 0.32, seed: 3, speed: 7 }); const sp = sparks(S, 0xffe07a, 50); E.key(0, 9, 2, 3, 0, 0xfff0d8, 30);
    return (t, d) => { E.update(t); bub(t, sm(t, 0, d * 0.4)); E.bowl.userData.green(0.12 * (1 - sm(t, 0, d * 0.5))); E.bowl.userData.lid(1.6 * (1 - sm(t, d * 0.45, d * 0.9))); sp(t, [0, 11, 0], d * 0.9, 8, 0.8, 0.7); swim(K, t, [2, 6.2, -19.6], 0, 0.4); K.userData.anim(t, { wag: 1.4, squint: 0.6, look: [-0.2, 0.2] });
      C(cam, t / d, [3.6, 1.6, 5.6], [3.2, 2.0, 5.2], [0, 6, -1], [0, 10.5, -1.5], 20); }; },
  // 42 — Then he put me back. And he didn't tap.
  //   Blocking: the framing of the tapping shot. Theo stands braced, hands over his ears, eyes screwed shut. Kevin's fin comes up toward the glass… hangs there (≈ 45 %)… and folds away. Theo opens one eye; the hands come down.
  //   Camera: low inside the bowl, wide, very slow push (lens 24).
  (S, cam) => { const E = ROOM(S, cam, {}); const T = theo(S, 'wince', [3.7, 0, -1.0], -14); const K = kevin(S); E.key(4, 4, 5, 1.8);
    return (t, d) => { E.update(t); swim(K, t, [-1, 5.5, -17], 0, 0.3); const tp = sml([[0, 0.1], [d * 0.3, 0.72], [d * 0.5, 0.72], [d * 0.72, 0]], t); K.userData.anim(t, { wag: 0.8, tapR: tp, look: [0.5, -0.3], squint: sm(t, d * 0.5, d * 0.8) * 0.5 });
      const T0 = d * 0.74; T.pose(ps(idle(t, 1, 1), hit([[0, { rFwd: 30, lFwd: 30, rUp: 118, lUp: 118, bob: -0.14, nod: 12 }], [T0, { rFwd: 30, lFwd: 30, rUp: 118, lUp: 118, bob: -0.14, nod: 12 }], [T0 + 0.4, { rFwd: 20, lFwd: 20, rUp: 40, lUp: 40, nod: 0 }]], t), t > T0 ? look(lookAt(T, [-1, 6, -12]), 0.5) : {})); face(T, t, [[0, 'wince'], [T0 - 0.1, 'suspicious'], [T0 + 0.5, 'confused']]);
      C(cam, t / d, [5.2, 2.6, 7.4], [4.9, 2.7, 7.0], [-1.5, 4.7, -6], [-1.5, 4.8, -6], 22); }; },
  // 43 — He just watched me. Like I was the best thing in the ocean.
  //   Blocking: (a) Kevin sinks until his chin rests on the table, fins folded, and just looks: huge soft eyes, tail barely moving, the jellyfish lamp warm on one side of his face. (b) Theo, close: he looks back. The frown goes. Something else arrives.
  //   Camera: (a) slow push on Kevin from inside (lens 32); (b) 3/4 on Theo from the glass side, slow push (lens 36). The lamp warms through the shot.
  (S, cam) => { const E = ROOM(S, cam, { lamp: 1.2 }); const T = theo(S, 'confused', [1.2, 0, 1.4], 196); const K = kevin(S); E.key(-0.5, 4.4, -2.8, 1.5, 0, 0xffd0a0, 14); E.key(6, 6, -9, 6, 1, 0xffb070, 40);
    return (t, d) => { E.update(t); const cut = d * 0.5; E.lampL.intensity = lerp(480, 640, t / d); swim(K, t, [2, lerp(5.2, 3.4, sm(t, 0, cut * 0.7)), -24], 0, 0.25); K.userData.anim(t, { wag: 0.25, fl: 0.3, look: [-0.25, -0.15], squint: 0.15 });
      T.pose(ps(idle(t, 0.7, 1), look(lookAt(T, [2, 5, -12]), 0.6), { rUp: 6, lUp: 6 })); face(T, t, [[0, 'confused'], [cut + (d - cut) * 0.3, 'blank'], [cut + (d - cut) * 0.65, 'softsmile']]);
      if (t < cut) C(cam, t / cut, [-1.4, 4.4, -2.8], [-1.0, 4.3, -4.2], [1.8, 4.8, -16.5], [1.9, 4.2, -16.5], 30); else C(cam, (t - cut) / (d - cut), [-0.6, 3.2, -4.6], [-0.2, 3.2, -4.0], [1.2, 3.7, 1.4], [1.2, 3.72, 1.4], 36); }; },
  // 44 — And I thought, he does this every day.
  //   Blocking: memory (warm faded grade): the bedroom by day, from behind the bowl. Little Kevin hangs at the glass watching Theo, who sits on the rug with his game, never looking up.
  //   Camera: over the bowl, slow push past Kevin toward the boy (lens 30).
  (S, cam) => { const E = BED(S, cam, { time: 'day', green: 0.9 }); S.userData.look = 'flash'; const T = theo(S, 'happy', [-1.6, -1.45 * TS, 0.4], -40, true); const gm = box3(S, 0.9, 0x2a2a34); gm.scale.set(1.2, 0.75, 0.14);
    return (t, d) => { E.update(t); T.pose(ps(idle(t, 1, 3), SITG, { rFwd: 62, lFwd: 62, rUp: -14, lUp: -14, nod: 22, tilt: Math.sin(t * 5) * 3 })); const a = hand(T, 'R'), b = hand(T, 'L'); gm.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.15, (a[2] + b[2]) / 2); gm.rotation.set(-0.6, -40 * D, 0);
      lil(E, t, { x: -0.4, z: 0.35, ry: -62, wag: 0.5, look: [0, -0.1], k: 0.6 }); C(cam, t / d, [9.5, 6.5, -8.5], [9.3, 6.2, -8.2], [3.6, 3.2, -5.2], [3.4, 3.1, -5.0], 30); }; },
  // 45 — He watches me through green water. And I never look back.
  //   Blocking: (a) memory: Kevin at the green glass; his eyes track something crossing the room, left to right; it doesn't stop; he sinks a little. (b) now: Theo's face in the bowl — it lands on him.
  //   Camera: (a) push in on the little fish (lens 46); (b) close-up, slow push (lens 38).
  (S, cam) => { const E = BED(S, cam, { time: 'day', green: 1 }); const R = (() => { const n0 = S.children.length; return n0; })(); E.key(4.6, 4.6, -3.4, 1.0, 0, 0xfff0d8, 10);
    return (t, d) => { E.update(t); S.userData.look = 'flash'; const lx = lerp(-0.9, 0.9, sm(t, 0.2, d * 0.6)); lil(E, t, { z: 0.35, ry: lx * 22, y: -0.25 * sm(t, d * 0.6, d), wag: 0.3, look: [lx, 0], squint: sm(t, d * 0.62, d) * 0.5, k: 0.4 });
      C(cam, t / d, [4.9, 3.9, -1.9], [5.3, 3.75, -3.1], [BW[0], BW[1] - 0.1, BW[2]], [BW[0], BW[1] - 0.15, BW[2]], 46); }; },
  // 46 — I put my hand on the glass. He put his fin on the other side.
  //   Blocking: (a) profile: Theo walks to the glass and lays his palm flat on it. (b) over his shoulder: from the other side one enormous fin comes up, slowly, and settles against the same spot (≈ 55 % of b); a soft glow where they meet.
  //   Camera: (a) side-on inside the bowl (lens 30); (b) over the shoulder toward Kevin's eye (lens 34).
  (S, cam) => { const E = ROOM(S, cam, { lamp: 1.3 }); const T = theo(S, 'sad', [2.6, 0, -3.6], 180); const K = kevin(S); const sp = sparks(S, 0xffe0a0, 40); E.key(-1, 4, -4.4, 1.5, 0, 0xffd0a0, 14); const gl = E.key(2.6, 3.2, -8.5, 0, 1, 0xffd080, 16);
    return (t, d) => { E.update(t); const cut = d * 0.45; const wk = sm(t, 0, cut * 0.6); place(T, 2.6, 0, lerp(-3.6, -6.5, wk), 180); T.pose(ps(wk < 1 ? walk(t, 1.0, 22) : idle(t, 0.7, 1), hit([[cut * 0.55, {}], [cut * 0.9, { rFwd: 92, rUp: 4, lean: 4 }]], t), { nod: -6 })); face(T, t, [[0, 'sad'], [cut + (d - cut) * 0.6, 'softsmile']]);
      const T0 = cut + (d - cut) * 0.55; swim(K, t, [-1.2, 4.9, -17.25], 0, 0.15); K.userData.anim(t, { wag: 0.3, fl: 0.2, tapL: sml([[cut * 0.8, 0], [T0, 0.985]], t), look: [0.5, -0.3], squint: 0.2 }); gl.intensity = 5 * sm(t, T0 - 0.1, T0 + 0.5); sp(t, [2.6, 3.1, -8.5], T0, 3, 1.0, 0.25);
      if (t < cut) C(cam, t / cut, [-4.6, 3.3, -4.2], [-4.0, 3.3, -4.6], [2.4, 3.2, -6.6], [2.6, 3.2, -7.0], 30); else C(cam, (t - cut) / (d - cut), [-0.8, 3.2, -11.4], [-0.5, 3.2, -11.1], [2.6, 3.5, -6.5], [2.6, 3.55, -6.5], 26); }; },
  // 47 — Sunrise. Bubbles. I woke up in my own bed.
  //   Blocking: the bedroom at sunrise: the last bubbles rise through a shaft of gold light and pop against the ceiling. (b) Theo sits bolt upright in bed, gasps, pats the duvet, the wall, his own face.
  //   Camera: (a) wide from the corner (lens 22); (b) front 3/4 close-up (lens 32).
  (S, cam) => { const E = BED(S, cam, { time: 'morning', green: 1 }); const T = theo(S, 'sleeping', [B71.bed[0], B71.bed[1] + 0.42, -3.2], 0); E.key(-1.5, 5, -1, 1.6);
    return (t, d) => { E.update(t); const cut = d * 0.45; E.bubbles(t, 1 - sm(t, 0, cut * 1.3)); lil(E, t, { z: 0.4, ry: -30, wag: 0.4 });
      if (t < cut) { supine(T, 1); T.pose({ rUp: 12, lUp: 12 }); C(cam, t / cut, [5.6, 5.6, 7.6], [5.0, 5.2, 7.0], [-1.5, 3.4, -4], [-1.8, 3.4, -4], 22); }
      else { supine(T, 0); place(T, B71.bed[0], B71.bed[1] - 1.5 * TS + 0.2, -5.4, 30); const T0 = cut; T.pose(ps(idle(t, 1, 1), SITG, hit([[T0, { lean: -30 }], [T0 + 0.3, { lean: 8, rUp: 40, lUp: 40 }], [T0 + 0.8, { rFwd: 40, lFwd: 40, lean: 4 }], [d, { rFwd: 110, rUp: -20, lean: 2 }]], t))); face(T, t, [[0, 'gasp'], [cut + 0.7, 'confused']]); faceCam(cam, (t - cut) / (d - cut), hd(T), 34, { dist: 6.0, lens: 32, side: 0.3, up: -0.35, look: -0.2 }); } }; },
  // 48 — Kevin was in his bowl, staring at me. Same as always.
  //   Blocking: (a) the bowl in the morning light: green water, and Kevin dead centre at the glass, looking straight at us. One blink. (b) Theo in bed, staring back.
  //   Camera: (a) slow push on the bowl (lens 44); (b) close on Theo (lens 34).
  (S, cam) => { const E = BED(S, cam, { time: 'morning', green: 1 }); const T = theo(S, 'stunned', [B71.bed[0], B71.bed[1] - 1.5 * TS + 0.2, -5.4], 50); E.key(4.6, 4.6, -3.4, 1.0, 0, 0xfff0d8, 10); E.key(-1.5, 5, -2, 1.5, 1);
    return (t, d) => { E.update(t); const cut = d * 0.55; lil(E, t, { x: -0.3, z: 0.45, ry: -38, wag: 0.3, blink: t > cut * 0.6 && t < cut * 0.6 + 0.2 ? 1 : 0, look: [-0.3, 0], k: 0.4 });
      T.pose(ps(idle(t, 0.6, 1), SITG, { rFwd: 30, lFwd: 30 }, look(lookAt(T, BW), 0.5))); face(T, t, [[0, 'stunned'], [cut + (d - cut) * 0.5, 'blank']]);
      if (t < cut) C(cam, t / cut, [1.8, 4.0, -3.0], [2.4, 3.9, -3.6], [BW[0], BW[1] - 0.1, BW[2]], [BW[0], BW[1] - 0.05, BW[2]], 44); else faceCam(cam, (t - cut) / (d - cut), hd(T), 50, { dist: 5.6, lens: 34, side: 0.2, up: -0.35, look: -0.1 }); }; },
  // 49 — Except now, I knew what it meant.
  //   Blocking: Theo at the dresser, nose level with the bowl. No finger this time: a small smile; Kevin wriggles so hard the water shakes.
  //   Camera: 3/4 from beside the wall, boy and bowl (lens 34), push.
  (S, cam) => { const E = BED(S, cam, { time: 'morning', green: 1 }); const T = theo(S, 'blank', TH9[0], TH9[1]); E.key(2.5, 4.5, -3.5, 1.3, 0, 0xfff0d8, 14);
    return (t, d) => { E.update(t); T.pose(ps(idle(t, 1, 1), { lean: 10, nod: 4, rUp: 8, lUp: 8 })); face(T, t, [[0, 'blank'], [d * 0.35, 'softsmile']]); const k = sm(t, d * 0.35, d * 0.6); lil(E, t, { x: 0.35, z: 0.35, ry: 45 + Math.sin(t * 9) * 14 * k, wag: 0.4 + k * 2.6, y: Math.abs(Math.sin(t * 8)) * 0.12 * k, k: 0.4 });
      C(cam, t / d, ...CAM9, 26); }; },
  // 50 — I cleaned his bowl right then, in my pajamas.
  //   Blocking: Theo scrubs the outside of the bowl in big circles with a yellow sponge; suds fly; the green clears. Kevin waits in a glass beside it, watching every stroke.
  //   Camera: same side, a little wider (lens 30).
  (S, cam) => { const E = BED(S, cam, { time: 'morning', green: 1 }); const T = theo(S, 'determined', TH9[0], TH9[1]); const sponge = box3(S, 0.5, 0xffd24a); sponge.scale.set(1.3, 0.8, 0.5); const cup = cup71(0.8, 1.7); cup.children[1].visible = false; cup.position.set(B71.bowl[0] - 2.0, B71.bowl[1], B71.bowl[2] + 0.6); S.add(cup); E.can.position.set(B71.bowl[0] - 2.2, B71.bowl[1], B71.bowl[2] - 1.3); const sp = sparks(S, 0xffffff, 40); E.key(2.5, 4.5, -3.5, 1.1, 0, 0xfff0d8, 14);
    return (t, d) => { E.update(t); E.bowl.userData.green(lerp(1, 0.05, sm(t, 0, d * 0.9))); T.pose(ps(idle(t, 1, 1), { rFwd: 80 + Math.sin(t * 10) * 14, rUp: Math.cos(t * 10) * 16, lean: 10, nod: 6, lFwd: 40 })); hold(sponge, T, 'R', 0, 0, -0.1); const h = hand(T, 'R'); sp(t, h, Math.floor(t / 0.45) * 0.45, 3, 0.6, 0.14); face(T, t, [[0, 'determined'], [d * 0.6, 'happy']]);
      E.fish.position.set(-2.0, -B71.bowlR * 0.39 + 0.85 + Math.sin(t * 2) * 0.05, 0.6); E.fish.rotation.y = 60 * D; E.fish.userData.anim(t, { wag: 1.2, look: [0.6, 0] });
      C(cam, t / d, [0.4, 4.0, -3.4], [0.7, 3.95, -3.6], [6.2, 3.6, -5.9], [6.2, 3.6, -5.9], 22); }; },
  // 51 — I bought him a castle. A big one.
  //   Blocking: the bowl, crystal clear, with a castle that fills half of it. Kevin does laps round the tower and shoots out through the arch; Theo's grin swims in the glass behind.
  //   Camera: push in on the bowl (lens 42).
  (S, cam) => { const E = BED(S, cam, { time: 'day', green: 0, castle: true }); const T = theo(S, 'cheerful', [2.5, 0, -5.6], 62, true); E.key(4.6, 4.6, -3.4, 1.1, 0, 0xfff0d8, 10);
    return (t, d) => { E.update(t); const a = t * 3.4; lil(E, t, { x: 0.25 + Math.cos(a) * 0.72, z: -0.3 + Math.sin(a) * 0.72, y: Math.sin(a * 0.5) * 0.25, ry: -a / D + 180, wag: 2.6, squint: 0.5, k: 0 }); T.pose(ps(idle(t, 1, 1), { lean: 12, nod: 4, rUp: 14, lUp: 14 })); face(T, t, [[0, 'cheerful'], [d * 0.5, 'beam']]);
      C(cam, t / d, [5.0, 4.0, -1.8], [5.3, 3.9, -2.7], [BW[0] - 0.2, BW[1], BW[2]], [BW[0] - 0.1, BW[1] + 0.05, BW[2]], 42); }; },
  // 52 — I feed him every morning. A normal amount.
  //   Blocking: Theo holds the FISH FOOD can over the bowl and taps out exactly three flakes (0.5, 0.8, 1.1 s). Kevin rises to meet each one. Theo screws the lid back on with enormous restraint.
  //   Camera: 3/4 from the wall side, boy over bowl (lens 34).
  (S, cam) => { const E = BED(S, cam, { time: 'morning', green: 0, castle: true }); const T = theo(S, 'happy', TH9[0], TH9[1]); const fl = [0.5, 0.8, 1.1].map((t0, i) => { const m = box3(S, 0.09, [0xffb84a, 0xff6a6a, 0x8ad86a][i]); m.scale.set(1, 0.3, 1); return [m, t0, (i - 1) * 0.2]; }); E.key(2.5, 4.5, -3.5, 1.3, 0, 0xfff0d8, 14);
    return (t, d) => { E.update(t); const tk = Math.max(...[0.5, 0.8, 1.1].map(t0 => { const u = (t - t0 + 0.08) / 0.16; return u > 0 && u < 1 ? Math.sin(u * Math.PI) : 0; })); T.pose(ps(idle(t, 1, 1), { rFwd: 96, rUp: 22 + tk * 8, lean: 12, nod: 10, bob: -0.05 })); hold(E.can, T, 'R', -0.3, 0, -0.15); E.can.rotation.set(-2.0 + tk * 0.3, 0, 0); face(T, t, [[0, 'happy'], [1.5, 'proud']]);
      const top = B71.bowl[1] + B71.bowlR * 0.39 + B71.bowlR * 1.4, sur = BW[1] + 0.6; fl.forEach(([m, t0, dx]) => { const u = clamp01((t - t0) / 0.5); m.visible = t > t0 && u < 1; m.position.set(BW[0] + dx, lerp(top + 0.5, sur, u), BW[2] + 0.15); m.rotation.y = t * 9; }); const eat = Math.max(...[0.5, 0.8, 1.1].map(t0 => { const u = (t - t0 - 0.3) / 0.35; return u > 0 && u < 1 ? Math.sin(u * Math.PI) : 0; }));
      lil(E, t, { x: 0.2, z: 0.3, y: 0.35 + eat * 0.25, ry: 45, wag: 1.6, open: eat, k: 0.3 }); E.fish.rotation.x = -0.5;
      C(cam, t / d, [0.5, 4.2, -3.5], [0.9, 4.15, -3.7], [6.6, 3.9, -5.85], [6.6, 3.9, -5.85], 26); }; },
  // 53 — And I have not tapped since.
  //   Blocking: the tapping shot again: Theo's finger comes up to the glass (Kevin flinches) — stops a hair short (≈ 40 %) — opens into a wave instead. Kevin un-flinches and waves a fin back.
  //   Camera: 3/4 from beside the wall (lens 34), small push.
  (S, cam) => { const E = BED(S, cam, { time: 'day', green: 0, castle: true }); const T = theo(S, 'happy', TH9[0], TH9[1], true); E.key(2.5, 4.5, -3.5, 1.3, 0, 0xfff0d8, 14);
    return (t, d) => { E.update(t); const T0 = d * 0.32; T.pose(ps(idle(t, 1, 1), hit([[0, { rFwd: 30 }], [T0 - 0.08, { rFwd: 86, lean: 10 }], [T0 + 0.3, { rFwd: 40, rUp: 96, lean: 4 }]], t), t > T0 + 0.3 ? { rUp: Math.sin(t * 10) * 12 } : {})); face(T, t, [[0, 'mischief'], [T0, 'softsmile'], [T0 + 0.5, 'cheerful']]);
      const fr = sm(t, 0.1, T0 - 0.1) * (1 - sm(t, T0 + 0.1, T0 + 0.5)); lil(E, t, { x: 0.35 - fr * 0.25, z: 0.35 - fr * 0.25, ry: 45, wag: 0.4 + (1 - fr), squint: fr, tapL: t > T0 + 0.3 ? 0.55 + Math.sin(t * 10) * 0.3 : 0, k: 0.4 });
      C(cam, t / d, ...CAM9, 26); }; },
  // 54 — A year went by. Swap Night again.
  //   Blocking: Maple Court under the banner and the moon; the clock post swings to twelve; the dog trots by again, walking his man, this time in a party hat.
  //   Camera: low under the banner, craning up toward the moon (lens 24). Sky ≥ 50 %.
  (S, cam) => { const E = MAPLE(S, cam, [-6, 10]); const man = mk(S, { ...WALKED, outfit: [['partyhat', {}]] }, 'walked', 'beam', [0, 0.24, 9.6], -90); const dog = dog71(); dog.scale.setScalar(1.35); dog.rotation.y = -90 * D; S.add(dog); const L = leash71(S, 0xe8342a); E.key(-8, 5, 18, 2.2, 0, 0xffe2c0, 34);
    return (t, d) => { E.update(t); E.clock(11.9 + 0.1 * ramp(t, 0.2, d * 0.7)); const x = 4 - t * 3.3; place(man, x, 0.24, 9.6, -90); man.pose(ps(walk(t, 1.05, 30), { nod: -6 })); dog.position.set(x + 6.2, 0.24, 9.6); dog.userData.anim(t, { walk: 1, wag: 1 }); const n = hw(man, -0.95); L.set(dog.userData.mouth(), [n[0] + 0.5, n[1], n[2]], 0.5, 0.07);
      C(cam, t / d, [1, 1.4, 34], [0, 2.2, 33], [0, 8, 12], [-0.5, 10, 10], 20); }; },
  // 55 — This time, I packed a snack.
  //   Blocking: Theo sits on the edge of his bed in pyjamas and a backpack, a sandwich held up like a trophy, grinning as the bubbles start to climb past him.
  //   Camera: front 3/4, push in (lens 32).
  (S, cam) => { const E = BED(S, cam, { time: 'night', green: 0, castle: true }); const T = theoPack(S, 'eager', [-2.9, B71.bed[1] - 1.5 * TS, -2.6], 78); const sw = box3(S, 0.7, 0xf2d8a0); sw.scale.set(1, 0.36, 1); const lt = box3(S, 0.74, 0x6ac84a); lt.scale.set(1, 0.08, 1); E.key(0.5, 4.6, 0.5, 1.6); const glow = E.key(BW[0], BW[1], BW[2] + 0.6, 2, 1, 0xff9a3a, 22);
    return (t, d) => { E.update(t); E.bubbles(t, sm(t, 0, d * 0.9)); T.pose(ps(idle(t, 1, 1), SITG, hit([[0, { rFwd: 40 }], [0.4, { rUp: 132, rFwd: 16, bob: 0.06 }]], t), { lFwd: 20 })); hold(sw, T, 'R', 0.25); lt.position.copy(sw.position); face(T, t, [[0, 'eager'], [d * 0.6, 'cheese']]); lil(E, t, { z: 0.4, ry: -40, wag: 2 });
      faceCam(cam, t / d, hd(T, 0.2), 60, { dist: 7.0, lens: 32, side: 0.4, up: -0.35, look: 0.1 }); }; },
  // 56 — Kevin was ready, too.
  //   Blocking: Kevin at the glass in a party hat, wriggling, eyes sliding sideways to something he's hiding behind his fin.
  //   Camera: from inside, low angle on the huge face (lens 28).
  (S, cam) => { const E = ROOM(S, cam, { lamp: 1.2 }); const K = kevin(S); const hat = new THREE.Mesh(new THREE.ConeGeometry(1.6, 3.6, 16), std({ color: 0xf24a8a, roughness: 0.5 })); K.add(hat); hat.position.set(0, 7.2, 1.5); hat.rotation.x = 0.2; E.key(2, 8, -8, 6, 0, 0xfff0d8, 40);
    return (t, d) => { E.update(t); swim(K, t, [2, 5.4, -25], Math.sin(t * 5) * 5, 0.5); K.userData.anim(t, { wag: 2.4, look: [sml([[0, -0.3], [d * 0.5, 0.9], [d, -0.3]], t), -0.3], squint: 0.5, tapR: 0.2 }); C(cam, t / d, [-1.4, 4.4, -3.2], [-1.1, 4.7, -4.4], [1.8, 6.6, -17.5], [1.9, 6.7, -17.5], 26); }; },
  // 57 — He'd gotten me a present.
  //   Blocking: a red parcel with a gold ribbon comes down through the open top of the bowl on a string (lands ≈ 45 %, squash + bounce) right in front of Theo, who looks from it up to Kevin and back.
  //   Camera: inside the bowl, medium wide, slight low angle (lens 24).
  (S, cam) => { const E = ROOM(S, cam, { lamp: 1.2, lid: 1.6 }); const T = theoPack(S, 'ooh', [-0.4, 0, 0.4], 24); const K = kevin(S); const g = giftOf(S, 2.3); const L = leash71(S, 0xf4f0e6); E.key(3, 4, 7, 1.5);
    return (t, d) => { E.update(t); const T0 = d * 0.45; const y = t < T0 ? lerp(13, 0, (t / T0) ** 1.6) : 0; g.position.set(2.8, y, 2.2); const q = t > T0 ? Math.exp(-(t - T0) * 7) * Math.sin((t - T0) * 20) * 0.2 : 0; g.scale.set(1 + q, 1 - q, 1 + q); L.set([2.8, y + 2.6, 2.2], [2.4, 13.5, 1.7], 0, 0.04); L.mesh.visible = t < T0 + 0.3;
      swim(K, t, [2.5, 10.5, -20.5], 0, 0.4); K.rotation.x = 0.3; K.userData.anim(t, { wag: 2, look: [-0.2, -0.7], squint: 0.6 }); T.pose(ps(idle(t, 1, 1), look(lookAt(T, t < T0 ? [2.8, y + 1, 2.2] : t < T0 + 0.7 ? [2, 9, -10] : [2.8, 1.5, 2.2]), 0.8), hit([[T0, {}], [T0 + 0.3, { rUp: 40, lUp: 40 }]], t))); face(T, t, [[0, 'ooh'], [T0 + 0.2, 'sparkle']]);
      C(cam, t / d, [4.6, 2.2, 7.0], [4.2, 2.4, 6.6], [0, 3.6, 1.0], [0, 3.4, 1.4], 24); }; },
  // 58 — A leash.
  //   Blocking: Theo holds it up between finger and thumb: a red leash with a little collar swinging on the end. His face does nothing at all.
  //   Camera: front close-up, tiny push (lens 34).
  (S, cam) => { const E = ROOM(S, cam, { lamp: 1.2, lid: 1.6 }); const T = theoPack(S, 'unimpressed', [0.4, 0, 2.6], 6); const L = leash71(S, 0xe8342a); const col = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.09, 6, 16), std({ color: 0xe8342a })); S.add(col); E.key(2.5, 4, 7, 1.5);
    return (t, d) => { E.update(t); T.pose(ps(idle(t, 0.5, 1), { rUp: 96, rFwd: 34 })); const h = hand(T, 'R'); const sw = Math.sin(t * 5) * 0.25; L.set([h[0], h[1], h[2]], [h[0] + sw, h[1] - 1.5, h[2] + 0.1], -0.1, 0.05); col.position.set(h[0] + sw * 1.2, h[1] - 1.9, h[2] + 0.1); col.rotation.z = sw; face(T, t, [[0, 'unimpressed']]);
      faceCam(cam, t / d, hd(T), 6, { dist: 5.6, lens: 34, side: -0.4, up: -0.35, look: -0.2 }); }; },
  // 59 — Best walk of my life.
  //   Blocking: the reef town at first light: Kevin cruises down the street in his party hat with a leash in his mouth and Theo's bubble bobbing along on the end of it; they pass the crab and his fisherman going the other way. (b) Theo in the bubble, arms out, beaming; Kevin's eye above him.
  //   Camera: (a) wide tracking (lens 24); (b) close on Theo's face — the last frame (lens 34).
  (S, cam) => { const E = REEF(S, cam, [0, 30], { dawn: true }); const K = kevin(S, [0, 0, 0], 90, 6); const hat = new THREE.Mesh(new THREE.ConeGeometry(1.6, 3.6, 16), std({ color: 0xf24a8a, roughness: 0.5 })); K.add(hat); hat.position.set(0, 7.2, 1.5); const T = theoPack(S, 'beam', [0, 0, 0], 30); const B = inBubble(S, T); const L = leash71(S, 0xe8342a); const cr = crab71(4.2); S.add(cr); const Fm = mk(S, FISHER, 'fisher', 'happy', [0, 0, 0], 0); const B2 = inBubble(S, Fm, 3.6); const L2 = leash71(S, 0xffd24a); E.key(0, 34, 60, 9, 0, 0xfff0d8, 60);
    return (t, d) => { E.update(t); const cut = d * 0.5; const x = -20 + t * 7; swim(K, t, [x, 36, 26], t < cut ? 90 : 58, 0.3); K.userData.anim(t, { wag: 1.6, squint: 0.5, look: [0.6, -0.4] }); const bx = x - 6, by = 24 + Math.sin(t * 2.2) * 0.7, bz = 38; B.U(bx, by, bz, t, cam); T.pose(ps(idle(t, 1, 1), { rUp: 96 + Math.sin(t * 4) * 10, lUp: 96 - Math.sin(t * 4) * 10 })); L.set(K.userData.mouth(), [bx, by + 3.3, bz], 2.5, 0.12); face(T, t, [[0, 'beam'], [cut, 'cheerful'], [cut + (d - cut) * 0.55, 'gleeful']]);
      const cx = 34 - t * 5; cr.position.set(cx, 0, 16); cr.rotation.y = -14 * D; cr.userData.anim(t, { walk: 1 }); B2.U(cx - 14, 9.5 + Math.sin(t * 2.4) * 0.6, 19, t, cam); Fm.pose(ps(idle(t, 1, 1), WAVE(t))); L2.set(cr.userData.claw('R'), [cx - 14 + 3.2, 8.8, 19], 1.2, 0.16);
      if (t < cut) C(cam, t / cut, [x + 10, 20, 82], [x + 12, 21, 78], [x - 2, 29, 30], [x - 1, 29, 30], 24); else faceCam(cam, (t - cut) / (d - cut), [bx, by - 2.25 * TS + 4.64 * TS, bz], 30, { dist: 6.6, lens: 34, side: 0.4, up: -0.35, look: -0.1 }); }; },
];
