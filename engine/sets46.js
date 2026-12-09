// Episode 046 kit — Gull Rock: a seaside town where you swap ages with your grandparent on your 13th birthday (first used in episode 046 "Gull Rock")
//
//   bay46(S, { time: 'day'|'golden'|'sunset'|'dusk', at: [x, z], area, sun })   ONE world (`B46` marks; set `cam.far = 2600`):
//       THE SEA: a moving water surface at y = B46.sea (-0.4) to the horizon, sun glitter on the water toward a low sun, swell.
//       THE COVE at x 0: shingle beach rising from the waterline (z ≈ -6) to the bathing huts (front z 29); `hy(x, z)` = beach height.
//         Lifeguard tower at B46.tower (13, 9) (seat y 6.4, red flag), the lifeguard's rowboat pulled up at B46.boat (-7, 1),
//         eight striped bathing huts, windbreaks, deckchairs, towels, rescue-ring post, sign GULL ROCK COVE, cliffs at x -58 / +62 with grass tops,
//         Grandma's white cottage on the west cliff top. THE RED BUOY at B46.buoy (3, -46). GULL ROCK at B46.rock (0, -96): a rock
//         island ~26 wide, flat top at y B46.top (5.2) (stand within r 5 of (0, -97)), a landing ledge at B46.ledge (0, 1.0, -86.5), an iron pole with a flag, gulls circling.
//       THE PROMENADE at x B46.prom (150): deck y B46.py (4) from z -2 to 12 (sea wall + white rail at z -1.6), road z 12..22, shop fronts at z 24
//         (SEA BREEZE CAFÉ, CHIPS, GIFTS, ARCADE, SKATE SHOP, BAKERY, ROCK SHOP, BOOKS); ice-cream kiosk at B46.kiosk, bus stop at B46.stop, bus on the road
//         (`env.bus(x)` moves it), skate funbox at B46.skate, benches at B46.bench[], lamp posts along z -0.6 every 14 from x 108. Beach below the wall at y 0.
//       Returns { update(t, cam), key(x, y, z, k, i, col), focus(x, z, y), sun, hy, bus(x), gulls }.
//   kitchen46(S, { time: 'morning'|'day' , photo: 0|1 })   Grandma Winnie's sea-view kitchen (`K46`): walls x ±8, back z -7, front z 14, ceiling 9;
//       big back window (x -3.2..3.2, y 2.6..7) onto the bay and Gull Rock; round table r 2 top 2.75 at (0, -0.5) with the birthday cake (13);
//       chairs at x ±3.4; photo wall on the left wall (x -7.9) with the OLD PHOTO at K46.photo (z -2.6, y 5.6) and, with photo: 1, the NEW PHOTO beside it (z 0.2);
//       side window in the right wall (z 2.4, sill y 2.4) `env.sash(k)` opens it; counter + kettle + teapot left of the window, fridge right, dresser on the left wall.
//   Props: boat46(S) rowboat (bow toward -z; `.g`, `.row(t, k)`, `.oars(k)`, seat top 1.0 at local (0, 1.0, 1.0) — a rower sits facing +z), buoy46(S) (`.g`, `.bob(t)`),
//       pearls46(A) pearl necklace on an avatar, cake46(S), photo46(S, 'old'|'new'), skateboard46(S) (`.g`), pigeon46(S) (`.g`, `.peck(t, k)`), cone46(S, n),
//       coffee46(S), phone46(S), ripple46(S) (`.at(x, z, t, k)`), splash46(S, n) (`(t, t0, [x, y, z], k)`).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { std, T } from './sets.js';
import { clouds, skySun } from './clouds.js';
import { bird } from './sets4.js';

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
const hx = (c) => '#' + new THREE.Color(c).getHexString();
const shade = (c, k) => '#' + new THREE.Color(c).multiplyScalar(k).getHexString();
const SANS = '"Inter", "Helvetica Neue", Arial, sans-serif';
const tm = (t, rx, ry, o = {}) => { const c = t.clone(); c.repeat.set(rx, ry); c.needsUpdate = true; return std({ map: c, roughness: 0.92, ...o }); };
const cl01 = x => Math.max(0, Math.min(1, x));

export const B46 = { sea: -0.4, tower: [13, 9], boat: [-7, 1], buoy: [3, -46], rock: [0, -96], top: 5.2, ledge: [0, 1.0, -86.5], prom: 150, py: 4,
  kiosk: [168, 5], stop: [186, 15.5], skate: [124, 5], bench: [[140, 1.2], [156, 1.2], [176, 1.2]], cafe: [140, 24], hut: 29 };
export const K46 = { table: [0, -0.5], top: 2.75, seat: 1.7, photo: [-7.6, 5.6, -2.6], photo2: [-7.6, 5.6, 0.2], sash: [7.9, 2.4] };

// ---------- textures ----------
export const label46 = (lines, { bg = '#f2ead8', fg = '#1e1e24', w = 512, h = 256, frame = null, pad = 0.8, font = 800, serif = false, alpha = false } = {}) => ctex(w, h, (c) => { if (!alpha) { c.fillStyle = bg; c.fillRect(0, 0, w, h); noiseFill(c, w, h, 0.04, 800, rnd(lines.join('').length + 7)); }
  if (frame) { c.strokeStyle = frame; c.lineWidth = Math.max(4, h * 0.04); c.strokeRect(c.lineWidth, c.lineWidth, w - 2 * c.lineWidth, h - 2 * c.lineWidth); }
  const n = lines.length, lh = h * pad / n; c.textAlign = 'center'; c.textBaseline = 'middle'; lines.forEach((s, i) => { let fs = lh * 0.86; c.font = `${font} ${fs}px ${serif ? 'Georgia, serif' : SANS}`; const tw = c.measureText(s).width; if (tw > w * 0.88) { fs *= w * 0.88 / tw; c.font = `${font} ${fs}px ${serif ? 'Georgia, serif' : SANS}`; } c.fillStyle = Array.isArray(fg) ? fg[i % fg.length] : fg; c.fillText(s, w / 2, h * (1 - pad) / 2 + lh * (i + 0.5)); }); });
const board = (g, lines, [w, h], pos, ry = 0, o = {}) => { const side = M(o.side || 0x4a3420); const tx = label46(lines, { w: 512, h: Math.max(64, Math.round(512 * h / w)), ...o }); const f = std({ map: tx, roughness: 0.8, ...(o.glow ? { emissive: 0xffffff, emissiveMap: tx, emissiveIntensity: o.glow } : {}) });
  return put(g, mesh(bx(w, h, o.d || 0.2), [side, side, side, side, f, o.back ? f : side]), pos, [0, ry * D, 0]); };
const shingleT = () => once('shingle46', () => ctex(512, 512, (c, w, h) => { const R = rnd(46); c.fillStyle = '#8a8276'; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) { const x = R() * w, y = R() * h, r = 3 + R() * 9, k = R(); c.fillStyle = shade([0xc8bca8, 0xa89c8c, 0x8e8a84, 0xd8ccb4, 0x7a7068, 0xb8a894][Math.floor(k * 6)], 0.85 + R() * 0.3); c.beginPath(); c.ellipse(x, y, r, r * (0.6 + R() * 0.3), R() * 3, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,250,240,0.22)'; c.beginPath(); c.ellipse(x - r * 0.25, y - r * 0.25, r * 0.4, r * 0.25, 0, 0, 7); c.fill(); } noiseFill(c, w, h, 0.06, 3000, R); }));
const sandT = () => once('sand46', () => ctex(512, 512, (c, w, h) => { const R = rnd(4); c.fillStyle = '#d8c094'; c.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${R() < 0.5 ? '120,90,50' : '255,245,220'},${R() * 0.18})`; c.fillRect(R() * w, R() * h, 2, 2); }
  for (let i = 0; i < 30; i++) { c.strokeStyle = 'rgba(150,120,80,0.12)'; c.lineWidth = 3; c.beginPath(); const y = R() * h; c.moveTo(0, y); c.bezierCurveTo(w * 0.3, y + 10, w * 0.6, y - 10, w, y + 4); c.stroke(); } }));
const rockT = () => once('rock46', () => ctex(512, 512, (c, w, h) => { const R = rnd(11); c.fillStyle = '#6e6a66'; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 400; i++) { c.fillStyle = shade([0x8a847c, 0x5a5652, 0x7a746c, 0x9a9288][Math.floor(R() * 4)], 0.9 + R() * 0.2); c.beginPath(); const x = R() * w, y = R() * h; c.moveTo(x, y); for (let k = 0; k < 5; k++) c.lineTo(x + R() * 60 - 30, y + R() * 50 - 25); c.fill(); }
  for (let i = 0; i < 70; i++) { c.strokeStyle = `rgba(30,25,20,${0.25 + R() * 0.3})`; c.lineWidth = 1 + R() * 3; c.beginPath(); let x = R() * w, y = R() * h; c.moveTo(x, y); for (let k = 0; k < 4; k++) { x += R() * 40 - 20; y += R() * 40; c.lineTo(x, y); } c.stroke(); } noiseFill(c, w, h, 0.1, 6000, R); }));
const guanoT = () => once('guano46', () => ctex(512, 512, (c, w, h) => { const R = rnd(12); c.drawImage(rockT().image, 0, 0); for (let i = 0; i < 140; i++) { c.fillStyle = `rgba(245,242,230,${0.35 + R() * 0.5})`; const x = R() * w, y = R() * h * 0.6; c.beginPath(); c.ellipse(x, y, 3 + R() * 18, 2 + R() * 6, 0, 0, 7); c.fill(); c.fillRect(x - 1, y, 2 + R() * 2, 10 + R() * 40); } }));
const grassT = () => once('grass46', () => ctex(512, 512, (c, w, h) => { const R = rnd(9); c.fillStyle = '#6a9a46'; c.fillRect(0, 0, w, h); for (let i = 0; i < 6000; i++) { c.strokeStyle = `rgba(${R() < 0.5 ? '40,80,24' : '160,200,90'},${0.2 + R() * 0.3})`; c.lineWidth = 1.5; const x = R() * w, y = R() * h; c.beginPath(); c.moveTo(x, y); c.lineTo(x + R() * 4 - 2, y - 4 - R() * 6); c.stroke(); } }));
const plankT = (col = 0xb89a72) => once('plank46' + col, () => ctex(256, 256, (c, w, h) => { const R = rnd(col % 97); c.fillStyle = hx(col); c.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { c.strokeStyle = `rgba(${R() < 0.5 ? '50,30,10' : '255,235,200'},${0.05 + R() * 0.12})`; c.lineWidth = 1 + R() * 2; const y = R() * h; c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(w * 0.3, y + R() * 8 - 4, w * 0.7, y + R() * 8 - 4, w, y); c.stroke(); } for (let y = 0; y < h; y += 42) { c.fillStyle = 'rgba(40,25,10,0.4)'; c.fillRect(0, y, w, 3); } }));
const slabT = () => once('slab46', () => ctex(256, 256, (c, w, h) => { const R = rnd(5); c.fillStyle = '#b8ab98'; c.fillRect(0, 0, w, h); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { c.fillStyle = shade([0xd8ccb6, 0xc8a888, 0xd0c4ae][(i + j) % 3], 0.9 + R() * 0.14); c.fillRect(i * 64 + 2, j * 64 + 2, 60, 60); } noiseFill(c, w, h, 0.07, 3000, R); }));
const roadT = () => once('road46', () => ctex(512, 256, (c, w, h) => { const R = rnd(3); c.fillStyle = '#545058'; c.fillRect(0, 0, w, h); noiseFill(c, w, h, 0.1, 6000, R); c.fillStyle = '#f0e8d0'; for (let x = 20; x < w; x += 128) c.fillRect(x, h / 2 - 4, 70, 8); }));
const stripeT = (a, b, n = 8) => once(`str46${a}${b}${n}`, () => ctex(256, 256, (c, w, h) => { for (let i = 0; i < n; i++) { c.fillStyle = hx(i % 2 ? b : a); c.fillRect(i * w / n, 0, w / n + 1, h); } noiseFill(c, w, h, 0.05, 1500, rnd(a % 31)); for (let y = 0; y < h; y += 32) { c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(0, y, w, 2); } }));
const plasterT = (col) => once('pl46' + col, () => ctex(256, 256, (c, w, h) => { const R = rnd(col % 53); c.fillStyle = hx(col); c.fillRect(0, 0, w, h); noiseFill(c, w, h, 0.06, 3000, R); for (let i = 0; i < 8; i++) { c.fillStyle = `rgba(0,0,0,${0.02 + R() * 0.03})`; c.fillRect(R() * w, R() * h, 30 + R() * 60, 2); } }));
const frontT = (col, floors, seed) => once(`fr46${col}${floors}${seed}`, () => ctex(512, 512, (c, w, h) => { const R = rnd(seed + 3); c.fillStyle = hx(col); c.fillRect(0, 0, w, h); noiseFill(c, w, h, 0.06, 4000, R);
  const fh = h / floors; for (let f = 1; f < floors; f++) for (let i = 0; i < 3; i++) { const x = 40 + i * 150, y = h - (f + 1) * fh + fh * 0.22; c.fillStyle = '#f4f0e8'; c.fillRect(x - 8, y - 8, 112, fh * 0.62 + 16); c.fillStyle = R() < 0.3 ? '#ffd890' : '#4a6a8a'; c.fillRect(x, y, 96, fh * 0.62); c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(x + 6, y + 6, 22, fh * 0.62 - 12); c.fillStyle = '#f4f0e8'; c.fillRect(x + 45, y, 6, fh * 0.62); c.fillRect(x, y + fh * 0.3, 96, 5); }
  c.fillStyle = shade(col, 0.75); c.fillRect(0, h - fh - 8, w, 10); }));
const tileT = () => once('tile46', () => ctex(256, 256, (c, w, h) => { const R = rnd(8); for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { c.fillStyle = (i + j) % 2 ? '#e8eef2' : '#3a6a9a'; c.fillRect(i * 32, j * 32, 32, 32); } c.strokeStyle = 'rgba(255,255,255,0.5)'; for (let i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(i * 32, 0); c.lineTo(i * 32, h); c.moveTo(0, i * 32); c.lineTo(w, i * 32); c.stroke(); } noiseFill(c, w, h, 0.05, 1200, R); }));
const wallTileT = () => once('wtile46', () => ctex(256, 256, (c, w, h) => { const R = rnd(18); c.fillStyle = '#dfe8ee'; c.fillRect(0, 0, w, h); for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { c.fillStyle = shade(R() < 0.18 ? 0x5a8ac0 : 0xf2f6f8, 0.94 + R() * 0.08); c.fillRect(i * 32 + 1, j * 32 + 1, 30, 30); if (R() < 0.18) { c.strokeStyle = '#2a5a9a'; c.lineWidth = 2; c.beginPath(); c.arc(i * 32 + 16, j * 32 + 16, 8, 0, 7); c.stroke(); } } }));
const waterN = () => once('waterN46', () => { const w = 256, h = 256, c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); const img = x.createImageData(w, h); const R = rnd(77);
  const waves = [...Array(14)].map(() => [R() * 6.28, (1 + Math.floor(R() * 4)) * (R() < 0.5 ? 1 : -1), (1 + Math.floor(R() * 4)) * (R() < 0.5 ? 1 : -1), 0.4 + R()]);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let dx = 0, dy = 0; for (const [p, a, b, k] of waves) { const ph = (a * i / w + b * j / h) * 6.283 + p; const cc = Math.cos(ph) * k; dx += cc * a; dy += cc * b; }
    const n = new THREE.Vector3(-dx * 0.06, -dy * 0.06, 1).normalize(); const o = (j * w + i) * 4; img.data[o] = (n.x * 0.5 + 0.5) * 255; img.data[o + 1] = (n.y * 0.5 + 0.5) * 255; img.data[o + 2] = (n.z * 0.5 + 0.5) * 255; img.data[o + 3] = 255; }
  x.putImageData(img, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; });
const glitterT = () => once('glit46', () => ctex(256, 1024, (c, w, h) => { const R = rnd(99); for (let i = 0; i < 2600; i++) { const y = R() * h, x = w / 2 + (R() - 0.5) * w * (0.25 + 0.75 * y / h); const a = (0.25 + R() * 0.75) * (1 - Math.abs(x - w / 2) / (w / 2)); c.fillStyle = `rgba(255,${210 + R() * 45},${150 + R() * 80},${a})`; c.fillRect(x, y, 2 + R() * 6, 1 + R() * 2); } }));

// ---------- light rig ----------
function rig46(S, time, { sun: sdir, area = 44, fog } = {}) { const dusk = time === 'dusk', sunset = time === 'sunset', golden = time === 'golden', day = time === 'day';
  S.background = dusk ? T.sky('#24306e', '#ff8a62') : sunset ? T.sky('#3a3c88', '#ff8a4a') : golden ? T.sky('#3f66b8', '#ffc078') : T.sky('#3c78d0', '#d8e8f6');
  const sd = sdir || (dusk ? [30, -2, -400] : sunset ? [60, 14, -420] : golden ? [-260, 90, -300] : [-120, 220, 160]);
  clouds(S, { sunDir: sd, z: [-360, -700], y: [40, 200], x: 700, size: 3.6, tint: dusk ? 0xff9a98 : sunset ? 0xffa070 : golden ? 0xffd0a0 : 0xffffff, n: 16 });
  if (!dusk) skySun(S, sd, { color: sunset ? 0xff9050 : golden ? 0xffd890 : 0xfff6e6, size: sunset ? 150 : day ? 80 : 110, glow: sunset ? 1.5 : day ? 0.9 : 1.2, dist: 700 });
  const fg = fog || [90, 1300]; S.fog = new THREE.Fog(dusk ? 0x9a6a88 : sunset ? 0xe08a70 : golden ? 0xe8c0a0 : 0xd8e6f2, fg[0], fg[1]);
  S.add(new THREE.HemisphereLight(dusk ? 0x8a88d8 : sunset ? 0x9a98e0 : 0xbcd4ff, 0x8a6a48, dusk ? 0.75 : sunset ? 0.62 : golden ? 0.72 : 0.95));
  const sun = new THREE.DirectionalLight(dusk ? 0xff8a68 : sunset ? 0xff8a48 : golden ? 0xffb878 : 0xfff0dc, dusk ? 1.2 : sunset ? 3.4 : golden ? 3.6 : 3.3); const dir = new THREE.Vector3(sd[0], Math.max(sd[1], 6), sd[2]).normalize().multiplyScalar(220);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.04; sun.shadow.radius = 4; Object.assign(sun.shadow.camera, { left: -area, right: area, top: area, bottom: -area, near: 0.5, far: 600 }); S.add(sun); S.add(sun.target);
  const front = new THREE.DirectionalLight(dusk ? 0xc8b0e0 : sunset ? 0xffc0a0 : 0xffe8d0, dusk ? 0.75 : sunset ? 0.95 : 0.8); S.add(front); S.add(front.target);
  const focus = (x, z, y = 0) => { sun.target.position.set(x, y, z); sun.position.set(x + dir.x, y + dir.y, z + dir.z); front.target.position.set(x, y, z); front.position.set(x - 6, y + 10, z + 18); };
  const keys = []; const key = (x, y, z, k = 1, i = 0, col = 0xffe2c0) => { if (!keys[i]) { keys[i] = new THREE.PointLight(col, 0, 40, 1.5); S.add(keys[i]); } keys[i].color.setHex(col); keys[i].position.set(x, y, z); keys[i].intensity = (dusk ? 14 : 9) * k; return keys[i]; };
  return { dusk, sunset, golden, day, sun, front, key, focus, sd }; }

// beach height (cove): rises from the sea to the huts
export const hy46 = (x, z) => { const ax = Math.abs(x); const base = z < -6 ? -0.4 - (-6 - z) * 0.08 : -0.4 + (z + 6) * 0.075; return Math.min(base, 3.0) + (ax > 40 ? (ax - 40) * 0.25 : 0); };

// ---------- props ----------
export function pearls46(A, n = 15) { const g = new THREE.Group(); const m = std({ color: 0xf6f0e6, roughness: 0.25, metalness: 0.15, emissive: 0x302820, emissiveIntensity: 0.4 });
  for (let i = 0; i < n; i++) { const a = -0.15 + (i / (n - 1)) * (Math.PI + 0.3); const p = mesh(sph(0.075, 10, 8), m, false); p.position.set(Math.cos(a) * 0.62, 1.92 - Math.sin(a) * 0.32, 0.5 + Math.sin(a) * 0.06); g.add(p); }
  A.body.add(g); return g; }
export function cake46(S) { const g = new THREE.Group(); S.add(g); put(g, mesh(cyl(1.05, 1.05, 0.08, 28), M(0xf2f2f2, { roughness: 0.3 })), [0, 0.04, 0]);
  put(g, mesh(cyl(0.8, 0.82, 0.7, 28), M(0xf4c8d8, { roughness: 0.6 })), [0, 0.43, 0]); put(g, mesh(cyl(0.83, 0.83, 0.12, 28), M(0xfaf4f0, { roughness: 0.5 })), [0, 0.76, 0]);
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; put(g, mesh(sph(0.09, 8, 6), M(i % 2 ? 0x7ad8c8 : 0xffd06a, { roughness: 0.5 })), [Math.cos(a) * 0.72, 0.84, Math.sin(a) * 0.72]); }
  const flames = []; [[-0.18, '1'], [0.18, '3']].forEach(([x, s]) => { const tx = label46([s], { alpha: true, fg: '#4ab8f0', w: 128, h: 128, font: 900 }); const c = put(g, mesh(new THREE.PlaneGeometry(0.42, 0.42), std({ map: tx, transparent: true, side: THREE.DoubleSide, roughness: 0.5 }), false), [x, 1.08, 0.1]);
    const f = put(g, mesh(sph(0.06, 8, 6), basic(0xffd890)), [x, 1.36, 0.1]); f.scale.set(1, 1.8, 1); flames.push(f); });
  const L = new THREE.PointLight(0xffb060, 1.2, 6, 2); L.position.set(0, 1.6, 0.4); g.add(L); g.userData.flames = flames; g.userData.flicker = (t) => { flames.forEach((f, i) => f.scale.set(1, 1.6 + Math.sin(t * 17 + i) * 0.3, 1)); L.intensity = 1.1 + Math.sin(t * 13) * 0.2; }; return g; }
// the photo: 'old' = sepia snapshot of a girl on the beach pointing out at Gull Rock; 'new' = colour photo of the two of them on top of the rock at sunset
export function photo46(S, kind = 'old', { w = 1.9, h = 1.45 } = {}) { const g = new THREE.Group(); S.add(g); const old = kind === 'old';
  const tx = ctex(512, 400, (c, W, H) => { const sky = c.createLinearGradient(0, 0, 0, H * 0.55); if (old) { sky.addColorStop(0, '#d8c8a0'); sky.addColorStop(1, '#efe0c0'); } else { sky.addColorStop(0, '#4a4a9a'); sky.addColorStop(1, '#ff9a5a'); } c.fillStyle = sky; c.fillRect(0, 0, W, H * 0.6);
    c.fillStyle = old ? '#a8987a' : '#2a4a7a'; c.fillRect(0, H * 0.55, W, H * 0.45); if (!old) { c.fillStyle = '#ffd080'; c.beginPath(); c.arc(W * 0.8, H * 0.5, 28, 0, 7); c.fill(); c.fillStyle = 'rgba(255,200,120,0.6)'; for (let i = 0; i < 40; i++) c.fillRect(W * 0.7 + Math.random() * 70, H * 0.56 + i * 4, 20 + Math.random() * 30, 2); }
    // the rock
    c.fillStyle = old ? '#6a5e4c' : '#2a2430'; c.beginPath(); if (old) { c.moveTo(W * 0.6, H * 0.56); c.lineTo(W * 0.66, H * 0.47); c.lineTo(W * 0.74, H * 0.45); c.lineTo(W * 0.8, H * 0.5); c.lineTo(W * 0.84, H * 0.56); } else { c.moveTo(W * 0.05, H * 1); c.lineTo(W * 0.12, H * 0.66); c.lineTo(W * 0.5, H * 0.62); c.lineTo(W * 0.86, H * 0.68); c.lineTo(W * 0.95, H); } c.fill();
    if (old) { c.fillStyle = '#c0b090'; c.fillRect(0, H * 0.78, W, H * 0.22); // shingle
      c.fillStyle = '#3a2e22'; c.fillRect(W * 0.26, H * 0.46, 26, 60); c.beginPath(); c.arc(W * 0.26 + 13, H * 0.42, 16, 0, 7); c.fill(); c.fillRect(W * 0.26 + 20, H * 0.48, 60, 8); c.fillRect(W * 0.26 + 2, H * 0.6, 9, 40); c.fillRect(W * 0.26 + 15, H * 0.6, 9, 40); }
    else { for (const [x, s, col] of [[0.38, 1, '#2a2018'], [0.56, 1.05, '#2a2018']]) { c.fillStyle = col; c.fillRect(W * x, H * 0.36, 30 * s, 62 * s); c.beginPath(); c.arc(W * x + 15 * s, H * 0.31, 18 * s, 0, 7); c.fill(); } c.fillRect(W * 0.38 + 28, H * 0.42, W * 0.56 - W * 0.38 - 26, 8); }
    if (old) { const g2 = c.createRadialGradient(W / 2, H / 2, H * 0.2, W / 2, H / 2, H * 0.75); g2.addColorStop(0, 'rgba(0,0,0,0)'); g2.addColorStop(1, 'rgba(80,50,20,0.45)'); c.fillStyle = g2; c.fillRect(0, 0, W, H); noiseFill(c, W, H, 0.12, 4000, rnd(2)); }
    c.strokeStyle = '#f6f0e0'; c.lineWidth = 26; c.strokeRect(0, 0, W, H); });
  put(g, mesh(rb(w + 0.3, h + 0.3, 0.12, 0.04), M(old ? 0x6a4a2a : 0x2a6a8a, { roughness: 0.5 })), [0, 0, -0.03]);
  put(g, mesh(new THREE.PlaneGeometry(w, h), std({ map: tx, roughness: 0.5, emissive: 0xffffff, emissiveMap: tx, emissiveIntensity: 0.12 }), false), [0, 0, 0.04]); return g; }
// rowboat: bow toward -z, transom at +z. The rower sits on the middle thwart facing +z (rowing backwards, like real rowers) at local (0, 1.0, 1.0).
export function boat46(S, { col = 0xe8e2d4, stripe = 0xd8402a } = {}) { const g = new THREE.Group(); S.add(g); const hull = M(col, { roughness: 0.6 }), wood = tm(plankT(0xa8845a), 1, 1), st = M(stripe, { roughness: 0.6 });
  const shape = new THREE.Shape(); shape.moveTo(0, -4.6); shape.quadraticCurveTo(1.9, -2.6, 1.9, 0.6); shape.lineTo(1.6, 3.8); shape.lineTo(-1.6, 3.8); shape.lineTo(-1.9, 0.6); shape.quadraticCurveTo(-1.9, -2.6, 0, -4.6);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 1.4, bevelEnabled: true, bevelThickness: 0.2, bevelSize: 0.2, bevelSegments: 2, curveSegments: 16 }); geo.rotateX(Math.PI / 2); geo.translate(0, 1.4, 0);
  const h = put(g, mesh(geo, hull), [0, -0.1, 0]); h.scale.set(1, 1, 1);
  const inner = new THREE.ExtrudeGeometry(shape, { depth: 1.2, bevelEnabled: false, curveSegments: 16 }); inner.rotateX(Math.PI / 2); inner.translate(0, 1.42, 0); const ins = put(g, mesh(inner, wood), [0, 0.05, 0]); ins.scale.set(0.88, 1, 0.92);
  put(g, mesh(new THREE.TorusGeometry(1, 0.001, 2, 3), st), [0, 0, 0]);
  const band = put(g, mesh(bx(4.05, 0.22, 6.6), st), [0, 1.0, 0.4]); band.scale.set(0.98, 1, 1); band.visible = false;
  for (const z of [-1.8, 1.0, 3.2]) put(g, mesh(bx(3.3, 0.18, 0.9), wood), [0, 1.0, z]);
  const oars = [-1, 1].map(s => { const p = G(g, [s * 1.95, 1.45, 1.4]); put(p, mesh(cyl(0.07, 0.07, 0.25, 8), M(0x6a6a70, { metalness: 0.6, roughness: 0.4 })), [0, -0.12, 0]); const sh = G(p); put(sh, mesh(cyl(0.08, 0.08, 6.2, 8), M(0xc8a070)), [s * 2.3, 0, 0], [0, 0, Math.PI / 2]); put(sh, mesh(bx(1.4, 0.08, 0.55), M(0xd8402a)), [s * 5.2, 0, 0]); sh.rotation.z = -s * 14 * D; return { p, sh, s }; });
  const name = put(g, mesh(new THREE.PlaneGeometry(1.6, 0.4), std({ map: label46(['RESCUE 2'], { alpha: true, fg: '#c82a20', font: 900 }), transparent: true, roughness: 0.6 }), false), [0, 1.05, 3.92]);
  g.userData.oars = oars;
  const B = { g, oars };
  // k 0..1 = phase of the stroke (or call row(t) for a continuous stroke); amp 0..1
  B.oarPose = (ph, amp = 1) => { oars.forEach(({ sh, s }) => { const a = Math.sin(ph * 6.283); sh.rotation.y = -s * a * 32 * D * amp; sh.rotation.z = -s * (14 + (Math.cos(ph * 6.283) > 0 ? 9 : -5) * amp) * D; }); };
  B.row = (t, k = 1, speed = 0.9) => B.oarPose(t * speed, k);
  B.handle = (s) => { const o = oars[s > 0 ? 1 : 0]; o.sh.updateMatrixWorld(true); return new THREE.Vector3(-s * 0.9, 0, 0).applyMatrix4(o.sh.matrixWorld); };
  return B; }
export function buoy46(S) { const g = new THREE.Group(); S.add(g); const red = M(0xd8281e, { roughness: 0.45 });
  put(g, mesh(sph(1.4, 24, 18), red), [0, 0.2, 0]).scale.set(1, 0.8, 1); put(g, mesh(cyl(1.42, 1.42, 0.3, 24), M(0xf2f2f2, { roughness: 0.5 })), [0, 0.5, 0]);
  put(g, mesh(cyl(0.12, 0.12, 2.4, 8), M(0x2a2a2a)), [0, 1.9, 0]); const top = put(g, mesh(sph(0.32, 12, 8), M(0xffd040, { emissive: 0xffb020, emissiveIntensity: 0.6 })), [0, 3.1, 0]);
  const B = { g, top }; B.bob = (t, y0 = B46.sea) => { g.position.y = y0 - 0.2 + Math.sin(t * 1.4) * 0.22; g.rotation.z = Math.sin(t * 1.1) * 0.08; g.rotation.x = Math.sin(t * 0.9 + 1) * 0.06; }; return B; }
export function skateboard46(S) { const g = new THREE.Group(); S.add(g); put(g, mesh(rb(0.9, 0.08, 2.8, 0.04), M(0x2a8ad8, { roughness: 0.5 })), [0, 0.32, 0]);
  for (const z of [-0.95, 0.95]) { put(g, mesh(bx(0.7, 0.1, 0.2), M(0xb8b8c0, { metalness: 0.6 })), [0, 0.22, z]); for (const x of [-0.38, 0.38]) put(g, mesh(cyl(0.12, 0.12, 0.12, 12), M(0xffe070)), [x, 0.12, z], [0, 0, Math.PI / 2]); } return { g }; }
export function pigeon46(S, col = 0x8a8c98) { const g = new THREE.Group(); S.add(g); const m = M(col, { roughness: 0.7 });
  const b = put(g, mesh(sph(0.32, 14, 10), m), [0, 0.38, 0]); b.scale.set(0.85, 0.8, 1.25); const head = G(g, [0, 0.62, 0.3]); put(head, mesh(sph(0.17, 12, 8), M(0x6a6c7a)), [0, 0, 0]); put(head, mesh(sph(0.12, 10, 8), M(0x5a8a7a, { roughness: 0.4 })), [0, -0.12, 0.02]);
  put(head, mesh(new THREE.ConeGeometry(0.05, 0.16, 6), M(0xe8a860)), [0, -0.02, 0.2], [Math.PI / 2, 0, 0]); for (const s of [-1, 1]) put(head, mesh(sph(0.035, 6, 4), basic(0xd84a20)), [s * 0.09, 0.04, 0.12]);
  put(g, mesh(bx(0.25, 0.05, 0.5), M(0x5a5c68)), [0, 0.4, -0.45], [0.3, 0, 0]); for (const s of [-1, 1]) put(g, mesh(cyl(0.03, 0.03, 0.22, 5), M(0xd87a6a)), [s * 0.1, 0.1, 0]);
  const P = { g, head }; P.peck = (t, k = 1, seed = 0) => { const u = (t * 1.3 + seed) % 1; head.rotation.x = (u < 0.25 ? Math.sin(u / 0.25 * Math.PI) * 1.0 : 0) * k; g.position.y += 0; }; return P; }
export function cone46(S, n = 1) { const g = new THREE.Group(); S.add(g); put(g, mesh(new THREE.ConeGeometry(0.28, 0.9, 12), M(0xd8a058, { roughness: 0.8 })), [0, -0.45, 0], [Math.PI, 0, 0]);
  [0xf6e8d8, 0xf4a0b8, 0x8a5a3a].slice(0, n).forEach((c, i) => put(g, mesh(sph(0.3, 12, 10), M(c, { roughness: 0.6 })), [0, 0.12 + i * 0.36, 0])); return g; }
export function coffee46(S) { const g = new THREE.Group(); S.add(g); put(g, mesh(cyl(0.22, 0.17, 0.55, 14), M(0xf2ece0)), [0, 0.27, 0]); put(g, mesh(cyl(0.24, 0.24, 0.08, 14), M(0x3a2a22)), [0, 0.58, 0]); put(g, mesh(cyl(0.225, 0.2, 0.2, 14), M(0x8a5a3a)), [0, 0.3, 0]); return g; }
export function phone46(S, glow = true) { const g = new THREE.Group(); S.add(g); put(g, mesh(rb(0.36, 0.7, 0.06, 0.05), M(0x1c1c22, { roughness: 0.3 })), [0, 0, 0]); if (glow) put(g, mesh(new THREE.PlaneGeometry(0.3, 0.6), basic(0x9ad8ff)), [0, 0, 0.035]); return g; }
export function ripple46(S, n = 3, col = 0xffffff) { const rings = [...Array(n)].map(() => { const r = mesh(new THREE.RingGeometry(0.96, 1.04, 40), basic(col, { transparent: true, opacity: 0.3, depthWrite: false }), false); r.rotation.x = -Math.PI / 2; S.add(r); return r; });
  return { at: (x, z, t, k = 1, y = B46.sea + 0.04) => rings.forEach((r, i) => { const u = ((t * 0.7 + i / n) % 1); r.position.set(x, y, z); r.scale.setScalar(0.8 + u * 3.2); r.material.opacity = (1 - u) * 0.28 * k; r.visible = k > 0.01; }) }; }
export function splash46(S, n = 24, col = 0xeaf6ff) { const ps = [...Array(n)].map(() => { const o = mesh(sph(0.12, 6, 4), basic(col, { transparent: true, opacity: 0.85 }), false); o.visible = false; S.add(o); return o; });
  return (t, t0, [x, y, z], k = 1) => ps.forEach((o, i) => { const u = t - t0; o.visible = u >= 0 && u < 0.9; if (!o.visible) return; const a = i * 2.39, sp = (1.5 + (i * 0.37 % 1) * 3) * k; o.position.set(x + Math.cos(a) * sp * u, y + (4 + (i % 5)) * k * u - 9.8 * u * u, z + Math.sin(a) * sp * u); o.scale.setScalar((1 - u) * (0.7 + (i % 3) * 0.3) * k); }); }
// a little seaside bus (faces +x)
function bus46(S) { const g = new THREE.Group(); S.add(g); const body = M(0x2a9a8a, { roughness: 0.45 }), cream = M(0xf2ead2, { roughness: 0.5 }), glass = std({ color: 0x2a3a4a, roughness: 0.1, metalness: 0.4 });
  put(g, mesh(rb(16, 4.6, 5, 0.6), body), [0, 3.1, 0]); put(g, mesh(rb(16.05, 1.2, 5.05, 0.3), cream), [0, 4.2, 0]); for (let i = 0; i < 6; i++) put(g, mesh(bx(1.9, 1.5, 5.1), glass), [-6 + i * 2.3, 4.25, 0]); put(g, mesh(bx(0.2, 1.9, 4.2), glass), [8.0, 3.9, 0]);
  put(g, mesh(new THREE.PlaneGeometry(4, 0.7), std({ map: label46(['GULL ROCK COVE'], { bg: '#1c1c20', fg: '#ffb030', font: 900 }), emissive: 0xffffff, emissiveIntensity: 0.4, emissiveMap: label46(['GULL ROCK COVE'], { bg: '#1c1c20', fg: '#ffb030', font: 900 }) }), false), [8.12, 5.15, 0], [0, Math.PI / 2, 0]);
  for (const x of [-5, 5]) for (const z of [-2.5, 2.5]) put(g, mesh(cyl(1.0, 1.0, 0.7, 18), M(0x1c1c20, { roughness: 0.9 })), [x, 1.0, z], [Math.PI / 2, 0, 0]); return g; }
function hut(g, x, z, col, ry = 0) { const h = G(g, [x, 0, z], ry); const st = tm(stripeT(col, 0xf6f2ea, 8), 1, 1), wh = M(0xf6f2ea, { roughness: 0.6 }), roof = M(shade(col, 0.6) && col, { roughness: 0.7 });
  for (const sx of [-1.7, 1.7]) put(h, mesh(bx(0.3, 1.1, 0.3), M(0x6a5040)), [sx, 0.55, 0]); put(h, mesh(bx(4.2, 0.25, 4.4), tm(plankT(0xc8b090), 2, 1)), [0, 1.2, 0.2]);
  put(h, mesh(bx(4, 4.2, 3.8), st), [0, 3.4, 0]); const r1 = put(h, mesh(bx(2.5, 0.2, 4.3), M(0xf6f2ea)), [-1.0, 5.9, 0], [0, 0, 0.6]); const r2 = put(h, mesh(bx(2.5, 0.2, 4.3), M(0xf6f2ea)), [1.0, 5.9, 0], [0, 0, -0.6]);
  put(h, mesh(bx(1.6, 3.0, 0.1), M(col, { roughness: 0.6 })), [0, 3.0, 1.92]); put(h, mesh(sph(0.1, 8, 6), M(0xd8b048, { metalness: 0.7 })), [0.55, 3.0, 1.99]); put(h, mesh(new THREE.CircleGeometry(0.5, 20), basic(0xffd890)), [0, 4.7, 1.93]);
  const tri = new THREE.Shape(); tri.moveTo(-2, 0); tri.lineTo(0, 1.2); tri.lineTo(2, 0); const gab = put(h, mesh(new THREE.ShapeGeometry(tri), wh, false), [0, 5.5, 1.91]); return h; }
function lamp(g, x, z, y = 0, col = 0x2a6a6a) { const l = G(g, [x, y, z]); const m = M(col, { metalness: 0.4, roughness: 0.5 }); put(l, mesh(cyl(0.3, 0.42, 0.8, 10), m), [0, 0.4, 0]); put(l, mesh(cyl(0.13, 0.17, 8.5, 10), m), [0, 4.6, 0]); put(l, mesh(bx(1.8, 0.14, 0.14), m), [0, 8.6, 0]);
  for (const s of [-1, 1]) { put(l, mesh(cyl(0.34, 0.2, 0.9, 10), M(0xfff2d0, { emissive: 0xffd890, emissiveIntensity: 0.25 })), [s * 0.85, 8.0, 0]); put(l, mesh(new THREE.ConeGeometry(0.5, 0.45, 10), m), [s * 0.85, 8.6, 0]); } return l; }
function bench(g, x, z, y = 0, ry = 0) { const b = G(g, [x, y, z], ry); const w = tm(plankT(0x9a6a3a), 1, 1), ir = M(0x1e3a3a, { metalness: 0.5, roughness: 0.5 }); put(b, mesh(bx(4.6, 0.18, 1.3), w), [0, 1.55, 0]); put(b, mesh(bx(4.6, 1.0, 0.14), w), [0, 2.35, -0.66], [-0.15, 0, 0]);
  for (const s of [-2.0, 2.0]) { put(b, mesh(bx(0.16, 1.5, 1.4), ir), [s, 0.75, 0]); put(b, mesh(bx(0.16, 1.1, 0.16), ir), [s, 2.2, -0.62]); } return b; }

// ---------- the world ----------
export function bay46(S, { time = 'golden', at = [0, 0], sun: sdir, area = 44, fog, gulls = 7 } = {}) { const L = rig46(S, time, { sun: sdir, area, fog }); const g = new THREE.Group(); S.add(g); const ups = []; const R = rnd(46); L.focus(at[0], at[1]);
  const evening = L.dusk || L.sunset;
  // --- the sea ---
  const wn = waterN(); wn.repeat.set(260, 260); const wn2 = wn.clone(); wn2.needsUpdate = true; wn2.repeat.set(70, 70);
  const seaCol = L.dusk ? 0x2a3a6a : L.sunset ? 0x3a4a7a : L.golden ? 0x2a6a8a : 0x2a7a9a;
  const seaM = new THREE.MeshStandardMaterial({ color: seaCol, roughness: 0.16, metalness: 0.25, normalMap: wn, normalScale: new THREE.Vector2(0.55, 0.55), emissive: L.sunset ? 0x3a1a20 : L.dusk ? 0x221a38 : 0x0a2a3a, emissiveIntensity: 0.6 });
  const sea = mesh(new THREE.PlaneGeometry(5000, 5000), seaM, false); sea.rotation.x = -Math.PI / 2; sea.position.set(0, B46.sea, 0); g.add(sea);
  // shallow water band near the shore (lighter, see-through over the shingle)
  const shal = mesh(new THREE.PlaneGeometry(160, 24), new THREE.MeshStandardMaterial({ color: L.sunset || L.dusk ? 0x6a8aa0 : 0x5ab8b8, roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.45, normalMap: wn2, normalScale: new THREE.Vector2(0.4, 0.4), depthWrite: false }), false); shal.rotation.x = -Math.PI / 2; shal.position.set(0, B46.sea + 0.02, -10); g.add(shal);
  // foam line along the waterline
  const foamT = ctex(512, 32, (c, w, h) => { const R2 = rnd(3); for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(255,255,255,${0.3 + R2() * 0.6})`; c.beginPath(); c.ellipse(R2() * w, h / 2 + (R2() - 0.5) * h * 0.6, 3 + R2() * 10, 1 + R2() * 3, 0, 0, 7); c.fill(); } }, [8, 1]);
  const foam = mesh(new THREE.PlaneGeometry(120, 1.6), basic(0xffffff, { map: foamT, transparent: true, opacity: 0.8, depthWrite: false }), false); foam.rotation.x = -Math.PI / 2; foam.position.set(0, B46.sea + 0.05, -6); g.add(foam);
  // sun glitter on the water, laid from the camera toward the sun
  const sd = new THREE.Vector3(L.sd[0], 0, L.sd[2]).normalize(); const glit = mesh(new THREE.PlaneGeometry(1, 1), basic(L.sunset ? 0xffb070 : L.golden ? 0xffe0a0 : 0xffffff, { map: glitterT(), transparent: true, opacity: L.day ? 0.35 : L.dusk ? 0.25 : 0.9, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }), false); g.add(glit); glit.visible = !L.dusk;
  // --- the cove ---
  const beachG = new THREE.PlaneGeometry(240, 120, 120, 60); beachG.rotateX(-Math.PI / 2); const bp = beachG.attributes.position; for (let i = 0; i < bp.count; i++) { const x = bp.getX(i), z = bp.getZ(i) + 34; bp.setY(i, hy46(x, z) + (R() - 0.5) * 0.08); } beachG.translate(0, 0, 34); beachG.computeVertexNormals();
  g.add(mesh(beachG, tm(shingleT(), 40, 20), false));
  // a band of sand higher up (by the huts)
  const sandG = new THREE.PlaneGeometry(96, 12, 48, 6); sandG.rotateX(-Math.PI / 2); const sp = sandG.attributes.position; for (let i = 0; i < sp.count; i++) { const x = sp.getX(i), z = sp.getZ(i) + 22; sp.setY(i, hy46(x, z) + 0.03); } sandG.translate(0, 0, 22); sandG.computeVertexNormals(); g.add(mesh(sandG, tm(sandT(), 16, 2), false));
  // promenade-style back wall behind the huts
  put(g, mesh(bx(110, 6, 3), tm(T.brick ? T.brick(0xb8a088) : rockT(), 30, 2)), [0, 3.0, 37]);
  // bathing huts
  [0xe86a6a, 0x5ab0e0, 0xf2c84a, 0x7ad0a0, 0xf09ac0, 0x6a8ae0, 0xf2a050, 0x9a7ae0].forEach((c, i) => hut(g, -26 + i * 7.4, B46.hut + 2, c, 180));
  // cliffs
  const cliffM = tm(rockT(), 6, 4), topM = tm(grassT(), 8, 8);
  for (const [cx, cz, w, d, h, rot] of [[-66, 0, 40, 110, 30, 0.05], [-56, -40, 20, 30, 24, 0.2], [64, 12, 26, 50, 16, -0.04], [86, 30, 30, 40, 14, 0.2]]) {
    const c = put(g, mesh(new THREE.DodecahedronGeometry(1, 1), cliffM), [cx, h * 0.42, cz], [0, rot, 0]); c.scale.set(w * 0.5, h * 0.62, d * 0.5); const tp = put(g, mesh(new THREE.CylinderGeometry(1, 1, 1, 12), topM), [cx, h * 0.95, cz], [0, rot, 0]); tp.scale.set(w * 0.42, 1.2, d * 0.42); }
  // Grandma's cottage on the west cliff
  const ct = G(g, [-62, 30, 30], 30); put(ct, mesh(bx(10, 6, 7), tm(plasterT(0xf4f0e6), 2, 1)), [0, 3, 0]); put(ct, mesh(new THREE.ConeGeometry(7.6, 4, 4), M(0x3a5a8a)), [0, 8, 0], [0, Math.PI / 4, 0]); for (const x of [-2.5, 2.5]) put(ct, mesh(bx(1.6, 1.6, 0.2), M(0x8ab0d8, { emissive: 0xffd890, emissiveIntensity: evening ? 0.6 : 0 })), [x, 3.4, 3.52]);
  // lifeguard tower
  const tw = G(g, [B46.tower[0], hy46(...B46.tower), B46.tower[1]], -20); const tw1 = M(0xf2ece0), twr = M(0xd8281e, { roughness: 0.5 });
  for (const [x, z] of [[-1.3, -1.3], [1.3, -1.3], [-1.3, 1.3], [1.3, 1.3]]) put(tw, mesh(bx(0.3, 6, 0.3), tw1), [x, 3, z]); put(tw, mesh(bx(3.4, 0.3, 3.4), tm(plankT(0xc8a878), 1, 1)), [0, 6.0, 0]); put(tw, mesh(bx(3.2, 0.9, 0.15), twr), [0, 6.6, 1.6]);
  put(tw, mesh(new THREE.PlaneGeometry(2.8, 0.6), std({ map: label46(['LIFEGUARD'], { bg: '#d8281e', fg: '#ffffff', font: 900 }) }), false), [0, 6.6, 1.69]); put(tw, mesh(bx(3.6, 0.15, 3.6), M(0xf2c84a)), [0, 8.9, 0]); for (const [x, z] of [[-1.6, -1.6], [1.6, -1.6], [-1.6, 1.6], [1.6, 1.6]]) put(tw, mesh(cyl(0.06, 0.06, 2.2, 6), tw1), [x, 7.9, z]);
  for (let i = 0; i < 6; i++) put(tw, mesh(bx(1.6, 0.12, 0.25), tw1), [0, 0.6 + i * 0.95, 1.9], [0.0, 0, 0]); const flag = put(tw, mesh(new THREE.PlaneGeometry(1.6, 1.0), M(0xd8281e, { side: THREE.DoubleSide }), false), [2.6, 10.3, 0]); put(tw, mesh(cyl(0.05, 0.05, 4, 6), tw1), [1.8, 9.6, 0]);
  const ring = put(g, mesh(new THREE.TorusGeometry(0.7, 0.2, 10, 24), M(0xf06a2a)), [B46.tower[0] + 3.4, hy46(16, 10) + 2.2, B46.tower[1] + 1]); put(g, mesh(bx(0.25, 3.4, 0.25), tw1), [B46.tower[0] + 3.4, hy46(16, 10) + 1.7, B46.tower[1] + 0.7]);
  // sign
  const sg = G(g, [-14, hy46(-14, 14), 14], 12); put(sg, mesh(bx(0.3, 4, 0.3), M(0x7a5a3a)), [-2, 2, 0]); put(sg, mesh(bx(0.3, 4, 0.3), M(0x7a5a3a)), [2, 2, 0]); board(sg, ['GULL ROCK COVE', 'SWIM AT YOUR OWN RISK'], [5.4, 1.9], [0, 3.4, 0.2], 0, { bg: '#2a5a8a', fg: ['#ffffff', '#ffd860'], frame: '#f2ead8' });
  // beach dressing: windbreaks, deckchairs, towels, bucket, basket, driftwood
  for (const [x, z, c] of [[-22, 10, 0xd8402a], [24, 14, 0x2a7ad8], [-30, 18, 0x3aa070]]) { const wb = G(g, [x, hy46(x, z), z], R() * 40 - 20); for (let i = 0; i < 4; i++) put(wb, mesh(bx(0.12, 2.6, 0.12), M(0x8a6a4a)), [i * 1.7 - 2.5, 1.3, 0]); put(wb, mesh(new THREE.PlaneGeometry(5.1, 1.8), std({ map: stripeT(c, 0xf6f2ea, 6), side: THREE.DoubleSide, roughness: 0.8 }), false), [0, 1.5, 0]); }
  for (const [x, z, c] of [[-18, 7, 0x2a8ad8], [20, 6, 0xf2a03a], [-4, 16, 0xe86a8a]]) { const dc = G(g, [x, hy46(x, z), z], R() * 50 - 25); put(dc, mesh(new THREE.PlaneGeometry(1.4, 2.6), std({ map: stripeT(c, 0xffffff, 5), side: THREE.DoubleSide }), false), [0, 1.0, 0], [-1.0, 0, 0]); for (const s of [-0.7, 0.7]) put(dc, mesh(bx(0.08, 0.08, 2.4), M(0x8a6a4a)), [s, 0.7, 0.1], [0.6, 0, 0]); }
  for (const [x, z, c] of [[-10, 9, 0xf2d040], [8, 12, 0x8a5ad8], [26, 20, 0xd84a4a]]) { const tw2 = put(g, mesh(new THREE.PlaneGeometry(1.8, 3.4), std({ map: stripeT(c, 0xffffff, 4), roughness: 0.9 }), false), [x, hy46(x, z) + 0.06, z], [-Math.PI / 2 + Math.atan(0.075), 0, R() * 0.6]); }
  put(g, mesh(cyl(0.4, 0.3, 0.6, 12), M(0x2ab0d8)), [-8.5, hy46(-8.5, 11) + 0.3, 11]); put(g, mesh(rb(1.2, 0.7, 0.8, 0.1), tm(plankT(0xc8a060), 1, 1)), [9.8, hy46(9.8, 13) + 0.35, 13]);
  for (let i = 0; i < 7; i++) { const x = -40 + R() * 80, z = -2 + R() * 22; put(g, mesh(cyl(0.18, 0.22, 2 + R() * 3, 6), M(0x9a8a74, { roughness: 1 })), [x, hy46(x, z) + 0.15, z], [Math.PI / 2, R() * 3, 0]); }
  for (let i = 0; i < 40; i++) { const x = -44 + R() * 88, z = -4 + R() * 30; if (Math.abs(x + 7) < 4 && Math.abs(z - 1) < 6) continue; const s = 0.3 + R() * 0.8; const st = put(g, mesh(new THREE.DodecahedronGeometry(s, 0), M(shade(0x9a9088, 0.8 + R() * 0.4), { roughness: 0.9 })), [x, hy46(x, z) + s * 0.3, z], [R() * 3, R() * 3, 0]); st.scale.y = 0.6; }
  // swim-zone floats from the shore toward the buoy
  for (let i = 0; i < 9; i++) { const f = put(g, mesh(sph(0.35, 10, 8), M(i % 2 ? 0xffffff : 0xf2c040)), [-14, B46.sea, -10 - i * 4.4]); ups.push(t => f.position.y = B46.sea + Math.sin(t * 1.6 + i) * 0.08); }
  // --- the red buoy ---
  const buoy = buoy46(g); buoy.g.position.set(B46.buoy[0], B46.sea, B46.buoy[1]); ups.push(t => buoy.bob(t));
  // --- Gull Rock ---
  const rk = G(g, [B46.rock[0], 0, B46.rock[1]]); const rkM = tm(guanoT(), 2, 2), rkM2 = tm(rockT(), 3, 3);
  for (const [x, y, z, sx, sy, sz, m] of [[0, 1.4, 0, 12, 4.6, 9, rkM2], [-7, 0.6, 2, 7, 3.6, 6, rkM2], [7.5, 0.4, -1, 7, 4.4, 7, rkM2], [-3, 3.2, -3, 8, 4, 6, rkM], [4, 3.0, -4, 7, 3.6, 6, rkM], [0, 0, 6, 6, 2.6, 5, rkM2], [11, -0.6, 4, 4, 2.4, 3, rkM2], [-12, -0.4, -2, 4, 2.6, 4, rkM2]]) {
    const o = put(rk, mesh(new THREE.DodecahedronGeometry(1, 1), m), [x, y, z], [R(), R() * 3, R() * 0.4]); o.scale.set(sx, sy, sz); }
  put(rk, mesh(cyl(5.6, 6.6, 1.4, 14), rkM), [0, B46.top - 0.7, -1], [0, 0.3, 0]); // flat top (stand within r 5 of (0, -97))
  put(rk, mesh(bx(4.6, 0.8, 2.6), rkM2), [0, 0.6, 9.2], [0.05, 0, 0]); // landing ledge (front, z -86.8)
  put(rk, mesh(bx(3.2, 1.6, 2.2), rkM2), [-0.6, 2.4, 6.8], [0.1, 0.2, 0]); // a step up from the ledge
  put(rk, mesh(cyl(0.12, 0.14, 6, 8), M(0x3a3a40, { metalness: 0.6, roughness: 0.5 })), [3.6, B46.top + 3, -3.4]); const rflag = put(rk, mesh(new THREE.PlaneGeometry(2.0, 1.2), M(0xf2f2e6, { side: THREE.DoubleSide, map: label46(['GULL', 'ROCK'], { bg: '#f2f2e6', fg: '#c82a20', font: 900 }) }), false), [4.65, B46.top + 5.2, -3.4]);
  for (let i = 0; i < 18; i++) { const a = R() * 6.28, r = 9 + R() * 6; const s = put(rk, mesh(sph(0.6, 8, 6), basic(0xffffff, { transparent: true, opacity: 0.55, depthWrite: false })), [Math.cos(a) * r, -0.3, Math.sin(a) * r]); ups.push(t => { const k = 0.5 + 0.5 * Math.sin(t * 1.5 + i); s.scale.set(1.6 + k, 0.25, 1.6 + k); s.material.opacity = 0.2 + 0.4 * k; }); }
  // gulls (circling the rock + a few over the cove)
  const gl = []; for (let i = 0; i < gulls; i++) { const b = bird(S, 0xf2f2f2); b.scale.setScalar(1.6); gl.push(b); const rr = 10 + (i % 3) * 5, h = 9 + (i % 4) * 3, sp = 0.35 + (i % 3) * 0.12, ph = i * 1.7; const cx = i < 5 ? B46.rock[0] : 0, cz = i < 5 ? B46.rock[1] : -10;
    ups.push(t => { const a = t * sp + ph; b.position.set(cx + Math.cos(a) * rr, h + Math.sin(t * 0.8 + i) * 1.2, cz + Math.sin(a) * rr); b.rotation.y = -a; b.rotation.z = 0.3; b.userData.flap(t + i, 0.5 + 0.5 * Math.max(0, Math.sin(t * 2 + i))); }); }
  // --- the promenade ---
  const P = B46.prom, PY = B46.py; const pg = G(g, [0, 0, 0]);
  const promG = new THREE.PlaneGeometry(150, 14); promG.rotateX(-Math.PI / 2); put(pg, mesh(promG, tm(slabT(), 40, 4), false), [P, PY, 5]);
  const roadG = new THREE.PlaneGeometry(150, 10); roadG.rotateX(-Math.PI / 2); put(pg, mesh(roadG, tm(roadT(), 20, 1), false), [P, PY - 0.05, 17]);
  const pave2 = new THREE.PlaneGeometry(150, 4); pave2.rotateX(-Math.PI / 2); put(pg, mesh(pave2, tm(slabT(), 40, 1), false), [P, PY, 24]);
  put(pg, mesh(bx(150, 0.3, 0.6), M(0xd8d2c8)), [P, PY + 0.05, 12]); put(pg, mesh(bx(150, 0.3, 0.6), M(0xd8d2c8)), [P, PY + 0.05, 22]);
  put(pg, mesh(bx(150, PY + 2, 2.5), tm(T.brick ? T.brick(0xa89880) : rockT(), 50, 2)), [P, (PY + 2) / 2 - 2, -3.2]); // sea wall
  const sandP = new THREE.PlaneGeometry(150, 40); sandP.rotateX(-Math.PI / 2); put(pg, mesh(sandP, tm(sandT(), 30, 8), false), [P, -0.2, -22]);
  const railM = M(0xf2f2ee, { metalness: 0.3, roughness: 0.5 }); put(pg, mesh(bx(150, 0.14, 0.14), railM), [P, PY + 2.6, -1.6]); put(pg, mesh(bx(150, 0.1, 0.1), railM), [P, PY + 1.4, -1.6]); for (let x = P - 74; x <= P + 74; x += 2.4) put(pg, mesh(bx(0.1, 2.6, 0.1), railM), [x, PY + 1.3, -1.6]);
  for (let x = 108; x <= 192; x += 14) lamp(pg, x, -0.6, PY); for (const [x, z] of B46.bench) bench(pg, x, z, PY, 0);
  // shop fronts
  const shops = [['ARCADE', 0xf09ac0, 3], ['SEA BREEZE CAFÉ', 0x7ad0c0, 3], ['CHIPS', 0xf2d070, 2], ['GIFTS', 0x9ab8f0, 3], ['ROCK SHOP', 0xf0a070, 2], ['BAKERY', 0xf6e0c0, 3], ['SKATE', 0xa0d880, 2], ['BOOKS', 0xd0a0e0, 3], ['HOTEL', 0xf2f2ea, 4]];
  shops.forEach(([name, col, fl], i) => { const x = 98 + i * 13, h = fl * 4.6; const s = G(pg, [x, PY, 26 + (i % 2) * 0.6]); put(s, mesh(bx(12.6, h, 6), [M(col), M(col), M(shade(col, 0.6) && col), M(col), M(col), std({ map: frontT(col, fl, i), roughness: 0.85 })].slice(0, 6)), [0, h / 2, 3], [0, Math.PI, 0]);
    put(s, mesh(bx(13, 0.6, 6.6), M(0xf6f2ea)), [0, h + 0.3, 3]); const aw = put(s, mesh(new THREE.PlaneGeometry(10.4, 2.6), std({ map: stripeT(i % 2 ? 0xd8402a : 0x2a8ad8, 0xffffff, 10), side: THREE.DoubleSide, roughness: 0.8 }), false), [0, 4.2, -1.1], [-0.9, 0, 0]);
    board(s, [name], [8.4, 1.1], [0, 5.9, -0.1], 180, { bg: '#1e2a3a', fg: '#ffe6a0', font: 900, glow: evening ? 0.8 : 0.15 }); put(s, mesh(bx(4.2, 3.0, 0.2), std({ color: 0x3a4a5a, roughness: 0.1, metalness: 0.4, emissive: 0xffc880, emissiveIntensity: evening ? 0.5 : 0.08 })), [-2.6, 1.8, -0.05]); put(s, mesh(bx(1.8, 3.2, 0.2), M(shade(col, 0.5) && 0x4a3a2a)), [3.4, 1.6, -0.05]); });
  // the hills + houses behind the town
  for (let i = 0; i < 46; i++) { const x = 60 + R() * 200, z = 40 + R() * 120, h = 4 + R() * 6; const hc = [0xf2e8d8, 0xf0c8a8, 0xc8d8f0, 0xf2f0e8, 0xe8b8b8][i % 5]; put(pg, mesh(bx(6 + R() * 4, h, 6), M(hc)), [x, PY + 6 + (z - 40) * 0.25 + h / 2, z]); put(pg, mesh(new THREE.ConeGeometry(5, 3, 4), M(0x8a4a3a)), [x, PY + 6 + (z - 40) * 0.25 + h + 1.5, z], [0, Math.PI / 4, 0]); }
  const hill = put(pg, mesh(new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), tm(grassT(), 10, 6)), [160, 0, 180]); hill.scale.set(220, 60, 80);
  // ice-cream kiosk (counter faces +z: the cashier stands at z 3.4 behind it, a customer at z 8)
  const ks = G(pg, [B46.kiosk[0], PY, B46.kiosk[1]]); put(ks, mesh(rb(6, 3, 3, 0.2), tm(stripeT(0xf4a0b8, 0xffffff, 12), 2, 1)), [0, 1.5, 0]); put(ks, mesh(bx(6.4, 0.25, 1.2), M(0xf6f2ea)), [0, 3.1, 1.2]);
  for (const s of [-2.8, 2.8]) put(ks, mesh(cyl(0.12, 0.12, 3.6, 8), M(0xf6f2ea)), [s, 4.8, 1.2]); put(ks, mesh(new THREE.PlaneGeometry(7, 2.4), std({ map: stripeT(0xf4a0b8, 0xffffff, 12), side: THREE.DoubleSide }), false), [0, 6.6, 0.4], [-0.5, 0, 0]);
  board(ks, ['ICE CREAM'], [5, 1.2], [0, 7.9, 0.2], 0, { bg: '#ffffff', fg: '#e04a80', font: 900, glow: evening ? 0.6 : 0.1 }); const bigc = cone46(ks, 3); bigc.position.set(0, 9.8, 0); bigc.scale.setScalar(2.2); for (let i = 0; i < 5; i++) put(ks, mesh(cyl(0.35, 0.35, 0.3, 12), M([0xf6e8d8, 0xf4a0b8, 0x8a5a3a, 0x9ad8a0, 0xf2d070][i])), [-1.8 + i * 0.9, 3.35, 1.0]);
  // bus stop + bus
  const bs = G(pg, [B46.stop[0], PY, B46.stop[1] - 4.0]); put(bs, mesh(bx(6, 0.2, 2.6), M(0x2a6a6a)), [0, 5.2, 0]); for (const s of [-2.8, 2.8]) put(bs, mesh(bx(0.16, 5.2, 0.16), M(0x2a6a6a)), [s, 2.6, -1.1]); put(bs, mesh(bx(5.6, 3.4, 0.1), std({ color: 0xbcd8e8, transparent: true, opacity: 0.35, roughness: 0.1 })), [0, 2.9, -1.2]);
  put(bs, mesh(bx(4.6, 0.2, 0.9), M(0x9a6a3a)), [0, 1.5, -0.6]); board(bs, ['BUS', 'STOP'], [1.2, 1.4], [3.6, 4.4, 0.3], 0, { bg: '#ffd040', fg: '#1e1e24', font: 900 }); put(bs, mesh(cyl(0.08, 0.08, 4, 6), M(0x3a3a3a)), [3.6, 2, 0.2]);
  const bus = bus46(S); bus.position.set(B46.stop[0] - 2, PY, 17);
  // skate funbox
  const sk = G(pg, [B46.skate[0], PY, B46.skate[1]]); const conc = tm(T.concrete ? T.concrete(0xc8c4bc) : slabT(), 2, 2); const ramp = new THREE.Shape(); ramp.moveTo(0, 0); ramp.lineTo(5, 0); ramp.quadraticCurveTo(5, 0, 5, 2.2); ramp.quadraticCurveTo(1.6, 2.0, 0, 0);
  const rg = new THREE.ExtrudeGeometry(ramp, { depth: 6, bevelEnabled: false, curveSegments: 16 }); put(sk, mesh(rg, conc), [-9, 0, -3]); put(sk, mesh(bx(4, 1.2, 6), conc), [0, 0.6, 0]); put(sk, mesh(bx(4.2, 0.1, 0.1), M(0xd8d040, { metalness: 0.6 })), [0, 1.25, -2.9]);
  put(sk, mesh(cyl(0.08, 0.08, 6, 8), M(0xe8e030, { metalness: 0.6 })), [6, 1.0, 0], [Math.PI / 2, 0, 0]); for (const z of [-2.6, 2.6]) put(sk, mesh(cyl(0.08, 0.08, 1.0, 6), M(0xe8e030)), [6, 0.5, z]);
  // update
  const v = new THREE.Vector3();
  return { g, sun: L.sun, key: L.key, focus: L.focus, hy: hy46, gulls: gl, buoy, bus: (x) => { bus.position.x = x; }, dusk: L.dusk, sunset: L.sunset,
    update(t, cam) { wn.offset.set(t * 0.004, t * 0.009); wn2.offset.set(-t * 0.01, t * 0.012); foam.material.opacity = 0.55 + Math.sin(t * 1.3) * 0.25; foam.position.z = -6 + Math.sin(t * 1.3) * 0.5; flag.rotation.y = Math.sin(t * 3) * 0.3; rflag.rotation.y = Math.sin(t * 2.6) * 0.25;
      if (cam && glit.visible) { const L2 = 900; glit.position.set(cam.position.x + sd.x * L2 * 0.5, B46.sea + 0.06, cam.position.z + sd.z * L2 * 0.5); glit.rotation.set(-Math.PI / 2, 0, Math.atan2(sd.x, -sd.z) * -1); glit.scale.set(L.sunset ? 120 : 80, L2, 1); glit.material.map.offset.y = (t * 0.05) % 1; }
      for (const u of ups) u(t); } };
}

// ---------- Grandma Winnie's kitchen ----------
export function kitchen46(S, { time = 'morning', photo = 0, sash = 0 } = {}) { const g = new THREE.Group(); S.add(g); const R = rnd(7); const morning = time === 'morning';
  S.background = new THREE.Color(0xf2e0c8);
  S.add(new THREE.HemisphereLight(0xfff0e0, 0x8a6a50, 0.85));
  const sun = new THREE.DirectionalLight(morning ? 0xffc890 : 0xfff0e0, morning ? 3.2 : 2.4); sun.position.set(4, 14, -22); sun.target.position.set(-1, 0, 2); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 60 }); S.add(sun); S.add(sun.target);
  const lampL = new THREE.PointLight(0xffd8a8, 14, 30, 1.6); lampL.position.set(0, 7.2, -0.5); S.add(lampL); const fill = new THREE.PointLight(0xffe8d0, 8, 34, 1.6); fill.position.set(0, 6, 10); S.add(fill);
  const W = 8, B = -7, F = 14, H = 9; const wallM = tm(plasterT(0xf6ecd8), 3, 2), wain = tm(plankT(0x6a9ac8), 6, 1);
  const fl = new THREE.PlaneGeometry(2 * W, F - B); fl.rotateX(-Math.PI / 2); put(g, mesh(fl, tm(tileT(), 6, 8), false), [0, 0, (F + B) / 2]);
  const cl = new THREE.PlaneGeometry(2 * W, F - B); cl.rotateX(Math.PI / 2); put(g, mesh(cl, tm(plankT(0xf2ead8), 4, 6), false), [0, H, (F + B) / 2]); for (let z = -6; z < 14; z += 3) put(g, mesh(bx(2 * W, 0.4, 0.5), tm(plankT(0x8a6a4a), 4, 1)), [0, H - 0.2, z]);
  // back wall with the big window (x -3.2..3.2, y 2.6..7)
  const wx = 3.2, wy0 = 2.6, wy1 = 7;
  put(g, mesh(bx(W - wx, H, 0.4), wallM), [-(W + wx) / 2, H / 2, B]); put(g, mesh(bx(W - wx, H, 0.4), wallM), [(W + wx) / 2, H / 2, B]); put(g, mesh(bx(2 * wx, wy0, 0.4), wallM), [0, wy0 / 2, B]); put(g, mesh(bx(2 * wx, H - wy1, 0.4), wallM), [0, (H + wy1) / 2, B]);
  const frM = M(0xf6f6f2, { roughness: 0.5 }); put(g, mesh(bx(2 * wx + 0.4, 0.3, 0.7), frM), [0, wy0, B + 0.2]); put(g, mesh(bx(2 * wx + 0.4, 0.3, 0.6), frM), [0, wy1, B]); for (const x of [-wx, 0, wx]) put(g, mesh(bx(0.22, wy1 - wy0, 0.5), frM), [x, (wy0 + wy1) / 2, B]); put(g, mesh(bx(2 * wx, 0.16, 0.4), frM), [0, (wy0 + wy1) / 2 + 0.6, B]);
  // the view: the bay + Gull Rock (a painted backdrop far behind the window)
  const view = ctex(1024, 640, (c, w, h) => { const sk = c.createLinearGradient(0, 0, 0, h * 0.6); sk.addColorStop(0, morning ? '#7aa8e0' : '#5a90d8'); sk.addColorStop(1, morning ? '#ffd8a8' : '#d8e8f4'); c.fillStyle = sk; c.fillRect(0, 0, w, h * 0.6);
    if (morning) { const sg = c.createRadialGradient(w * 0.72, h * 0.5, 4, w * 0.72, h * 0.5, 200); sg.addColorStop(0, 'rgba(255,250,220,1)'); sg.addColorStop(0.15, 'rgba(255,220,150,0.8)'); sg.addColorStop(1, 'rgba(255,200,140,0)'); c.fillStyle = sg; c.fillRect(0, 0, w, h); }
    for (let i = 0; i < 7; i++) { c.fillStyle = 'rgba(255,255,255,0.55)'; c.beginPath(); c.ellipse(80 + i * 150, 70 + (i % 3) * 40, 90, 22, 0, 0, 7); c.fill(); }
    const sea = c.createLinearGradient(0, h * 0.58, 0, h); sea.addColorStop(0, '#3a7aa8'); sea.addColorStop(1, '#2a5a80'); c.fillStyle = sea; c.fillRect(0, h * 0.58, w, h * 0.42); c.fillStyle = 'rgba(255,240,200,0.5)'; for (let i = 0; i < 90; i++) c.fillRect(w * 0.62 + Math.random() * 180, h * 0.6 + Math.random() * h * 0.3, 10 + Math.random() * 30, 2);
    c.fillStyle = '#4a4440'; c.beginPath(); c.moveTo(w * 0.36, h * 0.6); c.lineTo(w * 0.41, h * 0.53); c.lineTo(w * 0.47, h * 0.515); c.lineTo(w * 0.52, h * 0.545); c.lineTo(w * 0.55, h * 0.6); c.fill(); c.fillStyle = 'rgba(255,255,255,0.7)'; c.fillRect(w * 0.43, h * 0.52, 30, 4);
    c.fillStyle = '#c82a20'; c.beginPath(); c.arc(w * 0.44, h * 0.68, 5, 0, 7); c.fill();
    c.fillStyle = '#6a8a4a'; c.beginPath(); c.moveTo(0, h * 0.62); c.lineTo(w * 0.18, h * 0.6); c.lineTo(w * 0.22, h); c.lineTo(0, h); c.fill(); });
  put(g, mesh(new THREE.PlaneGeometry(30, 18.75), basic(0xffffff, { map: view, fog: false })), [0, 4.8, B - 9]);
  // left wall (photos), right wall (side window), front wall
  put(g, mesh(bx(0.4, H, F - B), wallM), [-W, H / 2, (F + B) / 2]); put(g, mesh(bx(0.42, 2.4, F - B), wain), [-W + 0.02, 1.2, (F + B) / 2]);
  const sz = K46.sash[1], sy = 2.4; // side window (z sz-1.5..sz+1.5, y sy..sy+3.6)
  put(g, mesh(bx(0.4, H, sz - 1.5 - B), wallM), [W, H / 2, (B + sz - 1.5) / 2]); put(g, mesh(bx(0.4, H, F - (sz + 1.5)), wallM), [W, H / 2, (F + sz + 1.5) / 2]); put(g, mesh(bx(0.4, sy, 3), wallM), [W, sy / 2, sz]); put(g, mesh(bx(0.4, H - sy - 3.6, 3), wallM), [W, (H + sy + 3.6) / 2, sz]);
  put(g, mesh(bx(0.42, 2.4, sz - 1.5 - B), wain), [W - 0.02, 1.2, (B + sz - 1.5) / 2]); put(g, mesh(bx(0.42, 2.4, F - sz - 1.5), wain), [W - 0.02, 1.2, (F + sz + 1.5) / 2]);
  put(g, mesh(bx(0.7, 0.2, 3.4), frM), [W - 0.1, sy, sz]); const sashG = G(g, [W, sy, sz - 1.5]); put(sashG, mesh(bx(0.12, 3.6, 3), std({ color: 0xbcd8e8, transparent: true, opacity: 0.3, roughness: 0.05 })), [0, 1.8, 1.5]); for (const [y, h2] of [[0.05, 0.12], [3.55, 0.12], [1.8, 0.1]]) put(sashG, mesh(bx(0.18, h2, 3), frM), [0, y, 1.5]); put(sashG, mesh(bx(0.18, 3.6, 0.12), frM), [0, 1.8, 0.06]); put(sashG, mesh(bx(0.18, 3.6, 0.12), frM), [0, 1.8, 2.94]);
  put(g, mesh(new THREE.PlaneGeometry(10, 8), basic(0x9ac8e8, { fog: false })), [W + 6, 4, sz], [0, -Math.PI / 2, 0]);
  put(g, mesh(bx(2 * W, H, 0.4), wallM), [0, H / 2, F]);
  // window sill: shells, a jar, a plant
  for (let i = 0; i < 5; i++) put(g, mesh(new THREE.ConeGeometry(0.16, 0.3, 8), M([0xf6d8c0, 0xf2f0e8, 0xe8b0a0][i % 3])), [-2.4 + i * 0.5, wy0 + 0.3, B + 0.35], [0, 0, 1.4]); put(g, mesh(cyl(0.3, 0.3, 0.6, 12), std({ color: 0xbce8f0, transparent: true, opacity: 0.5, roughness: 0.1 })), [1.6, wy0 + 0.45, B + 0.35]);
  put(g, mesh(cyl(0.35, 0.25, 0.5, 10), M(0xc86a4a)), [2.6, wy0 + 0.4, B + 0.35]); for (let i = 0; i < 6; i++) put(g, mesh(sph(0.3, 8, 6), M(0x4a9a4a)), [2.6 + Math.cos(i) * 0.25, wy0 + 0.9 + (i % 2) * 0.2, B + 0.35 + Math.sin(i) * 0.15]);
  // counter left of the window + kettle, teapot, bread board; fridge right
  const ctr = G(g, [-5.4, 0, B + 1.2]); put(ctr, mesh(bx(4.6, 2.9, 2.2), tm(plankT(0x6a9ac8), 2, 1)), [0, 1.45, 0]); put(ctr, mesh(bx(4.8, 0.2, 2.4), M(0xe8e0d0, { roughness: 0.4 })), [0, 3.0, 0]); put(ctr, mesh(bx(4.6, 2.2, 0.1), tm(wallTileT(), 3, 1.5)), [0, 4.2, -1.05]);
  put(ctr, mesh(sph(0.45, 14, 10), M(0xd8402a, { roughness: 0.3, metalness: 0.2 })), [-1.4, 3.5, 0]); put(ctr, mesh(sph(0.42, 14, 10), M(0xf2f2f2, { roughness: 0.3 })), [0.2, 3.5, 0.1]); put(ctr, mesh(bx(1.2, 0.12, 0.8), tm(plankT(0xc8a060), 1, 1)), [1.4, 3.16, 0.2]); put(ctr, mesh(sph(0.4, 10, 8), M(0xd8a058)), [1.4, 3.4, 0.2]).scale.set(1.3, 0.7, 0.8);
  for (let i = 0; i < 4; i++) put(ctr, mesh(cyl(0.22, 0.22, 0.6, 10), M([0x2a6a9a, 0xf2f0e8, 0xd8a040, 0x6a9a5a][i])), [-1.8 + i * 0.6, 6.4, -0.7]); put(ctr, mesh(bx(4.4, 0.15, 0.9), M(0x8a6a4a)), [0, 6.05, -0.6]);
  const fr = G(g, [5.6, 0, B + 1.3]); put(fr, mesh(rb(2.8, 6.6, 2.4, 0.4), M(0xa8d8c8, { roughness: 0.35 })), [0, 3.3, 0]); put(fr, mesh(bx(0.15, 1.6, 0.15), M(0xd8d8d8, { metalness: 0.7 })), [-1.0, 4.4, 1.25]);
  for (let i = 0; i < 6; i++) put(fr, mesh(bx(0.5, 0.5, 0.05), M([0xf2d040, 0xe86a6a, 0x5ab0e0, 0x7ad0a0][i % 4])), [-0.6 + (i % 3) * 0.6, 2.6 + Math.floor(i / 3) * 1.4, 1.22]);
  // dresser on the left wall with plates
  const dr = G(g, [-7.0, 0, 5.4], 90); put(dr, mesh(bx(4.4, 3, 1.6), tm(plankT(0x8a5a3a), 2, 1)), [0, 1.5, 0]); put(dr, mesh(bx(4.4, 3.6, 0.5), tm(plankT(0x8a5a3a), 2, 1)), [0, 4.8, -0.55]); for (let i = 0; i < 4; i++) put(dr, mesh(cyl(0.6, 0.6, 0.06, 18), M(0xf2f2f2)), [-1.5 + i * 1.0, 4.4, -0.2], [Math.PI / 2 - 0.2, 0, 0]); for (let i = 0; i < 4; i++) put(dr, mesh(cyl(0.5, 0.5, 0.06, 18), M(0x5a8ac0)), [-1.5 + i * 1.0, 5.6, -0.2], [Math.PI / 2 - 0.2, 0, 0]);
  // table + chairs + cake
  const tb = G(g, [K46.table[0], 0, K46.table[1]]); put(tb, mesh(cyl(2.0, 2.0, 0.18, 32), tm(plankT(0xb88a5a), 2, 2)), [0, K46.top - 0.09, 0]); put(tb, mesh(cyl(1.95, 1.95, 0.02, 32), M(0xf2f2ea, { map: stripeT(0xe8f0f8, 0x9ac0e0, 16) })), [0, K46.top + 0.01, 0]); put(tb, mesh(cyl(0.25, 0.4, K46.top - 0.18, 12), M(0x8a5a3a)), [0, (K46.top - 0.18) / 2, 0]);
  for (const s of [-1, 1]) { const ch = G(g, [s * 3.4, 0, K46.table[1]], -s * 90); put(ch, mesh(bx(1.8, 0.2, 1.8), tm(plankT(0x9a6a3a), 1, 1)), [0, K46.seat - 0.1, 0]); for (const [x, z] of [[-0.75, -0.75], [0.75, -0.75], [-0.75, 0.75], [0.75, 0.75]]) put(ch, mesh(bx(0.16, K46.seat - 0.2, 0.16), M(0x7a5030)), [x, (K46.seat - 0.2) / 2, z]); put(ch, mesh(bx(1.8, 2.4, 0.16), tm(plankT(0x9a6a3a), 1, 1)), [0, K46.seat + 1.2, -0.85]); }
  const cake = cake46(g); cake.position.set(0.3, K46.top, K46.table[1] + 0.4);
  put(g, mesh(cyl(0.5, 0.5, 0.06, 18), M(0xf2f2f2)), [-1.0, K46.top + 0.03, K46.table[1] - 0.2]); put(g, mesh(cyl(0.22, 0.18, 0.45, 12), M(0xf6c8a0)), [-1.1, K46.top + 0.25, K46.table[1] + 0.7]);
  // pendant lamp
  put(g, mesh(cyl(0.03, 0.03, 1.6, 6), M(0x2a2a2a)), [0, H - 0.8, K46.table[1]]); put(g, mesh(new THREE.ConeGeometry(0.9, 0.8, 18, 1, true), M(0x3a7a9a, { side: THREE.DoubleSide })), [0, H - 1.8, K46.table[1]]); put(g, mesh(sph(0.25, 10, 8), basic(0xfff0c8)), [0, H - 2.05, K46.table[1]]);
  // photo wall (left wall): the old photo + frames; the new photo with photo: 1
  const p1 = photo46(g, 'old'); p1.position.set(...K46.photo); p1.rotation.y = Math.PI / 2; const p2 = photo46(g, 'new'); p2.position.set(...K46.photo2); p2.rotation.y = Math.PI / 2; p2.visible = !!photo;
  for (const [z, y, w, h, c] of [[-5.2, 6.2, 1.2, 1.5, 0x8a5a3a], [-4.6, 4.2, 1.0, 0.8, 0x3a5a8a], [2.6, 6.4, 1.0, 1.2, 0xc8a040], [2.4, 4.4, 1.3, 1.0, 0x6a8a5a]]) { put(g, mesh(rb(0.1, h, w, 0.03), M(c)), [-W + 0.25, y, z]); put(g, mesh(new THREE.PlaneGeometry(w * 0.8, h * 0.8), M([0xd8c8a8, 0xa8c8e0, 0xe8d0b0, 0xc8e0c0][Math.floor(R() * 4)])), [-W + 0.31, y, z], [0, Math.PI / 2, 0]); }
  // morning light shaft from the window
  const shaft = mesh(new THREE.BoxGeometry(6, 4.2, 14), basic(0xffe0b0, { transparent: true, opacity: morning ? 0.07 : 0.03, depthWrite: false, blending: THREE.AdditiveBlending }), false); shaft.position.set(0.6, 3.2, -0.2); shaft.rotation.set(-0.32, 0.12, 0); g.add(shaft);
  const motes = []; for (let i = 0; i < 40; i++) { const m = mesh(sph(0.03, 4, 3), basic(0xfff0d0, { transparent: true, opacity: 0.6 }), false); g.add(m); motes.push([m, R() * 6 - 3, R() * 5 + 1.5, R() * 10 - 5, R() * 6]); }
  return { g, cake, p1, p2, sun, key: (x, y, z, k = 1) => { fill.position.set(x, y, z); fill.intensity = 8 * k; return fill; }, lamp: lampL,
    sash: (k) => { sashG.rotation.y = -k * 1.5; }, newPhoto: (b) => { p2.visible = b; },
    update(t) { cake.userData.flicker(t); for (const [m, x, y, z, p] of motes) m.position.set(x + Math.sin(t * 0.2 + p) * 0.6, y + Math.sin(t * 0.13 + p) * 0.5, z + Math.cos(t * 0.17 + p) * 0.6); } };
}
