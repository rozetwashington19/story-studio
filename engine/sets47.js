// Episode 047 kit — Once Upon: a storybook town whose 902-year-old fairy godmother still grants birthday wishes the medieval way (first used in episode 047 "I Wished for a Bigger Place")
//
//   onceUpon47(S, { time: 'morning'|'day'|'golden'|'sunset', at: [x, z], castle, area, sun })   ONE world (`O47` marks; set `cam.far = 2400`):
//       THE SQUARE at (0, 0): cobbled disc r 34. CLOCK TOWER at O47.tower (0, -36): 16 × 16, flat crenellated top platform at y O47.top (36) (stand within |x| < 6.5,
//         z -42.5..-29.5), clock faces at y 27, belfry arches, a little cupola at the back-left corner with the WEATHERVANE (`env.vane`, a rooster at y ≈ 46; move it to knock it off),
//         church nave behind. BAKERY on the left (front x -24, centre z -6, ridge y ≈ 16.5, `env.smoke(k)` chimney smoke). WISH BOOTH at O47.booth (16, -6): counter front z -4.4
//         (godmother stands at (16, -6.8) facing +z, customer at (16, -1.5) facing 180); WISHES · ONE PER BIRTHDAY · NO RETURNS. Storybook houses round the square.
//       MAIN STREET runs from the square toward +z (cobbles x ±9, pavements to ±13, houses both sides, lamp posts at x ±11.5 every 16 from z 22, bunting).
//         castle: false → the narrow SUDS LAUNDROMAT building at O47.laund (19, 46), Rudy's tiny top window at y 13.
//         castle: true  → THE CASTLE on that plot: front wall x 30 (z 18..78, 18 high, merlons), moat x 20.5..29.5 (water y 0.3), DRAWBRIDGE at z 48 (`env.bridge(k)`, 0 = down,
//         1 = up; deck top y 1.0 when down, x 20..29.5), gate towers, four corner towers, the keep + tall tower with a flag; SUDS LAUNDROMAT door + sign in the wall at z 33;
//         the GIANT CACTUS in a giant pot at O47.cactus (44, 104) (≈ 84 tall).
//       Hills, far mountains, lollipop trees, WELCOME TO ONCE UPON sign at (-15, 150). Returns { update(t, cam), key(x, y, z, k, i, col), focus(x, z), sun, vane, bridge(k), smoke(k), flags }.
//   studio47(S, { time: 'night'|'morning' })   Rudy's studio above the laundromat (`ST47`): walls x ±6.5, back z -5.5, front z 6 (no front wall), ceiling 7.6. Bed along the back-left
//       (top y 1.6, x -6.3..-2.9, z -5.4..0); lying sleeper: root at (-4.6, 2.05, -0.3), rotation.x = -90° (head at z ≈ -4.9). Window back-right, fishbowl, cactus, closet door + TV box, kitchenette.
//   hall47(S, { bed, closet, box })   the castle's great hall (`H47`): x ±22, z -46..12, ceiling 28; red carpet on x 0; throne on a dais at (0, 1.5, -41); grand stair up the left wall with a
//       banister (`H47.rail` from top [−14.6, 14.4, −24] to bottom [−14.6, 3.6, 3]); gold BATHTUB WITH STAIRS at (13, -22); tall sunlit windows on the right wall; chandeliers;
//       big closet doors in the right wall at z 2 (`env.closet(k)`), with the barn-sized TV box behind them; Rudy's little bed at H47.bed when bed: true.
//   Creatures + props: catDragon47(S, { s, wings, name }) orange tabby cat-dragon (s 1: sits ≈ 13 tall; s 0.11 = an ordinary house cat) —
//       `.update(t, mode, o)` modes 'stand' 'sit' 'crouch' 'pounce' 'fly' 'loaf' 'sleep' 'walk', o = { look: [yaw, pitch] (rad), pupil 0..1 (slit → round), lid 0..1 (closed),
//       tail (twitch 0..1), purr 0..1, jaw 0..1, wing 0..1, paw: [x, y] lift of the front-right paw }; `.bell` (world pos via .bellPos()), `.head`, `.root`.
//       mouse47(S, { s }) pony-sized mouse (`.run(t, k)`), pumpkin47(S) the pumpkin carriage (`.roll(d)`), fish47(S, { s }) goldfish (`.swim(t)`), box47(S, [w, h, d]) cardboard TV box
//       (`.flaps(k)`, `.bulge(k)`), hamster47(S) (`.g`, `.chew(t)`), wand47(S) (`.g`, `.tip()`), sword47(S), crown47 / bday47 birthday paper crown, mug47, letters47.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { std, T } from './sets.js';
import { clouds, skySun } from './clouds.js';

const D = Math.PI / 180;
const mesh = (g, m, cast = true) => { const o = new THREE.Mesh(g, m); o.castShadow = cast; o.receiveShadow = true; return o; };
const put = (parent, o, [x = 0, y = 0, z = 0] = [], rot) => { o.position.set(x, y, z); if (rot) o.rotation.set(...rot); parent.add(o); return o; };
const G = (parent, pos = [0, 0, 0], ry = 0) => { const g = new THREE.Group(); g.position.set(...pos); g.rotation.y = ry * D; parent.add(g); return g; };
function ctex(w, h, draw, rep = [1, 1]) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); t.anisotropy = 8; return t; }
const rnd = (seed) => { let s = seed * 9301 + 49297; return () => (s = (s * 9301 + 49297) % 233280) / 233280; };
const noiseFill = (c, w, h, a = 0.08, n = 3000, R = Math.random) => { for (let i = 0; i < n; i++) { c.fillStyle = `rgba(${R() < 0.5 ? '0,0,0' : '255,255,255'},${R() * a})`; c.fillRect(R() * w, R() * h, 2 + R() * 3, 2 + R() * 3); } };
const cache = {}; const once = (k, f) => cache[k] || (cache[k] = f());
const basic = (col, o = {}) => new THREE.MeshBasicMaterial({ color: col, ...o });
const M = (col, o = {}) => std({ color: col, roughness: 0.78, ...o });
const rb = (w, h, d, r = 0.1) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001));
const bx = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (r1, r2, h, n = 16, open = false) => new THREE.CylinderGeometry(r1, r2, h, n, 1, open);
const sph = (r, a = 16, b = 12) => new THREE.SphereGeometry(r, a, b);
const shade = (c, k) => '#' + new THREE.Color(c).multiplyScalar(k).getHexString();
const hx = (c) => '#' + new THREE.Color(c).getHexString();
const SANS = '"Inter", "Helvetica Neue", Arial, sans-serif';
const tm = (t, rx, ry, o = {}) => { const c = t.clone(); c.repeat.set(rx, ry); c.needsUpdate = true; return std({ map: c, roughness: 0.92, ...o }); };
const cl01 = x => Math.max(0, Math.min(1, x));
const sm = (x, a, b) => { const u = cl01((x - a) / (b - a)); return u * u * (3 - 2 * u); };

export const O47 = { tower: [0, -36], top: 36, booth: [16, -6], gm: [16, -6.8], cust: [16, -1.5], bakery: [-31, -6], laund: [19, 46], gate: [30, 48], moat: [20.5, 29.5],
  cactus: [44, 104], sq: 34, vane: [-5, -41.5] };
export const ST47 = { bedTop: 1.6, sleeper: [-4.6, 2.05, -0.3], shelf: [3.4, 4.6, -5.1] };
export const H47 = { bed: [0, -12], throne: [0, 1.5, -41], rail: [[-14.6, 14.4, -24], [-14.6, 3.6, 3]], tub: [13, -22], closet: [21.8, 2], balcony: 12.6 };

// ---------- textures ----------
export const label47 = (lines, { bg = '#f2ead8', fg = '#2a1e16', w = 512, h = 256, frame = null, pad = 0.8, font = 800, serif = true, alpha = false } = {}) => ctex(w, h, (c) => { if (!alpha) { c.fillStyle = bg; c.fillRect(0, 0, w, h); noiseFill(c, w, h, 0.05, 900, rnd(lines.join('').length + 3)); }
  if (frame) { c.strokeStyle = frame; c.lineWidth = Math.max(4, h * 0.05); c.strokeRect(c.lineWidth, c.lineWidth, w - 2 * c.lineWidth, h - 2 * c.lineWidth); }
  const n = lines.length, lh = h * pad / n; c.textAlign = 'center'; c.textBaseline = 'middle'; lines.forEach((s, i) => { let fs = lh * (i === 0 && n > 1 ? 0.95 : 0.8); const fam = serif ? 'Georgia, "Times New Roman", serif' : SANS; c.font = `${font} ${fs}px ${fam}`; const tw = c.measureText(s).width; if (tw > w * 0.88) { fs *= w * 0.88 / tw; c.font = `${font} ${fs}px ${fam}`; }
    c.fillStyle = Array.isArray(fg) ? fg[i % fg.length] : fg; c.fillText(s, w / 2, h * (1 - pad) / 2 + lh * (i + 0.5)); }); });
const board = (g, lines, [w, h], pos, ry = 0, o = {}) => { const side = M(o.side || 0x4a3420); const tx = label47(lines, { w: 512, h: Math.max(64, Math.round(512 * h / w)), ...o }); const f = std({ map: tx, roughness: 0.8, ...(o.glow ? { emissive: 0xffffff, emissiveMap: tx, emissiveIntensity: o.glow } : {}) });
  return put(g, mesh(bx(w, h, o.d || 0.25), [side, side, side, side, f, o.back ? f : side]), pos, [0, ry * D, 0]); };
const cobbleT = () => once('cob47', () => ctex(512, 512, (c, w, h) => { const R = rnd(47); c.fillStyle = '#5a5248'; c.fillRect(0, 0, w, h);
  for (let r = 0; r < 16; r++) for (let k = 0; k < 13; k++) { const x = k * 40 + (r % 2) * 20 + (R() - 0.5) * 6, y = r * 32 + (R() - 0.5) * 5; c.fillStyle = shade([0xb8ac98, 0xa89a86, 0xc4b8a2, 0x9a8e7e, 0xb0a490][Math.floor(R() * 5)], 0.85 + R() * 0.25);
    c.beginPath(); c.ellipse(x + 18, y + 15, 17 + R() * 2, 13 + R() * 2, (R() - 0.5) * 0.3, 0, 7); c.fill(); c.fillStyle = 'rgba(255,250,235,0.18)'; c.beginPath(); c.ellipse(x + 14, y + 11, 9, 5, 0, 0, 7); c.fill(); } noiseFill(c, w, h, 0.07, 4000, R); }));
const plasterT = (col) => once('pl47' + col, () => ctex(256, 256, (c, w, h) => { const R = rnd(col % 97); c.fillStyle = hx(col); c.fillRect(0, 0, w, h); noiseFill(c, w, h, 0.07, 2500, R);
  for (let i = 0; i < 14; i++) { c.fillStyle = `rgba(90,70,50,${0.04 + R() * 0.05})`; c.beginPath(); c.ellipse(R() * w, R() * h, 10 + R() * 30, 6 + R() * 18, R() * 3, 0, 7); c.fill(); } }));
const roofT = (col) => once('rf47' + col, () => ctex(256, 256, (c, w, h) => { const R = rnd(col % 89); c.fillStyle = shade(col, 0.6); c.fillRect(0, 0, w, h);
  for (let r = 0; r < 10; r++) for (let k = -1; k < 9; k++) { c.fillStyle = shade(col, 0.82 + R() * 0.3); c.beginPath(); c.ellipse(k * 32 + (r % 2) * 16 + 16, r * 26 + 6, 15, 22, 0, 0, Math.PI); c.fill(); c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 2; c.stroke(); } noiseFill(c, w, h, 0.06, 1500, R); }));
const stoneT = (col = 0xb8ae9c) => once('st47' + col, () => ctex(512, 512, (c, w, h) => { const R = rnd(col % 71 + 5); c.fillStyle = shade(col, 0.55); c.fillRect(0, 0, w, h);
  for (let r = 0; r < 12; r++) { let x = (r % 2) * -30; while (x < w) { const bw = 50 + R() * 46; c.fillStyle = shade(col, 0.8 + R() * 0.32); c.fillRect(x + 3, r * 43 + 3, bw - 6, 37); c.fillStyle = 'rgba(255,255,255,0.08)'; c.fillRect(x + 3, r * 43 + 3, bw - 6, 5); x += bw; } }
  noiseFill(c, w, h, 0.09, 6000, R); for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(60,80,40,${R() * 0.12})`; c.beginPath(); c.ellipse(R() * w, R() * h, 6 + R() * 20, 4 + R() * 10, 0, 0, 7); c.fill(); } }));
const woodT = (col = 0x8a5a34) => once('wd47' + col, () => ctex(256, 256, (c, w, h) => { const R = rnd(col % 53); for (let i = 0; i < 8; i++) { c.fillStyle = shade(col, 0.82 + R() * 0.3); c.fillRect(0, i * 32, w, 32); c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(0, i * 32, w, 2); }
  for (let i = 0; i < 160; i++) { c.strokeStyle = `rgba(40,20,8,${0.08 + R() * 0.1})`; c.beginPath(); const y = R() * h; c.moveTo(0, y); c.bezierCurveTo(w / 3, y + 5, 2 * w / 3, y - 5, w, y); c.stroke(); } noiseFill(c, w, h, 0.05, 800, R); }));
const grassT = () => once('gr47', () => ctex(512, 512, (c, w, h) => { const R = rnd(11); c.fillStyle = '#5a9a3a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { c.fillStyle = shade([0x6aaa44, 0x4a8a30, 0x7aba50, 0x5a9a3a, 0x8ac060][Math.floor(R() * 5)], 0.85 + R() * 0.3); c.fillRect(R() * w, R() * h, 2, 3 + R() * 5); }
  for (let i = 0; i < 60; i++) { c.fillStyle = ['#f4e040', '#ffffff', '#f08ab0'][i % 3]; c.beginPath(); c.arc(R() * w, R() * h, 2, 0, 7); c.fill(); } }));
const cardT = (print = true) => once('cd47' + print, () => ctex(512, 512, (c, w, h) => { const R = rnd(5); c.fillStyle = '#c49a62'; c.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(120,80,40,${R() * 0.08})`; c.fillRect(0, R() * h, w, 1 + R() * 3); } noiseFill(c, w, h, 0.05, 2500, R);
  c.fillStyle = 'rgba(200,180,140,0.7)'; c.fillRect(w * 0.44, 0, w * 0.12, h * 0.18); if (!print) return; c.fillStyle = '#2a2018'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `900 150px ${SANS}`; c.fillText('TV', w / 2, h * 0.47);
  c.font = `800 38px ${SANS}`; c.fillText('THIS SIDE UP', w / 2, h * 0.76); c.beginPath(); c.moveTo(w / 2, h * 0.8); c.lineTo(w / 2, h * 0.94); c.lineWidth = 9; c.strokeStyle = '#2a2018'; c.stroke(); c.beginPath(); c.moveTo(w / 2 - 22, h * 0.86); c.lineTo(w / 2, h * 0.8); c.lineTo(w / 2 + 22, h * 0.86); c.stroke();
  c.fillStyle = '#b8282a'; c.font = `900 34px ${SANS}`; c.save(); c.translate(w * 0.82, h * 0.16); c.rotate(-0.2); c.strokeStyle = '#b8282a'; c.lineWidth = 5; c.strokeRect(-80, -24, 160, 48); c.fillText('FRAGILE', 0, 2); c.restore(); }));
const tabbyT = (col = 0xf0902c, dark = 0xc0561a) => once('tb47' + col, () => ctex(512, 256, (c, w, h) => { const R = rnd(9); c.fillStyle = hx(col); c.fillRect(0, 0, w, h); noiseFill(c, w, h, 0.05, 3000, R);
  for (let i = 0; i < 9; i++) { const x = i * 58 + 10; c.fillStyle = hx(dark); c.beginPath(); c.moveTo(x, 0); for (let y = 0; y <= h; y += 16) c.lineTo(x + Math.sin(y * 0.03 + i) * 10 + (R() - 0.5) * 6, y); for (let y = h; y >= 0; y -= 16) c.lineTo(x + 18 + Math.sin(y * 0.03 + i) * 10 - y * 0.02, y); c.fill(); }
  for (let i = 0; i < 4000; i++) { c.fillStyle = `rgba(255,220,170,${R() * 0.12})`; c.fillRect(R() * w, R() * h, 1, 4); } }));
const waterT = () => once('wt47', () => ctex(256, 256, (c, w, h) => { const R = rnd(3); c.fillStyle = '#3a7a7a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { c.strokeStyle = `rgba(200,240,240,${R() * 0.25})`; c.lineWidth = 1 + R() * 2; c.beginPath(); const x = R() * w, y = R() * h; c.moveTo(x, y); c.quadraticCurveTo(x + 10, y - 4, x + 22, y); c.stroke(); } }));

// ---------- lighting rig ----------
function rig47(S, time, { sun: sdir, area = 60, fog } = {}) { const morning = time === 'morning', golden = time === 'golden', sunset = time === 'sunset', day = time === 'day';
  S.background = sunset ? T.sky('#3a3c8a', '#ff9a58') : golden ? T.sky('#3f66b8', '#ffc078') : morning ? T.sky('#4a78c8', '#ffd8a8') : T.sky('#2f6fd0', '#cfe4f8');
  const sd = sdir || (sunset ? [-40, 16, -420] : golden ? [-300, 70, -160] : morning ? [380, 70, 60] : [-140, 230, 170]);
  clouds(S, { sunDir: sd, z: [-320, -650], y: [40, 190], x: 650, tint: sunset ? 0xffa878 : golden ? 0xffd0a0 : morning ? 0xffe2c0 : 0xffffff, n: 16 });
  clouds(S, { sunDir: sd, z: [320, 650], y: [40, 170], x: 650, tint: sunset ? 0xffb090 : golden ? 0xffd8b0 : 0xffffff, n: 10, seed: 7, bank: false });
  skySun(S, sd, { color: sunset ? 0xff9050 : golden ? 0xffd890 : morning ? 0xffe0a8 : 0xfff6e6, size: sunset ? 150 : day ? 80 : 110, glow: sunset ? 1.5 : day ? 0.9 : 1.2, dist: 700 });
  const fg = fog || [120, 1100]; S.fog = new THREE.Fog(sunset ? 0xe0907a : golden ? 0xe8c0a0 : morning ? 0xeacfb0 : 0xd2e2f2, fg[0], fg[1]);
  S.add(new THREE.HemisphereLight(sunset ? 0x9a98e0 : 0xbcd4ff, 0x7a6a48, sunset ? 0.7 : golden || morning ? 0.78 : 0.95));
  const sun = new THREE.DirectionalLight(sunset ? 0xff9a58 : golden ? 0xffb878 : morning ? 0xffcf98 : 0xfff0dc, sunset ? 3.0 : golden || morning ? 3.5 : 3.3); const dir = new THREE.Vector3(sd[0], Math.max(sd[1], 8), sd[2]).normalize().multiplyScalar(260);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.04; sun.shadow.radius = 4; Object.assign(sun.shadow.camera, { left: -area, right: area, top: area, bottom: -area, near: 0.5, far: 700 }); S.add(sun); S.add(sun.target);
  const front = new THREE.DirectionalLight(sunset ? 0xffc0a0 : 0xffe8d0, sunset ? 0.9 : 0.75); S.add(front); S.add(front.target);
  const focus = (x, z, y = 0) => { sun.target.position.set(x, y, z); sun.position.set(x + dir.x, y + dir.y, z + dir.z); front.target.position.set(x, y, z); front.position.set(x - 6, y + 12, z + 20); };
  const keys = []; const key = (x, y, z, k = 1, i = 0, col = 0xffe2c0) => { if (!keys[i]) { keys[i] = new THREE.PointLight(col, 0, 40, 1.5); S.add(keys[i]); } keys[i].color.setHex(col); keys[i].position.set(x, y, z); keys[i].intensity = 10 * k; return keys[i]; };
  return { sunset, golden, morning, day, sun, front, key, focus, sd }; }

// ---------- buildings ----------
const WALLS = [0xf2e2c4, 0xf4c8b8, 0xd8e4c0, 0xc8d8ec, 0xf2d898, 0xe8c8e0, 0xf6ecd8, 0xd0e8e0];
const ROOFS = [0x3a5a9a, 0xb8402a, 0x4a7a3a, 0x8a3a6a, 0x2a6a7a, 0xa85a2a];
function house47(g, [x, z], ry, { w = 12, h = 10, d = 10, wall = 0, roof = 0, seed = 1, lit = 0.12, jetty = true, chimney = true } = {}) { const H = G(g, [x, 0, z], ry); const R = rnd(seed); const wc = WALLS[wall % WALLS.length], rc = ROOFS[roof % ROOFS.length];
  const pm = tm(plasterT(wc), w / 10, h / 10), beam = M(0x4a2e1c, { roughness: 0.85 }); const h1 = h * 0.48;
  put(H, mesh(bx(w, h1, d), pm), [0, h1 / 2, 0]); const j = jetty ? 0.7 : 0; put(H, mesh(bx(w + j * 0.6, h - h1, d + j), pm), [0, h1 + (h - h1) / 2, j / 2]);
  [-1, 1].forEach(sx => { put(H, mesh(bx(0.5, h1, 0.5), beam), [sx * (w / 2 - 0.2), h1 / 2, d / 2 + 0.05]); put(H, mesh(bx(0.5, h - h1, 0.5), beam), [sx * (w / 2 + j * 0.3 - 0.2), h1 + (h - h1) / 2, d / 2 + j + 0.05]); });
  put(H, mesh(bx(w + j * 0.6, 0.55, 0.6), beam), [0, h1, d / 2 + j * 0.5 + 0.05]); put(H, mesh(bx(w + j * 0.6, 0.45, 0.5), beam), [0, h - 0.2, d / 2 + j + 0.05]);
  for (let k = -1; k <= 1; k += 2) { const b = put(H, mesh(bx(0.4, (h - h1) * 1.15, 0.4), beam), [k * w * 0.18, h1 + (h - h1) / 2, d / 2 + j + 0.08]); b.rotation.z = k * 0.55; }
  const pane = std({ color: 0xffe4a8, emissive: 0xffb860, emissiveIntensity: lit, roughness: 0.25, metalness: 0.1 }), frame = M(0xf4efe4);
  const win = (wx, wy, zz) => { put(H, mesh(rb(2.3, 2.6, 0.3, 0.08), frame), [wx, wy, zz]); put(H, mesh(bx(1.9, 2.2, 0.3), pane, false), [wx, wy, zz + 0.04]); put(H, mesh(bx(0.14, 2.2, 0.36), frame), [wx, wy, zz + 0.06]); put(H, mesh(bx(1.9, 0.14, 0.36), frame), [wx, wy, zz + 0.06]);
    const fb = put(H, mesh(bx(2.6, 0.6, 0.7), tm(woodT(0x6a4024), 1, 0.3)), [wx, wy - 1.6, zz + 0.4]); for (let i = 0; i < 5; i++) put(H, mesh(sph(0.32, 8, 6), M([0xe84a6a, 0xf4d040, 0xffffff, 0xe86aa8, 0xf48a3a][(i + seed) % 5])), [wx - 1 + i * 0.5, wy - 1.15, zz + 0.45 + (R() - 0.5) * 0.2]); };
  win(w * 0.25, h1 * 0.55, d / 2 + 0.05); win(-w * 0.25, h1 + (h - h1) * 0.5, d / 2 + j + 0.05); win(w * 0.25, h1 + (h - h1) * 0.5, d / 2 + j + 0.05);
  put(H, mesh(rb(2.2, 3.8, 0.35, 0.3), tm(woodT([0x8a3a2a, 0x2a4a7a, 0x3a6a3a, 0x6a3a6a][seed % 4]), 0.5, 0.8)), [-w * 0.22, 1.9, d / 2 + 0.08]);
  const rh = w * 0.55; const sh = new THREE.Shape(); sh.moveTo(-w / 2 - 1.1, 0); sh.lineTo(0, rh); sh.lineTo(w / 2 + 1.1, 0); sh.lineTo(-w / 2 - 1.1, 0);
  const rg = new THREE.ExtrudeGeometry(sh, { depth: d + j + 1.6, bevelEnabled: false }); put(H, mesh(rg, [tm(plasterT(wc), w / 10, 0.6), tm(roofT(rc), 0.25, 0.25)]), [0, h - 0.05, -d / 2 - 0.8]);
  if (chimney) { put(H, mesh(bx(1.6, rh + 1.5, 1.6), tm(stoneT(0x9a8a7a), 0.3, 0.6)), [w * 0.26, h + rh * 0.5 + 0.2, -d * 0.15]); put(H, mesh(bx(2.0, 0.5, 2.0), M(0x3a302a)), [w * 0.26, h + rh + 1.0, -d * 0.15]); }
  H.userData.top = h + rh; return H; }
function tree47(g, [x, z], s = 1, seed = 1) { const R = rnd(seed); const T0 = G(g, [x, 0, z]); put(T0, mesh(cyl(0.5 * s, 0.75 * s, 6 * s, 8), tm(woodT(0x5a3a22), 0.3, 1)), [0, 3 * s, 0]);
  const lm = M([0x4a8a3a, 0x5a9a40, 0x3a7a34][seed % 3], { roughness: 0.9 }); for (let i = 0; i < 6; i++) put(T0, mesh(sph((2.4 + R() * 1.2) * s, 12, 10), lm), [(R() - 0.5) * 3.5 * s, (7 + R() * 3) * s, (R() - 0.5) * 3.5 * s]); return T0; }
function lamp47(g, [x, z]) { const L = G(g, [x, 0, z]); const iron = M(0x24242a, { metalness: 0.5, roughness: 0.5 }); put(L, mesh(cyl(0.18, 0.26, 8, 8), iron), [0, 4, 0]); put(L, mesh(cyl(0.5, 0.3, 0.4, 6), iron), [0, 8.1, 0]);
  put(L, mesh(cyl(0.45, 0.45, 1.1, 6), std({ color: 0xffe2a0, emissive: 0xffc060, emissiveIntensity: 0.6, transparent: true, opacity: 0.9 }), false), [0, 8.8, 0]); put(L, mesh(new THREE.ConeGeometry(0.7, 0.8, 6), iron), [0, 9.7, 0]); return L; }
function bunting47(g, a, b, n = 16, sag = 1.6, seed = 0) { const cols = [0xe84a4a, 0xf4d040, 0x4a8ae8, 0x5ac05a, 0xe86ab0, 0xffffff]; const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute([-0.45, 0, 0, 0.45, 0, 0, 0, -1.1, 0], 3)); geo.computeVertexNormals();
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b); const flags = []; for (let i = 0; i <= n; i++) { const u = i / n; const p = A.clone().lerp(B, u); p.y -= Math.sin(u * Math.PI) * sag; if (i < n) { const f = mesh(geo, std({ color: cols[(i + seed) % 6], side: THREE.DoubleSide, roughness: 0.8 }), false); f.position.copy(p); f.lookAt(p.x + (B.z - A.z), p.y, p.z - (B.x - A.x)); g.add(f); flags.push(f); } }
  const curve = new THREE.CatmullRomCurve3([...Array(9)].map((_, i) => { const u = i / 8; const p = A.clone().lerp(B, u); p.y -= Math.sin(u * Math.PI) * sag; return p; })); g.add(mesh(new THREE.TubeGeometry(curve, 24, 0.05, 4), M(0x3a3a3a), false)); return flags; }

function clockFace(c, w, h) { c.fillStyle = '#f4ecd8'; c.beginPath(); c.arc(w / 2, h / 2, w * 0.48, 0, 7); c.fill(); c.lineWidth = w * 0.035; c.strokeStyle = '#c8a040'; c.stroke(); c.fillStyle = '#2a2018'; c.textAlign = 'center'; c.textBaseline = 'middle';
  ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((s, i) => { const a = i / 12 * Math.PI * 2 - Math.PI / 2; c.font = `700 ${w * 0.08}px Georgia, serif`; c.fillText(s, w / 2 + Math.cos(a) * w * 0.38, h / 2 + Math.sin(a) * w * 0.38); }); }

export function onceUpon47(S, { time = 'day', at = [0, 0], castle = false, area = 60, sun: sdir, fog, smoke = true } = {}) { const L = rig47(S, time, { sun: sdir, area, fog }); const g = new THREE.Group(); S.add(g); const ups = []; const R = rnd(47); L.focus(at[0], at[1]);
  // --- ground ---
  const grass = mesh(new THREE.PlaneGeometry(3000, 3000), tm(grassT(), 300, 300), false); grass.rotation.x = -Math.PI / 2; grass.position.y = -0.02; g.add(grass);
  const cobM = tm(cobbleT(), 14, 14); const sq = mesh(new THREE.CircleGeometry(O47.sq, 48), cobM, false); sq.rotation.x = -Math.PI / 2; sq.position.y = 0.01; g.add(sq);
  const st = mesh(new THREE.PlaneGeometry(18, 150), tm(cobbleT(), 4, 34), false); st.rotation.x = -Math.PI / 2; st.position.set(0, 0.015, 95); g.add(st);
  [-1, 1].forEach(sx => { const pv = mesh(bx(4, 0.3, 150), tm(stoneT(0xc8bca8), 1, 30), false); pv.position.set(sx * 11, 0.15, 95); g.add(pv); });
  const sq2 = mesh(new THREE.PlaneGeometry(130, 26), tm(cobbleT(), 30, 6), false); sq2.rotation.x = -Math.PI / 2; sq2.position.set(0, 0.012, -36); g.add(sq2);
  // --- the clock tower + church ---
  const [tx, tz] = O47.tower, TT = O47.top; const sm1 = tm(stoneT(0xc8b89c), 3, 7); const tw = G(g, [tx, 0, tz]);
  put(tw, mesh(bx(16, TT, 16), sm1), [0, TT / 2, 0]); put(tw, mesh(bx(17, 1.2, 17), tm(stoneT(0xa89a84), 3, 0.3)), [0, TT - 0.2, 0]); put(tw, mesh(bx(17, 1.0, 17), tm(stoneT(0xa89a84), 3, 0.3)), [0, 12, 0]);
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2, s = Math.sin(a), c = Math.cos(a); for (let k = -1; k <= 1; k += 2) { const ar = put(tw, mesh(rb(2.4, 4.6, 0.6, 0.5), M(0x1a1410)), [s * 8.05 + c * k * 3.4, 31.5, c * 8.05 - s * k * 3.4]); ar.rotation.y = a; }
    const cf = put(tw, new THREE.Mesh(new THREE.CircleGeometry(3.6, 40), std({ map: ctex(256, 256, clockFace), roughness: 0.5, emissive: 0x302820, emissiveIntensity: 0.25 })), [s * 8.12, 24.5, c * 8.12]); cf.rotation.y = a;
    const hands = G(tw, [s * 8.2, 24.5, c * 8.2], a / D); put(hands, mesh(bx(0.28, 2.6, 0.1), M(0x1a1410)), [0, 1.1, 0]); const h2 = put(hands, mesh(bx(0.3, 1.8, 0.1), M(0x1a1410)), [0.6, 0.4, 0]); h2.rotation.z = -1.1; }
  for (let i = 0; i < 4; i++) for (let k = 0; k < 5; k++) { const a = i * Math.PI / 2; const u = -6.4 + k * 3.2; put(tw, mesh(bx(1.6, 1.6, 0.9), sm1), [Math.sin(a) * 8 + Math.cos(a) * u, TT + 0.8, Math.cos(a) * 8 - Math.sin(a) * u], [0, a, 0]); }
  put(tw, mesh(bx(15.6, 0.3, 15.6), tm(stoneT(0x9a8c78), 3, 3)), [0, TT + 0.05, 0]); put(tw, mesh(rb(2.6, 0.2, 2.6, 0.05), tm(woodT(0x6a4424), 1, 1)), [3, TT + 0.25, 3]);
  put(tw, mesh(rb(4.4, 7.6, 0.6, 1.2), tm(woodT(0x5a3418), 1, 1.4)), [0, 3.8, 8.1]); put(tw, mesh(bx(5.6, 0.6, 0.9), sm1), [0, 7.9, 8.2]);
  const [vx, vz] = O47.vane; const cup = G(g, [vx, TT, vz]); put(cup, mesh(bx(3, 4, 3), sm1), [0, 2, 0]); put(cup, mesh(new THREE.ConeGeometry(2.6, 4, 4), tm(roofT(0x2a4a8a), 0.3, 0.3)), [0, 6, 0], [0, Math.PI / 4, 0]);
  const vane = G(g, [vx, TT + 8, vz]); const gold = M(0xd8a83a, { metalness: 0.8, roughness: 0.3 }); put(vane, mesh(cyl(0.08, 0.08, 3, 6), gold), [0, 1.4, 0]); put(vane, mesh(bx(3.2, 0.1, 0.1), gold), [0, 1.4, 0]); put(vane, mesh(new THREE.ConeGeometry(0.3, 0.7, 4), gold), [1.8, 1.4, 0], [0, 0, -Math.PI / 2]);
  const rs = new THREE.Shape(); [[0, 0], [0.4, 0.7], [0.2, 1.1], [0.5, 1.5], [0.9, 1.3], [0.8, 0.9], [1.3, 0.8], [1.6, 1.4], [1.7, 0.6], [1.2, 0.1]].forEach(([a, b], i) => i ? rs.lineTo(a - 0.8, b) : rs.moveTo(a - 0.8, b)); put(vane, mesh(new THREE.ExtrudeGeometry(rs, { depth: 0.08, bevelEnabled: false }), gold), [0, 2.4, -0.04]);
  const ch = G(g, [0, 0, -62]); put(ch, mesh(bx(16, 16, 34), tm(stoneT(0xc8b89c), 3, 3)), [0, 8, 0]); const csh = new THREE.Shape(); csh.moveTo(-9.5, 0); csh.lineTo(0, 9); csh.lineTo(9.5, 0); put(ch, mesh(new THREE.ExtrudeGeometry(csh, { depth: 36, bevelEnabled: false }), [sm1, tm(roofT(0x4a4a5a), 0.2, 0.2)]), [0, 16, -18]);
  // --- bakery ---
  const bk = house47(g, [O47.bakery[0], O47.bakery[1]], 90, { w: 14, h: 10, d: 12, wall: 0, roof: 1, seed: 3, lit: 0.5 }); board(bk, ['BAKERY'], [7, 1.6], [3, 5.4, 6.4], 0, { bg: '#7a3a1a', fg: '#ffe6b0', side: 0x4a2010 });
  const aw = put(bk, mesh(bx(8, 0.2, 2.6), std({ map: ctex(128, 32, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#ffffff' : '#d84a3a'; c.fillRect(i * 16, 0, 16, h); } }), roughness: 0.8 })), [3, 4.3, 7.2]); aw.rotation.x = 0.35;
  for (let i = 0; i < 3; i++) put(bk, mesh(sph(0.5, 10, 8), M(0xc8803a)), [1.6 + i * 1.3, 1.6, 6.3]);
  const puffs = [...Array(8)].map(() => put(g, new THREE.Mesh(sph(1.1, 8, 6), basic(0xf2eee8, { transparent: true, opacity: 0.5, depthWrite: false })), [0, -50, 0])); const chim = [O47.bakery[0] + 1.8, 24, O47.bakery[1] - 3.6]; let smokeK = smoke ? 1 : 0;
  ups.push(t => puffs.forEach((p, i) => { const u = (t * 0.22 + i / 8) % 1; p.position.set(chim[0] + Math.sin(t * 0.7 + i) * 1.2 + u * 4, chim[1] + u * 14, chim[2] - u * 2); p.scale.setScalar(0.6 + u * 2.6); p.material.opacity = smokeK * 0.5 * (1 - u); p.visible = smokeK > 0.01; }));
  // --- wish booth ---
  const [wx0, wz0] = O47.booth; const bth = G(g, [wx0, 0, wz0]); const purple = M(0x6a3a9a, { roughness: 0.6 }), goldM = M(0xe0b040, { metalness: 0.7, roughness: 0.3 });
  put(bth, mesh(rb(7, 3.2, 1.2, 0.15), tm(woodT(0x7a4ab0), 1.5, 0.6)), [0, 1.6, 2.2]); put(bth, mesh(rb(7.4, 0.3, 1.6, 0.1), goldM), [0, 3.3, 2.2]); put(bth, mesh(bx(7.6, 10, 0.5), tm(woodT(0x5a2a8a), 1.5, 2)), [0, 5, -2.6]);
  [-3.6, 3.6].forEach(sx => put(bth, mesh(cyl(0.28, 0.28, 9, 10), goldM), [sx, 4.5, 2.4])); const roofB = put(bth, mesh(new THREE.ConeGeometry(6.2, 4.2, 6), tm(roofT(0x7a3ab8), 0.4, 0.4)), [0, 11.1, 0]);
  put(bth, mesh(cyl(6.2, 6.2, 0.5, 6), goldM), [0, 9.0, 0]); const star = put(bth, mesh(new THREE.OctahedronGeometry(0.9), std({ color: 0xfff0a0, emissive: 0xffd040, emissiveIntensity: 1.6 })), [0, 13.8, 0]);
  board(bth, ['WISHES', 'ONE PER BIRTHDAY · NO RETURNS'], [6.4, 1.9], [0, 7.6, 2.5], 0, { bg: '#2a1a4a', fg: ['#ffe070', '#f4e8ff'], side: 0xc8a040, frame: '#e0b040' });
  const hang = [...Array(7)].map((_, i) => { const a = i / 7 * Math.PI * 2; const s = put(bth, mesh(new THREE.OctahedronGeometry(0.32), std({ color: 0xfff4b0, emissive: 0xffe070, emissiveIntensity: 1.2 }), false), [Math.cos(a) * 4.6, 8.0, Math.sin(a) * 4.6 + 0.4]); return s; });
  ups.push(t => { star.rotation.y = t * 0.8; hang.forEach((s, i) => { s.position.y = 7.8 + Math.sin(t * 1.6 + i) * 0.18; s.rotation.y = t * 1.2 + i; }); });
  const bl = new THREE.PointLight(0xffd8a0, 12, 16, 1.6); bl.position.set(wx0, 6.5, wz0 + 1); S.add(bl);
  // --- houses round the square + down Main Street ---
  [[-20, -30, 30, 14], [21, -30, -30, 14], [-35, -24, 50, 12], [36, -22, -55, 12], [34, 12, -90, 12], [-34, 18, 90, 12], [30, -10, -75, 11]].forEach(([x, z, ry, w], i) => house47(g, [x, z], ry, { w, h: 10 + (i % 3) * 1.5, d: 11, wall: i + 2, roof: i + 1, seed: i + 10 }));
  for (let i = 0; i < 9; i++) { const z = 30 + i * 13; house47(g, [-19.5, z], 90, { w: 12, h: 10 + (i % 3) * 1.8, d: 11, wall: i + 1, roof: i + 3, seed: i + 30 }); if (!(castle && z > 14 && z < 84) && !(!castle && Math.abs(z - O47.laund[1]) < 7)) house47(g, [19.5, z], -90, { w: 12, h: 10 + ((i + 1) % 3) * 1.8, d: 11, wall: i + 4, roof: i + 2, seed: i + 50 }); }
  if (castle) house47(g, [19.5, 100], -90, { w: 12, h: 11, d: 11, wall: 5, roof: 4, seed: 77 });
  for (let z = 22; z < 160; z += 16) [-11.5, 11.5].forEach(x => { if (castle && x > 0 && z > 14 && z < 84) return; lamp47(g, [x, z]); });
  bunting47(g, [-20, 9.5, -22], [20, 9.5, -22], 22, 1.6, 0); bunting47(g, [-11, 8.4, 36], [11, 8.4, 36], 14, 1.2, 2); bunting47(g, [-11, 8.4, 70], [11, 8.4, 70], 14, 1.2, 4); bunting47(g, [-26, 8.6, -12], [-8, 12.5, -30], 14, 1.2, 1);
  [[-10, 14], [10, 16], [-6, -18], [24, 4]].forEach(([x, z], i) => { const p = G(g, [x, 0, z]); put(p, mesh(cyl(1.5, 1.2, 1.4, 10), tm(stoneT(0xb8a890), 1, 0.3)), [0, 0.7, 0]); for (let k = 0; k < 7; k++) put(p, mesh(sph(0.45, 8, 6), M([0xe84a6a, 0xf4d040, 0xe86ab0, 0xffffff][(k + i) % 4])), [Math.cos(k) * 0.9, 1.6 + (k % 2) * 0.3, Math.sin(k) * 0.9]); });
  [[-24, 8], [-25.5, 10.5], [27, -16]].forEach(([x, z], i) => put(g, mesh(cyl(1, 1, 2.2, 12), tm(woodT(0x7a4a24), 1, 0.5)), [x, 1.1, z]));
  // --- trees, hills, mountains, welcome sign ---
  for (let i = 0; i < 26; i++) { const a = R() * Math.PI * 2, r = 70 + R() * 110; const x = Math.cos(a) * r, z = Math.sin(a) * r - 10; if (Math.abs(x) < 30 && z > -20) continue; if (castle && x > 10 && x < 100 && z > 0 && z < 125) continue; tree47(g, [x, z], 1.1 + R() * 0.7, i); }
  for (let i = 0; i < 12; i++) { const x = (i % 2 ? 26 : -26) + (R() - 0.5) * 6, z = 130 + i * 9; tree47(g, [x, z], 1 + R() * 0.4, i + 40); }
  const hm = tm(grassT(), 40, 20); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, r = 380 + R() * 120; const h = put(g, mesh(sph(150 + R() * 80, 24, 14), hm, false), [Math.cos(a) * r, -90 - R() * 40, Math.sin(a) * r]); h.scale.y = 0.55; }
  const mm = basic(0x8a9ac8, { fog: false }); for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2 + 0.2, rr = 900 + R() * 150, hh = 120 + R() * 120; const m = put(g, new THREE.Mesh(new THREE.ConeGeometry(130 + R() * 70, hh, 6), mm), [Math.cos(a) * rr, hh / 2 - 30, Math.sin(a) * rr]); m.rotation.y = R() * 3;
    put(g, new THREE.Mesh(new THREE.ConeGeometry(40, 34, 6), basic(0xf2f4ff, { fog: false })), [Math.cos(a) * rr, hh - 30 - 15, Math.sin(a) * rr], [0, m.rotation.y, 0]); }
  const ws = G(g, [-15, 0, 150], 20); [-3.2, 3.2].forEach(sx => put(ws, mesh(cyl(0.3, 0.3, 6, 8), tm(woodT(0x5a3a1e), 0.3, 1)), [sx, 3, 0])); board(ws, ['WELCOME TO ONCE UPON', 'POP. 1,202 · PLEASE WISH RESPONSIBLY'], [8.4, 3.0], [0, 4.6, 0.2], 0, { bg: '#f4e6c4', fg: ['#5a2a8a', '#3a2a1a'], frame: '#7a4ab0', back: true });
  // --- the laundromat building, or the castle ---
  let bridgeG = null; const flags = [];
  if (!castle) { const [lx, lz] = O47.laund; const LB = G(g, [lx, 0, lz], -90); const lm = tm(plasterT(0xd8e8f0), 1, 1.6); put(LB, mesh(bx(9, 16, 10), lm), [0, 8, 0]);
    const sh2 = new THREE.Shape(); sh2.moveTo(-5.4, 0); sh2.lineTo(0, 5.6); sh2.lineTo(5.4, 0); put(LB, mesh(new THREE.ExtrudeGeometry(sh2, { depth: 11.4, bevelEnabled: false }), [lm, tm(roofT(0x3a3a4a), 0.25, 0.25)]), [0, 15.95, -5.7]);
    put(LB, mesh(bx(8, 4.2, 0.2), std({ color: 0x9ad8e8, emissive: 0x4ab0d0, emissiveIntensity: 0.35, roughness: 0.15, metalness: 0.3 })), [0.4, 2.8, 5.05]); for (let i = 0; i < 3; i++) { put(LB, mesh(rb(2, 2.4, 0.4, 0.1), M(0xf4f4f4)), [-2.2 + i * 2.4, 2.4, 4.6]); put(LB, mesh(new THREE.CircleGeometry(0.75, 20), std({ color: 0x5a8ab8, roughness: 0.1, metalness: 0.4 })), [-2.2 + i * 2.4, 2.3, 4.85]); }
    board(LB, ['SUDS LAUNDROMAT'], [7.6, 1.3], [0, 5.6, 5.2], 0, { bg: '#1a3a5a', fg: '#7af0ff', glow: 0.8, serif: false, side: 0x1a2a3a });
    for (const [y, sx] of [[8.6, -2.4], [8.6, 2.4]]) { put(LB, mesh(rb(2.2, 2.4, 0.3, 0.08), M(0xf4efe4)), [sx, y, 5.05]); put(LB, mesh(bx(1.8, 2.0, 0.3), std({ color: 0xffe4a8, emissive: 0xffb860, emissiveIntensity: 0.12 })), [sx, y, 5.1]); }
    [[-1, 0], [1, 0]].forEach(([k]) => put(LB, mesh(bx(0.3, 2.6, 0.4), M(0xf4efe4)), [1.6 + k * 1.3, 13, 5.1])); put(LB, mesh(bx(2.9, 0.3, 0.4), M(0xf4efe4)), [1.6, 14.3, 5.1]); put(LB, mesh(bx(2.3, 2.3, 0.2), M(0x2a1e18)), [1.6, 13, 4.2]); put(LB, mesh(bx(3.0, 0.25, 0.9), M(0x6a4a2a)), [1.6, 11.6, 5.4]); put(LB, mesh(new THREE.PlaneGeometry(0.9, 2.4), std({ color: 0xd84a4a, side: THREE.DoubleSide })), [0.5, 13, 5.2]); }
  else { const cs = tm(stoneT(0xc8c0b0), 6, 2), cs2 = tm(stoneT(0xc8c0b0), 2, 3), blueR = tm(roofT(0x2a4a9a), 0.5, 0.5); const CG = G(g, [0, 0, 0]);
    const water = mesh(new THREE.PlaneGeometry(9, 66), std({ map: (() => { const t = waterT().clone(); t.repeat.set(2, 14); t.needsUpdate = true; return t; })(), color: 0x6ab0b0, roughness: 0.15, metalness: 0.3, transparent: true, opacity: 0.92 }), false); water.rotation.x = -Math.PI / 2; water.position.set(25, 0.3, 48); CG.add(water);
    put(CG, mesh(bx(9.4, 3, 66), M(0x2a4a4a)), [25, -1.4, 48]); [20.3, 29.7].forEach(x => put(CG, mesh(bx(0.6, 0.6, 66), tm(stoneT(0xa8a090), 6, 0.2)), [x, 0.2, 48]));
    ups.push(t => { water.material.map.offset.set(Math.sin(t * 0.3) * 0.05, t * 0.02); });
    put(CG, mesh(bx(2, 18, 60), cs), [31, 9, 48]); for (let z = 19; z < 78; z += 3) put(CG, mesh(bx(2.4, 1.8, 1.6), cs2), [30.8, 18.9, z]);
    put(CG, mesh(bx(2, 18, 60), cs), [85, 9, 48]); put(CG, mesh(bx(56, 18, 2), cs), [58, 9, 18]); put(CG, mesh(bx(56, 18, 2), cs), [58, 9, 78]);
    const tower = (x, z, r, h, roofC = blueR, fl = false) => { put(CG, mesh(cyl(r, r * 1.05, h, 20), tm(stoneT(0xc8c0b0), 3, h / 10)), [x, h / 2, z]); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; put(CG, mesh(bx(1.6, 1.6, 1.0), cs2), [x + Math.cos(a) * r, h + 0.8, z + Math.sin(a) * r], [0, -a, 0]); }
      put(CG, mesh(new THREE.ConeGeometry(r * 1.15, r * 2.4, 20), roofC), [x, h + r * 1.2 + 1.4, z]); for (let i = 0; i < 3; i++) put(CG, mesh(rb(0.8, 2.2, 0.4, 0.3), M(0x1a1410)), [x - r - 0.05, h * (0.35 + i * 0.22), z], [0, Math.PI / 2, 0]);
      if (fl) { put(CG, mesh(cyl(0.12, 0.12, 6, 6), M(0x4a4a4a)), [x, h + r * 2.4 + 4, z]); const f = put(CG, mesh(new THREE.PlaneGeometry(4.5, 2.6, 8, 1), std({ color: 0xc83a3a, side: THREE.DoubleSide, roughness: 0.7 }), false), [x + 2.3, h + r * 2.4 + 5.6, z]); f.userData.x0 = x; flags.push(f); } };
    tower(31, 18, 6, 28, blueR, true); tower(31, 78, 6, 28, blueR, true); tower(85, 18, 6, 28); tower(85, 78, 6, 28); tower(31.5, 40, 4.2, 25); tower(31.5, 56, 4.2, 25);
    put(CG, mesh(bx(28, 30, 28), tm(stoneT(0xd0c8b8), 4, 4)), [60, 15, 48]); for (let i = -6; i <= 6; i++) { put(CG, mesh(bx(1.6, 1.8, 1.2), cs2), [46, 30.9, 48 + i * 2.2]); }
    tower(60, 48, 7, 50, blueR, true); for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++) put(CG, mesh(rb(1.6, 3.2, 0.5, 0.6), std({ color: 0xffe0a0, emissive: 0xffb050, emissiveIntensity: 0.25 })), [45.9, 8 + k * 7, 38 + i * 6.6], [0, Math.PI / 2, 0]);
    put(CG, mesh(rb(1.6, 9, 9.5, 2), M(0x14100c)), [30.1, 5.4, 48]); const pc = M(0x2a2a2e, { metalness: 0.6, roughness: 0.4 }); for (let i = -3; i <= 3; i++) put(CG, mesh(bx(0.25, 7.6, 0.25), pc), [29.95, 7.6, 48 + i * 1.2]); for (let k = 0; k < 4; k++) put(CG, mesh(bx(0.25, 0.25, 8.4), pc), [29.95, 5 + k * 1.8, 48]);
    bridgeG = G(CG, [29.6, 0.7, 48]); const bd = G(bridgeG, [0, 0, 0]); put(bd, mesh(bx(9.6, 0.6, 8), tm(woodT(0x7a5030), 2, 2)), [-4.8, 0, 0]); for (let k = -1; k <= 1; k += 2) put(bd, mesh(bx(9.6, 0.3, 0.4), tm(woodT(0x4a3018), 2, 0.2)), [-4.8, 0.4, k * 3.8]);
    const chainM = M(0x3a3a3e, { metalness: 0.7, roughness: 0.4 }); const chains = [-1, 1].map(k => put(CG, mesh(cyl(0.1, 0.1, 1, 6), chainM), [0, 0, 48 + k * 3.8]));
    const door = G(CG, [29.9, 0, 33]); put(door, mesh(rb(0.5, 4, 2.6, 0.6), tm(woodT(0x2a5a8a), 0.5, 1)), [0, 2, 0]); board(door, ['SUDS LAUNDROMAT', '(NOW IN THE DUNGEON)'], [6.4, 1.8], [-0.4, 5.6, 0], -90, { bg: '#1a3a5a', fg: ['#7af0ff', '#f4f4ff'], glow: 0.6, serif: false, side: 0x1a2a3a });
    // the giant cactus in its pot
    const [cx, cz] = O47.cactus; const CC = G(g, [cx, 0, cz]); const terra = tm(plasterT(0xc8683a), 3, 1); put(CC, mesh(cyl(11, 8.5, 13, 28), terra), [0, 6.5, 0]); put(CC, mesh(cyl(11.8, 11.8, 2.4, 28), terra), [0, 13.2, 0]); put(CC, mesh(cyl(10.6, 10.6, 0.5, 28), M(0x4a3020)), [0, 14.2, 0]);
    const cm = std({ color: 0x4a8a4a, roughness: 0.7 }); const rib = (h, r) => { const geo = new THREE.CylinderGeometry(r, r, h, 16, 6); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)); const k = 1 + Math.cos(a * 8) * 0.07; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } geo.computeVertexNormals(); return geo; };
    put(CC, mesh(rib(66, 4.6), cm), [0, 47, 0]); put(CC, mesh(sph(4.6, 16, 10), cm), [0, 80, 0]); [[1, 40, 22], [-1, 52, 16]].forEach(([sx, y, h]) => { put(CC, mesh(rib(8, 2.8), cm), [sx * 6, y, 0], [0, 0, sx * Math.PI / 2]); put(CC, mesh(rib(h, 2.8), cm), [sx * 10, y + h / 2, 0]); put(CC, mesh(sph(2.8, 12, 8), cm), [sx * 10, y + h, 0]); });
    for (let i = 0; i < 60; i++) { const y = 16 + R() * 62, a = R() * Math.PI * 2; put(CC, mesh(new THREE.ConeGeometry(0.12, 1.2, 4), M(0xf4f0d8), false), [Math.cos(a) * 4.8, y, Math.sin(a) * 4.8], [0, 0, Math.PI / 2 * (Math.cos(a) > 0 ? -1 : 1)]); }
    put(CC, mesh(sph(2.2, 10, 8), M(0xf06aa0)), [0, 84.3, 0]);
    ups.push(t => { flags.forEach((f, i) => { const p = f.geometry.attributes.position; for (let k = 0; k < p.count; k++) { const u = (p.getX(k) + 2.25) / 4.5; p.setZ(k, Math.sin(t * 5 + u * 5 + i) * 0.45 * u); } p.needsUpdate = true; }); });
    S.userData._chains = chains; }
  const bridge = (k) => { if (!bridgeG) return; bridgeG.rotation.z = -k * Math.PI / 2 * 0.98; const ch = S.userData._chains; if (!ch) return; ch.forEach((c, i) => { const tip = new THREE.Vector3(-9.4, 0.3, 0).applyAxisAngle(new THREE.Vector3(0, 0, 1), bridgeG.rotation.z).add(new THREE.Vector3(29.6, 0.7, 0)); const top = new THREE.Vector3(30.3, 11, 0);
    const mid = tip.clone().add(top).multiplyScalar(0.5); c.position.set(mid.x, mid.y, 48 + (i ? 3.8 : -3.8)); const len = tip.distanceTo(top); c.scale.y = len; c.rotation.set(0, 0, Math.atan2(top.y - tip.y, top.x - tip.x) - Math.PI / 2); }); };
  bridge(0);
  return { update(t, cam) { ups.forEach(f => f(t)); }, key: L.key, focus: L.focus, sun: L.sun, L, vane, bridge, smoke: (k) => { smokeK = k; }, flags, tower: tw }; }

// ---------- Rudy's studio ----------
export function studio47(S, { time = 'morning', ceiling = true } = {}) { const night = time === 'night'; const g = new THREE.Group(); S.add(g); const ups = [];
  S.background = new THREE.Color(0x1a1410); S.add(new THREE.HemisphereLight(night ? 0x6a7ab8 : 0xfff0d8, 0x4a3020, night ? 0.35 : 0.65));
  const wp = ctex(256, 256, (c, w, h) => { c.fillStyle = '#d8c8a0'; c.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 32) { c.fillStyle = 'rgba(120,90,60,0.18)'; c.fillRect(x, 0, 10, h); } for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(150,80,60,0.2)'; c.beginPath(); c.arc((i * 53) % w, (i * 97) % h, 5, 0, 7); c.fill(); } noiseFill(c, w, h, 0.05, 1500); }, [3, 2]);
  const wm = std({ map: wp, roughness: 0.9 }); put(g, mesh(bx(13, 7.6, 0.4), wm), [0, 3.8, -5.7]); [-1, 1].forEach(sx => put(g, mesh(bx(0.4, 7.6, 12), wm), [sx * 6.7, 3.8, 0.3]));
  put(g, mesh(bx(13.8, 0.3, 12.4), tm(woodT(0x9a6a40), 3, 3)), [0, -0.15, 0.3], null); if (ceiling) put(g, mesh(bx(13.8, 0.3, 12.4), M(0xe8dcc4)), [0, 7.75, 0.3]); put(g, mesh(bx(13, 0.6, 0.3), M(0xf4ecd8)), [0, 7.3, -5.4]);
  // window + view
  const view = ctex(512, 384, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, night ? '#1a2a5a' : '#7ab0e8'); gr.addColorStop(1, night ? '#5a4a7a' : '#ffe2b8'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 9; i++) { const x = i * 60 - 10, hh = 120 + (i % 3) * 40; c.fillStyle = night ? '#2a2440' : '#c89a7a'; c.fillRect(x, h - hh, 56, hh); c.fillStyle = night ? '#3a2a4a' : '#8a3a3a'; c.beginPath(); c.moveTo(x - 6, h - hh); c.lineTo(x + 28, h - hh - 40); c.lineTo(x + 62, h - hh); c.fill(); c.fillStyle = night ? '#ffd070' : '#f4ecd8'; c.fillRect(x + 18, h - hh + 30, 14, 18); }
    c.fillStyle = 'rgba(255,255,255,0.8)'; c.beginPath(); c.ellipse(120, 70, 60, 18, 0, 0, 7); c.fill(); });
  put(g, mesh(new THREE.PlaneGeometry(3.4, 2.8), basic(0xffffff, { map: view })), [3.6, 4.4, -5.45]); const wf = M(0xf4efe4); put(g, mesh(bx(3.8, 0.25, 0.4), wf), [3.6, 5.9, -5.4]); put(g, mesh(bx(4.2, 0.3, 0.8), wf), [3.6, 2.9, -5.2]); [-1, 1].forEach(sx => put(g, mesh(bx(0.25, 3.2, 0.4), wf), [3.6 + sx * 1.8, 4.4, -5.4])); put(g, mesh(bx(0.12, 2.8, 0.3), wf), [3.6, 4.4, -5.38]);
  const cur = std({ color: 0x5a8a6a, roughness: 0.9, side: THREE.DoubleSide }); [-1, 1].forEach(sx => put(g, mesh(new THREE.PlaneGeometry(1.1, 3.6, 4, 4), cur), [3.6 + sx * 2.1, 4.3, -5.2]));
  put(g, mesh(cyl(0.35, 0.28, 0.5, 10), M(0xc8683a)), [2.6, 3.3, -5.1]); put(g, mesh(cyl(0.2, 0.2, 0.8, 8), M(0x4a8a4a)), [2.6, 3.9, -5.1]); put(g, mesh(sph(0.2, 8, 6), M(0x4a8a4a)), [2.6, 4.3, -5.1]); put(g, mesh(cyl(0.1, 0.1, 0.4, 6), M(0x4a8a4a)), [2.82, 4.0, -5.1], [0, 0, -1.2]);
  // bed
  const bed = G(g, [-4.6, 0, -2.7]); put(bed, mesh(rb(3.6, 1.0, 5.6, 0.1), tm(woodT(0x6a4424), 1, 1)), [0, 0.5, 0]); put(bed, mesh(rb(3.4, 0.6, 5.4, 0.25), M(0xf4f0e8)), [0, 1.3, 0]); put(bed, mesh(rb(3.5, 0.35, 3.8, 0.17), std({ map: ctex(128, 128, (c, w, h) => { c.fillStyle = '#3a6ab0'; c.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) for (let k = 0; k < 8; k++) if ((i + k) % 2) { c.fillStyle = '#e8c040'; c.fillRect(i * 16, k * 16, 16, 16); } }), roughness: 0.9 })), [0, 1.6, 0.8]);
  put(bed, mesh(rb(2.4, 0.5, 1.2, 0.24), M(0xffffff)), [0, 1.75, -2.1]); put(bed, mesh(rb(3.6, 3.2, 0.3, 0.1), tm(woodT(0x6a4424), 1, 1)), [0, 1.6, -2.75]);
  // nightstand + lamp + fishbowl
  const ns = G(g, [-1.8, 0, -4.4]); put(ns, mesh(rb(1.6, 2.2, 1.4, 0.08), tm(woodT(0x8a5a34), 0.5, 0.5)), [0, 1.1, 0]); put(ns, mesh(cyl(0.18, 0.3, 1.0, 8), M(0x3a3a3a)), [-0.3, 2.7, 0]); put(ns, mesh(cyl(0.35, 0.6, 0.7, 12, true), std({ color: 0xffe0a0, emissive: 0xffc060, emissiveIntensity: 0.8, side: THREE.DoubleSide })), [-0.3, 3.4, 0]);
  const bowl = put(ns, mesh(sph(0.55, 16, 12), std({ color: 0xbfe8ff, transparent: true, opacity: 0.35, roughness: 0.05 }), false), [0.4, 2.75, 0.1]); const fish = put(ns, mesh(sph(0.16, 8, 6), M(0xff8a1a, { emissive: 0x401a00 })), [0.4, 2.7, 0.1]); fish.scale.set(1.5, 1, 0.7);
  ups.push(t => { fish.position.x = 0.4 + Math.sin(t * 1.3) * 0.22; fish.position.z = 0.1 + Math.cos(t * 1.3) * 0.18; fish.rotation.y = -t * 1.3; });
  // kitchenette (right wall) + shelf
  const kc = G(g, [5.6, 0, 0.2]); put(kc, mesh(rb(1.8, 3.2, 4.6, 0.08), tm(woodT(0xb8d0c8), 0.5, 1)), [0, 1.6, 0]); put(kc, mesh(rb(2.0, 0.2, 4.8, 0.05), M(0xe8e4dc)), [0, 3.3, 0]); put(kc, mesh(cyl(0.45, 0.45, 0.15, 14), M(0x2a2a2a)), [0, 3.5, -1]); put(kc, mesh(cyl(0.4, 0.45, 0.8, 12), M(0xd84a3a, { metalness: 0.3 })), [0, 3.9, 1.1]);
  put(kc, mesh(rb(1.8, 2.6, 1.8, 0.1), M(0xf2f2ee)), [-0.1, 1.3, 3.4]); const shelf = G(g, ST47.shelf); put(shelf, mesh(bx(4, 0.2, 1), tm(woodT(0x7a4a24), 1, 0.3)), [0, 0, 0.4]); [0xd84a3a, 0x3a8ad8, 0xf4c040].forEach((c, i) => put(shelf, mesh(cyl(0.25, 0.22, 0.6, 10), M(c)), [-1.3 + i * 0.8, 0.4, 0.4]));
  // closet door (left front) ajar + TV box
  const cl = G(g, [-6.45, 0, 2.6]); put(cl, mesh(bx(0.3, 6, 2.8), M(0x1a140e)), [0.05, 3, 0]); const dr = G(cl, [0.2, 0, -1.4], 0); put(dr, mesh(rb(0.2, 5.8, 2.8, 0.05), tm(woodT(0xe8dcc4), 0.6, 1)), [0, 2.9, 1.4]); dr.rotation.y = -0.6;
  const tvb = box47(S, [1.6, 1.3, 1.3]); tvb.g.position.set(-5.6, 0, 2.4); tvb.g.rotation.y = 0.4; g.attach(tvb.g);
  // posters, rug, laundry pile, coat hook
  put(g, mesh(new THREE.PlaneGeometry(1.8, 2.4), std({ map: label47(['ROCK', 'OPERA'], { w: 256, h: 340, bg: '#2a2a5a', fg: '#ffcf40' }) })), [-1.2, 4.6, -5.48]); put(g, mesh(new THREE.PlaneGeometry(2.2, 1.6), std({ map: label47(['BEACH', '1999'], { w: 340, h: 256, bg: '#f4a05a', fg: '#2a1a4a' }) })), [6.48, 5, -2], [0, -Math.PI / 2, 0]);
  const rug = put(g, mesh(new THREE.CircleGeometry(2.4, 32), M(0xb84a4a)), [0.5, 0.02, -0.5], [-Math.PI / 2, 0, 0]); rug.scale.set(1.3, 1, 1);
  for (let i = 0; i < 6; i++) put(g, mesh(rb(1.2, 0.35, 1.0, 0.15), M([0x3a6ab0, 0xe8e0d0, 0xd84a6a, 0x4a4a4a, 0xf4c040, 0x5aa05a][i])), [1.4 + (i % 3) * 0.5, 0.2 + Math.floor(i / 3) * 0.3, 3.0 + (i % 2) * 0.4], [0, i, 0]);
  const bulb = new THREE.PointLight(night ? 0xffc880 : 0xffe0b0, night ? 18 : 10, 16, 1.6); bulb.position.set(-0.3, 6.6, -1); bulb.castShadow = true; bulb.shadow.mapSize.set(1024, 1024); bulb.shadow.bias = -0.002; S.add(bulb); put(g, mesh(sph(0.25, 10, 8), std({ color: 0xfff0d0, emissive: 0xffd890, emissiveIntensity: 2 }), false), [-0.3, 6.9, -1]);
  const win = new THREE.SpotLight(night ? 0x7a90e0 : 0xffd8a0, night ? 40 : 160, 30, 0.6, 0.6, 1.4); win.position.set(4.5, 6.5, -9); win.target.position.set(-2.5, 1.5, 1); win.castShadow = true; S.add(win); S.add(win.target);
  const neon = new THREE.PointLight(0x5ae0ff, night ? 6 : 1.5, 10, 1.6); neon.position.set(3.6, 2.2, -4.6); S.add(neon); const lampL = new THREE.PointLight(0xffc070, 6, 9, 1.6); lampL.position.set(-2.1, 3.8, -4); S.add(lampL);
  return { update(t) { ups.forEach(f => f(t)); }, door: dr, tvb }; }

// ---------- the great hall ----------
export function hall47(S, { bed = false, closet = 0, box = true, time = 'morning' } = {}) { const g = new THREE.Group(); S.add(g); const ups = [];
  S.background = new THREE.Color(0x1a1410); S.add(new THREE.HemisphereLight(0xffe8c8, 0x4a3020, 0.55)); const st = tm(stoneT(0xc8bca8), 8, 6), fl = tm(stoneT(0xa89c88), 10, 14);
  put(g, mesh(bx(44, 0.4, 60), fl), [0, -0.2, -17]); put(g, mesh(bx(44, 28, 0.6), st), [0, 14, -46.3]); put(g, mesh(bx(0.6, 28, 60), st), [-22.3, 14, -17]); put(g, mesh(bx(0.6, 28, 41.5), tm(stoneT(0xc8bca8), 6, 6)), [22.3, 14, -26.25]); put(g, mesh(bx(0.6, 28, 3.5), st), [22.3, 14, 11.25]); put(g, mesh(bx(0.6, 11, 15), st), [22.3, 22.5, 2]); put(g, mesh(bx(44, 0.6, 60), tm(woodT(0x4a3020), 8, 10)), [0, 28.3, -17]);
  for (let z = -42; z < 12; z += 9) put(g, mesh(bx(44, 1.2, 1.2), tm(woodT(0x3a2418), 6, 0.2)), [0, 27.4, z]);
  put(g, mesh(new THREE.PlaneGeometry(6, 52), M(0xa8202a, { roughness: 0.95 })), [0, 0.03, -13], [-Math.PI / 2, 0, 0]); [-3.1, 3.1].forEach(x => put(g, mesh(new THREE.PlaneGeometry(0.3, 52), M(0xe0b040, { metalness: 0.5 })), [x, 0.04, -13], [-Math.PI / 2, 0, 0]));
  // dais + throne
  put(g, mesh(rb(16, 1.5, 9, 0.1), tm(stoneT(0xb8a890), 3, 1)), [0, 0.75, -41]); const gold = M(0xe0b040, { metalness: 0.75, roughness: 0.3 }), red = M(0xb8202a, { roughness: 0.8 }); const th = G(g, H47.throne);
  put(th, mesh(rb(4.4, 1.6, 3.6, 0.2), gold), [0, 0.8, 0]); put(th, mesh(rb(3.6, 0.6, 3, 0.25), red), [0, 1.9, 0.1]); put(th, mesh(rb(4.4, 8, 0.8, 0.3), gold), [0, 4, -1.6]); put(th, mesh(rb(3.4, 6.4, 0.3, 0.3), red), [0, 4.4, -1.1]); [-1, 1].forEach(sx => { put(th, mesh(rb(0.7, 1.6, 3.4, 0.2), gold), [sx * 2.2, 2.6, 0]); put(th, mesh(sph(0.5, 10, 8), gold), [sx * 2.2, 8.4, -1.6]); });
  put(th, mesh(new THREE.ConeGeometry(0.9, 1.6, 5), gold), [0, 8.8, -1.6]);
  // banners + windows + light beams
  for (let i = 0; i < 4; i++) { const z = -38 + i * 11; const b = put(g, mesh(new THREE.PlaneGeometry(4, 12, 4, 6), std({ map: label47(['♛'], { w: 128, h: 384, bg: '#a8202a', fg: '#f4c840', frame: '#f4c840', serif: true }), side: THREE.DoubleSide, roughness: 0.8 })), [-22, 18, z], [0, Math.PI / 2, 0]); }
  const beams = []; for (let i = 0; i < 3; i++) { const z = -36 + i * 13; put(g, mesh(rb(0.8, 14, 5, 2.4), std({ color: 0xfff0d0, emissive: 0xffe8b8, emissiveIntensity: 1.3 })), [22, 13, z]); for (let k = 0; k < 3; k++) put(g, mesh(bx(0.9, 0.3, 5.2), M(0x3a3a3e, { metalness: 0.5 })), [21.9, 8 + k * 5, z]);
    const bm = put(g, mesh(bx(5, 13, 46), basic(0xfff0c8, { transparent: true, opacity: 0.06, depthWrite: false, blending: THREE.AdditiveBlending }), false), [12, 10, z]); bm.rotation.set(0, Math.PI / 2, 0.55); beams.push(bm); }
  const sunL = new THREE.DirectionalLight(0xffd8a8, 2.6); sunL.position.set(60, 40, -10); sunL.target.position.set(0, 0, -16); sunL.castShadow = true; sunL.shadow.mapSize.set(2048, 2048); sunL.shadow.bias = -0.0006; Object.assign(sunL.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, near: 1, far: 160 }); S.add(sunL); S.add(sunL.target);
  // chandeliers
  const flames = []; [-12, -30].forEach((z, ci) => { const C = G(g, [0, 20, z]); put(C, mesh(cyl(0.08, 0.08, 8, 6), M(0x2a2a2a)), [0, 4, 0]); put(C, mesh(new THREE.TorusGeometry(3.2, 0.2, 8, 32), M(0x3a3028, { metalness: 0.6 })), [0, 0, 0], [Math.PI / 2, 0, 0]);
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; put(C, mesh(cyl(0.15, 0.15, 0.8, 6), M(0xf4efe0)), [Math.cos(a) * 3.2, 0.5, Math.sin(a) * 3.2]); flames.push(put(C, mesh(sph(0.16, 6, 5), basic(0xffc860)), [Math.cos(a) * 3.2, 1.05, Math.sin(a) * 3.2])); }
    const pl = new THREE.PointLight(0xffc880, 40, 40, 1.4); pl.position.set(0, 19, z); S.add(pl); });
  ups.push(t => flames.forEach((f, i) => f.scale.set(1, 1.2 + Math.sin(t * 13 + i * 2) * 0.25, 1)));
  // the grand stair + banister (left wall), balcony
  const [top, bot] = H47.rail; const sg = G(g, [0, 0, 0]); for (let i = 0; i < 24; i++) { const y = (i + 1) * 0.52, z = 4 - i * 1.15; put(sg, mesh(bx(6, y, 1.2), tm(stoneT(0xc0b4a0), 1.2, y / 6)), [-19, y / 2, z]); put(sg, mesh(bx(6, 0.16, 1.24), red), [-19, y + 0.02, z]); }
  put(g, mesh(bx(8, 0.8, 22), tm(stoneT(0xb8ac98), 2, 4)), [-18, 12.6, -35]); put(g, mesh(bx(0.4, 1.4, 22), gold), [-14.2, 13.7, -35]);
  const railV = new THREE.Vector3(...bot).sub(new THREE.Vector3(...top)); const railL = railV.length(); const rail = put(g, mesh(cyl(0.22, 0.22, railL, 10), M(0x6a3a1e, { roughness: 0.4 })), [(top[0] + bot[0]) / 2, (top[1] + bot[1]) / 2, (top[2] + bot[2]) / 2]); rail.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), railV.clone().normalize());
  for (let i = 0; i <= 14; i++) { const u = i / 14; const p = new THREE.Vector3(...top).lerp(new THREE.Vector3(...bot), u); put(g, mesh(cyl(0.12, 0.12, 2.9, 6), gold), [p.x, p.y - 1.45, p.z]); } put(g, mesh(sph(0.5, 10, 8), gold), [bot[0], bot[1] + 0.3, bot[2]]);
  // bathtub with stairs
  const [tbx, tbz] = H47.tub; const tb = G(g, [tbx, 0, tbz]); const lath = new THREE.LatheGeometry([[0, 0], [2.4, 0.1], [2.8, 1.2], [3.0, 3.4], [3.2, 3.6]].map(([a, b]) => new THREE.Vector2(a, b)), 32); const tub = put(tb, mesh(lath, M(0xf6f2ea, { roughness: 0.3, side: THREE.DoubleSide })), [0, 1.2, 0]); tub.scale.set(1.8, 1, 1);
  put(tb, mesh(new THREE.TorusGeometry(3.2, 0.18, 8, 40), gold), [0, 4.8, 0], [Math.PI / 2, 0, 0]).scale.set(1.8, 1, 1); for (const [x, z] of [[-4, -2], [4, -2], [-4, 2], [4, 2]]) put(tb, mesh(sph(0.6, 10, 8), gold), [x, 0.6, z]);
  const foam = []; for (let i = 0; i < 22; i++) foam.push(put(tb, mesh(sph(0.6 + (i % 4) * 0.2, 10, 8), M(0xffffff, { roughness: 0.4 }), false), [Math.cos(i * 2.4) * (i % 5) * 0.9, 4.7, Math.sin(i * 2.4) * (i % 5) * 0.45]));
  for (let i = 0; i < 6; i++) put(tb, mesh(bx(3, 0.8 * (i + 1), 1.0), tm(stoneT(0xd8ccb4), 0.6, 0.3)), [-1, 0.4 * (i + 1), 8.2 - i * 1.0]); put(tb, mesh(sph(0.5, 10, 8), M(0xf4d040)), [1.5, 5.2, 0.5]);
  ups.push(t => foam.forEach((f, i) => f.position.y = 4.7 + Math.sin(t * 2 + i) * 0.06));
  // suits of armor
  for (const [x, z, ry] of [[-21, -14, 90], [-21, -2, 90], [21, -30, -90], [21, -8, -90]]) { const a = G(g, [x, 0, z], ry); const st2 = M(0xb8bcc8, { metalness: 0.85, roughness: 0.3 }); put(a, mesh(rb(1.4, 0.4, 1.4, 0.1), M(0x3a3028)), [0, 0.2, 0]); [-0.5, 0.5].forEach(sx => put(a, mesh(rb(0.7, 3, 0.8, 0.2), st2), [sx, 1.9, 0]));
    put(a, mesh(rb(2.2, 2.6, 1.3, 0.4), st2), [0, 4.6, 0]); put(a, mesh(rb(1.3, 1.5, 1.3, 0.5), st2), [0, 6.6, 0]); put(a, mesh(bx(0.9, 0.12, 0.1), M(0x111111)), [0, 6.7, 0.66]); [-1.4, 1.4].forEach(sx => put(a, mesh(rb(0.6, 2.6, 0.7, 0.2), st2), [sx, 4.2, 0])); put(a, mesh(new THREE.ConeGeometry(0.25, 1.2, 6), M(0xc83a3a)), [0, 7.6, 0]); }
  // closet doors in the right wall + the barn-sized box behind
  const [clx, clz] = H47.closet; const doors = [-1, 1].map(k => { const d = G(g, [21.9, 0, clz + k * 7.3]); put(d, mesh(rb(0.5, 16.4, 7.3, 0.1), tm(woodT(0x6a3a1e), 1, 3)), [0, 8.2, -k * 3.65]); put(d, mesh(sph(0.4, 10, 8), gold), [-0.4, 8, -k * 6.6]); return d; });
  const setCloset = (k) => doors.forEach((d, i) => d.rotation.y = (i ? 1 : -1) * k * 1.6); setCloset(closet);
  if (box) { const am = M(0x5a4636, { side: THREE.DoubleSide }); put(g, mesh(bx(24, 0.4, 16), tm(woodT(0x6a4a30), 4, 3)), [34.5, -0.2, clz]); put(g, mesh(bx(24, 0.4, 16), am), [34.5, 17.2, clz]); put(g, mesh(bx(0.4, 17, 16), am), [46.5, 8.5, clz]); [-8, 8].forEach(k => put(g, mesh(bx(24, 17, 0.4), am), [34.5, 8.5, clz + k])); const B = box47(S, [11, 10, 11]); B.g.position.set(31, 0, clz); B.g.rotation.y = -Math.PI / 2; const cl2 = new THREE.PointLight(0xffd8a0, 60, 40, 1.3); cl2.position.set(24, 14, clz + 3); S.add(cl2); }
  // Rudy's little bed in the middle of it all
  if (bed) { const b = G(g, [H47.bed[0], 0, H47.bed[1]]); put(b, mesh(rb(3.6, 1.0, 5.6, 0.1), tm(woodT(0x6a4424), 1, 1)), [0, 0.5, 0]); put(b, mesh(rb(3.4, 0.6, 5.4, 0.25), M(0xf4f0e8)), [0, 1.3, 0]);
    put(b, mesh(rb(3.5, 0.35, 3.8, 0.17), std({ map: ctex(128, 128, (c, w, h) => { c.fillStyle = '#3a6ab0'; c.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) for (let k = 0; k < 8; k++) if ((i + k) % 2) { c.fillStyle = '#e8c040'; c.fillRect(i * 16, k * 16, 16, 16); } }), roughness: 0.9 })), [0, 1.6, 0.8]); put(b, mesh(rb(2.4, 0.5, 1.2, 0.24), M(0xffffff)), [0, 1.75, -2.1]); put(b, mesh(rb(3.6, 3.2, 0.3, 0.1), tm(woodT(0x6a4424), 1, 1)), [0, 1.6, -2.75]); }
  const fillL = new THREE.PointLight(0xffe0c0, 14, 50, 1.3); fillL.position.set(0, 10, 8); S.add(fillL);
  return { update(t) { ups.forEach(f => f(t)); }, closet: setCloset, beams }; }

// ---------- creatures ----------
export function catDragon47(S, { s = 1, wings = true, name = 'pickles', col = 0xf0902c, dark = 0xc0561a } = {}) { const root = new THREE.Group(); root.name = name; S.add(root); const g = new THREE.Group(); g.scale.setScalar(s); root.add(g);
  const fur = std({ map: tabbyT(col, dark), color: 0xffffff, roughness: 0.85 }), furP = M(col, { roughness: 0.85 }), cream = M(0xfff0dc, { roughness: 0.9 }), pink = M(0xf4a0a8, { roughness: 0.6 }), darkM = M(dark, { roughness: 0.85 });
  const bodyG = new THREE.Group(); bodyG.position.set(0, 5.4, 0); g.add(bodyG); const torso = put(bodyG, mesh(rb(6, 5.4, 10.5, 2.5), fur), [0, 0, 0]); put(bodyG, mesh(rb(4.6, 2.2, 8.6, 1.0), cream), [0, -1.9, 0.4]);
  put(bodyG, mesh(sph(3.2, 16, 12), cream), [0, 0.2, 4.4]).scale.set(1, 1.05, 0.7);
  [-1, 1].forEach(sx => put(bodyG, mesh(sph(2.5, 14, 10), fur), [sx * 1.9, -0.4, -3.4]));
  const neck = new THREE.Group(); neck.position.set(0, 1.4, 4.4); bodyG.add(neck); put(neck, mesh(rb(4.2, 4.4, 3.8, 1.8), fur), [0, 1.4, 0.4], [0.3, 0, 0]);
  const head = new THREE.Group(); head.position.set(0, 4.0, 1.6); neck.add(head); put(head, mesh(rb(6.2, 5.0, 5.0, 2.3), furP), [0, 0, 0]); [-1, 1].forEach(sx => put(head, mesh(sph(1.7, 14, 10), cream), [sx * 1.9, -1.1, 1.4]).scale.set(1, 0.85, 0.9));
  put(head, mesh(rb(2.8, 1.6, 1.6, 0.7), cream), [0, -1.3, 2.4]); put(head, mesh(new THREE.ConeGeometry(0.45, 0.5, 3), pink), [0, -0.55, 3.25], [Math.PI / 2 + 0.3, 0, Math.PI]);
  put(head, mesh(bx(0.08, 0.5, 0.08), M(0x5a2a1a)), [0, -1.05, 3.22]); [-1, 1].forEach(sx => put(head, mesh(new THREE.TorusGeometry(0.42, 0.06, 6, 12, Math.PI), M(0x5a2a1a)), [sx * 0.42, -1.3, 3.2], [0, 0, Math.PI]));
  for (let i = 0; i < 3; i++) put(head, mesh(bx(0.35, 1.3 - i * 0.2, 0.2), darkM, false), [(i - 1) * 0.9, 2.0, 2.3], [0.3, 0, (i - 1) * -0.3]);
  const ears = [-1, 1].map(sx => { const e = new THREE.Group(); e.position.set(sx * 1.9, 2.2, -0.2); head.add(e); put(e, mesh(new THREE.ConeGeometry(1.35, 2.8, 4), furP), [0, 1.2, 0], [0, Math.PI / 4, 0]); put(e, mesh(new THREE.ConeGeometry(0.85, 2.0, 4), pink), [0, 1.0, 0.45], [0, Math.PI / 4, 0]); e.rotation.z = -sx * 0.25; return e; });
  const irisM = std({ color: 0x8ad84a, emissive: 0x2a4a10, emissiveIntensity: 0.5, roughness: 0.15 }); const pups = [], lids = [];
  [-1, 1].forEach(sx => { const e = put(head, mesh(sph(1.0, 18, 14), irisM, false), [sx * 1.35, 0.5, 2.15]); e.scale.set(1, 1.05, 0.55); const p = put(head, new THREE.Mesh(sph(0.62, 14, 10), basic(0x0a0806)), [sx * 1.35, 0.5, 2.55]); p.scale.set(0.22, 0.95, 0.4); pups.push(p);
    put(head, new THREE.Mesh(sph(0.16, 8, 6), basic(0xffffff)), [sx * 1.35 - 0.3, 0.9, 2.72]); const l = put(head, mesh(new THREE.SphereGeometry(1.08, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), furP, false), [sx * 1.35, 0.5, 2.15]); l.scale.set(1, 1.05, 0.62); lids.push(l); });
  const wh = M(0xffffff, { roughness: 0.4 }); [-1, 1].forEach(sx => { for (let i = 0; i < 3; i++) { const w = put(head, mesh(cyl(0.035, 0.035, 4.2, 4), wh, false), [sx * 2.9, -1.2 - i * 0.25, 2.5], [0, 0, Math.PI / 2 + sx * (i - 1) * 0.16]); } });
  const jaw = new THREE.Group(); jaw.position.set(0, -1.9, 1.4); head.add(jaw); put(jaw, mesh(rb(2.2, 0.7, 1.6, 0.3), cream), [0, -0.1, 0.9]); const mouthIn = put(head, mesh(bx(1.8, 0.5, 0.8), basic(0x5a1a20)), [0, -1.95, 2.4]); mouthIn.visible = false;
  // collar + bell + tag
  const collar = put(neck, mesh(new THREE.TorusGeometry(2.25, 0.32, 10, 28), M(0xd8282a, { roughness: 0.5 })), [0, 0.9, 0.6], [Math.PI / 2 - 0.35, 0, 0]); const bellG = new THREE.Group(); bellG.position.set(0, 0.2, 2.75); neck.add(bellG);
  const bell = put(bellG, mesh(sph(0.62, 16, 12), M(0xf0c030, { metalness: 0.3, roughness: 0.25, emissive: 0x4a3200, emissiveIntensity: 0.6 })), [0, -0.7, 0]); put(bellG, mesh(bx(0.8, 0.06, 0.3), M(0x3a2a10)), [0, -0.95, 0.5]); put(bellG, mesh(new THREE.TorusGeometry(0.18, 0.06, 6, 10), M(0xf0c030, { metalness: 0.85, roughness: 0.2 })), [0, -0.05, 0]);
  const tag = put(bellG, mesh(cyl(0.5, 0.5, 0.08, 6), std({ map: label47(['PICKLES'], { w: 256, h: 256, bg: '#c8ccd8', fg: '#2a2a3a', serif: false, pad: 0.4 }), metalness: 0.6, roughness: 0.3 })), [0.9, -0.6, 0.15], [Math.PI / 2, 0, 0]); tag.rotation.y = Math.PI / 2;
  // legs
  const legs = [[-1, 3.6, 0], [1, 3.6, 0], [-1, -3.6, 1], [1, -3.6, 1]].map(([sx, z, back]) => { const L = new THREE.Group(); L.position.set(sx * (back ? 2.1 : 1.9), 5.0, z); g.add(L); put(L, mesh(rb(back ? 2.0 : 1.7, 4.4, back ? 2.4 : 1.9, 0.8), fur), [0, -2.2, 0]); const pw = put(L, mesh(rb(2.1, 1.0, 2.6, 0.48), cream), [0, -4.55, 0.3]); L.userData = { sx, back }; return L; });
  // tail
  const tail = []; let par = bodyG, pos = [0, 1.2, -5.0]; for (let i = 0; i < 8; i++) { const j = new THREE.Group(); j.position.set(...pos); par.add(j); put(j, mesh(rb(1.6 - i * 0.1, 1.6 - i * 0.1, 2.2, 0.75 - i * 0.05), i % 2 ? darkM : furP), [0, 0, -0.9]); tail.push(j); par = j; pos = [0, 0, -1.9]; }
  // wings
  const ws = new THREE.Shape(); [[0, 0.5], [3, 3.2], [7, 4.6], [10.5, 3.4], [9.5, 0.6], [7.8, 1.6], [6.6, -0.8], [4.6, 0.6], [3, -1.2], [0, -0.6]].forEach(([a, b], i) => i ? ws.lineTo(a, b) : ws.moveTo(a, b));
  const wm = std({ color: 0xf2b468, side: THREE.DoubleSide, roughness: 0.75, transparent: true, opacity: 0.94 }); const wingG = [-1, 1].map(sx => { const p = new THREE.Group(); p.position.set(sx * 2.4, 2.2, 1.0); bodyG.add(p); const m = put(p, mesh(new THREE.ShapeGeometry(ws), wm), []); m.scale.x = sx; m.rotation.x = -Math.PI / 2;
    [[3, 3.2], [7, 4.6], [10.5, 3.4]].forEach(([a, b]) => { const r = put(p, mesh(cyl(0.12, 0.18, Math.hypot(a, b), 6), darkM), [sx * a / 2, 0.05, -b / 2]); r.rotation.set(Math.PI / 2, 0, 0); r.rotation.order = 'YXZ'; r.rotation.y = -sx * Math.atan2(a, b); }); p.visible = wings; return p; });
  let blink = 0; const v = new THREE.Vector3();
  const o = { root, g, head, neck, bodyG, legs, tail, wings: wingG, bell, bellG, ears, name, s,
    bellPos() { root.updateMatrixWorld(true); return bell.getWorldPosition(v.clone()); }, headPos() { root.updateMatrixWorld(true); return head.localToWorld(new THREE.Vector3(0, 0, 1)); },
    update(t, mode = 'stand', op = {}) { const { look = [0, 0], pupil = 0, lid = null, tail: tw = 0.3, purr = 0, jaw: jk = 0, wing = 0, paw = null, bellSwing = 0 } = op;
      let by = 5.4 + Math.sin(t * 1.8) * 0.06, bp = 0, br = 0, bz = 0, nx = 0.0, hx = 0, hy = 0, wf = wing, legA = [0, 0, 0, 0], sitK = 0;
      if (mode === 'walk' || mode === 'run') { const f = mode === 'run' ? 9 : 4.2, a = mode === 'run' ? 0.9 : 0.45; legA = [Math.sin(t * f) * a, -Math.sin(t * f) * a, -Math.sin(t * f) * a, Math.sin(t * f) * a]; by += Math.abs(Math.sin(t * f)) * (mode === 'run' ? 0.6 : 0.2); bp = mode === 'run' ? Math.sin(t * f * 2) * 0.06 : 0; }
      if (mode === 'sit') { sitK = 1; }
      if (mode === 'crouch') { by = 3.6 + Math.sin(t * 2) * 0.05; bp = 0.12; bz = 0; br = Math.sin(t * 9) * 0.05; legA = [-0.5, -0.5, 0.7, 0.7]; root.userData.wig = Math.sin(t * 9) * 0.35; }
      if (mode === 'pounce') { by = 5.8; bp = -0.15; legA = [-1.1, -1.1, 1.0, 1.0]; wf = Math.max(wf, 0.6); }
      if (mode === 'fly') { by = 5.6 + Math.sin(t * 6) * 0.3; bp = -0.08; legA = [0.9, 0.9, 1.3, 1.3]; wf = 1; }
      if (mode === 'loaf' || mode === 'sleep') { by = 2.8; legA = [-1.45, -1.45, 1.45, 1.45]; nx = mode === 'sleep' ? 0.55 : 0.1; }
      bodyG.position.set(mode === 'crouch' ? Math.sin(t * 9) * 0.3 : 0, by + purr * Math.sin(t * 60) * 0.03, bz); bodyG.rotation.set(bp - sitK * 0.62, 0, br);
      if (sitK) { bodyG.position.y = 6.6; bodyG.position.z = -1.0; legA = [0.62, 0.62, -0.95, -0.95]; nx = -0.62; }
      legs.forEach((L, i) => { L.rotation.x = legA[i]; L.position.y = (L.userData.back ? (sitK ? 3.0 : by - 0.4) : (sitK ? 5.6 : by - 0.4)); L.position.z = L.userData.back ? (sitK ? -2.6 : -3.6) : (sitK ? 2.6 : 3.6); });
      if (mode === 'loaf' || mode === 'sleep') legs.forEach(L => { L.position.y = 2.0; });
      if (paw) { const L = legs[1]; L.rotation.x = -paw[1] * 1.6; L.rotation.z = paw[0] * 0.5; L.position.y += paw[1] * 1.0; }
      neck.rotation.x = nx + look[1] * 0.5; head.rotation.set(look[1] * 0.6 + hx, look[0] * 0.9, (purr ? Math.sin(t * 1.3) * 0.12 * purr : 0) + (mode === 'crouch' ? 0 : Math.sin(t * 0.7) * 0.03)); neck.rotation.y = look[0] * 0.25;
      pups.forEach(p => { p.scale.x = 0.22 + pupil * 0.62; p.scale.y = 0.95 - pupil * 0.05; }); const bl = ((t + s * 7.3) % 4.1) < 0.14 ? 1 : 0; const lk = lid !== null ? lid : (mode === 'sleep' ? 1 : bl ? 1 : 0.06);
      lids.forEach(l => l.rotation.x = -Math.PI / 2 + Math.PI * cl01(lk) * 0.98); jaw.rotation.x = jk * 0.55; mouthIn.visible = jk > 0.15; mouthIn.scale.y = 0.4 + jk;
      ears.forEach((e, i) => e.rotation.x = (pupil > 0.5 ? -0.15 : 0) + Math.sin(t * 3 + i) * 0.04 * (mode === 'crouch' ? 3 : 1));
      tail.forEach((j, i) => { const f = 1.6 + tw * 8; j.rotation.y = Math.sin(t * f - i * 0.6) * (0.08 + tw * 0.18); j.rotation.x = (mode === 'loaf' || mode === 'sleep' ? 0.02 : -0.25 + (i < 3 ? -0.15 : 0.12)) + (sitK ? 0.35 : 0); });
      if (mode === 'loaf' || mode === 'sleep') tail.forEach((j, i) => { j.rotation.y = 0.32 + Math.sin(t * 1.2 - i * 0.5) * 0.04; });
      wingG.forEach((p, i) => { p.visible = wings; const sx = i ? 1 : -1; const flap = mode === 'fly' || wf > 0.9 ? Math.sin(t * 7) * 0.8 : 0; p.rotation.set(0, 0, sx * (-(1 - wf) * 1.25 + wf * 0.15 + flap)); p.rotation.y = sx * (1 - wf) * 0.35; });
      bellG.rotation.x = Math.sin(t * 14) * 0.35 * bellSwing + (sitK ? 0.6 : 0); bellG.rotation.z = Math.sin(t * 11) * 0.25 * bellSwing; } };
  o.update(0); return o; }

export function mouse47(S, { s = 1, col = 0x9a98a0, name = 'mouse' } = {}) { const g = new THREE.Group(); g.name = name; S.add(g); const k = new THREE.Group(); k.scale.setScalar(s); g.add(k); const m = M(col, { roughness: 0.85 }), pk = M(0xf4a8b0, { roughness: 0.6 }), wh = M(0xe8e4e0);
  const body = put(k, mesh(sph(1.4, 18, 14), m), [0, 1.6, 0]); body.scale.set(0.95, 0.85, 1.35); put(k, mesh(sph(1.1, 14, 10), wh), [0, 1.3, 0.4]).scale.set(0.8, 0.6, 1.2);
  const head = new THREE.Group(); head.position.set(0, 2.3, 1.7); k.add(head); put(head, mesh(sph(0.85, 16, 12), m), []).scale.set(0.9, 0.85, 1.1); put(head, mesh(new THREE.ConeGeometry(0.55, 1.1, 12), m), [0, -0.12, 0.9], [Math.PI / 2, 0, 0]); put(head, mesh(sph(0.16, 8, 6), pk), [0, -0.1, 1.48]);
  [-1, 1].forEach(sx => { put(head, mesh(cyl(0.62, 0.62, 0.1, 16), m), [sx * 0.55, 0.75, -0.2], [Math.PI / 2, 0, sx * 0.3]); put(head, mesh(cyl(0.45, 0.45, 0.12, 16), pk), [sx * 0.55, 0.75, -0.14], [Math.PI / 2, 0, sx * 0.3]); put(head, new THREE.Mesh(sph(0.14, 8, 6), basic(0x0a0806)), [sx * 0.34, 0.2, 0.72]);
    for (let i = 0; i < 2; i++) put(head, mesh(cyl(0.015, 0.015, 1.4, 3), wh, false), [sx * 0.6, -0.15 - i * 0.1, 1.1], [0, 0, Math.PI / 2 + sx * (i - 0.5) * 0.3]); });
  const feet = [[-0.6, 1], [0.6, 1], [-0.6, -1], [0.6, -1]].map(([x, z]) => put(k, mesh(sph(0.3, 8, 6), pk), [x, 0.3, z]));
  const tc = new THREE.CatmullRomCurve3([[0, 1.4, -1.8], [0, 1.0, -3.0], [0.4, 1.4, -4.2], [-0.2, 2.2, -5.0]].map(p => new THREE.Vector3(...p))); put(k, mesh(new THREE.TubeGeometry(tc, 16, 0.12, 6), pk), []);
  const harness = put(k, mesh(new THREE.TorusGeometry(1.3, 0.12, 6, 20), M(0xd8a830, { metalness: 0.6 })), [0, 1.8, 0.6]); harness.scale.set(0.95, 0.85, 1);
  return { g, head, run(t, kk = 1) { k.position.y = Math.abs(Math.sin(t * 10)) * 0.35 * kk; k.rotation.x = Math.sin(t * 10) * 0.06 * kk; feet.forEach((f, i) => f.position.z = (i < 2 ? 1 : -1) + Math.sin(t * 10 + (i % 2) * Math.PI) * 0.4 * kk); head.rotation.x = Math.sin(t * 10) * 0.05; } }; }

export function pumpkin47(S, { name = 'pumpkin' } = {}) { const g = new THREE.Group(); g.name = name; S.add(g); const o = M(0xf08a1a, { roughness: 0.55 }), gold = M(0xe0b040, { metalness: 0.75, roughness: 0.3 });
  const body = G(g, [0, 4.2, 0]); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; const r = put(body, mesh(sph(2.2, 16, 14), o), [Math.cos(a) * 1.4, 0, Math.sin(a) * 1.4]); r.scale.set(0.62, 1.15, 0.62); r.rotation.y = -a; }
  put(body, mesh(cyl(0.3, 0.45, 1.6, 8), M(0x4a7a2a)), [0, 2.8, 0], [0.3, 0, 0.2]); put(body, mesh(rb(1.6, 2.4, 0.4, 0.6), M(0x3a1e0a)), [3.3, -0.2, 0], [0, Math.PI / 2, 0]); put(body, mesh(rb(1.4, 1.2, 0.2, 0.5), std({ color: 0xbfe8ff, emissive: 0x6ab0e0, emissiveIntensity: 0.4 })), [-3.25, 0.4, 0], [0, Math.PI / 2, 0]);
  put(body, mesh(new THREE.TorusGeometry(3.4, 0.12, 6, 32), gold), [0, -1.4, 0], [Math.PI / 2, 0, 0]);
  const wheels = [[-2.2, 2.4], [2.2, 2.4], [-2.2, -2.4], [2.2, -2.4]].map(([z, x]) => { const w = G(g, [x, 1.8, z]); put(w, mesh(new THREE.TorusGeometry(1.6, 0.18, 8, 24), gold), [], [0, Math.PI / 2, 0]); for (let i = 0; i < 6; i++) put(w, mesh(cyl(0.07, 0.07, 3.2, 4), gold), [], [i / 6 * Math.PI, 0, 0]); return w; });
  put(g, mesh(rb(2.4, 0.4, 1.8, 0.1), tm(woodT(0x6a3a1a), 1, 1)), [0, 4.4, 3.6]); put(g, mesh(cyl(0.12, 0.12, 6, 6), gold), [0, 2.4, 5.6], [Math.PI / 2, 0, 0]);
  return { g, wheels, roll(d) { wheels.forEach(w => w.rotation.x = d / 1.6); body.rotation.z = Math.sin(d * 0.8) * 0.02; } }; }

export function fish47(S, { s = 1, name = 'fish' } = {}) { const g = new THREE.Group(); g.name = name; S.add(g); const k = G(g); k.scale.setScalar(s); const o = M(0xff7a1a, { roughness: 0.35, emissive: 0x3a1000 }), fin = std({ color: 0xffb05a, side: THREE.DoubleSide, roughness: 0.4, transparent: true, opacity: 0.85 });
  put(k, mesh(sph(1, 18, 14), o), []).scale.set(0.7, 0.9, 1.4); const tail = G(k, [0, 0, -1.3]); const ts = new THREE.Shape(); ts.moveTo(0, 0); ts.quadraticCurveTo(0.9, -1.4, 0.2, -1.6); ts.lineTo(0, -1.0); ts.lineTo(-0.2, -1.6); ts.quadraticCurveTo(-0.9, -1.4, 0, 0); put(tail, mesh(new THREE.ShapeGeometry(ts), fin), [], [Math.PI / 2, 0, Math.PI / 2]);
  put(k, mesh(new THREE.PlaneGeometry(0.6, 1.0), fin), [0, 0.9, -0.2], [0, Math.PI / 2, 0]); [-1, 1].forEach(sx => { put(k, mesh(sph(0.28, 10, 8), M(0xffffff, { roughness: 0.2 })), [sx * 0.45, 0.3, 0.9]); put(k, new THREE.Mesh(sph(0.15, 8, 6), basic(0x0a0806)), [sx * 0.55, 0.32, 1.02]); });
  put(k, mesh(new THREE.TorusGeometry(0.16, 0.06, 6, 12), M(0xd85a1a)), [0, -0.15, 1.35]);
  return { g, swim(t) { tail.rotation.y = Math.sin(t * 9) * 0.5; } }; }

export function box47(S, [w, h, d] = [2, 1.6, 1.6], { name = 'tvbox' } = {}) { const g = new THREE.Group(); g.name = name; S.add(g); const pr = std({ map: cardT(true), roughness: 0.95 }), pl = std({ map: cardT(false), roughness: 0.95 });
  const inner = put(g, mesh(bx(w, h, d), [pl, pl, M(0x3a2410), pl, pr, pr]), [0, h / 2, 0]); const fl = [];
  [[0, 1], [0, -1], [1, 1], [1, -1]].forEach(([zAxis, sg]) => { const f = G(g, zAxis ? [sg * w / 2, h, 0] : [0, h, sg * d / 2]); const len = zAxis ? w * 0.48 : d * 0.48;
    const pf = put(f, mesh(zAxis ? bx(len, Math.max(0.04, 0.03 * h), d * 0.98) : bx(w * 0.98, Math.max(0.04, 0.03 * h), len), pl), zAxis ? [-sg * len / 2, 0, 0] : [0, 0, -sg * len / 2]); f.userData = { zAxis, sg }; fl.push(f); });
  const o = { g, inner, flaps(k) { const th = k * Math.PI * 0.78; fl.forEach(f => { if (f.userData.zAxis) f.rotation.z = -f.userData.sg * th; else f.rotation.x = f.userData.sg * th; }); }, bulge(k) { inner.scale.set(1 + k * 0.08, 1 - k * 0.04, 1 + k * 0.08); } }; o.flaps(1); return o; }

export function hamster47(S) { const g = new THREE.Group(); g.name = 'hamster'; S.add(g); const fur = M(0xe8a85a, { roughness: 0.9 }), wh = M(0xfff4e4, { roughness: 0.9 }), pk = M(0xf4a0a8);
  const b = put(g, mesh(sph(0.42, 14, 10), fur), [0, 0.38, 0]); b.scale.set(1, 0.9, 1.1); put(g, mesh(sph(0.32, 12, 8), wh), [0, 0.3, 0.2]).scale.set(1, 0.9, 0.9); const cheeks = [-1, 1].map(sx => put(g, mesh(sph(0.17, 10, 8), wh), [sx * 0.26, 0.42, 0.3]));
  [-1, 1].forEach(sx => { put(g, mesh(sph(0.11, 8, 6), pk), [sx * 0.22, 0.75, 0.05]); put(g, new THREE.Mesh(sph(0.055, 8, 6), basic(0x0a0806)), [sx * 0.15, 0.55, 0.4]); put(g, mesh(sph(0.06, 6, 5), pk), [sx * 0.08, 0.28, 0.44]); }); put(g, mesh(sph(0.045, 6, 5), pk), [0, 0.45, 0.46]);
  return { g, chew(t) { cheeks.forEach((c, i) => c.scale.setScalar(1 + Math.abs(Math.sin(t * 12 + i)) * 0.25)); g.rotation.z = Math.sin(t * 3) * 0.05; } }; }
export function wand47(S) { const g = new THREE.Group(); S.add(g); put(g, mesh(cyl(0.05, 0.07, 1.8, 6), M(0xf4f0f8, { metalness: 0.3 })), [0, 0.9, 0]); const st = put(g, mesh(new THREE.OctahedronGeometry(0.22), std({ color: 0xfff4b0, emissive: 0xffd850, emissiveIntensity: 2.2 }), false), [0, 1.9, 0]);
  const l = new THREE.PointLight(0xffe090, 2, 6, 1.6); l.position.set(0, 1.9, 0); g.add(l); return { g, star: st, light: l, tip() { g.updateMatrixWorld(true); return st.getWorldPosition(new THREE.Vector3()); } }; }
export function sword47(S) { const g = new THREE.Group(); S.add(g); const st = M(0xd8dce8, { metalness: 0.9, roughness: 0.2 }); put(g, mesh(bx(0.3, 3.4, 0.08), st), [0, 2.2, 0]); put(g, mesh(new THREE.ConeGeometry(0.21, 0.5, 4), st), [0, 4.15, 0], [0, Math.PI / 4, 0]);
  put(g, mesh(bx(1.4, 0.2, 0.25), M(0xd8a83a, { metalness: 0.8, roughness: 0.3 })), [0, 0.5, 0]); put(g, mesh(cyl(0.1, 0.1, 0.8, 6), M(0x5a2a1a)), [0, 0.0, 0]); put(g, mesh(sph(0.16, 8, 6), M(0xd8a83a, { metalness: 0.8 })), [0, -0.45, 0]); return g; }
export function bday47(A, col = 0xf4c030) { const g = new THREE.Group(); const m = std({ color: col, roughness: 0.6, metalness: 0.2, side: THREE.DoubleSide }); const c = put(g, mesh(cyl(0.95, 0.95, 0.7, 10, true), m, false), [0, 0, 0]); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; put(g, mesh(new THREE.ConeGeometry(0.22, 0.45, 3), m, false), [Math.cos(a) * 0.93, 0.55, Math.sin(a) * 0.93]); }
  A.headMesh.add(g); g.position.set(0, 0.95, 0); return g; }
export function mug47(S, col = 0x3a8ad8) { const g = new THREE.Group(); S.add(g); put(g, mesh(cyl(0.25, 0.22, 0.6, 10), M(col)), [0, 0.3, 0]); put(g, mesh(new THREE.TorusGeometry(0.15, 0.05, 6, 10), M(col)), [0.28, 0.32, 0], [0, 0, Math.PI / 2]); return g; }
export function letters47(S) { const g = new THREE.Group(); S.add(g); for (let i = 0; i < 4; i++) put(g, mesh(bx(0.9, 0.05, 0.6), M([0xf4f0e8, 0xf4e0c0, 0xe8f0f4, 0xf4d8d8][i])), [0, i * 0.06, 0], [0, i * 0.3, 0]); return g; }
