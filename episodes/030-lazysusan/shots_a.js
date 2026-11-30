// Episode 030 (My House Threw Me in the Lake) — lines 2–31: the rule, Pearl's roof, Bruno the slob, the wish, the good week, Susan turns on him (pizza, armchair, rug), the dock, the ribbon, the plan.
import * as THREE from 'three';
import { POSES, idle, walk, D, camPath, seg, hit, track, talk, lookAt, anticipate, pinky, box, std, sitOn, SIT,
  loonLake30, susanCabin30, baitShop30, LAKE30, CABIN30, BAIT30, heron30, mop30, armchair30, rug30, swan30, plate30, pizza30, splash30, stink30, lawnMower, snoreZ } from '../../engine/kit.js';
import { bruno, pearl, finch, tourA, tourB, tourKid, BRUNO, BRUNO_TARP, BRUNO_SUIT, ps, ramp, sm, lerp, headOf, place, faceCam, hd, allow, hold, hn, lin, shake, arc, look, go, two, lie, FLAIL, clamp01 } from './common.js';

const cl = (x, a = -1, b = 1) => Math.max(a, Math.min(b, x));
// the marina with Susan in a given state (dirty = before the wish: asleep, grimy, no arms)
export const lake = (S, time = 'day', su = {}, o = {}) => { const E = loonLake30(S, { time, susan: { dirty: 0, arms: true, ...su }, ...o }); return E; };
export const gaze = (SU, p) => SU.look(cl(p[0] / 5), cl((p[1] - 4.6) / 4));
// little particle burst (stateless): fn(t, t0, [x, y, z], { spread, up, life, grav })
export const burst = (S, n = 18, col = 0xffe680, size = 0.14) => { const m = new THREE.MeshBasicMaterial({ color: col }); const ds = [...Array(n)].map(() => { const d = new THREE.Mesh(new THREE.OctahedronGeometry(size), m); d.visible = false; S.add(d); return d; });
  return (t, t0, [x, y, z], { spread = 3, up = 2, life = 0.9, grav = 3 } = {}) => ds.forEach((d, i) => { const u = (t - t0) / life; d.visible = u > 0 && u < 1; if (!d.visible) return; const a = i * 2.4, e = (i % 5) / 5 * 1.6 - 0.4, r = spread * (0.5 + (i % 3) * 0.25) * (1 - (1 - u) * (1 - u)); d.position.set(x + Math.cos(a) * Math.cos(e) * r, y + Math.sin(e) * r + up * u - grav * u * u, z + Math.sin(a) * Math.cos(e) * r); d.rotation.set(t * 5 + i, t * 4, 0); d.scale.setScalar(1 - u * 0.7); }); };
// Bruno in his armchair inside the cabin
export const CH = [1.2, -1.0, -12];
export const seat = (S, face, o = BRUNO) => { const ch = armchair30(S); ch.position.set(CH[0], 0, CH[1]); ch.rotation.y = CH[2] * D; const B = bruno(S, face, [CH[0] - 0.06, 0, CH[1] + 0.35], CH[2], o); sitOn(B, 1.82); return [B, ch]; };
// the self-moving mop: stands at (x, z), tilts and wiggles
export const mopAt = (m, t, x, z, { tilt = 0.25, ry = 0, y = 0, wig = 1 } = {}) => { m.position.set(x, y, z); m.rotation.set(Math.sin(t * 9) * 0.05 * wig, ry, tilt + Math.sin(t * 7) * 0.08 * wig); };
const can = (S, col = 0x3a8a4a) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.46, 10), std({ color: col, metalness: 0.4, roughness: 0.4 })); S.add(c); return c; };

export const SHOTS_A = [
  // 2 "In this world, every home grants its owner one wish."
  //   Blocking: pier in front of OL' RUSTY. A neighbour (back 3/4) wishes with clasped hands, sparkles already swirling on frame 1; a hot tub pops onto his boat's roof with a boing; he spins to camera, arms up.
  //   Camera: low wide from the water, push in; the roof holds the top third.
  (S, cam) => { const E = lake(S, 'day', { dirty: 1, arms: false }); const N = tourB(S, 'beam', [21.4, 0, 2.6], 160); const tub = new THREE.Group(); tub.position.set(25, 5.45, -8.7); S.add(tub);
    { const w = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.1, 1.5, 20), std({ color: 0x9a6a3c })); w.position.y = 0.75; tub.add(w); const wa = new THREE.Mesh(new THREE.CylinderGeometry(2.05, 2.05, 0.1, 20), std({ color: 0x5ac8e8, roughness: 0.1, emissive: 0x2a88a8, emissiveIntensity: 0.4 })); wa.position.y = 1.5; tub.add(wa); for (const y of [0.4, 1.2]) { const r = new THREE.Mesh(new THREE.TorusGeometry(2.25, 0.07, 6, 24), std({ color: 0x3a3a42, metalness: 0.6 })); r.rotation.x = Math.PI / 2; r.position.y = y; tub.add(r); }
      const um = new THREE.Mesh(new THREE.ConeGeometry(2.4, 0.9, 10), std({ color: 0xf2c430 })); um.position.set(1.6, 5.0, -0.6); tub.add(um); const st = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 4.4, 6), std({ color: 0xf4f0e6 })); st.position.set(1.6, 2.6, -0.6); tub.add(st); }
    const sp = burst(S, 22, 0xffe680, 0.16), sp2 = burst(S, 22, 0xffffff, 0.12);
    return (t, dur) => { E.update(t); E.susan.update(t); const tp = dur * 0.4, u = t - tp; sp(t % 0.6, 0, [25, 7.4, -7], { spread: 3.4, up: 1, life: 0.6 }); sp2(t, tp, [25, 7.4, -7.5], { spread: 5.5, up: 3, life: 0.9 });
      tub.scale.setScalar(Math.max(0.001, hn([[tp, 0], [tp + 0.35, 1]], t))); tub.position.y = 5.45; N.root.rotation.y = lerp(160, 20, sm(t, tp + 0.15, tp + 0.5)) * D; N.setFace(u < 0.1 ? 'beam' : 'gleeful');
      N.pose(ps(idle(t), u < 0.1 ? { rFwd: 104, lFwd: 104, rUp: -26, lUp: -26, nod: 10 + Math.sin(t * 16) * 2 } : hit([[tp + 0.1, { rFwd: 104, lFwd: 104 }], [tp + 0.45, { rUp: 142, lUp: 142, nod: -12, bob: 0.15 }]], t), anticipate(t, tp + 0.2)));
      camPath(cam, sm(t, 0, dur), [22.2, 2.6, 17.5], [23, 3.2, 14.6], [24.2, 4.8, -6], [24.4, 5.0, -6], 24); shake(cam, t, tp + 0.3, 0.6); }; },
  // 3 "My neighbor Pearl wished for a garden."
  //   Blocking: Pearl's boat DAISY, a lawn and a flower bed on its roof; Pearl walks the mower across it (3/4 to camera), clippings flying. Camera: low from the pier looking up, slow push — the boat fills the frame, sky and clouds above.
  (S, cam) => { const E = lake(S, 'day', { dirty: 1, arms: false }); const P = pearl(S, 'cheerful', [-28, LAKE30.roofY, -8.4], 62); const mw = lawnMower(S); const gr = burst(S, 16, 0x6ac84a, 0.1);
    return (t, dur) => { E.update(t); E.susan.update(t); const u = t / dur, x = lerp(-28.2, -23.4, u), z = lerp(-9.3, -7.0, u); place(P, x, LAKE30.roofY, z, 62); const w = walk(t, 1.0, 26); P.pose(ps(w, { rFwd: 58 - w.rFwd, lFwd: 58 - w.lFwd, lean: 6 })); mw.position.set(x + 1.9, LAKE30.roofY + Math.abs(Math.sin(t * 30)) * 0.02, z + 1.0); mw.rotation.y = 62 * D + Math.PI / 2;
      gr(t % 0.45, 0, [x + 2.4, LAKE30.roofY + 0.5, z + 1.2], { spread: 1.4, up: 1.6, life: 0.45, grav: 4 }); camPath(cam, sm(t, 0, dur), [-21.2, 1.9, 15.5], [-22.2, 2.4, 13], [-25.2, 5.6, -8], [-25.2, 5.9, -8], 24); }; },
  // 4 "Now she mows her roof."
  //   Blocking: on the roof with her: Pearl stops, wipes her brow with a glove, and waves at us over the mower; the gnome and flowers behind, the lake beyond. Camera: roof-level medium, small drift.
  (S, cam) => { const E = lake(S, 'day', { dirty: 1, arms: false }); const P = pearl(S, 'happy', [-25.6, LAKE30.roofY, -7.6], 12); const mw = lawnMower(S); mw.position.set(-23.3, LAKE30.roofY, -6.9); mw.rotation.y = 0.5; const gr = burst(S, 12, 0x6ac84a, 0.09);
    return (t, dur) => { E.update(t); E.susan.update(t); const tw = dur * 0.4; mw.position.y = LAKE30.roofY + Math.abs(Math.sin(t * 34)) * 0.03; gr(t % 0.5, 0, [-22.6, LAKE30.roofY + 0.4, -6.6], { spread: 1.0, up: 1.4, life: 0.5, grav: 4 }); P.setFace(t < tw ? 'exhausted' : 'cheerful');
      P.pose(ps(idle(t, 1.2), t < tw ? hit([[0, { lFwd: 60 }], [0.3, { rFwd: 150, rUp: -24, nod: 8, lFwd: 60 }]], t) : hit([[tw, { rFwd: 150, rUp: -24, lFwd: 60 }], [tw + 0.3, { rUp: 138, tilt: -7, lFwd: 60 }]], t), t > tw + 0.3 ? { rFwd: Math.sin(t * 13) * 12 } : {}));
      const h = hd(P); camPath(cam, sm(t, 0, dur), [h[0] + 1.6, h[1] + 0.2, h[2] + 11.5], [h[0] + 1.1, h[1] + 0.1, h[2] + 10.2], [h[0] + 0.6, h[1] - 0.7, h[2]], [h[0] + 0.6, h[1] - 0.7, h[2]], 30); }; },
  // 5 "I'm Bruno. I live on a houseboat called The Lazy Susan."
  //   Blocking: (a) Bruno on the pier, pizza slice in one hand, waves with the other; behind him the grimy houseboat asleep (lids down, junk on the roof). (b) the sign THE LAZY SUSAN, a sagging laundry line beside it; one lid twitches.
  //   Camera: (a) low wide, push; (b) tilt up to the sign, push.
  (S, cam) => { const E = lake(S, 'day', { dirty: 1, arms: false }); const SU = E.susan; const B = bruno(S, 'happy', [-1.9, 0, 3.0], 8); const pz = pizza30(S, 1.1);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.5]); E.update(t); SU.update(t); SU.eyes(k ? clamp01(Math.sin((t - dur * 0.7) * 9)) * 0.14 : 0, 0); SU.brow(0.5);
      B.setFace(t > 0.5 ? 'cheerful' : 'happy'); B.pose(ps(idle(t, 1.2), { rFwd: 66, rUp: -8 }, hit([[0.1, {}], [0.4, { lUp: 134, tilt: 7 }]], t), { lFwd: Math.sin(t * 12) * 10 })); hold(pz, B, 'R', [0, 0.1, 0.25]); pz.rotation.set(-0.5, 0, 0);
      if (k === 0) camPath(cam, lt, [1.6, 1.7, 16], [0.8, 2.0, 14.2], [-1.3, 3.9, -4], [-1.3, 4.1, -4], 22); else camPath(cam, lt, [1.2, 5.6, 8.5], [0.4, 6.6, 5.4], [0, 6.6, -5.9], [0, 7.5, -5.9], 30); }; },
  // 6 "And I am, proudly, a slob."
  //   Blocking: inside, a tip: Bruno sunk in his plaid armchair among pizza boxes and cans, chewing, tosses an empty can over his shoulder without looking (smug). Flies circle the boxes. Camera: medium, slow push; the mess frames him.
  (S, cam) => { const E = susanCabin30(S, { state: 'messy' }); E.eyes(0); const [B] = seat(S, 'smug'); const c = can(S), pz = pizza30(S, 1.0);
    return (t, dur) => { E.update(t); const tt = dur * 0.4, u = t - tt; B.setFace(u > 0.5 ? 'chill' : 'smug'); B.pose(ps(idle(t, 1.2), SIT, { rFwd: 62, rUp: -10, nod: Math.sin(t * 10) * 2 }, u < 0 ? { lFwd: 70 } : hit([[tt, { lFwd: 70 }], [tt + 0.22, { lFwd: 160, lUp: 10 }], [tt + 0.7, { lFwd: 30 }]], t))); hold(pz, B, 'R', [0, 0.1, 0.25]); pz.rotation.set(-0.5, 0, 0);
      if (u < 0.12) hold(c, B, 'L', [0, 0.15, 0.1]); else { const v = u - 0.12; c.position.set(2.4 + v * 1.5, 5.6 + v * 3 - v * v * 12, -1.8 - v * 6); c.position.y = Math.max(0.15, c.position.y); c.rotation.x = v * 14; }
      camPath(cam, sm(t, 0, dur), [-2.2, 4.4, 11.4], [-1.2, 4.1, 10.2], [0.8, 3.2, -1.0], [0.8, 3.3, -1.0], 22); }; },
  // 7 "So I wished my house would clean itself."
  //   Blocking: Bruno in the chair raises his slice like a toast; sparkles burst from the lantern and spread through the room; on the wall behind him the two portholes roll their shutters up — the house opens its eyes and looks down at him.
  //   Camera: high wide so the eyes sit above his head; slow push.
  (S, cam) => { const E = susanCabin30(S, { state: 'messy' }); const [B] = seat(S, 'chill'); const pz = pizza30(S, 1.0); const sp = burst(S, 26, 0xffe680, 0.15), sp2 = burst(S, 20, 0xffffff, 0.1);
    return (t, dur) => { E.update(t); const tw = dur * 0.35, te = dur * 0.6; B.setFace(t > tw ? 'cheerful' : 'chill'); B.pose(ps(idle(t), SIT, hit([[0.1, { rFwd: 62, rUp: -10 }], [tw, { rFwd: 148, rUp: 6, nod: -14 }]], t), anticipate(t, tw))); hold(pz, B, 'R', [0, 0.25, 0.2]); pz.rotation.set(-0.3, 0, 0);
      sp(t, tw + 0.1, [0, 6, -0.6], { spread: 6, up: 1, life: 1.1, grav: 1 }); sp2(t, tw + 0.3, [0, 5, -3], { spread: 8, up: 0.5, life: 1.2, grav: 0.5 }); E.key.intensity = 48 + 60 * Math.max(0, 1 - Math.abs(t - tw - 0.2) * 3);
      E.eyes(hn([[te, 0], [te + 0.4, 1]], t)); E.look(0.25, -0.75); camPath(cam, sm(t, 0, dur), [0.6, 6.9, 11.6], [0.5, 6.6, 10.2], [0.4, 3.9, -3], [0.4, 4.1, -3], 22); }; },
  // 8 "Next morning, the mop was already up."
  //   Blocking: the mop scrubs across the floor on its own, leaving a shining stripe; Bruno shuffles in behind it, drowsy, scratching his head — and stops dead (stunned). Camera: low, tracking the mop left to right.
  (S, cam) => { const E = susanCabin30(S, { state: 'messy' }); E.look(-0.5, -0.8); const m = mop30(S); const B = bruno(S, 'drowsy', [3.2, 0, -3.2], -18); const tr = new THREE.Mesh(new THREE.PlaneGeometry(1, 1.5), new THREE.MeshStandardMaterial({ color: 0xd8a868, roughness: 0.08, metalness: 0.2 })); tr.rotation.x = -Math.PI / 2; S.add(tr); const fo = burst(S, 10, 0xffffff, 0.09);
    return (t, dur) => { E.update(t); const u = sm(t, 0, dur * 0.95), x = lerp(-3.4, 2.6, u) + Math.sin(t * 11) * 0.25; mopAt(m, t, x, 1.6, { tilt: 0.3 }); tr.scale.x = Math.max(0.01, x + 4); tr.position.set((x - 4) / 2, 0.012, 1.6); fo(t % 0.4, 0, [x, 0.3, 1.6], { spread: 0.9, up: 0.8, life: 0.4 }); E.look(cl(x / 5), -0.85);
      const ts = dur * 0.5; B.setFace(t < ts ? 'drowsy' : 'stunned'); B.pose(ps(idle(t, 1.2), t < ts ? { rFwd: 152, rUp: -20, nod: 8 + Math.sin(t * 8) * 2, lean: 4 } : hit([[ts, { rFwd: 152, rUp: -20 }], [ts + 0.25, { rFwd: 40, lFwd: 40, rUp: 20, lUp: 20, lean: -8, nod: -6 }]], t), look(lookAt(B, [x, 1, 1.6]), 0.6)));
      camPath(cam, sm(t, 0, dur), [-2.6, 2.0, 11.2], [-0.6, 2.4, 10.6], [0.2, 2.5, 0], [1.2, 2.7, -0.4], 22); }; },
  // 9 "The dishes jumped in the sink."
  //   Blocking: at the kitchenette the dirty stack empties itself: plates hop one after another in spinning arcs into the sink, suds flying. The porthole behind watches each one go. Camera: close on the counter, small push.
  (S, cam) => { const E = susanCabin30(S, { state: 'messy' }); const pl = [...Array(5)].map(() => plate30(S, 0.46)); const fo = burst(S, 14, 0xffffff, 0.1), fo2 = burst(S, 14, 0xd8f0ff, 0.08);
    return (t, dur) => { E.update(t); const a = [-6.85, 4.0, -5.4], b = [-6.8, 3.05, -3.4]; let last = -1; pl.forEach((p, i) => { const t0 = 0.08 + i * dur * 0.17, u = clamp01((t - t0) / 0.42); if (u > 0 && u < 1) last = i; const q = u <= 0 ? [a[0], a[1] - i * 0.0 + (4 - i) * 0.02, a[2]] : arc(a, [b[0] + (i - 2) * 0.12, b[1] + i * 0.05, b[2]], 1.7, u); p.position.set(...q); p.rotation.set(u * 6.3 + (u >= 1 ? 1.2 : 0), 0, u >= 1 ? 0.2 * (i - 2) : 0); p.visible = u > 0 || i === 0 || true; if (u <= 0) p.position.y = a[1] - 0.95 + (4 - i) * 0.1;
        }); const n = Math.floor((t - 0.08 - 0.42) / (dur * 0.17)); if (n >= 0) { fo(t, 0.5 + n * dur * 0.17, [b[0], b[1] + 0.2, b[2]], { spread: 1.1, up: 1.6, life: 0.5, grav: 4 }); fo2(t, 0.5 + n * dur * 0.17, [b[0], b[1] + 0.2, b[2]], { spread: 0.8, up: 2.2, life: 0.6, grav: 4 }); }
      E.look(-0.9, -0.5 + Math.sin(t * 5) * 0.3); camPath(cam, sm(t, 0, dur), [-1.6, 4.9, -0.2], [-2.3, 4.6, -0.9], [-6.8, 3.5, -4.3], [-6.8, 3.4, -4.3], 30); }; },
  // 10 "My laundry folded itself. Into swans."
  //   Blocking: clean cabin. On the bunk a heap of laundry shudders, poofs — and three towel swans pop up in a row. Bruno (foreground, back 3/4) leans in, then swivels to us, delighted, thumb at the swans.
  //   Camera: over his shoulder toward the bunk, push.
  (S, cam) => { const E = susanCabin30(S, { state: 'clean' }); const B = bruno(S, 'confused', [2.0, 0, -2.4], 30); const heap = new THREE.Group(); S.add(heap); [[0x3a6ad8, -0.6, 0], [0xf2c430, 0.5, 0.4], [0xd8362e, 0.1, -0.7], [0xfbf6ea, -0.2, 0.6]].forEach(([c, x, z], i) => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.75, 10, 8), std({ color: c, roughness: 1 })); b.scale.set(1.2, 0.6 + i * 0.1, 1); b.position.set(x, 0.4 + i * 0.12, z); heap.add(b); });
    const sw = [[5.5, -1.7], [6.0, -3.3], [5.6, -4.9]].map(([x, z]) => { const s = swan30(S, 1.25); s.position.set(x, 2.02, z); s.rotation.y = Math.PI + 0.3; return s; }); const pf = burst(S, 24, 0xffffff, 0.16);
    return (t, dur) => { E.update(t); const tp = dur * 0.36, ts = dur * 0.7; heap.visible = t < tp; heap.position.set(5.8 + Math.sin(t * 40) * 0.06 * ramp(t, 0, tp), 2.0 + Math.abs(Math.sin(t * 18)) * 0.12 * ramp(t, 0, tp), -3.2); pf(t, tp, [5.8, 2.8, -3.2], { spread: 2.6, up: 1.5, life: 0.6 });
      sw.forEach((s, i) => { const k = hn([[tp + 0.05 + i * 0.16, 0], [tp + 0.35 + i * 0.16, 1.25]], t); s.scale.setScalar(Math.max(0.001, k)); s.rotation.z = Math.sin(t * 3 + i) * 0.05; }); E.look(0.8, -0.6);
      B.setFace(t < tp ? 'confused' : t < ts ? 'whoa' : 'delighted'); B.pose(ps(idle(t), { turn: lerp(62, 4, sm(t, ts, ts + 0.3)) }, t < ts ? hit([[tp, { lean: 6 }], [tp + 0.25, { lean: -8, rUp: 30, lUp: 30 }]], t) : hit([[ts, {}], [ts + 0.35, { lUp: 78, tilt: 6 }]], t)));
      camPath(cam, sm(t, 0, dur), [1.6, 4.6, 9.6], [2.0, 4.4, 8.4], [3.9, 3.3, -3], [4.0, 3.3, -3], 24); }; },
  // 11 "Best wish ever. For about a week."
  //   Blocking: spotless cabin. Bruno lounges in the chair with a soda, feet out; the mop sweeps happily behind him. On "for about a week" the mop stops, straightens, and turns toward him; the wall's eyes half close.
  //   Camera: medium, slow pull back to reveal the eyes above him.
  (S, cam) => { const E = susanCabin30(S, { state: 'clean' }); const [B] = seat(S, 'chill'); const c = can(S, 0xd8362e), m = mop30(S);
    return (t, dur) => { E.update(t); const ts = dur * 0.55, stop = t > ts; B.setFace(stop && t > ts + 0.5 ? 'eyebrow' : 'chill'); B.pose(ps(idle(t, 1.2), SIT, track([[0, { rFwd: 70, rUp: -8 }], [dur * 0.25, { rFwd: 128, rUp: -12, nod: -12 }], [dur * 0.45, { rFwd: 70, rUp: -8 }]], t), { lFwd: 30, lUp: 24 })); hold(c, B, 'R', [0, 0.2, 0.15]);
      const x = mx(stop ? ts : t, dur); mopAt(m, t, x, -4.4, { tilt: stop ? lerp(0.3, 0, sm(t, ts, ts + 0.2)) : 0.3, wig: stop ? 0 : 1, ry: stop ? hn([[ts + 0.25, 0], [ts + 0.55, 0.9]], t) : 0 });
      E.eyes(stop ? lerp(1, 0.55, sm(t, ts + 0.2, ts + 0.6)) : 1); E.look(stop ? 0.2 : cl(x / 5), stop ? -0.8 : -0.9); camPath(cam, sm(t, 0, dur), [-0.2, 4.6, 8.4], [-0.6, 6.4, 11.4], [0.9, 3.7, -1], [0.7, 4.0, -2], 24); }; },
  // 12 "Then Susan ran out of things to clean."
  //   Blocking: nothing left: the mop wanders the gleaming floor in a small circle, tipping left and right as if looking under things; the portholes scan the room. Bruno dozes in the chair, crumbs on his shirt.
  //   Camera: low slow pan across the empty shining floor.
  (S, cam) => { const E = susanCabin30(S, { state: 'clean' }); const [B] = seat(S, 'sleeping'); const m = mop30(S);
    return (t, dur) => { E.update(t); B.pose(ps(idle(t, 1.6), SIT, { nod: 16, tilt: 8, rFwd: 20, lFwd: 20 })); const a = t * 1.5; mopAt(m, t, -3.4 + Math.cos(a) * 1.4, 3.6 + Math.sin(a) * 0.9, { tilt: Math.sin(t * 2.6) * 0.3, wig: 0.3, ry: a });
      E.look(Math.sin(t * 2.2) * 0.95, -0.4); E.eyes(0.8); camPath(cam, sm(t, 0, dur), [-5.4, 1.6, 10.6], [-1.6, 1.9, 10.4], [-2.6, 2.6, -1], [0.2, 3.0, -2], 24); }; },
  // 13 "And she looked at me."
  //   Blocking: Bruno in the chair, eating, crumbs raining onto the clean floor; above him both porthole pupils snap down onto him and the shutters lower into a glare. He stops chewing (nervous) and glances back.
  //   Camera: high front, slow push — the eyes hold the top third, his head the centre.
  (S, cam) => { const E = susanCabin30(S, { state: 'clean' }); const [B] = seat(S, 'happy'); const pz = pizza30(S, 1.0); const cr = burst(S, 8, 0xc8843a, 0.06);
    return (t, dur) => { E.update(t); const ts = dur * 0.3, tf = dur * 0.62; cr(t % 0.5, 0, [1.2, 3.9, 0.2], { spread: 0.5, up: 0.2, life: 0.5, grav: 12 }); E.look(t < ts ? Math.sin(t * 6) * 0.8 : 0.3, t < ts ? -0.3 : -0.95); E.eyes(lerp(0.85, 0.5, sm(t, ts + 0.15, ts + 0.5)));
      B.setFace(t < tf ? 'happy' : 'nervous'); B.pose(ps(idle(t), SIT, { rFwd: 122, rUp: -12 }, t < tf ? { nod: Math.sin(t * 11) * 3 } : hit([[tf, {}], [tf + 0.3, { turn: -42, nod: -6, rFwd: -30 }]], t))); hold(pz, B, 'R', [0, 0.2, 0.2]); pz.rotation.set(-0.3, 0, 0);
      camPath(cam, sm(t, 0, dur), [1.2, 6.8, 9.4], [1.1, 6.6, 8.2], [1.0, 4.3, -3], [1.0, 4.5, -3], 24); }; },
  // 14 "First, she took my pizza. Mid-bite."
  //   Blocking: close on Bruno bringing the slice to his mouth; the mop swoops through frame and the slice is gone, stuck to its head; his teeth close on air. He stares at his empty hand (stunned).
  //   Camera: front close-up, tiny whip with the mop.
  (S, cam) => { const E = susanCabin30(S, { state: 'clean' }); E.eyes(0.5); E.look(0.3, -0.95); const [B] = seat(S, 'eager'); const pz = pizza30(S, 1.1), m = mop30(S);
    return (t, dur) => { E.update(t); const tk = dur * 0.36, u = t - tk; const mxp = lerp(-7, 9, clamp01((t - tk + 0.28) / 0.6)); m.position.set(mxp, 3.9, 0.3); m.rotation.set(0, 0, 1.25); const got = u > 0;
      B.setFace(u < 0 ? 'eager' : u < 0.45 ? 'blank' : 'stunned'); B.pose(ps(idle(t), SIT, u < 0 ? hit([[0, { rFwd: 80, rUp: -8 }], [tk - 0.05, { rFwd: 126, rUp: -12, nod: 6 }]], t) : hit([[tk, { rFwd: 126, rUp: -12, nod: 10 }], [tk + 0.5, { rFwd: 96, rUp: -6, nod: 14 }]], t)));
      if (!got) { hold(pz, B, 'R', [0, 0.2, 0.2]); pz.rotation.set(-0.3, 0, 0); } else { pz.position.set(mxp + 0.5, 4.3, 0.55); pz.rotation.set(0, 0, 0.6); }
      const h = hd(B); camPath(cam, sm(t, 0, dur), [h[0] - 0.6, h[1] + 0.3, h[2] + 7.4], [h[0] - 0.3, h[1] + 0.2, h[2] + 6.6], [h[0], h[1] - 0.5, h[2]], [h[0], h[1] - 0.5, h[2]], 30); if (u > -0.05 && u < 0.3) cam.position.x += Math.sin(u * 20) * 0.12; }; },
  // 15 "Then my armchair went out the window."
  //   Blocking: outside. Susan (clean, cross) faces us; the armchair bursts out of her side and sails in a spinning arc into the lake — big splash. Bruno runs out of the door onto the deck, arms out (appalled).
  //   Camera: wide from the water on her right side, follows the chair down, shake on the splash.
  (S, cam) => { const E = lake(S, 'day'); const SU = E.susan; const ch = armchair30(S); const B = bruno(S, 'appalled', [-1.6, 0, -4.3], 40); const spl = splash30(S, 30);
    return (t, dur) => { E.update(t); const t0 = dur * 0.22, fl = 0.75, u = clamp01((t - t0) / fl); SU.update(t, { shake: t > t0 - 0.2 && t < t0 + 0.2 ? 1 : 0 }); SU.brow(-0.8); SU.eyes(0.7); SU.look(lerp(0, 1, sm(t, t0, t0 + 0.3)), -0.3); SU.rest(t);
      const p = arc([5.6, 4.2, -8.6], [11.2, -1.6, -6.5], 4.5, u); ch.position.set(...p); ch.rotation.set(u * 5, u * 2, u * 3); ch.visible = t > t0 - 0.02; if (u >= 1) { ch.position.y = -1.9 + Math.sin(t * 3) * 0.1; ch.rotation.set(0.3, 0.6, 0.25); } spl(t, t0 + fl, [11.2, LAKE30.water, -6.5], 1.5);
      B.setFace(t < t0 + 0.3 ? 'shock' : 'appalled'); const bx = lerp(-0.2, 2.2, sm(t, t0, t0 + 0.6)); place(B, bx, 0, -4.4, 62); B.pose(ps(t < t0 + 0.6 ? walk(t, 1.6, 30) : idle(t), hit([[t0 + 0.2, {}], [t0 + 0.6, { rFwd: 86, lFwd: 86, rUp: 16, lUp: 16, lean: 8 }]], t)));
      camPath(cam, sm(t, 0, dur), [8.0, 3.0, 14.5], [8.6, 2.4, 13.2], [5.6, 3.6, -6], [7.0, 2.4, -6], 22); shake(cam, t, t0 + fl, 1.2); }; },
  // 16 "I'd had that chair since college. It had a smell."
  //   Blocking: (a) the chair, half sunk and bobbing, green smell lines still rising off it; beyond it Bruno on the pier edge reaches out toward it. (b) his face: weepy, lower lip going.
  //   Camera: (a) from the water just behind the chair, looking back at the pier; (b) front close-up, slow push.
  (S, cam) => { const E = lake(S, 'day'); const SU = E.susan; const ch = armchair30(S); const B = bruno(S, 'tearful', [8.0, 0, 0.9], 180); const st = stink30(S, 3);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.55]); E.update(t); SU.update(t); SU.rest(t); SU.brow(-0.4); const y = -1.9 - t * 0.12 + Math.sin(t * 2.6) * 0.08; ch.position.set(11, y, -5); ch.rotation.set(0.3, 2.6, 0.22 + Math.sin(t * 1.9) * 0.05); st.userData.update(t, [11, y + 3.4, -5], 1);
      B.setFace(k ? 'weepy' : 'tearful'); B.pose(ps(idle(t), k ? { rFwd: 50, lFwd: 20, nod: 2 + Math.sin(t * 9) * 2, tilt: 6 } : hit([[0.1, {}], [0.5, { rFwd: 84, lean: 14, nod: 6 }]], t)));
      if (k === 0) camPath(cam, lt, [14.6, 1.5, -12.4], [14.2, 1.8, -11.6], [9.8, 2.4, 0], [9.6, 2.5, 0], 26); else faceCam(cam, lt, hd(B), 180, { dist: 6.6, lens: 36, side: -0.7, push: 0.9, up: -0.5, look: -0.1 }); }; },
  // 17 "Then she rolled me up in the rug,"
  //   Blocking: inside. The rug is a roll with Bruno's head sticking out of one end (terror), the mop shoving it across the floor toward the door; it turns as it rolls, so he comes round again and again. The wall's eyes glare down.
  //   Camera: low 3/4, tracking the roll.
  (S, cam) => { const E = susanCabin30(S, { state: 'clean' }); E.eyes(0.5); const R = rug30(S); R.userData.roll(1); const G = R.userData.rollG; const B = bruno(S, 'terror', [0, 0, 0]); G.add(B.root); lie(B, -1.9, 0, 0, -90); B.armR.visible = B.armL.visible = false; const m = mop30(S);
    return (t, dur) => { E.update(t); const z = lerp(2.4, -2.6, sm(t, -0.3, dur + 0.2)); R.position.set(0.4, 0, z); G.rotation.x = -(2.4 - z) / 1.25 + 0.6; B.setFace(Math.sin(G.rotation.x) > 0.5 ? 'dizzy' : 'terror'); B.pose({ nod: Math.sin(t * 9) * 6 }); mopAt(m, t, 0.2, z + 2.3, { tilt: 0, wig: 1 }); m.rotation.x = -0.5 + Math.sin(t * 12) * 0.08; E.look(0.1, -0.9);
      camPath(cam, sm(t, 0, dur), [6.0, 3.4, z + 9.0], [5.4, 3.1, z + 8.4], [1.4, 1.7, z], [1.4, 1.7, z], 24); }; },
  // 18 "and shook me out over the lake."
  //   Blocking: outside. Susan's sponge arm holds the rolled rug upright over the water beside her, Bruno's head poking out of the bottom, upside down; she shakes it twice — he drops out, flailing, into the lake.
  //   Camera: wide from the water, low; shake on the splash.
  (S, cam) => { const E = lake(S, 'day'); const SU = E.susan; const R = rug30(S); R.userData.roll(1); const G = R.userData.rollG; G.rotation.z = Math.PI / 2; const B = bruno(S, 'terror', [0, 0, 0]); B.root.rotation.z = Math.PI; const spl = splash30(S, 30);
    return (t, dur) => { E.update(t); const td = dur * 0.5, u = Math.max(0, t - td); const sh = t < td ? Math.sin(t * 15) * 0.55 * ramp(t, 0.1, 0.4) : Math.exp(-u * 5) * Math.sin(u * 15) * 0.4; const C = [10.3, 5.3 + sh, -4.6]; SU.update(t); SU.brow(-0.9); SU.eyes(0.65); SU.look(1, 0.1); SU.reach(1, [C[0], C[1] + 2.0, C[2]]); SU.arm(-1, { yaw: -62, pitch: -50, bend: 96 });
      R.position.set(C[0], C[1] - 1.25, C[2]); const fy = C[1] + 1.9 - 16 * u * u, hy = fy - 4.64, wet = hy < LAKE30.water - 0.6; B.root.position.set(C[0], Math.max(fy, 2.2), C[2] + (u > 0 ? 0.2 : 0)); B.root.visible = !wet; B.armR.visible = B.armL.visible = u > 0.12; B.setFace(u > 0 ? 'yell' : 'terror'); B.pose(u > 0 ? FLAIL(t) : { nod: Math.sin(t * 15) * 8 });
      const ts = td + Math.sqrt((C[1] + 1.9 - 4.64 - LAKE30.water) / 16); spl(t, ts, [C[0], LAKE30.water, C[2]], 1.6); camPath(cam, sm(t, 0, dur), [11.5, 1.6, 15.5], [10.6, 2.0, 14], [6.6, 3.8, -5], [7.0, 3.0, -5], 22); shake(cam, t, ts, 1.2); }; },
  // 19 "Susan! I live here!" I yelled.
  //   Blocking: Bruno, dripping, on the pier, yelling up at her with both arms thrown wide; the heron on its post behind him turns to look. Camera: from her deck (her point of view), slightly high, push in.
  (S, cam) => { const E = lake(S, 'day'); E.susan.root.visible = false; const B = bruno(S, 'yell', [0, 0, 2.7], 180); const H = heron30(S); H.position.set(...LAKE30.heron); H.rotation.y = -2.2; const dr = burst(S, 10, 0x9ad8f0, 0.07);
    return (t, dur) => { E.update(t); B.setFace(t < dur * 0.45 ? 'yell' : 'furious'); B.pose(ps(idle(t), talk(t, 1.3), hit([[0, { rUp: 20, lUp: 20 }], [0.25, { rUp: 78, lUp: 78, lean: 10, nod: -14 }], [dur * 0.5, { rUp: 40, lUp: 40, rFwd: 50, lFwd: 50, lean: 14, nod: -12 }]], t), { bob: Math.abs(Math.sin(t * 8)) * 0.06 })); dr(t % 0.5, 0, [0, 3.2, 2.7], { spread: 1.2, up: 0, life: 0.5, grav: 10 });
      H.update(t, { turn: lerp(0, 55, sm(t, 0.3, 0.7)), squint: 1 }); camPath(cam, sm(t, 0, dur), [2.0, 5.2, -5.0], [1.5, 5.0, -3.8], [0, 4.3, 2.7], [0, 4.4, 2.7], 30); }; },
  // 20 "She pulled up the gangplank."
  //   Blocking: toward Susan. Her door slams, the gangplank snaps up with an overshoot, her brows drop and the shutters close in a "hmph". Bruno (foreground, back 3/4) reaches out, then sags.
  //   Camera: low wide from the water behind him, small push.
  (S, cam) => { const E = lake(S, 'day'); const SU = E.susan; const B = bruno(S, 'stunned', [-1.2, 0, 4.4], 162);
    return (t, dur) => { E.update(t); const tp = dur * 0.3; SU.update(t, { shake: t > tp && t < tp + 0.25 ? 0.6 : 0 }); SU.rest(t); SU.door(lerp(0.5, 0, sm(t, 0.05, 0.2))); SU.plank(hn([[tp, 0], [tp + 0.4, 1]], t)); SU.brow(-0.9); SU.eyes(lerp(0.7, 0.05, sm(t, dur * 0.62, dur * 0.8))); SU.look(-0.4, -0.7);
      B.setFace(t > dur * 0.65 ? 'frown' : 'stunned'); B.pose(ps(idle(t), t < dur * 0.6 ? hit([[0.1, {}], [0.4, { rFwd: 84, lean: 8 }]], t) : hit([[dur * 0.6, { rFwd: 84, lean: 8 }], [dur * 0.85, POSES.slump]], t)));
      camPath(cam, sm(t, 0, dur), [3.6, 1.9, 13.8], [3.0, 2.2, 12.2], [0, 3.5, -5], [0, 3.7, -5], 22); }; },
  // 21 "I slept on the dock. A heron judged me."
  //   Blocking: night. (a) Bruno flat on the planks under a scrap of tarp, snoring; the heron on its post beside his head looks down at him. Susan is a dark shape behind, shutters closed. (b) close on the heron: it turns to us, narrows its eyes, and slowly shakes its head.
  //   Camera: (a) low medium, slow push; (b) close-up, locked.
  (S, cam) => { const E = lake(S, 'night'); const SU = E.susan; const B = bruno(S, 'sleeping', [0, 0, 0]); lie(B, 2.4, 0.56, 3.1, -90); const bl = box(S, [3.4, 0.5, 2.5], [4.6, 1.0, 3.1], std({ color: 0x2a6ad8, roughness: 0.5 }), { r: 0.2, solid: false, name: 'tarp' }); const H = heron30(S); H.position.set(...LAKE30.heron); H.rotation.y = -2.0; const Z = snoreZ(S); allow(S, ['bruno', 'tarp']);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.52]); E.update(t); SU.update(t); SU.eyes(0.03); SU.brow(-0.3); SU.rest(t); B.pose({ rFwd: 4, bob: 0, nod: Math.sin(t * 2) * 3 }); bl.scale.y = 1 + Math.sin(t * 2) * 0.08; Z.update(t, new THREE.Vector3(7.6, 1.8, 3.1), 1); E.keyAt(6.5, 4.2, 8.5, 0, 0xffe2c0, 1.1);
      if (k === 0) { H.update(t, { turn: 30, nod: 28, squint: 0.6 }); camPath(cam, lt, [7.4, 2.8, 14], [7.1, 2.5, 12.4], [6.5, 2.4, 3.6], [6.5, 2.5, 3.6], 26); }
      else { const u = lt * (dur * 0.48); H.update(t, { turn: lerp(30, -128, sm(u, 0, 0.3)) + (u > 0.55 ? Math.sin((u - 0.55) * 7) * 14 : 0), nod: lerp(28, 4, sm(u, 0, 0.3)), squint: 1 }); E.keyAt(8.6, 6, 9, 0, 0xffe2c0, 1.3); H.updateMatrixWorld(true); const hp = H.head.getWorldPosition(new THREE.Vector3()); camPath(cam, lt, [hp.x + 1.4, hp.y + 0.3, hp.z + 6.2], [hp.x + 1.2, hp.y + 0.3, hp.z + 5.6], [hp.x + 0.1, hp.y - 0.15, hp.z], [hp.x + 0.1, hp.y - 0.15, hp.z], 36); } }; },
  // 22 "By morning, she was the cleanest boat on Loon Lake."
  //   Blocking: morning. Susan gleams: sparkles on every corner, flower boxes under her eyes, bubbles from the chimney; the mop arm polishes her own sign while the sponge arm buffs an eye rim. Bruno sits up on the pier in his tarp, hair flat, and stares.
  //   Camera: crane up from the waterline, push.
  (S, cam) => { const E = lake(S, 'morning'); const SU = E.susan; const B = bruno(S, 'stunned', [-6.6, 0, 3.4], 150, BRUNO_TARP);
    return (t, dur) => { E.update(t); SU.update(t, { bubbles: 1, sparkle: 1 }); SU.eyes(0.9); SU.brow(0.4); SU.look(Math.sin(t * 1.4) * 0.5, 0.5); SU.reach(-1, [-2.2 + Math.sin(t * 5) * 1.8, 7.9, -5.3]); SU.reach(1, [3.7 + Math.cos(t * 6) * 0.25, 4.6 + Math.sin(t * 6) * 1.0, -5.2]);
      B.pose(ps(idle(t), hit([[0.3, {}], [0.7, { lean: -6, nod: -10 }]], t))); camPath(cam, sm(t, 0, dur), [-5.4, 0.5, 17], [-3.0, 3.4, 13.6], [0, 3.6, -6], [0, 4.4, -6], 22); }; },
  // 23 "People came just to look at her."
  //   Blocking: (a) three visitors on the pier — a woman with a camera, a man pointing, a kid bouncing — all looking up at her (awe). A flash pops. (b) toward Susan: she flutters her shutters and waves the mop; the visitors' backs in the foreground.
  //   Camera: (a) from her deck, wide lens; (b) low wide from the water, push.
  (S, cam) => { const E = lake(S, 'morning'); const SU = E.susan; const A = tourA(S, 'awe', [-2.5, 0, 3.6], 172), Bq = tourB(S, 'ooh', [2.5, 0, 3.6], -172), K = tourKid(S, 'sparkle', [0, 0, 1.5], 180); const camB = box(S, [0.6, 0.42, 0.3], [0, 0, 0], std({ color: 0x1a1a1e }), { r: 0.05, solid: false, name: 'camera' });
    const fl = new THREE.PointLight(0xffffff, 0, 30, 1.4); S.add(fl); allow(S, ['tourA', 'camera']);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.5]); E.update(t); SU.update(t, { bubbles: 1, sparkle: 1 }); const tf = dur * 0.22; SU.eyes(k ? 0.55 + Math.abs(Math.sin(t * 9)) * 0.45 : 0.9); SU.brow(0.6); SU.look(0, -0.6); SU.reach(-1, [-7.2 + Math.sin(t * 7) * 1.4, 7.4, -4.4]); SU.arm(1, { yaw: 62, pitch: -50, bend: 96 });
      A.pose(ps(idle(t), { rFwd: 118, lFwd: 118, rUp: -20, lUp: -20, nod: -8 })); const pa = pinky(A, 'R'); camB.position.set(-2.5, pa.y + 0.25, pa.z - 0.3); fl.position.set(-2.5, 4.4, 2.6); fl.intensity = Math.max(0, 1 - Math.abs(t - tf) * 12) * 260;
      Bq.pose(ps(idle(t, 1, 2), hit([[0.1, {}], [0.45, { rFwd: 96, rUp: 18, nod: -12 }]], t))); Bq.setFace(t > dur * 0.3 ? 'awe' : 'ooh'); K.pose(ps(idle(t, 1, 4), { rUp: 130 + Math.sin(t * 12) * 16, bob: Math.abs(Math.sin(t * 7)) * 0.3, nod: -16 }));
      if (k === 0) camPath(cam, lt, [6.4, 4.6, -4.4], [5.8, 4.4, -3.9], [-0.5, 3.4, 3.0], [-0.5, 3.5, 3.0], 18); else camPath(cam, lt, [1.0, 2.2, 15.4], [0.7, 2.6, 13.8], [0, 3.9, -5], [0, 4.1, -5], 24); }; },
  // 24 "The harbormaster pinned a ribbon on her door."
  //   Blocking: Finch on her deck pins a blue rosette to the red door (leaning in, 3/4 back), steps back, turns to us and salutes it (proud). Susan goes cross-eyed watching his hands, then her bulbs glow.
  //   Camera: medium from the pier, slow push; her eyes above him.
  (S, cam) => { const E = lake(S, 'morning'); const SU = E.susan; const F = finch(S, 'determined', [-2.4, 0, -4.1], 128); const sp = burst(S, 16, 0x7ab0ff, 0.12);
    return (t, dur) => { E.update(t); const tp = dur * 0.4, tb = dur * 0.6; SU.update(t, { sparkle: 1 }); SU.ribbon(t > tp); SU.eyes(0.9); SU.brow(t > tp ? 0.8 : 0.2); SU.look(t < tb ? -0.3 : 0, t < tb ? -1 : -0.4); SU.lit(sm(t, tp, tp + 0.4) * 0.8); SU.rest(t); sp(t, tp, [0, 1.6, -5.6], { spread: 1.6, up: 1, life: 0.6 });
      F.root.rotation.y = lerp(128, 24, sm(t, tb, tb + 0.4)) * D; F.root.position.z = lerp(-4.1, -3.4, sm(t, tb, tb + 0.4)); F.root.position.x = lerp(-2.4, -2.0, sm(t, tb, tb + 0.4)); F.setFace(t > tb ? 'proud' : 'determined'); F.pose(ps(idle(t), t < tb ? hit([[0.05, { rFwd: 40 }], [tp - 0.1, { rFwd: 92, rUp: -8, lean: 12, nod: 6 }], [tp, { rFwd: 98, rUp: -8, lean: 16, nod: 8 }]], t) : hit([[tb + 0.3, {}], [tb + 0.6, { rFwd: 150, rUp: -32, nod: -6 }]], t)));
      camPath(cam, sm(t, 0, dur), [1.4, 2.6, 6.2], [1.0, 2.9, 4.6], [-1.1, 3.1, -5.5], [-1.1, 3.3, -5.5], 24); }; },
  // 25 "Tidiest boat I've ever seen. Who's the owner?"
  //   Blocking: (a) Finch on the pier, clipboard under his arm, talking to the little crowd, thumb over his shoulder at the gleaming boat. (b) wider: he looks left, then right, for the owner; a visitor shrugs.
  //   Camera: (a) medium 3/4, push; (b) wide two-shot with Susan between them.
  (S, cam) => { const E = lake(S, 'morning', { ribbon: true }); const SU = E.susan; const F = finch(S, 'cheerful', [-2.5, 0, 2.9], 14), A = tourA(S, 'happy', [2.6, 0, 2.9], -30);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.55]); const tc = dur * 0.55; E.update(t); SU.update(t, { sparkle: 1, bubbles: 0.6 }); SU.eyes(0.75); SU.brow(0.6); SU.look(-0.4, -0.6); SU.rest(t); SU.lit(0.5);
      F.setFace(k ? 'eyebrow' : 'cheerful'); F.pose(ps(idle(t), talk(t), k ? track([[tc, { turn: -40 }], [tc + (dur - tc) * 0.5, { turn: 46 }], [dur, { turn: 10 }]], t) : hit([[0.1, {}], [0.45, { rUp: 56, rFwd: -30, tilt: 5 }]], t), { lFwd: 30, lUp: 12 }));
      A.setFace(k && t > tc + 0.4 ? 'confused' : 'happy'); A.pose(ps(idle(t, 1, 3), k ? hit([[tc + 0.4, {}], [tc + 0.7, POSES.shrug]], t) : {}, look(lookAt(A, hd(F)))));
      if (k === 0) faceCam(cam, lt, hd(F), 14, { dist: 8.6, lens: 30, side: 0.9, push: 1.0, look: -0.5 }); else two(cam, lt, 0, 3.8, 2.9, { dist: 15, lens: 24, dx: -0.6 }); }; },
  // 26 "Me," I said. I was wearing a tarp.
  //   Blocking: (a) close: Bruno, a lily pad on his flattened hair, raises one finger and says it with a straight face. (b) cut wide: all of him — a blue tarp for a cape, bare dignity; the heron beside him looks him up and down.
  //   Camera: (a) front close-up; (b) wide low, slight pull back.
  (S, cam) => { const E = lake(S, 'morning', { ribbon: true }); const SU = E.susan; const B = bruno(S, 'chill', [5.4, 0, 2.9], -16, BRUNO_TARP); const pad = new THREE.Mesh(new THREE.CircleGeometry(0.62, 14, 0.3, 5.7), std({ color: 0x3a8a4a, side: THREE.DoubleSide })); pad.rotation.x = -Math.PI / 2 + 0.2; pad.position.set(0.1, 1.02, 0.05); B.headMesh.add(pad); const H = heron30(S); H.position.set(...LAKE30.heron); H.rotation.y = -2.4; const dr = burst(S, 8, 0x9ad8f0, 0.07);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.42]); E.update(t); SU.update(t, { sparkle: 1 }); SU.rest(t); SU.eyes(0.6); SU.brow(-0.3); SU.look(0.9, -0.5); B.setFace(k ? 'fakesmile' : 'chill'); B.pose(ps(idle(t), k ? {} : talk(t), hit([[0, { rFwd: 60 }], [0.25, { rFwd: 150, rUp: -6 }]], t)));
      dr(t % 0.6, 0, [5.4, 3, 2.9], { spread: 1.0, up: 0, life: 0.6, grav: 9 }); H.update(t, { turn: -10, nod: k ? lerp(-8, 30, sm(lt, 0.2, 0.8)) : 0, squint: 1 });
      if (k === 0) faceCam(cam, lt, hd(B), -16, { dist: 6.4, lens: 36, side: 0.5, push: 0.5, up: 0.3 }); else camPath(cam, lt, [4.0, 2.2, 13], [3.7, 2.4, 14], [6.2, 3.3, 3], [6.2, 3.3, 3], 26); }; },
  // 27 "He laughed for a long time."
  //   Blocking: two-shot on the pier: Finch doubled over, slapping his knee, coming up for air and going again; Bruno in his tarp beside him, deadpan, eyes rolling. Between them, behind, Susan's shutters sit smugly half down.
  //   Camera: two-shot, slow push.
  (S, cam) => { const E = lake(S, 'morning', { ribbon: true }); const SU = E.susan; const F = finch(S, 'haha', [-2.7, 0, 2.9], 52), B = bruno(S, 'flat', [2.7, 0, 2.9], -52, BRUNO_TARP);
    return (t, dur) => { E.update(t); SU.update(t, { sparkle: 1, bubbles: 0.5 }); SU.rest(t); SU.eyes(0.5); SU.brow(0.5); SU.look(0.5, -0.7); const w = Math.sin(t * 2.2) * 0.5 + 0.5;
      F.pose(ps(idle(t), { lean: 10 + w * 22, nod: w * 14 - 8, bob: Math.abs(Math.sin(t * 11)) * 0.1, lFwd: 30 + Math.max(0, Math.sin(t * 11)) * 40, rUp: 14, rFwd: 20 })); B.setFace(t > dur * 0.6 ? 'eyeroll' : 'flat'); B.pose(ps(idle(t, 0.6, 2), look(lookAt(B, hd(F)), t < dur * 0.6 ? 0.5 : 0.1)));
      two(cam, sm(t, 0, dur), 0, 3.9, 2.9, { dist: 15, lens: 24, push: 1.4 }); }; },
  // 28 "So I made a plan. I would get clean."
  //   Blocking: (a) close on Bruno: the deadpan hardens into resolve, a fist comes up. (b) he marches off down the pier toward the bait shack, tarp flapping; the heron's head follows him.
  //   Camera: (a) close-up push; (b) wide tracking from the water.
  (S, cam) => { const E = lake(S, 'morning', { ribbon: true }); const SU = E.susan; const B = bruno(S, 'flat', [2.7, 0, 2.9], -20, BRUNO_TARP); const H = heron30(S); H.position.set(...LAKE30.heron); H.rotation.y = -2.4;
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.5]); const tc = dur * 0.5; E.update(t); SU.update(t, { sparkle: 1 }); SU.rest(t); SU.eyes(0.6); SU.look(0.6, -0.6);
      if (k === 0) { place(B, 2.7, 0, 2.9, -20); B.setFace(t > tc * 0.4 ? 'determined' : 'flat'); B.pose(ps(idle(t), hit([[tc * 0.4, {}], [tc * 0.4 + 0.3, { rFwd: 130, rUp: -4, nod: -6 }]], t), anticipate(t, tc * 0.4 + 0.1))); faceCam(cam, lt, hd(B), -20, { dist: 6.8, lens: 36, side: 0.6, push: 1.2 }); H.update(t, {}); }
      else { const x = lerp(-1.5, 4.2, lt); place(B, x, 0, 2.2, 70); B.setFace('determined'); const w = walk(t, 1.5, 42); B.pose(ps(w, { lean: 8, rUp: 10, lUp: 10 })); H.update(t, { turn: lerp(40, -20, lt), nod: 14, squint: 1 }); camPath(cam, lt, [x + 8.0, 3.2, 9.5], [x + 7.6, 3.2, 9.2], [x + 0.6, 3.6, 2.4], [x + 0.6, 3.6, 2.4], 26); } }; },
  // 29 "I scrubbed up in the bait shop sink."
  //   Blocking: BAIT & TACKLE. Bruno in front of the sink, a helmet of suds on his head, scrubbing his hair with both hands, elbows going; bubbles drift up past the LIVE BAIT fridge. He winces, then scrubs harder.
  //   Camera: medium, slow push from the shop floor.
  (S, cam) => { const E = baitShop30(S); const B = bruno(S, 'wince', [BAIT30.sink[0], 0, -2.5], 0); const fm = std({ color: 0xffffff, roughness: 0.6 }); [[0, 0.95, 0, 0.5], [0.4, 0.8, 0.1, 0.36], [-0.42, 0.82, 0.05, 0.38], [0.1, 0.85, -0.4, 0.4], [-0.1, 1.25, 0.1, 0.3], [0.3, 1.12, -0.15, 0.26]].forEach(([x, y, z, r]) => { const s = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), fm); s.position.set(x, y, z); B.headMesh.add(s); }); const bu = burst(S, 14, 0xe8f6ff, 0.12);
    return (t, dur) => { E.update(t); const s = Math.sin(t * 15); B.setFace(Math.sin(t * 3.2) > 0.2 ? 'wince' : 'determined'); B.pose(ps(idle(t), { rFwd: 158 + s * 8, lFwd: 158 - s * 8, rUp: 22 + s * 8, lUp: 22 - s * 8, nod: 4 + s * 2, bob: Math.abs(s) * 0.05, tilt: s * 3, lean: 4 })); bu(t % 0.7, 0, [BAIT30.sink[0], 5.6, -2.4], { spread: 1.6, up: 2.2, life: 0.7, grav: -1 });
      camPath(cam, sm(t, 0, dur), [0.2, 4.2, 7.2], [0.9, 4.4, 5.6], [2.5, 4.1, -2.5], [2.5, 4.3, -2.5], 28); }; },
  // 30 "Suit. Tie. Hair combed. I even flossed."
  //   Blocking: four jump cuts on a new man: (1) full figure in a navy suit, hands on hips; (2) the tie pulled tight; (3) a hand smooths the combed hair, a glint; (4) both hands floss, a huge grin.
  //   Camera: wide → chest → face → tighter face, each a small punch-in.
  (S, cam) => { const E = baitShop30(S); const B = bruno(S, 'cocky', [0.4, 0, 0.6], 0, BRUNO_SUIT); const sp = burst(S, 10, 0xffffff, 0.1); const fl = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1, 5), new THREE.MeshBasicMaterial({ color: 0xffffff })); S.add(fl); const up = new THREE.Vector3(0, 1, 0);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.2, 0.42, 0.72]); E.update(t); const t0 = [0, 0.2, 0.42, 0.72][k] * dur, u = t - t0, h = hd(B); fl.visible = k === 3;
      if (k === 0) { B.setFace('cocky'); B.pose(ps(idle(t), hit([[0, { bob: -0.25 }], [0.22, POSES.hips]], t))); camPath(cam, lt, [0.6, 3.0, 10.4], [0.5, 3.0, 9.8], [0.4, 2.8, 0.6], [0.4, 2.8, 0.6], 24); }
      else if (k === 1) { B.setFace('determined'); B.pose(ps(idle(t), { rFwd: 108, lFwd: 108, rUp: -30, lUp: -30 }, hit([[t0, {}], [t0 + 0.2, { nod: 12, bob: -0.05 }], [t0 + 0.4, { nod: -4 }]], t))); camPath(cam, lt, [0.6, 4.0, 5.9], [0.5, 4.0, 5.5], [0.4, 3.8, 0.6], [0.4, 3.8, 0.6], 36); }
      else if (k === 2) { B.setFace('smug'); B.pose(ps(idle(t), hit([[t0, { rFwd: 150, rUp: -30 }], [t0 + 0.4, { rFwd: 168, rUp: 6, tilt: -5 }]], t))); sp(t, t0 + 0.3, [h[0] + 0.5, h[1] + 0.8, h[2] + 0.4], { spread: 0.9, up: 0.5, life: 0.5 }); faceCam(cam, lt, h, 0, { dist: 6.6, lens: 38, side: -0.5, push: 0.5 }); }
      else { B.setFace('cheese'); const s = Math.sin(t * 16) * 9; B.pose(ps(idle(t), { rFwd: 122 + s, lFwd: 122 - s, rUp: 14, lUp: 14, nod: -4 })); const a = pinky(B, 'R'), b = pinky(B, 'L'); a.y += 0.25; b.y += 0.25; fl.position.copy(a).add(b).multiplyScalar(0.5); fl.scale.y = a.distanceTo(b); fl.quaternion.setFromUnitVectors(up, b.clone().sub(a).normalize()); faceCam(cam, lt, h, 0, { dist: 6.0, lens: 42, side: 0.4, push: 0.5 }); } }; },
  // 31 "Susan lowered the gangplank. Slowly."
  //   Blocking: (a) toward Susan: the gangplank creaks down a notch at a time; her shutters are half down, pupils fixed on the man in the suit (foreground, back to us, tugging his cuffs). (b) reverse: Bruno's fixed, hopeful smile; he swallows.
  //   Camera: (a) low wide, slow push; (b) from her deck, close.
  (S, cam) => { const E = lake(S, 'day', { ribbon: true }); const SU = E.susan; const B = bruno(S, 'fakesmile', [1.9, 0, 3.4], 180, BRUNO_SUIT);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.62]); E.update(t); SU.update(t, { sparkle: 1 }); SU.rest(t); const st = Math.floor(clamp01(t / (dur * 0.6)) * 4) / 4, f = clamp01(t / (dur * 0.6)) * 4 % 1; SU.plank(1 - Math.min(1, st + sm(f, 0, 0.5) * 0.25)); SU.eyes(0.5); SU.brow(-0.5); SU.look(0.05, -0.75);
      B.setFace(k && lt > 0.5 ? 'nervous' : 'fakesmile'); B.pose(ps(idle(t), { rFwd: 40, lFwd: 40, rUp: -24, lUp: -24 }, k ? hit([[dur * 0.8, {}], [dur * 0.9, { nod: 10 }], [dur, { nod: 0 }]], t) : {}));
      if (k === 0) camPath(cam, lt, [-0.4, 1.8, 13.5], [-0.2, 2.1, 12], [0, 3.4, -5], [0, 3.6, -5], 22); else camPath(cam, lt, [3.0, 5.0, -4.2], [2.7, 4.9, -3.4], [1.9, 4.4, 3.4], [1.9, 4.4, 3.4], 32); }; },
];
function mx(t, dur) { return -4.5 + (Math.sin(t * 2.4) * 0.5 + 0.5) * 9; }
