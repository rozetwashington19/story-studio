// Episode 039 (The Forest Followed Me Home) — lines 32–62: the family, the window, left and right, the tow trucks, the empty lot, the hole, the circle, the park, the landlord — and Mount Grady.
import * as THREE from 'three';
import { POSES, SIT, idle, walk, run, D, camPath as C, seg, hit, track, talk, lookAt, anticipate, pinky, sitOn, pines39, road39, grayStreet39, beaFlat39, hall39, news39, grady39, PINES39, GRAY39, FLAT39, pine39, car39, tow39, cone39, bow39, board39, phone36, mug38 } from '../../engine/kit.js';
import { bea, mk, HOLLIS, KRANTZ, ANCHOR, KIDS, ps, ramp, sm, lerp, headOf, place, faceCam, hd, hw, allow, hold, hn, lin, sml, shake, rumble, arc, look, face, clamp01, V, grove, tp, tidle, tset, ARMS, twalk, spots, tlook } from './common.js';
import { far, CROUCH } from './shots_a.js';

const LOT = GRAY39.lot, LC = LOT.c;
const street = (S, cam, time = 'night', o = {}) => { const E = grayStreet39(S, { time, ...o }); far(cam); return E; };
// the herd standing in the road under Bea's window, facing the building
const HERD = spots(30, 6, { x0: -46, x1: 10, z0: -4.5, z1: 10 });
const herd = (S, n = 30, seed = 20) => { const TR = grove(S, n, { seed, hmin: 13, hmax: 19 }); TR.forEach((P, i) => { const [x, z] = HERD[i % HERD.length]; P.hx = x; P.hz = z; tset(P, x, z, 180); }); const L = TR[n - 1]; L.hx = -17; L.hz = -3.6; tset(L, -17, -3.6, 180); TR.forEach(P => { if (P !== L && Math.hypot(P.hx - L.hx, P.hz - L.hz) < 7) { P.hx += P.hx < L.hx ? -5 : 5; P.hz += 3.5; tset(P, P.hx, P.hz, 180); } }); return TR; };
const UP = [GRAY39.bea[0], GRAY39.bea[1], -13];
// Bea at her open window, seen from outside
const atWindow = (S, f = 'worried') => { const E = beaFlat39(S); S.userData.creep = 0; E.sash(1); const A = bea(S, f, [-1.6, 0, -8.0], 180); const l = new THREE.PointLight(0xbfd0ff, 26, 30, 1.5); l.position.set(-1, 6.5, -14); S.add(l); allow(S, ['bea', 'wall'], ['bea', 'sash']); return { E, A }; };
const winCam = (cam, p, o = {}) => C(cam, p, [o.x ?? -0.4, 2.6, -15.5], [o.x ?? -0.6, 2.9, -14.4], [-1.6, 4.5, -9], [-1.6, 4.55, -9], o.lens || 32);
// the ring of sleeping places in the lot
const RING = [...Array(26)].map((_, i) => { const r = i < 10 ? 7.5 : i < 20 ? 12 : 15.5, a = (i < 10 ? i / 10 : i < 20 ? (i - 10 + 0.5) / 10 : (i - 20) / 6 * 0.5 + 0.25) * 6.283; return [LC[0] + Math.sin(a) * r * 1.15, Math.max(LOT.z0 + 3.5, Math.min(LOT.z1 - 2, LC[1] - Math.cos(a) * r * 0.9)), -a / D]; });

export const SHOTS_B = [
  // 32 — "Take one, and the whole family comes along."
  //   Blocking: Gray Street at night, under a street lamp: the family portrait. Three tall pines at the back, three in front, the little one in the middle; a flash goes off and all fourteen eyes blink at once.
  //   Camera: head-on from across the road, lens 26, slow push.
  (S, cam) => { const E = street(S, cam); const TR = grove(S, 7, { seed: 21, hmin: 12, hmax: 19 }); const P0 = [[-13, -3.4], [-6, -4], [1, -3.4], [-10.4, 1.2], [-1.6, 1.2], [-6, -8.5], [-6, 3.8]]; E.key(-6, 7, 10, 1.4); const fl = new THREE.PointLight(0xffffff, 0, 80, 1.2); fl.position.set(-6, 8, 14); S.add(fl);
    return (t, d) => { E.update(t); const t0 = d * 0.55, f = Math.exp(-Math.max(0, t - t0) * 9) * (t > t0 ? 1 : 0); fl.intensity = f * 900;
      TR.forEach((P, i) => { tset(P, P0[i][0], P0[i][1], 0); P.pose(tp(tidle(P, t, 0.6), { aR: i === 0 ? 60 : 24, aL: i === 2 ? 60 : 24, tilt: (P0[i][0] + 6) * -0.5, mouth: 0.5, look: [0, -0.1], blink: (t > t0 + 0.05 && t < t0 + 0.3) ? 1 : 0 }, i === 6 ? { aR: 110 + Math.sin(t * 9) * 16 } : {})); });
      C(cam, t / d, [-5, 2.6, 12.4], [-5.6, 3.0, 11.6], [-6, 8.2, -3], [-6, 8.6, -3], 20); }; },
  // 33 — "Can I bring them back?" I said.
  //   Blocking: Bea close, phone to her ear, cone clutched to her chest, hope all over her face. Camera: close-up, lens 38, push.
  (S, cam) => { const E = beaFlat39(S); S.userData.creep = 0; const A = bea(S, 'puppyeyes', [-1, 0, -2], -8); const cn = cone39(S, 1.6); bow39(cn, 1.1).position.set(0, 0.86, 0); const p2 = phone36(S, ['RANGER'], { w: 0.5 });
    return (t, d) => { E.update(t); A.pose(ps(idle(t), talk(t), { rFwd: 125, rUp: -30, lFwd: 86, lUp: -16, tilt: -6, nod: -4 })); face(A, t, [[0, 'puppyeyes']]); hold(cn, A, 'L', [0, 0, 0.3]); const p = pinky(A, 'R'); p2.g.position.set(p.x - 0.1, p.y + 0.2, p.z); p2.g.rotation.y = 1.5;
      faceCam(cam, t / d, hd(A), -8, { dist: 6.4, lens: 38, side: -0.8, push: 0.7 }); }; },
  // 34 — "Ma'am, they've seen the bus now."
  //   Blocking: Ranger Hollis in front of the hut and the field of holes, phone at his ear, takes a slow sip from his mug and shakes his head. Camera: medium, lens 30, slight low angle.
  (S, cam) => { const E = pines39(S, { time: 'dusk', gone: true }); far(cam); const H = mk(S, HOLLIS, 'hollis', 'flat', [3, 0, 2], -8); const ph = phone36(S, ['PINE', 'CONE', 'LADY'], { w: 0.5 }); const mg = mug38(S); E.key(4, 5, 9, 1.1);
    return (t, d) => { E.update(t); H.pose(ps(idle(t), talk(t, t < d * 0.75 ? 1 : 0), { rFwd: 125, rUp: -30 }, hit([[0, { lFwd: 60 }], [d * 0.3, { lFwd: 64 }], [d * 0.3 + 0.3, { lFwd: 112, lUp: -18, nod: -6 }], [d, { lFwd: 108, lUp: -18 }]], t), { turn: Math.sin(t * 5) * 7 * sm(t, 0, d * 0.3) * (1 - sm(t, d * 0.3, d * 0.4)) })); face(H, t, [[0, 'flat'], [d * 0.7, 'chill']]);
      const p = pinky(H, 'R'); ph.g.position.set(p.x + 0.1, p.y + 0.2, p.z); ph.g.rotation.y = 1.4; hold(mg.g, H, 'L', [0, -0.1, 0.2]); faceCam(cam, t / d, hd(H), -8, { dist: 8.4, lens: 30, side: 1.2, up: -0.9, push: 0.7, look: -0.5 }); }; },
  // 35 — I looked out the window.
  //   Blocking: from outside the ninth floor: Bea leans out over the sill and looks straight down. Her face goes from worry to something flatter. Camera: outside the glass, slightly below her, lens 32, drifting in.
  (S, cam) => { const { E, A } = atWindow(S);
    return (t, d) => { E.update(t); const ln = hn([[0.05, 0], [0.5, 1]], t); A.pose(ps(idle(t), { lean: 24 * ln, nod: 6 * ln, rFwd: 40 * ln, lFwd: 40 * ln, rUp: 14, lUp: 14 })); face(A, t, [[0, 'worried'], [d * 0.6, 'appalled']]); winCam(cam, t / d); }; },
  // 36 — Forty pine trees, looking up at me.
  //   Blocking: SCALE. Straight down nine floors: the whole herd packed into the road between the parked cars and the lamp posts, every crown tipped back, every pair of eyes on the lens.
  //   Camera: top-down from the window, lens 22, slow sink toward them.
  (S, cam) => { const E = street(S, cam); const TR = herd(S); E.key(-18, 14, 4, 2.2); E.key(-36, 14, 2, 1.8, 1); E.focus(-18, 0);
    return (t, d) => { E.update(t); TR.forEach((P, i) => P.pose(tp(ARMS, tidle(P, t), { lean: -24 }, tlook(P, UP), i === TR.length - 1 ? { aR: 60 } : {})));
      C(cam, t / d, [-18, 54, -11], [-18, 49, -10.5], [-18, 0, 2.5], [-18, 0, 3], 22); }; },
  // 37 — The little one waved.
  //   Blocking: between two big trunks, the little pine looks up and waves a branch as hard as it can; the big one beside it gently pushes the branch down. It pops back up.
  //   Camera: high 3/4, long lens (44), tiny push.
  (S, cam) => { const E = street(S, cam); const TR = herd(S); const L = TR[TR.length - 1]; E.key(-17, 9, -6, 2.0); E.focus(-18, 0); S.userData.dofScale = 0.5;
    return (t, d) => { E.update(t); TR.forEach((P, i) => { P.pose(tp(ARMS, tidle(P, t), { lean: -22 }, tlook(P, UP))); });
      L.pose(tp(tidle(L, t), { lean: -20, aL: 24, aR: 130 + Math.sin(t * 13) * 28, mouth: 0.9, bob: Math.abs(Math.sin(t * 6.5)) * 0.5 }, tlook(L, UP)));
      C(cam, t / d, [-17.6, 13, -12.8], [-17.4, 12, -12.2], [-17, 3.0, -3.6], [-17, 3.2, -3.6], 40); }; },
  // 38 — I moved the pine cone left. They leaned left.
  //   Blocking: (a) at the window Bea holds the cone out at arm's length and slowly swings it to one side, watching the street. (b) from the building: the whole herd leans the same way, a wave running through it.
  //   Camera: (a) outside the window, lens 32; (b) wide, a few floors up, lens 20.
  (S, cam) => { const sub = new THREE.Group(); S.add(sub); const E = street(S, cam); const TR = herd(S); E.key(-18, 14, 4, 2.2); E.key(-36, 14, 2, 1.8, 1); E.focus(-18, 0);
    const F = new THREE.Group(); F.position.set(0, 0, 700); S.add(F); const W = atWindow(F); const A = W.A; F.add(A.root); const cn = cone39(S, 1.6);
    return (t, d) => { const [k, q] = seg(t, d, [0.46]); E.update(t); const sw = sm(t, 0.2, d * 0.44);
      A.pose(ps(idle(t), { lean: 24, nod: 4, rFwd: 96, rUp: -30 + 70 * sw, lFwd: 40, lUp: 14, turn: 20 * sw })); face(A, t, [[0, 'suspicious'], [d * 0.3, 'eyebrow']]); hold(cn, A, 'R', [0, 0.1, -0.3]);
      const ln = (P) => sm(t, d * 0.46 + (P.hx + 46) * 0.008, d * 0.46 + 0.4 + (P.hx + 46) * 0.008); TR.forEach(P => P.pose(tp(ARMS, tidle(P, t), { lean: -14, tilt: -17 * ln(P), look: [0.7 * ln(P), 1] })));
      if (k === 0) C(cam, q, [-0.4, 2.6, 700 - 15.5], [-0.8, 2.9, 700 - 14.6], [-1.9, 4.5, 700 - 9], [-2.1, 4.55, 700 - 9], 32); else C(cam, q, [-18, 30, -13.2], [-18, 27, -13], [-18, 6, 4], [-18, 6, 4], 20); }; },
  // 39 — I moved it right. They leaned right.
  //   Blocking: (a) the herd swings over to the other side, the little one overdoing it and nearly tipping. (b) Bea, delighted and horrified, waggles the cone left-right-left as fast as she can.
  //   Camera: (a) wide from the building, lens 20; (b) outside the window, lens 34.
  (S, cam) => { const E = street(S, cam); const TR = herd(S); const L = TR[TR.length - 1]; E.key(-18, 14, 4, 2.2); E.key(-36, 14, 2, 1.8, 1); E.focus(-18, 0);
    const F = new THREE.Group(); F.position.set(0, 0, 700); S.add(F); const W = atWindow(F, 'whoa'); const A = W.A; F.add(A.root); const cn = cone39(S, 1.6);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.update(t); const w = k ? Math.sin((t - d * 0.55) * 11) : 0;
      A.pose(ps(idle(t), { lean: 24, nod: 4, rFwd: 96, rUp: 10 + w * 40, lFwd: 40, lUp: 14, turn: w * 14 })); face(A, t, [[0, 'whoa'], [d * 0.8, 'frazzled']]); hold(cn, A, 'R', [0, 0.1, -0.3]);
      TR.forEach(P => { const dl = (P.hx + 46) * 0.006, u = hn([[dl, -1], [dl + 0.45, 1]], t, x => x * x * (3 - 2 * x)); P.pose(tp(ARMS, tidle(P, t), { lean: -14, tilt: -17 * (k ? w : u) * (P === L ? 1.7 : 1), look: [0.7 * (k ? w : u), 1] })); });
      if (k === 1) C(cam, q, [-0.6, 2.6, 700 - 15.4], [-0.8, 2.9, 700 - 14.6], [-1.8, 4.5, 700 - 9], [-1.8, 4.5, 700 - 9], 34); else C(cam, q, [-18, 29, -13.2], [-18, 26, -13], [-18, 6, 4], [-18, 6, 4], 20); }; },
  // 40 — They would follow it anywhere.
  //   Blocking: back inside, Bea turns from the window with the cone in both hands and stares at it. Camera: close-up, cone in the foreground, lens 36, push.
  (S, cam) => { const E = beaFlat39(S); S.userData.creep = 0; E.sash(1); const A = bea(S, 'worried', [-1.4, 0, -5.4], 0); const cn = cone39(S, 1.3); bow39(cn, 1.1).position.set(0, 0.86, 0);
    return (t, d) => { E.update(t); A.root.rotation.y = lerp(150, 6, sm(t, 0, 0.5)) * D; A.pose(ps(idle(t), { rFwd: 74, lFwd: 74, rUp: -18, lUp: -18, nod: 16 * sm(t, 0.3, 0.9) })); face(A, t, [[0, 'worried'], [d * 0.55, 'frown']]); hold(cn, A, 'R', [0.5, -0.9, 0.3]);
      faceCam(cam, t / d, hd(A), 6, { dist: 6.6, lens: 36, side: 0.7, push: 0.9, look: -0.6 }); }; },
  // 41 — And I live in a one bedroom apartment.
  //   Blocking: what that would look like — her flat with seven pines wedged in it, crowns bent against the ceiling, Bea pinned in the armchair with her mug, the little one standing on the TV stand watching television.
  //   Camera: wide from the front of the room, lens 22, slow pull back (imagined: warm faded grade).
  (S, cam) => { const E = beaFlat39(S); S.userData.creep = -1; S.userData.look = 'flash'; E.tv(true); const A = bea(S, 'flat', [FLAT39.chair[0] - 0.1, 0, FLAT39.chair[1] + 0.5], -28); sitOn(A, 1.5); const mg = mug38(S); allow(S, ['bea', 'chair']);
    const TR = grove(S, 7, { seed: 23, hmin: 8.6, hmax: 9.6 }); const P0 = [[-7.4, -4.6], [-3.2, -6.6], [1.2, -6.2], [-4.8, 0.2], [0.6, -1.6], [8.2, -6], [-7.2, -7.4]];
    return (t, d) => { E.update(t); TR.forEach((P, i) => { if (i === 6) { tset(P, -3.4, 1.6, 150); P.pose(tp(tidle(P, t), ARMS, { look: [0, 0.3], mouth: 0.4 })); return; } tset(P, P0[i][0], P0[i][1], [20, 0, -10, 30, 10, -30][i]); P.pose(tp(tidle(P, t, 0.5), { aR: 14, aL: 14, lean: 7, tilt: [5, -4, 6, -6, 4, -5][i], squash: 0.97 }, tlook(P, hw(A)))); });
      A.pose(ps(idle(t, 0.5), SIT, { rFwd: 52, rUp: -8 }, hit([[d * 0.5, {}], [d * 0.5 + 0.3, { rFwd: 100, nod: -8 }]], t))); face(A, t, [[0, 'flat'], [d * 0.7, 'unimpressed']]); hold(mg.g, A, 'R', [0, -0.1, 0.25]);
      C(cam, t / d, [1.5, 5.2, 9.5], [1.8, 5.4, 11.8], [1.4, 4.6, -4], [1.4, 4.6, -4], 22); }; },
  // 42 — Then the tow trucks came. Six of them.
  //   Blocking: SCALE. Six yellow tow trucks roll down Gray Street in two columns, amber beacons strobing off the buildings, headlights straight in the lens; at the edge of frame a few pines turn to look.
  //   Camera: on the tarmac, lens 20, low, trucks bearing down.
  (S, cam) => { const E = street(S, cam); const TK = [...Array(6)].map(() => { const k = tow39(S); k.g.rotation.y = Math.PI; return k; }); const TR = grove(S, 5, { seed: 24, hmin: 14, hmax: 18 }); E.key(36, 6, 6, 1.4);
    return (t, d) => { E.update(t); const X = lerp(112, 58, sm(t, 0, d * 1.2)); TK.forEach((k, i) => { k.g.position.set(X + Math.floor(i / 2) * 26 + (i % 2) * 7, 0, i % 2 ? 3.1 : -3.1); k.beacon(t + i * 0.37, i < 3 ? 1 : 0); k.spin(t); });
      TR.forEach((P, i) => { tset(P, 26 + i * 5.4, -10.5 - (i % 2) * 2.4, 0, 0.5); P.pose(tp(ARMS, tidle(P, t), { turn: 40 * sm(t, 0.2 + i * 0.12, 0.7 + i * 0.12), look: [1, 0], mouth: 0.5 * sm(t, 0.6, 1) })); });
      C(cam, t / d, [38, 1.2, 1.2], [42, 1.6, 0.8], [90, 4.2, 0], [90, 4.6, 0], 20); rumble(cam, t, 0.6); }; },
  // 43 — "Move your forest by sunrise," said the city, "or we will."
  //   Blocking: (a) low on the lead truck: the loudhailer on its roof barks the order, the hook swinging on its chain. (b) the little pine ducks behind a big trunk and peeks round it; two big ones close ranks in front, branches out.
  //   Camera: (a) low 3/4 on the cab, lens 24; (b) medium on the three trees, lens 32, push.
  (S, cam) => { const E = street(S, cam); const k0 = tow39(S); k0.g.rotation.y = Math.PI; k0.g.position.set(40, 0, 0); const horn = new THREE.Mesh(new THREE.ConeGeometry(0.9, 1.6, 12, 1, true), new THREE.MeshStandardMaterial({ color: 0xd8dae4, metalness: 0.7, roughness: 0.3, side: THREE.DoubleSide })); horn.rotation.z = -Math.PI / 2; horn.position.set(6.4, 6.6, 0); k0.g.add(horn);
    const TR = grove(S, 3, { seed: 25, hmin: 15, hmax: 17 }); E.key(30, 5, 6, 1.4); E.key(8, 7, 8, 1.6, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.update(t); k0.beacon(t, 1); horn.scale.setScalar(1 + Math.abs(Math.sin(t * 22)) * 0.14 * (k ? 0 : 1));
      tset(TR[0], 4, -1.5, 30); tset(TR[1], 10.5, -3, 60); tset(TR[2], 5.6 - 1.6 * sm(t, d * 0.55, d * 0.55 + 0.4), -6.4, 50); TR[0].pose(tp(tidle(TR[0], t), { aR: 70, aL: 60, lean: 6, look: [1, -0.2], mouth: 0.1 })); TR[1].pose(tp(tidle(TR[1], t), { aR: 64, aL: 72, lean: 6, look: [0.8, -0.2] })); TR[2].pose(tp(tidle(TR[2], t), { aR: 80, aL: 80, lean: -10, mouth: 0.9, tilt: -10, look: [1, 0], bob: Math.sin(t * 30) * 0.05 }));
      if (k === 0) C(cam, q, [28, 1.8, 7], [29.5, 2.2, 6], [35, 4.6, 0], [35, 4.9, 0], 24); else C(cam, q, [21, 4.6, 12], [19.6, 4.8, 11.2], [6.4, 6.4, -4], [6, 6.2, -4.4], 28); }; },
  // 44 — Next to my building was an empty lot.
  //   Blocking: from above the street: the beacons and the huddled herd on the left — the lens swings right, over the broken fence, to a rectangle of bare dirt under one street lamp and a faded wall.
  //   Camera: crane + pan from a few floors up, lens 24.
  (S, cam) => { const E = street(S, cam); const TR = grove(S, 12, { seed: 26, hmin: 13, hmax: 18 }); const TK = [0, 1].map(i => { const k = tow39(S); k.g.rotation.y = Math.PI; k.g.position.set(-52 - i * 22, 0, i ? 3 : -3); return k; }); E.key(11, 14, -20, 3.0, 0, 0xcfd8ff); E.key(11, 10, -36, 1.6, 1, 0xffd8a0); E.focus(0, -14);
    return (t, d) => { E.update(t); TK.forEach((k, i) => k.beacon(t + i * 0.4, 1)); TR.forEach((P, i) => { tset(P, -40 + (i % 6) * 4.6, -3 + Math.floor(i / 6) * 5, -90); P.pose(tp(ARMS, tidle(P, t), { lean: -6, look: [0, 0] })); });
      C(cam, t / d, [-6, 24, 16], [4, 15, 9], [-30, 3, -2], [12, 4, -30], 24); }; },
  // 45 — Nothing ever grew there. Not even weeds.
  //   Blocking: inside the lot at ground level: cracked dirt, a crate, tyres, the mural COMING SOON · SINCE 1990, and one paper bag tumbling across on the wind. Camera: ground-level dolly, lens 22.
  (S, cam) => { const E = street(S, cam); E.key(11, 12, -22, 3.0, 0, 0xcfd8ff); E.key(11, 9, -38, 2.2, 1, 0xffd8a0); E.focus(11, -28); const bag = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.3, 0.7), new THREE.MeshStandardMaterial({ color: 0xb89a6a, roughness: 1 })); bag.castShadow = true; S.add(bag);
    return (t, d) => { E.update(t); const u = t / d; bag.position.set(lerp(-2, 20, u), 1.1 + Math.abs(Math.sin(t * 5)) * 1.1, -27 + Math.sin(t * 2) * 1.5); bag.rotation.set(t * 5, t * 2, t * 3.4);
      C(cam, u, [3, 1.2, -16.5], [6, 1.6, -18.5], [12, 5.5, -44], [12, 6.5, -44], 22); }; },
  // 46 — I ran downstairs, with the pine cone over my head.
  //   Blocking: the front door of THE ELMS bursts open and Bea charges out and down the steps, the cone held high over her head like a torch; on both sides of the lane every pine turns its crown to follow it.
  //   Camera: low in the road, pulling back in front of her, lens 24.
  (S, cam) => { const E = street(S, cam); const A = bea(S, 'determined', [-22, 0.5, -12.4], 0); const cn = cone39(S, 1.8); const TR = grove(S, 12, { seed: 27, hmin: 13, hmax: 18 }); E.key(-21, 5, 0, 1.6); E.key(-21, 7, -8, 1.2, 1); E.focus(-22, -4);
    return (t, d) => { E.update(t); const u = t / d; const z = lerp(-12.4, 3.5, u); place(A, -22 + sm(u, 0.6, 1) * 3, z < -6 ? 0.5 : Math.max(0, 0.5 - (z + 6) * 0.5), z, sm(u, 0.6, 1) * 40);
      A.pose(ps(run(t, 1.7, 44), { rUp: 0, rFwd: 0 }, { rUp: 158 - 0, lUp: 20 })); A.pose(ps(run(t, 1.7, 44), { rUp: 150, lUp: 10 })); face(A, t, [[0, 'yell'], [d * 0.5, 'determined']]); const p = pinky(A, 'R'); cn.position.set(p.x, p.y + 0.3, p.z);
      TR.forEach((P, i) => { const sd = i % 2 ? 1 : -1; tset(P, -22 + sd * (8 + Math.floor(i / 2) * 4.4), -3 + (i % 3) * 4, sd * -70); P.pose(tp(ARMS, tidle(P, t), { lean: -8, mouth: 0.4 }, tlook(P, [p.x, p.y, p.z]))); });
      C(cam, u, [-21, 2.0, 4], [-19.5, 2.6, 12], [-22, 4.6, z], [-21, 4.8, z + 1], 24); }; },
  // 47 — Forty trees ran after me. So did the tow trucks.
  //   Blocking: SCALE. Side-on along Gray Street: Bea sprinting down the pavement with the cone up, the herd stampeding down the road behind her, and behind them the tow trucks, beacons going.
  //   Camera: tracking with her from across the street, low, lens 20.
  (S, cam) => { const E = street(S, cam); const A = bea(S, 'determined', [0, 0.5, -9], 90); const cn = cone39(S, 1.8); const TR = grove(S, 24, { seed: 28, hmin: 13, hmax: 19 }); const TK = [0, 1, 2].map(() => tow39(S)); E.key(0, 6, 4, 1.2);
    return (t, d) => { E.update(t); const X = -34 + t * 11; place(A, X, 0.5, -9.2, 90); A.pose(ps(run(t, 1.8, 46), { rUp: 150, lUp: 10 })); face(A, t, [[0, 'determined'], [d * 0.5, 'yell']]); const p = pinky(A, 'R'); cn.position.set(p.x, p.y + 0.3, p.z); E.focus(X - 10, 0); E.key(X + 3, 5, -2, 1.6);
      TR.forEach((P, i) => { const lit = i === 23; tset(P, X - 9 - Math.floor(i / 3) * 6.4 - (i % 2) * 2 + (lit ? 2 : 0), lit ? 4.6 : -3.6 + (i % 3) * 3.6, 90); P.pose(tp(tidle(P, t), twalk(t + P.ph, lit ? 4 : 2.2, 42), { mouth: 0.5, look: [0, 0.3] })); });
      TK.forEach((k, i) => { k.g.position.set(X - 76 - i * 20, 0, i % 2 ? 3 : -3); k.beacon(t + i * 0.4, 1); k.spin(t); });
      C(cam, t / d, [X - 2, 1.8, 12.4], [X + 2, 2.2, 12], [X - 10, 7, -4], [X - 8, 7, -4], 18); rumble(cam, t, 0.5); }; },
  // 48 — I dug a hole with my bare hands, and dropped it in.
  //   Blocking: (a) in the middle of the lot Bea is on her knees, clawing dirt backwards between her legs like a terrier, clods flying; behind her the herd pulls up at the broken fence. (b) the cone drops from her hands
  //   into the dark of the hole. Camera: (a) low front medium, lens 28; (b) top 3/4 macro, lens 40.
  (S, cam) => { const E = street(S, cam); const A = bea(S, 'determined', [LC[0] - 0.2, 0.52 - 1.25, LC[1] + 1.9], 180); const cn = cone39(S, 1.7); const TR = grove(S, 10, { seed: 29, hmin: 13, hmax: 18 }); E.key(11, 8, -22, 2.6, 0, 0xfff0e0); E.key(11, 12, -34, 2.0, 1, 0xcfd8ff); E.focus(11, -26); allow(S, ['bea', 'hole']);
    const cl = [...Array(14)].map((_, i) => { const m = new THREE.Mesh(new THREE.DodecahedronGeometry(0.16 + (i % 3) * 0.07, 0), new THREE.MeshStandardMaterial({ color: 0x6a5440, roughness: 1 })); S.add(m); return m; });
    return (t, d) => { const [k, q] = seg(t, d, [0.6]); E.update(t); E.hole(sm(t, 0.1, d * 0.55)); const dg = Math.sin(t * 17);
      A.pose(ps(idle(t), CROUCH, k ? { lean: 20, rFwd: 50, lFwd: 50, rUp: -14, lUp: -14, nod: 10 } : { lean: 22, rFwd: 50 + dg * 26, lFwd: 50 - dg * 26, nod: 4, bob: Math.abs(dg) * 0.04 })); face(A, t, [[0, 'determined'], [d * 0.6, 'worried']]);
      cl.forEach((m, i) => { const u = ((t * 2.6 + i / 14) % 1); m.visible = k === 0; m.position.set(LC[0] - 0.2 + Math.sin(i * 2.4) * 1.2 * u, 0.6 + Math.sin(u * Math.PI) * (1.6 + (i % 4) * 0.5), LC[1] + 0.2 + u * (3.5 + (i % 3)) + 1.6); m.rotation.set(t * 9 + i, t * 7, i); });
      if (k === 0) { cn.position.set(LC[0] + 2.2, 0.75, LC[1] + 1.2); cn.rotation.z = 1.4; } else { const u = clamp01((q - 0.25) / 0.4); cn.rotation.z = 0; cn.position.set(LC[0], lerp(2.0, 0.1, u * u), LC[1]); cn.scale.setScalar(1.7 * (1 - sm(q, 0.6, 0.8) * 0.5)); }
      TR.forEach((P, i) => { const ar = sm(t, i * 0.08, 0.7 + i * 0.08); tset(P, -6 + i * 3.9, -10.8 + (i % 2) * 2.6 - (1 - ar) * 0, 180); P.pose(tp(ARMS, tidle(P, t), { lean: 8 * Math.sin(ar * Math.PI) + 5, mouth: 0.4 }, tlook(P, [LC[0], 1, LC[1]]))); });
      if (k === 0) C(cam, q, [LC[0] + 2.4, 1.5, LC[1] - 6.6], [LC[0] + 1.8, 1.9, LC[1] - 5.6], [LC[0], 2.9, LC[1] + 1.6], [LC[0], 3.1, LC[1] + 1.6], 28); else C(cam, q, [LC[0] + 1.2, 6.4, LC[1] - 6.4], [LC[0] + 1.0, 5.6, LC[1] - 5.6], [LC[0], 1.1, LC[1]], [LC[0], 0.8, LC[1]], 36); }; },
  // 49 — The trees stopped. They looked at the hole. Then at me.
  //   Blocking: (a) from the bottom of the hole: a ring of five crowns leans in over the lens against the night sky; all the eyes are on us — then, together, they slide sideways. (b) to Bea, still on her knees,
  //   dirt to the elbows, looking up at them and trying a smile. Camera: (a) worm's-eye, lens 18; (b) high close-up from tree height, lens 36.
  (S, cam) => { const E = street(S, cam); const A = bea(S, 'worried', [LC[0] + 4.2, 0.52 - 1.25, LC[1] + 2.6], 190); const TR = grove(S, 5, { seed: 30, hmin: 14, hmax: 17, little: false }); E.key(11, 3, -27, 0.9, 0, 0xfff0e0); E.key(15, 6, -24, 1.4, 1, 0xfff0e0); E.focus(11, -28); E.hole(1); allow(S, ['bea', 'hole']);
    return (t, d) => { const [k, q] = seg(t, d, [0.6]); E.update(t); const sh = sm(t, d * 0.36, d * 0.36 + 0.3);
      TR.forEach((P, i) => { const a = (-64 + i * 32) * D; tset(P, LC[0] + Math.sin(a) * 7.4, LC[1] - Math.cos(a) * 7.4, -a / D); P.pose(tp(tidle(P, t, 0.5), { aR: 34, aL: 34, lean: 20 + Math.sin(t * 2 + i) * 1.5, look: [lerp(0, -0.9, sh), lerp(-1, -0.5, sh)], mouth: 0.3 })); });
      A.pose(ps(idle(t), CROUCH, { lean: 6, nod: -24, rFwd: 30, lFwd: 30 })); face(A, t, [[0, 'worried'], [d * 0.78, 'fakesmile']]);
      if (k === 0) C(cam, q, [LC[0] + 0.3, 0.9, LC[1] + 0.6], [LC[0] + 0.3, 1.2, LC[1] + 0.9], [LC[0], 9, LC[1] - 5.5], [LC[0], 9.6, LC[1] - 5.2], 18); else C(cam, q, [LC[0] + 2.6, 7.2, LC[1] - 3.4], [LC[0] + 2.9, 6.6, LC[1] - 2.6], [LC[0] + 4.2, 3.3, LC[1] + 2.6], [LC[0] + 4.2, 3.4, LC[1] + 2.6], 36); }; },
  // 50 — Then, one by one, they stepped into the lot. [pause]
  //   Blocking: wide from the street: one pine lifts a root over the broken fence and steps onto the dirt; then the next, then the next, filing past Bea to their places. The tow trucks idle at the kerb, beacons slowing.
  //   Camera: from across the road, lens 22, slow crane up.
  (S, cam) => { const E = street(S, cam); const A = bea(S, 'worried', [LC[0] + 3.4, 0.52 - 1.25, LC[1] + 2], 200); const TR = grove(S, 16, { seed: 31, hmin: 13, hmax: 18 }); const TK = [0, 1].map(i => { const k = tow39(S); k.g.position.set(-34 - i * 22, 0, i ? 3 : -3); return k; }); E.key(11, 12, -22, 3.0, 0, 0xcfd8ff); E.key(8, 8, -6, 1.6, 1); E.focus(8, -18); E.hole(1); allow(S, ['bea', 'hole']);
    return (t, d) => { E.update(t); TK.forEach((k, i) => k.beacon(t * 0.6 + i * 0.4, 1)); A.pose(ps(idle(t), CROUCH, { nod: -14, turn: Math.sin(t * 1.3) * 30 })); face(A, t, [[0, 'worried'], [d * 0.5, 'softsmile']]);
      TR.forEach((P, i) => { const [rx, rz, ry] = RING[i]; const u = sm(t, i * 0.14 - 1.0, i * 0.14 + 1.5); const sx = 0 + i * 2.2, sz = -6 - (i % 2) * 2.5; const x = lerp(sx, rx, u), z = lerp(sz, rz, u); tset(P, x, z, lerp(180, ry, sm(u, 0.7, 1)), z < -14 ? 0.52 : z < -6 ? 0.5 : 0); P.pose(tp(tidle(P, t), u > 0 && u < 1 ? twalk(t + P.ph, 1.15, 26) : ARMS, { look: [0, -0.3] })); });
      C(cam, t / d, [-6, 3.2, 14], [-8, 7.5, 17], [10, 6, -22], [10, 6.5, -24], 22); }; },
  // 51 — They stood in a circle around it. Like a bedtime story.
  //   Blocking: from high above the lot: the herd in two rings around the little mound, shuffling down onto their roots, eyes closing one after another round the circle; the little one closest, already asleep;
  //   Bea tiptoes backwards out of the ring. Camera: top-down crane rising and turning, lens 24 (pull-back).
  (S, cam) => { const E = street(S, cam); const A = bea(S, 'softsmile', [LC[0] + 2.4, 0.52, LC[1] + 3], 200); const TR = grove(S, 26, { seed: 31, hmin: 13, hmax: 18 }); E.key(11, 16, -29, 3.4, 0, 0xcfd8ff); E.key(11, 5, -29, 1.2, 1, 0xffe0b0); E.focus(11, -28); E.hole(1); S.userData.creep = -1;
    const md = cone39(S, 1.2); md.position.set(LC[0], 0.5, LC[1]); md.visible = false;
    return (t, d) => { E.update(t); TR.forEach((P, i) => { const lit = i === 25; const [rx, rz, ry] = lit ? [LC[0] - 2.6, LC[1] - 2.6, -45] : RING[i]; const sl = sm(t, 0.3 + (i % 10) * 0.2, 0.9 + (i % 10) * 0.2); tset(P, rx, rz, ry, 0.52); P.pose(tp(ARMS, tidle(P, t, 1 - sl * 0.6), { bob: -1.0 * sl, lean: 4 * sl, blink: lit ? 1 : sl > 0.8 ? 1 : 0, look: [0, -0.6], squash: 1 - 0.03 * sl })); });
      const u = sm(t, 0.2, d); place(A, LC[0] + 2.4 + u * 1.5, 0.52, LC[1] + 3 + u * 5, 200); A.pose(ps(idle(t), walk(-t, 0.8, 16), { rFwd: 30, lFwd: 30, lean: -4 })); face(A, t, [[0, 'softsmile']]);
      C(cam, t / d, [LC[0] + 2, 24, LC[1] + 15], [LC[0] - 2, 38, LC[1] + 19], [LC[0], 0, LC[1] + 0.5], [LC[0], 0, LC[1] + 1.5], 24); }; },
  // 52 — By morning, my street had a forest.
  //   Blocking: SCALE. Golden morning on Gray Street: where the dirt lot was, a stand of tall pines above the rooftops' shadow, birds wheeling over it, GRAY STREET PARK on the wall; Bea on her doorstep with a mug, stretching.
  //   Camera: wide from down the street, lens 20, crane up into the light.
  (S, cam) => { const E = street(S, cam, 'morning', { park: true }); const TR = grove(S, 26, { seed: 31, hmin: 13, hmax: 18 }); const A = bea(S, 'beam', [-19, 0.5, -9], 30); const mg = mug38(S); E.key(-18, 5, -2, 0.9); E.focus(0, -20);
    return (t, d) => { E.update(t); TR.forEach((P, i) => { const lit = i === 25; const [rx, rz, ry] = lit ? [LC[0] - 2.6, LC[1] - 2.6, -45] : RING[i]; tset(P, rx, rz, ry * 0.3, 0.52); P.pose(tp(ARMS, tidle(P, t, 1.4), { blink: i % 4 === 0 ? 0 : 1, look: [0, 0.4], mouth: 0.3 })); });
      A.pose(ps(idle(t), hit([[0.2, { rFwd: 50 }], [0.8, { rFwd: 50, lUp: 150, tilt: -6, lean: -6 }], [d, { rFwd: 50, lUp: 140, tilt: -4 }]], t))); face(A, t, [[0, 'drowsy'], [0.8, 'beam']]); hold(mg.g, A, 'R', [0, -0.1, 0.25]);
      C(cam, t / d, [-34, 2.4, 8], [-38, 9, 12], [2, 9, -24], [4, 12, -26], 20); }; },
  // 53 — Kids climbed it. Birds moved in.
  //   Blocking: one pine holds a branch out level and a kid swings from it by both hands; another kid stands at its roots with arms up, waiting for a turn; the tree watches the swinging kid with enormous care.
  //   Camera: medium low, lens 26, drifting.
  (S, cam) => { const E = street(S, cam, 'morning', { park: true }); const TR = grove(S, 9, { seed: 33, hmin: 13, hmax: 18, little: false }); const K1 = mk(S, KIDS[0], 'kid1', 'haha', [0, 0, 0], 0, 0.72), K2 = mk(S, KIDS[1], 'kid2', 'gleeful', [3.6, 0.52, -20.4], 40, 0.72); E.key(6, 5, -10, 0.9); E.focus(8, -22); allow(S, ['kid1', 'kid2']);
    return (t, d) => { E.update(t); TR.forEach((P, i) => { if (i === 0) { tset(P, 9.5, -22, -14, 0.52); P.pose(tp(tidle(P, t, 0.4), { aR: 86 + Math.sin(t * 3) * 5, aL: 30, look: [-0.8, -0.3], mouth: 0.6 })); return; } const [rx, rz] = RING[i + 9]; tset(P, rx, rz, 0, 0.52); P.pose(tp(ARMS, tidle(P, t, 1.4), { blink: i % 3 ? 1 : 0 })); });
      const h = TR[0].hand('R'); const sw = Math.sin(t * 4.4) * 0.5; K1.root.position.set(h.x - Math.sin(sw) * 0.4, h.y - 5.0 * 0.72 + 0.1, h.z + 0.2); K1.root.rotation.set(sw * 0.5, 0.3, 0); K1.pose({ rUp: 172, lUp: 172, rLeg: 20 + sw * 40, lLeg: 20 + sw * 40 });
      K2.pose(ps(idle(t), { rUp: 150 + Math.sin(t * 10) * 10, lUp: 150 + Math.cos(t * 10) * 10, bob: Math.abs(Math.sin(t * 8)) * 0.25, nod: -16 })); face(K2, t, [[0, 'gleeful']]);
      C(cam, t / d, [0.5, 2.4, -3], [1.4, 2.8, -4.4], [5.4, 6.2, -22], [5.6, 6.6, -22], 24); }; },
  // 54 — My landlord called it a park view, and raised my rent.
  //   Blocking: (a) outside THE ELMS Mr. Krantz hangs a new board under the name plate — NOW WITH PARK VIEW — steps back, admires it and rubs his hands; Bea beside him with her mug, expressionless.
  //   (b) close on him turning to her with a rent notice held out; she takes it without looking. Camera: (a) two-shot, lens 26; (b) over-the-mug close-up on Krantz, lens 34, then her eye-roll.
  (S, cam) => { const E = street(S, cam, 'morning', { park: true }); const A = bea(S, 'unimpressed', [-25.0, 0.5, -9.2], 24); const Kz = mk(S, KRANTZ, 'krantz', 'smug', [-20.6, 0.5, -9.6], -160); const mg = mug38(S); const sg = new THREE.Group(); S.add(sg); board39(sg, ['NOW WITH', 'PARK VIEW!'], [5.4, 2.4], [-16.4, 5.6, -12.6], 0, { bg: '#f2c21e', fg: ['#26262c', '#c8281e'] }); board39(sg, ['RENT ↑'], [3.2, 1.2], [-16.4, 3.7, -12.6], 0, { bg: '#c8281e', fg: '#fff6e0' }); for (const x of [-18.6, -14.2]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.3, 7, 0.3), new THREE.MeshStandardMaterial({ color: 0x6a4a2a })); p.position.set(x, 3.9, -12.8); sg.add(p); }
    const nt = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.2, 0.03), new THREE.MeshStandardMaterial({ color: 0xf6f2e4 })); S.add(nt); E.key(-21, 5, -1, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.5, 0.8]); E.update(t); const tn = sm(t, d * 0.3, d * 0.3 + 0.4);
      Kz.root.rotation.y = lerp(-160, -52, tn) * D; Kz.pose(ps(idle(t), tn < 1 ? { rFwd: 100 * (1 - tn), rUp: 30 * (1 - tn) } : { rFwd: 74, lFwd: 74, rUp: -22 + Math.sin(t * 12) * 8, lUp: -22 - Math.sin(t * 12) * 8, bob: Math.abs(Math.sin(t * 6)) * 0.05 }, t > d * 0.55 ? hit([[d * 0.55, {}], [d * 0.55 + 0.3, { lFwd: 20, rFwd: 16 }]], t) : {})); face(Kz, t, [[0, 'smug'], [d * 0.34, 'gleeful'], [d * 0.6, 'cocky']]);
      A.pose(ps(idle(t), { rFwd: 52, rUp: -8 }, look(lookAt(A, [-16.4, 5, -12.6]), 0.7), t > d * 0.8 ? { tilt: 8 } : {})); face(A, t, [[0, 'unimpressed'], [d * 0.8, 'eyeroll']]); hold(mg.g, A, 'R', [0, -0.1, 0.25]);
      const p = pinky(Kz, 'R'); nt.visible = t > d * 0.55; nt.position.set(p.x, p.y + 0.4, p.z); nt.rotation.y = Kz.root.rotation.y;
      if (k === 0) C(cam, q, [-21.6, 4.4, 7.5], [-22, 4.5, 6], [-22.4, 4.6, -10], [-22.4, 4.6, -10], 26); else if (k === 1) faceCam(cam, q, hd(Kz), -52, { dist: 6.8, lens: 34, side: -0.6, push: 0.6 }); else faceCam(cam, q, hd(A), 24, { dist: 6.6, lens: 36, side: 0.6, push: 0.5 }); }; },
  // 55 — The little one still waves. Every morning.
  //   Blocking: (a) at the edge of the park the little pine, on tiptoe between two sleeping giants, waves at the building. (b) Bea on the pavement lifts her mug to it and smiles properly for the first time.
  //   Camera: (a) low medium, lens 32; (b) close-up, lens 38, golden rim.
  (S, cam) => { const E = street(S, cam, 'morning', { park: true }); const TR = grove(S, 7, { seed: 35, hmin: 14, hmax: 18 }); const L = TR[6]; const A = bea(S, 'softsmile', [4.5, 0, -1], 190); const mg = mug38(S); E.key(8, 4, -8, 0.9); E.key(4, 5, -6, 1.0, 1); E.focus(8, -14);
    return (t, d) => { const [k, q] = seg(t, d, [0.52]); E.update(t); TR.forEach((P, i) => { if (P === L) { tset(P, 8, -15.6, 0, 0.52); P.pose(tp(tidle(P, t), { aL: 24, aR: 128 + Math.sin(t * 12) * 26, mouth: 0.9, bob: Math.abs(Math.sin(t * 6)) * 0.4, look: [-0.4, 0.3] })); return; } tset(P, [0.5, 15.5, 4, 12, -4, 20][i], [-19, -19, -25, -26, -24, -25][i], 0, 0.52); P.pose(tp(ARMS, tidle(P, t, 1.4), { blink: 1 })); });
      A.pose(ps(idle(t), hit([[d * 0.52, { rFwd: 52 }], [d * 0.52 + 0.4, { rFwd: 96, rUp: 10, tilt: 5 }]], t))); face(A, t, [[0, 'softsmile'], [d * 0.75, 'happy']]); hold(mg.g, A, 'R', [0, -0.1, 0.25]);
      if (k === 0) C(cam, q, [6.4, 2.4, -6], [6.8, 2.8, -7.2], [8, 4.2, -15.6], [8, 4.4, -15.6], 32); else faceCam(cam, q, hd(A), 190, { dist: 6.6, lens: 38, side: 0.8, push: 0.6 }); }; },
  // 56 — I swore, no more souvenirs. Ever.
  //   Blocking: her flat, morning. Bea in front of the souvenir shelf, one hand on her heart, the other raised: an oath. She nods once, firmly. Camera: medium, lens 30, push.
  (S, cam) => { const E = beaFlat39(S, { time: 'day' }); S.userData.creep = 0; const A = bea(S, 'determined', [1.6, 0, -5.6], 4);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), hit([[0, {}], [0.35, { rUp: 0, rFwd: 96, lFwd: 70, lUp: -30 }], [d * 0.6, { rFwd: 100, lFwd: 70, lUp: -30 }], [d * 0.6 + 0.15, { rFwd: 100, lFwd: 70, lUp: -30, nod: 16 }], [d * 0.6 + 0.35, { rFwd: 100, lFwd: 70, lUp: -30, nod: 0 }]], t), { rUp: 60 * sm(t, 0, 0.35) })); face(A, t, [[0, 'stern'], [d * 0.6, 'determined']]);
      C(cam, t / d, [0.6, 4.6, 4.6], [0.9, 4.6, 2.8], [2.0, 3.9, -6], [2.2, 4.0, -6.4], 30); }; },
  // 57 — Then the news came on.
  //   Blocking: Bea in the armchair with her mug; across the room the TV blinks on — red banner. Her head turns to it. Camera: over her shoulder to the screen, lens 28, push.
  (S, cam) => { const E = beaFlat39(S, { time: 'day' }); S.userData.creep = 0; const A = bea(S, 'chill', [-1.6, 0, 6.4], -150); const mg = mug38(S);
    return (t, d) => { E.update(t); E.tv(t > d * 0.25); A.pose(ps(idle(t), { rFwd: 52, rUp: -8 }, hit([[d * 0.3, { turn: 40 }], [d * 0.3 + 0.3, { turn: -14 }]], t))); hold(mg.g, A, 'R', [0, -0.1, 0.25]);
      C(cam, t / d, [-4.6, 4.4, 1.5], [-5.8, 4.0, -1.8], [-7.2, 3.3, -8], [-7.2, 3.2, -8], 30); }; },
  // 58 — "Breaking news. Mount Grady has gone missing."
  //   Blocking: the news desk. The anchor reads it straight, shuffles her papers, then glances at the picture behind her — a dotted outline where a mountain used to be — and back at the lens, lost.
  //   Camera: studio medium, lens 30, slow push.
  (S, cam) => { const E = news39(S); S.userData.creep = 0; const A = mk(S, ANCHOR, 'anchor', 'stern', [0.2, 0, -2.7], 6);
    return (t, d) => { A.pose(ps(idle(t), talk(t), { rFwd: 44, lFwd: 44, rUp: -14, lUp: -14 }, hit([[d * 0.55, {}], [d * 0.55 + 0.25, { turn: 46, nod: -12 }], [d * 0.82, { turn: 46, nod: -12 }], [d * 0.82 + 0.2, { turn: 0 }]], t))); face(A, t, [[0, 'stern'], [d * 0.58, 'eyebrow'], [d * 0.85, 'stunned']]); E.banner.position.x = lerp(-14, 0, sm(t, 0, 0.3));
      C(cam, t / d, [1.5, 5.0, 10.5], [1.3, 5.0, 9], [1.2, 4.3, -2], [1.2, 4.4, -2], 30); }; },
  // 59 — I looked at my shelf. The pebble.
  //   Blocking: (a) Bea's face, mug stopped halfway to her mouth; only her eyes and then her head move, toward the shelf. (b) the pebble on its little label, MT GRADY. It rocks, once.
  //   Camera: (a) close-up, lens 38; (b) macro push-in, lens 50.
  (S, cam) => { const E = beaFlat39(S, { time: 'day' }); S.userData.creep = 0; E.tv(true); const A = bea(S, 'blank', [-1.6, 0, 0.4], -20); const mg = mug38(S); const peb = new THREE.Mesh(new THREE.DodecahedronGeometry(0.3, 1), new THREE.MeshStandardMaterial({ color: 0x7a8098, roughness: 0.9, flatShading: true })); peb.scale.y = 0.7; S.add(peb);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); A.pose(ps(idle(t, 0.4), { rFwd: 86, rUp: -8 }, hit([[0.25, {}], [0.7, { turn: 50 }]], t))); face(A, t, [[0, 'blank'], [0.6, 'bugeyes']]); hold(mg.g, A, 'R', [0, -0.1, 0.25]);
      const rk = k ? Math.sin(clamp01((q - 0.45) / 0.4) * Math.PI * 3) * 0.3 * (1 - q) : 0; peb.position.set(FLAT39.pebble[0], FLAT39.pebble[1] + 0.03, -8.44); peb.rotation.z = rk;
      if (k === 0) faceCam(cam, q, hd(A), -20, { dist: 6.2, lens: 38, side: -0.7, push: 0.7 }); else C(cam, q, [3.9, 6.0, -1.6], [4.1, 5.8, -4.0], [4.25, 5.35, -8.5], [4.3, 5.3, -8.5], 50); }; },
  // 60 — I took it two years ago. Mountains are slow. [pause]
  //   Blocking: SCALE. Morning on the highway: far beyond the telephone poles a whole snow-capped mountain is shuffling along beside the road, two big patient eyes on where it's going, a tiny car overtaking it.
  //   Camera: on the verge, very wide (lens 18), low; the ground trembles.
  (S, cam) => { const E = road39(S, { time: 'morning', sun: [-40, 30, 60] }); far(cam, 2400); const G = E.grady; const car = car39(S, { col: 0x3a5a8a }); G.eyes(1); G.root.rotation.y = -0.5;
    return (t, d) => { E.update(t); G.root.position.set(150 + t * 9, Math.abs(Math.sin(t * 2.2)) * 5, -250); G.root.rotation.z = Math.sin(t * 2.2) * 0.03; G.look(0.9, -0.1); G.blink(t > d * 0.55 && t < d * 0.55 + 0.2 ? 1 : 0); car.g.position.set(-30 + t * 40, 0, -3); car.spin(t, 40);
      C(cam, t / d, [-30, 1.4, 12], [-26, 2.0, 11], [130, 80, -250], [150, 86, -250], 18); rumble(cam, t, 0.7 * Math.abs(Math.sin(t * 2.2))); }; },
  // 61 — This morning, it turned onto my street.
  //   Blocking: SHADOW. Bea on the pavement with her mug, the park behind her. At the far end of Gray Street something very large slides out from behind the towers and fills the gap between them;
  //   its shadow runs up the street and over her. She turns round. Camera: behind her shoulder looking down the street, lens 22, slow push.
  (S, cam) => { const E = street(S, cam, 'morning', { park: true, sun: [-50, 34, 30] }); far(cam, 2600); const A = bea(S, 'happy', [25, 0.5, -7.4], 90); const mg = mug38(S); const G = grady39(S, { s: 2.0 }); E.g.children.forEach(o => { if (Math.abs(o.position.x) > 240 && o.position.y > 15 && o.geometry && o.geometry.type === 'BoxGeometry') o.visible = false; }); G.root.rotation.y = -Math.PI / 2; G.eyes(1); G.root.traverse(o => { if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { m.fog = false; }); });
    const TR = grove(S, 8, { seed: 36, hmin: 13, hmax: 18 }); E.key(30, 5, -4, 1.0); const s0 = E.sun.intensity;
    return (t, d) => { E.update(t); const u = sm(t, 0, d * 0.8); G.root.position.set(700, Math.abs(Math.sin(t * 2.4)) * 4, lerp(260, 6, u)); G.look(lerp(0.9, 0, u), -0.4); E.sun.intensity = lerp(s0, s0 * 0.7, sm(t, d * 0.35, d * 0.8));
      TR.forEach((P, i) => { tset(P, [0.5, 15.5, 4, 12, -4, 20, 8, 24][i], [-19, -19, -25, -26, -24, -25, -16, -18][i], 0, 0.52); P.pose(tp(ARMS, tidle(P, t, 1.4), { blink: 1 - sm(t, d * 0.5 + i * 0.05, d * 0.5 + 0.15 + i * 0.05), look: [1, 0.3] })); });
      A.pose(ps(idle(t), { rFwd: 52, rUp: -8 }, hit([[d * 0.55, {}], [d * 0.55 + 0.3, { bob: -0.06, nod: -10 }]], t))); face(A, t, [[0, 'happy'], [d * 0.55, 'stunned']]); hold(mg.g, A, 'R', [0, -0.1, 0.25]);
      C(cam, t / d, [13, 5.4, -8.8], [15, 5.3, -8.6], [300, 40, 8], [300, 44, 8], 22); rumble(cam, t, 0.5 * u); }; },
  // 62 — Looking both ways.
  //   Blocking: (a) the mountain's face between the towers: the eyes go left… right… and blink. (b) Bea, deadpan, takes a long sip of her coffee.
  //   Camera: (a) long lens (60) on the eyes; (b) close-up, lens 38.
  (S, cam) => { const E = street(S, cam, 'morning', { park: true, sun: [-50, 34, 30] }); far(cam, 2600); const A = bea(S, 'flat', [25, 0.5, -7.4], 70); const mg = mug38(S); const G = grady39(S, { s: 2.0 }); E.g.children.forEach(o => { if (Math.abs(o.position.x) > 240 && o.position.y > 15 && o.geometry && o.geometry.type === 'BoxGeometry') o.visible = false; }); G.root.rotation.y = -Math.PI / 2; G.root.position.set(700, 0, 6); G.eyes(1); G.root.traverse(o => { if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => { m.fog = false; }); }); E.key(30, 5, -3, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.62]); E.update(t); const lk = hn([[0.05, 0], [0.3, -1], [d * 0.3, -1], [d * 0.3 + 0.25, 1], [d * 0.55, 1], [d * 0.55 + 0.15, 0]], t, x => x * x * (3 - 2 * x)); G.look(lk, -0.2); G.blink(t > d * 0.56 && t < d * 0.56 + 0.1 ? 1 : 0); G.root.position.y = Math.sin(t * 1.5) * 1.2;
      A.pose(ps(idle(t), hit([[d * 0.62, { rFwd: 52, rUp: -8 }], [d * 0.62 + 0.4, { rFwd: 118, rUp: -22, nod: -6 }]], t))); face(A, t, [[0, 'flat']]); hold(mg.g, A, 'R', [0, -0.1, 0.25]);
      if (k === 0) C(cam, q, [100, 16, 2], [120, 18, 2], [649, 76, 6], [649, 76, 6], 60); else faceCam(cam, q, hd(A), 70, { dist: 6.6, lens: 38, side: -0.7, push: 0.5 }); }; },
];
