// Episode 042 (The Desert Closes at Six) — lines 27–51: the roll, the chase, "Six is six", the vacuum, under the desert, the ocean opens, the second jobs, the sale.
import * as THREE from 'three';
import { POSES, SIT, idle, walk, run, D, camPath as C, seg, hit, track, talk, lookAt, anticipate, pinky, sitOn, cactus42, vac42, car42, bus42, DES42 } from '../../engine/kit.js';
import { lloyd, ranger, earl, ps, ramp, sm, lerp, place, faceCam, hd, allow, hold, hn, lin, sml, shake, rumble, look, face, clamp01, V, W, DP, carry, aim, cw, cidle, cp, cset, herd, burst, veil } from './common.js';
import { DUSK, lug } from './shots_a.js';

const RR = 20;                                  // radius of the rolled-up desert during the chase
const BLUE = { time: 'blue', ground: 'floor', ocean: false };
const SEA = { time: 'blue', ground: 'sea', ocean: true, chair: true };
const CHAIR = [5.5, 3.5, -9.8];                 // lifeguard seat (world, sea mode)
const headW = (A) => { A.root.updateMatrixWorld(true); const p = A.headMesh.getWorldPosition(new THREE.Vector3()); return [p.x, p.y, p.z]; };
// something riding up the face of the roll (th = angle from the contact line, radians)
const ride = (o, xr, R, th, z) => { o.visible = true; o.position.set(xr + R * Math.sin(th), R - R * Math.cos(th), z); o.rotation.z = th + Math.PI; return o.position; };
// Lloyd afloat, hugging the canister
const FLOATP = (t) => ({ rFwd: 74, lFwd: 74, rUp: -16, lUp: -16, rLeg: Math.sin(t * 3) * 14, lLeg: -Math.sin(t * 3) * 14, lean: 6 });
const afloat = (A, Vc, t, x, z, ry, ph = 0) => { const y = -3.05 + Math.sin(t * 1.6 + ph) * 0.16; place(A, x, y, z, ry); const s = Math.sin(ry * D), c = Math.cos(ry * D); if (Vc) { Vc.g.position.set(x + s * 2.0, -0.95 + Math.sin(t * 1.6 + ph + 0.5) * 0.14, z + c * 2.0); Vc.g.rotation.set(0, (ry + 90) * D, Math.sin(t * 1.3) * 0.06); Vc.wand.visible = false; } };
// Earl's shack as a houseboat; Earl sits on the porch edge with a fishing rod
const boat = (E, t, x, z) => { E.shack.visible = true; E.shack.position.set(x, -0.75 + Math.sin(t * 1.2) * 0.14, z); E.shack.rotation.set(Math.sin(t * 0.9) * 0.012, 0, Math.sin(t * 1.1 + 1) * 0.018); };
const porchEarl = (E, f = 'chill', x = -2.4) => { const A = earl(E.shack, f, [x, 0, 3.7], 0); sitOn(A, 0.62); return A; };
function rod(E, x = -1.3) { const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: 0x6a4a2a, roughness: 0.7 }); const r = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.09, 8, 6), m); r.position.set(0, 2.2, 3.2); r.rotation.x = 0.96; r.castShadow = true; g.add(r); const ln = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 4.4, 4), new THREE.MeshBasicMaterial({ color: 0xe8e8e8 })); ln.position.set(0, 2.3, 6.5); g.add(ln); const b = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), new THREE.MeshStandardMaterial({ color: 0xe8402a, roughness: 0.4 })); b.position.set(0, 0.2, 6.5); g.add(b); g.position.set(x, 1.9, 4.6); E.shack.add(g); return { g, b }; }
const FISH = { ...SIT, rFwd: 58, lFwd: 58, rUp: -18, lUp: -18 };

export const SHOTS_B = [
  // 27 — The whole desert was rolling up, like a rug.
  //   Blocking: the rolled-up desert — burlap underside out, forty studs high, as wide as the horizon — comes down the road in a wall of dust with the sun behind it; a tiny Lloyd runs ahead of it toward us.
  //   Camera: on the ground, low angle looking west, slow rise, lens 18 (scale shot, shot into the sun).
  (S, cam) => { const E = W(S, cam, { ...DUSK, at: [-80, 0], area: 90 }); const L = lloyd(S, 'terror', [-100, 0, 1], 90); const Vc = vac42(S);
    return (t, d) => { E.update(t * 1.4); const x = -104 + t * 14.5; E.roll(-168 + t * 15, RR); place(L, x, 0, 1, 90); L.pose(lug(t, 1.9)); carry(Vc, L); E.focus(x, 0); E.key(x + 8, 4, 5, 1.6);
      C(cam, t / d, [-58, 0.8, 7], [-56, 1.8, 7.5], [-110, 17, 0], [-104, 19, 0], 18); rumble(cam, t, 0.8); }; },
  // 28 — The dunes, the road, my car. All of it.
  //   Blocking: (a) the bus shelter goes up the face of the roll and over; (b) the mustard wagon, LLOYD'S VACUUMS sign and all, rides up after it; (c) Lloyd, running, looks back — and wishes he hadn't.
  //   Camera: (a)(b) low 3/4 on the roll face, tilting up with the object, lens 24 / 28; (c) front tracking close-up, lens 34.
  (S, cam) => { const E = W(S, cam, { ...DUSK, at: [-80, 0], area: 90 }); const car = car42(S); const L = lloyd(S, 'terror', [-70, 0, 1], 90); const Vc = vac42(S);
    return (t, d) => { const [k, q] = seg(t, d, [0.33, 0.66]); E.update(t * 1.4); const xr = -112 + t * 8; E.roll(xr, RR); const x = -70 + t * 14.5;
      const p0 = ride(E.stop, xr, RR, 1.0 + t * 1.5, -9); const p1 = ride(car.g, xr, RR, 1.15 + (t - d * 0.33) * 1.75, 1.5); car.g.visible = k === 1; E.stop.visible = k === 0; if (k === 2) { E.stop.visible = false; E.roll(x - 34, RR); }
      place(L, x, 0, 1, 90); L.pose(ps(lug(t, 1.9), { turn: hn([[d * 0.66, 0], [d * 0.8, -78], [d * 0.95, 0]], t) })); carry(Vc, L); face(L, t, [[0, 'frazzled'], [d * 0.8, 'terror']]); L.root.visible = Vc.g.visible = k === 2; E.key(x + 8, 4, 5, 1.6); E.focus(k === 2 ? x : xr + 20, 0);
      if (k === 0) C(cam, q, [xr + 52, 2.2, 22], [xr + 50, 3.4, 21], [p0.x, p0.y + 2, -9], [p0.x, p0.y + 2, -9], 24); else if (k === 1) C(cam, q, [xr + 50, 2, 22], [xr + 48, 3, 21], [p1.x, p1.y + 1, 1.5], [p1.x, p1.y + 1, 1.5], 26); else C(cam, q, [x + 9.5, 3.6, 3.8], [x + 9, 3.8, 3.6], [x, 4.5, 1], [x, 4.5, 1], 34); rumble(cam, t, 0.7); }; },
  // 29 — I have never run so fast in my life.
  //   Blocking: Lloyd flat out straight at the lens, knees high, tie over his shoulder; the roll fills everything behind him.
  //   Camera: low front tracking, slightly wide, the roll towering, lens 22.
  (S, cam) => { const E = W(S, cam, { ...DUSK, at: [-70, 0], area: 90 }); const L = lloyd(S, 'yell', [-70, 0, 1], 90); const Vc = vac42(S);
    return (t, d) => { E.update(t * 1.4); const x = -82 + t * 15; E.roll(x - 30 + t * 1.5, RR); place(L, x, 0, 1, 90); L.pose(ps(lug(t, 2.1), { lean: 6 })); carry(Vc, L); E.focus(x, 0); E.key(x + 8, 4, 4, 1.8);
      C(cam, t / d, [x + 9, 1.6, 3.2], [x + 8.2, 1.9, 3.0], [x, 5.0, 1], [x, 5.4, 1], 22); rumble(cam, t, 1); }; },
  // 30 — One minute left, and I could see the gate!
  //   Blocking: (a) from behind Lloyd: the road, the gate with its lanterns lit, the last cactuses filing out under the barrier; (b) long lens on the gate: the ranger beside the barrier, tiny, not moving.
  //   Camera: (a) behind and above, tracking, lens 24; (b) lens 50, slow push.
  (S, cam) => { const E = W(S, cam, { ...DUSK, at: [-40, 0], area: 90 }); const L = lloyd(S, 'determined', [-70, 0, 1], 90); const Vc = vac42(S); const R = ranger(S, 'stern', [2.4, 0, 6.4], -90); const H = herd(S, 4, { seed: 21 });
    return (t, d) => { const [k, q] = seg(t, d, [0.52]); E.update(t); const x = -84 + t * 15; place(L, x, 0, 1, 90); L.pose(ps(lug(t, 1.9), { lUp: 30 })); carry(Vc, L); E.bar(0.8); H.forEach((P, i) => { cset(P, -10 + i * 5.5 + t * 4, [-2, 2, -1, 1.6][i], 90); P.pose(cp(cw(t, 1.2, P.ph), cidle(t, P.ph))); });
      R.pose(ps(idle(t), { lFwd: 96, lUp: -32, nod: 20 })); E.focus(k ? 0 : x + 20, 0); E.key(0, 6, 9, 1.6, 1);
      if (k === 0) C(cam, q, [x - 11, 6.4, 4.6], [x - 10, 6.0, 4.2], [x + 30, 4, 0], [x + 34, 4.5, 0], 24); else C(cam, q, [-74, 4.4, 5.2], [-70, 4.5, 5.0], [0, 6.5, 1], [0, 6.8, 1], 50); rumble(cam, t, 0.5); }; },
  // 31 — The ranger was looking at her watch.
  //   Blocking: the ranger under the lantern, wrist up, eyes on the second hand; she glances up at the thing coming, then back at the watch.
  //   Camera: 3/4 close-up, slow push, lens 38.
  (S, cam) => { const E = W(S, cam, { ...DUSK, at: [2, 4] }); const R = ranger(S, 'stern', [2.4, 0, 5.6], -90); E.bar(0.8); E.key(-4, 6, 4, 1.4);
    return (t, d) => { E.update(t); R.pose(ps(idle(t, 0.6), { lFwd: 98, lUp: -32 }, sml([[0, 0], [d * 0.45, 0], [d * 0.6, 1], [d * 0.85, 0]], t) > 0.5 ? { nod: -4 } : { nod: 22 })); face(R, t, [[0, 'stern'], [d * 0.5, 'eyebrow'], [d * 0.85, 'flat']]);
      faceCam(cam, t / d, hd(R), -122, { lens: 38, side: -0.3, dist: 6.6 }); }; },
  // 32 — "Hold the gate!" I yelled.
  //   Blocking: Lloyd, still sprinting, throws his free arm up and bellows; dust and the roll right behind his shoulders.
  //   Camera: tight front tracking close-up, lens 36.
  (S, cam) => { const E = W(S, cam, { ...DUSK, at: [-40, 0], area: 90 }); const L = lloyd(S, 'yell', [-50, 0, 1], 90); const Vc = vac42(S);
    return (t, d) => { E.update(t * 1.4); const x = -56 + t * 15; E.roll(x - 27 + t, RR); place(L, x, 0, 1, 90); L.pose(ps(lug(t, 2.0), talk(t), hit([[0, { lUp: 40 }], [0.3, { lUp: 150, lFwd: 20 }], [d, { lUp: 140, lFwd: 20 }]], t), { lUp: Math.sin(t * 14) * 10 })); carry(Vc, L); E.focus(x, 0); E.key(x + 8, 5, 4, 1.8);
      C(cam, t / d, [x + 8.6, 4.2, 3.4], [x + 8.0, 4.4, 3.2], [x, 4.7, 1], [x, 4.7, 1], 36); rumble(cam, t, 0.9); }; },
  // 33 — "Six is six," she said.
  //   Blocking: the ranger, deadpan, lets her arm drop — and the striped barrier comes down across the road with a bounce.
  //   Camera: medium from inside the gate, the barrier swinging through frame, lens 30.
  (S, cam) => { const E = W(S, cam, { ...DUSK, at: [2, 4] }); const R = ranger(S, 'flat', [2.4, 0, 5.6], -90); E.key(-4, 6, 4, 1.4);
    return (t, d) => { E.update(t); E.bar(hn([[0.35, 0.8], [0.8, 0], [0.95, 0.06], [1.1, 0]], t)); R.pose(ps(idle(t, 0.6), talk(t, 0.8), hit([[0, { lFwd: 98, lUp: -32, nod: 12 }], [0.4, { lFwd: 0, lUp: 0, nod: 0 }], [d, { rUp: 0 }]], t))); face(R, t, [[0, 'flat'], [d * 0.7, 'stern']]);
      faceCam(cam, t / d, hd(R), -118, { lens: 30, side: -0.9, dist: 8.2, up: 0.5 }); }; },
  // 34 — So I pointed my vacuum at it.
  //   Blocking: Lloyd skids to a stop, drops the canister, spins round and levels the wand at a wall of rolled-up desert forty studs high.
  //   Camera: low from the south side, Lloyd small at the right, the roll filling the left of frame, lens 18 (scale shot).
  (S, cam) => { const E = W(S, cam, { ...DUSK, at: [-30, 0], area: 90 }); const L = lloyd(S, 'determined', [-26, 0, 0], 90); const Vc = vac42(S); const sk = burst(S, 12);
    return (t, d) => { E.update(t * 1.4); E.roll(-92 + t * 12, RR); const stop = sml([[0, 0], [0.45, 1]], t), tu = hn([[0.4, 0], [0.8, 1]], t); place(L, -33 + stop * 7, 0, 0, 90 - tu * 180);
      L.pose(ps(stop < 0.98 ? { ...lug(t, 1.6), lean: -14 } : idle(t), { rFwd: tu * 88, rUp: tu * 4, lLeg: tu * -14, rLeg: tu * 14, lean: tu * 4 })); L.root.updateMatrixWorld(true); sk([-27, 0.3, 0], ramp(t, 0.2, 0.9), { s: 0.45, up: 1.2 });
      if (tu < 0.3) carry(Vc, L); else { Vc.g.position.set(-24.2, 0, 2.4); Vc.g.rotation.y = -1.9; aim(Vc, L, -90, 8); Vc.hose(Vc.nose(), pinky(L, 'R'), 0.4); } face(L, t, [[0, 'terror'], [0.6, 'determined']]); E.key(-22, 4, 10, 1.6);
      C(cam, t / d, [-17, 1.2, 13.5], [-18, 1.6, 12.5], [-36, 8, 0], [-38, 10, 0], 18); rumble(cam, t, 0.8); }; },
  // 35 — Thirty years of sales training. It did nothing.
  //   Blocking: (a) Lloyd behind the wand, jaw set, tie whipping, a few grains of sand rattling up the nozzle; (b) his face as the shadow of the roll climbs over it — the resolve drains out.
  //   Camera: (a) 3/4 close past the nozzle, lens 32; (b) straight close-up, slow push, lens 44.
  (S, cam) => { const E = W(S, cam, { ...DUSK, at: [-26, 0], area: 60 }); const L = lloyd(S, 'determined', [-26, 0, 0], -90); const Vc = vac42(S); Vc.g.position.set(-24.2, 0, 2.4); Vc.g.rotation.y = -1.9; const gr = burst(S, 10, 0xf0d098, 0.9); const K = E.key(-31, 5, 5, 1.6); const s0 = E.sun.intensity;
    return (t, d) => { const [k, q] = seg(t, d, [0.48]); E.update(t * 1.4); E.roll(-70 + t * 5, RR); const dk = sm(t, d * 0.55, d * 0.95); E.sun.intensity = s0 * (1 - dk * 0.92); K.intensity = 13 * 1.6 * (1 - dk * 0.6);
      L.pose(ps(idle(t, 0.6), { rFwd: 88, rUp: 4, lLeg: -14, rLeg: 14, lean: 4, bob: Math.sin(t * 40) * 0.015 })); L.root.updateMatrixWorld(true); aim(Vc, L, -90, 8); Vc.hose(Vc.nose(), pinky(L, 'R'), 0.4); gr([-32.4, 4.0, 0], 1 - ((t * 1.6) % 1), { s: 0.22, up: 1.2, spread: 2.2 }); face(L, t, [[0, 'determined'], [d * 0.62, 'worried'], [d * 0.82, 'flat']]);
      if (k === 0) C(cam, q, [-33.5, 4.0, 5.4], [-33, 4.2, 5.0], [-27, 4.4, 0], [-26.6, 4.5, 0], 32); else faceCam(cam, q, hd(L), -90, { lens: 44, side: 2.2, dist: 6.8 }); rumble(cam, t, 0.5 + dk); }; },
  // 36 — Six o'clock. The desert rolled right over me.   (also the HOOK, from 0.6 s at 0.55× speed)
  //   Blocking: Lloyd, wand up, facing the roll; at the last second he spins toward us, arms over his head, and the rolled-up desert comes down over him, over the canister, over the lens. Black.
  //   Camera: on the ground just beyond him, looking up the face of the roll, lens 18.
  (S, cam) => { const E = W(S, cam, { ...DUSK, at: [-26, 0], area: 60 }); const L = lloyd(S, 'determined', [-26, 0, 0], -90); const Vc = vac42(S); Vc.g.position.set(-23.6, 0, 3.0); Vc.g.rotation.y = -1.9; const vl = veil(S); const K = E.key(-18, 3, 5, 1.8); const s0 = E.sun.intensity;
    return (t, d) => { E.update(t * 1.4); const xr = -72 + t * 15.4; E.roll(xr, RR); const tu = hn([[0.75, 0], [1.15, 1]], t), dk = sm(t, 1.2, 2.2); E.sun.intensity = s0 * (1 - dk * 0.9); K.intensity = 13 * 1.8 * (1 - dk * 0.5);
      place(L, -26, 0, 0, -90 + tu * 160); L.pose(ps(idle(t), anticipate(t, 0.75), tu < 0.5 ? { rFwd: 88, rUp: 4 } : hit([[1.0, { rUp: 40, lUp: 40 }], [1.3, { rUp: 152, lUp: 152, lean: 10, nod: 22, bob: -0.25, rLeg: 14, lLeg: -10 }], [d, { rUp: 156, lUp: 156, lean: 12, nod: 26, bob: -0.3, rLeg: 14, lLeg: -10 }]], t))); L.root.updateMatrixWorld(true);
      if (tu < 0.5) { aim(Vc, L, -90, 24); Vc.hose(Vc.nose(), pinky(L, 'R'), 0.4); } else { Vc.wand.visible = true; Vc.wand.position.set(-27.6, 0.3, 2.0); Vc.wand.rotation.set(0, -2.2, 0); Vc.hose(Vc.nose(), [-27.6, 0.3, 2.0], 0.1); } face(L, t, [[0, 'determined'], [0.8, 'terror'], [1.5, 'wince']]);
      const gone = xr > -26 - 14.5; L.root.visible = !gone; Vc.g.visible = xr < -23.6 - 9; Vc.wand.visible = Vc.wand.visible && !gone;
      C(cam, t / d, [-13.6, 0.9, 4.2], [-12.6, 1.0, 4.4], [-28, 4.6, 0], [-30, 10.5, 0], 18); rumble(cam, t, 0.6 + t * 0.5); vl(cam, sm(t, d - 0.5, d - 0.15)); }; },
  // 37 — It was dark, and quiet, and a little damp.
  //   Blocking: black. Then the last blue light: Lloyd exactly as he was — arms over his head, eyes screwed shut — on a floor of wet ripples. One eye opens. A drip.
  //   Camera: close-up, very slow push, lens 38.
  (S, cam) => { const E = W(S, cam, { ...BLUE, at: [-60, 0] }); const L = lloyd(S, 'wince', [-60, 0, 0], 72); const vl = veil(S); E.key(-52, 5, 5, 1.0); S.userData.creep = 0.5;
    return (t, d) => { E.update(t); const lo = sm(t, 1.5, 2.6); L.pose(ps(idle(t, 0.5), { rUp: 156 - lo * 110, lUp: 156 - lo * 120, lean: 12 - lo * 10, nod: 26 - lo * 24, bob: -0.3 + lo * 0.3, turn: sml([[1.7, 0], [2.2, -26], [2.8, 22]], t) })); face(L, t, [[0, 'wince'], [1.2, 'suspicious'], [2.2, 'blank']]);
      faceCam(cam, t / d, hd(L, -0.3), 72, { lens: 38, side: 0.5, dist: 7.4, push: 0.6 }); vl(cam, 1 - sm(t, 0.15, 1.3)); }; },
  // 38 — I wasn't squashed. I was standing on the floor underneath.
  //   Blocking: (a) Lloyd pats his chest, his arms, his hat-less head: all there; taps the wet floor with a shoe. (b) a speck of a man on an endless dark sea floor — shells, an anchor, puddles full of sky — and beyond the gate, the whole desert, rolled up like a rug.
  //   Camera: (a) medium, lens 28; (b) high wide pulling back, lens 18 (scale shot).
  (S, cam) => { const E = W(S, cam, { ...BLUE, at: [-60, 0], area: 90 }); const L = lloyd(S, 'blank', [-60, 0, 0], 60); E.roll(42, 17); E.key(-52, 5, 6, 1.0); E.key(2, 8, 10, 1.5, 1); const sp = burst(S, 8, 0xc8e0e8, 0.7); S.userData.creep = -1;
    return (t, d) => { const [k, q] = seg(t, d, [0.42]); E.update(t); E.focus(k ? -30 : -60, 0); L.pose(ps(idle(t), k === 0 ? { rFwd: 60 + Math.sin(t * 9) * 26, lFwd: 60 - Math.sin(t * 9) * 26, rUp: -24, lUp: -24, nod: 20 } : { rUp: 30, lUp: 30, nod: -8, turn: Math.sin(t * 1.5) * 50 })); face(L, t, [[0, 'blank'], [d * 0.3, 'relieved'], [d * 0.5, 'whoa']]); sp([-59.4, 0.2, 0.8], ramp(t, 0.9, 1.4), { s: 0.25, up: 1, spread: 1 });
      if (k === 0) C(cam, q, [-52.5, 3.4, 5.6], [-53, 3.6, 5.2], [-60, 3.7, 0], [-60, 3.8, 0], 28); else C(cam, q, [-88, 12, 44], [-100, 24, 60], [-30, 7, 0], [-26, 9, 0], 18); }; },
  // 39 — Then I heard the water.
  //   Blocking: Lloyd turns toward the west. A white line of foam comes across the floor faster than a man can run, passes his ankles, and the puddles join up.
  //   Camera: low medium, pan with the foam line as it passes, lens 24.
  (S, cam) => { const E = W(S, cam, { ...BLUE, at: [-60, 0], area: 70 }); const L = lloyd(S, 'worried', [-60, 0, 0], 60); const foam = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.7, 900), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x8ab8c8, emissiveIntensity: 0.6, roughness: 0.6 })); S.add(foam); const sp = burst(S, 14, 0xe8f6fa, 0.8); E.key(-52, 5, 6, 1.0);
    return (t, d) => { E.update(t); const fx = -150 + t * 110; foam.position.set(fx, 0.3, 0); const h = fx > -60 ? Math.min(0.75, (fx + 60) / 60) : -0.4; E.sea(h); E.seaP.position.x = -300; const tu = sm(t, 0.15, 0.55); place(L, -60, 0, 0, 60 - tu * 120);
      L.pose(ps(idle(t), hit([[0.8, {}], [1.0, { rUp: 50, lUp: 50, bob: 0.3 }], [d, { rUp: 40, lUp: 40 }]], t))); face(L, t, [[0, 'worried'], [0.8, 'gasp']]); sp([-60, 0.4, 0], ramp(fx, -62, -10), { s: 0.5, up: 3, spread: 2.2 });
      C(cam, t / d, [-51, 1.3, 9], [-51.6, 1.6, 8.4], [-64, 2.6, 0], [-58, 2.8, 0], 24); }; },
  // 40 — Because at six, the desert closes.
  //   Blocking: (a) the ranger, ankle-deep, hauls once on a rope without looking at it; (b) above her both boards spin on their hinges: THE DESERT / OPEN 6 AM – 6 PM … comes up THE OCEAN / OPEN 6 PM – 6 AM. Behind the gate, the rolled-up desert.
  //   Camera: (a) close-up, lens 36; (b) low angle up at the signs, lens 26.
  (S, cam) => { const E = W(S, cam, { ...BLUE, at: [0, 4] }); const R = ranger(S, 'stern', [-3, 0, 5.8], -70); E.roll(42, 17); E.sea(0.7); E.key(-9, 6, 8, 1.2); E.key(-8, 12, 2, 2.2, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.4]); E.update(t); E.flip(sm(t, d * 0.42, d * 0.78)); R.pose(ps(idle(t, 0.6), hit([[0, { rUp: 150, rFwd: 20 }], [0.35, { rUp: 150, rFwd: 20 }], [0.7, { rUp: 40, rFwd: 40, lean: 6 }], [d, { rUp: 20 }]], t), anticipate(t, 0.4))); face(R, t, [[0, 'stern'], [d * 0.36, 'smug']]);
      if (k === 0) faceCam(cam, q, hd(R), -70, { lens: 36, side: 0.4, dist: 6.6 }); else C(cam, q, [-15, 2.2, 5], [-14, 2.6, 4.6], [0, 11, 0.5], [0, 11.4, 0.5], 26); }; },
  // 41 — And at six oh one, the ocean opens.
  //   Blocking: the water comes up — over the floor, over Lloyd's knees, his tie; he bobs up hugging the canister as the buttes turn into islands and the last of the sun lies down on the sea.
  //   Camera: crane rising with the water, looking west into the afterglow, lens 20 (scale shot, shot into the sun).
  (S, cam) => { const E = W(S, cam, { ...BLUE, ocean: true, at: [-30, 0], area: 80 }); const L = lloyd(S, 'gasp', [-30, 0, 2], 78); const Vc = vac42(S); E.booth.visible = false; E.key(-22, 6, 6, 1.1); S.userData.creep = -1;
    return (t, d) => { E.update(t); const h = 0.7 + sml([[0, 0], [d * 0.85, 1]], t) * 5.6; E.sea(h); const fl = Math.max(0, h - 3.05) + (h > 3.05 ? Math.sin(t * 1.8) * 0.15 : 0); place(L, -30, fl, 2, 78);
      L.pose(ps(idle(t), h > 2.6 ? { rFwd: 74, lFwd: 74, rUp: -16, lUp: -16 } : { rUp: 40 + h * 20, lUp: 40 + h * 20 })); Vc.g.position.set(-28.1, Math.max(0, h - 1.0), 2.5); Vc.g.rotation.y = 2.9; Vc.wand.visible = false; face(L, t, [[0, 'gasp'], [d * 0.5, 'frazzled'], [d * 0.85, 'unimpressed']]);
      C(cam, t / d, [-17, 2.4 + h, 6.5], [-13, 4.5 + h, 8], [-34, 3 + h * 0.8, 0], [-40, 2 + h, 0], 20); }; },
  // 42 — The ranger flipped the sign, and put on a lifeguard hat.
  //   Blocking: the ranger up on a white lifeguard chair beside the gate (THE OCEAN); one hand goes to her ranger hat — and comes away from a red lifeguard cap. She looks out over her ocean.
  //   Camera: low from the water, slow rise, lens 22.
  (S, cam) => { const E = W(S, cam, { ...SEA, at: [4, -4] }); const R1 = ranger(S, 'stern', [CHAIR[0], 0, CHAIR[2]], 14), R2 = ranger(S, 'smug', [CHAIR[0], 0, CHAIR[2]], 14, true); sitOn(R1, CHAIR[1] + 0.075); sitOn(R2, CHAIR[1] + 0.075); E.key(10, 7, 0, 1.2); E.key(8, 9, 4, 1.4, 1);
    return (t, d) => { E.update(t); const sw = t > d * 0.5; R1.root.visible = !sw; R2.root.visible = sw; const p = ps(SIT, idle(t, 0.5), anticipate(t, d * 0.36), hit([[d * 0.3, { rUp: 10 }], [d * 0.5, { rUp: 150, rFwd: 30, nod: 8 }], [d * 0.72, { rUp: 16, rFwd: 0 }], [d, { rUp: 12 }]], t), { turn: sml([[d * 0.7, 0], [d, -40]], t) }); R1.pose(p); R2.pose(p);
      C(cam, t / d, [12.2, 1.4, 2.4], [11.4, 2.2, 1.8], [5.0, 6.6, -9.0], [5.0, 6.9, -9.0], 28); }; },
  // 43 — The cactuses came back as seaweed. It's their second job.
  //   Blocking: (a) a row of cactuses up to their arms in the sea, snorkels on, swaying together like kelp in a current; (b) one of them in close-up behind its mask: sways, blinks, looks at us, keeps swaying.
  //   Camera: (a) low tracking wide along the row, lens 24; (b) close-up, lens 40.
  (S, cam) => { const E = W(S, cam, { ...SEA, at: [-26, 0] }); const H = herd(S, 13, { seed: 33, snorkel: true, items: false, hmin: 5.4, hmax: 7.8 }); const pos = H.map((P, i) => [-28 + ((i * 37) % 11 - 5) * 1.2, 7 - i * 3.1]); pos[0] = [-12, 5]; E.key(-10, 4, 14, 1.6); E.key(-27, 7, 16, 2.6, 1).distance = 80;
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); H.forEach((P, i) => { cset(P, pos[i][0], pos[i][1], i === 0 ? 10 : (i % 3 - 1) * 14, -3.3 + Math.sin(t * 1.5 + pos[i][0] * 0.2) * 0.12); const s = Math.sin(t * 2.2 + pos[i][0] * 0.16); P.pose({ sway: s * 13, aR: -s * 18, aL: s * 18, look: i === 0 && k ? [sml([[d * 0.5, -0.8], [d * 0.72, 0]], t), 0] : [s * 0.5, 0], blink: ((t * 0.5 + i * 0.3) % 1) < 0.06 || (i === 0 && Math.abs(t - d * 0.8) < 0.07) ? 1 : 0 }); });
      if (k === 0) C(cam, q, [-25.5, 1.3, 20], [-27, 1.8, 17.5], [-28, 2.6, -6], [-28, 2.8, -6], 24); else { const e = H[0].eye(); C(cam, q, [e.x + 1.6, e.y + 0.6, e.z + 7.8], [e.x + 1.3, e.y + 0.5, e.z + 7.1], [e.x + 0.2, e.y + 0.15, e.z], [e.x + 0.2, e.y + 0.15, e.z], 40); } }; },
  // 44 — Earl floated by in his house, fishing.
  //   Blocking: the shack, NO SALESMEN sign and all, drifts across frame as a houseboat, lamp lit; Earl sits on the edge of the porch with a rod, boots over the water. Lloyd (foreground, back to us) turns his head to watch it go by.
  //   Camera: low wide from the water, drifting with the shack, lens 22.
  (S, cam) => { const E = W(S, cam, { ...SEA, at: [-26, -2], area: 60 }); const A = porchEarl(E, 'chill'); const rd = rod(E, -3.7); const L = lloyd(S, 'unimpressed', [-13, 0, 7], -150); const Vc = vac42(S); E.key(-22, 5, 8, 1.2);
    return (t, d) => { E.update(t); const x = -40 + t * 4.2; boat(E, t, x, -7); A.pose(ps(FISH, idle(t, 0.6), { rFwd: Math.sin(t * 2.2) * 5, lFwd: Math.sin(t * 2.2) * 5 })); rd.b.position.y = 0.25 + Math.sin(t * 5) * 0.12; afloat(L, Vc, t, -14, 7, -150); L.pose(ps(FLOATP(t), look(lookAt(L, [x, 3, -3]), 0.9))); E.focus(x + 6, 0);
      C(cam, t / d, [-7, 1.8, 19], [-9, 2.2, 18], [x + 4, 3.6, -4], [x + 5, 3.8, -4], 22); }; },
  // 45 — "Evening, Lloyd," he said. He knew. They all knew.
  //   Blocking: (a) Earl touches two fingers to his goggles without looking up from his float; (b) Lloyd in the water looks from Earl to the ranger to the cactuses, and gives up.
  //   Camera: (a) close-up on Earl, lens 36; (b) close-up on Lloyd at water level, lens 38.
  (S, cam) => { const E = W(S, cam, { ...SEA, at: [-22, 0], area: 60 }); const A = porchEarl(E, 'chill'); const rd = rod(E, -3.7); const L = lloyd(S, 'unimpressed', [-13, 0, 7], -150); const Vc = vac42(S); E.key(-22, 5, 8, 1.2); E.key(-12, 4, 2, 0.9, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.42]); E.update(t); boat(E, t, -28 + t * 1.2, -7); A.pose(ps(FISH, idle(t, 0.6), talk(t, 0.8), hit([[0.2, {}], [0.5, { rFwd: 60, rUp: 18, nod: 6 }], [0.9, { rFwd: 0, rUp: 0 }]], t))); face(A, t, [[0, 'chill'], [d * 0.3, 'smug']]);
      afloat(L, Vc, t, -14, 7, -150); L.pose(ps(FLOATP(t), { turn: sml([[d * 0.42, 30], [d * 0.62, -40], [d * 0.8, 50], [d * 0.95, 0]], t) })); face(L, t, [[0, 'unimpressed'], [d * 0.62, 'eyebrow'], [d * 0.84, 'flat']]);
      if (k === 0) faceCam(cam, q, headW(A), 14, { lens: 36, side: 0.3, dist: 6.8, look: -0.1 }); else faceCam(cam, q, hd(L), -128, { lens: 38, side: -0.2, dist: 6.6, up: 0.5, look: -0.5 }); }; },
  // 46 — My car is under forty feet of water.
  //   Blocking: the mustard wagon on the sea bed, bonnet up, bubbles rising from the engine, a fish swimming in one window and out the other; LLOYD'S VACUUMS · WE SUCK still on the roof.
  //   Camera: drifting down toward it through the light shafts, lens 24.
  (S, cam) => { const E = DP(S, cam); const car = car42(S); car.g.position.set(0, 0.2, -9); car.g.rotation.set(0, 0.55, 0.07); car.hood(0.8); const H = herd(S, 5, { seed: 40, weed: true, snorkel: true, items: false }); const bb = burst(S, 10, 0xd8f8ff, 0.6); E.key(6, 7, 2, 1.3); S.userData.faceFill = false;
    return (t, d) => { E.update(t + 3); H.forEach((P, i) => { cset(P, [-11, 10, -15, 14, -6][i], [-13, -16, -6, -9, -20][i], 0); const s = Math.sin(t * 2 + i); P.pose({ sway: s * 12, aR: -s * 16, aL: s * 16, look: [0, 0] }); }); bb([3.6, 4, -6.8], (t * 0.8) % 1, { s: 0.3, up: 7, spread: 0.9 });
      C(cam, t / d, [10, 9.5, 9], [8.5, 6.5, 7], [0.5, 4, -8], [0.5, 3.6, -8], 24); }; },
  // 47 — The ranger says I can pick it up at six.
  //   Blocking: (a) the lifeguard-ranger leans down from her chair and points one thumb at the water under him, then taps her watch; (b) Lloyd looks up at her from the sea.
  //   Camera: (a) low angle up at the chair, lens 30; (b) high angle down on Lloyd, lens 34.
  (S, cam) => { const E = W(S, cam, { ...SEA, at: [2, -4] }); const R = ranger(S, 'smug', [CHAIR[0], 0, CHAIR[2]], 30, true); sitOn(R, CHAIR[1] + 0.075); const L = lloyd(S, 'eyebrow', [9, 0, 0.5], -160); const Vc = vac42(S); E.key(8, 8, 2, 1.8); E.key(7, 8, -3, 0.5, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.update(t); R.pose(ps(SIT, idle(t, 0.5), { lean: 14, nod: 16, turn: 10 }, hit([[0.1, {}], [0.4, { rFwd: 50, rUp: 20 }], [d * 0.32, { rFwd: 50, rUp: 20 }], [d * 0.42, { rFwd: 0, rUp: 0, lFwd: 96, lUp: -32 }], [d, { lFwd: 96, lUp: -32 }]], t)));
      afloat(L, Vc, t, 9, 0.5, -160); L.pose(ps(FLOATP(t), { nod: -22 })); face(L, t, [[0, 'eyebrow'], [d * 0.8, 'unimpressed']]); L.root.visible = Vc.g.visible = k === 1;
      if (k === 0) C(cam, q, [9.5, 1.4, 2.6], [9.2, 1.8, 2.0], [5.4, 7.2, -9.6], [5.4, 7.4, -9.6], 30); else C(cam, q, [6.9, 6.0, -6.2], [7.1, 5.8, -5.6], [9, 1.3, 0.3], [9, 1.4, 0.3], 34); }; },
  // 48 — In the morning.
  //   Blocking: Lloyd, nose just above the water, stares at nothing. A small wave slaps him in the moustache. He doesn't react.
  //   Camera: tight close-up at water level, lens 44.
  (S, cam) => { const E = W(S, cam, { ...SEA, at: [-2, 0] }); const L = lloyd(S, 'flat', [-14, 0, 7], 34); const Vc = vac42(S); const sp = burst(S, 8, 0xe8f6fa, 0.8); E.key(-10, 4, 15, 1.2);
    return (t, d) => { E.update(t); afloat(L, Vc, t, -14, 7, 34); Vc.g.visible = false; L.pose(ps(FLOATP(t), { rFwd: -30, lFwd: -30 })); sp([-13.4, 0.4, 8.1], ramp(t, 0.55, 1.0), { s: 0.3, up: 1.6, spread: 1.2 });
      faceCam(cam, t / d, hd(L, -0.2), 34, { lens: 44, side: 0.2, dist: 6.4, up: 0.1, look: -0.2, push: 0.5 }); }; },
  // 49 — So now I'm floating on a vacuum cleaner.
  //   Blocking: one small man and one red vacuum cleaner in the middle of an ocean that was a desert twenty minutes ago; island buttes, the afterglow, nothing else.
  //   Camera: high wide rising straight up and back, looking west, lens 18 (scale shot).
  (S, cam) => { const E = W(S, cam, { ...SEA, at: [-20, 0], area: 80 }); const L = lloyd(S, 'flat', [-30, 0, 2], 60); const Vc = vac42(S); E.gate.visible = false; E.chair.visible = false; S.userData.creep = -1;
    return (t, d) => { E.update(t); afloat(L, Vc, t, -30, 2, 60); L.pose(FLOATP(t)); C(cam, t / d, [-12, 6, 11], [-2, 15, 17], [-34, 0.5, 0], [-42, 3, -2], 18); }; },
  // 50 — "Hang on," said Earl. "It floats?"
  //   Blocking: (a) the houseboat has stopped beside Lloyd; Earl leans out over his boots and points the rod hand at the vacuum; (b) Earl's eyebrow goes up — and then the look of a man who has finally seen a feature he needs.
  //   Camera: (a) two-shot from the water, lens 24; (b) close-up on Earl, push, lens 38.
  (S, cam) => { const E = W(S, cam, { ...SEA, at: [-20, 0], area: 60 }); const A = porchEarl(E, 'eyebrow'); const L = lloyd(S, 'flat', [-13.4, 0, 3.4], -110); const Vc = vac42(S); E.key(-16, 5, 10, 1.3); E.key(-22, 5, 4, 1.0, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.42]); E.update(t); boat(E, t, -20, -6); A.pose(ps(SIT, idle(t, 0.6), talk(t), hit([[0, { lean: 0 }], [0.4, { lean: 20, rFwd: 66, rUp: 24, nod: -4 }], [d, { lean: 22, rFwd: 62, rUp: 24 }]], t), { rFwd: Math.sin(t * 11) * 3 })); face(A, t, [[0, 'eyebrow'], [d * 0.55, 'ooh'], [d * 0.8, 'sparkle']]);
      afloat(L, Vc, t, -13.4, 3.4, -110); L.pose(ps(FLOATP(t), look(lookAt(L, headW(A)), 0.8))); face(L, t, [[0, 'flat'], [d * 0.6, 'eyebrow']]);
      if (k === 0) C(cam, q, [-11, 2.0, 15], [-11.6, 2.2, 14], [-18.6, 2.6, 0], [-18.8, 2.7, 0], 24); else { const h = headW(A); C(cam, q, [h[0] + 2.4, h[1] + 0.3, h[2] + 7.6], [h[0] + 2.1, h[1] + 0.3, h[2] + 6.6], [h[0], h[1] - 0.2, h[2]], [h[0], h[1] - 0.2, h[2]], 38); } }; },
  // 51 — I finally made the sale.
  //   Blocking: Lloyd, dripping, sits on the porch edge next to Earl, who has the vacuum on his knees like a prize marrow; Lloyd pumps one fist, small and private, and grins at the sunset.
  //   Camera: medium two-shot from the water pushing in to Lloyd, lens 26 → 30.
  (S, cam) => { const E = W(S, cam, { ...SEA, at: [-20, 0], area: 60 }); const A = porchEarl(E, 'happy', -3.0); const L = lloyd(E.shack, 'happy', [2.6, 0, 3.7], 0); sitOn(L, 0.6); const Vc = vac42(S); Vc.wand.visible = false; E.shack.add(Vc.g); Vc.g.position.set(-3.0, 0.9, 5.0); Vc.g.rotation.y = Math.PI / 2; Vc.g.scale.setScalar(0.85); allow(S, ['earl', 'lloyd']); E.key(-16, 5, 10, 1.4);
    return (t, d) => { E.update(t); boat(E, t, -20, -6); A.pose(ps(SIT, idle(t, 0.6), { rFwd: 60, lFwd: 60, rUp: -10, lUp: -10, nod: 16 }, { rFwd: Math.sin(t * 6) * 6 })); face(A, t, [[0, 'happy'], [d * 0.5, 'gleeful']]);
      L.pose(ps(SIT, idle(t), anticipate(t, 0.6), hit([[0.5, { rFwd: 30 }], [0.85, { rFwd: 120, rUp: 10, bob: 0.1 }], [1.2, { rFwd: 96, rUp: 10 }], [d, { rFwd: 100, rUp: 10 }]], t))); face(L, t, [[0, 'happy'], [0.8, 'beam'], [d * 0.8, 'cheese']]);
      const h = headW(L); C(cam, t / d, [h[0] - 2.8, h[1] - 0.6, h[2] + 18], [h[0] - 1.0, h[1] - 0.2, h[2] + 11.5], [h[0] - 2.8, h[1] - 0.8, h[2]], [h[0] - 0.8, h[1] - 0.4, h[2]], 26, 30); }; },
];
