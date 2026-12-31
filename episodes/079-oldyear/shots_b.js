// Episode 079 — lines 18–32: the sunrise at eleven at night, the snow lever, January the first, the big clock, the bite, midnight. + HOOK (line 1).
import * as THREE from 'three';
import { idle, walk, D, talk, lookAt, anticipate, page79, rooster45, ring57 } from '../../engine/kit.js';
import { DECK, SQ, C, CT, mk, six, seven, guest, sparks, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hn, sml, shake, look, face, hand, hold, hold2, allow, prone, supine, runTo, scene, flash, sitAt, SIT, hang, HANG, CRAWL, carry, partyPts, partyFn, CHEER, Y79, Q79, BS } from './common.js';
import { knob } from './shots_a.js';

// the big clock, with Six hanging from the minute hand: CLK(S, cam, m) → { E, A, U(t, m, pose, k) }  (m = minutes past eleven; A hangs from the brass crossbar)
export const CLK = (S, cam, f = 'determined', m = 59) => { const E = DECK(S, cam, { clock: [11, m] }); E.focus(-4, -10, 48, 34); const A = six(S, f, [0, 40, -10], 0); allow(S, ['six', '*'], ['seven', '*']);
  return { E, A, U(t, mm, pose = {}, k = 1) { E.update(t); E.clock(11, mm); A.pose(ps(HANG(t, k), { nod: 6 }, pose)); hang(A, E.bar(-0.48), 0); } }; };
// the baby hanging by both hands from a point
const dangle = (B, p, t, ry = 0, pose = {}, k = 1) => { B.pose(ps({ rUp: 172, lUp: 172, rLeg: Math.sin(t * 7) * 22 * k, lLeg: -Math.sin(t * 7 + 0.5) * 22 * k, bodyTilt: Math.sin(t * 3.4) * 6 * k }, pose)); hang(B, p, ry); };
const umb = (S, col) => { const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.ConeGeometry(2.5, 0.9, 10, 1, true), new THREE.MeshStandardMaterial({ color: col, roughness: 0.5, side: THREE.DoubleSide })); c.position.y = 3.3; g.add(c); const s = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 3.7, 6), new THREE.MeshStandardMaterial({ color: 0x2a2a2a })); s.position.y = 1.85; g.add(s); S.add(g); return g; };

// HOOK (line 1) — Ten seconds left. And I'm not letting go.
//   Blocking: frame 0 is already on Six's gritted teeth: he hangs by both hands from the minute hand of the giant clock, legs kicking, beard flying, dragging the hand back from twelve.
//   Camera: starts tight and low on his face, then rips back and up to show the whole glowing clock and the drop (lens 30 → 20). Shake on frame 0.
export const HOOK = (S, cam) => { const K = CLK(S, cam, 'furious', 59.8); S.userData.hook = true;
  return (t, d) => { K.U(t, 59.8 + Math.sin(t * 9) * 0.05, { nod: -8 + Math.sin(t * 11) * 4, bodyTilt: Math.sin(t * 6) * 7 }, 2.4); K.A.beard2.rotation.z = Math.sin(t * 7) * 0.3; face(K.A, t, [[0, 'furious'], [d * 0.62, 'yell']]); const h = hd(K.A); K.E.key(h[0] + 3, h[1] + 1, h[2] + 9, 1.0, 0, 0xffe6c8, 26);
    const p = sm(t, 0.35, d * 0.9); C(cam, p, [h[0] + 1.2, h[1] - 2.2, h[2] + 8.5], [h[0] + 10, h[1] - 4, h[2] + 58], [h[0], h[1] - 0.2, h[2]], [1, 43, -12], 30, 21); shake(cam, t, 0, 0.6, 0.5); }; };

export const SHOTS_B = [
  // 18 — He touched it. Down in town, it was morning for nine seconds.
  //   Blocking: (a) the baby yanks the gold lever with both hands; gold light blasts up; Six lunges, far too late. (b) the town square, New Year's Eve: the sky flips from night to morning, a sun pops up over the roofs like toast, and a hundred people in party hats throw their arms over their eyes.
  //   Camera: (a) front on the lever desk, push (lens 28); (b) high over the party looking at the tower and the sun (lens 20) — crowd scale shot.
  (S, cam) => { const A1 = scene(S, () => { const E = DECK(S, cam, { clock: [11, 15] }); const A = six(S, 'scold', [7.75, 0, -7.4], 0); const B = seven(S, 'sparkle', [0, 0, 0], 0); sitAt(B, 4.7, Y79.top, -5.2, 24); return { E, A, B }; });
    const pts = partyPts(130, 4, { avoid: [[8, 30, 12]] }); const A2 = scene(S, () => { const E = SQ(S, cam, { crowd: pts.length }); return { E }; }); allow(S, ['seven', '*'], ['six', '*']);
    return (t, d) => { const cut = d * 0.34, a = t < cut; A1.on(a); A2.on(!a); if (a) { const { E, A, B } = A1.E; E.update(t); const T = cut * 0.45, k = hn([[T - 0.12, 0], [T + 0.12, 1]], t); E.lever(0, k); E.gold(sm(t, T, T + 0.15) * 1.3); B.pose(ps(idle(t, 1.2, 2), SIT, anticipate(t, T - 0.1), { lFwd: 90 - 40 * k, lUp: 30, turn: 30, lean: -10 * k })); face(B, t, [[0, 'sparkle'], [T, 'gleeful']]);
        A.pose(ps(idle(t, 1, 1), { rFwd: 96 * sm(t, T, T + 0.2), lFwd: 96 * sm(t, T, T + 0.2), lean: 22 * sm(t, T, T + 0.2), turn: -20 })); face(A, t, [[0, 'scold'], [T + 0.02, 'terror']]); E.key(5, 4.5, 3, 0.8, 0, 0xffe6c8, 22); C(cam, t / cut, [6.6, 3.3, 6.4], [6.9, 3.3, 5.0], [6.7, 3.4, -6], [6.7, 3.4, -6], 28); if (t > T) shake(cam, t, T, 0.4, 0.4); }
      else { const { E } = A2.E; const u = t - cut, L = d - cut; const k = hn([[0.25, 0], [0.6, 1]], u); E.day(k); E.clock(11, 15); E.crowdFn = partyFn(pts, { arms: 30 + 100 * sm(u, 0.4, 0.75), nod: -10, k: 0.3 }); E.update(t); C(cam, u / L, [12, 10, 34], [10, 9, 30], [-22, 20, -60], [-24, 24, -60], 20); } }; },
  // 19 — The roosters lost their minds.
  //   Blocking: broad daylight at eleven at night. Three roosters on a fence, in party-hat range of the crowd, crow their heads off out of sync; as the sky snaps back to night, the last one stops mid-crow and looks around.
  //   Camera: close on the fence, slight low angle (lens 32).
  (S, cam) => { const E = SQ(S, cam, { crowd: 0 }); E.count(null); const [fx, , fz] = Q79.fence; const Rs = [-3, 0, 3].map((dx, i) => { const r = rooster45(S, 1.5); r.g.position.set(fx + dx, 2.86, fz); r.g.rotation.y = (-110 + i * 20) * D; return r; }); const W = [guest(S, 5, 'appalled', [fx - 4.6, 0, fz - 7], 10), guest(S, 8, 'stunned', [fx + 2.8, 0, fz - 8.4], -12)];
    return (t, d) => { const k = 1 - hn([[d * 0.72, 0], [d * 0.86, 1]], t); E.day(k); E.update(t); Rs.forEach((r, i) => { const on = k > 0.5 || i < 2 && t < d * 0.9; const c = on ? Math.max(0, Math.sin(t * (11 + i * 2.3) + i * 2)) : 0; r.crow(c); r.g.position.y = 2.86 + c * 0.35; r.g.rotation.y = (-110 + i * 20) * D + (on ? 0 : Math.sin(t * 9) * 0.5); });
      W.forEach((B, i) => { B.pose(ps(idle(t, 1, i), { rUp: 108, lUp: 108, rFwd: 30, lFwd: 30, nod: 10, lean: 6 })); }); E.key(fx, 5, fz + 9, 0.5 * (1 - k), 0, 0xffe6c8, 24);
      C(cam, t / d, [fx + 2.6, 3.2, fz + 16.5], [fx + 1.8, 3.4, fz + 14.5], [fx, 4.0, fz], [fx, 4.1, fz], 30); }; },
  // 20 — "And that one is snow." He pulled it with his foot.
  //   Blocking: Six has both of the baby's hands safely in one of his, and points at the white lever with the other, eyes shut, lecturing. The baby, sitting on the desk, slowly sticks one leg out sideways, hooks the white lever with his foot — and shoves.
  //   Camera: front on the desk, low, push toward the foot (lens 28).
  (S, cam) => { const E = DECK(S, cam, { clock: [11, 28] }); const A = six(S, 'smug', [12.5, 0, -7.4], 0); const B = seven(S, 'mischief', [0, 0, 0], 0); sitAt(B, 9.9, Y79.top, -5.3, 0); allow(S, ['seven', '*'], ['six', '*']);
    return (t, d) => { E.update(t); const T = d * 0.68, leg = sm(t, d * 0.3, T - 0.1), k = hn([[T - 0.05, 0], [T + 0.14, 1]], t); E.lever(2, k); A.pose(ps(idle(t, 1, 1), talk(t, t < T ? 1 : 0), { rFwd: 84, rUp: 20, lFwd: 50, lUp: -18, lean: 8, nod: -6, turn: 14 })); face(A, t, [[0, 'smug'], [T + 0.12, 'terror']]);
      B.pose(ps(idle(t, 1.2, 2), { rLeg: 90, lLeg: 90 - 20 * leg, lLegOut: 62 * leg + 14 * k, rUp: 40, lUp: 40, lean: -14 * leg, tilt: -8 * leg, turn: -26 })); face(B, t, [[0, 'mischief'], [T + 0.1, 'gleeful']]); E.key(9, 4.5, 3, 0.8, 0, 0xffe6c8, 22);
      C(cam, t / d, [11.3, 3.1, 7.0], [11.6, 3.0, 5.2], [11.3, 3.2, -6], [11.2, 3.1, -5.6], 28); if (t > T) shake(cam, t, T + 0.1, 0.3, 0.3); }; },
  // 21 — It snowed on the party. Then it rained. Then both.
  //   Blocking: the square. Three guests in party hats, the crowd behind. Snow: they look up, delighted. Rain: one snaps an umbrella open. Both at once: all three just stand there, flat, soaked and snowed on.
  //   Camera: front three-shot from the tower side, slow push (lens 24).
  (S, cam) => { const pts = partyPts(110, 6, { z0: -7, z1: 22 }); const E = SQ(S, cam, { crowd: pts.length }); E.count(null); const W = [0, 1, 2].map(i => guest(S, i + 9, 'happy', [-4.8 + i * 4.8, 0, -12 - (i === 1 ? 1 : 0)], 180 + (1 - i) * 10)); const um = umb(S, 0xd84a8a); E.crowdFn = partyFn(pts, { nod: -30 });
    return (t, d) => { const r0 = d * 0.42, b0 = d * 0.72; E.snow(t < r0 ? sm(t, 0.05, 0.4) : t < b0 ? 0 : 1); E.rain(t >= r0 ? 1 : 0); E.update(t); W.forEach((B, i) => { const lk = sm(t, 0.15 + i * 0.12, 0.5 + i * 0.12) * (t < r0 ? 1 : 0); B.pose(ps(idle(t, 1, i), { nod: -26 * lk + (t >= b0 ? 4 : 0), rUp: i === 0 ? 120 * lk : 0, lUp: i === 2 ? 60 * lk : 0, ...(i === 1 && t >= r0 ? { rFwd: 65, rUp: -22 } : {}) })); face(B, t, [[0, 'happy'], [0.3 + i * 0.12, ['ooh', 'cheerful', 'beam'][i]], [r0 + 0.1 + i * 0.1, ['wince', 'unimpressed', 'frown'][i]], [b0 + 0.12, 'flat']]); });
      const o = hn([[r0 + 0.1, 0.01], [r0 + 0.32, 1]], t); um.scale.setScalar(o); um.visible = t >= r0 + 0.1; const p = hand(W[1], 'R'); um.position.set(p[0], p[1] - 0.6, p[2]); E.key(0, 7, -22, 4.5, 0, 0xffe6c8, 40);
      C(cam, t / d, [0.6, 4.6, -28.5], [0.3, 4.6, -27], [0, 4.2, -12], [0, 4.2, -12], 24); }; },
  // 22 — Then he ate January the first.
  //   Blocking: the calendar is a bare board. Under it on the floor sits the baby, both fists round a page that says JANUARY 1, with a bite out of the corner, chewing. Six arrives beside him and slowly puts his face in his hand.
  //   Camera: low front, push toward the page (lens 30).
  (S, cam) => { const E = DECK(S, cam, { clock: [11, 44], pages: false }); const B = seven(S, 'gleeful', [0, 0, 0], 0); sitAt(B, 0.6, 0, -7.6, 8); const pg = page79('JANUARY', '1', { bite: true, s: 0.2 }); S.add(pg); const p31 = page79('DECEMBER', '31', { s: 0.5 }); p31.position.set(-2.6, 0.05, -8.2); p31.rotation.set(-Math.PI / 2, 0, 0.5); S.add(p31); const A = six(S, 'appalled', [4.0, 0, -8.6], -30); allow(S, ['seven', '*']);
    return (t, d) => { E.update(t); const ch = Math.sin(t * 13); B.pose(ps(idle(t, 1.2, 2), SIT, { rFwd: 78, lFwd: 78, rUp: -16, lUp: -16, nod: 8 + ch * 5, bob: Math.abs(ch) * 0.03 })); hold2(pg, B, -0.1, 0.35); pg.rotation.set(-0.5, 0.1, 0.06); face(B, t, [[0, 'gleeful'], [d * 0.5, 'cheese']]);
      const fp = sm(t, d * 0.35, d * 0.65); A.pose(ps(idle(t, 1, 1), { rFwd: 128 * fp, rUp: -24 * fp, nod: 20 * fp, lean: 6 * fp, turn: 24 * (1 - fp) })); face(A, t, [[0, 'appalled'], [d * 0.5, 'exhausted']]); E.key(2, 4, 0, 0.9, 0, 0xffe6c8, 22);
      C(cam, t / d, [1.6, 1.9, 1.6], [1.4, 1.9, 0.2], [1.6, 2.6, -8], [1.4, 2.4, -8], 30); }; },
  // 23 — Eleven fifty-nine. I looked at him. I looked at my planet.
  //   Blocking: (a) the giant clock: the minute hand clunks onto fifty-nine. (b) Six: his eyes go to the baby (off left)… (c) and then over the rail and down: a little town glowing through a gap in the clouds, far below.
  //   Camera: (a) aerial on the top of the dial (lens 26); (b) close on Six, slow push (lens 38); (c) over his shoulder, tilting down to the lights (lens 24) — scale shot.
  (S, cam) => { const E = DECK(S, cam, { clock: [11, 58] }); const A = six(S, 'worried', [1.5, 0, 6.4], 0); const R = (() => { let s = 7; return () => (s = (s * 9301 + 49297) % 233280) / 233280; })(); const pp = []; for (let i = 0; i < 150; i++) { const a = R() * 6.28, r = R() * 34; pp.push(Math.cos(a) * r, -46.4, 150 + Math.sin(a) * r * 0.7); } const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(pp, 3)); const town = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xffc070, size: 2.2, fog: false, transparent: true, opacity: 0.95 })); S.add(town); const gl = new THREE.Mesh(new THREE.CircleGeometry(48, 32), new THREE.MeshBasicMaterial({ color: 0xffa040, transparent: true, opacity: 0.3, fog: false, depthWrite: false })); gl.rotation.x = -Math.PI / 2; gl.position.set(0, -46.8, 150); S.add(gl);
    return (t, d) => { E.update(t); const c1 = d * 0.3, c2 = d * 0.64; if (t < c1) { E.clock(11, 58 + hn([[c1 * 0.35, 0], [c1 * 0.55, 1]], t)); C(cam, t / c1, [5, 38, 40], [4, 39, 34], [0, 46, -12], [0, 47, -12], 26); if (t > c1 * 0.5) shake(cam, t, c1 * 0.5, 0.25, 0.3); }
      else if (t < c2) { E.clock(11, 59); const u = (t - c1) / (c2 - c1); place(A, 1.5, 0, 6.4, 0); A.pose(ps(idle(t, 1, 1), { turn: -40 * sm(u, 0.1, 0.4), nod: 8 * sm(u, 0.1, 0.4) })); face(A, t, [[0, 'worried'], [c1 + (c2 - c1) * 0.5, 'frown']]); E.key(3, 5.4, 13, 0.6, 0, 0xffe6c8, 20); faceCam(cam, u, hd(A), 0, { dist: 7.6, lens: 38, side: 0.9, up: 0.1 }); }
      else { const u = (t - c2) / (d - c2); place(A, 1.5, 0, 10.2, 0); A.pose(ps(idle(t, 1, 1), { nod: 22, lean: 8, rFwd: 30, lFwd: 30 })); C(cam, u, [-2.4, 7.4, 2.2], [-1.8, 7.0, 3.6], [2, 2, 30], [1, -30, 120], 24); } }; },
  // 24 — I couldn't hand it over. Not to that.
  //   Blocking: (a) "that": the baby, standing on the lever desk, hugging the red lever and chewing on it, drool and all. (b) Six: the frown sets; his eyes go up — to the clock.
  //   Camera: (a) close on the baby and the lever (lens 34); (b) close low on Six, looking up (lens 36).
  (S, cam) => { const E = DECK(S, cam, { clock: [11, 59] }); const A = six(S, 'frown', [3.0, 0, 2.6], 20); const B = seven(S, 'drool', [13.5, Y79.top, -4.3], 0); E.LV[3].rotation.x = -0.45; allow(S, ['seven', '*']);
    return (t, d) => { E.update(t); const cut = d * 0.5; const ch = Math.sin(t * 12); B.pose(ps(idle(t, 1.3, 2), { rFwd: 84, lFwd: 84, rUp: -20, lUp: -10, nod: 12 + ch * 6, lean: 12, tilt: 10 })); E.key(11, 5, 3, 0.8, 0, 0xffe6c8, 22);
      if (t < cut) C(cam, t / cut, [12.2, 3.6, 4.4], [12.6, 3.6, 3.2], [13.5, 3.6, -4.3], [13.5, 3.6, -4.3], 34);
      else { const u = (t - cut) / (d - cut); const up = sm(u, 0.45, 0.75); A.pose(ps(idle(t, 1, 1), { nod: -24 * up, turn: -16 * (1 - up), rUp: 12, lUp: 12 })); face(A, t, [[0, 'frown'], [cut + (d - cut) * 0.5, 'determined']]); E.key(4.5, 4.4, 9, 0.6, 1, 0xffe6c8, 20); faceCam(cam, u, hd(A), 20, { dist: 7.4, lens: 36, side: 0.6, up: -0.9, look: 0 }); } }; },
  // 25 — So I climbed out onto the big clock, and grabbed the minute hand.
  //   Blocking: (a) Six goes up the brass ladder hand over hand, beard swinging. (b) the whole giant dial: a tiny man hanging from the minute hand, one minute to twelve, swinging his weight against it.
  //   Camera: (a) low from the deck, 3/4 behind him, tilting up (lens 26); (b) far out in the air, pushing in (lens 24) — scale shot.
  (S, cam) => { const K = CLK(S, cam, 'determined', 59); const A = K.A; const [lx, , lz] = Y79.ladder;
    return (t, d) => { const cut = d * 0.45; if (t < cut) { K.E.update(t); K.E.clock(11, 59); K.E.focus(8, -6, 6, 34); const y = lerp(1.5, 9.5, t / cut), s = Math.sin(t * 9); place(A, lx, y, lz + 1.0, 180); A.pose({ rUp: 150 + s * 22, lUp: 150 - s * 22, rLeg: 30 + s * 28, lLeg: 30 - s * 28, nod: -24 }); A.beard2.rotation.z = s * 0.2; K.E.key(10, y + 2, -2, 0.8, 0, 0xffe6c8, 24); C(cam, t / cut, [3.5, 6.0, 3.0], [4.5, 6.6, 2.0], [lx - 0.4, y + 3.0, lz + 0.6], [lx - 0.4, y + 4.0, lz + 0.6], 26); }
      else { const u = t - cut; K.E.focus(-4, -10, 48, 34); K.U(t, 59 + Math.sin(u * 5) * 0.05, { bodyTilt: Math.sin(u * 5) * 9 }, 2); A.beard2.rotation.z = Math.sin(u * 5) * 0.25; const h = hd(A); K.E.key(h[0] + 3, h[1], h[2] + 9, 0.9, 0, 0xffe6c8, 26); C(cam, u / (d - cut), [12, 44, 72], [7, 47, 50], [0, 44, -12], [-1, 47, -12], 24); } }; },
  // 26 — Down below, the countdown got stuck. "Ten! Ten? Teeeen."
  //   Blocking: (a) the square from behind the party: a hundred arms in the air, the big red 10 on the board, and the clock tower high above them all. (b) three guests: the first still shouting, the second checking his watch, the third counting on her fingers and coming up with ten every time.
  //   Camera: (a) low behind the crowd, tilted up at the tower (lens 20) — crowd + scale; (b) front three-shot from the tower side (lens 24).
  (S, cam) => { const pts = partyPts(120, 4, { z0: -7, z1: 20, avoid: [[6, 27, 11]], lanes: [[6, 27, 0, -7, 4.5]] }); const E = SQ(S, cam, { crowd: pts.length }); const W = [0, 1, 2].map(i => guest(S, i + 9, 'yell', [-4.8 + i * 4.8, 0, -12 - (i === 1 ? 1 : 0)], 180 + (1 - i) * 10));
    return (t, d) => { const cut = d * 0.42; const drop = sm(t, cut * 0.5, cut); E.crowdFn = partyFn(pts, { arms: 150 - 120 * (t < cut ? drop : 1), hop: 0.2 * (1 - drop), nod: -28 }); E.count(Math.sin(t * 30) > -0.9 ? '10' : null); E.update(t);
      W.forEach((B, i) => { const u = t - cut; B.pose(ps(idle(t, 1, i), i === 0 ? ps(talk(t), { rUp: 150, lUp: 150, nod: -24 }) : i === 1 ? { lFwd: 96, lUp: -30, nod: 22 } : { rFwd: 100, lFwd: 100, rUp: 12 + Math.sin(t * 10) * 8, lUp: 12, nod: 18 })); face(B, t, [[0, ['yell', 'confused', 'thinking'][i]], [cut + (d - cut) * 0.6, ['confused', 'eyebrow', 'frazzled'][i]]]); });
      if (t < cut) C(cam, t / cut, [6.4, 2.2, 28], [6.0, 2.4, 25], [1, 24, -40], [0, 30, -60], 20); else { E.key(0, 7, -22, 4.5, 0, 0xffe6c8, 40); C(cam, (t - cut) / (d - cut), [0.6, 4.6, -28.5], [0.3, 4.6, -27], [0, 4.2, -12], [0, 4.2, -12], 24); } }; },
  // 27 — Then something tugged on my leg.
  //   Blocking: Six on the hand, straining. His left leg is yanked straight — once, twice. He freezes, and slowly looks down.
  //   Camera: low, from his boots up to his face (lens 30).
  (S, cam) => { const K = CLK(S, cam, 'furious', 59.5);
    return (t, d) => { const tg = Math.max(0, Math.sin((t - d * 0.2) * 12)) * (t > d * 0.2 && t < d * 0.72 ? 1 : 0), dn = sm(t, d * 0.55, d * 0.8); K.U(t, 59.5, { lLeg: -6, lLegOut: 4, bob: -0.14 * tg, nod: 30 * dn, bodyTilt: -4 * tg }, 1 - dn * 0.8); face(K.A, t, [[0, 'furious'], [d * 0.3, 'eyebrow'], [d * 0.62, 'gasp']]); const h = hd(K.A); K.E.key(h[0] + 2, h[1] - 3, h[2] + 8, 0.9, 0, 0xffe6c8, 24);
      C(cam, t / d, [h[0] + 1.6, h[1] - 7.2, h[2] + 7.4], [h[0] + 1.2, h[1] - 5.6, h[2] + 7.6], [h[0], h[1] - 4.2, h[2]], [h[0], h[1] - 1.4, h[2]], 30); }; },
  // 28 — He'd crawled out after me, forty stories up, giggling.
  //   Blocking: straight down past Six's shoulder: the baby swings from his boot by both hands, laughing up at us; under him, nothing — the deck a postage stamp, then the clouds.
  //   Camera: above and in front of Six, looking down his body (lens 22) — vertigo / scale shot.
  (S, cam) => { const K = CLK(S, cam, 'gasp', 59.5); const B = seven(S, 'haha', [0, 0, 0], 0);
    return (t, d) => { K.U(t, 59.5, { nod: 34, lLeg: 0, rLeg: 10 }, 0.3); const r = K.A.root.position; dangle(B, [r.x + 0.6, r.y + 0.3, r.z + 1.0], t, 0, { nod: -50 }, 1.4); face(B, t, [[0, 'haha'], [d * 0.6, 'gleeful']]); K.E.key(r.x + 1, r.y + 2, r.z + 7, 1.0, 0, 0xffe6c8, 24);
      C(cam, t / d, [r.x + 2.2, r.y + 8.6, r.z + 9.5], [r.x + 1.6, r.y + 7.6, r.z + 8.4], [r.x + 0.5, r.y - 1.2, r.z + 0.9], [r.x + 0.5, r.y - 1.8, r.z + 0.9], 22); }; },
  // 29 — He climbed my beard like a rope.
  //   Blocking: front. The baby goes up Six's beard hand over hand, feet walking up his sweater; every pull drags Six's chin down another notch.
  //   Camera: front medium, rising with the baby (lens 30).
  (S, cam) => { const K = CLK(S, cam, 'wince', 59.5); const B = seven(S, 'determined', [0, 0, 0], 180);
    return (t, d) => { const s = Math.sin(t * 10), k = clamp01(t / d); K.U(t, 59.5, { nod: 16 + Math.abs(s) * 12 }, 0.4); K.A.beard2.rotation.z = 0; const r = K.A.root.position; place(B, r.x - 0.7, r.y + lerp(-0.9, 0.5, k) + Math.abs(s) * 0.08, r.z + 1.15, 180); B.pose({ rUp: 150 + s * 24, lUp: 150 - s * 24, rLeg: 44 + s * 30, lLeg: 44 - s * 30, nod: -30 }); face(K.A, t, [[0, 'wince'], [d * 0.5, 'frazzled']]); K.E.key(r.x + 2, r.y + 4, r.z + 8, 1.0, 0, 0xffe6c8, 24);
      C(cam, t / d, [r.x + 1.4, r.y + 2.6, r.z + 11.5], [r.x + 1.0, r.y + 3.4, r.z + 10.5], [r.x, r.y + 2.6, r.z], [r.x, r.y + 3.4, r.z], 30); }; },
  // 30 — "Go back inside! I'm doing this for you!"
  //   Blocking: Six shouts down past his own beard at the party hat hanging off his chin; the baby just keeps coming.
  //   Camera: close, slightly above the baby, on Six's face (lens 36); slow push.
  (S, cam) => { const K = CLK(S, cam, 'scold', 59.7); const B = seven(S, 'determined', [0, 0, 0], 180);
    return (t, d) => { K.U(t, 59.7 + Math.sin(t * 4) * 0.03, ps(talk(t), { nod: 26 }), 0.5); const r = K.A.root.position; place(B, r.x - 0.5, r.y + 0.55 + Math.sin(t * 9) * 0.05, r.z + 1.15, 180); B.pose({ rUp: 160, lUp: 150, rLeg: 40, lLeg: 50, nod: -40 }); face(K.A, t, [[0, 'scold'], [d * 0.55, 'yell']]); const h = hd(K.A); K.E.key(h[0] + 2, h[1] + 1, h[2] + 8, 1.0, 0, 0xffe6c8, 22);
      C(cam, t / d, [h[0] + 2.4, h[1] + 1.6, h[2] + 9.6], [h[0] + 1.8, h[1] + 1.4, h[2] + 8.2], [h[0], h[1] - 0.7, h[2]], [h[0], h[1] - 0.5, h[2]], 36); }; },
  // 31 — He looked me right in the eye. Then he bit my finger.
  //   Blocking: the baby is up on the bar now, hanging right beside Six's hands. (a) they look at each other, nose to nose: the baby dead serious, Six worried. (b) the baby swings over and clamps his teeth on Six's finger. Six howls.
  //   Camera: (a) front close two-shot, slow push (lens 34); (b) the same, punched in on the bite, with a shake (lens 40).
  (S, cam) => { const K = CLK(S, cam, 'worried', 59.8); const B = seven(S, 'stern', [0, 0, 0], 0); const sp = sparks(S, 0xffffff, 20);
    return (t, d) => { const cut = d * 0.56, T = cut + 0.12; const lunge = hn([[T - 0.1, 0], [T + 0.06, 1]], t); K.U(t, 59.8, { turn: 34, nod: -6, bodyTilt: t > T ? Math.sin((t - T) * 30) * 5 : 0 }, 0.4); const bp = K.E.bar(lerp(0.86, 0.5, lunge)); dangle(B, bp, t, 0, { turn: -46, nod: -20 * lunge, tilt: -20 * lunge }, 0.5); face(B, t, [[0, 'stern'], [T, 'furious']]); face(K.A, t, [[0, 'worried'], [cut * 0.6, 'nervous'], [T + 0.03, 'yell']]);
      const h = hd(K.A), b = hd(B), mx = (h[0] + b[0]) / 2; K.E.key(mx + 1, h[1] + 1, h[2] + 8, 1.0, 0, 0xffe6c8, 22); sp(t, [bp[0] - 0.9, bp[1] - 0.1, bp[2] + 0.4], T, 6, 0.5, 0.3);
      if (t < cut) C(cam, t / cut, [mx + 0.6, h[1] + 0.4, h[2] + 11], [mx + 0.4, h[1] + 0.4, h[2] + 9.6], [mx, h[1] + 0.5, h[2]], [mx, h[1] + 0.5, h[2]], 34); else { C(cam, (t - cut) / (d - cut), [mx + 0.6, h[1] + 0.7, h[2] + 8.8], [mx + 0.5, h[1] + 0.7, h[2] + 8.3], [mx + 0.2, h[1] + 0.45, h[2]], [mx + 0.2, h[1] + 0.45, h[2]], 38); shake(cam, t, T, 0.6, 0.5); } }; },
  // 32 — I let go. The hand hit twelve, and we swapped.
  //   Blocking: (a) Six's fingers fly open and he drops out of frame; the minute hand snaps up onto twelve with the baby still riding it; the whole dial rings — a shock wave rolls off it. (b) the full clock from far out: two more rings, a spiral of gold sparks falling from the hand toward the deck, and a white flash.
  //   Camera: (a) front medium on the hand (lens 28), shake on the bong; (b) far aerial, pushing in (lens 22).
  (S, cam) => { const K = CLK(S, cam, 'yell', 59.8); const B = seven(S, 'gleeful', [0, 0, 0], 0); const rings = [0, 1, 2].map(() => ring57(S, 0xffe6a0, 0.035)); const sp = sparks(S, 0xffd060, 60), sp2 = sparks(S, 0x7ae8e0, 40); const fl = flash(S, cam);
    return (t, d) => { const T = 0.3, cut = d * 0.46, u = t - T; const m = 59.8 + 0.2 * hn([[T + 0.1, 0], [T + 0.3, 1]], t); K.E.update(t); K.E.clock(11, m); const A = K.A; if (u < 0) { A.pose(ps(HANG(t, 1), { nod: -10 })); hang(A, K.E.bar(-0.48), 0); } else { const bp = K.E.bar(-0.48); A.pose({ rUp: 150 + Math.sin(t * 14) * 20, lUp: 140 - Math.sin(t * 14) * 20, rLeg: 30 + Math.sin(t * 12) * 30, lLeg: 30 - Math.sin(t * 12) * 30, nod: -20 }); place(A, -3.6, 49 - 6.3 + 0.4 - 26 * u * u, -9.6, 0); A.root.rotation.z = u * 2; A.root.visible = u < 1.2; }
      dangle(B, K.E.bar(0.86), t, 0, {}, 1.5); const T2 = T + 0.3; rings.forEach((r, i) => r(clamp01((t - T2 - i * 0.28) / 1.1), [0, 40, -10.6], 60 + i * 20, [0, 0, 1])); const c = [0, 40, -9]; sp(t, [-3.6, 44, -9], T2, 14, 1.6, 0.6); sp2(t, [-2, 38, -9], T2 + 0.35, 12, 1.5, 0.6); K.E.gold(sm(t, T2, T2 + 0.2) * (1 - sm(t, T2 + 0.4, T2 + 1.2)) * 1.2); fl(t, d - 0.16, 0.08);
      K.E.key(0, 50, 2, 1.0, 0, 0xffe6c8, 30); if (t < cut) { C(cam, t / cut, [1, 50, 12], [2, 49, 16], [-1.5, 51.5, -10], [-1, 50, -10], 28); shake(cam, t, T2, 0.8, 0.6); } else C(cam, (t - cut) / (d - cut), [10, 40, 78], [7, 41, 62], [0, 40, -12], [0, 38, -12], 22); }; },
];
