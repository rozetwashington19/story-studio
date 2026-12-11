// Episode 052 (quiz: What Pirate Would You Be?) — lines 15–43: the four paths (A Captain Crush, B Tidecaller, C Goldhand, D Morph) and the recap.
import * as THREE from 'three';
import { idle, walk, run, D, seg, hit, track, pinky, SIT, HUDDLE, burst44, aura44, dust44, glow44, chain52, kraken52, barrel52, chest52, coin52, mop52, waterHand52, wave52, water52, splash52, bubbles52, ring52, barrelIn52, LB52 } from '../../engine/kit.js';
import { you, nibs, capt, hand, ps, ramp, sm, lerp, lv, place, faceCam, hd, hn, lin, sml, shake, rumble, face, clamp01, C, V, allow, ship, FRONT, BACK, SIDE, SEA, KX, KZ, krak, KP, kidle, gadd, gmix, gtrack, hug, wavy, trail, flee, inHand, whiteFlash, onShroud, climb } from './common.js';
import { orbs, trem, kkey, BRL, dbarrel, mopIn, HERO, NEST } from './shots_a.js';

const RED = 0xff5a3a, BLUE = 0x4ab8ff, GOLD = 0xffd23a, GREEN = 0x5aff8a;
const cheer = (t, ph = 0) => ({ rUp: 150 + Math.sin(t * 9 + ph) * 12, lUp: 150 + Math.cos(t * 9 + ph) * 12, bob: Math.abs(Math.sin(t * 6 + ph)) * 0.4, nod: -14 });
const [CX, CZ] = LB52.cannon; const FP = [CX + 0.2, 0, CZ + 4.0];     // where YOU stand to fire the cannon (facing -z)
const EARS = { rUp: 34, lUp: 34, rFwd: 128, lFwd: 128, nod: 14, lean: 6 };
const ballM = () => new THREE.Mesh(new THREE.SphereGeometry(0.5, 14, 10), new THREE.MeshStandardMaterial({ color: 0x1c1c22, roughness: 0.4, metalness: 0.7 }));
const KFACE = [[10.5, 12.6, 6.6], [10, 12.3, 5]];                            // camera for a close look at the kraken's face from above the deck
const kcam = (cam, q, K, lens = 22) => { const h = K.headPos(); C(cam, q, KFACE[0], KFACE[1], [h.x, h.y - 0.6, h.z], [h.x, h.y - 0.4, h.z], lens); };
const goldMat = new THREE.MeshStandardMaterial({ color: 0xffc830, roughness: 0.22, metalness: 0.95, emissive: 0xc88400, emissiveIntensity: 0.7 });
const gilder = (g) => { const ms = []; g.traverse(m => { if (m.isMesh) ms.push([m, m.material]); }); return (on) => ms.forEach(([m, mat]) => { m.material = on ? goldMat : mat; }); };
const PALM = [5, 15];                                                      // the hand of water rises here (near side of the ship)

export const SHOTS_B = [
  // ===== A · FIRE THE CANNON → CAPTAIN CRUSH =====
  // 15 — If you picked A, you run to the cannon.
  //   Blocking: YOU sprint across the deck toward the cannon at the far rail, the kraken roaring over it; you skid in behind the breech. Camera: tracking from the right, low, lens 24.
  (S, cam) => { const E = ship(S, cam, SIDE); const K = krak(S); const Y = you(S, 'determined', [12, 0, 2.5], -125); E.key(10, 5, 6, 12); kkey(E);
    return (t, d) => { E.update(t); K.pose(gadd(gtrack([[0, KP.loom], [d * 0.6, KP.roar]], t), kidle(t))); K.update(t); hug(K, t, 1); const w = sm(t, 0, d * 0.8); const x = lerp(12, FP[0], w), z = lerp(2.5, FP[2], w);
      place(Y, x, 0, z, lerp(-125, -180, sm(t, d * 0.6, d * 0.9))); Y.pose(t < d * 0.8 ? run(t, 1.5, 46) : ps(idle(t), { lean: 14, rFwd: 60, lFwd: 60 })); face(Y, t, [[0, 'determined'], [d * 0.7, 'furious']]);
      C(cam, t / d, [17.4, 4.2, 4.4], [16.2, 4.0, 3.8], [x - 1.5, 4.6, z - 2], [x - 2, 5.2, z - 3], 24); }; },
  // 16 — You light the fuse, and cover your ears.
  //   Blocking: seen from just outside the far rail: YOU lean over the breech and touch a glowing match to the fuse — it spits sparks — then you hop back and clamp both hands over your ears, eyes shut.
  //   Camera: low front medium past the cannon's barrel, lens 28, slow push.
  (S, cam) => { const E = ship(S, cam, SIDE); const Y = you(S, 'determined', FP, 180); const Cn = E.cannons[1]; const sp = glow44(0xffb040, 1.1, 0.95); S.add(sp); const b = burst44(S, 20, 0xffc060); const L = E.key(CX, 3.4, CZ - 1, 0, 0xffa040, 12);
    return (t, d) => { E.update(t); const lit = d * 0.4; const back = sm(t, lit + 0.1, lit + 0.5); place(Y, FP[0], 0, lerp(FP[2] - 0.8, FP[2] + 1.0, back), 180);
      Y.pose(ps(idle(t), hit([[0, { rFwd: 60, lean: 10 }], [lit - 0.15, { rFwd: 84, rUp: -6, lean: 20, nod: 10 }], [lit + 0.1, { rFwd: 84, rUp: -6, lean: 20, nod: 10 }], [lit + 0.5, EARS]], t), t > lit + 0.5 ? trem(t, 1) : {})); face(Y, t, [[0, 'determined'], [lit, 'ooh'], [lit + 0.45, 'wince']]);
      const f = Cn.fuse(); const hp = pinky(Y, 'R'); if (t < lit) { sp.position.set(hp.x, hp.y - 0.1, hp.z - 0.3); sp.scale.setScalar(0.7 + Math.sin(t * 40) * 0.12); } else { sp.position.set(f.x, f.y - (t - lit) * 0.2, f.z); sp.scale.setScalar(1.1 + Math.sin(t * 50) * 0.35); }
      b((t - lit) % 0.35 + (t < lit ? -1 : 0), [f.x, f.y, f.z], 0, { speed: 3, size: 0.3, life: 0.35, grav: 4 }); L.intensity = t > lit ? 40 + Math.sin(t * 50) * 14 : 0;
      C(cam, t / d, [9.8, 3.0, -13.2], [9.3, 3.2, -12.2], [6.3, 3.4, -2.4], [6.3, 3.7, -2.2], 28); }; },
  // 17 — Boom! The kraken catches it, and eats it.
  //   Blocking: (a) side-on: the cannon fires — white flash, recoil, smoke — and the ball streaks out over the rail. (b) the kraken: a tentacle snatches the ball out of the air, pops it into its mouth, gulps (the whole body squashes) and gives a bored look.
  //   Camera: (a) low side, lens 24, shake + a 3-frame white flash; (b) from above the deck on its face, lens 28.
  (S, cam) => { const E = ship(S, cam, SIDE); const K = krak(S); const Y = you(S, 'wince', [FP[0], 0, FP[2] + 1.0], 180); const Cn = E.cannons[1]; const ball = ballM(); S.add(ball); const fl = burst44(S, 50, 0xffb040), smk = dust44(S, 26, 0x8a8480), F = whiteFlash(S); const mz = [CX, 1.75, CZ - 3.4]; kkey(E); const boom = 0.12;
    const CP = [11, 14, -14.5];
    return (t, d) => { const [k, q] = seg(t, d, [0.3]); E.update(t); K.update(t); const tb = t - d * 0.3;
      const caught = sm(tb, 0.05, 0.3), eat = sm(tb, 0.55, 0.95), gulp = sm(tb, 0.95, 1.15) * (1 - sm(tb, 1.2, 1.5));
      K.pose(gadd(gmix(KP.loom, { y: 9, tilt: 4, mood: 0.2, mouth: 0, look: [0.5, 0.2], lid: 0.35 }, sm(tb, 1.2, 1.6)), { mouth: eat * (1 - sm(tb, 0.98, 1.06)) * 0.9, squash: gulp * 0.12 }, kidle(t))); hug(K, t, 1, { skip: [3] });
      const mp = K.mouthPos(); const tip = lv(lv([KX + 18, 22, KZ + 6], CP, caught), [mp.x + 0.6, mp.y + 0.4, mp.z + 1.6], eat); K.arm(3, { t, to: tip, up: 9, side: [6, 0, 2], wig: 0.5 });
      Cn.recoil(Math.max(0, 1 - Math.abs(t - boom - 0.08) * 6)); fl(t, mz, boom, { speed: 8, size: 0.9, life: 0.5 }); smk(t, [mz[0], 1.2, mz[2] - 1], boom, 5, 1.2); F(cam, t > boom && t < boom + 0.05 ? 0.9 : 0);
      if (k === 0) { const u = clamp01((t - boom) / 0.5); ball.visible = t > boom; ball.position.set(...lv(mz, [8, 9, -15], u)); } else { ball.visible = tb < 1.0; ball.position.set(...(tb < 0.3 ? lv([8, 9, -13], CP, clamp01(tb / 0.26)) : tip)); ball.scale.setScalar(1.3); }
      Y.pose(ps(idle(t), EARS, { bob: t > boom && t < boom + 0.25 ? 0.5 : 0 })); face(Y, t, [[0, 'wince'], [boom + 0.2, 'gleeful']]);
      if (k === 0) { C(cam, q, [15.5, 3.4, -1.5], [15, 3.4, -2.2], [6.5, 3, -6.5], [6.5, 3.4, -8], 24); shake(cam, t, boom, 2.4, 0.6); } else kcam(cam, q, K); }; },
  // 18 — A tentacle grabs you. So you grab it back.
  //   Blocking: (a) a tentacle whips over the far rail, coils round YOU and hoists you off the deck — you kick, terrified. (b) close: your face flips from terror to fury and you clamp both arms round the tentacle; red sparks crackle off your hands.
  //   Camera: (a) 3/4 from the right, lens 24; (b) front close-up, lens 34, push.
  (S, cam) => { const E = ship(S, cam, SIDE); const K = krak(S); const Y = you(S, 'gleeful', [FP[0], 0, FP[2] + 1.0], 30); const au = aura44(S, 50, RED), b = burst44(S, 30, RED); E.key(9, 5, 5, 14); kkey(E);
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); K.pose(gadd(KP.loom, kidle(t))); K.update(t); hug(K, t, 1, { skip: [3] }); const grab = sm(t, 0.2, 0.55); const lift = sm(t, 0.55, 1.1) * 2.2 + Math.sin(t * 5) * 0.15 * grab;
      const yx = FP[0], yz = FP[2] + 1.0; place(Y, yx, lift, yz, 30); K.arm(3, { t, to: lv([KX + 16, 24, KZ + 8], [yx - 1.7, lift + 2.9, yz + 1.5], grab), up: 13, side: [5.5, 0, 3], wig: 0.5 * (1 - grab) + 0.1 });
      const g2 = k ? sm(q, 0.25, 0.5) : 0; Y.pose(ps(idle(t), g2 > 0 ? { rFwd: 74, lFwd: 74, rUp: -16, lUp: -16, lean: 6 } : { rUp: 80 + Math.sin(t * 16) * 20, lUp: 80 + Math.cos(t * 14) * 20, rLeg: Math.sin(t * 13) * 26 * grab, lLeg: -Math.sin(t * 13) * 26 * grab }));
      face(Y, t, [[0, 'gleeful'], [0.25, 'terror'], [d * 0.5 + (d * 0.5) * 0.25, 'furious']]); const h = hd(Y); au(t, [yx, lift + 1.6, yz], g2, 2.2, 5, 0.4); b(t, [yx - 0.6, lift + 3, yz + 1.6], d * 0.5 + d * 0.5 * 0.3, { speed: 5, size: 0.45 });
      if (k === 0) C(cam, q, [15, 4.2, 7.4], [14, 4.4, 6.6], [6.4, 4, -1.2], [6.4, 5.4, -1], 24); else faceCam(cam, q, h, 30, { dist: 6.6, lens: 34, side: 0.5, push: 1.0 }); }; },
  // 19 — It can't pull away. Your arms feel like iron.
  //   Blocking: (a) over your shoulder from the near side: YOU stand planted on the deck with the tentacle pulled bar-tight between your hands and the kraken, which heaves backward, eyes popping, thrashing the water. (b) low hero close-up from the far rail: you flex, the tentacle clamped under one arm, red motes swirling up your arms.
  //   Camera: (a) high 3/4 back, lens 24; (b) low front, lens 30.
  (S, cam) => { const E = ship(S, cam, SIDE); const K = krak(S); const Y = you(S, 'furious', [FP[0], 0, FP[2] + 1.6], 180); const au = aura44(S, 70, RED), s1 = splash52(S, 30); E.key(6, 4, -6, 12); kkey(E);
    return (t, d) => { const [k, q] = seg(t, d, [0.48]); E.update(t); const pull = Math.sin(t * 7) * 0.5 + 0.5; K.root.position.z = KZ - 2 - pull * 2.5; K.pose(gadd(KP.strain, { tilt: -pull * 6, look: [0, -0.3], mood: -0.4 + pull * 0.3 }, kidle(t, 0.4))); K.update(t);
      wavy(K, t, { skip: [3], h: 10, r: 22, wig: 2.4 }); const hx = FP[0], hy = 3.3, hz = FP[2] - 0.6; K.arm(3, { t, to: [hx, hy, hz], up: 1.5, wig: 0.08 }); s1(t % 0.9, 0, [KX + 6, SEA, K.root.position.z + 9], 2);
      Y.pose(ps(idle(t), k ? hit([[0, { rFwd: 70, lFwd: 20, lUp: 90 }], [d * 0.6, { rFwd: 70, lFwd: 0, lUp: 100, tilt: 6 }]], t) : { rFwd: 72, lFwd: 72, lean: -16 - pull * 3, rUp: -8, lUp: -8 })); face(Y, t, [[0, 'furious'], [d * 0.5, 'cocky'], [d * 0.8, 'smug']]); au(t, [FP[0], 1.5, FP[2] + 1.6], 1, 2.4, 6, 0.45);
      if (k === 0) C(cam, q, [14, 9.5, 12], [13, 9, 10.5], [5.5, 6, -10], [5.5, 6.5, -12], 24); else C(cam, q, [9.6, 2.2, -5.6], [9.2, 2.3, -5.2], [6.2, 4.5, -0.2], [6.2, 4.7, -0.2], 30); }; },
  // 20 — You swing the kraken around, and throw it over the horizon.
  //   Blocking: (a) from high above: YOU spin on the spot in the middle of the deck and the whole kraken whirls round the ship on the end of its own tentacle, faster and faster. (b) you let go — it sails off toward the horizon, shrinking to a dot and a twinkle; you watch with a hand over your eyes.
  //   Camera: (a) very high wide, lens 20; (b) low behind you, lens 24.
  (S, cam) => { const E = ship(S, cam, SIDE); const K = krak(S); const Y = you(S, 'furious', [5.5, 0, 2], 0); const au = aura44(S, 60, RED); const tw = glow44(0xffffff, 6, 0); S.add(tw); const R = 36; E.key(6, 6, 10, 12);
    return (t, d) => { const [k, q] = seg(t, d, [0.58]); E.update(t); K.update(t); au(t, [5.5, 1.5, 2], 1, 2.4, 6, 0.45);
      if (k === 0) { const a = 0.6 + q * q * 9.5; const kx = 5.5 + Math.cos(a) * R, kz = 2 + Math.sin(a) * R; K.root.position.set(kx, 10, kz); K.root.rotation.set(0, -a + Math.PI / 2, 0); K.pose({ tilt: -70, mood: -1, mouth: 0.8, look: [Math.sin(t * 9), 0] });
        const dir = [-Math.sin(a), 0, Math.cos(a)]; trail(K, t, dir, { skip: [3], len: 20, spread: 6 }); K.arm(3, { t, from: [kx - Math.cos(a) * 6, 13, kz - Math.sin(a) * 6], to: [5.5, 6.2, 2], up: 0, wig: 0.3 });
        place(Y, 5.5, 0, 2, 90 - a / D); Y.pose({ rUp: 150, lUp: 150, lean: -10, rFwd: 10, lFwd: 10 }); C(cam, q, [9, 108, 80], [9, 112, 84], [5, 6, 2], [5, 6, 2], 20); }
      else { const u = q * q; const p = [lerp(8, -60, u), lerp(22, 70, Math.sqrt(q)), lerp(-36, -900, u)]; K.root.position.set(...p); K.root.rotation.set(q * 9, 0, q * 6); K.pose({ mood: -1, mouth: 0.8 }); trail(K, t, [-0.07, 0.1, -1], { len: 18, spread: 6 });
        place(Y, 10.5, 0, -6.2, 180); Y.pose(ps(idle(t), hit([[0, { rUp: 150, lUp: 150 }], [0.5, { rFwd: 128, rUp: 30, lUp: 34, lFwd: -6 }]], q * (d * 0.42)))); tw.position.set(-60, 70, -900); tw.material.opacity = sm(q, 0.8, 0.9) * (1 - sm(q, 0.93, 1)); tw.scale.setScalar(60 + q * 60);
        C(cam, q, [14, 3.2, 5.5], [13.5, 3.4, 4.5], [5, 8, -40], [3, 10, -60], 24); }
      face(Y, t, [[0, 'furious'], [d * 0.58, 'cocky'], [d * 0.85, 'smug']]); }; },
  // 21 — You are Captain Crush. Super strength, unlocked!  (unlock card over y 0.24–0.50: sky and rigging; YOU low in frame)
  //   Blocking: hero low angle — YOU on the deck flexing both arms, red motes swirling up, the crew cheering either side; you lift the cannon ball rack... no: you hoist the mop overhead like a barbell.
  //   Camera: low angle, slow orbit, lens 22.
  (S, cam) => { const E = ship(S, cam, FRONT); const Y = you(S, 'cocky', HERO, 0); const H1 = hand(S, 0, 'gleeful', [14.6, 0, 1.5], -30), H2 = hand(S, 1, 'gasp', [1.8, 0, 1], 30); const au = aura44(S, 90, RED), b = burst44(S, 60, RED); const M = mop52(S); E.key(7, 4, 13, 12);
    return (t, d) => { E.update(t); Y.pose(ps(idle(t), hit([[0, { rUp: 60, lUp: 60 }], [0.35, { rUp: 150, lUp: 150, lean: -4 }], [0.8, { rUp: 146, lUp: 146, bob: 0.1 }]], t), { bob: Math.abs(Math.sin(t * 5)) * 0.12 })); face(Y, t, [[0, 'cocky'], [d * 0.5, 'beam']]);
      const pr = pinky(Y, 'R'), pl = pinky(Y, 'L'); M.g.position.set((pr.x + pl.x) / 2 - 1.2, (pr.y + pl.y) / 2 + 0.2, pr.z); M.g.rotation.set(0, 0, Math.PI / 2);
      H1.pose(ps(idle(t), cheer(t))); H2.pose(ps(idle(t), cheer(t, 2))); au(t, [HERO[0], 0.6, HERO[2]], 1, 3.2, 9, 0.5); b(t, [HERO[0], 5, HERO[2]], 0.35, { speed: 9, size: 0.7 });
      C(cam, t / d, [HERO[0] + 2.6, 1.6, HERO[2] + 10.2], [HERO[0] + 1.6, 1.6, HERO[2] + 9.9], [HERO[0], 5.3, HERO[2]], [HERO[0], 5.5, HERO[2]], 22); }; },

  // ===== B · SAVE NIBS → TIDECALLER =====
  // 22 — If you picked B, you climb the ropes to Nibs.
  //   Blocking: YOU climb the rope ladder hand over hand, the deck dropping away below, the kraken's eye sliding past behind you. Camera: alongside, rising with you, lens 26.
  (S, cam) => { const E = ship(S, cam, SIDE); const K = krak(S); const Y = you(S, 'determined', [0, 0, 6], 180); const N = nibs(S, 'terror', NEST, 0); E.key(8, 14, 16, 14); kkey(E);
    return (t, d) => { E.update(t); K.pose(gadd(KP.loom, { look: [-0.4, 0.5] }, kidle(t))); K.update(t); hug(K, t, 1); const s = lerp(0.14, 0.5, t / d); onShroud(Y, s, 0); Y.pose(climb(t, 1.2)); face(Y, t, [[0, 'determined']]); N.pose(ps(idle(t), trem(t, 1.2)));
      const p = Y.root.position; C(cam, t / d, [-11, p.y + 3, 16], [-10.4, p.y + 3.6, 15.4], [p.x, p.y + 3.4, p.z - 1], [p.x, p.y + 4.2, p.z - 1], 26); }; },
  // 23 — Almost there, a tentacle snaps the mast.
  //   Blocking: (a) at the top: YOU stretch one hand up, Nibs leans over the rim of the nest reaching down — fingers almost touch. (b) wide: a tentacle whips across and cracks the mast right under the nest; splinters fly and the top of the mast, nest and all, starts to topple.
  //   Camera: (a) level 3/4, lens 28; (b) wide from the bow side, lens 24, shake on the crack.
  (S, cam) => { const E = ship(S, cam, SIDE); const K = krak(S); const Y = you(S, 'eager', [0, 0, 6], 180); const N = nibs(S, 'puppyeyes', NEST, 0); const b = burst44(S, 50, 0xf4e0b8); E.key(6, 32, 12, 12); kkey(E); const v = V(0, 0, 0);
    return (t, d) => { const [k, q] = seg(t, d, [0.42]); E.update(t); K.pose(gadd(KP.loom, { mood: 1.2 }, kidle(t))); K.update(t); hug(K, t, 1, { skip: [2, 4] }); const hitT = d * 0.42 + 0.5; const sn = sm(t, hitT, hitT + 1.6) * 0.5; E.snap(sn);
      const w = sml([[d * 0.42, 0], [hitT, 1], [hitT + 0.5, 1.6]], t); K.arm(4, { t, to: lv(lv([-26, 30, -14], [-0.8, 27.6, -0.6], Math.min(1, w)), [12, 30, 8], Math.max(0, w - 1) / 0.6), up: 8, side: [-8, 0, 0], wig: 0.4 }); K.arm(2, { t, to: [-12, 34, -10], up: 8, wig: 1.2 });
      const s = lerp(0.84, 0.92, sm(t, 0, d * 0.4)); onShroud(Y, s, 0); Y.pose({ ...climb(t, 0.5), rFwd: 168, nod: -30, tilt: k ? Math.sin(t * 31) * 3 : 0 }); face(Y, t, [[0, 'eager'], [hitT, 'terror']]);
      v.set(0, 4, 1.25); E.top.updateMatrixWorld(true); E.top.localToWorld(v); N.root.position.copy(v); N.root.rotation.z = E.top.rotation.z; N.pose(ps(idle(t), { lean: 30, rFwd: 70, lFwd: 20, nod: 20 }, k ? trem(t, 2) : {})); face(N, t, [[0, 'puppyeyes'], [hitT, 'terror']]);
      b(t, [0, 28, 0], hitT, { speed: 10, size: 0.7, life: 0.9 });
      if (k === 0) C(cam, q, [-9.5, 31, 13.5], [-8.6, 31.4, 12.4], [0, 31.6, 1.6], [0, 31.9, 1.6], 26); else { C(cam, q, [27, 17, 33], [25, 18, 31], [0, 27, 0], [1, 28, 1], 24); shake(cam, t, hitT, 2.2, 0.7); } }; },
  // 24 — You grab Nibs, and you both fall.
  //   Blocking: from below against the sky: the broken mast top hanging over, YOU and Nibs tumbling through the air — you catch him by the coat and pull him in, both screaming, arms windmilling.
  //   Camera: low looking up, following them down, lens 24.
  (S, cam) => { const E = ship(S, cam, SIDE); const K = krak(S); const Y = you(S, 'terror', [2, 28, 6], 0); const N = nibs(S, 'terror', [4, 31, 5], 0); allow(S, ['you', 'nibs']); E.key(8, 14, 22, 14); E.snap(0.78);
    return (t, d) => { E.update(t); K.pose(gadd(KP.loom, kidle(t))); K.update(t); hug(K, t, 1, { skip: [2, 4] }); K.arm(4, { t, to: [10, 31, 6], up: 8, side: [-8, 0, 0], wig: 1 }); K.arm(2, { t, to: [-12, 34, -10], up: 8, wig: 1.2 });
      const f = t / d; const y = lerp(27, 7.5, f * f * 0.7 + f * 0.3); const yx = lerp(2, 5, f), yz = lerp(7, 14, f); place(Y, yx, y, yz, 10); Y.root.rotation.z = Math.sin(t * 3) * 0.35; const c = sm(t, 0.2, 0.75);
      Y.pose({ rUp: 120 + Math.sin(t * 15) * 30, lUp: lerp(120, 60, c), lFwd: lerp(0, 40, c), rLeg: Math.sin(t * 11) * 30, lLeg: -Math.sin(t * 11) * 30, nod: -10 }); face(Y, t, [[0, 'terror'], [d * 0.5, 'bigmouth']]);
      const n0 = [5.5, y + 5 - f * 3, yz - 1.5], n1 = [yx + 3.1, y + 0.7, yz + 0.2]; N.root.position.set(...lv(n0, n1, c)); N.root.rotation.z = -Math.sin(t * 3.4) * 0.4; N.pose({ rUp: 130 + Math.sin(t * 17) * 24, lUp: 130 + Math.cos(t * 14) * 24, rLeg: -Math.sin(t * 12) * 30, lLeg: Math.sin(t * 12) * 30 });
      C(cam, f, [yx + 5, y - 4, yz + 10], [yx + 5, y - 4.5, yz + 10], [yx + 1.5, y + 3, yz], [yx + 1.5, y + 2.6, yz], 24); }; },
  // 25 — But the sea rises, and catches you like a hand.
  //   Blocking: (a) wide from the side: a huge hand of sea water rears up beside the hull and you both drop into its palm with a splash. (b) close: sitting in the palm, dripping, you look at the giant fingers curling round you — stunned → amazed; Nibs laughs.
  //   Camera: (a) low wide, lens 24; (b) medium front, lens 30, push.
  (S, cam) => { const E = ship(S, cam, SIDE); const Y = you(S, 'bigmouth', [3.2, 10, PALM[1]], 0); const N = nibs(S, 'terror', [8.1, 10.7, PALM[1] + 0.3], 0); const H = waterHand52(S); const sp = splash52(S, 36), rg = ring52(S); E.key(8, 9, 26, 14, 0xcfe8ff); E.snap(0.9); const PY = 4.2, land = 0.6;
    return (t, d) => { const [k, q] = seg(t, d, [0.45]); E.update(t); const rise = sm(t, 0, land); H.set([PALM[0], PY + Math.sin(t * 2) * 0.2, PALM[1]], lerp(0.1, 0.55, sm(t, land, d)), rise); rg(t, 0, [PALM[0], PALM[1]], 16, 1.4); sp(t, land, [PALM[0], PY, PALM[1]], 1.6);
      const fy = lerp(13, PY - 1.5, Math.min(1, (t / land) ** 1.6)) + Math.sin(t * 2) * 0.2 * (t > land ? 1 : 0); const sit = sm(t, land - 0.15, land + 0.05);
      place(Y, 2.9, fy, PALM[1], 0); Y.pose(ps(t > land ? idle(t) : {}, { rLeg: 90 * sit, lLeg: 90 * sit }, t < land ? { rUp: 130, lUp: 130 } : hit([[land, { rUp: 60, lUp: 60 }], [land + 0.4, { rUp: 20, lUp: 20, rFwd: 30, lFwd: 30 }], [d * 0.72, { turn: 50, nod: -10, rFwd: 40 }], [d * 0.9, { turn: -30, nod: -14, rFwd: 50, lFwd: 50 }]], t)));
      face(Y, t, [[0, 'bigmouth'], [land + 0.1, 'stunned'], [d * 0.75, 'whoa']]); place(N, 8.1, fy + 0.4 * (1 - sit), PALM[1] + 0.3, 0); N.pose(ps(t > land ? idle(t) : {}, { rLeg: 90 * sit, lLeg: 90 * sit }, t < land ? { rUp: 130, lUp: 130 } : { rUp: 40, lUp: 40 }, t > d * 0.7 ? cheer(t) : {})); face(N, t, [[0, 'terror'], [land + 0.2, 'gasp'], [d * 0.7, 'gleeful']]);
      if (k === 0) C(cam, q, [27, 5, 32], [25, 5.5, 31], [5, 5, 15], [5, 5.5, 15], 24); else C(cam, q, [9, 10, 32], [8.4, 9.6, 30.6], [5.2, 5.4, 15], [5.2, 5.6, 15], 26); }; },
  // 26 — You point. The water follows your finger.
  //   Blocking: standing on the palm now, YOU point a finger at the sea — a ribbon of water jumps up and follows your fingertip as you sweep your arm from low to high; Nibs claps. Blue motes round your arm.
  //   Camera: front medium-wide, lens 28, slow push.
  (S, cam) => { const E = ship(S, cam, SIDE); const Y = you(S, 'ooh', [5.6, 6, PALM[1]], 0); const N = nibs(S, 'gleeful', [9.6, 6, PALM[1] + 0.4], -20); const H = waterHand52(S); const st = chain52(S, 34, water52(), { r0: 1.25, r1: 0.32, cast: false }); const au = aura44(S, 50, BLUE); E.key(6, 10, 28, 14, 0xcfe8ff); E.snap(0.9);
    return (t, d) => { E.update(t); const by = 6 + Math.sin(t * 2) * 0.2; H.set([PALM[0] + 1.5, by, PALM[1]], 0.5, 1); place(Y, 5.6, by, PALM[1], 0); place(N, 9.8, by, PALM[1] + 0.4, -20);
      const th = sml([[0, 30], [0.5, 70], [d * 0.55, 96], [d * 0.9, 150]], t); Y.pose(ps(idle(t), { rUp: th, turn: -50 + th * 0.2, nod: -6, lUp: 20 })); face(Y, t, [[0, 'ooh'], [d * 0.5, 'gleeful']]); N.pose(ps(idle(t), { rFwd: 70 + Math.sin(t * 14) * 14, lFwd: 70 - Math.sin(t * 14) * 14, rUp: -14, lUp: -14 }));
      const sx = 5.6 - 2.0, sy = by + 3.9; const a = th * D; const tip = [sx - Math.sin(a) * 6.5, sy - Math.cos(a) * 6.5, PALM[1] + 0.8]; st.path([-7, SEA - 0.5, PALM[1] + 4], tip, { up: 5 + th * 0.03, wig: 0.5, t, k: sm(t, 0.1, 0.7) }); au(t, [sx - Math.sin(a) * 2, sy - Math.cos(a) * 2 - 1, PALM[1] + 0.4], 0.9, 1.4, 3, 0.35);
      C(cam, t / d, [2.4, 9.6, 36], [2.8, 9.8, 34], [2.6, 9.6, 15], [2.6, 9.9, 15], 26); }; },
  // 27 — So you raise one giant wave, and sweep the kraken away.
  //   Blocking: (a) from behind you, high on the water hand: YOU throw both arms up and a wall of water rears beyond the far rail, right under the kraken's nose — its eyes go wide. (b) wide from the side: the wave rolls away toward the horizon with the kraken surfing helplessly on its crest, tentacles flailing.
  //   Camera: (a) high over your shoulder, lens 22; (b) high side wide, lens 22, tracking the wave.
  (S, cam) => { const E = ship(S, cam, SIDE); const K = krak(S); const Y = you(S, 'determined', [5, 13, 17], 180); const H = waterHand52(S); const W = wave52(S); const au = aura44(S, 60, BLUE); E.key(6, 16, 26, 14, 0xcfe8ff); kkey(E); E.snap(0.9);
    return (t, d) => { const [k, q] = seg(t, d, [0.42]); E.update(t); K.update(t); const by = 13 + Math.sin(t * 2) * 0.2; H.set([5, by, 17], 0.4, 1); place(Y, 5, by, 17, 180); Y.pose(ps(idle(t), hit([[0, { rUp: 30, lUp: 30 }], [0.5, { rUp: 150, lUp: 150, lean: -6 }], [d * 0.42, { rUp: 150, lUp: 150 }], [d * 0.42 + 0.3, { rFwd: 90, lFwd: 90, rUp: 10, lUp: 10, lean: 12 }]], t))); au(t, [5, by + 1, 17], 1, 2.6, 7, 0.45);
      face(Y, t, [[0, 'determined'], [d * 0.5, 'gleeful']]);
      if (k === 0) { const h = sm(t, 0.2, d * 0.42) * 25; W.set(-13.5, h, 0, t, 4.5); K.pose(gadd(gmix(KP.loom, KP.gasp, sm(t, 0.5, 0.9)), kidle(t))); wavy(K, t, { h: 14, r: 20 }); C(cam, q, [9, 21, 31], [8.4, 21.5, 29.5], [4.5, 11, -14], [4.5, 12, -16], 22); }
      else { const z = lerp(-14, -210, q * q * 0.6 + q * 0.4); const h = 25 + Math.sin(q * 3.14) * 5; W.set(z, h, 0, t, 9); K.root.position.set(KX, SEA + h * 0.5, z + 5); K.root.rotation.z = Math.sin(t * 5) * 0.35; K.root.rotation.x = -0.4; K.pose({ y: 0, mood: -1, mouth: 0.9, look: [Math.sin(t * 8), Math.cos(t * 8)] }); wavy(K, t, { h: 16, r: 18, wig: 2.6 });
        cam.far = 1600; C(cam, 0, [44, 15, z + 34], [44, 15, z + 34], [2, 12, z - 2], [2, 12, z - 2], 22); } }; },
  // 28 — You are Tidecaller. Water powers, unlocked!  (unlock card over y 0.24–0.50: sky; YOU low in frame)
  //   Blocking: hero low angle — YOU stand on the raised hand of water, arms spread, two ribbons of water spiralling up round you, blue motes everywhere; Nibs bounces beside you, cheering.
  //   Camera: low angle orbit, lens 22.
  (S, cam) => { const E = ship(S, cam, FRONT); const Y = you(S, 'cocky', [5, 8, 16], 0); const N = nibs(S, 'gleeful', [10.9, 8, 16.3], -15); const H = waterHand52(S); const wm = water52(); const s1 = chain52(S, 30, wm, { r0: 0.8, r1: 0.25, cast: false }), s2 = chain52(S, 30, wm, { r0: 0.8, r1: 0.25, cast: false }); const au = aura44(S, 90, BLUE), b = burst44(S, 60, BLUE); E.key(8, 9, 28, 14); E.snap(0.9);
    return (t, d) => { E.update(t); const by = 8 + Math.sin(t * 2) * 0.25; H.set([7.4, by, 16], 0.45, 1); place(Y, 5, by, 16, 0); place(N, 10.9, by, 16.3, -15); Y.pose(ps(idle(t), hit([[0, { rUp: 30, lUp: 30 }], [0.4, { rUp: 110, lUp: 110, nod: -8 }]], t))); face(Y, t, [[0, 'cocky'], [d * 0.5, 'beam']]); N.pose(ps(idle(t), cheer(t)));
      const a = t * 1.6; s1.path([-4, SEA, 24], [5 + Math.cos(a) * 4.5, by + 8 + Math.sin(t * 2), 16 + Math.sin(a) * 2.5], { up: 6, side: [-4, 0, 3], wig: 0.7, t, k: sm(t, 0, 0.6) }); s2.path([16, SEA, 22], [5 + Math.cos(a + 3.14) * 4.5, by + 6.5 + Math.cos(t * 2), 16 + Math.sin(a + 3.14) * 2.5], { up: 5, side: [5, 0, 3], wig: 0.7, t, k: sm(t, 0.1, 0.7), ph: 2 });
      au(t, [5, by, 16], 1, 3.2, 9, 0.5); b(t, [5, by + 5, 16], 0.4, { speed: 9, size: 0.7 }); C(cam, t / d, [7.6, by + 1.6, 26.2], [6.6, by + 1.6, 25.9], [5, by + 5.3, 16], [5, by + 5.5, 16], 22); }; },

  // ===== C · THROW THE TREASURE → GOLDHAND =====
  // 29 — If you picked C, you drag out the treasure.
  //   Blocking: YOU haul the captain's heavy chest backward out of the cabin door across the deck, heels digging in, a tentacle arching overhead. Camera: front 3/4 from the near side, tracking, lens 26.
  (S, cam) => { const E = ship(S, cam, SIDE); const K = krak(S); const Ch = chest52(S); const Y = you(S, 'exhausted', [14, 0, 0], 90); E.key(17, 6, 6, 12); kkey(E);
    return (t, d) => { E.update(t); K.pose(gadd(KP.loom, kidle(t))); K.update(t); hug(K, t, 1); const cx = lerp(19, 12.5, t / d) + Math.sin(t * 6) * 0.12; Ch.g.position.set(cx, 0, -0.4); place(Y, cx - 3.3, 0, -0.4, 90);
      const w = walk(t, 1.0, 26); Y.pose(ps({ rLeg: -w.rLeg, lLeg: -w.lLeg, bob: w.bob || 0 }, { lean: -16, rFwd: 62, lFwd: 62, nod: 8 })); face(Y, t, [[0, 'exhausted'], [d * 0.6, 'furious']]);
      C(cam, t / d, [24.6, 5.4, 3.8], [23.8, 5.2, 3.4], [cx - 2, 2.8, -0.4], [cx - 2, 3.0, -0.4], 26); }; },
  // 30 — You throw it a handful of gold.
  //   Blocking: the chest stands open and glowing; YOU wind up and fling a double handful of coins in a glittering arc over the far rail at the kraken, which leans in to look. Camera: behind-left of you toward the kraken, lens 24.
  (S, cam) => { const E = ship(S, cam, SIDE); const K = krak(S); const Ch = chest52(S); Ch.g.position.set(12.6, 0, -0.4); Ch.g.rotation.y = -0.4; Ch.open(1); Ch.glow(1); const Y = you(S, 'sly', [8.5, 0, 1], 189); const coins = [...Array(14)].map(() => coin52(S, 0.26)); E.key(9, 5, 8, 12); kkey(E); const th = 0.7;
    return (t, d) => { E.update(t); K.pose(gadd(gmix(KP.loom, KP.peer, sm(t, 0.6, 1.3)), kidle(t))); K.update(t); hug(K, t, 1);
      Y.pose(ps(idle(t), hit([[0, { rFwd: 30, lFwd: 30, lean: 6 }], [th - 0.25, { rFwd: -30, lFwd: -30, lean: -14, rUp: 20, lUp: 20 }], [th, { rFwd: 130, lFwd: 130, rUp: 24, lUp: 24, lean: 16 }], [th + 0.5, { rFwd: 100, lFwd: 100, rUp: 30, lUp: 30, lean: 8 }]], t))); face(Y, t, [[0, 'sly'], [th, 'yell'], [th + 0.5, 'eager']]);
      coins.forEach((c, i) => { const u = (t - th) / (0.95 + (i % 4) * 0.08); c.visible = u >= 0 && u < 1; if (!c.visible) return; const e = [KX - 3 + (i % 5) * 1.6, 9 + (i % 3) * 1.5, KZ + 9]; c.position.set(lerp(8.3, e[0], u), lerp(5, e[1], u) + Math.sin(u * Math.PI) * (6 + (i % 4)), lerp(-0.6, e[2], u)); c.rotation.set(t * 14 + i, t * 9, i); });
      C(cam, t / d, [11, 5.2, 10.4], [10.6, 5.3, 9.4], [7, 6.4, -8], [6.8, 6.9, -9], 22); }; },
  // 31 — It sniffs it. It hates it. It throws it back.
  //   Blocking: (a) on its face: one tentacle tip holds a single coin up to its eyes; it goes cross-eyed and sniffs (the body puffs twice). (b) it recoils — mouth open, eyes squeezed, shaking its head. (c) on deck: the coins come raining back; YOU duck with your arms over your head as they bounce off the planks.
  //   Camera: (a)(b) on the face from above the deck, lens 28; (c) high front medium on you, lens 28.
  (S, cam) => { const E = ship(S, cam, SIDE); const K = krak(S); const c1 = coin52(S, 0.7); const Y = you(S, 'eager', [8.5, 0, 1], 0); const coins = [...Array(16)].map(() => coin52(S, 0.26)); E.key(9, 6, 10, 12); kkey(E);
    return (t, d) => { const [k, q] = seg(t, d, [0.33, 0.62]); E.update(t); K.update(t); const sn = k === 0 ? Math.max(0, Math.sin(q * 12.6)) : 0; const yk = k >= 1 ? sm(t, d * 0.33, d * 0.33 + 0.25) : 0;
      K.pose(gadd(gmix(gadd(KP.peer, { look: [0.5, -0.5], squash: -sn * 0.06, tilt: sn * 2 }), gadd(KP.yuck, { turn: Math.sin(t * 22) * 9, lid: 0.7 }), yk), kidle(t))); hug(K, t, 1, { skip: [3] }); const hp = K.headPos();
      const hold = [hp.x + 1.5, hp.y - 2.4, hp.z + 4.2], away = [KX + 19, 20, KZ + 12]; const tip = lv(hold, away, sm(t, d * 0.33 + 0.1, d * 0.33 + 0.4)); K.arm(3, { t, to: tip, up: 6, side: [7, 0, 4], wig: 0.3 }); c1.visible = yk < 0.6; c1.position.set(tip[0] - 0.3, tip[1] + 0.9, tip[2] + 0.4); c1.rotation.set(Math.PI / 2, 0, t * 2);
      const t3 = t - d * 0.62; coins.forEach((c, i) => { const u = t3 - (i % 5) * 0.09; c.visible = k === 2 && u > 0; if (!c.visible) return; const x = 8.5 + Math.cos(i * 2.4) * (1.6 + (i % 4) * 0.9), z = 1 + Math.sin(i * 2.4) * (1.3 + (i % 3) * 0.8) + 1.2; const fall = 13 - 30 * u * u; const y = fall > 0.1 ? fall : 0.1 + Math.abs(Math.sin((u - 0.66) * 9)) * Math.max(0, 1.2 - (u - 0.66) * 2); c.position.set(x, y, z); c.rotation.set(u * 12 + i, u * 8, i); });
      Y.pose(ps(idle(t), k === 2 ? hit([[d * 0.62, { nod: -20 }], [d * 0.62 + 0.3, { rUp: 150, lUp: 150, rFwd: 30, lFwd: 30, nod: 24, lean: 12 }]], t) : { nod: -20 }, k === 2 ? trem(t, 1.4) : {})); face(Y, t, [[0, 'eager'], [d * 0.62, 'gasp'], [d * 0.62 + 0.35, 'wince']]);
      if (k < 2) kcam(cam, k ? 1 : q, K, k ? 26 : 30); else C(cam, q, [11.8, 6.2, 7.7], [11.4, 6.0, 7.1], [8.5, 3.2, 1.4], [8.5, 3.4, 1.4], 26); }; },
  // 32 — One strange coin sticks to your hand, and glows.
  //   Blocking: close-up: YOU straighten up with one coin stuck flat to your palm; you shake your hand hard — it won't come off — then it lights up and the glow climbs your fingers. Confused → frazzled → "ooh".
  //   Camera: front close-up including the raised hand, lens 32, slow push.
  (S, cam) => { const E = ship(S, cam, SIDE); const Y = you(S, 'confused', [8.5, 0, 1], 0); const c = coin52(S, 0.34); const gl = glow44(GOLD, 2.2, 0); S.add(gl); const au = aura44(S, 40, GOLD); const L = E.key(6, 4.5, 3, 0, 0xffc850, 14); E.key(9, 6, 10, 12);
    return (t, d) => { E.update(t); const g = sm(t, d * 0.5, d * 0.85); const shk = (1 - sm(t, d * 0.42, d * 0.52)) * sm(t, 0.3, 0.5);
      Y.pose(ps(idle(t), { rFwd: 60 + Math.sin(t * 34) * 16 * shk, rUp: 50 + Math.cos(t * 31) * 10 * shk, turn: -30, nod: 4, lUp: 14 })); face(Y, t, [[0, 'confused'], [0.4, 'frazzled'], [d * 0.55, 'ooh'], [d * 0.85, 'sparkle']]);
      const p = pinky(Y, 'R'); c.position.set(p.x, p.y, p.z + 0.12); c.rotation.set(Math.PI / 2, 0, 0); gl.position.set(p.x, p.y, p.z + 0.3); gl.material.opacity = g * 0.85; gl.scale.setScalar(1.0 + g * 0.9 + Math.sin(t * 9) * 0.1); L.intensity = g * 12; au(t, [p.x, p.y - 0.6, p.z], g, 0.9, 2.4, 0.3);
      { const h = hd(Y); const p2 = sm(t, 0, d); C(cam, p2, [h[0] - 2.2, h[1], h[2] + 9.6], [h[0] - 2.0, h[1], h[2] + 8.6], [h[0] - 1.3, h[1] - 0.6, h[2]], [h[0] - 1.3, h[1] - 0.6, h[2]], 30); } }; },
  // 33 — You poke a tentacle. It turns to solid gold.
  //   Blocking: (a) side-on: a tentacle tip snakes over the far rail and hovers in front of YOU; you reach out one glowing finger and poke it — ding. (b) wide: gold races from the tip down the whole tentacle to the kraken's body, glittering; the kraken stares at it, eyes huge.
  //   Camera: (a) profile medium, lens 28; (b) high wide from the near bow side, lens 24.
  (S, cam) => { const E = ship(S, cam, SIDE); const K = krak(S); const Y = you(S, 'sly', [8.5, 0, 1], 165); const gl = glow44(GOLD, 0.9, 0.55); S.add(gl); const b = burst44(S, 40, GOLD), au = aura44(S, 60, GOLD); E.key(11, 5, 4, 12); kkey(E); const pk = 0.75;
    return (t, d) => { const [k, q] = seg(t, d, [0.42]); E.update(t); K.update(t); const gk = t < pk ? 0 : 0.22 * sm(t, pk, d * 0.42) + 0.8 * sm(t, d * 0.42, d * 0.42 + 1.1); K.gold(3, gk);
      K.pose(gadd(gmix(KP.peer, { y: 9, tilt: 2, mood: -0.6, mouth: 0.6, look: [0.7, 0.1], spark: 0.4 }, sm(t, d * 0.42 + 0.3, d * 0.42 + 1.0)), kidle(t))); hug(K, t, 1, { skip: [1, 3] }); K.arm(1, { t, to: [KX + 14, 10 + Math.sin(t) * 3, KZ + 14], up: 10, wig: 1.4 });
      const tip = [9.3 + Math.sin(t * 2.2) * 0.15, 3.5 + Math.sin(t * 3) * 0.15, -2.4]; K.arm(3, { t, to: tip, up: 13, side: [3, 0, 5], wig: 0.25 });
      Y.pose(ps(idle(t), hit([[0, { rFwd: 30 }], [pk - 0.2, { rFwd: 60, lean: -4 }], [pk, { rFwd: 92, lean: 8 }], [pk + 0.5, { rFwd: 70, lean: -8, lUp: 40, rUp: 30 }]], t))); face(Y, t, [[0, 'sly'], [pk + 0.1, 'whoa'], [d * 0.6, 'gleeful']]);
      const p = pinky(Y, 'R'); gl.position.set(p.x, p.y, p.z); gl.scale.setScalar(0.9 + Math.sin(t * 9) * 0.1); b(t, tip, pk, { speed: 6, size: 0.5 }); const mid = K.arms[3].at(1 - gk); au(t, [mid.x, mid.y - 1, mid.z], gk > 0.02 && gk < 0.98 ? 1 : 0, 2, 4, 0.4);
      if (k === 0) C(cam, q, [17.6, 4.2, 1.4], [16.9, 4.2, 1.2], [8.8, 3.8, -0.3], [8.8, 3.9, -0.4], 26); else C(cam, q, [17, 15, 15], [18, 16, 16], [1, 8, -10], [2, 9, -12], 24); }; },
  // 34 — The kraken loves it. It swims off to show everyone.
  //   Blocking: (a) on its face: the kraken holds the golden tentacle up and turns it in the light — sparkle eyes, blushing, a happy wiggle. (b) sunset wide from the far rail: it swims away toward Skull Rock holding the gold tentacle high like a trophy, waving it at the gulls; YOU wave from the rail.
  //   Camera: (a) from above the deck, lens 28; (b) low behind you, lens 26.
  (S, cam) => { const E = ship(S, cam, BACK); const K = krak(S); const Y = you(S, 'happy', [10.5, 0, -6.2], 180); const rg = ring52(S); E.key(11, 5, 0, 12); kkey(E, 16); K.gold(3, 1);
    return (t, d) => { const [k, q] = seg(t, d, [0.45]); E.update(t); K.update(t); K.gold(3, 1);
      if (k === 0) { K.pose(gadd(KP.love, { roll: Math.sin(t * 6) * 5, squash: Math.sin(t * 12) * 0.03, look: [0.5, 0.4] }, kidle(t))); wavy(K, t, { skip: [3], h: 12, r: 19 }); const hp = K.headPos(); K.arm(3, { t, to: [hp.x + 8 + Math.sin(t * 3) * 0.8, hp.y + 3.5 + Math.cos(t * 3) * 0.6, hp.z + 5], up: 5, side: [9, 0, 5], wig: 0.4 }); kcam(cam, q, K); }
      else { const z = lerp(-40, -95, q), x = lerp(2, -16, q); K.root.position.set(x, SEA, z); K.root.rotation.y = Math.PI + 0.3; K.pose(gadd(KP.love, { y: 3 + Math.abs(Math.sin(t * 4)) * 1.5 })); trail(K, t, [-0.3, 0, -1], { skip: [3], len: 14, spread: 9 }); K.arm(3, { t, to: [x + Math.sin(t * 4) * 6, 34, z], up: 4, wig: 0.6 }); rg(t % 1.5, 0, [x, z + 10], 18, 1.5);
        Y.pose(ps(idle(t), { rUp: 150 + Math.sin(t * 8) * 16, nod: -8 })); C(cam, q, [14, 4.0, 3.5], [13.5, 4.3, 2.5], [4, 9, -50], [0, 11, -60], 26); }
      face(Y, t, [[0, 'happy']]); }; },
  // 35 — You are Goldhand. Golden touch, unlocked!  (unlock card over y 0.24–0.50: sky and rigging; YOU low in frame)
  //   Blocking: hero low angle — YOU raise your glowing gold hand, then tap the old mop in your other hand: it turns to solid gold from the handle down. Gold motes; the crew gawp.
  //   Camera: low angle, slow orbit, lens 22.
  (S, cam) => { const E = ship(S, cam, FRONT); const Y = you(S, 'sly', HERO, 0); const M = mop52(S); const gild = gilder(M.g); const gl = glow44(GOLD, 2.4, 0.85); S.add(gl); const au = aura44(S, 90, GOLD), b = burst44(S, 60, GOLD), b2 = burst44(S, 40, GOLD); const H1 = hand(S, 0, 'gasp', [14.6, 0, 1.5], -30); E.key(9.5, 4, 13, 12); const tap = 1.5;
    return (t, d) => { E.update(t); Y.pose(ps(idle(t), hit([[0, { rUp: 40 }], [0.4, { rUp: 150, nod: -10 }], [tap - 0.3, { rUp: 150, nod: -10 }], [tap, { rUp: -30, rFwd: 40, nod: 6, turn: 30 }], [tap + 0.6, { rUp: 60, rFwd: 20, lUp: 60 }]], t), { lUp: 24 })); face(Y, t, [[0, 'sly'], [tap, 'ooh'], [tap + 0.5, 'beam']]);
      const pl = pinky(Y, 'L'); M.g.position.set(pl.x, pl.y + 2.2 + sm(t, tap + 0.3, tap + 0.7) * 1.4, pl.z + 0.3); M.g.rotation.set(0, 0, 0); gild(t > tap); const p = pinky(Y, 'R'); gl.position.set(p.x, p.y, p.z + 0.2); gl.scale.setScalar(1.8 + Math.sin(t * 9) * 0.25);
      H1.pose(ps(idle(t), t > tap ? cheer(t) : { rFwd: 125, lFwd: 125 })); face(H1, t, [[0, 'gasp'], [tap + 0.3, 'gleeful']]); au(t, [HERO[0], 0.6, HERO[2]], 1, 3.2, 9, 0.5); b(t, [HERO[0], 6.5, HERO[2]], 0.4, { speed: 9, size: 0.7 }); b2(t, [pl.x, pl.y + 1, pl.z], tap, { speed: 6, size: 0.5 });
      C(cam, t / d, [HERO[0] + 2.6, 1.6, HERO[2] + 10.2], [HERO[0] + 1.6, 1.6, HERO[2] + 9.9], [HERO[0], 5.3, HERO[2]], [HERO[0], 5.5, HERO[2]], 22); }; },

  // ===== D · HIDE IN A BARREL → MORPH =====
  // 36 — If you picked D, you jump into a barrel.
  //   Blocking: YOU sprint the last steps to the big open barrel and vault in feet first, arms up, dropping out of sight to the eyebrows. Camera: front 3/4 low, lens 26.
  (S, cam) => { const E = ship(S, cam, SIDE); const K = krak(S); const B = dbarrel(S); const Y = you(S, 'terror', [-6.5, 0, 4], -90); E.key(-9, 5, 12, 12); kkey(E); const jp = 0.6;
    return (t, d) => { E.update(t); K.pose(gadd(KP.roar, kidle(t))); K.update(t); hug(K, t, 1); const j = sm(t, jp, jp + 0.55); const x = t < jp ? lerp(-6.5, BRL[0] + 3.6, t / jp) : lerp(BRL[0] + 3.6, BRL[0], j); const y = t < jp ? 0 : lerp(0, -2.1, j) + Math.sin(j * Math.PI) * 4.6;
      place(Y, x, y, BRL[2], lerp(-90, 0, sm(t, jp + 0.3, jp + 0.6))); Y.pose(t < jp ? flee(t, 1.4) : { rUp: 150, lUp: 150, rLeg: 10, lLeg: 10 }); face(Y, t, [[0, 'terror'], [jp, 'bigmouth']]);
      C(cam, t / d, [-10.2, 3.0, 15.5], [-10.6, 3.2, 14.8], [-11, 3.4, 4], [-11.6, 3.5, 4], 22); }; },
  // 37 — You shut the lid, and wish you were anything else.
  //   Blocking: (a) outside: your eyes peek over the rim, both hands reach out, grab the lid and pull it down on top — clunk. (b) inside the dark barrel: YOU huddled, knees up, eyes screwed shut, striped by light through the staves… and a green glow starts to gather round you.
  //   Camera: (a) high 3/4, lens 30; (b) inside, close, lens 24, slow push.
  (S, cam) => { const E = ship(S, cam, SIDE); const B = dbarrel(S); const Y = you(S, 'nervous', [BRL[0], -2.1, BRL[2]], 0); E.key(-9, 6, 12, 12);
    const G = new THREE.Group(); G.position.set(400, 0, 0); S.add(G); const In = barrelIn52(G); const Y2 = you(S, 'wince', [400, -1.5, -1.2], 0); const au = aura44(S, 60, GREEN); const bg0 = S.background, fog0 = S.fog; const dark = new THREE.Color(0x0c0806); const outs = []; S.traverse(o => { if (o.isLight) { let p = o, inG = false; while (p) { if (p === G) inG = true; p = p.parent; } outs.push([o, o.intensity, inG]); } }); S.userData.creep = 0.5;
    return (t, d) => { const [k, q] = seg(t, d, [0.4]); S.background = k ? dark : bg0; S.fog = k ? null : fog0; E.update(t); In.update(t); outs.forEach(([o, i0, inG]) => { o.intensity = (k ? inG : !inG) ? i0 : 0; }); const c = sm(t, 0.35, d * 0.4 - 0.1);
      place(Y, BRL[0], lerp(-1.5, -2.5, c), BRL[2], 0); Y.pose({ rUp: lerp(120, 60, c), lUp: lerp(120, 60, c), rFwd: 20, lFwd: 20, nod: -6 }); face(Y, t, [[0, 'nervous']]); B.lid.position.set(lerp(-2.35, 0, sm(t, 0.1, 0.5)), lerp(1.3, lerp(4.7, 3.36, c), sm(t, 0.1, 0.5)), lerp(0.5, 0, sm(t, 0.1, 0.5))); B.lid.rotation.z = lerp(1.25, 0, sm(t, 0.1, 0.45));
      const gk = k ? sm(q, 0.45, 1) : 0; In.glow(gk); Y2.pose(ps(HUDDLE, trem(t, 1.5), { nod: -gk * 30 })); face(Y2, t, [[0, 'wince'], [d * 0.4 + d * 0.6 * 0.7, 'ooh']]); au(t, [400, 0.2, -1.2], gk, 2.2, 5, 0.3);
      if (k === 0) C(cam, q, [-8.6, 5.6, 11.5], [-9.4, 5.4, 10.6], [-13, 3.4, 4], [-13, 3.5, 4], 30); else C(cam, q, [401.0, 3.3, 4.3], [400.8, 3.3, 3.9], [400, 2.7, -0.8], [400, 2.75, -0.8], 24); }; },
  // 38 — The kraken lifts the barrel, and peeks inside.
  //   Blocking: (a) wide: the tentacle arched over the deck uncurls, wraps the barrel and whisks it up over the far rail. (b) at its face: it holds the barrel up to one enormous eye, flicks the lid off with another tentacle tip, and peers in.
  //   Camera: (a) low wide from the near side, lens 24, tilting up with the barrel; (b) close on the eye + barrel, lens 30.
  (S, cam) => { const E = ship(S, cam, SIDE); const K = krak(S); const B = dbarrel(S); B.lid.rotation.set(0, 0, 0); E.key(-8, 6, 12, 12); kkey(E); const HOLD = [9.5, 12.6, -15.5];
    return (t, d) => { const [k, q] = seg(t, d, [0.5]); E.update(t); K.update(t); const up = sm(t, 0.5, d * 0.5 + 0.5); const tb = t - d * 0.5; const bp = lv([BRL[0], 0, BRL[2]], HOLD, up); bp[1] += Math.sin(up * Math.PI) * 9; B.g.position.set(...bp); B.g.rotation.x = -sm(tb, 0.3, 0.9) * 1.9; B.g.rotation.z = Math.sin(t * 5) * 0.08 * up;
      const lidOff = sm(tb, 0.7, 1.05); B.lid.position.set(lidOff * 1.6, 3.36 + lidOff * 1.8, -lidOff * 0.4); B.lid.rotation.z = -lidOff * 0.8;
      K.pose(gadd(gmix(KP.loom, { y: 9, tilt: 6, mood: 0.1, mouth: 0.1, look: [0.8, 0.1] }, sm(t, 0.8, d * 0.5 + 0.4)), kidle(t))); hug(K, t, 1, { skip: [0, 3] });
      K.arm(0, { t, from: [-13.5, SEA - 1, -13], to: [bp[0] - 1.6, bp[1] + 1.7, bp[2] + 0.9], up: lerp(27, 8, up), side: [lerp(0, -8, up), 0, 0], wig: 0.3 }); const lw = B.lid.getWorldPosition(V(0, 0, 0)); K.arm(3, { t, to: lv([KX + 16, 22, KZ + 8], [lw.x + 0.9, lw.y + 0.6, lw.z + 0.6], sm(tb, 0.4, 0.75)), up: 7, side: [6, 0, 3], wig: 0.4 });
      if (k === 0) C(cam, q, [-4, 3.2, 15.5], [-3, 3.6, 15], [bp[0] + 2, Math.max(3, bp[1] * 0.7 + 1), bp[2] * 0.6], [bp[0] + 2, Math.max(3, bp[1] * 0.7 + 2), bp[2] * 0.6], 24); else C(cam, q, [13.5, 13.4, -2.5], [13, 13.4, -4], [7.4, 12.2, -17], [7.2, 12.3, -17.5], 30); }; },
  // 39 — It sees a baby kraken, wearing your bandana.
  //   Blocking: the kraken's point of view straight down into the barrel: on the bottom sits a tiny round baby kraken in a red bandana, blinking up with huge shiny eyes and waving two little tentacles.
  //   Camera: top-down into the barrel, lens 30, slow push-in.
  (S, cam) => { const E = ship(S, cam, SIDE); const B = dbarrel(S, [9.5, 12.6, -15.5]); B.lid.visible = false; const Kb = kraken52(S, { s: 0.085, bandana: true, name: 'baby' }); Kb.root.position.set(9.5, 13.0, -15.5); const L = E.key(9.5, 18, -14.5, 6, 0xfff0d8, 12); const au = aura44(S, 30, GREEN);
    return (t, d) => { E.update(t); Kb.update(t); Kb.pose({ tilt: -22, mood: -1, blush: 1, spark: 0.8, look: [0, 0.7], mouth: 0.25 + Math.max(0, Math.sin(t * 6)) * 0.2, roll: Math.sin(t * 4) * 6, squash: Math.sin(t * 8) * 0.03 });
      for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + 0.39; const wv = i === 1 || i === 2 ? 1 : 0; Kb.arm(i, { t, to: [9.5 + Math.cos(a) * (1.15 + wv * 0.1), 13.15 + wv * (1.1 + Math.sin(t * 9 + i) * 0.3), -15.5 + Math.sin(a) * 1.15], up: 0.35, wig: 0.06 }); }
      au(t, [9.5, 13.1, -15.5], 0.7, 1.2, 2, 0.14); C(cam, t / d, [9.9, 21.5, -13.6], [9.8, 20.3, -13.9], [9.5, 13.6, -15.5], [9.5, 13.6, -15.5], 30); }; },
  // 40 — You look down. Tentacles! You can turn into anything.
  //   Blocking: inside the barrel: (a) the baby kraken looks down, lifts two tentacles in front of its own face and gasps; (b) poof — green burst — it's YOU again, staring at your hands; (c) poof — baby kraken again, sparkle eyes, a happy wiggle.
  //   Camera: inside, front close, lens 26; a small push on each poof.
  (S, cam) => { const In = barrelIn52(S); const Kb = kraken52(S, { s: 0.1, bandana: true, name: 'baby' }); Kb.root.position.set(0, 0.2, -0.3); const Y = you(S, 'whoa', [0, -1.5, -0.8], 0); const b1 = burst44(S, 50, GREEN), b2 = burst44(S, 50, GREEN), au = aura44(S, 50, GREEN); S.userData.creep = 0;
    return (t, d) => { const [k, q] = seg(t, d, [0.36, 0.72]); In.update(t); In.glow(0.5 + 0.3 * Math.sin(t * 5)); const isK = k !== 1; Kb.root.visible = isK; Y.root.visible = !isK; Kb.update(t);
      const lift = k === 0 ? sm(t, 0.5, 0.9) : 1; Kb.pose(k === 0 ? { tilt: 8, mood: -0.4, look: [0, -0.9 + lift * 0.3], mouth: sm(t, 0.9, 1.1) * 0.9, blush: 0.6 } : { tilt: -4, mood: -1, spark: 1, blush: 1, mouth: 0.5, roll: Math.sin(t * 9) * 8, squash: Math.sin(t * 14) * 0.05 });
      for (let i = 0; i < 8; i++) { if (!isK) { Kb.hide(i); continue; } const a = i / 8 * 6.283 + 0.39; const fr = i === 0 || i === 1; const wv = k === 2 ? 1 : 0; Kb.arm(i, { t, to: fr ? [(i ? -1 : 1) * 0.55, 0.3 + lift * (0.9 + Math.sin(t * 8 + i) * 0.12) + wv * 0.7, 1.05 - wv * 0.3] : [Math.cos(a) * (1.5 + wv * 0.3), 0.3 + wv * (0.9 + Math.sin(t * 9 + i) * 0.3), Math.sin(a) * 1.5 - 0.3], up: 0.4, wig: 0.07 }); }
      Y.pose(ps(SIT, { rFwd: 74, lFwd: 74, rUp: 16, lUp: 16, nod: 22 - sm(q, 0.5, 0.8) * 26 }, trem(t, 0.5))); face(Y, t, [[0, 'whoa'], [d * 0.36 + d * 0.36 * 0.55, 'gleeful']]);
      b1(t, [0, 1.6, 0.4], d * 0.36, { speed: 6, size: 0.6, life: 0.6 }); b2(t, [0, 1.6, 0.4], d * 0.72, { speed: 6, size: 0.6, life: 0.6 }); au(t, [0, 0.2, -0.4], 0.8, 2.4, 5, 0.25);
      if (isK) C(cam, q, [0.5, 1.75, 4.4], [0.4, 1.65, 4.1], [0, 1.15, -0.3], [0, 1.15, -0.3], 26); else C(cam, q, [0.9, 3.5, 4.4], [0.7, 3.4, 4.0], [0, 2.9, -0.8], [0, 2.9, -0.8], 26); }; },
  // 41 — It gasps, pats your head, and tiptoes away.
  //   Blocking: (a) on its face: the kraken gasps — huge soft eyes, a tentacle tip over its mouth, blushing. (b) on deck: the barrel is back; the baby kraken peeks out of it while a giant tentacle tip pats its head, very gently, and another sets Nibs down beside it. (c) wide: the kraken backs away from the ship on tiptoe, one tentacle to its lips, sinking lower and lower.
  //   Camera: (a) from above the deck, lens 28; (b) front medium, lens 28; (c) high from the deck, lens 24.
  (S, cam) => { const E = ship(S, cam, SIDE); const K = krak(S); const B = dbarrel(S); B.lid.visible = false; const Kb = kraken52(S, { s: 0.11, bandana: true, name: 'baby' }); Kb.root.position.set(BRL[0], 2.6, BRL[2]); const N = nibs(S, 'stunned', [-8.4, 0, 5.4], 0); E.key(-9, 6, 13, 12); kkey(E);
    return (t, d) => { const [k, q] = seg(t, d, [0.3, 0.64]); E.update(t); K.update(t); Kb.update(t); const tc = t - d * 0.64; const away = k === 2 ? q : 0; K.root.position.z = KZ - away * 30;
      K.pose(gadd(k === 0 ? gmix(gadd(KP.peer, { look: [0.8, 0.1] }), KP.gasp, sm(q, 0.1, 0.35)) : k === 1 ? gadd(KP.shy, { y: 4, look: [-0.7, -0.5] }) : gadd(KP.shy, { y: 3 - away * 7 + Math.abs(Math.sin(t * 7)) * 1.6, look: [0, -0.2] }), kidle(t, 0.5)));
      const mp = K.mouthPos(); if (k === 1) { hug(K, t, 0.5, { skip: [0, 2, 3] }); const pat = Math.abs(Math.sin(q * 9.4)); K.arm(0, { t, from: [-13.5, SEA - 1, -13], to: [BRL[0] + 0.3, 5.25 + pat * 1.1, BRL[2] + 0.2], up: 22, wig: 0.15 }); K.arm(2, { t, to: [-8.0, lerp(5.4, 16, sm(q, 0.25, 0.9)), 4.0], up: 14, side: [-6, 0, 4], wig: 0.4 }); K.arm(3, { t, to: [mp.x + 1.4, mp.y + 0.3, mp.z + 1.8], up: 4, side: [6, 0, 5], wig: 0.2 }); }
      else { wavy(K, t, { skip: [3], h: k === 0 ? 14 : 5, r: k === 0 ? 20 : 15, wig: k === 0 ? 1.4 : 0.6, sw: k === 0 ? 1 : 0.3 }); K.arm(3, { t, to: [mp.x + 1.4, mp.y + 0.3, mp.z + 1.8], up: 4, side: [6, 0, 5], wig: 0.2 }); }
      Kb.pose({ mood: -1, blush: 1, spark: 0.7, look: [0.2, 0.6], mouth: 0.3, squash: k === 1 ? Math.abs(Math.sin(q * 9.4)) * 0.07 : 0 }); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + 0.39; Kb.arm(i, { t, to: [BRL[0] + Math.cos(a) * 1.45, 2.5, BRL[2] + Math.sin(a) * 1.45], up: 0.3, wig: 0.05 }); }
      place(N, -8.4, k === 1 ? lerp(2.6, 0, sm(q, 0.05, 0.3)) : 0, 5.4, -30); N.pose(ps(idle(t), k === 1 && q < 0.3 ? { rUp: 60, lUp: 60 } : { turn: -40 })); face(N, t, [[0, 'stunned'], [d * 0.5, 'confused']]);
      if (k === 0) kcam(cam, q, K); else if (k === 1) C(cam, q, [-7.5, 4.6, 16.5], [-8.2, 4.6, 15.4], [-10.9, 3.9, 4.6], [-10.9, 4.1, 4.6], 28); else C(cam, q, [11, 12, 7], [10, 12.5, 5.5], [4, 6, -36], [4, 5, -44], 24); }; },
  // 42 — You are Morph. Shapeshifting, unlocked!  (unlock card over y 0.24–0.50: sky and rigging; YOU low in frame)
  //   Blocking: hero low angle — the baby kraken sits on the barrel rim; poof, a green burst, and it's YOU standing in the barrel with both fists in the air, green motes swirling; Nibs jumps up and down beside it.
  //   Camera: low angle, slow orbit, lens 22.
  (S, cam) => { const E = ship(S, cam, FRONT); const B = dbarrel(S); B.lid.visible = false; const Kb = kraken52(S, { s: 0.11, bandana: true, name: 'baby' }); Kb.root.position.set(BRL[0], 2.9, BRL[2]); const Y = you(S, 'beam', [BRL[0], 1.0, BRL[2]], 0); const N = nibs(S, 'gleeful', [-7.4, 0, 5.4], -25); const au = aura44(S, 90, GREEN), b = burst44(S, 70, GREEN); E.key(-11, 4, 14, 12); const pf = 0.55;
    return (t, d) => { E.update(t); Kb.update(t); const isK = t < pf; Kb.root.visible = isK; Y.root.visible = !isK; Kb.pose({ mood: -1, blush: 1, spark: 1, mouth: 0.5, roll: Math.sin(t * 9) * 8 }); for (let i = 0; i < 8; i++) { if (!isK) { Kb.hide(i); continue; } const a = i / 8 * 6.283 + 0.39; Kb.arm(i, { t, to: [BRL[0] + Math.cos(a) * 1.7, 3.6 + Math.sin(t * 9 + i) * 0.4, BRL[2] + Math.sin(a) * 1.7], up: 0.4, wig: 0.06 }); }
      Y.pose(ps(idle(t), hit([[pf, { rUp: 40, lUp: 40 }], [pf + 0.3, { rUp: 150, lUp: 150, nod: -10 }]], t), { bob: Math.abs(Math.sin(t * 5)) * 0.1 })); face(Y, t, [[0, 'beam'], [d * 0.6, 'cocky']]); N.pose(ps(idle(t), cheer(t)));
      au(t, [BRL[0], 2.6, BRL[2]], 1, 3.0, 8, 0.5); b(t, [BRL[0], 5, BRL[2]], pf, { speed: 10, size: 0.8 }); C(cam, t / d, [-10.4, 2.4, 14.2], [-11.2, 2.4, 13.9], [-13, 6.3, 4], [-13, 6.5, 4], 22); }; },

  // 43 — So, which pirate did you get?
  //   Blocking: YOU back on the calm sunny deck (as in line 2), the four orbs circling, you point at us; Nibs waves beside you. Camera: front medium, lens 30.
  (S, cam) => { const E = ship(S, cam, FRONT); const Y = you(S, 'smug', HERO, -8); const N = nibs(S, 'happy', [12.6, 0, 4.2], -20); const O = orbs(S); E.key(9, 6, 12, 8);
    return (t, d) => { E.update(t); Y.pose(ps(idle(t), hit([[0, {}], [0.4, { rFwd: 92, rUp: -6 }]], t))); face(Y, t, [[0, 'smug'], [d * 0.5, 'wink']]); N.pose(ps(idle(t), { rUp: 150 + Math.sin(t * 9) * 16 })); O(t + 1, [HERO[0], 5.3, HERO[2]], 2.5, 1, 3);
      C(cam, t / d, [7.2, 5.2, 16.5], [7.5, 5.1, 15.1], [8.6, 5.7, 3.5], [8.6, 5.9, 3.5], 30); }; },
];
