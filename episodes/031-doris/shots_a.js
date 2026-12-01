// Episode 031 (Everybody Gets a Dragon. I Got Doris.) — lines 2–31: the rule, egg day, Doris, the gags, Dragon Day, the worm, the dragons hide, the broom.
import * as THREE from 'three';
import { POSES, idle, walk, D, camPath as C, seg, hit, track, talk, lookAt, anticipate, pinky, sitOn, SIT, HUG, worm31, EMBER31, broom, egg31, nest31, sign31, flame31, std } from '../../engine/kit.js';
import { maggie, brock, baker, mailman, judge, townA, townB, townKid, drg, crusher, doris, setp, BROCK, ps, ramp, sm, lerp, headOf, place, faceCam, hd, allow, hold, hn, lin, shake, arc, look, go, two, lie, FLAIL, burst, HOLE, sqr, upPath, out, clamp01 } from './common.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
// head position f (0 = at ground level, 1 = end of the curve) along an upPath
export const outF = (W, c, f, t = 0, wig = 0) => { const u0 = 60 / c.getLength(); W.place(c, u0 + (1 - u0) * f, null, wig, t); };
export const mid = (A) => { const a = pinky(A, 'R'), b = pinky(A, 'L'); return [(a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2]; };
// egg-day dressing in the square: a pedestal with the hero egg in a nest, an EGG DAY banner on two poles
export const PED = [0, 4], PEDY = 2.4;
export function eggDay(S, r = 0.95) { const g = new THREE.Group(); S.add(g); const st = std({ color: 0x9a948c }), gold = std({ color: 0xe8b830, metalness: 0.6, roughness: 0.35 });
  const p = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.6, PEDY - 0.25, 14), st); p.position.set(PED[0], (PEDY - 0.25) / 2, PED[1]); p.castShadow = true; g.add(p); const tp = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 0.25, 14), gold); tp.position.set(PED[0], PEDY - 0.125, PED[1]); g.add(tp); nest31(g, [PED[0], PEDY, PED[1]], 1.25);
  [-1, 1].forEach(sx => { const po = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 9.5, 8), std({ color: 0x5a3a22 })); po.position.set(sx * 6.4, 4.75, -0.6); g.add(po); }); const b = sign31(g, ['EGG DAY'], [11, 1.9], [0, 8.4, -0.6], 0, { bg: '#b8281e', w: 1024 });
  const e = new THREE.Group(); e.position.set(PED[0], PEDY + 0.2, PED[1]); g.add(e); const full = egg31(r); full.position.y = r; e.add(full); const mat = full.material.clone(); mat.side = THREE.DoubleSide;
  const half = (a, b) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12, 0, 6.283, a, b), mat); m.scale.set(0.8, 1.05, 0.8); m.position.y = r; m.castShadow = true; m.visible = false; e.add(m); return m; }; const top = half(0, Math.PI * 0.46), bot = half(Math.PI * 0.46, Math.PI * 0.54);
  const cr = [...Array(7)].map((_, i) => { const c = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.05, 0.04), new THREE.MeshBasicMaterial({ color: 0x2a1a10 })); const a = (i - 3) * 0.3; c.position.set(Math.sin(a) * r * 0.81, r * 1.12 + (i % 2 ? 0.08 : -0.06), Math.cos(a) * r * 0.81); c.rotation.set(0, a, i % 2 ? 0.6 : -0.6); c.visible = false; e.add(c); return c; });
  const L = new THREE.PointLight(0xffe6a0, 0, 12, 1.5); L.position.set(0, r, 0.4); e.add(L);
  return { g, e, top, bot, full, crack(k) { cr.forEach((c, i) => { c.visible = k * 7 > i; }); L.intensity = k * 14; }, open(k) { const o = k > 0; full.visible = !o; top.visible = bot.visible = o; cr.forEach(c => { if (o) c.visible = false; }); top.position.set(k * 1.5, r + Math.sin(Math.min(1, k) * Math.PI) * 1.2 - k * k * 0.75, k * 0.5); top.rotation.z = -k * 2.2; } }; }
const fireball = (S) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.4, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffb030 })); m.visible = false; S.add(m); return m; };
const TOWER = (c) => upPath(c);
const cA = upPath([[3, 14, 2], [2, 23, 0], [-4, 27, -3], [-12, 23, -7], [-17, 14, -9]]);

export const SHOTS_A = [
  // 2 "In this town, everybody gets a dragon."
  //   Blocking: the WELCOME TO EMBERTON sign (400 PEOPLE / 400 DRAGONS) frame left; a townswoman strolls toward us with her green dragon at heel like a dog; a blue dragon flaps across the top of frame on frame 1.
  //   Camera: low wide push-in; sign on the left third, sky above.
  (S, cam) => { const E = sqr(S, {}); const A = townA(S, 'happy', [-2.4, 0, -2], 0); const d = drg(S, 0, [-0.4, 0, -6], 0, 0.8); const f = drg(S, 2, [0, 10, -2], 90, 1.0, 'flyer');
    return (t, dur) => { E.update(t); const z = lerp(-1, 6.5, (t + 0.3) / (dur + 0.6)); place(A, -3.0, 0, z, 6); A.pose(ps(walk(t, 1.0, 30), { turn: Math.sin(t * 1.5) * 12 })); A.setFace(t > dur * 0.5 ? 'cheerful' : 'happy'); setp(d, -1.2 + Math.sin(t * 2) * 0.15, 0, z - 3.6, 4); d.update(t, 'walk'); d.head.rotation.y = Math.sin(t * 2.2) * 0.4;
      setp(f, lerp(-11, 5, (t + 0.2) / (dur + 0.2)), 10.2 + Math.sin(t * 3) * 0.5, -1, 96); f.update(t, 'fly'); C(cam, sm(t, 0, dur), [-5.6, 2.4, 25], [-6.4, 3.0, 22.5], [-7.4, 4.6, 6], [-7.4, 5.0, 6], 22); }; },
  // 3 "The baker's dragon toasts the bread."
  //   Blocking: baker (left, 3/4) holds a pale loaf out; his red dragon (right, profile) rears back and breathes a jet of fire on it; the loaf goes golden-brown; baker leans back, then sniffs it, pleased.
  //   Camera: medium two-shot in front of the bakery counter, slow push.
  (S, cam) => { const E = sqr(S, {}); const B = baker(S, 'happy', [-22.4, 0, -13.5], 72); const d = drg(S, 1, [-17.6, 0, -13.3], -84, 0.9); const loaf = new THREE.Mesh(new THREE.SphereGeometry(0.5, 14, 10), std({ color: 0xf0d8a8 })); loaf.scale.set(1.5, 0.75, 0.85); S.add(loaf); const sp = burst(S, 12, 0xffb040, 0.08);
    return (t, dur) => { E.update(t); const tf = dur * 0.3, f = sm(t, tf, tf + 0.15) * (1 - sm(t, tf + 0.75, tf + 0.95)); d.fire(f * 0.95); d.update(t, 'idle'); d.neck.rotation.x = -0.3 * sm(t, tf - 0.3, tf) + 0.25 * f; loaf.material.color.set(0xf0d8a8).lerp(new THREE.Color(0x9a5a1e), sm(t, tf + 0.1, tf + 0.8));
      B.setFace(t < tf ? 'happy' : t < tf + 0.95 ? 'whoa' : 'cheerful'); B.pose(ps(idle(t), { rFwd: 58, lFwd: 58, rUp: -10, lUp: -10 }, { lean: -8 * f, nod: t > tf + 0.95 ? 14 : 0 }, look(lookAt(B, [-17.6, 2.2, -13.3]), 0.3))); const m = mid(B); loaf.position.set(m[0] + 0.2, m[1] + 0.3, m[2]); sp(t, tf + 0.1, [m[0], m[1] + 0.4, m[2]], { spread: 1.4, up: 1.6, life: 0.7 });
      C(cam, sm(t, 0, dur), [-19.6, 3.5, -1.2], [-19.9, 3.1, -2.8], [-20.1, 2.7, -13.4], [-20.1, 2.7, -13.4], 22); }; },
  // 4 "The mailman's dragon delivers the mail. As ashes."
  //   Blocking: mailman (left) proudly holds out a white envelope to a bearded customer (right, hands out); the mailman's little blue dragon hovers above and burps a flame on it — it turns black and crumbles to ash in the customer's hands. Customer deadpan; mailman shrugs.
  //   Camera: (a) two-shot, (b) tighter on the customer's face over the ashes.
  (S, cam) => { const E = sqr(S, {}); const Mm = mailman(S, 'cheerful', [-2.5, 0, 4], 50); const Tb = townB(S, 'happy', [2.5, 0, 4], -50); const d = drg(S, 2, [-0.6, 6.2, 1.6], 20, 0.6); d.root.rotation.x = 0.85; const env = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.56, 0.05), std({ color: 0xffffff })); S.add(env); const ash = burst(S, 20, 0x2a2a2a, 0.08);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.55]); E.update(t); const tf = dur * 0.25, f = sm(t, tf, tf + 0.12) * (1 - sm(t, tf + 0.4, tf + 0.55)); d.root.position.y = 6.2 + Math.sin(t * 5) * 0.2; d.update(t, 'fly'); d.fire(f * 0.9); const burnt = sm(t, tf + 0.1, tf + 0.4), gone = sm(t, tf + 0.6, tf + 1.0);
      Mm.setFace(t < tf ? 'cheerful' : t < tf + 0.8 ? 'gasp' : 'nervous'); Mm.pose(ps(idle(t), { rFwd: 78, rUp: -6 }, t > tf + 0.8 ? { lUp: 30, lFwd: 30, tilt: 8 } : {}, look(lookAt(Mm, hd(Tb)), 0.4))); Tb.setFace(t < tf + 0.2 ? 'happy' : t < tf + 0.8 ? 'stunned' : 'flat'); Tb.pose(ps(idle(t, 1, 2), { rFwd: 62, lFwd: 62, rUp: -12, lUp: -12 }, t > tf + 0.8 ? { nod: 16 } : look(lookAt(Tb, hd(Mm)), 0.4)));
      const p = pinky(Mm, 'R'); env.position.set(p.x + 0.5, p.y + 0.1 - gone * 0.4, p.z + 0.1); env.rotation.set(0.3, 0.4, 0); env.material.color.set(0xffffff).lerp(new THREE.Color(0x1a1a1a), burnt); env.scale.setScalar(1 - gone * 0.99); ash(t, tf + 0.6, [p.x + 0.6, p.y, p.z + 0.1], { spread: 0.9, up: -0.4, life: 1.1, grav: 1.6 });
      if (k === 0) C(cam, lt, [0.4, 4.6, 16], [0.2, 4.7, 14.6], [0, 4.6, 3.6], [0, 4.6, 3.6], 22); else faceCam(cam, lt, hd(Tb), -50, { dist: 10.5, lens: 30, side: 1.2, look: -0.9 }); }; },
  // 5 "I'm Maggie. On my egg day, the whole town watched."
  //   Blocking: the square under an EGG DAY banner; Maggie (right of the pedestal) waves to us, then turns to her egg, thrilled. Behind: Mayor Brock in his top hat (left) with big purple Crusher, a neighbour with her dragon, the baker.
  //   Camera: (a) wide push, (b) 3/4 close-up on Maggie looking at the egg.
  (S, cam) => { const E = sqr(S, { sign: false }); const G = eggDay(S); const M = maggie(S, 'cheerful', [3.4, 0, 4.8], -18); const Bk = brock(S, 'smug', [-4.4, 0, 1.8], 22, BROCK); const Cr = crusher(S, [-8.6, 0, -2.6], 28, 1.8); const A = townA(S, 'eager', [7.0, 0, 0.6], -22); const d = drg(S, 0, [10, 0, -1.4], -30, 0.8); const B = baker(S, 'happy', [2.6, 0, -1.6], -6);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.5]); E.update(t); Cr.update(t, 'proud'); d.update(t, 'idle'); Bk.pose(ps(idle(t, 1, 1), POSES.hips)); A.pose(ps(idle(t, 1, 2), { rUp: 20 + Math.sin(t * 6) * 6 })); B.pose(idle(t, 1, 3));
      const tw = dur * 0.5; M.setFace(t < tw ? 'cheerful' : 'eager'); M.pose(ps(idle(t), t < tw ? hit([[0.05, {}], [0.3, { rUp: 138, tilt: -6 }]], t) : hit([[tw, { rUp: 138 }], [tw + 0.25, { rFwd: 50, lFwd: 50, rUp: -14, lUp: -14, lean: 8 }]], t), t < tw ? { rFwd: Math.sin(t * 13) * 12 } : look(lookAt(M, [0, 3.6, 4]), 0.7)));
      if (k === 0) C(cam, lt, [1.8, 3.4, 25], [1.4, 3.9, 22.4], [0.8, 4.2, 2], [0.8, 4.2, 2], 22); else faceCam(cam, lt, hd(M), -18, { dist: 7.2, lens: 34, side: -1.4 }); }; },
  // 6 "My egg cracked. And out came…"
  //   Blocking: close on the egg — it wobbles, a zig-zag crack runs round it, light glows inside; Maggie leans in from the right (eager → gasp); the top pops off on the last beat.
  //   Camera: close push-in on the egg, Maggie's face behind it on the right third.
  (S, cam) => { const E = sqr(S, { sign: false }); const G = eggDay(S); const M = maggie(S, 'eager', [2.7, 0, 2.6], -42); const sp = burst(S, 14, 0xfff4d0, 0.07);
    return (t, dur) => { E.update(t); const u = t / dur, tp = dur * 0.86; G.crack(sm(u, 0.15, 0.7)); G.e.rotation.z = Math.sin(t * 22) * 0.07 * sm(u, 0, 0.5) * (t < tp ? 1 : 0); G.open(hn([[tp, 0], [tp + 0.3, 1]], t)); sp(t, tp, [0, PEDY + 1.6, 4], { spread: 1.6, up: 1.5, life: 0.5 });
      M.setFace(u < 0.45 ? 'eager' : t < tp ? 'gasp' : 'whoa'); M.pose(ps(idle(t), { rFwd: 60, lFwd: 60, rUp: -12, lUp: -12, lean: 10 + sm(u, 0.2, 0.7) * 6 }, look(lookAt(M, [0, 3.6, 4]), 0.8), t > tp ? { lean: -8, bob: 0.05 } : {}));
      C(cam, sm(t, 0, dur), [-0.9, 4.0, 12.2], [-0.5, 3.8, 10.4], [0.9, 3.7, 4], [0.9, 3.7, 4], 32); }; },
  // 7 "a chicken."
  //   Blocking: Doris sits in the bottom half of the shell, looks left, looks right, looks at us and clucks once. Maggie's blank face behind, out of focus.
  //   Camera: tight on Doris, tiny push.
  (S, cam) => { const E = sqr(S, { sign: false }); const G = eggDay(S); G.open(1); G.top.visible = false; const H = doris(S, [0, PEDY + 0.12, 4], 0, 1.0); const M = maggie(S, 'blank', [1.9, 0, 1.4], -20);
    return (t, dur) => { E.update(t); H.update(t * 1.6, 'sit'); H.beak(Math.max(0, Math.sin((t - dur * 0.55) * 14)) * (t > dur * 0.55 && t < dur * 0.55 + 0.45 ? 1 : 0)); M.setFace(t > dur * 0.6 ? 'stunned' : 'blank'); M.pose(ps(idle(t), look(lookAt(M, [0, 3.2, 4]), 0.8)));
      C(cam, sm(t, 0, dur), [0.5, 3.9, 11.2], [0.3, 3.8, 10.2], [0.35, 3.75, 4], [0.35, 3.75, 4], 34); }; },
  // 8 "The square laughed for four straight minutes."
  //   Blocking: (a) the mayor doubled over laughing, Crusher behind him rolling his head back; (b) track along the neighbours: one slaps her knee, the baker wipes a tear, a kid points, a little dragon bounces.
  //   Camera: (a) low angle, (b) lateral track at head height.
  (S, cam) => { const E = sqr(S, { sign: false }); const Bk = brock(S, 'haha', [-1.6, 0, 3], 10, BROCK); const Cr = crusher(S, [3.4, 0, -1.5], -25, 1.8); const A = townA(S, 'haha', [15, 0, 12], -8); const B = baker(S, 'haha', [19.6, 0, 12.6], -12); const K = townKid(S, 'gleeful', [23.4, 0, 14], -24); const d = drg(S, 0, [17.4, 0, 8.6], -10, 0.8);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.5]); E.update(t); Cr.update(t, 'laugh'); d.update(t + 0.3, 'laugh'); const hb = Math.abs(Math.sin(t * 11)); Bk.pose(ps({ lean: 22 + hb * 8, nod: -18, rFwd: 40, lFwd: 40, rUp: -20, lUp: -20, bob: hb * 0.08 }));
      A.pose(ps(idle(t), { lean: 14 + hb * 6, rFwd: 50 + hb * 20, nod: -8 })); B.pose(ps(idle(t, 1, 2), { rFwd: 128, rUp: -20, nod: 6 + Math.sin(t * 11 + 1) * 4, bob: hb * 0.05 })); K.pose(ps({ rFwd: 88, bob: Math.abs(Math.sin(t * 9)) * 0.25, lUp: 30 }));
      if (k === 0) C(cam, lt, [0.2, 2.2, 14], [0.6, 2.5, 12.6], [0.4, 4.4, 2], [0.4, 4.4, 2], 24); else C(cam, lt, [15.4, 3.9, 27], [21, 3.7, 27.5], [15.6, 3.5, 12], [21, 3.3, 12.5], 26); }; },
  // 9 "The mayor's dragon laughed so hard, it set his hat on fire."
  //   Blocking: Crusher's laugh coughs out a fireball that lands on the mayor's top hat; the hat burns like a candle; the mayor laughs on, looks up, and panics.
  //   Camera: medium, push in and tilt up to the burning hat.
  (S, cam) => { const E = sqr(S, { sign: false }); const Bk = brock(S, 'haha', [-1.6, 0, 3], 10, BROCK); const Cr = crusher(S, [3.6, 0, -0.5], -32, 1.8); const fb = fireball(S); const fl = flame31(1.3); S.add(fl); const L = new THREE.PointLight(0xff9040, 0, 14, 1.5); S.add(L);
    return (t, dur) => { E.update(t); const tf = dur * 0.22, hb = Math.abs(Math.sin(t * 11)); Cr.update(t, t < tf + 0.3 ? 'laugh' : 'idle'); Cr.fire(sm(t, tf - 0.12, tf) * (1 - sm(t, tf + 0.1, tf + 0.25)) * 0.6); if (t > tf + 0.3) { Cr.pupil(0.6); Cr.head.rotation.y = 0.5; Cr.jaw(0.5); }
      const top = hd(Bk, 2.2); const a = Cr.mouth(), u = clamp01((t - tf) / 0.22); fb.visible = u > 0 && u < 1; fb.position.set(...arc([a.x, a.y, a.z], top, 1.2, u)); const on = t > tf + 0.22; fl.visible = on; fl.position.set(top[0], top[1] - 0.25, top[2]); fl.userData.flick(t); fl.scale.multiplyScalar(hn([[tf + 0.22, 0.01], [tf + 0.5, 1]], t)); L.position.set(top[0], top[1] + 1, top[2] + 1); L.intensity = on ? 22 : 0;
      const t2 = tf + 0.7, t3 = tf + 1.25; Bk.setFace(t < t2 ? 'haha' : t < t3 ? 'stunned' : 'terror'); Bk.pose(t < t2 ? ps({ lean: 16 + hb * 8, nod: -14, rFwd: 40, lFwd: 40, rUp: -20, lUp: -20, bob: hb * 0.08 }) : t < t3 ? ps(idle(t), hit([[t2, { lean: 16 }], [t2 + 0.2, { nod: -24 }]], t)) : ps({ rUp: 140 + Math.sin(t * 22) * 22, lUp: 140 + Math.sin(t * 22 + 2) * 22, nod: -18, bob: Math.abs(Math.sin(t * 14)) * 0.25 }));
      C(cam, sm(t, 0, dur), [-0.2, 4.0, 14.5], [-0.9, 5.2, 11.8], [-0.6, 5.0, 3], [-1.4, 6.3, 3], 28); }; },
  // 10 "I named her Doris."
  //   Blocking: Maggie's yard. On the giant stable the sign DRAGON is struck out and DORIS painted under it; tilt down to Maggie (paintbrush hand up, proud) and Doris sitting on her tiny nest box in the enormous doorway.
  //   Camera: tilt down from the sign, push in.
  (S, cam) => { const E = S.userData.env = null; const Y = yard(S, 'day'); const M = maggie(S, 'cheerful', [5.9, 0, -6.4], 24); const H = doris(S, [9, 1.6, -8.2], -8, 1.1);
    return (t, dur) => { Y.update(t); H.update(t, 'sit'); M.setFace(t > dur * 0.6 ? 'proud' : 'cheerful'); M.pose(ps(idle(t), hit([[0.1, { rUp: 150 }], [dur * 0.55, { rUp: 150 }], [dur * 0.55 + 0.3, POSES.hips]], t), look(lookAt(M, [9, 2.4, -8.2]), sm(t, dur * 0.5, dur * 0.7) * 0.7)));
      C(cam, sm(t, 0, dur * 0.8), [6.8, 9.5, 13], [7.2, 4.0, 6.5], [9, 13.4, -8.4], [7.4, 3.0, -7.6], 26); }; },
  // 11 "Doris can't fly. Doris can't breathe fire."
  //   Blocking: (a) Doris launches off the gatepost flapping like mad and drops straight down; Maggie behind the gate, arms up, then winces. (b) Doris squares up to a pile of unlit logs, puffs up, strains… one tiny puff of dust.
  //   Camera: (a) low from outside the gate, (b) ground-level profile close-up.
  (S, cam) => { const Y = yard(S, 'day'); const M = maggie(S, 'eager', [-0.3, 0, 2.4], 8); const H = doris(S, [2.4, 3.55, 5.5], 20, 1.1); const fe = burst(S, 10, 0xffffff, 0.09), pf = burst(S, 6, 0xd8d0c0, 0.06); const logs = new THREE.Group(); logs.position.set(1.3, 0, 11.5); S.add(logs); [[0, 0.3], [0.35, -0.3], [-0.35, 0.9]].forEach(([y, r], i) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1.5, 8), std({ color: 0x6a4526 })); l.rotation.set(Math.PI / 2, 0, r); l.position.set(0, 0.18 + (i === 2 ? 0.3 : 0), i * 0.05); l.castShadow = true; logs.add(l); });
    return (t, dur) => { const [k, lt, st] = seg3(t, dur, 0.5); Y.update(t);
      if (k === 0) { const tj = 0.35, u = st - tj, y = u < 0 ? 3.55 : u < 0.3 ? 3.55 + Math.sin(u / 0.3 * Math.PI) * 0.7 : Math.max(0, 3.55 - (u - 0.3) * (u - 0.3) * 60); setp(H, 2.4 + clamp01(u) * 0.9, y, 5.5 + clamp01(u) * 1.6, 20); H.update(t, u < 0 ? 'stare' : y > 0 ? 'run' : 'idle'); H.g.rotation.z = y > 0 && u > 0.3 ? (u - 0.3) * 6 : 0; fe(st, tj + 0.52, [3.3, 0.5, 7.1], { spread: 1.6, up: 1.4, life: 0.6 });
        M.setFace(u < 0.3 ? 'eager' : 'wince'); M.pose(ps(idle(t), u < 0.3 ? { rUp: 140, lUp: 140 } : hit([[tj + 0.3, { rUp: 140, lUp: 140 }], [tj + 0.6, { rFwd: 120, lFwd: 120, rUp: -20, lUp: -20, nod: 12 }]], st))); C(cam, lt, [5.2, 2.2, 16], [4.8, 2.0, 14.6], [2.2, 2.9, 5.5], [2.2, 2.4, 5.5], 26); }
      else { const ts = 0.25, u = st - ts; setp(H, -0.9, 0, 11.5, 90); H.g.rotation.z = 0; H.update(t, 'stare'); H.puff(sm(u, 0, 0.5) * 1.6 * (u < 0.75 ? 1 : 0.2)); H.brow(-0.8); H.beak(u > 0.5 && u < 0.9 ? 1 : 0); H.root.position.x = -0.9 + (u > 0 && u < 0.75 ? Math.sin(t * 50) * 0.03 : 0); pf(st, ts + 0.6, [0.1, 1.5, 11.5], { spread: 0.5, up: 0.3, life: 0.5, grav: 0 });
        M.root.position.set(-30, 0, 0); C(cam, lt, [0.3, 1.7, 19.6], [0.3, 1.6, 18.2], [0.2, 1.5, 11.5], [0.2, 1.5, 11.5], 34); } }; },
  // 12 "She lays one egg a day, and screams at sunrise."
  //   Blocking: sunrise. (a) Doris stands up off her nest — one egg under her — and looks at us, proud. (b) Doris on the gatepost against the huge rising sun, neck stretched, beak wide, screaming; rings of sound roll out.
  //   Camera: (a) close on the nest box, (b) long-lens silhouette against the sun.
  (S, cam) => { const Y = yard(S, 'sunrise'); const H = doris(S, [9, 1.6, -8.2], -8, 1.1); const e = egg31(0.34); S.add(e); e.position.set(9, 1.95, -8.15); const rings = [0, 1, 2].map(() => { const r = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 6, 28), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 })); r.visible = false; S.add(r); return r; });
    return (t, dur) => { const [k, lt, st] = seg3(t, dur, 0.45); Y.update(t);
      if (k === 0) { const up = hn([[0.3, 0], [0.55, 1]], st); setp(H, 9 - up * 0.9, 1.6, -8.2 + up * 0.25, -8 + up * 40); H.update(t, up > 0.5 ? 'idle' : 'sit'); H.head.rotation.y = up > 0.5 ? -0.5 : 0; H.brow(0.2); Y.keyAt(10.5, 4.4, -3, 0, 0xffe2c0, 0.4); C(cam, lt, [10.2, 2.9, -1.2], [9.9, 2.8, -2.6], [8.8, 2.4, -8.2], [8.8, 2.4, -8.2], 34); }
      else { setp(H, -12.35 + Math.sin(t * 40) * 0.02, 2.1, 5.5, 96); H.update(t, 'stare'); H.neck.rotation.x = -0.85; H.head.rotation.x = -0.45; H.beak(1); H.puff(1); e.visible = false; rings.forEach((r, i) => { const u = (st * 1.6 + i / 3) % 1; r.visible = true; r.position.set(-11.5 + u * 1.2, 3.9 + u * 1.6, 5.5); r.rotation.set(0, 0.5, 0); r.scale.setScalar(0.3 + u * 2.6); r.material.opacity = 0.8 * (1 - u); });
        C(cam, lt, [-16.4, 1.7, 18.6], [-16.1, 1.8, 17.6], [-12.2, 3.1, 5.5], [-12.2, 3.1, 5.5], 34); shake(cam, t, 0, 0.3, 9); } }; },
  // 13 "At the dragon races, we came in last. Two days later."
  //   Blocking: (a) three dragons blast under the FINISH arch straight at us, crowd cheering either side. (b) same arch, empty square, a man sweeping up — Doris strolls over the line pecking at confetti, Maggie trudges behind, wrecked.
  //   Camera: (a) low wide locked, (b) lower, tighter on the line.
  (S, cam) => { const E = sqr(S, { race: true, sign: false, fountain: true }); const ds = [0, 1, 2].map(i => drg(S, [1, 2, 4][i], [(i - 1) * 3.4, 4, -30], 0, 0.9)); const A = townA(S, 'gleeful', [-6.4, 0, 8], 20); const B = townB(S, 'cheerful', [6.4, 0, 8], -20); const H = doris(S, [-1.6, 0, -40], 0, 1.1); const M = maggie(S, 'exhausted', [-4.4, 0, -40], 0); const br = broom(S); const cf = burst(S, 24, 0xf2c430, 0.1);
    return (t, dur) => { const [k, lt, st] = seg3(t, dur, 0.5); E.update(t);
      if (k === 0) { ds.forEach((d, i) => { const u = clamp01((st + 0.25 - i * 0.12) / 0.75); setp(d, (i - 1) * 3.4, 3.4 + i * 0.9 + Math.sin(t * 9 + i) * 0.3, lerp(-26, 22, u), 0); d.update(t * 1.6, 'fly'); }); A.pose(ps({ rUp: 150, lUp: 150, bob: Math.abs(Math.sin(t * 9)) * 0.3 })); B.pose(ps({ rUp: 140 + Math.sin(t * 12) * 14, lUp: 20, bob: Math.abs(Math.sin(t * 9 + 1)) * 0.2 })); cf(st, 0.42, [0, 7, 4], { spread: 6, up: 1, life: 0.9 }); br.visible = false;
        C(cam, lt, [0, 1.7, 17], [0, 1.9, 16], [0, 4.6, 2], [0, 4.8, 2], 22); }
      else { ds.forEach(d => d.root.position.set(0, -50, 0)); A.root.position.y = -50; br.visible = true; place(B, 5.6, 0, 7.2, -60); B.setFace('flat'); const sw = Math.sin(t * 4); B.pose(ps({ rFwd: 50 + sw * 14, lFwd: 40 + sw * 14, rUp: -14, lUp: -10, lean: 12, nod: 14 })); hold(br, B, 'R', [0, 0.6, 0]); br.rotation.set(0.25 + sw * 0.12, 0, 0.1);
        const z = lerp(0.5, 5.2, lt); setp(H, -1.6, 0, z, 10); H.update(t, lt > 0.55 && lt < 0.8 ? 'peck' : 'strut'); place(M, -4.6, 0, z - 4.4, 6); M.pose(ps(walk(t, 0.55, 16), { lean: 14, nod: 16, rUp: 4, lUp: 4 })); C(cam, lt, [-0.4, 1.3, 14.2], [-0.8, 1.5, 13], [-2, 2.7, 3.5], [-2, 2.7, 3.5], 26); } }; },
  // 14 "At the fire show, she pecked a judge."
  //   Blocking: the JUDGES table. Doris on the table stares the judge down, hops and pecks her right on the glasses; the judge's arms fly up; Maggie (foreground left) reaches in, mortified.
  //   Camera: 3/4 from Maggie's side, small push.
  (S, cam) => { const E = sqr(S, { show: true, sign: false }); const J = judge(S, 'stern', [8.6, 0, -1.4], -14); const H = doris(S, [7.2, 2.66, 1.0], 160, 1.0); const M = maggie(S, 'nervous', [3.4, 0, 3.0], 62); const sp = burst(S, 10, 0xffffff, 0.09);
    return (t, dur) => { E.update(t); const tp = dur * 0.42, u = t - tp, j = u > -0.15 && u < 0.25 ? Math.sin((u + 0.15) / 0.4 * Math.PI) : 0; setp(H, 7.2 + j * 0.9, 2.66 + j * 1.5, 1.0 - j * 1.6, 160); H.update(t, u > -0.05 && u < 0.2 ? 'peck' : 'stare', 3); H.brow(-0.9); sp(t, tp + 0.02, [8.2, 4.3, -0.5], { spread: 1.2, up: 1, life: 0.5 });
      J.setFace(u < 0 ? 'stern' : 'yell'); J.pose(ps(idle(t), u < 0 ? { rFwd: 30, lFwd: 30, nod: 10 } : hit([[tp, {}], [tp + 0.18, { rUp: 140, lUp: 140, lean: -16, nod: -14 }]], t), u > 0.2 ? { rFwd: Math.sin(t * 20) * 10 } : {}));
      M.setFace(u < 0 ? 'nervous' : 'wince'); M.pose(ps(idle(t), u < 0 ? { rFwd: 30 } : hit([[tp, { rFwd: 30 }], [tp + 0.3, { rFwd: 88, lFwd: 88, lean: 10 }]], t))); C(cam, sm(t, 0, dur), [5.0, 4.6, 13.4], [5.4, 4.4, 12], [7.0, 3.7, 0.2], [7.0, 3.7, 0.2], 26); }; },
  // 15 "Leave it home," said Mayor Brock. "It's embarrassing the dragons."
  //   Blocking: (a) the mayor (hatless now, a scorched tuft of smoke) points down at Doris and lays down the law; Crusher behind him looks pointedly away. (b) Maggie holding Doris against her chest — both frowning.
  //   Camera: (a) medium slightly low, (b) 3/4 close on Maggie + Doris.
  (S, cam) => { const E = sqr(S, { show: true, sign: false }); const Bk = brock(S, 'stern', [-1.4, 0, 4], 14); const Cr = crusher(S, [3.2, 0, -2.4], -30, 1.8); const M = maggie(S, 'frown', [-12, 0, 12], 40); const H = doris(S, [0, 0, 0], 40, 0.95);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.6]); E.update(t); Cr.update(t, 'idle'); Cr.head.rotation.y = lerp(-0.9, 0.2, sm(t, dur * 0.3, dur * 0.4)) + (t > dur * 0.4 ? -1.1 * sm(t, dur * 0.48, dur * 0.56) : 0);
      Bk.setFace(t < 0.5 ? 'stern' : 'scold'); Bk.pose(ps(idle(t), hit([[0.05, {}], [0.3, { rFwd: 62, rUp: 8, lean: 8, nod: 10 }], [dur * 0.38, { rFwd: 62, rUp: 8, lean: 8, nod: 10 }], [dur * 0.38 + 0.3, { rFwd: 20, lUp: 70, lFwd: 30 }]], t), k === 0 ? talk(t) : {}));
      M.setFace(lt > 0.5 && k ? 'pout' : 'frown'); M.pose(ps(idle(t), { rFwd: 64, lFwd: 64, rUp: -24, lUp: -24, nod: 6 })); const m = mid(M); setp(H, m[0] - 0.1, m[1] - 0.75, m[2] - 0.25, 40); H.update(t, 'sit'); H.brow(-0.7);
      if (k === 0) C(cam, lt, [0.4, 3.9, 15.5], [0, 4.2, 14], [0.2, 4.8, 3], [0.2, 4.8, 3], 28); else faceCam(cam, lt, hd(M), 40, { dist: 9.4, lens: 30, look: -0.3, up: 0.9, side: 0.3 }); }; },
  // 16 "Then came Dragon Day. The big parade."
  //   Blocking: bunting everywhere; the dragon-head float rolls left to right with the mayor waving on the back; three dragons march ahead of it, chests out; two more fly over; neighbours cheer behind.
  //   Camera: low wide, crane up as the float passes.
  (S, cam) => { const E = sqr(S, { parade: true, float: true, sign: false }); E.float.rotation.y = 0; const Bk = brock(S, 'beam', [0, 2.1, 1], 30); const ds = [0, 1, 2].map(i => drg(S, [3, 1, 5][i], [0, 0, 0], 90, 0.9)); const fs = [0, 1].map(i => drg(S, [2, 6][i], [0, 0, 0], 90, 0.8, 'fly' + i)); const A = townB(S, 'cheerful', [1.5, 0, -3.2], 0); const B = baker(S, 'happy', [7, 0, -2.6], -10);
    return (t, dur) => { E.update(t); const fx = lerp(-8, 1, t / dur); E.float.position.set(fx, 0, 1.2); E.float.position.y = Math.abs(Math.sin(t * 7)) * 0.04; place(Bk, fx - 2.1, 2.1, 1.2, 35); Bk.pose(ps(idle(t), { rUp: 140, rFwd: Math.sin(t * 9) * 14, lUp: 24 }));
      ds.forEach((d, i) => { setp(d, fx + 6.5 + i * 3.4, 0, 2.6 - (i % 2) * 2.4, 90); d.update(t + i * 0.3, 'walk'); d.neck.rotation.x = -0.3; d.wings.forEach((w, j) => { w.rotation.z = (j ? 1 : -1) * 0.9; }); }); fs.forEach((d, i) => { setp(d, lerp(-14, 12, (t / dur + i * 0.35) % 1), 9.5 + i * 2 + Math.sin(t * 4 + i) * 0.4, -3 - i * 3, 90); d.update(t + i, 'fly'); });
      A.pose(ps({ rUp: 150, lUp: 150, bob: Math.abs(Math.sin(t * 8)) * 0.2 })); B.pose(ps(idle(t), { rUp: 136, rFwd: Math.sin(t * 10) * 12 })); C(cam, sm(t, 0, dur), [9, 2.0, 18], [6.5, 4.6, 16], [2, 3.6, 1], [3, 4.6, 1], 22); }; },
  // 17 "Doris and I watched from behind a fence."
  //   Blocking: Maggie leans on the fence, chin low; Doris stands on the pickets beside her. Both follow the parade off-screen right; Maggie sighs; Doris pecks a picket.
  //   Camera: medium from the square side, slow push; fence across the lower third.
  (S, cam) => { const E = sqr(S, { parade: true, sign: false }); const M = maggie(S, 'frown', [-18.6, 0, 7.4], 14); const H = doris(S, [-15.3, 2.55, 9], 24, 1.1);
    return (t, dur) => { E.update(t); const ts = dur * 0.55; M.setFace(t < ts ? 'frown' : 'sad'); M.pose(ps(idle(t, 1.3), { rFwd: 70, lFwd: 70, rUp: -18, lUp: -18, lean: 10 }, look(lookAt(M, [lerp(-4, 8, t / dur), 4, 2]), 0.6), t > ts ? { nod: 8, bob: -0.05 * Math.sin((t - ts) * 3) } : {})); H.update(t, t > ts + 0.2 ? 'peck' : 'idle'); H.head.rotation.y = t > ts + 0.2 ? 0 : lerp(0.2, 0.7, t / dur);
      C(cam, sm(t, 0, dur), [-16.2, 3.5, 20.5], [-16.8, 3.7, 19], [-17.1, 3.5, 9], [-17.1, 3.5, 9], 26); }; },
  // 18 "That's when the square cracked open."
  //   Blocking: the cobbles between the fountain and the float heave, crack and fall in — a black hole opens; chunks and dust fly; two dragons nearby leap back.
  //   Camera: high 3/4, push in, hard shake.
  (S, cam) => { const E = sqr(S, { parade: true, float: true, sign: false }); const d1 = drg(S, 3, [-5, 0, 7], 60, 0.9), d2 = drg(S, 5, [10.5, 0, 9], -50, 0.85); const ch = burst(S, 22, 0x8a8078, 0.4), du = burst(S, 16, 0xd8ccb8, 0.3);
    return (t, dur) => { E.update(t); const t0 = dur * 0.3; E.hole(hn([[t0, 0], [t0 + 0.5, 1]], t)); ch(t, t0, [HOLE[0], 0.5, HOLE[1]], { spread: 6, up: 7, life: 1.1, grav: 9 }); du(t, t0 + 0.1, [HOLE[0], 0.6, HOLE[1]], { spread: 7, up: 2, life: 1.2, grav: 0 });
      [d1, d2].forEach((d, i) => { const j = hn([[t0 + 0.1 + i * 0.15, 0], [t0 + 0.4 + i * 0.15, 1]], t); d.root.position.x = (i ? 10.5 : -5) + (i ? 1 : -1) * j * 3; d.update(t, t > t0 + 0.1 ? 'scared' : 'idle'); d.pupil(t > t0 ? 0.55 : 1); });
      C(cam, sm(t, 0, dur), [-7, 9.5, 19], [-5.5, 8.2, 17], [3, 0.5, 2], [3, 0.5, 2], 24); if (t > t0 - 0.3) shake(cam, t, t0 - 0.3, 1.6, 1.6); }; },
  // 19 "And a worm came out. As long as Main Street."
  //   Blocking: (a) the worm shoots up out of the hole past the camera, taller than the houses. (b) high wide: it arcs over the whole square toward the bakery; tiny neighbours and dragons stare up.
  //   Camera: (a) ground-level, tilting up fast; (b) rooftop-height wide.
  (S, cam) => { const E = sqr(S, { parade: true, float: true, sign: false }); E.hole(1); const W = worm31(S); const A = townA(S, 'terror', [-7, 0, 11], 30); const K = townKid(S, 'whoa', [-10.5, 0, 13], 30); const d = drg(S, 0, [-13, 0, 9], 40, 0.8); const ch = burst(S, 18, 0x8a8078, 0.35);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.45]); E.update(t); const f = k === 0 ? lerp(0.02, 0.5, lt) : lerp(0.5, 1, sm(lt, 0, 0.8)); outF(W, cA, f, t); W.mouth(0.5 + f * 0.6); ch(t, 0.05, [HOLE[0], 1, HOLE[1]], { spread: 5, up: 8, life: 1, grav: 9 });
      A.pose(ps(idle(t), { nod: -30, rUp: 30, lUp: 30 })); K.pose(ps(idle(t), { nod: -34, rFwd: 100 })); d.update(t, 'scared', 0.5); d.neck.rotation.x = -0.6;
      if (k === 0) { C(cam, lt, [10, 1.5, 15], [10.5, 1.3, 16], [3, 4, 2], [2.5, 17, 1], 22); shake(cam, t, 0, 1, 1.2); } else C(cam, lt, [-27, 19, 41], [-25, 20, 39], [-3, 11, -3], [-4, 12, -3], 22); }; },
  // 20 "It swallowed the fountain in one gulp."
  //   Blocking: the head swings down over the dragon fountain, mouth stretching wide; the fountain vanishes into it; the worm lifts, and a fountain-shaped lump slides down its neck.
  //   Camera: side-on wide from the bakery side, slight push.
  (S, cam) => { const E = sqr(S, { parade: true, float: true, sign: false }); E.hole(1); const W = worm31(S); const c = upPath([[3, 12, 2], [2.6, 17.5, -1], [1, 17, -4], [0, 10, -6], [0, 3.4, -6]]); const sp = burst(S, 14, 0xc8f0ff, 0.14);
    return (t, dur) => { E.update(t); const tg = dur * 0.42; const f = t < tg ? lerp(0.62, 1, sm(t, 0, tg)) : lerp(1, 0.78, sm(t, tg + 0.15, tg + 0.7)); outF(W, c, f, t); W.mouth(t < tg ? 0.6 + sm(t, 0, tg) * 1.7 : lerp(2.3, 0.15, sm(t, tg, tg + 0.2))); const g = sm(t, tg - 0.12, tg + 0.1); E.fountain.scale.setScalar(1 - g * 0.97); E.fountain.position.y = g * 4; E.fountain.visible = g < 0.98;
      W.bulge(lerp(0, 11, sm(t, tg + 0.1, dur)), t > tg + 0.1 ? 1 : 0); sp(t, tg, [0, 3, -6], { spread: 4, up: 3, life: 0.7, grav: 6 }); C(cam, sm(t, 0, dur), [-15, 3.2, 7], [-13.4, 3.8, 6], [0.6, 7, -4], [0.6, 7.6, -4], 22); shake(cam, t, tg, 0.8); }; },
  // 21 "Dragons!" yelled the mayor. "Attack!"
  //   Blocking: the mayor (hatless) throws an arm at the worm and bellows; Crusher beside him looks up at the worm, then slowly at the mayor. The worm sways in the background.
  //   Camera: low 3/4 on the mayor, push.
  (S, cam) => { const E = sqr(S, { parade: true, float: true, sign: false, fountain: false }); E.hole(1); const W = worm31(S); const Bk = brock(S, 'furious', [-7, 0, 9.5], 28); const Cr = crusher(S, [-12.4, 0, 5.4], 40, 1.8);
    return (t, dur) => { E.update(t); outF(W, cA, 0.86 + Math.sin(t * 0.9) * 0.03, t); W.mouth(0.5); const tp = 0.25; Bk.setFace(t < tp ? 'furious' : 'yell'); Bk.pose(ps(idle(t), anticipate(t, tp), hit([[tp - 0.1, { rFwd: 20 }], [tp + 0.2, { rFwd: 100, rUp: 30, lean: 8 }]], t), talk(t, 1.4), { turn: -20 + sm(t, dur * 0.55, dur * 0.7) * 50 }));
      Cr.update(t, 'idle'); Cr.neck.rotation.x = lerp(-0.6, 0, sm(t, dur * 0.5, dur * 0.7)); Cr.head.rotation.y = lerp(-0.3, 0.9, sm(t, dur * 0.5, dur * 0.7)); Cr.pupil(0.6); C(cam, sm(t, 0, dur), [-3.6, 2.2, 19.5], [-4.2, 2.6, 18], [-6.8, 5.6, 9.5], [-6.8, 5.8, 9.5], 24); }; },
  // 22 "Four hundred dragons looked at the worm."
  //   Blocking: the worm's point of view — a grid of dragons of every colour, all craning up at us; one blinks; their pupils shrink together.
  //   Camera: high, looking straight down the worm's nose; slow push.
  (S, cam) => { const E = sqr(S, { parade: true, sign: false, fountain: false, statue: false }); E.fountain.visible = false; const ds = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) ds.push(drg(S, r * 5 + c + r, [(c - 2) * 2.7 + (r % 2) * 0.9, 0, 5 - r * 3.4], (c - 2) * -6, 0.72 + ((r + c) % 3) * 0.06));
    return (t, dur) => { E.update(t); const tk = dur * 0.6; ds.forEach((d, i) => { d.update(t + i, 'idle'); d.neck.rotation.x = -0.75; d.head.rotation.x = -0.35; d.pupil(lerp(1, 0.4, sm(t, tk + (i % 5) * 0.04, tk + 0.2 + (i % 5) * 0.04))); d.jaw(sm(t, tk, tk + 0.3) * 0.7); d.bodyG.position.x = t > tk + 0.2 ? Math.sin(t * 45 + i) * 0.025 : 0; });
      C(cam, sm(t, 0, dur), [0, 13.5, 14.5], [0, 12, 12.8], [0, 1.2, -0.4], [0, 1.2, -0.4], 24); }; },
  // 23 "Then four hundred dragons hid behind the bakery."
  //   Blocking: a stampede right to left: dragons skid round the corner of the BAKERY and pile up behind it; three pairs of eyes peek over the roof ridge; the last one runs in late and squeezes in.
  //   Camera: wide 3/4 on the bakery, drifting left with the runners.
  (S, cam) => { const E = sqr(S, { parade: true, sign: false }); const run = [...Array(6)].map((_, i) => drg(S, i + 1, [0, 0, 0], -90, 0.8 + (i % 3) * 0.06)); const roof = [0, 1, 2].map(i => drg(S, [2, 4, 6][i], [-27.4 + i * 3.6, 14.3, -28.7], 0, 0.8)); const pile = [0, 1, 2].map(i => drg(S, [0, 3, 5][i], [-12.6 + i * 0.9, i * 1.5, -24.4 - i * 0.5], [-50, -20, -70][i], 0.85)); const du = burst(S, 14, 0xd8ccb8, 0.22);
    return (t, dur) => { E.update(t); run.forEach((d, i) => { const u = clamp01((t + 0.5 - i * 0.26) / 1.15), e = u * u * (3 - 2 * u); const x = lerp(8 + i * 3, -11.6 - (i % 3) * 1.2, e), z = lerp(-6 - (i % 3) * 3, -22.6 - (i % 2) * 2.4 - i * 0.5, e); setp(d, x, 0, z, u < 1 ? -75 : -40 + i * 25); d.update(t * 1.3 + i, u < 1 ? 'run' : 'scared'); d.pupil(0.5); });
      roof.forEach((d, i) => { d.root.position.y = 14.3 - 1.2 * (1 - sm(t, 0.3 + i * 0.3, 0.6 + i * 0.3)); d.update(t + i, 'scared', 0.6); d.neck.rotation.x = -0.1; d.pupil(0.5); }); pile.forEach((d, i) => { d.update(t + i * 2, 'scared'); d.pupil(0.5); }); du(t % 0.5, 0, [-10, 0.5, -20], { spread: 3, up: 1.5, life: 0.5, grav: 1 });
      C(cam, sm(t, 0, dur), [-7, 5.5, 4], [-9, 6.2, 1], [-16, 6.5, -22], [-17.5, 7, -23], 22); }; },
  // 24 "Turns out, dragons are terrified of worms."
  //   Blocking: behind the bakery — three dragons huddled against the wall, hugging, wings over their heads, knees knocking; the big purple one tries to hide behind the smallest.
  //   Camera: close, low, slow push; the wall fills the left edge.
  (S, cam) => { const E = sqr(S, { parade: true, sign: false }); const a = drg(S, 1, [-12.8, 0, -25], -14, 0.9), b = drg(S, 2, [-10.2, 0, -26], 16, 0.8), c = drg(S, 4, [-11.4, 0, -22.8], 4, 0.5), Cr = crusher(S, [-9.6, 0, -30.5], -10, 1.7);
    return (t, dur) => { E.update(t); [a, b, c, Cr].forEach((d, i) => { d.update(t + i, 'scared', i === 3 ? 0.7 : 1); d.pupil(0.45); }); a.head.rotation.y = 0.4; b.head.rotation.y = -0.4 + Math.sin(t * 3) * 0.2; c.head.rotation.y = Math.sin(t * 5) * 0.5; Cr.neck.rotation.x = 0.2; E.keyAt(-9, 4, -19, 0, 0xffe2c0, 1.3);
      C(cam, sm(t, 0, dur), [-8.6, 2.5, -13.5], [-9.4, 2.3, -15.5], [-11.4, 2.3, -25], [-11.4, 2.3, -25], 30); }; },
  // 25 "Nobody knew. It had never come up."
  //   Blocking: the baker and the mailman side by side; they look at each other, shrug in turn, and look back at us.
  //   Camera: flat two-shot, tiny push — the stillness is the joke.
  (S, cam) => { const E = sqr(S, { parade: true, sign: false, fountain: false }); const B = baker(S, 'confused', [-3.3, 0, 12], 14); const Mm = mailman(S, 'blank', [3.3, 0, 12], -14);
    return (t, dur) => { E.update(t); const t1 = dur * 0.25, t2 = dur * 0.55; const lk = sm(t, 0.1, 0.35) * (1 - sm(t, t2 + 0.2, t2 + 0.45)); B.setFace(t > t2 + 0.3 ? 'flat' : 'confused'); Mm.setFace(t > t2 + 0.3 ? 'flat' : t > t1 ? 'confused' : 'blank');
      B.pose(ps(idle(t), look(lookAt(B, hd(Mm)), lk * 0.6), hit([[t1, {}], [t1 + 0.22, POSES.shrug], [t1 + 0.75, POSES.shrug], [t1 + 1.0, {}]], t))); Mm.pose(ps(idle(t, 1, 2), look(lookAt(Mm, hd(B)), lk * 0.6), hit([[t2, {}], [t2 + 0.22, POSES.shrug], [t2 + 0.75, POSES.shrug], [t2 + 1.0, {}]], t)));
      two(cam, sm(t, 0, dur), 0, 4.3, 12, { dist: 17, lens: 24, push: 0.8 }); }; },
  // 26 "The mayor's dragon jumped into his arms. It weighs a ton."
  //   Blocking: (a) Crusher gallops at the mayor and leaps; the mayor throws his arms out, catches him for half a second. (b) the mayor is face-down on the cobbles, Crusher sitting on his back, still shaking; dust settles.
  //   Camera: (a) medium wide, (b) low, closer, from the head end.
  (S, cam) => { const E = sqr(S, { parade: true, sign: false, fountain: false }); E.hole(1); const Bk = brock(S, 'terror', [0, 0, 9], 16); const Cr = crusher(S, [9, 0, 6], -80, 1.7); const du = burst(S, 16, 0xd8ccb8, 0.26);
    return (t, dur) => { const [k, lt, st] = seg3(t, dur, 0.5); E.update(t);
      if (k === 0) { const tj = 0.5, u = clamp01((st - tj) / 0.4); const p = st < tj ? [lerp(10, 5.5, sm(st, 0, tj)), 0, 9.6] : arc([5.5, 0, 9.6], [0.6, 2.3, 10.6], 2.2, u); setp(Cr, p[0], p[1], p[2], -80); Cr.update(t * 1.4, st < tj ? 'run' : 'scared'); Cr.pupil(0.5); Cr.root.rotation.z = u * 0.5; Bk.root.rotation.set(0, 16 * D, 0); Bk.root.position.set(0, -u * u * 0.5, 9);
        Bk.setFace(st < tj ? 'terror' : u < 0.9 ? 'whoa' : 'wince'); Bk.pose(ps(st < tj ? { nod: -20, turn: -40, rUp: 30, lUp: 30 } : hit([[tj, { turn: 40 }], [tj + 0.25, { ...HUG, turn: 30, lean: -10 }]], st), { rLeg: u * 30, lLeg: u * 30 })); C(cam, lt, [1.4, 3.3, 22], [1.0, 3.1, 20.4], [2.4, 3.4, 9.4], [1.2, 3.2, 9.4], 24); }
      else { under(Bk, Cr, t, 0, 6); Bk.setFace('dizzy'); du(st, 0, [0, 0.5, 9], { spread: 5, up: 1.5, life: 0.8, grav: 1 }); C(cam, lt, [2.8, 2.3, 18.5], [2.2, 2.0, 17.2], [0, 1.9, 9.4], [0, 1.9, 9.4], 28); shake(cam, st, 0, 1.2); } }; },
  // 27 "The worm ate the statue. Then the parade float."
  //   Blocking: (a) the head drops on the gold statue of the mayor — gone, plinth and all. (b) it turns, hoovers up the dragon-head float; a statue-shaped lump is already sliding down its neck.
  //   Camera: (a) low from the square, (b) reverse low from beside the float.
  (S, cam) => { const E = sqr(S, { parade: true, float: true, sign: false, fountain: false }); E.hole(1); const W = worm31(S); const c1 = upPath([[3, 12, 2], [5, 17.5, 0.5], [9, 16.5, -1.8], [11.5, 10.5, -3]]), c2 = upPath([[3, 12, 2], [7, 18.5, 3], [13, 16.5, 5], [16.6, 9.5, 6]]);
    return (t, dur) => { const [k, lt, st] = seg3(t, dur, 0.5); E.update(t); const tg = k === 0 ? 0.5 : 0.55, c = k === 0 ? c1 : c2; const f = st < tg ? lerp(0.7, 1, sm(st, 0, tg)) : lerp(1, 0.82, sm(st, tg + 0.1, tg + 0.5)); outF(W, c, f, t); W.mouth(st < tg ? 0.6 + sm(st, 0, tg) * 1.6 : lerp(2.2, 0.2, sm(st, tg, tg + 0.18))); const g = sm(st, tg - 0.1, tg + 0.08);
      const o = k === 0 ? E.statue : E.float; o.scale.setScalar(1 - g * 0.97); o.position.y = g * (k === 0 ? 5 : 4.5); o.visible = g < 0.98; if (k === 1) { E.statue.visible = false; } W.bulge(k === 0 ? lerp(0, 5, sm(st, tg + 0.1, tg + 0.6)) : lerp(5, 10, lt), k === 1 || st > tg + 0.1 ? 1 : 0);
      if (k === 0) C(cam, lt, [5, 2.6, 15], [6, 3.0, 13.6], [10.6, 7.5, -2.4], [10.6, 7.5, -2.4], 24); else C(cam, lt, [24, 2.6, 18.5], [23, 3.0, 17], [15.4, 7.5, 5.4], [15.4, 7.5, 5.4], 24); shake(cam, st, tg, 0.8); }; },
  // 28 "Then it turned toward the hatchery, and next year's eggs."
  //   Blocking: (a) over the worm's "shoulder": the head swings round to the giant egg tower across the square. (b) low at the foot of the tower, next year's eggs in the straw ring — the head looms in over the roofs, mouth opening.
  //   Camera: (a) high behind the head, drift; (b) low angle up the tower.
  (S, cam) => { const E = sqr(S, { parade: true, sign: false, fountain: false, statue: false, eggs: true }); E.hole(1); const W = worm31(S); const c1 = upPath([[3, 13, 2], [4, 19.5, 2], [8, 21, -1], [12.5, 19.5, -6]]), c2 = upPath([[3, 14, 2], [7, 22, -3], [12, 25.5, -10], [16, 24, -15.5]]);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.5]); E.update(t); if (k === 0) { outF(W, c1, lerp(0.7, 1, sm(lt, 0, 0.8)), t); W.mouth(0.4); C(cam, lt, [-1, 20, 15], [0.5, 20.6, 13], [19, 17.5, -21], [21, 17, -23], 24); }
      else { outF(W, c2, lerp(0.8, 1, sm(lt, 0, 1)), t); W.mouth(0.5 + lt * 1.2); C(cam, lt, [24.5, 2.0, -5.5], [24.8, 2.3, -7], [23.5, 13, -24], [23, 14.5, -24], 22); } }; },
  // 29 "I grabbed a broom, and I charged."
  //   Blocking: Maggie vaults out from behind the fence with a broom levelled like a lance and sprints across the cobbles, yelling; Doris watches her go from the fence.
  //   Camera: tracking backwards ahead of her, low.
  (S, cam) => { const E = sqr(S, { parade: true, sign: false, fountain: false, statue: false }); E.hole(1); const M = maggie(S, 'determined', [-14, 0, 11], 100); const br = broom(S); br.rotation.order = 'YXZ'; const H = doris(S, [-15.3, 2.55, 9], 60, 1.1); const du = burst(S, 10, 0xd8ccb8, 0.18);
    return (t, dur) => { E.update(t); const x = lerp(-13, -2.5, sm(t, -0.3, dur + 0.3)), z = lerp(11.5, 8.5, t / dur); place(M, x, 0, z, 100); M.setFace(t > dur * 0.4 ? 'furious' : 'determined'); const w = walk(t, 1.9, 52); M.pose(ps(w, { rFwd: 62 - (w.rFwd || 0), lFwd: 48 - (w.lFwd || 0), rUp: -12, lUp: -26, lean: 16, bob: Math.abs(Math.sin(t * 11)) * 0.12 }));
      const p = pinky(M, 'R'); br.position.set(p.x - 1.3, p.y + 0.1, p.z + 0.2); br.rotation.set(-Math.PI / 2 + 0.08, 100 * D, 0); H.update(t, 'idle'); H.head.rotation.y = lerp(0, 0.9, t / dur); du(t % 0.4, 0, [x - 1.5, 0.3, z], { spread: 1.2, up: 0.8, life: 0.4, grav: 1 });
      C(cam, t / dur, [x + 7.5, 2.4, z + 6.5], [x + 7.5, 2.4, z + 6.5], [x + 0.6, 3.9, z], [x + 0.6, 3.9, z], 28); }; },
  // 30 "It sneezed. I landed in a pie cart."
  //   Blocking: (a) the worm's head, low, rears back and sneezes — a white blast; Maggie and her broom are blown clean out of frame. (b) Maggie sits in the wrecked pie cart, a pie on her head, filling everywhere, seeing stars.
  //   Camera: (a) wide side-on, (b) medium on the cart, small push.
  (S, cam) => { const E = sqr(S, { parade: true, sign: false, fountain: false, statue: false }); E.hole(1); const W = worm31(S); const c = upPath([[3, 10, 2], [2, 14.5, 5], [0, 12.5, 9], [-2.6, 6.6, 12]]); const M = maggie(S, 'furious', [-9, 0, 12.6], 100); const br = broom(S); br.rotation.order = 'YXZ'; const sn = burst(S, 26, 0xf4fff0, 0.3), pie = burst(S, 16, 0x8a2a8a, 0.16), pie2 = burst(S, 12, 0xd8a868, 0.2);
    const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.6, 0.34, 14), std({ color: 0xd8a868 })); S.add(hat);
    return (t, dur) => { const [k, lt, st] = seg3(t, dur, 0.5); E.update(t);
      if (k === 0) { const ts = 0.4; outF(W, c, st < ts ? lerp(1, 0.86, sm(st, 0, ts - 0.05)) : hn([[ts, 0.86], [ts + 0.15, 1]], st), t); W.mouth(st < ts ? 0.3 + sm(st, 0, ts) * 0.5 : lerp(1.8, 0.4, sm(st, ts + 0.2, ts + 0.5))); sn(st, ts, [-5, 5.4, 12.4], { spread: 6, up: 0.5, life: 0.6, grav: 0 });
        const u = clamp01((st - ts - 0.05) / 0.5); if (u <= 0) { M.root.rotation.set(0, 100 * D, 0); place(M, -9, 0, 12.6, 100); M.pose(ps({ rUp: 150, lUp: 20, lean: 8, bob: Math.abs(Math.sin(t * 12)) * 0.1 })); const p = pinky(M, 'R'); br.position.set(p.x, p.y + 0.4, p.z); br.rotation.set(0.5, 100 * D, 0); hat.visible = false; }
        else { lie(M, -9 - u * 22, 1.5 + Math.sin(u * 2.2) * 8, 12.6 - u * 10, -80, -70 - u * 200); M.pose(FLAIL(t)); M.setFace('yell'); br.position.set(-8 - u * 12, 3 + u * 10, 12.6); br.rotation.set(u * 9, 0, u * 5); }
        C(cam, lt, [-7.4, 2.4, 27.5], [-7.9, 2.6, 26.5], [-6.3, 5.0, 12.4], [-6.9, 5.0, 12.4], 22); shake(cam, st, ts, 1.2); }
      else { const [cx, cz] = EMBER31.cart; const dy = hn([[0, 5], [0.22, 0]], st); M.root.rotation.set(0, 20 * D, 0); place(M, cx + 0.1, 0, cz + 0.2, 20); sitOn(M, 2.55 + dy); M.setFace(st < 0.9 ? 'dizzy' : 'frazzled'); M.pose(ps(SIT, { rLeg: 78, lLeg: 100, rUp: 50, lUp: 60, tilt: Math.sin(t * 3) * 7, nod: Math.sin(t * 2.2) * 5, lean: -8 })); const h = hd(M); h[1] = 2.55 + dy - 1.5 + 4.64; hat.visible = st > 0.1; hat.position.set(h[0], h[1] + 0.86, h[2]); hat.rotation.z = 0.22;
        pie(st, 0.2, [cx, 2.8, cz], { spread: 3.5, up: 3, life: 0.8, grav: 8 }); pie2(st, 0.2, [cx, 2.8, cz], { spread: 2.6, up: 4, life: 0.9, grav: 8 }); br.position.set(cx + 3.4, Math.max(0.1, 9 - st * 14), cz + 2); br.rotation.set(0, 0, 1.5); C(cam, lt, [cx + 2.2, 3.9, cz + 11.5], [cx + 1.6, 3.9, cz + 10], [cx + 0.1, 3.9, cz], [cx + 0.1, 3.9, cz], 28); shake(cam, st, 0.2, 0.8); } }; },
  // 31 "We're doomed," said the mayor, from under his dragon.
  //   Blocking: the mayor flat on his front under Crusher, chin on the cobbles, one arm reaching toward us as he speaks; Crusher on his back hides his eyes behind his wings.
  //   Camera: ground-level close-up from the head end, slow push.
  (S, cam) => { const E = sqr(S, { parade: true, sign: false, fountain: false, statue: false }); E.hole(1); const Bk = brock(S, 'weepy', [0, 0, 9], 0); const Cr = crusher(S, [0, 0, 0], 0, 1.7);
    return (t, dur) => { E.update(t); under(Bk, Cr, t, 1, 6); Bk.setFace(t > dur * 0.7 ? 'tearful' : 'weepy'); C(cam, sm(t, 0, dur), [1.9, 1.9, 18], [1.5, 1.8, 16.8], [0.1, 1.7, 11], [0.1, 1.7, 11], 32); }; },
];

// [segment, local 0..1, seconds into the segment] for a single cut at fraction c
function seg3(t, dur, c) { const [k, lt] = seg(t, dur, [c]); return [k, lt, k === 0 ? t : t - dur * c]; }
// the mayor flat on his front (feet at z0, head toward the camera), Crusher sitting on his back; speak = talking
function under(Bk, Cr, t, speak = 0, z0 = 6) { lie(Bk, 0, 0.62, z0, 0, 90); Bk.pose(ps({ nod: -62 + (speak ? Math.sin(t * 9) * 3 : 0), rUp: 150, lUp: 120 + (speak ? Math.sin(t * 5) * 12 : 0), tilt: Math.sin(t * 2) * 3, rLeg: 0, lLeg: 0 }, speak ? { mouth: 1 } : {})); setp(Cr, 0.1, 1.15, z0 + 1.8, 8); Cr.root.rotation.z = 0; Cr.update(t, 'scared', 0.8); Cr.pupil(0.5); }
// Maggie's yard
import { coopYard31 } from '../../engine/kit.js';
export function yard(S, time = 'day') { return coopYard31(S, { time }); }
