// Episode 026 (The Sock Hop) — lines 2–27: the rule, Hank, the three clues, the stakeout, the socks walk out at 3 AM, dryer nine opens.
import * as THREE from 'three';
import { POSES, SIT, idle, walk, D, camPath, seg, hit, track, talk, lookAt, anticipate, pinky, sitOn, sudsPalace, backOffice, SUDS, OFFICE26, sockGuy, sockFlock, sockInch, quarter, coffeeCup26, laundryBasket26, clipboard25, burst25, snoreZ, musicNotes } from '../../engine/kit.js';
import { hank, vale, dobbs, lola, pim, ps, ramp, sm, lerp, headOf, place, faceCam, allow, hold, hn, shake, arc, look, rnd, clamp01 } from './common.js';

const N = SUDS.nine, SS = 0.3;
export const KNEEL = { rLeg: -86, lLeg: -86 };
const V = (p) => [p.x, p.y, p.z];
// a file of little socks standing in a queue between two floor points: returns flock + update
export function queue(S, n, a, b, seed = 2) { const F = sockFlock(S, n, { seed }); const at = (i) => { const u = n > 1 ? i / (n - 1) : 0; return [lerp(a[0], b[0], u), lerp(a[1], b[1], u)]; }; const ry = Math.atan2(a[0] - b[0], a[1] - b[1]);
  return { F, at, ry, update: (t, fn) => F.update(t, (i, tt) => { const [x, z] = at(i); const o = { x, z, y: Math.abs(Math.sin(tt * 5 + i * 0.9)) * 0.12, ry: ry + Math.sin(tt * 1.3 + i) * 0.15, lean: Math.sin(tt * 2 + i) * 0.05, s: SS }; return fn ? fn(i, o, tt) : o; }) }; }

export const SHOTS_A = [
  // 2 "Every dryer on Earth eats exactly one sock."
  //   Blocking: Lola at dryer seven pulls ONE striped sock out of her basket (hand up on frame 8), looks at it, looks down into the basket for the other, back at the sock with one eyebrow up. Dryers tumble behind her.
  //   Camera: medium push-in, sock and face on the upper third.
  (S, cam) => { const env = sudsPalace(S, { time: 'day', chair: false }); const L = lola(S, 'happy', [0.6, 0, -4.0], 8); const sk = sockGuy(S, { col: 0xe8504a, cuff: 0xfbf3e4, pattern: 'stripes', pcol: 0xfbf3e4, s: 0.3, plain: true }); laundryBasket26(S, [-2.6, -3.6], { col: 0x9a5ad8, seed: 8 });
    return (t, dur) => { env.update(t); L.setFace(t < dur * 0.42 ? 'happy' : t < dur * 0.74 ? 'confused' : 'eyebrow');
      L.pose(ps(idle(t), hit([[0, { rFwd: 30, rUp: 10, nod: 14 }], [0.3, { rFwd: 98, rUp: 26, nod: -4 }]], t), track([[dur * 0.42, {}], [dur * 0.56, { turn: -40, nod: 24 }], [dur * 0.7, { turn: -40, nod: 24 }], [dur * 0.82, { turn: 0, nod: 0, tilt: 8, lFwd: 20, lUp: 30 }]], t)));
      const p = pinky(L, 'R'); sk.at(p.x, p.y - 0.8, p.z + 0.15, 20 + Math.sin(t * 3) * 10); sk.leg.rotation.z = Math.sin(t * 4) * 0.12;
      camPath(cam, sm(t, 0, dur), [1.0, 4.7, 9.2], [0.7, 4.6, 8.0], [-0.3, 3.9, -4], [-0.3, 4.0, -4], 26); }; },
  // 3 "Nobody knows why. Science gave up."
  //   Blocking: Dr. Pim studies dryer six with a clipboard (thinking), then throws both hands up, tosses the clipboard over her shoulder and walks out of frame left; Lola watches her go.
  //   Camera: two-shot, slow drift left with Pim.
  (S, cam) => { const env = sudsPalace(S, { time: 'day', chair: false }); const P = pim(S, 'thinking', [-4.6, 0, -3.8], 12); const L = lola(S, 'eyebrow', [0.6, 0, -4.0], -20); const cb = clipboard25(S); laundryBasket26(S, [3.4, -3.6], { col: 0x9a5ad8, seed: 8 });
    return (t, dur) => { env.update(t + 3); const t0 = dur * 0.36, tw = dur * 0.6; P.setFace(t < t0 ? 'thinking' : t < tw ? 'flat' : 'unimpressed'); const wk = sm(t, tw, dur); place(P, -4.6 - wk * 5.5, 0, -3.8 + wk * 1.4, 12 - sm(t, tw, tw + 0.3) * 100);
      const hold0 = { rFwd: 70, rUp: -10, lFwd: 110, lUp: -10, nod: 14 }; P.pose(ps(idle(t), t < tw ? hit([[0, hold0], [t0 - 0.1, hold0], [t0 + 0.12, { rUp: 72, lUp: 72, rFwd: 30, lFwd: 30, nod: -8, tilt: 8, bob: 0.1 }]], t) : walk(t, 1.4)));
      const u = ramp(t, t0, t0 + 0.7), h = pinky(P, 'R'); if (t < t0) { cb.position.set(h.x, h.y + 0.2, h.z + 0.3); cb.rotation.set(-0.5, 0.2, 0); } else if (u < 1) { cb.position.set(...arc([-5.6, 4.4, -3.4], [-1.6, 0.1, -1.0], 3.2, u)); cb.rotation.set(u * 9, u * 4, u * 2); } else { cb.position.set(-1.6, 0.06, -1.0); cb.rotation.set(-Math.PI / 2, 0, 0.6); }
      L.pose(ps(idle(t, 1, 2), look(lookAt(L, [P.root.position.x, 4.4, P.root.position.z]), 0.8))); L.setFace(t > tw ? 'unimpressed' : 'eyebrow');
      camPath(cam, sm(t, 0, dur), [-1.6, 4.8, 10.6], [-2.2, 4.7, 9.8], [-2.0, 3.8, -4], [-2.4, 3.8, -4], 22); }; },
  // 4 "I'm Hank. I run the night shift at Suds Palace."
  //   Blocking: (a) wide: the whole laundromat under the SUDS PALACE neon, Hank small in front of the dryers, waving; (b) medium: Hank plants his hands on his hips and nods up at the sign behind him.
  //   Camera: (a) wide drift in, (b) medium push.
  (S, cam) => { const env = sudsPalace(S, { time: 'day', chair: false }); const H = hank(S, 'happy', [2.6, 0, -2.6], -4);
    return (t, dur) => { env.update(t + 6); const [k, lt] = seg(t, dur, [0.42]); const tc = dur * 0.42; H.setFace(t < tc ? 'happy' : 'cheerful');
      H.pose(ps(idle(t), t < tc ? ps(hit([[0.02, {}], [0.3, POSES.wave]], t), { rUp: t > 0.3 ? Math.sin(t * 14) * 12 : 0 }) : hit([[tc, POSES.wave], [tc + 0.3, { ...POSES.hips, nod: -6 }], [tc + 0.8, { ...POSES.hips, nod: -6 }], [tc + 1.0, { ...POSES.hips, nod: 6, tilt: 5 }]], t)));
      if (k === 0) camPath(cam, lt, [1.0, 6.2, 15.8], [1.6, 6.0, 14.4], [0.6, 5.6, -7], [0.8, 5.5, -7], 22); else camPath(cam, lt, [2.9, 4.8, 8.6], [2.7, 4.75, 7.4], [2.6, 4.1, -2.6], [2.6, 4.15, -2.6], 30); }; },
  // 5 "And this month, we lost four hundred socks."
  //   Blocking: Hank beside the notice board, sweeping an arm at nine MISSING-sock posters (frazzled); (b) close drift across the posters ("answers to Lefty", "REWARD: 25¢").
  (S, cam) => { const env = sudsPalace(S, { time: 'day', chair: false }); const H = hank(S, 'frazzled', [-8.4, 0, -2.6], -14);
    return (t, dur) => { env.update(t + 9); const [k, lt] = seg(t, dur, [0.5]); H.setFace(t < 0.7 ? 'frazzled' : 'exhausted');
      H.pose(ps(idle(t), hit([[0.05, {}], [0.4, { rUp: 100, rFwd: 10, turn: -30, lUp: 20 }], [1.0, { rUp: 96, rFwd: 10, turn: 12, lUp: 26, tilt: 6 }]], t), look(lookAt(H, [-9, 4.6, 9]), 0.2)));
      if (k === 0) camPath(cam, lt, [-9.0, 5.0, 10.2], [-9.4, 5.0, 9.2], [-11.2, 4.7, -4.2], [-11.4, 4.7, -4.2], 22); else camPath(cam, lt, [-9.8, 6.6, 1.6], [-11.2, 5.0, 0.2], [-12.6, 6.4, -4.8], [-13.6, 4.8, -5.6], 38); }; },
  // 6 "One more complaint," said my boss, Mrs. Vale,
  //   Blocking: Mrs. Vale in her office, wagging a finger toward Hank off-screen left (stern → scold on "complaint"); over her right shoulder, soft in the background, the gold frame with one pink sock in it.
  //   Camera: medium 3/4, slow push; her face on the left third, the frame top right.
  (S, cam) => { const env = backOffice(S, { strings: 0 }); const A = vale(S, 'stern', [2.6, 0, 0.2], -22); hank(S, 'nervous', [-3.8, 0, 1.2], 30);
    return (t, dur) => { env.update(t); A.setFace(t < dur * 0.4 ? 'stern' : 'scold'); A.pose(ps(idle(t), talk(t), { rFwd: 74 + Math.sin(t * 11) * 9, rUp: -8, lUp: 14, lean: 5 }, hit([[dur * 0.35, {}], [dur * 0.5, { lean: 7, nod: 5 }]], t)));
      camPath(cam, sm(t, 0, dur), [2.0, 4.8, 10.0], [2.2, 4.8, 9.2], [3.4, 4.6, 0.2], [3.4, 4.6, 0.2], 28); }; },
  // 7 "and I'm selling this place to a car wash."
  //   Blocking: (a) tighter on Mrs. Vale, arms crossed, chin up (smug after the threat); (b) Hank's reaction: nervous → gasp, a step back.
  (S, cam) => { const env = backOffice(S, { strings: 0 }); const A = vale(S, 'scold', [2.6, 0, 0.2], -22); const H = hank(S, 'nervous', [-3.8, 0, 1.2], 30);
    return (t, dur) => { env.update(t + 3); const [k, lt] = seg(t, dur, [0.58]); const tc = dur * 0.58; A.setFace(t < tc * 0.7 ? 'scold' : 'smug'); A.pose(ps(idle(t), t < tc ? talk(t) : {}, hit([[0, { rFwd: 74, rUp: -8 }], [tc * 0.7, { rFwd: 74, rUp: -8 }], [tc * 0.7 + 0.2, { rFwd: 46, lFwd: 46, rUp: -28, lUp: -28, nod: -8 }]], t)));
      H.setFace(t < tc + 0.25 ? 'nervous' : 'gasp'); H.pose(ps(idle(t), hit([[tc + 0.15, {}], [tc + 0.4, { lean: -8, rUp: 30, lUp: 30, rFwd: 20, lFwd: 20, bob: 0.08 }]], t))); if (t > tc) H.root.position.z = 1.2 - sm(t, tc + 0.15, tc + 0.45) * 0.5;
      if (k === 0) camPath(cam, lt, [2.0, 4.7, 6.6], [2.2, 4.7, 6.0], [2.9, 4.35, 0.2], [2.9, 4.4, 0.2], 36); else faceCam(cam, lt, [-3.8, 4.64, 1.0], 30, { dist: 6.6, lens: 36, side: -0.6 }); }; },
  // 8 "So I did the professional thing."
  //   Blocking: night, the office lit by the desk lamp; Hank cracks his knuckles (determined), a ball of red yarn tucked under his arm, the empty cork board behind him.
  //   Camera: close 3/4 push-in.
  (S, cam) => { const env = backOffice(S, { night: true, strings: 0 }); const H = hank(S, 'determined', [-4.4, 0, 0.6], 22); const yarn = new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 10), new THREE.MeshStandardMaterial({ color: 0xd8262e, roughness: 1 })); S.add(yarn);
    return (t, dur) => { env.update(t); env.keyAt(-3.2, 5.6, 5.5, 16); H.setFace(t < dur * 0.6 ? 'determined' : 'smug'); H.pose(ps(idle(t), hit([[0, { rFwd: 40, lFwd: 40 }], [0.35, { rFwd: 78, lFwd: 78, rUp: -24, lUp: -24, nod: 6 }], [0.7, { rFwd: 84, lFwd: 84, rUp: -30, lUp: -30, nod: -4, bob: 0.05 }]], t)));
      const p = pinky(H, 'L'); yarn.position.set(p.x + 0.5, p.y - 0.5, p.z - 0.1); faceCam(cam, sm(t, 0, dur), [-4.4, 4.64, 0.6], 22, { dist: 7.2, lens: 34, side: 0.9, push: 1.0 }); }; },
  // 9 "I built a wall of string."
  //   Blocking: Hank front-left flings his left arm back at the cork board (proud → cheese) while twelve lengths of red yarn pop on between the notes one after another; the framed sock at right.
  //   Camera: wide, easing in toward the board.
  (S, cam) => { const env = backOffice(S, { night: true, strings: 0 }); const H = hank(S, 'proud', [-2.6, 0, 2.8], 28);
    return (t, dur) => { env.update(t + 2); env.keyAt(-3.6, 5.6, 6, 16); env.strings(sm(t, 0.1, dur * 0.7)); H.setFace(t < dur * 0.55 ? 'proud' : 'cheese');
      H.pose(ps(idle(t), anticipate(t, 0.3), hit([[0.1, {}], [0.4, { lUp: 128, lFwd: -10, rUp: 30, tilt: -6, nod: -6 }]], t)));
      camPath(cam, sm(t, 0, dur), [1.2, 5.0, 10.4], [0.7, 5.1, 9.6], [-2.2, 4.8, -6], [-2.2, 4.9, -6], 22); }; },
  // 10 "Clue one. Mr. Dobbs lost six socks this week."
  //   Blocking: (a) day: Mr. Dobbs storms up shaking a lone sock over his head (furious), Hank leans away taking notes on a clipboard; (b) close on Dobbs's feet: sandals — a sock on one foot, the other bare, toes tapping.
  (S, cam) => { const env = sudsPalace(S, { time: 'day', chair: false }); const A = dobbs(S, 'furious', [2.4, 0, -1.6], -25); const H = hank(S, 'nervous', [-3.2, 0, -2.2], 35); const cb = clipboard25(S); const sk = sockGuy(S, { col: 0xf6f1e6, cuff: 0x3a8ad8, s: 0.3, plain: true });
    return (t, dur) => { env.update(t + 12); const [k, lt] = seg(t, dur, [0.56]); A.setFace(Math.sin(t * 5) > 0 ? 'furious' : 'scold'); A.pose(ps(idle(t), { rUp: 128 + Math.sin(t * 13) * 14, rFwd: 10, lFwd: 60, lUp: 10, lean: 8, lLeg: k ? 4 + Math.abs(Math.sin(t * 9)) * 9 : 0 }));
      const p = pinky(A, 'R'); sk.at(p.x, p.y - 0.2, p.z, Math.sin(t * 13) * 30); sk.root.rotation.z = Math.sin(t * 13) * 0.5;
      H.pose(ps(idle(t), { rFwd: 60, lFwd: 70, lUp: -14, lean: -7, nod: 8, rUp: -10 + Math.sin(t * 20) * 3 }, look(lookAt(H, V(headOf(A))), 0.35))); hold(cb, H, 'L', [0.2, 0.3, 0.3]); cb.rotation.set(-0.6, 0.5, 0);
      if (k === 0) camPath(cam, lt, [-0.2, 4.4, 12.6], [-0.4, 4.3, 11.4], [-0.4, 3.9, -2], [-0.4, 3.9, -2], 22); else camPath(cam, lt, [4.9, 3.8, 6.6], [4.6, 3.5, 6.1], [2.4, 0.1, -1.5], [2.4, 0.05, -1.5], 30); }; },
  // 11 "He was very loud about it."
  //   Blocking: Dobbs leans in yelling, bits flying; Hank bends backward like a tree in the wind, arms up, clipboard gone (wince). Camera: tight two-shot with a shake.
  (S, cam) => { const env = sudsPalace(S, { time: 'day', chair: false }); const A = dobbs(S, 'yell', [1.6, 0, -3.0], -52); const H = hank(S, 'wince', [-3.2, 0, -3.0], 52); const bs = burst25(S, 30, { col: 0xffffff, size: 0.1 });
    return (t, dur) => { env.update(t + 15); A.pose(ps(idle(t), { lean: 16 + Math.sin(t * 16) * 2, rUp: 60, lUp: 60, rFwd: 30, lFwd: 30, bob: Math.abs(Math.sin(t * 16)) * 0.05 })); H.setFace(t < dur * 0.6 ? 'wince' : 'frazzled');
      H.pose(ps(idle(t), hit([[0, { lean: -4 }], [0.3, { lean: -20, rFwd: 70, lFwd: 70, rUp: -6, lUp: -6, nod: -10 }]], t), { tilt: Math.sin(t * 18) * 2 })); const m = headOf(A); bs(t, 0, [m.x - 0.9, m.y - 0.2, m.z + 0.5], { spread: 3.5, up: 0.6, life: 0.5, grav: 1, loop: 0.25 });
      camPath(cam, sm(t, 0, dur), [-0.8, 4.8, 10.2], [-0.8, 4.7, 9.4], [-0.8, 4.2, -3.0], [-0.8, 4.2, -3.0], 22); cam.position.x += Math.sin(t * 50) * 0.05; cam.position.y += Math.sin(t * 43) * 0.04; }; },
  // 12 "Clue two. Dryer nine has been broken for thirty years."
  //   Blocking: (a) Hank points down the row at dryer nine (suspicious), the only still drum in a row of spinning ones; (b) push in on its hand-written OUT OF ORDER sign, curling at the corner.
  (S, cam) => { const env = sudsPalace(S, { time: 'day', chair: false }); const H = hank(S, 'suspicious', [5.0, 0, -4.2], 50);
    return (t, dur) => { env.update(t + 18); const [k, lt] = seg(t, dur, [0.45]); H.pose(ps(idle(t), hit([[0.05, {}], [0.35, { lFwd: 92, lUp: 6, lean: 6, nod: 4 }]], t), look(lookAt(H, N), 0.5))); env.nine.sign.rotation.z = -0.09 + Math.sin(t * 2.2) * 0.02;
      if (k === 0) camPath(cam, lt, [6.4, 4.6, 8.0], [6.9, 4.4, 6.6], [7.4, 3.6, -6.5], [7.6, 3.6, -6.5], 24); else camPath(cam, lt, [8.8, 3.9, 0.2], [9.0, 3.8, -1.8], [9.2, 3.6, -7.3], [9.2, 3.6, -7.3], 34); }; },
  // 13 "But every morning, its door was warm."
  //   Blocking: early light; Hank lays his palm on dryer nine's glass (ooh), then snatches it back and shakes it out (gasp) while a little steam curls off the door.
  //   Camera: medium from the front, slight push; hand and door centre frame, his face at left.
  (S, cam) => { const env = sudsPalace(S, { time: 'dawn', chair: false }); const H = hank(S, 'thinking', [7.0, 0, -5.0], 78); const st = burst25(S, 16, { col: 0xffffff, size: 0.2, opacity: 0.35 });
    return (t, dur) => { env.update(t); env.nine.glow(0.14); const t0 = dur * 0.45; H.setFace(t < dur * 0.2 ? 'thinking' : t < t0 ? 'ooh' : 'gasp');
      H.pose(ps(idle(t), hit([[0, { rFwd: 40 }], [0.3, { rFwd: 94, rUp: 4, lean: 4 }], [t0, { rFwd: 94, rUp: 4, lean: 4 }], [t0 + 0.14, { rFwd: 50, rUp: 60, lean: -8, bob: 0.1 }]], t), t > t0 + 0.14 ? { rUp: Math.sin(t * 22) * 14 } : {}, { turn: -46, nod: 4 }));
      st(t, 0, [N[0] - 0.2, N[1] + 0.4, N[2] + 0.4], { spread: 0.9, up: 1.6, life: 1.4, grav: -0.6, loop: 0.5 });
      camPath(cam, sm(t, 0, dur), [8.0, 4.4, 4.4], [8.2, 4.3, 3.4], [8.2, 3.8, -6.5], [8.2, 3.8, -6.5], 30); }; },
  // 14 "Clue three. The change machine kept losing quarters."
  //   Blocking: (a) Hank scratches his head at the yellow CHANGE machine (confused → suspicious); (b) close on the coin tray: the quarters blink away two at a time.
  (S, cam) => { const env = sudsPalace(S, { time: 'day', chair: false }); const H = hank(S, 'confused', [10.4, 0, -4.4], 40);
    return (t, dur) => { env.update(t + 21); const [k, lt] = seg(t, dur, [0.5]); H.setFace(t < dur * 0.3 ? 'confused' : 'suspicious'); H.pose(ps(idle(t), hit([[0.05, {}], [0.4, { lUp: 150, lFwd: 20, tilt: 8, nod: 6 }]], t), { lUp: Math.sin(t * 9) * 5 }, look(lookAt(H, SUDS.slot), 0.5)));
      env.coins(k ? Math.max(0.15, 1 - Math.floor(lt * 5.5) / 6) : 1);
      if (k === 0) camPath(cam, lt, [10.6, 4.6, 6.8], [10.9, 4.5, 5.8], [12.3, 3.6, -7], [12.3, 3.6, -7], 26); else camPath(cam, lt, [13.4, 3.3, -3.4], [13.7, 3.1, -4.2], [13.9, 2.2, -7.3], [13.9, 2.2, -7.3], 34); }; },
  // 15 "So that night, I stayed up to watch."
  //   Blocking: night, lights off, neon and moonlight; Hank sits in the orange plastic chair with a coffee, eyes sweeping left, right, left (suspicious). The dryers sit dark behind him.
  //   Camera: wide, slow creep toward him.
  (S, cam) => { const env = sudsPalace(S, { time: 'night', h: 11, m: 40 }); const H = hank(S, 'suspicious', [SUDS.chair[0], 0, SUDS.chair[2]], 0); sitOn(H, 1.7); allow(S, ['hank', 'chair*']); const cup = coffeeCup26(S);
    return (t, dur) => { env.update(t); env.keyAt(3.4, 5.0, 8.5, 12, 0xcfdcff); H.pose(ps(idle(t), SIT, { rFwd: 62, rUp: -8, turn: Math.sin(t * 2.4) * 34, nod: 4 })); hold(cup, H, 'R', [0, -0.1, 0.25]);
      camPath(cam, sm(t, 0, dur), [1.6, 4.6, 16.0], [2.4, 4.4, 14.6], [4.6, 3.3, 3], [4.8, 3.3, 3], 24); }; },
  // 16 "I lasted until one fifteen."
  //   Blocking: (a) the wall clock: 1:15; (b) Hank out cold in the chair, head back, mouth open, the cup on its side at his feet, Z's drifting up.
  (S, cam) => { const env = sudsPalace(S, { time: 'night', h: 1, m: 15 }); const H = hank(S, 'sleeping', [SUDS.chair[0], 0, SUDS.chair[2]], 0); sitOn(H, 1.7); allow(S, ['hank', 'chair*']); const cup = coffeeCup26(S); cup.position.set(7.2, 0.3, 5.6); cup.rotation.z = Math.PI / 2; const Z = snoreZ(S);
    return (t, dur) => { env.update(t + 4); const [k, lt] = seg(t, dur, [0.36]); env.keyAt(k ? 4.2 : 10, k ? 5.0 : 9.5, k ? 8.5 : -4, k ? 17 : 8, 0xcfdcff); H.pose(ps(SIT, { nod: -26 + Math.sin(t * 2.2) * 4, tilt: 16, rUp: 12, lUp: 12, bob: Math.sin(t * 2.2) * 0.03 })); const h = headOf(H); Z.update(t, [h.x + 0.9, h.y + 0.9, h.z + 0.3], k ? 1 : 0.001);
      if (k === 0) camPath(cam, lt, [10.2, 9.2, -3.2], [10.4, 9.3, -4.0], [10.6, 9.6, -9.9], [10.6, 9.6, -9.9], 30); else camPath(cam, lt, [6.8, 4.3, 9.8], [6.4, 4.1, 9.0], [5.2, 3.5, 3.2], [5.2, 3.5, 3.2], 30); }; },
  // 17 "When I woke up, my left foot was cold."
  //   Blocking: sunrise through the front windows; (a) Hank blinks awake (drowsy → confused) and looks down; (b) close on his feet: one mustard-striped sock in a sneaker — and one bare foot, toes wiggling; the other sneaker sits neatly on the floor.
  (S, cam) => { const env = sudsPalace(S, { time: 'dawn', h: 6, m: 5 }); const H = hank(S, 'drowsy', [SUDS.chair[0], 0, SUDS.chair[2]], 0, 'lost'); sitOn(H, 1.7); allow(S, ['hank', 'chair*']); const sh = new THREE.Group(); S.add(sh); const b1 = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.56, 1.42), new THREE.MeshStandardMaterial({ color: 0xf4f4f4, roughness: 0.5 })); b1.position.y = 0.3; sh.add(b1); sh.position.set(7.6, 0, 5.4); sh.rotation.y = -0.3;
    return (t, dur) => { env.update(t); const [k, lt] = seg(t, dur, [0.5]); const tc = dur * 0.5; H.setFace(t < tc * 0.5 ? 'drowsy' : 'confused');
      H.pose(ps(SIT, idle(t, 0.5), hit([[0, { nod: -20, tilt: 14 }], [tc * 0.45, { nod: 0, tilt: 0 }], [tc * 0.8, { nod: 30 }]], t), { lLeg: k ? Math.sin(t * 11) * 9 + 6 : 0 }));
      if (k === 0) faceCam(cam, lt, [5.2, 4.84, 3.0], 0, { dist: 6.6, lens: 34, side: 0.8 }); else camPath(cam, lt, [8.8, 5.8, 8.8], [8.4, 5.5, 8.4], [5.3, 2.3, 4.2], [5.3, 2.3, 4.2], 30); }; },
  // 18 "My sock was gone. Right off my foot!"
  //   Blocking: Hank is on his feet, hopping on the socked foot and holding the bare one up, both arms thrown out (appalled → yell). Camera: medium wide, small push with a jolt on the first hop.
  (S, cam) => { const env = sudsPalace(S, { time: 'dawn', h: 6, m: 5 }); const H = hank(S, 'appalled', [5.2, 0, 6.2], 4, 'lost');
    return (t, dur) => { env.update(t + 3); H.setFace(t < dur * 0.45 ? 'appalled' : 'yell'); const hop = Math.abs(Math.sin(t * 7.5)); H.root.position.y = hop * 0.5;
      H.pose(ps(idle(t), hit([[0, { rUp: 20, lUp: 20 }], [0.25, { rUp: 96, lUp: 96, rFwd: 20, lFwd: 20, lLeg: 64, nod: 22, lean: 6 }], [dur * 0.5, { rUp: 96, lUp: 96, rFwd: 20, lFwd: 20, lLeg: 64, nod: 22, lean: 6 }], [dur * 0.62, { rUp: 140, lUp: 140, lLeg: 50, nod: -12 }]], t)));
      camPath(cam, sm(t, 0, dur), [4.2, 4.3, 16.4], [4.6, 4.2, 15.6], [5.2, 3.6, 6.2], [5.2, 3.7, 6.2], 24); shake(cam, t, 0.2, 0.8); }; },
  // 19 "Night two. Nine coffees."
  //   Blocking: night; nine paper cups (two knocked over) on the folding table; Hank behind it downs another one, vibrating (maniac → bugeyes). Camera: medium push, cups just above the caption.
  (S, cam) => { const env = sudsPalace(S, { time: 'night', cups: 9, chair: false, h: 2, m: 50 }); const H = hank(S, 'maniac', [-1.2, 0, -2.0], 0, 'shoe'); const cup = coffeeCup26(S);
    return (t, dur) => { env.update(t); env.keyAt(-0.6, 5.6, 6.5, 14, 0xdfe6ff); H.setFace(t < dur * 0.55 ? 'maniac' : 'bugeyes'); const j = Math.sin(t * 43) * 0.02;
      H.pose(ps(idle(t), hit([[0, { rFwd: 70, rUp: -10 }], [0.3, { rFwd: 128, rUp: -16, nod: -16 }], [dur * 0.5, { rFwd: 128, rUp: -16, nod: -16 }], [dur * 0.62, { rFwd: 60, rUp: 10, nod: 0 }]], t), { bob: j, tilt: Math.sin(t * 37) * 1.6, lUp: 14 + Math.sin(t * 40) * 3 })); hold(cup, H, 'R', [0, 0.0, 0.2]); cup.rotation.x = t < dur * 0.5 ? -0.9 * sm(t, 0.1, 0.3) : 0;
      camPath(cam, sm(t, 0, dur), [-1.9, 4.2, 9.4], [-1.5, 4.0, 8.2], [-1.2, 3.1, 0.4], [-1.2, 3.1, 0.4], 28); }; },
  // 20 "At three in the morning, the laundry baskets wiggled."
  //   Blocking: (a) the clock: 3:00; (b) floor level: two laundry baskets shudder and hop in the moonlight; behind the folding table Hank's hair and glasses rise slowly into view.
  (S, cam) => { const env = sudsPalace(S, { time: 'night', cups: 9, chair: false, h: 3, m: 0 }); const H = hank(S, 'suspicious', [-5.6, -1.9, -1.6], 0, 'shoe');
    return (t, dur) => { env.update(t + 3); const [k, lt] = seg(t, dur, [0.3]); const tc = dur * 0.3; env.keyAt(k ? -7 : 10, k ? 3.4 : 9.5, k ? 11.5 : -4, 9, 0xcfdcff); const w = k ? 0.4 + 0.6 * sm(lt, 0.1, 0.6) : 0; env.baskets[0].userData.wiggle(t, w * 0.8); env.baskets[1].userData.wiggle(t + 1, w);
      H.root.position.y = -1.9 + sm(t, tc + 0.2, tc + 0.9) * 0.9; H.pose(ps(KNEEL, { rFwd: 60, lFwd: 60 })); H.setFace(t > tc + 1.0 ? 'whoa' : 'suspicious');
      if (k === 0) camPath(cam, lt, [10.2, 9.2, -3.2], [10.4, 9.3, -4.0], [10.6, 9.6, -9.9], [10.6, 9.6, -9.9], 30); else camPath(cam, lt, [-7.6, 1.7, 14.8], [-7.2, 1.6, 13.8], [-7.0, 1.8, 5], [-7.0, 1.8, 5], 26); }; },
  // 21 "A sock climbed out. Then another. Then all of them."
  //   Blocking: close on the pink basket: one sock peeks over the rim and flops to the floor; a second follows; then they pour out of every basket and set off toward frame right.
  //   Camera: low, close, easing back as the flood starts.
  (S, cam) => { const env = sudsPalace(S, { time: 'night', cups: 9, chair: false, h: 3, m: 1 }); const n = 46, F = sockFlock(S, n, { seed: 6 }), R = rnd(8); const q = []; for (let i = 0; i < n; i++) { const b = i < 2 ? 1 : i % 3, a = i < 2 ? 0.5 + i * 0.5 : R() * 6.283, r = 2.3 + R() * 1.3; q.push({ b, a, r, j: (R() - 0.5) * 1.6, jz: (R() - 0.5) * 1.0 }); }
    return (t, dur) => { env.update(t + 6); env.keyAt(-4.8, 3.6, 11.5, 11, 0xcfdcff); const fl = sm(t, dur * 0.55, dur * 0.7); env.baskets.forEach((b, i) => b.userData.wiggle(t + i, i === 1 ? 0.5 + fl * 0.5 : fl));
      F.update(t, (i, tt) => { const d = q[i], t0 = i === 0 ? dur * 0.05 : i === 1 ? dur * 0.33 : dur * 0.58 + ((i - 2) / (n - 2)) * dur * 0.34, u = (tt - t0) / 0.55; if (u < 0) return null; const [bx, bz] = SUDS.baskets[d.b]; const lx = bx + Math.cos(d.a) * d.r, lz = bz + Math.abs(Math.sin(d.a)) * d.r * 0.8 + 0.4;
        if (u < 0.4) return { x: bx + d.j * 0.6, y: 1.1 + (u / 0.4) * 0.9, z: bz + d.jz * 0.4 + 0.5, ry: 0.3, lean: 0.2, s: SS }; if (u < 1) { const v = (u - 0.4) / 0.6, p = arc([bx + d.j * 0.6, 2.0, bz + 1.0], [lx, 0, lz], 0.9, v); return { x: p[0], y: p[1], z: p[2], ry: 0.3 + v * 1.2, lean: v * 6.283, s: SS }; }
        const g = sockInch(i, tt); return { x: lx + (tt - t0 - 0.55) * 1.3, y: 0, z: lz, ry: Math.PI / 2, lean: g.lean, sq: g.sq, s: SS }; });
      camPath(cam, sm(t, 0, dur), [-4.4, 2.6, 13.2], [-4.0, 2.9, 14.4], [-6.2, 1.6, 7.4], [-5.6, 1.4, 7.4], 24); }; },
  // 22 "They walked like inchworms. Very confident inchworms."
  //   Blocking: (a) floor level: a column of socks inches across the checkered tiles from left to right, folding and stretching; (b) close on the leader, who has found a tiny pair of sunglasses.
  //   Camera: low tracking shot moving with them.
  (S, cam) => { const env = sudsPalace(S, { time: 'night', cups: 9, chair: false, h: 3, m: 2 }); const n = 30, F = sockFlock(S, n, { seed: 9 }); const hero = sockGuy(S, { col: 0x3a8ad8, cuff: 0xf2c420, pattern: 'stripes', pcol: 0xf2c420, s: SS, shades: true });
    return (t, dur) => { env.update(t + 9); const [k, lt] = seg(t, dur, [0.52]); const hx = 1.0 + t * 1.3; env.keyAt(hx - 1, 3.2, 9.5, 11, 0xcfdcff);
      F.update(t, (i, tt) => { const g = sockInch(i, tt); return { x: hx - 1.1 - i * 0.95 + Math.sin(i * 3) * 0.12, y: 0, z: 4.9 + Math.sin(i * 1.9) * 0.45, ry: Math.PI / 2, lean: g.lean, sq: g.sq, s: SS * (0.85 + (i % 4) * 0.08) }; });
      hero.at(hx, 0, 4.9, 90).update(t, 'inch', { brow: -0.5, turn: k ? -50 * sm(lt, 0.45, 0.7) : 0 });
      if (k === 0) camPath(cam, lt, [hx - 5.5, 1.5, 11.5], [hx - 4.5, 1.4, 10.8], [hx - 3.5, 0.9, 4.9], [hx - 3.0, 0.9, 4.9], 24); else camPath(cam, lt, [hx + 1.6, 1.0, 8.2], [hx + 1.9, 0.95, 7.8], [hx + 0.1, 0.75, 4.9], [hx + 0.1, 0.75, 4.9], 40); }; },
  // 23 "Each one took exactly one quarter from the change machine."
  //   Blocking: a queue of socks at the CHANGE machine; one hops up to the coin tray, comes down with a quarter balanced on its cuff and inches off; the next one goes. The tray empties coin by coin.
  //   Camera: low, three-quarter on the tray, slight push.
  (S, cam) => { const env = sudsPalace(S, { time: 'night', cups: 9, chair: false, h: 3, m: 4 }); const Q = queue(S, 9, [12.4, -4.0], [6.4, -1.2], 4); const heroes = [0, 1].map(i => ({ s: sockGuy(S, { col: [0xe8504a, 0x38a86a][i], cuff: 0xfbf3e4, s: SS }), q: quarter(S, 0.62), t0: i ? null : 0.1 }));
    const Fp = [13.3, 0, -5.4], Tp = [13.9, 2.14, -6.95], Gp = [11.6, 0, -4.9];
    return (t, dur) => { env.update(t + 12); env.keyAt(12.2, 4.2, -2.0, 13, 0xdfe6ff); heroes[1].t0 = dur * 0.5; let taken = 0; Q.update(t);
      for (const h of heroes) { const u = t - h.t0; let p, ry = 20, mode = 'stand', has = u > 0.75; if (u < 0) { p = Fp; } else if (u < 0.5) { p = arc(Fp, Tp, 1.1, sm(u, 0, 0.5)); mode = 'hop'; } else if (u < 0.95) { p = Tp; ry = 20 + sm(u, 0.6, 0.9) * 150; } else if (u < 1.45) { p = arc(Tp, Gp, 0.8, sm(u, 0.95, 1.45)); ry = 170; } else { p = [Gp[0] - (u - 1.45) * 1.4, 0, Gp[2] + (u - 1.45) * 0.5]; ry = -80; mode = 'inch'; }
        h.s.at(p[0], p[1], p[2], ry).update(t, mode, { brow: has ? -0.3 : 0.2 }); if (has) taken++; const tp = h.s.top(); h.q.visible = has; h.q.position.set(tp.x, tp.y + 0.28, tp.z); h.q.rotation.y = t; }
      env.coins(1 - taken * 0.22 - 0.2);
      camPath(cam, sm(t, 0, dur), [10.4, 2.9, 0.4], [10.9, 2.7, -0.6], [13.2, 1.7, -6.4], [13.2, 1.7, -6.4], 26); }; },
  // 24 "Then they lined up at dryer nine."
  //   Blocking: a neat single file of socks, each with a quarter on its head, from the foreground to the foot of dryer nine; a faint pink glow breathes behind its glass.
  //   Camera: low, looking down the line toward the dryer, easing forward.
  (S, cam) => { const env = sudsPalace(S, { time: 'night', cups: 9, chair: false, h: 3, m: 6 }); const n = 13, Q = queue(S, n, [9.2, -5.2], [4.4, 3.6], 7); const qs = Array.from({ length: n }, () => quarter(S, 0.62));
    return (t, dur) => { env.update(t + 15); env.keyAt(6.4, 3.6, 2.5, 11, 0xdfe6ff); env.nine.glow(0.3 + Math.sin(t * 3) * 0.1); Q.update(t, (i, o) => { qs[i].position.set(o.x, o.y + 3.5 * SS + 0.02, o.z); qs[i].rotation.y = i; return o; });
      camPath(cam, sm(t, 0, dur), [4.6, 3.2, 8.6], [5.0, 2.9, 7.4], [8.0, 1.9, -5.5], [8.2, 1.9, -5.5], 24); }; },
  // 25 "The door opened by itself."
  //   Blocking: dryer nine's door creaks open on its own (anticipation shudder, then a swing with overshoot); pink light floods the floor and the waiting socks; the first sock hops up toward the opening.
  //   Camera: low angle, slow push at the porthole.
  (S, cam) => { const env = sudsPalace(S, { time: 'night', cups: 9, chair: false, h: 3, m: 7 }); const n = 10, Q = queue(S, n, [9.2, -5.2], [5.6, 1.4], 7); const qs = Array.from({ length: n }, () => quarter(S, 0.62));
    return (t, dur) => { env.update(t + 18); env.keyAt(7.4, 3.6, 0.5, 8, 0xdfe6ff); const k = hn([[0, 0], [0.25, -0.04], [0.4, -0.04], [dur * 0.85, 1]], t); env.nine.open(Math.max(k, 0) + (t < 0.4 ? Math.sin(t * 40) * 0.01 : 0)); env.nine.glow(0.3 + sm(t, 0.35, dur * 0.8) * 0.9);
      Q.update(t, (i, o, tt) => { if (i === 0) { const u = sm(tt, dur * 0.7, dur); o.y += Math.sin(u * Math.PI) * 1.0 + u * 1.9; o.z -= u * 2.0; } qs[i].position.set(o.x, o.y + 3.5 * SS + 0.02, o.z); return o; });
      camPath(cam, sm(t, 0, dur), [7.2, 2.3, 2.0], [7.8, 2.6, 0.4], [9.0, 3.1, -7.3], [9.2, 3.2, -7.3], 28); }; },
  // 26 "Pink light. And the sound of a very small party."
  //   Blocking: (a) Hank's glasses and nose over the edge of the folding table, washed pink (ooh → whoa); (b) the socks hop one by one up into the glowing porthole while tiny notes drift out of it.
  (S, cam) => { const env = sudsPalace(S, { time: 'night', cups: 9, chair: false, h: 3, m: 8 }); const H = hank(S, 'ooh', [-5.0, -1.0, -1.7], 0, 'shoe'); const n = 12, F = sockFlock(S, n, { seed: 7 }); const notes = musicNotes(S, 12, 0xff9ad0);
    return (t, dur) => { env.update(t + 21); const [k, lt] = seg(t, dur, [0.45]); env.nine.open(1); env.nine.glow(1 + Math.sin(t * 10.4) * 0.12); env.keyAt(k ? 6.5 : -2.8, k ? 3.6 : 4.4, k ? 1.5 : 4.5, k ? 6 : 15, k ? 0xdfe6ff : 0xff9ad0);
      H.setFace(t < dur * 0.25 ? 'ooh' : 'whoa'); H.pose(ps(KNEEL, { rFwd: 70, lFwd: 70, nod: -4, tilt: Math.sin(t * 2) * 3 }, look(lookAt(H, N), 0.3)));
      F.update(t, (i, tt) => { const d = tt * 2.4 - i, a = [9.2, 0, -5.2]; if (d > 1) return null; if (d > 0) { const p = arc(a, [9.2, 2.2, -7.9], 1.3, d); return { x: p[0], y: p[1], z: p[2], ry: Math.PI, s: SS * (1 - d * 0.3) }; } const back = Math.min(8, -d); return { x: 9.2 - back * 0.42, y: Math.abs(Math.sin(tt * 6 + i)) * 0.15, z: -5.2 + back * 0.72, ry: Math.PI + 0.5, s: SS }; });
      notes.update(t, new THREE.Vector3(N[0], N[1], N[2] + 0.4), 1, { up: 2.6, spread: 2.0, size: 0.5 });
      if (k === 0) camPath(cam, lt, [-4.6, 3.9, 6.4], [-4.8, 3.85, 5.6], [-5.0, 3.5, -1.7], [-5.0, 3.5, -1.7], 36); else camPath(cam, lt, [5.8, 3.4, 4.6], [6.4, 3.2, 3.2], [8.8, 2.7, -7], [9.0, 2.7, -7], 26); }; },
  // 27 "I looked inside."
  //   Blocking: from INSIDE dryer nine: the round opening frames Hank's face as it comes in close, pink light on his glasses (gasp). Camera: locked inside the drum, tiny push.
  (S, cam) => { const env = sudsPalace(S, { time: 'night', cups: 9, chair: false, h: 3, m: 9 }); const H = hank(S, 'ooh', [N[0], -1.25, -3.6], 180, 'shoe');
    return (t, dur) => { env.update(t + 24); env.nine.open(1); env.nine.glow(1); env.nine.light.intensity = 9; H.root.position.z = -3.6 - hn([[0, 0], [dur * 0.6, 0.9]], t); H.setFace(t < dur * 0.45 ? 'ooh' : 'gasp'); H.pose(ps(KNEEL, { rFwd: 76, lFwd: 76, rUp: 14, lUp: 14, tilt: Math.sin(t * 3) * 2 }));
      S.userData.handheld = false; camPath(cam, sm(t, 0, dur), [N[0], 3.45, -9.55], [N[0], 3.45, -9.2], [N[0], 3.5, -4.4], [N[0], 3.5, -4.4], 18); }; },
];
