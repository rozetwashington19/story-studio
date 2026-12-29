// Episode 076 (Who Keeps Stopping My Train?) shared cast + helpers
import * as THREE from 'three';
import { D, HAIR_COLORS, moor76, car76, cab76, wait76, loco76, coach76, M76, C76, CAB76, W76 } from '../../engine/kit.js';
import { mk, ps, clamp01, ramp, sm, lerp, lerp3, place, hd, hw, allow, hn, sml, shake, look, face, hand, hold, hold2, LK, C, rnd, faceCam, flash, scene, go, runTo, CHEER } from '../069-presents/common.js';
export { mk, ps, clamp01, ramp, sm, lerp, lerp3, place, hd, hw, allow, hn, sml, shake, look, face, hand, hold, hold2, LK, C, rnd, faceCam, flash, scene, go, runTo, CHEER, M76, C76, CAB76, W76 };

// Faye (narrator), 42 — conductor of the Number Nine: light skin, freckles, ginger low bun; NAVY uniform, navy trousers, a navy cap with a red band, red tie, brown ticket satchel, black boots. NAVY + RED.
export const FAYE = { skin: 'light', shirt: 0x24386a, shirtStyle: 'uniform', pants: 0x1e2a4e, pantsStyle: 'plain', hair: 'lowbun', hairCol: HAIR_COLORS.ginger, freckles: true, outfit: [['cap', { col: 0x24386a }], ['tie', { col: 0xc8281e }], ['satchel', { col: 0x8a5a2a }], ['boots', { col: 0x1c1c22 }]] };
// Faye at twenty-three (the flashback): long ginger hair, a mustard jacket, jeans. MUSTARD.
export const FAYE23 = { skin: 'light', shirt: 0xe8b22e, shirtStyle: 'jacket', pants: 0x3a5a8a, pantsStyle: 'jeans', hair: 'long', hairCol: HAIR_COLORS.ginger, freckles: true, outfit: [['scarf', { col: 0xfbf6ea }], ['boots', { col: 0x6a4a2a }]] };
// Dad (Amos), 72 — once Larkhill's stationmaster: pale skin, white balding hair, white walrus moustache, wrinkles; SKY-BLUE striped pajamas under a brown coat-vest, his old GREEN stationmaster's cap, plaid-red slippers.
export const DAD76 = { skin: 'pale', shirt: 0x9ac4ea, shirtStyle: 'stripes', pants: 0x9ac4ea, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.white, beard: 'walrus', beardCol: HAIR_COLORS.white, wrinkles: true, outfit: [['cap', { col: 0x2f5a44 }], ['vest', { col: 0x6a4a30 }], ['boots', { col: 0xa8342e }]] };
// Dad, dressed (the ending): green sweater, mustard scarf, the same cap.
export const DAD_DAY = { ...DAD76, shirt: 0x3f7a58, shirtStyle: 'sweater', pants: 0x5a4a3a, outfit: [['cap', { col: 0x2f5a44 }], ['scarf', { col: 0xe8b22e }], ['boots', { col: 0x4a3220 }]] };
// Dad nineteen years ago: the stationmaster — dark-green uniform, brown moustache, brown hair.
export const DAD_THEN = { skin: 'pale', shirt: 0x2f5a44, shirtStyle: 'uniform', pants: 0x26382e, pantsStyle: 'plain', hair: 'slick', hairCol: HAIR_COLORS.brown, beard: 'walrus', beardCol: HAIR_COLORS.brown, outfit: [['cap', { col: 0x2f5a44 }], ['tie', { col: 0x1c1c22 }], ['boots', { col: 0x1c1c22 }]] };
// Huw (the driver), 58: brown skin, grey buzz cut, full grey beard; denim overalls over a cream shirt, a RED bandana, goggles. DENIM + RED.
export const HUW = { skin: 'brown', shirt: 0xe8dcc0, shirtStyle: 'shirt', pants: 0x3a5a8a, pantsStyle: 'jeans', hair: 'buzz', hairCol: HAIR_COLORS.gray, beard: 'full', beardCol: HAIR_COLORS.gray, wrinkles: true, outfit: [['overalls', { col: 0x3a5a8a }], ['bandana', { col: 0xc8281e, hair: true }], 'goggles', ['gloves', { col: 0x6a4a2a }]] };
// Mister Banks, 66: brown skin, grey crew cut, glasses; plum blazer, yellow bow tie. PLUM.
export const BANKS = { skin: 'brown', shirt: 0x6a2a5a, shirtStyle: 'blazer', pants: 0x3a3a44, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.gray, wrinkles: true, outfit: ['glasses', ['bowtie', { col: 0xf2c84a }]] };
// Colin, 44: pale, blond receding hair, stubble; ORANGE sweater. His wife Marge: tan, black bob; TEAL apron over white.
export const COLIN = { skin: 'pale', shirt: 0xe8762a, shirtStyle: 'sweater', pants: 0x5a5a66, pantsStyle: 'plain', hair: 'receding', hairCol: HAIR_COLORS.blonde, beard: 'stubble' };
export const MARGE = { skin: 'tan', shirt: 0xfbf6ea, shirtStyle: 'shirt', pants: 0x4a4a5a, pantsStyle: 'plain', hair: 'bob', hairCol: HAIR_COLORS.black, outfit: [['apron', { col: 0x2a9a9a }]] };
const P_SH = [0x5a8ad8, 0xd8706a, 0x6ab07a, 0xb07ad8, 0xe8b85a, 0x4aa8a8, 0xd88ab0, 0x8a9ab0], P_HAIR = ['short', 'long', 'bun', 'curly', 'bob', 'afro', 'ponytail', 'spiky'], P_SKIN = ['tan', 'yellow', 'brown', 'light', 'pale'], P_HC = ['brown', 'blonde', 'darkbrown', 'black', 'auburn'], P_ST = ['plaid', 'hoodie', 'plain', 'sweater', 'tee'];
export const paxP = (i) => ({ skin: P_SKIN[i % 5], shirt: P_SH[(i * 3) % 8], shirtStyle: P_ST[(i * 2) % 5], pants: [0x3a4a7a, 0x6a4a5a, 0x4a5a4a, 0x5a5a6a][i % 4], pantsStyle: 'plain', hair: P_HAIR[(i * 5) % 8], hairCol: HAIR_COLORS[P_HC[(i * 3) % 5]], ...(i % 4 === 1 ? { beard: 'stubble' } : {}), ...(i % 3 === 0 ? { outfit: ['glasses'] } : {}) });
export const bandP = (i) => ({ skin: P_SKIN[(i + 2) % 5], shirt: 0xc8281e, shirtStyle: 'jacket', pants: 0x1e2440, pantsStyle: 'plain', hair: P_HAIR[(i * 3 + 1) % 8], hairCol: HAIR_COLORS[P_HC[(i * 2) % 5]], outfit: [['cap', { col: 0xc8281e }], ['sash', { col: 0xf2c84a }]] });
export const kidP = (i) => ({ skin: P_SKIN[(i * 2) % 5], shirt: [0xffd23a, 0x4ab8e8, 0xf28ab8, 0x7ad86a][i % 4], shirtStyle: 'tee', pants: 0x3a4a7a, hair: ['pigtails', 'spiky', 'puffs', 'curly'][i % 4], hairCol: HAIR_COLORS[P_HC[i % 5]], freckles: i % 2 === 0, rosy: true });
export const CAST = { Faye: FAYE, 'Faye at 23': FAYE23, Dad: DAD76, 'Dad (ending)': DAD_DAY, 'Dad then': DAD_THEN, Huw: HUW, 'Mr Banks': BANKS, Colin: COLIN, Marge: MARGE };

export const faye = (S, f, pos, ry = 0, o = FAYE) => mk(S, o, 'faye', f, pos, ry);
export const dad = (S, f, pos, ry = 0, o = DAD76) => mk(S, o, 'dad', f, pos, ry, 0.97);
export const pax = (S, i, f, pos, ry = 0) => mk(S, paxP(i), 'pax' + i, f, pos, ry, 0.95 + (i % 3) * 0.03);
export const far = (cam, f = 2800) => { cam.far = f; cam.near = 0.3; cam.updateProjectionMatrix(); };
export const CT = (cam, pos, lk, lens) => C(cam, 0, pos, pos, lk, lk, lens);
// the moor: W(S, cam, { time, station, … }, [fx, fz]) → E (E.scroll(X), E.update(t), E.door(k))
export const W = (S, cam, o = {}, O = [0, 0]) => { const E = moor76(S, o); far(cam); E.focus(O[0], O[1]); return E; };
// the Number Nine: train(S, { real, lit, n }) → { g, car (car76 env when real), loco, X(x), U(t, speed) }.  The (real) carriage sits at x ±13, the engine in front (+x), one coach behind.
export const train = (S, { real = false, lit = 1, lamp = 1, cut = null, coaches = 1, cool = false } = {}) => { const g = new THREE.Group(); S.add(g); let car = null, c0 = null; if (real) car = car76(g, { lit, cut, cool }); else { c0 = coach76({ lit }); g.add(c0); }
  const loco = loco76({ lamp }); loco.position.x = 24; g.add(loco); const cs = []; for (let i = 0; i < coaches; i++) { const c = coach76({ lit }); c.position.x = -27 * (i + 1); g.add(c); cs.push(c); }
  return { g, car, loco, cs, X(x) { g.position.x = x; }, U(t, speed = 0, steam = 1) { loco.userData.anim(t, speed, steam); const a = t * speed / 0.52; cs.forEach(c => c.userData.spin(a)); if (c0) c0.userData.spin(a); if (car) car.spin(a); } }; };
// seat a passenger: seat(A, row, 'N' | 'S')
export const seat = (A, row, side = 'N') => { place(A, C76.rows[row] + 0.15, 0, side === 'N' ? C76.seatN : C76.seatS, 90); };
export const SITQ = { rLeg: 88, lLeg: 88 };
// eased train stop: position that arrives at x1 at time T (from x0 at 0), decelerating
export const brakeTo = (t, x0, x1, T) => { const u = clamp01(t / T); return x0 + (x1 - x0) * (1 - (1 - u) * (1 - u)); };
// sparks / dust
export const tearsOf = () => null;
