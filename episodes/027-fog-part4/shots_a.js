import * as THREE from 'three';
import { POSES, addPose, idle, walk, D, camPath, seg, hit, talk, lookAt, anticipate, pinky, sitOn, SIT,
  truckCab, gramophone, musicNotes, fogTouch, fogPhone, fogBridge, BRIDGE, hospitalLobby, liftHall, stalledCar, wheelchair, coffeeCup, clipboard } from '../../engine/kit.js';
import { you, abe, biscuit, ramp, sm, V, headOf, faceCam, fill, allow, hn, RUN, shake, far, ps, eyes, carryWalk,
  NURSE, WHEEL_MAN, RECEPTION, VISITOR, COFFEE_MAN, DRIVER_A, DRIVER_B, extra, lateFog, carrier, HOLD, frozenP, dog } from './common.js';

// ---------- shared builders ----------
// cab: Abe (driver, x -2.4) + you (x 2.4) + Biscuit on your lap; the record player on the dash between you. The truck is DRIVING across the bridge.
export function cab(S, { youOn = true, dogOn = true, abeFace = 'stern', ring = 11, crank = true } = {}) {
  const env = truckCab(S, { ring }); S.userData.look = 'night';
  const Ab = abe(S, abeFace, [-2.4, 0, -0.5], 0); sitOn(Ab, 1.6);
  const A = youOn ? you(S, 'frown', [2.4, 0, -0.5], 0) : null; if (A) sitOn(A, 1.6);
  let B = null; if (dogOn && A) { B = biscuit(S); B.root.position.set(2.4, 2.25, 0.5); B.root.scale.setScalar(0.8); }
  allow(S, ['abe', 'seat*'], ['you', 'seat*'], ['you', 'biscuit'], ['biscuit', 'seat*'], ['biscuit', 'dash*']);
  const g = gramophone(S); g.scale.setScalar(0.45); g.position.set(0, 3.36, 3.6); g.crank.visible = crank; const notes = musicNotes(S, 10);
  const red = new THREE.Mesh(new THREE.SphereGeometry(1.6, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff2a2a, fog: false, toneMapped: false })); red.position.set(26, 16, -90); S.add(red);
  const sing = (t, k = 1, spin = 1, ca = null) => { g.update(t, { spin, crank: ca }); notes.update(t, g.bellPos(), k, { up: 2.6, spread: 1.6, size: 0.35 }); red.visible = Math.sin(t * 3) > -0.4; };
  const lap = (t, mode = 'sit', look = null) => { if (!B) return; B.update(t, mode); if (look) { B.head.rotation.y = look; } };
  return { env, Ab, A, B, g, notes, sing, lap };
}
export const WHEEL = { rFwd: 62, lFwd: 62, rUp: -10, lUp: -10 };
const LAP = { rFwd: 30, lFwd: 30 };
const steer = (t, k = 1) => ({ rFwd: Math.sin(t * 2.3) * 7 * k, lFwd: -Math.sin(t * 2.3) * 7 * k, bodyTilt: Math.sin(t * 2.3) * 2 * k });
const rumble = (cam, t, k = 1) => { cam.position.y += (Math.sin(t * 33) * 0.018 + Math.sin(t * 19.7) * 0.012) * k; cam.position.x += Math.sin(t * 27.1) * 0.012 * k; };
export const winCam = (cam, p, x, lens = [20, 22], dz = [9.8, 9.0], y = [5.3, 5.2]) => camPath(cam, p, [x, y[0], dz[0]], [x, y[1], dz[1]], [x * 0.6, 4.5, -0.6], [x * 0.6, 4.55, -0.6], lens[0], lens[1]);
const DRIVE = 17;
// the bridge
function bridge(S, cam, o = {}) { const env = lateFog(S, fogBridge(S, o), cam); far(cam, 700); return env; }
// the lobby with its frozen people: nurse mid-step, the man in the wheelchair, the receptionist on the phone, a visitor in a chair
export const NURSE_AT = [0.6, 0, 6.3];
function lobby(S, cam, { people = true, youAt = null, crank = false } = {}) {
  const env = lateFog(S, hospitalLobby(S), cam); const P = {};
  if (people) { P.nurse = extra(S, NURSE, 'nurse', NURSE_AT, -70); fogTouch(P.nurse, 1); const cb = clipboard(S); cb.scale.setScalar(0.9); P.cb = cb;
    wheelchair(S, [-8.2, 10.8], 35); P.man = extra(S, WHEEL_MAN, 'wheelman', [-8.2, 0, 10.8], 35); sitOn(P.man, 1.7); fogTouch(P.man, 1);
    P.rec = extra(S, RECEPTION, 'receptionist', [7, 0, -8.6], 0); fogTouch(P.rec, 1);
    P.vis = extra(S, VISITOR, 'visitor', [-12.3, 0, 1], 90); sitOn(P.vis, 1.7); fogTouch(P.vis, 1);
    allow(S, ['wheelman', 'wheelchair'], ['visitor', 'chair'], ['visitor', 'left wall']); }
  P.pose = (t, { nurseK = 1, nurseLook = null, nurseFace = 'blank', lift = 0, ry = -70 } = {}) => { if (!people) return; P.nurse.root.rotation.y = ry * D;
    const lk = nurseLook ? eyes(P.nurse, nurseLook, 0.85 * (1 - nurseK * 0.2)) : { turn: 0, nod: 0 };
    frozenP(P.nurse, t, { rLeg: 24, lLeg: -18, rFwd: -12 + lift * 40, lFwd: 48, lUp: -8, lean: 4, turn: lk.turn, nod: lk.nod }, 1); P.nurse.setFace(nurseFace); fogTouch(P.nurse, nurseK);
    const hp = pinky(P.nurse, 'L'); P.cb.position.set(hp.x - 0.1, hp.y + 0.35, hp.z + 0.1); P.cb.rotation.set(-0.4, ry * D + 0.4, 0);
    frozenP(P.man, t, { ...SIT, rFwd: 28, lFwd: 28, nod: 8 }, 2); frozenP(P.rec, t, { rFwd: 118, rUp: -6, lFwd: 6, turn: 12 }, 3); frozenP(P.vis, t, { ...SIT, rFwd: 44, lFwd: 44, nod: 14 }, 4); };
  return { env, P };
}
// the path through the lobby: the entrance (-6, -9) → down the blue line → right, along z = 2, to the lift (12, 2)
const LPATH = (u) => { const a = 11, b = 18, L = a + b, d = u * L; return d < a ? [-6, 0, -9 + d] : [-6 + (d - a), 0, 2]; };
// the lift car: you at the back, Biscuit beside you
function car(S, cam) { const env = lateFog(S, liftHall(S), cam); const A = you(S, 'frown', [0.5, 0, 16.9], 180); const B = biscuit(S); const C = carrier(S, A); return { env, A, B, C }; }

export const SHOTS_A = [
  // 2 "Most of you said: save Nell first."  — windshield two-shot, already rolling: you hold Nell's photo up to Abe; he looks, nods once, hauls the wheel toward the bridge. Biscuit's head follows the phone.
  (S, cam) => { const { env, Ab, A, B, sing, lap } = cab(S); const ph = fogPhone(S);
    return (t, dur) => { env.update(t, { jingle: 0, r: 11, drive: ramp(t, 0.2, dur) * DRIVE }); env.meter('ENGINE', false, 0); sing(t, 0.8, 1);
      A.pose(ps(SIT, idle(t, 0.6), hit([[0, { rFwd: 40, lFwd: 70, lUp: -42, turn: -40, lean: 8 }], [dur * 0.55, { rFwd: 40, lFwd: 74, lUp: -46, turn: -44, lean: 10 }], [dur * 0.8, { rFwd: 36, lFwd: 40, lUp: -10, turn: -10, lean: 0 }]], t))); A.setFace(t > dur * 0.6 ? 'stern' : 'frown');
      const p = pinky(A, 'L'); ph.position.set(p.x - 0.1, p.y + 0.5, p.z + 0.1); ph.rotation.set(0.2, -1.1, 0); ph.screen('chat', 1, { time: '5:55 · 3%', msgs: [[0, ['Top floor.', 'One door left.']]] });
      Ab.pose(ps(SIT, idle(t, 0.5), WHEEL, hit([[0, { turn: 38, nod: 4 }], [dur * 0.4, { turn: 40, nod: 14 }], [dur * 0.55, { turn: 36, nod: 2 }], [dur * 0.8, { turn: 0, nod: -2, rFwd: 12, lFwd: -12, bodyTilt: 5 }]], t))); Ab.setFace(t > dur * 0.5 ? 'stern' : 'frown');
      lap(t, 'sit', -0.5); winCam(cam, sm(t, 0, dur), 0, [19, 21], [10.4, 9.4]); rumble(cam, t, ramp(t, 0.2, 1)); };
  },
  // 3 "Five fifty-five. Abe stamps on the gas."  — close on Abe: jaw set, he leans into it and everything in the cab rocks back; the bulbs behind him swing
  (S, cam) => { const { env, Ab, A, sing, lap } = cab(S);
    return (t, dur) => { const go = dur * 0.45; env.update(t, { jingle: 0, r: 11, drive: DRIVE * (0.5 + ramp(t, go, dur) * 0.9) }); env.meter('ENGINE', false, 0); sing(t, 0.8, 1);
      Ab.pose(ps(SIT, idle(t, 0.5), WHEEL, steer(t, 0.6), anticipate(t, go, 1.4), hit([[0, { lean: 0, nod: 0 }], [go, { lean: 14, nod: 6, rLeg: -8 }], [go + 0.3, { lean: -8, nod: -6, rLeg: 12 }], [go + 0.7, { lean: 5, nod: 3, rLeg: 12 }]], t))); Ab.setFace(t < go ? 'stern' : 'furious');
      A.pose(ps(SIT, idle(t, 0.6), LAP, hit([[go, { lean: 0 }], [go + 0.3, { lean: -12, nod: -8 }], [go + 0.8, { lean: 0, nod: 0 }]], t))); lap(t, 'sit');
      const h = headOf(Ab); faceCam(cam, sm(t, 0, dur), [h.x, h.y - 0.1, h.z], 14, { dist: 7.0, lens: 32, side: 0.5, push: 1.1 }); rumble(cam, t, 1.3); shake(cam, t, go + 0.05, 0.5); };
  },
  // 4 "The ice cream truck screams onto the bridge."  — low and wide on the deck: the pink truck bursts out of the white under the first tower, headlights flaring, and rips past the lens; its bubble of clear air drags a hole through the fog
  (S, cam) => { const env = bridge(S, cam);
    return (t, dur) => { const x = -58 + sm(t, -0.4, dur + 0.5) * 60; env.truck.position.set(x, Math.abs(Math.sin(t * 17)) * 0.05, 0.4); env.follow(-14); env.update(t, { cx: x, cz: 0, r: 10, cr: 9, jingle: 0.6 });
      camPath(cam, sm(t, 0, dur), [-3, 1.9, 9.7], [2, 2.5, 9.5], [x - 1, 4.0, 0], [x - 3, 4.0, 0], 20, 22); shake(cam, t, dur * 0.72, 0.6); };
  },
  // 5 "You crank the record player. Two more minutes."  — over the dash: your hand winds the little brass crank, the record picks up, gold notes pour out of the horn; Biscuit watches the handle go round
  (S, cam) => { const { env, Ab, A, g, sing, lap } = cab(S);
    return (t, dur) => { env.update(t, { jingle: 0, r: 11, drive: DRIVE }); env.meter('ENGINE', false, 0); const w = ramp(t, 0.15, dur * 0.7); sing(t, 0.5 + w * 0.5, 0.5 + w * 0.7, -w * 14);
      A.pose(ps(SIT, idle(t, 0.5), { rFwd: 36, lFwd: 78, lUp: -34, lean: 16, turn: -24, nod: 14 }, w < 1 ? { lFwd: Math.sin(w * 14) * 6, lUp: Math.cos(w * 14) * 5 } : hit([[dur * 0.7, {}], [dur * 0.9, { lean: -8, nod: -8, lFwd: -30, lUp: 20 }]], t))); A.setFace(w < 1 ? 'stern' : 'frown');
      Ab.pose(ps(SIT, idle(t, 0.5), WHEEL, steer(t, 1))); lap(t, 'sit', -0.7 + Math.sin(w * 14) * 0.15);
      camPath(cam, sm(t, 0, dur), [1.2, 5.0, 9.0], [1.0, 4.9, 8.2], [1.0, 4.0, 0.6], [1.0, 4.05, 0.6], 24, 26); rumble(cam, t, 1); };
  },
  // 6 "Cars sit everywhere, doors open, engines running."  — the truck's-eye view down the deck: cars at every angle, driver doors hanging open, headlight cones smoking in the fog, the far tower's red lights above it all
  (S, cam) => { const env = bridge(S, cam); env.truck.visible = false; const d1 = extra(S, DRIVER_B, 'driverb', [-13.5, 0.6, 9.2], 150); fogTouch(d1, 1); const d2 = extra(S, DRIVER_A, 'drivera', [1.9, 0, -0.4], 60); fogTouch(d2, 1);
    return (t, dur) => { const x = -44 + sm(t, -0.3, dur + 0.3) * 30; env.follow(x + 20); env.update(t, { r: 0, cr: 12, k: 0.7 }); frozenP(d1, t, { rFwd: 10 }, 1); frozenP(d2, t, { lFwd: 14 }, 2);
      camPath(cam, sm(t, 0, dur), [x, 4.0, 0.3], [x + 1, 3.7, -0.4], [x + 30, 4.4, 0.8], [x + 30, 4.8, -0.6], 20, 22); cam.position.z = 0.3 + Math.sin(t * 1.4) * 1.3; rumble(cam, t, 1); };
  },
  // 7 "Their drivers stand in the road, grey."  — a woman beside her open car door, keys still in her hand, eyes on nothing; the truck's headlights sweep across her face and she doesn't blink. Slow push-in.
  (S, cam) => { const env = bridge(S, cam); env.truck.visible = false; const d = extra(S, DRIVER_A, 'drivera', [1.9, 0, -0.4], 28); fogTouch(d, 1); const d2 = extra(S, DRIVER_B, 'driverb', [11, 0, -2.8], -20); fogTouch(d2, 1);
    const sweep = new THREE.PointLight(0xfff0c8, 0, 26, 1.4); S.add(sweep);
    return (t, dur) => { env.follow(2); env.update(t, { cx: 1.4, cz: 1, r: 6.5, cr: 8 }); frozenP(d, t, { rFwd: 22, rUp: 6, lFwd: 6 }, 1); frozenP(d2, t, { lFwd: 30, lUp: 20 }, 2);
      const sx = -22 + ramp(t, 0, dur) * 44; sweep.position.set(sx, 3.2, 6.2); sweep.intensity = 34 * Math.exp(-(((sx - 1) / 9) ** 2));
      const h = headOf(d); camPath(cam, sm(t, 0, dur), [h.x + 3.4, h.y + 0.2, h.z + 7.4], [h.x + 2.4, h.y + 0.1, h.z + 6.0], [h.x, h.y - 0.3, h.z], [h.x, h.y - 0.2, h.z], 32, 36); };
  },
  // 8 "Abe swerves around a man holding a coffee."  — the man in the suit stands dead centre, cup steaming, staring through the lens; behind him two headlights grow, the truck heels over and slews round him, close enough to flap his tie
  (S, cam) => { const env = bridge(S, cam); const m = extra(S, COFFEE_MAN, 'coffeeman', [20, 0, 1.4], 12); fogTouch(m, 1); const cup = coffeeCup(S); cup.scale.setScalar(1.3);
    return (t, dur) => { const x = -14 + ramp(t, 0, dur) * 62, zf = (xx) => 0.4 - 4.6 * Math.exp(-(((xx - 20) / 9) ** 2)); const z = zf(x), m1 = (zf(x + 0.5) - zf(x - 0.5));
      env.truck.position.set(x, Math.abs(Math.sin(t * 17)) * 0.05, z); env.truck.rotation.y = -Math.atan(m1); env.truck.rotation.x = Math.atan(m1) * 0.25; env.follow(20); env.update(t, { cx: x, cz: z, r: 10, cr: 8, jingle: 0.6 });
      const pass = Math.exp(-(((x - 21) / 5) ** 2)); frozenP(m, t, { rFwd: 52, rUp: -8, lFwd: 4, bodyTilt: pass * 5, lean: -pass * 4 }, 1); const p = pinky(m, 'R'); cup.position.set(p.x, p.y - 0.1, p.z + 0.15);
      camPath(cam, sm(t, 0, dur), [24.8, 3.4, 9.9], [24.0, 3.8, 9.1], [20, 3.7, 1.4], [20, 3.8, 1.4], 24, 26); shake(cam, t, dur * 0.56, 0.9); };
  },
  // 9 "The truck jumps. The crank snaps off in your hand!"  — windshield two-shot: a hard bump throws everyone up off the seats; you come down with the brass crank loose in your fist and stare at it; Abe fights the wheel, Biscuit yelps
  (S, cam) => { const { env, Ab, A, g, sing, lap } = cab(S); const hd = new THREE.Group(); S.add(hd); const brass = new THREE.MeshStandardMaterial({ color: 0xd8a848, metalness: 0.75, roughness: 0.3 });
    const s1 = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.5, 0.07), brass); hd.add(s1); const s2 = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.3, 8), new THREE.MeshStandardMaterial({ color: 0x1a1a1a })); s2.position.set(0.1, 0.25, 0); s2.rotation.z = Math.PI / 2; hd.add(s2);
    return (t, dur) => { const j = 0.45, u = t - j; env.update(t, { jingle: 0, r: 11, drive: DRIVE }); env.meter('ENGINE', false, 0); const air = u > 0 && u < 0.5 ? Math.sin(u / 0.5 * Math.PI) * 0.34 : 0;
      g.crank.visible = t < j + 0.12; sing(t, 0.85, 1, t < j ? -t * 12 : null); g.position.y = 3.36 + air * 0.6; hd.visible = !g.crank.visible;
      A.pose(ps(SIT, idle(t, 0.5), hit([[0, { rFwd: 36, lFwd: 78, lUp: -34, lean: 14, turn: -24, nod: 12 }], [j, { rFwd: 36, lFwd: 80, lUp: -34, lean: 16, turn: -24, nod: 12 }], [j + 0.3, { rFwd: 50, lFwd: 60, lUp: 20, lean: -10, turn: 0, nod: -10 }], [j + 0.75, { rFwd: 36, lFwd: 96, lUp: 8, lean: 0, turn: -6, nod: 16 }], [dur, { rFwd: 36, lFwd: 100, lUp: 6, lean: 2, turn: -4, nod: 18 }]], t), { bob: air })); A.setFace(t < j ? 'stern' : t < j + 0.7 ? 'gasp' : 'stunned');
      const p = pinky(A, 'L'); hd.position.set(p.x, p.y + 0.3, p.z + 0.05); hd.rotation.z = Math.sin(t * 20) * 0.1;
      Ab.pose(ps(SIT, idle(t, 0.5), WHEEL, steer(t * 2.2, u > 0 ? 2 * Math.exp(-u * 2) + 0.6 : 0.8), { bob: air * 0.9 }, hit([[j, { nod: 0 }], [j + 0.25, { nod: -12 }], [j + 0.7, { nod: 6, turn: 16 }]], t))); Ab.setFace(u > 0 && u < 1 ? 'wince' : 'stern');
      lap(t, u > 0 ? 'bark' : 'sit'); winCam(cam, sm(t, 0, dur), 0.3, [18, 20], [10.6, 9.6]); rumble(cam, t, 1.2); shake(cam, t, j, 1.6); };
  },
  // 10 "No more winding. When this song ends, it ends."  — (a) the snapped crank lying in your open palm; (b) the record, turning, with nothing left to wind it — you watch it like a fuse
  (S, cam) => { const { env, Ab, A, g, sing, lap } = cab(S, { crank: false }); const hd = new THREE.Group(); S.add(hd); const brass = new THREE.MeshStandardMaterial({ color: 0xd8a848, metalness: 0.75, roughness: 0.3 });
    const s1 = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.5, 0.07), brass); s1.rotation.z = Math.PI / 2; hd.add(s1); const s2 = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.3, 8), new THREE.MeshStandardMaterial({ color: 0x1a1a1a })); s2.position.set(0.25, 0.1, 0); hd.add(s2);
    return (t, dur) => { const [k, u] = seg(t, dur, [0.42]); env.update(t, { jingle: 0, r: 11, drive: DRIVE }); env.meter('ENGINE', false, 0); sing(t, 0.85, 1);
      A.pose(ps(SIT, idle(t, 0.5), k === 0 ? { rFwd: 36, lFwd: 112, lUp: 6, nod: 4, lean: 2, turn: 8 } : hit([[dur * 0.42, { rFwd: 36, lFwd: 60, lUp: -4, nod: 10, turn: -20, lean: 8 }], [dur * 0.8, { rFwd: 36, lFwd: 40, nod: 14, turn: -26, lean: 12 }]], t))); A.setFace(k === 0 ? 'stunned' : 'frown');
      const p = pinky(A, 'L'); hd.position.set(p.x, p.y + (k === 0 ? 0.3 : 0.16), p.z + 0.05); hd.rotation.z = k === 0 ? Math.sin(t * 7) * 0.2 : 0; Ab.pose(ps(SIT, idle(t, 0.5), WHEEL, steer(t, 1))); lap(t, 'sit', -0.6);
      if (k === 0) { const h = headOf(A); faceCam(cam, u, [h.x + 0.5, h.y - 0.2, h.z], -4, { dist: 6.8, lens: 34, side: 0.5, push: 0.6 }); rumble(cam, t, 0.6); return; }
      const b = g.position; camPath(cam, u, [b.x - 0.6, b.y + 1.3, b.z + 3.0], [b.x - 0.2, b.y + 1.1, b.z + 2.4], [b.x + 0.7, b.y + 0.7, b.z - 1.4], [b.x + 0.9, b.y + 0.9, b.z - 1.6], 26, 29); rumble(cam, t, 0.8); };
  },
  // 11 "'Abe. Why does music stop it?'"  — on you, past the record: you turn to him, the broken crank still in your fist, shouting over the engine
  (S, cam) => { const { env, Ab, A, sing, lap } = cab(S, { crank: false });
    return (t, dur) => { env.update(t, { jingle: 0, r: 11, drive: DRIVE }); env.meter('ENGINE', false, 0); sing(t, 0.85, 1);
      A.pose(ps(SIT, idle(t, 0.6), talk(t, 1.1), hit([[0, { rFwd: 36, lFwd: 40, turn: -10, nod: 10 }], [0.35, { rFwd: 36, lFwd: 40, turn: -46, nod: 0, lean: 6 }], [dur * 0.55, { rFwd: 36, lFwd: 74, lUp: -30, turn: -48, lean: 10 }], [dur * 0.9, { rFwd: 36, lFwd: 50, lUp: -10, turn: -46, lean: 8 }]], t))); A.setFace(t < 0.3 ? 'frown' : 'frazzled');
      Ab.pose(ps(SIT, idle(t, 0.5), WHEEL, steer(t, 1), { turn: sm(t, dur * 0.5, dur * 0.8) * 14 })); lap(t, 'sit', -0.4);
      const h = headOf(A); faceCam(cam, sm(t, 0, dur), [h.x, h.y - 0.1, h.z], -8, { dist: 7.0, lens: 32, side: 0.3, push: 0.9 }); rumble(cam, t, 1); };
  },
  // 12 "'My tower hums one note. Too low to hear.'"  — Abe, eyes on the road: one hand leaves the wheel, a finger held up — one — then taps his ear
  (S, cam) => { const { env, Ab, A, sing, lap } = cab(S, { crank: false });
    return (t, dur) => { env.update(t, { jingle: 0, r: 11, drive: DRIVE }); env.meter('ENGINE', false, 0); sing(t, 0.85, 1); const b = dur * 0.52;
      Ab.pose(ps(SIT, idle(t, 0.5), talk(t, 1.0), { lFwd: 62, lUp: -10 }, hit([[0, { rFwd: 62, rUp: -10, turn: 6 }], [0.4, { rFwd: 96, rUp: 24, turn: 14, nod: -2 }], [b, { rFwd: 96, rUp: 24, turn: 16 }], [b + 0.35, { rFwd: 128, rUp: 16, turn: 24, tilt: -6, nod: 4 }], [dur, { rFwd: 124, rUp: 16, turn: 22, tilt: -5 }]], t), t > b + 0.35 ? { rFwd: Math.max(0, Math.sin((t - b) * 11)) * 5 } : {})); Ab.setFace(t < b ? 'stern' : 'frown');
      A.pose(ps(SIT, idle(t, 0.6), LAP, { turn: -44, lean: 6 })); lap(t, 'sit', -0.4);
      const h = headOf(Ab); faceCam(cam, sm(t, 0, dur), [h.x, h.y - 0.1, h.z], 14, { dist: 7.0, lens: 32, side: 0.5, push: 0.9 }); rumble(cam, t, 1); };
  },
  // 13 "'The fog carries it. The note empties you out.'"  — from behind the seats, out through the windshield: a car slides out of the white with its driver standing beside it, grey, looking at nothing — and is gone; your head turns to follow him
  (S, cam) => { const { env, Ab, A, sing, lap } = cab(S, { crank: false, dogOn: false }); const G = new THREE.Group(); G.position.y = -1.6; S.add(G); const c = stalledCar(S, [0, 0], { col: 0x9a3a2a, ry: 70 }); S.remove(c); G.add(c);
    const d = extra(S, DRIVER_B, 'driverb', [0, 0, 0], 180); S.remove(d.root); G.add(d.root); d.root.position.set(-4.2, 0, -1.6); fogTouch(d, 1);
    return (t, dur) => { env.update(t, { jingle: 0, r: 13, drive: DRIVE }); env.meter('ENGINE', false, 0); sing(t, 0.85, 1); const z = 46 - ramp(t, 0, dur) * 38; G.position.set(12.5, -1.6, z); frozenP(d, t, { rFwd: 16 }, 1);
      Ab.pose(ps(SIT, idle(t, 0.5), talk(t, 0.8), WHEEL, steer(t, 1), { turn: 10 })); A.pose(ps(SIT, idle(t, 0.6), LAP, { turn: -10 - sm(t, dur * 0.35, dur * 0.9) * 55, nod: -4 })); A.setFace('appalled');
      camPath(cam, sm(t, 0, dur), [0, 6.8, -5.6], [0.2, 6.6, -4.6], [3.5, 4.4, 14], [4.5, 4.2, 12], 22, 24); rumble(cam, t, 1); };
  },
  // 14 "'A song fills you back up.'"  — the record turning on the dash, gold notes rising between you; rack up to Abe, who finally glances over, and for a second the old man almost smiles
  (S, cam) => { const { env, Ab, A, g, sing, lap } = cab(S, { crank: false });
    return (t, dur) => { env.update(t, { jingle: 0, r: 11, drive: DRIVE }); env.meter('ENGINE', false, 0); sing(t, 1, 1);
      Ab.pose(ps(SIT, idle(t, 0.5), talk(t, 0.9), WHEEL, steer(t, 0.8), hit([[0, { turn: 4, nod: 8 }], [dur * 0.5, { turn: 34, nod: 2, tilt: 5 }]], t))); Ab.setFace(t > dur * 0.5 ? 'softsmile' : 'stern');
      A.pose(ps(SIT, idle(t, 0.6), LAP, hit([[0, { turn: -44, nod: 0 }], [dur * 0.4, { turn: -14, nod: 14 }]], t))); A.setFace('frown'); lap(t, 'sit', -0.6);
      const b = g.position, h = headOf(Ab), e = sm(t, dur * 0.15, dur * 0.85); camPath(cam, e, [b.x + 1.4, b.y + 1.0, b.z + 3.6], [b.x + 0.6, b.y + 1.5, b.z + 4.6], [b.x, b.y + 0.6, b.z], [h.x + 0.6, h.y - 0.4, h.z], 30, 33); rumble(cam, t, 0.8); };
  },
  // 15 "'So turn the tower off!'"  — you, half out of your seat, jabbing a thumb back up the hill; Biscuit barks along
  (S, cam) => { const { env, Ab, A, sing, lap } = cab(S, { crank: false });
    return (t, dur) => { env.update(t, { jingle: 0, r: 11, drive: DRIVE }); env.meter('ENGINE', false, 0); sing(t, 0.85, 1);
      A.pose(ps(SIT, idle(t, 0.6), talk(t, 1.3), anticipate(t, 0.35, 1.3), hit([[0, { rFwd: 36, lFwd: 36, turn: -44, lean: 6 }], [0.35, { rFwd: 40, lFwd: 110, lUp: 20, turn: -48, lean: 14, bob: 0.1 }], [0.6, { rFwd: 40, lFwd: 100, lUp: 16, turn: -46, lean: 10, bob: 0.06 }], [dur, { rFwd: 40, lFwd: 104, lUp: 18, turn: -46, lean: 10, bob: 0.05 }]], t))); A.setFace('yell');
      Ab.pose(ps(SIT, idle(t, 0.5), WHEEL, steer(t, 1), { turn: 8 })); lap(t, 'bark', -0.4);
      winCam(cam, sm(t, 0, dur), 1.0, [21, 24], [9.6, 8.6]); rumble(cam, t, 1); };
  },
  // 16 "'Sister first. Then my tower.'"  — Abe: a short hard shake of the head, a look at you that says no arguing, then eyes front and both hands back on the wheel; ahead, the hospital's red cross swims up out of the fog
  (S, cam) => { const { env, Ab, A, sing, lap } = cab(S, { crank: false });
    const cross = new THREE.Mesh(new THREE.PlaneGeometry(5, 5), new THREE.MeshBasicMaterial({ color: 0xff3a3a, fog: false, toneMapped: false, transparent: true })); cross.position.set(-9, 12, 60); cross.rotation.y = Math.PI; S.add(cross);
    return (t, dur) => { env.update(t, { jingle: 0, r: 11, drive: DRIVE * (1 - sm(t, dur * 0.5, dur) * 0.4) }); env.meter('ENGINE', false, 0); sing(t, 0.85, 1); const b = dur * 0.5; cross.material.opacity = sm(t, b, dur) * 0.8;
      Ab.pose(ps(SIT, idle(t, 0.5), talk(t, 1.0), WHEEL, steer(t, 0.7), hit([[0, { turn: 30 }], [b * 0.5, { turn: 40, nod: 6 }], [b, { turn: 36, nod: 2 }], [b + 0.35, { turn: 0, nod: -3, lean: 6 }]], t), t < b * 0.6 ? { turn: Math.sin(t * 13) * 7 } : {})); Ab.setFace(t < b ? 'stern' : 'softsmile');
      A.pose(ps(SIT, idle(t, 0.6), LAP, hit([[0, { turn: -46, lean: 8 }], [b, { turn: -44, lean: 0, nod: 6 }], [b + 0.5, { turn: 0, nod: -6, lean: 6 }]], t))); A.setFace(t > b ? 'stern' : 'frazzled'); lap(t, 'sit', t > b ? 0 : -0.4);
      const h = headOf(Ab); faceCam(cam, sm(t, 0, dur), [h.x, h.y - 0.1, h.z], 14, { dist: 7.2, lens: 32, side: 0.5, push: 0.8 }); rumble(cam, t, 1); };
  },
  // 17 "Five fifty-nine. Mainland General."  — from inside the dark lobby: frozen silhouettes in waist-deep fog, the wall clock, and through the glass the pink truck slewing to a stop under the red EMERGENCY sign
  (S, cam) => { const { env, P } = lobby(S, cam);
    return (t, dur) => { P.pose(t); const x = -34 + hn([[0, 0], [dur * 0.75, 1]], t, u => 1 - (1 - u) ** 3) * 28; env.truck.position.set(x, 0, -17.5); env.truck.rotation.x = sm(t, dur * 0.6, dur * 0.75) * 0.03 - sm(t, dur * 0.75, dur * 0.95) * 0.03; env.update(t, { r: 0, cr: 6, jingle: 0.7 });
      camPath(cam, sm(t, 0, dur), [-1.2, 3.2, 13.6], [-1.8, 3.6, 11.6], [-5.0, 4.4, -10], [-5.6, 4.6, -10], 24, 27); };
  },
  // 18 "Abe flips on the jingle. 'Two minutes of battery. Go!'"  — (a) his finger snaps the red JINGLE switch, the battery meter jumps to 2:00, the bulbs start to chase; (b) Abe twists round and throws an arm at the door: go
  (S, cam) => { const { env, Ab, A, sing, lap } = cab(S, { crank: false, youOn: false, ring: 9 });
    return (t, dur) => { const [k, u] = seg(t, dur, [0.38]); const on = sm(t, 0.3, 0.45); env.update(t, { jingle: on, r: 9, drive: 0 }); env.sw.rotation.x = -0.5 + on * 1.0; env.meter(on > 0.5 ? '2:00' : '0:00', on < 0.5, on * 0.2); sing(t, 0.85, 1); const c = dur * 0.38;
      Ab.pose(ps(SIT, idle(t, 0.5), talk(t, t > 0.6 ? 1.2 : 0), anticipate(t, c + 0.3, 1.3), hit([[0, { rFwd: 62, rUp: -10, lFwd: 70, lUp: -34, lean: 8 }], [0.3, { rFwd: 62, rUp: -10, lFwd: 82, lUp: -40, lean: 12 }], [c, { rFwd: 62, rUp: -10, lFwd: 60, lUp: -10, lean: 4, turn: 30 }], [c + 0.35, { rFwd: 40, lFwd: 30, lUp: 80, lean: 8, turn: 52, bodyTurn: 16 }], [c + 0.6, { rFwd: 40, lFwd: 26, lUp: 72, lean: 6, turn: 50, bodyTurn: 14 }], [dur, { rFwd: 40, lFwd: 26, lUp: 74, lean: 6, turn: 50, bodyTurn: 14 }]], t))); Ab.setFace(k === 0 ? 'stern' : 'scold');
      if (k === 0) { camPath(cam, u, [0.7, 5.7, -1.8], [0.4, 5.3, -1.0], [-0.3, 3.8, 2.7], [-0.3, 3.85, 2.7], 24, 27); return; }
      const h = headOf(Ab); faceCam(cam, u, [h.x + 0.4, h.y - 0.1, h.z], 14, { dist: 7.6, lens: 30, side: 0.5, push: 0.9 }); };
  },
  // 19 "The doors slide open by themselves."  — low, inside: the glass leaves part with a sigh and fog rolls in round your boots; you step through with the record player, gold notes rising, Biscuit tight at your heel, head low
  (S, cam) => { const { env, P } = lobby(S, cam, { people: false }); const A = you(S, 'frown', [-6, 0, -12], 0); const B = biscuit(S); const C = carrier(S, A); fill(S, [-4.4, 4.8, -4.6], 10, 0xffe6cc, 14);
    return (t, dur) => { const o = sm(t, 0.1, dur * 0.5); env.doors.open(o); const z = -12.4 + sm(t, dur * 0.25, dur + 0.3) * 4.8, v = 4.8 / (dur + 0.05); A.root.position.set(-6, 0, z);
      A.pose(ps(carryWalk(t, v * ramp(t, dur * 0.25, dur * 0.5), 15), HOLD, hit([[0, { turn: -14, nod: 0 }], [dur * 0.5, { turn: 18, nod: -6 }], [dur * 0.85, { turn: -6, nod: 2 }]], t))); A.setFace(t > dur * 0.55 ? 'appalled' : 'frown'); C.carry(t, 1, 1);
      dog(B, t, [-7.7, 0, z - 0.4], 0, 'run', [-3, 2, 2], 0.6, t * 0.45); env.update(t, { cx: -6, cz: z, r: 5.5, cr: 5, jingle: 1 });
      camPath(cam, sm(t, 0, dur), [-3.0, 1.7, -1.6], [-3.6, 2.4, -2.6], [-6, 3.4, -9.6], [-6, 3.6, z], 22, 24); };
  },
  // 20 "The lobby is full of people. Nobody moves."  — high, drifting crane over the lobby: a nurse mid-stride, a man in a wheelchair, the receptionist with a phone to her ear, a kid in a chair — all grey, all still; your small gold bubble at the door
  (S, cam) => { const { env, P } = lobby(S, cam); const A = you(S, 'appalled', [-6, 0, -7.4], 0); const B = biscuit(S); const C = carrier(S, A);
    return (t, dur) => { P.pose(t); env.doors.open(1); A.pose(ps(idle(t, 0.7), HOLD, hit([[0, { turn: -30 }], [dur * 0.5, { turn: 34, nod: -4 }], [dur, { turn: 10 }]], t))); C.carry(t, 1, 1); dog(B, t, [-7.8, 0, -7.0], 10, 'sit', [0.6, 4, 6.3], sm(t, 0.3, 1));
      env.update(t, { cx: -6, cz: -7.4, r: 5.5, cr: 6, jingle: 1 }); camPath(cam, sm(t, 0, dur), [11.5, 9.8, 15.6], [9.2, 9.2, 15.2], [-3, 1.4, -1], [-3.6, 1.6, -1.6], 18, 19); };
  },
  // 21 "A nurse, frozen mid step."  — close on her: one foot off the floor, clipboard half raised, a strand of hair stirring; nothing behind the eyes. Slow arc.
  (S, cam) => { const { env, P } = lobby(S, cam); fill(S, [-3.6, 5, 7.6], 8, 0xe6eeff, 12);
    return (t, dur) => { P.pose(t); env.update(t, { r: 0, cr: 6, jingle: 1 }); const h = headOf(P.nurse);
      camPath(cam, sm(t, 0, dur), [h.x - 5.4, h.y + 0.1, h.z + 3.0], [h.x - 5.6, h.y + 0.2, h.z + 1.9], [h.x, h.y - 0.3, h.z], [h.x, h.y - 0.25, h.z], 32, 34); };
  },
  // 22 "You run through them with the music."  — tracking: you pound down the blue line hugging the record player, Biscuit flat out beside you; behind you the nurse, grey, slides through the edge of your bubble
  (S, cam) => { const { env, P } = lobby(S, cam); const A = you(S, 'stern', [-6, 0, 2], 90); const B = biscuit(S); const C = carrier(S, A);
    return (t, dur) => { const x = -5 + ramp(t, 0, dur) * 9.5; A.root.position.set(x, 0, 2); const r = RUN(t, 1, 13); A.pose(ps({ rLeg: r.rLeg, lLeg: r.lLeg, bob: r.bob, lean: 12 }, HOLD, { nod: -4 })); C.carry(t, 1, 1);
      const hA = headOf(A); const near = Math.exp(-(((x - 0.6) / 3.2) ** 2)); P.pose(t, { nurseK: 1 - near * 0.35, nurseLook: near > 0.3 ? [hA.x, hA.y, hA.z] : null }); dog(B, t, [x + 1.2, 0, 0.1], 90, 'run');
      env.update(t, { cx: x, cz: 2, r: 5, cr: 5, jingle: 1 }); camPath(cam, t / dur, [x + 5.2, 3.7, -4.7], [x + 4.6, 3.7, -4.6], [x, 3.4, 2], [x, 3.4, 2], 22, 23); };
  },
  // 23 "The nurse's eyes follow the song as you pass."  — on the nurse: the gold notes drift across her face and her head turns after them, slow as someone waking; you are a blur going by behind her
  (S, cam) => { const { env, P } = lobby(S, cam); const A = you(S, 'stern', [0, 0, 2], 90); const C = carrier(S, A);
    return (t, dur) => { const x = -4 + ramp(t, 0, dur) * 10; A.root.position.set(x, 0, 2); const r = RUN(t, 1, 13); A.pose(ps({ rLeg: r.rLeg, lLeg: r.lLeg, bob: r.bob, lean: 12 }, HOLD)); C.carry(t, 1, 1); const hA = headOf(A);
      const k = sm(t, 0.2, dur * 0.9); P.pose(t, { nurseK: 1 - k * 0.55, nurseLook: [hA.x, hA.y, hA.z], nurseFace: k > 0.6 ? 'confused' : 'blank', ry: -70 - sm(t, 0, dur) * 80 }); env.update(t, { cx: x, cz: 2, r: 5.5, cr: 5, jingle: 1 });
      const h = headOf(P.nurse); camPath(cam, sm(t, 0, dur), [h.x - 1.4, h.y + 0.1, h.z - 6.9], [h.x - 1.0, h.y + 0.1, h.z - 6.3], [h.x, h.y - 0.3, h.z], [h.x, h.y - 0.25, h.z], 34, 37); };
  },
  // 24 "Her colour comes back. One second. Two."  — tighter: teal floods back into her scrubs, her eyes find focus, her lips part, her free hand starts to lift toward you —
  (S, cam) => { const { env, P } = lobby(S, cam); const A = you(S, 'stern', [9, 0, 2], 90); const C = carrier(S, A);
    return (t, dur) => { const x = 5.5 + ramp(t, 0, dur) * 5; A.root.position.set(x, 0, 2); const r = RUN(t, 1, 13); A.pose(ps({ rLeg: r.rLeg, lLeg: r.lLeg, bob: r.bob, lean: 12 }, HOLD)); C.carry(t, 1, 1); const hA = headOf(A);
      const k = sm(t, 0, dur * 0.55); P.pose(t, { nurseK: 0.45 * (1 - k), nurseLook: [hA.x, hA.y, hA.z], nurseFace: t < dur * 0.35 ? 'confused' : t < dur * 0.7 ? 'ooh' : 'gasp', lift: sm(t, dur * 0.45, dur), ry: -150 - sm(t, 0, dur * 0.7) * 100 }); env.update(t, { cx: 3, cz: 3.5, r: 7, cr: 5, jingle: 1 });
      const h = headOf(P.nurse); camPath(cam, sm(t, 0, dur), [h.x + 5.2, h.y + 0.1, h.z - 2.6], [h.x + 4.6, h.y + 0.1, h.z - 2.2], [h.x, h.y - 0.25, h.z], [h.x, h.y - 0.2, h.z], 36, 40); };
  },
  // 25 "Then you're gone, and so is she."  — the last gold note slides off her shoulder; the colour drains back out from the hand up, the arm sinks, the eyes empty. The fog closes over her knees.
  (S, cam) => { const { env, P } = lobby(S, cam); const notes = musicNotes(S, 6);
    return (t, dur) => { const k = sm(t, dur * 0.15, dur * 0.8); P.pose(t, { nurseK: k, nurseLook: [14, 4.4, 2], nurseFace: t < dur * 0.3 ? 'gasp' : t < dur * 0.6 ? 'confused' : 'blank', lift: 1 - sm(t, dur * 0.3, dur * 0.9), ry: 110 });
      notes.update(t, { x: 4 + t * 2.4, y: 3.2, z: 3 }, 1 - sm(t, 0, dur * 0.5), { up: 2.5, spread: 1.4, size: 0.4 }); env.update(t, { cx: 3 + t * 3.2, cz: 3.5, r: 7 - k * 6.5, cr: 5, jingle: 1 });
      const h = headOf(P.nurse); camPath(cam, sm(t, 0, dur), [h.x + 4.4, h.y + 0.1, h.z - 2.0], [h.x + 6.0, h.y + 0.5, h.z - 2.8], [h.x, h.y - 0.2, h.z], [h.x, h.y - 0.5, h.z], 38, 33); };
  },
  // 26 "Biscuit whines. You can't stop."  — at the lift: Biscuit planted, looking back down the lobby at her, ears flat; you look back too, one long second — then turn your shoulder to it
  (S, cam) => { const { env, P } = lobby(S, cam); const A = you(S, 'tearful', [11.4, 0, 2.2], -90); const B = biscuit(S); const C = carrier(S, A);
    return (t, dur) => { P.pose(t, { ry: 110 }); const tn = sm(t, dur * 0.55, dur * 0.95); A.root.rotation.y = (-90 + tn * 150) * D;
      A.pose(ps(idle(t, 0.7), HOLD, hit([[0, { nod: 4, turn: 6 }], [dur * 0.5, { nod: 10, turn: 0, bob: -0.04 }], [dur * 0.9, { nod: 0, turn: 0 }]], t))); A.setFace(t > dur * 0.5 ? 'stern' : 'tearful'); C.carry(t, 1, 1);
      dog(B, t, [8.9, 0, 3.6], -90 + Math.sin(t * 5) * 3, 'sit', [0.6, 3, 6.3], 1); B.head.rotation.x += 0.3 + Math.sin(t * 7) * 0.06; env.update(t, { cx: 10.6, cz: 2.4, r: 5, cr: 5, jingle: 1 });
      camPath(cam, sm(t, 0, dur), [4.4, 2.6, 4.6], [5.2, 3.0, 4.2], [10.6, 3.4, 2.6], [10.8, 3.6, 2.5], 26, 29); };
  },
  // 27 "The lift still works. You hit six."  — (a) your knuckle on the call button: it lights; (b) from inside the car: the steel doors part and warm light spills over you and Biscuit — you step in
  (S, cam) => { const { env, P } = lobby(S, cam, { people: false }); const A = you(S, 'stern', [11.2, 0, 0.3], 90); const B = biscuit(S); const C = carrier(S, A);
    return (t, dur) => { const [k, u] = seg(t, dur, [0.4]); const c = dur * 0.4; env.lift.btn(sm(t, 0.3, 0.4)); env.lift.open(sm(t, c, c + 0.8)); env.lift.floor('G');
      if (k === 0) { A.root.position.set(11.2, 0, 0.3); A.pose(ps(idle(t, 0.5), anticipate(t, 0.3), hit([[0, { ...HOLD }], [0.3, { rFwd: 30, rUp: -18, lFwd: 96, lUp: 10, lean: 4 }], [0.5, { rFwd: 30, rUp: -18, lFwd: 90, lUp: 8 }]], t))); C.carry(t, 1, 1); dog(B, t, [9.0, 0, 2.6], 90, 'sit');
        env.update(t, { cx: 11, cz: 0, r: 5, cr: 4, jingle: 1 }); camPath(cam, u, [10.6, 5.4, -3.4], [11.0, 5.2, -2.8], [13.6, 3.9, -0.6], [13.6, 3.9, -0.6], 32, 36); return; }
      const z = 2, x = 10.6 + sm(t, c + 0.5, dur + 0.2) * 2.2; A.root.position.set(x, 0, z); A.pose(ps(carryWalk(t, ramp(t, c + 0.5, c + 0.8) * 2, 14), HOLD, { nod: -4 })); A.setFace('stern'); C.carry(t, 1, 1); dog(B, t, [x - 0.6, 0, z + 1.7], 90, t > c + 0.5 ? 'run' : 'sit', null, 1, t * 0.5);
      env.update(t, { cx: x, cz: z, r: 5, cr: 3, jingle: 1 }); camPath(cam, u, [18.6, 4.9, 2.3], [18.4, 4.8, 2.2], [12, 4.3, 2], [12, 4.4, 2], 20, 21); };
  },
  // 28 "Fog pours in as the doors close."  — (a) over your shoulder: the doors grind shut on a wall of white, and the white comes through the gap like water; (b) floor level: it spreads round your boots, Biscuit dances back from it
  (S, cam) => { const { env, A, B, C } = car(S, cam);
    return (t, dur) => { const [k, u] = seg(t, dur, []); env.lift.open(1 - sm(t, 0, dur * 0.6)); env.lift.floor('1'); env.update(t, { k: 1.2, cr: 2.5, inCar: sm(t, 0, dur * 0.7) });
      A.pose(ps(idle(t, 0.6), HOLD, hit([[0, { nod: 4 }], [dur * 0.5, { nod: 22, lean: -4, rLeg: -8 }], [dur * 0.8, { nod: 20, lLeg: -8, rLeg: 0 }]], t))); A.setFace(t > dur * 0.4 ? 'appalled' : 'stern'); C.carry(t, 1, 1);
      const hop = Math.abs(Math.sin(t * 9)) * 0.22; dog(B, t, [-1.7, k === 1 ? hop : 0, 16.6 + sm(t, dur * 0.5, dur) * 1.2], 180, k === 1 ? 'bark' : 'sit', [0, 0.3, 13.5]);
      if (k === 0) { camPath(cam, u, [2.3, 6.3, 19.0], [1.9, 6.0, 18.6], [0, 3.6, 12.2], [0, 3.2, 12.2], 20, 22); return; }
      camPath(cam, u, [1.9, 1.6, 12.9], [1.6, 1.9, 13.1], [-0.6, 1.3, 16.6], [-0.6, 1.5, 16.6], 20, 22); };
  },
  // 29 "Floor two. The song starts to drag."  — you, facing the doors, eyes up on the numbers; the record in your arms sags in pitch and the gold notes droop instead of rising; the red "2" clicks over behind your shoulder
  (S, cam) => { const { env, A, B, C } = car(S, cam);
    return (t, dur) => { env.lift.open(0); env.lift.floor(t < dur * 0.2 ? '1' : '2'); env.update(t, { k: 0, inCar: 0.55, cr: 2.5 }); const sl = 1 - sm(t, dur * 0.3, dur) * 0.45;
      A.pose(ps(idle(t, 0.6), HOLD, hit([[0, { nod: -14 }], [dur * 0.45, { nod: -12 }], [dur * 0.7, { nod: 18, tilt: 4 }]], t), { bob: Math.sin(t * 5) * 0.012 })); A.setFace(t > dur * 0.6 ? 'frown' : 'stern'); C.carry(t, sl, sl); C.notes.position.y = -sm(t, dur * 0.4, dur) * 0.5;
      dog(B, t, [-1.8, 0, 16.8], 180, 'sit', [0.5, 3.5, 15.6], 1); const h = headOf(A); camPath(cam, sm(t, 0, dur), [1.6, 4.7, 12.6], [1.5, 4.7, 12.8], [h.x + 0.5, h.y - 0.5, h.z], [h.x + 0.5, h.y - 0.6, h.z], 19, 21); cam.position.y += Math.sin(t * 23) * 0.006; };
  },
  // 30 "Floor four. It sounds like a yawn."  — low, from Biscuit: the dog's head tips right over at the dying sound; above him the record crawls, each note coming out fat and slow and sinking
  (S, cam) => { const { env, A, B, C } = car(S, cam); fill(S, [1.6, 2.6, 13.6], 7, 0xffe6cc, 10);
    return (t, dur) => { env.lift.open(0); env.lift.floor(t < dur * 0.25 ? '3' : '4'); env.update(t, { k: 0, inCar: 0.5, cr: 2.5 }); const sl = 0.5 - sm(t, 0, dur) * 0.3;
      A.pose(ps(idle(t, 0.6), HOLD, { nod: 20, tilt: 3 })); A.setFace('frown'); const c = C.carry(t, sl + 0.15, sl); C.notes.position.y = -0.6;
      dog(B, t, [-1.5, 0, 15.9], 150, 'sit', [c.x, c.y, c.z], 1); B.head.rotation.z = hn([[0.2, 0], [0.6, 0.5], [dur * 0.7, 0.5], [dur * 0.9, -0.3]], t);
      camPath(cam, sm(t, 0, dur), [2.5, 2.0, 12.8], [2.2, 2.3, 13.0], [-0.5, 2.6, 16.3], [-0.4, 2.9, 16.4], 20, 22); cam.position.y += Math.sin(t * 23) * 0.006; };
  },
  // 31 "Floor five. It stops."  — tight on you: the last note hangs, falls, is gone. Your eyes come up off the dead record to the doors. The "5" becomes a "6".
  (S, cam) => { const { env, A, B, C } = car(S, cam);
    return (t, dur) => { const st = dur * 0.5; env.lift.open(0); env.lift.floor(t < dur * 0.85 ? '5' : '6'); env.update(t, { k: 0, inCar: 0.5 + sm(t, st, dur) * 0.3, cr: 2.5 }); const sl = Math.max(0, 0.22 * (1 - t / st));
      A.pose(ps(idle(t, 0.4), HOLD, hit([[0, { nod: 20 }], [st, { nod: 22 }], [st + 0.5, { nod: 22, bob: -0.03 }], [dur, { nod: -4, turn: 0 }]], t))); A.setFace(t < st ? 'frown' : t < st + 0.6 ? 'gasp' : 'appalled'); C.carry(t, sl * 3, sl); C.notes.position.y = -0.6;
      dog(B, t, [-1.8, 0, 16.8], 180, 'sit'); const h = headOf(A); camPath(cam, sm(t, 0, dur), [h.x + 0.9, h.y + 0.1, 12.6], [h.x + 0.7, h.y + 0.1, 12.9], [h.x, h.y - 0.25, h.z], [h.x, h.y - 0.2, h.z], 24, 26); };
  },
  // 32 "The doors open on solid white."  — from the back of the car: the steel parts and there is nothing out there — no hall, no floor, only white, already reaching in. Your silhouette and Biscuit's against it.
  (S, cam) => { const { env, A, B, C } = car(S, cam);
    return (t, dur) => { const o = sm(t, 0.15, dur * 0.75); env.lift.open(o); env.lift.floor('6'); env.update(t, { k: 1.5, cr: 2, inCar: 0.6 + o * 0.4 }); env.carL.intensity = 15 - o * 9;
      A.root.position.set(0.9, 0, 16.0); A.pose(ps(idle(t, 0.5), HOLD, hit([[0, { nod: -2 }], [dur * 0.6, { nod: -6, lean: -5, lLeg: -8 }]], t))); C.carry(t, 0, 0); dog(B, t, [-1.3, 0, 15.6], 180, 'sit', [0, 3, 10]);
      camPath(cam, sm(t, 0, dur), [0.1, 5.5, 19.1], [0.0, 5.2, 18.7], [0, 4.0, 12], [0, 3.9, 12], 18, 20); };
  },
];
