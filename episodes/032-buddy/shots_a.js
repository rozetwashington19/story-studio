// Episode 032 (The Storm With No Name) — lines 2–24: the rule, the named storms, Lottie, the nameless storm, the stolen letters, the knocks, the mayor, the cannon, the shadow, the ledger, the weatherman.
import * as THREE from 'three';
import { POSES, idle, walk, run, D, camPath as C, seg, hit, track, talk, lookAt, anticipate, pinky, std, storm32, letter32, cannon32, galeStreet32, weatherHill32, weatherOffice32, ledgerPage32, GALE32, HILL32, TOWER32, OFFICE32, mug, rain } from '../../engine/kit.js';
import { lottie, pike, oldman, baker, candy, gran, kid, town, crowd, buddy, ANGRY, BLANK, SADF, CALM, HAPPY, mixFace, bolt, ps, ramp, sm, lerp, headOf, place, faceCam, hd, allow, hold, hn, lin, sml, shake, arc, look, go, two, clamp01, V } from './common.js';

export const G0 = {}, G1 = { DONUTS: [0, 1], CANDY: [3, 4] }, G2 = { ...G1, INN: [2] }, G3 = { ...G2, BUS: [0, 1] }, GE = { DONUTS: [0], CANDY: [3, 4], BUS: [0, 1] };
// a friendly named storm (pale grey, pupils, name tag)
const named = (S, tag, pos, s = 0.9, k = 0.72) => { const B = storm32(S, { s, name: tag.toLowerCase(), tag, seed: tag.length + tag.charCodeAt(0), drops: 50 }); B.root.position.set(...pos); B.tint(k).face(CALM); return B; };
const sx = (A) => A.root.position.x, sz = (A) => A.root.position.z;
const face = (A, t, keys) => { let f = keys[0][1]; for (const [t0, n] of keys) if (t >= t0) f = n; if (A._f !== f) { A.setFace(f); A._f = f; } };
// a flying sign letter: from a → b along an arc with a spin
const flyL = (l, u, a, b, h = 3) => { const p = arc(a, b, h, u); l.position.set(...p); l.rotation.set(u * 5, u * 9, u * 3); l.visible = u > 0 && u < 1; };
// the cannon crew on the street at dusk: cannon + mayor + a crowd (returns everything)
export function cannonScene(S, { gone = G3, time = 'dusk', n = 16, sunPos } = {}) { const E = galeStreet32(S, { time, gone, sunPos }); const cn = cannon32(S); cn.root.position.set(1, 0, 1.5); cn.aim(8);
  const spots = [[-17, -4.4], [-12.4, -4.4], [-7.8, -4.4], [-3.2, -4.4], [1.4, -4.4], [6, -4.4], [10.6, -4.4], [15.2, -4.4], [-14.7, -6.9], [29.6, -4.4], [17.5, -6.9], [14.5, 2.5], [19.2, 0], [20.5, 4.8], [25, -3.5], [-21.8, -4.4]].slice(0, n); const Cr = crowd(S, spots, ['worried', 'stern', 'frown', 'gasp', 'scared', 'suspicious']);
  const P = pike(S, 'stern', [-6, 0, 3.5], 20); E.key(-2, 6, 12, 1.2); return { E, cn, Cr, P }; }

export const SHOTS_A = [
  // 2 — "In this world, every storm gets a name."
  //   Blocking: golden Main Street, low angle. Two pale storms with wooden name tags (AGNES, BORIS) sail in over the roofs like a parade; a kid (left) jumps and waves, the gardener (right) lifts her teacup to them.
  //   Camera: low and wide, tilting up with the clouds as they arrive (motion from frame 0), so the sky and the tags fill the top half.
  (S, cam) => { const E = galeStreet32(S, { time: 'golden', gone: G0 }); const A = named(S, 'AGNES', [-20, 11, -1], 0.95), B = named(S, 'BORIS', [-30, 16.5, -9], 1.2, 0.6); A.face(HAPPY);
    const K = kid(S, 'cheerful', [-4.6, 0, 2], 20), Gn = gran(S, 'happy', [4.8, 0, 1], -15); const cup = mug(S, 0xf4ecd8); cup.scale.setScalar(0.6); E.key(0, 5, 12, 0.8);
    return (t, d) => { const p = t / d; E.update(t); A.update(t); B.update(t); A.root.position.x = lerp(-13, -1.5, sm(t, 0, d * 0.9)); A.root.position.y = 11 + Math.sin(t * 2) * 0.3; B.root.position.x = lerp(-9, 6, sm(t, 0, d)); A.face({ lx: 0.6, ly: -0.6 }); B.face({ lx: -0.4, ly: -0.7 });
      const j = Math.abs(Math.sin(t * 6)) * 0.5; K.root.position.y = j; K.pose(ps(idle(t), { rUp: 150 + Math.sin(t * 12) * 18, lUp: 20, nod: -22 }, look(lookAt(K, A.root.position)))); face(K, t, [[0, 'cheerful'], [d * 0.5, 'beam']]);
      Gn.pose(ps(idle(t, 1, 2), hit([[0, { rFwd: 40 }], [d * 0.5, { rFwd: 95, rUp: 10 }]], t), { nod: -18 }, look(lookAt(Gn, B.root.position)))); hold(cup, Gn, 'R', [0, 0.05, 0.25]);
      C(cam, p, [1.5, 2.4, 22], [0.5, 3.0, 19.5], [-1, 7.5, 0], [0.5, 9.5, -2], 21); }; },
  // 3 — "Name a storm, and it behaves."
  //   Blocking: a little storm (CLIVE) hovers at head height beside the kid like a puppy; the kid pats it (anticipate + pat, pat), its eyes squeeze shut happily and it wags from side to side. Gardener behind, amused.
  //   Camera: medium two-shot, slow push; cloud on the right third, kid on the left.
  (S, cam) => { const E = galeStreet32(S, { time: 'golden', gone: G0 }); const B = named(S, 'CLIVE', [1.9, 3.3, 3], 0.42, 0.8); const K = kid(S, 'happy', [-1.9, 0, 3], 80), Gn = gran(S, 'happy', [6.5, 0, -2], -30); E.key(0, 5, 11, 1);
    return (t, d) => { const p = t / d; E.update(t); B.update(t); const pat = Math.max(0, Math.sin(t * 9 - 1.2)) * (t > 0.35 ? 1 : 0); B.root.position.y = 3.3 + Math.sin(t * 3) * 0.12 - pat * 0.12; B.root.rotation.z = Math.sin(t * 10) * 0.07 * (t > 0.5 ? 1 : 0); B.face(mixFace(CALM, HAPPY, sm(t, 0.3, 0.7)));
      K.pose(ps(idle(t), anticipate(t, 0.35), { rFwd: 70 + pat * 16, rUp: 34, nod: -4, turn: 10 })); face(K, t, [[0, 'happy'], [0.6, 'beam']]); Gn.pose(ps(idle(t, 1, 3), look(lookAt(Gn, B.root.position)), { lUp: 20 })); face(Gn, t, [[0, 'happy'], [0.9, 'cheerful']]);
      C(cam, p, [0.6, 4.4, 13.5], [0.2, 4.3, 12.2], [0.2, 3.9, 3], [0.2, 3.9, 3], 30); }; },
  // 4 — "Storm Agnes waters the gardens, and leaves by tea time."
  //   Blocking: (a) Agnes parks over the flower bed and rains; the flowers stretch up one after another; the gardener (left of the bed) watches with her cup. (b) Agnes checks the church-clock time, tips and drifts away up-right;
  //   the gardener raises her cup "cheers" and sips. Camera: (a) wide with the cloud top-centre, (b) closer on the gardener with the cloud leaving frame.
  (S, cam) => { const E = galeStreet32(S, { time: 'golden', gone: G0 }); const [bx, bz] = GALE32.beds[0]; const B = named(S, 'AGNES', [bx, 6.2, bz], 0.9); const Gn = gran(S, 'happy', [bx - 6.3, 0, -4.2], 55); const cup = mug(S, 0xf4ecd8); cup.scale.setScalar(0.6); E.key(bx - 2, 5, 8, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); const p = t / d; E.update(t); B.update(t); const leave = sm(t, d * 0.6, d); B.root.position.set(bx + leave * 9, 6.2 + leave * 5 + Math.sin(t * 2.2) * 0.15, bz); B.root.rotation.z = -leave * 0.18; B.rain(t, 1 - sm(t, d * 0.5, d * 0.62), 6.2); B.face(mixFace(CALM, HAPPY, sm(t, d * 0.5, d * 0.7)));
      E.flowers.slice(0, 12).forEach((f, i) => { const g = sm(t, 0.15 + i * 0.07, 0.6 + i * 0.07); f.scale.set(0.6 + g * 0.5, 0.35 + g * 1.0, 0.6 + g * 0.5); });
      Gn.pose(ps(idle(t, 1, 2), hit([[0, { rFwd: 45 }], [d * 0.6, { rFwd: 60, rUp: 20 }], [d * 0.8, { rFwd: 122, rUp: -6, nod: -8 }]], t), look(lookAt(Gn, B.root.position)))); hold(cup, Gn, 'R', [0, 0.05, 0.25]); face(Gn, t, [[0, 'happy'], [d * 0.6, 'cheerful']]);
      if (k === 0) C(cam, q, [bx - 1.5, 4.2, 12], [bx - 1, 4.4, 10.5], [bx - 1, 4.6, bz], [bx - 1, 4.8, bz], 24); else C(cam, q, [bx - 3.4, 4.4, 7.4], [bx - 3.2, 4.5, 6.6], [bx - 6.3, 4.3, -4.2], [bx - 6.0, 4.5, -4.2], 28); }; },
  // 5 — "Storm Doug only rains on the mayor."
  //   Blocking: Mayor Pike strides left → right down the street, soaked and furious, a tiny black cloud (DOUG) glued above his head raining only on him. Two townsfolk he passes stay bone dry and laugh; one points.
  //   Camera: tracks with him at chest height, lens 28; the laughing pair pass through the background.
  (S, cam) => { const E = galeStreet32(S, { time: 'golden', gone: G0 }); const P = pike(S, 'grumpy', [-7, 0, 2], 90); const B = named(S, 'DOUG', [-7, 7.0, 2], 0.42, 0.18); B.face({ ...ANGRY, angry: 0.6, pupil: 1, ly: -0.8 });
    const T1 = town(S, 0, 'haha', [-0.5, 0, -3.4], 10), T2 = town(S, 2, 'cheerful', [4.2, 0, -3.8], -12); E.key(0, 5, 12, 1);
    return (t, d) => { const p = t / d; E.update(t); B.update(t); const x = lerp(-7, 5, p); P.root.position.x = x; P.pose(ps(walk(t, 1.25, 34), { rUp: 24, lUp: 24, rFwd: -10, lFwd: -10, nod: 8, lean: 4 })); face(P, t, [[0, 'grumpy'], [d * 0.6, 'furious']]);
      B.root.position.set(x + 0.1, 7.0 + Math.sin(t * 5) * 0.08, 2); B.rain(t, 1, 5.2);
      T1.pose(ps(idle(t, 1, 1), { rFwd: 80, rUp: 8, bob: Math.abs(Math.sin(t * 9)) * 0.08 }, look(lookAt(T1, hd(P))))); T2.pose(ps(idle(t, 1, 4), { rFwd: 118, lUp: 14, bob: Math.abs(Math.sin(t * 9 + 1)) * 0.07 }, look(lookAt(T2, hd(P)))));
      C(cam, p, [x - 0.5, 4.6, 18], [x + 0.6, 4.6, 17], [x + 0.6, 5.2, 0], [x + 0.6, 5.3, 0], 26); }; },
  // 6 — "I'm Lottie. I name the storms. It's my first week."
  //   Blocking: (a) the weather office by day: Lottie behind the big desk thumps a rubber stamp into the open ledger (anticipate + hit), looks up and waves. (b) close-up: proud smile → a nervous glance at the rattling "GALE" dial → smile again.
  //   Camera: (a) wide from the customer side of the desk, slow push; (b) front 3/4 close-up, lens 36.
  (S, cam) => { const E = weatherOffice32(S, { time: 'day' }); E.open(1); S.userData.creep = 0; const A = lottie(S, 'happy', [0, 0, -4.4], 0); const st = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.6, 0.5), std({ color: 0x3a2414 })); S.add(st);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const hitK = hn([[0.1, 0], [0.38, 1], [0.6, 0]], t);
      A.pose(ps(idle(t), anticipate(t, 0.3), k === 0 ? { rFwd: 52 + hitK * 26, rUp: -4, lUp: t > 1.0 ? 120 + Math.sin(t * 11) * 16 : 6, nod: 14 - sm(t, 0.7, 1.0) * 16 } : { rFwd: 30, nod: 0, turn: hn([[d * 0.62, 0], [d * 0.72, -32], [d * 0.86, 0]], t) })); hold(st, A, 'R', [0, -0.25, 0.2]); face(A, t, [[0, 'happy'], [0.7, 'cheerful'], [d * 0.5, 'proud'], [d * 0.64, 'nervous'], [d * 0.86, 'happy']]);
      if (k === 0) C(cam, q, [0.8, 5.6, 8.6], [0.4, 5.2, 7.4], [0, 4.2, -3.5], [0, 4.2, -3.5], 23); else C(cam, q, [1.8, 5.0, 4.4], [1.4, 4.95, 3.7], [0, 4.6, -4.4], [0, 4.6, -4.4], 34); }; },
  // 7 — "And every night, one storm comes with no name at all."
  //   Blocking: dusk on Main Street. (a) scale shot: six small townsfolk in the street turn and look up as an enormous black storm slides in over the rooftops from the far hill, swallowing the sunset; the street lights dim.
  //   (b) they run toward us, the storm filling the sky behind them. Camera: (a) very low and wide (lens 19), horizon low; (b) low tracking back in front of the runners.
  (S, cam) => { const E = galeStreet32(S, { time: 'dusk', gone: G0, sunPos: [6, 14, -10] }); const B = buddy(S, [6, 15, -70], 8); B.face({ ...BLANK, open: 0.06 });
    const Cr = crowd(S, [[-9, -2], [-4, 1], [0.5, -3], [5, 0.5], [9.5, -2.5], [-13, 2.5]], ['whoa', 'worried', 'gasp', 'scared', 'stunned', 'worried'], 180); E.key(0, 5, 14, 1.2);
    return (t, d) => { const [k, q] = seg(t, d, [0.56]); const p = t / d; E.update(t); B.update(t); B.root.position.set(6 - p * 4, 15 - p * 1.5, lerp(-70, -24, sm(t, 0, d))); B.flash(bolt(t, [d * 0.4, d * 0.86]) * 0.8); E.dim(1 - sm(t, 0, d) * 0.3);
      Cr.forEach((a, i) => { if (k === 0) { a.root.rotation.y = lerp(180, 180, 1) * D; a.pose(ps(idle(t, 1, i), { nod: -26, rUp: i % 2 ? 60 * sm(t, 0.5 + i * 0.12, 1 + i * 0.12) : 4 }, anticipate(t, 0.5 + i * 0.12))); } else { a.root.rotation.y = 0; a.root.position.z = [-2, 1, -3, 0.5, -2.5, 2.5][i] + q * 5.2; a.pose(ps(run(t + i * 0.3, 1.7, 46), { lean: 12, rUp: 20, lUp: 20 })); if (a._f !== 'terror' && i % 2) { a.setFace('terror'); a._f = 'terror'; } } });
      if (k === 0) C(cam, q, [-2, 1.6, 17], [-1, 1.9, 15], [0, 9, -10], [1, 10.5, -10], 19); else C(cam, q, [1, 3.0, 13], [1.5, 3.2, 18], [0, 6.5, -6], [0, 7.5, -6], 22); }; },
  // 8 — "Black. Huge. Two white eyes."
  //   Blocking: from the cobbles straight up: a lamp post and one tiny kid (bottom of frame, back to us) under the storm's belly. On "Two white eyes" the eyes snap open, slanted and furious, with a double lightning flash.
  //   Camera: low angle, lens 20, slow tilt up into the eyes; a shake on the flash.
  (S, cam) => { const E = galeStreet32(S, { time: 'dusk', gone: G0, sunPos: [6, 14, -10] }); E.dim(0.68); const B = buddy(S, [0, 14, -19], 6.5); const K = kid(S, 'scared', [1.6, 0, 3], 180); E.key(1, 4, 9, 0.6);
    return (t, d) => { const p = t / d; E.update(t); B.update(t); const o = hn([[d * 0.5, 0.05], [d * 0.62, 1]], t); B.face({ angry: o, open: o, pupil: 0, sad: 0, happy: 0 }); const f = bolt(t, [d * 0.56, d * 0.8]); B.flash(f); B.root.position.y = 14 - sm(t, 0, d) * 1.5;
      K.pose(ps(idle(t, 1, 2), { nod: -30, rUp: 8 + o * 50, lUp: 8 + o * 50, bob: -o * 0.15, lean: -o * 8 })); C(cam, p, [3.5, 1.2, 17], [3.0, 1.4, 15.5], [0.5, 12, -6], [0.3, 17.5, -10], 20); shake(cam, t, d * 0.56, 1.4); }; },
  // 9 — "It steals the letters off our signs."
  //   Blocking: the DONUTS sign. The D and the O shudder, tear loose and spiral up into the black cloud above; the baker runs out under it, arms up, yelling after them. Camera: medium on the sign, tilting up after the letters.
  (S, cam) => { const E = galeStreet32(S, { time: 'dusk', gone: G0, sunPos: [6, 14, -10] }); E.dim(0.75); const B = buddy(S, [-14, 17, -14], 4.5); B.face(ANGRY); const sg = E.signs.DONUTS; const a0 = sg.at(0), a1 = sg.at(1); const L = [letter32('D'), letter32('O')]; L.forEach(l => S.add(l));
    const Bk = baker(S, 'gasp', [-15.5, 0, -8.5], 10); E.key(-14, 5, 2, 1.3);
    return (t, d) => { const p = t / d; E.update(t); B.update(t); B.flash(bolt(t, [d * 0.3]) * 0.7); [a0, a1].forEach((a, i) => { const t0 = 0.3 + i * 0.3, u = ramp(t, t0, t0 + 1.0), on = t < t0; sg.letters[i].visible = on; if (on) { sg.letters[i].rotation.z = Math.sin(t * 40 + i) * 0.12 * ramp(t, t0 - 0.3, t0); } flyL(L[i], u * u, [a.x, a.y, a.z + 0.3], [a.x + 2 - i * 3, 21, -11], 2); });
      go(Bk, t, 0, 0.9, [-17.5, -9], [-14.6, -6.8], { speed: 1.5 }); if (t > 0.9) Bk.root.rotation.y = 0; Bk.pose(ps(t < 0.9 ? run(t, 1.6, 40) : idle(t), t > 0.9 ? { rUp: 150, lUp: 140 + Math.sin(t * 14) * 14, nod: -30, bob: Math.abs(Math.sin(t * 10)) * 0.12 } : {})); face(Bk, t, [[0, 'gasp'], [1.0, 'yell']]);
      C(cam, p, [-12.5, 5.2, 7], [-13, 6.0, 5.4], [-14, 7.0, -12], [-14, 10.5, -12], 26); }; },
  // 10 — "The donut shop now sells 'nuts.' The candy shop sells 'can.'"
  //   Blocking: (a) morning: the sign reads "  NUTS"; the baker under it holds a tray, looks up at the sign, down at the tray, and shrugs. (b) "CAN  ": the candy lady holds up one tin can, appalled; the kid beside her raises an eyebrow.
  //   Camera: each half frames sign (top) + person (bottom), a little push; second half from the other side so the cut changes angle.
  (S, cam) => { const E = galeStreet32(S, { time: 'golden', gone: G1 }); const Bk = baker(S, 'flat', [-14.5, 0, -6.5], 8); const Cd = candy(S, 'appalled', [-0.8, 0, -6.5], -6), K = kid(S, 'eyebrow', [3.4, 0, -6.2], -40);
    const tray = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.1, 1.0), std({ color: 0xb8b8c0, metalness: 0.6 })); S.add(tray); const can = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.75, 12), std({ color: 0xc8c8d0, metalness: 0.7, roughness: 0.3 })); S.add(can); const k1 = E.key(-14, 5, 2, 1), k2 = E.key(0, 5, 2, 1, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const u = t, v = t - d * 0.5;
      Bk.pose(ps(idle(t), { rFwd: 55, lFwd: 55, rUp: -8, lUp: -8 }, hit([[0, { nod: -28 }], [0.7, { nod: 22 }], [1.15, { nod: 0, rUp: 22, lUp: 22, bob: 0.1 }]], u))); const pa = pinky(Bk, 'R'), pb = pinky(Bk, 'L'); tray.position.set((pa.x + pb.x) / 2, pa.y - 0.1, pa.z + 0.3); face(Bk, t, [[0, 'eyebrow'], [0.7, 'flat'], [1.15, 'unimpressed']]);
      Cd.pose(ps(idle(t, 1, 2), hit([[0, { rFwd: 40 }], [0.35, { rFwd: 105, rUp: 14 }]], v), { nod: -6 }, v > 0.6 ? talk(t, 0.6) : {})); hold(can, Cd, 'R', [0, 0.25, 0.2]); K.pose(ps(idle(t, 1, 5), look(lookAt(K, can.position)), { tilt: 10 })); face(K, t, [[0, 'eyebrow'], [d * 0.5 + 0.8, 'confused']]);
      if (k === 0) C(cam, q, [-12.4, 5.6, 9], [-12.9, 5.8, 7.6], [-14, 6.3, -9], [-14, 6.4, -9], 25); else C(cam, q, [-0.6, 5.6, 9], [0, 5.8, 7.6], [0.8, 6.3, -9], [0.8, 6.4, -9], 25); }; },
  // 11 — "Then it climbs my hill, and pounds on my door."
  //   Blocking: (a) the weather hill at dusk: the storm heaves itself up over the hilltop behind the little office and the tower, eyes furious, tower silhouetted against it. (b) at the door: a fist of cloud swings down and pounds —
  //   the door jumps on its hinges, the lantern light flickers. Camera: (a) low and wide, lens 20, storm rising; (b) low 3/4 on the door, a shake on each hit.
  (S, cam) => { const E = weatherHill32(S, { time: 'dusk', sunPos: [10, 14, -10] }); const B = buddy(S, [2, 10, -42], 6); B.face(ANGRY); const [dx, dz] = HILL32.door; E.key(dx + 2, 4, 6, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.45]); E.update(t); B.update(t); const tb = t - d * 0.45; B.flash(bolt(t, [d * 0.2, d * 0.9]) * 0.8);
      if (k === 0) { B.root.position.set(2, lerp(2, 20, sm(t, 0, d * 0.45)), -40); B.knock(null); C(cam, q, [-10, 2.2, 30], [-8, 2.6, 27], [0, 13, -10], [1, 17, -10], 20); }
      else { B.root.position.set(-6, 15, -14); const hitK = Math.max(0, Math.sin(tb * 7.5 - 0.6)); const kk = Math.pow(hitK, 0.35); B.knock([dx + 0.2, 3.2 + (1 - kk) * 2.5, dz + 1.2 + (1 - kk) * 3.2], 1, 1.0); E.door.rotation.y = -kk * 0.06 * (hitK > 0.9 ? 1 : 0.3); E.door.position.z = dz + 0.24 - (hitK > 0.92 ? 0.08 : 0);
        C(cam, q, [dx + 7.5, 2.4, dz + 11], [dx + 6.5, 2.6, dz + 9.5], [dx + 0.3, 3.6, dz], [dx + 0.3, 3.8, dz], 24); if (hitK > 0.93) { cam.position.x += Math.sin(t * 90) * 0.1; cam.position.y += Math.sin(t * 70) * 0.08; } } }; },
  // 12 — "Three knocks. Then it howls until sunrise."
  //   Blocking: inside at night: (a) Lottie crouches beside the desk hugging her knees, flinching on each of three thumps as the door jumps and dust falls from the frame. (b) close on her: the howl outside lights the round window white, twice; terror → worn out.
  //   Camera: (a) tight interior past the desk toward the door, no creep, a jolt per knock; (b) close-up, lens 36.
  (S, cam) => { const E = weatherOffice32(S, { time: 'night' }); S.userData.creep = 0; const A = lottie(S, 'scared', [-7, -1.45, 1.5], 50); const [dx, dz] = OFFICE32.door; const KN = [0.1, 0.42, 0.74];
    const dust = [...Array(14)].map((_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.05, 4, 3), new THREE.MeshBasicMaterial({ color: 0xd8c8a8 })); S.add(m); return m; }); const c0 = new THREE.Color(0x1a2648), c1 = new THREE.Color(0xdfe8ff);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const kn = KN.map(t0 => Math.exp(-Math.max(0, t - t0) * 14) * (t >= t0 ? 1 : 0)).reduce((a, b) => Math.max(a, b), 0); const fl = bolt(t, [d * 0.56, d * 0.8]); E.sky.material.color.copy(c0).lerp(c1, fl);
      E.door.rotation.y = kn * 0.07; E.door.position.z = dz + 0.3 + kn * 0.12; A.pose(ps(idle(t, 0.6), { rLeg: 70, lLeg: 70, rFwd: 70, lFwd: 70, rUp: -18, lUp: -18, nod: 10 - kn * 22 - fl * 14, lean: 10, bob: kn * 0.12, turn: k ? -10 : -46 * Math.min(1, t * 3) })); face(A, t, [[0, 'scared'], [0.42, 'terror'], [d * 0.5, 'scared'], [d * 0.8, 'exhausted']]);
      dust.forEach((m, i) => { const t0 = KN[i % 3], u = (t - t0) / 0.9; m.visible = u > 0 && u < 1; m.position.set(dx - 1.4 + (i * 0.37 % 3), 5.6 - u * u * 3.5, dz + 0.6 + (i % 4) * 0.12); });
      if (k === 0) { C(cam, q, [-1.5, 2.7, 8.2], [-1.9, 2.7, 7.5], [-7.6, 2.7, -3], [-7.7, 2.8, -3], 26); if (kn > 0.6) cam.position.y += Math.sin(t * 80) * 0.05; } else faceCam(cam, q, [-7, 3.2, 1.5], 50, { dist: 6.2, lens: 36, side: 0.6, push: 0.6, up: 0.1 }); }; },
  // 13 — "'Get rid of it, weather girl,' said Mayor Pike. 'By Friday.'"
  //   Blocking: golden morning on the hill, the office door hanging crooked. (a) two-shot: Pike (left, 3/4) jabs a finger at Lottie (right, hugging the ledger), talking; she leans back from the finger. (b) close on Pike: he taps his wrist — "By Friday." — and glares.
  //   Camera: (a) two-shot at distance 15, lens 25, slight push; (b) front 3/4 close-up, lens 36. Eyelines on each other throughout.
  (S, cam) => { const E = weatherHill32(S, { time: 'golden', sunPos: [-9, 14, 9] }); E.gale(0.3); E.door.rotation.y = -0.5; E.door.rotation.z = 0.06; const [dx, dz] = HILL32.door; const P = pike(S, 'stern', [dx - 1.8, 0, dz + 8], 58), A = lottie(S, 'worried', [dx + 3.6, 0, dz + 8], -58);
    const bk = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.9, 0.3), std({ color: 0x7a1e24 })); S.add(bk); E.key(dx + 1, 5, dz + 16, 0.8);
    return (t, d) => { const [k, q] = seg(t, d, [0.56]); E.update(t); const jab = hn([[0.25, 0], [0.5, 1], [0.8, 0.75], [1.2, 1]], t), tap = Math.max(0, Math.sin((t - d * 0.6) * 12)) * (t > d * 0.6 ? 1 : 0);
      P.pose(ps(idle(t), anticipate(t, 0.3), k === 0 ? { rFwd: 30 + jab * 60, lUp: 22, lean: jab * 7, nod: 4 } : { lFwd: 52, lUp: -20, rFwd: 58 + tap * 10, rUp: -26, nod: 6 }, talk(t), look(lookAt(P, hd(A))))); face(P, t, [[0, 'stern'], [0.5, 'scold'], [d * 0.56, 'stern'], [d * 0.86, 'grumpy']]);
      A.pose(ps(idle(t, 1, 3), { rFwd: 62, lFwd: 62, rUp: -22, lUp: -22, lean: -jab * 7, nod: -2 }, look(lookAt(A, hd(P))))); const pa = pinky(A, 'R'), pb = pinky(A, 'L'); bk.position.set((pa.x + pb.x) / 2, pa.y + 0.5, pa.z); bk.rotation.y = -58 * D; face(A, t, [[0, 'worried'], [0.55, 'wince'], [1.4, 'frown']]);
      if (k === 0) C(cam, q, [dx + 1.6, 4.6, dz + 23], [dx + 1.1, 4.5, dz + 21.5], [dx + 0.9, 4.2, dz + 8], [dx + 0.9, 4.2, dz + 8], 25); else faceCam(cam, q, hd(P, -0.1), 58, { dist: 7.8, lens: 36, side: -1.2, push: 0.7 }); }; },
  // 14 — "Nobody in town had asked my name yet."
  //   Blocking: close on Lottie: she watches the mayor stalk off down the path (he walks away, small, behind her shoulder), looks down at the shiny badge on her jacket, and her face falls. A half-wave that nobody sees drops.
  //   Camera: front 3/4 close-up, slow push; Pike soft in the background.
  (S, cam) => { const E = weatherHill32(S, { time: 'golden', sunPos: [-9, 14, 9] }); E.gale(0.3); E.door.rotation.y = -0.5; E.door.rotation.z = 0.06; const [dx, dz] = HILL32.door; const A = lottie(S, 'frown', [dx + 3.4, 0, dz + 8], 20), P = pike(S, 'stern', [dx + 8, 0, dz + 13], 60); E.key(dx + 5, 5, dz + 15, 0.9);
    return (t, d) => { const p = t / d; E.update(t); P.root.position.set(dx + 8 + p * 6, 0, dz + 13 + p * 3.4); P.pose(ps(walk(t, 1.2, 34), { rUp: 14, lUp: 14 }));
      A.pose(ps(idle(t), hit([[0, { lUp: 70, lFwd: 30, turn: 34 }], [d * 0.4, { lUp: 6, lFwd: 0, turn: 30 }], [d * 0.65, { turn: 0, nod: 22 }]], t))); face(A, t, [[0, 'worried'], [d * 0.4, 'frown'], [d * 0.7, 'sad']]);
      faceCam(cam, p, hd(A, -0.1), 20, { dist: 7.4, lens: 36, side: -1.0, push: 0.9 }); }; },
  // 15 — "Friday. The mayor rolled out the cloud cannon."
  //   Blocking: dusk on Main Street — crowd shot: fourteen townsfolk lean on ropes and the carriage, rolling the huge brass cannon left → right; Pike marches ahead of it, arm pumping like a parade marshal.
  //   Camera: low wide (lens 21) tracking back with the cannon; the barrel passes over the camera.
  (S, cam) => { const { E, cn, Cr, P } = cannonScene(S, { gone: G2 });
    return (t, d) => { const p = t / d; E.update(t); const x = lerp(-9, 0, sm(t, -0.3, d + 0.3)); cn.root.position.set(x, 0, 2.5); cn.g.position.y = Math.abs(Math.sin(t * 7)) * 0.05;
      Cr.forEach((a, i) => { const near = i < 5; if (near) { a.root.position.set(x - 6.6 - Math.floor(i / 2) * 4.3, 0, i === 4 ? 2.3 : (i % 2) * 4.6); a.root.rotation.y = 90 * D; a.pose(ps(walk(t + i * 0.4, 1.0, 26), { rFwd: 70, lFwd: 70, lean: 16, nod: 6 })); } else a.pose(ps(idle(t, 1, i), look(lookAt(a, [x, 4, 2.5])), { rFwd: i % 3 === 0 ? 150 + Math.sin(t * 9 + i) * 12 : 0, rUp: 6 })); });
      P.root.position.set(x + 9.5, 0, 3.4); P.root.rotation.y = 62 * D; P.pose(ps(walk(t, 1.0, 30), { rUp: 130 + Math.sin(t * 7.5) * 16, lUp: 16, nod: -6 })); face(P, t, [[0, 'stern'], [d * 0.5, 'smug']]);
      C(cam, p, [x + 7, 2.2, 18], [x + 9, 2.6, 16.5], [x + 1.5, 4.4, 1], [x + 2.5, 4.6, 1], 21); }; },
  // 16 — "'One shot,' he said, 'and that monster is drizzle.'"
  //   Blocking: Pike pats the brass barrel twice and holds up one finger — "One shot" — then sprinkles his fingers down like drizzle; a kid behind him plugs both ears. (b) close-up: smug → a nasty grin.
  //   Camera: (a) medium with the barrel as a foreground diagonal; (b) close-up, lens 38.
  (S, cam) => { const E = galeStreet32(S, { time: 'dusk', gone: G2 }); const cn = cannon32(S); cn.root.position.set(-3, 0, 1.5); cn.aim(12); const P = pike(S, 'smug', [4.6, 0, 4.2], -28), K = kid(S, 'worried', [8.6, 0, -1.5], -30); E.key(4, 6, 13, 1.2);
    return (t, d) => { const [k, q] = seg(t, d, [0.52]); E.update(t); const pat = Math.max(0, Math.sin(t * 10)) * (t < 0.7 ? 1 : 0), dz2 = t > d * 0.5 ? Math.sin(t * 16) * 8 : 0;
      P.pose(ps(idle(t), talk(t), t < 0.75 ? { lFwd: 60 + pat * 14, lUp: 30 } : hit([[0.75, { rFwd: 60 }], [1.0, { rFwd: 120, rUp: 20 }], [d * 0.5, { rFwd: 100 + dz2, rUp: 30 }], [d * 0.8, { rFwd: 50 + dz2, rUp: 26 }]], t))); face(P, t, [[0, 'smug'], [d * 0.52, 'cocky'], [d * 0.78, 'evil']]);
      K.pose(ps(idle(t, 1, 2), { rUp: 30, lUp: 30, rFwd: 118, lFwd: 118, nod: 8 }));
      if (k === 0) C(cam, q, [6.5, 4.2, 15.5], [6.0, 4.3, 14.2], [3.4, 4.5, 3], [3.6, 4.6, 3], 27); else faceCam(cam, q, hd(P, -0.1), -28, { dist: 7.2, lens: 38, side: 1.2, push: 0.8 }); }; },
  // 17 — "That night, the storm came early. Bigger than ever."
  //   Blocking: (a) looking down the street toward the far weather hill, the low sun ahead: the storm boils up behind the hill and its tower, twice as big as before, swallowing the sun; the crowd around the cannon are small back-lit silhouettes turning to look.
  //   (b) straight up from the crowd: the furious eyes arrive overhead, lightning. Camera: (a) lens 19, low horizon, slow crane up; (b) low angle tilt, lens 20.
  (S, cam) => { const { E, cn, Cr, P } = cannonScene(S, { gone: G2, sunPos: [10, 14, -12] }); const B = buddy(S, [20, -10, -110], 12); B.face(ANGRY);
    return (t, d) => { const [k, q] = seg(t, d, [0.6]); const p = t / d; E.update(t); B.update(t); E.dim(1 - sm(t, 0, d) * 0.5); B.flash(bolt(t, [d * 0.35, d * 0.75, d * 0.9]) * 0.9);
      if (k === 0) B.root.position.set(22, lerp(-4, 26, sm(t, 0, d * 0.62)), -104); else { B.root.position.set(4, 24 - q * 3, -34 + q * 8); B.root.scale.setScalar(0.62); }
      Cr.forEach((a, i) => { a.pose(ps(idle(t, 0.5, i), { nod: -24 * sm(t, 0.3 + i * 0.08, 0.9 + i * 0.08), turn: 0, rFwd: (i % 4 === 1) ? 140 * sm(t, 0.8, 1.2) : 0, rUp: 3, lUp: 3 })); a.root.rotation.y = lerp(0, 180, sm(t, 0.2 + i * 0.07, 0.7 + i * 0.07)) * D; }); P.root.rotation.y = lerp(20, 170, sm(t, 0.3, 0.9)) * D; P.pose(ps(idle(t), { nod: -20 })); face(P, t, [[0, 'stern'], [0.9, 'stunned']]);
      if (k === 0) C(cam, q, [-10, 2.0, 22], [-8, 3.4, 20], [12, 12, -40], [14, 16, -40], 19); else C(cam, q, [-2, 1.5, 15], [-1.5, 1.6, 14], [2, 13, -8], [2.5, 17, -10], 20); }; },
  // 18 — "Its shadow swallowed the whole street."
  //   Blocking: the shadow does the work: from above, the edge of a black shadow slides down the street toward us over the cobbles, the shop fronts and the townsfolk, who shrink together as it reaches them; lamps flicker in the dark part.
  //   Camera: high angle looking down the street, drifting back as the shadow line chases the camera.
  (S, cam) => { const { E, cn, Cr, P } = cannonScene(S, { gone: G2 }); const sh = new THREE.Mesh(new THREE.PlaneGeometry(160, 70), new THREE.MeshBasicMaterial({ color: 0x05060c, transparent: true, opacity: 0.62, depthWrite: false })); sh.rotation.x = -Math.PI / 2; S.add(sh);
    const edge = new THREE.Mesh(new THREE.PlaneGeometry(160, 6), new THREE.MeshBasicMaterial({ color: 0x05060c, transparent: true, opacity: 0.3, depthWrite: false })); edge.rotation.x = -Math.PI / 2; S.add(edge);
    return (t, d) => { const p = t / d; E.update(t); const z = lerp(-14, 16, sm(t, 0, d * 0.95)); sh.position.set(0, 0.34, z - 35); edge.position.set(0, 0.33, z + 2); E.dim(1 - sm(t, 0, d) * 0.4);
      Cr.forEach((a, i) => { const inS = a.root.position.z < z ? 1 : 0; a.pose(ps(idle(t, 0.5, i), { nod: -22, rUp: 3 - inS * 12, lUp: 3 - inS * 12, rFwd: inS * 70, lFwd: inS * 70, bob: -inS * 0.12, lean: inS * 8 })); a.root.rotation.y = 180 * D; }); P.root.rotation.y = 180 * D; P.pose(ps(idle(t), { nod: -24, rFwd: 60 * (P.root.position.z < z ? 1 : 0) }));
      C(cam, p, [3, 15, 18], [3.5, 16.5, 21], [0, 0, -4], [0, 0, -2], 22); }; },
  // 19 — "And then I noticed something. It only ever took letters."
  //   Blocking: (a) Lottie in the street (right third), the bus stop behind her: the B and the U tear off the BUS STOP sign and whirl up past a pie cooling on the bench and a dropped wallet — untouched. Her head follows the letters up.
  //   (b) close-up: suspicious → "whoa". Camera: (a) medium-wide, tilt with the letters; (b) front close-up push-in.
  (S, cam) => { const E = galeStreet32(S, { time: 'dusk', gone: G2 }); E.dim(0.6); const B = buddy(S, [-4, 17, -16], 5); B.face(ANGRY); const A = lottie(S, 'worried', [-1.4, 0, 2.5], -30); const sg = E.signs.BUS; const a0 = sg.at(0), a1 = sg.at(1); const L = [letter32('B', { h: 0.9 }), letter32('U', { h: 0.9 })]; L.forEach(l => S.add(l)); E.key(0, 5, 11, 1.4);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); B.update(t); B.flash(bolt(t, [0.5]) * 0.6); let top = [a0.x, a0.y, a0.z];
      [a0, a1].forEach((a, i) => { const t0 = 0.25 + i * 0.3, u = ramp(t, t0, t0 + 1.3), on = t < t0; sg.letters[i].visible = on; const b = [a.x + 1.5, 19, -12]; flyL(L[i], u * u, [a.x, a.y, a.z + 0.3], b, 1.5); if (i === 0 && u > 0) top = arc([a.x, a.y, a.z], b, 1.5, u * u); });
      A.pose(ps(idle(t), k === 0 ? look(lookAt(A, top), 0.4) : { nod: -10, turn: 6 }, { rUp: 8, lUp: 8 }, k === 1 ? hit([[d * 0.72, { rFwd: 0 }], [d * 0.84, { rFwd: 118, rUp: -10 }]], t) : {})); face(A, t, [[0, 'worried'], [d * 0.4, 'suspicious'], [d * 0.72, 'whoa']]);
      if (k === 0) C(cam, q, [-2.5, 3.6, 15], [-3, 4.2, 13.6], [-4.5, 4.6, -4], [-4.5, 6.6, -5], 25); else faceCam(cam, q, hd(A, -0.1), -30, { dist: 7.2, lens: 36, side: 1.0, push: 1.0 }); }; },
  // 20 — "So I opened the old ledger. Every storm ever named."
  //   Blocking: the office at night, lamp-lit. (a) Lottie sweeps in behind the desk, blows the dust off the fat red ledger (a puff of motes) and heaves the cover open. (b) over her shoulder, down onto the page: columns of names; her finger lands on the first line.
  //   Camera: (a) medium from the front-left, push; (b) high over the desk looking down at the open book.
  (S, cam) => { const E = weatherOffice32(S, { time: 'night' }); S.userData.creep = 0; const A = lottie(S, 'determined', [1.2, 0, -4.5], 0); const [bx, by, bz] = OFFICE32.ledger;
    const puff = [...Array(16)].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.07, 5, 4), new THREE.MeshBasicMaterial({ color: 0xe8dcc0, transparent: true, opacity: 0.8 })); S.add(m); return m; });
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.update(t); const op = sm(t, 0.9, 1.6); E.open(op);
      A.pose(ps(idle(t), anticipate(t, 0.9), hit([[0, { lean: 20, nod: 22, rFwd: 40, lFwd: 40 }], [0.9, { lean: 16, nod: 18, rFwd: 58, lFwd: 58 }], [1.5, { lean: 14, nod: 24, lFwd: 70, lUp: 40, rFwd: 50 }], [d * 0.6, { lean: 18, nod: 30, rFwd: 72, rUp: -12, lFwd: 30 }]], t))); face(A, t, [[0, 'determined'], [1.6, 'thinking']]);
      puff.forEach((m, i) => { const u = (t - 0.35) / 0.9; m.visible = u > 0 && u < 1; m.position.set(bx + (i % 4 - 1.5) * 0.5 + u * (i % 3 - 1), by + 0.4 + u * 1.2 + (i % 5) * 0.08, bz + 0.3 + u * (1.5 + (i % 4) * 0.4)); m.scale.setScalar(1 + u * 2); m.material.opacity = 0.8 * (1 - u); });
      if (k === 0) C(cam, q, [-3.4, 5.0, 4.6], [-2.6, 4.8, 3.6], [0.8, 4.0, -3.4], [0.9, 3.9, -3.2], 28); else C(cam, q, [bx + 0.7, 8.6, bz + 2.6], [bx + 0.6, 7.6, bz + 2.2], [bx + 0.6, by, bz - 0.2], [bx + 0.6, by, bz - 0.2], 34); }; },
  // 21 — "Agnes. Boris. Clive. All the way down to Zelda."
  //   Blocking: the ledger page fills the frame, lamp-lit: the camera reads "Storm Agnes", "Storm Boris", "Storm Clive" one line per name, then races down the whole alphabet and brakes on the last line: "Storm Zelda". A warm highlight bar rides with it.
  //   Camera: macro, perpendicular to the page with a slight tilt; ease in and out of the long run.
  (S, cam) => { S.background = new THREE.Color(0x1a120c); S.userData.look = 'night'; S.userData.creep = 0; S.userData.handheld = false; S.userData.dof = false; const pg = ledgerPage32(null, { w: 6 }); S.add(pg); const rh = pg.userData.rowH, n = pg.userData.rows, top = rh * n / 2; S.add(new THREE.HemisphereLight(0xffe8c0, 0x3a2a1a, 1.5)); const L = new THREE.PointLight(0xffc878, 26, 14, 1.5); S.add(L);
    const bar = new THREE.Mesh(new THREE.PlaneGeometry(6, rh * 0.86), new THREE.MeshBasicMaterial({ color: 0xffd060, transparent: true, opacity: 0.2, depthWrite: false })); bar.position.z = 0.01; S.add(bar); const rowY = i => top - (i + 0.5) * rh;
    return (t, d) => { const r = sml([[0, 0], [d * 0.14, 0], [d * 0.2, 1], [d * 0.34, 1], [d * 0.4, 2], [d * 0.56, 2], [d * 0.9, 25], [d, 25]], t); const y = rowY(r); bar.position.y = y; L.position.set(-0.6, y + 0.5, 2.6);
      const z = 7.4 + Math.sin(Math.min(1, Math.max(0, (t - d * 0.56) / (d * 0.34))) * Math.PI) * 4; cam.position.set(-0.55 + Math.sin(t * 0.8) * 0.06, y - 0.5, z); cam.lookAt(-0.55, y, 0); cam.fov = 2 * Math.atan(12 / 38) * 180 / Math.PI; cam.updateProjectionMatrix(); }; },
  // 22 — "After Zelda, the old weatherman ran out of alphabet."
  //   Blocking: flashback grade, the same office years ago: the old weatherman behind the desk holds up a card of the alphabet with every letter crossed out, scratches his bald head with the quill, and deflates.
  //   Camera: medium, slow push, slight high angle so the crossed-out card reads.
  (S, cam) => { const E = weatherOffice32(S, { time: 'flash' }); E.open(1); S.userData.creep = 0; const O = oldman(S, 'confused', [0, 0, -4.4], 0); const cv = document.createElement('canvas'); cv.width = 512; cv.height = 360; const c = cv.getContext('2d'); c.fillStyle = '#f4ecd8'; c.fillRect(0, 0, 512, 360); c.font = '800 54px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle';
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach((ch, i) => { const x = 46 + (i % 7) * 70, y = 52 + Math.floor(i / 7) * 86; c.fillStyle = '#2a2018'; c.fillText(ch, x, y); c.strokeStyle = '#c8281e'; c.lineWidth = 7; c.beginPath(); c.moveTo(x - 24, y + 24); c.lineTo(x + 24, y - 24); c.stroke(); }); const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
    const card = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.85, 0.06), [0, 1, 2, 3].map(() => std({ color: 0xd8c8a0 })).concat([std({ map: tx }), std({ color: 0xd8c8a0 })])); S.add(card);
    return (t, d) => { const p = t / d; E.update(t); const sl = sm(t, d * 0.62, d * 0.9); O.pose(ps(idle(t), { lFwd: 78 - sl * 30, lUp: 6, rUp: 128 - sl * 100, rFwd: 20, tilt: 8 * Math.sin(t * 5) * (1 - sl), nod: sl * 20, bob: -sl * 0.15 })); const h = pinky(O, 'L'); card.position.set(h.x - 0.3, h.y + 0.75, h.z + 0.15); card.rotation.set(-0.15, 0.1, 0.05 + sl * 0.3); face(O, t, [[0, 'confused'], [d * 0.35, 'thinking'], [d * 0.65, 'exhausted']]);
      C(cam, p, [-1.2, 5.6, 5.4], [-0.9, 5.3, 4.2], [-0.4, 4.3, -3.6], [-0.4, 4.3, -3.6], 30); }; },
  // 23 — "So he retired."
  //   Blocking: flashback: the old man walks out of the office door with a suitcase and a fishing rod over his shoulder, straw hat on; a GONE FISHING board swings on the door behind him. Camera: low 3/4, he walks past us.
  (S, cam) => { const E = weatherHill32(S, { time: 'golden', sunPos: [-9, 14, 9] }); S.userData.look = 'flash'; E.gale(0.2); const [dx, dz] = HILL32.door; const O = oldman(S, 'cheerful', [dx, 0, dz + 3], 20); const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, 6, 5), std({ color: 0x7a5a2a })); S.add(rod); const cs = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.3, 1.8), std({ color: 0x7a4a2a })); S.add(cs);
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 128; const c = cv.getContext('2d'); c.fillStyle = '#f0e2c0'; c.fillRect(0, 0, 256, 128); c.fillStyle = '#c8281e'; c.font = '800 44px Arial'; c.textAlign = 'center'; c.fillText('GONE', 128, 52); c.fillText('FISHING', 128, 104); const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; const bd = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.95), std({ map: tx })); bd.position.set(dx, 3.6, dz + 0.42); S.add(bd); E.key(dx + 2, 5, dz + 12, 0.8);
    return (t, d) => { const p = t / d; E.update(t); O.root.position.set(dx + 0.6 + p * 2.2, 0, dz + 3.2 + p * 2.6); O.pose(ps(walk(t, 1.15, 34), { rFwd: 40, rUp: 16, lUp: 8 })); const h = pinky(O, 'R'); rod.position.set(h.x, h.y + 1.6, h.z - 1.6); rod.rotation.set(-0.9, 0, 0.1); const l = pinky(O, 'L'); cs.position.set(l.x, l.y - 0.6, l.z); cs.rotation.y = O.root.rotation.y; bd.rotation.z = Math.sin(t * 6) * 0.12;
      C(cam, p, [dx + 7.5, 2.6, dz + 13], [dx + 7.2, 2.7, dz + 12.4], [dx + 1, 3.6, dz + 2], [dx + 1.4, 3.6, dz + 2.4], 26); }; },
  // 24 — "And the next storm born never got a name."
  //   Blocking: dusk, the office dark, the GONE FISHING board still on the door. A baby storm no bigger than a pillow floats up to the door, looks at the board, lifts a tiny fist and knocks — once, twice. Nothing. Its eyes droop.
  //   Camera: low, slow push toward the little cloud and the big dark door; long shadows.
  (S, cam) => { const E = weatherHill32(S, { time: 'dusk', sunPos: [-10, 14, 8], dark: true }); E.gale(0.25); const [dx, dz] = HILL32.door; const B = storm32(S, { s: 0.3, name: 'baby', seed: 5, drops: 4 }); B.root.position.set(dx + 0.6, 2.6, dz + 2.6); B.root.rotation.y = 42 * D; B.tint(0.25);
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 128; const c = cv.getContext('2d'); c.fillStyle = '#f0e2c0'; c.fillRect(0, 0, 256, 128); c.fillStyle = '#c8281e'; c.font = '800 44px Arial'; c.textAlign = 'center'; c.fillText('GONE', 128, 52); c.fillText('FISHING', 128, 104); const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; const bd = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.95), std({ map: tx })); bd.position.set(dx, 3.6, dz + 0.42); bd.rotation.z = -0.12; S.add(bd); E.key(dx + 3, 4, dz + 8, 1.2);
    return (t, d) => { const p = t / d; E.update(t); B.update(t); const kn = Math.pow(Math.max(0, Math.sin((t - 0.7) * 13)), 0.4) * (t > 0.7 && t < 1.5 ? 1 : 0); B.root.position.set(dx + 1.3 - sm(t, 0, 0.7) * 0.7, 2.5 + Math.sin(t * 3) * 0.1 - sm(t, 1.6, d) * 0.5, dz + 3.4 - sm(t, 0, 0.7) * 1.0);
      B.face(mixFace({ ...CALM, pupil: 1 }, SADF, sm(t, 1.5, d * 0.9))); B.face({ lx: -0.9 + sm(t, 1.7, d) * 0.5, ly: 0.4 - sm(t, 1.5, d) * 1.3 }); B.knock(t > 0.6 && t < 1.6 ? [dx + 0.2, 2.9, dz + 0.6 + (1 - kn) * 0.7] : null, 1, 0.16);
      C(cam, p, [dx + 6.5, 1.9, dz + 10.5], [dx + 5.2, 2.0, dz + 8.6], [dx + 0.6, 2.9, dz + 1], [dx + 0.6, 2.9, dz + 1], 30); }; },
];
