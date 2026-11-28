// Episode 026 (The Sock Hop) — lines 28–63: the sock hop, the cover charge, shrunk, the circle, the old pink sock, "We quit", the list, the cold wash, home, the lids.
import * as THREE from 'three';
import { POSES, idle, walk, D, camPath, seg, hit, track, talk, lookAt, anticipate, pinky, sudsPalace, backOffice, drumClub, SUDS, OFFICE26, CLUB, sockGuy, sockFlock, sockInch, quarter, bigPen, lid26, coffeeCup26, sheet26, burst25 } from '../../engine/kit.js';
import { hank, vale, dobbs, bouncer, queen, lefty, dj, ps, ramp, sm, lerp, headOf, place, faceCam, allow, hold, hn, shake, arc, look, rnd, clamp01, spots, clubCrowd, giantHank } from './common.js';
import { KNEEL } from './shots_a.js';

const N = SUDS.nine, SS = 0.3, HM = [0, 0, -2], T = SUDS.table;
const AREA = { x0: -11, x1: 11, z0: -10.5, z1: 7.6 }, BACK = { x0: -11, x1: 11, z0: 2, z1: 8.8 };
const V = (p) => [p.x, p.y, p.z];
const backCrowd = (S, avoid = [], lanes = []) => clubCrowd(S, 400, { avoid: [[0, 5, 3.6], ...avoid], lanes: [[0, 5, 0, -3, 3.8], ...lanes], area: { x0: -12, x1: 12, z0: 0, z1: 8.8 }, seed: 9 });
const SANS = '"Inter", "Helvetica Neue", Arial, sans-serif', HAND = '"Comic Relief", "Comic Sans MS", cursive';
const night = (S, m) => sudsPalace(S, { time: 'night', cups: 9, chair: false, h: 3, m });
// the socks' list of demands: a long paper lying on the dance floor from z 3.4 toward −z; `.set(k)` unrolls it (k 0..1), text reads from a camera at −z
function listTex() { const c = document.createElement('canvas'); c.width = 512; c.height = 2048; const x = c.getContext('2d'); x.fillStyle = '#fffdf2'; x.fillRect(0, 0, 512, 2048); x.fillStyle = '#b8262a'; x.textAlign = 'center'; x.font = `900 62px ${SANS}`; x.fillText('OUR DEMANDS', 256, 96); x.fillRect(60, 120, 392, 6);
  const L = ['1. NO SANDALS.', '2. Wash us INSIDE OUT.', '3. NEVER the hot cycle.', '4. No sleeping in us.', '5. Pairs stay together.', '6. Fold us. No balls.', '7. No sock puppets.', '8. Fridays off.', '9. The GOOD softener.', '10. No dogs.', '11. Stop saying “lost”.', '12. Sign here:']; x.textAlign = 'left'; x.fillStyle = '#22242a';
  L.forEach((s, i) => { x.font = `800 ${i < 3 ? 42 : 38}px ${HAND}`; x.fillText(s, 30, 250 + i * 146); }); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
function scroll(S) { const g = new THREE.Group(); S.add(g); const tex = listTex(); const geo = new THREE.PlaneGeometry(3.6, 14); geo.translate(0, -7, 0); const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.18 })); m.rotation.set(-Math.PI / 2, 0, Math.PI); m.position.set(0, 0.07, 3.4); m.receiveShadow = true; g.add(m);
  const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 3.8, 16), new THREE.MeshStandardMaterial({ color: 0xfffdf2, roughness: 0.9 })); roll.rotation.z = Math.PI / 2; roll.castShadow = true; g.add(roll);
  g.userData.set = (k) => { k = Math.max(0.02, k); m.scale.y = k; tex.repeat.y = k; tex.offset.y = 1 - k; roll.position.set(0, 0.46, 3.4 - 14 * k); roll.rotation.x = -k * 30; roll.scale.setScalar(1 - k * 0.45); }; g.userData.set(0.02); return g; }
const face2 = (x, z, tx, tz) => Math.atan2(tx - x, tz - z) / D;

export const SHOTS_B = [
  // 28 "Three hundred socks. One dance floor."  (also the HOOK, from the second half)
  //   Blocking: (a) Hank's view from the door: the whole glowing dance floor, socks bouncing wall to wall, a DJ under the SOCK HOP neon; (b) from the floor: dancing socks in the foreground and, filling the round door behind them, Hank's enormous face (whoa).
  //   Camera: (a) high, tipping down into the room; (b) low angle rising toward the giant face.
  (S, cam) => { const env = drumClub(S); const G = giantHank(S, 'whoa'); const cr = clubCrowd(S, 400, { avoid: [[3.4, 8.6, 3.0], [0, -12.6, 4.6]], area: AREA, gap: 1.9 }); const J = dj(S, 1.25).at(0, 1.2, 12.6, 180);
    return (t, dur) => { const tc = dur * 0.45; env.update(t); cr(t); J.update(t, 'dance', { sp: 0.5 }); G.setFace(t < tc + 0.7 ? 'whoa' : 'ooh'); G.pose({ tilt: Math.sin(t * 1.5) * 3, turn: Math.sin(t * 0.9) * 5, nod: 6 });
      if (t < tc) camPath(cam, sm(t, 0, tc), [0, 8.6, -12.6], [0, 7.6, -11.2], [0, 3.0, 4], [0, 3.2, 5], 20); else camPath(cam, sm(t, tc, tc + 2.6), [3.6, 5.6, 8.8], [3.2, 6.0, 7.9], [0.5, 8.4, -15], [0.4, 8.8, -15], 22); }; },
  // 29 "It was a sock hop. An actual sock hop."
  //   Blocking: (a) the DJ — an argyle sock in headphones — bobbing over two button turntables under the SOCK HOP neon, the crowd bouncing toward the booth; (b) the softener bar: one sock talking, one dancing, and a pair waltzing in a circle.
  (S, cam) => { const env = drumClub(S); const cr = clubCrowd(S, 400, { avoid: [[0, -1, 4.5], [-7.8, 1.4, 2.2], [-6.6, 4.6, 2.2], [-3.4, -0.6, 3.2], [3.2, -6.4, 3.8]], lanes: [[3.2, -6.4, -3.4, -0.6, 2.8]], area: AREA }); const J = dj(S, 1.25).at(0, 1.2, 12.6, 180);
    const b1 = sockGuy(S, { col: 0x9a5ad8, cuff: 0xfbf3e4, pattern: 'dots', pcol: 0xfbf3e4 }).at(-7.8, 0, 1.4, 60), b2 = sockGuy(S, { col: 0xf2a424, cuff: 0x7a3ab8, pattern: 'stripes', pcol: 0x7a3ab8 }).at(-6.6, 0, 4.6, 150);
    const w1 = sockGuy(S, { col: 0x38a86a, cuff: 0xfbf3e4, pattern: 'argyle', pcol: 0xf2c420 }), w2 = sockGuy(S, { col: 0xe8504a, cuff: 0xfbf3e4, pattern: 'argyle', pcol: 0x2a2e3a });
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.5]); env.update(t + 3); cr(t + 3, { face: [0, 12], faceK: 0.6 }); J.update(t, 'dance', { sp: 0.5, lean: 8 }); b1.update(t, 'stand', { mouth: Math.abs(Math.sin(t * 9)) * 0.6, tilt: 6 }); b2.update(t, 'dance', { sp: 0.5 });
      const a = t * 2.2, cx = -3.4, cz = -0.6; [w1, w2].forEach((w, i) => { const x = cx + Math.cos(a + i * Math.PI) * 1.5, z = cz + Math.sin(a + i * Math.PI) * 1.5; w.at(x, 0, z, face2(x, z, cx, cz)).update(t, 'stand', { tilt: Math.sin(t * 4.4) * 10, hop: Math.abs(Math.sin(t * 4.4)) * 0.2 }); });
      if (k === 0) camPath(cam, lt, [0, 7.4, -1.2], [0, 7.2, 0.6], [0, 6.0, 12.5], [0, 6.2, 12.5], 22); else camPath(cam, lt, [3.2, 4.6, -6.4], [2.6, 4.4, -5.6], [-4.4, 2.4, 0.6], [-4.6, 2.4, 0.8], 24); }; },
  // 30 "Then the music stopped. They'd seen me."
  //   Blocking: (a) from behind the crowd: every sock stops mid-bounce and turns to the giant face in the door (whoa → nervous); (b) reverse: row on row of little sock faces staring straight up at the lens, not moving.
  (S, cam) => { const env = drumClub(S); const G = giantHank(S, 'whoa'); const cr = clubCrowd(S, 400, { avoid: [[-3.4, 8.8, 3.4], [0, -12.8, 6.2]], area: AREA, gap: 1.9 });
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.5]); const st = sm(t, 0.25, 0.55); env.update(t, { beat: t < 0.3 ? 1 : 0 }); cr(t, { k: 1 - st, face: [0, -15], faceK: st }); G.setFace(t < 0.75 ? 'whoa' : 'nervous'); G.pose({ nod: 6, tilt: sm(t, 0.8, 1.2) * 7 });
      if (k === 0) camPath(cam, lt, [-3.4, 5.2, 9.2], [-3.0, 5.5, 8.4], [0, 8, -15], [0, 8.2, -15], 24); else camPath(cam, lt, [0, 5.6, -12.9], [0, 5.3, -12.3], [0, 2.8, 0], [0, 2.8, 0], 26); }; },
  // 31 "A huge wool sock in sunglasses hopped up."
  //   Blocking: back in the laundromat, close on the glowing porthole: a grey wool sock in sunglasses hops up into the opening from inside, lands with a squash and leans out. Hank's shoulder at the left edge.
  //   Camera: close, slow push at the opening.
  (S, cam) => { const env = night(S, 10); const B = bouncer(S, 0.42); const H = hank(S, 'whoa', [6.2, -1.55, -4.0], 150, 'shoe');
    return (t, dur) => { env.update(t); env.nine.open(1); env.nine.glow(1); env.nine.light.intensity = 12; env.keyAt(8.8, 3.8, -5.2, 7, 0xffffff); const u = ramp(t, 0.15, 0.6), y = lerp(0.2, 1.7, sm(t, 0.15, 0.6)) + Math.sin(u * Math.PI) * 0.7;
      B.at(N[0] + 0.1, y, -8.3 + sm(t, 0.15, 0.6) * 0.5, 0).update(t, 'stand', { squash: t > 0.6 ? 1 - 0.2 * Math.exp(-(t - 0.6) * 9) : 1, lean: sm(t, 0.8, 1.2) * 10, brow: -0.6 }); H.pose(ps(KNEEL, { rFwd: 70, lFwd: 70 }));
      camPath(cam, sm(t, 0, dur), [8.2, 3.9, -0.6], [8.5, 3.7, -1.8], [9.2, 3.1, -8], [9.2, 3.1, -8], 30); }; },
  // 32 "Cover's a quarter," he said.
  //   Blocking: tighter: the bouncer leans out over the rim, talking, chin up. Camera: close push.
  (S, cam) => { const env = night(S, 10); const B = bouncer(S, 0.42);
    return (t, dur) => { env.update(t + 2); env.nine.open(1); env.nine.glow(1); env.nine.light.intensity = 12; env.keyAt(8.8, 3.8, -5.2, 7, 0xffffff); B.at(N[0] + 0.1, 1.7, -7.8, 0).update(t, 'stand', { mouth: Math.abs(Math.sin(t * 11)) * 0.9, lean: 12 + Math.sin(t * 5) * 3, tilt: Math.sin(t * 3) * 5 });
      camPath(cam, sm(t, 0, dur), [8.8, 3.5, -2.6], [8.9, 3.4, -3.4], [9.25, 2.9, -7.8], [9.25, 2.9, -7.8], 30); }; },
  // 33 "I paid. He pushed a button. The dryer started."
  //   Blocking: (a) Hank, on his knees, holds a quarter up to the opening; the bouncer takes it; (b) wide: the dryer roars, Hank is whirled off the floor and into the porthole, shrinking as he goes, and the door slams behind him.
  (S, cam) => { const env = night(S, 11); const B = bouncer(S, 0.42); const H = hank(S, 'cheerful', [8.8, -1.55, -5.0], 176, 'shoe'); const q = quarter(S, 0.62);
    return (t, dur) => { env.update(t + 4); const [k, lt] = seg(t, dur, [0.45]); const tc = dur * 0.45; env.nine.glow(1 + (k ? Math.sin(t * 24) * 0.3 : 0)); env.nine.light.intensity = 14; env.keyAt(10.5, 4.4, -3.0, 6, 0xffc0e0);
      B.at(N[0] + 0.1, 1.7, -7.8, 0).update(t, 'stand', { lean: k ? -6 : 10, brow: -0.6 }); const u = k ? sm(lt, 0.08, 0.5) : 0; H.setFace(k && lt > 0.05 ? 'terror' : 'cheerful');
      H.pose(ps(KNEEL, hit([[0, { rFwd: 40 }], [0.3, { rFwd: 92, rUp: 6 }]], t), k ? { rUp: 120, lUp: 120 } : {})); H.root.position.set(lerp(8.8, N[0], u), lerp(-1.55, 2.6, u), lerp(-5.0, -8.0, u)); H.root.scale.setScalar(lerp(1, 0.2, u)); H.root.rotation.z = u * 5; H.root.visible = u < 0.98;
      const g = sm(t, tc * 0.55, tc * 0.9), p = pinky(H, 'R'); q.position.set(lerp(p.x, N[0] + 0.1, g), lerp(p.y + 0.1, 3.1, g), lerp(p.z - 0.2, -7.7, g)); q.rotation.x = 1.2; q.visible = !k;
      env.nine.open(k ? 1 - sm(lt, 0.52, 0.64) : 1); env.nine.shake(t, k ? sm(lt, 0.0, 0.3) : 0);
      if (k === 0) camPath(cam, lt, [11.8, 3.9, -3.2], [11.4, 3.7, -3.6], [9.2, 3.2, -6.6], [9.2, 3.2, -6.6], 30); else { camPath(cam, lt, [7.0, 4.6, 6.0], [7.5, 4.4, 4.6], [9.0, 3.2, -6.5], [9.0, 3.2, -6.5], 24); shake(cam, t, tc + 0.05, 1.3); shake(cam, t, tc + (dur - tc) * 0.6, 1.0); } }; },
  // 34 "And everybody knows what a dryer does."
  //   Blocking: dryer nine thunders and rocks; through the glass a small Hank goes round and round in the pink light (terror / dizzy), arms out. The OUT OF ORDER sign has blown off.
  //   Camera: push toward the glass.
  (S, cam) => { const env = night(S, 11); const P = new THREE.Group(); S.add(P); const H = hank(S, 'terror', [0, -2.65, 0], 0, 'shoe'); P.add(H.root); P.scale.setScalar(0.34);
    return (t, dur) => { env.update(t + 6); env.nine.open(0); env.nine.sign.visible = false; env.nine.glow(0.75 + Math.sin(t * 20) * 0.12); env.nine.light.intensity = 10; env.keyAt(9.4, 3.8, -5.0, 5, 0xffffff); env.nine.glass.material.opacity = 0.16; env.nine.shake(t, 1);
      P.position.set(N[0] + Math.cos(t * 7) * 0.42, N[1] + Math.sin(t * 7) * 0.42, -8.5); P.rotation.z = -t * 9; H.pose({ rUp: 80, lUp: 80, rLegOut: 20, lLegOut: 20 }); H.setFace(Math.sin(t * 6) > 0 ? 'terror' : 'dizzy');
      camPath(cam, sm(t, 0, dur), [9.7, 3.9, 0.8], [9.4, 3.7, -1.0], [9.2, 3.4, -7.3], [9.2, 3.4, -7.3], 34); cam.position.x += Math.sin(t * 46) * 0.03; }; },
  // 35 "It shrinks things."
  //   Blocking: closer on the glass: Hank pops down a size, then another, then another (bugeyes), still tumbling. Camera: tight, a little shake on each pop.
  (S, cam) => { const env = night(S, 12); const P = new THREE.Group(); S.add(P); const H = hank(S, 'bugeyes', [0, -2.65, 0], 0, 'shoe'); P.add(H.root);
    return (t, dur) => { env.update(t + 8); env.nine.open(0); env.nine.sign.visible = false; env.nine.glow(0.75 + Math.sin(t * 20) * 0.12); env.nine.light.intensity = 10; env.keyAt(9.4, 3.8, -5.0, 5, 0xffffff); env.nine.glass.material.opacity = 0.14; env.nine.shake(t, 1);
      P.scale.setScalar(hn([[0.12, 0.34], [0.3, 0.24], [0.5, 0.24], [0.68, 0.16], [0.85, 0.16], [1.05, 0.1]], t)); P.position.set(N[0] + Math.cos(t * 7) * 0.4, N[1] + Math.sin(t * 7) * 0.4, -8.5); P.rotation.z = -t * 9; H.pose({ rUp: 80, lUp: 80, rLegOut: 20, lLegOut: 20 });
      camPath(cam, sm(t, 0, dur), [9.35, 3.6, -1.8], [9.25, 3.5, -2.6], [9.2, 3.4, -7.3], [9.2, 3.4, -7.3], 30); for (const t0 of [0.12, 0.5, 0.85]) shake(cam, t, t0, 0.5); }; },
  // 36 "I landed on the dance floor, sock-sized."
  //   Blocking: Hank drops out of the dark and splats on the glowing floor (dizzy), lint flies; he wobbles upright (stunned). All round him, at a careful distance, socks his own height stare.
  //   Camera: low medium, a jolt on the landing, easing in.
  (S, cam) => { const env = drumClub(S); const H = hank(S, 'dizzy', HM, 0, 'shoe'); const cr = clubCrowd(S, 400, { avoid: [[0, -2, 6.5], [3.0, 8.3, 3.6]], lanes: [[3.0, 8.3, 0, -2, 3.4]], area: AREA }); const pf = burst25(S, 40, { col: 0xd8c8e8, size: 0.22, opacity: 0.7 });
    return (t, dur) => { env.update(t, { beat: 0 }); env.keyAt(2.5, 5.5, 4.5, 16, 0xffe6f2); const tl = 0.42, f = ramp(t, 0, tl), up = sm(t, tl + 0.6, tl + 1.05); H.root.position.y = t < tl ? (1 - f * f) * 13 : -0.75 * (1 - up) * (1 - Math.exp(-(t - tl) * 30)); cr(t, { k: 0, face: [0, -2], faceK: 1 });
      H.setFace(t < tl + 0.7 ? 'dizzy' : 'stunned'); H.pose(t < tl ? { rUp: 140 + Math.sin(t * 30) * 20, lUp: 140 - Math.sin(t * 30) * 20, rLeg: 30, lLeg: -30 } : ps(idle(t), hit([[tl, { rUp: 80, lUp: 80, rLegOut: 34, lLegOut: 34, nod: 26, lean: 14 }], [tl + 0.6, { rUp: 80, lUp: 80, rLegOut: 34, lLegOut: 34, nod: 26, lean: 14 }], [tl + 1.05, { rUp: 34, lUp: 34, nod: -6, tilt: 8 }]], t)));
      pf(t, tl, [0, 0.3, -2], { spread: 4.5, up: 1.6, life: 0.7, grav: 3 }); camPath(cam, sm(t, 0, dur), [3.0, 3.2, 8.3], [2.6, 3.0, 7.4], [0, 2.4, -2], [0, 2.6, -2], 24); shake(cam, t, tl, 1.5); }; },
  // 37 "They made a circle around me."
  //   Blocking: from above: three rings of socks close in on Hank over the lit squares; he turns on the spot, hands half up (scared → terror).
  //   Camera: top shot, sinking toward him.
  (S, cam) => { const env = drumClub(S); const H = hank(S, 'scared', [0, 0, 0], 0, 'shoe'); const n = 66, F = sockFlock(S, n, { seed: 5 });
    return (t, dur) => { env.update(t, { beat: 0 }); env.keyAt(0, 9, 2, 20, 0xffe6f2); const R = lerp(9.5, 5.4, sm(t, 0, dur * 0.85));
      F.update(t, (i) => { const ring = i < 16 ? 0 : i < 38 ? 1 : 2, m = [16, 22, 28][ring], j = i - [0, 16, 38][ring], a = j / m * 6.283 + ring * 0.2, r = R + ring * 2.5; return { x: Math.sin(a) * r, z: Math.cos(a) * r, y: Math.abs(Math.sin(t * 8 + i)) * 0.14, ry: a + Math.PI, lean: 0.14, s: 0.95 + (i % 3) * 0.08 }; });
      H.root.rotation.y = Math.sin(t * 4) * 1.3; H.setFace(t < dur * 0.5 ? 'scared' : 'terror'); H.pose(ps(idle(t), { rUp: 52, lUp: 52, rFwd: 40, lFwd: 40, nod: -14 }));
      camPath(cam, sm(t, 0, dur), [0, 16.5, 4.4], [0, 15.2, 3.6], [0, 0.5, -0.4], [0, 0.5, -0.4], 22); }; },
  // 38 "Then the circle opened, and out came their leader."
  //   Blocking: over Hank's shoulder toward the DJ end: the crowd shuffles apart into an aisle and one small pink sock hops down it toward him, unhurried. Hank's head follows her.
  //   Camera: over-the-shoulder, drifting in.
  (S, cam) => { const env = drumClub(S); const H = hank(S, 'scared', HM, 0, 'shoe'); const Q = queen(S); const base = spots(400, 12, { x0: -11, x1: 11, z0: -7, z1: 8.6, avoid: [[0, -2, 5.4], [2.9, -8.6, 4.0]], lanes: [[2.9, -8.6, 0.6, 1.0, 2.8]] }), F = sockFlock(S, base.length, { seed: 12 }); const J = dj(S, 1.25).at(0, 1.2, 12.6, 180);
    return (t, dur) => { env.update(t, { beat: 0 }); env.keyAt(-2, 6, 0, 10, 0xffe6f2); const k = sm(t, 0.1, 0.9), qz = lerp(8.8, 5, sm(t, 0.5, dur * 0.94));
      F.update(t, (i) => { const b = base[i]; let x = b.x; const w = 3.3 * k; if (b.z > 0.5 && Math.abs(x) < w) x = (x < 0 ? -1 : 1) * (w + Math.abs(x) * 0.3); const fz = b.z > 0.5 ? qz : -2; return { x, z: b.z, y: Math.abs(Math.sin(t * 7 + i)) * 0.1 * (1 - k), ry: Math.atan2(-x, fz - b.z), lean: 0.06, s: 0.84 + b.r * 0.34 }; });
      Q.at(0, 0, qz, 180).update(t, t < dur * 0.94 ? 'hop' : 'stand', { sp: 0.9 }); J.update(t, 'stand', { turn: 20 }); H.setFace(t < dur * 0.6 ? 'scared' : 'worried'); H.pose(ps(idle(t), { rUp: 30, lUp: 30 }, look(lookAt(H, [0, 3, qz]), 0.8)));
      camPath(cam, sm(t, 0, dur), [3.0, 4.9, -8.8], [2.5, 4.7, -7.8], [0, 3.2, 5], [0, 3.0, 5], 26); }; },
  // 39 "One old pink sock, with a hole in the toe."
  //   Blocking: close on her toe — the hole, the darning threads, a yellow patch — then up the faded pink knit to gold half-moon glasses and a level stare.
  //   Camera: tilt up from toe to face.
  (S, cam) => { const env = drumClub(S); const Q = queen(S).at(0, 0, 5, 180); const cr = backCrowd(S);
    return (t, dur) => { env.update(t, { beat: 0 }); env.keyAt(-1.6, 4.6, 0.4, 13, 0xfff0f6); cr(t, { k: 0, face: [0, -2], faceK: 1 }); Q.update(t, 'stand', { brow: -0.3, tilt: Math.sin(t * 2) * 2 });
      camPath(cam, sm(t, dur * 0.22, dur * 0.92), [1.2, 2.7, 0.4], [1.5, 3.4, -0.6], [0.15, 1.0, 3.2], [0, 3.0, 5], 40); }; },
  // 40 "I knew that sock."
  //   Blocking: Hank, close: gasp, then he leans in, eyes narrowing, and points. Camera: close 3/4 push.
  (S, cam) => { const env = drumClub(S); const H = hank(S, 'gasp', HM, 0, 'shoe'); const cr = clubCrowd(S, 70, { avoid: [[0, -2, 4.6]], area: { x0: -11, x1: 11, z0: -11, z1: -3 }, seed: 3 });
    return (t, dur) => { env.update(t, { beat: 0 }); env.keyAt(-1.6, 6, 4, 15, 0xfff0f6); cr(t, { k: 0, face: [0, 5], faceK: 1 }); H.setFace(t < dur * 0.45 ? 'gasp' : 'suspicious');
      H.pose(ps(idle(t), hit([[0, {}], [0.25, { lean: 6, nod: 6 }], [dur * 0.5, { lean: 6, nod: 6 }], [dur * 0.68, { rFwd: 88, rUp: -4, lean: 9, nod: 4 }]], t))); faceCam(cam, sm(t, 0, dur), [0, 4.64, -2], 0, { dist: 7.2, lens: 36, side: -0.9, push: 0.9 }); }; },
  // 41 "Its twin hangs in my boss's office."
  //   Blocking: the office at night: the gold frame under its picture light, one pink sock in it, the brass plate OUR FIRST LOST SOCK. Camera: slow push-in from the desk.
  (S, cam) => { const env = backOffice(S, { night: true, strings: 1 });
    return (t, dur) => { env.update(t); const F = OFFICE26.frame; env.twin.root.rotation.z = Math.sin(t * 1.6) * 0.04; camPath(cam, sm(t, 0, dur), [4.0, 5.1, 3.2], [4.9, 5.4, -1.2], [F[0], F[1] - 0.3, F[2]], [F[0], F[1] - 0.4, F[2]], 36); }; },
  // 42 "You think we got lost?" she said.
  //   Blocking: the pink sock, 3/4 close, talking, glasses catching the neon; the crowd behind her nods along. Camera: close, drifting round her.
  (S, cam) => { const env = drumClub(S); const Q = queen(S).at(0, 0, 5, 180); const cr = backCrowd(S);
    return (t, dur) => { env.update(t, { beat: 0 }); env.keyAt(-2.4, 4.6, 0.6, 13, 0xfff0f6); cr(t, { k: 0, face: [0, -2], faceK: 1, lean: Math.max(0, Math.sin(t * 5)) * 0.1 }); Q.update(t, 'stand', { mouth: Math.abs(Math.sin(t * 10)) * 0.85, brow: 0.5, lean: 6 + Math.sin(t * 4) * 3, tilt: 6 });
      camPath(cam, sm(t, 0, dur), [-1.9, 3.5, -0.4], [-1.5, 3.4, 0.5], [0, 3.0, 5], [0, 3.0, 5], 38); }; },
  // 43 "We quit."
  //   Blocking: punch in: brows down, two words; behind her three rows of socks hop once, together. Camera: tight, a small push.
  (S, cam) => { const env = drumClub(S); const Q = queen(S).at(0, 0, 5, 180); const cr = backCrowd(S);
    return (t, dur) => { env.update(t, { beat: 0 }); env.keyAt(1.8, 4.6, 0.8, 13, 0xfff0f6); cr(t, { k: 0, face: [0, -2], faceK: 1, hop: Math.exp(-Math.pow((t - 0.62) * 6, 2)) * 1.1 }); Q.update(t, 'stand', { mouth: t < 0.6 ? Math.abs(Math.sin(t * 10)) * 0.9 : 0, brow: -1, lean: 10 });
      camPath(cam, sm(t, 0, dur), [1.6, 3.4, -1.0], [1.4, 3.3, -0.3], [0, 3.0, 5], [0, 3.0, 5], 36); }; },
  // 44 "Mr. Dobbs wears us with sandals."
  //   Blocking: she tips toward six white socks with blue cuffs huddled at her side; they tremble, brows up, and one of them faints flat on its back.
  //   Camera: medium over the group, drifting right.
  (S, cam) => { const env = drumClub(S); const Q = queen(S).at(0, 0, 5, 180); const six = [0, 1, 2, 3, 4, 5].map(i => sockGuy(S, { col: 0xf6f1e6, cuff: 0x3a8ad8, toe: 0xdcdcdc, s: 0.9 }).at(3.4 + (i % 3) * 1.9, 0, 3.4 + Math.floor(i / 3) * 2.1, 196 + i * 4)); const cr = backCrowd(S, [[5.3, 4.6, 4.8]], [[-2.6, -4.4, 3.5, 4.6, 3.4]]);
    return (t, dur) => { env.update(t, { beat: 0 }); env.keyAt(0, 5, -1, 14, 0xfff0f6); cr(t, { k: 0, face: [5, 4], faceK: 1 }); Q.update(t, 'stand', { mouth: Math.abs(Math.sin(t * 10)) * 0.8, brow: -0.6, tilt: -12, lean: 6 });
      six.forEach((s, i) => s.update(t + i, 'stand', { brow: 1, hop: Math.abs(Math.sin(t * 30 + i)) * 0.06, lean: i === 1 ? -sm(t, dur * 0.45, dur * 0.85) * 84 : -6, tilt: Math.sin(t * 28 + i) * 3 }));
      camPath(cam, sm(t, 0, dur), [-2.6, 4.0, -4.4], [-2.0, 3.8, -3.6], [2.0, 2.5, 4.4], [2.2, 2.5, 4.4], 26); }; },
  // 45 "And you, Hank. You sleep in yours."
  //   Blocking: a mustard sock with red stripes — Hank's own — hops out of the crowd to her side and glares; she keeps talking, level.
  //   Camera: medium two-shot, slow push.
  (S, cam) => { const env = drumClub(S); const Q = queen(S).at(0, 0, 5, 180); const Lf = lefty(S, 0.95); const cr = backCrowd(S, [[-4.6, 4.4, 4.2]], [[1.8, -3.6, -3.0, 4.4, 3.4], [-9, 4.2, -3, 4.2, 1.7]]);
    return (t, dur) => { env.update(t, { beat: 0 }); env.keyAt(0, 5, -1, 14, 0xfff0f6); cr(t, { k: 0, face: [0, -2], faceK: 1 }); Q.update(t, 'stand', { mouth: Math.abs(Math.sin(t * 10)) * 0.8, brow: -0.4, lean: 8 });
      const u = sm(t, 0, 0.75); Lf.at(lerp(-7.4, -3.0, u), 0, 4.2, 168).update(t, u < 1 ? 'hop' : 'stand', { sp: 1.3, brow: -1, lean: u >= 1 ? 12 : 0 });
      camPath(cam, sm(t, 0, dur), [1.8, 3.8, -3.6], [1.4, 3.6, -2.8], [-1.6, 2.7, 4.6], [-1.6, 2.7, 4.6], 28); }; },
  // 46 "So I asked what it would take."
  //   Blocking: over the pink sock's shoulder: Hank looks down at his feet (wince), then opens both hands to her (worried → eager). The crowd behind him leans in.
  //   Camera: over-the-shoulder medium, slow push.
  (S, cam) => { const env = drumClub(S); const H = hank(S, 'wince', HM, 0, 'shoe'); const Q = queen(S).at(0, 0, 5, 180); const cr = clubCrowd(S, 70, { avoid: [[0, -2, 4.6]], area: { x0: -11, x1: 11, z0: -11, z1: -3 }, seed: 3 });
    return (t, dur) => { env.update(t, { beat: 0 }); env.keyAt(2, 6, 4.5, 15, 0xfff0f6); cr(t, { k: 0, face: [0, -2], faceK: 1, lean: 0.1 }); Q.update(t, 'stand', { brow: -0.3 }); H.setFace(t < 0.5 ? 'wince' : t < 1.0 ? 'worried' : 'eager');
      H.pose(ps(idle(t), hit([[0, { nod: 24 }], [0.45, { nod: 24 }], [0.8, { ...POSES.shrug, lean: 8, nod: 8 }]], t))); camPath(cam, sm(t, 0, dur), [3.6, 4.0, 8.6], [3.2, 3.9, 7.6], [0, 3.5, -2], [0, 3.5, -2], 28); }; },
  // 47 "They had a list. It was long."
  //   Blocking: the pink sock kicks a roll of paper and it unrolls down the dance floor straight at the lens, past Hank, whose head turns to follow it (stunned). OUR DEMANDS at the top.
  //   Camera: low, in the path of the roll.
  (S, cam) => { const env = drumClub(S); const H = hank(S, 'stunned', [-4.0, 0, -2.4], 130, 'shoe'); const Q = queen(S); const sc = scroll(S); const cr = backCrowd(S);
    return (t, dur) => { env.update(t, { beat: 0 }); env.keyAt(-2, 5, -7, 13, 0xfff0f6); cr(t, { k: 0, face: [0, -2], faceK: 1 }); const k = sm(t, 0.15, dur * 0.92) * 0.86; sc.userData.set(k); Q.at(0, 0, 5.4, 180).update(t, 'stand', { lean: hn([[0, 0], [0.15, -14], [0.4, 16]], t) });
      H.pose(ps(idle(t), { rUp: 26, lUp: 26 }, look(lookAt(H, [0, 0.5, 3.4 - 14 * k]), 0.9))); camPath(cam, sm(t, 0, dur), [3.2, 2.8, -11.8], [2.9, 2.6, -11.0], [0, 1.2, -1], [0, 1.0, -1.5], 24); }; },
  // 48 "No sandals. Wash us inside out."
  //   Blocking: straight down on the paper: 1. NO SANDALS.  2. Wash us INSIDE OUT.  Hank's own sock hops down the margin, tapping each line.
  //   Camera: top shot drifting down the list.
  (S, cam) => { const env = drumClub(S); const sc = scroll(S); sc.userData.set(0.86); const Lf = lefty(S, 0.8);
    return (t, dur) => { env.update(t, { beat: 0 }); env.keyAt(0, 6, 1, 8, 0xffffff); Lf.at(2.75, 0, 1.9 - sm(t, 0.2, dur) * 1.1, -60).update(t, 'hop', { sp: 1.2, brow: -0.6 });
      camPath(cam, sm(t, 0, dur), [0.5, 7.4, -0.6], [0.5, 7.0, -1.5], [0.5, 0, 2.1], [0.5, 0, 1.2], 28); }; },
  // 49 "And never, ever, the hot cycle."
  //   Blocking: a tiny shrunken orange sock hops out next to its full-size twin, who looks down at it; the whole crowd flinches back.
  //   Camera: low close on the tiny one, pushing in.
  (S, cam) => { const env = drumClub(S); const Q = queen(S).at(-2.0, 0, 5.4, 165); const tiny = sockGuy(S, { col: 0xf2a424, cuff: 0x7a3ab8, pattern: 'stripes', pcol: 0x7a3ab8, s: 0.36 }), big = sockGuy(S, { col: 0xf2a424, cuff: 0x7a3ab8, pattern: 'stripes', pcol: 0x7a3ab8, s: 1.0 }).at(3.6, 0, 4.6, 205); const cr = backCrowd(S, [[-2, 5.4, 3.0], [2.4, 4.2, 4.2]], [[-0.4, -1.6, 1.8, 3.8, 3.0]]);
    return (t, dur) => { env.update(t, { beat: 0 }); env.keyAt(-0.5, 4, -0.5, 13, 0xfff0f6); cr(t, { k: 0, face: [1.2, 3.4], faceK: 1, lean: -0.22 * sm(t, 0.5, 0.8), hop: Math.exp(-Math.pow((t - 0.7) * 6, 2)) * 0.5 }); Q.update(t, 'stand', { tilt: -8, brow: -0.5 });
      tiny.at(lerp(2.6, 1.2, sm(t, 0, 0.6)), 0, 3.4, 190).update(t, 'hop', { sp: 1.7, brow: 1 }); big.update(t, 'stand', { brow: 1, turn: 40, tilt: 12, lean: 8 });
      camPath(cam, sm(t, 0, dur), [-0.4, 2.3, -1.6], [0.0, 2.0, -0.8], [1.8, 1.3, 3.8], [1.7, 1.2, 3.8], 34); }; },
  // 50 "I signed it, with a pen the size of a tree."
  //   Blocking: Hank hugs a ballpoint pen three times his height and drags the tip across the bottom of the list (determined → cheese); the pen sways over him like a mast. Socks watch from behind.
  //   Camera: low wide, tilting up the pen.
  (S, cam) => { const env = drumClub(S); const H = hank(S, 'determined', [0.4, 0, -6.2], 180, 'shoe'); const pen = bigPen(S, 15); const sc = scroll(S); sc.userData.set(0.86); const Q = queen(S).at(0, 0, 5.4, 180); const cr = backCrowd(S);
    const sg = sheet26(S, [['Hank', `900 150px ${HAND}`, '#1c3a9a', 150]], [2.6, 1.0], { cw: 512, bg: 'rgba(255,253,242,1)', pos: [0, 0.1, -7.6], rot: [-Math.PI / 2, 0, Math.PI] });
    return (t, dur) => { env.update(t, { beat: 0 }); env.keyAt(-2.5, 5, -10, 16, 0xfff0f6); cr(t, { k: 0, face: [0, -6], faceK: 1 }); Q.update(t, 'stand', { brow: 0.2 }); const u = sm(t, 0.25, dur * 0.8), x = lerp(0.4, -2.0, u); H.root.position.x = x; H.setFace(t < dur * 0.8 ? 'determined' : 'cheese');
      H.pose(ps(idle(t), { rUp: 58, rFwd: 34, lUp: 14, lean: 2, tilt: -5, rLeg: Math.sin(t * 9) * 16, lLeg: -Math.sin(t * 9) * 16 })); pen.position.set(x + 1.75, 0.12, -7.5); pen.rotation.set(0.1, 0, Math.sin(t * 7) * 0.09 - 0.06); sg.scale.x = Math.max(0.02, u); sg.position.x = 2.1 - u * 1.3;
      camPath(cam, sm(t, 0, dur), [-4.4, 2.4, -13.4], [-3.8, 2.9, -12.8], [0.2, 4.4, -6.6], [0.2, 5.2, -6.6], 22); }; },
  // 51 "Getting big again takes one cold wash."
  //   Blocking: sunrise in the laundromat: Hank, full size, stands up to his chest in an open top-loader full of suds, soaked, hugging himself and shivering (frazzled), foam on his head; bubbles drift up.
  //   Camera: medium 3/4, slow push.
  (S, cam) => { const env = sudsPalace(S, { time: 'dawn', h: 6, m: 0 }); const W = SUDS.washer; const H = hank(S, 'frazzled', [W[0], 0.35, W[2]], 60, 'shoe'); const fm = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 }); for (const [x, y, z, r] of [[0, 0.78, 0, 0.3], [0.32, 0.7, 0.2, 0.22], [-0.3, 0.68, -0.1, 0.24]]) { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), fm); b.position.set(x, y, z); H.headMesh.add(b); }
    return (t, dur) => { env.update(t); env.bub.forEach(b => b[0].visible = b[0].position.x < -12 && b[0].position.z < 6.5); env.suds(0.8); env.keyAt(-9.5, 6, 9, 14); H.pose(ps(idle(t), { rFwd: 62, lFwd: 62, rUp: -34, lUp: -34, lean: 4, bob: Math.sin(t * 38) * 0.02, tilt: Math.sin(t * 33) * 1.6, nod: 6 })); H.setFace(t < dur * 0.6 ? 'frazzled' : 'exhausted');
      camPath(cam, sm(t, 0, dur), [-8.2, 5.5, 9.8], [-8.8, 5.3, 9.0], [-14.0, 4.7, 5.4], [-14.0, 4.7, 5.4], 32); }; },
  // 52 "I don't want to talk about it."
  //   Blocking: close: Hank, deadpan, foam sliding off his hair; he looks away from the lens. Camera: close push.
  (S, cam) => { const env = sudsPalace(S, { time: 'dawn', h: 6, m: 0 }); const W = SUDS.washer; const H = hank(S, 'flat', [W[0], 0.35, W[2]], 60, 'shoe'); const fm = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 }); const fo = [[0, 0.78, 0, 0.3], [0.32, 0.7, 0.2, 0.22], [-0.3, 0.68, -0.1, 0.24]].map(([x, y, z, r]) => { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), fm); b.position.set(x, y, z); H.headMesh.add(b); return b; });
    return (t, dur) => { env.update(t + 3); env.bub.forEach(b => b[0].visible = b[0].position.x < -12 && b[0].position.z < 6.5); env.suds(0.8); env.keyAt(-9.5, 6, 9, 14); H.setFace(t < dur * 0.55 ? 'flat' : 'unimpressed'); H.pose(ps(idle(t, 0.5), { rFwd: 62, lFwd: 62, rUp: -34, lUp: -34, bob: Math.sin(t * 38) * 0.012 }, track([[dur * 0.5, {}], [dur * 0.75, { turn: -28, nod: 4 }]], t))); fo[1].position.set(0.32 + sm(t, 0.3, dur) * 0.4, 0.7 - sm(t, 0.3, dur) * 0.55, 0.05);
      faceCam(cam, sm(t, 0, dur), [W[0], 4.99, W[2]], 60, { dist: 6.4, lens: 38, side: 0.5, push: 0.7 }); }; },
  // 53 "By sunrise, four hundred socks marched home."
  //   Blocking: (a) high and wide in gold morning light: a river of socks pours out of dryer nine, down the row and round to the baskets; (b) low: they hop one after another over the rim of the pink basket.
  (S, cam) => { const env = sudsPalace(S, { time: 'dawn', h: 6, m: 10, chair: false }); const n = 170, F = sockFlock(S, n, { seed: 14 }); const P0 = [[9.2, -5.2], [9.4, 6.6], [3.8, 10.8]], B = SUDS.baskets, LN = [[...P0, [-7.0, 10.6], [-10.2, 7.8]], [...P0, [-6.4, 10.0]], [...P0, [0.6, 9.2]]];
    return (t, dur) => { env.update(t); env.nine.open(1); env.nine.glow(0.5); const [k, lt] = seg(t, dur, [0.55]);
      F.update(t, (i, tt) => { const b = i % 3, pts = LN[b]; let d = (tt + 14) * 2.4 - i * 0.4; if (d < -1.2) return null; if (d < 0) { const p = arc([9.2, 2.2, -7.6], [9.2, 0, -5.2], 0.6, (d + 1.2) / 1.2); return { x: p[0], y: p[1], z: p[2], ry: 0, s: SS }; }
        const off = ((i * 7) % 5 - 2) * 0.24; for (let j = 0; j < pts.length - 1; j++) { const [ax, az] = pts[j], [bx, bz] = pts[j + 1], L = Math.hypot(bx - ax, bz - az); if (d <= L) { const u = d / L, g = sockInch(i, tt, 1.6), ry = Math.atan2(bx - ax, bz - az); return { x: lerp(ax, bx, u) + Math.cos(ry) * off, y: 0, z: lerp(az, bz, u) - Math.sin(ry) * off, ry, lean: g.lean * 0.7, sq: g.sq, s: SS }; } d -= L; }
        if (d > 1.3) return null; const e = pts[pts.length - 1], u = d / 1.3, p = arc([e[0], 0, e[1]], [B[b][0], 1.5, B[b][1]], 1.7, u); return { x: p[0], y: p[1], z: p[2], ry: Math.PI, lean: u * 3, s: SS }; });
      if (k === 0) camPath(cam, lt, [3.0, 4.8, 14.6], [3.5, 4.4, 13.8], [7.6, 0.4, 3.0], [7.8, 0.4, 3.0], 24); else camPath(cam, lt, [-2.4, 2.4, 14.4], [-3.0, 2.2, 13.8], [-6.2, 1.5, 8.6], [-6.4, 1.5, 8.6], 28); }; },
  // 54 "Mr. Dobbs got all six. He bought real shoes."
  //   Blocking: (a) Dobbs at the folding table, arms wide over six white socks hopping in a row on the table top (beam → gleeful); (b) under the table: brown lace-ups, socks pulled up, one foot tapping.
  (S, cam) => { const env = sudsPalace(S, { time: 'day', rules: true }); const A = dobbs(S, 'beam', [-3.0, 0, -1.5], 0, true); const six = Array.from({ length: 6 }, (_, i) => sockGuy(S, { col: 0xf6f1e6, cuff: 0x3a8ad8, toe: 0xdcdcdc, s: SS }).at(-5.4 + i * 0.95, T.top, T.z + 0.6, (i - 2.5) * 8));
    return (t, dur) => { env.update(t); const [k, lt] = seg(t, dur, [0.55]); A.setFace(t < dur * 0.3 ? 'beam' : 'gleeful'); A.pose(ps(idle(t), hit([[0, {}], [0.35, { rUp: 62, lUp: 62, rFwd: 50, lFwd: 50, nod: 12 }]], t), { rLeg: k ? Math.max(0, Math.sin(t * 9)) * 26 : 0 })); six.forEach((s, i) => s.update(t + i * 0.13, 'hop', { sp: 1.2, brow: 0.3 }));
      if (k === 0) camPath(cam, lt, [-3.2, 4.4, 11.8], [-3.0, 4.2, 10.6], [-3.0, 3.3, 0], [-3.0, 3.3, 0], 26); else camPath(cam, lt, [-9.4, 2.0, 0.0], [-8.9, 1.8, -0.2], [-3.0, 0.8, -1.5], [-3.0, 0.8, -1.5], 22); }; },
  // 55 "I nailed the rules to the wall."
  //   Blocking: Hank hammers the last nail into the SOCK RULES sheet on the notice board (determined), steps back half a pace and nods (proud).
  //   Camera: medium wide, slow push at the sheet.
  (S, cam) => { const env = sudsPalace(S, { time: 'day', rules: true }); const H = hank(S, 'determined', [-9.0, 0, -3.0], -42); const hm = new THREE.Group(); S.add(hm); const hd = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.5, 0.16), new THREE.MeshStandardMaterial({ color: 0x8a5a30 })); hd.position.y = 0.6; const hh = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.4, 0.4), new THREE.MeshStandardMaterial({ color: 0x5a5e68, metalness: 0.7, roughness: 0.3 })); hh.position.y = 1.4; hm.add(hd, hh);
    return (t, dur) => { env.update(t + 5); const te = dur * 0.66, sw = t < te ? Math.max(0, Math.sin(t * 13)) : 0; H.setFace(t < te ? 'determined' : 'proud'); H.pose(ps(idle(t), t < te ? { rUp: 64 + sw * 26, rFwd: 44 - sw * 20, turn: -20, lean: 4 } : hit([[te, { rUp: 60, rFwd: 40 }], [te + 0.25, { ...POSES.hips, nod: 8, lean: -4 }]], t)));
      const p = pinky(H, 'R'); hm.position.set(p.x, p.y - 0.2, p.z); hm.rotation.set(0, -0.7, 0.9 - sw * 0.9 + (t > te ? -0.9 : 0)); camPath(cam, sm(t, 0, dur), [-8.6, 5.0, 8.8], [-9.2, 5.0, 7.8], [-11.6, 5.0, -4.2], [-11.8, 5.0, -4.2], 24); }; },
  // 56 "Mrs. Vale read them twice. Then she saw her desk."
  //   Blocking: Mrs. Vale walks into her office reading the rules off a sheet, head going down the page, back to the top, down again (eyebrow → suspicious); on the last step she glances up toward the desk and stops dead (gasp).
  //   Camera: tracking medium, 3/4 front.
  (S, cam) => { const env = backOffice(S, {}); const A = vale(S, 'eyebrow', [-0.6, 0, 8.0], 180); const Q = queen(S, 0.3).at(-0.6, OFFICE26.desk.top, -1.8, 10); const pp = sheet26(S, [['SOCK RULES', `900 40px ${SANS}`, '#b8262a', 50], ['1. NO SANDALS.', `800 24px ${HAND}`, '#22242a', 50], ['2. inside out', `800 24px ${HAND}`, '#22242a', 40], ['3. NEVER hot', `800 24px ${HAND}`, '#22242a', 40]], [1.2, 1.5], { cw: 256 }); { const bk = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.5), new THREE.MeshStandardMaterial({ color: 0xf4efe0, roughness: 0.9 })); bk.rotation.y = Math.PI; bk.position.z = -0.01; pp.add(bk); }
    return (t, dur) => { S.userData.faceFill = 0.4; env.update(t); const w = sm(t, 0, dur * 0.62), t2 = dur * 0.7; A.root.position.set(-0.6, 0, 8.0 - w * 5.6); A.setFace(t < dur * 0.35 ? 'eyebrow' : t < t2 ? 'suspicious' : 'gasp'); Q.update(t, 'sit');
      A.pose(ps(t < dur * 0.62 ? walk(t, 0.9, 20) : idle(t), { rFwd: 56, lFwd: 56, rUp: -16, lUp: -16 }, t < t2 ? { nod: 17 + Math.sin(t * 4.8) * 9 } : ps(hit([[t2, { nod: 17 }], [t2 + 0.2, { nod: -2, lean: -7, bob: 0.06 }]], t), look(lookAt(A, [-0.6, 3.3, -1.8]), 0.8))));
      const a = pinky(A, 'R'), b = pinky(A, 'L'); pp.position.set((a.x + b.x) / 2, (a.y + b.y) / 2 + 0.25, (a.z + b.z) / 2 - 0.1); pp.rotation.set(0.35, 0, 0); camPath(cam, sm(t, 0, dur), [0.9, 5.4, -5.8], [0.7, 5.3, -5.4], [-0.6, 4.0, 4], [-0.6, 4.0, 2.4], 28); }; },
  // 57 "The pink sock was sitting on it. Waiting."
  //   Blocking: the old pink sock sits on the corner of the desk by the lamp, glasses on, tapping her toe, looking up at the door. The string wall soft behind her.
  //   Camera: close push along the desk top.
  (S, cam) => { const env = backOffice(S, {}); const Q = queen(S, 0.3);
    return (t, dur) => { S.userData.faceFill = false; env.update(t + 3); Q.at(-0.6, OFFICE26.desk.top + Math.max(0, Math.sin(t * 7)) * 0.03, -1.8, -18).update(t, 'sit', { brow: 0.3, tilt: Math.sin(t * 1.8) * 5, turn: Math.sin(t * 0.9) * 10 });
      camPath(cam, sm(t, 0, dur), [-1.9, 3.9, 2.6], [-1.6, 3.7, 1.6], [-0.6, 3.4, -1.8], [-0.6, 3.4, -1.8], 44); }; },
  // 58 "Thirty years," she whispered. "I wore sandals once."
  //   Blocking: (a) over the sock's shoulder: Mrs. Vale, close, eyes filling (tearful), barely moving her lips; (b) she opens both hands, the sock hops off the desk into them, and she lifts it to her cheek (weepy → happy).
  (S, cam) => { const env = backOffice(S, {}); const A = vale(S, 'tearful', [-0.6, 0, 1.3], 180); const Q = queen(S, 0.3);
    return (t, dur) => { S.userData.faceFill = 0.4; env.update(t + 6); const [k, lt] = seg(t, dur, [0.5]); const tc = dur * 0.5; A.setFace(t < tc ? 'tearful' : t < tc + 0.7 ? 'weepy' : 'happy'); const u = sm(t, tc + 0.15, tc + 0.6), lift = sm(t, tc + 0.7, dur);
      A.pose(ps(idle(t, 0.6), talk(t, t < tc ? 0.6 : 0.4), hit([[tc, { rFwd: 20, lFwd: 20 }], [tc + 0.25, { rFwd: 74 + lift * 30, lFwd: 74 + lift * 30, rUp: -20, lUp: -20, nod: 12 }]], t), { tilt: lift * 10 }));
      const a = pinky(A, 'R'), b = pinky(A, 'L'), hx = (a.x + b.x) / 2, hy = (a.y + b.y) / 2 - 0.1, hz = (a.z + b.z) / 2; const p = arc([-0.6, OFFICE26.desk.top, -1.8], [hx, hy, hz], 0.9, u); Q.at(u < 1 ? p[0] : hx, u < 1 ? p[1] : hy, u < 1 ? p[2] : hz, 0).update(t, 'stand', { brow: 0.6, lean: u >= 1 ? 8 : 0 });
      if (k === 0) camPath(cam, lt, [-0.2, 4.55, -5.4], [-0.3, 4.5, -5.0], [-0.6, 4.3, 1.3], [-0.6, 4.3, 1.3], 34); else camPath(cam, lt, [0.6, 4.5, -5.6], [0.4, 4.4, -5.2], [-0.6, 4.0, 1.0], [-0.6, 4.1, 1.0], 26); }; },
  // 59 "She cancelled the car wash."
  //   Blocking: Mrs. Vale rips the CAR WASH offer clean in two and throws the halves over her shoulders (cheerful). Camera: medium, quick push.
  (S, cam) => { const env = backOffice(S, {}); const A = vale(S, 'smug', [-1.4, 0, 1.8], 6); const hv = ['CAR', 'WASH'].map((s, i) => sheet26(S, [[s, `900 64px ${SANS}`, '#1c4a8a', 80], [i ? 'SOLD?' : 'OFFER', `800 30px ${SANS}`, '#b8262a', 50]], [0.95, 1.3], { cw: 200, bg: '#eaf4ff', border: '#1c4a8a' })); hv.forEach(h => h.material.side = THREE.DoubleSide);
    return (t, dur) => { env.update(t + 9); const t0 = 0.32, u = ramp(t, t0, dur); A.setFace(t < t0 ? 'smug' : 'cheerful'); A.pose(ps(idle(t), hit([[0, { rFwd: 80, lFwd: 80, rUp: -18, lUp: -18 }], [t0, { rFwd: 80, lFwd: 80, rUp: -18, lUp: -18 }], [t0 + 0.16, { rFwd: 60, lFwd: 60, rUp: 70, lUp: 70, nod: -8 }]], t)));
      hv.forEach((h, i) => { const sx = i ? 1 : -1; h.position.set(-1.4 + sx * (0.5 + u * 2.6), 4.0 + Math.sin(u * Math.PI) * 1.6 - u * 2.5, 2.9 - u * 1.2); h.rotation.set(u * 3 * sx, u * 2, sx * u * 2.5); });
      camPath(cam, sm(t, 0, dur), [-1.0, 4.5, 9.8], [-1.2, 4.45, 9.0], [-1.4, 4.0, 1.8], [-1.4, 4.0, 1.8], 28); }; },
  // 60 "Case closed."
  //   Blocking: a red SOLVED banner slaps across the string wall; Hank, front-left, dusts his hands (smug). Camera: wide, a jolt on the slap.
  (S, cam) => { const env = backOffice(S, { strings: 1 }); const H = hank(S, 'smug', [-2.6, 0, 2.8], 28); const B = OFFICE26.board; const sv = sheet26(S, [['SOLVED', `900 150px ${SANS}`, '#ffffff', 170]], [6.4, 2.2], { cw: 640, bg: '#c8262a', border: '#ffffff', pos: [B[0], B[1], B[2] + 0.4], rot: [0, 0, 0.12], glow: 0.25 });
    return (t, dur) => { env.update(t + 12); sv.scale.setScalar(hn([[0, 2.2], [0.16, 1]], t, x => x * x)); sv.visible = true; H.pose(ps(idle(t), { rFwd: 60 + Math.sin(t * 16) * 10, lFwd: 60 - Math.sin(t * 16) * 10, rUp: -20, lUp: -20 }));
      camPath(cam, sm(t, 0, dur), [1.2, 5.3, 9.2], [0.9, 5.3, 8.6], [-2.2, 5.1, -6], [-2.2, 5.1, -6], 24); shake(cam, t, 0.16, 0.8); }; },
  // 61 "Then this morning, she opened the break room cupboard."
  //   Blocking: Mrs. Vale pulls both cupboard doors open (happy): shelf after shelf of plastic tubs — not one lid. Her face drops (confused).
  //   Camera: medium wide, creeping in on the shelves.
  (S, cam) => { const env = backOffice(S, { strings: 1 }); const A = vale(S, 'happy', [3.3, 0, 2.4], 90);
    return (t, dur) => { env.update(t); const k = hn([[0.3, 0], [0.95, 1]], t); env.cup.open(k); A.setFace(t < 1.2 ? 'happy' : 'confused'); A.pose(ps(idle(t), anticipate(t, 0.3), hit([[0, { rFwd: 86, lFwd: 86 }], [0.3, { rFwd: 86, lFwd: 86 }], [0.9, { rFwd: 60, lFwd: 60, rUp: 50, lUp: 50, lean: -4 }], [1.3, { rFwd: 60, lFwd: 60, rUp: 50, lUp: 50, lean: -4 }], [1.6, { rFwd: 20, lFwd: 20, rUp: 10, lUp: 10, tilt: 10, turn: -20 }]], t)));
      camPath(cam, sm(t, 0, dur), [0.4, 4.7, 10.0], [1.2, 4.5, 9.0], [5.6, 3.9, 2.4], [5.8, 3.9, 2.4], 24); }; },
  // 62 "Hank," she said. "Where do all the lids go?"
  //   Blocking: (a) Mrs. Vale turns from the open cupboard with an empty tub in each hand (suspicious), talking; (b) Hank, coffee halfway to his mouth, freezes (happy → blank).
  (S, cam) => { const env = backOffice(S, { strings: 1 }); const A = vale(S, 'suspicious', [3.6, 0, 2.6], 14); const H = hank(S, 'happy', [-2.6, 0, 3.2], 24); const cup = coffeeCup26(S); const tm = [0x3aa8e8, 0xf06a9a].map(c => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.55, 0.8), new THREE.MeshStandardMaterial({ color: c, transparent: true, opacity: 0.8, roughness: 0.2 })); S.add(m); return m; });
    return (t, dur) => { env.update(t + 3); env.cup.open(1); const [k, lt] = seg(t, dur, [0.6]); const tc = dur * 0.6; A.setFace(t < 0.5 ? 'suspicious' : 'eyebrow'); A.pose(ps(idle(t), talk(t), { rFwd: 62, lFwd: 62, rUp: 16 + Math.sin(t * 5) * 6, lUp: 16 - Math.sin(t * 5) * 6 })); tm.forEach((m, i) => { const p = pinky(A, i ? 'L' : 'R'); m.position.set(p.x, p.y - 0.2, p.z + 0.3); m.rotation.y = t * (i ? 1 : -1) * 0.5; });
      H.setFace(t < tc + 0.3 ? 'happy' : 'blank'); H.pose(ps(idle(t, t < tc + 0.3 ? 1 : 0.2), hit([[tc, { rFwd: 70, rUp: -8 }], [tc + 0.25, { rFwd: 118, rUp: -14, nod: -4 }]], t))); hold(cup, H, 'R', [0, 0, 0.2]);
      if (k === 0) camPath(cam, lt, [2.6, 4.6, 10.0], [2.8, 4.5, 9.2], [3.8, 4.1, 2.6], [3.8, 4.1, 2.6], 30); else faceCam(cam, lt, [-2.6, 4.64, 3.2], 24, { dist: 6.8, lens: 36, side: 0.7 }); }; },
  // 63 "Something plastic just rolled past my foot."
  //   Blocking: floor level: a blue plastic lid rolls in on its edge, slows at Hank's sneakers, wobbles as if looking up at him, then shoots off; a small pink one hurries after it. Tilt up: Hank staring after them (bugeyes → exhausted).
  //   Camera: low track, then a tilt up to his face.
  (S, cam) => { const env = backOffice(S, { strings: 1 }); const H = hank(S, 'blank', [-1.2, 0, 3.4], 14); const L1 = lid26(S, 0x3aa8e8, 0.8), L2 = lid26(S, 0xf06a9a, 0.5); const cup = coffeeCup26(S);
    return (t, dur) => { env.update(t + 6); env.cup.open(1); const x1 = t < 1.5 ? lerp(8, 0.6, 1 - Math.pow(1 - ramp(t, 0, 1.1), 2)) : t < 2.2 ? 0.6 : lerp(0.6, -12, Math.pow(ramp(t, 2.2, 2.9), 2)); L1.position.set(x1, 0, 5.0); L1.rotation.z = -x1 / 0.8; L1.rotation.x = t > 1.1 && t < 2.2 ? Math.sin((t - 1.1) * 14) * 0.16 * Math.exp(-(t - 1.1) * 1.5) : 0;
      const x2 = lerp(8, -12, ramp(t, 2.3, 3.3)); L2.position.set(x2, Math.abs(Math.sin(t * 14)) * 0.15, 5.4); L2.rotation.z = -x2 / 0.5; const lk = lookAt(H, [t < 2.3 ? x1 : x2, 0.6, 5.2]);
      H.setFace(t < 1.6 ? 'blank' : t < 3.3 ? 'bugeyes' : 'exhausted'); H.pose(ps(idle(t, 0.4), { rFwd: 70, rUp: -8 }, t < 3.3 ? look(lk, 0.9) : hit([[3.3, look(lk, 0.9)], [3.6, { nod: 4, tilt: 6 }]], t))); hold(cup, H, 'R', [0, 0, 0.2]);
      const p = sm(t, 2.5, 3.3); const from = [lerp(0.8, 0.6, p), lerp(2.5, 3.9, p), lerp(10.4, 10.2, p)], to = [lerp(0.4, -1.2, p), lerp(0.4, 4.3, p), lerp(4.6, 3.4, p)]; camPath(cam, sm(t, 0, dur), from, [from[0] - 0.3, from[1], from[2] - 0.5], to, to, 27); }; },
];
