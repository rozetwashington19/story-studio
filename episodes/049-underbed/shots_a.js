// Episode 049 (I Checked Under My Monster's Bed) — lines 2–34: the rule, Ned + the broom, Morris, Brenda, Tiny, the ladder, the biggest monster alive.
import * as THREE from 'three';
import { idle, walk, D, camPath as C, seg, hit, talk, lookAt, anticipate, sitOn, SIT, burst44, dust44, arm49, broom49, cookies49, ladder49, monster } from '../../engine/kit.js';
import { ned, mk, ps, ramp, sm, lerp, lerp3, place, faceCam, hd, hw, hn, sml, shake, look, face, V, hold, lie, flip, CLIMB, FLAIL,
  NR, NOOK, UB, DEN, DEEP, sub, pick, morris, brenda, tinyM, big, mAnim, blanket, GIRL, BOY, DENT, N49, U49, DEN49, DEEP49 } from './common.js';

const PURPLE = 0x8a5ad8, GREEN = 0x4aa870, ORANGE = 0xf08a30, BLUE = 0x3a6ad8;   // one colour per monster, all episode
const BR = DEN49.brenda, TI = DEN49.tiny, DP = DEEP49;
const NEDQ = [0, DP.top, 46];                                                    // Ned's mark on the giant quilt
export const bangPose = (t, d, n = 3) => { const u = (t * n / d) % 1; return u < 0.35 ? -0.9 * (u / 0.35) : -0.9 + 0.9 * Math.min(1, (u - 0.35) / 0.12); };   // broom offset: wind down, snap up
export const bangHit = (t, d, n = 3) => { const out = []; for (let i = 0; i < n; i++) out.push((i + 0.47) * d / n); return out; };

export const SHOTS_A = [
  // 2 — In this world, there's a monster under every bed.
  //   Blocking: a girl's pink bedroom at night; she sleeps on her back; under the bed two warm eyes blink and a furry orange arm is ALREADY sliding out (frame 0),
  //   it reaches up and tugs her blanket straight, then gives a little wave. Camera: floor level, slow push toward the under-bed dark (lens 26).
  (S, cam) => { const E = NOOK(S, cam, 'pink'); const A = mk(S, GIRL, 'girl', 'sleeping', [0, 0, 0], 0, 0.75); lie(A, 0.9, 2.34, -3, 90); const R = arm49(S, 0xf0a050);
    return (t, d) => { E.update(t); A.pose({ rUp: 14, lUp: 10, bob: Math.sin(t * 1.5) * 0.04 }); const out = hn([[0, 0.5], [d * 0.3, 1]], t), wv = sm(t, d * 0.55, d * 0.7);
      R.g.position.set(-1.6, 0.8 + wv * 0.5, -3.9 + out * 2.2); R.g.rotation.set(-0.25 - wv * 0.55, Math.sin(t * 11) * 0.3 * wv, 0); R.hand.rotation.z = Math.sin(t * 11) * 0.5 * wv;
      C(cam, t / d, [1.6, 1.5, 8.4], [1.0, 1.3, 6.4], [0, 1.6, -2.6], [-0.3, 1.5, -2.6], 26); }; },
  // 3 — Kids leave theirs cookies.
  //   Blocking: a boy's rocket bedroom; the boy in pajamas (left) sets his thumb up as a furry red arm shoots out from under the bed, pinches a cookie off the plate on the floor and whips back in.
  //   Camera: medium from the front-right, low; small push (lens 28).
  (S, cam) => { const E = NOOK(S, cam, 'blue'); const A = mk(S, BOY, 'boy', 'eager', [-2.3, 0, 1.0], 125, 0.78); const K = cookies49(S); K.g.position.set(0.6, 0, 0.3); const R = arm49(S, 0xe8604a);
    return (t, d) => { E.update(t); const t0 = d * 0.3, t1 = d * 0.55, out = t < t1 ? hn([[0.05, 0], [t0, 1]], t) : 1 - sm(t, t1, t1 + 0.25);
      R.g.position.set(0.6, 0.55, -4.2 + out * 2.2); R.g.rotation.x = 0.12; const grabbed = t > t0 + 0.08; K.c[3].visible = !grabbed || true; if (grabbed) { R.hand.getWorldPosition(K.c[3].position); K.g.worldToLocal(K.c[3].position); K.c[3].position.y += 0.25; }
      A.pose(ps(idle(t), hit([[t0, { rUp: 0, rFwd: 0 }], [t0 + 0.35, { rFwd: 95, rUp: 10 }]], t), { lean: 10, nod: 12 }, look(lookAt(A, [0.6, 0.5, 0]), 0.6))); face(A, t, [[0, 'eager'], [t0 + 0.2, 'cheese']]);
      C(cam, t / d, [3.8, 2.9, 10.4], [3.2, 2.7, 9.0], [-0.8, 2.0, -1], [-0.8, 1.9, -1], 26); }; },
  // 4 — My dentist's monster flosses.
  //   Blocking: the dentist's mint bedroom; the dentist asleep in bed (glasses on); on the rug in front of the bed a small mint monster sits flossing its two fangs, elbows out, very thorough.
  //   Camera: medium close on the monster, 3/4 from its left; push (lens 32).
  (S, cam) => { const E = NOOK(S, cam, 'mint'); E.eyes.g.visible = false; const A = mk(S, DENT, 'dentist', 'sleeping', [0, 0, 0], 0); lie(A, 2.0, 2.45, -3, 90); const m = monster(S, { name: 'flosser', col: 0x6ad0a8, belly: 0xd8fff0, size: 0.75, seed: 4 }); m.root.position.set(1.0, 0, 0.6); m.root.rotation.y = -12 * D;
    const fl = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.8, 5), new THREE.MeshBasicMaterial({ color: 0xffffff })); fl.rotation.z = Math.PI / 2; fl.position.set(0, 1.5, 1.56); m.body.add(fl);
    return (t, d) => { E.update(t); A.pose({ rUp: 12, lUp: 12, bob: Math.sin(t * 1.5) * 0.04 }); m.look(V(2.2, 2.0, 6)); m.animate(t, 'idle'); const s = Math.sin(t * 9); m.arms[0].rotation.set(-1.2 + s * 0.12, 0, 0.3); m.arms[1].rotation.set(-1.2 - s * 0.12, 0, -0.3); fl.rotation.z = Math.PI / 2 + s * 0.14; fl.position.x = s * 0.1; m.body.rotation.z = s * 0.03;
      C(cam, t / d, [4.2, 2.6, 9.4], [3.5, 2.3, 8.0], [0.9, 1.7, 0.2], [0.9, 1.65, 0.2], 28); }; },
  // 5 — I'm Ned. Mine cries. All night long.
  //   Blocking: Ned's bedroom at night. (a) top-down on Ned flat on his back in the brass bed, eyes wide open, exhausted; he drags the pillow-side arm over his face.
  //   (b) cut to floor level: the dark under his bed, two lilac eyes blinking, tears dripping, the dark glowing purple. Camera: (a) high push (lens 34), (b) low drift (lens 38).
  (S, cam) => { const E = NR(S, cam); E.eyes.g.visible = true; const A = ned(S, 'exhausted', [0, 0, 0]); lie(A, ...N49.sleeper); const drops = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), new THREE.MeshBasicMaterial({ color: 0x9ad8ff })); S.add(m); return m; });
    return (t, d) => { E.update(t); E.swing(Math.sin(t * 1.3) * 0.03); const [k, p] = seg(t, d, [0.55]); A.pose({ rUp: 16, lUp: hn([[0.5, 14], [1.0, 40]], t), lFwd: hn([[0.5, 0], [1.0, 60]], t), bob: Math.sin(t * 2) * 0.04, turn: Math.sin(t * 1.1) * 8 }); face(A, t, [[0, 'exhausted'], [d * 0.3, 'drowsy'], [d * 0.45, 'exhausted']]);
      drops.forEach((m, i) => { const u = (t * 1.4 + i / 3) % 1; m.position.set(N49.bed[0] - 0.4 + (i % 2 ? 0.34 : -0.34), 0.6 - u * 0.6, -1.66); m.visible = k === 1; });
      if (k === 0) C(cam, p, [-1.6, 8.0, -3.3], [-2.4, 7.8, -3.5], [-4.6, 3.1, -3.6], [-4.8, 3.1, -3.6], 32); else C(cam, p, [-1.2, 0.9, 4.6], [-2.2, 0.85, 3.2], [-3.1, 0.9, -1.7], [-3.15, 0.85, -1.7], 38); }; },
  // 6 — And my upstairs neighbor stomps till the lamp swings.
  //   Blocking: Ned sits up in bed and glares at the ceiling; three stomps: each one jolts the room (camera shake), drops plaster dust and sets the pendant lamp swinging wider.
  //   Camera: low from the foot of the room looking up at lamp + ceiling, Ned small on the left (lens 22).
  (S, cam) => { const E = NR(S, cam); const A = ned(S, 'grumpy', [N49.sit[0], 0, N49.sit[1]], 20); sitOn(A, N49.bedTop); const du = [0, 1, 2].map(() => dust44(S, 14, 0xd8dcec));
    return (t, d) => { E.update(t); const hits = [0.15, d * 0.4, d * 0.72]; let sw = 0; hits.forEach((h, i) => { if (t > h) sw += Math.exp(-(t - h) * 1.1) * 0.3 * Math.sin((t - h) * 6.5); du[i](t, [1 - i * 2.4, 7.4, -2 - i * 0.6], h, 2.2, 1.2); }); E.swing(sw); E.lampK(1 + sw * 1.2);
      A.pose(ps(idle(t), SIT, { nod: -28, turn: 14, rUp: 10, lUp: 10 }, hits.map(h => anticipate(t, h + 0.25, -1.5)).reduce((a, b) => ps(a, b), {}))); face(A, t, [[0, 'grumpy'], [hits[1], 'wince'], [hits[1] + 0.35, 'furious']]);
      C(cam, t / d, [4.6, 1.7, 6.2], [4.0, 2.0, 5.2], [0.4, 5.6, -2.4], [0.2, 5.9, -2.4], 22); hits.forEach(h => shake(cam, t, h, 1.3, 0.5)); }; },
  // 7 — So every night, I bang the ceiling with a broom.
  //   Blocking: Ned stands on his bed in pajamas ramming a broom handle into the ceiling, three bangs, shouting; the QUIET PLEASE note taped to the hatch right above him (the plant).
  //   Camera: low 3/4 from the right, tilting up with the broom (lens 26).
  (S, cam) => { const E = NR(S, cam); const A = ned(S, 'furious', [-0.7, N49.bedTop, -3.5], 25); const B = broom49(S); const du = dust44(S, 12, 0xd8dcec);
    return (t, d) => { E.update(t); const o = bangPose(t, d, 3), hs = bangHit(t, d, 3); A.pose(ps(idle(t), { rFwd: 70 + o * 22, lFwd: 82 + o * 22, rUp: -8, lUp: -8, nod: -24, bob: o * 0.22, lean: -4 }, talk(t, 0.7))); face(A, t, [[0, 'furious'], [d * 0.6, 'scold']]);
      B.position.set(-0.45, 3.4 + N49.bedTop - 2.6 + o, -2.35); B.rotation.set(0.05, 0, 0.04); hs.forEach(h => { if (Math.abs(t - h - 0.3) < 0.3) du(t, [-0.5, 7.6, -2.4], h, 1.6, 0.6); }); E.swing(Math.sin(t * 5) * 0.06);
      C(cam, t / d, [4.2, 3.0, 5.0], [3.4, 3.3, 4.0], [-1.2, 6.0, -3.2], [-1.3, 6.4, -3.2], 26); hs.forEach(h => shake(cam, t, h, 0.9, 0.35)); }; },
  // 8 — One night, I'd had enough. I looked under the bed.
  //   Blocking: (a) Ned bolts upright in bed, jaw set — 3/4 close-up. (b) UNDER the bed looking out at the lit room: Ned's upside-down head drops into the opening, sleep mask dangling, one eyebrow up.
  //   Camera: (a) push on his face (lens 36); (b) from deep under the bed, slow push toward the opening (lens 30).
  (S, cam) => { const R = sub(S, cam, (g, c) => NR(g, c), { far: 200 }), U = sub(S, cam, (g, c) => UB(g, c), { far: 300 }); const A = ned(R.g, 'drowsy', [N49.sit[0], 0, N49.sit[1]], 10); sitOn(A, N49.bedTop); const A2 = ned(U.g, 'suspicious', [0, 0, 0]);
    return (t, d) => { const [k, p] = seg(t, d, [0.47]); pick([R, U], k); R.E.update(t); U.E.update(t); A.pose(ps(idle(t), SIT, hit([[0, { lean: -30, nod: -20 }], [0.3, { lean: 6, nod: 4 }]], t), { rUp: 12, lUp: 12 })); face(A, t, [[0, 'drowsy'], [0.25, 'stern']]);
      const tt = (t - d * 0.47); flip(A2, -1.5, 10.1 + (1 - hn([[0, 0], [0.4, 1]], tt)) * 2.6, U49.open - 0.7); A2.pose({ rUp: 150, lUp: 150, turn: Math.sin(t * 1.4) * 14, tilt: Math.sin(t * 2.2) * 4 }); face(A2, t, [[0, 'suspicious'], [d * 0.8, 'eyebrow']]);
      if (k === 0) faceCam(cam, p, hd(A), 10, { dist: 6.6, lens: 36, side: 0.9, look: -0.2 }); else C(cam, p, [0.5, 2.4, 3.2], [0, 2.8, 1.2], [-1.4, 4.9, -9.6], [-1.5, 5.1, -9.6], 30); }; },
  // 9 — A little purple monster. In pajamas. Shaking.
  //   Blocking: under the bed. Morris — small, purple, striped pajamas + nightcap — sits on his tiny bed with his arms over his head, trembling, tears rolling; Ned's upside-down head hangs in the opening behind (soft).
  //   Camera: push from a medium to a close-up on Morris (lens 36), his mushroom night-light warming him from the left.
  (S, cam) => { const U = UB(S, cam); const m = morris(S); const A = ned(S, 'eyebrow', [0, 0, 0]); flip(A, -3.2, 10.1, U49.open - 0.7);
    return (t, d) => { U.update(t); mAnim(m, t, 'scared', 0.035); m.tears(t, 1); m.look(V(-3.2, 5.4, -9.6)); m.mouthK(0.7 + Math.sin(t * 16) * 0.2); A.pose({ rUp: 150, lUp: 150, turn: 22, tilt: Math.sin(t * 2) * 3 }); face(A, t, [[0, 'eyebrow'], [d * 0.5, 'confused']]);
      C(cam, t / d, [1.8, 4.6, 8.0], [2.9, 4.0, 5.4], [3.3, 2.2, -2.6], [3.4, 2.3, -2.6], 34); }; },
  // 10 — "Morris. Why are you crying?"
  //   Blocking: close on Ned's upside-down face in the opening, the lit bedroom glowing behind him; he talks (deadpan, tired), then tilts his head.
  //   Camera: slow push, slightly below his face looking up (lens 40).
  (S, cam) => { const U = UB(S, cam); const A = ned(S, 'unimpressed', [0, 0, 0]); flip(A, -1.5, 10.1, U49.open - 0.7); S.userData.faceFill = 1.5;
    return (t, d) => { U.update(t); A.pose(ps({ rUp: 150, lUp: 150, turn: -10 }, talk(t, 0.9), hit([[d * 0.55, { tilt: 0 }], [d * 0.8, { tilt: 12 }]], t))); face(A, t, [[0, 'unimpressed'], [d * 0.55, 'eyebrow']]);
      C(cam, t / d, [-0.3, 4.6, -3.2], [-0.6, 4.8, -4.2], [-1.5, 5.45, -9.6], [-1.5, 5.5, -9.6], 40); }; },
  // 11 — "There's a monster under MY bed."
  //   Blocking: close on Morris on his bed: he lowers his arms, sniffs, and points straight down at his own mattress with one hand, eyes huge, looking up at Ned.
  //   Camera: 3/4 close-up from his left (lens 40), tiny push.
  (S, cam) => { const U = UB(S, cam); const m = morris(S, U49.morris, -14);
    return (t, d) => { U.update(t); mAnim(m, t, 'idle', 0.02); m.tears(t, 0.8); m.talk(t, 1); m.look(V(-1.5, 5.4, -9.6)); const pt = hn([[d * 0.35, 0], [d * 0.55, 1]], t); m.arm(0, 0.35 + Math.sin(t * 20) * 0.04); m.arm(1, 0.3 - pt * 0.15, -pt * 0.5); m.body.rotation.x = -0.08 + pt * 0.14;
      C(cam, t / d, [1.0, 3.8, 5.6], [1.6, 3.6, 4.6], [3.4, 2.2, -2.5], [3.4, 2.25, -2.5], 36); }; },
  // 12 — He had a tiny bed down there. With a trapdoor under it.
  //   Blocking: wide under the bed. Ned has crawled in (left, hunched under the slats); Morris hops off and shoves his little bed aside (beat at 35%); the trapdoor under it rattles and cracks open: GREEN light.
  //   Camera: wide from the front-left, push toward the trapdoor (lens 24).
  (S, cam) => { const U = UB(S, cam); const m = morris(S, [0.2, 0, -2.2], 70); const A = ned(S, 'confused', [-1.2, 0, 4.6], 168);
    return (t, d) => { U.update(t); const t0 = d * 0.3, k = hn([[t0, 0], [t0 + 0.5, 1]], t), tk = sm(t, t0 + 0.5, d) * 0.22 + (t > t0 + 0.5 ? Math.abs(Math.sin(t * 13)) * 0.03 : 0); U.slide(k); U.trap(tk);
      m.base[0] = 0.2 + k * 0.4; mAnim(m, t, k > 0.02 && k < 0.98 ? 'chase' : 'idle'); m.look(V(3.4, 0, -2.2)); if (k < 0.98) { m.arm(0, 0.2, -1.3); m.arm(1, 0.2, -1.3); }
      A.pose(ps(idle(t), { lean: 16, nod: 8, rLeg: 30, lLeg: -10, bob: -0.5 }, look(lookAt(A, [3.4, 0.5, -2.2]), 0.7), hit([[t0 + 0.5, { rUp: 0 }], [t0 + 0.9, { rUp: 34, lUp: 30 }]], t))); face(A, t, [[0, 'confused'], [t0 + 0.6, 'whoa']]);
      C(cam, t / d, [2.9, 4.6, 12.0], [2.6, 4.2, 10.6], [2.2, 1.6, -1.6], [2.8, 1.2, -2], 24); }; },
  // 13 — "Fine. I'll go look."
  //   Blocking: Ned (left, ducking a little under the slats) sighs, then rolls his shoulders and points a thumb at himself; Morris (right) looks up at him, hopeful, hands together.
  //   Camera: 3/4 medium close on Ned from his right, Morris soft on the frame edge (lens 34).
  (S, cam) => { const U = UB(S, cam); U.slide(1); U.trap(0.22); const A = ned(S, 'unimpressed', [-3.6, 0, 0.4], 38); const m = morris(S, [0.4, 0, -0.6], -50);
    return (t, d) => { U.update(t); mAnim(m, t, 'idle'); m.look(V(...hd(A))); m.arm(0, 0.2, -1.0); m.arm(1, 0.2, -1.0);
      A.pose(ps(idle(t), { nod: 6 }, talk(t, 0.8), hit([[0, { bob: 0, lean: 8, nod: 14 }], [d * 0.35, { bob: 0, lean: 0, nod: 2 }], [d * 0.55, { rFwd: 30, rUp: 60, lean: -3 }]], t), look(lookAt(A, [0.4, 2.6, -0.6]), 0.5))); face(A, t, [[0, 'eyeroll'], [d * 0.4, 'determined']]);
      faceCam(cam, t / d, hd(A), 38, { dist: 6.8, lens: 34, side: -0.9, look: -0.3 }); }; },
  // 14 — So I climbed down, under my monster's bed.
  //   Blocking: high angle on the open trapdoor (green glow): Ned lowers himself in backwards, hands on the rim, takes one last look up, and sinks out of sight; Morris waves both arms from the left.
  //   Camera: looking down from the slats, slow push into the glow (lens 26).
  (S, cam) => { const U = UB(S, cam); U.slide(1); const A = ned(S, 'nervous', [U49.bed[0], 0, U49.bed[1]], 0); const m = morris(S, [-1.2, 0, -1.6], 60);
    return (t, d) => { U.update(t); U.trap(hn([[0, 0.5], [0.35, 1]], t)); const y = -sml([[0.15, 1.4], [d * 0.95, 6.2]], t); A.root.position.y = y; A.pose(ps(CLIMB(t * 1.2, 0.7), { nod: -22 + sm(t, d * 0.5, d * 0.8) * 30 })); face(A, t, [[0, 'nervous'], [d * 0.45, 'determined']]);
      mAnim(m, t, 'wave'); m.look(V(3.4, 1, -2.2)); C(cam, t / d, [2.6, 6.2, 5.4], [3.0, 5.6, 3.6], [3.2, 0.8, -2.0], [3.4, 0.2, -2.2], 26); }; },
  // 15 — His monster was the size of a van.
  //   Blocking: Brenda's cave bedroom. Ned (foreground right, 3/4 from behind) steps off a ladder and looks up: on the big green bed a van-sized lump under a quilt, trembling.
  //   Camera: low over Ned's shoulder, tilting up to the lump (lens 24) — scale.
  (S, cam) => { const E = DEN(S, cam, 'brenda'); const m = brenda(S); const Q = blanket(S); const A = ned(S, 'whoa', [3.2, 0, 15.5], 168); const L = ladder49(S, 16); L.position.set(7.5, 16, 14.5); L.rotation.y = 0.3;
    return (t, d) => { E.update(t); mAnim(m, t, 'scared', 0.03); Q.set(0, t, 1); A.pose(ps(idle(t), hit([[0, { nod: 0, lean: 6 }], [d * 0.4, { nod: -24, lean: -6, rUp: 18, lUp: 18 }]], t))); face(A, t, [[0, 'confused'], [d * 0.4, 'whoa']]);
      C(cam, t / d, [6.8, 5.0, 24.6], [5.8, 5.8, 23], [0.4, 5.8, -3], [0, 7.0, -5], 24); }; },
  // 16 — Her name was Brenda. She was hiding under a blanket.
  //   Blocking: the quilt lifts like a hood: three worried eyes and a row of pink curlers peek out, the BRENDA plate on the footboard below; she ducks back, then peeks again.
  //   Camera: medium on the bed from the front, starts on the BRENDA plate and rises to her eyes (lens 30).
  (S, cam) => { const E = DEN(S, cam, 'brenda'); const m = brenda(S); const Q = blanket(S);
    return (t, d) => { E.update(t); mAnim(m, t, 'idle', 0.03); m.look(V(2, 3, 14)); const up = hn([[d * 0.2, 0], [d * 0.42, 1], [d * 0.6, 1], [d * 0.7, 0.35], [d * 0.88, 1]], t); Q.set(up, t, 1 - up); m.arm(0, 0.5, -0.4); m.arm(1, 0.5, -0.4); m.mouthK(0.5);
      C(cam, t / d, [1.4, 3.4, 20.5], [0.9, 7.2, 12.5], [0, 2.6, 7.8], [0, 8.0, -5], 30); }; },
  // 17 — "Let me guess. Under your bed?"
  //   Blocking: reverse on Ned at the foot of her bed: flat face, he points one finger straight down at the floor.
  //   Camera: 3/4 close from the bed side (lens 36), slow push.
  (S, cam) => { const E = DEN(S, cam, 'brenda'); const A = ned(S, 'flat', [3.2, 0, 15.5], 190);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), talk(t, 0.9), { nod: -12 }, hit([[d * 0.4, { rFwd: 0, rUp: 0 }], [d * 0.6, { rFwd: 28, rUp: 6, nod: 6 }]], t))); face(A, t, [[0, 'flat'], [d * 0.45, 'eyebrow']]);
      faceCam(cam, t / d, hd(A), 190, { dist: 5.7, lens: 34, side: 0.8, up: 1.0, look: -0.2 }); }; },
  // 18 — She nodded so hard the room shook.
  //   Blocking: Brenda under her quilt hood nods three huge nods — each one slams the bed, shakes the cave (camera shake, dust from the stalactites); Ned in the foreground windmills for balance.
  //   Camera: medium wide from behind Ned's right (lens 24), shaking on every nod.
  (S, cam) => { const E = DEN(S, cam, 'brenda'); const m = brenda(S); const Q = blanket(S); const A = ned(S, 'whoa', [-3.4, 0, 14], 172); const du = [0, 1, 2].map(() => dust44(S, 16, 0x9ad8c8));
    return (t, d) => { E.update(t); const n = 3, u = (t * n / d) % 1, nod = Math.sin(Math.min(1, u / 0.5) * Math.PI), hs = [0, 1, 2].map(i => (i + 0.25) * d / n); mAnim(m, t, 'idle'); m.body.rotation.x = nod * 0.5; m.root.position.y = BR.root[1] - nod * 0.35; Q.set(1, t, 0); Q.piv.rotation.x = -0.62 + nod * 0.4; m.look(V(-3.4, 4, 14));
      hs.forEach((h, i) => du[i](t, [-6 + i * 6, 11, 2 + i * 2], h, 5, 1.0)); const wob = hs.reduce((a, h) => a + (t > h ? Math.exp(-(t - h) * 5) : 0), 0);
      A.pose(ps(idle(t), { rUp: 60 + Math.sin(t * 14) * 40 * wob, lUp: 60 - Math.sin(t * 14) * 40 * wob, bodyTilt: Math.sin(t * 12) * 8 * wob, rLeg: wob * 14, lean: -6 })); face(A, t, [[0, 'whoa'], [hs[1], 'terror']]);
      C(cam, t / d, [-0.6, 5.6, 24.5], [-1.0, 6.0, 22.8], [-0.6, 6.6, -2], [-0.4, 7.0, -4], 24); hs.forEach(h => shake(cam, t, h, 2.2, 0.5)); }; },
  // 19 — So down I went. Again.
  //   Blocking: Brenda's floor hatch is open (amber glow — Tiny's colour); Ned gives her a tired two-finger salute, hops, and drops in; Brenda, hood up, waves a slow goodbye behind him.
  //   Camera: low from the front, hatch in the foreground (lens 28).
  (S, cam) => { const E = DEN(S, cam, 'brenda'); E.trap(1); const m = brenda(S); const Q = blanket(S); const A = ned(S, 'unimpressed', [BR.trap[0], 0, BR.trap[1]], 10);
    return (t, d) => { E.update(t); mAnim(m, t, 'wave'); Q.set(1, t, 0); m.look(V(0, 2, 9.5)); const t0 = d * 0.45; A.root.position.y = t < t0 ? 0 : (t - t0) * 3.2 - 22 * (t - t0) * (t - t0);
      A.pose(ps(idle(t), anticipate(t, t0, 2), hit([[0, { rFwd: 0, rUp: 0 }], [d * 0.22, { rFwd: 60, rUp: 96 }], [t0, { rFwd: 0, rUp: 20, lUp: 20 }]], t), t > t0 ? { rUp: 150, lUp: 150 } : {})); face(A, t, [[0, 'unimpressed'], [t0, 'nervous']]);
      C(cam, t / d, [3.8, 2.0, 18.6], [3.2, 2.3, 17.2], [0, 3.0, 8], [0, 2.4, 8.5], 28); }; },
  // 20 — The next one was as big as a house.
  //   Blocking: Tiny's cave: a huge amber bedroom. Ned, tiny at the bottom of frame (from behind), cranes up at an orange one-eyed monster as tall as a house sitting in a bed like a barge, hugging himself, shaking.
  //   Camera: ground level behind Ned, tilting up and up (lens 20) — the low-angle scale shot.
  (S, cam) => { const E = DEN(S, cam, 'tiny'); const m = tinyM(S); const A = ned(S, 'whoa', [9, 0, 36], 170);
    return (t, d) => { E.update(t); mAnim(m, t, 'scared', 0.12); m.look(V(9, 4, 36)); A.pose(ps(idle(t), hit([[0, { nod: -6 }], [d * 0.5, { nod: -34, lean: -12, rUp: 24, lUp: 24 }]], t), { rLeg: -sm(t, d * 0.4, d * 0.7) * 16 })); face(A, t, [[0, 'whoa'], [d * 0.5, 'gasp']]);
      C(cam, t / d, [13, 3.0, 58], [12, 4.6, 54], [4, 9, 10], [0, 21, -18], 20); }; },
  // 21 — His name was Tiny.
  //   Blocking: the TINY plate on the footboard; rise to his face: one enormous eye blinks down, he gives the smallest wave with two fingers.
  //   Camera: starts on the plate, cranes up to the eye (lens 30).
  (S, cam) => { const E = DEN(S, cam, 'tiny'); const m = tinyM(S);
    return (t, d) => { E.update(t); mAnim(m, t, 'idle', 0.08); m.look(V(4, 12, 40)); m.arm(1, 0.3 + sm(t, d * 0.55, d * 0.75) * 1.5 + Math.sin(t * 12) * 0.12 * sm(t, d * 0.7, d * 0.8)); m.mouthK(0.45);
      const p = sm(t, d * 0.1, d * 0.75); C(cam, p, [3, 6.6, 36], [6, 17, 38], [0, 6.3, 15.5], [0, 24.5, -17], 30); }; },
  // 22 — His teddy bear was the size of a bus.
  //   Blocking: Ned (small, left) walks up to the teddy sitting against the wall — four times his height — and pokes its foot; the teddy's head tips slowly down toward him. He steps back.
  //   Camera: low wide from behind-right of Ned, teddy filling the frame (lens 22).
  (S, cam) => { const E = DEN(S, cam, 'tiny'); const A = ned(S, 'whoa', [-21, 0, 11], 215); const Td = E.teddy;
    return (t, d) => { E.update(t); const t0 = d * 0.4; Td.head.rotation.x = hn([[t0 + 0.1, 0], [t0 + 0.9, 0.42]], t, x => x * x * (3 - 2 * x)); Td.head.rotation.z = hn([[t0 + 0.1, 0], [t0 + 0.9, -0.22]], t, x => x * x * (3 - 2 * x));
      const back = sm(t, t0 + 0.5, t0 + 1.0); place(A, -21 + back * 1.4, 0, 11 + back * 2.6); A.pose(ps(idle(t), hit([[0, { rFwd: 0 }], [t0 - 0.12, { rFwd: 86, lean: 10 }], [t0 + 0.1, { rFwd: 50, lean: 4 }], [t0 + 0.7, { rFwd: 0, lean: -8, rUp: 20, lUp: 20 }]], t), { nod: -14 - back * 16 }, back > 0 && back < 1 ? walk(t, 9, 14) : {})); face(A, t, [[0, 'whoa'], [t0 + 0.5, 'nervous']]);
      C(cam, t / d, [-17, 1.8, 28], [-18.5, 2.4, 25.5], [-27, 8, 2], [-28, 10, 1], 22); }; },
  // 23 — It looked scared too.
  //   Blocking: close on the giant teddy's face, tipped down: its button eyes seem to stare at the floor; it trembles (the whole cave is trembling), one ear flops. Ned's head pops into the bottom of frame, looking up at it, then at the floor.
  //   Camera: low 3/4 close on the teddy's head, slow push (lens 32).
  (S, cam) => { const E = DEN(S, cam, 'tiny'); const A = ned(S, 'nervous', [-19.6, 0, 13.6], 215); const Td = E.teddy;
    return (t, d) => { E.update(t); Td.head.rotation.x = 0.42 + Math.sin(t * 34) * 0.012; Td.head.rotation.z = -0.22 + Math.sin(t * 29) * 0.012; Td.g.rotation.z = Math.sin(t * 31) * 0.006; Td.g.position.x = Math.sin(t * 38) * 0.05;
      A.pose(ps(idle(t), { nod: -30 }, hit([[d * 0.5, { nod: 0, turn: 0 }], [d * 0.75, { nod: 50, turn: -20 }]], t))); face(A, t, [[0, 'nervous'], [d * 0.55, 'worried']]);
      C(cam, t / d, [-20, 6.4, 20], [-21, 8, 17], [-28, 13.2, 1.6], [-28.2, 13.6, 1.4], 32); }; },
  // 24 — "It thumps down there," he whispered. "And it roars."
  //   Blocking: Tiny leans his whole house-sized body down over the footboard toward Ned and whispers behind one hand, eye darting to the floor on "thumps"; Ned (foreground, from behind) leans back.
  //   Camera: over Ned's shoulder, low, slow push up into the eye (lens 24).
  (S, cam) => { const E = DEN(S, cam, 'tiny'); const m = tinyM(S); const A = ned(S, 'nervous', [5, 0, 31], 176);
    return (t, d) => { E.update(t); mAnim(m, t, 'idle', 0.06); const ln = hn([[0, 0.1], [d * 0.25, 0.3]], t, x => x * x * (3 - 2 * x)); m.root.rotation.x = ln; m.talk(t, 0.7); m.look(t > d * 0.3 && t < d * 0.5 ? V(0, -10, 20) : V(5, 5, 31)); m.arm(1, 2.0, -0.6); m.arm(0, 0.3);
      A.pose(ps(idle(t), { nod: -30, lean: -8 - ln * 14, rUp: 16, lUp: 16 })); C(cam, t / d, [9.5, 5.6, 42], [8.5, 6.6, 39.5], [1, 16, 2], [0.5, 18.5, -2], 24); }; },
  // 25 — He lifted his whole bed with one finger.
  //   Blocking: Tiny stands beside his bed (right) and tips the entire bed up on its side with one arm, like a book cover; underneath: a trapdoor, BLUE light pouring up. Ned (foreground) throws his arms out.
  //   Camera: low wide from the front-right, small push (lens 22). Anticipation dip, then overshoot on the lift.
  (S, cam) => { const E = DEN(S, cam, 'tiny'); const m = tinyM(S, [20.5, 0, -15], -12); const A = ned(S, 'confused', [5, 0, 34], 172);
    return (t, d) => { E.update(t); const t0 = d * 0.3, k = hn([[t0, 0], [t0 + 0.7, 1]], t); E.lift(k); E.trap(sm(t, t0 + 0.2, t0 + 0.9)); mAnim(m, t, 'idle'); m.root.position.y = -Math.sin(ramp(t, t0 - 0.3, t0) * Math.PI) * 1.2; m.arm(0, 0.5 + k * 1.15); m.look(V(5, 0, -3));
      A.pose(ps(idle(t), hit([[t0 + 0.2, { rUp: 10, lUp: 10 }], [t0 + 0.6, { rUp: 110, lUp: 110, lean: -10, nod: -16 }]], t))); face(A, t, [[0, 'confused'], [t0 + 0.4, 'bugeyes']]);
      C(cam, t / d, [13, 4.6, 56], [12, 6, 52], [9, 11, -6], [9, 12.5, -8], 22); shake(cam, t, t0 + 0.6, 3, 0.5); }; },
  // 26 — The ladder down took me an hour.
  //   Blocking: the bottom world: a cavern the size of a city, blue, glowing crystals. Ned, a speck on an endless ladder, climbs down toward a bed as big as a stadium; far below, something huge under its own storm cloud.
  //   Camera: high, looking steeply down past Ned to the bed (lens 24), descending with him — the tiny-figure-in-a-vast-space shot.
  (S, cam) => { const E = DEEP(S, cam); const m = big(S); const A = ned(S, 'exhausted', [3, 240, 75.2], 0);
    return (t, d) => { E.update(t); mAnim(m, t, 'scared', 0.5); const y = 246 - t * 4; A.root.position.y = y; A.pose(CLIMB(t * 1.6)); E.pillow.position.y = 70 + Math.sin(t * 30) * 0.4;
      C(cam, t / d, [26, y + 44, 124], [24, y + 38, 120], [3, y + 2, 76], [3, y, 76], 24); }; },
  // 27 — And at the bottom, there it was.
  //   Blocking: Ned steps off the ladder onto the quilt, turns round — and a shadow slides over him as he looks up; lightning flickers on his face: confused → gasp → terror.
  //   Camera: close-up from the bed side, slow push (lens 36); the cavern + crystals soft behind him.
  (S, cam) => { const E = DEEP(S, cam); const A = ned(S, 'exhausted', NEDQ, 60); const k0 = E.key.intensity;
    return (t, d) => { E.update(t); const tr = hn([[0, 60], [d * 0.3, 180]], t, x => x * x * (3 - 2 * x)); A.root.rotation.y = tr * D; E.key.intensity = k0 * (1 - 0.6 * sm(t, d * 0.25, d * 0.55)) + E.flash * 2;
      A.pose(ps(idle(t), hit([[d * 0.3, { nod: 0 }], [d * 0.55, { nod: -30, lean: -8, rUp: 14, lUp: 14 }]], t))); face(A, t, [[0, 'exhausted'], [d * 0.35, 'confused'], [d * 0.55, 'gasp'], [d * 0.8, 'terror']]);
      faceCam(cam, t / d, hd(A), 180, { dist: 7.4, lens: 36, side: 1.2, up: 0.9, push: 1.4, look: -0.2 }); }; },
  // 28 — A monster so big, it had its own weather.   (also the HOOK, from 0.6 s)
  //   Blocking: the reveal. From the quilt behind tiny Ned: the biggest monster alive sits up in bed, blue, horned, hugging a pillow the size of a building, shaking; a storm cloud circles its horns, raining on it, lightning.
  //   Camera: very low hero angle, tilting up and pushing in (lens 19); shake with the thunder.
  (S, cam) => { const E = DEEP(S, cam, { ladder: false }); const m = big(S); const A = ned(S, 'terror', [-3, DP.top, 66], 176);
    return (t, d) => { E.update(t); mAnim(m, t, 'idle', 0.7); m.arm(0, 0.35, -1.25); m.arm(1, 0.35, -1.25); m.look(V(-3, 60, 66)); m.blink(0); E.pillow.position.set(Math.sin(t * 43) * 0.7, 64 + Math.sin(t * 31) * 0.6, -4);
      A.pose(ps(idle(t), { nod: -34, lean: -12, rUp: 30 + Math.sin(t * 20) * 4, lUp: 30 - Math.sin(t * 20) * 4, rLeg: -10 }));
      C(cam, t / d, [4, 54.9, 86], [2.5, 55.4, 79], [0, 92, -30], [0, 104, -30], 19); if (E.flash > 0.5) shake(cam, t, t - 0.05, 2.5, 0.3); }; },
  // 29 — It was sixty stories tall.
  //   Blocking: the whole picture from the side: the stadium bed, the monster trembling in it under his cloud, the crescent night-light on its nightstand, and Ned — a dot on the quilt.
  //   Camera: far wide from the front-left, drifting right (lens 22).
  (S, cam) => { const E = DEEP(S, cam); const m = big(S); const A = ned(S, 'terror', NEDQ, 180);
    return (t, d) => { E.update(t); mAnim(m, t, 'idle', 0.7); m.arm(0, 0.35, -1.25); m.arm(1, 0.35, -1.25); m.look(V(0, 60, 46)); E.pillow.position.set(Math.sin(t * 43) * 0.7, 70, -4); A.pose(ps(idle(t), { nod: -34, rUp: 30, lUp: 30 }));
      C(cam, t / d, [-170, 74, 250], [-150, 80, 240], [10, 92, -20], [14, 96, -20], 22); }; },
  // 30 — And it was hiding behind a pillow.
  //   Blocking: close on the top of the pillow: two enormous eyes rise over it, look left, right, down at Ned — and duck again until only the horns show.
  //   Camera: head-on, slow push (lens 34).
  (S, cam) => { const E = DEEP(S, cam, { ladder: false }); const m = big(S);
    return (t, d) => { E.update(t); mAnim(m, t, 'idle', 0.4); m.arm(0, 0.35, -1.25); m.arm(1, 0.35, -1.25); const lk = t < d * 0.3 ? V(-200, 100, 200) : t < d * 0.55 ? V(200, 100, 200) : V(0, 50, 46); m.look(lk);
      const py = sml([[0, 76], [d * 0.2, 68], [d * 0.62, 68], [d * 0.85, 86]], t); E.pillow.position.set(Math.sin(t * 43) * 0.5, py, -4); C(cam, t / d, [6, 104, 122], [4, 106, 100], [0, 100, -25], [0, 101, -25], 34); }; },
  // 31 — "WHO'S THERE?"
  //   Blocking: the pillow drops, the mouth opens like a garage door: he bellows; the quilt ripples, Ned (foreground, from behind) leans into the blast, pajamas flapping.
  //   Camera: behind Ned looking up, hard shake through the shout (lens 24).
  (S, cam) => { const E = DEEP(S, cam); const m = big(S); const A = ned(S, 'terror', NEDQ, 178); const du = dust44(S, 30, 0xc8d8ff);
    return (t, d) => { E.update(t); mAnim(m, t, 'idle', 0.5); m.arm(0, 0.5, -1.0); m.arm(1, 0.5, -1.0); m.look(V(0, 60, 46)); const o = hn([[0, 0], [0.25, 1]], t); E.pillow.position.set(0, 70 - o * 24, -4); m.mouthK(0.5 + o * (0.75 + Math.sin(t * 14) * 0.15)); m.root.rotation.x = o * 0.12;
      du(t, [0, DP.top, 40], 0.2, 26, d); A.pose(ps(idle(t), { nod: -30, lean: 16 * o, rFwd: 50 * o, lFwd: 60 * o, rUp: 30, lUp: 30, rLeg: -18 * o, bodyTilt: Math.sin(t * 22) * 3 * o })); place(A, 0, DP.top, 46 + sm(t, 0.2, d) * 3);
      C(cam, t / d, [4, 57.5, 66], [3, 58, 62], [0, 88, -28], [0, 90, -28], 24); shake(cam, t, 0.15, 5, d); }; },
  // 32 — The wind blew me right off my feet.
  //   Blocking: Ned is lifted off the quilt and tumbles backwards across it, heels over head, a patchwork field streaking under him; he lands flat on his back and skids.
  //   Camera: side-on, tracking with the tumble (lens 28).
  (S, cam) => { const E = DEEP(S, cam); const A = ned(S, 'yell', [0, DP.top, 48], 180); A.root.rotation.order = 'YXZ'; const du = dust44(S, 22, 0xc8d8ff), du2 = dust44(S, 16, 0xc8d8ff);
    return (t, d) => { E.update(t); const p = sm(t, 0, d * 0.8), z = 48 + p * 22, land = d * 0.8; const spin = t < land ? -p * Math.PI * 2.5 : -Math.PI * 2.5; A.root.position.set(0, DP.top + Math.sin(p * Math.PI) * 4.5 + (t >= land ? 0.45 : 1.2 * (1 - p)), z); A.root.rotation.set(spin, Math.PI, 0);
      A.pose(t < land ? FLAIL(t) : { rUp: 70, lUp: 60, rLeg: 12, lLeg: -8 }); face(A, t, [[0, 'yell'], [land, 'dizzy']]); du(t, [0, DP.top, 50], 0, 9, 0.9); du2(t, [0, DP.top, 70], land, 6, 0.8);
      C(cam, t / d, [22, DP.top + 5, z - 4], [22, DP.top + 4, z - 2], [0, DP.top + 3, z - 1], [0, DP.top + 2, z], 28); shake(cam, t, land, 1.5, 0.4); }; },
  // 33 — "I'm Ned! I'm just checking under beds!"
  //   Blocking: the monster's point of view: Ned, tiny, on his back on the quilt, scrambles up on his elbows and waves both hands — don't shoot — shouting up.
  //   Camera: high angle looking down at him, push in (lens 34).
  (S, cam) => { const E = DEEP(S, cam); const A = ned(S, 'terror', [0, DP.top - 1.5, 70], 180);
    return (t, d) => { E.update(t); A.pose(ps(SIT, talk(t, 1), { lean: -18, nod: -30, rUp: 100 + Math.sin(t * 13) * 22, lUp: 100 - Math.sin(t * 13) * 22, rFwd: 30, lFwd: 30 })); face(A, t, [[0, 'terror'], [d * 0.35, 'nervous'], [d * 0.7, 'fakesmile']]);
      C(cam, t / d, [2.5, DP.top + 10.5, 56.5], [2, DP.top + 9, 59], [0, DP.top + 3.3, 69.6], [0, DP.top + 3.3, 69.6], 34); }; },
  // 34 — "Oh, thank goodness."
  //   Blocking: the giant sags with relief: pillow sinks into his lap, shoulders drop, eyes go soft and wet, a wobbly smile; the storm cloud thins.
  //   Camera: medium on his face from Ned's side, low, slow push (lens 30).
  (S, cam) => { const E = DEEP(S, cam, { ladder: false }); const m = big(S);
    return (t, d) => { E.update(t); E.rainK = 1 - sm(t, 0, d) * 0.6; mAnim(m, t, 'idle', 0.25 * (1 - sm(t, 0, d * 0.5))); m.arm(0, 0.3, -1.0); m.arm(1, 0.3, -1.0); m.look(V(0, 58, 70)); const o = sm(t, 0, d * 0.4); E.pillow.position.set(0, 50 - o * 6, -4); m.talk(t, 0.7); m.blink(0.25 * o); m.tears(t, sm(t, d * 0.5, d)); m.root.position.y = DP.root[1] - o * 2;
      C(cam, t / d, [26, 84, 96], [20, 88, 78], [0, 94, -28], [0, 95, -28], 30); }; },
];
