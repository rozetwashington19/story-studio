// Episode 036 (I Delivered a Pizza to the Lava) — lines 2–27: the rule, the mailman, Kip + the forty-year order, the boss on the fridge, the parkour run, the parking meters, the Lava stands up.
import * as THREE from 'three';
import { POSES, SIT, idle, walk, run, D, camPath as C, seg, hit, track, talk, lookAt, anticipate, pinky, std, sitOn, lavatown36, pizzeria36, lavaGuy36, LAVA36, pizzaBox36, flame36, stilts36, crowd33 } from '../../engine/kit.js';
import { kip, sal, ito, walt, town, ps, ramp, sm, lerp, headOf, place, faceCam, hd, allow, hn, lin, sml, shake, arc, look, face, clamp01, V } from './common.js';

export const TW = (S, o) => lavatown36(S, o);
export const [GX, GZ] = LAVA36.guy, GRY = -48;
export const guy = (S, ry = GRY, pos = [GX, 0, GZ]) => { const G = lavaGuy36(S); G.root.position.set(...pos); G.root.rotation.y = ry * D; return G; };
// iterated: the analytic two-bone answer is corrected against where the fingertips really end up (hand tilt, sideways reach)
export const reach = (G, side, p, base, iter = 1) => { let adj = [p[0], p[1], p[2]], out = base; G.pose(base); for (let i = 0; i < iter; i++) { const r = G.reach(side, adj); out = side === 'R' ? { ...base, rFwd: r.fwd, rUp: r.up, rEl: r.el } : { ...base, lFwd: r.fwd, lUp: r.up, lEl: r.el }; G.pose(out); const h = G.hand(side); adj = [adj[0] + (p[0] - h.x) * 0.85, adj[1] + (p[1] - h.y) * 0.85, adj[2] + (p[2] - h.z) * 0.85]; } return out; };
// the pizza box flat on Kip's right palm (tray carry) / held overhead in both hands
export const TRAY = { rFwd: 80, rUp: 4 };
export const carry = (bx, K, dy = 0.24) => { const p = pinky(K, 'R'); bx.g.position.set(p.x, p.y + dy, p.z); bx.g.rotation.set(0, K.root.rotation.y, 0); };
export const overhead = (bx, K) => { const a = pinky(K, 'R'), b = pinky(K, 'L'); bx.g.position.set((a.x + b.x) / 2, Math.max(a.y, b.y) + 0.26, (a.z + b.z) / 2); bx.g.rotation.set(0, K.root.rotation.y, 0); };
// close-up of the Lava's face (the head is 10 studs wide: stay 20+ away), from the front of wherever its body faces (+ yaw)
export const gface = (cam, p, G, { dist = 22, lens = 24, up = -6, side = 0, push = 1.2, yaw = 0, look = 0 } = {}) => { const h = G.head(), ry = G.root.rotation.y + yaw * D, fx = Math.sin(ry), fz = Math.cos(ry); const at = d => [h.x + fx * d + fz * side, h.y + up, h.z + fz * d - fx * side]; C(cam, p, at(dist), at(dist - push), [h.x, h.y + look, h.z], [h.x, h.y + look, h.z], lens); };
export const hop = (x, a, b, h) => x > a && x < b ? Math.sin((x - a) / (b - a) * Math.PI) * h : 0;
export const jump = (A, from, to, h, u) => { const p = arc(from, to, h, clamp01(u)); A.root.position.set(p[0], p[1], p[2]); return p; };
export const MX = LAVA36.meters, MZ = LAVA36.meterZ, MY = 3.5;
export const KRY = 82;     // Kip on the last meter, facing the Lava
// rooftop crowd (instanced): everyone on the roofs with x in [x0, x1]
export const roofCrowd = (S, E, x0, x1, seed = 5) => { const pts = E.roofs.filter(r => r[0] >= x0 && r[0] <= x1); const Cw = crowd33(S, pts.length, { seed }); return { pts, update(t, fn) { Cw.update(t, (i, tt, inf) => { const [x, y, z] = pts[i]; return fn(i, tt, { x, y, z, ry: 0, ph: inf.ph }); }); } }; };
export const cower = (to) => (i, t, o) => ({ ...o, ry: Math.atan2(to[0] - o.x, to[1] - o.z), arms: 150 + Math.sin(t * 7 + o.ph) * 12, armL: 140 + Math.sin(t * 6 + o.ph * 2) * 14, bob: Math.abs(Math.sin(t * 6 + o.ph)) * 0.2, nod: -14, spread: 12 });
export const watch = (to) => (i, t, o) => ({ ...o, ry: Math.atan2(to[0] - o.x, to[1] - o.z), arms: i % 3 ? 0 : 120, bob: Math.sin(t * 2 + o.ph) * 0.04, nod: -8 });
// people stuck on the street furniture (idle, looking at the floor)
const sparks = (S, n = 26, col = 0xffc040) => { const ms = [...Array(n)].map((_, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.14), new THREE.MeshBasicMaterial({ color: col, toneMapped: false, fog: false })); m.visible = false; S.add(m); return { m, a: i * 2.4, s: 0.5 + (i * 37 % 10) / 10, e: 0.4 + (i * 53 % 10) / 14 }; });
  return (t, t0, o, k = 1) => ms.forEach(({ m, a, s, e }) => { const u = (t - t0) * 1.6; m.visible = u > 0 && u < 1; if (!m.visible) return; m.position.set(o[0] + Math.cos(a) * s * u * 2.2 * k, o[1] + (e * 5 * u - 5 * u * u) * k, o[2] + Math.sin(a) * s * u * 2.2 * k); m.scale.setScalar(1.5 - u); }); };
export { sparks };

export const SHOTS_A = [
  // 2 — "In this world, the floor is lava. Every Tuesday."
  //   Blocking: golden hour on Main Street. (a) A businessman is stranded on the roof of the red car; his briefcase slips (motion from frame 3), drops into the lava and goes up in flames — he grabs for it, then gapes.
  //   (b) wide down the glowing street: people marooned on the bus stop roof and the far car. Camera: (a) low from the lava looking up, lens 24, tilting down with the case; (b) high wide, lens 20, drifting.
  (S, cam) => { const E = TW(S, { at: [-18, -3] }); const M0 = town(S, 0, 'cheerful', [-22.6, 3.52, -5], 25), M1 = town(S, 1, 'worried', [-8.6, 5.7, -5], -20), M5 = town(S, 5, 'frown', [26.8, 3.52, -8.6], -30);
    const cs = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.05, 0.4), std({ color: 0x5a3a22, roughness: 0.6 })); cs.castShadow = true; S.add(cs); const fl = flame36(S, 5), sp = sparks(S); E.key(-20, 5, 4, 1.1);
    return (t, d) => { const [k, q] = seg(t, d, [0.56]); E.update(t); const t0 = 0.06, fall = clamp01((t - t0) / 0.5), hitT = t0 + 0.5; const hp = pinky(M0, 'L');
      const cy = lerp(3.3, 0.35, fall * fall); cs.position.set(lerp(-21.0, -19.6, sm(fall, 0, 1)), cy, lerp(-4.2, -2.6, fall)); cs.rotation.z = fall * 2.6; const burn = sm(t, hitT, hitT + 0.9); cs.scale.setScalar(Math.max(0.01, 1 - burn)); fl.set([-19.6, 0.2, -2.6], t > hitT ? 1.6 * Math.sin(Math.min(1, (t - hitT) / 1.3) * Math.PI) + 0.01 : 0.01, t); fl.g.visible = t > hitT; sp(t, hitT, [-19.6, 0.3, -2.6]);
      M0.pose(ps(idle(t), hit([[0, { lFwd: 30, lUp: 14 }], [t0 + 0.12, { lFwd: 96, lUp: 30, lean: 16, nod: 24 }], [hitT + 0.2, { lFwd: 60, rFwd: 60, lean: 10, nod: 30 }], [hitT + 0.7, { rFwd: 120, lFwd: 120, nod: 8, lean: -6 }]], t))); face(M0, t, [[0, 'cheerful'], [t0 + 0.1, 'gasp'], [hitT + 0.15, 'appalled']]);
      M1.pose(ps(idle(t, 1, 2), { nod: 22, rFwd: 20 })); M5.pose(ps(idle(t, 1, 4), { rUp: 150 + Math.sin(t * 8) * 14, nod: 6 }));
      if (k === 0) C(cam, q, [-13.6, 1.4, 6.4], [-14.2, 1.6, 5.8], [-21.6, 6.2 - 3.6 * sm(t, t0 + 0.1, hitT), -4.6], [-20.4, 2.2, -3.6], 24); else C(cam, q, [-34, 13, 17], [-30, 12, 16], [-6, 2, -5], [-4, 2, -5], 20); }; },
  // 3 — "Monday at midnight, everybody climbs the furniture."
  //   Blocking: night, the camera-side pavement. Three neighbours stand in the street facing us; the cobbles under them start to glow (heat 0 → 1); one by one (0.2 s apart) they yelp and hop backwards — two onto the
  //   plum couch, one onto a packing crate. Eyelines: down at the floor, then at each other. Camera: low on the street looking at them, lens 20, slow crane up as the glow floods in.
  (S, cam) => { const E = TW(S, { time: 'night', heat: 0, at: [3, 2] }); S.userData.creep = 0.5; const cr = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.2, 2.8), std({ color: 0xb08a5a, roughness: 0.9 })); cr.position.set(8.4, 1.1, 6.2); cr.castShadow = true; S.add(cr);
    const P = [[town(S, 2, 'sleepy', [-1.3, 0, 3.2], 180), -1.3, 1.72, 6.1, 0.95], [town(S, 3, 'flat', [3.3, 0, 3.4], 180), 3.3, 1.72, 6.1, 1.2], [town(S, 4, 'happy', [8.4, 0, 3.0], 180), 8.4, 2.2, 6.2, 1.45]]; E.key(4.5, 5, -3, 1.0);
    return (t, d) => { E.update(t); E.heat(sm(t, 0.3, 1.9)); P.forEach(([A, x, y, z, t0], i) => { const u = clamp01((t - t0) / 0.42); jump(A, [x, 0, i === 2 ? 3.0 : 3.3], [x, y, z], 1.6, sm(u, 0, 1));
        A.pose(ps(idle(t, 1, i), anticipate(t, t0), u <= 0 ? { nod: 26 * sm(t, 0.4, 0.8) } : hit([[t0, { rLeg: 40, lLeg: 30, rFwd: 70, lFwd: 70 }], [t0 + 0.45, { rFwd: 150, lFwd: 140, rUp: 8, lUp: 8, nod: 20 }], [t0 + 0.9, { rFwd: 40 + i * 20, lFwd: 60, rUp: 6, lUp: 6, nod: 26, rLeg: i === 1 ? 50 : 0 }]], t))); face(A, t, [[0, ['sleepy', 'flat', 'happy'][i]], [t0 - 0.25, 'gasp'], [t0 + 0.3, ['terror', 'yell', 'whoa'][i]], [t0 + 1.0, ['wince', 'frown', 'nervous'][i]]]); });
      C(cam, t / d, [9.6, 1.6, -8.6], [9.2, 3.5, -10.2], [3.6, 3.0, 5], [3.6, 3.5, 5], 18); }; },
  // 4 — "The mailman works on stilts. He's on his ninth pair."
  //   Blocking: golden. (a) Walt strides up the lava on tall stilts (flames licking the tips), letters in his satchel, tipping his cap to us. (b) the stilts burn down like candles: he sinks a third of his height
  //   mid-stride, looks down at them, deadpan. Camera: (a) low wide looking up at him against the sky, lens 22, tracking; (b) medium front, lens 28, tilting down as he sinks.
  (S, cam) => { const E = TW(S, { at: [-52, -4] }); const W = walt(S, 'cheerful', [-58, 7, -5], 90); const st = stilts36(W, 7); E.key(-52, 8, 6, 1.1);
    return (t, d) => { const [k, q] = seg(t, d, [0.55]); E.update(t); st.flick(t); const x = -58 + t * 2.3, burn = k ? sm(q, 0.05, 0.75) : 0, len = 1 - burn * 0.42; st.len(len); W.root.position.set(x, 7 * len, -5); W.root.rotation.y = (k ? 60 : 78) * D;
      W.pose(ps(walk(t, 0.42, 15), k ? { nod: 34 * sm(q, 0.25, 0.6), rFwd: 30 * sm(q, 0.3, 0.7), lUp: 20 } : hit([[0, {}], [d * 0.2, { rUp: 60, rFwd: 110, turn: -30 }], [d * 0.42, { rUp: 10, turn: -20 }]], t))); face(W, t, [[0, 'cheerful'], [d * 0.62, 'eyebrow'], [d * 0.78, 'flat']]);
      if (k === 0) C(cam, q, [-53, 1.6, 7.5], [-51.5, 1.8, 7], [x, 9.5, -5], [x, 9.5, -5], 22); else C(cam, q, [x + 4.5, 7.6, 7], [x + 4.2, 6.4, 6.4], [x, 7 * len + 4.2, -5], [x, 7 * len + 3.6, -5], 28); }; },
  // 5 — "I'm Kip. I deliver pizza. Never on Tuesdays."
  //   Blocking: HOT SLICE's kitchen, lava floor. Kip stands on the counter with a pizza box on his palm, greets us with a two-finger salute; (b) close: he shakes his head and jerks a thumb at CLOSED TUESDAYS behind him.
  //   Camera: (a) medium from the lava side, slow push, lens 26; (b) 3/4 close-up, lens 35.
  (S, cam) => { const E = pizzeria36(S); S.userData.creep = 0; const K = kip(S, 'happy', [-0.2, 3.21, -4.9], 8); const bx = pizzaBox36(S); E.key(0, 8, 4, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); K.pose(ps(idle(t), TRAY, k === 0 ? hit([[0, { lUp: 10 }], [0.35, { lUp: 40, lFwd: 130 }], [0.8, { lUp: 12, lFwd: 0 }]], t) : hit([[d * 0.5, {}], [d * 0.62, { lUp: 100, lFwd: -20, turn: 20 }], [d * 0.9, { lUp: 96, lFwd: -30 }]], t), k ? { turn: Math.sin((t - d * 0.5) * 9) * 16 * (1 - sm(q, 0.5, 0.9)) } : {}, { bob: hop(t, 0.3, 0.6, 0.12) })); carry(bx, K); face(K, t, [[0, 'happy'], [0.4, 'cheerful'], [d * 0.55, 'unimpressed'], [d * 0.85, 'smug']]);
      if (k === 0) C(cam, q, [1.8, 6.6, 7.2], [1.2, 6.8, 5.8], [-0.2, 6.6, -4.9], [-0.2, 6.9, -4.9], 26); else faceCam(cam, q, hd(K), 8, { dist: 7.0, lens: 34, side: 1.4, up: 0.3, push: 0.7 }); }; },
  // 6 — "But one customer orders every single Tuesday."
  //   Blocking: the ticket rail over the counter — forty years of yellowed TUESDAY tickets swinging; a fresh white one drops into the last clip (bounce). Kip leans in behind it and raises an eyebrow.
  //   Camera: close track along the rail from the oldest ticket to the new one, lens 35, ending on Kip's face behind the ticket.
  (S, cam) => { const E = pizzeria36(S); S.userData.creep = 0; const K = kip(S, 'flat', [0.6, 3.21, -5.3], -12); const bx = pizzaBox36(S); E.key(-2, 7.5, 2, 1.1); const nw = E.tickets[11].children[0]; nw.material = nw.material.clone(); nw.material.color.setHex(0xffffff); nw.material.emissive = new THREE.Color(0x554433);
    return (t, d) => { E.update(t); const dr = hn([[0, 2.6], [d * 0.4, 2.6], [d * 0.58, -0.06], [d * 0.68, 0]], t); nw.position.y = -0.5 + dr; E.tickets[11].rotation.x = Math.sin(t * 8) * 0.3 * sm(t, d * 0.55, d * 0.6) * (1 - sm(t, d * 0.6, d)); K.pose(ps(idle(t), TRAY, { lean: 10 * sm(t, d * 0.5, d * 0.8), nod: 8, turn: -14 })); carry(bx, K); face(K, t, [[0, 'flat'], [d * 0.66, 'eyebrow']]);
      C(cam, t / d, [-7.2, 6.3, 1.4], [-1.9, 6.7, 1.2], [-7.0, 6.2, -3.9], [-0.2, 6.9, -4.6], 32); }; },
  // 7 — "For forty years. And nobody's ever delivered it."
  //   Blocking: (a) the leaning tower of dusty, undelivered boxes on the end of the counter; Kip beside it follows it up with his head as the camera tilts up. (b) close on Kip: whoa → appalled, he looks from the tower to us.
  //   Camera: (a) low tilt up the tower, lens 24; (b) 3/4 close-up, small push, lens 35.
  (S, cam) => { const E = pizzeria36(S); S.userData.creep = 0; const K = kip(S, 'eyebrow', [-4.4, 3.21, -4.9], -62); const bx = pizzaBox36(S); E.key(-4, 7.5, 2, 1.1);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); E.tower.rotation.z = Math.sin(t * 1.4) * 0.012; const up = sm(t, 0, d * 0.4), back = sm(t, d * 0.62, d * 0.8); K.pose(ps(idle(t), TRAY, { nod: -6 - 22 * up + 24 * back, turn: -10 + 60 * back, lUp: 30 * back })); carry(bx, K); face(K, t, [[0, 'eyebrow'], [d * 0.3, 'whoa'], [d * 0.7, 'appalled']]);
      if (k === 0) C(cam, q, [-4.6, 3.9, 2.8], [-5.2, 4.3, 2.0], [-7.4, 4.4, -4.9], [-7.4, 7.6, -4.9], 24); else faceCam(cam, q, hd(K), -20, { dist: 6.8, lens: 35, side: 0.6, up: 0.2, push: 0.8 }); }; },
  // 8 — My boss said, "Kip. Deliver it, or you're fired."
  //   Blocking: (a) Kip hears a voice from above and looks up to his left. (b) a tight low angle on Sal — moustache, apron, ceiling lamp behind him — jabbing a finger down at Kip; we don't see yet what he's sitting on.
  //   Camera: (a) close on Kip from above-right (the boss's eyeline), lens 32; (b) low close-up on Sal, slow push, lens 36.
  (S, cam) => { const E = pizzeria36(S); S.userData.creep = 0; const K = kip(S, 'flat', [-0.2, 3.21, -4.9], 30), B = sal(S, 'stern', [8.5, 6.0, -8.3], -32); const bx = pizzaBox36(S); E.key(6, 10, -1, 1.2); E.key(1, 8, 1, 0.8, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.3]); E.update(t); const lk = lookAt(K, hd(B)); K.pose(ps(idle(t), TRAY, { turn: lk.turn * sm(t, 0.1, 0.5), nod: lk.nod * sm(t, 0.1, 0.5) })); carry(bx, K); face(K, t, [[0, 'flat'], [0.4, 'nervous']]);
      B.pose(ps(SIT, idle(t, 1, 3), talk(t), hit([[0, { rFwd: 30 }], [d * 0.36, { rFwd: 30 }], [d * 0.48, { rFwd: 62, rUp: -8, lean: 14 }], [d * 0.74, { rFwd: 40, lean: 8 }], [d * 0.84, { rFwd: 70, rUp: -8, lean: 18 }]], t), { nod: 16, turn: -8 })); face(B, t, [[0, 'stern'], [d * 0.7, 'scold']]);
      if (k === 0) C(cam, q, [3.6, 9.2, 0.6], [3.2, 9.0, 0.2], [-0.2, 7.7, -4.9], [-0.2, 7.7, -4.9], 32); else C(cam, q, [5.0, 8.4, -1.4], [5.4, 8.7, -2.2], [8.4, 10.7, -8.1], [8.4, 10.6, -8.1], 36); }; },
  // 9 — "He said it from the top of the fridge."
  //   Blocking: the reveal. Sal sits on top of the steel fridge, legs dangling, swinging his heels; Kip on the counter looks up at him, then at us, unimpressed; the lava floor rolls between them.
  //   Camera: wide pull-back from the lava side, lens 22 (creep −1).
  (S, cam) => { const E = pizzeria36(S); S.userData.creep = -1; const K = kip(S, 'unimpressed', [-0.2, 3.21, -4.9], 30), B = sal(S, 'stern', [8.5, 6.0, -8.3], -32); const bx = pizzaBox36(S); E.key(4, 8, 4, 1.0);
    return (t, d) => { E.update(t); const lk = lookAt(K, hd(B)), bk = sm(t, d * 0.5, d * 0.75); K.pose(ps(idle(t), TRAY, { turn: lk.turn * (1 - bk) - 30 * bk, nod: lk.nod * (1 - bk) })); carry(bx, K); face(K, t, [[0, 'unimpressed'], [d * 0.6, 'flat']]);
      B.pose(ps(idle(t, 1, 3), { rLeg: 90 + Math.sin(t * 5) * 22, lLeg: 90 - Math.sin(t * 5) * 22, rUp: 14, lUp: 14, nod: 14, turn: -6 }));
      C(cam, t / d, [4.0, 6.0, 9.5], [4.0, 6.8, 13.8], [4.0, 6.4, -6], [4.0, 6.2, -6], 18); }; },
  // 10 — "One extra large. And don't touch the floor."
  //   Blocking: Sal tosses a second, extra-large box down in a high arc; Kip swings round and catches it on top of the first (knees dip with the weight), then Sal points straight down at the lava.
  //   Camera: two-shot from the lava side, lens 24, small push; the box crosses the frame.
  (S, cam) => { const E = pizzeria36(S); S.userData.creep = 0; const K = kip(S, 'nervous', [-0.2, 3.21, -4.9], 42), B = sal(S, 'scold', [8.5, 6.0, -8.3], -32); const bx = pizzaBox36(S, 1.25); E.key(4, 8, 4, 1.0);
    return (t, d) => { E.update(t); const t0 = d * 0.12, t1 = d * 0.5, u = clamp01((t - t0) / (t1 - t0)); K.pose(ps(idle(t), hit([[0, { rFwd: 40, lFwd: 40 }], [t1 - 0.1, { rFwd: 96, lFwd: 96, nod: -14 }], [t1 + 0.12, { rFwd: 70, lFwd: 70, bob: -0.3, nod: 8, lean: 8 }], [t1 + 0.4, { rFwd: 78, lFwd: 78, bob: 0 }]], t))); face(K, t, [[0, 'nervous'], [t1 - 0.2, 'gasp'], [t1 + 0.25, 'wince'], [d * 0.8, 'worried']]);
      const a = pinky(K, 'R'), b = pinky(K, 'L'), ctc = [(a.x + b.x) / 2, Math.max(a.y, b.y) + 0.3, (a.z + b.z) / 2]; if (u < 1) { const p = arc([7.0, 9.6, -7.2], [1.6, 6.9, -4.2], 2.4, u); bx.g.position.set(...p); bx.g.rotation.set(u * 5, 0, u * 2); } else { bx.g.position.set(...ctc); bx.g.rotation.set(0, K.root.rotation.y, 0); }
      B.pose(ps(SIT, idle(t, 1, 3), talk(t), anticipate(t, t0), hit([[0, { rFwd: 100, lFwd: 100, lean: -6 }], [t0 + 0.14, { rFwd: 50, lFwd: 50, lean: 14 }], [d * 0.62, { rFwd: 20, lFwd: 10, lean: 6 }], [d * 0.74, { rFwd: 36, rUp: -4, lean: 20, nod: 20 }]], t))); face(B, t, [[0, 'scold'], [d * 0.6, 'stern']]);
      C(cam, t / d, [4.0, 6.4, 13.8], [4.0, 6.6, 12.6], [4.0, 6.6, -6], [4.0, 6.5, -6], 18); }; },
  // 11 — "So I went out the window, and onto a mailbox."
  //   Blocking: golden hour outside HOT SLICE. Kip crouches on the open window's sill, box on his palm, looks at the lava, then leaps (anticipation dip) in a high arc onto the blue mailbox and wobbles for balance.
  //   Camera: (a) tracking wide from the street, lens 24; (b) low angle from the lava up at him on the mailbox, lens 28, lava bubbling in the foreground.
  (S, cam) => { const E = TW(S, { at: [-35, -8] }); const [wx, wy, wz] = LAVA36.win, [mx, mz] = LAVA36.mailbox; const K = kip(S, 'worried', [wx, wy, wz + 0.3], 50); const bx = pizzaBox36(S); E.key(-35, 5, 2, 1.1);
    return (t, d) => { const [k, q] = seg(t, d, [0.6]); E.update(t); const t0 = d * 0.3, t1 = d * 0.56, u = clamp01((t - t0) / (t1 - t0)); jump(K, [wx, wy, wz + 0.3], [mx, 2.7, mz], 2.6, u); const land = t - t1;
      K.pose(ps(idle(t), TRAY, anticipate(t, t0, 1.6), u <= 0 ? { rLeg: 50, lLeg: 50, bob: -0.5, lean: 14, nod: 16 } : u < 1 ? { rLeg: 50, lLeg: -30, lUp: 110, lean: 16 } : { lUp: 80 + Math.sin(land * 9) * 34 * Math.exp(-land * 1.6), bodyTilt: Math.sin(land * 9) * 9 * Math.exp(-land * 1.6), rLeg: 12, lLeg: -6, bob: -0.25 * Math.exp(-land * 6) })); carry(bx, K); face(K, t, [[0, 'worried'], [t0 - 0.1, 'determined'], [t0 + 0.15, 'whoa'], [t1 + 0.5, 'smug']]);
      const kp = K.root.position; if (k === 0) C(cam, q, [-40, 3.6, 2.5], [-36.5, 3.9, 3.2], [kp.x, kp.y + 3.4, kp.z], [kp.x, kp.y + 3.4, kp.z], 24); else C(cam, q, [-27.6, 7.6, -2.8], [-28.0, 7.8, -2.4], [mx, 6.6, mz], [mx, 6.8, mz], 28); }; },
  // 12 — "Mailbox. Car roof. Bus stop. Easy."
  //   Blocking: one run in four cuts on the words. Kip leaps off the mailbox, lands on the red car's roof, runs it, leaps to the bus-stop roof, skids to a stop and dusts his shoulder at us.
  //   Camera: (a) behind the mailbox as he leaps away, lens 22; (b) side track of the car roof, lens 26; (c) low angle under the bus-stop roof as he lands, lens 22; (d) 3/4 close-up, smug, lens 35.
  (S, cam) => { const E = TW(S, { at: [-18, -5] }); const [mx, mz] = LAVA36.mailbox; const K = kip(S, 'determined', [mx, 2.7, mz], 80); const bx = pizzaBox36(S); E.key(-8, 9, 3, 1.1);
    return (t, d) => { const [k, q] = seg(t, d, [0.22, 0.46, 0.74]); E.update(t); const u = t / d, A = [mx, 2.7, mz], B = [-24.2, 3.52, -5], Cc = [-20.6, 3.52, -5], Dd = [-11.0, 5.7, -5], Ee = [-6.4, 5.7, -5]; let air = 0, runK = 0;
      if (u < 0.22) { jump(K, A, B, 3.0, sm(u, 0.03, 0.22)); air = 1; } else if (u < 0.32) { const v = (u - 0.22) / 0.1; place(K, lerp(B[0], Cc[0], v), 3.52, -5); runK = 1; } else if (u < 0.52) { jump(K, Cc, Dd, 3.4, sm(u, 0.32, 0.52)); air = 1; } else if (u < 0.66) { const v = sm(u, 0.52, 0.66); place(K, lerp(Dd[0], Ee[0], v), 5.7, -5); runK = 1 - v; } else place(K, Ee[0], 5.7, -5);
      const ry = u < 0.66 ? 86 : lerp(86, 24, sm(u, 0.66, 0.76)); K.root.rotation.y = ry * D; K.pose(ps(idle(t), TRAY, air ? { rLeg: 55, lLeg: -35, lUp: 120, lean: 14 } : runK > 0.05 ? ps(run(t, 1.5, 44), { rFwd: 0 }) : hit([[d * 0.74, { lUp: 20 }], [d * 0.82, { lUp: -20, lFwd: 110 }], [d * 0.9, { lUp: -10, lFwd: 96 }], [d * 0.96, { lUp: -22, lFwd: 112 }]], t), air || runK > 0.05 ? { rFwd: 80 } : {})); carry(bx, K); face(K, t, [[0, 'determined'], [d * 0.4, 'gleeful'], [d * 0.74, 'smug']]);
      const kp = K.root.position; if (k === 0) C(cam, q, [-37.5, 2.4, -3.0], [-37.0, 2.8, -2.6], [kp.x, kp.y + 2.6, kp.z], [kp.x, kp.y + 2.6, kp.z], 22); else if (k === 1) C(cam, q, [kp.x + 1.5, 4.6, 8.5], [kp.x + 1.5, 4.8, 8.0], [kp.x + 1.2, kp.y + 3.0, -5], [kp.x + 1.2, kp.y + 3.0, -5], 26);
      else if (k === 2) C(cam, q, [-14.5, 1.3, 3.2], [-14.0, 1.5, 2.8], [kp.x, kp.y + 3.4, -5], [kp.x, kp.y + 3.4, -5], 22); else faceCam(cam, q, hd(K), 24, { dist: 7.2, lens: 35, side: 0.7, up: 0.3, push: 0.8 }); }; },
  // 13 — "Then the bus stop started to sink."
  //   Blocking: the shelter's legs give way: it lurches (tilts toward us) and slides down into the lava, flames at the posts; Kip on the roof windmills, smug → gasp → terror, looking down at the rising glow.
  //   Camera: low 3/4 from the street, lens 24, tilting down with the roof; small shake on the lurch.
  (S, cam) => { const E = TW(S, { at: [-8, -5] }); const K = kip(S, 'smug', [-6.4, 5.7, -5], 24); const bx = pizzaBox36(S); const f1 = flame36(S, 5), f2 = flame36(S, 5); E.key(-6, 8, 4, 1.1);
    return (t, d) => { E.update(t); const sk = hn([[0, 0], [0.2, 0], [0.42, 0.16], [d, 1]], t, x => x * x * (3 - 2 * x)); E.bus.position.y = -sk * 2.5; E.bus.rotation.z = -sk * 0.17; E.bus.rotation.x = sk * 0.06; const p = E.bus.localToWorld(new THREE.Vector3(1.6, 5.7, 0)); K.root.position.copy(p); K.root.rotation.z = -sk * 0.1;
      const w = sm(t, 0.2, 0.4); K.pose(ps(idle(t), { rFwd: 80 }, { lUp: 20 + w * (70 + Math.sin(t * 13) * 40), rUp: w * Math.sin(t * 13 + 1) * 14, rLeg: w * Math.sin(t * 13) * 16, lLeg: -w * Math.sin(t * 13) * 16, nod: 22 * w, bodyTilt: w * Math.sin(t * 9) * 6 })); carry(bx, K); face(K, t, [[0, 'smug'], [0.24, 'gasp'], [0.75, 'terror']]);
      f1.set([-11.2, 0.2, -3.8], 1.4 * sk + 0.01, t); f2.set([-4.8, 0.2, -3.8], 1.7 * sk + 0.01, t + 1); C(cam, t / d, [-1.2, 3.2, 6.8], [-1.6, 2.6, 6.2], [-6.8, 7.4, -5], [-6.8, 5.2, -5], 24); shake(cam, t, 0.2, 0.9); }; },
  // 14 — "I grabbed a clothesline, and rode it across Main Street."
  //   Blocking: (a) Kip springs off the sinking roof, catches the clothesline one-handed by the lamp post (the box still level on his other palm). (b) the big one: a tiny figure zipping down the line over the glowing
  //   street, laundry snapping, the low sun behind the rooftops. Camera: (a) side-on, following the leap, lens 26; (b) low wide scale shot from the lava, lens 20, panning with him.
  (S, cam) => { const E = TW(S, { at: [14, -5] }); E.bus.position.y = -2.5; E.bus.rotation.z = -0.17; const K = kip(S, 'terror', [-6, 3.6, -5], 90); const bx = pizzaBox36(S); E.key(4, 9, 4, 1.0);
    const on = (u) => { const l = LAVA36.line(u); return [l[0], l[1] - 6.0, l[2] + 0.0]; };
    return (t, d) => { const [k, q] = seg(t, d, [0.36]); E.update(t); const t1 = d * 0.3, u = clamp01(t / t1); let p; if (u < 1) p = jump(K, [-6, 3.6, -5], on(0.06), 2.6, sm(u, 0, 1)); else { const v = lerp(0.06, 0.86, Math.pow((t - t1) / (d - t1), 1.25)); p = on(v); K.root.position.set(...p); }
      const sw = u < 1 ? 0 : Math.sin((t - t1) * 5) * 12 * Math.exp(-(t - t1) * 0.8); K.root.rotation.z = 0; K.pose(ps({ rFwd: 80 }, u < 1 ? { lUp: 60 + 110 * u, rLeg: 50, lLeg: -30, lean: 10 } : { lUp: 176, lFwd: 6, rLeg: -22 + sw, lLeg: 14 + sw * 0.6, lean: -8 + sw * 0.4, nod: -6 })); carry(bx, K); face(K, t, [[0, 'terror'], [t1, 'whoa'], [d * 0.6, 'gleeful']]);
      if (k === 0) C(cam, q, [-3, 6.4, 8.5], [0, 6.8, 9], [p[0], p[1] + 3.6, -5], [p[0], p[1] + 3.6, -5], 26); else C(cam, q, [18, 1.6, 15], [22, 1.8, 14.2], [p[0] + 1, 7.4, -5], [p[0] + 1, 7.2, -5], 20); }; },
  // 15 — A lady on a balcony yelled, "Is that pepperoni?"
  //   Blocking: Mrs. Ito on her balcony, elbows on the rail, watering can forgotten: Kip whizzes past at eye level (left → right in the first third); her head tracks him and she points after him, calling out, hopeful.
  //   Camera: medium on the balcony from the street side at her height, lens 30, Kip a fast shape through the foreground; small pan right after him.
  (S, cam) => { const E = TW(S, { at: [22, -8] }); const [bx0, by, bz] = LAVA36.balcony; const I = ito(S, 'happy', [bx0 - 0.4, by, bz + 0.5], 10), K = kip(S, 'gleeful', [0, 0, 0], 90); const bx = pizzaBox36(S); E.key(21, 9.5, -5, 1.2);
    return (t, d) => { E.update(t); const v = lerp(0.3, 0.74, sm(t, 0, d * 0.5)); const l = LAVA36.line(v); K.root.position.set(l[0], l[1] - 6.0, l[2]); K.pose({ rFwd: 80, lUp: 176, lFwd: 6, rLeg: -20, lLeg: 14, lean: -8 }); carry(bx, K);
      const lk = lookAt(I, [l[0], l[1] - 1.4, l[2]]); I.pose(ps(idle(t), talk(t, t > d * 0.35 ? 1 : 0), { lFwd: 50, lean: 12, turn: lk.turn * 0.9, nod: lk.nod * 0.6 }, hit([[0, { rFwd: 50 }], [d * 0.3, { rFwd: 50 }], [d * 0.45, { rFwd: 94, rUp: 30, lean: 8 }]], t), { bob: hop(t, d * 0.3, d * 0.45, 0.16) })); face(I, t, [[0, 'happy'], [d * 0.22, 'ooh'], [d * 0.5, 'eager']]);
      C(cam, t / d, [18.4, 9.4, 1.6], [19.6, 9.5, 0.6], [20.4, 9.2, -12.2], [21.6, 9.2, -12.2], 30); }; },
  // 16 — "It's not for you, ma'am!"
  //   Blocking: close on Kip hanging one-handed from the line, sliding on; he twists to yell back over his shoulder, hugging the box closer. Laundry flicks past.
  //   Camera: riding along in front of him, 3/4, lens 32.
  (S, cam) => { const E = TW(S, { at: [28, -5] }); const K = kip(S, 'yell', [0, 0, 0], 90); const bx = pizzaBox36(S); E.key(30, 8, 0, 1.1);
    return (t, d) => { E.update(t); const v = lerp(0.6, 0.72, t / d); const l = LAVA36.line(v); K.root.position.set(l[0], l[1] - 6.0, l[2]); K.pose(ps(talk(t), { rFwd: 86, rUp: -10, lUp: 176, lFwd: 6, rLeg: -18 + Math.sin(t * 5) * 8, lLeg: 12, lean: -6, turn: -58 * sm(t, 0, 0.3), bodyTurn: -16 })); carry(bx, K); face(K, t, [[0, 'yell'], [d * 0.7, 'scold']]);
      const h = [l[0], l[1] - 6.0 + 4.64, l[2]]; C(cam, t / d, [h[0] + 4.6, h[1] + 0.6, h[2] + 5.4], [h[0] + 4.2, h[1] + 0.5, h[2] + 5.0], [h[0], h[1] - 0.3, h[2]], [h[0], h[1] - 0.3, h[2]], 32); }; },
  // 17 — She threw a slipper at me. It landed in the lava.
  //   Blocking: (a) Mrs. Ito, furious, winds up (anticipation) and hurls a pink slipper off the balcony. (b) low on the lava: the slipper tumbles down past the camera and plops onto the crust; Kip, still on the line
  //   above, looks down after it. Camera: (a) medium front of the balcony, lens 30; (b) ground-level, looking up the street, lens 24.
  (S, cam) => { const E = TW(S, { at: [26, -6] }); const [bx0, by, bz] = LAVA36.balcony; const I = ito(S, 'furious', [bx0 - 0.4, by, bz + 0.5], 40), K = kip(S, 'whoa', [0, 0, 0], 90); const bx = pizzaBox36(S); const sl = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.35, 0.5), std({ color: 0xff8ab0, roughness: 1 })); S.add(sl); E.key(22, 9.5, -5, 1.2); E.key(30, 5, -1, 0.8, 1);
    const land = [31, 0.3, 2.0];
    return (t, d) => { const [k, q] = seg(t, d, [0.46]); E.update(t); const t0 = d * 0.26, u = clamp01((t - t0) / (d * 0.9 - t0)); I.pose(ps(idle(t), anticipate(t, t0, 1.5), hit([[0, { rUp: 60, rFwd: -30, lean: -8 }], [t0, { rUp: 120, rFwd: -40, lean: -12 }], [t0 + 0.14, { rUp: 20, rFwd: 110, lean: 20 }], [t0 + 0.6, { rFwd: 40, lean: 12, lFwd: 40 }]], t))); face(I, t, [[0, 'furious'], [t0 + 0.2, 'yell']]);
      const h = pinky(I, 'R'); if (u <= 0) sl.position.set(h.x, h.y, h.z); else { const p = arc([21.8, 10.2, -11], land, 3.2, u); sl.position.set(...p); } sl.rotation.set(t * 11, t * 3, 0);
      const l = LAVA36.line(0.74); K.root.position.set(l[0], l[1] - 6.0, l[2]); K.pose(ps({ rFwd: 80, lUp: 176, lFwd: 6, rLeg: -14 + Math.sin(t * 3) * 6, lLeg: 10, nod: 26 * sm(u, 0.5, 0.9), turn: 30 })); carry(bx, K);
      if (k === 0) C(cam, q, [24.6, 8.8, -1.6], [24.0, 8.9, -2.4], [20.8, 9.1, -12.2], [20.8, 9.1, -12.2], 30); else C(cam, q, [34.2, 0.9, 6.4], [33.8, 1.0, 6.0], [30.6, 3.4, 1.2], [30.8, 1.4, 1.8], 24); }; },
  // 18 — "Gone. In one second."
  //   Blocking: macro on the pink slipper on the crust: it blackens, whooshes into flame and is ash before the line ends; sparks drift up past the lens.
  //   Camera: ground-level macro, lens 38, a small push; the glow flickers on the crust.
  (S, cam) => { const E = TW(S, { at: [30, -5] }); const sl = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.35, 0.5), std({ color: 0xff8ab0, roughness: 1 })); sl.position.set(31, 0.3, 2.0); sl.rotation.y = 0.5; S.add(sl); const fl = flame36(S, 6), sp = sparks(S, 30); const K = kip(S, 'whoa', [0, 0, 0], 90); const bx = pizzaBox36(S);
    return (t, d) => { E.update(t); const b = sm(t, 0.05, d * 0.7); sl.material.color.setRGB(1 - b * 0.9, 0.54 * (1 - b), 0.69 * (1 - b)); sl.scale.setScalar(Math.max(0.01, 1 - sm(t, d * 0.3, d * 0.8))); fl.set([31, 0.3, 2.0], 0.01 + 0.95 * Math.sin(clamp01(t / (d * 0.92)) * Math.PI), t); sp(t, d * 0.25, [31, 0.5, 2.0], 0.8);
      const l = LAVA36.line(0.74); K.root.position.set(l[0], l[1] - 6.0, l[2]); K.pose({ rFwd: 80, lUp: 176, lFwd: 6, rLeg: -14 + Math.sin(t * 3) * 6, lLeg: 10, nod: 26, turn: 30 }); carry(bx, K);
      C(cam, t / d, [33.6, 1.2, 5.6], [33.2, 1.1, 5.2], [31, 0.8, 2.0], [31, 0.7, 2.0], 38); }; },
  // 19 — "Downtown, there was nothing left to climb."
  //   Blocking: dusk. Kip drops off the line onto the fish truck's roof and walks to its edge: ahead, a lake of lava — the plaza, the bank, a few rooftops crowded with people — and no stepping stones.
  //   (b) front on his face: he gulps. Camera: (a) scale shot from behind and above, lens 20, craning up to open the lake; (b) 3/4 close-up, lens 35.
  (S, cam) => { const E = TW(S, { time: 'dusk', at: [62, -6] }); const K = kip(S, 'frown', [41, 5.6, -5], 90); const bx = pizzaBox36(S); const Rc = roofCrowd(S, E, 60, 140); E.key(47, 9, 0, 1.0);
    return (t, d) => { const [k, q] = seg(t, d, [0.62]); E.update(t); Rc.update(t, watch([44, -5])); const x = lerp(41, 44.2, sm(t, 0, d * 0.4)); place(K, x, 5.6, -5); const stp = t < d * 0.4;
      K.pose(ps(idle(t), TRAY, stp ? ps(walk(t, 0.75, 26), { rFwd: 0 }) : hit([[d * 0.4, {}], [d * 0.52, { lUp: 40, lFwd: 118, nod: -4 }]], t), stp ? { rFwd: 80 } : {})); carry(bx, K); face(K, t, [[0, 'frown'], [d * 0.66, 'worried'], [d * 0.84, 'nervous']]);
      if (k === 0) C(cam, q, [30, 9.5, 5], [28.5, 13.5, 8], [72, 4, -9], [76, 4, -10], 20); else faceCam(cam, q, hd(K), 90, { dist: 7.2, lens: 35, side: -1.2, up: 0.2, push: 0.8 }); }; },
  // 20 — "Just a row of parking meters, sticking out of the lava."
  //   Blocking: the row of seven tall meters marching off toward the bank; Kip takes a run-up along the truck roof and lands on the first one, one-footed, arms out, the box level.
  //   Camera: low on the lava at the head of the row, lens 24, pushing along it; Kip drops into the near foreground.
  (S, cam) => { const E = TW(S, { time: 'dusk', at: [66, -3] }); const K = kip(S, 'determined', [50, 5.6, -5], 90); const bx = pizzaBox36(S); E.key(58, 6, 4, 1.0);
    return (t, d) => { E.update(t); const t0 = d * 0.38, t1 = d * 0.62, u = clamp01((t - t0) / (t1 - t0)); if (u <= 0) place(K, lerp(47.5, 51.5, t / t0), 3.6, -4.2); else jump(K, [51.5, 3.6, -4.2], [MX[0], MY, MZ], 3.4, sm(u, 0, 1)); const ld = t - t1;
      K.pose(ps({ rFwd: 80 }, u <= 0 ? ps(run(t, 1.5, 44), { rFwd: 0 }) : u < 1 ? { rLeg: 55, lLeg: -35, lUp: 120, lean: 14 } : { lLeg: 55, lUp: 84 + Math.sin(ld * 8) * 22 * Math.exp(-ld * 2), bodyTilt: Math.sin(ld * 8) * 7 * Math.exp(-ld * 2), bob: -0.2 * Math.exp(-ld * 6) }, u <= 0 ? { rFwd: 80 } : {})); carry(bx, K); face(K, t, [[0, 'determined'], [t1, 'whoa'], [t1 + 0.5, 'nervous']]);
      C(cam, t / d, [54.6, 1.3, 2.4], [56.0, 1.7, 1.6], [70, 3.2, -2.4], [66, 3.9, -2.2], 24); }; },
  // 21 — "I hopped them, one foot at a time."
  //   Blocking: side-on. Kip hops meter to meter on his right foot — three hops, each with a dip, an arc and a wobble — left leg tucked, left arm out, box dead level; lava rolling underneath.
  //   Camera: tracking with him from the plaza side, lens 24, low enough to see the gap under each hop.
  (S, cam) => { const E = TW(S, { time: 'dusk', at: [72, -3] }); const K = kip(S, 'determined', [MX[1], MY, MZ], 90); const bx = pizzaBox36(S); E.key(72, 7, 6, 1.0);
    return (t, d) => { E.update(t); const n = 3, st = d / n, i = Math.min(n - 1, Math.floor(t / st)), lt = t - i * st, u = clamp01((lt - 0.12) / (st - 0.24)); jump(K, [MX[1 + i], MY, MZ], [MX[2 + i], MY, MZ], 2.2, sm(u, 0, 1));
      K.pose(ps({ rFwd: 80, lLeg: 55 }, anticipate(lt, 0.12, 1.4), { lUp: 70 + Math.sin(u * Math.PI) * 50, rLeg: Math.sin(u * Math.PI) * 30, lean: 8 * Math.sin(u * Math.PI), bodyTilt: (u >= 1 ? Math.sin((lt - st + 0.12) * 30) * 5 : 0) })); carry(bx, K); face(K, t, [[0, 'determined'], [d * 0.7, 'smug']]);
      const kx = K.root.position.x; C(cam, t / d, [kx + 6, 3.4, 10.5], [kx + 6, 3.4, 10.5], [kx + 1.6, 5.6, MZ], [kx + 1.6, 5.6, MZ], 24); }; },
  // 22 — "Then the last one wobbled."
  //   Blocking: Kip lands on the seventh meter; it creaks over to one side, then the other, wider each time; he rides it with his arms windmilling, smug → terror, staring at the lava bulging in front of him.
  //   Camera: low 3/4 close, lens 28, a slight roll with the meter.
  (S, cam) => { const E = TW(S, { time: 'dusk', at: [84, -3] }); const K = kip(S, 'smug', [MX[5], MY, MZ], 90); const bx = pizzaBox36(S); const m = E.meters[6]; E.key(82, 7, 5, 1.1);
    return (t, d) => { E.update(t); const t1 = d * 0.24, u = clamp01(t / t1), w = u < 1 ? 0 : Math.sin((t - t1) * 8) * 0.2 * sm(t, t1, d); m.rotation.z = w; if (u < 1) jump(K, [MX[5], MY, MZ], [MX[6], MY, MZ], 2.2, sm(u, 0, 1)); else { const p = m.localToWorld(new THREE.Vector3(0, MY, 0)); K.root.position.copy(p); } K.root.rotation.z = w * 0.6;
      const f = sm(t, t1, t1 + 0.3); K.pose(ps({ rFwd: 80, lLeg: 55 * (1 - f) }, { lUp: 70 + f * Math.sin(t * 12) * 50, rUp: f * Math.sin(t * 12 + 2) * 16, rLeg: f * Math.sin(t * 12) * 14, nod: 16 * f })); carry(bx, K); face(K, t, [[0, 'smug'], [t1 + 0.12, 'gasp'], [d * 0.7, 'terror']]);
      C(cam, t / d, [89.4, 8.0, 5.0], [89.0, 8.2, 4.4], [84, 7.2, MZ], [84, 7.4, MZ], 28); cam.rotation.z += w * 0.25; }; },
  // 23 — "And the lava under me... stood up."   (also the hook, line 1)
  //   Blocking: Kip (small, lower left, back 3/4 to us) on the last meter; the lake in front of him domes up and a basalt giant — horned shoulders, a slab of a head, cracks pouring light — rises to its full height,
  //   lava sheeting off it; its shadow slides over Kip; he leans back, back, back. Camera: low behind Kip looking up, lens 20, sinking and tilting up as it rises; rumble shake.
  (S, cam) => { const E = TW(S, { time: 'dusk', at: [88, -4] }); const K = kip(S, 'terror', [MX[6], MY, MZ], KRY); const bx = pizzaBox36(S); const G = guy(S); E.key(84, 5, 5, 0.9); S.userData.creep = 0.5;
    return (t, d) => { E.update(t); G.update(t); const r = hn([[0, 0.03], [d * 0.08, 0.05], [d * 0.8, 1.03], [d, 1]], t, x => x * x * (3 - 2 * x)); G.pose({ rise: r, rUp: 14 + 10 * r, lUp: 14 + 10 * r, rFwd: 10, lFwd: 10, rEl: 14, lEl: 14, nod: 26 - 8 * r, lean: 6, mood: 0, mouth: 0.15, blink: 1 - sm(t, d * 0.55, d * 0.7) });
      const lk = lookAt(K, G.head()); K.pose(ps(idle(t), { rFwd: 80 }, { nod: lk.nod, turn: lk.turn * 0.6, lean: -14 * r, lUp: 60 + 40 * r + Math.sin(t * 11) * 8, lLeg: 20 * r })); carry(bx, K); K.root.rotation.z = Math.sin(t * 20) * 0.02;
      C(cam, t / d, [66.5, 2.4, 14], [65.6, 1.6, 15.4], [89.5, 5 + 4 * r, -3], [89.8, 12.5, -3], 18); shake(cam, t, 0.1, 1.2, d); }; },
  // 24 — "It had shoulders. It had a face. It was taller than the bank."
  //   Blocking: three cuts on the three facts. (a) a pan across the horned shoulders, lava running off them. (b) the face: two eyes ignite, brows like cliffs. (c) wide: the Lava towering over the bank's pediment,
  //   rooftop crowds cowering, Kip a speck on his meter. Camera: (a) lens 32 lateral pan; (b) low front close-up, push, lens 34; (c) low wide scale shot, lens 20.
  (S, cam) => { const E = TW(S, { time: 'dusk', at: [90, -6] }); const K = kip(S, 'terror', [MX[6], MY, MZ], KRY); const bx = pizzaBox36(S); const G = guy(S); const Rc = roofCrowd(S, E, 30, 140); E.key(84, 5, 5, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.3, 0.6]); E.update(t); G.update(t); Rc.update(t, cower([GX, GZ])); G.pose({ rise: 1, rUp: 24 + Math.sin(t * 1.3) * 3, lUp: 24 - Math.sin(t * 1.3) * 3, rFwd: 10, lFwd: 10, rEl: 14, lEl: 14, nod: 16, turn: -18, lean: 5 + Math.sin(t * 1.1) * 1.5, mood: 0, mouth: 0.15 + (k === 1 ? sm(q, 0.4, 0.8) * 0.3 : 0), blink: k === 0 ? 1 : k === 1 ? 1 - sm(q, 0.15, 0.3) : 0, bodyTurn: Math.sin(t * 0.8) * 3 });
      const lk = lookAt(K, G.head()); K.pose(ps(idle(t), { rFwd: 80 }, { nod: lk.nod, turn: lk.turn * 0.6, lean: -14, lUp: 100 + Math.sin(t * 11) * 8, lLeg: 20 })); carry(bx, K); const h = G.head();
      if (k === 0) C(cam, q, [78, 11.5, 15], [83, 12.5, 17], [93, 15.2, -8], [101, 15.4, -2], 26); else if (k === 1) gface(cam, q, G, { dist: 23, lens: 24, up: -8, push: 2, yaw: -10 }); else C(cam, q, [64.5, 2.2, 17], [66, 2.6, 16], [90.5, 11, -10], [90.5, 11.5, -10], 18); }; },
  // 25 — "It reached for me, with a hand the size of a truck."
  //   Blocking: (a) from under Kip: the Lava bends at the waist and its right hand comes down over him, fingers spreading, blotting out the sky; Kip shrinks back, arm up. (b) on Kip's face as the hand's shadow covers it.
  //   Camera: (a) low wide up past Kip at the descending hand, lens 20; (b) 3/4 close-up, the fingers closing in behind his head, lens 32.
  (S, cam) => { const E = TW(S, { time: 'dusk', at: [88, -4] }); const K = kip(S, 'terror', [MX[6], MY, MZ], KRY); const bx = pizzaBox36(S); const G = guy(S); const key = E.key(85.5, 6, 4.5, 1.0); const base = key.intensity;
    return (t, d) => { const [k, q] = seg(t, d, [0.56]); E.update(t); G.update(t); const r = sm(t, 0, d * 0.9), tg = [lerp(90, 85.4, r), lerp(22, 12.4, r), lerp(-6, -2.2, r)]; G.pose(reach(G, 'R', tg, { rise: 1, lean: 6 + 16 * r, nod: 20, turn: -24 * r, lUp: 20, lFwd: 6, lEl: 12, mood: 0, mouth: 0.2, rHand: 30 * r }));
      const lk = lookAt(K, G.palm('R')); K.pose(ps(idle(t), { rFwd: 80 }, { nod: lk.nod, turn: lk.turn * 0.5 - 30, lean: -16 - 6 * r, lUp: 120 + Math.sin(t * 13) * 8, lFwd: 40, bob: -0.3 * r, rLeg: 16 * r, lLeg: 16 * r })); carry(bx, K); face(K, t, [[0, 'terror'], [d * 0.7, 'bigmouth']]); key.intensity = base * (1 - 0.6 * r);
      if (k === 0) C(cam, q, [84.6, 1.9, 10.5], [84.2, 1.6, 11.2], [87, 9.4, -3], [86.6, 9.8, -2.6], 20); else faceCam(cam, q, hd(K), KRY - 46, { dist: 7.4, lens: 32, side: 0.4, up: -0.8, push: 0.6, look: 0.5 }); }; },
  // 26 — "I shut my eyes, and held up the pizza."
  //   Blocking: Kip squeezes his eyes shut, turns his head away and thrusts the box straight up in both hands like a shield; the enormous fingers stop a hand's width above it — and hover. The giant's head tilts.
  //   Camera: (a) medium low on Kip with the fingers hanging over the box, lens 28, push; (b) side wide: the hand frozen over the tiny figure, lens 22.
  (S, cam) => { const E = TW(S, { time: 'dusk', at: [88, -4] }); const K = kip(S, 'terror', [MX[6], MY, MZ], KRY); const bx = pizzaBox36(S); const G = guy(S); E.key(86.5, 6, 4.5, 0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.58]); E.update(t); G.update(t); const up = hn([[0, 0], [0.15, 0], [0.5, 1.08], [0.7, 1]], t), rec = sm(t, 0.5, 1.0); const tg = [85.4 + rec * 0.5, 12.4 + rec * 1.6, -2.2];
      G.pose(reach(G, 'R', tg, { rise: 1, lean: 22 - rec * 3, nod: 20, turn: -24, tilt: 12 * sm(t, d * 0.5, d * 0.8), lUp: 20, lFwd: 6, lEl: 12, mood: 0.15 * rec, mouth: 0.2, rHand: 30 }));
      K.pose(ps(idle(t, 0.5), anticipate(t, 0.15), { rFwd: 80 + 88 * up, lFwd: 168 * up, rUp: -6 * up, lUp: -6 * up, nod: 26 * up, turn: -40 * up, bob: -0.25, rLeg: 16, lLeg: 16, lean: -6 }, { rFwd: Math.sin(t * 30) * 1.5 * up, lFwd: Math.sin(t * 30 + 1) * 1.5 * up })); if (up < 0.5) carry(bx, K); else overhead(bx, K); face(K, t, [[0, 'terror'], [0.3, 'wince']]);
      if (k === 0) C(cam, q, [87.4, 5.2, 6.4], [86.9, 5.6, 5.6], [84.3, 8.6, -2.2], [84.4, 9.2, -2.2], 28); else C(cam, q, [79, 5, 19], [80, 5.5, 17.6], [90, 10.5, -3], [90, 10.5, -3], 20); }; },
  // 27 — And it said... "Finally."
  //   Blocking: the face, from Kip's side. The burning blank eyes blink — and come back with pupils; the cliff brows lift and soften; the great jaw opens: "Finally." A happy sigh shakes the shoulders.
  //   Camera: low front close-up from just over the meter, lens 35, slow push.
  (S, cam) => { const E = TW(S, { time: 'dusk', at: [90, -6] }); const G = guy(S); const K = kip(S, 'wince', [MX[6], MY, MZ], KRY); const bx = pizzaBox36(S); S.userData.creep = 0.6;
    return (t, d) => { E.update(t); G.update(t); const m = sm(t, d * 0.28, d * 0.4), sp = t > d * 0.52 && t < d * 0.86 ? 0.35 + Math.abs(Math.sin((t - d * 0.52) * 9)) * 0.5 : 0.12; G.pose(reach(G, 'R', [85.9, 14.0, -2.2], { rise: 1, lean: 19, turn: -24, nod: 22 - 6 * m, tilt: 12 - 8 * m, lUp: 20, lFwd: 6, lEl: 12, mood: m, mouth: sp, blink: hop(t, d * 0.24, d * 0.36, 1), browUp: 0.3 * m, eyeY: -0.6, bodyTilt: hop(t, d * 0.86, d, 2) }));
      K.pose(ps(idle(t, 0.5), { rFwd: 168, lFwd: 168, rUp: -6, lUp: -6, nod: 26, turn: -40, bob: -0.25, rLeg: 16, lLeg: 16 })); overhead(bx, K); const h = G.head();
      gface(cam, t / d, G, { dist: 23, lens: 26, up: -8, push: 2.4, yaw: -22 }); }; },
];
