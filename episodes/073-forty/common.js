// Episode 073 (There Are Forty of Me) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, addPose, idle, walk, run, HAIR_COLORS, sprout73, room73, SP73, R73, leafOn73, leaf73, burst44, dust44 } from '../../engine/kit.js';
import { mk, ps, clamp01, ramp, sm, lerp, lerp3, place, hd, hw, allow, hn, sml, shake, look, face, hand, hold, hold2, LK, C, rnd, faceCam, flash, scene, SITP, supine, prone, go, runTo, CHEER } from '../069-presents/common.js';
export { mk, ps, clamp01, ramp, sm, lerp, lerp3, place, hd, hw, allow, hn, sml, shake, look, face, hand, hold, hold2, LK, C, rnd, faceCam, flash, scene, SITP, supine, prone, go, runTo, CHEER, SP73, R73 };

// Ozzie (narrator), 10: tan skin, short ginger hair, freckles; sunflower-yellow tee under royal-blue overalls, red boots. YELLOW + BLUE. Every copy looks the same, plus one tiny leaf.
export const OZZIE = { skin: 'tan', shirt: 0xffc928, shirtStyle: 'tee', pants: 0x2f5ac8, pantsStyle: 'plain', hair: 'short', hairCol: HAIR_COLORS.ginger, freckles: true, outfit: [['overalls', { col: 0x2f5ac8 }], ['boots', { col: 0xe8342a }]] };
// Mabel (his sister), 5: tan skin, ginger puffs, rosy; pink hoodie, purple leggings, yellow rain boots, a red toy shovel. PINK.
export const MABEL = { skin: 'tan', shirt: 0xff7ab0, shirtStyle: 'hoodie', pants: 0x8a5ad0, pantsStyle: 'plain', hair: 'puffs', hairCol: HAIR_COLORS.ginger, rosy: true, outfit: [['boots', { col: 0xf2c030 }]] };
// Mom, 38: tan skin, auburn bun; teal shirt, cream apron, yellow rubber gloves, a clipboard. TEAL.
export const MOM = { skin: 'tan', shirt: 0x1e9a9a, shirtStyle: 'shirt', pants: 0x3a4460, pantsStyle: 'jeans', hair: 'bun', hairCol: HAIR_COLORS.auburn, outfit: [['apron', { col: 0xfbf0d8 }], ['gloves', { col: 0xf6d020 }]] };
// Dad, 40: light skin, brown crew cut, moustache; green plaid shirt, a straw cowboy hat. GREEN.
export const DAD = { skin: 'light', shirt: 0x3f8a4a, shirtStyle: 'plaid', pants: 0x6a5a48, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.brown, beard: 'mustache', outfit: [['cowboyhat', { col: 0xe8c880 }], ['boots', { col: 0x5a3a1e }]] };
// Mrs. Plum (the neighbour with the donut tree), 70: pale, white perm, wrinkles, glasses; lilac sweater, pink scarf. LILAC.
export const PLUM = { skin: 'pale', shirt: 0xb48ae0, shirtStyle: 'sweater', pants: 0x6a5a7a, pantsStyle: 'plain', hair: 'perm', hairCol: HAIR_COLORS.white, wrinkles: true, outfit: ['glasses', ['scarf', { col: 0xff9ac0 }]] };
// the bus driver, 55: brown skin, grey balding hair, grey walrus moustache; navy uniform, cap. NAVY.
export const DRIVER = { skin: 'brown', shirt: 0x2a3a6a, shirtStyle: 'uniform', pants: 0x22283a, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.gray, beard: 'walrus', beardCol: HAIR_COLORS.gray, wrinkles: true, outfit: [['cap', { col: 0x2a3a6a }], ['tie', { col: 0xe8342a }]] };
// the kid who buries a lollipop in line 2: brown skin, black afro puffs, orange stripes
export const KID = { skin: 'brown', shirt: 0xff8a2a, shirtStyle: 'stripes', pants: 0x3a6a5a, pantsStyle: 'plain', hair: 'afro', hairCol: HAIR_COLORS.black, rosy: true };
export const CAST = { Ozzie: OZZIE, Mabel: MABEL, Mom: MOM, Dad: DAD, 'Mrs. Plum': PLUM, Driver: DRIVER, Kid: KID };

export const TS = 0.8, MS = 0.56;
export const me = (S, f, pos, ry = 0) => mk(S, OZZIE, 'ozzie', f, pos, ry, TS);
// a copy: the same boy + the leaf (A.leaf)
export const copy = (S, i, f, pos, ry = 0, leaf = true) => { const A = mk(S, OZZIE, 'oz' + i, f, pos, ry, TS); if (leaf) leafOn73(A); return A; };
export const mabel = (S, f, pos, ry = 0) => mk(S, MABEL, 'mabel', f, pos, ry, MS);
export const mom = (S, f, pos, ry = 0) => mk(S, MOM, 'mom', f, pos, ry, 1.04);
export const far = (cam, f = 2400) => { cam.far = f; cam.near = 0.3; cam.updateProjectionMatrix(); };
// the world: YARD(S, cam, [x, z] focus, { time, pods, ... })
export const YARD = (S, cam, O = [0, 4], o = {}) => { const E = sprout73(S, o); far(cam); E.focus(O[0], O[1]); E.motes(O[0], O[1]); if (!o.seesaw) E.seesaw.visible = false; return E; };
export const ROOM = (S, cam, o = {}) => { const E = room73(S, o); S.userData.creep = o.creep ?? 0; return E; };
// n copies on a grid: mob(S, n, (i) => [x, y, z, ry], face) → array; each has ._i
export const mob = (S, n, at, f = 'happy', leaf = true, i0 = 1) => [...Array(n)].map((_, i) => { const p = at(i); const A = copy(S, i + i0, typeof f === 'function' ? f(i) : f, [p[0], p[1], p[2]], p[3] || 0, leaf); A._i = i; A._p = p; return A; });
export const grid = (cols, ox, oz, dx = 3.7, dz = 3.6, jit = 0.5, seed = 5) => { const R = rnd(seed); const J = [...Array(80)].map(() => [(R() - 0.5) * jit, (R() - 0.5) * jit]); return (i) => [ox + ((i % cols) - (cols - 1) / 2) * dx + J[i][0] + (((i / cols) | 0) % 2) * dx * 0.4, 0, oz + ((i / cols) | 0) * dz + J[i][1], 0]; };
export const sparks = (S, col = 0xffe070, n = 40) => { const b = burst44(S, n, col); return (t, o, t0, speed = 8, life = 0.6, size = 0.5) => b(t, o, t0, { speed, size, life, up: 2, grav: 9 }); };
export const puff = (S, n = 12, col = 0xf0e0b8) => { const d = dust44(S, n, col); return (t, o, t0, r = 2.6, life = 0.9) => d(t, o, t0, Math.min(r, 3.2), life); };
export const SITG = { rLeg: 88, lLeg: 88 };
export const WAVE = (t, k = 1) => ({ rUp: 128 + Math.sin(t * 9) * 16 * k, rFwd: 10 });
export const JUMP = (t, sp = 7, h = 0.9, ph = 0) => Math.abs(Math.sin(t * sp + ph)) * h;
export const ARMS_X = { rFwd: 55, lFwd: 55, rUp: -38, lUp: -38 };
// a free leaf that falls from p0 (picked off a head): F(t, t0)
export const fallLeaf = (S, p0, seed = 1) => { const l = leaf73(1.0); l.visible = false; S.add(l); return (t, t0) => { const u = t - t0; l.visible = u >= 0; if (u < 0) return; const y = Math.max(0.12, p0[1] + 0.9 * Math.min(u, 0.25) / 0.25 - Math.max(0, u - 0.25) * 4.2); l.position.set(p0[0] + Math.sin(u * 5 + seed) * 0.5 + 0.6, y, p0[2] + 0.5 + u * 0.4); l.rotation.set(u * 3, seed, Math.sin(u * 6 + seed) * 0.8); }; };
