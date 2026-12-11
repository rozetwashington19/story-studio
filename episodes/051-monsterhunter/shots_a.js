// Episode 051 (My Mom Caught 99 Monsters) — lines 2–36: the rule, Monty + his trap, the bow, the mayor, the swamp, the hundredth monster.
import * as THREE from 'three';
import { idle, walk, run, D, camPath as C, seg, hit, talk, lookAt, anticipate, POSES, monster, dust44, burst44, trap51, cupcake51, bow51, barrel51, net51, bush51, teacup51, slippers51, spool51, bridge51 } from '../../engine/kit.js';
import { monty, mom, mk, ps, ramp, sm, lerp, lerp3, place, faceCam, hd, hw, hn, sml, shake, look, face, V, V3, hold, FLAIL, TEA, YARD, SWAMP, KIT, bog, caught, MAYOR, NETGUY, BARREL, crowdP, B51, K51, KT51 } from './common.js';

export const MON2 = [0, 0, -12];                       // where the monster stands once it has stepped out of the trees
export const HANG = [2, 24.6, -1];                     // Monty's boot when he dangles in front of its mouth
export const MOMP = [-7, 0, 10], MONP = [3, 0, 5];     // Mom's + Monty's marks for the stand-off
const TR = B51.trap, PINK = 0xff5aa8;
// the big trap in the swamp: crate ×3 + the giant cupcake
export const bigTrap = (S) => { const T = trap51(S, 3); T.g.position.set(...K51.trap); const K = cupcake51(S, 3); K.position.set(K51.trap[0], 0.2, K51.trap[2]); T.rope.visible = false; return { T, K }; };
export const hideBush = (S) => { const b = bush51(S, 1.5, 0x2a5a40); b.position.set(K51.hide[0], 0, K51.hide[2]); return b; };
const HIDE = [K51.hide[0], 0, K51.hide[2] - 1.7];
// Monty hanging upside down by one boot (feet at p): x-rotation π, facing ry
export const hang = (A, p, ry = 0, sw = 0) => { A.root.rotation.order = 'YXZ'; A.root.position.set(p[0], p[1], p[2]); A.root.rotation.set(Math.PI + sw, ry * D, 0); if (A.blob) A.blob.visible = false; };

export const SHOTS_A = [
  // 2 — Every swamp town hires a monster hunter.
  //   Blocking: golden hour in Bogside. Monty stands in front of his porch under the MONTY · MONSTER HUNTER sign, already snapping his fists to his hips and lifting his chin (frame 0), hat brim catching the sun.
  //   Camera: low hero angle from the deck, craning up toward the sign (lens 24).
  (S, cam) => { const E = YARD(S, cam, 'golden'); const A = monty(S, 'smug', [-4, 0, -1.5], 8);
    return (t, d) => { E.update(t, cam); A.pose(ps(idle(t), hit([[0, { rUp: 40, lUp: 40 }], [0.3, POSES.hips], [d * 0.6, POSES.hips], [d * 0.85, { ...POSES.hips, rUp: 60, rFwd: 40 }]], t), { nod: hn([[0, 6], [0.35, -10]], t), bob: hn([[0, -0.1], [0.3, 0.04], [0.45, 0]], t) })); face(A, t, [[0, 'smug'], [d * 0.6, 'cocky']]);
      C(cam, t / d, [-1.2, 1.3, 8.6], [-2.2, 2.0, 6.6], [-4, 5.2, -2.5], [-4, 6.3, -3.5], 24); }; },
  // 3 — The one in Mudville has a giant net. He's been swallowed twice.
  //   Blocking: dusk swamp. (a) Mudville's huge hunter swings a giant net at nothing while a purple monster three times his size rises behind him. (b) it pops him in like a snack — only the net sticks out of its mouth; it burps.
  //   Camera: (a) medium from the front, tilting up as the monster rises (lens 24); (b) closer on the monster, small shake on the gulp (lens 28).
  (S, cam) => { const E = SWAMP(S, cam, { time: 'dusk', bridge: false }); const A = mk(S, NETGUY, 'netguy', 'cocky', [0, 0, 4], 0, 1.12); const N = net51(S, 1.3); const m = monster(S, { name: 'gulper', col: 0x8a5ad8, belly: 0xd8c0ff, size: 3.4, eyes: 2, seed: 3, spots: true }); m.root.rotation.y = 0;
    return (t, d) => { E.update(t, cam); const [k, p] = seg(t, d, [0.52]); const rise = hn([[0.1, -14], [d * 0.42, 0]], t); m.root.position.set(0, rise, -4.5); m.look(V(0, 4, 4)); m.animate(t, k ? 'bounce' : 'idle');
      const gone = k === 1; A.root.visible = !gone; A.pose(ps(idle(t), { rFwd: 70 + Math.sin(t * 7) * 40, lFwd: 60 + Math.sin(t * 7) * 40, bodyTurn: Math.sin(t * 7) * 18, lean: 6 })); face(A, t, [[0, 'cocky'], [d * 0.4, 'whoa']]);
      if (!gone) { N.position.set(2.6, 3.0 + Math.sin(t * 7) * 0.6, 4.6); N.rotation.set(-0.2 + Math.sin(t * 7) * 0.4, 0, -0.5 + Math.sin(t * 7) * 0.3); } else { N.position.set(1.2, 6.2 + Math.abs(Math.sin(t * 9.6)) * 1.5, -0.4); N.rotation.set(1.25, 0, 0.3); }
      if (k === 0) C(cam, p, [4.5, 3.0, 22], [3.6, 3.4, 20], [0, 5.5, 2], [0, 8.0, 0], 24); else { C(cam, p, [4, 5, 21], [3.2, 5.6, 19], [0, 8.2, -2], [0, 8.0, -2], 26); shake(cam, t, d * 0.52, 1.2, 0.4); } }; },
  // 4 — The one in Fenwick hides in a barrel till sunrise.
  //   Blocking: night swamp. A barrel on the mud; the lid lifts a crack and two goggled eyes peek out, shaking, then it slams shut as an orange one-eyed monster sitting right behind it leans over and knocks on the lid.
  //   Camera: low medium, slow push on the barrel (lens 28).
  (S, cam) => { const E = SWAMP(S, cam, { bridge: false }); const Bl = barrel51(S, 1.15); Bl.g.position.set(0, 0, 4); const A = mk(S, BARREL, 'barrelguy', 'terror', [0, -1.55, 4], 10, 0.9); const m = monster(S, { name: 'knocker', col: 0xf08a30, belly: 0xffe0b0, size: 2.2, eyes: 1, seed: 5 }); m.root.position.set(4.6, 0, 0.5); m.root.rotation.y = -30 * D;
    return (t, d) => { E.update(t, cam); const up = t < d * 0.55 ? hn([[0.1, 0], [0.45, 1]], t) : 1 - sm(t, d * 0.55, d * 0.62); Bl.lid.position.set(0, 3.26 + up * 1.15, 0); Bl.lid.rotation.x = -up * 0.25; A.root.position.y = -1.55 + up * 0.95 + Math.sin(t * 40) * 0.02; A.pose({ rUp: 0, lUp: 0, turn: Math.sin(t * 5) * 20 * up });
      m.look(V(0, 4, 4)); m.animate(t, 'idle'); const kn = t > d * 0.62 ? Math.abs(Math.sin((t - d * 0.62) * 13)) : 0; m.arms[0].rotation.set(0, 0, -1.9 + kn * 0.5); m.body.rotation.z = 0.22;
      C(cam, t / d, [-2.6, 2.4, 13.5], [-1.8, 2.8, 11.5], [1.2, 3.4, 3], [1.2, 3.6, 3], 28); }; },
  // 5 — I'm Monty. I've caught ninety-nine monsters.
  //   Blocking: (a) 3/4 close-up of Monty under his hat, thumb at his own chest, smug → cheese. (b) he flings an arm at the MONSTERS CAUGHT · 99 board behind him.
  //   Camera: (a) push on his face (lens 36); (b) low two-shot Monty + board, tilt to the 99 (lens 26).
  (S, cam) => { const E = YARD(S, cam, 'golden'); const A = monty(S, 'smug', [5.6, 0, -1.5], 10);
    return (t, d) => { E.update(t, cam); const [k, p] = seg(t, d, [0.45]); A.pose(ps(idle(t), k === 0 ? hit([[0, {}], [0.25, { rFwd: 120, rUp: -30 }]], t) : hit([[d * 0.45, { rFwd: 120, rUp: -30 }], [d * 0.45 + 0.3, { lUp: 115, lFwd: -10, bodyTurn: 16 }]], t), talk(t, 0.5))); face(A, t, [[0, 'smug'], [d * 0.45, 'cheese']]);
      if (k === 0) faceCam(cam, p, hd(A), 10, { dist: 6.4, lens: 36, side: 1.2 }); else C(cam, p, [6.0, 2.2, 10.5], [6.6, 2.6, 9.3], [8.2, 4.4, -3], [8.4, 4.8, -4], 26); }; },
  // 6 — With a box, a stick, and a cupcake.
  //   Blocking: the trap on the deck: crate propped on a stick, pink cupcake on a plate under it. Monty crouch-leans in from the left and presents it with both hands, then gives the stick a proud little tap (the box wobbles).
  //   Camera: low, close on the trap, sliding right to left past the cupcake (lens 28).
  (S, cam) => { const E = YARD(S, cam, 'golden'); const T = trap51(S); T.g.position.set(...TR); const K = cupcake51(S, 0.9); K.position.set(TR[0], 0.08, TR[2]); const A = monty(S, 'cheerful', [TR[0] - 4.2, 0, TR[2] + 0.4], 70);
    return (t, d) => { E.update(t, cam); const tap = d * 0.62; T.set(1 + Math.exp(-Math.max(0, t - tap) * 5) * Math.sin(Math.max(0, t - tap) * 28) * 0.08 * (t > tap ? 1 : 0)); K.rotation.y = t * 0.4;
      A.pose(ps(idle(t), { lean: 16, nod: 8 }, hit([[0, { rFwd: 30, lFwd: 30 }], [0.35, { rFwd: 78, lFwd: 70, rUp: 14, lUp: 14 }], [tap - 0.15, { rFwd: 78, lFwd: 70, rUp: 14, lUp: 14 }], [tap, { rFwd: 96, lFwd: 40, rUp: -6 }], [tap + 0.3, { rFwd: 70, lFwd: 40 }]], t), look(lookAt(A, [TR[0], 1, TR[2]]), 0.5))); face(A, t, [[0, 'cheerful'], [tap, 'proud']]);
      C(cam, t / d, [TR[0] + 4.6, 2.6, TR[2] + 9.6], [TR[0] + 3.4, 2.4, TR[2] + 8.4], [TR[0] - 1.4, 2.0, TR[2]], [TR[0] - 1.6, 2.1, TR[2]], 26); }; },
  // 7 — Every night, I set the trap and go to bed.
  //   Blocking: night, lanterns lit, fireflies. Monty walks from the trap to his door, yawning, and gives the trap a lazy over-the-shoulder wave; the round bedroom window is the only dark one.
  //   Camera: wide from the deck corner over the trap (foreground) toward the cottage, drifting right (lens 24).
  (S, cam) => { const E = YARD(S, cam, 'night'); const T = trap51(S); T.g.position.set(...TR); const K = cupcake51(S, 0.9); K.position.set(TR[0], 0.08, TR[2]); const A = monty(S, 'drowsy', [1, 0, 1], -150);
    return (t, d) => { E.update(t, cam); const u = sm(t, 0, d); const x = lerp(2.5, -2.0, u), z = lerp(2.5, -1.6, u); place(A, x, 0, z, -128); A.pose(ps(walk(t, 1.25, 26), hit([[d * 0.45, {}], [d * 0.45 + 0.3, { lUp: 140 }], [d * 0.8, { lUp: 120 }]], t), { nod: 8 })); face(A, t, [[0, 'drowsy'], [d * 0.5, 'sleepy']]);
      E.key(x - 3, 5, z - 1, 1.4, 1, 0xffd8b0); C(cam, t / d, [-8.6, 2.6, -4.6], [-8.0, 2.8, -4.2], [0, 3.2, 1.2], [-1, 3.6, 0.6], 24); }; },
  // 8 — Every morning, there's a monster in it.
  //   Blocking: misty morning. The box has dropped; beside it sits a grumpy lilac monster, tied round the middle, a pink bow on its head. Monty bursts out of his door (frame 0), skids to a stop and throws both arms up.
  //   Camera: medium wide from the right, the monster in the foreground third, Monty arriving behind; small push (lens 26).
  (S, cam) => { const E = YARD(S, cam, 'morning'); const T = trap51(S); T.g.position.set(TR[0] + 3.4, 0, TR[2] - 1.5); T.set(0); const m = caught(S, { name: 'lilac', col: 0xa890e8, belly: 0xe8dcff, size: 1.25, seed: 2 }, [TR[0], 0, TR[2]], 14); const A = monty(S, 'eager', [-3, 0, -4], 40);
    return (t, d) => { E.update(t, cam); const u = sm(t, 0, d * 0.5); place(A, lerp(-5.6, -3.2, u), 0, lerp(-4.6, 2.2, u), 60); const stop = d * 0.5; A.pose(ps(t < stop ? run(t, 1.9, 44) : idle(t), hit([[stop - 0.1, {}], [stop + 0.25, POSES.armsup], [d, POSES.armsup]], t), t > stop ? { bob: Math.abs(Math.sin((t - stop) * 9)) * 0.25, lean: -6 } : {})); face(A, t, [[0, 'eager'], [stop, 'gleeful']]);
      m.tied(t); m.look(V(-2, 4, 2)); C(cam, t / d, [9.5, 2.6, 13.5], [8.6, 2.8, 12.4], [1.0, 2.8, 2], [0.8, 3.0, 2], 26); }; },
  // 9 — Tied up. With a pink bow.
  //   Blocking: the lilac monster, close: three neat rope rings, stubby arms pinned, eyes rolling up to the big pink bow on its own head. It huffs.
  //   Camera: tight tilt up from the ropes to the bow (lens 36).
  (S, cam) => { const E = YARD(S, cam, 'morning'); const m = caught(S, { name: 'lilac', col: 0xa890e8, belly: 0xe8dcff, size: 1.25, seed: 2 }, [TR[0], 0, TR[2]], 8);
    return (t, d) => { E.update(t, cam); m.tied(t); m.look(V(TR[0], 9, TR[2] + 2)); m.body.scale.y = 1 + hn([[d * 0.55, 0], [d * 0.7, 0.07], [d * 0.9, 0]], t); m.bow.rotation.z = Math.sin(t * 5) * 0.05;
      C(cam, t / d, [TR[0] + 1.4, 2.2, TR[2] + 7.4], [TR[0] + 1.0, 3.6, TR[2] + 6.8], [TR[0], 2.2, TR[2]], [TR[0], 4.3, TR[2]], 36); }; },
  // 10 — I've never figured out the bow.
  //   Blocking: Monty bends toward the bow, pokes it with one finger (it wobbles), straightens and scratches under his hat. The monster stares dead ahead.
  //   Camera: two-shot, Monty left, monster right, from the front; slow push (lens 28).
  (S, cam) => { const E = YARD(S, cam, 'morning'); const m = caught(S, { name: 'lilac', col: 0xa890e8, belly: 0xe8dcff, size: 1.25, seed: 2 }, [TR[0], 0, TR[2]], -6); const A = monty(S, 'confused', [TR[0] - 4.6, 0, TR[2] + 0.2], 62);
    return (t, d) => { E.update(t, cam); m.tied(t); m.look(V(TR[0] + 1, 3, 30)); const pk = d * 0.3; m.bow.rotation.z = (t > pk ? Math.exp(-(t - pk) * 4) * Math.sin((t - pk) * 22) * 0.4 : 0);
      A.pose(ps(idle(t), hit([[0, { rFwd: 60, rUp: 10, lean: 14 }], [pk, { rFwd: 100, rUp: 24, lean: 18 }], [pk + 0.3, { rFwd: 40, lean: 4 }], [d * 0.7, { rUp: 150, rFwd: 20, tilt: 10 }]], t), look(lookAt(A, [TR[0], 5.6, TR[2]]), 0.5))); face(A, t, [[0, 'confused'], [d * 0.6, 'thinking']]);
      C(cam, t / d, [TR[0] - 1.6, 3.4, TR[2] + 16.5], [TR[0] - 1.8, 3.6, TR[2] + 15], [TR[0] - 2.2, 3.4, TR[2]], [TR[0] - 2.2, 3.6, TR[2]], 28); }; },
  // 11 — Monsters can't tie bows. No thumbs.
  //   Blocking: (a) Monty counts it out on his own raised hand, eyebrow up. (b) cut to the monster, untied arms for the gag: it lifts both stubby mitten arms, turns them over, looks at them, shrugs.
  //   Camera: (a) 3/4 close-up of Monty (lens 36); (b) close on the monster's arms + face (lens 34).
  (S, cam) => { const E = YARD(S, cam, 'morning'); const m = caught(S, { name: 'lilac', col: 0xa890e8, belly: 0xe8dcff, size: 1.25, seed: 2 }, [TR[0], 0, TR[2]], 0); m.ropes.visible = false; const A = monty(S, 'eyebrow', [TR[0] - 6, 0, TR[2] + 0.2], 30);
    return (t, d) => { E.update(t, cam); const [k, p] = seg(t, d, [0.5]); m.animate(t, 'idle'); const up = sm(t, d * 0.5, d * 0.66); m.arms.forEach((a, i) => { a.rotation.z = (i ? 1 : -1) * (0.3 + up * 1.5); a.rotation.y = Math.sin(t * 6) * 0.5 * up; }); m.look(k ? V(TR[0] + (Math.sin(t * 3) > 0 ? 3 : -3), 3.6, TR[2] + 3) : V(0, 4, 20)); m.body.position.y = 0.1 + hn([[d * 0.85, 0], [d * 0.93, 0.25], [d, 0]], t);
      A.pose(ps(idle(t), hit([[0, {}], [0.3, { rFwd: 105, rUp: 20 }]], t), talk(t, 0.5))); face(A, t, [[0, 'eyebrow'], [d * 0.3, 'unimpressed']]);
      if (k === 0) faceCam(cam, p, hd(A), 30, { dist: 6.6, lens: 36, side: -0.6 }); else C(cam, p, [TR[0] + 1.2, 3.4, TR[2] + 8.2], [TR[0] + 0.8, 3.5, TR[2] + 7.2], [TR[0], 3.2, TR[2]], [TR[0], 3.3, TR[2]], 34); }; },
  // 12 — I've also never seen one get caught.
  //   Blocking: night. The trap is set; upstairs the round window is dark. A green monster tiptoes out of the mist toward the cupcake, reaching — then looks past the camera at something (we never see what), and its eyes go wide.
  //   Camera: from behind the cupcake at deck level, the monster coming at us; slow pull back (lens 30).
  (S, cam) => { const E = YARD(S, cam, 'night'); S.userData.creep = -1; const T = trap51(S); T.g.position.set(...TR); const K = cupcake51(S, 0.9); K.position.set(TR[0], 0.08, TR[2]); const m = monster(S, { name: 'sneak', col: 0x5ac878, belly: 0xd0ffd8, size: 1.5, seed: 6, eyes: 3 }); m.root.rotation.y = 10 * D;
    return (t, d) => { E.update(t, cam); const u = sm(t, 0, d * 0.6); m.root.position.set(TR[0] - 2.6, 0, TR[2] - 9 + u * 5.2); const fr = t > d * 0.62; m.animate(fr ? 0 : t, fr ? 'scared' : 'bounce'); m.look(fr ? V(TR[0] + 2, 5, 30) : V(TR[0], 0.5, TR[2])); if (fr) { m.root.position.x += Math.sin(t * 50) * 0.04; m.eyes.forEach(e => e.scale.setScalar(1.3)); }
      E.key(TR[0], 4, TR[2] + 3, 1.0, 1, 0xcfe0ff); C(cam, t / d, [TR[0] + 6.5, 2.0, TR[2] + 5.5], [TR[0] + 7.2, 2.2, TR[2] + 6.4], [TR[0] - 0.4, 2.4, TR[2] - 2.6], [TR[0] - 0.4, 2.8, TR[2] - 2.6], 30); if (fr) shake(cam, t, d * 0.62, 0.5, 0.3); }; },
  // 13 — Mom says I'm just a deep sleeper.
  //   Blocking: Mom's kitchen, morning. Monty slumps at the round table in a huge yawn-and-stretch; Mom, small, in her pink robe, shuffles in from the stove with her teacup and pats the table by him.
  //   Camera: wide from the front right, sliding left (lens 24) — the knitting basket with the pink ribbon sits in the foreground corner (plant).
  (S, cam) => { const E = KIT(S, cam); const A = monty(S, 'sleepy', [-2.6, 0, 1.2], 14); const Mo = mom(S, 'happy', [3, 0, -1], -30); const cup = teacup51(S, 0.85);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), hit([[0, { rUp: 60, lUp: 60 }], [0.5, { rUp: 150, lUp: 150, lean: -10, nod: -16 }], [d * 0.7, { rUp: 150, lUp: 150, lean: -10, nod: -16 }], [d * 0.95, { rUp: 20, lUp: 20 }]], t))); face(A, t, [[0, 'sleepy'], [d * 0.7, 'drowsy']]);
      const u = sm(t, 0, d * 0.7); place(Mo, lerp(4.6, 2.6, u), 0, lerp(-3.4, 0.6, u), -40); Mo.pose(ps(t < d * 0.7 ? walk(t, 1.0, 16) : idle(t), TEA, look(lookAt(Mo, hd(A)), 0.6))); hold(cup, Mo, 'R', -0.3, 0, 0.2);
      C(cam, t / d, [2.0, 4.6, 13.6], [1.2, 4.4, 12.6], [-0.4, 3.5, -1], [-0.6, 3.5, -1], 24); }; },
  // 14 — "Sleep well, dear?"
  //   Blocking: Mom close, teacup at chest height, head tilted, the sweetest smile in the swamp; a tiny sip at the end.
  //   Camera: 3/4 close-up from her right, slight push (lens 38).
  (S, cam) => { const E = KIT(S, cam); const Mo = mom(S, 'happy', [2.6, 0, 0.6], -20); const cup = teacup51(S, 0.85);
    return (t, d) => { E.update(t); Mo.pose(ps(idle(t), TEA, { tilt: hn([[0, 0], [0.3, 9]], t) }, t < d * 0.75 ? talk(t, 0.8) : { rFwd: 30, nod: 6 })); face(Mo, t, [[0, 'happy'], [d * 0.75, 'softsmile']]); hold(cup, Mo, 'R', -0.3, 0, 0.2);
      faceCam(cam, t / d, hd(Mo), -20, { dist: 6.0, lens: 38, side: 0.9, up: 0.1 }); }; },
  // 15 — Her slippers are always muddy. She gardens early.
  //   Blocking: (a) the doormat by the back door: two fluffy pink slippers caked in swamp mud, muddy prints leading in from the door. (b) Mom at the window with her tea, looking at her flower pot, perfectly innocent.
  //   Camera: (a) floor-level push along the footprints to the slippers (lens 34); (b) medium of Mom in window light (lens 32).
  (S, cam) => { const E = KIT(S, cam); const sl = slippers51(S, true); sl.position.set(KT51.mat[0] + 0.4, 0.09, KT51.mat[1] + 0.3); sl.rotation.y = 96 * D; sl.scale.setScalar(1.25); const Mo = mom(S, 'classic', [-2.6, 0, -5.4], -40); const cup = teacup51(S, 0.85);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.55]); Mo.pose(ps(idle(t), TEA, { turn: -18 + Math.sin(t * 1.2) * 4, rFwd: 62 + hn([[d * 0.7, 0], [d * 0.85, 34]], t) })); hold(cup, Mo, 'R', -0.3, 0, 0.2);
      if (k === 0) C(cam, p, [-3.6, 0.9, 1.6], [-4.6, 0.8, 0.4], [-7.4, 0.35, -1.3], [-7.3, 0.4, -1.2], 34); else C(cam, p, [-7.4, 4.3, 0.2], [-7.0, 4.3, -0.5], [-2.7, 3.9, -5.4], [-2.7, 3.95, -5.4], 32); }; },
  // 16 — Then the mayor banged on our door.
  //   Blocking: golden hour. The mayor (top hat, gold sash) hammers on the cottage door with a fist, three bangs, hat jumping; the door sign rattles.
  //   Camera: 3/4 from behind-right of him toward the door, shaking with each bang (lens 28).
  (S, cam) => { const E = YARD(S, cam, 'golden'); const A = mk(S, MAYOR, 'mayor', 'frazzled', [-3.6, 0.3, -5.6], 172);
    return (t, d) => { E.update(t, cam); const hits = [0.12, d * 0.42, d * 0.72]; const b = hits.reduce((a, h) => a + (t > h && t < h + 0.16 ? Math.sin((t - h) / 0.16 * Math.PI) : 0), 0);
      A.pose(ps(idle(t), { rFwd: 96 + b * 24, rUp: 12, lean: 6 + b * 6, bob: b * 0.08, lFwd: 30 })); C(cam, t / d, [0.4, 3.6, 0.6], [-0.2, 3.8, 0.0], [-4, 4.4, -7.4], [-4, 4.6, -7.4], 28); hits.forEach(h => shake(cam, t, h + 0.08, 0.7, 0.25)); }; },
  // 17 — "Something huge is in Blackmoor Swamp!"
  //   Blocking: the door is open (Monty in the doorway, mid-yawn → startled); the mayor, facing us 3/4, throws both arms as wide as "huge" and points off toward the swamp.
  //   Camera: medium two-shot from the deck, mayor in front, Monty behind his shoulder; push (lens 28).
  (S, cam) => { const E = YARD(S, cam, 'golden'); const A = mk(S, MAYOR, 'mayor', 'frazzled', [-1.2, 0, -1.6], 24); const Mn = monty(S, 'drowsy', [-5.4, 0, -3.6], 44);
    return (t, d) => { E.update(t, cam); A.pose(ps(idle(t), hit([[0, { rUp: 30, lUp: 30 }], [0.3, { rUp: 125, lUp: 125 }], [d * 0.55, { rUp: 125, lUp: 125 }], [d * 0.75, { rUp: 100, rFwd: -20, lUp: 20, bodyTurn: 14 }]], t), talk(t, 1.2), { bob: Math.abs(Math.sin(t * 8)) * 0.06 })); face(A, t, [[0, 'frazzled'], [d * 0.35, 'yell'], [d * 0.8, 'frazzled']]);
      Mn.pose(ps(idle(t), look(lookAt(Mn, hd(A)), 0.7), hit([[0.4, {}], [0.65, { rUp: 30, lUp: 30, lean: -6 }]], t))); face(Mn, t, [[0, 'drowsy'], [0.5, 'whoa']]);
      C(cam, t / d, [1.6, 3.8, 8.4], [1.0, 4.0, 7.0], [-2.2, 4.2, -2], [-2.2, 4.3, -2], 28); }; },
  // 18 — "It ate the bridge, Monty. The whole bridge."
  //   Blocking: (a) cutaway: dusk at Blackmoor — two bridge stubs, nothing between them, one last plank dropping into the water; a giant bite-shaped gap. (b) the mayor, close, hat in both hands, wringing it.
  //   Camera: (a) wide along the missing span, drifting toward the gap (lens 22); (b) 3/4 close-up (lens 36).
  (S, cam) => { const E = SWAMP(S, cam, { time: 'dusk' }); const [bx, , bz] = K51.bridge; const pl = bridge51(S, 2.2); const sp = dust44(S, 10, 0xbfd8e8); const A = mk(S, MAYOR, 'mayor', 'frazzled', [-60, 0, 14], 10); const L = new THREE.PointLight(0xffd8b0, 60, 30, 1.5); L.position.set(-58, 6, 21); S.add(L); E.key(bx - 12, 8, bz + 10, 30, 1, 0xffc8a0).distance = 70; E.key(bx + 10, 7, bz + 8, 22, 2, 0xffb0a0).distance = 70;
    return (t, d) => { E.update(t, cam); const [k, p] = seg(t, d, [0.5]); const f = sm(t, 0.15, d * 0.4); pl.position.set(bx - 7, 1.3 - f * f * 3.2, bz); pl.rotation.set(0, 0, -0.3 - f * 1.4); pl.visible = f < 0.98; sp(t, [bx - 6.4, 0.2, bz], d * 0.36, 2.4, 1.4);
      A.pose(ps(idle(t), { rFwd: 70, lFwd: 70, rUp: -18, lUp: -18, nod: 6 }, talk(t, 1.1))); face(A, t, [[0, 'frazzled'], [d * 0.8, 'weepy']]);
      if (k === 0) C(cam, p, [bx - 20, 4.0, bz + 15], [bx - 17, 4.4, bz + 13], [bx, 2.0, bz], [bx + 1, 2.2, bz], 22); else faceCam(cam, p, hd(A), 10, { dist: 6.6, lens: 36, side: 0.8 }); }; },
  // 19 — "Catch it by sunrise, or the town has to move."
  //   Blocking: (a) the mayor jabs a finger at Monty's chest badge; behind them three townsfolk wait on the boardwalk with suitcases-in-hand poses, already leaving. (b) Monty, close: gulp → jaw set.
  //   Camera: (a) wide from the right with the neighbours deep in frame (lens 24); (b) push on Monty (lens 36).
  (S, cam) => { const E = YARD(S, cam, 'golden'); const A = mk(S, MAYOR, 'mayor', 'stern', [-0.6, 0, 0.4], -76); const Mn = monty(S, 'nervous', [-5.4, 0, 0.9], 84); const X = [0, 1, 2].map(i => mk(S, crowdP(i + 2), 'town' + i, ['worried', 'frown', 'nervous'][i], [8 + i * 4.6, 0, -4 + i * 1.2], -60 - i * 8));
    return (t, d) => { E.update(t, cam); const [k, p] = seg(t, d, [0.56]); A.pose(ps(idle(t), hit([[0, { rFwd: 40 }], [0.25, { rFwd: 95 }], [0.5, { rFwd: 80 }], [0.7, { rFwd: 98 }]], t), talk(t, 1), { lean: 8 })); X.forEach((x, i) => x.pose(ps(idle(t, 1, i), { rFwd: 16, rUp: -4, nod: 6, turn: Math.sin(t * 1.4 + i) * 12 })));
      Mn.pose(ps(idle(t), look(lookAt(Mn, hd(A)), 0.6), { lean: -5 + hn([[d * 0.6, 0], [d * 0.8, 9]], t), bob: hn([[d * 0.56, 0], [d * 0.66, -0.08], [d * 0.78, 0.03]], t) })); face(Mn, t, [[0, 'nervous'], [d * 0.6, 'wince'], [d * 0.8, 'determined']]);
      if (k === 0) C(cam, p, [-9.6, 3.6, 13.5], [-8.6, 3.8, 12.5], [1.5, 3.8, 0], [1.8, 3.9, 0], 22); else faceCam(cam, p, hd(Mn), 84, { dist: 6.2, lens: 36, side: -1.6, push: 1.0 }); }; },
  // 20 — So I baked my biggest cupcake.
  //   Blocking: Mom's kitchen, evening, oven glowing. A cupcake the size of a barrel sits on the table; Monty, behind it, sprinkles from high up with a flourish. In the armchair Mom knits with pink ribbon and glances over her glasses.
  //   Camera: low from the table edge, pushing toward the cupcake with Monty above it (lens 26).
  (S, cam) => { const E = KIT(S, cam, 'evening'); const K = cupcake51(S, 2.2); K.position.set(-0.6, KT51.top + 0.05, -2.3); const A = monty(S, 'determined', [3.9, 0, -3.6], -52); const Mo = mom(S, 'classic', [KT51.chair[0] - 0.2, 0, KT51.chair[1] + 0.2], -38); Mo.root.position.y = 1.6 * 0.88 - 1.5 * 0.88 + 0.1; const sp = spool51(S, 0.8); const bs = burst44(S, 26, 0xffe070);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), hit([[0, { rFwd: 60 }], [0.35, { rFwd: 130, rUp: 10 }], [d, { rFwd: 130, rUp: 10 }]], t), { nod: 14, bob: Math.sin(t * 16) * 0.03 })); face(A, t, [[0, 'determined'], [d * 0.6, 'proud']]); bs(t, [0.6, 6.4, -2.6], 0.4, { speed: 3, size: 0.3, life: 1.2, grav: 14 });
      Mo.pose(ps(idle(t), { rLeg: 90, lLeg: 90, rFwd: 55 + Math.sin(t * 9) * 8, lFwd: 55 - Math.sin(t * 9) * 8, rUp: -14, lUp: -14 }, look(lookAt(Mo, [0, 5, -3]), hn([[d * 0.4, 0], [d * 0.6, 0.8]], t)))); face(Mo, t, [[0, 'classic'], [d * 0.55, 'eyebrow']]); hold(sp, Mo, 'L', -0.4, 0, 0.2);
      C(cam, t / d, [-3.2, 3.6, 8.4], [-2.4, 3.9, 7.0], [1.4, 4.2, -3], [1.4, 4.4, -3.2], 24); }; },
  // 21 — I built my biggest box.
  //   Blocking: dusk on the deck. A crate three times the usual size, propped on a pole; Monty, tiny next to it, hammers the last nail (two hits) and steps back, fists on hips.
  //   Camera: low angle looking up the crate with Monty at its foot — scale; crane up a little (lens 22).
  (S, cam) => { const E = YARD(S, cam, 'golden'); const T = trap51(S, 3); T.g.position.set(3, 0, 1); T.rope.visible = false; const A = monty(S, 'determined', [-3.4, 0, 5.2], 55);
    return (t, d) => { E.update(t, cam); const hs = [d * 0.22, d * 0.5]; const b = hs.reduce((a, h) => a + (t > h - 0.12 && t < h + 0.1 ? Math.sin((t - h + 0.12) / 0.22 * Math.PI) : 0), 0);
      A.pose(ps(idle(t), t < d * 0.68 ? { rFwd: 110 - b * 50, rUp: 6, lean: 8 } : hit([[d * 0.68, { rFwd: 60 }], [d * 0.9, POSES.hips]], t))); face(A, t, [[0, 'determined'], [d * 0.7, 'proud']]); T.set(1 + b * 0.02);
      C(cam, t / d, [-9.5, 1.4, 17], [-8.6, 1.8, 15.6], [0.2, 3.6, 2], [0.4, 4.2, 2], 22); hs.forEach(h => shake(cam, t, h, 0.4, 0.2)); }; },
  // 22 — And for the first time ever, I stayed awake.
  //   Blocking: Blackmoor Swamp, night, the giant moon. (a) wide: the big trap with the giant cupcake in a clearing among cypress trunks as thick as houses; a bush on the left has a cowboy hat. (b) the bush, close: Monty's head pops up, eyes like saucers, a thermos cup at his lips.
  //   Camera: (a) crane down from the canopy to the clearing (lens 22); (b) push on his face over the leaves (lens 36).
  (S, cam) => { const E = SWAMP(S, cam, { legs: true }); bigTrap(S); hideBush(S); const A = monty(S, 'bugeyes', HIDE, 12); const cup = teacup51(S, 0.8);
    return (t, d) => { E.update(t, cam); const [k, p] = seg(t, d, [0.5]); const up = k ? hn([[d * 0.5, -2.2], [d * 0.5 + 0.3, 0]], t) : -1.2; A.root.position.y = up; A.pose(ps(idle(t), { rFwd: 70 + hn([[d * 0.72, 0], [d * 0.82, 40]], t), rUp: -6, turn: Math.sin(t * 3.2) * 16 })); face(A, t, [[0, 'bugeyes'], [d * 0.8, 'exhausted']]); hold(cup, A, 'R', -0.3, 0, 0.2);
      if (k === 0) C(cam, p, [9, 15, 27], [7, 6, 23], [-1, 8, -8], [-2, 3.2, -2], 22); else C(cam, p, [-6.4, 4.4, 11.2], [-6.8, 4.5, 10.2], [-8, 4.3, 3.4], [-8, 4.4, 3.4], 36); }; },
  // 23 — My plan was simple. Hide, and yell "Gotcha."
  //   Blocking: (a) Monty, in the bush, whispers the plan to himself: one finger up, then a tiny silent "gotcha" grab with both hands. (b) the trap waiting in the moonlight, cupcake glowing pink — the rope from the pole runs straight to his bush.
  //   Camera: (a) 3/4 close-up (lens 38); (b) low drift across the trap toward the bush (lens 26).
  (S, cam) => { const E = SWAMP(S, cam, { legs: true }); const { T } = bigTrap(S); hideBush(S); const A = monty(S, 'sly', HIDE, 12); const kl = new THREE.PointLight(PINK, 14, 14, 1.6); kl.position.set(0, 3, -1.6); S.add(kl);
    return (t, d) => { E.update(t, cam); const [k, p] = seg(t, d, [0.6]); A.pose(ps(idle(t), hit([[0, { rFwd: 40 }], [0.3, { rFwd: 125, rUp: 6 }], [d * 0.36, { rFwd: 125, rUp: 6 }], [d * 0.46, { rFwd: 95, lFwd: 95, rUp: -24, lUp: -24, lean: 12 }], [d * 0.6, { rFwd: 60, lFwd: 60 }]], t), talk(t, 0.5))); face(A, t, [[0, 'sly'], [d * 0.4, 'mischief']]);
      if (k === 0) faceCam(cam, p, hd(A), 12, { dist: 6.4, lens: 38, side: 1.0, up: 0.3 }); else C(cam, p, [10, 2.0, 13], [8, 2.2, 12.4], [0, 3.0, -4], [-1.5, 3.0, -3], 24); }; },
  // 24 — The swamp is very loud at night.
  //   Blocking: the whole swamp: mist over black water, teal mushrooms pulsing, fireflies, trunks vanishing up into the dark; Monty's bush and the trap are specks in the clearing. Three frogs hop in the foreground.
  //   Camera: very wide, high, slow descent (lens 20) — a scale shot.
  (S, cam) => { const E = SWAMP(S, cam, { legs: true }); bigTrap(S); hideBush(S); const A = monty(S, 'nervous', HIDE, 12); A.root.position.y = -0.4;
    return (t, d) => { E.update(t, cam); A.pose(ps(idle(t), { turn: Math.sin(t * 4) * 30 })); C(cam, t / d, [-30, 20, 46], [-27, 16, 43], [0, 13, -12], [0, 12, -12], 20); }; },
  // 25 — Something burped. It wasn't me.
  //   Blocking: Monty close in his bush. A burp rolls through the swamp: the leaves shake, his hat hops. He looks down at his own stomach, shakes his head, and slowly looks up.
  //   Camera: close-up from the front, jolt on the burp, then a slow push (lens 38).
  (S, cam) => { const E = SWAMP(S, cam, { legs: true }); const b = hideBush(S); const A = monty(S, 'suspicious', HIDE, 6);
    return (t, d) => { E.update(t, cam); const bp = d * 0.14; const j = t > bp ? Math.exp(-(t - bp) * 5) * Math.sin((t - bp) * 30) : 0; b.rotation.z = j * 0.05; A.root.position.y = Math.abs(j) * 0.22;
      A.pose(ps(idle(t), { nod: hn([[bp + 0.1, 0], [d * 0.4, 24], [d * 0.62, 24], [d * 0.85, -16]], t), turn: t > d * 0.44 && t < d * 0.64 ? Math.sin((t - d * 0.44) * 16) * 12 : 0 })); face(A, t, [[0, 'suspicious'], [bp, 'whoa'], [d * 0.4, 'confused'], [d * 0.8, 'nervous']]);
      faceCam(cam, t / d, hd(A), 6, { dist: 6.6, lens: 38, side: 0.6, up: 0.35, push: 1.0 }); shake(cam, t, bp, 1.0, 0.5); }; },
  // 26 — Then two trees took a step.
  //   Blocking: ground level in the clearing: a wall of mossy trunks. The left one lifts out of the mud and comes down a little closer (boom, mud, the trap jumps); then the right one.
  //   Camera: low and locked off between trap and trunks, shaking on each footfall; the body above is out of frame (lens 24).
  (S, cam) => { const E = SWAMP(S, cam); const { T, K } = bigTrap(S); const m = bog(S); m.body.visible = false; const du = [dust44(S, 16, 0x8a8a70), dust44(S, 16, 0x8a8a70)]; S.userData.creep = 0; E.key(0, 2.5, -12, 5, 1, 0x9affe0); E.key(0, 7, -16, 4, 2, 0xcfe0ff);
    return (t, d) => { E.update(t, cam); const a = ramp(t, d * 0.06, d * 0.42), b = ramp(t, d * 0.5, d * 0.88); m.set({}); m.step(0, a); m.step(1, b); m.legs[0].position.z = sm(t, d * 0.06, d * 0.42) * 2.2; m.legs[1].position.z = sm(t, d * 0.5, d * 0.88) * 2.2;
      const h0 = d * 0.42, h1 = d * 0.88; du[0](t, [-6, 0.4, -19], h0, 5, 2.4); du[1](t, [6, 0.4, -19], h1, 5, 2.4); const j = [h0, h1].reduce((s, h) => s + (t > h ? Math.exp(-(t - h) * 7) * Math.sin((t - h) * 30) : 0), 0); T.g.position.y = Math.abs(j) * 0.25; K.position.y = 0.2 + Math.abs(j) * 0.4;
      C(cam, t / d, [2.0, 1.3, -8.6], [1.6, 1.5, -9.2], [0, 4.4, -20], [0, 4.8, -20], 24); shake(cam, t, h0, 1.6, 0.5); shake(cam, t, h1, 1.6, 0.5); }; },
  // 27 — They weren't trees. They were legs.
  //   Blocking: the camera climbs the two trunks — knees, a mossy belly, hanging arms — and reaches the face just as two enormous yellow eyes open and look straight down.
  //   Camera: steep tilt up from the mud to the eyes (lens 20), ending low under the chin.
  (S, cam) => { const E = SWAMP(S, cam); const m = bog(S); S.userData.creep = 0;
    return (t, d) => { E.update(t, cam); m.set({ lids: 1 - sm(t, d * 0.55, d * 0.72), brow: 0.6, lean: 0.12, bob: Math.sin(t * 1.6) * 0.15 }); m.rest('R', t); m.rest('L', t); m.look(V(0, 2, 6));
      C(cam, t / d, [1.5, 1.6, 4], [1.0, 2.4, 6], [0, 5, -22], [0, 26, -17], 20); }; },
  // 28 — It was the size of a church.
  //   Blocking: far wide, side on: the whole monster against the giant moon, antlers in the stars; Monty's bush is a dot by its toes and its shadow lies right across him.
  //   Camera: lens 18, low horizon, slow drift (scale shot).
  (S, cam) => { const E = SWAMP(S, cam, { moonAt: [20, 120, -330] }); const m = bog(S); bigTrap(S); hideBush(S); const A = monty(S, 'terror', HIDE, 12);
    return (t, d) => { E.update(t, cam); m.set({ brow: 0.6, lean: 0.1, bob: Math.sin(t * 1.6) * 0.15 }); m.rest('R', t); m.rest('L', t); m.look(V(-8, 3, 4)); A.pose(ps(idle(t), { nod: -30 }));
      C(cam, t / d, [-24, 2.4, 52], [-22, 2.6, 50], [-2, 17, -16], [-2, 17.4, -16], 18); }; },
  // 29 — It sniffed my box. It sniffed my cupcake.
  //   Blocking: the monster folds at the hips until its face fills the clearing: one long sniff at the crate (the crate slides toward its face), then its eyes drop to the cupcake and it sniffs again (frosting ripples). Monty's hat trembles in the bottom corner.
  //   Camera: at Monty's height in the bush, looking up past the trap into the huge face; slow push (lens 22).
  (S, cam) => { const E = SWAMP(S, cam); const m = bog(S); const { T, K } = bigTrap(S); hideBush(S); const A = monty(S, 'terror', HIDE, 150); S.userData.creep = 0;
    return (t, d) => { E.update(t, cam); const ln = sml([[0, 0.3], [d * 0.22, 0.86], [d, 0.9]], t); const s1 = Math.max(0, Math.sin(ramp(t, d * 0.2, d * 0.45) * Math.PI)), s2 = Math.max(0, Math.sin(ramp(t, d * 0.58, d * 0.86) * Math.PI));
      m.set({ lean: ln, brow: -0.2 + s1 * 0.3, bob: -(s1 + s2) * 0.5, squash: -(s1 + s2) * 0.5 }); m.rest('R', t); m.rest('L', t); m.look(t < d * 0.5 ? V(0, 5, -4) : V(0, 0.5, -3)); T.g.position.z = K51.trap[2] - s1 * 0.7; K.scale.setScalar(3 * (1 + s2 * 0.06)); K.position.z = K51.trap[2] - s2 * 0.25;
      A.pose(ps(idle(t), { nod: -26, bob: Math.sin(t * 38) * 0.03 })); C(cam, t / d, [-4.5, 2.2, 9.5], [-3.8, 2.6, 8.4], [0, 8.5, -8], [0, 8.0, -8], 22); }; },
  // 30 — It ate the box.
  //   Blocking: one hand the size of a car closes on the crate, lifts it, and posts it into its mouth like a cracker. One crunch; splinters.
  //   Camera: medium wide from the right, tilting up with the crate to the mouth (lens 22).
  (S, cam) => { const E = SWAMP(S, cam); const m = bog(S); const { T, K } = bigTrap(S); const sp = burst44(S, 40, 0xd8b070); S.userData.creep = 0;
    return (t, d) => { E.update(t, cam); const g0 = d * 0.3, e0 = d * 0.72; const u = sm(t, 0, g0), v = sm(t, g0, e0); m.set({ lean: lerp(0.8, 0.22, v), jaw: hn([[g0, 0], [e0 - 0.1, 1], [e0 + 0.08, 0], [e0 + 0.22, 0.35], [e0 + 0.34, 0]], t), brow: 0.3, cheeks: t > e0 ? 1 : 0.01 }); m.rest('R', t);
      const from = V(K51.trap[0], 6, K51.trap[2]); const mo = m.mouth(); const tg = t < g0 ? V(8, 16, 0).lerp(from, u) : from.clone().lerp(V(mo.x, mo.y + 1, mo.z + 3.5), v); m.reach('L', tg, 1); m.grip('L', t > g0 ? 1 : 0); m.look(tg);
      const held = t > g0; T.piv.visible = T.stick.visible = !held || t < e0; if (held && t < e0) { const h = m.hand('L'); T.g.position.set(h.x, h.y - 3.2 + 0.5, h.z + 1); T.set(0); T.g.scale.setScalar(3 * (1 - ramp(t, e0 - 0.15, e0) * 0.7)); T.stick.visible = false; T.plate.visible = false; }
      sp(t, [mo.x, mo.y, mo.z + 1.5], e0, { speed: 14, size: 0.9, life: 0.7 }); C(cam, t / d, [13, 3.4, 15], [12, 5, 14], [0, 6, -6], [0, 15, -12], 22); shake(cam, t, e0, 1.2, 0.35); }; },
  // 31 — Then it ate the stick.
  //   Blocking: the face, close: it holds the prop pole between two fingers like a toothpick, considers it, and eats that too — two small crunches, eyes half shut.
  //   Camera: close on the mouth and hand, slight push (lens 28).
  (S, cam) => { const E = SWAMP(S, cam); const m = bog(S); const st = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 5.7, 6), new THREE.MeshStandardMaterial({ color: 0x8a6a3a, emissive: 0x4a3418 })); S.add(st); S.userData.creep = 0;
    return (t, d) => { E.update(t, cam); const e0 = d * 0.5; const mo0 = V(0, 18.6, -14.4 + 12); const v = sm(t, 0.05, e0); const tg = V(6, 17, 0).lerp(V(1.6, 18.6, -11), v);
      m.set({ lean: 0.2, lids: 0.35, brow: -0.1, jaw: hn([[e0 - 0.25, 0], [e0 - 0.05, 0.7], [e0 + 0.08, 0], [e0 + 0.2, 0.25], [e0 + 0.3, 0], [e0 + 0.42, 0.2], [e0 + 0.5, 0]], t), cheeks: t > e0 ? 0.7 : 0.01 }); m.rest('R', t); m.reach('L', tg, 1); m.grip('L', 1); const h = m.hand('L'); st.position.set(h.x - 1.6, h.y + 1.6, h.z + 1.8); st.rotation.z = 0.3; st.visible = t < e0; m.look(h);
      C(cam, t / d, [7, 15, 13], [6, 15.6, 11.5], [0.8, 19, -13], [0.8, 19.3, -13], 26); shake(cam, t, e0, 0.6, 0.25); }; },
  // 32 — It left the cupcake. Rude.
  //   Blocking: the cupcake alone on its plate in the churned mud, untouched, a huge mossy foot stepping right past it. Monty's head rises out of the bush behind it, deeply offended.
  //   Camera: low close-up on the cupcake, Monty soft behind it; rack to his face on "Rude" (lens 32).
  (S, cam) => { const E = SWAMP(S, cam, { shrooms: false }); const K = cupcake51(S, 3); K.position.set(0, 0.2, 2); const b = bush51(S, 1.5, 0x2a5a40); b.position.set(-4.4, 0, -4); const A = monty(S, 'appalled', [-4.4, -2.4, -5.6], 20); const m = bog(S, [9, 0, -16]); m.arms.forEach(a => { a.sh.visible = false; });
    return (t, d) => { E.update(t, cam); m.set({}); m.step(0, ramp(t, 0, d * 0.6)); A.root.position.y = hn([[d * 0.2, -2.4], [d * 0.45, -0.3]], t); A.pose(ps(idle(t), hit([[d * 0.5, {}], [d * 0.75, { rFwd: 80, rUp: 30 }]], t))); face(A, t, [[0, 'appalled'], [d * 0.6, 'scold']]);
      const fz = sm(t, d * 0.45, d * 0.75); C(cam, t / d, [2.6, 1.6, 9.2], [2.0, 1.9, 8.4], lerp3([0, 2, 2], [-4.4, 4.2, -5.6], fz), lerp3([0, 2, 2], [-4.4, 4.2, -5.6], fz), 32); }; },
  // 33 — So I ran. Bravely.
  //   Blocking: Monty sprints straight at the lens, arms pumping, hat blown back, mouth wide; behind him the monster's eyes swing down after him and it takes one slow step.
  //   Camera: tracking backwards ahead of the runner, low (lens 24).
  (S, cam) => { const E = SWAMP(S, cam); const m = bog(S, [0, 0, -16]); const A = monty(S, 'terror', [-6, 0, 0], 30); S.userData.creep = 0;
    return (t, d) => { E.update(t, cam); const u = t / d; const x = lerp(-6, 1.5, u), z = lerp(-3, 9, u); place(A, x, 0, z, 32); A.pose(ps(run(t, 2.2, 50), { lean: 6 })); face(A, t, [[0, 'terror'], [d * 0.6, 'yell']]);
      m.set({ lean: 0.3, brow: 0.5 }); m.rest('R', t); m.rest('L', t); m.step(1, ramp(t, d * 0.2, d * 0.9)); m.look(V(x, 3, z));
      C(cam, 0, [x + 3.2, 2.2, z + 9.5], [x + 3.2, 2.2, z + 9.5], [x, 4.4, z], [x, 4.4, z], 24); cam.position.y += Math.sin(t * 20) * 0.05; }; },
  // 34 — I tripped on my own trap rope.
  //   Blocking: side on, at ankle height: the trap rope lies taut across his path; his boot catches it, the rope twangs, and he goes flat on his face in the mud with a splat. The hat lands a beat later.
  //   Camera: low side angle, whip-following him down (lens 28).
  (S, cam) => { const E = SWAMP(S, cam); const m = bog(S, MON2); const A = monty(S, 'terror', [0, 0, 0], 85); const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 14, 6), new THREE.MeshStandardMaterial({ color: 0xd8b880, emissive: 0x5a4a30 })); rope.rotation.set(Math.PI / 2, 0, 0.5); rope.rotation.order = 'YXZ'; rope.rotation.set(Math.PI / 2, 0.12, 0); rope.position.set(0.6, 0.5, 4.6); S.add(rope); const du = dust44(S, 16, 0x7a7a60); S.userData.creep = 0;
    return (t, d) => { E.update(t, cam); const tr = d * 0.28, f = sm(t, tr, tr + 0.3); const u = Math.min(1, t / (tr + 0.3)); A.root.rotation.order = 'YXZ'; A.root.position.set(lerp(-4, 2.5, u), f * 0.5, 4.5); A.root.rotation.set(f * Math.PI * 0.5, 85 * D, 0);
      A.pose(ps(t < tr ? run(t, 2.2, 50) : { rUp: 150, lUp: 150, rLeg: Math.sin(t * 20) * 10 * (1 - f) })); face(A, t, [[0, 'terror'], [tr, 'whoa'], [tr + 0.3, 'wince']]); rope.position.y = 0.5 + (t > tr ? Math.exp(-(t - tr) * 6) * Math.sin((t - tr) * 40) * 0.3 : 0); du(t, [6.5, 0.2, 5.4], tr + 0.3, 1.6, 0.7);
      m.set({ lean: 0.35, brow: 0.5 }); m.rest('R', t); m.rest('L', t); m.look(V(3, 1, 5)); C(cam, t / d, [1.5, 1.6, 17], [3.5, 1.2, 16], [-1, 3, 4.5], [4.2, 1.2, 4.5], 28); shake(cam, t, tr + 0.3, 0.8, 0.3); }; },
  // 35 — It picked me up by one boot.   (also the HOOK, from 55 %)
  //   Blocking: Monty face down in the mud; a hand the size of a car comes down, pinches one boot between two fingers and lifts him, spinning slowly, all the way up to its face. His hat stays on by pure fear.
  //   Camera: starts low beside Monty and cranes up with him to the eyes and the opening mouth (lens 22).
  (S, cam) => { const E = SWAMP(S, cam); const m = bog(S, MON2); const A = monty(S, 'wince', [2.5, 0.5, 4.5], 85); S.userData.creep = 0;
    return (t, d) => { E.update(t, cam); const g0 = d * 0.3, u = sm(t, 0, g0), v = sm(t, g0, d * 0.92); const P0 = V(2.5, 1.4, 4.2), P1 = V(...HANG); const tg = t < g0 ? V(9, 14, 2).lerp(P0, u) : P0.clone().lerp(P1, v);
      m.set({ lean: t < g0 ? lerp(0.5, 0.88, u) : lerp(0.88, 0.14, v), brow: lerp(0.5, 0.1, v), jaw: sm(t, d * 0.7, d) * 0.8, bob: Math.sin(t * 1.6) * 0.1 }); m.rest('R', t); m.reach('L', tg, 1); m.grip('L', t > g0 ? 1 : 0.2); const h = m.hand('L'); m.look(V(h.x, h.y - 4, h.z));
      A.root.rotation.order = 'YXZ'; if (t < g0) { A.root.position.set(2.5, 0.5, 4.5); A.root.rotation.set(Math.PI / 2, 85 * D, 0); A.pose({ rUp: 150, lUp: 150 }); } else { const k = sm(t, g0, g0 + 0.45); A.root.position.set(lerp(2.5, h.x, k), lerp(0.5, h.y + 0.4, k), lerp(4.5, h.z + 1.2, k)); A.root.rotation.set(lerp(Math.PI / 2, Math.PI, k) + Math.sin(t * 5) * 0.08, (85 + v * 290) * D, 0); A.pose(FLAIL(t)); if (A.blob) A.blob.visible = false; }
      face(A, t, [[0, 'wince'], [g0, 'whoa'], [d * 0.6, 'terror']]); const hp = hw(A); C(cam, t / d, [12, 2.0, 19], [9, 14, 17], [3, 2.5, 4], [1.5, 19.5, -3], 22); }; },
  // 36 — I was upside down, counting its teeth.
  //   Blocking: (a) Monty hangs upside down in front of the open mouth, hat somehow still on, eyes ticking left to right along the teeth, lips moving. (b) his view: a slow pan along seventeen square teeth the size of doors.
  //   Camera: (a) close on his upside-down face, teeth behind him (lens 32); (b) pan across the teeth (lens 30).
  (S, cam) => { const E = SWAMP(S, cam); const m = bog(S, MON2); const A = monty(S, 'terror', [0, 0, 0], 0); S.userData.creep = 0; S.userData.dofScale = 0.35;
    return (t, d) => { E.update(t, cam); const [k, p] = seg(t, d, [0.55]); m.set({ lean: 0.14, jaw: 0.85 + Math.sin(t * 2) * 0.05, brow: 0.1 }); m.rest('R', t); m.reach('L', V(...HANG), 1); m.grip('L', 1); const h = m.hand('L'); hang(A, [h.x, h.y + 0.4, h.z + 1.2], 194, Math.sin(t * 2.4) * 0.06); m.look(V(h.x, h.y - 5, h.z));
      A.pose(ps({ rUp: 150, lUp: 150, lLeg: 24 + Math.sin(t * 3) * 6 }, { turn: -24 + ramp(t, 0, d * 0.55) * 48 }, talk(t, 0.4))); face(A, t, [[0, 'terror'], [d * 0.25, 'nervous']]); const hp = hw(A);
      if (k === 0) C(cam, p, [hp[0] + 1.6, hp[1] + 0.3, hp[2] + 7.4], [hp[0] + 1.2, hp[1] + 0.2, hp[2] + 6.6], [hp[0], hp[1] + 0.5, hp[2]], [hp[0], hp[1] + 0.5, hp[2]], 32); else C(cam, p, [-5.5, 15.6, 9], [5.5, 15.6, 9], [-3.5, 14.8, -4.4], [3.5, 14.8, -4.4], 30); }; },
];
