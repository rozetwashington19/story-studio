// Episode 079 (I'm the Old Year. I Refused to Leave.) shared cast + helpers
import * as THREE from 'three';
import { D, HAIR_COLORS, idle, walk, pinky, yearworks79, square79, nursery79, beard79, Y79, Q79, N79, burst44 } from '../../engine/kit.js';
import { mk, ps, clamp01, ramp, sm, lerp, lerp3, place, hd, hw, allow, hn, sml, shake, look, face, hand, hold, hold2, LK, C, rnd, faceCam, flash, scene, SITP, supine, prone, go, runTo, CHEER } from '../069-presents/common.js';
import { spots } from '../033-timeout/common.js';
export { mk, ps, clamp01, ramp, sm, lerp, lerp3, place, hd, hw, allow, hn, sml, shake, look, face, hand, hold, hold2, LK, C, rnd, faceCam, flash, scene, SITP, supine, prone, go, runTo, CHEER, Y79, Q79, N79, spots };

const TEAL = 0x1f9a9a, GOLD = 0xf2c030, CORAL = 0xff6a4a;
// TWENTY TWENTY-SIX (narrator), 365 days old: light skin, white balding hair, a white beard down to his belt, wrinkles, glasses; TEAL sweater, GOLD sash, navy trousers.
export const SIX = { skin: 'light', shirt: TEAL, shirtStyle: 'sweater', pants: 0x2a3460, pantsStyle: 'plain', hair: 'balding', hairCol: HAIR_COLORS.white, beard: 'full', beardCol: HAIR_COLORS.white, wrinkles: true, outfit: ['glasses', ['sash', { col: GOLD }], ['boots', { col: 0x5a3a1e }]] };
// … in June (thirty-five and gorgeous): slick brown hair, stubble, sunglasses
export const SIX_JUNE = { ...SIX, hair: 'slick', hairCol: HAIR_COLORS.brown, beard: 'stubble', beardCol: HAIR_COLORS.brown, wrinkles: false, outfit: ['sunglasses', ['sash', { col: GOLD }], ['boots', { col: 0x5a3a1e }]] };
// … in January (a baby): a brown tuft, teal onesie
export const SIX_JAN = { skin: 'light', shirt: TEAL, shirtStyle: 'plain', pants: TEAL, pantsStyle: 'plain', hair: 'tuft', hairCol: HAIR_COLORS.brown, rosy: true, outfit: [['sash', { col: GOLD }]] };
// … after midnight (little again): a white tuft, his glasses, teal onesie
export const SIX_BABY = { ...SIX_JAN, hairCol: HAIR_COLORS.white, outfit: ['glasses', ['sash', { col: GOLD }]] };
// TWENTY TWENTY-SEVEN, the new guy — a baby: tan skin, a ginger tuft, freckles; CORAL onesie, a yellow party hat.
export const SEVEN = { skin: 'tan', shirt: CORAL, shirtStyle: 'plain', pants: CORAL, pantsStyle: 'plain', hair: 'tuft', hairCol: HAIR_COLORS.ginger, rosy: true, freckles: true, outfit: [['partyhat', { col: 0xffd23a, dot: 0x3a6ad8 }]] };
// … after midnight (thirty, and terrified): ginger spikes, coral suit, yellow tie, the same little party hat
export const SEVEN_MAN = { skin: 'tan', shirt: CORAL, shirtStyle: 'blazer', pants: 0xd8503a, pantsStyle: 'plain', hair: 'spiky', hairCol: HAIR_COLORS.ginger, freckles: true, outfit: [['partyhat', { col: 0xffd23a, dot: 0x3a6ad8 }], ['tie', { col: 0xffd23a }], ['boots', { col: 0xf4efe2 }]] };
// TWENTY TWENTY-FIVE (retired): brown skin, a black tuft; PURPLE onesie.
export const FIVE = { skin: 'brown', shirt: 0x8a5ad0, shirtStyle: 'plain', pants: 0x8a5ad0, pantsStyle: 'plain', hair: 'tuft', hairCol: HAIR_COLORS.black, rosy: true };
// the party in the square
const G_SH = [0x3a6ad8, 0xd84a8a, 0x4ab86a, 0xe8a83a, 0x8a5ad0, 0x2aa6a0, 0xd8503a, 0x9aa6c0], G_HAIR = ['bob', 'crew', 'long', 'curly', 'bun', 'afro', 'ponytail', 'receding', 'braids', 'short'], G_SKIN = ['brown', 'light', 'tan', 'pale', 'yellow'], G_HC = ['black', 'brown', 'blonde', 'auburn', 'darkbrown', 'ginger', 'gray'], G_ST = ['jacket', 'sweater', 'hoodie', 'plaid', 'stripes'];
export const guestP = (i) => ({ skin: G_SKIN[(i * 2) % 5], shirt: G_SH[(i * 3) % 8], shirtStyle: G_ST[(i * 3) % 5], pants: [0x2a3460, 0x4a3a4a, 0x3a4a3a, 0x5a5a6a][i % 4], pantsStyle: i % 2 ? 'plain' : 'jeans', hair: G_HAIR[(i * 3) % 10], hairCol: HAIR_COLORS[G_HC[(i * 4) % 7]], ...(i % 4 === 1 ? { beard: 'goatee' } : i % 4 === 3 ? { beard: 'stubble' } : {}), outfit: [['partyhat', { col: G_SH[(i + 3) % 8], dot: 0xffffff }], ['scarf', { col: G_SH[(i + 5) % 8] }]] });
export const guest = (S, i, f, pos, ry = 0) => mk(S, guestP(i), 'guest' + i, f, pos, ry, 0.95 + (i % 3) * 0.03);
export const CAST = { 'Twenty Twenty-Six': SIX, 'Six in June': SIX_JUNE, 'Six (little again)': SIX_BABY, 'Twenty Twenty-Seven': SEVEN, 'Seven (after midnight)': SEVEN_MAN, 'Twenty Twenty-Five': FIVE, 'Guest 1': guestP(0), 'Guest 2': guestP(1) };
export const CAST_SET = 'night';

export const BS = 0.5;   // a baby's scale
export const six = (S, f, pos, ry = 0, o = SIX) => { const A = mk(S, o, 'six', f, pos, ry); if (o === SIX) beard79(A); return A; };
// a baby: half size with a big head
export const baby = (S, o, name, f, pos, ry = 0, s = BS) => { const A = mk(S, o, name, f, pos, ry, s); A.neck.scale.setScalar(1.3); return A; };
export const seven = (S, f, pos, ry = 0) => baby(S, SEVEN, 'seven', f, pos, ry);
export const sevenMan = (S, f, pos, ry = 0) => mk(S, SEVEN_MAN, 'seven', f, pos, ry);
export const sixBaby = (S, f, pos, ry = 0, o = SIX_BABY) => baby(S, o, 'six', f, pos, ry);
export const far = (cam, f = 3000) => { cam.far = f; cam.near = 0.3; cam.updateProjectionMatrix(); };
// the three worlds
export const DECK = (S, cam, o = {}) => { const E = yearworks79(S, o); far(cam); return E; };
export const SQ = (S, cam, o = {}) => { const E = square79(S, o); far(cam, 2400); return E; };
export const NUR = (S, cam, o = {}) => { const E = nursery79(S, o); far(cam, 600); return E; };
export const CT = (cam, pos, lk, lens) => C(cam, 0, pos, pos, lk, lk, lens);
export const sparks = (S, col = 0xffd060, n = 30) => { const b = burst44(S, n, col); return (t, o, t0, speed = 8, life = 0.6, size = 0.4) => b(t, o, t0, { speed, size, life, up: 2, grav: 9 }); };
// sitting on a surface whose top is at y (scale-aware)
export const sitAt = (A, x, top, z, ry) => place(A, x, top - 1.45 * (A.s || 1), z, ry);
export const SIT = { rLeg: 90, lLeg: 90 };
// hang an avatar by both hands from the world point p (call AFTER A.pose)
export const hang = (A, p, ry = 0) => { A.root.rotation.y = ry * D; A.root.position.set(0, 0, 0); const a = pinky(A, 'R'), b = pinky(A, 'L'); A.root.position.set(p[0] - (a.x + b.x) / 2, p[1] - (a.y + b.y) / 2, p[2] - (a.z + b.z) / 2); };
export const HANG = (t, k = 1) => ({ rUp: 172, lUp: 172, rLeg: Math.sin(t * 5) * 14 * k, lLeg: -Math.sin(t * 5 + 0.6) * 14 * k, bodyTilt: Math.sin(t * 2.5) * 3 * k });
// a baby crawling on all fours (call prone(A, 0.8) once): arms and legs in turn
export const CRAWL = (t, sp = 9) => ({ rUp: 150 + Math.sin(t * sp) * 22, lUp: 150 - Math.sin(t * sp) * 22, rLeg: 30 + Math.sin(t * sp) * 26, lLeg: 30 - Math.sin(t * sp) * 26, nod: -58 });
// a baby carried on the hip of A (side +1 = A's left): call every frame after placing A
export const carry = (B, A, side = 1, dy = 1.9, fwd = 0.7, turn = 0) => { const ry = A.root.rotation.y, fx = Math.sin(ry), fz = Math.cos(ry), rx = fz, rz = -fx; place(B, A.root.position.x - rx * side * 1.75 + fx * fwd, A.root.position.y + dy, A.root.position.z - rz * side * 1.75 + fz * fwd, ry / D + turn); };
// the party: instanced guests on jittered spots; partyFn(pts, { to, arms, hop, nod }) → crowdFn
export const partyPts = (n = 130, seed = 4, extra = {}) => spots(n, seed, { x0: -30, x1: 30, z0: extra.z0 ?? -24, z1: extra.z1 ?? 16, avoid: [[Q79.fence[0], Q79.fence[2], 7], [Q79.stall[0], Q79.stall[2], 6.5], ...(extra.avoid || [])], lanes: extra.lanes || [] });
export const partyFn = (pts, { to = [0, -84], arms = 0, hop = 0, nod = -24, k = 1 } = {}) => (i, t, inf) => { const p = pts[i]; if (!p) return null; const [x, z, ph] = p; const ry = Math.atan2(to[0] - x, to[1] - z); return { x, z, ry, arms: arms + (arms > 60 ? Math.sin(t * 7 + ph) * 16 * k : Math.sin(t * 1.3 + ph) * 3), armL: arms > 60 ? arms - 8 + Math.sin(t * 6 + ph * 2) * 16 * k : 0, bob: Math.abs(Math.sin(t * 5 + ph)) * hop, nod, turn: Math.sin(t * 0.9 + ph * 3) * 14 * (arms > 60 ? 0.3 : 1), spread: 9 + (i % 3) * 4 }; };
// a tiny white bandage on a finger (follows a hand)
export const bandage = (S) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.34), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 })); S.add(m); return m; };
