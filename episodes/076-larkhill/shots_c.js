// Episode 076 — Who Keeps Stopping My Train? — lines 31–44: slippers on the platform, Dad, the second cup, Larkhill, two cups.
import * as THREE from 'three';
import { idle, walk, run, D, talk, lookAt, anticipate, HUG, car76, flask76, cup76, POSES } from '../../engine/kit.js';
import { W, C, CT, mk, faye, dad, train, ps, ramp, sm, lerp, lerp3, clamp01, place, faceCam, hd, hn, sml, shake, look, face, hand, hold, hold2, allow, scene, DAD_DAY, COLIN, MARGE, M76, C76, W76 } from './common.js';
import { LARK } from './shots_a.js';
import { lamp, room } from './shots_b.js';

const GY = M76.gy;
const DARK = { name: 'LARKHILL', trim: 0x2f5a44, lit: 0, lamps: 0.6 };
const HOME = { name: 'LARKHILL', trim: 0x2f5a44, lit: 1, sil: false };
const FP = [1.2, 0, -4.4], DP = [5.8, 0, -3.5];   // Faye / Dad in the waiting room
// the lantern standing on the floor by the wall
const floorLamp = (S, k = 1.6) => { const L = lamp(S, k, 34); L.position.set(2.0, 0, -7.5); return L; };

export const SHOTS_C = [
  // 31 — Then I heard slippers, running up the platform.
  //   Blocking: (a) Faye's head snaps round toward the door. (b) the platform at night, from the paving: two plaid slippers and striped pajama legs coming at a flat-out run under the lamps.
  //   Camera: (a) from the door side, medium close (lens 34); (b) on the ground, the slippers running straight at us (lens 32).
  (S, cam) => { const In = scene(S, () => room(S, cam, {})); const A = faye(S, 'weepy', [0.6, 0, -6.4], 150); const L = floorLamp(S); const o1 = [A.root, L];
    const Out = scene(S, () => W(S, cam, { time: 'night', station: DARK }, [14, -3])); const Dd = dad(S, 'terror', [34, 0, -3.6], -90); Out.E.key(6, 3.4, -1.6, 1.6, 0, 0xffe2c0, 30);
    return (t, d) => { const cut = d * 0.4; const a = t < cut; In.on(a); Out.on(!a); o1.forEach(o => { o.visible = a; }); Dd.root.visible = !a; S.userData.look = 'night';
      if (a) { In.E.update(t); const tn = sm(t, cut * 0.3, cut * 0.55); place(A, 0.6, 0, -6.4, lerp(150, 96, tn)); A.pose(ps(idle(t, 1, 1), { lFwd: 124 * (1 - tn), turn: -40 * tn, bob: 0.06 * Math.sin(tn * Math.PI) })); face(A, t, [[0, 'weepy'], [cut * 0.35, 'gasp']]); C(cam, t / cut, [5.4, 4.4, -5.0], [5.0, 4.4, -5.1], [0.6, 4.6, -6.4], [0.6, 4.6, -6.4], 34); }
      else { const u = t - cut, Ln = d - cut; Out.E.update(t); const x = lerp(31, 7, u / Ln); place(Dd, x, 0, -3.6, -90); Dd.pose(ps(run(t, 2.0, 46), { lean: 16, rUp: 10, lUp: 10 })); C(cam, u / Ln, [1.2, 0.5, -5.2], [1.8, 0.55, -5.0], [x - 2, 1.0, -3.6], [x - 2, 1.2, -3.6], 32); } }; },
  // 32 — My dad. Out of breath, in his pajamas.
  //   Blocking: (a) Dad in the doorway, moonlight behind him: bent double with his hands on his knees, striped pajamas, his old stationmaster's cap on crooked. He lifts his head and sees her. (b) Faye, not moving.
  //   Camera: (a) from inside, medium, slow push (lens 32); (b) close on her (lens 36).
  (S, cam) => { const E = room(S, cam, {}); const A = faye(S, 'stunned', FP, 90); const Dd = dad(S, 'exhausted', [6.4, 0, -3.5], -90); const L = floorLamp(S);
    return (t, d) => { E.update(t); const cut = d * 0.6; const up = sm(t, cut * 0.55, cut * 0.9); const hv = Math.sin(t * 8) * (1 - up * 0.6); Dd.pose(ps(idle(t, 0.5, 2), { lean: 22 * (1 - up) + 5, rFwd: 34 * (1 - up), lFwd: 34 * (1 - up), bob: -0.25 * (1 - up) + hv * 0.07, nod: 8 * (1 - up) - 4 * up })); face(Dd, t, [[0, 'exhausted'], [cut * 0.8, 'stunned']]);
      A.pose(ps(idle(t, 0.6, 1), { rUp: 8, lUp: 8 })); face(A, t, [[0, 'stunned'], [cut + (d - cut) * 0.5, 'tearful']]);
      if (t < cut) C(cam, t / cut, [0.4, 2.6, -1.0], [1.1, 2.8, -1.4], [6.2, 3.3, -3.5], [6.2, 3.9, -3.5], 30); else C(cam, (t - cut) / (d - cut), [4.6, 4.4, -1.6], [4.3, 4.4, -1.8], [1.2, 4.6, -4.4], [1.2, 4.62, -4.4], 36); }; },
  // 33 — "I fell asleep," he said. "First time, in nineteen years."
  //   Blocking: (a) Dad straightens, rubs the back of his neck, can't quite look at her. (b) the two of them, four steps apart in the lantern light, the wall of marks behind them, neither one crossing the floor.
  //   Camera: (a) close on him, 3/4 (lens 36); (b) wide two-shot from the front of the room (lens 22).
  (S, cam) => { const E = room(S, cam, {}); const A = faye(S, 'tearful', FP, 90); const Dd = dad(S, 'wince', DP, -90); const L = floorLamp(S);
    return (t, d) => { E.update(t); const cut = d * 0.5; const rb = sm(t, 0.1, 0.5); Dd.pose(ps(idle(t, 1, 2), talk(t), { lFwd: 60 * rb, lUp: 120 * rb, nod: 10, turn: 18 * Math.sin(t * 1.4) })); face(Dd, t, [[0, 'wince'], [cut * 0.7, 'frazzled'], [cut + 0.4, 'frown']]); A.pose(ps(idle(t, 0.6, 1), { rUp: 8, lUp: 8 })); face(A, t, [[0, 'tearful']]);
      if (t < cut) { A.root.visible = false; C(cam, t / cut, [1.0, 4.4, -2.2], [1.5, 4.4, -2.4], [5.8, 4.45, -3.5], [5.8, 4.45, -3.5], 34); } else { A.root.visible = true; C(cam, (t - cut) / (d - cut), [3.4, 3.9, 3.7], [3.5, 4.0, 3.2], [3.5, 3.7, -4], [3.5, 3.7, -4], 17); } }; },
  // 34 — "Dad. Why did you never come outside?"
  //   Blocking: Faye, one arm out toward the door and the platform beyond it; her voice cracks on "Dad".
  //   Camera: close-up, 3/4, slow push (lens 36).
  (S, cam) => { const E = room(S, cam, {}); const A = faye(S, 'tearful', FP, 90); const Dd = dad(S, 'frown', DP, -90); const L = floorLamp(S);
    return (t, d) => { E.update(t); const g = hn([[d * 0.3, 0], [d * 0.55, 1]], t); A.pose(ps(idle(t, 1, 1), talk(t), { rUp: 46 * g, rFwd: 34 * g, lean: 5 })); face(A, t, [[0, 'tearful'], [d * 0.7, 'puppyeyes']]); Dd.pose(ps(idle(t, 1, 2), { nod: 12 }));
      Dd.root.visible = false; C(cam, t / d, [6.4, 4.5, -3.0], [5.9, 4.5, -3.2], [1.2, 4.6, -4.4], [1.2, 4.62, -4.4], 36); }; },
  // 35 — "I told you to go. I couldn't ask you back."
  //   Blocking: Dad looks at the floor, turning his hands over each other; on "ask you back" he makes himself look up.
  //   Camera: close-up from her side, slow push (lens 36).
  (S, cam) => { const E = room(S, cam, {}); const A = faye(S, 'puppyeyes', FP, 90); const Dd = dad(S, 'frown', DP, -90); const L = floorLamp(S);
    return (t, d) => { E.update(t); const up = sm(t, d * 0.55, d * 0.8); Dd.pose(ps(idle(t, 1, 2), talk(t), { rFwd: 44 + Math.sin(t * 5) * 6, lFwd: 44 - Math.sin(t * 5) * 6, rUp: -22, lUp: -22, nod: 20 * (1 - up) })); face(Dd, t, [[0, 'frown'], [d * 0.6, 'weepy']]); A.pose(ps(idle(t, 0.6, 1), {}));
      A.root.visible = false; C(cam, t / d, [0.8, 4.4, -2.4], [1.3, 4.4, -2.6], [5.8, 4.45, -3.5], [5.8, 4.45, -3.5], 36); }; },
  // 36 — "So I made sure your train would always stop."
  //   Blocking: over Dad's shoulder: he lifts one hand toward the chair at the window — moonlight on its seat, the rails outside the glass. Faye looks at him, then follows his hand.
  //   Camera: over his shoulder to the chair and the window, slow push (lens 26).
  (S, cam) => { const E = room(S, cam, {}); const A = faye(S, 'puppyeyes', [-1.6, 0, -7.2], 70); const Dd = dad(S, 'frown', [4.4, 0, -1.8], -112); const L = floorLamp(S);
    return (t, d) => { E.update(t); const g = hn([[0.15, 0], [0.6, 1]], t); Dd.pose(ps(idle(t, 1, 2), talk(t), { rFwd: 72 * g, rUp: 6 })); const lk = sm(t, d * 0.5, d * 0.75); A.pose(ps(idle(t, 1, 1), look(lookAt(A, lk > 0.5 ? [-5.4, 3, -4.2] : [3, 4.6, -2.4]), 0.8))); face(A, t, [[0, 'puppyeyes'], [d * 0.7, 'tearful']]);
      C(cam, t / d, [7.0, 5.6, 1.2], [6.5, 5.5, 0.8], [-4.6, 3.2, -5.0], [-4.8, 3.2, -5.0], 26); }; },
  // 37 — "In case one evening, you felt like getting off."
  //   Blocking: (a) Dad, a small wet-eyed smile he can't hold steady. (b) she crosses the floor in three steps and has her arms round him before he has finished the sentence; his cap goes sideways.
  //   Camera: (a) close on him (lens 38); (b) medium two-shot, slow push (lens 30).
  (S, cam) => { const E = room(S, cam, {}); const A = faye(S, 'tearful', [-0.8, 0, -6.6], 70); const Dd = dad(S, 'softsmile', [3.0, 0, -2.4], -112); const L = floorLamp(S); allow(S, ['faye', 'dad']);
    return (t, d) => { E.update(t); const cut = d * 0.5; const rn = sm(t, cut - 0.25, cut + 0.3), hg = sm(t, cut + 0.2, cut + 0.5); const p = lerp3([-0.8, 0, -6.6], [1.25, 0, -3.3], rn); place(A, p[0], p[1], p[2], lerp(70, 62, rn)); A.pose(ps(rn > 0 && rn < 1 ? run(t, 1.5, 40) : idle(t, 1, 1), { rFwd: HUG.rFwd * hg, lFwd: HUG.lFwd * hg, rUp: HUG.rUp * hg, lUp: HUG.lUp * hg, nod: 10 * hg, lean: 8 * hg })); face(A, t, [[0, 'tearful'], [cut + 0.4, 'weepy']]);
      Dd.pose(ps(idle(t, 1, 2), t < cut ? talk(t) : {}, { rFwd: HUG.rFwd * hg, lFwd: HUG.lFwd * hg, rUp: HUG.rUp * hg, lUp: HUG.lUp * hg, nod: 8 * hg, tilt: 6 * hg, lean: -4 * Math.sin(clamp01((t - cut - 0.2) / 0.4) * Math.PI) })); face(Dd, t, [[0, 'softsmile'], [cut + 0.3, 'stunned'], [cut + 0.8, 'weepy']]);
      if (t < cut) C(cam, t / cut, [-0.4, 4.4, -0.6], [-0.1, 4.4, -0.9], [3.0, 4.5, -2.4], [3.0, 4.5, -2.4], 38); else C(cam, (t - cut) / (d - cut), [0.4, 4.4, 3.7], [0.8, 4.4, 3.2], [2.1, 4.0, -2.9], [2.1, 4.0, -2.9], 28); }; },
  // 38 — He poured the second cup. It was terrible tea.
  //   Blocking: the oil lamp is lit now, the room warm. (a) the tartan flask tips over the white mug in her two hands — the tag is finally off. (b) she drinks; her whole face objects; Dad watches, delighted; she rearranges it into a smile.
  //   Camera: (a) close on the mug (lens 40); (b) two-shot by the table, the marks behind them (lens 30).
  (S, cam) => { const E = room(S, cam, { lamp: 1 }); E.flask.visible = false; E.cupB.visible = false; const A = faye(S, 'softsmile', [-1.2, 0, -6.4], 14); const Dd = dad(S, 'eager', [-5.2, 0, -7.4], 44); const fk = flask76(); fk.scale.setScalar(0.8); S.add(fk); const cp = cup76({ col: 0xfbf8f0, steam: true }); S.add(cp); allow(S, ['faye', 'dad']);
    const st = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1, 6), new THREE.MeshStandardMaterial({ color: 0x6a3a14, roughness: 0.3 })); S.add(st);
    return (t, d) => { E.update(t); const cut = d * 0.42; const sip = sm(t, cut + 0.1, cut + 0.5) * (1 - sm(t, cut + 0.95, cut + 1.25)); A.pose(ps(idle(t, 1, 1), { rFwd: 66 + 54 * sip, lFwd: 66 + 54 * sip, rUp: -16, lUp: -16, nod: -8 * sip })); const h = hd(A); if (sip > 0.5) cp.position.set(h[0] + 0.2, h[1] - 0.75, h[2] + 0.8); else hold2(cp, A, -0.15, 0); cp.userData.steam(t, 1);
      face(A, t, [[0, 'softsmile'], [cut + 0.62, 'wince'], [cut + 1.0, 'disgusted'], [cut + 1.4, 'fakesmile']]); const pr = t < cut ? sm(t, 0.1, 0.4) : 0; Dd.pose(ps(idle(t, 1, 2), { rFwd: 70 * (t < cut ? 1 : 0.4), rUp: -10, lFwd: 20, lean: 4 }, look(lookAt(Dd, h), 0.6))); face(Dd, t, [[0, 'eager'], [cut + 1.1, 'gleeful']]);
      const c = cp.position; fk.visible = t < cut; st.visible = t < cut && pr > 0.6; fk.position.set(c.x - 1.15, c.y + 0.95, c.z); fk.rotation.z = -1.25 * pr; st.position.set(c.x - 0.02, c.y + 0.85, c.z); st.scale.y = 0.9;
      if (t < cut) C(cam, t / cut, [c.x + 1.2, c.y + 1.3, c.z + 3.6], [c.x + 0.9, c.y + 1.2, c.z + 3.2], [c.x - 0.4, c.y + 0.5, c.z], [c.x - 0.4, c.y + 0.5, c.z], 40); else C(cam, (t - cut) / (d - cut), [-0.9, 4.6, 0.8], [-1.1, 4.6, 0.2], [-3.1, 4.3, -6.9], [-3.1, 4.3, -6.9], 26); }; },
  // 39 — I drank every drop.
  //   Blocking: she tips the mug right back, lowers it, and beams at him over the rim.
  //   Camera: close on her, Dad's shoulder soft in the foreground (lens 38).
  (S, cam) => { const E = room(S, cam, { lamp: 1 }); E.flask.visible = false; E.cupB.visible = false; const A = faye(S, 'fakesmile', [-1.2, 0, -6.4], 14); const Dd = dad(S, 'gleeful', [-5.2, 0, -7.4], 44); const cp = cup76({ col: 0xfbf8f0, tea: false }); S.add(cp); allow(S, ['faye', 'dad']);
    return (t, d) => { E.update(t); const sip = 1 - sm(t, d * 0.45, d * 0.75); A.pose(ps(idle(t, 1, 1), { rFwd: 66 + 60 * sip, lFwd: 66 + 60 * sip, rUp: -16, lUp: -16, nod: -26 * sip })); const h = hd(A); if (sip > 0.5) { cp.position.set(h[0] + 0.2, h[1] - 0.5, h[2] + 0.8); cp.rotation.x = -0.9 * sip; } else { hold2(cp, A, -0.15, 0); cp.rotation.x = 0; } face(A, t, [[0, 'fakesmile'], [d * 0.6, 'beam']]); Dd.pose(ps(idle(t, 1, 2), { lFwd: 20 }, look(lookAt(Dd, h), 0.6)));
      C(cam, t / d, [-0.4, 4.6, -1.4], [-0.5, 4.6, -1.9], [-1.2, 4.5, -6.4], [-1.2, 4.5, -6.4], 38); }; },
  // 40 — I still work the Number Nine. I just live in Larkhill.
  //   Blocking: golden hour. (a) the same door, the same gap — and this time the boot comes down on the platform. (b) Faye walks up the platform toward home swinging her lantern; behind her the Number Nine pulls out without her.
  //   Camera: (a) on the paving, close on the boot (lens 30); (b) low on the platform ahead of her, the train leaving behind (lens 26).
  (S, cam) => { const E = W(S, cam, { time: 'golden', station: HOME, area: 70 }, [6, 0]); const Tr = train(S, { real: true, lamp: 0.4 }); const A = faye(S, 'happy', [10, 0, 3.35], 180); const L = lamp(S, 0.3); E.key(7.6, 1.6, 0.6, 0.7, 0, 0xffe2c0, 10);
    return (t, d) => { E.update(t); const cut = d * 0.36; if (t < cut) { Tr.X(0); Tr.U(t, 0); Tr.car.doorN(1); const st = sm(t, 0.1, cut * 0.9); place(A, 10, 0, lerp(3.35, 0.9, st), 180); A.pose(ps(walk(t * 0.8, 1.2, 30), {})); L.at(A, 'L'); C(cam, t / cut, [5.0, 0.7, -1.6], [5.6, 0.7, -1.2], [10, 0.8, 1.9], [10, 0.8, 1.3], 44); }
      else { const u = t - cut, Ln = d - cut; Tr.car.doorN(1 - sm(u, 0, 0.4)); Tr.X(u * u * 9); Tr.U(t, 10 * u); const x = lerp(8, 0.5, u / Ln); place(A, x, 0, lerp(-0.6, -2.4, u / Ln), -106); A.pose(ps(walk(t, 1.15, 32), { rUp: 6 })); face(A, t, [[0, 'happy'], [cut + Ln * 0.5, 'cheerful']]); L.at(A, 'L'); L.position.x += Math.sin(t * 6) * 0.2; C(cam, u / Ln, [-9, 3.0, -4.6], [-10, 3.3, -4.8], [5, 3.9, -0.8], [2, 4.0, -1.6], 26); } }; },
  // 41 — Colin's train stopped last week. She's still mad.
  //   Blocking: golden. The train is standing outside Colin's cottage at last. Colin on the grass with a fistful of flowers and an enormous grin; Marge on the step, hands on her hips. She snatches the flowers, turns her face away — and one corner of her mouth gives her away.
  //   Camera: 3/4 two-shot from the east, slow push (lens 30).
  (S, cam) => { const E = W(S, cam, { time: 'golden', station: null, cottageAt: [0, -15] }, [2, -5]); const Tr = train(S, { coaches: 1, lamp: 0.4 }); Tr.X(-4); const Cn = mk(S, COLIN, 'colin', 'cheese', [3.6, GY + 0.05, -4.6], 112); const Mg = mk(S, MARGE, 'marge', 'stern', [0.3, GY + 0.5, -8.4], 28); const fl = new THREE.Group(); S.add(fl); [[0, 0.5, 0, 0xd84a5a], [0.22, 0.4, 0.1, 0xf2c84a], [-0.2, 0.42, -0.1, 0xb87ae0], [0.05, 0.36, 0.25, 0xfbf6ea]].forEach(([x, y, z, c]) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), new THREE.MeshStandardMaterial({ color: c })); m.position.set(x, y, z); fl.add(m); }); const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.7, 6), new THREE.MeshStandardMaterial({ color: 0x3a8a3a })); fl.add(stem); allow(S, ['colin', 'marge']);
    return (t, d) => { E.update(t); Tr.U(t, 0); const T = d * 0.5; const sn = sm(t, T, T + 0.2), aw = sm(t, T + 0.25, T + 0.6); Cn.pose(ps(idle(t, 1, 1), { rFwd: 84 * (1 - sn * 0.6), rUp: 4, lUp: 30, bob: Math.abs(Math.sin(t * 6)) * 0.06 })); face(Cn, t, [[0, 'cheese'], [T + 0.3, 'beam']]);
      Mg.pose(ps(idle(t, 1, 2), sn < 0.5 ? POSES.hips : { rFwd: 60, rUp: -10, lUp: 28, lFwd: -8 }, { turn: 50 * aw, nod: -10 * aw })); face(Mg, t, [[0, 'stern'], [T + 0.3, 'unimpressed'], [d * 0.86, 'smirk']]); if (sn < 0.5) hold(fl, Cn, 'R', 0.1, 0, 0); else hold(fl, Mg, 'R', 0.1, 0, 0);
      C(cam, t / d, [10.2, GY + 4.5, -3.4], [9.2, GY + 4.6, -3.9], [1.8, GY + 4.5, -6.4], [1.6, GY + 4.6, -6.5], 30); }; },
  // 42 — And at six twelve, the platform isn't empty anymore.
  //   Blocking: dusk, from inside the carriage — the same frame as the empty platform. The door slides open: Dad is standing right there under the lamp, dressed, cap straight, a steaming mug in each hand. Faye in the doorway.
  //   Camera: over her shoulder from the aisle, slow push (lens 24).
  (S, cam) => { const E = W(S, cam, { time: 'dusk', station: HOME }, [8, 0]); const Car = car76(S, { lit: 1 }); S.userData.creep = 0; const A = faye(S, 'happy', [10.9, 0, 3.7], 180); const Dd = dad(S, 'cheerful', [8.6, 0, -1.6], 6, DAD_DAY); const c1 = cup76({ steam: true }), c2 = cup76({ col: 0xfbf8f0, steam: true }); S.add(c1, c2);
    return (t, d) => { E.update(t); Car.doorN(sm(t, 0.15, 0.7)); A.pose(ps(idle(t, 1, 1), { lFwd: 20, turn: -14 })); const lf = sm(t, d * 0.5, d * 0.8); Dd.pose(ps(idle(t, 1, 2), { rFwd: 62 + 10 * lf, lFwd: 62 + 10 * lf, rUp: 4, lUp: 4 })); hold(c1, Dd, 'R', -0.1, 0, 0); hold(c2, Dd, 'L', -0.1, 0, 0); c1.userData.steam(t, 1); c2.userData.steam(t, 1);
      C(cam, t / d, [9.5, 5.0, 9.2], [9.4, 4.9, 8.2], [8.0, 3.9, -4], [8.2, 3.9, -4], 24); }; },
  // 43 — He stands out front, where I can see him.
  //   Blocking: Faye in the doorway, eyes full, then the biggest smile of her life; a small wave with her fingers.
  //   Camera: from the platform, close, 3/4 (lens 36).
  (S, cam) => { const E = W(S, cam, { time: 'dusk', station: HOME }, [8, 0]); const Car = car76(S, { lit: 1 }); Car.doorN(1); S.userData.creep = 0; const A = faye(S, 'tearful', [10.3, 0, 3.4], 180);
    return (t, d) => { E.update(t); const w = sm(t, d * 0.45, d * 0.7); A.pose(ps(idle(t, 1, 1), { rUp: 96 * w + Math.sin(t * 12) * 8 * w, rFwd: 30 * w, tilt: 5 * w })); face(A, t, [[0, 'tearful'], [d * 0.4, 'beam']]); C(cam, t / d, [12.2, 4.5, -1.6], [11.9, 4.55, -1.0], [10.3, 4.6, 3.4], [10.3, 4.62, 3.4], 36); }; },
  // 44 — Holding two cups.
  //   Blocking: two mugs, two curls of steam, in two old hands. The camera comes up from them to Dad's face: a small smile, and he lifts one of them an inch.
  //   Camera: from the carriage door: close on the mugs, tilt up to his face and hold (lens 42).
  (S, cam) => { const E = W(S, cam, { time: 'dusk', station: HOME }, [8, 0]); const Car = car76(S, { lit: 1 }); Car.doorN(1); S.userData.creep = 0; const Dd = dad(S, 'softsmile', [9.4, 0, -1.6], 0, DAD_DAY); const c1 = cup76({ steam: true }), c2 = cup76({ col: 0xfbf8f0, steam: true }); S.add(c1, c2);
    return (t, d) => { E.update(t); const lf = sm(t, 1.9, 2.4); Dd.pose(ps(idle(t, 1, 2), { rFwd: 62, lFwd: 62 + 14 * lf, rUp: 4, lUp: 4, tilt: 4 * lf })); hold(c1, Dd, 'R', -0.1, 0, 0); hold(c2, Dd, 'L', -0.1, 0, 0); c1.userData.steam(t, 1); c2.userData.steam(t, 1); face(Dd, t, [[0, 'softsmile'], [2.0, 'happy']]);
      const k = sm(t, 0.5, 1.7); const p = sm(t, 0, d); const cy = (c1.position.y + c2.position.y) / 2 + 0.35, cz = c1.position.z; C(cam, k, [9.5, cy + 0.4, 7.4], [9.7, 4.7, 4.4 - p * 0.5], [9.4, cy, cz], [9.4, 4.7, -1.6], 30, 40); }; },
];
