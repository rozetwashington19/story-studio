// Episode 045 (Something Is Eating the Night) — lines 35–67: net, scarf, burp, the bent rail, two in the morning, Friday, "Ooooh", Gerald, "Hire it", Dusty on the payroll, the moon, the eggs.
import * as THREE from 'three';
import { idle, walk, D, camPath as C, seg, hit, talk, lookAt, anticipate, pinky, sitOn, N45, fold45, cradle45, lantern45, net45, needle45, scarf45, dust45, moth45, boat45, rooster45, stall45, scope45, eggs45, cup45, board45 } from '../../engine/kit.js';
import { curtis, umbra, poppy, townie, mk, GRAMPS, SAILOR, SELLER, ps, ramp, sm, lerp, place, faceCam, hd, hw, hn, sml, lin, shake, look, face, V, W, DK, UP, CX, CY, CZ, hold, dusty, perch, flap, chew } from './common.js';
import { PULL, HOLD_L, GRIP, MX, MY, MZ, UPM, PAIR, parkBlimp } from './shots_a.js';

const DX = CX + 24, DY = CY + 16, DZ = MZ + 1;                      // Dusty beside the cradle
const [AX, AY, AZ] = N45.roofA, [BX, BY, BZ] = N45.roofB, [RX, RY, RZ] = N45.roofC;
const UPD = (A, k = 0.8) => look(lookAt(A, [DX, DY + 7, DZ]), k);
const upLook = (t, s = 0) => ({ nod: -26 + Math.sin(t * 0.9 + s) * 3, tilt: Math.sin(t * 0.7 + s) * 3 });
// the two of them at the back fence, looking down at the town (reverse angle: Curtis stays screen-left)
const FENCE = (S, cf, uf, off = false) => { const A = curtis(S, cf, [2.4, 0, -13.0], 186, true); const U = umbra(S, uf, [-2.4, 0, -13.0], 174, off); return { A, U }; };
// everybody on the three hero roofs, all facing the night (-z)
function roofFolk(S, { stall = true } = {}) { const P = poppy(S, 'awe', [AX - 5.4, AY, AZ - 4.6], 180); const G = mk(S, GRAMPS, 'gramps', 'awe', [AX - 1.2, AY, AZ - 4.4], 184); const T = [townie(S, 0, [AX + 3.2, AY, AZ - 4.6], 176, 'ooh'), townie(S, 1, [AX + 8.0, AY, AZ - 4.0], 172, 'awe'), townie(S, 2, [AX - 3.2, AY, AZ + 0.2], 180, 'whoa'), townie(S, 5, [AX + 1.4, AY, AZ + 0.4], 180, 'happy'),
    townie(S, 3, [BX - 3.4, BY, BZ - 4.6], 186, 'awe'), townie(S, 6, [BX + 1.4, BY, BZ - 4.4], 178, 'ooh'), townie(S, 4, [RX - 4.6, RY, RZ - 4.8], 174, 'sparkle'), townie(S, 7, [RX + 4.6, RY, RZ - 4.6], 184, 'awe')];
  const St = stall ? stall45(S) : null; if (St) St.g.position.set(RX, RY, RZ + 0.6); const Se = stall ? mk(S, SELLER, 'seller', 'happy', [RX, RY, RZ + 2.6], 180) : null;
  const U = (t) => { P.pose(ps(idle(t, 1, 1), upLook(t, 1))); G.pose(ps(idle(t, 1, 2), upLook(t, 2))); T.forEach((a, i) => a.pose(ps(idle(t, 1, i + 3), upLook(t, i + 3), i % 3 === 0 ? { rFwd: 132, rUp: 10 } : i % 3 === 1 ? { rUp: 20, lUp: 20 } : {}))); if (Se) Se.pose(ps(idle(t, 1, 9), upLook(t, 9))); };
  return { P, G, T, St, Se, U }; }

// the last wide: the deck from behind, the moon, the town, Dusty asleep.  B(t, cam, p) — p 0..1 along one slow crane move shared by 64 and 65
function beauty(S, E) { const A = curtis(S, 'happy', [2.4, 0, -12.6], 184, true); const U = umbra(S, 'happy', [-2.4, 0, -12.6], 176, true); const M = dusty(S, [N45.moon[0] + 42, N45.moon[1] - 10, MZ]); M.cap.visible = true; E.crowd(160); E.key(42, 110, -128, 3.0, 1, 0xfff0d8);
  return (t, cam, p) => { A.pose(ps(idle(t), { nod: -24 })); U.pose(ps(idle(t, 0.6), { nod: -24 })); perch(M, t, { flap: 40, blink: 1, head: [0, 26] }); C(cam, 0, [0, lerp(22, 27, p), lerp(58, 64, p)], [0, 27, 64], [0, lerp(62, 66, p), -160], [0, 66, -160], 20); }; }

export const SHOTS_B = [
  // 35 — She ate the net.
  //   Blocking: the net slides off the antenna, into her mouth, pole and all, like a breadstick. Cut: Curtis looks at his empty glove.
  //   Camera: close on her head (lens 36) → Curtis medium, flat stare (lens 34).
  (S, cam) => { const { E, A, U } = UP(S, cam, { f: 'stunned', holes: 430, lit: 1 }); const M = dusty(S, [DX, DY, DZ]); const N = net45(S); E.key(DX - 8, DY + 4, -132, 2.6, 0, 0xfff0d8);
    return (t, d) => { const [i, p] = seg(t, d, [0.6]); E.update(t); U(t); A.pose(ps(idle(t), i ? { rFwd: 72, nod: 16 } : UPD(A), i ? {} : { rUp: 60 })); face(A, t, [[0, 'stunned'], [d * 0.6, 'flat']]); M.g.rotation.z = 0.12; const k = sm(t, 0.1, d * 0.5); perch(M, t, { head: [-6, 22], chew: chew(t), blink: 0 }); M.lit(true);
      M.head.updateMatrixWorld(true); const tip = M.head.localToWorld(V(-6.3, 7.3, 0.6)), mo = M.mouth(); N.visible = k < 0.98; N.position.set(lerp(tip.x + 0.3, mo.x, k), lerp(tip.y - 5.6, mo.y - 5.6 * (1 - k), k), lerp(tip.z + 0.9, mo.z + 0.6, k)); N.rotation.set(0.1, 0, lerp(0.12, 1.5, k)); N.scale.setScalar(1 - k * 0.7);
      const mh = M.headPos(); if (!i) C(cam, p, [mh.x - 7, mh.y + 2, mh.z + 23], [mh.x - 5, mh.y + 0.6, mh.z + 20], [mh.x - 3.2, mh.y + 2.6, mh.z], [mh.x - 1.4, mh.y - 0.2, mh.z], 28); else faceCam(cam, p, hd(A), 0, { dist: 6.4, lens: 34, side: 0.8 }); }; },
  // 36 — She ate my scarf. Then she burped. Silver dust.
  //   Blocking: his scarf stretches off his neck in one long striped noodle and vanishes into her mouth. She burps — a silver cloud rolls over him. He stands there, glittering, and blinks.
  //   Camera: wide two-shot for the noodle (lens 20) → her mouth (lens 40) → Curtis sparkling, deadpan (lens 36).
  (S, cam) => { const { E, A, U } = UP(S, cam, { f: 'appalled', holes: 430, lit: 1, ns: true }); const M = dusty(S, [DX, DY, DZ]); const Sc = scarf45(S, 1, 0, 0.7); const Du = dust45(S, 70), Sp = dust45(S, 60); E.key(DX - 8, DY + 4, -132, 2.6, 0, 0xfff0d8); const q = new THREE.Quaternion(), up = V(0, -1, 0);
    return (t, d) => { const [i, p] = seg(t, d, [0.38, 0.72]); E.update(t); U(t); M.g.rotation.z = 0.12; M.lit(i === 0); const T1 = d * 0.42; perch(M, t, { head: [-10, 26], chew: i === 0 ? chew(t) : t > T1 && t < T1 + 0.5 ? 1 : 0, blink: t > T1 && t < T1 + 0.4 ? 1 : 0 }); const mo = M.mouth();
      A.pose(ps(idle(t), i === 0 ? { lean: 14, nod: -14, rUp: 50, lUp: 50 } : i === 2 ? { rUp: 14, lUp: 14 } : UPD(A))); face(A, t, [[0, 'appalled'], [d * 0.72, 'unimpressed'], [d * 0.9, 'flat']]);
      const nk = hw(A, -1.25); const k = sm(t, 0, d * 0.36); const a = V(lerp(nk[0], mo.x, k), lerp(nk[1], mo.y, k), lerp(nk[2] + 0.7, mo.z, k)); const dir = mo.clone().sub(a); const L = dir.length(); Sc.visible = L > 0.4 && i === 0; Sc.position.copy(a); Sc.quaternion.copy(q.setFromUnitVectors(up, dir.normalize())); Sc.scale.set(1, Math.max(0.01, L), 1);
      Du.burst(t - T1, [mo.x - 0.6, mo.y - 0.4, mo.z + 1], [-2.4, -1.6, 0.6], 3.4, 2.0, 0.7); Sp.burst(i === 2 ? 0.35 + (t % 0.6) * 0.15 : -1, [CX - 1, CY + 3.6, CZ + 0.6], [0, 0, 0], 2.4, 9, 0.3);
      if (i === 0) C(cam, p, [CX + 13, CY + 12, CZ + 46], [CX + 13.6, CY + 12, CZ + 43], [CX + 12.6, CY + 12.4, CZ], [CX + 12.6, CY + 12.4, CZ], 20); else if (i === 1) C(cam, p, [mo.x - 5, mo.y - 2, mo.z + 17], [mo.x - 5.6, mo.y - 2.4, mo.z + 18.5], [mo.x - 0.6, mo.y, mo.z], [mo.x - 1.4, mo.y - 0.6, mo.z], 40); else faceCam(cam, p, hd(A), 0, { dist: 6.0, lens: 36, side: -0.7 }); }; },
  // 37 — I blew out the lantern, and she finally sat down.
  //   Blocking: Curtis, still silver, lifts the lantern off its pole, takes a breath (anticipation) and blows; the flame dies and everything goes blue. Cut: the orange sparks leave her eyes; she drifts up and away.
  //   Camera: close on Curtis and the lantern (lens 36) → low wide after her as she climbs (lens 22).
  (S, cam) => { const { E, A, U, L } = UP(S, cam, { f: 'determined', holes: 430, lit: 1, ns: true }); const M = dusty(S, [DX, DY, DZ]); E.key(DX - 8, DY + 4, -132, 2.2, 0, 0xdfe8ff);
    return (t, d) => { const [i, p] = seg(t, d, [0.46]); E.update(t); U(t, { hand: 'L' }); const T0 = d * 0.3; A.pose(ps(idle(t), { lFwd: 84, lUp: -6, turn: 24 }, anticipate(t, T0, 1.6), t > T0 && t < T0 + 0.4 ? { lean: 10, nod: 6 } : {}, i ? UPD(A) : {})); face(A, t, [[0, 'determined'], [T0 - 0.05, 'ooh'], [T0 + 0.45, 'relieved']]); L.set(t < T0 + 0.15 ? 1 : 0);
      const k = sm(t, d * 0.5, d + 0.4); M.g.position.set(DX - k * 14, DY + k * 34, DZ); M.g.rotation.z = 0.12 * (1 - k); M.lit(t < T0 + 0.15); k > 0.02 ? flap(M, t * 0.55, { head: [0, 10] }) : perch(M, t, { head: [-10, 26], blink: t > T0 + 0.2 && t < T0 + 0.36 ? 1 : 0 });
      const h = hd(A); if (!i) C(cam, p, [h[0] - 1.0, h[1] + 0.4, h[2] + 9.6], [h[0] - 0.9, h[1] + 0.3, h[2] + 8.6], [h[0] + 0.3, h[1] - 0.7, h[2]], [h[0] + 0.3, h[1] - 0.7, h[2]], 32); else C(cam, p, [CX + 2, CY + 1, CZ + 26], [CX + 3, CY + 0.6, CZ + 24], [CX + 14, CY + 20, CZ], [CX + 12, CY + 34, CZ], 22); }; },
  // 38 — On the curtain rail. Which bent.
  //   Blocking: far above, she settles onto the great brass rail and folds her wings. A long metal groan — and the rail sags into a V under her; she sinks with it, looks down, and smiles apologetically.
  //   Camera: low angle straight up the curtain to the rail (lens 20; scale shot), shake on the bend.
  (S, cam) => { const E = W(S, cam, { holes: 430, at: [30, 170, -150], cloud: false }); E.focus(30, 170, -150); const M = dusty(S, [30, 230, -152]); E.key(22, 176, -128, 4.2, 0, 0xfff0d8); E.key(40, 196, -138, 3.0, 1, 0xdfe8ff);
    return (t, d) => { E.update(t); const T0 = d * 0.3, T1 = d * 0.52; const u = t - T1; const b = u < 0 ? 0 : 1 - Math.exp(-u * 3.4) * Math.cos(u * 7.5); const ry = E.bend(b); const y = t < T0 ? lerp(226, ry + 8.4, Math.pow(t / T0, 1.5)) : ry + 8.4; M.g.position.set(30, y, -152); t < T0 ? flap(M, t, { head: [0, 20] }) : perch(M, t, { flap: 56, head: [0, sml([[T1 + 0.5, 10], [T1 + 0.9, 34]], t)], ant: u > 0.4 ? -14 : 4 });
      C(cam, t / d, [18, 148, -104], [20, 150, -108], [30, 196, -156], [30, 190, -156], 20); shake(cam, t, T1, 1.6, 1.0); }; },
  // 39 — The night slid half open, at two in the morning.
  //   Blocking: from the Night Works: the whole curtain slides downhill along the bent rail and bunches up on the right — and half the sky is blazing afternoon at 2 AM. Curtis, tiny at the fence, clutches his cap.
  //   Camera: very wide from behind the deck (lens 16), slow push; the light floods across the town left to right.
  (S, cam) => { const E = DK(S, cam, { holes: 430, sky: true, days: '0' }); E.bend(1); E.clock(2); const M = dusty(S, [30, N45.rail - 13.7 + 8.4, -152]); const A = curtis(S, 'terror', [-2, 0, -9], 180, true);
    return (t, d) => { E.update(t); const k = sm(t, 0.15, d * 0.78); E.edge(lerp(-520, 30, k)); E.light(lerp(1, 0.2, k)); perch(M, t, { flap: 56, head: [0, 30] }); A.pose(ps(idle(t), hit([[0.2, { rUp: 20, lUp: 20 }], [0.6, { rUp: 150, lUp: 150, nod: -20 }]], t), { bob: Math.abs(Math.sin(t * 9)) * 0.1 * k }));
      C(cam, t / d, [2, 17, 50], [0, 15, 42], [-14, 40, -160], [-10, 44, -160], 16); }; },
  // 40 — Roosters everywhere. Total chaos.
  //   Blocking: a rooster on a chimney throws its head back and crows at the 2 AM sun. Cut: three neighbours in pyjamas on a roof — one shields his eyes, one yawns with her whole body, one shakes a fist at the rooster.
  //   Camera: close low on the rooster (lens 34) → medium on the three (lens 20).
  (S, cam) => { const E = W(S, cam, { time: 'half', holes: 430, roofs: true, at: N45.roofA }); E.focus(AX, AY, AZ); E.bend(1); const Ro = rooster45(S, 1.25); Ro.g.position.set(AX + 6.4, AY + 5.9, AZ + 4.6); Ro.g.rotation.y = 100 * D; const T = [townie(S, 1, [AX - 6.0, AY, AZ - 3.0], 172, 'wince'), townie(S, 0, [AX + 0.4, AY, AZ - 4.2], 180, 'drowsy'), townie(S, 6, [AX + 5.6, AY, AZ - 3.2], 196, 'furious')]; E.key(AX, AY + 5, AZ - 12, 1.3);
    return (t, d) => { const [i, p] = seg(t, d, [0.42]); E.update(t); Ro.crow(hn([[0.05, 0], [0.3, 1], [d * 0.36, 1], [d * 0.42, 0.3], [d * 0.6, 1]], t)); Ro.g.position.y = AY + 5.9 + Math.abs(Math.sin(t * 7)) * 0.08;
      T[0].pose(ps(idle(t, 1, 1), { rFwd: 132, rUp: 26, nod: -6, lean: -5 })); T[1].pose(ps(idle(t, 1, 2), hit([[d * 0.45, { rUp: 30, lUp: 30 }], [d * 0.7, { rUp: 150, lUp: 140, nod: -16, lean: -8 }]], t))); face(T[1], t, [[0, 'drowsy'], [d * 0.62, 'yell']]); T[2].pose(ps(idle(t, 1, 3), { lUp: 128 + Math.sin(t * 12) * 12, lFwd: 20, turn: -36, nod: -16 }));
      if (!i) C(cam, p, [AX + 2.4, AY + 5.4, AZ - 6.6], [AX + 3.0, AY + 6.0, AZ - 5.4], [AX + 6.4, AY + 7.0, AZ + 4.6], [AX + 6.4, AY + 7.3, AZ + 4.6], 34); else C(cam, p, [AX + 1.6, AY + 6.6, AZ - 20.5], [AX + 0.8, AY + 6.2, AZ - 19], [AX + 0.4, AY + 3.0, AZ - 3.6], [AX + 0.4, AY + 3.0, AZ - 3.6], 20); }; },
  // 41 — Friday came. So did my boss.
  //   Blocking: the night is a sieve: thousands of holes. The airship is parked on the deck; the Director walks across to Curtis, who waits with his cap in his hands.
  //   Camera: low wide from the deck floor with the riddled sky over them, lens 20, slow push.
  (S, cam) => { const E = DK(S, cam, { holes: 1600, days: '0' }); const { A, U } = PAIR(S, 'nervous', 'stern', { ns: true }); parkBlimp(S);
    return (t, d) => { E.update(t); const k = sm(t, -0.1, d * 0.75); place(U, lerp(8.6, 2.5, k), 0, lerp(-6.5, -2.2, k), -40); U.pose(ps(k < 0.98 ? walk(t, 1.15, 30) : idle(t, 0.6), { nod: -4 })); A.pose(ps(idle(t), look(lookAt(A, hd(U)), 0.6), { rFwd: 42, lFwd: 42, rUp: -20, lUp: -20, nod: 8 })); face(A, t, [[0, 'nervous'], [d * 0.7, 'wince']]);
      C(cam, t / d, [-9.5, 1.5, 12.5], [-8.2, 1.9, 11], [1, 8.5, -6], [1, 8, -6], 20); }; },
  // 42 — She counted the holes. She gave up at nine thousand.
  //   Blocking: she counts, finger jabbing across the sky, lips moving, faster and faster. Cut: the arm drops; her shoulders go; Curtis looks at his boots.
  //   Camera: 3/4 on her with the stars behind (lens 30) → two-shot (lens 24).
  (S, cam) => { const E = DK(S, cam, { holes: 1600, days: '0' }); const { A, U } = PAIR(S, 'nervous', 'stern', { ns: true }); parkBlimp(S);
    return (t, d) => { const [i, p] = seg(t, d, [0.52]); E.update(t); if (!i) { A.root.visible = false; U.pose(ps(idle(t, 0.6), talk(t, 0.6), { rFwd: 150 + Math.abs(Math.sin(t * (7 + t * 2))) * 12, rUp: -30 + t * 26, nod: -24, turn: -20 + t * 16 })); faceCam(cam, p, hd(U, 0.3), -24, { dist: 7.4, lens: 30, side: -1.6, up: -1.0, look: 0.2 }); }
      else { A.root.visible = true; U.pose(ps(idle(t, 0.6), hit([[d * 0.52, { rFwd: 150, nod: -24 }], [d * 0.52 + 0.4, { rFwd: 0, nod: 16, lean: 8, bob: -0.12 }]], t))); A.pose(ps(idle(t), { nod: 20, rFwd: 42, lFwd: 42, rUp: -20, lUp: -20 })); C(cam, p, [-0.8, 4.6, 12.0], [-0.2, 4.5, 11.2], [0, 4.2, -2.2], [0, 4.2, -2.2], 24); }
      face(U, t, [[0, 'stern'], [d * 0.52, 'exhausted']]); }; },
  // 43 — "Curtis, you're fired. Bring back the lid."
  //   Blocking: she straightens, points at him — "fired" — then jerks her thumb at the dark behind the hill. Cut: Curtis takes his cap off and holds it to his chest; his chin wobbles.
  //   Camera: close on her, low (lens 36) → close on him, high (lens 38), slow push.
  (S, cam) => { const E = DK(S, cam, { holes: 1600, days: '0' }); const { A, U } = PAIR(S, 'frown', 'furious', { ns: true }); parkBlimp(S);
    return (t, d) => { const [i, p] = seg(t, d, [0.62]); E.update(t); U.pose(ps(idle(t, 0.6), talk(t), look(lookAt(U, hd(A)), 0.6), hit([[0.1, { rFwd: 0 }], [0.4, { rFwd: 88, lean: 6 }], [d * 0.36, { rFwd: 88, lean: 6 }], [d * 0.5, { rFwd: -20, rUp: 96 }]], t))); face(U, t, [[0, 'furious'], [d * 0.4, 'stern']]);
      A.pose(ps(idle(t), { nod: 4 + 8 * sm(t, d * 0.62, d), rFwd: 62, lFwd: 62, rUp: -24, lUp: -24, bob: Math.sin(t * 17) * 0.012 })); face(A, t, [[0, 'frown'], [d * 0.7, 'tearful']]); A.root.visible = !!i; U.root.visible = !i;
      if (!i) faceCam(cam, p, hd(U, 0.4), -24, { dist: 6.2, lens: 36, side: -0.8, up: -0.6 }); else faceCam(cam, p, hd(A), 24, { dist: 6.4, lens: 36, side: 0.8, up: -0.5 }); }; },
  // 44 — Then we heard it, from the town below.
  //   Blocking: both freeze. Her thumb is still in the air. Two heads turn, slowly, toward the edge of the deck. Cut: seen from outside the fence, two faces lean over and look down.
  //   Camera: two-shot (lens 24) → low reverse angle from beyond the fence (lens 28).
  (S, cam) => { const E = DK(S, cam, { holes: 1600, days: '0' }); const P = PAIR(S, 'tearful', 'stern', { ns: true }); const F = FENCE(S, 'eyebrow', 'stern'); parkBlimp(S); E.key(0, 4.6, -23, 1.7, 0, 0xdfe8ff);
    return (t, d) => { const [i, p] = seg(t, d, [0.5]); E.update(t); [P.A, P.U].forEach(a => { a.root.visible = !i; }); [F.A, F.U].forEach(a => { a.root.visible = !!i; });
      if (!i) { const k = sml([[d * 0.14, 0], [d * 0.4, 1]], t); P.U.pose(ps(idle(t, 0.5), { rUp: 96, rFwd: -20, turn: 68 * k })); P.A.pose(ps(idle(t), { rFwd: 62, lFwd: 62, rUp: -24, lUp: -24, turn: -68 * sml([[d * 0.2, 0], [d * 0.46, 1]], t), nod: 10 * (1 - k) })); face(P.A, t, [[0, 'tearful'], [d * 0.2, 'eyebrow']]); C(cam, p, [0.4, 4.6, 11.4], [0, 4.6, 10.6], [0, 4.3, -2.2], [0, 4.3, -2.2], 24); }
      else { F.A.pose(ps(idle(t), { lean: 12, nod: 22, rFwd: 34, lFwd: 34 })); F.U.pose(ps(idle(t, 0.6), { lean: 9, nod: 20, rFwd: 30, lFwd: 30 })); face(F.A, t, [[0, 'eyebrow'], [d * 0.78, 'whoa']]); C(cam, p, [0.3, 2.2, -25.5], [0, 2.6, -24.5], [0, 4.5, -13], [0, 4.5, -13], 22); } }; },
  // 45 — "Ooooh."
  //   Blocking: over their shoulders, the town: every street and square full of small upturned faces in pyjamas, lamps lit, all looking at the holes. One long "Ooooh" floats up.
  //   Camera: high over the fence, tilting down into the town (lens 22; scale shot: a crowd of hundreds).
  (S, cam) => { const E = DK(S, cam, { holes: 1600, days: '0', roofs: true }); const F = FENCE(S, 'whoa', 'stern'); E.crowd(160);
    return (t, d) => { E.update(t); F.A.pose(ps(idle(t), { lean: 12, nod: 22, rFwd: 34, lFwd: 34 })); F.U.pose(ps(idle(t, 0.6), { lean: 9, nod: 20, rFwd: 30, lFwd: 30 })); C(cam, t / d, [0, 9.5, -2.5], [0, 10.5, -5], [0, -30, -90], [0, -40, -96], 22); }; },
  // 46 — The whole town was out on the rooftops, looking up.
  //   Blocking: three rooftops strung with fairy lights, crowded: a little girl and her grandpa, couples, a man in a top hat already setting out a table, all with their heads tipped back and their mouths open.
  //   Camera: crane sweep across the roofs from the night side, lens 20 (crowd shot: 11 avatars + the streets below).
  (S, cam) => { const E = W(S, cam, { holes: 1600, roofs: true, at: N45.roofA }); E.focus(AX, AY, AZ); E.crowd(160); const R = roofFolk(S);
    return (t, d) => { E.update(t); R.U(t); C(cam, t / d, [AX - 20, AY + 11, AZ - 36], [AX + 6, AY + 8, AZ - 32], [AX - 4, AY + 2.4, AZ - 3], [AX + 6, AY + 2.6, AZ - 3], 20); }; },
  // 47 — Nobody had ever looked up before.
  //   Blocking: faces, one after another, lit from below by the fairy lights: Grandpa slowly pushes his glasses up; a woman covers her mouth; a man forgets he is holding a toothbrush hand in the air.
  //   Camera: slow lateral track in close-up along the row, lens 40.
  (S, cam) => { const E = W(S, cam, { holes: 1600, roofs: true, at: N45.roofA }); E.focus(AX, AY, AZ); const R = roofFolk(S, { stall: false });
    return (t, d) => { E.update(t); R.U(t); R.G.pose(ps(idle(t, 1, 2), upLook(t, 2), hit([[d * 0.1, { rFwd: 0 }], [d * 0.4, { rFwd: 124, rUp: 14 }]], t))); face(R.G, t, [[0, 'awe'], [d * 0.5, 'softsmile']]); R.T[0].pose(ps(idle(t, 1, 3), upLook(t, 3), hit([[d * 0.4, { lFwd: 0 }], [d * 0.62, { lFwd: 126, lUp: 12 }]], t)));
      const x = lerp(AX - 2.4, AX + 6.0, sm(t, 0, d)); C(cam, 0, [x + 1.4, AY + 4.0, AZ - 13.6], [x, AY + 4, AZ - 13], [x, AY + 4.5, AZ - 4.5], [x, AY + 4.5, AZ - 4.5], 40); }; },
  // 48 — A little girl pointed at the brightest hole.
  //   Blocking: Poppy bounces on her toes and stabs a finger at the sky (anticipation, overshoot); Grandpa follows the finger, squinting.
  //   Camera: low 3/4 from the parapet, tilting up along her arm, lens 30.
  (S, cam) => { const E = W(S, cam, { holes: 1600, roofs: true, at: N45.roofA }); E.focus(AX, AY, AZ); const R = roofFolk(S, { stall: false });
    return (t, d) => { E.update(t); R.U(t); const T0 = d * 0.3; R.P.pose(ps(idle(t, 1, 1), anticipate(t, T0, 1.5), hit([[T0, { rFwd: 20, nod: -20 }], [T0 + 0.3, { rFwd: 152, rUp: 8, nod: -30, bob: 0.1 }]], t), { bob: t > T0 + 0.3 ? Math.abs(Math.sin(t * 8)) * 0.06 : 0 })); face(R.P, t, [[0, 'awe'], [T0, 'sparkle']]);
      R.G.pose(ps(idle(t, 1, 2), t > T0 + 0.5 ? { nod: -30, turn: -16, rFwd: 124, rUp: 14 } : look(lookAt(R.G, hd(R.P)), 0.8))); face(R.G, t, [[0, 'happy'], [T0 + 0.5, 'eyebrow']]); const h = hd(R.P); C(cam, t / d, [h[0] - 1.2, AY + 3.6, AZ - 13.4], [h[0] - 0.8, AY + 3.5, AZ - 12.6], [h[0] + 0.8, h[1] + 0.3, h[2]], [h[0] + 0.8, h[1] + 0.6, h[2]], 32); }; },
  // 49 — "That one's mine. I'm calling it Gerald."
  //   Blocking: Poppy, hands on hips, announces it to the whole roof; a nod on "Gerald". Cut: her star — one hole, a little bigger and brighter than the rest, twinkling.
  //   Camera: close-up, low angle (lens 36) → her point of view up at the star, slow push (lens 34).
  (S, cam) => { const E = W(S, cam, { holes: 1600, roofs: true, at: N45.roofA }); E.focus(AX, AY, AZ); const R = roofFolk(S, { stall: false }); const st = new THREE.Sprite(new THREE.SpriteMaterial({ color: 0xfff2cc, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending })); const sx = 36, sy = 30; st.position.set(sx, sy, fold45(sx) + 3); S.add(st);
    const cv = document.createElement('canvas'); cv.width = cv.height = 128; const c = cv.getContext('2d'); const g = c.createRadialGradient(64, 64, 2, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.2, 'rgba(255,255,255,0.6)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); c.fillRect(62, 0, 4, 128); c.fillRect(0, 62, 128, 4); st.material.map = new THREE.CanvasTexture(cv);
    return (t, d) => { const [i, p] = seg(t, d, [0.64]); E.update(t); R.U(t); R.P.pose(ps(idle(t, 1, 1), talk(t), { rUp: 34, lUp: 34, rFwd: -10, lFwd: -10, nod: -8 }, hit([[d * 0.44, { nod: 0 }], [d * 0.52, { nod: 14 }], [d * 0.6, { nod: -6 }]], t))); face(R.P, t, [[0, 'cheese'], [d * 0.5, 'smug']]); st.scale.setScalar(9 + Math.sin(t * 7) * 1.6 + Math.sin(t * 13) * 0.8);
      if (!i) faceCam(cam, p, hd(R.P), 180, { dist: 5.2, lens: 36, side: 0.7, up: -0.5 }); else C(cam, p, [AX - 5.4, AY + 5, AZ - 8], [AX - 6.4, AY + 6, AZ - 11], [sx, sy, -160], [sx, sy, -160], 34, 44); }; },
  // 50 — A sailor steered home by them.
  //   Blocking: out on the dark water a little sloop with one lantern: the old sailor at the wheel looks up, picks his star, and turns the wheel toward the harbour lamps.
  //   Camera: close 3/4 from ahead of the boat (lens 30) → wide from astern, the boat tiny under the whole sky (lens 20; scale shot).
  (S, cam) => { const E = W(S, cam, { holes: 1600, at: N45.boat }); E.focus(...N45.boat); const B = boat45(S); B.g.position.set(...N45.boat); const A = mk(S, SAILOR, 'sailor', 'happy', [0, 0, 0], 90); if (A.blob) A.blob.visible = false; E.key(N45.boat[0] + 2, -62, N45.boat[2] + 8, 0.9);
    return (t, d) => { const [i, p] = seg(t, d, [0.52]); E.update(t); B.bob(t); const x = N45.boat[0] + t * 2.6; B.g.position.x = x; B.wheel.rotation.z = Math.sin(t * 1.6) * 0.5; place(A, x - 4.6, B.g.position.y + 1.6, N45.boat[2], 90); A.root.rotation.z = B.g.rotation.z;
      A.pose(ps(idle(t), { lFwd: 70, nod: -24, turn: -30 }, hit([[d * 0.2, { rFwd: 70 }], [d * 0.4, { rFwd: 150, rUp: 10 }]], t))); face(A, t, [[0, 'happy'], [d * 0.3, 'awe'], [d * 0.8, 'softsmile']]); const h = hw(A);
      if (!i) C(cam, p, [h[0] + 7.2, h[1] - 0.4, h[2] + 5.6], [h[0] + 6.4, h[1] - 0.2, h[2] + 5.0], [h[0], h[1], h[2]], [h[0], h[1], h[2]], 30); else C(cam, p, [x - 34, -62, N45.boat[2] + 26], [x - 30, -60, N45.boat[2] + 24], [x + 10, -44, -150], [x + 12, -40, -150], 20); }; },
  // 51 — Somebody was already selling telescopes.
  //   Blocking: the man in the top hat behind a striped stall — TELESCOPES, FIVE CENTS — waving one over his head; a customer squints up through his new one the wrong way round; another holds out a coin.
  //   Camera: 3/4 on the stall from the parapet, push-in, lens 24.
  (S, cam) => { const E = W(S, cam, { holes: 1600, roofs: true, at: N45.roofC }); E.focus(RX, RY, RZ); const St = stall45(S); St.g.position.set(RX, RY, RZ + 0.6); const Se = mk(S, SELLER, 'seller', 'cheese', [RX, RY, RZ + 2.9], 180); const c1 = townie(S, 4, [RX - 3.6, RY, RZ - 3.4], 150, 'sparkle'), c2 = townie(S, 2, [RX + 3.4, RY, RZ - 3.6], 30, 'eager'); const Sc = scope45(S, 2.2), S2 = scope45(S, 1.8);
    return (t, d) => { E.update(t); Se.pose(ps(idle(t), talk(t, 0.8), { rUp: 138 + Math.sin(t * 6) * 12, lFwd: 60 + Math.sin(t * 3) * 10 })); let w = pinky(Se, 'R'); Sc.position.set(w.x, w.y + 0.3, w.z); Sc.rotation.set(0.3, 0, Math.sin(t * 6) * 0.4);
      c1.pose(ps(idle(t, 1, 3), { rFwd: 142, rUp: -14, nod: -26 })); w = pinky(c1, 'R'); S2.position.set(w.x, w.y + 0.5, w.z - 0.2); S2.rotation.set(-0.9, 0.5, 0); c2.pose(ps(idle(t, 1, 5), { rFwd: 78 + Math.sin(t * 5) * 6, nod: -4 }));
      C(cam, t / d, [RX - 9.5, RY + 5.2, RZ - 14], [RX - 8, RY + 5, RZ - 12.5], [RX + 0.4, RY + 4.2, RZ + 0.5], [RX + 0.4, RY + 4.2, RZ + 0.5], 24); }; },
  // 52 — My boss looked at the town. Then at the moth.
  //   Blocking: at the fence the Director looks down at the town … then her head turns, slowly, up and across the sky. Cut: the moth, mid-bite, caught. She stops chewing. She tries a small wave.
  //   Camera: close on the Director from beyond the fence (lens 36) → long lens on the moth (lens 44).
  (S, cam) => { const E = DK(S, cam, { holes: 1600, days: '0' }); const F = FENCE(S, 'nervous', 'stern'); const M = dusty(S, [-36, 62, MZ]); E.key(-1, 3.6, -22, 1.0, 0, 0xdfe8ff); E.key(-36, 66, -128, 3.4, 1, 0xfff0d8);
    return (t, d) => { const [i, p] = seg(t, d, [0.5]); E.update(t); const mp = [-36, 69, MZ]; const k = sml([[d * 0.2, 0], [d * 0.46, 1]], t); const l = lookAt(F.U, mp); F.U.pose(ps(idle(t, 0.6), { lean: 9 * (1 - k), nod: lerp(20, l.nod * 0.8, k), turn: l.turn * 0.9 * k, rFwd: 30, lFwd: 30 })); F.A.pose(ps(idle(t), look(lookAt(F.A, hd(F.U)), 0.7), { rFwd: 40, lFwd: 40, rUp: -20, lUp: -20 }));
      perch(M, t, { snack: true, arms: i && p > 0.55 ? 0.6 : 1, chew: i && p > 0.22 ? 0 : chew(t), head: [6, 10], blink: i && p > 0.3 && p < 0.4 ? 1 : 0 }); if (i && p > 0.55) M.arms[1].rotation.set(-0.5, 0, -2.3 + Math.sin(t * 10) * 0.3);
      if (!i) faceCam(cam, p, hd(F.U, 0.3), 174, { dist: 6.6, lens: 36, side: 0.9, up: -1.2 }); else C(cam, p, [-6, 9, -12], [-7, 10, -16], [-36, 66, MZ], [-36, 67, MZ], 44); }; },
  // 53 — "How much does it eat?"
  //   Blocking: the Director, still looking up, asks it out of the corner of her mouth; only at the end does her head tip toward Curtis.
  //   Camera: close-up, low, from beyond the fence, lens 38.
  (S, cam) => { const E = DK(S, cam, { holes: 1600, days: '0' }); const F = FENCE(S, 'nervous', 'eyebrow'); F.A.root.visible = false; E.key(-1, 3.6, -22, 1.0, 0, 0xdfe8ff);
    return (t, d) => { E.update(t); F.U.pose(ps(idle(t, 0.6), talk(t), { nod: -16, turn: sml([[0, 34], [d * 0.6, 34], [d * 0.9, -30]], t), rFwd: 30, lFwd: 30 })); face(F.U, t, [[0, 'eyebrow'], [d * 0.7, 'stern']]); faceCam(cam, t / d, hd(F.U, 0.3), 174, { dist: 6.0, lens: 38, side: -0.6, up: -0.9 }); }; },
  // 54 — "About four hundred a night."
  //   Blocking: Curtis, cap twisting in his hands, answers like a man confessing; a hopeful little shrug at the end.
  //   Camera: close-up from beyond the fence, lens 38, push-in.
  (S, cam) => { const E = DK(S, cam, { holes: 1600, days: '0' }); const F = FENCE(S, 'nervous', 'stern'); F.U.root.visible = false; E.key(1, 3.6, -22, 1.0, 0, 0xdfe8ff);
    return (t, d) => { E.update(t); F.A.pose(ps(idle(t), talk(t), { rFwd: 46, lFwd: 46, rUp: -20 + Math.sin(t * 7) * 5, lUp: -20 - Math.sin(t * 7) * 5, turn: 26 }, hit([[d * 0.62, { rUp: 0, lUp: 0 }], [d * 0.8, { rUp: 26, lUp: 26, tilt: 7, bob: 0.05 }]], t))); face(F.A, t, [[0, 'nervous'], [d * 0.64, 'cheese']]); faceCam(cam, t / d, hd(F.A), 186, { dist: 6.0, lens: 38, side: 0.7, up: -0.3 }); }; },
  // 55 — "Hire it."
  //   Blocking: the Director, flat, two words, already turning back to the sky; the corner of her mouth goes up a millimetre.
  //   Camera: extreme close-up, slow push, lens 44.
  (S, cam) => { const E = DK(S, cam, { holes: 1600, days: '0' }); const F = FENCE(S, 'stunned', 'flat'); F.A.root.visible = false; E.key(-1, 3.6, -22, 1.0, 0, 0xdfe8ff);
    return (t, d) => { E.update(t); F.U.pose(ps(idle(t, 0.5), talk(t, t < d * 0.5 ? 0.8 : 0), { nod: -6, turn: sml([[0, -30], [d * 0.45, -30], [d * 0.8, 20]], t), rFwd: 30, lFwd: 30 })); face(F.U, t, [[0, 'flat'], [d * 0.62, 'smug']]); faceCam(cam, t / d, hd(F.U, 0.1), 174, { dist: 5.6, lens: 44, side: -0.5, up: -0.5 }); }; },
  // 56 — So now the moth works nights. We call her Dusty.
  //   Blocking: Dusty at work beside the cradle in a little staff cap, nibbling one neat hole at a time. Curtis points to the next spot like a foreman and gives a thumbs-up.
  //   Camera: wide two-shot of man and moth against the stars, slow push, lens 22.
  (S, cam) => { const { E, A, U } = UP(S, cam, { f: 'happy', holes: 1600, lit: 0.5, ns: true }); const M = dusty(S, [DX, DY, DZ]); M.cap.visible = true; E.key(DX - 8, DY + 4, -130, 3.0, 0, 0xfff0d8); E.key(CX, CY + 6, CZ + 9, 0.8, 1);
    return (t, d) => { E.update(t); U(t); M.g.rotation.z = 0.1; perch(M, t, { snack: true, arms: 1, chew: (t % 1.2) < 0.5 ? chew(t) : 0, head: [-14, 16] }); A.pose(ps(idle(t), UPD(A, 0.5), hit([[0.2, { lFwd: 0 }], [0.6, { lFwd: 60, lUp: 110 }], [d * 0.55, { lFwd: 60, lUp: 110 }], [d * 0.7, { lFwd: 96, lUp: 20 }]], t))); face(A, t, [[0, 'happy'], [d * 0.6, 'cheerful']]);
      C(cam, t / d, [CX + 11, CY + 12, CZ + 66], [CX + 12, CY + 13, CZ + 58], [CX + 13, CY + 14, CZ], [CX + 13, CY + 14.4, CZ], 20); }; },
  // 57 — She gets paid in scarves.
  //   Blocking: Curtis pulls a fresh striped scarf from his pocket and tosses it up (anticipation); it sails into her mouth and goes down like spaghetti; her antennae quiver with joy.
  //   Camera: low behind Curtis, following the scarf up to her face, lens 24.
  (S, cam) => { const { E, A, U } = UP(S, cam, { f: 'cheerful', holes: 1600, lit: 0.5, ns: true }); const M = dusty(S, [DX, DY - 2, DZ]); M.cap.visible = true; const Sc = scarf45(S, 6.5, 0, 1.7); E.key(DX - 8, DY + 2, -130, 3.0, 0, 0xfff0d8); E.key(CX, CY + 6, CZ + 9, 0.8, 1);
    return (t, d) => { E.update(t); U(t); const T0 = d * 0.3, T1 = d * 0.58; M.g.rotation.z = 0.1; const mo0 = M.mouth(); perch(M, t, { head: [-18, 30], chew: t > T1 ? chew(t) : t > T0 ? 1 : 0, ant: t > T1 + 0.4 ? Math.sin(t * 22) * 12 : 4, blink: t > T1 + 0.5 && t < T1 + 0.9 ? 1 : 0 });
      A.pose(ps(idle(t), UPD(A, 0.6), anticipate(t, T0, 1.6), hit([[0, { rFwd: 40, rUp: 0 }], [T0, { rFwd: 30, rUp: 0 }], [T0 + 0.22, { rFwd: 60, rUp: 150 }], [d * 0.8, { rFwd: 20, rUp: 30 }]], t))); face(A, t, [[0, 'cheerful'], [T1 + 0.3, 'happy']]);
      const w = pinky(A, 'R'); const k = sm(t, T0 + 0.1, T1); if (t < T0 + 0.1) { Sc.position.set(w.x, w.y + 0.2, w.z + 0.3); Sc.rotation.set(0, 0, 0); } else { Sc.position.set(lerp(w.x, mo0.x, k), lerp(w.y, mo0.y, k) + Math.sin(k * Math.PI) * 5, lerp(w.z, mo0.z + 0.6, k)); Sc.rotation.z = -k * 2.2; } Sc.userData.wave(t, 1.5); Sc.scale.setScalar(1 - sm(t, T1, T1 + 0.5) * 0.98); Sc.visible = t < T1 + 0.5;
      C(cam, t / d, [CX + 8, CY + 4, CZ + 54], [CX + 11, CY + 8, CZ + 50], [CX + 11, CY + 9, CZ], [CX + 14, CY + 13, CZ], 22); }; },
  // 58 — The little girl says they're stars. It's catching on.
  //   Blocking: Poppy on her roof beside a chalkboard that says STARS, tapping it with a stick like a teacher; three neighbours repeat it after her; one puts a hand up.
  //   Camera: medium from the parapet, slow push, lens 24.
  (S, cam) => { const E = W(S, cam, { holes: 1600, roofs: true, at: N45.roofA }); E.focus(AX, AY, AZ); const P = poppy(S, 'cheese', [AX - 4.0, AY, AZ - 3.6], 150); const Bd = board45(S, ['STARS', '*  *   *'], [4.6, 2.8], [AX - 7.6, AY + 3.5, AZ - 2.4], 168, { bg: '#21402f', fg: '#f2efe6', border: '#8a5a33', glow: 0.25 }); for (const x of [-1.6, 1.6]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.2, 3.6, 0.2), new THREE.MeshStandardMaterial({ color: 0x8a5a33 })); l.position.set(AX - 7.6 + x, AY + 1.6, AZ - 2.2); S.add(l); }
    const T = [townie(S, 4, [AX + 0.6, AY, AZ - 5.0], 214, 'eager'), townie(S, 1, [AX + 3.4, AY, AZ - 2.4], 218, 'happy'), townie(S, 3, [AX - 0.6, AY, AZ - 0.2], 205, 'cheerful')];
    return (t, d) => { E.update(t); P.pose(ps(idle(t, 1, 1), talk(t, 0.7), { lFwd: 60, lUp: 60 + Math.abs(Math.sin(t * 5)) * 16, turn: 30 })); face(P, t, [[0, 'cheese'], [d * 0.6, 'smug']]); T[0].pose(ps(idle(t, 1, 2), hit([[d * 0.4, { rUp: 0 }], [d * 0.55, { rUp: 160 }]], t), { bob: Math.abs(Math.sin(t * 6)) * 0.05 })); T[1].pose(ps(idle(t, 1, 3), talk(t + 1, 0.5), { nod: -6 })); T[2].pose(ps(idle(t, 1, 4), { rFwd: 100, rUp: -12, nod: 6 }));
      C(cam, t / d, [AX - 3.2, AY + 4.8, AZ - 21], [AX - 3.4, AY + 4.5, AZ - 19], [AX - 3.4, AY + 3.2, AZ - 3], [AX - 3.4, AY + 3.2, AZ - 3], 22); }; },
  // 59 — I haven't patched one in years.
  //   Blocking: Curtis on his bench under ten thousand stars, mug of tea steaming, needle stuck in the bench arm gathering dust. He takes a long, contented sip.
  //   Camera: front medium, gentle push, lens 30.
  (S, cam) => { const E = DK(S, cam, { holes: 1600, days: '0' }); const A = curtis(S, 'chill', [N45.bench[0] - 0.6, 0, N45.bench[1] + 0.25], 10, true); sitOn(A, N45.seat); const Cp = cup45(S); const N = needle45(S, 1.3); N.position.set(N45.bench[0] + 2.2, 1.5, N45.bench[1] + 0.5); N.rotation.z = -0.3; E.key(-5, 5, 9, 0.8);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), { rLeg: 90, lLeg: 90, lean: -6, nod: -8 }, hit([[0, { rFwd: 70, rUp: -6 }], [d * 0.36, { rFwd: 70, rUp: -6 }], [d * 0.56, { rFwd: 124, rUp: -16, nod: 6 }], [d * 0.84, { rFwd: 124, rUp: -16 }], [d, { rFwd: 76 }]], t))); face(A, t, [[0, 'chill'], [d * 0.9, 'softsmile']]); const w = pinky(A, 'R'); Cp.position.set(w.x, w.y - 0.1, w.z + 0.1);
      C(cam, t / d, [-7.8, 4.5, 12], [-7.2, 4.3, 10.6], [-6.6, 4.1, 2.6], [-6.6, 4.1, 2.6], 30); }; },
  // 60 — Well. Except last Tuesday.
  //   Blocking: the mug stops halfway. His eyes slide sideways toward the sky. A wince.
  //   Camera: tight 3/4 close-up from his left, lens 40, slow push.
  (S, cam) => { const E = DK(S, cam, { holes: 1600, days: '0' }); const A = curtis(S, 'flat', [N45.bench[0] - 0.6, 0, N45.bench[1] + 0.25], 10, true); sitOn(A, N45.seat); const Cp = cup45(S); E.key(-3, 5, 9, 0.8);
    return (t, d) => { E.update(t); A.pose(ps(idle(t, 0.5), { rLeg: 90, lLeg: 90, rFwd: 96, rUp: -10, turn: sml([[d * 0.3, 0], [d * 0.6, -30]], t), nod: sml([[d * 0.3, 0], [d * 0.6, -10]], t) })); face(A, t, [[0, 'flat'], [d * 0.34, 'eyebrow'], [d * 0.66, 'wince']]); const w = pinky(A, 'R'); Cp.position.set(w.x, w.y - 0.1, w.z + 0.1); const h = hd(A);
      C(cam, t / d, [h[0] + 3.4, h[1] + 0.3, h[2] + 6.2], [h[0] + 3.0, h[1] + 0.2, h[2] + 5.4], [h[0], h[1] - 0.2, h[2]], [h[0], h[1] - 0.2, h[2]], 40); }; },
  // 61 — Dusty got really hungry,
  //   Blocking: Dusty, cap askew, eating like a combine harvester: both arms stuffing velvet in, cheeks bulging, shreds flying, the whole curtain shaking.
  //   Camera: tight on her face, handheld shake, lens 34.
  (S, cam) => { const E = W(S, cam, { holes: 1600, at: [0, 110, -150], cloud: false }); E.focus(0, 110, -150); const M = dusty(S, [N45.moon[0] + 3, N45.moon[1] - 4, MZ]); M.cap.visible = true; M.cap.rotation.z = 0.4; const Du = dust45(S, 60, 0x8a9cf0); E.key(-6, 124, -128, 3.6, 0, 0xfff0d8);
    return (t, d) => { E.update(t); perch(M, t, { snack: true, arms: 0.8 + Math.sin(t * 16) * 0.2, chew: chew(t * 1.6), head: [Math.sin(t * 8) * 8, 14 + Math.sin(t * 16) * 5], ant: Math.sin(t * 18) * 9, blink: 0 }); M.g.rotation.z = Math.sin(t * 16) * 0.03; const mo = M.mouth(); Du.burst((t % 0.5), [mo.x, mo.y - 0.5, mo.z + 1], [0, -0.4, 1], 4.5, 0.5, 0.7); E.sag(Math.sin(t * 16) * 0.4);
      C(cam, t / d, [mo.x - 5, mo.y - 1, mo.z + 24], [mo.x - 3, mo.y - 0.4, mo.z + 19], [mo.x, mo.y + 1.2, mo.z], [mo.x, mo.y + 1.2, mo.z], 34); shake(cam, t, 0, 0.5, d); }; },
  // 62 — and chewed one enormous round hole, right in the middle.
  //   Blocking: from the deck: in the middle of the night a round white hole opens — and opens — until it is bigger than the clock tower. Cold light pours over the town. Curtis's mug slips out of his hand. Beside the hole Dusty hangs, round as a barrel.
  //   Camera: low behind Curtis, tilting up with the growing hole, lens 18 (scale shot + a shadow that does the work: his long moon-shadow stretches toward us across the planks).
  (S, cam) => { const E = DK(S, cam, { holes: 1600, days: '0' }); const A = curtis(S, 'stunned', [1.6, 0, 2.4], 178, true); const M = dusty(S, [N45.moon[0] + 40, N45.moon[1] - 8, MZ]); M.cap.visible = true; const Cp = cup45(S); E.key(40, 112, -128, 3.2, 1, 0xfff0d8);
    return (t, d) => { E.update(t); const k = hn([[d * 0.1, 0], [d * 0.62, 1.06], [d * 0.8, 1]], t); E.moon(k); E.sun.intensity = 1.15 * (1 - k * 0.8); perch(M, t, { head: [-20, 10], chew: t < d * 0.5 ? chew(t) : 0, blink: t > d * 0.8 ? 1 : 0 }); M.g.scale.x = 1.15;
      const T0 = d * 0.5; A.pose(ps(idle(t), { nod: -28 }, hit([[0, { rFwd: 80 }], [T0, { rFwd: 80 }], [T0 + 0.3, { rFwd: 8, rUp: 20, lUp: 20 }]], t))); const w = pinky(A, 'R'); const u = t - T0; if (u < 0) Cp.position.set(w.x, w.y - 0.1, w.z); else { Cp.position.set(1.0, Math.max(0.2, 3.3 - u * u * 16), 1.6); Cp.rotation.z = Math.min(1.5, u * 6); }
      C(cam, t / d, [-1.4, 3.2, 19], [-0.6, 4.2, 21], [0.6, 44, -160], [0.6, 66, -160], 18); }; },
  // 63 — My boss called it a disaster.
  //   Blocking: the Director (sunglasses finally off) in the moonlight, both hands on her head, shouting at the hole; Curtis next to her tries an innocent shrug.
  //   Camera: medium two-shot from the moon's side, both faces lit silver, lens 26.
  (S, cam) => { const E = DK(S, cam, { holes: 1600, moon: 1, days: '0' }); const A = curtis(S, 'cheese', [3.4, 0, -6.6], 184, true); const U = umbra(S, 'appalled', [-3.2, 0, -7.0], 176, true); E.key(0, 5, -16, 0.7, 0, 0xdfe8ff);
    return (t, d) => { E.update(t); U.pose(ps(idle(t, 0.6), { nod: -22 }, hit([[0.1, { rUp: 30, lUp: 30 }], [0.45, { rUp: 150, lUp: 150, bob: 0.08 }]], t), { bodyTilt: Math.sin(t * 5) * 4 })); face(U, t, [[0, 'appalled'], [d * 0.4, 'yell'], [d * 0.85, 'furious']]);
      A.pose(ps(idle(t), look(lookAt(A, hd(U)), 0.5), hit([[d * 0.4, { rUp: 0, lUp: 0 }], [d * 0.6, { rUp: 30, lUp: 30, tilt: -8, bob: 0.06 }]], t))); C(cam, t / d, [0.8, 4.6, -20.6], [0.2, 4.7, -19.4], [0, 5.1, -6.8], [0, 5.1, -6.8], 24); }; },
  // 64 — The little girl called it the moon.
  //   Blocking: Poppy on her roof, face washed white by the new light, mouth open — then the biggest grin of the night. Cut early to the wide of 65 so the last image gets room.
  //   Camera: close-up, low, slow push, lens 38 → the wide (see 65).
  (S, cam) => { const E = W(S, cam, { holes: 1600, moon: 1, roofs: true, at: N45.roofA }); E.focus(AX, AY, AZ); const R = roofFolk(S, { stall: false }); R.T.forEach(a => { a.root.visible = false; }); E.key(AX - 5, AY + 5, AZ - 14, 0.8, 0, 0xdfe8ff); const B = beauty(S, E);
    return (t, d) => { const [i, p] = seg(t, d, [0.66]); E.update(t); R.U(t); R.P.pose(ps(idle(t, 1, 1), { nod: -26, rFwd: 30 * sm(t, d * 0.4, d * 0.6), lFwd: 30 * sm(t, d * 0.4, d * 0.6) })); face(R.P, t, [[0, 'awe'], [d * 0.4, 'beam']]); face(R.G, t, [[0, 'awe'], [d * 0.45, 'softsmile']]);
      if (!i) faceCam(cam, p, hd(R.P, 0.25), 180, { dist: 5.6, lens: 38, side: -0.6, up: -0.7, look: 0 }); else B(t, cam, p * 0.45); }; },
  // 65 — We kept it.
  //   Blocking: the whole world in one frame: the moon, ten thousand stars, the silver town, the hill; two small figures and one lantern on the deck; Dusty asleep on the curtain beside her moon.
  //   Camera: very wide, high behind the Night Works, slow rise, lens 20 (scale shot) — continues the move begun at the end of 64.
  (S, cam) => { const E = DK(S, cam, { holes: 1600, moon: 1, days: '0' }); const B = beauty(S, E);
    return (t, d) => { E.update(t); B(t, cam, 0.45 + 0.55 * t / d); }; },
  // 66 — Then yesterday, Dusty laid four hundred eggs.
  //   Blocking: the cradle: Curtis and the Director shoulder to shoulder, lit green from the side. Pan: a great cluster of softly glowing eggs stuck to the velvet. Cut: above them Dusty, enormously proud, blinking slowly.
  //   Camera: pan from the two faces to the eggs (lens 24) → tilt up to Dusty's face (lens 30).
  (S, cam) => { const { E, A, U } = UP(S, cam, { f: 'stunned', holes: 1600, moon: 1, lit: 0.5, ns: true, cx: -2.5 }); const B = umbra(S, 'stunned', [CX + 1.9, CY, CZ], 0, true); if (B.blob) B.blob.visible = false; const EX = CX + 13, EY = CY + 6; eggs45(S, 400, 7.5, [EX, EY]); const M = dusty(S, [EX + 1, CY + 36, MZ]); M.cap.visible = true; E.key(EX - 3, EY, CZ + 7, 1.6, 0, 0xbff0b0); E.key(EX, CY + 40, -128, 3.0, 1, 0xfff0d8);
    return (t, d) => { const [i, p] = seg(t, d, [0.56]); E.update(t); U(t); const l = lookAt(A, [EX, EY, CZ - 3]); A.pose(ps(idle(t), { turn: l.turn * 0.8, nod: l.nod })); B.pose(ps(idle(t, 0.6), { turn: lookAt(B, [EX, EY, CZ - 3]).turn * 0.8 }, hit([[d * 0.3, { rFwd: 0 }], [d * 0.45, { rFwd: 124, rUp: 16 }]], t))); face(B, t, [[0, 'stunned'], [d * 0.4, 'appalled']]);
      perch(M, t, { head: [0, 34], blink: (t % 1.6) < 0.5 ? 1 : 0, ant: Math.sin(t * 3) * 10, flap: 12 }); const mh = M.headPos();
      if (!i) C(cam, sm(p, 0.1, 0.9), [CX + 1, CY + 5.6, CZ + 15], [CX + 10, CY + 6.4, CZ + 22], [CX, CY + 4.6, CZ], [EX - 2, EY, CZ - 3], 24); else C(cam, p, [EX - 4, CY + 20, CZ + 30], [EX - 3, CY + 30, CZ + 28], [EX, CY + 22, MZ], [mh.x, mh.y - 1, mh.z], 30); }; },
  // 67 — We're going to need a bigger night.
  //   Blocking: the two of them stare at the eggs. Stare at each other. Curtis slowly turns to us, deadpan. Cut wide: the moon, the stars, the green glow of four hundred eggs — and one of them wobbles.
  //   Camera: close two-shot, low, lens 24 → wide pull-back from the night, lens 18 (final image).
  (S, cam) => { const { E, A, U } = UP(S, cam, { f: 'flat', holes: 1600, moon: 1, lit: 0.5, ns: true, cx: -2.5 }); const B = umbra(S, 'flat', [CX + 1.9, CY, CZ], 0, true); if (B.blob) B.blob.visible = false; const EX = CX + 13, EY = CY + 6; const Eg = eggs45(S, 400, 7.5, [EX, EY]); const M = dusty(S, [EX + 1, CY + 36, MZ]); M.cap.visible = true; E.key(EX - 3, EY, CZ + 7, 1.6, 0, 0xbff0b0); E.key(EX, CY + 40, -128, 3.0, 1, 0xfff0d8);
    return (t, d) => { const [i, p] = seg(t, d, [0.6]); E.update(t); U(t); const le = lookAt(A, [EX, EY, CZ - 3]).turn * 0.8, lb = lookAt(A, hd(B)).turn * 0.8; A.pose(ps(idle(t), { turn: sml([[0, le], [d * 0.18, le], [d * 0.32, lb], [d * 0.42, lb], [d * 0.56, 0]], t) })); const be = lookAt(B, [EX, EY, CZ - 3]).turn * 0.8, ba = lookAt(B, hd(A)).turn * 0.8; B.pose(ps(idle(t, 0.6), { turn: sml([[0, be], [d * 0.2, be], [d * 0.34, ba]], t) })); face(A, t, [[0, 'flat'], [d * 0.48, 'unimpressed']]);
      perch(M, t, { head: [0, 34], blink: (t % 1.6) < 0.5 ? 1 : 0, flap: 12 }); Eg.position.x = Math.sin(t * 30) * 0.02 * (i ? 1 : 0);
      if (!i) C(cam, p, [CX - 0.2, CY + 3.6, CZ + 14.5], [CX - 0.3, CY + 3.9, CZ + 13], [CX - 0.3, CY + 4.5, CZ], [CX - 0.3, CY + 4.5, CZ], 24); else C(cam, p, [CX - 4, CY + 14, CZ + 60], [CX - 10, CY + 20, CZ + 96], [CX - 6, CY + 20, CZ], [CX - 10, CY + 24, CZ], 18); }; },
];
