// Episode 080 (Something Lives in the Deep End) shared cast + helpers
import * as THREE from 'three';
import { D, HAIR_COLORS, idle, walk, lido80, deep80, bub80, floatie80, whistle80, clip80, towel80, L80, D80, slideAt80, splash52, glow44, crowd33 } from '../../engine/kit.js';
import { mk, ps, clamp01, ramp, sm, lerp, lerp3, place, hd, hw, allow, hn, sml, shake, look, face, hand, hold, hold2, LK, C, rnd, faceCam, flash, scene, SITP, supine, prone, go, runTo, CHEER } from '../069-presents/common.js';
export { mk, ps, clamp01, ramp, sm, lerp, lerp3, place, hd, hw, allow, hn, sml, shake, look, face, hand, hold, hold2, LK, C, rnd, faceCam, flash, scene, SITP, supine, prone, go, runTo, CHEER, L80, D80, slideAt80 };

// Ray (narrator), 52, the night lifeguard: tan skin, salt-and-pepper buzz cut, grey walrus moustache; RED lifeguard tee, YELLOW shorts, a white cap, a yellow wristband; a whistle.
export const RAY = { skin: 'tan', shirt: 0xe0282a, shirtStyle: 'tee', pants: 0xffc81e, pantsStyle: 'plain', hair: 'buzz', hairCol: HAIR_COLORS.saltpepper, beard: 'walrus', beardCol: HAIR_COLORS.gray, outfit: [['cap', { col: 0xf8f6f0 }], ['wristband', { col: 0xffd21e }]] };
// Doreen (the pool manager), 60: pale skin, platinum bob, glasses, wrinkles; TEAL blazer, purple trousers, a pink scarf; a clipboard.
export const DOREEN = { skin: 'pale', shirt: 0x1e8a8a, shirtStyle: 'blazer', pants: 0x6a4a9a, pantsStyle: 'plain', hair: 'bob', hairCol: HAIR_COLORS.platinum, wrinkles: true, outfit: ['glasses', ['scarf', { col: 0xff7ab0 }]] };
// the beginner class
export const KIDS = [
  { skin: 'brown', shirt: 0xffd23a, shirtStyle: 'tee', pants: 0x3a7ad8, pantsStyle: 'plain', hair: 'puffs', hairCol: HAIR_COLORS.black, rosy: true, outfit: [['goggles', { col: 0xff5a8a }]] },
  { skin: 'light', shirt: 0x4ab85a, shirtStyle: 'stripes', pants: 0xf27a2a, pantsStyle: 'plain', hair: 'spiky', hairCol: HAIR_COLORS.ginger, freckles: true, rosy: true },
  { skin: 'yellow', shirt: 0xb07af0, shirtStyle: 'tee', pants: 0x2ab8b0, pantsStyle: 'plain', hair: 'pigtails', hairCol: HAIR_COLORS.darkbrown, rosy: true, outfit: [['lifevest', { col: 0xff7a1e }]] }];
export const CAST = { Ray: RAY, Doreen: DOREEN, 'Kid 1': KIDS[0], 'Kid 2': KIDS[1], 'Kid 3': KIDS[2] };
export const ray = (S, f, pos, ry = 0, o = RAY) => mk(S, o, 'ray', f, pos, ry);
export const doreen = (S, f, pos, ry = 0) => { const A = mk(S, DOREEN, 'doreen', f, pos, ry, 0.95); const cb = clip80(); S.add(cb); A.clip = cb; A.U = (side = 'L') => { hold(cb, A, side, 0.3, 0, 0.35); cb.rotation.set(-0.5, A.root.rotation.y, 0); }; return A; };
export const kid = (S, i, f, pos, ry = 0) => mk(S, KIDS[i], 'kid' + i, f, pos, ry, 0.7);
export const far = (cam, f = 2600) => { cam.far = f; cam.near = 0.3; cam.updateProjectionMatrix(); };
export const CT = (cam, pos, lk, lens) => C(cam, 0, pos, pos, lk, lk, lens);
export const WL = L80.wl;
// the world: LIDO(S, cam, [x, z] focus, { time, … }) → E
export const LIDO = (S, cam, O = [0, 0], o = {}) => { const E = lido80(S, o); far(cam); E.focus(O[0], O[1], 0, o.area || 46); return E; };
export const DEEP = (S, cam, o = {}) => { const E = deep80(S, o); far(cam, 400); return E; };

// ---- BUBBLES ----
export const POOLC = [0, -24];                                   // where it lives: the middle of the deep end
// mon(S, o) → B at the deep end; B.y(rise) sets how far the body is out of the water (0 = waterline at its origin; −17 = just under)
export const mon = (S, o = {}) => { const B = bub80(S, o); B.root.position.set(POOLC[0], WL, POOLC[1]); B.at = (x, y, z, ry = 0) => { B.root.position.set(x, y, z); B.root.rotation.y = ry * D; }; return B; };
// grip points on the coping round the deep end, one per arm
export const GRIP = [[12.5, 0.5, -19.5], [12.5, 0.5, -14], [-12.5, 0.5, -15.5], [-12.5, 0.5, -21.5], [-12.5, 0.5, -28], [-2.5, 0.5, -34.5], [12.5, 0.5, -31.5], [12.5, 0.5, -25.5]];
// arm layouts: 'wall' (holding the edge), 'up' (all raised), 'float' (spread on the water), 'low' (resting just under the surface), 'hide'
export const arms = (B, t, mode = 'wall', { k = 1, skip = [], h = 12, r = 1, wig = 0.5, out = 9 } = {}) => { const [rx, ry, rz] = B.root.position.toArray(), s = B.root.scale.x; for (let i = 0; i < 8; i++) { if (skip.includes(i)) continue; if (mode === 'hide') { B.hide(i); continue; } B.arms[i].off = false; const a = i / 8 * 6.283 + 0.39 + B.root.rotation.y, cx = Math.cos(a), cz = Math.sin(a);
    if (mode === 'wall') B.arm(i, { to: GRIP[i], up: 3.2 + Math.sin(t * 9 + i) * 0.12, wig: 0.14, t, r, k });
    else if (mode === 'up') B.arm(i, { to: [rx + cx * (out + 3) * s, ry + (h + Math.sin(t * 2.2 + i * 1.3) * 1.6) * s, rz + cz * (out - 1) * s], up: 2 * s, side: [cx * 7 * s, 0, cz * 7 * s], wig: wig * s, t, r, k });
    else if (mode === 'float') B.arm(i, { to: [rx + cx * (out + 7) * s, ry + 0.2, rz + cz * (out + 7) * s], up: 1.2, wig: 0.5 * s, t, r, k });
    else if (mode === 'low') B.arm(i, { to: [rx + cx * out * s, ry - 2.5 * s, rz + cz * out * s], up: 1.5 * s, wig: 0.4 * s, t, r, k });
    else if (mode === 'legs') B.arm(i, { to: [rx + cx * 6.4 * s, 0.25 * s, rz + cz * 6.4 * s], up: 3.4 * s, side: [cx * 2.6 * s, 0, cz * 2.6 * s], wig: 0.12 * s, t, r, k }); } };
// two yellow eye-glows just under the surface: eg = eyeGlow(S); eg(k, [x, z])
export const eyeGlow = (S) => { const a = glow44(0xffd21e, 3.2, 0), b = glow44(0xffd21e, 3.2, 0); S.add(a, b); return (k, [x, z], w = 3) => { a.material.opacity = b.material.opacity = k; a.position.set(x - w, WL + 0.25, z); b.position.set(x + w, WL + 0.25, z); }; };
// a ripple ring on the water: rp = ripple(S); rp(t, t0, [x, z], r, life)
export const ripple = (S, col = 0xffffff) => { const m = new THREE.Mesh(new THREE.RingGeometry(0.82, 1, 40), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide })); m.rotation.x = -Math.PI / 2; S.add(m); return (t, t0, [x, z], r = 5, life = 1.2, y = WL + 0.06) => { const u = (t - t0) / life; m.visible = u >= 0 && u < 1; if (!m.visible) return; m.position.set(x, y, z); m.scale.setScalar(r * (0.15 + 0.85 * (1 - Math.pow(1 - u, 2)))); m.material.opacity = 0.75 * (1 - u); }; };
export const splash = (S, n = 34) => splash52(S, n, 0xeaf8ff);
// a floatie bobbing on the water
export const bobF = (f, t, x, z, ry = 0, ph = 0, y = WL + 0.35) => { f.position.set(x, y + Math.sin(t * 2.1 + ph) * 0.08, z); f.rotation.set(Math.sin(t * 1.7 + ph) * 0.05, ry, Math.cos(t * 1.4 + ph) * 0.05); };
export const fl = (S, kind, s = 1, o) => { const f = floatie80(kind, s, o); S.add(f); return f; };
// a rope between two points (rebuilt every frame)
export const rope = (S, col = 0xe8d8a8) => { const mat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.9 }); let tube = new THREE.Mesh(new THREE.BufferGeometry(), mat); tube.frustumCulled = false; tube.castShadow = true; S.add(tube); return (pts, r = 0.09, sag = 0) => { const P = pts.map(p => new THREE.Vector3(...p)); if (sag && P.length === 2) { const m = P[0].clone().lerp(P[1], 0.5); m.y -= sag; P.splice(1, 0, m); } tube.geometry.dispose(); tube.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 22, r, 5); tube.visible = true; }; };
// swimming strokes (use with prone(A, k))
export const SWIM = (t, k = 1, sp = 9) => ({ rUp: 150 + Math.sin(t * sp) * 28 * k, lUp: 150 - Math.sin(t * sp) * 28 * k, rLeg: Math.sin(t * sp * 1.6) * 22 * k, lLeg: -Math.sin(t * sp * 1.6) * 22 * k, nod: -38 });
// the swimmers going home / a class: crowd33 wrapper → update(t, fn)
export const people = (S, n, seed = 3) => crowd33(S, n, { seed });
export const whistle = (S) => { const w = whistle80(); w.scale.setScalar(1.5); S.add(w); return w; };
export const towel = (S, col) => { const w = towel80(col); S.add(w); return w; };
// the little monsters in the car park: mini(S, i) → B (scaled), standing on its arms; call miniU(B, t, towel) every frame
const MC = [[0xe86a8a, 0xffe8d8, 0x8a4ad0, 0xffd0e0], [0x6a8ae8, 0xe8f0ff, 0xffd21e, 0xb0d0ff], [0xf2a03a, 0xfff0c8, 0xd8382a, 0xffe08a], [0x8a5ad0, 0xf0e0ff, 0x5ad8c8, 0xd0b0ff], [0x4ab86a, 0xf0ffd8, 0xff7a4a, 0xd8f08a], [0xd8584a, 0xffe8d0, 0x3a8ae8, 0xffb0a0]];
export const mini = (S, i, pos, s, ry = 0) => { const c = MC[i % 6]; const B = bub80(S, { s, col: c[0], belly: c[1], crest: c[2], spot: c[3], n: 12, name: 'mini' + i, floaties: false }); B.root.position.set(pos[0], 6.6 * s, pos[1]); B.root.rotation.y = ry * D; B.tw = towel(S, [0xff5a4a, 0x3a8ae8, 0xffb02a, 0x5ac86a, 0xb07af0][i % 5]); B.tw.scale.setScalar(s * 3.2); B.i = i; return B; };
export const miniU = (B, t, { wave = 0, lookAt = [0, 0], smile = 0.6, hop = 0 } = {}) => { const s = B.root.scale.x, i = B.i; B.pose({ y: Math.abs(Math.sin(t * 5 + i)) * hop, smile, look: lookAt, brow: -0.4, blush: 0.5, tilt: Math.sin(t * 1.3 + i) * 2, roll: Math.sin(t * 1.1 + i * 2) * 3 }); arms(B, t, 'legs', { skip: [1, 2] }); const [rx, ry, rz] = B.root.position.toArray(); const a1 = 1 / 8 * 6.283 + 0.39 + B.root.rotation.y, a2 = 2 / 8 * 6.283 + 0.39 + B.root.rotation.y;
  const tp = [rx + Math.cos(a1) * 8.6 * s, ry + (1.5 + Math.sin(t * 2 + i) * 0.4) * s, rz + Math.sin(a1) * 8.6 * s]; B.arm(1, { to: tp, up: 2 * s, wig: 0.1 * s, t }); B.tw.position.set(tp[0], tp[1] - 3.6 * s, tp[2]); B.tw.rotation.y = B.root.rotation.y;
  B.arm(2, { to: [rx + Math.cos(a2) * 8 * s, ry + (wave ? 9 + Math.sin(t * 9) * 2.2 : 0.5) * s, rz + Math.sin(a2) * 8 * s], up: 3 * s, wig: 0.2 * s, t }); B.update(t + i); };
