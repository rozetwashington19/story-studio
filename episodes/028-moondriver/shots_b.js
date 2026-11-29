// Episode 028 (Who's Driving the Moon?) — lines 33–63: the sun falls, the catch, the confession, the eclipse, the sandwich.
import * as THREE from 'three';
import { POSES, SIT, idle, walk, D, camPath, seg, hit, track, talk, lookAt, anticipate, pinky, sitOn, snoreZ, burst25,
  skyWorld, moonRig, sunBeing, skyDepot, sundialPlaza, rooster28, sandwich28, medal28, eclipseDisc28, MOON28, DEPOT28, PLAZA28, PEDAL } from '../../engine/kit.js';
import { otis, vesper, baker, farmer, kid, gran, ps, ramp, sm, lerp, headOf, place, faceCam, allow, hold, hn, shake, rumble, arc, look, SLEEP, clamp01 } from './common.js';
import { HEAD, seat, deck, docked, DZ, steamPuffs } from './shots_a.js';

const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.8, ...o });
const SS = 0.74, SUNP = [9.0, -1.2, 0.8], SUNH = [8.9, 1.7, 1.4], SRY = -38 * D;     // where she lands on the moon's shoulder / where she hovers to talk
const OP = [2.2, 0, 3.5];                                                 // Otis's standing spot on the deck when he talks to her
const near = (S, o = {}) => { const sun = sunBeing(S, { lightK: 0.12, ...o }); sun.root.scale.setScalar(SS); return sun; };
const sunAt = (sun, p, ry = SRY) => { sun.root.position.set(...p); sun.root.rotation.y = ry; };
const hover = (sun, t, p = SUNH) => { sun.root.position.set(p[0], p[1] + Math.sin(t * 1.6) * 0.18, p[2]); sun.root.rotation.y = SRY + Math.sin(t * 0.9) * 0.04; };
const ride = (E, O) => { E.moon.group.add(O.root); return O; };
const TWO = (cam, p, d = 0) => camPath(cam, p, [5.6, 3.9, 19.8 - d], [5.9, 3.8, 18.6 - d], [5.6, 2.1, 1.4], [5.7, 2.2, 1.4], 22);
const jump = (t, t0, h = 0.5, n = 3, f = 5.5) => { const u = (t - t0) * f; return u < 0 || u > n * Math.PI ? 0 : Math.abs(Math.sin(u)) * h; };

export const SHOTS_B = [
  // 33 "And she started to sink. Straight toward town."   (also the HOOK)
  //   Blocking: low in the square: the sun, fast asleep and enormous, sinks out of the sky straight at the clock tower; baker, farmer, gran and the kid run at the camera looking back over their shoulders (terror), the kid pointing. Camera: low wide tilting up, shaking harder as she comes.
  (S, cam) => { const E = sundialPlaza(S, {}); E.clock(12, 1); const sun = sunBeing(S, {}); sun.root.scale.setScalar(2.4); sun.face('asleep'); const Z = snoreZ(S);
    const B = baker(S, 'terror', [-5.6, 0, 0.6], 8), F = farmer(S, 'yell', [5.0, 0, -0.8], -10), G = gran(S, 'bigmouth', [-0.9, 0, -2.6], 4), K = kid(S, 'terror', [2.2, 0, 2.6], -8);
    return (t, dur) => { E.update(t); const u = sm(t, -0.4, dur + 0.3); E.dark(0.25 + u * 0.1); E.flowers(1); sun.root.position.set(-9 + u * 2.5, 64 - u * 37, -78 + u * 34); sun.root.rotation.z = Math.sin(t * 1.3) * 0.08; sun.root.rotation.x = 0.25; sun.glow(0.75 + u * 0.25); sun.update(t, { droop: 1, spin: 0.05 }); Z.update(t, [sun.root.position.x + 9, sun.root.position.y + 9, sun.root.position.z + 6], 9);
      [B, F, G, K].forEach((A, i) => { A.root.position.z += 0.02 * (i === 3 ? 1.6 : 1); A.pose(ps(walk(t + i * 0.3, i === 3 ? 1.7 : 1.3, 30), { lean: 12, turn: [50, -50, 40, -46][i], nod: -22 }, i === 0 ? { rUp: 110, rFwd: 10 } : i === 3 ? { lUp: 130, lFwd: -20 } : i === 1 ? { rUp: 120, lUp: 120 } : { rFwd: 60, lFwd: 60 })); });
      camPath(cam, sm(t, 0, dur), [0.4, 2.2, 15.5], [0.2, 2.0, 14.6], [-1.0, 13.5, -20], [-1.2, 12.5, -20], 22); rumble(cam, t, 0.4 + u * 1.2); }; },
  // 34 "Only one thing is big enough to catch a sun."
  //   Blocking: (a) Otis on the depot platform, eyes on the falling sun, slowly turns his head to the right (stunned → determined); (b) what he's looking at: the parked moon looming over the end of the platform, the MOON ONLY sign tiny under it; Otis small in the foreground, already leaning into a run.
  (S, cam) => { const E = skyDepot(S, { time: 'day', letters: 5 }); const O = otis(S, 'stunned', [3.0, 0, 0.5], -16);
    return (t, dur) => { E.update(t); E.sky.dark(0.3); const [k, lt] = seg(t, dur, [0.52]); const tc = dur * 0.52; O.setFace(t < tc * 0.55 ? 'stunned' : 'determined');
      if (k === 0) { place(O, 3.0, 0, 0.5, -16); O.pose(ps(idle(t), track([[0, { nod: -30, turn: -20 }], [tc * 0.45, { nod: -30, turn: -20 }], [tc * 0.85, { nod: -6, turn: 62 }]], t))); faceCam(cam, lt, [3.0, 4.64, 0.5], -16, { dist: 6.8, lens: 36, side: 0.9 }); }
      else { place(O, 8.4, 0, 3.4, 140); O.pose(ps(idle(t), { lean: 10 + lt * 8, nod: -24, rFwd: -20, lFwd: 20, rLeg: 16, lLeg: -16 })); camPath(cam, lt, [3.0, 2.4, 13.5], [3.6, 2.2, 12.2], [17, 7.5, -12], [17.5, 8.5, -12], 24); } }; },
  // 35 "I ran to the moon, and I pedaled."
  //   Blocking: (a) from the moon's deck: Otis sprints down the platform straight at us, scarf first (determined); (b) he's in the saddle, stamps the pedals, the flywheel jerks into a spin (furious), the depot slides away behind him.
  (S, cam) => { const E = docked(S, {}, 'day'); const O = otis(S, 'determined', [0, 0, 2], 0);
    return (t, dur) => { E.dep.update(t); E.dep.sky.dark(0.3); const [k, lt] = seg(t, dur, [0.42]); const tc = dur * 0.42; O.setFace(k === 0 ? 'determined' : 'furious');
      if (k === 0) { place(O, 0.6, 0, 1 + lt * 9, 0); O.pose(ps(walk(t, 2.0, 40), { lean: 16, rFwd: 0, nod: -4 })); E.moon.update(t); camPath(cam, lt, [2.6, 4.6, DZ - 3.2], [2.4, 4.4, DZ - 3.6], [0.6, 4.2, 6], [0.6, 4.2, 8], 28); }
      else { seat(O, DZ); const v = sm(t, tc, dur); E.moon.update(t, { phase: (t - tc) * (t - tc) * 22 }); O.pose(ps(idle(t), PEDAL(t - tc, 0.6 + v * 1.6, 26), { lean: 8, nod: 6 })); E.dep.sky.update(t, { speed: -(t - tc) * 14 });
        camPath(cam, lt, [2.6, 5.5, DZ + 8.6], [2.0, 5.5, DZ + 7.4], [0, 4.9, DZ - 0.5], [0, 5.0, DZ - 0.5], 30); } }; },
  // 36 "In broad daylight. Uphill."
  //   Blocking: wide side view in a blue noon sky: the moon, nose up, grinds uphill from lower right to upper left with tiny Otis hammering the pedals; far ahead and above, the sleeping sun drifts down. Camera: far, low, tracking the climb.
  (S, cam) => { const E = deck(S, 'day'); const O = ride(E, seat(otis(S, 'furious', [0, 0, 0]))); const sun = sunBeing(S, {}); sun.face('asleep'); sun.root.scale.setScalar(1.5);
    return (t, dur) => { const u = t / dur; E.sky.dark(0.3); E.sky.update(t, { speed: -26 }); E.moon.update(t, { pedal: 2.2 }); E.moon.group.rotation.x = -0.26; E.moon.group.position.set(0, -6 + u * 7, -8 + u * 9); O.pose(ps(idle(t), PEDAL(t, 2.2, 26)));
      sun.root.position.set(-12, 19 - u * 4, 23); sun.root.rotation.set(0.2, Math.PI / 2, Math.sin(t) * 0.06); sun.glow(0.8); sun.update(t, { droop: 1 });
      camPath(cam, u, [56, -8, 8], [54, -5, 11], [0, -5, 8], [0, -1, 11], 22); }; },
  // 37 "It was the first shift I'd ever actually worked."
  //   Blocking: tight on Otis pedalling for his life: head rocking side to side, beads of sweat flying off him (exhausted ↔ wince), clouds whipping past behind. Camera: front close, slight handheld; his face fills the top half.
  (S, cam) => { const E = deck(S, 'day'); const O = seat(otis(S, 'exhausted', [0, 0, 0])); const sw = burst25(S, 16, { col: 0x9ad8ff, size: 0.16, opacity: 0.95, seed: 5 });
    return (t, dur) => { E.sky.dark(0.3); E.up(t, 30, 2.4); O.setFace(Math.sin(t * 5.2) > 0.2 ? 'exhausted' : 'wince'); O.pose(ps(idle(t), PEDAL(t, 2.4, 26), { tilt: Math.sin(t * 9.6) * 9, lean: 6, nod: 4 + Math.sin(t * 19) * 3 }));
      sw(t, 0.05, [0, 6.0, -0.2], { spread: 2.4, up: 2.2, life: 0.55, grav: 12, loop: 0.5 }); faceCam(cam, sm(t, 0, dur), HEAD, 0, { dist: 7.0, lens: 36, side: 0.9, up: 0.1, push: 0.9 }); rumble(cam, t, 0.5); }; },
  // 38 "The wheel screamed. My legs screamed louder."
  //   Blocking: (a) the flywheel a red blur, wobbling on its axle, sparks spraying off the rim, smoke; (b) low angle up past the churning boots to Otis (yell), head thrown back.
  (S, cam) => { const E = deck(S, 'day'); const O = seat(otis(S, 'yell', [0, 0, 0])); const sp = burst25(S, 60, { col: 0xffc040, size: 0.16, opacity: 1, seed: 2 }); const sk = steamPuffs(S, 5, 0xbbbbbb); const [wx, wy, wz] = MOON28.wheel;
    return (t, dur) => { E.sky.dark(0.3); const [k, lt] = seg(t, dur, [0.48]); E.up(t, 34, 2.8); E.moon.wheel.rotation.z = Math.sin(t * 31) * 0.07; E.moon.wheel.position.y = wy + Math.sin(t * 40) * 0.04; O.pose(ps(idle(t), PEDAL(t, 2.8, 28), { nod: -16 + Math.sin(t * 20) * 3, lean: 2, tilt: Math.sin(t * 10) * 7 }));
      sp(t, 0.02, [wx, wy - 1.7, wz + 0.4], { spread: 3.2, up: 2.6, life: 0.4, grav: 9, loop: 0.22 }); sk(t, [wx, wy + 1.4, wz], 1, { up: 2.6, size: 1.3, sp: 1.3 });
      if (k === 0) { camPath(cam, lt, [-7.4, 2.4, 4.2], [-6.8, 2.5, 3.6], [wx, wy, wz], [wx, wy + 0.1, wz], 34); rumble(cam, t, 1.2); } else { camPath(cam, lt, [2.8, 3.4, 8.4], [2.2, 3.6, 7.4], [0, 4.2, -0.3], [0, 4.5, -0.4], 28); rumble(cam, t, 0.7); } }; },
  // 39 "I slid under her with one second to spare."
  //   Blocking: wide from ahead and below: the moon tears toward us over the cloud sea; the sleeping sun drops into the top of the frame, straight down at the moon's shoulder; Otis looks up at the last moment (terror). Camera: low wide, pulling back with the moon.
  (S, cam) => { const E = deck(S, 'day'); const O = seat(otis(S, 'yell', [0, 0, 0])); const sun = near(S); sun.face('asleep');
    return (t, dur) => { const u = t / dur; E.sky.dark(0.3); E.up(t, 46, 2.8); O.setFace(u < 0.6 ? 'yell' : 'terror'); O.pose(ps(idle(t), PEDAL(t, 2.8, 28), track([[dur * 0.5, { nod: 4 }], [dur * 0.7, { nod: -34, turn: 34 }]], t)));
      sunAt(sun, [SUNP[0], 52 - u * u * 41, SUNP[2]], SRY); sun.root.rotation.z = Math.sin(t * 2) * 0.1; sun.update(t, { droop: 1 }); sun.glow(0.85);
      camPath(cam, sm(t, 0, dur), [-9, -6, 40], [-7, -5, 45], [4.5, 7, 0], [5, 5, 0], 22); rumble(cam, t, 0.6 + u); }; },
  // 40 "She landed on the moon like a pillow."
  //   Blocking: impact: the sun plops onto the moon's shoulder and squashes like a beanbag, bounces once, settles — still asleep, smiling; a ring of moon dust puffs out; the jolt pops Otis a foot out of the saddle (stunned → relieved). Camera: medium-wide two-shot, one hard shake on the hit.
  (S, cam) => { const E = deck(S, 'day'); const O = seat(otis(S, 'terror', [0, 0, 0])); const sun = near(S); sun.face('asleep'); const dust = burst25(S, 90, { col: 0xe9e4d2, size: 0.3, opacity: 0.85, seed: 7 }); const th = 0.3;
    return (t, dur) => { E.sky.dark(0.3 * (1 - sm(t, th, dur))); E.up(t, 46 * (1 - sm(t, th, th + 0.8)), 0); const y = t < th ? lerp(11, SUNP[1], (t / th) * (t / th)) : SUNP[1] + jump(t, th + 0.15, 0.9, 1, 6); sunAt(sun, [SUNP[0], y, SUNP[2]]); sun.squash(t < th ? -0.1 : hn([[th, 1.3], [th + 0.3, -0.25], [th + 0.55, 0.3], [th + 0.8, 0.1]], t, x => x)); sun.glow(0.85 + sm(t, th, dur) * 0.15); sun.update(t, { droop: 0.8 }); sun.face(t < th + 0.5 ? 'asleep' : 'smile');
      dust(t, th, [SUNP[0] - 2.0, -2.6, SUNP[2] + 2], { spread: 9, up: 6, life: 1.1, grav: 7 }); O.setFace(t < th ? 'terror' : t < th + 0.6 ? 'stunned' : 'relieved'); const pop = jump(t, th, 0.7, 1, 6); O.root.position.y = 0.7 + pop; O.pose(ps(idle(t), { rLeg: 88, lLeg: 88, rFwd: 50, lFwd: 50 }, hit([[th, { nod: -30, turn: 34 }], [th + 0.2, { rUp: 70, lUp: 70, nod: -10, turn: 40 }], [th + 0.8, { rUp: 0, lUp: 0, nod: 12, turn: 44, lean: 10 }]], t)));
      camPath(cam, sm(t, 0, dur), [6.6, 3.9, 23.4], [6.9, 3.8, 22], [6.9, 1.6, 1.4], [7.0, 1.7, 1.4], 22); shake(cam, t, th, 3, 0.8); }; },
  // 41 "Then she woke up, face down in a crater."
  //   Blocking: the sun lies tipped forward with her face mashed into the moon; she peels herself up (ouch), blinks (sleepy), sees where she is, sees Otis at the rail above her — eyes go wide (awe). Otis leans over the rail, looking down at her. Camera: low from the crater side, her face centre, Otis top-left.
  (S, cam) => { const E = deck(S, 'day'); const O = otis(S, 'eyebrow', [3.0, 0, 3.3], 62); const sun = near(S); sun.face('ouch');
    return (t, dur) => { E.up(t, 0.5, 0); const u = hn([[dur * 0.2, 0], [dur * 0.5, 1]], t); sunAt(sun, [SUNP[0], lerp(SUNP[1] - 0.6, SUNP[1] + 0.2, u), SUNP[2]], SRY * 0.5); sun.root.rotation.x = lerp(1.25, 0.05, u); sun.face(t < dur * 0.52 ? 'ouch' : t < dur * 0.76 ? 'sleepy' : 'awe'); sun.squash(hn([[dur * 0.74, 0], [dur * 0.82, -0.12], [dur * 0.95, 0]], t)); sun.update(t, { droop: 0.6 - sm(t, dur * 0.7, dur) * 0.4 });
      O.setFace(t < dur * 0.6 ? 'eyebrow' : 'happy'); O.pose(ps(idle(t), { lean: 14, rFwd: 30, lFwd: 30 }, look(lookAt(O, [SUNP[0], 0.5, SUNP[2]]), 0.9), hit([[dur * 0.78, {}], [dur * 0.9, { rUp: 60, rFwd: 40 }]], t)));
      camPath(cam, sm(t, 0, dur), [8.8, 0.8, 18.4], [8.4, 1.4, 17], [7.7, 1.0, 1.6], [7.6, 1.6, 1.6], 26); }; },
  // 42 "Sorry," she said. "I've been driving your moon."
  //   Blocking: (a) the sun, floating up level with the deck, wrings her little hands and confesses (sorry, talking), bobbing; (b) Otis: stunned → whoa, pointing from her to the saddle and back.
  (S, cam) => { const E = deck(S, 'day'); const O = otis(S, 'stunned', OP, 50); const sun = near(S);
    return (t, dur) => { E.up(t, 0.5, 0); const [k, lt] = seg(t, dur, [0.6]); const tc = dur * 0.6; hover(sun, t); sun.say(t, 'sorry', t < tc); sun.arms(-20 + Math.sin(t * 7) * 6, -20 - Math.sin(t * 7) * 6); sun.squash(Math.sin(t * 9) * 0.02); sun.update(t);
      O.setFace(t < tc + 0.3 ? 'stunned' : 'whoa'); O.pose(ps(idle(t), look(lookAt(O, [SUNH[0] - 3, 2.2, SUNH[2] + 3]), 0.9), hit([[tc + 0.15, {}], [tc + 0.4, { rFwd: 80, rUp: 20 }], [tc + 0.62, { rFwd: 70, rUp: -50, turn: -50 }]], t)));
      if (k === 0) camPath(cam, lt, [3.0, 2.4, 14.6], [3.4, 2.3, 13.6], [8.2, 1.9, 2.2], [8.2, 2.0, 2.2], 28); else faceCam(cam, lt, [OP[0], 4.64, OP[2]], 14, { dist: 6.6, lens: 36, side: -0.4 }); }; },
  // 43 "Every night. In a very large coat."
  //   Blocking: flashback, night: Otis snores in the saddle while beside the deck floats the sun in a tent of a trench coat, fedora and round shades, turning the squeaky flywheel with one mittened hand, checking over her shoulder. Camera: front wide, slow push; her glow leaks out under the hat.
  (S, cam) => { const E = deck(S, 'night'); S.userData.comp = 1.3; const O = seat(otis(S, 'sleeping', [0, 0, 0])); const Z = snoreZ(S); const sun = near(S, { coat: true, lightK: 1 });
    return (t, dur) => { E.up(t, 9, 0); E.moon.update(t, { phase: t * 5 }); O.pose(ps(idle(t, 0.4), SLEEP, { bob: Math.sin(t * 2.2) * 0.03 })); Z.update(t, [0.9, 6.2, -0.3], 1);
      sun.root.position.set(-8.4, 2.4 + Math.sin(t * 1.7) * 0.12, -1.0); sun.root.rotation.y = 0.2 + track([[0, 0], [dur * 0.5, 0], [dur * 0.65, -0.7], [dur * 0.85, 0.1]].map(([a, b]) => [a, { turn: b }]), t).turn; sun.arms(-18, 52 + Math.sin(t * 5) * 14); sun.update(t, { spin: 0.1 });
      camPath(cam, sm(t, 0, dur), [-2.4, 5.4, 17.5], [-2.8, 5.0, 16], [-4.2, 3.4, -1], [-4.4, 3.5, -1], 24); }; },
  // 44 "So nobody would see the glow."
  //   Blocking: close on the disguised sun: she tugs the hat brim down with one hand, looks left, looks right — and the light pours out round the collar anyway, lighting the whole deck gold; she hunches (ooh). Camera: 3/4 close, the coat filling the frame.
  (S, cam) => { const E = deck(S, 'night'); S.userData.comp = 1.3; const O = seat(otis(S, 'sleeping', [0, 0, 0])); const sun = near(S, { coat: true, lightK: 1 });
    return (t, dur) => { E.up(t + 2, 9, 0); E.moon.update(t, { phase: t * 5 }); O.pose(ps(idle(t, 0.4), SLEEP)); const g = hn([[dur * 0.45, 1], [dur * 0.62, 3.4], [dur * 0.9, 2.4]], t, x => x); sun.glow(g); sun.face(t < dur * 0.5 ? 'smile' : 'ooh');
      sun.root.position.set(-8.4, 2.4 + Math.sin(t * 1.7) * 0.12 - sm(t, dur * 0.55, dur * 0.75) * 0.5, -1.0); sun.root.rotation.y = 0.35 + hn([[0, 0], [dur * 0.2, 0.5], [dur * 0.42, -0.5], [dur * 0.6, 0]], t, x => x * x * (3 - 2 * x)); sun.arms(hn([[0, -18], [dur * 0.18, 96]], t), 30); sun.update(t, { spin: 0.1 });
      camPath(cam, sm(t, 0, dur), [-5.0, 4.4, 13], [-5.4, 4.2, 12], [-8.2, 3.0, -1], [-8.2, 3.1, -1], 30); }; },
  // 45 "You fell asleep. And somebody had to."
  //   Blocking: present, two-shot: the sun shrugs her little arms (shy, talking); Otis, caught, rubs the back of his neck and looks at his boots (wince), then back up at her.
  (S, cam) => { const E = deck(S, 'day'); const O = otis(S, 'wince', OP, 50); const sun = near(S);
    return (t, dur) => { E.up(t, 0.5, 0); hover(sun, t); sun.say(t, 'shy'); sun.arms(hn([[0.2, -20], [0.5, 34], [dur * 0.6, 30], [dur * 0.75, -10]], t), hn([[0.25, -20], [0.55, 34], [dur * 0.6, 30], [dur * 0.75, -10]], t)); sun.update(t);
      O.setFace(t < dur * 0.6 ? 'wince' : 'frown'); O.pose(ps(idle(t), hit([[0.1, {}], [0.45, { lUp: 150, lFwd: -10, nod: 22, tilt: -6 }], [dur * 0.7, { lUp: 150, lFwd: -10, nod: 22, tilt: -6 }], [dur * 0.88, { nod: 6 }]], t), look(lookAt(O, [SUNH[0] - 3, 2.2, SUNH[2] + 3]), sm(t, dur * 0.7, dur) * 0.9)));
      TWO(cam, sm(t, 0, dur)); }; },
  // 46 "And I've never seen the stars."
  //   Blocking: close on the sun: her eyes drift up to the empty blue above her (sorry), rays sagging a little. Camera: slow push in, low.
  (S, cam) => { const E = deck(S, 'day'); const sun = near(S); otis(S, 'frown', OP, 50);
    return (t, dur) => { E.up(t, 0.5, 0); hover(sun, t); sun.say(t, 'sorry'); sun.root.rotation.x = -sm(t, 0.2, dur) * 0.22; sun.arms(-20, -20); sun.update(t, { droop: 0.35 });
      camPath(cam, sm(t, 0, dur), [3.0, 1.8, 13.8], [3.4, 1.7, 12.6], [8.3, 2.0, 2.2], [8.3, 2.3, 2.2], 30); }; },
  // 47 "They leave the second I show up."
  //   Blocking: what she means: a sky thick with stars — the sun peeks up over the cloud sea, delighted — and every star winks out at once as the night turns to day around her; she looks left and right for them (happy → sorry). Camera: locked wide, the sun rising into the lower third.
  (S, cam) => { const E = skyWorld(S, { time: 'day' }); const sun = sunBeing(S, {}); sun.face('happy');
    return (t, dur) => { E.update(t, { speed: 1 }); const u = sm(t, 0.1, dur * 0.5); E.dark(1 - sm(t, 0.25, dur * 0.5)); sun.root.position.set(0, -20 + u * 17, 0); sun.glow(0.6 + u * 0.4); sun.face(t < dur * 0.58 ? 'happy' : 'sorry'); sun.root.rotation.y = track([[dur * 0.58, { turn: 0 }], [dur * 0.72, { turn: -0.5 }], [dur * 0.9, { turn: 0.5 }]], t).turn || 0; sun.update(t, { droop: sm(t, dur * 0.6, dur) * 0.5 });
      camPath(cam, sm(t, 0, dur), [0, 3, 34], [0, 3, 32], [0, 5, 0], [0, 5, 0], 26); }; },
  // 48 "I couldn't give her the night. She'd turn it into day."
  //   Blocking: Otis paces the front of the deck, chin in hand (thinking), stops, opens both hands at her — she'd ruin it — and she droops (sorry). Camera: two-shot, slightly high.
  (S, cam) => { const E = deck(S, 'day'); const O = otis(S, 'thinking', [-0.6, 0, 3.6], 90); const sun = near(S); sun.face('sorry');
    return (t, dur) => { E.up(t, 0.5, 0); hover(sun, t); sun.arms(-20, -20); sun.update(t, { droop: 0.3 + sm(t, dur * 0.6, dur) * 0.3 }); const tw = dur * 0.5, u = sm(t, 0, tw); place(O, 0.2 + u * 2.0, 0, 3.7 - u * 0.2, 90 - sm(t, tw - 0.2, tw + 0.2) * 40); O.setFace(t < tw ? 'thinking' : 'frown');
      O.pose(ps(idle(t), t < tw ? ps(walk(t, 0.8, 18), { rFwd: 118, rUp: -24, nod: 14 }) : hit([[tw, { rFwd: 118, rUp: -24 }], [tw + 0.3, { rFwd: 60, lFwd: 60, rUp: 34, lUp: 34, nod: -4 }]], t)));
      TWO(cam, sm(t, 0, dur)); }; },
  // 49 "But I did have a moon."
  //   Blocking: Otis looks down at the planks under his boots, stamps once — the whole moon goes "bong" — and looks up with a slow grin (sly → eager). Camera: low angle from the deck boards, tilting up to his face as he grins.
  (S, cam) => { const E = deck(S, 'day'); const O = otis(S, 'thinking', OP, 20); const ts = 0.5;
    return (t, dur) => { E.up(t, 0.5, 0); O.setFace(t < ts + 0.15 ? 'thinking' : t < dur * 0.75 ? 'sly' : 'eager'); O.pose(ps(idle(t), anticipate(t, ts), hit([[0, { nod: 30 }], [ts - 0.2, { nod: 30, rLeg: 40 }], [ts, { nod: 30, rLeg: 0, bob: -0.08 }], [dur * 0.8, { nod: -4, rFwd: 40, lFwd: 40, rUp: 20, lUp: 20 }]], t)));
      camPath(cam, sm(t, 0, dur), [3.8, 1.4, 9.4], [3.6, 2.6, 9.8], [OP[0], 3.2, OP[2]], [OP[0], 4.5, OP[2]], 30); shake(cam, t, ts, 1.2); }; },
  // 50 "So I parked it right in front of her face."
  //   Blocking: wide, from the town's side of the sky: the sun hangs in the blue (shy); the moon slides in from the left with Otis pedalling on top, covers her exactly, and he leans back hard on the bars — parked. Daylight drains as the disc closes; a white corona rings the moon.
  (S, cam) => { const E = deck(S, 'day'); const O = ride(E, seat(otis(S, 'determined', [0, 0, 0]))); const sun = sunBeing(S, { light: false }); sun.root.scale.setScalar(1.55); sun.root.position.set(0, -9.5, -62); sun.face('shy'); E.moon.group.rotation.y = Math.PI / 2;
    return (t, dur) => { const u = sm(t, 0, dur * 0.8), x = lerp(-30, 0, u); E.sky.update(t, { speed: 0 }); E.moon.update(t, { phase: u * 30 }); E.moon.group.position.set(x, 0, 0); const cov = sm(x, -16, -1); E.sky.dark(cov); E.moon.glow(1 - cov * 0.8); sun.glow(1 + cov * 0.8); sun.update(t); sun.halo.scale.setScalar(45 * (1 + cov * 1.5)); sun.halo.material.opacity = 0.6 + cov * 0.4; sun.face(cov > 0.3 ? 'awe' : 'shy');
      O.setFace(u < 0.95 ? 'determined' : 'smug'); O.pose(ps(idle(t), u < 0.97 ? PEDAL(t, 1.4 * (1 - u * 0.6), 24) : { rLeg: 88, lLeg: 88, rFwd: 62, lFwd: 62 }, hit([[dur * 0.74, {}], [dur * 0.86, { lean: -18, nod: -8 }], [dur, { lean: -4 }]], t)));
      camPath(cam, sm(t, 0, dur), [0, -6, 62], [0, -7, 58], [-3, -8, 0], [0, -9, 0], 30); }; },
  // 51 "The sky went dark, in the middle of the day."
  //   Blocking: (a) the square at noon: the light drops to deep blue in a second, the street lamps blink on, the sunflowers hang their heads, everyone stops and looks straight up (gasp); (b) the kid, lamp-lit, mouth open, slowly raising one arm to point (sparkle).
  (S, cam) => { const E = sundialPlaza(S, {}); E.clock(12, 4); const B = baker(S, 'confused', [-5.6, 0, 0.4], 12), F = farmer(S, 'confused', [4.6, 0, -0.6], -14), G = gran(S, 'frown', [-0.6, 0, -2.2], 4), K = kid(S, 'whoa', [1.6, 0, 3.4], -10); const kl = new THREE.PointLight(0xffc878, 0, 18, 1.5); kl.position.set(3.5, 5, 7); S.add(kl);
    return (t, dur) => { E.update(t); const [k, lt] = seg(t, dur, [0.6]); const tc = dur * 0.6; const dk = sm(t, 0.15, tc * 0.75); E.dark(0.3 + dk * 0.7); E.flowers(dk); kl.intensity = dk * 46; [B, F, G, K].forEach((A, i) => { const up = sm(t, 0.3 + i * 0.12, 0.7 + i * 0.12); A.pose(ps(idle(t, 1, i), { nod: -36 * up, rUp: i === 3 ? sm(t, tc, tc + 0.5) * 132 : 0, rFwd: i === 3 ? 20 : 0 }, i === 0 ? { rFwd: 50, lFwd: 50 } : {})); if (up > 0.6 && i < 3) A.setFace(i === 2 ? 'gasp' : 'whoa'); }); K.setFace(t < tc + 0.3 ? 'whoa' : 'ooh');
      if (k === 0) camPath(cam, lt, [0.6, 3.0, 13.5], [0.4, 2.6, 12.4], [0, 6.5, -6], [0, 7.5, -6], 22); else faceCam(cam, lt, [1.6, 3.4, 3.4], -10, { dist: 5.6, lens: 36, side: 0.7, up: -0.3, look: -0.1 }); }; },
  // 52 "And one by one, the stars came out."
  //   Blocking: on the moon's deck in the blue dark, Otis stands with his head tipped back, pushing his goggles up (awe); above him stars prick out one at a time across the whole sky. Camera: low, tilting up from him to the sky.
  (S, cam) => { const E = deck(S, 'day'); const O = otis(S, 'awe', OP, 16); const fl = new THREE.PointLight(0xbcd0ff, 70, 16, 1.5); fl.position.set(4.0, 4.4, 8); S.add(fl);
    return (t, dur) => { E.up(t, 0.3, 0); E.sky.dark(1); E.sky.starsSeq(sm(t, 0, dur * 0.95)); E.moon.lamp.intensity = 26; O.pose(ps(idle(t), { nod: -32, turn: -10 }, hit([[0.2, {}], [0.6, { rUp: 40, rFwd: 30 }]], t)));
      camPath(cam, sm(t, 0, dur), [5.0, 2.8, 10.8], [4.6, 2.4, 10], [1.8, 6.0, 0], [1.4, 8.6, -3], 22); }; },
  // 53 "She stared for four whole minutes."
  //   Blocking: close on the sun in the moon's shadow, dimmed to a warm ember: huge star-filled eyes, mouth a tiny "o", not moving at all except her rays, which slowly stand back up. Camera: very slow push.
  (S, cam) => { const E = deck(S, 'day'); const sun = near(S); sun.face('awe'); otis(S, 'softsmile', OP, 50);
    return (t, dur) => { E.up(t, 0.3, 0); E.sky.dark(1); hover(sun, t * 0.5); sun.root.rotation.x = -0.24; sun.glow(0.62); sun.arms(-20, -20); sun.update(t, { droop: 0.4 - sm(t, 0, dur) * 0.4, spin: 0.06, pulse: 0.3 });
      camPath(cam, sm(t, 0, dur), [3.2, 1.4, 14.2], [3.5, 1.3, 13.2], [8.3, 2.2, 2.2], [8.3, 2.3, 2.2], 30); }; },
  // 54 "She cried a little. It evaporated."
  //   Blocking: (a) one fat tear wells and rolls down her cheek (cry) — and halfway down goes "pssst" into a puff of steam; she blinks; (b) Otis beside her at the rail pretends not to have seen, smiling at the sky (softsmile).
  (S, cam) => { const E = deck(S, 'day'); const sun = near(S); sun.face('cry'); const O = otis(S, 'softsmile', OP, 50); const tear = new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 10), new THREE.MeshBasicMaterial({ color: 0x8ad8ff })); tear.scale.set(1, 1.5, 1); sun.body.add(tear); const st = steamPuffs(S, 5); const wp = new THREE.Vector3();
    return (t, dur) => { E.up(t, 0.3, 0); E.sky.dark(1); const [k, lt] = seg(t, dur, [0.64]); const tc = dur * 0.64, te = tc * 0.62; hover(sun, t * 0.5); sun.root.rotation.x = -0.2; sun.glow(0.62); sun.update(t, { spin: 0.06, pulse: 0.3 }); sun.face(t < te + 0.25 ? 'cry' : 'awe');
      const u = clamp01(t / te), la = lerp(0.02, -0.42, u * u), az = -0.6, r = sun.r * 1.02; tear.position.set(Math.sin(az) * Math.cos(la) * r, Math.sin(la) * r, Math.cos(az) * Math.cos(la) * r); tear.visible = t < te; tear.getWorldPosition(wp); st(t - te, [wp.x, wp.y, wp.z + 0.4], t > te && t < te + 0.7 ? 1 : 0, { up: 2.2, size: 1.0, sp: 1.4 });
      O.pose(ps(idle(t), track([[tc, look(lookAt(O, [SUNH[0] - 3, 2.2, SUNH[2] + 3]), 0.9)], [tc + 0.35, { nod: -26, turn: -20 }]], t)));
      if (k === 0) camPath(cam, lt, [6.0, 1.6, 12.8], [6.2, 1.5, 12], [SUNH[0] - 1.1, 1.9, 2.4], [SUNH[0] - 1.1, 1.5, 2.4], 34); else faceCam(cam, lt, [OP[0], 4.64, OP[2]], 50, { dist: 6.4, lens: 36, side: -0.9 }); }; },
  // 55 "Down in town, everybody pointed and cheered."
  //   Blocking: the square under the eclipse, lamps lit: baker, farmer, gran and kid in a row facing us, all pointing up over the camera, bouncing on staggered beats (gleeful / cheese / haha / sparkle). Camera: low wide, slow push, stars and the tower behind them.
  (S, cam) => { const E = sundialPlaza(S, {}); const B = baker(S, 'gleeful', [-4.6, 0, -0.6], 10), F = farmer(S, 'cheese', [0.2, 0, -1.6], 4), G = gran(S, 'haha', [4.7, 0, -0.4], -6), K = kid(S, 'gleeful', [-1.9, 0, 2.6], 6); const kl = new THREE.PointLight(0xffd090, 60, 26, 1.4); kl.position.set(0, 6, 9); S.add(kl);
    return (t, dur) => { E.update(t); E.dark(1); E.flowers(0.6); [B, F, G, K].forEach((A, i) => { const j = jump(t, 0.1 + i * 0.17, 0.5, 6, 6.5); A.root.position.y = j * A.s; A.pose(ps(idle(t, 1, i), { nod: -22, bob: 0 }, i === 3 ? { rFwd: 152, lFwd: 152 } : i === 1 ? { rFwd: 150, rUp: 8, lUp: 16 } : i === 0 ? { lFwd: 148, lUp: 8, rUp: 14 } : { rFwd: 146, rUp: 6, lUp: 14 })); });
      camPath(cam, sm(t, 0, dur), [0.2, 2.8, 17.6], [0, 2.6, 16.2], [0, 4.4, 0], [0, 4.6, 0], 22); }; },
  // 56 "They even gave it a fancy name. Eclipse."
  //   Blocking: at the market stall the baker yanks a cord and a hand-painted banner unrolls from the awning: HAPPY ECLIPSE — BUNS HALF PRICE; he presents it with both arms (smug); the kid in front claps. Camera: 3/4 on the stall, banner top-centre, push in as it drops.
  (S, cam) => { const E = sundialPlaza(S, {}); const [sx, sz] = PLAZA28.stall; const B = baker(S, 'cheerful', [sx + 5.0, 0, sz + 1.6], -20), K = kid(S, 'gleeful', [sx - 3.9, 0, sz + 4.2], 130); const kl = new THREE.PointLight(0xffd090, 70, 24, 1.4); kl.position.set(sx + 1.5, 6.5, sz + 7); S.add(kl);
    const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 400; const c = cv.getContext('2d'); c.fillStyle = '#fbf4e2'; c.fillRect(0, 0, 1024, 400); c.strokeStyle = '#d8362e'; c.lineWidth = 16; c.strokeRect(8, 8, 1008, 384); c.textAlign = 'center'; c.fillStyle = '#27336b'; c.font = '900 150px "Inter", Arial'; c.fillText('ECLIPSE!', 512, 190); c.fillStyle = '#d8362e'; c.font = '800 66px "Inter", Arial'; c.fillText('★ BUNS HALF PRICE ★', 512, 310);
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; const ban = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 2.2), new THREE.MeshStandardMaterial({ map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.12, side: THREE.DoubleSide })); ban.geometry.translate(0, -1.1, 0); ban.position.set(sx, 5.7, sz + 1.9); S.add(ban);
    return (t, dur) => { E.update(t); E.dark(1); const td = dur * 0.3, u = hn([[td, 0.02], [td + 0.4, 1]], t); ban.scale.y = u; B.setFace(t < td + 0.3 ? 'cheerful' : 'smug'); B.pose(ps(idle(t), anticipate(t, td), hit([[0, { rUp: 120, rFwd: 10 }], [td, { rUp: 60, rFwd: 10 }], [td + 0.45, { rUp: 96, lUp: 96, rFwd: 10, lFwd: 10, nod: -6, turn: 20 }]], t)));
      K.pose(ps(idle(t, 1, 3), { nod: -18, rFwd: 70 + Math.abs(Math.sin(t * 12)) * 16, lFwd: 70 + Math.abs(Math.sin(t * 12)) * 16, rUp: -24, lUp: -24, bob: Math.abs(Math.sin(t * 6)) * 0.1 }));
      camPath(cam, sm(t, 0, dur), [sx + 2.4, 4.6, sz + 18], [sx + 1.8, 4.5, sz + 16], [sx + 0.8, 4.0, sz + 1.5], [sx + 0.8, 4.2, sz + 1.5], 26); }; },
  // 57 "We just call it her night off."
  //   Blocking: high side view of the parked moon: Otis lounging in the saddle, boots up on the bars, hands behind his head (chill); just past the moon the dimmed sun gazes up, smiling with her eyes closed; stars all round. Camera: slow pull back and up.
  (S, cam) => { const E = deck(S, 'day'); const O = seat(otis(S, 'chill', [0, 0, 0])); const sun = near(S); sun.face('awe');
    return (t, dur) => { E.up(t, 0.2, 0); E.sky.dark(1); E.moon.lamp.intensity = 26; hover(sun, t * 0.5); sun.root.rotation.x = -0.25; sun.glow(0.62); sun.face(t < dur * 0.5 ? 'awe' : 'smile'); sun.arms(-20, -20); sun.update(t, { spin: 0.06, pulse: 0.3 });
      O.pose(ps(idle(t, 0.5), { rLeg: 100, lLeg: 96, rUp: 140, lUp: 140, rFwd: -10, lFwd: -10, lean: -14, nod: -20, turn: 30 }));
      camPath(cam, sm(t, 0, dur), [3.2, 5.6, 14.5], [2.6, 7.8, 19], [3.6, 3.0, 0.6], [3.6, 2.8, 0.6], 24); }; },
  // 58 "These days, I drive my own moon. Wide awake."
  //   Blocking: night again, clouds streaming: (a) Otis pedals steadily, sitting tall (determined); (b) close: he drains a red thermos, lowers it, and his eyes are the size of saucers (bugeyes), still pedalling.
  (S, cam) => { const E = deck(S, 'night'); const O = seat(otis(S, 'determined', [0, 0, 0])); const th = new THREE.Group(); S.add(th); const b1 = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.9, 12), std({ color: 0xd8362e, metalness: 0.4, roughness: 0.35 })); th.add(b1); const b2 = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 0.2, 12), std({ color: 0xe8e8e8, metalness: 0.6 })); b2.position.y = 0.55; th.add(b2);
    return (t, dur) => { E.up(t, 9, 1.1); const [k, lt] = seg(t, dur, [0.46]); const tc = dur * 0.46, tl = tc + (dur - tc) * 0.5; O.setFace(k === 0 ? 'determined' : t < tl ? 'chill' : 'bugeyes');
      O.pose(ps(idle(t), PEDAL(t, 1.1), k === 0 ? { lean: -6, nod: -4 } : hit([[tc, { rFwd: 60, rUp: 0, nod: -24 }], [tl - 0.1, { rFwd: 60, rUp: 0, nod: -24 }], [tl + 0.15, { rFwd: 22, rUp: 14, nod: 0 }]], t)));
      const h = pinky(O, 'R'); th.visible = k === 1; th.position.set(h.x, h.y + 0.45, h.z + 0.1); th.rotation.x = t < tl ? -1.9 : -0.2;
      if (k === 0) camPath(cam, lt, [3.6, 5.0, 11], [3.0, 5.2, 9.6], [0, 4.8, -0.5], [0, 4.9, -0.5], 28); else faceCam(cam, lt, HEAD, 0, { dist: 6.6, lens: 38, side: -1.0, up: 0.15 }); }; },
  // 59 "The roosters dropped the complaint."
  //   Blocking: at the COMPLAINTS box the white rooster flutters up, yanks its letter back OUT of the slot, lands, and struts off with it, head high; the other two crow. Camera: same low 3/4 as before.
  (S, cam) => { const E = skyDepot(S, { time: 'dawn', letters: 0 }); const bx = DEPOT28.box; const rs = [0, 1, 2].map(i => rooster28(S, { col: [0xf4f0e6, 0xc8703a, 0x3a3a44][i] })); const let1 = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.44, 0.03), std({ color: 0xfbf8f0 })); S.add(let1);
    return (t, dur) => { E.update(t); const u = clamp01((t - 0.1) / 0.6), jy = Math.sin(u * Math.PI) * 1.75, off = sm(t, 0.72, dur + 0.2); rs[0].position.set(bx[0] + off * 4.5, jy, bx[2] + 1.9 + off * 2.4); rs[0].rotation.y = Math.PI - off * 2.4; rs[0].userData.update(t, u > 0.3 && u < 0.7 ? 1 : 0); rs[0].rotation.z = Math.sin(t * 30) * 0.12 * (u > 0 && u < 1 ? 1 : 0);
      const got = u > 0.5; if (!got) { let1.position.set(bx[0], 3.56, bx[2] + 0.62); let1.rotation.set(Math.PI / 2, 0, 0); } else { const d = rs[0].rotation.y; let1.position.set(rs[0].position.x + Math.sin(d) * 0.75, rs[0].position.y + 2.5, rs[0].position.z + Math.cos(d) * 0.75); let1.rotation.set(0.3, d, 0); }
      rs.slice(1).forEach((r, i) => { r.position.set(bx[0] - 2.6 - i * 1.9, 0, bx[2] + 3.4 + i * 0.6); r.rotation.y = 1.2; r.userData.update(t + i, sm(t, 0.5 + i * 0.25, 0.8 + i * 0.25)); });
      camPath(cam, sm(t, 0, dur), [15.2, 2.6, 2.8], [14.4, 2.8, 2.2], [bx[0], 2.6, bx[2] + 1.4], [bx[0] + 0.6, 2.8, bx[2] + 1.6], 28); }; },
  // 60 "Ms. Vesper gave me a medal. For the catch."
  //   Blocking: depot at dawn, under the plaque: Ms. Vesper pins a gold medal on Otis's jacket (cheerful), steps back and mimes a two-handed catch over her head; Otis stands very straight (proud → beam).
  (S, cam) => { const E = skyDepot(S, {}); const V = vesper(S, 'cheerful', [2.5, 0, -1.2], -62); const O = otis(S, 'proud', [-2.3, 0, -1.2], 56); const md = medal28(S); allow(S, ['vesper', 'otis']); const tp = 0.6;
    return (t, dur) => { E.update(t); const u = sm(t, 0.1, tp); const h = pinky(V, 'L'); const chest = [-2.3 + 0.83 * 0.58 + 0.25, 3.25, -1.2 + 0.56 * 0.58 + 0.3]; if (t < tp) md.position.set(h.x + 0.1, h.y, h.z + 0.1); else md.position.set(...chest); md.rotation.y = 56 * D;
      V.setFace(t < tp + 0.4 ? 'cheerful' : 'gleeful'); V.pose(ps(idle(t), hit([[0, { lFwd: 40 }], [tp, { lFwd: 88, lUp: -4, lean: 8 }], [tp + 0.3, { lFwd: 30, lean: 0 }], [tp + 0.65, { rUp: 140, lUp: 140, rFwd: 20, lFwd: 20, nod: -14, bob: 0.1 }], [tp + 1.0, { rUp: 60, lUp: 60, rFwd: 70, lFwd: 70, nod: 4 }]], t)));
      O.setFace(t < tp + 0.2 ? 'proud' : 'beam'); O.pose(ps(idle(t, 1, 3), { rUp: -6, lUp: -6, nod: -6 }, hit([[tp, {}], [tp + 0.2, { bob: 0.06, nod: -12 }]], t)));
      camPath(cam, sm(t, 0, dur), [0.4, 4.9, 15.6], [0.2, 4.8, 14.2], [0, 4.2, -1.2], [0, 4.3, -1.2], 28); }; },
  // 61 "And every morning, there's a sandwich on my seat."
  //   Blocking: dawn at the dock. (a) close on the saddle: a plate, a golden sandwich, steam rising into the low sun; Otis's gloved hand comes into frame; (b) his face, lit warm from the side, looking down at it (softsmile), then off toward the sunrise.
  (S, cam) => { const E = docked(S, { lunch: false }); const O = otis(S, 'softsmile', [2.2, 0, DZ - 0.2], -72); const sw = sandwich28(S, true); const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.5, 0.08, 20), std({ color: 0xf4f4f0, roughness: 0.4 })); pl.position.set(0, 2.24, DZ - 0.6); S.add(pl); sw.position.set(0, 2.3, DZ - 0.6); sw.rotation.y = 0.4; const st = steamPuffs(S, 5, 0xffe8c8); const gl = new THREE.PointLight(0xffb060, 40, 22, 1.4); gl.position.set(8, 5, DZ + 3); S.add(gl);
    return (t, dur) => { E.up(t); const [k, lt] = seg(t, dur, [0.5]); const tc = dur * 0.5; st(t, [0, 2.8, DZ - 0.6], 1, { up: 1.8, size: 0.8 }); O.setFace(t < tc + 0.7 ? 'softsmile' : 'happy');
      O.pose(ps(idle(t), hit([[0.3, {}], [tc * 0.9, { rFwd: 46, lean: 10, nod: 24 }]], t), track([[tc + 0.6, {}], [tc + 1.0, { turn: 34, nod: -22 }]], t)));
      if (k === 0) camPath(cam, lt, [2.4, 3.6, DZ + 4.6], [2.0, 3.4, DZ + 3.8], [0.3, 2.5, DZ - 0.6], [0.3, 2.6, DZ - 0.6], 38); else faceCam(cam, lt, [2.2, 4.64, DZ - 0.2], -72, { dist: 6.6, lens: 36, side: 2.6, look: -0.2 }); }; },
  // 62 "Toasted. Both sides."
  //   Blocking: Otis holds the sandwich up, flips it once to show the other side — also golden — and takes a huge bite (happy → beam). Camera: medium front, sunrise rim light.
  (S, cam) => { const E = docked(S, { lunch: false }); const O = otis(S, 'happy', [1.6, 0, DZ + 2.6], 14); const sw = sandwich28(S, true); const gl = new THREE.PointLight(0xffb060, 40, 22, 1.4); gl.position.set(8, 5, DZ + 5); S.add(gl);
    return (t, dur) => { E.up(t + 3); const tb = dur * 0.66; O.setFace(t < tb ? 'happy' : 'beam'); O.pose(ps(idle(t), hit([[0, { rFwd: 84, rUp: -4, nod: 12 }], [tb - 0.15, { rFwd: 84, rUp: -4, nod: 12 }], [tb + 0.1, { rFwd: 122, rUp: -16, nod: 6 }]], t)));
      const h = pinky(O, 'R'); sw.position.set(h.x, h.y + 0.25, h.z + 0.25); sw.rotation.set(hn([[0.15, 0], [0.55, Math.PI]], t), 0.3, 0.2);
      camPath(cam, sm(t, 0, dur), [2.2, 4.8, DZ + 10.4], [1.9, 4.7, DZ + 9.4], [1.1, 4.1, DZ + 2.6], [1.1, 4.15, DZ + 2.6], 30); }; },
  // 63 "Best coworker I've ever had."
  //   Blocking: wide, dawn over the cloud sea: Otis at the rail lifts the sandwich in a toast toward the horizon, where the sun — just up, wide awake — waves one little arm back at him (happy). Camera: over his shoulder, slow push toward her.
  (S, cam) => { const E = deck(S, 'dawn', { lunch: false, flag: false }); const O = otis(S, 'happy', [2.2, 0, -2.2], 200); const sw = sandwich28(S, true); const sun = sunBeing(S, {}); sun.root.scale.setScalar(1.7); sun.face('happy');
    return (t, dur) => { E.up(t, 2, 0); sun.root.position.set(-3.5, 6 + sm(t, 0, dur) * 1.5, -60); sun.arms(-20, 60 + Math.sin(t * 9) * 26); sun.face(Math.sin(t * 3) > 0.9 ? 'smile' : 'happy'); sun.update(t);
      O.pose(ps(idle(t), hit([[0.05, { rFwd: 60 }], [0.4, { rFwd: 60, rUp: 96, nod: -10 }]], t), { turn: -20 })); const h = pinky(O, 'R'); sw.position.set(h.x, h.y + 0.25, h.z);
      camPath(cam, sm(t, 0, dur), [7.5, 6.2, 8.5], [6.6, 6.0, 7.2], [-1.5, 5.2, -20], [-2.0, 5.4, -20], 28); }; },
];
