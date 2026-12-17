// Episode 059 — I Bit the Hook on Purpose — lines 2–29: the rule, the bib, the Trench, the bait gets better, the pot.
import * as THREE from 'three';
import { idle, walk, run, D, camPath as C, seg, hit, talk, lookAt, anticipate, pinky, sitOn, dust44, burst44, rings54, trench59, hookLine59, couch59, tv59, pot59, scissors59, carton59, signPost59, label59, glow59, bait59 } from '../../engine/kit.js';
import { wade, back, marge, hand_, towns, mk, kit, ps, ramp, sm, lerp, lerp3, place, faceCam, hd, hw, hn, sml, shake, look, face, V, allow, allowAll, W, HK, bite, zipFx, puff, capMesh, CUP, MEGA, MAIL, DENT, PEARL, MAYOR, P59 } from './common.js';

const UP = [0, 150, 0];
const hp = (H) => [H.position.x, H.position.y, H.position.z];
// faces of somebody falling for a snack: suspicious -> drooling -> (bite) bug eyes
const snackFace = (A, t, tb, first = 'suspicious') => face(A, t, [[0, first], [tb - 0.75, 'drool'], [tb - 0.1, 'bigmouth'], [tb + 0.1, 'bugeyes']]);
// a simple one-person vignette: the snack comes down, they resist, they bite, they are gone
const vignette = (preset, name, kind, base, ry, camF, { tb = 0.56, scale = 1, pre = () => ({}), first = 'suspicious', extra = null, side = 0 } = {}) => (S, cam) => { const E = W(S, cam); E.focus(base[0], base[2]); const A = mk(S, preset, name, first, base, ry, scale), H = HK(S, kind), fx = zipFx(S); const X = extra ? extra(S, A) : null;
  return (t, d) => { E.update(t); const TB = d * tb; const b = bite(A, H, t, { t0: -0.35, tb: TB, base, ry, side }); A.pose(ps(idle(t), b.u > 0 ? {} : pre(t, TB, d), b.pose, b.u > 0 ? {} : look(lookAt(A, hp(H)), 0.5))); snackFace(A, t, TB, first); fx(t, base, TB + 0.14); if (X) X(t, d, TB, b); camF(cam, t / d, sm(t, TB + 0.14, TB + 0.6)); }; };

export const SHOTS_A = [
  // 2 — In this world, something is fishing for us.
  //   Blocking: Main Street, Low Tide. Frame 0: five lines are already coming down out of the bright water, a snack on every hook; four townsfolk back away from them, staring up. A pink donut stops right in front of the lens.
  //   Camera: low on the sand looking up the lines to the surface, pushing in (lens 21).
  (S, cam) => { const E = W(S, cam); const P = [[-5.4, 3.5, 18], [-0.6, 1.2, -8], [4.6, 3.8, -24], [9.4, 0.6, 12]].map(([x, z, ry], i) => towns(S, i, 'suspicious', [x, 0, z], ry)); const kinds = ['taco', 'pizza', 'chicken', 'burger', 'donut'], HP = [[-4.2, 5.4, 6.2], [0.2, 5.6, 4.2], [5.6, 5.3, 6.6], [10.2, 5.8, 3.4], [2.0, 3.3, 11.2]]; const H = kinds.map(k => HK(S, k));
    return (t, d) => { E.update(t); H.forEach((h, i) => { const dy = hn([[-0.5 + i * 0.12, 26], [0.55 + i * 0.14, 0]], t); h.position.set(HP[i][0], HP[i][1] + dy + Math.sin(t * 1.8 + i) * 0.1, HP[i][2]); h.rotation.z = Math.sin(t * 1.4 + i) * 0.05; h.bait.rotation.y = Math.sin(t * 0.9 + i) * 0.5; });
      P.forEach((A, i) => { const bk = sm(t, 0.3 + i * 0.1, 1.3 + i * 0.1); A.root.position.z = [3.5, 1.2, 3.8, 0.6][i] - bk * 1.1; const w = walk(t, 0.8, 16 * (1 - bk)); A.pose(ps(idle(t, 1, i), { rLeg: -w.rLeg * (bk < 1 ? 1 : 0), lLeg: -w.lLeg * (bk < 1 ? 1 : 0), lean: -7, rUp: 14 + bk * 10, lUp: 14 + bk * 10 }, look(lookAt(A, hp(H[i])), 0.7))); face(A, t, [[0, i % 2 ? 'suspicious' : 'nervous'], [0.7 + i * 0.12, i === 1 ? 'drool' : 'worried']]); });
      C(cam, t / d, [3.4, 1.3, 17.5], [2.9, 1.5, 15.4], [1.4, 6.4, 3], [1.4, 8.2, 3], 21); }; },
  // 3 — It got my mailman with a donut.
  //   Blocking: outside the POST OFFICE. Gus sorts a letter; the pink donut settles in front of his nose. He looks left, looks right, bites — and is gone, cap and all. His letters flutter down.
  //   Camera: 3/4 medium, tilting up after him (lens 28).
  vignette(MAIL, 'mail', 'donut', [-19, 0, -3], 28, (cam, p, k) => C(cam, p, [-13.2, 3.3, 6.4], [-13.9, 3.7, 5.2], [-18.6, 4.3 + k * 7, -3], [-18.6, 4.5 + k * 7, -3], 28), { tb: 0.6, side: -1.15, first: 'flat', pre: (t, TB) => ({ lFwd: 55, lUp: -10, turn: sml([[TB - 1.1, 0], [TB - 0.85, -38], [TB - 0.55, 38], [TB - 0.3, 0]], t) }),
    extra: (S, A) => { const L = [...Array(5)].map((_, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.5, 0.03), new THREE.MeshStandardMaterial({ color: 0xfbf8ee })); S.add(m); return m; }); return (t, d, TB, b) => L.forEach((m, i) => { if (b.u <= 0) { const h = pinky(A, 'L'); m.position.set(h.x, h.y + i * 0.02, h.z + 0.1); m.rotation.set(0.3, 0.5, 0); } else { const u = t - TB - 0.14; m.position.set(-19 + Math.sin(u * 2 + i * 1.7) * (0.8 + i * 0.3) + (i - 2) * 0.5, Math.max(0.05, 3.4 + u * 3 - u * u * (1.3 + i * 0.25)), -2.6 + Math.cos(u * 1.6 + i) * 0.6); m.rotation.set(u * 3 + i, u * 2, i); } }); } }),
  // 4 — It got my dentist with a taco.
  //   Blocking: Dr. Molar at her door, arms folded, shaking her head at the taco. It swings closer. She breaks.
  //   Camera: medium from the street, the tooth sign over her shoulder (lens 30).
  vignette(DENT, 'dent', 'taco', [19.2, 0, -8.4], -24, (cam, p, k) => C(cam, p, [14.6, 3.5, 1.4], [15.1, 3.8, 0.2], [19.4, 4.3 + k * 7, -8.4], [19.4, 4.5 + k * 7, -8.4], 30), { tb: 0.62, side: 1.15, first: 'stern', pre: (t, TB) => ({ rFwd: 46, lFwd: 46, rUp: -34, lUp: -34, turn: Math.sin(t * 7) * 16 * (1 - sm(t, TB - 0.7, TB - 0.4)) }) }),
  // 5 — And Grandma Pearl with a roast chicken. Twice.
  //   Blocking: (a) Pearl outside her clam house grabs the whole roast chicken with both hands and goes up with it. (b) "Twice." — she is back, blanket, bib and cocoa, and a second chicken is already there. She doesn't even hesitate.
  //   Camera: (a) medium 3/4 (lens 28); (b) closer, lower (lens 32).
  (S, cam) => { const E = W(S, cam); const base = [-38.5, 0, -6]; E.focus(base[0], base[2]); const A = mk(S, PEARL, 'pearl', 'delighted', base, 20, 0.88), B = back(S, PEARL, 'pearl2', 'eager', base, 20, 0.88), H = HK(S, 'chicken'), H2 = HK(S, 'chicken'), fx = zipFx(S), fx2 = zipFx(S);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.56]); const on = k === 0; A.root.visible = H.visible = on; B.root.visible = H2.visible = B.cup.visible = !on;
      if (on) { const TB = d * 0.26; const b = bite(A, H, t, { t0: -0.4, tb: TB, base, ry: 20, side: -1.0 }); A.pose(ps(idle(t), b.u > 0 ? {} : hit([[0, { rFwd: 40, lFwd: 40 }], [TB - 0.3, { rFwd: 96, lFwd: 96, rUp: -12, lUp: -12 }]], t), b.pose)); face(A, t, [[0, 'delighted'], [TB - 0.1, 'bigmouth'], [TB + 0.1, 'gleeful']]); fx(t, base, TB + 0.14); const kk = sm(t, TB + 0.14, TB + 0.6); C(cam, p, [-33, 3.2, 3.4], [-33.6, 3.5, 2.4], [-38.4, 3.9 + kk * 6, -6], [-38.4, 4.0 + kk * 6, -6], 34); }
      else { const t1 = t - d * 0.56, TB = (d * 0.44) * 0.45; const b = bite(B, H2, t1, { t0: -0.5, tb: TB, base, ry: 20, side: -1.0 }); B.pose(ps(idle(t), b.u > 0 ? {} : CUP, b.pose)); B.H(t); face(B, t1, [[0, 'eager'], [TB - 0.1, 'bigmouth'], [TB + 0.1, 'gleeful']]); fx2(t1, base, TB + 0.14); const kk = sm(t1, TB + 0.14, TB + 0.5); C(cam, p, [-35.6, 2.6, 1.6], [-35.9, 2.8, 1.0], [-38.3, 3.9 + kk * 7, -6], [-38.3, 4.0 + kk * 7, -6], 32); } }; },
  // 6 — I'm Wade. I ring the hook bell in Low Tide.
  //   Blocking: (a) Wade hauls on the bell rope with his whole body; the HOOK BELL swings over him. (b) he lets go, thumbs at himself: a proud man with one job.
  //   Camera: (a) low from the street, bell and bright water above him (lens 24); (b) close 3/4, push (lens 34).
  (S, cam) => { const E = W(S, cam); E.focus(11, -4); const A = wade(S, 'determined', [12.7, 0, -4.4], -72);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.5]); const pull = Math.sin(t * 7.5); if (k === 0) { E.bell.rotation.z = Math.sin(t * 7.5 - 0.6) * 0.5; A.pose(ps({ rFwd: 118 + pull * 26, lFwd: 110 + pull * 26, rUp: -8, lUp: -8, lean: 6 + pull * 9, bob: -0.12 + pull * 0.12, rLeg: 6, lLeg: -8, turn: 40, nod: -8 })); face(A, t, [[0, 'determined']]); C(cam, p, [5.6, 1.7, 5.4], [6.4, 2.0, 4.2], [11.2, 6.3, -5], [11.2, 6.7, -5], 24); }
      else { E.bell.rotation.z = Math.sin(t * 7.5 - 0.6) * 0.5 * Math.exp(-(t - d * 0.5) * 2); const u = t - d * 0.5; A.root.rotation.y = -30 * D; A.pose(ps(idle(t), hit([[0, { rFwd: 100, lFwd: 90 }], [0.3, { rFwd: 116, rUp: -34, lUp: 26 }], [d * 0.36, { rFwd: 30, lUp: 10 }]], u), talk(t, 0.8))); face(A, t, [[0, 'cheerful'], [d * 0.86, 'proud']]); faceCam(cam, p, hw(A), -30, { dist: 8.2, lens: 34, side: 0.9, up: 0.0 }); } }; },
  // 7 — Our town sits on the bottom of the sea.
  //   Blocking: the whole of Low Tide: five tiny neighbours on the street, the fish school over the roofs, a whale far off, light coming down in shafts.
  //   Camera: crane up and back from the street until the town is small in the blue (lens 20). SCALE SHOT.
  (S, cam) => { const E = W(S, cam); const P = [[-14, 4, 90], [-3, 6, -90], [7, 2, 90], [16, 5, -90], [-24, 3, 90]].map(([x, z, ry], i) => towns(S, i + 4, 'happy', [x, 0, z], ry)); E.whales[0].visible = true; E.whales[0].position.set(-60, 44, -90); E.whales[0].rotation.y = 0.3;
    return (t, d) => { E.update(t); E.whales[0].position.x = -60 + t * 3; P.forEach((A, i) => { const dir = i % 2 ? -1 : 1; A.root.position.x = [-14, -3, 7, 16, -24][i] + dir * t * 1.5; A.pose(ps(walk(t + i, 0.9, 30))); }); C(cam, t / d, [2, 5, 24], [14, 44, 66], [0, 6, -6], [0, 12, -8], 20); }; },
  // 8 — Everyone it takes comes back an hour later.
  //   Blocking: Gus comes down out of the blue, slowly, feet first, arms out, like a man in a lift — and touches down in a puff of sand. Wade and two neighbours watch him all the way.
  //   Camera: low and wide, tilting down with him (lens 24).
  (S, cam) => { const E = W(S, cam); const A = back(S, MAIL, 'mail', 'blank', [-3, 20, 3], 10), Wd = wade(S, 'worried', [5.2, 0, 1.4], -42), P = [towns(S, 2, 'gasp', [-10.4, 0, 0.4], 50), towns(S, 5, 'nervous', [-9.4, 0, 6.2], 70)]; const dust = puff(S, 12, 0xf2e2b8);
    return (t, d) => { E.update(t); const land = d * 0.66; const y = 17 * Math.pow(1 - ramp(t, -0.2, land), 1.6); A.root.position.y = y - 0.25 * Math.sin(ramp(t, land, land + 0.4) * Math.PI); A.pose(ps(idle(t), { rUp: 52 + Math.sin(t * 3) * 8, lUp: 52 - Math.sin(t * 3) * 8, rLeg: Math.sin(t * 2.2) * 8, lLeg: -Math.sin(t * 2.2) * 8, bodyTilt: Math.sin(t * 1.6) * 3 * (y > 0.2 ? 1 : 0) }, t > land ? { rUp: -40, lUp: -40 } : {})); A.H(t); dust(t, [-3, 0.3, 3], land, 2.6, 0.9);
      const hA = [-3, y + 4.4, 3]; [Wd, ...P].forEach((B, i) => B.pose(ps(idle(t, 1, i + 2), look(lookAt(B, hA), 0.7), i === 0 ? { rFwd: 30 } : { rUp: 20, lUp: 20 }))); face(Wd, t, [[0, 'worried'], [land, 'relieved']]);
      C(cam, t / d, [3.6, 1.7, 15.5], [3.0, 2.1, 13.6], [-2.2, 4.6 + y * 0.62, 3], [-2.2, 4.4 + y * 0.62, 3], 24); }; },
  // 9 — Wrapped in a blanket. Holding a cup of cocoa.
  //   Blocking: close on Gus: plaid blanket to his chin, cocoa in both hands, the thousand-yard stare. He takes a tiny sip without blinking.
  //   Camera: close, front 3/4, slow push (lens 36).
  (S, cam) => { const E = W(S, cam); const A = back(S, MAIL, 'mail', 'blank', [-3, 0, 3], 10);
    return (t, d) => { E.update(t); const sip = sml([[d * 0.5, 0], [d * 0.64, 1], [d * 0.86, 1], [d * 0.98, 0]], t); A.pose(ps(idle(t, 0.6), { rFwd: 58 + sip * 58, rUp: -8 - sip * 12, lFwd: 50, lUp: -14, nod: sip * 5, bodyTurn: Math.sin(t * 31) * 0.5 })); A.H(t); faceCam(cam, t / d, hw(A), 10, { dist: 7.2, lens: 36, side: 0.9, up: -0.25, look: -0.75, push: 0.9 }); }; },
  // 10 — And wearing a bright orange bib.
  //   Blocking: the camera drops from his face to the ORANGE bib; behind him two neighbours point at it and back away.
  //   Camera: tilt down + push onto the bib (lens 38).
  (S, cam) => { const E = W(S, cam); const A = back(S, MAIL, 'mail', 'blank', [-3, 0, 3], 10), P = [towns(S, 2, 'gasp', [-8.6, 0, -2.6], 30), towns(S, 5, 'terror', [3.0, 0, -3.6], -20)];
    return (t, d) => { E.update(t); A.pose(ps(idle(t, 0.6), { rFwd: 30, rUp: 30, lFwd: 30, lUp: 30, nod: sm(t, d * 0.3, d * 0.6) * 22 })); A.H(t); face(A, t, [[0, 'blank'], [d * 0.55, 'confused']]); P.forEach((B, i) => { B.root.position.z = [-2.6, -3.6][i] - sm(t, d * 0.3, d * 0.9) * 1.2; B.pose(ps(idle(t, 1, i), hit([[0, {}], [d * 0.3 + i * 0.15, { rFwd: 86, rUp: i ? 14 : -14, lean: -8 }]], t))); });
      C(cam, t / d, [-1.9, 4.5, 10.2], [-2.5, 3.5, 8.2], [-3, 4.6, 3], [-3, 3.25, 3], 38); }; },
  // 11 — We know what a bib means. It's getting hungry.
  //   Blocking: nine of us in the square. Wade points at the bib, then straight up; everybody's eyes follow. The shadow of something enormous slides over the whole town and the light goes with it.
  //   Camera: low, wide, tilting up as the shadow crosses (lens 22). SHADOW SHOT + crowd.
  (S, cam) => { const E = W(S, cam); const A = back(S, MAIL, 'mail', 'worried', [-2.25, 0, 5], 0), Wd = wade(S, 'stern', [2.4, 0, 5], -30); const spots = [[-7.0, 5.4], [7.1, 5.2], [-10, 1.4], [-5, 1.2], [0, 1.0], [5, 1.3], [10, 1.5]]; const P = spots.map(([x, z], i) => towns(S, i + 8, 'nervous', [x, 0, z], 0));
    return (t, d) => { E.update(t); const sx = lerp(-70, 60, ramp(t, d * 0.15, d * 1.05)), k = Math.exp(-Math.pow(sx / 30, 2)); E.shade(sx, 2, 1); E.sun.intensity = 2.5 * (1 - 0.72 * k); const up = sm(t, d * 0.36, d * 0.5);
      Wd.pose(ps(idle(t), hit([[0, { rFwd: 80, rUp: -34 }], [d * 0.36, { rFwd: 80, rUp: -34 }], [d * 0.48, { rFwd: 168, rUp: 4 }]], t), talk(t, 0.7), { turn: -20 * (1 - up), nod: -18 * up })); face(Wd, t, [[0, 'stern'], [d * 0.6, 'scared']]);
      A.pose(ps(idle(t, 0.6), CUP, { nod: -20 * up })); A.H(t); face(A, t, [[0, 'worried'], [d * 0.6, 'terror']]);
      P.forEach((B, i) => { const u = sm(t, d * 0.4 + i * 0.05, d * 0.55 + i * 0.05); B.pose(ps(idle(t, 1, i), { nod: -26 * u, lean: -5 * u, rFwd: 30 * u, lFwd: 30 * u, bob: -0.1 * k })); face(B, t, [[0, i % 2 ? 'nervous' : 'worried'], [d * 0.62 + i * 0.04, i % 3 ? 'terror' : 'gasp']]); });
      C(cam, t / d, [0.4, 1.4, 23.5], [0.2, 1.7, 21.5], [0, 4.8, 3], [0, 6.6, 3], 21); }; },
  // 12 — Nobody remembers much. A bright light. A loud voice.
  //   Blocking: what Gus remembers (flashback grade): looking straight up into a blinding white light, a dark figure leaning over with a cone at its mouth, two more reaching down. Rings of sound come out of the cone.
  //   Camera: flat on its back, drifting and rolling like a man who just woke up (lens 20). PLANT: the megaphone + the light (pays off at 33–34).
  (S, cam) => { S.background = new THREE.Color(0x0b2a4a); S.fog = new THREE.Fog(0x0b2a4a, 10, 60); S.userData.look = 'flash'; S.userData.faceFill = false; S.add(new THREE.HemisphereLight(0x6a90c0, 0x0a1420, 0.25)); const bl = new THREE.PointLight(0xffffff, 900, 80, 1.4); bl.position.set(0, 13, -7); S.add(bl);
    const g1 = glow59(0xffffff, 26, 1), g2 = glow59(0xfff0c0, 60, 0.55); g1.position.set(0, 12.5, -6); g2.position.copy(g1.position); S.add(g1, g2); const dk = new THREE.Mesh(new THREE.BoxGeometry(40, 3, 6), new THREE.MeshStandardMaterial({ color: 0x0a141e })); dk.position.set(0, 1.5, -2.6); S.add(dk);
    const M = marge(S, 'yell', [0, 3, -1.6], 0), H0 = hand_(S, 0, 'flat', [-5.2, 3, -1.4], 28), H1 = hand_(S, 1, 'flat', [5.2, 3, -1.4], -28); const rg = rings54(S, 6, 0xffffff);
    return (t, d) => { M.pose(ps(idle(t), MEGA, { lean: 26, nod: 18, lUp: 30 })); M.G(0.5); [H0, H1].forEach((A, i) => A.pose(ps(idle(t, 1, i), { lean: 30, nod: 20, rFwd: 70 + Math.sin(t * 2 + i) * 8, lFwd: 70 - Math.sin(t * 2 + i) * 8 }))); const pulse = 1 + Math.sin(t * 9) * 0.06 + sm(t, d * 0.3, d * 0.5) * 0.5; g1.scale.setScalar(26 * pulse); g2.scale.setScalar(60 * pulse);
      const mp = M.mega.position; rg(t - d * 0.55, [mp.x, mp.y, mp.z + 1.4], [0, -0.45, 1], t > d * 0.55 ? 1 : 0, { len: 12, r0: 0.7, grow: 4.5, rate: 2.2 });
      C(cam, t / d, [Math.sin(t * 1.3) * 0.7, 0.5, 8.6], [Math.sin(t * 1.3) * 0.7, 0.7, 7.6], [0, 7.4, -1.6], [0, 7.8, -1.6], 20); cam.rotation.z += Math.sin(t * 1.1) * 0.09; }; },
  // 13 — "And then it squeezed me," said the mailman.
  //   Blocking: Gus, still in the blanket, hugs himself and shudders as he tells it; Wade recoils — worried, then appalled.
  //   Camera: two-shot (lens 24), slow push.
  (S, cam) => { const E = W(S, cam); const A = back(S, MAIL, 'mail', 'worried', [-2.7, 0, 3], 34), Wd = wade(S, 'worried', [3.1, 0, 3], -40);
    return (t, d) => { E.update(t); const sq = sm(t, d * 0.28, d * 0.45); A.pose(ps(idle(t, 0.6), talk(t, 1), { rFwd: 58 + sq * 14, rUp: -8 - sq * 30, lFwd: 50 + sq * 26, lUp: -10 - sq * 34, bodyTurn: Math.sin(t * 28) * 1.6 * sq, lean: sq * 5 }, look(lookAt(A, hd(Wd)), 0.4))); A.H(t); face(A, t, [[0, 'worried'], [d * 0.3, 'frazzled']]);
      Wd.pose(ps(idle(t), look(lookAt(Wd, hd(A)), 0.5), hit([[0, {}], [d * 0.5, {}], [d * 0.62, { lean: -9, rUp: 26, lUp: 26, rFwd: 24, lFwd: 24 }]], t))); face(Wd, t, [[0, 'worried'], [d * 0.55, 'appalled']]);
      C(cam, t / d, [0.9, 4.3, 21], [0.6, 4.3, 19], [0.2, 4.0, 3], [0.2, 4.0, 3], 24); }; },
  // 14 — Mayor Brine gave me one week.
  //   Blocking: the mayor on the town hall steps, top hat, sash, one finger up; Wade below him with his back to us, shoulders dropping.
  //   Camera: low over Wade's shoulder, up at the mayor and the columns (lens 26). Low "hero" angle on the man with the power.
  (S, cam) => { const E = W(S, cam); E.focus(0, -8); const M = mk(S, MAYOR, 'mayor', 'stern', [0, 1.0, -12.8], 0), Wd = wade(S, 'worried', [4.3, 0, -6.6], 172);
    return (t, d) => { E.update(t); M.pose(ps(idle(t), anticipate(t, d * 0.3), hit([[0, { rFwd: 20, lUp: 24 }], [d * 0.3, { rFwd: 150, rUp: 6, lUp: 30, lean: 6 }], [d * 0.75, { rFwd: 144, rUp: 8, lUp: 30, lean: 8 }]], t), look(lookAt(M, hd(Wd)), 0.6), talk(t, 0.5))); face(M, t, [[0, 'stern'], [d * 0.3, 'scold']]);
      Wd.pose(ps(idle(t), { nod: -14, bob: -0.14 * sm(t, d * 0.4, d * 0.7), rUp: 12, lUp: 12 })); C(cam, t / d, [1.2, 1.5, 1.6], [1.0, 1.8, 0.4], [0.3, 5.3, -12.4], [0.2, 5.7, -12.6], 26); }; },
  // 15 — "One more hook, and we move to the Trench."
  //   Blocking: close on the mayor: the finger, then the whole arm swings out toward the dark edge of the map; his beard does the talking.
  //   Camera: close, low, push (lens 34).
  (S, cam) => { const E = W(S, cam); E.focus(0, -8); const M = mk(S, MAYOR, 'mayor', 'scold', [0, 1.0, -12.8], 0);
    return (t, d) => { E.update(t); M.pose(ps(idle(t), talk(t, 1), anticipate(t, d * 0.5), hit([[0, { rFwd: 146, rUp: 8 }], [d * 0.42, { rFwd: 146, rUp: 8 }], [d * 0.56, { rFwd: 20, rUp: 0, lUp: 96, lFwd: 10, bodyTurn: 12 }]], t), { nod: 8 })); face(M, t, [[0, 'scold'], [d * 0.56, 'furious']]); faceCam(cam, t / d, hw(M), 0, { dist: 7.6, lens: 34, side: -0.9, up: -1.1, look: -0.2, push: 0.9 }); }; },
  // 16 — The Trench is dark. The neighbors glow. And bite.
  //   Blocking: (a) THE TRENCH: black rock, a crooked WELCOME (ish) sign, eyes in every cave. Three green lures blink on, one at a time. (b) "And bite." — the biggest neighbour lunges at the lens, jaw open.
  //   Camera: (a) slow push down the trench (lens 22); (b) locked low, a shake on the snap (lens 20). Cool blue + ONE accent colour (lure green).
  (S, cam) => { const E = trench59(S); cam.far = 600; cam.updateProjectionMatrix(); const key = new THREE.PointLight(0x9ab8ff, 26, 40, 1.5); key.position.set(-1, 7, 6); S.add(key);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.68]); E.anglers.forEach((a, i) => a.on(sm(t, d * (0.12 + i * 0.16), d * (0.2 + i * 0.16)) * (0.85 + Math.sin(t * 9 + i) * 0.15)));
      if (k === 0) { E.anglers.forEach((a, i) => a.jaw(0.15 + Math.sin(t * 1.5 + i) * 0.1)); C(cam, p, [-0.6, 3.0, 12], [-0.2, 3.6, 7.4], [0.4, 7, -18], [0.6, 8.2, -24], 22); }
      else { const a = E.anglers[2], u = t - d * 0.68, snap = d * 0.32 * 0.42; a.g.position.set(1, lerp(13, 6.4, sm(u, 0, snap)), lerp(-40, -6.5, sm(u, 0, snap))); a.jaw(u < snap ? 0.3 + ramp(u, 0, snap) * 0.9 : Math.max(0, 1.2 - (u - snap) * 14)); C(cam, p, [0.6, 3.6, 6.4], [0.6, 3.7, 6.0], [1, 6.2, -6], [1, 6.2, -6], 20); shake(cam, u, snap, 1.3, 0.4); } }; },
  // 17 — So I rang the bell. I put up signs.
  //   Blocking: (a) Wade on the rope like a man starting a lawnmower; two neighbours cover their ears. (b) he hammers a sign into the sand: DO NOT EAT THE BAIT — two more already stand behind it.
  //   Camera: (a) low wide, bell above (lens 24); (b) medium 3/4 on the hammering (lens 28).
  (S, cam) => { const E = W(S, cam); const A = wade(S, 'determined', [12.7, 0, -4.4], -72), P = [towns(S, 3, 'wince', [18.4, 0, -2.2], -60), towns(S, 6, 'wince', [16.4, 0, 2.6], -50)];
    const sg = signPost59([['DO NOT', 0.8], ['EAT THE BAIT', 1]]); sg.position.set(-4.2, 0, 2); S.add(sg); const s2 = signPost59([['NO', 0.8], ['SNACKING', 1]], { bg: '#ffffff' }); s2.position.set(-9.5, 0, -2.5); s2.rotation.y = 0.2; S.add(s2); const s3 = signPost59([["IT'S A", 0.8], ['TRAP', 1.2]], { bg: '#ffe04a' }); s3.position.set(1.6, 0, -4.4); s3.rotation.y = -0.15; S.add(s3);
    const ham = new THREE.Group(); const hm = new THREE.MeshStandardMaterial({ color: 0x6a4a2a }); const hh = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.1, 0.14), hm); hh.position.y = 0.4; const hd_ = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.36, 0.36), new THREE.MeshStandardMaterial({ color: 0x8a96a2, metalness: 0.7, roughness: 0.3 })); hd_.position.y = 1.0; ham.add(hh, hd_); S.add(ham);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.46]); ham.visible = k === 1; if (k === 0) { const pull = Math.sin(t * 10); E.bell.rotation.z = Math.sin(t * 10 - 0.6) * 0.62; place(A, 12.7, 0, -4.4, -72); A.pose(ps({ rFwd: 118 + pull * 30, lFwd: 110 + pull * 30, rUp: -8, lUp: -8, lean: 6 + pull * 12, bob: -0.14 + pull * 0.14, rLeg: 8, lLeg: -10, turn: 40, nod: -8 })); P.forEach((B, i) => B.pose(ps(idle(t, 1, i), { rFwd: 132, lFwd: 132, rUp: -22, lUp: -22, lean: 8, nod: 12 }))); C(cam, p, [3.2, 1.6, 9.2], [3.8, 1.9, 8.0], [10.2, 5.4, -4.6], [10.4, 5.9, -4.6], 24); }
      else { place(A, -7.1, 0, 2.5, 62); const u = t - d * 0.46, bt = (u * 3.4) % 1, sw = bt < 0.6 ? bt / 0.6 : 1 - (bt - 0.6) / 0.4; A.pose(ps({ rFwd: 150 - sw * sw * 86, rUp: 4, lFwd: 50, lUp: -10, lean: 4 + sw * 10, bob: -sw * 0.06, nod: 6 })); face(A, t, [[0, 'determined']]); const h = pinky(A, 'R'); ham.position.set(h.x, h.y - 0.2, h.z); ham.rotation.set(0, 62 * D, 0); ham.rotateX((150 - sw * sw * 86 - 60) * -D); sg.position.y = -0.5 * Math.min(1, Math.floor(u * 3.4 + 0.4) * 0.34) + 0.5; sg.rotation.z = bt > 0.55 && bt < 0.75 ? 0.03 : 0;
        C(cam, p, [-0.6, 3.4, 12.6], [-1.2, 3.6, 11.4], [-5.2, 3.5, 2.2], [-5.2, 3.7, 2.2], 28); } }; },
  // 18 — The bait just got better.
  //   Blocking: Wade steps back to admire his sign — and a steaming pizza glides down right in front of it. His face goes from proud to betrayed.
  //   Camera: close on Wade with the sign and the pizza beside him (lens 32).
  (S, cam) => { const E = W(S, cam); const A = wade(S, 'proud', [-0.4, 0, 2.6], -14); const sg = signPost59([['DO NOT', 0.8], ['EAT THE BAIT', 1]]); sg.position.set(-4.2, -0.5, 2); S.add(sg); const H = HK(S, 'pizza', 1.3);
    return (t, d) => { E.update(t); const dy = hn([[d * 0.1, 22], [d * 0.55, 0]], t); H.position.set(-4.2, 4.4 + dy + Math.sin(t * 2) * 0.06, 2.9); H.bait.rotation.y = Math.sin(t * 1.2) * 0.3; A.pose(ps(idle(t), hit([[0, { rUp: 34, lUp: 34 }], [d * 0.5, { rUp: 34, lUp: 34 }], [d * 0.68, { rUp: 8, lUp: 8, lean: -6 }]], t), look(lookAt(A, t > d * 0.4 ? hp(H) : [-4.2, 3.6, 2]), 0.32))); face(A, t, [[0, 'proud'], [d * 0.5, 'stunned'], [d * 0.8, 'unimpressed']]);
      C(cam, t / d, [-0.6, 4.0, 13], [-0.9, 4.1, 11.8], [-2.2, 4.1, 2.6], [-2.2, 4.2, 2.6], 28); }; },
  // 19 — Pizza. Then a birthday cake, with the candles lit.
  //   Blocking: (a) two neighbours lunge at the same pizza from both sides and go up nose to nose. (b) a birthday cake, candles burning under water, lights up a neighbour's face — sparkle eyes — gone.
  //   Camera: (a) wide two-shot, tilt up (lens 26); (b) close 3/4, warm candle light on the face (lens 32).
  (S, cam) => { const E = W(S, cam); const A = towns(S, 11, 'eager', [-4.6, 0, 2], 90), B = towns(S, 14, 'eager', [4.6, 0, 2], -90), Cc = towns(S, 9, 'awe', [9, 0, -2], -20); const H = HK(S, 'pizza', 1.2), H2 = HK(S, 'cake'), fx = zipFx(S), fx2 = zipFx(S); allow(S, ['town11', 'town14']);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.4]); if (k === 0) { E.focus(0, 2); const TB = d * 0.18, u = ramp(t, TB + 0.12, TB + 0.9), up = 150 * u * u, inn = sm(t, -0.1, TB); H.position.set(0, 4.3 + up, 2); H.bait.rotation.y = 0;
        [A, B].forEach((P, i) => { const s = i ? 1 : -1; place(P, s * lerp(4.6, 1.42, inn), up, 2, -s * 58); P.pose(ps(u > 0 ? { nod: -30, lean: -10, rLeg: Math.sin(t * 24) * 12, lLeg: -Math.sin(t * 24) * 12 } : ps(run(t, 1.6, 40), { lean: 16 }))); face(P, t, [[0, 'eager'], [TB, 'bugeyes']]); }); fx(t, [0, 0, 2], TB + 0.12); const kk = sm(t, TB + 0.12, TB + 0.6); C(cam, p, [0.6, 3.4, 13.6], [0.4, 3.6, 12.6], [0, 4.2 + kk * 6, 2], [0, 4.3 + kk * 6, 2], 26); }
      else { E.focus(9, -2); const t1 = t - d * 0.4, TB = d * 0.6 * 0.62; const b = bite(Cc, H2, t1, { t0: -0.2, tb: TB, base: [9, 0, -2], ry: -20, side: 1.2 }); Cc.pose(ps(idle(t), b.pose, b.u > 0 ? {} : { rUp: 20 + b.lean * 10, lUp: 20 + b.lean * 10 })); face(Cc, t1, [[0, 'awe'], [TB * 0.45, 'sparkle'], [TB - 0.1, 'bigmouth'], [TB + 0.1, 'bugeyes']]); fx2(t1, [9, 0, -2], TB + 0.14); const kk = sm(t1, TB + 0.14, TB + 0.5); C(cam, p, [4.6, 3.8, 6.4], [5.0, 4.0, 5.4], [8.7, 4.5 + kk * 6, -2], [8.7, 4.6 + kk * 6, -2], 32); } }; },
  // 20 — Then a couch. With a TV. Showing the big game.
  //   Blocking: (a) from behind: a three-seat couch comes down on two lines and bounces; a TV lands in front of it, the big game already on. Three neighbours drift toward it like moths. (b) reverse: all three on the couch, lit green by the game, cheering.
  //   Camera: (a) high behind the couch, toward the screen (lens 24); (b) low over the TV at three happy faces (lens 22).
  (S, cam) => { const E = W(S, cam); E.focus(0, 0); const co = couch59(); S.add(co); const tv = tv59(); S.add(tv); tv.rotation.y = Math.PI; const L = [HK(S, 'none'), HK(S, 'none'), HK(S, 'none')]; const P = [-4.6, 0, 4.6].map((x, i) => towns(S, 15 + i, 'awe', [x, 0, -1.9], 0));
    return (t, d) => { E.update(t); tv.userData.flick(t); const [k, p] = seg(t, d, [0.5]); const land = d * 0.2, y = t < land ? 24 * Math.pow(1 - t / land, 2) : Math.abs(Math.sin((t - land) * 9)) * 0.5 * Math.exp(-(t - land) * 5), y2 = t < land + 0.25 ? 24 * Math.pow(1 - t / (land + 0.25), 2) : 0;
      co.position.set(0, y, -2.4); tv.position.set(0, y2, 6.5); L[0].position.set(-7.4, y + 3.2, -2.4); L[1].position.set(7.4, y + 3.2, -2.4); L[2].position.set(0, y2 + 5.8, 6.5);
      if (k === 0) { P.forEach((A, i) => { const x0 = [-10, 2.6, 10][i], z0 = [5, -10.5, 5][i]; const u = sm(t, land + 0.1 + i * 0.1, d * 0.5); place(A, lerp(x0, [-8, 2.6, 8][i], u), 0, lerp(z0, [3.4, -8, 3.4][i], u), [70, 0, -70][i]); A.pose(ps(walk(t, 0.9, 26), { rFwd: 30, lFwd: 30 })); face(A, t, [[0, 'awe'], [land + 0.3, 'sparkle']]); }); C(cam, p, [-4.6, 8.4, -14], [-3.8, 7.6, -12.4], [0.3, 3.0, 4], [0.3, 3.2, 4], 24); }
      else { const u = t - d * 0.5; P.forEach((A, i) => { place(A, [-4.6, 0, 4.6][i], 0, -1.9, 0); sitOn(A, 1.62); const ch = Math.max(0, Math.sin(u * 5 + i * 1.3)); A.pose(ps({ rLeg: 90, lLeg: 90 }, idle(t, 1, i), { rFwd: 40 + ch * 110, lFwd: 40 + ch * 110, bob: ch * 0.12, nod: 4 })); face(A, t, [[0, i === 1 ? 'haha' : 'gleeful']]); }); C(cam, p, [10.4, 3.0, 7.4], [9.6, 3.2, 6.6], [-0.6, 3.8, -2], [-0.6, 3.9, -2], 22); } }; },
  // 21 — I lost nine neighbors before halftime.
  //   Blocking: (a) the couch goes back up with all three still cheering at the screen, the TV after it; Wade sprints in, jumps for a couch leg and misses. (b) at the welcome board he changes POP. 412 to POP. 403, and turns to us. Deadpan.
  //   Camera: (a) wide, low, tilting up (lens 22); (b) medium on the board, he turns into a 3/4 (lens 30).
  (S, cam) => { const E = W(S, cam); const co = couch59(); S.add(co); const tv = tv59(); S.add(tv); tv.rotation.y = Math.PI; const L = [HK(S, 'none'), HK(S, 'none'), HK(S, 'none')]; const P = [-4.6, 0, 4.6].map((x, i) => towns(S, 15 + i, 'gleeful', [x, 0, -1.9], 0)); const A = wade(S, 'terror', [16, 0, 3], -90); const dust = puff(S, 10, 0xf2e2b8);
    return (t, d) => { E.update(t); tv.userData.flick(t); const [k, p] = seg(t, d, [0.5]); const vis = k === 0; co.visible = tv.visible = vis; P.forEach(B => { B.root.visible = vis; }); L.forEach(l => { l.visible = vis; });
      if (k === 0) { E.focus(0, 0); const u = ramp(t, 0.15, d * 0.5 + 0.4), y = 60 * u * u, y2 = 60 * Math.pow(ramp(t, 0.4, d * 0.5 + 0.6), 2); co.position.set(0, y, -2.4); tv.position.set(0, y2, 6.5); L[0].position.set(-7.4, y + 3.2, -2.4); L[1].position.set(7.4, y + 3.2, -2.4); L[2].position.set(0, y2 + 5.8, 6.5);
        P.forEach((B, i) => { place(B, [-4.6, 0, 4.6][i], y + 0.12, -1.9, 0); const ch = Math.max(0, Math.sin(t * 5 + i * 1.3)); B.pose(ps({ rLeg: 90, lLeg: 90 }, { rFwd: 40 + ch * 110, lFwd: 40 + ch * 110, bob: ch * 0.12 })); });
        const jt = d * 0.26, ru = ramp(t, 0, jt), j = ramp(t, jt, jt + 0.55), fall = ramp(t, jt + 0.55, jt + 0.75); place(A, lerp(18, 10.6, ru) - j * 1.6, Math.sin(j * Math.PI) * 3.4, 0.5, -90); A.pose(j <= 0 ? ps(run(t, 1.8, 46), { lean: 20 }) : fall < 1 ? { rUp: 160, lUp: 160, lean: 10 + j * 20, rLeg: -30, lLeg: 20 } : { lean: 84, rUp: 150, lUp: 150, nod: -30 }); if (fall >= 1) A.root.position.y = -0.6; face(A, t, [[0, 'terror'], [jt + 0.75, 'dizzy']]); dust(t, [9, 0.3, 0.5], jt + 0.72, 2.6, 0.8);
        C(cam, p, [15, 2.0, 15.5], [14.2, 2.2, 14.4], [1, 4.4, -1], [1, 9.5, -1], 22); }
      else { E.focus(-12, -4); const u = t - d * 0.5, dd = d * 0.5; E.pop(u > dd * 0.42 ? 1 : 0); const tr = sm(u, dd * 0.55, dd * 0.8); place(A, -9.3, 0, -5.0, lerp(262, 18, tr)); A.pose(ps(idle(t), u < dd * 0.5 ? { rFwd: 96 + Math.sin(u * 22) * 8, rUp: 10 + Math.cos(u * 22) * 8, lean: 4 } : { rFwd: 96 * (1 - tr), lean: 0 })); face(A, t, [[0, 'unimpressed'], [d * 0.5 + dd * 0.6, 'flat']]);
        C(cam, p, [-11.6, 3.7, 5.6], [-11.4, 3.7, 4.6], [-10.9, 3.9, -6], [-10.8, 3.9, -6], 26); } }; },
  // 22 — I tried to cut a line. It was steel.
  //   Blocking: (a) Wade, on tiptoe, takes giant red scissors to a line with a cheeseburger on it. He squeezes with both hands. (b) the blades on the line: sparks.
  //   Camera: (a) medium 3/4 (lens 30); (b) tight on the scissors (lens 44).
  (S, cam) => { const E = W(S, cam); const A = wade(S, 'determined', [-2.3, 0, 2], 78); const H = HK(S, 'burger'); H.position.set(0, 2.9, 2); const sc = scissors59(); sc.scale.setScalar(1.25); S.add(sc); const sp = burst44(S, 30, 0xffd060), sp2 = burst44(S, 30, 0xffffff);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.5]); const sn = d * 0.56, cl = sml([[sn - 0.5, 0.5], [sn - 0.3, 0.6], [sn, 0], [sn + 0.2, 0.08], [sn + 0.35, 0]], t), strain = sm(t, sn, sn + 0.3) * (0.5 + Math.sin(t * 40) * 0.5);
      A.pose(ps(idle(t, 0.5), { rFwd: 104, lFwd: 100, rUp: -14 - cl * 8, lUp: -14 - cl * 8, lean: 8, bob: 0.22, rLeg: -6, lLeg: -6, nod: -4, bodyTurn: strain * 1.5 })); face(A, t, [[0, 'determined'], [sn, 'furious'], [d * 0.88, 'confused']]);
      const a = pinky(A, 'R'), b = pinky(A, 'L'); sc.position.set((a.x + b.x) / 2 + 0.2, (a.y + b.y) / 2 + 0.05, (a.z + b.z) / 2 + 0.05); sc.rotation.set(0, 0, -Math.PI / 2); sc.userData.a.rotation.z = cl * 0.5; sc.userData.b.rotation.z = -cl * 0.5; sp(t, [0.05, sc.position.y, 2.05], sn, { speed: 5, size: 0.35, life: 0.5, grav: 8 }); sp2(t, [0.05, sc.position.y, 2.05], sn + 0.22, { speed: 4, size: 0.3, life: 0.4, grav: 8 }); H.rotation.z = Math.sin(t * 30) * 0.02 * sm(t, sn, sn + 0.1) * (1 - sm(t, sn + 0.3, sn + 0.6));
      if (k === 0) C(cam, p, [3.9, 3.9, 11.4], [3.4, 4.1, 10.2], [-0.9, 4.2, 2], [-0.9, 4.4, 2], 30); else { C(cam, p, [1.9, 5.0, 7.6], [1.6, 5.0, 7.0], [-0.3, sc.position.y, 2], [-0.3, sc.position.y, 2], 44); shake(cam, t, sn, 0.4, 0.3); } }; },
  // 23 — It cut my scissors.
  //   Blocking: one blade drops off and sticks in the sand. Wade looks at the handle in his hand. Then at us.
  //   Camera: medium close, he turns his head to the lens (lens 36).
  (S, cam) => { const E = W(S, cam); const A = wade(S, 'confused', [-2.3, 0, 2], 78); const H = HK(S, 'burger'); H.position.set(0, 2.9, 2); const sc = scissors59(); sc.scale.setScalar(1.25); S.add(sc); const bl = sc.userData.blade; const dust = puff(S, 6, 0xf2e2b8);
    return (t, d) => { E.update(t); const dr = d * 0.2, u = ramp(t, dr, dr + 0.45), tn = sm(t, d * 0.55, d * 0.75); A.pose(ps(idle(t, 0.6), { rFwd: 96, rUp: -10, lFwd: 20, nod: 14 * (1 - tn) + 2, turn: -58 * tn })); face(A, t, [[0, 'confused'], [dr + 0.4, 'stunned'], [d * 0.6, 'flat']]);
      const a = pinky(A, 'R'); sc.position.set(a.x + 0.15, a.y + 0.05, a.z + 0.05); sc.rotation.set(0, 0, -Math.PI / 2); bl.position.set(0.06 + u * 0.4, 0.85 - u * u * 3.3, 0); bl.rotation.z = -0.12 - u * 2.4; dust(t, [-0.3, 0.2, 2], dr + 0.45, 1.4, 0.6);
      C(cam, t / d, [2.9, 4.3, 10.2], [2.5, 4.4, 9.2], [-1.5, 4.2, 2], [-1.7, 4.4, 2], 36); }; },
  // 24 — Then, on Friday, the whole sky filled with hooks.
  //   Blocking: (a) straight up from the sand: a hundred and seventy lines coming down out of the light at once, a snack on every one; Wade tiny at the bottom of the frame, head back. (b) the whole town from above, lines falling among the roofs like rain.
  //   Camera: (a) worm's eye, tilting up (lens 18); (b) high wide, drifting (lens 20). SCALE SHOT ×2.
  (S, cam) => { const E = W(S, cam); const A = wade(S, 'scared', [1.2, 0, 5], 165);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.5]); E.swarm(lerp(0.2, 1, t / d)); A.pose(ps(idle(t), { nod: -32, lean: -8, rUp: 22, lUp: 22 })); if (k === 0) C(cam, p, [3.4, 1.0, 14], [3.0, 1.1, 12.6], [0, 16, -4], [0, 24, -6], 18); else C(cam, p, [20, 22, 38], [17, 20, 34], [0, 9, -8], [0, 8, -8], 20); }; },
  // 25 — Hundreds. One snack for every person in town.
  //   Blocking: a line of neighbours on Main Street, each one nose to nose with a personal snack. A small one reaches up; the next one along slaps the hand down without looking away from her own taco.
  //   Camera: tracking along the faces at snack height (lens 30).
  (S, cam) => { const E = W(S, cam); E.swarm(1); const kinds = ['donut', 'burger', 'taco', 'pizza', 'chicken', 'cake']; const P = kinds.map((_, i) => mk(S, { ...(i === 2 ? { skin: 'tan', shirt: 0x4a9a9a, shirtStyle: 'stripes', pants: 0x3a3a40, hair: 'puffs', hairCol: 0x1a1410, freckles: true } : {}), ...(i === 2 ? {} : (i => ({ skin: ['light', 'brown', 'yellow', 'pale', 'tan', 'light'][i], shirt: [0xc0563a, 0x8a5aa8, 0, 0xd8b040, 0x6a9a5a, 0xd87a9a][i], shirtStyle: ['plaid', 'sweater', 'tee', 'shirt', 'hoodie', 'stripes'][i], pants: 0x3a3a48, hair: ['receding', 'braids', 'short', 'bun', 'afro', 'long'][i], hairCol: [0x8a5a2a, 0x1a1410, 0, 0x9a9aa0, 0x1a1410, 0xd8b060][i], ...(i === 0 ? { beard: 'goatee' } : {}), ...(i === 3 ? { wrinkles: true, outfit: ['glasses'] } : {}) }))(i)) }, 'row' + i, 'drool', [-12 + i * 4.8, 0, 2], 0, i === 2 ? 0.7 : 1)); const H = kinds.map((kd, i) => HK(S, kd, i === 2 ? 0.8 : 1));
    return (t, d) => { E.update(t); const slap = d * 0.52; P.forEach((A, i) => { const sc = A.s, x = -12 + i * 4.8; H[i].position.set(x + Math.sin(t * 1.5 + i) * 0.08, 3.05 * sc + (i === 2 ? 2.6 : 0) + Math.sin(t * 2 + i * 1.7) * 0.08, 2 + 1.45); H[i].bait.rotation.y = Math.sin(t * 0.9 + i) * 0.4;
        if (i === 2) { A.pose(ps(idle(t, 1, i), hit([[0, { rUp: 100 }], [slap - 0.5, { rUp: 150, bob: 0.15 }], [slap, { rUp: 150, bob: 0.15 }], [slap + 0.12, { rUp: 20, bob: 0 }]], t), { nod: -22 })); face(A, t, [[0, 'eager'], [slap, 'pout']]); }
        else if (i === 3) { A.pose(ps(idle(t, 1, i), anticipate(t, slap), hit([[0, {}], [slap - 0.12, { rUp: 40 }], [slap, { rUp: 86, rFwd: 10 }], [slap + 0.3, { rUp: 10 }]], t), look(lookAt(A, hp(H[i])), 0.4))); face(A, t, [[0, 'drool']]); }
        else { A.pose(ps(idle(t, 1, i), { lean: 4 + Math.sin(t * 1.2 + i) * 3, rUp: 12, lUp: 12 }, look(lookAt(A, hp(H[i])), 0.5))); face(A, t, [[0, ['drool', 'suspicious', '', '', 'sparkle', 'drool'][i]], [d * (0.3 + i * 0.1), 'drool']]); } });
      const x = lerp(-11, 10.5, t / d); C(cam, 0, [x - 1.5, 4.3, 11], [x - 1.5, 4.3, 11], [x + 0.6, 4.2, 2.4], [x + 0.6, 4.2, 2.4], 30); }; },
  // 26 — The mayor started packing up the town hall.
  //   Blocking: WE'RE MOVING across the columns, cartons marked TOWN HALL · FRAGILE on the steps. The mayor staggers past with two more — and a taco keeps pace with his face. He side-eyes it. He keeps walking. Mostly.
  //   Camera: medium, tracking with him, the hall behind (lens 26).
  (S, cam) => { const E = W(S, cam, { moving: true }); E.swarm(1); E.focus(0, -6); const M = mk(S, MAYOR, 'mayor', 'grumpy', [-5, 0, -5], 90); const b1 = carton59('TOWN HALL', 1.0), b2 = carton59('CLOCK', 0.8); S.add(b1, b2); const H = HK(S, 'taco');
    return (t, d) => { E.update(t); const x = lerp(-5.5, 2.2, t / d); place(M, x, 0, -5, 62); const w = walk(t, 0.95, 26); M.pose(ps({ rLeg: w.rLeg, lLeg: w.lLeg, bob: w.bob }, { rFwd: 62, lFwd: 62, rUp: -6, lUp: -6, lean: -6, bodyTilt: Math.sin(t * 3) * 3, turn: sml([[d * 0.3, 0], [d * 0.45, 46], [d * 0.7, 46], [d * 0.85, 0]], t) })); face(M, t, [[0, 'grumpy'], [d * 0.42, 'suspicious'], [d * 0.72, 'drool']]);
      M.root.updateMatrixWorld(true); const q = M.body.localToWorld(V(0, 0.2, 1.75)); b1.position.set(q.x, q.y, q.z); b1.rotation.set(0, 62 * D, Math.sin(t * 3) * 0.04); b2.position.set(q.x + Math.sin(t * 3) * 0.12, q.y + 1.62, q.z); b2.rotation.set(0, 62 * D + 0.2, Math.sin(t * 3 + 0.5) * 0.08);
      H.position.set(x + 3.1, 4.5 + Math.sin(t * 2.4) * 0.1, -3.6); H.bait.rotation.y = -0.5; C(cam, 0, [x + 2.6, 3.2, 6.6], [x + 2.6, 3.2, 6.6], [x + 0.6, 4.5, -6], [x + 0.6, 4.5, -6], 26); }; },
  // 27 — Somebody had to go up and tell it to stop.
  //   Blocking: Wade in a shaft of light, lines all round him, looking up. Worried — then the jaw sets.
  //   Camera: close, slightly low, push in (lens 36).
  (S, cam) => { const E = W(S, cam); E.swarm(1); const A = wade(S, 'worried', [0, 0, 4], 12); E.key(1.5, 9, 9, 30, 0xeaffff, 30);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), { nod: sml([[0, -4], [d * 0.3, -26], [d * 0.62, -26], [d * 0.85, -6]], t), rUp: 8, lUp: 8 }, hit([[0, {}], [d * 0.62, {}], [d * 0.76, { rFwd: 30, lFwd: 30, rUp: 20, lUp: 20, lean: 3 }]], t))); face(A, t, [[0, 'worried'], [d * 0.34, 'nervous'], [d * 0.66, 'determined']]); faceCam(cam, t / d, hw(A), 12, { dist: 9.2, lens: 34, side: -0.8, up: -0.5, look: 0.0, push: 1.3 }); }; },
  // 28 — So I put a cooking pot on my head.
  //   Blocking: he raises a steel pot in both hands like a crown and lowers it. Clonk. It sits over his eyes. He tips it back with one finger.
  //   Camera: medium close, front (lens 32).
  (S, cam) => { const E = W(S, cam); E.swarm(1); const A = wade(S, 'determined', [0, 0, 4], 0, { pot: true }); const pot = A.pot;
    return (t, d) => { E.update(t); const dn = d * 0.42, u = sml([[d * 0.12, 0], [dn, 1]], t), tip = sml([[d * 0.64, 0], [d * 0.78, 1]], t); pot.position.set(0, lerp(2.5, 0.42, u) + hn([[dn, 0.0], [dn + 0.08, -0.12], [dn + 0.3, 0]], t) + tip * 0.28, lerp(0.3, 0.05, u)); pot.rotation.set(-tip * 0.16, 0.5, 0);
      A.pose(ps(idle(t, 0.6), t < d * 0.6 ? { rUp: lerp(168, 128, u), lUp: lerp(168, 128, u), rFwd: 10, lFwd: 10 } : hit([[d * 0.6, { rUp: 128, lUp: 128 }], [d * 0.74, { rUp: 10, lUp: 10, rFwd: 132, lFwd: 0 }], [d * 0.92, { rUp: 8, lUp: 8, rFwd: 20 }]], t), { bob: hn([[dn, 0], [dn + 0.08, -0.1], [dn + 0.3, 0]], t) })); face(A, t, [[0, 'determined'], [dn, 'wince'], [d * 0.78, 'determined']]);
      faceCam(cam, t / d, hw(A), 0, { dist: 8.2, lens: 32, side: 0.5, up: 0.5, look: 0.25, push: 0.7 }); }; },
  // 29 — I picked the biggest hook. It had a cheeseburger.
  //   Blocking: (a) a hook the size of a door, a cheeseburger the size of a tractor tyre; Wade walks up to it, tiny, pot on his head. (b) his face: he is frightened, and he is also hungry.
  //   Camera: (a) low behind him, craning up the line (lens 22) — SCALE SHOT; (b) close 3/4 from the burger's side (lens 36).
  (S, cam) => { const E = W(S, cam); E.swarm(1); const A = wade(S, 'worried', [0.6, 0, 9], 180, { pot: true }); const H = HK(S, 'burger', 3.2); E.key(2, 6, -6, 26, 0xfff0d8, 26);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.52]); H.position.set(0, 5.0 + Math.sin(t * 1.3) * 0.12, -2); H.bait.rotation.y = t * 0.25;
      if (k === 0) { const z = lerp(7.4, 4.2, ramp(t, 0, d * 0.5)); place(A, -1.2, 0, z, 180); A.pose(ps(walk(t, 0.85, 26), { nod: -18 })); C(cam, p, [4.4, 1.2, 20], [3.6, 2.0, 18], [0.2, 5.0, -2], [0.2, 7.6, -2], 22); }
      else { place(A, 0.4, 0, 3.4, 164); A.pose(ps(idle(t), { nod: -12, rUp: 10, lUp: 10 }, hit([[d * 0.52, {}], [d * 0.8, { rFwd: 40, lFwd: 40, lean: 6 }]], t))); face(A, t, [[0, 'worried'], [d * 0.6, 'drool'], [d * 0.86, 'determined']]); faceCam(cam, p, hw(A), 164, { dist: 6.6, lens: 36, side: -1.3, up: 0.1, push: 0.7 }); } }; },
];
