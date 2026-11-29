import * as THREE from 'three';
import { POSES, addPose, idle, walk, D, camPath, seg, hit, talk, lookAt, anticipate, pinky, SIT, HUG, box, std, T,
  gramophone, musicNotes, fogTouch, fogBank, fogRing, iceTruck, liftHall, roofGarden } from '../../engine/kit.js';
import { you, nell, pip, biscuit, ramp, sm, V, headOf, faceCam, fill, allow, hn, RUN, shake, far, ps, eyes, carryWalk, lateFog, carrier, HOLD, frozenP, dog } from './common.js';

// ---------- shared builders ----------
// the top-floor hall, full of fog: you face -z (toward the ROOF GARDEN door at z -16), the lift is behind you at z 12
function hall(S, cam, { at = [0.2, 0, 9.4] } = {}) { const env = lateFog(S, liftHall(S), cam); env.lift.open(1); env.lift.floor('6'); const A = you(S, 'blank', at, 180); const B = biscuit(S); const C = carrier(S, A); fill(S, [2.4, 4.4, at[2] - 5.5], 8, 0xdfe8ff, 16); return { env, A, B, C }; }
// the roof garden: Pip humming on the bench (her song = the clear air), Nell grey at the glass, the dead record player by the door
const PIP_SEAT = [1.2, 1.7 - 1.5 * 0.62, -4.2], SONG = { cx: 1.2, cz: -3.8, r: 6.5 }, NELL0 = [9.2, 0, -10.6];
function garden(S, cam, { youAt = [6.6, 0, -9.6], youRy = 90, nellAt = NELL0, nellRy = 180, nellFog = 1, pipAt = null, pipRy = 0, dogOn = true, rec = true } = {}) {
  const env = lateFog(S, roofGarden(S), cam); far(cam, 1500);
  const N = nell(S, 'blank', nellAt, nellRy); fogTouch(N, nellFog);
  const P = pip(S, 'happy', pipAt || PIP_SEAT, pipRy); const A = you(S, 'frown', youAt, youRy); const B = dogOn ? biscuit(S) : null; if (B) B.root.position.set(0, -50, 0);
  const pn = musicNotes(S, 10), an = musicNotes(S, 8); let g = null; if (rec) { g = gramophone(S); g.scale.setScalar(0.65); g.crank.visible = false; g.position.set(-8.4, 0, 2.0); g.rotation.y = 0.5; }
  allow(S, ['pip', 'bench*'], ['biscuit', 'you'], ['biscuit', 'pip'], ['you', 'nell']);
  const hum = (t, k = 1) => { const h = headOf(P); pn.update(t, { x: h.x, y: h.y + 0.5, z: h.z }, k, { up: 3.4, spread: 2.0, size: 0.42 }); };
  const humA = (t, k = 1) => { const h = headOf(A); an.update(t + 0.4, { x: h.x, y: h.y + 0.7, z: h.z }, k, { up: 3.0, spread: 1.6, size: 0.4, speed: 0.3 }); };
  const pipSit = (t, face = 'happy', look = null) => { P.pose(ps(SIT, idle(t, 0.6, 3), talk(t, 0.55), { rLeg: Math.sin(t * 3.4) * 16, lLeg: -Math.sin(t * 3.4) * 16, rFwd: 18, lFwd: 18, tilt: Math.sin(t * 1.7) * 6 }, look ? eyes(P, look, 0.7) : {})); P.setFace(face); };
  humA(0, 0); return { env, N, P, A, B, g, hum, humA, pipSit };
}
const PAIR = { you: [6.6, 0, -9.6], nell: [9.2, 0, -9.6] };
const singPose = (t, k = 1) => ps(talk(t, 0.7 * k), { bob: Math.sin(t * 4.2) * 0.03 * k, tilt: Math.sin(t * 2.1) * 5 * k });

export const SHOTS_B = [
  // 33 "You step out. Why did you step out?"  — from down the hall: you walk out of the lit lift into the white, three steps, and the walk just… runs down. Your face empties. Biscuit trots on, then looks back.
  (S, cam) => { const { env, A, B, C } = hall(S, cam, { at: [0.2, 0, 14] });
    return (t, dur) => { const st = dur * 0.55, z = 14.2 - sm(t, 0, st + 0.3) * 4.8; A.root.position.set(0.2, 0, z); const w = 1 - sm(t, st - 0.5, st + 0.2);
      A.pose(ps(carryWalk(t, 2.2 * w, 15 * w), HOLD, hit([[st, { nod: 0, turn: 0 }], [st + 0.6, { nod: 6, turn: -18 }], [dur, { nod: 2, turn: 22, tilt: 5 }]], t))); const k = sm(t, 0.3, st + 0.4); fogTouch(A, k * 0.75); A.setFace(t < st * 0.6 ? 'stern' : t < st + 0.3 ? 'frown' : 'blank'); C.carry(t, 0, 0, k * 0.35);
      dog(B, t, [-1.6, 0, z - 1.4 - sm(t, st, dur) * 1.2], 180 - sm(t, st + 0.2, dur) * 150, t < st + 0.5 ? 'run' : 'sit', t > st + 0.2 ? [0.2, 4.6, z] : null, 1, t * 0.5);
      env.update(t, { k: 0.8, cr: 5.5 }); camPath(cam, sm(t, 0, dur), [1.5, 4.2, 3.2], [1.1, 4.4, 4.4], [0.2, 4.2, z], [0.2, 4.3, z], 26, 29); };
  },
  // 34 "You came up here for someone."  — close, the fog drifting between you and the lens: grey skin, blank eyes; your head turns slowly one way, then the other, looking for a thought that isn't there
  (S, cam) => { const { env, A, B, C } = hall(S, cam);
    return (t, dur) => { fogTouch(A, 0.8); A.pose(ps(idle(t, 0.3), HOLD, hit([[0, { turn: 22, tilt: 5, nod: 2 }], [dur * 0.5, { turn: -24, tilt: -3, nod: -2 }], [dur, { turn: -6, nod: 8 }]], t))); A.setFace(t > dur * 0.6 ? 'confused' : 'blank'); C.carry(t, 0, 0, 0.4);
      dog(B, t, [-2.2, 0, 7.2], 20, 'sit', [0.2, 4.6, 9.4]); env.update(t, { k: 0.7, cr: 5 }); const h = headOf(A); faceCam(cam, sm(t, 0, dur), [h.x, h.y, h.z], 180, { dist: 6.6, lens: 34, side: 0.7, push: 0.8 }); };
  },
  // 35 "Someone with a... a name."  — from behind Biscuit, low: he barks up at you, and barks again; above him you stare at your own hands on a silent record player, then lift your eyes to nothing
  (S, cam) => { const { env, A, B, C } = hall(S, cam);
    return (t, dur) => { fogTouch(A, 0.85); A.pose(ps(idle(t, 0.3), HOLD, hit([[0, { nod: 24 }], [dur * 0.55, { nod: 26, tilt: 4 }], [dur * 0.85, { nod: -6, tilt: -4 }]], t))); A.setFace(t > dur * 0.5 ? 'confused' : 'blank'); C.carry(t, 0, 0, 0.45);
      const hop = Math.max(0, Math.sin(t * 7)) * 0.2; dog(B, t, [-0.5, hop, 6.9], 12, 'bark', [0.2, 4.6, 9.4]); env.update(t, { k: 0.6, cr: 4.5 });
      camPath(cam, sm(t, 0, dur), [-1.8, 1.5, 3.4], [-1.5, 1.8, 3.9], [0, 3.1, 9.4], [0, 3.5, 9.4], 26, 29); };
  },
  // 36 "Biscuit bites your sleeve and pulls. Hard!"  — he jumps, clamps on your cuff and hauls: your arm snaps straight, you pitch forward off balance, one stumbling step, then another
  (S, cam) => { const { env, A, B, C } = hall(S, cam); C.g.visible = false; C.notes.visible = false;
    return (t, dur) => { const j = 0.35, pull = sm(t, j, dur); A.root.position.set(0.2, 0, 9.4 - pull * 2.2); fogTouch(A, 0.85);
      A.pose(ps(idle(t, 0.3), anticipate(t, j + 0.1, 1.2), hit([[0, { rFwd: 30, lFwd: 20, nod: 10 }], [j, { rFwd: 30, lFwd: 20, nod: 10 }], [j + 0.25, { rFwd: 74, rUp: 10, lFwd: -20, lean: 24, nod: -6, rLeg: 28, lLeg: -20 }], [j + 0.6, { rFwd: 70, rUp: 8, lFwd: -10, lean: 16, nod: 4, rLeg: -18, lLeg: 26 }], [dur, { rFwd: 72, rUp: 8, lFwd: 0, lean: 18, nod: 2, rLeg: 22, lLeg: -16 }]], t))); A.setFace(t < j + 0.1 ? 'blank' : 'stunned');
      const p = pinky(A, 'R'); const up = t < j ? Math.sin(t / j * Math.PI * 0.5) * 1.2 : Math.max(0, 1.2 - (t - j) * 2.4); const ry = Math.atan2(-0.55, 0.83) / D;
      dog(B, t, [p.x + 0.9, Math.max(0, Math.min(up, p.y - 1.9)), p.z - 1.36], ry, t > j ? 'run' : 'sit', null, 1, -t * 0.7); B.head.rotation.x = -0.25; env.update(t, { k: 0.6, cr: 5 });
      camPath(cam, sm(t, 0, dur), [2.0, 2.2, -0.6], [1.7, 2.5, 0.1], [0.8, 2.6, 7.6], [0.9, 2.7, 6.4], 24, 26); shake(cam, t, j + 0.15, 0.5); };
  },
  // 37 "Dogs don't forget."  — tight on Biscuit: sleeve in his teeth, legs digging backward one stubborn step at a time, eyes rolled up at you
  (S, cam) => { const { env, A, B, C } = hall(S, cam); C.g.visible = false; C.notes.visible = false;
    return (t, dur) => { const z = 7.0 - ramp(t, 0, dur) * 1.6; A.root.position.set(0.2, 0, z); fogTouch(A, 0.85); const w = walk(t, 0.55, 20);
      A.pose(ps({ rLeg: w.rLeg, lLeg: w.lLeg, bob: w.bob * 0.5 }, { rFwd: 72, rUp: 8, lFwd: 0, lean: 18, nod: 6 })); A.setFace('confused'); const p = pinky(A, 'R'); const ry = Math.atan2(-0.55, 0.83) / D;
      dog(B, t, [p.x + 0.9, 0, p.z - 1.36], ry, 'run', null, 1, -t * 0.6); B.head.rotation.x = -0.3 + Math.sin(t * 14) * 0.06; B.head.rotation.z = Math.sin(t * 9) * 0.12; env.update(t, { k: 0.5, cr: 4.5 });
      camPath(cam, sm(t, 0, dur), [p.x + 2.6, 3.9, p.z - 6.6], [p.x + 2.2, 3.7, p.z - 6.0], [p.x + 0.7, 1.5, p.z - 1.0], [p.x + 0.7, 1.6, p.z - 1.0], 30, 34); };
  },
  // 38 "He drags you to a door marked ROOF GARDEN."  — from behind you both: the hall narrows down to one green door, its sign glowing through the white, a warm round window; you stumble after the dog toward it
  (S, cam) => { const { env, A, B, C } = hall(S, cam); C.g.visible = false; C.notes.visible = false;
    return (t, dur) => { const z = -4.5 - ramp(t, 0, dur) * 4.2; A.root.position.set(-0.6, 0, z); fogTouch(A, 0.85); const w = walk(t, 0.75, 26);
      A.pose(ps({ rLeg: w.rLeg, lLeg: w.lLeg, bob: w.bob }, { rFwd: 68, rUp: 6, lFwd: 0, lean: 16, nod: -4 })); const p = pinky(A, 'R'); dog(B, t, [p.x + 0.5, 0, p.z - 1.5], 160, 'run', null, 1, -t * 0.6); B.head.rotation.x = -0.3;
      env.doorGlow(1); env.update(t, { k: 0.55, cr: 5.5 }); camPath(cam, sm(t, 0, dur), [1.9, 5.3, 3.4], [1.3, 4.9, 1.2], [0, 5.6, -16], [0, 5.9, -16], 26, 30); };
  },
  // 39 "And behind it, somebody is humming."  — (a) the door: gold notes slip out under it and through the keyhole, one at a time; (b) your grey face, an arm's length from the wood: the notes drift across it, and something behind the eyes moves
  (S, cam) => { const { env, A, B, C } = hall(S, cam, { at: [-2.4, 0, -11.4] }); C.g.visible = false; C.notes.visible = false; const n1 = musicNotes(S, 8), n2 = musicNotes(S, 6);
    return (t, dur) => { const [k, u] = seg(t, dur, [0.45]); env.doorGlow(1 + Math.sin(t * 5) * 0.08); fogTouch(A, 0.85 - sm(t, dur * 0.5, dur) * 0.25);
      n1.update(t, { x: 0, y: 0.3, z: -15.4 }, 1, { up: 5, spread: 2.2, size: 0.45, speed: 0.4 }); n2.update(t + 0.3, { x: 1.4, y: 3.6, z: -15.7 }, 1, { up: 3, spread: 1.4, size: 0.36, speed: 0.4 });
      A.pose(ps(idle(t, 0.4), hit([[0, { rFwd: 40, lFwd: 0, lean: 8, nod: 4 }], [dur * 0.6, { rFwd: 20, lFwd: 0, lean: 2, nod: -4, tilt: 6 }], [dur * 0.9, { rFwd: 62, lFwd: 0, lean: 6, nod: -2 }]], t))); A.setFace(t > dur * 0.7 ? 'ooh' : 'blank');
      dog(B, t, [2.8, 0, -13.4], 170, 'bark', [0, 3, -16]); env.update(t, { k: 0.5, cr: 5 });
      if (k === 0) { camPath(cam, u, [1.4, 3.2, -8.4], [1.0, 3.6, -9.8], [0.2, 4.6, -16], [0.2, 5.0, -16], 27, 30); return; }
      const h = headOf(A); camPath(cam, u, [h.x + 1.3, h.y + 0.1, h.z - 4.0], [h.x + 1.0, h.y + 0.1, h.z - 3.5], [h.x, h.y - 0.2, h.z], [h.x, h.y - 0.15, h.z], 26, 29); };
  },
  // 40 "You push it open, and the air clears."  — from the garden: the green door swings wide and you fall through it out of a wall of white — and the white stops at the threshold; string lights, flowers, open sky. The fog peels back off you.
  (S, cam) => { const { env, N, P, A, B, g, hum, pipSit } = garden(S, cam, { youAt: [-16.4, 0, 0.2], youRy: 90 }); g.visible = false; const C = carrier(S, A); allow(S, ['you', 'hut wall'], ['you', 'garden door'], ['biscuit', 'hut wall'], ['biscuit', 'garden door'], ['gramophone', 'hut wall'], ['gramophone', 'garden door']);
    return (t, dur) => { const o = hn([[0.1, 0], [0.6, 1]], t); env.door.open(o); const x = -16.6 + sm(t, 0.2, dur + 0.3) * 7.4; A.root.position.set(x, 0, 0.3);
      A.pose(ps(carryWalk(t, 2.6, 18), hit([[0, { rFwd: 80, lFwd: 20, lean: 14 }], [0.6, { rFwd: 60, lFwd: 20, lean: 8 }], [dur * 0.7, { ...HOLD, lean: 2, nod: -8 }], [dur, { ...HOLD, nod: -14, turn: 20 }]], t))); const cl = sm(t, dur * 0.35, dur); fogTouch(A, 0.85 * (1 - cl * 0.7)); A.setFace(cl > 0.6 ? 'ooh' : cl > 0.2 ? 'confused' : 'blank'); C.carry(t, 0, 0, 0.4);
      dog(B, t, [x + 2.6 + sm(t, 0.3, dur) * 2, 0, 1.6], 80, 'run', null, 1, t * 0.6); pipSit(t); hum(t, 1); frozenP(N, t, {}, 1);
      env.update(t, { ...SONG, cx: -2 - cl * 2, cz: -2, r: 7 + cl * 9, cr: 8.5 }); camPath(cam, sm(t, 0, dur), [-2.5, 3.4, 7.6], [-3.6, 3.9, 6.4], [-12, 3.8, 0.2], [x + 0.5, 4.0, 0.2], 22, 24); };
  },
  // 41 "So does your head."  — close: the grey drains out of your face like water out of a bath; one long blink, and you are back in there
  (S, cam) => { const { env, N, P, A, B, hum, pipSit } = garden(S, cam, { youAt: [-8.8, 0, 0.3], youRy: 72 });
    return (t, dur) => { const c = sm(t, 0, dur * 0.7); fogTouch(A, 0.6 * (1 - c)); const bl = dur * 0.5;
      A.pose(ps(idle(t, 0.7), hit([[0, { nod: -10, tilt: 5 }], [bl, { nod: -4, tilt: 2 }], [bl + 0.3, { nod: 6, bob: -0.04 }], [dur, { nod: -6, bob: 0.03, turn: 14 }]], t), { rFwd: 16, lFwd: 16 })); A.setFace(t < bl - 0.1 ? 'blank' : t < bl + 0.25 ? 'sleeping' : 'ooh');
      dog(B, t, [-6.6, 0, 2.2], -100, 'sit', [-8.8, 4.6, 0.3]); pipSit(t); hum(t, 1); frozenP(N, t, {}, 1); env.update(t, { ...SONG, cx: -3, cz: -2, r: 13, cr: 6 });
      const h = headOf(A); faceCam(cam, sm(t, 0, dur), [h.x, h.y, h.z], 72, { dist: 6.4, lens: 36, side: 0.5, push: 0.9 }); };
  },
  // 42 "A little girl in a yellow raincoat, humming Abe's jingle."  — under the string lights: Pip on the bench, legs swinging, humming with her eyes on the sky, gold notes floating up through the pergola; she notices you and stops swinging
  (S, cam) => { const { env, N, P, A, B, hum, pipSit } = garden(S, cam, { youAt: [-8.8, 0, 0.3], youRy: 72 });
    return (t, dur) => { const see = t > dur * 0.7; pipSit(see ? dur * 0.7 + (t - dur * 0.7) * 0.2 : t, see ? 'ooh' : 'happy', see ? [-8.8, 4.6, 0.3] : [3, 9, 6]); hum(t, 1);
      A.pose(ps(idle(t, 0.6), { rFwd: 16, lFwd: 16 })); A.setFace('ooh'); dog(B, t, [-6.6, 0, 2.2], -100, 'sit'); frozenP(N, t, {}, 1); env.update(t, { ...SONG, r: 9, cr: 6 });
      const h = headOf(P); camPath(cam, sm(t, 0, dur), [h.x - 2.6, h.y + 0.6, h.z + 8.4], [h.x - 1.8, h.y + 0.4, h.z + 6.8], [h.x, h.y + 0.5, h.z], [h.x, h.y + 0.3, h.z], 28, 31); };
  },
  // 43 "Nell. Her name is Nell."  — on you: the name arrives. Your lips shape it; your eyes leave the child and go hunting along the rail
  (S, cam) => { const { env, N, P, A, B, hum, pipSit } = garden(S, cam, { youAt: [-7.8, 0, -0.4], youRy: 80 });
    return (t, dur) => { A.pose(ps(idle(t, 0.7), talk(t, t < dur * 0.6 ? 0.6 : 0), { rFwd: 16, lFwd: 16 }, hit([[0, { turn: 10, nod: 2 }], [dur * 0.4, { turn: 6, nod: -2, bob: 0.03 }], [dur * 0.8, { turn: -26, nod: -4, lean: 6 }]], t))); A.setFace(t < dur * 0.35 ? 'ooh' : 'tearful');
      dog(B, t, [-5.6, 0, 1.8], 100, 'sit'); pipSit(t, 'ooh', [-7.8, 4.6, -0.4]); hum(t, 0.4); frozenP(N, t, {}, 1); env.update(t, { ...SONG, r: 9, cr: 6 });
      const h = headOf(A); faceCam(cam, sm(t, 0, dur), [h.x, h.y, h.z], 80, { dist: 6.2, lens: 38, side: -0.9, push: 0.9 }); };
  },
  // 44 "She's standing by the glass, grey."  — a slow arc through the last of the fog to a figure at the rail in a hi-vis vest: Nell, back to the garden, hands at her sides, the colour gone out of her; beyond her only white
  (S, cam) => { const { env, N, P, A, B, hum, pipSit } = garden(S, cam, { youAt: [1.8, 0, -8.6], youRy: 100, dogOn: false });
    return (t, dur) => { frozenP(N, t, { rFwd: 4, lFwd: 4 }, 1); A.pose(ps(idle(t, 0.6), { rFwd: 16, lFwd: 16, turn: 0 })); A.setFace('tearful'); A.root.visible = false; pipSit(t, 'frown', [9.2, 4.6, -10.6]); hum(t, 0.6);
      env.update(t, { ...SONG, cr: 5.5 }); const h = headOf(N); camPath(cam, sm(t, 0, dur), [h.x - 1.5, h.y + 0.5, h.z + 7.5], [h.x - 5.2, h.y + 0.2, h.z + 1.6], [h.x, h.y - 0.5, h.z], [h.x, h.y - 0.3, h.z], 30, 34);
      const side = sm(t, dur * 0.3, dur); N.root.rotation.y = (180 + side * 35) * D; };
  },
  // 45 "You grab her hands. 'Nell. It's me.'"  — two-shot at the rail: you turn her round by the hands and hold on, talking fast, searching her face; she lets herself be turned like a coat on a hanger. Biscuit sits looking up at her, tail going.
  (S, cam) => { const { env, N, P, A, B, hum, pipSit } = garden(S, cam, { youAt: PAIR.you, youRy: 50, nellAt: NELL0, nellRy: 180 }); allow(S, ['you', 'nell'], ['you', 'rail']);
    return (t, dur) => { const tr = sm(t, 0.1, 0.9); N.root.rotation.y = (180 + tr * 130) * D; N.root.position.set(9.2 + tr * 0.2, 0, -10.6 + tr * 1.0); frozenP(N, t, { rFwd: tr * 50, lFwd: tr * 50, rUp: -8 * tr, lUp: -8 * tr }, 1);
      A.pose(ps(idle(t, 0.7), talk(t, t > 0.8 ? 1.1 : 0), hit([[0, { rFwd: 40, lFwd: 40, lean: 4 }], [0.5, { rFwd: 62, lFwd: 62, rUp: -8, lUp: -8, lean: 10 }], [dur * 0.6, { rFwd: 60, lFwd: 60, rUp: -8, lUp: -8, lean: 12, nod: -4 }], [dur * 0.8, { rFwd: 64, lFwd: 64, rUp: -8, lUp: -8, lean: 14, nod: 2, bob: 0.03 }]], t), t > dur * 0.6 ? { rFwd: Math.sin(t * 15) * 3, lFwd: Math.sin(t * 15) * 3 } : {})); A.setFace(t > dur * 0.6 ? 'tearful' : 'eager');
      dog(B, t, [6.4, 0, -6.2], 150, 'sit', [9.2, 4.6, -9.6]); pipSit(t, 'frown', [9.2, 4.6, -9.6]); hum(t, 0.5); env.update(t, { ...SONG, cr: 6.5 });
      camPath(cam, sm(t, 0, dur), [8.0, 4.9, -0.6], [8.0, 4.7, -2.2], [8.0, 4.1, -9.4], [8.0, 4.2, -9.4], 24, 26); };
  },
  // 46 "She looks at you. 'Do I know you?'"  — over your shoulder, on Nell: her eyes travel across your face like a stranger's on a bus; a tiny polite tilt of the head. Slow push. (The hook reuses this shot.)
  (S, cam) => { const { env, N, P, A, B, hum, pipSit } = garden(S, cam, { youAt: PAIR.you, youRy: 50, nellAt: [9.4, 0, -9.6], nellRy: 310 }); allow(S, ['you', 'nell']);
    return (t, dur) => { const sp = dur * 0.45; N.pose(ps({ rFwd: 50, lFwd: 50, rUp: -8, lUp: -8, tilt: sm(t, sp, sp + 0.6) * 9 + Math.sin(t * 0.7) * 1.5, turn: Math.sin(t * 0.4) * 3, nod: -2 }, t > sp ? talk(t, 0.55) : {})); N.setFace(t > sp + 0.2 ? 'confused' : 'blank');
      A.pose(ps(idle(t, 0.5), { rFwd: 62, lFwd: 62, rUp: -8, lUp: -8, lean: 12 }, hit([[sp + 0.6, { lean: 0, nod: 0 }], [sp + 1.2, { lean: -8, nod: 8, bob: -0.05 }]], t))); A.setFace('tearful');
      dog(B, t, [6.4, 0, -6.2], 150, 'sit', [9.2, 4.6, -9.6]); pipSit(t, 'frown', [9.2, 4.6, -9.6]); hum(t, 0.5); env.update(t, { ...SONG, cr: 6 }); const h = headOf(N);
      faceCam(cam, sm(t, 0, dur), [h.x, h.y - 0.05, h.z], 310, { dist: 6.6, lens: 36, side: -0.6, push: 1.0 }); };
  },
  // 47 "Pip tugs your jacket."  — low: a small yellow sleeve reaches up and yanks the hem of your jacket, twice; you rock with it and look back and down over your shoulder
  (S, cam) => { const { env, N, P, A, B, hum, pipSit } = garden(S, cam, { youAt: PAIR.you, youRy: 60, nellAt: [9.4, 0, -9.6], nellRy: 310, pipAt: [5.3, 0, -7.7], pipRy: 146 }); allow(S, ['you', 'nell'], ['pip', 'you']);
    return (t, dur) => { const tug = Math.max(0, Math.sin(t * 9)) * (t < dur * 0.6 ? 1 : 0); frozenP(N, t, { rFwd: 30, lFwd: 30 }, 1);
      P.pose(ps(idle(t, 0.6, 3), { rFwd: 100 - tug * 16, rUp: -6, lFwd: 10, nod: -24, lean: -tug * 5, bob: 0.04 })); P.setFace('frown'); const hp = headOf(P);
      A.pose(ps(idle(t, 0.5), { rFwd: 30, lFwd: 30, bodyTilt: 0, lean: -tug * 5 }, hit([[0.1, { turn: 0, nod: 6 }], [dur * 0.5, { turn: eyes(A, [hp.x, hp.y, hp.z], 0.8).turn, nod: 24 }]], t))); A.setFace('tearful');
      dog(B, t, [9.6, 0, -6.4], 190, 'sit', [5.3, 2.9, -7.7]); env.update(t, { cx: 5.5, cz: -8.6, r: 4.5, cr: 6 });
      camPath(cam, sm(t, 0, dur), [4.0, 2.5, -4.6], [4.3, 2.8, -5.2], [6.3, 3.9, -9.4], [6.3, 4.0, -9.4], 26, 28); };
  },
  // 48 "'She told me to keep singing.'"  — Pip, close, chin up at you, very serious, a strand of hair stuck to her wet cheek; her free hand twists the hem of her raincoat
  (S, cam) => { const { env, N, P, A, B, hum, pipSit } = garden(S, cam, { youAt: [7.3, 0, -9.6], youRy: -50, nellAt: [10.4, 0, -9.6], nellRy: 310, pipAt: [4.4, 0, -10.2], pipRy: 40 });
    return (t, dur) => { frozenP(N, t, {}, 1); P.pose(ps(idle(t, 0.6, 3), talk(t, 1.0), { nod: -20, rFwd: 34 + Math.sin(t * 6) * 6, rUp: -24, lFwd: 30, lUp: -20, turn: 16 })); P.setFace(t > dur * 0.6 ? 'puppyeyes' : 'frown');
      A.pose(ps(idle(t, 0.5), { rFwd: 10, lFwd: 10, nod: 22 })); dog(B, t, [9.2, 0, -6.4], 190, 'sit', [4.4, 2.9, -10.2]); env.update(t, { cx: 5, cz: -9.6, r: 4.5, cr: 6 });
      const h = headOf(P); faceCam(cam, sm(t, 0, dur), [h.x, h.y + 0.1, h.z], 40, { dist: 5.8, lens: 36, side: 0.3, up: 0.5, push: 0.8, look: -0.1 }); };
  },
  // 49 "'Then she held the door. And she forgot the words.'"  — (a) Pip twists round and points back at the green door; (b) what she saw: Nell with both hands flat on that door, fog boiling under it, singing over her shoulder — and the colour going out of her mid-word
  (S, cam) => { const { env, N, P, A, B, hum, pipSit } = garden(S, cam, { youAt: [7.3, 0, -9.6], youRy: -50, nellAt: [10.4, 0, -9.6], nellRy: 310, pipAt: [4.4, 0, -10.2], pipRy: 40 }); allow(S, ['nell', 'garden door'], ['nell', 'hut wall']);
    return (t, dur) => { const [k, u] = seg(t, dur, [0.4]); const c = dur * 0.4;
      if (k === 0) { frozenP(N, t, {}, 1); P.root.position.set(4.4, 0, -10.2); P.root.rotation.y = 40 * D; P.pose(ps(idle(t, 0.6, 3), talk(t, 1.0), anticipate(t, 0.4), hit([[0, { rUp: 0, lFwd: 20, turn: 16, nod: -16 }], [0.5, { rUp: 92, lFwd: 20, turn: -50, nod: -4, bodyTilt: -6 }], [0.8, { rUp: 84, lFwd: 20, turn: -46, nod: -4, bodyTilt: -4 }]], t))); P.setFace('frown');
        A.pose(ps(idle(t, 0.5), { rFwd: 10, lFwd: 10, nod: 16, turn: sm(t, 0.4, 1) * 20 })); dog(B, t, [9.2, 0, -6.4], 190, 'sit'); env.update(t, { cx: 5, cz: -9.6, r: 4.5, cr: 6 });
        camPath(cam, u, [8.2, 3.3, -5.0], [7.6, 3.3, -5.6], [4.2, 2.8, -10.2], [3.9, 2.9, -10.2], 28, 30); return; }
      A.root.visible = false; if (B) B.root.visible = false; const f = sm(t, c + (dur - c) * 0.35, dur * 0.97); N.root.position.set(-13.3, 0, 0); N.root.rotation.y = 90 * D; fogTouch(N, f);
      N.pose(ps(idle(t, 0.6 * (1 - f)), talk(t, 1 - f), { rFwd: -22, lFwd: -22, rUp: 56 - f * 30, lUp: 56 - f * 30, lean: -5, rLeg: 16, lLeg: -8 }, hit([[c, { turn: -16, nod: -4 }], [c + (dur - c) * 0.5, { turn: -10, nod: 0 }], [dur, { turn: 0, nod: 6 }]], t))); N.setFace(f > 0.7 ? 'blank' : f > 0.3 ? 'confused' : 'whoa');
      P.root.position.set(-7.6, 0, -2.6); P.root.rotation.y = 40 * D; P.pose(ps(idle(t, 0.6, 3), singPose(t), { rFwd: 40, lFwd: 40, rUp: 30, lUp: 30 })); P.setFace('tearful'); hum(t, 1);
      env.update(t, { cx: -7.6, cz: -2.4, r: 3.6 + Math.sin(t * 3) * 0.2, cr: 5.5 }); const h = headOf(N); camPath(cam, u, [-6.2, 4.7, 2.8], [-7.0, 4.6, 2.0], [h.x, h.y - 0.4, h.z], [h.x, h.y - 0.3, h.z], 28, 31); };
  },
  // 50 "You have no record. No truck. No phone."  — (a) the dead record player where you dropped it by the door, fog nosing at it; (b) you: hands open and empty, a slap at the pocket where the phone died — nothing — and your eyes go back to Nell
  (S, cam) => { const { env, N, P, A, B, g, hum, pipSit } = garden(S, cam, { youAt: [7.3, 0, -9.6], youRy: -24, nellAt: [10.4, 0, -9.6], nellRy: 270, pipAt: [3.7, 0, -10.0], pipRy: 60 });
    return (t, dur) => { const [k, u] = seg(t, dur, [0.36]); const c = dur * 0.36; frozenP(N, t, {}, 1); P.pose(ps(idle(t, 0.6, 3), { nod: -18, turn: 20 })); P.setFace('frown');
      A.pose(ps(idle(t, 0.6), hit([[c, { rFwd: 56, lFwd: 56, rUp: 14, lUp: 14, nod: 20 }], [c + 0.7, { rFwd: 50, lFwd: 50, rUp: 20, lUp: 20, nod: 22 }], [c + 1.0, { rFwd: 10, rUp: -20, lFwd: 40, lUp: 14, nod: 16, turn: 10 }], [c + 1.4, { rFwd: 8, rUp: 4, lFwd: 8, lUp: 4, nod: 0, turn: 44 }]], t))); A.setFace(t > c + 1.2 ? 'tearful' : 'frazzled'); dog(B, t, [9.6, 0, -6.4], 190, 'sit', [7.3, 4.6, -9.6]);
      if (k === 0) { env.update(t, { cx: 1.2, cz: -3.8, r: 9, cr: 4.5 }); camPath(cam, u, [-5.6, 1.5, 5.0], [-6.0, 1.9, 4.4], [-8.4, 0.9, 2.0], [-8.4, 1.0, 2.0], 30, 34); return; }
      env.update(t, { cx: 5, cz: -9.6, r: 4.5, cr: 6 }); const h = headOf(A); camPath(cam, u, [h.x - 1.6, h.y + 0.2, h.z + 7.4], [h.x - 1.3, h.y + 0.1, h.z + 6.6], [h.x, h.y - 0.9, h.z], [h.x, h.y - 0.7, h.z], 30, 32); };
  },
  // 51 "So you do the only thing left. You hum."  — close on you facing her: a breath in, shoulders up, eyes squeezed shut — and one wobbly gold note comes out, then another
  (S, cam) => { const { env, N, P, A, B, hum, humA, pipSit } = garden(S, cam, { youAt: PAIR.you, youRy: 50, nellAt: [9.4, 0, -9.6], nellRy: 310, pipAt: [5.1, 0, -5.6], pipRy: 62 });
    return (t, dur) => { const go = dur * 0.5; frozenP(N, t, {}, 1); P.pose(ps(idle(t, 0.6, 3), { nod: -14 })); P.setFace('frown');
      A.pose(ps(idle(t, 0.6), anticipate(t, go, 1.6), t > go ? singPose(t) : {}, hit([[0, { rFwd: 8, lFwd: 8, nod: 10 }], [go - 0.1, { rFwd: 12, lFwd: 12, nod: -8, bob: 0.07, rUp: 12, lUp: 12 }], [go + 0.4, { rFwd: 24, lFwd: 24, nod: -2, bob: 0, rUp: 8, lUp: 8 }]], t))); A.setFace(t < go - 0.3 ? 'tearful' : t < go ? 'stern' : 'wince'); humA(t, sm(t, go, go + 0.5));
      env.update(t, { cx: 6.4, cz: -9.4, r: 3.6 + sm(t, go, dur) * 1.2, cr: 6 }); const h = headOf(A); faceCam(cam, sm(t, 0, dur), [h.x, h.y + 0.1, h.z], 50, { dist: 6.4, lens: 36, side: -0.5, push: 0.9 }); };
  },
  // 52 "Badly. Pip joins in. Biscuit howls."  — wide: you humming flat with your eyes shut, Pip beside you belting it with her arms out, Biscuit's nose straight up at the sky; gold notes pour up from all three and the fog backs off the corner of the roof
  (S, cam) => { const { env, N, P, A, B, hum, humA, pipSit } = garden(S, cam, { youAt: PAIR.you, youRy: 50, nellAt: [9.4, 0, -9.6], nellRy: 310, pipAt: [5.1, 0, -5.6], pipRy: 40 }); const dn = musicNotes(S, 6);
    return (t, dur) => { frozenP(N, t, {}, 1); const pj = sm(t, dur * 0.25, dur * 0.4), bj = sm(t, dur * 0.55, dur * 0.7);
      A.pose(ps(idle(t, 0.6), singPose(t, 1.2), { rFwd: 24, lFwd: 24, rUp: 8, lUp: 8 })); A.setFace('wince'); humA(t, 1);
      P.pose(ps(idle(t, 0.6, 3), anticipate(t, dur * 0.3, 1.5), pj > 0 ? singPose(t + 1, 1.4) : {}, { rFwd: 20, lFwd: 20, rUp: pj * 70, lUp: pj * 70, nod: -10 - pj * 8, bob: pj * Math.abs(Math.sin(t * 6)) * 0.08 })); P.setFace(pj > 0.5 ? 'beam' : 'frown'); hum(t, pj);
      dog(B, t, [11.0, 0, -6.0], 200, 'sit', [9.4, 4.6, -9.6], 1 - bj); B.head.rotation.x += -bj * (0.9 + Math.sin(t * 5) * 0.08); const bh = B.head.getWorldPosition(new THREE.Vector3()); dn.update(t + 0.2, { x: bh.x, y: bh.y + 0.4, z: bh.z }, bj, { up: 3, spread: 1.6, size: 0.36 });
      env.update(t, { cx: 7.2, cz: -9, r: 4.4 + sm(t, 0, dur) * 3.6, cr: 7 }); camPath(cam, sm(t, 0, dur), [7.4, 5.6, 2.4], [7.4, 5.0, 0.6], [7.4, 3.3, -9.0], [7.4, 3.6, -9.0], 24, 26); };
  },
  // 53 "Nell's fingers move first. Then she blinks."  — (a) her hand, hanging: a twitch, then the fingers curl; (b) her face: the teal coming back into the collar, the yellow into the vest, a long slow blink, a frown — as if someone called her from another room
  (S, cam) => { const { env, N, P, A, B, hum, humA, pipSit } = garden(S, cam, { youAt: PAIR.you, youRy: 50, nellAt: [9.4, 0, -9.6], nellRy: 310, pipAt: [5.1, 0, -5.6], pipRy: 40 }); fill(S, [8, 3.2, -6], 7, 0xffe6cc, 10);
    return (t, dur) => { const [k, u] = seg(t, dur, [0.4]); const c = dur * 0.4; const col = sm(t, 0.2, dur * 0.95); fogTouch(N, 1 - col); const tw = k === 0 ? Math.max(0, Math.sin(t * 9)) ** 2 * 10 : 8;
      N.pose(ps(idle(t, 0.3 + col * 0.5), { lFwd: 6 + tw, lUp: tw * 0.4, rFwd: 6 }, hit([[c, { nod: 0, turn: 16 }], [c + (dur - c) * 0.45, { nod: 8 }], [dur * 0.95, { nod: -2, tilt: 5, turn: 20 }]], t))); N.setFace(k === 0 ? 'blank' : u < 0.3 ? 'blank' : u < 0.5 ? 'sleeping' : u < 0.72 ? 'drowsy' : 'confused');
      A.pose(ps(idle(t, 0.6), singPose(t, 1), { rFwd: 24, lFwd: 24, rUp: 8, lUp: 8 })); A.setFace(t > dur * 0.7 ? 'ooh' : 'wince'); humA(t, 1); P.pose(ps(idle(t, 0.6, 3), singPose(t + 1, 1.2), { rUp: 60, lUp: 60, nod: -16 })); P.setFace('beam'); hum(t, 1);
      dog(B, t, [11.0, 0, -6.0], 200, 'sit', [9.4, 4.6, -9.6]); env.update(t, { cx: 7.2, cz: -9, r: 8 + col * 2, cr: 6 });
      if (k === 0) { const p = pinky(N, 'L'); camPath(cam, u, [7.9, 2.9, -3.6], [7.9, 2.8, -4.4], [8.3, 2.5, -9.2], [8.3, 2.6, -9.2], 34, 38); return; }
      const h = headOf(N); faceCam(cam, u, [h.x, h.y, h.z], 310, { dist: 5.8, lens: 36, side: -0.3, push: 0.8 }); };
  },
  // 54 "'You're off key.' She's crying. 'You're so off key.'"  — Nell, close: the frown breaks into a wet, shaking laugh; she presses the back of her wrist to her mouth, and the tears go anyway
  (S, cam) => { const { env, N, P, A, B, hum, humA, pipSit } = garden(S, cam, { youAt: PAIR.you, youRy: 50, nellAt: [9.4, 0, -9.6], nellRy: 310, nellFog: 0, pipAt: [5.1, 0, -5.6], pipRy: 40 });
    return (t, dur) => { const m = dur * 0.45; N.pose(ps(idle(t, 0.8), talk(t, t < m - 0.2 || t > m + 0.5 ? 1.0 : 0), { turn: 18 }, hit([[0, { rFwd: 6, lFwd: 6, nod: 0 }], [m - 0.2, { rFwd: 6, lFwd: 6, nod: 4 }], [m + 0.2, { lFwd: 122, lUp: -14, rFwd: 6, nod: 12, bob: -0.03 }], [m + 0.8, { lFwd: 60, lUp: 0, rFwd: 20, nod: 0, tilt: 6 }]], t), t > m ? { bob: Math.sin(t * 10) * 0.02, nod: Math.sin(t * 10) * 1.5 } : {})); N.setFace(t < m - 0.2 ? 'tearful' : t < m + 0.5 ? 'weepy' : 'beam');
      A.pose(ps(idle(t, 0.6), { rFwd: 24, lFwd: 24, rUp: 8, lUp: 8 })); A.setFace('tearful'); humA(t, 1 - sm(t, 0, 0.6)); P.pose(ps(idle(t, 0.6, 3), { rUp: 30, lUp: 30, nod: -16 })); P.setFace('beam'); hum(t, 0.6);
      dog(B, t, [11.0, 0, -6.0], 200, 'sit', [9.4, 4.6, -9.6]); env.update(t, { cx: 7.2, cz: -9, r: 10.5, cr: 6 }); const h = headOf(N); faceCam(cam, sm(t, 0, dur), [h.x, h.y, h.z], 310, { dist: 5.8, lens: 36, side: 0.4, push: 0.9 }); };
  },
  // 55 "She hugs you so hard your backpack creaks."  — she drags you in by the jacket and crushes you; you go rigid, then fold; Pip bounces on her toes with both fists up, Biscuit turns a full circle. Slow arc round the two of you.
  (S, cam) => { const { env, N, P, A, B, hum, humA, pipSit } = garden(S, cam, { youAt: [7.0, 0, -9.6], youRy: 70, nellAt: [9.0, 0, -9.6], nellRy: 290, nellFog: 0, pipAt: [4.9, 0, -5.0], pipRy: 40 }); allow(S, ['you', 'nell']);
    return (t, dur) => { const g = 0.4; N.pose(ps(idle(t, 0.6), anticipate(t, g, 1.4), hit([[0, { rFwd: 30, lFwd: 30 }], [g, { ...HUG, lean: 16, nod: 16 }], [g + 0.3, { ...HUG, lean: 12, nod: 20, tilt: 8 }]], t), t > g ? { bodyTilt: Math.sin(t * 2.6) * 3 } : {})); N.setFace(t > g + 0.4 ? 'beam' : 'weepy');
      A.pose(ps(idle(t, 0.6), hit([[0, { rFwd: 24, lFwd: 24 }], [g, { rFwd: 30, lFwd: 30, rUp: 20, lUp: 20, lean: -6, nod: -8 }], [g + 0.7, { ...HUG, lean: 10, nod: 16, tilt: -8 }]], t), t > g ? { bodyTilt: Math.sin(t * 2.6) * 3 } : {})); A.setFace(t < g + 0.3 ? 'stunned' : 'tearful');
      const hop = Math.abs(Math.sin(t * 7)) * 0.3; P.root.position.y = hop * sm(t, g, g + 0.4); P.pose(ps(idle(t, 0.6, 3), { rUp: 150, lUp: 150, nod: -10 })); P.setFace('gleeful'); dog(B, t, [11.2, 0, -6.2], 165 + sm(t, g, dur) * 360, 'run', null, 1, t * 0.7);
      env.update(t, { cx: 7.2, cz: -9, r: 12, cr: 6 }); camPath(cam, sm(t, 0, dur), [4.2, 5.0, -4.2], [5.2, 4.9, -3.8], [8.0, 3.9, -9.6], [8.0, 4.0, -9.6], 22, 24); };
  },
  // 56 "Then Pip points over the rail."  — from outside the glass: Pip up on her toes at the rail, face pressed to it, one finger jabbing down; behind her, you and Nell break apart and turn
  (S, cam) => { const { env, N, P, A, B, hum, humA, pipSit } = garden(S, cam, { youAt: [8.0, 0, -8.6], youRy: 170, nellAt: [11.0, 0, -8.2], nellRy: 190, nellFog: 0, pipAt: [5.3, 0, -11.2], pipRy: 180, dogOn: false }); allow(S, ['pip', 'rail'], ['you', 'nell']);
    return (t, dur) => { P.root.position.y = 0.18 + Math.sin(t * 8) * 0.04; P.pose(ps(idle(t, 0.5, 3), anticipate(t, 0.35), hit([[0, { rFwd: 30, lFwd: 20, nod: 6 }], [0.4, { rFwd: 70, rUp: 6, lFwd: 30, nod: 20, lean: 10 }], [0.6, { rFwd: 64, rUp: 6, lFwd: 30, nod: 18, lean: 8 }]], t), { rFwd: Math.max(0, Math.sin(t * 10)) * 5 })); P.setFace('gasp');
      const tn = sm(t, dur * 0.4, dur * 0.8); A.pose(ps(idle(t, 0.6), { rFwd: 10, lFwd: 10, turn: 30 - tn * 50, nod: tn * 10 })); A.setFace(tn > 0.5 ? 'frown' : 'happy'); N.pose(ps(idle(t, 0.6, 2), { rFwd: 10, lFwd: 10, turn: -20 + tn * 46, nod: tn * 10 })); N.setFace(tn > 0.6 ? 'frown' : 'happy');
      env.update(t, { cx: 7.2, cz: -9, r: 13, cr: 4 }); const h = headOf(P); camPath(cam, sm(t, 0, dur), [h.x - 0.9, h.y - 0.9, h.z - 5.2], [h.x - 0.6, h.y - 0.7, h.z - 4.4], [h.x + 0.5, h.y + 0.2, h.z], [h.x + 0.6, h.y + 0.3, h.z], 26, 29); };
  },
  // 57 "Far below, Abe's truck lights are dying."  — straight down six floors: the little pink truck in its ring of clear air, bulbs chasing slower and slower, and the white closing in on it like an iris
  (S, cam) => { S.background = new THREE.Color(0x0a0e14); S.fog = new THREE.Fog(0x6a7686, 60, 160); S.userData.look = 'night';
    const gr = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), std({ map: T.asphalt(), roughness: 0.6 })); gr.material.map = gr.material.map.clone(); gr.material.map.repeat.set(12, 12); gr.material.map.needsUpdate = true; gr.rotation.x = -Math.PI / 2; S.add(gr);
    for (let i = -3; i <= 3; i++) box(S, [0.3, 0.04, 7], [i * 5 + 16, 0.02, 10], std({ color: 0xd8d8d0 }), { r: 0, cast: false, solid: false });
    box(S, [18, 0.6, 10], [-2, 9, -15], std({ color: 0xd8dcd8 }), { r: 0.1, solid: false }); box(S, [60, 12, 6], [0, 6, -23], std({ color: 0x8a9298 }), { r: 0, solid: false }); box(S, [10, 1.4, 0.3], [-2, 8.2, -9.9], new THREE.MeshBasicMaterial({ color: 0xff3a2a, toneMapped: false }), { r: 0, solid: false });
    const tr = iceTruck(S); tr.position.set(0, 0, 2); tr.rotation.y = 0.35; const L = new THREE.PointLight(0xffb0c8, 60, 34, 1.4); L.position.set(0, 8, 4); S.add(L); S.add(new THREE.HemisphereLight(0x8a9ab8, 0x1a1c22, 0.7));
    const fog = fogBank(S, { n: 300, area: [-46, 46, -40, 44], y: [0, 9], size: [8, 15], col: 0xc8d2de, opacity: 0.55, seed: 33 });
    const rail = new THREE.Mesh(new THREE.BoxGeometry(60, 0.5, 0.5), std({ color: 0xb8c0c8, metalness: 0.7, roughness: 0.3 })); rail.position.set(0, 52, 14.5); S.add(rail);
    return (t, dur) => { const k = 1 - sm(t, dur * 0.1, dur) * 0.8; tr.update(t * (0.4 + k * 0.6), { jingle: k }); L.intensity = 60 * (0.25 + k * 0.75); fog.update(t, fogRing(0, 2, 3 + k * 9, 5)); far(cam, 400);
      camPath(cam, sm(t, 0, dur), [3, 66, 16], [2, 60, 13], [0, 0, 2], [0, 0, 2], 34, 38); };
  },
  // 58 "Across the bay, the tower blinks red. Still humming."  — over your shoulders at the rail: past the fog sea, on its black hill, the tower — one red light, on, off, on — and the camera pushes toward it between your heads
  (S, cam) => { const { env, N, P, A, B, hum, humA, pipSit } = garden(S, cam, { youAt: [6.5, 0, -10.9], youRy: 180, nellAt: [9.1, 0, -10.9], nellRy: 180, nellFog: 0, pipAt: [3.5, 0, -11.0], pipRy: 180, dogOn: false }); allow(S, ['you', 'nell'], ['pip', 'you'], ['pip', 'rail'], ['you', 'rail'], ['nell', 'rail']);
    return (t, dur) => { A.pose(ps(idle(t, 0.5), { rFwd: 30, lFwd: 30, turn: 6, nod: -4 })); N.pose(ps(idle(t, 0.5, 2), { rFwd: 30, lFwd: 30, turn: 10, nod: -4 })); P.pose(ps(idle(t, 0.5, 3), { rFwd: 60, lFwd: 60, nod: -10 }));
      env.update(t, { cx: 5, cz: -8, r: 17, cr: 4 }); const e = sm(t, 0, dur); camPath(cam, e, [10.4, 6.3, -3.4], [9.3, 6.2, -6.6], [-70, 28, -230], [-70, 30, -230], 27, 36); };
  },
  // 59 "And right above you, a yellow horn on a pole."  — tilt: from the red call box at shoulder height up the steel pole to three yellow horns against the paling sky, its little red lamp blinking in time with the tower
  (S, cam) => { const { env, N, P, A, B } = garden(S, cam, { youAt: [8.4, 0, -8.6], youRy: 60, nellAt: [5.8, 0, -5.0], nellRy: 60, nellFog: 0, pipAt: [3.4, 0, -8.2], pipRy: 60, dogOn: false });
    return (t, dur) => { const hA = [12.6, 12.4, -10.8]; A.pose(ps(idle(t, 0.5), { rFwd: 10, lFwd: 10 }, eyes(A, hA, sm(t, 0, 0.6)))); A.setFace('ooh'); N.pose(ps(idle(t, 0.5, 2), eyes(N, hA, sm(t, 0.2, 0.8)))); P.pose(ps(idle(t, 0.5, 3), eyes(P, hA, 1)));
      env.update(t, { cx: 5, cz: -8, r: 17, cr: 4 }); const e = sm(t, 0, dur * 0.85); camPath(cam, e, [10.6, 3.6, -4.6], [10.9, 2.6, -5.4], [12.6, 4.2, -10.8], [12.6, 12.2, -10.8], 24, 27); };
  },
  // 60 "Nell wipes her eyes. 'That's the town siren.'"  — Nell, medium: a rough swipe of the sleeve across her face, and the paramedic comes back online — she looks up at the horn, and you can see her start to think
  (S, cam) => { const { env, N, P, A, B } = garden(S, cam, { youAt: [6.4, 0, -5.6], youRy: 70, nellAt: [9.6, 0, -8.4], nellRy: -12, nellFog: 0, pipAt: [3.4, 0, -8.2], pipRy: 60, dogOn: false });
    return (t, dur) => { const w = 0.35, hA = [12.6, 12.4, -10.8]; const lk = eyes(N, hA, sm(t, w + 0.6, w + 1.1) * 0.8);
      N.pose(ps(idle(t, 0.7), talk(t, t > w + 0.7 ? 1.0 : 0), hit([[0, { lFwd: 10, rFwd: 10, nod: 8 }], [w, { rFwd: 124, rUp: -12, lFwd: 10, nod: 14 }], [w + 0.4, { rFwd: 118, rUp: 10, lFwd: 10, nod: 10, tilt: -6 }], [w + 0.9, { rFwd: 14, lFwd: 10, nod: 0 }], [dur, { rFwd: 60, rUp: 30, lFwd: 10 }]], t), lk)); N.setFace(t < w + 0.5 ? 'tearful' : t < dur * 0.75 ? 'confused' : 'stern');
      A.pose(ps(idle(t, 0.5), { rFwd: 10, lFwd: 10 })); P.pose(ps(idle(t, 0.5, 3), {})); env.update(t, { cx: 5, cz: -8, r: 17, cr: 4 }); const h = headOf(N); faceCam(cam, sm(t, 0, dur), [h.x, h.y - 0.3, h.z], -12, { dist: 8.4, lens: 30, side: -0.8, push: 1.0 }); };
  },
  // 61 "'One microphone. Every street in Harbor Point.'"  — she flips the red TOWN ALERT box open: inside, lit, one battered microphone and a green light. Her face in its glow; she looks from it to you.
  (S, cam) => { const { env, N, P, A, B } = garden(S, cam, { youAt: [6.8, 0, -5.2], youRy: 70, nellAt: [10.7, 0, -9.7], nellRy: 96, nellFog: 0, pipAt: [3.4, 0, -8.2], pipRy: 60, dogOn: false }); allow(S, ['nell', 'siren pole']);
    return (t, dur) => { const o = hn([[0.25, 0], [0.75, 1]], t); env.box.open(o); env.boxL.intensity = o * 9;
      N.pose(ps(idle(t, 0.6), talk(t, 1.0), hit([[0, { rFwd: 40, lFwd: 10, turn: -10 }], [0.3, { rFwd: 84, rUp: 8, lFwd: 10, turn: -14, lean: 6 }], [0.8, { rFwd: 70, rUp: 34, lFwd: 10, turn: -20, lean: 4 }], [dur * 0.7, { rFwd: 40, rUp: 10, lFwd: 10, turn: -24 }], [dur * 0.9, { rFwd: 30, lFwd: 10, turn: -62, nod: -2 }]], t))); N.setFace(t > dur * 0.6 ? 'eager' : 'stern');
      A.pose(ps(idle(t, 0.5), { rFwd: 10, lFwd: 10 })); P.pose(ps(idle(t, 0.5, 3), {})); env.update(t, { cx: 5, cz: -8, r: 17, cr: 4 });
      camPath(cam, sm(t, 0, dur), [11.2, 4.9, -3.8], [11.7, 4.6, -5.0], [11.9, 4.1, -10.4], [12.1, 4.0, -10.4], 23, 26); };
  },
  // 62 "One small song kept the fog off this roof all night."  — rising crane, far out over the edge: one small square of warm light and flowers on top of a dark hospital, a dome of clear air over it, and fog to the horizon in every direction; the tower's red eye across the bay
  (S, cam) => { const { env, N, P, A, B, hum } = garden(S, cam, { youAt: [8.4, 0, -8.2], youRy: 20, nellAt: [11.0, 0, -9.4], nellRy: 0, nellFog: 0, pipAt: [5.2, 0, -8.0], pipRy: 0 }); allow(S, ['you', 'nell']);
    return (t, dur) => { A.pose(ps(idle(t, 0.5), { rFwd: 10, lFwd: 10 })); N.pose(ps(idle(t, 0.5, 2), { rFwd: 10, lFwd: 10 })); P.pose(ps(idle(t, 0.5, 3), singPose(t))); hum(t, 1); dog(B, t, [6.6, 0, -6.2], 0, 'sit');
      env.update(t, { cx: 2, cz: -3, r: 15, cr: 0.1 }); camPath(cam, sm(t, 0, dur), [26, 16, 26], [34, 25, 33], [2, 2, -4], [0, 0, -6], 24, 22); };
  },
  // 63–64 vote shot ("Do you drive up and shut the tower down?" / "Or put Pip's song through every siren in town? Follow for part five."): low on you, heads above the A/B boxes — the tower's red light over your left shoulder, the yellow horn over your right; you look at one, then the other, then straight down the lens
  ...[0, 3.3].map(off => (S, cam) => { const { env, N, P, A, B } = garden(S, cam, { youAt: [8.8, 0, -8.0], youRy: 0, nellAt: [11.6, 0, -9.2], nellRy: 40, nellFog: 0, pipAt: [5.6, 0, -9.4], pipRy: 0 }); allow(S, ['you', 'nell'], ['nell', 'siren pole']);
    return (t0, dur) => { const t = t0 + off; env.box.open(1); env.boxL.intensity = 9;
      A.pose(ps(idle(t, 0.6), { rFwd: 12, lFwd: 12 }, hit([[0, { turn: 30, nod: -6 }], [1.6, { turn: 34, nod: -8 }], [2.6, { turn: -34, nod: -14 }], [4.4, { turn: -36, nod: -12 }], [5.4, { turn: 0, nod: 4 }], [9, { turn: 0, nod: 2 }]], t))); A.setFace(t > 5.2 ? 'stern' : 'frown');
      N.pose(ps(idle(t, 0.5, 2), { rFwd: 30, lFwd: 10, turn: -30 })); N.setFace('stern'); P.pose(ps(idle(t, 0.5, 3), { nod: -12 })); P.setFace('eager'); dog(B, t, [6.6, 0, -6.6], 20, 'sit', [8.8, 4.6, -8]);
      env.update(t, { cx: 5, cz: -8, r: 17, cr: 4 }); camPath(cam, Math.min(1, t / 9), [11.4, 3.3, 1.6], [11.0, 3.4, 0.6], [9.3, 1.7, -8], [9.3, 1.8, -8], 22, 23); };
  }),
];
