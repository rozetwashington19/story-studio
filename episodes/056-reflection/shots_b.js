// Episode 056 (My Reflection Quit My Job) — lines 24–44: the mirrors go dark, the last window, flowers for Joy, sunset at the mirror, the flower shop, the note, the shadow.
import * as THREE from 'three';
import { idle, walk, run, D, camPath as C, seg, hit, talk, lookAt, anticipate, SIT, sitOn, pinky, burst44, glow44, wallShadow, cafeTable56, bouquet56, pot56, flowers56, toothbrush56, pane56 } from '../../engine/kit.js';
import { stan, nats, joy, mk, STAN, STAN_WORK, STAN_SHOP, SHADOW, ps, ramp, sm, lerp, lerp3, clamp01, place, cu, hw, hn, sml, shake, look, face, hold, inHand, mir, refl, bath, street, back, ripple, allow } from './common.js';
import { MZ, otsCam, mirCam, outCam } from './shots_a.js';

const glook = (A, pt, k = 0.5) => look(lookAt(A, pt), k);
const vis = (A, v) => { A.root.visible = v; };
const brush = (t, k = 1) => ({ rFwd: 118, rUp: -18 + Math.sin(t * 16) * 9 * k, nod: 4 });
// the flower-shop three-shot: Nats (left, profile), Stan in the window between them, Joy (right)
const wideJ = (cam, p, { lens = 20, z = 0 } = {}) => C(cam, p, [-1, 4.2, 12.6 + z], [-1.2, 4.3, 11.6 + z], [-1.9, 4.2, -4], [-1.9, 4.25, -4], lens);
const NP = [-4.4, 0, -2.6], JP = [0.6, 0, -2.6], AP = [-4.4, 0, -9.4], AG = [-2.2, 0, -7.4];
const OFFER = { rFwd: 80, rUp: -6, lean: 4 };
const shiver = (t, k = 1) => ({ rLeg: Math.sin(t * 34) * 6 * k, lLeg: -Math.sin(t * 34) * 6 * k, bob: Math.sin(t * 34) * 0.03 * k });

export const SHOTS_B = [
  // 24 — Behind me, the windows started going dark.
  //   Blocking: the Backside. (a) Stan, small, at the (now dark) office pane; far off to the left the glowing panes are going out, a wave of darkness rolling toward him. He turns. (b) low on his face as the dark arrives: the warm light on him fades.
  //   Camera: (a) huge wide, drifting back (lens 20) — SCALE; (b) low 3/4, push (lens 28).
  (S, cam) => { const E = back(S, cam); const A = stan(S, 'terror', [0, 0, 0.4], 180); const pn = pane56(S, { w: 7.2, h: 6, view: 'plain' }); pn.position.set(0, 1.2, -3.4); pn.userData.lit(0.05);
    return (t, d) => { E.dim(lerp(0.02, 0.6, t / d)); E.update(t); const [k, p] = seg(t, d, [0.5]); E.key(2, 5.5, 6.5, 1.3 - 0.8 * t / d); A.root.rotation.y = lerp(180, 24, sm(t, 0.1, 0.7)) * D; A.pose(ps(idle(t), { rUp: 26, lUp: 26, lean: -4, turn: Math.sin(t * 3) * 20 })); face(A, t, [[0, 'worried'], [0.5, 'terror']]);
      if (k === 0) C(cam, p, [9, 7, 31], [11.5, 8.2, 35], [-2, 6.5, -20], [-2, 7, -20], 20); else C(cam, p, [3.1, 2.0, 5.8], [2.7, 2.2, 4.9], [0, 4.5, 0.4], [0, 4.6, 0.4], 28); }; },
  // 25 — I ran for the last light. The flower shop window.
  //   Blocking: (a) Stan sprints down the walkway straight at us, the darkness swallowing the panes behind him. (b) from behind: at the end of the walkway one last pane still glows warm — flowers, an awning, JOY'S FLOWERS backwards — and he throws himself at it.
  //   Camera: (a) tracking backwards in front of him (lens 30); (b) behind him, running in (lens 26).
  (S, cam) => { const E = back(S, cam); const A = stan(S, 'terror', [0, 0, 0.6], 90); const pn = pane56(S, { w: 6.5, h: 6.2, view: 'flowers' }); pn.position.set(40, 0.6, 0.6); pn.rotation.y = -90 * D;
    return (t, d) => { const [k, p] = seg(t, d, [0.5]); E.dim(k === 0 ? lerp(0.6, 0.86, p) : 1); E.update(t); const x = k === 0 ? lerp(0, 13, p) : lerp(21, 36.2, p); place(A, x, 0, 0.6, 90); A.pose(ps(run(t, 1.8, 46), k === 1 ? { rFwd: sm(t, d * 0.85, d) * 80, lFwd: sm(t, d * 0.85, d) * 80, lean: sm(t, d * 0.85, d) * 14 } : {})); face(A, t, [[0, 'terror'], [d * 0.55, 'frazzled']]); E.key(x + (k ? -2 : 5), 5, 5, k ? 0.3 : 0.8);
      if (k === 0) C(cam, 0, [x + 10, 4.3, 2.6], [x + 10, 4.3, 2.6], [x, 4.4, 0.6], [x, 4.4, 0.6], 30); else C(cam, 0, [x - 8.5, 5.3, 2.9], [x - 8.5, 5.3, 2.9], [40, 4.4, 0.6], [40, 4.4, 0.6], 26); }; },
  // 26 — Out there, Nats was holding flowers. For Joy.
  //   Blocking: Bloom Street, golden hour. (a) from INSIDE the window, over Stan's shoulder: out on the pavement Nats is holding a bouquet out to Joy. (b) from the street: Nats (left) with the flowers, Joy (right) caught completely off guard — and between them, in the shop window, Stan with both hands flat on the glass.
  //   Camera: (a) over Stan's back through the glass (lens 26); (b) the three-shot, slow push (lens 22).
  (S, cam) => { const E = street(S, cam, {}); const N = nats(S, 'cheerful', NP, 90), J = joy(S, 'ooh', JP, -90), A = stan(S, 'exhausted', [-2.3, 0, -8.2], 0); const bq = bouquet56(); S.add(bq);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.48]); N.pose(ps(idle(t), hit([[0, { rFwd: 30 }], [0.4, OFFER]], t), { bob: Math.sin(t * 30) * 0.012 })); hold(bq, N, 'R', -0.2); face(N, t, [[0, 'cheerful'], [d * 0.6, 'softsmile']]);
      J.pose(ps(idle(t), hit([[0.3, { rUp: 10, lUp: 10 }], [0.6, { rUp: 34, lUp: 34, rFwd: 40, lFwd: 40, lean: -6 }]], t), glook(J, t < 1 ? hw(N) : [-4, 3.6, -2.6], 0.7))); face(J, t, [[0, 'flat'], [0.45, 'ooh'], [d * 0.7, 'blush']]);
      if (k === 0) place(A, -2.3, 0, -8.2, 0); else place(A, AG[0], 0, AG[2], 0); A.pose(ps(idle(t), { rFwd: 84, lFwd: 84, rUp: 14, lUp: 14, lean: 8, bob: Math.sin(t * 8) * 0.06 })); face(A, t, [[0, 'exhausted'], [d * 0.55, 'gasp']]);
      if (k === 0) C(cam, p, [-2.6, 5.7, -12.9], [-2.6, 5.6, -12.3], [-1.95, 4.0, -2.6], [-1.95, 4.0, -2.6], 18); else wideJ(cam, p); }; },
  // 27 — I could ruin this too. Or copy him.
  //   Blocking: (a) Stan behind the glass, fist up, ready to hammer on it. (b) Joy, close: looking at the flowers, at "Stan", hoping. (c) Stan's fist comes down — slowly, to his side. He sets his jaw.
  //   Camera: (a) and (c) close through the window, pushing (lens 38); (b) 3/4 close-up (lens 38).
  (S, cam) => { const E = street(S, cam, {}); const N = nats(S, 'softsmile', NP, 90), J = joy(S, 'blush', JP, -90), A = stan(S, 'furious', AG, 0); const bq = bouquet56(); S.add(bq);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.35, 0.65]); const t2 = d * 0.65; N.pose(ps(idle(t), OFFER)); hold(bq, N, 'R', -0.2); J.pose(ps(idle(t), { rUp: 30, lUp: 30, rFwd: 40, lFwd: 40 }, glook(J, hw(N), 0.7))); face(J, t, [[0, 'blush'], [d * 0.5, 'happy']]);
      A.pose(ps(idle(t), hit([[0, { rFwd: 100, rUp: 10, lFwd: 84 }], [0.3, { rFwd: 158, rUp: 16, lFwd: 84, lean: 6 }], [t2, { rFwd: 158, rUp: 16, lFwd: 84, lean: 6 }], [t2 + 0.6, { rFwd: 10, lFwd: 10 }]], t), { turn: -sm(t, 0.5, 0.9) * 30 * (1 - sm(t, t2, t2 + 0.3)), nod: t > t2 + 0.6 ? Math.max(0, Math.sin((t - t2 - 0.6) * 10)) * 10 : 0 })); face(A, t, [[0, 'furious'], [d * 0.3, 'worried'], [t2 + 0.3, 'determined']]);
      if (k === 1) cu(cam, p, J, { ry: -48, lens: 38 }); else C(cam, k ? 0.5 + p * 0.5 : p * 0.5, [-0.6, 4.8, -0.9], [-0.9, 4.8, -2.0], [-2.2, 4.7, -7.4], [-2.2, 4.72, -7.4], 38); }; },
  // 28 — So I copied him. Shaking knees and all.
  //   Blocking: (a) Stan steps back to his mark in the window and snaps into Nats's exact pose, the other way round: arm out, a mirror bouquet in his hand. (b) closer: Nats's knees are knocking — he is every bit as scared — and so, exactly in time, are Stan's.
  //   Camera: (a) the three-shot (lens 22); (b) medium on the two of them, low (lens 30).
  (S, cam) => { const E = street(S, cam, {}); const N = nats(S, 'softsmile', NP, 90), J = joy(S, 'happy', JP, -90), A = stan(S, 'determined', AG, 0); const bq = bouquet56(), b2 = bouquet56(); S.add(bq, b2);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.5]); const u = sm(t, 0.05, 0.5), sh = sm(t, d * 0.35, d * 0.5); N.pose(ps(idle(t), OFFER, shiver(t, sh))); hold(bq, N, 'R', -0.2); face(N, t, [[0, 'softsmile'], [d * 0.5, 'nervous']]);
      place(A, lerp(AG[0], AP[0], u), 0, lerp(AG[2], AP[2], u), lerp(0, 90, u)); A.pose(ps(idle(t), u < 0.98 ? walk(t, 1, 20) : {}, hit([[0.4, {}], [0.62, mir(OFFER)]], t), shiver(t - 0.02, sh), { turn: -30 * u })); hold(b2, A, 'L', -0.2); b2.visible = t > 0.56; face(A, t, [[0, 'determined'], [d * 0.5, 'nervous']]);
      J.pose(ps(idle(t), { rUp: 30, lUp: 30, rFwd: 40, lFwd: 40 })); if (k === 0) wideJ(cam, p); else C(cam, p, [1.0, 3.4, 7.6], [0.7, 3.4, 6.7], [-4.3, 3.6, -6], [-4.3, 3.6, -6], 28); }; },
  // 29 — "Dinner?" we said. Both of us.
  //   Blocking: Nats and Stan say it at exactly the same moment, mouths moving together, each as stiff with fright as the other. Joy blinks.
  //   Camera: the three-shot, tighter, pushing (lens 26).
  (S, cam) => { const E = street(S, cam, {}); const N = nats(S, 'nervous', NP, 90), J = joy(S, 'happy', JP, -90), A = stan(S, 'nervous', AP, 90); const bq = bouquet56(), b2 = bouquet56(); S.add(bq, b2);
    return (t, d) => { E.update(t); const tk = talk(t, t < 1.0 ? 1 : 0); N.pose(ps(idle(t), OFFER, shiver(t, 0.6), tk)); A.pose(ps(idle(t), mir(OFFER), shiver(t - 0.02, 0.6), tk, { turn: -30 })); hold(bq, N, 'R', -0.2); hold(b2, A, 'L', -0.2); face(N, t, [[0, 'nervous'], [1.1, 'fakesmile']]); face(A, t, [[0, 'nervous'], [1.1, 'fakesmile']]);
      J.pose(ps(idle(t), { rUp: 30, lUp: 30, rFwd: 40, lFwd: 40, lean: -sm(t, 0.9, 1.2) * 5 })); face(J, t, [[0, 'happy'], [1.0, 'stunned']]); wideJ(cam, t / d, { lens: 22 }); }; },
  // 30 — "Finally," said Joy. "I've been waving for six years."
  //   Blocking: (a) Joy bursts out laughing: "Finally." (b) Nats and Stan, both stunned; they turn and look at each other through the glass — and both break into the same enormous grin. (c) Joy takes the flowers and gives a little wave, the one from the memory.  ← PAYOFF of line 18.
  //   Camera: (a) 3/4 close on Joy (lens 38); (b) Nats + Stan across the glass (lens 32); (c) the three-shot (lens 24).
  (S, cam) => { const E = street(S, cam, {}); const N = nats(S, 'fakesmile', NP, 90), J = joy(S, 'stunned', JP, -90), A = stan(S, 'fakesmile', AP, 90); const bq = bouquet56(), b2 = bouquet56(); S.add(bq, b2);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.3, 0.62]); const t1 = d * 0.3, t2 = d * 0.62; const tn = sm(t, t1 + 0.35, t1 + 0.7) * (1 - sm(t, t2, t2 + 0.3));
      N.pose(ps(idle(t), t < t2 + 0.25 ? OFFER : hit([[t2 + 0.25, OFFER], [t2 + 0.6, { rUp: 20, lUp: 20 }]], t), { turn: tn * 62 })); A.pose(ps(idle(t), t < t2 + 0.25 ? mir(OFFER) : hit([[t2 + 0.25, mir(OFFER)], [t2 + 0.6, { rUp: 20, lUp: 20 }]], t), { turn: -30 - tn * 40 })); face(N, t, [[0, 'fakesmile'], [t1, 'stunned'], [t1 + 0.75, 'beam']]); face(A, t, [[0, 'fakesmile'], [t1, 'stunned'], [t1 + 0.8, 'beam'], [t2 + 0.5, 'tearful']]);
      const tk = talk(t, t < 0.9 || (t > t2 && t < d - 0.5) ? 1 : 0); const got = t > t2 + 0.25; J.pose(ps(idle(t), tk, got ? { lFwd: 60, lUp: -10, rUp: 130 + Math.sin(t * 12) * 14, bob: Math.abs(Math.sin(t * 6)) * 0.05 } : { rUp: 30, lUp: 30, rFwd: 40, lFwd: 40, bob: t < 0.9 ? Math.abs(Math.sin(t * 9)) * 0.1 : 0 })); face(J, t, [[0, 'haha'], [0.9, 'happy'], [t2, 'cheerful']]);
      if (got) hold(bq, J, 'L', -0.2); else hold(bq, N, 'R', -0.2); hold(b2, A, 'L', -0.2); b2.visible = !got;
      if (k === 0) cu(cam, p, J, { ry: -48, lens: 38 }); else if (k === 1) C(cam, p, [0.3, 4.5, 4.5], [0.0, 4.5, 3.8], [-4.7, 4.5, -5.8], [-4.7, 4.5, -5.8], 32); else wideJ(cam, p, { lens: 24 }); }; },
  // 31 — Every window lit back up.
  //   Blocking: the Backside: the wave runs the other way — thousands of panes blink back on, warm, row after row; Stan, tiny on the walkway, throws both arms up.
  //   Camera: huge wide, craning up (lens 20) — SCALE.
  (S, cam) => { const E = back(S, cam); const A = stan(S, 'beam', [0, 0, 0.4], 0); const b = burst44(S, 80, 0xffe2a0);
    return (t, d) => { E.dim(1 - sm(t, 0.05, d * 0.75)); E.update(t); E.key(1, 6, 7, sm(t, 0.2, 0.8) * 1.4); A.pose(ps(idle(t), hit([[0.2, { rUp: 20, lUp: 20 }], [0.6, { rUp: 150, lUp: 150, lean: -6 }]], t), { bob: Math.abs(Math.sin(t * 7)) * 0.2 })); b(t, [0, 7, -2], 0.45, { speed: 16, size: 1.1, life: 1.2, up: 2, grav: 2 });
      C(cam, t / d, [0, 4.6, 33], [0, 9.5, 41], [0, 8, -20], [0, 10.5, -20], 20); }; },
  // 32 — At sunset, Nats climbed back into the mirror.
  //   Blocking: the bathroom, orange sunset through the window. (a) Nats steps up onto the sink and ducks back in through the frame; a beat later Stan clambers out the same way, the two of them eyeing each other in passing. (b) back where they belong: Stan in the room, Nats in the glass, dusting his hands, worn out.
  //   Camera: (a) frontal on the mirror (lens 26); (b) over Stan's shoulder (lens 30).
  (S, cam) => { const E = bath(S, cam, { time: 'sunset' }); const N = nats(S, 'exhausted', [-1.3, 0, -3.6], 180), A = stan(S, 'nervous', [1.3, 0, -8.4], 0); const rp = ripple(S);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.55]); const h = d * 0.55;
      if (k === 0) { const u = t / h; const nq = [[0, [0, 0, -3.6]], [0.25, [0, 2.9, -5.0]], [0.45, [0, 2.9, -6.6]], [0.64, [-2.9, 0, -9.0]], [1, [-2.9, 0, -9.0]]], sq = [[0, [3.0, 0, -8.8]], [0.6, [2.8, 0, -8.6]], [0.8, [0, 2.9, -6.6]], [0.92, [0, 2.9, -5.0]], [1, [0, 0, -3.6]]]; const at = (K, i) => sml(K.map(([a, q]) => [a, q[i]]), u);
        place(N, at(nq, 0), at(nq, 1), at(nq, 2), 180); place(A, at(sq, 0), at(sq, 1), at(sq, 2), 0); const w = walk(t, 1.2, 24); N.pose(ps(w, { nod: 14, lean: 10, turn: u > 0.5 ? -50 : 0 })); A.pose(ps(u > 0.6 ? w : idle(t), { nod: u > 0.7 ? 14 : 0, lean: u > 0.7 ? 10 : 0, turn: u < 0.6 ? -40 : 0 })); face(N, t, [[0, 'exhausted'], [h * 0.5, 'eyebrow']]); face(A, t, [[0, 'nervous'], [h * 0.4, 'suspicious']]); rp(t, [0, 5.4, -6], h * 0.38, 1.4);
        C(cam, p, [0.5, 5.3, 6.1], [0.3, 5.3, 5.0], [0, 5.3, -6], [0, 5.3, -6], 26); }
      else { place(A, 0, 0, -3.4, 180); place(N, 0, 0, -8.6, 0); A.pose(ps(idle(t), { rUp: 14, lUp: 14 })); N.pose(ps(idle(t), { rFwd: 50 + Math.sin(t * 12) * 16, lFwd: 50 - Math.sin(t * 12) * 16, rUp: -20, lUp: -20, lean: 6 })); face(N, t, [[0, 'exhausted']]); otsCam(cam, p); } }; },
  // 33 — "You're not keeping my life?"
  //   Blocking: Stan, close, seen from inside the mirror: hands out, baffled.
  //   Camera: 3/4 through the glass, push (lens 36).
  (S, cam) => { const E = bath(S, cam, { time: 'sunset' }); const A = stan(S, 'confused'), N = nats(S, 'exhausted');
    return (t, d) => { E.update(t); A.pose(ps(idle(t), talk(t), hit([[0, { rUp: 14, lUp: 14 }], [0.3, { rUp: 40, lUp: 40, rFwd: 44, lFwd: 44 }]], t))); N.pose(idle(t)); face(A, t, [[0, 'confused'], [d * 0.7, 'eyebrow']]); outCam(cam, t / d, { lens: 36 }); }; },
  // 34 — "No thanks. It's exhausting. People talk to you."
  //   Blocking: (a) Nats in the mirror, close: droops, wipes his forehead. (b) over Stan's shoulder: Nats hugs himself and shudders at the memory.
  //   Camera: (a) close past the frame (lens 40); (b) over the shoulder (lens 28).
  (S, cam) => { const E = bath(S, cam, { time: 'sunset' }); const A = stan(S, 'confused'), N = nats(S, 'exhausted');
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.5]); const h = d * 0.5; A.pose(ps(idle(t), { rUp: 14, lUp: 14, tilt: sm(t, h, h + 0.4) * 10 }));
      N.pose(ps(idle(t), talk(t), t < h ? hit([[0, { lean: 4 }], [0.5, { lean: 12, nod: 8, rFwd: 128, rUp: -24 }], [1.1, { lean: 10, nod: 6, rFwd: 30 }]], t) : { rFwd: 54, lFwd: 54, rUp: -44, lUp: -44, lean: 6, bob: Math.sin(t * 30) * 0.03, tilt: Math.sin(t * 26) * 3 })); face(N, t, [[0, 'exhausted'], [h, 'appalled'], [d * 0.9, 'disgusted']]);
      if (k === 0) mirCam(cam, p); else otsCam(cam, p, { lens: 28 }); }; },
  // 35 — "Then why did you quit my job?"
  //   Blocking: Stan throws both arms up at the mirror, furious.
  //   Camera: 3/4 through the glass (lens 34).
  (S, cam) => { const E = bath(S, cam, { time: 'sunset' }); const A = stan(S, 'furious'), N = nats(S, 'flat');
    return (t, d) => { E.update(t); A.pose(ps(idle(t), talk(t), anticipate(t, 0.25), hit([[0, { rUp: 14, lUp: 14 }], [0.3, { rUp: 78, lUp: 78, rFwd: 34, lFwd: 34, lean: 8 }], [d * 0.8, { rUp: 60, lUp: 60, rFwd: 30, lFwd: 30 }]], t))); N.pose(idle(t)); face(A, t, [[0, 'furious'], [d * 0.8, 'frown']]); outCam(cam, t / d, { lens: 34 }); }; },
  // 36 — "I've watched your face for forty-three years."
  //   Blocking: (a) Nats, close, quiet now — a small smile. (b) HIS view, from inside the mirror: Stan in his grey blazer on an ordinary morning, straightening a brown tie, the face of a man going somewhere he does not want to go. He sighs.
  //   Camera: (a) close past the frame (lens 40); (b) from inside the glass, slow push (lens 40).
  (S, cam) => { const E = bath(S, cam, { time: 'sunset' }); const A = stan(S, 'frown'), N = nats(S, 'softsmile'); const W = stan(S, 'frown', [0, 0, -3.4], 180, STAN_WORK, 'stanw'); let cur = -1;
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.45]); if (k !== cur) { cur = k; vis(A, k === 0); vis(N, k === 0); vis(W, k === 1); } const h = d * 0.45; A.pose(idle(t)); N.pose(ps(idle(t), talk(t), { tilt: 4 })); face(N, t, [[0, 'softsmile']]);
      W.pose(ps(idle(t), hit([[h, { rFwd: 104, rUp: -34, lFwd: 96, lUp: -30 }], [h + 0.9, { rFwd: 104, rUp: -34, lFwd: 96, lUp: -30, nod: 6 }], [h + 1.3, { rFwd: 10, lFwd: 10, nod: 14, lean: 6 }]], t))); face(W, t, [[0, 'frown'], [h + 0.95, 'sad']]);
      if (k === 0) mirCam(cam, p); else C(cam, p, [0.25, 4.95, -8.8], [0.15, 4.9, -7.9], [0, 4.62, -3.4], [0, 4.62, -3.4], 30); }; },
  // 37 — "You hated that job. You never said it. So I did."
  //   Blocking: (a) Nats, stern, points straight out of the mirror at him. (b) Stan: the anger falls off his face; his eyes fill. (c) Nats shrugs — somebody had to.
  //   Camera: (a) close on Nats (lens 40); (b) through the glass on Stan (lens 36); (c) Nats again, a little wider (lens 36).
  (S, cam) => { const E = bath(S, cam, { time: 'sunset' }); const A = stan(S, 'frown'), N = nats(S, 'stern');
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.36, 0.7]); const t2 = d * 0.7; N.pose(ps(idle(t), talk(t), t < t2 ? hit([[0, { rFwd: 20 }], [0.3, { rFwd: 94, rUp: -4, lean: 6 }]], t) : hit([[t2, { rFwd: 60 }], [t2 + 0.3, { rUp: 44, lUp: 44, rFwd: 34, lFwd: 34, tilt: 8 }]], t))); face(N, t, [[0, 'stern'], [t2, 'softsmile']]);
      A.pose(ps(idle(t, 0.6), { rUp: 12, lUp: 12, nod: sm(t, d * 0.5, d * 0.66) * 8 })); face(A, t, [[0, 'frown'], [d * 0.42, 'stunned'], [d * 0.58, 'tearful']]);
      if (k === 1) outCam(cam, p, { lens: 36 }); else mirCam(cam, p, { lens: k ? 36 : 40 }); }; },
  // 38 — He got one day off. He spent it on me.
  //   Blocking: Stan lays his palm on the mirror; in the glass Nats meets it with his own, exactly — a reflection again. Sunset on one side, blue on the other. (b) Stan's face through the glass, wet-eyed, smiling.
  //   Camera: (a) from the side of the room, slow push (lens 28); (b) 3/4 through the glass (lens 38).
  (S, cam) => { const E = bath(S, cam, { time: 'sunset' }); const A = stan(S, 'tearful', [0, 0, -3.8], 180), N = nats(S, 'softsmile', [0, 0, -8.2], 0); allow(S, ['stan', 'nats']);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.55]); const P = ps(idle(t, 0.5), hit([[0.1, { rFwd: 10 }], [0.7, { rFwd: 92, rUp: -4, lean: 14 }]], t)); A.pose(P); N.pose(mir(P)); face(A, t, [[0, 'tearful'], [d * 0.7, 'softsmile']]); face(N, t, [[0, 'softsmile']]);
      if (k === 0) C(cam, p, [5.0, 5.3, 1.1], [4.5, 5.3, 0.2], [0, 4.9, -6], [0, 4.9, -6], 28); else C(cam, p, [2.0, 5.3, -9.8], [1.8, 5.25, -9.2], [0, 4.75, -3.8], [0, 4.78, -3.8], 30); }; },
  // 39 — I work at the flower shop now.
  //   Blocking: Bloom Street, golden hour. Stan — yellow shirt, green apron — comes out of the shop door carrying a big pot of flowers, far too carefully; Joy, at the buckets, looks round. On the last step his slipper catches: the pot leaves his hands.
  //   Camera: wide along the shop front, low, drifting (lens 26).
  (S, cam) => { const E = street(S, cam, {}); const A = stan(S, 'cheerful', [4.7, 0, -4.4], 0, STAN_SHOP), J = joy(S, 'happy', [-3.2, 0, -2.4], 70); const pt = pot56(); S.add(pt);
    return (t, d) => { E.update(t); const u = sm(t, 0, d * 0.75), tr = d * 0.72; place(A, lerp(4.7, 2.4, u), 0, lerp(-4.4, -1.8, u), lerp(0, -20, u)); A.pose(ps(u < 0.98 ? walk(t, 0.9, 22) : idle(t), { rFwd: 62, lFwd: 62, rUp: -8, lUp: -8, lean: sm(t, tr, tr + 0.2) * 26 })); face(A, t, [[0, 'cheerful'], [tr, 'gasp']]);
      const a = pinky(A, 'R'), b = pinky(A, 'L'); const f = t - tr; if (f < 0) { pt.position.set((a.x + b.x) / 2, (a.y + b.y) / 2 - 0.3, (a.z + b.z) / 2 + 0.5); pt.rotation.set(0, 0, 0); } else { pt.position.y += 0.16 - f * 0.1; pt.rotation.x -= 0.14; }
      J.pose(ps(idle(t), { rFwd: 40 }, glook(J, hw(A), 0.8))); face(J, t, [[0, 'happy'], [tr + 0.05, 'gasp']]); C(cam, t / d, [-0.6, 3.6, 12.6], [-0.4, 3.8, 11.4], [0.6, 4.1, -3], [0.7, 4.1, -3], 22); }; },
  // 40 — Joy says I'm terrible. I have never been happier.
  //   Blocking: (a) the pot has landed upside down on Stan's head like a hat, flowers all over the pavement; Joy is helpless with laughter, pointing. (b) Joy, close, wiping her eyes. (c) Stan tips the pot back with both hands: the biggest grin of his life.
  //   Camera: (a) wide two-shot (lens 26); (b) close on Joy (lens 38); (c) close on Stan, push (lens 36).
  (S, cam) => { const E = street(S, cam, {}); const A = stan(S, 'stunned', [2.2, 0, -2.0], -8, STAN_SHOP), J = joy(S, 'haha', [-3.2, 0, -2.4], 70); const pt = pot56(); pt.userData.flowers.visible = false; pt.rotation.x = Math.PI; S.add(pt); [[0.4, -0.6], [3.6, -0.9], [1.4, 0.4], [3.2, 0.6], [0.2, 0.9]].forEach(([x, z], i) => { const f = flowers56(5, 0.4, i + 3); f.position.set(x, 0.2, z); S.add(f); });
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.45, 0.72]); const t2 = d * 0.72, up = sm(t, t2 + 0.15, t2 + 0.5); A.pose(ps(idle(t), t < t2 ? { rUp: 34, lUp: 34 } : hit([[t2, { rUp: 34, lUp: 34 }], [t2 + 0.4, { rUp: 138, lUp: 138, rFwd: 20, lFwd: 20 }]], t))); face(A, t, [[0, 'stunned'], [d * 0.3, 'dizzy'], [t2 + 0.3, 'beam']]); pt.position.set(2.2, 6.45 + up * 0.45, -2.0); pt.rotation.z = Math.sin(t * 3) * 0.04 + up * 0.25;
      J.pose(ps(idle(t), { rFwd: 86, rUp: 4, lFwd: 40, lUp: -30, lean: 8 + Math.sin(t * 5) * 5, bob: Math.abs(Math.sin(t * 9)) * 0.12 }, talk(t, t < 1.2 ? 0.6 : 0))); face(J, t, [[0, 'haha'], [d * 0.6, 'beam']]);
      if (k === 0) C(cam, p, [-0.7, 4.0, 12.2], [-0.5, 4.1, 11.0], [-0.5, 4.4, -2.3], [-0.5, 4.4, -2.3], 24); else if (k === 1) cu(cam, p, J, { ry: 34, lens: 38 }); else cu(cam, p, A, { ry: 4, lens: 36, dist: 7.4, up: 0.5, look: 0.1 }); }; },
  // 41 — One problem. This morning, my mirror was empty.
  //   Blocking: the bathroom, morning. (a) Stan brushes his teeth at the mirror — and there is nobody in it. Just the blue behind the glass, and a yellow note. He stops. (b) from inside: he leans right up to the glass, bug-eyed, and taps on it.
  //   Camera: (a) over his shoulder into the empty mirror (lens 30); (b) 3/4 through the glass (lens 36).
  (S, cam) => { const E = bath(S, cam, { note: true }); const A = stan(S, 'chill'); const b1 = toothbrush56(); S.add(b1);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.5]); const h = d * 0.5; A.pose(ps(idle(t), t < 0.7 ? brush(t) : hit([[0.7, brush(0.7)], [0.85, { rFwd: 100, rUp: -18 }], [h, { rFwd: 100, rUp: -18, lean: 4 }], [h + 0.3, { rFwd: 60, lFwd: 0, lean: 14 }], [h + 0.5, { rFwd: 60, lFwd: 96, lean: 14 }]], t), t > h + 0.5 ? { lFwd: Math.abs(Math.sin((t - h) * 13)) * 14 } : {})); inHand(b1, A, 'R', 0.2); face(A, t, [[0, 'chill'], [0.75, 'eyebrow'], [h, 'bugeyes'], [d * 0.85, 'confused']]);
      if (k === 0) otsCam(cam, p, { ty: 5.4 }); else outCam(cam, p, { lens: 36 }); }; },
  // 42 — Just a note. "Gone to lunch. With Joy's reflection."
  //   Blocking: (a) the sticky note on the glass: GONE TO LUNCH — with Joy's reflection — N. (b) deep inside the mirror: a little café table on a glass walkway, a candle, Nats and Joy's reflection clinking glasses; they notice us and wave. (c) Stan, at the glass: unimpressed … then he can't help smiling.
  //   Camera: (a) close on the note (lens 30); (b) through the mirror into the Backside, push (lens 28); (c) 3/4 through the glass (lens 36).
  (S, cam) => { const E = bath(S, cam, { note: true }); const A = stan(S, 'confused', [-1.6, 0, -3.4], 180); const tb = cafeTable56(); tb.position.set(0, 0, -13.5); S.add(tb); const N = nats(S, 'cheerful', [-2.9, 0, -13.5], 90), J = joy(S, 'happy', [2.9, 0, -13.5], -90, 'joyr'); sitOn(N, 1.7); sitOn(J, 1.7); const cd = glow44(0xffc060, 1.6, 0.9); cd.position.set(0, 3.3, -13.5); S.add(cd); const cl = new THREE.PointLight(0xffc070, 26, 16, 1.5); cl.position.set(0, 3.8, -12.6); S.add(cl); const st = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.6, 8), new THREE.MeshStandardMaterial({ color: 0xf6f0de })); st.position.set(0, 2.9, -13.5); S.add(st);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.33, 0.7]); const t1 = d * 0.33, t2 = d * 0.7, wv = sm(t, t1 + 0.7, t1 + 1.0); cd.scale.setScalar(1.6 + Math.sin(t * 13) * 0.15);
      N.pose(ps(SIT, idle(t), hit([[t1, { rFwd: 40 }], [t1 + 0.4, { rFwd: 84, rUp: 6 }], [t1 + 0.7, { rFwd: 50 }]], t), { turn: -wv * 62, lUp: wv * 140 + (wv > 0.9 ? Math.sin(t * 12) * 14 : 0) })); face(N, t, [[0, 'cheerful'], [t1 + 0.8, 'smug']]);
      J.pose(ps(SIT, idle(t), hit([[t1, { lFwd: 40 }], [t1 + 0.4, { lFwd: 84, lUp: 6 }], [t1 + 0.7, { lFwd: 50 }]], t), { turn: wv * 62, rUp: wv * 140 + (wv > 0.9 ? Math.sin(t * 12 + 1) * 14 : 0) })); face(J, t, [[0, 'happy'], [t1 + 0.9, 'cheerful']]);
      A.pose(ps(idle(t), { rFwd: 30, lFwd: 30, lean: 8, tilt: sm(t, t2 + 0.4, t2 + 0.8) * 6 })); face(A, t, [[0, 'confused'], [t1 + 0.5, 'stunned'], [t2, 'unimpressed'], [t2 + 0.55, 'eyeroll'], [d - 0.45, 'softsmile']]);
      if (k === 0) C(cam, p, [1.55, 6.4, -0.8], [1.45, 6.35, -1.7], [1.3, 6.3, -5.86], [1.3, 6.3, -5.86], 30); else if (k === 1) C(cam, p, [-0.5, 5.6, 1.4], [-0.6, 5.4, 0.2], [0, 3.9, -13.5], [0, 3.9, -13.5], 24); else outCam(cam, p, { sx: -1.6, lens: 36 }); }; },
  // 43 — Then my shadow tapped my shoulder.
  //   Blocking: (a) Stan turns away from the mirror, yawning. On the tiled wall behind him his shadow does NOT yawn with him: it grins, lifts an arm and waves. (b) close: an all-black hand taps him twice on the shoulder. He freezes.
  //   Camera: (a) wide across the bathroom, the shadow big on the wall (lens 26) — the SHADOW shot; (b) close on his shoulder and face (lens 32).
  (S, cam) => { const E = bath(S, cam, { note: true }); const A = stan(S, 'confused', [1.2, 0, 0.2], 10); const sh = mk(S, SHADOW, 'wallsh', 'cheese', [-5.3, 0, -5.9], 0); sh.root.scale.set(1.3, 1.3, 0.03); if (sh.blob) sh.blob.visible = false; const H = mk(S, SHADOW, 'shadow', 'cheese', [-1.05, 0, -0.6], 72); allow(S, ['stan', 'shadow']); let cur = -1;
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.5]); const h = d * 0.5; if (k !== cur) { cur = k; vis(sh, k === 0); vis(H, k === 1); } const tp = h + 0.3; const tap = t > tp && t < tp + 0.5 ? Math.abs(Math.sin((t - tp) * 12.6)) : 0;
      A.pose(ps(idle(t), k === 0 ? { lFwd: 128, lUp: -20 + Math.sin(t * 10) * 5, nod: 6, tilt: -6 } : hit([[h, { rUp: 10, lUp: 10 }], [tp + 0.12, { rUp: 26, lUp: 26, bob: 0.1, lean: -4 }]], t))); face(A, t, [[0, 'confused'], [tp + 0.05, 'terror']]);
      sh.pose(ps(idle(t), hit([[0.2, { rFwd: 0 }], [0.55, { rUp: 150 }]], t), { rUp: t > 0.55 ? Math.sin(t * 11) * 16 : 0, tilt: 8 })); H.pose(ps(idle(t), { rFwd: 80 - tap * 12, rUp: -4, lean: 8 }));
      if (k === 0) C(cam, p, [2.3, 4.6, 6.3], [2.1, 4.6, 5.6], [-2.2, 4.4, -6], [-2.2, 4.4, -6], 20); else { C(cam, p, [2.4, 4.8, 6.2], [2.1, 4.8, 5.3], [0.5, 4.6, -0.1], [0.5, 4.6, -0.1], 32); shake(cam, t, tp, 0.2, 0.2); } }; },
  // 44 — "My turn."
  //   Blocking: Stan, rigid, slides his eyes and then his whole head round to his own shadow — a black Stan with white eyes and an enormous grin, hand on his shoulder, leaning in. "My turn." END on the two faces.
  //   Camera: tight two-shot, slow push (lens 30).
  (S, cam) => { const E = bath(S, cam, { note: true }); const A = stan(S, 'terror', [1.2, 0, 0.2], 10); const H = mk(S, SHADOW, 'shadow', 'cheese', [-1.05, 0, -0.6], 72); allow(S, ['stan', 'shadow']);
    return (t, d) => { E.update(t); A.pose(ps(idle(t, 0.4), { rUp: 26, lUp: 26, bob: 0.08, turn: -sm(t, 0.5, 1.6) * 64, lean: -sm(t, 1.4, 1.9) * 5 })); face(A, t, [[0, 'terror'], [1.5, 'bugeyes']]); H.pose(ps(idle(t), { rFwd: 80, rUp: -4, lean: 8 + sm(t, 0, 0.6) * 6, tilt: 8 }, talk(t, t < 0.75 ? 1 : 0))); face(H, t, [[0, 'cheese']]);
      C(cam, t / d, [0.4, 4.9, 6.3], [0.2, 4.85, 5.1], [0.1, 4.7, -0.2], [0.1, 4.72, -0.2], 30); }; },
];
