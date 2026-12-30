// Episode 077 (My Statue Is Riding a Monster) shared cast + helpers
import * as THREE from 'three';
import { D, HAIR_COLORS, idle, walk, pedestal77, beast77, room77, bread77, P77, R77, mtnY77, cat77, goat77, stoneify77, burst44 } from '../../engine/kit.js';
import { mk, ps, clamp01, ramp, sm, lerp, lerp3, place, hd, hw, allow, hn, sml, shake, look, face, hand, hold, hold2, LK, C, rnd, faceCam, flash, scene, SITP, supine, prone, go, runTo, CHEER } from '../069-presents/common.js';
export { mk, ps, clamp01, ramp, sm, lerp, lerp3, place, hd, hw, allow, hn, sml, shake, look, face, hand, hold, hold2, LK, C, rnd, faceCam, flash, scene, SITP, supine, prone, go, runTo, CHEER, P77, R77, mtnY77 };

// Howard (narrator), 41, accountant: light skin, slick dark-brown hair, glasses; cream shirt, BURGUNDY vest, green bow tie, grey trousers, brown shoes; a briefcase.
export const HOWARD = { skin: 'light', shirt: 0xf4efe2, shirtStyle: 'shirt', pants: 0x5a5e6a, pantsStyle: 'plain', hair: 'slick', hairCol: HAIR_COLORS.darkbrown, outfit: ['glasses', ['vest', { col: 0x8a2a3a }], ['bowtie', { col: 0x2f8a4a }], ['boots', { col: 0x5a3a1e }]] };
// Mrs. Parker (the wool shop), 81, tiny: tan skin, silver low bun, wrinkles, glasses; TEAL cardigan, lilac skirt-trousers, a yellow scarf.
export const PARKER = { skin: 'tan', shirt: 0x2aa6a0, shirtStyle: 'sweater', pants: 0xa88ad0, pantsStyle: 'plain', hair: 'lowbun', hairCol: HAIR_COLORS.silver, wrinkles: true, outfit: ['glasses', ['scarf', { col: 0xf2c030 }]] };
export const PARKER_N = { ...PARKER, outfit: [['headlamp', { light: 1 }], 'glasses', ['scarf', { col: 0xf2c030 }]] };
// the mayor, 60: yellow skin, grey balding hair, walrus moustache; NAVY blazer, a red sash, a top hat.
export const MAYOR = { skin: 'yellow', shirt: 0x2a3a6a, shirtStyle: 'blazer', pants: 0x22283a, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.gray, beard: 'walrus', beardCol: HAIR_COLORS.gray, wrinkles: true, hat: true, hatCol: 0x1a1a1e, outfit: [['sash', { col: 0xd8281e }]] };
// the baker, 50: pale skin, ginger beard; WHITE tee, apron, chef's hat.
export const BAKER = { skin: 'pale', shirt: 0xfafaf6, shirtStyle: 'tee', pants: 0x6a7a8a, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.ginger, beard: 'full', beardCol: HAIR_COLORS.ginger, outfit: ['chefhat', ['apron', { col: 0xf2e6d0 }]] };
// Mrs. Lopez, 55: brown skin, black bob; RED plaid shirt, green trousers.
export const LOPEZ = { skin: 'brown', shirt: 0xd8382a, shirtStyle: 'plaid', pants: 0x3a7a4a, pantsStyle: 'plain', hair: 'bob', hairCol: HAIR_COLORS.black, outfit: [['boots', { col: 0x3a2414 }]] };
// the mailman, 35: tan skin, blond crew cut, moustache; BLUE uniform, cap, satchel.
export const MAIL = { skin: 'tan', shirt: 0x3a6ad0, shirtStyle: 'uniform', pants: 0x2a3a6a, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.blonde, beard: 'mustache', beardCol: HAIR_COLORS.blonde, outfit: [['cap', { col: 0x2a4aa0 }], ['satchel', { col: 0x8a5a2a }]] };
// the ticket kids
export const KID1 = { skin: 'light', shirt: 0xffd23a, shirtStyle: 'hoodie', pants: 0x3a4a7a, pantsStyle: 'jeans', hair: 'pigtails', hairCol: HAIR_COLORS.ginger, freckles: true, rosy: true };
export const KID2 = { skin: 'brown', shirt: 0x4ab85a, shirtStyle: 'stripes', pants: 0x6a4a3a, pantsStyle: 'plain', hair: 'curly', hairCol: HAIR_COLORS.black, rosy: true, outfit: [['cap', { col: 0xf27a2a, back: true }]] };
export const CAST = { Howard: HOWARD, 'Mrs. Parker': PARKER, Mayor: MAYOR, Baker: BAKER, 'Mrs. Lopez': LOPEZ, Mailman: MAIL, 'Kid 1': KID1, 'Kid 2': KID2 };
// the town
const T_SH = [0x5a8ad8, 0xd8706a, 0x6ab07a, 0xe8b85a, 0x4aa8a8, 0xd88ab0, 0x8a9ab0, 0xf08a4a, 0x9a7ad8], T_HAIR = ['short', 'long', 'bun', 'crew', 'curly', 'ponytail', 'afro', 'receding', 'braids', 'buzz'], T_SKIN = ['tan', 'light', 'yellow', 'pale', 'brown'], T_HC = ['brown', 'blonde', 'darkbrown', 'black', 'auburn', 'ginger', 'gray'], T_ST = ['stripes', 'plaid', 'tee', 'sweater', 'hoodie', 'jacket'];
export const townP = (i) => ({ skin: T_SKIN[(i * 3) % 5], shirt: T_SH[(i * 4) % 9], shirtStyle: T_ST[(i * 5) % 6], pants: [0x3a4a7a, 0x6a4a5a, 0x4a5a4a, 0x5a5a6a, 0x8a7a5a][i % 5], pantsStyle: i % 2 ? 'jeans' : 'plain', hair: T_HAIR[(i * 7) % 10], hairCol: HAIR_COLORS[T_HC[(i * 5) % 7]], ...(i % 5 === 1 ? { beard: 'stubble' } : i % 5 === 3 ? { beard: 'goatee' } : {}), outfit: [i % 4 === 0 ? ['cap', { col: T_SH[(i + 2) % 9] }] : i % 4 === 2 ? ['scarf', { col: T_SH[(i + 4) % 9] }] : 'belt'] });
export const town = (S, i, f, pos, ry = 0) => mk(S, townP(i), 'town' + i, f, pos, ry, 0.94 + (i % 4) * 0.03);
export const kidP = (i) => ({ ...townP(i + 3), hair: ['pigtails', 'spiky', 'puffs', 'swoop', 'braids', 'short'][i % 6], freckles: i % 2 === 0, rosy: true, outfit: [['backpack', { col: T_SH[(i * 2 + 1) % 9] }]] });

export const howard = (S, f, pos, ry = 0, o = HOWARD) => mk(S, o, 'howard', f, pos, ry);
export const parker = (S, f, pos, ry = 0, o = PARKER) => mk(S, o, 'parker', f, pos, ry, 0.82);
export const far = (cam, f = 2600) => { cam.far = f; cam.near = 0.3; cam.updateProjectionMatrix(); };
// the six small statues of the park
const mcat = () => { const c = stoneify77(cat77()); c.scale.setScalar(1.3); return c; };
export const SMALLS = [
  { preset: LOPEZ, pose: { rFwd: 95, lFwd: 95, rUp: -6, lUp: -6, nod: -18, lean: -4 }, face: 'gasp', name: 'stLopez', plaque: 'MRS. LOPEZ' },
  { preset: MAIL, pose: { rFwd: 80, lFwd: 70, rUp: -20, lUp: -20, lean: 26, rLeg: -20, lLeg: 24, nod: -10 }, face: 'furious', name: 'stMail', plaque: 'THE MAILMAN' },
  { preset: townP(2), pose: { rUp: 150, lUp: 30 }, face: 'cheese', name: 'st2' }, { preset: townP(5), pose: { rFwd: 90, lUp: 28, lean: 8 }, face: 'determined', name: 'st3' },
  { preset: townP(3), pose: { rUp: 150, lUp: 150 }, face: 'cheese', name: 'st4', plaque: 'PAT' }, { preset: MAYOR, pose: { rFwd: 70, lFwd: 20, nod: 8 }, face: 'smug', name: 'st5', plaque: 'THE MAYOR' }];
// the world: PARK(S, cam, [x, z] focus, { time, stage, … }) → E (E.cat / E.goat = the marble cat and goat of the two front statues)
export const PARK = (S, cam, O = [0, 4], o = {}) => { const E = pedestal77(S, { riderP: HOWARD, small: SMALLS, ...o }); far(cam); E.focus(O[0], O[1]); E.motes(O[0], O[1]);
  const s0 = E.smalls[0], s1 = E.smalls[1]; if (s0 && s0.A) { const c = mcat(); c.position.set(0.2, s0.top + 5.0, 2.1); c.rotation.set(0.3, 1.2, 0); s0.g.add(c); } if (s1 && s1.A) { const gt = stoneify77(goat77()); gt.position.set(0.4, s1.top, 2.2); gt.rotation.y = -1.9; s1.g.add(gt); } return E; };
// LEONARD: leo(S, [x, y, z], ryDeg, s) → the beast group (flesh). LS = his scale.
export const LS = 2.0;
// a point on the hero statue (marble beast on the big plinth) from beast-local coordinates
export const HP = (x, y, z) => [x * P77.HS, P77.heroTop + y * P77.HS, -7 + z * P77.HS];
export const leo = (S, pos = [0, 0, 0], ry = 0, s = LS) => { const g = beast77({ s }); g.position.set(...pos); g.rotation.y = ry * D; S.add(g); return g; };
export const setL = (G, x, y, z, ry) => { G.position.set(x, y, z); if (ry !== undefined) G.rotation.y = ry * D; };
// a point on Leonard in world space from beast-local coordinates (head-local when head = true; uses the current head pose)
export const onL = (G, p, head = false) => { G.updateWorldMatrix(true, true); const v = new THREE.Vector3(...p); (head ? G.userData.head : G).localToWorld(v); return [v.x, v.y, v.z]; };
// seat Howard on Leonard's back (call every frame after posing Leonard)
export const ride = (A, G, dy = 0) => { G.updateWorldMatrix(true, true); const v = new THREE.Vector3(...G.userData.seatH); G.userData.head.localToWorld(v); place(A, v.x, v.y - 1.75 + dy, v.z, G.rotation.y / D); };
export const HOWARD_N = { ...HOWARD, outfit: [...HOWARD.outfit, ['headlamp', { light: 1 }]] };
export const RIDE = { rLeg: 40, lLeg: 40, rLegOut: 62, lLegOut: 62 };
export const KNEES = (t, k = 1) => ({ rLeg: Math.sin(t * 22) * 9 * k, lLeg: -Math.sin(t * 22) * 9 * k, bob: Math.abs(Math.sin(t * 22)) * 0.05 * k });
export const sparks = (S, col = 0xffffff, n = 30) => { const b = burst44(S, n, col); return (t, o, t0, speed = 8, life = 0.6, size = 0.4) => b(t, o, t0, { speed, size, life, up: 2, grav: 9 }); };
export const CT = (cam, pos, lk, lens) => C(cam, 0, pos, pos, lk, lk, lens);
// a crowd: crowd(S, n, (i) => [x, z, ry], face, i0) → avatars
export const crowd = (S, n, at, f = 'happy', i0 = 0) => [...Array(n)].map((_, i) => { const [x, z, ry] = at(i); const A = town(S, i + i0, f, [x, 0, z], ry); A._p = [x, z, ry]; return A; });
// a dark soft shadow shape on the ground
export const shade = (S, r = 1, op = 0.5) => { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 28), new THREE.MeshBasicMaterial({ color: 0x1a1420, transparent: true, opacity: op, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = 0.14; S.add(m); return m; };
