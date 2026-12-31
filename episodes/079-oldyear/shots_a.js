// Episode 079 — I'm the Old Year. I Refused to Leave. — lines 2–17: the rule, a life in three shots, the job, the door, the note, the basket, the new guy, lesson one.
import * as THREE from 'three';
import { idle, walk, D, talk, lookAt, anticipate, page79, basket79 } from '../../engine/kit.js';
import { DECK, SQ, C, CT, mk, six, seven, sixBaby, guest, sparks, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hn, sml, shake, look, face, hand, hold, hold2, allow, prone, supine, runTo, scene, sitAt, SIT, hang, HANG, CRAWL, carry, SIX_JUNE, SIX_JAN, Y79, Q79, BS } from './common.js';

export const knob = (i, a) => [Y79.levers[i], Y79.top + 3.3 * Math.cos(a), Y79.cons[2] + 3.3 * Math.sin(a)];
const CAL = [0, 6.7, -11.2];
// a page torn off the calendar at T: flies toward the camera-left and flutters down
export const tornPage = (pg, t, T) => { const u = t - T; if (u < 0) { pg.position.set(CAL[0], CAL[1], CAL[2] + 0.02); pg.rotation.set(0, 0, 0); return; } pg.position.set(CAL[0] - 3.4 * u - 1.2 * Math.sin(u * 3), Math.max(0.06, CAL[1] + 2.2 * u - 5.2 * u * u), CAL[2] + 0.4 + 4.6 * u); pg.rotation.set(-u * 2.6, u * 1.9, 0.5 * Math.sin(u * 5)); };
// Six tearing: stands right of the calendar, mostly facing it, left arm sweeps the page off
const TEARP = (t, T) => { const sw = hn([[T - 0.28, 0], [T - 0.04, 1], [T + 0.22, 0.15]], t); return ps(anticipate(t, T - 0.2), { lFwd: 60 + 62 * sw, lUp: 46 * sw - 10, bodyTurn: 18 * sw, lean: 4 }); };

export const SHOTS_A = [
  // 2 — In this world, every year is a person.
  //   Blocking: Six (old, beard to his belt) rips yesterday off the giant wall calendar — the arm is already swinging on frame 0 — and the 31 underneath shows; he turns to us, fists on hips. The giant clock glows above him.
  //   Camera: low wide from the deck, tilting up from the calendar toward the clock (lens 20) — scale shot.
  (S, cam) => { const E = DECK(S, cam, { clock: [10, 56] }); const A = six(S, 'determined', [4.6, 0, -9.4], -112); const pg = page79('DECEMBER', '30'); S.add(pg);
    return (t, d) => { E.update(t); const T = 0.32, k = sm(t, d * 0.5, d * 0.72); tornPage(pg, t, T); place(A, 4.6, 0, -9.4, lerp(-112, -8, k)); A.pose(ps(idle(t, 1, 1), TEARP(t, T), { rUp: 34 * k, lUp: 34 * k, rFwd: -8 * k, turn: 30 * (1 - k), nod: -6 * k })); face(A, t, [[0, 'determined'], [d * 0.62, 'smug']]);
      E.key(3, 6, -3, 0.7, 0, 0xffe6c8, 26); C(cam, t / d, [-5.5, 1.5, 10.5], [-3.6, 2.0, 7.6], [1.6, 7.5, -11], [2.2, 10.5, -11], 20); }; },
  // 3 — We're born at midnight, and ancient by Christmas.
  //   Blocking: (a) midnight, snow on the deck, the calendar says JANUARY 1: a basket, and a baby in a teal onesie pops out of it with both fists up. (b) the same spot, December: the same sash on an old man holding his back, beard to his belt.
  //   Camera: the same slow push on both (lens 28), so the cut reads as "one year later".
  (S, cam) => { const P = [0, 0, 3]; const A1 = scene(S, () => { const E = DECK(S, cam, { month: 'JANUARY', day: '1', clock: [12, 0], snow: true }); const bk = basket79(); bk.position.set(...P); bk.userData.chute.visible = false; S.add(bk); const B = sixBaby(S, 'cheese', [0, 0.2, 3], 0, SIX_JAN); return { E, B }; });
    const A2 = scene(S, () => { const E = DECK(S, cam, { clock: [10, 56] }); const A = six(S, 'exhausted', P, 0); return { E, A }; }); allow(S, ['six', '*']);
    return (t, d) => { const cut = d * 0.46, a = t < cut; A1.on(a); A2.on(!a); if (a) { const { E, B } = A1.E; E.update(t); const up = hn([[0.05, 0], [0.4, 1]], t); place(B, 0, -1.3 + 1.5 * up, 3, 0); B.pose(ps(idle(t, 1, 1), { rUp: 150 * up + Math.sin(t * 12) * 8, lUp: 150 * up - Math.sin(t * 12) * 8 })); E.key(2, 5, 9, 0.8, 0, 0xffe6c8, 24); }
      else { const { E, A } = A2.E; E.update(t); const u = t - cut; A.pose(ps(idle(t, 1, 1), { lean: 14, nod: 8, lFwd: -30, lUp: 14, rFwd: 20, bob: -0.12 + Math.sin(u * 6) * 0.02, turn: Math.sin(u * 2) * 6 })); face(A, t, [[0, 'exhausted'], [cut + (d - cut) * 0.6, 'unimpressed']]); E.key(2, 5, 9, 0.8, 0, 0xffe6c8, 24); }
      C(cam, t / d, [1.6, 3.0, 15.5], [1.0, 3.2, 12.6], [0, 2.6, 3], [0, 3.4, 3], 28); }; },
  // 4 — In January, I couldn't even walk. I still ran the planet.
  //   Blocking: his first dawn, pink sky, snow on the deck. (a) baby Six crawls flat out across the deck toward the lever desk. (b) he hangs from the gold SUNRISE lever by both hands, feet off the ground; his weight drags it down, and gold light floods everything; he squeals.
  //   Camera: (a) low, tracking the crawl from the front (lens 28); (b) low 3/4 on the lever, the pink sky behind (lens 28).
  (S, cam) => { const E = DECK(S, cam, { time: 'winter', month: 'JANUARY', day: '1', clock: [7, 0], snow: true }); const B = sixBaby(S, 'determined', [0, 0, 2], 90, SIX_JAN); B.root.rotation.order = 'YXZ'; allow(S, ['six', '*']);
    return (t, d) => { E.update(t); const cut = d * 0.42; if (t < cut) { const x = lerp(-3.5, 3.6, t / cut); prone(B, 0.8); place(B, x, 0.5, 2.5, 90); B.pose(CRAWL(t, 14)); E.lever(0, 0); C(cam, t / cut, [9.5, 1.3, 7.5], [10.5, 1.4, 6.6], [x + 1, 1.0, 2.5], [x + 1, 1.0, 2.5], 28); }
      else { const u = t - cut, L = d - cut; prone(B, 0); const a = 0.5 + 0.8 * hn([[0.25, 0], [0.75, 1]], u) + Math.sin(u * 9) * 0.03; E.LV[0].rotation.x = a; const kp = knob(0, a); B.pose(ps(HANG(t, 1.6), { nod: -18 })); hang(B, [kp[0], kp[1] - 0.2, kp[2] + 0.5], 0); face(B, t, [[0, 'determined'], [cut + 0.6, 'gleeful']]); E.gold(sm(u, 0.5, 0.9) * 0.6); E.key(5, 3, 3, 0.6, 0, 0xfff0e0, 20);
        C(cam, u / L, [2.6, 1.4, 4.6], [3.2, 1.7, 3.6], [6.2, 2.6, -2.8], [6.2, 2.4, -2.6], 28); } }; },
  // 5 — By June, I was gorgeous. Everybody got a tan.
  //   Blocking: (a) blazing summer sky. Six at thirty-five, sunglasses, slick hair, one fist on his hip, the other arm resting on the SUNRISE lever like a sports car; he tips his head and grins. (b) the town square at noon: three people, bright red, fanning themselves; one of them gives a weak thumbs-up.
  //   Camera: (a) low hero angle looking east across the deck, sky and clouds behind (lens 28); (b) front three-shot (lens 24).
  (S, cam) => { const A1 = scene(S, () => { const E = DECK(S, cam, { time: 'summer', month: 'JUNE', day: '21', clock: [12, 0] }); const A = six(S, 'smug', [2.6, 0, 1.2], -62, SIX_JUNE); E.lever(0, 1); return { E, A }; });
    const A2 = scene(S, () => { const E = SQ(S, cam, { time: 'day', crowd: 0 }); E.count(null); const W = [0, 1, 2].map(i => guest(S, i + 2, 'exhausted', [-5 + i * 5, 0, 12 + (i === 1 ? -1.2 : 0)], (1 - i) * 16)); const red = new THREE.Color(1, 0.36, 0.3); W.forEach(B => { B.headMesh.material.color.lerp(red, 0.62); }); return { E, W }; });
    return (t, d) => { const cut = d * 0.5, a = t < cut; A1.on(a); A2.on(!a); if (a) { const { E, A } = A1.E; E.update(t); const tip = hn([[cut * 0.45, 0], [cut * 0.7, 1]], t); A.pose(ps(idle(t, 1, 1), { rUp: 36, rFwd: -10, lUp: 36, lFwd: -10, tilt: 10 * tip, turn: -14 + 20 * tip, nod: -6 })); face(A, t, [[0, 'smug'], [cut * 0.62, 'cheese']]); C(cam, t / cut, [-7.4, 1.8, 4.4], [-5.8, 2.2, 3.8], [2.6, 4.3, 1.2], [2.6, 4.5, 1.2], 28); }
      else { const { E, W } = A2.E; E.update(t); const u = t - cut; W.forEach((B, i) => { B.pose(ps(idle(t, 1.4, i), i === 1 ? { rFwd: 84 * sm(u, 0.4, 0.7), rUp: 10, lean: 6, nod: 6 } : { rFwd: 110, rUp: 16 + Math.sin(t * 14 + i) * 16, lean: 5, nod: 4 })); face(B, t, [[0, 'exhausted'], [cut + 0.6, i === 1 ? 'fakesmile' : 'exhausted']]); }); E.key(0, 6, 24, 0.5, 0, 0xfff0e0, 30);
        C(cam, u / (d - cut), [0.8, 4.4, 30], [0.4, 4.4, 28], [0, 4.2, 12], [0, 4.2, 12], 24); } }; },
  // 6 — Now it's December. I'm Twenty Twenty-Six.
  //   Blocking: night, his desk lamp the one warm light. Six by the desk strokes the long beard once, looks up over his glasses at us and gives a small tired smile.
  //   Camera: close 3/4 push from his lamp side (lens 36).
  (S, cam) => { const E = DECK(S, cam, { clock: [10, 57] }); const A = six(S, 'flat', [-4.4, 0, -1.6], 14);
    return (t, d) => { E.update(t); const st = hn([[d * 0.1, 0], [d * 0.35, 1], [d * 0.6, 0.2]], t); A.pose(ps(idle(t, 1, 1), talk(t, 0.5), { rFwd: 46 + 26 * st, rUp: -22, nod: 10 - 12 * sm(t, d * 0.3, d * 0.5), lUp: 6 })); face(A, t, [[0, 'flat'], [d * 0.45, 'happy']]); E.key(-2, 5.4, 4.5, 0.5, 0, 0xffe0c0, 20);
      faceCam(cam, t / d, hd(A, -0.5), 14, { dist: 9.2, lens: 36, side: 1.6, up: 0.3, push: 1.2 }); }; },
  // 7 — Every morning, I pull the sunrise. Every night, I tear off a page.
  //   Blocking: (a) behind the lever desk he hauls the gold lever back with both hands, beard swinging; gold light pours up over him. (b) at the calendar: one sweep of the arm and a page flies off toward us.
  //   Camera: (a) low front on the desk, push (lens 28); (b) over the pile of old pages, low (lens 26).
  (S, cam) => { const E = DECK(S, cam, { clock: [10, 57], month: 'DECEMBER', day: '31' }); const A = six(S, 'determined', [7.3, 0, -7.4], 0); const pg = page79('DECEMBER', '30'); S.add(pg); allow(S, ['six', '*']);
    return (t, d) => { E.update(t); const cut = d * 0.5; if (t < cut) { const k = hn([[cut * 0.2, 0], [cut * 0.62, 1]], t); E.lever(0, k); E.gold(sm(t, cut * 0.5, cut * 0.8)); place(A, 7.3, 0, -7.4, 0); A.pose(ps(idle(t, 1, 1), anticipate(t, cut * 0.2), { rFwd: 96 - 30 * k, rUp: 22, lFwd: 40, lUp: 10, lean: 16 - 26 * k, nod: -6, turn: -14 })); face(A, t, [[0, 'determined'], [cut * 0.62, 'happy']]); tornPage(pg, 0, 9);
        C(cam, t / cut, [8.4, 3.4, 9.5], [8.0, 3.6, 7.4], [7.0, 3.9, -6.4], [7.0, 4.1, -6.8], 28); }
      else { const u = t - cut, T = cut + 0.5; E.gold(0); E.lever(0, 0); place(A, 4.6, 0, -9.4, -112); A.pose(ps(idle(t, 1, 1), TEARP(t, T), { turn: 30 })); tornPage(pg, t, T); E.key(2, 6, -2, 0.7, 0, 0xffe6c8, 26);
        C(cam, u / (d - cut), [-9.5, 1.6, 5.5], [-8, 2.2, 3.6], [0.6, 5.6, -10.5], [0.8, 6.2, -10.5], 26); } }; },
  // 8 — Tonight's my last one. At midnight, the new guy takes over.
  //   Blocking: (a) one page left: 31. Six lays his palm flat on it and looks at it for a moment. (b) the giant clock from below: the minute hand jumps a notch toward the top.
  //   Camera: (a) 3/4 on the page and his face, slow push (lens 32); (b) very low, looking straight up the wall at the clock (lens 20) — scale shot.
  (S, cam) => { const E = DECK(S, cam, { clock: [10, 58] }); const A = six(S, 'frown', [4.4, 0, -9.3], -68);
    return (t, d) => { E.update(t); const cut = d * 0.5; A.pose(ps(idle(t, 1, 1), { lFwd: 84 * sm(t, 0.1, 0.6), lUp: 38, turn: 42, nod: -4, lean: 4 })); face(A, t, [[0, 'frown'], [cut * 0.6, 'worried']]);
      if (t < cut) { E.key(1, 6, -3, 0.8, 0, 0xffe6c8, 24); C(cam, t / cut, [-4.6, 5.6, -0.6], [-3.6, 5.8, -2.2], [2.3, 6.0, -10.6], [2.6, 6.0, -10.6], 30); }
      else { const u = t - cut, L = d - cut; E.clock(10, 58 + hn([[L * 0.45, 0], [L * 0.6, 1]], u)); C(cam, u / L, [7, 1.2, 9], [6.2, 1.2, 7.6], [0, 30, -12], [0, 33, -12], 20); } }; },
  // 9 — Nobody tells you what happens to the old year.
  //   Blocking: the whole Yearworks from out in the night sky: the tower rising out of a sea of clouds, the giant lit clock, and one tiny old man at the edge of the deck, looking out, beard lifting in the wind.
  //   Camera: far out in the air, slow drift in (lens 22) — a tiny figure in a vast landscape.
  (S, cam) => { const E = DECK(S, cam, { clock: [10, 59] }); const A = six(S, 'worried', [0, 0, 10.6], 0);
    return (t, d) => { E.update(t); A.pose(ps(idle(t, 1, 1), { nod: -8, turn: Math.sin(t * 0.8) * 10 })); A.beard2.rotation.z = Math.sin(t * 3) * 0.12 + 0.1; E.focus(0, 0, 0, 60);
      C(cam, t / d, [-30, 9, 64], [-25, 10, 54], [0, 17, -10], [0, 18, -10], 22); }; },
  // 10 — There's just one door. It says, "Retired. Quiet, please."
  //   Blocking: (a) the door in the wall: dark blue, a brass plaque, a little moon. (b) Six with his ear against it, eyes sliding sideways; he hears nothing, and frowns.
  //   Camera: (a) low push toward the plaque (lens 30); (b) close 3/4 on his listening face, the plaque soft behind (lens 36).
  (S, cam) => { const E = DECK(S, cam, { clock: [10, 59] }); const A = six(S, 'suspicious', [-12.6, 0, -9.9], 78);
    return (t, d) => { E.update(t); const cut = d * 0.5; A.root.visible = t >= cut; E.key(-10, 6, -4, 0.9, 0, 0xffe6c8, 22);
      if (t < cut) C(cam, t / cut, [-10.6, 2.6, 1.5], [-11.6, 4.2, -3.4], [-13, 5.6, -11.5], [-13, 6.1, -11.5], 30);
      else { const u = t - cut; A.pose(ps(idle(t, 1, 1), { tilt: 16, lean: 5, turn: -34, nod: 4, lUp: 20, lFwd: 30 })); face(A, t, [[0, 'suspicious'], [cut + (d - cut) * 0.55, 'eyebrow']]); C(cam, u / (d - cut), [-6.6, 4.9, -3.4], [-7.4, 4.9, -4.4], [-12.4, 4.7, -9.9], [-12.4, 4.7, -9.9], 34); } }; },
  // 11 — And a note from Twenty Twenty-Five. "Sorry about your finger."
  //   Blocking: (a) a yellow note pinned under a baby photo: SORRY ABOUT YOUR FINGER. — '25. (b) Six holds up his index finger, turns it over, checks the other hand, and shrugs.
  //   Camera: (a) insert, slow push (lens 40); (b) front medium (lens 30).
  (S, cam) => { const E = DECK(S, cam, { clock: [10, 59] }); const A = six(S, 'confused', [3.0, 0, -5.0], 0); const [nx, ny, nz] = Y79.note;
    return (t, d) => { E.update(t); const cut = d * 0.52; A.root.visible = t >= cut;
      if (t < cut) { E.key(nx + 1, ny + 1, nz + 5, 0.5, 0, 0xffe6c8, 14); C(cam, t / cut, [nx + 0.4, ny + 0.1, nz + 5.6], [nx + 0.2, ny, nz + 4.6], [nx, ny, nz], [nx, ny, nz], 40); }
      else { const u = t - cut, L = d - cut; const sh = sm(u, L * 0.6, L * 0.85); A.pose(ps(idle(t, 1, 1), { rFwd: 112 * (1 - sh) + 30 * sh, rUp: 20 + 30 * sh, lFwd: 100 * sm(u, L * 0.3, L * 0.5) * (1 - sh) + 30 * sh, lUp: 20 + 30 * sh, nod: 10 * (1 - sh), turn: -14 + 28 * sm(u, L * 0.3, L * 0.5), bob: 0.1 * sh })); face(A, t, [[0, 'confused'], [cut + L * 0.7, 'unimpressed']]); E.key(2, 6, 4, 0.7, 0, 0xffe6c8, 22);
        C(cam, u / L, [2.2, 4.6, 8.0], [2.6, 4.6, 6.8], [3.0, 4.3, -5.0], [3.0, 4.4, -5.0], 30); } }; },
  // 12 — At eleven o'clock, a basket floated down onto my deck.
  //   Blocking: a wicker basket under a little striped parachute swings down out of the stars; Six watches it come, steps back; it lands with a bump and the parachute flops over the side.
  //   Camera: low wide from the front corner, tilting down with the basket (lens 22); the clock says eleven.
  (S, cam) => { const E = DECK(S, cam, { clock: [11, 0] }); const A = six(S, 'whoa', [-6, 0, 1.5], 62); const bk = basket79(); S.add(bk); const ds = sparks(S, 0xdfe6ff, 18);
    return (t, d) => { E.update(t); const T = d * 0.7, k = clamp01(t / T), y = 20 * (1 - k) * (1 - k * 0.3), land = t - T; bk.position.set(Math.sin(t * 2.2) * 1.6 * (1 - k), land > 0 ? Math.max(0, 0.3 * Math.exp(-land * 8) * Math.abs(Math.sin(land * 14))) : y, 3); bk.rotation.z = Math.sin(t * 2.2) * 0.16 * (1 - k); const fl = sm(t, T, T + 0.4); bk.userData.chute.rotation.z = fl * 1.35; bk.userData.chute.scale.set(1, 1 - 0.55 * fl, 1);
      const back = sm(t, d * 0.3, d * 0.6); place(A, -6 - 1.6 * back, 0, 1.5, 62); A.pose(ps(idle(t, 1, 1), back > 0 && back < 1 ? walk(t, 1.2, 16) : {}, lookAt(A, [bk.position.x, bk.position.y + 1.5, 3]), { rUp: 20, lUp: 20, lean: -4 })); face(A, t, [[0, 'whoa'], [T + 0.1, 'stunned']]); ds(t, [0, 0.3, 3], T, 4, 0.6, 0.4); E.key(2, 5, 10, 0.7, 0, 0xffe6c8, 26);
      C(cam, t / d, [8.5, 1.6, 12], [7.6, 1.8, 11], [-1, 9, 1], [-1.6, 2.6, 2.6], 22); }; },
  // 13 — Inside was Twenty Twenty-Seven. He was a baby.
  //   Blocking: (a) the rim of the basket: the tip of a yellow party hat rises… then a baby in a coral onesie pops up to his chest, beaming, both fists in the air. (b) Six: his whole face drops.
  //   Camera: (a) close on the rim, slightly above (lens 34); (b) close on Six (lens 36).
  (S, cam) => { const E = DECK(S, cam, { clock: [11, 1] }); const A = six(S, 'stunned', [-5.4, 0, 2.4], 62); const bk = basket79(); bk.position.set(0, 0, 3); bk.userData.chute.visible = false; S.add(bk); const B = seven(S, 'classic', [0, -1.6, 3], 0); allow(S, ['seven', '*']);
    return (t, d) => { E.update(t); const cut = d * 0.58; const up = hn([[cut * 0.12, 0], [cut * 0.3, 0.32], [cut * 0.5, 0.32], [cut * 0.68, 1]], t); place(B, 0, -1.75 + 1.95 * up, 3, 0); B.pose(ps(idle(t, 1.3, 2), { rUp: 150 * sm(up, 0.6, 1), lUp: 150 * sm(up, 0.6, 1), tilt: Math.sin(t * 5) * 6 })); face(B, t, [[0, 'classic'], [cut * 0.7, 'cheese']]); E.key(2, 4, 9, 0.9, 0, 0xffe6c8, 20);
      if (t < cut) C(cam, t / cut, [1.6, 3.6, 10.2], [1.0, 3.4, 8.8], [0, 2.0, 3], [0, 2.3, 3], 34);
      else { const u = t - cut; A.pose(ps(idle(t, 1, 1), { nod: 14, lean: 6, rUp: 14, lUp: 14, bob: -0.1 * sm(u, 0.1, 0.4) })); face(A, t, [[0, 'stunned'], [cut + 0.5, 'gasp']]); E.key(-1, 5.4, 6, 0.7, 1, 0xffe6c8, 16); faceCam(cam, u / (d - cut), hd(A), 62, { dist: 7.4, lens: 36, side: -1.2, up: 0.1 }); } }; },
  // 14 — "You're the new year? You can't even hold your head up!"
  //   Blocking: two-shot. Six, bent over the basket, both hands out, scolding; on "head up" the baby's head flops over onto his shoulder, and stays there, smiling.
  //   Camera: front two-shot, slow push (lens 26).
  (S, cam) => { const E = DECK(S, cam, { clock: [11, 2] }); const A = six(S, 'appalled', [-3.4, 0, 3.4], 60); const bk = basket79(); bk.position.set(1.4, 0, 3); bk.userData.chute.visible = false; S.add(bk); const B = seven(S, 'cheese', [1.4, 0.2, 3], -50); allow(S, ['seven', '*']);
    return (t, d) => { E.update(t); const fl = hn([[d * 0.62, 0], [d * 0.78, 1]], t); A.pose(ps(idle(t, 1, 1), talk(t), { rFwd: 70 + Math.sin(t * 7) * 10, lFwd: 70 - Math.sin(t * 7) * 10, rUp: 14, lUp: 14, lean: 12, nod: 12 })); face(A, t, [[0, 'appalled'], [d * 0.8, 'unimpressed']]);
      B.pose(ps(idle(t, 1.2, 2), { tilt: -52 * fl, nod: 10 * fl, rUp: 20, lUp: 20, turn: 10 })); face(B, t, [[0, 'cheese'], [d * 0.7, 'derp']]); E.key(0, 5, 11, 0.8, 0, 0xffe6c8, 24);
      C(cam, t / d, [-0.4, 3.0, 15], [-0.6, 3.0, 13], [-0.9, 2.9, 3.2], [-0.9, 3.0, 3.2], 26); }; },
  // 15 — He burped. Somewhere, it thundered.
  //   Blocking: (a) the baby: a deep breath, cheeks out — burp; his party hat jumps. (b) far out over the sea of clouds a storm lights up from inside; Six turns his head to it, then, slowly, back to the baby.
  //   Camera: (a) close on the baby (lens 36); (b) wide over Six's shoulder looking east across the rail (lens 22).
  (S, cam) => { const E = DECK(S, cam, { clock: [11, 3] }); const A = six(S, 'blank', [3.4, 0, 5.2], 84); const bk = basket79(); bk.position.set(-1.6, 0, 3); bk.userData.chute.visible = false; S.add(bk); const B = seven(S, 'classic', [-1.6, 0.2, 3], 20); allow(S, ['seven', '*']);
    return (t, d) => { E.update(t); const cut = d * 0.42, T = cut * 0.6; const j = t > T ? Math.exp(-(t - T) * 7) * Math.sin((t - T) * 22) : 0; B.pose(ps(idle(t, 1.2, 2), { nod: -14 * sm(t, 0.05, T) * (t < T ? 1 : 0) + 16 * j, bob: 0.14 * j, lean: -6 * sm(t, 0.05, T) * (t < T ? 1 : 0) })); face(B, t, [[0, 'classic'], [T * 0.4, 'ooh'], [T, 'goofy'], [cut, 'cheese']]);
      if (t < cut) { E.key(0, 4, 9, 0.9, 0, 0xffe6c8, 20); C(cam, t / cut, [0.4, 3.1, 9.4], [0, 3.0, 8.6], [-1.6, 2.5, 3], [-1.6, 2.5, 3], 36); if (t > T) shake(cam, t, T, 0.25, 0.3); }
      else { const u = t - cut, L = d - cut; const f = u > 0.15 && u < 0.75 ? (Math.sin(u * 40) > -0.2 ? 1 : 0.25) * (1 - (u - 0.15) / 0.6) : 0; E.flash(f); const bk2 = sm(u, L * 0.68, L * 0.9); A.pose(ps(idle(t, 1, 1), { turn: 20 * (1 - bk2) - 70 * bk2 + 50 * sm(u, 0.1, 0.3) * (1 - bk2), nod: 2 })); E.key(-2, 5, 9, 0.6, 0, 0xffe6c8, 22);
        C(cam, u / L, [-9.5, 5.2, 9.6], [-8.6, 5.0, 9.0], [30, 1, 5], [30, 0, 5], 22); } }; },
  // 16 — I had one hour to teach him the whole planet.
  //   Blocking: (a) Six marches across the deck with the baby on his hip like a sack of flour; the baby waves at us. (b) above them the minute hand sweeps on: five past, ten past.
  //   Camera: (a) tracking backwards in front of him (lens 28); (b) low angle up the wall at the clock (lens 22).
  (S, cam) => { const E = DECK(S, cam, { clock: [11, 4] }); const A = six(S, 'determined', [-2, 0, 3], 60); const B = seven(S, 'gleeful', [0, 0, 0], 0); allow(S, ['seven', 'six']);
    return (t, d) => { E.update(t); const cut = d * 0.6; const k = clamp01(t / cut), x = lerp(-2, 5.6, k), z = lerp(3.6, -1.6, k); place(A, x, 0, z, 124); A.pose(ps(walk(t, 1.5, 32), { rFwd: 50, rUp: -20, lean: 6 })); carry(B, A, -1, 1.7, 0.5, -30); B.pose(ps(SIT, { rUp: 140 + Math.sin(t * 12) * 20, lUp: 30, tilt: Math.sin(t * 6) * 8 })); E.key(x + 4, 5, z + 6, 0.7, 0, 0xffe6c8, 22);
      if (t < cut) C(cam, t / cut, [x + 8.5, 3.6, z - 3.6], [x + 8.5, 3.6, z - 3.6], [x + 0.4, 3.5, z - 0.6], [x + 0.4, 3.5, z - 0.6], 28);
      else { const u = (t - cut) / (d - cut); E.clock(11, 4 + 9 * u); C(cam, u, [7.5, 1.2, 9.5], [7, 1.2, 8.6], [0, 31, -12], [0, 32, -12], 22); } }; },
  // 17 — "This lever is the sunrise. Never touch it at night."
  //   Blocking: behind the lever desk. The baby sits on the desk top, eyes locked on the gold knob. Six points at it, then wags one finger right in the baby's face; the baby's hand creeps toward the lever anyway.
  //   Camera: front, low, slow push; faces framed between the lever shafts (lens 28).
  (S, cam) => { const E = DECK(S, cam, { clock: [11, 14] }); const A = six(S, 'stern', [7.75, 0, -7.4], 0); const B = seven(S, 'ooh', [0, 0, 0], 0); sitAt(B, 4.7, Y79.top, -5.2, 24); allow(S, ['seven', '*'], ['six', '*']);
    return (t, d) => { E.update(t); const wag = sm(t, d * 0.5, d * 0.6); const creep = sm(t, d * 0.55, d * 0.98); A.pose(ps(idle(t, 1, 1), talk(t), { rFwd: 84 * (1 - wag) + 104 * wag, rUp: 26 * (1 - wag) + (34 + Math.sin(t * 16) * 9) * wag, lean: 8, turn: -20 * wag, nod: 8 })); face(A, t, [[0, 'stern'], [d * 0.5, 'scold']]);
      B.pose(ps(idle(t, 1.2, 2), SIT, { lFwd: 30 + 60 * creep, lUp: 30 * creep, turn: 34, tilt: 6, nod: -8 })); face(B, t, [[0, 'ooh'], [d * 0.55, 'sparkle']]); E.key(5, 4.5, 3, 0.8, 0, 0xffe6c8, 22);
      C(cam, t / d, [6.4, 3.3, 7.4], [6.9, 3.3, 5.4], [6.7, 3.4, -6], [6.7, 3.4, -6], 28); }; },
];
