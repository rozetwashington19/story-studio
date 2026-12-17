// Episode 059 — I Bit the Hook on Purpose — lines 30–61: the bite, the way up, RESCUE 7, the deal, the donut from the clouds.
import * as THREE from 'three';
import { idle, walk, run, D, camPath as C, seg, hit, talk, lookAt, anticipate, pinky, sitOn, dust44, burst44, rings54, hookLine59, bait59, cocoa59, plaid59, signPost59, label59, glow59, carton59 } from '../../engine/kit.js';
import { wade, back, marge, hand_, towns, mk, kit, ps, ramp, sm, lerp, lerp3, place, faceCam, hd, hw, hn, sml, shake, look, face, V, allow, allowAll, W, DK, HK, bite, zipFx, puff, capMesh, CUP, MEGA, MAIL, DENT, PEARL, MAYOR, crowdP, P59 } from './common.js';

const hp = (H) => [H.position.x, H.position.y, H.position.z];
const W0 = [-1.6, 0, -2.6], M0 = [3.0, 0, -2.6];
const ALL = { pot: true, vest: true, blanket: true, cup: true };
// Wade on deck, fully rescued (pot, blanket, bib, cocoa)
const wadeD = (S, f, pos = W0, ry = 0) => wade(S, f, pos, ry, ALL);
const margeC = (S, f, pos = M0, ry = -28, o = { mega: false }) => kit(S, marge(S, f, pos, ry, o), { cup: true });
const bibProp = () => { const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: P59.orange, roughness: 0.6 }); for (const s of [-1, 1]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.6, 1.25), m); b.position.set(s * 0.55, 0, 0); g.add(b); } for (const y of [-0.4, 0.2]) { const b = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.08, 1.27), new THREE.MeshStandardMaterial({ color: 0x2a2a2a })); b.position.y = y; g.add(b); } return g; };
// the giant cheeseburger on the biggest hook, with Wade riding on the bun: ride(A, H, y, t)
const BS = 3.2;
const ride = (A, H, y, t, ry = -14) => { H.position.set(0, y, 0); H.bait.rotation.y = 0.3; place(A, 1.25, y + 0.76 * BS - 1.5 + 0.05, 0.7, ry); };
const RIDE = { rLeg: 90, lLeg: 90 };

export const SHOTS_B = [
  // 30 — I took one bite, and the town dropped away.   (also the HOOK, line 1)
  //   Blocking: (a) Wade, pot on his head, shuts his eyes and bites the rim of the giant cheeseburger. The line snaps tight. (b) from above: he is hanging off it by his teeth, legs kicking, and Low Tide is falling away under his boots.
  //   Camera: (a) 3/4 from the burger's side, a jolt on the bite (lens 30); (b) steep top shot riding up with him, the town shrinking (lens 26). SCALE SHOT.
  (S, cam) => { const E = W(S, cam); E.swarm(1); const A = wade(S, 'worried', [0.3, 0, 1.45], 168, { pot: true }); const H = HK(S, 'burger', BS); const fx = zipFx(S); E.key(6, 5, -3, 30, 0xfff0d8, 26);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.5]); const tb = d * 0.3, tt = Math.max(0, t - tb - 0.16), y = 7 * tt + 15 * tt * tt, ln = sm(t, tb - 0.22, tb);
      H.position.set(0, 5.0 + y + Math.sin(t * 1.3) * 0.1 * (1 - ln), -2); H.bait.rotation.y = 0; place(A, 0.3, y, 1.45, 168);
      A.pose(ps(tt > 0 ? { lean: -6, nod: -34, rLeg: -14 + Math.sin(t * 20) * 16, lLeg: 8 - Math.sin(t * 20) * 16, rUp: 34 + Math.sin(t * 17) * 14, lUp: 34 - Math.sin(t * 17) * 14 } : ps(idle(t), anticipate(t, tb), { lean: 15 * ln, nod: -8 * ln, rFwd: 30 * ln, lFwd: 30 * ln }))); face(A, t, [[0, 'worried'], [tb - 0.45, 'determined'], [tb - 0.12, 'bigmouth'], [tb + 0.12, 'bugeyes'], [d * 0.5, 'terror']]); fx(t, [0.3, 0, 1.45], tb + 0.16);
      if (k === 0) { C(cam, p, [7.9, 4.3, -4.0], [7.1, 4.5, -3.4], [0.2, 4.6 + y * 0.8, 0.75], [0.2, 4.8 + y * 0.8, 0.75], 30); shake(cam, t, tb, 0.8, 0.35); }
      else { C(cam, 0, [12.5, y + 10, -5.5], [12.5, y + 10, -5.5], [0.2, y + 3.8, 0.4], [0.2, y + 3.8, 0.4], 26); cam.rotation.z += Math.sin(t * 2.1) * 0.05; } }; },
  // 31 — Up past the whales. Up past the dark.
  //   Blocking: he has climbed onto the bun and rides it like a swing seat, one hand on the hook, pot crooked. A whale drifts by behind him and looks; he gives it a tiny wave. The water gets brighter.
  //   Camera: side-on medium wide, rising with him, whales sliding down the frame (lens 24). SCALE SHOT.
  (S, cam) => { const E = W(S, cam); const A = wade(S, 'awe', [0, 0, 0], -14, { pot: true }); const H = HK(S, 'burger', BS); E.whales.forEach(w => { w.visible = true; }); E.whales[0].scale.setScalar(1.7); E.whales[1].scale.setScalar(1.3); E.whales[1].rotation.y = Math.PI + 0.3; const base = S.fog.color.clone(), light = new THREE.Color(0x58c4ee); E.key(6, 60, 12, 0, 0xffffff, 1);
    const kl = new THREE.PointLight(0xeaffff, 40, 40, 1.4); S.add(kl);
    return (t, d) => { E.update(t); const p = t / d, y = 44 + 46 * p; ride(A, H, y, t); sitOn(A, y + 0.76 * BS + 0.05); E.whales[0].position.set(-34 + p * 16, 64, -17); E.whales[1].position.set(40 - p * 12, 96, -40); S.fog.color.copy(base).lerp(light, p * 0.8); kl.position.set(5, y + 5, 9);
      const wv = sm(t, d * 0.42, d * 0.55) * (1 - sm(t, d * 0.8, d * 0.92)); A.pose(ps(RIDE, idle(t, 0.7), { lUp: 132, lFwd: 0, rUp: 10 + wv * 96 + Math.sin(t * 12) * 10 * wv, bodyTilt: Math.sin(t * 1.4) * 3 }, look(lookAt(A, t < d * 0.75 ? [E.whales[0].position.x + 10, 64, -17] : [0, 300, 0]), 0.7))); face(A, t, [[0, 'terror'], [d * 0.2, 'awe'], [d * 0.45, 'nervous'], [d * 0.78, 'worried']]);
      C(cam, 0, [10.5, y + 3.0, 17], [10.5, y + 3.0, 17], [0.4, y + 3.6, 0], [0.4, y + 3.6, 0], 24); }; },
  // 32 — A shadow, as big as our whole street.
  //   Blocking: from below: Wade and his burger are a speck on a thread, and above them a hull lies across the light like a lid.
  //   Camera: worm's eye from under him, rising slower than he does (lens 20). SCALE SHOT, the hull's shadow does the work.
  (S, cam) => { const E = W(S, cam, { hull: true }); const A = wade(S, 'scared', [0, 0, 0], -14, { pot: true }); const H = HK(S, 'burger', BS); S.fog.color.set(0x3aa6d6); S.fog.far = 400;
    return (t, d) => { E.update(t); const p = t / d, y = 96 + 26 * p; ride(A, H, y, t); sitOn(A, y + 0.76 * BS + 0.05); A.pose(ps(RIDE, { lUp: 132, nod: -30, rUp: 30 })); C(cam, p, [5, y - 15, 8], [4, y - 12, 7], [0, 132, -1], [0, 140, -1], 20); }; },
  // 33 — Then a bright light. And a very loud voice.
  //   Blocking: (a) from the deck: the sea beyond the rail bursts open and Wade comes up on the davit line, burger and all, streaming water against the low sun. (b) his view: a searchlight swings into his eyes and whites out the frame; under it, a figure with a cone at its mouth (the mailman's memory, exactly).
  //   Camera: (a) low on the deck, tilt up with the splash (lens 22); (b) Wade's eye line, lamp flare (lens 22). PAYOFF of line 12; a white flash on the cut.
  (S, cam) => { const E = DK(S, cam); const A = wade(S, 'dizzy', [0, 0, 0], 0, { pot: true }); const H = HK(S, 'burger', BS); const M = marge(S, 'determined', [-3.4, 0, -1.4], 180), H0 = hand_(S, 0, 'gasp', [1.4, 0, -4.4], 170), H1 = hand_(S, 1, 'gasp', [6.4, 0, -4.6], 190); const sp = burst44(S, 70, 0xffffff), sp2 = burst44(S, 60, 0xd8f4ff); const fl = glow59(0xffffff, 60, 0); S.add(fl); const fd = new THREE.Vector3();
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.46]); const out = 0.25, y = hn([[0, -14], [out + 0.5, 3.6]], t) + Math.sin(t * 2) * 0.15; H.position.set(1.6, y, -13); H.bait.rotation.y = 0.3; place(A, 2.6, y + 0.76 * BS - 1.45, -12.4, 0); sitOn(A, y + 0.76 * BS + 0.05); A.pose(ps(RIDE, { lUp: 132, rUp: 40 + Math.sin(t * 9) * 20, bodyTilt: Math.sin(t * 5) * 5 })); face(A, t, [[0, 'dizzy'], [d * 0.46, 'wince']]);
      sp(t, [1.6, -3, -13], out, { speed: 14, size: 1.1, life: 1.1, up: 12, grav: 16 }); sp2(t, [1.6, -3, -13], out + 0.12, { speed: 9, size: 0.8, life: 1.0, up: 16, grav: 18 });
      [H0, H1].forEach((B, i) => B.pose(ps(idle(t, 1, i), hit([[0, {}], [out + 0.2, { rFwd: 120, rUp: 10, lean: -6 }]], t)))); M.pose(ps(idle(t), hit([[0, { rFwd: 40 }], [out + 0.35, MEGA]], t))); M.G(0);
      if (k === 0) { E.lamp(sm(t, out, out + 0.4) * 0.8); C(cam, p, [3.4, 2.2, 9.5], [3.0, 2.6, 8.2], [1.6, 2.4 + Math.max(0, y) * 0.9, -12], [1.6, 3.2 + Math.max(0, y) * 0.9, -12], 22); shake(cam, t, out, 0.7, 0.5); }
      else { const u = t - d * 0.46; E.lamp(1.1 + 7 * Math.exp(-u * 4.5)); C(cam, p, [0.3, 7.2, -11.6], [0.3, 6.8, -10.4], [-5.0, 5.6, -2.4], [-4.8, 5.5, -2.4], 22); cam.rotation.z += Math.sin(t * 1.6) * 0.06; cam.getWorldDirection(fd); fl.position.copy(cam.position).addScaledVector(fd, 4); fl.material.opacity = Math.exp(-u * 7); } }; },
  // 34 — "Got another one!"
  //   Blocking: Captain Marge, megaphone beside her cheek, bellows at the sea, then throws the good news over her shoulder at the crew, grinning. Sound rings roll out of the cone.
  //   Camera: close from the water side, low hero angle (lens 34).
  (S, cam) => { const E = DK(S, cam); E.lamp(1.0); const M = marge(S, 'yell', [-3.4, 0, -1.4], 180), H0 = hand_(S, 0, 'cheerful', [2.6, 0, 3.0], 170), H1 = hand_(S, 1, 'cheerful', [8.0, 0, 2.4], 190); const rg = rings54(S, 6, P59.orange);
    return (t, d) => { E.update(t); const tn = sm(t, d * 0.55, d * 0.7); M.pose(ps(idle(t), { rFwd: 104, rUp: 26, lUp: 30 + tn * 80, lean: 8 - tn * 8, turn: tn * 52 }, talk(t, 1))); M.G(0.15); face(M, t, [[0, 'yell'], [d * 0.6, 'cheese']]); const mp = M.mega.position; rg(t - 0.1, [mp.x, mp.y, mp.z - 1.6], [0, 0.1, -1], t < d * 0.6 ? 1 : 0, { len: 10, r0: 0.7, grow: 4, rate: 2.4 });
      [H0, H1].forEach((B, i) => { B.root.position.z = [3.0, 2.4][i] - sm(t, 0.1, d) * 2.6; B.pose(ps(run(t + i, 1.5, 40), { lean: 8 })); }); faceCam(cam, t / d, hw(M), 180, { dist: 7.8, lens: 34, side: 1.4, up: -0.3, look: -0.1, push: 0.8 }); }; },
  // 35 — Hands grabbed me. A blanket. A squeeze. Cocoa.
  //   Blocking: four beats, four cuts, one very confused bell-ringer: two deckhands seize him by the arms; a plaid blanket lands on him; the bearded one hugs him until his eyes bulge; a mug is pressed into his hand.
  //   Camera: (1) medium (lens 26) (2) closer from the right (lens 30) (3) tight on the squeeze (lens 36) (4) the mug and his blank face (lens 34).
  (S, cam) => { const E = DK(S, cam); const A = wadeD(S, 'dizzy'); A.vestOn(false); const H0 = hand_(S, 0, 'determined', [-6.4, 0, -2.4], 86), H1 = hand_(S, 1, 'determined', [3.4, 0, -2.4], -86); allow(S, ['hand0', 'wade'], ['hand1', 'wade']); const dust = puff(S, 8, 0xffffff);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.25, 0.5, 0.75]); const q = d * 0.25; A.blanket.visible = k >= 1; A.cup.visible = k >= 3; const sq = k === 2 ? Math.sin(p * Math.PI) : 0; A.root.scale.set(1 - sq * 0.14, 1 + sq * 0.05, 1);
      const in0 = sm(t, 0, q * 0.6), in1 = k === 2 ? sm(t, q * 2, q * 2 + 0.2) : 0; place(H0, lerp(-6.6, -4.5, in0) - (k === 3 ? 0.8 : 0), 0, -2.4, 86); place(H1, lerp(3.6, 1.35, Math.max(in0, 0)) - in1 * 0.75 + (k === 3 ? 1.0 : 0), 0, -2.5, -86);
      H0.pose(ps(idle(t), k === 0 ? { rFwd: 88, lFwd: 88, lean: 10 } : k === 1 ? hit([[q, { rUp: 150, lUp: 150 }], [q + 0.18, { rFwd: 70, lFwd: 70 }]], t) : k === 3 ? hit([[q * 3, { rFwd: 96, lean: 8 }], [q * 3 + 0.3, { rFwd: 30, lean: 0 }]], t) : { rFwd: 30, lFwd: 30 })); H1.pose(ps(idle(t, 1, 2), k === 0 ? { rFwd: 88, lFwd: 88, lean: 10 } : k === 2 ? { rFwd: 96, lFwd: 96, rUp: -26, lUp: -26, lean: 16 } : { rFwd: 20, lFwd: 20 })); face(H1, t, [[0, 'determined'], [q * 2, 'beam'], [q * 3, 'cheerful']]);
      if (k === 1) { const bs = hn([[q, 1.7], [q + 0.22, 1]], t); A.blanket.scale.set(bs, bs, bs); A.blanket.position.y = (bs - 1) * 3; } else { A.blanket.scale.set(1, 1, 1); A.blanket.position.y = 0; } dust(t, [-1.6, 2.4, -2.2], q + 0.2, 2.2, 0.5);
      A.pose(ps(idle(t, 0.5), k === 0 ? { rUp: 30 + Math.sin(t * 14) * 8, lUp: 30 - Math.sin(t * 14) * 8, bodyTilt: Math.sin(t * 9) * 4 } : k === 1 ? { bob: hn([[q + 0.16, 0], [q + 0.24, -0.16], [q + 0.5, 0]], t) } : k === 2 ? { rUp: 34, lUp: 34, bob: 0.1 * sq } : CUP)); A.H(t); face(A, t, [[0, 'dizzy'], [q, 'confused'], [q * 2 + 0.12, 'bugeyes'], [q * 3, 'blank']]);
      if (k === 0) C(cam, p, [-1.0, 4.2, 9.6], [-1.2, 4.2, 8.8], [-1.6, 3.8, -2.6], [-1.6, 3.8, -2.6], 26); else if (k === 1) C(cam, p, [2.2, 4.5, 6.4], [1.9, 4.5, 5.8], [-1.6, 3.7, -2.6], [-1.6, 3.7, -2.6], 30); else if (k === 2) C(cam, p, [-3.2, 4.7, 4.6], [-3.0, 4.7, 4.2], [-1.3, 4.3, -2.6], [-1.3, 4.3, -2.6], 36); else C(cam, p, [-0.2, 4.2, 5.2], [-0.4, 4.2, 4.6], [-1.5, 3.9, -2.6], [-1.5, 3.9, -2.6], 34); }; },
  // 36 — And over my head went the orange bib.
  //   Blocking: Marge tosses the ORANGE bib like a ring at a fair; it drops over the pot, over his face, and sits. He blinks at it.
  //   Camera: medium 3/4 past Marge's shoulder (lens 28).
  (S, cam) => { const E = DK(S, cam); const A = wadeD(S, 'blank'); A.vestOn(false); const M = marge(S, 'determined', [3.4, 0, -2.6], -86, { mega: false }); const bib = bibProp(); S.add(bib);
    return (t, d) => { E.update(t); const th = d * 0.2, on = d * 0.5, u = ramp(t, th, on - 0.12), dr = ramp(t, on - 0.12, on); const mh = pinky(M, 'R'); const px = lerp(1.6, -1.6, u), py = (u <= 0 ? mh.y + 0.6 : lerp(5.6, 7.6, Math.sin(u * Math.PI * 0.5))) - dr * dr * 4.4; bib.position.set(u <= 0 ? mh.x - 0.6 : px, py, -2.6); bib.rotation.set(0, 0, u < 1 ? (1 - u) * 1.3 : 0); bib.visible = t < on; A.vestOn(t >= on);
      M.pose(ps(idle(t), anticipate(t, th), hit([[0, { rFwd: 96, lFwd: 96, rUp: -12, lUp: -12 }], [th, { rFwd: 150, lFwd: 150, lean: 8 }], [th + 0.4, { rFwd: 40, lFwd: 40, lean: 0 }], [on + 0.3, { rFwd: 16, lFwd: 16, rUp: 34, lUp: 34 }]], t))); face(M, t, [[0, 'determined'], [on, 'proud']]);
      A.pose(ps(idle(t, 0.6), CUP, { bob: hn([[on, 0], [on + 0.08, -0.2], [on + 0.35, 0]], t), nod: sm(t, on + 0.3, on + 0.6) * 22 }, look(lookAt(A, t < on ? [bib.position.x, bib.position.y, -2.6] : hd(A)), t < on ? 0.5 : 0))); A.H(t); face(A, t, [[0, 'blank'], [th + 0.1, 'worried'], [on, 'wince'], [on + 0.3, 'confused']]);
      C(cam, t / d, [-3.4, 4.3, 9.4], [-3.0, 4.3, 8.4], [0.5, 4.4, -2.6], [0.3, 4.1, -2.6], 28); }; },
  // 37 — It said "Rescue Seven."
  //   Blocking: the label on the bib: RESCUE 7. Then up to his face as it lands: confusion, then the penny dropping.
  //   Camera: macro on the label, tilting up to a close-up (lens 46 → 36). PAYOFF of the orange bib (planted at 10–11).
  (S, cam) => { const E = DK(S, cam); const A = wadeD(S, 'confused');
    return (t, d) => { E.update(t); const up = sm(t, d * 0.42, d * 0.72); A.pose(ps(idle(t, 0.5), { rFwd: 58 - up * 30, rUp: -8, nod: 26 * (1 - up) })); A.H(t); face(A, t, [[0, 'confused'], [d * 0.62, 'whoa']]); C(cam, t / d, [-0.6, 3.5, 3.6], [-1.1, 4.5, 4.4], [-1.05, 3.45, -2.6], [-1.6, 4.55, -2.6], 46, 36); }; },
  // 38 — It wasn't a monster. It was a lifeboat.
  //   Blocking: the whole of RESCUE 7: orange hull, wheelhouse, seven fishing rods bent over the rail, blankets, cocoa urn, the crew — and one small man in a pot. Gulls. The sun going down.
  //   Camera: pull back and up off the deck until the boat is a toy on a gold sea (lens 22). SCALE SHOT, ≥ 40 % sky.
  (S, cam) => { const E = DK(S, cam); E.lamp(0.5); const A = wadeD(S, 'whoa'), M = marge(S, 'proud', M0, -28), H0 = hand_(S, 0, 'cheerful', [-6.4, 0, -0.6], 40), H1 = hand_(S, 1, 'cheerful', [8.4, 0, -1.2], -40);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), CUP, { turn: Math.sin(t * 1.6) * 40, nod: -6 })); A.H(t); face(A, t, [[0, 'whoa'], [d * 0.5, 'stunned']]); M.pose(ps(idle(t), { lUp: 30, rFwd: 30 })); M.G(-0.6); [H0, H1].forEach((B, i) => B.pose(ps(idle(t, 1, i), { rUp: 120 + Math.sin(t * 6 + i) * 20 })));
      C(cam, t / d, [-0.6, 4.6, 9.5], [20, 19, 58], [-1.2, 4.2, -2.6], [3, 9.5, -2], 22); }; },
  // 39 — "You're safe now, sir! You were at the bottom of the sea!"
  //   Blocking: (a) Marge, proud as a lighthouse, one hand on her chest, then jabbing a finger straight down at the water; Wade sips his cocoa and looks at her. (b) close on her, delighted with herself.
  //   Camera: (a) two-shot (lens 24); (b) close 3/4 push (lens 34).
  (S, cam) => { const E = DK(S, cam); const A = wadeD(S, 'flat', W0, 28), M = marge(S, 'cheerful', M0, -32);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.48]); M.pose(ps(idle(t), talk(t, 1), hit([[0, { lFwd: 80, lUp: -30 }], [d * 0.42, { lFwd: 80, lUp: -30 }], [d * 0.56, { lFwd: 50, lUp: 20, lean: 8 }]], t), look(lookAt(M, hd(A)), 0.4))); M.G(-0.7); face(M, t, [[0, 'cheerful'], [d * 0.5, 'eager']]);
      const sip = sml([[d * 0.1, 0], [d * 0.22, 1], [d * 0.36, 1], [d * 0.46, 0]], t); A.pose(ps(idle(t, 0.6), { rFwd: 58 + sip * 58, rUp: -8 - sip * 12 }, look(lookAt(A, hd(M)), 0.5))); A.H(t);
      if (k === 0) C(cam, p, [1.0, 4.3, 11.4], [0.9, 4.3, 10.4], [0.7, 4.0, -2.6], [0.7, 4.0, -2.6], 24); else faceCam(cam, p, hw(M), -32, { dist: 7.2, lens: 34, side: 0.9, up: -0.2, push: 0.7 }); }; },
  // 40 — "I live there."
  //   Blocking: Wade. Flat. He doesn't even lower the mug.
  //   Camera: close, front 3/4 (lens 36).
  (S, cam) => { const E = DK(S, cam); const A = wadeD(S, 'flat', W0, 28);
    return (t, d) => { E.update(t); A.pose(ps(idle(t, 0.5), CUP, talk(t, 0.8), { turn: 14 })); A.H(t); faceCam(cam, t / d, hw(A), 28, { dist: 7.0, lens: 36, side: -0.9, up: 0.2, look: 0.1, push: 0.5 }); }; },
  // 41 — "On purpose?"
  //   Blocking: Marge. Her head tips. Confused, then quietly appalled.
  //   Camera: close, front 3/4 (lens 36).
  (S, cam) => { const E = DK(S, cam); const M = marge(S, 'confused', M0, -32);
    return (t, d) => { E.update(t); M.pose(ps(idle(t, 0.6), talk(t, 0.9), { tilt: sm(t, 0, d * 0.4) * 12, lean: 6, turn: -12 })); M.G(-0.7); face(M, t, [[0, 'confused'], [d * 0.62, 'appalled']]); faceCam(cam, t / d, hw(M), -32, { dist: 7.0, lens: 36, side: 0.9, up: 0.1, push: 0.5 }); }; },
  // 42 — "It's a nice neighborhood. Good schools."
  //   Blocking: (a) Wade shrugs, mug and all, and takes a sip. (b) wider: Marge stares; behind them the two deckhands look at each other and one mouths "schools?".
  //   Camera: (a) close (lens 34); (b) wide two-shot with the crew behind (lens 24).
  (S, cam) => { const E = DK(S, cam); const A = wadeD(S, 'chill', W0, 28), M = marge(S, 'appalled', M0, -32), H0 = hand_(S, 0, 'confused', [-6.6, 0, -0.4], 60), H1 = hand_(S, 1, 'confused', [8.6, 0, -1.0], -60);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.55]); const sip = sml([[d * 0.6, 0], [d * 0.72, 1], [d * 0.9, 1]], t); A.pose(ps(idle(t, 0.6), talk(t, t < d * 0.55 ? 0.9 : 0), hit([[0, CUP], [d * 0.12, { rFwd: 58, rUp: 22, lUp: 40, lFwd: 20, bob: 0.08 }], [d * 0.34, { ...CUP, lUp: 8 }]], t), { rFwd: sip * 56 }, { turn: 14 })); A.H(t); face(A, t, [[0, 'chill'], [d * 0.34, 'happy']]);
      M.pose(ps(idle(t, 0.5), { lean: -4 }, look(lookAt(M, hd(A)), 0.5))); M.G(-0.7); [H0, H1].forEach((B, i) => { B.pose(ps(idle(t, 1, i), look(lookAt(B, hd(i ? H0 : H1)), 0.6 * sm(t, d * 0.6, d * 0.7)), hit([[0, {}], [d * 0.72 + i * 0.1, { rUp: 34, lUp: 34, bob: 0.06 }]], t), i === 0 ? talk(t, t > d * 0.7 ? 0.7 : 0) : {})); });
      if (k === 0) faceCam(cam, p, hw(A), 28, { dist: 7.4, lens: 34, side: -0.9, up: 0.1, push: 0.5 }); else C(cam, p, [1.2, 4.4, 13.4], [1.0, 4.4, 12.4], [0.8, 4.0, -2.4], [0.8, 4.0, -2.4], 24); }; },
  // 43 — Captain Marge opened her logbook.
  //   Blocking: (a) Marge thumps the big blue logbook open on its lectern and starts flipping pages with a wet finger. (b) over her shoulder: page after page of tally marks; Wade leaning in beyond.
  //   Camera: (a) low front of the lectern (lens 28); (b) high over her shoulder onto the pages (lens 30).
  (S, cam) => { const E = DK(S, cam); const A = wadeD(S, 'suspicious', [2.2, 0, -1.2], 60), M = marge(S, 'stern', [6.2, 0, -5.9], 0, { mega: false }); const piv = new THREE.Group(); piv.position.set(6.2, 3.2, -3.9); piv.rotation.x = -0.35; S.add(piv); const flip = new THREE.Group(); piv.add(flip); const pg = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.34), new THREE.MeshStandardMaterial({ color: 0xfbf8ea, side: THREE.DoubleSide })); pg.rotation.x = -Math.PI / 2; pg.position.set(0.57, 0.02, 0); flip.add(pg);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.5]); const ph = (t * 2.2) % 1; flip.rotation.z = Math.min(1, ph * 1.6) * Math.PI; M.pose(ps(idle(t, 0.5), { lean: 14, nod: 16, lFwd: 70, lUp: -14, rFwd: 66 + Math.sin(ph * Math.PI) * 20, rUp: -6 + Math.sin(ph * Math.PI) * 24 })); face(M, t, [[0, 'stern'], [d * 0.6, 'determined']]);
      A.pose(ps(idle(t, 0.6), CUP, { lean: 8 * sm(t, d * 0.3, d * 0.6) }, look(lookAt(A, [6.2, 3.2, -3.9]), 0.6))); A.H(t);
      if (k === 0) C(cam, p, [4.6, 2.6, 4.4], [4.9, 2.9, 3.4], [6.0, 4.0, -5], [6.0, 4.1, -5], 28); else C(cam, p, [9.8, 6.6, -7.0], [9.4, 6.4, -6.8], [5.4, 3.1, -3.0], [5.4, 3.1, -3.0], 30); }; },
  // 44 — "Four hundred rescues. And they all jump back in!"
  //   Blocking: Marge slaps the page, then jerks a thumb at the rail without looking — where a freshly rescued neighbour, blanket, bib, cocoa, steps over it and drops into the sea. Splash. She shuts her eyes.
  //   Camera: medium on Marge, the jumper small and sharp behind her (lens 26).
  (S, cam) => { const E = DK(S, cam); const M = marge(S, 'scold', [6.2, 0, -5.9], 0, { mega: false }), J = back(S, crowdP(12), 'jumper', 'happy', [10.7, 0, -6.9], 180); const sp = burst44(S, 50, 0xffffff);
    return (t, d) => { E.update(t); const th = d * 0.5; M.pose(ps(idle(t), talk(t, 1), anticipate(t, 0.3), hit([[0, { rFwd: 70 }], [0.3, { rFwd: 96, lean: 12 }], [0.5, { rFwd: 70, lean: 6 }], [th, { rFwd: 30, lUp: 70, lFwd: -10, lean: 0 }], [d * 0.85, { lUp: 20, rFwd: 20 }]], t))); face(M, t, [[0, 'scold'], [th, 'exhausted'], [d * 0.86, 'eyeroll']]);
      const j0 = d * 0.48, u = ramp(t, j0, j0 + 0.9); J.root.position.set(10.7, Math.sin(Math.min(1, u * 1.25) * Math.PI) * 4.2 - Math.max(0, u - 0.8) * 40, -6.9 - u * 4.2); J.pose(ps(u <= 0 ? ps(idle(t), { rUp: 150 + Math.sin(t * 8) * 14 }) : { rUp: 150, lUp: 150, rLeg: 30, lLeg: -30 })); J.H(t, 'L'); J.cup.visible = u < 0.8; sp(t, [10.6, -3, -11], j0 + 0.86, { speed: 9, size: 0.8, life: 0.9, up: 12, grav: 18 });
      C(cam, t / d, [3.6, 4.5, 4.6], [3.9, 4.5, 3.8], [7.6, 4.3, -6], [7.6, 4.3, -6], 26); }; },
  // 45 — "We thought you were going to eat us."
  //   Blocking: Wade plucks at the bib with two fingers, then points at the snack table. He is not angry. He is just putting it out there.
  //   Camera: close 3/4 (lens 34).
  (S, cam) => { const E = DK(S, cam); const A = wadeD(S, 'unimpressed', [2.2, 0, -1.2], 40);
    return (t, d) => { E.update(t); A.pose(ps(idle(t, 0.6), talk(t, 1), CUP, hit([[0, { lFwd: 70, lUp: -26 }], [d * 0.45, { lFwd: 70, lUp: -26 }], [d * 0.6, { lFwd: 30, lUp: 84 }]], t))); A.H(t); face(A, t, [[0, 'unimpressed'], [d * 0.6, 'eyebrow']]); faceCam(cam, t / d, hw(A), 40, { dist: 7.4, lens: 34, side: -0.8, up: 0.15, push: 0.6 }); }; },
  // 46 — "With cocoa?"
  //   Blocking: Marge snatches a mug off the lectern and holds it up between them like evidence.
  //   Camera: close on her and the mug (lens 34).
  (S, cam) => { const E = DK(S, cam); const M = margeC(S, 'appalled', [6.2, 0, -5.9], -14);
    return (t, d) => { E.update(t); M.pose(ps(idle(t), talk(t, 1), anticipate(t, d * 0.25), hit([[0, { lFwd: 60, lUp: -8 }], [d * 0.25, { lFwd: 130, lUp: 4, lean: 8 }], [d * 0.8, { lFwd: 126, lUp: 4, lean: 6 }]], t), { rUp: 30 })); M.H(t, 'L'); face(M, t, [[0, 'appalled'], [d * 0.3, 'yell'], [d * 0.8, 'appalled']]); faceCam(cam, t / d, hw(M), -14, { dist: 7.6, lens: 34, side: 0.6, up: 0.0, push: 0.6 }); }; },
  // 47 — For nineteen years, she'd been saving people who weren't drowning.
  //   Blocking: Marge sits down on the flares crate as if her strings were cut, megaphone hanging from one hand. Behind her, across the deck, the board: 19 YEARS · 400 RESCUES. Wade stands by with his mug and no idea what to do with his face.
  //   Camera: slow push from the bow side, the low sun behind her (lens 30). The colour goes from gold to rose here.
  (S, cam) => { const E = DK(S, cam); const M = marge(S, 'stunned', [6.5, 0, 1.7], -24), A = wadeD(S, 'worried', [1.6, 0, 0.4], 56);
    return (t, d) => { E.update(t); const sit = sm(t, 0.1, 0.9); M.root.position.y = lerp(0, 0.1, sit); if (sit > 0.5) sitOn(M, 1.62); M.pose(ps(idle(t, 0.5), sit > 0.5 ? { rLeg: 90, lLeg: 90 } : { rLeg: 40 * sit, lLeg: 40 * sit, bob: -sit }, { lean: 16 * sit, nod: 18 * sit, rFwd: 20, rUp: 6 })); M.G(-1.3); face(M, t, [[0, 'stunned'], [d * 0.4, 'sad']]);
      A.pose(ps(idle(t, 0.6), CUP, look(lookAt(A, hd(M)), 0.6), { lean: 3 })); A.H(t); face(A, t, [[0, 'worried'], [d * 0.6, 'nervous']]);
      C(cam, t / d, [4.6, 3.6, 14.2], [5.0, 3.4, 12.2], [4.6, 3.4, 1.3], [4.9, 3.3, 1.4], 28); }; },
  // 48 — She looked at her medals. Then she looked at the sea.
  //   Blocking: (a) the board on the wheelhouse: 19 YEARS · 400 RESCUES · 0 COMPLAINTS, five gold medals under it. (b) her face, turned to the water, the sun on the edge of it.
  //   Camera: (a) slow tilt down the board to the medals (lens 40); (b) close 3/4, push (lens 38).
  (S, cam) => { const E = DK(S, cam); const M = marge(S, 'sad', [6.5, 0, 1.7], -24);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.46]); sitOn(M, 1.62); M.pose(ps(idle(t, 0.5), { rLeg: 90, lLeg: 90, lean: 12, nod: 6, turn: 46 * sm(t, d * 0.46, d * 0.8), rFwd: 20 })); M.G(-1.3); face(M, t, [[0, 'sad'], [d * 0.8, 'tearful']]);
      if (k === 0) C(cam, p, [-9.9, 3.3, 4.4], [-10.3, 2.6, 3.6], [-10.65, 3.2, -2.56], [-10.65, 2.2, -2.56], 34); else faceCam(cam, p, hw(M), 4, { dist: 6.8, lens: 38, side: -0.6, up: 0.0, push: 0.8 }); }; },
  // 49 — "The cocoa is really good, though," I said.
  //   Blocking: Wade shuffles over and holds his mug up a little, like a toast nobody asked for. She looks up. The corner of her mouth goes.
  //   Camera: two-shot from the bow side, warm (lens 26).
  (S, cam) => { const E = DK(S, cam); const M = marge(S, 'sad', [6.5, 0, 1.7], -24), A = wadeD(S, 'nervous', [1.6, 0, 0.4], 56);
    return (t, d) => { E.update(t); sitOn(M, 1.62); const lk = sm(t, d * 0.5, d * 0.7); M.pose(ps(idle(t, 0.5), { rLeg: 90, lLeg: 90, lean: 12 - lk * 6, nod: 10 - lk * 14, turn: -30 * lk, rFwd: 20 })); M.G(-1.3); face(M, t, [[0, 'sad'], [d * 0.62, 'confused'], [d * 0.84, 'softsmile']]);
      const x = lerp(1.6, 2.2, sm(t, 0, d * 0.3)); place(A, x, 0, 0.9, 56); A.pose(ps(idle(t, 0.6), talk(t, 0.9), hit([[0, CUP], [d * 0.3, CUP], [d * 0.44, { rFwd: 96, rUp: 4, bob: 0.05 }]], t), look(lookAt(A, hd(M)), 0.5))); A.H(t); face(A, t, [[0, 'nervous'], [d * 0.5, 'cheerful']]);
      C(cam, t / d, [6.2, 3.5, 12.6], [5.8, 3.5, 11.4], [4.3, 3.5, 1.3], [4.3, 3.5, 1.3], 26); }; },
  // 50 — So we made a deal.
  //   Blocking: a handshake against the sun — one pumping shake, cocoa slopping.
  //   Camera: low between them, the sun flaring through the gap (lens 28). Low "hero" angle.
  (S, cam) => { const E = DK(S, cam); const A = wadeD(S, 'cheerful', [-0.3, 0, -1.5], 58), M = marge(S, 'happy', [2.4, 0, -1.5], -58, { mega: false }); allow(S, ['wade', 'marge']); A.cup.visible = false;
    return (t, d) => { E.update(t); const g = sm(t, 0.05, 0.4), pump = Math.sin(t * 9) * 6 * sm(t, 0.4, 0.6); A.pose(ps(idle(t, 0.6), { rFwd: 64 * g + pump, rUp: -10 * g, turn: -20 })); M.pose(ps(idle(t, 0.6, 2), { rFwd: 64 * g + pump, rUp: -10 * g, turn: 20 })); face(A, t, [[0, 'cheerful'], [d * 0.6, 'beam']]); face(M, t, [[0, 'happy'], [d * 0.6, 'cheerful']]);
      C(cam, t / d, [1.4, 2.4, 8.6], [1.2, 2.6, 7.6], [1.05, 3.5, -1.5], [1.05, 3.6, -1.5], 24); }; },
  // 51 — Now the hooks come down every Tuesday. It's taco night.
  //   Blocking: TACO TUESDAY bunting on the town hall. Five tacos arrive on five lines; five neighbours unhook them politely, and wave thank-you at the ceiling of the world.
  //   Camera: low wide, tilting up the lines (lens 22).
  (S, cam) => { const E = W(S, cam, { taco: true }); const spots = [[-8.6, 3.2], [-4.3, 0.6], [0, 3.6], [4.3, 0.8], [8.6, 3.4]]; const P = spots.map(([x, z], i) => towns(S, i + 18, 'eager', [x, 0, z], 0)), H = spots.map(() => HK(S, 'taco')), Tc = spots.map(() => { const b = bait59('taco'); b.scale.setScalar(0.9); b.visible = false; S.add(b); return b; });
    return (t, d) => { E.update(t); P.forEach((A, i) => { const g = d * (0.3 + i * 0.07), [x, z] = spots[i], dy = hn([[-0.4 + i * 0.1, 24], [g - 0.2, 0]], t), away = Math.pow(ramp(t, g + 0.25, g + 1.6), 2) * 60, got = t >= g; H[i].position.set(x + 0.9, 3.5 + dy + away, z + 1.3); H[i].bait.visible = !got; Tc[i].visible = got; const h = pinky(A, 'R'); Tc[i].position.set(h.x, h.y + 0.25, h.z + 0.1);
        A.pose(ps(idle(t, 1, i), hit([[0, { rUp: 16 }], [g - 0.25, { rFwd: 60, rUp: -8 }], [g, { rFwd: 84, rUp: -14 }], [g + 0.35, { rFwd: 70, rUp: -6, lUp: 150 }]], t), got ? { lUp: Math.sin(t * 9 + i) * 14, nod: -20 } : look(lookAt(A, hp(H[i])), 0.6))); face(A, t, [[0, 'eager'], [g, i % 2 ? 'beam' : 'cheerful']]); });
      C(cam, t / d, [-1.6, 1.6, 17.4], [-1.2, 1.9, 15.6], [0, 5.4, -3], [0, 7.2, -3], 22); }; },
  // 52 — We send the blankets back up. Washed.
  //   Blocking: Gus (back in uniform) hangs a folded stack of blankets on a hook and pats it twice; it goes up. Behind him, a washing line of plaid blankets sways in the current.
  //   Camera: medium, tilting up after the stack (lens 26).
  (S, cam) => { const E = W(S, cam, { taco: true }); const A = mk(S, MAIL, 'mail', 'cheerful', [-1.6, 0, 2], 24); const H = HK(S, 'blankets'); const ln = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 16, 5), new THREE.MeshBasicMaterial({ color: 0xf4f0e0 })); ln.rotation.z = Math.PI / 2; ln.position.set(0, 5.6, -8.5); S.add(ln);
    const bl = [...Array(5)].map((_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.6, 1, 4), plaid59(i % 2 ? 0x3a8a5a : 0xc8322a, i % 2 ? 0xf2c84a : 0x2a4a8a, 1, 1)); m.geometry.translate(0, -1.3, 0); m.position.set(-6 + i * 3, 5.6, -8.5); m.castShadow = true; S.add(m); return m; });
    return (t, d) => { E.update(t); bl.forEach((m, i) => { m.rotation.x = Math.sin(t * 1.4 + i) * 0.18; m.rotation.z = Math.sin(t * 0.9 + i * 2) * 0.04; }); const go = d * 0.45, up = Math.pow(ramp(t, go, go + 1.8), 2) * 46; H.position.set(-4.4, 3.6 + up + Math.sin(t * 2) * 0.05, 2.6);
      A.pose(ps(idle(t), hit([[0, { rFwd: 80, rUp: 26 }], [go - 0.5, { rFwd: 70, rUp: 30 }], [go - 0.38, { rFwd: 84, rUp: 30 }], [go - 0.26, { rFwd: 70, rUp: 30 }], [go - 0.14, { rFwd: 84, rUp: 30 }], [go + 0.3, { rFwd: 10, rUp: 150 }]], t), t > go + 0.3 ? { rUp: Math.sin(t * 9) * 14 } : {}, look(lookAt(A, hp(H)), 0.35), { bodyTurn: -10 })); face(A, t, [[0, 'cheerful'], [go, 'beam']]);
      const kk = sm(t, go, go + 1.2); C(cam, t / d, [1.4, 3.4, 13.4], [1.0, 3.6, 12.2], [-3.5, 4.2 + kk * 5, 1.5], [-3.5, 4.3 + kk * 5, 1.5], 24); }; },
  // 53 — Grandma Pearl goes up on Sundays. For the squeeze.
  //   Blocking: (a) Pearl, handbag on her arm, takes hold of an empty hook like a tram strap and rises, waving like the Queen. (b) on deck: the bearded deckhand hugs her off her feet; she beams over his arm.
  //   Camera: (a) medium, rising a little with her (lens 28); (b) close on her face in the hug (lens 32).
  (S, cam) => { const E = W(S, cam, { taco: true }); const base = [-38.5, 0, -6]; E.focus(base[0], base[2]); const A = mk(S, PEARL, 'pearl', 'beam', base, 20, 0.88), H = HK(S, 'none'); const bag = new THREE.Group(); const bm = new THREE.MeshStandardMaterial({ color: 0x8a2a4a, roughness: 0.5 }); const bb = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.7, 0.35), bm); const bh = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.05, 6, 14, Math.PI), bm); bh.position.y = 0.35; bag.add(bb, bh); S.add(bag);
    return (t, d) => { E.update(t); const y = Math.pow(ramp(t, d * 0.12, d * 0.6), 2) * 9; place(A, base[0], y, base[2], 20); A.pose(ps(idle(t, 0.6), { rUp: 168, lFwd: 40, lUp: 30 + Math.sin(t * 7) * 18, rLeg: Math.sin(t * 3) * 6, lLeg: -Math.sin(t * 3) * 6, turn: 14 })); const h = pinky(A, 'R'); H.position.set(h.x - 0.3, h.y - 0.4, h.z); const l = pinky(A, 'L'); bag.position.set(l.x, l.y - 0.2, l.z + 0.1); bag.rotation.y = 0.5;
      C(cam, t / d, [-33.4, 2.6, 3.2], [-33.8, 3.0 + y * 0.5, 2.4], [-38.2, 4.1 + y, -6], [-38.2, 4.2 + y, -6], 28); }; },
  //   (53b is its own shot so the two sets do not share a scene)
  // 54 — The mayor unpacked the town hall.
  //   Blocking: the mayor boots the last TOWN HALL carton off the steps, straightens his sash — and accepts a taco from a passing hook as if it were his idea.
  //   Camera: low medium 3/4, the hall and the TACO TUESDAY banner behind him (lens 28).
  (S, cam) => { const E = W(S, cam, { taco: true }); E.focus(-3, -8); const M = mk(S, MAYOR, 'mayor', 'grumpy', [-3.6, 0, -8.4], 24); const bx_ = carton59('TOWN HALL', 1.0); S.add(bx_); const H = HK(S, 'taco'); const Tc = bait59('taco'); Tc.scale.setScalar(0.9); S.add(Tc); const dust = puff(S, 8, 0xf2e2b8);
    return (t, d) => { E.update(t); const kt = d * 0.22, u = ramp(t, kt, kt + 0.8); bx_.position.set(-1.4 + u * 9, Math.sin(Math.min(1, u) * Math.PI) * 3, -7.2 + u * 5); bx_.rotation.set(u * 5, 0.3, u * 3); dust(t, [-1.6, 0.3, -7.4], kt, 2, 0.6); const g = d * 0.62, dy = hn([[kt + 0.3, 24], [g - 0.15, 0]], t), away = Math.pow(ramp(t, g + 0.2, g + 1.5), 2) * 60, got = t >= g; H.position.set(-5.2, 3.7 + dy + away, -7.0); H.bait.visible = !got; Tc.visible = got; const h = pinky(M, 'R'); Tc.position.set(h.x, h.y + 0.25, h.z + 0.1);
      M.pose(ps(idle(t), anticipate(t, kt), hit([[0, {}], [kt - 0.1, { lLeg: -30, lean: -4 }], [kt, { lLeg: 70, lean: -10 }], [kt + 0.3, { lLeg: 0, lean: 0 }], [g - 0.2, { rFwd: 50, rUp: 20 }], [g, { rFwd: 84, rUp: 16 }], [g + 0.4, { rFwd: 104, rUp: -6 }]], t), talk(t, got ? 0.5 : 0))); face(M, t, [[0, 'grumpy'], [kt + 0.3, 'stern'], [g - 0.3, 'suspicious'], [g + 0.3, 'smug']]);
      C(cam, t / d, [1.6, 2.4, 1.0], [1.0, 2.7, 0.2], [-3.6, 4.6, -8.4], [-3.6, 4.8, -8.4], 28); }; },
  // 55 — I still ring the bell. Now it means lunch.
  //   Blocking: Wade on the rope again — smiling this time — and four neighbours come running across the square with their arms up.
  //   Camera: low wide from the street, the bell swinging over all of it (lens 22).
  (S, cam) => { const E = W(S, cam, { taco: true }); const A = wade(S, 'cheerful', [12.7, 0, -4.4], -72, { pot: true }); const P = [0, 1, 2, 3].map(i => towns(S, i + 24, 'gleeful', [-8 - i * 4, 0, 0.5 + (i % 2) * 3.4], 90));
    return (t, d) => { E.update(t); const pull = Math.sin(t * 8); E.bell.rotation.z = Math.sin(t * 8 - 0.6) * 0.55; A.pose(ps({ rFwd: 118 + pull * 26, lFwd: 110 + pull * 26, rUp: -8, lUp: -8, lean: 6 + pull * 9, bob: -0.12 + pull * 0.12, rLeg: 6, lLeg: -8, turn: 46, nod: -6 }));
      P.forEach((B, i) => { B.root.position.x = Math.min(-2.5 - i * 4.3, -9 - i * 4.3 + t * 6.2); if (B.root.position.x >= -2.5 - i * 4.3 - 0.01) { B.pose(ps(idle(t, 1, i), { rUp: 150 + Math.sin(t * 10 + i) * 14, lUp: 150 - Math.sin(t * 10 + i) * 14, bob: Math.abs(Math.sin(t * 8 + i)) * 0.3 })); return; } const r = run(t + i * 0.3, 1.7, 44); B.pose(ps(r, { rUp: 130 + Math.sin(t * 10 + i) * 16, lUp: 130 - Math.sin(t * 10 + i) * 16, rFwd: 0, lFwd: 0 })); });
      C(cam, t / d, [2.0, 1.6, 11.4], [2.8, 1.9, 10.2], [9.0, 5.2, -4.4], [9.4, 5.6, -4.4], 22); }; },
  // 56 — I had just one question for the captain.
  //   Blocking: another evening on RESCUE 7: Wade and Marge side by side with their cocoa, old friends now. He raises a finger.
  //   Camera: two-shot, slow push; the clouds behind them (lens 26).
  (S, cam) => { const E = DK(S, cam); const A = wadeD(S, 'happy', W0, 26), M = margeC(S, 'chill', M0, -28);
    return (t, d) => { E.update(t); const q = d * 0.5; A.pose(ps(idle(t, 0.6), CUP, hit([[0, {}], [q, {}], [q + 0.25, { lFwd: 118, lUp: 8 }]], t), look(lookAt(A, hd(M)), 0.5 * sm(t, q - 0.2, q + 0.2)), { nod: -10 * sm(t, d * 0.2, d * 0.45) * (1 - sm(t, q - 0.2, q)) })); A.H(t); face(A, t, [[0, 'happy'], [d * 0.25, 'thinking']]);
      const sip = sml([[d * 0.15, 0], [d * 0.3, 1], [d * 0.55, 1], [d * 0.7, 0]], t); M.pose(ps(idle(t, 0.6, 2), { lFwd: 58 + sip * 58, lUp: -8 - sip * 12, rUp: 10 }, look(lookAt(M, hd(A)), 0.5 * sm(t, q, q + 0.3)))); M.H(t, 'L'); face(M, t, [[0, 'chill']]);
      C(cam, t / d, [1.0, 4.2, 11.8], [0.9, 4.2, 10.4], [0.7, 4.3, -2.6], [0.7, 4.4, -2.6], 26); }; },
  // 57 — "What's that?"
  //   Blocking: Wade points straight up past the brim of his pot, squinting.
  //   Camera: close and low, a lot of sky over him (lens 32).
  (S, cam) => { const E = DK(S, cam); const A = wadeD(S, 'confused', W0, 26);
    return (t, d) => { E.update(t); A.pose(ps(idle(t, 0.6), CUP, talk(t, 0.9), anticipate(t, 0.3), hit([[0, { lFwd: 118, lUp: 8 }], [0.3, { lFwd: 30, lUp: 150 }]], t), { nod: -24, turn: 10 })); A.H(t); face(A, t, [[0, 'confused'], [d * 0.6, 'suspicious']]); faceCam(cam, t / d, hw(A), 26, { dist: 7.6, lens: 32, side: -0.6, up: -1.3, look: 0.5, push: 0.5 }); }; },
  // 58 — A hook was coming down from the clouds.
  //   Blocking: the whole sky, and one thin line dropping out of the clouds toward the little orange boat. Two tiny heads tip back to watch it.
  //   Camera: very low on the deck, ultra wide, 70 % sky (lens 18). SCALE SHOT.
  (S, cam) => { const E = DK(S, cam); const A = wadeD(S, 'suspicious', W0, 26), M = margeC(S, 'confused', M0, -28); const H = hookLine59(S, 'donut', { len: 900 });
    return (t, d) => { E.update(t); H.position.set(3.67, lerp(52, 13, sm(t, -0.3, d * 1.1)), -0.88); H.rotation.z = Math.sin(t * 1.2) * 0.03; [A, M].forEach((B, i) => { B.pose(ps(idle(t, 0.6, i), i ? { lFwd: 58, lUp: -8 } : { ...CUP, lUp: 150, lFwd: 30 }, look(lookAt(B, hp(H)), 0.8))); B.H(t, i ? 'L' : 'R'); });
      C(cam, t / d, [10.5, 1.3, 13.5], [9.8, 1.4, 12.4], [2.8, 12.5, -2], [2.8, 14, -2], 18); }; },
  // 59 — It had a donut on it.
  //   Blocking: the pink donut with sprinkles (the mailman's donut, exactly) settles in front of Marge's nose and turns slowly. Her eyes go with it. Behind her, out of focus, Wade is shaking his head: no, no, no.
  //   Camera: close on her face past the donut (lens 40). PAYOFF of the donut (planted at 2–3).
  (S, cam) => { const E = DK(S, cam); const A = wadeD(S, 'worried', W0, 26), M = margeC(S, 'confused', M0, -28); const H = hookLine59(S, 'donut', { len: 900 });
    return (t, d) => { E.update(t); H.position.set(3.67 + Math.sin(t * 1.5) * 0.1, 4.42 + hn([[-0.2, 9], [d * 0.4, 0]], t) + Math.sin(t * 2.2) * 0.06, -0.88); H.bait.rotation.y = Math.sin(t * 1.3) * 0.6;
      M.pose(ps(idle(t, 0.6), { lFwd: 58 - sm(t, d * 0.5, d * 0.8) * 40, lUp: -8, lean: sm(t, d * 0.5, d * 0.9) * 6 }, look(lookAt(M, hp(H)), 0.5))); M.H(t, 'L'); face(M, t, [[0, 'confused'], [d * 0.4, 'ooh'], [d * 0.75, 'drool']]);
      A.pose(ps(idle(t, 0.6), CUP, { turn: 40 + Math.sin(t * 9) * 18 * sm(t, d * 0.45, d * 0.6), lUp: 40 * sm(t, d * 0.45, d * 0.6) })); A.H(t); face(A, t, [[0, 'worried'], [d * 0.45, 'scared']]);
      C(cam, t / d, [-0.75, 4.7, 6.0], [-0.45, 4.7, 5.3], [3.33, 4.5, -1.74], [3.33, 4.5, -1.74], 38); }; },
  // 60 — "Ooh," she said. "Free donut."
  //   Blocking: "Ooh. Free donut." She bites. She is gone — straight up into the gold, mug still in her hand for the first ten feet. It lands on the deck. Wade's reaching hand closes on nothing.
  //   Camera: two-shot, tilting up after her and back down to him (lens 24).
  (S, cam) => { const E = DK(S, cam); const A = wadeD(S, 'scared', W0, 40), M = margeC(S, 'drool', M0, -28); const H = hookLine59(S, 'donut', { len: 900 }); const sp = burst44(S, 24, 0xfff0c0);
    return (t, d) => { E.update(t); const tb = d * 0.6; const b = bite(M, H, t, { t0: -9, tb, base: M0, ry: -28, h: 260, dur: 1.0, side: 1.4 }); M.pose(ps(idle(t), b.u > 0 ? {} : ps(talk(t, t < tb - 0.25 ? 1 : 0), { lFwd: 18, lUp: 10 }), b.pose)); face(M, t, [[0, 'eager'], [tb - 0.12, 'bigmouth'], [tb + 0.1, 'bugeyes']]);
      const dr = t - tb - 0.3; if (dr > 0) { M.cup.position.set(3.0 + dr * 0.8, Math.max(0.3, 12 - dr * dr * 30), -2.2); M.cup.rotation.set(dr * 9, 0, dr * 6); } else M.H(t, 'L'); sp(t, [3.0, 5, -2.2], tb + 0.14, { speed: 5, size: 0.4, life: 0.6, up: 6 });
      A.pose(ps(idle(t, 0.6), CUP, anticipate(t, tb - 0.2), hit([[0, { lUp: 6 }], [tb - 0.3, { lUp: 6 }], [tb + 0.1, { lFwd: 110, lUp: 4, lean: 10 }], [tb + 0.8, { lFwd: 60, lUp: 6, lean: 0 }]], t), b.u > 0 ? { nod: -30 * sm(t, tb + 0.14, tb + 0.5), turn: 20 } : look(lookAt(A, hd(M)), 0.6))); A.H(t); face(A, t, [[0, 'scared'], [tb + 0.1, 'gasp'], [tb + 0.8, 'stunned']]);
      const kk = sm(t, tb + 0.14, tb + 0.55) * (1 - sm(t, tb + 0.9, d)); C(cam, t / d, [0.6, 3.6, 11.4], [0.4, 3.6, 10.6], [0.9, 4.4 + kk * 6, -2.6], [0.6, 4.4 + kk * 6, -2.6], 24); }; },
  // 61 — I'll get the blanket.
  //   Blocking: Wade, head tipped back, watching her go. Her captain's cap comes down out of the sky and lands on his pot. He doesn't react to that. He looks over at the blanket pile, and sighs.
  //   Camera: close, slow push to his eyes (lens 36). Ends on his face.
  (S, cam) => { const E = DK(S, cam); const A = wadeD(S, 'stunned', W0, 20); const cap = capMesh(); S.add(cap);
    return (t, d) => { E.update(t); const ld = d * 0.36, u = ramp(t, -0.3, ld), dn = sm(t, ld + 0.25, ld + 0.7), tn = sm(t, d * 0.6, d * 0.8); A.pose(ps(idle(t, 0.5), CUP, { nod: -30 * (1 - dn) + 2, turn: -34 * tn, bob: hn([[ld, 0], [ld + 0.07, -0.07], [ld + 0.3, 0]], t) - Math.sin(sm(t, d * 0.5, d * 0.75) * Math.PI) * 0.08 }, talk(t, t > d * 0.45 ? 0.7 : 0))); A.H(t); face(A, t, [[0, 'stunned'], [ld + 0.3, 'flat'], [d * 0.62, 'unimpressed']]);
      A.root.updateMatrixWorld(true); const top = A.pot.localToWorld(V(0, 0.42, 0)); cap.position.set(top.x + (1 - u) * Math.sin(t * 5) * 1.2, top.y + (1 - u) * 9, top.z); cap.rotation.set(u < 1 ? Math.sin(t * 6) * 0.4 : A.neck.rotation.x, 20 * D + (1 - u) * 3 + A.neck.rotation.y, u < 1 ? Math.cos(t * 5) * 0.4 : 0);
      faceCam(cam, t / d, hw(A), 20, { dist: 8.0, lens: 36, side: 0.7, up: 0.0, look: 0.2, push: 1.4 }); }; },
];
// 53b — the squeeze, on deck (second half of line 53)
export const SQUEEZE = (S, cam) => { const E = DK(S, cam); const A = mk(S, PEARL, 'pearl', 'beam', [-1.6, 0, -2.6], 0, 0.88), H1 = hand_(S, 1, 'beam', [0.5, 0, -2.9], -78), M = marge(S, 'cheerful', [6.0, 0, -4.2], -40); allow(S, ['hand1', 'pearl']);
  return (t, d) => { E.update(t); const sq = 0.5 + Math.sin(t * 5) * 0.5; H1.pose(ps(idle(t), { rFwd: 96, lFwd: 96, rUp: -26, lUp: -26, lean: 14 + sq * 4 })); A.root.position.y = 0.3 + sq * 0.25; A.pose(ps(idle(t), { rUp: 40, lUp: 40, rLeg: Math.sin(t * 8) * 14, lLeg: -Math.sin(t * 8) * 14, tilt: 8 })); face(A, t, [[0, 'beam'], [d * 0.6, 'delighted']]); M.pose(ps(idle(t), { lFwd: 96, lUp: 20 })); M.G(-0.7);
    faceCam(cam, t / d, hw(A), 0, { dist: 8.2, lens: 32, side: -1.2, up: 0.2, push: 0.6 }); }; };
