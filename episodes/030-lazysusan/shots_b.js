// Episode 030 (My House Threw Me in the Lake) — lines 32–60: the sniff, the crumb, the throw (= the hook), the chimney, the lonely night, the footprint, the deal, and Susan's own wish.
import * as THREE from 'three';
import { POSES, idle, walk, D, camPath, seg, hit, track, talk, lookAt, anticipate, pinky, box, std, sitOn, sitGround, SIT,
  loonLake30, susanCabin30, LAKE30, heron30, mop30, armchair30, pizza30, boots30, footprint30, splash30, stink30 } from '../../engine/kit.js';
import { bruno, pearl, tourA, tourB, BRUNO, BRUNO_SUIT, BRUNO_BOOTS, BRUNO_TIE, ps, ramp, sm, lerp, place, faceCam, hd, allow, hold, hn, shake, arc, look, go, two, lie, FLAIL, clamp01 } from './common.js';
import { lake, gaze, burst, seat, mopAt, CH } from './shots_a.js';

const cl = (x, a = -1, b = 1) => Math.max(a, Math.min(b, x));
const KNOB = [0.78, 1.55, -5.68];
// Susan at night, lights out, sad
const sadSusan = (SU, t, o = {}) => { SU.update(t, { sparkle: 0.25, ...o }); SU.lit(0); SU.brow(1); };
const canOf = (S, col = 0xd8362e) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.46, 10), std({ color: col, metalness: 0.4, roughness: 0.4 })); S.add(c); return c; };

export const SHOTS_B = [
  // 32 "She sniffed me. Up, and down."
  //   Blocking: Bruno in his suit on her deck, rigid, facing us; Susan looms behind him, tips forward twice (sniff, sniff) with her lantern nose over his head, pupils travelling up him and then down. His eyes follow her the other way; sweat flies.
  //   Camera: from the pier, off to the right, push in.
  (S, cam) => { const E = lake(S, 'day', { ribbon: true }); const SU = E.susan; const B = bruno(S, 'nervous', [0.5, 0, -3.3], 22, BRUNO_SUIT); const sw = burst(S, 6, 0x9ad8f0, 0.07);
    return (t, dur) => { E.update(t); const sn = Math.max(0, Math.sin(t * 9)) * (t < dur * 0.8 ? 1 : 0); SU.update(t, { tilt: 0.05 + sn * 0.035, sparkle: 1 }); SU.rest(t); SU.eyes(0.55); SU.brow(-0.5); const dy = lerp(0.7, -1, sm(t, dur * 0.1, dur * 0.5)) + sm(t, dur * 0.55, dur * 0.95) * 1.2; SU.look(0.1, dy);
      B.setFace(t > dur * 0.6 ? 'fakesmile' : 'nervous'); B.pose(ps(idle(t, 0.5), { rUp: -4, lUp: -4, nod: -dy * 9, turn: -8, bob: -sn * 0.03 })); sw(t % 0.6, 0, [0.5, 5.4, -3.2], { spread: 1.1, up: 0.6, life: 0.5, grav: 8 });
      camPath(cam, sm(t, 0, dur), [5.4, 3.3, 6.6], [4.6, 3.5, 5.2], [0.4, 4.0, -4.6], [0.4, 4.1, -4.6], 24); }; },
  // 33 "Then she found it. One crumb, in my pocket."
  //   Blocking: (a) close on his jacket pocket: the sponge arm's corner dips in and comes out with one glowing crumb. (b) her face: she holds it up between her eyes — the pupils cross onto it, the brows slam down; below, Bruno's smile dies (appalled).
  //   Camera: (a) tight insert, following the crumb up; (b) front wide of her face, quick push.
  (S, cam) => { const E = lake(S, 'day', { ribbon: true }); const SU = E.susan; const B = bruno(S, 'fakesmile', [0.5, 0, -3.3], 22, BRUNO_SUIT); const cr = new THREE.Mesh(new THREE.OctahedronGeometry(0.13), new THREE.MeshBasicMaterial({ color: 0xffd060 })); S.add(cr); const gl = new THREE.PointLight(0xffd060, 6, 6, 1.5); S.add(gl); const sp = burst(S, 8, 0xffe680, 0.06);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.5]); const tc = dur * 0.5; E.update(t); SU.update(t, { tilt: 0.05, sparkle: 1, shake: k && lt > 0.25 && lt < 0.5 ? 0.7 : 0 }); SU.arm(-1, { yaw: -62, pitch: -52, bend: 96 });
      const P0 = [1.35, 3.05, -2.75], P1 = [1.9, 4.6, -2.9], P2 = [0.2, 5.5, -4.5]; const p = k === 0 ? (lt < 0.45 ? P0 : arc(P0, P1, 0.2, sm(lt, 0.45, 0.95))) : P2; SU.reach(1, [p[0] + 0.25, p[1] + 0.2, p[2] - 0.25]); cr.position.set(...p); cr.rotation.y = t * 4; cr.visible = k === 1 || lt > 0.42; gl.position.set(p[0], p[1], p[2] + 0.5); sp(t % 0.5, 0, p, { spread: 0.5, up: 0.3, life: 0.5 });
      SU.eyes(k ? lerp(0.9, 0.6, sm(lt, 0.3, 0.5)) : 0.6); SU.brow(k ? lerp(0.2, -1, sm(lt, 0.25, 0.4)) : -0.3); SU.eyeList.forEach(e => e.pup.position.set(k ? -e.sx * 0.5 : 0.3, k ? 0.45 : -0.6, 0.05));
      B.setFace(k === 0 ? (lt > 0.5 ? 'nervous' : 'fakesmile') : lt > 0.35 ? 'appalled' : 'nervous'); B.pose(ps(idle(t, 0.5), k ? hit([[tc + 0.3, {}], [tc + 0.55, { nod: -12, lean: -6, rUp: 14, lUp: 14 }]], t) : { nod: lt > 0.4 ? 14 : 0, turn: 10 }));
      if (k === 0) camPath(cam, lt, [4.6, 3.6, 2.8], [4.4, 4.2, 2.6], [1.2, 3.3, -2.9], [1.4, 4.2, -2.9], 30); else camPath(cam, lt, [0.9, 3.4, 10.6], [0.6, 3.7, 9.0], [0.1, 4.2, -5.5], [0.1, 4.4, -5.5], 24); }; },
  // 34 "And that's when she threw me in the lake."   (= THE HOOK: all timings in seconds so the hook can reuse it)
  //   Blocking: Bruno in his suit on the gangplank; it snaps up like a catapult (0.35 s) and he sails over the pier in a tumbling arc straight at us, flailing, and hits the water in the foreground (1.65 s). Susan's brows are down; she watches him go, then slams the door.
  //   Camera: very low on the water in front of the pier, tilting with his arc; shake on the launch and on the splash.
  (S, cam) => { const E = lake(S, 'day', { ribbon: true }); const SU = E.susan; const B = bruno(S, 'terror', [0, 0.1, -1.3], 12, BRUNO_SUIT); const spl = splash30(S, 34);
    return (t, dur) => { E.update(t); const t0 = 0.3, fl = 1.1, u = clamp01((t - t0 - 0.05) / fl), ts = t0 + 0.05 + fl; SU.update(t, { shake: t > t0 && t < t0 + 0.3 ? 1 : 0, sparkle: 1 }); SU.plank(hn([[t0, 0], [t0 + 0.22, 1]], t)); SU.brow(-1); SU.eyes(0.62); SU.door(lerp(0.35, 0, sm(t, ts, ts + 0.15)));
      const p = arc([0, 0.1, -1.3], [-0.9, -2.6, 8.6], 8.5, u); SU.look(cl(p[0] / 5), cl((p[1] - 3) / 5)); SU.arm(-1, { yaw: -40, pitch: lerp(-52, 30, sm(t, t0, t0 + 0.3)), bend: 40 }); SU.arm(1, { yaw: 40, pitch: lerp(-52, 30, sm(t, t0, t0 + 0.3)), bend: 40 });
      B.root.position.set(...p); B.root.rotation.order = 'YXZ'; B.root.rotation.set(-u * 7.5, 12 * D, 0); B.root.visible = t < ts; B.setFace(t < t0 ? 'terror' : 'yell'); B.pose(t < t0 ? ps(idle(t), { rUp: 30, lUp: 30, nod: 10 }) : FLAIL(t)); spl(t, ts, [-0.9, LAKE30.water, 8.6], 1.7);
      const f = sm(t, 0.2, 1.7); camPath(cam, f, [2.4, 0.9, 14.2], [2.0, 1.3, 13.6], [0, 4.4, -3], [-0.4, 2.6, 2], 22); shake(cam, t, t0, 0.8); shake(cam, t, ts, 1.5); }; },
  // 35 "I tried the chimney. She blew me out like a cork."
  //   Blocking: (a) on her roof: Bruno, suit soaked, wedged to the waist in the stovepipe, pushing himself down with both hands. (b) POP — a blast of bubbles and he is fired straight up out of frame, legs kicking; her eyes follow him up.
  //   Camera: (a) roof-level medium; (b) low wide from the water, whip tilt up.
  (S, cam) => { const E = lake(S, 'day', { ribbon: true }); const SU = E.susan; const B = bruno(S, 'determined', [3.7, 7.2, -9.8], 20, BRUNO_SUIT); const pf = burst(S, 26, 0xd8f0ff, 0.2);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.5]); const tc = dur * 0.5, u = Math.max(0, t - tc - 0.12); E.update(t); SU.update(t, { sparkle: 1, bubbles: k ? 1 : 0.3, shake: k && u < 0.25 ? 1 : (k ? 0 : 0.25) }); SU.rest(t); SU.brow(-0.9); SU.eyes(0.7); SU.look(0.7, 1);
      B.legR.visible = B.legL.visible = u > 0.05; const y = 7.2 - (k ? 0 : sm(t, 0, tc) * 0.5) + Math.sin(t * 13) * 0.04 + u * 46; place(B, 3.7, y, -9.8, 20); B.setFace(k ? (u > 0 ? 'yell' : 'whoa') : 'determined'); B.pose(u > 0 ? FLAIL(t) : ps({ rFwd: 30, lFwd: 30, rUp: 34, lUp: 34, nod: 12 + Math.sin(t * 13) * 4, turn: Math.sin(t * 6.5) * 14 }));
      pf(t, tc + 0.12, [3.7, 9.6, -9.8], { spread: 3.6, up: 4, life: 0.8, grav: 2 });
      if (k === 0) camPath(cam, lt, [9.2, 10.4, 3.4], [8.4, 10.6, 2.0], [3.7, 10.3, -9.8], [3.7, 10.5, -9.8], 30); else { camPath(cam, sm(lt, 0.1, 0.7), [8.5, 2.2, 14], [8.2, 2.0, 14.5], [3.4, 9.5, -9.8], [3.4, 22, -9.8], 22); shake(cam, t, tc + 0.12, 1.2); } }; },
  // 36 "That night, every boat on the lake was lit up."
  //   Blocking: night. Pearl's DAISY strung with coloured bulbs and full of people, OL' RUSTY's windows gold, lamp streaks on the water; in the middle THE LAZY SUSAN sits dark. Bruno, small, sits on the pier edge in front of her.
  //   Camera: high wide from the lake, slow pan from the party to the dark boat.
  (S, cam) => { const E = lake(S, 'night', { ribbon: true }, { party: true }); const SU = E.susan; const B = bruno(S, 'sad', [3.6, 0, 1.3], 180, BRUNO_SUIT); sitGround(B); const P = pearl(S, 'haha', [-28.2, 0, -4.2], 30), G1 = tourA(S, 'happy', [-22.2, 0, -4.4], -30);
    return (t, dur) => { E.update(t); sadSusan(SU, t); SU.plank(1); SU.eyes(0.3); SU.look(-0.9, -0.3); SU.rest(t); B.pose(ps(idle(t), SIT, { nod: 12, turn: 40 })); P.pose(ps(idle(t), talk(t), { rUp: 30 + Math.sin(t * 5) * 14 })); G1.pose(ps(idle(t, 1, 2), { bob: Math.abs(Math.sin(t * 6)) * 0.08 }));
      camPath(cam, sm(t, 0, dur), [-17, 6.6, 34], [-6, 5.4, 30], [-19, 3.4, -4], [-5, 3.2, -4], 22); }; },
  // 37 "At Pearl's, somebody spilled a pot of chili."
  //   Blocking: DAISY's deck under the party bulbs. A guest carries a big pot past Pearl, catches a toe — the pot flies, lands upside down, and chili spreads across the deck. He freezes (shock), Pearl gasps.
  //   Camera: medium wide from the pier, push; shake on the landing.
  (S, cam) => { const E = lake(S, 'night', { ribbon: true }, { party: true }); const SU = E.susan; const P = pearl(S, 'cheerful', [-27.5, 0, -4.3], 42), G = tourB(S, 'happy', [-22.6, 0, -4.3], -40); const pot = new THREE.Group(); S.add(pot); { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.65, 0.95, 16), std({ color: 0xd8362e, roughness: 0.35 })); pot.add(b); for (const k of [-1, 1]) { const h = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.12, 0.3), std({ color: 0x1a1a1e })); h.position.set(k * 0.9, 0.3, 0); pot.add(h); } }
    const sp = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10), std({ color: 0x8a2a14, roughness: 0.35 })); sp.scale.set(0.01, 0.06, 0.01); S.add(sp); const bits = burst(S, 16, 0xa8361a, 0.13);
    return (t, dur) => { E.update(t); sadSusan(SU, t); SU.plank(1); const tt = dur * 0.34, u = t - tt, fl = 0.42, land = [-25.1, 0.5, -3.5]; E.keyAt(-25, 4.6, 3, 0, 0xffd8a0, 0.45);
      const gx = lerp(-21.6, -22.9, sm(t, 0, tt)); place(G, gx, 0, -4.3, -52); G.setFace(u < 0 ? 'happy' : u < 0.6 ? 'shock' : 'wince'); G.pose(u < 0 ? ps(walk(t, 1.1, 26), { rFwd: 70, lFwd: 70, rUp: -18, lUp: -18 }) : ps(idle(t), hit([[tt, { rFwd: 70, lFwd: 70, lean: 26 }], [tt + 0.5, { rFwd: 96, lFwd: 96, rUp: 24, lUp: 24, lean: 6, nod: 14 }]], t)));
      if (u < 0) { const a = pinky(G, 'R'), b = pinky(G, 'L'); pot.position.set((a.x + b.x) / 2, a.y + 0.2, (a.z + b.z) / 2 + 0.3); pot.rotation.set(0, 0, 0); } else { const q = clamp01(u / fl); const p = arc([gx - 1.2, 3.1, -3.7], land, 1.4, q); pot.position.set(...p); pot.rotation.set(0, 0, q * Math.PI); }
      sp.position.set(land[0], 0.03, land[2]); const s = hn([[tt + fl, 0.01], [tt + fl + 0.5, 1.9]], t); sp.scale.set(s, 0.07, s * 0.8); bits(t, tt + fl, [land[0], 0.4, land[2]], { spread: 2.4, up: 2, life: 0.6, grav: 6 });
      P.setFace(u < fl ? 'cheerful' : 'gasp'); P.pose(ps(idle(t), u < fl ? talk(t, 0.6) : hit([[tt + fl, {}], [tt + fl + 0.3, { rFwd: 124, lFwd: 124, rUp: -14, lUp: -14, lean: -6 }]], t), look(lookAt(P, land))));
      camPath(cam, sm(t, 0, dur), [-24.2, 3.6, 13.6], [-24.6, 3.4, 11.8], [-25, 3.1, -4.2], [-25, 3.0, -4.2], 24); shake(cam, t, tt + fl, 0.7); }; },
  // 38 "Everyone laughed."
  //   Blocking: closer: Pearl roaring with laughter, slapping her knee; the guest behind her, chili to the ankles, cracks up too.
  //   Camera: 3/4 close on Pearl, the guest over her shoulder; slow push.
  (S, cam) => { const E = lake(S, 'night', { ribbon: true }, { party: true }); const SU = E.susan; const P = pearl(S, 'haha', [-27.5, 0, -4.3], 30), G = tourB(S, 'wince', [-22.9, 0, -4.9], -30);
    return (t, dur) => { E.update(t); sadSusan(SU, t); SU.plank(1); E.keyAt(-26.5, 4.8, 2.5, 0, 0xffd8a0, 0.4); const w = Math.sin(t * 2.6) * 0.5 + 0.5; P.pose(ps(idle(t), { lean: 6 + w * 16, nod: w * 10 - 8, bob: Math.abs(Math.sin(t * 11)) * 0.09, rFwd: 30 + Math.max(0, Math.sin(t * 11)) * 36 }));
      G.setFace(t > dur * 0.35 ? 'haha' : 'wince'); G.pose(ps(idle(t, 1, 3), t > dur * 0.35 ? { bob: Math.abs(Math.sin(t * 10)) * 0.08, nod: -8, rUp: 30, lUp: 30 } : { nod: 16 })); faceCam(cam, sm(t, 0, dur), hd(P), 30, { dist: 9.4, lens: 30, side: -1.6, push: 1.2, look: -0.4 }); }; },
  // 39 "Susan sat in the dark, polishing one doorknob."
  //   Blocking: Susan, lights out, shutters drooping; one pole arm rubs the brass knob of her own door in small circles with the sponge. The party bulbs glint far behind on the water.
  //   Camera: medium low from the pier, slow push toward the knob; her sad eyes at the top of frame.
  (S, cam) => { const E = lake(S, 'night', { ribbon: true }, { party: true }); const SU = E.susan;
    return (t, dur) => { E.update(t); sadSusan(SU, t); SU.plank(1); SU.eyes(0.55); SU.look(0.25, -1); SU.arm(-1, { yaw: -40, pitch: -70, bend: 30 }); SU.reach(1, [KNOB[0] + Math.cos(t * 5) * 0.22 + 0.2, KNOB[1] + Math.sin(t * 5) * 0.22, KNOB[2] + 0.75]); E.keyAt(2.5, 3.2, 1.5, 0, 0xb8c8ff, 0.9); SU.knobGlint.material.opacity = Math.max(0, Math.sin(t * 5)) * 0.9;
      camPath(cam, sm(t, 0, dur), [7.8, 2.4, 5.0], [6.8, 2.6, 3.4], [0.4, 3.2, -5.9], [0.4, 3.3, -5.9], 24); }; },
  // 40 "Over, and over. It was already shining."
  //   Blocking: tight on the knob: the sponge circles it, and every pass throws a star of light off the brass. It could not be cleaner.
  //   Camera: close-up, slow push; the sponge moves in and out of frame.
  (S, cam) => { const E = lake(S, 'night', { ribbon: true }, { party: true }); const SU = E.susan;
    return (t, dur) => { E.update(t); sadSusan(SU, t, { bob: 0.3 }); SU.plank(1); SU.eyes(0.42); SU.look(0.25, -1); SU.reach(1, [KNOB[0] + Math.cos(t * 5.5) * 0.3 + 0.2, KNOB[1] + Math.sin(t * 5.5) * 0.3, KNOB[2] + 0.75]); E.keyAt(2.2, 2.4, -2.5, 0, 0xffe8c0, 0.7); SU.knobGlint.material.opacity = 0.35 + Math.max(0, Math.sin(t * 5.5)) * 0.65; SU.knobGlint.scale.setScalar(0.7 + Math.max(0, Math.sin(t * 5.5)) * 0.8);
      camPath(cam, sm(t, 0, dur), [2.6, 2.1, -1.2], [2.2, 1.9, -2.0], [KNOB[0], KNOB[1] + 0.1, KNOB[2]], [KNOB[0], KNOB[1], KNOB[2]], 38); }; },
  // 41 "She had nothing left to clean."
  //   Blocking: Bruno on the pier edge in his ruined suit, watching her; the anger drains out of his face (sad). The heron on its post watches too. Lamp light on one side, moon on the other.
  //   Camera: from her deck, slow push in on his face.
  (S, cam) => { const E = lake(S, 'night', { ribbon: true }, { party: true }); E.susan.root.visible = false; const B = bruno(S, 'frown', [3.6, 0, 1.3], 180, BRUNO_SUIT); sitGround(B); const H = heron30(S); H.position.set(...LAKE30.heron); H.rotation.y = Math.PI + 0.5;
    return (t, dur) => { E.update(t); B.setFace(t > dur * 0.45 ? 'sad' : 'frown'); B.pose(ps(idle(t, 0.8), SIT, track([[0, { nod: 4, turn: -14 }], [dur * 0.5, { nod: 8, turn: -8, tilt: 6 }], [dur, { nod: 10, tilt: 8 }]], t))); H.update(t, { turn: 10, nod: 10, squint: 0.4 }); E.keyAt(2.6, 4.2, -2.8, 0, 0xffe2c0, 1.0);
      camPath(cam, sm(t, 0, dur), [1.6, 3.6, -5.2], [2.0, 3.5, -4.0], [3.6, 3.0, 1.3], [3.6, 3.05, 1.3], 34); }; },
  // 42 "And that's when I got it."
  //   Blocking: close on Bruno: thinking — then his eyes go wide, and he scrambles to his feet with a finger in the air.
  //   Camera: close-up that rises with him, small push.
  (S, cam) => { const E = lake(S, 'night', { ribbon: true }, { party: true }); E.susan.root.visible = false; const B = bruno(S, 'thinking', [3.6, 0, 1.3], 180, BRUNO_SUIT);
    return (t, dur) => { E.update(t); const tu = dur * 0.4, k = hn([[tu, 0], [tu + 0.4, 1]], t), kk = clamp01(k); B.root.position.y = lerp(-1.5, 0, kk); B.setFace(t < tu - 0.15 ? 'thinking' : t < tu + 0.5 ? 'whoa' : 'gleeful'); B.pose(ps(idle(t), { rLeg: 90 * (1 - kk), lLeg: 90 * (1 - kk) }, t < tu ? { rFwd: 118, rUp: -14, nod: 8, tilt: 6 } : hit([[tu, { rFwd: 118, rUp: -14 }], [tu + 0.4, { rFwd: 168, rUp: 4, nod: -8 }]], t), anticipate(t, tu)));
      const h = hd(B); E.keyAt(h[0] - 1, h[1] + 0.4, h[2] - 4, 0, 0xffe2c0, 1.0 + kk * 0.5); camPath(cam, sm(t, 0, dur), [h[0] - 0.8, h[1] + 0.2, h[2] - 6.8], [h[0] - 0.6, h[1] + 0.2, h[2] - 6.0], [h[0], h[1] - 0.2, h[2]], [h[0], h[1] - 0.2, h[2]], 36); }; },
  // 43 "I didn't have a clean freak. I had an artist."
  //   Blocking: memory (flashback grade): Susan in daylight, mid-masterpiece — the mop arm sweeps huge arcs like a brush, the sponge arm dabs, sparkles fly off every stroke, bubbles pour from the chimney, eyes wide with joy.
  //   Camera: low heroic, slow push; the mop crosses the lens.
  (S, cam) => { const E = lake(S, 'day'); const SU = E.susan; S.userData.look = 'flash'; const sp = burst(S, 14, 0xffffff, 0.13), sp2 = burst(S, 14, 0xffe680, 0.12);
    return (t, dur) => { E.update(t); SU.update(t, { sparkle: 1, bubbles: 1, bob: 2 }); SU.lit(0.6); SU.eyes(1); SU.brow(0.9); const a = t * 3.4, mp = [-3.2 + Math.cos(a) * 3.4, 3.4 + Math.sin(a * 2) * 2.4, -3.0]; SU.reach(-1, mp); SU.look(cl(mp[0] / 4), cl((mp[1] - 4) / 3)); const sq = [4.6 + Math.sin(t * 9) * 0.5, 2.4 + Math.cos(t * 9) * 0.5, -4.2]; SU.reach(1, sq);
      sp(t % 0.4, 0, mp, { spread: 1.6, up: 0.6, life: 0.4 }); sp2(t % 0.55, 0, sq, { spread: 1.0, up: 0.6, life: 0.5 }); camPath(cam, sm(t, 0, dur), [-1.6, 1.4, 12.5], [-0.8, 1.9, 10.6], [0, 4.0, -5], [0, 4.3, -5], 22); }; },
  // 44 "And she was out of paint."
  //   Blocking: back to the night: Susan dark, brows tilted up, shutters sinking, pupils on the floor; the mop arm hangs, its head dripping one last bubble.
  //   Camera: slow push in on her eyes.
  (S, cam) => { const E = lake(S, 'night', { ribbon: true }, { party: true }); const SU = E.susan; const bb = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), new THREE.MeshStandardMaterial({ color: 0xd8f0ff, transparent: true, opacity: 0.6, roughness: 0.05, emissive: 0x88b8e0, emissiveIntensity: 0.5 })); S.add(bb);
    return (t, dur) => { E.update(t); sadSusan(SU, t, { bob: 0.5 }); SU.plank(1); SU.eyes(lerp(0.7, 0.5, sm(t, 0, dur))); SU.look(Math.sin(t * 0.8) * 0.15, -1); SU.arm(-1, { yaw: -24, pitch: -62 + Math.sin(t * 1.4) * 3, bend: 44 }); SU.arm(1, { yaw: 30, pitch: -66, bend: 40 }); const tp = SU.tip(-1), u = (t * 0.5) % 1; bb.position.set(tp.x, tp.y - 0.3 - u * 1.2, tp.z); bb.scale.setScalar(u < 0.85 ? 0.6 + u : 0.01); E.keyAt(0.5, 5, 2, 0, 0xb8c8ff, 1.0);
      camPath(cam, sm(t, 0, dur), [0.8, 3.6, 11.6], [0.4, 4.0, 9.4], [0, 4.4, -5.9], [0, 4.5, -5.9], 26); }; },
  // 45 "So I found the muddiest boots on the dock."
  //   Blocking: by the crates under the lamp: Bruno hoists a pair of enormous green rubber boots over his head like a trophy, mud dropping off them (gleeful).
  //   Camera: low medium, push in; boots at the top of frame.
  (S, cam) => { const E = lake(S, 'night', { ribbon: true }, { party: true }); const SU = E.susan; const B = bruno(S, 'eager', [-8.4, 0, 3.0], 14, BRUNO_SUIT); const bt = boots30(S); const mud = burst(S, 10, 0x4a3420, 0.1);
    return (t, dur) => { E.update(t); sadSusan(SU, t); SU.plank(1); SU.eyes(0.36); SU.look(0, -1); SU.rest(t); const tl = dur * 0.3; B.setFace(t < tl ? 'eager' : 'gleeful'); B.pose(ps(idle(t), t < tl ? hit([[0, { lean: 34, rFwd: 60, lFwd: 60, nod: 16 }], [tl, { lean: 30, rFwd: 70, lFwd: 70, nod: 14 }]], t) : hit([[tl, { lean: 30, rFwd: 70, lFwd: 70 }], [tl + 0.4, { rUp: 150, lUp: 150, rFwd: 10, lFwd: 10, nod: -14, lean: -4 }]], t), anticipate(t, tl + 0.1)));
      const a = pinky(B, 'R'), b = pinky(B, 'L'); bt.position.set((a.x + b.x) / 2, Math.max(0, (a.y + b.y) / 2 - (t < tl ? 2.0 : -0.9)), (a.z + b.z) / 2 + (t < tl ? 0.6 : 0)); bt.rotation.y = 14 * D; mud(t % 0.5, 0, [bt.position.x, bt.position.y, bt.position.z], { spread: 0.7, up: 0, life: 0.5, grav: 12 }); E.keyAt(-7, 4.6, 8.5, 0, 0xffe2c0, 1.2);
      camPath(cam, sm(t, 0, dur), [-6.4, 1.5, 12.4], [-6.9, 1.9, 11], [-8.4, 4.8, 3], [-8.4, 5.2, 3], 26); }; },
  // 46 "I walked up, and I stomped, right on her deck."
  //   Blocking: Bruno, suit and giant boots, marches up the lowered gangplank toward us with knees high, plants himself on the gleaming deck, jumps — and STOMPS. Mud flies.
  //   Camera: on her deck, low, off to one side; he comes at the lens; hard shake on the stomp.
  (S, cam) => { const E = lake(S, 'night', { ribbon: true }, { party: true }); const SU = E.susan; const B = bruno(S, 'determined', [0, 0, 3], 180, BRUNO_BOOTS); const mud = burst(S, 22, 0x4a3420, 0.15);
    return (t, dur) => { E.update(t); const ta = dur * 0.56, tj = dur * 0.6, ts = dur * 0.78; sadSusan(SU, t, { shake: t > ts && t < ts + 0.3 ? 1 : 0 }); SU.plank(0); SU.arm(1, { yaw: 175, pitch: 10, bend: 30 }); SU.arm(-1, { yaw: -62, pitch: -52, bend: 96 });
      const z = lerp(3.4, -3.9, clamp01(t / ta)); const w = t < ta ? walk(t, 1.5, 52) : {}; const j = t > tj && t < ts ? Math.sin((t - tj) / (ts - tj) * Math.PI) * 1.5 : 0; place(B, 0.2, j, z, 180); B.setFace(t > ts ? 'gleeful' : 'determined');
      B.pose(ps(w, t < ta ? { lean: 6, rUp: 14, lUp: 14 } : t < ts ? { rUp: 110, lUp: 110, rLeg: 60, lLeg: 60 } : hit([[ts, { rUp: 60, lUp: 60, bob: -0.35 }], [ts + 0.3, { rUp: 30, lUp: 30, lean: 6 }]], t), anticipate(t, tj))); mud(t, ts, [0.2, 0.2, -3.6], { spread: 3.4, up: 3, life: 0.7, grav: 9 }); E.keyAt(3, 4.4, -4.4, 0, 0xffe2c0, 1.2);
      camPath(cam, sm(t, 0, dur), [7.6, 1.8, -4.8], [7.0, 2.1, -4.7], [0.2, 3.0, -1.2], [0.2, 2.8, -2.8], 22); shake(cam, t, ts, 1.6); }; },
  // 47 "One big, beautiful footprint."
  //   Blocking: the print: one perfect muddy boot sole on the spotless planks, flecks of mud around it. Bruno steps back off it and admires his work, hands on hips (proud).
  //   Camera: high angle down onto the deck, slow push toward the print.
  (S, cam) => { const E = lake(S, 'night', { ribbon: true }, { party: true }); const SU = E.susan; const B = bruno(S, 'proud', [-2.9, 0, -3.5], 96, BRUNO_BOOTS); const fp = footprint30(S, 1.25); fp.position.set(0.5, 0.02, -4.1); fp.rotation.z = 0.25; const bm = std({ color: 0x4a3420, roughness: 1 }); [[1.4, -3.6, 0.12], [-0.3, -4.7, 0.1], [1.2, -4.8, 0.08], [0, -3.2, 0.09]].forEach(([x, z, r]) => { const s = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), bm); s.scale.y = 0.4; s.position.set(x, 0.03, z); S.add(s); });
    return (t, dur) => { E.update(t); sadSusan(SU, t); SU.plank(0); SU.arm(1, { yaw: 100, pitch: 50, bend: 30 }); SU.arm(-1, { yaw: -100, pitch: 50, bend: 30 }); SU.eyes(lerp(0.36, 0.8, sm(t, dur * 0.4, dur * 0.8))); B.pose(ps(idle(t), hit([[0, { lLeg: 40, lean: -6 }], [0.35, POSES.hips]], t), look(lookAt(B, [0.5, 0, -4.1]), 0.6))); E.keyAt(2.4, 4.6, -2.0, 0, 0xffe8c8, 1.3);
      camPath(cam, sm(t, 0, dur), [3.8, 6.0, 0.2], [3.2, 5.4, -0.6], [0, 1.0, -4.0], [0.2, 0.6, -4.1], 28); }; },
  // 48 "Susan shook. Every window lit up."
  //   Blocking: toward Susan: she trembles from hull to chimney — then every bulb along her roof, both portholes and the lantern blaze on at once; the shutters fly up, the brows lift, both arms shoot into the air, bubbles pour out. Bruno (foreground, back to us) throws his arms up too.
  //   Camera: starts tight on her dark eyes, pulls back fast to the full boat; shake.
  (S, cam) => { const E = lake(S, 'night', { ribbon: true }, { party: true }); const SU = E.susan; const B = bruno(S, 'gleeful', [-2.8, 0, 3.2], 166, BRUNO_BOOTS); const fp = footprint30(S, 1.25); fp.position.set(0.5, 0.02, -4.1);
    return (t, dur) => { E.update(t); const tl = dur * 0.42, k = clamp01(hn([[tl, 0], [tl + 0.3, 1]], t)); SU.update(t, { shake: t < tl ? ramp(t, 0, tl) : Math.max(0, 1 - (t - tl) * 3), bubbles: k, sparkle: k, bob: 1 + k * 2 }); SU.lit(k); SU.plank(0); SU.eyes(lerp(0.4, 1, k), k); SU.brow(lerp(1, 0.8, k)); SU.look(0.1, -0.8);
      SU.arm(-1, { yaw: -70, pitch: lerp(-52, 62, hn([[tl, 0], [tl + 0.35, 1]], t)), bend: lerp(96, 20, k) }); SU.arm(1, { yaw: 70, pitch: lerp(-52, 62, hn([[tl + 0.08, 0], [tl + 0.43, 1]], t)), bend: lerp(96, 20, k) });
      B.pose(ps(idle(t), hit([[tl + 0.2, { rUp: 20, lUp: 20 }], [tl + 0.55, { rUp: 140, lUp: 140, bob: 0.2 }]], t), anticipate(t, tl + 0.3)));
      camPath(cam, sm(t, tl - 0.2, tl + 0.7), [0.3, 4.6, 7.5], [1.6, 2.4, 17.5], [0, 4.6, -6], [0, 4.2, -6], 24); shake(cam, t, tl, 1.0); }; },
  // 49 "She mopped that footprint like it was her birthday."
  //   Blocking: on her deck: the mop arm attacks the print in fast happy circles, suds everywhere, the print going; the boat bounces. Past it, on the pier, Bruno laughs and claps.
  //   Camera: on the deck, low, from the side; the mop in the foreground, Bruno beyond.
  (S, cam) => { const E = lake(S, 'night', { ribbon: true }, { party: true }); const SU = E.susan; const B = bruno(S, 'haha', [3.4, 0, -3.5], -38, BRUNO_BOOTS); const fp = footprint30(S, 1.25); fp.position.set(0.5, 0.02, -4.1); fp.rotation.z = 0.25; const su = burst(S, 18, 0xffffff, 0.15), su2 = burst(S, 14, 0xd8f0ff, 0.2);
    return (t, dur) => { E.update(t); SU.update(t, { bubbles: 1, sparkle: 1, bob: 3 }); SU.lit(1); SU.plank(0); SU.eyes(1, 1); SU.brow(0.9); SU.look(0.1, -1); const mp = [0.5 + Math.cos(t * 13) * 0.9, 0.45, -4.1 + Math.sin(t * 13) * 0.5]; SU.reach(-1, mp); SU.arm(1, { yaw: 80, pitch: 50 + Math.sin(t * 8) * 10, bend: 30 }); fp.material.opacity = 1 - sm(t, dur * 0.25, dur * 0.9);
      su(t % 0.35, 0, mp, { spread: 1.5, up: 1.6, life: 0.35, grav: 3 }); su2(t % 0.5, 0.1, [0.5, 0.4, -4.1], { spread: 2.0, up: 2.4, life: 0.5, grav: 1 }); B.pose(ps(idle(t), { rFwd: 70 + Math.sin(t * 14) * 16, lFwd: 70 + Math.sin(t * 14) * 16, rUp: -20, lUp: -20, bob: Math.abs(Math.sin(t * 7)) * 0.1, nod: -6 })); E.keyAt(-1, 4.6, -1.0, 0, 0xffe2c0, 0.8);
      camPath(cam, sm(t, 0, dur), [-5.0, 2.6, 5.4], [-4.4, 2.8, 4.2], [0.8, 2.2, -4.3], [0.8, 2.4, -4.3], 24); }; },
  // 50 "Then she lowered the gangplank, and held the door."
  //   Blocking: her door swings open, gold light spilling out; the sponge arm sweeps toward it like a doorman. Bruno walks up the gangplank, stops at the top, and looks back at us over his shoulder (relieved).
  //   Camera: from the pier, off to the right, slow push.
  (S, cam) => { const E = lake(S, 'night', { ribbon: true }, { party: true }); const SU = E.susan; const B = bruno(S, 'softsmile', [0.2, 0, 2.6], 180, BRUNO_BOOTS);
    return (t, dur) => { E.update(t); SU.update(t, { bubbles: 0.6, sparkle: 1 }); SU.lit(1); SU.eyes(0.9, 1); SU.brow(0.7); SU.plank(0); SU.door(hn([[0.15, 0], [0.75, 1]], t)); SU.reach(1, arc([4.6, 2.6, -3.4], [2.9, 2.2, -4.9], 0.8, sm(t, 0.3, 1.1))); SU.arm(-1, { yaw: -62, pitch: -52, bend: 96 });
      const ta = dur * 0.62; const w = go(B, t, 0.3, ta, [0.2, 2.6], [0.2, -3.2], { speed: 1.05 }); gaze(SU, hd(B)); B.setFace(t > ta ? 'relieved' : 'softsmile'); B.pose(ps(w, idle(t), t > ta ? hit([[ta, {}], [ta + 0.4, { turn: -66, tilt: -4 }]], t) : {})); E.keyAt(2.6, 4.4, 0.5, 0, 0xffe2c0, 0.9);
      camPath(cam, sm(t, 0, dur), [6.6, 2.6, 11], [5.4, 2.9, 8.6], [0.3, 2.9, -4.6], [0.3, 3.1, -4.6], 24); }; },
  // 51 "Now we have a deal. I make the mess. She cleans it."
  //   Blocking: (a) day: Bruno, back in his own shirt, shakes the mop arm's head on her deck like a business partner. (b) inside: from his chair he flings a handful of popcorn into the air. (c) the mop whips through and the floor is spotless before it lands; the wall's eyes shine.
  //   Camera: (a) medium from the pier; (b) medium on the chair; (c) low on the floor, tracking the mop.
  (S, cam) => { const G1 = new THREE.Group(), G2 = new THREE.Group(); S.add(G1, G2); const E = lake(G1, 'day', { ribbon: true }); const SU = E.susan; const bg1 = G1.background, fg1 = G1.fog; const B1 = bruno(G1, 'cheerful', [-1.2, 0, -3.7], 28);
    const C = susanCabin30(G2, { state: 'clean' }); const bg2 = G2.background; const [B2] = seat(G2, 'gleeful'); const m = mop30(G2); const pop = burst(G2, 20, 0xfff0a0, 0.11);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.36, 0.7]); G1.visible = k === 0; G2.visible = k > 0; S.background = k === 0 ? bg1 : bg2; S.fog = k === 0 ? fg1 : null; S.userData.look = undefined;
      if (k === 0) { E.update(t); SU.update(t, { sparkle: 1, bubbles: 0.5 }); SU.eyes(0.95); SU.brow(0.7); const hp = [-2.9, 2.9 + Math.sin(t * 11) * 0.35, -3.0]; SU.reach(-1, hp); SU.arm(1, { yaw: 62, pitch: -52, bend: 96 }); gaze(SU, hd(B1)); B1.pose(ps(idle(t), { rFwd: 84 + Math.sin(t * 11) * 9, rUp: 14, nod: -8 }, look(lookAt(B1, [-2.6, 4.6, -5.9]), 0.4))); camPath(cam, lt, [1.8, 2.7, 6.8], [1.4, 2.9, 5.6], [-0.9, 3.3, -4.6], [-0.9, 3.4, -4.6], 24); }
      else { C.update(t); const t1 = dur * 0.36, tt = t1 + 0.25, t2 = dur * 0.7; C.eyes(1); B2.setFace(k === 1 ? 'gleeful' : 'chill'); B2.pose(ps(idle(t), SIT, hit([[t1, { rFwd: 60, lFwd: 60 }], [tt, { rUp: 140, lUp: 140, nod: -12 }], [t2, { rUp: 40, lUp: 40 }]], t), anticipate(t, tt - 0.1))); pop(t, tt - 0.08, [1.2, 5.6, 0], { spread: 3.4, up: 3.4, life: 1.0, grav: 8 });
        const mxp = k === 2 ? lerp(-6.5, 6.5, sm(lt, 0, 0.75)) : -6.5; mopAt(m, t, mxp, 3.6, { tilt: 0.5, wig: 1 }); C.look(k === 2 ? cl(mxp / 5) : 0.2, -0.9);
        if (k === 1) camPath(cam, lt, [-0.8, 4.6, 9.6], [-0.5, 4.5, 8.8], [1.1, 3.9, -1], [1.1, 4.3, -1], 24); else camPath(cam, lt, [mxp * 0.4 - 0.5, 6.6, 10.6], [mxp * 0.4, 6.5, 10.2], [mxp * 0.3 + 0.6, 3.6, -1], [mxp * 0.3 + 0.6, 3.6, -1], 24); } }; },
  // 52 "She even fished my armchair out of the lake."
  //   Blocking: day. Beside her hull the sponge arm hauls the plaid armchair up out of the water on a rope, streaming; Bruno on the deck throws both arms up (delighted).
  //   Camera: wide from the water on her right, tilting up with the chair.
  (S, cam) => { const E = lake(S, 'day', { ribbon: true }); const SU = E.susan; const ch = armchair30(S); const B = bruno(S, 'delighted', [1.6, 0, -4.2], 58); const dr = burst(S, 16, 0x9ad8f0, 0.1); const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1, 6), std({ color: 0xd8c090 })); S.add(rope);
    return (t, dur) => { E.update(t); SU.update(t, { sparkle: 1, bubbles: 0.5 }); const ty = lerp(2.2, 6.0, sm(t, 0.1, dur * 0.8)); SU.reach(1, [10.0, ty, -4.8]); SU.arm(-1, { yaw: -62, pitch: -52, bend: 96 }); const tp = SU.tip(1); SU.eyes(0.95); SU.brow(0.6); SU.look(1, cl((tp.y - 6) / 3));
      const sw = Math.sin(t * 2.4) * 0.12; ch.position.set(tp.x + sw * 2, tp.y - 4.6, tp.z + 0.4); ch.rotation.set(0, -0.5, sw); rope.position.set(tp.x + sw, tp.y - 0.5, tp.z + 0.2); rope.scale.y = 1.0; dr(t % 0.4, 0, [ch.position.x, ch.position.y + 0.6, ch.position.z], { spread: 1.4, up: 0, life: 0.4, grav: 14 });
      B.pose(ps(idle(t), hit([[dur * 0.35, { rFwd: 30 }], [dur * 0.35 + 0.35, { rUp: 142, lUp: 142, bob: 0.15, nod: -10 }]], t), look(lookAt(B, ch.position), 0.4))); camPath(cam, sm(t, 0, dur), [11.5, 1.6, 16.5], [10.6, 2.4, 14.8], [6.8, 2.2, -5], [6.8, 3.6, -5], 22); }; },
  // 53 "It still has the smell. She's working on it."
  //   Blocking: inside, spotless. Bruno back in the chair, eyes shut, breathing the smell in happily; green lines still rise off it. The mop scrubs the chair's arm furiously, stops, sags, and starts again. The wall's eyes are narrowed at the chair.
  //   Camera: high front, slow push.
  (S, cam) => { const E = susanCabin30(S, { state: 'clean' }); const [B] = seat(S, 'beam'); const m = mop30(S); const st = stink30(S, 3);
    return (t, dur) => { E.update(t); E.eyes(0.5); E.look(0.3, -0.9); st.userData.update(t, [CH[0], 5.6, CH[1] - 0.6], 1); B.pose(ps(idle(t, 1.5), SIT, { nod: -10, rFwd: 20, lFwd: 20, tilt: 6 })); const sag = Math.sin(t * 1.6) > 0.55; mopAt(m, t, 4.0 + (sag ? 0 : Math.sin(t * 16) * 0.35), -0.4, { tilt: sag ? 0.75 : -0.35, wig: sag ? 0 : 1, y: sag ? 0 : 0.9 });
      camPath(cam, sm(t, 0, dur), [1.6, 6.8, 9.8], [1.5, 6.5, 8.6], [1.4, 4.2, -2], [1.4, 4.4, -2], 24); }; },
  // 54 "The heron still judges me."
  //   Blocking: the heron on its post, close; behind it (soft) Bruno on the pier gives it a small hopeful wave with a slice of pizza. The heron turns its head to us, eyes narrowed, and looks away again.
  //   Camera: close on the heron, Bruno over its shoulder; locked with a tiny drift.
  (S, cam) => { const E = lake(S, 'day', { ribbon: true }); const SU = E.susan; const H = heron30(S); H.position.set(...LAKE30.heron); H.rotation.y = -1.9; const B = bruno(S, 'fakesmile', [1.4, 0, 0.9], 40); const pz = pizza30(S, 1.0);
    return (t, dur) => { E.update(t); SU.update(t, { sparkle: 1, bubbles: 0.5 }); SU.rest(t); SU.eyes(0.9); B.pose(ps(idle(t), { lUp: 120, lFwd: Math.sin(t * 9) * 10, rFwd: 60, tilt: 6 })); hold(pz, B, 'R', [0, 0.1, 0.25]); pz.rotation.set(-0.5, 0, 0);
      H.update(t, { turn: lerp(0, 112, sm(t, dur * 0.2, dur * 0.45)) - sm(t, dur * 0.75, dur) * 112, nod: 4, squint: lerp(0.5, 1.5, sm(t, dur * 0.3, dur * 0.55)) }); H.updateMatrixWorld(true); const hp = H.head.getWorldPosition(new THREE.Vector3()); camPath(cam, sm(t, 0, dur), [hp.x + 3.2, hp.y + 0.4, hp.z + 6.4], [hp.x + 3.0, hp.y + 0.4, hp.z + 5.9], [hp.x - 0.5, hp.y - 0.5, hp.z], [hp.x - 0.5, hp.y - 0.5, hp.z], 32); }; },
  // 55 "One more thing. Last night, I heard Susan whisper."
  //   Blocking: night, inside. Bruno asleep on his bunk; across the dark room the two portholes glow faintly, shutters half down, pupils turned up to the ceiling. One of his eyes opens (suspicious); he turns his head toward the wall.
  //   Camera: from the floor by the bunk, slow push from him toward the eyes.
  (S, cam) => { const E = susanCabin30(S, { state: 'clean', time: 'night' }); const B = bruno(S, 'sleeping', [0, 0, 0]); lie(B, 6.1, 2.35, -0.9, 0); const sp = burst(S, 10, 0xffe680, 0.07); const gl = new THREE.PointLight(0xffe2a0, 10, 14, 1.5); gl.position.set(0, 5, -5.4); S.add(gl);
    return (t, dur) => { E.update(t); const tw = dur * 0.5; E.eyes(0.55); E.look(0, 0.9); gl.intensity = 9 + Math.sin(t * 6) * 3; sp(t % 0.8, 0, [0, 5.6, -6.4], { spread: 2.4, up: 1.2, life: 0.8, grav: -0.5 }); B.setFace(t > tw ? 'suspicious' : 'sleeping'); B.pose({ turn: t > tw ? hn([[tw + 0.2, 0], [tw + 0.6, 34]], t) : 0, rFwd: 4 }); E.keyAt(3.2, 5.2, -1.5, 0xb8c8ff, 0.9);
      camPath(cam, sm(t, 0, dur), [0.4, 6.2, 4.2], [-0.8, 6.0, 3.6], [4.8, 2.8, -4.4], [3.4, 3.4, -5.4], 24); }; },
  // 56 "Turns out, homes get one wish, too."
  //   Blocking: the wall's two eyes, close. The shutters squeeze shut (wishing hard), sparkles spiral up between them, the lantern flares — then they open again, pleased, and the pupils slide sideways toward the bunk.
  //   Camera: front on the eyes, slow push.
  (S, cam) => { const E = susanCabin30(S, { state: 'clean', time: 'night' }); const sp = burst(S, 24, 0xffe680, 0.12), sp2 = burst(S, 18, 0xffffff, 0.09); const gl = new THREE.PointLight(0xffe2a0, 10, 16, 1.5); gl.position.set(0, 5, -5.2); S.add(gl);
    return (t, dur) => { E.update(t); const tc = dur * 0.22, tw = dur * 0.5, to = dur * 0.68; E.eyes(t < to ? lerp(0.6, 0.0, sm(t, tc, tc + 0.25)) : lerp(0, 0.62, hn([[to, 0], [to + 0.3, 1]], t))); E.look(t > to ? lerp(0, 0.95, sm(t, to + 0.25, to + 0.6)) : 0, t > to ? -0.3 : 0.6);
      sp(t, tw, [0, 5, -6.6], { spread: 4.5, up: 2, life: 1.0, grav: 0 }); sp2(t, tw + 0.15, [0, 5, -6.6], { spread: 3, up: 3, life: 1.0, grav: 0 }); const f = Math.max(0, 1 - Math.abs(t - tw - 0.15) * 2.5); gl.intensity = 10 + f * 70; E.key.intensity = 14 + f * 50;
      camPath(cam, sm(t, 0, dur), [0.4, 5.3, 9.8], [0.2, 5.2, 8.4], [0, 5.0, -7], [0, 5.0, -7], 24); }; },
  // 57 "This morning, my arms woke up before I did."
  //   Blocking: morning. Bruno asleep on the bunk; both his arms rise straight up toward the ceiling, stiff, and the hands start to waggle. He wakes (confused), sees them, and his face falls (terror).
  //   Camera: above the foot of the bunk, 3/4 down on him, slow push.
  (S, cam) => { const E = susanCabin30(S, { state: 'clean' }); E.eyes(0.6); E.look(0.9, -0.5); const B = bruno(S, 'sleeping', [0, 0, 0]); lie(B, 6.1, 2.35, -0.9, 0);
    return (t, dur) => { E.update(t); const ta = dur * 0.18, tw = dur * 0.5, tt = dur * 0.72; B.setFace(t < tw ? 'sleeping' : t < tt ? 'confused' : 'terror'); const up = hn([[ta, 0], [ta + 0.4, 1]], t), up2 = hn([[ta + 0.12, 0], [ta + 0.52, 1]], t);
      B.pose({ rFwd: 6 + up * 86, lFwd: 6 + up2 * 86, rUp: up > 0.9 ? Math.sin(t * 15) * 14 : 0, lUp: up2 > 0.9 ? Math.sin(t * 15 + 2) * 14 : 0, nod: t > tw ? -hn([[tw, 0], [tw + 0.3, 22]], t) : 0, turn: t > tw && t < tt ? Math.sin((t - tw) * 9) * 20 : 0 });
      camPath(cam, sm(t, 0, dur), [2.4, 7.2, 1.6], [3.0, 6.8, 0.6], [6.0, 2.8, -4.0], [6.0, 2.8, -4.3], 28); }; },
  // 58 "They scrubbed me. They flossed me."
  //   Blocking: (a) Bruno standing in the middle of the gleaming cabin, his own hands scrubbing his hair into a tower of suds while his face watches them in horror. (b) close: the hands floss him, briskly; above it his eyes plead with us. The wall's eyes watch, satisfied.
  //   Camera: (a) high front medium; (b) close-up.
  (S, cam) => { const E = susanCabin30(S, { state: 'clean' }); const B = bruno(S, 'terror', [-0.4, 0, 0.6], 0); const fm = std({ color: 0xffffff, roughness: 0.6 }); const foam = [[0, 0.95, 0, 0.5], [0.4, 0.8, 0.1, 0.36], [-0.42, 0.82, 0.05, 0.38], [0.1, 1.3, -0.1, 0.36], [-0.1, 1.65, 0.05, 0.26]].map(([x, y, z, r]) => { const s = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), fm); s.position.set(x, y, z); B.headMesh.add(s); return s; }); const bu = burst(S, 12, 0xe8f6ff, 0.11);
    const fl = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1, 5), new THREE.MeshBasicMaterial({ color: 0xffffff })); S.add(fl); const up = new THREE.Vector3(0, 1, 0);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.5]); E.update(t); E.eyes(0.6); E.look(-0.1, -0.85); const s = Math.sin(t * 15), h = hd(B); fl.visible = k === 1; foam.forEach(f => f.visible = k === 0);
      if (k === 0) { B.setFace('terror'); B.pose(ps(idle(t), { rFwd: 158 + s * 8, lFwd: 158 - s * 8, rUp: 22 + s * 8, lUp: 22 - s * 8, nod: -12, bob: Math.abs(s) * 0.05 })); bu(t % 0.6, 0, [h[0], h[1] + 1.2, h[2]], { spread: 1.5, up: 2, life: 0.6, grav: -1 }); camPath(cam, lt, [-0.2, 6.6, 9.4], [-0.3, 6.3, 8.4], [-0.4, 4.4, -2], [-0.4, 4.5, -2], 24); }
      else { B.setFace('puppyeyes'); const q = Math.sin(t * 16) * 9; B.pose(ps(idle(t), { rFwd: 122 + q, lFwd: 122 - q, rUp: 14, lUp: 14, nod: -4 })); const a = pinky(B, 'R'), b = pinky(B, 'L'); a.y += 0.25; b.y += 0.25; fl.position.copy(a).add(b).multiplyScalar(0.5); fl.scale.y = a.distanceTo(b); fl.quaternion.setFromUnitVectors(up, b.clone().sub(a).normalize()); faceCam(cam, lt, h, 0, { dist: 6.2, lens: 40, side: 0.4, push: 0.5 }); } }; },
  // 59 "Now I'm wearing a tie. I didn't put it on."
  //   Blocking: Bruno, combed, in his mustard tee and a red tie; his hands snug the knot up on their own while he looks down at them, then up at us (flat). Behind him the wall's eyes sit half closed, smug.
  //   Camera: high front so the eyes frame his head; slow push.
  (S, cam) => { const E = susanCabin30(S, { state: 'clean' }); const B = bruno(S, 'flat', [0, 0, 0.6], 0, BRUNO_TIE);
    return (t, dur) => { E.update(t); E.eyes(0.52); E.look(0, -0.9); const tl = dur * 0.55; B.setFace(t > tl + 0.3 ? 'unimpressed' : 'flat'); B.pose(ps(idle(t, 0.6), { rFwd: 108, lFwd: 108, rUp: -30, lUp: -30 }, track([[0, { nod: 22 }], [tl, { nod: 22 }], [tl + 0.35, { nod: -2 }]], t), hit([[dur * 0.25, {}], [dur * 0.25 + 0.2, { bob: -0.04, rFwd: 6, lFwd: 6 }], [dur * 0.25 + 0.45, {}]], t)));
      camPath(cam, sm(t, 0, dur), [0.5, 6.4, 8.8], [0.3, 6.0, 7.0], [0, 4.2, -2], [0, 4.4, -2], 24); }; },
  // 60 "Well played, Susan."
  //   Blocking: day, her deck. Bruno in his tie raises a soda to her; above him one of her shutters drops in a slow wink and the mop arm tips a salute. Bubbles drift off the chimney.
  //   Camera: from the pier, calm slow pull back; the last frame holds.
  (S, cam) => { const E = lake(S, 'day', { ribbon: true }); const SU = E.susan; const B = bruno(S, 'smirk', [-0.9, 0, -3.6], 14, BRUNO_TIE); const c = canOf(S);
    return (t, dur) => { E.update(t); SU.update(t, { sparkle: 1, bubbles: 1 }); SU.eyes(0.95); SU.brow(0.6); gaze(SU, hd(B)); const tw = dur * 0.45; SU.eyeList[1].lid.scale.y = Math.max(0.02, Math.sin(clamp01((t - tw) / 0.7) * Math.PI) * 1.0); SU.reach(-1, arc([-6.5, 2.4, -3.6], [-4.6, 6.6, -4.6], 0.6, clamp01(hn([[tw - 0.2, 0], [tw + 0.2, 1]], t)))); SU.arm(1, { yaw: 62, pitch: -52, bend: 96 });
      B.setFace(t > tw ? 'softsmile' : 'smirk'); B.pose(ps(idle(t), hit([[0.1, { rFwd: 60 }], [0.5, { rFwd: 120, rUp: 14, nod: -12, turn: 0 }]], t))); hold(c, B, 'R', [0, 0.2, 0.15]);
      camPath(cam, sm(t, 0, dur), [1.2, 2.7, 7.6], [1.8, 3.0, 11.5], [-0.2, 3.6, -5], [0, 3.8, -5], 24); }; },
];
