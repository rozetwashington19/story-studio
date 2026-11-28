// Episode 025 kit — texts that come true, typos included (first used in episode 025 "Typos Included")
//
//   pekin(S, { s, hat, name })   chunky white duck (≈1.75·s tall, faces +Z, feet y 0). `.update(t, mode, o)` modes stand waddle sit flap peck run
//       (o: { turn, nod, flap 0..1, hop, brow −1 angry..+1 worried, hat 0..1 })  `.root`, `.headPos()`. Gnome hat pops on with o.hat.
//   duckFlock(S, n, { cast })   n instanced ducks (4 draw calls): `.update(t, (i, t) => ({ x, y, z, ry, roll, pitch, s, hat }) | null)`; helper `waddle(i, t, k)` → { roll, y }.
//   textPhone(S, screens, { s })  smartphone with a readable chat screen (unlit canvas): screens = [{ name, sub, msgs: [{ t, hl, them }], draft, status }], `.userData.show(i)`;
//       3.2 × 6.4 at s = 1 (insert shots), s ≈ 0.2 in a hand. Screen faces +Z.
//   camel(S, { s })  blocky camel (≈6.6·s tall, faces +Z): `.update(t, { chew, turn, nod })`.
//   Props: breadLoaf(S, { stamp }) (`.userData.stamp(b)` duck footprint on top) · raisinPlate(S) · rollingPin(S) · shovel25(S) · cakeBox(S, text) · breadCrate(S) · flourBag(S)
//   Sets (all return { update(t), key, keyAt(x, y, z, i, col) }):
//   breadFloor(S, { ducksSign })  LOAF & SONS factory floor (walls x ±18, back z −10, ceiling 14, front z 16): brick OVEN at the left (x −18..−12.5, glowing mouth on its +x face at belt level),
//       CONVEYOR along x (x −12.5..5.5, z −5.6..−3.4, top 2.6; loaves ride it: `env.loaves`, `env.beltSpeed`), duck ledge behind it (top 2.6, z −6.2), flour HOPPER over the belt
//       (spout mouth `FLOOR.spout`), packing table x 5.6..7.6, time clock on the back wall at x 7.6 (crate stack under it, top 3.4), roll-up DOOR x 9..15 in the back wall (`env.door.open(k)`),
//       arched windows with light shafts, pendant lamps, bread rack + flour sacks in the foreground, raisin barrel at (−10.5, −1.2), Ruby's lift square at `FLOOR.lift` (`env.lift.raise(h)`, `env.hole(b)`).
//   sandKitchen(S)  Dad's kitchen (walls x ±8, back z −8, ceiling 9.5): counter along the back-left, round table front-left, open back door at x 2.6..6 with the desert outside,
//       `env.sand(k)` dune pouring in through the door (0 = clean kitchen, 1 = half buried), cacti, `env.stream(k)` sand jet.
//   factoryRoof(S)  factory roof at sunset: gravel roof, parapet z −12, LOAF & SONS sign on a scaffold, brick chimneys with steam, water tower, vents, skyline, the lift square
//       punched through the roof at (0, 0) (`env.lift.raise(h)`), `env.sand(k)` dune rising over the back-right parapet.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { std } from './sets.js';
import { clouds } from './clouds.js';

const D = Math.PI / 180;
const mesh = (g, m, cast = true) => { const o = new THREE.Mesh(g, m); o.castShadow = cast; o.receiveShadow = true; return o; };
const put = (parent, o, [x = 0, y = 0, z = 0] = [], rot) => { o.position.set(x, y, z); if (rot) o.rotation.set(...rot); parent.add(o); return o; };
function ctex(w, h, draw, rep = [1, 1]) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); t.anisotropy = 8; return t; }
const noiseFill = (c, w, h, a = 0.08, n = 3000) => { for (let i = 0; i < n; i++) { c.fillStyle = `rgba(${Math.random() < 0.5 ? '0,0,0' : '255,255,255'},${Math.random() * a})`; c.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 3, 2 + Math.random() * 3); } };
const cache = {}; const once = (k, f) => cache[k] || (cache[k] = f());
const tmat = (t, rx, ry, o = {}) => { const c = t.clone(); c.repeat.set(rx, ry); c.needsUpdate = true; return std({ map: c, roughness: 0.85, ...o }); };
const basic = (col, o = {}) => new THREE.MeshBasicMaterial({ color: col, ...o });
const M = (col, o = {}) => std({ color: col, roughness: 0.7, ...o });
const rb = (w, h, d, r = 0.1) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001));
const cyl = (r1, r2, h, n = 18, open = false) => new THREE.CylinderGeometry(r1, r2, h, n, 1, open);
const clamp01 = x => Math.max(0, Math.min(1, x));
const sm = (t, a, b) => { const x = clamp01((t - a) / (b - a)); return x * x * (3 - 2 * x); };
const hex = c => '#' + new THREE.Color(c).getHexString();
const shade = (c, f) => hex(new THREE.Color(c).multiplyScalar(f));
const SANS = '"Inter", "Helvetica Neue", Arial, sans-serif', HAND = '"Comic Relief", "Comic Sans MS", cursive';
const steel = () => once('steel25', () => M(0xc4c8d0, { metalness: 0.7, roughness: 0.35 }));
const dark = () => once('dark25', () => M(0x24262c, { metalness: 0.4, roughness: 0.5 }));
const rnd = (seed) => { let s = seed * 9301 + 49297; return () => (s = (s * 9301 + 49297) % 233280) / 233280; };

// ---------- textures ----------
const brickTex = (col = 0xb8563a, mortar = '#d8cfc0') => once('bk25' + col, () => ctex(256, 256, (c, w, h) => { c.fillStyle = mortar; c.fillRect(0, 0, w, h);
  for (let r = 0; r < 8; r++) for (let i = -1; i < 4; i++) { c.fillStyle = shade(col, 0.78 + Math.random() * 0.4); c.fillRect(i * 64 + (r % 2) * 32 + 2, r * 32 + 2, 60, 28); } noiseFill(c, w, h, 0.07, 2600); }));
const concreteTex = () => once('cc25', () => ctex(512, 512, (c, w, h) => { c.fillStyle = '#b9b2a4'; c.fillRect(0, 0, w, h); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { c.fillStyle = (x + y) % 2 ? 'rgba(255,250,235,0.16)' : 'rgba(60,50,40,0.10)'; c.fillRect(x * 128, y * 128, 128, 128); c.strokeStyle = 'rgba(40,30,20,0.35)'; c.lineWidth = 2; c.strokeRect(x * 128, y * 128, 128, 128); }
  for (let i = 0; i < 46; i++) { c.fillStyle = `rgba(255,252,240,${0.05 + Math.random() * 0.14})`; c.beginPath(); c.ellipse(Math.random() * w, Math.random() * h, 10 + Math.random() * 40, 6 + Math.random() * 22, Math.random() * 3, 0, 7); c.fill(); } noiseFill(c, w, h, 0.07, 6000); }));
const hazardTex = () => once('hz25', () => ctex(128, 128, (c, w, h) => { c.fillStyle = '#f2c420'; c.fillRect(0, 0, w, h); c.fillStyle = '#1c1c1e'; for (let i = -2; i < 4; i++) { c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64 + 32, 0); c.lineTo(i * 64 + 32 + 128, 128); c.lineTo(i * 64 + 128, 128); c.fill(); } noiseFill(c, w, h, 0.06, 600); }));
const beltTex = () => once('bl25', () => ctex(128, 128, (c, w, h) => { c.fillStyle = '#2c2e33'; c.fillRect(0, 0, w, h); c.fillStyle = '#3a3d44'; for (let x = 0; x < w; x += 32) c.fillRect(x, 0, 4, h); noiseFill(c, w, h, 0.07, 800); }));
const crustTex = () => once('cr25', () => ctex(256, 128, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#d89a48'); g.addColorStop(0.5, '#c07a2c'); g.addColorStop(1, '#e0b068'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.strokeStyle = 'rgba(250,226,170,0.85)'; c.lineWidth = 7; c.lineCap = 'round'; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(34 + i * 56, 20); c.lineTo(54 + i * 56, 56); c.stroke(); } noiseFill(c, w, h, 0.09, 1800); }));
const sandTex = () => once('sd25', () => ctex(256, 256, (c, w, h) => { c.fillStyle = '#e6bd78'; c.fillRect(0, 0, w, h); c.lineWidth = 3; for (let i = 0; i < 16; i++) { c.strokeStyle = `rgba(150,100,40,${0.12 + Math.random() * 0.12})`; c.beginPath(); const y = i * 16 + 6; c.moveTo(0, y); c.bezierCurveTo(60, y - 9, 130, y + 9, 256, y - 2); c.stroke(); } noiseFill(c, w, h, 0.09, 5000); }));
const gravelTex = () => once('gv25', () => ctex(256, 256, (c, w, h) => { c.fillStyle = '#6a625c'; c.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { c.fillStyle = shade(0x8a8078, 0.6 + Math.random() * 0.7); c.beginPath(); c.ellipse(Math.random() * w, Math.random() * h, 1.5 + Math.random() * 3, 1.5 + Math.random() * 2.5, 0, 0, 7); c.fill(); } }));
const paintTex = (col) => once('pt25' + col, () => ctex(256, 256, (c, w, h) => { c.fillStyle = hex(col); c.fillRect(0, 0, w, h); noiseFill(c, w, h, 0.05, 2600); for (let i = 0; i < 12; i++) { c.fillStyle = `rgba(0,0,0,${Math.random() * 0.04})`; c.fillRect(Math.random() * w, 0, 8 + Math.random() * 30, h); } }));
const tileTex = (a, b, n = 4) => once('tl25' + a + b + n, () => ctex(256, 256, (c, w, h) => { const s = w / n; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { c.fillStyle = (x + y) % 2 ? a : b; c.fillRect(x * s, y * s, s, s); c.strokeStyle = 'rgba(0,0,0,0.22)'; c.lineWidth = 2; c.strokeRect(x * s + 1, y * s + 1, s - 2, s - 2); } noiseFill(c, w, h, 0.05, 1500); }));
const woodTex = (col = 0x8a5a30) => once('wd25' + col, () => ctex(256, 256, (c, w, h) => { c.fillStyle = hex(col); c.fillRect(0, 0, w, h); for (let i = 0; i < 70; i++) { c.strokeStyle = `rgba(30,15,5,${0.08 + Math.random() * 0.18})`; c.lineWidth = 1 + Math.random() * 2; c.beginPath(); const y = Math.random() * h; c.moveTo(0, y); c.bezierCurveTo(w * 0.3, y + 6, w * 0.6, y - 6, w, y + 3); c.stroke(); }
  for (let x = 0; x < w; x += 64) { c.fillStyle = 'rgba(20,10,0,0.35)'; c.fillRect(x, 0, 2, h); } noiseFill(c, w, h, 0.06, 1200); }));
const featherTex = () => once('ft25', () => ctex(128, 128, (c, w, h) => { c.fillStyle = '#fbfaf4'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(170,165,150,0.35)'; c.lineWidth = 1.5; for (let i = 0; i < 60; i++) { const x = Math.random() * w, y = Math.random() * h; c.beginPath(); c.arc(x, y, 7, 0.2, Math.PI - 0.2); c.stroke(); } }));
const furTex = (col) => once('cf25' + col, () => ctex(128, 128, (c, w, h) => { c.fillStyle = hex(col); c.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { c.strokeStyle = `rgba(${Math.random() < 0.5 ? '255,235,190' : '110,70,30'},${Math.random() * 0.25})`; const x = Math.random() * w, y = Math.random() * h; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 1, y + 6); c.stroke(); } }));
const gingTex = (col = '#d8423a') => once('gg25' + col, () => ctex(128, 128, (c, w, h) => { c.fillStyle = '#fbf6ec'; c.fillRect(0, 0, w, h); c.fillStyle = col; c.globalAlpha = 0.55; for (let i = 0; i < 4; i++) { c.fillRect(i * 32, 0, 16, h); c.fillRect(0, i * 32, w, 16); } }));
export function textTex25(lines, { w = 512, h = 256, bg = '#fbf6e6', border, align = 'center' } = {}) { return ctex(w, h, (c) => { if (bg) { c.fillStyle = bg; c.fillRect(0, 0, w, h); } if (border) { c.strokeStyle = border; c.lineWidth = 12; c.strokeRect(6, 6, w - 12, h - 12); }
  let y = 0; c.textAlign = align; for (const [text, font, col, dy] of lines) { y += dy; c.font = font; c.fillStyle = col; c.fillText(text, align === 'center' ? w / 2 : 24, y); } }); }
const sign = (parent, lines, [w, h], pos, rot, o = {}) => { const t = textTex25(lines, o); return put(parent, new THREE.Mesh(new THREE.PlaneGeometry(w, h), std({ map: t, roughness: 0.8, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: o.glow ?? 0.1, transparent: o.bg === null })), pos, rot); };
function motes(S, n, [x0, x1, y0, y1, z0, z1], col = 0xfff0d0, size = 0.06) { const g = new THREE.BufferGeometry(), p = new Float32Array(n * 3), ph = []; for (let i = 0; i < n; i++) { p[i * 3] = x0 + Math.random() * (x1 - x0); p[i * 3 + 1] = y0 + Math.random() * (y1 - y0); p[i * 3 + 2] = z0 + Math.random() * (z1 - z0); ph.push(Math.random() * 6.28); }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); const base = p.slice(); const pts = new THREE.Points(g, new THREE.PointsMaterial({ color: col, size, transparent: true, opacity: 0.55, depthWrite: false })); pts.frustumCulled = false; S.add(pts);
  return (t) => { for (let i = 0; i < n; i++) { p[i * 3] = base[i * 3] + Math.sin(t * 0.3 + ph[i]) * 0.5; p[i * 3 + 1] = base[i * 3 + 1] + Math.sin(t * 0.22 + ph[i] * 2) * 0.35; } g.attributes.position.needsUpdate = true; }; }
const keyLight = (S) => { const key = new THREE.PointLight(0xffe8d0, 0, 18, 1.6); S.add(key); return { key, keyAt: (x, y, z, i = 12, col = 0xffe8d0) => { key.position.set(x, y, z); key.intensity = i; key.color.set(col); } }; };
const shaft = (S, from, to, w = 3, col = 0xffe2a8, op = 0.14) => { const g = new THREE.Group(); S.add(g); const a = new THREE.Vector3(...from), b = new THREE.Vector3(...to), len = a.distanceTo(b); const t = once('shaft25', () => ctex(8, 128, (c, ww, hh) => { const gr = c.createLinearGradient(0, 0, 0, hh); gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(1, 'rgba(255,255,255,0.0)'); c.fillStyle = gr; c.fillRect(0, 0, ww, hh); }));
  for (const ry of [0, Math.PI / 2]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, len), new THREE.MeshBasicMaterial({ map: t, color: col, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false })); m.rotation.y = ry; g.add(m); }
  g.position.copy(a).lerp(b, 0.5); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), a.clone().sub(b).normalize()); return g; };

// ---------- ducks ----------
const featherMat = () => once('fm25', () => std({ map: featherTex(), roughness: 0.9 }));
const billMat = () => once('bm25', () => M(0xf28a1e, { roughness: 0.5 }));
const hatMat = () => once('hm25', () => M(0xd8262a, { roughness: 0.85 }));
const eyeMat = () => once('em25', () => M(0x111114, { roughness: 0.2 }));
export function pekin(S, { s = 1, hat = 0, name = 'duck' } = {}) {
  const root = new THREE.Group(), g = new THREE.Group(); root.add(g); root.scale.setScalar(s); root.name = name; S.add(root); const fm = featherMat(), bm = billMat();
  const body = put(g, new THREE.Group(), [0, 0.72, 0]); put(body, mesh(rb(0.95, 0.8, 1.3, 0.36), fm), [0, 0, 0]); put(body, mesh(rb(0.5, 0.36, 0.5, 0.14), fm), [0, 0.3, -0.72], [0.7, 0, 0]);
  const wings = [-1, 1].map(sx => { const p = put(body, new THREE.Group(), [sx * 0.48, 0.22, 0.1]); put(p, mesh(rb(0.14, 0.5, 0.86, 0.07), fm), [sx * 0.03, -0.22, -0.1]); return p; });
  const neck = put(body, new THREE.Group(), [0, 0.3, 0.42]); put(neck, mesh(rb(0.4, 0.6, 0.4, 0.18), fm), [0, 0.22, 0.02]);
  const head = put(neck, new THREE.Group(), [0, 0.56, 0.06]); put(head, mesh(rb(0.62, 0.56, 0.62, 0.26), fm), [0, 0.12, 0.04]);
  put(head, mesh(rb(0.4, 0.13, 0.42, 0.06), bm), [0, 0.03, 0.46]); const jaw = put(head, mesh(rb(0.34, 0.07, 0.36, 0.03), M(0xd8701a)), [0, -0.06, 0.42]);
  const brows = []; for (const sx of [-1, 1]) { put(head, mesh(new THREE.SphereGeometry(0.075, 10, 8), eyeMat(), false), [sx * 0.21, 0.2, 0.33]); put(head, mesh(new THREE.SphereGeometry(0.025, 6, 5), basic(0xffffff), false), [sx * 0.2, 0.225, 0.4]); brows.push(put(head, mesh(rb(0.2, 0.05, 0.05, 0.02), eyeMat(), false), [sx * 0.21, 0.33, 0.34])); }
  const hatG = put(head, new THREE.Group(), [0, 0.38, 0.02]); put(hatG, mesh(new THREE.ConeGeometry(0.3, 0.8, 14), hatMat()), [0, 0.4, 0]); put(hatG, mesh(new THREE.SphereGeometry(0.09, 8, 6), M(0xfbfaf4)), [0, 0.82, 0]); hatG.scale.setScalar(Math.max(0.001, hat));
  const feet = [-1, 1].map(sx => { const p = put(g, new THREE.Group(), [sx * 0.24, 0.36, 0.05]); put(p, mesh(cyl(0.05, 0.05, 0.34, 6), bm), [0, -0.17, 0]); put(p, mesh(rb(0.32, 0.07, 0.44, 0.03), bm), [0, -0.33, 0.12]); return p; });
  const blob = put(root, new THREE.Mesh(new THREE.CircleGeometry(0.7, 16), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.2, depthWrite: false })), [0, 0.02, 0], [-Math.PI / 2, 0, 0]);
  const Dk = { root, g, head, hatG, blob };
  Dk.update = (t, mode = 'stand', o = {}) => { const wd = mode === 'waddle' || mode === 'run', sp = mode === 'run' ? 17 : 10.5, ph = t * sp, sit = mode === 'sit' ? 1 : 0, hop = o.hop || 0;
    g.position.y = hop + (wd ? Math.abs(Math.sin(ph)) * 0.07 : Math.sin(t * 2.6) * 0.012) - sit * 0.3; g.rotation.z = wd ? Math.sin(ph) * 0.17 : 0; g.rotation.x = mode === 'run' ? 0.16 : 0;
    feet.forEach((f, i) => { f.visible = !sit; f.rotation.x = wd ? Math.sin(ph + i * Math.PI) * 0.75 : 0; f.position.y = 0.36 + (wd ? Math.max(0, Math.sin(ph + i * Math.PI)) * 0.1 : 0) - (hop > 0.05 ? 0 : 0); });
    if (o.foot) { feet[1].rotation.x = -1.4 * o.foot; feet[1].position.y = 0.36 + 0.14 * o.foot; g.rotation.z = -0.1 * o.foot; }
    const fl = mode === 'flap' ? 1 : (o.flap || 0); wings.forEach((w, i) => { const sx = i ? 1 : -1; w.rotation.z = sx * (0.05 + fl * (0.9 + Math.sin(t * 26) * 0.75)); });
    const pk = mode === 'peck' ? Math.max(0, Math.sin(t * 9 + (o.ph || 0))) : 0; neck.rotation.x = pk * 1.15 + (o.neck || 0); head.rotation.set((o.nod || 0) * D - pk * 0.3 + (wd ? Math.sin(ph * 2) * 0.06 : 0), (o.turn || 0) * D, (o.tilt || 0) * D + Math.sin(t * 1.3 + (o.ph || 0)) * 0.04);
    jaw.position.y = -0.06 - (o.quack ? Math.max(0, Math.sin(t * 16)) * 0.09 : 0); const br = o.brow || 0; brows.forEach((b, i) => { const sx = i ? 1 : -1; b.rotation.z = sx * br * 0.5; b.position.y = 0.33 + Math.abs(br) * 0.0; b.visible = br !== 0; });
    if (o.hat !== undefined) hatG.scale.setScalar(Math.max(0.001, o.hat)); body.rotation.x = -pk * 0.15; };
  Dk.headPos = () => { root.updateMatrixWorld(true); return head.getWorldPosition(new THREE.Vector3()); };
  Dk.at = (x, y, z, ry) => { root.position.set(x, y, z); if (ry !== undefined) root.rotation.y = ry * D; return Dk; };
  Dk.update(0, 'stand'); return Dk;
}
const duckGeos = () => once('dg25', () => { const tr = (g, x, y, z, rx = 0) => { if (rx) g.rotateX(rx); g.translate(x, y, z); return g; }; const sp = (r, x, y, z) => tr(new THREE.SphereGeometry(r, 8, 6), x, y, z);
  const white = mergeGeometries([tr(rb(0.95, 0.8, 1.3, 0.36), 0, 0.72, 0), tr(rb(0.5, 0.36, 0.5, 0.14), 0, 1.02, -0.72, 0.7), tr(rb(0.14, 0.5, 0.86, 0.07), -0.5, 0.72, 0), tr(rb(0.14, 0.5, 0.86, 0.07), 0.5, 0.72, 0), tr(rb(0.4, 0.6, 0.4, 0.18), 0, 1.24, 0.44), tr(rb(0.62, 0.56, 0.62, 0.26), 0, 1.7, 0.52)]);
  const orange = mergeGeometries([tr(rb(0.4, 0.16, 0.42, 0.06), 0, 1.6, 0.94), tr(rb(0.32, 0.07, 0.44, 0.03), -0.24, 0.035, 0.17), tr(rb(0.32, 0.07, 0.44, 0.03), 0.24, 0.035, 0.17), tr(rb(0.1, 0.34, 0.1, 0.03), -0.24, 0.2, 0.05), tr(rb(0.1, 0.34, 0.1, 0.03), 0.24, 0.2, 0.05)]);
  const black = mergeGeometries([sp(0.075, -0.21, 1.78, 0.81), sp(0.075, 0.21, 1.78, 0.81)]);
  const hat = tr(new THREE.ConeGeometry(0.3, 0.8, 10), 0, 0.4, 0); return { white, orange, black, hat }; });
export const waddle = (i, t, k = 1) => ({ roll: Math.sin(t * 10.5 + i * 1.7) * 0.17 * k, y: Math.abs(Math.sin(t * 10.5 + i * 1.7)) * 0.07 * k });
export function duckFlock(S, n, { cast = false } = {}) { const G = duckGeos(); const mk = (g, m) => { const im = new THREE.InstancedMesh(g, m, n); im.frustumCulled = false; im.castShadow = cast; im.receiveShadow = true; S.add(im); return im; };
  const W = mk(G.white, featherMat()), O = mk(G.orange, billMat()), B = mk(G.black, eyeMat()), H = mk(G.hat, hatMat()); const d = new THREE.Object3D(), zero = new THREE.Matrix4().makeScale(0, 0, 0), hm = new THREE.Matrix4(), tm = new THREE.Matrix4();
  const F = { n, meshes: [W, O, B, H] };
  F.update = (t, fn) => { for (let i = 0; i < n; i++) { const o = fn(i, t); if (!o) { W.setMatrixAt(i, zero); O.setMatrixAt(i, zero); B.setMatrixAt(i, zero); H.setMatrixAt(i, zero); continue; }
      d.position.set(o.x, o.y || 0, o.z); d.rotation.set(o.pitch || 0, o.ry || 0, o.roll || 0, 'YXZ'); d.scale.setScalar(o.s ?? 1); d.updateMatrix(); W.setMatrixAt(i, d.matrix); O.setMatrixAt(i, d.matrix); B.setMatrixAt(i, d.matrix);
      if (o.hat > 0.01) { tm.makeTranslation(0, 1.96, 0.5); hm.copy(d.matrix).multiply(tm); tm.makeScale(o.hat, o.hat, o.hat); hm.multiply(tm); H.setMatrixAt(i, hm); } else H.setMatrixAt(i, zero); }
    for (const m of F.meshes) m.instanceMatrix.needsUpdate = true; };
  F.update(0, () => null); return F; }

// ---------- phone with a readable chat ----------
function chatTex(sc) { return ctex(512, 1024, (c, w, h) => { c.fillStyle = '#f4f5f8'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, 150); c.fillStyle = '#d9dbe2'; c.fillRect(0, 150, w, 3);
    c.fillStyle = sc.col || '#f2a420'; c.beginPath(); c.arc(74, 82, 40, 0, 7); c.fill(); c.fillStyle = '#fff'; c.font = `800 44px ${SANS}`; c.textAlign = 'center'; c.fillText((sc.name || '?')[0], 74, 98);
    c.textAlign = 'left'; c.fillStyle = '#16181d'; c.font = `800 44px ${SANS}`; c.fillText(sc.name || '', 132, 80); c.fillStyle = '#8a8f9a'; c.font = `500 28px ${SANS}`; c.fillText(sc.sub || 'online', 132, 120);
    let y = 200; for (const m of sc.msgs || []) { const fs = m.size || 58; c.font = `700 ${fs}px ${SANS}`; const words = m.t.split(' '), lines = [[]]; let lw = 0; const maxW = 380;
      for (const wd of words) { const ww = c.measureText(wd + ' ').width; if (lw + ww > maxW && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push(wd); lw += ww; }
      const widths = lines.map(l => c.measureText(l.join(' ')).width), bw = Math.max(...widths) + 56, bh = lines.length * (fs + 12) + 36, x = m.them ? 28 : w - 28 - bw;
      c.fillStyle = m.them ? '#e3e5ea' : (m.col || '#2a7cf6'); c.beginPath(); c.roundRect(x, y, bw, bh, 34); c.fill();
      lines.forEach((l, li) => { let xx = x + 28; const yy = y + 22 + (li + 1) * (fs + 12) - 16; for (const wd of l) { const bare = wd.replace(/[^A-Za-z]/g, '').toLowerCase(), isHl = m.hl && m.hl.toLowerCase().split(' ').includes(bare); c.fillStyle = isHl ? (m.them ? '#d8262a' : '#ffe14a') : (m.them ? '#16181d' : '#ffffff'); c.fillText(wd, xx, yy);
          if (isHl) { const ww = c.measureText(wd).width; c.fillRect(xx, yy + 8, ww, 6); } xx += c.measureText(wd + ' ').width; } });
      y += bh + 14; if (m.note) { c.font = `500 26px ${SANS}`; c.fillStyle = m.noteCol || '#8a8f9a'; c.textAlign = m.them ? 'left' : 'right'; c.fillText(m.note, m.them ? 40 : w - 40, y + 20); c.textAlign = 'left'; y += 40; } y += 10; }
    if (sc.chips) { const cy = y + 16; c.fillStyle = '#e3e5ea'; c.beginPath(); c.roundRect(14, cy, w - 28, 112, 26); c.fill(); let cx = 30; sc.chips.forEach((ch, i) => { c.font = `700 44px ${SANS}`; const cw = c.measureText(ch).width + 40; c.fillStyle = i === 0 ? '#2a7cf6' : '#ffffff'; c.beginPath(); c.roundRect(cx, cy + 18, cw, 76, 22); c.fill(); c.fillStyle = i === 0 ? '#ffffff' : '#16181d'; c.fillText(ch, cx + 20, cy + 70); cx += cw + 12; }); }
    c.fillStyle = '#ffffff'; c.fillRect(0, h - 140, w, 140); c.fillStyle = '#d9dbe2'; c.fillRect(0, h - 140, w, 3); c.strokeStyle = '#c4c8d2'; c.lineWidth = 3; c.beginPath(); c.roundRect(24, h - 112, w - 130, 84, 42); c.stroke();
    c.font = `600 ${sc.draftSize || 38}px ${SANS}`; c.fillStyle = sc.draft ? '#16181d' : '#a8adb8'; c.fillText(sc.draft ? sc.draft + '|' : 'Message', 50, h - 56); c.fillStyle = '#2a7cf6'; c.beginPath(); c.arc(w - 60, h - 70, 40, 0, 7); c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(w - 60, h - 50); c.lineTo(w - 60, h - 90); c.moveTo(w - 76, h - 74); c.lineTo(w - 60, h - 92); c.lineTo(w - 44, h - 74); c.stroke(); }); }
export function textPhone(S, screens, { s = 1, col = 0x1c1d22 } = {}) { const g = new THREE.Group(); g.scale.setScalar(s); S.add(g); put(g, mesh(rb(3.2, 6.4, 0.3, 0.14), M(col, { roughness: 0.35, metalness: 0.3 })), []);
  const texs = screens.map(chatTex); const sm_ = new THREE.MeshBasicMaterial({ map: texs[0], color: 0xc4c6cc }); put(g, new THREE.Mesh(new THREE.PlaneGeometry(2.9, 5.8), sm_), [0, 0, 0.16]);
  put(g, mesh(rb(0.9, 0.9, 0.08, 0.2), M(0x2c2e36, { roughness: 0.3 })), [-0.85, 2.3, -0.17]); const glow = new THREE.PointLight(0xdfe8ff, 0, 9 * s, 1.6); put(g, glow, [0, 0, 1.2]);
  g.userData.show = (i) => { sm_.map = texs[Math.max(0, Math.min(texs.length - 1, i))]; }; g.userData.glow = (k) => { glow.intensity = k; }; g.userData.n = texs.length; return g; }

// ---------- camel ----------
export function camel(S, { s = 1, col = 0xc89a5a } = {}) { const root = new THREE.Group(); root.scale.setScalar(s); S.add(root); const fm = std({ map: furTex(col), roughness: 0.95 }), dk = M(new THREE.Color(col).multiplyScalar(0.62).getHex(), { roughness: 0.95 });
  put(root, mesh(rb(1.7, 1.6, 3.4, 0.5), fm), [0, 3.4, 0]); put(root, mesh(rb(1.1, 1.2, 1.1, 0.5), fm), [0, 4.5, 0.75]); put(root, mesh(rb(1.1, 1.3, 1.1, 0.5), fm), [0, 4.6, -0.7]);
  for (const [x, z] of [[-0.55, 1.25], [0.55, 1.25], [-0.55, -1.25], [0.55, -1.25]]) { put(root, mesh(rb(0.42, 2.7, 0.42, 0.14), fm), [x, 1.35, z]); put(root, mesh(rb(0.56, 0.3, 0.6, 0.1), dk), [x, 0.15, z + 0.05]); }
  put(root, mesh(rb(0.16, 1.4, 0.16, 0.06), dk), [0, 3.2, -1.78], [0.25, 0, 0]);
  const neck = put(root, new THREE.Group(), [0, 3.7, 1.5]); put(neck, mesh(rb(0.62, 2.5, 0.66, 0.26), fm), [0, 1.05, 0.25], [0.32, 0, 0]);
  const head = put(neck, new THREE.Group(), [0, 2.35, 0.75]); put(head, mesh(rb(0.84, 0.8, 1.0, 0.3), fm), [0, 0.12, 0.2]); put(head, mesh(rb(0.72, 0.5, 0.7, 0.22), fm), [0, -0.02, 0.86]); put(head, mesh(rb(0.5, 0.1, 0.1, 0.04), dk, false), [0, 0.08, 1.22]);
  const jaw = put(head, mesh(rb(0.6, 0.2, 0.6, 0.09), dk), [0, -0.34, 0.8]);
  for (const sx of [-1, 1]) { put(head, mesh(new THREE.SphereGeometry(0.11, 10, 8), eyeMat(), false), [sx * 0.43, 0.26, 0.42]); put(head, mesh(rb(0.26, 0.14, 0.26, 0.05), fm, false), [sx * 0.42, 0.36, 0.42], [0, 0, sx * -0.15]); put(head, mesh(rb(0.16, 0.34, 0.12, 0.05), fm), [sx * 0.36, 0.62, -0.1], [0, 0, sx * -0.4]); }
  put(head, mesh(rb(0.4, 0.26, 0.4, 0.1), dk), [0, 0.6, 0.1]);
  const C = { root, neck, head }; C.update = (t, o = {}) => { const ch = o.chew ?? 1; jaw.position.x = Math.sin(t * 7) * 0.09 * ch; jaw.position.y = -0.34 - Math.abs(Math.sin(t * 7)) * 0.05 * ch; neck.rotation.set((o.nod || 0) * D + Math.sin(t * 1.1) * 0.03, (o.turn || 0) * D * 0.5, 0); head.rotation.set(-(o.nod || 0) * D * 0.6, (o.turn || 0) * D * 0.5, Math.sin(t * 0.9) * 0.04); };
  C.headPos = () => { root.updateMatrixWorld(true); return head.getWorldPosition(new THREE.Vector3()); }; C.update(0); return C; }

// ---------- props ----------
const footTex = () => once('foot25', () => ctex(128, 128, (c) => { c.clearRect(0, 0, 128, 128); c.fillStyle = 'rgba(86,38,8,0.95)'; c.beginPath(); c.moveTo(64, 112); c.lineTo(22, 34); c.lineTo(44, 44); c.lineTo(64, 14); c.lineTo(84, 44); c.lineTo(106, 34); c.closePath(); c.fill(); }));
export function breadLoaf(S, { stamp = false, s = 1 } = {}) { const g = new THREE.Group(); g.scale.setScalar(s); S.add(g); put(g, mesh(rb(1.5, 0.78, 0.86, 0.32), once('crm25', () => std({ map: crustTex(), roughness: 0.75 }))), [0, 0.39, 0]);
  const f = put(g, new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.82), new THREE.MeshBasicMaterial({ map: footTex(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })), [0, 0.795, 0], [-Math.PI / 2, 0, 0.3]); f.visible = stamp; g.userData.stamp = (b) => { f.visible = b; }; return g; }
export function raisinPlate(S) { const g = new THREE.Group(); S.add(g); put(g, mesh(cyl(0.52, 0.4, 0.07, 24), M(0xfafafa, { roughness: 0.25 })), [0, 0.035, 0]); const r = put(g, mesh(new THREE.SphereGeometry(0.16, 10, 8), M(0x3a1a2a, { roughness: 0.6 })), [0, 0.17, 0]); r.scale.set(1.2, 0.8, 0.9); return g; }
export function rollingPin(S, len = 3.2) { const g = new THREE.Group(); S.add(g); const wd = tmat(woodTex(0xc89a5a), 1, 1); put(g, mesh(cyl(0.34, 0.34, len, 18), wd), [0, 0, 0], [0, 0, Math.PI / 2]); for (const sx of [-1, 1]) put(g, mesh(cyl(0.12, 0.12, 0.7, 10), wd), [sx * (len / 2 + 0.3), 0, 0], [0, 0, Math.PI / 2]); return g; }
export function shovel25(S) { const g = new THREE.Group(); S.add(g); put(g, mesh(cyl(0.07, 0.07, 3.4, 8), tmat(woodTex(0xa87a48), 1, 1)), [0, 1.3, 0]); put(g, mesh(rb(0.8, 0.9, 0.08, 0.04), steel()), [0, -0.8, 0.05], [0.15, 0, 0]); put(g, mesh(rb(0.5, 0.12, 0.12, 0.04), dark()), [0, 3.0, 0]); return g; }
export function cakeBox(S, text = 'DESSERT') { const g = new THREE.Group(); S.add(g); put(g, mesh(rb(1.5, 0.8, 1.5, 0.05), M(0xf6c8d4, { roughness: 0.6 })), [0, 0.4, 0]); put(g, mesh(rb(1.56, 0.1, 0.16, 0.03), M(0xd8262a)), [0, 0.8, 0]); put(g, mesh(rb(0.16, 0.1, 1.56, 0.03), M(0xd8262a)), [0, 0.8, 0]);
  sign(g, [[text, `800 60px ${SANS}`, '#b01e3a', 90]], [1.3, 0.42], [0, 0.42, 0.76], null, { w: 384, h: 128, bg: '#fbe6ec' }); return g; }
export function breadCrate(S, text = 'LOAF & SONS') { const g = new THREE.Group(); S.add(g); put(g, mesh(rb(2.0, 1.1, 1.5, 0.05), tmat(woodTex(0xc8a468), 1, 1)), [0, 0.55, 0]); sign(g, [[text, `800 44px ${SANS}`, '#5a3212', 78]], [1.7, 0.6], [0, 0.55, 0.76], null, { w: 384, h: 128, bg: '#e2c48c' }); return g; }
export function flourBag(S, text = 'FLOUR') { const g = new THREE.Group(); S.add(g); put(g, mesh(rb(1.9, 0.75, 1.3, 0.3), M(0xefe6d2, { roughness: 1 })), [0, 0.38, 0]); sign(g, [[text, `800 50px ${SANS}`, '#8a3a22', 84]], [1.2, 0.45], [0, 0.38, 0.66], null, { w: 256, h: 128, bg: '#efe6d2' }); return g; }
// lift square: Ruby's work spot (hazard border, small bench with dough + lamp) on a hydraulic column. origin = top of the platform
function liftRig(S, [x, z]) { const g = new THREE.Group(); g.position.set(x, 0.03, z); S.add(g); put(g, mesh(rb(5.0, 0.3, 5.0, 0.05), tmat(hazardTex(), 5, 5)), [0, -0.15, 0]); put(g, mesh(rb(4.3, 0.06, 4.3, 0.02), tmat(concreteTex(), 0.4, 0.4), false), [0, 0.02, 0]);
  put(g, mesh(cyl(1.3, 1.3, 40, 18), steel()), [0, -20.3, 0]); put(g, mesh(cyl(1.6, 1.6, 0.5, 18), dark()), [0, -0.55, 0]);
  sign(g, [['RUBY', `800 54px ${SANS}`, '#1c1c1e', 62], ["'S SPOT", `700 30px ${SANS}`, '#1c1c1e', 40]], [1.5, 0.75], [1.2, 0.06, 1.55], [-Math.PI / 2, 0, 0], { w: 256, h: 128, bg: '#f2c420' });
  g.raise = (h) => { g.position.y = 0.03 + h; }; return g; }

// ---------- sets ----------
export const FLOOR = { lift: [-5.5, 0.6], spout: [-2.0, 5.85, -3.2], belt: { x0: -12.5, x1: 5.5, z: -4.5, top: 2.6 }, ledgeZ: -6.2, oven: [-12.5, 3.7, -4.5], clock: [7.6, 5.0, -9.7], clockTop: [7.6, 3.4, -8.6], door: [12, -10], barrel: [-10.5, -1.2] };
export function breadFloor(S, { hole = false } = {}) {
  S.background = new THREE.Color(0x1a1612); S.fog = new THREE.Fog(0x3a3026, 40, 90);
  S.add(new THREE.HemisphereLight(0xfff0dc, 0x6a5444, 1.05));
  const sun = new THREE.DirectionalLight(0xffe6c4, 2.3); sun.position.set(-9, 17, 11); sun.target.position.set(-2, 0, -2); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.02;
  Object.assign(sun.shadow.camera, { left: -22, right: 22, top: 20, bottom: -20, near: 0.5, far: 70 }); S.add(sun, sun.target);
  const rim = new THREE.DirectionalLight(0xbfd8ff, 1.3); rim.position.set(5, 10, -14); S.add(rim);
  const KL = keyLight(S);
  // shell
  put(S, mesh(new THREE.BoxGeometry(40, 0.3, 28), tmat(concreteTex(), 5, 3.5), false), [0, -0.15, 3]);
  const wallHi = tmat(brickTex(0xd8a048, '#e8dcc0'), 6, 3), wallLo = tmat(tileTex('#f4efe2', '#e6dfcc', 4), 9, 1.2), wallHiS = tmat(brickTex(0xd8a048, '#e8dcc0'), 4, 3);
  const [dx0, dx1, dh] = [9, 15, 8.2];
  put(S, mesh(new THREE.BoxGeometry(18 + dx0, 14, 0.5), wallHi, false), [(-18 + dx0) / 2, 7, -10.25]); put(S, mesh(new THREE.BoxGeometry(18 - dx1, 14, 0.5), wallHiS, false), [(18 + dx1) / 2, 7, -10.25]); put(S, mesh(new THREE.BoxGeometry(dx1 - dx0, 14 - dh, 0.5), wallHiS, false), [(dx0 + dx1) / 2, (14 + dh) / 2, -10.25]);
  put(S, mesh(new THREE.BoxGeometry(18 + dx0, 3.6, 0.1), wallLo, false), [(-18 + dx0) / 2, 1.8, -9.96]); put(S, mesh(new THREE.BoxGeometry(18 + dx0, 0.25, 0.2), M(0x8a5a30), false), [(-18 + dx0) / 2, 3.7, -9.92]);
  for (const sx of [-1, 1]) put(S, mesh(new THREE.BoxGeometry(0.5, 14, 28), tmat(brickTex(0xd8a048, '#e8dcc0'), 8, 3), false), [sx * 18.25, 7, 3]);
  put(S, mesh(new THREE.BoxGeometry(40, 14, 0.5), wallHi, false), [0, 7, 17.25]);
  // ceiling with a removable panel over the lift
  const cm = M(0x3a332c, { roughness: 1 }), [lx, lz] = FLOOR.lift; put(S, mesh(new THREE.BoxGeometry(40, 0.4, 28), cm, false), [0, 14.2, 3]).visible = !hole;
  if (hole) { put(S, mesh(new THREE.BoxGeometry(18 + lx - 3.2, 0.4, 28), cm, false), [(-18 + lx - 3.2) / 2, 14.2, 3]); put(S, mesh(new THREE.BoxGeometry(18 - lx - 3.2, 0.4, 28), cm, false), [(18 + lx + 3.2) / 2, 14.2, 3]); put(S, mesh(new THREE.BoxGeometry(6.4, 0.4, 13 + lz - 3.2 + 0), cm, false), [lx, 14.2, (-11 + lz - 3.2) / 2]); put(S, mesh(new THREE.BoxGeometry(6.4, 0.4, 17 - lz - 3.2), cm, false), [lx, 14.2, (17 + lz + 3.2) / 2]);
    put(S, new THREE.Mesh(new THREE.PlaneGeometry(14, 14), basic(0xffc890)), [lx, 22, lz], [Math.PI / 2, 0, 0]); const sl = new THREE.SpotLight(0xffd0a0, 900, 40, 0.3, 0.5, 1.3); sl.position.set(lx, 21, lz); sl.target.position.set(lx, 0, lz); S.add(sl, sl.target); shaft(S, [lx, 14, lz], [lx, 0, lz], 6, 0xffd9a0, 0.2); }
  for (const z of [-6, 1, 8]) put(S, mesh(new THREE.BoxGeometry(36, 0.6, 0.5), dark(), false), [0, 13.5, z]); for (let x = -15; x <= 15; x += 6) put(S, mesh(new THREE.BoxGeometry(0.4, 0.5, 26), dark(), false), [x, 13.7, 3]);
  for (const y of [12.4, 11.8]) put(S, mesh(cyl(0.16, 0.16, 36, 10), y > 12 ? M(0xb8442a, { metalness: 0.4, roughness: 0.4 }) : steel(), false), [0, y, -9.7], [0, 0, Math.PI / 2]);
  // arched windows + shafts
  const skyT = ctex(128, 256, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#9fd0ff'); g.addColorStop(1, '#fff2d0'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,0.9)'; for (const [x, y, r] of [[30, 60, 22], [58, 52, 28], [86, 64, 20], [70, 150, 18], [96, 144, 24]]) { c.beginPath(); c.ellipse(x, y, r, r * 0.55, 0, 0, 7); c.fill(); } });
  const shafts = [];
  for (const x of [-8.4, -1.8, 4.8]) { const g = put(S, new THREE.Group(), [x, 0, -9.95]); put(g, new THREE.Mesh(new THREE.PlaneGeometry(3.6, 5.4), basic(0xffffff, { map: skyT })), [0, 7.4, 0]); put(g, new THREE.Mesh(new THREE.CircleGeometry(1.8, 24, 0, Math.PI), basic(0xb8dcff)), [0, 10.1, 0]);
    const fr = M(0x5a4030); for (const fx of [-1.85, 0, 1.85]) put(g, mesh(new THREE.BoxGeometry(0.16, 5.5, 0.14), fr, false), [fx, 7.4, 0.05]); for (const fy of [4.7, 6.5, 8.3, 10.1]) put(g, mesh(new THREE.BoxGeometry(3.8, 0.16, 0.14), fr, false), [0, fy, 0.05]);
    put(g, mesh(new THREE.TorusGeometry(1.85, 0.09, 6, 20, Math.PI), fr, false), [0, 10.1, 0.05]); put(g, mesh(new THREE.BoxGeometry(4.2, 0.22, 0.5), M(0x8a5a30), false), [0, 4.55, 0.2]); shafts.push(shaft(S, [x, 10.5, -9.6], [x + 3.5, 0, 0.5], 3.4, 0xffe2a8, 0.1)); }
  // signs
  sign(S, [['LOAF & SONS', `900 92px ${SANS}`, '#fbf0d0', 112], ['FRESH BREAD SINCE 1952', `700 34px ${SANS}`, '#f2c868', 56]], [6.6, 2.5], [12, 11.2, -9.96], null, { w: 768, h: 290, bg: '#7a2a1c', border: '#f2c868', glow: 0.25 });
  sign(S, [['RAISIN', `900 70px ${SANS}`, '#5a1e4a', 92], ['BREAD WEEK', `800 46px ${SANS}`, '#5a1e4a', 60], ['every loaf counts!', `700 30px ${HAND}`, '#8a3a22', 52]], [2.5, 2.2], [-12.9, 11.2, -9.96], null, { w: 384, h: 330, bg: '#f6e2b0', border: '#5a1e4a' });
  sign(S, [['SAFETY FIRST', `900 46px ${SANS}`, '#fff', 70], ['BREAD SECOND', `800 34px ${SANS}`, '#ffe14a', 46]], [2.6, 1.0], [1.5, 12.9, -5.75], null, { w: 384, h: 150, bg: '#1f6a3a' });
  // oven
  const ov = put(S, new THREE.Group(), [-15.25, 0, -4.5]); const ob = tmat(brickTex(0xa8482c, '#5a3a2c'), 2.5, 3.5);
  put(ov, mesh(new THREE.BoxGeometry(5.5, 9.6, 8), ob), [0, 4.8, 0]); put(ov, mesh(new THREE.BoxGeometry(5.9, 0.5, 8.4), M(0x4a3a30)), [0, 9.8, 0]); put(ov, mesh(cyl(0.9, 1.1, 4.4, 14), dark()), [-0.6, 12, 0]);
  put(ov, new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.5), basic(0x1a0a04)), [2.76, 3.85, 0], [0, Math.PI / 2, 0]); const glowM = basic(0xff8a2a); put(ov, new THREE.Mesh(new THREE.PlaneGeometry(2.8, 1.5), glowM), [2.765, 4.3, 0], [0, Math.PI / 2, 0]);
  put(ov, mesh(new THREE.BoxGeometry(0.3, 0.45, 3.9), M(0x3a2c26, { metalness: 0.5, roughness: 0.4 })), [2.8, 5.3, 0]); for (const sz of [-1, 1]) put(ov, mesh(new THREE.BoxGeometry(0.3, 2.8, 0.4), M(0x3a2c26, { metalness: 0.5, roughness: 0.4 })), [2.8, 3.9, sz * 1.8]);
  for (let i = 0; i < 7; i++) put(ov, mesh(new THREE.BoxGeometry(0.06, 1.3, 0.36), M(0x2a2a2e, { roughness: 0.6 }), false), [2.9, 4.45, -1.26 + i * 0.42]);
  sign(ov, [['OVEN 1', `900 60px ${SANS}`, '#fbf0d0', 62], ['HOT. OBVIOUSLY.', `700 26px ${SANS}`, '#f2c868', 40]], [2.2, 0.95], [2.78, 7.0, 0], [0, Math.PI / 2, 0], { w: 300, h: 128, bg: '#3a2c26' });
  put(ov, mesh(cyl(0.5, 0.5, 0.1, 20), M(0xf6f2e6)), [2.8, 7.0, 2.6], [0, 0, Math.PI / 2]); put(ov, mesh(new THREE.BoxGeometry(0.06, 0.36, 0.05), M(0xd8262a)), [2.87, 7.1, 2.68], [0.6, 0, 0]);
  const ovenL = new THREE.PointLight(0xff8a3a, 30, 16, 1.6); ovenL.position.set(-11.6, 3.9, -4.5); S.add(ovenL);
  // conveyor
  const B = FLOOR.belt, bl = B.x1 - B.x0, bcx = (B.x0 + B.x1) / 2; const beltT = beltTex().clone(); beltT.repeat.set(bl / 1.2, 1); beltT.needsUpdate = true;
  put(S, mesh(new THREE.BoxGeometry(bl, 0.16, 2.0), std({ map: beltT, roughness: 0.9 })), [bcx, B.top - 0.08, B.z]); put(S, mesh(new THREE.BoxGeometry(bl, 0.6, 2.3), M(0x2a6a8a, { metalness: 0.3, roughness: 0.5 })), [bcx, B.top - 0.5, B.z]);
  for (const sz of [-1, 1]) put(S, mesh(new THREE.BoxGeometry(bl, 0.2, 0.14), steel()), [bcx, B.top + 0.06, B.z + sz * 1.12]); put(S, mesh(new THREE.BoxGeometry(bl, 0.16, 0.5), tmat(hazardTex(), bl / 1.2, 0.4)), [bcx, B.top - 0.75, B.z + 1.2]);
  for (let x = B.x0 + 1; x < B.x1; x += 3.2) for (const sz of [-0.9, 0.9]) put(S, mesh(new THREE.BoxGeometry(0.3, 2.0, 0.3), M(0x1f5270, { metalness: 0.3 })), [x, 1.0, B.z + sz]);
  put(S, mesh(cyl(0.5, 0.5, 2.2, 14), dark()), [B.x1, B.top - 0.4, B.z], [Math.PI / 2, 0, 0]); put(S, mesh(new THREE.BoxGeometry(1.4, 1.0, 1.0), M(0x2a6a8a, { metalness: 0.3 })), [B.x1 - 1.2, 1.2, B.z + 1.0]); put(S, mesh(cyl(0.16, 0.16, 0.2, 12), basic(0x4aff6a)), [B.x1 - 1.2, 1.5, B.z + 1.55], [Math.PI / 2, 0, 0]);
  put(S, mesh(new THREE.BoxGeometry(bl, 0.14, 0.9), tmat(woodTex(0x9a6a3a), 6, 0.5)), [bcx, B.top - 0.07, FLOOR.ledgeZ]); for (let x = B.x0 + 1; x < B.x1; x += 3.2) put(S, mesh(new THREE.BoxGeometry(0.2, 2.5, 0.2), dark()), [x, 1.25, FLOOR.ledgeZ]);
  const loaves = []; for (let i = 0; i < 9; i++) { const l = breadLoaf(S); l.userData.x0 = i * 2.0; loaves.push(l); }
  // flour hopper + spout
  const hp = put(S, new THREE.Group(), [-2.0, 0, -7.4]); put(hp, mesh(cyl(1.9, 1.9, 3.6, 22), steel()), [0, 11.4, 0]); put(hp, mesh(cyl(1.9, 0.55, 2.2, 22), steel()), [0, 8.5, 0]); put(hp, mesh(cyl(1.96, 1.96, 0.2, 22), dark()), [0, 12.2, 0]); put(hp, mesh(cyl(1.96, 1.96, 0.2, 22), dark()), [0, 9.7, 0]);
  sign(hp, [['FLOUR', `900 84px ${SANS}`, '#2a3a5a', 96]], [2.3, 1.0], [0, 11.0, 1.93], null, { w: 300, h: 128, bg: '#dfe3ea' });
  const sp = put(hp, new THREE.Group(), [0, 7.5, 0.1]); sp.rotation.x = 112 * D; put(sp, mesh(cyl(0.62, 0.62, 4.6, 16, true), std({ color: 0xc4c8d0, metalness: 0.7, roughness: 0.35, side: THREE.DoubleSide })), [0, 2.1, 0]); put(sp, mesh(new THREE.TorusGeometry(0.64, 0.08, 6, 18), dark()), [0, 4.4, 0], [Math.PI / 2, 0, 0]);
  for (const sx of [-1, 1]) put(S, mesh(new THREE.BoxGeometry(0.25, 14, 0.25), dark(), false), [-2 + sx * 2.2, 7, -9.2]);
  // packing table + crates, time clock
  put(S, mesh(new THREE.BoxGeometry(2.2, 0.2, 3.0), steel()), [6.8, 2.5, -4.5]); for (const [x, z] of [[5.9, -5.8], [7.7, -5.8], [5.9, -3.2], [7.7, -3.2]]) put(S, mesh(new THREE.BoxGeometry(0.2, 2.4, 0.2), dark()), [x, 1.2, z]);
  breadCrate(S).position.set(6.8, 2.6, -4.6); const c2 = breadCrate(S); c2.position.set(6.9, 3.7, -4.7); c2.rotation.y = 0.2;
  const cs = [[7.6, 0, -8.6, 0.05], [7.6, 1.1, -8.6, -0.08], [7.6, 2.2, -8.6, 0.04]]; for (const [x, y, z, r] of cs) { const c = breadCrate(S); c.position.set(x, y, z); c.rotation.y = r; c.scale.y = 1.09; }
  const tc = put(S, new THREE.Group(), [FLOOR.clock[0], FLOOR.clock[1], -9.9]); put(tc, mesh(rb(1.5, 2.0, 0.5, 0.08), M(0x5a6a7a, { metalness: 0.4, roughness: 0.4 })), [0, 0, 0.2]);
  const cf = ctex(128, 128, (c) => { c.fillStyle = '#fbf6e6'; c.beginPath(); c.arc(64, 64, 60, 0, 7); c.fill(); c.strokeStyle = '#1c1c1e'; c.lineWidth = 5; c.stroke(); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; c.beginPath(); c.moveTo(64 + Math.sin(a) * 50, 64 - Math.cos(a) * 50); c.lineTo(64 + Math.sin(a) * 57, 64 - Math.cos(a) * 57); c.stroke(); } c.lineWidth = 7; c.beginPath(); c.moveTo(64, 64); c.lineTo(64 + 30, 64 - 2); c.stroke(); c.lineWidth = 5; c.beginPath(); c.moveTo(64, 64); c.lineTo(64 - 23, 64 - 40); c.stroke(); });
  put(tc, new THREE.Mesh(new THREE.CircleGeometry(0.5, 24), basic(0xffffff, { map: cf })), [0, 0.4, 0.46]); put(tc, mesh(rb(0.9, 0.12, 0.2, 0.04), dark()), [0, -0.45, 0.5]); const lever = put(tc, new THREE.Group(), [0.85, -0.2, 0.3]); put(lever, mesh(rb(0.12, 0.7, 0.12, 0.04), M(0xd8262a)), [0, 0.3, 0]); put(lever, mesh(new THREE.SphereGeometry(0.14, 10, 8), M(0xd8262a)), [0, 0.68, 0]);
  sign(S, [['TIME CLOCK', `900 44px ${SANS}`, '#1c1c1e', 54], ['no clock, no dough', `700 26px ${HAND}`, '#8a3a22', 40]], [1.9, 0.7], [FLOOR.clock[0], FLOOR.clock[1] + 1.7, -9.94], null, { w: 300, h: 110, bg: '#f2c420' });
  const rack = put(S, new THREE.Group(), [FLOOR.clock[0] - 1.9, FLOOR.clock[1] - 0.2, -9.9]); put(rack, mesh(rb(1.3, 2.4, 0.16, 0.04), M(0x6a4a30)), [0, 0, 0.08]); for (let i = 0; i < 8; i++) put(rack, mesh(new THREE.BoxGeometry(0.44, 0.4, 0.04), M(i % 3 ? 0xfbf6e6 : 0xf6c8d4), false), [(i % 2 ? 0.3 : -0.3), 0.85 - Math.floor(i / 2) * 0.55, 0.19], [0.12, 0, 0]);
  // roll-up door + daylight behind
  const door = put(S, new THREE.Group(), [12, 0, -10.1]); const slat = ctex(64, 128, (c, w, h) => { c.fillStyle = '#7a8a96'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 16) { c.fillStyle = 'rgba(0,0,0,0.3)'; c.fillRect(0, y, w, 3); c.fillStyle = 'rgba(255,255,255,0.2)'; c.fillRect(0, y + 3, w, 3); } });
  const dPanel = put(door, mesh(new THREE.BoxGeometry(6.0, dh, 0.18), tmat(slat, 3, 5, { metalness: 0.4, roughness: 0.5 })), [0, dh / 2, 0]); put(door, mesh(new THREE.BoxGeometry(6.6, 0.5, 0.7), tmat(hazardTex(), 5, 0.4)), [0, dh + 0.25, 0.25]); for (const sx of [-1, 1]) put(door, mesh(new THREE.BoxGeometry(0.3, dh, 0.5), tmat(hazardTex(), 0.3, 6)), [sx * 3.15, dh / 2, 0.2]);
  const outT = ctex(256, 256, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#8ec8ff'); g.addColorStop(0.62, '#fff4d8'); g.addColorStop(0.63, '#c8c0b0'); g.addColorStop(1, '#a8a090'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; for (const [x, y, r] of [[50, 50, 30], [90, 40, 36], [190, 80, 30]]) { c.beginPath(); c.ellipse(x, y, r, r * 0.5, 0, 0, 7); c.fill(); }
    c.fillStyle = '#d8423a'; c.fillRect(150, 120, 90, 46); c.fillStyle = '#fbf6e6'; c.fillRect(132, 132, 22, 34); c.fillStyle = '#1c1c1e'; c.beginPath(); c.arc(168, 170, 9, 0, 7); c.arc(222, 170, 9, 0, 7); c.fill(); });
  put(S, new THREE.Mesh(new THREE.PlaneGeometry(9, 10), basic(0xffffff, { map: outT })), [12, 4.4, -13.5]); put(S, mesh(new THREE.BoxGeometry(8, 0.2, 4), tmat(concreteTex(), 1, 0.5), false), [12, -0.1, -12]);
  const doorL = new THREE.SpotLight(0xfff0d0, 0, 40, 0.5, 0.6, 1.2); doorL.position.set(12, 6, -14); doorL.target.position.set(10, 0, 0); S.add(doorL, doorL.target); const dShaft = shaft(S, [12, 5, -10], [10.5, 0, -1], 5.5, 0xfff0d0, 0.0);
  const doorApi = { open: (k, sh = 1) => { dPanel.scale.y = 1 - k * 0.85; dPanel.position.y = dh - (dh * (1 - k * 0.85)) / 2; doorL.intensity = k * 700 * Math.max(0, 0.25 + 0.75 * sh); dShaft.children.forEach(m => { m.material.opacity = 0.16 * k * Math.max(0, sh); }); } }; doorApi.open(0);
  // pendants
  for (const [x, z] of [[-9, 0.5], [-1, 0.5], [7, 0.5], [-5, 7], [4, 7]]) { put(S, mesh(cyl(0.03, 0.03, 3.4, 5), dark(), false), [x, 12.3, z]); put(S, mesh(new THREE.ConeGeometry(0.9, 0.6, 18, 1, true), std({ color: 0x2a5a4a, side: THREE.DoubleSide, roughness: 0.5 }), false), [x, 10.5, z]); put(S, new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 8), basic(0xffe6b0)), [x, 10.3, z]); }
  for (const [x, z] of [[-6, 0.5], [5, 2]]) { const p = new THREE.PointLight(0xffd9a0, 46, 26, 1.6); p.position.set(x, 10, z); S.add(p); }
  // dressing: raisin barrel, bread rack (foreground left), flour sacks + pallet (foreground right), mixer, bucket, floor stripes
  const [rx, rz] = FLOOR.barrel; put(S, mesh(cyl(1.0, 0.85, 2.2, 18), tmat(woodTex(0x7a4a2a), 3, 1)), [rx, 1.1, rz]); for (const y of [0.5, 1.7]) put(S, mesh(cyl(1.0, 1.0, 0.12, 18), dark()), [rx, y, rz]); put(S, mesh(cyl(0.9, 0.9, 0.1, 18), M(0x3a1a2a, { roughness: 0.9 })), [rx, 2.18, rz]);
  for (let i = 0; i < 16; i++) { const a = i * 2.4, r = 0.15 + (i % 5) * 0.15; const m = put(S, mesh(new THREE.SphereGeometry(0.11, 6, 5), M(0x4a2238, { roughness: 0.7 })), [rx + Math.cos(a) * r, 2.26, rz + Math.sin(a) * r]); m.scale.y = 0.7; }
  sign(S, [['RAISINS', `900 62px ${SANS}`, '#fbf0d0', 84]], [1.5, 0.6], [rx, 1.1, rz + 0.96], null, { w: 300, h: 128, bg: '#5a1e4a' });
  const rk = put(S, new THREE.Group(), [-14.6, 0, 6.2]); rk.rotation.y = 0.5; for (const sx of [-1, 1]) for (const sz of [-1, 1]) put(rk, mesh(new THREE.BoxGeometry(0.16, 7.4, 0.16), steel()), [sx * 1.4, 3.7, sz * 0.8]); for (let i = 0; i < 5; i++) { put(rk, mesh(new THREE.BoxGeometry(3.0, 0.08, 1.8), steel()), [0, 1.0 + i * 1.45, 0]); for (const lx2 of [-0.8, 0.8]) { const l = breadLoaf(rk); l.position.set(lx2, 1.04 + i * 1.45, 0); l.rotation.y = Math.PI / 2 + (i % 2) * 0.15; } }
  const pal = put(S, new THREE.Group(), [13.6, 0, 5.4]); pal.rotation.y = -0.35; put(pal, mesh(new THREE.BoxGeometry(4.4, 0.35, 3.2), tmat(woodTex(0xb08a58), 2, 1)), [0, 0.18, 0]); [[-1, 0.35, 0, 0], [1, 0.35, 0.1, 0.1], [-0.9, 1.1, 0.1, 0.12], [1, 1.1, -0.1, -0.06], [0, 1.85, 0, 0.3]].forEach(([x, y, z, r]) => { const f = flourBag(pal); f.position.set(x, y, z); f.rotation.y = r; });
  put(S, mesh(new THREE.BoxGeometry(36, 0.02, 0.4), tmat(hazardTex(), 30, 0.35), false), [0, 0.012, -2.7]);
  const mx = put(S, new THREE.Group(), [15.2, 0, -2.5]); put(mx, mesh(rb(2.2, 3.2, 2.2, 0.2), M(0xe8e2d4, { roughness: 0.4 })), [0, 1.6, 0]); put(mx, mesh(cyl(1.2, 0.9, 1.4, 18), steel()), [0, 3.9, 0]); put(mx, mesh(rb(0.8, 2.6, 1.0, 0.2), M(0xe8e2d4, { roughness: 0.4 })), [0.9, 4.4, 0]);
  const lift = liftRig(S, FLOOR.lift);
  const mo = motes(S, 220, [-14, 14, 0.5, 11, -8, 8], 0xfff6e0, 0.07);
  const env = { ...KL, sun, loaves, lift, door: doorApi, beltSpeed: 1.6, lever, ovenL, shafts };
  env.hole = (b) => {}; env.belt = (t, { stampX = 99, hide = false } = {}) => { beltT.offset.x = -t * env.beltSpeed / 1.2; const span = 18; loaves.forEach((l) => { const x = B.x0 + ((l.userData.x0 + t * env.beltSpeed) % span + span) % span; l.position.set(x, B.top, B.z + Math.sin(l.userData.x0 * 3) * 0.12); l.rotation.y = Math.sin(l.userData.x0 * 5) * 0.12; l.visible = !hide && x < B.x1 - 0.4 && x > B.x0 + 0.2; l.userData.stamp(x > stampX); }); };
  env.update = (t, o) => { env.belt(t, o); mo(t); glowM.color.setHSL(0.07, 1, 0.52 + Math.sin(t * 5) * 0.05); ovenL.intensity = 30 + Math.sin(t * 5) * 5 + Math.sin(t * 13) * 3; };
  env.update(0); return env;
}

function duneGeo(w, d, seg, hf) { const g = new THREE.PlaneGeometry(w, d, seg, seg); g.rotateX(-Math.PI / 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, hf(p.getX(i), p.getZ(i))); g.computeVertexNormals(); return g; }
function cactus(S, [x, y, z], s = 1) { const g = put(S, new THREE.Group(), [x, y, z]); g.scale.setScalar(s); const m = once('cac25', () => std({ map: ctex(64, 64, (c) => { c.fillStyle = '#3f8a4a'; c.fillRect(0, 0, 64, 64); c.fillStyle = '#2f6a3a'; for (let i = 0; i < 64; i += 16) c.fillRect(i, 0, 5, 64); }), roughness: 0.8 }));
  put(g, mesh(rb(0.7, 3.2, 0.7, 0.34), m), [0, 1.6, 0]); put(g, mesh(rb(0.9, 0.44, 0.44, 0.2), m), [-0.7, 1.5, 0]); put(g, mesh(rb(0.44, 1.2, 0.44, 0.2), m), [-1.0, 2.0, 0]); put(g, mesh(rb(0.8, 0.44, 0.44, 0.2), m), [0.65, 2.1, 0]); put(g, mesh(rb(0.44, 1.0, 0.44, 0.2), m), [0.9, 2.5, 0]); put(g, mesh(new THREE.SphereGeometry(0.18, 8, 6), M(0xf06a9a)), [0, 3.3, 0]); return g; }

export const KITCHEN = { door: [4.3, -8], table: [-3.6, 0.4], tableTop: 2.7 };
export function sandKitchen(S) {
  S.background = new THREE.Color(0x9fd0ff); S.add(new THREE.HemisphereLight(0xfff4e0, 0x8a6a48, 1.15));
  const sun = new THREE.DirectionalLight(0xffe2b0, 2.6); sun.position.set(6, 12, 9); sun.target.position.set(0, 0, -3); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.02; Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 0.5, far: 50 }); S.add(sun, sun.target);
  const back = new THREE.DirectionalLight(0xffd090, 1.5); back.position.set(5, 7, -16); S.add(back); const KL = keyLight(S);
  put(S, mesh(new THREE.BoxGeometry(17, 0.3, 24), tmat(tileTex('#d8845a', '#f2dcc0', 4), 4, 6), false), [0, -0.15, 3]);
  const wm = tmat(paintTex(0x9cc2a4), 3, 2), wain = tmat(woodTex(0xf2ecdc), 5, 1); const [d0, d1, dh] = [2.6, 6.0, 7.2];
  put(S, mesh(new THREE.BoxGeometry(8 + d0, 9.5, 0.4), wm, false), [(-8 + d0) / 2, 4.75, -8.2]); put(S, mesh(new THREE.BoxGeometry(8 - d1, 9.5, 0.4), wm, false), [(8 + d1) / 2, 4.75, -8.2]); put(S, mesh(new THREE.BoxGeometry(d1 - d0, 9.5 - dh, 0.4), wm, false), [(d0 + d1) / 2, (9.5 + dh) / 2, -8.2]);
  for (const sx of [-1, 1]) { put(S, mesh(new THREE.BoxGeometry(0.4, 9.5, 24), wm, false), [sx * 8.2, 4.75, 3]); put(S, mesh(new THREE.BoxGeometry(0.1, 3.0, 24), wain, false), [sx * 7.96, 1.5, 3]); }
  put(S, mesh(new THREE.BoxGeometry(17, 0.3, 24), M(0xf8f4ea), false), [0, 9.65, 3]); put(S, mesh(new THREE.BoxGeometry(17, 9.5, 0.4), wm, false), [0, 4.75, 15.2]);
  const fr = M(0xfbf8f0); for (const x of [d0 - 0.15, d1 + 0.15]) put(S, mesh(new THREE.BoxGeometry(0.3, dh, 0.6), fr), [x, dh / 2, -8.1]); put(S, mesh(new THREE.BoxGeometry(d1 - d0 + 0.6, 0.3, 0.6), fr), [(d0 + d1) / 2, dh + 0.15, -8.1]);
  const leaf = put(S, new THREE.Group(), [d1, 0, -8.3]); put(leaf, mesh(rb(d1 - d0, dh, 0.2, 0.05), tmat(woodTex(0x4a8a9a), 1, 2)), [-(d1 - d0) / 2, dh / 2, 0]); leaf.rotation.y = -1.9;
  // desert outside
  const outT = ctex(256, 256, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#5aa8f0'); g.addColorStop(0.6, '#ffe6b0'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = '#fff6c8'; c.beginPath(); c.arc(190, 60, 26, 0, 7); c.fill(); c.fillStyle = '#e0b068'; c.beginPath(); c.moveTo(0, 200); c.bezierCurveTo(60, 130, 120, 190, 256, 150); c.lineTo(256, 256); c.lineTo(0, 256); c.fill(); c.fillStyle = '#c89448'; c.beginPath(); c.moveTo(0, 230); c.bezierCurveTo(90, 180, 170, 240, 256, 200); c.lineTo(256, 256); c.lineTo(0, 256); c.fill(); });
  put(S, new THREE.Mesh(new THREE.PlaneGeometry(14, 12), basic(0xffffff, { map: outT })), [4.3, 5, -13]);
  // window (left) over the counter
  const wg = put(S, new THREE.Group(), [-3.6, 6.0, -7.98]); put(wg, new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.6), basic(0xffffff, { map: outT })), [0, 0, 0]); for (const [w2, h2, x, y] of [[3.5, 0.18, 0, 1.38], [3.5, 0.18, 0, -1.38], [0.18, 2.9, -1.7, 0], [0.18, 2.9, 1.7, 0], [0.12, 2.7, 0, 0]]) put(wg, mesh(new THREE.BoxGeometry(w2, h2, 0.16), fr, false), [x, y, 0.06]);
  for (const sx of [-1, 1]) put(wg, mesh(rb(0.9, 2.9, 0.1, 0.04), std({ map: gingTex('#e8a020'), roughness: 1 }), false), [sx * 1.95, 0, 0.16]);
  // counter, sink, stove, shelf
  put(S, mesh(rb(9.2, 2.8, 2.0, 0.06), tmat(woodTex(0xf2ecdc), 4, 1)), [-3.2, 1.4, -6.9]); put(S, mesh(rb(9.4, 0.2, 2.2, 0.05), tmat(woodTex(0x8a5a30), 4, 1)), [-3.2, 2.9, -6.9]);
  for (let i = 0; i < 4; i++) { put(S, mesh(rb(1.9, 2.0, 0.08, 0.04), M(0xe86a4a, { roughness: 0.6 }), false), [-6.6 + i * 2.25, 1.4, -5.87]); put(S, mesh(new THREE.SphereGeometry(0.09, 8, 6), M(0xfbf0d0, { metalness: 0.6, roughness: 0.3 }), false), [-6.6 + i * 2.25 + 0.6, 1.9, -5.8]); }
  put(S, mesh(rb(1.8, 0.1, 1.2, 0.04), steel()), [-3.6, 3.02, -6.9]); put(S, mesh(cyl(0.06, 0.06, 0.9, 8), steel()), [-3.6, 3.45, -7.5]); put(S, mesh(rb(0.12, 0.12, 0.6, 0.04), steel()), [-3.6, 3.9, -7.25]);
  put(S, mesh(cyl(0.45, 0.5, 0.6, 16), M(0xd8423a, { roughness: 0.3 })), [-6.5, 3.3, -6.9]); put(S, mesh(new THREE.TorusGeometry(0.3, 0.05, 6, 14, Math.PI), dark()), [-6.5, 3.6, -6.9]);
  put(S, mesh(rb(3.4, 0.14, 0.8, 0.03), tmat(woodTex(0x8a5a30), 2, 1)), [-6.0, 7.9, -7.6]); [[0xe8a020, -7.2], [0x4a8a9a, -6.5], [0xd8423a, -5.8], [0xfbf6e6, -5.1]].forEach(([c, x], i) => put(S, mesh(cyl(0.26, 0.26, 0.6 + (i % 2) * 0.2, 12), M(c, { roughness: 0.4 })), [x, 8.27 + (i % 2) * 0.1, -7.6]));
  // fridge on the right wall, drawings
  put(S, mesh(rb(2.4, 6.4, 2.2, 0.16), M(0xf2e2a0, { roughness: 0.35 })), [6.6, 3.2, -2.0]); put(S, mesh(rb(0.12, 1.4, 0.16, 0.05), steel()), [5.36, 4.4, -1.2]); put(S, mesh(new THREE.BoxGeometry(0.02, 0.06, 2.2), dark(), false), [5.39, 2.4, -2.0]);
  sign(S, [['RUBY', `700 44px ${HAND}`, '#d8423a', 50], ['age 6', `700 30px ${HAND}`, '#2a3a5a', 40]], [0.7, 0.7], [5.385, 5.2, -2.4], [0, -Math.PI / 2, 0], { w: 128, h: 128, bg: '#fbf6e6' });
  // round table with gingham cloth + cake box spot, two chairs
  const [tx, tz] = KITCHEN.table; put(S, mesh(cyl(2.0, 2.0, 0.16, 28), std({ map: gingTex(), roughness: 1 })), [tx, 2.62, tz]); put(S, mesh(cyl(2.03, 2.1, 0.5, 28, true), std({ map: gingTex(), roughness: 1, side: THREE.DoubleSide })), [tx, 2.3, tz]); put(S, mesh(cyl(0.22, 0.6, 2.5, 12), tmat(woodTex(0x8a5a30), 1, 1)), [tx, 1.25, tz]);
  for (const [cx, cz, ry] of [[tx - 2.9, tz - 0.4, 1.3], [tx + 0.4, tz - 3.0, 0.1]]) { const ch = put(S, new THREE.Group(), [cx, 0, cz]); ch.rotation.y = ry; const wd = tmat(woodTex(0x4a8a9a), 1, 1); put(ch, mesh(rb(1.3, 0.14, 1.3, 0.05), wd), [0, 1.6, 0]); for (const sx of [-1, 1]) for (const sz of [-1, 1]) put(ch, mesh(rb(0.14, 1.6, 0.14, 0.04), wd), [sx * 0.52, 0.8, sz * 0.52]); put(ch, mesh(rb(1.3, 1.6, 0.14, 0.05), wd), [0, 2.5, -0.58]); }
  put(S, mesh(cyl(0.5, 0.36, 0.3, 16), M(0x4a8a9a, { roughness: 0.4 })), [tx + 0.9, 2.85, tz + 0.5]); for (const [c, dx2, dz2] of [[0xd8423a, 0, 0], [0xe8a020, 0.22, 0.1], [0xd8423a, -0.2, 0.12]]) put(S, mesh(new THREE.SphereGeometry(0.2, 10, 8), M(c, { roughness: 0.5 })), [tx + 0.9 + dx2, 3.08, tz + 0.5 + dz2]);
  // pendant lamp, rug, wall clock, plant
  put(S, mesh(cyl(0.03, 0.03, 2.4, 5), dark(), false), [tx, 8.4, tz]); put(S, mesh(new THREE.ConeGeometry(1.0, 0.7, 18, 1, true), std({ color: 0xe8a020, side: THREE.DoubleSide, emissive: 0xe8a020, emissiveIntensity: 0.25 }), false), [tx, 7.0, tz]); put(S, new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 8), basic(0xffe6b0)), [tx, 6.8, tz]);
  const pl = new THREE.PointLight(0xffd9a0, 22, 16, 1.6); pl.position.set(tx, 6.4, tz); S.add(pl);
  sign(S, [['HOME', `900 60px ${SANS}`, '#fbf0d0', 76], ['SWEET HOME', `800 40px ${SANS}`, '#fbf0d0', 50]], [2.2, 1.3], [0.3, 6.6, -7.97], null, { w: 300, h: 180, bg: '#d8845a', border: '#fbf0d0' });
  put(S, mesh(cyl(0.5, 0.36, 0.8, 14), M(0xd8845a)), [-7.0, 0.4, 3.0]); for (let i = 0; i < 6; i++) put(S, mesh(rb(0.16, 1.6, 0.5, 0.07), M(0x3f8a4a)), [-7.0 + Math.cos(i) * 0.2, 1.5, 3.0 + Math.sin(i) * 0.2], [Math.sin(i) * 0.4, i, Math.cos(i * 2) * 0.4]);
  // the dune: pours in from the door (back right) and spreads across the floor
  const hf = (x, z) => { const dd = Math.hypot((x - 5.2) * 0.8, (z + 9) * 0.62); let h = 6.6 * Math.exp(-dd * dd / 30) + 1.5 * Math.exp(-((x + 3) ** 2 + (z + 2) ** 2) / 26) + 0.25 * Math.sin(x * 1.3 + z * 0.7) + 0.2 * Math.sin(z * 1.9 - x); h = Math.max(0, h + 0.35); const ex = sm(Math.abs(x), 8.2, 7.2), ez = sm(z, 14.8, 11); return h * ex * ez; };
  const sandM = tmat(sandTex(), 5, 6, { roughness: 1 }); const dune = put(S, mesh(duneGeo(16.2, 23, 44, (x, z) => hf(x, z + 3)), sandM, false), [0, -0.06, 3]); dune.receiveShadow = true;
  const cacti = [cactus(S, [1.6, 0, -6.2], 1.0), cactus(S, [6.8, 0, 2.6], 0.75), cactus(S, [-6.6, 0, -3.6], 0.6)];
  const n = 500, pg = new THREE.BufferGeometry(), pp = new Float32Array(n * 3), seeds = []; for (let i = 0; i < n; i++) seeds.push([Math.random(), Math.random(), Math.random(), Math.random()]); pg.setAttribute('position', new THREE.BufferAttribute(pp, 3)); const pts = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xf0c880, size: 0.16, transparent: true, opacity: 0.9, depthWrite: false })); pts.frustumCulled = false; S.add(pts);
  const mo = motes(S, 90, [-7, 7, 0.5, 8, -7, 6], 0xfff0c8, 0.06);
  const env = { ...KL, sun, dune, sandK: 1, streamK: 0, cacti, leaf };
  env.sand = (k) => { env.sandK = k; dune.scale.y = Math.max(0.001, k); dune.visible = k > 0.005; cacti.forEach((c, i) => { const [x, z] = [[1.6, -6.2], [6.8, 2.6], [-6.6, -3.6]][i]; c.position.y = hf(x, z) * k - (1 - sm(k, 0.5 + i * 0.12, 0.8 + i * 0.1)) * 4; c.visible = k > 0.3; }); };
  env.height = (x, z) => hf(x, z) * env.sandK; env.stream = (k) => { env.streamK = k; };
  env.update = (t) => { mo(t); const k = env.streamK; pts.visible = k > 0.01; if (k > 0.01) { for (let i = 0; i < n; i++) { const s = seeds[i], u = (t * (0.9 + s[3] * 0.6) + s[0]) % 1; pp[i * 3] = 4.3 + (s[1] - 0.5) * 3.0 - u * 5 * s[2]; pp[i * 3 + 1] = 1 + (1 - u) * 5.5 * k + Math.sin(u * 3.14) * 1.5 - u * u * 1.0; pp[i * 3 + 2] = -9 + u * (6 + s[2] * 6); } pg.attributes.position.needsUpdate = true; } };
  env.sand(1); return env;
}

export function factoryRoof(S) {
  S.background = ctex(16, 512, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#3a4a9a'); g.addColorStop(0.2, '#b0609a'); g.addColorStop(0.36, '#ff9a5a'); g.addColorStop(0.5, '#ffd9a0'); c.fillStyle = g; c.fillRect(0, 0, w, h); }); S.background.wrapS = S.background.wrapT = THREE.ClampToEdgeWrapping;
  clouds(S, { tint: 0xffc0a0, n: 16, y: [14, 40] }); S.fog = new THREE.Fog(0xf0a880, 60, 190);
  S.add(new THREE.HemisphereLight(0xffc8b0, 0x5a4a6a, 1.0));
  const sun = new THREE.DirectionalLight(0xffb070, 3.0); sun.position.set(-14, 9, 12); sun.target.position.set(0, 1, 0); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.02; Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 20, bottom: -14, near: 0.5, far: 80 }); S.add(sun, sun.target);
  const rim = new THREE.DirectionalLight(0xff8a70, 1.8); rim.position.set(8, 6, -14); S.add(rim); const KL = keyLight(S);
  // roof slab with a square hole for the lift
  const gm = tmat(gravelTex(), 8, 8); const H = 2.7; for (const [w, d, x, z] of [[60, 20 - H, 0, -(20 + H) / 2 - 0], [60, 24 - H, 0, (24 + H) / 2], [30 - H, 2 * H, -(30 + H) / 2, 0], [30 - H, 2 * H, (30 + H) / 2, 0]]) put(S, mesh(new THREE.BoxGeometry(w, 0.5, d), gm, false), [x, -0.25, z]);
  const edge = M(0x3a302a, { roughness: 1 }); for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, r = H + 0.25; const pl = put(S, mesh(rb(1.5, 0.14, 0.5, 0.03), i % 2 ? edge : tmat(woodTex(0x7a5a3a), 1, 1)), [Math.cos(a) * r * 1.12, 0.12 + (i % 3) * 0.1, Math.sin(a) * r * 1.12], [0.25 * Math.sin(i * 2.1), -a + Math.PI / 2 + Math.sin(i) * 0.3, 0.4 + (i % 4) * 0.12]); pl.castShadow = true; }
  const par = tmat(brickTex(0x9a4a34, '#5a3a30'), 14, 0.5); put(S, mesh(new THREE.BoxGeometry(60, 1.6, 0.8), par), [0, 0.8, -12.4]); put(S, mesh(new THREE.BoxGeometry(60.4, 0.2, 1.1), M(0xb8b0a4)), [0, 1.7, -12.4]); for (const sx of [-1, 1]) { put(S, mesh(new THREE.BoxGeometry(0.8, 1.6, 40), par), [sx * 24, 0.8, 4]); put(S, mesh(new THREE.BoxGeometry(1.1, 0.2, 40.4), M(0xb8b0a4)), [sx * 24, 1.7, 4]); }
  // sun disc + skyline
  put(S, new THREE.Mesh(new THREE.CircleGeometry(9, 40), basic(0xffe6a8, { fog: false })), [-26, 9, -150]); put(S, new THREE.Mesh(new THREE.CircleGeometry(14, 40), basic(0xffc070, { fog: false, transparent: true, opacity: 0.35 })), [-26, 9, -151]);
  const R = rnd(7); const bt = (lit) => ctex(64, 128, (c, w, h) => { c.fillStyle = lit ? '#3a2f55' : '#4a3a62'; c.fillRect(0, 0, w, h); for (let y = 6; y < h - 4; y += 12) for (let x = 5; x < w - 6; x += 10) { c.fillStyle = Math.random() < 0.45 ? 'rgba(255,214,140,0.95)' : 'rgba(30,24,50,0.9)'; c.fillRect(x, y, 5, 7); } });
  const bts = [bt(0), bt(1)]; for (let i = 0; i < 26; i++) { const w = 6 + R() * 8, h = 10 + R() * 34, x = -90 + i * 7.2 + R() * 3, z = -46 - R() * 40; const t = bts[i % 2].clone(); t.repeat.set(Math.round(w / 5), Math.round(h / 9)); t.needsUpdate = true; put(S, new THREE.Mesh(new THREE.BoxGeometry(w, h, 6), new THREE.MeshBasicMaterial({ map: t, fog: true })), [x, h / 2 - 16, z]); }
  // LOAF & SONS sign on a scaffold (faces +z), bulbs along the top
  const sg = put(S, new THREE.Group(), [5.5, 0, -11.2]); const st = textTex25([['LOAF', `900 150px ${SANS}`, '#fff2d0', 150], ['& SONS', `900 110px ${SANS}`, '#ffd070', 125]], { w: 512, h: 320, bg: '#8a2a1c', border: '#ffd070' });
  put(sg, new THREE.Mesh(new THREE.PlaneGeometry(8.6, 5.4), std({ map: st, emissive: 0xffffff, emissiveMap: st, emissiveIntensity: 0.55, roughness: 0.6 })), [0, 6.6, 0.12]); put(sg, mesh(new THREE.BoxGeometry(9.0, 5.8, 0.2), dark()), [0, 6.6, 0]);
  for (const x of [-4, -1.3, 1.3, 4]) { put(sg, mesh(new THREE.BoxGeometry(0.2, 3.9, 0.2), dark()), [x, 1.95, -0.2]); put(sg, mesh(new THREE.BoxGeometry(0.14, 4.8, 0.14), dark()), [x + 0.6, 2.0, -1.2], [0.5, 0, 0]); }
  const bulbs = []; for (let i = 0; i < 13; i++) bulbs.push(put(sg, new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), basic(0xffe6a0)), [-4.2 + i * 0.7, 9.7, 0.2]));
  const signL = new THREE.PointLight(0xffc880, 40, 22, 1.6); signL.position.set(5.5, 7, -8.5); S.add(signL);
  // chimneys with steam, water tower, vents, skylight, AC unit, deck chair
  const steam = []; const stM = () => new THREE.MeshBasicMaterial({ color: 0xffe8dc, transparent: true, opacity: 0.5, depthWrite: false, fog: false });
  for (const [x, z, h] of [[-9.5, -9.5, 9], [-13.5, -8, 7]]) { put(S, mesh(new THREE.BoxGeometry(2.4, h, 2.4), tmat(brickTex(0xa8482c, '#5a3a2c'), 1.2, h / 2.5)), [x, h / 2, z]); put(S, mesh(new THREE.BoxGeometry(2.9, 0.5, 2.9), M(0x4a3a30)), [x, h + 0.25, z]); for (let i = 0; i < 5; i++) { const p = put(S, new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), stM()), [x, h, z]); p.userData = { x, z, h, ph: i / 5 + x * 0.1 }; steam.push(p); } }
  const wt = put(S, new THREE.Group(), [-18, 0, -3]); put(wt, mesh(cyl(2.6, 2.6, 4.4, 20), tmat(woodTex(0x8a5a3a), 6, 1)), [0, 8.2, 0]); put(wt, mesh(new THREE.ConeGeometry(2.9, 1.8, 20), M(0x4a4a52, { metalness: 0.4 })), [0, 11.3, 0]); for (const y of [6.6, 8.2, 9.8]) put(wt, mesh(cyl(2.65, 2.65, 0.14, 20), dark()), [0, y, 0]); for (const [x, z] of [[-1.8, -1.8], [1.8, -1.8], [-1.8, 1.8], [1.8, 1.8]]) put(wt, mesh(new THREE.BoxGeometry(0.3, 6, 0.3), dark()), [x, 3, z]);
  const fans = []; for (const [x, z] of [[12, 4], [15.5, -4]]) { put(S, mesh(rb(2.6, 1.6, 2.6, 0.1), steel()), [x, 0.8, z]); const f = put(S, new THREE.Group(), [x, 1.66, z]); for (let i = 0; i < 4; i++) put(f, mesh(new THREE.BoxGeometry(1.0, 0.04, 0.3), dark(), false), [Math.cos(i * 1.57) * 0.55, 0, Math.sin(i * 1.57) * 0.55], [0, -i * 1.57, 0.2]); fans.push(f); }
  const sk = put(S, new THREE.Group(), [-9, 0, 5]); put(sk, mesh(new THREE.BoxGeometry(5, 0.6, 3.4), M(0x5a5048)), [0, 0.3, 0]); put(sk, new THREE.Mesh(new THREE.PlaneGeometry(4.6, 3.0), basic(0xffd9a0)), [0, 0.62, 0], [-Math.PI / 2, 0, 0]); for (const x of [-1.5, 0, 1.5]) put(sk, mesh(new THREE.BoxGeometry(0.12, 0.1, 3.2), dark(), false), [x, 0.66, 0]);
  const skL = new THREE.PointLight(0xffc880, 14, 12, 1.6); skL.position.set(-9, 2, 5); S.add(skL);
  // string lights from the sign to the water tower
  for (let i = 0; i <= 14; i++) { const u = i / 14, x = -16 + u * 17, y = 9.2 - Math.sin(u * Math.PI) * 2.4, z = -4 - u * 7; put(S, new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), basic([0xffe6a0, 0xff9a70, 0xa8e0ff][i % 3])), [x, y, z]); }
  // dune for the finale (rises over the back-right parapet)
  const hf = (x, z) => 7.8 * Math.exp(-(((x - 13) * 0.7) ** 2 + ((z + 13) * 0.75) ** 2) / 34) + 0.25 * Math.sin(x * 1.1 + z) - 0.5; const dune = put(S, mesh(duneGeo(40, 26, 40, (x, z) => hf(x + 8, z - 6)), tmat(sandTex(), 8, 5, { roughness: 1 }), false), [8, 0, -6]);
  const lift = liftRig(S, [0, 0]);
  const env = { ...KL, sun, lift, dune, sandK: 0, bulbs };
  env.sand = (k) => { env.sandK = k; dune.scale.y = Math.max(0.001, k); dune.visible = k > 0.005; }; env.height = (x, z) => hf(x, z) * env.sandK;
  env.update = (t) => { steam.forEach((p) => { const d = p.userData, u = (t * 0.16 + d.ph) % 1; p.position.set(d.x + u * 3.5 + Math.sin(u * 5 + d.ph * 9) * 0.5, d.h + 0.5 + u * 8, d.z - u * 1.5); p.scale.setScalar(0.7 + u * 2.4); p.material.opacity = 0.5 * (1 - u) * Math.min(1, u * 8); }); fans.forEach((f, i) => { f.rotation.y = t * (5 + i * 2); }); bulbs.forEach((b, i) => { b.material.color.setHex(Math.sin(t * 3 + i * 0.9) > -0.6 ? 0xffe6a0 : 0x8a6a40); }); };
  env.sand(0); env.update(0); return env;
}

// dough sheet (flat, lies on a table/belt), seed shaker, clipboard, stateless particle burst (crumbs, flour, seeds, splinters)
export function doughSheet(S, [w, d] = [3.4, 1.6]) { const g = new THREE.Group(); S.add(g); put(g, mesh(rb(w, 0.16, d, 0.07), M(0xd8bc8a, { roughness: 0.95 })), [0, 0.08, 0]); return g; }
export function seedShaker(S) { const g = new THREE.Group(); S.add(g); put(g, mesh(cyl(0.2, 0.24, 0.6, 12), M(0xfbf6e6, { roughness: 0.4 })), [0, 0.3, 0]); put(g, mesh(cyl(0.21, 0.21, 0.14, 12), steel()), [0, 0.66, 0]); return g; }
export function clipboard25(S) { const g = new THREE.Group(); S.add(g); put(g, mesh(rb(0.9, 1.2, 0.06, 0.03), tmat(woodTex(0x8a5a30), 1, 1)), []); put(g, mesh(new THREE.BoxGeometry(0.76, 1.0, 0.02), M(0xfbf8f0), false), [0, -0.04, 0.04]); put(g, mesh(rb(0.36, 0.12, 0.08, 0.03), steel()), [0, 0.55, 0.05]); return g; }
export function burst25(S, n = 60, { col = 0xfff6e0, size = 0.12, opacity = 0.9, seed = 3 } = {}) { const R = rnd(seed), g = new THREE.BufferGeometry(), p = new Float32Array(n * 3), dir = []; for (let i = 0; i < n; i++) { const a = R() * 6.283, e = R(); dir.push([Math.cos(a) * (0.3 + R() * 0.7), 0.3 + e * 0.9, Math.sin(a) * (0.3 + R() * 0.7), 0.6 + R() * 0.6]); }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); const mat = new THREE.PointsMaterial({ color: col, size, transparent: true, opacity, depthWrite: false }); const pts = new THREE.Points(g, mat); pts.frustumCulled = false; pts.visible = false; S.add(pts);
  return (t, t0, o, { spread = 2, up = 3, life = 0.9, grav = 9, loop = 0 } = {}) => { let u = t - t0; if (loop && u > 0) u = u % loop; if (u < 0 || u > life) { pts.visible = false; return; } pts.visible = true; mat.opacity = opacity * (1 - u / life);
    for (let i = 0; i < n; i++) { const d = dir[i], uu = u * d[3]; p[i * 3] = o[0] + d[0] * spread * uu; p[i * 3 + 1] = o[1] + d[1] * up * uu - grav * uu * uu * 0.5; p[i * 3 + 2] = o[2] + d[2] * spread * uu; } g.attributes.position.needsUpdate = true; }; }
