// Episode 028 (Who's Driving the Moon?) — lines 2–32: the rule, Otis, the perfect record, three clues, the flour trap, the days go wrong, the sun yawns.
import * as THREE from 'three';
import { POSES, SIT, idle, walk, D, camPath, seg, hit, track, talk, lookAt, anticipate, pinky, sitOn, snoreZ, burst25, clipboard25,
  skyWorld, moonRig, sunBeing, skyDepot, sundialPlaza, rooster28, sandwich28, flourBag28, MOON28, DEPOT28, PLAZA28, PEDAL } from '../../engine/kit.js';
import { otis, vesper, baker, farmer, kid, gran, ps, ramp, sm, lerp, headOf, place, faceCam, allow, hold, hn, shake, rumble, arc, look, SLEEP, clamp01 } from './common.js';

const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.8, ...o });
export const HEAD = [0, 5.34, -0.5];                    // Otis's head when seated on the saddle
export const seat = (O, z0 = 0) => { place(O, 0, 0, -0.5 + z0, 0); sitOn(O, MOON28.seatY); return O; };
export const deck = (S, time, o = {}, skyO = {}) => { const sky = skyWorld(S, { time, ...skyO }); const moon = moonRig(S, { time, ...o }); return { sky, moon, up(t, v = 0, pedal = 0) { sky.update(t, { speed: -v }); moon.update(t, { pedal }); } }; };
// the moon docked in front of the depot platform (deck centre at z = DZ)
export const DZ = 22.7;
export const docked = (S, o = {}, time = 'dawn') => { const dep = skyDepot(S, { time, parked: false }); const moon = moonRig(S, { time, ...o }); moon.group.position.z = DZ; return { dep, moon, up(t) { dep.update(t); moon.update(t); } }; };
const steamPuffs = (S, n = 4, col = 0xffffff) => { const tex = new THREE.CanvasTexture(Object.assign(document.createElement('canvas'), { width: 64, height: 64 })); const c = tex.image.getContext('2d'), g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 64, 64); tex.needsUpdate = true;
  const sp = [...Array(n)].map(() => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: col, transparent: true, opacity: 0, depthWrite: false })); S.add(s); return s; });
  return (t, [x, y, z], k = 1, { up = 1.6, size = 0.7, sp: v = 0.6 } = {}) => sp.forEach((s, i) => { const u = (t * v + i / n) % 1; s.position.set(x + Math.sin(u * 7 + i * 2) * 0.18, y + u * up, z); s.scale.setScalar(size * (0.5 + u)); s.material.opacity = Math.sin(u * Math.PI) * 0.55 * k; }); };
export { steamPuffs };

export const SHOTS_A = [
  // 2 "In this world,"
  //   Blocking: the moon glides over a sea of cloud at night, town lights far below; on top, tiny, a man on a bicycle seat pedalling. Camera: wide, fast push toward the rig (motion from frame 1: clouds streaming).
  (S, cam) => { const E = deck(S, 'night'); const O = seat(otis(S, 'chill', [0, 0, 0]));
    return (t, dur) => { E.up(t, 9, 1); O.pose(ps(idle(t), PEDAL(t)));
      camPath(cam, sm(t, 0, dur), [30, -3, 54], [22, 1, 40], [0, -6.5, 0], [0, -3, 0], 24); }; },
  // 3 "somebody has to drive the moon."
  //   Blocking: Otis pedals, hands on the bars, scarf up, glances over his shoulder at the stars and back (chill → happy). Camera: crane up over the deck rail to a 3/4 medium on him.
  (S, cam) => { const E = deck(S, 'night'); const O = seat(otis(S, 'chill', [0, 0, 0]));
    return (t, dur) => { E.up(t, 9, 1); O.setFace(t < dur * 0.6 ? 'chill' : 'happy'); O.pose(ps(idle(t), PEDAL(t), track([[0.2, {}], [dur * 0.4, { turn: -30, nod: -10 }], [dur * 0.75, { turn: 8, nod: 0 }]], t)));
      camPath(cam, sm(t, 0, dur), [7.5, 2.6, 12.5], [4.2, 5.7, 9.2], [0, 3.6, 0], [0, 4.7, -0.3], 26); }; },
  // 4 "It has pedals. And one very squeaky wheel."
  //   Blocking: (a) close on the crank: boots going round; (b) the big flywheel wobbling on its axle as it turns, Otis behind it wincing at every squeak. Camera: (a) low close drift, (b) low 3/4 past the wheel to his face.
  (S, cam) => { const E = deck(S, 'night'); const O = seat(otis(S, 'chill', [0, 0, 0]));
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.4]); E.up(t, 9, 1); E.moon.wheel.rotation.z = Math.sin(t * 9) * 0.05; const sq = Math.sin(t * 4.8) > 0.6; O.setFace(k === 0 ? 'chill' : sq ? 'wince' : 'flat');
      O.pose(ps(idle(t), PEDAL(t), k === 1 ? { turn: -24, tilt: sq ? 8 : 0, nod: sq ? 6 : 0 } : {}));
      if (k === 0) camPath(cam, lt, [4.4, 2.2, 6.8], [3.6, 2.3, 6.0], [0, 2.3, 0.8], [0, 2.4, 0.7], 30); else camPath(cam, lt, [-6.6, 3.2, 5.6], [-6.0, 3.6, 5.0], [-1.6, 3.6, -0.5], [-1.4, 3.9, -0.5], 30); }; },
  // 5 "I'm Otis. I've been the driver for nineteen years."
  //   Blocking: Otis stops pedalling, lifts one hand off the bars in a lazy salute to camera (happy), then pats the handlebars like an old horse (proud). Camera: front medium, slow push; cut to a tighter 3/4.
  (S, cam) => { const E = deck(S, 'night'); const O = seat(otis(S, 'happy', [0, 0, 0]));
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.45]); const tc = dur * 0.45; E.up(t, 3, 0.25); O.setFace(t < tc ? 'happy' : 'proud');
      O.pose(ps(idle(t), PEDAL(t, 0.25, 10), t < tc ? hit([[0.05, {}], [0.3, { rUp: 60, rFwd: 40, tilt: -6 }], [tc - 0.2, { rUp: 60, rFwd: 40, tilt: -6 }], [tc, {}]], t) : { rFwd: Math.abs(Math.sin((t - tc) * 7)) * 10, nod: 6 + Math.sin((t - tc) * 7) * 3 }));
      if (k === 0) camPath(cam, lt, [1.6, 5.6, 10.6], [1.3, 5.6, 9.4], [0, 4.9, -0.5], [0, 4.95, -0.5], 28); else faceCam(cam, lt, HEAD, 0, { dist: 6.9, lens: 36, side: -1.4, up: 0.25 }); }; },
  // 6 "And every single night, I'm asleep by nine."
  //   Blocking: Otis yawns hugely (drowsy), his pedalling slows, his chin drops, he slumps back in the saddle (sleeping), Z's rise; the crank coasts to a stop. Camera: 3/4 close, slow drift back as he goes.
  (S, cam) => { const E = deck(S, 'night'); const O = seat(otis(S, 'drowsy', [0, 0, 0])); const Z = snoreZ(S); let ph = 0, lt0 = 0;
    return (t, dur) => { const ts = dur * 0.55; const v = 1 - sm(t, dur * 0.25, ts); ph += (t - lt0) * v * 8; lt0 = t; E.sky.update(t * 0.4 + sm(t, 0, ts) * 0.6, { speed: -6 * (0.3 + v) }); E.moon.update(t, { phase: ph }); O.setFace(t < dur * 0.3 ? 'drowsy' : t < ts ? 'exhausted' : 'sleeping');
      const sl = sm(t, ts - 0.2, ts + 0.5); O.pose(ps(idle(t, 1 - sl * 0.6), { rLeg: 68 + Math.sin(ph) * 22 * (1 - sl), lLeg: 68 - Math.sin(ph) * 22 * (1 - sl) }, hit([[0, { rFwd: 62, lFwd: 62, lean: 10 }], [dur * 0.12, { rFwd: 120, rUp: -14, lFwd: 62, nod: -14, lean: 2 }], [dur * 0.3, { rFwd: 62, lFwd: 62, lean: 8, nod: 8 }], [ts, { rFwd: 40, lFwd: 40, lean: 6, nod: 26 }], [ts + 0.5, { rFwd: 16, lFwd: 16, lean: -8, nod: 32, tilt: 14 }]], t), { bob: sl * Math.sin(t * 2.2) * 0.03 }));
      Z.update(t, [0.9, 6.2, -0.3], sl);
      camPath(cam, sm(t, 0, dur), [2.6, 5.5, 6.8], [3.2, 5.7, 8.2], [0, 5.1, -0.5], [0, 5.0, -0.5], 32); }; },
  // 7 "That should be a disaster."
  //   Blocking: wide — the moon hangs dead still in the sky, a tiny snoring man on top, Z's drifting up; the clouds have stopped. Camera: slow push from below, low angle; the flag is the only thing moving.
  (S, cam) => { const E = deck(S, 'night'); const O = seat(otis(S, 'sleeping', [0, 0, 0])); const Z = snoreZ(S);
    return (t, dur) => { E.up(t, 0.15, 0); O.pose(ps(idle(t, 0.4), SLEEP, { bob: Math.sin(t * 2.2) * 0.03 })); Z.update(t, [0.9, 6.2, -0.3], 2.2);
      camPath(cam, sm(t, 0, dur), [-17, -9, 30], [-15, -8, 27], [0, -3, 0], [0, -2.4, 0], 24); }; },
  // 8 "No driver, no moonrise. The tide just sits there."
  //   Blocking: (a) a moonless beach at night: a fisherwoman beside a rowboat stuck on dry sand looks at the flat sea, checks the sky, (b) close: she turns to camera, deadpan, and shrugs.
  (S, cam) => { const sky = skyWorld(S, { time: 'night', sea: false, town: false, seed: 9 }); const sea = new THREE.Mesh(new THREE.PlaneGeometry(400, 300), std({ color: 0x16305e, roughness: 0.15, metalness: 0.5 })); sea.rotation.x = -Math.PI / 2; sea.position.set(0, -0.35, -150); S.add(sea);
    const sand = new THREE.Mesh(new THREE.BoxGeometry(120, 1, 40), std({ color: 0xcdb88a, roughness: 1 })); sand.position.set(0, -0.5, 16); sand.receiveShadow = true; S.add(sand); const wet = new THREE.Mesh(new THREE.PlaneGeometry(120, 3), std({ color: 0x8a7a5a, roughness: 0.4 })); wet.rotation.x = -Math.PI / 2; wet.position.set(0, 0.01, -2.4); S.add(wet);
    const boat = new THREE.Group(); boat.position.set(4.6, 0.5, 0.4); boat.rotation.set(0, 0.5, 0.2); S.add(boat); const hull = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.0, 6), std({ color: 0x8a4a2e })); hull.castShadow = true; boat.add(hull); const inn = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.3, 5.5), std({ color: 0x4a2a18 })); inn.position.y = 0.42; boat.add(inn); const strp = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.2, 6.05), std({ color: 0xf4ead0 })); strp.position.y = 0.3; boat.add(strp); const oar = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 5), std({ color: 0xc8a060 })); oar.position.set(1.5, 0.5, 0.4); oar.rotation.y = 0.2; boat.add(oar);
    [[-7, -1.2], [-8.6, -3.6], [9.5, -3]].forEach(([x, z]) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.3, 3, 8), std({ color: 0x4a3424 })); p.position.set(x, 1.2, z); p.castShadow = true; S.add(p); });
    const lan = new THREE.PointLight(0xffc878, 30, 20, 1.6); lan.position.set(1.5, 4.5, 5); S.add(lan); const F = farmer(S, 'flat', [0.2, 0, 1.2], 160);
    return (t, dur) => { sky.update(t); const [k, lt] = seg(t, dur, [0.52]); const tc = dur * 0.52; sea.position.y = -0.35 + Math.sin(t * 0.8) * 0.01; place(F, 0.2, 0, 1.2, t < tc ? 160 : 14); F.setFace(t < tc ? 'flat' : t < tc + 0.5 ? 'unimpressed' : 'eyeroll');
      F.pose(ps(idle(t), t < tc ? track([[0, { rFwd: 30 }], [dur * 0.25, { nod: -30, rFwd: 30 }], [dur * 0.45, { nod: 10 }]], t) : hit([[tc + 0.15, {}], [tc + 0.5, { rUp: 46, lUp: 46, rFwd: 24, lFwd: 24, tilt: 8, nod: -4 }]], t)));
      if (k === 0) camPath(cam, lt, [4.6, 5.0, 17], [4.0, 4.6, 15.5], [2.2, 2.4, -2], [2.2, 2.6, -4], 24); else faceCam(cam, lt, [0.2, 4.55, 1.2], 14, { dist: 6.8, lens: 36, side: 0.9 }); }; },
  // 9 "But every morning, I wake up at the depot."
  //   Blocking: dawn; the moon sits docked at the DEPARTMENT OF SKY platform. Otis, asleep in the saddle, jerks awake (sleeping → stunned), looks left, right, behind him at the depot sign (confused). Camera: front medium with the depot sign over his shoulder, push in.
  (S, cam) => { const E = docked(S); const O = seat(otis(S, 'sleeping', [0, 0, 0]), DZ); const tw = 0.5;
    return (t, dur) => { E.up(t); O.setFace(t < tw ? 'sleeping' : t < tw + 0.6 ? 'stunned' : 'confused');
      O.pose(ps(idle(t), t < tw ? SLEEP : hit([[tw, SLEEP], [tw + 0.22, { rLeg: 88, lLeg: 88, rFwd: 50, lFwd: 50, rUp: 30, lUp: 30, nod: -10, lean: 4, bob: 0.12 }], [tw + 0.6, { rLeg: 88, lLeg: 88, rFwd: 40, lFwd: 40, turn: -50 }], [tw + 1.1, { rLeg: 88, lLeg: 88, rFwd: 40, lFwd: 40, turn: 55 }], [tw + 1.7, { rLeg: 88, lLeg: 88, rFwd: 30, lFwd: 30, turn: 10, tilt: 10 }]], t)));
      camPath(cam, sm(t, 0, dur), [2.4, 6.0, DZ + 10.5], [1.8, 5.8, DZ + 8.6], [0, 5.3, DZ - 0.5], [0, 5.25, DZ - 0.5], 28); }; },
  // 10 "Parked. Perfectly. Right on time."
  //   Blocking: (a) the schedule board: STATUS: ON TIME, 6,935 nights in a row; (b) Otis in the saddle, shrugging at the camera (eyebrow).
  (S, cam) => { const E = docked(S); const O = seat(otis(S, 'confused', [0, 0, 0]), DZ);
    return (t, dur) => { E.up(t + 2); const [k, lt] = seg(t, dur, [0.45]); const tc = dur * 0.45; O.setFace(k < 1 ? 'confused' : 'eyebrow');
      O.pose(ps(idle(t), { rLeg: 88, lLeg: 88 }, k < 1 ? { rFwd: 30, lFwd: 30, turn: 20 } : hit([[tc + 0.05, { rFwd: 30, lFwd: 30 }], [tc + 0.3, { rUp: 50, lUp: 50, rFwd: 30, lFwd: 30, tilt: 8, nod: -4 }]], t)));
      if (k === 0) camPath(cam, lt, [3.4, 5.4, 4.0], [3.0, 5.3, 2.6], [DEPOT28.board[0], 5.2, -6.8], [DEPOT28.board[0], 5.0, -6.8], 34);
      else faceCam(cam, lt, [0, 5.34, DZ - 0.5], 0, { dist: 7.4, lens: 34, side: 1.2, up: 0.3 }); }; },
  // 11 "My boss, Ms. Vesper, thinks I'm a genius."
  //   Blocking: on the platform, Ms. Vesper (beaming) sweeps an arm up at the gold EMPLOYEE OF THE YEAR plaque with Otis's sleeping portrait on it; Otis beside her, hands behind him, a nervous smile. Camera: two-shot from the right, plaque top-left, slow push.
  (S, cam) => { const E = skyDepot(S, {}); const V = vesper(S, 'beam', [-6.6, 0, -2.6], 24); const O = otis(S, 'nervous', [-2.2, 0, -1.6], -16);
    return (t, dur) => { E.update(t); V.setFace(t < dur * 0.5 ? 'beam' : 'cheerful'); V.pose(ps(idle(t), hit([[0.05, {}], [0.4, { rUp: 118, rFwd: 16, turn: 24, nod: -10 }], [dur * 0.55, { rUp: 112, rFwd: 16, turn: -28, nod: 0 }]], t)));
      O.setFace(t < dur * 0.55 ? 'nervous' : 'fakesmile'); O.pose(ps(idle(t, 1, 3), look(lookAt(O, [-10.4, 5, -6.8]), t < dur * 0.5 ? 0.8 : 0.1), { rUp: -8, lUp: -8, rFwd: -12, lFwd: -12 }, hit([[dur * 0.5, {}], [dur * 0.5 + 0.25, { tilt: -6, bob: 0.04 }]], t)));
      camPath(cam, sm(t, 0, dur), [-3.6, 5.2, 14.5], [-4.2, 5.1, 13], [-5.6, 4.4, -4], [-5.8, 4.5, -4], 24); }; },
  // 12 "Nineteen years, Otis. Never one minute late."
  //   Blocking: (a) close on Ms. Vesper talking, tapping her clipboard on each "never one minute" (cheerful → proud); (b) Otis's reaction close-up: a fixed smile, eyes sliding away.
  (S, cam) => { const E = skyDepot(S, {}); const V = vesper(S, 'cheerful', [-6.6, 0, -2.6], 34); const O = otis(S, 'fakesmile', [-2.2, 0, -1.6], -30); const cb = clipboard25(S);
    return (t, dur) => { E.update(t + 3); const [k, lt] = seg(t, dur, [0.62]); const tc = dur * 0.62; V.setFace(t < dur * 0.35 ? 'cheerful' : 'proud'); V.pose(ps(idle(t), t < tc ? talk(t) : {}, { lFwd: 70, lUp: -12, rFwd: 60 + Math.abs(Math.sin(t * 6)) * 16, rUp: -20 }, look(lookAt(V, [-2.2, 4.6, -1.6]), 0.6)));
      const h = pinky(V, 'L'); cb.position.set(h.x + 0.2, h.y + 0.3, h.z + 0.3); cb.rotation.set(-0.4, 0.6, 0);
      O.setFace(t < tc + 0.3 ? 'fakesmile' : 'nervous'); O.pose(ps(idle(t, 1, 3), look(lookAt(O, [-6.6, 4.8, -2.6]), 0.7), track([[tc + 0.3, {}], [tc + 0.7, { turn: 40, nod: 6 }]], t)));
      if (k === 0) faceCam(cam, lt, [-6.6, 4.85, -2.6], 34, { dist: 7.0, lens: 34, side: -0.9 }); else faceCam(cam, lt, [-2.2, 4.64, -1.6], -30, { dist: 6.4, lens: 38, side: 0.7 }); }; },
  // 13 "I've never been awake for any of it."
  //   Blocking: Otis alone by the time clock, leans toward the camera to confess (wince), glances back over his shoulder to check nobody heard. Camera: close push-in, clock soft behind him.
  (S, cam) => { const E = skyDepot(S, {}); const O = otis(S, 'nervous', [-3.6, 0, -1.2], 10);
    return (t, dur) => { E.update(t + 6); O.setFace(t < dur * 0.6 ? 'wince' : 'nervous'); O.pose(ps(idle(t), hit([[0.05, {}], [0.4, { lean: 10, nod: -4, rFwd: 110, rUp: -30 }], [dur * 0.62, { lean: 10, nod: -4, rFwd: 110, rUp: -30 }], [dur * 0.62 + 0.25, { lean: 2, turn: -64, rFwd: 30 }], [dur * 0.9, { lean: 4, turn: 0 }]], t)));
      faceCam(cam, sm(t, 0, dur), [-3.6, 4.7, -0.9], 10, { dist: 7.0, lens: 36, side: 0.8, push: 1.2 }); }; },
  // 14 "So who's been driving my moon?"
  //   Blocking: night, moon docked nowhere — Otis stands on the deck beside the empty saddle, lantern light on one side of his face, turns slowly, narrowing his eyes at the dark (suspicious), ends looking straight down the lens. Camera: slow arc round him, low.
  (S, cam) => { const E = deck(S, 'night'); const O = otis(S, 'suspicious', [2.0, 0, 3.0], -30);
    return (t, dur) => { E.up(t, 1.5, 0); const u = sm(t, 0, dur); place(O, 2.0, 0, 3.0, -30 + u * 34); O.setFace(t < dur * 0.7 ? 'suspicious' : 'stern'); O.pose(ps(idle(t), { rFwd: 20, lFwd: 20, lean: 4 }, track([[0, { turn: -40 }], [dur * 0.45, { turn: 40 }], [dur * 0.8, { turn: 0, nod: 4 }]], t)));
      camPath(cam, u, [-1.8, 3.6, 10.2], [4.4, 4.2, 9.8], [1.8, 4.5, 3], [2.0, 4.6, 3], 34); }; },
  // 15 "Clue one. Every morning, the seat was warm."
  //   Blocking: dawn. Otis stands beside the saddle and lowers a flat hand toward it; heat shimmer wobbles off the leather (eyebrow). Camera: 3/4 from the front-right, saddle in the lower third, his face above.
  (S, cam) => { const E = deck(S, 'dawn'); const O = otis(S, 'eyebrow', [2.3, 0, -0.5], -66); const st = steamPuffs(S, 5, 0xffd8a0);
    return (t, dur) => { E.up(t, 0, 0); O.setFace(t < dur * 0.5 ? 'eyebrow' : 'suspicious'); O.pose(ps(idle(t), hit([[0.1, {}], [dur * 0.5, { rFwd: 52, lean: 12, nod: 22 }], [dur * 0.85, { rFwd: 44, lean: 14, nod: 24 }]], t)));
      st(t, [0, 2.3, -0.5], 1, { up: 1.5, size: 0.8 }); camPath(cam, sm(t, 0, dur), [-3.4, 5.0, 8.0], [-2.9, 4.7, 7.0], [1.0, 3.7, -0.5], [0.9, 3.6, -0.5], 30); }; },
  // 16 "Way too warm."
  //   Blocking: his hand touches the saddle — he snatches it back (yell), shakes it, a wisp of smoke off the glove, blows on it. Camera: close on his face, the smoking glove in frame.
  (S, cam) => { const E = deck(S, 'dawn'); const O = otis(S, 'suspicious', [2.3, 0, -0.5], -40); const st = steamPuffs(S, 4, 0xdddddd); const tt = 0.22;
    return (t, dur) => { E.up(t + 2, 0, 0); O.setFace(t < tt ? 'suspicious' : t < tt + 0.7 ? 'yell' : 'wince');
      O.pose(ps(idle(t), anticipate(t, tt), hit([[0, { rFwd: 50, lean: 14, nod: 22 }], [tt, { rFwd: 46, lean: 14, nod: 22 }], [tt + 0.16, { rFwd: 96, rUp: 40, lean: -8, nod: -8, bob: 0.2 }], [tt + 0.6, { rFwd: 100, rUp: 10, lean: -4, nod: 4 }]], t), t > tt + 0.2 ? { rUp: Math.sin(t * 26) * 12 * (1 - sm(t, tt + 0.7, tt + 1.1)) } : {}));
      const h = pinky(O, 'R'); st(t, [h.x, h.y + 0.2, h.z], t > tt ? 1 : 0, { up: 1.2, size: 0.5, sp: 1.1 });
      faceCam(cam, sm(t, 0, dur), [2.3, 4.7, -0.5], -40, { dist: 7.0, lens: 34, side: 0.6, push: 0.5, look: -0.5 }); }; },
  // 17 "Clue two. My sandwich. I pack it cold."
  //   Blocking: night. Close on the crate: Otis's gloved hand sets a pale sandwich on the plate and gives it a pat; rack up to his contented face (happy). Camera: close on the plate, tilt up to him.
  (S, cam) => { const E = deck(S, 'night', { lunch: true }); const O = otis(S, 'happy', [1.8, 0, 2.9], 62); E.moon.sand.visible = false; const sw = sandwich28(S, false);
    return (t, dur) => { E.up(t, 2, 0); const P = MOON28.plate, u = sm(t, 0.05, 0.6); O.setFace(t < dur * 0.6 ? 'happy' : 'cheerful'); O.pose(ps(idle(t), hit([[0, { rFwd: 80, rUp: 10, nod: 16 }], [0.6, { rFwd: 46, rUp: -6, nod: 24, lean: 8 }], [0.95, { rFwd: 56, rUp: -6, nod: 24, lean: 8 }], [1.15, { rFwd: 46, rUp: -6, nod: 22, lean: 8 }], [dur * 0.75, { rFwd: 10, nod: 0, lean: 0 }]], t)));
      sw.position.set(P[0] - 0.3, P[1] - 0.02 + (1 - u) * 1.3, P[2] + 0.1); sw.rotation.y = 0.3;
      camPath(cam, sm(t, dur * 0.35, dur), [6.2, 2.7, 3.6], [6.6, 4.6, 4.6], [3.0, 1.6, 1.4], [2.2, 4.2, 2.6], 32); }; },
  // 18 "By morning, it's toasted. Both sides."
  //   Blocking: dawn. (a) close: the same plate — the sandwich is golden brown with grill lines, steam curling off it; (b) Otis holds it up, flips it over, flips it back (confused → ooh). Camera: (a) locked close, (b) medium 3/4.
  (S, cam) => { const E = deck(S, 'dawn', { toast: true }); const O = otis(S, 'confused', [1.8, 0, 3.0], 30); const sw = sandwich28(S, true); sw.visible = false;
    return (t, dur) => { E.up(t, 0, 0); const [k, lt] = seg(t, dur, [0.46]); const tc = dur * 0.46; E.moon.sand.visible = k === 0; sw.visible = k === 1; O.setFace(t < tc + 0.5 ? 'confused' : 'ooh');
      place(O, k === 0 ? 0.2 : 1.8, 0, k === 0 ? 3.6 : 3.0, 30); O.pose(ps(idle(t), k === 0 ? { nod: 20, turn: 30 } : { rFwd: 84, rUp: -4, nod: 14, turn: -8 })); if (k === 1) { const h = pinky(O, 'R'), tl = t - tc; sw.position.set(h.x, h.y + 0.25, h.z + 0.2); sw.rotation.set(hn([[0.2, 0], [0.5, Math.PI], [0.75, Math.PI], [1.05, Math.PI * 2]], tl), 0.3, 0.25); }
      if (k === 0) camPath(cam, lt, [6.0, 3.0, 3.5], [5.6, 2.8, 3.3], [3.0, 1.7, 1.4], [3.0, 1.75, 1.4], 36); else camPath(cam, lt, [3.6, 4.9, 9.6], [3.2, 4.8, 8.8], [1.9, 4.3, 3], [1.9, 4.35, 3], 34); }; },
  // 19 "Clue three. The handlebars had melted. A little."
  //   Blocking: dawn. Close on the handlebars: both ends droop like warm candles; behind them Otis in the saddle stares (appalled), then lifts one drooping grip with a finger and lets it drop (flat). Camera: close on the bars, his face soft-then-sharp above.
  (S, cam) => { const E = deck(S, 'dawn', { melted: true, toast: true }); const O = seat(otis(S, 'appalled', [0, 0, 0]));
    return (t, dur) => { E.up(t + 4, 0, 0); O.setFace(t < dur * 0.58 ? 'appalled' : 'flat'); O.pose(ps(idle(t), { rLeg: 88, lLeg: 88, lean: 8, nod: 14 }, hit([[0, { rFwd: 30, lFwd: 30 }], [dur * 0.5, { rFwd: 30, lFwd: 30 }], [dur * 0.62, { rFwd: 66, rUp: 8, lFwd: 30 }], [dur * 0.78, { rFwd: 74, rUp: 12, lFwd: 30, nod: 10 }], [dur * 0.9, { rFwd: 40, lFwd: 30, nod: 4, tilt: 6 }]], t)));
      E.moon.bars.rotation.z = Math.sin(clamp01((t - dur * 0.78) / 0.5) * Math.PI * 3) * 0.04;
      camPath(cam, sm(t, 0, dur), [2.4, 4.7, 7.6], [1.6, 4.9, 7.0], [0, 4.0, 1.6], [0, 4.5, 0.6], 34); }; },
  // 20 "So I set a trap. Flour, all over the deck."
  //   Blocking: night. Otis walks backward across the white deck shaking a flour bag upside down (sly), clouds of flour puffing with each shake; he dusts his gloves. Camera: high 3/4 so the white deck reads, drifting with him.
  (S, cam) => { const E = deck(S, 'night', { flour: true }); const O = otis(S, 'sly', [1.2, 0, 3.4], -20); const bag = flourBag28(S); const pf = burst25(S, 70, { col: 0xffffff, size: 0.2, opacity: 0.8 });
    return (t, dur) => { E.up(t, 1.5, 0); const u = sm(t, 0, dur * 0.8); place(O, 1.2 + u * 1.2, 0, 3.4 - u * 1.2, -20 - u * 20); O.setFace(t < dur * 0.75 ? 'sly' : 'smug'); const shk = Math.sin(t * 9);
      O.pose(ps(idle(t), t < dur * 0.8 ? ps(walk(t, 0.7, 14), { rFwd: 70 + shk * 10, lFwd: 70 + shk * 10, rUp: -16, lUp: -16, nod: 16 }) : hit([[dur * 0.8, { rFwd: 70, lFwd: 70 }], [dur * 0.8 + 0.3, { rFwd: 50, lFwd: 50, rUp: -24, lUp: -24 }]], t)));
      const a = pinky(O, 'R'), b = pinky(O, 'L'); bag.position.set((a.x + b.x) / 2, a.y - 0.2 + shk * 0.12, (a.z + b.z) / 2 + 0.4); bag.rotation.set(Math.PI + 0.2, O.root.rotation.y, 0); bag.position.y += 1.5;
      pf(t, 0.1, [bag.position.x, bag.position.y - 1.6, bag.position.z], { spread: 1.6, up: -0.5, life: 0.7, grav: 5, loop: 0.42 });
      camPath(cam, sm(t, 0, dur), [5.6, 8.6, 10.5], [6.4, 8.2, 9.4], [1.2, 2.8, 2.2], [1.8, 2.8, 1.8], 26); }; },
  // 21 "I was out cold by eight fifty."
  //   Blocking: Otis asleep in the saddle on the floury deck, snoring; behind him, low over the back rail, a warm glow slowly rises and his shadow stretches forward across the flour. Camera: front medium, slow pull back; the glow is never explained.
  (S, cam) => { const E = deck(S, 'night', { flour: true }); const O = seat(otis(S, 'sleeping', [0, 0, 0])); const Z = snoreZ(S); const gl = new THREE.PointLight(0xffa030, 0, 60, 1.3); S.add(gl); const sun = sunBeing(S, { coat: true, light: false }); sun.root.scale.setScalar(0.74); sun.root.position.set(-3.4, -9, -9.4);
    return (t, dur) => { E.up(t, 0.2, 0); const u = sm(t, dur * 0.25, dur); O.pose(ps(idle(t, 0.4), SLEEP, { bob: Math.sin(t * 2.2) * 0.03 })); Z.update(t, [0.9, 6.2, -0.3], 1); gl.position.set(-3, -1 + u * 4, -6.4); gl.intensity = u * 200; sun.root.position.y = -8.5 + u * 7.9; sun.root.rotation.y = 0.3; sun.glow(1 + u); sun.update(t);
      camPath(cam, sm(t, 0, dur), [1.6, 5.4, 9.0], [2.4, 5.8, 11.5], [0, 4.8, -0.5], [0, 4.6, -0.5], 28); }; },
  // 22 "In the morning? No footprints."
  //   Blocking: dawn. Otis crouches forward off the saddle, peering at the flour to one side, then the other (confused → frazzled); the flour is spotless around him. Camera: high close 3/4 looking down past his shoulder at clean white deck.
  (S, cam) => { const E = deck(S, 'dawn', { flour: true, toast: true }); const O = otis(S, 'confused', [1.2, 0, 3.2], -10);
    return (t, dur) => { E.up(t, 0, 0); O.setFace(t < dur * 0.55 ? 'confused' : 'frazzled'); O.pose(ps(idle(t), { lean: 18, rFwd: 24, lFwd: 24 }, track([[0, { nod: 16, turn: -36 }], [dur * 0.45, { nod: 18, turn: 40 }], [dur * 0.8, { nod: 0, turn: 4, rUp: 40, lUp: 40 }]], t)));
      camPath(cam, sm(t, 0, dur), [3.4, 4.6, 9.6], [3.0, 4.4, 8.8], [1.2, 3.2, 3.2], [1.2, 3.5, 3.2], 30); }; },
  // 23 "Just one long scorch mark. And toast."
  //   Blocking: (a) high crane: one black, still-glowing scorch trail winds from the front edge of the deck straight to the saddle; Otis follows it with a pointing arm; (b) close: the toasted sandwich steaming on its plate, Otis's flat stare behind it.
  (S, cam) => { const E = deck(S, 'dawn', { flour: true, scorch: true, toast: true }); const O = otis(S, 'stunned', [-2.3, 0, -2.4], 40);
    return (t, dur) => { E.up(t + 3, 0, 0); const [k, lt] = seg(t, dur, [0.6]); const tc = dur * 0.6; if (k === 1) place(O, 1.4, 0, -1.6, 60); O.setFace(k === 0 ? 'stunned' : 'flat');
      O.pose(ps(idle(t), k === 0 ? hit([[0.1, {}], [0.5, { rFwd: 60, rUp: 30, nod: 20, turn: 30 }], [tc * 0.8, { rFwd: 70, rUp: -20, nod: 22, turn: -10 }]], t) : { nod: 14, turn: 14 }));
      if (k === 0) camPath(cam, lt, [1.5, 9.5, 9.5], [0.6, 12.5, 6.0], [0, 0, 2.6], [0, 0, 0.6], 24); else camPath(cam, lt, [6.0, 2.9, 3.5], [5.6, 2.8, 3.3], [3.0, 1.9, 1.3], [2.9, 2.0, 1.2], 36); }; },
  // 24 "Then the days started going wrong."
  //   Blocking: town square before dawn, lamps still lit. Gran, the baker, a farmer and a kid stand around the giant sundial waiting; the tower clock says 6:40; the kid yawns, the baker checks the sky. Camera: wide push toward them, tower behind.
  (S, cam) => { const E = sundialPlaza(S, { time: 'predawn' }); E.clock(6, 40); const G = gran(S, 'grumpy', [-4.4, 0, -1.0], 10), B = baker(S, 'frown', [0.2, 0, -2.6], -6), F = farmer(S, 'flat', [4.6, 0, -1.4], -14), K = kid(S, 'drowsy', [-7.4, 0, 1.0], 20);
    return (t, dur) => { E.update(t); G.pose(ps(idle(t), { lFwd: 80, lUp: -20, nod: 22 })); B.pose(ps(idle(t, 1, 2), { rFwd: 46, lFwd: 46, rUp: -28, lUp: -28 }, track([[0.2, {}], [dur * 0.5, { nod: -26, turn: -30 }], [dur * 0.9, { nod: 0, turn: 0 }]], t)));
      F.pose(ps(idle(t, 1, 4), POSES.hips, { rLeg: Math.max(0, Math.sin(t * 9)) * 10 })); K.pose(ps(idle(t, 1, 5), hit([[dur * 0.3, {}], [dur * 0.5, { rFwd: 124, rUp: -18, nod: -12 }], [dur * 0.85, { nod: 14 }]], t)));
      camPath(cam, sm(t, 0, dur), [0.8, 5.0, 19.5], [0.4, 4.6, 17], [0.4, 5.6, -9], [0.4, 5.8, -9], 24); }; },
  // 25 "Sunrise showed up forty minutes late."
  //   Blocking: (a) the sun finally heaves itself up behind the rooftops, eyes half shut, rays drooping, bags under its eyes — the townsfolk in silhouette watching; (b) Gran, lit warm from the front now, taps her watch at it (unimpressed).
  (S, cam) => { const E = sundialPlaza(S, { time: 'predawn' }); E.clock(6, 40); const sun = sunBeing(S, {}); sun.root.scale.setScalar(2.4); sun.face('sleepy'); const G = gran(S, 'unimpressed', [-5.0, 0, -1.0], 14), B = baker(S, 'frown', [3.6, 0, -2.2], 170), F = farmer(S, 'flat', [8.0, 0, -1.4], 190); const wl = new THREE.PointLight(0xffb060, 0, 20, 1.5); wl.position.set(-4.4, 5.2, 5); S.add(wl);
    return (t, dur) => { E.update(t); const [k, lt] = seg(t, dur, [0.58]); const tc = dur * 0.58; const u = sm(t, 0, tc * 1.2); E.dark(-0.0); wl.intensity = k === 1 ? 46 : 0; sun.root.position.set(-9, 3 + u * 13, -60); sun.root.rotation.z = Math.sin(t * 1.2) * 0.06; sun.glow(0.7); sun.update(t, { droop: 0.8, spin: 0.08 }); place(G, -5, 0, -1, k === 0 ? 184 : 14);
      G.pose(ps(idle(t), k === 0 ? { nod: -12 } : { lFwd: 84, lUp: -22, rFwd: 70 + Math.abs(Math.sin(t * 10)) * 14, rUp: -34, nod: 8 })); B.pose(ps(idle(t, 1, 2), { nod: -14, rFwd: 46, lFwd: 46, rUp: -28, lUp: -28 })); F.pose(ps(idle(t, 1, 4), POSES.hips, { nod: -14 }));
      if (k === 0) camPath(cam, lt, [-0.5, 4.2, 14], [-1.0, 4.6, 12.6], [-6.5, 9, -30], [-7, 10.5, -30], 24); else faceCam(cam, lt, [-5, 4.3, -1], 14, { dist: 6.6, lens: 36, side: 0.7 }); }; },
  // 26 "The roosters filed a complaint."
  //   Blocking: at the depot's red COMPLAINTS box three roosters queue; the first flutters up and stuffs a letter through the slot with its beak, lands, struts off; the second steps up. Camera: low 3/4 from the right at rooster height, the box top-centre.
  (S, cam) => { const E = skyDepot(S, { time: 'day', letters: 4 }); const bx = DEPOT28.box; const rs = [0, 1, 2].map(i => rooster28(S, { col: [0xf4f0e6, 0xc8703a, 0x3a3a44][i] })); const let1 = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.44, 0.03), std({ color: 0xfbf8f0 })); S.add(let1); const lets = [1, 2].map(i => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.44, 0.03), std({ color: 0xfbf8f0 })); S.add(m); return m; });
    return (t, dur) => { E.update(t); const tj = dur * 0.34, u = clamp01((t - tj) / 0.7), jy = Math.sin(u * Math.PI) * 1.75, off = sm(t, tj + 0.75, dur);
      rs[0].position.set(bx[0] + off * 5, jy, bx[2] + 1.9 + off * 2.2); rs[0].rotation.y = Math.PI - off * 2.2; rs[0].userData.update(t, u > 0.3 && u < 0.7 ? 1 : 0); rs[0].rotation.z = Math.sin(t * 30) * 0.12 * (u > 0 && u < 1 ? 1 : 0);
      const inS = u > 0.5; let1.position.set(bx[0], inS ? 3.56 : jy + 2.6, inS ? bx[2] + 0.62 - sm(t, tj + 0.35, tj + 0.6) * 0.3 : bx[2] + 1.9 - 0.75); let1.rotation.set(inS ? Math.PI / 2 : 0.3, 0, 0);
      rs.slice(1).forEach((r, i) => { const adv = sm(t, tj + 0.9, dur) * 1.9; r.position.set(bx[0] + 0.3 * (i ? -1 : 1), Math.abs(Math.sin(t * 7 + i)) * 0.05, bx[2] + 4.0 + i * 2.1 - adv); r.rotation.y = Math.PI + (i ? 0.5 : -0.3) * (1 - sm(t, 0.4 + i * 0.3, 1.0 + i * 0.3)); r.userData.update(t + i, 0); lets[i].position.set(r.position.x, r.position.y + 2.45, r.position.z - 0.72); lets[i].rotation.set(0.3, 0, 0.1); });
      camPath(cam, sm(t, 0, dur), [15.2, 2.6, 2.8], [14.2, 2.8, 2.0], [bx[0], 2.6, bx[2] + 1.4], [bx[0], 2.8, bx[2] + 1.2], 28); }; },
  // 27 "At lunch, the whole sky dimmed. Then came back."
  //   Blocking: (a) noon in the square: baker, farmer and kid at the market stall with lunch — the daylight sags to dusk, the lamps flicker on, sunflowers droop, everyone looks up (confused); (b) up in the sky the sun's head nods, eyes shut… jerks awake (ouch → shy) and the light snaps back.
  (S, cam) => { const E = sundialPlaza(S, {}); const sun = sunBeing(S, {}); sun.root.scale.setScalar(2.4); sun.root.position.set(-18, 46, -70); const B = baker(S, 'happy', [-4.3, 0, 0.6], 24), F = farmer(S, 'cheerful', [0, 0, 1.4], -6), K = kid(S, 'happy', [3.7, 0, 0.6], -24); const sw = sandwich28(S, false);
    return (t, dur) => { E.update(t); const [k, lt] = seg(t, dur, [0.5]); const tc = dur * 0.5, tw = tc + (dur - tc) * 0.55; const dk = sm(t, 0.35, tc * 0.8) * (1 - sm(t, tw, tw + 0.25)); E.dark(dk * 0.8); E.flowers(dk); sun.glow(1 - dk * 0.55); sun.face(t < 0.3 ? 'sleepy' : t < tw ? 'asleep' : t < tw + 0.6 ? 'ouch' : 'shy'); sun.root.rotation.x = sm(t, 0.3, tc) * 0.4 * (1 - sm(t, tw, tw + 0.15)); sun.update(t, { droop: dk });
      const up = sm(t, tc * 0.55, tc * 0.8); [B, F, K].forEach((A, i) => { A.setFace(up > 0.5 ? (i === 2 ? 'whoa' : 'confused') : ['happy', 'cheerful', 'happy'][i]); }); B.pose(ps(idle(t), { rFwd: 60, lFwd: 60, rUp: -20, lUp: -20, nod: -30 * up })); F.pose(ps(idle(t, 1, 2), { rFwd: 84, rUp: -6, nod: 12 - 44 * up })); K.pose(ps(idle(t, 1, 3), { nod: -34 * up, rUp: 40 * up }));
      const h = pinky(F, 'R'); sw.position.set(h.x, h.y + 0.25, h.z + 0.2);
      if (k === 0) camPath(cam, lt, [0.2, 4.4, 16.5], [0, 4.2, 15.2], [0, 4.2, 0], [0, 5.0, 0], 24); else camPath(cam, lt, [-2, 6, 10], [-2, 6.5, 8], [-18, 44, -70], [-18, 46, -70], 44); }; },
  // 28 "The sun is exhausted," said Ms. Vesper.
  //   Blocking: depot, day. Ms. Vesper faces Otis with her clipboard, jabs a finger up at the sky on "exhausted" (stern → frown); Otis looks up where she points, then back at her. Camera: two-shot, her on the left, slow push.
  (S, cam) => { const E = skyDepot(S, { time: 'day', letters: 5 }); const V = vesper(S, 'stern', [-2.4, 0, -1.4], 40); const O = otis(S, 'nervous', [2.4, 0, -1.0], -44); const cb = clipboard25(S);
    return (t, dur) => { E.update(t); V.setFace(t < dur * 0.5 ? 'stern' : 'frown'); V.pose(ps(idle(t), talk(t), { lFwd: 70, lUp: -12 }, hit([[0.1, { rFwd: 40 }], [0.45, { rUp: 132, rFwd: 20, nod: -8 }], [dur * 0.7, { rUp: 132, rFwd: 20, nod: -8 }], [dur * 0.7 + 0.3, { rFwd: 50, rUp: -10 }]], t), look(lookAt(V, [2.6, 4.6, -1]), 0.5)));
      const h = pinky(V, 'L'); cb.position.set(h.x + 0.1, h.y + 0.3, h.z + 0.3); cb.rotation.set(-0.4, 0.9, 0);
      O.pose(ps(idle(t, 1, 3), track([[0.3, look(lookAt(O, [-2.6, 4.8, -1.4]), 0.8)], [0.8, { turn: 20, nod: -30 }], [dur * 0.7, { turn: 20, nod: -30 }], [dur * 0.9, look(lookAt(O, [-2.6, 4.8, -1.4]), 0.8)]], t)));
      camPath(cam, sm(t, 0, dur), [0.6, 5.0, 16], [0.3, 5.0, 14.8], [0, 4.4, -1.2], [0, 4.45, -1.2], 26); }; },
  // 29 "Somebody is keeping her up all night."
  //   Blocking: (a) close on Ms. Vesper leaning in, eyes narrowed over her glasses (suspicious); (b) Otis close: a frozen innocent smile, one bead-of-sweat head tilt, eyes sliding off to the side (nervous).
  (S, cam) => { const E = skyDepot(S, { time: 'day', letters: 5 }); const V = vesper(S, 'suspicious', [-2.4, 0, -1.4], 40); const O = otis(S, 'fakesmile', [2.4, 0, -1.0], -44);
    return (t, dur) => { E.update(t + 3); const [k, lt] = seg(t, dur, [0.6]); const tc = dur * 0.6; V.pose(ps(idle(t), t < tc ? talk(t) : {}, { lean: 4 + sm(t, 0.2, tc) * 9, nod: 4, rFwd: 46, lFwd: 46, rUp: -28, lUp: -28 }, look(lookAt(V, [2.6, 4.6, -1]), 0.5)));
      O.setFace(t < tc + 0.35 ? 'fakesmile' : 'nervous'); O.pose(ps(idle(t, 1, 3), { lean: -4 }, track([[tc + 0.3, { turn: -10 }], [tc + 0.65, { turn: 42, tilt: 6 }]], t)));
      if (k === 0) faceCam(cam, lt, [-2.3, 4.85, -1.2], 40, { dist: 6.8, lens: 36, side: -0.8 }); else faceCam(cam, lt, [2.4, 4.64, -1.0], -44, { dist: 6.4, lens: 38, side: 0.8 }); }; },
  // 30 "Hot. Tired. Up all night."
  //   Blocking: three beats on Otis, each a tighter cut: "Hot." he looks at his singed glove (thinking); "Tired." his eyes go up to the sky; "Up all night." it lands (gasp), both hands to his head.
  (S, cam) => { const E = skyDepot(S, { time: 'day', letters: 5 }); const O = otis(S, 'thinking', [2.6, 0, -1.0], -20); const hd = [2.6, 4.64, -1.0];
    return (t, dur) => { E.update(t + 6); const [k, lt] = seg(t, dur, [0.3, 0.58]); const t2 = dur * 0.58; O.setFace(k < 2 ? 'thinking' : t < t2 + 0.3 ? 'stunned' : 'gasp');
      O.pose(ps(idle(t), k === 0 ? { rFwd: 96, rUp: -6, nod: 22, turn: -8 } : k === 1 ? { rFwd: 40, nod: -30, turn: 10 } : hit([[t2, { nod: -20 }], [t2 + 0.3, { nod: 0, rUp: 128, lUp: 128, rFwd: 30, lFwd: 30, bob: 0.1 }]], t)));
      faceCam(cam, lt, hd, -20, { dist: [8.4, 7.2, 6.2][k], lens: [30, 34, 40][k], side: [1.2, -0.8, 0.5][k], push: 0.5 }); }; },
  // 31 "Before I could say it, the sun yawned."
  //   Blocking: (a) Otis spins to Ms. Vesper, finger up, mouth open —; (b) the sun, alone in the blue: eyelids sagging, then a colossal yawn, one little arm coming up to cover it, rays wilting. Camera: (a) quick close, (b) push in on the yawn with a low rumble.
  (S, cam) => { const E = skyWorld(S, { time: 'day' }); const sun = sunBeing(S, {}); sun.face('sleepy'); const O = otis(S, 'gasp', [200, 0, 0], 30); const gnd = new THREE.Mesh(new THREE.BoxGeometry(30, 1, 30), std({ color: 0xa87a48 })); gnd.position.set(200, -0.5, 0); S.add(gnd);
    return (t, dur) => { E.update(t, { speed: 1 }); const [k, lt] = seg(t, dur, [0.36]); const tc = dur * 0.36, ty = tc + (dur - tc) * 0.3; O.pose(ps(idle(t), talk(t, 0.6), hit([[0.05, {}], [0.3, { rUp: 100, rFwd: 40, lean: 8 }]], t)));
      sun.face(t < ty ? 'sleepy' : 'yawn'); const y = sm(t, ty, ty + 0.5); sun.arms(0, y * 105); sun.root.rotation.z = y * 0.1; sun.root.rotation.x = -y * 0.18; sun.squash(-y * 0.25 + Math.sin(t * 2) * 0.02); sun.glow(1 - y * 0.25); sun.update(t, { droop: 0.4 + y * 0.5 });
      if (k === 0) faceCam(cam, lt, [200, 4.64, 0], 30, { dist: 6.6, lens: 36, side: 0.6 }); else { camPath(cam, lt, [3, -1, 27], [1.5, -0.6, 22.5], [0, 0, 0], [0, 0.2, 0], 30); rumble(cam, t, y * 0.8); } }; },
  // 32 "Her eyes closed. At noon. On a Tuesday."
  //   Blocking: (a) the sun fast asleep, a tiny "o" of a mouth, Z's, her glow sagging; (b) the tower clock: both hands on twelve as the light fails; (c) the farmer in the square looks from the clock to the sky and throws up her hands (appalled).
  (S, cam) => { const E = sundialPlaza(S, {}); E.clock(12, 0); const sun = sunBeing(S, {}); sun.root.position.set(0, 120, -100); sun.face('asleep'); const Z = snoreZ(S); const F = farmer(S, 'appalled', [3.4, 0, 2.0], 6), G = gran(S, 'gasp', [-2.6, 0, 1.2], 14);
    return (t, dur) => { E.update(t); const [k, lt] = seg(t, dur, [0.4, 0.72]); const t2 = dur * 0.72; const dk = sm(t, 0, dur * 0.6) * 0.55; E.dark(dk); E.flowers(dk * 1.4); sun.glow(1 - dk); sun.root.rotation.z = Math.sin(t * 1.5) * 0.05; sun.squash(Math.sin(t * 1.9) * 0.03); sun.update(t, { droop: 1, spin: 0.05 }); Z.update(t, [4.5, 124, -96], 6);
      F.pose(ps(idle(t), hit([[t2 + 0.05, { nod: -20 }], [t2 + 0.4, { rUp: 110, lUp: 110, rFwd: 20, lFwd: 20, nod: -28, bob: 0.08 }]], t))); G.pose(ps(idle(t, 1, 2), { nod: -28, rFwd: 118, rUp: -20 }));
      if (k === 0) camPath(cam, lt, [2, 119, -74], [1, 119.4, -78], [0, 120, -100], [0, 120.2, -100], 30); else if (k === 1) camPath(cam, lt, [2, 9, -6], [2.4, 10, -9], [3, 20.5, -30.6], [3, 20.5, -30.6], 44); else faceCam(cam, lt, [3.4, 4.55, 2.0], 6, { dist: 7.4, lens: 32, side: 0.8, up: -0.4, look: 0 }); }; },
];
