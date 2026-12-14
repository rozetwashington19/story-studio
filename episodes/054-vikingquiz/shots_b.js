// Episode 054 (quiz: What Viking Would You Be?) — lines 15–43: the four paths (A Warcry, B Timekeeper, C Mirage, D Goat Lord) and the recap.
import * as THREE from 'three';
import { idle, walk, run, talk, D, seg, hit, track, pinky, SIT, HUDDLE, POSES, sitGround, burst44, aura44, dust44, glow44, bucket54, rod54, rings54, tint54, vhelm54, goat54, RF54 } from '../../engine/kit.js';
import { you, runa, chief, vil, ps, ramp, sm, lerp, lv, place, faceCam, hd, hn, lin, sml, shake, rumble, face, clamp01, C, V, allow, world, FRONT, BACK, SIDE, HERO, W0, WS, RED, BLUE, GOLD, GREEN, GHOST, trem, cheer, flee, inHand, whiteFlash,
  wolf, wset, wadd, wmix, wtrack, WP, widle, herd, gplace } from './common.js';
import { wkey, penGoats, fisher, RUNA, HORN } from './shots_a.js';

const UA = [4, 0, 6];                                        // where YOU stand for the unlock cards in the square
const unlockCam = (cam, p, U) => C(cam, p, [U[0] + 2.6, 2.1, U[2] + 10.2], [U[0] + 2.2, 2.2, U[2] + 9.5], [U[0], 5.3, U[2]], [U[0], 5.35, U[2]], 22);
const Y1 = [4.5, 0, 6.5];                                   // where YOU yell from (beside the horn)
const YELL = { lean: 18, nod: -14, rUp: 34, lUp: 34, rFwd: -40, lFwd: -40 };
const BLOWN = { lean: 22, neck: 10, nod: -20, jaw: 0.7, mood: -1, ear: 1, tail: 40, legs: [[50, 30], [40, 30], [-20, 0], [-20, 0]] };
const WF = [6, 5, 14], WTILT = 0.42;                         // the wolf frozen in mid-leap over the fishing hole
const HOLE = [6, 36, 10];
const CARRY = { lFwd: 80, lUp: -10, rFwd: 72, rUp: -20 };
const carry = (Y, R, dy = 1.25) => { const a = Y.root.rotation.y, p = Y.root.position; const lx = -1.2, lz = 1.05; R.root.position.set(p.x + lx * Math.cos(a) + lz * Math.sin(a), p.y + dy, p.z - lx * Math.sin(a) + lz * Math.cos(a)); R.root.rotation.y = a; };
const frozenWolf = (W) => { W.g.position.set(...WF); W.g.rotation.x = WTILT; W.pose(WP.leap); W.update(0); };
const SLOT = (i) => [-5.1 + (i % 8) * 2.6, 8 + Math.floor(i / 8) * 3.2];     // goat formation: 3 rows of 8 facing the wolf
const INS = [[-20.7, -9.6, 60], [-15.4, -9.8, -70], [-21.6, -6.3, 100], [-14.3, -6.1, -110]];   // goats inside the shed
const HID = [-18, -1.5, -10.6];
const insideGoats = (S) => { const G = herd(S, 4, 2); G.forEach((g, i) => gplace(g, INS[i][0], 0, INS[i][1], INS[i][2])); return G; };

export const SHOTS_B = [
  // ===== A · BLOW THE WAR HORN → WARCRY =====
  // 15 — If you picked A, you run to the war horn.
  //   Blocking: YOU sprint across the square to the war horn, the wolf roaring over the village behind you; you skid in at the mouthpiece. Camera: low from the shore side, tracking, lens 24.
  (S, cam) => { const E = world(S, cam, SIDE); const W = wolf(S); const Y = you(S, 'determined', [8, 0, 9], 110);
    return (t, d) => { E.update(t); wset(W, t, wtrack([[0, WP.loom], [d * 0.6, WP.roar]], t)); wkey(E, W); const w = sm(t, 0, d * 0.8); const x = lerp(8, HORN[0], w), z = lerp(9, HORN[2], w);
      place(Y, x, 0, z, lerp(110, 180, sm(t, d * 0.55, d * 0.85))); Y.pose(t < d * 0.8 ? run(t, 1.5, 46) : ps(idle(t), { lean: 10, rFwd: 96, lFwd: 96 })); face(Y, t, [[0, 'determined'], [d * 0.7, 'furious']]);
      C(cam, t / d, [22, 2.6, 17.5], [21, 2.8, 16], [x - 1.5, 5.4, z - 4], [x - 2, 6, z - 5], 24); }; },
  // 16 — You take a deep breath, and blow.
  //   Blocking: 3/4 front past the horn: YOU grip the mouthpiece, rear back with a huge breath (chest up, eyes wide) and then slam forward and blow, shaking. Camera: medium close, lens 34, slow push.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'determined', HORN, 180); E.key(15, 6, 0, 0.9);
    return (t, d) => { E.update(t); const blow = d * 0.6; Y.pose(ps(idle(t), { rFwd: 50, lFwd: 50, rUp: -8, lUp: -8 }, hit([[0, { lean: 6 }], [blow - 0.15, { lean: -16, nod: -14, bob: 0.25 }], [blow + 0.12, { lean: 10, nod: 0, bob: 0 }]], t), t > blow ? trem(t, 1.5) : {})); face(Y, t, [[0, 'determined'], [0.3, 'ooh'], [blow, 'wince']]);
      C(cam, t / d, [14.2, 3.6, 1.6], [14.6, 3.7, 2.2], [18, 4.6, 5.3], [18, 4.65, 5.3], 34); }; },
  // 17 — It only squeaks. The wolf laughs at you.
  //   Blocking: (a) side-on: one sad little ring wobbles out of the huge bell and droops; YOU sag at the mouthpiece. (b) the wolf throws its head back and laughs, shoulders shaking.
  //   Camera: (a) low wide from the square, lens 20; (b) low looking up at its jaw, lens 28.
  (S, cam) => { const E = world(S, cam, SIDE); const W = wolf(S); const Y = you(S, 'wince', HORN, 180); const rg = rings54(S, 1, 0xffffff), b = burst44(S, 10, 0xffffff);
    return (t, d) => { const [k, q] = seg(t, d, [0.42]); E.update(t); const bl = E.horn.bell(); rg(Math.min(0.9, t * 0.55), [bl.x, bl.y, bl.z], [0, 0.4 - t * 0.5, -1], k === 0 ? 1 : 0, { len: 5, r0: 0.5, grow: 0.5, rate: 1 }); b(t, [bl.x, bl.y, bl.z], 0.05, { speed: 2, size: 0.3, life: 0.6 });
      Y.pose(ps(idle(t), hit([[0, { rFwd: 104, lFwd: 104, lean: 14 }], [0.5, { rFwd: 30, lFwd: 30, lean: 22, nod: 24 }]], t))); face(Y, t, [[0, 'wince'], [0.45, 'flat']]);
      const hh = Math.sin(t * 15); wset(W, t, WP.laugh, { jaw: hh * 0.25, bob: Math.abs(hh) * 0.1, nod: hh * 5, lean: Math.abs(hh) * 2 }); wkey(E, W, 3);
      if (k === 0) C(cam, q, [2.5, 2.6, 3.4], [3.4, 2.8, 3.2], [18, 6.2, 2.8], [18, 6.4, 2.8], 20); else { const h = W.headPos(); C(cam, q, [15, 7, 16], [14, 8, 13], [h.x, h.y - 2.5, h.z], [h.x, h.y - 2, h.z], 28); } }; },
  // 18 — So you get mad, and you just yell.
  //   Blocking: YOU step away from the horn, stamp, clench both fists, suck in a breath and YELL at the wolf — red sparks burst off you and the first red rings leave your mouth. Camera: front close-up, push, lens 34, shake on the yell.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'grumpy', Y1, 185); const au = aura44(S, 50, RED), b = burst44(S, 30, RED), rg = rings54(S, 5, RED); E.key(14, 6, -2, 1.0);
    return (t, d) => { E.update(t); const yl = d * 0.62; Y.pose(ps(idle(t), hit([[0, { rUp: 8, lUp: 8 }], [0.35, { rUp: -4, lUp: -4, rFwd: -20, lFwd: -20, lean: 6, nod: 10, bob: -0.1 }], [yl - 0.2, { lean: -12, nod: -16, rUp: 20, lUp: 20, rFwd: -30, lFwd: -30, bob: 0.2 }], [yl + 0.1, YELL]], t), t > yl ? ps(talk(t, 1.4), trem(t, 1.5)) : trem(t, sm(t, 0.2, yl))));
      face(Y, t, [[0, 'grumpy'], [0.4, 'furious'], [yl, 'yell']]); const h = hd(Y); au(t, [Y1[0], 1.6, Y1[2]], sm(t, 0.3, yl), 2.2, 5, 0.4); b(t, [h[0], h[1], h[2] - 1], yl, { speed: 6, size: 0.45 });
      rg(t - yl, [h[0] - 1.2, h[1] - 0.3, h[2] - 1.2], [-0.5, 0.25, -1], t > yl ? 1 : 0, { len: 12, r0: 0.5, grow: 4, rate: 1.6 }); faceCam(cam, sm(t, 0, d), h, 185, { dist: 7.2, lens: 34, side: 0.9, push: 1.2 }); if (t > yl) shake(cam, t, yl, 1.2, 0.6); }; },
  // 19 — Your voice hits it like thunder.
  //   Blocking: side wide: YOU (right foreground) lean into the yell, red sound rings fly up from your mouth and slam into the wolf's chest — white flash, a wall of snow, and the wolf rears and skids backward, ears flat.
  //   Camera: low from the east side, lens 22, hard shake + a 3-frame white flash on the hit.
  (S, cam) => { const E = world(S, cam, SIDE); const W = wolf(S); const Y = you(S, 'yell', Y1, 190); const rg = rings54(S, 9, RED), sn = dust44(S, 30, 0xffffff), b = burst44(S, 70, 0xffffff), F = whiteFlash(S); const hitT = 0.35;
    return (t, d) => { E.update(t); const k = sm(t, hitT, hitT + 0.5); W.g.position.z = lerp(-30, -46, k); wset(W, t, wtrack([[0, WP.roar], [hitT, WP.roar], [hitT + 0.25, BLOWN]], t)); wkey(E, W);
      Y.pose(ps(idle(t), YELL, talk(t, 1.4), trem(t, 1.5))); const h = hd(Y); const wh = W.headPos(); rg(t, [h[0], h[1], h[2] - 1], [wh.x - h[0], wh.y - 7 - h[1], wh.z - h[2]], 1, { len: 44, r0: 0.8, grow: 9, rate: 1.5 });
      sn(t, [4, 0.5, -22], hitT, 16, 1.2); b(t, [4, 10, -22], hitT, { speed: 22, size: 1.2, life: 1.0 }); F(cam, t > hitT && t < hitT + 0.05 ? 0.85 : 0); C(cam, t / d, [9.8, 3.0, 16], [9.4, 3.2, 14.6], [2.4, 9.5, -16], [2.4, 10.5, -18], 22); shake(cam, t, hitT, 2.2, 0.8); }; },
  // 20 — The wolf goes flying, right over the mountain.
  //   Blocking: from behind YOU: the wolf tumbles away into the sky, paws everywhere, shrinking over the snowy peak until it is a twinkle; you stop yelling and stare at your own hands.
  //   Camera: pans up and right with the wolf, lens 26.
  (S, cam) => { const E = world(S, cam, SIDE); const W = wolf(S, [4, 12, -46]); const Y = you(S, 'yell', Y1, 190); const rg = rings54(S, 9, RED); const tw = glow44(0xffffff, 1, 1); S.add(tw);
    return (t, d) => { E.update(t); const u = sm(t, 0, d * 0.72); const p = [lerp(4, 252, u), lerp(12, 300, Math.sin(u * 1.5708)), lerp(-46, -500, u)]; W.g.position.set(...p); W.g.rotation.set(t * 7, 0.6, t * 3); W.pose({ mood: -1, ear: 1, jaw: 0.8, tail: 30, legs: [[40, 20], [-30, 20], [30, 10], [-40, 20]] }); W.update(t); W.g.visible = u < 0.995;
      const tk = t - d * 0.72; tw.visible = tk > 0; tw.position.set(...p); tw.scale.setScalar(Math.max(0.01, 1 - Math.abs(tk - 0.2) / 0.2) * 80);
      Y.pose(ps(idle(t), t < d * 0.45 ? ps(YELL, talk(t, 1.4)) : hit([[d * 0.45, { lean: 18 }], [d * 0.62, { lean: 0, nod: -22, rUp: 30, lUp: 30 }]], t))); face(Y, t, [[0, 'yell'], [d * 0.45, 'whoa']]);
      const h = hd(Y); rg(t, [h[0], h[1], h[2] - 1], [p[0] - h[0], p[1] - h[1], p[2] - h[2]], t < d * 0.45 ? 1 : 0, { len: 60, r0: 0.8, grow: 12, rate: 1.5 });
      const lk = lv([6, 12, -40], [236, 262, -480], sm(t, 0.05, d * 0.7)); C(cam, 0, [8.6, 3, 17], [8.6, 3, 17], lk, lk, 26); }; },
  // 21 — You are Warcry. Thunder voice, unlocked!   (unlock card: the face stays under y 0.50)
  //   Blocking: hero low angle: YOU, fists on hips, throw your head back and yell at the sky — red rings roll upward, red motes swirl; Helga, Sten and Chief Bjorn stare and cheer behind you.
  //   Camera: low front, lens 22, slow push.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'smug', UA, 0); const au = aura44(S, 70, RED), rg = rings54(S, 6, RED); const H1 = vil(S, 0, 'whoa', [-3.6, 0, -1.5], 15), H2 = vil(S, 1, 'whoa', [12.4, 0, -1.5], -15); E.key(6, 4, 15, 1.0);
    return (t, d) => { E.update(t); const y2 = d * 0.4; Y.pose(ps(idle(t), hit([[0, POSES.hips], [y2 - 0.2, POSES.hips], [y2, { nod: -26, lean: -8, rUp: 62, lUp: 62 }]], t), t > y2 ? talk(t, 1.2) : {})); face(Y, t, [[0, 'smug'], [y2, 'yell'], [d * 0.84, 'gleeful']]);
      const h = hd(Y); au(t, [UA[0], 1.2, UA[2]], 1, 2.4, 6, 0.4); rg(t - y2, [h[0], h[1] + 0.6, h[2]], [0.2, 1, -0.5], t > y2 && t < d * 0.84 ? 1 : 0, { len: 26, r0: 0.8, grow: 9, rate: 1.3 });
      H1.pose(ps(idle(t, 1, 1), t > y2 + 0.4 ? cheer(t, 1) : { nod: -10 })); H2.pose(ps(idle(t, 1, 2), t > y2 + 0.6 ? cheer(t, 2) : { nod: -10 })); face(H1, t, [[0, 'whoa'], [y2 + 0.4, 'gleeful']]); face(H2, t, [[0, 'whoa'], [y2 + 0.6, 'happy']]);
      unlockCam(cam, t / d, UA); if (t > y2) shake(cam, t, y2, 0.8, 0.5); }; },

  // ===== B · GRAB RUNA → TIMEKEEPER =====
  // 22 — If you picked B, you run onto the ice.
  //   Blocking: YOU sprint out between the dragon posts onto the frozen fjord toward Runa, who is still fishing with her back to everything; the wolf starts to bound after you. Camera: low on the ice, panning from the wolf to Runa, lens 24.
  (S, cam) => { const E = world(S, cam, SIDE); const W = wolf(S); const F = fisher(S); const Y = you(S, 'determined', [4.4, 0, 14], 8);
    return (t, d) => { E.update(t); W.g.position.z = lerp(-30, -14, sm(t, 0.2, d)); wset(W, t, WP.snarl, W.walk(t, 1.8, 36)); F.U(t, 0); const z = lerp(14, 30.5, t / d); place(Y, lerp(4.4, 8.4, t / d), 0, z, 12); Y.pose(run(t, 1.6, 46)); face(Y, t, [[0, 'determined'], [d * 0.5, 'yell']]);
      C(cam, t / d, [19, 2.4, 46], [18, 2.6, 47], [6, 5.4, z - 2], [6.6, 4.6, z + 1], 24); rumble(cam, t, 0.5); }; },
  // 23 — You grab Runa. The wolf jumps.
  //   Blocking: (a) YOU scoop Runa off her stool — her rod clatters onto the ice, her face goes from happy to "whoa"; (b) from behind you, low: the wolf launches off the shore, jaws open, paws spread, filling the sky.
  //   Camera: (a) front medium from the ice, lens 28; (b) low wide looking up, lens 20, shake.
  (S, cam) => { const E = world(S, cam, SIDE); const W = wolf(S, [5, 0, 2]); const R = runa(S, 'happy', [RUNA[0], 0.03, RUNA[2]], 0); const Rd = rod54(S); const Y = you(S, 'determined', [8.7, 0, 34.3], -85); allow(S, ['you', 'runa']); E.key(8, 4, 42, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.45]); E.update(t); const g = sm(t, 0.15, 0.45);
      if (k === 0) { Y.pose(ps(idle(t), hit([[0, { rFwd: 60, lFwd: 60, lean: 16 }], [0.3, { rFwd: 88, lFwd: 88, rUp: -22, lUp: -22, lean: 10 }]], t))); R.root.position.set(lerp(6, 7.0, g), lerp(0.03, 1.2, g), 34.2); R.pose(ps(idle(t), g < 0.5 ? SIT : { rLeg: 30, lLeg: 30 }, { rUp: 70 * g, lUp: 70 * g, rFwd: 50 * (1 - g), lFwd: 50 * (1 - g) })); }
      else { place(Y, 8.7, 0, 34.3, 180); carry(Y, R); Y.pose(ps(idle(t), CARRY, { nod: -30, lean: -8 }, trem(t, 1))); R.pose(ps(idle(t), { rLeg: 30, lLeg: 30, rUp: 60, lUp: 60, nod: -30 })); }
      face(Y, t, [[0, 'determined'], [d * 0.45, 'terror']]); face(R, t, [[0, 'happy'], [0.3, 'whoa'], [d * 0.45, 'terror']]);
      const f = sm(t, 0.2, 0.7); if (k === 0) { const p = pinky(R, 'R'); Rd.g.position.set(lerp(p.x - 0.5, 5.2, f), lerp(p.y, 0.15, f), lerp(p.z, 35.6, f)); Rd.g.rotation.set(-f * 0.8, 0, f * 0.9); Rd.line(4.3 * (1 - f) + 0.4); } else { Rd.g.position.set(5.2, 0.15, 35.6); Rd.g.rotation.set(-0.8, 0, 0.9); }
      const j = k ? sm(q, 0, 1) : 0; W.g.position.set(5, Math.sin(j * 1.4) * 7.5, lerp(2, 13, j)); W.g.rotation.x = k ? lerp(-0.5, 0.1, j) : 0; wset(W, t, k ? WP.leap : wadd(WP.snarl, { crouch: 0.5 })); wkey(E, W, 3);
      if (k === 0) C(cam, q, [8.4, 3.0, 45], [8.1, 3.1, 43.6], [7.4, 3.3, 34.4], [7.4, 3.5, 34.4], 28); else { C(cam, q, [11.5, 1.5, 43], [11.2, 1.4, 44], [6.5, 9, 18], [6.5, 12, 18], 20); shake(cam, t, d * 0.45, 1.6, 0.6); } }; },
  // 24 — You shut your eyes, and nothing happens.
  //   Blocking: front close two-shot: YOU hunch over Runa with your eyes screwed shut, shaking — behind you the wolf's chest and paws hang in the air, and the falling snow slows to a stop. A cool blue wash rolls in. You open one eye.
  //   Camera: front medium close, lens 34, slow push.
  (S, cam) => { const E = world(S, cam, SIDE); const W = wolf(S, WF); const R = runa(S, 'scared', [0, 0, 0], 0); const Y = you(S, 'wince', [8.2, 0, 34.4], 0); const Tn = tint54(S, 0x4a90ff); allow(S, ['you', 'runa']); E.key(8, 4, 42, 1.0);
    return (t, d) => { const ts = d * 0.35; E.update(Math.min(t, ts) + 20, Math.min(t, ts) + 20); const a = sm(t, 0, ts); W.g.position.set(WF[0], lerp(6.5, WF[1], a), lerp(11, WF[2], a)); W.g.rotation.x = lerp(0.2, WTILT, a); W.pose(WP.leap); W.update(0);
      carry(Y, R); const sh = t < ts + 0.4 ? 1.4 : 0; Y.pose(ps(idle(t), CARRY, { lean: 8, nod: 8 }, trem(t, sh), hit([[d * 0.68, {}], [d * 0.8, { nod: 6, lean: 8 }]], t))); R.pose(ps(idle(t, 1, 3), { rLeg: 30, lLeg: 30, rUp: 30, lUp: 30, nod: 20 }, trem(t, sh)));
      face(Y, t, [[0, 'wince'], [d * 0.72, 'suspicious']]); face(R, t, [[0, 'scared'], [d * 0.8, 'confused']]); C(cam, t / d, [6.8, 4.0, 42.6], [7.0, 4.1, 41.6], [7.6, 4.0, 34.6], [7.6, 4.1, 34.6], 34); Tn(cam, sm(t, ts, ts + 0.3) * 0.11); }; },
  // 25 — You look up. The wolf hangs in the air.
  //   Blocking: (a) low: YOU look straight up — the wolf's open jaws hang right over your head, perfectly still; (b) bullet-time orbit: the wolf frozen mid-leap over the two of you, every snowflake stopped in the air.
  //   Camera: (a) low looking up past your face, lens 24; (b) low wide orbit, lens 20.
  (S, cam) => { const E = world(S, cam, SIDE); const W = wolf(S, WF); const R = runa(S, 'confused', [0, 0, 0], 0); const Y = you(S, 'suspicious', [8.2, 0, 34.4], 0); const Tn = tint54(S, 0x4a90ff); allow(S, ['you', 'runa']); E.key(9, 3, 41, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.4]); E.update(t, 20.6); frozenWolf(W); wkey(E, W, 3, 1); carry(Y, R); Y.pose(ps(idle(t), CARRY, hit([[0, { nod: 6 }], [0.4, { nod: -36, lean: -10, turn: -20 }]], t))); R.pose(ps(idle(t, 1, 3), { rLeg: 30, lLeg: 30, rUp: 30, lUp: 30 }, hit([[0.2, { nod: 10 }], [0.6, { nod: -36 }]], t)));
      face(Y, t, [[0, 'suspicious'], [0.45, 'whoa']]); face(R, t, [[0, 'confused'], [0.65, 'whoa']]); Tn(cam, 0.11);
      if (k === 0) C(cam, q, [10.4, 2.0, 40.2], [10.1, 1.9, 39.6], [7.4, 8.5, 33.4], [7.2, 10.5, 33], 22); else C(cam, q, [28, 2.0, 43], [19, 1.6, 51], [7, 9.5, 28], [7, 10, 28], 20); }; },
  // 26 — Even the snow has stopped. You froze time.
  //   Blocking: (a) two-shot: Runa (set down) reaches up and pokes a snowflake that hangs in front of her nose — it wobbles and stays; YOU turn on the spot, staring; (b) close: your hands glow blue, blue motes hang around them; you look from your hands to us and grin.
  //   Camera: (a) front two-shot, lens 24; (b) front close-up, lens 34.
  (S, cam) => { const E = world(S, cam, SIDE); const W = wolf(S, WF); const R = runa(S, 'whoa', [5.2, 0, 36.6], 20); const Y = you(S, 'whoa', [9.5, 0, 35.6], -10); const Tn = tint54(S, 0x4a90ff); const au = aura44(S, 40, BLUE); E.key(8, 4, 44, 1.0);
    const fl = [[5.75, 3.55, 37.75], [6.6, 4.4, 37.2], [7.6, 3.0, 38.2], [8.3, 4.9, 37.4], [10.6, 3.8, 37.6], [4.2, 4.6, 37.9], [11.6, 5.2, 36.8]].map(p => { const s = glow44(0xffffff, 0.42, 0.95); s.position.set(...p); S.add(s); s.userData.p = p; return s; }); const hg = [glow44(BLUE, 1.0, 0.85), glow44(BLUE, 1.0, 0.85)]; hg.forEach(s => S.add(s));
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t, 20.6); frozenWolf(W); const pk = 0.55; R.pose(ps(idle(t, 1, 3), hit([[0.1, { rFwd: 30 }], [pk, { rFwd: 122, rUp: 6, nod: -12 }]], t))); face(R, t, [[0, 'whoa'], [pk + 0.2, 'gleeful']]);
      fl[0].position.y = fl[0].userData.p[1] + (t > pk ? Math.sin((t - pk) * 22) * Math.exp(-(t - pk) * 4) * 0.3 : 0);
      const gl = k ? sm(q, 0, 0.5) : 0; Y.pose(ps(idle(t), k === 0 ? { turn: Math.sin(t * 2.4) * 44, nod: -12, rUp: 26, lUp: 26 } : hit([[d * 0.5, { rFwd: 30, lFwd: 30 }], [d * 0.5 + 0.3, { rFwd: 66, lFwd: 66, rUp: 12, lUp: 12, nod: 20 }], [d * 0.82, { rFwd: 66, lFwd: 66, rUp: 12, lUp: 12, nod: 20 }], [d * 0.93, { rFwd: 66, lFwd: 66, rUp: 12, lUp: 12, nod: 0 }]], t))); face(Y, t, [[0, 'whoa'], [d * 0.84, 'smug']]);
      hg.forEach((s, i) => { const p = pinky(Y, i ? 'L' : 'R'); s.position.set(p.x, p.y, p.z + 0.2); s.scale.setScalar(Math.max(0.01, gl * (0.9 + Math.sin(t * 9 + i) * 0.12))); }); au(1.3, [9.5, 2.4, 36.4], gl, 1.6, 3, 0.35); Tn(cam, 0.11);
      if (k === 0) C(cam, q, [7.6, 3.2, 47.8], [7.4, 3.3, 46.6], [7.3, 3.3, 36], [7.3, 3.4, 36], 24); else faceCam(cam, q, hd(Y, -0.7), -10, { dist: 6.8, lens: 34, side: 0.5, push: 0.8 }); }; },
  // 27 — So you step aside, and snap your fingers. Splash!
  //   Blocking: (a) YOU and Runa tiptoe out from under the frozen wolf, arms out for balance; (b) close: you look back at it, raise a hand and snap — blue sparks; the blue wash vanishes; (c) time restarts: the wolf finishes its leap onto empty ice, crashes through, a tower of water — then its soaked head pops up in the hole, ears flat.
  //   Camera: (a) low wide, lens 22; (b) front close-up, lens 34; (c) low wide from the east, lens 22, big shake.
  (S, cam) => { const E = world(S, cam, SIDE); const W = wolf(S, WF); const R = runa(S, 'mischief', [5.2, 0, 36.6], 50); const Y = you(S, 'nervous', [9.5, 0, 35.6], 50); const Tn = tint54(S, 0x4a90ff); const b = burst44(S, 30, BLUE), s1 = burst44(S, 90, 0xffffff), s2 = burst44(S, 70, 0x9adcff), ds = dust44(S, 30, 0xffffff); E.key(16, 4, 48, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.4, 0.66]); const sT = d * 0.4 + d * 0.26 * 0.55, cT = d * 0.66 + 0.22; const run_ = Math.max(0, t - d * 0.66); E.update(t, 20.6 + run_); const w = sm(t, 0, d * 0.38);
      place(Y, lerp(9.5, 16.5, w), 0, lerp(35.6, 41.5, w), k === 0 ? 50 : -60); place(R, lerp(5.2, 12.4, w), 0, lerp(36.6, 43.2, w), k === 0 ? 50 : -50);
      Y.pose(k === 0 ? ps(walk(t, 0.8, 18), { rUp: 56, lUp: 56, nod: 6, bob: Math.abs(Math.sin(t * 6)) * 0.25 }) : ps(idle(t), hit([[d * 0.4, { rFwd: 30 }], [sT - 0.12, { rFwd: 96, rUp: 26, turn: -10 }], [sT + 0.05, { rFwd: 86, rUp: 34, turn: -10 }], [cT + 0.2, { rFwd: 20, rUp: 10, lean: -8 }]], t)));
      R.pose(k === 0 ? ps(walk(t + 0.4, 1.0, 18), { rUp: 60, lUp: 60, bob: Math.abs(Math.sin(t * 6 + 1)) * 0.25 }) : ps(idle(t, 1, 3), t > cT ? cheer(t, 1) : { rFwd: 120, lFwd: 120, nod: 6 })); face(Y, t, [[0, 'nervous'], [d * 0.4, 'smug'], [sT, 'wink'], [cT, 'whoa']]); face(R, t, [[0, 'mischief'], [d * 0.42, 'wince'], [cT + 0.2, 'gleeful']]);
      const hp = pinky(Y, 'R'); b(t, [hp.x, hp.y, hp.z], sT, { speed: 5, size: 0.4, life: 0.5 }); Tn(cam, t < sT ? 0.11 : Math.max(0, 0.11 - (t - sT) * 1.5));
      if (k < 2) frozenWolf(W); else { const f = clamp01(run_ / 0.22), up = sm(run_, 0.5, 0.85); W.g.position.set(6, lerp(lerp(WF[1], -15, f), -15.5, up), lerp(lerp(WF[2], 27, f), 25, up)); W.g.rotation.x = lerp(lerp(WTILT, 0.95, f), 0, up); W.g.position.x = 6 + (up > 0.9 ? Math.sin(t * 40) * 0.12 : 0); W.g.visible = run_ < 0.3 || up > 0.02; if (up > 0.02) E.key(8, 6, 40, 2.4, 1, 0xdfe6ff, 60);
        wset(W, t, up > 0 ? wadd(WP.scared, { neck: 26, nod: -24, cry: -0.6 }) : WP.leap); E.hole(sm(run_, 0.16, 0.3), ...HOLE); E.stool.visible = run_ < 0.16; }
      s1(t, [6, 0.5, 36], cT, { speed: 26, size: 1.3, life: 1.3, up: 1.5, grav: 26 }); s2(t, [6, 0.5, 36], cT + 0.05, { speed: 18, size: 1.0, life: 1.1, up: 1.2, grav: 24 }); ds(t, [6, 0.4, 36], cT, 15, 1.1);
      if (k === 0) C(cam, q, [27, 2.2, 53], [28, 2.4, 54], [10, 8, 32], [10, 8, 32], 22); else if (k === 1) faceCam(cam, q, hd(Y), -60, { dist: 6.6, lens: 34, side: -0.7, push: 0.8 }); else { C(cam, q, [28, 3, 55], [29, 3.4, 56], [9, 5, 37], [9, 5, 37], 22); shake(cam, t, cT, 2.6, 0.9); } }; },
  // 28 — You are Timekeeper. Time stop, unlocked!
  //   Blocking: hero low angle on the ice: YOU raise a hand and snap again — every snowflake stops, blue motes hang around you; Runa cheers beside you; behind, the soaked wolf shivers in its hole.
  //   Camera: low front, lens 22, slow push.
  (S, cam) => { const U = [17, 0, 45]; const E = world(S, cam, FRONT); const W = wolf(S, [6, -15.5, 25]); const R = runa(S, 'gleeful', [11.2, 0, 45.8], 10); const Y = you(S, 'smug', U, 0); const au = aura44(S, 70, BLUE), b = burst44(S, 30, BLUE); E.hole(1, ...HOLE); E.stool.visible = false; E.key(19, 4, 54, 1.0);
    return (t, d) => { const sT = d * 0.36; E.update(t, Math.min(t, sT) + 20); W.g.position.x = 6 + Math.sin(t * 40) * 0.12; wset(W, t, WP.scared, { neck: 26, nod: -24, cry: -0.6 }); wkey(E, W, 2.2);
      Y.pose(ps(idle(t), hit([[0, POSES.hips], [sT - 0.25, POSES.hips], [sT - 0.05, { rFwd: 40, rUp: 96 }], [sT + 0.08, { rFwd: 30, rUp: 104 }]], t))); face(Y, t, [[0, 'smug'], [sT, 'wink'], [d * 0.8, 'gleeful']]); R.pose(ps(idle(t, 1, 3), cheer(t, 1)));
      const hp = pinky(Y, 'R'); b(t, [hp.x, hp.y, hp.z], sT, { speed: 5, size: 0.4, life: 0.5 }); au(Math.min(t, sT + 0.3) + 2, [U[0], 1.2, U[2]], sm(t, sT, sT + 0.2), 2.6, 6, 0.4); unlockCam(cam, t / d, U); }; },

  // ===== C · TRICK THE WOLF → MIRAGE =====
  // 29 — If you picked C, you point behind the wolf.
  //   Blocking: over your shoulder: YOU wave both arms at the wolf ("hey!"), then stab a finger past its shoulder at the mountains; the wolf lowers its head and tilts it, puzzled. Camera: low behind you, lens 22, tilt up.
  (S, cam) => { const E = world(S, cam, SIDE); const W = wolf(S); const Y = you(S, 'determined', [4, 0, 3], 180);
    return (t, d) => { E.update(t); wset(W, t, wtrack([[0, WP.loom], [0.9, WP.loom], [1.4, WP.curious]], t)); wkey(E, W); Y.pose(ps(idle(t), hit([[0, { rUp: 150, lUp: 150 }], [0.7, { rUp: 150, lUp: 150 }], [1.0, { rUp: 132, rFwd: 30, lUp: 12, turn: -16 }]], t), t < 0.7 ? { rUp: Math.sin(t * 16) * 16, lUp: -Math.sin(t * 16) * 16 } : {}));
      C(cam, t / d, [8.5, 3.4, 12], [7.8, 3.2, 10.6], [4, 9, -12], [4, 11, -14], 22); }; },
  // 30 — "Look! A bigger wolf!" It turns around.
  //   Blocking: (a) front close-up: YOU shout it, pointing, eyes wide — then a sly look; (b) wide: the wolf swings its whole body round to look up the pass, tail sweeping over the square.
  //   Camera: (a) lens 34; (b) low wide from the shore, lens 22.
  (S, cam) => { const E = world(S, cam, SIDE); const W = wolf(S); const Y = you(S, 'yell', [4, 0, 3], 180); E.key(4, 6, -6, 1.0, 0);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const tr = k ? sm(q, 0, 0.9) : 0; W.g.rotation.y = tr * 172 * D; wset(W, t, k ? wadd(WP.stand, { hturn: Math.sin(tr * Math.PI) * 40, wag: Math.sin(tr * Math.PI) * 30 }, tr < 0.98 ? W.walk(t, 1.6, 26) : {}) : WP.curious); wkey(E, W);
      Y.pose(ps(idle(t), { rUp: 132, rFwd: 30, lUp: 12 }, k === 0 ? talk(t, 1.3) : { turn: 0 })); face(Y, t, [[0, 'yell'], [d * 0.42, 'sly']]);
      if (k === 0) faceCam(cam, q, hd(Y), 180, { dist: 6.8, lens: 34, side: -0.7, push: 0.9 }); else C(cam, q, [15, 4, 18], [14, 4.4, 16], [4, 10.5, -26], [4, 11, -26], 22); }; },
  // 31 — Nothing's there. Now it's really angry.
  //   Blocking: (a) over the wolf's head: the pass is empty — snow, wind, nothing; its ears swivel left, right; (b) it whips back round and shoves its snarling face down at us, brows slammed, steam from its nose.
  //   Camera: (a) high behind its ears, lens 26; (b) low, pushing into the face, lens 30, shake.
  (S, cam) => { const E = world(S, cam, { ...SIDE, storm: 0.25 }); const W = wolf(S, W0, 180); const st = dust44(S, 20, 0xffffff);
    return (t, d) => { const [k, q] = seg(t, d, [0.42]); E.update(t); const wb = k ? sm(q, 0, 0.3) : 0; W.g.rotation.y = (180 - 180 * wb) * D; wset(W, t, k ? wadd(WP.snarl, { mood: 0.3 }) : wadd(WP.stand, { hturn: Math.sin(t * 5) * 30, ear: -0.2, mood: -0.4 })); const h = W.headPos();
      if (k === 0) C(cam, q, [h.x + 8, h.y + 7, h.z + 18], [h.x + 7, h.y + 7.5, h.z + 16], [h.x - 2, h.y - 6, h.z - 60], [h.x - 2, h.y - 6, h.z - 60], 26);
      else { wkey(E, W, 3); const m = W.mouthPos(); st(t, [m.x, m.y - 1, m.z + 1], d * 0.42 + d * 0.58 * 0.4, 2.2, 0.5); C(cam, q, [7, 6, 6], [6, 7.5, 0], [h.x, h.y - 0.5, h.z], [h.x, h.y - 0.5, h.z], 30); shake(cam, t, d * 0.42 + d * 0.58 * 0.3, 1.8, 0.7); } }; },
  // 32 — You wish there was one, and your hands start to glow.
  //   Blocking: (a) seen from under the wolf: its shadow lies over YOU as you back away, eyes shut, hands clasped, muttering; (b) close: gold light swells in your palms, gold motes rise; one eye opens.
  //   Camera: (a) low front, lens 28; (b) front close-up with the hands, lens 32.
  (S, cam) => { const E = world(S, cam, { sun: [0, 62, -220] }); const W = wolf(S); const Y = you(S, 'terror', [4, 0, 4], 180); const au = aura44(S, 60, GOLD); const hg = [glow44(GOLD, 0.6, 0.6), glow44(GOLD, 0.6, 0.6)]; hg.forEach(s => S.add(s)); E.key(3, 4, -3, 1.3, 0);
    return (t, d) => { const [k, q] = seg(t, d, [0.45]); E.update(t); wset(W, t, WP.snarl); const z = lerp(4, 6.6, sm(t, 0, d * 0.45)); place(Y, 4, 0, z, 180); const gl = k ? sm(q, 0.1, 0.7) : 0;
      Y.pose(ps(k === 0 ? { rLeg: Math.sin(t * 7) * 14, lLeg: -Math.sin(t * 7) * 14 } : {}, idle(t), k === 0 ? { rFwd: 80, lFwd: 80, rUp: -24, lUp: -24, nod: 16, lean: -4 } : hit([[d * 0.45, { rFwd: 80, lFwd: 80, rUp: -24, lUp: -24, nod: 16 }], [d * 0.45 + 0.5, { rFwd: 64, lFwd: 64, rUp: 14, lUp: 14, nod: 18 }]], t), trem(t, 1 - gl)));
      face(Y, t, [[0, 'terror'], [0.5, 'wince'], [d * 0.45 + d * 0.55 * 0.6, 'ooh']]); hg.forEach((s, i) => { const p = pinky(Y, i ? 'L' : 'R'); s.position.set(p.x, p.y, p.z - 0.2); s.scale.setScalar(Math.max(0.01, gl * (0.95 + Math.sin(t * 9 + i) * 0.12))); }); au(t, [4, 1.8, z - 0.8], gl, 1.8, 4, 0.36); E.key(4, 2.6, z - 2.6, gl * 0.7, 2, GOLD, 14);
      if (k === 0) { C(cam, q, [2.4, 2.4, -4.4], [2.8, 2.6, -3.2], [4, 4.3, 5.4], [4, 4.4, 5.8], 28); rumble(cam, t, 0.3); } else faceCam(cam, q, hd(Y, -0.8), 180, { dist: 6.6, lens: 32, side: 0.5, push: 0.9 }); }; },
  // 33 — A golden wolf appears, twice its size.
  //   Blocking: scale shot from the ice: YOU (tiny, arms raised, hands blazing gold); the frost wolf snarling down at you; and behind it, rising out of the pass, a wolf of golden light twice as tall, looking down at the back of its head.
  //   Camera: low wide pulling back, lens 18.
  (S, cam) => { const E = world(S, cam, SIDE); const W = wolf(S); const G2 = wolf(S, [4, 0, -60], 0, { s: 10.5, ghost: GHOST }); const Y = you(S, 'ooh', [4, 0, 7], 180); const hg = [glow44(GOLD, 1.3, 0.9), glow44(GOLD, 1.3, 0.9)]; hg.forEach(s => S.add(s)); const au = aura44(S, 90, GOLD); S.userData.creep = -1;
    return (t, d) => { E.update(t); const k = sm(t, 0.1, 1.1); wset(W, t, WP.snarl); wkey(E, W); G2.mat.opacity = 0.5 * k; G2.g.position.y = lerp(-14, 0, k); G2.pose(wadd(WP.loom, { mood: 0.4, neck: -8, nod: 8 }, widle(t))); G2.update(t); E.key(4, 30, -40, 5 * k, 2, GOLD, 170);
      Y.pose(ps(idle(t), { rUp: 142, lUp: 142, nod: -24, lean: -8 })); hg.forEach((s, i) => { const p = pinky(Y, i ? 'L' : 'R'); s.position.set(p.x, p.y, p.z); }); au(t, [4, 30, -52], k, 16, 40, 1.6);
      C(cam, t / d, [8, 2.0, 25], [8.6, 2.3, 32], [4, 20, -30], [4, 23, -34], 18); }; },
  // 34 — It's only light. But the frost wolf runs away crying.
  //   Blocking: (a) the frost wolf feels the glow, looks over its shoulder — brows fly up, ears go flat, jaw drops; (b) the golden wolf opens its jaws in a silent roar, flickering like a candle (you can see the mountains through it); (c) the frost wolf bolts across the snow, tail tucked, tears streaming, while YOU wave goodbye.
  //   Camera: (a) on its face as it turns, lens 30; (b) worm's-eye on the golden wolf, lens 22; (c) wide tracking from the square, lens 22.
  (S, cam) => { const E = world(S, cam, SIDE); const W = wolf(S); const G2 = wolf(S, [4, 0, -60], 0, { s: 10.5, ghost: GHOST }); const Y = you(S, 'smug', [2, 0, 9], 180); const tr = aura44(S, 40, BLUE);
    return (t, d) => { const [k, q] = seg(t, d, [0.3, 0.58]); E.update(t); G2.mat.opacity = 0.5 * (k === 1 ? 0.72 + Math.sin(t * 38) * 0.2 + Math.sin(t * 13) * 0.08 : 1) * (k === 2 ? 1 - q * 0.6 : 1); G2.pose(wadd(k === 1 ? wadd(WP.roar, { neck: -20, nod: 22 }) : WP.loom, widle(t))); G2.update(t); E.key(4, 30, -40, 5, 2, GOLD, 170);
      if (k < 2) { const tn = k === 0 ? sm(q, 0, 0.6) : 1; W.g.rotation.y = tn * 150 * D; wset(W, t, wtrack([[0, WP.snarl], [0.35, wadd(WP.stand, { hturn: 40 })], [0.75, wadd(WP.scared, { jaw: 0.9, neck: 16, nod: -20, crouch: 0.3, cry: -0.6 })]], t)); }
      else { const x = 4 - q * q * 110 - q * 24, z = -30 + q * 10; W.g.position.set(x, Math.abs(Math.sin(t * 9)) * 1.2, z); W.g.rotation.y = -94 * D; wset(W, t, wadd(WP.scared, { cry: 0.4, crouch: -0.3 }), W.walk(t, 4.2, 48)); const h = W.headPos(); tr(t, [h.x + 3, h.y - 2, h.z], 1, 3, 6, 0.7); }
      Y.pose(ps(idle(t), k === 2 ? { rUp: 150 + Math.sin(t * 9) * 16, turn: 30 } : { rUp: 30, lUp: 30 })); face(Y, t, [[0, 'smug'], [d * 0.58, 'gleeful']]);
      if (k === 0) { const h = W.headPos(); E.key(h.x, h.y, h.z - 14, 3, 1, GOLD, 80); C(cam, q, [11, 15, -62], [10, 16, -60], [h.x, h.y - 0.5, h.z], [h.x, h.y - 0.5, h.z], 30); }
      else if (k === 1) { const h = G2.headPos(); C(cam, q, [9, 3, -12], [9, 4, -16], [h.x, h.y - 3, h.z], [h.x, h.y - 2, h.z], 22); }
      else { const lk = [W.g.position.x * 0.8, 7, W.g.position.z]; C(cam, 0, [20, 10, 22], [20, 10, 22], lk, lk, 22); } }; },
  // 35 — You are Mirage. Illusion powers, unlocked!
  //   Blocking: hero low angle: YOU, hands on hips, gold motes drifting off your fingers — and behind you the golden wolf sits down like a huge puppy, panting, tail wagging, flickering.
  //   Camera: low front, lens 22, slow push.
  (S, cam) => { const E = world(S, cam, FRONT); const G2 = wolf(S, [4, 0, -46], 0, { s: 8, ghost: GHOST }); const Y = you(S, 'smug', UA, 0); const au = aura44(S, 70, GOLD); const hg = glow44(GOLD, 1.1, 0.85); S.add(hg); E.key(6, 4, 15, 1.0);
    return (t, d) => { E.update(t); G2.mat.opacity = 0.55 * (0.84 + Math.sin(t * 30) * 0.1 + Math.sin(t * 11) * 0.06); G2.pose(wadd(WP.sit, { jaw: 0.4 + Math.sin(t * 9) * 0.12, wag: Math.sin(t * 9) * 40, tail: 30, htilt: Math.sin(t * 1.6) * 12, nod: 14 })); G2.update(t); E.key(4, 22, -30, 4, 2, GOLD, 120);
      const s2 = d * 0.42; Y.pose(ps(idle(t), hit([[0, POSES.hips], [s2 - 0.2, POSES.hips], [s2 + 0.1, { rFwd: 60, rUp: 40, lUp: 34, lFwd: -20, tilt: 6 }]], t))); face(Y, t, [[0, 'smug'], [s2, 'wink'], [d * 0.8, 'gleeful']]); const p = pinky(Y, 'R'); hg.position.set(p.x, p.y, p.z); hg.scale.setScalar(sm(t, s2, s2 + 0.3) * 1.1 + 0.01);
      au(t, [UA[0], 1.2, UA[2]], 1, 2.4, 6, 0.4); unlockCam(cam, t / d, UA); }; },

  // ===== D · HIDE WITH THE GOATS → GOAT LORD =====
  // 36 — If you picked D, you dive into the goat shed.
  //   Blocking: (a) YOU tear through the pen gate, goats hopping out of your way, and swerve for the shed door; (b) from inside the dark shed: you come flying through the bright doorway in a full dive and plough into the hay; two goats jump.
  //   Camera: (a) high from the pen corner, lens 22; (b) low inside looking at the door, lens 20.
  (S, cam) => { const E = world(S, cam, SIDE); const Y = you(S, 'terror', [-3, 0, 6], -90); const G = penGoats(S); const G2 = insideGoats(S); const hay = dust44(S, 24, 0xf0d890); E.key(-18, 4, -8, 0.9, 0, 0xffd0a0, 24); S.userData.creep = 0;
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t);
      if (k === 0) { const a = sm(q, 0, 0.55), b = sm(q, 0.5, 1); const x = lerp(lerp(-3, -11, a), -17.4, b), z = lerp(6, 1.2, b); place(Y, x, 0, z, lerp(-90, -118, b) - b * 40); Y.pose(flee(t, 1.4)); }
      else { const a = clamp01(q / 0.6), sl = sm(q, 0.6, 1); place(Y, -17.8, Math.sin(a * Math.PI) * 1.6 + (a >= 1 ? -1.2 : 0) - a * 1.2 * (a < 1 ? 1 : 0), lerp(lerp(1, -2.6, a), -3.6, sl), 180); Y.pose({ lean: 78, rFwd: 165, lFwd: 165, rLeg: -60, lLeg: -66, nod: -40 }); }
      face(Y, t, [[0, 'terror'], [d * 0.5, 'bigmouth'], [d * 0.84, 'wince']]); G.forEach((g, i) => g.pose({ hop: Math.max(0, Math.sin(t * 9 + i * 2)) * 0.7, nod: -10, turn: 30 })); G2.forEach((g, i) => g.pose({ hop: k && q > 0.55 ? Math.max(0, Math.sin((q - 0.55) * 9)) * 0.9 : 0, turn: i % 2 ? 30 : -30, nod: -6 }));
      hay(t, [-17.8, 0.3, -4.4], d * 0.5 + d * 0.5 * 0.6, 1.4, 0.5);
      if (k === 0) C(cam, q, [-25.4, 5.4, 10.4], [-25.0, 5.0, 10.0], [-13.5, 2.4, 4.2], [-15, 2.4, 2.6], 22); else C(cam, q, [-19.4, 1.5, -12.5], [-19.2, 1.6, -12.3], [-18, 2.4, -3], [-18, 2.0, -4], 20); }; },
  // 37 — You hide in the hay, and whisper, "Help."
  //   Blocking: inside the shed (front wall removed for the camera): YOU huddle against the back wall in the hay, shaking, four goats staring at you from either side; you cup a hand to your mouth and whisper.
  //   Camera: low front, slow push, lens 26.
  (S, cam) => { const E = world(S, cam, SIDE); E.shedFront.visible = false; const Y = you(S, 'scared', HID, 0); const G = insideGoats(S); E.key(-18, 4.5, -4, 1.1, 0, 0xffd0a0, 26); S.userData.creep = 0;
    return (t, d) => { E.update(t); const wh = d * 0.55; Y.pose(ps(HUDDLE, idle(t), trem(t, 1.3), hit([[0, { nod: 0 }], [wh - 0.2, { nod: -30, turn: -24 }], [wh, { nod: -30, turn: 22, rFwd: 70, rUp: -10 }]], t), t > wh ? talk(t, 0.7) : {})); face(Y, t, [[0, 'scared'], [wh, 'whisper']]);
      G.forEach((g, i) => g.pose({ nod: -6 + Math.sin(t * 1.3 + i) * 3, tilt: t > wh + 0.2 ? (i % 2 ? 16 : -16) : 0, turn: i < 2 ? (i ? -20 : 20) : 0 })); C(cam, t / d, [-18.2, 1.9, -0.4], [-18.1, 2.0, -1.6], [-18, 1.9, -10], [-18, 2.0, -10], 26); }; },
  // 38 — The wolf rips the roof off, and looks inside.
  //   Blocking: from the floor of the shed looking up: the rafters shake, the whole roof tears away into the sky — sunset floods in — and the wolf's enormous face comes down over the back wall, one eye rolling, teeth showing; YOU and the goats shrink into the hay.
  //   Camera: worm's-eye, lens 18, tilt up, shake.
  (S, cam) => { const E = world(S, cam, SIDE); E.shedFront.visible = false; const W = wolf(S, [-17, 0, -26]); const Y = you(S, 'scared', HID, 0); const G = insideGoats(S); const hay = dust44(S, 24, 0xf0d890); E.key(-18, 4.5, -4, 1.1, 0, 0xffd0a0, 26); S.userData.creep = 0;
    return (t, d) => { E.update(t); const rip = d * 0.28; E.roof(sm(t, rip, rip + 0.55)); if (t < rip) { E.shed.position.x = RF54.shed[0] + Math.sin(t * 50) * 0.05 * (t / rip); } else E.shed.position.x = RF54.shed[0];
      const dn = sm(t, rip + 0.25, rip + 1.0); wset(W, t, wmix({ neck: -10, nod: 10, mood: 1.2 }, { neck: -40, nod: 66, mood: 1.3, jaw: 0.3, crouch: 0.2, htilt: 12 }, dn)); const h = W.headPos(); E.key(h.x, h.y - 5, h.z + 10, 3, 1, 0xffe0c8, 60);
      Y.pose(ps(HUDDLE, idle(t), trem(t, 1.6), { nod: -34 - dn * 6 })); face(Y, t, [[0, 'scared'], [rip, 'terror']]); G.forEach((g, i) => g.pose({ nod: -34, hop: t < rip ? 0 : Math.max(0, Math.sin((t - rip) * 12 + i)) * 0.25 * (1 - dn) })); hay(t, [-18, 6.2, -9], rip, 2.4, 0.6);
      C(cam, t / d, [-18.3, 1.3, -3.2], [-18.5, 1.5, -4.0], [-17.6, 7.5, -12.5], [-17.4, 10.5, -13.5], 18); shake(cam, t, rip, 1.8, 0.8); }; },
  // 39 — But the goats heard you. Every single word.
  //   Blocking: (a) close on the nearest goat: it turns its head to YOU, then up at the wolf — and its eyes light up green; (b) from above: all four goats turn as one, eyes glowing, green motes rising; you look from goat to goat.
  //   Camera: (a) lens 40 on the goat, you soft behind; (b) high angle into the roofless shed, lens 22.
  (S, cam) => { const E = world(S, cam, SIDE); E.shedFront.visible = false; E.roof(1); const Y = you(S, 'terror', HID, 0); const G = insideGoats(S); const au = aura44(S, 60, GREEN); E.key(-18, 4.5, -4, 1.0, 0, 0xffe0c0, 26); S.userData.creep = 0;
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const gl = sm(t, d * 0.25, d * 0.5); Y.pose(ps(HUDDLE, idle(t), k ? { nod: -20, turn: Math.sin(t * 5) * 40 } : { nod: -30 }, trem(t, 1 - gl))); face(Y, t, [[0, 'terror'], [d * 0.5, 'confused'], [d * 0.8, 'whoa']]);
      G.forEach((g, i) => { const mine = i === 1; const a = sm(t, 0.1 + (mine ? 0 : 0.5 + i * 0.12), 0.5 + (mine ? 0 : 0.5 + i * 0.12)); g.pose({ turn: lerp(mine ? -40 : (i % 2 ? 30 : -30), 0, sm(t, d * 0.5, d * 0.75)), nod: lerp(-4, -30, sm(t, d * 0.55, d * 0.8)), glow: mine ? gl : sm(t, d * 0.5 + i * 0.1, d * 0.7 + i * 0.1) }); if (k) g.g.rotation.y = lerp(INS[i][2] * D, Math.PI, sm(q, 0.2 + i * 0.1, 0.7 + i * 0.1)); });
      au(t, [-18, 0.5, -8], k ? sm(q, 0, 0.5) : 0, 4.5, 6, 0.4);
      if (k === 0) { const h = G[1].head(); C(cam, q, [-18.4, 2.5, -5.6], [-18.0, 2.5, -6.0], [h.x, h.y + 0.1, h.z], [h.x, h.y + 0.1, h.z], 40); } else C(cam, q, [-18, 9.5, 2.5], [-18, 8.5, 1.5], [-18, 1.2, -8.6], [-18, 1.2, -8.6], 22); }; },
  // 40 — They line up. They lower their horns. They charge!
  //   Blocking: (a) from above: twenty-four goats gallop in from every side and snap into three neat rows across the square, facing the wolf; YOU walk up behind them; (b) low along the front row: the horns go down one after another like a drawbridge, eyes green; (c) from the wolf's side: you drop your arm — and the whole herd stampedes straight over the camera.
  //   Camera: (a) high angle, lens 24; (b) low dolly along the row, lens 26; (c) ground level between two files of goats, lens 20, rumble.
  (S, cam) => { const E = world(S, cam, SIDE); const W = wolf(S); const Y = you(S, 'determined', [4, 0, 20], 180); const G = herd(S, 24); const ds = dust44(S, 30, 0xffffff), ds2 = dust44(S, 30, 0xffffff); E.key(4, 3, 2, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.36, 0.64]); E.update(t); wset(W, t, wadd(WP.curious, { neck: -10, nod: 12 })); const go = k === 2 ? Math.max(0, q - 0.12) : 0;
      G.forEach((g, i) => { const [sx, sz] = SLOT(i); if (k === 0) { const a = sm(q * 1.5 - (i % 5) * 0.03, 0, 0.9); const side = i % 2 ? 1 : -1; const x0 = side * (15 + (i % 7) * 1.7), z0 = sz + ((i * 7) % 9) - 4 + 8; gplace(g, lerp(x0, sx, a), 0, lerp(z0, sz, a), a < 0.97 ? -side * 90 : 180); g.pose({ run: a < 0.97 ? t * 16 + i : undefined, glow: 1 }); }
        else if (k === 1) { gplace(g, sx, 0, sz, 180); const lw = sm(q * 1.7 - (i % 8) * 0.13, 0, 0.3); g.pose({ lower: lw, glow: 1, hop: lw > 0.05 && lw < 0.95 ? 0.15 : 0 }); }
        else { const r = Math.floor(i / 8); const gz = sz - Math.max(0, go - r * 0.04) * 23; gplace(g, sx + Math.sin(t * 9 + i) * 0.12, 0, gz, 180); g.pose({ lower: 1, glow: 1, run: go > r * 0.04 ? t * 20 + i * 1.7 : undefined }); } });
      Y.pose(ps(idle(t), k === 0 ? {} : hit([[d * 0.36, { rUp: 20 }], [d * 0.44, { rUp: 150, nod: -8 }], [d * 0.64 + d * 0.36 * 0.1, { rUp: 150, nod: -8 }], [d * 0.64 + d * 0.36 * 0.2, { rUp: 30, rFwd: 92, lean: 10 }]], t))); place(Y, 4, 0, k === 0 ? lerp(26, 20, sm(q, 0.2, 1)) : 20, 180); if (k === 0) Y.pose(q < 0.95 ? walk(t, 1, 26) : idle(t)); face(Y, t, [[0, 'determined'], [d * 0.7, 'yell']]);
      ds(t, [4, 0.3, 6], d * 0.64 + d * 0.36 * 0.14, 6, 0.8); ds2(t, [4, 0.3, 10], d * 0.64 + d * 0.36 * 0.3, 6, 0.8);
      if (k === 0) C(cam, q, [4, 24, 38], [4, 22, 35], [4, 0, 10], [4, 0, 10], 24); else if (k === 1) C(cam, q, [-9, 1.7, 3.6], [9, 1.7, 3.6], [-3.5, 1.9, 8.4], [14.5, 1.9, 8.4], 26); else { C(cam, q, [4, 1.1, -7], [4, 1.3, -9.5], [4, 2.6, 8], [4, 2.6, 6], 20); rumble(cam, t, 0.6 + go * 3); } }; },
  // 41 — They butt the wolf, all the way back up the mountain.
  //   Blocking: (a) the herd hits the wolf's paws like a wave — it yelps, hops, spins round with its tail between its legs; (b) far away up the pass: the wolf bouncing toward the mountain, a line of goats behind it butting it higher with every hop; YOU and three goats watch from the square.
  //   Camera: (a) low from the east, lens 22, shake; (b) long lens up the pass, lens 36.
  (S, cam) => { const E = world(S, cam, SIDE); const W = wolf(S); const Y = you(S, 'gleeful', [3.4, 0, 3], 180); const G = herd(S, 24); const b = burst44(S, 60, 0xffffff), ds = dust44(S, 30, 0xffffff); const hitT = 0.3;
    return (t, d) => { const [k, q] = seg(t, d, [0.42]); E.update(t);
      if (k === 0) { const a = sm(t, hitT, hitT + 0.5); W.g.position.set(4, Math.sin(clamp01((t - hitT) / 0.6) * Math.PI) * 7, lerp(-30, -40, a)); W.g.rotation.y = a * 170 * D; wset(W, t, t < hitT ? wadd(WP.curious, { neck: -20, nod: 20 }) : wadd(WP.scared, { jaw: 1, cry: -0.6, legs: [[40, 30], [-30, 30], [30, 20], [-40, 20]] })); wkey(E, W);
        G.forEach((g, i) => { const [sx, sz] = SLOT(i); gplace(g, sx * 0.8 + 1, 0, lerp(-10 + (sz - 8) * 1.2, -29 + (sz - 8) * 1.2, clamp01(t / (hitT + 0.35))) - Math.max(0, t - hitT - 0.35) * 8, 180); g.pose({ lower: 1, glow: 1, run: t * 20 + i * 1.7 }); });
        b(t, [4, 3, -27], hitT, { speed: 16, size: 1.0, life: 0.8 }); ds(t, [4, 0.5, -27], hitT, 14, 1.0); C(cam, q, [30, 3.6, -10], [29, 4, -12], [5, 7, -28], [5, 8, -30], 22); shake(cam, t, hitT, 2.0, 0.7); }
      else { const z = lerp(-80, -330, q); const hop = Math.abs(Math.sin(q * 11)); W.g.position.set(Math.sin(q * 5) * 5, hop * 9 + q * 14, z); W.g.rotation.y = Math.PI; W.g.rotation.x = -0.25 + hop * 0.3; wset(W, t, wadd(WP.scared, { jaw: 0.8, cry: -0.6, tail: 30 }), W.walk(t, 3.6, 44));
        G.forEach((g, i) => { if (i < 3) { gplace(g, [6.4, 8.6, 5.2][i], 0, [1, 4.5, 7.5][i], 180); g.pose({ glow: 1, hop: Math.max(0, Math.sin(t * 8 + i * 2)) * 0.5 }); } else { const gz = z + 16 + (i - 3) * 3.4; gplace(g, Math.sin(q * 5 - (i - 3) * 0.14) * 5 + ((i * 5) % 7 - 3) * 0.7, Math.abs(Math.sin(t * 10 + i)) * 0.8 + q * 14 * clamp01(1 - (i - 3) * 0.02), gz, 180); g.pose({ lower: 1, glow: 1, run: t * 20 + i }); } });
        C(cam, q, [6, 4.6, 24], [5.6, 4.8, 22], [1.5, 14, -200], [1.5, 30, -220], 36); }
      Y.pose(ps(idle(t), k ? cheer(t, 0) : { rUp: 30, rFwd: 92, lean: 10 })); face(Y, t, [[0, 'yell'], [d * 0.42, 'gleeful']]); }; },
  // 42 — You are the Goat Lord. Goat army, unlocked!
  //   Blocking: hero low angle: YOU — wearing a horned helmet at last — cradle a baby goat, six goats ranged round you bouncing in turn, eyes glowing green, green motes rising.
  //   Camera: low front, lens 22, slow push.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'smug', UA, 0, { hair: 'crew' }); vhelm54(Y); const baby = goat54(S, { seed: 4, s: 0.5 }); const G = herd(S, 6, 1); const au = aura44(S, 70, GREEN); E.key(6, 4, 15, 1.0);
    const P = [[-1.7, 3.4, 18], [9.7, 3.4, -18], [-4.6, 8.0, 28], [12.6, 8.0, -28], [0.4, -1.6, 8], [7.9, -1.2, -8]]; G.forEach((g, i) => gplace(g, P[i][0], 0, P[i][1], P[i][2]));
    return (t, d) => { E.update(t); Y.pose(ps(idle(t), { rFwd: 56, lFwd: 56, rUp: -14, lUp: -14 }, hit([[0, { nod: 8 }], [d * 0.4, { nod: 8 }], [d * 0.5, { nod: -6, tilt: 5 }]], t))); face(Y, t, [[0, 'smug'], [d * 0.45, 'proud'], [d * 0.8, 'gleeful']]);
      gplace(baby, UA[0], 2.05 + Math.sin(t * 3) * 0.04, UA[2] + 1.25, 0); baby.pose({ nod: Math.sin(t * 5) * 10 - 6, turn: Math.sin(t * 2.3) * 24, glow: 0.8 }); G.forEach((g, i) => g.pose({ hop: Math.max(0, Math.sin(t * 7 - i * 1.1)) * 0.8, glow: 0.7 + Math.sin(t * 6 + i) * 0.3, nod: -8 }));
      au(t, [UA[0], 0.6, UA[2]], 1, 5, 6, 0.4); unlockCam(cam, t / d, UA); }; },
  // 43 — So, which Viking did you get?
  //   Blocking: calm evening in the square: YOU shrug at us, then point straight at the viewer; Runa waves behind you, two goats nibble your scarf ends. Camera: high-ish front so you sit low in the frame under the recap list, lens 26.
  (S, cam) => { const E = world(S, cam, FRONT); const Y = you(S, 'happy', [4, 0, 9], 0); const R = runa(S, 'gleeful', [-0.8, 0, 6], 10); const G = herd(S, 2, 3); gplace(G[0], 8.4, 0, 7.2, -40); gplace(G[1], 10.6, 0, 4.6, -30); E.key(4, 7, 17, 1.0);
    return (t, d) => { E.update(t); Y.pose(ps(idle(t), hit([[0, { rUp: 36, lUp: 36, rFwd: 40, lFwd: 40, tilt: 8 }], [d * 0.5, { rUp: 36, lUp: 36, rFwd: 40, lFwd: 40, tilt: 8 }], [d * 0.66, { rFwd: 92, rUp: -6, lUp: 8, tilt: 0 }]], t))); face(Y, t, [[0, 'happy'], [d * 0.6, 'wink']]);
      R.pose(ps(idle(t, 1, 3), { rUp: 150 + Math.sin(t * 9) * 16 })); G.forEach((g, i) => g.pose({ nod: Math.sin(t * 6 + i) * 10, hop: Math.max(0, Math.sin(t * 5 + i * 3)) * 0.3 })); C(cam, t / d, [7.5, 10.5, 25], [6, 9.8, 23], [4, 9.0, -4], [4, 9.4, -6], 26); }; },
];
