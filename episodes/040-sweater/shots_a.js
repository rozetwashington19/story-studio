// Episode 040 (My Whole Town Got a Sweater) — lines 2–23: the rule, Greta + the pink turtleneck, the three clues, the stake-out at the rinks, the needles, the yarn ride, the cave.
import * as THREE from 'three';
import { POSES, SIT, idle, walk, run, D, camPath as C, seg, hit, track, talk, lookAt, anticipate, pinky, std, purl40, PURL40, cave40, CAVE40, shop40, SHOP40, yarn40, needle40, sheep40, mag40, board40, specs40 } from '../../engine/kit.js';
import { greta, shep, town, ps, ramp, sm, lerp, headOf, place, faceCam, hd, allow, hold, hn, lin, sml, shake, look, face, clamp01, V, v3, spots, mob, yIdle, yak, yp } from './common.js';

export const W = (S, cam, o = {}) => { const E = purl40(S, o); cam.far = 2600; return E; };
export const CV = (S, cam, o = {}) => { const E = cave40(S, o); cam.far = 2000; return E; };
// Nana knitting in her chair
export const KNIT = (t, k = 1) => ({ ...yIdle(t), rFwd: 18, lFwd: 18, rUp: -6, lUp: -6, rEl: 74 + Math.sin(t * 9) * 5 * k, lEl: 74 - Math.sin(t * 9) * 5 * k, rWr: Math.sin(t * 9) * 8 * k, lWr: -Math.sin(t * 9) * 8 * k, nod: 16, squint: 0.8, eyeY: -0.5 });
export const nCam = (cam, p, N, { dist = 95, lens = 26, up = 0, side = 0, push = 5, lk = 0 } = {}) => { const h = N.face(); C(cam, p, [h.x + side, h.y + up, h.z + dist], [h.x + side * 0.9, h.y + up, h.z + dist - push], [h.x, h.y + lk, h.z], [h.x, h.y + lk, h.z], lens); };
const slab = (S, [w, h, d], col) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), std({ color: col, roughness: 0.7 })); m.castShadow = true; S.add(m); return m; };
const mid = (A) => { const a = pinky(A, 'R'), b = pinky(A, 'L'); return [(a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2]; };
const cup = (S) => { const g = new THREE.Group(); S.add(g); const m = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.22, 0.5, 12), std({ color: 0xf2ead8, roughness: 0.4 })); m.castShadow = true; g.add(m); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.04, 12), std({ color: 0x5a3018 })); c.position.y = 0.24; g.add(c); return g; };
const strideX = (i) => (i % 2 ? 1 : -1);

export const SHOTS_A = [
  // 2 — "In this world, something knits sweaters onto everything we own."
  //   Blocking: golden hour in the square. (a) tight on the stone founder's striped scarf and pom-pom hat, the tail flapping; the camera pulls back fast across the square past townsfolk walking both ways —
  //   every house, the church, the bus and the fire truck wear a sweater. (b) SCALE: high and wide over the camera-side roofs: the whole knitted town under Mount Purl, the cave glowing near the top.
  //   Camera: (a) lens 30→22 pull-back; (b) lens 22 crane up.
  (S, cam) => { const E = W(S, cam, { at: [0, 0], area: 70 }); const Q = mob(S, [...Array(12)].map((_, i) => [-22 + i * 4.2, 1 + (i % 4) * 2.6, i * 1.3]), 7); E.key(8, 8, 1, 0.6);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t);
      Q.update(t, (i, tt, p, ph) => { const dir = strideX(i); return { x: p.x + dir * tt * 2.4, z: p.z, ry: dir * Math.PI / 2, bob: Math.abs(Math.sin(tt * 5.5 + ph)) * 0.1, armR: Math.sin(tt * 5.5 + ph) * 28, armL: -Math.sin(tt * 5.5 + ph) * 28 }; });
      if (k === 0) C(cam, q, [8.9, 7.6, 0.2], [3, 8.5, 27], [8, 7.3, -5], [4, 8, -22], 30, 22); else C(cam, q, [-6, 30, 74], [-4, 35, 82], [2, 34, -30], [2, 46, -30], 22); }; },
  // 3 — "The mailbox got mittens. The fire truck got a cardigan."
  //   Blocking: (a) the mail carrier holds a letter out to the mailbox; the mailbox's mitten waves at him; he flinches, then waves back. (b) the fire chief in front of her truck — mustard cardigan, three big buttons —
  //   jerks a thumb at it and shrugs. Camera: (a) medium, lens 22 push; (b) side-on wide, lens 18.
  (S, cam) => { const E = W(S, cam, { at: [-15, -6], area: 64 }); const M0 = town(S, 0, 'eyebrow', [-2.2, 0, -12.2], -6), F = town(S, 1, 'unimpressed', [-52.5, 0, 9.6], 14); const lt = slab(S, [0.7, 0.45, 0.04], 0xfaf6ea); E.key(-3.5, 5, -6, 0.7); E.key(-52, 5, 16, 0.7, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.46]); E.update(t); const tb = t - d * 0.46;
      M0.pose(ps(idle(t), hit([[0, { rUp: 20 }], [0.3, { rUp: 62, turn: -34 }], [0.62, { rUp: 40, lean: -8, turn: -40 }], [0.95, { rUp: 30, lUp: 120, turn: -30 }]], t), t > 0.9 ? { lUp: Math.sin(t * 14) * 16 } : {})); face(M0, t, [[0, 'eyebrow'], [0.5, 'whoa'], [0.92, 'happy']]); hold(lt, M0, 'R', [-0.3, 0, 0.1]);
      if (E.mits[1]) E.mits[1].rotation.z = 0.9 + sm(t, 0.3, 0.5) * (1.3 + Math.sin(t * 15) * 0.4);
      F.pose(ps(idle(t), { rFwd: 0 }, hit([[d * 0.46, { rUp: 30, lUp: 30 }], [d * 0.46 + 0.35, { rUp: 66, rFwd: -24, turn: 40, lUp: 30 }], [d * 0.46 + 0.8, { rUp: 52, lUp: 52, rFwd: 14, lFwd: 14, turn: 0, tilt: 6 }]], t))); face(F, t, [[0, 'unimpressed'], [d * 0.46 + 0.8, 'flat']]);
      if (k === 0) C(cam, q, [-3.4, 3.9, -0.8], [-3.7, 3.7, -2.6], [-4, 3.4, -12.3], [-4, 3.4, -12.3], 22); else C(cam, q, [-54, 5.2, 29], [-54, 4.8, 26.5], [-54, 3.6, 3], [-54, 3.6, 3], 20); }; },
  // 4 — "Nobody knows who. Nobody asks. They're free."
  //   Blocking: outside the tea room in its striped sweater. (a) the neighbour points up at the knitted wall, then gives the biggest shrug in town; the old lady beside him nods along. (b) close on the old lady:
  //   she holds up the paper tag that hangs from every sleeve — FREE — with a smug little smile. Camera: (a) two-shot, lens 22; (b) lens 34.
  (S, cam) => { const E = W(S, cam, { at: [-37, -8], area: 56 }); const A = town(S, 3, 'happy', [-40.4, 0, -9.6], 14), B = town(S, 4, 'cheerful', [-33.6, 0, -9.6], -14); const tag = board40(S, ['FREE'], [0.9, 0.56], [0, 0, 0], 0, { bg: '#f6f2e4', fg: '#c8281e' }); E.key(-37, 5, -2, 0.8);
    return (t, d) => { const [k, q] = seg(t, d, [0.52]); E.update(t);
      A.pose(ps(idle(t), hit([[0.05, {}], [0.35, { rUp: 110, rFwd: -10, turn: 30 }], [0.85, { rUp: 110, turn: 30 }], [1.15, { rUp: 56, lUp: 56, rFwd: 16, lFwd: 16, tilt: 7, bob: 0.1 }], [1.6, { rUp: 50, lUp: 50, rFwd: 14, lFwd: 14 }]], t))); face(A, t, [[0, 'happy'], [1.0, 'eyebrow'], [1.3, 'chill']]);
      B.pose(ps(idle(t, 1, 3), k === 0 ? ps(look(lookAt(B, hd(A))), { nod: Math.sin(t * 6) * 5 }) : hit([[d * 0.52, { lFwd: 20 }], [d * 0.52 + 0.3, { lFwd: 46, lUp: 62, tilt: 6 }]], t))); face(B, t, [[0, 'cheerful'], [d * 0.52 + 0.25, 'smug']]); hold(tag, B, 'L', [0, 0.45, 0.1]); tag.visible = k === 1; tag.rotation.y = -14 * D;
      if (k === 0) C(cam, q, [-36.6, 4.8, 6.5], [-36.8, 4.6, 4.6], [-37, 4.3, -10], [-37, 4.4, -10], 22); else faceCam(cam, q, hd(B), -14, { dist: 5.8, lens: 34, side: 0.9, push: 0.6 }); }; },
  // 5 — "I'm Greta. I sell sweaters. So I asked."
  //   Blocking: inside GRETA'S KNITS — full shelves, SALE 90% OFF, nobody in. (a) Greta behind her counter, arms folded, deadpan; on "I sell sweaters" she opens both arms at the unsold stock.
  //   (b) close-up: she brings a magnifying glass up beside her eye and narrows it at us. Camera: (a) push-in from the door, lens 24; (b) lens 36.
  (S, cam) => { const E = shop40(S); S.userData.creep = 0; const A = greta(S, 'flat', [4, 0, -5.1], 0); const mg = mag40(S, 1.3); E.key(4, 5.6, 2.5, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.6]); E.update(t); const c = d * 0.6;
      A.pose(ps(idle(t), k === 0 ? hit([[0, { rFwd: 44, lFwd: 44, rUp: -26, lUp: -26 }], [0.75, { rFwd: 44, lFwd: 44, rUp: -26, lUp: -26 }], [1.05, { rUp: 64, lUp: 64, rFwd: 18, lFwd: 18, tilt: 4 }], [1.6, { rUp: 54, lUp: 58, rFwd: 14, lFwd: 14 }]], t) : hit([[c, { rFwd: 10 }], [c + 0.3, { rFwd: 106, rUp: 14, tilt: -6 }], [c + 0.7, { rFwd: 100, rUp: 12, tilt: -4, lean: 4 }]], t)));
      face(A, t, [[0, 'flat'], [0.95, 'unimpressed'], [c, 'eyebrow'], [c + 0.45, 'determined']]); hold(mg, A, 'R', [0, 0.2, 0.15]); mg.visible = k === 1;
      if (k === 0) C(cam, q, [2.4, 5.4, 13], [3.2, 5.1, 9.2], [4, 4.5, -5], [4, 4.6, -5], 24); else faceCam(cam, q, hd(A), 0, { dist: 5.8, lens: 36, side: 0.5, push: 0.6 }); }; },
  // 6 — "Then one morning, my shop woke up in a turtleneck."
  //   Blocking: morning. (a) Greta strolls to work past her own shop with a mug, glances left — and stops dead. (b) SCALE: low and wide from behind her: GRETA'S KNITS is wearing a pink turtleneck from the
  //   doorstep to the chimney, sleeves hanging to the snow; the mug drops. Camera: (a) 3/4 close-up tracking, lens 34; (b) lens 18 from the snow.
  (S, cam) => { const E = W(S, cam, { time: 'morning', shop: 'pink', at: [-14, -8], area: 56 }); const A = greta(S, 'chill', [-18, 0, -3], 90); const mg = cup(S); E.key(-12, 5, -8, 0.7);
    return (t, d) => { const [k, q] = seg(t, d, [0.45]); E.update(t); const w = sm(t, 0, d * 0.3), tb = t - d * 0.45;
      if (k === 0) { place(A, lerp(-17.5, -13.4, w), 0, -3, 90); A.pose(ps(w < 1 ? walk(t, 1.0, 24) : idle(t), { rFwd: 62, rUp: -8 }, hit([[d * 0.22, {}], [d * 0.33, { turn: 64, lean: -6 }]], t))); face(A, t, [[0, 'chill'], [d * 0.31, 'gasp']]); hold(mg, A, 'R', [0, 0.1, 0.2]); mg.rotation.set(0, 0, 0); }
      else { place(A, -12.4, 0, -3.5, 180); A.pose(ps(idle(t), hit([[d * 0.45, { rFwd: 62, rUp: -8, nod: -14 }], [d * 0.45 + 0.3, { rFwd: 16, rUp: 34, lUp: 34, nod: -24, lean: -8 }]], t))); const f = Math.max(0, tb - 0.15); mg.position.set(-13.4, Math.max(0.3, 3.3 - f * f * 22), -4.3); mg.rotation.set(f * 9, 0, f * 5); }
      if (k === 0) C(cam, q, [-9.6, 4.9, -8.8], [-9.2, 4.8, -8.4], [-16, 4.6, -3], [-13.2, 4.6, -3], 34); else C(cam, q, [-13.2, 1.3, 9.5], [-13.4, 1.6, 7.4], [-15, 8.5, -22], [-15, 9.6, -22], 18); }; },
  // 7 — "Pink. With a reindeer on it. I couldn't find the door."
  //   Blocking: (a) push in on the knitted reindeer, red nose and all. (b) Greta in front of it, arms folded, the face of a professional. (c) she pats her way along the wall of wool, hand over hand,
  //   looking for a door that isn't there, then turns to us and throws her arms out. Camera: (a) lens 30; (b) close-up, lens 34; (c) 3/4 wide along the wall, lens 26.
  (S, cam) => { const E = W(S, cam, { time: 'morning', shop: 'pink', at: [-14, -10], area: 50 }); const A = greta(S, 'grumpy', [-15, 0, -12.4], 0); E.key(-13, 5, -6.5, 0.8);
    return (t, d) => { const [k, q] = seg(t, d, [0.27, 0.52]); E.update(t); const tc = t - d * 0.52; A.root.visible = k > 0;
      if (k === 0) C(cam, q, [-15, 5.8, 0], [-15, 5.3, -7], [-15, 5.2, -16], [-15, 5.2, -16], 30);
      else if (k === 1) { place(A, -15, 0, -12.4, 0); A.pose(ps(idle(t), { rFwd: 44, lFwd: 44, rUp: -26, lUp: -26 })); face(A, t, [[0, 'grumpy'], [d * 0.42, 'unimpressed']]); faceCam(cam, q, hd(A), 0, { dist: 6, lens: 34, side: 0.7 }); }
      else { const turnK = sm(tc, 1.05, 1.4); place(A, sml([[0, -12.4], [0.55, -14.0], [1.05, -15.6]], tc), 0, -13.3, lerp(180, 34, turnK)); const pat = 1 - turnK;
        A.pose(ps(idle(t), { rFwd: (84 + Math.sin(t * 11) * 16) * pat, lFwd: (84 - Math.sin(t * 11) * 16) * pat, rUp: 12, lUp: 12, bob: Math.abs(Math.sin(t * 11)) * 0.06 * pat }, turnK > 0 ? hit([[d * 0.52 + 1.05, {}], [d * 0.52 + 1.4, { rUp: 58, lUp: 58, rFwd: 16, lFwd: 16, tilt: 6 }]], t) : {})); face(A, t, [[0, 'grumpy'], [d * 0.52 + 1.15, 'frazzled']]);
        C(cam, q, [-6, 4.7, -5.2], [-6.8, 4.4, -6.2], [-14.4, 3.8, -14.6], [-14.8, 4.0, -14.2], 26); } }; },
  // 8 — "So I went looking for clues."
  //   Blocking: Greta marches across the square, magnifying glass up, chin forward. Camera: low 3/4 tracking shot ahead of her, lens 30.
  (S, cam) => { const E = W(S, cam, { at: [-4, 3], area: 50 }); const A = greta(S, 'determined', [-8, 0, 2], 62); const mg = mag40(S, 1.3); E.key(-2, 5, 9, 0.6);
    return (t, d) => { E.update(t); const u = t / d; const x = -8 + u * 3.9, z = 2 + u * 2.1; place(A, x, 0, z, 62); A.pose(ps(walk(t, 1.15, 26), { rFwd: 96, rUp: 12, lean: 8 })); hold(mg, A, 'R', [0, 0.3, 0.1]);
      C(cam, u, [x + 6.4, 2.6, z + 8.4], [x + 6.0, 2.8, z + 7.6], [x + 0.4, 4.2, z], [x + 0.4, 4.3, z], 30); }; },
  // 9 — "Clue one. The yarn was as thick as a fire hose."
  //   Blocking: a strand of pink yarn lies right across the square. (a) Greta heaves a loop of it up to her waist with both arms — it is heavy. (b) SCALE: from behind her, the strand runs on between the
  //   houses, past the clock tower and all the way up Mount Purl to the glowing cave; the camera tilts up after it. Camera: (a) medium, lens 28; (b) lens 20 tilt.
  (S, cam) => { const E = W(S, cam, { at: [-2, -2], area: 60 }); const A = greta(S, 'eyebrow', [-4, 0, -2], 8); const Y = yarn40(S, { r: 0.36, seg: 60 }); E.key(-3, 5, 6, 0.7);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const lift = hn([[0.25, 0], [0.8, 1], [1.1, 0.92]], t);
      if (k === 0) { place(A, -4, 0, -2, 8); A.pose(ps(idle(t), { rFwd: 30 + 44 * lift, lFwd: 30 + 44 * lift, rUp: 8, lUp: 8, lean: 14 - 22 * lift, bob: -0.3 + 0.3 * lift })); face(A, t, [[0, 'eyebrow'], [0.4, 'wince'], [1.0, 'stunned']]); }
      else { place(A, -4, 0, -2, 172); A.pose(ps(idle(t), { rFwd: 74, lFwd: 74, rUp: 8, lUp: 8, lean: -8, nod: -lerp(0, 26, sm(q, 0.1, 0.8)) })); }
      const [hx, hy, hz] = mid(A); Y.set(k === 0 ? [[-26, 0.5, 3], [-14, 0.5, 0.5], [-7.5, 0.7, -0.4], [hx - 1.5, hy - 0.2, hz], [hx + 1.5, hy - 0.2, hz], [1.5, 0.7, -5], [-2.5, 0.8, -12]] : [[-22, 0.5, 7], [-9, 0.5, 2.5], [hx + 1.4, hy - 0.2, hz], [hx - 1.4, hy - 0.2, hz], [-2, 0.7, -7.5], [-2.5, 0.8, -12]]);
      if (k === 0) C(cam, q, [-1.4, 3.4, 9], [-2.2, 3.6, 7.4], [-4, 3.6, -2], [-4, 3.7, -2], 28); else C(cam, q, [-8, 2.0, 7.5], [-7.4, 2.5, 6.4], [-3, 5, -12], [1, 110, -350], 20); }; },
  // 10 — "Clue two. Every sheep on the hill had been shaved."
  //   Blocking: the sheep hill, golden hour. (a) seven bald pink sheep huddle behind the fence, shivering in the snow, one tuft of wool left on each head; Greta leans on the rail and stares. (b) close on one sheep:
  //   teeth chattering, it looks straight at us and sneezes. Camera: (a) over Greta's shoulder, lens 22; (b) lens 36 at sheep height.
  (S, cam) => { const E = W(S, cam, { at: [-142, -8], area: 56 }); if (E.mit) E.mit.visible = false; const SP = [[-146, -12], [-142, -13.5], [-138.5, -11.5], [-144.5, -16.5], [-140, -17.5], [-135.5, -15.5], [-149.5, -16]].map(([x, z], i) => { const s = sheep40(S, { seed: i + 1 }); s.g.position.set(x, 0, z); s.g.rotation.y = (i % 3 - 1) * 0.25; return s; });
    const A = greta(S, 'eyebrow', [-134.8, 0, -3.4], 200); E.key(-142, 4, -7, 0.5);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const tb = t - d * 0.5; SP.forEach((s, i) => s.pose({ shiver: 1, t, nod: Math.sin(t * 1.3 + i) * 4 + (i === 1 && k === 1 ? hn([[0.7, 0], [0.95, -18], [1.1, 22], [1.4, 0]], tb) : 0), turn: Math.sin(t * 0.9 + i * 2) * 8 * (i === 1 && k === 1 ? 0 : 1), hop: i === 1 && k === 1 ? Math.sin(clamp01((tb - 0.95) / 0.3) * Math.PI) * 0.5 : 0 }));
      A.pose(ps(idle(t), hit([[0.3, {}], [0.7, { rFwd: 34, lFwd: 34, lean: 8, nod: 6 }]], t)));
      if (k === 0) C(cam, q, [-131, 5.3, 9], [-132.4, 4.9, 6.6], [-142, 2.4, -13], [-142, 2.4, -13], 22); else C(cam, q, [-141.0, 3.2, -4.6], [-141.4, 3.3, -5.6], [-142, 3.5, -11.2], [-142, 3.5, -11.2], 34); }; },
  // 11 — "'They came at night,' said the farmer. 'Very gentle. Left a tip.'"
  //   Blocking: at the fence. (a) the old shepherd, thumb over his shoulder at his naked flock, tells it like the weather; Greta, arms folded, narrows her eyes. (b) close on the shepherd: he holds up a finger —
  //   and smiles at the memory of the tip. Camera: (a) two-shot, lens 20; (b) lens 36.
  (S, cam) => { const E = W(S, cam, { at: [-140, -4], area: 56 }); if (E.mit) E.mit.visible = false; const SP = [[-144.5, -11], [-139, -12.5], [-134, -11]].map(([x, z], i) => { const s = sheep40(S, { seed: i + 4 }); s.g.position.set(x, 0, z); s.g.rotation.y = (i - 1) * 0.3; return s; });
    const F = shep(S, 'chill', [-141, 0, -2.4], 24), A = greta(S, 'eyebrow', [-135.4, 0, -2.2], -62); E.key(-138, 5, 6, 0.7);
    return (t, d) => { const [k, q] = seg(t, d, [0.42]); E.update(t); const c = d * 0.42; SP.forEach((s, i) => s.pose({ shiver: 1, t, turn: Math.sin(t + i) * 10 }));
      F.pose(ps(idle(t), talk(t), k === 0 ? ps(look(lookAt(F, hd(A))), hit([[0.2, {}], [0.6, { lUp: 74, lFwd: -22 }], [1.3, { lUp: 18 }]], t)) : hit([[c, {}], [c + 0.45, { rFwd: 96, rUp: 30, tilt: 6 }], [c + 1.3, { rFwd: 60, rUp: 20, tilt: -4 }]], t))); face(F, t, [[0, 'chill'], [c + 1.0, 'happy']]);
      A.pose(ps(idle(t, 1, 2), look(lookAt(A, hd(F))), { rFwd: 44, lFwd: 44, rUp: -26, lUp: -26 })); face(A, t, [[0, 'eyebrow'], [d * 0.28, 'suspicious']]); A.root.visible = k === 0;
      if (k === 0) C(cam, q, [-137.7, 4.8, 13.6], [-137.9, 4.6, 11.8], [-138.2, 4.2, -2.3], [-138.2, 4.3, -2.3], 20); else faceCam(cam, q, hd(F), 24, { dist: 5.8, lens: 36, side: -0.7 }); }; },
  // 12 — "The tip was a mitten. It fit his barn."
  //   Blocking: the shepherd, proud, jerks his thumb over his shoulder; Greta leans, looks past him, and turns right round — the camera cranes up and back to show the red barn wearing one enormous blue mitten,
  //   thumb and all. Camera: lens 28 → 19 crane reveal.
  (S, cam) => { const E = W(S, cam, { at: [-158, -10], area: 64 }); const SP = [[-146, -12], [-150, -15], [-143, -16]].map(([x, z], i) => { const s = sheep40(S, { seed: i + 1 }); s.g.position.set(x, 0, z); return s; }); const F = shep(S, 'happy', [-160.4, 0, 0], 10), A = greta(S, 'eyebrow', [-155.6, 0, -0.4], -8); E.key(-158, 5, 7, 0.7);
    return (t, d) => { E.update(t); const u = t / d; SP.forEach((s) => s.pose({ shiver: 1, t })); F.pose(ps(idle(t), hit([[0.15, {}], [0.5, { rUp: 70, rFwd: -24, tilt: 6 }]], t))); face(F, t, [[0, 'happy'], [0.6, 'smug']]);
      A.root.rotation.y = lerp(-8, -156, sm(t, 0.45, 0.95)) * D; A.pose(ps(idle(t), hit([[0.9, {}], [1.2, { nod: -24, lean: -6, rUp: 26, lUp: 26 }]], t))); face(A, t, [[0, 'eyebrow'], [0.7, 'stunned']]);
      C(cam, u, [-158, 4.6, 13], [-155.5, 6.5, 26], [-158, 4.2, 0], [-160.5, 11.5, -22], 24, 19); }; },
  // 13 — "Clue three. Every sweater was wrong."
  //   Blocking: the yellow house's orange sweater has one sleeve twenty studs long — it runs down the wall and out across the square. (a) SCALE: high and wide, Greta pacing along the sleeve, counting her steps.
  //   (b) close-up at the cuff: she looks down at it, then up at us. Camera: (a) lens 20 from above; (b) lens 34.
  (S, cam) => { const E = W(S, cam, { at: [14, -4], area: 64 }); const A = greta(S, 'eyebrow', [16.8, 0, -8], 0); E.key(17, 5, 12, 0.7);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t);
      if (k === 0) { place(A, 16.8, 0, lerp(-9, -2.5, q), 0); A.pose(ps(walk(t, 1.3, 28), { rFwd: 60, rUp: 30, nod: 14, turn: -30 })); face(A, t, [[0, 'eyebrow']]); C(cam, q, [29, 16, 19], [27, 14, 17], [15, 2, -7], [15, 2.6, -7], 20); }
      else { place(A, 16.6, 0, 5.2, -10); A.pose(ps(idle(t), hit([[d * 0.5, { nod: 26, turn: -24 }], [d * 0.5 + 0.6, { nod: 26, turn: -24 }], [d * 0.5 + 0.9, { nod: 0, turn: 0, rUp: 30, lUp: 30 }]], t))); face(A, t, [[0, 'confused'], [d * 0.5 + 0.8, 'unimpressed']]); faceCam(cam, q, hd(A), -10, { dist: 6.2, lens: 34, side: 0.8 }); } }; },
  // 14 — "The church had three sleeves. The bus had a neck hole."
  //   Blocking: (a) low angle up the church: a sleeve on each side and a third one sticking straight up out of the roof, swaying. (b) the town bus in its teal sweater, a ribbed neck hole standing on the roof —
  //   and the driver pops up through it, arms first, and looks around. Camera: (a) lens 20 tilt-up; (b) lens 26 push.
  (S, cam) => { const E = W(S, cam, { at: [34, -14], area: 66 }); const Dv = town(S, 5, 'whoa', [31.5, 2, -2], 0, 0.8); E.key(31.5, 12, 5, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const tb = t - d * 0.5; const up = hn([[0.15, 0], [0.5, 1]], tb); place(Dv, 31.5, lerp(1.6, 6.5, up), -2, 0); Dv.root.visible = k === 1;
      Dv.pose(ps({ rUp: 160, lUp: 160 }, tb > 0.6 ? { rUp: -60, lUp: -60, turn: Math.sin((tb - 0.6) * 7) * 46 } : {})); face(Dv, t, [[0, 'whoa'], [d * 0.5 + 0.7, 'confused']]);
      if (k === 0) C(cam, q, [61, 4, 13], [59, 5, 9], [43, 11, -30], [43, 21, -30], 22); else C(cam, q, [29, 7, 17.5], [30, 7.4, 14.5], [31.5, 8.6, -2], [31.5, 9.2, -2], 26); }; },
  // 15 — "Buses don't have necks."
  //   Blocking: Greta, close, in front of the bus. She says it to us and gives one small shake of the head. Camera: close-up, lens 34, slow push.
  (S, cam) => { const E = W(S, cam, { at: [28, 2], area: 50 }); const A = greta(S, 'flat', [27, 0, 7], 0); E.key(28, 5, 13, 0.7);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), { turn: Math.sin(t * 8) * 10 * sm(t, 0.35, 0.6) * (1 - sm(t, 1.0, 1.3)) })); face(A, t, [[0, 'flat']]); faceCam(cam, t / d, hd(A), 0, { dist: 6.2, lens: 34, side: -0.6, up: 0.1 }); }; },
  // 16 — "Whoever was knitting couldn't see what they were knitting."
  //   Blocking: dusk. (a) Greta, hand on her chin, works it out — her eyes go wide and lift. (b) SCALE: tiny Greta in the square with her back to us; above the roofs Mount Purl fills the sky, and near the
  //   top the cave glows. Camera: (a) close-up push, lens 36; (b) lens 18 from the snow, tilting up.
  (S, cam) => { const E = W(S, cam, { time: 'dusk', at: [0, 2], area: 60, sun: [-60, 12, 20] }); const A = greta(S, 'thinking', [0, 0, 6], 0); E.key(1, 5, 12, 0.8);
    return (t, d) => { const [k, q] = seg(t, d, [0.47]); E.update(t);
      if (k === 0) { place(A, 0, 0, 6, 0); A.pose(ps(idle(t), hit([[0, { rFwd: 118, rUp: -20, tilt: 6 }], [0.55, { rFwd: 118, rUp: -20, tilt: 6 }], [0.8, { rFwd: 30, rUp: 10, nod: -14 }]], t))); face(A, t, [[0, 'thinking'], [0.62, 'whoa']]); faceCam(cam, q, hd(A), 0, { dist: 6.2, lens: 36, side: 0.6, push: 1.0 }); }
      else { place(A, -1.6, 0, 6, 176); A.pose(ps(idle(t), { nod: -22 })); C(cam, q, [-3, 1.6, 15.5], [-2.4, 2.2, 13.5], [2, 60, -200], [2, 130, -400], 18); } }; },
  // 17 — "That night, I hid by the ice rinks."
  //   Blocking: night, lamps lit. (a) SCALE: high and wide over the two frozen rinks, moonlight on the ice, the last kid skating home; in the foreground Greta crouches behind a snowbank. (b) reverse: her eyes
  //   come up over the top of the snow, dart left, dart right. Camera: (a) lens 18 crane down; (b) lens 36.
  (S, cam) => { const E = W(S, cam, { time: 'night', at: [150, 4], area: 60 }); const A = greta(S, 'stern', [150.6, -1.0, 19.6], 180); const K = town(S, 6, 'happy', [140, 0.52, 0], -90); E.key(150.6, 4.4, 14.6, 0.5); E.key(150, 7, 26, 0.5, 1, 0xbfd0ff);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const tb = t - d * 0.5; place(K, 144 - t * 6, 0.52, -1 + Math.sin(t * 2) * 1.2, -90); K.pose({ lean: 12, rLeg: Math.sin(t * 5) * 24, lLeg: -Math.sin(t * 5) * 24, rUp: 40, lUp: 40 });
      place(A, 150.6, -1.0 + (k === 1 ? sm(tb, 0.1, 0.5) * 0.5 : 0), 19.6, 180); A.pose(ps({ rLeg: 60, lLeg: 60, lean: 10 }, k === 1 ? { turn: hn([[0.4, 0], [0.6, -28], [0.9, 26], [1.15, 0]], tb) } : {})); face(A, t, [[0, 'stern'], [d * 0.5 + 0.95, 'eyebrow']]);
      if (k === 0) C(cam, q, [153, 11, 48], [152, 9.5, 44], [150, 2, -2], [150, 2, -2], 18); else C(cam, q, [150.6, 4.3, 9.2], [150.6, 4.1, 10.4], [150.6, 3.7, 19.6], [150.6, 3.8, 19.6], 36); }; },
  // 18 — "We have two. Perfectly round. Nobody knows why."
  //   Blocking: (a) straight down from the sky: two perfectly round rinks side by side, a little arched bridge between them, gold rims catching the moon; one kid skates a slow circle on the left one.
  //   (b) down on the ice: the bridge from skate height, the kid gliding past it. Camera: (a) lens 20, slowly sinking and turning; (b) lens 28.
  (S, cam) => { const E = W(S, cam, { time: 'night', at: [150, 0], area: 50 }); const K = town(S, 6, 'happy', [140, 0.52, 0], 0); const cx = 150 - PURL40.R * 1.28;
    return (t, d) => { const [k, q] = seg(t, d, [0.58]); E.update(t); const a = t * 1.1 + 1; const kx = cx + Math.cos(a) * 4.6, kz = Math.sin(a) * 4.6; place(K, kx, 0.52, kz, 0); K.root.rotation.y = -a; K.pose({ lean: 12, rLeg: 26 + Math.sin(t * 3) * 8, lLeg: -14, rUp: 56, lUp: 56, bodyTilt: -8 }); E.key(kx, 5, kz + 4, 0.5);
      if (k === 0) C(cam, q, [128, 9, 22], [133, 11, 26], [150, 0.5, 0], [150, 0.5, 0], 20); else C(cam, q, [153, 1.5, 13], [151.6, 1.7, 11.4], [150, 2.2, 0], [150, 2.5, 0], 28); }; },
  // 19 — "At midnight, two needles came down through the clouds."
  //   Blocking: (a) Greta, standing now, turns toward town and looks up; her mouth falls open. (b) SCALE: from the rinks, the whole sleeping town in silhouette — and two silver needles, each taller than the
  //   mountain looks, sliding down out of the cloud toward the clock tower. Camera: (a) close-up, lens 34; (b) lens 22, slow push.
  (S, cam) => { const E = W(S, cam, { time: 'night', at: [146, 16], area: 50, lowCloud: true }); const A = greta(S, 'suspicious', [150.6, 0, 19.6], -90); const N1 = needle40(S, { len: 200, r: 2.4, glow: 0.55 }), N2 = needle40(S, { len: 200, r: 2.4, glow: 0.55 }); E.key(146, 5, 21, 0.8);
    return (t, d) => { const [k, q] = seg(t, d, [0.4]); E.update(t); A.pose(ps(idle(t), hit([[0.15, {}], [0.5, { nod: -20, lean: -6, rUp: 20, lUp: 20 }]], t))); face(A, t, [[0, 'suspicious'], [0.45, 'gasp']]);
      const y = lerp(190, 60, sm(t, d * 0.3, d * 0.98)); N1.aim([-3 + Math.sin(t * 2) * 2, y, -46], [-0.28, 1, 0.1]); N2.aim([11 + Math.cos(t * 2.3) * 2, y + 6, -50], [0.3, 1, -0.06]);
      if (k === 0) faceCam(cam, q, hd(A), -90, { dist: 6, lens: 34, side: -0.7, up: -0.3 }); else C(cam, q, [84, 6, 34], [78, 7, 31], [12, 60, -40], [6, 64, -46], 22); }; },
  // 20 — "Each one was longer than a train."
  //   Blocking: SCALE — from the snow at the foot of the clock tower, looking straight up: the tower, and past it the two needles running up and up into the cloud, their tips swaying over the roof.
  //   Camera: lens 16, tilting up along the needle.
  (S, cam) => { const E = W(S, cam, { time: 'night', at: [4, -30], area: 60, lowCloud: true }); const N1 = needle40(S, { len: 200, r: 2.4, glow: 0.55 }), N2 = needle40(S, { len: 200, r: 2.4, glow: 0.55 });
    return (t, d) => { E.update(t); N1.aim([7 + Math.sin(t * 3) * 1.2, 22 + Math.sin(t * 5) * 1.5, -37], [-0.1, 1, -0.06]); N2.aim([12 + Math.cos(t * 3.4) * 1.5, 60 + Math.cos(t * 5) * 1.5, -51], [0.3, 1, -0.08]);
      C(cam, t / d, [12, 1.6, -30], [11.4, 2.2, -31], [6, 40, -42], [5, 120, -46], 16); }; },
  // 21 — "They knitted a sock onto the clock tower in nine seconds."
  //   Blocking: (a) the needle tips whirl round the top of the tower, clicking, and a red-and-white striped sock grows down over the roof and the clock, toe pointing east. (b) Greta sprints into the square and
  //   skids to a stop under it; the loose end of the yarn swings down out of the sky right in front of her nose. Camera: (a) low from the square, lens 22, rising; (b) low angle on Greta, lens 22.
  (S, cam) => { const E = W(S, cam, { time: 'night', at: [1, -6], area: 64, lowCloud: true }); const N1 = needle40(S, { len: 200, r: 2.4, glow: 0.55 }), N2 = needle40(S, { len: 200, r: 2.4, glow: 0.55 }); const A = greta(S, 'determined', [-8, 0, -3], 90); const Y = yarn40(S, { r: 0.45, seg: 40 }); E.key(1.5, 5, 3.5, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.6]); E.update(t); const c = d * 0.6, tb = t - c; const kn = sm(t, 0.15, c - 0.1); E.sock(kn); const w = t * 15, top = 58 - kn * 22, away = sm(t, c - 0.1, c + 0.5) * 70;
      N1.aim([4 + Math.cos(w) * 8, top + Math.sin(w * 2) * 2 + away, -48 + Math.sin(w) * 8], [-0.3 + Math.cos(w) * 0.1, 1, 0.12]); N2.aim([4 - Math.cos(w) * 8, top - Math.sin(w * 2) * 2 + away, -48 - Math.sin(w) * 8], [0.3 - Math.cos(w) * 0.1, 1, -0.08]);
      const r = sm(tb, 0, 0.55); place(A, lerp(-7, 1.5, r), 0, -3, lerp(90, 0, sm(tb, 0.4, 0.7))); A.root.visible = k === 1; A.pose(ps(r < 1 ? run(t, 1.6, 44) : idle(t), tb > 0.55 ? hit([[c + 0.55, { lean: -14 }], [c + 0.85, { lean: 0, nod: -24, rUp: 22, lUp: 22 }]], t) : {})); face(A, t, [[0, 'determined'], [c + 0.6, 'stunned']]);
      const sw = Math.sin(t * 3) * 0.6; Y.mesh.visible = k === 1; if (k === 1) Y.set([[-4, 90, -30], [-2 + sw * 0.4, 40, -12], [-0.5 + sw * 0.7, 16, -5], [-0.2 + sw, lerp(30, 7.4, sm(tb, 0.3, 0.9)), -2.6]]);
      if (k === 0) C(cam, q, [-16, 6, 5], [-12, 9, -1], [5, 40, -48], [5, 45, -48], 22); else C(cam, q, [0.2, 1.8, 10], [0.4, 2.1, 8.6], [1, 5.0, -3], [1, 5.8, -3], 22); }; },
  // 22 — "So I grabbed the yarn. It pulled me up the mountain."  (also the HOOK, from the moment she leaves the ground)
  //   Blocking: (a) Greta crouches, jumps, and gets both hands round the strand. (b) it goes tight — and she is gone: straight up into the night with her legs trailing, the knitted town and its lit windows
  //   dropping away behind her, the clock tower in its sock shrinking to a toy. Camera: (a) low, lens 24; (b) riding the yarn just ahead of her, looking back down, lens 24.
  (S, cam) => { const E = W(S, cam, { time: 'night', at: [1, -4], area: 70, snow: 0.5 }); E.sock(1); const A = greta(S, 'determined', [1.5, 0, -3], 0); const Y = yarn40(S, { r: 0.45, seg: 50 }); const kl = E.key(0, 6, 2, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.3]); E.update(t); const tb = Math.max(0, t - d * 0.3);
      if (k === 0) { const j = sm(t, 0.3, 0.62); A.root.rotation.x = 0; place(A, 1.5 - j * 1.7, Math.sin(j * Math.PI * 0.5) * 2.0, -3 + j * 0.4, 0); A.pose(ps(anticipate(t, 0.32, 1.6), hit([[0.3, {}], [0.6, { rUp: 168, lUp: 168, rFwd: 10, lFwd: 10, nod: -24 }]], t))); face(A, t, [[0, 'determined'], [0.55, 'gasp']]);
        const sw = Math.sin(t * 3) * 0.5 * (1 - j); const end = j > 0.9 ? mid(A) : [-0.2 + sw, 7.4, -2.6]; Y.set([[-4, 90, -30], [-2 + sw * 0.4, 40, -12], [end[0] * 0.6 - 0.4, 16, -5], end]); C(cam, q, [3.5, 2.4, 7.5], [3, 3.2, 6.2], [0.6, 5.4, -3], [0.4, 7.4, -3], 24); }
      else { const e = Math.pow(clamp01(tb / (d * 0.7)), 1.25); const gx = Math.sin(tb * 2.2) * 1.2, gy = lerp(9, 136, e), gz = lerp(-8, -326, e); place(A, gx, gy - 6.2, gz, 180); A.root.rotation.x = -0.42 + Math.sin(tb * 5) * 0.08;
        A.pose({ rUp: 172, lUp: 172, rLeg: Math.sin(t * 13) * 30 + 10, lLeg: -Math.sin(t * 13) * 30 + 10, nod: -16, turn: -24 }); face(A, t, [[0, 'terror'], [d * 0.3 + 0.9, 'yell']]); const h = mid(A);
        Y.set([[gx - 9, h[1] + 62, h[2] - 112], [gx - 3.4, h[1] + 22, h[2] - 40], h, [gx, h[1] - 9, h[2] + 4.5], [gx + Math.sin(tb * 9) * 1.5, h[1] - 16, h[2] + 9]]); kl.position.set(gx + 3, gy + 0.5, gz - 5); kl.intensity = 26;
        C(cam, 0, [gx + 4.6, gy + 2.2, gz - 8.6], [gx + 4.6, gy + 2.2, gz - 8.6], [gx, gy - 1.9, gz], [gx, gy - 1.9, gz], 24); cam.position.x += Math.sin(t * 31) * 0.06; cam.position.y += Math.sin(t * 27) * 0.06; } }; },
  // 23 — "Into a cave the size of a stadium."
  //   Blocking: SCALE — inside the mountain, from high up by the cave mouth: a stone sky, hills of yarn, a hearth the size of a house, a rocking chair as tall as a church with someone enormous in it —
  //   and down on the floor, a dot: Greta, skidding in on the end of the pink strand. Camera: lens 18, sinking toward her.
  (S, cam) => { const E = CV(S, cam); const N = E.nana; const A = greta(S, 'terror', [-150, 0, 26], 90); const Y = yarn40(S, { r: 0.6, seg: 50 }); const kl = E.key(-140, 8, 34, 3); kl.distance = 70;
    return (t, d) => { E.update(t); const u = t / d; E.rock(Math.sin(t * 1.6) * 2.2); N.pose(KNIT(t)); const x = lerp(-170, -62, 1 - (1 - u) ** 2); place(A, x, 0, 30, 90); A.pose({ rFwd: 80, lFwd: 80, lean: -24, rLeg: 34, lLeg: 22, bob: Math.sin(t * 30) * 0.03 }); face(A, t, [[0, 'terror'], [d * 0.7, 'frazzled']]);
      const h = [x + 1.6, 3.4, 30]; Y.set([h, [x + 14, 1.4, 29], [x + 44, 0.9, 24], [-14, 0.9, 18], [-4, 14, 8], [0, 30, 2]]); kl.position.set(x + 4, 9, 38);
      C(cam, u, [-150, 76, 150], [-138, 66, 138], [-34, 28, 0], [-30, 30, -4], 18); }; },
];
