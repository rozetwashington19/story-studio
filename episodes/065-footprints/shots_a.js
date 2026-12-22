// Episode 065 — Somebody Stands at My Door — lines 2–13: the rule, the family, the silver footprints.
import * as THREE from 'three';
import { idle, walk, D, hit, talk, lookAt, anticipate, wallShadow, trail65, web65, puddle65, cookie65, flash65, box65, label55, COLS65, L65, I65, M65 } from '../../engine/kit.js';
import { LANE, MAIN, HOME, far, C, mk, towns, etta, finn, mom, teddy, KS, TS, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hw, hn, sml, shake, look, face, hand, hold, allow, onTrail, WALK, wspd, MAIL, ABEL, ORANGE, SILVER, RED, GREEN, BLUE } from './common.js';

// a path from the gate up the step to the doormat (x = lane-local x), as trail points; rev = door → gate
export const porchPts = (x = 0, z0 = -4.6, z1 = 8.6, extra = []) => [[x, 1, z0], [x, 1, -1.45], [x, 0.5, -1.44], [x, 0.5, -0.12], [x, 0, -0.11], [x, 0, z1], ...extra];
export const rev = (pts) => [...pts].reverse();
// a walker on its own trail: W.U(t, extraPose) → still moving?
export const walker = (S, A, pts, col, v, { d0 = 0, t0 = 0, glow = 1.2, amp = 34, back = false, stop } = {}) => { const T = trail65(S, pts, col, { s: A.s || 1, glow }); const end = stop ?? T.len; return { T, A, U(t, extra = {}) { const dd = Math.min(end, d0 + Math.max(0, t - t0) * v); const moving = dd < end && t >= t0; const p = onTrail(A, T, dd); if (back) A.root.rotation.y = (p[3] + 180) * D; A.pose(ps(moving ? WALK(back ? -t : t, v, A.s || 1, amp) : idle(t, 1, 1), extra)); return moving; } }; };
// the silver visitor's prints at Etta's house: in (gate → mat) and out (mat → gate → away)
export const silverIn = (S, glow = 2.2) => trail65(S, rev(porchPts(0.5, -4.5, 8.6, [[0.6, 0, 13], [34, 0, 15]])), SILVER, { s: KS, glow });
export const silverOut = (S, glow = 2.2) => trail65(S, porchPts(-0.5, -4.5, 8.6, [[-0.4, 0, 14.4], [34, 0, 16.4]]), SILVER, { s: KS, glow });
export const homeWeb = (S, glow = 1.15) => { trail65(S, [[-9, 0, 6], [-4, 0, 0], [0.4, 0, -5.4]], ORANGE, { s: KS, glow }); trail65(S, [[8, 0, -4.6], [3, 0, -4.4], [0.2, 0, -1], [-6, 0, 5]], RED, { glow }); trail65(S, [[-7, 0, -3], [-2, 0, 3], [3, 0, 6]], GREEN, { s: TS, glow }); trail65(S, [[9, 0, 6.5], [2, 0, 6.4], [-8, 0, 7.2]], RED, { glow: glow * 0.8 }); };
export const laneWeb = (S, glow = 1.2, o = {}) => web65(S, { rect: [-60, 60, 10.5, 30], n: 34, seed: 3, len: 60, glow, straight: 0.8, ...o });
const paper = () => { const g = new THREE.Group(); const p = label55([['THE DAILY', 0.5], 'PRINT'], { w: 1.9, h: 1.3, bg: '#f4efe2', fg: '#2a2a2a', frame: '#2a2a2a', glow: 0.25 }); p.rotation.y = Math.PI; g.add(p); const b = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.3), new THREE.MeshStandardMaterial({ color: 0xe8e2d0 })); b.position.z = 0.01; g.add(b); return g; };

export const SHOTS_A = [
  // 2 — In this world, your footprints never fade.
  //   Blocking: golden hour, the fountain plaza. Frame 0: a walker's feet stamp past the lens, each step leaving a glowing print. Six people cross the plaza, each on a colour.
  //   Camera: starts at ground level on the prints, cranes up and back to show the whole painted plaza + sky (lens 22). Scale shot (crowd, web).
  (S, cam) => { const E = MAIN(S, cam, { time: 'golden' }); web65(S, { rect: [-46, 46, -8, 40], n: 30, seed: 2, len: 54, glow: 1.15, holes: [[6, 9, 5.4]] });
    const defs = [[[[-16, 0, 16.2], [12, 0, 17.2], [30, 0, 15]], COLS65[3], 3.6, 9], [[[-22, 0, 4], [-2, 0, 1.5], [16, 0, -3]], COLS65[4], 3.0, 6], [[[30, 0, 8], [24, 0, 20], [38, 0, 30]], COLS65[1], 3.2, 4], [[[-30, 0, -6], [-34, 0, 6], [-42, 0, 14]], COLS65[6], 2.8, 3], [[[17, 0, -7], [20, 0, 6], [32, 0, 11]], COLS65[5], 3.0, 2], [[[-30, 0, 30], [-14, 0, 12], [-8, 0, -4]], COLS65[2], 5.2, 2]];
    const Ws = defs.map(([pts, col, v, d0], i) => walker(S, towns(S, i + 1, ['happy', 'classic', 'cheerful', 'chill', 'happy', 'beam'][i], [0, 0, 0]), pts, col, v, { d0, glow: 1.5, amp: i === 5 ? 44 : 34 }));
    return (t, d) => { E.update(t); Ws.forEach((W, i) => W.U(t + i * 0.37)); const k = sm(t, 0.25, d * 0.95); C(cam, 0, [-2 - k * 6, 0.8 + k * 9.5, 22.6 + k * 7], [0, 0, 0], [-4.6 + k * 5, 0.6 + k * 2.5, 16.4 - k * 10], [0, 0, 0], 22); }; },
  // 3 — Everybody gets a color. Mom always knows who took the cookies.
  //   Blocking: the kitchen, evening. Mom by the counter, arms crossed, reads the floor: orange prints run from the cookie jar across the room … (b) to Etta, frozen mid-tiptoe, cookie in her mouth.
  //   Camera: (a) high pan along the orange trail from the jar to Etta (lens 26); (b) close on Etta's guilty grin (lens 36).
  (S, cam) => { const E = HOME(S, cam, { time: 'eve' }); homeWeb(S); const T = trail65(S, [[6.0, 0, -4.7], [1.8, 0, -3.4], [-1.2, 0, -1.6], [-3.6, 0, 0.2]], ORANGE, { s: KS, glow: 1.7 }); const M = mom(S, 'eyebrow', [3.2, 0, -5.0], 20); const A = etta(S, 'nervous', [-4.1, 0, 0.7], -40); const ck = cookie65(0.62); A.headMesh.add(ck); ck.position.set(0.2, -0.3, 0.6); ck.rotation.z = 0.3; E.jar.userData.lid.position.set(0.9, 0.05, 0.6); E.jar.userData.lid.rotation.z = 0.5;
    return (t, d) => { E.update(t); const cut = d * 0.6, b = t >= cut; M.pose(ps(idle(t, 0.8, 2), { rFwd: 52, lFwd: 52, rUp: -34, lUp: -34, rLeg: Math.max(0, Math.sin(t * 9)) * 10 }, look(lookAt(M, b || t > cut * 0.6 ? hd(A) : [3, 0, -2]), 0.9))); face(M, t, [[0, 'suspicious'], [cut * 0.7, 'eyebrow']]);
      A.pose(ps(idle(t, 0.3, 1), { rLeg: 34, lLeg: -20, rFwd: -30, lFwd: 40, rUp: 16, lUp: 16, lean: 8, turn: b ? 40 - sm(t, cut + 0.2, cut + 0.5) * 20 : 0, bob: b ? Math.sin(t * 30) * 0.01 : 0 })); face(A, t, [[0, 'nervous'], [cut + 0.5, 'fakesmile']]);
      if (!b) { const k = sm(t, 0.15, cut * 0.95); C(cam, 0, [5.4 - k * 3, 6.4, 7.6], [0, 0, 0], lerp3([4.8, 2.6, -5.6], [-3.4, 1.8, 0.4], k), [0, 0, 0], 24); } else faceCam(cam, (t - cut) / (d - cut), hd(A), 0, { dist: 6.4, lens: 36, side: 0.5, up: 0.3 }); }; },
  // 4 — The mailman's path is so bright, you can read by it.
  //   Blocking: the lane at night. The mailman's blue route glows along the street; he walks off right, tipping his cap. Mr. Abel sits on a crate beside it with a newspaper, reading by the glow, licks a finger, turns the page.
  //   Camera: low push across the glowing path onto Mr. Abel, his face lit blue from below (lens 28). The dark house on Lantern Hill sits on the skyline (plant).
  (S, cam) => { const E = LANE(S, cam, { time: 'night' }); laneWeb(S, 0.9, { rect: [-60, 60, 16, 30] }); for (const dz of [-0.35, 0, 0.35]) trail65(S, [[-50, 0, 14.6 + dz], [50, 0, 14.6 + dz * 0.6]], BLUE, { glow: 3.2, step: 1.0 + dz }); const bl = new THREE.PointLight(0x4a9aff, 16, 16, 1.4); bl.position.set(2.2, 0.7, 13.6); S.add(bl);
    const cr = box65(2.2, 1.4, 1.8); cr.position.set(2.4, 0, 9.9); S.add(cr); const B = mk(S, ABEL, 'abel', 'happy', [2.4, 0, 10.3], 0); B.root.position.y = 1.4 - 1.5; const np = paper(); S.add(np); const P = mk(S, MAIL, 'mail', 'cheerful', [4.4, 0, 14.6], 90);
    return (t, d) => { E.update(t); P.root.position.x = 0.4 + t * 3.3; P.pose(ps(WALK(t, 3.3, 1), t < 1 ? { rUp: 30 * sm(t, 0, 0.3), rFwd: 110 * sm(t, 0, 0.3) * (1 - sm(t, 0.6, 1)), turn: -50 * (1 - sm(t, 0.5, 1)) } : {}));
      const pg = hn([[d * 0.5, 0], [d * 0.5 + 0.18, 1], [d * 0.5 + 0.5, 0]], t); B.pose(ps(idle(t, 0.6, 3), { rLeg: 88, lLeg: 88, rFwd: 58 + pg * 40, lFwd: 58, rUp: -14 - pg * 16, lUp: -14, nod: 12 - pg * 8, lean: 4 })); face(B, t, [[0, 'happy'], [d * 0.5, 'ooh'], [d * 0.5 + 0.5, 'chill']]); const h = hand(B, 'L'), h2 = hand(B, 'R'); np.position.set((h[0] + h2[0]) / 2, h[1] + 0.45, h[2] + 0.25); np.rotation.x = -0.5; bl.intensity = 16 + Math.sin(t * 7) * 1.5;
      C(cam, t / d, [-3.4, 3.0, 25], [-0.4, 2.3, 19.4], [2.0, 1.6, 11.6], [2.2, 2.2, 11.0], 26); }; },
  // 5 — My little brother tried walking backwards. It didn't help.
  //   Blocking: the hall. The cookie jar lies tipped on the rug in the foreground, cookies everywhere. Teddy tiptoes away from it BACKWARDS, facing us, green prints appearing at his feet anyway — and backs into the front door (bonk, 60 %).
  //   Camera: low over the jar, pushing after him (lens 24).
  (S, cam) => { const E = HOME(S, cam, { time: 'eve' }); homeWeb(S); E.jar.position.set(-1.6, 0.56, 5.6); E.jar.rotation.z = 1.5; E.jar.userData.lid.position.set(0.4, 1.9, 0.4); const R = [[-2.8, 6.0], [-0.4, 5.0], [-3.1, 4.6], [-1.9, 4.0], [-0.8, 6.4]]; R.forEach(([x, z], i) => { const c = cookie65(1.2); c.rotation.x = -Math.PI / 2; c.position.set(x, 0.14, z); S.add(c); });
    const A = teddy(S, 'sly', [0, 0, 0], 0); const W = walker(S, A, [[-2.4, 0, 4.2], [-2.0, 0, 1], [-0.1, 0, -6.25]], GREEN, 4.6, { d0: 3.2, glow: 1.8, back: true, amp: 26 });
    return (t, d) => { E.update(t); const T1 = (W.T.len - 3.2) / 4.6; const mv = W.U(t, t < T1 ? { rUp: 24, lUp: 24, turn: Math.sin(t * 5) * 30, lean: -4 } : hit([[T1, { lean: -4 }], [T1 + 0.12, { lean: 12, nod: 14, rUp: 50, lUp: 50 }], [T1 + 0.5, { lean: 0, rUp: 8, lUp: 8, nod: 0 }]], t)); face(A, t, [[0, 'sly'], [T1, 'wince'], [T1 + 0.45, 'cheese']]);
      C(cam, t / d, [-0.4, 1.0, 8.6], [-1.0, 1.5, 5.6], [-2.2, 1.2, 2], [-0.3, 2.2, -6], 24); shake(cam, t, T1, 0.5, 0.4); }; },
  // 6 — I'm Etta. I'm eleven. My footprints are orange.
  //   Blocking: golden hour on the lane. Etta hops off the porch step and walks down the garden path to the gate, orange prints behind her. (b) Close: she grins, looks down, lifts a boot to show us one.
  //   Camera: (a) low from the gate, house + sky + Lantern Hill behind her (lens 24); (b) 3/4 close (lens 36).
  (S, cam) => { const E = LANE(S, cam, { time: 'golden' }); laneWeb(S, 1.1); trail65(S, [[0.9, 0, 8.6], [0.9, 0, 0], [0.9, 1, -4.6]].reverse(), RED, { glow: 1.0 }); const A = etta(S, 'classic', [0, 0, 0]); const W = walker(S, A, porchPts(0, -4.6, 6.6), ORANGE, 4.2, { d0: 2.6, glow: 1.7 }); E.gate(1);
    return (t, d) => { E.update(t); const cut = d * 0.52, b = t >= cut; const T1 = (W.T.len - 2.6) / 4.2; const mv = W.U(t, mv0(t, T1, cut, d)); face(A, t, [[0, 'classic'], [cut, 'cheerful'], [cut + (d - cut) * 0.45, 'happy']]);
      if (!b) C(cam, t / cut, [1.0, 1.0, 15.4], [0.7, 1.4, 12.8], [0, 3.6, 1], [0.1, 3.4, 5], 24); else faceCam(cam, (t - cut) / (d - cut), hd(A), 14, { dist: 7.2, lens: 34, side: 0.7, up: -0.1, look: -0.7 }); }; },
  // 7 — Last Monday, I found new ones on our porch.
  //   Blocking: early morning. The front door swings in; Etta steps onto the threshold mid-yawn — and looks down. Silver prints, glowing, on the boards between her and us.
  //   Camera: low on the porch boards, the prints in the foreground, pushing toward her (lens 26).
  (S, cam) => { const E = LANE(S, cam, { time: 'dawn', inLit: true }); laneWeb(S, 1.1); silverIn(S, 1.5); silverOut(S, 1.5); const A = etta(S, 'sleepy', [0.2, 1, -8.6], 0);
    return (t, d) => { E.update(t); const T0 = 0.55; E.door(sm(t, 0.05, T0)); A.root.position.z = lerp(-8.6, -6.3, sm(t, T0 - 0.15, T0 + 0.45)); const T1 = Math.min(d * 0.6, T0 + 0.9); A.pose(ps(t < T0 + 0.45 && t > T0 - 0.15 ? WALK(t, 3.5, KS, 26) : idle(t, 1, 1), hit([[T0, { rUp: 0, lUp: 0 }], [T0 + 0.4, { rUp: 120, lUp: 110, nod: -14, lean: -6 }], [T1, { rUp: 120, lUp: 110, nod: -14, lean: -6 }], [T1 + 0.3, { rUp: 8, lUp: 8, nod: 30, lean: 8 }]], t))); face(A, t, [[0, 'sleepy'], [T1 + 0.1, 'eyebrow'], [T1 + 0.7, 'confused']]);
      C(cam, t / d, [1.9, 1.45, 0.4], [1.4, 1.8, -1.2], [0.2, 3.2, -5.4], [0.2, 3.7, -5.8], 26); }; },
  // 8 — Silver. Nobody in town has silver.
  //   Blocking: (a) close on the boards: two silver prints; Etta's orange boot steps in beside them and she crouches, one finger out. (b) Her face: she looks left, right — suspicious.
  //   Camera: (a) high close angle on the prints (lens 30); (b) close-up, slow push (lens 38).
  (S, cam) => { const E = LANE(S, cam, { time: 'dawn', inLit: true }); silverIn(S, 1.5); silverOut(S, 1.5); const A = etta(S, 'confused', [1.9, 1, -3.4], -96); const O = trail65(S, [[0.4, 1, -6.2], [1.6, 1, -4.6], [1.9, 1, -3.0]], ORANGE, { s: KS, glow: 1.6 }); E.door(1);
    return (t, d) => { E.update(t); const cut = d * 0.48, b = t >= cut; const k = hn([[0.1, 0], [0.55, 1]], t); A.root.position.y = 1 - k * 0.8; A.pose(ps(idle(t, 0.5, 1), { rLeg: 62 * k, lLeg: 62 * k, lean: 34 * k, nod: 22 * k, rFwd: 74 * k, rUp: -6, turn: b ? Math.sin((t - cut) * 4.2) * 46 : 0 })); if (b) A.root.position.y = 1 - 0.8 + sm(t, cut, cut + 0.3) * 0.8; if (b) A.pose(ps(idle(t, 0.6, 1), { turn: Math.sin((t - cut) * 4.4) * 48, nod: 4 })); face(A, t, [[0, 'confused'], [cut, 'suspicious']]);
      if (!b) C(cam, t / cut, [-2.2, 3.9, -1.2], [-1.9, 3.3, -1.8], [0.5, 1.4, -4.0], [0.6, 1.5, -4.0], 30); else faceCam(cam, (t - cut) / (d - cut), hd(A), -40, { dist: 6.6, lens: 38, side: -0.4, up: 0.2 }); }; },
  // 9 — They came up our steps, stopped at our door, and left.
  //   Blocking: the prints replay themselves: silver steps light up one by one from the gate, up the step, to the mat — stop — then back down and out of the gate. Etta on the porch follows them with her head.
  //   Camera: one move that rides just above the newest print, up to the door and back out (lens 24).
  (S, cam) => { const E = LANE(S, cam, { time: 'dawn', inLit: true }); laneWeb(S, 1.0); const Ti = silverIn(S, 1.25), To = silverOut(S, 1.25); const A = etta(S, 'suspicious', [4.3, 1, -3.9], -80); E.gate(0.6); const dIn = 13 + 4.4, dOut = 13.2;
    return (t, d) => { E.update(t); const a = sm(t, 0, d * 0.42), b = sm(t, d * 0.52, d * 0.98); const off = Ti.len - dIn; Ti.upTo(off + a * dIn + 0.01); if (a <= 0) Ti.show(Ti.list.findIndex(p => p[5] > off)); To.upTo(b * dOut); const p = b > 0 ? To.pos(b * dOut) : Ti.pos(off + a * dIn);
      A.pose(ps(idle(t, 0.8, 1), look(lookAt(A, [p[0], p[1], p[2]]), 1), { rFwd: 20, lFwd: 20, rUp: -20, lUp: -20 })); face(A, t, [[0, 'suspicious'], [d * 0.45, 'whoa'], [d * 0.6, 'worried']]);
      C(cam, 0, [p[0] + 0.7, p[1] + 4.0 + b * 1.5, p[2] + 6.2 + b * 3], [0, 0, 0], [p[0], p[1] + 0.4, p[2] - 1.2 + b * 2], [0, 0, 0], 24); }; },
  // 10 — By Friday, there was a silver puddle on our doormat.
  //   Blocking: looking straight down at the doormat: the patch of silver prints thickens day by day (four pulses). Etta and Teddy lean in from either side.
  //   Camera: top-down under the porch roof, sinking toward the mat (lens 20).
  (S, cam) => { const E = LANE(S, cam, { time: 'dawn', inLit: true }); silverIn(S, 1.1); silverOut(S, 1.1); const P = puddle65(S, [0, 1.04, -4.8], SILVER, 34, 1.0, KS, 1.15); const A = etta(S, 'worried', [-2.9, 1, -4.7], 90), B = teddy(S, 'ooh', [2.7, 1, -4.7], -90); S.userData.dof = false;
    return (t, d) => { E.update(t); const n = [5, 12, 20, 27, 34]; const i = Math.min(4, Math.floor(t / d * 5)); P.show(n[i]); const pulse = 1 + 0.25 * Math.exp(-((t / d * 5) % 1) * 5); P.mesh.scale.setScalar(1); A.pose(ps(idle(t, 0.6, 1), { lean: 22 + sm(t, 0, d) * 8, nod: 34, rFwd: 20, lFwd: 20 })); B.pose(ps(idle(t, 0.8, 2), { lean: 26, nod: 36, rUp: 30 + Math.sin(t * 8) * 6, lUp: 30 })); face(B, t, [[0, 'ooh'], [d * 0.6, 'whoa']]);
      C(cam, t / d, [0, 8.1, -3.3], [0, 6.6, -3.9], [0, 1, -4.75], [0, 1, -4.8], 20); }; },
  // 11 — Somebody had been standing there. For a long time.
  //   Blocking: (a) Etta steps back from the mat; in her head a pale silver figure fades in on it, standing at the door, not moving. (b) Close: worried → her eyes go up to the street.
  //   Camera: (a) from the garden path, low, slow push (lens 28); (b) close 3/4 (lens 38).
  (S, cam) => { const E = LANE(S, cam, { time: 'dawn' }); laneWeb(S, 1.0); silverIn(S, 1.1); silverOut(S, 1.1); puddle65(S, [0, 1.04, -4.8], SILVER, 34, 1.0, KS, 1.15); const gm = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }); const G = wallShadow(S, { hair: 'spiky' }, [0, -4.9], { size: KS, mat: gm }); G.flat.position.y = 1; const A = etta(S, 'worried', [3.6, 1, -3.9], -76);
    return (t, d) => { E.update(t); const cut = d * 0.55, b = t >= cut; gm.opacity = b ? 0 : sm(t, 0.15, cut * 0.7) * 0.8 * (0.85 + Math.sin(t * 5) * 0.15); G.pose({ nod: 10, rUp: 4, lUp: 4 }); A.root.position.x = 3.6 + sm(t, 0.1, 0.7) * 0.7; A.pose(ps(idle(t, 0.8, 1), t < 0.7 && t > 0.1 ? WALK(-t, 1.5, KS, 18) : {}, b ? { turn: 76 * sm(t, cut + (d - cut) * 0.4, cut + (d - cut) * 0.7), nod: -4 } : { nod: 8, rFwd: 30, lFwd: 30, rUp: -22, lUp: -22 })); face(A, t, [[0, 'worried'], [cut + (d - cut) * 0.45, 'suspicious']]);
      if (!b) C(cam, t / cut, [2.6, 2.2, 5.0], [2.3, 2.6, 3.2], [1.9, 4.0, -4.6], [1.9, 4.2, -4.6], 28); else faceCam(cam, (t - cut) / (d - cut), hd(A), -20, { dist: 6.6, lens: 38, side: 0.5, up: 0.2 }); }; },
  // 12 — My brother said, "Ghosts are silver."
  //   Blocking: the hall, lights low. Teddy holds a flashlight under his chin (lit from below), wiggling his free hand. (b) Two-shot: Etta, arms folded, is not impressed.
  //   Camera: (a) low close on Teddy (lens 34); (b) two-shot from the rug (lens 26).
  (S, cam) => { const E = HOME(S, cam, { time: 'eve' }); homeWeb(S); E.pend.intensity = 26; const fl = flash65(); S.add(fl); const B = teddy(S, 'evil', [-3.2, 0, -1.4], 16), A = etta(S, 'unimpressed', [0.1, 0, -1.8], -62); fl.scale.setScalar(0.7); const ul = new THREE.PointLight(0xffe0a0, 14, 7, 1.4); S.add(ul);
    return (t, d) => { E.update(t); const cut = d * 0.6, b = t >= cut; B.pose(ps(idle(t, 0.8, 2), talk(t, t < d * 0.85 ? 1 : 0), { rFwd: 96, rUp: -24, lUp: 60 + Math.sin(t * 9) * 16, lFwd: 30 + Math.cos(t * 9) * 12, lean: 6 + Math.sin(t * 3) * 4 })); const h = hand(B, 'R'); fl.position.set(h[0], h[1] - 0.15, h[2] + 0.1); fl.rotation.x = -Math.PI / 2; ul.position.set(h[0], h[1] + 0.3, h[2] + 0.5); ul.intensity = 14 + Math.sin(t * 31) * 1.5; face(B, t, [[0, 'evil'], [d * 0.85, 'cheese']]);
      A.pose(ps(idle(t, 0.7, 1), { rFwd: 50, lFwd: 50, rUp: -32, lUp: -32, bodyTilt: 4 }, look(lookAt(A, hd(B)), 0.9))); face(A, t, [[0, 'unimpressed'], [cut + 0.4, 'eyeroll']]);
      if (!b) faceCam(cam, t / cut, hd(B), 10, { dist: 5.4, lens: 34, side: 0.3, up: -0.7, push: 0.7, look: -0.1 }); else C(cam, (t - cut) / (d - cut), [-1.2, 2.6, 8.4], [-1.3, 2.7, 7.6], [-1.55, 2.9, -1.6], [-1.5, 2.9, -1.6], 26); }; },
  // 13 — Ghosts don't have feet. I checked the lock anyway.
  //   Blocking: (a) Etta points at the floor, deadpan (ghosts: no feet). (b) Alone at the front door: she slides the latch, tugs the handle twice, glances back over her shoulder.
  //   Camera: (a) close 3/4 (lens 36); (b) from the hall, 3/4 behind her, the warm glass over her shoulder (lens 30).
  (S, cam) => { const E = HOME(S, cam, { time: 'eve' }); homeWeb(S); const A = etta(S, 'flat', [0.1, 0, -1.8], -62);
    return (t, d) => { E.update(t); const cut = d * 0.44, b = t >= cut; if (!b) { A.pose(ps(idle(t, 0.7, 1), hit([[0, { rFwd: 0 }], [0.3, { rFwd: 52, rUp: 8, nod: 10 }], [cut * 0.7, { rFwd: 52, rUp: 8, nod: 10 }], [cut, { rFwd: 30, lFwd: 30, rUp: 30, lUp: 30, nod: -4 }]], t))); face(A, t, [[0, 'flat'], [cut * 0.7, 'smug']]); faceCam(cam, t / cut, hd(A), -40, { dist: 6.6, lens: 36, side: 0.4, up: 0.1 }); }
      else { const u = t - cut, T1 = 0.35, T2 = Math.min(1.5, (d - cut) * 0.62); place(A, 0.7, 0, -5.5, 180); const tug = Math.max(0, Math.sin((u - T1 - 0.2) * 14)) * (u > T1 + 0.2 && u < T1 + 0.9 ? 1 : 0); A.pose(ps(idle(t, 0.5, 1), hit([[0, { rFwd: 40 }], [T1, { rFwd: 96, rUp: -8, lean: 6 }]], u), { lean: tug * 5, bob: -tug * 0.03, turn: 72 * sm(u, T2, T2 + 0.3), nod: 2 })); E.latch.position.x = -0.1 * sm(u, T1, T1 + 0.12); face(A, t, [[0, 'determined'], [cut + T2 + 0.15, 'nervous']]);
        C(cam, u / (d - cut), [-4.6, 3.5, -3.0], [-4.0, 3.6, -3.6], [0.6, 3.6, -6.2], [0.6, 3.7, -6.2], 30); } }; },
];
// Etta's stop on the garden path (line 6): arrive, settle, then lift a boot to look at the print
function mv0(t, T1, cut, d) { if (t < T1) return {}; const u = t - Math.max(T1, cut); return ps(hit([[T1, { lean: 8 }], [T1 + 0.25, { lean: -3, rUp: 20, lUp: 20 }], [T1 + 0.5, { lean: 0 }]], t), t >= cut ? hit([[0.25, {}], [0.6, { rLeg: 46, nod: 26, lean: 6, lUp: 26, rUp: 26 }], [(d - cut) * 0.7, { rLeg: 46, nod: 26, lean: 6, lUp: 26, rUp: 26 }], [(d - cut) * 0.7 + 0.3, { rLeg: 0, nod: -4, rUp: 60, rFwd: 30 }]], u) : {}); }
