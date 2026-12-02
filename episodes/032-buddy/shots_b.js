// Episode 032 (The Storm With No Name) — lines 25–47: the countdown, the tower, the eye, the letters, "Who's there?", NOBUDDY, the name, the tears, and the knock that gets answered.
import * as THREE from 'three';
import { POSES, idle, walk, run, D, camPath as C, seg, hit, track, talk, lookAt, anticipate, pinky, std, storm32, letter32, cannon32, galeStreet32, weatherHill32, weatherOffice32, ledgerPage32, GALE32, HILL32, TOWER32, OFFICE32, stair32, mug, rain } from '../../engine/kit.js';
import { lottie, pike, candy, kid, town, crowd, buddy, ANGRY, BLANK, SADF, CALM, HAPPY, mixFace, bolt, LET, swirl, line, ps, ramp, sm, lerp, headOf, place, faceCam, hd, allow, hold, hn, lin, sml, shake, arc, look, go, two, clamp01, V } from './common.js';
import { cannonScene, G3, GE } from './shots_a.js';

const PX = TOWER32.x, PZ = TOWER32.z, TY = TOWER32.top;
const SW = [PX, 44.5, -25], LC = [PX, 44, -24];           // letters: swirl centre, line centre
const face = (A, t, keys) => { let f = keys[0][1]; for (const [t0, n] of keys) if (t >= t0) f = n; if (A._f !== f) { A.setFace(f); A._f = f; } };
// close-up of Lottie on the pole from 50° off her nose, so the pole sits beside her cheek instead of across her face
const poleCam = (cam, q, A, o = {}) => faceCam(cam, q, hd(A, 0), 180, { dist: 7, lens: 36, push: 0.9, up: -0.3, ...o, side: -Math.abs(o.side ?? 1) * 0.8 });
// hugging the vane pole, one foot on a rung
const CLIMB = (t, k = 1) => ({ rFwd: 6, rUp: 10, lFwd: 24 + Math.sin(t * 2) * 3, lUp: 50, lLeg: 30 * k, rLeg: -4, tilt: -4 });   // standing on a rung beside the pole, left arm hooked round it
// the tower top at dusk: the storm filling the sky behind the vane, Lottie on the pole, gale rain
function top(S, { rainN = 600, climb = 1, f = 'determined', ry = 180 } = {}) { const E = weatherHill32(S, { time: 'dusk', sunPos: [10, 14, -12] }); const B = buddy(S, [PX, TY + 2, PZ - 34], 6); B.face(ANGRY);
  const A = lottie(S, f, [PX + (ry === 180 ? 1.3 : 0), TY + 1.2 * climb, PZ + (ry === 180 ? 0.2 : 0.9)], ry); const R = rainN ? rain(S, { n: rainN, radius: 18, top: 20, wind: 0.3, ground: null, opacity: 0.32 }) : null; const fx = S.children.filter(o => o.userData.fx);
  E.key(PX + 2.5, TY + 6.5, PZ + 8, 1.5); const glow = new THREE.PointLight(0xdfe8ff, 0, 40, 1.4); glow.position.set(PX, TY + 8, PZ - 9); S.add(glow);
  return { E, B, A, R, glow, rainK(k) { fx.forEach(o => { o.material.opacity = 0.32 * k; o.visible = k > 0.02; }); } }; }
// letters helper: the seven stolen letters with a warm light that rides with them
function letters(S, word = 'NOBUDDY') { const L = LET(S, word, 2.2); const li = new THREE.PointLight(0xffd890, 60, 46, 1.5); li.position.set(SW[0], SW[1], SW[2] + 3); S.add(li); return { L, li }; }
const BUD = [-1, -1, 0, 1, 2, 3, 4];   // line order once the N and the O are gone (5 letters)
function word5(L, t, k = 1, c = LC) { L.forEach((l, i) => { if (i < 2) return; const j = i - 2; l.visible = true; l.position.set(lerp(l.position.x, c[0] + (j - 2) * 2.0, k), lerp(l.position.y, c[1] + Math.sin(t * 2 + i) * 0.12, k), lerp(l.position.z, c[2], k)); l.rotation.set(0, 0, Math.sin(t * 1.6 + i) * 0.05); }); }

export const SHOTS_B = [
  // 25 — "Outside, the cannon swung up. 'Ten seconds!' yelled the mayor."
  //   Blocking: (a) Main Street under the storm: the brass barrel cranks up from level to steep, the crowd behind it ducking and holding their hats; lightning in the cloud above. (b) Pike, pocket watch held high in his left hand, bellows the count.
  //   Camera: (a) low at the muzzle end looking back along the rising barrel, lens 21; (b) front 3/4 close-up, lens 34.
  (S, cam) => { const { E, cn, Cr, P } = cannonScene(S, { gone: G3 }); E.dim(0.62); const B = buddy(S, [2, 21, -24], 6); B.face(ANGRY); const w = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.08, 16), std({ color: 0xe8b830, metalness: 0.8, roughness: 0.3 })); w.rotation.x = Math.PI / 2; S.add(w); E.key(-5, 6, 12, 1.5);
    return (t, d) => { const [k, q] = seg(t, d, [0.48]); E.update(t); B.update(t); B.flash(bolt(t, [0.3, d * 0.44, d * 0.8]) * 0.9); cn.aim(hn([[0.1, 8], [d * 0.44, 58]], t) + Math.sin(t * 30) * 0.4 * (t < d * 0.44 ? 1 : 0));
      Cr.forEach((a, i) => a.pose(ps(idle(t, 0.5, i), { nod: -20 + (i % 2) * 30, rFwd: i % 3 === 0 ? 160 : 0, lFwd: i % 3 === 1 ? 160 : 0, rUp: 4, lUp: 4, bob: -0.1 * (i % 2) })));
      P.pose(ps(idle(t), talk(t), hit([[0, { lUp: 20 }], [d * 0.5, { lUp: 150, lFwd: 10 }]], t), { rFwd: 40, nod: -8 })); const h = pinky(P, 'L'); w.position.set(h.x, h.y + 0.25, h.z + 0.1); face(P, t, [[0, 'stern'], [d * 0.48, 'yell']]);
      if (k === 0) C(cam, q, [11.5, 1.6, 9.5], [10.5, 2.0, 8.5], [3, 5.4, 1.5], [3, 7.6, 1.5], 21); else faceCam(cam, q, hd(P, 0.2), 20, { dist: 8.2, lens: 32, side: 1.4, push: 0.9, up: -0.2 }); }; },
  // 26 — "I ran up the tower. Two hundred steps, in a gale."
  //   Blocking: scale shot: Lottie, tiny and yellow, sprints up the spiral stair round the stone tower (two full strides per second, leaning into the wind), the storm's belly churning right above the top; rain streaks sideways.
  //   Camera: wide (lens 21) from the hilltop, craning up with her as she crosses the front of the tower.
  (S, cam) => { const E = weatherHill32(S, { time: 'dusk', sunPos: [10, 14, -12] }); const B = buddy(S, [PX, TY + 6, PZ - 22], 6); B.face(ANGRY); const A = lottie(S, 'determined', [0, 0, 0]); const R = rain(S, { n: 800, radius: 20, top: 22, wind: 0.34, ground: null, opacity: 0.32 }); const kl = E.key(PX, 22, PZ + 9, 2.2);
    return (t, d) => { const p = t / d; E.update(t); B.update(t); B.flash(bolt(t, [0.4, d * 0.7]) * 0.9); const u = lerp(0.535, 0.7, p); const [x, y, z, ry] = stair32(u); place(A, x, y + 0.12, z, ry); A.pose(ps(run(t, 1.9, 48), { lean: 16, nod: -8 })); kl.position.set(x + 1, y + 5, z + 7);
      C(cam, p, [PX - 7, 15, PZ + 27], [PX - 5, 20, PZ + 25], [PX, y + 3.5, PZ], [PX, y + 5, PZ], 21); R.update(t, cam); }; },
  // 27 — "I climbed the weather vane, and looked it in the eye."   (the hook plays this shot)
  //   Blocking: (a) the top of the tower: Lottie hauls herself up the vane pole, a yellow speck against two white eyes each bigger than she is; the storm leans in, lightning behind the eyes. (b) reverse: her face, lit white by the eyes — fear, then jaw set.
  //   Camera: (a) low from the platform behind her right shoulder, lens 21, pushing up; (b) front close-up from the storm's side, lens 34.
  (S, cam) => { const { E, B, A, R, glow } = top(S, { f: 'scared' });
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); B.update(t); const f = bolt(t, [0.55, 1.05, d * 0.8]); B.flash(f * 0.9); B.root.position.z = PZ - 36 + sm(t, 0, d) * 2.5; glow.intensity = 26 + f * 90;
      const c = sm(t, 0, 1.2); A.root.position.y = TY + c * 1.2; A.pose(ps(CLIMB(t, c), { rFwd: 6 + (70 + Math.sin(t * 6) * 30) * (1 - c), lUp: 50 + Math.sin(t * 6 + 2) * 24 * (1 - c), nod: -24, bob: Math.sin(t * 12) * 0.03 })); face(A, t, [[0, 'scared'], [d * 0.72, 'determined']]);
      if (k === 0) C(cam, q, [PX + 4.5, TY + 2.2, PZ + 20], [PX + 3.6, TY + 3.0, PZ + 17.5], [PX, 45.5, -30], [PX, 46.5, -30], 20); else poleCam(cam, q, A, { dist: 7.6, lens: 34, side: 1.3, push: 1.0, up: -0.5 }); R.update(t, cam); }; },
  // 28 — "Inside it, I saw every stolen letter, spinning."
  //   Blocking: (a) over Lottie's head into the dark under the eyes: seven glowing sign letters — N, O, B, U, D, D, Y — tumbling round and round inside the cloud. (b) reverse close-up: their warm light sweeps across her face as her eyes follow them: awe.
  //   Camera: (a) pushes past her toward the letters, lens 26; (b) close-up, slow push.
  (S, cam) => { const { E, B, A, R, glow } = top(S, { f: 'whoa' }); const { L, li } = letters(S); const warm = new THREE.PointLight(0xffd080, 0, 20, 1.5); warm.position.set(PX, TY + 6.5, PZ - 5); S.add(warm);
    return (t, d) => { const [k, q] = seg(t, d, [0.46]); E.update(t); B.update(t); B.flash(bolt(t, [0.3]) * 0.5); B.face({ angry: 0.8 }); swirl(L, t, SW, { r: 5.2, sp: 2.0 }); li.intensity = 60 + Math.sin(t * 5) * 14; glow.intensity = 14; warm.intensity = 30 + Math.sin(t * 2.0 * 3.5) * 16;
      A.pose(ps(CLIMB(t), { nod: -26, turn: k ? Math.sin(t * 2.0) * 22 : 0 })); face(A, t, [[0, 'whoa'], [d * 0.46, 'awe']]);
      if (k === 0) C(cam, q, [PX + 2.5, 42.5, PZ + 9], [PX + 1.6, 43.2, PZ + 4.5], [SW[0], SW[1], SW[2]], [SW[0], SW[1], SW[2]], 28); else poleCam(cam, q, A, { dist: 7.0, lens: 36, side: -1.2, push: 0.9, up: -0.4 }); R.update(t, cam); }; },
  // 29 — "Three years of knocking. Nobody ever said the next part."
  //   Blocking: (a) from the side: a fist of cloud reaches out of the storm and hangs in the air by the vane, making three small, careful knocks on nothing; Lottie on the pole watches it. (b) close-up: thinking → a small gasp as she gets it.
  //   Camera: (a) side-on medium-wide so fist, pole and Lottie line up left → right; (b) close-up, lens 36.
  (S, cam) => { const { E, B, A, R, glow } = top(S, { f: 'thinking' }); const { L, li } = letters(S); li.intensity = 30; const tgt = [PX - 4.2, 40.4, PZ - 3.4];
    return (t, d) => { const [k, q] = seg(t, d, [0.52]); E.update(t); B.update(t); B.face({ angry: 0.7 - sm(t, 0, d) * 0.3 }); swirl(L, t, SW, { r: 6.5, sp: 1.6 }); glow.intensity = 16;
      const kn = Math.pow(Math.max(0, Math.sin(t * 6.5 - 1.2)), 0.5) * (t < d * 0.52 ? 1 : 0.2); B.knock([tgt[0] + (1 - kn) * -1.0, tgt[1], tgt[2] - (1 - kn) * 0.8], sm(t, -0.4, 0.3), 0.9);
      A.pose(ps(CLIMB(t), look(lookAt(A, tgt), 0.8), { nod: -6 })); face(A, t, [[0, 'thinking'], [d * 0.76, 'gasp']]);
      if (k === 0) C(cam, q, [PX + 15, 39.6, PZ + 7], [PX + 13.5, 39.8, PZ + 6], [PX - 1.5, 40.2, PZ - 3], [PX - 1.5, 40.2, PZ - 3], 26); else poleCam(cam, q, A, { dist: 6.8, lens: 36, side: 1.4, push: 1.0, up: -0.3 }); R.update(t, cam); }; },
  // 30 — "So I said it. 'Who's there?'"
  //   Blocking: Lottie lets go with one hand, cups it to her mouth, leans out from the pole toward the eyes and calls the question (talk). Camera: low front 3/4 from the storm's side looking up at her, lens 30, quick push.
  (S, cam) => { const { E, B, A, R, glow } = top(S, { f: 'worried' }); glow.intensity = 22;
    return (t, d) => { const p = t / d; E.update(t); B.update(t); B.face({ angry: 0.4 }); A.pose(ps(CLIMB(t), anticipate(t, 0.55), hit([[0.3, { rFwd: 6, rUp: 10 }], [0.6, { rFwd: 124, rUp: 22, lean: 10, nod: -22 }]], t), t > 0.6 ? talk(t, 1.2) : {})); face(A, t, [[0, 'worried'], [0.55, 'determined'], [0.7, 'ooh']]);
      poleCam(cam, p, A, { dist: 9.4, lens: 30, side: 1.8, push: 1.6, up: -2.2, look: -0.5 }); R.update(t, cam); }; },
  // 31 — "The storm went quiet."
  //   Blocking: everything stops: the rain thins to nothing, the lightning dies, the anemometer and the wind sock sag — and the furious lids lift until the two eyes are simply round. Lottie lowers her hand.
  //   Camera: wide from the platform behind her, almost still (a slow settle), so the stillness reads.
  (S, cam) => { const T = top(S, { f: 'ooh' }); const { E, B, A, R, glow } = T; const { L, li } = letters(S); li.intensity = 30;
    return (t, d) => { const p = t / d; const q = sm(t, 0.1, d * 0.75); E.update(t); E.gale(1 - q * 0.94); B.update(t * (1 - q * 0.6)); B.face(mixFace({ ...ANGRY, angry: 0.4 }, BLANK, q)); T.rainK(1 - q); glow.intensity = 18; swirl(L, t * (1 - q * 0.5), SW, { r: 6.5, sp: 1.6 * (1 - q * 0.6) });
      A.pose(ps(CLIMB(t), { rFwd: lerp(124, 6, q), rUp: lerp(22, 10, q), nod: -24 })); face(A, t, [[0, 'ooh'], [d * 0.6, 'worried']]);
      C(cam, p, [PX + 5.6, TY + 3.2, PZ + 13], [PX + 5.2, TY + 3.4, PZ + 12.4], [PX - 0.5, 46, -30], [PX - 0.5, 46.4, -30], 21); R.update(t, cam); }; },
  // 32 — "The letters drifted into a line."
  //   Blocking: the seven letters stop tumbling and float, one by one, into a row under the eyes; the eyes (pupils now) look down at them. Lottie, small at the bottom of frame, watches. Camera: front, slow push, lens 28.
  (S, cam) => { const T = top(S, { f: 'whoa', rainN: 0 }); const { E, B, A, glow } = T; const { L, li } = letters(S); E.gale(0.06);
    return (t, d) => { const p = t / d; E.update(t); B.update(t * 0.5); const k = sm(t, 0.15, d * 0.85); B.face({ ...BLANK, pupil: sm(t, 0.1, 0.5), ly: -0.9, lx: 0 }); swirl(L, t * 0.8, SW, { r: 6.5, sp: 0.9 }); L.forEach((l, i) => { const ki = sm(k, i * 0.08, 0.5 + i * 0.08); l.position.x = lerp(l.position.x, LC[0] + (i - 3) * 2.0, ki); l.position.y = lerp(l.position.y, LC[1] + Math.sin(t * 2 + i) * 0.1, ki); l.position.z = lerp(l.position.z, LC[2], ki); l.rotation.set(l.rotation.x * (1 - ki), 0 + (1 - ki) * l.rotation.y % 6.283 * (1 - ki), l.rotation.z * (1 - ki)); });
      li.intensity = 60; glow.intensity = 16; A.pose(ps(CLIMB(t), { nod: -22 })); C(cam, p, [PX + 0.8, 42.6, PZ + 13], [PX + 0.4, 43.0, PZ + 10], [PX, 45.5, -24], [PX, 45.8, -24], 28); }; },
  // 33 — "'Nobody.'"
  //   Blocking: the row reads N O B U D D Y, each letter pulsing in turn; above it the eyes droop at the corners. Camera: closer, a slow push; hold.
  (S, cam) => { const T = top(S, { f: 'worried', rainN: 0 }); const { E, B, A, glow } = T; const { L, li } = letters(S); E.gale(0.06);
    return (t, d) => { const p = t / d; E.update(t); B.update(t * 0.5); B.face(mixFace({ ...BLANK, pupil: 1 }, SADF, sm(t, 0, d))); B.face({ ly: -0.9 }); L.forEach((l, i) => { l.position.set(LC[0] + (i - 3) * 2.0, LC[1] + Math.sin(t * 2 + i) * 0.1, LC[2]); l.rotation.set(0, 0, 0); const pu = Math.max(0, 1 - Math.abs(t * 9 - i - 0.5) * 0.9); l.scale.setScalar(1 + pu * 0.22); });
      glow.intensity = 16; A.pose(ps(CLIMB(t), { nod: -22 })); C(cam, p, [PX + 0.3, 43.0, PZ + 15], [PX, 43.2, PZ + 13.6], [PX, 46.4, -24], [PX, 46.4, -24], 27); }; },
  // 34 — "With two D's. Storms can't spell."
  //   Blocking: (a) tight on the end of the word — U D D Y — the two D's bump shoulders and wobble. (b) Lottie: a breath of a laugh, the first soft smile of the night. Camera: (a) tight, lens 40, drifting right along the letters; (b) close-up.
  (S, cam) => { const T = top(S, { f: 'worried', rainN: 0 }); const { E, B, A, glow } = T; const { L, li } = letters(S); E.gale(0.06); B.face(SADF);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); B.update(t * 0.5); L.forEach((l, i) => { const dd = i === 4 || i === 5; l.position.set(LC[0] + (i - 3) * 2.0 + (dd ? Math.sin(t * 9) * 0.12 * (i === 4 ? 1 : -1) : 0), LC[1] + Math.sin(t * 2 + i) * 0.1 + (dd ? Math.abs(Math.sin(t * 9)) * 0.15 : 0), LC[2]); l.rotation.set(0, 0, dd ? Math.sin(t * 9 + i) * 0.14 : 0); });
      glow.intensity = 18; A.pose(ps(CLIMB(t), { nod: -18, bob: k ? Math.abs(Math.sin(t * 8)) * 0.03 : 0 })); face(A, t, [[0, 'worried'], [d * 0.5, 'softsmile']]);
      if (k === 0) C(cam, q, [PX + 2.4, 43.6, PZ - 2], [PX + 3.4, 43.7, PZ - 2.6], [PX + 2.6, 44, -24], [PX + 3.6, 44, -24], 40); else poleCam(cam, q, A, { dist: 6.6, lens: 36, side: -1.2, push: 0.7, up: -0.3 }); }; },
  // 35 — "It was never attacking us. It was knocking."
  //   Blocking: (a) side-on: the cloud fist comes back, slow and shy, and taps the brass arrow of the vane three times — ting, ting, ting — beside Lottie's shoulder; the big eyes watch her, corners down. (b) close-up: her eyes fill; hand to her chest.
  //   Camera: (a) side medium-wide with the eyes top-left; (b) close-up, slow push. Hold for the pause.
  (S, cam) => { const T = top(S, { f: 'softsmile', rainN: 0 }); const { E, B, A, glow } = T; const { L, li } = letters(S); E.gale(0.06); B.face({ ...SADF, lx: 0, ly: -0.8 }); const tgt = [PX - 2.6, TY + 7.9, PZ - 0.6];
    return (t, d) => { const [k, q] = seg(t, d, [0.46]); E.update(t); B.update(t * 0.6); L.forEach((l, i) => { l.position.set(LC[0] + (i - 3) * 2.0, LC[1] + Math.sin(t * 2 + i) * 0.1, LC[2]); l.rotation.set(0, 0, 0); }); glow.intensity = 18;
      const kn = Math.pow(Math.max(0, Math.sin((t - 0.5) * 10)), 0.5) * (t > 0.5 && t < 2.08 ? 1 : 0); B.knock([tgt[0] - (1 - kn) * 0.9, tgt[1] + (1 - kn) * 0.3, tgt[2] - (1 - kn) * 0.6], sm(t, -0.2, 0.5), 0.8); E.arrow.rotation.z = kn * 0.05;
      A.pose(ps(CLIMB(t), k === 0 ? look(lookAt(A, tgt), 0.7) : { nod: -14 }, hit([[d * 0.5, { rFwd: 6 }], [d * 0.7, { rFwd: 96, rUp: -34 }]], t))); face(A, t, [[0, 'softsmile'], [d * 0.46, 'puppyeyes'], [d * 0.75, 'tearful']]);
      if (k === 0) C(cam, q, [PX + 14, 39.6, PZ + 9], [PX + 12.8, 40, PZ + 8], [PX - 1.5, 41.5, PZ - 4], [PX - 1.5, 41.8, PZ - 4], 25); else poleCam(cam, q, A, { dist: 6.6, lens: 38, side: 1.2, push: 0.9, up: -0.2 }); }; },
  // 36 — "'Five seconds!' yelled the mayor."
  //   Blocking: back in the street: the fuse is lit — a fat spark crawls along it — Pike's arm is up, five fingers spread; the whole crowd behind him has its fingers in its ears, knees bent.
  //   Camera: medium-wide, low, the spark in the foreground right, Pike centre-left; a fast push.
  (S, cam) => { const { E, cn, Cr, P } = cannonScene(S, { gone: G3 }); E.dim(0.62); cn.aim(58); const B = buddy(S, [2, 21, -24], 6); B.face({ ...BLANK }); place(P, -5.6, 0, 4.4, 35); E.key(-4, 6, 13, 1.6);
    return (t, d) => { const p = t / d; E.update(t); B.update(t * 0.4); cn.fuse(1, t); Cr.forEach((a, i) => a.pose(ps(idle(t, 0.4, i), { rUp: 8, lUp: 8, rFwd: 126, lFwd: 126, nod: 14, bob: -0.14 - Math.sin(t * 14 + i) * 0.02, lean: 6 })));
      P.pose(ps(idle(t), talk(t, 1.2), hit([[0, { rUp: 60 }], [0.3, { rUp: 152 }]], t), { lUp: 24, nod: -10 })); face(P, t, [[0, 'yell']]);
      C(cam, p, [-0.5, 3.2, 17.5], [-1.2, 3.6, 15], [-3.2, 5.2, 2.5], [-3.2, 5.4, 2.5], 25); }; },
  // 37 — "I reached up, and I pulled out the N and the O."
  //   Blocking: Lottie stretches off the pole as high as she can; the N drops out of the row into her hand, then the O; she tucks them under her arm. The five letters left slide together: B U D D Y.
  //   Camera: front, slightly left, lens 26, so her reaching arm leads the eye up to the N and the O.
  (S, cam) => { const T = top(S, { f: 'determined', rainN: 0 }); const { E, B, A, glow } = T; const { L, li } = letters(S); E.gale(0.06); B.face({ ...SADF, ly: -0.9 });
    return (t, d) => { const p = t / d; E.update(t); B.update(t * 0.6); glow.intensity = 18; const reach = hn([[0.05, 0], [0.4, 1], [0.95, 0.5], [1.25, 1], [d * 0.9, 0.2]], t);
      A.pose(ps(CLIMB(t), anticipate(t, 0.3), { rFwd: 6 + reach * 20, rUp: 10 + reach * 132, nod: -30, bob: reach * 0.08 })); const hnd = pinky(A, 'R'); face(A, t, [[0, 'determined'], [d * 0.8, 'happy']]);
      const gN = sm(t, 0.4, 0.8), gO = sm(t, 1.2, 1.6), sh = sm(t, 1.3, d);
      L.forEach((l, i) => { const x0 = LC[0] + (i - 3) * 2.0, y0 = LC[1] + Math.sin(t * 2 + i) * 0.1; if (i > 1) { l.position.set(x0 - sh * 2.0, y0, LC[2]); l.rotation.set(0, 0, 0); return; } const g = i ? gO : gN; const tuck = [A.root.position.x + 1.35 - i * 0.15, A.root.position.y + 2.8 - i * 0.55, A.root.position.z - 0.1]; const hp = g < 1 ? [hnd.x, hnd.y + 0.3, hnd.z] : tuck; const a = arc([x0, y0, LC[2]], hp, 1.5, g); l.position.set(...a); l.scale.setScalar(1 - g * 0.72); l.rotation.set(0, 0, g * (i ? -0.5 : 0.4)); });
      C(cam, p, [PX + 5.5, 40.4, PZ + 16.5], [PX + 5.0, 40.7, PZ + 15], [PX - 1.2, 43.0, -22], [PX - 0.4, 43.2, -22], 24); }; },
  // 38 — "'Hold your fire!' I screamed. 'His name is Buddy!'"
  //   Blocking: she swings round on the pole to face the town, one arm hooked on the pole, the other thrust out, palm flat: STOP (yell, talk). (b) close-up: she jabs a thumb back over her shoulder at the five glowing letters and the two round eyes behind her — beam.
  //   Camera: (a) low from the platform edge looking up at her with the eyes and BUDDY behind, lens 24; (b) front close-up, letters soft in the background.
  (S, cam) => { const T = top(S, { f: 'yell', rainN: 0, ry: 8 }); const { E, B, A, glow } = T; const { L, li } = letters(S); E.gale(0.1); B.face({ ...CALM, ly: -0.8 }); E.key(PX + 3, TY + 5, PZ + 9, 2.2);
    return (t, d) => { const [k, q] = seg(t, d, [0.45]); E.update(t); B.update(t * 0.6); word5(L, t, 1); L[0].visible = L[1].visible = false; glow.intensity = 10;
      A.pose(ps(idle(t, 0.5), talk(t, 1.3), anticipate(t, 0.25), k === 0 ? hit([[0.05, { rFwd: 30 }], [0.3, { rFwd: 96, rUp: 6, lean: 14 }]], t) : hit([[d * 0.45, { rFwd: 60 }], [d * 0.6, { rFwd: -10, rUp: 96, lean: 4 }]], t), { lFwd: -30, lUp: 16, rLeg: 24, nod: k ? -4 : 12 })); face(A, t, [[0, 'yell'], [d * 0.45, 'determined'], [d * 0.78, 'beam']]);
      if (k === 0) C(cam, q, [PX + 3.5, TY + 1.6, PZ + 12.5], [PX + 3.0, TY + 2.0, PZ + 11], [PX, TY + 7.5, PZ], [PX, TY + 8, PZ], 24); else faceCam(cam, q, hd(A, 0.1), 8, { dist: 7.0, lens: 34, side: -1.5, push: 0.9, up: 0.1 }); }; },
  // 39 — "The biggest storm in the whole world read his own name. Twice."
  //   Blocking: (a) the two huge eyes travel slowly left → right along B U D D Y, each letter glowing as the look passes it; (b) closer: the eyes snap back to the B and read it again, faster; the black cloud starts to pale at the edges. Lottie, small, watches from the pole.
  //   Camera: (a) front wide, lens 26; (b) tighter on eyes + word, lens 34, slow push.
  (S, cam) => { const T = top(S, { f: 'happy', rainN: 0 }); const { E, B, A, glow } = T; const { L, li } = letters(S); E.gale(0.1);
    return (t, d) => { const [k, q] = seg(t, d, [0.52]); E.update(t); B.update(t * 0.6); word5(L, t, 1); L[0].visible = L[1].visible = false; const lx = k === 0 ? lerp(-0.9, 0.9, sm(t, 0.2, d * 0.5)) : lerp(-0.9, 0.9, sm(t, d * 0.58, d * 0.9)); B.face(mixFace({ ...CALM }, { ...SADF, sad: 0.5, pupil: 1 }, sm(t, d * 0.5, d))); B.face({ lx, ly: -0.85 }); B.tint(sm(t, d * 0.3, d) * 0.22);
      L.forEach((l, i) => { if (i < 2) return; const u = (i - 2) / 4 * 1.8 - 0.9; l.scale.setScalar(1 + Math.max(0, 1 - Math.abs(u - lx) * 2.2) * 0.25); }); glow.intensity = 14; A.pose(ps(CLIMB(t), { nod: -24 }));
      if (k === 0) C(cam, q, [PX + 0.6, 42.6, PZ + 13], [PX + 0.3, 43.2, PZ + 11], [PX, 47, -26], [PX, 47.3, -26], 26); else C(cam, q, [PX + 5, 44.4, PZ + 9], [PX + 5.4, 44.8, PZ + 7], [PX + 5.5, 48.2, -28], [PX + 5.5, 48.4, -28], 30); }; },
  // 40 — "And then, he started to cry."
  //   Blocking: the eyes brim; tears the size of beach balls roll off them and fall past the tower; one bursts on the platform and Lottie flinches, laughs, and holds a hand up to him. The cloud keeps paling.
  //   Camera: low from the platform past her (3/4 back) up to the crying eyes, lens 23, slow push in.
  (S, cam) => { const T = top(S, { f: 'softsmile', rainN: 0 }); const { E, B, A, glow } = T; const { L, li } = letters(S); E.gale(0.1);
    return (t, d) => { const p = t / d; E.update(t); B.update(t * 0.7); word5(L, t, 1); L[0].visible = L[1].visible = false; const c = sm(t, 0.2, 1.0); B.face({ angry: 0, sad: 0.8, happy: c * 0.35, open: 1 - c * 0.25, pupil: 1, lx: 0.1, ly: -0.9 }); B.tint(0.22 + sm(t, 0, d) * 0.2); B.cry(t, c); B.rain(t, c * 0.7, 6, 0.05); glow.intensity = 14;
      A.pose(ps(CLIMB(t), hit([[0.9, { rFwd: 6, rUp: 10 }], [1.2, { rFwd: 40, rUp: 120, bob: 0.06 }]], t), { nod: -26, bob: Math.exp(-Math.max(0, t - 0.8) * 6) * (t > 0.8 ? -0.12 : 0) })); face(A, t, [[0, 'softsmile'], [0.8, 'wince'], [1.1, 'beam']]);
      C(cam, p, [PX + 6.2, TY + 2.4, PZ + 12], [PX + 5.4, TY + 3.0, PZ + 10.4], [PX, 46.5, -30], [PX, 47, -30], 23); }; },
  // 41 — "For about an hour. Mostly on the mayor."
  //   Blocking: golden morning on Main Street: Buddy (grey now, eyes squeezed happy) hangs over the street and one fat column of rain pours on Mayor Pike alone — arms folded, soaked, furious; the townsfolk either side are dry and howling with laughter; the cannon's barrel droops, full of water.
  //   Camera: low wide (lens 21) pushing in on Pike with Buddy's belly and eyes above him.
  (S, cam) => { const E = galeStreet32(S, { time: 'golden', gone: G3, sunPos: [-9, 14, 8] }); const cn = cannon32(S); cn.root.position.set(9.5, 0, 0.5); cn.aim(-14); const B = buddy(S, [0, 12, -6], 3.0); B.tint(0.62); B.face({ angry: 0, sad: 0.4, happy: 0.7, open: 0.85, pupil: 1, ly: -0.9 });
    const dr = storm32(S, { s: 0.5, name: 'drip', eyes: false, seed: 9, drops: 90 }); dr.tint(0.62); dr.root.position.set(0, 8.4, 2.6); const P = pike(S, 'grumpy', [0, 0, 2.6], 0); const Cr = crowd(S, [[-9.5, 1.5, 60], [-6, 4.5, 50], [5.6, 4.6, -45], [-13, 4.5, 60], [-5.6, -2.5, 30], [4.6, -3, -30]], ['haha', 'gleeful', 'haha', 'cheerful', 'beam', 'haha']); E.key(0, 5, 12, 1);
    return (t, d) => { const p = t / d; E.update(t); B.update(t); dr.update(t); dr.rain(t, 1, 16.4); P.pose(ps(idle(t, 0.6), { rFwd: 60, lFwd: 60, rUp: -30, lUp: -30, nod: 8, bob: -0.04 })); face(P, t, [[0, 'grumpy'], [d * 0.55, 'furious']]);
      Cr.forEach((a, i) => a.pose(ps(idle(t, 1, i), { bob: Math.abs(Math.sin(t * 9 + i)) * 0.1, rFwd: i % 2 ? 84 : 0, rUp: i % 2 ? 6 : 26, lUp: 26, lean: i % 3 === 0 ? -8 : 8, nod: -4 }, look(lookAt(a, hd(P))))));
      C(cam, p, [2.5, 2.4, 20], [1.6, 2.8, 16.5], [0, 6.4, 0], [0, 6.8, 0], 21); }; },
  // 42 — "The candy shop still sells 'can.' Buddy needed the letters."
  //   Blocking: (a) under the CAN sign the candy lady has gone with it: a pyramid of tin cans on a table, a FRESH CAN board, a proud flourish; the kid buys one. (b) tilt up: Buddy, white and fluffy now, sails past wearing B U D D Y under his chin like a name tag, beaming.
  //   Camera: (a) medium-wide on shop + table; (b) low angle up to Buddy against the golden clouds, lens 22.
  (S, cam) => { const E = galeStreet32(S, { time: 'golden', gone: GE, sunPos: [-9, 14, 8] }); const Cd = candy(S, 'cheerful', [-2.6, 0, -6.2], 10), K = kid(S, 'happy', [3.2, 0, -4.6], -70); const tb = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.2, 1.6), std({ color: 0x2a8a72 })); tb.position.set(1.0, 1.1, -7.2); S.add(tb);
    const cm = std({ color: 0xc8c8d0, metalness: 0.7, roughness: 0.3 }); [[0, 0], [0.7, 0], [-0.7, 0], [1.4, 0], [0.35, 1], [-0.35, 1], [1.05, 1], [0, 2], [0.7, 2], [0.35, 3]].forEach(([x, r]) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.7, 12), cm); c.position.set(0.7 + x, 2.55 + r * 0.7, -7.2); c.castShadow = true; S.add(c); });
    const B = buddy(S, [-12, 13.5, -4], 1.5); B.tint(0.9); B.face(HAPPY); const L = LET(S, 'BUDDY', 1.5); E.key(0, 5, 6, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); const p = t / d; E.update(t); B.update(t); B.root.position.set(lerp(-9, 3, sm(t, d * 0.3, d)), 13.5 + Math.sin(t * 1.6) * 0.3, -4); B.face({ lx: 0.2, ly: -0.7 });
      L.forEach((l, i) => { l.position.set(B.root.position.x + (i - 2) * 1.45, B.root.position.y - 1.3 + Math.sin(t * 2.4 + i) * 0.1, -4 + 2.0); l.rotation.set(0, 0, Math.sin(t * 2 + i) * 0.1); });
      Cd.pose(ps(idle(t), hit([[0.1, { lUp: 10 }], [0.5, { lUp: 80, lFwd: 20 }]], t), { rUp: 20 }, talk(t, 0.5))); face(Cd, t, [[0, 'cheerful'], [d * 0.4, 'proud']]); K.pose(ps(idle(t, 1, 3), { rFwd: 80 }, look(lookAt(K, k ? B.root.position : [1, 4, -7])))); face(K, t, [[0, 'happy'], [d * 0.55, 'beam']]);
      if (k === 0) C(cam, q, [0.6, 5.2, 9.5], [0.2, 5.5, 8.2], [0.2, 6.0, -9], [0.2, 6.2, -9], 25); else C(cam, q, [1.5, 2.2, 14], [1.0, 2.4, 13], [-1, 10.5, -4], [0.5, 12.5, -4], 22); }; },
  // 43 — "The mayor wrote his name in the ledger himself."
  //   Blocking: (a) the office by day: Pike behind the desk, bent over the open ledger with the quill, tongue-out careful; Lottie at his elbow, hands clasped, glowing. (b) the page: under "Storm Zelda", in fresh blue ink, "Storm Buddy" — the quill lifts off the last letter.
  //   Camera: (a) medium-wide across the desk, no creep; (b) macro on the two lines.
  (S, cam) => { const E = weatherOffice32(S, { time: 'day', extra: 'Buddy' }); E.open(1); S.userData.creep = 0; S.userData.dof = false; const P = pike(S, 'stern', [2.4, 0, -4.4], -12), A = lottie(S, 'happy', [-2.6, 0, -4.4], 22); const q2 = new THREE.Mesh(new THREE.ConeGeometry(0.12, 1.5, 5), std({ color: 0xf4f0e8 })); S.add(q2); E.quill.visible = false;
    const pg = ledgerPage32('Buddy', { w: 6 }); pg.position.set(300, 0, 0); S.add(pg); const rh = pg.userData.rowH, n = pg.userData.rows, y25 = rh * n / 2 - 25.5 * rh, y26 = y25 - rh; const PL = new THREE.PointLight(0xfff0d0, 7, 14, 1.5); PL.position.set(299.5, y26 + 0.6, 2.6); S.add(PL); const qm = new THREE.Mesh(new THREE.ConeGeometry(0.1, 1.6, 5), std({ color: 0xf4f0e8 })); S.add(qm);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); const wr = Math.sin(t * 16) * 4;
      P.pose(ps(idle(t, 0.5), { rFwd: 58 + wr * 0.4, rUp: -16 + wr, lFwd: 40, nod: 30, lean: 22 })); const h = pinky(P, 'R'); q2.position.set(h.x - 0.1, h.y + 0.5, h.z + 0.2); q2.rotation.set(0.3, 0, 0.4 + wr * 0.02); face(P, t, [[0, 'stern'], [d * 0.3, 'thinking']]);
      A.pose(ps(idle(t, 1, 2), { rFwd: 60, lFwd: 60, rUp: -24, lUp: -24, bob: Math.abs(Math.sin(t * 5)) * 0.04 }, look(lookAt(A, [1.2, 3, -2])))); face(A, t, [[0, 'happy'], [d * 0.3, 'beam']]);
      qm.position.set(300 + 1.05 + Math.sin(t * 14) * 0.05, y26 + 0.75 + sm(t, d * 0.8, d) * 0.5, 0.35); qm.rotation.set(0.5, 0, -0.5);
      if (k === 0) C(cam, q, [-1.2, 5.8, 7.4], [-0.6, 5.5, 6.2], [0.6, 4.0, -3.6], [0.6, 4.0, -3.6], 24); else { cam.position.set(299.45 + q * 0.15, y26 + 0.1, 7.9 - q * 0.6); cam.lookAt(299.5 + q * 0.15, y26 + 0.4, 0); cam.fov = 2 * Math.atan(12 / 40) * 180 / Math.PI; cam.updateProjectionMatrix(); } }; },
  // 44 — "Then, at last, he asked for mine."
  //   Blocking: (a) two-shot behind the desk: Pike straightens, turns to her, clears his throat and holds out a hand: "And you are…?" (talk). She blinks — then taps the badge on her jacket and takes the hand. (b) close-up Lottie: the biggest smile of the episode.
  //   Camera: (a) two-shot across the desk, lens 22; (b) front 3/4 close-up, lens 36.
  (S, cam) => { const E = weatherOffice32(S, { time: 'day', extra: 'Buddy' }); E.open(1); S.userData.creep = 0; const P = pike(S, 'eyebrow', [2.6, 0, -4.4], -62), A = lottie(S, 'stunned', [-2.5, 0, -4.4], 62); allow(S, ['pike', 'lottie']);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.update(t); const sh = sm(t, d * 0.3, d * 0.5);
      P.pose(ps(idle(t), t < d * 0.5 ? talk(t) : {}, anticipate(t, 0.3), hit([[0.05, { rFwd: 0 }], [0.4, { rFwd: 74, rUp: -4, lean: 6 }]], t), look(lookAt(P, hd(A))))); face(P, t, [[0, 'eyebrow'], [d * 0.5, 'happy']]);
      A.pose(ps(idle(t, 1, 2), hit([[0.5, { lFwd: 0 }], [0.8, { lFwd: 110, lUp: -34 }], [d * 0.42, { lFwd: 20, lUp: 0, rFwd: 70 * sh, lean: 6 }]], t), { rFwd: 70 * sh, bob: sh * Math.sin(t * 12) * 0.03 }, look(lookAt(A, hd(P))))); face(A, t, [[0, 'stunned'], [0.6, 'happy'], [d * 0.55, 'beam']]);
      if (k === 0) C(cam, q, [0.4, 5.2, 7.0], [0.2, 5.0, 6.2], [0.1, 4.3, -4.4], [0.1, 4.3, -4.4], 21); else faceCam(cam, q, hd(A, -0.1), 62, { dist: 6.6, lens: 36, side: -1.4, push: 0.8 }); }; },
  // 45 — "He still knocks on my door, every night."
  //   Blocking: the hill under the stars: Buddy, pale and fluffy, drifts down beside the little office with its lit round window, and a soft fist of cloud reaches for the door. Scale: the cloud is three times the house.
  //   Camera: wide, low, slow push; stars and the tower above.
  (S, cam) => { const E = weatherHill32(S, { time: 'night' }); E.gale(0.25); const [dx, dz] = HILL32.door; const B = buddy(S, [4, 17, 0], 1.9); B.tint(0.85); B.face({ ...CALM, lx: -0.6, ly: -0.8 }); B.root.rotation.y = -0.25; E.key(dx + 3, 4, dz + 9, 0.8);
    return (t, d) => { const p = t / d; E.update(t); B.update(t); B.root.position.set(4 + Math.sin(t) * 0.3, lerp(17, 11, sm(t, 0, d * 0.8)), 0); B.knock(t > d * 0.5 ? [dx + 0.3, 3.3, dz + 2.2] : null, sm(t, d * 0.5, d), 0.55);
      C(cam, p, [dx + 10, 2.0, dz + 38], [dx + 9.4, 2.4, dz + 35], [dx + 7, 9.5, dz], [dx + 7, 9, dz], 21); }; },
  // 46 — "Three knocks."
  //   Blocking: close on the blue door in the lantern light: the cloud fist knocks three times, gently — the brass knocker hops each time. Camera: low 3/4 close on the door, a tiny bump per knock.
  (S, cam) => { const E = weatherHill32(S, { time: 'night' }); E.gale(0.25); const [dx, dz] = HILL32.door; const B = buddy(S, [4, 11, 0], 1.9); B.tint(0.85); B.face({ ...CALM, lx: -0.6, ly: -0.8 }); B.root.rotation.y = -0.25; E.key(dx + 3, 4, dz + 7, 1);
    return (t, d) => { const p = t / d; E.update(t); B.update(t); const kn = Math.pow(Math.max(0, Math.sin(t * 13 - 0.4)), 0.45) * (t < 1.25 ? 1 : 0); B.knock([dx + 0.3, 3.3, dz + 0.9 + (1 - kn) * 1.1], 1, 0.55); E.door.position.z = dz + 0.24 - (kn > 0.95 ? 0.03 : 0);
      C(cam, p, [dx + 6.4, 2.6, dz + 8.4], [dx + 5.8, 2.7, dz + 7.6], [dx + 0.4, 3.2, dz + 0.3], [dx + 0.4, 3.2, dz + 0.3], 30); if (kn > 0.95) cam.position.y += 0.03; }; },
  // 47 — "And now, somebody always answers."
  //   Blocking: the door swings open and warm light pours down the path: Lottie in the doorway with two mugs of tea, smiling up; Buddy's eyes curve into two happy arcs. She holds one mug up to him. The camera lifts away until the house is a small gold window under a very large, very gentle cloud.
  //   Camera: starts medium on the doorway, pulls back and cranes up to a wide of hill, cloud, tower and stars; holds through the tail.
  (S, cam) => { const E = weatherHill32(S, { time: 'night' }); E.gale(0.2); const [dx, dz] = HILL32.door; const B = buddy(S, [4, 11, 0], 1.9); B.tint(0.85); B.root.rotation.y = -0.25; const A = lottie(S, 'happy', [dx, 0.3, dz + 0.2], 14); A.root.visible = false;
    const m1 = mug(S, 0xe8502a), m2 = mug(S, 0x1f9a94); const dl = new THREE.PointLight(0xffc070, 0, 30, 1.4); dl.position.set(dx, 3.4, dz + 2); S.add(dl); E.key(dx + 2, 4.5, dz + 7, 0.9);
    return (t, d) => { const p = t / d; E.update(t); B.update(t); const o = sm(t, 0.15, 0.8); E.door.rotation.y = o * 1.75; A.root.visible = o > 0.25; A.root.position.z = dz + 0.2 + sm(t, 0.4, 1.3) * 1.5; dl.intensity = o * 26; B.knock(null); B.face(mixFace({ ...CALM }, { ...HAPPY, happy: 0.6 }, sm(t, 0.7, 1.5))); B.face({ lx: -0.6, ly: -0.8 }); B.root.position.y = 11 + Math.sin(t * 1.5) * 0.2;
      A.pose(ps(idle(t), walk(t, 0.9, 20 * (t > 0.4 && t < 1.3 ? 1 : 0)), hit([[1.2, { rFwd: 55, lFwd: 55 }], [1.7, { rFwd: 60, rUp: 30, lFwd: 110, lUp: 26 }]], t), { nod: -24 })); hold(m1, A, 'R', [0, 0, 0.25]); hold(m2, A, 'L', [0, 0, 0.25]); m1.visible = m2.visible = A.root.visible; face(A, t, [[0, 'happy'], [1.4, 'beam']]);
      const u = sm(t, 1.4, d); cam.userData.target = null; C(cam, u, [dx + 4.5, 3.4, dz + 11], [dx + 12, 9, dz + 42], [dx + 0.5, 4.2, dz + 1], [dx + 8, 10, dz], 26, 21); }; },
];
