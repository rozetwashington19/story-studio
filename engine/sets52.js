// Episode 052 kit — the pirate ship LUCKY BARNACLE at sea + the kraken (first used in quiz episode 052 "What Pirate Would You Be?")
//
//   barnacle52(S, { time: 'golden'|'dusk', sunPos, area })  ONE world (`LB52` marks; set `cam.far = 1600`): a three-masted pirate ship on the open sea at golden hour. The ship lies along x
//       (bow at +x), the MAIN DECK is y 0 (x -20..22, z ±8, rails 1.5 high; three gun gaps in the far rail), the QUARTERDECK (x -36..-20) is y 3.2 with the wheel, the cabin door + two lit
//       windows + the LUCKY BARNACLE board in its front wall (x -20) and stairs at z ±6.3; the FORECASTLE (x 22..42) is y 2.6. Main mast at (0, 0) — it breaks at y 28: `env.top` is the upper
//       mast + crow's nest (floor y 32, r 2.3) + top sail + flag, `env.snap(k)` topples it toward +z/+x. Shrouds (rope ladders) run from the rails AFT of the mast (x -9..-2.5, y 1.5, z ±8.1) up to (0, 30, ±0.9), so the deck at x 1..14 is clear for cameras.
//       Sea level `LB52.sea` (-6.5). Islands: Skull Rock at (-150, -330), palms, sea stacks; gulls. `env.update(t)`, `env.key(x, y, z, i, col, dist)`, `env.cannons[i]` (far rail, x -12 / 6 / 15).
//   kraken52(S, { s, bandana, name })  THE KRAKEN (s 1: mantle 18 wide, 20 tall above its origin, which sits at sea level; faces +z; not tagged for the collision checker):
//       `.pose({ y, tilt, roll, turn, squash, mouth (0..1), mood (+1 angry … -1 soft), look: [x, y], blush, spark, lid })`, `.arm(i, { from, to, up, side, wig, t, r })` one of 8 tentacles as an arch
//       between two WORLD points (`.sock(i)` = its socket on the body), `.hide(i)`, `.gold(i, k)` turns tentacle i to gold from the tip down, `.headPos()`, `.mouthPos()`, `.update(t)`.
//   chain52(S, n, mat, { r0, r1 })  a tapering chain of spheres along an arch (`.path(from, to, { up, side, wig, t, r })`, `.hide()`) — tentacles and water streams are both made of it.
//   Props: cannon52(S) (`.g` on its carriage, barrel along +z; `.muzzle()`, `.recoil(k)`), barrel52(S, { r, h, label }) (`.g`, `.lid` group), chest52(S) (`.g`, `.open(k)`, `.glow(k)`), coin52(S, r), mop52(S) (`.g` grip origin, head at -y),
//       waterHand52(S) (`.set([x, y, z], curl, k)` a hand of sea water whose palm top is at y), wave52(S) (`.set(z, h, x, t, thickness)` a rolling wall of water along x with a foam crest), water52() material,
//       splash52(S, n, col) → `(t, t0, [x, y, z], k)`, bubbles52(S, n) → `(t, [x, z], k, r)`, ring52(S) → `(t, t0, [x, z], r, life)` foam ring on the sea, barrelIn52(S) the inside of a barrel (`env.glow(k)`).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { std, dayLight } from './sets.js';
import { glow44 } from './sets44.js';

const D = Math.PI / 180;
const mesh = (g, m, cast = true) => { const o = new THREE.Mesh(g, m); o.castShadow = cast; o.receiveShadow = true; return o; };
const put = (parent, o, [x = 0, y = 0, z = 0] = [], rot) => { o.position.set(x, y, z); if (rot) o.rotation.set(...rot); parent.add(o); return o; };
function ctex(w, h, draw, rep = [1, 1]) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); t.anisotropy = 8; return t; }
const rnd = (seed) => { let s = seed * 9301 + 49297; return () => (s = (s * 9301 + 49297) % 233280) / 233280; };
const cache = {}; const once = (k, f) => cache[k] || (cache[k] = f());
const basic = (col, o = {}) => new THREE.MeshBasicMaterial({ color: col, ...o });
const M = (col, o = {}) => std({ color: col, roughness: 0.8, ...o });
const rb = (w, h, d, r = 0.1) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001));
const bx = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (r1, r2, h, n = 20, open = false) => new THREE.CylinderGeometry(r1, r2, h, n, 1, open);
const sph = (r, a = 16, b = 12, ...x) => new THREE.SphereGeometry(r, a, b, ...x);
const shade = (c, k) => '#' + new THREE.Color(c).multiplyScalar(k).getHexString();
const SANS = '"Inter", "Helvetica Neue", Arial, sans-serif';
const tmat = (t, rx, ry, o = {}) => { const c = t.clone(); c.repeat.set(rx, ry); c.needsUpdate = true; return std({ map: c, roughness: 0.9, ...o }); };
const cl01 = x => Math.max(0, Math.min(1, x));
const sm = (x) => { x = cl01(x); return x * x * (3 - 2 * x); };
const V3 = (a) => new THREE.Vector3(a[0], a[1], a[2]);

export const LB52 = { sea: -6.5, mast: [0, 0], nest: 32, brk: 28, quarter: 3.2, fore: 2.6, door: [-20, 0], wheel: [-25, 0], cannon: [6, -5.6], kraken: [4, -27], skull: [-150, -330], shroud: [[-5.75, 1.5, 8.1], [0, 30, 0.9]] };
const SEA = LB52.sea;

// ---------- textures ----------
const plankT = (col = 0xa87a4a, rows = 8, dark = 0.3) => once('pl52' + col + rows, () => ctex(512, 512, (c, w, h) => { const R = rnd(col % 97 + rows); const rh = h / rows;
  for (let i = 0; i < rows; i++) { c.fillStyle = shade(col, 0.78 + R() * 0.3); c.fillRect(0, i * rh, w, rh); c.fillStyle = `rgba(0,0,0,${dark})`; c.fillRect(0, i * rh, w, 3); const jx = R() * w; c.fillRect(jx, i * rh, 3, rh);
    for (const nx of [jx + 10, jx - 12]) { c.fillStyle = 'rgba(30,20,10,0.7)'; c.beginPath(); c.arc((nx + w) % w, i * rh + rh * 0.3, 2.6, 0, 7); c.arc((nx + w) % w, i * rh + rh * 0.7, 2.6, 0, 7); c.fill(); } }
  for (let i = 0; i < 420; i++) { c.strokeStyle = `rgba(${R() < 0.5 ? '50,28,10' : '230,200,150'},${0.05 + R() * 0.12})`; c.lineWidth = 1 + R() * 1.5; const y = R() * h, x = R() * w; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + 40, y + (R() - 0.5) * 6, x + 90, y + (R() - 0.5) * 6, x + 130 + R() * 60, y); c.stroke(); }
  for (let i = 0; i < 2500; i++) { c.fillStyle = `rgba(${R() < 0.5 ? '0,0,0' : '255,240,210'},${R() * 0.07})`; c.fillRect(R() * w, R() * h, 2 + R() * 3, 1 + R() * 2); } }));
const sailT = () => once('sail52', () => ctex(512, 512, (c, w, h) => { const R = rnd(52); c.fillStyle = '#efe4c8'; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 6; i++) { c.fillStyle = `rgba(150,120,80,${0.05 + R() * 0.06})`; c.fillRect(i * w / 6, 0, w / 6, h); c.fillStyle = 'rgba(110,84,50,0.45)'; c.fillRect(i * w / 6, 0, 3, h); }
  for (let i = 0; i < 4; i++) { const x = R() * w * 0.8, y = R() * h * 0.8, s = 40 + R() * 50; c.fillStyle = ['#d8c8a0', '#c8b48a', '#e2d2b0'][i % 3]; c.fillRect(x, y, s, s * 0.8); c.strokeStyle = 'rgba(90,60,30,0.7)'; c.setLineDash([6, 5]); c.lineWidth = 2; c.strokeRect(x + 3, y + 3, s - 6, s * 0.8 - 6); c.setLineDash([]); }
  for (let i = 0; i < 5000; i++) { c.fillStyle = `rgba(${R() < 0.5 ? '90,70,40' : '255,255,255'},${R() * 0.06})`; c.fillRect(R() * w, R() * h, 3, 1); } }));
const netT = () => once('net52', () => ctex(256, 512, (c, w, h) => { c.clearRect(0, 0, w, h); c.strokeStyle = '#6a4e2c'; c.lineWidth = 7; for (let i = 0; i <= 6; i++) { const x = 4 + i * (w - 8) / 6; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
  c.lineWidth = 6; c.strokeStyle = '#7a5c34'; for (let j = 0; j < 16; j++) { const y = 10 + j * h / 16; c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } }));
const grateT = () => once('grate52', () => ctex(256, 256, (c, w, h) => { c.fillStyle = '#1a120c'; c.fillRect(0, 0, w, h); c.fillStyle = '#7a5632'; for (let i = 0; i < 8; i++) { c.fillRect(i * 32 + 4, 0, 14, h); c.fillRect(0, i * 32 + 4, w, 14); } c.fillStyle = 'rgba(0,0,0,0.25)'; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) c.fillRect(i * 32 + 18, j * 32 + 18, 14, 14); }));
const skinT = (col, spot) => once('kr52' + col, () => ctex(512, 512, (c, w, h) => { const R = rnd(col % 89); const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, shade(col, 0.8)); g.addColorStop(0.55, shade(col, 1)); g.addColorStop(1, shade(col, 1.25)); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) { const x = R() * w, y = R() * h * 0.62, r = 6 + R() * 20; c.fillStyle = `rgba(${spot},${0.35 + R() * 0.4})`; c.beginPath(); c.ellipse(x, y, r, r * (0.7 + R() * 0.5), R() * 3, 0, 7); c.fill(); c.fillStyle = 'rgba(255,220,240,0.25)'; c.beginPath(); c.arc(x - r * 0.25, y - r * 0.25, r * 0.3, 0, 7); c.fill(); }
  for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(${R() < 0.5 ? '0,0,0' : '255,200,230'},${R() * 0.07})`; c.fillRect(R() * w, R() * h, 3, 3); } }));
const waterN = () => once('waterN52', () => { const w = 256, h = 256, c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); const img = x.createImageData(w, h); const R = rnd(77);
  const waves = [...Array(14)].map(() => [R() * 6.28, (1 + Math.floor(R() * 4)) * (R() < 0.5 ? 1 : -1), (1 + Math.floor(R() * 4)) * (R() < 0.5 ? 1 : -1), 0.4 + R()]);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let dx = 0, dy = 0; for (const [p, a, b, k] of waves) { const ph = (a * i / w + b * j / h) * 6.283 + p; const cc = Math.cos(ph) * k; dx += cc * a; dy += cc * b; }
    const n = new THREE.Vector3(-dx * 0.06, -dy * 0.06, 1).normalize(); const o = (j * w + i) * 4; img.data[o] = (n.x * 0.5 + 0.5) * 255; img.data[o + 1] = (n.y * 0.5 + 0.5) * 255; img.data[o + 2] = (n.z * 0.5 + 0.5) * 255; img.data[o + 3] = 255; }
  x.putImageData(img, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; });
const foamT = () => once('foam52', () => ctex(512, 512, (c, w, h) => { const R = rnd(5); c.clearRect(0, 0, w, h); for (let i = 0; i < 900; i++) { const a = R() * 6.283, r = 0.78 + (R() - 0.5) * 0.3 * R(); c.fillStyle = `rgba(255,255,255,${0.15 + R() * 0.5})`; c.beginPath(); c.ellipse(w / 2 + Math.cos(a) * r * w / 2, h / 2 + Math.sin(a) * r * h / 2, 3 + R() * 9, 2 + R() * 5, a, 0, 7); c.fill(); } }));
const streakT = () => once('streak52', () => ctex(256, 1024, (c, w, h) => { const R = rnd(99); for (let i = 0; i < 2600; i++) { const y = R() * h, x = w / 2 + (R() - 0.5) * w * (0.25 + 0.75 * y / h); const a = (0.25 + R() * 0.75) * (1 - Math.abs(x - w / 2) / (w / 2)); c.fillStyle = `rgba(255,${210 + R() * 45},${150 + R() * 80},${a})`; c.fillRect(x, y, 2 + R() * 6, 1 + R() * 2); } }));
const rockT = () => once('rock52', () => ctex(512, 512, (c, w, h) => { const R = rnd(31); c.fillStyle = '#8a7e70'; c.fillRect(0, 0, w, h); for (let i = 0; i < 140; i++) { c.fillStyle = `rgba(${R() < 0.5 ? '50,44,40' : '180,168,150'},${0.1 + R() * 0.22})`; c.beginPath(); c.ellipse(R() * w, R() * h, 10 + R() * 50, 6 + R() * 22, R() * 3, 0, 7); c.fill(); }
  for (let i = 0; i < 60; i++) { c.strokeStyle = 'rgba(30,26,22,0.45)'; c.lineWidth = 1 + R() * 2; let x = R() * w, y = R() * h; c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (R() - 0.5) * 50; y += R() * 34; c.lineTo(x, y); } c.stroke(); } }));
const sandT = () => once('sand52', () => ctex(256, 256, (c, w, h) => { const R = rnd(8); c.fillStyle = '#e8d2a0'; c.fillRect(0, 0, w, h); for (let i = 0; i < 4000; i++) { c.fillStyle = `rgba(${R() < 0.5 ? '150,120,70' : '255,245,210'},${R() * 0.2})`; c.fillRect(R() * w, R() * h, 2, 2); } }));
const flagT = () => once('flag52', () => ctex(256, 160, (c, w, h) => { c.fillStyle = '#16161c'; c.fillRect(0, 0, w, h); c.strokeStyle = '#f2ecdc'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(60, 120); c.lineTo(196, 44); c.moveTo(196, 120); c.lineTo(60, 44); c.stroke();
  c.fillStyle = '#f2ecdc'; c.beginPath(); c.arc(128, 72, 38, 0, 7); c.fill(); c.fillRect(106, 96, 44, 24); c.fillStyle = '#16161c'; c.beginPath(); c.arc(113, 70, 10, 0, 7); c.arc(143, 70, 10, 0, 7); c.fill(); c.fillRect(118, 104, 4, 16); c.fillRect(127, 104, 4, 16); c.fillRect(136, 104, 4, 16);
  c.fillStyle = '#d8402a'; c.beginPath(); c.moveTo(88, 52); c.quadraticCurveTo(128, 14, 168, 52); c.quadraticCurveTo(128, 40, 88, 52); c.fill(); }));
const labelT = (text, bg = '#6a4a28', fg = '#f4e2b0', w = 512, h = 96) => once('lab52' + text + bg, () => ctex(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 6; c.strokeRect(5, 5, w - 10, h - 10); c.fillStyle = fg; c.font = `900 ${Math.floor(h * 0.56)}px ${SANS}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, w / 2, h / 2 + 3, w - 40); }));
const glowT = () => once('glow52', () => ctex(128, 128, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.4, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); }));

// ---------- small builders ----------
const rope = (g, a, b, r = 0.09, mat) => { const A = V3(a), B = V3(b); const m = mesh(cyl(r, r, A.distanceTo(B), 6), mat || M(0x6a4e2c), false); m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); g.add(m); return m; };
const wallSeg = (g, [x1, z1], [x2, z2], y0, h, th, mat, cap) => { const len = Math.hypot(x2 - x1, z2 - z1); const m = put(g, mesh(bx(len, h, th), mat), [(x1 + x2) / 2, y0 + h / 2, (z1 + z2) / 2], [0, -Math.atan2(z2 - z1, x2 - x1), 0]); if (cap) put(g, mesh(rb(len + 0.1, 0.22, th + 0.35, 0.08), cap), [(x1 + x2) / 2, y0 + h + 0.08, (z1 + z2) / 2], [0, -Math.atan2(z2 - z1, x2 - x1), 0]); return m; };
function extr(pts, depth, mats, uv = 0.11) { const s = new THREE.Shape(); pts.forEach(([x, z], i) => i ? s.lineTo(x, z) : s.moveTo(x, z)); s.closePath(); const geo = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false }); geo.rotateX(Math.PI / 2);
  const u = geo.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * uv, u.getY(i) * uv); return mesh(geo, mats); }
function sail(g, w, h, [x, y, z], yaw = 0, bulge = 2.2) { const geo = new THREE.PlaneGeometry(w, h, 10, 8); const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) / w + 0.5, v = p.getY(i) / h + 0.5; p.setZ(i, Math.sin(u * Math.PI) * (0.35 + 0.65 * Math.sin(v * Math.PI)) * bulge); } geo.computeVertexNormals();
  const m = mesh(geo, std({ map: sailT(), roughness: 0.95, side: THREE.DoubleSide })); const piv = new THREE.Group(); piv.position.set(x, y, z); piv.rotation.y = Math.PI / 2 + yaw * D; m.position.y = -h / 2; piv.add(m); g.add(piv); return m; }

// ---------- props ----------
export function cannon52(S) { const g = new THREE.Group(); S.add(g); const wood = tmat(plankT(0x7a5230, 4), 1, 1), iron = std({ color: 0x24242a, roughness: 0.42, metalness: 0.75 });
  put(g, mesh(rb(1.9, 0.7, 3.0, 0.1), wood), [0, 0.85, 0]); for (const sx of [-1, 1]) { put(g, mesh(rb(0.3, 1.1, 2.6, 0.08), wood), [sx * 0.95, 1.15, 0.1]); for (const sz of [-0.9, 0.9]) put(g, mesh(cyl(0.5, 0.5, 0.3, 14), wood), [sx * 1.18, 0.5, sz], [0, 0, Math.PI / 2]); }
  const brl = new THREE.Group(); brl.position.set(0, 1.75, 0); g.add(brl); put(brl, mesh(cyl(0.46, 0.62, 4.4, 18), iron), [0, 0, 0.9], [Math.PI / 2, 0, 0]); put(brl, mesh(cyl(0.56, 0.56, 0.3, 18), iron), [0, 0, 3.05], [Math.PI / 2, 0, 0]); put(brl, mesh(sph(0.62, 14, 10), iron), [0, 0, -1.3]); put(brl, mesh(sph(0.22, 8, 6), iron), [0, 0, -1.95]);
  put(brl, mesh(cyl(0.66, 0.66, 0.2, 18), iron), [0, 0, -0.2], [Math.PI / 2, 0, 0]); put(brl, new THREE.Mesh(new THREE.CircleGeometry(0.34, 14), basic(0x050505)), [0, 0, 3.21]); const fuse = put(brl, mesh(cyl(0.04, 0.04, 0.6, 5), M(0xd8c8a0)), [0, 0.75, -0.9], [0.3, 0, 0]);
  return { g, brl, muzzle: () => brl.localToWorld(new THREE.Vector3(0, 0, 3.3)), fuse: () => brl.localToWorld(new THREE.Vector3(0, 1.05, -0.98)), recoil(k) { brl.position.z = -k * 0.7; brl.rotation.x = -k * 0.12; } }; }
export function barrel52(S, { r = 1.3, h = 3.0, label = null, open = false, col = 0x9a6a3a } = {}) { const g = new THREE.Group(); S.add(g); const prof = [...Array(9)].map((_, i) => new THREE.Vector2(r * (0.84 + 0.16 * Math.sin(i / 8 * Math.PI)), i / 8 * h));
  const wood = std({ map: (() => { const t = plankT(col, 8).clone(); t.rotation = Math.PI / 2; t.repeat.set(1, 2); t.needsUpdate = true; return t; })(), roughness: 0.85, side: THREE.DoubleSide }); put(g, mesh(new THREE.LatheGeometry(prof, 22), wood), [0, 0, 0]);
  const iron = std({ color: 0x3a3a40, roughness: 0.5, metalness: 0.7 }); for (const k of [0.12, 0.5, 0.88]) put(g, mesh(new THREE.TorusGeometry(r * (0.84 + 0.16 * Math.sin(k * Math.PI)) + 0.02, 0.07, 6, 26), iron), [0, k * h, 0], [Math.PI / 2, 0, 0]);
  put(g, mesh(new THREE.CircleGeometry(r * 0.84, 22), open ? basic(0x120c08) : tmat(plankT(col, 4), 1, 1), false), [0, open ? 0.25 : h - 0.06, 0], [-Math.PI / 2, 0, 0]);
  put(g, mesh(new THREE.CircleGeometry(r * 0.84, 22), tmat(plankT(col, 4), 1, 1), false), [0, 0.02, 0], [Math.PI / 2, 0, 0]);
  const lid = new THREE.Group(); g.add(lid); put(lid, mesh(cyl(r * 0.9, r * 0.9, 0.16, 22), tmat(plankT(col, 4), 1, 1)), [0, 0, 0]); put(lid, mesh(new THREE.TorusGeometry(0.28, 0.06, 6, 14, Math.PI), iron), [0, 0.08, 0]); lid.position.set(0, h + 0.04, 0); lid.visible = open;
  if (label) put(g, mesh(new THREE.PlaneGeometry(r * 1.3, r * 0.45), std({ map: labelT(label, '#e8dcc0', '#3a2a1a'), roughness: 0.9 }), false), [0, h * 0.5, r + 0.03]);
  return { g, lid, r, h }; }
export function coin52(S, r = 0.22) { const m = mesh(cyl(r, r, r * 0.22, 14), std({ color: 0xffc830, roughness: 0.25, metalness: 0.9, emissive: 0xa86a00, emissiveIntensity: 0.5 })); if (S) S.add(m); return m; }
export function chest52(S) { const g = new THREE.Group(); S.add(g); const wood = tmat(plankT(0x7a4a26, 4), 1, 1), band = std({ color: 0xd8a830, roughness: 0.35, metalness: 0.8 });
  put(g, mesh(rb(3.4, 1.7, 2.2, 0.08), wood), [0, 0.85, 0]); for (const x of [-1.2, 0, 1.2]) put(g, mesh(bx(0.24, 1.74, 2.26), band), [x, 0.85, 0]); put(g, mesh(rb(0.5, 0.6, 0.12, 0.05), band), [0, 1.35, 1.14]);
  const lid = new THREE.Group(); lid.position.set(0, 1.7, -1.1); g.add(lid); const lm = put(lid, mesh(new THREE.CylinderGeometry(1.1, 1.1, 3.4, 16, 1, false, 0, Math.PI), wood), [0, 0, 1.1]); lm.rotation.z = Math.PI / 2;
  for (const x of [-1.2, 0, 1.2]) { const b = put(lid, mesh(new THREE.CylinderGeometry(1.13, 1.13, 0.24, 16, 1, false, 0, Math.PI), band), [x, 0, 1.1]); b.rotation.set(0, 0, Math.PI / 2); }
  const gold = std({ color: 0xffc830, roughness: 0.25, metalness: 0.9, emissive: 0xb87400, emissiveIntensity: 0.6 }); const pile = new THREE.Group(); g.add(pile); const pm = put(pile, mesh(sph(1.2, 14, 8, 0, 6.283, 0, Math.PI / 2), gold), [0, 1.3, 0]); pm.scale.set(1.25, 0.5, 0.78);
  const R = rnd(9); for (let i = 0; i < 16; i++) put(pile, mesh(cyl(0.2, 0.2, 0.05, 10), gold), [(R() - 0.5) * 2.6, 1.55 + R() * 0.4, (R() - 0.5) * 1.5], [R() * 3, R() * 3, R() * 3]);
  const halo = glow44(0xffd060, 3.2, 0); halo.position.set(0, 2.2, 0); g.add(halo); const L = new THREE.PointLight(0xffc850, 0, 16, 1.6); L.position.set(0, 2.6, 0.4); g.add(L); pile.visible = false;
  return { g, lid, open(k) { lid.rotation.x = -k * 1.9; pile.visible = k > 0.05; }, glow(k) { halo.material.opacity = Math.min(0.9, k * 0.45); L.intensity = k * 14; } }; }
export function mop52(S) { const g = new THREE.Group(); S.add(g); put(g, mesh(cyl(0.09, 0.09, 5.2, 8), M(0xb8905a)), [0, -1.2, 0]); const R = rnd(12); const m = M(0xe8e2d0, { roughness: 1 }); put(g, mesh(cyl(0.3, 0.42, 0.35, 10), M(0x7a5a38)), [0, -3.8, 0]);
  for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; put(g, mesh(cyl(0.09, 0.06, 1.0, 5), m, false), [Math.cos(a) * 0.32, -4.4, Math.sin(a) * 0.32], [Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5]); } return { g }; }
export const water52 = (o = {}) => new THREE.MeshStandardMaterial({ color: 0x3aa8e8, roughness: 0.12, metalness: 0.1, transparent: true, opacity: 0.8, emissive: 0x0a4a8a, emissiveIntensity: 0.55, ...o });

// a tapering chain of spheres along an arch between two world points
export function chain52(S, n = 34, mat, { r0 = 1.7, r1 = 0.45, cast = true } = {}) { const geo = sph(1, 12, 9); const ms = [...Array(n)].map(() => { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = true; m.frustumCulled = false; S.add(m); return m; });
  const A = new THREE.Vector3(), B = new THREE.Vector3(), Cc = new THREE.Vector3(); const pts = ms.map(() => new THREE.Vector3());
  return { ms, pts, n, hide() { ms.forEach(m => m.visible = false); },
    path(from, to, { up = 0, side = [0, 0, 0], wig = 0.6, t = 0, r = 1, ph = 0, k = 1 } = {}) { A.set(...from); B.set(...to); Cc.copy(A).add(B).multiplyScalar(0.5); Cc.x += side[0]; Cc.y += up + side[1]; Cc.z += side[2];
      ms.forEach((m, j) => { const a = j / (n - 1), u = (1 - Math.pow(1 - a, 1.6)) * k, v = 1 - u; const p = pts[j]; p.set(v * v * A.x + 2 * v * u * Cc.x + u * u * B.x, v * v * A.y + 2 * v * u * Cc.y + u * u * B.y, v * v * A.z + 2 * v * u * Cc.z + u * u * B.z);
        const w = wig * Math.sin(Math.min(1, u * 1.4) * Math.PI) * (0.4 + 0.6 * u); p.x += Math.sin(u * 7 - t * 2.6 + ph) * w; p.y += Math.cos(u * 5 - t * 2.1 + ph * 2) * w * 0.6; p.z += Math.cos(u * 6 - t * 2.3 + ph) * w; m.visible = true; m.position.copy(p); m.scale.setScalar(r * (r0 + (r1 - r0) * a)); }); return pts; },
    tip() { return pts[n - 1]; }, at(a) { return pts[Math.max(0, Math.min(n - 1, Math.round(a * (n - 1))))]; } }; }

// ---------- the kraken ----------
export function kraken52(S, { s = 1, bandana = false, name = 'kraken', col = 0xc44aa6, n = 34 } = {}) { const root = new THREE.Group(); root.name = name; S.add(root); root.scale.setScalar(s); const bd = new THREE.Group(); root.add(bd);
  const skin = std({ map: skinT(col, '70,20,90'), roughness: 0.42, metalness: 0.05, emissive: 0x4a1238, emissiveIntensity: 0.55 }); const dark = M(shade(col, 0.55), { roughness: 0.5 });
  const mant = put(bd, mesh(sph(1, 36, 26), skin), [0, 9, 0]); mant.scale.set(9, 11, 8.5); put(bd, mesh(cyl(8.2, 9.0, 5, 28), skin), [0, 0.5, 0]); put(bd, mesh(cyl(9.0, 7.6, 40, 28), skin, false), [0, -22, 0]);
  for (const sx of [-1, 1]) { const f = put(bd, mesh(sph(1, 14, 10), skin), [sx * 8.6, 15, -1]); f.scale.set(2.6, 3.4, 0.7); f.rotation.z = -sx * 0.5; }
  const eyes = [-1, 1].map(sx => { const e = new THREE.Group(); e.position.set(sx * 3.7, 8.2, 6.9); e.rotation.y = sx * 0.22; bd.add(e); const sc = put(e, mesh(sph(2.15, 22, 16), std({ color: 0xfff3b0, roughness: 0.25, emissive: 0xffe080, emissiveIntensity: 0.35 })), [0, 0, 0]); sc.scale.z = 0.7;
    const pu = put(e, new THREE.Mesh(sph(1, 14, 10), basic(0x0a0a10)), [0, 0, 1.25]); pu.scale.set(0.55, 1.2, 0.4); const hi = put(e, new THREE.Mesh(sph(0.3, 8, 6), basic(0xffffff)), [0.45, 0.6, 1.62]);
    const sp = glow44(0xffffff, 2.4, 0); sp.position.set(-0.3, 0.3, 1.9); e.add(sp); const lid = put(e, mesh(sph(2.22, 20, 10, 0, 6.283, 0, Math.PI / 2), dark), [0, 0, 0]); lid.scale.z = 0.72; lid.rotation.x = -1.5;
    const brow = put(bd, mesh(rb(4.8, 1.1, 1.8, 0.4), dark), [sx * 3.7, 10.6, 7.3]); return { e, pu, hi, sp, lid, brow, sx }; });
  const mouth = put(bd, new THREE.Mesh(sph(1, 16, 12), basic(0x2a0614)), [0, 3.9, 7.35]); mouth.scale.set(0.01, 0.01, 0.6);
  const blush = [-1, 1].map(sx => { const b = put(bd, new THREE.Mesh(new THREE.CircleGeometry(1.3, 16), basic(0xff8ab0, { transparent: true, opacity: 0, depthWrite: false })), [sx * 6.0, 5.4, 6.3]); b.rotation.y = sx * 0.75; return b; });
  if (bandana) { const red = std({ color: 0xd83a2e, roughness: 0.8 }); const cap = put(bd, mesh(sph(1, 28, 12, 0, 6.283, 0, Math.PI * 0.36), red), [0, 9, 0]); cap.scale.set(9.25, 11.25, 8.75); put(bd, mesh(new THREE.TorusGeometry(8.35, 0.5, 8, 30), red), [0, 13.9, 0], [Math.PI / 2, 0, 0]).scale.set(1, 0.95, 1);
    for (const [x, y, z, r] of [[5.2, 13.6, -6.4, 1.2], [6.6, 12.2, -7.4, 0.9], [7.6, 10.6, -7.6, 0.7]]) put(bd, mesh(sph(r, 10, 8), red), [x, y, z]); }
  const goldM = std({ color: 0xffc830, roughness: 0.22, metalness: 0.95, emissive: 0xc88400, emissiveIntensity: 0.7 }); const arms = [...Array(8)].map(() => chain52(S, n, skin, { r0: 1.75 * s, r1: 0.42 * s })); const P = { y: 0, mood: 0 }; let lastT = 0;
  const K = { root, bd, eyes, arms, skin, goldM,
    pose(p = {}) { Object.assign(P, { y: 0, tilt: 0, roll: 0, turn: 0, squash: 0, mouth: 0, mood: 0, look: [0, 0], blush: 0, spark: 0, lid: 0 }, p); bd.position.y = P.y; bd.rotation.set(P.tilt * D, P.turn * D, P.roll * D); bd.scale.set(1 + P.squash * 0.5, 1 - P.squash, 1 + P.squash * 0.5);
      mouth.scale.set(0.01 + P.mouth * 2.4, 0.01 + P.mouth * 2.0, 0.6); const mo = P.mood; eyes.forEach(E => { E.brow.rotation.z = E.sx * mo * 0.5; E.brow.position.y = 10.9 - Math.max(0, mo) * 1.0 + Math.max(0, -mo) * 0.9; E.brow.position.x = E.sx * 3.7;
        E.pu.position.set(P.look[0] * 0.8, P.look[1] * 0.8, 1.25); E.pu.scale.set(0.55 + P.spark * 0.75, 1.2 + P.spark * 0.1, 0.4); E.hi.scale.setScalar(1 + P.spark * 1.6); E.sp.material.opacity = P.spark * 0.9; E.lid.rotation.x = -1.5 + P.lid * 1.5; });
      blush.forEach(b => b.material.opacity = P.blush * 0.7); return K; },
    sock(i) { const a = i / 8 * 6.283 + 0.39; return [root.position.x + Math.cos(a) * 7.4 * s, root.position.y + (P.y - 1.5) * s, root.position.z + Math.sin(a) * 7.4 * s]; },
    arm(i, o) { return arms[i].path(o.from || K.sock(i), o.to, { ph: i * 1.7, ...o }); }, hide(i) { arms[i].hide(); },
    gold(i, k) { arms[i].ms.forEach((m, j) => { m.material = j / (n - 1) >= 1 - k * 1.02 ? goldM : skin; }); },
    headPos() { return bd.localToWorld(new THREE.Vector3(0, 8.2, 7.5)); }, mouthPos() { return bd.localToWorld(new THREE.Vector3(0, 3.9, 8.2)); }, top() { return bd.localToWorld(new THREE.Vector3(0, 20, 0)); },
    update(t) { lastT = t; const b = 1 + Math.sin(t * 1.7) * 0.012; mant.scale.set(9 * b, 11 / b, 8.5 * b); const bl = (t * 0.31 + 0.3) % 1 < 0.035 ? 0.15 : 1; eyes.forEach(E => E.e.scale.y = bl); } };
  K.pose({}); return K; }

// ---------- water effects ----------
export function waterHand52(S) { const g = new THREE.Group(); S.add(g); const wm = water52(); const col = put(g, mesh(cyl(2.4, 3.6, 1, 18), wm, false), [0, -0.5, 0]); const palm = put(g, mesh(sph(1, 20, 12), wm, false), [0, -0.9, 0]); palm.scale.set(4.6, 1.3, 4.2);
  const fingers = [[-3.2, -3.4, 0.25], [-1.1, -4.0, 0.08], [1.1, -4.0, -0.08], [3.2, -3.4, -0.25], [4.4, -0.4, -1.25]].map(([x, z, ry], i) => { const f = new THREE.Group(); f.position.set(x, -0.6, z); f.rotation.y = ry; g.add(f); const segs = []; let par = f;
    for (let k = 0; k < 3; k++) { const j = new THREE.Group(); j.position.set(0, 0, k ? -1.9 : 0); par.add(j); const m = put(j, mesh(sph(1, 12, 8), wm, false), [0, 0, -0.95]); m.scale.set(0.95 - k * 0.14, 0.9 - k * 0.12, 1.25); segs.push(j); par = j; } return segs; });
  const foam = put(g, new THREE.Mesh(new THREE.PlaneGeometry(1, 1), basic(0xffffff, { map: foamT(), transparent: true, opacity: 0.85, depthWrite: false })), [0, 0, 0], [-Math.PI / 2, 0, 0]); g.visible = false;
  return { g, set([x, y, z], curl = 0.3, k = 1, yaw = 0) { g.visible = k > 0.01; const top = SEA + (y - SEA) * k; g.position.set(x, top, z); g.rotation.y = yaw; const hgt = Math.max(0.1, top - SEA - 0.6); col.scale.set(1, hgt, 1); col.position.y = -0.6 - hgt / 2;
      fingers.forEach((sg, i) => sg.forEach((j, q) => { j.rotation.x = (i === 4 ? 0.5 : 1) * curl * (q ? 0.9 : 0.75); })); foam.position.y = SEA - top + 0.08; foam.scale.setScalar(11 + k * 5); } }; }
export function wave52(S, { w = 200 } = {}) { const g = new THREE.Group(); S.add(g); const wm = water52({ opacity: 0.88, side: THREE.DoubleSide }); const body = put(g, mesh(new THREE.CylinderGeometry(1, 1, w, 28, 1, false, 0, Math.PI), wm, false), [0, 0, 0]); body.rotation.set(0, 0, Math.PI / 2);
  const R = rnd(27); const fm = basic(0xffffff, { transparent: true, opacity: 0.92 }); const foam = [...Array(70)].map((_, i) => { const f = put(g, new THREE.Mesh(sph(1, 8, 6), fm), [(i / 69 - 0.5) * w, 1, 0]); f.userData = [1.2 + R() * 1.6, R() * 6]; return f; }); g.visible = false;
  return { g, set(z, h, x = 0, t = 0, th = h * 0.5) { g.visible = h > 0.05; g.position.set(x, SEA - 0.2, z); body.scale.set(h, 1, th); foam.forEach(f => { const [s0, ph] = f.userData; f.position.y = h * 0.98 + Math.sin(t * 5 + ph) * 0.5; f.position.z = Math.cos(t * 3 + ph) * 0.8; f.scale.setScalar(s0 * Math.min(1, h / 6)); }); } }; }
export function splash52(S, n = 30, col = 0xeaf6ff) { const ps = [...Array(n)].map(() => { const o = new THREE.Mesh(sph(0.2, 6, 4), basic(col, { transparent: true, opacity: 0.9 })); o.visible = false; S.add(o); return o; });
  return (t, t0, [x, y, z], k = 1) => ps.forEach((o, i) => { const u = t - t0; const life = 1.1 + (i % 4) * 0.12; o.visible = u >= 0 && u < life; if (!o.visible) return; const a = i * 2.39, sp = (1.5 + (i * 0.37 % 1) * 3.4) * k; o.position.set(x + Math.cos(a) * sp * u, y + (5 + (i % 5) * 1.4) * k * u - 9.8 * u * u, z + Math.sin(a) * sp * u); o.scale.setScalar((1 - u / life) * (0.8 + (i % 3) * 0.5) * k); }); }
export function bubbles52(S, n = 40) { const R = rnd(n); const ps = [...Array(n)].map(() => { const o = new THREE.Mesh(sph(1, 8, 6), basic(0xf2fbff, { transparent: true, opacity: 0.85 })); o.visible = false; S.add(o); return [o, R() * 6.283, Math.sqrt(R()), R(), 0.25 + R() * 0.55]; });
  return (t, [x, z], k = 1, r = 8) => ps.forEach(([o, a, rr, ph, sz], i) => { o.visible = i / n < k; if (!o.visible) return; const u = (t * (0.9 + ph) + ph) % 1; o.position.set(x + Math.cos(a) * rr * r, SEA + u * 1.6 * (0.5 + k), z + Math.sin(a) * rr * r); o.scale.setScalar(sz * (0.5 + k) * Math.sin(u * Math.PI)); }); }
export function ring52(S) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), basic(0xffffff, { map: foamT(), transparent: true, opacity: 0, depthWrite: false })); m.rotation.x = -Math.PI / 2; S.add(m);
  return (t, t0, [x, z], r = 20, life = 1.6) => { const u = (t - t0) / life; m.visible = u >= 0 && u < 1; if (!m.visible) return; m.position.set(x, SEA + 0.1, z); m.scale.setScalar(r * 2 * (0.25 + 0.75 * (1 - Math.pow(1 - u, 2)))); m.material.opacity = 0.9 * (1 - u); }; }

// ---------- the inside of a barrel (path D) ----------
export function barrelIn52(S) { S.background = new THREE.Color(0x0c0806); S.fog = null; const g = new THREE.Group(); S.add(g); const wood = std({ map: (() => { const t = plankT(0x8a5c30, 8).clone(); t.rotation = Math.PI / 2; t.repeat.set(2, 5); t.needsUpdate = true; return t; })(), roughness: 0.9, side: THREE.BackSide });
  put(g, mesh(cyl(5.4, 5.0, 9, 26, true), wood, false), [0, 4.2, 0]); put(g, mesh(new THREE.CircleGeometry(5.1, 26), tmat(plankT(0x7a4e28, 6), 2, 2), false), [0, -0.02, 0], [-Math.PI / 2, 0, 0]); put(g, mesh(new THREE.CircleGeometry(5.5, 26), tmat(plankT(0x6a4424, 6), 2, 2, { side: THREE.DoubleSide }), false), [0, 8.4, 0], [Math.PI / 2, 0, 0]);
  const iron = std({ color: 0x2a2a30, roughness: 0.5, metalness: 0.7 }); for (const y of [1.6, 6.4]) put(g, mesh(new THREE.TorusGeometry(5.16, 0.1, 6, 30), iron, false), [0, y, 0], [Math.PI / 2, 0, 0]);
  const slit = basic(0xffd89a, { transparent: true, opacity: 0.9 }); for (const [a, y, h] of [[2.3, 4.4, 5.6], [3.5, 3.6, 4.2], [4.3, 5.0, 3.4]]) put(g, new THREE.Mesh(new THREE.PlaneGeometry(0.08, h), slit), [Math.cos(a) * 5.08, y, Math.sin(a) * 5.08], [0, -a + Math.PI / 2 + Math.PI, 0]);
  S.add(new THREE.HemisphereLight(0x8a6a4a, 0x1a100a, 0.5)); const warm = new THREE.SpotLight(0xffc880, 60, 30, 0.5, 0.6, 1.2); warm.position.set(-3.4, 7.8, 1.4); warm.target.position.set(0.4, 2, 0); S.add(warm); S.add(warm.target); const fill = new THREE.PointLight(0xffb070, 5, 14, 1.6); fill.position.set(1.5, 3, 3.4); S.add(fill);
  const mg = new THREE.PointLight(0x5aff8a, 0, 16, 1.5); mg.position.set(0, 2.4, 1.2); S.add(mg); const R = rnd(4); const dust = [...Array(26)].map(() => { const d = put(g, new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT(), color: 0xffe0a8, transparent: true, opacity: 0.4, depthWrite: false })), [(R() - 0.5) * 6, R() * 7, (R() - 0.5) * 6]); d.scale.setScalar(0.08 + R() * 0.1); d.userData = [R() * 6, d.position.y]; return d; });
  return { g, glow(k) { mg.intensity = k * 6; }, update(t) { dust.forEach(d => { d.position.y = d.userData[1] + Math.sin(t * 0.5 + d.userData[0]) * 0.3; }); } }; }

// ---------- islands ----------
function palm(g, x, y, z, h = 12, seed = 1) { const R = rnd(seed + 3); const p = new THREE.Group(); p.position.set(x, y, z); p.rotation.y = R() * 6; g.add(p); const tr = M(0x8a6a44); let px = 0; for (let i = 0; i < 5; i++) { const m = put(p, mesh(cyl(0.5 - i * 0.05, 0.58 - i * 0.05, h / 5 + 0.2, 7), tr, false), [px, (i + 0.5) * h / 5, 0]); m.rotation.z = -0.1 * i; px += Math.sin(0.1 * i) * h / 5; }
  const lf = M(0x3a8a3a, { side: THREE.DoubleSide }); for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283; const f = put(p, mesh(new THREE.ConeGeometry(1.2, h * 0.55, 4), lf, false), [px + Math.cos(a) * h * 0.2, h - 0.6, Math.sin(a) * h * 0.2]); f.scale.z = 0.14; f.rotation.set(0, -a, -Math.PI / 2 - 0.5); f.rotation.order = 'YXZ'; } return p; }
function isle(g, x, z, r, h, { palms = 3, seed = 1, sand = true } = {}) { const R = rnd(seed * 7 + 1); const rock = tmat(rockT(), 3, 2); const m = put(g, mesh(sph(r, 22, 12, 0, 6.283, 0, Math.PI / 2), rock, false), [x, SEA - 0.5, z]); m.scale.set(1, h / r, 0.8);
  for (let i = 0; i < 3; i++) { const rr = r * (0.3 + R() * 0.3); const b = put(g, mesh(sph(rr, 14, 8, 0, 6.283, 0, Math.PI / 2), rock, false), [x + (R() - 0.5) * r * 1.6, SEA - 0.5, z + (R() - 0.5) * r]); b.scale.y = (h * (0.3 + R() * 0.5)) / rr; }
  if (sand) put(g, mesh(cyl(r * 1.25, r * 1.4, 1.2, 26), tmat(sandT(), 6, 6), false), [x, SEA + 0.1, z]).scale.z = 0.8; for (let i = 0; i < palms; i++) { const a = R() * 6.283; palm(g, x + Math.cos(a) * r * 1.05, SEA + 0.6, z + Math.sin(a) * r * 0.8, 10 + R() * 6, seed + i); } }

// ---------- the world ----------
export function barnacle52(S, { time = 'golden', sunPos = [-14, 14, -2], area = 70, hemi = 1.15 } = {}) {
  const sun = dayLight(S, { golden: time === 'golden', dusk: time === 'dusk', sunPos, area, hemi }); sun.shadow.camera.far = 300; Object.assign(sun.shadow.camera, { left: -area, right: area, top: area, bottom: -area }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.mapSize.set(4096, 4096);
  if (S.fog) { S.fog.near = 150; S.fog.far = 900; }
  const g = new THREE.Group(); S.add(g); const R = rnd(52); const ups = []; const dusk = time === 'dusk';
  // --- the sea ---
  const wn = waterN(); wn.repeat.set(110, 110); const seaM = new THREE.MeshStandardMaterial({ color: dusk ? 0x2a3a6e : 0x1f6f92, roughness: 0.42, metalness: 0.2, normalMap: wn, normalScale: new THREE.Vector2(0.28, 0.28), emissive: dusk ? 0x221a38 : 0x0a3040, emissiveIntensity: 0.6 });
  const sea = mesh(new THREE.PlaneGeometry(6000, 6000), seaM, false); sea.rotation.x = -Math.PI / 2; sea.position.y = SEA; g.add(sea);
  const sd = new THREE.Vector3(sunPos[0], 0, sunPos[2]).normalize(); const glit = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), basic(0xffd8a0, { map: streakT(), transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  glit.position.set(sd.x * 470, SEA + 0.06, sd.z * 470); glit.rotation.set(-Math.PI / 2, 0, -Math.atan2(sd.x, -sd.z)); glit.scale.set(150, 900, 1); g.add(glit);
  const hullFoam = put(g, new THREE.Mesh(new THREE.PlaneGeometry(1, 1), basic(0xffffff, { map: foamT(), transparent: true, opacity: 0.7, depthWrite: false })), [2, SEA + 0.07, 0], [-Math.PI / 2, 0, 0]); hullFoam.scale.set(96, 30, 1);
  const caps = [...Array(46)].map(() => { const c = put(g, new THREE.Mesh(new THREE.PlaneGeometry(1, 1), basic(0xffffff, { map: foamT(), transparent: true, opacity: 0.5, depthWrite: false })), [(R() - 0.5) * 520, SEA + 0.05, (R() - 0.5) * 520], [-Math.PI / 2, 0, R() * 3]); c.userData = [6 + R() * 12, R() * 6]; if (Math.abs(c.position.x) < 50 && Math.abs(c.position.z) < 20) c.position.z += 60; return c; });
  // --- hull + decks ---
  const OUT = [[-36, -6.5], [-20, -8], [22, -8], [34, -4.5], [42, 0], [34, 4.5], [22, 8], [-20, 8], [-36, 6.5]];
  const hullM = tmat(plankT(0x6a4226, 8, 0.4), 1, 1), deckM = tmat(plankT(0xb08652, 8, 0.32), 1, 1), trimM = M(0xa02a26, { roughness: 0.6 }), goldM = std({ color: 0xe0b040, roughness: 0.35, metalness: 0.7 }), darkM = tmat(plankT(0x54341e, 8, 0.4), 1, 1);
  put(g, extr(OUT, 10, [deckM, hullM]), [0, 0, 0]); const stripe = put(g, extr(OUT, 1.0, trimM), [0, -0.9, 0]); stripe.scale.set(1.004, 1, 1.012); const st2 = put(g, extr(OUT, 0.22, goldM), [0, -2.1, 0]); st2.scale.set(1.005, 1, 1.014);
  put(g, extr([[-36, -6.5], [-20, -8], [-20, 8], [-36, 6.5]], 3.2, [deckM, darkM]), [0, 3.2, 0]); put(g, extr([[22, -8], [34, -4.5], [42, 0], [34, 4.5], [22, 8]], 2.6, [deckM, darkM]), [0, 2.6, 0]);
  const railM = tmat(plankT(0x7a4c28, 4, 0.4), 6, 1), capM = M(0x4a2c18, { roughness: 0.55 });
  wallSeg(g, [-20, 8], [22, 8], 0, 1.5, 0.4, railM, capM);                                                    // near rail
  for (const [a, b] of [[-20, -13.4], [-10.6, 4.6], [7.4, 13.6], [16.4, 22]]) wallSeg(g, [a, -8], [b, -8], 0, 1.5, 0.4, railM, capM);     // far rail with three gun gaps (x -12, 6, 15)
  for (const s of [-1, 1]) { wallSeg(g, [22, s * 8], [34, s * 4.5], 2.6, 1.3, 0.4, railM, capM); wallSeg(g, [34, s * 4.5], [42, 0], 2.6, 1.3, 0.4, railM, capM); wallSeg(g, [-36, s * 6.5], [-20, s * 8], 3.2, 1.4, 0.4, railM, capM); }
  wallSeg(g, [-36, -6.5], [-36, 6.5], 3.2, 1.4, 0.4, railM, capM);
  for (let z = -4.4; z <= 4.41; z += 1.1) put(g, mesh(cyl(0.12, 0.16, 1.2, 8), capM), [-20.3, 3.8, z]); put(g, mesh(rb(0.4, 0.2, 9.4, 0.08), capM), [-20.3, 4.45, 0]);
  // cabin front (x -20): door, lit windows, lanterns, name board
  put(g, mesh(rb(0.16, 2.9, 2.0, 0.06), tmat(plankT(0x3a2414, 4, 0.5), 1, 1)), [-19.95, 1.45, 0]); put(g, mesh(sph(0.12, 8, 6), goldM), [-19.82, 1.5, 0.7]);
  for (const z of [-4.0, 4.0]) { put(g, new THREE.Mesh(new THREE.CircleGeometry(0.72, 20), basic(0xffd890)), [-19.97, 1.85, z], [0, Math.PI / 2, 0]); put(g, mesh(new THREE.TorusGeometry(0.76, 0.1, 6, 20), goldM), [-19.95, 1.85, z], [0, Math.PI / 2, 0]); }
  const lanterns = []; const lantern = (x, y, z, i = 9) => { put(g, mesh(cyl(0.22, 0.26, 0.5, 8), std({ color: 0xffe0a0, emissive: 0xffb050, emissiveIntensity: 1.6 }), false), [x, y, z]); put(g, mesh(new THREE.ConeGeometry(0.34, 0.3, 8), capM), [x, y + 0.4, z]); put(g, mesh(cyl(0.3, 0.3, 0.08, 8), capM), [x, y - 0.28, z]);
    if (i) { const L = new THREE.PointLight(0xffb060, i, 20, 1.7); L.position.set(x + 0.5, y, z); g.add(L); lanterns.push(L); } };
  lantern(-19.6, 2.75, -1.7, 9); lantern(-19.6, 2.75, 1.7, 0); lantern(0.95, 6.2, 0, 6); lantern(-36.6, 7.6, 0, 0); put(g, mesh(cyl(0.1, 0.1, 3, 6), capM), [-36.4, 6.0, 0]);
  put(g, mesh(new THREE.PlaneGeometry(7.6, 1.1), std({ map: labelT('LUCKY BARNACLE'), roughness: 0.85 }), false), [-20.06, 3.86, 0], [0, Math.PI / 2, 0]);
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) put(g, mesh(rb(0.85, 0.8 * (4 - i), 2.6, 0.05), darkM), [-19.55 + i * 0.85 + 0.0, 0.4 * (4 - i), s * 6.5]);
  // wheel
  const wheel = new THREE.Group(); wheel.position.set(-25, 5.6, 0); g.add(wheel); put(g, mesh(rb(0.5, 2.3, 0.9, 0.1), darkM), [-25.4, 4.35, 0]); put(wheel, mesh(new THREE.TorusGeometry(1.25, 0.13, 8, 26), capM), [0, 0, 0], [0, Math.PI / 2, 0]); for (let i = 0; i < 8; i++) put(wheel, mesh(cyl(0.07, 0.07, 3.1, 6), capM), [0, 0, 0], [i / 8 * Math.PI, 0, 0]); put(wheel, mesh(sph(0.26, 10, 8), goldM), [0, 0, 0]);
  // masts, yards, sails
  const mastM = tmat(plankT(0x8a6238, 8, 0.25), 1, 6), yardM = M(0x5a3a20, { roughness: 0.7 });
  put(g, mesh(cyl(0.62, 0.78, 28.4, 14), mastM), [0, 14.2, 0]); put(g, mesh(cyl(0.95, 0.95, 0.5, 14), capM), [0, 0.25, 0]);
  const top = new THREE.Group(); top.position.set(0, 28, 0); g.add(top); put(top, mesh(cyl(0.36, 0.6, 20, 12), mastM), [0, 10, 0]);
  const stave = std({ map: (() => { const t = plankT(0x8a5c30, 8).clone(); t.rotation = Math.PI / 2; t.repeat.set(1, 4); t.needsUpdate = true; return t; })(), roughness: 0.85, side: THREE.DoubleSide });
  put(top, mesh(cyl(2.3, 2.3, 0.25, 22), stave), [0, 3.9, 0]); put(top, mesh(cyl(2.45, 2.2, 1.7, 22, true), stave), [0, 4.85, 0]); put(top, mesh(new THREE.TorusGeometry(2.45, 0.11, 6, 26), capM), [0, 5.7, 0], [Math.PI / 2, 0, 0]); put(top, mesh(new THREE.TorusGeometry(2.25, 0.09, 6, 26), std({ color: 0x3a3a40, metalness: 0.7, roughness: 0.5 })), [0, 4.3, 0], [Math.PI / 2, 0, 0]);
  const tyard = new THREE.Group(); tyard.position.set(0, 16.5, 0); tyard.rotation.y = 24 * D; top.add(tyard); put(tyard, mesh(cyl(0.2, 0.2, 14, 8), yardM), [0, 0, 0], [Math.PI / 2, 0, 0]); const sails = [sail(tyard, 12.5, 7, [0.35, 0, 0], 0, 1.6)];
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 3.3, 10, 4), std({ map: flagT(), roughness: 0.9, side: THREE.DoubleSide })); flag.position.set(2.8, 18.2, 0); top.add(flag); const fp0 = flag.geometry.attributes.position.array.slice();
  const myard = new THREE.Group(); myard.position.set(0, 26.2, 0); myard.rotation.y = 24 * D; g.add(myard); put(myard, mesh(cyl(0.28, 0.28, 26, 8), yardM), [0, 0, 0], [Math.PI / 2, 0, 0]); sails.push(sail(myard, 23, 14.5, [0.5, 0, 0], 0, 2.6));
  const mastX = (x, y0, h, yy, yl, sh) => { put(g, mesh(cyl(0.34, 0.62, h, 12), mastM), [x, y0 + h / 2, 0]); const y = new THREE.Group(); y.position.set(x, y0 + yy, 0); y.rotation.y = 24 * D; g.add(y); put(y, mesh(cyl(0.22, 0.22, yl, 8), yardM), [0, 0, 0], [Math.PI / 2, 0, 0]); sails.push(sail(y, yl - 2.5, sh, [0.45, 0, 0], 0, 2.0));
    for (const s of [-1, 1]) { const A = [x - 3.4, y0 + 1.4, s * (x > 0 ? 6.9 : 7.2)], B = [x + 3.4, y0 + 1.4, s * (x > 0 ? 6.0 : 7.6)], Cp = [x, y0 + yy - 1, s * 0.6]; const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute([...A, ...B, ...Cp], 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0.5, 1], 2)); geo.computeVertexNormals();
      g.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: netT(), alphaTest: 0.4, side: THREE.DoubleSide, roughness: 1 }))); rope(g, A, Cp, 0.08); rope(g, B, Cp, 0.08); } };
  mastX(28, 2.6, 34, 24, 19, 11.5); mastX(-29, 3.2, 28, 20, 15, 9.5);
  for (const s of [-1, 1]) { const A = [-9, 1.5, s * 8.1], B = [-2.5, 1.5, s * 8.1], Cp = [0, 30, s * 0.9]; const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute([...A, ...B, ...Cp], 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0.5, 1], 2)); geo.computeVertexNormals();
    const nm = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: (() => { const t = netT().clone(); t.repeat.set(1, 1.6); t.needsUpdate = true; return t; })(), alphaTest: 0.4, side: THREE.DoubleSide, roughness: 1 })); nm.castShadow = true; g.add(nm); rope(g, A, Cp, 0.1); rope(g, B, Cp, 0.1); }
  rope(g, [0, 47.5, 0], [28, 36.4, 0], 0.07); rope(g, [28, 36.4, 0], [53, 7.2, 0], 0.07); rope(g, [0, 28, 0], [-29, 31, 0], 0.07); rope(g, [-29, 31, 0], [-36, 4.6, 0], 0.07);
  // bowsprit + figurehead + anchor
  rope(g, [39, 3.0, 0], [54, 7.4, 0], 0.4, mastM); put(g, mesh(new THREE.ConeGeometry(1.2, 2.6, 10), goldM), [43.2, 1.2, 0], [0, 0, -Math.PI / 2 + 0.5]); put(g, mesh(sph(1.0, 12, 10), goldM), [42.2, 0.4, 0]);
  const iron = std({ color: 0x2c2c32, roughness: 0.5, metalness: 0.7 }); const anc = new THREE.Group(); anc.position.set(31, -1.6, 6.4); anc.rotation.y = -0.28; g.add(anc); put(anc, mesh(cyl(0.16, 0.16, 3.6, 8), iron), [0, 0, 0]); put(anc, mesh(new THREE.TorusGeometry(1.2, 0.17, 6, 16, Math.PI), iron), [0, -1.7, 0], [0, 0, Math.PI]); put(anc, mesh(cyl(0.12, 0.12, 2.2, 6), iron), [0, 1.5, 0], [0, 0, Math.PI / 2]); put(anc, mesh(new THREE.TorusGeometry(0.3, 0.08, 6, 12), iron), [0, 2.0, 0]);
  // deck dressing
  put(g, mesh(new THREE.PlaneGeometry(5, 4.6), tmat(grateT(), 2, 2), false), [11, 0.04, 0], [-Math.PI / 2, 0, 0]); put(g, mesh(rb(5.5, 0.18, 0.35, 0.05), capM), [11, 0.09, 2.45]); put(g, mesh(rb(5.5, 0.18, 0.35, 0.05), capM), [11, 0.09, -2.45]); put(g, mesh(rb(0.35, 0.18, 5.2, 0.05), capM), [8.4, 0.09, 0]); put(g, mesh(rb(0.35, 0.18, 5.2, 0.05), capM), [13.6, 0.09, 0]);
  const cannons = [-12, 6, 15].map(x => { const c = cannon52(g); c.g.position.set(x, 0, -5.6); c.g.rotation.y = Math.PI; return c; }); for (const x of [-12, 6, 15]) for (const [dx, dy] of [[0, 0], [0.86, 0], [0.43, 0.7]]) put(g, mesh(sph(0.42, 10, 8), iron), [x + 2.2 + dx, 0.42 + dy, -6.9]);
  const b1 = barrel52(g, { label: 'PICKLES' }); b1.g.position.set(-17.2, 0, -5.8); b1.g.rotation.y = 0.5; const b2 = barrel52(g, { col: 0x8a5c30 }); b2.g.position.set(-14.4, 0, -6.3); const b3 = barrel52(g, { r: 1.1, h: 2.5, col: 0xa87440 }); b3.g.position.set(-17.6, 0, -2.9);
  const crM = tmat(plankT(0x9a7444, 4, 0.45), 1, 1); put(g, mesh(rb(2.6, 2.6, 2.6, 0.06), crM), [19.4, 1.3, 5.9]); put(g, mesh(rb(2.2, 2.2, 2.2, 0.06), crM), [19.2, 1.1, 3.4], [0, 0.3, 0]); put(g, mesh(rb(1.7, 1.7, 1.7, 0.06), crM), [19.5, 3.45, 5.8], [0, 0.5, 0]); put(g, mesh(rb(2.4, 2.4, 2.4, 0.06), crM), [19.4, 1.2, -5.4], [0, -0.2, 0]);
  for (let i = 0; i < 4; i++) put(g, mesh(new THREE.TorusGeometry(1.0 - i * 0.12, 0.17, 6, 20), M(0xb89a60, { roughness: 1 })), [16.4, 0.17 + i * 0.3, -5.6], [Math.PI / 2, 0, 0]);
  for (let i = 0; i < 3; i++) put(g, mesh(new THREE.TorusGeometry(0.8, 0.14, 6, 18), M(0xb89a60, { roughness: 1 })), [-5.6, 0.14 + i * 0.26, -6.6], [Math.PI / 2, 0, 0]);
  put(g, mesh(cyl(0.5, 0.4, 0.8, 12), M(0x7a5a38)), [16.3, 0.4, 6.4]); put(g, mesh(rb(1.6, 0.5, 4.2, 0.1), crM), [-8, 0.25, -6.9]);
  // --- islands, stacks, gulls ---
  const [SX, SZ] = LB52.skull; const rock = tmat(rockT(), 4, 3); const sk = put(g, mesh(sph(44, 30, 18, 0, 6.283, 0, Math.PI / 2), rock, false), [SX, SEA - 1, SZ]); sk.scale.set(1, 1.15, 0.9); const hole = basic(0x16100c);
  for (const s of [-1, 1]) put(g, new THREE.Mesh(sph(9, 14, 10), hole), [SX + s * 15, SEA + 28, SZ + 30]).scale.set(1, 1.15, 0.5); put(g, new THREE.Mesh(sph(4.5, 10, 8), hole), [SX, SEA + 15, SZ + 36]).scale.set(0.8, 1.2, 0.5); for (let i = -3; i <= 3; i++) put(g, new THREE.Mesh(bx(3.4, 7, 3), hole), [SX + i * 5.2, SEA + 3.5, SZ + 37 - Math.abs(i) * 1.6]);
  put(g, mesh(cyl(70, 78, 1.4, 30), tmat(sandT(), 10, 10), false), [SX, SEA + 0.1, SZ + 4]).scale.z = 0.7; for (let i = 0; i < 6; i++) palm(g, SX - 62 + i * 25 + (i % 2) * 6, SEA + 0.7, SZ + 30 + (i % 3) * 8, 14 + (i % 3) * 4, i);
  isle(g, 230, -400, 60, 40, { palms: 4, seed: 2 }); isle(g, 380, 60, 46, 26, { palms: 3, seed: 3 }); isle(g, -380, 140, 50, 30, { palms: 4, seed: 4 }); isle(g, 120, 440, 60, 34, { palms: 4, seed: 5 }); isle(g, -260, 420, 44, 26, { palms: 3, seed: 6 }); isle(g, -420, -160, 40, 22, { palms: 2, seed: 7 });
  for (const [x, z, r, h] of [[-78, -128, 8, 34], [-90, -136, 5, 20], [104, -170, 9, 42], [116, -160, 5, 18], [150, 120, 7, 26], [-130, 170, 8, 30]]) { const m = put(g, mesh(cyl(r * 0.55, r, h, 9), rock, false), [x, SEA + h / 2 - 1, z]); m.rotation.y = x; put(g, mesh(sph(r * 0.6, 8, 6), rock, false), [x, SEA + h - 1, z]); }
  const gulls = [...Array(7)].map((_, i) => { const b = new THREE.Group(); g.add(b); const wm = basic(0xf4f4f0, { side: THREE.DoubleSide }); put(b, new THREE.Mesh(sph(0.35, 6, 5), wm), [0, 0, 0]).scale.z = 2; const ws = [-1, 1].map(s => { const w = new THREE.Group(); b.add(w); put(w, new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.6), wm), [s * 0.95, 0, 0], [-Math.PI / 2, 0, 0]); return [w, s]; }); b.userData = [34 + i * 9, 44 + (i % 3) * 7, i * 0.9, 0.25 + (i % 3) * 0.06, ws]; return b; });
  const motes = [...Array(40)].map(() => { const d = put(g, new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT(), color: 0xffe8c0, transparent: true, opacity: 0.5, depthWrite: false })), [(R() - 0.5) * 60, 1 + R() * 16, (R() - 0.5) * 24]); d.scale.setScalar(0.1 + R() * 0.12); d.userData = [R() * 6, d.position.x, d.position.y]; return d; });
  const env = { g, sun, top, cannons, sails, sea, lanterns, barrels: [b1, b2, b3],
    key(x, y, z, i = 12, col = 0xffe0c0, dist = 40) { const L = new THREE.PointLight(col, i * 6, dist, 1.5); L.position.set(x, y, z); S.add(L); return L; },
    snap(k) { const e = k * k; top.rotation.z = -e * 1.25; top.rotation.x = e * 0.55; top.position.set(e * 3, 28 - e * 3, e * 4); },
    update(t) { wn.offset.set(t * 0.006, t * 0.011); sea.position.y = SEA + Math.sin(t * 0.8) * 0.1; glit.material.map.offset.y = (t * 0.04) % 1; hullFoam.material.opacity = 0.55 + Math.sin(t * 1.3) * 0.15; hullFoam.scale.set(96 + Math.sin(t * 0.9) * 2, 30 + Math.cos(t * 0.8) * 1.5, 1);
      caps.forEach(c => { const [s0, ph] = c.userData; const u = (t * 0.22 + ph) % 1; c.scale.setScalar(s0 * (0.5 + u)); c.material.opacity = 0.5 * Math.sin(u * Math.PI); }); wheel.rotation.x = Math.sin(t * 0.7) * 0.5; sails.forEach((s, i) => { s.scale.z = 1 + Math.sin(t * 1.6 + i) * 0.1; });
      const fp = flag.geometry.attributes.position; for (let i = 0; i < fp.count; i++) { const x = fp0[i * 3]; fp.setZ(i, Math.sin(x * 1.4 - t * 6) * 0.28 * (x + 2.7) / 5.4); } fp.needsUpdate = true;
      gulls.forEach(b => { const [r, y, ph, sp, ws] = b.userData; const a = t * sp + ph; b.position.set(Math.cos(a) * r, y + Math.sin(t * 0.7 + ph) * 2, Math.sin(a) * r - 10); b.rotation.y = -a; ws.forEach(([w, s]) => w.rotation.z = s * Math.sin(t * 7 + ph) * 0.6); });
      motes.forEach(d => { const [ph, x0, y0] = d.userData; d.position.x = x0 + Math.sin(t * 0.3 + ph) * 1.5; d.position.y = y0 + Math.sin(t * 0.5 + ph * 2) * 0.6; }); lanterns.forEach((L, i) => { L.intensity = (i ? 6 : 9) * (0.9 + Math.sin(t * 9 + i) * 0.08); }); } };
  return env; }
