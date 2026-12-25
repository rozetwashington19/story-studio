// Episode 072 (quiz: What Cave Hero Would You Be?) — the loop shot (lines 1 + 44) and lines 2–14: hook, setup, the four option cards, PICK ONE.
import * as THREE from 'three';
import { idle, walk, run, D, seg, hit, pinky, SIT, orb44, burst44, dust44, glow44, toss62, flash58, brush72, shell72, log72, doodle72, BH72 } from '../../engine/kit.js';
import { you, pebble, folk, rex, XP, RS, PS, rp, rsp, rhp, rv, ps, ramp, sm, lerp, lv, lp, place, faceCam, hd, hp, sp, shake, rumble, face, clamp01, C, V, allow, world, FRONT, BACK, SIDE, HERO, R0, PEB, SLAB, HILL, LOG, FIRE, CART, BUSH, OC, RED, GOLD, trem, flee, inHand, bask, BASK, carryB, hillY72, v3a } from './common.js';

// four option orbs circling a point
export const orbs = (S) => { const O = OC.map(c => orb44(S, c, 0.3)); return (t, c, r = 2.1, k = 1, sp_ = 2.2) => O.forEach((o, i) => { const a = t * sp_ + i * Math.PI / 2; o.g.position.set(c[0] + Math.cos(a) * r, c[1] + Math.sin(a * 0.5 + i) * 0.5, c[2] + Math.sin(a) * r * 0.55); o.g.scale.setScalar(k); }); };
// Pebble at her painted stone: PRY = facing the stone; paintP(t) = the dabbing arm; pbrush(S) + holdBrush(B, P) = the brush in her right hand (tip toward the stone); pot(S) = her red paint shell on the ground
export const PRY = -118;
export const paintP = (t, k = 1) => ({ rFwd: 98 + Math.sin(t * 5.2) * 13 * k, rUp: -6 + Math.sin(t * 3.1) * 11 * k, nod: -8 + Math.sin(t * 2.6) * 4, lean: 4 });
export const pbrush = (S, col = 0xb83a22, s = PS * 1.2) => brush72(S, col, s);
const UP = new THREE.Vector3(0, 1, 0);
export const holdBrush = (B, A, pitch = 0.25, dy = 0) => { const p = pinky(A, 'R'); const ry = A.root.rotation.y; B.position.set(p.x, p.y + dy, p.z); B.quaternion.setFromUnitVectors(UP, new THREE.Vector3(Math.sin(ry), pitch, Math.cos(ry)).normalize()); };
export const pot = (S, col = 0xb83a22, at = [PEB[0] + 1.5, 0, PEB[2] + 1.6]) => { const g = shell72(S, col, 0.9); g.position.set(...at); return g; };
// the giant hollow log on the mound's west flank (axis along z, open end toward the camera) + the rock that wedges it
export const LY = hillY72(LOG[0], LOG[2]);
export const hlog = (S) => { const L = log72(S); L.g.position.set(LOG[0], LY + L.R, LOG[2]); return L; };
// roll the log to x (it stays on the mound's surface): rollTo(L, x) — spins it by the distance travelled
export const rollTo = (L, x, z = LOG[2], dy = 0) => { L.g.position.set(x, hillY72(x, z) + L.R + dy, z); L.spin.rotation.z = -(x - LOG[0]) / L.R; };
// YOU inside the log at its near end (dz from the centre), feet on the inner wall
export const inLog = (Y, L, dz = 2.6, ry = 0, dy = 0) => place(Y, L.g.position.x, L.g.position.y - L.inner + 0.05 + dy, L.g.position.z + dz, ry);

// where YOU stand to paint (3 studs in front of the stone, to Pebble's right) and the potato doodle pinned high on the stone's face (a child of the stone: local x 1, feet 3.3 up, 0.6 scale = 7.2 tall)
export const YP = [-5.9, 0, -10.9];
export const slabDoodle = (E, S) => { const Dd = doodle72(S); E.slab.add(Dd.g); Dd.g.position.set(1.0, 3.3, 1.42); Dd.g.scale.setScalar(0.6); return Dd; };
// LOOP — the opening frame and the frame the video ends on. u = seconds relative to the cut (line 1 plays u 0 → +2.75, line 44 plays u −d → 0).
//   Blocking: backlit valley at golden evening, the volcano smoking far behind. The T-rex (x 0, z −36, 3/4) lowers his head over YOU (foreground, 3/4 back, berry basket on your arm, trembling) and roars; you look up at him, then turn your head toward us.
//   Little Pebble keeps painting her rock between you, not a care in the world. Camera: low slow crane-in from behind your shoulder, lens 20 — a scale shot against the low sun.
export const LOOP = (u0) => (S, cam) => { const E = world(S, cam, BACK); const R = rex(S, [-12, 0, -33], 30); const Y = you(S, 'terror', [0.8, 0, 9.5], 190); const Bk = bask(S); const P = pebble(S, 'happy', PEB, PRY); const Br = pbrush(S); pot(S); E.key(-1, 5, 15, 1.1); E.key(0, 20, 6, 3.4, 1, 0xffe0c0, 100);
  return (t, d) => { const u = u0 === 0 ? t : t - d; E.U(u + 10); R.U(u + 10, rsp([[-3, XP.loom], [-0.3, XP.loom], [0.5, { ...XP.loom, jaw: 0.75, neck: [-14, -6], head: [20, 0, 0], arms: 80 }], [3, { ...XP.loom, jaw: 0.7, neck: [-18, -4], head: [24, 0, 4], arms: 80 }]], u), { jaw: u > 0.3 ? 0.66 + Math.sin(u * 30) * 0.1 : 0.3 });
    const turn = sm(u, -1.6, -0.6); Y.pose(ps(idle(u + 10), BASK, { nod: -26, turn: lerp(0, -56, turn), rUp: 14, lean: -6 }, trem(u, 1))); face(Y, u, [[-9, 'gasp'], [-1.0, 'terror']]); carryB(Bk, Y);
    P.pose(ps(idle(u + 10, 1, 3), paintP(u + 10))); holdBrush(Br, P);
    const p = sm(u, -3.4, 3.0); C(cam, p, [-2.6, 1.3, 21.5], [-1.8, 1.2, 18.6], [-1.6, 7.2, -4], [-2.2, 8.2, -10], 20); if (u > 0.3) rumble(cam, u, 0.6); }; };

export const SHOTS_A = [
  // 2 — Your choice decides the power you unlock.
  //   Blocking: YOU alone on the trodden earth (jungle and far mesas behind), basket on one arm, the other palm up; four orbs — red, blue, yellow, green — circle you; you follow them, amazed. Camera: front medium, push-in, lens 30.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'ooh', HERO, -8); const O = orbs(S); const Bk = bask(S); E.key(2, 6, 16, 0.8);
    return (t, d) => { E.U(t); Y.pose(ps(idle(t), BASK, hit([[0, { rFwd: 30 }], [0.35, { rFwd: 72, rUp: 22 }]], t), { turn: Math.sin(t * 2.2) * 26, nod: -6 })); face(Y, t, [[0, 'ooh'], [d * 0.5, 'whoa']]); carryB(Bk, Y);
      O(t + 1, [HERO[0], 6.0, HERO[2]], 2.6, sm(t, 0, 0.3) * 0.75); C(cam, t / d, [1.6, 4.9, 24], [2.0, 4.8, 22], [3, 4.2, 8], [3, 4.4, 8], 30); }; },
  // 3 — You live in the Stone Age.
  //   Blocking: scale shot — all of Boulder Hollow at golden evening: hide huts round the bonfire, the square-wheeled cart (a villager scratches his head at it), mammoths grazing by the jungle, pterodactyls circling, the volcano smoking on the horizon. Villagers stroll; YOU cross the foreground with your basket.
  //   Camera: low wide crane rising from the south-east, lens 20, horizon low so the sky and the volcano fill the frame.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'happy', [17, 0, 42], -90); const Bk = bask(S); const W0 = [[-20, 30, 80, 1], [-4, 18, -90, 2], [-30, 12, 60, 3], [6, 30, -100, 4], [-10, 44, 250, 6], [-26, 40, 0, 7], [30, 20, 200, 0]]; const W = W0.map(([x, z, ry, i]) => folk(S, i, 'happy', [x, 0, z], ry)); const N = folk(S, 5, 'thinking', [CART[0] - 1.5, 0, CART[2] + 4.6], 160);
    return (t, d) => { E.U(t); W.forEach((w, i) => { const [x, z, ry] = W0[i]; place(w, x + Math.sin(ry * D) * t * 1.9, 0, z + Math.cos(ry * D) * t * 1.9); w.pose(walk(t + i, 0.9, 22)); }); N.pose(ps(idle(t, 1, 2), { rFwd: 30, rUp: 136, tilt: 10 + Math.sin(t * 5) * 3, nod: 8 }));
      place(Y, 17 - t * 2.0, 0, 42); Y.pose(ps(walk(t, 1.0, 24), BASK)); carryB(Bk, Y); C(cam, t / d, [25, 9, 76], [22, 15, 69], [-8, 10, -10], [-8, 12, -10], 20); }; },
  // 4 — You're no hunter. You just pick berries.
  //   Blocking: (a) YOU kneel at the berry bush picking berries into your basket while two burly hunters stride past behind you, chests out, and don't even look; (b) close: you turn to us, deadpan, pop a berry into your mouth — then a small smile.
  //   Camera: (a) 3/4 front low, lens 26; (b) front close-up, lens 34.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'chill', [BUSH[0] - 2.6, 0, BUSH[2] - 1.3], 62); const Bk = bask(S); const A1 = folk(S, 1, 'stern', [0, 0, 0], 90, 1.12), A2 = folk(S, 4, 'stern', [0, 0, 0], 90, 1.08); E.key(BUSH[0] + 2, 4, BUSH[2] + 6, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.48]); E.U(t); const tb = d * 0.48;
      place(Y, BUSH[0] - 2.6, 0, BUSH[2] - 1.3, k === 0 ? 62 : lerp(62, 40, sm(t, tb - 0.1, tb + 0.15))); Y.pose(ps(idle(t), BASK, k === 0 ? { lean: 16, nod: 10, rFwd: 70 + Math.sin(t * 9) * 16, rUp: -8 } : hp([[tb, { rFwd: 60, rUp: 0 }], [tb + 0.35, { rFwd: 128, rUp: -14, nod: -4 }], [tb + 0.7, { rFwd: 30, rUp: 6, tilt: 8 }]], t))); face(Y, t, [[0, 'chill'], [tb, 'flat'], [tb + 0.45, 'happy']]); carryB(Bk, Y);
      [A1, A2].forEach((a, i) => { place(a, BUSH[0] - (i ? 12 : 7) + t * 4.2, 0, BUSH[2] - (i ? 6.4 : 8)); a.pose(ps(walk(t + i, 1.1, 30), { lean: -4, nod: -6 })); });
      if (k === 0) C(cam, q, [BUSH[0] + 7, 2.6, BUSH[2] + 12], [BUSH[0] + 6.2, 2.8, BUSH[2] + 11.2], [BUSH[0] - 2.2, 3.2, BUSH[2] - 1.5], [BUSH[0] - 2.0, 3.3, BUSH[2] - 1.5], 26); else faceCam(cam, q, hd(Y), 40, { dist: 7.6, lens: 34, side: 0.5, push: 0.7, look: -0.2, up: 0 }); }; },
  // 5 — Then one evening, the volcano rumbles,
  //   Blocking: (a) over your shoulder (back to us, basket on your arm) the far volcano belches a glowing ash cloud and the pterodactyls scatter; the ground shakes; (b) close: you spin round toward us, lit orange, alarmed; berries hop in the basket.
  //   Camera: (a) low behind you looking north-west, lens 24, rumble; (b) close-up, lens 32, rumble.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'happy', [-1, 0, 12], -164); const Bk = bask(S); const fl = glow44(0xff8a40, 60, 0.0); S.add(fl); E.key(1.5, 5, 6, 1.1);
    return (t, d) => { const [k, q] = seg(t, d, [0.56]); const ti = 0.5; E.U(t); const er = sm(t, ti, ti + 0.5); E.erupt(er * 1.2); E.key(-30, 30, -60, er * 3, 2, 0xff8a40, 300);
      Y.pose(ps(idle(t), BASK, k === 0 ? { nod: -22, rUp: 20 } : hp([[d * 0.56, { nod: 10 }], [d * 0.56 + 0.4, { nod: -8, lean: -6, rUp: 20 }]], t), trem(t, t > ti ? 1 : 0))); face(Y, t, [[0, 'happy'], [ti + 0.2, 'ooh'], [d * 0.56, 'suspicious'], [d * 0.8, 'gasp']]); if (k) Y.root.rotation.y = lerp(-164, 16, sm(t, d * 0.56 - 0.1, d * 0.56 + 0.3)) * D; carryB(Bk, Y, -0.95 + (t > ti ? Math.abs(Math.sin(t * 20)) * 0.08 : 0));
      if (k === 0) { C(cam, q, [4.6, 2.2, 22.5], [4.0, 2.5, 20.8], [-40, 44, -140], [-42, 52, -150], 24); if (t > ti) rumble(cam, t, 0.9); } else { C(cam, q, [1.6, 4.5, 20.4], [1.2, 4.6, 19.4], [-1, 4.6, 12], [-1, 4.7, 12], 32); rumble(cam, t, 0.6); } }; },
  // 6 — and a giant T-Rex stomps out of the jungle.
  //   Blocking: the jungle wall bulges — two palms crash down toward us — and the T-rex strides out between them, head low, jaws open. YOU (foreground, back to us, small) stagger backward; villagers sprint across.
  //   Camera: low on the trodden earth looking up, lens 30, rumble + a shake on each stride.
  (S, cam) => { const E = world(S, cam, SIDE); const R = rex(S, [0, 0, -100], 0); const Y = you(S, 'terror', [-1.5, 0, 9], 180); const Bk = bask(S); const N = folk(S, 2, 'terror', [-14, 0, 2], 90), N2 = folk(S, 6, 'terror', [16, 0, -4], -90); const d1 = dust44(S, 24, 0xd8c8a0), d2 = dust44(S, 24, 0xd8c8a0); E.key(0, 20, -30, 3, 1, 0xffe0c0, 120);
    return (t, d) => { E.U(t); const z = lerp(-100, -40, sm(t, -0.3, d + 0.4)); R.at(0, 0, z, 0); R.U(t, XP.low, R.walk(t, 1.5), { jaw: 0.6 + Math.sin(t * 9) * 0.3, pitch: -4 });
      E.gate.forEach((p, i) => { const f = sm(t, 0.15 + i * 0.12, 0.75 + i * 0.12); p.rotation.x = f * 1.36; }); d1(t, [-9, 0.5, -52], 0.75, 14, 1.0); d2(t, [9, 0.5, -52], 0.9, 14, 1.0);
      place(Y, -1.5, 0, lerp(9, 11.2, sm(t, 0.3, d))); Y.pose(ps(idle(t), BASK, { lean: -12, nod: -22, rUp: 50 }, trem(t, 1.2), { rLeg: Math.sin(t * 9) * 16, lLeg: -Math.sin(t * 9) * 16 })); face(Y, t, [[0, 'gasp'], [0.4, 'terror']]); carryB(Bk, Y);
      place(N, -14 + t * 11, 0, 2, 90); N.pose(flee(t, 1.5)); place(N2, 16 - t * 10, 0, -4, -90); N2.pose(flee(t + 1, 1.5)); C(cam, t / d, [5.5, 2.3, 28], [5.2, 2.1, 26], [0.6, 8, -40], [0.6, 11, -44], 30); rumble(cam, t, 0.5); shake(cam, t, 0.75, 1.6, 0.5); shake(cam, t, 1.35, 1.4, 0.5); shake(cam, t, 1.9, 1.4, 0.4); }; },
  // 7 — He's hungry. And he's heading for your village.
  //   Blocking: (a) low hero angle on his face: he sniffs the air, licks his chops and drools; (b) over his shoulder from high up: the little huts and the bonfire far below, villagers scattering like ants — his head swings toward them and he starts forward.
  //   Camera: (a) worm's-eye 3/4 push on the face, lens 30; (b) high over-the-shoulder, lens 22 — a scale shot.
  (S, cam) => { const E = world(S, cam, SIDE); const R = rex(S, R0, 0); const W0 = [[-22, 22, 200], [-10, 30, 160], [-30, 34, 230], [-6, 20, 120], [-18, 40, 190], [4, 26, 150], [-36, 22, 250], [-14, 14, 140]]; const W = W0.map(([x, z, ry], i) => folk(S, i, 'terror', [x, 0, z], ry)); const dr = toss62(S, 5, [0xbfe8ff], 0.2); E.key(8, 22, -8, 3.4, 1, 0xffe6d0, 100);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.U(t); const tb = d * 0.5; R.at(0, 0, R0[2] + (k ? sm(t, tb, d) * 5 : 0), 0);
      R.U(t, rsp([[0, { ...XP.stand, neck: [10, -16], head: [-14, 0, 0], jaw: 0.1 }], [0.5, { ...XP.stand, neck: [14, 14], head: [-10, 0, 0], jaw: 0.1 }], [tb - 0.3, { ...XP.loom, jaw: 0.5, neck: [-12, 20], head: [16, 10, 0] }], [tb + 0.4, { ...XP.loom, neck: [-22, -14], head: [26, -8, 0], jaw: 0.4 }]], t), k ? R.walk(t, 1.0, 0.6) : {}); R.tongue.position.x = k ? 0 : Math.sin(t * 9) * 1.6 * sm(t, 0.5, 0.8); R.tongue.position.z = 4.0 + (k ? 0 : sm(t, 0.5, 0.8) * 2.6);
      const mo = rv(R, 'mouth'); dr(t, mo, [mo[0], 0, mo[2] + 1], 0.55, { arc: 0.2, spread: 1.6, life: 1.2 });
      W.forEach((w, i) => { const [x, z, ry] = W0[i]; place(w, x + Math.sin(ry * D) * t * 8, 0, z + Math.cos(ry * D) * t * 8, ry); w.pose(flee(t + i, 1.5)); });
      if (k === 0) { const h = rv(R, 'headPos'); C(cam, q, [h[0] + 15, 9, h[2] + 27], [h[0] + 13, 10.5, h[2] + 24], [h[0], h[1], h[2] + 3], [h[0], h[1] + 0.4, h[2] + 3], 30); } else { C(cam, q, [-9, 36, -38], [-8, 34, -34], [-10, 2, 16], [-11, 0, 20], 22); rumble(cam, t, 0.4); } }; },
  // 8 — And little Pebble is painting a rock, right in his way.
  //   Blocking: (a) little Pebble dabs red paint on her standing stone (hand prints, a sun, a stick mammoth), her back to the danger; behind her a clawed foot the size of a hut slams down and the dust rolls past; (b) close: Pebble's happy face — her paint shell hops with the next footstep; she glances at it, shrugs and keeps painting.
  //   Camera: (a) low 3/4 front, lens 26, shake on the footfall; (b) close-up, lens 36.
  (S, cam) => { const E = world(S, cam, SIDE); const R = rex(S, [-22, 0, -40], 30); const P = pebble(S, 'happy', PEB, PRY); const Br = pbrush(S); const Pt = pot(S); const du = dust44(S, 30, 0xd8c8a0); E.key(-4, 4, -2, 1.4);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.U(t); const st = sm(t, 0.3, 1.1), st2 = sm(t, d * 0.55, d * 0.8); R.at(-22 + st * 2.6 + st2 * 2.2, 0, -40 + st * 4.6 + st2 * 4.0, 30); R.U(t, XP.loom, { legs: [Math.sin(st * Math.PI) * 30 - Math.sin(st2 * Math.PI) * 14, Math.sin(st2 * Math.PI) * 30 - Math.sin(st * Math.PI) * 14], lift: [Math.sin(st * Math.PI) * 4, Math.sin(st2 * Math.PI) * 4] }); du(t, [-15, 0.5, -27], 1.05, 14, 1.2);
      const tw = d * 0.8, wob = t > tw ? Math.sin((t - tw) * 30) * Math.exp(-(t - tw) * 5) : 0; P.root.rotation.y = (k ? -34 : PRY) * D; P.pose(ps(idle(t, 1, 3), k === 0 ? paintP(t) : hp([[d * 0.5, { rFwd: 70, nod: 0 }], [tw, { rFwd: 70, nod: 0 }], [tw + 0.15, { rFwd: 60, nod: 22, turn: 30 }], [tw + 0.45, { rFwd: 40, nod: 4, turn: 0, rUp: 30, lUp: 30 }]], t))); face(P, t, [[0, 'happy'], [d * 0.5, 'cheerful'], [tw, 'ooh'], [tw + 0.5, 'happy']]); holdBrush(Br, P); Pt.position.y = Math.abs(wob) * 0.5; Pt.rotation.z = wob * 0.3;
      if (k === 0) { C(cam, q, [-1.4, 1.5, 0.6], [-2.0, 1.7, -0.4], [-10, 4.6, -11], [-10.5, 5.6, -12], 24); shake(cam, t, 1.05, 1.8, 0.6); } else { faceCam(cam, q, hd(P), -34, { dist: 4.6, lens: 36, side: 0.4, push: 0.5, look: -0.1, up: 0 }); shake(cam, t, tw, 0.8, 0.4); } }; },
  // 9 — So, what do you do?
  //   Blocking: close-up of YOU: you look toward Pebble, then up at the T-rex, and set your jaw. Camera: front close-up push, lens 36.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'gasp', HERO, -20); const Bk = bask(S); E.key(2, 6, 16, 0.9);
    return (t, d) => { E.U(t); Y.pose(ps(idle(t), BASK, trem(t, 0.6), hp([[0, { turn: -44, nod: 4 }], [0.22, { turn: 20, nod: -22, lean: -6 }], [d * 0.7, { turn: 0, nod: -4 }]], t))); face(Y, t, [[0, 'gasp'], [d * 0.6, 'determined']]); carryB(Bk, Y);
      faceCam(cam, sm(t, 0, d), hd(Y), -20, { dist: 7.6, lens: 36, side: 0.6, push: 1.0, look: 0.5 }); }; },
  // 10 — Option A: throw your berries at him.  (card + dots own the top 30 %: action in the lower two thirds)
  //   Blocking: YOU dig a fistful of berries out of the basket, wind up like a pitcher and let fly — a handful of red berries streaks up and out of frame toward the two giant scaly legs behind you. Camera: low front 3/4, lens 24.
  (S, cam) => { const E = world(S, cam, SIDE); const R = rex(S, R0, 0); const Y = you(S, 'determined', HERO, 28); const Bk = bask(S); const br = toss62(S, 9, [0xd8203a, 0xe8304a], 0.17); E.key(8, 4, 14, 0.9);
    return (t, d) => { E.U(t); R.U(t, XP.loom); Y.pose(ps(idle(t), BASK, hp([[0, { rFwd: 50, rUp: -30, lean: 8, nod: 14 }], [0.55, { rFwd: 60, rUp: -34, lean: 8, nod: 14 }], [1.0, { rFwd: -60, rUp: 20, lean: -12, bodyTurn: -24, nod: -10 }], [1.35, { rFwd: 150, rUp: 6, lean: 14, bodyTurn: 20, rLeg: -18, lLeg: 22 }], [2.2, { rFwd: 110, lean: 8, bodyTurn: 10 }]], t))); face(Y, t, [[0, 'determined'], [1.0, 'furious'], [1.4, 'yell']]); carryB(Bk, Y);
      const p = pinky(Y, 'R'); br(t, [p.x, p.y + 0.3, p.z], [-2, 27, -18], 1.3, { arc: 2, spread: 2.2, life: 0.8 }); C(cam, t / d, [11, 1.8, 17.5], [10.4, 2.0, 16.4], [2.8, 6.8, 6], [2.8, 7.2, 6], 24); }; },
  // 11 — Option B: run and grab Pebble.
  //   Blocking: seen from the T-rex's side: little Pebble in the foreground (back to us, dabbing at her rock), YOU sprint in from the trodden earth straight toward her, arms out, and drop to one knee to scoop her up. Camera: low, pulling back a touch, lens 26.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'determined', [1, 0, 2], -140); const P = pebble(S, 'happy', PEB, PRY); const Br = pbrush(S); pot(S); E.key(-2, 5, -16, 1.6);
    return (t, d) => { E.U(t); const w = sm(t, 0, 1.5); place(Y, lerp(1.6, PEB[0] + 2.6, w), 0, lerp(4, PEB[2] + 1.6, w), -134); Y.pose(ps(w < 0.97 ? run(t, 1.6, 46) : idle(t), hp([[1.2, {}], [1.6, { rFwd: 80, lFwd: 80, rUp: 18, lUp: 18, lean: 26, bob: -0.5 }]], t))); face(Y, t, [[0, 'determined'], [1.3, 'yell']]);
      P.pose(ps(idle(t, 1, 3), paintP(t), hp([[1.3, { turn: 0 }], [1.6, { turn: 60, nod: -10 }]], t))); face(P, t, [[0, 'happy'], [1.5, 'ooh']]); holdBrush(Br, P);
      C(cam, t / d, [-4.6, 2.0, -15.6], [-4.2, 2.2, -16.6], [-6.6, 2.7, -6.6], [-6.6, 3.0, -6.6], 26); }; },
  // 12 — Option C: paint a bigger monster.
  //   Blocking: at the standing stone YOU grab a brush dripping yellow paint and slap big wobbly strokes high on the rock, above Pebble's little red hand prints; Pebble looks up at you, eyebrow raised. Two giant scaly legs wait behind the stone. Camera: 3/4 from the front of the stone, lens 26, slow push.
  (S, cam) => { const E = world(S, cam, SIDE); const R = rex(S, [-14, 0, -44], 16); const Y = you(S, 'determined', YP, PRY + 8); const P = pebble(S, 'eyebrow', [PEB[0] - 0.2, 0, PEB[2] + 0.6], PRY - 60); const Br = pbrush(S, 0xffd23a, 1.2); const Dd = slabDoodle(E, S); E.key(-2, 6, -4, 1.4);
    return (t, d) => { E.U(t); R.U(t, XP.loom); Y.pose(ps(idle(t), { rFwd: 118 + Math.sin(t * 7) * 22, rUp: 8 + Math.cos(t * 5.2) * 26, lean: 6, nod: -14, bodyTurn: Math.sin(t * 7) * 6 })); face(Y, t, [[0, 'determined'], [d * 0.5, 'silly']]); holdBrush(Br, Y, 0.5);
      P.pose(ps(idle(t, 1, 3), { nod: -24, turn: 30, rUp: 30, lUp: 30, rFwd: -10, lFwd: -10 })); Dd.reveal(sm(t, 0.2, d + 0.6) * 0.62); Dd.glow(0);
      C(cam, t / d, [4.6, 2.4, -3.4], [3.4, 2.6, -4.4], [-8.6, 5.4, -11], [-8.8, 5.8, -11.2], 26); }; },
  // 13 — Option D: hide in a hollow log.
  //   Blocking: YOU sprint up the grassy mound, arms flailing, and dive head-first into the giant hollow log — your legs kick, vanish, and two wide eyes peer back out of the dark. Camera: low from the south looking up the slope into the open end, lens 28.
  (S, cam) => { const E = world(S, cam, SIDE); const L = hlog(S); const Y = you(S, 'terror', [24, 0, 12], 170); E.key(27, 9, 4, 1.4); const lk = E.key(LOG[0], LY + 3.6, LOG[2] + 2.5, 0, 1, 0xffd8b0, 14);
    return (t, d) => { E.U(t); const w = ramp(t, 0, 1.0), j = sm(t, 1.0, 1.5), tn = sm(t, 1.6, 1.95); const zr = lerp(12, 0.5, w), xr = lerp(24, LOG[0], w);
      if (j <= 0) { place(Y, xr, hillY72(xr, zr), zr, 172); Y.pose(flee(t, 1.4)); } else if (tn <= 0) { const z = lerp(0.5, LOG[2] + 3.2, j); place(Y, LOG[0], lerp(hillY72(LOG[0], 0.5), LY + 3.2, j) + Math.sin(j * Math.PI) * 1.6, z, 180); Y.root.rotation.x = -j * 1.35; Y.pose({ rUp: 150, lUp: 150, rLeg: Math.sin(t * 30) * 30, lLeg: -Math.sin(t * 30) * 30 }); }
      else { Y.root.rotation.x = 0; inLog(Y, L, 3.3, 0, -1.2); Y.pose(ps({ ...SIT, rLeg: 60, lLeg: 60 }, { nod: 6, lean: 30, rFwd: 70, lFwd: 70 }, trem(t, 2))); lk.intensity = 9; }
      face(Y, t, [[0, 'terror'], [1.0, 'bigmouth'], [1.6, 'scared']]); C(cam, t / d, [31, 5.2, 14.5], [30, 5.8, 12.5], [27.5, 7.4, -3], [27.5, 8.0, -3.4], 28); }; },
  // 14 — Pick one! You have five seconds.  (+5.3 s countdown: grid 0.19–0.43 and ring 0.48–0.62 over the frame, so YOU stay in the bottom third)
  //   Blocking: YOU stand on the trodden earth facing us, basket on your arm, looking toward the berries / Pebble / the painted rock / the log, deciding; behind you the T-rex looms, drooling, flexing his tiny arms; Pebble paints on.
  //   Camera: very slow orbit + push from a high-ish angle so you sit low in frame, lens 26.
  (S, cam) => { const E = world(S, cam, SIDE); const R = rex(S, R0, 0); const Y = you(S, 'thinking', [3, 0, 10], 0); const Bk = bask(S); const P = pebble(S, 'happy', PEB, PRY); const Br = pbrush(S); pot(S); E.key(3, 7, 18, 1.1);
    return (t, d) => { E.U(t); R.U(t, XP.loom, { neck: [-20, Math.sin(t * 0.5) * 8], arms: 40 + Math.max(0, Math.sin(t * 2.4)) * 40, jaw: 0.3 + Math.max(0, Math.sin(t * 1.1)) * 0.3, brow: t > d * 0.5 ? 1 : 0.6 });
      Y.pose(ps(idle(t), BASK, { turn: Math.sin(t * 1.3) * 36, nod: -4 + (Math.sin(t * 0.65) > 0.8 ? 14 : 0) }, t > d * 0.75 ? { rFwd: 20, rUp: 20 } : {})); face(Y, t, [[0, 'thinking'], [d * 0.35, 'suspicious'], [d * 0.7, 'determined']]); carryB(Bk, Y);
      P.pose(ps(idle(t, 1, 3), paintP(t))); holdBrush(Br, P); C(cam, t / d, [6.5, 10.5, 27], [5, 9.8, 25], [3, 8.0, -2], [3, 8.4, -4], 26); }; },
];
