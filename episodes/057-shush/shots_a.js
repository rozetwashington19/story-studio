// Episode 057 (I Brought a Tuba to the Quiet Town) — lines 2–21: the rule, Bonnie + her tuba, the warning, the closet, the sneeze, the eye at the window.
import * as THREE from 'three';
import { idle, walk, D, camPath as C, seg, hit, talk, lookAt, anticipate, POSES, SIT, pinky, musicNotes, crowd33, dust44, rings54, sitOn, sitGround, feet26, label57, stickSign57, chalkShush57, pillow57, bonnieRoom57, closet57, cowField57 } from '../../engine/kit.js';
import { bonnie, mayor, shush, towns, mk, ps, ramp, sm, lerp, place, faceCam, hd, hw, hn, sml, shake, look, face, V, allowAll, scene, W, TUBA, PLAY, BOARD, MAIL, P57, slopeY57, SS } from './common.js';

export const GOLD = P57.gold;
const SOCKS = { sock: 0xf4f0e6, pattern: 'stripes', pcol: 0xd8342a };
const PEAK = [P57.peak[0], P57.peak[1], P57.peak[2]];
export const notes = (S, n = 12, col = GOLD) => musicNotes(S, n, col);
export const mtCam = (cam, p, lens = 40) => C(cam, p, [-14, 5, 12], [-13, 6, 6], [-3, 98, -238], [-2, 110, -238], lens);
const potMesh = () => { const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: 0x9aa0a8, metalness: 0.5, roughness: 0.3, emissive: 0x30343a }); const b = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.6, 0.8, 16), m); b.castShadow = true; g.add(b); for (const sx of [-1, 1]) { const h = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.1, 0.2), m); h.position.set(sx * 0.85, 0.25, 0); g.add(h); } return g; };

export const SHOTS_A = [
  // 2 — In this town, nobody makes a sound.
  //   Blocking: golden hour on the green. Frame 0: a cooking pot is already falling out of a man's hands. A neighbour slides in on her knees with a pillow and catches it — poof. A third puts a finger to his lips; all three look up at the mountain.
  //   Camera: low from Main Street, pushing in; the boarded-up bandstand and the mountain behind (lens 24).
  (S, cam) => { const E = W(S, cam, 'golden'); const A = towns(S, 2, 'terror', [-2.8, 0, 9.8], 14), B = towns(S, 5, 'gasp', [8.4, 0, 12.3], -90), K = towns(S, 7, 'gasp', [6.6, 0, 8.8], -30); const pot = potMesh(); S.add(pot); const pil = pillow57(0xd8e4f4, 2.2, 0.6, 1.5); S.add(pil); const dust = dust44(S, 10, 0xffffff);
    return (t, d) => { E.update(t); const land = 0.52; const u = ramp(t, 0, land); const bx = lerp(8.4, 2.6, sm(t, 0, land - 0.04)); place(B, bx, lerp(0, -1.15, sm(t, 0.08, land)), 12.3, -90); B.pose(ps({ lean: lerp(24, 58, sm(t, 0, land)), rFwd: 104, lFwd: 104, rLeg: -18, lLeg: 34, nod: -30 })); const a = pinky(B, 'R'), b = pinky(B, 'L'); pil.position.set((a.x + b.x) / 2 - 0.5, (a.y + b.y) / 2 + 0.15, (a.z + b.z) / 2); pil.scale.y = 1 - hn([[land, 0], [land + 0.1, 0.5], [land + 0.4, 0.15]], t);
      pot.position.set(lerp(-2.4, pil.position.x, u), t < land ? lerp(3.5, pil.position.y + 0.5, u * u) : pil.position.y + 0.45, 12.3); pot.rotation.z = u * 2.6; dust(t, [pil.position.x, 0.6, 12.3], land, 2.4, 0.7);
      A.pose(ps(idle(t), hit([[0, { rFwd: 96, lFwd: 96, rUp: 20, lUp: 20, lean: 18 }], [land + 0.25, { rFwd: 60, lFwd: 60, rUp: 34, lUp: 34, lean: -6 }], [d * 0.8, { rFwd: 20, lFwd: 20, lean: 2 }]], t), look(lookAt(A, t < land + 0.35 ? [pot.position.x, 2, 12] : PEAK), 0.5))); face(A, t, [[0, 'terror'], [land + 0.35, 'nervous'], [d * 0.82, 'relieved']]);
      K.pose(ps(idle(t, 1, 3), hit([[0, { rUp: 30, lUp: 30 }], [land + 0.3, { rFwd: 128, rUp: -12 }]], t), look(lookAt(K, t < land + 0.5 ? [0, 2, 12] : PEAK), 0.5))); face(K, t, [[0, 'gasp'], [land + 0.3, 'stern']]); face(B, t, [[0, 'gasp'], [land + 0.1, 'wince'], [d * 0.7, 'relieved']]);
      C(cam, t / d, [2.6, 2.3, 30], [2.0, 2.5, 27.4], [1.6, 3.6, 10], [1.6, 4.0, 10], 22); }; },
  // 3 — The mailman delivers in socks.
  //   Blocking: day. The mailman tiptoes along the carpet in striped socks — knees high, arms out for balance, a letter held like something breakable; he freezes mid-step and glances at the mountain.
  //   Camera: at sock height beside the carpet, tracking back a little; the post office and the church behind (lens 26).
  (S, cam) => { const E = W(S, cam, 'day'); E.focus(12, 12); const A = mk(S, MAIL, 'mail', 'determined', [15, 0, 12], -90); feet26(A, { R: SOCKS, L: SOCKS }); const let_ = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.6, 0.04), new THREE.MeshStandardMaterial({ color: 0xfbf8ee })); S.add(let_);
    return (t, d) => { E.update(t); const x = lerp(15.6, 11.2, sm(t, -0.2, d * 0.8)); place(A, x, 0, 12, -90); const w = walk(t, 0.56, 44), fr = sm(t, d * 0.72, d * 0.84); A.pose(ps({ rLeg: w.rLeg * (1 - fr) + 30 * fr, lLeg: w.lLeg * (1 - fr), bob: Math.abs(Math.sin(t * 4.5)) * 0.3 * (1 - fr) + 0.1 }, { rUp: 46 + Math.sin(t * 4.5) * 8, lUp: 40, lFwd: 40, lean: -5 }, look(lookAt(A, fr > 0.5 ? PEAK : [x - 4, 3, 13]), 0.6))); face(A, t, [[0, 'determined'], [d * 0.74, 'nervous']]);
      const h = pinky(A, 'L'); let_.position.set(h.x, h.y - 0.1, h.z); let_.rotation.y = 0.4; C(cam, t / d, [6.2, 0.9, 16.2], [5.8, 1.2, 15.4], [11.8, 1.9, 12], [11.2, 2.3, 12], 26); }; },
  // 4 — The church bell is stuffed with pillows.
  //   Blocking: the bell tower. The bell swings — soundlessly — pillows bulging out of the belfry; one works loose and tumbles down past us.
  //   Camera: tilt up the tower from the church door (lens 26).
  (S, cam) => { const E = W(S, cam, 'day'); E.focus(36, -10); const pl = pillow57(0xf4f0e6, 2.4, 1.6, 0.9); S.add(pl);
    return (t, d) => { E.update(t); E.bell.rotation.z = Math.sin(t * 5.2) * 0.4; E.pillows.scale.set(1 + Math.sin(t * 10.4) * 0.03, 1 - Math.sin(t * 10.4) * 0.03, 1); const u = ramp(t, d * 0.3, d * 1.05); pl.visible = u > 0; pl.position.set(38.4 - u * 1.5, 22.8 - u * u * 19 + Math.sin(u * 3.1) * 1.4, -13.4 + u * 7); pl.rotation.set(u * 4, u * 2, u * 3);
      C(cam, t / d, [36.4, 2.2, 10], [36.8, 3.4, 8], [38.8, 16, -16], [39, 23.2, -17], 26); }; },
  // 5 — On New Year's Eve, we hold up a sign: "Bang."
  //   Blocking: night on the green, seven townsfolk in party hats... no hats: scarves. They count down on their fingers, then all hold up a BANG sign at once (one a beat late), beaming in total silence.
  //   Camera: wide from Main Street, tilting up as the signs go up; the dark bandstand, the stars and the sleeping mountain behind (lens 21).
  (S, cam) => { const E = W(S, cam, 'night'); E.key(0, 6, 22, 3.2, 0, 0xffe2c0, 50); const P = [[-4.5, 13], [0, 13], [4.5, 13], [-6.75, 9.8], [-2.25, 9.8], [2.25, 9.8], [6.75, 9.8]].map(([x, z], i) => towns(S, i + 10, 'cheerful', [x, 0, z], 0)); const G = P.map((_, i) => { const g = stickSign57(i === 5 ? 'BANG?' : 'BANG', { w: 2.5, h: 1.2 }); S.add(g); return g; });
    return (t, d) => { E.update(t); const up = d * 0.42; P.forEach((A, i) => { const t0 = up + (i === 2 ? 0.34 : (i % 3) * 0.04); A.pose(ps(idle(t, 1, i), anticipate(t, t0), hit([[0, { rFwd: 30, rUp: 6 }], [t0 - 0.2, { rFwd: 24, rUp: 6 }], [t0, { rFwd: 152, rUp: 10 }], [t0 + 0.3, { rFwd: 146, rUp: 12 }]], t), { nod: -6, lUp: 8 })); face(A, t, [[0, i % 2 ? 'eager' : 'cheerful'], [t0, i === 2 ? 'nervous' : 'beam']]); const h = pinky(A, 'R'); G[i].position.set(h.x, h.y + 2.3, h.z + 0.1); G[i].rotation.z = Math.sin(t * 5 + i) * 0.04 * ramp(t, t0, t0 + 0.2); });
      C(cam, t / d, [0.6, 3.0, 28.5], [0.2, 3.5, 26], [0, 5.0, 11], [0, 6.2, 11], 21); }; },
  // 6 — I'm Bonnie. I play the tuba.
  //   Blocking: golden hour. (a) Bonnie marches in past WELCOME TO PINDROP (shhh), tuba round her, beaming. (b) she stops, pats the tuba like a dog.
  //   Camera: (a) low 3/4 from Main Street, the sign over her shoulder (lens 24); (b) close, front 3/4, push (lens 30).
  (S, cam) => { const E = W(S, cam, 'golden'); E.focus(-36, 16); const A = bonnie(S, 'cheerful', [-41, 0, 18.5], 90);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.5]); if (k === 0) { const x = lerp(-39.2, -35.6, t / (d * 0.5)); place(A, x, 0, 18.5, 80); const w = walk(t, 1.15, 34); A.pose(ps({ rLeg: w.rLeg, lLeg: w.lLeg, bob: w.bob }, TUBA, { turn: -30 })); C(cam, p, [-30.5, 2.6, 31], [-31, 2.8, 29.6], [-35.6, 4.9, 14.5], [-35.6, 5.2, 14.5], 24); }
      else { place(A, -35.4, 0, 18.5, 40); const u = t - d * 0.5; A.pose(ps(idle(t), TUBA, hit([[0, {}], [0.25, { rFwd: 30, rUp: 24 }], [0.45, { rFwd: 44, rUp: 6 }], [0.6, { rFwd: 30, rUp: 22 }], [0.8, {}]], u), talk(t, 0.8))); face(A, t, [[0, 'cheerful'], [d * 0.8, 'beam']]); faceCam(cam, p, hw(A), 40, { dist: 7.6, lens: 30, side: -1.2, up: 0.1 }); } }; },
  // 7 — The ad said "quiet little town". Perfect for practising.
  //   Blocking: she holds the newspaper cutting up in front of her face (QUIET LITTLE TOWN · room to let) — then lowers it: the happiest tuba player alive, and the quiet town behind her.
  //   Camera: close, front; the cutting fills the frame until it drops (lens 36).
  (S, cam) => { const E = W(S, cam, 'golden'); E.focus(-36, 16); const A = bonnie(S, 'beam', [-35.4, 0, 18.5], 30); const ad = label57([['ROOM TO LET', 0.55, '#7a2a22'], ['QUIET', 1.2], ['LITTLE TOWN', 1.0], ['perfect for a rest', 0.45, '#5a5a5a']], { w: 2.3, h: 1.9, bg: '#f2ead0', fg: '#1e1a16' }); S.add(ad);
    return (t, d) => { E.update(t); const dn = sml([[d * 0.46, 0], [d * 0.62, 1]], t); A.pose(ps(idle(t), TUBA, { rFwd: 128 - dn * 50, rUp: -22 + dn * 16, nod: -4 + dn * 2 }, talk(t, 0.6 * dn))); face(A, t, [[0, 'eager'], [d * 0.5, 'beam']]); A.root.updateMatrixWorld(true); const q = A.body.localToWorld(V(-0.25, 2.62 - dn * 1.75, 1.7 - dn * 0.3)); ad.position.copy(q); ad.rotation.set(-0.1 - dn * 0.5, 30 * D, Math.sin(t * 3) * 0.02);
      faceCam(cam, t / d, hw(A), 30, { dist: 6.2, lens: 36, side: -0.5, up: 0.0, look: -0.15, push: 0.5 }); }; },
  // 8 — I honked once, and nine people jumped on me.
  //   Blocking: the green. Bonnie plays ONE note (gold rings, 0.3 s) — and nine townsfolk dive in from every side at once and bury her; only the bell of the tuba sticks out. One last tiny note escapes.
  //   Camera: wide and low from Main Street, a push and a shake when the pile lands (lens 24).
  (S, cam) => { const E = W(S, cam, 'golden'); const A = bonnie(S, 'beam', [0, 0, 11.5], 0); const P = [...Array(9)].map((_, i) => towns(S, i + 20, ['terror', 'gasp', 'appalled', 'bugeyes', 'yell', 'terror', 'gasp', 'stern', 'appalled'][i], [0, 0, 0], 0)); allowAll(S, ['bonnie', ...P.map((_, i) => 'town' + (i + 20))]); const rg = rings54(S, 5, GOLD), nt = notes(S, 8), dust = dust44(S, 16, 0xe8e0c8);
    return (t, d) => { E.update(t); const hk = 0.28, pile = 0.95; A.pose(ps(idle(t), TUBA, anticipate(t, hk), t < pile ? PLAY(t, ramp(t, hk, hk + 0.1) * (1 - ramp(t, 0.6, 0.75))) : { lean: 30, nod: 20 })); A.root.position.y = -1.3 * sm(t, pile - 0.1, pile + 0.1); face(A, t, [[0, 'beam'], [0.62, 'gasp'], [pile, 'dizzy']]); const bl = A.bell(); rg(t - hk, [bl.x, bl.y, bl.z], [0.2, 1, 0.3], t > hk && t < 0.8 ? 1 : 0, { len: 14, r0: 0.8, grow: 5, rate: 1.6 }); nt.update(t, bl, (t > hk && t < 0.9 ? 1 : 0) + (t > d * 0.82 ? 0.9 : 0), { up: 5, spread: 2, size: 0.7, speed: 0.6 });
      P.forEach((B, i) => { const a = (52 + i * 32) * D, t0 = 0.5 + (i % 3) * 0.06, u = ramp(t, t0, t0 + 0.42), e = u * u * (3 - 2 * u), r0 = 13, r1 = 1.5 + (i % 3) * 0.55; const r = lerp(r0, r1, e); B.root.position.set(Math.sin(a) * r, Math.sin(u * Math.PI) * 3.2 + e * (0.3 + (i % 3) * 0.95), 11.5 + Math.cos(a) * r * 0.8); B.root.rotation.y = a + Math.PI; B.pose(u < 0.05 ? ps(walk(t, 1.7, 46), { lean: 20 }) : { lean: 30 + e * 46, rFwd: 120, lFwd: 120, rLeg: -20 * e, lLeg: 16 * e, bob: Math.sin(t * 9 + i) * 0.03 }); });
      dust(t, [0, 0.4, 11.5], pile, 3, 0.8); C(cam, t / d, [1.6, 2.6, 25.5], [0.9, 2.2, 22.8], [0, 3.8, 11.5], [0, 2.8, 11.5], 24); shake(cam, t, pile, 1.0, 0.45); }; },
  // 9 — The mayor held up his chalkboard: "The Shush will hear you."
  //   Blocking: Bonnie, bun askew, dizzy. Mayor Mimms — finger on his moustache first — turns his tiny chalkboard round: THE SHUSH WILL HEAR YOU. He taps it twice.
  //   Camera: (a) two-shot from Main Street (lens 22); (b) close on the board with his stern face over it (lens 34).
  (S, cam) => { const E = W(S, cam, 'golden'); const A = bonnie(S, 'dizzy', [3.3, 0, 11], -32), M = mayor(S, 'stern', [-2.1, 0, 11], 28);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.4]); const tp = hn([[d * 0.55, 0], [d * 0.62, 1], [d * 0.7, 0], [d * 0.77, 1], [d * 0.86, 0]], t); M.pose(ps(idle(t, 0.6), BOARD, hit([[0, { rFwd: 68, rUp: -30, nod: 6 }], [d * 0.22, { nod: 0 }]], t), { lean: 4 + tp * 3, bob: tp * 0.04 }, look(lookAt(M, hd(A)), 0.5))); M.H(tp * 0.08, Math.sin(t * 2) * 0.02); face(M, t, [[0, 'stern'], [d * 0.6, 'scold']]);
      A.pose(ps(idle(t), TUBA, { tilt: 6 * Math.sin(t * 2.4) * (1 - ramp(t, 0.8, 1.2)) }, look(lookAt(A, [M.board.position.x, M.board.position.y, M.board.position.z]), 0.5))); face(A, t, [[0, 'dizzy'], [0.9, 'confused'], [d * 0.8, 'nervous']]);
      if (k === 0) C(cam, p, [0.9, 4.2, 23], [0.7, 4.3, 21.4], [0.6, 4.0, 11], [0.6, 4.05, 11], 22); else { const b = M.board.position; C(cam, p, [b.x + 1.6, 4.3, b.z + 6.4], [b.x + 1.2, 4.2, b.z + 5.4], [b.x, 3.85, b.z], [b.x, 3.9, b.z], 34); } }; },
  // 10 — The Shush lives on the mountain. Ears like sails.
  //   Blocking: dusk. (a) the mayor's other chalkboard: a drawing of a thing with huge ears coming down a mountain, little people running. (b) the real mountain against the sunset — and its top has two crags exactly like those ears.
  //   Camera: (a) close on the drawing, his finger tracing the ears (lens 36); (b) long-lens push up to the peak (lens 40).
  (S, cam) => { const E = W(S, cam, 'dusk'); const M = mayor(S, 'stern', [-2.1, 0, 11], 20); M.board.visible = false; const dr = chalkShush57(2.5, 1.9); S.add(dr);
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.42]); M.pose(ps(idle(t, 0.6), BOARD, { nod: 8, lean: 4 })); M.H(0.1); dr.position.copy(M.board.position); dr.rotation.copy(M.board.rotation); dr.rotation.z = Math.sin(t * 9) * 0.015;
      if (k === 0) { const b = dr.position; C(cam, p, [b.x + 0.9, 3.7, b.z + 5.2], [b.x + 0.5, 3.6, b.z + 4.2], [b.x, 3.4, b.z], [b.x, 3.45, b.z], 38); } else mtCam(cam, p); }; },
  // 11 — Make one noise, and it comes down for you.
  //   Blocking: Bonnie hugs the tuba a little tighter, eyes sliding up to the mountain; a gulp.
  //   Camera: close on her, front 3/4, slow push (lens 34).
  (S, cam) => { const E = W(S, cam, 'dusk'); const A = bonnie(S, 'nervous', [3.3, 0, 11], -32); E.key(0.5, 5.5, 16, 1.2);
    return (t, d) => { E.update(t); A.pose(ps(idle(t), TUBA, { rUp: -16 - sm(t, 0.2, 0.7) * 8, lUp: -4 - sm(t, 0.2, 0.7) * 8 }, hit([[0, { turn: 10, nod: 0 }], [d * 0.45, { turn: 38, nod: -16 }]], t), { bob: -hn([[d * 0.7, 0], [d * 0.78, 0.07], [d * 0.9, 0]], t) })); face(A, t, [[0, 'nervous'], [d * 0.5, 'worried'], [d * 0.78, 'wince']]);
      faceCam(cam, t / d, hw(A), -32, { dist: 6.9, lens: 32, side: -0.9, up: 0.1 }); }; },
  // 12 — So I practised in a closet, under nine blankets.
  //   Blocking: the closet. Bonnie on the floor under a mound of nine quilts with one more over her head; only her face and the bell of the tuba stick out. She plays; the whole mound pumps with every note; grey little notes plop out and die.
  //   Camera: from the bedroom looking in between the closet doors, slow push (lens 28).
  (S, cam) => { const E = closet57(S); const A = bonnie(S, 'determined', [0, 0, -0.5], 0); sitGround(A); A.blob.visible = false; const nt = notes(S, 5, 0xa8a8b8); E.key(0.6, 3.8, 4.2, 2.2);
    return (t, d) => { E.update(t); const pl = sm(t, 0.25, 0.5); A.pose(ps(SIT, TUBA, PLAY(t, pl))); face(A, t, [[0, 'determined']]); E.heap.scale.y = 0.6 * (1 + Math.abs(Math.sin(t * 7)) * 0.035 * pl); E.hood.position.y = 4.35 + Math.abs(Math.sin(t * 7)) * 0.05 * pl; nt.update(t, A.bell(), 0.75 * pl, { up: -1.6, spread: 1.0, size: 0.34, speed: 0.5 });
      C(cam, t / d, [1.0, 4.4, 10], [0.6, 4.1, 7.9], [0.5, 3.2, 0], [0.5, 3.3, 0], 28); }; },
  // 13 — With a sock in the tuba.
  //   Blocking: the bell of the tuba, a striped sock stuffed in it, puffing up like a frog's throat on every note.
  //   Camera: close on the bell, her eyes just in frame below it (lens 40).
  (S, cam) => { const E = closet57(S); const A = bonnie(S, 'determined', [0, 0, -0.5], 0, { sock: true }); sitGround(A); A.blob.visible = false; E.key(0.6, 3.8, 4.2, 2.2); E.heap.scale.y = 0.6;
    return (t, d) => { E.update(t); A.pose(ps(SIT, TUBA, PLAY(t, 1))); const pf = Math.abs(Math.sin(t * 7)); A.tuba.userData.sock.scale.set(0.9 * (1 + pf * 0.3), 0.9 * (1 + pf * 0.12), 0.9 * (1 + pf * 0.3)); face(A, t, [[0, 'determined'], [d * 0.6, 'unimpressed']]); const b = A.bell();
      C(cam, t / d, [b.x + 1.4, b.y + 0.9, 6.0], [b.x + 0.9, b.y + 0.7, 5.0], [b.x - 0.5, b.y - 0.5, b.z], [b.x - 0.5, b.y - 0.4, b.z], 40); }; },
  // 14 — It sounded like a sad cow, far away.
  //   Blocking: a hill pasture at golden hour. One cow, chewing. A few grey notes drift in from far off; she stops, lifts her head, looks left, looks right — and looks straight at us, offended.
  //   Camera: medium on the cow, front 3/4, drifting in; big sky and clouds behind (lens 28).
  (S, cam) => { const E = cowField57(S); const cow = E.cow; cow.rotation.y = 0.5; const nt = notes(S, 6, 0xb8b8c8);
    return (t, d) => { E.update(t); const h = cow.userData.head; const up = sm(t, d * 0.2, d * 0.42); h.rotation.x = 0.7 * (1 - up) + Math.sin(t * 9) * 0.03 * (1 - up); h.rotation.y = sml([[d * 0.42, 0], [d * 0.56, -0.6], [d * 0.72, 0.5], [d * 0.9, -0.15]], t); nt.update(t, { x: -9, y: 3.4, z: 2 }, 0.9, { up: 1.2, spread: 6, size: 0.5, speed: 0.5 });
      C(cam, t / d, [5.6, 2.6, 9.2], [4.8, 2.8, 7.8], [0.6, 3.1, 1.4], [0.6, 3.3, 1.4], 28); }; },
  // 15 — Then, on Thursday night, I sneezed.
  //   Blocking: her room, night, lamp on. Bonnie sits on the edge of the bed, tuba on her lap. A feather from a pillow taped to the wall drifts down onto her nose. Wince… head back… SNEEZE (0.72): she folds in half, the room jumps, a pillow drops off the wall.
  //   Camera: medium from the middle of the room, creeping in; shake on the sneeze (lens 24).
  (S, cam) => { const E = bonnieRoom57(S); const A = bonnie(S, 'happy', [3.9, 0, -1], -90); sitOn(A, 1.9); E.key(-1, 4.6, 1.5, 1.6); const fe = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.16), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })); S.add(fe); const pl = pillow57(0xe8f0d8, 2.2, 1.5, 0.55); S.add(pl);
    return (t, d) => { E.update(t); const sn = d * 0.74; const h = hw(A); const fu = ramp(t, 0, sn * 0.62); fe.position.set(h[0] - 0.75 + Math.sin(t * 4) * 0.5 * (1 - fu), h[1] + 0.1 + (1 - fu) * 4.4, h[2] + Math.cos(t * 3) * 0.3 * (1 - fu)); fe.rotation.set(t * 3, t * 2, 0.4); fe.visible = t < sn;
      A.pose(ps(SIT, TUBA, idle(t, 0.5), hit([[0, { nod: 4 }], [sn * 0.62, { nod: 2 }], [sn - 0.12, { nod: -26, lean: -12 }], [sn, { nod: 30, lean: 34 }], [sn + 0.3, { nod: 8, lean: 6 }]], t), { tilt: Math.sin(t * 30) * 2 * ramp(t, sn * 0.62, sn - 0.1) * (t < sn ? 1 : 0) })); face(A, t, [[0, 'happy'], [sn * 0.62, 'wince'], [sn - 0.06, 'yell'], [sn + 0.22, 'terror']]);
      const u = ramp(t, sn + 0.05, sn + 0.6); pl.position.set(7.6 - u * 0.6, 6.6 - u * u * 4.6, -1.5); pl.rotation.set(0, -Math.PI / 2, u * 1.2);
      C(cam, t / d, [-3.8, 3.9, 0.9], [-2.6, 4.0, 0.1], [3.4, 3.9, -0.5], [3.4, 3.8, -0.5], 24); shake(cam, t, sn, 1.2, 0.5); }; },
  // 16 — The mountain opened two eyes.
  //   Blocking: night. The peak with its two crags. A slit of yellow… then two enormous round eyes snap open, looking straight down at the town.
  //   Camera: the same long-lens push as line 10, at night (lens 40); a rumble shake as they open.
  (S, cam) => { const E = W(S, cam, 'night');
    return (t, d) => { E.update(t); E.eyes(hn([[d * 0.18, 0], [d * 0.4, 0.16], [d * 0.6, 0.12], [d * 0.78, 1]], t)); mtCam(cam, t / d, 40); shake(cam, t, d * 0.62, 0.5, 0.6); }; },
  // 17 — Every door in town shut. Quietly.
  //   Blocking: the west side of the green at night. Two front doors stand open, warm light spilling out; one eases shut… then the other, with one last careful push — and every window goes dark.
  //   Camera: from the green, drifting sideways along the row (lens 24).
  (S, cam) => { const E = W(S, cam, 'night'); E.focus(-50, 6); const L = E.key(-50, 4.5, 6, 3.4, 0, 0xffc878, 46); const d0 = E.sides[0].userData.door, d1 = E.sides[1].userData.door; E.trees[2].visible = false; E.key(-52, 3.5, 0.6, 2.4, 1, 0xffb060, 20); E.key(-52, 3.5, 11.4, 2.4, 2, 0xffb060, 20);
    return (t, d) => { E.update(t); d0.rotation.y = -1.25 * (1 - hn([[d * 0.08, 0], [d * 0.34, 0.9], [d * 0.44, 0.9], [d * 0.52, 1]], t, x => x * x * (3 - 2 * x))); d1.rotation.y = -1.25 * (1 - hn([[d * 0.3, 0], [d * 0.58, 0.88], [d * 0.7, 0.88], [d * 0.8, 1]], t, x => x * x * (3 - 2 * x))); const off = sm(t, d * 0.8, d * 0.92); E.sideWin.emissiveIntensity = 2.2 * (1 - off); E.windows(1 - off); E.shopWin(1 - off); L.intensity = 34 * (1 - off * 0.7); E.eyes(1);
      C(cam, t / d, [-36, 2.8, 8], [-37, 3.0, 5], [-55, 3.8, 6.4], [-55, 4.0, 5.6], 20); }; },
  // 18 — It stepped over my street, and bent down to my window.
  //   Blocking: (a) the hill houses at night: the Shush comes down the road in two strides, each foot coming down past the rooftops (shake). (b) Bonnie's room: she stands frozen, tuba clutched, her back to us — and outside the window a face the size of the house slides down into view until one yellow-lit eye fills the glass.
  //   Camera: (a) low between the houses, looking up (lens 20); (b) from the back of the room over her shoulder, creeping in (lens 22).
  (S, cam) => { S.userData.look = 'night'; let A, B, H; const X = scene(S, () => { const E = W(S, cam, 'night'); A = shush(S, 'stern', [0, 0, -120]); return E; }); const I = scene(S, () => { const E = bonnieRoom57(S); B = bonnie(S, 'terror', [0.9, 0, -1.2], 172); H = shush(S, 'blank', [-1.6, -20, -17.6], 0, 'shush2'); return E; }); const dust = dust44(S, 14, 0x9aa8d0);
    return (t, d) => { const [k, p] = seg(t, d, [0.45]); X.on(k === 0); I.on(k === 1); if (k === 0) { const E = X.E; E.update(t); E.eyes(0); E.cap.visible = false; const sp = 0.66, z = lerp(-132, -76, t / (d * 0.45)); place(A, 0, slopeY57(z), z, 0); A.U(t, ps(walk(t, sp, 34), { lean: 8, nod: 14 }), { flap: -0.1 }); E.giant(-50, 70, -40, 0.7); const f1 = (Math.PI / 2) / (8 * sp), f2 = (Math.PI * 1.5) / (8 * sp); shake(cam, t, f1, 1.3, 0.4); shake(cam, t, f2, 1.6, 0.4);
        C(cam, p, [-15, slopeY57(-50) + 1.6, -46], [-14, slopeY57(-50) + 2.2, -44], [0, 30, -100], [0, 34, -84], 20); }
      else { const E = I.E; E.update(t); const u = t - d * 0.45, L = d * 0.55; const dn = sml([[0.05, 0], [L * 0.75, 1]], u); H.root.position.y = lerp(-17, -36.4, dn); H.U(t, { nod: 8 }, { twitch: 0 }); E.glow(dn * 0.3); E.key(0.6, 6, -9.4, 2.2 * dn, 1, 0xd8dcff); B.pose(ps(TUBA, { rUp: -24, lUp: -12, lean: -6 - dn * 4, tilt: Math.sin(t * 34) * 1.2, bob: Math.sin(t * 34) * 0.012 })); face(B, t, [[0, 'terror']]);
        C(cam, p, [-3.6, 4.2, 5.2], [-3.0, 4.4, 4.0], [0.6, 5.0, -7], [0.4, 5.3, -7], 22); } }; },
  // 19 — It didn't grab me. It just… waited.
  //   Blocking: (a) Bonnie, eyes screwed shut, shaking; nothing happens; one eye opens. (b) the window: the giant head has turned — one ear like a sail, cupped against the glass, listening. It twitches, hopefully.
  //   Camera: (a) close on her from the window side, yellow light on her face (lens 36); (b) from the room, the ear filling the window (lens 24).
  (S, cam) => { const E = bonnieRoom57(S); const B = bonnie(S, 'wince', [-0.5, 0, -1.2], 172); const H = shush(S, 'flat', [-5.2, -46.6, -17.2], 0); E.bars.visible = false;
    return (t, d) => { E.update(t); const [k, p] = seg(t, d, [0.52]); E.glow(k ? 0.35 : 0.22); E.key(1, 6, -9.4, 3.5, 1, 0xd8dcff); H.U(t, { turn: 82, tilt: -6 + Math.sin(t * 1.2) * 1.5 }, { sw: 1.25, flap: 0.1, twitch: 2.4 });
      B.pose(ps(TUBA, { rUp: -24, lUp: -12, lean: -8 + sm(t, d * 0.3, d * 0.5) * 6, tilt: Math.sin(t * 34) * 1.2 * (1 - sm(t, d * 0.25, d * 0.5)), turn: sm(t, d * 0.55, d * 0.8) * 10 })); face(B, t, [[0, 'wince'], [d * 0.3, 'suspicious'], [d * 0.6, 'confused']]);
      if (k === 0) C(cam, p, [1.5, 4.9, -5.7], [1.2, 4.9, -5.2], [-0.5, 4.75, -1.2], [-0.5, 4.75, -1.2], 36); else C(cam, p, [-2.8, 4.4, 4.9], [-2.3, 4.6, 3.6], [0.4, 5.3, -7], [0.3, 5.4, -7], 24); }; },
  // 20 — Then it sighed, blew my curtains off, and went home.
  //   Blocking: (a) a sigh like a storm front: both curtains rip off the rail and fly past us, Bonnie leans into it, the lamp swings. (b) outside: the Shush trudging back up the road toward the mountain, shoulders down, ears drooping.
  //   Camera: (a) from the back of the room, the curtains flying into the lens (lens 22); (b) from the green, low, a tiny town under a huge slumped back (lens 28).
  (S, cam) => { S.userData.look = 'night'; let A, B; const I = scene(S, () => { const E = bonnieRoom57(S); B = bonnie(S, 'wince', [-0.5, 0, -1.2], 172); return E; }); const X = scene(S, () => { const E = W(S, cam, 'night'); A = shush(S, 'sad', [0, 0, -60], 180); return E; });
    return (t, d) => { const [k, p] = seg(t, d, [0.5]); I.on(k === 0); X.on(k === 1); if (k === 0) { const E = I.E; E.update(t); const bw = ramp(t, 0.12, d * 0.46); E.curtains(bw, t); E.glow(1 - bw); B.pose(ps(TUBA, hit([[0, { lean: -6 }], [0.22, { lean: -20, nod: -14 }], [d * 0.44, { lean: -6, nod: 0 }]], t), { rUp: -24, lUp: -12 })); face(B, t, [[0, 'wince'], [d * 0.36, 'confused']]);
        C(cam, p, [-3.2, 4.3, 5.2], [-2.8, 4.4, 4.6], [0.4, 5.1, -7], [0.4, 5.2, -7], 22); shake(cam, t, 0.12, 0.7, 0.6); }
      else { const E = X.E; E.update(t); E.cap.visible = false; E.eyes(0); const u = t - d * 0.5, z = -84 - u * 9.5; place(A, 0, slopeY57(z), z, 180); A.U(t, ps(walk(t, 0.5, 26), { lean: 13, nod: 24, rUp: 2, lUp: 2 }), { flap: 0.55, twitch: 0 }); E.giant(-70, 60, -60, 0.5);
        C(cam, p, [-17, 3.0, 8], [-16, 3.6, 5], [-3, 24, -84], [-2, 28, -96], 22); } }; },
  // 21 — Waited for what?
  //   Blocking: morning. Bonnie at her curtainless window, seen from outside: she stares up at the mountain, head tilting.
  //   Camera: outside the window, looking in at her face, small push (lens 36).
  (S, cam) => { const E = bonnieRoom57(S, { time: 'morning' }); E.curtains(1); E.bars.visible = false; E.lamp.intensity = 0; const B = bonnie(S, 'thinking', [-0.6, 0, -4.5], 180);
    return (t, d) => { B.pose(ps(idle(t), TUBA, hit([[0, { tilt: 0, nod: -8 }], [d * 0.5, { tilt: 9, nod: -12, turn: 8 }]], t))); face(B, t, [[0, 'thinking'], [d * 0.6, 'suspicious']]);
      C(cam, t / d, [1.8, 5.5, -12.6], [1.4, 5.4, -11.4], [-0.5, 4.8, -4.5], [-0.5, 4.8, -4.5], 36); }; },
];
