// Episode 081 (Somebody Is Drawing on My Farm) shared cast + helpers
import * as THREE from 'three';
import { D, HAIR_COLORS, idle, walk, farm81, saucer81, crayon81, mother81, fridge81, combine81, flashlight81, sign81, watch81, page81, dolly81, F81, picPath81, crowd33 } from '../../engine/kit.js';
import { mk, ps, clamp01, ramp, sm, lerp, lerp3, place, hd, hw, allow, hn, sml, shake, look, face, hand, hold, hold2, LK, C, rnd, faceCam, flash, scene, SITP, supine, prone, go, runTo, CHEER, puff, sparks } from '../069-presents/common.js';
export { mk, ps, clamp01, ramp, sm, lerp, lerp3, place, hd, hw, allow, hn, sml, shake, look, face, hand, hold, hold2, LK, C, rnd, faceCam, flash, scene, SITP, supine, prone, go, runTo, CHEER, puff, sparks, F81, picPath81 };

// Earl (narrator), 61, wheat farmer: brown skin, balding grey hair, a full white beard, wrinkles; MUSTARD plaid shirt, DENIM overalls over a big belly, a straw hat, brown boots.
export const EARL = { skin: 'brown', shirt: 0xe2a82a, shirtStyle: 'plaid', pants: 0x3a5a9a, pantsStyle: 'jeans', hair: 'balding', hairCol: HAIR_COLORS.gray, beard: 'full', beardCol: HAIR_COLORS.white, wrinkles: true, outfit: [['overalls', { col: 0x3a5a9a }], ['cowboyhat', { col: 0xe8cf8a }], ['boots', { col: 0x6a4224 }]] };
// Zib (the artist), five: LIME-green skin, bald, two yellow antennae; ORANGE striped pajamas, blue slippers.
const GREEN = 0x7fd65a;
export const ZIB = { skin: GREEN, shirt: 0xff8a2a, shirtStyle: 'stripes', pants: 0xff8a2a, pantsStyle: 'plain', hair: null, rosy: true, outfit: [['antennae', { col: 0xffe14a }], ['boots', { col: 0x4a7af0 }]] };
// his mom: the same green, very tall; a PINK bathrobe with a white sash, yellow curlers, fluffy slippers.
export const MOM = { skin: GREEN, shirt: 0xf27ab8, shirtStyle: 'sweater', pants: 0xf27ab8, pantsStyle: 'plain', hair: null, outfit: [['curlers', { col: 0xffd84a }], ['antennae', { col: 0xff5ac8 }], ['sash', { col: 0xfff4fa }], ['boots', { col: 0xffd0ea }]] };
// Lyle (next door), 55: light skin, ginger crew cut, moustache; GREEN plaid shirt, khaki trousers, a red cap.
export const LYLE = { skin: 'light', shirt: 0x3f9a4a, shirtStyle: 'plaid', pants: 0xb8a070, pantsStyle: 'plain', hair: 'crew', hairCol: HAIR_COLORS.ginger, beard: 'mustache', outfit: [['cap', { col: 0xd8322a }], ['boots', { col: 0x4a3a2a }]] };
// the scientists
export const SCI = [
  { skin: 'pale', shirt: 0x5a8ad8, shirtStyle: 'shirt', pants: 0x3a3a48, pantsStyle: 'plain', hair: 'bun', hairCol: HAIR_COLORS.black, outfit: ['labcoat', 'glasses'] },
  { skin: 'tan', shirt: 0x8a5ad0, shirtStyle: 'shirt', pants: 0x4a4a58, pantsStyle: 'plain', hair: 'receding', hairCol: HAIR_COLORS.darkbrown, beard: 'goatee', outfit: ['labcoat', ['goggles', { col: 0xf2c030 }]] },
  { skin: 'yellow', shirt: 0x2ab8a0, shirtStyle: 'shirt', pants: 0x3a3a48, pantsStyle: 'plain', hair: 'bob', hairCol: HAIR_COLORS.auburn, outfit: ['labcoat'] }];
export const CAST = { Earl: EARL, Zib: ZIB, Mom: MOM, Lyle: LYLE, 'Scientist 1': SCI[0], 'Scientist 2': SCI[1] };
// Earl's belly (on the torso, under the bib)
const belly = (A, col = 0x3a5a9a) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshStandardMaterial({ color: col, roughness: 0.8 })); m.scale.set(0.98, 0.8, 0.62); m.position.set(0, 0.62, 0.36); m.castShadow = true; A.body.add(m); return A; };
export const earl = (S, f, pos, ry = 0) => belly(mk(S, EARL, 'earl', f, pos, ry));
export const zib = (S, f, pos, ry = 0) => mk(S, ZIB, 'zib', f, pos, ry, 0.58);
export const mom = (S, f, pos, ry = 0) => mk(S, MOM, 'mom', f, pos, ry, 1.3);
export const lyle = (S, f, pos, ry = 0) => mk(S, LYLE, 'lyle', f, pos, ry);
export const sci = (S, i, f, pos, ry = 0) => mk(S, SCI[i], 'sci' + i, f, pos, ry, 0.97);
export const far = (cam, f = 2800) => { cam.far = f; cam.near = 0.3; cam.updateProjectionMatrix(); };
export const CT = (cam, pos, lk, lens) => C(cam, 0, pos, pos, lk, lk, lens);
// the world: FARM(S, cam, [x, z] focus, { time, pics, harvested, area }) → E
export const FARM = (S, cam, O = [0, 0], o = {}) => { const E = farm81(S, o); far(cam); E.focus(O[0], O[1], 0, o.area || 50); E.motesAt(O[0], O[1]); return E; };
export const PIC = F81.pic, PAD = F81.pic.pad;
// a camera high over a picture, north up: top(cam, p, [cx, cz], h0, h1, lens, back)
export const top = (cam, p, c, h0, h1, lens = 30, back = 0.14, c2 = c) => C(cam, p, [c[0], h0, c[1] + h0 * back], [c2[0], h1, c2[1] + h1 * back], [c[0], 0, c[1]], [c2[0], 0, c2[1]], lens);

// ---- the little saucer ----  U = ufo(S, { kid }) ; U.at(x, y, z, ry) ; U.U(t, { beam, open, wob }) ; U.kid (Zib in the cockpit, when kid: face)
export const ufo = (S, { kid = 'classic', s = 1, name = 'zib', wheels = true, lamp = true } = {}) => { const g = saucer81({ s, wheels, lamp }); S.add(g); const U = { g, s, kid: kid ? mk(S, ZIB, name, kid, [0, 0, 0], 0, 0.58 * s) : null, ry: 0,
  at(x, y, z, ry = 0) { g.position.set(x, y, z); g.rotation.y = ry * D; U.ry = ry; if (U.kid && !U.out) place(U.kid, x, y + 0.75 * s, z - 0.1 * s, ry); return U; },
  U(t, o = {}) { g.userData.anim(t, o); if (U.kid && !U.out) U.kid.pose(ps(idle(t, 1, 3), { rFwd: 40, lFwd: 40 }, o.kid || {})); return U; }, pos() { return g.position.toArray(); } }; return U; };
// the crayon hanging under the saucer, tip on the ground in front of it: cr = crayon(S); crUnder(cr, U, tipXZ)
export const crayon = (S, len = 14, col = 0x2a6af0) => { const c = crayon81(len, col); S.add(c); return c; };
export const crTo = (c, from, to) => { const a = new THREE.Vector3(...from), b = new THREE.Vector3(...to); c.position.copy(a).lerp(b, 0.5); c.lookAt(b); };
// THE BIG ONE: B = big(S); B.at(x, y, z); B.U(t, { ramp, light, h })
export const HUB = [F81.pic.circle[0], F81.pic.circle[1]];
export const big = (S) => { const g = mother81(); S.add(g); const B = { g, at(x, y, z) { g.position.set(x, y, z); return B; }, U(t, o = {}) { g.userData.anim(t, { h: g.position.y, ...o }); return B; } }; B.at(HUB[0], 10, HUB[1]); return B; };
// a point on the parked ramp: u 0 = the door, 1 = the foot (west of the hub)
export const RAMP = (u) => [HUB[0] - 26 - u * 24.2, 10.6 * (1 - u) + 0.3, HUB[1]];
// the fridge, the combine, the flashlight, signs
export const fridge = (S) => { const f = fridge81(); S.add(f); return f; };
export const combine = (S) => { const f = combine81(); S.add(f); return f; };
export const torch = (S) => { const f = flashlight81(); S.add(f); return f; };
export const sign = (S, lines, o) => { const f = sign81(lines, o); S.add(f); return f; };
export const watch = (S) => { const f = watch81(); S.add(f); return f; };
export const page = (S, lines, o) => { const f = page81(lines, o); S.add(f); return f; };
export const dolly = (S) => { const f = dolly81(); S.add(f); return f; };
// Mrs. Dunn (the spiral's ticket booth), 70: pale skin, white perm, glasses; a lilac sweater + a yellow apron.
export const DUNN = { skin: 'pale', shirt: 0xb08ae0, shirtStyle: 'sweater', pants: 0x5a4a6a, pantsStyle: 'plain', hair: 'perm', hairCol: HAIR_COLORS.white, wrinkles: true, outfit: ['glasses', ['apron', { col: 0xf7d04a }]] };
export const dunn = (S, f, pos, ry = 0) => mk(S, DUNN, 'dunn', f, pos, ry, 0.94);
export const people = (S, n, seed = 3) => crowd33(S, n, { seed });
// crouching in the wheat
export const CROUCH = (k = 1) => ({ rLeg: 70 * k, lLeg: 70 * k, lean: 26 * k, bob: -1.5 * k, nod: -18 * k });
// the night on the pad: where the saucer lands, where Earl, Zib and his mom stand
export const SP = [PAD[0] - 3, 0.5, PAD[1] - 10], E1 = [PAD[0] - 0.8, 0, PAD[1] + 1], Z0 = [PAD[0] + 3.6, 0, PAD[1] - 2], M0 = [PAD[0] + 6.8, 0, PAD[1] - 8.5];
