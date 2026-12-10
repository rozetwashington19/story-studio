// Episode 049 (I Checked Under My Monster's Bed) — lines 35–68: the tears, the biggest bed there is, the last trapdoor, Ned's own ceiling, the good-night, one more story.
import * as THREE from 'three';
import { idle, walk, D, camPath as C, seg, hit, talk, lookAt, anticipate, sitOn, SIT, burst44, dust44, broom49, book49, zzz49, wallShadow } from '../../engine/kit.js';
import { ned, mk, ps, ramp, sm, lerp, lerp3, place, faceCam, hd, hw, hn, sml, shake, look, face, V, hold, lie, flip, CLIMB, FLAIL,
  NR, UB, DEN, DEEP, UBIG, sub, pick, morris, brenda, tinyM, big, mAnim, blanket, NED, N49, U49, DEN49, DEEP49 } from './common.js';
import { bangPose, bangHit } from './shots_a.js';

const DP = DEEP49, TOP = DEEP49.top, BR = DEN49.brenda;
const SITX = N49.sit[0], SITZ = N49.sit[1];
const hug = (m, E, t, py = 70, k = 0.5) => { m.arm(0, 0.35, -1.25); m.arm(1, 0.35, -1.25); E.pillow.position.set(Math.sin(t * 43) * k, py + Math.sin(t * 31) * k, -4); };
const restBroom = (B) => { B.position.set(2.72, 0.85, -5.1); B.rotation.set(-0.1, 0, 0); };
const snore = (t) => Math.max(0, Math.sin(t * 5.2));

export const SHOTS_B = [
  // 35 — It cried. Each tear was a swimming pool.
  //   Blocking: on the quilt. Ned (right) looks up; a tear the size of a van falls out of the sky and bursts beside him into a pool; he leaps sideways, drenched, arms up.
  //   Camera: high 3/4 from the right, the drop falling into frame (lens 26); shake + blue burst on the splash.
  (S, cam) => { const E = DEEP(S, cam); const m = big(S); const A = ned(S, 'nervous', [3, TOP, 64], 180); const fx = burst44(S, 90, 0x8ad0ff), fx2 = burst44(S, 60, 0xdff0ff);
    return (t, d) => { E.update(t); E.rainK = 0.4; mAnim(m, t, 'idle', 0.2); m.arm(0, 0.3, -1.0); m.arm(1, 0.3, -1.0); m.tears(t, 1); E.pillow.position.set(0, 44, -4); const t0 = d * 0.12, land = t0 + 0.8; const k = E.tear(t, t0, [-14, 104, -26], [-7, TOP, 60], 0.8);
      fx(t, [-7, TOP + 0.5, 60], land, { speed: 22, size: 2.4, life: 1.0, up: 10, grav: 22 }); fx2(t, [-7, TOP + 0.5, 60], land + 0.03, { speed: 13, size: 1.6, life: 0.8, up: 14, grav: 26 });
      const j = sm(t, land - 0.1, land + 0.35); place(A, 3 + j * 5.5, TOP + Math.sin(j * Math.PI) * 2.2, 64 + j * 1.5); A.pose(ps(idle(t), { nod: -32 + j * 20 }, hit([[land - 0.1, { rUp: 10, lUp: 10 }], [land + 0.25, { rUp: 120, lUp: 130, rLeg: 30, lean: -10 }], [land + 0.8, { rUp: 50, lUp: 50, rLeg: 0, lean: 0 }]], t), look(lookAt(A, [-7, TOP + 8, 60]), 0.5))); face(A, t, [[0, 'nervous'], [land - 0.25, 'terror'], [land + 0.5, 'frazzled']]);
      C(cam, t / d, [20, TOP + 10, 82], [17, TOP + 8, 78], [-1, TOP + 4, 61], [0, TOP + 3, 61], 26); shake(cam, t, land, 2.4, 0.5); }; },
  // 36 — "Every night, something under my bed goes bang."
  //   Blocking: the giant, pillow in his lap, bends forward and points one enormous arm straight down at his own mattress; on "bang" the whole bed jumps (his eyes pop).
  //   Camera: 3/4 from his right, low, slow push (lens 32); a hard jolt on the bang.
  (S, cam) => { const E = DEEP(S, cam, { ladder: false }); const m = big(S);
    return (t, d) => { E.update(t); E.rainK = 0.5; const tb = d * 0.78; mAnim(m, t, 'idle', 0.2 + (t > tb ? Math.exp(-(t - tb) * 4) * 1.4 : 0)); m.talk(t, 0.9); m.tears(t, 0.6); m.look(t > tb ? V(0, 0, 0) : V(0, 58, 60)); E.pillow.position.set(0, 44 + (t > tb ? Math.exp(-(t - tb) * 5) * 5 : 0), -4);
      const pt = hn([[d * 0.25, 0], [d * 0.45, 1]], t); m.arm(1, 0.3 - pt * 0.2, -pt * 0.35); m.arm(0, 0.3, -1.0); m.root.rotation.x = 0.06 + pt * 0.1; m.root.position.y = DP.root[1] + (t > tb ? Math.abs(Math.sin((t - tb) * 14)) * Math.exp(-(t - tb) * 5) * 4 : 0); m.blink(0);
      C(cam, t / d, [-96, 80, 112], [-84, 86, 98], [0, 90, -26], [0, 91, -26], 24); shake(cam, t, tb, 5, 0.5); }; },
  // 37 — "Then it roars. Like a chainsaw."
  //   Blocking: he yanks the pillow back up to his chin, eyes enormous, shaking harder; the storm cloud thickens, lightning; the pupils dart down at the mattress and back.
  //   Camera: low from the quilt, push in and up (lens 28).
  (S, cam) => { const E = DEEP(S, cam, { ladder: false }); const m = big(S);
    return (t, d) => { E.update(t); E.rainK = 0.5 + sm(t, 0, d * 0.5) * 0.5; mAnim(m, t, 'idle', 0.3 + sm(t, 0, d) * 0.9); const up = hn([[0.1, 0], [0.5, 1]], t); hug(m, E, t, 44 + up * 18, 0.6); m.talk(t, 0.8); m.look(Math.sin(t * 4) > 0.4 ? V(0, 0, 20) : V(0, 58, 60)); m.blink(0);
      C(cam, t / d, [150, 66, 150], [134, 74, 140], [0, 96, -30], [0, 100, -30], 24); if (E.flash > 0.5) shake(cam, t, t - 0.05, 3, 0.3); }; },
  // 38 — "It's the scariest thing in the whole world."
  //   Blocking: over Ned's shoulder: the giant leans all the way down over his pillow and whispers it, one hand cupped by his mouth, eyes locked on Ned.
  //   Camera: behind Ned (foreground left), tilted up into the face coming closer (lens 22).
  (S, cam) => { const E = DEEP(S, cam, { ladder: false }); const m = big(S); const A = ned(S, 'nervous', [-2, TOP, 60], 182);
    return (t, d) => { E.update(t); E.rainK = 0.6; mAnim(m, t, 'idle', 0.3); const ln = hn([[0, 0.05], [d * 0.4, 0.26]], t, x => x * x * (3 - 2 * x)); m.root.rotation.x = ln; m.talk(t, 0.6); m.look(V(-2, 58, 60)); m.arm(1, 2.0, -0.5); m.arm(0, 0.35, -1.25); E.pillow.position.set(0, 46, 4 + ln * 44); m.blink(0);
      A.pose(ps(idle(t), { nod: -34, lean: -6 - ln * 30, rUp: 14, lUp: 14 })); C(cam, t / d, [1.6, TOP + 4.9, 67.6], [1.0, TOP + 5.1, 66.2], [0, 86, -10], [0, 84, -6], 22); }; },
  // 39 — Scarier than him? I had to see it.
  //   Blocking: close on Ned: one eyebrow climbs, he looks from the giant down to the edge of the quilt, thinks — and sets his jaw.
  //   Camera: 3/4 close-up from the bed side, push (lens 36); storm light flickering on him.
  (S, cam) => { const E = DEEP(S, cam); const A = ned(S, 'eyebrow', [-2, TOP, 60], 180);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), hit([[0, { nod: -28, turn: 0 }], [d * 0.4, { nod: 14, turn: 34 }], [d * 0.75, { nod: -4, turn: 0, rFwd: 30, rUp: 40 }]], t))); face(A, t, [[0, 'eyebrow'], [d * 0.4, 'thinking'], [d * 0.72, 'determined']]);
      faceCam(cam, t / d, hd(A), 180, { dist: 6.8, lens: 36, side: -1.0, up: 0.3, look: -0.2 }); }; },
  // 40 — So I crawled under the biggest bed there is.
  //   Blocking: under the biggest bed: a dark hall of slats far overhead and legs like towers, blue light at the far edges. Ned, tiny, walks in from the right; dust bunnies hop out of his way.
  //   Camera: ground-level wide, slow push (lens 20) — small man, huge place.
  (S, cam) => { const E = UBIG(S, cam); const A = ned(S, 'nervous', [20, 0, 34], 208);
    return (t, d) => { E.update(t); const p = t / d; place(A, 20 - p * 6.5, 0, 34 - p * 12); A.pose(ps(walk(t, 7.5, 24), { nod: -10, turn: Math.sin(t * 1.5) * 26 })); face(A, t, [[0, 'nervous'], [d * 0.5, 'whoa']]);
      C(cam, p, [27, 2.6, 50], [24, 3.4, 45], [2, 6, -6], [0, 6, -8], 20); }; },
  // 41 — I walked past one enormous sock.
  //   Blocking: Ned walks left across the frame past a striped sock as long as a bus with a hole in the heel; he looks it up and down without stopping.
  //   Camera: tracking with him at shoulder height, sock looming behind (lens 24).
  (S, cam) => { const E = UBIG(S, cam); const A = ned(S, 'eyebrow', [10, 0, -6], 270);
    return (t, d) => { E.update(t); const x = 6 - (t / d) * 16; place(A, x, 0, -9); A.pose(ps(walk(t, 7.5, 24), look(lookAt(A, [-17, 9, -22]), 0.9))); face(A, t, [[0, 'eyebrow'], [d * 0.45, 'unimpressed']]);
      C(cam, t / d, [x + 9, 3.2, 9], [x + 6, 3.0, 8], [x - 5, 4.2, -16], [x - 5, 4.2, -16], 24); }; },
  // 42 — And dust bunnies the size of actual bunnies.
  //   Blocking: Ned stops: eighteen dust bunnies — grey, fluffy, with ears — hop round his slippers; one bounces off his shin. He lifts a foot out of the way.
  //   Camera: low, bunnies in the foreground, Ned behind them (lens 26).
  (S, cam) => { const E = UBIG(S, cam); const A = ned(S, 'confused', [-13, 0, 2], 20); E.bun.list.forEach(([b], i) => { const a = i / 18 * 6.283; b.position.set(-13 + Math.cos(a) * (4.6 + (i % 3) * 2.2), 0, 2 + Math.sin(a) * (4.6 + (i % 4) * 1.6)); b.rotation.y = -a + 1.57; });
    return (t, d) => { E.update(t, 1.4); A.pose(ps(idle(t), { nod: 26, turn: Math.sin(t * 2.4) * 30, rUp: 30, lUp: 30 }, hit([[d * 0.45, { rLeg: 0, bodyTilt: 0 }], [d * 0.62, { rLeg: 55, bodyTilt: -6 }]], t))); face(A, t, [[0, 'confused'], [d * 0.5, 'whoa']]);
      C(cam, t / d, [-7, 1.3, 15], [-8.2, 1.6, 12.6], [-13, 2.6, 2], [-13, 3.0, 2], 26); }; },
  // 43 — And I found one more trapdoor.
  //   Blocking: a square of warm light leaking round a trapdoor in the floor; Ned (left, profile 3/4) walks up and leans over it, his face lit warm from below.
  //   Camera: low from the front-right, trapdoor in the foreground, push (lens 30).
  (S, cam) => { const E = UBIG(S, cam); const A = ned(S, 'confused', [-9, 0, -5.6], 84);
    return (t, d) => { E.update(t); const p = sm(t, 0, d * 0.6); place(A, -9 + p * 4.0, 0, -5.6); A.pose(ps(p < 1 ? walk(t, 7, 16) : idle(t), { lean: p * 16, nod: p * 22 })); face(A, t, [[0, 'confused'], [d * 0.6, 'ooh']]); E.trap(Math.abs(Math.sin(t * 3)) * 0.015);
      C(cam, t / d, [4.6, 3.9, 6.4], [3.5, 3.4, 4.2], [-2.0, 2.0, -6], [-2.4, 2.2, -6], 24); }; },
  // 44 — I took a breath. I opened it.
  //   Blocking: close on Ned over the trapdoor: a big breath in (shoulders up), out — then he hauls it open; warm light floods his face: nervous → determined → stunned.
  //   Camera: 3/4 close-up from across the trapdoor, slightly low (lens 38), slow push.
  (S, cam) => { const E = UBIG(S, cam); const A = ned(S, 'nervous', [-5.4, 0, -5.6], 84);
    return (t, d) => { E.update(t); const t0 = d * 0.55, k = hn([[t0, 0], [t0 + 0.5, 0.5]], t); E.trap(k); A.pose(ps(idle(t), { lean: 16, nod: 20 }, hit([[0, { bob: 0 }], [d * 0.2, { bob: 0.18, lean: -8 }], [d * 0.42, { bob: 0, lean: 0 }], [t0, { rFwd: 60, lFwd: 50, lean: 10 }], [t0 + 0.4, { rFwd: 20, lFwd: 20, lean: -8, nod: -6 }]], t))); face(A, t, [[0, 'nervous'], [d * 0.42, 'determined'], [t0 + 0.35, 'stunned']]);
      faceCam(cam, t / d, hw(A), 84, { dist: 6.6, lens: 38, side: -0.6, up: 0.5, look: -0.1 }); }; },
  // 45 — And I fell out of my own ceiling.
  //   Blocking: Ned's bedroom from the floor: the ceiling hatch bangs open and Ned drops out of it feet first, arms up, and lands on his backside on his own brass bed — bounce, the lamp swings, dust.
  //   Camera: low wide from the foot of the room (lens 22); shake on the landing.
  (S, cam) => { const E = NR(S, cam); const A = ned(S, 'yell', [-2.75, 9, -3.6], 14); const du = dust44(S, 18, 0xd8dcec);
    return (t, d) => { E.update(t); const land = d * 0.42, u = ramp(t, 0.08, land); E.hatch(hn([[0, 0], [0.12, 1]], t)); const b = t > land ? Math.abs(Math.sin((t - land) * 9)) * Math.exp(-(t - land) * 4) * 1.3 : 0; A.root.position.y = t > land ? 1.1 + b : 9.3 - 8.2 * u * u;
      const s = sm(t, land - 0.12, land + 0.05); A.pose(ps({ rUp: 150 - s * 100 + Math.sin(t * 19) * 14, lUp: 150 - s * 90 + Math.sin(t * 17) * 14, rLeg: s * 90 + (1 - s) * Math.sin(t * 15) * 30, lLeg: s * 90 - (1 - s) * Math.sin(t * 15) * 30, nod: -10 + s * 10 })); face(A, t, [[0, 'yell'], [land, 'wince'], [land + 0.5, 'dizzy']]);
      E.swing(t > land ? Math.sin((t - land) * 6) * 0.28 * Math.exp(-(t - land) * 0.8) : 0); du(t, [-2.75, 2.8, -3.2], land, 4, 0.9);
      C(cam, t / d, [5.0, 1.8, 6.4], [4.4, 2.2, 5.6], [-2.0, 5.6, -3.4], [-2.2, 4.6, -3.4], 22); shake(cam, t, land, 1.8, 0.5); }; },
  // 46 — Right onto my own bed.
  //   Blocking: top-down: Ned flat on his back on the patchwork quilt, dizzy; the mattress still bouncing; he pats the quilt with one hand: it's his.
  //   Camera: straight down from the ceiling, slow push (lens 32).
  (S, cam) => { const E = NR(S, cam, { hatch: 1 }); const A = ned(S, 'dizzy', [0, 0, 0]);
    return (t, d) => { E.update(t); E.swing(Math.sin(t * 6) * 0.12 * Math.exp(-t * 0.6)); lie(A, N49.sleeper[0], N49.sleeper[1] + Math.abs(Math.sin(t * 8)) * Math.exp(-t * 3) * 0.4, N49.sleeper[2], 90); A.pose({ rUp: 50, lUp: 30 + Math.abs(Math.sin(t * 7)) * 16 * sm(t, d * 0.4, d * 0.6), rLeg: 8 }); face(A, t, [[0, 'dizzy'], [d * 0.5, 'stunned']]);
      C(cam, t / d, [-1.4, 7.9, -3.2], [-2.0, 7.6, -3.4], [-4.4, 3.1, -3.6], [-4.7, 3.1, -3.6], 30); }; },
  // 47 — My lamp. My broom. My room.
  //   Blocking: three whip cuts: (a) the pendant lamp, still swinging; (b) the broom, leaning by the radiator; (c) Ned sitting up on the bed, head snapping round the room: gasp.
  //   Camera: (a) close (lens 40), (b) close push (lens 36), (c) medium wide pull-back (lens 26).
  (S, cam) => { const E = NR(S, cam, { hatch: 1 }); const A = ned(S, 'stunned', [SITX, 0, SITZ], 10); sitOn(A, N49.bedTop); const B = broom49(S); restBroom(B);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.33, 0.66]); E.swing(Math.sin(t * 5) * 0.16); A.pose(ps(idle(t), SIT, { rUp: 16, lUp: 16, turn: hn([[d * 0.66, -40], [d * 0.8, 40], [d * 0.92, 0]], t), nod: -8 })); face(A, t, [[0, 'stunned'], [d * 0.7, 'gasp']]);
      if (k === 0) C(cam, p, [4.8, 5.2, 2.8], [4.4, 5.4, 2.2], [2.6, 6.3, -1.4], [2.6, 6.3, -1.4], 40); else if (k === 1) C(cam, p, [4.0, 3.0, 0.8], [3.6, 3.2, -0.4], [2.72, 3.1, -5.1], [2.72, 3.4, -5.1], 36); else C(cam, p, [3.2, 3.2, 4.6], [3.8, 3.2, 5.8], [-1.8, 4.6, -3.4], [-1.8, 4.6, -3.4], 26); }; },
  // 48 — My stomping upstairs neighbor? Sixty stories tall.
  //   Blocking: (a) Ned on the bed jabs a finger up at the open hatch, eyes wide. (b) cut to the cavern: the giant shaking in his bed — every shudder a stomp (camera jolts).
  //   Camera: (a) low, up past Ned to the hatch (lens 24); (b) wide low from the cavern floor (lens 22).
  (S, cam) => { const R = sub(S, cam, (g, c) => NR(g, c, { hatch: 1 }), { far: 200 }), Dp = sub(S, cam, (g, c) => DEEP(g, c, { ladder: false }), { far: 4000, near: 1 }); const A = ned(R.g, 'gasp', [SITX, 0, SITZ], 10); sitOn(A, N49.bedTop); const m = big(Dp.g);
    return (t, d) => { const [k, p] = seg(t, d, [0.5]); pick([R, Dp], k); R.E.update(t); Dp.E.update(t); A.pose(ps(idle(t), SIT, { nod: -30 }, hit([[0.1, { rFwd: 0, rUp: 0 }], [0.4, { rFwd: 150, rUp: 6 }]], t))); face(A, t, [[0, 'gasp'], [0.5, 'bugeyes']]);
      mAnim(m, t, 'idle', 1.2); hug(m, Dp.E, t, 70, 1); m.look(V(0, 0, 0)); m.blink(0);
      if (k === 0) C(cam, p, [2.4, 2.2, 3.4], [2.0, 2.7, 2.6], [-2.6, 6.0, -3.6], [-2.7, 6.4, -3.6], 24); else { C(cam, p, [-70, 30, 190], [-60, 36, 176], [0, 90, -30], [0, 94, -30], 22); [0.1, 0.5, 0.9].forEach(h => shake(cam, t - d * 0.5, h, 6, 0.4)); } }; },
  // 49 — The banging under his bed? Me. With a broom.
  //   Blocking: (a) under the biggest bed: the trapdoor jumps with every bang, dust bunnies leap in fright. (b) the other side of it: Ned on his bed ramming the broom into his ceiling, seen from behind.
  //   Camera: (a) low close on the trapdoor (lens 30), jolts; (b) low from the left behind Ned (lens 24).
  (S, cam) => { const U = sub(S, cam, (g, c) => UBIG(g, c), { far: 1200 }), R = sub(S, cam, (g, c) => NR(g, c), { far: 200 }); const A = ned(R.g, 'furious', [-0.7, N49.bedTop, -3.5], 25); const B = broom49(R.g);
    return (t, d) => { const [k, p] = seg(t, d, [0.5]); pick([U, R], k); U.E.update(t, 1 + Math.abs(bangPose(t, d, 4))); R.E.update(t); const o = bangPose(t, d, 4), hs = bangHit(t, d, 4); const pop = hs.reduce((a, h) => a + (t > h ? Math.exp(-(t - h) * 9) : 0), 0); U.E.trap(pop * 0.1);
      A.pose(ps(idle(t), { rFwd: 70 + o * 22, lFwd: 82 + o * 22, rUp: -8, lUp: -8, nod: -24, bob: o * 0.22, lean: -4 })); B.position.set(-0.45, 3.4 + o, -2.35); B.rotation.set(0.05, 0, 0.04);
      if (k === 0) C(cam, p, [5, 6.0, 3.4], [4.2, 5.2, 2.2], [0, 0.4, -6], [0, 0.4, -6], 30); else C(cam, p, [-6.6, 2.0, 3.6], [-6.0, 2.5, 2.6], [-0.9, 6.2, -3.2], [-0.9, 6.6, -3.2], 24); hs.forEach(h => shake(cam, t, h, k ? 0.9 : 1.6, 0.3)); }; },
  // 50 — And the chainsaw? I snore.
  //   Blocking: (a) Ned asleep on his back, mouth open, Zs sawing out of him, the lamp and the water glass rattling with each snore. (b) the giant with his pillow jammed over his head, eyes screwed shut.
  //   Camera: (a) side close on the sleeper (lens 34), buzzing with each snore; (b) medium on the giant (lens 28).
  (S, cam) => { const R = sub(S, cam, (g, c) => NR(g, c), { far: 200 }), Dp = sub(S, cam, (g, c) => DEEP(g, c, { ladder: false }), { far: 4000, near: 1 }); const A = ned(R.g, 'sleeping', [0, 0, 0]); lie(A, ...N49.sleeper); const Z = zzz49(R.g); const m = big(Dp.g);
    return (t, d) => { const [k, p] = seg(t, d, [0.6]); pick([R, Dp], k); R.E.update(t); Dp.E.update(t); const sn = snore(t); A.pose({ rUp: 40, lUp: 24, rLeg: 10, bob: sn * 0.1 }); Z(t, [-5.0, 3.9, -3.6], 1, 1.2); R.E.swing(Math.sin(t * 40) * 0.02 * sn);
      mAnim(m, t, 'idle', 0.4 + sn * 0.8); m.arm(0, 2.3); m.arm(1, 2.3); Dp.E.pillow.position.set(0, 138 + sn * 1.5, -50); Dp.E.pillow.rotation.x = -1.2; m.blink(0.9); m.mouthK(0.4);
      if (k === 0) { C(cam, p, [-1.2, 7.4, -1.4], [-1.9, 7.0, -2.2], [-4.4, 3.5, -3.6], [-4.6, 3.5, -3.6], 32); cam.position.x += Math.sin(t * 50) * 0.03 * sn; } else C(cam, p, [20, 84, 110], [16, 90, 92], [0, 104, -34], [0, 106, -34], 28); }; },
  // 51 — I was the monster under the bed.
  //   Blocking: Ned sits on the edge of his bed and stares at his own raised hands; a low light from the floor throws his shadow up the wall behind him — huge, hunched, claws up: a monster. He looks up: appalled.
  //   Camera: medium from the front-right, Ned on the left third, his shadow filling the wall on the right; slow push (lens 24) — the shadow does the work.
  (S, cam) => { const E = NR(S, cam); E.lampK(0.35); const A = ned(S, 'stunned', [-2.6, 0, -2.7], 8); sitOn(A, N49.bedTop); const sp = new THREE.SpotLight(0xffc070, 13, 40, 0.6, 0.7, 0.5); sp.position.set(-4.6, 1.2, 2.6); sp.target.position.set(-0.4, 5.4, -6); sp.castShadow = true; sp.shadow.mapSize.set(2048, 2048); sp.shadow.bias = -0.002; S.add(sp, sp.target);
    return (t, d) => { E.update(t); E.swing(0); A.pose(ps(idle(t), SIT, hit([[0, { rFwd: 62, lFwd: 62, rUp: 34, lUp: 34, nod: 24 }], [d * 0.55, { rFwd: 66, lFwd: 58, rUp: 44, lUp: 44, nod: 24 }], [d * 0.75, { rFwd: 40, lFwd: 40, rUp: 50, lUp: 50, nod: -10 }]], t), { tilt: Math.sin(t * 1.6) * 3 })); face(A, t, [[0, 'stunned'], [d * 0.6, 'appalled']]);
      C(cam, t / d, [1.6, 3.4, 8.0], [1.3, 3.7, 6.6], [-0.9, 4.8, -4.4], [-0.9, 5.0, -4.4], 24); }; },
  // 52 — I scared him. His shaking scared Tiny.
  //   Blocking: (a) from the quilt: the giant shuddering under his storm cloud. (b) Tiny in his bed flinching as dust rains from his ceiling and the star mobile swings.
  //   Camera: (a) low hero angle (lens 20), (b) medium low (lens 24); both jolt.
  (S, cam) => { const Dp = sub(S, cam, (g, c) => DEEP(g, c, { ladder: false }), { far: 4000, near: 1 }), T = sub(S, cam, (g, c) => DEN(g, c, 'tiny'), { far: 900 }); const m = big(Dp.g), m2 = tinyM(T.g); const du = dust44(T.g, 26, 0xffd8a0);
    return (t, d) => { const [k, p] = seg(t, d, [0.45]); pick([Dp, T], k); Dp.E.update(t); T.E.update(t); mAnim(m, t, 'idle', 1.1); hug(m, Dp.E, t, 70, 1); m.blink(0); mAnim(m2, t, 'scared', 0.14); m2.look(V(0, -20, 10)); du(t, [0, 34, -10], d * 0.5, 16, 1.4);
      if (k === 0) C(cam, p, [8, 56, 72], [6, 57, 66], [0, 100, -30], [0, 104, -30], 20); else { C(cam, p, [11, 5, 46], [10, 6, 42], [0, 21, -18], [0, 22, -18], 24); shake(cam, t, d * 0.5, 3, 0.6); } }; },
  // 53 — Tiny scared Brenda. Brenda scared Morris.
  //   Blocking: (a) Brenda's quilt lump jolts, then lifts: three eyes stare at the floor. (b) Morris on his little bed, arms over his nightcap, tears.
  //   Camera: (a) medium on the bed (lens 28), (b) medium close on Morris (lens 36).
  (S, cam) => { const Bn = sub(S, cam, (g, c) => DEN(g, c, 'brenda'), { far: 900 }), U = sub(S, cam, (g, c) => UB(g, c), { far: 300 }); const m = brenda(Bn.g); const Q = blanket(Bn.g); const m2 = morris(U.g);
    return (t, d) => { const [k, p] = seg(t, d, [0.5]); pick([Bn, U], k); Bn.E.update(t); U.E.update(t); mAnim(m, t, 'idle', 0.05); Q.set(hn([[0.1, 0], [0.5, 0.8]], t), t, 1); m.look(V(0, 0, 9)); m.mouthK(0.5); mAnim(m2, t, 'scared', 0.035); m2.tears(t, 1); m2.look(V(3.4, -3, 0));
      if (k === 0) C(cam, p, [2.6, 6.0, 17.5], [2.0, 6.6, 15.5], [0, 7.6, -5], [0, 7.8, -5], 28); else C(cam, p, [2.0, 2.7, 6.0], [2.7, 2.6, 4.6], [3.4, 2.4, -2.6], [3.4, 2.45, -2.6], 36); }; },
  // 54 — And Morris kept me up all night.
  //   Blocking: back in the bedroom: Ned on his back, eyes like saucers, clock glowing 2:47; under the bed the lilac eyes blink and drip. He turns his head toward the sound.
  //   Camera: low from the side, the under-bed eyes and Ned's face in one frame, push (lens 28).
  (S, cam) => { const E = NR(S, cam); E.eyes.g.visible = true; const A = ned(S, 'exhausted', [0, 0, 0]); lie(A, ...N49.sleeper);
    return (t, d) => { E.update(t); A.pose({ rUp: 16, lUp: 20, turn: hn([[d * 0.4, 0], [d * 0.7, 30]], t), bob: Math.sin(t * 2) * 0.04 }); face(A, t, [[0, 'exhausted'], [d * 0.55, 'grumpy']]);
      C(cam, t / d, [-0.4, 2.3, 4.6], [-1.6, 2.2, 3.2], [-3.6, 2.2, -2.8], [-3.8, 2.2, -2.8], 28); }; },
  // 55 — So I picked up the broom.
  //   Blocking: Ned stands up on the bed, the broom swings up into both hands; jaw set, he looks at the ceiling.
  //   Camera: low hero angle from the right (lens 24), tilting up with the broom.
  (S, cam) => { const E = NR(S, cam); const A = ned(S, 'grumpy', [-0.7, N49.bedTop, -3.5], 25); const B = broom49(S);
    return (t, d) => { E.update(t); const k = hn([[0.05, 0], [d * 0.6, 1]], t); A.pose(ps(idle(t), { rFwd: 30 + k * 40, lFwd: 30 + k * 52, rUp: -8, lUp: -8, nod: 10 - k * 34, bob: -0.3 * (1 - k) })); face(A, t, [[0, 'grumpy'], [d * 0.5, 'determined']]);
      B.position.set(-0.45, 2.0 + k * 0.5, -2.35 - (1 - k) * 0.2); B.rotation.set(0.05 + (1 - k) * 0.9, 0, 0.04);
      C(cam, t / d, [2.8, 2.0, 2.4], [2.4, 2.5, 1.8], [-0.8, 5.6, -3.2], [-0.8, 6.4, -3.2], 24); }; },
  // 56 — But this time, I didn't bang. I knocked. Gently.
  //   Blocking: (a) Ned winds the broom back for the usual almighty bang, furious — and stops; his face softens. (b) the broom handle taps the ceiling beside the QUIET PLEASE note: knock, knock.
  //   Camera: (a) 3/4 close from below (lens 34), (b) close on the broom tip + note (lens 40).
  (S, cam) => { const E = NR(S, cam); const A = ned(S, 'furious', [-0.7, N49.bedTop, -3.5], 25); const B = broom49(S);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.52]); const wind = k === 0 ? -0.9 * sm(t, 0, d * 0.2) * (1 - sm(t, d * 0.34, d * 0.5) * 0.6) : 0, tt = t - d * 0.52, tap = k === 1 ? Math.max(Math.exp(-Math.pow((tt - 0.35) * 9, 2)), Math.exp(-Math.pow((tt - 0.75) * 9, 2))) : 0; const o = k === 0 ? wind : -0.3 + tap * 0.3;
      A.pose(ps(idle(t), { rFwd: 70 + o * 22, lFwd: 82 + o * 22, rUp: -8, lUp: -8, nod: -24, bob: o * 0.2 })); face(A, t, [[0, 'furious'], [d * 0.32, 'eyebrow'], [d * 0.44, 'softsmile']]); B.position.set(-0.45, 3.4 + o, -2.35); B.rotation.set(0.05, 0, 0.04);
      if (k === 0) faceCam(cam, p, hd(A), 25, { dist: 6.0, lens: 34, side: 0.7, up: -0.9, look: 0 }); else C(cam, p, [1.3, 6.6, 0.2], [1.0, 6.8, -0.4], [-0.9, 8.1, -2.7], [-0.9, 8.15, -2.7], 40); }; },
  // 57 — "Good night up there."
  //   Blocking: close on Ned's upturned face, broom resting on his shoulder; he says it softly to the ceiling, a small real smile.
  //   Camera: from above looking down at him, gentle push (lens 36).
  (S, cam) => { const E = NR(S, cam); const A = ned(S, 'softsmile', [-0.7, N49.bedTop, -3.5], 20); const B = broom49(S);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), { rFwd: 40, rUp: -6, nod: -32 }, talk(t, 0.7))); B.position.set(-1.25, 3.2, -3.1); B.rotation.set(-0.25, 0, 0.1); face(A, t, [[0, 'softsmile'], [d * 0.7, 'happy']]);
      C(cam, t / d, [1.9, 8.05, 1.6], [1.5, 8.05, 0.8], [-0.7, 7.0, -3.4], [-0.7, 7.05, -3.4], 32); }; },
  // 58 — The whole ceiling whispered back.
  //   Blocking: (a) the whole room answers: the ceiling hums (a fine rumble), the lamp sways slow and wide, dust sifts down in the lamplight; Ned freezes, eyes round.
  //   (b) cut up through the ceiling: the giant, calm at last, bent over his mattress, listening — his eyes go soft.
  //   Camera: (a) low wide from the foot of the room (lens 22), a long gentle tremor; (b) medium low from the quilt, the start of line 59's push (lens 28).
  (S, cam) => { const R = sub(S, cam, (g, c) => NR(g, c), { far: 200 }), Dp = sub(S, cam, (g, c) => DEEP(g, c, { ladder: false }), { far: 4000, near: 1 }); const A = ned(R.g, 'happy', [-0.7, N49.bedTop, -3.5], 20); const B = broom49(R.g); const du = [0, 1].map(() => dust44(R.g, 16, 0xe8ecff)); const m = big(Dp.g);
    return (t, d) => { const [sg, p] = seg(t, d, [0.6]); pick([R, Dp], sg); const E = R.E; E.update(t); Dp.E.update(t); const k = sm(t, 0.1, 0.8); E.swing(Math.sin(t * 1.7) * 0.2 * k); E.lampK(1 + Math.sin(t * 23) * 0.12 * k); du[0](t, [-1, 7.6, -2], 0.3, 4, d); du[1](t, [3, 7.6, 0], 0.6, 3.5, d);
      A.pose(ps(idle(t), { rFwd: 40, rUp: -6, nod: -30 + Math.sin(t * 1.3) * 6, turn: Math.sin(t * 1.1) * 24 * k, bob: Math.sin(t * 30) * 0.02 * k })); B.position.set(-1.25, 3.2, -3.1); B.rotation.set(-0.25, 0, 0.1); face(A, t, [[0, 'happy'], [0.5, 'whoa']]);
      Dp.E.rainK = 0; mAnim(m, t, 'idle', 0); m.root.rotation.x = 0.06; m.look(V(0, 0, 10)); m.arm(1, 0.3, -1.0); m.arm(0, 0.3, -1.0); Dp.E.pillow.position.set(0, 44, -4); m.blink(0.45 * p); m.mouthK(0.5);
      if (sg === 0) { C(cam, p, [5.0, 1.6, 6.6], [4.6, 1.9, 6.0], [-0.6, 5.6, -3], [-0.8, 5.8, -3], 22); cam.position.x += Math.sin(t * 38) * 0.03 * k; cam.position.y += Math.sin(t * 31) * 0.03 * k; } else C(cam, p, [38, 76, 136], [34, 78, 126], [0, 94, -24], [0, 94, -24], 28); }; },
  // 59 — "Good night."
  //   Blocking: the giant, calm at last: pillow in his lap, cloud gone pale and dry, eyes half shut; he bends down and whispers it at his mattress behind one enormous hand, smiling.
  //   Camera: medium low from the quilt, slow push; the crescent night-light warm on his right (lens 28).
  (S, cam) => { const E = DEEP(S, cam, { ladder: false }); const m = big(S);
    return (t, d) => { E.update(t); E.rainK = 0; mAnim(m, t, 'idle', 0); m.root.rotation.x = sml([[0, 0.06], [d * 0.5, 0.2]], t); m.talk(t, 0.45); m.look(V(0, 0, 10)); m.arm(1, 2.0, -0.5); m.arm(0, 0.3, -1.0); E.pillow.position.set(0, 44, -4); m.blink(0.45);
      C(cam, t / d, [34, 78, 126], [26, 84, 104], [0, 94, -24], [0, 95, -22], 28); }; },
  // 60 — I heard it travel. Up, and up, and up.
  //   Blocking: three quick cuts climbing the world: Tiny whispers it up at his ceiling behind his hand; Brenda (no blanket now, curlers out) whispers it up; Morris, in his little bed, whispers it up.
  //   Camera: each one a low push tilting upward (lens 30 / 30 / 38) — same move three times, so the cuts feel like one climb.
  (S, cam) => { const T = sub(S, cam, (g, c) => DEN(g, c, 'tiny'), { far: 900 }), Bn = sub(S, cam, (g, c) => DEN(g, c, 'brenda'), { far: 900 }), U = sub(S, cam, (g, c) => UB(g, c), { far: 300 }); const m1 = tinyM(T.g), m2 = brenda(Bn.g), m3 = morris(U.g);
    return (t, d) => { const [k, p] = seg(t, d, [0.34, 0.67]); pick([T, Bn, U], k); T.E.update(t); Bn.E.update(t); U.E.update(t); [m1, m2, m3].forEach((m, i) => { mAnim(m, t, 'idle', 0); m.talk(t, 0.5); m.look(V(0, 300, 40)); m.arm(1, 2.0, -0.5); m.arm(0, 0.3); m.body.rotation.x = -0.14; });
      if (k === 0) C(cam, p, [9, 11, 34], [8, 14, 30], [0, 23, -17], [0, 26, -17], 30); else if (k === 1) C(cam, p, [3.2, 6.8, 11], [2.8, 7.6, 9.6], [0, 7.6, -5], [0, 8.6, -5], 30); else C(cam, p, [2.2, 2.3, 5.2], [2.7, 2.6, 4.2], [3.4, 2.3, -2.6], [3.4, 2.7, -2.6], 38); }; },
  // 61 — Then, from under my bed.
  //   Blocking: Ned, sitting in bed now, hears it coming; he leans out over the edge of the mattress and looks down — under the bed two lilac eyes open.
  //   Camera: floor level, the dark under the bed in the foreground, Ned peering down from above (lens 28), slow push.
  (S, cam) => { const E = NR(S, cam); const A = ned(S, 'whoa', [SITX, 0, SITZ], 0); sitOn(A, N49.bedTop);
    return (t, d) => { E.update(t); E.eyes.g.visible = t > d * 0.45; A.pose(ps(idle(t), SIT, hit([[0, { lean: 0, nod: -20, turn: 30 }], [d * 0.5, { lean: 34, nod: 34, turn: 0 }]], t), { rUp: 14, lUp: 14 })); face(A, t, [[0, 'whoa'], [d * 0.5, 'eyebrow']]);
      C(cam, t / d, [0.8, 1.0, 6.0], [-0.2, 1.0, 4.8], [-2.4, 3.0, -2.6], [-2.5, 2.8, -2.6], 26); }; },
  // 62 — "Good night, Ned."
  //   Blocking: Morris has crept out at the foot of the bed in his nightcap: he waves up at Ned and says it, beaming, then yawns; Ned (in bed, left) melts.
  //   Camera: medium close on Morris, low, Ned soft behind (lens 32).
  (S, cam) => { const E = NR(S, cam); const A = ned(S, 'eyebrow', [SITX, 0, SITZ], 42); sitOn(A, N49.bedTop); const m = morris(S, [2.1, 0, -2.4], 14);
    return (t, d) => { E.update(t); mAnim(m, t, 'wave'); m.talk(t, t < d * 0.75 ? 0.9 : 0.2); m.look(V(...hd(A))); if (t > d * 0.75) { m.mouthK(1.0); m.blink(0.8); }
      A.pose(ps(idle(t), SIT, { lean: 12 }, look(lookAt(A, [2.1, 2.6, -2.4]), 0.8), hit([[d * 0.4, { rUp: 0, rFwd: 0 }], [d * 0.6, { rUp: 20, rFwd: 70 }]], t))); face(A, t, [[0, 'eyebrow'], [d * 0.3, 'softsmile']]);
      C(cam, t / d, [5.0, 2.2, 3.6], [4.5, 2.2, 2.6], [1.7, 2.3, -2.6], [1.7, 2.35, -2.6], 32); }; },
  // 63 — Nobody stomps now. Nobody cries.
  //   Blocking: (a) the pendant lamp hanging dead still, the hatch shut. (b) under the bed: Morris asleep sitting up in his tiny bed, purple Zs, his mushroom light glowing.
  //   Camera: (a) close, almost locked (lens 40); (b) slow push (lens 36).
  (S, cam) => { const R = sub(S, cam, (g, c) => NR(g, c), { far: 200 }), U = sub(S, cam, (g, c) => UB(g, c), { far: 300 }); const m = morris(U.g); const Z = zzz49(U.g, 0xd8b8ff);
    return (t, d) => { const [k, p] = seg(t, d, [0.5]); pick([R, U], k); R.E.update(t); U.E.update(t); R.E.swing(0); mAnim(m, t, 'idle', 0); m.blink(1); m.mouthK(0.4 + snore(t * 0.5) * 0.5); m.arm(0, 0.2); m.arm(1, 0.2); Z(t, [3.9, 3.6, -2.2], 1, 0.9);
      if (k === 0) C(cam, p, [4.8, 5.4, 2.8], [4.6, 5.5, 2.4], [2.6, 6.5, -1.4], [2.6, 6.5, -1.4], 40); else C(cam, p, [1.8, 2.8, 6.2], [2.6, 2.7, 4.8], [3.5, 2.5, -2.6], [3.5, 2.5, -2.6], 36); }; },
  // 64 — I sleep like a baby.
  //   Blocking: Ned asleep, starfished across the bed, sleep mask down, Zs drifting up; one slipper falls off the end of the bed.
  //   Camera: top-down, slowly pulling up and away (lens 26).
  (S, cam) => { const E = NR(S, cam); S.userData.creep = -1; const A = ned(S, 'sleeping', [0, 0, 0]); lie(A, ...N49.sleeper); const Z = zzz49(S);
    return (t, d) => { E.update(t); const sn = snore(t * 0.6); A.pose({ rUp: 70, lUp: 60, rLeg: 14, lLeg: -6, rLegOut: 16, lLegOut: 16, bob: sn * 0.05 }); Z(t, [-5.9, 3.4, -2.4], 1, 0.6);
      C(cam, t / d, [-2.3, 7.4, -3.55], [-2.1, 8.2, -3.5], [-2.8, 3.0, -3.6], [-2.7, 3.0, -3.6], 18); }; },
  // 65 — There's just one problem.
  //   Blocking: close top-down on Ned's sleeping face: a blue glow creeps over it from above (the hatch creaking open, off screen) — his eyes snap open. Flat stare.
  //   Camera: high close-up, push (lens 36); the room's colour temperature tips from warm to blue.
  (S, cam) => { const E = NR(S, cam); const A = ned(S, 'sleeping', [0, 0, 0]); lie(A, ...N49.sleeper);
    return (t, d) => { E.update(t); const k = sm(t, d * 0.15, d * 0.6); E.hatch(k * 0.25); E.eyeOn(k); E.lampK(1 - k * 0.6); A.pose({ rUp: 50, lUp: 40, rLeg: 10 }); face(A, t, [[0, 'sleeping'], [d * 0.55, 'blank'], [d * 0.85, 'flat']]);
      C(cam, t / d, [-2.0, 6.9, -3.4], [-2.5, 6.8, -3.5], [-4.6, 3.1, -3.6], [-4.75, 3.1, -3.6], 24); }; },
  // 66 — Now he wants a bedtime story.
  //   Blocking: the hatch hangs open and an EYE fills it — one enormous blue-rimmed eye, looking down, blinking hopefully. Ned sits up in bed, picks a storybook off the quilt and opens it, deadpan.
  //   Camera: low wide from the foot of the room, eye top-left, Ned below it (lens 22).
  (S, cam) => { const E = NR(S, cam, { hatch: 1 }); E.eyeOn(1); E.lampK(0.5); const A = ned(S, 'flat', [SITX, 0, SITZ], 12); sitOn(A, N49.bedTop); const Bk = book49(S);
    return (t, d) => { E.update(t); E.eyeLook(0.5 + Math.sin(t * 1.2) * 0.2, 0.2); E.eyeBlink(Math.exp(-Math.pow((t - d * 0.4) * 7, 2)) + Math.exp(-Math.pow((t - d * 0.48) * 7, 2))); const k = hn([[d * 0.25, 0], [d * 0.55, 1]], t);
      A.pose(ps(idle(t), SIT, { rFwd: 20 + k * 40, lFwd: 20 + k * 40, rUp: -10, lUp: -10, nod: -30 + k * 44 })); face(A, t, [[0, 'flat'], [d * 0.5, 'unimpressed']]); Bk.position.set(SITX + 0.25, 3.0 + k * 1.6, SITZ + 1.3); Bk.rotation.set(-1.05 * k, 0.15, 0);
      C(cam, t / d, [4.4, 1.6, 5.4], [4.0, 1.9, 4.8], [-2.2, 5.4, -3.5], [-2.3, 5.7, -3.5], 22); }; },
  // 67 — He's sixty stories tall.
  //   Blocking: the cavern, wide: the giant hangs head-down over the side of his stadium bed — exactly the way Ned looked under his — peering into the dark underneath, feet in the air, his cloud drifting off, the night-light glowing.
  //   Camera: far low wide from the front-left, drifting in (lens 22) — scale + silliness.
  (S, cam) => { const E = DEEP(S, cam, { ladder: false }); const m = big(S, [-30, 66, -40], 0);
    return (t, d) => { E.update(t); E.rainK = 0; mAnim(m, t, 'idle', 0); m.root.rotation.z = 2.0 + Math.sin(t * 1.6) * 0.03; m.arm(0, 2.4); m.arm(1, 0.4); m.look(V(0, 8, 20)); m.legs.forEach((l, i) => { l.rotation.x = Math.sin(t * 5 + i * 3.1) * 0.7; }); E.cloud.position.set(-70, 150, -40); E.pillow.position.set(30, 62, -50);
      C(cam, t / d, [-70, 26, 270], [-82, 32, 244], [-78, 44, -30], [-80, 46, -30], 22); }; },
  // 68 — He always wants one more.
  //   Blocking: close on Ned in bed, book open, lit blue from above: bags under his eyes, he turns a page, glances up at the eye, sighs — and the corner of his mouth gives in.
  //   Camera: (a) low wide — the eye in the hatch above him (lens 24); (b) 3/4 close-up, slow push to end on his face (lens 36).
  (S, cam) => { const E = NR(S, cam, { hatch: 1 }); E.eyeOn(1); E.lampK(0.5); const A = ned(S, 'exhausted', [SITX, 0, SITZ], 8); sitOn(A, N49.bedTop); const Bk = book49(S); S.userData.faceFill = 1.3;
    return (t, d) => { E.update(t); E.eyeLook(0.5, 0.2); E.eyeBlink(Math.exp(-Math.pow((t - d * 0.3) * 7, 2)));
      A.pose(ps(idle(t), SIT, { rFwd: 60, lFwd: 60, rUp: -10, lUp: -10 }, talk(t, t < d * 0.4 ? 0.5 : 0), hit([[0, { nod: 16 }], [d * 0.4, { nod: -26, turn: -8 }], [d * 0.7, { nod: 4, turn: 0, bob: -0.08 }]], t), hit([[d * 0.15, { rUp: -10 }], [d * 0.28, { rUp: 16 }], [d * 0.36, { rUp: -10 }]], t))); face(A, t, [[0, 'exhausted'], [d * 0.45, 'unimpressed'], [d * 0.78, 'softsmile']]);
      Bk.position.set(SITX + 0.25, 4.0, SITZ + 1.35); Bk.rotation.set(-1.05, 0.15, 0); const [sg, p] = seg(t, d, [0.34]); if (sg === 0) C(cam, p, [3.4, 2.4, 4.4], [3.1, 2.6, 4.0], [-2.3, 5.5, -3.5], [-2.3, 5.6, -3.5], 24); else faceCam(cam, p, hd(A), 8, { dist: 7.0, lens: 36, side: 0.9, up: 0.1, push: 1.2, look: -0.35 }); }; },
];
