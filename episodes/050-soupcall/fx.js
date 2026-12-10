// Episode 050 small effect helpers (pure functions of shot time)
import * as THREE from 'three';
import { hold50, spoon50 } from '../../engine/kit.js';
import { townie } from './common.js';
const rnd = (seed) => { let s = seed * 9301 + 49297; return () => (s = (s * 9301 + 49297) % 233280) / 233280; };
// soup drops / splashes: fx(t, [x, y, z], t0, { speed, g, life })
export const drops = (S, n = 10, col = 0xe2531c, r = 0.16, seed = 1) => { const R = rnd(n * 7 + seed); const ms = Array.from({ length: n }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(r * (0.6 + R() * 0.8), 8, 6), new THREE.MeshStandardMaterial({ color: col, roughness: 0.3, emissive: col, emissiveIntensity: 0.25 })); m.userData.v = [(R() - 0.5) * 2, 0.5 + R(), (R() - 0.5) * 2]; m.visible = false; S.add(m); return m; });
  return (t, p, t0, { speed = 4, g = 12, life = 0.9, floor = -99 } = {}) => ms.forEach(m => { const u = t - t0; m.visible = u > 0 && u < life; if (!m.visible) return; const v = m.userData.v; m.position.set(p[0] + v[0] * speed * u, p[1] + v[1] * speed * u - g * u * u / 2, p[2] + v[2] * speed * u); if (m.position.y < floor) m.visible = false; }); };
// 2–4 frame white flash: fl(cam, k)
export const flashFx = (S, col = 0xffffff) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(6, 10), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0, depthTest: false, fog: false })); m.renderOrder = 999; m.visible = false; S.add(m);
  return (cam, k) => { m.visible = k > 0.01; if (!m.visible) return; m.material.opacity = Math.min(1, k); cam.updateMatrixWorld(); m.position.copy(cam.position).add(cam.getWorldDirection(new THREE.Vector3()).multiplyScalar(0.7)); m.quaternion.copy(cam.quaternion); }; };
// steam puffs: st(t, [x, y, z], k, { rise, size })
export const steamFx = (S, n = 5) => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const gr = x.createRadialGradient(32, 32, 2, 32, 32, 30); gr.addColorStop(0, 'rgba(255,255,255,0.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); const tx = new THREE.CanvasTexture(c);
  const ss = Array.from({ length: n }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, depthWrite: false })); s.visible = false; S.add(s); return s; });
  return (t, p, k = 1, { rise = 1.6, size = 0.5, sp = 0.6, dir = [0, 1, 0] } = {}) => ss.forEach((s, i) => { const u = (t * sp + i / n) % 1; s.visible = k > 0.01; s.position.set(p[0] + dir[0] * u * rise + Math.sin(t * 2 + i * 2) * 0.12, p[1] + dir[1] * u * rise, p[2] + dir[2] * u * rise); s.scale.setScalar(size * (0.6 + u * 1.4)); s.material.opacity = 0.6 * Math.sin(u * Math.PI) * k; }); };
// a crowd in staggered rows
export const crowd = (S, n, cx, cz, { ry = 0, gap = 4.6, rows = 3, f = 'happy', seed = 0, spoons = false, dz = 4.4, jit = 24 } = {}) => { const out = []; const per = Math.ceil(n / rows); for (let i = 0; i < n; i++) { const row = i % rows, col = Math.floor(i / rows); const x = cx + (col - (per - 1) / 2) * gap + (row % 2) * gap / 2, z = cz + row * dz;
  const A = townie(S, i + seed, [x, 0, z], ry + ((i * 37) % jit) - jit / 2, f, i % 5 === 3 ? 0.78 : 1); A.x0 = x; A.z0 = z; A.i = i; if (spoons) hold50(A, 'R', spoon50(), [0, -1.5, 0.25], [Math.PI / 2, 0, 0]); out.push(A); } return out; };
// a giant wooden spoon (Marge's paddle), 7 long, parented to a hand
export const paddle = (A, side = 'R') => { const g = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: 0xb8824a, roughness: 0.8 }); const h = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 6, 8), m); h.position.y = 1; g.add(h); const b = new THREE.Mesh(new THREE.SphereGeometry(0.8, 12, 8), m); b.scale.set(1, 1.35, 0.3); b.position.y = -2.6; g.add(b); return hold50(A, side, g, [0, -1.5, 0.2], [0.5, 0, 0]); };
