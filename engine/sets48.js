// Episode 048 kit — Castle Brightmoor's tournament field + the dragon (first used in quiz episode 048 "What Knight Would You Be?")
//
//   brightmoor48(S, { time: 'golden'|'dusk', sunPos, area, crowd })  ONE world (`BM48` marks; set `cam.far = 1200`): the jousting field at golden hour —
//       grass field, a sandy jousting track along x (z -3..3) with the striped TILT barrier behind it (z -7, x -42..42), the GRANDSTAND at z -46 (three tiers, facing +z, ~120 bobbing
//       spectators, the ROYAL BOX in the middle with a blue-and-gold canopy; its front rail top is at `BM48.boxTop`), pennant poles along the track, the striped pavilion tents on the left
//       (x -50..-30), the ARMOR TENT at `BM48.tent` (door faces +x; `env.rip(k)` tears its canvas away upward), lance rack + shield rack + hay bales + quintain + water trough, Castle Brightmoor on a hill
//       far behind the stand (z -210), rolling hills + forests round the field, misty golden clouds, drifting pollen. `env.update(t)`, `env.key(x, y, z, i, col, dist)` soft face light,
//       `env.scorch(k)` black burn disc on the track at (0, 0), `env.storm(k)` darkens the sky + sun for path A, `env.flash(k)` lightning light spike, `env.crowd` (spectator group: `.visible`).
//   dragon48(S, { s, name })  THE DRAGON (s 1 ≈ 34 long nose-to-tail, shoulder 10, head up to ≈ 19; faces +Z, feet y 0; not tagged for the collision checker — keep avatars clear by eye):
//       `.pose({ y, pitch, roll, yaw, neck: [lift, yaw], head: [nod, yaw, roll], jaw, wing: [flap, fold], legs: [fl, fr, bl, br], tail: [sway, lift], crouch })` (degrees; wing flap +up / -down, fold 0 spread … 1 folded),
//       `.walk(t, sp)` → pose bits for a heavy four-legged walk, `.eyes(k)`, `.mood(k)` (brows: +1 angry … -1 soft), `.fire(t, k)` flame stream from the jaw, `.smoke(t, k)` nostril puffs,
//       `.mouth()` world position of the mouth, `.seat()` world position + quaternion of the rider spot at the base of the neck, `.head` / `.neckTip` groups, `.update(t)` (fire/smoke particles).
//   horse48(S, { col, name })  the old plow horse (withers 5.4, faces +Z): `.pose({ gallop, phase, neck, head, tail, rear })`, `.saddle()` world position of the rider's hips. Straw hat between its ears.
//   lance48(S, { col })  12-long striped jousting lance (`.g` grip at origin, points +z; `.snap(k)` front half flies off), shield48(S) round wooden shield (`.g`, `.burn(k)` char + crumble, `.embers`),
//   bolt48(S, { col })  a jagged lightning bolt (`.strike(from, to, k, t)`; k 0 = hidden), spark48(S) little crackle arcs round a point (`.set(t, [x, y, z], r, k)`), steel48(A, k) avatar skin → shining steel,
//   ghost48(A, k) avatar fades to a see-through shimmer (k 1 = invisible), crowdFig47 is internal.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { std, dayLight, T } from './sets.js';
import { glow44 } from './sets44.js';

const D = Math.PI / 180;
const mesh = (g, m, cast = true) => { const o = new THREE.Mesh(g, m); o.castShadow = cast; o.receiveShadow = true; return o; };
const put = (parent, o, [x = 0, y = 0, z = 0] = [], rot) => { o.position.set(x, y, z); if (rot) o.rotation.set(...rot); parent.add(o); return o; };
function ctex(w, h, draw, rep = [1, 1]) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); t.anisotropy = 8; return t; }
const rnd = (seed) => { let s = seed * 9301 + 49297; return () => (s = (s * 9301 + 49297) % 233280) / 233280; };
const noiseFill = (c, w, h, a = 0.08, n = 3000, R = Math.random) => { for (let i = 0; i < n; i++) { c.fillStyle = `rgba(${R() < 0.5 ? '0,0,0' : '255,255,255'},${R() * a})`; c.fillRect(R() * w, R() * h, 2 + R() * 3, 2 + R() * 3); } };
const cache = {}; const once = (k, f) => cache[k] || (cache[k] = f());
const basic = (col, o = {}) => new THREE.MeshBasicMaterial({ color: col, ...o });
const M = (col, o = {}) => std({ color: col, roughness: 0.8, ...o });
const rb = (w, h, d, r = 0.1) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001));
const bx = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (r1, r2, h, n = 20, open = false) => new THREE.CylinderGeometry(r1, r2, h, n, 1, open);
const sph = (r, a = 16, b = 12) => new THREE.SphereGeometry(r, a, b);
const shade = (c, k) => '#' + new THREE.Color(c).multiplyScalar(k).getHexString();
const SANS = '"Inter", "Helvetica Neue", Arial, sans-serif';
const tmat = (t, rx, ry, o = {}) => { const c = t.clone(); c.repeat.set(rx, ry); c.needsUpdate = true; return std({ map: c, roughness: 0.9, ...o }); };
const cl01 = x => Math.max(0, Math.min(1, x));
const sm = (x) => { x = cl01(x); return x * x * (3 - 2 * x); };

export const BM48 = { dragon: [0, -16], wren: [0, 4], tent: [-34, 20], stand: -46, boxTop: 11.2, box: [0, -44], rack: [22, 12], hay: [-16, 14], trough: [30, 2], castle: [0, -210] };

// ---------- textures ----------
const grassT = () => once('gr48', () => ctex(512, 512, (c, w, h) => { const R = rnd(47); c.fillStyle = '#5f8a36'; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(${R() < 0.5 ? '70,110,30' : '130,160,60'},${0.15 + R() * 0.2})`; c.beginPath(); c.ellipse(R() * w, R() * h, 30 + R() * 80, 20 + R() * 50, R() * 3, 0, 7); c.fill(); }
  for (let i = 0; i < 9000; i++) { c.strokeStyle = `rgba(${R() < 0.5 ? '40,72,22' : '170,190,80'},${0.25 + R() * 0.4})`; c.lineWidth = 1.4; const x = R() * w, y = R() * h; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (R() - 0.5) * 4, y - 3 - R() * 7); c.stroke(); }
  for (let i = 0; i < 60; i++) { c.fillStyle = ['#f4e8a0', '#ffffff', '#e8b0d0'][i % 3]; c.beginPath(); c.arc(R() * w, R() * h, 1.6, 0, 7); c.fill(); } }));
const dirtT = () => once('dirt48', () => ctex(512, 512, (c, w, h) => { const R = rnd(9); c.fillStyle = '#b89464'; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) { c.fillStyle = `rgba(${R() < 0.5 ? '120,84,48' : '220,190,140'},${0.15 + R() * 0.25})`; c.beginPath(); c.ellipse(R() * w, R() * h, 20 + R() * 60, 8 + R() * 24, 0, 0, 7); c.fill(); }
  for (let j = 0; j < 30; j++) { c.strokeStyle = 'rgba(90,60,30,0.35)'; c.lineWidth = 3 + R() * 3; const y = R() * h; c.beginPath(); c.moveTo(0, y); for (let x = 0; x < w; x += 32) c.lineTo(x, y + (R() - 0.5) * 6); c.stroke(); }
  for (let i = 0; i < 400; i++) { c.fillStyle = `rgba(${R() < 0.5 ? '90,70,50' : '240,220,190'},0.6)`; c.beginPath(); c.arc(R() * w, R() * h, 1 + R() * 3, 0, 7); c.fill(); } noiseFill(c, w, h, 0.12, 14000, R); }));
const plank = (col = 0x7a5a38) => once('pl48' + col, () => ctex(256, 256, (c, w, h) => { const R = rnd(col & 255); for (let i = 0; i < 4; i++) { c.fillStyle = shade(col, 0.78 + R() * 0.34); c.fillRect(0, i * 64, w, 64); c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(0, i * 64, w, 3); for (let k = 0; k < 16; k++) { c.fillStyle = `rgba(40,20,6,${R() * 0.16})`; c.fillRect(0, i * 64 + R() * 60, w, 1 + R() * 2); } if (R() < 0.6) { c.fillStyle = 'rgba(30,14,4,0.5)'; c.beginPath(); c.ellipse(R() * w, i * 64 + 20 + R() * 24, 9, 5, 0, 0, 7); c.fill(); } for (const x of [20, w - 20]) { c.fillStyle = 'rgba(40,40,44,0.8)'; c.beginPath(); c.arc(x, i * 64 + 32, 3, 0, 7); c.fill(); } } noiseFill(c, w, h, 0.07, 1200, R); }));
const ashlar = (col = 0xc8b898) => once('ash48' + col, () => ctex(512, 512, (c, w, h) => { const R = rnd(col & 1023); c.fillStyle = shade(col, 0.5); c.fillRect(0, 0, w, h); const rows = 8, rh = h / rows;
  for (let j = 0; j < rows; j++) { let x = -((j % 2) * 48) - R() * 20; while (x < w) { const bw = 70 + R() * 70; c.fillStyle = shade(col, 0.8 + R() * 0.3); c.fillRect(x + 3, j * rh + 3, bw - 6, rh - 6); c.fillStyle = 'rgba(255,240,210,0.18)'; c.fillRect(x + 3, j * rh + 3, bw - 6, 5); c.fillStyle = 'rgba(0,0,0,0.22)'; c.fillRect(x + 3, j * rh + rh - 9, bw - 6, 6); x += bw; } }
  for (let i = 0; i < 22; i++) { c.fillStyle = `rgba(70,96,50,${0.12 + R() * 0.16})`; c.beginPath(); c.ellipse(R() * w, R() * h, 10 + R() * 40, 6 + R() * 16, 0, 0, 7); c.fill(); } noiseFill(c, w, h, 0.1, 9000, R); }));
const stripeT = (a, b, n = 8, vertical = true) => once('st48' + a + b + n + vertical, () => ctex(256, 256, (c, w, h) => { for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? a : b; if (vertical) c.fillRect(i * w / n, 0, w / n + 1, h); else c.fillRect(0, i * h / n, w, h / n + 1); }
  for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(0,0,0,${Math.random() * 0.05})`; c.fillRect(Math.random() * w, 0, 2, h); } c.fillStyle = 'rgba(255,255,255,0.06)'; c.fillRect(0, 0, w, h * 0.1); }));
const canvasT = (col) => once('cv48' + col, () => ctex(256, 256, (c, w, h) => { const R = rnd(col & 255); c.fillStyle = shade(col, 1); c.fillRect(0, 0, w, h); for (let i = 0; i < 256; i += 4) { c.fillStyle = `rgba(0,0,0,${0.03 + R() * 0.04})`; c.fillRect(i, 0, 1, h); c.fillRect(0, i, w, 1); }
  for (let i = 0; i < 18; i++) { c.fillStyle = `rgba(90,70,40,${R() * 0.12})`; c.beginPath(); c.ellipse(R() * w, h - R() * 60, 20 + R() * 40, 8 + R() * 20, 0, 0, 7); c.fill(); } }));
const scaleT = (col, belly = false) => once('sc48' + col + belly, () => ctex(512, 512, (c, w, h) => { const R = rnd((col & 511) + (belly ? 7 : 0)); c.fillStyle = shade(col, 0.55); c.fillRect(0, 0, w, h);
  if (belly) { for (let j = 0; j < 10; j++) { c.fillStyle = shade(col, 0.85 + R() * 0.2); c.fillRect(0, j * 51 + 3, w, 45); c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(0, j * 51 + 3, w, 7); c.fillStyle = 'rgba(0,0,0,0.3)'; c.fillRect(0, j * 51 + 44, w, 6); } noiseFill(c, w, h, 0.08, 4000, R); return; }
  const s = 32; for (let j = 0; j < h / s * 2 + 2; j++) for (let i = -1; i < w / s + 1; i++) { const x = i * s + (j % 2) * s / 2, y = j * s * 0.5; const k = 0.75 + R() * 0.45; const g = c.createLinearGradient(x, y - s * 0.5, x, y + s * 0.5); g.addColorStop(0, shade(col, k * 1.25)); g.addColorStop(1, shade(col, k * 0.7));
    c.fillStyle = g; c.beginPath(); c.moveTo(x - s * 0.5, y - s * 0.2); c.quadraticCurveTo(x - s * 0.5, y + s * 0.5, x, y + s * 0.62); c.quadraticCurveTo(x + s * 0.5, y + s * 0.5, x + s * 0.5, y - s * 0.2); c.closePath(); c.fill(); c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 1.5; c.stroke(); }
  noiseFill(c, w, h, 0.08, 6000, R); }));
const wingT = (col) => once('wg48' + col, () => ctex(512, 256, (c, w, h) => { const R = rnd(31); const g = c.createLinearGradient(0, 0, w, 0); g.addColorStop(0, shade(col, 0.7)); g.addColorStop(1, shade(col, 1.15)); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 120; i++) { c.strokeStyle = `rgba(30,10,10,${0.08 + R() * 0.12})`; c.lineWidth = 1 + R() * 2; c.beginPath(); let x = R() * w, y = R() * h; c.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (R() - 0.3) * 40; y += (R() - 0.5) * 30; c.lineTo(x, y); } c.stroke(); } noiseFill(c, w, h, 0.1, 3000, R); }));
const glowT = () => once('glow48', () => ctex(128, 128, (c, w, h) => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,0.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); }));
const smokeT = () => once('smk48', () => ctex(128, 128, (c, w, h) => { const R = rnd(3); for (let i = 0; i < 14; i++) { const x = 34 + R() * 60, y = 34 + R() * 60, r = 18 + R() * 26; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(255,255,255,0.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); } }));
const crestT = () => once('crest48', () => ctex(256, 320, (c, w, h) => { c.fillStyle = '#1f3f8f'; c.fillRect(0, 0, w, h); c.fillStyle = '#e8c050'; c.fillRect(0, 0, w, 16); c.beginPath(); c.moveTo(0, h - 70); c.lineTo(w / 2, h); c.lineTo(w, h - 70); c.lineTo(w, h); c.lineTo(0, h); c.fill();
  c.fillStyle = '#e8c050'; c.beginPath(); c.moveTo(128, 60); c.lineTo(190, 90); c.lineTo(180, 180); c.lineTo(128, 220); c.lineTo(76, 180); c.lineTo(66, 90); c.closePath(); c.fill(); c.fillStyle = '#1f3f8f'; c.font = `900 80px ${SANS}`; c.textAlign = 'center'; c.fillText('B', 128, 170); }));
const label = (lines, { bg = '#2a3a6a', fg = '#ffe9b0', w = 512, h = 160 } = {}) => ctex(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.strokeStyle = '#d8b050'; c.lineWidth = 10; c.strokeRect(8, 8, w - 16, h - 16); c.textAlign = 'center'; c.textBaseline = 'middle';
  lines.forEach((l, i) => { const s = Math.min(h / lines.length * 0.62, w / Math.max(1, l.length) * 1.4); c.font = `900 ${s}px ${SANS}`; const y = h * (i + 0.5) / lines.length; c.fillStyle = 'rgba(0,0,0,0.4)'; c.fillText(l, w / 2 + 3, y + 4); c.fillStyle = fg; c.fillText(l, w / 2, y); }); });
const leafT = (col) => once('lf48' + col, () => ctex(128, 128, (c, w, h) => { const R = rnd(col & 255); c.fillStyle = shade(col, 0.8); c.fillRect(0, 0, w, h); for (let i = 0; i < 240; i++) { c.fillStyle = shade(col, 0.6 + R() * 0.7); c.beginPath(); c.ellipse(R() * w, R() * h, 3 + R() * 6, 2 + R() * 4, R() * 3, 0, 7); c.fill(); } }));
const strawT = () => once('straw48', () => ctex(256, 256, (c, w, h) => { const R = rnd(4); c.fillStyle = '#c8a050'; c.fillRect(0, 0, w, h); for (let i = 0; i < 1600; i++) { c.strokeStyle = `rgba(${R() < 0.5 ? '120,84,30' : '250,220,140'},${0.4 + R() * 0.4})`; c.lineWidth = 1 + R() * 1.5; const x = R() * w, y = R() * h, a = (R() - 0.5) * 0.8; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * 18, y + Math.sin(a) * 18); c.stroke(); } }));

const pts = (S, n, col, size, o = {}) => { const g = new THREE.BufferGeometry(); const a = new Float32Array(n * 3); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); const p = new THREE.Points(g, new THREE.PointsMaterial({ color: col, size, map: o.map || glowT(), transparent: true, opacity: 0.95, depthWrite: false, blending: o.solid ? THREE.NormalBlending : THREE.AdditiveBlending, sizeAttenuation: true, fog: false })); p.frustumCulled = false; S.add(p); return { p, a, g }; };

// ---------- THE DRAGON ----------
export function dragon48(S, { s = 1, name = 'dragon', col = 0x9a2a2a, belly = 0xe8b860, wing = 0x7a1f2a, horn = 0xf0e2c0 } = {}) {
  const root = new THREE.Group(); root.name = name; S.add(root); const g = new THREE.Group(); g.scale.setScalar(s); root.add(g);
  const mS = std({ map: scaleT(col), roughness: 0.55, metalness: 0.05 }), mB = std({ map: scaleT(belly, true), roughness: 0.7 }), mH = M(horn, { roughness: 0.45 }), mDark = M(new THREE.Color(col).multiplyScalar(0.45).getHex(), { roughness: 0.5 });
  const mW = std({ map: wingT(wing), side: THREE.DoubleSide, roughness: 0.75, transparent: true, opacity: 0.97 }); const mClaw = M(0x2a2420, { roughness: 0.4 });
  // body: hips -> torso (pitch around the hips)
  const hips = put(g, new THREE.Group(), [0, 8.6, -3.5]); const torso = put(hips, new THREE.Group(), [0, 0, 0]);
  const bod = put(torso, mesh(sph(4.8, 28, 20), mS), [0, 0.6, 3.0]); bod.scale.set(1, 0.95, 1.7); const bel = put(torso, mesh(sph(3.7, 24, 16), mB), [0, -0.9, 3.4]); bel.scale.set(0.86, 0.8, 1.6);
  const chest = put(torso, mesh(sph(3.8, 24, 18), mS), [0, 1.0, 7.4]); chest.scale.set(1.05, 1.05, 1.0); put(torso, mesh(sph(3.2, 20, 14), mB), [0, -0.2, 8.2]).scale.set(0.9, 0.95, 0.8);
  for (let i = 0; i < 9; i++) put(torso, mesh(new THREE.ConeGeometry(0.55 - i * 0.02, 1.9 - i * 0.05, 4), mDark), [0, 4.6 - Math.abs(i - 4) * 0.12, 9 - i * 1.6], [-0.3, Math.PI / 4, 0]);
  // neck: 6 segments from the chest
  const neckBase = put(torso, new THREE.Group(), [0, 2.4, 9.4]); const neck = []; let par = neckBase;
  for (let i = 0; i < 6; i++) { const j = put(par, new THREE.Group(), [0, 0, i ? 1.6 : 0]); const r = 2.2 - i * 0.15; put(j, mesh(sph(r, 18, 14), mS), [0, 0, 0.9]).scale.set(1, 1, 1.25); put(j, mesh(sph(r * 0.8, 14, 10), mB), [0, -r * 0.42, 1.0]).scale.set(0.85, 0.7, 1.2);
    put(j, mesh(new THREE.ConeGeometry(0.42, 1.3, 4), mDark), [0, r * 0.95, 0.8], [-0.5, Math.PI / 4, 0]); neck.push(j); par = j; }
  const neckTip = put(par, new THREE.Group(), [0, 0, 1.9]);
  // head: round skull + tapered snout + hinged lower jaw
  const head = put(neckTip, new THREE.Group(), [0, 0.3, 0.4]); const taper = (r1, r2, len, sy = 0.75) => { const m = mesh(cyl(r1, r2, len, 18), mS); m.rotation.x = Math.PI / 2; m.scale.z = sy; return m; };
  const skull = put(head, mesh(sph(1.75, 22, 16), mS), [0, 0.55, 0.9]); skull.scale.set(1.0, 0.85, 1.05); const snout = put(head, taper(0.95, 1.45, 3.6, 0.62), [0, 0.15, 3.3]);
  put(head, mesh(sph(0.95, 16, 12), mS), [0, 0.18, 5.05]).scale.set(1, 0.62, 0.7); put(head, mesh(rb(1.9, 0.4, 3.2, 0.18), mB), [0, -0.55, 3.4]);
  const ridge = put(head, mesh(new THREE.ConeGeometry(0.35, 3.0, 4), mDark), [0, 1.05, 3.4], [Math.PI / 2 + 0.22, 0, 0]); ridge.scale.z = 0.5;
  const teeth = new THREE.Group(); head.add(teeth); for (let i = 0; i < 5; i++) for (const sx of [-1, 1]) put(teeth, mesh(new THREE.ConeGeometry(0.13, 0.55 + (i === 1 ? 0.35 : 0), 5), M(0xfaf4e4, { roughness: 0.3 }), false), [sx * (0.95 - i * 0.07), -0.72, 2.2 + i * 0.62], [Math.PI, 0, 0]);
  const jaw = put(head, new THREE.Group(), [0, -0.45, 1.0]); const jm = put(jaw, taper(0.75, 1.15, 4.4, 0.42), [0, -0.35, 2.3]); jm.material = mS; put(jaw, mesh(rb(1.7, 0.25, 3.8, 0.1), mB), [0, -0.66, 2.4]);
  put(jaw, mesh(rb(1.5, 0.1, 3.6, 0.04), basic(0x5a1418)), [0, -0.12, 2.4]); const tongue = put(jaw, mesh(rb(0.8, 0.22, 2.6, 0.1), M(0xc84a5a, { roughness: 0.4 })), [0, -0.02, 2.2]);
  for (let i = 0; i < 5; i++) for (const sx of [-1, 1]) put(jaw, mesh(new THREE.ConeGeometry(0.12, 0.45, 5), M(0xfaf4e4, { roughness: 0.3 }), false), [sx * (0.82 - i * 0.07), 0.05, 0.9 + i * 0.7]);
  const mouthIn = put(head, mesh(rb(1.6, 0.6, 3.4, 0.25), basic(0x3a0c10)), [0, -0.75, 2.6]);
  // horns sweep back, cheek spikes, brows, eyes, nostrils
  for (const sx of [-1, 1]) { const hg = put(head, new THREE.Group(), [sx * 1.0, 1.45, 0.3]); hg.rotation.set(-1.25, sx * 0.3, sx * -0.3); for (let i = 0; i < 5; i++) put(hg, mesh(cyl(0.3 - i * 0.055, 0.38 - i * 0.055, 0.95, 10), mH), [0, i * 0.85, -i * i * 0.07], [-i * 0.14, 0, 0]); put(hg, mesh(new THREE.ConeGeometry(0.1, 0.7, 8), mH), [0, 4.3, -1.6], [-0.7, 0, 0]);
    for (let k = 0; k < 3; k++) { const c = put(head, mesh(new THREE.ConeGeometry(0.28, 1.3 - k * 0.2, 4), mDark), [sx * (1.45 - k * 0.05), 0.1 - k * 0.45, 0.1 + k * 0.35], [0.3, 0, sx * (1.75 + k * 0.15)]); c.scale.z = 0.35; } }
  const brows = [-1, 1].map(sx => { const b = put(head, mesh(rb(1.15, 0.34, 0.75, 0.15), mDark), [sx * 0.82, 1.32, 2.05]); b.userData.sx = sx; return b; });
  const eyeM = std({ color: 0xffc23a, emissive: 0xff9a10, emissiveIntensity: 1.6, roughness: 0.2 }); const eyes = [-1, 1].map(sx => { const e = put(head, mesh(sph(0.42, 16, 12), eyeM, false), [sx * 1.08, 0.92, 2.0]); e.scale.set(0.7, 0.85, 0.8); put(e, new THREE.Mesh(bx(0.14, 0.7, 0.2), basic(0x140808)), [sx * 0.16, 0, 0.32], [0, sx * 0.6, 0]); const gl = glow44(0xffb020, 1.6, 0.6); e.add(gl); return e; });
  const nostrils = [-1, 1].map(sx => { put(head, new THREE.Mesh(sph(0.16, 8, 6), basic(0x1a0606)), [sx * 0.42, 0.52, 5.4]); return [sx * 0.42, 0.55, 5.5]; });
  // wings (inner arm + outer hand; membrane between the fingers)
  const wingShape = (pts) => { const sh = new THREE.Shape(); pts.forEach(([a, b], i) => i ? sh.lineTo(a, b) : sh.moveTo(a, b)); return new THREE.ShapeGeometry(sh); };
  const innerG = wingShape([[0, 0], [7.5, 1.2], [7.5, -1.5], [6.0, -3.2], [4.4, -4.0], [2.4, -4.6], [0.2, -4.4]]), outerG = wingShape([[0, 0], [9.0, 2.6], [11.5, -1.8], [9.4, -2.6], [8.6, -6.0], [6.4, -4.6], [4.8, -7.2], [3.0, -5.6], [0.4, -6.0], [0, -3.0]]);
  const fixUV = (geo, W, H) => { const p = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / W, (p.getY(i) + H) / (H * 1.4)); };
  fixUV(innerG, 8, 5); fixUV(outerG, 12, 7);
  const wings = [-1, 1].map(sx => { const sh = put(torso, new THREE.Group(), [sx * 2.6, 3.2, 7.0]); const arm = put(sh, new THREE.Group(), []); arm.scale.x = sx;
    const mi = put(arm, mesh(innerG, mW), [0, 0, 0], [Math.PI / 2, 0, 0]); put(arm, mesh(cyl(0.38, 0.5, 7.6, 10), mS), [3.8, 0, -1.0], [0, 0, Math.PI / 2]);
    const hand = put(arm, new THREE.Group(), [7.5, 0, -1.2]); put(hand, mesh(outerG, mW), [0, 0, 0], [Math.PI / 2, 0, 0]); put(hand, mesh(sph(0.6, 10, 8), mS), []);
    for (const [a, b] of [[9.0, 2.6], [11.5, -1.8], [8.6, -6.0], [4.8, -7.2], [0.4, -6.0]]) { const len = Math.hypot(a, b); const f = put(hand, mesh(cyl(0.12, 0.3, len, 6), mDark), [a / 2, 0, b / 2], [0, -Math.atan2(b, a), Math.PI / 2]); f.rotation.order = 'YZX'; }
    put(hand, mesh(new THREE.ConeGeometry(0.25, 1.1, 6), mClaw), [-0.2, 0.3, -0.3], [0, 0, 0.6]); return { sh, arm, hand, sx }; });
  // legs
  const legs = [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([sx, front]) => { const L = put(front > 0 ? torso : hips, new THREE.Group(), [sx * (front > 0 ? 2.9 : 3.3), front > 0 ? -1.6 : -1.2, front > 0 ? 7.6 : 0.6]); const r = front > 0 ? 1.2 : 1.55;
    put(L, mesh(sph(r * 1.4, 14, 10), mS), [0, 0.2, 0]).scale.set(0.9, 1.1, 1.1); put(L, mesh(cyl(r, r * 0.8, 4.2, 12), mS), [0, -2.2, 0]); const knee = put(L, new THREE.Group(), [0, -4.2, 0]); put(knee, mesh(sph(r * 0.85, 12, 8), mS), []);
    put(knee, mesh(cyl(r * 0.75, r * 0.6, 3.0, 12), mS), [0, -1.5, 0.0]); const foot = put(knee, new THREE.Group(), [0, -3.0, 0]); put(foot, mesh(rb(r * 2.0, 0.9, r * 2.4, 0.35), mS), [0, -0.1, 0.4]);
    for (let i = -1; i <= 1; i++) put(foot, mesh(new THREE.ConeGeometry(0.24, 0.9, 6), mClaw), [i * r * 0.62, -0.2, 0.4 + r * 1.2], [Math.PI / 2 - 0.2, 0, 0]); return { L, knee, foot, front: front > 0, sx }; });
  // tail: 9 segments from the hips
  const tail = []; par = put(hips, new THREE.Group(), [0, 0.2, -2.6]); for (let i = 0; i < 10; i++) { const j = put(par, new THREE.Group(), [0, 0, i ? -2.0 : 0]); const r = 2.4 - i * 0.21; put(j, mesh(sph(r, 14, 10), mS), [0, 0, -1.0]).scale.set(1, 0.95, 1.3); put(j, mesh(new THREE.ConeGeometry(0.4 - i * 0.025, 1.2 - i * 0.05, 4), mDark), [0, r * 0.9, -1.0], [-0.4, Math.PI / 4, 0]); tail.push(j); par = j; }
  const spade = put(par, new THREE.Group(), [0, 0, -2.2]); put(spade, mesh(new THREE.ConeGeometry(1.1, 2.4, 4), mDark), [0, 0, -0.6], [-Math.PI / 2, 0, 0]).scale.y = 1; put(spade, mesh(new THREE.ConeGeometry(0.9, 1.0, 4), mDark), [0, 0, 0.3], [Math.PI / 2, 0, 0]);
  // fire + smoke particles (world space)
  const NF = 150, F = pts(S, NF, 0xff8a1a, 2.4), F2 = pts(S, 90, 0xfff0a0, 1.5); F.p.material.opacity = 0.7; F2.p.material.opacity = 0.6; const fs = [...Array(NF)].map((_, i) => [Math.random(), (Math.random() - 0.5), (Math.random() - 0.5), 0.7 + Math.random() * 0.6]);
  const NS = 30, SM = pts(S, NS, 0x5a5050, 2.2, { solid: true, map: smokeT() }); SM.p.material.opacity = 0.5; const ss = [...Array(NS)].map(() => [Math.random(), Math.random() - 0.5, Math.random() - 0.5]);
  const fireLight = new THREE.PointLight(0xff8a2a, 0, 70, 1.4); S.add(fireLight); const glowF = glow44(0xff9a30, 10, 0); S.add(glowF);
  let fireK = 0, smokeK = 0; const v = new THREE.Vector3(), q = new THREE.Quaternion(), dir = new THREE.Vector3();
  const o = { root, g, head, neckTip, jawG: jaw, torso, hips, tongue, name, s,
    pose(p = {}) { const n = p.neck || [0, 0], hd = p.head || [0, 0, 0], w = p.wing || [0, 1], lg = p.legs || [0, 0, 0, 0], tl = p.tail || [0, 0], cr = p.crouch || 0;
      g.position.y = (p.y || 0) - cr * 2.0; g.rotation.set((p.pitch || 0) * D, (p.yaw || 0) * D, (p.roll || 0) * D); torso.rotation.x = -(p.rear || 0) * D;
      neck.forEach((j, i) => { j.rotation.set(-(n[0] / 6) * D * [1.5, 1.2, 0.8, 0.3, -0.4, -0.8][i], (n[1] / 6) * D, 0); }); head.rotation.set((hd[0] + n[0] * 0.35) * D, hd[1] * D, (hd[2] || 0) * D);
      jaw.rotation.x = (p.jaw || 0) * 38 * D; tongue.position.y = 0.12 + (p.jaw || 0) * 0.1;
      wings.forEach(({ sh, arm, hand, sx }) => { const fold = cl01(w[1]); sh.rotation.set(0, sx * (-20 - fold * 55) * D, sx * (w[0] + 10 - fold * 18) * D); arm.rotation.set(fold * 8 * D, 0, 0); hand.rotation.set(0, (fold * 150 + Math.min(0, w[0]) * -0.3) * D, (fold * -20 + w[0] * 0.35) * D * sx * 0); });
      legs.forEach((l, i) => { const a = lg[i] || 0; l.L.rotation.x = (a - cr * (l.front ? 22 : 40)) * D; l.knee.rotation.x = (Math.max(0, -a) * 0.9 + cr * (l.front ? 40 : 70)) * D; l.foot.rotation.x = (-a * 0.3 - cr * (l.front ? 18 : 30)) * D + (p.rear || 0) * D * (l.front ? 1 : 0); });
      tail.forEach((j, i) => { j.rotation.set(-(tl[1] / 10) * D + (i > 5 ? 0.05 : 0), (tl[0] / 10) * D * (0.5 + i * 0.12), 0); });
      if (p.brow !== undefined) o.mood(p.brow); },
    walk(t, sp = 1) { const c = t * 3.2 * sp; return { legs: [Math.sin(c) * 24, Math.sin(c + Math.PI) * 24, Math.sin(c + Math.PI) * 26, Math.sin(c) * 26], y: Math.abs(Math.sin(c)) * 0.35, roll: Math.sin(c) * 1.5, tail: [Math.sin(c * 0.5) * 22, 4] }; },
    eyes(k) { eyeM.emissiveIntensity = 0.3 + 1.6 * k; eyes.forEach(e => { e.children[1].material.opacity = 0.6 * k; }); },
    mood(k) { brows.forEach(b => { b.rotation.z = b.userData.sx * k * 0.45; b.position.y = 1.55 - k * 0.12; }); },
    mouth() { root.updateMatrixWorld(true); return jaw.localToWorld(new THREE.Vector3(0, 0.5, 4.8)); },
    headPos() { root.updateMatrixWorld(true); return head.localToWorld(new THREE.Vector3(0, 0.8, 1.8)); },
    seat() { root.updateMatrixWorld(true); const p = neck[1].localToWorld(new THREE.Vector3(0, 2.0, 0.6)); neck[1].getWorldQuaternion(q); return { p, q: q.clone() }; },
    fire(t, k) { fireK = k; }, smoke(t, k) { smokeK = k; },
    update(t) { root.updateMatrixWorld(true); const m0 = jaw.localToWorld(new THREE.Vector3(0, 0.6, 4.2)); const m1 = jaw.localToWorld(new THREE.Vector3(0, -0.2, 14)); dir.copy(m1).sub(m0).normalize();
      F.p.visible = F2.p.visible = fireK > 0.01; fireLight.intensity = 260 * fireK * (1 + Math.sin(t * 37) * 0.15); fireLight.position.copy(m0).addScaledVector(dir, 6); glowF.position.copy(m0).addScaledVector(dir, 3); glowF.material.opacity = 0.35 * fireK; glowF.scale.setScalar(6 + 3 * fireK);
      if (fireK > 0.01) { const L = 26 * s * Math.min(1, fireK * 1.4); const side = new THREE.Vector3(dir.z, 0, -dir.x).normalize(), up = new THREE.Vector3().crossVectors(side, dir);
        const fill = (P, arr, n, wide) => { for (let i = 0; i < n; i++) { const f = fs[i % NF]; const u = (f[0] + t * 1.6 * f[3]) % 1; const d = u * L, spread = (0.4 + u * 5.5 * wide) * s; v.copy(m0).addScaledVector(dir, d).addScaledVector(side, f[1] * spread + Math.sin(t * 9 + i) * 0.3 * u).addScaledVector(up, f[2] * spread + u * u * 2.2 * s); P.a[i * 3] = v.x; P.a[i * 3 + 1] = v.y; P.a[i * 3 + 2] = v.z; } P.g.attributes.position.needsUpdate = true; };
        fill(F, fs, NF, 1); fill(F2, fs, 90, 0.45); F.p.material.size = 2.6 * s; F2.p.material.size = 1.6 * s; }
      SM.p.visible = smokeK > 0.01; if (smokeK > 0.01) { ss.forEach((sd, i) => { const u = (sd[0] + t * 0.5) % 1; const nz = nostrils[i % 2]; v.set(nz[0] + sd[1] * u * 2, nz[1] + u * 3.2, nz[2] + 0.3 + sd[2] * u * 1.2); head.localToWorld(v); v.y += u * 3 * s; SM.a[i * 3] = v.x; SM.a[i * 3 + 1] = v.y; SM.a[i * 3 + 2] = v.z; }); SM.g.attributes.position.needsUpdate = true; SM.p.material.opacity = 0.45 * smokeK; SM.p.material.size = 2.4 * s; } } };
  o.pose({}); o.eyes(1); o.mood(0.6); return o;
}

// ---------- the old plow horse ----------
export function horse48(S, { col = 0x8a5a32, mane = 0xe8dcc4, name = 'horse' } = {}) { const root = new THREE.Group(); root.name = name; S.add(root); const g = put(root, new THREE.Group(), []);
  const mC = M(col, { roughness: 0.75 }), mMane = std({ map: strawT(), color: mane, roughness: 1 }), mDk = M(new THREE.Color(col).multiplyScalar(0.55).getHex()), mHoof = M(0x2a2420), mFeath = M(0xf0e8dc, { roughness: 1 });
  const body = put(g, new THREE.Group(), [0, 4.2, 0]); put(body, mesh(rb(2.4, 2.6, 5.4, 1.0), mC), []); put(body, mesh(rb(2.3, 0.5, 2.0, 0.2), M(0x6a3a22, { roughness: 0.5 })), [0, 1.35, 0.1]); put(body, mesh(rb(2.5, 0.9, 0.5, 0.2), M(0x6a3a22)), [0, 1.4, -0.8]);
  put(body, mesh(rb(2.6, 0.4, 1.6, 0.15), tmat(stripeT('#c83a3a', '#f2e6c8', 6), 1, 1)), [0, 1.0, 0.1]); const sR = put(body, new THREE.Group(), []);
  const neck = put(body, new THREE.Group(), [0, 0.9, 2.4]); put(neck, mesh(rb(1.5, 3.2, 1.8, 0.6), mC), [0, 1.3, 0.5], [-0.45, 0, 0]); put(neck, mesh(rb(0.5, 3.0, 1.6, 0.2), mMane), [0, 1.65, 0.0], [-0.45, 0, 0]);
  const head = put(neck, new THREE.Group(), [0, 2.8, 1.3]); put(head, mesh(rb(1.4, 1.4, 1.6, 0.5), mC), [0, 0, 0]); put(head, mesh(rb(1.1, 1.0, 1.7, 0.4), mC), [0, -0.45, 1.25]); put(head, mesh(rb(1.12, 0.9, 0.8, 0.35), M(0x9a8a80)), [0, -0.55, 1.9]);
  for (const sx of [-1, 1]) { put(head, new THREE.Mesh(sph(0.16, 10, 8), basic(0x140c08)), [sx * 0.66, 0.15, 0.4]); put(head, new THREE.Mesh(sph(0.05, 6, 5), basic(0xffffff)), [sx * 0.7, 0.2, 0.5]); const ear = put(head, mesh(new THREE.ConeGeometry(0.2, 0.7, 6), mC), [sx * 0.45, 0.85, -0.2], [0, 0, sx * -0.9]); ear.name = 'ear'; put(head, new THREE.Mesh(sph(0.09, 6, 5), basic(0x2a1a14)), [sx * 0.3, -0.5, 2.3]); }
  put(head, mesh(rb(0.5, 0.25, 1.2, 0.1), mMane), [0, 0.7, 0.1]); const hat = put(head, new THREE.Group(), [0, 0.95, 0.0]); put(hat, mesh(cyl(1.0, 1.0, 0.08, 20), std({ map: strawT(), roughness: 1 })), []); put(hat, mesh(cyl(0.5, 0.55, 0.5, 16), std({ map: strawT(), roughness: 1 })), [0, 0.26, 0]); put(hat, mesh(cyl(0.56, 0.56, 0.12, 16), M(0xc83a3a)), [0, 0.12, 0]); hat.rotation.z = 0.18;
  const legs = [[-0.75, 2.0], [0.75, 2.0], [-0.75, -2.0], [0.75, -2.0]].map(([x, z]) => { const L = put(body, new THREE.Group(), [x, -0.8, z]); put(L, mesh(rb(0.75, 2.0, 0.85, 0.3), mC), [0, -1.0, 0]); const kn = put(L, new THREE.Group(), [0, -2.0, 0]); put(kn, mesh(rb(0.55, 1.2, 0.6, 0.2), mC), [0, -0.5, 0]); put(kn, mesh(rb(0.78, 0.55, 0.8, 0.25), mFeath), [0, -1.05, 0]); put(kn, mesh(rb(0.66, 0.3, 0.7, 0.1), mHoof), [0, -1.38, 0.05]); return { L, kn }; });
  const tailG = put(body, new THREE.Group(), [0, 0.8, -2.7]); put(tailG, mesh(rb(0.55, 2.6, 0.6, 0.25), mMane), [0, -1.2, -0.3], [0.3, 0, 0]);
  const o = { root, g, body, head, neck, hat, legs, name,
    pose({ gallop = 0, phase = 0, neck: nk = 0, head: hd = 0, tail = 0, rear = 0, turn = 0 } = {}) { const c = phase; body.position.y = 4.2 + Math.abs(Math.sin(c)) * 0.35 * gallop; body.rotation.x = (Math.sin(c) * 4 * gallop - rear) * D;
      neck.rotation.set((nk + Math.sin(c + 0.6) * 8 * gallop) * D, turn * D, 0); head.rotation.x = hd * D; tailG.rotation.x = (20 + tail + Math.sin(c * 2) * 10 * gallop) * D;
      legs.forEach(({ L, kn }, i) => { const ph = c + (i === 0 ? 0 : i === 1 ? 0.5 : i === 2 ? Math.PI : Math.PI + 0.5); const a = Math.sin(ph) * 34 * gallop + (i < 2 ? rear * 1.6 : -rear * 0.6); L.rotation.x = a * D; kn.rotation.x = Math.max(0, Math.cos(ph)) * 60 * gallop * D + (i < 2 ? rear * 1.2 : 0) * D; }); },
    saddle() { root.updateMatrixWorld(true); return body.localToWorld(new THREE.Vector3(0, 1.55, 0.1)); } };
  o.pose(); return o; }

// ---------- props ----------
export function lance48(S, { col = '#2a5ad8' } = {}) { const g = new THREE.Group(); S.add(g); const mat = tmat(stripeT(col, '#f4ecd8', 10, false), 1, 3);
  const back = put(g, mesh(cyl(0.16, 0.2, 5.6, 12), mat), [0, 0, 2.2], [Math.PI / 2, 0, 0]); const vamp = put(g, mesh(cyl(0.12, 0.95, 1.4, 16, true), M(0xc8ccd4, { metalness: 0.85, roughness: 0.3, side: THREE.DoubleSide })), [0, 0, 0.5], [-Math.PI / 2, 0, 0]);
  const front = put(g, new THREE.Group(), [0, 0, 5.0]); put(front, mesh(cyl(0.1, 0.16, 6.4, 12), mat), [0, 0, 3.2], [Math.PI / 2, 0, 0]); put(front, mesh(new THREE.ConeGeometry(0.16, 0.7, 10), M(0xc8ccd4, { metalness: 0.85, roughness: 0.3 })), [0, 0, 6.7], [Math.PI / 2, 0, 0]);
  const splinters = [...Array(6)].map((_, i) => put(g, mesh(bx(0.06, 0.06, 0.6), M(0xe8dcc0)), [Math.cos(i) * 0.1, Math.sin(i) * 0.1, 5.0]));
  return { g, front, snap(k, t = 0) { const e = cl01(k); front.position.set(e * 3.5, e * 4 - e * e * 9, 5.0 + e * 5); front.rotation.set(e * 2.2, e * 4, 0); splinters.forEach((s, i) => { s.visible = e > 0.001; s.position.set(Math.cos(i * 1.7) * e * 2.2, Math.sin(i * 2.3) * e * 2.2 - e * e * 3, 5.0 + e * (1 + i * 0.3)); s.rotation.set(e * i, e * 2, 0); }); }, tip() { g.updateMatrixWorld(true); return front.localToWorld(new THREE.Vector3(0, 0, 6.8)); } }; }
export function shield48(S) { const g = new THREE.Group(); S.add(g); const wood = std({ map: plank(0x9a6a3a), roughness: 0.85 }); const face = put(g, mesh(cyl(1.5, 1.5, 0.22, 28), wood), [0, 0, 0], [Math.PI / 2, 0, 0]); const rim = put(g, mesh(new THREE.TorusGeometry(1.5, 0.1, 8, 28), M(0x8a8c94, { metalness: 0.8, roughness: 0.35 })), [0, 0, 0]);
  const boss = put(g, mesh(sph(0.36, 14, 10), M(0xb8bcc4, { metalness: 0.85, roughness: 0.3 })), [0, 0, 0.12]); boss.scale.z = 0.6; const cr = put(g, mesh(new THREE.PlaneGeometry(1.7, 2.1), std({ map: crestT(), transparent: true, roughness: 0.8 })), [0, 0, 0.13]);
  const NE = 40, E = pts(S, NE, 0xff9a30, 0.5); const es = [...Array(NE)].map(() => [Math.random(), (Math.random() - 0.5) * 2.6, (Math.random() - 0.5) * 2.6]);
  return { g, embers: E, burn(k, t = 0) { const c = cl01(k); wood.color.setRGB(1 - c * 0.9, 1 - c * 0.93, 1 - c * 0.95); wood.emissive = wood.emissive || new THREE.Color(); wood.emissive.setRGB(c * (1 - c) * 2.4, c * (1 - c) * 0.8, 0); cr.material.opacity = 1 - c; const crumble = cl01((k - 0.6) / 0.4);
      face.scale.set(1 - crumble * 0.9, 1, 1 - crumble * 0.9); cr.visible = crumble < 0.3; rim.scale.setScalar(1 - crumble * 0.1); rim.position.y = -crumble * 2; rim.rotation.x = crumble * 1.2; boss.position.y = -crumble * 2.5; E.p.visible = c > 0.05 && crumble < 1;
      if (E.p.visible) { g.updateMatrixWorld(true); const v = new THREE.Vector3(); es.forEach((e, i) => { const u = (e[0] + t * 0.8) % 1; v.set(e[1] * (1 - crumble * 0.5), e[2] * (1 - crumble * 0.5) + u * 2, 0.3); g.localToWorld(v); E.a[i * 3] = v.x; E.a[i * 3 + 1] = v.y + u * 2; E.a[i * 3 + 2] = v.z; }); E.g.attributes.position.needsUpdate = true; } } }; }
export function bolt48(S, { col = 0xcfe8ff, n = 14 } = {}) { const g = new THREE.Group(); S.add(g); const mat = basic(col, { transparent: true, opacity: 1, fog: false, blending: THREE.AdditiveBlending, depthWrite: false }), core = basic(0xffffff, { transparent: true, fog: false });
  const segs = [...Array(n)].map(() => { const a = put(g, new THREE.Mesh(cyl(0.45, 0.45, 1, 6), mat), []); const b = put(g, new THREE.Mesh(cyl(0.16, 0.16, 1, 6), core), []); return [a, b]; }); const branches = [...Array(6)].map(() => put(g, new THREE.Mesh(cyl(0.1, 0.1, 1, 5), core), []));
  const glows = [...Array(5)].map(() => { const s = glow44(0x9fd0ff, 5, 0.5); g.add(s); return s; }); const L = new THREE.PointLight(0xbfe0ff, 0, 160, 1.2); g.add(L);
  const P = [], up = new THREE.Vector3(0, 1, 0), A = new THREE.Vector3(), B = new THREE.Vector3(), mid = new THREE.Vector3();
  const seg = (m, a, b, w = 1) => { mid.copy(a).add(b).multiplyScalar(0.5); m.position.copy(mid); const d = B.copy(b).sub(a); m.scale.set(w, d.length(), w); m.quaternion.setFromUnitVectors(up, d.normalize()); };
  return { g, light: L, strike(from, to, k, t = 0) { g.visible = k > 0.01; if (!g.visible) { L.intensity = 0; return; } const R = rnd(Math.floor(t * 18) + 3); P.length = 0; for (let i = 0; i <= n; i++) { const u = i / n; const j = i === 0 || i === n ? 0 : 1; P.push(new THREE.Vector3(from[0] + (to[0] - from[0]) * u + (R() - 0.5) * 5 * j, from[1] + (to[1] - from[1]) * u + (R() - 0.5) * 2 * j, from[2] + (to[2] - from[2]) * u + (R() - 0.5) * 5 * j)); }
      segs.forEach(([a, b], i) => { seg(a, P[i], P[i + 1], 1); seg(b, P[i], P[i + 1], 1); }); branches.forEach((br, i) => { const p0 = P[2 + i * 2]; A.copy(p0).add(new THREE.Vector3((R() - 0.5) * 10, -3 - R() * 4, (R() - 0.5) * 10)); seg(br, p0, A, 1); });
      mat.opacity = Math.min(1, k); glows.forEach((s, i) => { s.position.copy(P[Math.floor(i / 4 * n)]); s.material.opacity = 0.45 * k; }); L.position.copy(P[n - 2]); L.intensity = 40 * k; } }; }
export function spark48(S, { col = 0x9fd8ff, n = 6 } = {}) { const g = new THREE.Group(); S.add(g); const mat = basic(col, { transparent: true, fog: false, blending: THREE.AdditiveBlending, depthWrite: false }); const up = new THREE.Vector3(0, 1, 0);
  const arcs = [...Array(n)].map(() => [...Array(4)].map(() => put(g, new THREE.Mesh(cyl(0.05, 0.05, 1, 4), mat), []))); const gl = glow44(col, 5, 0.6); g.add(gl); const L = new THREE.PointLight(col, 0, 14, 1.5); g.add(L);
  return { g, set(t, c, r = 1.6, k = 1) { g.visible = k > 0.01; if (!g.visible) return; const R = rnd(Math.floor(t * 24) + 7); gl.position.set(...c); gl.material.opacity = 0.5 * k; L.position.set(...c); L.intensity = 8 * k;
      arcs.forEach((segs) => { let p = new THREE.Vector3(c[0] + (R() - 0.5) * r * 2, c[1] + (R() - 0.5) * r * 2, c[2] + (R() - 0.5) * r * 2); const show = R() < 0.75; segs.forEach(m => { const q = p.clone().add(new THREE.Vector3((R() - 0.5) * 0.9, (R() - 0.5) * 0.9, (R() - 0.5) * 0.9)); const d = q.clone().sub(p); m.visible = show; m.position.copy(p).add(q).multiplyScalar(0.5); m.scale.set(1, d.length(), 1); m.quaternion.setFromUnitVectors(up, d.normalize()); p = q; }); }); mat.opacity = k; } }; }
// avatar skin -> shining steel (keeps the painted face)
export function steel48(A, k) { if (!A._steel) { A._steel = []; A.root.traverse(m => { if (!m.isMesh || !m.material || Array.isArray(m.material)) return; const isSkin = m === A.headMesh || (!m.material.map && Math.abs((m.material.roughness ?? 0) - 0.55) < 1e-6 && m.material.isMeshStandardMaterial); if (!isSkin) return; if (m !== A.headMesh) m.material = m.material.clone(); A._steel.push([m.material, m.material.color.clone(), m.material.metalness || 0, m.material.roughness]); }); }
  const tgt = new THREE.Color(0xd8e0ec); A._steel.forEach(([mt, c0, me, ro]) => { mt.color.copy(c0).lerp(tgt, k); mt.metalness = me + (0.9 - me) * k; mt.roughness = ro + (0.18 - ro) * k; }); }
// avatar fades to a see-through shimmer (k 1 = invisible)
export function ghost48(A, k) { if (!A._ghost) { A._ghost = []; A.root.traverse(m => { if (!m.material) return; const ms = Array.isArray(m.material) ? m.material : [m.material]; const cl = ms.map(x => { const c = (m === A.headMesh || x === A.faceMat) ? x : x.clone(); A._ghost.push([c, x.opacity ?? 1, x.transparent]); return c; }); m.material = Array.isArray(m.material) ? cl : cl[0]; }); }
  A._ghost.forEach(([mt, op, tr]) => { mt.transparent = k > 0.001 || tr; mt.opacity = op * (1 - k); mt.depthWrite = k < 0.5; }); if (A.blob) A.blob.visible = k < 0.9; A.root.traverse(m => { if (m.isMesh) m.castShadow = k < 0.6; }); }

// ---------- the world ----------
function tower(g, x, z, r, h, roofH, roofCol, y0 = 0) { const st = tmat(ashlar(0xd8c8a8), Math.max(2, r), Math.max(2, h / 8)); put(g, mesh(cyl(r, r * 1.05, h, 20), st, false), [x, y0 + h / 2, z]);
  for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; put(g, mesh(bx(r * 0.42, r * 0.4, r * 0.3), st, false), [x + Math.cos(a) * r, y0 + h + r * 0.15, z + Math.sin(a) * r], [0, -a, 0]); }
  put(g, mesh(new THREE.ConeGeometry(r * 1.15, roofH, 20), M(roofCol, { roughness: 0.6 }), false), [x, y0 + h + roofH / 2 + r * 0.1, z]); const fp = put(g, mesh(cyl(0.12 * r / 3, 0.12 * r / 3, r * 1.4, 6), M(0x3a3a40)), [x, y0 + h + roofH + r * 0.7, z]);
  const fl = put(g, mesh(new THREE.PlaneGeometry(r * 1.2, r * 0.6), std({ color: 0x2a5ad8, side: THREE.DoubleSide, roughness: 1 }), false), [x + r * 0.6, y0 + h + roofH + r * 1.1, z]); for (let i = 0; i < 3; i++) put(g, new THREE.Mesh(new THREE.PlaneGeometry(r * 0.22, r * 0.5), basic(0xffd88a)), [x, y0 + h * (0.45 + i * 0.16), z + r + 0.05]); return fl; }
function pavilion(g, x, z, { w = 9, d = 9, h = 6, a = '#c83a3a', b = '#f4ecd8', ry = 0, top = '#2a5ad8' } = {}) { const T = put(g, new THREE.Group(), [x, 0, z], [0, ry, 0]); const wall = std({ map: stripeT(a, b, 10), side: THREE.DoubleSide, roughness: 0.9 });
  put(T, mesh(cyl(w / 2, w / 2, h, 20, true), wall), [0, h / 2, 0]); put(T, mesh(new THREE.ConeGeometry(w / 2 + 0.6, h * 0.7, 20), std({ map: stripeT(a, b, 16), roughness: 0.9 })), [0, h + h * 0.35, 0]);
  for (let i = 0; i < 20; i++) { const an = i / 20 * 6.283; put(T, mesh(new THREE.ConeGeometry(0.35, 0.8, 3), M(i % 2 ? 0xe8c050 : new THREE.Color(a).getHex())), [Math.cos(an) * (w / 2 + 0.5), h - 0.3, Math.sin(an) * (w / 2 + 0.5)], [Math.PI, 0, 0]); }
  put(T, mesh(cyl(0.1, 0.1, 3, 6), M(0x3a3a40)), [0, h * 1.7 + 1.2, 0]); const fl = put(T, mesh(new THREE.PlaneGeometry(2, 1), std({ color: top, side: THREE.DoubleSide }), false), [1, h * 1.7 + 2.2, 0]); put(T, new THREE.Mesh(new THREE.PlaneGeometry(2.4, h * 0.75), basic(0x2a1a14)), [0, h * 0.37, w / 2 + 0.02]); return fl; }
function tree47(g, x, z, h, col, seed) { const R = rnd(seed); put(g, mesh(cyl(0.5, 0.8, h * 0.5, 8), M(0x5a3a22)), [x, h * 0.25, z]); const lm = std({ map: leafT(col), roughness: 1 }); for (let i = 0; i < 4; i++) put(g, mesh(sph(h * (0.24 + R() * 0.08), 12, 9), lm), [x + (R() - 0.5) * h * 0.3, h * (0.55 + R() * 0.25), z + (R() - 0.5) * h * 0.3]); }

export function brightmoor48(S, { time = 'golden', sunPos = [-10, 14, -12], area = 70, crowd = true, hemi = 1.1, fogK = 1 } = {}) {
  const sun = dayLight(S, { golden: time === 'golden', dusk: time === 'dusk', sunPos, area, hemi }); sun.shadow.camera.far = 260; Object.assign(sun.shadow.camera, { left: -area, right: area, top: area, bottom: -area }); sun.shadow.camera.updateProjectionMatrix();
  if (S.fog) { S.fog.near = 110 * fogK; S.fog.far = 520 * fogK; } const bg0 = S.background;
  const g = new THREE.Group(); S.add(g); const R = rnd(47);
  // ground: field + jousting track + rolling hills
  put(g, mesh(new THREE.PlaneGeometry(1400, 1400), tmat(grassT(), 160, 160), false), [0, -0.02, 0], [-Math.PI / 2, 0, 0]);
  put(g, mesh(new THREE.PlaneGeometry(120, 10), tmat(dirtT(), 12, 1), false), [0, 0.01, 0], [-Math.PI / 2, 0, 0]); put(g, mesh(new THREE.CircleGeometry(16, 32), tmat(dirtT(), 3, 3), false), [0, 0.012, -10], [-Math.PI / 2, 0, 0]);
  const scorchM = new THREE.MeshBasicMaterial({ map: glowT(), color: 0x0a0604, transparent: true, opacity: 0, depthWrite: false }); put(g, new THREE.Mesh(new THREE.CircleGeometry(9, 28), scorchM), [0, 0.04, 4], [-Math.PI / 2, 0, 0]);
  const hillM = tmat(grassT(), 40, 20, { color: 0xb8c890 }); [[-260, -300, 120, 40], [-60, -360, 160, 56], [160, -330, 140, 46], [330, -220, 120, 40], [-360, -120, 100, 34], [380, 60, 120, 36], [-380, 140, 120, 40], [0, 420, 180, 50], [240, 360, 120, 40], [-240, 380, 130, 44]].forEach(([x, z, r, h]) => { const m = put(g, mesh(sph(r, 28, 12, 0, 6.283, 0, Math.PI / 2), hillM, false), [x, -2, z]); m.scale.y = h / r; });
  // castle on its hill
  const [CX, CZ] = BM48.castle; const hill = put(g, mesh(sph(70, 32, 14, 0, 6.283, 0, Math.PI / 2), hillM, false), [CX, -2, CZ]); hill.scale.y = 0.42; const cy = 26; const cast = tmat(ashlar(0xd8c8a8), 14, 3);
  put(g, mesh(bx(90, 18, 8), cast, false), [CX, cy + 9, CZ + 26]); for (let i = 0; i < 22; i++) put(g, mesh(bx(2.4, 2.4, 8.4), cast, false), [CX - 44 + i * 4.2, cy + 19, CZ + 26]);
  put(g, mesh(bx(40, 30, 30), cast, false), [CX, cy + 15, CZ]); put(g, mesh(new THREE.ConeGeometry(24, 18, 4), M(0x2a4a9a, { roughness: 0.6 }), false), [CX, cy + 39, CZ], [0, Math.PI / 4, 0]).scale.z = 0.7;
  put(g, new THREE.Mesh(new THREE.PlaneGeometry(8, 10), basic(0x2a1c14)), [CX, cy + 5, CZ + 30.1]); const cflags = [tower(g, CX - 46, CZ + 26, 7, 32, 16, 0x2a4a9a, cy), tower(g, CX + 46, CZ + 26, 7, 32, 16, 0x2a4a9a, cy), tower(g, CX - 22, CZ - 6, 6, 46, 16, 0xa83a3a, cy), tower(g, CX + 22, CZ - 6, 6, 52, 18, 0x2a4a9a, cy), tower(g, CX, CZ - 14, 7.5, 64, 22, 0xa83a3a, cy)];
  for (let i = 0; i < 12; i++) put(g, new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.6), basic(0xffd88a)), [CX - 16 + (i % 6) * 6.4, cy + 12 + Math.floor(i / 6) * 9, CZ + 15.1]);
  // forests round the field
  for (let i = 0; i < 70; i++) { const a = R() * 6.283, rr = 120 + R() * 90; const x = Math.cos(a) * rr, z = Math.sin(a) * rr; if (z < -90 && Math.abs(x) < 120) continue; tree47(g, x, z, 14 + R() * 12, [0x3f6a2a, 0x557a30, 0x6a8a3a, 0xa88a2a][i % 4], i + 3); }
  // the tilt barrier (striped), behind the track
  const tilt = tmat(stripeT('#c83a3a', '#f4ecd8', 12, true), 10, 1); put(g, mesh(bx(84, 1.2, 0.5), tilt), [0, 3.4, -7]); for (let i = 0; i <= 14; i++) put(g, mesh(bx(0.5, 3.8, 0.5), M(0x6a4428)), [-42 + i * 6, 1.9, -7]); put(g, mesh(bx(84, 0.6, 0.4), tilt), [0, 1.6, -7]);
  // grandstand at z -46: three tiers facing +z, royal box in the middle
  const SZ = BM48.stand, wood = tmat(plank(0x8a6038), 10, 1); const tiers = [[0, 2.6, 0], [1, 5.2, -4.2], [2, 7.8, -8.4]];
  for (const [i, y, dz] of tiers) { put(g, mesh(bx(110, 0.5, 4.4), wood), [0, y, SZ + dz]); put(g, mesh(bx(110, y, 0.4), tmat(plank(0x6a4428), 10, 1)), [0, y / 2, SZ + dz + 2.1]); }
  put(g, mesh(bx(110, 14, 0.6), tmat(plank(0x5a3a22), 10, 2)), [0, 7, SZ - 11]); for (let i = 0; i <= 11; i++) put(g, mesh(bx(0.8, 18, 0.8), M(0x5a3a22)), [-55 + i * 10, 9, SZ - 10.6]);
  const awn = [['#c83a3a', '#f4ecd8'], ['#2a5ad8', '#f4ecd8'], ['#e8b030', '#c83a3a']]; for (let i = 0; i < 6; i++) { const x = -45 + i * 18; if (Math.abs(x) < 10) continue; const a = put(g, mesh(bx(17.6, 0.3, 12), std({ map: stripeT(...awn[i % 3], 12), roughness: 0.9 })), [x, 17.5, SZ - 4.6], [0.16, 0, 0]); }
  for (let i = 0; i < 9; i++) { const x = -48 + i * 12; const sh = put(g, mesh(new THREE.PlaneGeometry(3.4, 4.6), std({ map: crestT(), side: THREE.DoubleSide, roughness: 0.9 }), false), [x, 2.0, SZ + 2.5]); }
  // royal box
  const [BX, BZ] = BM48.box; put(g, mesh(bx(18, 11, 8), tmat(plank(0x5a3a22), 3, 2)), [BX, 5.5, BZ - 3]); put(g, mesh(bx(18.4, 0.6, 8.4), M(0xe8c050, { metalness: 0.6, roughness: 0.35 })), [BX, 11.0, BZ - 3]);
  put(g, mesh(bx(18, 1.6, 0.5), std({ color: 0x1f3f8f, roughness: 0.8 })), [BX, 10.9, BZ + 1.0]); const boxTex = put(g, mesh(new THREE.PlaneGeometry(14, 4), std({ map: label(['CASTLE', 'BRIGHTMOOR'], { bg: '#1f3f8f' }), roughness: 0.8 }), false), [BX, 6.6, BZ + 1.06]);
  for (const k of [-1, 1]) put(g, mesh(cyl(0.3, 0.3, 9, 10), M(0xe8c050, { metalness: 0.6, roughness: 0.35 })), [BX + k * 8.6, 15.5, BZ]); const can = put(g, mesh(bx(20, 0.4, 10), std({ map: stripeT('#1f3f8f', '#e8c050', 14), roughness: 0.9 })), [BX, 20.2, BZ - 3.5], [0.12, 0, 0]);
  for (let i = 0; i < 14; i++) put(g, mesh(new THREE.ConeGeometry(0.5, 1.2, 3), M(i % 2 ? 0xe8c050 : 0x1f3f8f)), [BX - 9.5 + i * 1.46, 19.4, BZ + 1.2], [Math.PI, 0, 0]);
  const thrones = [-3, 3].map(x => { put(g, mesh(rb(2.4, 4.2, 1.0, 0.2), M(0x8a1f2a)), [BX + x, 13.4, BZ - 4.5]); put(g, mesh(rb(2.6, 0.6, 2.4, 0.2), M(0xe8c050, { metalness: 0.6, roughness: 0.35 })), [BX + x, 11.6, BZ - 3.6]); });
  // spectators: instanced little figures on the tiers (bob + cheer)
  const NC = 150, cg = new THREE.Group(); g.add(cg); const bodyIM = new THREE.InstancedMesh(rb(1.6, 2.2, 1.0, 0.3), new THREE.MeshStandardMaterial({ roughness: 0.8 }), NC), headIM = new THREE.InstancedMesh(sph(0.62, 12, 9), new THREE.MeshStandardMaterial({ roughness: 0.6 }), NC), hatIM = new THREE.InstancedMesh(cyl(0.5, 0.66, 0.5, 10), new THREE.MeshStandardMaterial({ roughness: 0.8 }), NC);
  cg.add(bodyIM, headIM, hatIM); bodyIM.castShadow = true; const cols = [0xc83a3a, 0x2a5ad8, 0xe8b030, 0x3a9a5a, 0x8a4ab8, 0xe87a2a, 0xf4ecd8, 0x5a6a8a], skins = [0xf0c8a0, 0xd8a070, 0x9a6440, 0x6a4028, 0xf4d8b8]; const seats = [];
  for (const [ti, y, dz] of tiers) for (let i = 0; i < 52; i++) { const x = -52 + i * 2.05 + (R() - 0.5) * 0.4; if (Math.abs(x - BX) < 10.5 && seats.length > -1) continue; if (R() < 0.12) continue; if (seats.length >= NC) break; seats.push([x, y, SZ + dz - 0.4, R() * 6.28, R()]); }
  const col = new THREE.Color(), mx = new THREE.Matrix4(), qq = new THREE.Quaternion(), vv = new THREE.Vector3(), sc = new THREE.Vector3(1, 1, 1);
  seats.forEach((s, i) => { bodyIM.setColorAt(i, col.setHex(cols[i % cols.length])); headIM.setColorAt(i, col.setHex(skins[i % skins.length])); hatIM.setColorAt(i, col.setHex(cols[(i * 3 + 1) % cols.length])); });
  for (let i = seats.length; i < NC; i++) { mx.makeScale(0, 0, 0); bodyIM.setMatrixAt(i, mx); headIM.setMatrixAt(i, mx); hatIM.setMatrixAt(i, mx); }
  let panic = 0; const crowdUp = (t) => { seats.forEach((s, i) => { const b = Math.abs(Math.sin(t * (2.2 + s[4] * 2) + s[3])) * (0.25 + panic * 0.9) + panic * 0.4; const x = s[0] + (panic ? Math.sin(t * 7 + s[3]) * 0.4 * panic : 0);
    vv.set(x, s[1] + 1.35 + b, s[2]); mx.compose(vv, qq, sc); bodyIM.setMatrixAt(i, mx); vv.y += 1.75; mx.compose(vv, qq, sc); headIM.setMatrixAt(i, mx); vv.y += 0.55; mx.compose(vv, qq, (s[4] < 0.5 ? sc : vv.clone().set(0, 0, 0))); hatIM.setMatrixAt(i, mx); });
    bodyIM.instanceMatrix.needsUpdate = headIM.instanceMatrix.needsUpdate = hatIM.instanceMatrix.needsUpdate = true; }; cg.visible = crowd;
  // pennant poles along the track + bunting
  const pens = []; for (let i = 0; i < 9; i++) { const x = -48 + i * 12; for (const z of [-11, 9]) { if (z > 0 && Math.abs(x) < 30) continue; put(g, mesh(cyl(0.16, 0.2, 9, 8), M(0xe8dcc0)), [x, 4.5, z]); put(g, mesh(sph(0.3, 8, 6), M(0xe8c050, { metalness: 0.6 })), [x, 9.1, z]); const p = put(g, mesh(new THREE.PlaneGeometry(2.6, 1.0, 4, 1), std({ color: [0xc83a3a, 0x2a5ad8, 0xe8b030][i % 3], side: THREE.DoubleSide, roughness: 1 }), false), [x + 1.3, 8.4, z]); pens.push(p); } }
  // pavilions (left) + the ARMOR tent
  const pflags = [pavilion(g, -52, 38, { a: '#2a5ad8', b: '#f4ecd8', w: 10, h: 7 }), pavilion(g, -60, 6, { a: '#3a9a5a', b: '#f4ecd8', w: 9, h: 6.5, top: '#c83a3a' }), pavilion(g, 48, 32, { a: '#e8b030', b: '#c83a3a', w: 10, h: 7 }), pavilion(g, 58, -2, { a: '#8a4ab8', b: '#f4ecd8', w: 9, h: 6 }), pavilion(g, -44, -26, { a: '#c83a3a', b: '#f4ecd8', w: 8, h: 6 }), pavilion(g, 44, -26, { a: '#2a5ad8', b: '#e8b030', w: 8, h: 6 })];
  const [TX, TZ] = BM48.tent; const tentG = put(g, new THREE.Group(), [TX, 0, TZ]); const canv = put(tentG, new THREE.Group(), []); const tw = std({ map: stripeT('#a83a2a', '#efe2c4', 14), side: THREE.DoubleSide, roughness: 0.95 });
  put(canv, mesh(bx(12, 7, 0.2), tw), [0, 3.5, -6]); put(canv, mesh(bx(0.2, 7, 12), tw), [-6, 3.5, 0]); put(canv, mesh(bx(12, 7, 0.2), tw), [0, 3.5, 6]); put(canv, mesh(bx(0.2, 7, 4), tw), [6, 3.5, -4]); put(canv, mesh(bx(0.2, 7, 4), tw), [6, 3.5, 4]);
  put(canv, mesh(new THREE.ConeGeometry(9.0, 5.5, 4, 1, true), tw), [0, 9.75, 0], [0, Math.PI / 4, 0]); put(canv, mesh(cyl(0.12, 0.12, 3, 6), M(0x3a3a40)), [0, 13.5, 0]); const tflag = put(canv, mesh(new THREE.PlaneGeometry(2.2, 1.0), std({ color: 0xc83a3a, side: THREE.DoubleSide }), false), [1.1, 14.4, 0]);
  put(canv, mesh(new THREE.PlaneGeometry(4.4, 1.3), std({ map: label(['ARMOR'], { bg: '#5a2a1a', w: 384, h: 112 }), roughness: 0.8 }), false), [6.15, 7.6, 0], [0, Math.PI / 2, 0]);
  put(canv, mesh(cyl(0.18, 0.18, 12.5, 8), M(0x6a4428)), [0, 6.25, 0]); put(tentG, mesh(new THREE.PlaneGeometry(11.6, 11.6), tmat(plank(0x7a5a38), 3, 3), false), [0, 0.03, 0], [-Math.PI / 2, 0, 0]);
  const stands = [[-3.6, -4.2], [0, -4.6], [3.6, -4.2]].map(([x, z], i) => { const st = put(tentG, new THREE.Group(), [x, 0, z]); const m = M([0xc8ccd8, 0xd0c8a8, 0xd8dce4][i], { metalness: 0.35, roughness: 0.3 }); put(st, mesh(cyl(0.12, 0.12, 4.4, 6), M(0x4a3020)), [0, 2.2, 0]); put(st, mesh(rb(2.2, 2.6, 1.3, 0.4), m), [0, 3.2, 0]); put(st, mesh(sph(0.78, 14, 10), m), [0, 5.0, 0]); for (const k of [-1, 1]) put(st, mesh(sph(0.62, 10, 8), m), [k * 1.3, 4.3, 0]).scale.set(1, 0.6, 1); put(st, mesh(cyl(0.6, 0.6, 0.12, 12), M(0x4a3020)), [0, 0.06, 0]); return st; });
  for (let i = 0; i < 4; i++) { const s = put(tentG, mesh(cyl(1.0, 1.0, 0.16, 20), std({ map: crestT(), roughness: 0.7 })), [-5.7, 2.4 + (i % 2) * 2.6, -2.5 + Math.floor(i / 2) * 3.2], [0, 0, Math.PI / 2]); }
  put(tentG, mesh(rb(3, 1.6, 1.6, 0.2), tmat(plank(0x6a4428), 1, 1)), [-3.6, 0.8, 4.2]); put(tentG, mesh(rb(3.1, 0.3, 1.7, 0.1), M(0x3a3a40, { metalness: 0.6 })), [-3.6, 1.65, 4.2]);
  const tl = new THREE.PointLight(0xffc880, 22, 16, 1.6); tl.position.set(0, 6.5, 0); tentG.add(tl); put(tentG, new THREE.Mesh(sph(0.3, 8, 6), basic(0xffd890)), [0, 6.6, 0.4]).add(glow44(0xffb050, 2.4, 0.7));
  // dressing round the track: lance rack, shield rack, hay bales, quintain, water trough, barrels, banners
  const [RX, RZ] = BM48.rack; put(g, mesh(bx(6, 0.4, 1.2), M(0x6a4428)), [RX, 1.0, RZ]); put(g, mesh(bx(6, 0.4, 1.2), M(0x6a4428)), [RX, 4.0, RZ]); for (const k of [-1, 1]) put(g, mesh(bx(0.4, 4.6, 0.4), M(0x5a3a22)), [RX + k * 3, 2.3, RZ]);
  for (let i = 0; i < 6; i++) put(g, mesh(cyl(0.13, 0.18, 11, 8), tmat(stripeT(['#2a5ad8', '#c83a3a', '#e8b030'][i % 3], '#f4ecd8', 10, false), 1, 3)), [RX - 2.4 + i * 0.95, 5.5, RZ - 0.2], [-0.12, 0, 0.02 * (i - 3)]);
  const bale = std({ map: strawT(), roughness: 1 }); const [HX, HZ] = BM48.hay; for (const [dx, dy, dz] of [[0, 0, 0], [2.7, 0, 0.3], [1.3, 1.6, 0.1], [-6, 0, 5], [-3.3, 0, 5.4]]) put(g, mesh(rb(2.6, 1.6, 1.6, 0.25), bale), [HX + dx, 0.8 + dy, HZ + dz]);
  for (const [x, z] of [[30, 16], [-18, -14], [26, -16], [44, 14]]) put(g, mesh(rb(2.6, 1.6, 1.6, 0.25), bale), [x, 0.8, z], [0, x, 0]);
  const qg = put(g, new THREE.Group(), [-24, 0, -13]); put(qg, mesh(cyl(0.28, 0.32, 6, 8), M(0x6a4428)), [0, 3, 0]); const qarm = put(qg, new THREE.Group(), [0, 6, 0]); put(qarm, mesh(bx(5, 0.3, 0.3), M(0x6a4428)), [0.5, 0, 0]); put(qarm, mesh(rb(1.4, 1.8, 0.3, 0.1), std({ map: crestT(), roughness: 0.8 })), [-1.6, -0.6, 0]); put(qarm, mesh(sph(0.5, 8, 6), M(0x8a6a4a)), [3, -0.8, 0]);
  const [WX, WZ] = BM48.trough; put(g, mesh(rb(5, 1.4, 1.8, 0.15), tmat(plank(0x6a4428), 2, 1)), [WX, 0.7, WZ]); put(g, mesh(new THREE.PlaneGeometry(4.6, 1.4), std({ color: 0x5a9ac8, roughness: 0.1, metalness: 0.3 }), false), [WX, 1.3, WZ], [-Math.PI / 2, 0, 0]);
  for (const [x, z] of [[36, 6], [37.5, 8.4], [-28, 8], [-40, 30]]) { put(g, mesh(cyl(1.0, 1.0, 2.4, 12), tmat(plank(0x6a4a2a), 2, 1)), [x, 1.2, z]); for (const y of [0.4, 2.0]) put(g, mesh(cyl(1.05, 1.05, 0.15, 12), M(0x3a3a3a, { metalness: 0.5 })), [x, y, z]); }
  // pollen / dust motes (ambient motion)
  const NM = 220, motes = pts(g, NM, 0xffe0a0, 0.32); const ms = [...Array(NM)].map(() => [(R() - 0.5) * 140, R() * 22, -60 + R() * 120, R() * 6.28]);
  // storm (path A) + lightning flash light
  const flashL = new THREE.DirectionalLight(0xcfe0ff, 0); flashL.position.set(10, 60, 20); S.add(flashL); const sun0 = sun.intensity; const hemiL = S.children.find(c => c.isHemisphereLight); const hemi0 = hemiL ? hemiL.intensity : 0;
  const stormBG = new THREE.Color(0x2a3048); const env = { g, sun, tent: tentG, canvas: canv, stands, crowd: cg, qarm,
    key(x, y, z, i = 14, colr = 0xffe2c0, dist = 22) { const L = new THREE.PointLight(colr, i, dist, 1.6); L.position.set(x, y, z); S.add(L); return L; },
    scorch(k) { scorchM.opacity = 0.9 * k; }, panic(k) { panic = k; },
    storm(k) { if (!env._stT) env._stT = T.sky('#262a44', '#8a7a8a'); S.background = k > 0.45 ? env._stT : bg0; sun.intensity = sun0 * (1 - 0.75 * k); if (hemiL) hemiL.intensity = hemi0 * (1 - 0.5 * k); if (bg0 && bg0.isTexture) { if (!env._st) { env._st = new THREE.Color(); } } S.userData.stormK = k; if (S.fog) S.fog.color.lerpColors(env._fog0 || (env._fog0 = S.fog.color.clone()), stormBG, k * 0.8); },
    flash(k) { flashL.intensity = 3 * k; },
    rip(k) { const e = sm(k); canv.position.set(e * 6, e * 26, -e * 4); canv.rotation.set(-e * 0.6, e * 0.8, e * 0.4); canv.scale.setScalar(1 - e * 0.15); },
    update(t) { crowdUp(t); ms.forEach((m, i) => { motes.a[i * 3] = m[0] + Math.sin(t * 0.3 + m[3]) * 2; motes.a[i * 3 + 1] = (m[1] + t * 0.3) % 22 + 0.3; motes.a[i * 3 + 2] = m[2] + Math.cos(t * 0.24 + m[3]) * 2; }); motes.g.attributes.position.needsUpdate = true;
      pens.forEach((p, i) => { p.rotation.y = Math.sin(t * 2.3 + i) * 0.35; }); [...pflags, ...cflags, tflag].forEach((f, i) => { f.rotation.y = Math.sin(t * 2.1 + i) * 0.3; }); qarm.rotation.y = Math.sin(t * 0.4) * 0.2; } };
  env.rip(0); env.update(0); return env;
}

// a sea of soft clouds at height y (seen from above in the flying shots): big feathered sprites spread over ±w
export function cloudSea48(S, { y = 170, w = 420, n = 140, tint = 0xffffff, seed = 4 } = {}) { const g = new THREE.Group(); S.add(g); const R = rnd(seed); const tex = smokeT();
  for (let i = 0; i < n; i++) { const m = new THREE.SpriteMaterial({ map: tex, color: new THREE.Color(tint).lerp(new THREE.Color(0xffffff), R() * 0.5), transparent: true, opacity: 0.75 + R() * 0.25, depthWrite: false, fog: false }); const sp = new THREE.Sprite(m); const sz = 50 + R() * 70; sp.scale.set(sz * 1.6, sz, 1); sp.position.set((R() - 0.5) * 2 * w, y - R() * 18, (R() - 0.5) * 2 * w); g.add(sp); }
  const floor = put(g, new THREE.Mesh(new THREE.PlaneGeometry(w * 4, w * 4), new THREE.MeshBasicMaterial({ color: new THREE.Color(tint).multiplyScalar(0.92), fog: false })), [0, y - 26, 0], [-Math.PI / 2, 0, 0]); S.fog = null; return g; }
// metal outfit pieces (armor / helm) -> dull rusty iron that reads in daylight
export function rust48(A, col = 0xa8683a) { A.root.traverse(m => { if (!m.isMesh || !m.material || Array.isArray(m.material)) return; if ((m.material.metalness || 0) > 0.5) { m.material = m.material.clone(); m.material.color.setHex(col); m.material.metalness = 0.3; m.material.roughness = 0.75; } }); }
