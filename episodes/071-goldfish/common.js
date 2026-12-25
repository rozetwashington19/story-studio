// Episode 071 (My Goldfish Kept Me as a Pet) shared cast + helpers
import * as THREE from 'three';
import { makeAvatar, add, D, camPath, addPose, idle, walk, HAIR_COLORS, fishRoom71, reef71, maple71, bedroom71, fish71, bubble71, F71, R71, M71, B71, burst44 } from '../../engine/kit.js';
// generic helpers shared with episode 069 (pose sums, easing, eyelines, close-up camera, white flash, two-set scenes)
import { mk, ps, clamp01, ramp, sm, lerp, lerp3, place, hd, hw, allow, hn, sml, shake, look, face, hand, hold, hold2, LK, C, rnd, faceCam, flash, scene, SITP, supine, prone } from '../069-presents/common.js';
export { mk, ps, clamp01, ramp, sm, lerp, lerp3, place, hd, hw, allow, hn, sml, shake, look, face, hand, hold, hold2, LK, C, rnd, faceCam, flash, scene, SITP, supine, prone, F71, R71, M71, B71 };

// Theo (narrator), 10: brown skin, black curly hair, freckles. Night: sky-blue striped pyjamas. Day: sunflower-yellow tee + jeans. BLUE / YELLOW.
export const THEO = { skin: 'brown', shirt: 0x5ab4e8, shirtStyle: 'stripes', pants: 0x2f4a8a, pantsStyle: 'plain', hair: 'curly', hairCol: HAIR_COLORS.black, freckles: true };
export const THEO_DAY = { ...THEO, shirt: 0xffc928, shirtStyle: 'tee', pants: 0x3a5a9a, pantsStyle: 'jeans', outfit: [['boots', { col: 0xf4f4f0 }]] };
// Mr. Hobbs, 70: pale, balding grey, walrus moustache, glasses; moss-green sweater, brown trousers. GREEN.
export const HOBBS = { skin: 'pale', shirt: 0x5a8a4a, shirtStyle: 'sweater', pants: 0x6a4a34, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.gray, beard: 'walrus', beardCol: HAIR_COLORS.gray, wrinkles: true, outfit: ['glasses'] };
// Mrs. Lin, 58: salt-and-pepper bun, plum dressing gown (blazer) + pink scarf, slippers. PLUM + PINK.
export const LIN = { skin: 'yellow', shirt: 0x8a3a7a, shirtStyle: 'blazer', pants: 0x8a3a7a, pantsStyle: 'plain', hair: 'bun', hairCol: HAIR_COLORS.saltpepper, wrinkles: true, outfit: [['scarf', { col: 0xff9ac0 }], ['boots', { col: 0xffc8dc }]] };
// the man on the leash: red plaid; the girl in the wheel: pink hoodie, blonde pigtails
export const WALKED = { skin: 'tan', shirt: 0xc8382a, shirtStyle: 'plaid', pants: 0x3a3a48, hair: 'crew', hairCol: HAIR_COLORS.brown, beard: 'stubble' };
export const WHEELKID = { skin: 'light', shirt: 0xff7ab0, shirtStyle: 'hoodie', pants: 0x4a4a6a, hair: 'pigtails', hairCol: HAIR_COLORS.blonde, rosy: true };
// the fisherman on the crab's leash: yellow raincoat, grey beard, sou'wester-ish cap
export const FISHER = { skin: 'light', shirt: 0xf2c420, shirtStyle: 'jacket', pants: 0x3a4a3a, pantsStyle: 'plain', hair: 'receding', hairCol: HAIR_COLORS.gray, beard: 'full', beardCol: HAIR_COLORS.gray, wrinkles: true, outfit: [['cap', { col: 0xf2c420 }], ['boots', { col: 0x2a2a2a }]] };
export const OFFICE = { skin: 'pale', shirt: 0xf2f2f6, shirtStyle: 'shirt', pants: 0x2a2a34, pantsStyle: 'plain', hair: 'slick', hairCol: HAIR_COLORS.darkbrown, outfit: [['tie', { col: 0x2a6ae8 }], 'glasses'] };
export const CAST = { Theo: THEO, 'Theo (day)': THEO_DAY, 'Mr. Hobbs': HOBBS, 'Mrs. Lin': LIN, Walked: WALKED, 'Wheel kid': WHEELKID, Fisherman: FISHER, Office: OFFICE };
const P_SH = [0x5a8ad8, 0xd8706a, 0x6ab07a, 0xb07ad8, 0xe8b85a, 0x4aa8a8, 0xd88ab0, 0x8a9ab0], P_HAIR = ['short', 'long', 'bun', 'crew', 'curly', 'bob', 'slick', 'lowbun', 'afro', 'ponytail'], P_SKIN = ['tan', 'light', 'yellow', 'pale', 'brown'], P_HC = ['brown', 'blonde', 'darkbrown', 'black', 'auburn', 'ginger'], P_ST = ['tee', 'plaid', 'plain', 'sweater', 'hoodie'];
export const crowdP = (i) => ({ skin: P_SKIN[i % 5], shirt: P_SH[(i * 3) % 8], shirtStyle: P_ST[(i * 2) % 5], pants: [0x3a4a7a, 0x6a4a5a, 0x4a5a4a, 0x5a5a6a][i % 4], hair: P_HAIR[(i * 7) % 10], hairCol: HAIR_COLORS[P_HC[(i * 5) % 6]], ...(i % 4 === 1 ? { beard: 'stubble' } : {}) });

export const TS = 0.8;   // Theo's scale
export const theo = (S, f, pos, ry = 0, day = false) => mk(S, day ? THEO_DAY : THEO, 'theo', f, pos, ry, TS);
export const far = (cam, f = 1500) => { cam.far = f; cam.near = 0.3; cam.updateProjectionMatrix(); };

// ---- the fish ----
export const KEV = { col: 0xff8a1e, belly: 0xffe0a8, fin: 0xffb24a };
export const kevin = (S, pos = [2, F71.kev[1], F71.kev[2]], ry = 0, s = 6) => { const f = fish71({ ...KEV, s, seed: 1 }); f.position.set(...pos); f.rotation.y = ry * D; S.add(f); f.userData.base = [...pos]; return f; };
export const mom = (S, pos, ry = 0, s = 8) => { const f = fish71({ col: 0xe8502a, belly: 0xffd0a0, fin: 0xff8a5a, s, lashes: true, pearls: true, seed: 5 }); f.position.set(...pos); f.rotation.y = ry * D; S.add(f); return f; };
export const friends = (S) => [fish71({ col: 0x2a6ae8, belly: 0xffe04a, fin: 0xffd24a, s: 5, seed: 7 }), fish71({ col: 0xffd84a, belly: 0xfff6d8, fin: 0xffb84a, s: 4.4, shape: [1, 1, 1.05], spikes: true, seed: 9 }), fish71({ col: 0x9a5ae0, belly: 0xf4e8ff, fin: 0xd8b0ff, s: 5.6, shape: [0.55, 1.25, 1.0], stripes: 0xf4f0ff, seed: 11 })].map(f => { S.add(f); return f; });
// place a fish with a gentle swim bob; ry in degrees
export const swim = (f, t, [x, y, z], ry = 0, k = 1, sd = 0) => { f.position.set(x + Math.sin(t * 0.9 + sd) * 0.25 * k, y + Math.sin(t * 1.7 + sd) * 0.4 * k, z); f.rotation.set(Math.sin(t * 1.3 + sd) * 0.03 * k, ry * D, Math.sin(t * 1.1 + sd) * 0.04 * k); };

// ---- the sets ----
export const ROOM = (S, cam, o = {}) => { const E = fishRoom71(S, o); far(cam, 900); E.bowl.userData.green(o.green ?? 0); E.bowl.userData.lid(o.lid ?? 0); if (o.creep !== undefined) S.userData.creep = o.creep; return E; };
export const REEF = (S, cam, O = [0, 0, 0], o = {}) => { const E = reef71(S, o); far(cam, 1600); E.focus(O[0], O[2], 0); return E; };
export const MAPLE = (S, cam, O = [0, 0, 0]) => { const E = maple71(S); far(cam, 1500); E.focus(O[0], O[2]); return E; };
export const BED = (S, cam, o = {}) => { const E = bedroom71(S, o); S.userData.creep = o.creep ?? 0; return E; };
// Theo inside an air bubble: U(x, y, z, t, cam) keeps him in its middle
export const inBubble = (S, A, r = 3.3) => { const b = bubble71(r); S.add(b); return { b, U(x, y, z, t, cam) { b.position.set(x, y, z); A.root.position.set(x, y - 2.25 * (A.s || 1), z); b.userData.wob(t); if (cam) b.userData.face(cam); } }; };
export const sparks = (S, col = 0xbff4ff, n = 40) => { const b = burst44(S, n, col); return (t, o, t0, speed = 8, life = 0.6, size = 0.5) => b(t, o, t0, { speed, size, life, up: 2, grav: -2 }); };
export const SITG = { rLeg: 88, lLeg: 88 };
export const WAVE = (t, k = 1) => ({ rUp: 128 + Math.sin(t * 9) * 16 * k, rFwd: 10 });
