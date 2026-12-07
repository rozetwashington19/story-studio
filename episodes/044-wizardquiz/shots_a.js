// Episode 044 (quiz: What Wizard Would You Be?) — the loop shot (lines 1 + 44) and lines 2–14: hook, setup, the four option cards, PICK ONE.
import * as THREE from 'three';
import { POSES, idle, walk, run, D, seg, hit, track, talk, lookAt, anticipate, pinky, wand44, scroll44, teacup44, orb44, burst44, dust44, glow44, SP44 } from '../../engine/kit.js';
import { you, pip, quill, student, crowd, ps, ramp, sm, lerp, place, faceCam, hd, hold, hn, lin, sml, shake, rumble, look, face, clamp01, C, yard, FRONT, BACK, SIDE, GZ, PIPAT, YOUAT, gol, GP, gadd, gmix, gtrack, gidle, glook, flee, wandIn } from './common.js';

const OC = [0xff4a4a, 0x4a90ff, 0xffd23a, 0x3ad26a];   // A red, B blue, C yellow, D green
// four option orbs circling a point
export const orbs = (S) => { const O = OC.map(c => orb44(S, c, 0.3)); return (t, c, r = 2.1, k = 1, sp = 2.2) => O.forEach((o, i) => { const a = t * sp + i * Math.PI / 2; o.g.position.set(c[0] + Math.cos(a) * r, c[1] + Math.sin(a * 0.5 + i) * 0.5, c[2] + Math.sin(a) * r * 0.55); o.g.scale.setScalar(k); }); };
const trem = (t, k = 1) => ({ tilt: Math.sin(t * 31) * 1.6 * k, bob: Math.sin(t * 37) * 0.02 * k, rUp: 6 + Math.sin(t * 29) * 2 * k, lUp: 6 + Math.cos(t * 33) * 2 * k });

// LOOP — the opening frame, and the frame the video ends on. u = seconds relative to the cut (line 1 plays u 0 → +2.7, line 44 plays u -4 → 0).
//   Blocking: BACK-lit yard, rubble by the empty plinth. The Guardian (x 0, z -8) towers over the yard, its shadow down the cobbles; it hauls its right fist up. YOU (left foreground, 3/4 back) point at the viewer,
//   then spin to look up at it; Pip (tiny, centre) trembles in its path. Camera: low, slow crane-in from behind your shoulder, lens 20 — a scale shot against the sunset.
export const LOOP = (u0) => (S, cam) => { const E = yard(S, cam, { ...BACK, rubble: true }); const G = gol(S); const Y = you(S, 'terror', [-4.6, 0, 9.5], 105); const P = pip(S, 'terror', PIPAT, 180); E.key(-6, 5, 15, 16); E.key(-6, 15, 14, 160, 0xffc890, 70);
  return (t, d) => { const u = u0 === 0 ? t : t - d; E.update(u + 10);
    G.pose(gadd(gtrack([[-4.2, GP.stand], [-0.9, GP.stand], [1.5, GP.fistUp]], u), gidle(u + 10), { jaw: 0.35 + 0.3 * Math.sin(u * 3) })); G.eyes(0.8 + 0.2 * Math.sin(u * 7));
    const turn = sm(u, -1.9, -0.5); Y.root.rotation.y = lerp(12, 105, turn) * D;
    Y.pose(ps(idle(u + 10), lerp(1, 0, turn) > 0.5 ? hit([[-4.1, {}], [-3.7, { rFwd: 92, rUp: -8 }], [-2.1, { rFwd: 92, rUp: -8 }]], u) : hit([[-1.4, {}], [-0.5, { nod: -8, turn: -66, rUp: 40, lUp: 28, lean: -10, bodyTurn: 8 }]], u), trem(u, turn)));
    face(Y, u, [[-9, 'eager'], [-1.9, 'gasp'], [-0.9, 'terror']]);
    P.pose(ps(idle(u + 10), { nod: -34 }, trem(u, 1.4)));
    const p = sm(u, -4.2, 2.8); C(cam, p, [-3.5, 3.6, 32], [-3, 1.9, 27], [-2, 6.5, 2], [0.5, 11.5, -8], 20); if (u > 0.9) rumble(cam, u, 0.5); }; };

export const SHOTS_A = [
  // 2 — Your choice decides the magic you unlock.
  //   Blocking: YOU alone in the calm yard (the statue asleep on its plinth far behind), palms up; four orbs — red, blue, yellow, green — circle you; you follow them, amazed. Camera: front medium, push-in, lens 30.
  (S, cam) => { const E = yard(S, cam); const G = gol(S, [0, SP44.plinthTop, -20]); G.pose(GP.statue); G.eyes(0); G.mood(0); const Y = you(S, 'ooh', [0, 0, 24], 0); const O = orbs(S); E.key(3, 6, 31, 10);
    return (t, d) => { E.update(t); Y.pose(ps(idle(t), hit([[0, { rFwd: 30, lFwd: 30 }], [0.35, { rFwd: 72, lFwd: 72, rUp: 22, lUp: 22 }]], t), { turn: Math.sin(t * 2.2) * 26, nod: -6 })); face(Y, t, [[0, 'ooh'], [d * 0.5, 'awe']]);
      O(t + 1, [0, 5.3, 24], 2.3, sm(t, 0, 0.3)); C(cam, t / d, [1.2, 5.0, 37.5], [0.6, 4.9, 35.5], [0, 4.5, 24], [0, 4.6, 24], 30); }; },
  // 3 — It's your first day at Spellhaven Academy.
  //   Blocking: (a) scale shot from outside the gate: YOU, tiny, walk in under the SPELLHAVEN ACADEMY arch toward the castle; students cross the yard, lanterns float; crane up to the towers. (b) front on you walking, gawking left and right, the gate + sign behind.
  //   Camera: (a) crane up + push, lens 20; (b) backing away with you, lens 30.
  (S, cam) => { const E = yard(S, cam); const G = gol(S, [0, SP44.plinthTop, -20]); G.pose(GP.statue); G.eyes(0); G.mood(0); const Y = you(S, 'awe', [0, 0, 52], 180); const cr = crowd(S, 8, [-26, 26, -6, 30], { seed: 3, face: 'happy', ry: 90 }); E.key(2, 5, 24, 12);
    return (t, d) => { const [k, q] = seg(t, d, [0.52]); E.update(t); Y.root.position.z = 56 - t * 6.2; Y.pose(ps(walk(t, 0.97), { turn: Math.sin(t * 2.4) * 34, nod: -12 })); face(Y, t, [[0, 'awe'], [d * 0.52, 'sparkle']]);
      cr.forEach((o, i) => { o.A.root.position.x = o.x + t * 3.2; o.A.pose(ps(walk(t + o.ph, 0.5, 30), { turn: i % 2 ? 30 : -20 })); });
      if (k === 0) C(cam, q, [5, 2.2, 70], [4, 9, 63], [0, 9, 30], [0, 22, -20], 20); else C(cam, q, [2.2, 4.6, Y.root.position.z - 10.5], [1.4, 4.5, Y.root.position.z - 10], [0, 4.5, Y.root.position.z], [0, 4.5, Y.root.position.z], 30); }; },
  // 4 — You don't even have a wand yet.
  //   Blocking: three in a row facing us — a student each side flicks a wand (sparks pop off the tips), YOU in the middle look at your empty hand, then at us, deadpan. Camera: front, slow push, lens 24.
  (S, cam) => { const E = yard(S, cam); const Y = you(S, 'frown', [0, 0, 22], 0); const A = student(S, 0, 'cocky', [-4.9, 0, 22.6], 14), B = student(S, 2, 'cheerful', [4.9, 0, 22.6], -14); const WA = wand44(S), WB = wand44(S); const b1 = burst44(S, 36, 0xff70c0), b2 = burst44(S, 36, 0x70d0ff); E.key(0, 6, 31, 10);
    return (t, d) => { E.update(t); const fl = (t0) => hit([[t0 - 0.25, { rFwd: 70, rUp: 10 }], [t0, { rFwd: 132, rUp: 4 }], [t0 + 0.5, { rFwd: 112, rUp: 8 }]], t);
      A.pose(ps(idle(t, 1, 1), fl(0.45), lookAt(A, [0, 4, 22]), { turn: -10 })); B.pose(ps(idle(t, 1, 2), fl(0.95), { turn: 8 })); wandIn(WA, A, 14, 52); wandIn(WB, B, -14, 52); WA.glow(sm(t, 0.3, 0.5), 0xff70c0); WB.glow(sm(t, 0.8, 1.0), 0x70d0ff);
      const ta = WA.tip(), tb = WB.tip(); b1(t, [ta.x, ta.y, ta.z], 0.45, { speed: 5, size: 0.5 }); b2(t, [tb.x, tb.y, tb.z], 0.95, { speed: 5, size: 0.5 });
      Y.pose(ps(idle(t), hit([[0, { rFwd: 30 }], [0.3, { rFwd: 78, rUp: -14, nod: 22, turn: -14 }], [d * 0.55, { rFwd: 78, rUp: -14, nod: 22, turn: -14 }], [d * 0.72, { rFwd: 20, nod: 0, turn: 0 }]], t))); face(Y, t, [[0, 'frown'], [d * 0.62, 'unimpressed']]);
      C(cam, t / d, [0.6, 4.6, 39], [0.2, 4.5, 37.4], [0, 4.2, 22], [0, 4.3, 22], 24); }; },
  // 5 — Then somebody reads the wrong spell,
  //   Blocking: Professor Quill (foreground right, facing us) reads a scroll held up in his left hand, teacup in his right, pleased with himself; behind him the Guardian on its plinth. The scroll glows; the statue's eyes flicker on.
  //   Camera: low 3/4 on Quill with the statue over his shoulder, slow arc, lens 26.
  (S, cam) => { const E = yard(S, cam); const G = gol(S, [0, SP44.plinthTop, -20]); G.mood(0); const Q = quill(S, 'chill', [5.5, 0, -4], 14); const sc = scroll44(S), cup = teacup44(S); const sg = glow44(0xb070ff, 3, 0); S.add(sg); E.key(9, 5, 4, 14);
    return (t, d) => { E.update(t); Q.pose(ps(idle(t), { lFwd: 58, lUp: 10, rFwd: 52, rUp: -6, nod: 12, turn: 14 }, talk(t, 0.8), t > d * 0.7 ? { turn: -16 } : {})); face(Q, t, [[0, 'chill'], [d * 0.72, 'happy']]);
      const lp = hold(sc, Q, 'L', [0.2, 0.55, 0.15]); sc.rotation.set(-0.35, -10 * D, 0); hold(cup.g, Q, 'R', [0, 0.05, 0.1]); sg.position.set(lp.x, lp.y + 0.8, lp.z + 0.3); sg.material.opacity = 0.7 * sm(t, d * 0.3, d * 0.6);
      const wk = sm(t, d * 0.62, d); G.pose(gmix(GP.statue, { ...GP.statue, nod: 4 }, wk)); G.eyes(wk * (0.6 + 0.4 * Math.sin(t * 40)));
      C(cam, t / d, [10.5, 3.2, 6], [9.2, 3.0, 5.4], [3.4, 7.0, -10], [3.0, 7.4, -11], 22); }; },
  // 6 — and the giant stone guardian wakes up.
  //   Blocking: (a) close on the statue's head: the eyes ignite, the brows drop into a scowl, dust falls as the head lifts. (b) from the cobbles, three students (backs to us) watch it step down off the plinth — the stomp shakes the frame and its shadow reaches us.
  //   Camera: (a) lens 40 push-in; (b) low wide, lens 20, shake on the footfall.
  (S, cam) => { const E = yard(S, cam, BACK); const G = gol(S, [0, SP44.plinthTop, -20]); const st = [0, 1, 2].map(i => student(S, i + 1, 'gasp', [-9 + i * 7.5, 0, 6 + (i % 2) * 2.5], 180 + (i - 1) * 12)); const db = burst44(S, 50, 0xb8b0a0), dr = dust44(S);
    return (t, d) => { const [k, q] = seg(t, d, [0.44]); E.update(t); const ta = d * 0.44;
      if (k === 0) { const w = sm(t, 0.1, 0.7); G.root.position.set(0, SP44.plinthTop, -20); G.pose(gmix(GP.statue, { aR: [4, 12, 30], aL: [4, 12, 30], nod: -6, jaw: 0.5 }, w)); G.eyes(w * (0.75 + 0.25 * Math.sin(t * 30))); G.mood(w); db(t, [0, 26, -17], 0.25, { speed: 4, size: 0.4, life: 1.2, grav: 14 });
        C(cam, q, [4.5, 22.6, -3], [3.4, 22.8, -6], [0, 23.2, -17.5], [0, 23.6, -17.5], 40); }
      else { const u = t - ta, dd = d - ta; const w = sm(u, 0, dd * 0.75); E.rubble.visible = true; G.root.position.set(0, SP44.plinthTop * (1 - sm(u, dd * 0.25, dd * 0.6)), lerp(-20, -9, w)); G.eyes(1); G.mood(1);
        G.pose(gadd(G.walk(u * 1.5 + 0.4, 1, 30), { aR: [0, 14, 20], aL: [0, 14, 20], nod: 14 })); dr(u, [0, 0, -10], dd * 0.6, 12); shake(cam, u, dd * 0.6, 1.6);
        st.forEach((s, i) => { s.A = s; s.pose(ps(idle(u, 1, i), hit([[0, {}], [0.25 + i * 0.12, { nod: -24, rUp: 20, lUp: 20, lean: -8 }]], u), u > dd * 0.6 ? { bob: Math.abs(Math.sin((u - dd * 0.6) * 9)) * 0.3 * Math.exp(-(u - dd * 0.6) * 4) } : {})); });
        C(cam, q, [-5, 1.3, 19], [-4.4, 1.1, 17.5], [0, 9, -12], [0, 11, -10], 20); } }; },
  // 7 — It's angry. It's forty feet tall.
  //   Blocking: (a) from the ground between its feet-side: the Guardian roars at the sky, arms wide, jaw open — everything rumbles. (b) the whole yard: fourteen students sprint toward us, Quill among them (teacup level, wand flying out of his hand), the Guardian stomping behind; only Pip is left standing.
  //   Camera: (a) worm's-eye, lens 18; (b) high wide backing away, lens 24.
  (S, cam) => { const E = yard(S, cam, { ...SIDE, rubble: true }); const G = gol(S); const P = pip(S, 'terror', PIPAT, 180); const L = crowd(S, 7, [-30, -8, -4, 14], { seed: 5 }), Rr = crowd(S, 7, [10, 30, -4, 14], { seed: 9, i0: 7 }); const Q = quill(S, 'terror', [6, 0, 8], 0); const cup = teacup44(S), Wd = wand44(S); E.key(0, 7, 40, 14, 0xffe2c0, 40);
    return (t, d) => { const [k, q] = seg(t, d, [0.47]); E.update(t); const ro = sm(t, 0, 0.3);
      G.pose(gadd(gmix(GP.stand, GP.roar, ro), gidle(t * 3, 1.5), k ? G.walk(t * 1.3, 1, 18) : {})); if (k) G.root.position.z = GZ + (t - d * 0.47) * 2.2; G.eyes(0.8 + 0.2 * Math.sin(t * 24));
      [...L, ...Rr].forEach((o, i) => { o.A.root.position.z = o.z + t * 10.5; o.A.pose(i % 3 ? flee(t + o.ph, 1.42) : run(t + o.ph, 1.42)); });
      Q.root.position.z = 8 + t * 9.5; Q.pose(ps(run(t, 1.3), { rFwd: 62, rUp: -8, lUp: 120 })); hold(cup.g, Q, 'R', [0, 0.05, 0.1]); const wt = t * 1.0; Wd.g.position.set(8.6 + wt * 2, 6 + wt * 9 - wt * wt * 11, 10 + t * 9.5 - wt * 3); Wd.g.rotation.set(t * 9, t * 5, 0); Wd.g.visible = Wd.g.position.y > 0.1;
      P.pose(ps(idle(t), { nod: -32 }, trem(t, 1.5)));
      if (k === 0) { C(cam, q, [-2.2, 0.8, 14], [-2.0, 1.0, 12.8], [0, 11, -8], [0, 13, -8], 18); rumble(cam, t, 1.2); } else { C(cam, q, [0.5, 8.5, 41], [0, 7.5, 44], [0, 8, 4], [0, 8.5, 8], 22); rumble(cam, t, 0.5); } }; },
  // 8 — And little Pip is frozen, right in its path.
  //   Blocking: (a) close on Pip, alone, hat too big, shaking, eyes up at it. (b) profile of the yard: the Guardian's foot comes down a few strides from her — she doesn't move; its shadow lies right over her.
  //   Camera: (a) front close-up, lens 38, push; (b) low side wide, lens 22, shake on the stomp.
  (S, cam) => { const E = yard(S, cam, { ...BACK, rubble: true }); const G = gol(S, [0, 0, -9]); const P = pip(S, 'terror', PIPAT, 180); const dr = dust44(S);
    return (t, d) => { const [k, q] = seg(t, d, [0.42]); E.update(t); const sp = 0.62; G.root.position.z = -9 + t * 1.9; G.pose(gadd(G.walk(t, sp, 24), { nod: 26 }, gidle(t))); G.eyes(0.85 + 0.15 * Math.sin(t * 20));
      P.pose(ps(idle(t), { nod: -34, rFwd: 40, lFwd: 40, rUp: -16, lUp: -16 }, trem(t, 1.8))); face(P, t, [[0, 'terror'], [d * 0.42, 'bugeyes'], [d * 0.8, 'tearful']]);
      const st = Math.PI / (2.9 * sp); dr(t, [2.9, 0, G.root.position.z + 1], st * 1.5, 4.5); shake(cam, t, st * 1.5, 1.3); shake(cam, t, st * 0.5, 0.8);
      if (k === 0) faceCam(cam, q, hd(P, -0.1), 180, { dist: 5.6, lens: 38, side: 1.0, push: 0.7 }); else C(cam, q, [37, 2.4, 3], [35, 2.8, 3], [0, 11, 0.5], [0, 10.5, 1], 18); }; },
  // 9 — So, what do you do?
  //   Blocking: YOU, facing it, in its shadow: a gasp, then the jaw sets. The big WHAT DO YOU DO? card sits above your head. Camera: front medium low in the frame, push-in, lens 30.
  (S, cam) => { const E = yard(S, cam, { ...BACK, rubble: true }); const Y = you(S, 'gasp', YOUAT, 172); E.key(-9, 5, 11, 16);
    return (t, d) => { E.update(t); Y.pose(ps(idle(t), hit([[0, { nod: -22, rUp: 26, lUp: 26, lean: -8 }], [d * 0.5, { nod: -22, rUp: 26, lUp: 26, lean: -8 }], [d * 0.75, { nod: -14, rUp: 6, lUp: 6, lean: 6 }]], t))); face(Y, t, [[0, 'gasp'], [d * 0.55, 'determined']]);
      faceCam(cam, t / d, hd(Y, 0.9), 172, { dist: 8.6, lens: 30, side: 0.5, up: -0.9, push: 1.1, look: 0 }); }; },
  // 10 — Option A: grab a wand and fight it.
  //   Blocking: preview — YOU sprint at us, scoop Quill's dropped wand off the cobbles and whip it up, tip blazing red. Camera: low, in front of the run, lens 26 (the card owns the top third).
  (S, cam) => { const E = yard(S, cam, { ...BACK, rubble: true }); const Y = you(S, 'determined', [-8, 0, 22], 148); const Wd = wand44(S); const b = burst44(S, 40, OC[0]); E.key(-3, 4, 8, 14);
    return (t, d) => { E.update(t); const g = d * 0.52; const w = sm(t, 0, g); place(Y, lerp(-8, -3.4, w), 0, lerp(22, 14.6, w)); const got = t > g;
      Y.pose(got ? ps(idle(t), hit([[g, { lean: 44, rFwd: 40, nod: 20 }], [g + 0.32, { rFwd: 138, rUp: 6, lean: -4 }]], t)) : ps(run(t, 1.25), { lean: sm(t, g - 0.3, g) * 40, rFwd: sm(t, g - 0.3, g) * 40 }));
      if (got) { wandIn(Wd, Y, 148, lerp(-40, 48, sm(t, g, g + 0.32))); Wd.glow(sm(t, g, g + 0.3) * (0.8 + 0.2 * Math.sin(t * 30)), OC[0]); const tp = Wd.tip(); b(t, [tp.x, tp.y, tp.z], g + 0.3, { speed: 6 }); } else { Wd.g.position.set(-3.9, 0.12, 13.2); Wd.g.rotation.set(0, 1, 0); Wd.glow(0.25, 0xffd080); }
      C(cam, t / d, [-1.5, 2.0, 4.5], [-1.2, 2.6, 5.5], [-4.5, 6.6, 15], [-3.6, 7.2, 14.6], 26); }; },
  // 11 — Option B: shield Pip yourself.
  //   Blocking: preview — Pip (facing us, shaking); YOU run in from behind her, plant yourself between her and the Guardian and throw your arms wide. Camera: from the Guardian's side, low, lens 26.
  (S, cam) => { const E = yard(S, cam, { ...BACK, rubble: true }); const P = pip(S, 'terror', [1.5, 0, 8.4], 180); const Y = you(S, 'determined', [-8, 0, 18], 150); E.key(4, 4, -2, 14);
    return (t, d) => { E.update(t); const g = d * 0.6; const w = sm(t, 0, g); const x = lerp(-8, 1.5, Math.min(1, w * 1.25)), z = lerp(18, 3.6, w) + Math.sin(w * Math.PI) * -1.5; place(Y, Math.min(x, 1.5) - Math.sin(w * Math.PI) * 4.2, 0, z, lerp(150, 180, w));
      Y.pose(t < g ? run(t, 1.45) : ps(idle(t), hit([[g, { lean: -10 }], [g + 0.28, { rUp: 82, lUp: 82, lean: 4, nod: -16 }]], t))); face(Y, t, [[0, 'determined'], [g, 'stern']]);
      P.pose(ps(idle(t), { nod: -30 }, trem(t, 1.6), t > g ? { nod: 16 } : {})); face(P, t, [[0, 'terror'], [g + 0.2, 'puppyeyes']]);
      C(cam, t / d, [7.5, 2.2, -6.5], [6.4, 2.6, -5.6], [1.2, 6.3, 6], [1.4, 6.6, 5], 26); }; },
  // 12 — Option C: walk up and talk to it.
  //   Blocking: preview — a huge stone foot fills the left of frame; YOU stroll straight up to it, one hand raised: "excuse me". Camera: beside the foot at ankle height, lens 24.
  (S, cam) => { const E = yard(S, cam, { ...BACK, rubble: true }); const G = gol(S, [0, 0, 5]); const Y = you(S, 'stern', [8, 0, 28], 180); E.key(9, 4, 9, 14);
    return (t, d) => { E.update(t); G.pose(gadd(GP.roar, gidle(t), { nod: 40, lean: 16 })); place(Y, 8, 0, 28 - t * 4.6); const stop = t > d * 0.78;
      Y.pose(ps(stop ? idle(t) : walk(t, 0.72), hit([[d * 0.3, {}], [d * 0.5, { rUp: 140, nod: -18 }]], t), t > d * 0.5 ? { rUp: Math.sin(t * 12) * 12 } : {})); face(Y, t, [[0, 'stern'], [d * 0.5, 'eyebrow']]);
      C(cam, t / d, [5.9, 1.1, -2.2], [6.1, 1.4, -1.6], [8, 6.6, 20], [8, 6.9, 19], 24); }; },
  // 13 — Option D: run away and hide.
  //   Blocking: preview — YOU spin on the spot and bolt, arms flailing over your head, toward the BROOMS shed; Pip watches you go. Camera: tracking beside the sprint, lens 26.
  (S, cam) => { const E = yard(S, cam, { ...SIDE, rubble: true }); const G = gol(S); const Y = you(S, 'terror', YOUAT, 180); const P = pip(S, 'terror', PIPAT, 180);
    return (t, d) => { E.update(t); G.pose(gadd(GP.roar, gidle(t * 2))); const g = 0.42; const u = Math.max(0, t - g); const x = -8 + u * 10.5; place(Y, x, 0, 18 - u * 2.2, lerp(180, 72, sm(t, 0.1, g)));
      Y.pose(t < g ? ps(idle(t), hit([[0, { nod: -24 }], [0.3, { rUp: 120, lUp: 120, lean: -12 }]], t)) : flee(t, 1.42)); face(Y, t, [[0, 'gasp'], [0.3, 'terror']]);
      P.pose(ps(idle(t), look(lookAt(P, [x, 4, 18]), 1), trem(t, 0.6))); face(P, t, [[0, 'terror'], [d * 0.5, 'appalled']]);
      C(cam, t / d, [x + 3.5, 2.4, 33], [x + 5.5, 2.6, 32], [x + 1, 6.6, 17], [x + 1.5, 6.8, 17], 26); }; },
  // 14 — Pick one! You have five seconds.  (+ the 5 s countdown)
  //   Blocking: seen from above, YOU stand in the Guardian's shadow between four pools of coloured light on the cobbles — red, blue, yellow, green — turning to each in turn as the ring counts down; the shadow of the fist creeps over you.
  //   Camera: high slow orbit, you in the bottom third (the 2x2 grid and the ring own the rest), lens 26.
  (S, cam) => { const E = yard(S, cam, { ...BACK, rubble: true }); const G = gol(S); const Y = you(S, 'nervous', [-6, 0, 16], 0); const c0 = [-6, 16];
    const pools = OC.map((c, i) => { const a = i * Math.PI / 2 + Math.PI / 4; const g = new THREE.Group(); g.position.set(c0[0] + Math.cos(a) * 5.2, 0, c0[1] + Math.sin(a) * 5.2); const m = new THREE.Mesh(new THREE.CircleGeometry(2.2, 28), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.55, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = 0.06; g.add(m); const o = orb44(g, c, 0.5); o.g.position.y = 2; const L = new THREE.PointLight(c, 10, 12, 1.6); L.position.y = 2.2; g.add(L); S.add(g); return { g, m, o, a }; });
    return (t, d) => { E.update(t); G.pose(gadd(gtrack([[0, GP.stand], [d * 0.4, GP.stand], [d, GP.fistUp]], t), gidle(t))); const n = Math.min(3, Math.floor(clamp01((t - 1.4) / (d - 1.4)) * 4)); const tgt = pools[n];
      const want = Math.atan2(tgt.g.position.x - c0[0], tgt.g.position.z - c0[1]) / D; Y.root.rotation.y += (((want * D - Y.root.rotation.y + Math.PI * 3) % (Math.PI * 2)) - Math.PI) * 0.12;
      Y.pose(ps(idle(t, 1.5), { nod: 10, rFwd: 118, rUp: -24 }, trem(t, 0.6))); face(Y, t, [[0, 'nervous'], [d * 0.45, 'thinking'], [d * 0.8, 'frazzled']]);
      pools.forEach((p, i) => { const on = i === n ? 1 : 0.45; p.m.material.opacity = 0.5 * on + 0.1 * Math.sin(t * 5 + i); p.o.g.position.y = 2 + Math.sin(t * 2.4 + i) * 0.35; p.o.g.scale.setScalar(i === n ? 1.5 : 1); });
      const a = -0.5 + t * 0.09, sx = Math.sin(a), cz = Math.cos(a); C(cam, t / d, [c0[0] + sx * 13, 12.5, c0[1] + cz * 13], [c0[0] + sx * 12, 12, c0[1] + cz * 12], [c0[0] - sx * 6, 3.4, c0[1] - cz * 6], [c0[0] - sx * 6, 3.0, c0[1] - cz * 6], 26); }; },
];
