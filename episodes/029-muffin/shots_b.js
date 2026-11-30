// Episode 029 (Never Give My Neighbor a Muffin) — lines 34–65: four dollars, BIGGER & SONS, the volcano, the edge of town, the line, the muffin, "let's call it even", the swap market, the new kid.
import * as THREE from 'three';
import { POSES, idle, walk, D, camPath, seg, hit, track, talk, lookAt, anticipate, pinky, pup, box, std, sitOn, sob,
  tulipLane, giftShop, townLine, TL29, gift29, muffin29, cookie29, coffee29, pen29, card29, bow29 } from '../../engine/kit.js';
import { felix, plum, mayor, mailman, kid, owner, neighA, neighB, travA, travB, ps, ramp, sm, lerp, headOf, place, faceCam, hd, allow, hold, hn, shake, rumble, arc, look, go, OFFER, CARRY, GASP, two, clamp01 } from './common.js';
import { lane, duo, FX, PX, DZ, CX, WH, whaleAt } from './shots_a.js';

const mat = (c, o = {}) => std({ color: c, ...o });
const M_ = (g, m, p, r) => { const o = new THREE.Mesh(g, m); o.castShadow = true; o.position.set(...p); if (r) o.rotation.set(...r); return o; };
const bills = (S) => { const g = new THREE.Group(); S.add(g); for (let i = 0; i < 4; i++) { const b = M_(new THREE.BoxGeometry(0.34, 0.7, 0.02), mat(0x6ab86a), [0, 0.3, 0]); b.geometry.translate(0, 0.3, 0); b.rotation.z = (i - 1.5) * 0.3; b.position.z = i * 0.02; g.add(b); } return g; };
const socks = (S) => { const g = new THREE.Group(); S.add(g); for (const k of [-1, 1]) { g.add(M_(new THREE.BoxGeometry(0.22, 0.6, 0.22), mat(0xd8362e), [k * 0.18, 0.3, 0])); g.add(M_(new THREE.BoxGeometry(0.22, 0.2, 0.45), mat(0xfbf6ea), [k * 0.18, 0.0, 0.12])); } return g; };
const soup = (S) => { const g = new THREE.Group(); S.add(g); g.add(M_(new THREE.CylinderGeometry(0.42, 0.26, 0.34, 16), mat(0xfbf6ea), [0, 0.17, 0])); g.add(M_(new THREE.CylinderGeometry(0.37, 0.37, 0.04, 16), mat(0xf28a3a), [0, 0.34, 0])); return g; };
const pencil = (S) => { const g = new THREE.Group(); S.add(g); g.add(M_(new THREE.CylinderGeometry(0.05, 0.05, 0.8, 6), mat(0xf2c430), [0, 0.4, 0])); g.add(M_(new THREE.ConeGeometry(0.05, 0.14, 6), mat(0x3a2a1c), [0, 0.87, 0])); g.add(M_(new THREE.CylinderGeometry(0.052, 0.052, 0.1, 6), mat(0xf28a9a), [0, -0.03, 0])); return g; };
const shopDuo = (S, ff, of) => [felix(S, ff, [1.8, 0, -3.0], 60), owner(S, of, [6.7, 0, -3.0], -55)];
// the two sides of the line: Felix outside (x > 0), Plum + the street in town (x < 0)
const crowd = (S, f = 'nervous') => [mayor(S, f, [-4.2, 0, -2.4], 55), neighA(S, f, [-8.6, 0, 1.8], 60), mailman(S, f, [-9.4, 0, -2.8], 55), neighB(S, f, [-13.4, 0, 1.4], 60)];
// hand a small prop from A's right hand to B's right hand around time t0
const handoff = (prop, A, B, t, t0, offA = [0.3, -0.05, 0], offB = [-0.3, -0.05, 0]) => { if (t < t0) hold(prop, A, 'R', offA); else hold(prop, B, 'R', offB); };
const GIVE = (t, t0) => hit([[t0 - 0.35, {}], [t0 - 0.05, { rFwd: 84, lean: 6 }], [t0 + 0.2, { rFwd: 84 }], [t0 + 0.5, {}]], t);
const TAKE = (t, t0) => hit([[t0 - 0.25, {}], [t0, { rFwd: 84, lean: 5 }], [t0 + 0.4, { rFwd: 70, rUp: -8 }]], t);
const van = (S, x, z) => { const g = new THREE.Group(); g.position.set(x, 0, z); S.add(g); g.add(M_(new THREE.BoxGeometry(7, 4.4, 3.4), mat(0xfbf6ea), [0, 3.0, 0])); g.add(M_(new THREE.BoxGeometry(2.4, 3, 3.3), mat(0xf28a3a), [4.6, 2.3, 0])); g.add(M_(new THREE.BoxGeometry(0.1, 1.2, 2.6), mat(0x9ad0f0, { roughness: 0.1 }), [5.82, 3.0, 0])); for (const [a, b] of [[-2.2, 1.7], [-2.2, -1.7], [4.4, 1.7], [4.4, -1.7]]) g.add(M_(new THREE.CylinderGeometry(0.8, 0.8, 0.5, 14), mat(0x1a1a1e), [a, 0.8, b], [Math.PI / 2, 0, 0])); g.add(M_(new THREE.BoxGeometry(5, 1.2, 0.06), mat(0xd8362e), [0, 3.4, 1.74])); return g; };

export const SHOTS_B = [
  // 34 "I had four dollars, and until sundown."
  //   Blocking: Felix on the sidewalk fans out four sad bills (frown), counts them with a nod, then squints up at the sun (worried). The whale spouts cheerfully behind him. Camera: front close, slow push.
  (S, cam) => { const E = lane(S, 7, 'day'); const F = felix(S, 'frown', [-4.4, 0, 4.6], 0); const W = whaleAt(S, 0.35), b = bills(S);
    return (t, dur) => { E.update(t); W.update(t, { spout: 0.8 }); const tl = dur * 0.55; F.setFace(t < tl ? 'frown' : 'worried'); F.pose(ps(idle(t), { rFwd: 106, rUp: -8 }, track([[0, { nod: 16 }], [tl - 0.2, { nod: 16 + Math.sin(t * 9) * 3 }], [tl + 0.3, { nod: -20, turn: -22 }]], t))); hold(b, F, 'R', [0, -0.1, 0.1]);
      faceCam(cam, sm(t, 0, dur), hd(F), 0, { dist: 8.0, lens: 32, side: -0.7, up: 0.0, look: -0.7 }); }; },
  // 35 "The gift shop sorts everything by size."
  //   Blocking: BIGGER & SONS. Felix walks in from the door toward the camera, head tipping back as he takes in the shelves (whoa); the owner behind the counter (right) lifts a hand in welcome. Camera: from the back shelves, wide, drifting; pendant lamps overhead.
  (S, cam) => { const E = giftShop(S); const F = felix(S, 'whoa', [-4.4, 0, 3.4], 0), O = owner(S, 'cheerful', [7.0, 0, -3.0], -150);
    return (t, dur) => { E.update(t); const w = go(F, t, -0.3, dur * 0.85, [-4.6, 3.6], [-2.8, 0.6], { speed: 0.9 }); F.pose(ps(idle(t, 0.5), w, track([[0, { nod: -6, turn: -30 }], [dur * 0.5, { nod: -20, turn: 20 }], [dur, { nod: -24, turn: 0 }]], t)));
      O.pose(ps(idle(t, 1, 2), hit([[0.3, {}], [0.6, { rUp: 130 }]], t), { rFwd: Math.sin(t * 10) * 10 }));
      camPath(cam, sm(t, 0, dur), [0.6, 5.6, -6.4], [0.2, 5.2, -6.0], [-2.2, 4.4, 1], [-2.4, 4.5, 0], 22); }; },
  // 36 "Small. Large. And unreasonable."
  //   Blocking: three cuts on the three words: Felix in front of each bay, head back a little further each time — SMALL (shelves of tiny boxes), LARGE, then UNREASONABLE: one gift that goes up through the ceiling. Camera: push on each sign; the last one tilts up and up.
  (S, cam) => { const E = giftShop(S); const F = felix(S, 'happy', [-6.5, 0, -3.6], 180);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.27, 0.55]); E.update(t); const x = [-8.3, -1.8, 1.2][k]; place(F, x, 0, k === 2 ? -4.6 : -3.6, k === 2 ? 100 : 180); F.setFace(['happy', 'eyebrow', 'appalled'][k]); F.pose(ps(idle(t), { nod: [-10, -18, -34][k] }, k === 2 ? hit([[dur * 0.55, {}], [dur * 0.55 + 0.3, { lean: -10, rUp: 26, lUp: 26 }]], t) : {}));
      if (k === 0) camPath(cam, lt, [-5.2, 5.6, 3.6], [-5.6, 6.0, 2.4], [-6.5, 6.4, -8.8], [-6.5, 7.6, -8.8], 30); else if (k === 1) camPath(cam, lt, [1.2, 5.6, 3.6], [0.8, 6.0, 2.4], [0, 6.4, -8.8], [0, 7.6, -8.8], 30); else camPath(cam, lt, [-2.6, 2.0, 3.4], [-2.2, 1.6, 2.6], [5, 5.5, -7], [6, 10.5, -6.6], 22); }; },
  // 37 "Only one thing in the catalog beat a whale."
  //   Blocking: at the counter (profile two-shot): Felix (left) leans in, worried; the owner (right) licks a finger and turns one enormous page of the catalog, then taps it (sly). Camera: slightly high so the open book reads; push.
  (S, cam) => { const E = giftShop(S); const [F, O] = shopDuo(S, 'worried', 'chill'); allow(S, ['owner', 'counter29']);
    return (t, dur) => { E.update(t); const tf = dur * 0.35; E.page(sm(t, tf, tf + 0.6)); O.setFace(t > tf + 0.6 ? 'sly' : 'chill'); O.pose(ps(idle(t, 1, 2), hit([[0, {}], [tf, { rFwd: 80, lean: 6 }], [tf + 0.6, { rFwd: 90, rUp: 20, lean: 8 }], [dur * 0.8, { rFwd: 84, lean: 8, nod: 8 }]], t), { rFwd: t > dur * 0.8 ? Math.abs(Math.sin(t * 12)) * 8 : 0 }));
      F.pose(ps(idle(t), hit([[0.1, {}], [0.6, { lean: 14, nod: 12 }]], t)));
      camPath(cam, sm(t, 0, dur), [3.4, 5.2, 4.7], [3.9, 5.0, 4.4], [4.2, 4.1, -3], [4.2, 4.1, -3], 20); }; },
  // 38 "A volcano. Some assembly required."
  //   Blocking: (a) the page itself: a drawing of a VOLCANO, "some assembly required" in red; the owner's finger taps it. (b) Felix: stunned, then his knees give a little. Camera: (a) push down onto the page, (b) close, he sinks in frame.
  (S, cam) => { const E = giftShop(S); const [F, O] = shopDuo(S, 'appalled', 'sly'); E.page(1); allow(S, ['owner', 'counter29']);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.55]); const tc = dur * 0.55; E.update(t); O.pose(ps(idle(t, 1, 2), { rFwd: 84 + Math.abs(Math.sin(t * 10)) * 6, lean: 8, nod: 10 }));
      F.setFace(t > tc + 0.5 ? 'dizzy' : 'appalled'); F.pose(ps(idle(t), { lean: 8, nod: 12 }, t > tc ? hit([[tc + 0.3, {}], [tc + 0.7, { bob: -0.35, tilt: 12, rUp: 14, lUp: 14, nod: -8 }]], t) : {}));
      if (k === 0) camPath(cam, lt, [5.0, 6.6, 0.4], [5.0, 5.9, -0.3], [5.0, 3.5, -2.3], [5.0, 3.5, -2.3], 40); else camPath(cam, lt, [4.6, 3.9, 2.0], [4.2, 3.7, 1.6], [1.8, 4.5, -3], [1.8, 4.2, -3], 36); }; },
  // 39 "So I walked to the edge of town to panic."
  //   Blocking: the road out of Muchmore. Felix trudges left-to-right toward the white line, shoulders down (weepy), kicks a pebble. Behind him: the WELCOME TO MUCHMORE sign, fields, hay bales, big sky. Camera: wide, tracking slowly with him.
  (S, cam) => { const E = townLine(S, { time: 'day' }); const F = felix(S, 'weepy', [-12, 0, 0], 62);
    return (t, dur) => { E.update(t); const u = t / dur, x = lerp(-12.5, -6.4, u), z = lerp(-2.2, 1.0, u); place(F, x, 0, z, 62); const w = walk(t, 0.75, 22); F.pose(ps(w, { lean: 12, nod: 18, rFwd: -w.rFwd * 0.6, lFwd: -w.lFwd * 0.6 }));
      camPath(cam, u, [x + 9, 3.0, z + 11], [x + 8.6, 3.2, z + 10.4], [x + 0.6, 4.6, z], [x + 0.6, 4.6, z], 24); }; },
  // 40 "There's a sign there. And a painted line."
  //   Blocking: (a) the sign: WELCOME TO MUCHMORE — PLEASE GIVE GENEROUSLY, bow on top; (b) low from across the line: Felix's boots stop just short of the white paint; he looks down at it (flat), then along it. Camera: (a) drift on the sign, (b) low angle up at him, the line in the foreground.
  (S, cam) => { const E = townLine(S, { time: 'day' }); const F = felix(S, 'flat', [-1.7, 0, 1.2], 60);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.45]); E.update(t); F.pose(ps(idle(t), track([[dur * 0.45, { nod: 30 }], [dur * 0.75, { nod: 30 }], [dur, { nod: 14, turn: 40 }]], t)));
      if (k === 0) camPath(cam, lt, [-4.2, 4.6, 5.6], [-4.6, 5.0, 4.2], [-6, 5.8, -7], [-6, 5.6, -7], 30); else camPath(cam, lt, [3.4, 0.8, 4.4], [3.0, 1.0, 4.0], [-1.0, 2.6, 1.2], [-1.2, 3.2, 1.2], 28); }; },
  // 41 "Across the line, a man handed his friend a coffee."
  //   Blocking: outside the town limit, at the bus stop side: traveller A (left) passes a paper cup to traveller B (right), who takes it without ceremony. Felix watches from the town side, foreground left, in profile. Camera: over-the-line medium, slow push past Felix.
  (S, cam) => { const E = townLine(S, { time: 'day' }); const F = felix(S, 'eyebrow', [-1.7, 0, 1.2], 60), A = travA(S, 'chill', [5.2, 0, 0.2], 55), B = travB(S, 'chill', [9.9, 0, 0.2], -55); const c1 = coffee29(S), c2 = coffee29(S);
    return (t, dur) => { E.update(t); const t0 = dur * 0.5; A.pose(ps(idle(t), GIVE(t, t0), { lFwd: 60 }, look(lookAt(A, hd(B))))); B.pose(ps(idle(t, 1, 2), TAKE(t, t0), look(lookAt(B, hd(A))))); B.setFace(t > t0 ? 'happy' : 'chill'); handoff(c1, A, B, t, t0, [0.25, -0.3, 0], [-0.25, -0.3, 0]); hold(c2, A, 'L', [0.2, -0.3, 0]);
      F.pose(ps(idle(t), { lean: 6 }, lookAt(F, hd(A))));
      camPath(cam, sm(t, 0, dur), [3.4, 4.5, 14.6], [5.2, 4.4, 13.4], [6.4, 4.0, 0.2], [7.4, 4.0, 0.2], 26); }; },
  // 42 "His friend said thanks. That was it."
  //   Blocking: (a) traveller B lifts the cup in a tiny salute and sips (chill); A shrugs "sure". Nothing falls from the sky. (b) Felix: eyebrow up… then his eyes go wide. Camera: (a) two-shot, locked and plain on purpose; (b) push-in on the realisation.
  (S, cam) => { const E = townLine(S, { time: 'day' }); const F = felix(S, 'eyebrow', [-1.7, 0, 1.2], 60), A = travA(S, 'happy', [5.2, 0, 0.2], 55), B = travB(S, 'happy', [9.9, 0, 0.2], -55); const c1 = coffee29(S), c2 = coffee29(S);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.5]); const tc = dur * 0.5; E.update(t); B.pose(ps(idle(t, 1, 2), hit([[0, { rFwd: 70, rUp: -8 }], [0.3, { rFwd: 96, rUp: 10 }], [0.7, { rFwd: 124, rUp: -12, nod: -6 }]], t))); hold(c1, B, 'R', [-0.2, -0.3, 0]); A.pose(ps(idle(t), { lFwd: 60 }, hit([[0.5, {}], [0.8, { rUp: 26, tilt: 8 }], [1.2, {}]], t))); hold(c2, A, 'L', [0.2, -0.3, 0]);
      F.setFace(t < tc + 0.5 ? 'eyebrow' : 'shock'); F.pose(ps(idle(t), anticipate(t, tc + 0.5), t > tc + 0.5 ? hit([[tc + 0.5, {}], [tc + 0.7, { lean: -6, rUp: 20, lUp: 20 }]], t) : {}));
      if (k === 0) two(cam, lt, 7.55, 4.0, 0.2, { push: 0.4 }); else faceCam(cam, lt, hd(F), 35, { dist: 7.4, lens: 36, side: 0, up: 0.1, push: 1.6 }); }; },
  // 43 "No siren. No piano. No whale."
  //   Blocking: Felix checks: looks up at the sky and ducks, arms over his head (wince) — nothing; peeks left, right (suspicious) — nothing; straightens (whoa). A bird goes by. Camera: 3/4 front medium, low, lots of empty sky above him.
  (S, cam) => { const E = townLine(S, { time: 'day' }); const F = felix(S, 'wince', [-1.7, 0, 1.2], 60);
    return (t, dur) => { E.update(t); const a = dur * 0.34, b = dur * 0.68; F.setFace(t < a ? 'wince' : t < b ? 'suspicious' : 'whoa'); F.pose(ps(idle(t), hit([[0, { nod: -24 }], [0.25, { rUp: 140, lUp: 140, rFwd: 30, lFwd: 30, nod: 14, bob: -0.3 }], [a, { rUp: 140, lUp: 140, rFwd: 30, lFwd: 30, nod: 14, bob: -0.3 }], [a + 0.25, { rUp: 60, lUp: 60, turn: -44, bob: -0.12 }], [(a + b) / 2, { rUp: 40, lUp: 40, turn: 44, bob: -0.06 }], [b + 0.2, { nod: -14, rUp: 12, lUp: 12 }]], t)));
      camPath(cam, sm(t, 0, dur), [3.8, 2.8, 11], [3.2, 3.0, 10.2], [-1.5, 4.5, 1.2], [-1.5, 4.7, 1.2], 28); }; },
  // 44 "The law stops at the line."
  //   Blocking: Felix tests it: a big two-footed hop over the white line and back again (gleeful), arms flying, landing with a bounce each time. Camera: low, on the line itself, looking along the paint; he crosses the frame left-right-left.
  (S, cam) => { const E = townLine(S, { time: 'day' }); const F = felix(S, 'gleeful', [-1.8, 0, 1.0], 20);
    return (t, dur) => { E.update(t); const h = dur / 2, j = Math.floor(t / h), u = (t - j * h) / h, jumping = u > 0.25 && u < 0.8, ju = clamp01((u - 0.25) / 0.55), from = j % 2 ? 1.9 : -1.9; const x = lerp(from, -from, jumping ? ju : u >= 0.8 ? 1 : 0); place(F, x, jumping ? Math.sin(ju * Math.PI) * 2.0 : 0, 1.0, j % 2 ? -20 : 20);
      F.pose(ps(idle(t), jumping ? { rUp: 130, lUp: 130, rLeg: 30, lLeg: -24 } : u < 0.25 ? { bob: -0.3 * Math.sin(u / 0.25 * Math.PI), rUp: 20, lUp: 20, lean: 8 } : { bob: -0.2 * Math.sin((u - 0.8) / 0.2 * Math.PI), rUp: 60, lUp: 60 }));
      camPath(cam, sm(t, 0, dur), [0.3, 1.0, 12.6], [0, 1.2, 11.6], [0, 3.6, 1], [0, 3.8, 1], 26); }; },
  // 45 "I ran home, and I baked."
  //   Blocking: (a) sunset: Felix sprints home along the sidewalk, right-to-left (determined); (b) sunset on Tulip Lane: he bursts out of his front door holding one fresh muffin over his head. Camera: (a) lateral track, (b) low hero push from the lake.
  (S, cam) => { const E = lane(S, 7, 'sunset'); const F = felix(S, 'determined', [-24, 0, 5.2], 90); const m = muffin29(S, 1.5); const W = whaleAt(S, 0.35);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.5]); const tc = dur * 0.5; E.update(t); W.update(t, { spout: 0.6 });
      if (k === 0) { const x = lerp(-25, -15, t / tc); place(F, x, 0, 5.2, 90); F.pose(ps(walk(t, 1.7, 46), { lean: 16 })); m.position.set(0, -50, 0); camPath(cam, lt, [-7, 3.4, 7.6], [-7.6, 3.6, 7.3], [x, 4.0, 5.2], [x, 4.1, 5.2], 28); }
      else { place(F, -10.4, 0.3, -10.6, 0); F.setFace('proud'); F.pose(ps(idle(t), hit([[tc, { rFwd: 60 }], [tc + 0.3, { rUp: 150, rFwd: 14, lean: -4, nod: -8 }]], t))); hold(m, F, 'R', [0, 0.1, 0]); camPath(cam, lt, [-8.0, 2.0, -1.4], [-8.4, 2.4, -2.6], [-10.3, 4.9, -10.6], [-10.3, 5.2, -10.6], 24); } }; },
  // 46 "At sundown, I knocked on Mrs. Plum's door."
  //   Blocking: sunset. Felix on Mrs. Plum's step, muffin behind his back in his left hand, knocks three times with the right (determined), then straightens his sweater. Camera: 3/4 from beside the door, his face warm in the low sun; the lake, lighthouse and whale behind him.
  (S, cam) => { const E = lane(S, 7, 'sunset'); const F = felix(S, 'determined', [10, 0.3, -10.3], 180); const W = whaleAt(S, 0.35); const m = muffin29(S, 1.4);
    return (t, dur) => { E.update(t); W.update(t, { spout: 0.5 }); const kn = t < dur * 0.6 ? Math.max(0, Math.sin(t * 15)) : 0; F.pose(ps(idle(t), { lFwd: -36, lUp: 6 }, t < dur * 0.6 ? { rFwd: 96 + kn * 16, rUp: -4 } : hit([[dur * 0.6, { rFwd: 96 }], [dur * 0.6 + 0.3, { rFwd: 20, turn: 64 }]], t))); hold(m, F, 'L', [0, -0.15, 0.3]);
      camPath(cam, sm(t, 0, dur), [5.2, 3.4, 4.6], [6.0, 3.6, 2.2], [9.2, 4.6, -10.3], [9.6, 4.8, -10.3], 26); }; },
  // 47 "Your gift is at the edge of town," I said.
  //   Blocking: Plum's lawn, sunset. Felix (left) talks, thumbs over his shoulder toward the road out of town (sly); Mrs. Plum (right) narrows her eyes — then rubs her hands together (eager). Camera: (a) two-shot, (b) close on her delight.
  (S, cam) => { const E = lane(S, 7, 'sunset'); const [F, P] = duo(S, 'sly', 'suspicious');
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.6]); E.update(t); F.pose(ps(idle(t), talk(t), hit([[0.2, {}], [0.5, { lUp: 80, lFwd: -30, tilt: 8 }], [dur * 0.7, { lUp: 80, lFwd: -30 }]], t), look(lookAt(F, hd(P)))));
      P.setFace(t < dur * 0.55 ? 'suspicious' : 'eager'); P.pose(ps(idle(t, 1, 2), t < dur * 0.55 ? POSES.hips : { rFwd: 72 + Math.sin(t * 16) * 6, lFwd: 72 - Math.sin(t * 16) * 6, rUp: -24, lUp: -24, lean: 8 }, look(lookAt(P, hd(F)))));
      if (k === 0) two(cam, lt, CX, 3.9, DZ); else faceCam(cam, lt, hd(P), -25, { dist: 6.4, lens: 38, side: -0.5, up: 0.1 }); }; },
  // 48 "The whole street followed. So did the mayor."
  //   Blocking: sunset road. A procession toward the camera: Felix in front with the muffin held high, Mrs. Plum marching behind him, then the neighbours, the mailman, the dog — and the Mayor jogging at the back, card and pen ready, hat bouncing. Camera: ahead of them, backing away, low.
  (S, cam) => { const E = townLine(S, { time: 'sunset' }); const F = felix(S, 'determined', [-6, 0, 0.8], 90), P = plum(S, 'eager', [-10, 0, -1.6], 90), A = neighA(S, 'eager', [-14.4, 0, 1.6], 90), Mn = mailman(S, 'happy', [-18.2, 0, -1.2], 90), B = neighB(S, 'eager', [-22, 0, 1.8], 90), M = mayor(S, 'eager', [-26, 0, -0.4], 90); const m = muffin29(S, 1.5); const d = pup(S, { name: 'dog', col: 0xe8d8b8, spot: 0x8a5a34 }); const pn = pen29(S), cd = card29(S, 0xfbf4e2, 1.2);
    const all = [[F, -6, 0.8], [P, -10, -1.6], [A, -14.4, 1.6], [Mn, -18.2, -1.2], [B, -22, 1.8], [M, -26, -0.4]];
    return (t, dur) => { E.update(t); const dx = t * 2.6; all.forEach(([X, x, z], i) => { place(X, x + dx + (X === M ? sm(t, 0, dur) * 0.8 : 0), 0, z, 90); const w = walk(t + i * 0.37, X === M ? 1.6 : 1.05, X === M ? 42 : 32); X.pose(X === F ? ps(w, { rFwd: -w.rFwd, rUp: 140 }) : X === M ? ps(w, { lean: 12, rFwd: 96 - w.rFwd, lFwd: 74 - w.lFwd }) : w); }); hold(m, F, 'R', [0, 0.15, 0]); hold(pn, M, 'R', [0.1, -0.1, 0]); hold(cd, M, 'L', [0.15, 0.1, 0]); cd.rotation.y = Math.PI / 2;
      d.root.position.set(-12 + dx, 0, 3.4); d.root.rotation.y = Math.PI / 2; d.update(t, 'run');
      const [k, lt] = seg(t, dur, [0.55]); const mp = M.root.position; if (k === 0) camPath(cam, lt, [3.4 + dx * 0.8, 3.2, 6.4], [4.4 + dx * 0.9, 3.4, 6.0], [-9 + dx, 4.0, 0], [-9 + dx, 4.0, 0], 26); else camPath(cam, lt, [mp.x + 6.2, 4.2, mp.z - 5.4], [mp.x + 5.8, 4.3, mp.z - 5.0], [mp.x + 0.3, 4.7, mp.z], [mp.x + 0.3, 4.7, mp.z], 34); }; },
  // 49 "I stepped over the line, and held it out."
  //   Blocking: (a) low on the paint: Felix's boots step over the white line, left to right; (b) outside town now (right of frame), he turns back and holds the muffin out across the line to Mrs. Plum (left, still in town). Camera: (a) ground-level, (b) wide two-shot, sunset behind, the line between them.
  (S, cam) => { const E = townLine(S, { time: 'sunset' }); const F = felix(S, 'determined', [-2, 0, 0.6], 90), P = plum(S, 'suspicious', [-2.6, 0, 0.6], 90); const m = muffin29(S, 1.5); const C = crowd(S, 'eager');
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.45]); const tc = dur * 0.45; E.update(t); C.forEach((X, i) => X.pose(ps(idle(t, 1, i), { lean: 6 })));
      if (k === 0) { place(P, -6.4, 0, 0.6, 90); const x = lerp(-2.4, 3.4, t / tc); place(F, x, 0, 0.6, 90); const w = walk(t, 1.0, 30); F.pose(ps(w, { rFwd: 70 - w.rFwd })); hold(m, F, 'R', [0.2, 0, 0]); camPath(cam, lt, [0.6, 1.2, 8.8], [1.0, 1.2, 8.2], [x * 0.5, 1.7, 0.6], [x * 0.5 + 0.3, 1.7, 0.6], 26); }
      else { place(F, 5.4, 0, 0.6, -55); place(P, -2.6, 0, 0.6, 55); F.setFace('softsmile'); F.pose(ps(idle(t), hit([[tc, { rFwd: 30 }], [tc + 0.35, { rFwd: 84, lean: 6 }]], t))); hold(m, F, 'R', [-0.2, 0, 0.12]); P.pose(ps(idle(t, 1, 2), POSES.hips, { nod: 6 })); camPath(cam, lt, [1.8, 3.8, 17.4], [1.5, 3.8, 16.4], [1.4, 3.6, 0.6], [1.4, 3.6, 0.6], 24); } }; },
  // 50 "One muffin."
  //   Blocking: the muffin, huge in frame, in Felix's outstretched hand, sunset rim-lighting every blueberry; his hand trembles slightly. Camera: macro push-in.
  (S, cam) => { const E = townLine(S, { time: 'sunset' }); const F = felix(S, 'softsmile', [5.4, 0, 0.6], -55), P = plum(S, 'suspicious', [-2.6, 0, 0.6], 55); const m = muffin29(S, 1.5);
    return (t, dur) => { E.update(t); F.pose(ps(idle(t, 0.4), { rFwd: 84 + Math.sin(t * 22) * 0.8, lean: 6 })); hold(m, F, 'R', [-0.2, 0, 0.12]); P.pose(ps(idle(t, 1, 2), POSES.hips)); const p = m.position;
      camPath(cam, sm(t, 0, dur), [p.x - 1.0, p.y + 0.8, p.z + 3.4], [p.x - 0.7, p.y + 0.6, p.z + 2.5], [p.x, p.y + 0.4, p.z], [p.x, p.y + 0.4, p.z], 44); }; },
  // 51 "The mayor uncapped his pen."
  //   Blocking: in the crowd on the town side, the Mayor whips out his pen, pops the cap with his thumb and holds a blank thank-you card ready (eager, almost drooling). The neighbours behind him crane their necks. Camera: 3/4 close on the Mayor, pen flashing.
  (S, cam) => { const E = townLine(S, { time: 'sunset' }); const C = crowd(S, 'nervous'), M = C[0]; const pn = pen29(S), cd = card29(S, 0xfbf4e2, 1.2); M.setFace('eager');
    return (t, dur) => { E.update(t); M.pose(ps(idle(t, 0.6), hit([[0, { rFwd: 20 }], [0.3, { rFwd: 118, rUp: 34 }], [0.55, { rFwd: 110, rUp: 28 }]], t), { lFwd: 84, lUp: -10 })); hold(pn, M, 'R', [0, -0.1, 0.1]); pn.rotation.z = -0.3; hold(cd, M, 'L', [0.1, 0.1, 0.1]); cd.rotation.y = 80 * D; 
      C.slice(1).forEach((X, i) => X.pose(ps(idle(t, 1, i + 1), { lean: 8, nod: -4 })));
      faceCam(cam, sm(t, 0, dur), hd(M), 30, { dist: 7.0, lens: 34, side: 0, up: 0.0, push: 1.0, look: -0.5 }); }; },
  // 52 "Then Mrs. Plum stepped over the line, too."
  //   Blocking: Mrs. Plum looks at the paint, at the muffin, lifts her chin — and steps over the line (determined), small sensible shoes first. Felix backs up a pace to make room. Camera: starts low on her shoes at the line, rises to her face as she arrives.
  (S, cam) => { const E = townLine(S, { time: 'sunset' }); const F = felix(S, 'softsmile', [5.6, 0, -0.6], -40), P = plum(S, 'determined', [-2.6, 0, 0.6], 90); const m = muffin29(S, 1.5);
    return (t, dur) => { E.update(t); const x = lerp(-2.6, 1.2, sm(t, dur * 0.15, dur * 0.8)); place(P, x, 0, 0.6, lerp(90, 55, sm(t, dur * 0.7, dur * 0.9))); const mv = t > dur * 0.15 && t < dur * 0.8; P.pose(ps(idle(t, 0.5, 2), mv ? walk(t, 0.9, 26) : {}, { nod: -4 })); F.pose(ps(idle(t), { rFwd: 84 })); hold(m, F, 'R', [-0.2, 0, 0.12]);
      const p = sm(t, 0, dur); camPath(cam, p, [0.2, 1.0, 7.6], [6.0, 3.6, 5.0], [x, 0.7, 0.6], [x, 3.7, 0.6], 30); }; },
  // 53 "She took a bite. She chewed for a long time."
  //   Blocking: (a) close on Mrs. Plum: she takes the muffin, bites, and chews, eyes narrowed, head bobbing slowly — an expert at work; (b) the town side: the Mayor and the neighbours leaning in, further and further, not breathing. Camera: (a) close push, (b) slow pan along the staring faces.
  (S, cam) => { const E = townLine(S, { time: 'sunset' }); const F = felix(S, 'nervous', [5.4, 0, 0.6], -55), P = plum(S, 'suspicious', [1.2, 0, 0.6], 55); const m = muffin29(S, 1.5); const C = crowd(S, 'nervous'); C[1].setFace('appalled'); C[3].setFace('worried');
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.55]); E.update(t); const tb = 0.45; P.setFace(t < tb ? 'suspicious' : Math.sin(t * 3.2) > 0 ? 'flat' : 'thinking'); P.pose(ps(idle(t, 0.5, 2), hit([[0, { rFwd: 80 }], [tb, { rFwd: 128, rUp: -12, nod: 8 }], [tb + 0.45, { rFwd: 56, rUp: -6 }]], t), t > tb ? { nod: Math.sin(t * 7) * 5, tilt: Math.sin(t * 3.5) * 4 } : {})); hold(m, P, 'R', [0.1, 0, 0.05]); m.scale.setScalar(t > tb ? 1.15 : 1.5);
      F.pose(ps(idle(t), { rFwd: 30, lFwd: 30, rUp: -16, lUp: -16, lean: 6 })); C.forEach((X, i) => X.pose(ps(idle(t, 0.4, i), { lean: 6 + sm(t, 0, dur) * 16, nod: -10 })));
      if (k === 0) faceCam(cam, lt, hd(P), 25, { dist: 5.8, lens: 38, side: 0, up: 0.1, push: 0.6 }); else camPath(cam, lt, [2.4, 4.4, 6.4], [1.2, 4.4, 6.8], [-5, 4.3, -1.2], [-9.5, 4.3, -0.4], 34); }; },
  // 54 "Thank you," she said. "Let's call it even."
  //   Blocking: Mrs. Plum swallows, looks up at Felix — and for the first time her face is just kind (softsmile, talking). She offers her hand; Felix lets out the breath he's been holding (relieved). Camera: (a) two-shot at the line, sunset between them; (b) close on her, slow push.
  (S, cam) => { const E = townLine(S, { time: 'sunset' }); const F = felix(S, 'nervous', [5.4, 0, 0.6], -55), P = plum(S, 'softsmile', [1.2, 0, 0.6], 55); const m = muffin29(S, 1.15);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.45]); const tc = dur * 0.45; E.update(t); P.setFace(k ? 'happy' : 'softsmile'); P.pose(ps(idle(t, 0.6, 2), talk(t, 0.8), { lFwd: 60 }, hit([[tc, {}], [tc + 0.4, { rFwd: 70 }]], t), k ? {} : look(lookAt(P, hd(F)), 0.6))); hold(m, P, 'L', [0.1, 0, 0.05]);
      F.setFace(t > dur * 0.6 ? 'relieved' : 'nervous'); F.pose(ps(idle(t), hit([[dur * 0.6, { rUp: 10 }], [dur * 0.6 + 0.4, { lean: 4, nod: 2, bob: -0.08 }]], t), { nod: -8, turn: 14 }));
      if (k === 0) two(cam, lt, 3.3, 3.9, 0.6, { up: -0.3 }); else faceCam(cam, lt, hd(P), 45, { dist: 5.8, lens: 40, side: 0, up: 0.0, push: 0.7 }); }; },
  // 55 "And nothing happened."
  //   Blocking: wide and still: everybody — Felix, Mrs. Plum, the crowd behind the line — looks up at the sky at once, braced… and nothing comes. One bird crosses the sunset. Shoulders drop one by one. Camera: low wide from outside town, almost locked; the big orange sky does the work.
  (S, cam) => { const E = townLine(S, { time: 'sunset' }); const F = felix(S, 'nervous', [5.4, 0, 0.6], -30), P = plum(S, 'happy', [1.2, 0, 0.6], 30); const C = crowd(S, 'nervous');
    return (t, dur) => { E.update(t); [F, P, ...C].forEach((X, i) => { const t1 = dur * 0.55 + i * 0.12; X.pose(ps(idle(t, 0.5, i), hit([[0.05 + i * 0.06, {}], [0.3 + i * 0.06, { nod: -28, rUp: 16, lUp: 16, bob: -0.08 }], [t1, { nod: -28, rUp: 16, lUp: 16, bob: -0.08 }], [t1 + 0.4, { nod: 0 }]], t))); if (X !== P) X.setFace(t > t1 ? 'relieved' : 'nervous'); });
      camPath(cam, sm(t, 0, dur), [6.6, 1.5, 13.6], [6.2, 1.6, 13], [-0.6, 4.6, -1], [-0.6, 4.8, -1], 22); }; },
  // 56 "The mayor cried. He wanted a replacement."
  //   Blocking: the Mayor's pen slides out of his fingers; he folds forward, hands over his face, shoulders shaking (sob); the blank card flutters to the road. The mailman beside him looks at him, then away. Camera: (a) medium as he crumples, (b) close on the sobbing.
  (S, cam) => { const E = townLine(S, { time: 'sunset' }); const C = crowd(S, 'happy'), M = C[0]; const pn = pen29(S), cd = card29(S, 0xfbf4e2, 1.2);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.5]); E.update(t); const td = 0.35; M.setFace(t < td ? 'weepy' : 'sob'); M.pose(ps(idle(t, 0.4), t < td ? { rFwd: 92, rUp: 16, lFwd: 74 } : ps(hit([[td, { rFwd: 92, lFwd: 74 }], [td + 0.4, { rUp: 26, lUp: 26, lean: -8, nod: -22, bob: -0.2 }]], t), sob(t))));
      const u = clamp01((t - td) / 0.5); if (t < td) { hold(pn, M, 'R', [0, -0.1, 0.1]); hold(cd, M, 'L', [0.1, 0.1, 0.1]); } else { pn.position.set(-3.3 + u * 0.6, Math.max(0.1, 3.6 - u * u * 3.6), -1.2 + u * 0.8); pn.rotation.z = u * 5; const v = clamp01((t - td) / 1.4); cd.position.set(-4.8 + Math.sin(v * 9) * 0.5, Math.max(0.08, 3.4 - v * 3.4), -0.6 + v * 1.4); cd.rotation.set(v < 1 ? Math.sin(v * 12) : Math.PI / 2, v * 4, 0); }
      C.slice(1).forEach((X, i) => X.pose(ps(idle(t, 1, i), lookAt(X, hd(M)))));
      if (k === 0) camPath(cam, lt, [1.8, 3.6, 6.2], [1.4, 3.4, 5.6], [-4, 3.6, -2.2], [-4, 3.2, -2.2], 28); else faceCam(cam, lt, hd(M, -0.2), 40, { dist: 6.2, lens: 36, side: 0, up: -0.5, push: 0.6 }); }; },
  // 57 "Now the whole town swaps gifts past that sign."
  //   Blocking: daytime, just outside the line: striped tables of tiny gifts under bunting; neighbours swapping little parcels in pairs, Felix carrying soup, Mrs. Plum handing the (hatless, happy) Mayor something small. Camera: crane from the WELCOME sign side over the line into the market.
  (S, cam) => { const E = townLine(S, { time: 'day', market: true }); const A = neighA(S, 'cheerful', [5.0, 0, -1.2], 55), B = neighB(S, 'happy', [9.6, 0, -1.2], -55), Mn = mailman(S, 'happy', [12.6, 0, 1.8], 55), F = felix(S, 'cheerful', [17.2, 0, 1.8], -55), P = plum(S, 'cheerful', [19.6, 0, -1.2], 55), M = mayor(S, 'delighted', [24, 0, -1.2], -55); const g1 = gift29(S, [0.5, 0.5, 0.5], 0xf2a424, 0xd8362e), g2 = gift29(S, [0.5, 0.5, 0.5], 0x4a9ad8, 0xfbf6ea), sp = soup(S);
    return (t, dur) => { E.update(t); const c = (t % 1.6); A.pose(ps(idle(t), { rFwd: 80 + Math.sin(t * 3) * 6 })); B.pose(ps(idle(t, 1, 2), { rFwd: 80 - Math.sin(t * 3) * 6 })); hold(g1, A, 'R', [0.3, -0.2, 0]); hold(g2, B, 'R', [-0.3, -0.2, 0]); Mn.pose(ps(idle(t, 1, 3), { rFwd: 80 })); hold(sp, Mn, 'R', [0.35, -0.2, 0]); F.pose(ps(idle(t, 1, 4), { rUp: 120, rFwd: Math.sin(t * 10) * 12 })); P.pose(ps(idle(t, 1, 5), talk(t), { rFwd: 70 })); M.pose(ps(idle(t, 1, 6), { rUp: 30, lUp: 30 }));
      camPath(cam, sm(t, 0, dur), [-3.6, 7.2, 13.5], [2.6, 4.8, 11.6], [8, 3.6, -3], [11.5, 3.4, -2.6], 22); }; },
  // 58 "Small ones. Socks. Soup. One time, a pencil."
  //   Blocking: three quick swaps, one per word: neighbour A hands B a pair of socks; the mailman passes Felix a bowl of soup; Mrs. Plum gives the Mayor one pencil — he holds it up like treasure (delighted). Camera: a two-shot on each pair, small push each.
  (S, cam) => { const E = townLine(S, { time: 'day', market: true }); const A = neighA(S, 'cheerful', [5.0, 0, -1.2], 55), B = neighB(S, 'happy', [9.6, 0, -1.2], -55), Mn = mailman(S, 'happy', [12.2, 0, 1.8], 55), F = felix(S, 'cheerful', [16.8, 0, 1.8], -55), P = plum(S, 'cheerful', [19.6, 0, -1.2], 55), M = mayor(S, 'happy', [24, 0, -1.2], -55); const sk = socks(S), sp = soup(S), pc = pencil(S);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.4, 0.66]); E.update(t); const t0 = [dur * 0.2, dur * 0.52, dur * 0.8];
      A.pose(ps(idle(t), GIVE(t, t0[0]))); B.pose(ps(idle(t, 1, 2), TAKE(t, t0[0]))); handoff(sk, A, B, t, t0[0], [0.3, -0.3, 0], [-0.3, -0.3, 0]); B.setFace(t > t0[0] ? 'cheerful' : 'happy');
      Mn.pose(ps(idle(t, 1, 3), GIVE(t, t0[1]))); F.pose(ps(idle(t, 1, 4), TAKE(t, t0[1]))); handoff(sp, Mn, F, t, t0[1], [0.35, -0.3, 0], [-0.35, -0.3, 0]);
      P.pose(ps(idle(t, 1, 5), GIVE(t, t0[2]))); M.setFace(t > t0[2] + 0.1 ? 'delighted' : 'happy'); M.pose(ps(idle(t, 1, 6), t > t0[2] + 0.3 ? hit([[t0[2] + 0.3, { rFwd: 84 }], [t0[2] + 0.6, { rUp: 140, rFwd: 20, nod: -16 }]], t) : TAKE(t, t0[2]))); handoff(pc, P, M, t, t0[2], [0.3, -0.2, 0], [-0.2, -0.1, 0]);
      const cx = [7.3, 14.5, 21.8][k], cz = [-1.2, 1.8, -1.2][k]; two(cam, lt, cx, 4.0, cz, { dist: 13, push: 0.8, dx: 0.5 }); }; },
  // 59 "I kept the lake. And the whale."
  //   Blocking: Felix lounging on the thwart of the rowboat in his front-yard pond, hands behind his head… then a lazy wave at the whale, who spouts back (chill). Lighthouse behind. Camera: wide from the sidewalk, slow push; the water sparkles.
  (S, cam) => { const E = lane(S, 7, 'day'); const W = whaleAt(S, 0.35, -0.9); const bz = E.boat.position, br = E.boat.rotation.y; const F = felix(S, 'chill', [bz.x - 1.4 * Math.sin(br), 0, bz.z - 1.4 * Math.cos(br)], br / D);
    return (t, dur) => { E.update(t); W.update(t, { spout: 0.6 + sm(t, dur * 0.5, dur * 0.7) * 0.8 }); sitOn(F, bz.y + 0.95); F.setFace(t > dur * 0.5 ? 'happy' : 'chill'); F.pose(ps(idle(t), { rLeg: 82, lLeg: 82, lean: -12 }, hit([[dur * 0.35, {}], [dur * 0.55, { lUp: 130, turn: 40 }]], t), t > dur * 0.55 ? { lFwd: Math.sin(t * 9) * 12 } : {}));
      camPath(cam, sm(t, 0, dur), [-6.2, 3.9, 14], [-6.6, 3.7, 12.6], [-7.6, 3.1, -2.4], [-7.6, 3.1, -2.4], 24); }; },
  // 60 "Mrs. Plum comes over to feed him."
  //   Blocking: reverse from the lake: Mrs. Plum on the sidewalk lobs a muffin underarm; it arcs over the water; the whale (back to us, bow on its head) rises to catch it and spouts; she claps (haha). Camera: over the whale toward her, the street behind.
  (S, cam) => { const E = lane(S, 7, 'day'); const W = whaleAt(S, 0.35, 0.05); const P = plum(S, 'cheerful', [-4.4, 0, 3.8], 180); const m = muffin29(S, 1.6);
    return (t, dur) => { E.update(t); const tt = dur * 0.3, tl = tt + 0.7; const u = clamp01((t - tt) / (tl - tt)); W.update(t, { spout: sm(t, tl, tl + 0.3) * 1.4 }); W.root.position.y = 0.35 + sm(t, tt + 0.3, tl) * 0.7 - sm(t, tl + 0.2, tl + 0.8) * 0.5; W.root.rotation.x = -sm(t, tt + 0.3, tl) * 0.25 + sm(t, tl + 0.2, tl + 0.8) * 0.2;
      P.setFace(t > tl ? 'haha' : 'cheerful'); P.pose(ps(idle(t, 1, 2), anticipate(t, tt), t < tt ? hit([[0, { rFwd: 40 }], [tt - 0.1, { rFwd: -30, lean: 6 }]], t) : hit([[tt, { rFwd: -30 }], [tt + 0.2, { rFwd: 120, lean: -4 }], [tl, { rFwd: 40 }], [tl + 0.3, { rFwd: 80, lFwd: 80, rUp: -20, lUp: -20 }]], t)));
      if (t < tt) hold(m, P, 'R', [0, -0.1, 0]); else { const a = arc([-4.4, 3.4, 2.6], [WH[0], 2.0, WH[1] + 2.6], 3.2, u); m.position.set(...a); m.rotation.x = u * 6; m.visible = u < 1; }
      camPath(cam, sm(t, 0, dur), [-9.6, 6.0, -9.6], [-9.0, 5.6, -8.8], [-4.6, 3.0, 1], [-4.6, 3.0, 1], 28); }; },
  // 61 "Yesterday, a new family moved in next door."
  //   Blocking: the pink house on Felix's other side: a moving van at the kerb, a tower of cardboard boxes on the lawn, and a small kid with puffs tottering up the path under a box as big as she is. Camera: wide from the road, slow push; the van's side reads MOVERS.
  (S, cam) => { const E = lane(S, 7, 'day'); van(S, -31, 9.6); const K = kid(S, 'cheerful', [-30, 0, 4], 180); const bx = box(S, [1.5, 1.5, 1.5], [-30, 2, 3], std({ color: 0xc8a070 }), { r: 0.04, name: 'kidbox' }); allow(S, ['kid', 'kidbox']);
    [[-34.5, -1, 1.6, 0.2], [-34.3, -1.1, 1.3, -0.3, 1.6], [-36.4, -0.6, 1.4, 0.5], [-26.6, 1, 1.2, 0.9]].forEach(([x, z, s, ry, y = 0]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(s, s, s), std({ color: 0xc8a070 })); b.position.set(x, y + s / 2, z); b.rotation.y = ry; b.castShadow = true; S.add(b); });
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 256; const cx = cv.getContext('2d'); cx.fillStyle = '#d8362e'; cx.fillRect(0, 0, 512, 256); cx.fillStyle = '#fff'; cx.font = '900 170px Arial'; cx.textAlign = 'center'; cx.fillText('SOLD', 256, 185); const st = new THREE.CanvasTexture(cv); st.colorSpace = THREE.SRGBColorSpace;
    const sg = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.6, 0.12), [0, 1, 2, 3].map(() => std({ color: 0xd8362e })).concat([std({ color: 0xd8362e }), std({ map: st })])); sg.position.set(-26.8, 3.4, -2.6); sg.castShadow = true; S.add(sg); const po = new THREE.Mesh(new THREE.BoxGeometry(0.2, 3.4, 0.2), std({ color: 0xfbf6ea })); po.position.set(-26.8, 1.7, -2.5); S.add(po);
    return (t, dur) => { E.update(t); const z = lerp(4.6, -2.2, t / dur); place(K, -30.4 + Math.sin(t * 3) * 0.25, 0, z, 180); const w = walk(t, 1.2, 30); K.pose(ps(w, { rFwd: 66 - w.rFwd, lFwd: 66 - w.lFwd, rUp: -12, lUp: -12, lean: -8 })); bx.position.set(K.root.position.x, 2.35 + Math.abs(Math.sin(t * 9)) * 0.06, z - 1.05); bx.rotation.z = Math.sin(t * 3) * 0.08;
      camPath(cam, sm(t, 0, dur), [-28.6, 2.8, -9.4], [-28.9, 3.0, -8.6], [-30.2, 3.2, 1], [-30.2, 3.2, 0.4], 26); }; },
  // 62 "Their kid walked up, holding one cookie."
  //   Blocking: the kid marches along the sidewalk left-to-right, a single cookie held out in both hands like a crown on a cushion (classic smile). Felix, at his mailbox (right), turns, smiles… and sees the cookie (suspicious). Camera: low track at kid height.
  (S, cam) => { const E = lane(S, 7, 'day'); const K = kid(S, 'classic', [-17, 0, 4.4], 90); const ck = cookie29(S, 1.3);
    return (t, dur) => { E.update(t); const x = lerp(-17, -10.2, sm(t, -0.3, dur)); place(K, x, 0, 4.4, 90); const w = walk(t, 1.25, 30); K.pose(ps(w, { rFwd: 78 - w.rFwd, lFwd: 78 - w.lFwd, rUp: -14, lUp: -14, bob: Math.abs(Math.sin(t * 10)) * 0.1 })); const a = pinky(K, 'R'), b = pinky(K, 'L'); ck.position.set(a.x + 0.25, a.y + 0.15, (a.z + b.z) / 2); ck.rotation.y = Math.PI / 2;
      camPath(cam, sm(t, 0, dur), [-3.2, 2.9, 7.6], [-3.8, 2.8, 7.2], [x + 1.2, 2.9, 4.4], [x + 1.2, 2.9, 4.4], 30); }; },
  // 63 "Hi! We're new!"
  //   Blocking: close on the kid: gap-toothed grin, bouncing on her toes, lifting the cookie higher toward Felix (cheese, talking). Camera: front 3/4 close at her height, tiny push.
  (S, cam) => { const E = lane(S, 7, 'day'); const K = kid(S, 'cheese', [-10.2, 0, 4.4], 60), F = felix(S, 'suspicious', [-5.6, 0, 4.4], -60); const ck = cookie29(S, 1.3);
    return (t, dur) => { E.update(t); K.pose(ps(idle(t), talk(t), { rFwd: 96, lFwd: 96, rUp: -14, lUp: -14, nod: -14, bob: Math.abs(Math.sin(t * 8)) * 0.14 })); const a = pinky(K, 'R'), b = pinky(K, 'L'); ck.position.set(a.x + 0.25, a.y + 0.15, (a.z + b.z) / 2); ck.rotation.y = Math.PI / 3; F.pose(ps(idle(t), { nod: 14 }));
      faceCam(cam, sm(t, 0, dur), hd(K), 35, { dist: 5.2, lens: 36, side: 0, up: 0.0, push: 0.4 }); }; },
  // 64 "I looked at the cookie. I looked at my whale."
  //   Blocking: (a) Felix stares down at the cookie (bugeyes), a bead of dread; (b) his eyes slide to the pond: the whale, bow and all, looks straight back at him and slowly shakes its whole body "no". Camera: (a) close, high-ish, (b) low across the water at the whale's face.
  (S, cam) => { const E = lane(S, 7, 'day'); const K = kid(S, 'cheese', [-10.2, 0, 4.4], 60), F = felix(S, 'appalled', [-5.6, 0, 4.4], -60); const ck = cookie29(S, 1.3); const W = whaleAt(S, 0.6, 0.15);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.5]); const tc = dur * 0.5; E.update(t); W.update(t, { spout: 0 }); W.root.rotation.y = 0.15 + (t > tc ? Math.sin((t - tc) * 5.5) * 0.3 : 0); K.pose(ps(idle(t), { rFwd: 96, lFwd: 96, rUp: -14, lUp: -14, nod: -14 })); const a = pinky(K, 'R'), b = pinky(K, 'L'); ck.position.set(a.x + 0.25, a.y + 0.15, (a.z + b.z) / 2); ck.rotation.y = Math.PI / 2;
      F.setFace(t < tc * 0.7 ? 'appalled' : 'nervous'); F.pose(ps(idle(t, 0.4), track([[0, { nod: 20 }], [tc * 0.7, { nod: 20 }], [tc, { nod: 4, turn: -60 }]], t)));
      if (k === 0) faceCam(cam, lt, hd(F), -35, { dist: 6.2, lens: 38, side: 0, up: 0.3 }); else camPath(cam, lt, [-2.8, 2.4, 9.6], [-3.0, 2.3, 8.8], [WH[0], 1.1, WH[1] + 3.2], [WH[0], 1.1, WH[1] + 3.2], 34); }; },
  // 65 "Kid," I said. "Let's take a walk."
  //   Blocking: Felix crouches a little to her height, pastes on a huge smile (fakesmile, talking), points up the road toward the edge of town — and the two of them set off left-to-right, the kid skipping, cookie aloft; the whale spouts goodbye behind them. Camera: two-shot, then pulls back and up as they go.
  (S, cam) => { const E = lane(S, 7, 'day'); const K = kid(S, 'cheese', [-10.2, 0, 4.4], 60), F = felix(S, 'fakesmile', [-5.6, 0, 4.4], -60); const ck = cookie29(S, 1.3); const W = whaleAt(S, 0.35);
    return (t, dur) => { E.update(t); const tw = dur * 0.55; W.update(t, { spout: sm(t, tw, tw + 0.5) * 1.3 }); const dx = sm(t, tw, tw + 0.5) * 0.6 + Math.max(0, t - tw - 0.25) * 2.4;
      if (t < tw) { F.pose(ps(idle(t), talk(t), hit([[0, { bob: -0.1 }], [0.35, { bob: -0.3, lean: 10, nod: 10 }], [tw * 0.55, { bob: -0.3, lean: 10, lUp: 84, lFwd: 10, nod: 6 }]], t))); K.pose(ps(idle(t), { rFwd: 96, lFwd: 96, rUp: -14, lUp: -14, nod: -14 })); }
      else { place(F, -5.6 + dx * 0.87, 0, 4.4 + dx * 0.5, 60); F.setFace('softsmile'); F.pose(ps(walk(t, 1.0, 30), { turn: -34 })); place(K, -10.2 + dx * 1.1 * 0.87, 0, 4.4 + dx * 1.1 * 0.5, 60); const w = walk(t, 1.5, 32); K.pose(ps(w, { rFwd: 96 - w.rFwd, lFwd: 96 - w.lFwd, rUp: -14, lUp: -14, bob: Math.abs(Math.sin(t * 8)) * 0.2 })); }
      const a = pinky(K, 'R'), b = pinky(K, 'L'); ck.position.set((a.x + b.x) / 2 + 0.1, a.y + 0.15, (a.z + b.z) / 2 + 0.15); ck.rotation.y = Math.PI / 3;
      camPath(cam, sm(t, 0, dur), [-5.6, 3.4, 16.4], [-3.4, 4.8, 21], [-7.9, 3.4, 4.4], [-6.2, 3.4, 3.2], 26); }; },
];
