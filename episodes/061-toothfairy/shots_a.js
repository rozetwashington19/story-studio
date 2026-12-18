// Episode 061 — I'm the Tooth Fairy for Giants — lines 2–31: the rule, the coin, the mountain, the bedroom, the "tooth".
import * as THREE from 'three';
import { idle, walk, run, D, camPath as CP, seg, hit, talk, lookAt, anticipate, kidRoom61, sea61, coin61, fridge61, jack61, sack61, rope61, zzz61, label57, puff58 } from '../../engine/kit.js';
import { RM, VL, far, two, midge, floss, fairy, humph, HP, mouthOf, fly, FLY, mk, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hw, hn, sml, shake, look, face, hand, hold, allow, sparks, puff, trail, PIP, CORAL, KID, R61, V61, slopeY61 } from './common.js';

export const C = (cam, p, ...a) => CP(cam, clamp01(p), ...a);
// the "tooth" lying under the pillow flap: a white fridge on its back, top toward −x, door up
export const lieFridge = (S, x = -16, z = -7) => { const f = fridge61(); f.rotation.order = 'YXZ'; f.rotation.set(-Math.PI / 2, Math.PI / 2, 0); f.position.set(x, 1.52, z); S.add(f); return f; };
// the standard night bedroom: room + sleeping giant + ZZZ
export const bed = (S, cam, o = {}, f = 'sleeping') => { const E = RM(S, cam, o); const H = humph(S, f); const Z = zzz61(S, 5); H.pose(HP(0)); return { E, H, Z, snore: (t, k = 1) => { const m = hw(H); Z(t, [m[0] + 4, m[1] + 9, m[2] + 4], k); } }; };
const kid = (S, cam) => { const E = kidRoom61(S); const K = mk(S, KID, 'kid', 'sleeping', [0.7, 2.7, -3.2], 0, 0.8); K.root.rotation.z = 90 * D; K.pose({ rFwd: 24, lFwd: 10 }); const F = fairy(S, PIP, 'pip', 'cheerful', [8, 8, -4], -70, 0x9ad0ff); const c = coin61('silver', 0.36); S.add(c); const tr = trail(S, 0x9ad0ff, 24); allow(S, ['pip', 'kid']); return { E, K, F, c, tr }; };

export const SHOTS_A = [
  // 2 — In this world, everybody gets a tooth fairy.
  //   Blocking: a child asleep on his side, facing us. Frame 0: a fairy is already swooping in through the window (right), blue sparkle trail, a silver coin in her hand; she brakes over the pillow.
  //   Camera: medium-wide from the foot of the bed, a small push toward the pillow (lens 26).
  (S, cam) => { const { E, K, F, c, tr } = kid(S, cam);
    return (t, d) => { E.update(t); const k = sm(t, 0, d * 0.72); const p = lerp3([8.6, 5, -4.4], [0.4, 0.5, 0.2], k); p[1] += Math.sin(k * Math.PI) * 1.2; fly(F, t, p, -80 - 57 * k); F.pose(ps(FLY, { lean: 26 - 20 * k, rFwd: 40 * k, nod: 8, turn: 40 * k })); face(F, t, [[0, 'cheerful'], [d * 0.75, 'happy']]); hold(c, F, 'R', 0.3); c.rotation.y = t * 3; tr(t, F, 1);
      C(cam, t / d, [-9.8, 5.6, 9], [-9, 5.2, 8], [1.5, 4.2, -2], [-0.2, 3.7, -2], 24); }; },
  // 3 — Kids get one.
  //   Blocking: close on the pillow. She slides the coin under it; a tiny tooth pops out into her other hand; she winks at us.
  //   Camera: close 3/4, pushing (lens 34).
  (S, cam) => { const { E, K, F, c, tr } = kid(S, cam); const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.26, 0.2), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x888888 })); S.add(tooth); const sp = sparks(S, 0xbfe0ff, 20);
    return (t, d) => { E.update(t); const T0 = d * 0.42; fly(F, t, [0.4, 0.5, 0.2], -137, 0.5); F.pose(ps(FLY, hit([[0, { rFwd: 40, lean: 6 }], [T0, { rFwd: 74, rUp: -10, lean: 30, nod: 14 }], [T0 + 0.3, { rFwd: 20, lean: 8, lFwd: 70, lUp: -12 }]], t), { turn: 46 })); face(F, t, [[0, 'happy'], [T0 + 0.25, 'wink']]);
      const cu = sm(t, T0 - 0.2, T0); const h = hand(F, 'R'); c.position.set(lerp(h[0], -2.9, cu), lerp(h[1] + 0.3, 2.62, cu), lerp(h[2], -2.4, cu)); c.rotation.set(lerp(0, Math.PI / 2, cu), 0, 0); c.visible = cu < 0.98;
      const tu = hn([[T0, 0], [T0 + 0.3, 1]], t); const h2 = hand(F, 'L'); tooth.visible = t > T0; tooth.position.set(lerp(-2.7, h2[0], tu), lerp(2.7, h2[1] + 0.35, tu) + Math.sin(tu * Math.PI) * 0.6, lerp(-2.2, h2[2], tu)); sp(t, [-2.8, 2.9, -2.2], T0, 3, 0.5, 0.25); tr(t, F, 0.6);
      C(cam, t / d, [-8.6, 5, 6], [-8, 4.7, 5.2], [-1.4, 3.9, -1.4], [-1.4, 3.8, -1.4], 30); }; },
  // 4 — Sharks get one. She never sleeps.
  //   Blocking: open water. A shark dozes; teeth keep dropping out of its mouth like a leaky tap. Under it Coral (goggles, sack of coins) darts left-right catching them. (b) close: three teeth bonk her on the head; she doesn't even blink.
  //   Camera: (a) wide, low, the shark overhead (lens 24); (b) close on her (lens 34).
  (S, cam) => { const E = sea61(S); const F = fairy(S, CORAL, 'coral', 'exhausted', [5, 1.5, 0], 20, 0x7ae8f0); const sk = sack61(); S.add(sk); const loose = [...Array(7)].map(() => { const m = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.55, 5), new THREE.MeshStandardMaterial({ color: 0xfffff8, emissive: 0x666666 })); S.add(m); return m; }); const Z = zzz61(S, 1.6);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.52]); const x = 5 + Math.sin(t * 3.4) * 2.2; fly(F, t, [k ? 5 : x, 1.6, 0.6], k ? 14 : 20 + Math.cos(t * 3.4) * 30, 0.6); F.pose(ps(FLY, { lean: 4, rFwd: 70 + Math.sin(t * 7) * 20, rUp: 30, lFwd: 40, nod: -10 + (k ? 14 : 0) })); face(F, t, [[0, 'exhausted'], [d * 0.6, 'drowsy'], [d * 0.8, 'exhausted']]); hold(sk, F, 'L', -1.6);
      const hy = F.root.position.y + 5.4; loose.forEach((m, i) => { const u = ((t * 0.9 + i / 7) % 1); m.rotation.z = t * 5 + i; if (k === 0) { m.visible = true; m.position.set(4.4 + (i % 5) * 0.4, 8.4 - u * 5.4, 0.6 + (i % 3 - 1) * 0.5); } else { m.visible = i < 3; const v = (t * 1.6 + i * 0.33) % 1; m.position.set(5 + (i - 1) * 0.5 + v * (i - 1) * 0.8, v < 0.4 ? lerp(hy + 3, hy, v / 0.4) : hy + Math.sin((v - 0.4) / 0.6 * Math.PI) * 0.9, 0.9); } });
      Z(t, [3, 12.6, 0], 0.9);
      if (k === 0) C(cam, p, [12, 2.2, 21], [11, 2.4, 19], [3.5, 6.6, -1], [3.8, 6.4, -1], 24); else faceCam(cam, p, hd(F), 14, { dist: 6.6, lens: 34, side: 0.4, up: 0.3 }); }; },
  // 5 — I'm Midge. I got the giants.
  //   Blocking: Midge hovers over the village at night, low hero angle; behind her head, far up the mountain road, the giant's house with one lit window. "I got the giants": she jerks a thumb at it, deadpan — and the whole mountain goes ZZZ.
  //   Camera: low push-in from the street, 40 % sky (lens 28).
  (S, cam) => { const E = VL(S, cam); E.focus(-34, 22); const A = midge(S, 'cheerful', [-34, 8, 26.6], 100); const Z = zzz61(S, 16); const tr = trail(S);
    return (t, d) => { E.update(t); const T1 = d * 0.42; fly(A, t, [-34, 8, 26.6], 100); A.pose(ps(FLY, { lean: 4 }, hit([[0, { rUp: 30, rFwd: 30 }], [0.35, { rUp: 14 }], [T1, { rUp: 14, rFwd: 0 }], [T1 + 0.28, { rUp: 70, rFwd: -50 }]], t), talk(t, 0.6))); face(A, t, [[0, 'cheerful'], [T1, 'flat']]); tr(t, A, 0.7); E.key(-26, 11, 26, 3.2, 0, 0xffe2c0, 40);
      Z(t, [-214, 118, -16], sm(t, T1, T1 + 0.4));
      C(cam, t / d, [-19.5, 5.4, 24], [-21, 5.9, 24], [-40, 11.6, 25], [-40, 12, 25], 28); }; },
  // 6 — One customer. Thirty-two teeth. Each one is as big as a fridge.
  //   Blocking: (a) SCALE: the whole bedroom from high up — a bed like a field, Humphrey snoring, candle, moonlit window; Midge is a mint speck hovering at the foot. (b) on the mattress beside his sleeping face she spreads her arms as wide as they go: "this big".
  //   Camera: (a) high wide, slow drift (lens 18); (b) low 3/4, his face filling the right of frame (lens 26).
  (S, cam) => { const { E, H, snore } = bed(S, cam, { clock: [3, 50] }); const A = midge(S, 'flat', [30, 20, 96], -150);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.5]); H.pose(HP(t)); snore(t);
      if (k === 0) { fly(A, t, [30 - p * 4, 20, 96 - p * 6], -150); A.pose(FLY); C(cam, p, [74, 50, 138], [66, 46, 128], [4, 6, 16], [4, 6, 14], 18); }
      else { const u = t - d * 0.5; place(A, -22, 0, 4, -30); A.flap(t, 0); A.pose(ps(idle(t), hit([[0.1, { rUp: 10, lUp: 10 }], [0.5, { rUp: 92, lUp: 92 }], [0.9, { rUp: 86, lUp: 86 }]], u), talk(t, 0.5))); face(A, u, [[0, 'flat'], [0.45, 'whoa']]); E.key(-30, 6, 12, 3, 0);
        C(cam, p, [-37, 3.4, 12.5], [-35.5, 3.7, 11.6], [-10, 6.6, 0.5], [-10, 7, 0.5], 26); } }; },
  // 7 — The rule is simple. Tooth out, coin in, gone by sunrise.
  //   Blocking: over the rooftops. Ms. Floss (pink wings, glasses) hovers with THE RULES board and raps each line with a pointer; Midge hovers opposite, nodding along. The clock tower sits between them in the distance.
  //   Camera: (a) two-shot, slow push (lens 28); (b) the board, close (lens 36).
  (S, cam) => { const E = VL(S, cam); E.focus(2, 22); const B = floss(S, 'stern', [-2.9, 12, 22], 62), A = midge(S, 'happy', [5.1, 11.4, 22], -62);
    const bd = label57([['THE RULES', 900, '#e8508a'], ['1. TOOTH OUT', 900, '#2a2018'], ['2. COIN IN', 900, '#2a2018'], ['3. GONE BY SUNRISE', 900, '#c8281e']], { w: 3.7, h: 3.2, bg: '#fbf6e8' }); bd.material.emissive = new THREE.Color(0x4a4a48); S.add(bd); const ptr = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.6, 6), new THREE.MeshStandardMaterial({ color: 0x3a2a1c })); S.add(ptr);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.34]); fly(B, t, [-2.9, 12, 22], 62); fly(A, t + 1, [5.1, 11.4, 22], -62); const ln = Math.min(2, Math.floor(ramp(t, d * 0.34, d) * 3)); const tap = Math.abs(Math.sin(ramp(t, d * 0.34, d) * 3 * Math.PI));
      B.pose(ps(FLY, { lean: 2, rFwd: 120 + tap * 10, rUp: -20, turn: -30 }, talk(t, 0.5))); A.pose(ps(FLY, { lean: 2, nod: Math.sin(t * 5) * 6 + 4 }, look(lookAt(A, hd(B)), 0.7))); face(A, t, [[0, 'happy'], [d * 0.8, 'eager']]);
      bd.position.set(1.1, 16.2, 22.4); bd.rotation.y = -0.1; const h = hand(B, 'R'); const tip = [0.1, 16.6 - ln * 0.76 + tap * 0.1, 22.5]; ptr.position.set((h[0] + tip[0]) / 2, (h[1] + tip[1]) / 2, (h[2] + tip[2]) / 2); ptr.lookAt(tip[0], tip[1], tip[2]); ptr.rotateX(Math.PI / 2); ptr.scale.y = Math.hypot(tip[0] - h[0], tip[1] - h[1], tip[2] - h[2]) / 2.6;
      E.key(1, 14, 30, 4.2, 0, 0xffe2c0, 46);
      if (k === 0) C(cam, p, [2.2, 13.4, 42.5], [1.8, 13.8, 40.5], [1.1, 15.2, 22], [1.1, 15.4, 22], 28); else C(cam, p, [2.6, 16.4, 32.4], [2.3, 16.3, 31.4], [1.1, 16.3, 22.4], [1.1, 16.1, 22.4], 30); }; },
  // 8 — "Get caught in daylight," said my boss, "and you lose your wings."
  //   Blocking: (a) close on Ms. Floss, over her glasses, one finger up. (b) close on Midge: the smile drops; she looks back at her own wings, which give a nervous little flutter.
  //   Camera: (a) 3/4 close push (lens 34); (b) 3/4 close from her wing side (lens 34).
  (S, cam) => { const E = VL(S, cam); E.focus(2, 22); const B = floss(S, 'stern', [-2.9, 12, 22], 62), A = midge(S, 'eager', [5.1, 11.4, 22], -62);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.56]); fly(B, t, [-2.9, 12, 22], 62); const u = t - d * 0.56; place(A, 5.1, 11.4 + Math.sin(t * 3) * 0.2, 22, -62); A.flap(t, u > 0.5 ? 0.25 + 0.75 * Math.abs(Math.sin(u * 9)) : 1);
      B.pose(ps(FLY, { lean: 6, nod: 8 }, hit([[0.2, { rFwd: 20 }], [0.55, { rFwd: 110, rUp: -20 }]], t), talk(t, 0.9))); face(B, t, [[0, 'stern'], [d * 0.4, 'scold']]);
      A.pose(ps(FLY, { lean: 2 }, hit([[0, {}], [0.35, { turn: 44, nod: 6 }], [1.0, { turn: 38, nod: 10 }]], Math.max(0, u)))); face(A, u, [[-9, 'eager'], [0, 'nervous'], [0.6, 'worried']]); E.key(1, 14, 30, 4.2, 0, 0xffe2c0, 46);
      if (k === 0) faceCam(cam, p, hd(B), 62, { dist: 6.8, lens: 34, side: -1.4, up: 0.2 }); else faceCam(cam, p, hd(A), -62, { dist: 7.4, lens: 34, side: 2.4, up: 0.3 }); }; },
  // 9 — Tonight, Humphrey lost a molar.
  //   Blocking: the bedroom. Slow push across the mattress to the pillow: one corner is propped up by something big and white. Humphrey snores (ZZZ), candle flickering on the nightstand.
  //   Camera: low over the sheet, pushing in (lens 30).
  (S, cam) => { const { E, H, snore } = bed(S, cam, { clock: [3, 55] }); const f = lieFridge(S); E.flap(8);
    return (t, d) => { E.update(t); H.pose(HP(t)); snore(t); E.flap(8 + Math.sin(t * 1.5) * 0.5); C(cam, t / d, [-45, 9, 16], [-38.5, 5, 7], [-12, 4, -7], [-16, 2.6, -7], 30); }; },
  // 10 — Sunrise was at six. It was already four.
  //   Blocking: (a) the village clock tower: four o'clock, the six ringed in red. (b) Midge in front of it checks, winces, zips off left.
  //   Camera: (a) long lens on the clock face (lens 44); (b) medium, clock behind her (lens 30).
  (S, cam) => { const E = VL(S, cam); E.focus(40, 10); E.clock.userData.set(4, 0); const A = midge(S, 'worried', [37, 20, 9], 16); const tr = trail(S);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.5]); const u = t - d * 0.5; const go = Math.max(0, u - 0.75); fly(A, t, [37 - go * go * 60, 17.5 + go * 3, 10], 16 - sm(u, 0.6, 0.8) * 100); A.pose(ps(FLY, hit([[0, { turn: 40, nod: -14 }], [0.4, { turn: 0, nod: 0 }]], u), go > 0 ? { lean: 40 } : {})); face(A, u, [[-9, 'worried'], [0.35, 'gasp']]); tr(t, A, 1); E.key(39, 23, 18, 4, 0);
      if (k === 0) C(cam, p, [44, 17, 30], [43.5, 19, 24], [42, 27, -2], [42, 27, -2], 44); else C(cam, p, [40.8, 21, 24], [40.2, 21.4, 22.8], [38.8, 22.8, 6], [38.8, 23, 6], 28); }; },
  // 11 — A giant's coin is as big as a tractor wheel.
  //   Blocking: the foot of the mountain road. A silver coin taller than she is stands on its edge; Midge puts her shoulder to it and heaves; it rocks, then starts to roll.
  //   Camera: low profile from the verge, the coin towering (lens 26).
  (S, cam) => { const E = VL(S, cam); E.focus(-44, 9); const A = midge(S, 'determined', [-40.4, 0, 9], -90); const c = coin61('silver', 2.8); S.add(c);
    return (t, d) => { E.update(t); const k = sm(t, d * 0.5, d); const x = -44 - k * 3.4; c.position.set(x, 2.8, 9); c.rotation.z = -x / 2.8 + Math.sin(t * 6) * 0.05 * (1 - k); c.rotation.x = Math.sin(t * 3) * 0.05 * (1 - k); place(A, x + 3.5, 0, 9, -90); A.flap(t, 0.15);
      A.pose(ps(k > 0.02 ? walk(t, 0.7, 16) : idle(t), { lean: 26 + Math.sin(t * 6) * 4, rFwd: 84, lFwd: 84, nod: -10, turn: 36 })); face(A, t, [[0, 'determined'], [d * 0.35, 'furious'], [d * 0.75, 'determined']]); E.key(-47, 5, 18, 4.4, 0);
      C(cam, t / d, [-53.5, 1.5, 21.5], [-52.6, 1.7, 20], [-45, 3.2, 9], [-46, 3.4, 9], 26); }; },
  // 12 — I rolled it up the mountain. Almost.
  //   Blocking: SCALE: the long road up to the giant's house, moon behind. Midge is a dot pushing a silver disc up the slope. "Almost": two steps from the top she slips; the coin stops… and starts back.
  //   Camera: wide from below and to the side, drifting up (lens 22).
  (S, cam) => { const E = VL(S, cam, { area: 90 }); E.focus(-150, 9); const A = midge(S, 'determined', [-140, 0, 9], -90); const c = coin61('silver', 2.8); S.add(c); const dp = puff(S, 10);
    return (t, d) => { E.update(t); const T1 = d * 0.62; const up = sm(t, 0, T1), dn = Math.max(0, t - T1 - 0.25); const x = lerp(-132, -164, up) + dn * dn * 30; const y = slopeY61(x); c.position.set(x - 3.2, y + 3.9, 9); c.rotation.z = -x / 2.8;
      const ax = lerp(-132, -164, up) + Math.min(1.2, dn * 6); place(A, ax, slopeY61(ax) + (dn > 0.1 ? 1.2 : 0), 9, -90); A.root.rotation.z = 0; A.flap(t, dn > 0.1 ? 1 : 0.15);
      A.pose(ps(dn > 0 ? {} : walk(t, 1.2, 26), dn > 0 ? { lean: -20, rUp: 80, lUp: 80 } : { lean: 30, rFwd: 84, lFwd: 84 })); face(A, t, [[0, 'determined'], [T1, 'gasp'], [T1 + 0.35, 'terror']]); dp(t, [ax - 1, y + 0.4, 9.5], T1, 3, 0.7); E.key(ax + 6, y + 8, 22, 5, 0, 0xffe2c0, 60);
      C(cam, t / d, [-131, 35, 36], [-135, 39, 32], [-155, 41, 8], [-157, 43, 8], 24); }; },
  // 13 — Then it rolled back down. Through the whole town.
  //   Blocking: (a) the bottom of the road: the coin comes straight at the lens and thunders past, Midge flying flat-out behind it. (b) the village street: it bowls along left to right past the SWEETS shop — its gold chocolate-coin sign swinging over the door — and the notice board.
  //   Camera: (a) ground level, the coin fills the frame (lens 20); (b) wide across the street, panning with it (lens 22).
  (S, cam) => { const E = VL(S, cam); const A = midge(S, 'terror', [-70, 8, 9], 90); const c = coin61('silver', 2.8); S.add(c); const tr = trail(S);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.42]);
      if (k === 0) { E.focus(-56, 9); const x = lerp(-96, -40, p * p * 0.6 + p * 0.4); c.position.set(x, slopeY61(x) + 2.8, 9); c.rotation.z = -x / 2.8; fly(A, t, [x - 9, slopeY61(x - 9) + 5, 9.6], 90); A.pose(ps(FLY, { lean: 44, rFwd: 110, lFwd: 110 })); C(cam, p, [-45.5, 1.3, 11.8], [-45.5, 1.5, 12.2], [-70, 8, 9], [-58, 4.6, 9], 20); shake(cam, t, d * 0.3, 0.8, 0.5); }
      else { E.focus(-14, 9); const x = lerp(-46, 14, p); c.position.set(x, 2.8, 9); c.rotation.z = -x / 2.8; fly(A, t, [x - 8, 5.4, 10], 90); A.pose(ps(FLY, { lean: 44, rFwd: 110, lFwd: 110 })); face(A, t, [[0, 'yell']]); E.sign.rotation.z = Math.sin(t * 5) * 0.16; E.key(x - 6, 7, 20, 3, 0);
        C(cam, p, [-18, 4.4, 38], [-10, 4.4, 37], [-38, 6.4, 4], [8, 6.4, 4], 22); } tr(t, A, 1); }; },
  // 14 — It flattened a mailbox, two fences and a prize pumpkin.
  //   Blocking: the coin swerves into the garden of the blue house: mailbox (flat), fence one (flat), fence two (flat), and the huge 1ST PRIZE pumpkin (pancake). Midge winces at each one, flying behind.
  //   Camera: low tracking shot alongside (lens 28).
  (S, cam) => { const E = VL(S, cam); const A = midge(S, 'wince', [0, 6, 10], 90); const c = coin61('silver', 2.8); S.add(c); const pf = [0, 1, 2, 3].map(() => puff(S, 12, 0x7a7a90)); const sp = sparks(S, 0xf08a2a, 30);
    return (t, d) => { E.update(t); const p = t / d; const x = lerp(4, 33, p); E.focus(x, 6); c.position.set(x, 2.8, 4.9); c.rotation.z = -x / 2.8; const hits = [12, 17.5, 23.5, 25.6].map((hx) => (hx - 4) / 29 * d);
      const sq = (i) => sm(t, hits[i] - 0.05, hits[i] + 0.1); E.mailbox.scale.y = 1 - 0.92 * sq(0); E.fences[0].rotation.x = -1.5 * sq(1); E.fences[1].rotation.x = -1.5 * sq(2); E.pumpkin.scale.set(1 + 0.6 * sq(3), 1 - 0.86 * sq(3), 1 + 0.6 * sq(3));
      [[12, 1, 4.6], [17.5, 1, 4], [23.5, 1, 4], [25, 1, 5.4]].forEach((o, i) => pf[i](t, o, hits[i], 2.0, 0.7)); sp(t, [25, 1.2, 5.4], hits[3], 9, 0.7, 0.6);
      fly(A, t, [x - 8.5, 5.6, 8.6], 90); const n = hits.filter((h) => t > h).length; A.pose(ps(FLY, { lean: 30, rFwd: 80, lFwd: 80 }, hit([[0, {}], ...hits.flatMap((h) => [[h, { nod: 0 }], [h + 0.12, { nod: 16, rUp: 30, lUp: 30 }], [h + 0.3, { nod: 0 }]])], t))); face(A, t, [[0, 'worried'], [hits[0], 'wince'], [hits[1] + 0.1, 'appalled'], [hits[3], 'terror']]); E.key(x - 4, 6, 18, 3, 0);
      C(cam, p, [x + 1, 1.8, 19.5], [x + 3, 2.0, 18.5], [x - 2.5, 3.0, 5.4], [x - 2, 3.0, 5.4], 28); hits.forEach((h) => shake(cam, t, h, 0.5, 0.3)); }; },
  // 15 — Then it sank to the bottom of the lake.
  //   Blocking: the jetty. The coin rumbles down the planks, off the end — plop — rings spread across the moonlit water. Midge brakes above the rings and just hovers there, looking down.
  //   Camera: from the bank, wide with the moon glint on the water (lens 24).
  (S, cam) => { const E = VL(S, cam); E.focus(70, 9); const A = midge(S, 'terror', [60, 6, 9], 90); const c = coin61('silver', 2.8); S.add(c); const sp = sparks(S, 0xcfe4ff, 40);
    return (t, d) => { E.update(t); const T1 = d * 0.36; const x = lerp(56, 74.5, ramp(t, 0, T1)) + Math.max(0, t - T1) * 4; const fall = Math.max(0, t - T1); c.position.set(Math.min(x, 78), 3.9 - fall * fall * 16, 9); c.rotation.z = -x / 2.8; c.visible = c.position.y > -3; E.splash(t, T1 + 0.3, 77.5, 9); sp(t, [77.5, 0.4, 9], T1 + 0.3, 8, 0.7, 0.5);
      const ax = lerp(48, 72, sm(t, 0, T1 + 0.5)); fly(A, t, [ax, 6.2, 9.4], 90 - sm(t, T1 + 0.4, T1 + 0.8) * 50); A.pose(ps(FLY, t < T1 + 0.4 ? { lean: 34, rFwd: 100, lFwd: 100 } : { lean: 12, nod: 28, rUp: 10, lUp: 10 })); face(A, t, [[0, 'terror'], [T1 + 0.5, 'blank']]); E.key(70, 8, 20, 3, 0);
      C(cam, t / d, [60, 5.4, 30], [62, 5.0, 28], [72, 3.2, 9], [75, 2.8, 9], 24); }; },
  // 16 — Five o'clock. No coin.
  //   Blocking: (a) the clock tower: five. (b) Midge sits on the end of the jetty with her chin in her hands; one last bubble pops in front of her.
  //   Camera: (a) long lens (44); (b) close 3/4 from the water side (lens 34).
  (S, cam) => { const E = VL(S, cam); E.clock.userData.set(5, 0); const A = midge(S, 'frazzled', [71.6, -0.4, 9], 90); const bub = new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 10), new THREE.MeshStandardMaterial({ color: 0xdff0ff, transparent: true, opacity: 0.6, emissive: 0x6688aa })); S.add(bub);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.4]); A.flap(t, 0); A.pose(ps(idle(t, 0.6), { rLeg: 88, lLeg: 88, rFwd: 56, lFwd: 56, rUp: -10, lUp: -10, lean: 18, nod: 10 })); face(A, t, [[0, 'frazzled'], [d * 0.8, 'pout']]); const u = t - d * 0.4; bub.position.set(77, lerp(-0.4, 1.6, ramp(u, 0.1, 0.7)), 9); bub.visible = u > 0.1 && u < 0.7; E.key(78, 4, 14, 3.2, 0);
      if (k === 0) { E.focus(40, 10); C(cam, p, [43.5, 19, 26], [43.2, 20.5, 22], [42, 27, -2], [42, 27, -2], 44); } else { E.focus(72, 9); faceCam(cam, p, [71.6, 3.3, 9], 90, { dist: 7.2, lens: 34, side: 1.6, up: 0.2 }); } }; },
  // 17 — But the sweet shop had a sign. A giant chocolate coin, in gold foil.
  //   Blocking: (a) over Midge's shoulder in the empty street: she lifts her head — above the SWEETS shop door hangs a gold coin exactly the right size, glowing. (b) the sign, hero close-up, gold sparkles. (c) her face: gold light on it, a slow, guilty grin.
  //   Camera: (a) over-shoulder tilt up (lens 26); (b) low, close (lens 40); (c) face (lens 36).
  (S, cam) => { const E = VL(S, cam); E.focus(-18, 8); const A = midge(S, 'sad', [-13, 3.2, 15], -160); const au = trail(S, 0xffd060, 40);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.34, 0.7]); fly(A, t, [-13, 3.2, 15], k === 2 ? -10 : -160, 0.6); E.signL.intensity = 40 + 30 * Math.sin(t * 4) ** 2; au(t, { root: { position: { x: V61.sign[0], y: V61.sign[1] - 2.6, z: V61.sign[2] + 0.4 } } }, k === 1 ? 1 : 0.5);
      if (k === 0) { A.pose(ps(FLY, { lean: 2 }, hit([[0, { nod: 26 }], [0.5, { nod: -22, turn: -14 }]], t))); C(cam, p, [-8.8, 6.2, 22.6], [-9.4, 6.4, 21.6], [-17, 9, 6], [-18.6, 12.4, 3], 26); }
      else if (k === 1) C(cam, p, [-17, 11.2, 13], [-17.8, 12, 10.6], V61.sign, V61.sign, 40);
      else { const u = t - d * 0.7; A.pose(ps(FLY, { lean: 2, nod: -12, turn: -8 }, hit([[0.2, {}], [0.5, { rFwd: 118, rUp: -30 }]], u))); face(A, u, [[-9, 'sad'], [0, 'ooh'], [0.45, 'sly']]); E.key(-12, 9, 22, 5, 0, 0xffd070, 30); faceCam(cam, p, hd(A), -10, { dist: 6.6, lens: 36, side: -0.7, up: 0.5 }); } }; },
  // 18 — I borrowed it. He would never know.
  //   Blocking: (a) at the bracket: Midge twists the sign off its hook — pop — and nearly drops with the weight; an I.O.U. note is left swinging on the hook. (b) she flies off left with the coin over her head, grinning far too widely.
  //   Camera: (a) close on the hook (lens 32); (b) wide, low, tracking (lens 24).
  (S, cam) => { const E = VL(S, cam); E.focus(-20, 8); E.sign.visible = false; const c = coin61('choc', 2.8); S.add(c); const A = midge(S, 'determined', [-16.5, 13, 1.8], -74); const iou = label57([['I.O.U.', 900, '#2a2018'], ['1 coin', 700, '#2a2018'], ['— T.F.', 700, '#e8508a']], { w: 1.5, h: 1.8, bg: '#fbf6e8' }); iou.material.emissive = new THREE.Color(0x555555); S.add(iou); const sp = sparks(S, 0xffd060, 30); const tr = trail(S);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.5]); const T1 = d * 0.24;
      if (k === 0) { const off = hn([[T1, 0], [T1 + 0.3, 1]], t); fly(A, t, [-15.4, 12.6 - off * 1.3, 2.4], -80, 0.5); A.pose(ps(FLY, { lean: 4, rFwd: 96, lFwd: 96, rUp: -10, lUp: -10 }, anticipate(t, T1, 1.5))); face(A, t, [[0, 'determined'], [T1, 'whoa'], [T1 + 0.4, 'cheese']]); c.position.set(V61.sign[0] + off * 0.6, V61.sign[1] - off * 1.6, V61.sign[2] + 0.4 + off * 1.6); c.rotation.z = Math.sin(t * 20) * 0.12 * (1 - off) + off * 0.3; sp(t, [V61.sign[0], V61.sign[1] + 2.6, 0.6], T1, 5, 0.5, 0.4);
        iou.visible = t > T1 + 0.1; iou.position.set(-20, 18.2 + Math.cos(t * 5) * 0.06, 0.6); iou.rotation.z = Math.sin(t * 5) * 0.3; E.key(-14, 15, 10, 3.4, 0, 0xffe2c0, 30); C(cam, p, [-13.5, 13.6, 13.6], [-14.4, 14, 12.4], [-18.6, 14.8, 1], [-18.8, 14.6, 1], 32); }
      else { const u = t - d * 0.5; const x = -22 - u * 11; iou.visible = true; iou.position.set(-20, 18.2, 0.6); iou.rotation.z = Math.sin(t * 5) * 0.2; fly(A, t, [x, 5.2 + Math.sin(t * 6) * 0.5, 11], -90); A.pose(ps(FLY, { lean: 10, rUp: 150, lUp: 150, turn: 44 })); face(A, t, [[0, 'cheese']]); const h = hd(A); c.position.set(x, h[1] + 3.6, 11); c.rotation.z = Math.sin(t * 7) * 0.2; c.rotation.y = 0; tr(t, A, 1); E.focus(x, 10); E.key(x + 4, 7, 20, 3.4, 0);
        C(cam, p, [x + 7, 2.6, 24], [x + 4, 2.8, 23], [x - 1, 6.4, 11], [x - 1, 6.6, 11], 24); } }; },
  // 19 — Up the mountain. In through the keyhole.
  //   Blocking: (a) she flies up the long road under the moon with the gold coin on her back. (b) inside: the keyhole in the giant's door, moonlight through it — the coin slides in edge-on, then Midge squeezes through after it and pops out like a cork.
  //   Camera: (a) wide, tracking up (lens 22); (b) inside the room, close on the brass plate (lens 30).
  two((S, cam) => { const E = VL(S, cam, { area: 90 }); const A = midge(S, 'determined', [-100, 20, 9], -90); const c = coin61('choc', 2.8); S.add(c); const tr = trail(S);
    return (t, d) => { E.update(t); const p = t / d; const x = lerp(-110, -150, p), y = slopeY61(x) + 7; fly(A, t, [x, y, 9], -90); A.pose(ps(FLY, { lean: 36, rFwd: 40, lFwd: 40 })); c.position.set(x + 0.6, y + 3.6, 8.2); c.rotation.set(0.3, 0, 0.3); tr(t, A, 1); E.focus(x, 9); E.key(x + 6, y + 6, 22, 5, 0, 0xffe2c0, 60); C(cam, p, [x + 16, y - 6, 40], [x + 13, y - 5, 38], [x - 8, y + 6, 6], [x - 10, y + 8, 6], 22); }; },
  (S, cam) => { const { E, H, snore } = bed(S, cam, { clock: [5, 10] }); const A = midge(S, 'determined', [60, -4, -29], 0); const c = coin61('choc', 2.8); S.add(c); const sp = sparks(S, 0x9af0e0, 30);
    return (u, d) => { E.update(u); H.pose(HP(u)); const X = 60; const ck = sm(u, 0.05, 0.4), mk2 = hn([[0.45, 0], [0.75, 1]], u); c.position.set(X + sm(u, 0.4, 0.9) * 3.4, lerp(-2.4, -9, sm(u, 0.4, 1.0)), lerp(-39, -27, ck)); c.rotation.set(0, Math.PI / 2, 0.2 + ck * 2);
      place(A, X, lerp(-5.6, -4, mk2), lerp(-40, -29, mk2), 0); const s = u < 0.75 ? lerp(0.25, 1, sm(u, 0.6, 0.75)) : 1 + Math.sin((u - 0.75) * 20) * 0.12 * Math.exp(-(u - 0.75) * 6); A.root.scale.set(s, 1, s); A.root.visible = u > 0.45; A.flap(u, 1); A.pose(ps(FLY, { rUp: 60, lUp: 60 })); face(A, u, [[-9, 'determined'], [0.5, 'wince'], [0.78, 'dizzy']]); sp(u, [X, -1, -33], 0.72, 6, 0.5, 0.4); E.key(52, 2, -24, 4, 0, 0xffe2c0, 40);
      C(cam, u / d, [49, 1.5, -14], [50.5, 0.8, -16.5], [60, -2, -34], [60, -2.4, -34], 30); }; }, 0.46),
  // 20 — His bed was as big as a football field.
  //   Blocking: SCALE: Midge (a mint spark, the gold coin dangling under her) flies out over the foot of the bed. The quilt rises and falls like a hill; the candle is a bonfire; the moon is in the window.
  //   Camera: very wide from behind and above her, craning down (lens 18).
  (S, cam) => { const { E, H, snore } = bed(S, cam, { clock: [5, 10] }); lieFridge(S); E.flap(8); const A = midge(S, 'awe', [48, 26, 118], -140); const c = coin61('choc', 2.8); S.add(c); const tr = trail(S, 0x9af0e0, 40);
    return (t, d) => { E.update(t); H.pose(HP(t)); snore(t); const p = t / d; const pos = lerp3([52, 26, 124], [30, 20, 92], sm(t, 0, d)); fly(A, t, pos, -148); A.pose(ps(FLY, { lean: 24 })); c.position.set(pos[0], pos[1] - 3.4, pos[2]); c.rotation.set(0, 0.6, Math.sin(t * 3) * 0.2); tr(t, A, 1); E.key(pos[0] + 4, pos[1] + 4, pos[2] + 10, 4, 0, 0xffe2c0, 40);
      C(cam, p, [70, 44, 150], [66, 36, 142], [10, 8, 20], [6, 5, 14], 18); }; },
  // 21 — His snore blew me back out the door. Twice.
  //   Blocking: she flies in toward his face from the door side; he breathes out — a gale — and she tumbles backwards across the room and out through the keyhole (pop). "Twice.": she squeezes back in, hair on end, gets one metre, and — again.
  //   Camera: high 3/4 from the foot of the bed: his head left, the door right; whip with her on the second one (lens 22).
  (S, cam) => { const { E, H, snore } = bed(S, cam, { clock: [5, 20] }); lieFridge(S); E.flap(8); const A = midge(S, 'determined', [-46, 14, 12], 90); const g1 = puff58(S, 0xeaf2ff, 22), g2 = puff58(S, 0xeaf2ff, 22); const tr = trail(S);
    return (t, d) => { E.update(t); const B1 = d * 0.3, B2 = d * 0.78; const blow = (b) => { const u = t - b; return u > 0 ? Math.exp(-u * 3) * Math.min(1, u * 12) : 0; }; H.pose(HP(t, { turn: -40, nod: -8 * (blow(B1) + blow(B2)) })); snore(t, 0.6); const m = mouthOf(H, 10, 2);
      g1(t, [m.x - 6, m.y + 3, m.z + 3], B1, 14, 0.9); g2(t, [m.x - 6, m.y + 3, m.z + 3], B2, 14, 0.7);
      let x, y = 14, rz = 0; if (t < B1) x = lerp(-46, m.x - 12, sm(t, 0, B1)); else if (t < B1 + 0.45) { const u = (t - B1) / 0.45; x = lerp(m.x - 12, -92, u * (2 - u)); y = 14 + u * 9; rz = u * 14; } else if (t < B2) { const u = sm(t, B1 + 0.6, B2); x = lerp(-72, m.x - 16, u); y = 15; } else { const u = Math.min(1, (t - B2) / 0.4); x = lerp(m.x - 16, -92, u * (2 - u)); y = 15 + u * 9; rz = u * 12; }
      fly(A, t, [x, y, 12], 90, 0.3); A.root.rotation.z = rz; A.pose(ps(FLY, rz ? { rUp: 110, lUp: 110, rLeg: 40, lLeg: -30 } : { lean: 20 })); face(A, t, [[0, 'determined'], [B1, 'terror'], [B1 + 0.6, 'frazzled'], [B2, 'yell']]); tr(t, A, 1); E.key(x - 4, y + 6, 26, 4, 0, 0xffe2c0, 44);
      C(cam, t / d, [-48, 22, 34], [-46, 21, 32], [-12, 14, 6], [-14, 14, 6], 22); shake(cam, t, B1, 0.7, 0.5); shake(cam, t, B2, 0.7, 0.4); }; },
  // 22 — The tooth was under his pillow. The pillow weighed more than a bus.
  //   Blocking: (a) Midge lands on the sheet by the pillow: one corner sits on something white. She crouches and peers under. (b) she gets both hands under the edge and LIFTS — nothing; her feet slide out and she ends flat on her back.
  //   Camera: (a) low wide across the sheet, his head a hill behind (lens 26); (b) close 3/4 (lens 32).
  (S, cam) => { const { E, H, snore } = bed(S, cam, { clock: [5, 25] }); lieFridge(S); E.flap(8); const A = midge(S, 'ooh', [-31.5, 0, -1], 86);
    return (t, d) => { E.update(t); H.pose(HP(t)); snore(t, 0.5); const [k, p] = seg(t, d, [0.46]); const u = t - d * 0.46; E.key(-30, 6, 12, 4.4, 0, 0xffe2c0, 44);
      if (k === 0) { const dn = hn([[0.1, 8], [0.5, 0]], t); place(A, -32, dn, 0, 86); A.flap(t, dn > 0.2 ? 1 : 0.1); A.pose(ps(idle(t), dn > 0.2 ? FLY : hit([[0.5, {}], [0.9, { lean: 30, nod: 10, rLeg: 30, lLeg: 30, bob: -0.5 }]], t))); face(A, t, [[0, 'ooh'], [0.8, 'suspicious']]); C(cam, p, [-42, 3.2, 18], [-40.5, 3.0, 15.5], [-27, 4.2, -4], [-27, 4, -4], 26); }
      else { place(A, -31.6, 0, -4, 90); A.flap(t, 0.2 + 0.8 * ramp(u, 0.2, 0.9)); const sl = sm(u, 1.0, 1.25); A.pose(ps(hit([[0, { lean: 30, rFwd: 60, lFwd: 60, bob: -0.5, rLeg: 30, lLeg: 30 }], [0.3, { lean: 6, rFwd: 96, lFwd: 96, bob: 0.1 }], [1.0, { lean: -6 + Math.sin(t * 30) * 2, rFwd: 104, lFwd: 104, bob: 0.14 }], [1.25, { lean: -70, rFwd: 150, lFwd: 150, bob: -1.2, rLeg: 60, lLeg: 60 }]], u), { turn: 46 })); A.root.position.x = -31.6 - sl * 1.6; face(A, u, [[0, 'determined'], [0.35, 'furious'], [1.05, 'dizzy']]); E.flap(8 + ramp(u, 0.3, 1.0) * 0.6 * Math.abs(Math.sin(t * 30)));
        C(cam, p, [-39.5, 3.8, 9], [-38.6, 3.4, 7.6], [-31, 3.6, -4.2], [-31.6, 2.8, -4.2], 28); } }; },
  // 23 — So I lifted it with a car jack.
  //   Blocking: a red car jack under the corner of the pillow; Midge cranks the handle, tongue out; the pillow corner rises click by click and the white thing shows.
  //   Camera: low 3/4 push, the jack in the foreground (lens 30).
  (S, cam) => { const { E, H, snore } = bed(S, cam, { clock: [5, 30] }); lieFridge(S); const J = jack61(); J.scale.setScalar(1.5); J.position.set(-25.6, 0, -1.5); J.rotation.y = Math.PI; S.add(J); const A = midge(S, 'determined', [-30.6, 0, -1.5], 90);
    return (t, d) => { E.update(t); H.pose(HP(t)); snore(t, 0.5); const steps = Math.floor(t * 4) / 4 + sm(t % 0.25, 0, 0.1) * 0.25; const k = clamp01(steps / d); E.flap(8 + k * 12); J.userData.lift(0.35 + k * 0.55); A.flap(t, 0.1);
      A.pose(ps(idle(t, 0.5), { lean: 20, rFwd: 60 + Math.sin(t * 25) * 22, rUp: -10, lFwd: 50, turn: 44, nod: 6 })); face(A, t, [[0, 'determined'], [d * 0.6, 'eager']]); E.key(-32, 6, 10, 4.4, 0, 0xffe2c0, 44);
      C(cam, t / d, [-37, 2.6, 9.6], [-35.4, 2.8, 8.2], [-25.5, 3.4, -3], [-24.6, 4.2, -3.6], 30); }; },
  // 24 — Then he rolled over. Right on top of it.
  //   Blocking: Humphrey grunts, his head rolls toward her and an arm the size of a bus swings out of the quilt and drops across the pillow corner. The jack pings away. Midge jumps clear and hangs in the air, arms out: "…really?"
  //   Camera: high wide from the foot of the bed, a jolt on the landing (lens 22).
  (S, cam) => { const { E, H, snore } = bed(S, cam, { clock: [5, 35] }); lieFridge(S); const J = jack61(); J.scale.setScalar(1.5); J.position.set(-25.6, 0, -1.5); S.add(J); J.userData.lift(0.9); const A = midge(S, 'eager', [-35.5, 0, 9], 80); const pf = puff(S, 20, 0xf4f0e6);
    return (t, d) => { E.update(t); const T1 = d * 0.42; const k = hn([[T1 - 0.5, 0], [T1, 1]], t, x => x * x); H.pose(HP(t, { turn: -50 * sm(t, 0.1, T1), rUp: 128 * k })); snore(t, 0.5); E.flap(20 - 17 * sm(t, T1 - 0.08, T1 + 0.05)); const fl = Math.max(0, t - T1); J.position.set(-25.6 - fl * 22, fl * 16 - fl * fl * 22, -1.5 + fl * 14); J.rotation.z = fl * 14; J.visible = J.position.y > -6; pf(t, [-24, 3, -2], T1, 9, 0.9);
      const up = hn([[T1 - 0.25, 0], [T1 + 0.1, 1]], t); fly(A, t, [-36, up * 5, 11], 80, up); A.flap(t, up > 0.1 ? 1 : 0.1); A.pose(ps(up > 0.1 ? FLY : idle(t), hit([[T1 + 0.3, {}], [T1 + 0.6, { rUp: 70, lUp: 70, nod: -6 }]], t))); face(A, t, [[0, 'eager'], [T1 - 0.2, 'terror'], [T1 + 0.5, 'unimpressed']]); E.key(-38, 8, 22, 4.4, 0, 0xffe2c0, 44);
      C(cam, t / d, [-58, 30, 44], [-56, 27, 40], [-16, 5, 0], [-16, 4.6, 0], 22); shake(cam, t, T1, 1.6, 0.7); }; },
  // 25 — I tickled his nose with my wing.
  //   Blocking: his face is turned toward us on the pillow, arm still over the corner. Midge backs up to the end of his nose and flutters one wing against it, watching over her shoulder. The nose twitches. The whole face scrunches.
  //   Camera: 3/4 on his face, Midge small and bright against it (lens 30).
  (S, cam) => { const { E, H } = bed(S, cam, { clock: [5, 40] }); lieFridge(S); E.flap(3); const A = midge(S, 'sly', [0, 16, 8], -50); const tr = trail(S);
    return (t, d) => { E.update(t); const tw = sm(t, d * 0.4, d); H.pose(HP(t, { turn: -50, rUp: 128, tilt: Math.sin(t * 26) * 2.4 * tw, nod: -6 * sm(t, d * 0.7, d) })); face(H, t, [[0, 'sleeping'], [d * 0.5, 'wince'], [d * 0.86, 'whoa']]); const m = mouthOf(H, 10.2, 0.6); fly(A, t, [m.x - 1.6, m.y - 1.2, m.z + 1.4], 150, 0.4); A.pose(ps(FLY, { lean: 2, turn: -62, nod: 4 })); face(A, t, [[0, 'sly'], [d * 0.86, 'gasp']]); tr(t, A, 1); E.key(m.x - 8, m.y + 3, m.z + 12, 4, 0, 0xffe2c0, 40);
      C(cam, t / d, [-25, 17, 27], [-22, 17.5, 24], [m.x + 3, m.y - 1, m.z - 2], [m.x + 2, m.y - 1, m.z - 2], 30); }; },
  // 26 — He sneezed. I hit the far wall.
  //   Blocking: (a) AH— his head rears back —CHOO: a cannon of air; his arm flies off the pillow; Midge leaves frame right like a bullet. (b) the far wall: she arrives flat against the stone, holds, and peels off slowly.
  //   Camera: (a) wide 3/4, big shake (lens 22); (b) close on the wall, she slides down through frame (lens 32).
  (S, cam) => { const { E, H } = bed(S, cam, { clock: [5, 45] }); lieFridge(S); const A = midge(S, 'terror', [0, 16, 8], 90); const g1 = puff58(S, 0xf4f8ff, 26); const sp = sparks(S, 0xffffff, 40); const tr = trail(S); const dp = puff(S, 14, 0xb0a8b8);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.5]); const T1 = 0.34;
      if (k === 0) { const bk = hn([[0, 0], [T1 - 0.05, 1], [T1 + 0.12, -1.2], [T1 + 0.7, 0]], t, x => x); H.pose(HP(t, { turn: -50 + 50 * sm(t, T1, T1 + 0.5), rUp: 128 * (1 - sm(t, T1, T1 + 0.4)), nod: -14 * bk })); face(H, t, [[0, 'whoa'], [T1, 'yell'], [T1 + 0.6, 'sleeping']]); E.flap(3 + 5 * sm(t, T1, T1 + 0.5)); const m = mouthOf(H, 10.2, 0.6); g1(t, [m.x - 6, m.y + 2, m.z + 4], T1, 20, 0.9); sp(t, [m.x - 2, m.y, m.z + 2], T1, 30, 0.6, 0.7);
        const u = Math.max(0, t - T1); fly(A, t, [m.x - 2 + u * 150, m.y - 1 + u * 30, m.z + 2 + u * 80], 90, u > 0 ? 0 : 0.4); A.root.rotation.z = u * 20; A.pose(ps(FLY, { rUp: 120, lUp: 120 })); tr(t, A, 1); E.key(-8, 22, 22, 4, 0, 0xffe2c0, 40); C(cam, p, [-34, 22, 44], [-36, 23, 47], [6, 13, 0], [8, 14, 2], 22); shake(cam, t, T1, 2.4, 0.8); }
      else { const u = t - d * 0.5; const sl = sm(u, 0.55, 1.4); place(A, 83.2, 34 - sl * 9, 52, -90); A.root.rotation.z = 0; A.flap(t, 0); A.pose({ rUp: 98 - sl * 60, lUp: 104 - sl * 50, rLeg: -6, lLeg: 8, rLegOut: 26 * (1 - sl), lLegOut: 26 * (1 - sl), turn: 62, tilt: 10 * sl }); face(A, u, [[0, 'dizzy'], [0.9, 'ko']]); dp(t, [83, 37, 52], d * 0.5, 3, 0.8); E.key(74, 38, 60, 4.6, 0, 0xffe2c0, 44); H.pose(HP(t));
        C(cam, p, [64, 36, 64], [65.5, 34.5, 63], [83, 37.5, 52], [83, 33.6, 52], 32); shake(cam, t, d * 0.5, 1.4, 0.4); } }; },
  // 27 — Ten to six. The sky was turning pink.
  //   Blocking: (a) the wall clock over the headboard: ten to six, the six ringed in red. (b) Midge, tiny on the sheet, turns to the big window: the stars are going out and the sky over the mountains is pink.
  //   Camera: (a) long lens tilted up (lens 44); (b) behind her, low, the window filling the frame (lens 24).
  (S, cam) => { const { E, H, snore } = bed(S, cam, { time: 'pink', clock: [5, 50] }); lieFridge(S); E.flap(8); const A = midge(S, 'worried', [-33, 0, 17], -72);
    return (t, d) => { E.update(t); H.pose(HP(t)); snore(t, 0.5); const [k, p] = seg(t, d, [0.42]); A.flap(t, 0.3); A.pose(ps(idle(t), { rUp: 12, lUp: 12 }, hit([[d * 0.42, { turn: 50 }], [d * 0.42 + 0.5, { turn: 0, nod: -10 }]], t))); face(A, t, [[0, 'worried'], [d * 0.7, 'gasp']]); E.key(-12, 6, 22, 3.6, 0, 0xffd0d0, 40);
      if (k === 0) C(cam, p, [-18, 30, 12], [-20, 34, 4], [-28, 52, -35], [-28, 52, -35], 44); else C(cam, p, [-25, 4.4, 28], [-27, 4.8, 26], [-60, 13, 10], [-62, 15, 10], 24); }; },
  // 28 — I tied a rope around the tooth, and I pulled.
  //   Blocking: a rope from the white thing under the pillow to Midge, who leans back at 45° and hauls, wings buzzing. It comes out a hand at a time.
  //   Camera: 3/4 from the giant's side, the pink window behind her (lens 28).
  (S, cam) => { const { E, H, snore } = bed(S, cam, { time: 'pink', clock: [5, 52] }); const f = lieFridge(S); E.flap(8); const A = midge(S, 'determined', [-30, 0, -5], 90); const rp = rope61(S);
    return (t, d) => { E.update(t); H.pose(HP(t)); snore(t, 0.5); const pulls = Math.floor(t / 0.55), ph = (t % 0.55) / 0.55; const k = clamp01((pulls + sm(ph, 0.1, 0.5)) / (d / 0.55)); const fx = lerp(-16, -24, k), fz = lerp(-7, -4.6, k); f.position.set(fx, 1.52, fz); const ax = fx - 9.6; place(A, ax, 0, fz + 0.2, 90); A.flap(t, 0.5 + 0.5 * sm(ph, 0.1, 0.5));
      A.pose(ps({ lean: -24 - 10 * sm(ph, 0.1, 0.5), rFwd: 70, lFwd: 70, rUp: -8, lUp: -8, rLeg: 24, lLeg: -14, turn: 30, bob: -0.2 })); face(A, t, [[0, 'determined'], [d * 0.5, 'furious']]); const h = hand(A, 'R'); rp([h[0], h[1], h[2]], [fx - 3.3, 1.6, fz]); E.key(-22, 7, 10, 4, 0, 0xffe2d8, 44);
      C(cam, t / d, [-17, 4.6, 12], [-18, 4.4, 10.6], [-31, 3.4, -3], [-32, 3.4, -3], 28); }; },
  // 29 — It was heavy. It was cold. And it was humming.
  //   Blocking: the thing is out on the open sheet. (a) she drops the rope, panting. (b) she lays a hand on it and snatches it back, shaking the cold off. (c) she puts her ear to it: it is trembling, very slightly; her eyes slide toward us.
  //   Camera: 3/4 close, three small pushes (lens 30 / 34 / 38).
  (S, cam) => { const { E, H, snore } = bed(S, cam, { time: 'pink', clock: [5, 54] }); const f = lieFridge(S, -31, -1); E.flap(8); const A = midge(S, 'exhausted', [-36.6, 0, -1], 90);
    return (t, d) => { E.update(t); H.pose(HP(t)); snore(t, 0.5); const [k, p] = seg(t, d, [0.3, 0.62]); const u1 = t - d * 0.3, u2 = t - d * 0.62; f.position.set(-31 + (k === 2 ? Math.sin(t * 60) * 0.03 : 0), 1.52, -1); A.flap(t, 0.1);
      if (k === 0) { A.pose(ps(idle(t, 2), { lean: 26, rFwd: 40, lFwd: 40, nod: 14, bob: Math.sin(t * 8) * 0.06, turn: 30 })); face(A, t, [[0, 'exhausted']]); }
      else if (k === 1) { A.pose(ps(idle(t), hit([[0, { rFwd: 30 }], [0.3, { rFwd: 74, rUp: -6, lean: 10 }], [0.55, { rFwd: 30, rUp: 40, lean: -8 }], [0.7, { rFwd: 60 + Math.sin(t * 40) * 20, rUp: 40 }]], u1), { turn: 30 })); face(A, u1, [[0, 'flat'], [0.5, 'wince']]); }
      else { A.pose(ps(idle(t), hit([[0, { lean: 6 }], [0.4, { lean: 44, turn: 78, tilt: 16, rFwd: 50, lFwd: 50 }]], u2))); face(A, u2, [[0, 'flat'], [0.5, 'suspicious']]); }
      E.key(-26, 6, 10, 4, 0, 0xffe2d8, 44); C(cam, p, [-22.5, 4.6, 9], [-23.5, 4.3, 7.8], [-33.6, 3.2, -1.2], [-34, 3.1, -1.2], [30, 34, 38][k]); }; },
  // 30 — Teeth don't hum.
  //   Blocking: tight on Midge, ear still against it, one eyebrow climbing.
  //   Camera: close, front 3/4, slow push (lens 38).
  (S, cam) => { const { E, H } = bed(S, cam, { time: 'pink', clock: [5, 55] }); const f = lieFridge(S, -31, -1); E.flap(8); const A = midge(S, 'suspicious', [-36.6, 0, -1], 90);
    return (t, d) => { E.update(t); H.pose(HP(t)); f.position.x = -31 + Math.sin(t * 60) * 0.03; A.flap(t, 0.1); A.pose(ps(idle(t), { lean: 44, turn: 78, tilt: 16, rFwd: 50, lFwd: 50 }, hit([[d * 0.4, {}], [d * 0.7, { lean: -30, turn: -70, tilt: -14 }]], t))); face(A, t, [[0, 'suspicious'], [d * 0.55, 'eyebrow']]); E.key(-26, 6, 10, 4, 0, 0xffe2d8, 44);
      const h = hw(A); C(cam, t / d, [h[0] + 6.5, h[1] + 0.6, h[2] + 6.4], [h[0] + 5.8, h[1] + 0.5, h[2] + 5.6], h, h, 38); }; },
  // 31 — Then I saw the handle.
  //   Blocking: insert: along the top of the white thing, a long steel handle, catching the pink light. Her orange glove comes into frame and closes on it.
  //   Camera: macro push along the handle (lens 44).
  (S, cam) => { const { E, H } = bed(S, cam, { time: 'pink', clock: [5, 56] }); const f = lieFridge(S, -31, -1); E.flap(8); const A = midge(S, 'eyebrow', [-34.2, 0, 3.4], 140); const sp = sparks(S, 0xffffff, 12);
    return (t, d) => { E.update(t); H.pose(HP(t)); A.flap(t, 0.1); A.pose(ps(idle(t, 0.4), { lean: 8 }, hit([[d * 0.25, { lFwd: 20 }], [d * 0.7, { lFwd: 58, lUp: 10 }]], t))); sp(t, [-32.4, 3.7, 0.3], d * 0.2, 2.4, 0.5, 0.3); E.key(-28, 7, 8, 4, 0, 0xffe2d8, 44);
      C(cam, t / d, [-27.4, 5.4, 4.4], [-28.4, 5.0, 3.6], [-31.8, 3.5, 0.2], [-31.8, 3.5, 0.2], 44); }; },
];
