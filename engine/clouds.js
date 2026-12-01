// Sky clouds (owner request 2026-11-18: "get some clouds in the sky" — every outdoor sky gets clouds from now on).
// clouds(S, opts) builds soft puffy cumulus clouds in a band far behind the set and makes them drift slowly.
// It is called automatically by dayLight(), the themed worlds' rig() (day + night variants), hill(), ocean(), stoop() and cityNight().
// For a custom sky call it yourself:  clouds(S)  (day)  ·  clouds(S, { night: true })  (dim moonlit)  ·  clouds(S, { tint: 0xffc8a0 })  (sunset).
// Drift needs no code in the shot: it registers itself in S.userData.tickers, which engine/main.html runs every frame.
// opts: n (count), y [min,max] height, z [near,far] distance behind the origin (negative), x half-width, size, speed (units/s),
//       tint (colour), night (dark blue-grey, dimmer), opacity, seed, front (also put a few clouds behind the camera side, for reverse shots)
import * as THREE from 'three';

function rng(seed = 1) { let s = seed * 9301 + 49297; return () => (s = (s * 9301 + 49297) % 233280) / 233280; }
// Owner 2026-12-01 (reference short): soft, smooth, puffy cumulus — many round lobes heaped on a flat base, bright sunlit tops, cool grey-blue
// undersides, a soft glowing rim on every lobe, and haze toward the horizon. Replaces the old faceted low-poly clouds.
const geo = new THREE.SphereGeometry(1, 22, 14);
const VS = `varying vec3 vN; varying vec3 vW; varying vec3 vV;
void main(){ vec3 q=position*2.3+vec3(modelMatrix[3].x*0.37,modelMatrix[3].y*0.53,modelMatrix[3].z*0.29); float bump=sin(q.x*1.7+sin(q.y*2.1))*sin(q.y*1.9+q.z*1.3)*sin(q.z*1.5+q.x*0.9);
  vec4 w=modelMatrix*vec4(position+normal*bump*0.11,1.0); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal); vV=normalize(cameraPosition-w.xyz); gl_Position=projectionMatrix*viewMatrix*w; }`;
const FS = `uniform vec3 top; uniform vec3 under; uniform vec3 rimCol; uniform vec3 haze; uniform vec3 sunDir; uniform float base; uniform float height; uniform float opacity; uniform float hazeAmt;
varying vec3 vN; varying vec3 vW; varying vec3 vV;
void main(){ vec3 n=normalize(vN);
  float h=clamp((vW.y-base)/height,0.0,1.0);                       // 0 at the flat base, 1 at the top of the cloud
  float lit=clamp(dot(n,normalize(sunDir))*0.5+0.5,0.0,1.0);        // wrapped light: soft shading across each lobe
  float up=n.y*0.5+0.5;                                             // lobes darken toward their own undersides (self-shadow)
  float k=clamp(0.05+0.45*h+0.6*lit*up, 0.0, 1.0); vec3 c=mix(under, top, k*k*(3.0-2.0*k));
  float fr=pow(1.0-clamp(dot(n,normalize(vV)),0.0,1.0),2.6);        // fresnel: the bright, slightly see-through rim on every lobe
  c=mix(c, rimCol, fr*0.6);
  c=mix(c, haze, hazeAmt);                                          // aerial haze: far clouds melt into the sky
  gl_FragColor=vec4(c, opacity*(1.0-fr*0.18)); }`;

export function clouds(S, { n = 14, y = [20, 42], z = [-55, -140], x = 130, size = 1, speed = 0.6, tint = 0xffffff, night = false, opacity = 1, seed = 7, front = true, sunDir = [0.35, 1, 0.25] } = {}) {
  const R = rng(seed);
  const tc = new THREE.Color(tint);
  const top = night ? new THREE.Color(0x343d5c) : new THREE.Color(0xdfe6f2).multiply(tc);
  const under = night ? new THREE.Color(0x1c2238) : new THREE.Color(0x5d6984).lerp(tc, 0.12);
  const rim = night ? new THREE.Color(0x5c6a94) : new THREE.Color(0xf4f6fa).lerp(tc, 0.5);
  const haze = night ? new THREE.Color(0x202840) : new THREE.Color(0xc8d6ea).lerp(tc, 0.4);
  const op = (night ? 0.85 : 1) * opacity;
  const all = [];
  const make = (cx, cy, cz, s) => {
    const g = new THREE.Group(); g.position.set(cx, cy, cz); g.scale.setScalar(s); S.add(g);
    const w = 3.5 + R() * 4, tiers = 2 + Math.floor(R() * 2);
    const m = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, fog: false, transparent: op < 1, depthWrite: true,
      uniforms: { top: { value: top }, under: { value: under }, rimCol: { value: rim }, haze: { value: haze }, sunDir: { value: new THREE.Vector3(...sunDir) },
        base: { value: cy }, height: { value: 5.5 * s }, opacity: { value: op }, hazeAmt: { value: Math.min(0.32, Math.max(0, (-cz - 70) / 200)) } } });
    const puff = (px, py, pz, r, sy = 1) => { const p = new THREE.Mesh(geo, m); p.position.set(px, py, pz); p.scale.set(r * (1.05 + R() * 0.2), r * sy, r); p.castShadow = false; g.add(p); };
    // flat base: a row of wide, squashed lobes whose bottoms line up
    const nb = 6 + Math.floor(R() * 3);
    for (let i = 0; i < nb; i++) { const u = i / (nb - 1) - 0.5, r = 1.7 + R() * 0.8; puff(u * w * 2 * 0.9, r * 0.5, (R() - 0.5) * 1.4, r, 0.62); }
    // cauliflower tiers: rounder lobes heaped up, smaller and fewer toward the top, biggest near the middle
    for (let t = 1; t <= tiers; t++) {
      const k = 6 + Math.floor(R() * 3) - t, span = w * (1.0 - t * 0.22);
      for (let i = 0; i < k; i++) { const u = k === 1 ? 0 : i / (k - 1) - 0.5, r = (2.1 - t * 0.35 + R() * 0.8) * (1 - Math.abs(u) * 0.5);
        puff(u * span * 2 + (R() - 0.5) * 0.8, 0.6 + t * 1.45 + R() * 0.5, (R() - 0.5) * 1.8, r); }
    }
    // a few small bumps on the outline so the silhouette stays lumpy
    for (let i = 0; i < 5; i++) puff((R() - 0.5) * w * 1.8, 1.2 + R() * 2.4, 1.2 + R() * 0.6, 0.6 + R() * 0.5);
    all.push({ g, x0: cx, sp: speed * (0.6 + R() * 0.8) });
  };
  for (let i = 0; i < n; i++) make(-x + (2 * x) * (i + R() * 0.8) / n, y[0] + R() * (y[1] - y[0]), z[0] + R() * (z[1] - z[0]), (2.2 + R() * 2.4) * size);
  if (front) for (let i = 0; i < Math.ceil(n / 3); i++) make(-x + R() * 2 * x, y[0] + R() * (y[1] - y[0]), 70 + R() * 60, (1.6 + R() * 1.6) * size);
  const tick = (t) => { for (const c of all) c.g.position.x = c.x0 + c.sp * t; };
  (S.userData.tickers = S.userData.tickers || []).push(tick); tick(0);
  return { group: all.map(c => c.g), update: tick };
}

// skySun(S, dir, { color, size }) — a glowing sun disc with a soft halo far along `dir` (owner 2026-12-01, reference short shows the sun in the sky).
// dayLight() adds one automatically; it only shows when the camera looks toward the sun.
let sunTex = null;
function sunTexture() { if (sunTex) return sunTex; const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
  const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,255,250,1)'); g.addColorStop(0.16, 'rgba(255,252,235,1)'); g.addColorStop(0.2, 'rgba(255,240,210,0.55)');
  g.addColorStop(0.45, 'rgba(255,225,180,0.16)'); g.addColorStop(1, 'rgba(255,220,170,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  sunTex = new THREE.CanvasTexture(c); sunTex.colorSpace = THREE.SRGBColorSpace; return sunTex; }
export function skySun(S, dir, { color = 0xffffff, size = 34, dist = 240 } = {}) {
  const d = new THREE.Vector3(...dir).normalize();
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: sunTexture(), color, fog: false, depthWrite: false, transparent: true, blending: THREE.AdditiveBlending }));
  sp.position.copy(d.multiplyScalar(dist)); sp.scale.setScalar(size); sp.renderOrder = -1; S.add(sp); return sp;
}
