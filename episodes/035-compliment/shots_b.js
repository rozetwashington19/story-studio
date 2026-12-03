// Episode 035 (I Complimented the Sun) — lines 34–65: the gasp, the sun grows, the boiling pond, the insults, "something true", the marble, "you're fine", the pram, the review, Mum on the phone.
import * as THREE from 'three';
import { POSES, SIT, idle, walk, run, D, camPath as C, seg, hit, track, talk, lookAt, anticipate, pinky, std, humble35, HUM35, cake35, bouquet35, camera35, pram35, pie33, burst25, phone } from '../../engine/kit.js';
import { vince, olive, bea, norm, carl, pat, baby, mum, town, ps, ramp, sm, lerp, headOf, place, faceCam, hd, allow, hold, hn, lin, sml, shake, arc, look, face, two, clamp01, V, spots, mob } from './common.js';
import { G, cm, mid, hop, cam35, holdCam, guests, townBack, townFront, still, CAKE, bigCake, BABYP, gripSpire } from './shots_a.js';

const VP = [6, 0, 2], SUN = HUM35.sun;
// the front row of the town, standing just behind Vince and facing the sun
const row = (S, ry = 176, f = {}) => { const A = { O: olive(S, f.O || 'stern', [1.4, 0, 3.4], ry), T: town(S, 1, f.T || 'worried', [-3, 0, 6.8], ry), Ca: carl(S, f.Ca || 'frown', [-8.6, 0, 6.4], ry), P: pat(S, f.P || 'frown', [-15.4, 0, 6.8], ry), N: norm(S, f.N || 'worried', [10.8, 0, 6.4], ry), Mu: mum(S, f.Mu || 'worried', [16.2, 0, 6.8], ry), T0: town(S, 0, f.T0 || 'worried', [23, 0, 6.6], ry) }; A.all = [A.O, A.T, A.Ca, A.P, A.N, A.Mu, A.T0]; return A; };
// the sun's place and size in the sky: it swells upward and toward the middle as it grows
const sunAt = (E, r, wob = 0) => { const k = clamp01((r - 9) / 70); E.sun.set(lerp(SUN[0], 8, k), SUN[1] + Math.max(0, r - 9) * 0.5, SUN[2]); E.sun.size(r); };
const fist = (t, ph = 0) => ({ rUp: 150 + Math.sin(t * 11 + ph) * 16, rFwd: 20, nod: -26, bob: Math.abs(Math.sin(t * 5.5 + ph)) * 0.12 });
const shiver = (t, ph = 0) => ({ rFwd: 100, lFwd: 100, rUp: -34, lUp: -34, bob: Math.sin(t * 34 + ph) * 0.018, lean: 6, nod: 6 });
const snow = (S, n = 260) => { const p = new Float32Array(n * 3), s = []; for (let i = 0; i < n; i++) s.push([Math.sin(i * 12.9) * 30, (i * 0.37) % 1, Math.cos(i * 7.3) * 22, 1 + (i % 5) * 0.3]); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); const pts = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 0.16, transparent: true, opacity: 0.85, depthWrite: false })); pts.frustumCulled = false; S.add(pts);
  return (t, cx = 0, cz = 0) => { for (let i = 0; i < n; i++) { const [x, ph, z, v] = s[i]; p[i * 3] = cx + x + Math.sin(t * 0.8 + i) * 0.6; p[i * 3 + 1] = 16 - ((ph * 16 + t * 2.2 * v) % 16); p[i * 3 + 2] = cz + z; } g.attributes.position.needsUpdate = true; }; };

export const SHOTS_B = [
  // 34 — "The whole town gasped."
  //   Blocking: reverse wide on the town: the front row (Olive, Carl, Pat, Norm, the mum) and sixty people behind them all gasp at Vince's back — hands fly to mouths in a wave from the centre outward (staggered 0.1 s), Olive's jaw drops last.
  //   Camera: from the sun's side, low, tracking sideways, lens 22. Vince stays in the foreground right, back 3/4, camera still at his eye.
  (S, cam) => { const E = G(S, 'golden'); const Vn = vince(S, 'love', [VP[0], 0, VP[2]], 174); const cp = cam35(S); const Rw = row(S, 176, { O: 'stern', Ca: 'happy', P: 'happy', N: 'happy', Mu: 'happy', T: 'happy', T0: 'happy' }); const Gs = townBack(S, 90, 5);
    return (t, d) => { E.update(t); Vn.pose(ps(idle(t), { rFwd: hn([[0, 112], [d * 0.5, 112], [d * 0.8, 40]], t), rUp: -12, turn: hn([[0, 0], [d * 0.55, 0], [d * 0.85, 60]], t) })); face(Vn, t, [[0, 'love'], [d * 0.6, 'confused']]); holdCam(cp, Vn); cp.g.rotation.y = Math.PI;
      Rw.all.forEach((A, i) => { const t0 = 0.1 + Math.abs(A.root.position.x - 4) * 0.014, u = sm(t, t0, t0 + 0.16); A.pose(ps(idle(t, 1, i), { rFwd: u * 124, lFwd: u * 120, rUp: -u * 18, lUp: -u * 18, lean: -u * 7, bob: hop(t, t0, t0 + 0.25, 0.22) }, look(lookAt(A, hd(Vn)), 0.8))); face(A, t, [[0, A._f0 || (A._f0 = A._f)], [t0, A === Rw.O ? 'appalled' : i % 2 ? 'gasp' : 'stunned']]); });
      Gs.update(t, { to: [VP[0], VP[2]], fn: (i, tt, o, ph) => { const u = sm(tt, 0.12 + ph * 0.035, 0.34 + ph * 0.035); return { ...o, arms: u * 118, armL: u * 112, bob: 0, nod: 0, lean: -u * 6 }; } });
      C(cam, t / d, [0.5, 3.0, -7.4], [3.2, 3.2, -7.8], [5, 4.0, 5], [6, 4.0, 5], 22); }; },
  // 35 — "The sun had heard me."
  //   Blocking: the sun, low over the thatched roofs and the windmill: its sleepy calm face opens its eyes wide (shock), then looks pleased. Camera: long lens, slow push toward it, lens 50; rooftops in silhouette at the bottom.
  (S, cam) => { const E = G(S, 'golden'); S.userData.dof = false;
    return (t, d) => { E.update(t); sunAt(E, 9 + hop(t, d * 0.35, d * 0.55, 1.2)); E.sun.face(t < d * 0.35 ? 'calm' : t < d * 0.75 ? 'shock' : 'smile');
      C(cam, t / d, [6, 5, 26], [7, 5.4, 20], [SUN[0], SUN[1] - 3, SUN[2]], [SUN[0], SUN[1] - 2, SUN[2]], 50); }; },
  // 36 — "It blushed. Then it started to grow."
  //   Blocking: the sun's cheeks go pink (blush), a shy smile — then a delighted grin and it swells in three pulses, each bigger, rays spinning faster, the light on the roofs turning orange.
  //   Camera: same axis, pulling back as it grows, lens 44 → 30.
  (S, cam) => { const E = G(S, 'golden', 0.25); S.userData.dof = false; S.userData.creep = -1;
    return (t, d) => { E.update(t * 1.6); const g = d * 0.42, r = hn([[0, 9], [g, 9], [g + 0.35, 14], [g + 0.5, 13], [g + 0.85, 20], [g + 1.0, 19], [d, 28]], t); sunAt(E, r); E.sun.face(t < g - 0.1 ? 'blush' : 'grin'); E.sunL.intensity = 3.6 + sm(t, g, d) * 2.4;
      C(cam, t / d, [7, 5.2, 21], [6.4, 4.4, 26], [SUN[0], SUN[1] - 1, SUN[2]], [SUN[0] - 2, SUN[1] + 4, SUN[2]], 44, 30); }; },
  // 37 — "Soon it filled half the sky."  (also the HOOK, line 1)
  //   Blocking: scale shot. The sun is enormous — a grinning, blushing face filling the sky above the little thatched town; the whole wedding stands in silhouette in front of it with shadows reaching to the lens; Vince, foreground centre, lowers his camera and takes one step back.
  //   Camera: low and wide behind the crowd, slow crane up, lens 18.
  (S, cam) => { const E = G(S, 'golden', 0.7); S.userData.dof = false; const Vn = vince(S, 'terror', [VP[0], 0, 18.5], 176); const cp = cam35(S); const Rw = { all: [] }; const Gs = townFront(S, 90, 5); const bq = bouquet35(S), ck = cake35(S); bq.g.position.set(-2.4, 0.2, -4.6); bq.g.scale.setScalar(6.2); bigCake(ck, 4, 8.5);
    return (t, d) => { E.update(t * 1.5); sunAt(E, 56 + 8 * sm(t, 0, d) + Math.sin(t * 2.2) * 0.8); E.sun.face('grin'); Vn.root.position.z = 18.5 + sm(t, d * 0.3, d * 0.7) * 1.4; Vn.pose(ps(idle(t), { rFwd: hn([[0, 100], [d * 0.3, 30]], t), nod: -30, lean: -8, rUp: 20, lUp: 30 })); holdCam(cp, Vn); cp.g.rotation.y = Math.PI;
      Rw.all.forEach((A, i) => A.pose(ps(idle(t, 1, i), { nod: -30, rUp: i % 2 ? 80 : 0, rFwd: i % 2 ? 60 : 0, lean: -6 }))); Gs.update(t, { to: [8, -135], fn: (i, tt, o, ph) => ({ ...o, arms: i % 3 ? 0 : 130, armL: 0, nod: -30, bob: 0 }) });
      C(cam, t / d, [VP[0] - 2.4, 1.7, 28.4], [VP[0] - 1.8, 2.5, 27.6], [8, 11, -30], [8, 13.5, -30], 18); }; },
  // 38 — "The duck pond began to boil."
  //   Blocking: the pond in orange light: big bubbles rise and pop, steam pours off the water; the three ducks hop out over the stone rim one after another (staggered) and waddle off in a line, steaming, past the DUCKS (AVERAGE) sign.
  //   Camera: low at the water's edge, small pan with the ducks, lens 24.
  (S, cam) => { const E = G(S, 'golden', 0.8); const [px, pz] = HUM35.pond; const st = [0, 1, 2].map(i => burst25(S, 40, { col: 0xffffff, size: 0.7, opacity: 0.4, seed: 3 + i })); const bub = [...Array(14)].map((_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.3 + (i % 3) * 0.14, 10, 8), std({ color: 0xbfe4ff, transparent: true, opacity: 0.6, roughness: 0.1 })); S.add(m); return m; }); E.ducks.forEach(dk => { dk.userData.free = true; });
    return (t, d) => { E.update(t); sunAt(E, 64); E.sun.face('grin'); st.forEach((f, i) => f(t + i * 0.4, 0, [px - 2 + i * 2.2, 0.3, pz + (i - 1) * 2], { spread: 2.2, up: 5, life: 1.2, grav: -3, loop: 1.2 }));
      bub.forEach((m, i) => { const u = (t * (1.2 + (i % 4) * 0.3) + i * 0.37) % 1; m.position.set(px + Math.sin(i * 2.4) * 4.6, 0.1 + u * 0.5, pz + Math.cos(i * 1.7) * 4.2); m.scale.setScalar(u < 0.85 ? 0.4 + u : 1.4 * (1 - (u - 0.85) / 0.15)); });
      E.ducks.forEach((dk, i) => { const t0 = 0.25 + i * 0.32, u = clamp01((t - t0) / 0.5), w = Math.max(0, t - t0 - 0.5); dk.position.set(lerp(px - 3.2 + i * 0.5, px - 8.4, u) - w * 3.2, hop(u, 0, 1, 2.2) + (w > 0 ? Math.abs(Math.sin(w * 16)) * 0.22 : 0), pz + 4.6 + i * 0.3 + u * 2); dk.rotation.y = Math.PI; dk.rotation.z = Math.sin(t * 16 + i) * 0.16; dk.scale.setScalar(1.4); });
      C(cam, t / d, [px - 1, 4.2, pz + 17], [px - 3.4, 3.8, pz + 16.4], [px - 2, 1.2, pz + 1], [px - 4.4, 1.2, pz + 1.6], 24); }; },
  // 39 — "The giant baby put the steeple on like a sun hat."
  //   Blocking: the giant baby, squinting into the glare, lifts the spire in both fists (anticipate), plonks it on his head (hit — it sits crooked), pats it and grins. The huge sun glows behind him.
  //   Camera: low from the green, 3/4, lens 22, slow push.
  (S, cam) => { const E = G(S, 'golden', 0.8); allow(S, ['baby', '*']); const Bb = baby(S, 'wince', [BABYP[0], 0, BABYP[1]], 16, 4.6);
    return (t, d) => { E.update(t); sunAt(E, 64); const g = d * 0.42, on = sm(t, g, g + 0.2); Bb.pose(ps(idle(t, 0.5), anticipate(t, g, 2), { rUp: hn([[0, 60], [g - 0.2, 60], [g, 150], [g + 0.5, 150], [g + 0.8, 40]], t), lUp: hn([[0, 30], [g + 0.5, 30], [g + 0.75, 150]], t) + (t > g + 0.8 ? Math.sin(t * 12) * 8 : 0), nod: 6 })); face(Bb, t, [[0, 'wince'], [g + 0.25, 'chill'], [d * 0.8, 'cheese']]);
      if (on < 1) gripSpire(E, Bb, 0.04, t); if (on > 0) { const h = headOf(Bb), p = E.spire.position.clone(); E.spire.position.set(lerp(p.x, h.x, on), lerp(p.y, h.y + 2.6, on), lerp(p.z, h.z, on)); E.spire.rotation.set(0.08, 0, -0.16 * on + Math.sin(t * 9) * 0.02 * (1 - sm(t, g + 0.2, g + 0.8))); E.spire.scale.setScalar(0.9); }
      C(cam, t / d, [6, 2.4, 14], [5, 2.6, 12], [BABYP[0] + 1, 17, BABYP[1]], [BABYP[0] + 1, 19, BABYP[1]], 22); }; },
  // 40 — "The whole town screamed insults at the sky."
  //   Blocking: reverse on the town, all facing the sun (us): front row and a hundred behind shaking fists, pointing, yelling in staggered rhythm; Carl with both fists up, Pat shaking her rolling arm, Olive (tiny, front) bellowing through cupped hands.
  //   Camera: low dolly along the front row, red-orange sunlight on every face, lens 24.
  (S, cam) => { const E = G(S, 'golden', 0.85); const Rw = row(S, 178, { O: 'yell', Ca: 'rage', P: 'scold', N: 'furious', Mu: 'yell', T: 'scold', T0: 'rage' }); const Gs = townBack(S, 110, 5);
    return (t, d) => { E.update(t); Rw.all.forEach((A, i) => A.pose(ps(idle(t, 1, i), talk(t + i * 0.37, 1.3), A === Rw.O ? { rFwd: 124, lFwd: 124, rUp: 12, lUp: 12, nod: -30, bob: Math.abs(Math.sin(t * 6)) * 0.1 } : i % 2 ? fist(t, i) : { ...fist(t, i * 2), lUp: 140 + Math.cos(t * 10 + i) * 18 })));
      Gs.update(t, { to: [8, -135], arms: 150, hop: 0.3 }); C(cam, t / d, [-11, 2.3, -2.6], [-2, 2.5, -3.2], [-8, 4.2, 6.6], [1, 4.2, 6.6], 24); }; },
  // 41 — "Show-off!" "You're just a big lamp!"
  //   Blocking: (a) Carl, mohawk bristling, shakes a fist at the sky and yells; (b) Pat jabs a finger upward and tops him, delighted with herself; Carl nods at her.
  //   Camera: two reverse close-ups, lens 36, low angle.
  (S, cam) => { const E = G(S, 'golden', 0.85); const Ca = carl(S, 'rage', [-7.6, 0, 6.4], 172), P = pat(S, 'scold', [-12.4, 0, 6.8], 168); const Gs = townBack(S, 60, 5, { z0: 10, z1: 21 });
    return (t, d) => { const [k, q] = seg(t, d, [0.38]); E.update(t); Ca.pose(ps(idle(t), k === 0 ? talk(t, 1.3) : { turn: -40, nod: 6 + Math.max(0, Math.sin(t * 9)) * 8 }, k === 0 ? fist(t) : { rUp: 20 })); face(Ca, t, [[0, 'rage'], [d * 0.45, 'smug']]);
      P.pose(ps(idle(t, 1, 2), k ? talk(t, 1.3) : {}, { rFwd: 128 + (k ? Math.max(0, Math.sin(t * 10)) * 14 : 0), rUp: 4, nod: -24, lUp: 30 })); face(P, t, [[0, 'scold'], [d * 0.8, 'cocky']]); Gs.update(t, { to: [8, -135], arms: 150, hop: 0.3 });
      if (k === 0) faceCam(cam, q, hd(Ca), 172, { dist: 7, lens: 36, side: -0.7, up: -0.8, push: 0.8, look: 0.2 }); else faceCam(cam, q, hd(P), 168, { dist: 7, lens: 36, side: 0.8, up: -0.8, push: 0.8, look: 0.2 }); }; },
  // 42 — "Nothing. The sun only cared what I thought."
  //   Blocking: from behind Vince's shoulder (foreground left, dark against the glare): the gigantic sun ignores the yelling town and gazes down at him alone, blushing, its face swaying a little like someone smitten. He slowly points at himself: "me?"
  //   Camera: low over-the-shoulder, slow push, lens 22.
  (S, cam) => { const E = G(S, 'golden', 0.85); S.userData.dof = false; const Vn = vince(S, 'worried', [VP[0], 0, 15], 184); const cp = cam35(S);
    return (t, d) => { E.update(t); sunAt(E, 64); E.sun.face('blush'); E.sun.update(t, { wob: 0.012 }); Vn.pose(ps(idle(t), { nod: -28, rFwd: 30, lFwd: hn([[0, 0], [d * 0.5, 0], [d * 0.8, 110]], t), lUp: -26 })); holdCam(cp, Vn); cp.g.rotation.y = Math.PI;
      C(cam, t / d, [VP[0] + 2.2, 3.4, 23.6], [VP[0] + 1.9, 3.1, 22.4], [6.5, 12, -30], [6.5, 13, -30], 22); }; },
  // 43 — "Everybody turned around and looked at me."
  //   Blocking: reverse wide: Vince front and centre facing us; behind him every head in town drops from the sky to him in a wave, and the front row's arms come up to point at him, one after another. He glances left, right, and swallows.
  //   Camera: from the sun's side through the flower arch (foreground frame), slow push, lens 22.
  (S, cam) => { const E = G(S, 'golden', 0.85); const Vn = vince(S, 'worried', [-2, 0, VP[2]], 178); const cp = cam35(S); const Rw = { all: [olive(S, 'stern', [-5.6, 0, 6.6], 176), carl(S, 'frown', [-10.4, 0, 7], 172), norm(S, 'worried', [5.2, 0, 7], 184), mum(S, 'frown', [9.8, 0, 7.4], 186)] }; const Gs = townBack(S, 100, 5, { z0: 10, z1: 22 });
    return (t, d) => { E.update(t); Vn.pose(ps(idle(t), { rFwd: 30, turn: hn([[0, 0], [d * 0.35, -44], [d * 0.6, 44], [d * 0.85, 0]], t), bob: -hop(t, d * 0.82, d * 0.95, 0.08), rUp: 6, lUp: 6 })); face(Vn, t, [[0, 'worried'], [d * 0.35, 'nervous'], [d * 0.85, 'scared']]); holdCam(cp, Vn); E.key(-1.6, 4.6, -4.5, 1.2);
      Rw.all.forEach((A, i) => { const t0 = 0.1 + i * 0.16, u = sm(t, t0, t0 + 0.25); A.pose(ps(idle(t, 1, i), { nod: lerp(-28, 6, u), rFwd: hn([[0, 0], [t0 + 0.2, 0], [t0 + 0.45, 78]], t) }, look(lookAt(A, hd(Vn)), u))); });
      Gs.update(t, { to: [0, 2], fn: (i, tt, o, ph) => { const u = sm(tt, 0.1 + ph * 0.08, 0.4 + ph * 0.08); return { ...o, arms: 0, armL: 0, armR: u * 80 * (i % 3 ? 0 : 1), nod: lerp(-30, 4, u), bob: 0 }; } });
      C(cam, t / d, [-0.6, 3.6, -11.4], [-0.9, 3.7, -9.8], [-1.4, 4.0, 4], [-1.4, 4.0, 4], 22); }; },
  // 44 — "Sun," I said, "you're… very, um, bright?"
  //   Blocking: reverse close-up of Vince squinting up into the glare, one hand half raised like a polite wave; he hunts for an insult, eyes darting, and lands on "bright?" with a hopeful shrug.
  //   Camera: lens 36, slow push; the town soft behind him.
  (S, cam) => { const E = G(S, 'golden', 0.85); const Vn = vince(S, 'nervous', [VP[0], 0, VP[2]], 176); const Gs = townBack(S, 70, 5, { z0: 10, z1: 22 });
    return (t, d) => { E.update(t); Vn.pose(ps(idle(t), talk(t), { nod: -18, lUp: hn([[0, 0], [d * 0.12, 60]], t), lFwd: 40, turn: hn([[0, 0], [d * 0.4, 16], [d * 0.55, -14], [d * 0.7, 0]], t), rUp: hn([[0, 0], [d * 0.72, 0], [d * 0.88, 34]], t), tilt: hn([[0, 0], [d * 0.72, 0], [d * 0.88, 9]], t) })); face(Vn, t, [[0, 'nervous'], [d * 0.4, 'thinking'], [d * 0.72, 'fakesmile']]);
      Gs.update(t, { to: [VP[0], VP[2]], fn: still }); faceCam(cam, t / d, hd(Vn), 176, { dist: 7.4, lens: 36, side: 0.7, up: 0.6, push: 1.0, look: -0.1 }); }; },
  // 45 — "Bigger."
  //   Blocking: the sun, thrilled, swells again with a thump (overshoot) until its grin runs off both sides of the frame; the town's silhouettes duck.
  //   Camera: low wide behind the crowd, shake on the thump, lens 18.
  (S, cam) => { const E = G(S, 'golden', 1); S.userData.dof = false; const Gs = townFront(S, 90, 5); const Vn = vince(S, 'terror', [VP[0], 0, 18.5], 178);
    return (t0, d) => { E.update(t0 * 2); const t = t0 / d * 0.66; sunAt(E, hn([[0, 64], [0.1, 64], [0.42, 84], [0.62, 79]], t)); E.sun.face('grin'); Vn.pose(ps(idle(t), { nod: -30, lean: -10, rUp: 60, lUp: 60 })); Gs.update(t, { to: [8, -135], fn: (i, tt, o, ph) => ({ ...o, arms: 120 * sm(tt, 0.3, 0.5), armL: 110 * sm(tt, 0.3, 0.5), lean: -8, bob: -sm(tt, 0.3, 0.5) * 0.5, nod: -20 }) }); shake(cam, t, 0.38, 0.9);
      C(cam, t / d, [VP[0] - 2.2, 2.0, 28.4], [VP[0] - 2.0, 2.2, 27.9], [8, 12, -30], [8, 13, -30], 18); }; },
  // 46 — Granny Olive sighed. "Don't lie to it, dear."
  //   Blocking: reverse two-shot. Olive (left, tiny) lets her shoulders drop in a long sigh, shuffles a step closer and looks up at Vince; he looks down at her, sweating. She speaks gently for the first time.
  //   Camera: lens 28 two-shot, slow push; warm red light.
  (S, cam) => { const E = G(S, 'golden', 1); const Vn = vince(S, 'scared', [VP[0], 0, VP[2]], 190), O = olive(S, 'exhausted', [1.5, 0, 2.6], 160); const Gs = townBack(S, 70, 5, { z0: 10, z1: 22 });
    return (t, d) => { E.update(t); const s = d * 0.36; O.pose(ps(idle(t, 1, 4), t > s ? talk(t, 0.8) : {}, { bob: -hop(t, 0.1, s, 0.14), lean: hop(t, 0.1, s, 6), nod: lerp(10, -18, sm(t, s - 0.2, s + 0.1)) }, look(lookAt(O, hd(Vn)), sm(t, s - 0.2, s + 0.1) * 0.6))); face(O, t, [[0, 'exhausted'], [s, 'unimpressed'], [d * 0.75, 'stern']]);
      Vn.pose(ps(idle(t), { nod: 8, rUp: 10, lUp: 10 }, look(lookAt(Vn, hd(O)), 0.7))); face(Vn, t, [[0, 'scared'], [s + 0.3, 'nervous']]); Gs.update(t, { to: [VP[0], VP[2]], fn: still });
      C(cam, t / d, [4.9, 4.0, -11.6], [4.7, 3.9, -10.4], [3.75, 3.7, 2.4], [3.75, 3.7, 2.4], 22); }; },
  // 47 — "Just tell it something true."
  //   Blocking: close on Olive, lit red-gold: the scowl softens into the smallest smile; she taps her own chest twice, then points up at the sun. Camera: 3/4 reverse close-up, lens 38, slow push.
  (S, cam) => { const E = G(S, 'golden', 1); const O = olive(S, 'stern', [1.2, 0, 2.6], 150); const Gs = townBack(S, 50, 5, { z0: 11, z1: 22 }); E.key(0.5, 4, -3, 0.5);
    return (t, d) => { E.update(t); O.pose(ps(idle(t, 1, 4), talk(t, 0.8), { lFwd: hn([[0, 0], [d * 0.2, 112], [d * 0.55, 112], [d * 0.75, 40]], t) + (t > d * 0.2 && t < d * 0.55 ? Math.abs(Math.sin(t * 10)) * 8 : 0), lUp: -24, rUp: hn([[0, 0], [d * 0.6, 0], [d * 0.8, 136]], t), nod: -12 })); face(O, t, [[0, 'stern'], [d * 0.3, 'tinysmile'], [d * 0.34, 'softsmile']]);
      Gs.update(t, { to: [VP[0], VP[2]], fn: still }); faceCam(cam, t / d, hd(O), 150, { dist: 6.4, lens: 38, side: -0.8, up: 0.0, push: 0.9 }); }; },
  // 48 — "You're late every single winter."
  //   Blocking: reverse medium, low: Vince throws an arm up and points straight at the sun (anticipate + hit), leaning into it; the front row behind him go "ooooh" and nod.
  //   Camera: low angle, lens 26 — the first time he looks big.
  (S, cam) => { const E = G(S, 'golden', 1); const Vn = vince(S, 'stern', [VP[0], 0, VP[2]], 176); const Rw = row(S, 176, { O: 'stern', N: 'worried' }); const Gs = townBack(S, 80, 5, { z0: 10, z1: 22 });
    return (t, d) => { E.update(t); const p = 0.3; Vn.pose(ps(idle(t), talk(t, 1.2), anticipate(t, p, 1.6), hit([[0, { rFwd: 20 }], [p, { rFwd: 20 }], [p + 0.22, { rFwd: 136, rUp: 6, lean: 8 }]], t), { nod: -16, lUp: 24 })); face(Vn, t, [[0, 'stern'], [d * 0.6, 'scold']]);
      Rw.all.forEach((A, i) => { const t0 = d * 0.55 + i * 0.07; A.pose(ps(idle(t, 1, i), { nod: -16 + Math.max(0, Math.sin((t - t0) * 9)) * 12 * (t > t0 ? 1 : 0) })); face(A, t, [[0, A._f0 || (A._f0 = A._f)], [t0, i % 2 ? 'ooh' : 'whoa']]); }); Gs.update(t, { to: [VP[0], VP[2]], fn: still });
      C(cam, t / d, [VP[0] + 2.6, 2.0, VP[2] - 9.4], [VP[0] + 2.2, 1.9, VP[2] - 8.2], [VP[0], 4.2, VP[2]], [VP[0], 4.3, VP[2]], 26); }; },
  // 49 — "The sun flinched."
  //   Blocking: the giant face jolts as if slapped: shock, then a hurt squeeze of the eyes; it shudders and drops a size, rays stuttering.
  //   Camera: wide toward the sun over the town's heads, a small jolt, lens 20.
  (S, cam) => { const E = G(S, 'golden', 0.9); S.userData.dof = false; const Gs = townFront(S, 90, 5);
    return (t, d) => { E.update(t); sunAt(E, hn([[0, 79], [0.2, 79], [0.36, 66], [0.55, 70]], t)); E.sun.face(t < 0.2 ? 'grin' : t < 0.75 ? 'shock' : 'hurt'); E.sun.update(t, { wob: t > 0.2 && t < 0.9 ? 0.03 : 0 }); Gs.update(t, { to: [8, -135], fn: (i, tt, o) => ({ ...o, arms: 0, armL: 0, nod: -30, bob: 0 }) }); shake(cam, t, 0.2, 0.5);
      C(cam, t / d, [VP[0] - 2.2, 3.0, 28.4], [VP[0] - 2.0, 3.2, 27.6], [8, 14, -30], [8, 14.5, -30], 20); }; },
  // 50 — "You burned my nose on every holiday I ever had."
  //   Blocking: reverse close-up: Vince jabs a finger at his own nose, then flings the hand back up at the sun, years of grievance pouring out; behind him Norm rubs his own nose and nods.
  //   Camera: lens 34, handheld feel, slow push.
  (S, cam) => { const E = G(S, 'golden', 0.9); const Vn = vince(S, 'grumpy', [VP[0], 0, VP[2]], 176), N = norm(S, 'frown', [10.8, 0, 6.4], 180); const Gs = townBack(S, 70, 5, { z0: 10, z1: 22 });
    return (t, d) => { E.update(t); const a = d * 0.42; Vn.pose(ps(idle(t), talk(t, 1.2), { lFwd: hn([[0, 40], [0.25, 124], [a, 124], [a + 0.25, 136]], t), lUp: hn([[0, 0], [0.25, -22], [a, -22], [a + 0.25, 8]], t), nod: hn([[0, 0], [a, 0], [a + 0.25, -18]], t), lean: 5 })); face(Vn, t, [[0, 'grumpy'], [a, 'scold'], [d * 0.8, 'furious']]);
      N.pose(ps(idle(t, 1, 2), { rFwd: 122, rUp: -22, nod: Math.max(0, Math.sin(t * 7)) * 10 })); Gs.update(t, { to: [VP[0], VP[2]], fn: still }); faceCam(cam, t / d, hd(Vn), 176, { dist: 8.2, lens: 34, side: 0.9, up: -0.2, push: 1.2 }); }; },
  // 51 — "And I can't even look at you!"
  //   Blocking: (a) Vince throws his forearm over his eyes and twists away, shouting it. (b) the sun: the hurt face crumples into a sulk — eyes down, lip out, one fat tear.
  //   Camera: (a) reverse medium, lens 30; (b) wide toward the sun, lens 22, slow push.
  (S, cam) => { const E = G(S, 'golden', 0.8); const Vn = vince(S, 'yell', [VP[0], 0, VP[2]], 176); const Gs = townFront(S, 90, 5);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.update(t); sunAt(E, 70); E.sun.face(k === 0 || q < 0.3 ? 'hurt' : 'sulk'); S.userData.dof = k === 0;
      Vn.pose(ps(idle(t), talk(t, 1.4), hit([[0, { rFwd: 40 }], [0.25, { rFwd: 122, rUp: -40, turn: 46, lean: -6, lUp: 40 }]], t))); Gs.update(t, { to: [VP[0], VP[2]], fn: still });
      if (k === 0) faceCam(cam, q, hd(Vn), 176, { dist: 9, lens: 30, side: -1.0, up: 0, push: 1.0 }); else C(cam, q, [VP[0] - 2.2, 4.5, 28.4], [VP[0] - 2.2, 5.5, 26.8], [8, 15, -30], [8, 16, -30], 22); }; },
  // 52 — "It shrank, and shrank, and kept on shrinking."
  //   Blocking: the sulking sun deflates in three drops (each with a little bounce), the light draining out of the green with every one; the town's long shadows fade; heads follow it down the sky.
  //   Camera: wide behind the crowd, tilting down and pushing in as the sun dwindles, lens 20 → 30.
  (S, cam) => { const E = G(S, 'golden', 0.3); S.userData.dof = false; const Gs = townFront(S, 90, 5); const Vn = vince(S, 'worried', [2.4, 0, 18.5], 174); const L0 = [];
    return (t, d) => { E.update(t); const r = hn([[0, 66], [d * 0.12, 66], [d * 0.3, 34], [d * 0.36, 37], [d * 0.56, 14], [d * 0.62, 16], [d * 0.84, 3.4], [d * 0.9, 4.2], [d, 2]], t); sunAt(E, r); E.sun.face('sulk'); const k = clamp01(r / 40); E.sunL.intensity = 0.4 + 4 * k; E.sun.glowK(0.3 + 0.7 * k);
      if (!L0.length) S.traverse(o => { if (o.isHemisphereLight || (o.isDirectionalLight && o !== E.sunL)) L0.push([o, o.intensity]); }); L0.forEach(([o, i]) => { o.intensity = i * (0.35 + 0.65 * k); }); S.fog.color.setHex(0xe8a070).lerp(new THREE.Color(0x2a3060), 1 - k);
      Vn.pose(ps(idle(t), { nod: -26 + (1 - k) * 12, rUp: 10, lUp: 10 })); Gs.update(t, { to: [8, -135], fn: (i, tt, o) => ({ ...o, arms: 0, armL: 0, nod: -30 + (1 - k) * 14, bob: 0 }) });
      C(cam, t / d, [VP[0] - 1.6, 3.0, 28.4], [VP[0] - 0.6, 3.6, 27], [8, 16, -30], [15, 11.5, -30], 20, 26); }; },
  // 53 — "All the way down to the size of a marble."
  //   Blocking: night. A black-blue sky full of stars and, low over the dark roofs, one tiny sulking sun the size of a marble, glowing faintly; lamps and string lights flick on round the green.
  //   Camera: long push toward the dot, lens 30 → 50.
  (S, cam) => { const E = G(S, 'dark'); S.userData.dof = false;
    return (t, d) => { E.update(t); E.sun.size(hn([[0, 2.4], [0.3, 1.1], [0.45, 1.3]], t)); E.sun.glowK(0.6 + Math.sin(t * 3) * 0.1); C(cam, t / d, [9, 4.5, 24], [11, 6, 14], [SUN[0] - 2, SUN[1] - 9, SUN[2]], [SUN[0], SUN[1] - 3, SUN[2]], 26, 44); }; },
  // 54 — "It got very dark, and very cold."
  //   Blocking: the green at night under lamps and coloured string lights: snow starts to fall; the whole town shivers, arms wrapped round themselves, breath steaming; Norm drapes his jacket arm round nobody (the bouquet); Carl's mohawk has frost.
  //   Camera: wide from the front, slow crane down through the snow, lens 22.
  (S, cam) => { const E = G(S, 'dark'); const Rw = row(S, 0, { O: 'grumpy', Ca: 'wince', P: 'wince', N: 'worried', Mu: 'wince', T: 'frown', T0: 'wince' }); const Vn = vince(S, 'wince', [VP[0], 0, VP[2]], 0); const Gs = townBack(S, 70, 5, { z0: -6, z1: 0, x0: -20, x1: 20, avoid: [[0, -8, 5]] }); const sn = snow(S); const br = Rw.all.map((_, i) => burst25(S, 10, { col: 0xdfe8ff, size: 0.5, opacity: 0.35, seed: i + 2 }));
    return (t, d) => { E.update(t); E.sun.size(1.3); E.key(4, 5, 12, 1.1); E.key(-8, 5, 12, 0.9, 1); sn(t); Rw.all.forEach((A, i) => { A.pose(ps(idle(t, 1, i), shiver(t, i))); const h = hd(A); br[i](t + i * 0.3, 0, [h[0], h[1] - 0.3, h[2] + 0.8], { spread: 0.6, up: 0.9, life: 0.9, grav: -0.6, loop: 1.5 }); }); Vn.pose(ps(idle(t), shiver(t, 9), { nod: -14 }));
      Gs.update(t, { to: [0, 30], fn: (i, tt, o, ph) => ({ ...o, arms: 96, armL: 96, spread: -22, bob: Math.sin(tt * 34 + ph) * 0.02, nod: 6 }) }); C(cam, t / d, [3, 9, 22], [3.6, 5.2, 18.5], [3, 4.4, 3], [3.4, 4.0, 3], 22); }; },
  // 55 — "Too much!" yelled Granny Olive. "Say something nice! A small one!"
  //   Blocking: close on Olive under a lamp, snow on her perm, shivering and furious: she yells, then pinches two fingers together in front of her nose — "a small one" — glaring over them.
  //   Camera: front 3/4 close-up, lens 36, push.
  (S, cam) => { const E = G(S, 'dark'); const O = olive(S, 'scold', [1.4, 0, 3.4], 28); const sn = snow(S); E.key(3.5, 4.6, 8, 1.2); E.key(-2, 5, 0, 0.5, 1, 0x8aa0ff);
    return (t, d) => { E.update(t); E.sun.size(1.3); sn(t); const s = d * 0.6; O.pose(ps(idle(t, 1, 4), talk(t, 1.3), t < s ? { rUp: 70 + Math.sin(t * 10) * 14, lUp: 70 + Math.cos(t * 9) * 14, bob: Math.sin(t * 34) * 0.016 + Math.abs(Math.sin(t * 6)) * 0.06 } : hit([[s, { rUp: 70, lUp: 70 }], [s + 0.25, { rFwd: 112, lFwd: 104, rUp: -30, lUp: -30, lean: 8 }]], t), { nod: -14 })); face(O, t, [[0, 'scold'], [s, 'stern'], [d * 0.85, 'suspicious']]);
      const [k, q] = seg(t, d, [0.58]); if (k === 0) faceCam(cam, q, hd(O), 28, { dist: 7.6, lens: 32, side: -0.9, up: -0.1, push: 0.9 }); else faceCam(cam, q, hd(O), 28, { dist: 5.6, lens: 40, side: 0.5, up: -0.2, push: 0.6, look: -0.5 }); }; },
  // 56 — "I thought about it very carefully."
  //   Blocking: close on Vince in lamplight, breath steaming, a finger on his chin; his eyes go up to the tiny dot, down, up again; a tiny nod to himself.
  //   Camera: front close-up, slow push, lens 38.
  (S, cam) => { const E = G(S, 'dark'); const Vn = vince(S, 'thinking', [VP[0], 0, VP[2]], 8); const sn = snow(S); const br = burst25(S, 12, { col: 0xdfe8ff, size: 0.5, opacity: 0.35, seed: 4 }); E.key(7.5, 4.8, 7, 1.2); E.key(3, 5, -1, 0.5, 1, 0x8aa0ff);
    return (t, d) => { E.update(t); E.sun.size(1.3); sn(t); Vn.pose(ps(idle(t), { lFwd: 120, lUp: -24, rFwd: 100, rUp: -34, nod: hn([[0, 6], [d * 0.3, -14], [d * 0.55, 8], [d * 0.75, -10], [d * 0.9, -2]], t), bob: Math.sin(t * 34) * 0.012, tilt: 5 })); face(Vn, t, [[0, 'thinking'], [d * 0.8, 'determined']]); const h = hd(Vn); br(t, 0.2, [h[0], h[1] - 0.3, h[2] + 0.8], { spread: 0.6, up: 0.9, life: 0.9, grav: -0.6, loop: 1.4 });
      faceCam(cam, t / d, h, 8, { dist: 7.4, lens: 38, side: 0.7, up: 0, push: 1.3 }); }; },
  // 57 — "You're… fine. You're doing fine."
  //   Blocking: (a) Vince, gentle now, tips his head and says it up to the little dot, one hand out, palm down — steady. (b) the marble sun: the sulk wobbles, the tear dries, a small content smile, and it glows a touch brighter.
  //   Camera: (a) 3/4 medium, lens 32; (b) long lens on the dot, 50, tiny push.
  (S, cam) => { const E = G(S, 'dark'); S.userData.dof = false; const Vn = vince(S, 'softsmile', [VP[0], 0, VP[2]], 8); const sn = snow(S); E.key(7.5, 4.8, 7, 1.2);
    return (t, d) => { const [k, q] = seg(t, d, [0.6]); E.update(t); sn(t); E.sun.size(k ? 1.5 + sm(q, 0.3, 0.9) * 0.7 : 1.3); E.sun.face(k && q > 0.4 ? 'fine' : 'sulk'); E.sun.glowK(k ? 0.6 + sm(q, 0.4, 1) * 0.5 : 0.5);
      Vn.pose(ps(idle(t), talk(t, 0.8), { nod: -14, tilt: 7, rFwd: hn([[0, 0], [d * 0.2, 70]], t) + Math.sin(t * 5) * 4, rUp: 8, bob: Math.sin(t * 34) * 0.008 })); face(Vn, t, [[0, 'softsmile'], [d * 0.4, 'happy']]);
      if (k === 0) faceCam(cam, q, hd(Vn), 8, { dist: 8.2, lens: 32, side: -1.0, up: -0.4, push: 0.9 }); else C(cam, q, [11, 6, 14], [11.4, 6.4, 11], [SUN[0], SUN[1] - 2.5, SUN[2]], [SUN[0], SUN[1] - 2, SUN[2]], 46); }; },
  // 58 — "Pop. One regular sun."
  //   Blocking: golden light slams back on: the sun pops out to its proper size with a sparkle (overshoot), smiling; the whole town throws its arms up and cheers; Vince sags with relief.
  //   Camera: low wide behind the crowd toward the sun, lens 20.
  (S, cam) => { const E = G(S, 'golden'); S.userData.dof = false; const Gs = townFront(S, 90, 5); const Vn = vince(S, 'relieved', [2.4, 0, 18.5], 172); const L0 = []; const sp = burst25(S, 70, { col: 0xfff0a0, size: 1.6, seed: 7 });
    return (t, d) => { E.update(t); const p = 0.22, r = hn([[0, 2.0], [p, 2.0], [p + 0.22, 12.5], [p + 0.45, 9]], t); sunAt(E, r); E.sun.face(t < p ? 'fine' : 'smile'); const k = clamp01((r - 1.6) / 7.4); if (!L0.length) S.traverse(o => { if (o.isLight) L0.push([o, o.intensity]); }); L0.forEach(([o, i]) => { o.intensity = i * (0.22 + 0.78 * k); }); E.sun.glowK(0.4 + 0.6 * k); sp(t, p, [SUN[0], SUN[1], SUN[2] + 2], { spread: 30, up: 22, life: 0.9, grav: 20 });
      Vn.pose(ps(idle(t), { nod: -20 + sm(t, p + 0.4, p + 0.9) * 30, lean: sm(t, p + 0.4, p + 0.9) * 10, rUp: 14, lUp: 14 })); Gs.update(t, { to: [18, -135], arms: 150 * sm(t, p + 0.1, p + 0.4), k: sm(t, p + 0.1, p + 0.4), hop: 0.5 });
      C(cam, t / d, [VP[0] - 1.4, 2.2, 28.4], [VP[0] - 0.8, 2.6, 27.4], [13, 10, -30], [13.6, 11, -30], 20); }; },
  // 59 — "We called the baby a potato until he fit his pram."
  //   Blocking: the baby — now only bear-sized — sits on top of his squashed-looking pram. Mum, Olive and Carl stand round it taking turns to say "potato" (staggered talk + point); with each one he pops a size smaller (three pops, overshoot) until he drops neatly inside, giggling.
  //   Camera: front medium-wide, slight push, lens 26.
  (S, cam) => { const E = G(S, 'golden'); allow(S, ['baby', '*']); const pr = pram35(S); pr.g.position.set(0.5, 0, 3); const Bb = baby(S, 'haha', [0.3, 2.2, 3], 0, 1.5), Mu = mum(S, 'scold', [5.0, 0, 2.8], -70), O = olive(S, 'stern', [-4.3, 0, 3.4], 64), Ca = carl(S, 'happy', [0.4, 0, -1.8], 0); E.key(0, 5, 10, 1.1);
    return (t, d) => { E.update(t); const ts = [0.25, d * 0.42, d * 0.72], k = hn([[0, 1.5], [ts[0], 1.5], [ts[0] + 0.2, 1.05], [ts[1], 1.1], [ts[1] + 0.2, 0.7], [ts[2], 0.74], [ts[2] + 0.2, 0.38], [d, 0.4]], t); Bb.root.scale.setScalar(k); Bb.s = k; Bb.root.position.y = lerp(1.5, 2.2, clamp01((k - 0.4) / 0.6)); Bb.pose({ rLeg: 80, lLeg: 80, rUp: 60 + Math.sin(t * 9) * 20, lUp: 60 + Math.cos(t * 8) * 20, bob: Math.abs(Math.sin(t * 10)) * 0.05 });
      [[Mu, 0], [O, 1], [Ca, 2]].forEach(([A, i]) => { const on = t > ts[i] - 0.35 && t < ts[i] + 0.15; A.pose(ps(idle(t, 1, i), on ? talk(t, 1.3) : {}, on ? { rFwd: 84, lean: 8 } : { rFwd: 20 }, look(lookAt(A, hd(Bb)), 0.7))); }); face(Ca, t, [[0, 'happy'], [ts[2] - 0.3, 'scold'], [ts[2] + 0.3, 'beam']]); face(Mu, t, [[0, 'scold'], [ts[0] + 0.3, 'happy'], [ts[2] + 0.3, 'love']]);
      C(cam, t / d, [1.4, 4.4, 22], [0.8, 4.0, 19.6], [0.3, 3.4, 3], [0.3, 3.2, 3], 23); }; },
  // 60 — "The cake stayed big. Nobody in Humble would insult a cake."
  //   Blocking: the cake tower at golden hour, a ladder against it; Pat hugs its bottom tier, cheek on the icing; Carl and a townsman stand eating slices off plates, toasting each other with forks; the regular sun smiles behind.
  //   Camera: low angle looking up the cake, slow orbit, lens 20 (scale shot).
  (S, cam) => { const E = G(S, 'golden'); const ck = cake35(S); const P = pat(S, 'love', [CAKE[0] - 3.6, 0, CAKE[1] + 6.2], 150), Ca = carl(S, 'beam', [CAKE[0] - 8.6, 0, CAKE[1] + 11.5], 24), T = town(S, 4, 'cheerful', [CAKE[0] - 0.4, 0, CAKE[1] + 12.2], -14); allow(S, ['pat', '*']); E.key(CAKE[0] - 4, 4.6, CAKE[1] + 16, 1.2);
    const lad = new THREE.Group(); S.add(lad); [-0.7, 0.7].forEach(x => { const r = new THREE.Mesh(new THREE.BoxGeometry(0.16, 15, 0.16), std({ color: 0x8a5a30 })); r.position.set(x, 7.5, 0); lad.add(r); }); for (let i = 0; i < 12; i++) { const r = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.12, 0.12), std({ color: 0x8a5a30 })); r.position.set(0, 0.8 + i * 1.2, 0); lad.add(r); } lad.position.set(CAKE[0] + 5.2, 0, CAKE[1] + 7.6); lad.rotation.set(-0.3, -0.5, 0);
    const pl = [Ca, T].map(() => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.06, 14), std({ color: 0xffffff })); const s = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.4, 0.5), std({ color: 0xff9ab8 })); s.position.y = 0.22; m.add(s); S.add(m); return m; });
    return (t, d) => { E.update(t); bigCake(ck, 4, 8.5); P.pose(ps(idle(t), { rUp: 70, lUp: 70, rFwd: 30, lFwd: 30, lean: 10, tilt: 14 })); [Ca, T].forEach((A, i) => { const bite = Math.max(0, Math.sin(t * 3.2 + i * 2)); A.pose(ps(idle(t, 1, i), { lFwd: 58, lUp: -4, rFwd: 60 + bite * 62, rUp: -10, bob: bite * 0.03 })); const p = pinky(A, 'L'); pl[i].position.set(p.x, p.y + 0.05, p.z + 0.2); });
      face(Ca, t, [[0, 'beam'], [d * 0.62, 'delighted'], [d * 0.82, 'love']]); const [k, q] = seg(t, d, [0.5]); if (k === 0) C(cam, q, [CAKE[0] - 8, 1.5, CAKE[1] + 25], [CAKE[0] - 5.4, 1.7, CAKE[1] + 24.4], [CAKE[0] - 3.4, 7, CAKE[1]], [CAKE[0] - 3.0, 8.5, CAKE[1]], 19); else faceCam(cam, q, hd(Ca), 24, { dist: 8, lens: 32, side: -1.4, up: -0.6, push: 1.0, look: -0.3 }); }; },
  // 61 — "Bea paid me, and said my photos were dreadful."
  //   Blocking: Bea (left, bouquet back to normal under one arm) hands Vince (right) an envelope with a warm smile and says it kindly; Norm, behind her shoulder, gives a cheerful thumbs-down. Vince takes the envelope, blinking.
  //   Camera: two-shot, lens 26, slow push; golden rim light.
  (S, cam) => { const E = G(S, 'golden'); const B = bea(S, 'happy', [-2.6, 0, 2], 56), Vn = vince(S, 'confused', [2.6, 0, 2], -56), N = norm(S, 'cheerful', [-5.2, 0, -2.6], 20); const bq = bouquet35(S); const env = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.56, 0.05), std({ color: 0xfdfaf0 })); S.add(env); E.key(0, 5, 10, 1.2);
    return (t, d) => { E.update(t); const g = d * 0.4, got = t > g; B.pose(ps(idle(t), talk(t), { rFwd: hn([[0, 30], [g - 0.2, 30], [g, 84], [g + 0.5, 30]], t), lFwd: 50, lUp: -6 }, look(lookAt(B, hd(Vn)), 0.6))); face(B, t, [[0, 'happy'], [d * 0.6, 'cheerful']]); const lb = pinky(B, 'L'); bq.g.position.set(lb.x, lb.y - 0.3, lb.z + 0.2);
      Vn.pose(ps(idle(t), { lFwd: hn([[0, 20], [g - 0.2, 20], [g, 80], [g + 0.5, 64]], t), nod: got ? 12 : 0 }, look(lookAt(Vn, hd(B)), got ? 0.2 : 0.6))); face(Vn, t, [[0, 'confused'], [d * 0.7, 'blank']]); const h = got ? pinky(Vn, 'L') : pinky(B, 'R'); env.position.set(h.x, h.y + 0.1, h.z + 0.15);
      N.pose(ps(idle(t, 1, 2), { rFwd: hn([[0, 0], [d * 0.55, 0], [d * 0.7, 80]], t), bob: Math.abs(Math.sin(t * 6)) * 0.05 })); two(cam, t / d, -0.6, 3.9, 2, { dist: 19, lens: 23, push: 1.6 }); }; },
  // 62 — "Best review I've ever had."
  //   Blocking: close on Vince: it sinks in — the blank look melts into the proudest, wobbliest smile; he presses the envelope to his chest and wipes one eye with a knuckle.
  //   Camera: front close-up, slow push, lens 38, golden light.
  (S, cam) => { const E = G(S, 'golden'); const Vn = vince(S, 'blank', [2.6, 0, 2], -14); const env = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.56, 0.05), std({ color: 0xfdfaf0 })); S.add(env); E.key(3.6, 4.8, 8, 1.2);
    return (t, d) => { E.update(t); Vn.pose(ps(idle(t), { lFwd: 96, lUp: -24, rFwd: hn([[0, 0], [d * 0.55, 0], [d * 0.75, 126]], t), rUp: -16, nod: hn([[0, 10], [d * 0.3, -4]], t), bob: hop(t, d * 0.3, d * 0.5, 0.08) })); face(Vn, t, [[0, 'blank'], [d * 0.3, 'proud'], [d * 0.6, 'tearful']]); const h = pinky(Vn, 'L'); env.position.set(h.x, h.y + 0.1, h.z + 0.2);
      faceCam(cam, t / d, hd(Vn), -14, { dist: 7.4, lens: 38, side: 0.6, up: 0, push: 1.3 }); }; },
  // 63 — "Then my phone rang. It was my mum."
  //   Blocking: (a) Vince jumps as his pocket buzzes, fishes out his phone and looks at it. (b) insert: the screen in his hand — MUM, calling. Olive, behind him, squints at it suspiciously.
  //   Camera: (a) medium, lens 30; (b) over his arm onto the screen, lens 40.
  (S, cam) => { const E = G(S, 'golden'); const Vn = vince(S, 'tearful', [2.6, 0, 2], -8), O = olive(S, 'stern', [-2.6, 0, 0.6], 30); const ph = phone(S, 'MUM', 'calling…'); ph.scale.setScalar(1.5); E.key(3.6, 4.8, 8, 1.2);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.update(t); const b = 0.15, up = sm(t, b + 0.2, b + 0.6); Vn.pose(ps(idle(t), { bob: hop(t, b, b + 0.2, 0.2) + (t < b + 0.3 ? Math.sin(t * 60) * 0.01 : 0), rFwd: up * 78, rUp: -up * 14, nod: up * 20 })); face(Vn, t, [[0, 'tearful'], [b, 'whoa'], [b + 0.6, 'happy']]); const h = pinky(Vn, 'R'); ph.position.set(h.x, h.y + 0.5, h.z + 0.1); ph.rotation.set(-0.5, -0.14, 0); ph.visible = up > 0.2;
      O.pose(ps(idle(t, 1, 4), { lean: 6 }, look(lookAt(O, V(h.x, h.y, h.z)), 0.8))); face(O, t, [[0, 'stern'], [d * 0.6, 'suspicious']]);
      if (k === 0) C(cam, q, [3.4, 4.4, 11.6], [3.2, 4.2, 10.4], [2.4, 3.9, 2], [2.4, 3.8, 2], 30); else C(cam, q, [h.x + 0.5, h.y + 2.6, h.z + 3.6], [h.x + 0.4, h.y + 2.3, h.z + 3.0], [h.x, h.y + 0.5, h.z], [h.x, h.y + 0.5, h.z], 40); }; },
  // 64 — "How's my big, handsome boy?"
  //   Blocking: close on Vince, phone at his ear, smiling fondly at his mum's voice… the words land: the smile freezes, eyes widen; his head starts to rise out of the top of the frame as he begins to grow. Behind him Olive throws her hands up and runs.
  //   Camera: close-up, lens 36; the camera tilts up after him, too slowly.
  (S, cam) => { const E = G(S, 'golden'); allow(S, ['vince', '*']); const Vn = vince(S, 'happy', [2.6, 0, 2], -8), O = olive(S, 'suspicious', [-2.6, 0, 0.6], 30); const ph = phone(S, 'MUM', '00:03'); E.key(3.6, 4.8, 8, 1.2);
    return (t, d) => { E.update(t); const g = d * 0.62, k = 1 + sm(t, g + 0.25, d) ** 2 * 1.5; Vn.root.scale.setScalar(k); Vn.s = k; Vn.pose(ps(idle(t), { lFwd: 124, lUp: -26, nod: 4, tilt: 6 })); face(Vn, t, [[0, 'happy'], [d * 0.3, 'softsmile'], [g, 'blank'], [g + 0.25, 'terror']]); const h = pinky(Vn, 'L'); ph.position.set(h.x + 0.15 * k, h.y + 0.3 * k, h.z - 0.1); ph.rotation.set(0, 1.3, 0); ph.scale.setScalar(k);
      const rn = sm(t, g + 0.2, d); O.root.position.x = -2.6 - rn * 7; O.root.rotation.y = lerp(30, -90, sm(t, g + 0.2, g + 0.4)) * D; O.pose(ps(rn > 0.02 ? run(t, 2, 40) : idle(t, 1, 4), rn > 0.02 ? { rUp: 150, lUp: 150 } : {})); face(O, t, [[0, 'suspicious'], [g, 'appalled'], [g + 0.2, 'terror']]);
      const hy = 4.64; C(cam, t / d, [3.6, hy + 0.1, 8.8], [3.4, hy + 0.2 + (k - 1) * 3.4, 8.2 + (k - 1) * 2], [2.6, hy - 0.2, 2], [2.6, hy - 0.2 + (k - 1) * 4.2, 2], 36); }; },
  // 65 — "I can see my house from here."
  //   Blocking: (a) from the grass among the tiny townsfolk: Vince stands ten storeys tall over the green, phone still at his ear, the cake only up to his knee, the crowd craning back. (b) up at his head, among the clouds: deadpan, he turns and looks out over the hills; the sun, level with his ear, gives him a shy sideways smile.
  //   Camera: (a) very low, lens 18 (scale shot); (b) at head height, slow drift, lens 30.
  (S, cam) => { const E = G(S, 'golden'); S.userData.dof = false; allow(S, ['vince', '*']); const Vn = vince(S, 'flat', [2, 0, -6], 6); Vn.root.scale.setScalar(7); Vn.s = 7; const ph = phone(S, 'MUM', '00:09'); ph.scale.setScalar(7); const ck = cake35(S); const Gs = townFront(S, 90, 5, 8.6); const O = olive(S, 'unimpressed', [8, 0, 19], 174);
    return (t, d) => { const [k, q] = seg(t, d, [0.46]); E.update(t); bigCake(ck, 4, 8.5); E.sun.face(k && q > 0.5 ? 'blush' : 'smile'); Vn.pose(ps(idle(t, 0.5), { lFwd: 124, lUp: -26, turn: k ? hn([[0, 0], [d * 0.6, 0], [d * 0.8, -34]], t, x => x * x * (3 - 2 * x)) : 0, nod: k ? -2 : 6 })); face(Vn, t, [[0, 'flat'], [d * 0.85, 'eyebrow']]); const h = pinky(Vn, 'L'); ph.position.set(h.x + 1, h.y + 2.2, h.z - 0.6); ph.rotation.set(0, 1.3, 0);
      O.pose(ps(idle(t, 1, 4), { nod: -34, rFwd: 0, rUp: 30, lUp: 30 })); Gs.update(t, { to: [2, -6], fn: (i, tt, o) => ({ ...o, arms: 0, armL: 0, nod: -34, bob: 0, lean: -8 }) });
      const hy = 4.64 * 7; if (k === 0) C(cam, q, [9.6, 1.3, 28.4], [9.0, 1.2, 27.4], [3, 17, -6], [3, 22, -6], 18); else C(cam, q, [15, hy + 2.5, 40], [12, hy + 2.0, 38], [4.2, hy - 1.2, -6], [4.8, hy - 1.2, -6], 30); }; },
];
