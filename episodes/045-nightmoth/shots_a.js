// Episode 045 (Something Is Eating the Night) — lines 2–34: the curtain, the first hole, nine / forty / four hundred, the boss + the lid, three clues, the stake-out, the moth, the chase, the net.
import * as THREE from 'three';
import { idle, walk, D, camPath as C, seg, hit, talk, lookAt, anticipate, pinky, sitOn, N45, fold45, cradle45, lantern45, net45, needle45, magnifier45, scarf45, hole45, dust45, blimp45, moth45 } from '../../engine/kit.js';
import { curtis, umbra, mk, ps, ramp, sm, lerp, place, faceCam, hd, hw, hn, sml, lin, shake, look, face, V, W, DK, UP, CX, CY, CZ, hold, dusty, perch, flap, chew } from './common.js';

export const PULL = (t, k = 1) => ({ rFwd: 92 + Math.sin(t * 5.2) * 34 * k, lFwd: 92 - Math.sin(t * 5.2) * 34 * k, rUp: -10, lUp: -10, lean: 7 + Math.sin(t * 10.4) * 3 * k, bob: -0.05 - Math.abs(Math.sin(t * 5.2)) * 0.06 * k, nod: -6 });
export const HOLD_L = { lFwd: 52, lUp: 8 };   // lantern held out in the left hand
export const GRIP = (t) => ({ rUp: 42 + Math.sin(t * 7) * 6, lUp: 42 - Math.sin(t * 7) * 6, rFwd: 20, lFwd: 20, bob: -0.25, lean: 6 });   // hanging on in the cradle
export const HX = CX - 3.4, HY = CY + 4.3;                                  // the first hole, just right of Curtis's head
const HZ = () => fold45(HX) + 0.12;
export const MX = 56, MY = 116, MZ = -150.5;
export const UPM = (A, k = 0.85, p = [MX, MY + 7, MZ]) => look(lookAt(A, p), k);   // Curtis looking up at her                               // where the moth lands
const heroHole = (S, patched = false) => { const h = hole45(S, 0.42, 8); h.g.position.set(HX, HY, HZ()); h.patch(patched ? 1 : 0); return h; };
// the deck two-shot: Curtis left, the Director right
export const PAIR = (S, cf, uf, o = {}) => { const A = curtis(S, cf, [-2.5, 0, -2.2], 24, o.ns); const U = umbra(S, uf, [2.5, 0, -2.2], -24, o.off); return { A, U }; };
export const parkBlimp = (S, pos = [15, 9.5, -19]) => { const b = blimp45(S); b.g.position.set(...pos); b.g.rotation.y = 0.5; return b; };

export const SHOTS_A = [
  // 2 — In this world, the night is a curtain.
  //   Blocking: high and wide behind the Night Works at golden hour: a tiny man hauls on a rope and a navy curtain with a gold hem sweeps across the whole sunset, right to left; the light dims as it passes.
  //   Camera: crane down and push toward the deck, lens 18 (scale shot: tiny figure, vast sky).
  (S, cam) => { const E = DK(S, cam, { time: 'golden', draw: 0.4 }); const A = curtis(S, 'determined', [N45.rope[0], 0, N45.rope[1]], 0);
    return (t, d) => { const k = sm(t, -0.1, d * 0.92); E.draw(lerp(0.44, 0.63, k)); E.light(lerp(0.05, 0.72, k)); E.update(t); A.pose(ps(idle(t), PULL(t))); C(cam, t / d, [9, 19, 36], [7, 14.5, 30], [6, 34, -160], [4, 30, -160], 18); }; },
  // 3 — Somebody pulls it across the sky. Every evening. By hand.
  //   Blocking: Curtis hand over hand on the rope, leaning into it, puffing; behind him the curtain slides over the last of the sunset. Cut: low on the gloves and the rope, up to his pleased face.
  //   Camera: medium 3/4 push-in (lens 30) → low close-up tilting up (lens 34).
  (S, cam) => { const E = DK(S, cam, { time: 'golden', draw: 0.56 }); const A = curtis(S, 'determined', [N45.rope[0], 0, N45.rope[1]], 0);
    return (t, d) => { const [i, p] = seg(t, d, [0.5]); const k = sm(t, 0, d); E.draw(lerp(0.565, 0.7, k)); E.light(lerp(0.55, 0.8, k)); E.update(t); A.pose(ps(idle(t), PULL(t, i ? 0.7 : 1), i ? { nod: -4 } : {})); face(A, t, [[0, 'determined'], [d * 0.5, 'wince'], [d * 0.78, 'cheerful']]);
      if (!i) C(cam, p, [5.4, 5.2, 7.6], [4.4, 5.0, 6.4], [0.2, 4.2, -3.4], [0.2, 4.3, -3.4], 30); else C(cam, p, [2.2, 5.9, 3.6], [1.8, 5.7, 2.9], [0.1, 4.5, -3.4], [0.1, 4.55, -3.4], 34); }; },
  // 4 — Behind it, the day is still on.
  //   Blocking: out at the leading edge of the curtain, high over the town: left of the gold hem the sunset is still blazing, right of it everything is night; the hem slides past and swallows the sun.
  //   Camera: hangs in the air beside the hem and drifts with it, lens 22 (scale shot).
  (S, cam) => { const E = W(S, cam, { time: 'golden', draw: 0.6, at: [-60, -70, -100] }); E.focus(-60, -70, -100);
    return (t, d) => { const k = sm(t, -0.1, d + 0.2); const ex = lerp(-70, -150, k); E.edge(ex); E.light(lerp(0.5, 0.62, k)); E.update(t); C(cam, t / d, [-64, 34, -52], [-96, 30, -56], [ex - 16, 18, -160], [ex - 20, 14, -160], 22); }; },
  // 5 — I'm Curtis. Yes, really. I pull the night.
  //   Blocking: night now. Curtis by his lantern post, lantern in his left hand; he tips his cap at us (beat 0.4 s), raises an eyebrow on "Yes, really", then pats the rope with pride.
  //   Camera: close 3/4 push-in, lens 36; second half a touch wider and lower (lens 30) as he lifts the lantern.
  (S, cam) => { const E = DK(S, cam, {}); const A = curtis(S, 'happy', [2.4, 0, -2.6], -8); const L = lantern45(S); E.lamp(0.8);
    return (t, d) => { const [i, p] = seg(t, d, [0.56]); E.update(t); A.pose(ps(idle(t), HOLD_L, hit([[0, { rFwd: 0 }], [0.45, { rFwd: 128, rUp: 18, nod: 8 }], [0.9, { rFwd: 128, rUp: 18, nod: 8 }], [1.25, { rFwd: 10 }], [d * 0.6, { rFwd: 10, tilt: 5 }], [d * 0.8, { rUp: 34, tilt: -3 }]], t), i ? { lFwd: 24 * sm(p, 0, 0.6) } : {}));
      face(A, t, [[0, 'happy'], [d * 0.34, 'eyebrow'], [d * 0.6, 'smug']]); hold(L.g, A, 'L'); const h = hd(A); if (!i) faceCam(cam, p, h, -8, { dist: 7.8, lens: 34, side: -1.0, look: -0.5 }); else C(cam, p, [0.2, 3.4, 5.6], [0.6, 3.8, 5.0], [h[0] + 0.5, h[1] - 0.5, h[2]], [h[0] + 0.5, h[1] - 0.3, h[2]], 30); }; },
  // 6 — Thirty years, and it was always perfectly dark.
  //   Blocking: Curtis beside the DAYS SINCE LAST HOLE board (10,957): he buffs the frame with his sleeve, then pats the top of it and beams. Cut: the whole flawless black night over the sleeping town.
  //   Camera: medium from the front of the deck, board and man side by side (lens 28) → high wide of the dark sky (lens 18).
  (S, cam) => { const E = DK(S, cam, {}); const A = curtis(S, 'cheerful', [13.7, 0, -3.2], -28); E.key(12, 5, 4, 0.8);
    return (t, d) => { const [i, p] = seg(t, d, [0.55]); E.update(t); A.pose(ps(idle(t), t < d * 0.3 ? { rFwd: 60 + Math.sin(t * 13) * 6, rUp: 34 + Math.sin(t * 13) * 10, lean: 4, turn: -30 } : hit([[d * 0.3, { rUp: 34, rFwd: 60 }], [d * 0.44, { rUp: 78, rFwd: 20, tilt: 6 }]], t))); face(A, t, [[0, 'cheerful'], [d * 0.3, 'smug']]);
      if (!i) C(cam, p, [12.9, 3.9, 7.6], [12.5, 3.8, 6.6], [11.7, 3.3, -5], [11.7, 3.4, -5], 26); else C(cam, p, [0, 12, 30], [0, 15, 26], [0, 26, -160], [0, 34, -160], 18); }; },
  // 7 — Then one evening, I found a hole.
  //   Blocking: up in the cradle in front of the night, lantern on its pole. A pin of light switches on behind his shoulder; the beam lands on his cap; he frowns, turns his head, and stares.
  //   Camera: medium push-in from the open air, lens 30.
  (S, cam) => { const { E, A, U } = UP(S, cam, { f: 'chill' }); const h = heroHole(S); h.g.visible = false;
    return (t, d) => { E.update(t); U(t, { sw: Math.sin(t * 1.1) * 1.2 }); const on = t > d * 0.28; h.g.visible = on; h.g.scale.setScalar(hn([[d * 0.28, 0.2], [d * 0.28 + 0.25, 1]], t)); A.pose(ps(idle(t), { rFwd: 30 }, sml([[d * 0.4, 0], [d * 0.62, 1]], t) > 0 ? { turn: -64 * sml([[d * 0.4, 0], [d * 0.62, 1]], t), nod: -6 } : {})); face(A, t, [[0, 'chill'], [d * 0.36, 'eyebrow'], [d * 0.66, 'stunned']]);
      C(cam, t / d, [30.4, 96.2, -139.5], [29.6, 95.6, -142.4], [28.3, 94.3, -154], [28.2, 94.4, -154], 30); }; },
  // 8 — A tiny one. Daylight shone right through.
  //   Blocking: Curtis faces the curtain, nose almost in the beam; he squints through the hole, then pokes one gloved finger at it; the beam flares on his face.
  //   Camera: side-on along the curtain so the beam crosses the frame to his eye, lens 36, slow push.
  (S, cam) => { const { E, A, U } = UP(S, cam, { f: 'eyebrow', ry: 188, cx: -3.4 }); const h = heroHole(S); S.userData.faceFill = 0.6;
    return (t, d) => { E.update(t); U(t); A.pose(ps(idle(t), { lean: 10 * sm(t, 0, 0.6), nod: 4 }, hit([[d * 0.5, { rFwd: 0 }], [d * 0.72, { rFwd: 96, rUp: -10 }]], t))); face(A, t, [[0, 'eyebrow'], [d * 0.45, 'whoa']]); h.beam.material.opacity = 0.2 + Math.sin(t * 9) * 0.03; const e = hw(A);
      C(cam, t / d, [HX - 6.6, HY + 0.5, CZ - 1.3], [HX - 5.8, HY + 0.4, CZ - 1.6], [e[0], e[1] - 0.1, e[2] - 0.6], [e[0], e[1] - 0.1, e[2] - 0.7], 34); }; },
  // 9 — I sewed it shut. Nobody noticed.
  //   Blocking: needle in, needle out — three quick stitches and a black patch covers the light. Cut: he turns to us, looks left, looks right, and tucks the needle behind his back, whistling.
  //   Camera: the same side angle, tighter (lens 40) → front medium (lens 32).
  (S, cam) => { const { E, A, U } = UP(S, cam, { f: 'determined', ry: 188, cx: -3.4 }); const h = heroHole(S); const N = needle45(S, 1.1);
    return (t, d) => { const [i, p] = seg(t, d, [0.5]); E.update(t); U(t); h.patch(t > d * 0.22 ? 1 : 0); if (!i) { A.root.rotation.y = 188 * D; A.pose(ps(idle(t), { rFwd: 78 + Math.sin(t * 11) * 16, rUp: -8, lean: 8, nod: 4 })); const e = hw(A); C(cam, p, [HX - 5.6, HY + 0.2, CZ - 1.5], [HX - 5.0, HY + 0.2, CZ - 1.7], [e[0], e[1] - 0.5, e[2] - 1.1], [e[0], e[1] - 0.5, e[2] - 1.1], 36); }
      else { A.root.rotation.y = lerp(188, 366, sm(p, 0, 0.3)) * D; A.pose(ps(idle(t), { rFwd: -30 * sm(p, 0.2, 0.5), turn: sml([[0.3, 0], [0.5, -34], [0.72, 34], [0.92, 0]], p) })); C(cam, p, [HX + 0.4, CY + 5.2, CZ + 9.6], [HX + 0.6, CY + 5.0, CZ + 8.6], [HX + 0.2, CY + 4.5, CZ], [HX + 0.2, CY + 4.5, CZ], 32); }
      face(A, t, [[0, 'determined'], [d * 0.5, 'suspicious'], [d * 0.86, 'smug']]); const w = pinky(A, 'R'); N.position.set(w.x, w.y - 0.5, w.z); N.rotation.set(i ? 0.3 : -1.2, 0, 0.2); }; },
  // 10 — Next night, there were nine.
  //   Blocking: on the deck, back to us, Curtis looks up: nine bright holes right over his head. Cut: his face, finger counting them, mouth falling open.
  //   Camera: low behind him tilting up at the nine (lens 22) → front close-up from above (lens 36).
  (S, cam) => { const E = DK(S, cam, { holes: 9 }); const A = curtis(S, 'stunned', [1.2, 0, -1.6], 180);
    return (t, d) => { const [i, p] = seg(t, d, [0.5]); E.update(t); if (!i) { place(A, 1.2, 0, -1.6, 176); A.pose(ps(idle(t), { nod: -30 * sm(t, 0, 0.5) })); C(cam, p, [3.6, 2.6, 9.4], [3.2, 2.4, 8.4], [2.6, 20, -40], [2.6, 27, -40], 22); }
      else { place(A, 1.2, 0, -1.6, 0); A.pose(ps(idle(t), { nod: -24, rFwd: 128, rUp: 6 + Math.sin(t * 9) * 9 })); const h = hd(A); C(cam, p, [h[0] + 1.2, h[1] + 2.6, h[2] + 6.4], [h[0] + 1.0, h[1] + 2.4, h[2] + 5.8], h, h, 36); } face(A, t, [[0, 'stunned'], [d * 0.72, 'gasp']]); }; },
  // 11 — Then forty. Then four hundred.
  //   Blocking: forty holes pop on over the town — Curtis slaps his forehead. Cut: four hundred — both hands on his cap, and the board behind him now reads 0.
  //   Camera: two fast wides from the deck, the second closer and lower (lens 20 → 24).
  (S, cam) => { const E = DK(S, cam, { holes: 9, days: '0' }); const A = curtis(S, 'appalled', [-1.5, 0, 1.5], 14);
    return (t, d) => { const [i, p] = seg(t, d, [0.46]); E.holes(i ? lerp(60, 400, sm(p, 0, 0.5)) : lerp(9, 40, sm(p, 0, 0.5))); E.update(t); if (!i) { A.pose(ps(idle(t), hit([[0.1, { rFwd: 0 }], [0.4, { rFwd: 132, rUp: 16, nod: 12 }]], t))); C(cam, p, [-4.6, 4.2, 12.8], [-4.2, 4.0, 11.8], [1.5, 13, -40], [1.5, 14, -40], 20); }
      else { A.pose(ps(idle(t), hit([[d * 0.46, { rUp: 40, lUp: 40 }], [d * 0.46 + 0.3, { rUp: 148, lUp: 148, nod: -14, bob: -0.1 }]], t))); C(cam, p, [-5.0, 2.6, 9.4], [-4.4, 2.4, 8.6], [2.6, 9, -20], [2.6, 10, -20], 24); } face(A, t, [[0, 'appalled'], [d * 0.46, 'frazzled']]); }; },
  // 12 — My boss flew in from the Department of Darkness.
  //   Blocking: a black airship (DEPT. OF DARKNESS) sinks out of the stars onto the deck, propeller whirring, its lamp sweeping over Curtis; he holds his cap on and squints up.
  //   Camera: low angle from the deck looking up at the hull (lens 20), slow rise (scale shot).
  (S, cam) => { const E = DK(S, cam, { holes: 400, days: '0' }); const A = curtis(S, 'nervous', [-3.2, 0, -0.5], 30); const b = blimp45(S); const U = umbra(S, 'stern', [0, 0, 0], 180); if (U.blob) U.blob.visible = false;
    return (t, d) => { E.update(t); const k = sm(t, -0.3, d + 0.2); const bp = [lerp(13, 9, k), lerp(27, 10.5, k) + Math.sin(t * 1.4) * 0.3, lerp(-20, -10, k)]; b.g.position.set(...bp); b.g.rotation.y = 0.9; b.g.rotation.z = Math.sin(t * 1.1) * 0.03; b.spin(t); place(U, bp[0] + 0.3, bp[1] + 0.2, bp[2] + 0.2, 200); U.pose(ps(idle(t), { rUp: 20 }));
      A.pose(ps(idle(t), { rFwd: 124, rUp: 22, nod: -22, lean: -6, turn: 28 })); face(A, t, [[0, 'nervous'], [d * 0.6, 'wince']]); C(cam, t / d, [-7.5, 1.6, 9.5], [-7.0, 2.4, 9.0], [3.5, 14, -12], [3.5, 9.5, -10], 20); }; },
  // 13 — "The night is supposed to be dark, Curtis."
  //   Blocking: the Director, sunglasses on at night, clipboard-stiff; she points one finger straight up at the holes without looking at them; her head tilts down at him on "Curtis".
  //   Camera: close-up from Curtis's side, slight low angle, push-in, lens 36.
  (S, cam) => { const E = DK(S, cam, { holes: 400, days: '0' }); const { A, U } = PAIR(S, 'nervous', 'stern'); A.root.visible = false; parkBlimp(S);
    return (t, d) => { E.update(t); U.pose(ps(idle(t, 0.6), talk(t), hit([[0.15, { rFwd: 0 }], [0.5, { rFwd: 168, rUp: 4 }], [d * 0.7, { rFwd: 168, rUp: 4, nod: 0 }], [d * 0.85, { rFwd: 150, nod: 10, tilt: -6 }]], t))); face(U, t, [[0, 'stern'], [d * 0.7, 'unimpressed']]); faceCam(cam, t / d, hd(U, 0.5), -24, { dist: 6.6, lens: 34, side: -0.9, up: -0.5, look: -0.2 }); }; },
  // 14 — "Fix it by Friday, or we go back to the lid."
  //   Blocking: two-shot. She jabs the finger at his chest twice; he leans back, cap in his hands. On "the lid" her thumb jerks over her shoulder — and his face drops.
  //   Camera: medium two-shot from the front of the deck, lens 24, slow arc right; cut-in on Curtis at "the lid" (lens 38).
  (S, cam) => { const E = DK(S, cam, { holes: 400, days: '0' }); const { A, U } = PAIR(S, 'nervous', 'stern'); parkBlimp(S);
    return (t, d) => { const [i, p] = seg(t, d, [0.66]); E.update(t); U.pose(ps(idle(t, 0.6), talk(t), look(lookAt(U, hd(A)), 0.6), t < d * 0.6 ? { rFwd: 84 + Math.abs(Math.sin(t * 6.5)) * 14, lean: 6 } : hit([[d * 0.6, { rFwd: 84 }], [d * 0.72, { rUp: 96, rFwd: -30 }]], t)));
      A.pose(ps(idle(t), look(lookAt(A, hd(U)), 0.6), { lean: -8 - Math.abs(Math.sin(t * 6.5)) * 3, rFwd: 40, lFwd: 40, rUp: -18, lUp: -18 })); face(A, t, [[0, 'nervous'], [d * 0.68, 'terror']]);
      if (!i) C(cam, p, [-1.6, 4.6, 11.6], [0.6, 4.6, 11.2], [0, 4.2, -2.2], [0, 4.2, -2.2], 24); else faceCam(cam, p, hd(A), 24, { dist: 5.8, lens: 38, side: 0.9 }); }; },
  // 15 — Nobody wants the lid.
  //   Blocking: down in the long grass behind the hill: THE LID, a rusty iron lid as big as a stadium, leaning in the dark with a yellow DO NOT USE sign. Curtis, tiny at its foot, shudders.
  //   Camera: very low and wide beside the sign, tilting up the whole rusty wall, lens 18 (scale shot: low angle on something huge).
  (S, cam) => { const E = W(S, cam, { holes: 400, at: [-106, -70, -26] }); E.focus(-106, -70, -26); const A = curtis(S, 'appalled', [-102, -70, -22], 150); E.key(-96, -62, -12, 2.2, 0);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), { nod: -26, rUp: 14 + Math.sin(t * 22) * 3, lUp: 14 - Math.sin(t * 22) * 3, bob: Math.sin(t * 24) * 0.02 })); face(A, t, [[0, 'appalled'], [d * 0.6, 'wince']]); C(cam, t / d, [-58, -67.5, 26], [-62, -66.5, 22], [-150, -44, -60], [-156, -26, -64], 18); }; },
  // 16 — So I went looking for clues.
  //   Blocking: Curtis creeps across the deck bent double, magnifying glass out in front, lantern in the other hand, peering at the planks; he stops and looks up, suspicious.
  //   Camera: tracking dolly beside him, lens 28.
  (S, cam) => { const E = DK(S, cam, { holes: 400, days: '0' }); const A = curtis(S, 'suspicious', [-6, 0, 0], 90); const L = lantern45(S); const Mg = magnifier45(S);
    return (t, d) => { E.update(t); const x = lerp(-6, 2.4, sm(t, -0.2, d * 0.82)); const mv = t < d * 0.8; place(A, x, 0, 0.5, 84); A.pose(ps(mv ? walk(t, 1.0, 22) : idle(t), HOLD_L, { rFwd: 68, lean: 22, nod: 14 }, t > d * 0.8 ? { nod: -30 * sm(t, d * 0.8, d), lean: -14 * sm(t, d * 0.8, d), turn: -50 * sm(t, d * 0.8, d) } : {})); face(A, t, [[0, 'suspicious'], [d * 0.82, 'eyebrow']]);
      hold(L.g, A, 'L'); const w = pinky(A, 'R'); Mg.position.set(w.x, w.y - 0.3, w.z); Mg.rotation.set(0, Math.PI / 2, -1.2); C(cam, t / d, [x + 3.4, 3.6, 9.2], [x + 4.4, 3.4, 8.4], [x + 0.8, 3.4, 0.5], [x + 0.8, 3.4, 0.5], 28); }; },
  // 17 — Clue one. Silver dust, all over my rope.
  //   Blocking: the pull rope glitters. Curtis runs a glove down it, rubs finger and thumb under his nose, and a puff of silver hangs in the lantern light.
  //   Camera: close on the rope and glove, pull focus to his face, lens 38.
  (S, cam) => { const E = DK(S, cam, { holes: 400, days: '0' }); const A = curtis(S, 'suspicious', [N45.rope[0] + 0.3, 0, N45.rope[1]], -8); const Du = dust45(S, 50), Sp = dust45(S, 40); E.key(2.5, 5, 2, 0.8);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), hit([[0, { rFwd: 118, rUp: -8 }], [d * 0.42, { rFwd: 74, rUp: -8 }], [d * 0.62, { rFwd: 122, rUp: 10, nod: 10 }]], t))); face(A, t, [[0, 'suspicious'], [d * 0.6, 'eyebrow']]); const w = pinky(A, 'R');
      Sp.burst(0.5 + (t % 0.8) * 0.2, [-0.9, 6.2, -2.5], [0, 0, 0], 2.6, 9, 0.34); Du.burst(t - d * 0.6, [w.x, w.y, w.z + 0.3], [0.2, 0.5, 0.6], 1.2, 1.4, 0.4); const h = hd(A); C(cam, t / d, [2.6, 3.6, 2.6], [2.4, 4.4, 2.8], [-0.4, 3.4, -2.6], [h[0], h[1] - 0.3, h[2]], 38); }; },
  // 18 — Clue two. Every hole was right above my lantern.
  //   Blocking: the lantern on its hook glows in the foreground; straight above it the holes crowd together like a swarm. Curtis looks up at them, down at the lantern, up again.
  //   Camera: low behind the lantern, tilt from the flame up to the cluster, lens 22.
  (S, cam) => { const E = DK(S, cam, { holes: 400, days: '0' }); const A = curtis(S, 'thinking', [2.8, 0, -4.4], 30);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), { rFwd: 118, rUp: 14, nod: sml([[0, -26], [d * 0.4, -26], [d * 0.58, 10], [d * 0.8, -24]], t), turn: sml([[0, 0], [d * 0.4, 0], [d * 0.58, 34], [d * 0.8, 6]], t) })); face(A, t, [[0, 'thinking'], [d * 0.6, 'eyebrow']]);
      C(cam, t / d, [9.6, 3.2, 5.2], [9.2, 2.4, 6.0], [5.6, 6.4, -4], [4.6, 13, -18], 22); }; },
  // 19 — Clue three. My scarf had holes in it too.
  //   Blocking: Curtis lifts the end of his scarf to the lantern: it is full of round holes; he pokes a finger through one and waggles it.
  //   Camera: front close-up, lens 38, small push.
  (S, cam) => { const E = DK(S, cam, { holes: 400, days: '0' }); const A = curtis(S, 'unimpressed', [3.4, 0, -2.4], 4); const Sc = scarf45(S, 2.3, 9, 1.1); E.lamp(1.2);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), { lFwd: 128, lUp: 6, nod: 6, turn: 14 }, hit([[d * 0.45, { rFwd: 0 }], [d * 0.62, { rFwd: 104, rUp: -30 }]], t), t > d * 0.62 ? { rUp: Math.sin(t * 12) * 4 } : {})); face(A, t, [[0, 'unimpressed'], [d * 0.62, 'confused']]);
      const w = pinky(A, 'L'); Sc.position.set(w.x, w.y + 0.3, w.z + 0.3); Sc.userData.wave(t, 0.5); const h = hd(A); C(cam, t / d, [h[0] + 1.6, h[1] - 0.4, h[2] + 8.6], [h[0] + 1.5, h[1] - 0.5, h[2] + 7.8], [h[0] + 0.7, h[1] - 0.9, h[2]], [h[0] + 0.7, h[1] - 0.9, h[2]], 34); }; },
  // 20 — I had no idea what any of that meant.
  //   Blocking: Curtis on the bench, elbows on knees, a big shrug. Beside him his lantern — and one ordinary little moth going round and round it, which he does not see.
  //   Camera: front medium, slow push to the lantern side, lens 30.
  (S, cam) => { const E = DK(S, cam, { holes: 400, days: '0' }); const A = curtis(S, 'blank', [N45.bench[0] - 1.0, 0, N45.bench[1] + 0.25], 10); sitOn(A, N45.seat); const L = lantern45(S); L.g.position.set(N45.bench[0] + 1.7, 2.2, N45.bench[1] + 0.2); const m = moth45(S, { s: 0.022, glow: 1 }); E.key(-5, 5, 9, 0.6);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), { rLeg: 90, lLeg: 90, lean: 12 }, hit([[d * 0.2, { rUp: 0, lUp: 0 }], [d * 0.42, { rUp: 34, lUp: 34, rFwd: 40, lFwd: 40, tilt: 8, bob: 0.05 }], [d * 0.8, { rUp: 6, lUp: 6, rFwd: 30, lFwd: 30 }]], t))); face(A, t, [[0, 'blank'], [d * 0.4, 'confused'], [d * 0.85, 'flat']]);
      const a = t * 4.2; m.g.position.set(L.g.position.x + Math.cos(a) * 0.75, 2.5 + Math.sin(a * 1.7) * 0.3, L.g.position.z + Math.sin(a) * 0.75); m.g.rotation.set(-1.2, -a, 0); m.set({ flap: 30 + Math.sin(t * 40) * 40 }); C(cam, t / d, [-7.6, 4.3, 11.6], [-6.4, 4.1, 10.2], [-6.4, 3.9, 2.6], [-6.0, 3.8, 2.6], 30); }; },
  // 21 — So Thursday night, I hid up in the folds with a net.
  //   Blocking: the cradle again, lantern turned low. Curtis crouches behind the rail with a butterfly net held upright like a spear, eyes sliding left and right.
  //   Camera: wide push-in through the dark toward him, lens 26.
  (S, cam) => { const { E, A, U } = UP(S, cam, { f: 'suspicious', holes: 400, lit: 0.45 }); const N = net45(S);
    return (t, d) => { E.update(t); U(t, { sw: Math.sin(t * 0.9) * 1 }); A.pose(ps(idle(t), { bob: -0.55, lean: 14, rFwd: 34, rUp: 8, turn: sml([[0, -30], [d * 0.4, -30], [d * 0.55, 32], [d * 0.9, 32], [d, 0]], t) })); face(A, t, [[0, 'suspicious'], [d * 0.7, 'determined']]);
      const w = pinky(A, 'R'); N.position.set(w.x, w.y - 1.6, w.z); N.rotation.set(0, 0, -0.12); C(cam, t / d, [42, 99, -116], [34, 95.6, -139], [30, 94, -154], [29.6, 93.6, -154], 26); }; },
  // 22 — Midnight. Nothing.
  //   Blocking: the whole starry night, the town clock at twelve, and one tiny lantern hanging in front of it all; in the cradle a very small man yawns.
  //   Camera: extreme wide, slow drift (lens 20; scale shot: tiny figure in a vast landscape).
  (S, cam) => { const { E, A, U } = UP(S, cam, { f: 'drowsy', holes: 400, lit: 0.45 }); E.clock(12);
    return (t, d) => { E.update(t); U(t, { sw: Math.sin(t * 0.9) * 1 }); A.pose(ps(idle(t), { bob: -0.3, lean: 8, rFwd: 118, rUp: -16, tilt: 9 })); C(cam, t / d, [-34, 58, -40], [-28, 60, -46], [36, 86, -160], [36, 87, -160], 20); }; },
  // 23 — One o'clock. A breeze. A very large breeze.
  //   Blocking: the lantern flame leans; the cradle starts to swing, a little, then a lot; Curtis grabs the ropes, cap flapping. A shadow the size of a building slides down over him from above.
  //   Camera: medium from the open air, rolling slightly with the swing, lens 24; shake builds.
  (S, cam) => { const { E, A, U } = UP(S, cam, { f: 'eyebrow', holes: 400, lit: 0.45 }); E.clock(13); const M = dusty(S, [MX, 190, MZ]);
    return (t, d) => { E.update(t); const k = sm(t, d * 0.25, d); U(t, { sw: Math.sin(t * 3.1) * (1 + 10 * k) }); A.pose(ps(idle(t), lerp(0, 1, k) > 0.3 ? GRIP(t) : { nod: -14 * k }, { nod: -20 * k })); face(A, t, [[0, 'eyebrow'], [d * 0.45, 'nervous'], [d * 0.8, 'bugeyes']]); M.g.position.set(MX - 6, lerp(215, 124, k), MZ); flap(M, t);
      C(cam, t / d, [38, 93.5, -133], [37, 94, -131], [30.4, 95, -153], [35, 102, -153], 24, 20); cam.rotation.z += Math.sin(t * 3.1) * 0.02 * k; shake(cam, t, d * 0.6, 0.5, d * 0.4); }; },
  // 24 — Then something landed on the night,
  //   Blocking: from under the cradle looking up: a vast pale body and four wings drop out of the dark and thump onto the curtain right above him; six legs grip the velvet; the cradle bucks.
  //   Camera: low angle straight up past the cradle (lens 20; scale shot), hard shake on the landing at 55 %.
  (S, cam) => { const { E, A, U } = UP(S, cam, { f: 'terror', holes: 400, lit: 0.45 }); const M = dusty(S, [MX, 150, MZ]);
    return (t, d) => { E.update(t); const T0 = d * 0.52; const y = t < T0 ? lerp(160, MY, Math.pow(t / T0, 1.6)) : MY - Math.exp(-(t - T0) * 6) * Math.sin((t - T0) * 16) * 1.6; M.g.position.set(MX, y, MZ); t < T0 ? flap(M, t) : perch(M, t, { flap: 5 + Math.exp(-(t - T0) * 4) * 40 * Math.abs(Math.sin(t * 9)) }); M.set({ head: [0, 26] });
      E.sag(t < T0 ? 0 : 1 - Math.exp(-(t - T0) * 5) * Math.cos((t - T0) * 13)); U(t, { sw: t < T0 ? Math.sin(t * 3.1) * 9 : Math.sin(t * 7) * 14 * Math.exp(-(t - T0) * 1.2), y: CY - (t < T0 ? 0 : 3.2 * (1 - Math.exp(-(t - T0) * 5) * Math.cos((t - T0) * 13))) }); A.pose(ps(GRIP(t), { nod: -30 }));
      C(cam, t / d, [26, 84, -131], [27, 85, -133], [44, 108, -152], [46, 110, -152], 20); shake(cam, t, T0, 2.2, 0.9); }; },
  // 25 — and the whole sky sagged.
  //   Blocking: seen from the Night Works: the entire night dips in the middle like a washing line, every star sliding down with it; far below, the town's windows flick on one by one.
  //   Camera: wide from the deck, slight tilt down with the sag, lens 18.
  (S, cam) => { const E = DK(S, cam, { holes: 400, days: '0' }); const M = dusty(S, [MX, MY, MZ]); const Cr = cradle45(S); const A = curtis(S, 'terror', [CX - 1, CY, CZ]); if (A.blob) A.blob.visible = false; const L = lantern45(S, { s: 1.25 }); L.set(0.45);
    return (t, d) => { E.update(t); const T0 = 0.3, u = t - T0; const s = u < 0 ? 0 : 1 - Math.exp(-u * 3.2) * Math.cos(u * 8); E.sag(s * 4.4); E.bend(s * 0.3); const dy = -s * 14; M.g.position.set(MX, MY + dy, MZ); perch(M, t, { flap: 5 + (u > 0 ? Math.exp(-u * 3) * 30 * Math.abs(Math.sin(t * 9)) : 40) }); Cr.position.set(CX, CY + dy, CZ); Cr.rotation.z = Math.sin(t * 6) * 0.1 * Math.exp(-Math.max(0, u)); place(A, CX - 1, CY + dy, CZ); A.pose(GRIP(t)); L.g.position.set(CX + 2.35, CY + dy + 5.4, CZ + 1.3);
      C(cam, t / d, [-3, 9, 33], [-2, 8, 30], [22, 62, -160], [24, 52, -160], 18); shake(cam, t, T0, 1.2, 0.8); }; },
  // 26 — It was a moth.
  //   Blocking: Curtis peers up over the rail, net shaking. Tilt up: fur, a collar of fluff, two enormous shiny black eyes. She turns her head to look straight at us, and blinks. Twice.
  //   Camera: starts on Curtis (lens 30), cranes up and back to her face (lens 26), settles.
  (S, cam) => { const { E, A, U } = UP(S, cam, { f: 'stunned', holes: 400, lit: 0.45 }); const M = dusty(S, [MX, MY, MZ]); E.sag(1); E.key(48, 120, -132, 2.4, 0, 0xfff0d8);
    return (t, d) => { E.update(t); U(t, { y: CY - 3.2, sw: Math.sin(t * 1.3) * 1.5 }); A.pose(ps(idle(t), UPM(A), { rFwd: 40, rUp: 10 + Math.sin(t * 20) * 3 })); const hy = sml([[d * 0.35, 46], [d * 0.62, 0]], t); perch(M, t, { head: [hy, 12 - hy * 0.2], blink: (t > d * 0.7 && t < d * 0.7 + 0.12) || (t > d * 0.82 && t < d * 0.82 + 0.12) ? 1 : 0, chew: chew(t, t < d * 0.4 ? 1 : 0), snack: true, arms: 1 });
      const mh = M.headPos(); const k = sm(t, d * 0.08, d * 0.6); C(cam, k, [33.6, 92.6, -139], [46, 119, -121], [29.4, 91.4, -153.5], [mh.x, mh.y - 0.6, mh.z], 30, 26); }; },
  // 27 — A moth the size of a bus!
  //   Blocking: all of her at once: wings opening to their full width across the stars, antennae up, and one very small man in a very small cradle under her left wing.
  //   Camera: wide pull-back, lens 20 (scale shot).
  (S, cam) => { const { E, A, U } = UP(S, cam, { f: 'bugeyes', holes: 400, lit: 0.45 }); const M = dusty(S, [MX, MY, MZ]); E.sag(1); E.key(50, 116, -120, 3.2, 0, 0xfff0d8); E.key(30, 100, -130, 1.5, 1, 0xfff0d8);
    return (t, d) => { E.update(t); U(t, { y: CY - 3.2, sw: Math.sin(t * 1.3) * 1.5 }); A.pose(ps(idle(t), UPM(A), { rUp: 60, lUp: 60 })); M.set({ flap: hn([[0, 64], [d * 0.45, -6], [d * 0.7, 6]], t), ant: hn([[0, -14], [d * 0.5, 12]], t), head: [0, 8], snack: true, arms: 1, chew: chew(t) });
      C(cam, t / d, [44, 108, -98], [44, 105, -74], [47, 108, -152], [47, 107, -152], 20); }; },
  // 28 — Fuzzy. Polite. Chewing.
  //   Blocking: three quick looks. Fuzzy: the fluff of her collar rising and falling. Polite: she lifts one arm and gives a small, formal wave. Chewing: the mouth, going like a sewing machine.
  //   Camera: three cuts — macro on fur (lens 40), head and waving arm (lens 30), mouth (lens 44).
  (S, cam) => { const { E, A, U } = UP(S, cam, { f: 'stunned', holes: 400, lit: 0.45 }); const M = dusty(S, [MX, MY, MZ]); E.sag(1); E.key(50, 120, -134, 2.6, 0, 0xfff0d8);
    return (t, d) => { const [i, p] = seg(t, d, [0.3, 0.66]); E.update(t); U(t, { y: CY - 3.2 }); A.pose(idle(t)); perch(M, t, { head: [i === 1 ? -8 : 0, 8], snack: i !== 1, arms: i === 1 ? 0.35 : 1, chew: i === 2 ? chew(t) : 0 }); if (i === 1) M.arms[1].rotation.set(-0.5, 0, -2.3 + Math.sin(t * 9) * 0.3); M.g.scale.y = 1 + Math.sin(t * 2.4) * 0.012;
      const mh = M.headPos(); if (i === 0) C(cam, p, [MX - 5, MY + 4, MZ + 15], [MX - 3, MY + 4.4, MZ + 14], [MX + 0.5, MY + 3.2, MZ + 3], [MX + 1, MY + 3.4, MZ + 3], 40); else if (i === 1) C(cam, p, [MX + 5, MY + 8, MZ + 26], [MX + 5, MY + 8, MZ + 24], [MX + 2, MY + 6.4, MZ], [MX + 2, MY + 6.4, MZ], 30); else C(cam, p, [mh.x - 2, mh.y - 1.6, mh.z + 16], [mh.x - 1.4, mh.y - 1.6, mh.z + 14.4], [mh.x, mh.y - 1.5, mh.z + 3], [mh.x, mh.y - 1.5, mh.z + 3], 44); }; },
  // 29 — She was eating the night like a sandwich.   (also the HOOK, line 1)
  //   Blocking: she holds a torn-off slab of navy velvet in both arms and takes a neat bite; her cheeks work; where she bit, new holes glow. Curtis's net trembles at the bottom of the frame.
  //   Camera: medium low 3/4 on her face and the slab, push in, lens 28.
  (S, cam) => { const { E, A, U } = UP(S, cam, { f: 'appalled', holes: 400, lit: 0.45 }); const M = dusty(S, [MX, MY, MZ]); E.sag(1); E.key(48, 118, -132, 2.8, 0, 0xfff0d8); const Du = dust45(S, 40, 0x8a9cf0);
    return (t, d) => { E.update(t); U(t, { y: CY - 3.2 }); A.pose(ps(idle(t), UPM(A))); const bite = (t % 1.1) < 0.28; perch(M, t, { head: [-6, bite ? 22 : 10], snack: true, arms: 1, chew: bite ? 1 : chew(t, 0.8) }); M.snack.scale.set(1 - ramp(t, 0, d) * 0.3, 1 - Math.floor(t / 1.1) * 0.16, 1); E.holes(400 + Math.floor(t / 1.1) * 14);
      const mo = M.mouth(); Du.burst((t % 1.1) - 0.2, [mo.x, mo.y - 0.6, mo.z + 0.8], [0, -0.6, 0.6], 1.6, 0.8, 0.4); C(cam, t / d, [43.5, 114, -124], [45.5, 116, -128.5], [mo.x - 0.4, mo.y + 0.9, mo.z], [mo.x - 0.2, mo.y + 0.9, mo.z], 28); }; },
  // 30 — "Hey! That's the sky!"
  //   Blocking: Curtis on tiptoe in the cradle, shaking the net up at her, shouting; the cradle rocks with every shake.
  //   Camera: high angle from her side looking down at his furious face, lens 32, quick push.
  (S, cam) => { const { E, A, U } = UP(S, cam, { f: 'yell', holes: 430, lit: 0.6 }); E.sag(1); const N = net45(S);
    return (t, d) => { E.update(t); U(t, { y: CY - 3.2, sw: Math.sin(t * 9) * 1.6 }); A.pose(ps(idle(t), talk(t), UPM(A, 0.7), { rUp: 118 + Math.sin(t * 11) * 14, rFwd: 20, lUp: 40, bob: Math.abs(Math.sin(t * 11)) * 0.08 })); face(A, t, [[0, 'yell'], [d * 0.55, 'scold']]);
      const w = pinky(A, 'R'); N.position.set(w.x, w.y - 0.8, w.z); N.rotation.set(0, 0, 0.3 + Math.sin(t * 11) * 0.2); const h = hw(A); C(cam, t / d, [h[0] + 5.4, h[1] + 4.6, h[2] + 8.8], [h[0] + 4.6, h[1] + 3.8, h[2] + 7.6], [h[0], h[1] - 0.2, h[2]], [h[0], h[1] - 0.2, h[2]], 32); }; },
  // 31 — She looked at me. Then she looked at my lantern.
  //   Blocking: the great head swivels down toward the little man (beat) … then slides past him to the lantern on its pole. An orange spark lights in each black eye. The antennae stand straight up.
  //   Camera: low over Curtis's shoulder up at her (lens 28) → macro on the eyes with the flame in them (lens 44).
  (S, cam) => { const { E, A, U } = UP(S, cam, { f: 'nervous', holes: 430, lit: 1 }); const M = dusty(S, [MX, MY, MZ]); E.sag(1); E.key(48, 118, -132, 2.4, 0, 0xfff0d8);
    return (t, d) => { const [i, p] = seg(t, d, [0.5]); E.update(t); U(t, { y: CY - 3.2 }); A.pose(ps(idle(t), UPM(A))); const hy = sml([[0.1, 0], [d * 0.28, -34], [d * 0.5, -34], [d * 0.66, -22]], t); perch(M, t, { head: [hy, 30], ant: i ? hn([[d * 0.6, 0], [d * 0.72, -22]], t) : Math.sin(t * 2) * 6, blink: 0 }); M.lit(t > d * 0.62);
      const mh = M.headPos(); if (!i) C(cam, p, [39, 104, -122], [40, 105, -125], [mh.x - 2.5, mh.y - 2.5, mh.z], [mh.x - 2.5, mh.y - 2.5, mh.z], 30); else C(cam, p, [mh.x - 9, mh.y - 6.5, mh.z + 15], [mh.x - 8, mh.y - 5.8, mh.z + 13.4], [mh.x - 0.6, mh.y - 0.2, mh.z + 2.6], [mh.x - 0.6, mh.y - 0.2, mh.z + 2.6], 44); }; },
  // 32 — Oh no. Moths love lanterns.
  //   Blocking: Curtis looks at the lantern beside his head. Looks at us. Slowly reaches over and tries to hide it behind his back. The glow leaks out on both sides of him.
  //   Camera: front close-up, lens 36, creeping in.
  (S, cam) => { const { E, A, U, L } = UP(S, cam, { f: 'eyebrow', holes: 430, lit: 1 }); E.sag(1); E.key(CX - 2, CY + 2, CZ + 8, 0.55, 0, 0xdfe8ff);
    return (t, d) => { E.update(t); const k = sm(t, d * 0.5, d * 0.8); U(t, { y: CY - 3.2, hand: k > 0.5 ? 'L' : false }); A.pose(ps(idle(t), { turn: sml([[0, 0], [d * 0.18, 46], [d * 0.36, 46], [d * 0.5, 0]], t) }, { lUp: 30 * k, lFwd: -48 * k, bob: -0.06 * k })); face(A, t, [[0, 'eyebrow'], [d * 0.3, 'gasp'], [d * 0.55, 'nervous'], [d * 0.85, 'cheese']]);
      const h = [CX - 1, CY - 3.2 + 4.64, CZ]; C(cam, t / d, [h[0] + 1.0, h[1] + 0.3, h[2] + 8.4], [h[0] + 0.8, h[1] + 0.2, h[2] + 7.2], [h[0] + 0.5, h[1] - 0.2, h[2]], [h[0] + 0.4, h[1] - 0.2, h[2]], 36); }; },
  // 33 — She chased that lantern all over the sky, with me attached.
  //   Blocking: the cradle tears along the rail like a fairground ride, swinging out sideways, Curtis clinging to a rope and howling; right behind it, wings beating, comes the moth, eyes fixed on the flame.
  //   Camera: tracking side-on at speed (lens 22) → head-on, the cradle rushing at the lens with her filling the sky behind (lens 24).
  (S, cam) => { const { E, A, U } = UP(S, cam, { f: 'terror', holes: 430, lit: 1 }); const M = dusty(S, [MX, MY, MZ]); E.key(0, 100, -128, 2.0, 0, 0xfff0d8);
    return (t, d) => { const [i, p] = seg(t, d, [0.52]); E.update(t); const x = lerp(64, -70, t / d) , y = CY + Math.sin(t * 2.4) * 5, sw = -18 + Math.sin(t * 5) * 9; U(t, { x, y, sw }); E.focus(x, CY, CZ); A.pose(ps(GRIP(t), { rLeg: Math.sin(t * 9) * 26, lLeg: -Math.sin(t * 9) * 26 })); face(A, t, [[0, 'terror'], [d * 0.5, 'yell']]);
      const mx = x + 30 - Math.sin(t * 1.7) * 4, my = y + 14 + Math.sin(t * 3.1) * 3; M.g.position.set(mx, my, MZ + 1); M.g.rotation.set(0.25, 0, 0.5 + Math.sin(t * 3) * 0.08); flap(M, t, { head: [0, 20, -30] }); M.lit(true); E.key(mx - 10, my, -130, 2.0, 0, 0xfff0d8);
      if (!i) C(cam, p, [x + 14, y + 6, -104], [x + 10, y + 6, -106], [x + 12, y + 7, -152], [x + 12, y + 7, -152], 22); else C(cam, p, [x - 30, y + 2, -136], [x - 24, y + 3, -138], [x + 2, y + 5, -152], [x + 4, y + 6, -152], 24); cam.rotation.z += Math.sin(t * 5) * 0.03; }; },
  // 34 — I swung my net. It fit over one antenna.
  //   Blocking: Curtis winds up and swings with everything he has (anticipation, overshoot). Cut: the net, the size of a teacup, hanging off the tip of one feathery antenna. She goes cross-eyed looking at it.
  //   Camera: medium on the swing from below (lens 28) → close on her head and the tiny net (lens 36).
  (S, cam) => { const { E, A, U } = UP(S, cam, { f: 'determined', holes: 430, lit: 1 }); const M = dusty(S, [CX + 24, CY + 16, MZ + 1]); const N = net45(S); E.key(CX + 16, CY + 20, -132, 2.6, 0, 0xfff0d8);
    return (t, d) => { const [i, p] = seg(t, d, [0.46]); E.update(t); U(t, { sw: Math.sin(t * 4) * 3 }); A.pose(ps(idle(t), anticipate(t, 0.35), hit([[0, { rUp: 60, rFwd: -20, bodyTurn: -20 }], [0.35, { rUp: 70, rFwd: -40, bodyTurn: -30 }], [0.6, { rUp: 150, rFwd: 50, bodyTurn: 24, lean: 8 }]], t), UPM(A, 0.7, [CX + 24, CY + 23, MZ]))); face(A, t, [[0, 'determined'], [d * 0.46, 'yell'], [d * 0.7, 'stunned']]);
      M.g.rotation.z = 0.12; perch(M, t, { flap: 22 + Math.sin(t * 6) * 14, head: i ? [-6, 22, Math.sin(t * 5) * 4] : [-20, 26], ant: i ? 6 : Math.sin(t * 3) * 6, blink: i && p > 0.55 && p < 0.65 ? 1 : 0 }); M.lit(true);
      if (!i) { const w = pinky(A, 'R'); N.position.set(w.x, w.y - 0.8, w.z); N.rotation.set(0, 0, lerp(0.6, -0.9, sm(t, 0.35, 0.6))); C(cam, p, [CX + 2.6, CY + 2.2, CZ + 10], [CX + 2.2, CY + 2.6, CZ + 9], [CX - 0.4, CY + 4.6, CZ], [CX - 0.2, CY + 5, CZ], 28); }
      else { M.head.updateMatrixWorld(true); const tip = M.head.localToWorld(V(-6.3, 7.3, 0.6)); N.position.set(tip.x + 0.3, tip.y - 5.6, tip.z + 0.9); N.rotation.set(0.1, 0, 0.12 + Math.sin(t * 5) * 0.08); const mh = M.headPos(); C(cam, p, [mh.x - 8, mh.y + 2, mh.z + 23], [mh.x - 7, mh.y + 2.4, mh.z + 20.5], [mh.x - 3.4, mh.y + 3.2, mh.z], [mh.x - 3.4, mh.y + 3.4, mh.z], 28); } }; },
];
