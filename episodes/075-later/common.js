// Episode 075 (Everything I Put Off Is Chasing Me) shared cast + helpers
import * as THREE from 'three';
import { D, HAIR_COLORS, someday75, unit75, nook75, chore75, horde75, plates75, letters75, pop75, hillY75, SD75, U75, N75 } from '../../engine/kit.js';
import { mk, ps, clamp01, ramp, sm, lerp, lerp3, place, hd, hw, allow, hn, sml, shake, look, face, hand, hold, hold2, LK, C, rnd, faceCam, flash, scene, SITP, supine, prone, go, runTo, CHEER } from '../069-presents/common.js';
export { mk, ps, clamp01, ramp, sm, lerp, lerp3, place, hd, hw, allow, hn, sml, shake, look, face, hand, hold, hold2, LK, C, rnd, faceCam, flash, scene, SITP, supine, prone, go, runTo, CHEER, SD75, U75, N75, hillY75 };

// Walt (narrator), 45: light skin, salt-and-pepper comb-over, auburn moustache; ORANGE Hawaiian shirt, khaki trousers, brown sandals-boots, a teal wristband; a water bottle.
export const WALT = { skin: 'light', shirt: 0xf07a2a, shirtStyle: 'hawaiian', pants: 0xb8a878, pantsStyle: 'plain', hair: 'combover', hairCol: HAIR_COLORS.saltpepper, beard: 'mustache', beardCol: HAIR_COLORS.auburn, outfit: [['boots', { col: 0x6a4a2a }], ['wristband', { col: 0x3ab8a8 }]] };
// Carol (next door), 44: brown skin, black bun, glasses; SKY-BLUE sweater, cream trousers, a yellow scarf.
export const CAROL = { skin: 'brown', shirt: 0x4aa8e8, shirtStyle: 'sweater', pants: 0xf2ead8, pantsStyle: 'plain', hair: 'bun', hairCol: HAIR_COLORS.black, outfit: ['glasses', ['scarf', { col: 0xf2c030 }], ['boots', { col: 0x3a6ab8 }]] };
// Hal (the neighbour with the hammock), 60: yellow skin, grey buzz cut, stubble; green tee, denim overalls, a straw cowboy hat. GREEN.
export const HAL = { skin: 'yellow', shirt: 0x4a9a4a, shirtStyle: 'tee', pants: 0x3a5a8a, pantsStyle: 'jeans', hair: 'buzz', hairCol: HAIR_COLORS.gray, beard: 'stubble', wrinkles: true, outfit: [['overalls', { col: 0x3a5a8a }], ['cowboyhat', { col: 0xe8c880 }], ['boots', { col: 0x5a3a1e }]] };
// the boss, 58: pale, grey balding hair, moustache; NAVY blazer, red tie.
export const BOSS = { skin: 'pale', shirt: 0x2a3a6a, shirtStyle: 'blazer', pants: 0x22283a, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.gray, beard: 'mustache', beardCol: HAIR_COLORS.gray, wrinkles: true, outfit: [['tie', { col: 0xd8281e }]] };
// Walt's sister, 40: tan skin, a PINK shower cap, white bathrobe.
export const SIS = { skin: 'tan', shirt: 0xfbf6ee, shirtStyle: 'plain', pants: 0xfbf6ee, pantsStyle: 'plain', hair: 'bob', hairCol: HAIR_COLORS.auburn, freckles: true, outfit: [['beanie', { col: 0xff8ab8 }]] };
export const COLL = [{ skin: 'brown', shirt: 0xb87ae0, shirtStyle: 'shirt', pants: 0x3a3a44, pantsStyle: 'plain', hair: 'afro', hairCol: HAIR_COLORS.black, outfit: ['glasses'] }, { skin: 'tan', shirt: 0x5ac08a, shirtStyle: 'sweater', pants: 0x4a4a5a, pantsStyle: 'plain', hair: 'ponytail', hairCol: HAIR_COLORS.blonde }];
export const CAST = { Walt: WALT, Carol: CAROL, Hal: HAL, Boss: BOSS, Sister: SIS, 'Colleague': COLL[0] };

export const walt = (S, f, pos, ry = 0, o = WALT) => mk(S, o, 'walt', f, pos, ry);
export const carol = (S, f, pos, ry = 0, o = CAROL) => mk(S, o, 'carol', f, pos, ry, 0.97);
export const far = (cam, f = 2600) => { cam.far = f; cam.near = 0.3; cam.updateProjectionMatrix(); };
// the world: W(S, cam, [x, z] focus, { time, mess, … })
export const W = (S, cam, O = [0, 4], o = {}) => { const E = someday75(S, o); far(cam); E.focus(O[0], O[1]); return E; };
// a chore: ch(S, kind, [x, y, z], ryDeg, opts)
export const ch = (S, kind, pos = [0, 0, 0], ry = 0, o = {}) => { const g = chore75(kind, o); g.position.set(...pos); g.rotation.y = ry * D; S.add(g); return g; };
export const setC = (G, x, y, z, ry) => { G.position.set(x, y, z); if (ry !== undefined) G.rotation.y = ry * D; };
// a chore running a → b between t0 and t1 (o.sp = leg speed)
export const choreTo = (G, t, a, b, t0, t1, o = {}) => { const [x, y, z, ry, mv] = go(t, a, b, t0, t1, o.e || 0); G.position.set(x, y, z); G.rotation.y = ry * D; G.userData.anim(t, { run: mv ? (o.sp ?? 14) : 0, ...o }); return mv; };
// "done": a chore wobbles with joy, then pops like a bubble at t0.  P = popper(S, cam); P(t, chore, t0, size)
export const popper = (S, cam, col = 0xffe27a) => { const f = pop75(S, col); return (t, G, t0, s = 1, dy) => { const u = t - t0; G.visible = u < 0; const k = sm(t, t0 - 0.35, t0); G.scale.set(1 + k * 0.18 * Math.sin(t * 30), 1 + k * 0.22, 1 + k * 0.18 * Math.sin(t * 30)); f(t, [G.position.x, G.position.y + (dy ?? G.userData.h * 0.5), G.position.z], t0, s, cam); }; };
// the stampede: n cheap chores + rolling plates + flying letters behind a front line at x = fx, all running toward +x (over the hill)
export const stampede = (S, o = {}) => { const n = o.n ?? 90, H = horde75(S, n, o.seed ?? 3), P = o.plates ? plates75(S, o.plates) : null, L = o.letters ? letters75(S, o.letters) : null; const R = rnd(o.seed ?? 3); const slot = [...Array(Math.max(n, o.plates || 0, o.letters || 0))].map(() => [R(), R(), R()]); const depth = o.depth ?? 70, wide = o.wide ?? 26, zc = o.z ?? 9;
  return { H, P, L, U(t, fx, { run = 16, heading = 90, avoid, lift = 0 } = {}) { const hy = heading * D;
      H.update(t, (i) => { const s = slot[i]; const x = fx - 6 - s[0] * depth, z = zc + (s[1] - 0.5) * wide * (0.5 + s[0]); if (avoid && avoid(x, z)) return null; return { x, y: hillY75(x), z, ry: hy, run: run * (0.8 + s[2] * 0.5), s: 0.9 + s[2] * 0.9 }; });
      P && P.update(t, (i) => { const s = slot[i]; const x = fx + 5 - s[0] * depth * 0.8, z = zc + (s[1] - 0.5) * wide * 0.8; if (avoid && avoid(x, z)) return null; const r = 0.7 + s[2] * 0.7; return { x, y: hillY75(x) + Math.abs(Math.sin(t * 5 + i)) * 0.3, z, ry: hy, roll: run ? x / r : 0, s: r, tilt: Math.sin(t * 3 + i) * 0.15 }; });
      L && L.update(t, (i, _, f) => { const s = slot[i]; const x = fx + 8 - s[0] * depth, z = zc + (s[1] - 0.5) * wide * 1.4; return { x, y: hillY75(x) + 7 + lift + s[2] * 12 + Math.sin(t * 2 + f.ph) * 1.2, z, ry: hy + Math.sin(t + f.ph) * 0.3, s: 1.2 + s[2] * 0.9, pitch: -0.2 }; }); } }; };
// the named chores of the stampede, at fixed offsets behind the front line: heroes(S, list).U(t, fx, { run, zc, extra: { laundry: {…} } })
const HERO = { laundry: [-17, 0, 1.25], treadmill: [-5, -5.5, 1], chair: [-7, 5.5, 1], tree: [-11, -9, 1], dishes: [-3, 1, 1], taxes: [-10, 9.5, 1], mower: [-2, -9, 1], env: [-38, 1, 1] };
export const heroes = (S, list = ['laundry', 'treadmill', 'chair', 'tree', 'dishes', 'taxes']) => { const o = {}; list.forEach(k => { o[k] = ch(S, k, [0, 0, 0], 90, k === 'env' ? { s: 1, name: 'CAROL' } : { s: HERO[k][2] }); });
  o.U = (t, fx, { run = 14, zc = 9, extra = {}, skip = {} } = {}) => list.forEach(k => { if (skip[k]) return; const g = o[k], d = HERO[k]; const x = fx + d[0]; g.position.set(x, hillY75(x), zc + d[1]); g.rotation.y = 90 * D; g.userData.anim(t, { run: k === 'env' ? run * 1.7 : run, ...(extra[k] || {}) }); }); return o; };
// tears for a happy treadmill: T = tears(S); T(t, [x, y, z], k)
export const tears = (S, n = 16) => { const N = n, pos = new Float32Array(N * 3); const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); const pts = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0x8ad8ff, size: 0.3, transparent: true, opacity: 0.9, depthWrite: false })); pts.frustumCulled = false; S.add(pts); return (t, o, k = 1, w = 0.5) => { pts.visible = k > 0; for (let i = 0; i < N; i++) { const u = (t * 1.5 + i / N) % 1, sd = i & 1 ? 1 : -1; pos[i * 3] = o[0] + sd * (w + u * 1.3); pos[i * 3 + 1] = o[1] + u * 0.8 - u * u * 3.2; pos[i * 3 + 2] = o[2] + 0.2 + u * 0.3; } pg.attributes.position.needsUpdate = true; }; };
// a dark soft shadow shape on the ground (for shadows that have to tell the story): shade(S, r) → mesh (scale / place it; y 0.12)
export const shade = (S, r = 1, op = 0.5) => { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 28), new THREE.MeshBasicMaterial({ color: 0x1a1420, transparent: true, opacity: op, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = 0.14; S.add(m); return m; };
export const RUNP = { lean: 12 };
export const KNEES = (t, k = 1) => ({ rLeg: Math.sin(t * 22) * 9 * k, lLeg: -Math.sin(t * 22) * 9 * k, bob: Math.abs(Math.sin(t * 22)) * 0.05 * k });
export const SCRUB = (t, k = 1) => ({ rFwd: 70 + Math.sin(t * 16) * 16 * k, lFwd: 64 - Math.sin(t * 16) * 16 * k, rUp: -10, lUp: -10, lean: 12 });
